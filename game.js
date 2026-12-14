import {createImpact} from './impact.js'
import {installRoadside} from './roadside.js'
import {installCrashEffects} from './effects.js'
import {createDriving} from './driving.js'
import {createRespawn} from './respawn.js'
import {installDistricts,installSigns,exploration} from './districts.js'
import {installSanctuary} from './sanctuary.js'
import {createRunner} from './runner.js'
import {createZip,installCrossings,installGrip} from './traversal.js'
import {installRailway,createRailRide} from './railway.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const menu=document.querySelector('main'),button=document.querySelector('button'),hud=document.querySelector('output')
import {installCityLife} from './city-life.js'
import {installBeacons} from './beacons.js'
import {createMix} from './sound.js'
import {installTrails} from './launch.js'
import {arrivalPath,titleCamera,touchdown,compression} from './arrival.js'
import {loadCity} from './city.js'

// Use a separate collision mesh so BVH indexing never changes the rendered city.
const [city,{scene}]=await Promise.all([
 loadCity(frame),
 new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('./city-fast.glb')
])
scene.updateMatrixWorld()
const V=T.Vector3, solids=[]
scene.traverse(m=>{
 if(!m.isMesh)return
 if(/Shine/.test(m.material.name)){m.visible=false;return}
 m.material.side=T.DoubleSide
 m.geometry.boundsTree??=new MeshBVH(m.geometry)
 m.raycast=acceleratedRaycast
 m.bounds=new T.Box3().setFromObject(m)
 solids.push(m)
})
const ray=new T.Raycaster(),down=new V(0,-1,0),up=new V(0,1,0)
ray.firstHitOnly=true
let nearby=solids
function cast(p,d,len){
 ray.set(p,d);ray.far=len
 return ray.intersectObjects(nearby,false)[0]?.distance??Infinity
}
installBeacons(city.scene,solids,(x,z)=>300-cast(new V(x,300,z),down,310))
const landmarks=new T.Group()
landmarks.visible=false
city.scene.add(landmarks)
const districtSolids=[]
const districts=installDistricts(landmarks,districtSolids,(x,z)=>300-cast(new V(x,300,z),down,310))
const sanctuary=installSanctuary(landmarks,districtSolids)
const life=installCityLife(city.scene,solids,districts.sites)
solids.push(...districtSolids)
installSigns(landmarks,solids,districts.sites)
const districtPanel=document.querySelector('#district')
const guide=exploration(districts.sites,districtPanel,showDiscovery)
function showDiscovery(site,count,total){
 const complete=count===total
 const card=document.querySelector('#discovery').content.firstElementChild.cloneNode(true)
 card.style.setProperty('--accent',complete?'#ffda82':'#'+site.accent.toString(16).padStart(6,'0'))
 if(complete){
   card.classList.add('complete')
   card.querySelector('small').textContent='All rooftops discovered'
 }
 card.querySelector('strong').textContent=site.place
 card.querySelector('.count').textContent=count+' / '+total
 const track=card.querySelector('.track')
 for(let i=1;i<=total;i++){
   const segment=document.createElement('span')
   if(i<=count)segment.className=i===count?'earned':'found'
   track.append(segment)
 }
 document.querySelector('.discovery')?.remove()
 districtPanel.before(card)
 card.onanimationend=e=>{if(e.target===card)card.remove()}
 mix?.discover(complete)
}
const pos=new V(-46,300,-264),vel=new V(),origin=new V()
pos.y-=cast(pos,down,310)
installCrossings(landmarks,solids)
const zip=createZip()
const updateGrip=installGrip(landmarks)
const runner=createRunner(city.scene)
const probe=new V(), direction=new V()
function handClearance(wrist){
 probe.set(wrist.x,wrist.y,0).applyAxisAngle(up,yaw).add(pos)
 direction.set(-Math.sin(yaw),0,-Math.cos(yaw))
 return cast(probe,direction,.75)
}
const spawn=pos.clone(),keys=new Set(),held=k=>+keys.has(k)
let yaw=Math.PI+.09,pitch=.18,jumps=0,dash=0,boost=0,climbing=false
const impact=createImpact(city.scene,document.querySelector('#rush'))
const respawn=createRespawn()
const visor=document.querySelector('#visor')
function requestRespawn(){
 if(respawn.start(!!reducedMotion?.matches)){
   impact.reset()
   zip.release()
   ride.release()
   mix?.recall()
   visor.hidden=false
 }
}
function reset(){
 onFoot()
 climbing=false;fov=78
 pos.copy(spawn);vel.setScalar(0);yaw=Math.PI+.09;pitch=.18;jumps=dash=boost=0
}
const audioLabel=document.querySelector('#audio')
const modes=['Music + FX','FX only','Muted']
let audio,mix,timer,mode=0
function startAudio(){
 if(!window.AudioContext)return
 if(!audio){
   audio=new AudioContext()
   mix=createMix(audio)
 }
 audio.resume().catch(console.warn)
 mix.schedule()
 clearInterval(timer)
 timer=setInterval(()=>mix.schedule(),75)
}

// Read the renderer's moving car transforms, including when the train wraps.
const train=city.scene.getObjectByName('Skyrail train')
const ride=createRailRide(train)
const walkway=installRailway(train,solids)
if(walkway)city.scene.add(walkway)
const cars=train?.children.find(m=>m.isInstancedMesh)
const updateRoadside=installRoadside(city.scene,solids,city.extinguish,speed=>mix?.metalImpact(speed))
const crashEffects=installCrashEffects(city.scene)
const driving=createDriving(life.vehicles,solids,(hit,closing)=>{
 const strength=Math.max(closing,hit.scrape*.6)
 if(!reducedMotion?.matches)crashEffects.burst(hit,strength,pos.y)
 mix?.crash(hit.force,hit.scrape)
})
// E acts on the same vehicle the HUD offered on the last rendered frame.
let pickup=null
function enterVehicle(){
 impact.reset()
 driving.enter(pickup,pos)
 pickup=null
 vel.setScalar(0)
 climbing=false;boost=jumps=dash=0
 runner.root.visible=false
 document.body.classList.add('driving')
 mix?.ignite()
}
function onFoot(){
 driving.leave()
 document.body.classList.remove('driving')
 runner.reset()
 vel.setScalar(0)
 pitch=0
}
const carMatrix=new T.Matrix4(), offset=new V()
function updateSound(){
 if(!mix)return
 let distance=Infinity,pan=0
 for(let i=0;i<(cars?.count??0);i++){
   cars.getMatrixAt(i,carMatrix)
   offset.setFromMatrixPosition(carMatrix).applyMatrix4(cars.matrixWorld).sub(eye)
   const d=offset.length()
   if(d>=distance)continue
   distance=d
   pan=(offset.x*Math.cos(yaw)-offset.z*Math.sin(yaw))/Math.max(15,d)
 }
 mix.traffic(...life.trafficSound(eye,yaw))
 mix.drive(driving.car?driving.speed:null,held('Space'))
 mix.move(driving.car?Math.abs(driving.speed):vel.length(),!driving.car&&runner.motion.step,climbing,distance,pan)
}

// Keep the landing shot intact until the first launch. Pause freezes the flight.
const eye=new V(), target=new V(), rotation=new T.Euler(0,0,0,'YXZ')
let fov=78
function playerPose(){
 eye.copy(pos).y+=1.65+(reducedMotion?.matches?0:runner.motion.eyeY)
 rotation.set(T.MathUtils.clamp(pitch+respawn.state.pitch+impact.motion.pitch,-1.54,1.54),yaw,0,'YXZ')
 target.set(0,0,-1).applyEuler(rotation).add(eye)
 return {position:eye.toArray(),target:target.toArray(),fov:fov+impact.motion.fov}
}
const title=titleCamera(city.getCameraPose())
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
let arrival=null,updateTrails=null
document.onmouseleave=()=>title.point(0,0)
const duration=2.8
let flight=0
button.disabled=false
button.textContent='START GAME  ↗'
button.onclick=async()=>{
 landmarks.visible=true
 const firstLaunch=!arrival
 if(firstLaunch){
   const cinematic=!reducedMotion?.matches
   arrival=arrivalPath(city.getCameraPose(),playerPose(),cinematic)
   if(cinematic){
     updateTrails=installTrails(city.scene)
     cueTrain()
   }
 }
 menu.hidden=true
 city.params.train.animate=true
 document.body.classList.add("started")
 try{
   startAudio()
   if(firstLaunch&&updateTrails)mix?.launch()
 }catch(error){console.warn(error)}
 try{await city.canvas.requestPointerLock()}catch{}
}
// Cue the train once, while it is still distant, so it crosses the gap
// just as control passes to the player. Resuming never restarts the shot.
function cueTrain(){
 if(cars){
   const settings=city.params.train
   cars.getMatrixAt(0,carMatrix)
   settings.phase=(settings.phase+1+(-184-carMatrix.elements[14])/800)%1
 }
}
function pause(){
 if(!menu.hidden)return
 city.params.train.animate=false
 sanctuary.pause()
 clearInterval(timer)
 audio?.suspend().catch(console.warn)
 keys.clear();menu.hidden=false;button.textContent='RESUME  ↗'
 document.exitPointerLock?.()
}
document.onpointerlockchange=()=>{if(!document.pointerLockElement)pause()}
window.onblur=pause
document.onmousemove=e=>{
 if(!arrival&&!reducedMotion?.matches){
   title.point(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)
   return
 }
 if(flight>=duration&&!respawn.state.active&&menu.hidden&&(document.pointerLockElement||e.buttons)){
 if(driving.car){driving.look(e.movementX,e.movementY);return}
 yaw-=e.movementX*.002
 pitch=T.MathUtils.clamp(pitch-e.movementY*.002,-1.52,1.52)
 }
}
window.onkeyup=e=>keys.delete(e.code)
window.onkeydown=e=>{
 if(!menu.hidden)return
 if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
 if(e.repeat)return
 keys.add(e.code)
 if(e.code==='KeyM'){
   mode=(mode+1)%modes.length
   mix?.mute(mode)
   audioLabel.textContent='M  /  '+modes[mode]
 }
 if(e.code==='Escape')pause()
 if(flight<duration||respawn.state.active)return
 if(e.code==='KeyF')guide.toggle(pos)
 if(e.code==='KeyR'){requestRespawn();return}
 if(driving.car){
   if(e.code==='KeyE')driving.requestExit()
   return
 }
 if(e.code==='KeyE'&&pickup&&!zip.active&&!ride.active){enterVehicle();return}
 if(e.code==='KeyX'&&zip.begin(pos)){
   ride.release()
   vel.setScalar(0)
   boost=jumps=0
   climbing=false
   mix?.dash()
 }
 if(zip.active){
   if(e.code!=='Space')return
   zip.release()
   jumps=0
 }
 if(ride.active&&e.code==='Space'){
   ride.release()
   vel.x+=city.params.train.speed*.68
 }
 if(e.code==='Space'&&jumps<2){mix?.jump(jumps===1);vel.y=14;jumps++}
 if(e.code==='KeyE'&&dash<=0){ride.release();mix?.dash();dash=1.3;boost=.19;vel.set(-42*Math.sin(yaw),Math.max(3,vel.y),-42*Math.cos(yaw))}
}
const axes=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1)]
// Stop only outward motion. A player can still jump, slide along the edge
// or reverse direction, even during a dash or while riding the train.
const cityLimit=280
function constrainEdge(axis){
 if(Math.abs(pos[axis])<cityLimit)return
 pos[axis]=Math.sign(pos[axis])*cityLimit
 if(vel[axis]*pos[axis]>0)vel[axis]=0
}
function samePavement(x,z){
 const y=pos.y+.6
 return Math.abs(Math.max(0,y-cast(origin.set(x,y,z),down,1.2))-pos.y)<.055
}
function step(dt){
 dash-=dt;boost-=dt
 const right=(held('KeyD')||held('ArrowRight'))-(held('KeyA')||held('ArrowLeft'))
 const back=(held('KeyS')||held('ArrowDown'))-(held('KeyW')||held('ArrowUp'))
 const wish=new V(right,0,back).normalize().applyAxisAngle(up,yaw)
 wish.multiplyScalar(held('ShiftLeft')||held('ShiftRight')?24:14)
 for(const a of ['x','z']){
 if(boost<=0)vel[a]+=(wish[a]-vel[a])*(1-Math.exp(-dt*12))
 const dir=axes[(a==='x'?0:2)+(vel[a]<0?1:0)]
 let gap=Infinity
 for(const h of [.38,1,1.72])gap=Math.min(gap,cast(origin.copy(pos).setY(pos.y+h),dir,1))
 if(gap<.36+Math.abs(vel[a])*dt){
 if(held('Space')&&wish.dot(dir)>0)climbing=true
 vel[a]=0
 }else pos[a]+=vel[a]*dt
 constrainEdge(a)
 }
 vel.y=climbing?18:vel.y-32*dt
 if(climbing)jumps=1
 if(vel.y>0&&cast(origin.copy(pos).setY(pos.y+1.65),up,.25+vel.y*dt)<Infinity)vel.y=0
 let ground=Math.max(0,pos.y+.34-cast(origin.copy(pos).setY(pos.y+.34),down,2))
 if(vel.y<=0)ground=ride.floor(pos,ground,pos.y+vel.y*dt)
 else ride.release()
 pos.y+=vel.y*dt
 if(pos.y<=ground&&vel.y<=0){
   const speed=-vel.y
   pos.y=ground;vel.y=0;jumps=0
   if(speed>5){
     const weight=impact.strike(pos,speed,!ride.active&&ground<=.56?samePavement:null)
     mix?.land(speed,weight)
   }
 }
 // Let the remaining cars pass underneath until the player lands on the track.
 if(pos.x===cityLimit)ride.release()
}
function travelStatus(){
 if(zip.active)return 'ZIPLINE  ·  SPACE TO RELEASE'
 if(ride.active)return pos.x>245?'APPROACHING CITY EDGE':'SKYRAIL  ·  SPACE TO JUMP'
 if(Math.abs(pos.x+46)<10.5&&Math.abs(pos.z+172.45)<2.26&&Math.abs(pos.y-82)<.4){
   const wait=ride.arrival(pos,city.params.train.speed)
   const prompt=wait>0?'TRAIN IN '+wait+' S':'STEP ONTO TRAIN'
   return prompt+(zip.nearby(pos)?'  ·  X RETURN':'')
 }
 if(pickup)return pickup.road&&!pickup.claimed?'E  /  HIJACK':'E  /  DRIVE'
 if(zip.nearby(pos))return 'X  /  RIDE ZIPLINE'
 return climbing?'CLIMB':dash>0?'DASH '+dash.toFixed(1):'DASH READY'
}
const viewer=new V(),forward=new V()
function updateLife(dt,pose){
 viewer.fromArray(pose.position)
 forward.fromArray(pose.target).sub(viewer).normalize()
 life.update(dt,viewer,forward,driving.incoming)
}
function frame(elapsed){
 if(!arrival){
   const pose=title.advance(Math.min(elapsed,.1))
   if(pose)city.setCameraPose(pose)
   updateLife(Math.min(elapsed,.1),pose??city.getCameraPose())
   return
 }
 if(!menu.hidden)return
 if(flight<duration){
   const previous=flight/duration
   flight=Math.min(duration,flight+Math.min(elapsed,.1))
   const progress=flight/duration
   const pose=arrival(progress)
   updateLife(Math.min(elapsed,.1),pose)
   if(updateTrails){
     updateTrails(progress)
     if(previous<.22&&progress>=.22)city.pulse()
     if(previous<touchdown&&progress>=touchdown)mix?.land(22)
     if(progress>=touchdown){
       const tilt=Math.asin(pose.target[1]-pose.position[1])
       runner.update(Math.min(.075,elapsed),pos,vel,yaw,tilt,false,false,handClearance,compression(progress))
     }
   }
   city.setFlightProgress(progress)
   city.setCameraPose(pose)
   if(flight===duration){
     if(!updateTrails)cueTrain()
     updateTrails=null
     document.body.classList.remove('arriving')
   }
   return
 }
 const dt=Math.min(.075,elapsed)
 const transition=respawn.advance(dt)
 if(transition.relocate){
   reset()
   mix?.land(14)
 }
 if(!visor.hidden){
   visor.style.setProperty('--cover',transition.cover)
   visor.hidden=!transition.active
 }
 ride.sync(pos)
 constrainEdge('x')
 if(!driving.car)driving.advanceTraffic(dt)
 if(driving.car){
   if(!transition.active){
     driving.advance(dt,pos,held)
     if(driving.impact>5)mix?.land(Math.min(30,driving.impact))
     if(!driving.car)onFoot()
   }
 }else if(zip.active){
   dash-=dt
   zip.advance(dt,pos,vel)
 }else{
   nearby=solids.filter(m=>!m.fallen&&m.bounds.distanceToPoint(pos)<7)
   driving.parkedSolids(pos,nearby)
   const count=Math.ceil(dt*144)
   for(let i=0;i<count&&!transition.active;i++){climbing=false;step(dt/count)}
 }
 updateRoadside(dt)
 crashEffects.update(dt,life.vehicles)
 updateGrip(pos,yaw,zip.engagement)
 districts.update(dt)
 sanctuary.update(pos)
 if(!reducedMotion?.matches)city.advanceAtmosphere(dt)
 let pose
 if(driving.car){
   pose=driving.camera(held('KeyC'),reducedMotion?.matches)
   eye.fromArray(pose.position)
   yaw=Math.atan2(eye.x-pose.target[0],eye.z-pose.target[2])
   hud.textContent=driving.status()
 }else{
   fov+=(78+Math.min(15,vel.length()*.36)-fov)*Math.min(.075,elapsed)*9
   impact.update(dt,transition.active||zip.active?0:-vel.y,reducedMotion?.matches)
   runner.update(dt,pos,vel,yaw,pitch+transition.pitch+impact.motion.pitch,climbing,boost>0,
     handClearance,Math.max(transition.crouch,impact.motion.crouch),zip.active)
   pose=playerPose()
 }
 if(!transition.active)guide.update(dt,pos,yaw)
 updateLife(dt,pose)
 if(!driving.car){
   pickup=driving.candidate(pos)
   const speed=Math.hypot(vel.x+(ride.active?city.params.train.speed:0),vel.z)
   hud.textContent=Math.round(speed*3.6)+' KM/H　 ↑ '+Math.round(pos.y)+' M　 '+travelStatus()
 }
 city.setCameraPose(pose)
 updateSound()
}
city.start()

import {followCamera} from './follow-camera.js'
import {createNavigator} from './navigator.js'
import {createParkour} from './parkour.js'
import {installRush,launchLane} from './rush.js'
import {createCable,createGrapple} from './grapple.js'
import {createSocial} from './social.js'
import {cleanName,gestureDuration} from './protocol.js'
import {connectCity} from './online.js'
import {cityEdge,constrainRunner,perimeterRoad} from './perimeter.js'
import {createImpact} from './impact.js'
import {installRoadside} from './roadside.js'
import {installCrashEffects} from './effects.js'
import {createDriving} from './driving.js'
import {createRespawn} from './respawn.js'
import {installDistricts,installSigns,exploration} from './districts.js'
import {installSanctuary} from './sanctuary.js'
import {partyEnabled,installParty,partyColliders,atTerminal,onFloor,referralURL} from './party.js'
import {outfitPicker} from './suits.js'
import {createRunner} from './runner.js'
import {installCrossings} from './traversal.js'
import {installRailway,createRailRide} from './railway.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const menu=document.querySelector('main'),button=document.querySelector('#start'),hud=document.querySelector('output')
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
// Match the shared street geometry before adding client-only traversal details.
const streetSolids=solids.filter(m=>m.bounds.min.y<12)
let nearby=solids
function cast(p,d,len){
 ray.set(p,d);ray.far=len
 return ray.intersectObjects(nearby,false)[0]?.distance??Infinity
}
installBeacons(city.scene,solids,(x,z)=>300-cast(new V(x,300,z),down,310))
const road=perimeterRoad()
road.visible=false
city.scene.add(road)
const landmarks=new T.Group()
landmarks.visible=false
city.scene.add(landmarks)
const districtSolids=[]
const districts=installDistricts(landmarks,districtSolids,(x,z)=>300-cast(new V(x,300,z),down,310))
const venueSolids=[]
const sanctuary=installSanctuary(landmarks,venueSolids)
const party=partyEnabled?installParty(landmarks):null
document.querySelector('.stage-credit').hidden=!partyEnabled
partyColliders(venueSolids)
streetSolids.push(...venueSolids)
const life=installCityLife(city.scene,solids,districts.sites,city.weather.wet)
solids.push(...districtSolids,...venueSolids)
installSigns(landmarks,solids,districts.sites)
const districtPanel=document.querySelector('#district')
const rush=installRush(landmarks,districts.sites.find(site=>site.id==='perps'),finish=>mix?.discover(finish))
const guide=exploration(districts.sites,districtPanel,showDiscovery)
const navigation=createNavigator(streetSolids,districts.sites,guide,rush)
const [speedLabel,altitudeLabel,actionLabel]=hud.children
function instruments(speed,altitude,action){
 const values=[String(Math.round(Math.abs(speed)*3.6)),altitude,action]
 for(const [i,node] of [speedLabel,altitudeLabel,actionLabel].entries())
   if(node.textContent!==values[i])node.textContent=values[i]
}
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
const lightBridges=installCrossings(landmarks,solids)
const grapple=createGrapple(solids),cable=createCable(city.scene)
const reticle=document.querySelector('body > i')
let missUntil=0,nextProbe=0
const follow=followCamera(cast)
const aimPoint=new V()
function grappleTarget(){
 return follow.external?grapple.sight(follow.camera,follow.ray,eye,aimPoint):target
}
function updateAim(){
 const now=performance.now()
 if(now<nextProbe&&!grapple.anchor)return
 nextProbe=now+90
 const state=grapple.anchor?'pulling':canGrapple()&&grapple.canAim(eye,grappleTarget())?'ready':''
 if(reticle.className!==state)reticle.className=state
}
function detach(){
 grapple.release()
 cable.update(null,null)
}
const parkour=createParkour(cast),move=parkour.state
const runner=createRunner(city.scene)
const shadow=new T.Mesh(new T.PlaneGeometry(1.18,1.36).rotateX(-Math.PI/2),
 new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{strength:{value:0}},
   vertexShader:`varying vec2 v;
     void main(){v=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec2 v;uniform float strength;
     void main(){gl_FragColor=vec4(.002,.004,.012,strength*(1.-smoothstep(.0,1.,dot(v,v))));}`
 }))
shadow.visible=false
city.scene.add(shadow)
function updateShadow(){
 shadow.visible=follow.external&&!driving.car&&!ride.active
 if(!shadow.visible)return
 shadow.position.copy(pos).y+=.28
 const floor=Math.max(0,shadow.position.y-cast(shadow.position,down,2.28))
 const gap=pos.y-floor
 shadow.visible=gap<2&&gap>-.08
 shadow.position.y=floor+.025
 shadow.rotation.y=yaw
 shadow.material.uniforms.strength.value=.66*(1-Math.max(0,gap)/2)
}
const wardrobe=outfitPicker(document.querySelector('#outfit'),runner)
const suit=wardrobe.value
let unlockUntil=0,stageOffset=0,swingMiss=false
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
   rush.cancel()
   parkour.reset()
   detach()
   impact.reset()
   ride.release()
   mix?.recall()
   visor.hidden=false
 }
}
function reset(){
 onFoot()
 parkour.reset()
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
const driving=createDriving(life.vehicles,solids)
function crash(hit,closing){
 driving.shake(closing)
 const strength=Math.max(closing,hit.scrape*.6)
 if(!reducedMotion?.matches)crashEffects.burst(hit,strength,pos.y)
 mix?.crash(hit.force,hit.scrape)
}
// E acts on the same vehicle the HUD offered on the last rendered frame.
let pickup=null
function enterVehicle(vehicle){
 impact.reset()
 driving.enter(vehicle,pos)
 pickup=null
 vel.setScalar(0)
 climbing=false;boost=jumps=dash=0
 runner.root.visible=false
 document.body.classList.add('driving')
 mix?.ignite()
}
function onFoot(){
 follow.reset()
 city.updateTurbo(0,0,false)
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
 if(party)mix.party(online.time+stageOffset,eye,yaw)
 mix.traffic(...life.trafficSound(eye,yaw))
 mix.drive(driving.car?driving.speed:null,held('Space')||driving.car?.skidding,
   held('KeyW')||held('ArrowUp')||held('KeyS')||held('ArrowDown'),driving.car?.type)
 mix.move(driving.car?Math.abs(driving.speed):vel.length(),!driving.car&&!move.sliding&&!move.hanging&&runner.motion.step,climbing,distance,pan)
}

// Keep the landing shot intact until the first launch. Pause freezes the flight.
const eye=new V(), target=new V(), rotation=new T.Euler(0,0,0,'YXZ')
let fov=78
const lens=new V()
function playerPose(dt=0){
 eye.copy(pos).y+=1.65+(reducedMotion?.matches?0:runner.motion.eyeY)
 rotation.set(T.MathUtils.clamp(pitch+respawn.state.pitch+impact.motion.pitch,-1.54,1.54),yaw,0,'YXZ')
 lens.set(0,0,-1).applyEuler(rotation)
 target.copy(lens).add(eye)
 const view=fov+impact.motion.fov
 if(!dt)return {position:eye.toArray(),target:target.toArray(),fov:view}
 const pose=follow.pose(eye,lens,yaw,view,dt,reducedMotion?.matches)
 runner.exterior(follow.external)
 return pose
}
const title=titleCamera(city.getCameraPose())
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
let arrival=null,updateTrails=null
document.onmouseleave=()=>title.point(0,0)
const duration=2.8
let flight=0
button.disabled=false
button.textContent='START GAME  ↗'
let online=null
const social=createSocial((action,value)=>online?.publish(action,value),()=>{
 detach()
 keys.clear()
 online?.send()
},lock)
const nameInput=document.querySelector('#player-name')
const nameKey='real-city.displayName'
try{nameInput.value=cleanName(localStorage.getItem(nameKey))}catch{}
nameInput.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){e.preventDefault();button.click()}
}
function changedPlayer(player){
 parkour.reset()
 detach()
 pickup=null
 if(player.car>=0){
   rush.cancel()
   ride.release()
   enterVehicle(life.vehicles[player.car])
 }else{
   if(driving.car)onFoot()
   pos.set(player.x,player.y,player.z)
   vel.setScalar(0)
 }
}
function disconnected(full){
 menu.inert=false
 online=null
 clearInterval(timer)
 audio?.suspend().catch(()=>{})
 if(menu.hidden)openMenu()
 else document.exitPointerLock?.()
 sanctuary.pause()
 button.disabled=false
 button.textContent=full?'CITY FULL · RETRY':arrival?'CONNECTION LOST · REJOIN':'CITY OFFLINE · RETRY'
 if(arrival)button.onclick=()=>location.reload()
}
button.onclick=()=>{
 const name=cleanName(nameInput.value)
 nameInput.value=name
 nameInput.blur()
 try{localStorage.setItem(nameKey,name)}catch{}
 if(online?.state){online.rename(name,suit());play();return}
 if(online)return
 button.disabled=true
 menu.inert=true
 button.textContent='JOINING CITY…'
 try{
   online=connectCity({
     scene:city.scene,vehicles:life.vehicles,solids:streetSolids,keys,name,suit:suit(),change:changedPlayer,
     receive:social.receive,menuOpen:()=>!menu.hidden||navigation.expanded,
     readAnchor:()=>grapple.anchor,
     readPose:()=>[pos.x,pos.y,pos.z,yaw,pitch,+climbing+2*(boost>0)+4*move.sliding+8*move.hanging+16*(move.side===1)+32*(move.side===-1)],
     crash,bump:speed=>{driving.shake(speed);mix?.crash(speed,0)},
     ready(self){
       stageOffset=online.state.stageOffset??0
       menu.inert=false
       nameInput.placeholder='Player '+self.id
       spawn.set(self.x,self.y,self.z)
       pos.copy(spawn)
       button.disabled=false
       play()
     },closed:disconnected
   })
 }catch{disconnected(false);return}
 // Keep audio activation and pointer lock in the original user gesture.
 try{startAudio()}catch(error){console.warn(error)}
 lock()
}
function lock(){
 try{city.canvas.requestPointerLock()?.catch(()=>{})}catch{}
}
function play(){
 landmarks.visible=true
 const firstLaunch=!arrival
 if(firstLaunch){
   const cinematic=!reducedMotion?.matches
   arrival=arrivalPath(city.getCameraPose(),playerPose(),cinematic)
   if(cinematic){
     updateTrails=installTrails(city.scene)
     cueTrain(online.time)
   }
 }
 menu.hidden=true
 city.params.train.animate=true
 document.body.classList.add("started")
 try{
   if(!firstLaunch){
     mix?.menu(false)
     if(audio?.state==='suspended')audio.resume().catch(console.warn)
   }
   if(firstLaunch&&updateTrails)mix?.launch()
 }catch(error){console.warn(error)}
 if(!firstLaunch){
   online.send()
   lock()
 }
}
// Correct clock drift along the shortest part of the train loop.
function cueTrain(time,blend=1){
 if(cars){
   const settings=city.params.train
   cars.getMatrixAt(0,carMatrix)
   const error=(-184+time*settings.speed-carMatrix.elements[14])/800
   settings.phase=(settings.phase+1+(error-Math.round(error))*blend)%1
 }
}
function openMenu(){
 if(navigation.expanded)navigation.expand(false)
 social.close(false)
 if(!menu.hidden)return
 keys.clear()
 detach()
 menu.hidden=false
 button.textContent='BACK TO CITY  ↗'
 mix?.menu(true)
 online?.send()
 document.exitPointerLock?.()
}
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&!social.active)openMenu()}
window.onblur=openMenu
window.addEventListener("pagehide",()=>online?.close())
document.onmousemove=e=>{
 if(social.active||navigation.expanded)return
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
function canGrapple(){
 return !navigation.expanded&&menu.hidden&&flight>=duration&&!social.active&&!driving.car&&!respawn.state.active
}
document.addEventListener('contextmenu',e=>{
 if(canGrapple())e.preventDefault()
})
document.addEventListener('mouseup',e=>{
 if(!grapple.anchor||e.button!==(grapple.swinging?2:0))return
 boost=grapple.swinging ? .38:.15
 detach()
 online.send()
})
document.addEventListener('mousedown',e=>{
 if((e.button!==0&&e.button!==2)||!canGrapple()||grapple.anchor)return
 e.preventDefault()
 if(!grapple.fire(eye,grappleTarget(),e.button===2)){
   swingMiss=e.button===2
   missUntil=performance.now()+900
   return
 }
 missUntil=0
 parkour.clear()
 ride.release()
 climbing=false
 boost=0
 jumps=0
 mix?.grapple()
 online.send()
})
window.onkeyup=e=>{
 if(!menu.hidden||social.active)return
 keys.delete(e.code)
 if(driving.car)online?.send()
}
window.onkeydown=e=>{
 if(!menu.hidden){
   if(e.code==='Escape'&&!e.repeat&&!e.isComposing&&arrival&&online?.state&&!menu.querySelector('dialog[open]')){
     e.preventDefault()
     button.click()
   }
   return
 }
 if(navigation.expanded){
   if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return
   if(e.code==='KeyV'||e.code==='Escape')navigation.expand(false)
   else if(/^Digit[1-5]$/.test(e.code)){
     rush.cancel()
     guide.select(districts.sites[Number(e.code.slice(-1))-1])
     navigation.expand(false)
   }
   return
 }
 if((social.active||flight>=duration&&!respawn.state.active)&&social.key(e))return
 if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault()
 if(e.repeat)return
 keys.add(e.code)
 if(e.code==='KeyM'){
   mode=(mode+1)%modes.length
   mix?.mute(mode)
   audioLabel.textContent='M  /  '+modes[mode]
 }
 if(e.code==='Escape')return openMenu()
 if(flight<duration||respawn.state.active)return
 if(e.code==='KeyV'&&!e.metaKey&&!e.ctrlKey){
   keys.clear()
   detach()
   navigation.expand(true)
   online.send()
   return
 }
 if(!driving.car&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
   if(e.code==='KeyQ'){follow.toggle();nextProbe=0;return}
   if(e.code==='KeyX'){follow.swap();nextProbe=0;return}
 }
 if(e.code==='KeyG')rush.toggle(pos,!!driving.car)
 if(e.code==='KeyP')meter.hidden=!meter.hidden
 if(e.code==='KeyF'&&!rush.target)guide.toggle(pos)
 if(e.code==='KeyR'){requestRespawn();return}
 if(driving.car){
   online.send(e.code==='KeyE'?'exit':undefined)
   return
 }
 if(e.code==='KeyC'&&!grapple.anchor&&!ride.active&&boost<=0&&parkour.startSlide(vel)){
   mix?.slide()
   return
 }
 if(e.code==='Space'&&parkour.jump(vel)){
   mix?.jump(true)
   jumps=1
   boost=vel.x||vel.z ? .22:0
   return
 }
 if(party&&e.code==='KeyE'&&atTerminal(pos)){
   openMenu()
   window.open(referralURL,'_blank','noopener,noreferrer')
   return
 }
 if(grapple.anchor&&(e.code==='KeyE'||e.code==='Space'))detach()
 if(e.code==='KeyE'&&pickup&&!ride.active){online.send('enter',life.vehicles.indexOf(pickup));return}
 if(ride.active&&e.code==='Space'){
   ride.release()
   vel.x+=city.params.train.speed*.68
 }
 if(e.code==='Space'&&jumps<2){parkour.clear();mix?.jump(jumps===1);vel.y=14;jumps++}
 if(e.code==='KeyE'&&dash<=0){parkour.clear();ride.release();mix?.dash();dash=1.3;boost=.19;vel.set(-42*Math.sin(yaw),Math.max(3,vel.y),-42*Math.cos(yaw))}
}
const axes=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1)]
function samePavement(x,z){
 const y=pos.y+.6
 return Math.abs(Math.max(0,y-cast(origin.set(x,y,z),down,1.2))-pos.y)<.055
}
function step(dt){
 dash-=dt;boost-=dt
 const right=(held('KeyD')||held('ArrowRight'))-(held('KeyA')||held('ArrowLeft'))
 const back=(held('KeyS')||held('ArrowDown'))-(held('KeyW')||held('ArrowUp'))
 const wish=new V(right,0,back).normalize().applyAxisAngle(up,yaw)
 const sprint=held('ShiftLeft')||held('ShiftRight')
 const pulling=grapple.pull(dt,pos,vel,wish)
 const hanging=move.hanging
 parkour.advance(dt,pos,vel,wish,sprint,!pulling&&boost<=0&&!ride.active&&menu.hidden&&!social.active,back===1)
 move.grounded=false
 if(move.hanging){
   if(!hanging)mix?.grab()
   return
 }
 if(rush.launching&&!right&&back===-1&&!pulling&&boost<=0&&!ride.active&&launchLane(pos,wish,vel)){
   vel.y=9
   jumps=1
   mix?.jump(false)
 }
 wish.multiplyScalar(move.side?26:sprint?24:14)
 for(const a of ['x','z']){
 if(!pulling&&!move.sliding&&boost<=0)vel[a]+=(wish[a]-vel[a])*(1-Math.exp(-dt*12))
 const dir=axes[(a==='x'?0:2)+(vel[a]<0?1:0)]
 let gap=Infinity
 for(const h of [.38,1,1.72])gap=Math.min(gap,cast(origin.copy(pos).setY(pos.y+h),dir,1))
 if(gap<.36+Math.abs(vel[a])*dt){
 if(pulling)grapple.blocked(dt,pos)
 if(!pulling&&!move.side&&!move.sliding&&held('Space')&&wish.dot(dir)>0)climbing=true
 vel[a]=0
 }else pos[a]+=vel[a]*dt
 }
 constrainRunner(pos,vel)
 if(!pulling)vel.y=climbing?18:vel.y-(move.side?5:32)*dt
 if(climbing)jumps=1
 if(vel.y>0&&cast(origin.copy(pos).setY(pos.y+1.65),up,.25+vel.y*dt)<Infinity)vel.y=0
 let ground=Math.max(0,pos.y+.34-cast(origin.copy(pos).setY(pos.y+.34),down,2))
 if(vel.y<=0)ground=ride.floor(pos,ground,pos.y+vel.y*dt)
 else ride.release()
 pos.y+=vel.y*dt
 if(pos.y<=ground&&vel.y<=0){
   const speed=-vel.y
   pos.y=ground;vel.y=0;jumps=0
   parkour.land()
   if(speed>5){
     const weight=impact.strike(pos,speed,!ride.active&&ground<=.56?samePavement:null)
     mix?.land(speed,weight)
   }
 }
 // Let the remaining cars pass underneath until the player lands on the track.
 if(pos.x>=cityEdge)ride.release()
}
function travelStatus(){
 if(party&&atTerminal(pos))return 'E  /  OPEN REAL REFERRALS  ↗'
 if(performance.now()<unlockUntil)return 'FOUNDERS VIOLET UNLOCKED  ·  ESC / CUSTOMIZE SUIT'
 if(party&&onFloor(pos))return wardrobe.earned?'REAL  /  REFERRAL BETA  ·  LIVE':'B THEN 4  /  DANCE TO UNLOCK PARTY SUIT'
 if(grapple.swinging)return 'SWING  /  RELEASE TO LAUNCH'
 if(grapple.anchor)return 'RELEASE TO DETACH'
 if(move.hanging)return 'LEDGE  /  SPACE UP  ·  S DROP'
 if(move.side)return 'WALL RUN  /  SPACE TO KICK'
 if(move.sliding)return 'SLIDE  /  SPACE TO JUMP'
 if(performance.now()<missUntil)return swingMiss?'AIM AT A HIGHER EDGE':'AIM AT A CLOSER ROOF OR WALL'
 if(ride.active)return pos.x>245?'APPROACHING CITY EDGE':'SKYRAIL  ·  SPACE TO JUMP'
 if(Math.abs(pos.x+46)<10.5&&Math.abs(pos.z+172.45)<2.26&&Math.abs(pos.y-82)<.4){
   const wait=ride.arrival(pos,city.params.train.speed)
   return wait>0?'TRAIN IN '+wait+' S':'STEP ONTO TRAIN'
 }
 if(pickup)return pickup.road&&!pickup.claimed?'E  /  HIJACK':'E  /  DRIVE'
 return climbing?'CLIMB':dash>0?'DASH '+dash.toFixed(1):'LMB  PULL   ·   RMB  SWING'
}
const viewer=new V(),forward=new V()
function updateLife(dt,pose){
 viewer.fromArray(pose.position)
 forward.fromArray(pose.target).sub(viewer).normalize()
 life.update(dt,viewer,forward,null,!!online?.state,road.visible)
 if(party&&online?.state){
   const time=online.time
   party(time+stageOffset,viewer,online.state.people,pos,!!reducedMotion?.matches)
   if(!wardrobe.earned&&!driving.car&&onFloor(pos)&&online.gesture?.name==='Dance'&&time-online.gesture.start<gestureDuration){
     wardrobe.unlock()
     mix?.discover(false)
     unlockUntil=performance.now()+6500
   }
 }
}
const meter=document.querySelector('#meter')
let sampleStart=0,frames=0
function frame(elapsed){
 if(!arrival){
   const pose=title.advance(Math.min(elapsed,.1))
   if(pose)city.setCameraPose(pose)
   updateLife(Math.min(elapsed,.1),pose??city.getCameraPose())
   return
 }
 // The menu releases input while the shared city and local physics keep running.
 if(!online?.state)return
 online.update(Math.min(.075,elapsed),pos)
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
     road.visible=true
     if(!updateTrails)cueTrain(online.time)
     updateTrails=null
     document.body.classList.remove('arriving')
   }
   return
 }
 const now=performance.now()
 if(!meter.hidden){
   if(!sampleStart)sampleStart=now
   frames++
   if(now-sampleStart>=1000){
     meter.textContent=Math.round(frames*1000/(now-sampleStart))+' FPS'
     sampleStart=now
     frames=0
   }
 }else{sampleStart=frames=0}
 const dt=Math.min(.075,elapsed)
 const transition=respawn.advance(dt)
 if(transition.relocate){
   online.send('reset')
   reset()
   mix?.land(14)
 }
 if(!visor.hidden){
   visor.style.setProperty('--cover',transition.cover)
   visor.hidden=!transition.active
 }
 cueTrain(online.time,1-Math.exp(-dt*3))
 ride.sync(pos)
 if(ride.active&&pos.x>=cityEdge)pos.x=cityEdge
 if(driving.car){
   const car=driving.car
   pos.set(car.x,car.y,car.z)
   driving.follow(dt,online.state,online.predictedSpeed)
 }else{
   nearby=solids.filter(m=>!m.fallen&&m.bounds.distanceToPoint(pos)<7)
   driving.parkedSolids(pos,nearby)
   const count=Math.ceil(dt*144)
   for(let i=0;i<count&&!transition.active;i++){climbing=false;step(dt/count)}
 }
 updateRoadside(dt)
 crashEffects.update(dt,life.vehicles)
 districts.update(dt)
 sanctuary.update(pos)
 city.weather.advance(dt,reducedMotion?.matches)
 mix?.rain(city.weather.raining?(driving.car ? .36:1):0)
 if(!reducedMotion?.matches){city.advanceAtmosphere(dt);lightBridges(dt)}
 let pose
 if(driving.car){
   const turbo=(held('ShiftLeft')||held('ShiftRight'))&&!held('Space')&&!driving.exiting
   city.updateTurbo(dt,driving.speed,turbo,reducedMotion?.matches)
   pose=driving.camera(held('KeyC'),reducedMotion?.matches)
   eye.fromArray(pose.position)
   yaw=Math.atan2(eye.x-pose.target[0],eye.z-pose.target[2])
   const gear=driving.drift?'DRIFT':driving.speed<-.25?'REVERSE':turbo&&driving.speed>9?'BOOST':'DRIVE'
   instruments(driving.speed,gear,driving.status().split('  /  ')[0])
 }else{
   fov+=(78+Math.min(15,vel.length()*.36)-fov)*Math.min(.075,elapsed)*9
   impact.update(dt,transition.active?0:-vel.y,reducedMotion?.matches)
   runner.update(dt,pos,vel,yaw,pitch+transition.pitch+impact.motion.pitch,climbing,boost>0,
     handClearance,Math.max(transition.crouch,impact.motion.crouch),online.gesture,online.time,!!grapple.anchor,move)
   cable.update(runner.wrist,grapple.anchor)
   pose=playerPose(dt)
   updateAim()
 }
 updateShadow()
 if(!transition.active){
   rush.update(pos,yaw,now,!!driving.car)
   districtPanel.hidden=!!rush.target
   guide.update(dt,pos,yaw,navigation.guidance(pos,yaw,!!driving.car))
 }
 updateLife(dt,pose)
 if(!driving.car){
   pickup=driving.candidate(pos)
   const speed=Math.hypot(vel.x+(ride.active?city.params.train.speed:0),vel.z)
   instruments(speed,'↑ '+Math.round(pos.y)+' M',travelStatus())
 }
 city.setCameraPose(pose)
 if(menu.hidden)navigation.draw(now,pos,yaw,!!driving.car,online.state.people,online.state.id,life.parked)
 updateSound()
}
city.start()

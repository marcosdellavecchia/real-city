import {createRunner} from './runner.js'
import {installRailway} from './railway.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
const menu=document.querySelector('main'),button=document.querySelector('button'),hud=document.querySelector('output')
import {installCityLife} from './city-life.js'
import {installBeacons} from './beacons.js'
import {createMix} from './sound.js'
import {arrivalPath,titleCamera} from './arrival.js'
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
const life=installCityLife(city.scene,solids)
const pos=new V(-46,300,-264),vel=new V(),origin=new V()
pos.y-=cast(pos,down,310)
const runner=createRunner(city.scene)
const probe=new V(), direction=new V()
function handClearance(wrist){
 probe.set(wrist.x,wrist.y,0).applyAxisAngle(up,yaw).add(pos)
 direction.set(-Math.sin(yaw),0,-Math.cos(yaw))
 return cast(probe,direction,.75)
}
const spawn=pos.clone(),keys=new Set(),held=k=>+keys.has(k)
let yaw=Math.PI+.09,pitch=.18,jumps=0,dash=0,boost=0,climbing=false
function reset(){
 runner.reset()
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
const walkway=installRailway(train,solids)
if(walkway)city.scene.add(walkway)
const cars=train?.children.find(m=>m.isInstancedMesh)
const carMatrix=new T.Matrix4(), offset=new V()
function updateSound(dt){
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
 mix.move(dt,vel.length(),vel.y===0&&jumps===0,climbing,distance,pan)
}

// Keep the landing shot intact until the first launch. Pause freezes the flight.
const eye=new V(), target=new V(), rotation=new T.Euler(0,0,0,'YXZ')
let fov=78
function playerPose(){
 eye.copy(pos).y+=1.65
 rotation.set(pitch,yaw,0,'YXZ')
 target.set(0,0,-1).applyEuler(rotation).add(eye)
 return {position:eye.toArray(),target:target.toArray(),fov}
}
const title=titleCamera(city.getCameraPose())
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)')
let arrival=null
document.onmouseleave=()=>title.point(0,0)
const duration=2.8
let flight=0
button.disabled=false
button.textContent='START GAME  ↗'
button.onclick=async()=>{
 arrival??=arrivalPath(city.getCameraPose(),playerPose())
 menu.hidden=true
 document.body.classList.add("started")
 try{startAudio()}catch(error){console.warn(error)}
 try{await city.canvas.requestPointerLock()}catch{}
}
function enterRoof(){
 document.body.classList.remove("arriving")
 // Time the first crossing from entry, independent of time spent on the menu.
 if(cars){
   const settings=city.params.train
   cars.getMatrixAt(0,carMatrix)
   settings.phase=(settings.phase+1+(-184-carMatrix.elements[14])/800)%1
 }
}
function pause(){
 if(!menu.hidden)return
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
 if(flight>=duration&&menu.hidden&&(document.pointerLockElement||e.buttons)){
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
 if(flight<duration)return
 if(e.code==='KeyR')reset()
 if(e.code==='Space'&&jumps<2){mix?.jump(jumps===1);vel.y=14;jumps++}
 if(e.code==='KeyE'&&dash<=0){mix?.dash();dash=1.3;boost=.19;vel.set(-42*Math.sin(yaw),Math.max(3,vel.y),-42*Math.cos(yaw))}
}
const axes=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1)]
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
 }
 vel.y=climbing?18:vel.y-32*dt
 if(climbing)jumps=1
 if(vel.y>0&&cast(origin.copy(pos).setY(pos.y+1.65),up,.25+vel.y*dt)<Infinity)vel.y=0
 const ground=Math.max(0,pos.y+.34-cast(origin.copy(pos).setY(pos.y+.34),down,2))
 pos.y+=vel.y*dt
 if(pos.y<=ground&&vel.y<=0){
   if(vel.y < -5)mix?.land(-vel.y)
   pos.y=ground;vel.y=0;jumps=0
 }
 if(Math.max(Math.abs(pos.x),Math.abs(pos.z))>280)reset()
}
function frame(elapsed){
 if(!arrival||menu.hidden)life.update(Math.min(elapsed,.1))
 if(!arrival){
   const pose=title.advance(Math.min(elapsed,.1))
   if(pose)city.setCameraPose(pose)
   return
 }
 if(!menu.hidden)return
 if(flight<duration){
   flight=Math.min(duration,flight+Math.min(elapsed,.1))
   city.setFlightProgress(flight/duration)
   city.setCameraPose(arrival(flight/duration))
   if(flight===duration)enterRoof()
   return
 }
 const dt=Math.min(.075,elapsed)
 nearby=solids.filter(m=>m.bounds.distanceToPoint(pos)<7)
 const count=Math.ceil(dt*144)
 for(let i=0;i<count;i++){climbing=false;step(dt/count)}
 hud.textContent=Math.round(Math.hypot(vel.x,vel.z)*3.6)+' KM/H　 ↑ '+Math.round(pos.y)+' M　 '+(climbing?'CLIMB':dash>0?'DASH '+dash.toFixed(1):'DASH READY')
 fov+=(78+Math.min(15,vel.length()*.36)-fov)*Math.min(.075,elapsed)*9
 runner.update(dt,pos,vel,yaw,pitch,climbing,boost>0,handClearance)
 city.setCameraPose(playerPose())
 updateSound(dt)
}
city.start()

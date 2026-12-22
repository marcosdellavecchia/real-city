import {openingOffset} from './stage-audio.js'
import {partyColliders} from './party.js'
import {cleanSuit} from './suits.js'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {createFleet,advanceFleet} from './city-life.js'
import {createDriving} from './driving.js'
import {insideRoad} from './perimeter.js'
import {installSanctuary} from './sanctuary.js'
import {grappleRange,controls,capacity,cleanName,cleanChat,emotes,gestureDuration} from './protocol.js'

export async function streets(){
  const data=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer,'')
  scene.updateMatrixWorld()
  const solids=[]
  scene.traverse(m=>{
    if(!m.isMesh||/Shine/.test(m.material.name))return
    m.bounds=new T.Box3().setFromObject(m)
    if(m.bounds.min.y>=12)return
    m.material.side=T.DoubleSide
    m.geometry.boundsTree??=new MeshBVH(m.geometry)
    m.raycast=acceleratedRaycast
    solids.push(m)
  })
  installSanctuary(new T.Group(),solids)
  partyColliders(solids)
  return solids
}

const round=n=>Math.round(n*100)/100
// Four rows between the parapets, starting at the original landing pose.
function spawn(id){
  const i=id-1
  return new T.Vector3(-46+(i%5)*1.2,53.178,-264+Math.floor(i/5)*1.05)
}

export function createWorld(solids){
  const players=new Map(),drivers=new Map(),moving=new Set(),fallen=[]
  const {vehicles,fleet}=createFleet()
  const physics={drivers,moving}
  const traffic=createDriving(vehicles,solids,undefined,physics)
  const stageOffset=openingOffset()
  let time=0
  advanceFleet(vehicles,fleet,0,0,[])
  for(const solid of solids){
    if(!/^(LightsDoubleSided|StreetLights|Railing)/.test(solid.name))continue
    solid.fallen=false
    solid.knockDown=(yaw,speed)=>{
      if(solid.fallen)return
      solid.fallen=true
      fallen.push([solid.name,yaw,speed])
    }
  }
  function join(){
    if(players.size>=capacity)return null
    let id=1
    while(players.has(id))id++
    const p={id,suit:0,name:"Player "+id,pos:spawn(id),yaw:Math.PI+.09,pitch:0,flags:0,keys:0,
      claimedCars:new Set(),inbox:[],tokens:4,refill:time,inputAt:time,credit:.5,seen:0,events:[],revision:0}
    p.drive=createDriving(vehicles,solids,(hit,closing)=>{
      if(p.events.length<6)p.events.push([hit,closing])
    },physics)
    players.set(id,p)
    return p
  }
  function release(p){
    drivers.delete(p.drive.car)
    p.drive.leave()
    p.keys=0
  }
  function leave(p){
    release(p)
    players.delete(p.id)
  }
  // Send only to players already connected. A slow peer cannot retain an
  // unbounded backlog, and a new arrival never receives earlier messages.
  function enqueue(p,event){
    if(p.inbox.length>=50)p.inbox.shift()
    p.inbox.push(event)
  }
  function publish(p,msg){
    const emote=msg.action==='emote'
    const text=emote?msg.value:cleanChat(msg.value)
    if(!text||emote&&!emotes.includes(text))return
    p.tokens=Math.min(4,p.tokens+(time-p.refill)/1.5)
    p.refill=time
    if(p.tokens<1||emote&&p.gesture&&time-p.gesture.start<gestureDuration){
      if(!(p.noticeUntil>time)){
        enqueue(p,{notice:'Wait a moment before sending again.'})
        p.noticeUntil=time+1
      }
      return
    }
    p.tokens--
    if(emote)p.gesture={name:text,start:time}
    for(const other of players.values())enqueue(other,{id:p.id,name:p.name,text,emote})
  }
  function input(p,msg){
    if(msg?.action==='chat'||msg?.action==='emote')return publish(p,msg)
    if(msg?.action==='rename'){
      if(msg.suit!==undefined)p.suit=cleanSuit(msg.suit)
      if(typeof msg.name==='string')p.name=cleanName(msg.name)||'Player '+p.id
      return
    }
    if(!msg||msg.revision!==p.revision)return
    if(msg.action==='reset'){
      release(p)
      p.anchor=undefined
      p.gesture=null
      p.pos.copy(spawn(p.id))
      p.flags=0
      p.revision++
      return
    }
    if(p.drive.car){
      p.keys=Number.isInteger(msg.keys)?msg.keys&63:0
      p.ack=Number.isSafeInteger(msg.seq)?msg.seq:0
      p.inputAt=time
      if(msg.action==='exit')p.drive.requestExit()
      return
    }
    // The local runner predicts jumps, wall contacts and grapple motion.
    // Charge movement against elapsed server time, including short network stalls.
    if(!Array.isArray(msg.pose)||msg.pose.length!==6||!msg.pose.every(Number.isFinite))return
    const [x,y,z,yaw,pitch,flags]=msg.pose
    const cost=Math.max(Math.hypot(x-p.pos.x,z-p.pos.z)/92,Math.abs(y-p.pos.y)/155)
    if(cost>p.credit||!insideRoad(x,z)||y<0||y>350||Math.abs(yaw)>1e6||Math.abs(pitch)>1.6){
      p.revision++
      return
    }
    p.credit-=cost
    const a=msg.anchor
    p.anchor=Array.isArray(a)&&a.length===3&&a.every(Number.isFinite)&&
      Math.hypot(a[0]-x,a[1]-y,a[2]-z)<=grappleRange+3?a:undefined
    p.pos.set(x,y,z)
    p.yaw=yaw;p.pitch=pitch;p.flags=flags&63
    if(msg.action==='enter'&&Number.isInteger(msg.vehicle)){
      const car=vehicles[msg.vehicle]
      if(!car||car.driven||p.drive.candidate(p.pos)!==car)return
      p.anchor=undefined
      p.drive.enter(car,p.pos)
      drivers.set(car,p.drive)
      p.ack=0
      p.inputAt=time
      p.flags=p.keys=0
      p.revision++
    }
  }
  function tick(dt){
    time+=dt
    traffic.advanceTraffic(dt)
    const viewers=[]
    for(const p of players.values()){
      viewers.push(p.pos)
      p.credit=Math.min(.5,p.credit+dt)
      const drive=p.drive,car=drive.car
      if(!car)continue
      if(time-p.inputAt>.35)p.keys=16
      drive.advance(dt,p.pos,k=>+(!!(p.keys&controls[k])))
      if(drive.impact>5)p.bump=Math.max(p.bump||0,drive.impact)
      if(!drive.car){
        drivers.delete(car)
        p.revision++
      }
    }
    advanceFleet(vehicles,fleet,dt,time,viewers,(v,next)=>{
      for(const driver of drivers.values())driver.incoming(v,next)
    },traffic.clearPass)
  }
  function snapshot(p){
    const people=[]
    for(const other of players.values()){
      const {id,pos,yaw,pitch,flags,drive,revision}=other
      const gesture=other.gesture
      people.push({id,anchor:other.anchor,gesture:gesture&&time-gesture.start<gestureDuration?gesture:undefined,name:other.name,suit:other.suit,x:round(pos.x),y:round(pos.y),z:round(pos.z),yaw,pitch,flags,
        car:vehicles.indexOf(drive.car),revision})
    }
    const cars=[]
    vehicles.forEach((v,i)=>{
      // Send a final position when a reclaimed car leaves the stream so
      // clients approaching its old location don't see a phantom vehicle.
      const released=!v.claimed&&p.claimedCars.delete(i)
      if(v.claimed)p.claimedCars.add(i)
      if(p.initialized&&!released&&!v.driven&&!v.claimed&&(p.pos.x-v.x)**2+(p.pos.z-v.z)**2>200**2)return
      cars.push([i,round(v.x),round(v.y??0),round(v.z),Math.round(v.yaw*1000)/1000,
        +!!v.claimed,+!!v.driven,+!!v.skidding,+!!v.waiting,
        ...(v.driven||v.nose||v.tail?[Math.round((v.suspension?.pitch||0)*1000),
          Math.round((v.suspension?.bank||0)*1000),round(v.nose||0),round(v.tail||0)]:[])])
    })
    const {speed,exiting,blocked}=p.drive
    const state={time,id:p.id,people,cars,speed,exiting,blocked,bump:p.bump,
      crashes:p.events.splice(0),fallen:fallen.slice(p.seen)}
    if(p.drive.car)state.drive={...p.drive.motionState(),exiting,keys:p.keys,ack:p.ack,age:time-p.inputAt}
    if(p.inbox.length)state.messages=p.inbox.splice(0)
    if(!p.initialized)state.stageOffset=stageOffset
    p.bump=0;p.seen=fallen.length;p.initialized=true
    return state
  }
  return {join,leave,tick,input,snapshot,players,vehicles}
}

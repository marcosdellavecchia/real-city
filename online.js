import {createCable} from './grapple.js'
import {palette} from './suits.js'
import {createPrediction} from './prediction.js'
import {nameplate} from './nameplate.js'
import * as T from 'three'
import {createRunner} from './runner.js'
import {capacity,controls} from './protocol.js'

const clear=()=>Infinity
function avatar(scene,id,vehicles){
  const tag=nameplate(scene,id)
  const body=createRunner(scene)
  const cable=createCable(scene)
  const helmet=new T.Group()
  const shell=new T.Mesh(new T.SphereGeometry(.15,14,10),
    new T.MeshBasicMaterial({color:0x304361}))
  shell.scale.set(.9,1.12,1)
  const visor=new T.Mesh(new T.BoxGeometry(.235,.054,.105),
    new T.MeshBasicMaterial())
  visor.position.z=-.095
  helmet.add(shell,visor)
  body.root.getObjectByName('Torso').add(helmet)
  helmet.position.set(0,.645,-.065)
  const pos=new T.Vector3(),velocity=new T.Vector3(),target=new T.Vector3()
  let yaw=0,suit
  function draw(dt,p,eye,time){
    if(suit!==(p.suit??0)){
      suit=p.suit??0
      body.setSuit(suit)
      const {shell:paint,neon}=palette(suit)
      shell.material.color.set(paint)
      visor.material.color.set(neon).multiplyScalar(2)
      tag.tint(neon)
    }
    target.set(p.x,p.y,p.z)
    const distance=target.distanceTo(eye)
    if(p.car>=0||distance>170||distance<.75){
      const car=vehicles[p.car]
      tag.update(p.gesture?p.name+' · '+p.gesture.name:p.name,car??target,distance,car?.type===6?2.65:2.3)
      cable.update(null,null)
      body.root.visible=false
      return
    }
    const snap=!body.root.visible||pos.distanceToSquared(target)>15**2
    if(snap){pos.copy(target);yaw=p.yaw}
    const k=1-Math.exp(-dt*19)
    velocity.subVectors(target,pos).multiplyScalar(k/Math.max(.001,dt))
    if(Math.abs(velocity.y)<.25)velocity.y=0
    pos.lerp(target,k)
    yaw+=Math.atan2(Math.sin(p.yaw-yaw),Math.cos(p.yaw-yaw))*k
    helmet.rotation.x=p.pitch*.65
    tag.update(p.name,pos,distance,2.02)
    body.update(dt,pos,velocity,yaw,p.pitch,p.flags&1,p.flags&2,clear,0,p.gesture,time,!!p.anchor,{
      sliding:p.flags&4,hanging:p.flags&8,side:p.flags&16?1:p.flags&32?-1:0
    })
    cable.update(body.wrist,p.anchor)
  }
  function dispose(){
    cable.dispose()
    tag.dispose()
    scene.remove(body.root)
    const materials=new Set()
    body.root.traverse(m=>{
      if(m.isMesh){m.geometry.dispose();materials.add(m.material)}
    })
    for(const m of materials)m.dispose()
  }
  return {draw,dispose,say:tag.say}
}

export function connectCity({scene,vehicles,solids,keys,name,suit,ready,closed,change,crash,bump,readPose,readAnchor,receive,menuOpen}){
  const status=document.querySelector('#online')
  const props=new Map(solids.filter(s=>s.knockDown).map(s=>[s.name,s]))
  const peers=new Map()
  const endpoint=document.querySelector('meta[name="city-socket"]').content||
    (location.protocol==='https:'?'wss://':'ws://')+location.host+'/city'
  const socket=new WebSocket(endpoint)
  function publish(action,value){
    if(self&&socket.readyState===1)socket.send(JSON.stringify({action,value}))
  }
  function rename(value,suit){
    if(socket.readyState===1)socket.send(JSON.stringify({action:'rename',name:value,suit}))
  }
  const prediction=createPrediction(solids)
  let ping,probe=0
  function measure(){
    probe=performance.now()
    socket.send(JSON.stringify({ping:probe}))
  }
  socket.onopen=()=>{rename(name,suit);measure()}
  let state,self,last=performance.now(),sent=0,message='',until=0
  const watchdog=setInterval(()=>{
    if(performance.now()-last>10000)socket.close()
    else if(socket.readyState===1){
      if(performance.now()-probe>=2000)measure()
      if(self&&performance.now()-sent>1000)send()
    }
  },1000)
  function send(action,vehicle){
    if(!self||socket.readyState!==1||socket.bufferedAmount>32000)return
    let mask=0
    // Hold the brake in both prediction and the server simulation, including
    // when a pending vehicle takeover completes with the menu already open.
    if(self.car>=0&&menuOpen?.())mask=controls.Space
    else for(const key of keys)mask|=controls[key]||0
    sent=performance.now()
    const seq=self.car>=0?prediction.record(sent/1000,mask,action):undefined
    socket.send(JSON.stringify({revision:self.revision,pose:readPose(),anchor:readAnchor?.()??undefined,keys:mask,action,vehicle,seq}))
  }
  socket.onclose=e=>{
    clearInterval(watchdog)
    for(const peer of peers.values())peer.dispose()
    status.hidden=true
    closed(e.code===4001)
  }
  socket.onmessage=e=>{
    const packet=JSON.parse(e.data)
    if(Number.isFinite(packet.pong)){
      const sample=performance.now()-packet.pong
      ping=ping===undefined?sample:ping*.75+sample*.25
      return
    }
    last=performance.now()
    const first=!state,previous=self
    state=packet
    self=state.people.find(p=>p.id===state.id)
    for(const p of state.people){
      if(p===self)continue
      if(peers.has(p.id)){
        peers.get(p.id).name=p.name
        continue
      }
      peers.set(p.id,{...avatar(scene,p.id,vehicles),name:p.name})
      if(!first){message=p.id;until=last+2200}
    }
    for(const [id,peer] of peers){
      if(state.people.some(p=>p.id===id))continue
      peer.dispose();peers.delete(id)
      message=peer.name+' LEFT';until=last+2200
    }
    const label=self.name+'   /   '+state.people.length+' OF '+capacity+' ONLINE'+(ping===undefined?'':'   ·   '+Math.round(ping)+' ms')
    const event=typeof message==='number'?peers.get(message)?.name+' JOINED':message
    const text=last<until?label+'   ·   '+event:label
    if(status.textContent!==text)status.textContent=text
    status.hidden=false
    if(state.messages)for(const event of state.messages){
      receive(event)
      if(!event.emote&&event.text)peers.get(event.id)?.say(event.text)
    }
    for(const [name,yaw,speed] of state.fallen)props.get(name)?.knockDown(yaw,speed)
    for(const args of state.crashes)crash(...args)
    if(state.bump)bump(state.bump)
    for(const [id,x,y,z,yaw,claimed,driven,skidding,waiting,pitch=0,bank=0,nose=0,tail=0] of state.cars){
      const v=vehicles[id]
      v.goal={x,y,z,yaw}
      v.nose=nose;v.tail=tail
      v.pitchTarget=driven?pitch/1000:0
      v.bankTarget=driven?bank/1000:0
      if(first||v.driven!==!!driven||(id!==self.car||!state.drive)&&Math.hypot(x-v.x,z-v.z)>8)Object.assign(v,v.goal)
      v.claimed=!!claimed;v.driven=!!driven;v.skidding=!!skidding;v.waiting=!!waiting
    }
    if(first||self.revision!==previous.revision)prediction.reset()
    if(first)ready(self)
    else if(self.revision!==previous.revision){
      change(self)
      if(self.car>=0)send()
    }
  }
  const clock=()=>state.time+Math.min(.15,(performance.now()-last)/1000)
  function update(dt,pos){
    if(!state)return
    if(performance.now()-sent>=45)send()
    const local=state.drive&&vehicles[self.car]
    if(local)prediction.update(performance.now()/1000,last/1000,local,state)
    const k=1-Math.exp(-dt*24)
    for(const v of vehicles){
      const g=v.goal
      if(!g||v===local)continue
      v.x+=(g.x-v.x)*k;v.y+=(g.y-v.y)*k;v.z+=(g.z-v.z)*k
      v.yaw+=Math.atan2(Math.sin(g.yaw-v.yaw),Math.cos(g.yaw-v.yaw))*k
    }
    const time=clock()
    for(const p of state.people)peers.get(p.id)?.draw(dt,p,pos,time)
  }
  return {update,send,rename,publish,get predictedSpeed(){return state?.drive?prediction.speed:undefined},get gesture(){return self?.gesture},get state(){return state},get time(){return clock()},close(){socket.close()}}
}

import * as T from 'three'
import {circuit,throughGate,raceArch} from './circuit.js'
import {model} from './city-life.js'

export function course(clock){
  return [
    {x:-41,y:55.215,z:-248,label:'Start gate'},
    {x:-41,y:63.48,z:-191,label:'Skybridge'},
    {x:-10,y:64,z:-187,label:'East span',east:true},
    {...clock,label:'Funding Clock',east:true}
  ]
}

// Only assist the launch lane. Strafing, turning away, jumping or using the
// grapple gives control back immediately. Clear the vents before the steps.
export function launchLane(p,wish,vel){
  if(p.x< -47||p.x> -39||p.z< -266||p.z> -248||p.y<53||p.y>56||wish.z<.92)return false
  const lateral=T.MathUtils.clamp((-41-p.x)*.48,-.94,.94)
  wish.set(lateral,0,Math.sqrt(1-lateral*lateral))
  return p.z< -259.9&&p.z> -264.5&&p.y<53.3&&vel.y===0
}

// Swept check so a fast dash cannot skip a gate between rendered frames.
export function crosses(a,b,gate){
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
  const x=gate.x-a.x,y=gate.y+1-a.y,z=gate.z-a.z
  const t=T.MathUtils.clamp((dx*x+dy*y+dz*z)/(dx*dx+dy*dy+dz*dz||1),0,1)
  return Math.hypot(x-dx*t,y-dy*t,z-dz*t)<=2.65
}
export function trial(gates,best=0,cross=crosses){
  let index=-1,start=0,previous=new T.Vector3()
  return {
    get index(){return index},
    get best(){return best},
    elapsed:now=>index>0?now-start:0,
    arm(pos,rollingStart){
      index=rollingStart===undefined?0:1
      start=rollingStart??0
      previous.copy(pos)
    },
    cancel(){index=-1},
    advance(pos,now){
      if(index<0)return
      const hit=cross(previous,pos,gates[index])
      previous.copy(pos)
      if(!hit)return
      if(index++===0)start=now
      if(index<gates.length)return {cue:true}
      index=-1
      const time=now-start,record=!best||time<best
      if(record)best=time
      return {time,record}
    }
  }
}

function arch(){
  const cyan=new T.Color(.08,3,3.3),white=new T.Color(2.5,3,3.5)
  const geometry=model(box=>{
    for(const side of [-1,1]){
      const x=side*1.85
      box(x,1.6,0,.19,3.2,.28,0x163558)
      box(x,1.6,0,.23,2.95,.12,cyan)
      for(let i=0;i<5;i++)box(x,.36+i*.2,0,.26,.055,.34,white)
      box(x,3.25,0,.33,.42,.4,cyan)
      box(side*1.45,3.45,0,.95,.09,.12,white)
    }
    box(0,3.45,0,2,.05,.08,cyan)
    box(0,.055,0,3.6,.035,.12,cyan)
    for(let i=0;i<3;i++)for(const side of [-1,1])
      box(side*.37,.065,-.6-i*.69,.84,.04,.13,cyan,side*.48)
  })
  return new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true}))
}

const roofKey='real-city.rooftop-rush.v1',streetKey='real-city.neon-circuit.v1'
const seconds=ms=>(ms/1000).toFixed(2)+'s'
export function installRush(scene,clock,cue){
  const roofs=course(clock),roofArch=arch(),streetArch=raceArch(model)
  roofArch.visible=streetArch.visible=false
  scene.add(roofArch,streetArch)
  function record(key){
    try{
      const best=Number(localStorage.getItem(key))
      if(Number.isFinite(best)&&best>0)return best
    }catch{}
    return 0
  }
  const rooftop=trial(roofs,record(roofKey)),street=trial(circuit,record(streetKey),throughGate)
  let run=rooftop,gate=roofArch,gates=roofs,key=roofKey
  function mode(driving){
    if(!!driving===(run===street))return
    cancel()
    run=driving?street:rooftop
    gates=driving?circuit:roofs
    gate=driving?streetArch:roofArch
    key=driving?streetKey:roofKey
  }
  const panel=document.querySelector('#race')
  const [title,summary,detail]=panel.children
  let result='',until=0,rolling=null
  function cancel(){
    run.cancel()
    gate.visible=false
    until=0
    rolling=null
  }
  function toggle(pos,driving=false){
    mode(driving)
    if(run.index>=0){cancel();return}
    // The finish is also the start of the next lap. Keep counting while
    // the result is displayed, so selecting another lap never saves time.
    run.arm(pos,rolling?.start)
    rolling=null
    until=0
    gate.visible=true
  }
  function update(pos,yaw,now,driving=false){
    mode(driving)
    if(rolling){
      if(now>=until||throughGate(rolling.previous,pos,circuit[1]))rolling=null
      else rolling.previous.copy(pos)
    }
    const event=run.advance(pos,now)
    if(event){
      cue(!event.cue)
      if(!event.cue){
        gate.visible=false
        result=seconds(event.time)+(event.record?'  /  NEW BEST':'  /  FINISH')
        until=now+8500
        if(driving)rolling={start:now,previous:pos.clone()}
        if(event.record)try{localStorage.setItem(key,String(run.best))}catch{}
      }
    }
    const target=gates[run.index]
    const near=driving||Math.abs(pos.x+43)<9&&Math.abs(pos.z+263)<7&&Math.abs(pos.y-53)<4
    panel.hidden=!target&&!near&&now>=until
    if(panel.hidden)return
    const pb=run.best?'BEST '+seconds(run.best):'AFTER DARK'
    let header=pb,main=driving?'Neon Circuit':'Rooftop Rush',hint='G  /  START TIME TRIAL'
    if(target){
      gate.position.set(target.x,target.y,target.z)
      gate.rotation.y=driving?Math.atan2(target.nx,target.nz):target.east?Math.PI/2:0
      const angle=Math.atan2(target.x-pos.x,pos.z-target.z)+yaw
      const arrow='↑↗→↘↓↙←↖'[T.MathUtils.euclideanModulo(Math.round(angle*4/Math.PI),8)]
      header=run.index?'RUSH  /  '+run.index+' OF 3    '+seconds(run.elapsed(now)):'RUSH  /  CROSS TO START'
      main=target.label+'  '+arrow+' '+Math.round(pos.distanceTo(gate.position))+' m'
      hint=['HOLD W  /  AUTO VAULT','SHIFT  /  SPRINT','TURN LEFT  /  DOUBLE JUMP','JUMP OFF THE BRIDGE'][run.index]
      if((!run.index&&!near)||pos.y<48)hint='G  CANCEL   ·   R  RESET'
      if(driving){
        header=run.index?'CIRCUIT  /  '+run.index+' OF 7    '+seconds(run.elapsed(now)):'NEON CIRCUIT  /  START'
        const passed=(pos.x-target.x)*target.nx+(pos.z-target.z)*target.nz>=0
        hint=(passed?'RETURN BEHIND GATE':target.hint.toUpperCase())+'  ·  G CANCEL'
      }
    }else if(now<until){
      header=(driving?'NEON CIRCUIT':'ROOFTOP RUSH')+'  /  '+pb
      main=result
      hint=driving?(rolling?'G  /  CONTINUE LAP':'G  /  REARM START'):'R  /  RETURN TO ROOF'
    }
    for(const [el,value] of [[title,header],[summary,main],[detail,hint]])
      if(el.textContent!==value)el.textContent=value
  }
  return {toggle,cancel,update,get target(){return gates[run.index]},get launching(){return run===rooftop&&run.index===0}}
}

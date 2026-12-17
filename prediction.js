import {Vector3} from 'three'
import {createDriving} from './driving.js'
import {controls} from './protocol.js'

// Only simulate the driver's car against static geometry. Shared traffic,
// vehicle transfers and destructible props always come from the server.
export function createPrediction(solids){
  const sim=createDriving([],solids,undefined,{preview:true})
  const pos=new Vector3(),history=[]
  let recovering=false,frameTime,offset,transit,fresh,seen
  let seq=0,shadow,previous,cursor,mask,dx=0,dz=0,dyaw=0
  const held=key=>+(!!(mask&controls[key]))
  function reset(){
    sim.leave()
    offset=transit=seen=shadow=previous=undefined
    history.length=0
    recovering=false
    dx=dz=dyaw=0
  }
  function record(time,keys,action){
    history.push({seq:++seq,time,keys,exit:action==='exit'})
    if(history.length>80)history.shift()
    return seq
  }
  function advance(end){
    if(end>cursor)sim.advance(end-cursor,pos,held)
    cursor=end
  }
  function replay(end,ack){
    for(const cmd of history){
      if(cmd.seq<=ack||cmd.time>end||(!cmd.exit&&cmd.keys===mask))continue
      advance(Math.max(cursor,cmd.time))
      mask=cmd.keys
      if(cmd.exit)sim.requestExit()
    }
    advance(end)
  }
  function update(now,received,car,state){
    const base=state.drive
    // WebSockets deliver in order. After a network stall the first packets
    // may describe the road seconds ago. Compare elapsed time on both clocks
    // and let the queue drain before using a snapshot for reconciliation.
    if(seen!==state.drive){
      seen=state.drive
      const delay=received-state.time
      if(transit===undefined||received-fresh>2.5)transit=delay
      if(delay-transit<.12){
        transit=Math.min(delay,transit+.001)
        fresh=received
      }else recovering=true
    }
    const stale=received!==fresh
    const end=Math.min(now,fresh+2.5)
    // When packets resume after the prediction limit, the simulation clock
    // catches up all at once. Only advance the displayed pose by one frame.
    const dt=now-frameTime
    frameTime=now
    const continuous=shadow&&dt>=0&&dt<.35
    if(continuous&&end-cursor>dt+.001)recovering=true
    if(!shadow){
      shadow={type:car.type,...base}
      sim.enter(shadow,pos)
    }
    if(continuous){
      // Integrate this frame before measuring correction error. Smoothing
      // the entire displacement here would also delay steering and throttle.
      replay(Math.min(end,cursor+dt),previous.ack)
    }
    if((base!==previous&&!stale)||!continuous){
      const x=shadow.x,z=shadow.z,yaw=shadow.yaw
      sim.restoreMotion(base,pos)
      mask=base.keys
      while(history.length&&history[0].seq<base.ack)history.shift()
      const first=history[0]
      // The server has already simulated 'age' seconds of the acked input.
      // Use the local send time so the two machines need no shared clock.
      let start=first?.time
      if(first?.seq===base.ack){
        // Travel time varies even on a straight road. One noisy ack should
        // never move the replay clock forward or back by an entire frame.
        const sample=first.time+base.age-state.time
        if(!continuous||offset===undefined||Math.abs(sample-offset)>.25)offset=sample
        else if(base.ack!==previous.ack){
          offset+=Math.max(-.002,Math.min(.002,(sample-offset)*.075))
        }
        start=state.time+offset
      }
      cursor=Math.max(end-.35,Math.min(end,start??received))
      replay(end,base.ack)
      dx+=x-shadow.x
      dz+=z-shadow.z
      dyaw+=yaw-shadow.yaw
      if(!continuous||state.bump||state.crashes?.length||Math.hypot(dx,dz)>(recovering?8:4)||Math.abs(dyaw)>.65)dx=dz=dyaw=0
      previous=base
    }
    const error=Math.hypot(dx,dz)
    if(!stale&&error<.25)recovering=false
    let decay=continuous?Math.exp(-dt*16):0
    if(recovering&&error>0)decay=Math.max(decay,1-dt*12/error)
    dx*=decay
    dz*=decay
    dyaw*=decay
    car.x=shadow.x+dx
    car.y=shadow.y
    car.z=shadow.z+dz
    car.yaw=shadow.yaw+dyaw
    car.skidding=shadow.skidding??car.skidding
  }
  return {record,update,reset,get speed(){return sim.speed}}
}

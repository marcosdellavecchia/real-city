import test from 'node:test'
import assert from 'node:assert/strict'
import {Box3,Matrix4,Vector3} from 'three'
import {createPrediction} from './prediction.js'
import {createWorld} from './world.mjs'

function setup(){
  const w=createWorld([]),p=w.join()
  const vehicle=w.vehicles.findIndex(v=>v.x===-46&&v.z===-245.14)
  w.input(p,{action:'enter',vehicle,revision:0,pose:[-46,0,-245,0,0,0]})
  return {w,p,car:{...p.drive.car}}
}

test('200 ms round trip responds within a frame and reconciles without double acceleration',()=>{
  const {w,p,car}=setup(),prediction=createPrediction([])
  const inputs=[],snapshots=[]
  let packet=w.snapshot(p),received=0
  assert.equal(w.snapshot(w.join()).drive,undefined)
  for(let i=0;i<=108;i++){
    const now=i/60
    if(i%3===0){
      const keys=i<30?1:i<45?5:16
      inputs[i+6]={revision:1,keys,seq:prediction.record(now,keys)}
    }
    if(i)w.tick(1/60)
    if(inputs[i])w.input(p,inputs[i])
    if(i%3===0)snapshots[i+6]=w.snapshot(p)
    if(snapshots[i]){packet=snapshots[i];received=now}
    const lastX=car.x
    prediction.update(now,received,car,packet)
    if(i===1){
      assert.ok(car.x>-46)
      assert.equal(p.drive.car.x,-46)
    }
    if(i===31){
      assert.ok(car.yaw>0)
      assert.equal(p.drive.car.yaw,0)
    }
    if(i<=30)assert.ok(Math.abs(prediction.speed-now*14)<.001)
    if(i===46)assert.ok(prediction.speed<10)
    assert.ok(Math.abs(car.x-lastX)<.2)
  }
  assert.equal(prediction.speed,0)
  assert.ok(Math.hypot(car.x-p.drive.car.x,car.z-p.drive.car.z)<.01)
})

test('prediction respects walls without mutating street props or server vehicles',()=>{
  const {w,p,car}=setup()
  function obstacle(x){
    return {geometry:{},matrixWorld:new Matrix4(),
      bounds:new Box3(new Vector3(x,.6,-250),new Vector3(x+.5,4,-240))}
  }
  const prop=obstacle(-43)
  prop.knockDown=()=>assert.fail('only the server may knock down a prop')
  const prediction=createPrediction([prop,obstacle(-39)])
  const state=w.snapshot(p)
  state.drive.speed=35
  prediction.record(0,1)
  prediction.update(0,0,car,state)
  prediction.update(.3,0,car,state)
  assert.ok(car.x>-43&&car.x<-39)
  assert.equal(p.drive.car.x,-46)
  prediction.reset()
  prediction.update(1,1,car,w.snapshot(p))
  assert.equal(car.x,-46)
  assert.equal(prediction.speed,0)
})

test('stalls bound speculation and a confirmed impact clears positional drift',()=>{
  const {w,p,car}=setup(),prediction=createPrediction([])
  const packet=w.snapshot(p)
  prediction.record(0,1)
  prediction.update(0,0,car,packet)
  for(let i=1;i<=150;i++)prediction.update(i/60,0,car,packet)
  const x=car.x
  prediction.update(2.65,0,car,packet)
  assert.equal(car.x,x)
  const hit=w.snapshot(p)
  hit.bump=10
  hit.drive.ack=prediction.record(2.7,0)
  hit.time=2.7
  prediction.update(2.7,2.7,car,hit)
  assert.equal(car.x,-46)
})

test('uneven input delivery keeps straight-line motion close to the speedometer',()=>{
  const {w,p,car}=setup(),prediction=createPrediction([])
  const inputs=[],snapshots=[],delay=[6,7,6,5,7,5]
  let packet=w.snapshot(p),received=0
  for(let i=0;i<=140;i++){
    const now=i/60
    if(i%3===0){
      const arrival=i+delay[(i/3)%delay.length]
      inputs[arrival]={revision:1,keys:1,seq:prediction.record(now,1)}
    }
    if(i)w.tick(1/60)
    if(inputs[i])w.input(p,inputs[i])
    if(i%3===0)snapshots[i+6]=w.snapshot(p)
    if(snapshots[i]){packet=snapshots[i];received=now}
    const x=car.x
    prediction.update(now,received,car,packet)
    if(i>36)assert.ok(Math.abs((car.x-x)*60-prediction.speed)<1)
  }
})

test('a half-second snapshot outage does not teleport the car on recovery',()=>{
  const {w,p,car}=setup(),prediction=createPrediction([])
  let packet=w.snapshot(p),received=0
  for(let i=0;i<=166;i++){
    const now=i/60
    if(i)w.tick(1/60)
    if(i%3===0){
      w.input(p,{revision:1,keys:1,seq:prediction.record(now,1)})
      if(i<78||i>=108){packet=w.snapshot(p);received=now}
    }
    const x=car.x
    prediction.update(now,received,car,packet)
    if(i>78)assert.ok(car.x-x>.25)
    assert.ok(car.x-x<.8,'excessive movement on frame '+i)
  }
  assert.ok(Math.abs(car.x-p.drive.car.x)<.05)
})

test('a 2.1 s gap and queued packets allow continuous throttle, steering and braking',()=>{
  const {w,p,car}=setup(),prediction=createPrediction([])
  const queue=[]
  let packet=w.snapshot(p),received=0
  for(let i=0;i<200;i++){
    const now=i/60
    if(i)w.tick(1/60)
    if(i%3===0){
      const keys=i<60?1:i<72?5:i<93?16:1
      w.input(p,{revision:1,keys,seq:prediction.record(now,keys)})
      queue.push(w.snapshot(p))
    }
    if(i<30||i>=156){
      // Old snapshots arrive in batches over several render frames.
      for(let j=0;j<5&&queue.length;j++){packet=queue.shift();received=now}
    }
    const x=car.x
    prediction.update(now,received,car,packet)
    if(i===63)assert.ok(car.yaw>.001)
    if(i===90)assert.ok(prediction.speed<8)
    if(i>30)assert.ok(car.x-x>.025&&car.x-x<.65,'unexpected motion on frame '+i)
  }
  assert.ok(Math.hypot(car.x-p.drive.car.x,car.z-p.drive.car.z)<.05)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {createWorld,streets} from './world.mjs'
import {createDriving} from './driving.js'
import {circuit,throughGate,track} from './circuit.js'
import {suspension,dent} from './chassis.js'
import {trial} from './rush.js'

test('gates reject reverse crossings, missed lanes and position resets',()=>{
  const gate=circuit[0]
  const a=new Vector3(-16,0,-241),b=new Vector3(-14,0,-241)
  assert.ok(throughGate(a,b,gate))
  assert.ok(!throughGate(b,a,gate))
  assert.ok(!throughGate(a,new Vector3(30,0,-241),gate))
  assert.ok(!throughGate(a.setZ(-220),b.setZ(-220),gate))
  assert.ok(!throughGate(a.set(-16,53,-241),b.set(-14,53,-241),gate))
})

test('the starting sport car can complete every gate against city geometry',async()=>{
  const car={x:-46,y:0,z:-245.14,yaw:0,type:3}
  const drive=createDriving([car],await streets()),pos=new Vector3()
  drive.enter(car,pos)
  const race=trial(circuit,0,throughGate)
  race.arm(pos)
  // Pursue a point four samples ahead. Slow before the hairpins.
  let result
  for(let i=0;i<60*65&&race.index>=0;i++){
    let closest=Infinity,idx=0
    for(let k=0;k<track.length-1;k++){
      const d=(pos.x-track[k].x)**2+(pos.z-track[k].z)**2
      if(d<closest){closest=d;idx=k}
    }
    const aim=track[(idx+4)%(track.length-1)]
    const delta=Math.atan2(car.z-aim.z,aim.x-car.x)-car.yaw
    const steer=Math.atan2(Math.sin(delta),Math.cos(delta))
    const speed=Math.abs(car.x)>125?10:24
    const keys={KeyW:drive.speed<speed,KeyA:steer>.06,KeyD:steer<-.06,Space:drive.speed>speed+1}
    drive.advance(1/60,pos,k=>+(keys[k]||false))
    result=race.advance(pos,i*1000/60)
  }
  assert.ok(result?.record&&result.time>0)
  assert.equal(race.index,-1)
})

test('throttle and handbrake sustain a drift, then grip returns',()=>{
  const car={x:0,z:0,yaw:0,type:3},pos=new Vector3()
  const drive=createDriving([car],[])
  drive.enter(car,pos)
  function run(frames,...keys){
    for(let i=0;i<frames;i++)drive.advance(1/60,pos,k=>+keys.includes(k))
  }
  run(120,'KeyW')
  run(42,'KeyW','KeyA','Space')
  assert.ok(drive.drift&&car.skidding&&drive.speed>17)
  assert.ok(car.suspension.bank>0)
  run(55,'KeyW')
  assert.ok(!drive.drift&&!car.skidding)
  assert.ok(Math.abs(car.suspension.bank)<.01)
  run(100,'Space')
  assert.equal(drive.speed,0)
})

test('body pitch settles independently of frame rate and cosmetic damage saturates',()=>{
  for(const hz of [30,60,120]){
    const car={type:3}
    suspension(car,0,0,1/hz)
    for(let i=1;i<=hz;i++)suspension(car,i*18/hz,0,1/hz)
    assert.ok(Math.abs(car.suspension.pitch-.036)<.001)
    for(let i=1;i<=hz;i++)suspension(car,18,0,1/hz)
    assert.ok(Math.abs(car.suspension.pitch)<.001)
    dent(car,5,true)
    assert.equal(car.nose,undefined)
    dent(car,30,true)
    dent(car,100,false)
    assert.equal(car.nose,.5)
    assert.equal(car.tail,1)
  }
})

test('a collision deforms the correct ends and both players receive identical damage',()=>{
  const w=createWorld([]),a=w.join(),b=w.join()
  const first=w.vehicles.find(v=>v.home&&v.type===3)
  const second=w.vehicles.find(v=>v.home&&v!==first&&v.type===3)
  Object.assign(first,{x:0,y:0,z:0,yaw:0})
  Object.assign(second,{x:28,y:0,z:0,yaw:0})
  const drive=createDriving([first,second],[]),pos=new Vector3()
  drive.enter(first,pos)
  for(let i=0;i<120;i++)drive.advance(1/60,pos,k=>+(k==='KeyW'))
  assert.ok(first.nose>0&&second.tail>0)
  for(const car of [first,second]){
    const row=p=>w.snapshot(p).cars.find(c=>c[0]===w.vehicles.indexOf(car))
    const local=row(a),peer=row(b)
    assert.deepEqual(peer,local)
    assert.ok(local[11]+local[12]>0)
  }
})

test('a rolling lap counts time from the finish instead of the confirmation key',()=>{
  const race=trial(circuit,0,throughGate)
  race.arm(new Vector3(24,0,-241),45000)
  assert.equal(race.index,1)
  assert.equal(race.elapsed(47000),2000)
  race.advance(new Vector3(113,0,-241),50000)
  assert.ok(race.advance(new Vector3(116,0,-241),50100).cue)
  race.cancel()
  race.arm(new Vector3(-20,0,-241))
  assert.equal(race.index,0)
})

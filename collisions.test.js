import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {collide,contact,overlap} from './collisions.js'
import {createDriving} from './driving.js'
import {installCrashEffects} from './effects.js'

const vehicle=(x,z=0,type=3,yaw=0)=>({x,z,type,yaw})
const velocity=vx=>({vx,vz:0,spin:0})
test('closing velocity sets crash severity and impacts conserve linear momentum',()=>{
  function hit(type,approach){
    const a=vehicle(0),b=vehicle(4.44,0,type,Math.PI)
    const va=velocity(20),vb=velocity(approach)
    const info=contact(a,b)
    const closing=collide(a,b,va,vb,info)
    return {va,vb,closing}
  }
  const rear=hit(3,12),head=hit(3,-12)
  assert.equal(rear.closing,8)
  assert.equal(head.closing,32)
  assert.ok(Math.abs(head.va.vx+head.vb.vx-8)<1e-6)
  assert.ok(Math.abs(head.va.spin)<1e-6)
  assert.ok(head.va.vx<rear.va.vx)
  assert.ok(hit(6,0).va.vx<hit(3,0).va.vx)
  assert.equal(hit(3,26).closing,0)
})

function run(rate,cars,seconds=3){
  const events=[],pos=new T.Vector3(),a=cars[0]
  const drive=createDriving(cars,[],(hit,closing)=>events.push({hit,closing}))
  drive.enter(a,pos)
  for(let i=0;i<seconds*rate;i++){
    drive.advance(1/rate,pos,k=>+(k==='KeyW'&&i<2*rate))
    for(const [j,v] of cars.entries()){
      for(const other of cars.slice(j+1))assert.equal(overlap(v,other),false)
    }
  }
  return {drive,events,pos}
}
test('a scrape preserves forward speed and an offset impact turns the other car',()=>{
  const direct=run(60,[vehicle(0),vehicle(28)])
  const clipped=vehicle(28,1.9)
  const graze=run(60,[vehicle(0),clipped])
  assert.ok(graze.drive.speed>direct.drive.speed+10)
  assert.ok(Math.abs(clipped.yaw)>.1)
  assert.ok(graze.events[0].hit.scrape>15)
  assert.equal(graze.events.length,1)
})
test('a pileup transfers momentum to the third car and settles after exit',()=>{
  const vehicles=[vehicle(0),vehicle(28),vehicle(34)]
  const {drive}=run(60,vehicles,2.2)
  assert.ok(vehicles[2].x>34)
  drive.leave()
  for(let i=0;i<300;i++)drive.advanceTraffic(1/60)
  assert.ok(vehicles.every(v=>!v.motion))
  assert.ok(!overlap(vehicles[1],vehicles[2]))
})
test('angled impacts stay consistent across simulation frame rates',()=>{
  const positions=[30,60,144].map(fps=>run(fps,[vehicle(0),vehicle(28,1,3,.4)]).pos)
  for(const p of positions)assert.ok(positions[0].distanceTo(p)<.65)
})
test('spark and tire batches are bounded and go idle when the marks expire',()=>{
  const scene=new T.Scene(),fx=installCrashEffects(scene)
  const car={...vehicle(0),skidding:true}
  for(let i=0;i<120;i++){
    car.x+=.3
    fx.burst({x:car.x,z:0,nx:1,nz:0,scrape:10},35,0)
    fx.update(1/60,[car])
  }
  for(const m of scene.children){
    assert.ok(m.visible&&m.count<=m.instanceMatrix.count)
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
  }
  car.skidding=false
  fx.update(3,[car])
  assert.ok(scene.children.every(m=>!m.visible))
})

test('oncoming traffic can hit the driver and reduced motion suppresses camera recoil',()=>{
  const a=vehicle(0),b=vehicle(8,0,3,Math.PI)
  b.road={speed:14}
  const drive=createDriving([a,b],[])
  const pos=new T.Vector3()
  drive.enter(a,pos)
  for(let i=0;i<20;i++)drive.advance(1/60,pos,k=>+(k==='KeyW'))
  const before=drive.speed
  b.x=pos.x+4.51
  drive.incoming(b,{...b,x:pos.x+4.4})
  assert.ok(drive.speed<before)
  assert.ok(b.motion&&b.claimed)
  assert.equal(drive.camera(false,true).fov,69)
  assert.ok(drive.camera(false,false).fov>69)
  assert.equal(overlap(a,b),false)
})

test('street-level pedestrians give a displaced car room',async()=>{
  const {installCityLife}=await import('./city-life.js')
  const world=new T.Scene(),life=installCityLife(world,[])
  const car=life.parked[0]
  Object.assign(car,{claimed:true,x:28,z:-248.1,yaw:0})
  life.update(.01,new T.Vector3(28,1,-248))
  const matrix=new T.Matrix4()
  const heads=world.getObjectByName('Commuter heads')
  let adjacent=0
  for(let i=0;i<heads.count;i++){
    heads.getMatrixAt(i,matrix)
    const [x,,z]=new T.Vector3().setFromMatrixPosition(matrix).toArray()
    if(Math.abs(x-car.x)<2.24&&Math.abs(z-car.z)<3){
      adjacent++
      assert.ok(Math.abs(z-car.z)>1.5)
    }
  }
  assert.ok(adjacent>=2)
})

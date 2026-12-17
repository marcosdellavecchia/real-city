import test from 'node:test'
import assert from 'node:assert/strict'
import {createFleet,advanceFleet} from './city-life.js'
import {overlap} from './collisions.js'
import {createDriving} from './driving.js'
import {createWorld,streets} from './world.mjs'

function scenario(){
  const {vehicles,fleet,parked}=createFleet()
  const car=parked[0]
  advanceFleet(vehicles,fleet,0,0,[])
  Object.assign(car,{x:0,z:-241,claimed:true})
  let time=0
  const step=(viewer,clear)=>advanceFleet(vehicles,fleet,.05,time+=.05,[viewer],null,clear)
  return {vehicles,fleet,car,step}
}

test('abandoned pickups return to a free bay away from players and release their queue',()=>{
  const {car,vehicles,fleet,step}=scenario()
  const away={x:180,z:50}
  const other=vehicles.at(-1)
  const original={...other}
  Object.assign(other,car.home)
  for(let i=0;i<400;i++)step(away)
  assert.ok(car.claimed&&fleet.some(v=>v.waiting))
  Object.assign(other,original)
  step(car.home)
  assert.ok(car.claimed)
  step(away)
  assert.ok(!car.claimed)
  assert.equal(car.x,car.home.x)
  assert.equal(car.z,car.home.z)
  for(let i=0;i<3600;i++)step(away)
  assert.ok(fleet.every(v=>!v.waiting&&v.cruise>0))
})

test('a blocked pass leaves space and a queue accelerates progressively once clear',()=>{
  const {car,step,fleet}=scenario()
  const away={x:200,z:50}
  car.driven=true
  let checks=0
  for(let i=0;i<400;i++)step(away,()=>{checks++;return false})
  assert.ok(checks>0)
  assert.equal(car.x,0)
  const queue=fleet.filter(v=>v.waiting).sort((a,b)=>b.x-a.x)
  assert.ok(queue.length>=2&&queue[0].x< -5)
  assert.ok(queue.every(v=>!v.pass&&!overlap(v,car)))
  car.z+=8
  step(away)
  assert.ok(queue[0].cruise>0&&queue[0].cruise<1)
  assert.ok(queue[1].waiting)
  for(let i=0;i<240;i++)step(away)
  assert.ok(queue.every(v=>!v.waiting))
})

test('traffic steers around a stationary car and merges back on the original street',async()=>{
  const {car,vehicles,fleet,step}=scenario()
  const {clearPass}=createDriving(vehicles,await streets())
  const passing=new Set(),merged=new Set()
  for(let i=0;i<900;i++){
    step({x:0,z:-240},clearPass)
    for(const v of fleet){
      assert.ok(!overlap(v,car))
      if(v.pass){
        assert.ok(clearPass(v))
        if(Math.abs(v.x)<1&&Math.abs(v.z-car.z)>2)passing.add(v)
      }else if(passing.has(v)&&v.x>12&&Math.abs(v.z-car.z)<.01)merged.add(v)
    }
  }
  assert.ok(merged.size>=3)
  assert.ok(car.claimed&&car.x===0&&car.z===-241)
})

test('a distant observer receives a recovered car position once before culling resumes',()=>{
  const world=createWorld([])
  const observer=world.join()
  observer.pos.set(200,0,180)
  const i=world.vehicles.findIndex(v=>v.home)
  const car=world.vehicles[i]
  Object.assign(car,{claimed:true,x:0,z:-241})
  const read=()=>world.snapshot(observer).cars.find(row=>row[0]===i)
  assert.equal(read()[5],1)
  for(let n=0;n<260;n++)world.tick(.05)
  const row=read()
  assert.deepEqual(row.slice(1,4),[car.home.x,0,car.home.z])
  assert.equal(row[5],0)
  assert.equal(read(),undefined)
})

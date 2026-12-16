import {roadLimit} from './perimeter.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {createDriving,overlap} from './driving.js'
import {installCityLife} from './city-life.js'

function wall(x,z,w,d){
  const mesh=new T.Mesh(new T.BoxGeometry(w,18,d),new T.MeshBasicMaterial({side:T.DoubleSide}))
  mesh.position.set(x,9,z)
  mesh.updateMatrixWorld()
  mesh.bounds=new T.Box3().setFromObject(mesh)
  mesh.geometry.boundsTree=new MeshBVH(mesh.geometry)
  mesh.raycast=acceleratedRaycast
  return mesh
}
function setup(solids=[],x=0){
  const car={x,z:0,yaw:0,type:3}
  const drive=createDriving([car],solids)
  const pos=new T.Vector3(x,0,2)
  function run(frames,...keys){
    for(let i=0;i<frames&&drive.car;i++)drive.advance(1/60,pos,k=>+keys.includes(k))
  }
  return {car,drive,pos,run}
}

test('boost, braking, reversing and steering use vehicle heading',()=>{
  const {car,drive,pos,run}=setup()
  drive.enter(drive.candidate(pos),pos)
  run(150,'KeyW','ShiftLeft')
  assert.ok(drive.speed>45)
  run(100,'Space')
  assert.equal(drive.speed,0)
  const x=pos.x
  run(40,'ArrowDown')
  assert.ok(pos.x<x&&drive.speed<0)
  run(20,'ArrowRight','ArrowDown')
  assert.ok(car.yaw>0&&pos.z>0)
  drive.requestExit()
  run(30)
  assert.equal(drive.car,null)
  assert.equal(drive.candidate(pos),car)
  const list=[]
  drive.parkedSolids(pos,list)
  assert.equal(list.length,1)
})

test('car stops before a thin wall and the city edge, and can reverse out',()=>{
  for(const start of [0,roadLimit-30]){
    const {car,drive,pos,run}=setup(start?[]:[wall(30,0,.08,16)],start)
    drive.enter(car,pos)
    run(130,'KeyW','ShiftRight')
    assert.ok(pos.x>start+27&&pos.x<start+28)
    assert.equal(drive.speed,0)
    run(45,'KeyS')
    assert.ok(pos.x<start+26)
  }
})

test('entry checks distance and sight, chase camera clears walls and exit chooses a free side',()=>{
  const {drive,pos,car,run}=setup([wall(0,-1.6,8,.2),wall(-3,0,.2,15)])
  assert.equal(drive.candidate(new T.Vector3(0,0,-3)),null)
  assert.equal(drive.candidate(new T.Vector3(0,45,1)),null)
  drive.enter(drive.candidate(pos),pos)
  assert.ok(drive.camera(false,false).position[0]>-3)
  drive.requestExit()
  run(1)
  assert.equal(drive.car,null)
  assert.ok(pos.z>car.z)
})

test('a hijacked car leaves its route, traffic queues, then moves again when clear',()=>{
  const world=new T.Scene()
  const life=installCityLife(world,[])
  const drive=createDriving(life.vehicles,[])
  const car=life.fleet[3],pos=new T.Vector3(car.x,0,car.z+1)
  drive.enter(drive.candidate(pos),pos)
  assert.equal(drive.car,car)
  drive.requestExit()
  for(let i=0;i<60&&drive.car;i++)drive.advance(1/60,pos,()=>0)
  assert.equal(drive.car,null)
  const x=car.x,z=car.z
  for(let i=0;i<480;i++)life.update(1/60,pos)
  assert.equal(car.x,x)
  assert.equal(car.z,z)
  const waiting=life.fleet.find(v=>v.waiting)
  assert.ok(waiting&&!overlap(car,waiting))
  drive.enter(car,pos)
  for(let i=0;i<60;i++){
    drive.advance(1/60,pos,k=>+(k==='KeyW'))
    life.update(1/60,pos)
  }
  assert.equal(waiting.waiting,false)
  assert.ok(Math.hypot(car.x-x,car.z-z)>6)
  assert.ok(world.getObjectByName('Traffic light trails').geometry.attributes.position.array.every(Number.isFinite))
})

test('wheels cross low steps and settle back to street level',()=>{
  const step=wall(11,0,10,8)
  step.position.y=.54-9
  step.updateMatrixWorld()
  step.bounds.setFromObject(step)
  const {car,drive,pos,run}=setup([step])
  drive.enter(car,pos)
  run(75,'KeyW')
  assert.ok(pos.x>9&&pos.y>.45)
  run(50,'KeyW')
  assert.ok(pos.x>24&&pos.y<.01)
})

test('reverse and steering free the car from a three-car pileup beside walls',()=>{
  const walls=[wall(27.5,0,.25,45),wall(22,4,22,.25),wall(22,-4,22,.25)]
  const box=new T.Box3(new T.Vector3(-2.24,.56,-1.08),new T.Vector3(2.24,1.65,1.08))
  const matrix=new T.Matrix4()
  for(const rate of [30,60,90,120])for(const step of [1,2,7]){
    const car={x:0,z:0,type:3,yaw:0}
    const cars=[car,{x:20,z:step*.28,type:1,yaw:Math.PI/4},
      {x:25,z:-step*.3,type:3,yaw:0}]
    const pos=new T.Vector3()
    const world={moving:new Set(),drivers:new Map()}
    const drive=createDriving(cars,walls,undefined,world)
    const traffic=createDriving(cars,walls,undefined,world)
    drive.enter(car,pos)
    world.drivers.set(car,drive)
    function run(frames,...keys){
      for(let i=0;i<frames;i++){
        traffic.advanceTraffic(1/rate)
        drive.advance(1/rate,pos,k=>+keys.includes(k))
        assert.ok(!overlap(car,cars[1])&&!overlap(car,cars[2]))
        for(const wall of walls){
          matrix.makeRotationY(car.yaw).setPosition(pos.x-wall.position.x,-9,pos.z-wall.position.z)
          assert.ok(!wall.geometry.boundsTree.intersectsBox(box,matrix))
        }
      }
    }
    run(Math.round(rate*8/3),'KeyW')
    const pinned=pos.clone()
    run(rate*1.5,'KeyS','KeyA')
    assert.ok(pos.distanceTo(pinned)>1,'stuck at '+rate+' Hz, step '+step)
  }
})

test('can reverse away from real city facades while steering',async()=>{
  const {streets,createWorld}=await import('./world.mjs')
  const solids=await streets()
  createWorld(solids) // Register breakable street fixtures.
  for(const [x,z,turn] of [[-128,164,4],[-128,164,7],[-215,-186,4],[-211,-186,4],[158,-68,7]]){
    const car={x,z,yaw:turn*Math.PI/6,type:x===-215||x===-211?4:3}
    const pos=new T.Vector3()
    const drive=createDriving([car],solids)
    drive.enter(car,pos)
    for(let i=0;i<125;i++)drive.advance(1/60,pos,k=>+(k==='KeyW'||k==='ShiftLeft'))
    const before=pos.clone()
    for(let i=0;i<55;i++)drive.advance(1/60,pos,k=>+(k==='KeyS'||k==='KeyA'))
    assert.ok(pos.distanceTo(before)>.5,'blocked near '+before.toArray())
  }
})

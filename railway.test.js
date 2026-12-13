import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createRailRide,installRailway} from './railway.js'

function fixture(yaw){
  const train=new T.Group(), track=new T.Group()
  train.position.set(0,0,-168)
  train.rotation.y=yaw
  const cube=new T.BoxGeometry()
  train.add(new T.InstancedMesh(cube,undefined,5),track)
  for(const side of [-1,1]){
    const rail=new T.Mesh(cube)
    rail.scale.set(.24,.25,620)
    rail.position.set(1.3*side,78,0)
    track.add(rail)
  }
  for(const [w,h,d,y] of [[3.6,.22,.5,77.8],[1.2,77.6,1.2,38.8]]){
    const part=new T.InstancedMesh(cube,undefined,1)
    part.setMatrixAt(0,new T.Matrix4().makeScale(w,h,d).setPosition(0,y,0))
    track.add(part)
  }
  return train
}

test('railway supports both rails, the gap and the ties across the whole city',()=>{
  for(const yaw of [0,Math.PI/2]){
    const train=fixture(yaw), solids=[]
    const deck=installRailway(train,solids)
    assert.ok(deck)
    for(let along=-279;along<=279;along+=.5){
      for(const across of [-1.65,-1.3,0,1.3,1.65,2]){
        const feet=train.localToWorld(new T.Vector3(across,79,along))
        const ray=new T.Raycaster(feet,new T.Vector3(0,-1,0),0,2)
        const hit=ray.intersectObjects(solids,false)[0]
        if(across===2)assert.equal(hit,undefined)
        else assert.ok(Math.abs(hit.point.y-78.125)<1e-5)
      }
    }
    assert.equal(new T.Raycaster(new T.Vector3(0,2,-175),new T.Vector3(0,0,1)).intersectObjects(solids).length,0)
  }
})

test('no invisible platform when rails are disabled',()=>{
  const train=fixture(0), solids=[]
  train.children[1].visible=false
  installRailway(train,solids)
  installRailway(null,solids)
  assert.equal(solids.length,0)
})

test('train roofs carry a rider, allow jumping and never teleport on wrap',()=>{
  const train=fixture(Math.PI/2)
  const roofs=new T.InstancedMesh(new T.BoxGeometry(),undefined,2)
  train.add(roofs)
  const ride=createRailRide(train)
  const pos=new T.Vector3(-46,82,-168)
  function move(x){
    for(let i=0;i<2;i++)
      roofs.setMatrixAt(i,new T.Matrix4().makeScale(3.5,.4,11.5).setPosition(0,81.8,x-14*i))
    ride.sync(pos)
  }
  move(-88)
  assert.equal(ride.arrival(pos,42),1)
  move(-46)
  assert.equal(ride.arrival(pos,42),0)
  assert.equal(ride.floor(new T.Vector3(-46,78,-168),78,78),78)
  assert.ok(Math.abs(ride.floor(pos,78,81.95)-82)<.001)
  assert.ok(ride.active)
  for(let i=1;i<=180;i++)move(-46+i*.7)
  assert.ok(Math.abs(pos.x-80)<.001)
  ride.release()
  move(94)
  assert.ok(Math.abs(pos.x-80)<.001)
  ride.floor(pos,78,81.9)
  assert.ok(ride.active)
  move(-399)
  assert.ok(!ride.active&&Math.abs(pos.x-80)<.001)
  move(80)
  ride.floor(pos,78,81.9)
  pos.z+=2
  assert.equal(ride.floor(pos,78,81.9),78)
  assert.ok(!ride.active)
})

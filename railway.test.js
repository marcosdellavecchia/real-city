import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {installRailway} from './railway.js'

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

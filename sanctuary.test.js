import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {installSanctuary} from './sanctuary.js'

test('the portrait stays hidden outside, plays inside and pauses on exit',()=>{
  const world=new T.Scene(),solids=[]
  const video={plays:0,pauses:0,async play(){this.plays++},pause(){this.pauses++}}
  let loads=0
  const room=installSanctuary(world,solids,()=>{loads++;return video})
  const door=new T.Vector3(-197.65,1.87,-172)
  const corner=new T.Vector3(-197.65,1.87,-176)
  const aisle=new T.Vector3(-193,1.87,-176)
  const viewer=new T.Vector3(-193,1.87,-180)
  room.update(door)
  room.update(new T.Vector3(-193,8.1,-180))
  assert.equal(loads,0)
  room.update(corner)
  room.update(viewer)
  assert.equal(video.plays,1)
  assert.ok(video.loop&&video.muted&&video.playsInline)
  const panel=world.getObjectByName('Mint portrait')
  assert.equal(panel.visible,false)
  video.onplaying()
  assert.equal(panel.visible,true)
  world.updateMatrixWorld()
  const painting=panel.getWorldPosition(new T.Vector3())
  function first(from,to){
    const ray=new T.Raycaster(from,to.clone().sub(from).normalize(),0,from.distanceTo(to)+.01)
    return ray.intersectObjects([...solids,panel],false)[0]?.object
  }
  for(const [a,b] of [[door,corner],[corner,aisle],[aisle,viewer]]){
    assert.equal(first(a,b),undefined)
    assert.equal(first(b,a),undefined)
  }
  assert.ok(first(door,painting)!==panel)
  assert.ok(first(viewer,painting)===panel)
  room.pause()
  room.update(viewer)
  assert.equal(video.plays,2)
  room.update(door)
  assert.equal(video.pauses,2)
  assert.equal(panel.visible,false)
  video.onplaying()
  assert.equal(panel.visible,false)
  assert.equal(loads,1)
})

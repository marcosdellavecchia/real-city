import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {followCamera} from './follow-camera.js'
import {createRunner} from './runner.js'
import {createGrapple} from './grapple.js'

const eye=new T.Vector3(0,1.65,0),forward=new T.Vector3(0,0,-1)
const pose=(view,snap=true)=>view.pose(eye,forward,0,78,1/60,snap)

test('first person skips probes, shoulder swaps persist and preserve distant aim',()=>{
  const storage=new Map()
  globalThis.window={localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}}
  try{
    let casts=0
    const cast=()=>{casts++;return Infinity}
    const view=followCamera(cast)
    assert.deepEqual(pose(view).position,eye.toArray())
    assert.equal(casts,0)
    view.toggle()
    assert.ok(pose(view).position[0]>0)
    view.swap()
    const restored=followCamera(cast)
    assert.ok(pose(restored).position[0]<0)
    assert.ok(new T.Ray(restored.camera,restored.ray).distanceToPoint(eye.clone().addScaledVector(forward,26))<1e-6)
    restored.toggle()
    assert.equal(followCamera(cast).enabled,false)
  }finally{delete globalThis.window}
})

test('spawn wall keeps the shoulder visible, tighter walls retract and recovery is gradual',()=>{
  let wall=1.135
  const view=followCamera((p,d)=>(wall-p.z)/d.z,'right')
  const yaw=Math.PI+.09
  const lens=forward.clone().applyEuler(new T.Euler(.18,yaw,0,'YXZ'))
  const spawn=followCamera((p,d)=>(-wall-p.z)/d.z,'right')
  spawn.pose(eye,lens,yaw,78,.016,true)
  assert.ok(spawn.external&&spawn.camera.z>-wall&&spawn.camera.x<-.4)
  pose(view)
  wall=.4
  assert.deepEqual(pose(view,false).position,eye.toArray())
  assert.equal(view.external,false)
  wall=Infinity
  for(let i=0;i<5;i++)pose(view,false)
  assert.ok(view.external&&view.camera.z<3)
  assert.ok(pose(view).position[2]>3.6)
})

test('helmet and backplate change suit while detached and clear the first person lens',()=>{
  const runner=createRunner(new T.Scene())
  const parts=['Helmet','Backplate']
  runner.exterior(true)
  const colors=()=>parts.map(name=>runner.root.getObjectByName(name).geometry.attributes.color.array.slice())
  const before=colors()
  runner.exterior(false)
  for(const name of parts)assert.equal(runner.root.getObjectByName(name),undefined)
  runner.setSuit(10)
  runner.exterior(true)
  colors().forEach((color,i)=>assert.notDeepEqual(color,before[i]))
})

test('the hook aims at the reticle but cannot fly through cover beside the shoulder',()=>{
  function box(x,z,width){
    const mesh=new T.Mesh(new T.BoxGeometry(width,10,4))
    mesh.position.set(x,0,z)
    mesh.updateMatrixWorld()
    mesh.bounds=new T.Box3().setFromObject(mesh)
    return mesh
  }
  const camera=new T.Vector3(1,2,3),target=new T.Vector3()
  const tower=box(1,-17.5,5),cover=box(0,-3.5,.8)
  const g=createGrapple([tower,cover])
  g.sight(camera,forward,eye,target)
  assert.deepEqual(target.toArray(),[1,2,-15.5])
  assert.ok(g.fire(eye,target))
  assert.ok(Math.abs(g.anchor[2]+1.5)<1e-6)
  g.release()
  cover.fallen=true
  assert.ok(g.fire(eye,target))
  assert.ok(Math.abs(g.anchor[2]+15.5)<1e-6)
})

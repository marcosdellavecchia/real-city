import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createWorld} from './world.mjs'
import {createCable,createGrapple} from './grapple.js'

const eye=new T.Vector3(0,1.65,0),forward=new T.Vector3(0,2,-10)
function tower(z=-30){
  const mesh=new T.Mesh(new T.BoxGeometry(10,32,10),new T.MeshBasicMaterial({side:T.DoubleSide}))
  mesh.position.set(0,16,z)
  mesh.updateMatrixWorld()
  mesh.bounds=new T.Box3().setFromObject(mesh)
  return mesh
}

test('a low facade click pulls over the roof and automatically lets go',()=>{
  const g=createGrapple([tower()])
  assert.ok(g.canAim(eye,forward))
  assert.ok(!g.anchor)
  assert.ok(g.fire(eye,forward))
  assert.deepEqual(g.anchor,[0,32,-25])
  const pos=new T.Vector3(),vel=new T.Vector3()
  for(let i=0;i<360&&g.pull(1/144,pos,vel);i++){
    assert.ok(vel.length()<48)
    pos.addScaledVector(vel,1/144)
    if(pos.y<32)pos.z=Math.max(-24.6,pos.z)
  }
  assert.ok(!g.anchor)
  assert.ok(pos.y>32&&pos.z<-25)
  assert.equal(vel.length(),0)
})

test('sky, distant and fallen targets miss, stuck pulls release, manual release keeps speed',()=>{
  const mesh=tower(),g=createGrapple([mesh])
  assert.equal(g.fire(eye,new T.Vector3(0,60,0)),false)
  assert.equal(createGrapple([tower(-150)]).fire(eye,forward),false)
  mesh.fallen=true
  assert.equal(g.fire(eye,forward),false)
  mesh.fallen=false
  g.fire(eye,forward)
  const pos=new T.Vector3(),vel=new T.Vector3()
  for(let i=0;i<80;i++)g.pull(1/144,pos,vel)
  assert.ok(!g.anchor)
  g.fire(eye,forward)
  g.pull(.04,pos,vel)
  const speed=vel.length()
  g.release()
  assert.ok(speed>0&&!g.pull(.04,pos,vel))
  assert.equal(vel.length(),speed)
})

test('the cable connects wrist to hook and disappears on release',()=>{
  const scene=new T.Scene(),hand=new T.Object3D(),cable=createCable(scene)
  hand.position.set(1,2,3)
  const anchor=[5,33,-44]
  cable.update(hand,anchor)
  const group=scene.children[0],hook=group.children[2]
  assert.ok(hook.getWorldPosition(new T.Vector3()).distanceTo(new T.Vector3(...anchor))<.001)
  cable.update(hand,null)
  assert.ok(!group.visible)
  cable.dispose()
  assert.equal(scene.children.length,0)
})

test('only bounded grapple anchors are sent to other players',()=>{
  const w=createWorld([]),a=w.join(),b=w.join()
  const send=anchor=>{
    w.input(a,{revision:0,pose:[...a.pos.toArray(),0,0,0],anchor})
    return w.snapshot(b).people.find(p=>p.id===a.id).anchor
  }
  assert.deepEqual(send([-46,75,-240]),[-46,75,-240])
  for(const bad of [undefined,[0,1],[0,0,0],['a',0,1],[1,NaN,0]])assert.equal(send(bad),undefined)
})

test('the pull clears a raised parapet before releasing inside the roof',()=>{
  const lip=new T.Mesh(new T.BoxGeometry(10,4,1),new T.MeshBasicMaterial({side:T.DoubleSide}))
  lip.position.set(0,34,-25.5)
  lip.updateMatrixWorld()
  lip.bounds=new T.Box3().setFromObject(lip)
  const g=createGrapple([tower(),lip])
  assert.ok(g.fire(eye,forward))
  assert.equal(g.anchor[1],36)
  const pos=new T.Vector3(),vel=new T.Vector3()
  for(let i=0;i<360&&g.pull(1/144,pos,vel);i++){
    pos.addScaledVector(vel,1/144)
    if(pos.y<36)pos.z=Math.max(-24.6,pos.z)
  }
  assert.ok(pos.y>36&&pos.z<-26.4)
  assert.equal(vel.length(),0)
})

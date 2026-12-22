import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createParkour} from './parkour.js'
import {createGrapple} from './grapple.js'
import {createWorld} from './world.mjs'

const V=T.Vector3,dt=1/160
function box(x,y,z,w,h,d){
  const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({side:T.DoubleSide}))
  mesh.position.set(x,y,z)
  mesh.updateMatrixWorld()
  mesh.bounds=new T.Box3().setFromObject(mesh)
  return mesh
}
function kit(...solids){
  const ray=new T.Raycaster()
  return createParkour((origin,direction,length)=>{
    ray.set(origin,direction)
    ray.far=length
    return ray.intersectObjects(solids,false)[0]?.distance??Infinity
  })
}

test('slide requires running on the ground, loses speed and cannot be spammed',()=>{
  const k=kit(),v=new V(0,0,-21)
  assert.equal(k.startSlide(v),false)
  k.land()
  assert.equal(k.startSlide(new V()),false)
  assert.ok(k.startSlide(v))
  assert.ok(Math.abs(v.z+27)<1e-8)
  for(let i=0;i<135;i++)k.advance(dt,new V(),v,new V(),false,true)
  assert.ok(v.length()<15)
  assert.equal(k.state.sliding,false)
  assert.equal(k.startSlide(v),false)
  k.reset()
  assert.equal(k.state.grounded,false)
})

test('sprinting along either wall gives a timed run and an outward jump',()=>{
  for(const side of [-1,1]){
    const k=kit(box(side,0,0,1,10,50))
    const v=new V(0,-6,-20)
    const advance=()=>k.advance(dt,new V(),v,new V(0,0,-1),true,true)
    advance()
    assert.equal(k.state.side,side)
    assert.equal(v.y,-2.5)
    assert.ok(k.jump(v))
    assert.equal(v.x,-13*side)
    assert.equal(v.y,14)
    advance()
    assert.equal(k.state.side,0)
    k.reset()
    for(let i=0;i<220;i++)advance()
    assert.equal(k.state.side,0)
    k.land()
    k.state.grounded=false
    advance()
    assert.equal(k.state.side,side)
  }
})

test('ledge catch checks clearance, hangs without input, and lifts before moving forward',()=>{
  const wall=box(0,0,-3,10,8,5),pos=new V(0,2.45,0)
  function grab(k){
    const v=new V(0,-12,-14)
    k.advance(dt,pos,v,new V(0,0,-1),false,true)
    return v
  }
  const covered=kit(wall,box(0,5,-2,4,.2,4))
  grab(covered)
  assert.equal(covered.state.hanging,false)
  const k=kit(wall),v=grab(k)
  assert.ok(k.state.hanging)
  k.advance(dt,pos,v,new V(),false,true)
  assert.equal(v.length(),0)
  assert.ok(k.jump(v))
  for(let i=0;i<100;i++){
    const wish=new V()
    k.advance(dt,pos,v,wish,false,true)
    if(pos.y<4)assert.ok(wish.z===0)
    v.z+=(wish.z*14-v.z)*(1-Math.exp(-dt*12))
    v.y-=32*dt
    pos.addScaledVector(v,dt)
    if(pos.z<-.5&&pos.y<=4&&v.y<0){pos.y=4;v.y=0;k.land()}
  }
  assert.ok(pos.z<-.86&&pos.y===4)
})

test('back drops from a ledge and suppresses immediate reattachment',()=>{
  const k=kit(box(0,0,-3,10,8,5)),v=new V(0,-7,0)
  const step=drop=>k.advance(dt,new V(0,2.4,0),v,new V(0,0,-1),false,true,drop)
  step(false)
  assert.ok(k.state.hanging)
  step(true)
  v.y=-2
  step(false)
  assert.equal(k.state.hanging,false)
})

test('swing keeps the rope bounded and releases with tangential momentum',()=>{
  const hook=createGrapple([box(0,0,-22,14,40,4)])
  const p=new V(0,4,0),v=new V(18,2,0),eye=new V(0,5.65,0)
  assert.ok(hook.fire(eye,new V(0,9,-20),true))
  const anchor=new V(...hook.anchor),length=anchor.distanceTo(eye)
  for(let i=0;i<320;i++){
    hook.pull(dt,p,v,new V(1,0,0))
    p.addScaledVector(v,dt)
    assert.ok(anchor.distanceTo(eye.copy(p).setY(p.y+1.65))<length+.02)
    assert.ok(v.length()<=54.001)
  }
  assert.ok(p.x>10&&v.length()>5)
  const before=v.clone()
  hook.release()
  assert.equal(hook.swinging,false)
  assert.equal(hook.pull(dt,p,v),false)
  assert.deepEqual(v,before)
})

test('parkour poses reach peers and reset clears them',()=>{
  const world=createWorld([]),p=world.join(),other=world.join()
  const flags=()=>world.snapshot(other).people.find(x=>x.id===p.id).flags
  for(const flag of [4,8,16,32]){
    world.input(p,{revision:0,pose:[...p.pos.toArray(),0,0,flag|64]})
    assert.equal(flags(),flag)
  }
  world.input(p,{revision:0,action:'reset'})
  assert.equal(flags(),0)
})

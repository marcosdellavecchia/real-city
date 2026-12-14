import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,Vector3} from 'three'
import {createImpact,impactStrength} from './impact.js'

function setup(){
  const scene=new Scene(),rush={hidden:true,style:{}}
  const fx=createImpact(scene,rush)
  return {fx,rush,root:scene.children[0]}
}

test('only fast descents build blur and impact uses the speed at contact',()=>{
  const {fx,rush,root}=setup()
  fx.update(.016,14,false)
  assert.ok(rush.hidden&&Number.isFinite(fx.motion.pitch))
  assert.equal(impactStrength(32),0)
  assert.ok(impactStrength(58)>.7)
  assert.equal(impactStrength(130),1)
  fx.update(.016,65,false)
  assert.ok(!rush.hidden&&rush.style.opacity>.95)
  fx.update(.016,-14,false)
  assert.ok(rush.hidden)
  assert.equal(fx.strike(new Vector3(),14,()=>true),0)
  assert.ok(!root.visible)
})

test('pavement damage stays at contact and outlasts the landing compression',()=>{
  const {fx,root}=setup(),feet=new Vector3(7,.1,-12)
  fx.strike(feet,68,()=>true)
  feet.x+=5
  fx.update(.08,0,false)
  assert.equal(root.position.x,7)
  assert.ok(fx.motion.crouch>.95&&fx.motion.pitch<0&&fx.motion.fov<0)
  const [cracks,chips]=root.children
  for(const mesh of root.children){
    assert.ok(mesh.count>0&&mesh.count<=mesh.instanceMatrix.count)
    assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
  }
  fx.update(.8,0,false)
  assert.ok(root.visible&&!chips.visible)
  assert.equal(fx.motion.crouch,0)
  fx.update(6,0,false)
  assert.ok(cracks.material.opacity<.5)
  fx.update(2,0,false)
  assert.ok(!root.visible)
})

test('no fractures beyond curbs or on non-pavement landings',()=>{
  const {fx,root}=setup()
  fx.strike(new Vector3(),70,()=>false)
  assert.equal(root.children[0].count,0)
  fx.strike(new Vector3(0,30,0),70,null)
  fx.update(.08,0,false)
  assert.ok(!root.visible&&fx.motion.crouch>.9)
})

test('reduced motion and reset suppress camera kick and blur',()=>{
  const {fx,rush,root}=setup()
  fx.update(.1,70,true)
  assert.ok(rush.hidden)
  fx.strike(new Vector3(),70,()=>true)
  fx.update(.05,0,true)
  assert.ok(!fx.motion.pitch&&!fx.motion.fov&&!fx.motion.crouch&&rush.hidden)
  fx.update(.01,0,false)
  fx.reset()
  assert.ok(rush.hidden&&!root.visible)
  assert.equal(fx.motion.pitch,0)
})

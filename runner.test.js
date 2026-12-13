import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createRunner} from './runner.js'

function fixture(){
  const scene=new T.Scene()
  const runner=createRunner(scene)
  const position=new T.Vector3(-46,53,-264)
  const camera=new T.PerspectiveCamera(78,16/9,.14,800)
  const parts=name=>runner.root.children.filter(m=>m.name===name)
  function advance({velocity=[0,0,0],pitch=0,yaw=0,climbing=false,dash=false,wall=Infinity}={},frames=60){
    for(let i=0;i<frames;i++)
      runner.update(1/60,position,new T.Vector3(...velocity),yaw,pitch,climbing,dash,()=>wall)
    scene.updateMatrixWorld()
    camera.position.copy(position).y+=1.65
    camera.rotation.set(pitch,yaw,0,'YXZ')
    camera.updateMatrixWorld()
  }
  return {runner,camera,parts,advance}
}

test('body appears only in play and follows the camera heading without blocking aim',()=>{
  const {runner,camera,parts,advance}=fixture()
  assert.equal(runner.root.visible,false)
  const ray=new T.Raycaster()
  for(const yaw of [0,1.4,Math.PI,-2]){
    advance({yaw,pitch:.18})
    assert.equal(runner.root.visible,true)
    for(const hand of parts('Glove')){
      assert.ok(hand.position.y<.85 && hand.position.z>0)
      const view=new T.Frustum().setFromProjectionMatrix(
        new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      assert.ok(!view.intersectsObject(hand))
    }
    for(const state of [{},{velocity:[0,0,-24]},{velocity:[0,12,-14]},
        {velocity:[0,3,-42],dash:true},{velocity:[0,18,0],climbing:true,wall:.36}]){
      advance({...state,yaw})
      ray.setFromCamera(new T.Vector2(),camera)
      assert.equal(ray.intersectObject(runner.root,true).length,0)
    }
  }
})

test('boots remain grounded and visible when looking down, then tuck for a jump',()=>{
  const {runner,camera,parts,advance}=fixture()
  advance({pitch:-1.52})
  for(const boot of parts('Boot')){
    assert.ok(Math.abs(boot.position.y-.1)<.001)
    const toe=boot.localToWorld(new T.Vector3(0,.02,-.17)).project(camera)
    const ray=new T.Raycaster()
    ray.setFromCamera(toe,camera)
    assert.equal(ray.intersectObject(runner.root,true)[0]?.object.name,'Boot')
  }
  advance({velocity:[0,14,0]},15)
  assert.ok(parts('Boot').every(boot=>boot.position.y>.17))
  runner.reset()
  advance({},1)
  assert.ok(parts('Boot').every(boot=>Math.abs(boot.position.y-.1)<.001))
})

test('the climbing pose opens the hands and alternates reaches within the wall',()=>{
  const {advance,parts}=fixture()
  const state={velocity:[0,18,0],climbing:true,wall:.36}
  advance(state,34)
  const [left,right]=parts('Glove')
  const delta=left.position.y-right.position.y
  advance(state,15)
  assert.ok(delta*(left.position.y-right.position.y)<0)
  for(const hand of [left,right]){
    assert.equal(hand.morphTargetInfluences[0],0)
    assert.ok(hand.position.z>-.36)
  }
})

test('the arms counter the legs and settle at the hips after a run',()=>{
  for(const speed of [14,24]){
    const {advance,parts}=fixture()
    const state={velocity:[0,0,-speed]}
    advance(state)
    const hands=parts('Glove'),feet=parts('Boot'),elbows=parts('Gauntlet')
    const leading=new Set()
    for(let frame=0;frame<36;frame++){
      advance(state,1)
      for(const [i,hand] of hands.entries()){
        assert.ok(Math.abs(hand.position.distanceTo(elbows[i].position)-.29)<.001)
        if(feet[i].position.z>.1){
          leading.add(i)
          assert.ok(hand.position.z<-.25 && hands[1-i].position.z>0)
        }
      }
    }
    assert.equal(leading.size,2)
    for(let frame=0;frame<40;frame++){
      const previous=hands.map(hand=>hand.position.clone())
      advance({},1)
      hands.forEach((hand,i)=>assert.ok(hand.position.distanceTo(previous[i])<.16))
    }
    assert.ok(hands.every(hand=>hand.position.y<.85 && hand.position.z>0))
  }
})

test('jump extends on descent and landing absorbs weight before recovering',()=>{
  const {runner,parts,advance}=fixture()
  advance({velocity:[0,14,-14]},16)
  const height=()=>parts('Boot').reduce((sum,boot)=>sum+boot.position.y,0)
  const tucked=height()
  advance({velocity:[0,-18,-14]},20)
  assert.ok(height()<tucked-.1)
  const waist=()=>parts('Torso')[0].position.y
  advance({},1)
  const initial=waist()
  advance({},4)
  assert.ok(waist()<initial-.045)
  assert.ok(runner.motion.eyeY<-.035)
  advance({},45)
  assert.ok(waist()>.91)
  assert.ok(Math.abs(runner.motion.eyeY)<.002)
})

test('boots ease through direction reversals and contacts follow the stride',()=>{
  const {parts,advance,runner}=fixture()
  const state={velocity:[0,0,-14]}
  advance(state)
  let contacts=0
  for(let i=0;i<60;i++){
    advance(state,1)
    if(runner.motion.step)contacts++
  }
  assert.equal(contacts,4)
  const before=parts('Boot').map(m=>m.position.clone())
  advance({velocity:[0,0,14]},1)
  parts('Boot').forEach((m,i)=>assert.ok(m.position.distanceTo(before[i])<.15))
  advance({},50)
  assert.equal(runner.motion.step,false)
})

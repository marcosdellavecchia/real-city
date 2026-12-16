import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {readFileSync} from 'node:fs'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH,acceleratedRaycast} from 'three-mesh-bvh'
import {createDriving} from './driving.js'
import {constrainRunner,insideRoad,perimeterRoad} from './perimeter.js'

test('runner slides along the barrier and can return to the city',()=>{
  const p=new T.Vector3(300,0,300),v=new T.Vector3(24,0,8)
  constrainRunner(p,v)
  assert.ok(insideRoad(p.x,p.z)&&p.x>290&&v.x>0&&v.z<0)
  v.set(-14,0,-14)
  constrainRunner(p,v)
  assert.equal(v.x,-14)
})

test('drive a lap in each direction past all four original city edges',async()=>{
  const data=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer,'')
  scene.updateMatrixWorld()
  const solids=[]
  scene.traverse(m=>{
    if(!m.isMesh||/Shine/.test(m.material.name))return
    m.bounds=new T.Box3().setFromObject(m)
    const {min,max}=m.bounds
    if(min.y>4||Math.max(-min.x,-min.z,max.x,max.z)<250)return
    m.material.side=T.DoubleSide
    m.geometry.boundsTree??=new MeshBVH(m.geometry)
    m.raycast=acceleratedRaycast
    solids.push(m)
  })
  // Drive out of one existing street per face, then reverse back inside.
  for(const [x,z,yaw] of [[255,-42,0],[98,-255,Math.PI/2],[-255,-154,Math.PI],[0,255,-Math.PI/2]]){
    const car={x,z,yaw,type:3},pos=new T.Vector3()
    const drive=createDriving([car],solids)
    drive.enter(car,pos)
    for(let i=0;i<140;i++)drive.advance(1/60,pos,k=>+(k==='KeyW'))
    assert.ok(Math.max(Math.abs(pos.x),Math.abs(pos.z))>290)
    for(let i=0;i<240;i++)drive.advance(1/60,pos,k=>+(k==='KeyS'))
    assert.ok(Math.max(Math.abs(pos.x),Math.abs(pos.z))<275)
  }
  const mesh=perimeterRoad()
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  for(const direction of [1,-1]){
    const car={x:0,z:-292,yaw:direction===1?0:Math.PI,type:3}
    const drive=createDriving([car],solids),pos=new T.Vector3()
    drive.enter(car,pos)
    let sides=0
    for(let i=0;i<4200;i++){
      // Steer toward the lane centre, using only normal driving inputs.
      const dx=pos.x-T.MathUtils.clamp(pos.x,-270,270)
      const dz=pos.z-T.MathUtils.clamp(pos.z,-270,270)
      const error=Math.hypot(dx,dz)-22
      const target=Math.atan2(-dx*direction,-dz*direction)-direction*Math.atan(error/7)
      const turn=Math.sin(target-car.yaw)
      drive.advance(1/30,pos,k=>+(k==='KeyW'&&drive.speed<22||k==='KeyA'&&turn>.01||k==='KeyD'&&turn<-.01))
      assert.ok(Math.abs(error)<5&&drive.impact===0,JSON.stringify({i,pos,error}))
      if(i%30===0){
        ray.ray.origin.set(pos.x,2,pos.z)
        assert.ok(ray.intersectObject(mesh).length)
      }
      if(pos.x*direction>280)sides|=1
      if(pos.z>280)sides|=2
      if(pos.x*direction< -280)sides|=4
      if(sides===7&&pos.z< -280&&pos.x*direction>=0)break
    }
    assert.ok(sides===7&&pos.z< -280&&pos.x*direction>=0)
  }
})

test('the lane markings share a single road surface, including through bends',()=>{
  const mesh=perimeterRoad()
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  for(const angle of [0,.23,.79,1.24]){
    for(const r of [14.97,22.02,29.69]){
      ray.ray.origin.set(270+Math.sin(angle)*r-(angle===0?2.5:0),2,-270-Math.cos(angle)*r)
      const hits=ray.intersectObject(mesh)
      assert.equal(hits.length,1)
      assert.ok(Math.abs(hits[0].point.y)<1e-5)
    }
  }
})

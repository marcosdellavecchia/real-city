import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {installCityLife} from './city-life.js'
import {routes,lane} from './routes.js'

test('traffic turns continuously and keeps its spacing for a complete lap',()=>{
  for(const road of routes){
    const period=road.period
    let last=lane(road,0)
    for(let i=1;i<=1200;i++){
      const phase=i/1200
      const point=lane(road,phase)
      assert.ok(Math.hypot(point.x-last.x,point.z-last.z)<=road.speed*period/1200+.001)
      assert.ok(Math.cos(point.yaw-last.yaw)>.98)
      last=point
    }
    assert.deepEqual(last,lane(road,0))
  }
  const life=installCityLife(new T.Scene(),[])
  const lap=Math.max(...routes.map(r=>r.period))
  for(let t=0;t<lap;t+=.25){
    life.update(.25)
    for(const [i,a] of life.fleet.entries())for(const b of life.fleet.slice(i+1))
      assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>6)
  }
})

test('roof units are climbable and moving props stay outside the collision list',async()=>{
  const data=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer,'')
  const solids=[]
  scene.updateMatrixWorld()
  scene.traverse(m=>{
    if(!m.isMesh||/Shine/.test(m.material.name))return
    m.material.side=T.DoubleSide
    m.bounds=new T.Box3().setFromObject(m)
    solids.push(m)
  })
  const before=solids.length
  const world=new T.Scene()
  const {roofs,update,trafficSound,fleet}=installCityLife(world,solids)
  assert.ok(roofs.length>20)
  assert.equal(solids.length,before+roofs.length)
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  roofs.forEach(({x,y,z},i)=>{
    assert.ok(Math.hypot(x+46,z+264)>=14)
    ray.ray.origin.set(x,y+3,z)
    const hit=ray.intersectObject(solids[before+i])[0]
    assert.ok(Math.abs(hit.point.y-y-1.15)<.001)
  })
  update(.05)
  const {x,z}=fleet[0]
  assert.ok(trafficSound(new T.Vector3(x,1,z),0)[0]>trafficSound(new T.Vector3(x,90,z),0)[0])
  for(const m of world.children.filter(m=>m.isInstancedMesh))
    assert.ok(m.instanceMatrix.array.every(Number.isFinite))
})

test('neon trails stay attached to both rear lights and fade through turns',()=>{
  const scene=new T.Scene()
  const {fleet,update,vehicles}=installCityLife(scene,[])
  const {position,color}=scene.getObjectByName('Traffic light trails').geometry.attributes
  const stride=position.count/vehicles.length
  const matrix=new T.Matrix4()
  for(const dt of [0,.01,12,13,2,28,1]){
    update(dt)
    fleet.forEach((car,i)=>{
      const body=scene.getObjectByName('Traffic '+car.type)
      body.getMatrixAt(car.slot,matrix)
      for(const side of [0,1]){
        const first=i*stride+side*2
        const light=(car.type===4?new T.Vector3(-1.42,.78,side ? .14 : -.14)
          :new T.Vector3(-2.22,.72,side ? .69 : -.69)).applyMatrix4(matrix)
        const center=k=>new T.Vector3().fromBufferAttribute(position,k)
          .lerp(new T.Vector3().fromBufferAttribute(position,k+1),.5)
        assert.ok(center(first).distanceTo(light)<.001)
        for(let j=4;j<stride;j+=4){
          assert.ok(center(first+j).distanceTo(center(first+j-4))<.6)
          assert.ok(color.getX(first+j)<color.getX(first+j-4))
        }
        assert.equal(color.getX(first+stride-4),0)
      }
    })
  }
})

test('nearby models replace distant silhouettes without changing traffic or spatial audio',()=>{
  const world=new T.Scene()
  const life=installCityLife(world,[])
  const {fleet,walkers,update,trafficSound}=life
  assert.equal(fleet.length,60)
  assert.equal(new Set(fleet.map(v=>v.type)).size,7)
  assert.ok(walkers.length>=100)
  const bike=fleet.find(v=>v.type===4)
  const eye=new T.Vector3(bike.x,1,bike.z)
  update(0,eye)
  assert.ok(bike.near)
  assert.ok(trafficSound(eye,0)[2]>.9)
  const observer=walkers.find(p=>p.pose==='chat')
  assert.ok(trafficSound(new T.Vector3(observer.x,1,observer.z),0)[6]>.9)
  const sound=trafficSound(eye,0)
  const far=new T.Vector3(0,480,-1600)
  update(0,far)
  assert.deepEqual(trafficSound(eye,0),sound)
  assert.equal(world.getObjectByName('Distant traffic').count,fleet.length+life.parked.length)
  update(0,far,null,null,false,false)
  const visible=life.vehicles.filter(car=>Math.max(Math.abs(car.x),Math.abs(car.z))<=280)
  assert.ok(visible.length<life.vehicles.length)
  assert.equal(world.getObjectByName('Distant traffic').count,visible.length)
  assert.equal(world.getObjectByName('Traffic light trails').visible,false)
  assert.equal(world.getObjectByName('Walking legs').count,0)
  update(0,far,new T.Vector3(0,0,-1))
  assert.equal(world.getObjectByName('Distant traffic').count,0)
  update(0,eye)
  assert.ok(bike.near)
  assert.equal(world.getObjectByName('Traffic light trails').visible,true)
  for(const mesh of world.children.filter(m=>m.isInstancedMesh)){
    assert.ok(mesh.count<=mesh.instanceMatrix.count)
    assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
  }
})

test('connected routes clear the original city, parked vehicles and perimeter rail',async()=>{
  const {streets}=await import('./world.mjs')
  const {insideRoad,cityEdge}=await import('./perimeter.js')
  const {overlap}=await import('./collisions.js')
  const {createFleet}=await import('./city-life.js')
  const {parked}=createFleet()
  const solids=(await streets()).filter(m=>m.bounds.min.y<2.24&&m.bounds.max.y>.56)
    .map(m=>({mesh:m,inverse:m.matrixWorld.clone().invert()}))
  // Sweep the largest vehicle footprint with a little extra clearance.
  const box=new T.Box3(new T.Vector3(-2.28,.56,-1.12),new T.Vector3(2.28,2.24,1.12))
  const matrix=new T.Matrix4(),local=new T.Matrix4(),bounds=new T.Box3()
  let links=0
  for(const road of routes){
    let enters=false,exits=false
    for(let t=0;t<road.period;t+=.025){
      const p=lane(road,t/road.period)
      const edge=Math.max(Math.abs(p.x),Math.abs(p.z))
      if(edge<cityEdge-10)enters=true
      if(edge>cityEdge+2)exits=true
      matrix.makeRotationY(p.yaw).setPosition(p.x,0,p.z)
      bounds.copy(box).applyMatrix4(matrix)
      assert.ok(insideRoad(Math.max(-bounds.min.x,bounds.max.x),Math.max(-bounds.min.z,bounds.max.z)))
      assert.ok(!parked.some(v=>overlap(p,v)))
      for(const {mesh,inverse} of solids){
        if(!bounds.intersectsBox(mesh.bounds))continue
        assert.ok(mesh.geometry.boundsTree&&!mesh.geometry.boundsTree.intersectsBox(box,
          local.multiplyMatrices(inverse,matrix)),mesh.name)
      }
    }
    assert.ok(exits)
    if(enters)links++
  }
  assert.ok(links>=5)
})

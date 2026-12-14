import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {MeshBVH} from 'three-mesh-bvh'
import {batchStaticMeshes} from './landing/city-batching.js'
import {createDriving} from './driving.js'
import {installRoadside} from './roadside.js'
import {streetMap} from './street-lighting.js'

test('real lamps and rails fall independently inside static batches',async()=>{
  const data=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer,'')
  scene.updateMatrixWorld()
  const solids=[]
  scene.traverse(m=>{
    if(!m.isMesh)return
    m.userData.streetGlowCard=/Shine/.test(m.material.name)
    m.userData.cat='buildings'
    if(!/^(LightsDoubleSided|StreetLights|Railing)/.test(m.name))return
    m.userData.cat='streetLights'
    const collision=m.clone()
    collision.applyMatrix4(m.parent.matrixWorld)
    collision.updateMatrixWorld()
    collision.bounds=new T.Box3().setFromObject(collision)
    collision.geometry.boundsTree??=new MeshBVH(collision.geometry)
    solids.push(collision)
  })
  const lights=streetMap(scene)
  batchStaticMeshes(scene,T)
  const impacts=[]
  const animate=installRoadside(scene,solids,lights.extinguish,s=>impacts.push(s))
  assert.equal(solids.filter(m=>m.knockDown).length,394)
  const drive=createDriving([],solids)
  const pos=new T.Vector3()
  function cross(x,z,yaw){
    drive.enter({x,z,yaw,type:3},pos)
    for(let i=0;i<100;i++){
      drive.advance(1/60,pos,k=>+(k==='KeyW'))
      animate(1/60)
    }
    assert.ok(drive.speed>17)
    drive.leave()
  }
  const before=lights.image.data.slice()
  cross(-7,-238,Math.PI/2)
  assert.equal(impacts.length,1)
  assert.ok(solids.find(m=>m.fallen).name.startsWith('StreetLights'))
  assert.ok(lights.image.data.some((v,i)=>v<before[i]))
  assert.equal(lights.image.data.every((v,i)=>v<=before[i]),true)
  cross(98,-245,-Math.PI/2)
  assert.equal(solids.filter(m=>m.fallen&&m.name.startsWith('Railing')).length,2)
  const pole=solids.find(m=>m.name.startsWith('LightsDoubleSided'))
  const signs=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial(),2)
  const center=pole.bounds.getCenter(new T.Vector3())
  signs.setMatrixAt(0,new T.Matrix4().makeTranslation(center.x,4,center.z))
  pole.streetSigns={mesh:signs,start:0}
  pole.knockDown(2.5,18)
  pole.knockDown(2.5,18)
  animate(1)
  assert.equal(impacts.length,4)
  const matrix=new T.Matrix4()
  signs.getMatrixAt(0,matrix)
  assert.ok(matrix.elements[13]<.35)
  const fallen=new Set(solids.filter(m=>m.fallen).map(m=>m.name))
  scene.traverse(m=>{
    for(const {start,count,name} of m.userData.roadside??[]){
      if(!name.startsWith('LightsDoubleSided'))continue
      let top=-Infinity
      for(let i=start;i<start+count;i++)top=Math.max(top,m.geometry.attributes.position.getY(i))
      assert.ok(fallen.has(name)?top<.35:top>7)
    }
  })
})

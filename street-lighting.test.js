import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {fixedLights,streetMap,installStreetLighting} from './street-lighting.js'
import {createCityLightRig} from './landing/city-light-rig.js'

const json=name=>JSON.parse(readFileSync(new URL('./landing/'+name+'.json',import.meta.url)))
test('the initial light positions and targets stay fixed through a camera turn',()=>{
  const pose=json('camera-route').standardCamera
  const source=json('landing-midnight').setup.params.lights
  const direction=(az,el)=>new T.Vector3().setFromSphericalCoords(1,
    T.MathUtils.degToRad(90-el),2.4+T.MathUtils.degToRad(az))
  const ref=direction(0,0)
  const world=new T.Group(),orbit=new T.Group()
  const [x,,z]=pose.position.map((n,i)=>n-pose.target[i])
  orbit.rotation.y=Math.atan2(x,z)-Math.atan2(ref.x,ref.z)
  const rig=createCityLightRig({...T,world,orbit,direction})
  const positions=()=>rig.lights.flatMap(light=>[light,light.target].filter(Boolean)
    .map(o=>o.getWorldPosition(new T.Vector3())))
  rig.sync(source,{})
  const initial=positions()
  rig.sync(fixedLights(source,pose,ref),{})
  for(const angle of [0,1,2,3,4,5,6]){
    orbit.rotation.y=angle
    positions().forEach((v,i)=>assert.ok(v.distanceTo(initial[i])<1e-8))
  }
})

test('every original lamp contributes to the static street map',async()=>{
  const model=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(model.buffer,'')
  const lamps=[]
  scene.traverse(m=>{
    if(!m.isMesh||!m.name.startsWith('Streetlight_Shine'))return
    m.userData.streetGlowCard=true
    lamps.push(new T.Box3().setFromObject(m).getCenter(new T.Vector3()))
  })
  const {image:{data,width}}=streetMap(scene)
  assert.equal(lamps.length,544)
  const pixel=v=>Math.floor((v/600+.5)*width)
  for(const {x,z} of lamps)assert.ok(data[pixel(z)*width+pixel(x)]>=215)
  assert.equal(data[0],0)
})

test('light blends across a 14 metre lamp spacing without white hotspots',()=>{
  const scene=new T.Scene()
  for(const x of [-7,7]){
    const lamp=new T.Mesh(new T.PlaneGeometry())
    lamp.userData.streetGlowCard=true
    lamp.position.set(x,5,0)
    scene.add(lamp)
  }
  const {image:{data,width}}=streetMap(scene)
  const sample=x=>data[width*width/2+Math.floor((x/600+.5)*width)]
  assert.ok(sample(7)>210 && sample(7)<230)
  const ratio=sample(0)/sample(7)
  assert.ok(ratio>.55 && ratio<.75)
  assert.ok(sample(14)<sample(7) && sample(21)<sample(14))
})

test('roof lighting fades in with gameplay and uses a world-space surface normal',()=>{
  const scene=new T.Scene()
  const roof=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial())
  roof.userData.cat='roofObjects'
  scene.add(roof)
  const fade=installStreetLighting(scene)
  const shader={...T.ShaderLib.standard,uniforms:{}}
  roof.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.uStreetMix.value,0)
  fade(1)
  assert.equal(shader.uniforms.uStreetMix.value,1)
  assert.match(shader.fragmentShader,/inverseTransformDirection\(normal, viewMatrix\)/)
  assert.match(shader.fragmentShader,/outgoingLight \+= moonMix/)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {HemisphereLight,PerspectiveCamera,Scene,Vector4} from 'three'
import {installTrails} from './launch.js'
import {arrivalPath,compression,touchdown,createFlightLighting,titleCamera} from './arrival.js'
import {mergeColorState} from './landing/color-state.js'

const json=name=>JSON.parse(readFileSync(new URL('./landing/'+name+'.json',import.meta.url)))
const wide=json('camera-route').standardCamera
const roof={position:[-46,54.828,-264],target:[-45.912,55.007,-263.02],fov:78}

test('the launch preserves distant depth precision and eases into gameplay lighting',()=>{
  const params=mergeColorState(json('landing-look-fast'),json('landing-midnight').setup).params
  const flight=createFlightLighting(params)
  const path=arrivalPath(wide,roof)
  const camera=new PerspectiveCamera()
  const sky=new HemisphereLight()
  const uniforms={uDarkPosition:{value:params.darkLights.map(()=>new Vector4())}}
  const renderer={}
  const start=params.ambient
  let near=300,light=start
  for(let frame=0;frame<=168;frame++){
    const t=frame/168
    flight.setProgress(t)
    flight.apply(camera,path(t),sky,uniforms,renderer,params)
    assert.ok(camera.near<=near && camera.near>=.14)
    if(frame<2)assert.equal(camera.near,300)
    assert.ok(sky.intensity>=light && sky.intensity-light<.03)
    near=camera.near
    light=sky.intensity
  }
  assert.equal(near,.14)
  assert.equal(light,start*2.5)
  assert.deepEqual(path(1),roof)
})

test('title motion eases, hands off without a jump and returns to the saved view',()=>{
  const title=titleCamera(wide)
  assert.equal(title.advance(.1),null)
  title.point(1,-1)
  const first=title.advance(1/60)
  const last=title.advance(3)
  const distance=pose=>Math.hypot(...pose.position.map((v,i)=>v-wide.position[i]))
  assert.ok(distance(first)>0 && distance(first)<distance(last))
  assert.ok(distance(last)<36)
  assert.deepEqual(arrivalPath(last,roof)(0),last)
  assert.deepEqual(arrivalPath(last,roof)(1),roof)
  title.point(0,0)
  assert.deepEqual(title.advance(3),wide)
})

test('the title palette eases into neutral surfaces with blue accents only during arrival',()=>{
  const params=mergeColorState(json('landing-look-fast'),json('landing-midnight').setup).params
  const flight=createFlightLighting(params)
  assert.equal(flight.setProgress(0),undefined)
  const middle=flight.setProgress(.57)
  const end=flight.setProgress(1)
  assert.ok(params.grade>middle.grade && middle.grade>end.grade && end.grade>0)
  assert.ok(params.colorGrade.saturation>middle.colorGrade.saturation)
  assert.ok(middle.colorGrade.saturation>end.colorGrade.saturation && end.colorGrade.saturation>=1)
  assert.ok(end.grain>0 && end.grain<middle.grain && middle.grain<params.grain)
  assert.ok(end.bloom<params.bloom && end.bloomThreshold>params.bloomThreshold)
  for(const key of ['facadeColor','groundColor','roofColor']){
    const [r,g,b]=end[key].slice(1).match(/../g).map(channel=>parseInt(channel,16))
    assert.ok(b>g && g>r && b-r<40)
  }
  assert.equal(flight.setProgress(1),undefined)
  const restored=flight.setProgress(0)
  assert.equal(restored.facadeColor,params.facadeColor)
  assert.equal(restored.grade,params.grade)
  assert.equal(restored.grain,params.grain)
})

test('the dive banks, accelerates and settles at the original spawn',()=>{
  const dive=arrivalPath(wide,roof)
  const simple=arrivalPath(wide,roof,false)
  assert.ok(dive(.34).roll<simple(.34).roll-4)
  assert.ok(dive(.58).roll>simple(.58).roll)
  assert.ok(dive(.68).fov>roof.fov && simple(.68).fov<=roof.fov)
  assert.deepEqual(dive(touchdown).position,roof.position)
  assert.ok(dive(.912).position[1]<roof.position[1])
  assert.equal(compression(1),0)
  assert.deepEqual(dive(1),simple(1))
})

test('trails only appear at speed and are removed on arrival',()=>{
  const scene=new Scene()
  const advance=installTrails(scene)
  const [mesh]=scene.children
  assert.equal(mesh.visible,false)
  advance(.42)
  assert.equal(mesh.visible,true)
  advance(touchdown)
  assert.equal(mesh.visible,false)
  advance(1)
  assert.equal(scene.children.length,0)
})

test('the landing edge fade clears before the perimeter road appears',()=>{
  const params=mergeColorState(json('landing-look-fast'),json('landing-midnight').setup).params
  const flight=createFlightLighting(params)
  assert.ok(params.plate.on&&params.plate.fade>0)
  const middle=flight.setProgress(.6)
  assert.ok(middle.plate.on&&middle.plate.fade<params.plate.fade)
  Object.assign(params,middle)
  const end=flight.setProgress(1)
  assert.equal(end.plate.fade,0)
  assert.equal(end.plate.on,false)
})

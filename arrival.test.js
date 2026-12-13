import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {HemisphereLight,PerspectiveCamera,Vector4} from 'three'
import {arrivalPath,createFlightLighting,titleCamera} from './arrival.js'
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

import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {installWeather} from './weather.js'
import {installStreetLighting} from './street-lighting.js'
import {installSky} from './sky.js'

test('rain fades in before surfaces saturate, and pavement dries after the last drops',()=>{
  const scene=new T.Scene()
  const weather=installWeather(scene,()=>0)
  assert.equal(weather.raining,false)
  weather.advance(180,false)
  const rain=scene.getObjectByName('After Dark rain')
  assert.equal(rain.visible,false)
  weather.advance(1,false)
  assert.equal(rain.visible,true)
  assert.equal(rain.material.depthWrite,false)
  assert.ok(weather.wet.value>0&&weather.wet.value<1)
  weather.advance(2,false)
  assert.equal(weather.wet.value,1)
  weather.advance(32,false)
  assert.equal(weather.raining,false)
  weather.advance(1,false)
  assert.equal(rain.visible,false)
  assert.ok(weather.wet.value>0)
  weather.advance(4,false)
  assert.equal(weather.wet.value,0)
})

test('reduced motion removes falling streaks and freezes ripple animation',()=>{
  const scene=new T.Scene(),weather=installWeather(scene,()=>0)
  weather.advance(180+31.75,false)
  weather.advance(.5,false)
  assert.equal(weather.time.value,.25)
  weather.advance(.3,true)
  assert.equal(scene.children[0].visible,false)
  assert.equal(weather.time.value,.25)
  assert.equal(weather.wet.value,1)
})

test('cloud cover and wet street materials share the live weather uniforms',()=>{
  const scene=new T.Scene()
  const weather=installWeather(scene,()=>.9)
  const sky=new T.Mesh(new T.SphereGeometry(),new T.ShaderMaterial({
    uniforms:{uHorizon:{value:0},uTop:{value:1}}
  }))
  const road=new T.Mesh(new T.PlaneGeometry(),new T.MeshStandardMaterial())
  road.userData.cat='plate'
  scene.add(sky,road)
  installSky(scene,weather.wet)
  installStreetLighting(scene,undefined,undefined,weather)
  const shader={...T.ShaderLib.standard,uniforms:{}}
  road.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.uWetness,sky.material.uniforms.uCloudCover)
  assert.equal(shader.uniforms.uRainTime,weather.time)
  weather.advance(5,false)
  assert.equal(shader.uniforms.uWetness.value,0)
})

test('a session can remain clear and no manual weather override exists',()=>{
  const weather=installWeather(new T.Scene(),()=>.6)
  assert.equal(weather.toggle,undefined)
  for(let i=0;i<1800;i++){
    weather.advance(1,false)
    assert.equal(weather.raining,false)
    assert.equal(weather.wet.value,0)
  }
})

test('showers always end with at least three dry minutes before the next one',()=>{
  const weather=installWeather(new T.Scene(),()=>0)
  weather.advance(179,false)
  assert.equal(weather.raining,false)
  weather.advance(1,false)
  assert.equal(weather.raining,true)
  weather.advance(35,false)
  assert.equal(weather.raining,false)
  weather.advance(179,false)
  assert.equal(weather.raining,false)
  weather.advance(1,false)
  assert.equal(weather.raining,true)
})

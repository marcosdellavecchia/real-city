import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {installSky} from './sky.js'

test('the original sky remains on the title and blends into the night sky on arrival',()=>{
  const source=readFileSync(new URL('./landing/real-city-option-1-x.js',import.meta.url),'utf8')
  const vertexShader=source.match(/"([^"]*void main\(\)\{[^"]*modelViewMatrix[^"]*)",\w+=`uniform vec3 uTop,/)[1]
  const fragmentShader=source.match(/`(uniform vec3 uTop, uBottom,[\s\S]*?)`/)[1]
  const scene=new T.Scene()
  const geometry=new T.SphereGeometry()
  const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{uHorizon:{},uTop:{}}})
  const sphere=new T.Mesh(geometry,material)
  scene.add(new T.Group(),sphere)
  const sky=installSky(scene)
  const {uSkyBlend,uSkyTime,uWeather}=material.uniforms
  assert.equal(uSkyBlend.value,0)
  assert.match(material.vertexShader,/xyz-cameraPosition/)
  assert.match(material.fragmentShader,/void landingSky\(\)/)
  assert.equal(material.fragmentShader.match(/void main\(/g).length,1)
  sky.setProgress(.5)
  assert.ok(uSkyBlend.value>0&&uSkyBlend.value<1)
  sky.setProgress(1)
  assert.equal(uSkyBlend.value,1)
  sky.advance(.05)
  sky.advance(.05)
  assert.equal(uSkyTime.value,.1)
  assert.ok(uWeather.value.generateMipmaps)
  assert.equal(uWeather.value.wrapS,T.RepeatWrapping)
  assert.equal(uWeather.value.wrapT,T.RepeatWrapping)
  assert.ok(uWeather.value.image.data.some(n=>n>155))
  sky.setProgress(0)
  assert.equal(uSkyBlend.value,0)
  assert.equal(scene.children.length,2)
})

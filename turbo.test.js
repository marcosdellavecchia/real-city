import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createTurbo} from './turbo.js'

test('turbo extends the shipped FXAA pass before film grain',()=>{
  const source=readFileSync(new URL('./landing/real-city-option-1-x.js',import.meta.url),'utf8')
  assert.ok(source.includes('i.configureFXAA?.(Ie.material)'))
  const fragmentShader=source.slice(source.indexOf('// FXAA algorithm'),source.indexOf('`};var lm='))
  const material={uniforms:{},fragmentShader}
  createTurbo().install(material)
  assert.equal(material.uniforms.uTurbo.value,0)
  assert.match(material.fragmentShader,/ApplyFXAA\( tDiffuse[\s\S]+uTurbo > 0.0[\s\S]+if \( uGrainOn/)
})

test('turbo needs forward speed and boost, fades on release and respects reduced motion',()=>{
  const turbo=createTurbo()
  const material={uniforms:{},fragmentShader:'gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );'}
  turbo.install(material)
  const blur=material.uniforms.uTurbo
  for(const speed of [-11,0,8])turbo.update(.1,speed,true)
  turbo.update(.1,42,false)
  assert.equal(blur.value,0)
  turbo.update(.1,42,true)
  const peak=blur.value
  assert.ok(peak>.5&&peak<1)
  turbo.update(.05,42,false)
  assert.ok(blur.value>0&&blur.value<peak)
  turbo.update(.1,42,true,true)
  assert.equal(blur.value,0)
  turbo.update(.1,42,true)
  turbo.update(0,0,false)
  assert.equal(blur.value,0)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createRunner} from './runner.js'
import {createWorld} from './world.mjs'
import {wrapSpeech} from './bubbles.js'
import {cleanSuit,palette} from './suits.js'

test('suit selections are validated and shared with current and later players',()=>{
  const w=createWorld([]),a=w.join(),b=w.join()
  const look=viewer=>w.snapshot(viewer).people.find(p=>p.id===a.id).suit
  for(const invalid of [null,-1,36,1.2,'5',{}])assert.equal(cleanSuit(invalid),0)
  w.input(a,{action:'rename',name:'Alex',suit:29})
  assert.equal(look(b),29)
  assert.equal(look(w.join()),29)
  w.input(a,{action:'rename',name:'Echo'})
  assert.equal(look(b),29)
  w.input(a,{action:'rename',suit:3})
  assert.equal(look(b),3)
  assert.equal(a.name,'Echo')
  assert.equal(new Set(Array.from({length:36},(_,i)=>JSON.stringify(palette(i)))).size,36)
})

test('changing suits preserves baked shading, meshes and glove morphs',()=>{
  const runner=createRunner(new T.Scene())
  const glove=runner.root.getObjectByName('Glove')
  const color=glove.geometry.attributes.color
  const before=color.array.slice()
  const morph=glove.geometry.morphAttributes.position[0]
  runner.setSuit(29)
  assert.notDeepEqual(color.array,before)
  runner.setSuit(0)
  assert.equal(glove.geometry.morphAttributes.position[0],morph)
  assert.ok(color.array.every((v,i)=>Math.abs(v-before[i])<.000001))
})

test('chat bubbles preserve short text and bound long words and emojis',()=>{
  const wrap=text=>wrapSpeech(text,s=>Array.from(s).length,10)
  assert.deepEqual(wrap('at HQ 🏁'),['at HQ 🏁'])
  assert.deepEqual(wrap('meet on the roof'),['meet on','the roof'])
  const lines=wrap('🚗'.repeat(160))
  assert.equal(lines.length,4)
  assert.ok(lines.every(line=>Array.from(line).length<=10))
  assert.ok(lines.at(-1).endsWith('…'))
})

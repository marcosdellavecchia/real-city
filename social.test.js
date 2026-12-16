import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createWorld} from './world.mjs'
import {cleanChat,emotes,gestureDuration} from './protocol.js'
import {createRunner} from './runner.js'

test('city messages use server identities and reach current players once',()=>{
  const world=createWorld([]),a=world.join(),b=world.join()
  world.input(a,{action:'rename',name:'River'})
  world.input(a,{action:'chat',name:'Fake',value:'  Meet  me\nat the Mint! 🪙 '})
  for(const p of [a,b]){
    assert.deepEqual(world.snapshot(p).messages,[{id:a.id,name:'River',text:'Meet me at the Mint! 🪙',emote:false}])
    assert.equal(world.snapshot(p).messages,undefined)
  }
  assert.equal(world.snapshot(world.join()).messages,undefined)
})

test('chat limits text and bursts, then replenishes independently per player',()=>{
  assert.equal(cleanChat('\u200b\u202e'),"")
  assert.equal(cleanChat([]),'')
  assert.equal(cleanChat('x'.repeat(190)).length,160)
  const w=createWorld([]),a=w.join(),b=w.join()
  const send=p=>w.input(p,{action:'chat',value:'hi'})
  for(let i=0;i<14;i++)send(a)
  assert.equal(w.snapshot(a).messages.length,5)
  assert.equal(w.snapshot(b).messages.length,4)
  send(b)
  w.tick(1.6)
  send(a)
  assert.deepEqual(w.snapshot(b).messages.map(m=>m.id),[b.id,a.id])
})

test('emotes synchronize, expire and cannot change vehicle controls',()=>{
  const w=createWorld([]),p=w.join(),q=w.join()
  const act=value=>w.input(p,{action:'emote',value})
  act('bogus')
  assert.equal(w.snapshot(q).messages,undefined)
  w.input(p,{revision:0,action:'enter',pose:[-46,0,-245,0,0,0],vehicle:60})
  assert.ok(p.drive.car)
  w.input(p,{revision:1,keys:1})
  act('Wave')
  act('Dance')
  assert.equal(p.keys,1)
  const first=w.snapshot(q)
  assert.equal(first.messages.length,1)
  assert.equal(first.people[0].gesture.name,'Wave')
  assert.deepEqual(w.snapshot(p).people[0].gesture,first.people[0].gesture)
  for(let i=0;i<150;i++)w.tick(1/60)
  assert.equal(w.snapshot(q).people[0].gesture,undefined)
})

test('all emotes animate the arms and return to rest',()=>{
  const runner=createRunner(new T.Scene()),zero=new T.Vector3()
  const hands=runner.root.children.filter(m=>m.name==='Glove')
  for(const name of emotes){
    for(let i=0;i<160;i++){
      runner.update(1/60,zero,zero,0,0,false,false,()=>Infinity,0,false,{name,start:0},i/60)
      for(const hand of hands)assert.ok(hand.position.toArray().every(Number.isFinite))
      if(i===40)assert.ok(hands.some(h=>h.position.y>1.2))
      if(i/60>gestureDuration)assert.ok(hands.every(h=>h.position.y<.85))
    }
  }
})

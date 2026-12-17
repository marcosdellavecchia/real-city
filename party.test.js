import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {onFloor,atTerminal,stageMix,partyEnabled,partyColliders,installParty,beat} from './party.js'
import {createWorld,streets} from './world.mjs'
import {outfitPicker} from './suits.js'

test('the party leaves the entrance accessible and protects the same structures on both builds',{skip:!partyEnabled},async()=>{
  const solids=[],host=await streets()
  partyColliders(solids)
  assert.ok(solids.length>=10)
  for(const m of solids)assert.ok(host.some(v=>v.bounds.equals(m.bounds)))
  const ray=new T.Raycaster(new T.Vector3(6,1.65,-226),new T.Vector3(0,0,1),0,18)
  assert.equal(ray.intersectObjects(host,false).length,0)
  ray.far=30
  assert.ok(ray.intersectObjects(solids,false).length)
  assert.ok(onFloor({x:6,z:-214,y:0}))
  assert.ok(!onFloor({x:6,z:-214,y:50}))
  assert.ok(atTerminal({x:-3,z:-221,y:0}))
  assert.ok(!atTerminal({x:-3,z:-221,y:5}))
})

test('stage audio drops away on the roof and pans with the listener',()=>{
  const point=(x,y,z)=>new T.Vector3(x,y,z)
  assert.equal(stageMix(point(-46,55,-264),0).level,0)
  assert.equal(stageMix(point(6,1.65,-214),0).level,1)
  const p=point(-22,1.65,-214)
  const a=stageMix(p,0),b=stageMix(p,Math.PI)
  assert.ok(a.level>0&&a.level<1&&a.pan>0&&b.pan<0)
})

test('shared beats animate the same transforms, and distant venues stop updating',t=>{
  t.mock.method(T.TextureLoader.prototype,'load',()=>new T.Texture())
  const ctx=new Proxy({},{get:()=>()=>({addColorStop(){}})})
  globalThis.document={createElement:()=>({getContext:()=>ctx})}
  t.after(()=>{delete globalThis.document})
  const scene=new T.Scene(),update=installParty(scene)
  const venue=scene.children[0],local=new T.Vector3(6,1.6,-214)
  const meshes=venue.children.filter(m=>m.isInstancedMesh)
  function snapshot(time){
    update(time,local,[],new T.Vector3(6,0,-214),false)
    return meshes.flatMap(m=>Array.from(m.instanceMatrix.array))
  }
  const first=snapshot(beat*2)
  assert.ok(first.length>1000&&first.every(Number.isFinite))
  assert.notDeepEqual(snapshot(beat*2.5),first)
  assert.deepEqual(snapshot(beat*2),first)
  update(0,new T.Vector3(400,0,400),[],local,true)
  assert.equal(venue.visible,false)
})

test('unlocking adds one wardrobe option and the new color reaches other players',t=>{
  const saved=new Map()
  globalThis.localStorage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
  globalThis.document={createElement:()=>({style:{setProperty(){}},setAttribute(){}})}
  t.after(()=>{delete globalThis.document;delete globalThis.localStorage})
  function open(){
    const choices=[]
    const panel={style:{setProperty(){}},querySelector:selector=>selector.includes('input')?choices[5]:{append:c=>choices.push(c)}}
    return {picker:outfitPicker(panel,{setSuit(){}}),choices}
  }
  const {picker,choices}=open()
  assert.ok(!picker.earned&&choices[5].hidden)
  picker.unlock()
  assert.ok(!choices[5].hidden)
  choices[5].onchange()
  const restored=open().picker
  assert.ok(restored.earned)
  assert.equal(restored.value(),30)
  const world=createWorld([]),a=world.join(),b=world.join()
  world.input(a,{action:'rename',suit:restored.value()})
  assert.equal(world.snapshot(b).people[0].suit,30)
})

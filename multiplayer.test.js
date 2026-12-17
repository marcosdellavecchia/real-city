import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {WebSocket} from 'ws'
import {hostCity} from './server.mjs'
import {createWorld,streets} from './world.mjs'
import {capacity} from './protocol.js'

test(`${capacity} live clients see each other, enforce capacity and reuse a departed slot`,{timeout:10000},async t=>{
  const server=hostCity([])
  const sockets=[]
  t.after(()=>{
    for(const s of sockets)s.terminate()
    server.close()
  })
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  function connect(){
    const socket=new WebSocket('ws://127.0.0.1:'+server.address().port+'/city')
    sockets.push(socket)
    return socket
  }
  async function snapshot(socket){
    const [data]=await once(socket,'message')
    return JSON.parse(data)
  }
  const spawns=new Set()
  for(let i=1;i<=capacity;i++){
    const state=await snapshot(connect())
    assert.equal(state.id,i)
    assert.equal(state.people.length,i)
    const {x,y,z}=state.people.find(p=>p.id===i)
    assert.ok([x,y,z].every(Number.isFinite))
    spawns.add([x,y,z].join(','))
  }
  assert.equal(spawns.size,capacity)
  for(const state of await Promise.all(sockets.map(snapshot))){
    assert.equal(state.people.length,capacity)
  }
  assert.equal((await once(connect(),'close'))[0],4001)
  sockets[1].send(JSON.stringify({revision:0,pose:[-45,55,-264,1,.4,2]}))
  let state
  do{state=await snapshot(sockets[0])}while(state.people[1].x!==-45)
  assert.equal(state.people[1].flags,2)
  sockets[1].close()
  do{state=await snapshot(sockets[0])}while(state.people.length===capacity)
  assert.equal((await snapshot(connect())).id,2)
})

test('one driver per vehicle, shared motion, exit, transfer and disconnect',async()=>{
  const w=createWorld(await streets())
  const a=w.join(),b=w.join()
  const vehicle=w.vehicles.findIndex(v=>v.x===-46&&v.z===-245.14)
  const enter={action:'enter',vehicle,revision:0,pose:[-46,0,-245,0,0,0]}
  w.input(a,enter)
  w.input(b,enter)
  assert.equal(a.drive.car,w.vehicles[vehicle])
  assert.equal(b.drive.car,null)
  for(let i=0;i<36;i++){
    w.input(a,{keys:1,revision:1})
    w.tick(1/60)
  }
  const state=w.snapshot(b)
  assert.ok(state.cars.find(row=>row[0]===vehicle)[1]>-45)
  assert.equal(state.people[0].car,vehicle)
  w.input(a,{action:'exit',revision:1})
  for(let i=0;i<30;i++)w.tick(1/60)
  assert.equal(a.drive.car,null)
  w.input(b,enter)
  assert.equal(b.drive.car,w.vehicles[vehicle])
  w.leave(b)
  assert.equal(w.vehicles[vehicle].driven,false)
})

test('invalid movement and stale packets cannot override a server correction',()=>{
  const w=createWorld([]),p=w.join()
  w.input(p,{revision:0,pose:[290,0,290,0,0,0]})
  assert.equal(p.pos.x,-46)
  assert.equal(p.revision,1)
  w.input(p,{revision:0,pose:[-44,52,-260,0,0,0]})
  assert.equal(p.pos.x,-46)
  w.input(p,{revision:1,pose:[-44,52,-260,0,0,0]})
  assert.equal(p.pos.x,-44)
  w.input(p,{revision:1,action:'reset'})
  assert.equal(p.pos.x,-46)
})

test('two drivers exchange collision impulses without losing control of their cars',()=>{
  const w=createWorld([]),a=w.join(),b=w.join()
  for(const [p,x,yaw] of [[a,-46,0],[b,-32,Math.PI]]){
    const i=w.vehicles.findIndex(v=>v.x===x&&v.z===-245.14&&!v.driven)
    const vehicle=i>=0?i:w.vehicles.length-1
    Object.assign(w.vehicles[vehicle],{x,z:-245.14,yaw})
    w.input(p,{revision:0,pose:[x,0,-245.14,0,0,0],action:'enter',vehicle})
    assert.ok(p.drive.car)
  }
  for(let i=0;i<55;i++){
    for(const p of [a,b])w.input(p,{revision:1,keys:1})
    w.tick(1/60)
  }
  for(const p of [a,b]){
    assert.ok(p.drive.car.driven)
    assert.ok(!p.drive.car.motion)
    assert.ok(w.snapshot(p).crashes.length>0)
  }
})

test('new arrivals receive broken fixtures once',()=>{
  const solid={name:'Railing_4',bounds:{min:{y:50},max:{y:52}}}
  const w=createWorld([solid])
  solid.knockDown(1,22)
  const p=w.join()
  assert.deepEqual(w.snapshot(p).fallen,[['Railing_4',1,22]])
  assert.deepEqual(w.snapshot(p).fallen,[])
})

test('display names sync on join and rename without changing the player slot',()=>{
  const w=createWorld([]),a=w.join(),b=w.join()
  const read=()=>w.snapshot(b).people.find(p=>p.id===a.id).name
  assert.equal(read(),'Player 1')
  const rename=name=>w.input(a,{action:'rename',name})
  rename('  Jose\u0301  🚗  Cruz  ')
  assert.equal(read(),'José Cruz')
  rename('1234567890123456789')
  assert.equal(read(),'1234567890123456')
  rename('A\u202eB\n<>')
  assert.equal(read(),'AB')
  rename('   ')
  assert.equal(read(),'Player 1')
  assert.equal(a.revision,0)
})

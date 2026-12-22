import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {course,trial,installRush,launchLane} from './rush.js'

const clock={x:30,y:61.91,z:-185}
const gates=course(clock)
const start=new Vector3(-46,53.178,-264)
const path=gates.map(p=>new Vector3().copy(p))

test('Rush clock starts at the first gate and requires ordered checkpoints',()=>{
  const run=trial(gates)
  run.arm(start)
  assert.equal(run.elapsed(2000),0)
  run.advance(path[0],3000)
  run.advance(path[3],4000)
  assert.equal(run.index,1)
  assert.equal(run.elapsed(4500),1500)
  run.cancel()
  assert.equal(run.index,-1)
  assert.equal(run.advance(path[1],5000),undefined)
  assert.equal(run.best,0)
})

test('a dash crosses the gate even between frames, but street traffic underneath cannot',()=>{
  const run=trial(gates)
  run.arm(start)
  run.advance(new Vector3(-41,0,-242),100)
  assert.equal(run.index,0)
  run.arm(new Vector3(-41,55,-253))
  run.advance(new Vector3(-41,56,-244),200)
  assert.equal(run.index,1)
})

test('launch assistance centers the approach without changing movement outside the lane',()=>{
  const forward=new Vector3(0,0,1)
  assert.ok(launchLane(start,forward,new Vector3()))
  assert.ok(forward.x>0&&forward.z>0)
  const away=new Vector3(0,0,-1)
  assert.equal(launchLane(start,away,new Vector3()),false)
  assert.equal(launchLane(path[1],away,new Vector3()),false)
  assert.deepEqual(away.toArray(),[0,0,-1])
})

test('finish persists the best time across visits and hides the gate',t=>{
  const children=[{},{},{}],storage=new Map()
  const saved=['document','localStorage'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)])
  t.after(()=>{
    for(const [key,descriptor] of saved){
      if(descriptor)Object.defineProperty(globalThis,key,descriptor)
      else delete globalThis[key]
    }
  })
  Object.defineProperty(globalThis,'document',{configurable:true,value:{querySelector:()=>({children})}})
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)
  }})
  for(const [duration,best] of [[9000,9000],[12000,9000],[7000,7000]]){
    const scene=new Group(),events=[]
    const race=installRush(scene,clock,c=>events.push(c))
    race.toggle(start)
    path.forEach((p,i)=>race.update(p,0,1000+i*duration/3))
    assert.deepEqual(events,[false,false,false,true])
    assert.equal(scene.children[0].visible,false)
    assert.equal(Number([...storage.values()][0]),best)
    assert.match(children[0].textContent,/ROOFTOP RUSH/)
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {footprints,streetPlanner,relative,directions} from './navigation.js'
import {districts,exploration} from './districts.js'
import {streets} from './world.mjs'
import {insideRoad} from './perimeter.js'

test('ahead is up on the rotating radar at all camera headings',()=>{
  const p={x:15,z:25}
  for(let i=0;i<16;i++){
    const yaw=i*Math.PI/8
    const [x,y]=relative({x:p.x-8*Math.sin(yaw),z:p.z-8*Math.cos(yaw)},p,yaw)
    assert.ok(Math.abs(x)<1e-6&&Math.abs(y+8)<1e-6)
  }
})

test('street GPS detours around a tower and recomputes when the user moves',()=>{
  const route=streetPlanner([{x:36,z:105,w:30,d:30}])
  const goal={x:96,z:120}
  const path=route({x:9,z:120},goal)
  assert.ok(path.length>=4)
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    for(let j=0;j<=100;j++){
      const x=a.x+(b.x-a.x)*j/100,z=a.z+(b.z-a.z)*j/100
      assert.ok(x<36||x>66||z<105||z>135)
    }
  }
  assert.deepEqual(route(goal,goal),[goal])
})

test('all five rooftops have a reachable approach from the avenue and perimeter',async()=>{
  const blocks=footprints(await streets())
  assert.ok(blocks.length>100)
  const route=streetPlanner(blocks)
  for(const goal of districts)for(const p of [{x:-46,z:-245},{x:285,z:6},{x:-290,z:-30}]){
    const path=route(p,goal)
    assert.ok(path.length>1)
    for(const q of path)assert.ok(insideRoad(q.x,q.z))
    const last=path.at(-1)
    assert.ok(Math.hypot(last.x-goal.x,last.z-goal.z)<60,goal.name)
  }
})

test('GPS describes the next street leg then hands off to climbing',()=>{
  const goal={place:'Funding Clock',x:0,y:62,z:-25}
  const path=[{x:0,z:0},{x:15,z:0},{x:15,z:-25}]
  assert.match(directions(path,{x:0,y:0,z:0},goal,0,true),/→ 15 M.*NEXT TURN/)
  assert.match(directions(path.slice(-1),{x:15,y:0,z:-25},goal,0,true),/EXIT & CLIMB.*62 M/)
})

test('selecting a numbered roof survives other discoveries and clears on arrival',()=>{
  const sites=districts.map(s=>({...s,y:62})),panel={}
  const guide=exploration(sites,panel)
  guide.select(sites[4])
  guide.update(.1,sites[0],0)
  assert.equal(guide.target,sites[4])
  guide.update(.1,sites[4],0)
  assert.equal(guide.target,null)
  guide.select(sites[4])
  guide.toggle(sites[0])
  assert.equal(guide.target,null)
})

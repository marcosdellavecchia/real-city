import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js'
import {districts,exploration,installDistricts,installMintScreen} from './districts.js'
import {installCityLife} from './city-life.js'

test('all five pads sit on clear roofs with a walkable centre and animated details',async()=>{
  const data=readFileSync(new URL('./city-fast.glb',import.meta.url))
  const {scene}=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(data.buffer,'')
  const solids=[],world=new T.Scene()
  scene.updateMatrixWorld()
  scene.traverse(m=>{
    if(!m.isMesh||/Shine/.test(m.material.name))return
    m.material.side=T.DoubleSide
    m.bounds=new T.Box3().setFromObject(m)
    solids.push(m)
  })
  installCityLife(world,solids)
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  function height(x,z,from=300){
    ray.ray.origin.set(x,from,z)
    const local=solids.filter(({bounds:b})=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z)
    return ray.intersectObjects(local,false)[0].point.y
  }
  for(const {x,z} of districts){
    const y=height(x,z)
    assert.ok(y>12)
    for(let i=-5;i<=5;i+=2.5)for(let j=-5;j<=5;j+=2.5)
      assert.ok(Math.abs(height(x+i,z+j)-y)<.14)
  }
  const {sites,update}=installDistricts(world,solids,height)
  assert.equal(sites.length,5)
  world.updateMatrixWorld()
  // Looking back at the Mint from the edge of the pad.
  const mint=sites.find(site=>site.id==='crypto')
  const viewer=new T.Vector3(mint.x-3.25,mint.y,mint.z+4.4)
  const video={plays:0,pauses:0,async play(){this.plays++},pause(){this.pauses++}}
  let loads=0
  const display=installMintScreen(world,sites,()=>{loads++;return video})
  display.update(viewer.clone().add(new T.Vector3(0,0,-8)))
  assert.equal(loads,0)
  display.update(viewer)
  display.update(viewer)
  assert.equal(video.plays,1)
  const panel=world.getObjectByName(mint.place).children.at(-1)
  assert.equal(panel.visible,false)
  video.onplaying()
  assert.equal(panel.visible,true)
  world.updateMatrixWorld()
  const sight=new T.Raycaster(viewer.clone().add(new T.Vector3(0,1.65,0)),new T.Vector3(0,0,-1))
  assert.equal(sight.intersectObjects([...solids,panel],false)[0].object===panel,true)
  display.pause()
  display.update(viewer)
  assert.equal(video.plays,2)
  display.update(new T.Vector3())
  assert.equal(video.pauses,2)
  assert.equal(panel.visible,false)
  assert.equal(loads,1)
  const motions=sites.map(site=>world.getObjectByName(site.place).children[0].matrixWorld.clone())
  update(.5)
  world.updateMatrixWorld()
  for(const [i,site] of sites.entries()){
    const group=world.getObjectByName(site.place)
    assert.ok(!group.children[0].matrixWorld.equals(motions[i]))
    for(const m of group.children)assert.ok(m.geometry.attributes.position.array.every(Number.isFinite))
    assert.ok(Math.abs(height(site.x,site.z,site.y+2)-site.y)<.001)
  }
})

test('guide tracks heading, ignores visits below a roof and remembers completed visits',t=>{
  const saved=new Map()
  const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)
  }})
  t.after(()=>{
    if(original)Object.defineProperty(globalThis,'localStorage',original)
    else delete globalThis.localStorage
  })
  const panel={textContent:''}
  const sites=districts.map(s=>({...s,y:62}))
  saved.set('real-city.visits.v1',JSON.stringify([
    'Market Terrace','Twin Reactors','Echo Walk','Moon Garden','Orbital Observatory'
  ]))
  assert.deepEqual([...exploration(sites,panel).visited],['perps','crypto','liquidity','rwa','oracles'])
  saved.clear()
  const rewards=[]
  const reward=(site,count,total)=>rewards.push([site.id,count,total])
  const route=exploration(sites,panel,reward)
  const pos={x:30,y:0,z:-185}
  route.update(1,pos,0)
  assert.equal(route.visited.size,0)
  assert.equal(rewards.length,0)
  route.toggle(pos)
  pos.z+=20
  route.update(.1,pos,0)
  assert.match(panel.textContent,/Funding Clock.*↑ 20 M/)
  route.update(.1,pos,Math.PI/2)
  assert.match(panel.textContent,/→ 20 M/)
  for(const site of sites){
    route.update(.1,site,0)
    route.update(.1,site,0)
  }
  assert.equal(route.visited.size,5)
  route.update(5,sites[0],0)
  assert.match(panel.textContent,/ALL ROOFTOPS/)
  const restored=exploration(sites,panel,reward)
  assert.equal(restored.visited.size,5)
  for(const site of sites)restored.update(1,site,0)
  assert.deepEqual(rewards,sites.map((s,i)=>[s.id,i+1,sites.length]))
  saved.clear()
  exploration(sites,panel,reward).update(.1,sites[2],0)
  assert.deepEqual(rewards.at(-1),[sites[2].id,1,sites.length])
})

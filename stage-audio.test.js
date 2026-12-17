import test from 'node:test'
import assert from 'node:assert/strict'
import {createMix} from './sound.js'
import {createWorld} from './world.mjs'
import {stageAudio,songStep,setDuration} from './stage-audio.js'

// Follow the actual Web Audio connections and target gains without speakers.
test('stage audio follows FX, leaves the city score independent, and rejoins the shared loop',async t=>{
  const param=()=>({value:1,setTargetAtTime(v){this.value=v}})
  const sources=[]
  function node(){
    return {frequency:param(),Q:param(),pan:param(),delayTime:param(),
      connect(out){this.out=out;return out},
      start(_,offset){this.offset=offset},stop(){this.stopped=true}}
  }
  function gain(n){
    let value=1
    for(;n;n=n.out)value*=n.gain?.value??1
    return value
  }
  const track={duration:120}
  let loads=0
  t.mock.method(globalThis,'fetch',async url=>({ok:true,arrayBuffer:async()=>url.pathname}))
  const ctx={
    currentTime:0,sampleRate:24000,destination:node(),
    createGain:()=>({...node(),gain:param()}),
    createBiquadFilter:node,createDelay:node,createStereoPanner:node,
    createDynamicsCompressor:node,createOscillator:node,
    createBufferSource(){const src=node();sources.push(src);return src},
    createBuffer:(_,n)=>({getChannelData:()=>new Float32Array(n),copyToChannel(){}}),
    async decodeAudioData(path){
      if(path.endsWith('/stage.mp3')){loads++;return track}
      return {sampleRate:24000,getChannelData:()=>new Float32Array(360000)}
    }
  }
  const mix=createMix(ctx)
  await mix.ready
  const visit=(now,x)=>{
    ctx.currentTime=now
    mix.party(15+now,{x,y:1.6,z:-213},0)
  }
  visit(0,150)
  visit(1,6)
  await new Promise(resolve=>setImmediate(resolve))
  visit(2,6)
  const stage=()=>sources.filter(s=>s.buffer===track)
  const [src]=stage()
  assert.equal(src.offset,17)
  const full=gain(src)
  assert.ok(full>0)
  mix.mute(1)
  assert.equal(gain(src),full)
  mix.mute(2)
  assert.equal(gain(src),0)
  mix.mute(0)
  visit(3,40)
  assert.ok(gain(src)>0&&gain(src)<full)
  visit(4,150)
  assert.equal(gain(src),0)
  visit(6,150)
  assert.ok(src.stopped)
  visit(10,6)
  await new Promise(resolve=>setImmediate(resolve))
  visit(11,6)
  assert.equal(stage()[1].offset,26)
  assert.equal(loads,2)
})

test('one shared opener per city, including late arrivals',()=>{
  const world=createWorld([]),first=world.join()
  const {stageOffset}=world.snapshot(first)
  assert.ok([7.5,120,232.5].includes(stageOffset))
  assert.equal(world.snapshot(world.join()).stageOffset,stageOffset)
  assert.equal(world.snapshot(first).stageOffset,undefined)
})

test('stage preloads, blends all three tracks on the beat and wraps',async()=>{
  const loads=[],playing=new Map()
  const param=()=>({setTargetAtTime(v){this.value=v}})
  const node=()=>({frequency:param(),pan:param(),Q:param(),gain:param(),connect(n){this.out=n;return n}})
  const ctx={createGain:node,createBiquadFilter:node,createStereoPanner:node,
    createBufferSource:()=>({...node(),start(now,offset){
      playing.set(this.buffer,this.out.gain)
      assert.ok(offset>=0&&offset<120)
    },stop(){playing.delete(this.buffer)}})}
  const update=stageAudio(ctx,node(),node(),async (_,file)=>{loads.push(file);return file})
  async function visit(time){
    ctx.currentTime=time
    update(time,{x:6,y:1.65,z:-214},0)
    await Promise.resolve()
  }
  await visit(10)
  await visit(20)
  assert.deepEqual(loads,['stage.mp3'])
  for(let i=1;i<=3;i++){
    await visit(i*songStep-18)
    assert.equal(loads.length,i+1)
    await visit(i*songStep+3.75)
    assert.equal(playing.size,2)
    for(const param of playing.values())assert.ok(Math.abs(param.value-Math.SQRT1_2)<.0001)
    await visit(i*songStep+8)
    assert.equal(playing.size,1)
  }
  assert.equal(setDuration,337.5)
  assert.deepEqual(loads,['stage.mp3','stage-laser.mp3','stage-exit.mp3','stage.mp3'])
})

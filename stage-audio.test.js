import test from 'node:test'
import assert from 'node:assert/strict'
import {createMix} from './sound.js'
import {loopSeconds} from './stage-audio.js'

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
    mix.party(125+now,{x,y:1.6,z:-213},0)
  }
  visit(0,150)
  visit(1,6)
  await new Promise(resolve=>setImmediate(resolve))
  visit(2,6)
  const stage=()=>sources.filter(s=>s.buffer===track)
  const [src]=stage()
  assert.equal(src.loopEnd,track.duration)
  assert.equal(loopSeconds,120)
  assert.equal(src.offset,7)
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
  visit(120,6)
  assert.equal(stage()[1].offset,5)
  assert.equal(loads,1)
})

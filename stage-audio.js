import {beat,stageMix} from './party.js'

const tracks=['stage.mp3','stage-laser.mp3','stage-exit.mp3']
const duration=64*4*beat
const overlap=4*4*beat
export const songStep=duration-overlap
export const setDuration=tracks.length*songStep
export const openingOffset=()=>Math.floor(Math.random()*tracks.length)*songStep+overlap

async function loadTrack(ctx,file){
  const response=await fetch(new URL('./assets/'+file,import.meta.url))
  if(!response.ok)throw new Error('Stage audio unavailable')
  return ctx.decodeAudioData(await response.arrayBuffer())
}

// The PA is part of the environment. Keep just the current cut and, near
// a transition, its neighbour. Every listener follows the same city clock.
export function stageAudio(ctx,music,effects,load=loadTrack){
  const volume=ctx.createGain(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner()
  volume.gain.value=0
  filter.type='lowpass'
  filter.Q.value=-3
  volume.connect(filter).connect(pan).connect(effects)
  const cache=new Map()
  let silentSince
  function prepare(slot){
    const entry=cache.get(slot)
    if(entry&&ctx.currentTime<entry.retryAt)return entry
    const cut={retryAt:Infinity}
    cache.set(slot,cut)
    const index=(slot%tracks.length+tracks.length)%tracks.length
    load(ctx,tracks[index]).then(buffer=>{cut.buffer=buffer}).catch(error=>{
      cut.retryAt=ctx.currentTime+30
      console.warn('Could not load party music',error)
    })
    return cut
  }
  function stop(cut){
    cut.source?.stop()
    cut.source=null
  }
  function play(cut,offset,gain){
    const now=ctx.currentTime
    if(!cut.source||Math.abs(offset-now-cut.clockOffset)>.35){
      stop(cut)
      cut.source=ctx.createBufferSource()
      cut.source.buffer=cut.buffer
      cut.gain=ctx.createGain()
      cut.gain.gain.value=gain
      cut.source.connect(cut.gain).connect(volume)
      cut.source.start(now,offset)
      cut.clockOffset=offset-now
    }else cut.gain.gain.setTargetAtTime(gain,now,.035)
  }
  return (time,eye,yaw)=>{
    const {level,pan:direction,distance}=stageMix(eye,yaw)
    const now=ctx.currentTime
    const slot=Math.floor(time/songStep),offset=time-slot*songStep
    const fading=offset<overlap
    const neighbour=fading?slot-1:slot+1
    const preload=offset>=songStep-20
    for(const [i,cut] of cache){
      if(i===slot||i===neighbour&&(fading||preload))continue
      stop(cut)
      cache.delete(i)
    }
    const current=distance<80?prepare(slot):null
    const previous=level&&fading?prepare(slot-1):null
    if(current&&preload)prepare(slot+1)
    if(!level||(!current?.buffer&&!previous?.buffer)){
      if(silentSince===undefined){
        silentSince=now
        volume.gain.setTargetAtTime(0,now,.14)
        music.gain.setTargetAtTime(1,now,.18)
      }else if(now-silentSince>1.2){
        for(const cut of cache.values())if(cut.source)stop(cut)
        if(distance>=80)cache.clear()
      }
      return
    }
    silentSince=undefined
    // Equal-power crossfade for four bars. Keep the available track at
    // full gain if the other one is still downloading.
    const angle=Math.PI/2*offset/overlap
    if(previous?.buffer)play(previous,songStep+offset,current.buffer?Math.cos(angle):1)
    if(current.buffer)play(current,offset,previous?.buffer?Math.sin(angle):1)
    volume.gain.setTargetAtTime(.65*level,now,.14)
    filter.frequency.setTargetAtTime(850+18150*level*level,now,.12)
    pan.pan.setTargetAtTime(direction*.72,now,.08)
    music.gain.setTargetAtTime(1-level,now,.18)
  }
}

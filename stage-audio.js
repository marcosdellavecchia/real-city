import {beat,stageMix} from './party.js'

export const loopSeconds=64*4*beat

async function loadTrack(ctx){
  const response=await fetch(new URL('./assets/stage.mp3',import.meta.url))
  if(!response.ok)throw new Error('Stage audio unavailable')
  return ctx.decodeAudioData(await response.arrayBuffer())
}

// The PA is part of the environment. Only duck the score once the track
// has decoded, so an interrupted download never leaves the city silent.
export function stageAudio(ctx,music,effects,load=loadTrack){
  const volume=ctx.createGain(),filter=ctx.createBiquadFilter(),pan=ctx.createStereoPanner()
  volume.gain.value=0
  filter.type='lowpass'
  filter.Q.value=-3
  volume.connect(filter).connect(pan).connect(effects)
  let buffer,source,clockOffset,loading=false,retryAt=0,silentSince
  async function prepare(){
    loading=true
    try{buffer=await load(ctx)}
    catch(error){
      retryAt=ctx.currentTime+30
      console.warn('Could not load party music',error)
    }finally{loading=false}
  }
  return (time,eye,yaw)=>{
    const {level,pan:direction,distance}=stageMix(eye,yaw)
    const now=ctx.currentTime
    if(!buffer){
      if(distance<80&&!loading&&now>=retryAt)prepare()
      return
    }
    if(!level){
      if(!source)return
      if(silentSince===undefined){
        silentSince=now
        volume.gain.setTargetAtTime(0,now,.14)
        music.gain.setTargetAtTime(1,now,.18)
      }else if(now-silentSince>1.2){
        source.stop()
        source=null
      }
      return
    }
    silentSince=undefined
    // Rejoin at the shared downbeat after leaving the plaza or sleeping a tab.
    if(!source||Math.abs(time-now-clockOffset)>.35){
      source?.stop()
      source=ctx.createBufferSource()
      source.buffer=buffer
      source.loop=true
      source.loopEnd=loopSeconds
      source.connect(volume)
      source.start(now,time%loopSeconds)
      clockOffset=time-now
    }
    volume.gain.setTargetAtTime(.65*level,now,.14)
    filter.frequency.setTargetAtTime(850+18150*level*level,now,.12)
    pan.pan.setTargetAtTime(direction*.72,now,.08)
    music.gain.setTargetAtTime(1-level,now,.18)
  }
}

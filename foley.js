// Frame offsets and lengths in the 24 kHz mono bank. Sources in SOUND-CREDITS.md.
const clips={
  step0:[0,2473],
  step1:[2473,2514],
  step2:[4987,2637],
  step3:[7624,2582],
  step4:[10206,2675],
  gear0:[12881,8160],
  metal0:[21041,3954],
  plate0:[24995,9840],
  thud0:[34835,7680],
  gear1:[42515,8160],
  metal1:[50675,7680],
  plate1:[58355,8387],
  thud1:[66742,7680],
  gear2:[74422,8160],
  metal2:[82582,2746],
  plate2:[85328,9840],
  thud2:[95168,7680],
  lock:[102848,6240],
  servo:[109088,12480],
  pulse:[121568,13200],
  crush:[134768,18240],
  rumble:[153008,30000],
  jet:[183008,13440],
  idle:[196448,76800],
  rotor:[273248,86399],
}

// Split after resampling so rate changes never bleed into adjacent sounds.
export function splitBank(ctx,bank){
  const data=bank.getChannelData(0),ratio=bank.sampleRate/24000
  const result={}
  for(const [name,[start,length]] of Object.entries(clips)){
    const frames=data.subarray(Math.round(start*ratio),Math.round((start+length)*ratio))
    if(frames.length<length*ratio-2)throw new Error('Incomplete effects bank')
    const clip=ctx.createBuffer(1,frames.length,bank.sampleRate)
    clip.copyToChannel(frames,0)
    result[name]=clip
  }
  return result
}

export function createFoley(ctx,out){
  const room=ctx.createGain()
  room.connect(out)
  // Short, unequal reflections from either side of the street.
  for(const side of [-1,1]){
    const delay=ctx.createDelay(.1),pan=ctx.createStereoPanner()
    const filter=ctx.createBiquadFilter(),level=ctx.createGain()
    delay.delayTime.value=side<0 ? .037:.061
    filter.frequency.value=3200
    level.gain.value=.105
    pan.pan.value=.68*side
    room.connect(delay).connect(filter).connect(level).connect(pan).connect(out)
  }
  let bank,idle,rotor
  function loop(buffer){
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=buffer
    source.loop=true
    gain.gain.value=0
    source.connect(gain).connect(out)
    source.start()
    return (level,rate)=>{
      gain.gain.setTargetAtTime(level,ctx.currentTime,.06)
      source.playbackRate.setTargetAtTime(rate,ctx.currentTime,.085)
    }
  }
  async function load(){
    const response=await fetch(new URL('./assets/city-effects.wav',import.meta.url))
    if(!response.ok)throw new Error('Audio download failed')
    const sounds=splitBank(ctx,await ctx.decodeAudioData(await response.arrayBuffer()))
    idle=loop(sounds.idle)
    rotor=loop(sounds.rotor)
    bank=sounds
  }
  const ready=load().catch(error=>console.warn('Using synthesized effects',error))
  const last={}
  function play(name,level,rate=1,delay=0,pan=0){
    if(!bank)return false
    if(!bank[name]){
      const count=name==='step'?5:3
      const index=((last[name]??0)+1+Math.floor(Math.random()*(count-1)))%count
      last[name]=index
      name+=index
    }
    const source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=bank[name]
    source.playbackRate.value=rate*(.966+Math.random()*.068)
    gain.gain.value=level
    source.connect(gain)
    if(pan){
      const stereo=ctx.createStereoPanner()
      stereo.pan.value=pan
      gain.connect(stereo).connect(room)
    }else gain.connect(room)
    source.start(ctx.currentTime+delay)
    return true
  }
  function engine(running,speed,load,pitch){
    if(!bank)return false
    idle(running ? .22+.15*speed:0,(.69+.73*speed)*pitch)
    rotor(running ? .04+.22*speed+.19*load:0,(.48+.85*speed+.12*load)*pitch)
    return true
  }
  return {play,engine,ready}
}

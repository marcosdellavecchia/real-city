import {stageAudio} from './stage-audio.js'
import {createFoley} from './foley.js'

// Night Transit — 120 BPM, 48 bars. The low D pulse stays under the changing
// harmony. Each row holds a bass note and three voices for the brass.
const beat = 60 / 120
const chords = [
  [38,45,50,53], [38,45,50,53], [38,46,50,55], [38,46,50,55],
  [34,41,46,53], [34,41,46,52], [36,43,48,55], [33,40,49,52]
]
const accents = [0,3,6,8,11,14]
const phrase = [62,0,65,0,64,0,60,61]
const hz = note => 440 * 2 ** ((note-69)/12)

export function createMix(ctx) {
  const master = ctx.createGain()
  master.gain.value = .65
  master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination)
  function bus(volume,destination=master) {
    const node = ctx.createGain()
    node.gain.value = volume
    node.connect(destination)
    return node
  }
  const soundtrack=bus(.65),music=bus(1,soundtrack),effects=bus(.8)
  const party=stageAudio(ctx,music,effects)
  const {play,engine,ready}=createFoley(ctx,effects)
  let foot=1,nextImpact=0,nextMetal=0
  const buffer = ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
  const samples = buffer.getChannelData(0)
  for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1

  function envelope(out,time,duration,peak,attack) {
    const node = ctx.createGain()
    node.gain.setValueAtTime(0,time)
    node.gain.linearRampToValueAtTime(peak,time+attack)
    node.gain.exponentialRampToValueAtTime(.00001,time+duration)
    node.connect(out)
    return node
  }
  function tone(out,time,type,freq,seconds,level,end=freq,attack=.008) {
    const osc=ctx.createOscillator()
    osc.type=type
    osc.frequency.setValueAtTime(freq,time)
    osc.frequency.exponentialRampToValueAtTime(end,time+seconds)
    const env=envelope(out,time,seconds,level,attack)
    osc.connect(env)
    osc.start(time)
    osc.stop(time+seconds)
  }
  function noise(out,time,freq,seconds,level,attack=.003) {
    const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter()
    src.buffer=buffer
    filter.type='bandpass'
    filter.frequency.value=freq
    src.connect(filter).connect(envelope(out,time,seconds,level,attack))
    src.start(time,Math.random())
    src.stop(time+seconds)
  }
  function ambience(freq,pan=false,clip=buffer) {
    const src=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), volume=ctx.createGain()
    src.buffer=clip
    src.loop=true
    filter.type='bandpass'
    filter.frequency.value=freq
    volume.gain.value=0
    src.connect(filter).connect(volume)
    const stereo=pan?ctx.createStereoPanner():null
    if(stereo)volume.connect(stereo).connect(effects)
    else volume.connect(effects)
    src.start()
    return (level,x=0)=>{
      volume.gain.setTargetAtTime(level,ctx.currentTime,.12)
      stereo?.pan.setTargetAtTime(x,ctx.currentTime,.1)
    }
  }
  const rain=ambience(3200),drizzle=ambience(860)
  const motor=ambience(210,true), tires=ambience(930,true)
  const wind=ambience(420), rail=ambience(115,true), wheels=ambience(1250,true)
  // A single reusable bed of overlapping vowel-like syllables. Generate it
  // at speech bandwidth, with no per-pedestrian audio nodes.
  const murmur=ctx.createBuffer(1,12000*8,12000)
  const voices=murmur.getChannelData(0)
  for(let i=0;i<126;i++){
    const start=Math.floor(Math.random()*voices.length)
    const pitch=110+Math.random()*122
    const length=1400+Math.floor(Math.random()*2600)
    const harmonic=2+Math.floor(Math.random()*4)
    for(let j=0;j<length;j++){
      const t=j/length,a=j*pitch*Math.PI/6000*(1+.07*t)
      voices[(start+j)%voices.length]+=.044*Math.sin(Math.PI*t)*
        (Math.sin(a)+.6*Math.sin(a*harmonic)+.25*Math.sin(a*(harmonic+4)))
    }
  }
  const conversation=ambience(650,true,murmur)
  const bikeMotor=ambience(1570,true),rotors=ambience(330,true)
  // One continuous electric motor. Smooth pitch changes across physics steps.
  const driveBus=bus(0,effects),motorTone=ctx.createOscillator(),skid=ambience(2750)
  motorTone.type='triangle'
  motorTone.frequency.value=57
  motorTone.connect(driveBus)
  motorTone.start()
  let running=false
  const horn=ctx.createStereoPanner()
  horn.connect(effects)
  let nextHorn=ctx.currentTime+14,altitude=0
  // Keep percussion and sub mono. Spread the detuned upper voices, then
  // send their reflections to the opposite side of the stereo field.
  function layer(pan,cutoff) {
    const filter=ctx.createBiquadFilter()
    filter.frequency.value=cutoff
    const stereo=ctx.createStereoPanner()
    stereo.pan.value=pan
    filter.connect(stereo).connect(music)
    const reflection=ctx.createDelay(), volume=ctx.createGain(), opposite=ctx.createStereoPanner()
    reflection.delayTime.value=beat*(pan<0 ? .75:.5)
    volume.gain.value=.22
    opposite.pan.value=-pan
    filter.connect(reflection).connect(volume).connect(opposite).connect(music)
    return filter
  }
  const left=layer(-.68,1050), right=layer(.68,1050)
  const drive=ctx.createBiquadFilter()
  drive.frequency.value=500
  drive.Q.value=2
  drive.connect(music)

  function brass(t,notes,level,length){
    for(const n of notes){
      const f=hz(n)
      tone(left,t,'sawtooth',f*.991,length,level,f*.998,.14)
      tone(right,t,'sawtooth',f*1.009,length,level,f*1.002,.16)
    }
  }

  function playTick(index,t) {
    const bar=Math.floor(index/16)%48, step=index%16, part=bar%8
    const [root,...voices]=chords[part]
    const bridge=bar>=24 && bar<30
    const peak=bar>=32 && bar<46
    const build=bar===15 || bar===31 || bar===47
    const accent=accents.includes(step)
    const kick=!bridge && step%4===0 && !(build&&step>=12)

    // Deep impact and a short metallic transient. Leave a beat of space
    // before each new section, with a reversed noise swell into the downbeat.
    if(kick){
      tone(music,t,'sine',162,.14,.53,49,.002)
      tone(music,t+.016,'sine',66,.48,.38,43,.017)
      noise(music,t,2800,.074,.11)
    }
    if(step===0 && part===0){
      tone(music,t,'sine',60,1.75,.26,29,.025)
      noise(music,t,3400,1.9,.105,.014)
    }
    if(step===0 && part===7)noise(music,t,1250,2.22,.15,1.96)
    if(!bridge && (step===8 || (peak && (step===4||step===12)))){
      tone(music,t,'triangle',196,.32,.2,91,.005)
      noise(music,t,1500,.42,.21)
      noise(music,t+.021,4300,.22,.12)
    }
    if(!bridge && bar>=4 && (step%4===2 || (peak&&step%2===1)))
      noise(music,t,7200,step%2 ? .075:.18,step%2 ? .038:.082)
    if(build && step>=8)tone(music,t,'triangle',105,.23,.09+(step-8)*.014,58)

    if(step===0){
      brass(t,voices,bridge ? .052:.041,3.8)
      if(part%2===0)tone(music,t,'sine',hz(root),4.4,.15,undefined,.12)
      if(bridge || peak || (bar>=8&&bar<16)){
        if(phrase[part])brass(t,[phrase[part],phrase[part]-12],.057,3.35)
      }
    }
    if(bridge || (build&&step>=12))return

    // Syncopated sixteenth notes, with space for the kick on downbeats.
    const f=hz(root)
    if(accent || step%2===0){
      const start=t+(kick ? .047:0)
      const pitch=f*(accent?1:2)
      const cutoff=peak?1250:bar<8?480:820
      drive.frequency.setValueAtTime(accent?cutoff:350,start)
      drive.frequency.exponentialRampToValueAtTime(155,start+.115)
      tone(drive,start,'sawtooth',pitch,.32,accent ? .21:.105,pitch*.997,.005)
      tone(drive,start,'square',pitch*.994,.28,accent ? .069:.032)
      if(accent)tone(music,start,'sine',f,.42,.22)
    }
    if(bar>=8 && accent){
      const n=voices[accents.indexOf(step)%3]+(peak?12:0)
      tone(step%2?left:right,t,'sawtooth',hz(n),.31,.081)
    }
  }

  let next=ctx.currentTime+.04, tick=0
  return {
    party,
    rain(level){
      rain(.042*level)
      drizzle(.038*level)
    },
    schedule(until=ctx.currentTime+.3){
      if(next<ctx.currentTime)next=ctx.currentTime+.01
      while(next<until){
        playTick(tick++,next)
        next+=beat/4
      }
    },
    ready,
    menu(open){
      master.gain.setTargetAtTime(open ? .18 : .65,ctx.currentTime,.08)
    },
    mute(mode){
      soundtrack.gain.setTargetAtTime(mode===0 ? .65:0,ctx.currentTime,.035)
      effects.gain.setTargetAtTime(mode===2?0:.8,ctx.currentTime,.035)
    },
    crash(force,scrape){
      const t=ctx.currentTime,weight=Math.min(1,force/21),rub=Math.min(1,scrape/22)
      if(t<nextImpact)return
      nextImpact=t+.085
      if(weight>.055&&play('plate',.26+.57*weight,1.05-.33*weight)){
        play('metal',.5*weight,.81,.028,-.22)
        tone(effects,t,'sine',102,.18+.18*weight,.42*weight,34,.004)
        if(weight>.38)play('crush',.64*weight,1.08,.018)
        if(rub>.12)noise(effects,t,2150,.16+.42*rub,.29*rub,.016)
        return
      }
      // A short low thump under the panel crunch. Tangential speed
      // controls the length and level of the sliding metal and tire sound.
      if(weight>.055){
        tone(effects,t,'sine',114,.16+.21*weight,.54*weight,32,.004)
        noise(effects,t,320,.27,.62*weight)
        noise(effects,t+.012,1870,.18,.44*weight)
        tone(effects,t+.038,'triangle',238,.2,.09*weight,120)
        if(weight>.45)noise(effects,t+.105,5100,.25,.14*weight)
      }
      if(rub>.12){
        noise(effects,t,2600,.12+.35*rub,.24*rub,.025)
        tone(effects,t,'triangle',810,.18+.18*rub,.041*rub,475,.034)
      }
    },
    metalImpact(speed){
      const t=ctx.currentTime,volume=.35+.65*Math.min(1,speed/24)
      if(t<nextMetal)return
      nextMetal=t+.09
      if(play('metal',.78*volume,.83)){
        play('plate',.42*volume,.91,.093,.25)
        return
      }
      noise(effects,t,1900,.24,.25*volume)
      tone(effects,t,'triangle',216,.21,.17*volume,69)
      for(const f of [594,905,1474])tone(effects,t,'sine',f,.46,.038*volume,f*.94)
    },
    ignite(){
      const t=ctx.currentTime
      if(play('lock',.71)){
        play('servo',.38,.84,.062)
        return
      }
      noise(effects,t,520,.21,.16)
      tone(effects,t,'sine',64,.45,.18,285,.085)
    },
    drive(speed,braking,throttle=false,type=0){
      if(speed===null&&!running)return
      running=speed!==null
      const rate=Math.min(1,Math.abs(speed)/45)
      const pitch=type===4?1.36:type===6 ? .79:type===3?1.12:1
      const sampled=engine(running,rate,throttle&&!braking?1:0,pitch)
      motorTone.frequency.setTargetAtTime(57+rate*205,ctx.currentTime,.09)
      driveBus.gain.setTargetAtTime(running&&!sampled ? .068+.074*rate:0,ctx.currentTime,.06)
      skid(running&&braking ? .24*rate:0)
    },
    discover(complete){
      const t=ctx.currentTime
      // D major arpeggio, spanning two octaves on the final roof.
      const notes=complete?[62,69,74,78,81,86]:[74,81,86]
      tone(effects,t,'sine',147,.54,.13,146)
      notes.forEach((note,i)=>{
        const at=t+i*.105,f=hz(note)
        const sustain=i===notes.length-1?1.1:.5
        tone(effects,at,'sine',f,sustain,.12,f,.012)
        tone(effects,at,'triangle',f*.501,sustain*.75,.048,f*.5,.018)
      })
    },
    slide(){
      noise(effects,ctx.currentTime,680,.67,.23,.04)
      noise(effects,ctx.currentTime,2600,.39,.08,.025)
    },
    grab(){
      play('gear',.38,.8)
      noise(effects,ctx.currentTime,410,.12,.19)
    },
    jump(second){
      const t=ctx.currentTime
      if(play('gear',.37,1.16)){
        if(second)play('jet',.46,1.55)
        else play('step',.44,.86)
        return
      }
      noise(effects,t,980,.32,.16,.025)
      tone(effects,t,'sine',second?330:165,.27,.085,second?660:330)
    },
    launch(){
      const t=ctx.currentTime
      play('jet',.42,.58,.28)
      play('rumble',.33,1.1,.61)
      // A short charge, rising wind, then a low Doppler sweep.
      tone(effects,t,'sine',98,.54,.15,392,.25)
      noise(effects,t+.16,880,1.72,.27,.85)
      noise(effects,t+.36,4100,1.56,.095,.66)
      tone(effects,t+.42,'triangle',162,1.49,.16,38,.49)
    },
    recall(){
      const t=ctx.currentTime
      if(play('pulse',.33,.78)){
        play('servo',.21,1.3,.26)
        return
      }
      noise(effects,t,2100,.29,.14,.065)
      tone(effects,t,'sine',480,.21,.11,86,.025)
      tone(effects,t+.26,'sine',220,.36,.09,440,.036)
    },
    grapple(){
      const t=ctx.currentTime
      if(!play('lock',.68,1.35))noise(effects,t,2100,.14,.22)
      play('servo',.28,1.25,.04)
      tone(effects,t,'sine',195,.31,.075,720,.015)
    },
    dash(){
      const t=ctx.currentTime
      if(play('jet',.56,1.26)){
        play('pulse',.25,1.45)
        return
      }
      noise(effects,t,1600,.45,.28,.055)
      tone(effects,t,'triangle',340,.4,.18,49)
    },
    land(speed,weight=0){
      const t=ctx.currentTime, intensity=Math.min(speed/30,1)
      if(play('thud',.18+.53*intensity,.98-.29*intensity)){
        play('step',.19+.38*intensity,.83,.038,.12)
        if(weight>0){
          play('rumble',.85*weight,.91)
          play('crush',.66*weight,1.31,.054)
          tone(effects,t,'sine',86,.57,.48*weight,32,.004)
        }
        return
      }
      tone(effects,t,'sine',130,.28,.32*intensity,42)
      noise(effects,t,630,.22,.32*intensity)
      if(weight>0){
        tone(effects,t,'sine',93,.72,.74*weight,31,.004)
        noise(effects,t,2350,.105,.49*weight)
        noise(effects,t+.025,165,.74,.69*weight,.018)
        for(let i=0;i<8;i++){
          noise(effects,t+.08+i*.045+Math.random()*.04,850+Math.random()*2300,
            .09,.18*weight*(1-i/9))
        }
      }
    },
    traffic(level,pan,bikes=0,bikePan=0,drones=0,dronePan=0,crowd=0,crowdPan=0,height=0){
      const now=ctx.currentTime
      altitude=Math.min(1,Math.max(0,height/110))
      bikeMotor(.15*bikes,bikePan)
      rotors(.26*drones*(.8+.2*Math.sin(now*49)),dronePan)
      conversation(.45*crowd,crowdPan)
      if(now>nextHorn&&level>.36){
        horn.pan.setValueAtTime(pan,now)
        for(const freq of [370,466])tone(horn,now,'triangle',freq,.39,.029,freq*.985,.044)
        nextHorn=now+26+Math.random()*30
      }
      motor(.41*level,pan)
      tires(.075*level,pan)
    },
    move(speed,step,climbing,distance,pan){
      wind(.014+.073*altitude+Math.min(1,speed/35)**2*.23)
      const passing=1/(1+(distance/42)**2)
      rail(.92*passing,pan)
      wheels(.19*passing,pan)
      if(step){
        const t=ctx.currentTime
        foot=-foot
        const pace=Math.min(1,speed/24)
        if(play(climbing?'thud':'step',climbing ? .32:.44+.31*pace,
          climbing?1.4:.86+.14*pace,0,foot*.13)){
          play('gear',climbing ? .21:.065+.075*pace,1.13,.018,-foot*.09)
          return
        }
        noise(effects,t,climbing?1350:700,.14,.13)
        tone(effects,t,'sine',climbing?185:112,.13,.115,62)
      }
    }
  }
}

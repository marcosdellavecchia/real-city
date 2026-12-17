import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {splitBank} from './foley.js'

test('the shipped effects bank splits into audible, complete samples and seamless motor loops',()=>{
  const wav=readFileSync(new URL('./assets/city-effects.wav',import.meta.url))
  assert.equal(wav.toString('ascii',0,4),'RIFF')
  assert.equal(wav.readUInt16LE(22),1)
  assert.equal(wav.readUInt32LE(24),24000)
  assert.equal(wav.readUInt16LE(34),16)
  const pcm=new Int16Array(wav.buffer,wav.byteOffset+44,(wav.length-44)/2)
  const ctx={createBuffer:()=>({copyToChannel(data){this.data=data}})}
  const samples=splitBank(ctx,{sampleRate:24000,getChannelData:()=>pcm})
  let total=0
  for(const [name,{data}] of Object.entries(samples)){
    total+=data.length
    assert.ok(data.some(x=>Math.abs(x)>4000),name)
    if(name==='idle'||name==='rotor'){
      assert.ok(data.length>72000)
      assert.ok(Math.abs(data[0]-data.at(-1))<1800,name)
    }
  }
  assert.equal(total,pcm.length)
  assert.throws(()=>splitBank(ctx,{sampleRate:24000,getChannelData:()=>pcm.slice(0,500)}),/Incomplete/)
})

export const capacity=10
export const grappleRange=125
export const controls={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyA:4,ArrowLeft:4,
  KeyD:8,ArrowRight:8,Space:16,ShiftLeft:32,ShiftRight:32}

export function cleanName(value){
  if(typeof value!=='string')return ''
  const text=value.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} ._'’\-]/gu,'')
    .replace(/ +/g,' ').trim()
  const name=Array.from(text).slice(0,16).join('').trim()
  return /[\p{L}\p{N}]/u.test(name)?name:''
}

export const emotes=['Wave','Salute','Cheer','Dance']
export const gestureDuration=2.2
export function cleanChat(value){
  if(typeof value!=='string')return ''
  const text=value.normalize('NFC').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,' ')
    .replace(/\s+/gu,' ').trim()
  const result=Array.from(text).slice(0,160).join('').trim()
  return /[^\p{Cf}\p{M}\s]/u.test(result)?result:''
}

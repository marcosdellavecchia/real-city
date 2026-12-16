export const capacity=10
export const controls={KeyW:1,ArrowUp:1,KeyS:2,ArrowDown:2,KeyA:4,ArrowLeft:4,
  KeyD:8,ArrowRight:8,Space:16,ShiftLeft:32,ShiftRight:32}

export function cleanName(value){
  if(typeof value!=='string')return ''
  const text=value.normalize('NFC').replace(/[^\p{L}\p{M}\p{N} ._'’\-]/gu,'')
    .replace(/ +/g,' ').trim()
  const name=Array.from(text).slice(0,16).join('').trim()
  return /[\p{L}\p{N}]/u.test(name)?name:''
}

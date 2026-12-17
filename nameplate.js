import {speechBubble,labelMaterial} from './bubbles.js'
import * as T from 'three'

// Allocate the speech sprite only after this peer speaks.
export function nameplate(scene,id){
  let bubble,color='#54eaff'
  function say(text){
    bubble??=speechBubble(scene,id)
    bubble.say(text)
  }
  function tint(value){
    color=value
    current=undefined
  }
  const canvas=document.createElement('canvas')
  canvas.width=768
  canvas.height=72
  const ctx=canvas.getContext('2d')
  const material=labelMaterial(canvas)
  const {map}=material
  const tag=new T.Sprite(material)
  tag.name='Player tag '+id
  tag.visible=false
  tag.center.y=0
  scene.add(tag)
  let current,width
  function rename(name){
    if(current===name)return
    current=name
    const font='700 38px system-ui, sans-serif'
    ctx.font=font
    width=Math.ceil(Math.min(590,ctx.measureText(name).width))+132
    ctx.clearRect(0,0,canvas.width,canvas.height)
    map.repeat.x=width/canvas.width
    ctx.fillStyle='rgba(3,11,28,.96)'
    ctx.fillRect(0,0,width,72)
    ctx.fillStyle=color
    ctx.fillRect(0,0,8,72)
    ctx.fillStyle='#f3fbff'
    ctx.textBaseline='middle'
    ctx.fillText(name,24,36,590)
    ctx.fillStyle='#bddcff'
    ctx.font='bold 28px monospace'
    ctx.fillText('#'+id,width-78,37)
    map.needsUpdate=true
  }
  function update(name,point,distance,height){
    tag.visible=distance<62&&distance>.75
    if(!tag.visible){bubble?.update(tag,distance);return}
    rename(name)
    tag.position.set(point.x,point.y+height,point.z)
    // Keep nearby text legible on smaller displays and cap its world size at range.
    const scale=T.MathUtils.clamp(42/innerHeight,.043,.052)
    const size=scale*Math.min(distance,37)
    tag.scale.set(size*width/72,size,1)
    bubble?.update(tag,distance)
    material.opacity=1-T.MathUtils.smoothstep(distance,40,62)
  }
  function dispose(){
    bubble?.dispose()
    scene.remove(tag)
    material.dispose()
    map.dispose()
  }
  return {update,dispose,tint,say}
}

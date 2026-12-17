import * as T from 'three'

export function wrapSpeech(text,measure,limit=800){
  const lines=[]
  let line=''
  for(const word of text.split(' ')){
    if(line&&measure(line+' '+word)<=limit){line+=' '+word;continue}
    if(line)lines.push(line)
    line=''
    for(const char of word){
      if(line&&measure(line+char)>limit){lines.push(line);line=''}
      line+=char
    }
  }
  if(line)lines.push(line)
  if(lines.length>4){
    lines.length=4
    const chars=Array.from(lines[3])
    while(chars.length&&measure(chars.join('')+'…')>limit)chars.pop()
    lines[3]=chars.join('')+'…'
  }
  return lines
}

// Keep depth testing and smooth mip transitions, but sample a slightly
// sharper level before the city's antialiasing pass softens small strokes.
export function labelMaterial(canvas){
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const material=new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false,fog:false})
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      'diffuseColor *= texture2D(map, vMapUv, -0.65);')
  }
  return material
}

export function speechBubble(scene,id){
  const canvas=document.createElement('canvas')
  canvas.width=864
  canvas.height=240
  const ctx=canvas.getContext('2d')
  const material=labelMaterial(canvas)
  const {map}=material
  const bubble=new T.Sprite(material)
  bubble.name='Chat bubble '+id
  bubble.visible=false
  scene.add(bubble)
  const font='700 38px system-ui, sans-serif'
  let expires=0,w,h
  function say(text){
    ctx.font=font
    const measure=s=>ctx.measureText(s).width
    const lines=wrapSpeech(text,measure)
    w=Math.ceil(Math.max(72,...lines.map(measure)))+52
    h=lines.length*46+44
    ctx.clearRect(0,0,canvas.width,canvas.height)
    map.repeat.set(w/canvas.width,h/canvas.height)
    map.offset.y=1-map.repeat.y
    ctx.fillStyle='#eaf6ff'
    ctx.beginPath()
    ctx.roundRect(0,0,w,h-14,23)
    ctx.moveTo(w/2-16,h-15)
    ctx.lineTo(w/2,h)
    ctx.lineTo(w/2+16,h-15)
    ctx.fill()
    ctx.fillStyle='#061631'
    ctx.font=font
    ctx.textBaseline='middle'
    ctx.textAlign='center'
    lines.forEach((s,i)=>ctx.fillText(s,w/2,37+i*46))
    map.needsUpdate=true
    expires=performance.now()+Math.min(9000,3900+text.length*46)
  }
  function update(tag,distance){
    const left=(expires-performance.now())/1000
    bubble.visible=tag.visible&&distance<36&&left>0
    if(!bubble.visible)return
    bubble.position.copy(tag.position)
    const unit=tag.scale.y/72
    bubble.scale.set(w*unit,h*unit,1)
    bubble.center.y=-81/h
    material.opacity=T.MathUtils.smoothstep(left,0,.42)*(1-T.MathUtils.smoothstep(distance,24,36))
  }
  function dispose(){
    scene.remove(bubble)
    material.dispose()
    map.dispose()
  }
  return {say,update,dispose}
}

import * as T from 'three'
import {model} from './city-life.js'

// Street-level annex, against the west face of the tower across from the Mint.
// Local +Z faces the alley. A return wall shields the portrait from the door.
const origin=new T.Vector3(-193,0,-180.5)
const stone=0x192846,ink=0x090f22,steel=0x384f75,brass=0xc7924e
const blue=new T.Color(.035,.47,3.4),gold=new T.Color(3.8,1.84,.33)

function key(box,x,y,z,size){
  const rows=[' ###       ','#   #      ','#   #######','#   #  #  #',' ###      #']
  rows.forEach((row,j)=>[...row].forEach((c,i)=>{
    if(c==='#')box(x+(i-5)*size,y+(2-j)*size,z,size*1.01,size*1.01,.018,gold)
  }))
}

export function installSanctuary(scene,solids,createVideo=()=>document.createElement('video')){
  const room=new T.Group()
  room.name='Key sanctuary'
  room.position.copy(origin)
  scene.add(room)
  const material=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  const shell=model((box,disc,add)=>{
    // Solid walls, lintel, roof and altar use the same dimensions for physics.
    function block(x,y,z,w,h,d,color){
      box(x,y,z,w,h,d,color)
      const collider=new T.Mesh(new T.BoxGeometry(w,h,d),material)
      collider.position.set(x,y,z).add(origin)
      collider.updateMatrixWorld()
      collider.bounds=new T.Box3().setFromObject(collider)
      solids.push(collider)
    }
    block(0,.06,0,14,.32,13.5,ink)
    block(0,7.85,0,14,.5,13.5,stone)
    block(0,3.91,-6.5,14,7.38,.5,stone)
    block(-6.75,3.91,0,.5,7.38,12.5,stone)
    // The adjacent tower's facade projects 86 cm into this side of the lot.
    block(6.5,3.91,0,1,7.38,12.5,stone)
    // Door spans x = -6 .. -3.3, with a 3.1 m deep vestibule.
    block(-6.5,3.91,6.5,1,7.38,.5,steel)
    block(1.85,3.91,6.5,10.3,7.38,.5,stone)
    block(-4.65,5.61,6.5,2.7,3.98,.5,steel)
    block(-4,3.91,2.9,5,7.38,.4,stone)
    for(let i=0;i<11;i++){
      const x=-2.9+i*.94
      box(x,3.95,6.8,.14,7.2,.13,steel)
      box(x,5.6,6.89,.05,2.7,.05,i%3?ink:blue)
    }
    for(const s of [-1,1]){
      box(s*7.04,4,0,.1,7.7,13.5,stone)
      for(let i=-6;i<=6;i++)box(s*7.11,4,i,.14,7.6,.16,steel)
      box(s*7.2,7.35,0,.06,.06,13.5,blue)
      box(0,7.35,s*6.95,14.4,.06,.06,blue)
      box(-4.65+s*1.38,1.94,6.81,.12,3.44,.16,ink)
      box(-4.65+s*1.36,1.94,6.91,.023,3.44,.035,brass)
    }
    box(-4.65,3.75,6.86,3.14,.23,.5,ink)
    box(-4.65,3.61,6.85,2.7,.025,.06,blue)
    box(-4.65,4.3,6.77,1.1,.65,.06,ink)
    key(box,-4.65,4.3,6.82,.062)
    // Recessed entrance screen and a trail that turns into the hall.
    for(let i=0;i<16;i++)box(-6.32+i*.3,3.9,3.16,.1,7.18,.12,steel)
    for(let i=0;i<3;i++){
      box(-4.5+i*.36,1.83,3.24,.28,.045,.04,gold)
      add(new T.BoxGeometry(.14,.14,.045).rotateZ(Math.PI/4),-4.34+i*.36,1.83,3.25,brass)
    }
    for(let i=0;i<9;i++)box(-4.55+i*.55,.23,4.5,.32,.012,.048,brass)
    for(let i=-3;i<=3;i++){
      box(i*1.75,7.49,0,.18,.22,12.5,ink)
      box(i*1.75,7.36,0,.037,.04,12.5,blue)
    }
    // Paired colonnades and clusters of votive lights on solid plinths.
    for(const s of [-1,1]){
      for(const z of [-4.8,-1.6,1.6]){
        const x=s*5.45
        block(x,.57,z,1.35,.7,1.35,ink)
        block(x,4.2,z,.78,6.56,.78,steel)
        for(const y of [1,1.23,6.94,7.3]){
          box(x,y,z,1.03,.13,1.03,brass)
          box(x,y+.08,z,1.05,.027,1.05,gold)
        }
        for(const edge of [-1,1]){
          box(x+edge*.31,4.1,z+.4,.038,5.5,.035,blue)
          box(x-s*.4,4.1,z+edge*.31,.035,5.5,.038,blue)
        }
        block(s*4.22,.48,z,.98,.52,1.28,stone)
        for(let i=0;i<5;i++){
          const px=s*(4.1+.22*(i%2)),pz=z-.47+i*.235,h=.2+.11*((i+2)%3)
          disc(px,.74+h/2,pz,.088,h,brass)
          disc(px,.75+h,pz,.083,.04,gold)
          add(new T.OctahedronGeometry(.065).scale(1,2,1),px,.88+h,pz,gold)
        }
      }
      box(s*1.87,.231,-.1,.038,.018,9.1,brass)
      box(s*1.96,.231,-.1,.018,.018,9.1,blue)
      for(let i=0;i<17;i++)box(s*(2.64+i*.2),3.95,-6.16,.065,6.8,.16,i%4?steel:brass)
    }
    block(0,.54,-5.51,6.65,.64,1.48,stone)
    box(0,.71,-4.75,6.52,.043,.04,gold)
    block(0,3.63,-6.01,4.46,5.46,.48,ink)
    for(const [radius,width,tint] of [[3.23,.042,blue],[3.42,.022,gold]])
      add(new T.TorusGeometry(radius,width,6,96),0,3.85,-6.01,tint)
    for(let i=0;i<48;i++){
      const angle=i*Math.PI/24
      add(new T.BoxGeometry(.044,i%4 ? .15:.32,.04).rotateZ(-angle),
        Math.sin(angle)*3.38,3.85+Math.cos(angle)*3.38,-5.96,brass)
    }
    for(const s of [-1,1]){
      for(const [w,z,tint] of [[.2,-5.7,brass],[.046,-5.61,gold]]){
        box(s*2.11,3.63,z,w,5.42,.12,tint)
        box(0,3.63+s*2.61,z,4.17,w,.12,tint)
      }
      for(const top of [-1,1])add(new T.BoxGeometry(.27,.27,.16).rotateZ(Math.PI/4),
        s*2.11,3.63+top*2.61,-5.52,gold)
    }
    key(box,0,3.63,-5.74,.18)
  })
  room.add(new T.Mesh(shell,material))

  // Baked-looking pools of reflected light on the slate, without adding
  // lights to the rest of the city or rendering the room a second time.
  const tiles=new T.Mesh(new T.PlaneGeometry(13,12.5),new T.ShaderMaterial({
    vertexShader:`
      varying vec2 floorPos;
      void main(){
        floorPos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 floorPos;
      void main(){
        vec2 p=floorPos;
        vec2 edge=abs(fract(p/1.6)-.5);
        float seams=smoothstep(.485,.499,max(edge.x,edge.y));
        float aisle=1.-smoothstep(1.84,1.88,abs(p.x));
        vec3 tile=mix(vec3(.018,.031,.074),vec3(.019,.05,.16),aisle);
        float taper=1.-smoothstep(3.4,6.5,p.y);
        vec2 pool=vec2(abs(p.x)-4.2,mod(p.y,3.2)-1.6);
        vec2 altar=vec2(p.x*.43,(p.y+5.)*.26);
        tile+=vec3(.49,.19,.03)*exp(-dot(pool,pool)*1.9)*taper;
        tile+=vec3(.048,.16,.38)*exp(-dot(altar,altar));
        tile+=vec3(.02,.13,.52)*exp(-abs(abs(p.x)-1.96)*4.)*taper;
        gl_FragColor=vec4(tile*(1.-.62*seams),1.);
      }`
  }))
  tiles.rotation.x=-Math.PI/2
  tiles.position.y=.224
  room.add(tiles)

  let video,painting,active=false
  function load(){
    video=createVideo()
    video.muted=true
    video.playsInline=true
    video.loop=true
    const texture=new T.VideoTexture(video)
    texture.colorSpace=T.SRGBColorSpace
    painting=new T.Mesh(new T.PlaneGeometry(4,5),new T.MeshBasicMaterial({map:texture,toneMapped:false}))
    painting.name='Mint portrait'
    painting.position.set(0,3.63,-5.7)
    painting.visible=false
    room.add(painting)
    video.onplaying=()=>{painting.visible=active}
    video.onerror=()=>{painting.visible=false}
    video.src='./assets/mint-key.mp4'
  }
  function pause(){
    if(!active)return
    active=false
    video.pause()
  }
  function update(pos){
    const x=pos.x-origin.x,z=pos.z-origin.z
    if(x< -6.5||x>6||Math.abs(z)>6.25||pos.y>7.6||pos.y<0){
      pause()
      if(painting)painting.visible=false
      return
    }
    if(active)return
    if(!video)load()
    active=true
    video.play().catch(()=>{}) // The gold key remains if autoplay is blocked.
  }
  return {update,pause}
}

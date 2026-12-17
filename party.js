import * as T from 'three'
import {model} from './city-life.js'

// Turn off and redeploy both builds after the campaign. Earned outfits stay.
export const partyEnabled=true
export const referralURL='https://app.real.xyz/rewards'
export const beat=60/128
export function stageMix(eye,yaw){
  const dx=X-eye.x,dz=Z+9-eye.z
  const distance=Math.hypot(dx,eye.y-2,dz)
  return {distance,level:1-T.MathUtils.smoothstep(distance,15,55),
    pan:(dx*Math.cos(yaw)-dz*Math.sin(yaw))/Math.max(16,distance)}
}
const X=6,Z=-213
const ink=0x080e22,steel=0x293858,blue=new T.Color(.025,.3,3.5)
const ice=new T.Color(.38,1.6,2.8),violet=new T.Color(.78,.14,2.3)
const accents=[blue,ice,violet]
const tx=-9,tz=-7

export function onFloor(p){
  return Math.abs(p.x-X)<=8&&Math.abs(p.z-Z+.5)<=7&&p.y<.65
}
export function atTerminal(p){
  return Math.hypot(p.x-X-tx,p.z-Z-tz)<3&&p.y<2.5
}

// Both the driving server and the local collision mesh use these dimensions.
function structures(block){
  block(0,.65,10,21,1.3,6,ink)
  block(0,6.65,12.6,17,10.7,.6,ink)
  block(0,1.91,8.2,5,1.22,1.15,steel)
  block(tx,1.35,tz,2.4,2.7,.65,ink)
  for(const s of [-1,1]){
    block(9.5*s,7,11,1.8,12,1.6,steel)
    block(7.3*s,3.55,8.6,2.2,4.5,1.9,ink)
    block(6*s,3,-10,.65,6,.65,steel)
    block(12*s,4,0,.24,8,.24,steel)
  }
  block(0,5.6,-10,12,1,.65,ink)
}

export function partyColliders(solids){
  if(!partyEnabled)return
  const material=new T.MeshBasicMaterial({side:T.DoubleSide})
  structures((x,y,z,w,h,d)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material)
    mesh.position.set(X+x,y,Z+z)
    mesh.updateMatrixWorld()
    mesh.bounds=new T.Box3().setFromObject(mesh)
    solids.push(mesh)
  })
}

function stage(box,disc){
  structures(box)
  for(const s of [-1,1]){
    for(const dx of [-.8,.8])box(s*9.5+dx,7,10.15,.09,12,.08,blue)
    for(let j=0;j<13;j++)box(s*9.5,1.6+.9*j,10.16,1.5,.13,.09,j%3?blue:ice)
    for(let j=0;j<3;j++){
      const y=2.1+j*1.4
      disc(7.3*s,y,7.6,.64,.18,steel,true)
      disc(7.3*s,y,7.49,.51,.08,0x010518,true)
      disc(7.3*s,y,7.43,.2,.06,blue,true)
    }
    box(6*s,2.65,-10.35,.15,5.3,.06,blue)
    box(6*s,2.65,-9.65,.15,5.3,.06,blue)
    box(s*8.3,.055,-.5,.07,.07,14,blue)
    box(s*12,7.85,0,2.4,.12,.16,ice)
    for(let i=0;i<5;i++)box(s*(3.7+i*.47),1.7,7.5,.26,.8,.55,steel)
    // Edge markers frame the path from the street to the deck.
    for(let i=0;i<6;i++)box(s*5.45,.042,-11.2+i*.84,.48,.06,.14,ice,s*.51)
    disc(s*1.48,2.55,8.2,.45,.09,blue)
    disc(s*1.48,2.61,8.2,.38,.05,ink)
    box(tx+s*1.17,1.35,tz-.34,.04,2.68,.05,ice)
  }
  for(const h of [.22,1.24])box(0,h,6.98,21,.07,.05,blue)
  box(0,12,12.27,17,.08,.06,ice)
  box(0,5.1,-10.35,12,.055,.06,ice)
  box(0,2.5,7.6,5,.06,.08,ice)
  for(let i=-4;i<=4;i++)box(i*.18,2.58,8.2,.08,.12,.28,i%2?ice:violet)
}

// Typeset the artwork once. The meter and lasers animate independently.
function artwork(group){
  const logo=new T.TextureLoader().load('./assets/real.png')
  logo.colorSpace=T.SRGBColorSpace
  function face(x,y,z,w,h,map,angle=Math.PI,glow=1){
    const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
    material.color.multiplyScalar(glow)
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),material)
    plane.position.set(x,y,z)
    plane.rotation.y=angle
    group.add(plane)
    return plane
  }
  function print(w,h,draw){
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#030921'
    ctx.fillRect(0,0,w,h)
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    draw(ctx,(str,y,size,color='#ffffff')=>{
      ctx.font='900 '+size+'px Arial, sans-serif'
      ctx.fillStyle=color
      ctx.fillText(str,w/2,y,w*.93)
    })
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    return map
  }
  const poster=print(1536,864,(ctx,line)=>{
    const gradient=ctx.createLinearGradient(0,0,1536,864)
    gradient.addColorStop(0,'#306aff')
    gradient.addColorStop(.5,'#061749')
    gradient.addColorStop(1,'#9144ff')
    ctx.strokeStyle=gradient
    for(let i=0;i<45;i++){
      ctx.lineWidth=3+i*.14
      ctx.beginPath()
      ctx.ellipse(768,432,445+i*15,208+i*10,-.29,0,2*Math.PI)
      ctx.stroke()
    }
    ctx.fillStyle='#050f39b8';ctx.fillRect(0,170,1536,482)
    line('R E A L    /    C I T Y      +      L I V E',118,42,'#89eeff')
    line('REFERRAL',296,210)
    line('BETA',490,212,'#80daff')
    line('L A U N C H    P A R T Y',686,77)
  })
  face(0,6.98,12.22,16.8,9.45,poster)
  face(0,1.93,7.59,3.1,.79,logo,Math.PI,1.6)
  const arch=print(1400,112,(_,line)=>line('R E A L    /    REFERRAL BETA    +    LAUNCH PARTY',57,55,'#abebff'))
  face(0,5.62,-10.34,11.9,.95,arch)
  const kiosk=print(600,600,(ctx,line)=>{
    ctx.fillStyle='#184cff';ctx.fillRect(0,0,600,120)
    line('REAL    /    BETA',61,52)
    line('BRING YOUR',239,78)
    line('CREW',349,136,'#70ddff')
    line('E    /    REFERRALS   ↗',507,45)
  })
  face(tx,1.45,tz-.34,2.28,2.28,kiosk)
  face(tx,1.45,tz+.34,2.28,2.28,kiosk,0)
  const flag=print(256,768,ctx=>{
    ctx.fillStyle='#184cff';ctx.fillRect(0,0,256,768)
    ctx.translate(128,384);ctx.rotate(-Math.PI/2);ctx.translate(-128,0)
    ctx.font='900 86px Arial';ctx.fillStyle='white';ctx.fillText('REAL   /   BETA',128,0,715)
  })
  for(const s of [-1,1]){
    face(s*12,4.6,-.16,2.12,6.36,flag,Math.PI+s*.35)
    face(s*12,4.6,.16,2.12,6.36,flag,s*.35)
  }
  // The wall across the plaza carries the same campaign artwork.
  face(50.9,8,-.5,16,9,poster,-Math.PI/2)
  const beacon=face(0,53,11,11.8,3,logo,Math.PI,1.3)
  beacon.material.opacity=.83
  const label=face(0,50.7,11,14,1.12,arch)
  label.material.opacity=.9
  const ring=new T.Mesh(new T.RingGeometry(7.9,8,72),new T.MeshBasicMaterial({color:ice,side:T.DoubleSide}))
  ring.rotation.x=Math.PI/2
  ring.position.set(0,49.4,11)
  group.add(ring)
  return {beacon,label}
}

function batch(group,geometry,count,material=new T.MeshBasicMaterial({vertexColors:!!geometry.attributes.color})){
  const mesh=new T.InstancedMesh(geometry,material,count)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.frustumCulled=false
  group.add(mesh)
  return mesh
}
const pose=new T.Object3D()
function place(mesh,i,x,y,z,rx=0,ry=0,rz=0,w=1,h=1,d=1){
  pose.position.set(x,y,z)
  pose.rotation.set(rx,ry,rz,'YXZ')
  pose.scale.set(w,h,d)
  pose.updateMatrix()
  mesh.setMatrixAt(i,pose.matrix)
}

function performers(group){
  // Leave the middle open for players. The DJ faces the audience.
  const people=[[0,9.04],[-5,4],[-3.6,3.6],[2.8,4.2],[4.3,4.55],[6,2.9],
    [-6.7,1.5],[-3,1],[3,.45],[4.6,-1.4],[-5,-1.8],[-3.2,-3.5],[6,-4.2],[1.7,-4.7],[-6.3,-5]]
  const n=people.length
  const shadows=batch(group,new T.CircleGeometry(.38,12),n,new T.MeshBasicMaterial({
    transparent:true,opacity:.53,color:0x03071b,depthWrite:false
  }))
  people.forEach(([x,z],i)=>place(shadows,i,x,i ? .052 : 1.31,z,-Math.PI/2))
  const body=batch(group,model((box,disc)=>{
    box(0,1.14,0,.48,.65,.35,0xf0f4ff)
    box(0,.87,0,.5,.07,.38,ice)
    box(0,1.38,0,.55,.16,.4,steel)
    disc(0,1.65,0,.188,.36,ink)
    box(0,1.68,.151,.32,.065,.08,ice)
    box(0,1.28,-.182,.26,.05,.02,ice)
    for(const s of [-1,1])disc(s*.199,1.65,0,.082,.085,violet,true)
  }),n)
  const arm=batch(group,model(box=>{
    box(0,-.27,0,.153,.56,.15,steel)
    box(0,-.46,0,.16,.065,.16,ice)
    box(0,-.59,0,.135,.17,.14,0xb2bfff)
  }),2*n)
  const leg=batch(group,model(box=>{
    box(0,-.38,0,.177,.76,.21,0x15213f)
    box(0,-.76,.035,.195,.13,.29,0x789bdd)
  }),2*n)
  people.forEach((_,i)=>body.setColorAt(i,new T.Color([0xffffff,0x5f81ff,0xad77ff,0x52d8fb,0xd1e5ff][i%5])))
  return b=>{
    people.forEach(([x,z],i)=>{
      const a=b*Math.PI+i*4.37,step=Math.sin(a),bounce=.085*Math.cos(2*a)
      const y=(i?0:1.3)+.025+bounce*.5
      const yaw=i?Math.atan2(-x,9-z)+.21*Math.sin(a*.5):Math.PI
      const c=Math.cos(yaw),s=Math.sin(yaw)
      const sway=.083*step
      place(body,i,x+c*sway,y,z-s*sway,.07,yaw,-sway*.64)
      for(let k=0;k<2;k++){
        const side=k?1:-1,j=i*2+k
        const lift=i?(i%3===0?2.7:1.28+.92*Math.sin(a+side*1.2)):k?1.1:1.86+1.1*step
        const offset=sway+.29*side
        place(arm,j,x+c*offset,y+1.37,z-s*offset,-lift,yaw,side*(.41+.26*step))
        place(leg,j,x+c*(.123*side+sway),y+.79,z-s*(.123*side+sway),side*step*.17,yaw,side*.13-sway)
      }
    })
    body.instanceMatrix.needsUpdate=arm.instanceMatrix.needsUpdate=leg.instanceMatrix.needsUpdate=true
  }
}

function lighting(group){
  const tiles=batch(group,new T.BoxGeometry(1.91,.04,1.91),56)
  const meters=batch(group,new T.BoxGeometry(.25,1,.08),45)
  const pools=batch(group,new T.PlaneGeometry(8,8),4,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;varying vec3 tint;
      void main(){v=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;varying vec3 tint;
      void main(){float glow=1.-smoothstep(.0,.5,length(v-.5));gl_FragColor=vec4(tint,.23*glow*glow);}`
  }))
  for(let i=0;i<4;i++)pools.setColorAt(i,i%2?blue:violet)
  const spots=batch(group,new T.CylinderGeometry(2.75,.075,42,16,1,true),6,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;varying vec3 tint;
      void main(){v=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;varying vec3 tint;
      void main(){gl_FragColor=vec4(tint,.26*pow(1.-v.y,1.7));}`
  }))
  for(let i=0;i<6;i++)spots.setColorAt(i,accents[i%3])
  for(let i=0;i<45;i++)meters.setColorAt(i,accents[Math.floor(i/5)%3])
  const color=new T.Color()
  const sparks=batch(group,new T.BoxGeometry(.055,.125,.012),164)
  for(let i=0;i<sparks.count;i++)sparks.setColorAt(i,accents[i%3])
  const footfalls=new Float32Array(56).fill(-100)
  for(let i=0;i<56;i++)place(tiles,i,i%8*2-7,.025,Math.floor(i/8)*2-6.5)
  return (b,players,local,reduced,near)=>{
    const pulse=reduced ? .4 : Math.exp(-(b%1)*4)
    const motion=reduced?0:b
    for(let i=0;i<45;i++){
      const h=.12+(.38+.25*pulse)*(1+Math.sin(i*2.54+motion*2.2))*.66
      place(meters,i,(i-22)*.34,2.28+h/2,12.06,0,0,0,1,h)
    }
    meters.instanceMatrix.needsUpdate=true
    for(let i=0;i<6;i++){
      const side=i<3?-1:1
      const a=side*(.18+(i%3)*.21+.24*Math.sin(i+motion*.25)),r=-.32+.22*Math.cos(i+motion*.13)
      place(spots,i,side*9.5-21*Math.sin(a),13+21*Math.cos(a)*Math.cos(r),11+21*Math.cos(a)*Math.sin(r),r,0,a)
    }
    spots.instanceMatrix.needsUpdate=true
    for(let i=0;i<4;i++){
      const a=motion*.36+i*Math.PI*.5
      place(pools,i,6*Math.sin(a),.06,4*Math.cos(a)-.5,-Math.PI/2)
    }
    pools.instanceMatrix.needsUpdate=true
    sparks.visible=near&&!reduced&&b%32<10
    if(sparks.visible){
      for(let i=0;i<sparks.count;i++){
        const t=(b%32)*beat-i%7*.036
        const y=t<0?-2:1.4+t*(12+i%9)-4.9*t*t
        place(sparks,i,(i%2?1:-1)*(7-t*(1+i%11*.22)),y,6-t*(.54+i%13*.29),t*6+i,i,t*5)
      }
      sparks.instanceMatrix.needsUpdate=true
    }
    function light(p){
      if(!onFloor(p))return
      const col=Math.min(7,Math.floor((p.x-X+8)/2)),row=Math.min(6,Math.floor((p.z-Z+7.5)/2))
      footfalls[col+8*row]=b
    }
    light(local)
    for(const p of players)if(p.car<0)light(p)
    for(let i=0;i<56;i++){
      const wave=Math.sin((i%8+Math.floor(i/8))*1.15-motion*1.57)
      const hit=Math.max(0,1-(b-footfalls[i])/1.3)
      color.copy(blue).lerp(violet,.44+.4*wave).multiplyScalar(.06+.15*pulse+.07*wave)
      color.lerp(ice,hit*.84)
      tiles.setColorAt(i,color)
    }
    tiles.instanceColor.needsUpdate=true
  }
}

export function installParty(scene){
  const group=new T.Group()
  group.position.set(X,0,Z)
  group.name='REAL / Referral Beta Launch Party'
  scene.add(group)
  group.add(new T.Mesh(model(stage),new T.MeshBasicMaterial({vertexColors:true})))
  const {beacon,label}=artwork(group),dance=performers(group),lights=lighting(group)
  let distantTick=-1
  return (time,eye,players,local,reduced)=>{
    const distance=eye.distanceTo(group.position)
    group.visible=distance<245
    if(!group.visible)return
    const b=time/beat
    beacon.position.y=53+(reduced?0:.32*Math.sin(b*.44))
    label.position.y=beacon.position.y-2.3
    label.rotation.y=beacon.rotation.y=Math.atan2(eye.x-X,eye.z-Z-11)
    const close=distance<110
    // Keep the billboard facing the camera. Distant animation can run at 12 Hz.
    if(!close&&distantTick===Math.floor(time*12))return
    distantTick=Math.floor(time*12)
    dance(b)
    lights(b,players,local,reduced,close)
  }
}

import * as T from 'three'
import {model} from './city-life.js'

// Coordinates are clear, flat patches on the original GLB, including the vents.
export const districts=[
  {id:'perps',name:'Perps',label:'LONG / SHORT',place:'Funding Clock',legacy:'Market Terrace',x:30,z:-185,accent:0x70e5ff,build:fundingClock},
  {id:'crypto',name:'Crypto',label:'BTC',place:'Bitcoin Mint',legacy:'Twin Reactors',x:-205,z:-205,accent:0xffae58,build:mint},
  {id:'liquidity',name:'Liquidity',label:'BIDS / ASKS',place:'Bid Ask Alley',legacy:'Echo Walk',x:185,z:-10,accent:0xf986ff,build:orderBook},
  {id:'rwa',name:'RWA',label:'REAL ESTATE',place:'Token Towers',legacy:'Moon Garden',x:-130,z:130,accent:0x68ffd2,build:realEstate},
  {id:'oracles',name:'Oracles',label:'PRICE FEEDS',place:'Index Beacon',legacy:'Orbital Observatory',x:95,z:80,accent:0xc0adff,build:indexBeacon}
]
const navy=0x122343, metal=0x486790, blue=new T.Color(.06,.49,3.8), white=new T.Color(1.4,2,3)
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function closest(pos,sites){
  return sites.reduce((best,site)=>!best||distance(site,pos)<distance(best,pos)?site:best,null)
}

function fundingClock({box,block,add,animate,glow}){
  // A stylised funding cycle over the price chart, with opposing hands.
  add(new T.TorusGeometry(2.38,.09,8,72),0,9.6,0,blue)
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12
    add(new T.BoxGeometry(.085,i%3 ? .2 : .45,.1).rotateZ(-a),
      2.1*Math.sin(a),9.6+2.1*Math.cos(a),0,i%3?glow:white)
  }
  animate(model((box,disc,add)=>{
    box(0,.9,0,.12,1.9,.14,white)
    box(0,-.59,0,.16,1.18,.14,glow)
    add(new T.SphereGeometry(.21,12,8),0,0,0,blue)
  }),(mesh,t)=>{mesh.position.y=9.6;mesh.rotation.z=-t*.42})
  // An open-sided holographic candlestick display faces the starting roof.
  for(const s of [-1,1]){
    block(0,.24,s*3.8,9,.48,.7,metal)
    box(0,.49,s*3.8,8,.04,.12,blue)
    for(let i=0;i<5;i++)box(0,1+i*1.5,s*3.8,8,.022,.022,metal)
  }
  for(let i=0;i<19;i++){
    const x=(9-i)*.43,y=2+i*.2+Math.sin(i*.85)*.9
    const h=.55+.6*Math.sin(i*2.8)**2
    const color=i%4===2?white:i%3?blue:glow
    for(const s of [-1,1]){
      box(x,y,s*3.8,.24,h,.16,color)
      box(x,y,s*3.8,.046,h+1,.045,color)
    }
  }
  animate(model(box=>{
    for(const s of [-1,1])box(0,0,s*3.8,8,.05,.06,glow)
  }),(mesh,t)=>mesh.position.y=4+Math.sin(.85*t)*2.8)
}

// Portrait terminal on the far side of the western coin stack.
const terminal={x:-3.25,y:1.68,z:1.72}
function mint({box,block,disc,animate,glow}){
  for(const x of [-3.25,3.25]){
    block(x,.65,0,3,1.3,3,navy)
    for(let i=0;i<8;i++){
      disc(x,1.4+i*.29,0,1.43,.26,i%2?metal:navy)
      disc(x,1.53+i*.29,0,1.44,.045,i%3?blue:glow)
    }
    // Solid core for landing on either stack.
    block(x,2.46,0,2,2.32,2,metal)
    box(x,.7,0,3.05,.12,3.05,glow)
  }
  const {x,y,z}=terminal
  block(x,y,z-.18,2.06,2.5,.36,navy)
  for(const side of [-1,1]){
    box(x+side*.95,y,z+.01,.035,2.32,.02,blue)
    box(x,y+side*1.16,z+.01,1.94,.035,.02,blue)
  }
  const key=[
    ' ###       ',
    '#   #      ',
    '#   #######',
    '#   #  #  #',
    ' ###      #'
  ]
  key.forEach((row,j)=>[...row].forEach((pixel,i)=>{
    if(pixel==='#')box(x+(i-5)*.095,y+(2-j)*.095,z+.01,.096,.096,.02,glow)
  }))
  animate(model((box,disc,add)=>{
    add(new T.CylinderGeometry(2.55,2.55,.38,64).rotateX(Math.PI/2),0,0,0,navy)
    for(const face of [-1,1]){
      const z=face*.23
      add(new T.TorusGeometry(2.39,.095,8,64),0,0,z,glow)
      add(new T.TorusGeometry(2.12,.025,6,64),0,0,z,blue)
      // Twin stems and two rounded bowls, readable from either face.
      for(const x of [-.29,.25])box(x*face,0,z,.14,3.35,.09,glow)
      box(-.64*face,0,z,.27,2.55,.13,white)
      for(const y of [-1.23,0,1.23])box(-.34*face,y,z,1.44,.26,.13,white)
      for(const y of [-.615,.615])
        add(new T.TorusGeometry(.615,.15,8,28,Math.PI).rotateZ(-Math.PI/2),
          .38*face,y,z,white,face===1?0:Math.PI)
    }
  }),(mesh,t)=>{
    mesh.position.y=6.6+.32*Math.sin(t)
    mesh.rotation.set(0,.58*t,-.19,'YXZ')
  })
}

function orderBook({box,block,animate,glow}){
  for(let i=-3;i<=3;i++){
    const z=i*1.55, h=4.4+Math.abs(i)*.84
    for(const s of [-1,1]){
      // Two walls of order depth. Bid and ask bars grow away from the spread.
      const side=s<0?new T.Color(.1,2.3,2):glow
      for(let j=0;j<6;j++){
        const width=.42+(s*i+3)*.11+.18*Math.sin(i*3+j)
        box(s*(2.8-width/2),.7+j*.52,z,width,.23,.32,side)
      }
      block(s*3,h/2,z,.34,h,.45,navy)
      box(s*2.82,h/2,z,.045,h,.27,blue)
      for(const face of [-1,1])box(s*3,h/2,z+face*.23,.075,h,.02,i%3?blue:glow)
    }
    block(0,h,z,6.34,.36,.45,metal)
    box(0,h-.19,z,5.7,.04,.28,blue)
    for(const face of [-1,1])box(0,h,z+face*.23,6.1,.08,.02,i%3?blue:glow)
  }
  animate(model(box=>{
    box(0,.185,0,5.6,.045,.2,white)
    for(const s of [-1,1])box(s*2.76,1.53,0,.06,3,.16,glow)
  }),(mesh,t)=>mesh.position.z=5*Math.sin(t*1.35))
}

function realEstate({box,block,add,animate,glow}){
  // A scale property model. Lit floor plates divide each tower into units.
  for(const s of [-1,1]){
    const x=s*3.28
    block(x,.36,0,2.55,.72,9,metal)
    for(const z of [-3,0,3]){
      const floors=z===0?10+s*2:6+z*s
      const h=floors*.49
      block(x,.72+h/2,z,1.78,h,1.86,navy)
      for(let k=0;k<floors;k++){
        const y=.94+k*.49
        box(x,y+.235,z,1.87,.055,1.95,metal)
        for(const face of [-1,1])for(let j=-1;j<=1;j++){
          const tint=(k*3+j+z+face)%5===0?glow:0x315aa2
          box(x+j*.54,y,z+face*.94,.42,.25,.04,tint)
          box(x+face*.9,y,z+j*.54,.04,.25,.42,tint)
        }
      }
      box(x,h+.77,z,1.9,.08,1.98,blue)
      add(new T.OctahedronGeometry(.23),x,h+1.29,z,glow)
    }
  }
  for(const s of [-1,1]){
    animate(model(box=>{
      for(const edge of [-1,1]){
        box(edge*.96,0,0,.07,.09,1.98,glow)
        box(0,0,edge*.96,1.98,.09,.07,glow)
      }
    }),(mesh,t)=>{
      mesh.position.set(s*3.28,.94+(9+s*2)*.49*(.5+.5*Math.sin(t*.88+s)),0)
    })
  }
}

function indexBeacon({box,block,add,animate,glow}){
  for(const s of [-1,1]){
    block(s*4.6,2.8,0,.6,5.6,.8,metal)
    block(s*4.6,.4,0,1.4,.8,1.6,navy)
    for(let i=0;i<8;i++)box(s*4.6,1.24+i*.56,0,.65,.085,.85,i===7?white:blue)
    box(s*4.6,5.61,0,.5,.04,.65,glow)
  }
  // Three independent feeds converge on a single index.
  add(new T.IcosahedronGeometry(.87,1),0,6.7,0,blue)
  for(let i=0;i<3;i++){
    const radius=2.2+i*.94
    animate(model((box,disc,add)=>{
      add(new T.TorusGeometry(radius,.065,8,80),0,0,0,[glow,blue,white][i])
      const feed=[glow,blue,white][i]
      add(new T.SphereGeometry(.35,12,8),radius,0,0,feed)
      for(let j=1;j<8;j++)box(radius*j/8,0,0,.14,.08,.08,feed)
    }),(mesh,t)=>{
      mesh.position.y=6.7
      mesh.rotation.set(.52+i*.7,t*(.2+i*.08),t*.55+i)
    })
  }
}

// Bake the static details into one draw per roof. Only solid structural
// parts enter the player's collision list, leaving holograms traversable.
export function installDistricts(scene,solids,roofAt){
  const material=new T.MeshBasicMaterial({vertexColors:true})
  const updates=[]
  const sites=districts.map(site=>{
    const {x,z,accent}=site,y=roofAt(x,z)
    const group=new T.Group()
    group.name=site.place
    group.position.set(x,y,z)
    scene.add(group)
    const glow=new T.Color(accent).multiplyScalar(2.4)
    function animate(geometry,move){
      const mesh=new T.Mesh(geometry,material)
      group.add(mesh)
      updates.push(t=>move(mesh,t))
    }
    const geometry=model((box,disc,add)=>{
      function block(dx,dy,dz,w,h,d,color){
        box(dx,dy,dz,w,h,d,color)
        const solid=new T.Mesh(new T.BoxGeometry(w,h,d),material)
        solid.position.set(x+dx,y+dy,z+dz)
        solid.updateMatrixWorld()
        solid.bounds=new T.Box3().setFromObject(solid)
        solids.push(solid)
      }
      // Matching landing pads tie the different landmarks together.
      block(0,.07,0,10,.14,10,navy)
      for(const s of [-1,1]){
        box(s*4.87,.155,0,.09,.025,9.8,blue)
        box(0,.155,s*4.87,9.6,.025,.09,blue)
        for(let i=-4;i<=4;i++)box(s*1.4,.154,i,.19,.022,.42,metal)
      }
      add(new T.RingGeometry(.86,.95,48).rotateX(-Math.PI/2),0,.16,0,glow)
      site.build({box,block,disc,add,animate,glow})
    })
    group.add(new T.Mesh(geometry,material))
    return {...site,y:y+.14}
  })
  let time=0
  function update(dt){
    time+=dt
    for(const move of updates)move(time)
  }
  update(0)
  return {sites,update}
}

// Mount signs on both faces of the existing streetlight poles. Each district
// shares one canvas texture and one instanced mesh for its entire street grid.
export function installSigns(scene,solids,sites){
  const poles=solids.filter(m=>m.name.startsWith('LightsDoubleSided')).map(m=>{
    const center=m.bounds.getCenter(new T.Vector3())
    const size=m.bounds.getSize(new T.Vector3())
    return {center,side:size.z>size.x,site:closest(center,sites)}
  })
  const dummy=new T.Object3D()
  sites.forEach((site,index)=>{
    const local=poles.filter(p=>p.site===site)
    if(!local.length)return
    const canvas=document.createElement('canvas')
    canvas.width=256
    canvas.height=384
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#081737'
    ctx.fillRect(0,0,256,384)
    ctx.fillStyle='#184ada'
    ctx.fillRect(0,0,256,221)
    ctx.fillStyle='#ffffff'
    ctx.font='bold 26px Arial'
    ctx.fillText('REAL  /  CITY',16,40)
    ctx.font='bold 128px Arial'
    ctx.fillText('0'+(index+1),12,155)
    ctx.font='bold 25px monospace'
    ctx.fillText(site.label,16,201,222)
    ctx.fillStyle='#'+site.accent.toString(16)
    ctx.fillRect(0,221,256,10)
    ctx.font='bold 39px Arial'
    ctx.fillText(site.name.toUpperCase(),14,286,228)
    ctx.fillStyle='#c7e1ff'
    ctx.font='bold 20px monospace'
    ctx.fillText(site.place.toUpperCase(),14,328,228)
    ctx.fillText('↑  '+Math.round(site.y)+' M',14,360)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    const signs=new T.InstancedMesh(new T.PlaneGeometry(1.44,2.16),
      new T.MeshBasicMaterial({map}),local.length*2)
    signs.name=site.name+' street signs'
    local.forEach(({center,side},i)=>{
      for(const face of [-1,1]){
        dummy.position.set(center.x+(side ? .15*face : 0),4.25,center.z+(side?0:.15*face))
        dummy.rotation.y=side?face*Math.PI/2:face===1?0:Math.PI
        dummy.updateMatrix()
        signs.setMatrixAt(2*i+(face===1?1:0),dummy.matrix)
      }
    })
    scene.add(signs)
  })
}

const saveKey='real-city.visits.v1'
export function exploration(sites,panel,onDiscover){
  const visited=new Set()
  try{
    const saved=JSON.parse(localStorage.getItem(saveKey))
    if(Array.isArray(saved))for(const site of sites){
      if(saved.includes(site.id)||saved.includes(site.legacy))visited.add(site.id)
    }
  }catch{} // Private browsing can disable storage.
  let district,remaining=0,notice='',guide=false,goal
  function choose(pos){
    goal=closest(pos,sites.filter(site=>!visited.has(site.id)))
  }
  function toggle(pos){
    guide=!guide
    if(guide)choose(pos)
    remaining=0
  }
  function update(dt,pos,yaw){
    remaining-=dt
    const nearest=closest(pos,sites)
    // A small buffer keeps the title from flickering at a district boundary.
    if(!district||distance(nearest,pos)+6<distance(district,pos)){
      district=nearest
      if(!guide){
        notice=district.name+'  /  '+visited.size+' OF '+sites.length+' FOUND   ·   F  GUIDE'
        remaining=3.5
      }
    }
    if(distance(pos,nearest)<5&&Math.abs(pos.y-nearest.y)<2&&!visited.has(nearest.id)){
      visited.add(nearest.id)
      try{localStorage.setItem(saveKey,JSON.stringify([...visited]))}catch{}
      notice=nearest.place+'  /  DISCOVERED   ·   '+visited.size+' OF '+sites.length
      remaining=onDiscover?0:4
      if(guide)choose(pos)
      onDiscover?.(nearest,visited.size,sites.length)
    }
    let text=remaining>0?notice:''
    if(guide&&remaining<=0){
      if(!goal)text='ALL ROOFTOPS DISCOVERED   ·   F  HIDE'
      else{
        const dx=goal.x-pos.x,dz=goal.z-pos.z
        const angle=Math.atan2(dx,-dz)+yaw
        const arrow='↑↗→↘↓↙←↖'[T.MathUtils.euclideanModulo(Math.round(angle*4/Math.PI),8)]
        const height=Math.round(goal.y-pos.y)
        text=goal.place+'   '+arrow+' '+Math.round(distance(goal,pos))+' M   ·   '+(height>0?'+':'')+height+' M ALT'
      }
    }
    if(panel.textContent!==text)panel.textContent=text
  }
  return {update,toggle,visited}
}

// Keep the key visible until the browser has a decoded frame. The clip
// only loads when someone comes around the back of the Mint.
export function installMintScreen(scene,sites,createVideo=()=>document.createElement('video')){
  const mint=sites.find(site=>site.id==='crypto')
  const group=scene.getObjectByName(mint.place)
  const {x,y,z}=terminal
  const center=group.position.clone().add(new T.Vector3(x,y,z+.035))
  let video,screen,active=false
  function load(){
    video=createVideo()
    video.muted=true
    video.playsInline=true
    video.loop=true
    const texture=new T.VideoTexture(video)
    texture.colorSpace=T.SRGBColorSpace
    screen=new T.Mesh(new T.PlaneGeometry(1.76,2.2),new T.MeshBasicMaterial({map:texture,toneMapped:false}))
    screen.position.set(x,y,z+.035)
    screen.visible=false
    group.add(screen)
    video.onplaying=()=>{screen.visible=active}
    video.onerror=()=>{screen.visible=false}
    video.src='./assets/mint-key.mp4'
  }
  function pause(){
    if(!active)return
    active=false
    video.pause()
  }
  function update(pos){
    if(pos.z<center.z || pos.distanceToSquared(center)>(active?144:100)){
      pause()
      if(screen)screen.visible=false
      return
    }
    if(active)return
    if(!video)load()
    active=true
    video.play().catch(()=>{}) // Autoplay blocked: keep the key.
  }
  return {update,pause}
}

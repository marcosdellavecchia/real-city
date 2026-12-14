import * as T from 'three'
import {length,width} from './collisions.js'

// Short pavement runs between buildings, away from the moving traffic.
const plazas=[
  [-22,-62,21],[176,-62,26],[-131,2,18],[-208,2,14],[260,2,11],
  [73,34,29],[84,45,21],[-29,54,18],[-247,59,16],[-137,169,48],
  [-180,194,12],[-209,-190,15],[-104,80,13],[192,169,19]
]
const coats=[0x81b5ff,0xf5b369,0xa9cecf,0xddd8ff,0xa688df,0x4998dc,0x50cdbc]
const skin=[0xeebd9b,0x9f6146,0xcf9273,0x814e40,0xffd8ae]
const trim=new T.Color(.21,2.3,4.3),ink=0x111f36

export function commuters(roads,sites){
  const people=[]
  function add(x,z,range,phase,speed,pose='walk',y=0){
    const i=people.length
    people.push({x,z,y,range,phase,speed,pose,style:i%3,size:.91+.16*(i*17%13)/12})
  }
  for(const {west,east,z} of roads){
    const step=(east-west)/4
    for(let i=0;i<4;i++){
      const x=west+(i+.5)*step
      add(x,z+8.62,step*.41,i*1.77,1.24+i*.09)
      add(x,z-8.62,step*.39,i*1.83+2,1.41-i*.07)
    }
  }
  for(const [i,[x,z,r]] of plazas.entries()){
    // A pair sharing a pace, and a small conversation just off their path.
    for(const side of [-1,1])add(x,z+side*.41,r,i*2.1,1.28+i%4*.09)
    add(x-1,z+2,0,.36,0,'chat')
    add(x+.5,z+2.2,0,Math.PI,0,i%2?'phone':'chat')
  }
  // Small groups waiting for pickups on the Liquidity and Perps curbs.
  for(const [x,z] of [[155,-66],[170,-66],[231,-36.25],[28,-248.1],[43,-248.1]]){
    add(x,z,0,.1,0,'phone')
    add(x+1.35,z,0,Math.PI,0,'chat')
  }
  for(const {x,y,z,id} of sites){
    const edge=id==='rwa'?1.25:id==='liquidity'?4:3.8
    const side=id==='crypto'?1:-1
    add(x+side*edge,z+(id==='crypto'?4:1.3),0,-1.6,0,'watch',y)
    add(x+side*edge,z+2.6,0,-1.25,0,'phone',y)
  }
  return people
}

export function crowdMeshes(model,batch,people){
  const n=people.length
  const bodies=[0,1,2].map(style=>batch('Commuters '+style,model((box,disc,add)=>{
    box(0,1.14,0,.33,.66,.45,0xdfedff)
    box(.015,1.52,0,.21,.14,.21,ink)
    if(style===0){
      box(-.205,1.15,0,.19,.47,.36,ink)
      box(-.306,1.21,0,.025,.04,.31,trim)
      box(0,1.43,0,.41,.14,.5,ink)
    }else if(style===1){
      box(-.06,.85,0,.36,.53,.51,0xb0c6e2)
      box(.18,1.23,.1,.02,.32,.024,trim)
    }else{
      box(0,1.42,0,.4,.13,.52,trim)
      box(.18,1.1,0,.02,.57,.07,ink)
    }
  }),Math.ceil(n/3)))
  const head=batch('Commuter heads',model((box,disc)=>{
    disc(.01,1.65,0,.16,.29,0xfff5e6)
    box(-.017,1.785,0,.31,.13,.32,ink)
    box(-.13,1.69,0,.11,.16,.31,ink)
    box(.155,1.69,0,.04,.054,.24,0x213349)
  }),n)
  const legs=batch('Walking legs',model(box=>{
    box(0,-.38,0,.18,.76,.18,0x263552)
    box(.05,-.77,0,.28,.1,.19,0x7d90aa)
  }),n*2)
  const arms=batch('Swinging arms',model(box=>{
    box(0,-.255,0,.15,.51,.14,0x455678)
    box(0,-.56,0,.13,.15,.13,ink)
  }),n*2)
  const phones=batch('Handsets',model(box=>{
    box(0,0,0,.032,.19,.102,ink)
    box(-.018,0,0,.01,.156,.083,trim)
  }),n)
  const distant=batch('Distant commuters',model(box=>{
    box(0,1.18,0,.41,.78,.54,0x557eac)
    box(0,1.69,0,.29,.32,.3,0xaa8877)
    box(0,.43,0,.24,.83,.4,ink)
  }),n)
  const meshes=[...bodies,head,legs,arms,phones,distant]
  const colors=coats.map(c=>new T.Color(c)),faces=skin.map(c=>new T.Color(c))
  const pose=new T.Object3D()
  function put(mesh,x,y,z,yaw,tilt,size,tint){
    pose.position.set(x,y,z)
    pose.rotation.set(0,yaw,tilt,'YXZ')
    pose.scale.setScalar(size)
    pose.updateMatrix()
    if(tint)mesh.setColorAt(mesh.count,tint)
    mesh.setMatrixAt(mesh.count++,pose.matrix)
  }
  return function update(time,view,contact,vehicles){
    const hazards=vehicles.filter(v=>v.claimed&&v.near)
    for(const mesh of meshes)mesh.count=0
    people.forEach((p,i)=>{
      const {range,size,style}=p
      const t=p.phase+(range?time*p.speed/range:0)
      let x=p.x+range*Math.sin(t),z=p.z
      // Step clear of vehicles that have left their lanes. Ease the offset
      // in before the front bumper and out once the rear passes.
      if(p.y<1)for(const v of hazards){
        const dx=x-v.x,dz=z-v.z
        if(dx*dx+dz*dz>100)continue
        const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
        const along=Math.abs(c*dx-s*dz),side=s*dx+c*dz
        const gap=width(v)+.76-Math.abs(side)
        if(gap<=0)continue
        const offset=gap*(side<0?-1:1)*(1-T.MathUtils.smoothstep(along,length(v)+.45,length(v)+6))
        x+=s*offset
        z+=c*offset
      }
      const d=view(x,p.y,z)
      if(d>185*185)return
      const stride=range?Math.cos(t):0
      const yaw=range?Math.PI*T.MathUtils.smoothstep(-stride,-.12,.12):p.phase
      if(d>76*76){
        put(distant,x,p.y,z,yaw,0,size)
        return
      }
      const swing=.41*Math.sin(x*4.4+i)*stride
      const y=p.y+.025+Math.abs(swing)*.08
      const wave=Math.sin(time*2.7+i)
      put(bodies[style],x,y,z,yaw,0,size,colors[i%colors.length])
      put(head,x,y+wave*.009,z,yaw+.14*wave,0,size,faces[i%faces.length])
      contact(x,p.y,z,yaw,1.28,.91)
      for(const s of [-1,1]){
        const dx=s*Math.sin(yaw)*size,dz=s*Math.cos(yaw)*size
        put(legs,x+dx*.113,y+.82*size,z+dz*.113,yaw,s*swing,size)
        let angle=-s*swing*.83
        const phone=p.pose==='phone'&&s===1
        if(phone)angle=1.54+.04*wave
        if(p.pose==='chat'&&s===-1)angle=.72+.34*wave
        const ax=x+dx*.29,az=z+dz*.29,ay=y+1.4*size
        put(arms,ax,ay,az,yaw,angle,size)
        if(phone)put(phones,ax+Math.cos(yaw)*.56*size,ay-.56*Math.cos(angle)*size+.064,az-Math.sin(yaw)*.56*size,yaw,-.16,size)
      }
    })
    for(const mesh of meshes){
      mesh.visible=mesh.count>0
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    }
  }
}

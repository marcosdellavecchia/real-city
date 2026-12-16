import * as T from 'three'

// Paint, luminous trim and canopy cross-sections (longitudinal position,
// crown height and half-width). Local +X points along the lane.
export const styles=[
  {paint:0x29445a, light:[.04,3.2,5], canopy:[[-1.9,.88,.68],[-.77,1.35,.77],[.06,1.38,.77],[1.45,.72,.61]]},
  {paint:0x59422e, light:[5,1.65,.055], canopy:[[-1.81,.88,.74],[-1.2,1.56,.79],[.26,1.56,.8],[1.46,.73,.64]]},
  {paint:0x8098ac, light:[.34,1.36,5], canopy:[[-2,.93,.76],[-1.82,1.83,.8],[.42,1.83,.8],[1.71,.72,.63]]},
  {paint:0x433764, light:[2.6,.2,5], canopy:[[-1.88,.89,.7],[-.48,1.27,.73],[.2,1.25,.75],[1.55,.71,.57]]},
  {paint:0x102448,light:[.05,2.8,5],bike:true},
  {paint:0xdba550,light:[4,1.84,.22],canopy:[[-1.62,.91,.78],[-.8,1.47,.83],[.52,1.47,.83],[1.5,.76,.71]]},
  {paint:0x426591,light:[.14,3.7,2.8],canopy:[[-2.09,2.17,.92],[.64,2.17,.92],[1.73,1.59,.9],[2.06,.72,.81]]}
]
const rearX=-2.22, rearY=.72, rearZ=.69
const ink=0x070e1c, glass=0x142c4e

// Join bevelled rings to form a continuous shell, including the end caps.
function shell(sections,base){
  const positions=[],indices=[]
  for(const [x,h,w] of sections){
    const bevel=Math.min(.13,(h-base)*.35)
    const start=positions.length/3
    for(const [y,z] of [[base,-w*.8],[base,w*.8],[base+bevel,w],
      [h-bevel,w],[h,w*.78],[h,-w*.78],[h-bevel,-w],[base+bevel,-w]])
      positions.push(x,y,z)
    if(start)for(let k=0;k<8;k++){
      const a=start+k,b=start+(k+1)%8
      indices.push(a-8,a,b,b,b-8,a-8)
    }
  }
  const last=positions.length/3-8
  for(let i=1;i<7;i++)indices.push(0,i,i+1,last,last+i+1,last+i)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function vehicle(model,type){
  const {paint,light,canopy}=styles[type]
  const neon=new T.Color(...light), white=new T.Color(3,4,5)
  return model((box,disc,add)=>{
    if(type===4){
      // Enclosed electric bike, with a low rider behind the windscreen.
      for(const x of [-1.04,1.04]){
        disc(x,.46,0,.46,.34,ink,true)
        for(const side of [-1,1]){
          disc(x,.46,.18*side,.37,.035,neon,true)
          disc(x,.46,.21*side,.29,.03,glass,true)
        }
      }
      add(shell([[-1.41,.84,.21],[-.75,1,.32],[.44,1.16,.38],[1.43,.86,.2]],.38),0,0,0,paint)
      for(const side of [-1,1]){
        box(0,.7,.35*side,1.88,.06,.045,neon)
        box(-1.42,.78,.14*side,.05,.09,.12,neon)
        box(.02,.75,.39*side,.26,.66,.15,ink)
        add(new T.BoxGeometry(.61,.15,.15).rotateZ(-.32),.31,1.25,side*.28,ink)
      }
      add(new T.BoxGeometry(.42,.68,.49).rotateZ(-.54),-.08,1.17,0,ink)
      add(new T.SphereGeometry(.24,10,7),.16,1.61,0,glass)
      box(.35,1.63,0,.12,.09,.35,neon)
      box(1.44,.81,0,.04,.1,.32,white)
      return
    }
    add(shell([[-2.2,.86,.87],[-1.41,.94,1.01],[.55,.81,.94],
      [1.43,.78,1.01],[2.22,.58,.8]],.22),0,0,0,paint)
    add(shell(canopy,.54),0,0,0,glass)
    box(0,.22,0,3.96,.12,1.76,ink)
    // Narrow illuminated seams trace the roofline and shoulders.
    function strip(a,b,side,width,color){
      const p=new T.Vector3(a[0],a[1],side*a[2])
      const q=new T.Vector3(b[0],b[1],side*b[2])
      const mid=p.clone().lerp(q,.5)
      const bar=new T.BoxGeometry(p.distanceTo(q)+.015,width,width)
      bar.applyQuaternion(new T.Quaternion().setFromUnitVectors(
        new T.Vector3(1,0,0),q.sub(p).normalize()))
      add(bar,mid.x,mid.y,mid.z,color)
    }
    for(const s of [-1,1]){
      const roof=canopy.map(([x,h,w])=>[x,h+.008,w*.77])
      for(let i=1;i<roof.length;i++)strip(roof[i-1],roof[i],s,.037,neon)
      strip([-2.19,.74,.87],[-1.41,.85,1.018],s,.05,neon)
      strip([-1.41,.85,1.018],[1.44,.69,1.018],s,.045,neon)
      strip([1.44,.69,1.018],[2.21,.48,.805],s,.05,white)
      box(0,.29,s*.97,1.91,.055,.045,neon)
      box(2.23,.44,s*.48,.052,.09,.53,white)
      box(rearX,rearY,s*rearZ,.06,.115,.29,neon)
      for(const x of [-1.43,1.43]){
        disc(x,.421,s*.93,.42,.27,ink,true)
        disc(x,.421,s*1.071,.326,.018,neon,true)
        disc(x,.421,s*1.087,.273,.022,0x0e1c31,true)
        disc(x,.421,s*1.103,.112,.018,paint,true)
        disc(x,.421,s*1.117,.058,.014,neon,true)
      }
    }
    box(-2.22,.72,0,.048,.046,1.12,new T.Color(4,.055,.025))
    box(2.22,.31,0,.09,.075,1.56,ink)
    if(type===1)box(-.46,1.62,0,.26,.115,.71,neon)
    if(type===2){
      box(-.95,1.29,0,1.83,.84,1.64,paint)
      for(const s of [-1,1])for(let i=0;i<3;i++)
        box(-1.55+i*.21,1.46,s*.827,.105,.31,.022,neon)
    }
    if(type===5){
      box(-.18,1.59,0,.42,.23,.87,neon)
      for(const side of [-1,1])for(let i=0;i<7;i++)
        box(-.72+i*.23,.45+(i%2)*.13,side*.98,.22,.13,.05,i%2?white:neon)
    }
    if(type===6){
      box(-.72,1.49,0,2.78,1.46,1.89,paint)
      for(const side of [-1,1]){
        box(-.73,1.86,side*.95,2.74,.065,.03,neon)
        for(let i=0;i<3;i++)box(-.51+i*.23,1.44,side*.95,.12,.39,.03,white)
      }
    }
    if(type===3){
      for(const s of [-1,1])box(-1.94,.99,.54*s,.09,.36,.07,ink)
      box(-1.94,1.18,0,.25,.065,1.92,paint)
      box(-2.07,1.18,0,.024,.028,1.88,neon)
    }
  })
}

// One dynamic mesh for the entire fleet. Sample the rear lamps at prior
// times so the ribbons bend through corners and never jump across the loop.
export function installTrails(scene,fleet,lane){
  const segments=10, duration=.34
  const geometry=new T.BufferGeometry(),indices=[],colors=[]
  const positions=new T.BufferAttribute(new Float32Array(fleet.length*(segments+1)*4*3),3)
  positions.setUsage(T.DynamicDrawUsage)
  fleet.forEach((_,i)=>{
    const color=styles[fleet[i].type].light
    for(let j=0;j<=segments;j++){
      const fade=.48*(1-j/segments)**2
      for(let k=0;k<4;k++){
        const a=colors.length/3
        if(j && k%2===0)indices.push(a-4,a-3,a,a,a-3,a+1)
        colors.push(...color.map(v=>v*fade))
      }
    }
  })
  geometry.setIndex(indices)
  geometry.setAttribute('position',positions)
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const ribbons=new T.Mesh(geometry,new T.MeshBasicMaterial({
    vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,forceSinglePass:true
  }))
  ribbons.frustumCulled=false
  ribbons.name='Traffic light trails'
  scene.add(ribbons)
  // Store independent paths for nearby streamed cars and local drivers.
  const paths=new WeakMap()
  return time=>{
    let changed=false
    let vertex=0
    for(const car of fleet){
      const {road,phase,period,type}=car
      if(!car.near||(!car.driven&&(!car.road||car.claimed||car.waiting))){
        if(car.trail){
          positions.array.fill(0,vertex*3,(vertex+(segments+1)*4)*3)
          changed=true
          car.trail=false
        }
        vertex+=(segments+1)*4
        continue
      }
      changed=car.trail=true
      const [back,height,width]=type===4?[-1.42,.78,.14]:[rearX,rearY,rearZ]
      const streamed=car.driven||car.goal
      let history=paths.get(car)
      if(streamed){
        if(!history)paths.set(car,history=[])
        const last=history.at(-1)
        if(last&&(time-last.time>.2||Math.hypot(car.x-last.x,car.z-last.z)>8))history.length=0
        history.push({x:car.x,z:car.z,y:car.y??0,yaw:car.yaw,time})
        while(history.length>2&&history[1].time<time-duration)history.shift()
      }
      let cursor=streamed?history.length-1:0
      for(let j=0;j<=segments;j++){
        const f=j/segments
        let x,z,yaw,y=0
        if(streamed){
          const t=time-f*.19
          while(cursor>0&&history[cursor-1].time>=t)cursor--
          const b=history[cursor],a=history[cursor-1]??b
          const k=b.time===a.time?1:(t-a.time)/(b.time-a.time)
          y=a.y+(b.y-a.y)*k
          x=a.x+(b.x-a.x)*k
          z=a.z+(b.z-a.z)*k
          yaw=a.yaw+(b.yaw-a.yaw)*k
        }else{
          const point=lane(road,phase+(time-car.delay-duration*f)/period)
          x=point.x;z=point.z;yaw=point.yaw
        }
        const c=Math.cos(yaw),s=Math.sin(yaw)
        for(let side=-1;side<=1;side+=2){
          // A bevel across the ribbon keeps it visible from rooftops and streets.
          const r=.078*(1-.8*f)
          for(let edge=-1;edge<=1;edge+=2){
            const lateral=side*(width+edge*r)
            positions.setXYZ(vertex++,x+c*back+s*lateral,y+height+.025+edge*r,z-s*back+c*lateral)
          }
        }
      }
    }
    ribbons.visible=fleet.some(car=>car.trail)
    if(changed)positions.needsUpdate=true
  }
}

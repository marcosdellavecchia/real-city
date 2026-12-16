import {overlap} from './collisions.js'
import {commuters,crowdMeshes} from './crowd.js'
import {airTraffic} from './air-traffic.js'
import {styles,vehicle,installTrails} from './vehicle.js'
import * as T from 'three'

// Build a single vertex-coloured mesh per moving part, shared by all instances.
// Face shading keeps the small details readable in the Midnight colour grade.
export function model(draw) {
  const positions=[], colors=[]
  function add(g,x,y,z,color,angle=0){
    g.rotateY(angle).translate(x,y,z)
    const {position,normal}=g.attributes, tint=new T.Color(color)
    for(let k=0;k<(g.index?.count??position.count);k++){
      const i=g.index?g.index.getX(k):k
      const light=.67+.28*normal.getY(i)+.1*normal.getX(i)
      positions.push(position.getX(i),position.getY(i),position.getZ(i))
      colors.push(tint.r*light,tint.g*light,tint.b*light)
    }
  }
  const box=(x,y,z,w,h,d,c,a)=>add(new T.BoxGeometry(w,h,d),x,y,z,c,a)
  const disc=(x,y,z,r,h,c,wheel=false)=>{
    const g=new T.CylinderGeometry(r,r,h,16)
    if(wheel)g.rotateX(Math.PI/2)
    add(g,x,y,z,c)
  }
  draw(box,disc,add)
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return geometry
}

const steel=0x708caa, dark=0x101827
const ice=new T.Color(2.8,4.3,5)

// Opposing lanes join in a continuous turnaround at each end. Cars slow
// down on the approach, and keep their relative spacing over the full lap.
export const avenues=[
  {west:-151,east:207,z:-238,count:20,speed:14,types:[0,3,5,1,4]},
  {west:-68,east:263,z:266,count:18,speed:13,types:[3,2,0,5,6,1]},
  {west:-128,east:-68,z:-99,count:7,speed:9,types:[4,4,0,2]},
  {west:-78,east:-7,z:-47,count:8,speed:10,types:[6,0,4,1]},
  {west:208,east:268,z:-43,count:7,speed:8,types:[5,6,5,0]}
]
const radius=4.8, cornerSpeed=5, ramp=1.4
export function lane(road,phase){
  const speed=road.speed??14
  const length=road.east-road.west
  const rampDistance=(speed+cornerSpeed)*ramp/2
  const straight=2*ramp+(length-2*rampDistance)/speed
  const half=straight+Math.PI*radius/cornerSpeed
  const time=T.MathUtils.euclideanModulo(phase,1)*2*half
  const sign=time<half?1:-1, t=time%half
  const start=sign===1?road.west:road.east
  const accel=s=>cornerSpeed*s+(speed-cornerSpeed)*s*s/(2*ramp)
  const distance=t<ramp?accel(t):t<straight-ramp?rampDistance+(t-ramp)*speed:
    length-accel(Math.max(0,straight-t))
  const turn=Math.max(0,t-straight)*cornerSpeed/radius
  return {x:start+sign*(distance+radius*Math.sin(turn)),
    z:road.z-sign*radius*Math.cos(turn), yaw:(sign===1?0:-Math.PI)-turn,period:2*half}
}

function markings(){
  return model(box=>{
    for(const {west,east,z} of avenues){
      const mid=(west+east)/2
      for(const s of [-1,1]){
        box(mid,.025,z+s*7.55,east-west,.024,.11,steel)
        box(mid,.025,z+s*.25,east-west,.024,.085,0xc28b48)
      }
      for(let x=west+3;x<east;x+=7)
        for(const s of [-1,1])box(x,.032,z+s*2.3,2.5,.02,.09,steel)
      for(const x of [-112,-56,0,56,140,196]){
        if(x<west+5||x>east-5)continue
        for(let k=-8;k<=8;k++)box(x,.055,z+k*.86,3.2,.022,.42,0x96b3c9)
      }
    }
  })
}

function vent(){
  return model((box,disc)=>{
    box(0,.45,0,2.7,.9,2.7,0x354967)
    box(0,.94,0,2.86,.12,2.86,steel)
    disc(0,1.015,0,1.16,.04,dark)
    for(const s of [-1,1])for(let i=-4;i<=4;i++)
      box(s*1.29,1.01,i*.21,.19,.018,.096,0xf1aa47,.45)
    for(const s of [-1,1]){
      for(let k=0;k<5;k++)box(0,.19+k*.135,s*1.36,2.3,.054,.04,dark)
      box(s*1.36,.52,0,.05,.58,1.86,0x192945)
      box(s*1.39,.64,.65,.025,.07,.18,ice)
    }
    for(let i=-4;i<=4;i++)box(0,1.15,i*.24,2*Math.sqrt(1.32-(i*.24)**2),.032,.034,steel)
  })
}

// Probe the actual roof, rejecting machinery, slopes, ledges and the spawn.
function flatRoofs(solids){
  const sites=[],ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0))
  ray.firstHitOnly=true
  for(let x=-266;x<=266;x+=28)for(let z=-266;z<=266;z+=28){
    if(Math.hypot(x+46,z+264)<14 || Math.sin(x*17+z*7)<.32)continue
    const local=solids.filter(({bounds:b})=>b.max.y>12 && b.min.x<=x+2 && b.max.x>=x-2 && b.min.z<=z+2 && b.max.z>=z-2)
    if(!local.length)continue
    let height
    for(const [dx,dz] of [[0,0],[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5],[0,1.5],[0,-1.5],[1.5,0],[-1.5,0]]){
      ray.ray.origin.set(x+dx,300,z+dz)
      const y=ray.intersectObjects(local,false)[0]?.point.y
      if(!y||y<13||Math.abs(y-(height??y))>.08){height=null;break}
      height=y
    }
    if(height)sites.push(new T.Vector3(x,height,z))
  }
  return sites
}

export function installCityLife(scene,solids,sites=[]){
  const material=new T.MeshBasicMaterial({vertexColors:true})
  const dummy=new T.Object3D()
  function batch(name,geometry,count,mat=material){
    const mesh=new T.InstancedMesh(geometry,mat,count)
    mesh.name=name
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(mesh)
    return mesh
  }
  function place(mesh,i,x,y,z,yaw=0,tilt=0,roll=0){
    dummy.position.set(x,y,z)
    dummy.rotation.set(roll,yaw,tilt,'YXZ')
    dummy.updateMatrix()
    mesh.setMatrixAt(i,dummy.matrix)
    mesh.instanceMatrix.needsUpdate=true
  }
  const paint=new T.Mesh(markings(),material)
  paint.name='Avenue markings'
  scene.add(paint)

  const roofs=flatRoofs(solids)
  const units=batch('Roof ventilation',vent(),roofs.length)
  const fans=batch('Fan rotors',model((box,disc)=>{
    disc(0,0,0,.22,.075,steel)
    for(let i=0;i<3;i++)box(0,0,0,2.09,.04,.19,0x536588,i*Math.PI/3)
  }),roofs.length)
  const collision=new T.BoxGeometry(2.8,1.15,2.8)
  roofs.forEach(({x,y,z},i)=>{
    const obstacle=new T.Mesh(collision,material)
    obstacle.position.set(x,y+.575,z)
    obstacle.updateMatrixWorld()
    obstacle.bounds=new T.Box3().setFromObject(obstacle)
    solids.push(obstacle)
  })

  const air=airTraffic(scene,model,batch,place,roofs)
  const {fleet,parked,vehicles}=createFleet()
  const bodies=styles.map((_,i)=>batch('Traffic '+i,vehicle(model,i),vehicles.filter(v=>v.type===i).length))
  const distant=batch('Distant traffic',model(box=>{
    box(0,.56,0,4.36,.72,1.92,0x48618c)
    box(-.31,1.12,0,2.47,.53,1.54,0x13243c)
    box(-2.21,.72,0,.08,.13,1.64,new T.Color(4,.1,.04))
    box(2.21,.59,0,.08,.13,1.62,ice)
  }),vehicles.length)
  const updateTrails=installTrails(scene,vehicles,lane)
  const glow=batch('Headlight reflections',new T.PlaneGeometry(12,4).rotateX(-Math.PI/2),vehicles.length,
    new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`varying vec2 v; varying vec3 tint;
        void main(){v=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v; varying vec3 tint;
        void main(){
          float x=v.x*12.-6., z=abs(v.y-.5)*4.;
          float beam=exp(-.24*(x-2.)*(x-2.)-2.*z*z);
          float tail=exp(-1.2*(x+3.)*(x+3.)-4.*z*z);
          float sill=exp(-.65*x*x-5.*(z-.87)*(z-.87));
          gl_FragColor=vec4(vec3(.24,.46,.78)*beam+tint*(.16*tail+.085*sill),1.);
        }`
    }))
  const lights=styles.map(s=>new T.Color(...s.light))
  const walkers=commuters(avenues,sites)
  const crowd=crowdMeshes(model,batch,walkers)
  // A single transparent pass grounds the moving silhouettes on bright roads.
  const shadows=batch('Contact shadows',new T.PlaneGeometry().rotateX(-Math.PI/2),
    vehicles.length+walkers.length,new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:`varying vec2 v;
        void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;
        void main(){
          vec2 p=abs(2.*v-1.);
          gl_FragColor=vec4(.003,.006,.02,.65*(1.-smoothstep(.42,1.,dot(p,p))));
        }`
    }))
  const shadowTransform=new T.Object3D()
  function contact(x,y,z,yaw,length,width){
    shadowTransform.position.set(x,y+.07,z)
    shadowTransform.rotation.y=yaw
    shadowTransform.scale.set(length,1,width)
    shadowTransform.updateMatrix()
    shadows.setMatrixAt(shadows.count++,shadowTransform.matrix)
  }
  let time=0,eye,forward
  // Conservative rear cull leaves a wide margin for sprint FOV and ultrawide
  // displays. The title camera uses cheap silhouettes at city scale.
  function view(x,y,z){
    if(!eye)return 0
    const dx=x-eye.x,dy=y-eye.y,dz=z-eye.z
    const d=dx*dx+dy*dy+dz*dz
    if(forward){
      const dot=dx*forward.x+dy*forward.y+dz*forward.z
      if(dot< -5&&dot*dot>d*.06)return Infinity
    }
    return d
  }
  const dynamic=[...bodies,distant,glow,shadows]
  function update(dt,camera,direction,incoming,online=false){
    eye=camera
    forward=direction
    time+=dt
    air.update(time,view)
    for(const m of dynamic)m.count=0
    fans.count=units.count=0
    roofs.forEach(({x,y,z},i)=>{
      const d=view(x,y,z)
      if(d<245**2)place(units,units.count++,x,y,z)
      if(d<115**2)place(fans,fans.count++,x,y+1.08,z,time*(1.7+i%5)+i)
    })
    fans.visible=fans.count>0
    units.visible=units.count>0
    if(!online)advanceFleet(vehicles,fleet,dt,time,eye?[eye]:[],incoming)
    vehicles.forEach(car=>{
      const {x,z,yaw,type,y=0}=car
      let tilt=0,roll=0
      if(car.jolt){
        const j=car.jolt
        j.time+=dt
        const t=j.time
        const rebound=Math.exp(-6*t)*Math.sin(21*t)
        tilt=.11*j.tilt*rebound
        roll=.18*j.roll*rebound
        if(t>.8)car.jolt=null
      }
      const d=view(x,1,z)
      car.near=d<108**2
      if(d===Infinity)return
      if(!car.near){
        dummy.position.set(x,y+.025,z)
        dummy.rotation.set(0,yaw,0)
        dummy.scale.set(type===4 ? .66:1,type===6?1.5:1,type===4 ? .32:1)
        dummy.updateMatrix()
        distant.setMatrixAt(distant.count++,dummy.matrix)
        dummy.scale.setScalar(1)
        return
      }
      const body=bodies[type]
      car.slot=body.count++
      place(body,car.slot,x,y+.025,z,yaw,tilt,roll)
      if(car.driven||car.motion||(car.road&&!car.claimed)){
        glow.setColorAt(glow.count,lights[type])
        place(glow,glow.count++,x,y+.09,z,yaw)
      }
      contact(x,y,z,yaw,type===4?3.7:6.1,type===4?1.2:2.95)
    })
    crowd(time,view,contact,vehicles)
    updateTrails(time)
    for(const m of dynamic){
      m.visible=m.count>0
      if(m.visible)m.instanceMatrix.needsUpdate=true
    }
    if(glow.instanceColor)glow.instanceColor.needsUpdate=true
  }
  update(0)
  const groups=walkers.filter(p=>p.pose==='chat'||p.pose==='watch')
  const bikes=fleet.filter(v=>v.type===4)
  function trafficSound(eye,yaw){
    const c=Math.cos(yaw),s=Math.sin(yaw)
    function proximity(sources,range){
      let intensity=0,pan=0
      for(const source of sources){
        if(source.claimed)continue
        const dx=source.x-eye.x,dz=source.z-eye.z,dy=(source.y??0)+1-eye.y
        const d=dx*dx+dy*dy+dz*dz
        if(d>range*range*25)continue
        const level=Math.max(0,1/(1+d/(range*range))-.039)
        intensity+=level
        pan+=level*(dx*c-dz*s)/Math.max(4,Math.sqrt(d))
      }
      return [Math.min(1,intensity),pan/Math.max(.01,intensity)]
    }
    return [...proximity(fleet,11),...proximity(bikes,9),...proximity(air.drones,18),
      ...proximity(groups,6),eye.y]
  }
  return {update,vehicles,fleet,parked,walkers,roofs,trafficSound}
}

export function createFleet(){
  const fleet=avenues.flatMap(road=>Array.from({length:road.count},(_,i)=>({
    road,delay:0,type:road.types[i%road.types.length],
    phase:(i+.1*Math.sin(i*5))/road.count,period:lane(road,0).period
  })))
  // Stationary pickups share the moving vehicles' geometry and draw calls.
  const parked=[[-46,-245.14,3,0],[-130,-231,4],[-123,-231,4],[32,-245.14,5],[39,-245.14,3],
    [120,273.14,3],[127,273.14,0],[-101,-106,4],[-35,-39.86,6],[220,-35.86,5],[227,-35.86,5],
    [-128,164,3],[-135,164,0],[-215,-186,4],[-211,-186,4],[158,-68,5],[165,-68,6]]
    .map(([x,z,type,yaw=Math.PI])=>({x,z,type,yaw}))
  const vehicles=[...fleet,...parked]
  return {vehicles,fleet,parked}
}

// The title animates locally. Once joined, only the host runs traffic.
export function advanceFleet(vehicles,fleet,dt,time,viewers,incoming){
  // Rejoin an abandoned traffic car to its loop only when both ends
  // of the move are far away and there is an open gap in the lane.
  for(const car of fleet){
    if(!car.claimed||car.driven||car.motion||!viewers.length||viewers.some(eye=>(car.x-eye.x)**2+(car.z-eye.z)**2<125**2))continue
    const p=lane(car.road,car.phase+(time-car.delay)/car.period)
    if(viewers.some(eye=>(p.x-eye.x)**2+(p.z-eye.z)**2<125**2))continue
    if(vehicles.some(v=>v!==car&&(p.x-v.x)**2+(p.z-v.z)**2<9**2))continue
    car.claimed=false
    car.y=0
  }
  const checkTraffic=vehicles.some(v=>v.claimed||v.delay>0)
  vehicles.forEach(car=>{
    if(car.road&&!car.claimed){
      const p=lane(car.road,car.phase+(time-car.delay)/car.period)
      p.type=car.type
      // Preserve lane order while the player blocks a route. Each vehicle
      // accumulates its own delay, so releasing a queue never teleports it.
      const blocker=checkTraffic&&vehicles.find(other=>other!==car&&
        (other.claimed||other.road===car.road)&&overlap(p,other))
      if(blocker?.driven)incoming?.(car,p)
      if(blocker)car.delay+=dt
      else{
        if(dt>0)car.cruise=Math.min(car.road.speed,Math.hypot(p.x-car.x,p.z-car.z)/dt)
        car.x=p.x;car.z=p.z;car.yaw=p.yaw
      }
      car.waiting=!!blocker&&!car.claimed
    }
  })
}

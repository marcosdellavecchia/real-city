import {chassisMaterial} from './chassis.js'
import {cityEdge} from './perimeter.js'
import {routes,lane} from './routes.js'
import {advanceFleet} from './traffic.js'
export {advanceFleet}
import {commuters,crowdMeshes} from './crowd.js'
import {airTraffic} from './air-traffic.js'
import {styles,vehicle,installTrails} from './vehicle.js'
import * as T from 'three'

// Build a single vertex-coloured mesh per moving part, shared by all instances.
// Face shading keeps the small details readable in the Midnight colour grade.
export function model(draw) {
  const positions=[], colors=[],wheels=[]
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
    const start=positions.length/3
    add(g,x,y,z,c)
    if(wheel)wheels.push([start,positions.length/3])
  }
  draw(box,disc,add)
  const geometry=new T.BufferGeometry()
  if(wheels.length){
    const mask=new Float32Array(positions.length/3)
    for(const [start,end] of wheels)mask.fill(1,start,end)
    geometry.setAttribute('wheel',new T.BufferAttribute(mask,1))
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return geometry
}

const steel=0x708caa, dark=0x101827
const ice=new T.Color(2.8,4.3,5)

// Street paint, lights and pedestrians still follow the original avenues.
export const avenues=[
  {west:-151,east:207,z:-238},
  {west:-68,east:263,z:266},
  {west:-128,east:-68,z:-99},
  {west:-78,east:-7,z:-47},
  {west:208,east:268,z:-43}
]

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

export function installCityLife(scene,solids,sites=[],wet={value:0}){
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
  const chassis=chassisMaterial()
  const bodies=styles.map((_,i)=>{
    const count=vehicles.filter(v=>v.type===i).length
    const geometry=vehicle(model,i)
    geometry.setAttribute('chassis',new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage))
    return batch('Traffic '+i,geometry,count,chassis)
  })
  const distant=batch('Distant traffic',model(box=>{
    box(0,.56,0,4.36,.72,1.92,0x48618c)
    box(-.31,1.12,0,2.47,.53,1.54,0x13243c)
    box(-2.21,.72,0,.08,.13,1.64,new T.Color(4,.1,.04))
    box(2.21,.59,0,.08,.13,1.62,ice)
  }),vehicles.length)
  const updateTrails=installTrails(scene,vehicles,lane)
  const glow=batch('Headlight reflections',new T.PlaneGeometry(14,12).rotateX(-Math.PI/2),vehicles.length,
    new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      uniforms:{uWetness:wet},
      vertexShader:`
        varying vec3 tint,world;
        varying vec2 local,eyeOffset;
        void main(){
          tint=instanceColor;
          vec4 point=instanceMatrix*vec4(position,1.);
          world=point.xyz;
          local=position.xz;
          vec3 toEye=cameraPosition-instanceMatrix[3].xyz;
          eyeOffset=vec2(dot(toEye,instanceMatrix[0].xyz),dot(toEye,instanceMatrix[2].xyz));
          gl_Position=projectionMatrix*modelViewMatrix*point;
        }`,
      fragmentShader:`
        uniform float uWetness;
        varying vec3 tint,world;
        varying vec2 local,eyeOffset;
        void main(){
          float x=local.x,z=abs(local.y);
          float beam=exp(-.24*(x-2.)*(x-2.)-2.*z*z);
          float tail=exp(-1.2*(x+3.)*(x+3.)-4.*z*z);
          float sill=exp(-.65*x*x-5.*(z-.87)*(z-.87));
          vec3 light=vec3(.24,.46,.78)*beam+tint*(.16*tail+.085*sill);
          if(uWetness>0.){
            // Project the trim toward the viewer, keeping the streak inside
            // the footprint of this vehicle's existing light pass.
            float breakup=fract(sin(dot(floor(world.xz*vec2(32.,23.)),vec2(17.1,81.7)))*423.7);
            vec2 dir=eyeOffset/max(length(eyeOffset),1.);
            vec2 streak=dir*min(3.6,length(eyeOffset)*.58/max(.6,cameraPosition.y-world.y));
            vec2 p=abs(local-streak*(.76+.4*breakup));
            float strip=exp(-5.*pow(abs(p.y-.93),2.))*(1.-smoothstep(1.4,2.25,p.x));
            float lamp=exp(-3.*pow(abs(p.x-2.15),2.)-7.*pow(abs(p.y-.73),2.));
            light+=uWetness*(tint*strip*.26+vec3(.54,.78,1.)*lamp)*(.3+.7*breakup);
          }
          gl_FragColor=vec4(light*(1.-smoothstep(5.2,7.,abs(x)))*(1.-smoothstep(4.6,6.,z)),1.);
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
  function update(dt,camera,direction,incoming,online=false,ringVisible=true){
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
      // The landing camera hides the perimeter mesh until touchdown.
      if(!ringVisible&&Math.max(Math.abs(x),Math.abs(z))>cityEdge){
        car.near=false
        return
      }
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
      car.pitch=T.MathUtils.damp(car.pitch||0,car.pitchTarget||0,22,dt)
      car.bank=T.MathUtils.damp(car.bank||0,car.bankTarget||0,22,dt)
      body.geometry.attributes.chassis.setXYZW(car.slot,car.pitch+tilt,car.bank+roll,car.nose||0,car.tail||0)
      place(body,car.slot,x,y+.025,z,yaw)
      if(wet.value>0||car.driven||car.motion||(car.road&&!car.claimed)){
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
    for(const body of bodies)if(body.count)body.geometry.attributes.chassis.needsUpdate=true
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
  // Vehicle indices identify the same model on the host and every client.
  const types=[[20,[0,3,5,1,4]],[18,[3,2,0,5,6,1]],[7,[4,4,0,2]],[8,[6,0,4,1]],[7,[5,6,5,0]]]
    .flatMap(([count,models])=>Array.from({length:count},(_,i)=>models[i%models.length]))
  const fleet=[]
  for(const road of routes){
    for(let i=0;i<road.count;i++){
      const phase=(i+.16*Math.sin(i*5)+.37*(road.count%3))/road.count
      fleet.push({road,phase,period:road.period,delay:0,type:types[fleet.length]})
    }
  }
  // Stationary pickups share the moving vehicles' geometry and draw calls.
  const parked=[[-46,-245.14,3,0],[-130,-231,4],[-123,-231,4],[32,-245.14,5],[39,-245.14,3],
    [120,273.14,3],[127,273.14,0],[-101,-106,4],[-35,-39.86,6],[234,-35.86,5],[227,-35.86,5],
    [-128,164,3],[-135,164,0],[-215,-186,4],[-211,-186,4],[158,-68,5],[165,-68,6]]
    .map(([x,z,type,yaw=Math.PI])=>({x,z,type,yaw,home:{x,z,yaw}}))
  const vehicles=[...fleet,...parked]
  return {vehicles,fleet,parked}
}

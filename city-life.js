import * as T from 'three'

// Build a single vertex-coloured mesh per moving part, shared by all instances.
// Face shading keeps the small details readable in the Midnight colour grade.
function model(draw) {
  const positions=[], colors=[]
  function add(g,x,y,z,color,angle=0){
    g.rotateY(angle).translate(x,y,z)
    const {position,normal}=g.attributes, tint=new T.Color(color)
    for(const i of g.index.array){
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

const steel=0x708caa, dark=0x101827, glass=0x18355b
const ice=new T.Color(2.8,4.3,5), red=new T.Color(5,.07,.025), amber=new T.Color(4,1.5,.16)

function car(type){
  const van=type===2, taxi=type===1
  const paint=[0x51739f,0xffb744,0xb6cbdf,0x47516d][type]
  return model((box,disc,add)=>{
    box(0,.41,0,4.18,.32,1.79,dark)
    box(0,.7,0,4.45,.54,1.86,paint)
    // Tapered glass cabin and roof overhang.
    const cabin=new T.BoxGeometry(van?3.72:3.05,van?1.15:.65,1.74)
    const p=cabin.attributes.position
    for(let i=0;i<p.count;i++)if(p.getY(i)>0){
      p.setX(i,p.getX(i)*(van ? .91 : .64)-.13)
      p.setZ(i,p.getZ(i)*.89)
    }
    add(cabin,-.22,van?1.54:1.27,0,glass)
    box(-.35,van?2.12:1.61,0,van?3.43:2,.08,1.57,paint)
    if(van)box(-1,1.51,0,2.15,1.16,1.78,paint)
    if(taxi)box(-.38,1.76,0,.34,.23,.73,amber)
    for(const side of [-1,1]){
      box(-.42,1.26,.85*side,.1,.66,.06,dark)
      box(.84,1,side,.24,.11,.23,paint)
      box(0,.56,.94*side,4.1,.065,.02,dark)
      box(2.23,.73,.62*side,.05,.14,.49,ice)
      box(-2.23,.75,.63*side,.05,.14,.53,red)
      for(const x of [-1.39,1.39]){
        disc(x,.36,.91*side,.355,.22,0x080c13,true)
        disc(x,.36,1.03*side,.208,.025,steel,true)
        disc(x,.36,1.05*side,.134,.023,dark,true)
      }
    }
    box(2.24,.56,0,.035,.2,.9,dark)
    box(-2.24,.59,0,.03,.16,.4,steel)
  })
}

// Opposing lanes join in a continuous turnaround at each end. Cars slow
// down on the approach, and keep their relative spacing over the full lap.
export const avenues=[
  {west:-151,east:207,z:-238,count:17},
  {west:-68,east:263,z:266,count:14}
]
const radius=4.8, speed=14, cornerSpeed=5, ramp=1.4
export function lane(road,phase){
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

export function installCityLife(scene,solids){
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
  function place(mesh,i,x,y,z,yaw=0,tilt=0){
    dummy.position.set(x,y,z)
    dummy.rotation.set(0,yaw,tilt,'YXZ')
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
    place(units,i,x,y,z)
    const obstacle=new T.Mesh(collision,material)
    obstacle.position.set(x,y+.575,z)
    obstacle.updateMatrixWorld()
    obstacle.bounds=new T.Box3().setFromObject(obstacle)
    solids.push(obstacle)
  })

  const fleet=avenues.flatMap(road=>Array.from({length:road.count},(_,i)=>({
    road,phase:(i+.16*Math.sin(i*5))/road.count,period:lane(road,0).period
  })))
  const bodies=Array.from({length:4},(_,i)=>batch('Traffic '+i,car(i),Math.ceil((fleet.length-i)/4)))
  const glow=batch('Headlight reflections',new T.PlaneGeometry(12,4).rotateX(-Math.PI/2),fleet.length,
    new T.ShaderMaterial({
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`varying vec2 v;
        void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;
        void main(){
          float x=v.x*12.-6., z=abs(v.y-.5)*4.;
          float beam=exp(-.24*(x-2.)*(x-2.)-2.*z*z);
          float tail=exp(-1.2*(x+3.)*(x+3.)-4.*z*z);
          gl_FragColor=vec4(vec3(.24,.46,.78)*beam+vec3(.8,.045,.02)*tail,1.);
        }`
    }))
  const walkers=avenues.flatMap(road=>Array.from({length:12},(_,i)=>({
    x:road.west+12+i*(road.east-road.west-24)/12,
    z:road.z+(i%2?9.36:-9.36),phase:i*1.8,speed:1.15+.3*Math.sin(i)
  })))
  // Shorter pedestrian-only routes through the interior blocks.
  const plazas=[[-20,-59],[212,-62],[-45,-51],[-78,2],[188,2],[75,34],
    [82,45],[-60,54],[-210,59],[-153,169],[-36,194]]
  plazas.forEach(([x,z],i)=>{
    walkers.push({x,z,phase:i*5,speed:1.3+.17*Math.cos(i)})
    walkers.push({x,z:z-.67,phase:i*5+47,speed:1.62})
  })
  const people=batch('Commuters',model(box=>{
    box(0,1.13,0,.34,.67,.46,0xb9c9e3)
    box(-.19,1.15,0,.16,.42,.33,dark)
    box(0,1.64,0,.28,.32,.28,0xb9907a)
    box(-.02,1.76,0,.3,.16,.31,dark)
  }),walkers.length)
  const legs=batch('Walking legs',model(box=>{
    box(0,-.38,0,.18,.76,.18,0x263552)
    box(.05,-.77,0,.28,.1,.19,0x7d90aa)
  }),walkers.length*2)
  const arms=batch('Swinging arms',model(box=>box(0,-.3,0,.15,.62,.14,0x374975)),walkers.length*2)
  walkers.forEach((_,i)=>people.setColorAt(i,new T.Color([0xf29a65,0x4a83b1,0xe4e8f0,0x8265aa,0x51988e][i%5])))
  // A single transparent pass grounds the moving silhouettes on bright roads.
  const shadows=batch('Contact shadows',new T.PlaneGeometry().rotateX(-Math.PI/2),
    fleet.length+walkers.length,new T.ShaderMaterial({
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
  function contact(index,x,z,yaw,length,width){
    shadowTransform.position.set(x,.07,z)
    shadowTransform.rotation.y=yaw
    shadowTransform.scale.set(length,1,width)
    shadowTransform.updateMatrix()
    shadows.setMatrixAt(index,shadowTransform.matrix)
  }
  let time=0
  function update(dt){
    time+=dt
    roofs.forEach(({x,y,z},i)=>place(fans,i,x,y+1.08,z,time*(1.7+i%5)+i))
    fleet.forEach((vehicle,i)=>{
      const {x,z,yaw}=lane(vehicle.road,vehicle.phase+time/vehicle.period)
      vehicle.x=x
      vehicle.z=z
      place(bodies[i%4],Math.floor(i/4),x,.025,z,yaw)
      place(glow,i,x,.09,z,yaw)
      contact(i,x,z,yaw,6.1,2.95)
    })
    walkers.forEach((person,i)=>{
      const t=time*person.speed+person.phase
      const turn=t/20, x=person.x+20*Math.sin(turn), yaw=Math.PI*T.MathUtils.smoothstep(-Math.cos(turn),-.04,.04)
      const swing=.41*Math.sin(x*4.4)*Math.cos(turn), y=.03+Math.abs(swing)*.085
      place(people,i,x,y,person.z,yaw)
      contact(i+fleet.length,x,person.z,0,1.35,.95)
      for(const s of [-1,1]){
        const index=i*2+(s+1)/2
        place(legs,index,x,y+.82,person.z+s*.113,yaw,s*swing)
        place(arms,index,x,y+1.4,person.z+s*.29,yaw,-s*swing*.83)
      }
    })
    shadows.instanceMatrix.needsUpdate=true
  }
  update(0)
  function trafficSound(eye,yaw){
    let intensity=0,pan=0
    const rightX=Math.cos(yaw),rightZ=-Math.sin(yaw)
    for(const car of fleet){
      const dx=car.x-eye.x,dz=car.z-eye.z
      const distance=Math.hypot(dx,dz,eye.y-1)
      const level=1/(1+(distance/11)**2)
      intensity+=level
      pan+=level*(dx*rightX+dz*rightZ)/Math.max(4,distance)
    }
    return [Math.min(1,intensity),T.MathUtils.clamp(pan/Math.max(.01,intensity),-1,1)]
  }
  return {update,fleet,roofs,trafficSound}
}

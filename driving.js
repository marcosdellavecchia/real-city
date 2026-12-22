import {dent,suspension} from './chassis.js'
import {insideRoad} from './perimeter.js'
import {length,width,contact,collide,overlap,velocity} from './collisions.js'
export {overlap} from './collisions.js'
import * as T from 'three'

const {clamp,damp}=T.MathUtils
const names=['Coupe','Sedan','Shuttle','Sport','Bike','Taxi','Courier']
const height=v=>v.type===6?2.24:v.type===2?1.91:1.65

export function createDriving(vehicles,solids,onCrash=()=>{},world=null){
  // The model has raised pavements, corner islands and low stairs up to
  // 54.5 cm. Sample their height separately from walls and street furniture.
  const curb=.56
  const ground=solids.filter(m=>m.bounds.min.y<=curb&&m.bounds.max.y>.015&&!m.knockDown)
  const scenery=solids.filter(m=>m.bounds.min.y<12&&m.bounds.max.y>curb)
  const hits=[],moving=world?.moving??new Set()
  let lateral=0,spinOut=0,kick=0,kickSide=0,cooldown=0
  const down=new T.Vector3(0,-1,0)
  let surfaces=[]
  const inverse=new WeakMap()
  const box=new T.Box3(),bounds=new T.Box3(),matrix=new T.Matrix4(),local=new T.Matrix4()
  const ray=new T.Raycaster(),point=new T.Vector3(),dir=new T.Vector3()
  ray.firstHitOnly=true
  let nearby=[],car=null,speed=0,steer=0,heading=0,orbit=0,lift=0,lookTime=0
  let boom=0
  let exiting=false,blocked=false,slip=0,impact=0
  const focus=new T.Vector3(),eye=new T.Vector3(),target=new T.Vector3()
  function refresh(pos){
    nearby=scenery.filter(m=>!m.fallen&&m.bounds.distanceToPoint(pos)<17)
    surfaces=ground.filter(m=>m.bounds.distanceToPoint(pos)<9)
  }
  function floor(x,z,groundMeshes=surfaces){
    ray.set(point.set(x,curb+.005,z),down)
    ray.far=curb+.01
    return Math.max(0,ray.intersectObjects(groundMeshes,false)[0]?.point.y??0)
  }
  function clear(x,z,yaw,l,w,h,driving=false,obstacles=nearby){
    hits.length=0
    box.min.set(-l,curb,-w)
    box.max.set(l,h,w)
    matrix.makeRotationY(yaw).setPosition(x,0,z)
    bounds.copy(box).applyMatrix4(matrix)
    if(!insideRoad(Math.max(Math.abs(bounds.min.x),Math.abs(bounds.max.x)),
      Math.max(Math.abs(bounds.min.z),Math.abs(bounds.max.z))))return false
    for(const m of obstacles){
      if(m.fallen||!bounds.intersectsBox(m.bounds))continue
      const tree=m.geometry.boundsTree
      if(!inverse.has(m))inverse.set(m,m.matrixWorld.clone().invert())
      if(tree&&!tree.intersectsBox(box,local.multiplyMatrices(inverse.get(m),matrix)))continue
      if(!driving||!m.knockDown)return false
      hits.push(m)
    }
    return true
  }
  function distance(from,to){
    dir.subVectors(to,from)
    ray.far=dir.length()
    ray.set(from,dir.normalize())
    return ray.intersectObjects(nearby,false)[0]?.distance??Infinity
  }
  // Only stationary vehicles support the runner. Moving traffic keeps its
  // existing non-blocking behaviour while the player is on foot.
  const body=new T.BoxGeometry(),material=new T.MeshBasicMaterial({side:T.DoubleSide})
  function parkedSolids(pos,list){
    for(const v of vehicles){
      if(v.motion||(v.road&&!v.claimed)||v.driven||(pos.x-v.x)**2+(pos.z-v.z)**2>9**2)continue
      const m=v.collider??=new T.Mesh(body,material)
      const h=height(v)-.14
      m.scale.set(length(v)*2,h,width(v)*2)
      m.position.set(v.x,(v.y??0)+h/2,v.z)
      m.rotation.y=v.yaw
      m.updateMatrixWorld()
      list.push(m)
    }
  }
  function candidate(pos){
    if(car||pos.y>2.4)return null
    let best=null,min=5.5**2
    for(const v of vehicles){
      if(v.driven)continue
      const d=(v.x-pos.x)**2+(v.z-pos.z)**2
      if(d>=min)continue
      if(!best)refresh(pos)
      if(distance(point.copy(pos).setY(pos.y+1.25),target.set(v.x,1,v.z))!==Infinity)continue
      best=v
      min=d
    }
    return best
  }
  function enter(v,pos){
    if(!v||car)return
    car=v
    lateral=spinOut=kick=kickSide=cooldown=0
    speed=v.road&&!v.claimed&&!v.waiting?Math.min(v.cruise??v.road.speed,10):0
    if(v.motion){
      readVelocity(v.motion)
      moving.delete(v)
      v.motion=null
    }
    v.claimed=v.driven=true
    v.waiting=false
    heading=v.yaw
    boom=steer=slip=lookTime=lift=orbit=impact=0
    exiting=blocked=false
    pos.set(v.x,v.y??0,v.z)
    refresh(pos)
  }
  function leave(){
    if(car){car.driven=false;car.skidding=false}
    car=null
    speed=0
    exiting=blocked=false
  }
  function tryExit(pos){
    const c=Math.cos(car.yaw),s=Math.sin(car.yaw)
    for(const [a,b] of [[0,-1],[0,1],[-1,0],[1,0]]){
      const dx=a*(length(car)+.92),dz=b*(width(car)+.92)
      const x=car.x+c*dx+s*dz,z=car.z-s*dx+c*dz
      if(!clear(x,z,0,.39,.39,2.05))continue
      if(distance(point.copy(pos).setY(1),target.set(x,1,z))!==Infinity)continue
      if(vehicles.some(v=>v!==car&&(v.x-x)**2+(v.z-z)**2<(length(v)+.5)**2))continue
      pos.set(x,floor(x,z),z)
      leave()
      return
    }
    exiting=false
    blocked=true
  }
  function look(dx,dy){
    orbit-=dx*.003
    lift=clamp(lift+dy*.003,-.21,.74)
    lookTime=.82
  }
  function readVelocity(v){
    const c=Math.cos(car.yaw),s=Math.sin(car.yaw)
    speed=v.vx*c-v.vz*s
    lateral=v.vx*s+v.vz*c
    spinOut=v.spin
    slip=0
  }
  function playerVelocity(){
    const c=Math.cos(car.yaw-slip),s=Math.sin(car.yaw-slip)
    return {vx:c*speed+s*lateral,vz:-s*speed+c*lateral,spin:spinOut}
  }
  function react(a,b,motion,hit){
    const driver=world?.drivers.get(b)
    const other=b===car?playerVelocity():driver?.velocity()??b.motion??velocity(b)
    const closing=collide(a,b,motion,other,hit)
    if(!closing)return
    if(a===car){
      motion.spin-=motion.steering
      readVelocity(motion)
    }
    if(b===car)readVelocity(other)
    else if(driver)driver.receive(other,hit,closing)
    else{
      b.claimed=true
      b.waiting=false
      b.motion=other
      moving.add(b)
    }
    if(!world?.preview){
      for(const v of [a,b]){
        const front=(hit.x-v.x)*Math.cos(v.yaw)-(hit.z-v.z)*Math.sin(v.yaw)>0
        dent(v,closing,front)
      }
    }
    const severity=Math.min(1,hit.force/18)
    if(closing>2){
      for(const v of [a,b]){
        const c=Math.cos(v.yaw),s=Math.sin(v.yaw),sign=v===a?1:-1
        v.jolt={time:0,tilt:sign*severity*(c*hit.nx-s*hit.nz),roll:sign*severity*(s*hit.nx+c*hit.nz)}
      }
    }
    if((a===car||b===car)&&cooldown===0&&(closing>2||hit.scrape>6)){
      cooldown=.16
      kick=severity
      kickSide=Math.sin(car.yaw)*hit.nx+Math.cos(car.yaw)*hit.nz
      onCrash(hit,closing)
    }
  }

  // An oncoming car may initiate contact between two player steps.
  // Queuing traffic behind a stationary driver continues to yield.
  function incoming(v,proposed){
    if(!car||v.waiting||Math.abs(speed)<2)return
    const hit=contact(car,proposed)
    if(hit)react(car,v,playerVelocity(),hit)
  }
  const next={x:0,z:0,yaw:0,type:0}
  function move(v,motion,h,obstacles){
    const {vx,vz,spin}=motion
    if(!vx&&!vz&&!spin)return true
    next.type=v.type
    next.yaw=v.yaw+spin*h
    next.x=v.x+vx*h
    next.z=v.z+vz*h
    const traversable=()=>clear(next.x,next.z,next.yaw,length(v),width(v),height(v)+(v.y??0),true,obstacles)
    // Steering can swing the other end of the car into the obstacle.
    // Keep the translation when only the rotation is blocked.
    const attempt=(x,z,yaw)=>{
      next.x=x;next.z=z;next.yaw=yaw
      return traversable()
    }
    const x=next.x,z=next.z,yaw=next.yaw
    if(!traversable()&&!(spin&&attempt(x,z,v.yaw))){
      // Probe both slide directions. The larger component can be the
      // blocked one, especially when backing out of a corner.
      const slide=(tx,tz)=>attempt(tx,tz,yaw)||(spin&&attempt(tx,tz,v.yaw))
      const alongX=Math.abs(vx)>Math.abs(vz)
      const tryX=()=>Math.abs(vx)>.001&&slide(x,v.z)
      const tryZ=()=>Math.abs(vz)>.001&&slide(v.x,z)
      const slid=alongX?tryX()||tryZ():tryZ()||tryX()
      if(!slid)return false
      if(v===car){
        const normal=Math.abs(next.x===v.x?vx:vz)
        const tangent=Math.abs(next.x===v.x?vz:vx)
        // When wedged nearly parallel to a wall, let a slow scrape
        // straighten the bumper instead of digging the opposite end in.
        if(tangent<6&&normal<tangent*.32&&next.yaw===v.yaw){
          const axis=next.x===v.x?Math.PI/2:0
          const angle=v.yaw-axis
          const error=Math.atan2(Math.sin(2*angle),Math.cos(2*angle))*.5
          const aligned=v.yaw-clamp(error,-h*.65,h*.65)
          if(!attempt(next.x,next.z,aligned))attempt(next.x,next.z,v.yaw)
        }
        if(normal>tangent)impact=Math.max(impact,normal)
        speed*=Math.exp(-h*Math.min(30,1.3*normal/Math.max(.1,tangent)))
      }else{
        if(next.x===v.x)motion.vx=0
        if(next.z===v.z)motion.vz=0
        motion.spin*=.6
      }
    }
    for(const other of vehicles){
      if(v===other)continue
      if(Math.abs(next.x-other.x)>5||Math.abs(next.z-other.z)>5)continue
      const hit=contact(next,other)
      if(!hit)continue
      react(v,other,motion,hit)
      // Rounded bumper normals are for impulses only. Separate along the
      // actual shortest axis and recheck against the rest of the pileup.
      const tx=next.x,tz=next.z
      next.x-=hit.separateX*(hit.depth+.001)
      next.z-=hit.separateZ*(hit.depth+.001)
      const free=()=>!vehicles.some(b=>v!==b&&overlap(next,b))
      if(!traversable()||!free()){
        if(!attempt(tx,tz,v.yaw))return false
        for(let pass=0;pass<3;pass++){
          const normal={}
          if(!vehicles.some(b=>b!==v&&overlap(next,b,normal)))break
          next.x-=normal.nx*(normal.depth+.0001)
          next.z-=normal.nz*(normal.depth+.0001)
        }
        if(!traversable()||!free()){
          // Between a wall and a car, even the correction can point into
          // the wall. Take a clear component of the original step instead.
          const escape=(x,z)=>attempt(x,z,v.yaw)&&free()
          const escaped=(tx!==v.x&&escape(tx,v.z))||(tz!==v.z&&escape(v.x,tz))
          if(!escaped)return false
        }
      }
      break
    }
    if(hits.length&&!world?.preview){
      for(const prop of hits)prop.knockDown(Math.atan2(-vz,vx),Math.hypot(vx,vz))
      if(v===car)speed*=.91
      else{motion.vx*=.91;motion.vz*=.91}
    }
    v.x=next.x;v.z=next.z;v.yaw=next.yaw
    if(v===car)blocked=false
    return true
  }

  // Only cars knocked off their routes get independent rigid-body steps.
  // They finish sliding even when the player gets out or respawns.
  function stepTraffic(h){
    for(const v of moving){
      const m=v.motion
      // Refresh the local collision set before a fast slide can outrun it.
      if(!m.center||Math.abs(v.x-m.center.x)>3||Math.abs(v.z-m.center.z)>3){
        m.center=new T.Vector3(v.x,0,v.z)
        m.walls=scenery.filter(mesh=>!mesh.fallen&&mesh.bounds.distanceToPoint(m.center)<10)
        m.paving=ground.filter(mesh=>mesh.bounds.distanceToPoint(m.center)<8)
      }
      if(!move(v,m,h,m.walls)){
        m.vx*=-.14;m.vz*=-.14;m.spin*=.42
      }
      const drag=Math.max(0,1-h*(1.16+3.8/Math.max(.01,Math.hypot(m.vx,m.vz))))
      m.vx*=drag;m.vz*=drag;m.spin*=Math.exp(-3.1*h)
    }
  }
  function settleTraffic(dt){
    for(const v of moving){
      const m=v.motion
      if(!m.paving)continue
      v.skidding=Math.hypot(m.vx,m.vz)>5
      v.y=damp(v.y??0,floor(v.x,v.z,m.paving),26,dt)
      if(Math.hypot(m.vx,m.vz)<.1&&Math.abs(m.spin)<.09){
        v.motion=null
        moving.delete(v)
      }
    }
  }
  function advanceTraffic(dt){
    if(!moving.size||dt<=0)return
    const count=Math.ceil(dt*144)
    for(let i=0;i<count;i++)stepTraffic(dt/count)
    settleTraffic(dt)
  }
  function advance(dt,pos,held){
    refresh(pos)
    impact=0
    kick*=Math.exp(-dt*8)
    cooldown=Math.max(0,cooldown-dt)
    const throttle=(held('KeyW')||held('ArrowUp'))-(held('KeyS')||held('ArrowDown'))
    const turn=(held('KeyA')||held('ArrowLeft'))-(held('KeyD')||held('ArrowRight'))
    const brake=held('Space')||exiting
    const boost=held('ShiftLeft')||held('ShiftRight')
    const top=car.type===6?27:car.type===3||car.type===4?38:33
    const limit=boost?top*1.35:top
    const before=speed,initialYaw=car.yaw
    const count=Math.ceil(dt*144)
    for(let i=0;i<count;i++){
      const h=dt/count
      if(!world&&moving.size)stepTraffic(h)
      // Throttle plus handbrake keeps the rear loose through the corner.
      // Straight handbraking and automatic exit braking retain full force.
      const drift=brake&&!exiting&&turn&&throttle>0&&speed>9&&car.type!==4
      const goal=drift?Math.min(speed,17):brake?0:throttle<0?-11:throttle*limit
      const rate=exiting?61:drift?10:brake?35:!throttle?6:throttle*speed<0?29:boost?21:14
      speed+=clamp(goal-speed,-h*rate,h*rate)
      steer=damp(steer,turn,9,h)
      const spin=steer*clamp(speed/5,-1,1)*(drift?3.02:brake?2.68:2.01)/(1+Math.abs(speed)*.024)
      slip=damp(slip,spin*Math.min(1,Math.abs(speed)/14)*(drift ? .43:brake ? .34:.055),drift?5:brake?6:Math.abs(slip)>.18?4:10,h)
      lateral*=Math.exp(-h*(brake?7:4.2))
      spinOut*=Math.exp(-h*3.6)
      const angle=car.yaw-slip
      const motion={
        vx:speed*Math.cos(angle)+lateral*Math.sin(angle),
        vz:-speed*Math.sin(angle)+lateral*Math.cos(angle),
        spin:spin+spinOut,steering:spin
      }
      if(!move(car,motion,h,nearby)){
        impact=Math.max(impact,Math.hypot(speed,lateral))
        speed=slip=lateral=spinOut=0
      }
    }
    if(!world&&moving.size)settleTraffic(dt)
    if(!world?.preview&&dt>0){
      suspension(car,speed,(car.yaw-initialYaw)/dt,dt)
      if(impact>8&&cooldown===0){
        dent(car,impact,before>=0)
        cooldown=.24
      }
    }
    car.skidding=Math.abs(slip)>.22||Math.abs(lateral)>2.8||Math.abs(spinOut)>.65||(brake&&Math.abs(speed)>8)
    const front=Math.cos(car.yaw)*length(car)*.6,side=-Math.sin(car.yaw)*length(car)*.6
    const groundY=(floor(car.x+front,car.z+side)+floor(car.x-front,car.z-side))*.5
    car.y=damp(car.y??0,groundY,26,dt)
    pos.set(car.x,car.y,car.z)
    if(world?.preview)return
    trackCamera(dt)
    if(exiting&&Math.hypot(speed,lateral)<1)tryExit(pos)
  }

  function trackCamera(dt){
    boom=damp(boom,0,5,dt)
    heading=damp(heading,car.yaw,8,dt)
    lookTime-=dt
    if(lookTime<0){
      orbit=damp(Math.atan2(Math.sin(orbit),Math.cos(orbit)),0,4,dt)
      lift=damp(lift,0,4,dt)
    }
  }
  function camera(rear,reduced){
    const angle=heading+orbit+(rear?Math.PI:0)
    const c=Math.cos(angle),s=Math.sin(angle)
    const rush=reduced?0:Math.min(1,Math.abs(speed)/42)
    focus.set(car.x,(car.y??0)+height(car)+.55,car.z)
    // Swing the boom up around walls instead of placing the camera inside
    // a facade. Keeping the focus over the roof also clears parked vans.
    const reach=7.65+1.1*rush
    let pitch=Math.min(1.4,.3+lift+boom)
    for(;;){
      const radius=Math.cos(pitch)*reach
      eye.set(car.x-c*radius,focus.y+reach*Math.sin(pitch),car.z+s*radius)
      const hit=distance(focus,eye)
      if(hit===Infinity)break
      if(pitch>1.28){
        eye.copy(focus).addScaledVector(dir,Math.max(.05,hit-.45))
        break
      }
      boom+=.14
      pitch+=.14
    }
    target.set(car.x+c*2,1.25+(car.y??0),car.z-s*2)
    const recoil=reduced?0:kick
    eye.x+=s*kickSide*recoil*.36
    eye.z+=c*kickSide*recoil*.36
    eye.y+=recoil*.24
    return {position:eye.toArray(),target:target.toArray(),fov:69+11*rush+(reduced?0:4*Math.min(1,Math.abs(slip)*1.6))+recoil*3}
  }
  function status(){
    if(exiting)return 'STOPPING'
    if(blocked)return 'EXIT BLOCKED'
    const gear=speed<-.25?'R':'D'
    return names[car.type].toUpperCase()+'  /  '+gear+'   '+Math.round(Math.abs(speed)*3.6)+' KM/H'
  }
  return {
    parkedSolids,candidate,enter,leave,advance,advanceTraffic,incoming,camera,look,status,
    clearPass(v){
      return clear(v.x,v.z,v.yaw,length(v)+.15,width(v)+.15,height(v),false,scenery)
    },
    requestExit(){exiting=true},
    velocity:playerVelocity,
    receive(motion,hit,closing){
      readVelocity(motion)
      if(closing>2)onCrash(hit,closing)
    },
    motionState(){
      const {x,y,z,yaw}=car
      return {x,y:y??0,z,yaw,speed,lateral,spinOut,steer,slip}
    },
    restoreMotion(state,pos){
      const {x,y,z,yaw}=state
      Object.assign(car,{x,y,z,yaw})
      pos.set(x,y,z)
      speed=state.speed
      lateral=state.lateral
      spinOut=state.spinOut
      steer=state.steer
      slip=state.slip
      exiting=state.exiting
    },
    follow(dt,state,localSpeed=state.speed){
      speed=localSpeed
      slip=state.drive?.slip??0
      exiting=state.exiting
      blocked=state.blocked
      kick*=Math.exp(-dt*8)
      trackCamera(dt)
    },
    shake(strength){kick=Math.min(1,strength/18)},
    get exiting(){return exiting},get blocked(){return blocked},
    get drift(){return speed>8&&Math.abs(slip)>.22},get car(){return car},get speed(){return speed},get impact(){return impact}
  }
}

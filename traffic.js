import {lane} from './routes.js'
import {overlap,length,width} from './collisions.js'

const distance2=(a,b)=>(a.x-b.x)**2+(a.z-b.z)**2
const pointAt=(car,time)=>lane(car.road,car.phase+(time-car.delay)/car.period)

// Never reclaim an occupied or sliding vehicle. Leave both the pickup
// and its destination alone while nearby players could be using them.
function recover(car,vehicles,viewers,time){
  if(!viewers.length||car.driven||car.motion||time-car.stillSince<12)return
  const target=car.home?{...car.home,type:car.type}:pointAt(car,time)
  if(viewers.some(p=>distance2(car,p)<125**2||distance2(target,p)<125**2))return
  if(vehicles.some(v=>v!==car&&(car.home?overlap(target,v):distance2(target,v)<81)))return
  Object.assign(car,target,{claimed:false,y:0,nose:0,tail:0,suspension:null,waiting:false,stillSince:undefined})
}

// A smooth lane change, a straight section beside the obstacle, then
// the reverse curve. Keep the steering tangent to the path at both ends.
function steer(p,pass){
  const along=(p.x-pass.x)*pass.c-(p.z-pass.z)*pass.s
  const t=Math.min(1,Math.max(0,(pass.span-Math.abs(along))/(pass.span-4)))
  const offset=pass.side*t*t*(3-2*t)
  p.x+=pass.s*offset
  p.z+=pass.c*offset
  p.yaw+=Math.atan(Math.sign(along)*pass.side*6*t*(1-t)/(pass.span-4))
  return along>=pass.span
}

function planPass(car,gap,lateral,extent,vehicles,time,clear){
  const c=Math.cos(car.yaw),s=Math.sin(car.yaw)
  const pass={x:car.x+c*gap,z:car.z-s*gap,c,s,span:gap}
  // Try the side with more space first. Check the full return to the
  // lane against the real street geometry before committing to a turn.
  for(const sign of lateral>0?[-1,1]:[1,-1]){
    pass.side=sign*Math.max(2.4,width(car)+extent+.58+sign*lateral)
    for(let i=1;i<=100;i++){
      const p=pointAt(car,time+i*.04)
      if(Math.cos(p.yaw-car.yaw)<.9999)break
      const done=steer(p,pass)
      p.type=car.type
      if(vehicles.some(v=>v!==car&&overlap(p,v))||!clear(p))break
      if(done)return pass
    }
  }
}

// Measure spacing in the car's own frame. Slow before reaching a queue
// and let each follower accelerate as a gap opens ahead of it.
function pace(car,vehicles,time,clear){
  if(car.pass)return .53
  const c=Math.cos(car.yaw),s=Math.sin(car.yaw)
  let target=1
  for(const v of vehicles){
    if(v===car||(!v.claimed&&v.road!==car.road)||distance2(car,v)>32**2)continue
    const dx=v.x-car.x,dz=v.z-car.z,gap=dx*c-dz*s
    if(gap<=0)continue
    const lateral=dx*s+dz*c,angle=v.yaw-car.yaw
    const extent=width(v)*Math.abs(Math.cos(angle))+length(v)*Math.abs(Math.sin(angle))
    if(Math.abs(lateral)>width(car)+extent+.2)continue
    if(v.claimed){
      if(v.stillSince===undefined||time-v.stillSince<.25)continue
      if(clear&&gap>=10&&gap<=15&&time-v.stillSince>(v.driven?3:9)&&time>=(car.retryAt??0)){
        car.retryAt=time+.75
        car.pass=planPass(car,gap,lateral,extent,vehicles,time,clear)
        if(car.pass)return .53
      }
      target=Math.min(target,Math.max(0,(gap-12)/14))
    }else{
      target=Math.min(target,Math.max(0,(gap-length(car)-length(v)-1.8)/12))
    }
  }
  return target<.04?0:target
}

// The title runs locally. During play only the shared server advances cars.
export function advanceFleet(vehicles,fleet,dt,time,viewers,incoming,clear){
  let disturbed=false
  for(const car of vehicles){
    if(!car.claimed)continue
    disturbed=true
    car.pass=null
    car.pace=undefined
    if(car.motion||car.driven!==car.wasDriven||car.stillSince===undefined||distance2(car,car.stillAt)>.12**2){
      car.wasDriven=car.driven
      car.stillSince=time
      car.stillAt={x:car.x,z:car.z}
    }
    recover(car,vehicles,viewers,time)
  }
  const check=disturbed||fleet.some(v=>v.delay>0)
  for(const car of fleet){
    if(car.claimed)continue
    const target=check?pace(car,vehicles,time-dt,clear):1
    const rate=Math.min(target,(car.pace??1)+dt*4/car.road.speed)
    const p=pointAt(car,time-dt*(1-rate))
    const done=car.pass&&steer(p,car.pass)
    p.type=car.type
    const blocker=check&&vehicles.find(v=>v!==car&&overlap(p,v))
    if(blocker?.driven)incoming?.(car,p)
    if(car.claimed)continue
    car.pace=blocker?0:rate
    car.delay+=dt*(1-car.pace)
    car.waiting=car.pace===0
    if(dt>0)car.cruise=blocker?0:Math.min(car.road.speed,Math.hypot(p.x-car.x,p.z-car.z)/dt)
    if(!blocker){
      car.x=p.x;car.z=p.z;car.yaw=p.yaw
      if(done)car.pass=null
    }
  }
}

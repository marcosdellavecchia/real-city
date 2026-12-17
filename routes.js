// Lane centerlines surveyed against the street mesh. Each point is the
// intersection of two straights, with an optional turning radius in metres.
export const routes=[
  circuit(13,14,[[-162,-241],[172,-241],[172,-288],[-162,-288]]),
  circuit(17,14,[[-112,-230],[-112,-99],[-53,-99],[-53,-51],[-4,-51],[-4,60],[172,60],[172,262],[289.5,262],[289.5,-230]]),
  circuit(6,12,[[283,-43],[220,-43],[220,172],[283,172]]),
  circuit(7,13,[[-288,58],[-288,288,18],[-116,288],[-116,58]]),
  circuit(7,13,[[268,269],[-60,269],[-60,288],[268,288]]),
  circuit(10,16,[[-296,-296,26],[296,-296,26],[296,296,26],[-296,296,26]])
]

function circuit(count,speed,points){
  const parts=[]
  let period=0
  // Trim each incoming/outgoing straight to the tangent points of a
  // quarter circle. The tighter the corner, the lower its cruising speed.
  const corners=points.map(([x,z,r=8],i)=>{
    const [a,b]=points[(i+points.length-1)%points.length]
    const [c,d]=points[(i+1)%points.length]
    const dx=Math.sign(x-a),dz=Math.sign(z-b)
    const nx=Math.sign(c-x),nz=Math.sign(d-z)
    return {x:x-r*dx,z:z-r*dz,endX:x+r*nx,endZ:z+r*nz,r,
      yaw:Math.atan2(-dz,dx),sign:dz*nx-dx*nz,speed:Math.sqrt(r*5)}
  })
  function add(part,duration){
    parts.push({...part,start:period})
    period+=duration
  }
  corners.forEach((corner,i)=>{
    const next=corners[(i+1)%corners.length]
    const {endX:x,endZ:z,r,speed:v}=corner
    add(corner,Math.PI*r/(2*v))
    const length=Math.hypot(next.x-x,next.z-z)
    if((next.x-x)*Math.cos(next.yaw)-(next.z-z)*Math.sin(next.yaw)<=0||!corner.sign)
      throw new Error('Invalid traffic corner')
    // Equal time spent braking and accelerating, even on short links.
    const ramp=Math.min(1.7,length/(2*speed))
    const up=(speed+v)*ramp/2,down=(speed+next.speed)*ramp/2
    add({x,z,yaw:next.yaw,length,ramp,up,v,endSpeed:next.speed},
      2*ramp+(length-up-down)/speed)
  })
  return {count,speed,period,parts}
}

export function lane(road,phase){
  const {parts,speed,period}=road
  const time=(phase-Math.floor(phase))*period
  let index=parts.length-1
  while(index&&parts[index].start>time)index--
  const part=parts[index]
  const {x,z,yaw,r,sign,ramp,up,v}=part
  const t=time-part.start
  if(r){
    const angle=yaw+sign*t*part.speed/r
    return {x:x+sign*r*(Math.sin(angle)-Math.sin(yaw)),
      z:z+sign*r*(Math.cos(angle)-Math.cos(yaw)),yaw:angle}
  }
  const left=(parts[index+1]?.start??period)-time
  const accel=(a,s)=>a*s+(speed-a)*s*s/(2*ramp)
  const distance=t<ramp?accel(v,t):left<ramp?part.length-accel(part.endSpeed,left):up+(t-ramp)*speed
  return {x:x+distance*Math.cos(yaw),z:z-distance*Math.sin(yaw),yaw}
}

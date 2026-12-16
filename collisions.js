// Local +X is forward. Mass is in tonnes and yaw is about world +Y.
export const length=v=>v.type===4?1.47:2.24
export const width=v=>v.type===4 ? .46:1.08
const tonnes=[1.48,1.8,2.55,1.36,.42,1.74,2.86]
const mass=v=>tonnes[v.type]
const inertia=v=>mass(v)*(length(v)**2+width(v)**2)/3
const clamp=(v,limit)=>Math.max(-limit,Math.min(limit,v))

// Separating axes for two oriented footprints. The traffic queue only
// needs the boolean. The impulse solver also needs the shallowest axis.
export function overlap(a,b,out){
  const x=b.x-a.x,z=b.z-a.z
  if(x*x+z*z>26)return false
  const c=Math.abs(Math.cos(a.yaw-b.yaw)),s=Math.abs(Math.sin(a.yaw-b.yaw))
  let depth=Infinity
  for(const v of [a,b]){
    const other=v===a?b:a
    const f=Math.cos(v.yaw),r=Math.sin(v.yaw)
    const along=x*f-z*r,across=x*r+z*f
    const end=length(v)+length(other)*c+width(other)*s-Math.abs(along)
    const side=width(v)+width(other)*c+length(other)*s-Math.abs(across)
    if(end<=0||side<=0)return false
    if(out&&Math.min(end,side)<depth){
      depth=Math.min(end,side)
      const sign=(end<side?along:across)<0?-1:1
      out.nx=sign*(end<side?f:r)
      out.nz=sign*(end<side?-r:f)
    }
  }
  if(out)out.depth=depth
  return true
}

// Midpoint of the shared bumper/door patch along the contact tangent.
// A clipping corner should produce a lever arm, a centred hit should not.
function projection(v,x,z){
  const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
  return Math.abs(x*c-z*s)*length(v)+Math.abs(x*s+z*c)*width(v)
}
export function contact(a,b){
  const result={}
  if(!overlap(a,b,result))return null
  const {nx,nz,depth}=result
  result.separateX=nx
  result.separateZ=nz
  const ta=projection(a,-nz,nx),tb=projection(b,-nz,nx)
  const offset=(b.z-a.z)*nx-(b.x-a.x)*nz
  const t=(Math.max(-ta,offset-tb)+Math.min(ta,offset+tb))*.5
  const normal=projection(a,nx,nz)-depth*.5
  result.x=a.x+normal*nx-t*nz
  result.z=a.z+normal*nz+t*nx
  // Round off parallel bumper corners for the impulse only. The full
  // footprint still separates the cars, even at a very shallow angle.
  if(Math.abs(Math.sin(a.yaw-b.yaw))<.18){
    const c=Math.cos(a.yaw),s=Math.sin(a.yaw)
    const across=(b.x-a.x)*s+(b.z-a.z)*c
    const along=(b.x-a.x)*c-(b.z-a.z)*s
    const inset=width(a)+width(b)-Math.abs(across)
    const gap=length(a)+length(b)-Math.abs(along)
    if(inset<.72&&gap<.45){
      const angle=Math.min(1,Math.max(0,1-inset/.72))*1.53
      const front=Math.sign(along)*Math.cos(angle),side=Math.sign(across)*Math.sin(angle)
      result.nx=c*front+s*side
      result.nz=-s*front+c*side
    }
  }
  return result
}

export function velocity(v){
  const speed=v.road&&!v.claimed&&!v.waiting?(v.cruise??v.road.speed):0
  return {vx:speed*Math.cos(v.yaw),vz:-speed*Math.sin(v.yaw),spin:0}
}

// Equal and opposite impulses at the impact point. Include rotational
// velocity at each bumper and limit friction to preserve a glancing slide.
export function collide(a,b,va,vb,hit){
  const {nx,nz,x,z}=hit
  const ax=x-a.x,az=z-a.z,bx=x-b.x,bz=z-b.z
  const ma=mass(a),mb=mass(b),ia=inertia(a),ib=inertia(b)
  function relative(dx,dz){
    return (va.vx-vb.vx+va.spin*az-vb.spin*bz)*dx+
           (va.vz-vb.vz-va.spin*ax+vb.spin*bx)*dz
  }
  function impulse(dx,dz,change,limit){
    const ra=az*dx-ax*dz,rb=bz*dx-bx*dz
    const j=clamp(change/(1/ma+1/mb+ra*ra/ia+rb*rb/ib),limit)
    va.vx-=j*dx/ma;va.vz-=j*dz/ma
    vb.vx+=j*dx/mb;vb.vz+=j*dz/mb
    va.spin=clamp(va.spin-j*ra/ia,4.2)
    vb.spin=clamp(vb.spin+j*rb/ib,4.2)
    return j
  }
  const closing=relative(nx,nz)
  if(closing<=0)return 0
  hit.scrape=Math.abs(relative(-nz,nx))
  const restitution=Math.min(.21,closing*.015)
  const j=impulse(nx,nz,closing*(1+restitution),Infinity)
  impulse(-nz,nx,relative(-nz,nx),j*.28)
  hit.force=j
  return closing
}

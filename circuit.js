import * as T from 'three'
import {routes,lane} from './routes.js'

// Fixed gates across the straightaways of the first traffic loop. The
// normal points along the race direction. Only forward crossings count.
export const circuit=[
  [-15,-241,1,0,'Start','Head east'],
  [115,-241,1,0,'East straight','Left in 50 m'],
  [172,-264,0,-1,'East bend','Keep turning left'],
  [123,-288,-1,0,'Outer ring','Boost on the straight'],
  [-107,-288,-1,0,'West straight','Left in 50 m'],
  [-162,-264,0,1,'West bend','Keep turning left'],
  [-116,-241,1,0,'Home stretch','Full throttle'],
  [-15,-241,1,0,'Finish','Cross the line']
].map(([x,z,nx,nz,label,hint])=>({x,y:0,z,nx,nz,label,hint}))

export const track=Array.from({length:361},(_,i)=>lane(routes[0],i/360))

export function throughGate(a,b,g){
  const before=(a.x-g.x)*g.nx+(a.z-g.z)*g.nz
  const after=(b.x-g.x)*g.nx+(b.z-g.z)*g.nz
  if(before>=0||after<0||a.distanceToSquared(b)>225)return false
  const t=-before/(after-before)
  const x=a.x+(b.x-a.x)*t-g.x,z=a.z+(b.z-a.z)*t-g.z
  return Math.abs(x*g.nz-z*g.nx)<8&&Math.abs(a.y+(b.y-a.y)*t)<2
}

export function raceArch(model){
  const amber=new T.Color(3.6,1.28,.075),white=new T.Color(2.6,3.6,4.2)
  const geometry=model(box=>{
    for(const s of [-1,1]){
      box(s*8,2.7,0,.32,5.4,.46,0x172646)
      box(s*8,2.7,0,.36,5.35,.22,amber)
      for(let i=0;i<4;i++)box(s*8,.5+i*.42,0,.4,.16,.48,white)
      for(let i=0;i<3;i++)box(s*.92,.095,-2-2*i,2.1,.065,.24,amber,s*.43)
    }
    box(0,5.42,0,16.4,.54,.44,0x0a172b)
    box(0,5.14,0,16.5,.13,.48,amber)
    for(let i=-15;i<=15;i++)box(i*.5,5.38+(i%2===0?.12:-.12),0,.48,.22,.47,white)
    box(0,.09,0,16,.05,.22,amber)
  })
  return new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true}))
}

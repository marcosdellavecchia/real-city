import {routes,lane} from './routes.js'
import {insideRoad} from './perimeter.js'

// Three-metre cells cover the same footprint as the perimeter road.
// A tower can have several stacked meshes. Only use its street-level shell.
export function footprints(solids){
  return solids.filter(m=>m.bounds.min.y<2&&m.bounds.max.y>3&&
    (/Windows|InsideFront|InsideBG/.test(m.material.name)||!m.material.name&&!m.knockDown))
    .map(({bounds:{min,max}})=>({x:min.x,z:min.z,w:max.x-min.x,d:max.z-min.z,h:max.y}))
}

const size=201,step=3,count=size*size
const meters=i=>(i-100)*step
const grid=x=>Math.min(200,Math.max(0,Math.round(x/step)+100))
const point=i=>({x:meters(i%size),z:meters(Math.floor(i/size))})
export function streetPlanner(blocks){
  const solid=new Uint8Array(count),parent=new Int32Array(count),queue=new Int32Array(count)
  for(let i=0;i<count;i++){
    const p=point(i)
    if(!insideRoad(p.x,p.z))solid[i]=1
  }
  for(const b of blocks){
    for(let z=grid(b.z-2);z<=grid(b.z+b.d+2);z++)
      for(let x=grid(b.x-2);x<=grid(b.x+b.w+2);x++)solid[z*size+x]=1
  }
  // Surveyed traffic lanes pass through some multi-tower bounding boxes.
  for(const route of routes)for(let k=0;k<1200;k++){
    const p=lane(route,k/1200)
    const x=grid(p.x),z=grid(p.z)
    for(let j=z-1;j<=z+1;j++)for(let i=x-1;i<=x+1;i++)
      if(insideRoad(meters(i),meters(j)))solid[j*size+i]=0
  }
  const offsets=[1,-1,size,-size,size+1,size-1,-size+1,-size-1]
  function nearest(p){
    const i=grid(p.z)*size+grid(p.x)
    if(!solid[i])return i
    let best=-1,d=Infinity
    for(let j=0;j<count;j++){
      if(solid[j])continue
      const cost=(meters(j%size)-p.x)**2+(meters(Math.floor(j/size))-p.z)**2
      if(cost<d){best=j;d=cost}
    }
    return best
  }
  // Flood from the chosen destination once. Rerouting while driving is
  // just a walk along the cached predecessor chain.
  let destination
  function build(goal){
    destination=goal
    parent.fill(-1)
    const root=nearest(goal)
    if(root<0)return
    queue[0]=parent[root]=root
    let tail=1
    for(let head=0;head<tail;head++){
      const i=queue[head]
      for(const offset of offsets){
        const j=i+offset
        if(j<0||j>=count||solid[j]||parent[j]>=0)continue
        const dx=j%size-i%size
        if(Math.abs(dx)>1||solid[i+dx]||solid[j-dx])continue
        parent[j]=i
        queue[tail++]=j
      }
    }
  }
  // Exclude enclosed courtyards from candidate stops.
  build({x:0,z:-296})
  for(let i=0;i<count;i++)if(parent[i]<0)solid[i]=1
  return (from,goal)=>{
    if(destination!==goal)build(goal)
    let i=nearest(from)
    if(i<0||parent[i]<0)return []
    const path=[point(i)]
    let last=0
    while(parent[i]!==i){
      if(last&&parent[i]-i!==last)path.push(point(i))
      last=parent[i]-i
      i=parent[i]
    }
    if(last)path.push(point(i))
    return path
  }
}

export function relative(p,origin,yaw){
  const dx=p.x-origin.x,dz=p.z-origin.z
  return [dx*Math.cos(yaw)-dz*Math.sin(yaw),dx*Math.sin(yaw)+dz*Math.cos(yaw)]
}

// The final dashed leg is vertical access, not a drivable shortcut.
export function directions(path,pos,goal,yaw,driving){
  const distance=p=>Math.hypot(p.x-pos.x,p.z-pos.z)
  if(!path.length)return ''
  const next=path.find(p=>distance(p)>7)
  if(!next)return goal.place+'  /  '+(driving?'EXIT & CLIMB':'CLIMB')+'  ↑ '+Math.round(goal.y-pos.y)+' M'
  const [x,y]=relative(next,pos,yaw)
  const arrow='↑↗→↘↓↙←↖'[(8+Math.round(Math.atan2(x,-y)*4/Math.PI))%8]
  return goal.place+'   '+arrow+' '+Math.round(distance(next))+' M   ·   '+(next===path.at(-1)?'ROOF ACCESS':'NEXT TURN')
}

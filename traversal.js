import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {model} from './city-life.js'

// Surveyed clear spans in the landing GLB. Heights include the parapets
// at either end. Leave a small lip so the deck never fights the roof.
export const crossings=[
  [[-41,54.2,-255],[-41,64.35,-185]],
  [[-30,64.35,-187],[9,63.65,-187]],
  [[30,64.15,-190],[30,57.25,-259]],
  [[8,66.68,6],[8,59.91,-38]],
  [[192,63.65,-17],[240,63.65,-17]],
  [[125,63.85,127],[125,66.68,94]],
  [[-122,20.94,142],[-79,23.2,142]]
]
export const lines=[
  [[-46,53.18,-260],[-46,82,-172]],
  [[31,61.91,-182],[-64,99.31,-210]],
  [[-202,65.39,-205],[-146,55.3,-264]],
  [[185,66.35,-10],[103,128.03,72]],
  [[98,128.16,75],[-12,152.69,36]],
  [[-129,20,137],[-46,43.8,200]]
].map(pair=>pair.map(point=>new T.Vector3(...point)))

const blue=new T.Color(.03,.47,3.4),ice=new T.Color(.48,2.8,3.6)
const steel=0x48648c,carbon=0x152542
const cableHeight=3.25

export function installCrossings(scene,solids){
  const frames=[],glass=[]
  const trim=new T.MeshBasicMaterial({vertexColors:true})
  const barrier=new T.MeshBasicMaterial({side:T.DoubleSide})
  function solid(matrix,x,y,z,w,h,d){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),barrier)
    mesh.position.set(x,y,z)
    mesh.applyMatrix4(matrix)
    mesh.updateMatrixWorld()
    mesh.bounds=new T.Box3().setFromObject(mesh)
    solids.push(mesh)
  }
  function span(a,b){
    const delta=b.clone().sub(a)
    const pose=new T.Object3D()
    pose.position.lerpVectors(a,b,.5)
    pose.rotation.set(-Math.atan2(delta.y,Math.hypot(delta.x,delta.z)),Math.atan2(delta.x,delta.z),0,'YXZ')
    pose.updateMatrix()
    return [pose.matrix,delta.length()]
  }
  for(const pair of crossings){
    const [matrix,len]=span(...pair.map(p=>new T.Vector3(...p)))
    const count=Math.ceil(len/3.5)
    solid(matrix,0,-.16,0,3.36,.32,len)
    glass.push(new T.PlaneGeometry(2.42,len).rotateX(-Math.PI/2).applyMatrix4(matrix))
    frames.push(model(box=>{
      // Bearing blocks seat the raised span on the existing roof at each end.
      for(const z of [-1,1]){
        for(const side of [-1,1]){
          box(side*1.39,-1.43,z*(len/2-.34),.44,2.32,.57,steel)
          box(side*1.39,-.53,z*(len/2-.34),.47,.11,.6,blue)
        }
      }
      for(const side of [-1,1]){
        const x=side*1.56
        solid(matrix,x,.51,0,.1,1.02,len)
        box(side*1.44,-.21,0,.5,.46,len,carbon)
        box(side*1.7,-.16,0,.06,.1,len,blue)
        box(side*1.24,.03,0,.08,.04,len,blue)
        box(x,1,0,.14,.13,len,steel)
        box(x,1.075,0,.075,.025,len,ice)
        box(x,.51,0,.055,.052,len,steel)
        for(let i=0;i<=count;i++){
          const z=len*(i/count-.5)
          box(x,.5,z,.13,1,.14,steel)
          box(x-side*.071,.8,z,.02,.17,.08,blue)
        }
      }
      for(let i=0;i<=count;i++){
        const z=len*(i/count-.5)
        box(0,-.09,z,2.45,.2,.15,steel)
        for(const side of [-1,1])box(side*.98,.015,z,.28,.014,.055,ice)
      }
    }).applyMatrix4(matrix))
  }
  const identity=new T.Matrix4()
  // Approach steps over the starting roof's parapet.
  frames.push(model(box=>{
    for(let i=0;i<4;i++){
      const y=53.3+i*.26,z=-257.45+i*.7
      box(-41,y,z,3.04,.24,.72,steel)
      box(-41,y+.11,z-.36,2.7,.024,.03,blue)
      solid(identity,-41,y,z,3.04,.24,.72)
    }
    // Cantilevered platform, level with the moving car roofs.
    solid(identity,-46,81.78,-172.45,21,.44,4.5)
    box(-46,81.78,-172.45,21,.44,4.5,carbon)
    for(const s of [-1,1]){
      box(-46,82.02,-172.45+s*2.1,21,.04,.1,blue)
      box(-46+s*8,79.96,-172.45,.44,3.62,.42,steel)
      box(-46+s*8,78,-170.7,.45,.35,4,steel)
    }
    for(let i=-10;i<=10;i++)box(-46+i,82.015,-170.7,.42,.025,.3,ice,.36)
  }))
  for(const pair of lines){
    const [matrix,len]=span(...pair)
    matrix.elements[13]+=cableHeight
    frames.push(model(box=>{
      box(0,0,0,.092,.1,len,carbon)
      box(0,-.058,0,.06,.024,len,blue)
      for(let i=1;i<len-1;i+=6)box(0,0,i-len/2,.13,.14,.39,ice)
    }).applyMatrix4(matrix))
    const flat=pair[1].clone().sub(pair[0])
    const angle=Math.atan2(flat.x,flat.z)
    for(const origin of pair){
      const pose=new T.Matrix4().makeRotationY(angle).setPosition(origin)
      frames.push(model((box,disc,add)=>{
        disc(0,.05,0,1.18,.1,carbon)
        add(new T.RingGeometry(.86,1.04,48).rotateX(-Math.PI/2),0,.11,0,ice)
        for(const s of [-1,1]){
          box(s*1.15,1.65,0,.16,3.3,.2,steel)
          box(s*1.05,1.8,0,.055,2.96,.11,blue)
          box(s*1.15,3.38,0,.19,.32,.22,ice)
        }
        box(0,cableHeight,0,2.36,.15,.24,carbon)
        box(0,cableHeight-.16,0,.64,.18,.36,ice)
      }).applyMatrix4(pose))
    }
  }
  const structure=new T.Mesh(mergeGeometries(frames),trim)
  structure.name='Skybridge frames and zip stations'
  const panels=new T.Mesh(mergeGeometries(glass),new T.MeshBasicMaterial({
    color:0x438dca,side:T.DoubleSide,transparent:true,opacity:.31,depthWrite:false
  }))
  panels.name='Skybridge glass'
  scene.add(structure,panels)
}

// A swivelling grip follows the hands while the player looks around.
export function installGrip(scene){
  const grip=new T.Mesh(model((box,disc)=>{
    box(0,1.975,-.21,.59,.046,.048,carbon)
    for(const side of [-1,1]){
      box(side*.285,1.975,-.21,.035,.067,.07,ice)
      box(side*.165,1.975,-.21,.152,.056,.06,steel)
    }
    box(0,2.01,-.105,.04,.044,.24,steel)
    disc(0,2.085,0,.075,.11,carbon)
    disc(0,2.063,0,.079,.028,blue)
  }),new T.MeshBasicMaterial({vertexColors:true}))
  grip.visible=false
  grip.name='Zipline trolley'
  scene.add(grip)
  return (pos,yaw,engagement)=>{
    grip.visible=engagement>.01
    grip.rotation.y=yaw
    grip.position.copy(pos)
    grip.position.y+=1.16*(1-engagement)
  }
}

// Powered trolleys ease in from the player's actual position at either end.
export function createZip(){
  let start,end,time,duration,active=false
  let engagement=0
  const entry=new T.Vector3(),delta=new T.Vector3()
  function nearby(pos){
    for(const pair of lines)for(const station of pair){
      if(Math.abs(pos.y-station.y)<1.9&&Math.hypot(pos.x-station.x,pos.z-station.z)<2.6)
        return [station,pair[0]===station?pair[1]:pair[0]]
    }
  }
  function begin(pos){
    const pair=nearby(pos)
    if(!pair||active)return false
    start=pair[0];end=pair[1]
    entry.copy(pos)
    delta.subVectors(end,start)
    duration=delta.length()/34+.36
    time=engagement=0
    active=true
    return true
  }
  function advance(dt,pos,vel){
    const last=time
    time=Math.min(duration,time+dt)
    const ramp=.36
    const travel=t=>t<ramp?t*t/(2*ramp):t>duration-ramp?
      duration-ramp-(duration-t)**2/(2*ramp):t-ramp/2
    const fraction=travel(time)/(duration-ramp)
    engagement=T.MathUtils.smoothstep(time,0,ramp)*T.MathUtils.smoothstep(duration-time,0,ramp)
    pos.lerpVectors(start,end,fraction)
    pos.y+=engagement*1.16+.12
    pos.lerp(entry,1-T.MathUtils.smoothstep(time,0,.26))
    vel.copy(delta).multiplyScalar((travel(time)-travel(last))/((duration-ramp)*Math.max(dt,.0001)))
    if(time>=duration){active=false;vel.setScalar(0)}
  }
  return {nearby,begin,advance,get active(){return active},get engagement(){return engagement},release(){active=false;engagement=0}}
}

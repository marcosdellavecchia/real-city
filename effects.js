import * as T from 'three'

// One short-lived batch for all contact sparks, and one fixed ring of
// fading tire marks. The impact point comes from the collision solver.
export function installCrashEffects(scene){
  const sparks=new T.InstancedMesh(new T.BoxGeometry(1,1,1),
    new T.MeshBasicMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending}),36)
  const tracks=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({color:0x040b17,transparent:true,depthWrite:false,opacity:.49}),144)
  sparks.name='Contact sparks'
  tracks.name='Skid marks'
  for(const batch of [sparks,tracks]){
    batch.visible=batch.frustumCulled=false
    batch.instanceMatrix.setUsage(T.DynamicDrawUsage)
    scene.add(batch)
  }
  const flecks=[],marks=[]
  const pose=new T.Object3D(),last=new Map()
  const amber=new T.Color(3.4,.94,.18),hot=new T.Color(4,2.9,1.1)
  let index=0
  function burst(hit,speed,y){
    const count=Math.min(28,Math.floor(speed*.8+hit.scrape*.3))
    for(let i=0;i<count;i++){
      const tangent=(Math.random()-.5)*14,normal=Math.random()*5
      if(flecks.length>=sparks.instanceMatrix.count)flecks.shift()
      flecks.push({x:hit.x,y:y+.5+Math.random()*.38,z:hit.z,
        dx:hit.nx*normal-hit.nz*tangent,dy:Math.random()*5,dz:hit.nz*normal+hit.nx*tangent,
        life:.19+Math.random()*.33})
    }
  }
  function skid(v){
    const prev=last.get(v)
    if(prev){
      const dx=v.x-prev.x,dz=v.z-prev.z,len=Math.hypot(dx,dz)
      if(len<.21)return
      if(len<3){
        for(const s of v.type===4?[0]:[-1,1]){
          marks[index]={x:v.x-dx*.5+s*.87*Math.sin(v.yaw),z:v.z-dz*.5+s*.87*Math.cos(v.yaw),
            y:(v.y??0)+.063,angle:Math.atan2(-dz,dx),length:len+.04,life:2.6}
          index=(index+1)%tracks.instanceMatrix.count
        }
      }
    }
    last.set(v,{x:v.x,z:v.z})
  }
  function update(dt,vehicles){
    for(const v of vehicles){
      if(v.skidding)skid(v)
      else last.delete(v)
    }
    sparks.count=tracks.count=0
    for(let i=flecks.length-1;i>=0;i--){
      const p=flecks[i]
      p.life-=dt
      p.dy-=17*dt
      p.x+=dt*p.dx;p.z+=dt*p.dz;p.y+=dt*p.dy
      if(p.life<0||p.y<.035){flecks.splice(i,1);continue}
      pose.position.set(p.x,p.y,p.z)
      pose.rotation.set(0,Math.atan2(-p.dz,p.dx),Math.atan2(p.dy,Math.hypot(p.dx,p.dz)),'YXZ')
      pose.scale.set(p.life*.56,.024,.024)
      pose.updateMatrix()
      sparks.setColorAt(sparks.count,p.life>.27?hot:amber)
      sparks.setMatrixAt(sparks.count++,pose.matrix)
    }
    for(const m of marks){
      m.life=Math.max(0,m.life-dt)
      if(m.life<=0)continue
      pose.position.set(m.x,m.y,m.z)
      pose.rotation.set(0,m.angle,0)
      pose.scale.set(m.length,1,.21*Math.min(1,m.life))
      pose.updateMatrix()
      tracks.setMatrixAt(tracks.count++,pose.matrix)
    }
    for(const batch of [sparks,tracks]){
      batch.visible=batch.count>0
      if(batch.visible)batch.instanceMatrix.needsUpdate=true
    }
    if(sparks.visible)sparks.instanceColor.needsUpdate=true
  }
  return {update,burst}
}

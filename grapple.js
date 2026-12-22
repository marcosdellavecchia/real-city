import * as T from 'three'
import {grappleRange} from './protocol.js'

const zero=new T.Vector3(),up=new T.Vector3(0,1,0),down=new T.Vector3(0,-1,0)
export function createGrapple(solids){
  const ray=new T.Raycaster(),direction=new T.Vector3(),normal=new T.Vector3()
  const probe=new T.Vector3(),goal=new T.Vector3(),delta=new T.Vector3()
  ray.firstHitOnly=true
  let rope=0,anchor=null,age=0,stuck=0,best=Infinity
  function cast(origin,dir,length){
    ray.set(origin,dir)
    ray.far=length
    let nearest
    for(const mesh of solids){
      if(mesh.fallen||mesh.knockDown||!ray.ray.intersectsBox(mesh.bounds))continue
      const hit=ray.intersectObject(mesh,false)[0]
      if(hit&&hit.distance<ray.far){
        nearest=hit
        ray.far=hit.distance
      }
    }
    return nearest
  }
  function sight(camera,ray,eye,out){
    const hit=cast(camera,ray,grappleRange+5)
    if(hit&&probe.subVectors(hit.point,eye).dot(ray)>.05)return out.copy(hit.point)
    return out.copy(camera).addScaledVector(ray,grappleRange+5)
  }
  function aim(eye,target){
    direction.subVectors(target,eye).normalize()
    const hit=cast(eye,direction,grappleRange)
    if(!hit)return false
    normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld)
    if(normal.dot(direction)>0)normal.negate()
    if(normal.y<-.5)return false
    const point=hit.point
    goal.copy(point)
    if(normal.y<.65){
      // Aim just inside the facade. Find solid footing above the hit so
      // a street-level click can pull the player over the parapet.
      normal.y=0
      normal.normalize()
      probe.copy(point).addScaledVector(normal,-2.2)
      probe.y=Math.min(340,point.y+grappleRange)
      const top=cast(probe,down,probe.y-point.y+.4)
      if(!top||top.point.distanceTo(eye)>grappleRange)return false
      goal.copy(top.point)
      // Sweep the lip as well as the landing. Raised fences and parapets
      // can sit between the two even when the roof itself is clear.
      probe.copy(point).addScaledVector(normal,-.45)
      probe.y=goal.y+7
      const lip=cast(probe,down,7)
      if(lip)goal.y=Math.max(goal.y,lip.point.y)
      point.y=goal.y
    }
    if(goal.y>340||cast(goal.clone().addScaledVector(up,.12),up,1.95))return false
    goal.y+=.65
    if(goal.distanceTo(eye)<2.3)return false
    return point
  }
  function fire(eye,target,swing=false){
    const point=aim(eye,target)
    if(!point)return false
    if(swing&&point.y<eye.y+1)return false
    rope=swing?point.distanceTo(eye):0
    anchor=point.toArray()
    age=stuck=0
    best=Infinity
    return true
  }
  function release(){anchor=null;rope=0}
  // Constrain only the outward radial velocity. Gravity and player input
  // accelerate the tangent, and a slack rope cannot push the player.
  function swingStep(dt,pos,vel,wish){
    delta.fromArray(anchor).sub(pos)
    delta.y-=1.65
    const distance=delta.length()
    if(distance<.1){release();return false}
    delta.divideScalar(distance)
    if(!age){
      vel.addScaledVector(delta,8)
      vel.y=Math.max(vel.y,6)
    }
    age+=dt
    vel.y-=32*dt
    vel.addScaledVector(wish,dt*16)
    const radial=vel.dot(delta)
    const correction=Math.min(24,(distance-rope)/dt)
    if(radial<correction)vel.addScaledVector(delta,correction-radial)
    vel.clampLength(0,54)
    return true
  }
  function blocked(dt,pos){
    // A trim panel can overhang the wall between the probe points.
    // Climb it in small steps, subject to the normal ceiling check.
    if(rope||!anchor||pos.y<goal.y-1||goal.y>=Math.min(340,anchor[1]+6))return
    if(Math.hypot(pos.x-goal.x,pos.z-goal.z)>4)return
    goal.y+=dt*12
  }
  // Supply velocity only. Normal movement resolves walls, ceilings and floors.
  function pull(dt,pos,vel,wish=zero){
    if(!anchor)return false
    if(rope)return swingStep(dt,pos,vel,wish)
    age+=dt
    delta.subVectors(goal,pos)
    const distance=delta.length()
    if(distance<.55){
      vel.setScalar(0)
      release()
      return false
    }
    if(distance<best-.08){best=distance;stuck=0}
    else stuck+=dt
    if(stuck>.36||age>5){
      release()
      vel.clampLength(0,8)
      return false
    }
    // Clear the lip before moving inward. Keep pulling upward even if the
    // horizontal component is stopped by a wall on every physics step.
    const horizontal=Math.hypot(delta.x,delta.z)
    if(horizontal>3){
      // A shallow arc clears low rails when launching from a flat roof.
      delta.y+=Math.min(6,(horizontal-3)*.24)
    }else if(delta.y>0)delta.y=Math.max(delta.y,1.6)
    const speed=Math.min(47,10+age*120,7+distance*4)
    vel.copy(delta).setLength(speed)
    return true
  }
  return {sight,fire,pull,release,blocked,canAim:(eye,target)=>!anchor&&!!aim(eye,target),get swinging(){return rope>0},get anchor(){return anchor}}
}

export function createCable(scene){
  const group=new T.Group(),axis=new T.Vector3(),end=new T.Vector3()
  group.name='Grapple cable'
  group.visible=false
  scene.add(group)
  const core=new T.MeshBasicMaterial({color:new T.Color(.32,2.5,4)})
  const glow=new T.MeshBasicMaterial({color:0x239aff,transparent:true,opacity:.32,
    blending:T.AdditiveBlending,depthWrite:false})
  const line=new T.Mesh(new T.CylinderGeometry(.017,.009,1,6),core)
  const halo=new T.Mesh(new T.CylinderGeometry(.05,.023,1,6),glow)
  const hook=new T.Mesh(new T.OctahedronGeometry(.21),core)
  group.add(line,halo,hook)
  function update(wrist,anchor){
    group.visible=!!anchor
    if(!anchor)return
    wrist.getWorldPosition(group.position)
    end.fromArray(anchor)
    axis.subVectors(end,group.position)
    const length=axis.length()
    group.quaternion.setFromUnitVectors(up,axis.normalize())
    line.scale.y=halo.scale.y=length
    line.position.y=halo.position.y=length/2
    hook.position.y=length
  }
  function dispose(){
    scene.remove(group)
    for(const mesh of group.children)mesh.geometry.dispose()
    core.dispose()
    glow.dispose()
  }
  return {update,dispose}
}

import {Color,Vector3,MathUtils} from 'three'

// Ease distance logarithmically to slow down at street scale.
export function arrivalPath(wide, roof) {
  const start=new Vector3().fromArray(wide.position)
  const end=new Vector3().fromArray(roof.position)
  const ahead=new Vector3().fromArray(wide.target).sub(start).normalize()
  const facing=new Vector3().fromArray(roof.target).sub(end).normalize()
  const range=start.distanceTo(end)
  return fraction=>{
    if(fraction<=0)return wide
    if(fraction>=1)return roof
    const t=MathUtils.smoothstep(fraction,0,1)
    const remaining=30*Math.expm1((1-t)*Math.log1p(range/30))
    const position=end.clone().lerp(start,remaining/range)
    // Clear the taller parapet immediately south of the starting roof.
    const approach=MathUtils.smoothstep(remaining,0,35)
    position.x=MathUtils.lerp(end.x,position.x,approach)
    position.z=MathUtils.lerp(end.z,position.z,approach)
    position.y+=24*(1-Math.exp(-remaining/20))*Math.exp(-remaining/160)*(1-remaining/range)
    const turn=MathUtils.smoothstep(t,.3,1)
    const target=ahead.clone().lerp(facing,turn).normalize().add(position)
    return {
      position:position.toArray(), target:target.toArray(),
      fov:MathUtils.lerp(wide.fov,roof.fov,MathUtils.smoothstep(t,0,.96)),
      filmOffset:wide.filmOffset*(1-t), roll:wide.roll*(1-t)
    }
  }
}

// The landing engine infers near from the distance to the look target.
// First-person targets are one metre away even when the city is 1 km away.
// Use the actual gap to the southern edge instead, easing to 14 cm in town.
export function cityNear(z) {
  const gap=Math.max(0,-z-310)
  return Math.min(300,.14+.25*gap*gap/(gap+35))
}

export function createFlightLighting(params) {
  const sky=new Color(params.ambientSky), ground=new Color(params.ambientGround)
  const skyEnd=new Color('#274677'), groundEnd=new Color('#152c50')
  const strengths=params.darkLights.map(light=>light.strength)
  const {ambient,exposure}=params
  let weight=0, previous=-1
  return {
    setProgress(progress) {
      weight=MathUtils.smoothstep(progress,.2,.94)
    },
    apply(camera,pose,hemisphere,uniforms,renderer,settings) {
      camera.near=cityNear(pose.position[2])
      camera.updateProjectionMatrix()
      if(weight===previous)return
      previous=weight
      hemisphere.color.lerpColors(sky,skyEnd,weight)
      hemisphere.groundColor.lerpColors(ground,groundEnd,weight)
      hemisphere.intensity=settings.ambient=ambient*(1+1.5*weight)
      renderer.toneMappingExposure=settings.exposure=exposure*(1+.1*weight)
      // The six edge gradients share these uniforms across the city's materials.
      settings.darkLights.forEach((light,index)=>{
        light.strength=strengths[index]*(1-.36*weight)
        uniforms.uDarkPosition.value[index].w=light.on?light.strength:0
      })
    }
  }
}

// Move in the camera's local plane. The focus follows most of the motion,
// keeping the central towers framed while nearer roofs shift against them.
export function titleCamera(wide) {
  const origin=new Vector3().fromArray(wide.position)
  const focus=new Vector3().fromArray(wide.target)
  const forward=focus.clone().sub(origin).normalize()
  const right=forward.clone().cross(new Vector3(0,1,0)).normalize()
  const up=right.clone().cross(forward)
  const offset=new Vector3(), goal=new Vector3()
  return {
    point(x,y){
      goal.copy(right).multiplyScalar(32*MathUtils.clamp(x,-1,1))
        .addScaledVector(up,16*MathUtils.clamp(y,-1,1))
    },
    advance(dt){
      if(offset.equals(goal))return null
      offset.lerp(goal,1-Math.exp(-6*dt))
      if(offset.distanceToSquared(goal)<.0001)offset.copy(goal)
      if(offset.lengthSq()===0)return wide
      return {
        ...wide,
        position:origin.clone().add(offset).toArray(),
        target:focus.clone().addScaledVector(offset,.8).toArray()
      }
    }
  }
}

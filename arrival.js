import {Color,Vector3,MathUtils} from 'three'

const {smoothstep}=MathUtils
const envelope=(t,start,peak,end)=>smoothstep(t,start,peak)*(1-smoothstep(t,peak,end))
export const touchdown=.885
export const compression=t=>.58*envelope(t,touchdown,.912,1)

// Ease distance logarithmically to slow down at street scale.
export function arrivalPath(wide, roof, cinematic=true) {
  const start=new Vector3().fromArray(wide.position)
  const end=new Vector3().fromArray(roof.position)
  const ahead=new Vector3().fromArray(wide.target).sub(start).normalize()
  const facing=new Vector3().fromArray(roof.target).sub(end).normalize()
  const range=start.distanceTo(end)
  return fraction=>{
    if(fraction<=0)return wide
    if(fraction>=1)return roof
    // Finish the dive a beat early to give the landing room to settle.
    const travel=cinematic?fraction+(1-touchdown)*smoothstep(fraction,.36,touchdown):fraction
    const t=smoothstep(travel,0,1)
    const remaining=30*Math.expm1((1-t)*Math.log1p(range/30))
    const position=end.clone().lerp(start,remaining/range)
    // Clear the taller parapet immediately south of the starting roof.
    const approach=MathUtils.smoothstep(remaining,0,35)
    position.x=MathUtils.lerp(end.x,position.x,approach)
    position.z=MathUtils.lerp(end.z,position.z,approach)
    position.y+=24*(1-Math.exp(-remaining/20))*Math.exp(-remaining/160)*(1-remaining/range)
    const bank=cinematic?envelope(fraction,.035,.34,.67):0
    const sweep=cinematic?envelope(fraction,.34,.58,.80):0
    const rush=cinematic?envelope(fraction,.19,.58,.85):0
    // Sweep laterally in open air, straightening before the parapet.
    position.x-=56*bank+12*sweep
    position.y+=19*bank-(cinematic ? .35*compression(fraction):0)
    const turn=MathUtils.smoothstep(t,.3,1)
    const target=ahead.clone().lerp(facing,turn)
    target.x+=.092*bank+.06*sweep
    if(cinematic){
      target.y-=.2*sweep+.4*envelope(fraction,.6,.83,1)
    }
    target.normalize().add(position)
    const focus=cinematic?envelope(fraction,0,.11,.26):0
    return {
      position:position.toArray(), target:target.toArray(),
      fov:MathUtils.lerp(wide.fov,roof.fov,MathUtils.smoothstep(t,0,.96))+12*rush-1.45*focus,
      filmOffset:wide.filmOffset*(1-t), roll:wide.roll*(1-t)-4.8*bank+3.1*sweep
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
  const skyEnd=new Color('#3c5478'), groundEnd=new Color('#282d41')
  const strengths=params.darkLights.map(light=>light.strength)
  const {ambient,exposure,grade,colorGrade,bloom,bloomThreshold,grain}=params
  // Preserve the landing palette at a distance. In play let the materials
  // and emissive windows supply their own colours under the blue rim lights.
  const surfaces=Object.entries({
    facadeColor:'#495a70',groundColor:'#384658',roofColor:'#1c2939',windowColor:'#c8eaff'
  }).map(([key,end])=>[key,new Color(params[key]),new Color(end)])
  const plate={...params.plate}
  const tint=new Color()
  let weight=0, previous=-1
  return {
    setProgress(progress) {
      const next=MathUtils.smoothstep(progress,.2,.94)
      if(next===weight)return
      weight=next
      const mix=(from,to)=>MathUtils.lerp(from,to,weight)
      const palette={
        grade:mix(grade,.4),grain:mix(grain,.012),
        colorGrade:{saturation:mix(colorGrade.saturation,1.29),
          contrast:mix(colorGrade.contrast,.97),temperature:mix(colorGrade.temperature,.12)},
        bloom:mix(bloom,.19),bloomThreshold:mix(bloomThreshold,.42)
      }
      for(const [key,start,end] of surfaces)
        palette[key]='#'+tint.lerpColors(start,end,weight).getHexString()
      // Retire the title mask before revealing the perimeter road.
      if(plate.on)palette.plate={...plate,fade:mix(plate.fade,0),on:weight<1}
      return palette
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

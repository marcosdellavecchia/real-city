import {Vector3,MathUtils} from 'three'

const key='real-city.view.v1'
export function viewPreference(){
  try{
    const value=window.localStorage.getItem(key)
    if(value==='right'||value==='left')return value
  }catch{}
  return 'first'
}

export function followCamera(cast,preference=viewPreference()){
  const right=new Vector3(),up=new Vector3(),axis=new Vector3(),probe=new Vector3()
  const camera=new Vector3(),look=new Vector3(),ray=new Vector3()
  let enabled=preference!=='first',side=preference==='left'?-1:1
  let shoulder=side,reach=0,external=false
  function save(){
    try{window.localStorage.setItem(key,enabled?(side===1?'right':'left'):'first')}catch{}
  }
  function toggle(){
    enabled=!enabled
    if(!enabled)reset()
    save()
  }
  function swap(){
    if(!enabled)return
    side=-side
    save()
  }
  function reset(){reach=0;external=false;shoulder=side}
  // Sweep the centre and four corners of the camera near plane. Retract
  // immediately on contact and ease back out when the path clears.
  function clearance(eye,length,fov){
    let limit=length
    const half=.14*Math.tan(fov*Math.PI/360)
    const width=half*Math.min(3,(globalThis.innerWidth||16)/(globalThis.innerHeight||9))
    for(let i=0;i<5;i++){
      probe.copy(eye)
      if(i)probe.addScaledVector(right,i%2?width:-width).addScaledVector(up,i<3?half:-half)
      limit=Math.min(limit,cast(probe,axis,length+.23)-.23)
    }
    return Math.max(0,limit)
  }
  function pose(eye,forward,yaw,fov,dt,reduced){
    external=false
    camera.copy(eye)
    ray.copy(forward)
    if(enabled){
      shoulder=reduced?side:MathUtils.damp(shoulder,side,12,dt)
      right.set(Math.cos(yaw),0,-Math.sin(yaw))
      up.crossVectors(right,forward).normalize()
      axis.copy(forward).multiplyScalar(-3.65)
        .addScaledVector(right,.72*shoulder).addScaledVector(up,.54)
      const length=axis.length()
      axis.normalize()
      const limit=clearance(eye,length,fov)
      reach=reduced?limit:Math.min(limit,MathUtils.damp(reach,limit,10,dt))
      // Preserve shoulder room against a wall. Check the new diagonal
      // separately so the offset cannot peek through an adjacent corner.
      let distance=reach
      if(reach>.62&&reach<length-.001){
        axis.multiplyScalar(reach).addScaledVector(right,.51*shoulder*(1-reach/length))
        const diagonal=axis.length()
        axis.normalize()
        distance=clearance(eye,diagonal,fov)
      }
      external=reach>.62&&distance>.72
      if(external){
        camera.addScaledVector(axis,distance)
        // Converge at typical traversal range, then resolve close targets
        // along this sightline from the runner's actual launch point.
        ray.copy(eye).addScaledVector(forward,26).sub(camera).normalize()
      }
    }
    look.copy(camera).add(ray)
    return {position:camera.toArray(),target:look.toArray(),fov}
  }
  return {toggle,swap,pose,reset,camera,ray,get enabled(){return enabled},
    get external(){return external},get side(){return side}}
}

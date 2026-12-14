import * as T from 'three'

const movable=/^(LightsDoubleSided|StreetLights|Railing)/
const up=new T.Vector3(0,1,0)
const point=new T.Vector3()

// The bottoms of single-arm streetlights are off-centre. Locate the actual
// shaft and match each bulb to the glow cards baked into the GLB.
function fixture(solid){
  const center=solid.bounds.getCenter(new T.Vector3()).setY(0)
  if(solid.name.startsWith('Railing'))return {pivot:center,bulbs:[]}
  const base=new T.Box3(),positions=solid.geometry.attributes.position
  for(let i=0;i<positions.count;i++){
    point.fromBufferAttribute(positions,i).applyMatrix4(solid.matrixWorld)
    if(point.y<.4)base.expandByPoint(point)
  }
  const pivot=base.getCenter(new T.Vector3()).setY(0)
  if(solid.name.startsWith('StreetLights')){
    const bulb=center.sub(pivot).setLength(2.8).add(pivot)
    return {pivot,bulbs:[bulb]}
  }
  const size=solid.bounds.getSize(new T.Vector3())
  const arm=size.x>size.z?new T.Vector3(3.1,0,0):new T.Vector3(0,0,3.1)
  return {pivot,bulbs:[pivot.clone().add(arm),pivot.clone().sub(arm)]}
}

// Capture only a struck object's vertices. Other objects in the same
// static batch keep their original buffers, material and draw call.
function startFall(part,solid,pivot,direction,speed){
  const {mesh,start,count}=part
  const {position,normal,streetEmitter}=mesh.geometry.attributes
  const original=new Float32Array(count*3),normals=new Float32Array(count*3)
  for(let i=0;i<count;i++){
    point.fromBufferAttribute(position,start+i).applyMatrix4(mesh.matrixWorld).sub(pivot).toArray(original,3*i)
    if(normal)point.fromBufferAttribute(normal,start+i).transformDirection(mesh.matrixWorld).toArray(normals,3*i)
    if(streetEmitter)streetEmitter.setX(start+i,0)
  }
  if(streetEmitter)streetEmitter.needsUpdate=true
  const inverse=mesh.matrixWorld.clone().invert()
  const signs=solid.streetSigns
  const faces=signs?[0,1].map(i=>{
    const m=new T.Matrix4()
    signs.mesh.getMatrixAt(signs.start+i,m)
    return m
  }):[]
  const rotation=new T.Matrix4(),transform=new T.Matrix4(),face=new T.Matrix4()
  const axis=new T.Vector3().crossVectors(up,direction).normalize()
  // Twist the crossarm parallel to the ground as the shaft comes down.
  const arm=solid.bounds.getCenter(new T.Vector3()).sub(pivot).setY(0)
  if(solid.name.startsWith('LightsDoubleSided')){
    const size=solid.bounds.getSize(new T.Vector3())
    arm.set(size.x>size.z?1:0,0,size.x>size.z?0:1)
  }
  const twist=new T.Matrix4()
  const roll=Math.atan2(arm.z,arm.x)-Math.atan2(axis.z,axis.x)
  const rail=solid.name.startsWith('Railing')
  const duration=(rail ? .31:.64)-Math.min(.16,speed*.004)
  let age=0
  return dt=>{
    age+=dt
    const t=Math.min(1,age/duration)
    const bounce=Math.min(1,(age-duration)/.25)
    const angle=Math.PI/2*t*(.52+.48*t)-(bounce>0 ? .085*Math.sin(bounce*Math.PI):0)
    rotation.makeRotationAxis(axis,angle)
    if(!rail)rotation.multiply(twist.makeRotationY(Math.atan(Math.tan(roll))*t))
    // Fold long curved railings down along their length. Rotating them
    // about their centre would swing the end sections high into the air.
    if(rail){
      const m=rotation.identity().elements
      m[4]=direction.x*Math.sin(angle)
      m[6]=direction.z*Math.sin(angle)
      m[5]=Math.max(.08,Math.cos(angle))
    }
    const rise=.18*Math.sin(angle)
    for(let i=0;i<count;i++){
      point.fromArray(original,3*i).applyMatrix4(rotation).add(pivot)
      point.y=Math.max(.035,point.y+rise)
      point.applyMatrix4(inverse)
      position.setXYZ(start+i,point.x,point.y,point.z)
      if(normal){
        point.fromArray(normals,3*i).transformDirection(rotation).transformDirection(inverse)
        normal.setXYZ(start+i,point.x,point.y,point.z)
      }
    }
    for(const attr of [position,normal])if(attr){
      attr.addUpdateRange(start*3,count*3)
      attr.needsUpdate=true
    }
    if(signs){
      transform.makeTranslation(-pivot.x,0,-pivot.z).premultiply(rotation)
      transform.elements[12]+=pivot.x
      transform.elements[13]+=rise
      transform.elements[14]+=pivot.z
      faces.forEach((m,i)=>signs.mesh.setMatrixAt(signs.start+i,face.multiplyMatrices(transform,m)))
      signs.mesh.instanceMatrix.needsUpdate=true
    }
    if(bounce===1)mesh.geometry.computeBoundingSphere()
    return bounce<1
  }
}

export function installRoadside(scene,solids,extinguish,onImpact){
  const parts=new Map(),falling=[]
  scene.updateMatrixWorld(true)
  scene.traverse(mesh=>{
    if(!mesh.isMesh)return
    for(const range of mesh.userData.roadside??[])parts.set(range.name,{...range,mesh})
    if(movable.test(mesh.name)){
      // A one-object batch can still share geometry with another fixture.
      mesh.geometry=mesh.geometry.clone()
      parts.set(mesh.name,{mesh,start:0,count:mesh.geometry.attributes.position.count})
    }
  })
  for(const solid of solids){
    const part=parts.get(solid.name)
    if(!part)continue
    const {pivot,bulbs}=fixture(solid)
    solid.knockDown=(yaw,speed)=>{
      if(solid.fallen)return
      solid.fallen=true
      const dir=new T.Vector3(Math.cos(yaw),0,-Math.sin(yaw)).multiplyScalar(Math.sign(speed))
      falling.push(startFall(part,solid,pivot,dir,Math.abs(speed)))
      if(bulbs.length)extinguish(bulbs)
      onImpact(Math.abs(speed))
    }
  }
  return dt=>{
    for(let i=falling.length-1;i>=0;i--)if(!falling[i](dt))falling.splice(i,1)
  }
}

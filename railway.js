import {Box3,Matrix4,BoxGeometry,Mesh,MeshStandardMaterial,Vector3} from 'three'

// The train and track share a parent. Only the fixed track group contains
// two ordinary meshes for the rails. Cars, ties and piers are instanced.
export function installRailway(train,solids){
  const track=train?.children.find(child=>child.isGroup)
  if(!track?.visible)return
  const rails=track.children.filter(child=>child.isMesh&&!child.isInstancedMesh)
  if(rails.length!==2)return
  track.updateWorldMatrix(true,true)
  const bounds=new Box3()
  for(const rail of rails)bounds.expandByObject(rail)
  // Include the overhang of the ties without extending the floor down
  // to street level like a bounding box around the entire structure would.
  for(const part of track.children){
    if(!part.isInstancedMesh||!part.count)continue
    const box=new Box3().setFromObject(part)
    if(box.max.y-box.min.y<1)bounds.union(box)
  }
  const size=bounds.getSize(new Vector3())
  const center=bounds.getCenter(new Vector3())
  const material=new MeshStandardMaterial({color:0x475a77,emissive:0x0a152d,roughness:.74})
  const solid=new Mesh(new BoxGeometry(size.x,size.y,size.z),material)
  solid.position.copy(center)
  solid.updateMatrixWorld()
  solid.bounds=bounds
  solids.push(solid)

  // Fill the gaps visually, leaving the rail heads slightly proud of the deck.
  const deck=new Mesh(new BoxGeometry(size.x,.17,size.z),material)
  deck.name='Skyrail walkway'
  deck.position.copy(center)
  deck.position.y=bounds.max.y-.15
  return deck
}

// Use the actual animated roof instances. The front car wraps independently
// of the others, so never apply a discontinuity to a rider's position.
export function createRailRide(train){
  const roofs=train?.children.filter(m=>m.isInstancedMesh).at(-1)
  const transform=new Matrix4()
  const cars=[]
  let riding=null
  if(roofs)roofs.geometry.computeBoundingBox()
  function sync(pos){
    if(!roofs)return
    roofs.updateWorldMatrix(true,false)
    for(let i=0;i<roofs.count;i++){
      const car=cars[i]??=new Box3()
      const last=car.min.x
      roofs.getMatrixAt(i,transform)
      car.copy(roofs.geometry.boundingBox).applyMatrix4(transform.premultiply(roofs.matrixWorld))
      if(car===riding){
        const dx=car.min.x-last
        if(Math.abs(dx)>12)riding=null
        else pos.x+=dx
      }
    }
  }
  function floor(pos,ground,nextY){
    riding=null
    for(const car of cars){
      if(pos.x<car.min.x||pos.x>car.max.x||pos.z<car.min.z||pos.z>car.max.z)continue
      if(pos.y+.34>=car.max.y&&ground<car.max.y){
        if(nextY<=car.max.y)riding=car
        return car.max.y
      }
    }
    return ground
  }
  function arrival(pos,speed){
    let remaining=Infinity
    for(const car of cars){
      if(pos.x>=car.min.x&&pos.x<=car.max.x)return 0
      remaining=Math.min(remaining,(pos.x-car.max.x+800)%800)
    }
    return Math.ceil(remaining/speed)
  }
  return {sync,floor,arrival,get active(){return !!riding},release(){riding=null}}
}

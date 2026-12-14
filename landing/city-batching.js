// The city has ~2,500 small static meshes (ground tiles, street furniture, roof
// clutter, lamps). Their per-draw CPU cost dominates the frame, far more than
// their pixels. Merge visible meshes that share a material and category into
// one mesh per grid cell, so each cell still frustum-culls. Buildings stay
// separate: billboard keys and the focal tower are resolved per building.
// Reads and transforms the vertex arrays directly (the same arithmetic as
// BufferAttribute.getComponent and Vector3.applyMatrix4, so the merged
// geometry is identical) instead of going through a method call per component.
const NORMALIZED_SCALE=new Map([[Int16Array,32767],[Int8Array,127],[Uint16Array,65535],[Uint8Array,255],[Int32Array,2147483647],[Uint32Array,4294967295]]);
function copyAttribute(source,target,offset,count){
  const size=source.itemSize,base=offset*size,total=count*size,scale=NORMALIZED_SCALE.get(source.array?.constructor);
  if(source.isInterleavedBufferAttribute||source.normalized&&!scale){
    for(let i=0;i<count;i++)for(let k=0;k<size;k++)target[base+i*size+k]=source.getComponent(i,k);
  }else if(source.normalized){
    const array=source.array,signed=array instanceof Int16Array||array instanceof Int8Array||array instanceof Int32Array;
    for(let i=0;i<total;i++)target[base+i]=signed?Math.max(array[i]/scale,-1):array[i]/scale;
  }else{
    const array=source.array;
    for(let i=0;i<total;i++)target[base+i]=array[i];
  }
}
export function batchStaticMeshes(root,{BufferGeometry,BufferAttribute,Mesh,Vector3,Matrix4},{cell=160,keep=mesh=>mesh.userData.cat==='buildings'}={}){
  root.updateMatrixWorld(true);
  const toRoot=new Matrix4().copy(root.matrixWorld).invert(),center=new Vector3(),groups=new Map();
  root.traverse(mesh=>{
    if(!mesh.isMesh||!mesh.visible||keep(mesh)||Array.isArray(mesh.material))return;
    const geometry=mesh.geometry;
    if(!geometry.boundingBox)geometry.computeBoundingBox();
    geometry.boundingBox.getCenter(center).applyMatrix4(mesh.matrixWorld);
    const attributes=Object.keys(geometry.attributes).sort().map(name=>name+geometry.attributes[name].itemSize).join();
    const key=[mesh.material.uuid,mesh.userData.cat,Math.floor(center.x/cell),Math.floor(center.z/cell),attributes].join('|');
    if(groups.has(key))groups.get(key).push(mesh);else groups.set(key,[mesh]);
  });
  const matrix=new Matrix4();
  let before=0,after=0;
  for(const meshes of groups.values()){
    before+=meshes.length;after++;
    if(meshes.length<2)continue;
    const first=meshes[0],names=Object.keys(first.geometry.attributes);
    let vertices=0,indices=0;
    for(const {geometry} of meshes){vertices+=geometry.attributes.position.count;indices+=geometry.index?.count??geometry.attributes.position.count;}
    const data=Object.fromEntries(names.map(name=>[name,new Float32Array(vertices*first.geometry.attributes[name].itemSize)]));
    const index=vertices>65535?new Uint32Array(indices):new Uint16Array(indices);
    // Retain just the vertex ranges of movable roadside props. They can
    // fall independently without splitting the street into hundreds of draws.
    const roadside=[];
    const positions=data.position;
    let vertexOffset=0,indexOffset=0;
    for(const mesh of meshes){
      const geometry=mesh.geometry,count=geometry.attributes.position.count;
      if(/^(LightsDoubleSided|StreetLights|Railing)/.test(mesh.name))
        roadside.push({name:mesh.name,start:vertexOffset,count});
      for(const name of names)copyAttribute(geometry.attributes[name],data[name],vertexOffset,count);
      const e=matrix.multiplyMatrices(toRoot,mesh.matrixWorld).elements;
      for(let i=vertexOffset*3,end=(vertexOffset+count)*3;i<end;i+=3){
        const x=positions[i],y=positions[i+1],z=positions[i+2],w=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
        positions[i]=(e[0]*x+e[4]*y+e[8]*z+e[12])*w;
        positions[i+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*w;
        positions[i+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])*w;
      }
      if(geometry.index){const array=geometry.index.array;for(let i=0,n=geometry.index.count;i<n;i++)index[indexOffset++]=array[i]+vertexOffset;}
      else for(let i=0;i<count;i++)index[indexOffset++]=vertexOffset+i;
      vertexOffset+=count;
      mesh.removeFromParent();
    }
    const geometry=new BufferGeometry();
    for(const name of names)geometry.setAttribute(name,new BufferAttribute(data[name],first.geometry.attributes[name].itemSize));
    geometry.setIndex(new BufferAttribute(index,1));
    geometry.computeBoundingBox();geometry.computeBoundingSphere();
    const merged=new Mesh(geometry,first.material);
    merged.name=`Batch · ${first.userData.cat}`;
    merged.userData.cat=first.userData.cat;
    if(roadside.length)merged.userData.roadside=roadside;
    merged.castShadow=first.castShadow;merged.receiveShadow=first.receiveShadow;
    merged.matrixAutoUpdate=false;
    root.add(merged);
  }
  return {before,after};
}

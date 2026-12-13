// Keep lights alive while controls move them. Only a type change needs a new
// Three.js light; every spotlight has its own independently positioned target.
export function lightAzimuth(direction,position,target=[0,60,0]) {
  const zero=direction(0,0),offset=Math.atan2(zero.x,zero.z);
  const angle=(Math.atan2(position[0]-target[0],position[2]-target[2])-offset)*180/Math.PI;
  return ((angle+180)%360+360)%360-180;
}
export function createCityLightRig({PointLight,SpotLight,DirectionalLight,Object3D,Vector3,direction,world,orbit}) {
  const records=new Map();
  let ordered=[];
  function release(record){record.light.removeFromParent();record.target?.removeFromParent();record.light.dispose?.();}
  return {
    sync(settings,scene){
      const keep=new Set();let shadowAssigned=false;
      ordered=settings.map((source,index)=>{
        const id=source.id||`legacy-${index}`,kind=source.type||'directional';keep.add(id);
        let record=records.get(id);
        if(record&&record.kind!==kind){release(record);records.delete(id);record=null;}
        if(!record){
          const Light=kind==='point'?PointLight:kind==='spot'?SpotLight:DirectionalLight;
          const light=new Light();record={light,kind,target:kind==='point'?null:new Object3D()};
          if(record.target)light.target=record.target;
          records.set(id,record);
        }
        const light=record.light,parent=source.follow?orbit:world;
        light.name=`ColorStudio.Light.${id}`;light.userData.lightIndex=index;
        if(light.parent!==parent)parent.add(light);
        light.visible=source.on!==false;light.color.set(source.color||'#ffffff');light.intensity=source.intensity??1;
        if(record.target){
          if(record.target.parent!==parent)parent.add(record.target);
          record.target.position.fromArray(source.target||[0,60,0]);
        }
        if(kind==='directional')light.position.copy(direction(source.azimuth??0,source.elevation??45)).multiplyScalar(1000).add(record.target.position);
        else {
          light.position.fromArray(source.position||[0,100,0]);light.distance=source.distance??0;light.decay=source.decay??2;
          if(kind==='spot'){light.angle=(source.angle??30)*Math.PI/180;light.penumbra=source.penumbra??.5;}
        }
        const cast=kind==='directional'&&light.visible&&scene.shadows&&!shadowAssigned;
        light.castShadow=!!cast;
        if(cast){
          shadowAssigned=true;
          const shadow=light.shadow,camera=shadow.camera,size=scene.shadowSize||2048;
          Object.assign(camera,{left:-480,right:480,top:480,bottom:-480,near:300,far:1900});camera.updateProjectionMatrix();
          if(shadow.mapSize.x!==size){shadow.map?.dispose();shadow.map=null;shadow.mapSize.set(size,size);}
          shadow.bias=scene.shadowBias??-.00006;shadow.normalBias=0;shadow.radius=3;
        }
        return light;
      });
      for(const [id,record] of records)if(!keep.has(id)){release(record);records.delete(id);}
      return ordered;
    },
    get lights(){return ordered;},
    dispose(){for(const record of records.values())release(record);records.clear();ordered=[];}
  };
}

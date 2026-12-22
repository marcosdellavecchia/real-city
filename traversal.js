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

const blue=new T.Color(.03,.47,3.4),ice=new T.Color(.48,2.8,3.6)
const steel=0x48648c,carbon=0x152542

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
    const pane=new T.PlaneGeometry(2.42,len).rotateX(-Math.PI/2).applyMatrix4(matrix)
    const uv=pane.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setY(i,(1-uv.getY(i))*len)
    glass.push(pane)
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
  const structure=new T.Mesh(mergeGeometries(frames),trim)
  structure.name='Skybridge frames and Skyrail platform'
  const panels=new T.Mesh(mergeGeometries(glass),new T.ShaderMaterial({
    side:T.DoubleSide,transparent:true,depthWrite:false,
    uniforms:{phase:{value:0}},
    vertexShader:`
      varying vec2 lane;
      void main(){
        lane=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 lane;
      uniform float phase;
      void main(){
        float edge=abs(lane.x-.5)*2.;
        float pulse=pow(.5+.5*cos(lane.y*.785398-phase),8.);
        float halo=pow(edge,5.)*(.4+.6*pulse);
        float line=1.-smoothstep(.005,.023,abs(edge-.82));
        vec3 tint=vec3(.045,.24,.57)+vec3(.03,.84,1.6)*(halo+line);
        gl_FragColor=vec4(tint,.31+.36*halo+.3*line);
      }`
  }))
  panels.name='Skybridge glass'
  scene.add(structure,panels)
  return dt=>{const phase=panels.material.uniforms.phase;phase.value=(phase.value+dt*4)%(Math.PI*2)}
}

import * as T from 'three'

// Pick the tallest separated rooftops and seat each light on actual roof geometry.
export function installBeacons(scene, solids, roofAt) {
  const roofs=[]
  const towers=solids.filter(m=>m.bounds.max.y>140 && /Windows/.test(m.material.name))
    .sort((a,b)=>b.bounds.max.y-a.bounds.max.y)
  for(const tower of towers){
    const point=tower.bounds.getCenter(new T.Vector3())
    if(roofs.some(p=>Math.hypot(p.x-point.x,p.z-point.z)<75))continue
    point.y=roofAt(point.x,point.z)+.65
    if(point.y>130)roofs.push(point)
    if(roofs.length===12)break
  }
  const time={value:0}
  const lights=new T.Points(new T.BufferGeometry().setFromPoints(roofs),new T.ShaderMaterial({
    transparent:true, depthWrite:false, blending:T.AdditiveBlending,
    uniforms:{time},
    vertexShader:`
      uniform float time;
      varying float pulse;
      void main(){
        vec4 view=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(1400./max(1.,-view.z),3.,20.);
        pulse=.06+pow(.5+.5*cos(time*2.45+position.x*.11),12.);
      }`,
    fragmentShader:`
      varying float pulse;
      void main(){
        vec2 uv=gl_PointCoord-.5;
        float r=dot(uv,uv);
        gl_FragColor=vec4(1.,.095,.12,pulse*(exp(-100.*r)+.28*exp(-18.*r)));
      }`
  }))
  lights.name='Tower warning lights'
  lights.onBeforeRender=()=>{ time.value=performance.now()/1000 }
  scene.add(lights)
}

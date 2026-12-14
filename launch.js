import * as T from 'three'

// Thin perspective trails, confined to the edge of the frame. All motion
// follows the flight clock, so a pause also freezes the apparent exposure.
export function installTrails(scene){
  const geometry=new T.BufferGeometry()
  const vertices=[]
  for(let i=0;i<76;i++){
    for(const [along,side] of [[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]])
      vertices.push(along,side,i)
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  const progress={value:0}
  const material=new T.ShaderMaterial({
    transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{progress},
    vertexShader:`
      uniform float progress;
      varying vec2 vStrip;
      varying float vPower;
      void main(){
        float id=position.z;
        float angle=id*2.399963;
        vec2 axis=vec2(cos(angle),sin(angle));
        axis/=max(abs(axis.x),abs(axis.y));
        float seed=fract(id*.754877+.24);
        float age=fract(seed+progress*(1.6+fract(id*.381)*1.7));
        float speed=smoothstep(.12,.34,progress)*(1.-smoothstep(.53,.79,progress));
        float head=.51+.79*age*age;
        float radius=head-(1.-position.x)*(.05+seed*.24)*age*speed;
        vec2 side=vec2(-axis.y,axis.x);
        side.x*=projectionMatrix[0][0]/projectionMatrix[1][1];
        vec2 point=radius*axis+position.y*side*(.002+.004*seed);
        vPower=speed*smoothstep(.54,.96,head)*(.24+seed*.76);
        vStrip=position.xy;
        gl_Position=vec4(point,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 vStrip;
      varying float vPower;
      void main(){
        float core=exp2(-16.*vStrip.y*vStrip.y);
        float light=core+.16*(1.-abs(vStrip.y));
        vec3 color=mix(vec3(.025,.34,1.8),vec3(.42,1.5,2.6),pow(vStrip.x,5.));
        gl_FragColor=vec4(color,light*vPower*vStrip.x);
      }`
  })
  const trails=new T.Mesh(geometry,material)
  trails.name='Arrival trails'
  trails.frustumCulled=false
  trails.visible=false
  trails.renderOrder=100
  scene.add(trails)
  return fraction=>{
    progress.value=fraction
    trails.visible=fraction>.12&&fraction<.79
    if(fraction>=1){
      scene.remove(trails)
      geometry.dispose()
      material.dispose()
    }
  }
}

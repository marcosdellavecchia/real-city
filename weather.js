import * as T from 'three'

// Each streak is a pair of vertices with the same seed. Wrap in world
// space about the camera so turning does not drag the rain across the sky.
export function installWeather(scene,random=Math.random){
  const dryInterval=()=>180+120*random()
  let raining=false,remaining=dryInterval()
  const wet={value:0},time={value:0},strength={value:0}
  const count=7200,points=new Float32Array(count*6),tails=new Float32Array(count*2)
  for(let i=0;i<count;i++){
    for(let axis=0;axis<3;axis++){
      const j=i*6+axis
      points[j]=points[j+3]=Math.random()
    }
    tails[i*2+1]=1
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.BufferAttribute(points,3))
  geometry.setAttribute('tail',new T.BufferAttribute(tails,1))
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{uRainTime:time,uRain:strength},
    vertexShader:`
      attribute float tail;
      uniform float uRainTime,uRain;
      varying float light;
      void main(){
        vec3 box=vec3(32.,24.,32.);
        // Integral trips through the volume give a seamless 32 second loop.
        vec3 speed=vec3(2.,-12.-.75*floor(position.x*8.),1.);
        vec3 delta=mod(position*box+speed*uRainTime-cameraPosition+.5*box,box)-.5*box;
        float range=length(delta);
        float fade=smoothstep(1.1,3.4,range)*(1.-smoothstep(8.,12.,range));
        light=fade*uRain*(.28+.64*position.z)*(1.-.96*tail);
        delta-=speed*tail*(.018+.015*position.z);
        gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+delta,1.);
      }`,
    fragmentShader:`
      varying float light;
      void main(){gl_FragColor=vec4(.62,.87,1.3,light);}
    `
  })
  const rain=new T.LineSegments(geometry,material)
  rain.name='After Dark rain'
  rain.frustumCulled=false
  rain.visible=false
  rain.renderOrder=12
  scene.add(rain)
  return {
    wet,time,
    get raining(){return raining},
    advance(dt,reduced){
      // Split at transitions so the wetness ramp uses only the time spent
      // in each state, including after a delayed frame.
      while(dt>=remaining){
        animate(remaining,reduced)
        dt-=remaining
        raining=!raining&&random()<.3
        remaining=raining?35+30*random():dryInterval()
      }
      remaining-=dt
      animate(dt,reduced)
    }
  }
  function animate(dt,reduced){
    const target=raining?1:0
    wet.value=T.MathUtils.clamp(wet.value+dt*(raining ? .55:-.25),0,1)
    strength.value=reduced?0:T.MathUtils.clamp(strength.value+dt*(target?1:-1),0,1)
    rain.visible=strength.value>0
    if(!reduced&&(rain.visible||wet.value>0))time.value=(time.value+dt)%32
  }
}

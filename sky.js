import {DataTexture,LinearFilter,LinearMipmapLinearFilter,MathUtils,RedFormat,RepeatWrapping} from 'three'

// Bake seamless cloud noise once. Every octave wraps at the tile boundary.
// A shared field at two different scales keeps the layers inexpensive.
export function cloudField(){
  const size=512,field=new Float32Array(size*size)
  let seed=819,weight=1,total=0
  const smooth=t=>t*t*(3-2*t)
  for(let n=8;n<=size;n*=2){
    const cells=new Float32Array(n*n)
    for(let i=0;i<cells.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      cells[i]=seed/4294967296
    }
    for(let y=0;y<size;y++){
      const v=y*n/size,row=Math.floor(v),fy=smooth(v-row)
      const a=row*n,b=(row+1)%n*n
      for(let x=0;x<size;x++){
        const u=x*n/size,i=Math.floor(u),j=(i+1)%n,fx=smooth(u-i)
        const top=cells[a+i]*(1-fx)+cells[a+j]*fx
        const bottom=cells[b+i]*(1-fx)+cells[b+j]*fx
        field[y*size+x]+=weight*(top*(1-fy)+bottom*fy)
      }
    }
    total+=weight
    weight*=.65
  }
  const pixels=Uint8Array.from(field,value=>Math.round(value*255/total))
  const map=new DataTexture(pixels,size,size,RedFormat)
  map.wrapS=map.wrapT=RepeatWrapping
  map.magFilter=LinearFilter
  map.minFilter=LinearMipmapLinearFilter
  map.generateMipmaps=true
  map.needsUpdate=true
  return map
}

export const nightShader=`
  varying vec3 vSkyRay;
  uniform sampler2D uWeather;
  uniform float uSkyTime, uSkyBlend, uCloudCover;

  vec3 starHash(vec2 cell){
    vec3 p=fract(cell.xyx*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.xxy+p.yzz)*p.zyx);
  }

  // Stereographic coordinates avoid a seam overhead or at the compass poles.
  vec3 stars(vec3 ray, float pixel){
    vec2 grid=ray.xz*(78.0/(1.0+max(0.0,ray.y)));
    vec3 seed=starHash(floor(grid));
    vec2 delta=(fract(grid)-.12-.76*seed.xy)*(1.0+ray.y)/78.0;
    float d=dot(delta,delta);
    float size=max(.00046+.00054*seed.x,pixel*(.46+.22*seed.y));
    float bright=smoothstep(.67,1.0,seed.z);
    float core=exp2(-d/(size*size))*min(1.0,.0012/size);
    float halo=exp2(-d*85000.0)*.085*bright;
    return mix(vec3(.48,.74,1.0),vec3(1.0,.86,.72),seed.x)
         * bright*bright*(core+halo)*(.97+.12*sin(2.0*uSkyTime+seed.y*110.0));
  }

  vec3 nightSky(vec3 ray){
    float pixel=max(.00015,length(dFdy(ray)));
    float h=max(0.0,ray.y);
    float horizon=exp2(-h*6.2);
    vec3 sky=mix(vec3(.012,.021,.068),vec3(.066,.205,.54),horizon);
    sky+=vec3(.055,.014,.058)*exp2(-abs(h-.16)*8.0)*(.5+.5*ray.x);
    sky+=stars(ray,pixel)*smoothstep(.09,.47,h);

    // One distant meteor every 36 seconds, at changing bearings.
    float passTime=mod(uSkyTime+25.0,36.0);
    if(passTime<1.25){
      float bearing=floor((uSkyTime+25.0)/36.0)*2.4-2.16;
      vec3 ahead=vec3(sin(bearing),0.0,cos(bearing));
      vec3 right=vec3(-ahead.z,0.0,ahead.x);
      vec3 path=normalize(ahead+vec3(0.0,.94,0.0));
      vec3 tangent=normalize(right-vec3(0.0,.43,0.0));
      vec3 axis=normalize(cross(path,tangent));
      float along=atan(dot(ray,normalize(cross(axis,path))),dot(ray,path));
      float behind=passTime*.67-.33-along;
      float trail=smoothstep(-pixel,pixel,behind)*exp2(-max(behind,0.0)*22.0);
      float width=dot(ray,axis)/max(.0007,pixel*.64);
      float fade=smoothstep(.0,.16,passTime)*(1.0-smoothstep(.8,1.25,passTime));
      sky+=vec3(.6,1.4,2.2)*fade*trail*exp2(-width*width);
    }

    // Fixed in the gap between the towers on the left of the starting view.
    vec3 moon=normalize(vec3(.51,.49,.71));
    float radius=.044;
    float angle=length(ray-moon);
    float disc=1.0-smoothstep(radius-pixel*.75,radius+pixel*.75,angle);
    float aureole=exp2(-angle*9.0);
    sky+=vec3(.16,.42,.9)*(aureole*.52+exp2(-angle*32.0)*1.34);
    vec3 east=normalize(cross(moon,vec3(0.,1.,0.)));
    vec2 uv=vec2(dot(ray,east),dot(ray,cross(east,moon)))/radius;
    float z=sqrt(max(0.0,1.0-dot(uv,uv)));
    vec2 lunar=uv/(1.0+z*.52);
    float rock=texture2D(uWeather,lunar*.27+.31).r;
    float detail=texture2D(uWeather,lunar*.86+.52).r;
    float maria=smoothstep(.39,.59,rock+.32*(detail-.5));
    float sun=dot(vec3(uv,z),normalize(vec3(-.47,.26,.84)));
    vec3 face=vec3(.22,.38,.56)+vec3(2.4,3.15,3.65)*smoothstep(-.15,.58,sun)*(.54+.46*maria);
    sky=mix(sky,face,disc);

    // Two high layers slide at different speeds. An offset sample toward
    // the moon picks out the leading silver edges of the lower clouds.
    vec2 plane=ray.xz/(h+.115);
    vec2 drift=vec2(1.0,.24)*uSkyTime;
    vec2 low=plane*.17+drift*.0019;
    vec2 high=plane*vec2(.29,.51)+drift*.0031;
    float cirrus=texture2D(uWeather,high).r;
    float density=texture2D(uWeather,low).r+.29*(cirrus-.5);
    float cover=smoothstep(.41,.68,density+.15*uCloudCover)*smoothstep(.01,.17,h);
    float light=texture2D(uWeather,low+(.17*moon.xz/(moon.y+.115)-plane*.17)*.06).r;
    float rim=clamp((density-light)*4.0,0.0,1.0);
    vec3 cloud=vec3(.026,.061,.149)+vec3(.082,.132,.22)*(rim+.66*horizon);
    cloud+=vec3(.2,.39,.68)*aureole*(.62+rim);
    sky=mix(sky,cloud,cover*(.83-.31*disc+.14*uCloudCover));
    return mix(vec3(.007,.017,.054),sky,smoothstep(-.18,.02,ray.y));
  }
`

// Reuse the landing sphere and its original title shader. Passing a world
// direction keeps the moon stationary as the player turns, climbs or dashes.
export function installSky(scene,cover={value:0}){
  const material=scene.children.find(m=>m.isMesh&&m.material.uniforms?.uHorizon&&m.material.uniforms.uTop)?.material
  if(!material)return
  const time={value:0},blend={value:0}
  Object.assign(material.uniforms,{uCloudCover:cover,uWeather:{value:cloudField()},uSkyTime:time,uSkyBlend:blend})
  material.vertexShader='varying vec3 vSkyRay;\n'+material.vertexShader.replace('void main(){',`
    void main(){
      vSkyRay=(modelMatrix*vec4(position,1.0)).xyz-cameraPosition;
  `)
  material.fragmentShader=nightShader+material.fragmentShader.replace('void main()', 'void landingSky()')+`
    void main(){
      landingSky();
      if(uSkyBlend>0.0){
        gl_FragColor.rgb=mix(gl_FragColor.rgb,nightSky(normalize(vSkyRay)),uSkyBlend);
      }
    }
  `
  material.needsUpdate=true
  return {
    setProgress(progress){blend.value=MathUtils.smoothstep(progress,.22,.93)},
    advance(dt){time.value+=dt}
  }
}

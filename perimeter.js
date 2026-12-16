import * as T from 'three'

// Original city blocks occupy [-280,280]. The road runs on the same y=0
// ground as the streets. The rail follows a rounded square outside them.
export const cityEdge=280, roadLimit=302
const tangent=270, radius=roadLimit-tangent

export function insideRoad(x,z){
  const dx=Math.max(0,Math.abs(x)-tangent),dz=Math.max(0,Math.abs(z)-tangent)
  return dx*dx+dz*dz<=radius*radius
}

// Slide along the curved rail without removing tangential velocity.
export function constrainRunner(pos,vel){
  const dx=pos.x-T.MathUtils.clamp(pos.x,-tangent,tangent)
  const dz=pos.z-T.MathUtils.clamp(pos.z,-tangent,tangent)
  const r=radius-.35
  if(dx*dx+dz*dz<=r*r)return
  const d=Math.hypot(dx,dz),nx=dx/d,nz=dz/d
  pos.x-=nx*(d-r)
  pos.z-=nz*(d-r)
  const outward=Math.max(0,vel.x*nx+vel.z*nz)
  vel.x-=nx*outward
  vel.z-=nz*outward
}

export function perimeterRoad(){
  // Bake the road, paint, reflectors and barrier into one static draw.
  const positions=[],colors=[],indices=[],coords=[]
  const asphalt=new T.Color(0x354767),shoulder=new T.Color(0x1d2b48)
  const lane=new T.Color(0x40567a),spill=new T.Color(0x396092)
  const edge=new T.Color(0x7394bc),steel=new T.Color(0x263958)
  const turn=Math.PI/2
  for(let side=0;side<4;side++){
    const c=Math.cos(side*turn),s=Math.sin(side*turn)
    // First run east along the north face, then round the NE corner.
    function vertex(t,r,h,color){
      const a=Math.max(t,0)
      // Match the square city footprint exactly at the inside of each bend.
      if(r===cityEdge-tangent)r/=Math.max(Math.cos(a),Math.sin(a))
      const x=tangent+Math.min(t,0)+Math.sin(a)*r
      const z=-tangent-Math.cos(a)*r
      positions.push(x*c-z*s,h,x*s+z*c)
      // One repeat every six metres, plus six repeats around each corner.
      coords.push(t<0?t/6:6*a/turn,r,h)
      colors.push(color.r,color.g,color.b)
    }
    function strip(a,b,r1,r2,y1,y2,tint,outer=tint){
      const i=positions.length/3
      vertex(a,r1,y1,tint);vertex(b,r1,y1,tint)
      vertex(b,r2,y2,outer);vertex(a,r2,y2,outer)
      indices.push(i,i+1,i+2,i,i+2,i+3)
    }
    function segment(a,b){
      strip(a,b,cityEdge-tangent,16,0,0,shoulder,asphalt)
      strip(a,b,16,22,0,0,asphalt,lane)
      strip(a,b,22,28,0,0,lane,asphalt)
      strip(a,b,28,31.5,0,0,asphalt,spill)
      strip(a,b,31.5,radius,0,0,spill,steel)
      strip(a,b,radius,radius,0,.83,steel,edge)
      strip(a,b,radius,radius+.46,.83,.83,steel)
      strip(a,b,radius+.46,radius+.46,.83,-1.6,shoulder)
    }
    for(let i=-90;i<0;i++)segment(i*6,(i+1)*6)
    for(let i=0;i<32;i++)segment(i*turn/32,(i+1)*turn/32)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setAttribute('road',new T.Float32BufferAttribute(coords,3))
  geometry.setIndex(indices)
  // Paint in the surface pass so markings and rail lights never compete
  // for depth. Filter thin lines as they shrink below one screen pixel.
  const material=new T.ShaderMaterial({
    vertexColors:true,side:T.DoubleSide,
    vertexShader:`
      attribute vec3 road;
      varying vec3 coord,base;
      void main(){
        coord=road;
        base=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 coord,base;
      float band(float x,float halfWidth,float pixel){
        return clamp((halfWidth-abs(x))/pixel+.5,0.,1.)*min(1.,2.*halfWidth/pixel);
      }
      void main(){
        float cycle=coord.x,r=coord.y,h=coord.z;
        vec3 pixel=max(fwidth(coord),vec3(.0001));
        float dash=band(fract(cycle)-.5,.22,pixel.x);
        float stud=band(fract(cycle)-.5,.035,pixel.x);
        vec3 surface=base;
        if(r<${radius}.0-.001){
          float paint=band(r-29.68,.08,pixel.y)
            +dash*(band(r-22.,.08,pixel.y)+band(r-15.,.075,pixel.y));
          surface=mix(base,vec3(.17,.30,.51),min(1.,paint));
        }else if(abs(r-${radius}.0)<.001){
          surface=mix(base,vec3(.045,.46,1.65),band(h-.65,.03,pixel.z));
          vec3 reflector=cycle>0.?vec3(1.65,.75,.16):vec3(.72,1.45,2.2);
          surface=mix(surface,reflector,stud*band(h-.39,.21,pixel.z));
        }
        gl_FragColor=vec4(surface,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const mesh=new T.Mesh(geometry,material)
  mesh.name='Perimeter road'
  return mesh
}

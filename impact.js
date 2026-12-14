import * as T from 'three'

const {smoothstep}=T.MathUtils
// At 32 m/s², these speeds correspond to drops of 16 and 72 metres.
export const impactStrength=speed=>smoothstep(speed,32,68)

export function createImpact(scene,rush){
  const root=new T.Group(),pose=new T.Object3D()
  root.name='Pavement impact'
  root.visible=false
  scene.add(root)
  function batch(geometry,count){
    const mesh=new T.InstancedMesh(geometry,new T.MeshBasicMaterial({
      transparent:true,depthWrite:false
    }),count)
    mesh.frustumCulled=false
    root.add(mesh)
    return mesh
  }
  const cracks=batch(new T.PlaneGeometry().rotateX(-Math.PI/2),12*12*2)
  // Bake facet shading so the fragments read even on unlit streets.
  const stone=new T.DodecahedronGeometry(1),normals=stone.attributes.normal
  const colors=[]
  for(let i=0;i<normals.count;i++){
    const light=.58+.33*normals.getY(i)+.22*normals.getX(i)
    colors.push(light,light,light)
  }
  stone.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const chips=batch(stone,36)
  chips.material.vertexColors=true
  chips.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const dark=new T.Color(0x01040b),lip=new T.Color(0x7797be)
  const fragments=Array.from({length:36},()=>({}))
  const motion={pitch:0,crouch:0,fov:0}
  let age=Infinity,weight=0

  // Stop the fracture at changes in pavement height. Each cut has a thin lit edge.
  function fracture(sameLevel){
    cracks.count=0
    function split(x,z,angle,length,steps,width,fork){
      for(let i=0;i<steps;i++){
        const a=angle+(Math.random()-.5)*1.1
        const dx=Math.cos(a)*length,dz=Math.sin(a)*length
        if(!sameLevel(root.position.x+x+dx,root.position.z+z+dz))break
        const w=width*(1-i/steps)
        pose.rotation.set(0,-a,0)
        for(const edge of [false,true]){
          const offset=edge?w*.55:0
          pose.position.set(x+dx*.5-Math.sin(a)*offset,.023,z+dz*.5+Math.cos(a)*offset)
          pose.scale.set(length+w*.45,1,edge?w*.23:w)
          pose.updateMatrix()
          cracks.setMatrixAt(cracks.count,pose.matrix)
          cracks.setColorAt(cracks.count++,edge?lip:dark)
        }
        x+=dx;z+=dz
        if(fork&&(i===1||i===4))split(x,z,a+(i===1?.85:-.85),length*.8,3,w*.53,false)
      }
    }
    for(let i=0;i<12;i++){
      split(0,0,(i+Math.random()*.65)*Math.PI/6,(.27+Math.random()*.31)*weight,6,(.032+Math.random()*.054)*weight,true)
    }
    cracks.instanceMatrix.needsUpdate=true
    if(cracks.instanceColor)cracks.instanceColor.needsUpdate=true
  }

  function strike(pos,speed,sameLevel){
    const strength=impactStrength(speed)
    if(!strength)return 0
    age=0
    weight=strength
    root.visible=weight>.16&&!!sameLevel
    if(root.visible){
      root.position.copy(pos)
      fracture(sameLevel)
      for(const [i,p] of fragments.entries()){
        const a=i*2.4,r=(2+Math.random()*6)*Math.sqrt(weight)
        p.x=Math.cos(a)*r;p.z=Math.sin(a)*r
        p.up=(3+Math.random()*6)*Math.sqrt(weight)
        p.size=(.02+Math.random()*.067)*weight
        chips.setColorAt(i,new T.Color(0x99b6e6).multiplyScalar(.12+Math.random()*.8))
      }
      chips.instanceColor.needsUpdate=true
    }
    return strength
  }

  function debris(){
    chips.count=0
    for(const p of fragments){
      const y=age*(p.up-12*age)
      if(y<=0)continue
      const s=Math.min(p.size,y)
      pose.position.set(p.x*(age+.06),y,p.z*(age+.06))
      pose.rotation.set(age*p.x*3,p.up,age*p.z*4)
      pose.scale.set(s,s*.46,s*.8)
      pose.updateMatrix()
      chips.setMatrixAt(chips.count++,pose.matrix)
    }
    chips.visible=chips.count>0
    if(chips.visible)chips.instanceMatrix.needsUpdate=true
  }

  function update(dt,downSpeed,reduced){
    age+=dt
    if(root.visible){
      root.visible=age<8
      cracks.material.opacity=.94*(1-smoothstep(age,4,8))
      if(age<.8)debris()
      else chips.visible=false
    }
    const hit=!reduced&&age<.65&&downSpeed>=0?weight:0
    const t=hit?age*13:0
    motion.crouch=hit*t*Math.exp(1-t)
    motion.pitch=hit?-.145*motion.crouch+hit*.052*Math.sin(age*54)*Math.exp(-age*9):0
    motion.fov=-7*motion.crouch
    if(rush){
      const opacity=reduced?0:Math.max(impactStrength(downSpeed),hit*Math.max(0,1-age/.18))
      if(opacity>0)rush.style.opacity=opacity
      if(rush.hidden!==(opacity===0))rush.hidden=opacity===0
    }
  }
  function reset(){
    age=Infinity
    root.visible=false
    update(0,0,false)
  }
  return {motion,update,strike,reset}
}

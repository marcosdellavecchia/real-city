import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const V=T.Vector3
const {clamp,lerp,damp}=T.MathUtils
const fabric=0x172437, rubber=0x0a101d, shell=0x345073, edge=0x69859f
const cyan=new T.Color(.04,1.95,3.1), ice=new T.Color(.48,1.4,2.2)

// One vertex-coloured draw per articulated part. Bake local highlights so
// the gloves remain readable even in the darkest alleys.
function shape(build){
  const positions=[],colors=[]
  function add(g,color,x,y,z,rx=0,ry=0,rz=0){
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
    const {position:p,normal:n}=g.attributes, tint=new T.Color(color)
    for(let i=0;i<(g.index?.count??p.count);i++){
      const k=g.index?g.index.getX(i):i
      const light=.73+.32*n.getY(k)-.19*n.getZ(k)+.12*n.getX(k)
      positions.push(p.getX(k),p.getY(k),p.getZ(k))
      colors.push(tint.r*light,tint.g*light,tint.b*light)
    }
  }
  function plate(color,x,y,z,w,h,d,rx=0,ry=0,rz=0){
    add(new RoundedBoxGeometry(w,h,d,1,Math.min(.022,w*.21,h*.21,d*.21)),color,x,y,z,rx,ry,rz)
  }
  // Elliptical cross sections running down the body.
  function taper(color,y,top,bottom,length,depth=1,z=0){
    add(new T.CylinderGeometry(top,bottom,length,12).scale(1,1,depth),color,0,y,z)
  }
  build(plate,taper)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return geo
}

function glove(side,curl){
  return shape(box=>{
    box(fabric,0,0,-.054,.099,.058,.129)
    box(shell,0,.027,-.064,.089,.021,.076)
    box(rubber,0,.038,-.062,.065,.004,.042)
    for(let j=-1;j<=1;j++)
      box(j===0?ice:cyan,side*j*.015,.041,-.062,.006,.003,.026,0,-side*.35)
    for(let i=0;i<4;i++){
      const x=side*(i-1.5)*.024
      let y=.007,z=-.103+Math.max(i-1,0)*.005
      const scale=[.97,1.05,.96,.8][i]
      box(edge,x,.026,z,.021,.023,.026)
      for(let j=0;j<3;j++){
        const angle=-.08-curl*[.65,1.72,2.64][j]
        const length=scale*[.044,.03,.023][j]
        const dy=Math.sin(angle)*length,dz=-Math.cos(angle)*length
        box(j===1?shell:rubber,x,y+dy/2,z+dz/2,.022,.026,length+.008,angle)
        y+=dy
        z+=dz
      }
    }
    box(fabric,-side*.049,-.012,-.057,.039,.043,.067,-.23,side*.47)
    box(shell,-side*.068,-.022,-.092,.031,.035,.059,-.36,-side*curl*.86)
    box(rubber,-side*(.07-.023*curl),-.032,-.124+.015*curl,.029,.03,.043,-.14,-side*curl*1.34)
  })
}

// Limb meshes are built pointing down local -Y. Solve a two-link chain in
// the plane of the target and bend hint, keeping elbows out and knees forward.
const axis=new V(),bend=new V(),joint=new V(),xAxis=new V(),yAxis=new V(),zAxis=new V()
const basis=new T.Matrix4()
function orient(mesh,start,end){
  mesh.position.copy(start)
  yAxis.subVectors(start,end)
  mesh.scale.y=yAxis.length()
  yAxis.normalize()
  xAxis.set(1,0,0).addScaledVector(yAxis,-yAxis.x).normalize()
  zAxis.crossVectors(xAxis,yAxis)
  mesh.quaternion.setFromRotationMatrix(basis.makeBasis(xAxis,yAxis,zAxis))
}
function limb(upper,lower,start,end,hint,a,b){
  axis.subVectors(end,start)
  const distance=clamp(axis.length(),Math.abs(a-b)+.01,a+b-.001)
  axis.normalize()
  const along=(distance*distance+a*a-b*b)/(2*distance)
  bend.copy(hint).addScaledVector(axis,-axis.dot(hint)).normalize()
  joint.copy(start).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(Math.max(0,a*a-along*along)))
  end.copy(start).addScaledVector(axis,distance)
  orient(upper,start,joint)
  orient(lower,joint,end)
}

export function createRunner(scene){
  const root=new T.Group()
  root.name='REAL runner'
  root.visible=false
  scene.add(root)
  const material=new T.MeshBasicMaterial({vertexColors:true})
  function part(name,geometry){
    const mesh=new T.Mesh(geometry,material)
    mesh.name=name
    root.add(mesh)
    return mesh
  }
  // Leg and arm sections use metres along their local axis until normalized.
  function bone(name,length,build){
    return part(name,shape(build).scale(1,1/length,1))
  }
  const body=part('Torso',shape((box,taper)=>{
    taper(fabric,.25,.216,.147,.49,.6)
    taper(rubber,.04,.174,.18,.1,.8)
    box(edge,0,.046,-.142,.092,.059,.022)
    box(rubber,0,.046,-.157,.069,.04,.011)
    for(const s of [-1,1]){
      box(shell,s*.09,.39,-.103,.17,.163,.072,-.17,s*.17,s*.08)
      box(cyan,s*.097,.358,-.144,.105,.008,.008,0,s*.17,s*.16)
      box(rubber,s*.143,.29,-.11,.039,.38,.024,0,s*.2,-s*.17)
      box(shell,s*.153,.048,-.067,.079,.114,.107)
    }
  }))
  const sides=[-1,1].map(s=>{
    const upper=bone('Sleeve',.32,(box,taper)=>{
      taper(fabric,-.15,.079,.057,.35)
      taper(shell,-.092,.084,.079,.109)
      taper(edge,-.15,.08,.08,.009)
    })
    const forearm=bone('Gauntlet',.29,(box,taper)=>{
      taper(fabric,-.133,.064,.041,.333)
      taper(shell,-.132,.073,.053,.195)
      taper(fabric,-.278,.044,.042,.087)
      taper(rubber,-.234,.057,.054,.047)
      taper(cyan,-.25,.055,.055,.009)
      taper(edge,-.26,.051,.051,.008)
      box(rubber,0,-.136,-.062,.069,.159,.018,.1)
      box(cyan,0,-.135,-.072,.009,.119,.006,.1)
    })
    const open=glove(s,0)
    open.morphAttributes.position=[glove(s,1).attributes.position]
    const hand=part('Glove',open)
    const thigh=bone('Thigh',.437,(box,taper)=>{
      taper(fabric,-.208,.101,.076,.465,1.1)
      taper(rubber,-.19,.098,.094,.055,1.09)
      box(shell,s*.043,-.24,-.069,.091,.206,.047,.08,-s*.28)
      box(edge,s*.056,-.23,-.095,.01,.131,.006,.08,-s*.28)
    })
    const shin=bone('Shin',.431,(box,taper)=>{
      taper(fabric,-.2,.076,.049,.452)
      box(shell,0,-.021,-.068,.142,.16,.066)
      box(rubber,0,-.018,-.098,.097,.089,.023)
      box(cyan,0,-.038,-.111,.06,.008,.007)
      box(shell,0,-.211,-.059,.102,.19,.041,.09)
      taper(rubber,-.38,.065,.061,.086)
    })
    const boot=part('Boot',shape(box=>{
      box(rubber,0,-.077,-.064,.133,.046,.298)
      box(fabric,0,-.023,-.068,.126,.095,.281)
      box(shell,0,-.016,-.163,.128,.082,.095)
      box(cyan,0,-.052,-.21,.091,.009,.006)
      for(let i=0;i<3;i++)box(edge,0,.027,-.042-i*.028,.094,.011,.011)
    }))
    return {s,upper,forearm,hand,thigh,shin,boot}
  })

  const target=new V(),shoulder=new V(),hip=new V(),foot=new V(),wrist=new V(),hint=new V()
  const localVel=new V(),up=new V(0,1,0)
  let time=0,phase=0,run=0,drive=0,air=0,climb=0,dash=0,impact=0,previousY=0
  function reset(){
    time=phase=run=drive=air=climb=dash=impact=previousY=0
  }
  function update(dt,pos,velocity,yaw,pitch,climbing,boosting,clearance){
    root.visible=true
    root.position.copy(pos)
    root.rotation.y=yaw
    time+=dt
    localVel.copy(velocity).applyAxisAngle(up,-yaw)
    const speed=Math.hypot(localVel.x,localVel.z)
    const grounded=!climbing&&velocity.y===0
    if(grounded&&previousY< -4)impact=Math.min(1,-previousY/22)
    previousY=velocity.y
    impact=damp(impact,0,11,dt)
    run=damp(run,grounded?Math.min(1,speed/12):0,13,dt)
    drive=damp(drive,grounded?clamp(-localVel.z/19,-.55,1):0,13,dt)
    air=damp(air,!grounded&&!climbing?1:0,15,dt)
    climb=damp(climb,climbing?1:0,18,dt)
    dash=damp(dash,boosting?1:0,boosting?24:9,dt)
    phase+=Math.PI*dt*(climbing?4:Math.min(5.6,speed/3.5)*run)
    const breath=Math.sin(time*2.6)*.007
    const waist=.923-(.045-.036*Math.cos(phase*2))*run-.105*impact-.045*air
    const lookDown=T.MathUtils.smoothstep(-pitch,.52,1.48)
    body.position.set(0,waist,.18)
    body.rotation.x=lerp(-.08-.1*run-.13*dash,.36,lookDown)
    body.rotation.y=-Math.sin(phase)*.094*drive
    for(const {s,upper,forearm,hand,thigh,shin,boot} of sides){
      const stride=s*Math.sin(phase), lift=Math.max(0,s*Math.cos(phase))
      const tuck=air*(s===1 ? .24 : .11)
      hip.set(s*.101,waist,.152)
      foot.set(s*.126+stride*run*localVel.x/Math.max(1,speed)*.081,
        .1+lift*lift*run*.155+tuck+climb*(.15+.12*stride),
        -.06+stride*run*localVel.z/Math.max(1,speed)*.242-tuck*.68-climb*.16)
      limb(thigh,shin,hip,foot,hint.set(s*.17,0,-1),.437,.431)
      boot.position.copy(foot)
      boot.rotation.set(-.23*lift*run-.23*air,s*-.09,0)

      // Swing opposite the leading leg. Angles start at vertical, with
      // a slight delay at the elbow so the forearm follows the shoulder.
      const swing=-s*Math.sin(phase)*drive
      const upperAngle=-.1-.05*run+.96*swing
      const bendAngle=.23+.92*run+.36*Math.abs(drive)-.19*s*Math.sin(phase-.32)*drive
      const lowerAngle=upperAngle+bendAngle
      const inward=.016+.035*run+.045*swing
      const radius=Math.sqrt(.29**2-inward**2)
      shoulder.set(s*.204,waist+.484+breath,.088-.043*run+.2*lookDown-.035*swing)
      hint.set(s*.065,-.313*Math.cos(upperAngle),-.313*Math.sin(upperAngle))
      wrist.set(-s*inward,-radius*Math.cos(lowerAngle),-radius*Math.sin(lowerAngle))
        .add(hint).add(shoulder)

      // Blend into a balance pose in the air and alternate reaches on walls.
      const reach=Math.max(air,dash)
      wrist.lerp(target.set(s*(.36-.12*dash),1.37+.065*s-.095*impact,-.38-.09*dash+.055*s),reach)
      wrist.lerp(target.set(s*.215,1.56-.235*stride,-.29),climb)
      const room=clearance(wrist)
      const brace=Math.max(climb,clamp((.2-wrist.z-room)/.16,0,1))
      wrist.z=Math.max(wrist.z,-room+.197-.134*brace)
      hint.lerp(target.set(s*.18,-.32,.15),Math.max(reach,brace))
      limb(upper,forearm,shoulder,wrist,hint,.32,.29)
      hand.position.copy(wrist)
      const tilt=lerp(lowerAngle-Math.PI/2,.06,reach)
      hand.rotation.set(lerp(tilt,1.43,brace),s*lerp(inward*3,.18,reach)*(1-brace),
        -s*lerp(1.27-.32*run,.18,reach)*(1-brace),'XYZ')
      hand.morphTargetInfluences[0]=clamp(.24+.52*run-.63*air-.8*brace,0,1)
    }
  }
  return {root,update,reset}
}

import {palette,cleanSuit} from './suits.js'
import {gestureDuration} from './protocol.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const V=T.Vector3
const {clamp,lerp,damp}=T.MathUtils
const fabric=0x172437, rubber=0x0a101d, shell=0x345073, edge=0x69859f
const cyan=new T.Color(.04,1.95,3.1), ice=new T.Color(.48,1.4,2.2)

// One vertex-coloured draw per articulated part. Bake local highlights so
// the gloves remain readable even in the darkest alleys.
function shape(build){
  const positions=[],colors=[],bands=[],shading=[]
  function add(g,color,x,y,z,rx=0,ry=0,rz=0){
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
    const {position:p,normal:n}=g.attributes, tint=new T.Color(color)
    const slot=color===fabric?'fabric':color===shell?'shell':color===cyan?'neon':color===ice?'ice':null
    const start=shading.length
    for(let i=0;i<(g.index?.count??p.count);i++){
      const k=g.index?g.index.getX(i):i
      const light=.73+.32*n.getY(k)-.19*n.getZ(k)+.12*n.getX(k)
      positions.push(p.getX(k),p.getY(k),p.getZ(k))
      colors.push(tint.r*light,tint.g*light,tint.b*light)
      shading.push(light)
    }
    if(slot)bands.push({slot,start,end:shading.length})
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
  // Preserve the baked lighting when changing colors, including glove morphs.
  geo.userData.bands=bands
  geo.userData.shading=new Float32Array(shading)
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
    box(shell,0,.34,.111,.23,.23,.045)
    box(cyan,0,.382,.136,.176,.014,.008)
    box(cyan,0,.305,.136,.014,.145,.008)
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
  // The close camera sits inside the helmet. Attach the exterior only
  // when viewed from outside, including on network avatars.
  const helmet=new T.Mesh(shape((box,taper)=>{
    taper(rubber,-.133,.093,.10,.105)
    taper(shell,.02,.119,.135,.203,1.13)
    taper(edge,.124,.085,.119,.042,1.1)
    box(rubber,0,.018,-.104,.237,.104,.129,-.08)
    box(cyan,0,.029,-.17,.206,.032,.012,-.08)
    box(ice,0,.041,-.177,.123,.008,.008)
    box(shell,0,-.079,-.116,.152,.057,.056,.2)
    box(rubber,0,.005,.137,.18,.072,.03)
    box(cyan,0,.014,.154,.148,.012,.011)
    for(const s of [-1,1]){
      box(shell,.122*s,-.004,.008,.047,.122,.131)
      box(rubber,.145*s,.002,.018,.012,.083,.077)
      box(cyan,.151*s,.01,.018,.008,.014,.063)
      box(edge,.057*s,.137,0,.024,.019,.154)
    }
  }),material)
  helmet.name='Helmet'
  helmet.position.set(0,.648,-.045)
  const pack=new T.Mesh(shape((box,taper)=>{
    taper(rubber,.493,.133,.166,.076,.87)
    for(const s of [-1,1]){
      box(shell,s*.157,.393,.093,.122,.17,.108,.07,0,s*.16)
      box(edge,s*.16,.424,.154,.09,.042,.019,0,0,s*.16)
      box(cyan,s*.15,.375,.153,.106,.013,.016,0,0,s*.24)
      box(rubber,s*.109,.252,.119,.057,.204,.075)
      box(shell,s*.111,.252,.153,.042,.183,.042)
      box(cyan,s*.056,.332,.186,.113,.021,.019,0,0,s*.56)
      box(ice,s*.056,.289,.186,.113,.011,.014,0,0,s*.56)
      box(edge,s*.133,.072,.087,.086,.082,.089)
    }
    box(rubber,0,.278,.148,.174,.281,.063)
    box(shell,0,.196,.179,.119,.091,.022)
    for(let i=0;i<3;i++)box(cyan,0,.176+i*.021,.194,.065,.008,.012)
  }),material)
  pack.name='Backplate'
  function exterior(visible){
    if(visible===!!helmet.parent)return
    if(visible)body.add(helmet,pack)
    else body.remove(helmet,pack)
  }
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
  const motion={step:false,eyeY:0}
  let time,phase,run,drive,air,climb,dash,previousY,impact,landingAge
  let lateral,forward,turn,lastYaw,rise,lead,reel,hang,slide,wall,bank
  function reset(){
    time=phase=run=drive=air=climb=dash=impact=previousY=0
    lateral=forward=turn=rise=landingAge=reel=hang=slide=wall=bank=0
    lastYaw=undefined
    lead=1
    motion.eyeY=0
    motion.step=false
  }
  reset()
  function update(dt,pos,velocity,yaw,pitch,climbing,boosting,clearance,crouch=0,gesture=null,serverTime=0,grappling=false,move=null){
    hang=damp(hang,move?.hanging?1:0,19,dt)
    slide=damp(slide,move?.sliding?1:0,17,dt)
    wall=damp(wall,move?.side||0,14,dt)
    crouch=Math.max(crouch,slide)
    root.visible=true
    root.position.copy(pos)
    root.rotation.y=yaw
    time+=dt
    localVel.copy(velocity).applyAxisAngle(up,-yaw)
    const speed=Math.hypot(localVel.x,localVel.z)
    reel=damp(reel,grappling?1:0,20,dt)
    const grounded=!move?.hanging&&!move?.sliding&&!grappling&&!climbing&&velocity.y===0
    // Let the knees compress over the first 80 ms of contact, then rebound.
    if(grounded&&previousY< -4){
      impact=Math.min(1,-previousY/22)
      landingAge=0
    }
    landingAge+=dt
    const load=impact*landingAge*13*Math.exp(1-landingAge*13)
    if(velocity.y>0&&previousY<=0&&!climbing)lead=Math.cos(phase)>=0?1:-1
    previousY=velocity.y
    rise=damp(rise,clamp(velocity.y/12,-1,1),10,dt)
    // Smooth direction separately from speed so reversing doesn't swap feet.
    const scale=grounded?1/Math.max(speed,5):0
    lateral=damp(lateral,localVel.x*scale,12,dt)
    forward=damp(forward,-localVel.z*scale,12,dt)
    const turnRate=(yaw-(lastYaw??yaw))/Math.max(dt,.001)
    turn=damp(turn,clamp(turnRate,-4,4),9,dt)
    lastYaw=yaw
    run=damp(run,grounded?Math.min(1,speed/12):0,13,dt)
    drive=damp(drive,grounded?clamp(-localVel.z/19,-.55,1):0,13,dt)
    air=damp(air,!grounded&&!climbing?1:0,15,dt)
    climb=damp(climb,climbing?1:0,18,dt)
    dash=damp(dash,boosting?1:0,boosting?24:9,dt)
    const oldPhase=phase
    phase+=Math.PI*dt*(climbing?4:Math.min(4.65,speed/3.5)*run)
    // Contact follows the forward swing, just before the planted leg bears weight.
    motion.step=(climbing||grounded&&speed>2)&&
      Math.floor((oldPhase-1.28)/Math.PI)!==Math.floor((phase-1.28)/Math.PI)
    const breath=.006*Math.sin(time*2.4)+.002*Math.sin(time*4.8-.6)
    // Both perspectives use the same server clock. Climbing, landing
    // and grapple poses keep control of the hands during traversal.
    const age=gesture?serverTime-gesture.start:0
    const blend=T.MathUtils.smoothstep(age,0,.28)*(1-T.MathUtils.smoothstep(age,gestureDuration-.34,gestureDuration))
      *(1-Math.max(climb,air,dash,crouch,reel))
    const action=gesture?.name
    const dance=action==='Dance'?blend*(1-run):0
    const beat=Math.sin(age*8)
    const shift=.1*beat*dance-.032*Math.cos(phase)*run+.004*Math.sin(time*1.7)
    const bounce=.032*Math.cos(phase*2-.68)*run
    const waist=.923-.1*dance*beat*beat-.046*run+bounce-.16*load-.045*air-.31*crouch
    const lookDown=T.MathUtils.smoothstep(-pitch,.52,1.48)
    const lean=.07*lateral*run-.015*turn
    motion.eyeY=.39*bounce-.067*load-.35*crouch
    body.position.set(shift,waist+breath*.36,.18)
    body.rotation.x=lerp(-.08-.11*drive-.13*dash-.16*load-.24*crouch,.36,lookDown)
    body.rotation.y=.34*beat*dance-Math.sin(phase-.14)*.108*drive-.052*turn+.045*climb*Math.sin(phase)
    bank=damp(bank,clamp(turn*.047*run,-.18,.18),10,dt)
    body.rotation.z=-lean+shift*.57-.16*wall+bank
    helmet.rotation.set(clamp(pitch*.64-body.rotation.x*.64,-.75,.77),
      .045*turn-.54*body.rotation.y,-.56*body.rotation.z,'YXZ')
    for(const {s,upper,forearm,hand,thigh,shin,boot} of sides){
      const stride=s*Math.sin(phase), swingPhase=s*Math.cos(phase)
      const lift=Math.max(0,swingPhase+.12*stride)
      const push=Math.max(0,-stride)*lift
      const tuck=air*(.143+.065*s*lead+.066*rise)+.09*reel*(1+s*lead*.5)
      hip.set(s*.101+shift,waist+s*shift*.4,.152-.045*stride*drive)
      foot.set(s*.126+stride*run*lateral*.097+s*.047*crouch,
        .1+run*(.15*lift*lift+.055*push)+tuck+climb*(.15+.12*stride),
        -.06-stride*run*forward*.242-tuck*.68-climb*.16+.155*s*crouch)
      foot.lerp(target.set(s*.15,.105,s===1?-.56:-.29),slide)
      foot.lerp(target.set(s*.14,.27+.09*s,-.23),hang)
      limb(thigh,shin,hip,foot,hint.set(s*.17,0,-1),.437,.431)
      boot.position.copy(foot)
      boot.rotation.set(run*lift*(.28*stride-.17)-air*(.22+.15*rise),
        s*-.09-.18*lateral*run,.055*s*lift*run)

      // Swing opposite the leading leg. Angles start at vertical, with
      // a slight delay at the elbow so the forearm follows the shoulder.
      const swing=-s*Math.sin(phase-.105)*drive-.16*stride*run*Math.abs(lateral)
      const upperAngle=-.1-.05*run+.96*swing+.19*load+.025*Math.sin(time*2.4-s*.5)
      const bendAngle=.23+.92*run+.36*Math.abs(drive)-.19*s*Math.sin(phase-.48)*drive+.2*load
      const lowerAngle=upperAngle+bendAngle
      const inward=.016+.035*run+.045*swing
      const radius=Math.sqrt(.29**2-inward**2)
      shoulder.set(s*.204+shift+.34*lean,waist+.484+breath-.013*swing+s*.18*body.rotation.z,
        .088-.043*run+.2*lookDown-.035*swing-.012*s*turn-.087*crouch)
      hint.set(s*.065,-.313*Math.cos(upperAngle),-.313*Math.sin(upperAngle))
      wrist.set(-s*inward,-radius*Math.cos(lowerAngle),-radius*Math.sin(lowerAngle))
        .add(hint).add(shoulder)

      // Blend into a balance pose in the air and alternate reaches on walls.
      const reach=Math.max(air,dash)
      // One arm leads on takeoff. Widen both arms and extend the legs on descent.
      wrist.lerp(target.set(s*(.385-.055*rise-.12*dash),
        1.31+.095*s*lead+.065*rise+.02*Math.sin(time*4+s),
        -.34-.11*dash+.067*s*lead-.045*rise),reach)
      const pull=s*Math.sin(phase-.25)
      wrist.lerp(target.set(s*(.215+.045*swingPhase),1.55-.24*pull,
        -.29+.13*Math.max(0,-swingPhase)),climb)
      const release=crouch+s*.58*crouch*(1-crouch)
      wrist.lerp(target.set(s*.31,.74+.11*s,-.4+.045*s),release)
      let pose=0,angle=0,roll=0,curl=0
      if(blend>0){
        if(action==='Wave'&&s===1){
          pose=blend
          target.set(.34+.115*Math.sin(age*13),1.73+.03*Math.cos(age*13),-.34)
          angle=1.43;roll=-.45*Math.sin(age*13)
        }else if(action==='Salute'&&s===1){
          pose=blend
          target.set(.245,1.6,-.19)
          angle=.15;roll=-1.25
        }else if(action==='Cheer'){
          pose=blend
          target.set(s*.36,1.78+.1*Math.cos(age*11),-.22)
          angle=1.34;curl=1
        }else if(dance>0){
          pose=dance
          target.set(s*.4+shift,1.31+s*beat*.33,-.31+.1*Math.cos(age*8))
          angle=.68+s*.55*beat;curl=.7
        }
        if(pose){
          wrist.lerp(target,pose)
          hint.lerp(target.set(s*.48,-.4,.14),pose)
        }
      }
      if(s===1)wrist.lerp(target.set(.24,1.48+.52*Math.sin(pitch),-.58*Math.cos(pitch)),reel)
      wrist.lerp(target.set(s*.22,1.76,-.35),hang)
      if(s*wall>0)wrist.lerp(target.set(s*.48,1.42,-.31),Math.abs(wall))
      const room=clearance(wrist)
      const brace=Math.max(climb,clamp((.2-wrist.z-room)/.16,0,1))
      wrist.z=Math.max(wrist.z,-room+.197-.134*brace)
      hint.lerp(target.set(s*.18,-.32,.15),Math.max(reach,brace))
      limb(upper,forearm,shoulder,wrist,hint,.32,.29)
      hand.position.copy(wrist)
      const tilt=lerp(lerp(lowerAngle-Math.PI/2,.04+.18*rise,reach),-.48,release)
      hand.rotation.set(lerp(tilt,1.43,brace),s*lerp(inward*3,.18,reach)*(1-brace),
        -s*lerp(1.27-.32*run,.18,Math.max(reach,release))*(1-brace),'XYZ')
      hand.rotation.x=lerp(hand.rotation.x,angle,pose)
      if(action==='Salute')hand.rotation.y=lerp(hand.rotation.y,1.24,pose)
      hand.rotation.z=lerp(hand.rotation.z,roll,pose)
      const fingers=clamp(.24+.52*run-.63*air-.8*brace-.24*crouch,0,1)
      hand.morphTargetInfluences[0]=lerp(lerp(fingers,curl,pose),.95,s===1?reel:0)
    }
  }
  let current=0
  function setSuit(value){
    const id=cleanSuit(value)
    if(id===current)return
    current=id
    const colors=palette(id)
    const neon=colors.neon===palette(0).neon?cyan:new T.Color(colors.neon).multiplyScalar(3.1)
    const tint={shell:new T.Color(colors.shell),fabric:new T.Color(colors.fabric),neon,
      ice:neon===cyan?ice:neon.clone().lerp(new T.Color(1,1,1),.35)}
    for(const {geometry} of [...root.children,helmet,pack]){
      const {bands,shading}=geometry.userData
      const attr=geometry.attributes.color
      for(const {slot,start,end} of bands){
        const c=tint[slot]
        for(let i=start;i<end;i++)attr.setXYZ(i,c.r*shading[i],c.g*shading[i],c.b*shading[i])
      }
      attr.needsUpdate=true
    }
  }
  return {root,update,reset,motion,setSuit,exterior,wrist:sides[1].hand}
}

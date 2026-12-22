import * as T from 'three'

// A critically damped spring for pitch and roll. Use the closed-form step
// so a slow frame cannot launch the chassis away from the wheels.
function spring(state,key,goal,dt){
  const rate=key+'Rate',omega=13
  const offset=state[key]-goal,travel=state[rate]+omega*offset
  const decay=Math.exp(-omega*dt)
  state[key]=goal+(offset+travel*dt)*decay
  state[rate]=(state[rate]-omega*travel*dt)*decay
}

export function suspension(car,speed,yawRate,dt){
  const s=car.suspension??={pitch:0,pitchRate:0,bank:0,bankRate:0,speed}
  if(dt<=0)return s
  const acceleration=(speed-s.speed)/dt
  s.speed=speed
  spring(s,'pitch',T.MathUtils.clamp(acceleration*.002,-.052,.037),dt)
  const force=T.MathUtils.clamp(speed*yawRate/36,-1,1)
  spring(s,'bank',force*(car.type===4?-.32:.075),dt)
  return s
}

// Damage belongs to the shared vehicle. It is cosmetic and never changes
// the collision hull or the steering model used for network prediction.
export function dent(car,force,front){
  if(force<=8)return
  const end=front?'nose':'tail'
  car[end]=Math.min(1,(car[end]||0)+(force-8)/44)
}

export function chassisMaterial(){
  const mat=new T.MeshBasicMaterial({vertexColors:true})
  mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec4 chassis; attribute float wheel;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`
      #include <begin_vertex>
      if(wheel<.5){
        float crush=position.x>0.?chassis.z:chassis.w;
        float endZone=smoothstep(1.52,2.22,abs(position.x))*crush;
        float fold=sin(position.z*14.+position.y*7.);
        transformed.x-=sign(position.x)*endZone*(.26+.045*fold);
        transformed.y+=position.x*chassis.x-position.z*chassis.y+endZone*(.05+.06*fold);
        transformed.z+=chassis.y*(position.y-.44);
        vColor.rgb*=1.-endZone*(.55+.24*fold);
      }`)
  }
  return mat
}

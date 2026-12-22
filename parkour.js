import {Vector3,MathUtils} from 'three'

const up=new Vector3(0,1,0),down=new Vector3(0,-1,0)
const axes=[new Vector3(1,0,0),new Vector3(-1,0,0),new Vector3(0,0,1),new Vector3(0,0,-1)]

// These moves supply velocities. The normal wall, floor and ceiling sweeps
// still own position, including during a mantle and a wall kick.
export function createParkour(cast){
  const probe=new Vector3(),face=new Vector3()
  let mantle=0,slide=0,cooldown=0,wallTime=0,lock=0,top=0
  const state={grounded:false,side:0,hanging:false,sliding:false}
  function clear(){
    state.side=0
    state.sliding=state.hanging=false
    mantle=slide=0
  }
  function reset(){
    clear()
    state.grounded=false
    wallTime=cooldown=lock=0
  }
  function land(){
    state.grounded=true
    mantle=state.side=wallTime=0
  }
  function startSlide(v){
    const speed=Math.hypot(v.x,v.z)
    if(!state.grounded||cooldown>0||speed<10||v.y!==0)return false
    slide=.82
    cooldown=1.12
    state.sliding=true
    const gain=Math.min(32,speed+6)/speed
    v.x*=gain;v.z*=gain
    return true
  }
  function jump(v){
    if(!state.hanging&&!state.side)return false
    if(state.hanging){
      v.set(0,12,0)
    }else{
      v.addScaledVector(face,-13)
      v.y=14
    }
    const lift=state.hanging
    clear()
    if(lift)mantle=.42
    lock=.46
    return true
  }
  function advance(dt,p,v,wish,sprint,enabled,drop=false){
    lock-=dt
    cooldown-=dt
    slide-=dt
    state.side=0
    if(!enabled)clear()
    if(mantle>0){
      mantle-=dt
      wish.copy(face).multiplyScalar(p.y>=top ? .56:0)
      return
    }
    state.sliding=slide>0&&state.grounded&&Math.hypot(v.x,v.z)>6
    if(!state.sliding)slide=0

    if(state.hanging){
      // Let go if the support has moved or the player backs away.
      if(drop||wish.dot(face)<-.4||cast(probe.copy(p).setY(top-.1),face,.85)===Infinity){
        clear();lock=.38
      }else{
        v.setScalar(0)
        return
      }
    }
    if(state.sliding){
      const speed=Math.hypot(v.x,v.z)
      v.addScaledVector(wish,dt*5)
      const drag=Math.max(0,speed-17*dt)/Math.max(.01,Math.hypot(v.x,v.z))
      v.x*=drag;v.z*=drag
      return
    }
    if(!enabled||state.grounded||lock>0||v.y< -24||wish.lengthSq()<.5)return
    // A two-height side probe rejects floor trim and short fences.
    for(const dir of axes){
      const alignment=wish.dot(dir)
      const running=sprint&&wallTime<1.3&&Math.abs(alignment)<.38&&v.dot(wish)>8
      const reaching=v.y<0&&alignment>.68
      if(!running&&!reaching)continue
      const d=cast(probe.copy(p).setY(p.y+.72),dir,.68)
      if(!Number.isFinite(d))continue
      if(running){
        if(!Number.isFinite(cast(probe.copy(p).setY(p.y+1.56),dir,.72)))continue
        face.copy(dir)
        state.side=Math.sign(wish.x*dir.z-wish.z*dir.x)
        wallTime+=dt
        v.y=MathUtils.clamp(v.y,-2.5,5)
        wish.addScaledVector(dir,-alignment).normalize()
        return
      }
      // Find a real landing inside the edge, not a thin rail. Check both
      // the space over the landing and the player's vertical exit path.
      probe.copy(p).addScaledVector(dir,d+.52).y+=1.84
      const depth=cast(probe,down,.53)
      if(!Number.isFinite(depth))continue
      top=probe.y-depth
      probe.y=top+.03
      if(Number.isFinite(cast(probe,up,2.1)))continue
      if(Number.isFinite(cast(probe.copy(p).setY(p.y+1.67),up,2.1)))continue
      face.copy(dir)
      state.hanging=true
      v.setScalar(0)
      return
    }
  }
  return {state,land,reset,clear,startSlide,advance,jump}
}

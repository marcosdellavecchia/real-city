import {MathUtils} from 'three'

// Advance on simulation time so pausing also pauses the shutter and recovery.
// There is always a fully covered frame before the position changes.
export function createRespawn(){
  let time=0,covered=false,returned=false,reduced=false
  const state={active:false,cover:0,crouch:0,pitch:0,relocate:false}
  function start(reduceMotion=false){
    if(state.active)return false
    reduced=reduceMotion
    time=0
    covered=returned=false
    state.active=true
    return true
  }
  function advance(dt){
    state.relocate=false
    if(!state.active)return state
    time+=dt
    const close=reduced ? .14 : .21
    const open=close+.075
    const end=reduced ? .4 : .89
    if(covered&&!returned&&dt>0){
      state.relocate=returned=true
      time=close
    }
    if(time>=close)covered=true
    state.cover=MathUtils.smoothstep(time,0,close)*(1-MathUtils.smoothstep(time,open,open+.18))
    state.crouch=returned&&!reduced?1-MathUtils.smoothstep(time,open+.05,end):0
    state.pitch=-.91*state.crouch
    if(time>=end){
      state.active=false
      state.cover=0
    }
    return state
  }
  return {state,start,advance}
}

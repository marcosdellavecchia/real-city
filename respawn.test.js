import test from 'node:test'
import assert from 'node:assert/strict'
import {createRespawn} from './respawn.js'

for(const reduced of [true,false])for(const fps of [15,60,144]){
  test('respawn hides the reset and settles at '+fps+' fps, reduced motion '+reduced,()=>{
    const transition=createRespawn()
    for(let pass=0;pass<2;pass++){
      assert.ok(transition.start(reduced))
      let resets=0,visibleCrouch=false
      for(let frame=0;frame<fps*1.1&&transition.state.active;frame++){
        const prior=transition.state.cover
        assert.equal(transition.start(reduced),false)
        const {relocate,cover,crouch,pitch}=transition.advance(1/fps)
        if(relocate){
          assert.equal(prior,1)
          assert.equal(cover,1)
          resets++
        }
        if(cover<.5&&crouch>.45)visibleCrouch=true
        if(reduced)assert.ok(crouch===0&&pitch===0)
        assert.ok(cover>=0&&cover<=1)
      }
      assert.equal(resets,1)
      assert.equal(visibleCrouch,!reduced)
      assert.equal(transition.state.active,false)
      assert.equal(transition.state.crouch,0)
      assert.equal(transition.state.cover,0)
    }
  })
}

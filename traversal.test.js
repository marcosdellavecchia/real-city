import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {crossings,installCrossings,lines,createZip} from './traversal.js'

test('glass skybridges support both lanes along their entire slope',()=>{
  const scene=new T.Scene(),solids=[]
  installCrossings(scene,solids)
  assert.equal(crossings.length,7)
  for(const mesh of scene.children)assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0),0,.5)
  for(const [a,b] of crossings){
    const start=new T.Vector3(...a),end=new T.Vector3(...b)
    const right=end.clone().sub(start).cross(new T.Vector3(0,1,0)).normalize()
    for(let i=1;i<100;i++)for(const lane of [-1,0,1]){
      ray.ray.origin.lerpVectors(start,end,i/100).addScaledVector(right,lane)
      ray.ray.origin.y+=.34
      const floor=ray.intersectObjects(solids,false)[0]
      assert.ok(floor&&Math.abs(floor.distance-.34)<.01)
    }
  }
})

test('all powered ziplines accept either direction, ease in and allow early release',()=>{
  const zip=createZip(),vel=new T.Vector3()
  assert.equal(zip.begin(new T.Vector3()),false)
  assert.equal(lines.length,6)
  for(const pair of lines)for(const i of [0,1]){
    const pos=pair[i].clone()
    pos.x+=1
    assert.ok(zip.begin(pos))
    assert.equal(zip.begin(pos),false)
    let frames=0
    while(zip.active&&frames++<300){
      const prev=pos.clone()
      zip.advance(1/60,pos,vel)
      assert.ok(pos.distanceTo(prev)<.72)
    }
    assert.ok(!zip.active)
    assert.ok(pos.distanceTo(pair[1-i])<.13)
    assert.equal(vel.length(),0)
    assert.ok(zip.begin(pos))
    for(let j=0;j<60;j++)zip.advance(1/60,pos,vel)
    zip.release()
    assert.ok(!zip.active&&vel.length()>30&&!zip.nearby(pos))
  }
})

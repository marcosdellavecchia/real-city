import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGrapple} from './grapple.js'
import {crossings,installCrossings} from './traversal.js'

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

test('the Skyrail boarding platform supports a grapple landing from the starting roof',()=>{
  const scene=new T.Scene(),solids=[]
  installCrossings(scene,solids)
  const grapple=createGrapple(solids)
  assert.ok(grapple.fire(new T.Vector3(-46,54.83,-260),new T.Vector3(-46,81.78,-174.7)))
  assert.ok(Math.abs(grapple.anchor[1]-82)<.01)
  const ray=new T.Raycaster(new T.Vector3(-46,85,-172.45),new T.Vector3(0,-1,0))
  const platform=ray.intersectObjects(solids,false)[0]
  assert.ok(platform&&Math.abs(platform.point.y-82)<.01)
})

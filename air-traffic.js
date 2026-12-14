import * as T from 'three'

// Horizontal racetracks surveyed above the rooflines. Two passes near the
// Index Beacon, with a lower courier route over the Crypto and Perps roofs.
export const routes=[
  [30,82,-185,39],[-205,80,-205,18],[185,84,-10,31],[-130,129,130,19],
  [95,149,80,32],[-46,82,-264,30],[-60,193,0,30],[0,77,180,37],[99,164,85,39]
]
export function airTraffic(scene,model,batch,place,roofs){
  const ice=new T.Color(.18,2.5,4),red=new T.Color(4,.08,.04)
  const drones=routes.map(()=>new T.Vector3())
  const fleet=batch('Couriers',model((box,disc,add)=>{
    box(0,0,0,1.32,.34,.76,0x365375)
    box(0,-.35,0,.81,.45,.68,0x899eb8)
    box(.69,0,0,.1,.1,.48,ice)
    for(const s of [-1,1]){
      box(0,-.32,s*.35,.74,.05,.025,ice)
      for(const x of [-.49,.49]){
        box(x,.1,s*.59,.15,.1,.75,0x6485a0)
        add(new T.TorusGeometry(.37,.048,5,14).rotateX(Math.PI/2),x,.16,s*.91,0x263858)
        disc(x,.15,s*.91,.31,.033,0x47678f)
        box(x,.156,s*1.29,.16,.065,.065,x>0?ice:red)
      }
    }
  }),routes.length)
  // The plane's route lies outside the playable city. Fade the navigation
  // lights together without spawning point lights or updating vertex data.
  const jet=new T.Mesh(model((box,disc,add)=>{
    add(new T.SphereGeometry(1,12,8).scale(12,1.12,1.27),0,0,0,0x5f7190)
    for(const s of [-1,1]){
      box(-2,0,5.6*s,3,.25,12,0x495b7d,-s*.43)
      box(-9,.4,2.2*s,1.8,.24,4.9,0x405578,-s*.38)
      box(-4.5,.05,10.99*s,.55,.38,.43,s>0?red:ice)
    }
    box(-9,1.6,0,2.2,3,.29,0x556894)
  }),new T.MeshBasicMaterial({vertexColors:true}))
  const beacon=new T.Mesh(new T.SphereGeometry(.44,6,4),new T.MeshBasicMaterial())
  beacon.position.set(-9,3.15,0)
  jet.add(beacon)
  scene.add(jet)
  // One camera-facing particle batch driven by a single shader clock.
  const vents=roofs.filter((_,i)=>i%4===1)
  const clock={value:0}
  const steam=batch('Vent mist',new T.PlaneGeometry(1,1),vents.length*6,new T.ShaderMaterial({
    uniforms:{clock},transparent:true,depthWrite:false,
    vertexShader:`
      uniform float clock;
      varying vec2 v;
      varying float opacity;
      void main(){
        float id=float(gl_InstanceID);
        float t=fract(clock*.28+id*.166667+floor(id/6.)*.37);
        vec4 origin=instanceMatrix[3];
        float drift=sin(id*3.42+clock*.72);
        origin.xyz+=vec3(t*(1.8+drift*.52),3.6*t,drift*.42);
        vec4 p=modelViewMatrix*origin;
        p.xy+=position.xy*(1.1+3.5*t);
        gl_Position=projectionMatrix*p;
        v=uv-.5;
        opacity=.085*smoothstep(.0,.23,t)*(1.-t)*(1.-smoothstep(65.,150.,-p.z));
      }`,
    fragmentShader:`
      varying vec2 v;
      varying float opacity;
      void main(){
        gl_FragColor=vec4(.43,.61,.89,opacity*(1.-smoothstep(.0,.25,dot(v,v))));
      }`
  }))
  vents.forEach(({x,y,z},i)=>{
    for(let j=0;j<6;j++)place(steam,i*6+j,x,y+1.1,z)
  })
  return {drones,update(time,view){
    routes.forEach(([x,y,z,r],i)=>{
      const t=time*7/r+i*2.13
      const p=drones[i].set(x+r*Math.cos(t),y+1.7*Math.sin(t*2)+.18*Math.sin(time*3+i),z+7*Math.sin(t))
      place(fleet,i,p.x,p.y,p.z,Math.atan2(-7*Math.cos(t),-r*Math.sin(t)),.072*Math.sin(t))
    })
    const orbit=time*.083
    jet.position.set(Math.sin(orbit)*444,184+32*Math.sin(orbit*2),Math.cos(orbit)*444)
    jet.rotation.y=orbit
    beacon.material.color.setRGB(5,.15,.08).multiplyScalar(.1+Math.max(0,Math.cos(time*4))**14)
    clock.value=time
    steam.visible=vents.some(p=>view(p.x,p.y,p.z)<150*150)
  }}
}

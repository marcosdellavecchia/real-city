import {MathUtils} from 'three'

// Extend the existing antialiasing pass, before grain and the HTML HUD.
export function createTurbo(){
  const strength={value:0}
  function install(material){
    const anchor='gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );'
    if(!material.fragmentShader.includes(anchor))return
    material.uniforms.uTurbo=strength
    material.fragmentShader='uniform float uTurbo;\n'+material.fragmentShader.replace(anchor,anchor+`
      if (uTurbo > 0.0) {
        // Protect the road ahead and the chase car in the lower center.
        vec2 ray = vUv - vec2(0.5, 0.60);
        float edge = smoothstep(0.18, 0.55, length(ray * vec2(1.12, 0.76)));
        float carMask = smoothstep(0.10, 0.27, abs(ray.x)) + smoothstep(0.35, 0.55, vUv.y);
        float amount = uTurbo * edge * min(1.0, carMask);
        if (amount > 0.001) {
          vec3 streak = vec3(0.0);
          // Stable subpixel jitter breaks up repeated silhouettes on neon signs.
          float jitter = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
          for (int i = 0; i < 8; i++) {
            float t = (float(i) + jitter) / 8.0;
            streak += texture(tDiffuse, vUv - ray * (0.055 * amount * t)).rgb * (1.5 - t);
          }
          gl_FragColor.rgb = mix(gl_FragColor.rgb, streak / (8.5 - jitter), 0.78 * amount);
        }
      }`)
  }
  function update(dt,speed,boost,reduced){
    const target=boost?MathUtils.smoothstep(speed,9,36):0
    const rate=target>strength.value?10:15
    strength.value=reduced||speed<=0?0:MathUtils.damp(strength.value,target,rate,dt)
    if(strength.value<.001)strength.value=0
  }
  return {install,update}
}

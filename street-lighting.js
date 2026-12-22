import {neonShader,towerNeon,avenueNeon} from './neon.js'
import {surfaceNoise,surfaceFinish,surfaceDetail,rainFinish} from './surfaces.js'
import {facadeShader,towerVertex} from './architecture.js'
import {districts} from './districts.js'
import {Color, DataTexture, LinearFilter, MathUtils, RedFormat, Vector3} from 'three'

// Bake the landing camera's initial orbit into the light rig. The positions,
// directions and spotlight targets then stay in city space for every view.
export function fixedLights(lights, pose, reference) {
  const offset = new Vector3().fromArray(pose.position).sub(new Vector3().fromArray(pose.target))
  const yaw = Math.atan2(offset.x, offset.z) - Math.atan2(reference.x, reference.z)
  const up = new Vector3(0, 1, 0)
  const rotate = point => new Vector3().fromArray(point).applyAxisAngle(up, yaw).toArray()
  return lights.map(source => {
    if (!source.follow) return source
    const light = {...source, follow:false}
    if (source.type === 'directional') {
      light.azimuth = MathUtils.euclideanModulo(source.azimuth + MathUtils.radToDeg(yaw) + 180, 360) - 180
    } else {
      light.position = rotate(source.position)
    }
    if (source.target) light.target = rotate(source.target)
    return light
  })
}

// The GLB has a hidden glow card under each bulb. Accumulate their overlapping
// soft footprints once. A broad falloff lets neighbouring lamps blend into
// one another, and the remaining headroom limits brightness at intersections.
const span = 600
const size=1024,scale=size/span,radius=28*scale
function paint(pixels,lights,x0,x1,z0,z1){
  for(const {x,z,off} of lights){
    if(off||x+radius<x0||x-radius>x1||z+radius<z0||z-radius>z1)continue
    for(let j=Math.max(z0,Math.ceil(z-radius));j<=Math.min(z1,z+radius);j++){
      for(let i=Math.max(x0,Math.ceil(x-radius));i<=Math.min(x1,x+radius);i++){
        const d2=((i-x)**2+(j-z)**2)/(scale*scale)
        const intensity=.48*Math.exp(-d2/32)+.37*Math.exp(-d2/106)
        const index=j*size+i
        pixels[index]+=Math.round((255-pixels[index])*intensity)
      }
    }
  }
}

export function streetMap(scene){
  const lights=[],pixels=new Uint8Array(size*size)
  scene.updateMatrixWorld(true)
  scene.traverse(mesh=>{
    if(!mesh.isMesh||!mesh.userData.streetGlowCard)return
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
    const point=mesh.geometry.boundingBox.getCenter(new Vector3()).applyMatrix4(mesh.matrixWorld)
    lights.push({x:point.x*scale+size/2-.5,z:point.z*scale+size/2-.5,point})
  })
  paint(pixels,lights,0,size-1,0,size-1)
  const texture=new DataTexture(pixels,size,size,RedFormat)
  texture.minFilter=texture.magFilter=LinearFilter
  texture.needsUpdate=true
  // Repaint only the affected footprint. Neighbouring lamps overlap it.
  texture.extinguish=bulbs=>{
    let x0=size,x1=0,z0=size,z1=0
    for(const light of lights){
      if(light.off||!bulbs.some(b=>(b.x-light.point.x)**2+(b.z-light.point.z)**2<.25))continue
      light.off=true
      x0=Math.min(x0,Math.max(0,Math.ceil(light.x-radius)))
      x1=Math.max(x1,Math.min(size-1,Math.floor(light.x+radius)))
      z0=Math.min(z0,Math.max(0,Math.ceil(light.z-radius)))
      z1=Math.max(z1,Math.min(size-1,Math.floor(light.z+radius)))
    }
    if(x0>x1)return
    for(let j=z0;j<=z1;j++)pixels.fill(0,j*size+x0,j*size+x1+1)
    paint(pixels,lights,x0,x1,z0,z1)
    texture.needsUpdate=true
  }
  return texture
}

// Apply small colour variations to the existing lit windows. District ranges
// taper off before the next landmark, with no new light sources or passes.
const districtWindows=districts.map(({x,z,accent})=>{
  const rgb=new Color(accent).toArray().map(c=>c.toFixed(4)).join(', ')
  return `
    {
      vec2 delta = vDarkWorld.xz - vec2(${x}.0, ${z}.0);
      float influence = 1.0 - smoothstep(900.0, 12100.0, dot(delta, delta));
      windowTint = mix(windowTint, vec3(${rgb}), 0.34 * localWindows * influence);
    }
  `
}).join('')

export function installStreetLighting(scene,phase={value:0},officeClock={value:0},weather={wet:{value:0},time:{value:0}}) {
  const map = {value:streetMap(scene)}
  const noise = {value:surfaceNoise()}
  const amount = {value:0}
  const materials = new Set()
  const pavingMaterials = new Set()
  const streets = new Set()
  const categories = new Set(['plate','furniture','buildings','roofObjects','streetLights'])
  scene.traverse(mesh => {
    if (mesh.isMesh && categories.has(mesh.userData.cat) && mesh.material.isMeshStandardMaterial){
      materials.add(mesh.material)
      if(mesh.userData.cat==='plate')streets.add(mesh.material)
      if(mesh.userData.cat==='plate'||mesh.userData.cat==='roofObjects')pavingMaterials.add(mesh.material)
    }
  })
  for (const material of materials) {
    const compile = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    const finish=streets.has(material)?'avenue':pavingMaterials.has(material)?'roof':'standard'
    material.customProgramCacheKey = () => key + '-street-and-roof-lighting-' + finish
    material.onBeforeCompile = function(shader, renderer) {
      compile.call(this, shader, renderer)
      const tower=shader.fragmentShader.includes('totalEmissiveRadiance += win * windowTint')
      const paving=!tower && pavingMaterials.has(material)
      const avenue=paving&&streets.has(material)
      if(avenue)shader.uniforms.uNeonPhase=phase
      if(paving){
        shader.uniforms.uSurfaceNoise=noise
        shader.uniforms.uWetness=weather.wet
        shader.uniforms.uRainTime=weather.time
      }
      if(tower){
        shader.uniforms.uOfficeClock=officeClock
        shader.vertexShader='varying float vTower; varying float vRoof;\n'+shader.vertexShader.replace(
          '#include <begin_vertex>', '#include <begin_vertex>\n'+towerVertex+'\n vRoof = modelMatrix[3].y * 2.0;')
        shader.fragmentShader=facadeShader+shader.fragmentShader
      }
      shader.uniforms.uStreetMap = map
      shader.uniforms.uStreetMix = amount
      // The landing materials already provide world coordinates for the six
      // edge fades. Keep both streets and moonlit roofs readable at the edges.
      shader.fragmentShader = `
        ${tower||avenue ? neonShader : ''}
        ${tower ? 'varying float vRoof;' : ''}
        uniform sampler2D uStreetMap;
        uniform float uStreetMix;
        ${tower ? 'vec3 cityWindowTint; vec3 cityWindowEmission;' : ''}
        ${paving ? 'uniform sampler2D uSurfaceNoise; uniform float uWetness, uRainTime;' : ''}
        float streetLevel(float y) {
          return uStreetMix * (1.0 - smoothstep(3.0, 29.0, abs(y)));
        }
      ` + shader.fragmentShader
        .replace('totalEmissiveRadiance += win * windowTint', `
          float localWindows = uStreetMix * (1.0 - smoothstep(65.0, 200.0, length(cameraPosition - vDarkWorld)));
          ${districtWindows}
          // Crossfade the existing distant windows into individual rooms.
          cityWindowTint = windowTint;
          cityWindowEmission = totalEmissiveRadiance;
          totalEmissiveRadiance += win * windowTint`)
        .replace('#include <lights_physical_fragment>', `
          ${tower ? 'cityWindowEmission = totalEmissiveRadiance - cityWindowEmission;' : ''}
          #include <lights_physical_fragment>`)
        .replace('#include <metalnessmap_fragment>', `
          #include <metalnessmap_fragment>
          // Broaden wet-road highlights and keep the underlying asphalt visible.
          float streetMix = streetLevel(vDarkWorld.y);
          roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.59), streetMix);
          metalnessFactor *= 1.0 - 0.75 * streetMix;
          ${tower ? `
          // Retain sharper environment highlights on the two glass finishes.
          float facadeMix = uStreetMix * (1.0 - smoothstep(48.0, 128.0, length(cameraPosition - vDarkWorld)));
          float glazed = facadeMix * (vTower < .25 || vTower >= .75 ? 1.0 : .45);
          roughnessFactor = mix(roughnessFactor, .31, glazed);
          metalnessFactor = mix(metalnessFactor, .19, glazed);` : ''}
          ${paving ? surfaceFinish : ''}
        `)
        .replace('cityDarkness(vDarkWorld,0.0)',
          'mix(cityDarkness(vDarkWorld,0.0), 1.0, max(0.82 * streetMix, 0.72 * moonMix))')
        .replace('#include <opaque_fragment>', `
          vec3 albedo = sqrt(max(diffuseColor.rgb, vec3(0.0)));
          // Soften the blue cast on reflected light only. Keep neon and lit
          // windows in their original hues, and keep distant towers blue.
          float distanceToEye = length(cameraPosition - vDarkWorld);
          float localFill = uStreetMix * (1.0 - smoothstep(40.0, 230.0, distanceToEye));
          vec3 reflected = outgoingLight - totalEmissiveRadiance;
          float brightness = dot(reflected, vec3(0.2126, 0.7152, 0.0722));
          outgoingLight += 0.36 * localFill * (vec3(brightness) - reflected);
          if (streetMix > 0.0) {
            vec3 bounce = vec3(0.105, 0.15, 0.215);
            if (vDarkWorld.y < 14.0) {
              float pool = textureLod(uStreetMap, vDarkWorld.xz / ${span}.0 + 0.5, 0.0).r;
              float heightFade = 1.0 - smoothstep(5.0, 14.0, vDarkWorld.y);
              bounce += vec3(0.96, 0.82, 0.63) * pool * heightFade;
            }
            outgoingLight += streetMix * bounce * (vec3(0.36) + 1.8 * albedo);
          }

          // Fixed high moon. A little tilt picks out sloping edges and stairs.
          vec3 surface = inverseTransformDirection(normal, viewMatrix);
          vec3 moon = normalize(vec3(-0.22, 1.0, 0.16));
          float moonMix = uStreetMix * smoothstep(5.0, 22.0, vDarkWorld.y)
                        * smoothstep(0.0, 0.55, surface.y)
                        * max(dot(surface, moon), 0.0);
          outgoingLight += moonMix * vec3(0.17, 0.235, 0.32) * (vec3(0.52) + albedo);
          ${tower ? `
          outgoingLight = towerSurface(vDarkWorld, surface, normalize(cameraPosition - vDarkWorld),
            outgoingLight, cityWindowEmission, cityWindowTint, facadeMix);` : ''}
          ${paving ? surfaceDetail+rainFinish : ''}
          ${tower ? towerNeon : avenue ? avenueNeon : ''}
          // Gentle aerial perspective separates overlapping distant towers.
          float hazeMix = .27 * uStreetMix * smoothstep(72.0, 400.0, distanceToEye);
          outgoingLight = mix(outgoingLight, vec3(.036,.086,.21), hazeMix);
          #include <opaque_fragment>
        `)
    }
    material.needsUpdate = true
  }
  const progress=t=>{amount.value=MathUtils.smoothstep(t,.2,.94)}
  progress.extinguish=map.value.extinguish
  return progress
}

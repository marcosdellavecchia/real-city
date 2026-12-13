import {DataTexture, LinearFilter, MathUtils, RedFormat, Vector3} from 'three'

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
export function streetMap(scene) {
  const size = 1024, scale = size / span
  const pixels = new Uint8Array(size * size)
  const point = new Vector3()
  scene.updateMatrixWorld(true)
  scene.traverse(mesh => {
    if (!mesh.isMesh || !mesh.userData.streetGlowCard) return
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    mesh.geometry.boundingBox.getCenter(point).applyMatrix4(mesh.matrixWorld)
    const x = point.x * scale + size / 2 - .5
    const z = point.z * scale + size / 2 - .5
    const radius = 28 * scale
    for (let j=Math.max(0, Math.ceil(z-radius)); j<=Math.min(size-1,z+radius); j++) {
      for (let i=Math.max(0, Math.ceil(x-radius)); i<=Math.min(size-1,x+radius); i++) {
        const d2 = ((i-x)**2 + (j-z)**2) / (scale*scale)
        // Balance a defined centre with a soft spill into the next lamp.
        const intensity = .48*Math.exp(-d2/32) + .37*Math.exp(-d2/106)
        const index = j*size+i
        pixels[index] += Math.round((255-pixels[index])*intensity)
      }
    }
  })
  const texture = new DataTexture(pixels,size,size,RedFormat)
  texture.minFilter = texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

export function installStreetLighting(scene) {
  const map = {value:streetMap(scene)}
  const amount = {value:0}
  const materials = new Set()
  const categories = new Set(['plate','furniture','buildings','roofObjects','streetLights'])
  scene.traverse(mesh => {
    if (mesh.isMesh && categories.has(mesh.userData.cat) && mesh.material.isMeshStandardMaterial)
      materials.add(mesh.material)
  })
  for (const material of materials) {
    const compile = material.onBeforeCompile
    const key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => key + '-street-and-roof-lighting'
    material.onBeforeCompile = function(shader, renderer) {
      compile.call(this, shader, renderer)
      shader.uniforms.uStreetMap = map
      shader.uniforms.uStreetMix = amount
      // The landing materials already provide world coordinates for the six
      // edge fades. Keep both streets and moonlit roofs readable at the edges.
      shader.fragmentShader = `
        uniform sampler2D uStreetMap;
        uniform float uStreetMix;
        float streetLevel(float y) {
          return uStreetMix * (1.0 - smoothstep(3.0, 29.0, abs(y)));
        }
      ` + shader.fragmentShader
        .replace('#include <metalnessmap_fragment>', `
          #include <metalnessmap_fragment>
          // Broaden wet-road highlights and keep the underlying asphalt visible.
          float streetMix = streetLevel(vDarkWorld.y);
          roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.59), streetMix);
          metalnessFactor *= 1.0 - 0.75 * streetMix;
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
          // Panel joints at climbing distance. Fade before the lines become
          // subpixel so distant facades keep their original appearance.
          vec2 panels = abs(surface.y) > 0.7 ? vDarkWorld.xz / vec2(2.8, 1.4)
            : vec2(abs(surface.x) > 0.7 ? vDarkWorld.z : vDarkWorld.x, vDarkWorld.y) / vec2(2.8, 3.2);
          vec2 footprint = max(fwidth(panels), vec2(0.0001));
          vec2 edge = abs(fract(panels + 0.5) - 0.5);
          vec2 seam = 1.0 - smoothstep(vec2(0.004), vec2(0.009) + footprint, edge);
          seam *= 1.0 - smoothstep(vec2(0.01), vec2(0.04), footprint);
          float nearDetail = (1.0 - smoothstep(12.0, 48.0, distanceToEye))
                           * smoothstep(0.5, 2.0, vDarkWorld.y);
          outgoingLight *= 1.0 - 0.24 * nearDetail * max(seam.x, seam.y);
          #include <opaque_fragment>
        `)
    }
    material.needsUpdate = true
  }
  return progress => { amount.value = MathUtils.smoothstep(progress,.2,.94) }
}

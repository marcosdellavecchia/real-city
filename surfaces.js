import {DataTexture,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping,RedFormat} from 'three'

// A repeatable, mipmapped grain field shared across asphalt and concrete.
// Sample at two scales to break up the smooth specular response of the GLB.
export function surfaceNoise(){
  const size=256,bytes=new Uint8Array(size*size)
  let state=773
  for(let i=0;i<bytes.length;i++){
    state=(Math.imul(state,1664525)+1013904223)>>>0
    bytes[i]=state>>>24
  }
  const map=new DataTexture(bytes,size,size,RedFormat)
  map.wrapS=map.wrapT=RepeatWrapping
  map.generateMipmaps=true
  map.minFilter=LinearMipmapLinearFilter
  map.magFilter=LinearFilter
  map.needsUpdate=true
  return map
}

export const surfaceFinish=`
  vec2 groundUV = vDarkWorld.xz;
  float grit = texture2D(uSurfaceNoise, groundUV * .23).r - .5;
  float wear = texture2D(uSurfaceNoise, groundUV / 83.0).r - .5;
  float wet = texture2D(uSurfaceNoise, groundUV / 520.0).r + wear * .27;
  float paving = uStreetMix * (1.0 - smoothstep(20.0, 80.0, length(cameraPosition - vDarkWorld)));
  float road = paving * (1.0 - smoothstep(.2, 2.0, abs(vDarkWorld.y)));
  float water = max(smoothstep(.56, .73, wet),uWetness*.78) * road;
  roughnessFactor = mix(roughnessFactor, .23, water);
  metalnessFactor = mix(metalnessFactor, .22, water);
`

export const surfaceDetail=`
  // Water collects in irregular patches. Dampen the diffuse light and
  // strengthen reflections at low angles, leaving lane paint readable.
  float horizontal = smoothstep(.74, .96, surface.y);
  float grain = (.34 * grit + .15 * wear) * (1.0 - water);
  outgoingLight *= 1.0 + horizontal * (paving * grain - .21 * water);
  vec3 viewToEye = normalize(cameraPosition - vDarkWorld);
  float grazing = 1.0 - clamp(dot(surface, viewToEye), 0.0, 1.0);
  outgoingLight += vec3(.09, .18, .32) * horizontal * water * grazing * grazing;

  // Rooftop expansion joints have a bright lip, a shadowed gap and
  // two recessed fasteners. Distance filtering keeps them stable in motion.
  vec2 panels = groundUV / vec2(2.8, 1.4);
  vec2 fp = max(fwidth(panels), vec2(.0001));
  vec2 edge = abs(fract(panels + .5) - .5);
  vec2 seams = (1.0 - smoothstep(vec2(.003), vec2(.009) + fp, edge))
             * (1.0 - smoothstep(vec2(.01), vec2(.04), fp));
  vec2 lip = (1.0 - smoothstep(vec2(.002), vec2(.006) + fp, abs(edge - .012)))
           * (1.0 - smoothstep(vec2(.004), vec2(.019), fp));
  float screw = 1.0 - smoothstep(.016, .031 + fp.y, length((edge - vec2(.034,.068)) * vec2(2.8,1.4)));
  float roofFinish = horizontal * paving * smoothstep(.5, 2.0, vDarkWorld.y);
  float hardware = screw * (1.0 - smoothstep(.009,.028,fp.y));
  outgoingLight *= 1.0 + roofFinish * (.14 * max(lip.x,lip.y) - .47 * max(seams.x,seams.y) - .54 * hardware);
`

// Project the reflected sightline to lamp height and sample the same
// light map as the diffuse pass, including any knocked-down fixtures.
export const rainFinish=`
  float film = uWetness * horizontal * paving;
  if(film > .001){
    vec2 cell = groundUV * 1.45;
    vec2 seed = textureLod(uSurfaceNoise,(floor(cell)+.5)/256.,0.).rr;
    seed.y = fract(seed.x * 37.13);
    float age = fract(uRainTime * 1.5 + seed.x * 13.);
    float ring = length(fract(cell)-.34-.32*seed);
    float ripple = (1.-smoothstep(.009,.038,abs(ring-.31*age)))*(1.-age);
    ripple *= 1.-smoothstep(4.,13.,distanceToEye);
    float puddle = smoothstep(.29,.68,wet);
    float fresnel = .14+.86*grazing*grazing;
    vec2 rayXZ = -viewToEye.xz/max(.12,viewToEye.y);
    vec2 wobble = vec2(wear,grit)*vec2(.88,.61)+ripple*.22;
    vec2 reflectedUV = groundUV+rayXZ*(5.8+wear*.8)+wobble;
    float lamp = textureLod(uStreetMap,reflectedUV/600.+.5,0.).r;
    vec3 shine = vec3(.065,.16,.38)*fresnel;
    shine += vec3(.88,.72,.58)*lamp*lamp*road;
    outgoingLight *= 1.-film*(.16+.18*puddle+.23*road);
    outgoingLight += film*((.35+.84*puddle)*shine+vec3(.10,.29,.46)*ripple);
  }
`

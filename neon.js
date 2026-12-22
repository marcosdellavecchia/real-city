import {avenues} from './city-life.js'

// The core is specified in metres. Spread its energy over a pixel at distance
// so narrow tubes don't pop on and off during a fast turn or the arrival.
export const neonShader=`
  uniform float uNeonPhase;
  vec3 neonTube(float d, float radius, float pixel, vec3 tint) {
    float width = max(radius, pixel * .62);
    float core = (1.0 - smoothstep(.35 * width, 1.55 * width, d)) * radius / width;
    float halo = exp2(-d * 3.8) * .44 + exp2(-d * 1.45) * .075;
    return tint * (core * 3.6 + halo) + vec3(.24,.67,.94) * core * core;
  }
`

export const towerNeon=`
  // The original tower meshes are centred halfway up each building.
  // Use the same crown elevation for the glass and the set-back floor slabs.
  float crown = vRoof - 1.35;
  float acrossWall = abs(surface.z) > abs(surface.x) ? vDarkWorld.x : vDarkWorld.z;
  vec2 wallPixel = max(fwidth(vec2(acrossWall, vDarkWorld.y)), vec2(.0001));
  float wallFade = uStreetMix * (1.0 - smoothstep(98.0, 240.0, distanceToEye))
                 * (1.0 - smoothstep(.1, .68, abs(surface.y)));
  if (wallFade > .001) {
    vec3 electric = vec3(.012,.24,1.85);
    vec3 accent = vTower > .91 ? vec3(.63,.105,1.46) :
                  vTower > .74 ? vec3(.01,.85,1.45) : vec3(.018,.42,1.62);
    float y = vDarkWorld.y;
    float rim = abs(y - crown);
    float baseLine = abs(y - (vTower < .5 ? 3.76 : 7.51));
    vec3 tubes = neonTube(rim,.115,wallPixel.y,electric);
    tubes += neonTube(baseLine,.072,wallPixel.y,accent) * .78;

    // Alternate vertical spines and recessed double bands across the city.
    if (vTower < .48 || vTower > .84) {
      float bay = vTower < .25 ? 3.8 : vTower < .48 ? 2.55 : 4.5;
      float axis = abs(mod(acrossWall + 3.0 * bay, 6.0 * bay) - 3.0 * bay);
      float span = smoothstep(3.6,4.0,y) * (1.0 - smoothstep(crown,crown+.25,y));
      tubes += neonTube(axis,.068,wallPixel.x,accent) * span;
      tubes += neonTube(abs(axis-.31),.024,wallPixel.x,electric) * span * .53;
    } else {
      float belt = abs(mod(y + 15.0, 30.0) - 15.0);
      tubes += neonTube(belt,.083,wallPixel.y,electric) * smoothstep(10.0,13.0,y);
      tubes += neonTube(abs(y - crown + .48),.039,wallPixel.y,accent) * .72;
    }
    outgoingLight += tubes * wallFade;
  }
`

// Reuse the traffic routes so that the moving light runs in the direction
// of its lane, with a gap before each turnaround.
export const avenueNeon=`
  float roadPixel = max(fwidth(vDarkWorld.z), .0001);
  float streetFade = horizontal * uStreetMix * (1.0 - smoothstep(.12,.42,abs(vDarkWorld.y)))
                   * (1.0 - smoothstep(65.0,140.0,distanceToEye));
  if (streetFade > .001) {
    ${avenues.map(({west,east,z})=>`
    if (vDarkWorld.x > ${west}.0 && vDarkWorld.x < ${east}.0 && abs(vDarkWorld.z - (${z}.0)) < 12.0) {
      float laneZ = vDarkWorld.z - (${z}.0);
      float d = abs(abs(laneZ) - 7.94);
      float ends = smoothstep(0.0,4.0,min(vDarkWorld.x - (${west}.0),${east}.0 - vDarkWorld.x));
      float travel = abs(fract(-sign(laneZ)*vDarkWorld.x/54.0 - uNeonPhase) - .5);
      float pulse = 1.0 - smoothstep(.0,.09,travel);
      vec3 blue = vec3(.008,.23,1.8);
      vec3 edgeLight = neonTube(d,.065,roadPixel,blue);
      edgeLight += blue * water * .31 * exp2(-d * 1.3);
      // Mirror the roadside strip in broken bands across the wet lane.
      float mirrorZ=laneZ-.46*viewToEye.z/max(.075,viewToEye.y)+wear*.48+grit*.28;
      float spread=abs(abs(mirrorZ)-7.94);
      edgeLight += vec3(.025,.56,2.1)*uWetness*(.52+wet)*
                   (.63*exp2(-spread*2.8)+.13*exp2(-spread*.54));
      outgoingLight += streetFade * ends * edgeLight * (.82 + pulse * vec3(.55,1.3,.36));
    }`).join('')}
  }
`

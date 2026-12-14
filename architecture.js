// A building can have separate meshes for its floor plates and glass. Use
// their shared transform, so both choose the same bay width and finish.
export const towerVertex = `
  vec2 lot = floor(modelMatrix[3].xz + 0.5);
  vTower = fract(dot(lot, vec2(0.1031, 0.0617)) + 0.37);
`

export const facadeShader = `
varying float vTower;
uniform float uOfficeClock;
float suiteSeed(vec2 id) {
  vec3 p = fract(id.xyx * vec3(.1031, .1099, .1171));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

// Trace a ray from the window to the first wall, ceiling or floor of a
// shallow room. The furnishings sit on a separate plane in front of it.
vec3 roomInterior(vec2 uv, vec2 slope, float seed, vec3 tint, float aa) {
  vec2 farEdge = mix(uv, 1.0 - uv, step(vec2(0.0), slope));
  vec2 travel = farEdge / max(abs(slope), vec2(.0001));
  float depth = min(1.0, min(travel.x, travel.y));
  vec2 hit = uv + depth * slope;
  float ceiling = step(travel.y, min(travel.x, 1.0)) * step(0.0, slope.y);
  float back = step(1.0, depth);
  float strip = (1.0 - smoothstep(.23, .24 + aa, abs(hit.x - .5)))
              * (1.0 - smoothstep(.052, .06 + aa, abs(depth - .54)));
  float wall = .18 + .25 * back + .28 * ceiling + .23 * hit.y;
  wall *= .6 + .4 * smoothstep(.0, .21, min(hit.x, 1.0 - hit.x) + 1.0 - back);
  // Wall dividers, a desk and a small monitor silhouette.
  wall *= 1.0 - .58 * back * (1.0 - smoothstep(.016, .02 + aa, abs(hit.x - .33)));
  vec2 desk = uv + slope * .47;
  float screen = max(abs(desk.x - (.17 + .66 * fract(seed * 5.0))) - .13, abs(desk.y - .4) - .075);
  screen += step(.74, seed);
  float furniture = min(max(desk.y - .27, abs(desk.x - .5) - .39), screen);
  wall *= 1.0 - .87 * step(.14, seed) * step(.47, depth) * (1.0 - smoothstep(-aa, aa, furniture));
  return tint * (wall + ceiling * strip * 3.5);
}

vec3 towerSurface(vec3 p, vec3 n, vec3 eye, vec3 light, vec3 emission, vec3 tint, float amount) {
  bool front = abs(n.z) > abs(n.x);
  float across = front ? p.x : p.z;
  float plane = front ? p.z : p.x;
  float style = floor(vTower * 4.0);
  // Curtain wall, stone piers, ribbed metal and horizontal ribbon windows.
  vec2 bay = vec2(style < 1.0 ? 3.8 : style < 2.0 ? 2.55 : style < 3.0 ? 3.1 : 4.5, 3.75);
  vec2 grid = vec2(across, p.y) / bay;
  vec2 footprint = max(fwidth(grid), vec2(.0001));
  float aa = max(footprint.x, footprint.y);
  float weight = amount * (1.0 - smoothstep(.045, .16, aa)) *
    (1.0 - smoothstep(.1, .55, abs(n.y))) * smoothstep(.18, .75, p.y);
  if (weight < .001) return light;
  vec3 base = max(light - emission, vec3(.0));
  vec2 cell = floor(grid);
  vec2 uv = fract(grid);
  vec2 edge = min(uv, 1.0 - uv);
  vec2 inset = style < 1.0 ? vec2(.034,.071) : style < 2.0 ? vec2(.135,.17)
             : style < 3.0 ? vec2(.075,.103) : vec2(.023,.235);
  vec2 border = (edge - inset) * bay;
  float reveal = min(border.x, border.y);
  float blur = aa * 1.8;
  float glass = smoothstep(-blur, blur, reveal);
  float bead = 1.0 - smoothstep(.018, .04 + blur, abs(reveal + .036));
  float seed = suiteSeed(cell + vec2(floor(plane + .5), floor(vTower * 211.0)));
  float floorSeed = suiteSeed(vec2(cell.y, floor(vTower * 913.0)));
  vec3 trim = base * (style == 1.0 ? 1.24 : .79) + vec3(.024,.043,.078);
  trim *= .82 + .31 * seed;
  trim *= .57 + .43 * smoothstep(.0, .18, abs(reveal));
  trim += bead * vec3(.105,.15,.22) * (1.0 - smoothstep(.006,.03,aa));
  if (style == 2.0) {
    float flute = .5 + .5 * cos(uv.x * 37.6991);
    trim *= mix(1.0, .48 + flute, 1.0 - smoothstep(.015,.065,aa));
  }
  float facing = max(abs(dot(eye,n)), .09);
  vec2 slope = -vec2(front ? eye.x : eye.z, eye.y) * 3.6 / (bay * facing);
  vec2 pane = (uv - inset) / (1.0 - 2.0 * inset);
  vec3 lamp = mix(tint, vec3(1.0,.67,.39), step(.79, floorSeed) * .85);
  // Only a few rooms change occupancy. Stagger the transitions by suite
  // and ease them over a second to avoid a citywide flicker.
  float cycle = abs(fract(uOfficeClock + seed * 7.0 + floorSeed) - .5);
  float lit = step(.79, seed * .67 + floorSeed * .57);
  lit *= 1.0 - .91 * step(.73, fract(seed * 11.0)) * smoothstep(.31,.34,cycle);
  vec3 room = roomInterior(pane, slope, seed, lamp, aa) * (.032 + lit * (.48 + .48 * seed));
  // Roller shades vary by office. Fade the slats before they alias.
  float shade = smoothstep(.45 - blur, .46 + blur, pane.y - .43 * fract(seed * 3.0)) * step(.59,seed);
  float slat = cos(pane.y * 88.0) * (1.0 - smoothstep(.009,.03,aa));
  room = mix(room, lamp * (.055 + .17 * lit) * (.84 + .14 * slat), shade);
  float fresnel = pow(1.0 - min(1.0,facing), 3.0);
  vec3 glazing = base * (.38 + .34 * fresnel) + room * (1.0 - .78 * fresnel);
  glazing += vec3(.04,.115,.24) * (.26 + .74 * fresnel) * (.75 + .4 * seed);
  // Occlusion underneath the lintel and a specular bevel on the sill.
  glazing *= .64 + .36 * smoothstep(.0, .115, 1.0 - pane.y);
  trim += vec3(.055,.09,.14) * bead * (1.0 - step(.5, uv.y)) *
          step(border.y, border.x) * (1.0 - smoothstep(.008,.03,aa));
  float mullion = 1.0 - smoothstep(.006, .011 + aa, abs(uv.x - .5));
  glazing *= 1.0 - .78 * mullion * (1.0 - smoothstep(.01,.05,aa));
  return mix(light, mix(trim, glazing, glass), weight);
}
`

// Keep this standalone game in sync with the desktop landing page.
import {resolve} from 'node:path'
import {cpSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
const landing=resolve(process.argv[2] || '../real-landing')
const sourcePath=file=>resolve(landing,file)
const sources = [
  'option-1-x-background.js', 'gpu-test.js',
  'landing-colorways.js', 'color-state.js', 'intro-raster-shader.js',
  // city-batching.js is game-specific and tracks breakable vertex ranges.
  'intro-render-state.js', 'city-light-rig.js',
  'billboard-layout.js', 'billboard-tokens.js', 'billboard-video.js',
  'landing-look-fast.json', 'landing-midnight.json', 'camera-route.json'
]
mkdirSync('landing', {recursive:true})
// Add one hook to the game's copy after camera placement and before the
// depth/fog passes. The landing engine's public set() rebuilds billboard and
// overlay state, which is inappropriate for per-frame lighting interpolation.
const engine='real-city-option-1-x.js'
const source=readFileSync(sourcePath(engine),'utf8')
const anchor='j&&bp(b,p,j,pm),Qf(b,D)'
const fxaa='Ie=new Cn(om),'
if(source.split(fxaa).length!==2)throw new Error('Review the game FXAA hook')
if(source.split(anchor).length!==2 || !source.includes('Ce=Hp(') || !source.includes('Oe=new Io('))
  throw new Error('Review the game camera hook for this landing engine version')
writeFileSync('landing/'+engine,source.replace(fxaa,fxaa+'i.configureFXAA?.(Ie.material),').replace(anchor,
  'j&&bp(b,p,j,pm),j&&i.beforeCityRender?.(b,j,Oe,Ce.darkUniforms,o,t),Qf(b,D)'))
for (const file of sources) cpSync(sourcePath(file),'landing/'+file)
for (const file of ['windows-fc5a6871cc6a.webp','ground-3d1f904573ca.webp','billboard-media'])
  cpSync(sourcePath('assets/'+file),'assets/'+file,{recursive:true})
cpSync(sourcePath('assets/city-fast.glb'),'city-fast.glb')
cpSync(sourcePath('logo.png'),'assets/real.png')
cpSync(sourcePath('favicon.ico'),'assets/favicon.ico')

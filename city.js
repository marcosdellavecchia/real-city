import {installWeather} from './weather.js'
import {createTurbo} from './turbo.js'
import {installSky} from './sky.js'
import {createFlightLighting} from './arrival.js'
import {fixedLights,installStreetLighting} from './street-lighting.js'
import engine from './landing/real-city-option-1-x.js?v=21'
import {validateLandingSettings} from './landing/option-1-x-background.js'
import {mergeColorState} from './landing/color-state.js'

export async function loadCity(onFrame) {
  const [base, midnight, route] = await Promise.all(
    ['landing-look-fast', 'landing-midnight', 'camera-route'].map(async name => {
      const response = await fetch('./landing/' + name + '.json')
      if (!response.ok) throw new Error('Missing ' + name)
      return response.json()
    })
  )
  const look = mergeColorState(base, midnight.setup)
  const params = validateLandingSettings(look, engine.DEFAULTS)
  const lighting = createFlightLighting(params)
  // Restore native resolution on smaller displays. Keep the previous scale
  // for large/HiDPI canvases once the extra pixels exceed a 1.5 MP budget.
  const density=Math.min(globalThis.devicePixelRatio||1,params.pixelRatio)
  const renderScale=Math.max(.75,Math.min(1,Math.sqrt(1500000/(innerWidth*innerHeight))/density))
  const turbo=createTurbo()
  const city = engine.create({
    configureFXAA:turbo.install,
    beforeCityRender: lighting.apply,
    params: {
      // Batch undeformed streets. The landing plate stretches pavement
      // into the driving lanes if its deformation is baked into the batches.
      ...params, plate:{...params.plate,on:false}, parallax:0,
      lights:fixedLights(params.lights,route.standardCamera,engine.lightDirection(0,0)),
      glitch:0, grainAnimate:false,
      pixelFlicker:{...params.pixelFlicker, on:false},
      // This corridor clears the buildings and crosses the initial sightline.
      train: {...params.train, on:true, animate:true, rails:true,
        route:'east-west', offset:-168, elevation:80, speed:42, cars:5, phase:.27},
      dust: {...params.dust, on:true, animate:true, count:460,
        color:'#8bcfff', size:1.1, opacity:.24, speed:.29}
    },
    rasterStyle: {...look.raster, mode:'original'},
    width: innerWidth, height: innerHeight,
    assets: new URL('./assets/', import.meta.url).href,
    files: {'city.glb': new URL('./city-fast.glb', import.meta.url).href},
    quality:'high', fixedBillboardLayout:true, batchStatic:true,
    lazyOriginalAds:true, floatTargets:true, skipIntro:true,
    continuousOrbit:true, pointer:false, autoStart:false,
    renderScale, maxFps:60, onFrame
  })
  city.updateTurbo=turbo.update
  document.body.append(city.canvas)
  await city.ready
  // The title still uses the original contour and screen-space fade.
  if(params.plate.on)city.set({plate:params.plate})
  window.addEventListener('resize', () => city.resize(innerWidth, innerHeight))
  city.resize(innerWidth, innerHeight)
  city.setCameraPose(route.standardCamera)
  const weather=city.weather=installWeather(city.scene)
  const sky=installSky(city.scene,weather.wet)
  const neonPhase={value:0}
  const officeClock={value:0}
  const streetLighting = installStreetLighting(city.scene,neonPhase,officeClock,weather)
  city.extinguish=streetLighting.extinguish
  city.advanceAtmosphere = dt => {
    neonPhase.value=(neonPhase.value+dt/6)%1
    officeClock.value=(officeClock.value+dt/43)%1
    sky?.advance(dt)
  }
  city.setFlightProgress = progress => {
    const palette=lighting.setProgress(progress)
    if(palette)city.set(palette)
    streetLighting(progress)
    sky?.setProgress(progress)
  }
  return city
}

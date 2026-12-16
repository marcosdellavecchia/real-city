import {cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
rmSync('dist', {recursive:true, force:true})
mkdirSync('dist')
const scripts = readdirSync('.').filter(name => name.endsWith('.js') && !name.endsWith('.test.js'))
for (const file of [...scripts,'city-fast.glb','assets','landing']) {
  cpSync(file,'dist/'+file,{recursive:true})
}

// Keep the import map local and ship only browser dependencies.
for (const file of [
  'three/LICENSE',
  'three/build/three.module.js',
  'three/examples/jsm/loaders/GLTFLoader.js',
  'three/examples/jsm/geometries/RoundedBoxGeometry.js',
  'three/examples/jsm/libs/meshopt_decoder.module.js',
  'three/examples/jsm/utils/BufferGeometryUtils.js',
  'three-mesh-bvh/LICENSE',
  'three-mesh-bvh/build/index.module.js'
]) cpSync('node_modules/'+file,'dist/vendor/'+file)

// Share crawlers read the initial HTML, before any game code runs.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const site = new URL(process.env.SITE_URL || (host ? 'https://' + host : 'http://127.0.0.1:8090'))
if (!['http:', 'https:'].includes(site.protocol) || site.username || site.password)
  throw new Error('SITE_URL must be a public HTTP or HTTPS URL')
const html = readFileSync('index.html','utf8')
  .replaceAll('./node_modules/','./vendor/')
  .replace(/(<(?:link rel="canonical" href|meta (?:property="og:(?:url|image)"|name="twitter:image") content)=")([^"]+)"/g,
    (_, prefix, path) => prefix + new URL(path, site.origin).href + '"')
const socket=process.env.CITY_SOCKET_URL
if(socket&&!/^wss?:$/.test(new URL(socket).protocol))throw new Error('Use ws:// or wss:// for CITY_SOCKET_URL')
writeFileSync('dist/index.html',socket?html.replace('name="city-socket" content=""',
  'name="city-socket" content="'+new URL(socket).href+'"'):html)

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
  'three/examples/jsm/libs/meshopt_decoder.module.js',
  'three/examples/jsm/utils/BufferGeometryUtils.js',
  'three-mesh-bvh/LICENSE',
  'three-mesh-bvh/build/index.module.js'
]) cpSync('node_modules/'+file,'dist/vendor/'+file)
const html=readFileSync('index.html','utf8').replaceAll('./node_modules/','./vendor/')
writeFileSync('dist/index.html',html)

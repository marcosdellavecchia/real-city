import {createServer} from 'node:http'
import {createReadStream,statSync} from 'node:fs'
import {extname,resolve,sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {WebSocketServer} from 'ws'
import {createWorld,streets} from './world.mjs'

const root=fileURLToPath(new URL('./dist/',import.meta.url))
const types={'.html':'text/html','.js':'text/javascript','.json':'application/json',
  '.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml',
  '.wav':'audio/wav','.mp4':'video/mp4','.webm':'video/webm','.glb':'model/gltf-binary','.woff2':'font/woff2'}

function serve(req,res){
  function fail(code){res.writeHead(code).end()}
  if(!['GET','HEAD'].includes(req.method))return fail(405)
  let path
  try{path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
  catch{return fail(400)}
  if(path.includes('\0'))return fail(400)
  const file=resolve(root,'.'+(path==='/'?'/index.html':path))
  if(!file.startsWith(root)||file.includes(sep+'.'))return fail(404)
  const stat=statSync(file,{throwIfNoEntry:false})
  if(!stat?.isFile())return fail(404)
  let start=0,end=stat.size-1
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range)
  if(range){
    start=Number(range[1])
    if(range[2])end=Math.min(end,Number(range[2]))
    if(start>end)return fail(416)
    res.setHeader('Content-Range',`bytes ${start}-${end}/${stat.size}`)
  }
  res.writeHead(range?206:200,{'Content-Type':types[extname(file)]||'application/octet-stream',
    'Content-Length':end-start+1,'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'})
  if(req.method==='HEAD'||!stat.size)return res.end()
  createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
}

export function hostCity(solids,origin=process.env.CITY_ORIGIN){
  const http=createServer(serve)
  const ws=new WebSocketServer({server:http,path:'/city',maxPayload:1024,
    verifyClient:({origin:source,req})=>!source||source===origin||
      ['https://','http://'].some(s=>source===s+req.headers.host)})
  let world,clock,last,next
  function frame(){
    const now=performance.now()
    world.tick(Math.min(.075,(now-last)/1000))
    last=now
    if(now<next)return
    next=Math.max(next+50,now)
    for(const socket of ws.clients){
      if(!socket.player||socket.readyState!==1)continue
      if(now-socket.last>15000||socket.bufferedAmount>512000){socket.terminate();continue}
      if(socket.bufferedAmount<64000)socket.send(JSON.stringify(world.snapshot(socket.player)))
    }
  }
  ws.on('connection',socket=>{
    socket.on('error',()=>socket.terminate())
    if(!world){
      world=createWorld(solids)
      last=next=performance.now()
      clock=setInterval(frame,1000/60)
    }
    const p=world.join()
    if(!p)return socket.close(4001,'City full')
    socket.player=p
    socket.last=performance.now()
    let budget=80
    socket.on('message',(data,binary)=>{
      const now=performance.now()
      budget=Math.min(80,budget+(now-socket.last)*.06)-1
      socket.last=now
      if(binary||budget<0)return socket.close(1008)
      let msg
      try{msg=JSON.parse(data)}catch{return socket.close(1007)}
      if(Number.isFinite(msg?.ping)){
        socket.send(JSON.stringify({pong:msg.ping}))
        return
      }
      world.input(p,msg)
    })
    socket.on('close',()=>{
      world.leave(p)
      if(!world.players.size){clearInterval(clock);world=null}
    })
    socket.send(JSON.stringify(world.snapshot(p)))
  })
  return http
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const port=Number(process.env.PORT||8090)
  const host=process.env.HOST||(process.env.PORT?'0.0.0.0':'127.0.0.1')
  hostCity(await streets()).listen(port,host,()=>console.log(`REAL City on http://${host}:${port}`))
}

import {footprints,streetPlanner,relative,directions} from './navigation.js'
import {routes,lane} from './routes.js'
import {track} from './circuit.js'
import {crossings} from './traversal.js'

const aqua='#67ffdf',ice='#c9edff'
const hex=n=>'#'+n.toString(16).padStart(6,'0')
function line(c,points,color,width,dash=[]){
  c.beginPath()
  for(const [x,z] of points)c.lineTo(x,z)
  c.lineJoin='round'
  c.setLineDash(dash)
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke()
  c.setLineDash([])
}
function dot(c,x,y,r,color){
  c.fillStyle=color
  c.beginPath()
  c.arc(x,y,r,0,Math.PI*2)
  c.fill()
}
function atlas(blocks){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=1280
  const c=canvas.getContext('2d')
  c.scale(2,2)
  c.translate(320,320)
  c.fillStyle='#0b2039'
  c.fillRect(-302,-302,604,604)
  for(let i=-300;i<=300;i+=25){
    line(c,[[i,-302],[i,302]],'#163250',.5)
    line(c,[[-302,i],[302,i]],'#163250',.5)
  }
  for(const {x,z,w,d,h} of blocks){
    c.fillStyle=h>100?'#325281':'#243f67'
    c.fillRect(x,z,w,d)
    c.strokeStyle='#5179a5'
    c.lineWidth=.65
    c.strokeRect(x,z,w,d)
  }
  for(const road of routes){
    const path=Array.from({length:601},(_,i)=>{const p=lane(road,i/600);return [p.x,p.z]})
    line(c,path,'#132c49',7)
    line(c,path,'#476489',.85)
  }
  line(c,[[-302,-168],[302,-168]],'#bba2fc',1.4,[4,3])
  for(const pair of crossings)line(c,pair.map(([x,,z])=>[x,z]),'#74baff',2)
  return canvas
}

export function createNavigator(solids,sites,guide,rush){
  const blocks=footprints(solids),map=atlas(blocks),route=streetPlanner(blocks)
  const panel=document.querySelector('#navmap'),canvas=panel.querySelector('canvas')
  const c=canvas.getContext('2d'),list=panel.querySelector('ol')
  const rows=sites.map((site,i)=>{
    const item=document.createElement('li')
    item.style.setProperty('--pin',hex(site.accent))
    item.innerHTML='<kbd>'+(i+1)+'</kbd><div>'+site.place+'<small>'+site.name+'</small></div><span></span>'
    list.append(item)
    return item
  })
  let expanded=false,next=0,previousGoal,road=[],lastX,lastZ
  function guidance(pos,yaw,driving){
    const goal=guide.target
    if(!goal||rush.target||pos.y>=6){
      road=[]
      previousGoal=null
      return ''
    }
    if(previousGoal!==goal||Math.hypot(lastX-pos.x,lastZ-pos.z)>1.5){
      road=route(pos,goal)
      previousGoal=goal
      lastX=pos.x;lastZ=pos.z
    }
    return directions(road,pos,goal,yaw,driving)
  }
  function expand(value){
    expanded=value
    panel.classList.toggle('expanded',value)
    canvas.width=canvas.height=value?1200:420
    next=0
  }
  expand(false)
  function draw(now,pos,yaw,driving,people,id,parked){
    if(now<next)return
    next=now+1000/30
    const goal=rush.target||guide.target
    const radius=expanded?320:driving?148:104
    const center=expanded?{x:0,z:0}:pos,angle=expanded?0:yaw
    const scale=canvas.width/2/radius
    const project=p=>relative(p,center,angle)
    c.setTransform(scale,0,0,scale,canvas.width/2,canvas.width/2)
    c.fillStyle='#061022'
    c.fillRect(-radius,-radius,2*radius,2*radius)
    c.save()
    c.rotate(angle)
    c.drawImage(map,-320-center.x,-320-center.z,640,640)
    c.restore()
    const unit=expanded?1:radius/105
    if(rush.target?.nx!==undefined){
      const loop=track.map(project)
      line(c,loop,'#091630',6*unit)
      line(c,loop,'#ffb644',3*unit)
      const marker=project(goal)
      line(c,[project(pos),marker],aqua,1.6*unit,[3*unit,4*unit])
    }else if(goal){
      const path=[project(pos),...road.map(project)]
      if(road.length){
        line(c,path,'#061734',6*unit)
        line(c,path,aqua,3.2*unit)
      }
      line(c,[path.at(-1),project(goal)],aqua,2*unit,[4*unit,3*unit])
    }
    for(const car of parked){
      if(car.driven)continue
      const [x,y]=project(car)
      c.fillStyle='#ffca79'
      c.fillRect(x-2*unit,y-2*unit,4*unit,4*unit)
    }
    for(const player of people){
      if(player.id===id)continue
      const [x,y]=project(player)
      dot(c,x,y,4*unit,'#061734')
      dot(c,x,y,2.8*unit,'#f597fe')
    }
    c.textAlign='center';c.textBaseline='middle'
    for(const [i,site] of sites.entries()){
      const [x,y]=project(site),color=hex(site.accent)
      const seen=guide.visited.has(site.id)
      if(expanded){
        const label=Math.round(Math.hypot(pos.x-site.x,pos.z-site.z))+' m'
        const row=rows[i]
        row.classList.toggle('selected',site===goal)
        const value=(seen?'✓  ':'')+label
        if(row.lastChild.textContent!==value)row.lastChild.textContent=value
        dot(c,x,y,15,'#031024')
        dot(c,x,y,12,color)
        c.font='bold 16px monospace';c.fillStyle='#061124'
        c.fillText(i+1,x,y+1)
      }else{
        dot(c,x,y,6*unit,color)
        dot(c,x,y,(seen?4:2)*unit,'#041027')
      }
    }
    if(goal){
      const [x,y]=project(goal)
      const k=expanded?1:Math.min(1,radius*.81/(Math.hypot(x,y)||1))
      const r=expanded?19:8*unit
      c.beginPath();c.arc(x*k,y*k,r,0,Math.PI*2)
      c.lineWidth=2.5*unit;c.strokeStyle=aqua;c.stroke()
      if(k<1)dot(c,x*k,y*k,4*unit,aqua)
    }
    const [x,y]=project(pos)
    c.save()
    c.translate(x,y);c.rotate(angle-yaw);c.scale(unit,unit)
    line(c,[[0,-10],[7,7],[0,4],[-7,7],[0,-10]],'#021228',3)
    c.fillStyle='white';c.fill()
    c.restore()
    if(!expanded){
      c.fillStyle=ice;c.font='bold '+(12*unit)+'px monospace'
      c.fillText('N',Math.sin(yaw)*radius*.89,-Math.cos(yaw)*radius*.89)
    }
  }
  return {draw,expand,guidance,get expanded(){return expanded}}
}

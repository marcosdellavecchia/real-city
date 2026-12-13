import {typeface} from "./billboard-layout.js";
// Small software 3D renderer: extruded meshes, perspective, face shading and depth sorting.
// It draws into the existing billboard texture so it follows curved panels, fog and camera views.
const TAU=Math.PI*2;
const palettes={solana:['#14f195','#9945ff'],ethereum:['#d6ddfa','#7385bc'],bitcoin:['#ffb44a','#f7931a']};
function shade(hex,m){const c=hex.slice(1).match(/../g).map(x=>Math.min(255,Math.round(parseInt(x,16)*m)));return `rgb(${c.join(',')})`;}
const project=(p,yaw,tilt,cx,cy,size)=>{const c=Math.cos(yaw),s=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt);const x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,y=p[1]*ct-z*st,zz=p[1]*st+z*ct,k=4.5/(4.5-zz);return [cx+x*size*k,cy-y*size*k,zz];};
function extrude(poly,depth,color,faces){const back=poly.map(p=>[p[0],p[1],-depth]),front=poly.map(p=>[p[0],p[1],depth]);faces.push({v:front,color,kind:'front'});faces.push({v:[...back].reverse(),color,kind:'back'});poly.forEach((_,i)=>{let j=(i+1)%poly.length;faces.push({v:[back[i],back[j],front[j],front[i]],color,kind:'edge'});});}
function textureTriangle(ctx,img,src,dst){const [a,b,c]=src,[d,e,f]=dst;const den=a[0]*(b[1]-c[1])+b[0]*(c[1]-a[1])+c[0]*(a[1]-b[1]);const solve=k=>[(d[k]*(b[1]-c[1])+e[k]*(c[1]-a[1])+f[k]*(a[1]-b[1]))/den,(d[k]*(c[0]-b[0])+e[k]*(a[0]-c[0])+f[k]*(b[0]-a[0]))/den,(d[k]*(b[0]*c[1]-c[0]*b[1])+e[k]*(c[0]*a[1]-a[0]*c[1])+f[k]*(a[0]*b[1]-b[0]*a[1]))/den];const x=solve(0),y=solve(1);ctx.save();ctx.beginPath();ctx.moveTo(...d);ctx.lineTo(...e);ctx.lineTo(...f);ctx.closePath();ctx.clip();ctx.transform(x[0],y[0],x[1],y[1],x[2],y[2]);ctx.drawImage(img,0,0);ctx.restore();}
function coinTexture(color){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=color;g.beginPath();g.arc(128,128,124,0,TAU);g.fill();g.strokeStyle='#ffffff70';g.lineWidth=3;g.beginPath();g.arc(128,128,113,0,TAU);g.stroke();g.fillStyle='#ffffff';g.save();g.translate(128,128);g.rotate(.15);g.beginPath();g.moveTo(-43,-66);g.lineTo(9,-66);g.bezierCurveTo(61,-66,65,-27,34,-11);g.bezierCurveTo(75,4,60,66,10,66);g.lineTo(-43,66);g.lineTo(-43,46);g.lineTo(-29,46);g.lineTo(-29,-46);g.lineTo(-43,-46);g.closePath();g.moveTo(-7,-45);g.lineTo(10,-45);g.bezierCurveTo(38,-45,38,-20,10,-20);g.lineTo(-7,-20);g.closePath();g.moveTo(-7,1);g.lineTo(14,1);g.bezierCurveTo(46,1,44,45,12,45);g.lineTo(-7,45);g.closePath();g.fill('evenodd');g.fillRect(-20,-85,10,24);g.fillRect(0,-85,10,24);g.fillRect(-20,61,10,24);g.fillRect(0,61,10,24);g.restore();return c;}
// Background, grid and copy don't move: paint them once per look into two layers and
// only redraw the turning token between them (24 times a second).
function tokenLayers(canvas,settings,w,h,type,blue,colors,wide,pad){
 const key=JSON.stringify([w,h,type,blue,settings.backgroundEnabled,settings.background,settings.showCopy,settings.headline,typeface(settings),document.fonts?.check?.(`800 16px ${typeface(settings)}`)]);
 if(canvas.tokenLayers?.key===key)return canvas.tokenLayers;
 const layer=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
 let back=null;
 if(settings.backgroundEnabled){back=layer();const g=back.getContext('2d');g.fillStyle=blue?'#010116':settings.background;g.fillRect(0,0,w,h);const glow=g.createRadialGradient(w*.65,h*.4,0,w*.65,h*.4,w*.65);glow.addColorStop(0,colors[1]+'38');glow.addColorStop(1,colors[1]+'00');g.fillStyle=glow;g.fillRect(0,0,w,h);g.strokeStyle=colors[0]+'14';g.lineWidth=1;for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}for(let y=0;y<h;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}}
 const front=layer(),g=front.getContext('2d');
 const label={solana:'SOLANA',ethereum:'ETHEREUM',bitcoin:'BITCOIN'}[type],symbol={solana:'SOL',ethereum:'ETH',bitcoin:'BTC'}[type];
 g.fillStyle=blue?'#86b3ff':'#dce9ff';g.font=`500 ${Math.max(9,Math.min(w,h)*.028)}px monospace`;g.textAlign='left';g.fillText('REAL / DIGITAL ASSETS',pad,pad*1.15);g.textAlign='right';g.fillStyle=colors[0];g.fillText('◈ 24/7',w-pad,pad*1.15);
 if(settings.showCopy){const tx=wide?pad:w*.5,ty=wide?h*.46:h*.78;g.textAlign=wide?'left':'center';g.fillStyle=colors[0];g.font=`500 ${Math.min(w,h)*.048}px monospace`;g.fillText(symbol+' / 0'+({solana:1,ethereum:2,bitcoin:3}[type]),tx,ty);g.fillStyle=blue?'#a4c9ff':'#f3f7ff';let font=Math.min(wide?w*.075:w*.115,h*.17);g.font=`800 ${font}px ${typeface(settings)}`;while(g.measureText(label).width>w*(wide?.48:.86)&&font>12){font--;g.font=`800 ${font}px ${typeface(settings)}`;}g.fillText(label,tx,ty+font*1.18);g.font=`400 ${Math.min(w,h)*.035}px monospace`;g.fillStyle=blue?'#427cdb':'#91a3bb';g.fillText(settings.headline||'A NEW DIMENSION OF OWNERSHIP',tx,ty+font*1.18+Math.min(w,h)*.09,w*(wide?.47:.85));}
 g.strokeStyle=colors[0]+'80';g.lineWidth=.7;g.beginPath();g.moveTo(pad,h-pad);g.lineTo(w-pad,h-pad);g.stroke();g.fillStyle=colors[0];g.fillRect(pad,h-pad-2,w*.11,4);
 return canvas.tokenLayers={key,back,front};
}
export function renderToken(canvas,settings,time){
 const ratio=settings.width/settings.height;const w=ratio>=1?768:Math.max(128,Math.round(768*ratio)),h=ratio>=1?Math.max(128,Math.round(768/ratio)):768;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}const g=canvas.getContext('2d');g.clearRect(0,0,w,h);
 const type=settings.token||'solana',blue=settings.tokenPalette==='blue',colors=blue?['#237aff','#004eea']:palettes[type],wide=ratio>1.4,pad=Math.min(w,h)*.075;
 const layers=tokenLayers(canvas,settings,w,h,type,blue,colors,wide,pad);
 if(layers.back)g.drawImage(layers.back,0,0);
 const cx=wide?w*.74:w*.5,cy=wide?h*.48:h*.4,size=Math.min(w*(wide?.19:.31),h*(wide?.32:.255))*(settings.tokenScale||1),yaw=time*(settings.tokenSpeed??.45)*.8,tilt=(settings.tokenTilt??12)*Math.PI/180,faces=[];
 if(type==='solana'){
  for(let j=0;j<3;j++){const y=(1-j)*.62,x=j===1?-.12:.12;const poly=j===1?[[-.98+x,y+.2],[.72+x,y+.2],[1+x,y-.2],[-.7+x,y-.2]]:[[-1+x,y-.2],[.7+x,y-.2],[.98+x,y+.2],[-.72+x,y+.2]];extrude(poly,.14,j===0?colors[0]:j===2?colors[1]:blue?'#1464ff':'#66a4cb',faces);}
 }else if(type==='ethereum'){
  const top=[0,1.3,0],a=[-.8,0,0],b=[0,0,.48],c=[.8,0,0],d=[0,0,-.48],tip=[0,-1.18,0];
  [[top,a,b],[top,b,c],[top,c,d],[top,d,a],[a,[0,-.38,0],b],[b,[0,-.38,0],c],[c,[0,-.38,0],d],[d,[0,-.38,0],a],[[a[0],-.23,0],[0,-.57,.43],tip],[[0,-.57,.43],[c[0],-.23,0],tip],[[c[0],-.23,0],[0,-.57,-.43],tip],[[0,-.57,-.43],[a[0],-.23,0],tip]].forEach((v,i)=>faces.push({v,color:colors[i%2],kind:'facet'}));
 }else{const poly=Array.from({length:56},(_,i)=>[Math.cos(i/56*TAU),Math.sin(i/56*TAU)]);extrude(poly,.18,colors[1],faces);}
 const projected=faces.map(f=>({...f,p:f.v.map(p=>project(p,yaw,tilt,cx,cy,size))}));projected.sort((a,b)=>a.p.reduce((v,p)=>v+p[2],0)/a.p.length-b.p.reduce((v,p)=>v+p[2],0)/b.p.length);
 for(const face of projected){const p=face.p;g.beginPath();p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();let lum=face.kind==='edge'?.38+.22*Math.abs(Math.cos(yaw)):face.kind==='facet'?.65+.3*Math.cos(yaw+face.v[0][0]*2):.82+.18*Math.abs(Math.cos(yaw));g.fillStyle=shade(face.color,lum);g.fill();g.strokeStyle=shade(face.color,Math.min(1.25,lum+.22));g.lineWidth=.7;g.stroke();
  if(type==='bitcoin'&&(face.kind==='front'||face.kind==='back')){const isFront=Math.cos(yaw)>0;if((face.kind==='front')===isFront){const z=face.kind==='front'?.185:-.185;const key=colors[1];if(canvas.coinKey!==key){canvas.coinKey=key;canvas.coin=coinTexture(key);}const q=[[-1,1,z],[1,1,z],[1,-1,z],[-1,-1,z]].map(p=>project(p,yaw,tilt,cx,cy,size).slice(0,2));textureTriangle(g,canvas.coin,[[0,0],[256,0],[256,256]],[q[0],q[1],q[2]]);textureTriangle(g,canvas.coin,[[0,0],[256,256],[0,256]],[q[0],q[2],q[3]]);}}
 }
 g.drawImage(layers.front,0,0);
}
export function syncToken(record,settings,draw){if(settings.content!=='token'){if(record.tokenCanvas&&record.image===record.tokenCanvas)record.image=null;return;}record.tokenCanvas??=document.createElement('canvas');record.image=record.tokenCanvas;record.paintedTokenTime=record.tokenTime||0;renderToken(record.tokenCanvas,settings,record.paintedTokenTime);draw();}
// A token that hasn't turned since the last paint (paused motion, animation off) looks the same: skip it.
export function updateToken(record,dt,enabled,draw){if(record.settings.content!=='token'||!record.settings.on)return;record.tokenTime=(record.tokenTime||0)+(enabled&&record.settings.animate?dt:0);const now=performance.now();if(now-(record.lastTokenPaint||0)<1000/24)return;if(record.paintedTokenTime===record.tokenTime&&record.image===record.tokenCanvas)return;record.lastTokenPaint=now;record.paintedTokenTime=record.tokenTime;renderToken(record.tokenCanvas,record.settings,record.tokenTime);record.image=record.tokenCanvas;draw();}

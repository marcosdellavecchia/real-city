export const COLOR_GRADE_DEFAULTS={saturation:1,contrast:1,temperature:0,tint:0};
export const COLOR_KEYS=['colors','knots','grade','colorGrade','exposure','toneMapping','facadeColor','roofColor','groundColor','windowColor','windows','lightColor','lightGlow','ambientSky','ambientGround','ambient','envIntensity','wetness','lights','darkLights','shadows','shadowSize','shadowBias','fog','bgMode','bg','bgTop','bgBottom','horizonColor','horizonGlow','horizonHeight','horizonWidth','bloom','bloomRadius','bloomThreshold','vignette','billboardBrightness'];
export const copy=value=>structuredClone(value);
export const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
export function atPath(object,path){return path.split('.').reduce((value,key)=>value?.[key],object);}
export function putPath(object,path,value){const parts=path.split('.'),last=parts.pop();let target=object;for(const key of parts)target=target[key]??={};target[last]=value;}
export function colorState(base){
  const params=Object.fromEntries(COLOR_KEYS.filter(k=>k in base.params).map(k=>[k,copy(base.params[k])]));
  params.colorGrade={...COLOR_GRADE_DEFAULTS,...params.colorGrade};
  params.lights=(params.lights||[]).map((light,index)=>({...light,id:light.id||`light-${index+1}`,on:light.on!==false}));
  return {version:1,kind:'real-city-color-lighting',params,raster:copy(base.raster)};
}
function number(value,min,max,label){if(!Number.isFinite(value)||value<min||value>max)throw new Error(`${label} must be between ${min} and ${max}.`);}
function color(value,label){if(typeof value!=='string'||!/^#[\da-f]{6}$/i.test(value))throw new Error(`${label} needs a six-digit hex color.`);}
function vector(value,label){if(!Array.isArray(value)||value.length!==3)throw new Error(`${label} needs X, Y and Z.`);value.forEach(v=>number(v,-2000,2000,label));}
export function validateColorGrade(grade){
  if(!grade||typeof grade!=='object'||Array.isArray(grade))throw new Error('Invalid color correction.');
  for(const [key,min,max] of [['saturation',0,2],['contrast',.5,2],['temperature',-1,1],['tint',-1,1]])if(key in grade)number(grade[key],min,max,key);
}
export function validateColorState(state){
  if(state?.kind!=='real-city-color-lighting'||state.version!==1||!state.params)throw new Error('Choose a REAL color and lighting setup.');
  const p=state.params;
  if(!Array.isArray(p.colors)||p.colors.length!==5)throw new Error('The palette needs five colors.');
  p.colors.forEach(c=>color(c,'Palette'));validateColorGrade(p.colorGrade);
  if(!Array.isArray(p.knots)||p.knots.length!==4||p.knots.some((v,i)=>!Number.isFinite(v)||v<.01||v>.99||i&&v<=p.knots[i-1]))throw new Error('Palette boundaries must increase from shadows to highlights.');
  for(const key of ['facadeColor','roofColor','groundColor','windowColor','lightColor','ambientSky','ambientGround','bg','bgTop','bgBottom','horizonColor'])if(key in p)color(p[key],key);
  for(const [key,min,max] of [['grade',0,1],['exposure',.05,5],['ambient',0,10],['envIntensity',0,10],['wetness',0,1],['windows',0,10],['lightGlow',0,20],['bloom',0,3],['bloomRadius',0,1],['bloomThreshold',0,2],['vignette',0,1],['horizonGlow',0,3],['horizonHeight',0,1],['horizonWidth',.01,1],['billboardBrightness',0,3]])if(key in p)number(p[key],min,max,key);
  if(!['aces','reinhard'].includes(p.toneMapping))throw new Error('Unknown tone mapping.');
  if(!['solid','gradient','radial'].includes(p.bgMode))throw new Error('Unknown sky style.');
  if(!Array.isArray(p.lights)||p.lights.length>32)throw new Error('Use up to 32 lights.');
  const ids=new Set();
  for(const light of p.lights){
    if(!light.id||ids.has(light.id))throw new Error('Each light needs a unique ID.');ids.add(light.id);
    if(!['point','spot','directional'].includes(light.type))throw new Error('Unknown light type.');
    if(typeof light.name!=='string'||light.name.length>100)throw new Error('Use a light name under 100 characters.');
    color(light.color,'Light');number(light.intensity,0,1000000,'Light intensity');
    for(const key of ['position','target'])if(key in light)vector(light[key],key);
    for(const [key,min,max] of [['distance',0,2000],['decay',0,3],['angle',1,89],['penumbra',0,1],['azimuth',-180,180],['elevation',-89,89]])if(key in light)number(light[key],min,max,key);
    for(const key of ['on','follow'])if(key in light&&typeof light[key]!=='boolean')throw new Error(`Invalid light ${key}.`);
  }
  if(p.fog){for(const key of ['color','upperColor'])color(p.fog[key],`Fog ${key}`);for(const [key,min,max] of [['density',0,1],['height',10,600],['glow',0,4],['lightScatter',0,3]])if(key in p.fog)number(p.fog[key],min,max,`Fog ${key}`);}
  if(!Array.isArray(p.darkLights)||p.darkLights.length>12)throw new Error('Invalid shadow masks.');
  for(const mask of p.darkLights){number(mask.strength,0,1,'Shadow mask strength');vector(mask.position,'Shadow mask position');}
  if(state.raster){color(state.raster.ink,'Grid ink');color(state.raster.paper,'Grid background');number(state.raster.delay,0,30,'Grid delay');number(state.raster.duration,.1,10,'Grid fade');}
  return state;
}
export function mergeColorState(base,state){
  validateColorState(state);const result=copy(base);
  for(const key of COLOR_KEYS)if(key in state.params)result.params[key]=copy(state.params[key]);
  result.raster={...result.raster,...copy(state.raster)};return result;
}
export function draftKey(base){let hash=2166136261;for(const c of JSON.stringify(base.params.billboards)){hash^=c.charCodeAt(0);hash=Math.imul(hash,16777619);}return 'real-color-studio-v1:'+(hash>>>0).toString(16);}
export function readDraft(base){try{const value=JSON.parse(localStorage.getItem(draftKey(base)));return value?validateColorState(value):null;}catch{return null;}}
export function saveDraft(base,state){validateColorState(state);localStorage.setItem(draftKey(base),JSON.stringify(state));}
export function applyColorDraft(base){const draft=readDraft(base);if(draft){const next=mergeColorState(base,draft);Object.assign(base,next);}return !!draft;}
export function makeLight(type){const id=globalThis.crypto?.randomUUID?.()||`light-${Date.now()}`;return {id,type,name:type==='directional'?'Directional light':type==='spot'?'Spotlight':'Point light',on:true,follow:false,color:'#ffad58',intensity:type==='directional'?8:180000,...(type==='directional'?{azimuth:-35,elevation:35}:{position:[-120,160,80],distance:450,decay:2,...type==='spot'?{target:[0,60,0],angle:35,penumbra:.65}:{}})};}
export function applyLook(state,name,baseline){
  if(name==='original')return copy(baseline);
  const next=copy(state),p=next.params;
  const looks={
    amber:{colors:['#040d25','#0a2442','#174f78','#e29043','#fff0ca'],sky:'#06132b',ground:'#193142',facade:'#456175',roof:'#101e35',fog:'#41698e',upper:'#152c4c',key:'#ffad58',fill:'#468fff'},
    violet:{colors:['#090421','#211441','#314ac3','#a27fe5','#e5f0ff'],sky:'#100c2b',ground:'#302849',facade:'#4d4775',roof:'#1c1635',fog:'#677fb2',upper:'#292a54',key:'#e995ff',fill:'#4de8e1'},
    silver:{colors:['#070e17','#293b47','#738a9b','#b9c9ca','#fff3dc'],sky:'#162430',ground:'#465359',facade:'#9aadb7',roof:'#435461',fog:'#a0b5c4',upper:'#475d6e',key:'#ffdbad',fill:'#94b8e2'}
  };
  const look=looks[name];if(!look)return next;
  Object.assign(p,{colors:look.colors,grade:name==='silver'?.25:.4,facadeColor:look.facade,roofColor:look.roof,groundColor:look.ground,ambientSky:look.sky,ambientGround:look.ground,bgTop:look.sky,bgBottom:look.ground,windowColor:look.key,lightColor:look.key,colorGrade:{...COLOR_GRADE_DEFAULTS},exposure:name==='silver'?.75:.62});
  p.fog={...p.fog,color:look.fog,upperColor:look.upper};
  p.lights=p.lights.map(light=>({...light,color:light.type==='directional'?look.fill:look.key}));
  return next;
}

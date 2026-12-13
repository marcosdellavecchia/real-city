import {COLOR_KEYS,validateColorState,copy} from './color-state.js';

function canonical(value){
  if(Array.isArray(value))return value.map(canonical);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).filter(key=>key!=='id'&&key!=='name').sort().map(key=>[key,canonical(value[key])]));
  return value;
}
export function uniqueColorways(items){
  const seen=new Set();
  return items.filter(item=>{
    validateColorState(item.setup);
    const key=JSON.stringify(canonical(item.setup));
    if(seen.has(key))return false;seen.add(key);return true;
  });
}

// Reuse the live city and all decoded billboard videos. The intro is finished
// before applying the new look, so it can never overwrite the selected colors.
export function applyCityColorway(engine,setup,{finishIntro=()=>{}}={}){
  validateColorState(setup);
  finishIntro();
  engine.pauseCameraRoute();
  engine.clearCameraPose();
  if(engine.introState?.active)engine.exitIntro();
  const params=Object.fromEntries(COLOR_KEYS.filter(key=>key in setup.params).map(key=>[key,copy(setup.params[key])]));
  engine.set(params);
  engine.setRasterSettings({...setup.raster,mode:'original'},setup.raster.delay+setup.raster.duration);
  engine.setOrbitPaused(false);
}

export function mountColorwaySwitcher(items,onSelect){
  const container=document.getElementById('colorway-options'),status=document.getElementById('colorway-status');
  const choices=uniqueColorways(items),buttons=[];let current=choices.find(item=>item.id===document.body.dataset.defaultColorway)||choices[0];
  function select(item,{notify=true,focus=false}={}){
    current=item;document.body.dataset.colorway=item.id;
    buttons.forEach((button,index)=>{const active=choices[index]===item;button.setAttribute('aria-checked',String(active));button.tabIndex=active?0:-1;if(active&&focus)button.focus();});
    if(notify){status.textContent=item.name+' selected';onSelect(item);}
  }
  choices.forEach((item,index)=>{
    const button=document.createElement('button');button.type='button';button.className='colorway-choice';button.dataset.colorway=item.id;button.setAttribute('role','radio');button.setAttribute('aria-label',`${item.number} ${item.name}`);
    button.style.setProperty('--neon',item.accents[0]);
    const number=document.createElement('span');number.className='colorway-number';number.textContent=item.number;
    const name=document.createElement('span');name.className='colorway-name';name.textContent=item.name;
    button.append(number,name);button.addEventListener('click',()=>select(item));
    button.addEventListener('keydown',event=>{
      let next;if(['ArrowDown','ArrowRight'].includes(event.key))next=(index+1)%choices.length;else if(['ArrowUp','ArrowLeft'].includes(event.key))next=(index-1+choices.length)%choices.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=choices.length-1;else return;
      event.preventDefault();select(choices[next],{focus:true});
    });buttons.push(button);container.append(button);
  });
  select(current,{notify:false});
  return {get current(){return current;}};
}

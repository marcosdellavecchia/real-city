// The wire format is one palette index. Keep the order stable for saved looks.
const suits=[
  ['Midnight','#345073','#172437'],
  ['Polar','#d3e2f4','#455771'],
  ['Carbon','#282b37','#101119'],
  ['Cobalt','#285ace','#102056'],
  ['Crimson','#af354e','#43192b'],
  ['Founders Violet','#944dff','#241441']
]
const accents=[
  ['Ice','#54eaff'],['Electric blue','#5089ff'],['Mint','#43ffac'],
  ['Amber','#ffae38'],['Rose','#ff498d'],['Violet','#bc73ff']
]
export function cleanSuit(value){
  return Number.isInteger(value)&&value>=0&&value<suits.length*accents.length?value:0
}
export function palette(value){
  const id=cleanSuit(value)
  const [,shell,fabric]=suits[Math.floor(id/accents.length)]
  return {shell,fabric,neon:accents[id%accents.length][1]}
}

export function outfitPicker(panel,runner){
  const key='real-city.suit'
  const award='real-city.referral-party'
  let earned=false
  try{earned=localStorage.getItem(award)==='1'}catch{}
  let suit=0
  try{suit=cleanSuit(Number(localStorage.getItem(key)))}catch{}
  const special=suits.length-1
  if(!earned&&Math.floor(suit/accents.length)===special)suit=0
  function paint(){
    for(const [name,color] of Object.entries(palette(suit)))panel.style.setProperty('--'+name,color)
    runner.setSuit(suit)
  }
  function row(name,options,selected){
    const field=panel.querySelector('[name="'+name+'"]')
    options.forEach(([label,color],i)=>{
      const choice=document.createElement('input')
      choice.type='radio'
      choice.name=name
      choice.title=label
      choice.setAttribute('aria-label',label)
      choice.style.setProperty('--swatch',color)
      if(name==='suit'&&i===special)choice.hidden=!earned
      choice.checked=i===selected
      choice.onchange=()=>{
        suit=name==='suit'?i*accents.length+suit%accents.length:suit-suit%accents.length+i
        paint()
        try{localStorage.setItem(key,String(suit))}catch{}
      }
      field.append(choice)
    })
  }
  row('suit',suits,Math.floor(suit/accents.length))
  row('neon',accents,suit%accents.length)
  paint()
  function unlock(){
    if(earned)return
    earned=true
    panel.querySelector('[name="suit"] input:last-child').hidden=false
    try{localStorage.setItem(award,'1')}catch{}
  }
  return {value:()=>suit,unlock,get earned(){return earned}}
}

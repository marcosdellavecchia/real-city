import {cleanChat,emotes} from './protocol.js'

export function createSocial(send,stop,lock){
  const panel=document.querySelector('#social')
  const log=panel.querySelector('[role=log]')
  const input=panel.querySelector('input')
  const picker=panel.querySelector('nav')
  const hint=panel.querySelector('small')
  let mode='',captured=false

  function receive(event){
    const line=document.createElement('div')
    if(event.notice){
      line.className='notice'
      line.textContent=event.notice
    }else{
      const user=document.createElement('strong')
      user.textContent=event.name+' #'+event.id
      line.append(user)
      const body=document.createElement('span')
      body.dir='auto'
      body.textContent=event.text
      if(event.emote)body.className='reaction'
      line.append(body)
    }
    const follow=!mode||log.scrollHeight-log.scrollTop-log.clientHeight<12
    line.classList.add('fresh')
    setTimeout(()=>line.classList.remove('fresh'),9000)
    log.append(line)
    if(log.childElementCount>50)log.firstElementChild.remove()
    if(follow)log.scrollTop=log.scrollHeight
  }
  function close(resume=true){
    if(!mode)return
    input.blur()
    input.value=''
    picker.hidden=input.hidden=true
    hint.textContent='T  Chat     B  Emotes'
    panel.removeAttribute('data-mode')
    mode=''
    if(captured&&resume)lock()
  }
  function open(next){
    mode=next
    stop()
    captured=!!document.pointerLockElement
    if(captured)document.exitPointerLock()
    panel.dataset.mode=mode
    input.hidden=mode!=='chat'
    picker.hidden=mode!=='emotes'
    hint.textContent=mode==='chat'?'CITY CHAT   /   Enter to send   ·   Esc to close':'EMOTES   /   Choose 1–4   ·   Esc to close'
    if(!input.hidden)input.focus({preventScroll:true})
    log.scrollTop=log.scrollHeight
  }
  function choose(value){
    send('emote',value)
    close()
  }
  emotes.forEach((name,i)=>{
    const option=document.createElement('button')
    option.type='button'
    const number=document.createElement('kbd')
    number.textContent=i+1
    option.append(number,name)
    option.onclick=()=>choose(name)
    picker.append(option)
  })
  function key(e){
    if(!mode){
      if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return false
      if(e.code==='KeyT'||e.key==='Enter')open('chat')
      else if(e.code==='KeyB')open('emotes')
      else return false
    }else if(e.isComposing)return true
    else if(e.key==='Escape')close()
    else if(mode==='chat'){
      if(e.key!=='Enter')return true
      if(!e.repeat){
        const text=cleanChat(input.value)
        if(text)send('chat',text)
        close()
      }
    }else if(!e.repeat){
      if(e.code==='KeyB')close()
      else if(/^[1-4]$/.test(e.key))choose(emotes[Number(e.key)-1])
    }
    e.preventDefault()
    return true
  }
  return {key,close,receive,get active(){return !!mode}}
}

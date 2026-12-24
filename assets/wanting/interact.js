import {change,initial} from './state.mjs'
const q = s => document.querySelector(s)
const gallery=q('#glass'), room=q('#room'), scene=q('#landscape')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
if (typeof room.showModal === 'function') setupRooms()

function setupRooms() {
  const motionOff = () => reduce.matches || document.documentElement.classList.contains('paused')
  let closing=false
  let s=initial, origin, running
  const content=[...gallery.querySelectorAll('#gallery > article')].map((a,i)=>{
   const b=a.querySelector('.mirror'), desc=a.querySelector('.notes'), title=a.querySelector('.question').textContent
   b.disabled=false
   desc.hidden=true
   b.addEventListener('click',event=>choose(i,event))
   return {a,b,title,desc,url:a.querySelector('.window img').src}
  })
  gallery.classList.add('enhanced')
  q('#hint').hidden = false
  function stopMotion() {
   if (motionOff()) {
    for (const el of [room,scene,q('.inside')]) el.getAnimations?.().forEach(a=>a.finish())
   }
  }
  reduce.addEventListener?.('change',stopMotion)
  document.addEventListener('motionchange',stopMotion)
  function showTopic(i){
   const d=content[i]
   room.style.setProperty('--accent',getComputedStyle(d.a).getPropertyValue('--accent'))
   q('#room-title').textContent=d.title
   q('#room-area').textContent=d.desc.dataset.area
   q('#room-research').replaceChildren(...Array.from(d.desc.children,el=>el.cloneNode(true)))
   q('#position').textContent=(i+1)+' of '+content.length
   room.dataset.topic=i
   scene.alt=d.a.dataset.alt
   scene.src=d.url
   scene.style.objectPosition=i===3?'36% 50%':'50% 50%'
   room.scrollTop=0
  }
  function iris(open,delay=0){
   if(motionOff()||!room.animate)return
   const r=origin.querySelector('.art').getBoundingClientRect()
   const x=(r.left+r.width/2),y=(r.top+r.height/2)
   const dist=Math.hypot(innerWidth,innerHeight)
   const clip=(a,b)=>'ellipse('+a+'px '+b+'px at '+x+'px '+y+'px)'
   running?.cancel()
   running=room.animate([{clipPath:clip(r.width*.29,r.height*.36),opacity:0},{clipPath:clip(r.width*.4,r.height*.53),opacity:1,offset:.25},{clipPath:clip(dist,dist),opacity:1}],{delay,fill:"backwards",duration:open?840:460,easing:'cubic-bezier(.4,0,.17,1)',direction:open?'normal':'reverse'})
   if(open)scene.animate([{transform:'scale(1.45)'},{transform:'scale(1)'}],{delay,duration:1130,easing:'ease-out'})
   return running
  }
  function choose(i,event){
   if(room.open)return
   s=change(s,{topic:i})
   origin=content[i].b
   origin.classList.add('revealed')
   origin.focus({preventScroll:true})
   showTopic(i)
   room.showModal()
   q('#leave').focus({preventScroll:true})
   const touch=event.pointerType==='touch'||(event.detail>0&&matchMedia('(hover:none)').matches)
   iris(true,touch?420:0)
  }
  function exit(){
   if(!room.open || closing)return
   closing=true
   function finish() {
    // A completed reverse iris must never close a later visit.
    if (animation) animation.onfinish = animation.oncancel = null
    running = null
    closing = false
    room.close()
    s = change(s, {close:true})
    origin.classList.remove('revealed')
    origin.focus({preventScroll:true})
   }
   const animation=iris(false)
   if(animation)animation.onfinish=animation.oncancel=finish
   else finish()
  }
  q('#leave').onclick=exit
  room.addEventListener('cancel',e=>{e.preventDefault();exit()})
  function turn(direction){
   if(closing || !room.open)return
   s=change(s,{[direction]:content.length})
   showTopic(s.topic)
   q('#room-title').focus({preventScroll:true})
   if(!motionOff())q('.inside').animate?.([{opacity:.25},{opacity:1}],{duration:470})
  }
  q('#previous').onclick=()=>turn('previous')
  q('#next').onclick=()=>turn('next')
}

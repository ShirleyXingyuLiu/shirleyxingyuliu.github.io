const get=s=>document.querySelector(s)
const mirrors=[...document.querySelectorAll('#gallery .mirror')]
const side=get('.detour .mirror')
const lines=[...document.querySelectorAll('[data-line]')]
const shared=get('#shared'), jewel=get('.jewel')
const trail=get('.trail .walk')
const prints=get('.trail .prints')
function layPrints(){
 const length=trail.getTotalLength()
 if(!length) return
 const small=innerWidth<561
 const count=Math.max(3,Math.round(length/(small?28:32)))
 const batch=document.createDocumentFragment()
 for(let i=0;i<count;i++){
  const at=length*(i+.5)/count
  const p=trail.getPointAtLength(at)
  const next=trail.getPointAtLength(at+1)
  const angle=Math.atan2(next.y-p.y,next.x-p.x)
  const side=i%2?1:-1
  const step=side*(small?3.1:4.6)
  const use=document.createElementNS('http://www.w3.org/2000/svg','use')
  use.setAttribute('href','#paw-print')
  use.setAttribute('transform',`translate(${p.x-step*Math.sin(angle)} ${p.y+step*Math.cos(angle)}) rotate(${90+angle*180/Math.PI+side*8}) scale(${small?.79:.96})`)
  batch.append(use)
 }
 prints.replaceChildren(batch)
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function trace(){
 const area=get('.routes').getBoundingClientRect()
 const h=jewel.getBoundingClientRect()
 const end=area.width/2, base=h.top-area.top+5
 const boxes=mirrors.map(b=>b.getBoundingClientRect())
 const stack=boxes[1].top>=boxes[0].bottom
 boxes.forEach((rect,i)=>{
  const x=rect.left+rect.width/2-area.left,y=rect.bottom+9-area.top
  const mid=y+(base-y)*.58
  let path='M'+x+' '+y
  if(stack){
    const sx=rect.left-area.left-4,sy=rect.top-area.top+rect.height/2
    const edge=Math.max(3,sx-22+i*6)
    path='M'+sx+' '+sy+' Q'+edge+' '+sy+' '+edge+' '+(sy+24)+' V0 Q'+edge+' '+base+' '+(end-25)+' '+base
  } else {
    path+=' C'+x+' '+mid+' '+(end+.23*(x-end))+' '+(mid-10)+' '+end+' '+base
  }
  lines[i].setAttribute('d',path)
 })
 const frame=get('.trail').getBoundingClientRect()
 const sign=get('.sign').getBoundingClientRect()
 const x=h.right-frame.left-5,y=h.top+h.height/2-frame.top
 const tx=sign.left+sign.width/2-frame.left,ty=sign.top-frame.top-4
 if(window.matchMedia('(min-width: 1000px)').matches) {
  trail.setAttribute('d',`M${x} ${y} C${x+90} ${y} ${tx-155} ${y-48} ${tx-72} ${y-18} S${tx+6} ${ty-34} ${tx} ${ty}`)
 } else {
  const edge=frame.width-5
  trail.setAttribute('d',`M${x} ${y} Q${edge} ${y-20} ${edge} ${y+36} V${ty-42} Q${edge} ${ty-6} ${sign.right-frame.left+8} ${ty+17}`)
 }
 layPrints()
}
if(window.ResizeObserver){
 const obs=new ResizeObserver(trace)
 for(const el of [get('main'),get('.fork'),...mirrors,side])obs.observe(el)
}
window.addEventListener('resize',trace)
window.addEventListener('load',trace)
document.fonts?.ready.then(trace)
trace()
let hovered,focused
function select(active){
 for(const [i,mirror] of [...mirrors,side].entries()){
  const on=mirror===active
  mirror.classList.toggle('clear',on)
  ;(mirror===side?prints:lines[i]).classList.toggle('selected',on)
 }
 // On small screens the detour sits below the invitation. Keep its hit area still.
 const narrowDetour=active===side && window.matchMedia('(max-width:999px)').matches
 shared.textContent=narrowDetour?'':(active?.closest('article').dataset.bridge??'')
}
for (const mirror of [...mirrors,side]) {
 mirror.addEventListener('pointerenter', e => {
  if (e.pointerType === 'mouse') select(hovered = mirror)
 })
 mirror.addEventListener('pointerleave', () => { hovered = null; select(focused) })
 mirror.addEventListener('focus', () => { if(mirror.matches(':focus-visible')) select(focused = mirror) })
 mirror.addEventListener('blur', () => { focused = null; select(hovered) })
}
function syncMotion() {
 get('#glass').classList.toggle('drifting', !motion.matches && !document.hidden)
}
motion.addEventListener?.('change', syncMotion)
document.addEventListener('visibilitychange',syncMotion)
syncMotion()

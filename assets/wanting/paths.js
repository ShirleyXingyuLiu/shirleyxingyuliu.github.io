const get=s=>document.querySelector(s)
const mirrors=[...document.querySelectorAll('#gallery .mirror')]
const lines=[...document.querySelectorAll('[data-line]')]
const shared=get('#shared'),original=shared.textContent
const jewel=get('.jewel')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function trace(){
 const area=get('.routes').getBoundingClientRect()
 const h=jewel.getBoundingClientRect()
 const end=area.width/2, base=h.top-area.top+5
 const boxes=mirrors.map(b=>b.getBoundingClientRect())
 const two=boxes[2].top > boxes[0].bottom
 boxes.forEach((rect,i)=>{
  const x=rect.left+rect.width/2-area.left,y=rect.bottom+9-area.top
  const mid=y+(base-y)*.58
  let path='M'+x+' '+y
  if(two&&i<2){
   const edge=i===0?6:area.width-6
   path+=' C'+x+' '+(y+24)+' '+edge+' '+y+' '+edge+' '+(y+45)
   path+=' L'+edge+' '+(base-54)+' C'+edge+' '+(base-8)+' '+(end+(i===0?-48:48))+' '+(base-26)+' '+end+' '+base
  }else{
   path+=' C'+x+' '+mid+' '+(end+.23*(x-end))+' '+(mid-10)+' '+end+' '+base
  }
  lines[i].setAttribute('d',path)
 })
}

if (window.ResizeObserver) {
 const observer = new ResizeObserver(trace)
 observer.observe(get('main'))
 mirrors.forEach(m => observer.observe(m))
}
window.addEventListener('resize', trace)
window.addEventListener('load', trace)
document.fonts?.ready.then(trace)
trace()

let hovered, focused
function select(active) {
 mirrors.forEach((mirror,i) => {
  lines[i].classList.toggle('selected', mirror === active)
  mirror.classList.toggle('clear', mirror === active)
 })
 shared.textContent = active?.closest('article').dataset.bridge ?? original
}
for (const mirror of mirrors) {
 mirror.addEventListener('pointerenter', e => {
  if (e.pointerType === 'mouse') select(hovered = mirror)
 })
 mirror.addEventListener('pointerleave', () => { hovered = null; select(focused) })
 mirror.addEventListener('focus', () => select(focused = mirror))
 mirror.addEventListener('blur', () => { focused = null; select(hovered) })
}

const toggle = get('#motion')
function syncMotion() {
 const paused = document.documentElement.classList.contains('paused')
 toggle.textContent = paused ? 'Resume motion' : 'Pause motion'
 toggle.hidden = motion.matches
 get('#glass').classList.toggle('drifting', !motion.matches && !paused && !document.hidden)
}
toggle.addEventListener('click', () => {
 document.documentElement.classList.toggle('paused')
 syncMotion()
 document.dispatchEvent(new Event('motionchange'))
})
motion.addEventListener?.('change', syncMotion)
document.addEventListener('visibilitychange', syncMotion)
syncMotion()

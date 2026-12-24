const get = selector => document.querySelector(selector)
const mirrors = [...document.querySelectorAll('#gallery .mirror')]
if (mirrors[0].disabled) {
 mirrors.forEach(m => m.parentElement.tabIndex = -1)
}
const invite = get('#invite'), table = get('#table')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el){
 (el.disabled ? el.parentElement : el).focus({preventScroll:true})
 el.scrollIntoView({behavior:(motion.matches || document.documentElement.classList.contains('paused'))?'instant':'smooth',block:'center'})
}
invite.addEventListener('click',()=>{
 const open=table.hidden
 table.hidden=!open
 invite.setAttribute('aria-expanded',String(open))
 invite.querySelector('span').textContent=open?'Close the tea party':'Join the tea party'
 if(open){
  get('#rabbit').focus({preventScroll:true})
  table.scrollIntoView({behavior:(motion.matches || document.documentElement.classList.contains('paused'))?'instant':'smooth',block:'start'})
 } else reveal(invite)
})
table.querySelectorAll('details').forEach((d,i)=>{
 d.querySelector('a').onclick=e=>{
  e.preventDefault()
  reveal(mirrors[i])
 }
})
get('.return').onclick=e=>{
 e.preventDefault()
 get('#glass').scrollIntoView({behavior:(motion.matches || document.documentElement.classList.contains('paused'))?'instant':'smooth',block:'start'})
 ;(mirrors[0].disabled ? mirrors[0].parentElement : mirrors[0]).focus({preventScroll:true})
}

table.hidden = true
invite.hidden = false

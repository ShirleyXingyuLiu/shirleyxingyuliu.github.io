const get = selector => document.querySelector(selector)
const mirrors = [...document.querySelectorAll('#gallery .mirror')]
if (mirrors[0].disabled) {
 mirrors.forEach(m => m.parentElement.tabIndex = -1)
}
const invite = get('#invite'), table = get('#table')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el){
 (el.disabled ? el.parentElement : el).focus({preventScroll:true})
 el.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'center'})
}
invite.addEventListener('click',()=>{
 const open=table.hidden
 table.hidden=!open
 invite.setAttribute('aria-expanded',String(open))
 invite.querySelector('span').textContent=open?'Close the tea party':'Join the tea party'
 if(open){
  get('#rabbit').focus({preventScroll:true})
  table.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'})
 } else reveal(invite)
})
table.querySelectorAll('details').forEach((d,i)=>{
 d.querySelector('a').onclick=e=>{
  e.preventDefault()
  reveal(get(d.querySelector('a').hash))
 }
})
get('.return').onclick=e=>{
 e.preventDefault()
 get('#glass').scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'})
 ;(mirrors[0].disabled ? mirrors[0].parentElement : mirrors[0]).focus({preventScroll:true})
}

// Preserve each original text node so changing the choice is reversible.
const phrases = []
const walker = document.createTreeWalker(table, NodeFilter.SHOW_TEXT)
while(walker.nextNode()){
 const node=walker.currentNode
 if (/\{(drink|other)\}/.test(node.data)) phrases.push([node,node.data])
}
const drinks=get('#drinks')
function chooseDrink(drink) {
 const other=drink==='tea'?'coffee':'tea'
 for(const [node,template] of phrases){
  node.data=template.replaceAll('{drink}',drink).replaceAll('{other}',other)
 }
 get('#chosen').textContent='You chose '+drink+'.'
 get('#rsvp').hidden=false
 invite.hidden=false
}
drinks.addEventListener('change',event=>chooseDrink(event.target.value))
drinks.hidden=false
const checked=drinks.querySelector(':checked')
if(checked)chooseDrink(checked.value)

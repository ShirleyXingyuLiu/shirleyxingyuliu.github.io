const get = selector => document.querySelector(selector)
const envelope=get('#envelope'), letter=get('#letter')
if (typeof letter.showModal === 'function') {
 letter.addEventListener('close', () => envelope.focus({preventScroll:true}))
 envelope.addEventListener('click',e=>{
  e.preventDefault()
  letter.showModal()
 })
 letter.addEventListener('click',e=>{
  if(e.target!==letter)return
  const box=letter.getBoundingClientRect()
  if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)letter.close()
 })
}

// The same actions are available in the garden and on the portfolio.
const {editions,mode,retro,review,looks,choice,games,destination}=Shelf
const activeLabel=games.find(([k])=>k===choice)[1]
const mark=retro
 ? '<svg viewBox="0 0 12 8" aria-hidden="true"><path fill="currentColor" d="M0 0h3v2h2v2h2V2h2V0h3v3h-2v2H8v2H4V5H2V3H0z"/></svg>'
 : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6 8 11 13 6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"/></svg>'
const tick='<svg class="chosen" viewBox="0 0 16 16" aria-hidden="true"><path d="m2 8 4 4 8-8" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" stroke-width="2"/></svg>'
export function installMenu(doc,buttons,playing=false){
 const win=doc.defaultView
 const menu=doc.createElement('dialog')
 menu.id='editions'
 menu.setAttribute('aria-label','Choose a game')
 const row=(key,label,active,theme)=>'<a data-game-choice="'+key+'"'+(theme?' data-look="'+theme+'"':'')+(active?' aria-current="true"':'')+'>'+label+(active?tick:'')+'</a>'
 const group=(name,markup)=>'<div class="game-archive" role="group" aria-label="'+name+'"><p>'+name+'</p>'+markup+'</div>'
 const rows=entries=>entries.map(([key,label])=>row(key,label,key===choice)).join('')
 const primary=rows(games.slice(0,3))
 const archive='<details class="game-archive"><summary>Archived games</summary>'+rows(games.slice(3))+'</details>'
 menu.innerHTML=primary+archive
 doc.body.append(menu)
 let trigger,prevFocus,lock
 const archiveMenu=menu.querySelector('details')
 archiveMenu.addEventListener('toggle',place)
 const links=[...menu.querySelectorAll('a')]
 function place(){
  if(!menu.open)return
  const r=trigger.getBoundingClientRect()
  const top=Math.max(8,Math.min(r.bottom+9,win.innerHeight-150))
  menu.style.top=top+'px'
  menu.style.maxHeight='calc(100dvh - '+(top+10)+'px - env(safe-area-inset-bottom))'
  menu.style.left=Math.max(10,Math.min(r.right-menu.offsetWidth,win.innerWidth-menu.offsetWidth-10))+'px'
 }
 function open(button){
   trigger=button;prevFocus=doc.activeElement
   archiveMenu.open=false
   for(const item of links){
    item.href=destination(item.dataset.gameChoice,playing,item.dataset.look)
    if(playing)item.target='_parent'
   }
   button.setAttribute('aria-expanded','true')
   menu.showModal()
   place()
   menu.scrollTop=0
   const focus=menu.querySelector(':scope > a[aria-current]')||archiveMenu.querySelector('summary')
   focus.focus({preventScroll:true})
   if(focus.offsetTop+focus.offsetHeight>menu.clientHeight)focus.scrollIntoView({block:'nearest'})
   lock=doc.documentElement.style.overflow
   doc.documentElement.style.overflow='hidden'
 }
 for(const button of buttons){
   button.classList.add('edition')
   const short=mode==='3d'?'Sept':mode==='ultra'?'June':choice==='original'?'8-bit ’26':activeLabel
   button.toggleAttribute('data-archived',choice==='original'||choice==='new')
   button.innerHTML='<span>'+activeLabel+'</span><span class="small-game">'+short+'</span>'+mark
   button.setAttribute('aria-label','Switch game, current game '+activeLabel)
   button.setAttribute('aria-haspopup','dialog')
   button.setAttribute('aria-expanded','false')
   button.setAttribute('aria-controls',menu.id)
   button.addEventListener('click',()=>open(button))
   button.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();e.stopPropagation();open(button)}
   })
 }
 menu.addEventListener('close',()=>{
   doc.documentElement.style.overflow=lock||''
   trigger?.setAttribute('aria-expanded','false')
   ;(trigger||prevFocus)?.focus({preventScroll:true})
 })
 menu.onclick=e=>{
   const row=e.target.closest('a')
   if(row){
    if(row.hasAttribute('aria-current'))e.preventDefault()
    menu.close()
   }else if(e.target===menu){
    const r=menu.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close()
   }
 }
 for(const type of ['pointermove','pointerdown','pointerup'])menu.addEventListener(type,e=>e.stopPropagation())
 win.addEventListener('keydown',e=>{
   if(!menu.open)return
   e.stopImmediatePropagation()
   const list=[...menu.querySelectorAll('summary,a')].filter(el=>el.getClientRects().length)
   const i=list.indexOf(doc.activeElement)
   const ix={ArrowDown:(i+1)%list.length,ArrowUp:(i+list.length-1)%list.length,Home:0,End:list.length-1}[e.key]
   if(typeof ix==='number'){e.preventDefault();list[ix].focus()}
   if(e.key===' '&&i>=0){e.preventDefault();list[i].click()}
   if(e.key==='Escape'){e.preventDefault();menu.close()}
 },true)
 win.addEventListener('resize',place)
 for(const type of ['pagehide','hashchange','popstate','portfolio:close','portfolio:open']){
   win.addEventListener(type,()=>{if(menu.open)menu.close()})
 }
}

// Garden ’88 builds its own pixel menu from Shelf.games on every open. It uses
// entry 3 for the start of the archive and 6 for a retired comparison group.
// Reuse all six of its own links, targets, focus behaviour and keyboard controls.
if(retro && Shelf.lawn==='garden88'){
 window.addEventListener('garden:state',({detail:{doc}})=>{
   const list=doc.querySelector('#editions')
   if(!list)return
   const arrange=()=>{
     const group=list.querySelector('details')
     const felt=group?.querySelector('[data-game-choice=felt-garden]')
     if(!felt)return
     group.before(felt)
     const last=list.querySelector(':scope > [data-game-choice=ultra]')
     if(last)group.append(last)
     list.querySelector(':scope > p')?.remove()
   }
   list.addEventListener('beforetoggle',arrange)
   new MutationObserver(arrange).observe(list,{attributes:true,attributeFilter:['open']})
 },{once:true})
}

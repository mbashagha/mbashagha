export function navigation(){
 const root=document.documentElement,bar=document.getElementById('navbar')
 const contact=bar.querySelector('.bar-contact'),toggle=contact.querySelector('button')
 const compact=matchMedia('(max-width:970px)')
 const setOpen=value=>toggle.setAttribute('aria-expanded',String(value))
 const close=()=>setOpen(false)
 const sync=()=>{
   close()
   for(const a of contact.querySelectorAll('a')){
     if(compact.matches)a.removeAttribute('data-cap')
     else a.dataset.cap='minor'
   }
 }
 sync()
 compact.addEventListener('change',sync)
 toggle.onclick=()=>setOpen(toggle.getAttribute('aria-expanded')!=='true')
 contact.addEventListener('click',e=>{if(e.target.closest('a'))close()})
 contact.addEventListener('keydown',e=>{
   if(e.key==='ArrowDown'&&e.target===toggle){
     e.preventDefault();setOpen(true);contact.querySelector('a').focus()
   }
 })
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
     e.preventDefault();e.stopPropagation();close();toggle.focus({preventScroll:true})
   }
 },true)
 for(const event of ['pointerdown','focusin'])document.addEventListener(event,e=>{
   if(!contact.contains(e.target))close()
 })
 addEventListener('scroll',()=>{if(toggle.getAttribute('aria-expanded')==='true')close()},{passive:true})
 const game=bar.querySelector('[data-garden]')
 const label=()=>game.title=game.textContent.trim()
 new MutationObserver(label).observe(game,{subtree:true,characterData:true,childList:true})
 label()
 const title=document.querySelector('#cover .sh-title h1'),name=bar.querySelector('.bar-name')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let opacity
 function shade(){
   bar.toggleAttribute('data-shaded',scrollY>6||root.dataset.at==='work')
   if(root.dataset.at==='play')return
   const overlap=bar.getBoundingClientRect().bottom-title.getBoundingClientRect().bottom
   const value=scrollY<=1?0:reduced.matches?Number(overlap>=0):Math.max(0,Math.min(1,(overlap+8)/36))
   if(value===opacity)return
   opacity=value
   name.style.setProperty('--name-opacity',value)
   name.toggleAttribute('data-visible',value>0)
 }
 const sizing=new ResizeObserver(shade)
 sizing.observe(title)
 sizing.observe(bar)
 addEventListener('resize',shade)
 addEventListener('portfolio:open',shade)
 new MutationObserver(shade).observe(root,{attributes:true,attributeFilter:['data-at']})
 addEventListener('scroll',shade,{passive:true})
 addEventListener('pageshow',shade)
 shade()
}

// Begin on intent rather than waiting for the end of trackpad momentum.
// Native scrolling still handles touch, keyboard input and oversized entries.
{
 const touch=matchMedia('(pointer:coarse)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0,lastWheel=-Infinity,intent=0,direction=0,held=false,previous=0,holding=false
 let free=false,started=0,origin=0,queued=false
 function cancel(){
   cancelAnimationFrame(frame)
   frame=0;held=false;intent=0;previous=0;free=false;queued=false
 }
 function arrive(target,now){
   const from=scrollY,dist=target-from
   held=true
   const duration=Math.min(340,180+Math.abs(dist)*.21)
   function move(time){
     const t=reduce.matches?1:Math.min(1,Math.max(0,(time-now)/duration))
     scrollTo({top:from+dist*(t+t*t*(1-t)),behavior:'instant'})
     frame=t<1?requestAnimationFrame(move):0
     if(!frame&&queued){
       queued=false
       const next=destination(direction)
       if(next!==null)arrive(next,time)
     }
   }
   move(now)
 }
 function destination(sign,nearest=false){
   const y=scrollY,work=document.getElementById('work')
   const start=y+work.getBoundingClientRect().top
   const stops=[[0,Math.max(0,start-innerHeight)],[start,start]]
   for(const row of work.querySelectorAll('.story')){
     const rect=row.getBoundingClientRect()
     const pos=y+rect.top-parseFloat(getComputedStyle(row).scrollMarginTop)
     const bottom=Math.max(pos,y+rect.bottom-innerHeight)
     if(row.id==='y2026')stops[1][1]=Math.max(start,bottom)
     else stops.push([pos,bottom])
   }
   const end=document.documentElement.scrollHeight-innerHeight
   stops.push([end,end])
   for(let i=1;i<stops.length;i++){
     const lo=stops[i-1][1],hi=stops[i][0]
     if(nearest){
       if(y>lo+2&&y<hi-2)return y-lo<hi-y?lo:hi
       continue
     }
     if(sign>0&&y>=lo-2&&y<hi-2)return hi
     if(sign<0&&y>lo+2&&y<=hi+2)return lo
   }
   return null
 }
 // Native touch snapping owns the gesture and momentum. Repair only a
 // stationary gap, never the readable interior of an oversized chapter.
 let fingers=false,settleTimer=0
 function settle(){
   if(!touch.matches||fingers||document.documentElement.dataset.at==='play'||
     window.visualViewport?.scale>1.01||document.querySelector('dialog[open]'))return
   const work=document.getElementById('work')
   if(!work?.querySelector('.story')||work.getBoundingClientRect().top>2)return
   const target=destination(0,true)
   if(target!==null)scrollTo({top:target,behavior:reduce.matches?'instant':'smooth'})
 }
 function afterScroll(e){
   if(!touch.matches)return
   clearTimeout(settleTimer)
   if(!fingers)settleTimer=setTimeout(settle,e.type==='scrollend'?45:145)
 }
 function fingersChanged(e){
   fingers=e.touches.length>0
   clearTimeout(settleTimer)
   if(!fingers)afterScroll(e)
 }
 for(const type of ['touchstart','touchend','touchcancel'])addEventListener(type,fingersChanged,{passive:true})
 for(const type of ['scroll','scrollend','resize'])addEventListener(type,afterScroll,{passive:true})
 addEventListener('wheel',e=>{
   if(touch.matches||holding||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||
      Math.abs(e.deltaY)<=Math.abs(e.deltaX)||document.documentElement.dataset.at==='play'||
      document.querySelector('dialog[open]'))return
   const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
   const sign=Math.sign(delta),amount=Math.abs(delta),now=performance.now()
   // Ignore the decaying tail. A reversal or a fresh push can take over.
   const gap=now-lastWheel
   const fresh=sign!==direction||gap>(frame?105:75)||
     (!frame&&previous<=4&&amount>=2&&amount>previous*1.75)
   if(fresh){
     // A distinct second stroke belongs to the next stop. Keep at most
     // one waiting and let reversals and free scrolling cancel it.
     if(frame&&sign===direction)intent=0
     else cancel()
     started=now;origin=scrollY
   }
   direction=sign;lastWheel=now;previous=amount
   if(free)return
   // Hand a fast gesture back to the browser, including its momentum tail.
   // Reimburse only wheel distance already consumed by the partial snap.
   const limit=Math.max(480,Math.min(760,innerHeight*.75))
   if(amount>=limit||(now-started<170&&intent+amount>=limit*1.45)){
     const travelled=sign*(scrollY-origin)
     const pending=Math.max(0,intent-travelled)
     cancel()
     free=true;previous=amount
     if(pending)scrollBy({top:sign*pending,behavior:'instant'})
     return
   }
   if(held){
     intent+=amount
     if(frame&&fresh)queued=true
     e.preventDefault()
     return
   }
   const target=destination(sign)
   if(target===null){free=true;return}
   e.preventDefault()
   intent+=amount
   if(intent>=1)arrive(target,now)
 },{passive:false})
 addEventListener('pointerdown',()=>{cancel();holding=true},{passive:true})
 for(const key of ['pointerup','pointercancel','blur'])addEventListener(key,()=>{holding=false})
 for(const key of ['keydown','portfolio:close','popstate','resize'])addEventListener(key,cancel)
}

// Let the illustration yield space to longer copy on compact screens.
if(document.documentElement.dataset.study==='scroll'){
 // Resolve the first chapter before deep links scroll to a later year.
 function measureIntro(){
   const first=document.querySelector('#y2026'),work=document.getElementById('work')
   if(first&&work&&first.classList.contains('story')&&work.offsetHeight){
     const next=document.querySelector('#y2025')
     const extra=first.getBoundingClientRect().top-work.getBoundingClientRect().top-parseFloat(getComputedStyle(next).scrollMarginTop)
     work.style.setProperty('--intro-height',Math.max(0,extra)+'px')
   }
 }
 addEventListener('portfolio:open',measureIntro)
 addEventListener('portfolio:settled',measureIntro)
 const measure=new ResizeObserver(entries=>requestAnimationFrame(()=>{
   measureIntro()
   for(const {target,contentRect} of entries)if(target.matches('.facts'))
     target.parentElement.style.setProperty('--copy',Math.ceil(contentRect.height)+'px')
 }))
 const watch=()=>document.querySelectorAll('#work .story .facts,#work .sk-hero,#work .dates,#work').forEach(node=>measure.observe(node))
 addEventListener('portfolio:open',watch)
 watch()
}

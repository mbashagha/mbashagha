export function navigation(){
 const root=document.documentElement,bar=document.getElementById('navbar')
 const game=bar.querySelector('[data-garden]')
 const label=()=>game.title=game.textContent.trim()
 new MutationObserver(label).observe(game,{subtree:true,characterData:true,childList:true})
 label()
 const shade=()=>bar.toggleAttribute('data-shaded',scrollY>6||root.dataset.at==='work')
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
 let free=false,started=0,origin=0
 function cancel(){
   cancelAnimationFrame(frame)
   frame=0;held=false;intent=0;previous=0;free=false
 }
 function arrive(target,now){
   const from=scrollY,dist=target-from
   held=true
   const duration=Math.min(280,150+Math.abs(dist)*.16)
   function move(time){
     const t=reduce.matches?1:Math.min(1,Math.max(0,(time-now)/duration))
     scrollTo({top:from+dist*(t+t*t*(1-t)),behavior:'instant'})
     frame=t<1?requestAnimationFrame(move):0
   }
   move(now)
 }
 function destination(sign){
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
     if(sign>0&&y>=lo-2&&y<hi-2)return hi
     if(sign<0&&y>lo+2&&y<=hi+2)return lo
   }
   return null
 }
 addEventListener('wheel',e=>{
   if(touch.matches||holding||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||
      Math.abs(e.deltaY)<=Math.abs(e.deltaX)||document.documentElement.dataset.at==='play'||
      document.querySelector('dialog[open]'))return
   const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
   const sign=Math.sign(delta),amount=Math.abs(delta),now=performance.now()
   // Ignore the decaying tail. A reversal or a fresh push can take over.
   const fresh=sign!==direction||now-lastWheel>105||
     (!frame&&previous<=4&&amount>=5&&amount>previous*2)
   if(fresh){
     if(frame&&sign===direction&&amount<5){e.preventDefault();return}
     cancel()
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
   if(held){intent+=amount;e.preventDefault();return}
   const target=destination(sign)
   if(target===null){free=true;return}
   e.preventDefault()
   intent+=amount
   if(intent>=4)arrive(target,now)
 },{passive:false})
 addEventListener('pointerdown',()=>{cancel();holding=true},{passive:true})
 for(const key of ['pointerup','pointercancel','blur'])addEventListener(key,()=>{holding=false})
 for(const key of ['keydown','portfolio:close','popstate','resize'])addEventListener(key,cancel)
}

// Let the illustration yield space to longer copy on compact screens.
if(document.documentElement.dataset.study==='scroll'){
 const measure=new ResizeObserver(entries=>requestAnimationFrame(()=>{
   const first=document.querySelector('#y2026'),work=document.getElementById('work')
   if(first&&work){
     const next=document.querySelector('#y2025')
     const extra=first.getBoundingClientRect().top-work.getBoundingClientRect().top-parseFloat(getComputedStyle(next).scrollMarginTop)
     work.style.setProperty('--intro-height',Math.max(0,extra)+'px')
   }
   for(const {target,contentRect} of entries)if(target.matches('.facts'))
     target.parentElement.style.setProperty('--copy',Math.ceil(contentRect.height)+'px')
 }))
 const watch=()=>document.querySelectorAll('#work .story .facts,#work .sk-hero,#work .dates,#work').forEach(node=>measure.observe(node))
 addEventListener('portfolio:open',watch)
 watch()
}

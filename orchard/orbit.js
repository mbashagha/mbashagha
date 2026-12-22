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
 function cancel(){
   cancelAnimationFrame(frame)
   frame=0;held=false;intent=0;previous=0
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
     stops.push([pos,Math.max(pos,y+rect.bottom-innerHeight)])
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
   const fresh=(!frame&&now-lastWheel>125)||sign!==direction||
     (!frame&&amount>=12&&previous<6&&amount>previous*2)
   if(fresh)cancel()
   direction=sign;lastWheel=now;previous=amount
   if(held){e.preventDefault();return}
   const target=destination(sign)
   if(target===null){intent=0;return}
   e.preventDefault()
   intent+=amount
   if(intent>=16)arrive(target,now)
 },{passive:false})
 addEventListener('pointerdown',()=>{cancel();holding=true},{passive:true})
 for(const key of ['pointerup','pointercancel','blur'])addEventListener(key,()=>{holding=false})
 for(const key of ['keydown','portfolio:close','popstate','resize'])addEventListener(key,cancel)
}

// Let the illustration yield space to longer copy on compact screens.
if(document.documentElement.dataset.study==='scroll'){
 const measure=new ResizeObserver(entries=>requestAnimationFrame(()=>{
   for(const {target,contentRect} of entries)
     target.parentElement.style.setProperty('--copy',Math.ceil(contentRect.height)+'px')
 }))
 const watch=()=>document.querySelectorAll('#work .story .facts').forEach(node=>measure.observe(node))
 addEventListener('portfolio:open',watch)
 watch()
}

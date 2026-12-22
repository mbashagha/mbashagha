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

// Wheel users should be able to leave either section with a short gesture.
// Wait for inertia to stop before aligning the next year.
{
 const touch=matchMedia('(pointer:coarse)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let timer,travel=0,holding=false
 function cancel(){clearTimeout(timer);travel=0}
 function settle(){
   const delta=travel
   cancel()
   if(holding||touch.matches||document.documentElement.dataset.at==='play'||document.querySelector('dialog[open]'))return
   const y=scrollY,work=document.querySelector('#work')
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
     if(y<=lo+2||y>=hi-2)continue
     // A short gesture advances one stop. A longer fling can cross several.
     const trigger=Math.min(45,(hi-lo)*.25)
     const next=delta>0?y-lo>trigger:hi-y<trigger
     scrollTo({top:next?hi:lo,behavior:reduce.matches?'instant':'smooth'})
     break
   }
 }
 function queue(){
   if(!travel||holding)return
   clearTimeout(timer);timer=setTimeout(settle,155)
 }
 addEventListener('wheel',e=>{
   if(touch.matches||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return
   travel+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)
   queue()
 },{passive:true})
 addEventListener('scroll',queue,{passive:true})
 addEventListener('pointerdown',()=>{cancel();holding=true},{passive:true})
 for(const key of ['pointerup','pointercancel','blur'])addEventListener(key,()=>{holding=false})
 for(const key of ['keydown','portfolio:close','popstate'])addEventListener(key,cancel)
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

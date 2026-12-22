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
// Settle only the gap between sections, after wheel and trackpad inertia.
{
 const touch=matchMedia('(pointer:coarse)'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let timer,travel=0,holding=false
 function cancel(){clearTimeout(timer);travel=0}
 function settle(){
   const delta=travel
   cancel()
   if(holding||touch.matches||document.documentElement.dataset.at==='play'||document.querySelector('dialog[open]'))return
   const y=scrollY,work=document.querySelector('#work')
   const bottom=y+work.getBoundingClientRect().top
   const top=Math.max(0,bottom-innerHeight)
   if(y<=top+1||y>=bottom-1)return
   const down=Math.abs(delta)>45?delta>0:y>(top+bottom)/2
   scrollTo({top:down?bottom:top,behavior:reduce.matches?'instant':'smooth'})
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

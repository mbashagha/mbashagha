import {player} from './turn.js?v=73756a5ccf'
const turn=player(document.querySelector('.sh-plinth .turn'),'spin')
import {models} from './change.js?v=73756a5ccf'
if(!Shelf.retro)models(turn)
else addEventListener('scene:reset',()=>turn.choose('spin',turn.position?.()||0))
new IntersectionObserver(changes=>{
 if(!changes.at(-1).isIntersecting)turn.release()
}).observe(document.querySelector('.sh-plinth'))

// Four of the mower's 80 views, retraced when returning to the garden.
{
 const button=document.querySelector('.sh-plinth .turn')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let visible=false,manual=false,last=-1,raf=0,due=0
 function update(){
   raf=0
   if(!visible||manual||reduce.matches||document.documentElement.dataset.at==='play')return
   let frame=Math.min(4,Math.round(Math.max(0,scrollY)*4/(innerHeight*.57)))
   if(frame===last)return
   // Keep the final few views visible while the garden settles back in.
   if(frame<last){
     const now=performance.now()
     if(!due)due=now+42
     if(now<due){schedule();return}
     frame=last-1
     due=now+74
     schedule()
   }else due=0
   last=frame
   turn.preview?.(frame)
 }
 function schedule(){if(visible&&!raf)raf=requestAnimationFrame(update)}
 for(const name of ['click','keydown','pointermove'])button.addEventListener(name,e=>{
   if(name==='pointermove'&&!button.hasAttribute('data-drag'))return
   if(name==='keydown'&&!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
   manual=true
 })
 new IntersectionObserver(entries=>{
   visible=entries.at(-1).isIntersecting
   if(!visible){last=-1;manual=false;due=0}
   else schedule()
 }).observe(button)
 addEventListener('scroll',schedule,{passive:true})
 addEventListener('portfolio:open',schedule)
}

import {player} from './turn.js'
const turn=player(document.querySelector('.sh-plinth .turn'),'spin')
import {models} from './change.js'
if(!Shelf.retro)models(turn)
else addEventListener('scene:reset',()=>turn.choose('spin',turn.position?.()||0))
const shelf=document.querySelector('.sh-dock')
shelf.onkeydown=e=>{
 if(!e.target.closest('button'))return
 const keys=[...shelf.children]
 const index=keys.indexOf(e.target.closest('button'))
 const next=({ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:keys.length-1})[e.key]
 if(keys[next]){e.preventDefault();keys[next].focus()}
}
new IntersectionObserver(changes=>{
 if(!changes.at(-1).isIntersecting)turn.release()
}).observe(document.querySelector('.sh-plinth'))

shelf.addEventListener('focusin',e=>{
 const tile=e.target.closest('button')
 if(!tile)return
 requestAnimationFrame(()=>{
  if(tile!==document.activeElement||!tile.matches(':focus-visible'))return
  const rect=tile.getBoundingClientRect(),outer=shelf.getBoundingClientRect()
  if(rect.left<outer.left+6||rect.right>outer.right-6)
    shelf.scrollTo({left:shelf.scrollLeft+rect.left-outer.left-(shelf.clientWidth-rect.width)/2,behavior:'instant'})
 })
})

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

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

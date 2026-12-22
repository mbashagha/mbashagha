// Keep the hit point on the blade deck. The engine still owns the cursor's
// position, hit testing, clippings, audio, completion and resize behaviour.
import {title} from './type.js'
export function fitMower(doc){
 const headline=doc.querySelector('[data-play=welcome] h1')
 if(headline){
   headline.setAttribute('aria-label','Mo the lawn!')
   headline.innerHTML=title.play
 }
 const close=doc.getElementById('settings-close')
 close.innerHTML='<svg aria-hidden="true" viewBox="0 0 10 10" shape-rendering="crispEdges" width="16" height="16"><path d="M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2h2v2h2v2H8V8H6V6H4v2H2v2H0V8h2V6h2V4H2V2H0z" fill="currentColor"/></svg>'
 const win=doc.defaultView,body=doc.body
 const reduce=win.matchMedia('(prefers-reduced-motion:reduce)')
 const box=doc.getElementById('mower')
 if(!box||box.querySelector('canvas'))return
 const canvas=doc.createElement('canvas')
 canvas.width=canvas.height=192
 canvas.className='sprite'
 const ctx=canvas.getContext('2d')
 if(!ctx)return
 ctx.imageSmoothingEnabled=false
 const atlases=[],wrap=x=>(x%80+80)%80
 let loading=false,angle=0,wanted=0,drawn=-1,ticket=0,time=0,place
 const picture=new win.Image()
 picture.decoding='async'
 picture.onload=()=>{
   if(!box.isConnected)return
   if(drawn<0)ctx.drawImage(picture,0,0)
   box.replaceChildren(canvas)
 }
 picture.src='/orchard/paint/solo.webp'
 function load(){
  if(loading)return
  loading=true
  for(let n=0;n<10;n++){
   const tile=new win.Image()
   tile.decoding='async'
   tile.onload=()=>{atlases[n]=tile;paint()}
   tile.src='/orchard/paint/solo-'+n+'.webp'
  }
 }
 function paint(){
   const i=wrap(Math.round(angle)),tile=atlases[i>>3]
   if(i===drawn||!tile)return
   ctx.clearRect(0,0,192,192)
   ctx.drawImage(tile,192*(i%4),192*((i>>2)%2),192,192,0,0,192,192)
   drawn=i
 }
 function turn(now){
   ticket=0
   const dt=Math.max(1,Math.min(now-time,40))
   time=now
   const d=wrap(wanted-angle+40)-40
   if(reduce.matches||Math.abs(d)<.36)angle=wanted
   else angle=wrap(angle+d*(1-Math.exp(-dt/44)))
   paint()
   if(angle!==wanted)ticket=win.requestAnimationFrame(turn)
 }
 function point(e){
   if(body.classList.contains('portfolio-open')||doc.querySelector('dialog[open]')||e.target.closest?.('#portfolio-shell')||doc.querySelector('#shared-mow')?.disabled)return
   load()
   const last=place||[.5*win.innerWidth,.55*win.innerHeight]
   const dx=e.clientX-last[0],dy=e.clientY-last[1]
   if(dx*dx+dy*dy<4)return
   place=[e.clientX,e.clientY]
   // Each sprite advances by 4.5 degrees. Twelve points south.
   wanted=wrap(Math.atan2(dy*1.72,dx)*40/Math.PI-8)
   if(!ticket){
     time=win.performance.now()
     ticket=win.requestAnimationFrame(turn)
   }
 }
 for(const type of ['pointermove','pointerdown'])win.addEventListener(type,point,{passive:true})
}

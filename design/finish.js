// Keep the actual end of this round. No serialization or network traffic.
// The 3D game draws the last tick in the task that sets 'portfolio-open'.
// Reading it here avoids a persistent WebGL drawing buffer during gameplay.
const root=document.documentElement,design=root.dataset.design
const one=q=>document.querySelector(q)
const lowMotion=matchMedia('(prefers-reduced-motion:reduce)')
const ease='cubic-bezier(.22,.72,.18,1)'
let animations=[],travel
function animate(node,keys,duration,delay=0,easing=ease){
 if(!node?.animate||lowMotion.matches)return
 const handle=node.animate(keys,{duration,delay,easing,fill:'backwards'})
 animations.push(handle)
 return handle
}
export function quiet(){
 for(const handle of animations)handle.cancel()
 animations=[]
 if(travel){travel.remove();travel=null}
 delete root.dataset.arriving
}
function take(c){
 if(!c?.width||!c.height||!c.dataset.ready)return null
 const still=document.createElement('canvas')
 const ratio=Math.min(1,1850/Math.max(c.width,c.height))
 still.width=Math.round(c.width*ratio)
 still.height=Math.round(c.height*ratio)
 try{
  still.getContext('2d',{alpha:false}).drawImage(c,0,0,still.width,still.height)
  // A discarded buffer or a context loss must leave the prepared print intact.
  const test=document.createElement('canvas')
  test.width=test.height=6
  const ctx=test.getContext('2d')
  ctx.drawImage(still,0,0,6,6)
  const pixels=ctx.getImageData(0,0,6,6).data
  if(!pixels.some((v,i)=>i%4===1&&v>19))return null
  still.setAttribute('aria-hidden','true')
  return still
 }catch{return null}
}
export function finale(detail){
 const hd=detail.edition==='photoreal',doc=detail.doc
 const ended=hd?doc.querySelector('#work')?.textContent.trim()==='Mow again':
   !!doc.querySelector('[data-play="skip"]')?.disabled||parseInt(doc.querySelector('#shared-progress')?.textContent)>=90
 const print=(design==='index'||design==='almanac')&&hd
 return ended?{shot:print?take(doc.getElementById('garden')):null}:null
}
function imprint(shot,isCard){
 // Keep a single, accessible picture in the document. The canvas supplies the
 // pixels, the regular img supplies the alt and a fallback if capture failed.
 const target=one(isCard?'.ac-land':'.ic-stills .still:last-child .ic-crop')
 if(!target||!shot)return false
 target.querySelector('canvas')?.remove()
 const tall=shot.height>shot.width*1.14
 const pc=tall&&isCard
 const atX=.5,atY=pc?.513:.5
 if(isCard){
  const card=one('.ac-card')
  card.classList.toggle('portrait-print',pc)
  const local=new Date()
  const stamp=String(local.getDate()).padStart(2,'0')+' '+local.toLocaleString('en-GB',{month:'short'}).toUpperCase()+' '+String(local.getFullYear()).slice(-2)
  for(const text of card.querySelectorAll('.ac-seal text[x]')){text.textContent=stamp;text.setAttribute('font-size','15.6')}
 }
 const store=()=>{
  shot.className='print-frame'
  shot.removeAttribute('style')
  shot.style.objectPosition=atX*100+'% '+atY*100+'%'
  target.append(shot)
  travel=null
 }
 const bounds=target.getBoundingClientRect()
 const w=innerWidth,h=innerHeight
 const tw=target.clientWidth,th=target.clientHeight
 if(lowMotion.matches||!tw||!th||!shot.animate){store();return true}
 let theta=0
 if(isCard){
   const matrix=new DOMMatrixReadOnly(getComputedStyle(one('.ac-inner')).transform)
   theta=Math.atan2(matrix.b,matrix.a)
 }
 const fill=Math.max(tw/w,th/h)
 const dx=Math.max(0,w-tw/fill),dy=Math.max(0,h-th/fill)
 const ax=dx*(.5-atX)*fill,ay=dy*(.5-atY)*fill
 const x=bounds.x+bounds.width/2-w/2+ax*Math.cos(theta)-ay*Math.sin(theta)
 const y=bounds.y+bounds.height/2-h/2+ax*Math.sin(theta)+ay*Math.cos(theta)
 const trim=[dy*atY,dx*(1-atX),dy*(1-atY),dx*atX]
 travel=shot
 shot.style.cssText='position:fixed;z-index:6;left:0;top:0;display:block;pointer-events:none;width:'+w+'px;height:'+h+'px;transform-origin:50% 50%'
 document.body.append(shot)
 root.dataset.arriving='true'
 const t=isCard?495:425
 const settle=animate(shot,[
   {transform:'none',clipPath:'inset(0px 0px 0px 0px)'},
   {transform:'translate3d('+x+'px,'+y+'px,0) rotate('+theta+'rad) scale('+fill+')',clipPath:'inset('+trim.map(n=>n+'px').join(' ')+')'}
 ],t,0,'cubic-bezier(.3,.12,.15,1)')
 settle.onfinish=()=>{
   if(travel!==shot)return
   store()
   delete root.dataset.arriving
 }
 if(isCard){
   animate(one('.ac-seal-wrap'),[{opacity:0,scale:'1.12'},{opacity:.94,scale:'.975',offset:.67},{opacity:.84,scale:'1'}],183,t+9)
   animate(one('.ac-land i'),[{opacity:0,translate:'0 4px'},{opacity:1,translate:'0 0'}],186,t-8)
   animate(one('.ac-sleeve'),[{rotate:'7deg',opacity:0},{rotate:'0deg',opacity:1}],361,88)
 }
 return true
}
function arrive(node,delay=0,px=12){
 animate(node,[{opacity:0,translate:'0 '+px+'px'},{opacity:1,translate:'0px 0px'}],340,delay)
}
export function reveal(current){
 if(!current)return
 if(lowMotion.matches||!document.body.animate){
   if(current.shot)imprint(current.shot,design==='almanac')
   return
 }
 if(design==='almanac'||design==='index'){
  const card=design==='almanac'
  if(!imprint(current.shot,card))arrive(one(card?'.ac-object':'.ic-stills'))
  arrive(one(card?'.ac-mast':'.ic-lead'),108)
  arrive(one(card?'.ac-bar':'.ic-top'),30,-5)
  if(!card)arrive(one('.ic-lower'),137,8)
 }else if(design==='shelf'){
  const lawn=one('.sh-plinth')
  animate(lawn,[{opacity:0,scale:'.95',translate:'0 17px'},{opacity:1,scale:'1',translate:'0 0'}],356)
  arrive(one('.sh-title'),85)
  arrive(one('.sh-bar'),14,-4)
  const objects=document.querySelectorAll('.sh-dock button')
  objects.forEach((b,i)=>arrive(b,115+i*15,13))
 }else if(design==='cut'){
   const poster=one('.rc-page')
   animate(poster,[{clipPath:'inset(0 90% 0 0)'},{clipPath:'inset(0 0 0 0)'}],358)
   animate(one('.rc-art svg'),[{transform:'translateX(-18%)'},{transform:'translateX(0)'}],470)
   arrive(one('.rc-info'),130)
 }
}
addEventListener('resize',()=>{if(travel)animations[0]?.finish()})
lowMotion.addEventListener('change',()=>{if(lowMotion.matches)quiet()})

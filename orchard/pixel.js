import {title} from './type.js'
let {look}=Shelf
const cover=document.querySelector('#cover')
const mast=cover.querySelector('.sh-title h1')
const logo=document.createElement('span')
logo.className='pixel-type'
logo.setAttribute('aria-hidden','true')
logo.innerHTML='<span class="stack">'+title.short+title.long+'</span><span class="line">'+title.wide+'</span>'
mast.innerHTML='<span class="sr-only">Mo Bashagha.</span>'
mast.append(logo)
const scene=document.createElement('div')
scene.setAttribute('aria-hidden','true')
scene.className='landscape'
cover.prepend(scene)
const small='(max-aspect-ratio: 1/1) and (min-height: 510px)'
const route='/orchard/garden/'
const layers=['sky','clouds','distance','terrace','canopy','lawn']
const photo=(tag,n)=>{
 const when='day'
 const pic=document.createElement('picture')
 const name=id=>route+id+'-'+when+'-'+tag+'.webp'
 pic.className=tag
 const source=document.createElement('source')
 source.media=small;source.srcset=name('phone')
 const el=document.createElement('img')
 el.draggable=false;el.alt=''
 el.decoding='async'
 if(tag==='sky')el.fetchPriority='high'
 pic.append(source,el)
 el.src=name('desk')
 scene.append(pic)
}
function sprite(name,n,x,y,delay=0){
 const node=document.createElement('i')
 node.className=name
 const img=document.createElement('img')
 img.src=route+name+'.webp';img.alt=''
 node.append(img)
 node.style.setProperty('--frames',n)
 node.style.left=x+'%';node.style.top=y+'%'
 node.style.animationDelay=delay+'s'
 scene.append(node)
}
let seed=46
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
function stars(){
 const sky=document.createElement('div')
 sky.className='stars'
 for(let i=0;i<46;i++){
  const star=document.createElement('i')
  star.style.cssText='left:'+random()*100+'%;top:'+random()*100+'%;animation-delay:-'+(random()*10).toFixed(2)+'s'
  sky.append(star)
 }
 scene.append(sky)
}
// The games never render a look selector. Swap only the portfolio scene.
function setTitle(){cover.dataset.color=look==='garden'?'#5799e1':'#161620'}
setTitle()
function choose(k,save){
 if(!Object.hasOwn(Shelf.looks,k))return
 const root=document.documentElement
 const menuUrl=new URL(location.href)
 Shelf.pair(menuUrl,'retro',k)
 if(save){
   if(root.dataset.at==='cover'){
     menuUrl.searchParams.set('view','portfolio')
     menuUrl.hash=''
   }
   history.replaceState(history.state,'',menuUrl)
 }
 if(look===k)return
 scene.replaceChildren()
 scene.removeAttribute('style')
 root.dataset.pixel=look=Shelf.look=k
 Shelf.catalogue.mower=k==='arcade'?'pixel':'solo'
 dispatchEvent(new CustomEvent('scene:reset'))
 setTitle()
 const hero=cover.querySelector('[data-paint=hero]')
 delete hero.dataset.printSrc
 const art='/orchard/paint/'+Shelf.catalogue.mower
 hero.dataset.set=art
 hero.src=art+'.webp'
 for(const icon of document.querySelectorAll('[data-paint=icon]'))icon.src=art+'-icon.webp'
 for(const link of document.querySelectorAll('[data-garden]')){
   const u=new URL(link.href,location.href)
   Shelf.pair(u,'retro',k)
   link.href=u.href
 }
 if(root.dataset.at==='cover')document.querySelector('meta[name=theme-color]').content=cover.dataset.color
 ready=false
 draw()
}
addEventListener('scene:choose',e=>choose(e.detail,true))
addEventListener('popstate',()=>{
 const q=new URL(location.href).searchParams
 const k=q.get('look')
 choose(Object.hasOwn(Shelf.looks,k)?k:'garden',false)
})

let ready=false
function draw(){
 if(ready)return
 ready=true
 if(look==='arcade'){stars();return}
 layers.forEach(photo)
 {
   sprite('swift',6,0,22,-13)
   sprite('swift',6,0,21,-12.2)
   sprite('butterfly',4,8,66,-5)
   sprite('butterfly',4,90,60,-11)
 }
}
if(document.documentElement.dataset.at==='cover')draw()
new IntersectionObserver(([item])=>{
 if(item.isIntersecting)draw()
 cover.toggleAttribute('data-rest',!item.isIntersecting)
},{rootMargin:'150px'}).observe(cover)
addEventListener('portfolio:cover',draw)
const turnIcon='<svg aria-hidden="true" viewBox="0 0 21 15" shape-rendering="crispEdges"><path fill="currentColor" stroke="none" d="M6 3h9v2H6zM3 5h3v2H3zM1 7h2v3H1zm2 3h3v2H3zm3 2h9v2H6zm9-2h3v2h-3zm3-3h2v3h-2zm-3-2V0h2v2h2v2h2v2h-6zM9 0h2v9H9z"/></svg>'
for(const el of document.querySelectorAll('.turn-text svg'))el.outerHTML=turnIcon

const heading=document.getElementById('sk-title')
heading.innerHTML='<span class="sr-only">Work history</span><span class="pixel-type" aria-hidden="true">'+title.work+'</span>'
const tile=(w,h,d)=>'<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'" shape-rendering="crispEdges"><path d="'+d+'" fill="currentColor" stroke="none"/></svg>'
const chevron=tile(7,10,'M0 0h3v2h2v2h2v2H5v2H3v2H0V8h2V6h2V4H2V2H0z')
for(const s of document.querySelectorAll('.sk-nav button'))s.innerHTML=chevron
document.querySelector('.sk-close').innerHTML=tile(10,10,'M0 0h2v2h2v2h2V2h2V0h2v2H8v2H6v2h2v2h2v2H8V8H6V6H4v2H2v2H0V8h2V6h2V4H2V2H0z')
for(const s of document.querySelectorAll('.sk-badge'))s.innerHTML=turnIcon
const [grid,list]=document.querySelectorAll('.sk-view button svg')
grid.outerHTML=tile(12,12,'M0 0h5v5H0zM7 0h5v5H7zM0 7h5v5H0zM7 7h5v5H7z')
list.outerHTML=tile(12,12,'M0 1h12v2H0zM0 5h12v2H0zM0 9h12v2H0z')
document.querySelector('.sk-years svg').outerHTML=tile(10,6,'M0 0h10v2H8v2H6v2H4V4H2V2H0z')

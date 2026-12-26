// Stage the next still while the current scene remains
// visible. A later selection, Back or returning to the game cancels the first.
const table={park:'the red mower on the lawn',red:'the original mower'}
export function models(view){
 const el=document.querySelector('.sh-plinth .turn'),hero=el.querySelector('img')
 const caption=()=>el.setAttribute('aria-label','Drag to turn '+table[Shelf.catalogue.mower]+'. Tap or use the left and right arrow keys for a quarter turn.')
 // The finish art is optional. A visit to a game pays no wildlife or photo cost.
 const root=document.documentElement,cover=document.querySelector('#cover')
 const sky=cover.querySelector('.evening')
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let engine=null,loading=null,watching=false
 const setting=()=>Shelf.catalogue.mower==='park'
 function capture(){
    if(!setting()||root.dataset.at==='play'||!watching){
       engine?.active(false)
       return
    }
    if(!loading)loading=import('./daylight.js?v=d01b087f1a').then(module=>{
       const garden=module.summer(cover,sky)
       engine=garden
       capture()
       // The shadows of the trees move over the lawn. Without them the garden is complete as well.
       import('./leaves.js?v=d01b087f1a').then(({leaves})=>{
         const shade=leaves(sky)
         engine={active(v){garden.active(v);shade.active(v)}}
         capture()
       }).catch(()=>{})
    }).catch(()=>{loading=null})
    if(engine)engine.active(!media.matches&&!document.hidden&&!document.querySelector('dialog[open]'))
 }
 const dark=cover.dataset.color
 function applySetting(){
    const outside=setting()
    root.toggleAttribute('data-outdoors',outside)
    cover.dataset.color=outside?'#182418':dark
    if(root.dataset.at==='cover')document.querySelector('meta[name=theme-color]').content=cover.dataset.color
    capture()
 }
 function readyPlate(){
   const tall=matchMedia('(max-aspect-ratio:1/1)').matches
   const compact=tall?(innerWidth*devicePixelRatio<690):(innerWidth*devicePixelRatio<1280)
   const img=new Image()
   img.src='/orchard/summer/view-'+(tall?'tall':'wide')+(compact?'-s':'')+'.webp'
   return img.decode().catch(()=>{})
 }
 new IntersectionObserver(entries=>{
    watching=entries.at(-1).isIntersecting
    capture()
 },{rootMargin:'-1px'}).observe(cover)
 media.addEventListener('change',capture)
 for(const event of ['portfolio:close','portfolio:cover','portfolio:open','pageshow'])addEventListener(event,capture)
 addEventListener('pagehide',()=>engine?.active(false))
 document.addEventListener('visibilitychange',capture)
 const dialogState=new MutationObserver(capture)
 for(const d of document.querySelectorAll('dialog'))dialogState.observe(d,{attributes:true,attributeFilter:['open']})
 applySetting()

 let token=0
 caption()
 function cancel(){
   token++
   el.removeAttribute('aria-busy')
 }
 function activate(name,save){
   if(!Object.hasOwn(table,name))return
   cancel()
   const current=token
   if(Shelf.catalogue.mower===name)return
   const preview=new Image()
   const art='/orchard/paint/'+name
   const fresh=name==='park'
   const background=fresh?readyPlate():Promise.resolve()
   preview.sizes=fresh?Shelf.gardenSizes:'(max-width:735px) min(83vw,36vh), (max-width:1160px) 42vw, min(45vw,52vh)'
   preview.srcset=fresh?art+'-s.webp 768w, '+art+'.webp 1500w':art+'-s.webp 668w, '+art+'.webp 1200w'
   preview.src=art+'.webp'
   el.setAttribute('aria-busy','true')
   Promise.all([preview.decode(),background]).then(async()=>{
     if(current!==token)return
     // Decode the replacement before hiding the old pose. In particular,
     // avoid flashing the front of one model when comparing two backs.
     let angle=view.position?.()||0,ready=null
     while(angle&&current===token){
       const n=Math.floor(angle/8),img=new Image()
       img.decoding='async'
       img.src=art+'-'+n+'.webp'
       try{await img.decode()}catch{break}
       angle=view.position?.()||0
       if(Math.floor(angle/8)===n){
         ready={n,img}
         break
       }
     }
     if(current!==token)return
     Shelf.catalogue.mower=name
     applySetting()
     if(save){
       const u=new URL(location.href)
       Shelf.finishUrl(u,name)
       history.replaceState(history.state,'',u)
     }
     delete hero.dataset.printSrc
     hero.dataset.set=art
     hero.sizes=preview.sizes;hero.srcset=preview.srcset;hero.src=preview.src
     for(const b of document.querySelectorAll('[data-paint=icon]'))b.src=(fresh?'/orchard/paint/red':art)+'-icon.webp'
     for(const a of document.querySelectorAll('[data-garden]')){
       const url=new URL(a.href,location.href)
       Shelf.finishUrl(url,name)
       a.href=url
     }
     caption()
     view.choose('spin',angle,ready)
     el.removeAttribute('aria-busy')
     if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!angle){
       el.querySelector('.mount').animate([{opacity:.42,scale:'.974'},{opacity:1,scale:'1'}],{duration:205,easing:'ease-out'})
     }
   }).catch(()=>{
      if(current!==token)return
      cancel()
      const url=new URL(location.href)
      Shelf.finishUrl(url,name)
      location.href=url.href
   })
 }
 addEventListener('choose-mower',e=>activate(e.detail,true))
 addEventListener('popstate',()=>activate(Shelf.readMower(new URL(location.href).searchParams),false))
 addEventListener('portfolio:close',cancel)
 addEventListener('pagehide',cancel)
}

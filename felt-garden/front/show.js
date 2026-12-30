// Felt on the portfolio. The main curtain and the actor keep separate
// clocks. Reader navigation and input never wait for either one.
const html=document.documentElement
const cover=document.querySelector('#cover')
const low=matchMedia('(prefers-reduced-motion: reduce)')
const url=name=>new URL(name+'.webp',import.meta.url).href
const elem=(tag,cls,parent)=>{
 const el=document.createElement(tag)
 el.className=cls
 if(parent)parent.append(el)
 return el
}
function attr(o,a){for(const k in a)o.setAttribute(k,a[k]);return o}
const photo=(path,parent,cls='felt-plate')=>{
 const a=elem('img',cls,parent)
 a.alt='';a.draggable=false;a.decoding='async';a.fetchPriority='high';a.src=url(path)
 return a
}
async function fetchPhoto(path){
 const im=new Image();im.decoding='async';im.src=url(path)
 await im.decode()
 return im
}
const clamp=(n,l=0,h=1)=>Math.min(h,Math.max(l,n))
const mix=(a,b,t)=>a+(b-a)*t
const smooth=t=>(t=clamp(t),t*t*(3-2*t))
const pulse=(a,b,c,d,t)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)))
const Pi=Math.PI
const {sin,cos}=Math
const tint={'5A':'#1e111b','5B':'#174a85'}
const sceneFromLink=()=>Shelf.frontId(new URL(location.href).searchParams.get('scene'))
const view=elem('div','',cover)
view.id='felt-view'
cover.prepend(view)
const period=attr(elem('button','light-switch'),{type:'button','data-cap':'minor'})
document.querySelector('#navbar .bar-game').after(period)
period.innerHTML='<span class="light-symbol" aria-hidden="true"></span>'
period.onclick=()=>choose(mode==='5B'?'5A':'5B',true)
function setLight(id){
 const day=id==='5B',on=id[0]==='5'
 period.hidden=!on
 period.removeAttribute('aria-busy')
 if(!on)return
 const label=day?'Switch to evening':'Switch to daylight'
 attr(period,{'aria-label':label,title:label})
 period.dataset.light=day?'day':'evening'
}
// The clump by the left footlight, traced from the painting. It is planted
// in front of the kitten's path, so the kitten has to pass behind it.
const border=[
 '205 185 235 170 268 180 275 205 305 192 345 198 348 230 362 262 345 288 300 290 305 320 280 342 240 338 215 318 200 345 165 350 148 330 118 330 104 300 120 278 98 255 102 238 122 230 118 208 140 196 180 208 200 212',
 '215 335 245 350 285 405 305 520 302 600 270 600 245 480 250 420',
 '310 320 350 330 370 290 400 288 428 330 430 370 445 420 380 425 378 380 365 340',
 '60 485 100 460 150 460 195 490 215 500 250 520 270 598 200 590 180 540 120 510',
 '378 430 410 418 445 430 480 475 505 530 508 580 500 618 420 610 400 560 370 530 330 560 300 605 320 520 350 495',
 '490 108 530 125 560 150 572 200 590 240 596 290 625 330 630 390 615 435 570 440 540 430 505 450 475 430 470 350 455 290 460 255 452 210 460 150',
 '535 430 555 430 572 580 560 625 545 620',
 '590 630 585 520 605 440 630 430 640 350 690 280 740 215 800 190 860 195 893 215 870 240 815 250 770 290 735 350 720 380 705 440 670 500 640 540 625 600',
 '622 632 640 560 690 510 760 480 815 475 840 510 820 550 760 590 700 635',
 '965 80 1000 60 1030 85 1050 130 1045 190 1050 240 1035 300 1052 350 1035 395 1005 420 1022 470 1010 515 970 540 930 530 915 500 860 512 825 490 818 440 845 420 828 380 840 340 880 330 905 320 878 280 880 225 915 205 922 170 940 165 935 130',
 '880 515 930 535 915 590 890 650 865 650',
 '900 645 940 590 1010 555 1050 545 1075 590 1130 600 1130 640 1110 665 980 660',
 '1270 350 1320 335 1355 370 1345 430 1320 480 1290 500 1280 550 1245 565 1253 600 1230 625 1170 630 1150 600 1110 590 1090 540 1110 500 1140 490 1145 445 1190 432 1215 430 1220 385 1255 375'
].map(line=>{
 const p=line.split(' ').map(Number),n=p.length,shape=new Path2D()
 const half=i=>[(p[i%n]+p[(i+2)%n])/2,(p[(i+1)%n]+p[(i+3)%n])/2]
 shape.moveTo(...half(0))
 for(let i=2;i<=n;i+=2)shape.quadraticCurveTo(p[i%n],p[(i+1)%n],...half(i))
 shape.closePath()
 return shape
})
let now=null,pending=null,mode=null,raf=0,last=0,elapsed=0,watching=false
const canShow=()=>watching&&!document.hidden&&html.dataset.at!=='play'&&!document.querySelector('dialog[open]')
function stop(){cancelAnimationFrame(raf);last=raf=0}
function wake(){
 if(!canShow()||!now){stop();return}
 if(!raf)raf=requestAnimationFrame(frame)
}
function frame(ms){
 raf=0
 if(!canShow()||!now){last=0;return}
 const dt=last?Math.min(.086,(ms-last)/1000):0
 elapsed+=dt;last=ms
 const another=now.draw(elapsed,dt)
 if(another)wake()
 else last=0
}
function observe(){
 const visible=canShow()
 view.classList.toggle('in-view',visible&&html.dataset.at==='cover')
 if(!visible){stop();return}
 const wanted=sceneFromLink()
 if(!mode||wanted!==mode)choose(wanted,false)
 else {paintColor();layout();wake()}
}
function paintColor(){
 cover.dataset.color=tint[mode]
 if(html.dataset.at==='cover')document.querySelector('meta[name=theme-color]').content=cover.dataset.color
}
function layout(){
 if(!mode||!canShow())return
 // A phone can rotate while the network is still fetching the first plate.
 // Keep the pending shot responsive, even before there is an active one.
 if((pending||now)?.size!==Shelf.frontSize()){build(mode);return}
 if(now&&!pending){now.resize();wake()}
}
function replay(){
 if(pending)pending.again=true
 else if(now?.failed)build(mode)
 else{now?.go();wake()}
}
function choose(id,change){
 if(change){
   const page=new URL(location.href)
   page.searchParams.set('scene',id)
   history.replaceState(history.state,'',page)
 }
 if(mode===id&&(now||pending)){replay();return}
 mode=id;html.dataset.front=id
 setLight(id)
 paintColor()
 if(id[0]==='5'&&now?.light&&!now.failed&&!pending&&now.size===Shelf.frontSize()){
   now.light(id);wake()
 }else build(id)
}
function build(id){
 const again=!!pending?.again&&pending.element.dataset.garden===id
 if(pending){pending.destroy?.();pending.element.remove()}
 const base=elem('div','front-rig')
 base.dataset.garden=id
 const key=Shelf.frontSize()
 base.dataset.crop=key
 // A change of crop is not a new curtain call, even if the other
 // backdrop is still downloading when the phone turns.
 const held=id[0]==='5'&&now?.light&&now.opened()
 const same=held||now?.element.dataset.garden===id
 const fresh=theatre(base,key,id,same&&now.opened?.(),held?now.moment():null)
 pending=Object.assign(fresh,{size:key,element:base,again})
 const replacing=!!now
 if(!replacing){base.style.visibility='hidden';view.append(base)}
 else if(now.size!==key&&!held)now.element.style.visibility='hidden'
 fresh.ready.catch(()=>{fresh.failed=true}).then(()=>{
   if(pending!==fresh)return
   // ResizeObserver may run one frame after decode. Never commit a stale crop.
   if(key!==Shelf.frontSize()){build(id);return}
   if(held&&now)fresh.resume(now.moment())
   stop();elapsed=0
   const old=now;now=fresh;pending=null
   old?.destroy?.()
   if(!base.isConnected)view.append(base)
   old?.element.remove()
   base.style.visibility=''
   fresh.resize()
   if(fresh.again&&!fresh.failed)fresh.go()
   fresh.draw(0,0)
   view.dataset.ready=id
   period.removeAttribute('aria-busy')
   cover.style.removeProperty('--first-show')
   if(replacing&&!held&&!low.matches&&!fresh.primed)base.animate?.([{opacity:.5},{opacity:1}],{duration:210,easing:'ease-out'})
   wake()
 })
}
new IntersectionObserver(entries=>{
 watching=entries.at(-1).isIntersecting
 observe()
}).observe(cover)
new ResizeObserver(layout).observe(cover)
// Below the cover's minimum height the viewport can cross a crop
// boundary without resizing the cover itself.
window.addEventListener('resize',()=>{
 if((pending||now)?.size!==Shelf.frontSize())layout()
})
const dialogs=new MutationObserver(observe)
for(const d of document.querySelectorAll('dialog'))dialogs.observe(d,{attributes:true,attributeFilter:['open']})
const navigation=new MutationObserver(observe)
navigation.observe(html,{attributes:true,attributeFilter:['data-at']})
// Returning from a game is a fresh entrance. Reading Work history
// and returning with the daisy keeps the stage where the visitor left it.
let strike=0
window.addEventListener('portfolio:close',()=>{
 now?.arrive?.()
 // A quick Skip can use the already dressed stage. During a new game
 // leave only the first exposure behind the lawn, and return the large
 // decoded sheets to the browser before the next pass.
 clearTimeout(strike)
 strike=setTimeout(()=>{
   if(html.dataset.at!=='play'||pending||!now?.light)return
   stop()
   now.destroy()
   now.element.remove()
   now=mode=null
   delete view.dataset.ready
   Shelf.warmStage()
 },1800)
})
for(const e of ['portfolio:cover','portfolio:open','portfolio:close','popstate','pageshow'])window.addEventListener(e,observe)
document.addEventListener('visibilitychange',observe)
window.addEventListener('pagehide',stop)
low.addEventListener('change',()=>{now?.reduce?.();wake()})
if(html.dataset.at==='cover'){watching=true;observe()}


function theatre(base,key,id,opened,carry){
 const wide=key==='wide',mid=key==='mid'
 const set=attr(elem('div','front-scene',base),{'aria-hidden':'true'})
 const saving=!!navigator.connection?.saveData
 const quiet=()=>low.matches||saving
 const sources=new Map()
 const positions=wide?[[.613,.839,.544],[.879,.466,.156],[.077,.893,.199]]:
   mid?[[.482,.86,.391],[.891,.574,.109],[.086,.905,.137]]:
   [[.329,.873,.34],[.858,.637,.085],[.094,.896,.114]]
 const [hillX,hillY,hillW,hillH]=wide?[.723,.706,.126,.177]:mid?[.647,.735,.252,.181]:[.538,.76,.263,.166]
 // Plate size, the clump's corner and scale, and its shift in the evening.
 const bed=wide?[1672,941,140,755,1/6,1/6,1.6,.6]:mid?[1254,1254,94,1048.4,.137,.158,.8,0]:null
 const hillSize=(width,height)=>Math.min(width*hillW,height*hillH)
 let curtains,active=null,previous=null,understudy=null,w=0,h=0
 let settled=false,dead=false,origin=Infinity
 // One performance. Once the mole is back underground, only an explicit
 // greeting, the curtain control or a new game can start another one.
 const end=127
 let parked=quiet(),offset=0,lastTick=0,kitten=null,nod=null,visitor=null,hill=false
 let robin=null,departure=null,clearance=0,peek=null
 function resume(state){
   parked=state.parked||quiet()
   hill=state.hill
   if(hill&&active)extra(active,'mole')
   offset=parked?0:state.tick/12
   lastTick=state.tick
 }
 function moment(){return {parked,tick:lastTick,hill}}
 if(carry)resume(carry)
 let revision=0,next=0
 const visible=()=>!dead&&now?.element===base
 const target=(name,description,run)=>{
   const hit=attr(elem('button','stage-target '+name,base),{type:'button','aria-label':description})
   hit.hidden=true
   hit.onclick=()=>{
     if(!pending&&visible()&&canShow()&&!curtains?.busy){run();wake()}
   }
   return hit
 }
 const mo=target('mo','Replay Mo’s greeting',hello)
 const perch=target('robin','Let the robin fly away and return',fly)
 const burrow=target('molehill','Make the mole pop up again',invite)
 function enable(on){
   if(mo.hidden===on)mo.hidden=perch.hidden=!on
   const ready=on&&hill&&lastTick>=buried&&!!available('mole')
   if(burrow.hidden===ready)burrow.hidden=!ready
 }
 function spot(hit,x,y,width,height){
   hit.style.left=x*100+'%';hit.style.top=y*100+'%'
   hit.style.width=Math.max(44,width)+'px';hit.style.height=Math.max(44,height)+'px'
 }
 perch.onpointerenter=e=>{if(e.pointerType==='mouse'&&!quiet()&&active)birdSheet(active)}
 perch.onfocus=()=>{if(!quiet()&&active)birdSheet(active)}
 burrow.onpointerenter=e=>{if(e.pointerType==='mouse'&&!quiet()&&active)reaction(active)}
 burrow.onfocus=()=>{if(!quiet()&&active)reaction(active)}
 const poster=quiet()?null:photo('rise-'+id+'-'+key,null,'front-still')
 const first=poster?.decode().then(()=>{
   if(!dead&&!opened&&pending?.element===base){
     pending.primed=true
     set.append(poster)
     if(!base.isConnected)view.append(base)
     base.style.visibility=''
   }
   return poster
 }).catch(()=>null)
 const cloth=elem('canvas','front-drape',set)

 const rig=import('./curtains.js'+new URL(import.meta.url).search)
 const art=theme=>{
   if(sources.has(theme))return sources.get(theme)
   const day=theme==='5B',prefix=day?'am-':''
   const room=elem('div','playhouse')
   room.dataset.light=theme
   const picture=photo(Shelf.frontArt(theme,key),room)
   const canvas=elem('canvas','cast-motion',room)
   const ctx=canvas.getContext('2d')
   const shade=elem('div','front-shade')
   shade.dataset.shade=theme
   const shot={room,shade,picture,canvas,ctx,day,theme,prefix,at:-1,actors:null,extras:{},loading:{}}
   const cast=['wave-open','perch-still',...(day?['wave-shadow']:[])]
   const earth=hill?extra(shot,'mole'):null
   shot.ready=Promise.all([picture.decode(),rig,earth,...cast.map(f=>fetchPhoto(prefix+f))]).then(([,module,,...stills])=>{
     if(dead)return
     shot.still=stills
     if(!day){
       const row=elem('div','front-glints',room)
       shot.bulbs=module.lights(key,false).map(([x,y])=>{
         const glow=elem('i','',row)
         glow.style.left=x*100+'%';glow.style.top=y*100+'%'
         return glow
       })
     }
     size(shot)
   })
   sources.set(theme,shot)
   return shot
 }
 function size(shot){
   if(!w||!shot.ctx||shot.canvas.width===w&&shot.canvas.height===h)return
   shot.canvas.width=w;shot.canvas.height=h
   shot.ctx.imageSmoothingQuality='high'
   shot.at=-1
 }
 const sheetPhoto=name=>rig.then(module=>module.prepare(name))
 function extra(shot,name){
   if(shot.loading[name])return shot.loading[name]
   return shot.loading[name]=sheetPhoto(shot.prefix+name).then(im=>{
     if(dead){im.close?.();return}
     shot.extras[name]=im
     if(name==='mole'&&hill&&shot===active){shot.at=-1;next=0;wake()}
     return im
   }).catch(()=>{delete shot.loading[name]})
 }
 // Keep the moving branches below the actors and their contact shadows.
 function breeze(shot){
   if(!shot?.day||quiet()||shot.wind)return
   shot.wind=elem('div','lawn-breeze')
   shot.wind.style.setProperty('--canopy','url("'+url('canopy-'+key)+'")')
   shot.wind.style.setProperty('--grass','url("'+url('lawn-'+key)+'")')
   elem('span','',shot.wind)
   shot.canvas.before(shot.wind)
 }
 function companions(shot){
   for(const name of ['trot','turn','mole'])extra(shot,name)
   if(shot.day){
     extra(shot,'turn-shadow')
     breeze(shot)
   }
 }
 function birdSheet(shot){return extra(shot,'swoop')}
 function fly(){
   if(!active||robin||departure)return
   const ticket=departure={}
   perch.setAttribute('aria-busy','true')
   birdSheet(active).then(im=>{
     if(dead||ticket!==departure)return
     departure=null
     perch.removeAttribute('aria-busy')
     if(!im)return
     measureRoute()
     robin={im,start:elapsed}
     next=0;wake()
   })
 }
 function alight(){
   robin=departure=null
   perch.removeAttribute('aria-busy')
 }
 function measureRoute(){
   const bounds=base.getBoundingClientRect()
   const work=cover.querySelector('.begin')?.getBoundingClientRect()
   clearance=work&&bounds.height?(work.bottom-bounds.top)/bounds.height:0
 }
 function load(shot){
   if(dead||!shot)return
   if(shot.load||shot.actors){if(shot.complete)companions(shot);return}
   const small=cover.clientHeight*positions[0][2]<=340&&(saving||matchMedia('(pointer:coarse)').matches)
   const reel=small?'wave-small-':'wave-'
   // During a light change one complete reel is already playing.
   // Decode the second off-thread, then swap reels between poses without
   // breaking the wave into a mixture of stills and moving pieces.
   if(active!==shot&&active?.actors){
     const names=[reel+'0',reel+'1',reel+'2'].map(s=>shot.prefix+s)
     companions(shot)
     shot.load=rig.then(module=>module.unroll(names,true)).then(sheet=>{
       if(dead){sheet.forEach(im=>im.close?.());return}
       shot.actors=sheet;shot.complete=true;shot.at=-1;next=0;wake()
     }).catch(()=>{shot.load=null;shot.missing=true})
     return
   }
   // The hand is already in the air when the second sheet is needed.
   // Give it the connection ahead of the walk, then the reaction poses.
   // On a slow cold start keep the opening pose for a little longer.
   // Navigation, the light switch and the robin remain independent.
   const started=performance.now()
   shot.load=sheetPhoto(shot.prefix+reel+'0').then(async first=>{
     if(dead){first.close?.();return}
     const sheet=[first]
     const lead=clamp((performance.now()-started-730)*1.74,0,3980)
     const roll=i=>sheetPhoto(shot.prefix+reel+i).then(im=>{
       if(dead){im.close?.();return}
       sheet[i]=im
       if(shot.actors&&!parked){shot.at=-1;next=0;wake()}
     }).catch(()=>{})
     breeze(shot)
     const incoming=roll(1).then(()=>{
       if(dead)return
       extra(shot,'trot')
       return roll(2)
     }).then(()=>{
       if(dead)return
       shot.complete=true
       extra(shot,'turn');extra(shot,'mole')
       if(shot.day)extra(shot,'turn-shadow')
     })
     if(lead>0)await Promise.race([incoming,new Promise(f=>setTimeout(f,lead))])
     if(dead){sheet.forEach(im=>im?.close?.());return}
     shot.actors=sheet;shot.at=-1;next=0;wake()
   }).catch(()=>{shot.load=null;shot.missing=true})
 }
 const opening=art(id)
 const ready=Promise.all([opening.ready,rig.then(module=>module.hang(cloth,key,id==='5B',opened,()=>dead,wake,first,quiet(),opening.picture)).catch(()=>null)])
   .then(([,controls])=>{
     if(dead){controls?.destroy();return}
     curtains=controls
     if(!curtains)cloth.remove()
     active=opening
     if(parked)breeze(active)
     set.prepend(active.room)
     base.append(active.shade)
     settled=true
     // Give the opening the entire connection first. The first twenty
     // wave exposures then download while the cloth is already moving.
     if(!quiet())Promise.resolve(curtains?.roll).then(()=>{if(!dead&&!parked&&!active?.missing)load(active)})
   }).catch(error=>{
     // An illustration or optional sheet can fail independently. Leave
     // a usable picture behind the page, and let Replay retry the shot.
     cloth.remove()
     if(!dead&&opening.picture.naturalWidth)set.prepend(opening.room)
     else if(poster?.naturalWidth)set.append(poster)
     throw error
   }).finally(()=>{if(settled||opening.picture.naturalWidth)poster?.remove()})
 // Clothing, light and the two counterweights use the same stage clock.
 // A fresh cue never restarts the wave or steals focus from Work history.
 let flight=null
 function measure(shot){
   shot.measured=true
   if(shot.gear||flight)return
   const sample=()=>{
     if(!visible()||!canShow()||active!==shot||quiet()||flight)return
     try{shot.gear??=ornament(shot,key)}catch{}
   }
   if(window.requestIdleCallback)requestIdleCallback(sample)
   else setTimeout(sample,90)
 }
 // The two portrait paintings have different dimensions. Follow the
 // existing lighting cue so the frame never snaps before the next image
 // has decoded. Reallocate the drawing buffers only at the end of the cue.
 let portraitRatio=0
 function framePortrait(night){
   if(key!=='tall')return
   const ratio=mix(967/1627,852/1846,night)
   if(portraitRatio===ratio)return
   portraitRatio=ratio
   cover.style.setProperty('--portrait-ratio',ratio)
   // A parked actor still needs to hold its shape while the frame moves.
   active.at=-1
   if(previous)previous.at=-1
 }
 function finishLight(){
   flight?.clear();flight=null
   if(portraitRatio){
     portraitRatio=0
     cover.style.removeProperty('--portrait-ratio')
     if(visible())resize()
   }
   if(active)active.room.style.opacity=active.shade.style.opacity=1
   curtains?.dim(1)
   releaseOld()
 }
 function releaseOld(){
   if(previous){
     previous.room.remove();previous.shade.remove()
     previous.canvas.width=previous.canvas.height=1
     previous=null
   }
 }
 function mixLight(night){
   if(!previous)return
   framePortrait(night)
   const amount=active.day?1-night:night
   active.room.style.opacity=active.shade.style.opacity=amount
   previous.shade.style.opacity=1-amount
   curtains?.dim(amount)
   if(amount===1){
     releaseOld()
     if(portraitRatio)resize()
   }
 }
 async function light(theme){
   const ticket=++revision
   const to=art(theme)
   framePortrait(flight?.night??(active.day?0:1))
   if(!quiet()){
     try{
       flight??=flyLines(set,key,active)
       flight.aim(to.day)
     }catch{finishLight()}
   }
   if(active===to){period.removeAttribute('aria-busy');wake();return}
   period.setAttribute('aria-busy','true')
   try{
     await to.ready
     if(dead||ticket!==revision)return
     if(!parked)load(to)
     else breeze(to)
     if(hill)extra(to,'mole')
     if(peek)reaction(to)
     if(robin||departure)birdSheet(to)
     size(to)
     if(flight){
       try{flight.fit(to)}catch{finishLight()}
     }
     previous=active
     if(previous.actors)understudy=previous
     previous.room.style.opacity=1
     active=to
     set.append(to.room)
     active.at=previous.at=-1
     base.append(to.shade)
     base.dataset.garden=theme
     curtains?.light(to.day,to.picture,!!flight)
     if(visible())view.dataset.ready=theme
     if(!flight||quiet())finishLight()
     else mixLight(flight.night)
     next=0;wake()
   }catch{
     if(!dead&&ticket===revision){
       sources.delete(theme)
       choose(active.theme,true)
     }
   }finally{
     if(ticket===revision&&!dead)period.removeAttribute('aria-busy')
   }
 }
 function resize(){
   const rw=base.offsetWidth||cover.clientWidth,rh=base.offsetHeight||cover.clientHeight
   const ratio=Math.min(devicePixelRatio||1,2.5,2290/Math.max(rw,rh))
   w=Math.round(rw*ratio);h=Math.round(rh*ratio)
   const [[mx,my,mh],[rx,ry,rh0]]=positions
   spot(mo,mx,my-.498*mh,.476*mh*rh,.964*mh*rh)
   spot(perch,rx,ry-.262*rh0,.64*rh0*rh,.51*rh0*rh)
   // The pile sits behind Mo. Only the exposed soil should take a
   // tap away from his hand, even when the crop gets very narrow.
   const pile=hillSize(rw,rh),centre=hillX*rw
   const left=Math.max(centre-.39*pile,mx*rw+.19*mh*rh)
   const width=Math.max(44,centre+.39*pile-left)
   spot(burrow,(left+width/2)/rw,hillY-.09*pile/rh,width,.31*pile)
   if(robin)measureRoute()
   for(const a of sources.values())if(a.room.isConnected||a===active)size(a)
   curtains?.resize(w,h)
   next=0
 }
 function place(n){const [x,y,H]=positions[n];return [x*w,y*h,H*h]}
 // Each clock uses exposures. The user can set off the robin during a
 // greeting or in a settled portrait without starting Mo's clock again.
 const sit=[8,9,10,11,12,13,13,14,14,15,15,15,15,16,16,17,17,18,18,19,20,21,22,23,24,25]
 // Frame 17 is bare, undisturbed soil. Stop before the two squash poses.
 const dig=[0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,11,12,11,11,13,14,15,16,17]
 const mound=dig.at(-1)
 const turn=[1,2,3,4,5,6,7,7,7,7,7,7,7,7,7,7,7,8,9,10,11,12]
 const rise=94,buried=rise+dig.length-1,notice=101,forward=notice+turn.length
 const available=name=>active.extras[name]||previous?.extras[name]||understudy?.extras[name]
 // A tap reuses just the exchange. Leave the greeting clock, evening
 // bulbs and robin alone. A new crop or light may only have the stills.
 function reaction(shot){
   if(shot.day)extra(shot,'turn-shadow')
   return extra(shot,'turn')
 }
 async function invite(){
   if(burrow.hidden||!hill||peek||!active)return
   const ticket=peek={source:active}
   burrow.setAttribute('aria-busy','true')
   const face=await reaction(active)
   if(dead||peek!==ticket)return
   if(!face){retreat();return}
   ticket.ready=true;next=0;wake()
 }
 function retreat(){
   peek=null
   burrow.removeAttribute('aria-busy')
 }
 function exchange(el,k){
   // A tap while Mo is still turning back waits for him to face front.
   if(peek?.ready&&k>=forward){
     peek.start??=el
     const beat=rise+2+Math.floor((el-peek.start)*12+.0001)
     if(beat<forward)return beat
     retreat()
   }
   return visitor?k:0
 }
 function cues(k){
   // A late sheet can join the next performance. Do not materialise a
   // kitten halfway across the lawn or let Mo look at an empty patch.
   if(kitten==null&&k>=walkIn())kitten=!!available('trot')
   if(nod==null&&k>=59)nod=!!available('turn')
   if(visitor==null&&k>=rise)visitor=!!(available('mole')&&available('turn'))
   if(visitor&&k>=rise+3)hill=true
 }
 function path(){
   const [x,,H]=place(0),[,,size]=place(2)
   const span=size*.624/.485
   const finish=Math.max(w*.15,x-H*(wide?.356:mid?.337:.298))
   const start=w*(wide?.05:.054)-span*.427
   const distance=finish-start
   const steps=Math.max(1,Math.round(distance/(span*.434)))
   const length=clamp(steps*4,7,28)
   return {span,start,finish,distance,steps,length}
 }
 function walkIn(){return 50-path().length}
 function visit(k){
   const {span,start,finish,distance,steps,length}=path()
   const n=k-50
   if(n<0){
     const u=(n+length)/length
     const stride=Math.round(u*steps*8)
     return [start+distance*u,span,stride%8]
   }
   if(n<sit.length)return [finish,span,sit[n]]
   const u=(n-sit.length)/Math.min(length,20)
   if(u>=1)return null
   const stride=Math.round(u*Math.min(steps,5)*8)
   return [finish-distance*u,span,26+stride%8]
 }
 function arc(k,x,y,H){
   // Start and end in the exact centre of the standing bird. The near
   // shoulder rises first. Bank away, disappear into the right wing,
   // return along a lower arc, and brake with both feet extended.
   const D=H*.537/.359,seat=y-H*.269
   const height=wide?h*.143:clamp((seat-h*clearance-H*.576)/1.135,h*.027,h*.164)
   const reach=Math.min(w*.313,h*(wide?.309:mid?.243:.151))
   const off=w+.32*D
   if(k<19){
     const u=clamp((k-3)/7),v=clamp((k-10)/8)
     const run=1-cos(.5*Pi*v)
     const xx=x-reach*sin(.5*Pi*u)+(off-x+reach)*run
     const lift=1-(1-u)**1.34
     const dy=height*(lift+.115*sin(Pi*v)-.166*v*v)
     const depth=1-.232*smooth((k-4)/11)
     return [xx,seat-dy,D*depth,k]
   }
   if(k<26)return null
   const u=clamp((k-26)/10)
   const dx=(off-x)*(1-u)**2.48
   const dy=(wide?h*.224:height*.94)*(1-u*u*(2.8-1.8*u))+.034*height*sin(3*Pi*u)
   return [x+dx,seat-dy,D*(.838+.162*smooth(u)),k-7]
 }
 function action(shot,k,wing,beat=0){
   if(!shot?.ctx||!shot.still||shot.at===k&&shot.wing===wing&&shot.beat===beat)return
   shot.at=k;shot.wing=wing;shot.beat=beat
   const {ctx,day,still}=shot
   const part=name=>shot.extras[name]||available(name)||peek?.source.extras[name]
   const [x,y,H]=place(0),[x2,y2,H2]=place(1),[,y3]=place(2)
   const glance=kitten?Math.round(8*pulse(54,62,69,77,k)):0
   const look=beat>=notice?turn[beat-notice]||0:nod&&glance>5?glance+7:0
   const pose=k<55?k:k<forward?54+Math.min(5,glance):0
   const reel=Math.floor(pose/20)
   const cast=shot.actors?.[reel]||understudy?.actors?.[reel]||active.actors?.[reel]
   const pixelScale=portraitRatio?w/(h*portraitRatio):1
   const sprite=(im,i,cols,rows,x,y,height,base)=>{
     const a=im.width/cols,b=im.height/rows,width=height*a/b*pixelScale
     ctx.drawImage(im,i%cols*a,Math.floor(i/cols)*b,a,b,x-width*.5,y-height*base,width,height)
   }
   const shadow=(x,y,rx,ry,ink)=>{
     ctx.save();ctx.translate(x,y);ctx.scale(rx,ry)
     const grad=ctx.createRadialGradient(0,0,.05,0,0,1)
     grad.addColorStop(0,ink);grad.addColorStop(1,'#220b0000')
     ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()
   }
   ctx.clearRect(0,0,w,h)
   // On replay the mole comes back through the same mound.
   const spot=beat>=rise+(hill?2:0)?dig[beat-rise]??mound:hill?mound:null
   if(spot!=null&&part('mole')){
     const L=hillSize(w,h),a=w*hillX,b=h*hillY
     const u=hill?1:smooth((beat-rise+.4)/3.4)
     shadow(a,b,.409*L*u,.066*L*Math.max(.01,u),'#261601cc')
     sprite(part('mole'),spot,5,4,a,b,L*156/222,.85)
   }
   if(day){
     const shade=look&&shot.extras['turn-shadow']
     const mask=shade||still[2],i=shade?look-1:pose,cols=5
     const u=mask.width/cols,v=mask.height/(shade?3:12)
     ctx.save()
     ctx.beginPath();ctx.rect(0,y-H*.15,w,.914*h-y+H*.15);ctx.clip()
     ctx.drawImage(mask,i%cols*u,Math.floor(i/cols)*v,u,v,x-1.03*H,y-.095*H,1.36*H,.34*H)
     ctx.restore()
   }else shadow(x+H*.13,y-H*.014,H*.39,H*.065,'#221301b2')
   shadow(x,y-H*.015,H*.195,H*.023,'#1a0a02d9')
   const pet=kitten&&k>=walkIn()&&k<96&&part('trot')&&visit(k)
   const paws=y3-H*.026
   if(pet){
     const sitDown=pulse(49,54,69,75,k)
     shadow(pet[0],paws-H*.005,pet[1]*(.35-.112*sitDown),pet[1]*.041,'#331402cc')
   }
   const cat=()=>{
     const [a,size,i]=pet
     sprite(part('trot'),i,7,5,a,paws,size*192/248,.896)
     // Let the painted flowers show through whatever walks behind them.
     if(!bed)return
     ctx.save()
     ctx.globalCompositeOperation='destination-out'
     ctx.scale(w/bed[0],h/bed[1])
     ctx.translate(bed[2]+(day?0:bed[6]),bed[3]+(day?0:bed[7]))
     ctx.scale(bed[4],bed[5])
     for(const shape of border)ctx.fill(shape)
     ctx.restore()
   }
   if(look&&part('turn'))sprite(part('turn'),look-1,5,3,x,y,H,.988)
   else if(cast&&k<forward)sprite(cast,pose%20,5,4,x,y,H,.988)
   else sprite(still[0],0,1,1,x,y,H,.988)
   // The kitten stops nearer the footlights than Mo stands.
   if(pet)cat()
   if(wing<4||wing>=36)shadow(x2,y2,H2*.18,H2*.023,'#200900d8')
   if(wing<0)sprite(still[1],0,1,1,x2,y2,H2,.769)
   else{
     const flightPose=arc(wing,x2,y2,H2)
     if(flightPose){
       const [a,b,size,i]=flightPose
       sprite(shot.extras.swoop||robin.im,i,7,5,a,b,size*190/298,.5)
     }
   }
   shot.canvas.dataset.pose=look?59+look:pose
   if(shot.bulbs&&k!==shot.lastGlow){
     shot.lastGlow=k
     const time=k/12
     shot.bulbs.forEach((node,i)=>node.style.opacity=String(.628+smooth((end-k)/18)*(.215*sin(time*4.21-i*.88)+.115*cos(i*7+time*2))))
   }
 }
 function begin(explicit){
   retreat()
   burrow.hidden=true
   parked=quiet()&&!explicit
   kitten=nod=visitor=null
   origin=Infinity;offset=0;lastTick=0;next=0
 }
 function hello(){
   if(!active||curtains?.busy)return
   begin(true)
   load(active)
 }
 function go(){
   if(!active||curtains?.busy)return
   if(quiet()||!curtains){hello();return}
   alight();begin(false)
   curtains.dim(1)
   curtains.replay(elapsed)
   load(active)
 }
 function draw(el,dt){
   if(!settled||!active)return false
   if(flight){
     const state=flight.move(dt)
     mixLight(state.night)
     if(state.done||quiet())finishLight()
   }
   if(el>=next||!el){
     next=el+(curtains?.busy?.009:.023)
     const entrance=curtains?curtains.cue(el):0
     if(!curtains?.busy&&!quiet()&&!active.measured)measure(active)
     if(!parked&&entrance!==Infinity&&!active.missing&&!active.load)load(active)
     if(!parked&&entrance>=0&&entrance!==Infinity&&origin===Infinity&&(active.actors||understudy?.actors))origin=el-offset
     if(entrance>=0){
       const k=parked?end:clamp(Math.floor(12*(el-origin)+.0001),0,end)
       if(!parked)cues(k)
       lastTick=k
       if(k===end)parked=true
       let wing=robin?Math.floor((el-robin.start)*12+.0001):-1
       if(wing>40){alight();wing=-1}
       const beat=exchange(el,k)
       action(previous,k,wing,beat)
       action(active,k,wing,beat)
     }
     enable(!curtains?.busy)
   }
   // No actor timers or animation frames left running on the portrait.
   return !!(flight||curtains?.busy||robin||peek?.ready||!parked&&(active.actors||understudy?.actors))
 }
 return {
   ready,resize,draw,go,light,moment,resume,opened(){return !curtains?.busy},
   arrive(){
     if(dead)return
     hill=false
     finishLight();alight();begin(false)
     if(curtains&&!quiet())curtains.reset(elapsed)
     if(active){active.at=-1;action(active,parked?end:0,-1)}
   },
   reduce(){
     next=0
     if(quiet()){
       parked=true;retreat();finishLight();alight();curtains?.dismiss()
     }else breeze(active)
     if(active)active.at=-1
   },
   destroy(){
     dead=true;retreat();finishLight();alight();curtains?.destroy()
     for(const a of sources.values()){
       for(const im of a.actors||[])im?.close?.()
       for(const im of Object.values(a.extras))im.close?.()
       a.canvas.width=a.canvas.height=1
       a.actors=a.still=null
     }
     sources.clear();understudy=null
   }
 }
}

// Rig the two ornaments that are already stitched into the backdrop.
// Source pixels, in order: hanging point, hem, top stitch, half span,
// cord thickness and a clear width of the same wool further left.
const marks={
 tall:[[734,194,235,54,2.2,146],[650.5,216,296,39,1.4,103]],
 mid: [[906,70,103,49,2.1,133],[907.9,68,109,33,1.6,218]],
 wide:[[1198,90,126,53,1.8,137],[1199.3,89,144,41,1.7,151]]
}
function ornament(shot,key){
 const {picture,day}=shot
 const [pin,lip,eye,r,thread,borrow]=marks[key][day?0:1]
 const w=picture.naturalWidth,h=picture.naturalHeight
 const left=Math.floor(pin-1.64*r),top=Math.floor(lip-.83*r)
 const W=Math.ceil(3.4*r),H=Math.ceil(eye+2.93*r-top)
 const x=pin-left,y=eye-top,edge=lip-top
 const tile=(factor=1)=>{
   const a=document.createElement('canvas')
   a.width=W*factor;a.height=H*factor
   return a
 }
 const pinToScene=(a,name)=>{
   a.className=name
   Object.assign(a.style,{left:100*left/w+'%',top:100*top/h+'%',width:100*W/w+'%',height:100*H/h+'%'})
   return a
 }
 // Read two small swatches once per crop, never during a pull. Match the
 // backing felt row for row so the evening gradient still runs through it.
 const swatch=tile(),sample=swatch.getContext('2d',{willReadFrequently:true})
 const read=dx=>{
   sample.drawImage(picture,left-dx,top,W,H,0,0,W,H)
   return sample.getImageData(0,0,W,H).data
 }
 const full=read(0),blue=read(borrow)
 const puppet=tile(),body=puppet.getContext('2d'),cut=body.createImageData(W,H)
 const clean=pinToScene(tile(),'empty-sky'),sky=clean.getContext('2d'),fill=sky.createImageData(W,H)
 // Follow the actual hem, including the scallop on either side of the
 // hanging point. Interpolate the few columns obscured by the thread.
 const border=new Path2D(),rim=[]
 for(let i=0;i<W;i++){
   let j=edge+13
   while(j>0&&full[4*(j*W+i)]<65)j--
   rim.push(j+1)
 }
 const a=Math.floor(x)-6,b=Math.ceil(x)+6
 for(let i=a+1;i<b;i++)rim[i]=mix(rim[a],rim[b],(i-a)/(b-a))
 border.moveTo(0,H)
 for(let i=0;i<W;i++)border.lineTo(i+.5,rim[i])
 border.lineTo(W,H);border.closePath()
 const centre=x+(day?-.02:.161)*r
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
   const k=(j*W+i)*4,dx=i+.5-x,dy=j+.5-y
   if(j+.5<rim[i])continue
   const d=Math.hypot(i+.5-centre,dy-r)/r
   const disk=smooth((1.56-d)/.48),string=smooth((7-Math.abs(dx))/3.2)*(dy<0?1:0)
   const cover=Math.max(disk,string)
   if(!cover)continue
   // Beside the cord, sample along the scallop to preserve its contact shadow.
   const side=i-10
   const near=4*((j+Math.round(rim[side]-rim[i]))*W+side)
   const across=!string?1:blue[k]>62?0:Math.max(disk,smooth((j-rim[i]-6)/27))
   for(let c=0;c<3;c++)fill.data[k+c]=across===1?blue[k+c]:mix(full[near+c],blue[k+c],across)
   fill.data[k+3]=255*cover
   if(dy<-.5||d>1.13)continue
   // A soft colour key keeps the yarn fringe and removes blue spill.
   const red=full[k],indigo=full[k+2]
   const alpha=day?clamp((red-.58*indigo+56)/169):clamp((red-24)/124)
   if(alpha<=0)continue
   for(let c=0;c<3;c++)cut.data[k+c]=(full[k+c]-(1-alpha)*blue[k+c]*.88)/alpha
   cut.data[k+3]=255*alpha
 }
 body.putImageData(cut,0,0);sky.putImageData(fill,0,0)
 // Project a second, soft silhouette onto the felt a little way behind.
 const shade=tile(),cast=shade.getContext('2d')
 cast.shadowOffsetX=W-3;cast.shadowOffsetY=r*.134
 cast.shadowColor=day?'#091121b8':'#04010ee8';cast.shadowBlur=r*.196
 cast.drawImage(puppet,-W,0)
 const line=pinToScene(tile(2),'sky-line')
 const pen=line.getContext('2d')
 pen.scale(2,2);pen.clip(border)
 const dark=pen.createLinearGradient(0,edge-6,0,edge+.86*r)
 dark.addColorStop(0,'rgba(19,3,10,.57)');dark.addColorStop(1,'rgba(38,4,12,0)')
 // Keep the suspension point behind the trim. The pendant twists freely
 // at its sewn loop, independently of the pendulum angle of the string.
 function pose(raise,swing,turn,joined){
   const anchor=edge-.17*r,reach=y-anchor
   const dy=reach-raise*(reach+2.69*r)
   const u=x+Math.max(0,dy)*sin(swing),v=anchor+dy*cos(swing)
   pen.clearRect(0,0,W,H)
   if(raise>=1)return
   pen.save()
   pen.translate(u,v);pen.rotate(turn);pen.drawImage(shade,-x,-y)
   pen.restore()
   if(dy>0){
     pen.save()
     pen.translate(x,anchor);pen.rotate(-swing)
     const twine=pen.createLinearGradient(0,0,0,dy+3)
     twine.addColorStop(0,day?'#645452':'#523326')
     twine.addColorStop(.68,day?'#e7c79b':'#cea477')
     twine.addColorStop(1,'#ffe5ab')
     pen.fillStyle='#0900057a'
     pen.fillRect(-thread,0,.82*thread,dy+3)
     pen.fillStyle=twine
     pen.fillRect(-thread/2,0,thread,dy+3)
     pen.fillStyle='#fff1bc80'
     for(let j=dy-2;j>0;j-=3.3)pen.fillRect(-.38*thread,j,.63*thread,1.28)
     pen.restore()
   }
   pen.save();pen.translate(u,v);pen.rotate(turn)
   pen.drawImage(puppet,-x,-y)
   pen.restore()
   pen.save()
   pen.globalCompositeOperation='source-atop'
   pen.fillStyle=dark;pen.fillRect(0,0,W,H)
   // A small change in reflected light when the gold stitching tips.
   if(Math.abs(turn)>.014){
     const sheen=pen.createLinearGradient(u-r,v,u+r,v+.54*r)
     const a=clamp(.50+2.3*turn,.12,.88)
     sheen.addColorStop(a-.12,'#fffcca00')
     sheen.addColorStop(a,'#fff7c559')
     sheen.addColorStop(a+.12,'#fffcca00')
     pen.globalAlpha=Math.min(.91,6.15*Math.abs(turn))
     pen.fillStyle=sheen;pen.fillRect(0,0,W,H)
   }
   pen.restore()
   if(joined){
     // At either hold, dissolve the backing and its prop as ONE image.
     // Two partial opacities would flash a patch of sky through the sun.
     pen.save();pen.globalCompositeOperation='destination-over'
     pen.drawImage(clean,0,0)
     pen.restore()
   }
 }
 return {clean,line,pose}
}

// The warm spot at the hem catches the last sunray. The practical
// lamps and embroidered stars pick up the same cue a beat later.
function lightPlot(set,key){
 const [spot,haze,window,stars]={
   tall:[[76,12,31,11],[74,54,103,28],[13,64,38,24],
     [[55.62,18.42],[26.02,17.1],[22.82,34.73],[46.46,44.25],[85.07,34.74]]],
   mid:[[72,5.5,22,13],[68,49,113,31],[35,63,28,28],
     [[67.02,15.58],[63.55,9.67],[15.25,10.14],[10.84,16.92]]],
   wide:[[71.6,9.4,17,18],[74,36,81,34],[46,57,21,35],
     [[65.43,25.90],[57.85,17.13],[24.38,28.02],[17.22,17.66]]]
 }[key]
 const instruments=[]
 function lamp(type,[x,y,w,h]){
   const el=elem('i','sky-lamp '+type,set)
   el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;'+(h?'height:'+h+'%':'')
   instruments.push(el)
   return el
 }
 const sun=lamp('fly-spot',spot)
 const warm=lamp('afterglow',haze)
 const kitchen=lamp('house-light',window)
 const gleams=stars.map(([x,y])=>lamp('starlight',[x,y,key==='tall'?13:key==='mid'?8:5.6]))
 function bell(t,peak,radius){return smooth(1-Math.abs(t-peak)/radius)}
 return {
   cue(p,night){
     sun.style.opacity=bell(p,.242,.209)
     warm.style.opacity=bell(p,.477,.315)
     kitchen.style.opacity=bell(night,.814,.356)
     gleams.forEach((node,i)=>{
       node.style.opacity=bell(p,.645+.063*i,.101)*night
     })
   },
   remove(){for(const lamp of instruments)lamp.remove()}
 }
}

// One reversible rope run. Zero is full day and one is full night.
// The operator can take up slack while the other backdrop is decoding.
// The stops, cord and weight have different periods and damping.
function flyLines(set,key,first){
 let p=first.day?0:1,target=p,night=p,speed=0
 let slack=0,rest=0
 let bob=0,bobV=0,swing=0,swingV=0,tilt=0,tiltV=0
 const lines=[]
 function fit(shot){
   const i=shot.day?0:1
   if(lines[i])return
   const gear=shot.gear??=ornament(shot,key)
   gear.clean.style.opacity=gear.line.style.opacity=0
   shot.picture.after(gear.clean)
   set.append(gear.line)
   lines[i]=gear
 }
 fit(first)
 const bulbs=lightPlot(set,key)
 function aim(day){
   target=day?0:1
   if(!speed&&p!==target&&(p===0||p===1)){
     slack=.111;bobV=2.26
     swingV+=(target?1:-1)*.42
     tiltV+=(target?1:-1)*.81
   }
   rest=0
 }
 function step(dt){
   const sign=target?1:-1
   if(slack>0)slack-=dt
   else if(p!==target){
     // Keep momentum when someone changes their mind partway through.
     speed+=clamp(sign*.933-speed,-dt*11,dt*11)
     const was=p
     p=clamp(p+speed*dt)
     if((was-.5)*sign<=0&&(!lines[target]||sign*(smooth((p-.195)/.61)-night)>.15))
       p=target?Math.min(p,.5):Math.max(p,.5)
     if((was<=.5&&p>.5)||(was>=.5&&p<.5)){
       swingV=sign*2.05
       tiltV=-sign*2.25
     }
     if(p===target){
       // The operator checks the line. The bottom stitch and the weight
       // carry on a little way before the thread takes their weight.
       bobV=4.44*Math.abs(speed)
       swingV+=1.13*speed
       tiltV-=1.42*speed
       speed=0
     }
   }else{speed=0;rest+=dt}
   if(lines[0]&&lines[1])night+=clamp(smooth((p-.195)/.61)-night,-dt*3.45,dt*3.45)
   bobV-=dt*(470*bob+16.2*bobV);bob+=dt*bobV
   swingV-=dt*(83*swing+5.91*swingV);swing+=dt*swingV
   tiltV-=dt*(114*(tilt-speed*.076)+6.68*tiltV+37*swing);tilt+=dt*tiltV
 }
 function move(dt){
   const n=Math.max(1,Math.ceil(dt*180))
   for(let i=0;i<n;i++)step(dt/n)
   bulbs.cue(p,night)
   const fade=smooth(1-rest/.855)
   for(let i=0;i<2;i++){
     const line=lines[i]
     if(!line)continue
     const d=Math.abs(p-i),u=clamp(d/.54)
     const raise=.61*smooth(u)+.39*u-bob*fade/3.55
     const reveal=d>.013?1:rest>0?smooth((.855-rest)/.105):smooth((.111-slack)/.023)
     const joined=reveal<1
     line.clean.style.opacity=joined?0:1
     line.line.style.opacity=d>=.5?0:reveal
     if(d<.5)line.pose(raise,swing*fade,(tilt-.51*swing)*fade,joined)
   }
   return {night,done:rest>=.855}
 }
 function clearLines(){
   bulbs.remove()
   for(const gear of lines)if(gear){gear.clean.remove();gear.line.remove()}
 }
 return {aim,fit,move,clear:clearLines,get night(){return night}}
}

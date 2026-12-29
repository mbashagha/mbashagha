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
const tools=attr(elem('button','scene-control',cover),{type:'button'})
const replayIcon='<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>'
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
 if(!canShow()){stop();return}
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
 tools.dataset.kind=id;tools.hidden=false
 attr(tools,{'aria-label':'Replay the curtain call',title:'Replay the curtain call'})
 tools.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+replayIcon+'</svg>'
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
 const same=now?.element.dataset.garden===id
 const fresh=theatre(base,key,id,same&&now.opened?.())
 pending=Object.assign(fresh,{size:key,element:base,again})
 const replacing=!!now
 if(!replacing){base.style.visibility='hidden';view.append(base)}
 else if(now.size!==key)now.element.style.visibility='hidden'
 fresh.ready.catch(()=>{fresh.failed=true}).then(()=>{
   if(pending!==fresh)return
   // ResizeObserver may run one frame after decode. Never commit a stale crop.
   if(key!==Shelf.frontSize()){build(id);return}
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
   cover.style.removeProperty('--first-show')
   if(replacing&&!low.matches&&!fresh.primed)base.animate?.([{opacity:.5},{opacity:1}],{duration:210,easing:'ease-out'})
   wake()
 })
}
tools.onclick=replay
view.addEventListener('click',()=>{
 if(!pending&&now?.hello){now.hello();wake()}
})
new IntersectionObserver(entries=>{
 watching=entries.at(-1).isIntersecting
 observe()
}).observe(cover)
new ResizeObserver(layout).observe(cover)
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


function theatre(base,key,id,opened){
 const wide=key==='wide',mid=key==='mid'
 const set=attr(elem('div','front-scene',base),{'aria-hidden':'true'})
 const saving=!!navigator.connection?.saveData
 const quiet=()=>low.matches||saving
 const sources=new Map()
 const positions=wide?[[.613,.839,.544],[.879,.466,.156],[.077,.893,.199]]:
   mid?[[.482,.86,.391],[.891,.574,.109],[.086,.905,.137]]:
   [[.329,.873,.34],[.858,.637,.085],[.094,.896,.114]]
 let curtains,active=null,previous=null,understudy=null,w=0,h=0
 let settled=false,dead=false,hand=false,origin=Infinity,changed=0
 let revision=0,next=0
 const visible=()=>!dead&&now?.element===base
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
 elem('div','front-shade',base)
 const rig=import('./curtains.js'+new URL(import.meta.url).search)
 const art=theme=>{
   if(sources.has(theme))return sources.get(theme)
   const day=theme==='5B',prefix=day?'am-':''
   const room=elem('div','playhouse')
   room.dataset.light=theme
   const picture=photo(Shelf.frontArt(theme,key),room)
   const canvas=elem('canvas','cast-motion',room)
   const ctx=canvas.getContext('2d')
   const shot={room,picture,canvas,ctx,day,theme,prefix,at:-1,actors:null}
   const cast=[quiet()?'wave-still':'wave-open','perch-still','peek-still',...(day?['wave-shadow']:[])]
   shot.ready=Promise.all([picture.decode(),rig,...cast.map(f=>fetchPhoto(prefix+f))]).then(([,module,...stills])=>{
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
 function load(shot){
   if(dead||!shot||shot.load||shot.actors)return
   const small=cover.clientHeight*positions[0][2]<=340&&(saving||matchMedia('(pointer:coarse)').matches)
   const reel=small?'wave-small-':'wave-'
   shot.load=sheetPhoto(shot.prefix+reel+'0').then(first=>{
     if(dead){first.close?.();return}
     const sheet=shot.actors=[first]
     shot.at=-1;next=0;wake()
     ;[reel+'1',reel+'2','perch-0','peek-0'].forEach((file,i)=>{
       sheetPhoto(shot.prefix+file).then(im=>{
         if(dead){im.close?.();return}
         sheet[i+1]=im;shot.at=-1;next=0;wake()
       }).catch(()=>{})
     })
   }).catch(()=>{shot.load=null;shot.missing=true})
 }
 const opening=art(id)
 const ready=Promise.all([opening.ready,rig.then(module=>module.hang(cloth,key,id==='5B',opened,()=>dead,wake,first,quiet(),opening.picture)).catch(()=>null)])
   .then(([,controls])=>{
     if(dead){controls?.destroy();return}
     curtains=controls
     if(!curtains)cloth.remove()
     active=opening
     set.prepend(active.room)
     settled=true
     // Give the opening the entire connection first. The first twenty
     // wave exposures then download while the cloth is already moving.
     if(!quiet())Promise.resolve(curtains?.roll).then(()=>{if(!dead&&!active?.missing)load(active)})
   }).catch(error=>{
     // An illustration or optional sheet can fail independently. Leave
     // a usable picture behind the page, and let Replay retry the shot.
     cloth.remove()
     if(!dead&&opening.picture.naturalWidth)set.prepend(opening.room)
     else if(poster?.naturalWidth)set.append(poster)
     throw error
   }).finally(()=>{if(settled||opening.picture.naturalWidth)poster?.remove()})
 // Every change uses the same clock and the same positions of the actors.
 // The new plate dissolves over the old one. A second tap can reverse
 // the change without closing the curtains or losing a frame of the wave.
 async function light(theme){
   const ticket=++revision
   const to=art(theme)
   if(active===to){period.removeAttribute('aria-busy');wake();return}
   period.setAttribute('aria-busy','true')
   try{
     await to.ready
     if(dead||ticket!==revision)return
     if(!quiet())load(to)
     size(to)
     if(previous&&to!==previous)previous.room.remove()
     const old=active
     understudy=old.actors||understudy
     const oldMix=previous===to?1-Number(active.room.style.opacity||1):0
     previous=old
     active=to
     old.room.style.opacity=1
     const blend=!quiet()
     to.room.style.opacity=blend?oldMix:1
     set.insertBefore(to.room,cloth.isConnected?cloth:null)
     active.at=previous.at=-1
     base.dataset.garden=theme
     changed=performance.now()-514*oldMix
     curtains?.light(to.day,to.picture)
     if(visible())view.dataset.ready=theme
     if(!blend){previous.room.remove();previous=null}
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
   for(const a of sources.values())if(a.room.isConnected||a===active)size(a)
   curtains?.resize(w,h)
   next=0
 }
 function place(n){const [x,y,H]=positions[n];return [x*w,y*h,H*h]}
 function action(shot,t){
   if(!shot?.ctx||!shot.still)return
   const ctx=shot.ctx
   const day=shot.day
   const still=shot.still
   let motion=shot.actors||previous?.actors||active?.actors||understudy
   const move=!!motion&&(!quiet()||hand)
   const tick=move?Math.floor(12*t+.0001):-3
   if(tick===shot.at)return
   shot.at=tick
   const [x,y,H]=place(0),[x2,y2,H2]=place(1),[x3,y3,H3]=place(2)
   const idle=t>=8
   const beat=idle?(t-8)%14:t
   const kitten=idle?beat-3.18:t
   const curious=pulse(4.62,5.1,6.135,6.635,kitten)
   const glance=54+Math.round(5*curious)
   const blink=idle&&((beat>1.48&&beat<1.612)||(beat>10.07&&beat<10.226))
   let frame=move?(tick<55?tick:curious>0?glance:blink?4:Math.round(1.3+1.22*sin(beat*2.58))):quiet()?13:0
   if(move&&!motion[Math.floor(frame/20)]){
     if(understudy?.[Math.floor(frame/20)])motion=understudy
     else frame=frame<40?19:0
   }
   const star=move?Math.min(54,Math.floor(12*(idle?beat%7:t))):0
   const peek=move?pulse(3.41,4.37,6.321,6.993,kitten):quiet()?1:0
   const sprite=(im,i,cols,rows,x,y,height,base)=>{
     const a=im.width/cols,b=im.height/rows,width=height*a/b
     ctx.drawImage(im,i%cols*a,Math.floor(i/cols)*b,a,b,x-width*.5,y-height*base,width,height)
   }
   const shadow=(x,y,rx,ry,ink)=>{
     ctx.save();ctx.translate(x,y);ctx.scale(rx,ry)
     const grad=ctx.createRadialGradient(0,0,.05,0,0,1)
     grad.addColorStop(0,ink);grad.addColorStop(1,'#220b0000')
     ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()
   }
   ctx.clearRect(0,0,w,h)
   if(day){
     const mask=still[3],u=mask.width/5,v=mask.height/12
     ctx.save()
     ctx.beginPath();ctx.rect(0,y-H*.15,w,.914*h-y+H*.15);ctx.clip()
     ctx.drawImage(mask,frame%5*u,Math.floor(frame/5)*v,u,v,x-1.03*H,y-.095*H,1.36*H,.34*H)
     ctx.restore()
   }else shadow(x+H*.13,y-H*.014,H*.39,H*.065,'#221301b2')
   shadow(x,y-H*.015,H*.195,H*.023,'#1a0a02d9')
   shadow(x2,y2,H2*.18,H2*.023,'#200900d8')
   // The moving cloth itself occludes the cat.
   if(peek>.001){
     const a=x3+H3*(-.62+.877*peek)
     shadow(a+.087*H3,y3,H3*.42,H3*.05,'#331402cc')
     const i=Math.round(14.5-14.5*cos(Pi*clamp((kitten-3.51)/1.765,0,2)))
     if(move&&motion[4])sprite(motion[4],i,6,5,a,y3,H3,.894)
     else sprite(still[2],0,1,1,a,y3,H3,.894)
   }
   if(move){
     sprite(motion[Math.floor(frame/20)],frame%20,5,4,x,y,H,.988)
     if(motion[3])sprite(motion[3],star,8,7,x2,y2,H2,.769)
     else sprite(still[1],0,1,1,x2,y2,H2,.769)
   }else{
     sprite(still[0],0,1,1,x,y,H,.988)
     sprite(still[1],0,1,1,x2,y2,H2,.769)
   }
   shot.canvas.dataset.pose=frame
   shot.bulbs?.forEach((node,i)=>node.style.opacity=String(.628+.215*sin(t*4.21-i*.88)+.115*cos(i*7+t*2)))
 }

 function hello(){
   if(!active||curtains?.busy)return
   origin=active.actors?elapsed:Infinity;next=0;hand=true
   load(active)
 }
 function go(){
   if(!active)return
   if(quiet()||!curtains){hello();return}
   curtains.replay(elapsed)
   next=0
   if(!active.actors)load(active)
 }
 function draw(el){
   if(!settled||!active)return false
   let time=0
   if(previous){
     const a=quiet()?1:clamp((performance.now()-changed)/514)
     active.room.style.opacity=smooth(a)
     if(a===1){
       previous.room.remove()
       previous.canvas.width=previous.canvas.height=1
       previous=null
     }
   }
   if(el>=next||!el){
     next=el+(curtains?.busy?.009:.023)
     const entrance=curtains?curtains.cue(el):0
     if(entrance===Infinity)origin=Infinity
     if(!quiet()&&entrance!==Infinity&&!active.missing&&!active.load)load(active)
     if(entrance>=0&&entrance!==Infinity&&origin===Infinity&&(active.actors||previous?.actors||understudy))origin=el
     if(entrance>=0){
       time=Math.max(0,el-origin)
       action(previous,time)
       action(active,time)
       if(quiet()&&hand&&time>=7.42){hand=false;action(active,0)}
     }
   }
   return !!(previous||curtains?.busy||(active.actors||understudy)&&(!quiet()||hand))
 }
 return {
   ready,resize,draw,go,hello,light,opened(){return !curtains?.busy},
   arrive(){
     if(dead)return
     hand=false;next=0;origin=Infinity
     if(curtains&&!quiet())curtains.reset(elapsed)
     if(active){active.at=-1;action(active,0)}
   },
   reduce(){
     next=0;hand=false
     if(quiet())curtains?.dismiss()
     else load(active)
     if(active)active.at=-1
   },
   destroy(){
     dead=true;curtains?.destroy()
     for(const a of sources.values()){
       for(const im of a.actors||[])im?.close?.()
       a.canvas.width=a.canvas.height=1
       a.actors=a.still=null
     }
     sources.clear();understudy=null
   }
 }
}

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
 // A change of crop is not a new curtain call, even if the other
 // backdrop is still downloading when the phone turns.
 const held=id[0]==='5'&&now?.light&&now.opened()
 const same=held||now?.element.dataset.garden===id
 const fresh=theatre(base,key,id,same&&now.opened?.())
 pending=Object.assign(fresh,{size:key,element:base,again})
 const replacing=!!now
 if(!replacing){base.style.visibility='hidden';view.append(base)}
 else if(now.size!==key&&!held)now.element.style.visibility='hidden'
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
   period.removeAttribute('aria-busy')
   cover.style.removeProperty('--first-show')
   if(replacing&&!held&&!low.matches&&!fresh.primed)base.animate?.([{opacity:.5},{opacity:1}],{duration:210,easing:'ease-out'})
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
 let settled=false,dead=false,hand=false,origin=Infinity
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
   const shot={room,shade,picture,canvas,ctx,day,theme,prefix,at:-1,actors:null}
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
   // During a light change one complete reel is already playing.
   // Decode the second off-thread, then swap reels between poses without
   // breaking the wave into a mixture of stills and moving pieces.
   if(active!==shot&&active?.actors){
     const names=[reel+'0',reel+'1',reel+'2','perch-0','peek-0'].map(s=>shot.prefix+s)
     shot.load=rig.then(module=>module.unroll(names,true)).then(sheet=>{
       if(dead){sheet.forEach(im=>im.close?.());return}
       shot.actors=sheet;shot.at=-1;next=0;wake()
     }).catch(()=>{shot.load=null;shot.missing=true})
     return
   }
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
     base.append(active.shade)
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
 function finishLight(){
   flight?.clear();flight=null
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
   const amount=active.day?1-night:night
   active.room.style.opacity=active.shade.style.opacity=amount
   previous.shade.style.opacity=1-amount
   curtains?.dim(amount)
   if(amount===1)releaseOld()
 }
 async function light(theme){
   const ticket=++revision
   const to=art(theme)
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
     if(!quiet())load(to)
     size(to)
     if(flight){
       try{flight.fit(to)}catch{finishLight()}
     }
     previous=active
     understudy=previous.actors||understudy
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
   for(const a of sources.values())if(a.room.isConnected||a===active)size(a)
   curtains?.resize(w,h)
   next=0
 }
 function place(n){const [x,y,H]=positions[n];return [x*w,y*h,H*h]}
 // Play each kitten pose forward once, on the same twelve-beat clock as Mo.
 // Arrive, wait for eye contact, blink once, then turn back into the wing.
 const kittenPoses=[
   0,0,1,1,2,3,4,5,5,6,7,7,8,
   8,8,8,8,9,10,11,12,13,14,15,16,
   17,18,19,20,20,21,21,22,22,23,24,25,
   26,27,28,29,29,29
 ]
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
   const kittenTick=idle?(tick-96)%168-38:tick
   const catTime=kittenTick/12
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
   // One small lean towards the slippers before backing out.
   const peek=move?pulse(3.41,4.37,6.321,6.94,catTime)
     +.039*pulse(6.072,6.25,6.32,6.48,catTime):quiet()?1:0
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
     const i=kittenPoses[clamp(kittenTick-41,0,kittenPoses.length-1)]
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
   curtains.dim(1)
   curtains.replay(elapsed)
   next=0
   if(!active.actors)load(active)
 }
 function draw(el,dt){
   if(!settled||!active)return false
   let time=0
   if(flight){
     const state=flight.move(dt)
     mixLight(state.night)
     if(state.done||quiet())finishLight()
   }
   if(el>=next||!el){
     next=el+(curtains?.busy?.009:.023)
     const entrance=curtains?curtains.cue(el):0
     if(!curtains?.busy&&!quiet()&&!active.measured)measure(active)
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
   return !!(flight||curtains?.busy||(active.actors||understudy)&&(!quiet()||hand))
 }
 return {
   ready,resize,draw,go,hello,light,opened(){return !curtains?.busy},
   arrive(){
     if(dead)return
     finishLight()
     hand=false;next=0;origin=Infinity
     if(curtains&&!quiet())curtains.reset(elapsed)
     if(active){active.at=-1;action(active,0)}
   },
   reduce(){
     next=0;hand=false
     if(quiet()){finishLight();curtains?.dismiss()}
     else load(active)
     if(active)active.at=-1
   },
   destroy(){
     dead=true;finishLight();curtains?.destroy()
     for(const a of sources.values()){
       for(const im of a.actors||[])im?.close?.()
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

// The only fixed textile is the scalloped pelmet across the top.
// One pair of panels, in two holds and 36 moving exposures. The closing
// pass runs the very same cloth and fastenings backwards.
const file=name=>new URL(name,import.meta.url).href
const photo=async name=>{
 const image=new Image()
 image.decoding='async';image.src=file(name+'.webp')
 await image.decode()
 return image
}

// HTMLImageElement.decode() can still defer work until the first
// cropped draw. Resolve each large sheet before the exposure that uses it.
export async function prepare(name){
 if(typeof createImageBitmap==='function'){
   try{
     const response=await fetch(file(name+'.webp'),{cache:'force-cache'})
     if(response.ok)return await createImageBitmap(await response.blob())
   }catch{}
 }
 return photo(name)
}

// Footlights are on the apron in front of the curtain.
export function lights(key,day){
 if(key==='wide')return [[.083,.917],[.213,.934],[.352,.938],[.503,.94],[.649,.938],[.784,.933],[.918,.916]]
 if(key==='mid')return [[.091,.933],[.226,.94],[.366,.943],[.502,.943],[.641,.943],[.774,.94],[.906,.933]]
 return [[.099,.935],[day?.287:.277,.94],[.498,.942],[day?.706:.725,.94],[.895,.935]]
}

// The poster includes the pelmet, daisy and row of lamps. Only pull
// the plain cloth between them when the larger exposures are late.
// The runners at the top take the weight just ahead of the hem.
function slide(ctx,w,h,key,poster,u,opening=false){
 const y=key==='mid'?.092:.149,base=key==='wide'?.89:.912
 const top=ease(u),hem=ease(u+(opening?1:-1)*.34*u*(1-u))
 const pw=poster.naturalWidth,ph=poster.naturalHeight
 const seam=pw*(key==='wide'?.504:.5)
 for(let i=0;i<2;i++){
   const dir=i?1:-1,x=i?seam:0,a=i?pw-seam:seam
   ctx.save()
   ctx.transform(1,0,dir*(top-hem)*.5*w/h,1,dir*(1-top)*.5*w,0)
   ctx.drawImage(poster,x,y*ph,a,(base-y)*ph,w*x/pw,0,a*w/pw,h*.96)
   ctx.restore()
 }
}

export function expose(ctx,w,h,key,day,cut,images,n,plate,parting=0,backup=null){
 const {shape:edge,turn}=cut[day?'day':'night']
 const [mw,mh]=cut.tile
 const mask=new Path2D()
 for(let i=0;i<edge.length;i+=2)mask.lineTo(edge[i]*w/4000,edge[i+1]*h/4000)
 mask.closePath()
 // Dress the two upper corners from the same scallops that hang
 // across the middle. This part of the set doesn't travel with the cloth.
 if(turn&&plate){
   const border=new Path2D()
   border.rect(0,0,w,h)
   border.addPath(mask)
   for(let i=0;i<2;i++){
     ctx.save()
     const a=turn[i]*w
     ctx.clip(border,'evenodd')
     ctx.beginPath()
     ctx.rect(i?a:0,0,i?w-a:a,.158*h)
     ctx.clip()
     ctx.translate(2*a,0);ctx.scale(-1,1)
     ctx.drawImage(plate,0,0,w,h)
     ctx.restore()
   }
 }
 const [dx,dy]=key==='wide'?[.0119,.0214]:key==='mid'?[.0167,.0168]:[.0236,.0114]
 for(const [x,y] of lights(key,day)){
   mask.moveTo((x+dx)*w,y*h)
   mask.ellipse(x*w,y*h,dx*w,dy*h,0,0,Math.PI*2)
   mask.closePath()
 }
 const top=key==='mid'?.061:key==='wide'?.088:.113
 const shade=ctx.createLinearGradient(0,top*h,0,cut.foot*h)
 shade.addColorStop(0,day?'#23000bb5':'#21000fc8')
 shade.addColorStop(.083,day?'#21000525':'#26000b55')
 shade.addColorStop(.59,day?'#4e0a0100':'#18031438')
 shade.addColorStop(.93,day?'#42080106':'#2c000610')
 shade.addColorStop(1,day?'#3800011c':'#ff811622')
 ctx.save()
 ctx.clip(mask,'evenodd')
 const H=cut.foot*h*1.06
 if(backup)slide(ctx,w,h,key,backup,1-cut.ticks[n-1]/cut.end,true)
 else if(!n||n>cut.ticks.length)ctx.drawImage(images,0,0,w,H)
 else for(let side=0;side<2;side++){
   const [u,v,size,part]=cut.box[side][n-1]
   const span=w*.53*size/mw
   const offset=w*parting
   ctx.drawImage(images[part],u,v,size,mh,side?w-span+offset:-offset,0,span,H)
 }
 ctx.globalCompositeOperation='source-atop'
 ctx.fillStyle=shade
 ctx.fillRect(0,0,w,h)
 ctx.restore()
}

export async function hang(layer,key,day,opened,discarded,wake,first,still,plate){
 const [cut,wings,firstPoster]=await Promise.all([
    header(key),
    prepare('wings-'+key),first
 ])
 let poster=firstPoster
 if(discarded()){wings.close?.();return null}
 let ctx=layer.getContext('2d')
 if(!ctx){wings.close?.();return null}
 const end=cut.ticks.length+1
 let w=0,h=0,drawn=-1,index=opened||still||!poster?end:0
 let roll,moving,borrowed,absent=false,requested=false,dead=false,simple=false
 let track=index===end?'open':'closed'
 let pauseUntil=.34,started=0,entry=index===end?0:Infinity
 const shot=tick=>{
   const at=cut.ticks.findIndex(x=>x>tick)
   return tick>=cut.end?end:at<0?end-1:Math.max(1,at)
 }
 const announce=()=>{
   layer.dataset.curtain=track
   layer.dataset.exposure=index
 }
 function paint(n){
   index=n
   if(!w||!h||drawn===n)return
   dropSpare()
   if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}
   ctx.clearRect(0,0,w,h)
   ctx.imageSmoothingQuality=n===0||n===end?'high':'low'
   if(n===0)ctx.drawImage(poster,0,0,w,h)
   else expose(ctx,w,h,key,day,cut,n===end?wings:moving,n,plate,0,simple&&n!==end?poster:null)
   drawn=n;announce()
 }
 function resize(width,height){
   if(w===width&&h===height)return
   w=width;h=height;drawn=-1
   paint(index)
 }
 function request(){
   if(requested||dead||!poster)return
   requested=true
   borrowed=sheets(key)
   roll=borrowed.ready.then(images=>{
     if(dead)return
     moving=images;wake()
   }).catch(()=>{absent=true;wake()})
 }
 function cue(el){
   if(track==='open'){paint(end);return entry}
   if(track==='closing'){
     const p=(el-started)/1.056
     if(p<1){paint(shot((1-p)*cut.end));return -1}
     track='closed';pauseUntil=el+.232
     paint(0)
   }
   if(track==='closed'){
     paint(0)
     if(el<pauseUntil)return Infinity
     // Do not hold the closed stage on a slow or broken download.
     // Stick with a single performance even if the sheets arrive mid-shot.
     if(!moving&&!absent&&el<pauseUntil+.79)return Infinity
     simple=!moving
     track='opening'
     paint(1)
     started=-1
     return Infinity
   }
   if(started<0)started=el
   const tick=(el-started)*24
   // Mo spots the audience as the tassels are settling.
   if(tick>=34&&entry===Infinity)entry=el
   const n=shot(tick)
   if(n===end)track='open'
   paint(n)
   return entry
 }
 function reset(el){
   if(!poster)return
   request()
   track='closed';entry=Infinity;pauseUntil=el+.34;drawn=-1
   paint(0)
 }
 function replay(el){
   if(!poster)return
   if(track==='closed'){pauseUntil=Math.min(pauseUntil,el+.06);return}
   if(track!=='open')return
   if(!moving){reset(el);return}
   simple=false
   track='closing';started=el;entry=Infinity;announce()
 }
 function dismiss(){
   track='open';entry=0;paint(end);announce()
 }
 // Leave the open wings on their own canvas. A second look at the same
 // two light states can reuse both, with no copy of the full screen.
 let spare=null
 function dim(amount){
   if(!spare?.parentNode)return
   if(amount<1)spare.style.opacity=1-amount
   else spare.remove()
 }
 function dropSpare(){
   if(!spare)return
   spare.remove()
   spare.width=spare.height=1
   spare=null
 }
 function light(daylight,picture,blend){
   day=daylight;plate=picture
   if(blend&&index===end&&!busyMotion()){
     if(!spare){
       spare=layer.cloneNode(false)
       const other=spare.getContext('2d')
       other.imageSmoothingQuality='high'
       expose(other,w,h,key,day,cut,wings,end,plate)
     }
     const old=layer
     old.before(spare)
     layer=spare;spare=old
     ctx=layer.getContext('2d')
     layer.classList.remove('previous-light')
     layer.style.opacity=''
     announce()
     spare.removeAttribute('data-curtain')
     spare.removeAttribute('data-exposure')
     spare.classList.add('previous-light')
     spare.style.opacity=1
   }else{
     drawn=-1;paint(index)
   }
   if(!still)photo('rise-'+(day?'5B':'5A')+'-'+key).then(pic=>{
     if(!dead&&daylight===day){poster=pic;if(index===0){drawn=-1;paint(0)}}
   }).catch(()=>{})
 }
 function busyMotion(){return track!=='open'}
 if(!still&&!opened)request()
 return {cue,resize,replay,reset,dismiss,request,light,dim,
   get busy(){return track!=='open'},
   get roll(){return roll},
   get clothReady(){return !!moving||absent||track==='open'},
   destroy(){
     dead=true;dropSpare()
     wings.close?.()
     borrowed?.release()
     moving=roll=borrowed=null
     layer.width=layer.height=1
   }}
}

// The game frame and the portfolio draw from the same pair of sheets.
// Keep them through the change of scene, including a quick "Mow again".
const cutters=new Map(),rack=new Map()
function header(key){
 if(!cutters.has(key))cutters.set(key,fetch(file('header-'+key+'.json'))
   .then(r=>{if(!r.ok)throw Error('Missing pelmet');return r.json()})
   .catch(e=>{cutters.delete(key);throw e}))
 return cutters.get(key)
}
// On WebKit, making a bitmap from a full WebP sheet can occupy the
// caller for several frames. Decode both in a temporary module worker
// while the 3D mower is running. Transfer the images, never the pixels.
if(typeof document==='undefined'){
 self.onmessage=async ({data})=>{
   try{
     const images=await Promise.all(data.map(blob=>createImageBitmap(blob)))
     self.postMessage(images,images)
   }catch{self.postMessage(null)}
 }
}
export async function unroll(names,playing){
 if(playing&&typeof Worker==='function'&&typeof createImageBitmap==='function'){
   let reader,limit
   try{
     const data=await Promise.all(names.map(async name=>{
       const response=await fetch(file(name+'.webp'),{cache:'force-cache'})
       if(!response.ok)throw Error('Missing stage sheet')
       return response.blob()
     }))
     reader=new Worker(import.meta.url,{type:'module'})
     const images=await new Promise((resolve,reject)=>{
       reader.onmessage=e=>resolve(e.data)
       reader.onerror=e=>{e.preventDefault();reject()}
       reader.onmessageerror=()=>reject()
       limit=setTimeout(reject,1400)
       reader.postMessage(data)
     })
     if(images?.length===names.length&&images.every(im=>im.width&&im.height))return images
   }catch{}finally{clearTimeout(limit);reader?.terminate()}
 }
 return Promise.all(names.map(prepare))
}
function sheets(key,playing=false){
 let pair=rack.get(key)
 if(!pair){
   const ready=unroll([0,1].map(i=>'gather-'+key+'-'+i),playing)
   pair={ready,users:0,release(){
     if(--pair.users)return
     pair.timer=setTimeout(()=>{
       if(pair.users||rack.get(key)!==pair)return
       rack.delete(key)
       ready.then(frames=>frames.forEach(im=>im.close?.()),()=>{})
     },1100)
   }}
   rack.set(key,pair)
 }
 clearTimeout(pair.timer);pair.users++
 return pair
}

let current,preloaded=false
const dressed=new Set()
function dress(id,key,closing){
 const front=Shelf.frontPage
 if(!preloaded){
   const link=document.createElement('link')
   link.rel='modulepreload';link.href=front
   document.head.append(link)
   preloaded=true
 }
 if(dressed.has(id+key)||document.querySelector('#felt-view .front-rig'))return
 dressed.add(id+key)
 const prefix=id==='5B'?'am-':''
 const art=[Shelf.frontArt(id,key),'wings-'+key,prefix+'wave-open',prefix+'perch-still',prefix+'peek-still']
 if(prefix)art.push('am-wave-shadow')
 // During play leave these compressed. A visitor who tapped Skip
 // already has a request in flight for both panels.
 if(!closing)art.push('gather-'+key+'-0','gather-'+key+'-1')
 for(const asset of art){
   const sheet=new Image()
   sheet.fetchPriority='low';sheet.src=file(asset+'.webp')
 }
}

export function warm(id,key){
 const cover=document.getElementById('cover')
 function back(prop){
   if(prop===current&&prop.poster&&document.documentElement.dataset.at==='play')
     cover?.style.setProperty('--first-show','url("'+prop.poster.src+'")')
 }
 if(current?.id===id&&current.key===key){back(current);return current}
 const first=new Image()
 first.decoding='async'
 first.fetchPriority='low'
 first.src=Shelf.rise(id,key)
 const prop=current={id,key,lower:()=>lower(prop),dress:()=>dress(id,key,false)}
 first.decode().then(()=>{prop.poster=first;back(prop)}).catch(()=>{if(prop===current)current=null})
 header(key).then(cut=>{prop.cut=cut}).catch(()=>{if(prop===current)current=null})
 return prop
}

const sat=t=>Math.min(1,Math.max(0,t))
const ease=t=>(t=sat(t),t*t*(3-2*t))
// A short, damped settle as the gold hem takes the last of the weight.
function fall(t){
 if(t<=0)return 0
 if(t<1)return 1.041*t*t*(2.45-1.45*t)
 const x=(t-1)*10
 return 1+Math.exp(-x)*(.041*Math.cos(1.6*x)+.063*Math.sin(1.6*x))
}
function lower(prop){
 const {key,id}=prop,day=id==='5B'
 const pair=sheets(key,true)
 let motion,dead=false,locked=false
 // On a mobile connection give the two moving sheets a head start.
 // Start the set during the sweep even if one sheet is stalled.
 const bringIn=()=>{if(!dead)dress(id,key,true)}
 const preload=setTimeout(bringIn,1040)
 pair.ready.then(frames=>{if(!locked&&!dead)motion=frames}).catch(()=>{}).then(()=>{
   clearTimeout(preload)
   bringIn()
 })
 const root=document.createElement('div')
 root.className='garden-curtains'
 root.setAttribute('aria-hidden','true')
 root.dataset.garden=id
 const canvas=cls=>{
   const c=document.createElement('canvas')
   c.className=cls;root.append(c);return c
 }
 const panels=canvas('cloth'),top=canvas('pelmet'),foot=canvas('apron')
 const ctx=panels.getContext('2d')
 let w=0,h=0,last=-1,dy=0,apron=0
 function mount(cut,poster){
   const ratio=Math.min(devicePixelRatio||1,2.5,2290/Math.max(innerWidth,innerHeight))
   panels.width=w=Math.round(innerWidth*ratio)
   panels.height=h=Math.round(innerHeight*ratio)
   const shape=cut[day?'day':'night'].shape
   const edge=new Path2D()
   edge.moveTo(0,0)
   for(let j=2;j<shape.length-2;j+=2)edge.lineTo(w*shape[j]/4000,h*shape[j+1]/4000)
   edge.lineTo(w,0);edge.closePath()
   function trim(piece,path,offset,height){
     piece.width=w;piece.height=height
     piece.style.height=100*height/h+'%'
     const c=piece.getContext('2d')
     c.imageSmoothingQuality='high'
     c.translate(0,-offset);c.clip(path)
     c.drawImage(poster,0,0,w,h)
   }
   dy=Math.ceil(.163*h)
   trim(top,edge,0,dy)
   apron=Math.floor(h*(cut.foot-.047))
   const rail=new Path2D()
   rail.moveTo(0,h)
   for(let i=0;i<=80;i++){
     const x=i/80
     rail.lineTo(w*x,h*(cut.foot+.012-.014*(2*x-1)**2))
   }
   rail.lineTo(w,h);rail.closePath()
   const [rx,ry]=key==='wide'?[.012,.022]:key==='mid'?[.017,.017]:[.024,.012]
   for(const [x,y] of lights(key,day)){
     rail.moveTo(w*(x+rx),h*y)
     rail.ellipse(x*w,y*h,rx*w,ry*h,0,0,Math.PI*2);rail.closePath()
   }
   trim(foot,rail,apron,h-apron)
   root.dataset.motion='entry'
   document.body.append(root)
 }
 function draw(t){
   const {poster,cut}=prop
   if(dead||!poster||!cut||!ctx)return false
   if(!w)mount(cut,poster)
   const drop=fall(t/.327),rise=fall((t-.132)/.283)
   top.style.transform='translate3d(0,'+(drop-1)*115+'%,0)'
   foot.style.transform='translate3d(0,'+(1-rise)*122+'%,0)'
   root.style.backgroundColor='rgba(30,4,11,'+(.246*ease((t-.23)/.76))+')'
   if(t<.243)return true
   if(!locked){
     locked=true
     root.dataset.motion=motion?'pull':'slide'
   }
   const u=sat((t-.243)/.913)
   const tick=(1-u)*31.2
   const shot=Math.max(1,cut.ticks.findIndex(n=>n>tick))
   const offset=.256*(1-ease(u/.282))
   const closed=u>=1
   if(closed&&last===0)return true
   if(!closed&&motion&&shot===last&&!offset)return true
   ctx.clearRect(0,0,w,h)
   ctx.imageSmoothingQuality=closed?'high':'low'
   if(closed){
     ctx.drawImage(poster,0,0,w,h)
     top.hidden=foot.hidden=true
     root.dataset.motion='closed'
   }else if(motion){
     expose(ctx,w,h,key,day,cut,motion,shot,null,offset)
   }else{
     slide(ctx,w,h,key,poster,u)
   }
   last=closed?0:shot
   root.dataset.exposure=last
   return true
 }
 return {draw,remove(){
   if(dead)return
   if(root.isConnected){
     const page=document.documentElement
     page.setAttribute('data-curtain-call','')
     setTimeout(()=>page.removeAttribute('data-curtain-call'),850)
   }
   dead=true;clearTimeout(preload);root.remove()
   for(const c of [panels,top,foot])c.width=c.height=1
   pair.release()
 }}
}

import {player} from './turn.js?v=cf0b9c5dc9'
const root=document.documentElement, find=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
const work=find('#work'),book=find('.sk-entries'),rows=all('.sk-group'),template=find('#sk-panel .turn')
const years=rows.map(r=>r.id.slice(1)),labels=rows.map(r=>r.querySelector('h2').textContent)
const create=(tag,cls,html='')=>{const node=document.createElement(tag);node.className=cls;node.innerHTML=html;return node}
let index=Math.max(0,years.indexOf(location.hash.match(/\d{4}/)?.[0])),tick=0
const strip=create('nav','dates')
strip.setAttribute('aria-label','Jump to year')
book.before(strip)
book.className='book'
book.replaceChildren()
const viewers=[],manual=new Set(),motion=matchMedia('(prefers-reduced-motion: reduce)')
const artwork=rows.map((r,i)=>{
 const button=template.cloneNode(true),image=button.querySelector('img'),old=r.querySelector('.sk-model')
 image.removeAttribute('data-curio-preview');image.removeAttribute('data-print-src')
 button.setAttribute('aria-label',old.getAttribute('aria-label').replace('Explore','Year').replace(' and rotate',', rotate')+'. Drag or use arrow keys.')
 if(old.hasAttribute('aria-description'))button.setAttribute('aria-description',old.getAttribute('aria-description'))
 const copy=create('div','facts'),article=r.querySelector('a')
 copy.append(r.querySelector('h2'),r.querySelector('ul'))
 if(article){article.hidden=false;copy.append(article)}
 r.className='story'
 r.replaceChildren(copy)
 book.append(r)
 const tab=create('button','date','<img alt="" draggable="false" src="/orchard/'+Shelf.current.objects+'/'+years[i]+'-s.webp"><span>'+labels[i]+'</span>')
 tab.onclick=()=>go(i,true)
 strip.append(tab)
 r.prepend(button)
 viewers.push(player(button,years[i]))
 for(const name of ['click','keydown','pointermove'])button.addEventListener(name,e=>{
   if(name==='keydown'&&!['ArrowLeft','ArrowRight','Home'].includes(e.key))return
   if(name!=='pointermove'||button.hasAttribute('data-drag')){manual.add(i);poses.delete(i)}
 })
 button.addEventListener('pointercancel',()=>{
   if(!manual.has(i)){frames.delete(i);schedule()}
 })
 return button
})
const tabs=[...strip.children]
// A thin plane needs more room than a solid globe. The two sets have
// different silhouettes. Rows give date scale, x %, y %, chapter scale,
// and the resting height above the ground line per unit of artwork.
const sizes=Shelf.retro ? {
 now: [.90,  1, 2, .95, .64],
 2026:[1,    2,-2,1.07, .72],
 2025:[1,    1, 3, .94, .64],
 2024:[1,    1,-1,1.05, .75],
 2023:[1.02,-1, 0, .86, .60],
 2022:[.97, -1, 2, .92, .56],
 2021:[.97, -2, 0, .93, .66],
 2020:[.99, -3, 0, .95, .59],
 2019:[.93, -1,-1, .98, .71],
 2018:[1.01,-1, 1,1.04, .73],
 2017:[.96,  0, 0,1, .69],
 2015:[1.17, 1,-4,1.05, .56],
 2012:[.93,  0, 1,1, .68]
} : {
 now: [.93,  0, 2, .95, .66],
 2026:[1.05, 4,-1,1.11, .73],
 2025:[1.11,-1, 3, .99, .63],
 2024:[1.01, 0,-1,1.09, .76],
 2023:[.99,  0, 0, .88, .63],
 2022:[.96, -1, 2, .90, .55],
 2021:[1,   -2, 0, .94, .66],
 2020:[.96, -2, 0,1, .61],
 2019:[.95,  0,-2,1.02, .73],
 2018:[1.06,-3, 2,1.10, .76],
 2017:[.99,  0, 0,1.06, .75],
 2015:[1.17, 1,-5,1.11, .57],
 2012:[.96, -1, 1,1.04, .69]
}
const mounts=artwork.map((button,i)=>{
 const [scale,x,y,factor,rise]=sizes[years[i]]||[1,0,0,1,.68]
 tabs[i].querySelector('img').style.transform='translate('+x+'%,'+y+'%) scale('+scale+')'
 return {mount:button.querySelector('.mount'),factor,rise,link:!!rows[i].querySelector('.article-link')}
})
// Use the same optical size for every year, including long entries and
// the one with a footer. Keep the buttons wide enough for rotation.
function balance(){
 const slots=artwork.map(button=>button.getBoundingClientRect())
 const widths=slots.map(slot=>slot.width)
 const min=Math.min(...widths)
 if(!min)return
 const first=slots[0],facts=rows[0].querySelector('.facts').getBoundingClientRect()
 const stacked=getComputedStyle(rows[0]).display==='flex'
 const edge=stacked?rows[0].getBoundingClientRect().right:facts.left-5
 const room=edge-first.left-first.width/2
 // Even at its widest angle the plane should occupy at most three
 // quarters of the column. Allow for the rotate control on small screens.
 const reach=.47 // half the widest silhouette per unit
 const span=Math.max(64,Math.min(room*.75,room-36)/reach)
 // Pixel typography leaves a little more room in a stacked chapter.
 const target=min*(stacked&&Shelf.retro?1:1.05)
 const unit=Math.min(span,target,Math.max(...widths),
   ...widths.map((w,i)=>w*1.11/mounts[i].factor))
 book.style.setProperty('--turn-edge',Math.min(room,unit*reach+46)+'px')
 book.toggleAttribute('data-stacked',stacked)
 const tail=unit*.155
 mounts.forEach(({mount,factor,rise,link},i)=>{
   const ratio=unit/widths[i],button=artwork[i]
   const scale=' scale('+(ratio*factor).toFixed(4)+')'
   if(stacked){
     // Keep every rotation in the hit area. Trim only the empty space
     // above the resting object when centring it with the text. Article
     // links include a little more bottom padding than regular text.
     const full=.75*unit*factor
     button.style.setProperty('--stage',(full+tail).toFixed(2)+'px')
     button.style.setProperty('--trim',(unit*rise-full+(link?12:4)).toFixed(2)+'px')
     mount.style.transform='translateY(calc(14.2% - '+tail.toFixed(2)+'px))'+scale
   }else{
     const lift=Math.min(0,(ratio-1)*35.8)
     mount.style.transform='translateY('+lift.toFixed(2)+'%)'+scale
   }
 })
}
// The font or text size can change without a window resize. Measure the
// untransformed squares in the next frame, outside the resize delivery.
const resizeArt=new ResizeObserver(()=>requestAnimationFrame(balance))
mounts.forEach(({mount})=>resizeArt.observe(mount))

const pinned=create('div','timeline-head')
function measureStrip(){
 const height=pinned.getBoundingClientRect().height
 if(height)work.style.setProperty('--strip',height+'px')
}
{
 const title=find('#work .sk-hero')
 title.before(pinned)
 pinned.append(title,strip)
 tabs[0].querySelector('span').textContent='Now'
 tabs[0].setAttribute('aria-label','Currently')
 // A mobile browser can reveal more of the page before its CSS viewport
 // units catch up. Use the visible viewport, leaving pinch zoom alone.
 const viewport=window.visualViewport
 const visibleHeight=()=>viewport?.height||innerHeight
 const footer=work.querySelector('footer')
 let shortWidth
 function fitWindow(){
   if(viewport&&Math.abs(viewport.scale-1)>.01)return
   work.style.setProperty('--year-height',visibleHeight()+'px')
 }
 fitWindow()
 viewport?.addEventListener('resize',fitWindow)
 addEventListener('resize',fitWindow)
 addEventListener('pageshow',fitWindow)
 addEventListener('portfolio:open',fitWindow)

 // Measure before the browser restores a deep link or a snapped chapter.
 function fit(){
   // Use the short viewport for type and strip spacing, even when a
   // toolbar animation takes the live viewport across a breakpoint.
   const small=parseFloat(getComputedStyle(work).minHeight)||innerHeight
   const revealed=Math.max(0,visibleHeight()-small)
   if(shortWidth!==innerWidth||revealed<=1){
     shortWidth=innerWidth
     const safe=parseFloat(getComputedStyle(footer).paddingBottom)||0
     work.style.setProperty('--short-safe',Math.max(0,safe-revealed)+'px')
   }
   work.toggleAttribute('data-compact',small<=760)
   work.toggleAttribute('data-tight',small<=610)
   const heights=rows.map(row=>row.querySelector('.facts').getBoundingClientRect().height)
   measureStrip()
   rows.forEach((row,i)=>row.style.setProperty('--copy',Math.ceil(heights[i])+'px'))
   balance()
 }
 fit()
 addEventListener('resize',fit)
 addEventListener('portfolio:open',fit)
 document.fonts.ready.then(fit)

 // A changing browser toolbar otherwise moves the ninth chapter by
 // nine times the height change under a finger. Keep the snap points
 // fixed through touch and momentum, then resize around the landing.
 const cover=find('#cover')
 let held=null,fingers=0,timer
 function unpin(restore){
   if(!held)return
   clearTimeout(timer)
   const changed=restore&&held.width===innerWidth&&held.height!==visibleHeight()
   const line=parseFloat(getComputedStyle(rows[0]).scrollMarginTop)
   const tolerance=Math.abs(visibleHeight()-held.height)+3
   const stop=changed&&rows.find(row=>Math.abs(row.getBoundingClientRect().top-line)<tolerance)
   held=null
   work.style.removeProperty('--chapter')
   cover.style.removeProperty('min-height')
   cover.style.removeProperty('max-height')
   if(stop&&(window.visualViewport?.scale??1)===1){
     fit()
     stop.scrollIntoView({block:'start',behavior:'instant'})
   }
 }
 function hold(e){
   fingers=e.touches.length
   clearTimeout(timer)
   if(fingers!==1)return unpin(false)
   if(held||root.dataset.at==='play'||(window.visualViewport?.scale??1)!==1)return
   held={width:innerWidth,height:visibleHeight()}
   const coverHeight=cover.getBoundingClientRect().height+'px'
   const first=getComputedStyle(rows[0])
   work.style.setProperty('--chapter',(parseFloat(first.minHeight)+parseFloat(first.marginBottom))+'px')
   cover.style.minHeight=coverHeight
   cover.style.maxHeight=coverHeight
 }
 function settle(e){
   if(e.touches)fingers=e.touches.length
   if(e.type==='scroll')book.toggleAttribute('data-scrolling',true)
   if(!held&&!book.hasAttribute('data-scrolling'))return
   if(held&&held.width!==innerWidth)unpin(false)
   if(fingers)return
   clearTimeout(timer)
   timer=setTimeout(()=>{
     book.removeAttribute('data-scrolling')
     fitWindow()
     unpin(true)
   },e.type==='scrollend'?50:175)
 }
 viewport?.addEventListener('resize',settle,{passive:true})
 addEventListener('touchstart',hold,{passive:true})
 for(const event of ['touchend','touchcancel','scroll','scrollend','resize'])addEventListener(event,settle,{passive:true})
 for(const event of ['portfolio:year','portfolio:cover','portfolio:close','pagehide'])addEventListener(event,()=>{
   book.removeAttribute('data-scrolling')
   unpin(false)
 })
}
function select(n){
 index=n
 rows.forEach((r,i)=>{
   const on=i===n
   r.toggleAttribute('data-current',on)
   tabs[i].tabIndex=on?0:-1
   if(on)tabs[i].setAttribute('aria-current','true')
   else tabs[i].removeAttribute('aria-current')
 })
 strip.scrollTo({left:tabs[n].offsetLeft-(strip.clientWidth-tabs[n].offsetWidth)/2,behavior:!motion.matches&&strip.scrollLeft?'smooth':'instant'})
}
function go(n,animate=false){
 if(n<0||n>=rows.length)return
 select(n)
 measureStrip()
 const dest=rows[n]
 clearTimeout(landing)
 landing=0
 if(animate&&!motion.matches)landing=setTimeout(finishLanding,1800)
 dest.scrollIntoView({block:'start',behavior:landing?'smooth':'instant'})
 dispatchEvent(new CustomEvent('portfolio:year',{detail:rows[n].id}))
}
strip.onkeydown=e=>{
 if(e.key==='Tab'&&!e.shiftKey&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
   e.preventDefault()
   artwork[index].focus({preventScroll:true})
   return
 }
 const current=tabs.indexOf(e.target)
 const next={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:rows.length-1}[e.key]
 if(next==null)return
 e.preventDefault();e.stopPropagation();go(next,true);tabs[index].focus({preventScroll:true})
}
// The poster is a three-quarter view. Offset the midpoint to face the reader.
const front=[-2,-2,-3,-3,-2,-3,-3,-3,-3,-3,-3,-2,-3]
const frames=new Map(),poses=new Map(),arrivals=new Map()
// The moving rule belongs to the space between two stops. It should
// already be gone during the long, slow tail of a native iOS snap.
// Measure both edges, including the previous stop when a browser toolbar
// exposes the next row in the bottom safe area. No timeout at either edge.
const levels=rows.map(()=>0)
function separators(starts,line){
 const room=innerHeight-line
 const edge=Math.min(80,Math.max(28,room*.105),room*.18)
 const fade=Math.min(80,room*.135)
 if(fade<=0)return
 for(let i=1;i<starts.length;i++){
   const clearance=Math.min(starts[i]-line,innerHeight-starts[i],line-starts[i-1])
   const u=Math.min(1,Math.max(0,(clearance-edge)/fade))
   const value=Math.round(100*u*u*(3-2*u))
   if(value===levels[i])continue
   levels[i]=value
   if(value)rows[i].style.setProperty('--rule',value/100)
   else rows[i].style.removeProperty('--rule')
 }
}
let lastPosition=0
function roll(){
 const top=find('#navbar').getBoundingClientRect().bottom+pinned.getBoundingClientRect().height
 const space=innerHeight-top
 const line=parseFloat(getComputedStyle(rows[1]).scrollMarginTop)
 const starts=rows.map(row=>row.getBoundingClientRect().top)
 const intro=work.getBoundingClientRect().top
 separators(starts,line)
 if(!motion.matches){
   // Share one angle change between neighbours, measured from their snap stops.
   starts[0]=intro+line
   const next=starts.findIndex(y=>y>line)
   const position=next<0?rows.length-1:next===0?-Math.min(1,intro/innerHeight):
     next-1+(line-starts[next-1])/(starts[next]-starts[next-1])
   const now=performance.now(),travel=position-lastPosition
   lastPosition=position
   artwork.forEach((button,i)=>{
     const distance=position-i
     if(intro>=innerHeight||Math.abs(distance)>1.15){
       arrivals.delete(i)
       if(manual.delete(i)||frames.has(i)){viewers[i].release();frames.delete(i);poses.delete(i)}
       return
     }
     // Keep both neighbouring views ready. Five of 56 frames per snap.
     const step=Math.round(5*Math.min(1,Math.abs(distance)))
     let frame=front[i]+Math.sign(distance)*step
     const previous=frames.get(i)
     // The departing object tracks the gesture. Give the arriving one time
     // to finish turning in view, dropping any lag on a new direction.
     const approaching=Math.abs(distance)<1 && Math.abs(frame-front[i])<Math.abs(previous-front[i])
     if(frame===previous){
       if(step===0||step===5)arrivals.delete(i)
       return
     }
     if(!approaching||manual.has(i)||travel*(frame-previous)<0){
       arrivals.delete(i)
     }else{
       const due=arrivals.get(i)??(now+42)
       if(now<due){
         arrivals.set(i,due)
         schedule()
         return
       }
       frame=previous+Math.sign(frame-previous)
       arrivals.set(i,now+74)
       schedule()
     }
     // Scroll from the angle left by a hand turn, without resetting the pose.
     if(manual.has(i)&&!poses.has(i)){
       poses.set(i,viewers[i].position()-(frames.get(i)??frame))
     }
     frames.set(i,frame)
     viewers[i].preview?.(frame+(poses.get(i)??0))
   })
 }
 return top+space*.34
}
motion.addEventListener('change',()=>{
 for(const i of frames.keys())if(!manual.has(i))viewers[i].release()
 frames.clear();arrivals.clear();schedule()
})
new ResizeObserver(()=>requestAnimationFrame(()=>{
 measureStrip()
 const tab=tabs[index],bounds=strip.getBoundingClientRect(),rect=tab.getBoundingClientRect()
 if(rect.left<bounds.left-1||rect.right>bounds.right+1){
   strip.scrollTo({left:tab.offsetLeft-(strip.clientWidth-tab.offsetWidth)/2,behavior:'instant'})
 }
 schedule()
})).observe(pinned)
// Keep the selected destination steady while passing intervening years.
let landing=0
function finishLanding(){
 if(!landing)return
 clearTimeout(landing)
 landing=0
 schedule()
}
for(const event of ['wheel','pointerdown','touchstart','keydown','portfolio:close'])
 addEventListener(event,finishLanding,{passive:true})
function follow(){
 tick=0
 if(root.dataset.at==='play')return
 if(landing){
   const row=rows[index]
   if(Math.abs(row.getBoundingClientRect().top-parseFloat(getComputedStyle(row).scrollMarginTop))>2){
     roll()
     return
   }
   finishLanding()
 }
 const end=document.documentElement.scrollHeight-innerHeight-scrollY<3
 const marker=roll()
 const line=end?Infinity:marker
 const at=rows.findIndex(r=>r.getBoundingClientRect().bottom>line)
 const n=at<0?rows.length-1:at
 if(n!==index)select(n)
}
function schedule(){if(!tick)tick=requestAnimationFrame(follow)}
for(const name of ['scroll','resize','portfolio:open'])addEventListener(name,schedule,{passive:true})
addEventListener('portfolio:channels',e=>go(years.indexOf(e.detail.year||'2023')))
addEventListener('portfolio:settled',e=>{
 if(e.detail.stage!=='work')return
 if(location.hash.startsWith('#y'))go(years.indexOf(location.hash.slice(2)))

 schedule()
})
select(index)
schedule()

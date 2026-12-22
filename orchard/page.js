import {player} from './turn.js'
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
 work.style.setProperty('--strip',strip.offsetHeight+'px')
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
const front=[-2,-3,-3,-2,-3,-3,-3,-3,-3,-3,-2,-3]
const frames=new Map(),poses=new Map(),arrivals=new Map()
let lastPosition=0
function roll(){
 const top=find('#navbar').getBoundingClientRect().bottom+strip.offsetHeight
 const space=innerHeight-top
 if(!motion.matches){
   // Share one angle change between neighbours, measured from their snap stops.
   const line=parseFloat(getComputedStyle(rows[1]).scrollMarginTop)
   const starts=rows.map(row=>row.getBoundingClientRect().top)
   const intro=work.getBoundingClientRect().top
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
 work.style.setProperty('--strip',strip.offsetHeight+'px')
 const tab=tabs[index],bounds=strip.getBoundingClientRect(),rect=tab.getBoundingClientRect()
 if(rect.left<bounds.left-1||rect.right>bounds.right+1){
   strip.scrollTo({left:tab.offsetLeft-(strip.clientWidth-tab.offsetWidth)/2,behavior:'instant'})
 }
 schedule()
})).observe(strip)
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
     if(Math.abs(row.getBoundingClientRect().top)<innerHeight*1.5)roll()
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
all('#cover [data-curio]').forEach(btn=>{
 btn.removeAttribute('aria-haspopup');btn.removeAttribute('aria-controls')
 const i=+btn.dataset.curio
 btn.setAttribute('aria-label','Go to '+labels[i])
 btn.onclick=()=>{rows[i].focus({preventScroll:true});go(i,true)}
})
addEventListener('portfolio:channels',e=>go(years.indexOf(e.detail.year||'2023')))
addEventListener('portfolio:settled',e=>{
 if(e.detail.stage!=='work')return
 if(location.hash.startsWith('#y'))go(years.indexOf(location.hash.slice(2)))

 schedule()
})
find('.sk-rail')?.remove()
select(index)
schedule()

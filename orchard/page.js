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
 tab.onclick=()=>go(i)
 strip.append(tab)
 r.prepend(button)
 viewers.push(player(button,years[i]))
 for(const name of ['click','keydown','pointermove'])button.addEventListener(name,()=>{
   if(name!=='pointermove'||button.hasAttribute('data-drag'))manual.add(i)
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
   if(on)tabs[i].setAttribute('aria-current','true')
   else tabs[i].removeAttribute('aria-current')
 })
 strip.scrollTo({left:tabs[n].offsetLeft-(strip.clientWidth-tabs[n].offsetWidth)/2,behavior:!motion.matches&&strip.scrollLeft?'smooth':'instant'})
}
function go(n,fromCover=false){
 if(n<0||n>=rows.length)return
 select(n)
 work.style.setProperty('--strip',strip.offsetHeight+'px')
 const dest=rows[n]
 clearTimeout(landing)
 landing=0
 if(fromCover&&!motion.matches)landing=setTimeout(finishLanding,1800)
 dest.scrollIntoView({block:'start',behavior:landing?'smooth':'instant'})
 dispatchEvent(new CustomEvent('portfolio:year',{detail:rows[n].id}))
}
strip.onkeydown=e=>{
 const current=tabs.indexOf(e.target)
 const next={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:rows.length-1}[e.key]
 if(next==null)return
 e.preventDefault();go(next);tabs[index].focus({preventScroll:true})
}
// The poster is a three-quarter view. Offset the midpoint to face the reader.
const front=[-2,-3,-3,-2,-4,-3,-3,-3,-3,-3,-2,-3]
const frames=new Map()
function roll(){
 const top=find('#navbar').getBoundingClientRect().bottom+strip.offsetHeight
 const space=innerHeight-top
 if(!motion.matches){
   artwork.forEach((button,i)=>{
     if(manual.has(i))return
     const box=button.getBoundingClientRect()
     if(box.bottom<top-160||box.top>=innerHeight+160){
       if(frames.has(i)){viewers[i].release();frames.delete(i)}
       return
     }
     // Map vertical travel to a single clockwise arc. Reversing the scroll
     // retraces the same frames. Reach each extreme while a sliver is visible.
     const y=box.top+box.height*.5
     const x=Math.max(-1,Math.min(1,(top+space*.5-y)/(space*.5+box.height*.22)))
     const centre=front[i]
     // Three frames either side of front, 6/56 of a full turn.
     const frame=centre+Math.round(3*x)
     if(frame===frames.get(i))return
     frames.set(i,frame)
     viewers[i].preview?.(frame)
   })
 }
 return top+space*.34
}
motion.addEventListener('change',()=>{
 for(const i of frames.keys())if(!manual.has(i))viewers[i].release()
 frames.clear();schedule()
})
new ResizeObserver(()=>requestAnimationFrame(()=>{
 work.style.setProperty('--strip',strip.offsetHeight+'px')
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
   if(Math.abs(row.getBoundingClientRect().top-parseFloat(getComputedStyle(row).scrollMarginTop))>2)return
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

// Keep deliberate selections shareable without putting every year in Back history.
// Retain the reader's place across a change of orientation or column count.
export function mapReading(edition,site) {
 const work=document.getElementById('work')
 const chapters=document.documentElement.dataset.layout==='chapters'
 const years=Array.from(work.querySelectorAll('[id^="y"]')).filter(s=>/^y\d{4}$/.test(s.id)||(chapters&&s.id==='ynow'))
 const cover=document.getElementById('cover')
 const simple=matchMedia('(prefers-reduced-motion:reduce)')
 const lead=()=>work.getBoundingClientRect().top
 // Reserve the height covered by sticky navigation in Page Down and
 // Space increments. The actual year anchors already have a start margin.
 const bars={index:'.ix-head,.ix-tools',almanac:'.alm-head,.alm-step',shelf:'#navbar',cut:'.fc-nav'}
 const fixed=[...document.querySelectorAll(bars[edition])]
 let previousHeight=-1
 function reserve(){
   const height=fixed.reduce((sum,el)=>sum+(['fixed','sticky'].includes(getComputedStyle(el).position)?el.offsetHeight:0),0)
   if(height===previousHeight)return
   document.documentElement.style.setProperty('--covered',height+'px')
   previousHeight=height
 }
 const headers=new ResizeObserver(reserve)
 fixed.forEach(el=>headers.observe(el))
 addEventListener('portfolio:open',reserve)
 let ticket=0,turn=0,anchor=null,w=innerWidth,h=innerHeight,preferred=''
 function select(id){
  if(chapters&&id==='ynow')id='work'
  const url=new URL(location.href)
  if(site.isPlaying()||!(/^(work|channels|y\d{4})$/.test(id)))return
  preferred=id==='channels'?'y2023':id
  url.searchParams.set('view','portfolio')
  url.hash=id
  if(url.href!==location.href)history.replaceState({stage:'work'},'',url)
  adjust()
 }
 function observe(){
  ticket=0
  if(turn||site.isPlaying()||w!==innerWidth||Math.abs(innerHeight-h)>(chapters?0:.18*h))return
  const top=lead()
  if(top<=1&&site.current()==='cover')site.reading()
  else if(top>Math.min(180,innerHeight*.32)&&site.current()==='work')site.cover()
  if(edition==='almanac')return // Handled by its drawing's own measurement.
  const threshold=innerHeight*.33
  if(top>threshold){anchor=null;return}
  const rects=years.map(el=>el.getBoundingClientRect())
  if(chapters){
   // Keep an exact stop across toolbar resizes. Don't pull a moving
   // reader back to the year they were leaving, or interrupt zoom.
   const line=parseFloat(getComputedStyle(years[0]).scrollMarginTop)
   const index=rects.findIndex(r=>Math.abs(r.top-line)<2)
   anchor=index<0?null:{chapter:years[index]}
   return
  }
  const first=rects[0]
  if(!first||first.top>threshold+62){
    anchor={intro:true,fraction:Math.max(0,-top/(first?.top-top||1))}
    return
  }
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-1){anchor={bottom:true};return}
  let start=rects.findIndex(r=>r.bottom>threshold)
  if(start<0)start=years.length-1
  const named=preferred||location.hash.substring(1)
  const selected=years.findIndex(el=>el.id===named)
  if(selected>=0&&Math.abs(rects[selected].top-rects[start].top)<2)start=selected
  const current=rects[start]
  anchor={id:years[start].id,ratio:(threshold-current.top)/current.height,index:start}
 }
 function adjust(){if(!ticket)ticket=requestAnimationFrame(observe)}
 function restore(){
  if(site.isPlaying()){anchor=null;turn=0;return}
  w=innerWidth;h=innerHeight
  const old=anchor
  if(chapters){
   // A touch in progress will refit its own destination when it settles.
   const row=old?.chapter
   if(row&&!work.style.getPropertyValue('--chapter')&&(window.visualViewport?.scale??1)===1){
    const delta=row.getBoundingClientRect().top-parseFloat(getComputedStyle(row).scrollMarginTop)
    if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'})
   }
  }else if(old?.bottom)scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
  else if(old?.intro){
   const y=lead()
   scrollTo({top:scrollY+y+old.fraction*(years[0].getBoundingClientRect().top-y),behavior:'instant'})
  }else if(old){
   const here=years[old.index].getBoundingClientRect()
   const ratio=Math.max(-.36,Math.min(old.ratio,.65))
   const wanted=innerHeight*.33-here.height*ratio
   const offset=parseFloat(getComputedStyle(years[old.index]).scrollMarginTop)||0
   const safe=ratio>.4?wanted:Math.min(innerHeight*.45,Math.max(wanted,offset+5))
   scrollTo({top:scrollY+here.top-safe,behavior:'instant'})
  }
  turn=0
  adjust()
 }
 function resize(){
  if(edition==='almanac'||site.isPlaying()){w=innerWidth;h=innerHeight;adjust();return}
  if(!chapters&&innerWidth===w&&Math.abs(innerHeight-h)<.18*h){h=innerHeight;adjust();return}
  if(turn)cancelAnimationFrame(turn)
  turn=requestAnimationFrame(()=>{turn=requestAnimationFrame(restore)})
 }
 addEventListener('resize',resize)
 addEventListener('scroll',adjust,{passive:true})
 if(chapters){
  // A fresh gesture or explicit destination supersedes any saved position.
  const release=()=>{
   if(turn)cancelAnimationFrame(turn)
   turn=0;w=innerWidth;h=innerHeight;anchor=null
   adjust()
  }
  for(const event of ['pointerdown','wheel','keydown','popstate','portfolio:year','portfolio:close','portfolio:cover'])
   addEventListener(event,release,{passive:true})
 }
 addEventListener('portfolio:open',()=>{w=innerWidth;h=innerHeight;preferred=location.hash.substring(1);adjust()})
 addEventListener('portfolio:close',()=>{anchor=null;preferred=''})
 addEventListener('portfolio:year',e=>select(e.detail))
 document.addEventListener('click',e=>{
  if(e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||site.isPlaying())return
  const a=e.target.closest('#folio-page a[href^="#"]')
  if(!a)return
  const id=a.getAttribute('href').slice(1),target=document.getElementById(id)
  if(!target||!/^(work|y\d{4})$/.test(id))return
  const handled=e.defaultPrevented
  if(!handled)e.preventDefault()
  if(!handled){
    const jump=simple.matches||Math.abs(target.getBoundingClientRect().top)>innerHeight*1.15
    target.scrollIntoView({behavior:jump?'instant':'smooth'})
    if(!target.hasAttribute('tabindex'))target.tabIndex=-1
    target.focus({preventScroll:true})
  }
  select(id)
 })
 adjust()
}

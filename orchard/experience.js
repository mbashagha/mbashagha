import {navigation} from './orbit.js?v=cf0b9c5dc9'
import {installMenu} from './menu.js?v=b911faa6bc4'
import './photos.js?v=cf0b9c5dc9'
import {storyDate,panelHistory} from '/design/panels.js'
import {mapReading} from '/design/place.js?v=cf0b9c5dc9'
import {finale,quiet,reveal} from '/design/finish.js'
// The game and the reader never compete for scroll, steering or focus.
const doc=document,html=doc.documentElement,one=s=>doc.querySelector(s)
const edition=html.dataset.design
// Allow for extra tracking applied by a reader's own stylesheet. Use
// different display sizes rather than cancelling their spacing rules.
const display=one('#cover h1')
function measureSpacing(){
 const s=getComputedStyle(display)
 const loose=parseFloat(s.letterSpacing)>.035*parseFloat(s.fontSize)
 if(loose!==html.hasAttribute('data-loose'))html.toggleAttribute('data-loose',loose)
}
const spacing=new ResizeObserver(measureSpacing)
spacing.observe(display)
spacing.observe(doc.body)
measureSpacing()
const paper=one('#contents'),cover=one('#cover'),historyRoot=one('#folio-page')
const opening=window.moOpening
if(html.hasAttribute('data-landing')){
 // Make it possible to scroll up to the finish without ever flashing it on a
 // work link. Preserve any scroll made before the module arrived.
 const before=one('#work').getBoundingClientRect().top
 delete html.dataset.landing
 scrollBy({top:one('#work').getBoundingClientRect().top-before,behavior:'instant'})
}
let backfill=!!cover.querySelector('img[data-print-src]')
function approach(){
 if(!backfill||html.dataset.at==='play')return
 if(html.dataset.at==='cover'||cover.getBoundingClientRect().bottom>0){
   opening.prints()
   backfill=false
   removeEventListener('scroll',approach)
 }
}
if(backfill)addEventListener('scroll',approach,{passive:true})
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let intro=html.dataset.at,loadReader,loadGame,game,active=null,navToken=0,first=true
const linkColor=one('meta[name=theme-color]'),workColor=linkColor.content
const mode=Shelf.mode
installMenu(document,[...doc.querySelectorAll('[data-edition-picker]')])
if(Shelf.retro)await import('./pixel.js?v=cf0b9c5dc9')
navigation()
const titleText=['Play','Mo Bashagha','Work history'].map((t,i)=>t+' — '+(i===1?'Product Designer':'Mo Bashagha'))
const at=()=>html.dataset.at
const gardenUrl=()=>{
 const url=Shelf.address(location.href,Shelf.current)
 url.searchParams.set('view','game')
 url.hash=''
 return url.href
}
let activity=0
for(const event of ['touchstart','pointerdown','keydown','wheel'])addEventListener(event,()=>activity++,{passive:true,capture:true})
const motion=distance=>reduced.matches||Math.abs(distance)>1.18*innerHeight?'instant':'smooth'
const signal=(type,detail)=>dispatchEvent(new CustomEvent(type,{detail}))
const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const locationFor=stage=>{
 const url=Shelf.address(location.href,Shelf.current)
 if(stage==='play')return gardenUrl()
 url.searchParams.set('view','portfolio')
 url.hash=stage==='work'?'work':''
 return url.href
}
// A comparison has one navigation history for the whole window. Child entries
// would otherwise survive their frame when the reader switches designs.
const catalog=false
const setURL=(stage,push)=>{
 const dest=locationFor(stage)
 if(dest===location.href)return
 history[push&&!catalog?'pushState':'replaceState']({stage},'',dest)
 if(push&&catalog)signal('portfolio:navigate',{stage})
}
function report(stage){
 html.dataset.at=stage
 if(stage==='cover')approach()
 if(game)game.inert=stage!=='play'
 paper.inert=stage==='play'
 linkColor.content=stage==='play'?'#102014':stage==='cover'?cover.dataset.color:workColor
 document.title=titleText[stage==='play'?0:stage==='cover'?1:2]
}
function focusSection(target){
 if(!target)return
 const landing=target.querySelector('h1,h2')||target
 if(!landing.hasAttribute('tabindex'))landing.tabIndex=-1
 landing.focus({preventScroll:true})
}
async function enter(stage,opts={}){
 quiet()
 const token=++navToken,started=activity
 const initial=first;first=false
 const from=active
 const focus=opts.focus!==false
 active=stage
 if(stage==='play'){
   if(!initial&&!opts.pop)setURL('play',true)
   paper.querySelector('dialog[open]')?.close()
   report('play')
   scrollTo({top:0,behavior:'instant'})
   if(!loadGame){
     loadGame=import(Shelf.gameSource)
     await loadGame
     game=one('#lawn')
     if(game)game.inert=at()!=='play'
   } else if(game) {
     const inner=game.contentDocument
     if(inner?.body?.classList.contains('portfolio-open'))inner.querySelector('#folio .return')?.click()
     if(at()==='play'){
       game.inert=false;game.focus({preventScroll:true})
       const stage=inner?.querySelector('canvas#garden,canvas#grass')
       if(stage)stage.focus({preventScroll:true})
     }
   }
   signal('portfolio:close')
   return
 }
 const cold=from===null||from==='play'
 if(!initial&&!opts.pop)setURL(stage,true)
 report(stage)
 if(stage==='cover')signal('portfolio:cover')
 if(opts.pop)paper.querySelector('dialog[open]')?.close()
 if(cold) {
  // A direct work URL is fully readable before WebGL and the movie have loaded.
  if(!loadReader){
   loadReader=Promise.all([import(Shelf.frontPage||'/orchard/cover.js?v=cf0b9c5dc9'),import('/orchard/page.js?v=0682ff82589')])
   loadReader.catch(e=>console.error('Portfolio interaction failed',e))
  }
  if(!initial||!opening.used){
    if(stage==='cover')scrollTo({top:0,behavior:'instant'})
    else if(!initial)one('#work')?.scrollIntoView({behavior:'instant'})
  }
  if(!initial&&opts.award&&stage==='cover')reveal(opts.award)
  await loadReader.catch(()=>{})
  if(token!==navToken){
    opening.ready()
    opening.clear()
    return
  }
  signal('portfolio:open',{stage})
  opening.ready()
  await doc.fonts.ready
  await next()
  if(initial)opening.clear()
  if(token!==navToken||initial&&opening.used)return
  if(activity!==started){
    // The reader has already moved. Let the viewer know the page is usable
    // without moving the document or stealing focus from the chosen control.
    if(!initial&&!opts.hash)signal('portfolio:settled',{stage})
    return
  }
 }
 const feature=storyDate(opts.hash,edition)
 const target=feature?one(edition==='shelf'?'#y'+feature:'#y2023'):opts.hash&&/^#y\d{4}$/.test(opts.hash)?one(opts.hash):null
 const land=target||(stage==='cover'?cover:one('#work'))||historyRoot
 const distance=land.getBoundingClientRect().top
 const behavior=!cold&&!opts.pop?motion(distance):'instant'
 if(stage==='cover')scrollTo({top:0,behavior})
 else land.scrollIntoView({behavior,block:'start'})
 if(!cold&&!opts.pop&&!reduced.matches&&behavior==='instant'&&Math.abs(distance)>innerHeight)land.animate?.([{opacity:.72},{opacity:1}],{duration:176,easing:'ease-out'})
 // A keyboard switch in the preview should keep the parent tabs available.
 if(focus||(initial&&stage==='work'&&window.frameElement?.dataset.compare!=='keyboard'&&(!doc.activeElement||doc.activeElement===doc.body)))focusSection(land)
 if(feature){
   await next()
   if(token!==navToken||at()!=='work')return
   signal('portfolio:channels',{year:feature})
 }
 signal('portfolio:settled',{stage})
}
function onGarden(e){
 game=e.detail.frame
 if(!e.detail.open)return
 if(!Shelf.retro&&at()!=='play'){game.inert=true;delete game.dataset.direct;return}
 const direct=game.dataset.direct==='true'
 delete game.dataset.direct
 const award=direct?null:Shelf.retro?(e.detail.doc.body.classList.contains('done')?{}:null):finale(e.detail)
 for(const a of doc.querySelectorAll('#navbar [data-garden]')){
   const where=a.querySelector('span')||a
   const word=[...where.childNodes].find(node=>node.nodeType===3&&/Play game|Mow again|Resume game|Back to lawn/.test(node.data))
   if(word)word.data=award?'Mow again':'Resume game'
 }
 for(const a of doc.querySelectorAll('.ix [data-garden],.ic-replay [data-garden]')){
   a.textContent=award?'Garden':'Resume'
   a.setAttribute('aria-label',award?'Play again':'Resume game')
 }
 if(at()!=='play'){game.inert=true;return}
 enter(direct?'work':'cover',{award})
}
{
 panelHistory(edition,catalog)
 mapReading(edition,{
   current:at,isPlaying:()=>at()==='play',
   reading:()=>{active='work';report('work')},
   cover:()=>{active='cover';report('cover')}
 })
 addEventListener('garden:state',onGarden)
 addEventListener('portfolio:topic',()=>{
  if(at()==='cover'){setURL('work',true);active='work';report('work')}
 })
 const returnGarden=()=>enter('play')
 for(const a of doc.querySelectorAll('[data-garden]'))a.href=gardenUrl()
 doc.addEventListener('click',e=>{
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   const a=e.target.closest('a')
   if(!a)return
   if(a.matches('.quick-work')){
     e.preventDefault()
     const garden=one('#lawn'),name=garden?.contentDocument?.querySelector('[data-play=name]')
     if(name){garden.dataset.direct='true';name.click()}
     if(at()==='play')enter('work')
     return
   }
   if(a.matches('[data-garden]')){e.preventDefault();returnGarden();return}
   if(a.matches('[data-cover]')){e.preventDefault();enter('cover');return}
   if(a.matches('[data-open-work]')){e.preventDefault();enter('work');return}
 })
 doc.addEventListener('keydown',e=>{
   if(e.defaultPrevented||at()==='play'||e.key!=='Escape'||e.target?.matches('select,input,textarea')||doc.querySelector('dialog[open],[aria-expanded=true]'))return
   if(scrollY>=cover.offsetHeight*.8)enter('cover')
   else returnGarden()
 })
 if('scrollRestoration' in history)history.scrollRestoration='manual'
 addEventListener('popstate',()=>{
   const url=Shelf.address(location.href,Shelf.current)
   const stage=storyDate(url.hash,edition)||/^#(work|y\d{4})$/.test(url.hash)?'work':(url.searchParams.get('view')==='portfolio'||url.hash==='#cover')?'cover':'play'
   if(at()==='play'&&stage!=='play'&&game&&!game.contentDocument?.body?.classList.contains('portfolio-open')){
     game.inert=true
     report(stage)
     game.contentDocument?.querySelector('[data-play=name]')?.click()
   }
   enter(stage,{hash:url.hash,pop:true,focus:true})
 })
}
enter(intro,{focus:false,hash:location.hash})
// A one-page profile for the browser's Print / Save as PDF command.
addEventListener('beforeprint',()=>{
 const stamp=one('template#paper')
 if(stamp&&!one('.tear'))doc.body.append(stamp.content.cloneNode(true))
})
addEventListener('afterprint',()=>one('.tear')?.remove())

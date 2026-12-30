import {installMenu} from './menu.js?v=b911faa6bc4'
const frame=document.createElement('iframe')
frame.title='Lawnmower game — Mo Bashagha'
frame.allow='autoplay; fullscreen'
frame.allowFullscreen=true
const gfx=Shelf.mode
const mower=Shelf.retro?import('./drive8.js'):null
const path={'3d':'/simulator.html',retro:'/overhead.html',ultra:'/overhead.html',photoreal:'/play/','felt-garden':'/felt-garden/'}[gfx]
const source=new URL(path,location.origin)
source.search=location.search
const modern=gfx==='photoreal'||gfx==='felt-garden'
if(modern)source.searchParams.delete('gfx')
else source.searchParams.set('gfx',gfx)
source.searchParams.set('view','game')
source.searchParams.delete('look')
if(gfx==='felt-garden'&&!source.searchParams.has('camera')){
  let steady=matchMedia('(prefers-reduced-motion: reduce)').matches
  try{steady ||= localStorage.getItem('mo:felt:steady')==='on'}catch{}
  if(!steady)source.searchParams.set('camera','first')
}

// Keep the game's native completion, sound, settings and replay behaviour.
// The visible portfolio belongs to the top document in all modes.
function mount() {
  const doc = frame.contentDocument
  if (!doc || doc.URL === 'about:blank' || doc.readyState === 'loading') return false
  const $ = s => doc.querySelector(s)
  if ($('#folio') || $('link[data-titles]')) return true
  const mode = $('#mode-select') || $('#mode')
  const scene = $('#portfolio-scene')
  const dialog = $('#career-dialog')
  const name = $('#portfolio-title')
  const work = $('#workbtn')
  const links = doc.querySelectorAll('.portfolio-links a')
  if (!mode || !scene || !dialog || !name || !work || !links.length) return false
  const win = doc.defaultView
  const edition=gfx,retro=Shelf.retro
  if (retro) $('#toast').hidden = true
  Shelf.paint(doc)
  const design='shelf'
  doc.body.dataset.skin=design
  function style(path){
    const css=doc.createElement('link')
    css.rel='stylesheet'
    css.href=path
    doc.head.append(css)
    return css
  }
  const css=style('/endtitles/titles.css')
  css.dataset.titles=''
  if(!retro)style('/orchard/garden.css')
  style('/orchard/menu.css')
  if(retro)style('/orchard/game8.css')
  css.onload=()=>{
    const exit=doc.createElement('button')
    exit.type='button'
    exit.className='return'
    exit.onclick=()=>modern?$('#work').click():win.MO_PORTFOLIO.hide()
    const root=doc.createElement('div')
    root.id='folio'
    root.style.setProperty('display','none','important')
    root.append(exit)
    if (retro) {
      // Keep the original button, accessible name and close action.
      $('#career-close').textContent = 'X'
    } else {
      const x = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></svg>'
      const ring = button => {
        button.innerHTML = x
        button.classList.add('dismiss')
        const sheet = button.closest('dialog')
        if (sheet) {
          const heading = sheet.querySelector('h2')
          heading.tabIndex = -1
          heading.autofocus = true
          const onOpen = () => {
            if (sheet.open) heading.focus({preventScroll:true})
          }
          new MutationObserver(onOpen).observe(sheet,{attributes:true,attributeFilter:['open']})
          onOpen()
        }
      }
      ring($('#career-close'))

      if ($('#settings')) {
        const settings = $('#settings')
        const head = doc.createElement('div')
        head.className = 'modal-head'
        const close = doc.createElement('button')
        close.type = 'button'
        close.setAttribute('aria-label','Close settings and resume')
        close.onclick = () => settings.close()
        settings.setAttribute('aria-labelledby','pause-title')
        const title = settings.querySelector('h2')
        title.id = 'pause-title'
        head.append(title,close)
        const body = doc.createElement('div')
        body.className = 'modal-body'
        body.append(...settings.children)
        settings.append(head,body)
        ring(close)
        // Keep original camera and sound actions and reflect shortcut changes.
        for (const [id,text] of [['view','First person'],['audio','Mower sound']]) {
          const action = $('#'+id)
          const label = doc.createElement('label')
          const toggle = doc.createElement('input')
          toggle.type = 'checkbox'
          toggle.setAttribute('role','switch')
          const syncToggle = () => toggle.checked = action.getAttribute('aria-pressed') === 'true'
          new MutationObserver(syncToggle).observe(action,{attributes:true,attributeFilter:['aria-pressed']})
          syncToggle()
          toggle.onchange = () => action.click()
          label.append(text,toggle)
          action.hidden = true
          body.querySelector('p').after(label)
          body.append(action)
        }
        for (const id of ['#blade','#autoplay-intro']) $(id).setAttribute('role','switch')
      } else if ($('#settings-close')) {
        ring($('#settings-close'))
      }
    }
    const gamePicker = installControls(doc,edition,mode)
    installMenu(doc,[gamePicker],true)
    // The HD skin includes the shared HUD, settings, phone layout and focus states.
    doc.body.dataset.end = modern ? 'photoreal' : edition
    scene.after(root)
    attachDesignControls(doc,edition,design)
    if(!retro)installFinishes(doc)
    else mower.then(m=>m.fitMower(doc))
    function sync(){
      const open=doc.body.classList.contains('portfolio-open')
      if(frame.dataset.portfolio===String(open))return
      frame.dataset.portfolio=String(open)
      window.dispatchEvent(new CustomEvent('garden:state',{detail:{open,edition,frame,doc}}))
    }
    const observer = new MutationObserver(sync)
    observer.observe(doc.body,{attributes:true,attributeFilter:['class']})
    observer.observe(dialog,{attributes:true,attributeFilter:['open']})
    sync()
    if(document.documentElement.dataset.at!=='play'||doc.body.classList.contains('portfolio-open'))frame.inert=true
    else if(!dialog.open)frame.focus({preventScroll:true})
    frame.style.opacity=''
  }
  css.onerror = () => frame.style.opacity = ''

  return true
}
frame.addEventListener('load',mount)
if(!modern)frame.style.opacity='0'
frame.src = source.href
frame.id='lawn'
document.body.append(frame)
// Start applying the style before the film and game assets finish loading.
const deadline = performance.now()+5000
function early() {
  if (performance.now()>deadline) frame.style.opacity = ''
  else if (!mount()) requestAnimationFrame(early)
}
requestAnimationFrame(early)
setTimeout(()=>frame.style.opacity='',5000)

// Share the layout while keeping the game's own buttons, shortcuts and state.
function installControls(doc, edition, mode) {
  const win = doc.defaultView, $ = s => doc.querySelector(s)
  const latest = modern, pixel = edition === 'retro'
  const gear = $(latest ? '#pause' : '#shared-settings')
  gear.setAttribute('aria-label','Settings')
  gear.title = 'Settings'
  gear.setAttribute('aria-haspopup','dialog')
  gear.setAttribute('aria-controls', latest ? 'settings' : 'garden-settings')
  gear.innerHTML = pixel
    ? '<svg viewBox="0 0 16 16" width="22" height="22" aria-hidden="true" fill="currentColor" fill-rule="evenodd" shape-rendering="crispEdges"><path d="M6 1h4v2h2V2h2v2h-1v2h2v4h-2v2h1v2h-2v-1h-2v2H6v-2H4v1H2v-2h1v-2H1V6h2V4H2V2h2v1h2zM6 6v4h4V6z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M9.6 3.8 10 2h4l.4 1.8 1.9 1.1 1.8-.55 2 3.46-1.32 1.31v2.2l1.32 1.31-2 3.46-1.8-.55-1.9 1.1L14 18.5h-4l-.4-1.86-1.9-1.1-1.8.55-2-3.46 1.32-1.31v-2.2L3.9 7.81l2-3.46 1.8.55z" transform="translate(-2.4 -.25) scale(1.2)"/><circle cx="12" cy="12" r="3.25"/></svg>'
  const pad = $(latest ? '#stick' : '#joystick') || doc.createElement('div')
  const thumb = pad.querySelector('i,#stick') || doc.createElement('i')
  pad.classList.add('drive-pad')
  thumb.classList.add('drive-thumb')
  pad.setAttribute('aria-hidden','true')
  pad.innerHTML = '<svg aria-hidden="true" viewBox="0 0 100 100"><path d="M46 13l4-4 4 4M87 46l4 4-4 4M46 87l4 4 4-4M13 46l-4 4 4 4"/></svg>'
  pad.append(thumb)
  const shell = $('#portfolio-shell')
  if (edition === '3d') {
    // September binds steering to the existing joystick after the scene loads.
    pad.addEventListener('pointerdown', () => {
      const canvas = $('#garden')
      if (!$('#intro').hidden) canvas.dispatchEvent(new win.KeyboardEvent('keydown',{code:'Enter',key:'Enter',bubbles:true}))
      canvas.focus({preventScroll:true})
    })
    $('#garden-settings').addEventListener('close',()=>$('#garden').focus({preventScroll:true}))
  } else if (!latest) {
    cursorSteering(win, pad, thumb)
    $('.instructions p').textContent = win.matchMedia('(pointer:coarse)').matches?'Drag the joystick or swipe across the grass to mow.':'Move your cursor, drag the joystick or use WASD or the arrow keys to mow.'
  }
  const head = latest ? $('#top') : doc.createElement('div')
  const hud = latest ? $('#hud') : doc.createElement('div')
  const bar = latest ? $('#tools') : $('.garden-toolbar')
  const skip = latest ? $('#mow-all') : $('#shared-mow')
  const welcome = latest ? $('#welcome') : doc.createElement('div')
  const meter = latest ? $('#meter') : $('.garden-progress')
  const name = latest ? $('#name') : $('.site-name')
  const picker = doc.createElement('button')
  picker.type = 'button'
  if (latest) {
    mode.hidden = true
    doc.body.append(mode)
    // December uses this action for replay and the Escape shortcut.
    const returnAction = $('#work')
    returnAction.hidden = true
    doc.body.append(returnAction)
    $('#modes').remove()
    $('#settings p').textContent = 'Steer with the joystick, WASD or arrow keys. Mow 90% or choose Skip mo’ing to see my work.'
  } else {
    if (!pixel) {
      const poster = doc.createElement('div')
      poster.className = 'lawn-poster'
      poster.setAttribute('aria-hidden','true')
      shell.before(poster)
      if (edition === '3d') {
        // A changed camera or time of day should be visible immediately.
        const reveal = () => poster.remove()
        $('#camera').addEventListener('click',reveal)
        $('#light').addEventListener('click',reveal)
        if ($('#light').textContent.includes('Blue')) reveal()
      }
    }
    name.onclick = e => { e.preventDefault(); win.MO_PORTFOLIO.show() }
    welcome.innerHTML = '<h1>Mo the lawn!</h1><p></p>'
    const touch = win.matchMedia('(pointer:coarse)').matches
    welcome.lastChild.textContent = edition === '3d'
      ? (touch ? 'Drag to steer or tap the grass' : 'Click the grass or use the arrow keys')
      : (touch ? 'Drag to steer or swipe the grass' : 'Move your cursor or use the arrow keys')
    if (pixel) {
      // A resize can add rows behind the automatic sweep. Complete an active
      // skip when the game rebuilds its grid, leaving manual runs untouched.
      new MutationObserver(() => {
        if (skip.disabled) win.LAWN.finish()
      }).observe($('#grass'),{attributes:true,attributeFilter:['width','height']})
    }
    const amount = $('#shared-progress')
    meter.replaceChildren(amount, 'Lawn mown')
    let started = false
    const update = () => {
      // The old HUD counts tiles remaining near the end. Keep showing a percentage.
      if (pixel && win.LAWN) {
        const percent = Math.floor(win.LAWN.progress()*100)+'%'
        if (amount.textContent !== percent) amount.textContent = percent
      }
      const moved = started || parseFloat(amount.textContent) > 0 || (edition === '3d' && $('#intro').hidden)
      welcome.hidden = moved
      meter.hidden = !moved
    }
    if (edition === 'ultra' || pixel) {
      const begin = e => {
        if (win.MO_PORTFOLIO.isOpen() || e.target.closest?.('#portfolio-shell,#editions')) return
        started = true
        update()
        win.removeEventListener('pointermove',begin)
        win.removeEventListener('pointerdown',begin)
      }
      win.addEventListener('pointermove',begin)
      win.addEventListener('pointerdown',begin)
    }
    const monitor = new MutationObserver(update)
    monitor.observe(amount,{childList:true})
    if (edition === '3d') monitor.observe($('#intro'),{attributes:true,attributeFilter:['hidden']})
    update()
    bar.classList.remove('garden-toolbar')
    meter.classList.remove('garden-progress')
    name.classList.remove('site-name')
    shell.append(head,hud)
  }
  skip.textContent = 'Skip mo’ing'
  for (const [element,part] of [[head,'header'],[name,'name'],[picker,'mode'],[hud,'footer'],
    [welcome,'welcome'],[meter,'meter'],[bar,'tools'],[skip,'skip'],[gear,'gear']]) element.dataset.play = part
  head.replaceChildren(name,picker)
  if(edition==='felt-garden' && meter.hasAttribute('data-inset')){
    head.insertBefore(skip,picker)
    // Some versions of WebKit return zero safe-area values in subframes.
    // Supply the outer values without adding them twice on other browsers.
    const edges=['top','right','bottom','left']
    for(const edge of edges)frame.style.setProperty('--safe-'+edge,'env(safe-area-inset-'+edge+', 0px)')
    if(CSS.supports('height','100dvh'))frame.style.height='100dvh'
    const inset=()=>{
      const style=getComputedStyle(frame)
      // On iOS the browser can already frame the landscape viewport on both sides.
      const outside=Math.max(0,Math.max(screen.width,screen.height)-innerWidth)
      doc.documentElement.style.setProperty('--reserved-side',outside/2+'px')
      for(const edge of edges){
        const value=style.getPropertyValue('--safe-'+edge).trim()||'0px'
        doc.documentElement.style.setProperty('--outer-'+edge,value)
      }
    }
    inset()
    window.addEventListener('resize',inset,{passive:true})
    window.visualViewport?.addEventListener('resize',inset,{passive:true})
  }
  hud.replaceChildren(pad,welcome,meter,bar)
  head.setAttribute('role','banner')
  hud.setAttribute('role','region')
  hud.setAttribute('aria-label','Lawn controls')
  bar.setAttribute('role','group')
  bar.setAttribute('aria-label',meter.hasAttribute('data-inset')?'Camera and settings':'Mowing and settings')
  for(const visual of doc.querySelectorAll('#fx,#mower'))visual.setAttribute('aria-hidden','true')
  const describe=()=>{
   for(const lawn of doc.querySelectorAll('canvas#garden,canvas#grass,canvas#gl3d')){
     lawn.setAttribute('role','region')
     if(!lawn.hasAttribute('aria-label'))lawn.setAttribute('aria-label','Lawnmower game. Use the arrow keys or WASD, or move a pointer over the grass to mow.')
     if(lawn.tabIndex<0)lawn.tabIndex=0
   }
   return !!$('#gl3d')
  }
  if(!describe()&&edition==='ultra'){
    const watch=new MutationObserver(()=>{if(describe())watch.disconnect()})
    watch.observe(doc.body,{childList:true})
    win.setTimeout(()=>watch.disconnect(),16000)
  }
  return picker
}

// The two overhead lawns follow a screen-space pointer. Integrate the stick
// velocity and feed their normal input path, including collision and mowing.
function cursorSteering(win,pad,thumb) {
  const lawn = win.document.querySelector('#grass')
  let x = .5, y = .55, dx = 0, dy = 0, active = null, last, frame
  const clamp = n => Math.min(1,Math.max(0,n))
  const keyCodes={KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}
  const held=new Set()
  const busy=()=>win.MO_PORTFOLIO.isOpen()||win.document.querySelector('dialog[open], #shared-mow:disabled')
  function keys(){
    const names=new Set(Array.from(held,k=>keyCodes[k]))
    const vx=+names.has('right')-names.has('left')
    const vy=+names.has('down')-names.has('up')
    const len=Math.hypot(vx,vy)||1
    dx=vx/len;dy=vy/len
    const extent=pad.getBoundingClientRect().width*.29
    thumb.style.transform='translate('+dx*extent+'px,'+dy*extent+'px)'
  }
  win.addEventListener('keydown',e=>{
    if(e.defaultPrevented||!(e.code in keyCodes)||e.altKey||e.metaKey||e.ctrlKey||active!==null||busy()||e.target.closest?.('select,textarea,input,button.edition,[contenteditable]'))return
    e.preventDefault()
    if(held.has(e.code))return
    const first=!held.size
    held.add(e.code)
    keys()
    if(first){
      pad.classList.add('held')
      last=win.performance.now()
      frame=win.requestAnimationFrame(tick)
    }
  })
  win.addEventListener('keyup',e=>{
    if(!held.delete(e.code))return
    if(held.size)keys()
    else release()
  })
  function tick(now) {
    if (busy()||(!held.size&&active===null)) return release()
    const speed = Math.min(now-last,40) * .00059 * Math.min(win.innerHeight,900)
    last = now
    if (dx || dy) {
      x = clamp(x + dx*speed/win.innerWidth)
      y = clamp(y + dy*speed/win.innerHeight)
      lawn.dispatchEvent(new win.PointerEvent('pointermove',{bubbles:true,clientX:x*win.innerWidth,clientY:y*win.innerHeight}))
    }
    frame = win.requestAnimationFrame(tick)
  }
  function move(e) {
    if (e.pointerId !== active) return
    const box = pad.getBoundingClientRect(), radius = box.width/2
    const a = e.clientX-box.left-radius, b = e.clientY-box.top-radius
    const len = Math.hypot(a,b), scale = len<5 ? 0 : 1/Math.max(.8*radius,len)
    dx = a*scale
    dy = b*scale
    thumb.style.transform = 'translate('+dx*radius*.58+'px,'+dy*radius*.58+'px)'
  }
  function release(e) {
    if (e?.pointerId != null && e.pointerId !== active) return
    active = null
    held.clear()
    dx=dy=0
    win.cancelAnimationFrame(frame)
    thumb.style.transform = ''
    pad.classList.remove('held')
  }
  function track(e) {
    if (active !== null || !e.isTrusted || e.target.closest?.('#portfolio-shell') || busy()) return
    if(held.size)release()
    x = e.clientX/win.innerWidth
    y = e.clientY/win.innerHeight
  }
  win.addEventListener('pointermove',track)
  win.addEventListener('pointerdown',track)
  pad.onpointerdown = e => {
    if (active !== null || e.button !== 0 || busy()) return
    if(held.size)release()
    active = e.pointerId
    pad.setPointerCapture(active)
    pad.classList.add('held')
    move(e)
    last = win.performance.now()
    frame = win.requestAnimationFrame(tick)
  }
  pad.onpointermove = move
  pad.onpointerup = pad.onpointercancel = pad.onlostpointercapture = release
  win.addEventListener('blur',release)
}

// These controls remain in the original game's document. Each edition still
// receives its own pause, pointer, keyboard and restart events.
function attachDesignControls(doc,edition,design){
 const find=s=>doc.querySelector(s)
 const name=find('[data-play=name]')
 const mode=find('[data-play=mode]')
 const skip=find('[data-play=skip]')
 name.querySelector('small,span')?.remove()
 const maker=document.querySelector('template#game-mark')
 if(maker){
   const logo=doc.createElement('b')
   logo.className='game-mark'
   logo.style.gridRow='1'
   logo.setAttribute('aria-hidden','true')
   logo.append(doc.importNode(maker.content,true))
   name.prepend(logo)
 }
 name.removeAttribute('aria-label')
 name.setAttribute('aria-description','Open portfolio')
 const dest=Shelf.address(location.href)
 dest.searchParams.set('view','portfolio')
 dest.hash=''
 name.href=dest.href
 skip.textContent='Skip mo’ing'
 skip.setAttribute('aria-label','Skip mo’ing and open portfolio')
 if(edition==='3d'){
   // September focuses Skip mo’ing immediately after closing its portfolio. The
   // host then focuses the frame and canvas, briefly blurring a running game.
   // Skip only that intermediate focus. Real tab changes still pause normally.
   doc.defaultView.addEventListener('mo:portfolio',e=>{
     if(e.detail.open||skip.inert)return
     skip.inert=true
     queueMicrotask(()=>{skip.inert=false})
   })
 }
 const instructions=find('#settings p')
 if(instructions){
   const touch=doc.defaultView.matchMedia('(pointer:coarse)').matches
   if(edition==='felt-garden'&&find('#meter[data-inset]')){
     instructions.textContent=touch?
       'Tap the grass or map to move. Drag to steer, or drag higher up to look around. Finish at 90%.':
       'Click the grass or map to move. Steer with WASD or the arrow keys. Drag to look around. Finish at 90%.'
   }else{
     instructions.textContent=(touch?'Drag to steer or tap the grass. Drag higher up to look around.':'Click the grass, or steer with WASD or the arrow keys. Drag to look around.')+' Mow 90% to finish, or choose Skip mo’ing.'
   }
 }
 if(modern)wireProgress(doc)
 const hint=find('[data-play=welcome] h1')
 if(hint && design==='cut')hint.textContent='Mo the lawn!'

}

// The map is already a second steering control in HD. Make that discoverable.
function wireProgress(doc){
 const player=doc.body,touch=doc.defaultView.matchMedia('(pointer:coarse)').matches
 const root=document.documentElement
 const ready=()=>{
   const visible=!player.matches('.preparing,.opening')&&!doc.getElementById('garden')?.hidden&&doc.getElementById('error')?.hidden
   root.toggleAttribute('data-running',!!visible)
 }
 new MutationObserver(ready).observe(player,{attributes:true,attributeFilter:['class']})
 ready()
 const percentage=doc.querySelector('#percent'),map=doc.querySelector('#map')
 if(!map||!percentage)return
 const meter=percentage.closest('#meter'),copy=percentage.parentElement
 // Felt shows its own goal from the first movement.
 if(meter.hasAttribute('data-inset'))return
 const reset=doc.getElementById('start-over')
 reset.title='Start over'
 reset.setAttribute('aria-label','Start over')
 const text=copy.querySelector('span')
 text.className='progress-note'
 const row=doc.createElement('p')
 row.className='progress-value'
 copy.prepend(row);row.append(percentage,' mown')
 const guide=touch?'Tap map to steer':'Click map to steer'
 map.title=guide
 let shown=false,tip
 const target=()=>{
   if(tip)clearTimeout(tip)
   text.textContent='Finish at 90%'
 }
 const offer=()=>{
   if(meter.hidden){shown=false;target();return}
   if(shown)return
   shown=true
   text.textContent=guide
   tip=setTimeout(target,4800)
 }
 map.addEventListener('pointerdown',target,{passive:true})
 new MutationObserver(offer).observe(meter,{attributes:true,attributeFilter:['hidden']})
 offer()
}


function installFinishes(doc){
 if(!doc.documentElement.id)doc.documentElement.id='lawn-skin'
 const all=(q)=>Array.from(doc.querySelectorAll(q))
 const mark=(el,kind)=>{
   if(!el)return
   el.dataset.cap=kind
 }
 for(const b of all('button[data-play=mode],button[data-play=gear],button[data-play=skip],button[data-play=view],#meter #start-over,#arrival-scene #intro-audio'))mark(b,'minor')
 for(const b of all('#settings #resume,#arrival-scene #skip-intro'))mark(b,'main')
 Shelf.paint(doc,Shelf.current)
}

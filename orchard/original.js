import {installMenu} from './menu.js'
// Only the hand-off to the portfolio lives here. The tiles, cursor, scoring,
// joystick, settings, shortcuts and edition picker come from the shipping game.
const frame=document.createElement('iframe')
frame.id='lawn'
frame.title='Lawnmower game — Mo Bashagha'
frame.allow='autoplay; fullscreen'
frame.allowFullscreen=true
const source=new URL('/classic.html',location.origin)
source.search=location.search
for(const key of ['look','lawn','mower'])source.searchParams.delete(key)
source.searchParams.set('gfx','retro')
source.searchParams.set('view','game')
function mount(){
  const doc=frame.contentDocument
  if(!doc||doc.URL==='about:blank'||doc.readyState==='loading')return false
  if(doc.querySelector('link[data-titles]'))return true
  const mode=doc.querySelector('#mode-select')
  const scene=doc.querySelector('#portfolio-scene')
  if(!mode||!scene)return false
  const win=doc.defaultView,edition='retro'
  doc.querySelector('#toast').hidden=true
  const css=doc.createElement('link')
  css.rel='stylesheet'
  css.dataset.titles=''
  css.href='/endtitles/titles.css?v=13'
  const style=doc.createElement('link')
  style.rel='stylesheet'
  style.href='/orchard/menu.css'
  doc.head.append(style)
  css.onload=()=>{
    if(frame.contentDocument!==doc)return
    const root=doc.createElement('div')
    root.id='folio'
    root.style.setProperty('display','none','important')
    const exit=doc.createElement('button')
    exit.type='button'
    exit.className='return'
    exit.onclick=()=>win.MO_PORTFOLIO.hide()
    root.append(exit)
    doc.querySelector('#career-close').textContent='X'
    const picker=installControls(doc,edition,mode)
    doc.body.dataset.june=''
    doc.documentElement.dataset.pixel='june'
    installMenu(doc,[picker],true)
    doc.body.dataset.end=edition
    scene.after(root)
    function sync(){
      const open=doc.body.classList.contains('portfolio-open')
      if(frame.dataset.portfolio===String(open))return
      frame.dataset.portfolio=String(open)
      window.dispatchEvent(new CustomEvent('garden:state',{detail:{open,edition,frame,doc}}))
    }
    new MutationObserver(sync).observe(doc.body,{attributes:true,attributeFilter:['class']})
    sync()
    frame.inert=document.documentElement.dataset.at!=='play'||doc.body.classList.contains('portfolio-open')
    if(!frame.inert)frame.focus({preventScroll:true})
    frame.style.opacity=''
  }
  css.onerror=()=>{frame.style.opacity=''}
  doc.head.append(css)
  return true
}
frame.addEventListener('load',mount)
frame.style.opacity='0'
frame.src=source.href
document.body.append(frame)
const deadline=performance.now()+5000
function early(){
  if(performance.now()>deadline)frame.style.opacity=''
  else if(!mount())requestAnimationFrame(early)
}
requestAnimationFrame(early)
setTimeout(()=>frame.style.opacity='',5000)

// Share the layout while keeping the game's own buttons, shortcuts and state.
function installControls(doc, edition, mode) {
  const win = doc.defaultView, $ = s => doc.querySelector(s)
  const latest = edition === 'photoreal', pixel = edition === 'retro'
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
    $('.instructions p').textContent = 'Drag the joystick, move your cursor or swipe across the lawn to mow.'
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
      : (touch ? 'Drag to steer or swipe the grass' : 'Drag to steer or move your cursor')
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
        if (win.MO_PORTFOLIO.isOpen() || e.target.closest?.('#portfolio-shell')) return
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
  hud.replaceChildren(pad,welcome,meter,bar)
  return picker
}

// The two overhead lawns follow a screen-space pointer. Integrate the stick
// velocity and feed their normal input path, including collision and mowing.
function cursorSteering(win,pad,thumb) {
  const lawn = win.document.querySelector('#grass')
  let x = .5, y = .55, dx = 0, dy = 0, active = null, last, frame
  const clamp = n => Math.min(1,Math.max(0,n))
  function tick(now) {
    if (win.MO_PORTFOLIO.isOpen()) return release()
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
    win.cancelAnimationFrame(frame)
    thumb.style.transform = ''
    pad.classList.remove('held')
  }
  function track(e) {
    if (active !== null || !e.isTrusted || e.target.closest?.('#portfolio-shell') || win.MO_PORTFOLIO.isOpen()) return
    x = e.clientX/win.innerWidth
    y = e.clientY/win.innerHeight
  }
  win.addEventListener('pointermove',track)
  win.addEventListener('pointerdown',track)
  pad.onpointerdown = e => {
    if (active !== null || e.button !== 0) return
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

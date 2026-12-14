// The game runs from its real URL. Only its presentation inside this page changes.
const frame = document.createElement('iframe')
frame.title = 'Mo the lawn — Mo Bashagha'
frame.allow = 'autoplay; fullscreen'
frame.allowFullscreen = true
const route = new URL(location.href)
const gfx = route.searchParams.get('gfx')
const source = new URL(gfx === '3d' ? '/simulator.html' :
  ['retro','ultra'].includes(gfx) ? '/classic.html' : '/', location.origin)
source.search = route.search
source.hash = route.hash
if (source.hash === '#work') source.searchParams.set('view','portfolio')

const modeContents = '<span></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>'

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
  const current = new URL(doc.URL)
  const edition = current.pathname === '/simulator.html' ? '3d' :
    current.pathname === '/classic.html' ? (doc.body.classList.contains('ultra') ? 'ultra' : 'retro') : 'photoreal'
  const retro = edition === 'retro'
  const css = doc.createElement('link')
  css.rel = 'stylesheet'
  css.dataset.titles = ''
  css.href = new URL('titles.css?v=7',import.meta.url).href
  css.onload = () => {
    const root = doc.createElement('main')
    root.id = 'folio'
    root.setAttribute('aria-labelledby','portfolio-title')
    root.innerHTML = `
      <div class="rail">
        <svg class="daisy" viewBox="-20 -20 40 40" aria-hidden="true">
          ${Array.from({length:12},(_,i)=>'<ellipse cy="-12.5" rx="2.65" ry="6.7" transform="rotate('+i*30+')"/>').join('')}
          <circle r="5.5" fill="#ffbf30"/>
        </svg>
        <label class="picker"></label>
        <button class="return" type="button">Mow again</button>
      </div>
      <div class="mast"><p class="role"></p></div>
      <div class="credits" role="navigation" aria-label="Work and contact"></div>`
    const find = s => root.querySelector(s)
    const picker = mode.cloneNode(true)
    picker.id = 'edition-choice'
    picker.selectedIndex = mode.selectedIndex
    find('.picker').innerHTML = modeContents
    if (retro) find('.picker svg').replaceWith($('.mode-picker svg').cloneNode(true))
    find('.picker span').textContent = picker.selectedOptions[0].textContent
    find('.picker').append(picker)
    picker.onchange = () => {
      const value = picker.value
      picker.selectedIndex = mode.selectedIndex
      // Use the game's destination map but stay in the titles view.
      const target = mode.id === 'mode' ? new URL(value || '/',doc.baseURI) :
        new URL(Array.from(doc.querySelectorAll('[data-mode]')).find(a=>a.dataset.mode===value).href)
      target.searchParams.set('view','portfolio')
      // Each edition opens as its own entry, including on browser Back.
      const next = new URL(location.href)
      next.search = target.search
      if (target.pathname.endsWith('/simulator.html')) next.searchParams.set('gfx','3d')
      next.hash = ''
      location.assign(next)
    }
    const back = find('.return')
    back.onclick = () => $('#work') ? $('#work').click() : win.MO_PORTFOLIO.hide()
    const role = $('.portfolio-meta span')?.textContent.trim()
    const company = $('.portfolio-summary strong')?.textContent.trim()
    find('.role').textContent = role && company ? role[0]+role.slice(1).toLowerCase()+' at '+company :
      $('.portfolio-summary')?.textContent
    if (retro) {
      find('.mast').insertAdjacentHTML('afterbegin','<canvas aria-hidden="true" class="bitmap" width="102" height="39"></canvas>')
      root.insertAdjacentHTML('afterbegin','<canvas aria-hidden="true" class="meadow" width="152" height="266"></canvas>')
      drawPixels(find,win,name.textContent.trim())
    }
    find('.mast').prepend(name)
    find('.credits').append(work,...links)
    for (const link of links) if(link.protocol==='https:') {
      link.target='_blank'
      link.rel='noopener noreferrer'
    }
    if (!retro) {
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
      $('#career-dialog .k').prepend(find('.daisy').cloneNode(true))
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
        for (const [id,text] of [['view','Wide camera'],['audio','Mower sound']]) {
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
    installControls(doc,edition,mode)
    doc.body.dataset.end = edition
    scene.after(root)
    function sync() {
      const open = doc.body.classList.contains('portfolio-open')
      const addr = new URL(location.href)
      if (edition === 'photoreal') addr.searchParams.delete('gfx')
      else addr.searchParams.set('gfx',edition)
      if (open && current.searchParams.get('view')==='portfolio') addr.searchParams.set('view','portfolio')
      else if (!open && addr.searchParams.get('view')==='portfolio') addr.searchParams.delete('view')
      addr.hash = dialog.open ? 'work' : ''
      if (addr.href!==location.href) history.replaceState(null,'',addr)
      document.title = doc.title
    }
    const observer = new MutationObserver(sync)
    observer.observe(doc.body,{attributes:true,attributeFilter:['class']})
    observer.observe(dialog,{attributes:true,attributeFilter:['open']})
    sync()
    if (!dialog.open && doc.body.classList.contains('portfolio-open')) name.focus({preventScroll:true})
    else if (!dialog.open) frame.focus({preventScroll:true})
    frame.style.opacity = ''
  }
  css.onerror = () => frame.style.opacity = ''
  doc.head.append(css)
  return true
}
frame.addEventListener('load',mount)
if (source.searchParams.get('view')==='portfolio') frame.style.opacity = '0'
frame.src = source.href
document.body.append(frame)
// Start applying the style before the film and game assets finish loading.
const deadline = performance.now()+5000
function early() {
  if (performance.now()>deadline) frame.style.opacity = ''
  else if (!mount()) requestAnimationFrame(early)
}
requestAnimationFrame(early)
setTimeout(()=>frame.style.opacity='',5000)

function drawPixels(find,win,displayName) {
  const ctx = s=>find(s).getContext('2d')
  const letters={
   M:[17,27,31,21,17,17,17],O:[14,17,17,17,17,17,14],B:[30,17,17,30,17,17,30],
   A:[14,17,17,31,17,17,17],S:[15,16,16,14,1,1,30],H:[17,17,17,31,17,17,17],G:[15,16,16,23,17,17,14]
  }
  const title=ctx('.bitmap')
  function type(word,y,s){
   for(let z=0;z<3;z++){
    Array.from(word).forEach((ch,j)=>{
     letters[ch].forEach((row,k)=>{
      for(let i=0;i<5;i++)if(row & 16>>i){
       const x=(102-(6*word.length-1)*s)/2+(6*j+i)*s
       title.fillStyle=['#204641','#204641','#fffbc9'][z]
       const o=z===2?0:1
       title.fillRect(x-o,y+k*s-o+(z===0?1:0),s+2*o,s+2*o)
      }
     })
    })
   }
  }
  const words=displayName.toUpperCase().split(/\s+/)
  if(words.length===2 && words.every(word=>word.length<=8 && Array.from(word).every(ch=>letters[ch]))){
    type(words[0],1,2)
    type(words[1],21,2)
  }else{
    find('.bitmap').remove()
    find('.mast').classList.add('text-only')
  }
  function drawLawn(c){
   let seed=9422
   function random(n){seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
   function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
   function disk(x,y,r,col){for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));rect(x-w,y+j,2*w+1,1,col)}}
   rect(0,0,152,175,'#9adaff')
   for(const [x,y,w] of [[11,25,7],[129,6,5],[140,33,7],[18,92,11],[111,96,8],[57,101,4]]){
    for(let i=-1;i<=1;i++)disk(x+i*w,y-2,w-Math.abs(i)*3,'#fffef1')
    rect(x-2*w,y,4*w,5,'#fffef1');rect(x-2*w+3,y+5,4*w-5,2,'#d7f2f9')
   }
   for(let x=0;x<152;x++){
    let y=116+Math.round(7*Math.sin(x/21)+5*Math.sin(x/9))
    rect(x,y,1,30,'#68b5a3')
   }
   for(let x=-6;x<166;x+=5+random(8)){
    let y=127-random(9)
    disk(x,y,8,'#237253');disk(x-2,y-3,6,'#55a950');disk(x-3,y-6,3,'#95c958')
   }
   rect(0,130,152,136,'#98cf50')
   for(let i=0;i<2;i++){
    c.save()
    if(i){c.translate(152,0);c.scale(-1,1)}
    rect(8,104,4,36,'#64403a')
    for(let j=0;j<15;j++){
     let x=random(24),y=105+random(18)-.55*x
     disk(x,y,9,'#1a624a');disk(x-2,y-4,9,'#348e4f');disk(x-3,y-7,6,'#69bb4c')
    }
    c.restore()
   }
   for(let x=0;x<152;x++){
    let y=134+random(4)
    rect(x,y,1,4,'#61a844')
    rect(x,157+random(7),1,56,'#5ba63e')
    rect(x,182+random(5),1,85,'#28794b')
    rect(x,234+random(6),1,40,'#135338')
   }
   for(let i=0;i<390;i++){
    let x=random(152),y=142+random(100)
    rect(x,y,2,1,y<183?'#7ebd46':'#358754')
   }
   for(let i=0;i<63;i++){
    let x=random(152),y=132+random(8)
    if(x>38&&x<111)continue
    rect(x,y,1,4,'#275c3e')
    const p=['#f8eac0','#ff956d','#ffcc49','#f681a6'][i%4]
    rect(x-1,y,3,1,p);rect(x,y-1,1,3,p)
   }
   rect(44,165,64,2,'#368442')
   const colors={k:'#283030',h:'#492d26',l:'#714532',w:'#fffdf0',g:'#c4d9d0',s:'#c48656',b:'#865132',r:'#ec3f28',a:'#fd9f6e'}
   function sprite(x,y,rows){rows.forEach((line,j)=>Array.from(line).forEach((v,i)=>{if(colors[v])rect(x+i*2,y+j*2,2,2,colors[v])}))}
   sprite(44,115,['....hhh....','...hllhh...','..hllhhhh..','..hlhhhss..','..hhhhssks.','..hlhhsss..','..hhhhlhh..','..hhhwsh...','..hwwww....','..gwwwww...','..gwwgwwss.','..gwwgg.sss','..gwwwg...s','..gwwwg....','..wwwww....','..bbbbb....','..blbbl....','..bl.blb...','.bl..bbl...','.bl...bl...','bl....bl...','bl.....bl..','ll.....ll..','wwg....wwg.','wwww...wwww'])
   sprite(66,139,['kk................','.gk...............','..gk..............','...gk.............','....gk............','.....kk...kkkkk...','......kkkkkkkkkk..','......rrrrrrrrrrr.','......raaaaaaaaara','......kkkrrrrrkkk.','.....kgggkkkkkgggk','.....kgkgk...kgkgk','......kkk.....kkk.'])
  }
  drawLawn(ctx('.meadow'))
  function resizeLawn(){
   const scene=find('.meadow'), width=Math.max(152,Math.round(266*win.innerWidth/win.innerHeight))
   if(scene.width===width)return
   const ref=document.createElement('canvas');ref.width=152;ref.height=266;drawLawn(ref.getContext('2d'))
   scene.width=width
   const c=scene.getContext('2d'), start=Math.floor((width-152)/2)
   c.imageSmoothingEnabled=false
   c.drawImage(ref,start,0)
   // Extend only the scenery, keeping the original, square player pixels in the centre.
   for(let side=0;side<2;side++){
    c.save()
    if(side){c.translate(width,0);c.scale(-1,1)}
    const margin=side?width-152-start:start
    for(let x=0;x<margin;x++){
     const k=(margin-1-x)%84
     const sample=k<42?k:83-k
     c.drawImage(ref,side?151-sample:sample,0,1,266,x,0,1,266)
    }
    c.restore()
   }
  }
  resizeLawn()
  win.addEventListener('resize',resizeLawn)
}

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
  const picker = doc.createElement('label')
  picker.innerHTML = modeContents
  if (pixel) picker.querySelector('svg').replaceWith($('.mode-picker svg').cloneNode(true))
  picker.firstChild.textContent = mode.selectedOptions[0].textContent
  picker.append(mode)
  mode.setAttribute('aria-label','Garden edition')
  if (latest) {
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
    if (pixel && touch) welcome.lastChild.textContent = 'Drag or swipe to mow'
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

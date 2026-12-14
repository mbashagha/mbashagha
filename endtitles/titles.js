// The game runs from its real URL. Only its presentation inside this page changes.
const frame = document.createElement('iframe')
frame.title = 'Mo the lawn — Mo Bashagha'
frame.allow = 'autoplay; fullscreen'
frame.allowFullscreen = true
const route = new URL(location.href)
const gfx = route.searchParams.get('gfx')
// The root now hosts this shell. Load the game directly to avoid nesting it.
const source = new URL(['3d','simulator','summer','cinema'].includes(gfx) ? '/simulator.html' :
  ['retro','ultra'].includes(gfx) ? '/classic.html' : '/play/', location.origin)
source.search = route.search
source.hash = route.hash
if (source.hash === '#work') source.searchParams.set('view','portfolio')

const modeContents = '<span></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>'

// Both triggers use the same dialog. Keep the original select in the game for
// its internal state, but navigate the outer page so bookmarks keep working.
function installSwitcher(doc, edition, game, titles) {
  const win = doc.defaultView
  const labels = {retro:'8-bit', photoreal:'HD', '3d':'HD Sept ‘26', ultra:'HD June ‘26'}
  const archived = edition === '3d' || edition === 'ultra'
  const menu = doc.createElement('dialog')
  menu.id = 'game-switcher'
  menu.setAttribute('aria-label','Choose a game')
  const tick = '<svg class="tick" aria-hidden="true" viewBox="0 0 16 16"><path d="m2.5 8 3.5 3.5 7.5-7.5"/></svg>'
  const choice = key => '<a data-game-choice="'+key+'"'+(edition===key?' aria-current="true"':'')+'>'+
    labels[key]+(edition===key?tick:'')+'</a>'
  menu.innerHTML = choice('retro') + choice('photoreal') +
    '<button type="button" aria-expanded="false" aria-controls="older-games">Archived Games'+
    '<svg class="expand" aria-hidden="true" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button>'+
    '<div id="older-games" hidden>'+choice('3d')+choice('ultra')+'</div>'
  doc.body.append(menu)
  const toggle = menu.querySelector('button')
  if(archived)toggle.classList.add('has-current')
  const older = menu.querySelector('#older-games')
  const choices = menu.querySelectorAll('a')
  let trigger
  function expand(show) {
    toggle.setAttribute('aria-expanded',String(show))
    older.hidden = !show
    if(show)older.lastElementChild.scrollIntoView({block:'nearest'})
  }
  toggle.onclick = () => expand(older.hidden)
  function position() {
    if(!menu.open)return
    const rect = trigger.getBoundingClientRect()
    const top = Math.round(rect.bottom) + 8
    menu.style.top = top+'px'
    menu.style.right = Math.max(12, Math.min(win.innerWidth-menu.offsetWidth-12, Math.round(win.innerWidth-rect.right)))+'px'
    menu.style.maxHeight = 'calc(100dvh - '+(top+10)+'px - env(safe-area-inset-bottom))'
  }
  function open(button) {
    trigger = button
    expand(false)
    for(const link of choices) {
      const dest = new URL(location.href)
      dest.hash = ''
      dest.search = ''
      const key = link.dataset.gameChoice
      if(key!=='photoreal')dest.searchParams.set('gfx',key)
      dest.searchParams.set('view',trigger===titles?'portfolio':'game')
      link.href = dest.href
      link.target = '_parent'
    }
    trigger.setAttribute('aria-expanded','true')
    menu.showModal()
    position()
    menu.scrollTop = 0
    const active = archived ? toggle : menu.querySelector('[aria-current]')
    active.focus({preventScroll:true})
  }
  for(const button of [game,titles]){
    button.innerHTML = modeContents
    if(edition==='retro')button.querySelector('svg').replaceWith(doc.querySelector('.mode-picker svg').cloneNode(true))
    button.firstChild.textContent = edition==='retro'?'8-bit':'HD'
    button.setAttribute('aria-label','Switch game, current game '+labels[edition])
    button.setAttribute('aria-haspopup','dialog')
    button.setAttribute('aria-expanded','false')
    button.setAttribute('aria-controls',menu.id)
    button.onclick = event => {
      menu.toggleAttribute('data-pointer',event.detail>0)
      open(button)
    }
  }
  menu.addEventListener('close',()=>{
    trigger.setAttribute('aria-expanded','false')
    trigger.focus({preventScroll:true})
  })
  menu.onclick = event => {
    if(event.target.closest('a')){
      if(event.target.closest('[aria-current]'))event.preventDefault()
      menu.close()
    } else if(event.target===menu) {
      const r = menu.getBoundingClientRect()
      if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)menu.close()
    }
  }
  // The overhead games listen for pointer movement anywhere in the window.
  for(const type of ['pointermove','pointerdown'])menu.addEventListener(type,e=>e.stopPropagation())
  win.addEventListener('keydown',e=>{
    if(!menu.open)return
    menu.removeAttribute('data-pointer')
    e.stopPropagation()
    const items = [...menu.querySelectorAll('a,button')].filter(el=>el.getClientRects().length)
    const index = items.indexOf(doc.activeElement)
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault()
      items[(index+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
    } else if(e.key==='ArrowRight' && doc.activeElement===toggle){
      e.preventDefault()
      expand(true)
      older.firstElementChild.focus()
    } else if(e.key==='ArrowLeft' && !older.hidden){
      e.preventDefault()
      expand(false)
      toggle.focus()
    } else if(e.key===' ' && doc.activeElement.matches('a')){
      e.preventDefault()
      doc.activeElement.click()
    }
  },true)
  win.addEventListener('resize',position)
  win.addEventListener('pagehide',()=>menu.close())
}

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
  if (retro) $('#toast').hidden = true
  const css = doc.createElement('link')
  css.rel = 'stylesheet'
  css.dataset.titles = ''
  css.href = new URL('titles.css?v=13',import.meta.url).href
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
        <button type="button" class="picker"></button>
        <button class="return" type="button">Mow again</button>
      </div>
      <div class="mast"><p class="role"></p></div>
      <div class="credits" role="navigation" aria-label="Work and contact"></div>`
    const find = s => root.querySelector(s)
    const back = find('.return')
    back.onclick = () => $('#work') ? $('#work').click() : win.MO_PORTFOLIO.hide()
    const role = $('.portfolio-meta span')?.textContent.trim()
    const company = $('.portfolio-summary strong')?.textContent.trim()
    find('.role').textContent = role && company ? role[0]+role.slice(1).toLowerCase()+' at '+company :
      $('.portfolio-summary')?.textContent
    let meadowActive
    if (retro) {
      find('.mast').insertAdjacentHTML('afterbegin','<canvas aria-hidden="true" class="bitmap" width="102" height="39"></canvas>')
      root.insertAdjacentHTML('afterbegin','<canvas aria-hidden="true" class="meadow" width="152" height="266"></canvas>')
      meadowActive = drawPixels(find,win,name.textContent.trim())
    }
    find('.mast').prepend(name)
    find('.credits').append(work,...links)
    for (const link of links) if(link.protocol==='https:') {
      link.target='_blank'
      link.rel='noopener noreferrer'
    }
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
    const gamePicker = installControls(doc,edition,mode)
    installSwitcher(doc,edition,gamePicker,find('.picker'))
    doc.body.dataset.end = edition
    scene.after(root)
    function sync() {
      const open = doc.body.classList.contains('portfolio-open')
      meadowActive?.(open && !dialog.open)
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
if (gfx==='retro' || source.searchParams.get('view')==='portfolio') frame.style.opacity = '0'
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
  return animateMeadow(find('.meadow'),win)
}

// All coordinates are whole pixels in the same 266-row grid as the title art.
// Only the ground at the mower's depth tracks the full speed of each footstep.
function animateMeadow(canvas,win) {
  const doc = win.document
  const screen = canvas.getContext('2d',{alpha:false})
  const motion = win.matchMedia('(prefers-reduced-motion: reduce)')
  const fps = 16
  const sky = '#9adaff'
  let width, center, garden, turf, visible = false, timer, lastTime, elapsed = 0
  function layer(w,h) {
    const el = doc.createElement('canvas')
    el.width=w
    el.height=h
    return el.getContext('2d')
  }
  function box(c,x,y,w,h,color) {
    c.fillStyle=color
    c.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function disk(c,x,y,r,color) {
    for(let j=-r;j<=r;j++){
      const n=Math.round(Math.sqrt(r*r-j*j))
      box(c,x-n,y+j,2*n+1,1,color)
    }
  }
  function rebuild() {
    width=canvas.width=Math.max(152,Math.round(266*win.innerWidth/win.innerHeight))
    center=Math.floor(width/2)
    screen.imageSmoothingEnabled=false
    garden=layer(width,266)
    turf=layer(256,28)
    let seed=9422
    const random=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
    // Generate a continuous horizon on wide screens. Keep the centre open.
    for(let x=0;x<width;x++){
      const a=x-center+76
      box(garden,x,116+7*Math.sin(a/21)+5*Math.sin(a/9),1,30,'#68b5a3')
    }
    for(let x=-6;x<width+8;x+=6+random(7)){
      const y=126-random(7)
      disk(garden,x,y,8,'#237253')
      disk(garden,x-2,y-3,6,'#55a950')
      disk(garden,x-3,y-7,4,'#95c958')
    }
    box(garden,0,130,width,136,'#98cf50')
    for(const direction of [-1,1]){
      for(let d=66;d<center+30;d+=54+random(42)){
        const trunk=center+d*direction
        box(garden,trunk-2,104,4,36,'#64403a')
        for(let j=0;j<15;j++){
          const offset=random(25)
          const x=trunk+(offset-10)*-direction,y=105+random(18)-.55*offset
          disk(garden,x,y,9,'#1a624a')
          disk(garden,x-2,y-4,9,'#348e4f')
          disk(garden,x-3,y-7,6,'#69bb4c')
        }
      }
    }
    for(let x=0;x<width;x++){
      box(garden,x,134+random(4),1,4,'#61a844')
      box(garden,x,156,1,36,'#5ba63e')
      box(garden,x,182+random(5),1,85,'#28794b')
      box(garden,x,234+random(6),1,40,'#135338')
    }
    for(let i=0;i<width*2;i++){
      const x=random(width),y=142+random(100)
      if(y<156||y>185)box(garden,x,y,2,1,y<156?'#7ebd46':'#358754')
    }
    for(let i=0;i<width*.42;i++){
      const x=random(width),y=132+random(8)
      if(Math.abs(x-center)<37)continue
      box(garden,x,y,1,4,'#275c3e')
      const p=['#f8eac0','#ff956d','#ffcc49','#f681a6'][i%4]
      box(garden,x-1,y,3,1,p)
      box(garden,x,y-1,1,3,p)
    }
    for(let x=0;x<256;x++){
      box(turf,x,0,1,2+random(6),'#98cf50')
      if(random(3)===0)box(turf,x,10+random(15),2,1,'#7ebd46')
    }
    paint(motion.matches?0:Math.floor(elapsed*fps))
  }

  function cloud(x,y,w) {
    for(let i=-1;i<=1;i++)disk(screen,x+i*w,y-2,w-Math.abs(i)*3,'#fffef1')
    box(screen,x-2*w,y,4*w,5,'#fffef1')
    box(screen,x-2*w+3,y+5,4*w-5,2,'#d7f2f9')
  }
  function clouds(t) {
    // Wrap each band entirely offscreen and leave clear sky behind the job title.
    for(let x=(center-37+Math.floor(t*2.5))%184-184;x<width+25;x+=184){
      cloud(x,10,7)
      cloud(x+112,5,5)
    }
    for(let x=(center-58+Math.floor(t*1.5))%208-208;x<width+25;x+=208){
      cloud(x,100,10)
      cloud(x+39,101,4)
      cloud(x+94,101,8)
      cloud(x+161,99,6)
    }
  }

  const palette={k:'#283030',h:'#492d26',l:'#714532',w:'#fffdf0',g:'#c4d9d0',s:'#c48656',
    b:'#865132',r:'#ec3f28',a:'#fd9f6e',m:'#493640',f:'#765052',n:'#ffa49a',d:'#132a30'}
  function sprite(x,y,rows,unit=2) {
    rows.forEach((line,j)=>{
      for(let i=0;i<line.length;i++){
        const color=palette[line[i]]
        if(color)box(screen,x+i*unit,y+j*unit,unit,unit,color)
      }
    })
  }
  const gardener=[
    '....hhh....','...hllhh...','..hllhhhh..','..hlhhhss..','..hhhhssks.',
    '..hlhhsss..','..hhhhlhh..','..hhhwsh...','..hwwww....','..gwwwww...',
    '..gwwgwwss.','..gwwgg.sss','..gwwwg...s','..gwwwg....','..wwwww....','..bbbbb....'
  ]
  const mower=[
    'kk................','.gk...............','..gk..............','...gk.............',
    '....gk............','.....kk...kkkkk...','......kkkkkkkkkk..','......rrrrrrrrrrr.',
    '......raaaaaaaaara','......kkkrrrrrkkk.','.....kgggkkkkkgggk','.....kgkgk...kgkgk',
    '......kkk.....kkk.'
  ]
  // Ankle and knee offsets, in two-pixel steps. During the planted half of
  // each stride the foot travels one screen pixel per tick, exactly like the turf.
  const stride=[
    [6,0,3,0],[4,0,3,0],[2,0,2,-1],[0,0,1,-1],[-2,0,0,0],[-4,0,-1,0],
    [-6,0,-2,0],[-6,-2,0,-1],[-4,-4,3,-2],[0,-4,5,-2],[3,-3,5,-2],[5,-1,4,-1]
  ]
  function leg(x,phase,bob,near) {
    const start=stride[Math.floor(phase/2)]
    const next=stride[(Math.floor(phase/2)+1)%12]
    const [ax,ay,kx,ky]=phase%2?start.map((v,i)=>Math.round((v+next[i])/2)):start
    const ankle=x+ax,knee=x+kx
    const shade=near?'#74412a':'#603724',lit=near?'#965534':'#79452d'
    function segment(x0,y0,x1,y1){
      for(let y=y0;y<=y1;y++){
        const left=Math.round(x0+(x1-x0)*(y-y0)/(y1-y0))-2
        box(screen,left,y,4,1,shade)
        box(screen,left+2,y,2,1,lit)
      }
    }
    segment(x+Math.round(ax/3),145+bob,knee,152+ky)
    segment(knee,152+ky,ankle,161+ay)
    const shoe=near?palette.w:palette.g
    box(screen,ankle-2,161+ay,5,4,shoe)
    box(screen,ankle+3,163+ay,3,2,shoe)
  }
  function mow(frame) {
    const phase=Math.floor(frame/2)%12
    const bob=[0,1,0,-1,-1,0][phase%6]
    const x=center-32
    box(screen,x-1,165,65,2,'#368442')
    leg(x+9,(frame+12)%24,bob,false)
    leg(x+9,frame%24,bob,true)
    sprite(x,115+bob,gardener)
    if(frame%83===35)box(screen,x+16,123+bob,2,1,palette.s)
    // The wheels stay grounded while the shoulders move around the grip.
    box(screen,x+21,138+bob,3,3,palette.s)
    sprite(x+22,139,mower)
    for(const hub of [x+36,x+52]){
      const angle=frame/5
      box(screen,hub-1+3*Math.cos(angle),159+3*Math.sin(angle),2,2,'#748982')
    }
    for(let i=0;i<4;i++){
      const a=((frame+i*7)%19)/11
      if(a<1)box(screen,x+33-10*a,161-(5+i)*4*a*(1-a),2,1,i%2?'#ceeb72':'#438432')
    }
  }
  function swallows(frame){
    const tick=frame%(fps*24)-fps*2
    if(tick<0||tick>fps*8)return
    for(let i=0;i<3;i++){
      const f=tick-i*9
      const x=Math.round((width+22)*f/(fps*6))-11
      const y=Math.round(97+[0,5,-3][i]+4*Math.sin(f*.07+i))
      const up=[-2,-1,0,1,0,-1,-2,-2][Math.floor((frame+i*4)/2)%8]
      box(screen,x-1,y,3,1,'#284455')
      for(const side of [-1,1]){
        box(screen,x+2*side,y+Math.round(up/2),1,1,'#284455')
        box(screen,x+3*side-(side<0?1:0),y+up,2,1,'#284455')
      }
    }
  }
  const mole=[
    '....mmmm....','..mmffffmm..','.mfmffffmfm.','.mffffffffm.',
    'mffdwffwdffm','mffddffddffm','mfffwwwwfffm','mmfwwnnwwfmm',
    '.mmwwwwwwmm.','.mmmmddmmmm.','..mmmmmmmm..'
  ]
  function visitor(frame){
    const age=frame%(fps*20)-fps*9
    if(age<0||age>=fps*4)return
    // The mound appears just below the cut strip, clear of the mower and links.
    const side=width>=266||Math.floor(frame/(fps*20))%2===0?1:-1
    const x=center+side*Math.min(57,Math.round(width*.30)),y=194
    const rise=Math.min(1,age/7,(63-age)/7)
    const height=Math.round(11*Math.max(0,Math.min(1,(age-7)/7,(55-age)/6)))
    const radius=Math.round(10*rise)
    box(screen,x-radius,y,radius*2,2,'#155238')
    box(screen,x-radius+1,y-1,Math.max(0,radius*2-2),2,'#67432b')
    if(!height)return
    screen.save()
    screen.beginPath()
    screen.rect(x-8,y-15,16,15)
    screen.clip()
    const top=y-height+(age>30&&age<34?1:0)
    sprite(x-6,top,mole,1)
    if(age===24||age===25||age===42){
      for(const dx of [-3,1])box(screen,x+dx,top+4,2,1,palette.f)
    }
    screen.restore()
    for(const sign of [-1,1]){
      box(screen,x+sign*7-2,y-2,4,2,'#956343')
      if(height>7)box(screen,x+sign*4-1,y-1,3,2,'#eeb298')
    }
  }
  function paint(frame){
    box(screen,0,0,width,139,sky)
    clouds(frame/fps)
    swallows(frame)
    screen.drawImage(garden.canvas,0,0)
    for(let x=-(frame%256);x<width;x+=256)screen.drawImage(turf.canvas,x,156)
    mow(frame)
    visitor(frame)
  }
  function tick(){
    const now=win.performance.now()
    elapsed+=Math.min(0.2,(now-lastTime)/1000)
    lastTime=now
    paint(Math.floor(elapsed*fps))
    timer=win.setTimeout(tick,1000/fps)
  }
  function refresh(){
    win.clearTimeout(timer)
    if(!visible||doc.hidden)return
    if(motion.matches){paint(0);return}
    lastTime=win.performance.now()
    tick()
  }
  motion.addEventListener('change',refresh)
  doc.addEventListener('visibilitychange',refresh)
  win.addEventListener('resize',rebuild)
  rebuild()
  return active=>{
    if(visible===active)return
    visible=active
    refresh()
  }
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

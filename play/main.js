import * as T from 'three';
import {loadActor} from './actor.js?v=85';
import {loadMower} from './mower.js';
import {createTurf} from './turf.js?v=87';
import {start,step,bounds,deck,confine,clamp} from './drive.js?v=87';

const el=id=>document.getElementById(id), canvas=el('garden'), query=new URLSearchParams(location.search);
const film=window.gardenFilm;
const mobile=matchMedia('(pointer:coarse)').matches, reduced=film.reduced;
const width=bounds.maxX-bounds.minX,depth=bounds.maxZ-bounds.minZ;
const storage=film.storage;
let player=start(), target=null, pointer=null, keys=new Set(), game=null, moved=false;
let reveal=0,finished=false, open=false, wide=reduced, time=0, dirty=false, lastSave=0, frames=[], last=0;
let sweep=null;
const mowAll=el('mow-all');
function startSweep(){
  if(!game||paused()||reveal||finished||sweep)return;
  // Save manual progress once. Don't store an intermediate sweep if
  // the tab is closed or the user switches to a different edition.
  stop();persist();moved=true;
  sweep={elapsed:0,col:0};
  mowAll.disabled=true;
  canvas.focus({preventScroll:true});
  game.nextHUD=0;
}
function advanceSweep(dt,instant=false){
  const cols=game.turf.mask.image.width;
  sweep.elapsed+=dt;
  const t=instant||reduced?1:Math.min(1,sweep.elapsed/1.2);
  const end=Math.floor(cols*t);
  game.turf.finishColumns(sweep.col,end);
  sweep.col=end;
  if(t>=1){
    sweep=null;game.nextHUD=0;dirty=true;
  }
}
mowAll.onclick=startSweep;
addEventListener('mo:mow-all',startSweep);
const paused=()=>opening||open||el('settings').open||document.hidden;
const intro=el('arrival-scene'),arrival=el('arrival');
let opening=false,landing=false,introTimer,attempt=0;
const saved=film.saved;
const introAudio=el('intro-audio'),autoIntro=el('autoplay-intro');
const introKey=film.pref;
autoIntro.checked=film.auto;
autoIntro.onchange=()=>{
  try{localStorage.setItem(introKey,autoIntro.checked?'on':'off')}catch{}
};
if(reduced)autoIntro.parentElement.hidden=true;
// Use a separate preference for film sound, so a viewer can hear the score
// without starting the gameplay motor. A new page always opens muted.
introAudio.onclick=e=>{
  e.stopPropagation();
  arrival.muted=!arrival.muted;
  introAudio.setAttribute('aria-pressed',String(!arrival.muted));
};


function releaseIntro(){
  intro.hidden=true;
  arrival.removeAttribute('poster');
  arrival.removeAttribute('src');
  arrival.load();
}
function endIntro(complete=false){
  if(!opening)return;
  opening=false;
  attempt++;
  clearTimeout(introTimer);
  arrival.pause();
  document.body.classList.remove('opening');
  intro.inert=true;
  canvas.inert=open;
  if(!open)canvas.focus({preventScroll:true});
  last=0;
  if(complete&&!reduced){
    landing=true;
    introTimer=setTimeout(releaseIntro,580);
  }else{
    releaseIntro();
    if(game)game.snap=true;
  }
}
function startIntro(initial=false){
  clearTimeout(introTimer);
  stop();
  landing=false;
  opening=true;
  document.body.classList.add('opening');
  canvas.inert=true;
  intro.inert=intro.hidden=false;
  if(game)game.snap=true;
  arrival.classList.remove('settling');
  intro.style.removeProperty('--take');
  arrival.muted=introAudio.getAttribute('aria-pressed')!=='true';
  if(!initial){
    const portrait=innerWidth/innerHeight<=.75;
    arrival.classList.toggle('portrait-source',portrait);
    arrival.poster=film.poster;
    arrival.src=film.source(portrait);
  }
  if(arrival.error){endIntro();return}
  intro.classList.add('buffering');
  playIntro(initial);
}
function playIntro(buffer=false){
  if(document.hidden||arrival.ended)return;
  const ticket=++attempt;
  // A declined autoplay, network stall or missing decoder must never block play.
  clearTimeout(introTimer);
  const start=performance.now();
  let priorBuffer=0,lastGrowth=start,readySince=null,idleSince=null;
  function begin(){
    if(!opening||ticket!==attempt)return;
    // A little headroom avoids starting on the first decoded frame while
    // meshes and the grass plate still compete for bandwidth. Some mobile
    // decoders wait for play() before preloading, so bound the wait.
    const headroom=arrival.buffered.length?arrival.buffered.end(0)-arrival.currentTime:0;
    const now=performance.now();
    if(headroom>priorBuffer+.02){priorBuffer=headroom;lastGrowth=now}
    if(arrival.readyState!==4)readySince=null;
    else readySince??=now;
    // A paused portrait stream can stop growing after just eight frames.
    // When the range is missing or shorter, require a sustained prediction
    // of uninterrupted playback before accepting the paused preload.
    const portrait=arrival.classList.contains('portrait-source');
    // Wide shots need more data per frame while the scene downloads.
    const capped=now-lastGrowth>=(portrait?360:780);
    const enough=arrival.readyState===4&&(
      film.light?headroom>=1.9:capped&&(headroom>=(portrait?.30:.45)||now-readySince>=960)
    );
    // Some iOS decoders fetch only metadata until play(). Waiting for
    // buffered frames there adds the whole timeout without loading a byte.
    // Leave active downloads alone and wait for GPU setup to finish.
    const idle=arrival.readyState===1&&arrival.networkState===1&&!arrival.buffered.length;
    idleSince=idle?(idleSince??now):null;
    const needsPlay=idle&&now-idleSince>=240&&canvas.dataset.ready==='true';
    if(buffer&&!needsPlay&&!enough&&headroom<(film.light?2.6:portrait?1.55:1.85)&&now-start<2600){
      introTimer=setTimeout(begin,60);
      return;
    }
    introTimer=setTimeout(()=>endIntro(),4000);
    arrival.play().catch(()=>{if(ticket===attempt)endIntro()});
  }
  begin();
}
document.addEventListener('visibilitychange',()=>{
  if(!opening)return;
  if(document.hidden){
    ++attempt;
    clearTimeout(introTimer);
    arrival.pause();
  }else playIntro();
});
arrival.ontimeupdate=()=>{
  if(opening&&arrival.duration-arrival.currentTime<=3)arrival.classList.add('settling');
};
arrival.onwaiting=()=>{if(opening)intro.classList.add('buffering')};
arrival.onplaying=()=>{
  intro.classList.remove('buffering');
  if(!opening||document.hidden)return;
  clearTimeout(introTimer);
  // A healthy film can take longer than the former seven-second deadline.
  // Watch actual playback progress so a stalled decoder still releases control.
  let lastTime=arrival.currentTime;
  function checkProgress(){
    if(!opening)return;
    if(!document.hidden&&arrival.currentTime<=lastTime+.01){endIntro();return}
    lastTime=arrival.currentTime;
    introTimer=setTimeout(checkProgress,2600);
  }
  introTimer=setTimeout(checkProgress,2600);
};
arrival.onerror=()=>endIntro();
arrival.onended=()=>{if(canvas.dataset.ready)endIntro(true)};
intro.onclick=()=>endIntro();
function stop(){
  keys.clear();target=null;releaseStick();
  player.speed=player.turn=0;
  if(sound)sound.gain.gain.setTargetAtTime(0,sound.ctx.currentTime,.05);
}
function persist(){
  if(!game||!dirty||sweep)return;
  try{
    localStorage.setItem(storage,JSON.stringify({cut:game.turf.save(),finished,player}));
    dirty=false;lastSave=time;
  }catch{lastSave=time}
}
function restore(){
  try{
    const v=saved;
    if(!v || !['x','z','angle','distance'].every(k=>Number.isFinite(v.player[k])))return;
    const p=deck(v.player),q=confine(p,0);
    if(p.x!==q.x||p.z!==q.z||!game.turf.restore(v.cut))return;
    Object.assign(player,v.player,{speed:0,turn:0});
    finished=game.turf.progress()>=.9; moved=true;
    mowAll.hidden=finished;
    el('blade').checked=player.blade;
  }catch{}
}
function reset(){
  sweep=null;mowAll.disabled=mowAll.hidden=false;
  stop();landing=false;reveal=0;game?.turf.sign(0);game?.turf.reset();player=start();
  // The HUD, autosave and animation all use the same simulation clock.
  // Deadlines from the previous lawn would suppress them on the next run.
  time=lastSave=last=0;finished=moved=dirty=false;
  el('blade').checked=true;el('settings').close();
  try{localStorage.removeItem(storage)}catch{}
  if(game){game.nextHUD=0;game.departure=undefined;game.snap=true;game.turf.update(0,player);meter()}
}
function route(view){
  const u=new URL(location.href);u.searchParams.set('view',view);u.hash='';
  history.replaceState(null,'',u)
}
const workLabel=el('work').innerHTML;
function portfolio(show){
  if(show)endIntro();
  if(show&&sweep){advanceSweep(0,true);finished=true;}
  open=show;reveal=0;document.body.classList.remove("signing");stop();persist();
  document.body.classList.toggle('portfolio-open',show);
  el('portfolio-scene').inert=!show;
  canvas.inert=show;
  el('work').innerHTML=show?(finished?'Mow again':'Back to lawn'):workLabel;
  document.title=show?'Mo Bashagha — Product Designer':'Mo the lawn! — Mo Bashagha';
  if(show){el('portfolio-title').focus({preventScroll:true});route('portfolio')}
  else{canvas.focus({preventScroll:true});route('game')}
}
el('work').onclick=()=>{if(open&&finished)reset();portfolio(!open)};
el('fallback').onclick=()=>portfolio(true);
el('retry').onclick=()=>location.reload();
el('name').onclick=e=>{e.preventDefault();portfolio(true)};
el('mode').onchange=e=>{if(e.target.value){persist();location.assign(e.target.value)}};
el('workbtn').onclick=()=>{el('career-dialog').showModal();el('workbtn').setAttribute('aria-expanded','true');history.pushState(null,'','#work')};
el('career-close').onclick=()=>el('career-dialog').close();
el('career-dialog').onclose=()=>{el('workbtn').setAttribute('aria-expanded','false');if(location.hash==='#work')history.back()};
el('career-dialog').onclick=e=>{if(e.target===el('career-dialog')){
  const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}};
addEventListener('popstate',()=>{if(location.hash==='#work'){if(!open)portfolio(true);el('career-dialog').showModal()}else el('career-dialog').close()});
function pause(){
  stop();persist();
  el('replay-intro').hidden=moved||!game;
  el('settings').showModal();
}
el('pause').onclick=pause;
el('resume').onclick=()=>el('settings').close();
el('settings').onclose=()=>{if(!opening)canvas.focus({preventScroll:true})};
el('replay-intro').onclick=()=>{
  el('settings').close();
  startIntro();
  el('skip-intro').focus({preventScroll:true});
};
el('restart').onclick=reset;
el('blade').onchange=e=>{player.blade=e.target.checked;dirty=true};
el('view').setAttribute('aria-pressed',wide);
el('view').onclick=()=>{landing=false;wide=!wide;el('view').setAttribute('aria-pressed',wide);canvas.focus({preventScroll:true})};
el('quality').onchange=()=>{if(game){game.scale=1;resize()}};
let sound=null;
el('audio').onclick=async()=>{
  if(!sound){
    const ctx=new AudioContext(),gain=ctx.createGain();
    gain.gain.value=0;gain.connect(ctx.destination);
    const motor=[1,2.03,3.04,5.01].map((n,i)=>{
      const os=ctx.createOscillator(),g=ctx.createGain();
      g.gain.value=[.56,.22,.12,.07][i];os.type=i?'sine':'triangle';
      os.connect(g).connect(gain);os.start();return {os,n};
    });
    sound={ctx,gain,motor,on:false};
  }
  await sound.ctx.resume();sound.on=!sound.on;
  el('audio').setAttribute('aria-pressed',sound.on)
};
function motor(){
  if(!sound)return;
  const {ctx,gain,motor,on}=sound;
  gain.gain.setTargetAtTime(on?.04+.07*player.speed:0,ctx.currentTime,.08);
  for(const {os,n} of motor)os.frequency.setTargetAtTime(n*(47+player.speed*15+Math.sin(time*9)*.4),ctx.currentTime,.06)
}
const movement=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowRight','ArrowLeft'];
addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return;
  const steeringFromIntro=opening&&movement.includes(e.code);
  if(opening&&e.target===introAudio&&['Space','Enter'].includes(e.code))return;
  if(opening&&(movement.includes(e.code)||['Enter','Escape','Space'].includes(e.code))){
    e.preventDefault();
    endIntro();
    if(!movement.includes(e.code))return;
  }
  if(!steeringFromIntro&&e.target.closest('button,select,input,dialog,a'))return;
  if(open){if(e.key==='Escape'&&!el('career-dialog').open)el('work').click();return}
  if(paused()||reveal||sweep)return;
  if(movement.includes(e.code)){e.preventDefault();keys.add(e.code);target=null}
  else if(['Space','Escape'].includes(e.code)){e.preventDefault();pause()}
  else if(e.code==='KeyC'&&!e.repeat)el('view').click();
});
addEventListener('keyup',e=>keys.delete(e.code));
for(const ev of ['pagehide','blur','visibilitychange'])addEventListener(ev,()=>{stop();persist()});
document.addEventListener('visibilitychange',()=>{last=0;stop();persist()});
const stick=el('stick'),thumb=stick.querySelector('i');
function releaseStick(){
  const id=pointer?.id;
  pointer=null;
  stick.classList.remove('held');
  thumb.style.transform='';
  if(id!=null&&canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
}
function steerPointer(e){
  const p=pointer;
  if(!p||p.id!==e.pointerId)return;
  const dx=e.clientX-p.x,dy=e.clientY-p.y,len=Math.hypot(dx,dy);
  if(!p.drag&&len<=7)return;
  p.drag=true;
  const scale=p.onPad?42/p.range:1;
  p.dx=dx*scale;p.dy=dy*scale;
  const r=p.travel/Math.max(42,Math.hypot(p.dx,p.dy));
  stick.classList.add('held');
  thumb.style.transform='translate('+p.dx*r+'px,'+p.dy*r+'px)';
}
canvas.onpointerdown=e=>{
  if(!game||paused()||reveal||sweep||pointer||e.button!==0)return;
  const box=stick.getBoundingClientRect(),radius=box.width/2;
  const cx=box.left+radius,cy=box.top+radius;
  const offset=Math.hypot(e.clientX-cx,e.clientY-cy);
  const onPad=radius>0&&offset<=radius;
  // Grab the thumb where touched. A press on the ring steers immediately.
  const rim=onPad&&offset>radius*.36;
  canvas.focus({preventScroll:true});
  canvas.setPointerCapture(e.pointerId);target=null;
  pointer={id:e.pointerId,x:rim?cx:e.clientX,y:rim?cy:e.clientY,
    dx:0,dy:0,drag:false,onPad,range:radius*.8,travel:radius*.60};
  if(rim)steerPointer(e);
};
canvas.onpointermove=steerPointer;
canvas.onpointerup=e=>{
  if(!pointer||pointer.id!==e.pointerId)return;
  if(!pointer.drag&&!pointer.onPad){
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),game.camera);
    const point=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());
    if(point)target=confine(point);
  }
  releaseStick();
};
canvas.onlostpointercapture=canvas.onpointercancel=e=>{
  if(pointer?.id===e.pointerId)releaseStick();
};
function controls(){
  if(target){
    const p=deck(player),x=target.x-p.x,z=target.z-p.z,d=Math.hypot(x,z);
    if(d>.045)return {x,z,power:Math.min(1,d*3)};
    target=null;
  }
  const down=(a,b)=>Number(keys.has(a)||keys.has(b));
  const x=pointer?.drag?pointer.dx/42:down('KeyD','ArrowRight')-down('KeyA','ArrowLeft');
  const y=pointer?.drag?-pointer.dy/42:down('KeyW','ArrowUp')-down('KeyS','ArrowDown');
  const power=Math.min(1,Math.hypot(x,y));
  if(power<.085)return null;
  const {sx,sz}=game;
  return {x:-sz*x+sx*y,z:sx*x+sz*y,power}
}
el('map').onpointerdown=e=>{
  if(pointer||paused()||reveal||sweep||e.button!==0)return;
  const r=e.currentTarget.getBoundingClientRect();
  target=confine({x:bounds.maxX-(e.clientX-r.left)/r.width*width,z:bounds.maxZ-(e.clientY-r.top)/r.height*depth});
  canvas.focus({preventScroll:true})
};
function meter(){
  el('welcome').hidden=moved;el('meter').hidden=!moved;
  if(!moved)return;
  const value=game.turf.progress();
  el('percent').textContent=Math.floor(value*100)+'%';
  const ctx=el('map').getContext('2d'),{width:w,height:h,data}=game.turf.mask.image;
  const im=ctx.createImageData(156,130);
  for(let j=0;j<130;j++)for(let i=0;i<156;i++){
    const k=4*(j*156+i),cut=data[4*(Math.floor((129-j)*h/130)*w+Math.floor((155-i)*w/156))];
    im.data[k]=cut?198:39;im.data[k+1]=cut?218:68;im.data[k+2]=cut?142:44;im.data[k+3]=cut?250:220;
  }
  ctx.putImageData(im,0,0);
  const p=deck(player);ctx.save();ctx.translate(156/width*(bounds.maxX-p.x),130/depth*(bounds.maxZ-p.z));ctx.rotate(-player.angle);
  ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(7,7);ctx.lineTo(0,4);ctx.lineTo(-7,7);ctx.closePath();
  ctx.fillStyle='#fff';ctx.strokeStyle='#193623';ctx.lineWidth=2;ctx.fill();ctx.stroke();ctx.restore();
}


function resize(){
  if(pointer)releaseStick();
  resizeBuffer();
  game.snap=true;
}
function resizeBuffer(){
  const {renderer}=game;
  const quality=el('quality').value;
  const cap=quality==='low'?580000:quality==='high'?3200000:mobile?1050000:1850000;
  renderer.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(cap/(innerWidth*innerHeight)))*game.scale);
  renderer.setSize(innerWidth,innerHeight,false);game.bufferDirty=false;
}
const v=new T.Vector3();
function follow(dt){
  const g=game,{photo,camera,texture,config}=g,p=deck(player);
  const view=(x,y,z)=>v.set(x,y,z).project(photo).clone();
  const a=view(player.x,1.78,player.z),b=view(player.x,0,player.z),c=view(p.x,0,p.z);
  const ar=innerWidth/innerHeight,aspect=config.width/config.height;
  const h=Math.min(1,aspect/ar),w=h*ar/aspect;
  // Off-axis projection crops both layers identically. Preserve the operator and deck at the edges.
  const full=wide&&ar>=.95;
  const span=Math.max((a.y-Math.min(b.y,c.y))*.5+.035,(Math.abs(a.x-c.x)*.5+.146)*aspect/ar);
  let fh=wide?Math.min(h,Math.max(.68,.69*aspect/ar)):Math.min(h,Math.max(.35,span/(ar<.78?.76:.485)));

  // Base portrait magnification on distance to the deck. Its position stays
  // level during a turn, even when the projected handle swings across the frame.
  const portraitFollow=!wide&&ar<.78;
  if(portraitFollow){
    const atDeck=view(p.x,1.78,p.z);
    const apparent=.5*((atDeck.y-c.y)*.78+(a.y-b.y)*.22);
    fh=clamp(apparent/(.29*Math.min(1,ar/.462)),.37,h);
  }
  let x=full?.53:.5+(a.x*.54+c.x*.46)*.5;
  let y=full?.579:.5-(a.y+Math.min(b.y,c.y))*.25-.02*fh;
  if(!wide&&ar>1.15&&!opening&&!landing&&!reveal){
    const room=clamp((ar-1.15)/.42,0,1);
    fh=Math.min(h,fh*(1+.10*room));
    y-=.066*room*fh;
  }
  // Look a fraction of a second along the projected deck path. Ease this
  // away as the operator turns so the player stays in the portrait crop.
  if(!wide&&!reduced&&!opening&&!landing&&!reveal){
    const lead=.23*player.speed/(1+.46*Math.abs(player.turn));
    const ahead=view(p.x+lead*Math.sin(player.angle),0,p.z+lead*Math.cos(player.angle));
    x+=clamp(.5*(ahead.x-c.x),-.047*fh*ar/aspect,.047*fh*ar/aspect);
    y+=clamp(.5*(c.y-ahead.y),-.04*fh,.04*fh);
  }
  if(reveal){
    // Start where the frame actually stopped, including a crop against the
    // edge of the plate. Ease pan and framing together before the final hold.
    const from=g.endView??={x:g.cx,y:g.cy,h:g.h};
    // Pick a clear patch of cut grass for the initials, away from both
    // the operator and the deck. Test in the fixed camera's projection.
    if(!g.signed){
      let best=-Infinity;
      const nose=view(p.x+.45*Math.sin(player.angle),0,p.z+.45*Math.cos(player.angle));
      const samples=[a,b,c,nose,a.clone().lerp(b,.5),b.clone().lerp(c,.5)];
      for(const dx of [0,-.75,.75,-1.44,1.44])for(const dz of [0,.8,-.8,1.46,-1.46]){
        const xx=.55+dx,zz=1.25+dz;
        const pt=view(xx,0,zz),unit=view(xx-.845,0,zz+.535);
        const scale=Math.abs(unit.x-pt.x);
        const clear=Math.min(...samples.map(o=>Math.hypot(o.x-pt.x,2.25*(o.y-pt.y))))/scale;
        // On a narrow screen keep the letters and the mower in one shot.
        const spread=Math.max(...samples.map(o=>Math.abs(o.x-pt.x)))/scale;
        const score=Math.min(clear,1.99)-.15*Math.hypot(dx,dz)-.06*dz
          -(ar<.8?.34*Math.max(0,spread-1.16):0);
        if(score>best){g.turf.signature.set(xx,zz);best=score}
      }
      g.signed=true;
    }
    const centre=view(g.turf.signature.x,0,g.turf.signature.y),t=clamp((time-reveal)/1.55,0,1);
    const blend=t*t*t*(10+t*(-15+6*t));
    const height=Math.min(h,from.h),half=.5*height*ar/aspect;
    const startX=clamp(from.x,half,1-half),startY=clamp(from.y,height/2,1-height/2);
    const end=Math.min(h,Math.max(.42,(ar<.8?.43:.36)/ar)),edge=.5*end*ar/aspect;
    // Leave space for Mo's head beside the lettering on wide displays.
    const sx=.5+.5*centre.x,sy=.5-.5*centre.y;
    const ax=.5+.5*a.x,ay=.5-.5*a.y;
    let mx=ar>=1.25?clamp(ax-sx,-edge,edge)*.14:0;
    if(ar<.8){
      const nose=view(p.x+.45*Math.sin(player.angle),0,p.z+.45*Math.cos(player.angle));
      const xs=[ax,.5+.5*b.x,.5+.5*c.x,.5+.5*nose.x];
      const lo=Math.min(...xs)-sx,hi=Math.max(...xs)-sx;
      // Leave room for the tyres and the full width of both letters.
      const letter=Math.abs(view(g.turf.signature.x-1.10,0,g.turf.signature.y+.69).x-centre.x)*.5;
      const inner=Math.min(.18/aspect,edge);
      const room=Math.max(0,.94*inner-letter);
      mx=clamp(clamp(0,hi-.69*inner,lo+.69*inner),-room,room);
    }
    const my=ar>=1.25?clamp(ay+.405*end-sy,-.14*end,0):0;
    x=startX+blend*(clamp(sx+mx,edge,1-edge)-startX);
    y=startY+blend*(clamp(sy+my,end/2,1-end/2)-startY);
    fh=height+blend*(end-height);
    g.snap=true; // This move already includes damping.
  }else {g.endView=undefined;g.signed=false}
  // Match the 3:2 Blender camera, including its centre-cut portrait encode.
  // Very wide displays reserve a little more room for the front wheels.
  // Stay on the last composition until the first step or a view change.
  // Hand back to the damped follow camera without a second automatic pullback.
  if(landing&&moved){
    landing=false;
    g.departure=time;
  }
  if(opening||landing){
    const crop=config.lens/39.75778914;
    // Match #arrival's horizontal object-position on very tall displays.
    const offset=clamp((.414-ar)*.5,0,.03);
    x=.5+(.097912829+offset/aspect)*crop;
    const filmH=Math.min(1,aspect/Math.min(ar,2.04));
    const bias=ar>=1.75?.18*(1-filmH):0;
    y=.5+(.0725306254*aspect+bias)*crop;
    fh=crop*filmH;
    g.snap=true;
  }
  const k=g.snap||reduced?1:1-Math.exp(-dt*5.4);
  g.cx+=(x-g.cx)*k;g.cy+=(y-g.cy)*k;
  // Ease the change of scale through the first stride. Steering stays responsive.
  const startEase=g.departure===undefined?1:clamp((time-g.departure)/.92,0,1);
  const zoomRate=3.8*startEase*startEase*(3-2*startEase);
  const dh=(fh-g.h)*(g.snap||reduced?1:1-Math.exp(-dt*zoomRate));
  const maxChange=g.h*dt*.30;
  g.h+=portraitFollow&&!reveal&&!g.snap?clamp(dh,-maxChange,maxChange):dh;
  const height=g.h,width=height*ar/aspect;
  const left=clamp(g.cx-width/2,0,1-width),top=clamp(g.cy-height/2,0,1-height);
  camera.setViewOffset(config.width,config.height,left*config.width,top*config.height,width*config.width,height*config.height);
  camera.updateMatrixWorld();
  texture.repeat.set(width,height);texture.offset.set(left,1-top-height);
  g.snap=false;
}
function frame(t){
  requestAnimationFrame(frame);
  if(opening&&!reduced&&canvas.dataset.ready&&arrival.duration>0){
    const remaining=arrival.duration-arrival.currentTime;
    if(remaining<=.375){
      const t=clamp((.375-remaining)/.49,0,1);
      intro.style.setProperty('--take',String(1-t*t*(3-2*t)));
    }
  }
  if(paused()&&!game.snap){last=0;return}
  // Resizing the drawing buffer clears the canvas. Apply quality changes
  // before drawing, without snapping the camera or blanking the previous frame.
  if(game.bufferDirty)resizeBuffer();
  const since=last?t-last:0,dt=clamp(since/1000,.001,.066);
  last=t;time+=dt;
  const {camera,renderer,scene,actor,mower,turf}=game;
  if(sweep&&!paused())advanceSweep(dt);
  const input=paused()||reveal||sweep?null:controls();
  step(player,input,dt);
  const moving=player.speed>.001||Math.abs(player.turn)>.005;
  if(moving){moved=dirty=true}
  for(const model of [actor,mower]){
    model.group.position.set(player.x,0,player.z);model.group.rotation.y=player.angle;
    model.pose(player.distance,player.speed,player.turn,time);
  }
  turf.update(dt,player,actor.soles);follow(dt);
  // Estimate canopy cover from filtered grass irradiance below the operator and deck.
  const under=v.set(player.x+.48*Math.sin(player.angle),0,player.z+.48*Math.cos(player.angle)).project(game.photo);
  const offset=4*(clamp(Math.floor((1+under.x)*48),0,95)+96*clamp(Math.floor((1-under.y)*32),0,63));
  const light=clamp((game.sample[offset+1]-32)/70,0,1);
  game.sun.intensity+=(.46+light*3.15-game.sun.intensity)*(1-Math.exp(-dt*5.5));
  game.sky.intensity+=(1.24+.49*light-game.sky.intensity)*(1-Math.exp(-dt*5.5));
  if(reveal){
    turf.sign(clamp((time-reveal-.62)/1.08,0,1));
    if(time-reveal>2.5){reveal=0;portfolio(true)}
  }
  renderer.render(scene,camera);
  if(!paused())motor();
  if(game.snap||!game.nextHUD||time>=game.nextHUD){
    meter();game.nextHUD=time+.12;
    if(!sweep&&!finished&&turf.progress()>=.90){
      finished=true;dirty=true;stop();persist();if(reduced)portfolio(true);else {reveal=time;document.body.classList.add("signing")}
    }
    if(time-lastSave>2)persist();
  }
  if(since>0&&el('quality').value==='auto'&&game.scale>.66){
    frames.push(since);
    if(frames.length>=75){
      const p=frames.sort((a,b)=>a-b)[65];frames=[];
      if(p>(mobile?36:24)){game.scale=Math.max(.65,game.scale*.82);game.bufferDirty=true}
    }
  }
  canvas.dataset.mown=turf.progress().toFixed(4);
  canvas.dataset.metres=player.distance.toFixed(3);
  canvas.dataset.heading=player.angle.toFixed(3);
  canvas.dataset.position=JSON.stringify([player.x,player.z].map(x=>+x.toFixed(3)));
}
// Decode the WebP once. WebKit may perform the whole bitmap decode on the
// calling thread. Move that work off the film's playback thread when possible.
async function decodeGarden(blob){
  const options={imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'};
  if(typeof Worker==='function'){
    const code=`onmessage=async({data})=>{
      try{
        const image=await createImageBitmap(data.blob,data.options);
        postMessage(image,[image]);
      }catch{postMessage(null)}
    }`;
    const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
    let worker,timer;
    try{
      worker=new Worker(url);
      const image=await new Promise(resolve=>{
        worker.onmessage=e=>resolve(e.data);
        worker.onerror=e=>{e.preventDefault();resolve(null)};
        worker.onmessageerror=()=>resolve(null);
        timer=setTimeout(()=>resolve(null),1800);
        worker.postMessage({blob,options});
      });
      if(image)return image;
    }catch{
      // Inline workers can be unavailable in a local preview.
    }finally{
      clearTimeout(timer);
      worker?.terminate();
      URL.revokeObjectURL(url);
    }
  }
  return createImageBitmap(blob,options);
}
async function loadPlate(url){
  const loader=new T.TextureLoader();
  if(typeof createImageBitmap!=='function')return loader.loadAsync(url);
  const blob=await new T.FileLoader().setResponseType('blob').loadAsync(url);
  try{
    const image=await decodeGarden(blob);
    const texture=new T.Texture(image);
    texture.flipY=false;
    texture.needsUpdate=true;
    return texture;
  }catch{
    // Reuse the response if this decoder only supports WebP via <img>.
    const local=URL.createObjectURL(blob);
    try{return await loader.loadAsync(local)}finally{URL.revokeObjectURL(local)}
  }
}
// Give the compositor a chance to present the playing film between upload
// and shader setup. A background tab may not receive animation frames.
function afterUpload(){
  return new Promise(resolve=>{
    let frame;
    const timeout=setTimeout(()=>{cancelAnimationFrame(frame);resolve()},60);
    frame=requestAnimationFrame(()=>{clearTimeout(timeout);setTimeout(resolve,0)});
  });
}
async function boot(){
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:true,alpha:false});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.debug.onShaderError=(gl,p,vert,frag)=>{throw new Error(gl.getProgramInfoLog(p)+' '+gl.getShaderInfoLog(vert)+' '+gl.getShaderInfoLog(frag))};
  const scene=new T.Scene();
  // For a full-quality film still waiting on the first video frame, briefly let
  // the player fill its buffer before fetching the large scene assets.
  if(opening&&!film.light&&arrival.readyState<3){
    await new Promise(resolve=>{
      const done=()=>{
        clearTimeout(timer);
        for(const type of ['canplay','error','emptied'])arrival.removeEventListener(type,done);
        resolve();
      };
      const timer=setTimeout(done,arrival.classList.contains('portrait-source')?420:650);
      for(const type of ['canplay','error','emptied'])arrival.addEventListener(type,done);
    });
  }
  const [config,texture,actor,mower]=await Promise.all([
    fetch('./camera.json?v=87').then(r=>r.json()),loadPlate(film.light?'./garden-light.webp?v=90':'./garden.webp?v=90'),loadActor(),loadMower()
  ]);
  const aspect=config.width/config.height;
  const photo=new T.PerspectiveCamera(2*Math.atan(config.sensor/(2*config.lens*aspect))*180/Math.PI,aspect,.05,55);
  photo.position.fromArray(config.eye);photo.lookAt(...config.target);photo.updateMatrixWorld();
  const camera=photo.clone();
  texture.colorSpace=T.SRGBColorSpace;
  renderer.initTexture(texture);
  await afterUpload();
  scene.background=texture;
  scene.backgroundIntensity=1.24;
  const matrix=new T.Matrix4().multiplyMatrices(photo.projectionMatrix,photo.matrixWorldInverse);
  const turf=createTurf({bounds,texture,matrix,mobile,reduced});
  const sun=new T.DirectionalLight(0xffe0b0,2.65);
  // Match SUN in plate042-probe, converting Blender (x,y,z) to (x,z,-y).
  sun.target.position.set(1.55,.45,1.3);
  sun.position.copy(sun.target.position).add(new T.Vector3(8.91,3.896,-2.332));
  sun.castShadow=true;
  const size=mobile?1024:2048;
  sun.shadow.mapSize.set(size,size);
  Object.assign(sun.shadow.camera,{near:.5,far:22,left:-5,right:5,top:4,bottom:-4});
  sun.shadow.camera.updateProjectionMatrix();
  // Give the penumbra a similar width across both shadow map resolutions.
  sun.shadow.radius=.00155*size;
  sun.shadow.bias=-.00022;sun.shadow.normalBias=.013;
  const sky=new T.HemisphereLight(0xe3efff,0xc6985e,2.05);
  const fill=new T.DirectionalLight(0xddeaff,.64);fill.position.set(-2,4,-3);
  scene.add(turf.group,actor.group,mower.group,sky,sun,sun.target,fill);
  const dir=photo.getWorldDirection(new T.Vector3());dir.y=0;dir.normalize();
  const map=document.createElement('canvas');map.width=96;map.height=64;
  const context=map.getContext('2d');context.imageSmoothingQuality='high';
  // The bitmap is already oriented for WebGL. Return it to image-space
  // orientation when sampling the light under the deck.
  if(!texture.flipY){context.translate(0,64);context.scale(1,-1)}
  context.drawImage(texture.image,0,0,96,64);
  const sample=context.getImageData(0,0,96,64).data;
  // Finish material compilation before controls can access a partial scene.
  await renderer.compileAsync(scene,camera);
  game={sun,sky,sample,renderer,scene,camera,photo,texture,config,turf,actor,mower,sx:dir.x,sz:dir.z,scale:1,cx:.5,cy:.5,h:.5,snap:true};
  restore();resize();follow(0);game.snap=true;meter();
  addEventListener('resize',resize);
  el('hint').textContent=mobile?'Drag to steer or tap the grass':'Click the grass or use the arrow keys';
  if(query.get('view')==='portfolio'||location.hash==='#work'||((finished||reduced)&&query.get('view')!=='game')){
    const work=location.hash==='#work';portfolio(true);if(work)el('workbtn').click();
  }
  turf.update(0,player);
  renderer.render(scene,camera);
  canvas.dataset.loaded=Math.round(performance.now());
  canvas.dataset.draws=renderer.info.render.calls;
  canvas.dataset.triangles=renderer.info.render.triangles;
  canvas.dataset.ready='true';
  document.body.classList.remove('preparing');
  requestAnimationFrame(frame);
  if(opening&&arrival.ended)endIntro(true);
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();endIntro();stop();persist();el('error').hidden=false});
canvas.addEventListener('webglcontextrestored',()=>location.reload());
if(film.start)startIntro(true);
boot().catch(err=>{
  document.body.classList.remove('preparing');
  endIntro();
  console.error(err);el('error').hidden=false;el('welcome').hidden=true;
  if(reduced||query.get('view')==='portfolio')portfolio(true)
});

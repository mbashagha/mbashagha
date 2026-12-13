'use strict';
const $=id=>document.getElementById(id);
const a=$('a'),b=$('b'), download=$('download');
let films,secret,main=0,other=1,dual=false,fmt=matchMedia('(max-width: 740px)').matches?'phone':'wide';
let request,activeFile,activeURL,otherURL,playing=false,raf=0,ready=false;
const encoder=new TextEncoder();
async function openPart(name,kind,signal){
  const r=await fetch('./media/'+name+'.bin',{signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!r.ok)throw Error('network');
  const bytes=new Uint8Array(await r.arrayBuffer());
  return crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:encoder.encode('mo-screening-1/'+kind)},secret,bytes.subarray(12));
}
async function unlock(value){
  const note=$('gateNote');
  try{
    if(!crypto.subtle)throw Error('https');
    const token=value.trim().split('#').at(-1);
    if(!/^[a-zA-Z0-9_-]{43}$/.test(token))throw Error('access');
    const raw=Uint8Array.from(atob(token.replace(/-/g,'+').replace(/_/g,'/')+'='),v=>v.charCodeAt(0));
    note.textContent='Opening your screening…';
    secret=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
    films=JSON.parse(new TextDecoder().decode(await openPart('catalog','index')));
    $('key').value='';
    if(location.hash)history.replaceState(null,'',location.pathname);
    $('gate').hidden=true;$('room').hidden=false;
    $('count').textContent=films.length+' films';
    films.forEach((f,i)=>{
      const btn=document.createElement('button'),img=new Image(),body=document.createElement('span');
      img.src='data:image/jpeg;base64,'+f.thumb;img.alt='';
      btn.className='cut';
      const title=document.createElement('strong'),detail=document.createElement('small');
      title.textContent=f.title;detail.textContent=f.code+'  ·  '+f.phone.seconds+' s'+(i===0?'  ·  Live':'');
      body.append(title,detail);btn.append(img,body);
      btn.onclick=()=>{if(i===other)other=main;main=i;load();if(innerWidth<=840)$('room').scrollIntoView({block:'start'})};
      $('list').append(btn);
    });
    load();
  }catch(err){
    note.textContent=err.message==='https'?'Open this page in a secure browser.':
      err.message==='network'||err.name==='TypeError'?'Could not load the films. Check your connection and try again.':'That key didn’t unlock the films. Open the full private link.';
  }
}
$('unlock').onsubmit=e=>{e.preventDefault();unlock($('key').value)};
function pause(){
  cancelAnimationFrame(raf);playing=false;a.pause();b.pause();$('play').textContent='Play';
}
function seek(seconds){
  for(const v of [a,b])if(Number.isFinite(v.duration))v.currentTime=Math.min(seconds,v.duration);
  $('position').value=seconds;$('elapsed').textContent=seconds.toFixed(1)+' s';
}
function frame(){
  if(!playing)return;
  const clock=a.duration>=b.duration?a:b,follow=clock===a?b:a;
  const now=clock.currentTime;
  if(!follow.ended&&now<follow.duration&&Math.abs(follow.currentTime-now)>.13)follow.currentTime=now;
  $('position').value=now;$('elapsed').textContent=now.toFixed(1)+' s';
  if(clock.ended){pause();return}
  raf=requestAnimationFrame(frame);
}
$('play').onclick=async()=>{
  if(playing){pause();return}
  if(!ready)return;
  if(+$('position').value>=+$('position').max-.02)seek(0);
  const signal=request.signal;
  try{
    playing=true;$('play').textContent='Pause';
    await Promise.all([a,b].filter(v=>!v.ended).map(v=>v.play()));
    if(!signal.aborted)frame();
  }catch{if(!signal.aborted){pause();$('feedback').textContent='Tap Play again or turn off Compare to watch one film.'}}
};
$('position').oninput=e=>{pause();seek(+e.target.value)};
function state(note,retry=false){
  $('message').hidden=!note;$('note').textContent=note;$('retry').hidden=!retry;
}
async function film(index,signal){
  const f=films[index],meta=f[fmt],blocks=[];
  for(let i=0;i<meta.parts.length;i+=2){
    blocks.push(...await Promise.all(meta.parts.slice(i,i+2).map(name=>openPart(name,'film',signal))));
    if(signal.aborted)throw Error('stop');
  }
  const file=new File(blocks,['Mo-the-Lawn',f.code,fmt].join('-')+'.mp4',{type:'video/mp4'});
  if(file.size!==meta.bytes)throw Error('incomplete');
  return file;
}
function clearVideo(v,url){
  v.pause();v.removeAttribute('src');v.load();
  if(url)URL.revokeObjectURL(url);
}
async function load(){
  request?.abort();request=new AbortController();
  const signal=request.signal;
  pause();ready=false;clearVideo(a,activeURL);clearVideo(b,otherURL);
  activeFile=null;activeURL=otherURL=null;
  download.removeAttribute('href');download.setAttribute('aria-disabled','true');
  $('feedback').textContent='';$('share').hidden=$('tip').hidden=true;
  $('play').disabled=$('position').disabled=$('full').disabled=true;
  const f=films[main],meta=f[fmt];
  $('title').textContent=f.code+' · '+f.title;$('desc').textContent=f.description;
  $('stage').classList.toggle('dual',dual);$('stage').classList.toggle('wide',fmt==='wide');
  a.controls=!dual;b.controls=false;b.muted=true;
  $('tagA').hidden=$('second').hidden=$('pair').hidden=$('sync').hidden=!dual;
  $('tagA').textContent=f.code;$('tagB').textContent=films[other].code;
  $('compare').setAttribute('aria-pressed',dual);$('compare').textContent=dual?'Done':'Compare';
  $('versus').replaceChildren();
  films.forEach((item,i)=>{
    $('list').children[i].setAttribute('aria-pressed',i===main);
    if(i!==main)$('versus').add(new Option(item.code+' · '+item.title,i,false,i===other));
  });
  for(const name of ['phone','wide'])$(name).setAttribute('aria-pressed',name===fmt);
  $('size').textContent=f.code+'  ·  '+meta.width+' × '+meta.height+'  ·  '+meta.seconds+' s  ·  '+(meta.bytes/1000000).toFixed(1)+' MB';
  state(dual?'Loading both films…':'Loading film…');
  try{
    const [file,second]=await Promise.all([film(main,signal),dual?film(other,signal):null]);
    if(signal.aborted)return;
    activeFile=file;activeURL=URL.createObjectURL(file);
    a.src=activeURL;
    if(dual){
      otherURL=URL.createObjectURL(second);b.src=otherURL;
      $('position').max=Math.max(meta.seconds,films[other][fmt].seconds);
      $('position').value=0;$('elapsed').textContent='0.0 s';
    }
    download.href=activeURL;download.download=file.name;download.setAttribute('aria-disabled','false');
    if(navigator.share&&navigator.canShare?.({files:[file]})){
      $('share').hidden=false;$('tip').hidden=!/iPhone|iPad/.test(navigator.userAgent);
    }
    $('play').disabled=$('position').disabled=$('full').disabled=false;
    ready=true;state('');
  }catch{if(!signal.aborted)state('Unable to open this film. Check your connection and retry.',true)}
}
$('phone').onclick=()=>{fmt='phone';load()};
$('wide').onclick=()=>{fmt='wide';load()};
$('compare').onclick=()=>{dual=!dual;load()};
$('versus').onchange=e=>{other=+e.target.value;load()};
$('retry').onclick=load;
$('share').onclick=async()=>{
  if(!activeFile)return;
  try{await navigator.share({files:[activeFile]})}
  catch(err){if(err.name!=='AbortError')$('feedback').textContent='Use Download MP4 to save the file instead.'}
};
function expand(){
  $('theatre').classList.add('expanded');
  document.body.classList.add('watching');
  $('exit').focus();
}
function closeTheatre(){
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  $('theatre').classList.remove('expanded');
  document.body.classList.remove('watching');
  $('full').focus();
}
$('exit').onclick=closeTheatre;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('watching'))closeTheatre()});
$('full').onclick=async()=>{
  try{
    if(dual&&$('theatre').requestFullscreen)await $('theatre').requestFullscreen();
    else if(!dual&&a.requestFullscreen)await a.requestFullscreen();
    else if(!dual&&a.webkitEnterFullscreen){
      a.webkitEnterFullscreen();
      setTimeout(()=>{if(!a.webkitDisplayingFullscreen&&!document.fullscreenElement)expand()},550);
    }else expand();
  }catch{expand()}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&dual)pause()});
if(location.hash.length>1)unlock(location.hash.slice(1));

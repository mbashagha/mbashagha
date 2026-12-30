// Mo the lawn! / Felt. Generated from main.js by tools/pack.mjs.
var or=[[.528,-.948,.954,.156,-.179,[3,25,36,66,148,159,211,268,481]],[.718,-.483,1.057,.149,-.367,[4097,5590,8591,5444,41,3416,9452,7930,3634]],[.92,-.229,1.528,.143,-.422,[8900,3646,6e3,6149,3290,3941,8685,5392,1035]],[1.134,.586,1.732,.132,-.49,[7564,6364,198,7744,4810,7214,1398,3361,4662]],[1.396,.645,1.938,.129,-.641,[4275,3671,8535,5571,4918,3227,9053,7705,7221]],[1.578,.053,1.847,.142,-.713,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1.961,-.127,1.536,.144,-.922,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1/0,.094,2.041,.147,-.653,[4,39,31,3671,8535,4275,2696,2225,7221]]].map(([t,e,o,n,a,i],d)=>({upTo:t,x:e,z:o,y:n,yaw:a,seeds:i,index:d}));function ws(t){for(let e of or)if(t<e.upTo)return e;return or[or.length-1]}var Ar=[[[.734,-1.343],[-1.104,.775,.37,.495,-.2],[.299,.634,.323,.546,.125]],[[.59,-1.109],[-1.278,.724,.356,.512,-.061],[.3,.634,.332,.548,.096]],[[.715,-1.052],[-1.551,.816,.359,.453,.118],[.478,.634,.362,.412,-.089]],[[.769,-1.118],[-1.513,.634,.38,.501,.169],[-1.143,.634,.356,.432,-.094]],[[.912,-.827],[-1.212,.634,.325,.501,-.196],[-1.188,.634,.38,.531,-.139]],[[1.086,-1.567],[-1.976,1.103,.38,.501,.287],[-1.52,.873,.349,.474,.144]],[[1.283,-1.108],[-2.145,1.071,.38,.471,.287],[-1.753,.767,.354,.468,.173]],[[1.274,-.784],[-1.759,.739,.35,.489,-.218],[-.318,.656,.349,.456,.182]]];var{sin:L,cos:$,abs:we,max:pe,min:Le,sqrt:Mt,atan2:ut,hypot:He,PI:Ne,exp:Jt,pow:zl,floor:Ae,round:Qt}=Math,Ee=Ne*2,eo=Ne/180,ie=(t,e=0,o=1)=>Le(o,pe(e,t)),xe=(t,e,o)=>t+(e-t)*o,bo=(t,e,o,n)=>e+(t-e)*Jt(-o*n),Qe=t=>ut(L(t),$(t)),Ui=t=>t*t*(3-2*t),K=(t,e,o)=>Ui(ie((o-t)/(e-t))),Je=(t,e,o,n,a)=>K(t,e,a)*(1-K(o,n,a));function ft(t=42){let e=t|0;return(o=0,n=1)=>(e=Math.imul(e,1664525)+1013904223>>>0,xe(o,n,e/4294967296))}var Lt=class{constructor(e=0){this.reset(e)}reset(e){this.x=e,this.v=0}to(e,o,n){let a=this.x-e,i=this.v+o*a,d=Jt(-o*n);return this.v=(this.v-i*o*n)*d,this.x=e+(a+i*n)*d,this.x}},zn=.473,to=6.8,Ut=7.1,Ht=to*.5,Rt=Ut*.5,_n=t=>ie(t,-Ht+.28,Ht-.28),$n=t=>ie(t,-Rt+.28,Rt-.28),Ue=t=>document.getElementById(t),Go={get(t,e){try{return localStorage.getItem("mo:felt:"+t)??e}catch{return e}},set(t,e){try{localStorage.setItem("mo:felt:"+t,e)}catch{}}};var es=3.684,ts=8.25,sn=6.72,rn=t=>t.enteringFirst?K(5.35,8.14,t.arrival):t.first?1:0,Er=(t,e=!1)=>e?K(5.29,8.12,t):K(1.28,es,t),an=t=>t<=2/3?0:t<=9/7?.45:1;function Qr(t,e,o,n,a){if(t.enteringFirst)return Yi(t,e,o,n,a);let i=t.arrival,{x:d,z:h}=t.s.deck,f=ie((t.lens.camera.aspect-.75)*2),c=(P,T)=>xe(P,T,f),x=K(-.268/3.649,1,i/es),p=K(.314,c(1.776,1.676),i),r=K(.087,c(2.936,2.536),i),s=K(.594,es,i),l=ut(e.x-d,e.z-h),k=He(e.x-d,e.z-h),z=He(e.x-o.x,e.z-o.z),u=e.y-o.y,m=ut(e.x-o.x,e.z-o.z)-l,v=xe(c(1.661,1.926),l,s)-c(1.482,1.761)*(x-s),w=xe(c(.891,.979),k,s)+.526*(x-s)+c(1.795,.585)*(p-s),O=xe(c(.452,.484),e.y,s)+c(.944,.659)*(r-s);e.set(d+w*L(v),O,h+w*$(v));let W=K(.289,c(1.655,1.981),i),b=e.x-d+c(.262,.214)*W,y=e.z-h-c(.503,.283)*W,V=He(b,y),B=xe(V,z,a),g=xe(ut(b,y),v+m,a),C=xe((O-c(.42,.38)-c(.39,.361)*W)/V,u/z,a);o.set(e.x-B*L(g),e.y-B*C,e.z-B*$(g));let H=1-K(.457,2.637,i),J=He(w,O-.443),S=He(e.x-d+.39,e.y-1.129,e.z-h-.814);return t.focus=xe(xe(S,e.distanceTo(o),a*.367),J,H),xe(c(56.1,43.26)+c(7.81,4.25)*r,n,a)}function Yi(t,e,o,n,a){let i=t.arrival,{x:d,z:h}=t.s.deck,f=t.lens.camera.aspect,c=an(f),x=(be,j)=>xe(be,j,c),p=be=>Math.tan(be*Ne/360),r=be=>Math.atan(be)*360/Ne,s=Math.atan2(e.y-o.y,He(e.x-o.x,e.z-o.z)),l=t.lens.chest.shift,k=He(e.x-d,e.z-h),z=e.y,u=K(1.62,3.78,i),m=K(1.73,3.8,i),v=K(0,1.95,i),w=K(5.12,8.167,i),O=1-w,W=xe(K(5.28,6.855,i),K(5.413,7.836,i),K(.99,1.866,f)),b=x(1.991,2.249),y=x(.694,.77),V=x(1.155,1.152),B=x(-.215,-.306),g=x(.991,.734)+.167*(c===.45?1:0),C=x(1.967,1.932)-.047*v,H=x(.925,1.004)+.032*v,J=(c===0?.498:.581)+.014*v,S=xe(H*L(C),b,u)*O,P=k*k-y*y,T=.879*b*b/P,F=xe(H*$(C),Math.sqrt(y*y+P*(1-O*O)**T),u),U=xe(xe(J,V,m),z,w);e.set(d+S,U,h+F);let G=B*u,ae=g*u,ce=He(S-G,F-ae),se=ut(b-B,y-g)-ut(b,y),Y=u<1?ut(S-G,F-ae):ut(S,F)+se*(1-K(5.142,6.695,i)),re=xe(x(.415,.388),.927,m),fe=u<1?Math.atan2(U-re,ce):Math.atan2(V-.927,He(b-B,y-g)),le=s-Math.atan(l*p(n)),Q=xe(fe,le,K(5.883,7.986,i)),E=Math.hypot(S,F,z-.536),R=p(n)*Math.hypot(k,z-.536),oe=r(R/E),_=xe(x(46.18,38.115),x(41.66,29.92),u),ee=f>15/7&&f<=2.4?15/7/f:1,me=xe(ee===1?_:r(p(_)*ee),oe,W),qe=Math.tan(Q+Math.atan(l*a*p(me)));o.set(e.x-3.4*L(Y),e.y-3.4*qe,e.z-3.4*$(Y));let ge=1-K(5.159,5.697,i),Ce=He(S,F,U-.527)-.044*ge,Oe=He(S+.276,F-.875,U-1.121)-.113*ge;return t.focus=xe(xe(Ce,Oe,K(1.884,3.37,i)),t.lens.chest.focus,K(5.283,7.094,i)),me}function _r(t,e){let o=()=>an(innerWidth/innerHeight),n=()=>!t.reduced&&!navigator.connection?.saveData&&innerWidth<=2.4*innerHeight,a=null,i=null;function d(){let u=a;if(!u)return;a=null;let{video:m,url:v}=u;u.request.abort(),m.onloadedmetadata=m.onloadeddata=m.onerror=null,m.pause(),m.removeAttribute("src"),m.remove(),m.load(),v&&URL.revokeObjectURL(v),u.after?.()}function h(u){let m=u.video;if(!(u!==a||!u.started||u.playing||m.readyState<1||document.hidden)){if(t.arrival>1.43){d();return}u.playing=!0;try{t.arrival>.148&&m.seekable.length&&m.seekable.end(0)>t.arrival+.082&&(m.currentTime=t.arrival+.063),m.play().then(()=>{u.running=!0},u.cancel)}catch{u.cancel()}}}function f(){if(!n()||a)return;let u=document.createElement("video");if(!u.canPlayType("video/mp4"))return;let m=o(),v=m===0?"tall":m===1?"wide":"square",w=window.reel?.name===v&&!window.reel.failed?window.reel:null,O=new AbortController,W=a={video:u,crop:m,request:O,cover:!1,wait:0,since:null};W.cancel=()=>{a===W&&d()},u.playsInline=u.muted=u.defaultMuted=!0,u.disablePictureInPicture=u.disableRemotePlayback=!0,u.setAttribute("aria-hidden","true"),u.style.cssText="transition:none;opacity:0;pointer-events:none",u.preload="auto",u.onloadedmetadata=u.onloadeddata=()=>h(W);let b="./overture/"+v+".mp4?v=2611a0c4397";if(u.onerror=()=>{if(a===W){if(W.playing||t.arrival>.36){d();return}u.onerror=W.cancel,fetch(b,{signal:O.signal,priority:"low"}).then(y=>y.ok?y.blob():null).then(y=>{if(a===W){if(!y?.size){d();return}W.url=URL.createObjectURL(y.type==="video/mp4"?y:y.slice(0,y.size,"video/mp4")),u.src=W.url,u.load()}}).catch(W.cancel)}},e.prepend(u),!w){u.src=b,u.load();return}W.reel=w,w.live&&c(W),w.start().then(y=>{if(!(a!==W||y&&w.live)){if(W.playing){d();return}W.url&&URL.revokeObjectURL(W.url),W.url=W.reel=null,y&&(W.url=URL.createObjectURL(new Blob(w.parts,{type:"video/mp4"}))),u.src=W.url||b,u.load()}})}function c(u){let{video:m,reel:v}=u,w=new MediaSource;u.url=URL.createObjectURL(w),w.addEventListener("sourceopen",()=>{if(u!==a||w.readyState!=="open")return;let O=w.addSourceBuffer(v.codec),W=0,b=()=>{if(!(u!==a||w.readyState!=="open"||O.updating))try{W<v.parts.length?O.appendBuffer(v.parts[W++]):v.done&&w.endOfStream()}catch{u.cancel()}};O.onupdateend=v.onpart=b,b()},{once:!0}),m.src=u.url,m.load(),m.requestVideoFrameCallback?.(()=>h(u))}function x(){p(),f(),a&&(a.started=!0,h(a))}function p(){a&&(a.crop!==o()||!n())&&d()}function r(u,m=!1){let v=a;if(!v||!v.started)return u;let w=v.video,O=t.arrival;if(!v.recued&&v.running&&v.since===null&&O<.12&&w.currentTime-O>.186&&w.seekable.length&&w.seekable.start(0)<=O&&w.seekable.end(0)>O+.08){v.recued=!0;try{w.currentTime=O,v.seekUntil=performance.now()+307}catch{}}if(w.seeking&&v.seekUntil>performance.now())return 0;if(m&&v.cover&&(w.paused||w.ended||w.readyState<2||w.seeking||w.currentTime>=5.667))return s(),w.seeking?0:pe(0,w.currentTime-O);if(!v.running||w.seeking||w.readyState<2)return(v.since!==null||O>1.58)&&d(),u;let W=w.currentTime;if(v.since===null){if(O>1.59)return d(),u;let V=W-O-u;if(m&&V>.29&&W<1.43)return v.since=W,W-O;if(Math.abs(V)>.014)return Math.abs(V)>.29?(d(),u):Le(1.21*u,pe(.561*u,u+.31*V));v.since=O<.056?-.24:O}if(v.wait=W>O+1e-4?0:v.wait+u,v.wait>.14&&m&&v.cover)return s(),k(v),0;if(v.wait>.14||w.paused||w.ended||W>=5.667)return d(),W>=5.667&&W-O>.31?W-O:u;if(!v.join&&!m&&W>.5&&W<5.22){let V=w.buffered;V.length===1&&V.start(0)<=W&&V.end(0)<W+.25&&(v.join=W)}if(v.join&&W>=v.join+.15)return d(),pe(0,W-O);let b=v.join?K(v.join+.15,v.join,W):K(5.635,5.25,W),y=K(v.since,v.since+.15,W)*(m?1:b);return w.style.opacity=String(y*(.997+5e-4*W)),v.cover=y===1&&(m||W<4.93),pe(0,W-O)}function s(){!a?.running||a.held||(a.held=!0,a.video.pause())}let l=u=>u.buffered.length?u.buffered.end(u.buffered.length-1):0;function k(u){let m=u.video,v=setInterval(()=>{if(u!==a||!u.held){clearInterval(v);return}let w=l(m);m.readyState<3||w<Le(m.currentTime+1.5,5.7)||(clearInterval(v),z(),i?.())},60)}function z(){let u=a;if(u?.held){if(u.video.ended||u.video.currentTime>=5.667||u.video.readyState<2){d();return}u.held=!1,u.wait=0,u.video.play().catch(u.cancel)}}return{prepare:f,begin:x,resize:p,release:d,advance:r,hold:s,resume:z,afterRelease(u){a?a.after=u:u()},set onthaw(u){i=u},get buffered(){let u=a?.video;if(!u)return!1;let{reel:m}=a;return m?.done?u.readyState>=1:u.readyState<2?!1:m?.live?l(u)>1.3:u.readyState===4||u.buffered.length>0&&u.buffered.end(0)>3},get seconds(){return a?l(a.video):0},get inHand(){return a?l(a.video)-a.video.currentTime:0},get held(){return!!a?.held},get running(){return!!a?.running},get covered(){return!!a?.cover}}}import*as qo from"../vendor/three.module.min.js";var kn=[.108,.467,0],os=[.121,.293,.006],ln=[.13,.097,0],Qo=[.154,.797,.007],ns=[.222,.641,.019],cn=[.246,.516,.042],qs=[.126,.7,.28],$r=[.158,.7,.28],zs=[0,.885,0],nt={root:0,hips:1,body:2,head:3,browL:7,browR:8,waves:[[4,15],[5,6],[12,30]],bead:9,lid:10,grin:11,neck:13,lipMid:14,crown:15,cable:27,deck:30,motor:31,box:32,handle:33,stars:[38,39,40],lip:40,jaw:41,yarn:41,feet:[34,35,36,37],mug:42,tea:43,handThread:44},wo=t=>{let e=t<0?16:23;return{thigh:e,shin:e+1,hem:e+2,shoe:e+3,arm:e+4,fore:e+5,hand:e+6,yoke:t<0?33:43,cuffPin:t<0?31:32,relaxed:t<0?45:44}},ks=[.224,.261,.295,.33,.38],Ss=t=>t<0?[17,34,35,36,16]:[24,37,38,39,23];var nr=.247,sr=.288,Wt={front:nr,back:sr,radius:(nr+sr)*.5,offset:(sr-nr)*.5},rr=[-1,1].flatMap(t=>[-1,1].map(e=>[t*.283,.12,1+(e>0?Wt.front:-Wt.back)])),ss=t=>[-.237,.215,.922+t*.078];function ea(t,e){let[o,n,a]=ss(t),i=e*Math.PI/5,d=e%2?.013:.026,h=d*Math.cos(i),f=d*Math.sin(i);return[o+h,n+.154*h-.0024*Math.cos(i*2),a+f]}var Me=(...t)=>new qo.Vector3(...t),xt=(t,e=1)=>Me(t[0]*e,t[1],t[2]),To=()=>new qo.Matrix4,$e=(t=0,e=0,o=0)=>new qo.Quaternion().setFromEuler(new qo.Euler(t,e,o,"YXZ")),mt=(t,e,o,n=Me(1,1,1))=>To().compose(e,o,n).multiply(To().makeTranslation(-t.x,-t.y,-t.z)),Dt=(t,e)=>mt(t,t,e),Nt=To().makeScale(0,0,0);function ar(t,e,o=!1,n=!1,a=!1){let i=t.bones;for(let d of i)d.identity();for(let d of e.bones)d.identity();i[nt.lid].copy(Nt),i[nt.lip].copy(Nt),i[nt.jaw].copy(Nt),i[nt.mug].copy(Nt);for(let d of nt.stars)e.bones[d].copy(Nt);for(let d of[-1,1]){let h=wo(d);if(i[h.relaxed].copy(o?Nt:To()),o||i[h.hand].copy(Nt),n||a){let c=d<0?.173:-.193,x=-d*.32,p=xt(kn,d),r=xt(os,d),s=xt(ln,d),l=xt(ln,d);l.z+=c,l.y+=d<0?.025:.064;let k=p.clone().lerp(l,.48).add(Me(0,.012,.032));i[h.thigh].copy(Zo(p,r,p,k)),i[h.shin].copy(Zo(r,s,k,l)),i[h.shoe].copy(mt(s,l,$e(-x,0,0))),i[h.hem].copy(i[h.shin]),oa(i,d)}if(!o||o==="drive")continue;let f=xt(Qo,d);if(lr(t,d,f,xt(qs,d).add(Me(0,n?.047:0,n?.094:0)),$e(-Ne/2),.04),n){i[h.hand].copy(Nt),d<0&&i[nt.mug].copy(Nt);let c=xt(cn,d),x=c.clone().applyMatrix4(i[h.cuffPin]);i[h.relaxed].copy(mt(c,x,$e(-1.69,0,0))),i[h.cuffPin].copy(i[h.relaxed])}}}function Zo(t,e,o,n,a=0){let i=e.clone().sub(t),d=n.clone().sub(o),h=d.length()/i.length(),f=i.normalize(),c=d.normalize(),x=$e(0,a),p=new qo.Quaternion().setFromUnitVectors(f.clone().applyQuaternion(x),c).multiply(x),r=new qo.Quaternion().setFromUnitVectors(Me(0,1,0),f),s=mt(t,o,p),l=Dt(t,r);return s.multiply(l).multiply(mt(t,t,$e(),Me(1,h,1))).multiply(l.clone().invert())}function ta(t,e,o,n,a,i,d,h,f){let c=Ss(e),x=xt(kn,e),p=xt(ln,e),r=x.clone().sub(p).normalize(),s=n.clone().lerp(o,.5),l=n.distanceTo(o),k=pe(1e-4,Le(.212*l,d*.576)),z=2*ut(2*k,l),u=.5*l/L(z),m=u*z*2,v=Me(),w=new qo.Quaternion,O=w.clone(),W=Me(),b=Me(1,m/(x.y-p.y),1);for(let y=0;y<c.length;y++){let V=(ks[y]-p.y)/(x.y-p.y),B=(2*V-1)*z,g=$(B),C=L(B),H=s.clone().addScaledVector(a,-u*C).addScaledVector(i,u*(g-$(z))),J=v.copy(a).multiplyScalar(-g).addScaledVector(i,-C),S=.295*K(.292,.774,V)*K(.889,.478,J.y);J.y+=S*(1-J.y),J.x*=1-S,J.z*=1-S,J.normalize(),w.setFromAxisAngle(W.set(0,1,0),xe(f,h,V+S*(1-V)*.85)),O.setFromUnitVectors(W.copy(r).applyQuaternion(w),J).multiply(w),t[c[y]].copy(mt(W.copy(p).lerp(x,V),H,O,b))}}function oa(t,e){let o=Ss(e),n=t[o[0]].elements,a=t[o[4]].elements;for(let i=1;i<o.length-1;i++){let d=K(.225,.357,ks[i]),h=t[o[i]].elements;for(let f=0;f<16;f++)h[f]=xe(n[f],a[f],d)}}function ir(t,e,o,n,a,i,d=1){let h=wo(e),f=xt(Qo,e),c=xt(ns,e),x=xt(cn,e),p=n.clone().sub(o),r=a.clone().sub(n),s=p.clone().normalize(),l=r.clone().normalize(),k=Me(0,-1,0).applyQuaternion(i),z=s.clone().lerp(l,.59).normalize(),u=$e().setFromUnitVectors(k,z).multiply(i),m=$e().setFromUnitVectors(z,s).multiply(u);function v(V,B,g,C,H,J,S){let P=H.clone().applyQuaternion(C).multiplyScalar(S),T=V.makeRotationFromQuaternion(C).scale(Me(S,S,S)).elements,F=J.sub(P);T[4]+=F.x/H.y,T[5]+=F.y/H.y,T[6]+=F.z/H.y;let U=B.clone().applyMatrix4(V);T[12]=g.x-U.x,T[13]=g.y-U.y,T[14]=g.z-U.z}let w=x.clone().sub(c),O=w.clone().applyQuaternion(i),W=t[h.fore];v(W,c,n,u,w,O.lerp(r,.38),d);let y=f.clone().applyMatrix4(W).sub(n).addScaledVector(s,-.35*p.length()).addScaledVector(l,.35*p.length());v(t[h.yoke],f,o,m,f.clone().sub(c),y,d)}function lr(t,e,o,n,a,i,d=.073,h=0,f=0){let c=t.bones,x=wo(e),p=xt(Qo,e),r=xt(ns,e),s=xt(cn,e),l=Me(0,-.071,-.016),k=n.clone().sub(l.applyQuaternion(a));c[x.hand].copy(mt(s,k,a)),c[x.cuffPin].copy(c[x.hand]),e<0&&c[nt.mug].copy(c[x.hand]);let z=k.clone().sub(o),u=z.length();z.normalize();let m=Me(e*i,-.067+h*(.026-.004*f),-.014);m.addScaledVector(z,-m.dot(z)).normalize();let v=.16,w=.132,O=ie((v*v-w*w+u*u)/(2*u),.04,u*.526),W=ie(Math.sqrt(pe(0,v*v-O*O)),.012,d+h*.022*K(.247,.159,u)),b=o.clone().addScaledVector(z,O-.002*h).addScaledVector(m,W);if(c[x.arm].copy(Zo(p,r,o,b)),ir(c,e,o,b,k,a,1+.045*h),h){let y=1+.062*h;c[x.arm].multiply(mt(p,p,$e(),Me(y,1,y)))}}import*as no from"../vendor/three.module.min.js";import*as zo from"../vendor/three.module.min.js";var na=[],cr=!0,Vo={got:0,hold(){cr=!1},release(){cr=!0;for(let t of na.splice(0))t()}};async function Sn(t){return cr||await new Promise(e=>na.push(e)),t()}async function sa(t){if(!t.body?.getReader)return t.arrayBuffer();let e=t.body.getReader(),o=[],n=0;for(;;){let{done:d,value:h}=await e.read();if(d)break;o.push(h),n+=h.length,Vo.got+=h.length}let a=new Uint8Array(n),i=0;for(let d of o)a.set(d,i),i+=d.length;return a.buffer}var Wn=[],_o=[];function aa(t){return import("./decode.js?v=7919e9f2fe4").then(({comb:e})=>e(t))}function ur(t){if(t.current||!Wn.length)return;let e=t.current=Wn.shift();t.thread.postMessage(e.args)}function ia(t){for(let o=0;o<t;o++){let n;try{n=new Worker(new URL("./decode.js?v=7919e9f2fe4",import.meta.url),{type:"module"})}catch{break}let a={thread:n,current:null};_o.push(a),n.onmessage=({data:i})=>{let{resolve:d,reject:h}=a.current;i.error?h(Error(i.error)):d(i),a.current=null,ur(a)},n.onerror=i=>{i.preventDefault(),n.terminate();let d=_o.indexOf(a);if(!(d<0))if(_o.splice(d,1),a.current&&Wn.unshift(a.current),_o.length)for(let h of _o)ur(h);else for(let h of Wn.splice(0))h.resolve(aa(h.args))}}function e(){for(let o of _o.splice(0))o.thread.terminate();Wn.length=0}return e}var Kn=(t,e=3,o=!1)=>new zo.BufferAttribute(t,e,o);function ra({position:t,directions:e,skin:o,dye:n,detail:a}){return{position:Kn(t),normal:Kn(e,4,!0),skin:Kn(o,4),dye:Kn(n,4,!0),detail:Kn(a,4)}}function Bi(t){return _o.length?new Promise((e,o)=>{Wn.push({args:t,resolve:e,reject:o});for(let n of _o)ur(n)}):aa(t)}async function jo(t,e=841,o=1,n=1,a=1,i={}){let d=await Sn(async()=>{let l=await fetch(new URL("./wool/"+t+".bin",import.meta.url));if(!l.ok)throw Error("Missing wool pattern "+t);return sa(l)}),f=await Bi({name:t,seed:e,amount:o,scale:n,portion:a,meshes:i,source:d}),c=ra(f),x=new zo.Box3().setFromArray(f.box),p=new zo.Box3().setFromArray(f.ends.box);function r(l,k=0,z=c){let u=k?new zo.InstancedBufferGeometry:new zo.BufferGeometry;return Object.assign(u.attributes,z),u.boundingBox=z===c?x:p,u.boundingSphere=u.boundingBox.getBoundingSphere(new zo.Sphere),u.setIndex(Kn(l,1)),k&&(u.instanceCount=k),u}let s=r(f.ends.index,0,ra(f.ends));return s.userData.full=f.ends.total??s.index.count,a<1&&s.setDrawRange(0,2*Math.floor(s.userData.full*.5*a)),{plain:r(f.index),plush:f.fur?r(f.fur,9):null,caster:f.shadow?r(f.shadow):null,garden:f.garden?r(f.garden):null,silver:f.silver?r(f.silver):null,ends:s}}import*as tt from"../vendor/three.module.min.js";var Tt=t=>({value:t});function la(t,e,o=!1){let n=new tt.ImageLoader,a=[],[i,d,h,f,c,x,p]=["card.jpg","floss.jpg","pressed.jpg","canopy.webp","tow.jpg","skein.jpg",...o?[]:["down.jpg"]].map(J=>{let S=new tt.Texture;return a.push(Sn(()=>n.loadAsync(new URL("./wool/"+J,import.meta.url).href)).then(P=>{S.image=P,S.needsUpdate=!0})),S}),r=Promise.all(a);p&&(p.wrapS=p.wrapT=tt.RepeatWrapping,p.anisotropy=2),c.wrapS=c.wrapT=tt.RepeatWrapping,c.anisotropy=2,f.wrapS=f.wrapT=tt.RepeatWrapping,x.wrapS=x.wrapT=tt.RepeatWrapping,x.anisotropy=2,h.wrapS=h.wrapT=tt.RepeatWrapping,h.anisotropy=o?3:1,d.wrapS=d.wrapT=tt.RepeatWrapping,d.anisotropy=o?2:1,i.wrapS=i.wrapT=tt.RepeatWrapping,i.anisotropy=o?3:1;let s=ft(31991),l=new tt.DataTexture(Uint8Array.from({length:256*256},()=>s(0,256)),256,256,tt.RedFormat);l.wrapS=l.wrapT=tt.RepeatWrapping,l.magFilter=tt.NearestFilter,l.minFilter=tt.NearestFilter,l.needsUpdate=!0;let k=new tt.Scene,z=new tt.Scene,u=new tt.Scene,m=new tt.OrthographicCamera(-1,1,1,-1,.1,40),v=new tt.DepthTexture(1024,1024,tt.UnsignedIntType);v.compareFunction=tt.LessEqualCompare,v.minFilter=v.magFilter=tt.LinearFilter;let w=new tt.WebGLRenderTarget(1024,1024,{format:tt.RedFormat,depthTexture:v,generateMipmaps:!1}),O=new tt.DepthTexture(1,1,tt.UnsignedIntType);O.compareFunction=tt.LessEqualCompare,O.minFilter=O.magFilter=tt.LinearFilter;let W=new tt.WebGLRenderTarget(1,1,{format:tt.RedFormat,depthTexture:O,generateMipmaps:!1}),b=new tt.Matrix4,y=!1;function V(){if(t.phone)return e.copyTextureToTexture(W.depthTexture,v);let{state:J,properties:S}=e,P=S?.get?.(W)?.__webglFramebuffer,T=S?.get?.(w)?.__webglFramebuffer;if(tt.REVISION!=="170"||!P||!T||!J?.bindFramebuffer)return e.copyTextureToTexture(W.depthTexture,v);let F=e.getContext(),{width:U,height:G}=w;J.bindFramebuffer(F.READ_FRAMEBUFFER,P),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,T);try{F.blitFramebuffer(0,0,U,G,0,0,U,G,F.DEPTH_BUFFER_BIT,F.NEAREST)}finally{J.bindFramebuffer(F.READ_FRAMEBUFFER,null),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}}let B=new tt.Vector3(-.54,.89,.74).normalize(),g={uReveal:Tt(!1),uGust:Tt(0),uCanopy:Tt(f),uCloth:Tt(i),uTow:Tt(c),uPress:Tt(h),uWeft:Tt(x),uDown:Tt(p||x),uNap:Tt(d),uFlecks:Tt(l),uSun:Tt(B),uDepth:Tt(v),uKey:Tt(new tt.Matrix4),uBlur:Tt(.0023),uBias:Tt(12e-5),uSunSize:Tt(1),uDusk:Tt(0),uLate:Tt(0),uStudio:Tt(1),uClock:Tt(0),uBrush:Tt([new tt.Vector3(50,50,50),new tt.Vector3(50,50,50)]),uPads:Tt(Array.from({length:4},()=>new tt.Vector3(50,50,50))),uPaw:Tt(new tt.Vector3(50,50,0)),uDent:Tt(new tt.Vector4(0,0,0,0)),uSatin:Tt(new tt.Vector4(0,0,0,0)),uFleece:Tt(t.phone?5:9)};function C(J,S,P=!0){m.left=m.bottom=-S*.5,m.right=m.top=S*.5,m.position.copy(J).addScaledVector(B,19),m.lookAt(J),m.updateProjectionMatrix(),m.updateMatrixWorld(),g.uKey.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),g.uBlur.value=(P?.023:.0172)/S,g.uSunSize.value=S,g.uBias.value=P?31e-5:77e-6,u.children.length>0&&((w.width!==W.width||!y||!b.equals(g.uKey.value))&&(W.setSize(w.width,w.height),e.setRenderTarget(W),e.render(u,m),e.setRenderTarget(null),b.copy(g.uKey.value),y=!0),e.initRenderTarget(w),V(),e.autoClear=!1),e.setRenderTarget(w),e.render(z,m),e.autoClear=!0,e.setRenderTarget(null)}function H(J){e.compile(new tt.Mesh(void 0,J),m,k)}return{scene:k,casters:z,scenery:u,baked:W,uniforms:g,sun:B,key:m,shadow:w,map:C,prepare:H,loaded:r}}var Ln=`
float hash21(vec2 p) {
  vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float softNoise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 o=vec2(1.,0.);
  return mix(mix(hash21(i),hash21(i+o.xy),f.x),mix(hash21(i+o.yx),hash21(i+1.),f.x),f.y);
}
`,fr=`
// Orthographic coordinates in the plane of the lawn. A point and its
// projection down a ray of sunshine see precisely the same gap in the leaves.
float leaves(vec3 p){
  if(uStudio>.5)return 1.;
  vec2 q=p.xz-p.y*(uSun.xz/max(.16,uSun.y));
  vec2 wind=vec2(sin(uGust*.726+q.y*2.31+q.x*.47),cos(uGust*.59+q.x*1.73));
  vec2 uv=mat2(-0.020222,-0.150423,0.125047,-0.025146)*(q+wind*.049)+vec2(0.756354,0.837825);
  #ifdef VERTEX_LEAF
    vec3 leaf=textureLod(uCanopy,uv,1.).rgb;
  #else
    vec3 leaf=texture(uCanopy,uv).rgb;
  #endif
  float over=clamp(p.y*.31+.066,.0,.76);
  float gaps=mix(mix(leaf.b,leaf.g,.669),leaf.r,over);
  if(q.y>7.95){
    // A break in the crown lets sunlight reach the stone and the seat.
    vec2 v=(q-vec2(.964,9.167)+.086*wind)*vec2(.572,.877);
    gaps+=.908*max(.0,1.-gaps)*(1.-smoothstep(.366,1.,dot(v,v)+.095*leaf.g));
  }
  return mix(mix(.053+1.047*gaps,1.,.78*smoothstep(1.66,4.43,p.y)),.726,uDusk);
}
`,jt=`
uniform sampler2D uCloth,uNap,uFlecks,uPress,uCanopy;
uniform float uGust;
uniform highp sampler2DShadow uDepth;
uniform mat4 uKey;
uniform float uBlur,uBias,uSunSize,uDusk,uClock,uLate;
#ifdef STRAND
  const float uStudio=0.;
#else
  uniform float uStudio;
#endif
uniform vec3 uSun;
${Ln}
const vec2 disc[12]=vec2[12](
 vec2(.11,.07),vec2(-.26,.31),vec2(.46,-.29),vec2(.12,.68),
 vec2(-.76,-.39),vec2(.74,.37),vec2(-.61,.71),vec2(-.17,-.79),
 vec2(-.9,.12),vec2(.84,-.48),vec2(-.34,-.18),vec2(.27,-.89));
${fr}
float castAt(vec3 p,vec3 n,float sky){
  vec3 uv=(uKey*vec4(p+n*uBias*29.,1.)).xyz*.5+.5;
  if(any(lessThan(uv.xy,vec2(.002)))||any(greaterThan(uv.xy,vec2(.998))))return sky;
  float angle=hash21(gl_FragCoord.xy)*6.28318;
  mat2 rot=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  uv.z-=uBias*(1.45-abs(dot(n,uSun))*.61);
  float s=0.;
  if(uStudio>.5){
    for(int i=0;i<9;i++)s+=texture(uDepth,uv+vec3(uBlur*(rot*disc[i]),0.));
    return s/9.;
  }
  // Five bilinear comparisons, rotating the four outside taps to avoid a
  // visible grid at the edge of a tuft's shadow.
  vec3 x=vec3(rot[0]*uBlur*.723,0.),y=vec3(rot[1]*uBlur*.723,0.);
  s=texture(uDepth,uv)+texture(uDepth,uv+x)+texture(uDepth,uv-x)
    +texture(uDepth,uv+y)+texture(uDepth,uv-y);
  return s*(sky*.2);
}
float contact(vec3 p,vec3 n){
  return castAt(p,n,leaves(p));
}
vec3 wool(vec3 p,vec3 n,out float fleck) {
  vec3 weight=n*n;weight*=weight;weight/=max(.001,dot(weight,vec3(1.)));
  vec3 a=texture(uCloth,p.yz).rgb-.5;
  vec3 b=texture(uCloth,p.zx).rgb-.5;
  vec3 c=texture(uCloth,p.xy).rgb-.5;
  fleck=dot(vec3(a.r,b.r,c.r),weight);
  vec3 d=vec3(0.,a.gb)*weight.x+vec3(b.b,0.,b.g)*weight.y+vec3(c.gb,0.)*weight.z;
  return d-n*dot(d,n);
}
float nap(vec3 p,vec3 n){
  vec3 weight=n*n;weight*=weight;weight/=max(.001,dot(weight,vec3(1.)));
  vec3 sample3=vec3(texture(uNap,p.yz).r,texture(uNap,p.zx).r,texture(uNap,p.xy).r);
  return dot(sample3,weight)-.365;
}
vec3 grade(vec3 col){
  vec3 x=max(col-.83,vec3(0.));
  col=clamp(col-x+x/(1.+x*3.55),.004,1.);
  return col;
}
// A pocket of warm sky seen between the west boughs. The moving leaf
// projection still supplies all direct shadows.
vec3 evening(vec3 eyeDir){
  vec3 offset=eyeDir-normalize(vec3(-.736,.224,-1.));
  offset.y*=2.4500;
  float a=dot(offset,offset);
  vec3 back=eyeDir-normalize(vec3(-.456,.188,1.));
  back.y*=1.427;
  float b=dot(back,back);
  float mist=.125*exp(-2.3*a)+1.333*exp(-8.31*a);
  float west=smoothstep(.187,.518,-eyeDir.x);
  vec3 gleam=eyeDir-normalize(vec3(-.514,.199,-1.));
  mist*=1.-.27*west;
  mist+=2.784*exp(-463.*dot(gleam,gleam));
  mist+=.73*(.18*exp(-5.*b)+.68*exp(-53.*b)+1.057*exp(-164.*b));
  return vec3(1.036,.713,.238)*mist*(1.-uDusk)*.86;
}
vec3 lit(vec3 p,vec3 n,vec3 N,vec3 V,vec3 albedo,float ao,float gloss,float shadow){
  float nv=max(0.,dot(N,V));
  float rim=(1.-nv)*(1.-nv);
  float nl=dot(n,uSun);
  float wrap=clamp((nl+.32)*.758,0.,1.);
  float top=n.y*.5+.5;
  if(uStudio<.5){
    float bright=wrap*shadow;
    vec3 sky=mix(vec3(.607,.515,.453),vec3(.816,.853,.916),top);
    sky+=vec3(.082,.069,.043)*nv;
    // Evening light from the windows reaches the first few metres of grass.
    // It rolls off up the wall above the lintel and along the side beds.
    vec3 practical=vec3(.201,.119,.046)*(1.-smoothstep(.4,5.,length(vec2(.56,1.)*(p.xz-vec2(.32,-5.72)))))
      *(1.-smoothstep(1.715,3.891,p.y));
    if(uDusk>.21){
      bool wall=p.x>4.67;
      float t=wall?(p.z+5.196)/.481:(p.x+4.714)/.497;
      float q=fract(t)-.5;
      vec3 cable=wall?vec3(4.77,1.584,p.z-q*.481):vec3(p.x-q*.497,2.418,-5.122);
      float live=wall?.487+.173*t/33.:.282+.205*t/19.;
      vec3 toLamp=cable-p;
      practical+=vec3(1.811,.886,.207)*smoothstep(live-.038,live+.017,uDusk)/
        (1.+dot(toLamp,toLamp)*31.2);
    }
    vec3 amber=vec3(.811,.652,.396)*bright;
    float glow=exp(-.2*dot(p-vec3(-3.15,1.,1.337),p-vec3(-3.15,1.,1.337)));
    sky+=vec3(.097,.055,.029)*glow;
    // Blue hour. The soft side light is from the last strip of open
    // western sky, warm on the pile and much less hard than the day sun.
    vec3 sunset=mix(vec3(.312,.279,.294),vec3(.533,.526,.572),top)+practical+
       vec3(.559,.364,.164)*wrap*(.422+.361*shadow)+vec3(.046,.044,.033)*nv;
    vec3 colour=albedo*mix(sky+amber,sunset,uDusk);
    float soft=clamp(.3+.74*dot(N,uSun),.0,1.);
    float backlight=pow(clamp(1.-nv,.0,1.),3.6)*(.18+.82*soft);
    float rimKey=.314+.827*shadow;
    vec3 hair=vec3(1.,.716,.38)*backlight*rimKey*(.354+.246*gloss);
    vec3 velvet=mix(vec3(.053,.043,.035),albedo*.24,.396)*rim;
    colour+=gloss*(mix(1.,.563,uDusk)*(hair+velvet*(.66+rimKey*wrap)));
    return colour*(.213+.793*ao)*mix(vec3(.947,.846,.811),vec3(1.),ao);
  }
  vec3 sky=mix(vec3(.558,.48,.388),vec3(.67,.693,.709),top);
  vec3 ambient=sky+vec3(.057,.04,.031)*max(0.,dot(n,V));
  vec3 warm=vec3(.398,.359,.327)*wrap*shadow;
  vec3 shade=(ambient+warm)*albedo;
  float backlight=pow(max(0.,dot(n,normalize(vec3(.5,.7,-.6)))),1.8);
  vec3 edge=mix(vec3(.098,.087,.073),albedo*.28,.44);
  shade+=gloss*(edge*rim*(.66+.8*wrap*shadow)+vec3(.13,.094,.062)*backlight*rim);
  return shade*(.22+.784*ao)*mix(vec3(.92,.86,.83),vec3(1.),ao);
}
`,Tn=`
float footBed(vec3 a,vec3 b,vec2 p){
  // An oblong footprint, narrow across its two round ends. Let its
  // pin shadow open at the heel even while the toe is still planted.
  vec2 d=b.xz-a.xz;
  float inv=1./max(.0005,dot(d,d));
  float along=dot(p-a.xz,d)*inv;
  vec3 close=mix(a,b,clamp(along,0.,1.));
  vec2 offset=close.xz-p;
  float h=max(0.,mix(a.y,b.y,clamp(along,-.293,1.293))-.007);
  float dist=dot(offset,offset);
  float cap=dot(offset,d);
  float r=dist+1.491*cap*cap*inv;
  float spread=1./(1.+8.675*h);
  float reach=clamp(abs(along-.5),0.,.782);
  // The axis runs along the sole in a stride, across its short
  // heel when seated. Lose the toe shadow as the toe lifts.
  float tip=1.-smoothstep(.011,.032,dot(d,d));
  float lip=mix(0.1170,0.0680,tip)-.017*smoothstep(.258,.758,reach);
  float shade=1.-smoothstep(lip-.028-h*.41,lip+.041+h*.41,sqrt(r));
  return 0.294*exp(-dist*18.77*spread)*spread+.861*exp(-10.1000*h)*shade;
}
`,Ks=`
float treadBed(vec2 local){
  vec2 wheel=abs(abs(local-vec2(0.,1.-${Wt.offset}))-vec2(.283,${Wt.radius}));
  // The four corners block the sky too. Measure from the nearest
  // part of each folded panel, then soften with distance from the nap.
  vec2 box=max(abs(local-vec2(0.,.547))-vec2(.0983,.0534),vec2(0.));
  vec2 belly=max(abs(local-vec2(0.,1.))-vec2(.1367,.1634),vec2(0.));
  vec2 edge=max(wheel-vec2(.018,.004),vec2(0.));
  float shade=.779*exp(-dot(edge,edge)*191.73)+
    .656*exp(-57.*dot(belly,belly))+.835*exp(-77.*dot(box,box));
  return shade;
}
`,Ws=`
uniform vec3 uPaw,uPads[4],uBrush[2];
float pawShadow(vec2 p,float floorY){
  float animal=.766*exp(-dot(p-uPaw.xy,p-uPaw.xy)*59.)*uPaw.z;
  if(uPaw.z>.003&&dot(p-uPaw.xy,p-uPaw.xy)<.21){
    float pads=0.;
    for(int i=0;i<4;i++){
      vec2 r=p-uPads[i].xz;
      pads=max(pads,(1.-smoothstep(.028,.119,uPads[i].y-floorY))*(.912*exp(-dot(r,r)*626.)+.372*exp(-dot(r,r)*217.)));
    }
    if(min(uBrush[0].y,uBrush[1].y)-floorY<.16){
      vec2 line=uBrush[1].xz-uBrush[0].xz;
      float t=clamp(dot(line,p-uBrush[0].xz)/max(.0001,dot(line,line)),0.,1.);
      vec3 curl=mix(uBrush[0],uBrush[1],t);
      vec2 d=p-curl.xz;
      float h=1.-smoothstep(.034,.141,curl.y-floorY);
      pads=max(pads,h*(.873*exp(-dot(d,d)*436.)+.458*exp(-dot(d,d)*114.)));
    }
    animal=max(animal,pads);
  }
  return animal;
}
`;var pr=`
uniform mat4 uBones[46];
uniform bool uMachine;
uniform float uFleece,uOnlyArms,uSettle,uStudio,uAside;
uniform vec4 uFinder;
uniform int uCount;
attribute vec4 dye,skin,detail;
#if defined(FLEECE) || defined(LINT)
  // The moving canopy is soft at the scale of a fibre. Sample it at
  // its ends. The surface underneath still samples per fragment.
  uniform float uGust,uDusk;
  uniform vec3 uSun;
  uniform sampler2D uCanopy;
  #define VERTEX_LEAF
  ${fr}
#endif
#ifndef CAST
varying vec3 vWorld,vNormal,vMass;
varying vec4 vColour,vInfo;
#if defined(FLEECE) || defined(LINT)
  varying float vClear;
#endif
#ifndef LINT
varying vec3 vBind;
#endif
#ifdef FABRIC
varying vec3 vBindN;
varying vec2 vLock;
#endif
// Bake independent pieces. The occlusion between them belongs to the
// moving joints. Distances below are in the same frame as the doll.
float underArm(vec3 p,int arm,float s){
  mat4 m=uBones[arm];
  vec3 a=(m*vec4(.154*s,.797,.007,1.)).xyz;
  vec3 axis=(m*vec4(.222*s,.641,.019,1.)).xyz-a;
  vec3 d=p-a;
  float t=clamp(dot(d,axis)/max(.001,dot(axis,axis)),0.,.861);
  return length(d-t*axis)-mix(.076,.066,t);
}
float shirt(vec3 p,float sleeve){
  vec3 h=(uBones[3]*vec4(0.,1.106,.012,1.)).xyz;
  float chin=smoothstep(.218,.334,length(p-h));
  float shade=0.41+0.59*chin;
  // The dragging edge of the hair is deeper than the shadow map
  // can resolve at this scale. Use the two lower curves and their
  // moving tips to keep a soft contact on both sleeves.
  vec3 l=(uBones[5]*vec4(-0.231,0.878,-0.116,1.)).xyz;
  vec3 r=(uBones[6]*vec4( 0.231,0.878,-0.116,1.)).xyz;
  vec3 a=(uBones[4]*vec4(-.111,0.905,-.245,1.)).xyz;
  vec3 b=(uBones[15]*vec4(.111,0.905,-.245,1.)).xyz;
  vec3 q=p;
  float reach=min(min(length(q-l),length(q-r)),min(length(q-a),length(q-b)));
  shade*=1.-0.493*(1.-smoothstep(0.093,0.19,reach))*smoothstep(.576,.712,p.y);
  if(sleeve<6.5){
    float gap=min(underArm(p,20,-1.),underArm(p,27,1.));
    shade*=.718+.282*smoothstep(-.006,.067,gap);
  }else{
    vec3 local=transpose(mat3(uBones[2]))*(p-uBones[2][3].xyz);
    float curve=clamp((local.y-.761)*7.,0.,1.);
    float crease=length(local.xz*vec2(.766,1.))+.042*curve;
    shade*=.745+.255*smoothstep(.126,.182,crease);
  }
  return shade;
}
#endif
void main(){
  float velvet=1.;
  int j=int(skin.x),k=int(skin.y);
  mat4 joint=uBones[j];
  if(j!=k)joint+=(uBones[k]-joint)*(skin.z/255.);
  if(uCount>0){
    int item=gl_InstanceID%max(uCount,1);
    joint=uBones[item];
    vec2 stem=vec2(joint[0].w,joint[2].w);
    velvet=joint[1].w;
    joint[1].w=joint[0].w=joint[2].w=0.;
    if(j>0){
      float k=length(joint[0].xyz);
      if(j==1&&k<1.08){gl_Position=vec4(2.,2.,2.,1.);return;}
      if(j==2)joint[3].xz-=stem*(1.-pow(clamp(1.+position.y/.43,0.,1.),1.59));
      joint[0].y=0.;
      joint[0].xyz=normalize(joint[0].xyz)*k;
      joint[1].xyz=vec3(0.,j==2?min(k*1.879,joint[3].y/.43):k,0.);
      joint[2].xyz=cross(joint[0].xyz,vec3(0.,1.,0.));
    }
  }
  vec3 N=normalize(normal);
  vec3 p=position;
  float layer=0.;
  #ifdef FLEECE
    layer=float(gl_InstanceID+1)/max(1.,uFleece);
    if(uCount>0)layer=float(gl_InstanceID/max(uCount,1)+1)/2.;
    float rise=detail.y==1.?.0198:detail.y==15.?.0082:.016;
    p+=N*layer*rise*dye.a*2.55;
  #endif
  vec4 local=joint*vec4(p,1.);
  // Cushioned contact. As the puppet sits down, the wool in the last
  // few centimetres compresses against the baize. Apply the same map
  // to the clothing, stray filaments and lighting pass. Carry the
  // normal by the inverse derivative so the bend picks up the light.
  float slope=1.;
  if(uSettle>0.&&local.y<.212){
    float f=clamp(local.y/.212,0.,1.);
    float room=1.-f*f*(3.-2.*f);
    float weight=uSettle*.859;
    if(j==19||j==26)weight*=.692;
    float dif=max(.0,local.y+.009);
    slope+=weight*(dif*6.*f*(1.-f)/.212-room);
    local.y-=room*weight*dif;
  }
  vec4 world=modelMatrix*local;
  #ifdef CAST
    gl_Position=projectionMatrix*viewMatrix*world;
  #else
    // A second optical centre for the near grip. Apply it only to the
    // projected position. Lighting, contacts and shadow stay in the world.
    vec4 optic=world;
    if(uFinder.w>0.&&(uOnlyArms>.5||j==33)){
      vec3 lens=local.xyz;
      float amount=1.;
      if(uOnlyArms<.5)amount=clamp((lens.y-.245)/.402,0.,1.);
      else if(j!=22&&j!=29){
        // Continue the forearm out past the lens along the wrist axis.
        float d=max(0.,position.y-.5195);
        float side=sign(p.x);
        vec3 line=(uBones[side<0.?31:32]*vec4(p,1.)).xyz;
        // The elbows end behind the eye even with the camera at
        // the far limits of a drag. Ease into that foreshortening.
        float beyond=max(0.,d-.046)+4.81*pow(max(0.,.0455-abs(d-.046)),2.);
        float roll=smoothstep(.0,.022,d);
        float curve=smoothstep(.0,.068,d);
        line.x+=(p.x-.246*side)*(.222*roll-.261*curve);
        line.y+=(p.z-.042)*(.211*roll-.062*curve)-.003*curve;
        line.z-=(p.z-.047)*.201*curve;
        line.x+=side*(d*2.382-1.973*beyond);
        line.y-=d*.206+beyond*1.813;
        line.z-=d*.136+beyond*1.539;
        lens=mix(lens,line,(.892+.108*smoothstep(.046,.129,d))*smoothstep(.0,.037,uFinder.w));
      }
      if(uOnlyArms>.5){
        vec3 wristStart=lens;
        // Roll the lens into the crease at the wrist. Apply the same
        // displacement on the palm, the sleeve edge and every fibre.
        float edge=abs(p.x)-.246;
        float wrist=smoothstep(.456,.518,position.y);
        float arm=smoothstep(.518,.586,position.y);
        float heel=1.-smoothstep(.477,.531,position.y);
        lens.x+=sign(lens.x)*(wrist*(.005-.265*edge)-.009*arm);
        lens.y+=wrist*(.36*edge-.203*(p.z-.03)-.007)-.004*arm;
        lens.y+=heel*clamp(.7-lens.y,.0,.051)*.426;
        lens.z+=wrist*(.233*edge+.012)+.047*arm;
        lens=mix(wristStart,lens,smoothstep(.0,.037,uFinder.w));
      }
      vec2 a=lens.yz-vec2(.70,.28);
      float c=cos(uFinder.w),s=sin(uFinder.w);
      vec2 swing=mat2(c,s,-s,c)*a-a;
      float span=mix(lens.x,clamp(lens.x*1.472,-.158,.158),.684);
      float lateral=span*uFinder.x;
      if(j==33&&detail.z>.5){
        // Carry the rigid rails from the pivots to the underside of
        // the grip. The cable has slack between the two ferrules.
        float t=clamp(dot(p.yz-vec2(.252,.765),vec2(.45,-.485))/.436,0.,1.);
        float reach=max(0.,uFinder.x);
        amount=mix(amount,t,.947);
        bool lead=detail.z>1.5;
        float crossbar=lead?-.021-.038*(1.-amount):-.016-.016*(1.-amount);
        lateral+=reach*(sign(lens.x)*crossbar-span);
        if(lead)lens.z+=reach*.215*amount*(1.-amount);
      }
      lens+=vec3(lateral,uFinder.yz+swing)*amount;
      optic=modelMatrix*vec4(lens,1.);
    }
    if(uAside>0.){
      float follow=uMachine?(j==33||j==27?clamp((local.y-.25)/.447,0.,1.):0.):1.;
      optic.z+=uAside*follow;
    }
    vec4 film=viewMatrix*optic;
    gl_Position=projectionMatrix*film;
    // The foreground butterfly has its own continuous macro lens
    // across the join between the two garden shots.
    if(uFinder.w<0.)gl_Position.xy=uFinder.xy*film.xy;
    vWorld=world.xyz;
    #ifdef VERTEX_LEAF
      vClear=leaves(vWorld);
    #endif
    mat3 turn=mat3(modelMatrix)*mat3(joint);
    vec3 bent=turn*N;
    bent.y/=slope;
    vNormal=normalize(bent);
    vMass=turn*((p-vec3(0.,1.132,-.044))*vec3(1.,.911,1.076));
    #ifndef LINT
      vBind=position*(detail.y==11.||detail.y==12.?3.83:detail.y==13.?7.64:1.);
    #endif
    #ifdef FABRIC
      if(uOnlyArms>.5&&detail.y==9.){
        // The arm extends toward the lens. Work in the stretched
        // cloth coordinates to keep the gauge of the wool constant.
        vBind.y+=max(0.,position.y-.517)*1.681;
      }
      vBindN=N;vLock=detail.zw/127.-1.;
    #endif
    vColour=dye;
    #ifdef VELVET
      vColour.a*=min(1.,velvet);
    #endif
    if(detail.y==5.||detail.y==10.||detail.y==11.){
      // Contact under each bead lifts off with the bead itself.
      vec3 bead=detail.y==10.?uBones[4][0].xyz:detail.y==11.?uBones[3][0].xyz:uBones[9][0].xyz;
      float open=step(.01,dot(bead,bead));
      vColour.rgb*=1.-mix(.075,.688,open)*detail.x/255.;
    }
    vInfo=vec4(skin.w/255.,detail.y,detail.x/255.,layer);
    if(uCount>0&&detail.y==4.)vInfo.z=max(0.,velvet-1.);
    if(detail.y==5.&&dot(uBones[9][0].xyz,uBones[9][0].xyz)<.01)vInfo.z=0.;
    // The underside of the running board and the tread see very
    // little of the sky. Let the contact travel to the next stitch
    // as the wheel rolls. The lit tips continue around the rim.
    if(uMachine&&(j>=34&&j<=37||j==30)&&uStudio<.5&&vWorld.y<.143){
      float under=j==30?.481*(1.-smoothstep(.041,.143,vWorld.y)):
         .797*(1.-smoothstep(.003,.087,vWorld.y));
      vInfo.x*=1.-under;
      vColour.rgb*=1.-.313*under;
    }
    // The seat opens and closes as his legs alternate. Occlusion
    // in the unposed pattern includes the cloth inside its other half.
    // Keep the outer face and carry the contact with the shirt hem.
    if(detail.y==8.&&position.y>.214){
      mat4 hips=uBones[1];
      vec3 localHem=local.xyz-(hips*vec4(.0,.507,.0,1.)).xyz;
      float depth=-dot(localHem,hips[1].xyz);
      float across=abs(dot(localHem,hips[0].xyz));
      float tuck=smoothstep(-.004,0.0830,depth);
      float centre=(1.-smoothstep(.0,0.0490,across))*smoothstep(.048,.138,depth);
      float shape=mix(0.2260,0.9360,tuck)*(1.-0.3400*centre);
      // As the opposite leg passes it takes away a strip of light.
      float s=position.x<0.?1.:-1.;
      vec3 top=(hips*vec4(.108*s,.46,0.,1.)).xyz;
      vec3 knee=(uBones[s>0.?38:35]*vec4(.113*s,.295,.011,1.)).xyz;
      vec3 axis=knee-top;
      vec3 p=local.xyz-top;
      vec3 t=p-axis*clamp(dot(p,axis)/max(.0004,dot(axis,axis)),0.,1.);
      float gloom=1.-smoothstep(.098,0.2040,length(t));
      float inSeam=(1.-smoothstep(.003,0.0310,across))*smoothstep(.025,.105,depth);
      shape*=1.-0.7120*gloom*smoothstep(.026,.127,depth)-0.4160*inSeam;
      float stretch=smoothstep(0.2810,0.3820,position.y);
      vInfo.x=mix(vInfo.x,mix(shape,vInfo.x,0.0280),stretch);
    }
    // The bottom few stitches go into shade as the heel settles.
    if(detail.y==14.&&(j==19||j==26)){
      vInfo.x*=1.-(1.-smoothstep(.002,.073,vWorld.y))*.544*(1.-.864*uStudio);
    }
    if(uSettle>0.)vInfo.x*=1.-uSettle*.612*(1.-smoothstep(.004,.126,local.y));
    if(detail.y==6.||detail.y==7.)vInfo.x*=shirt(local.xyz,detail.y);
    if(detail.y==9.&&(j==21||j==28)){
      // Shade the crease beneath the moving lip of the sleeve. Its
      // baked contact belongs to the hanging arm on the model sheet.
      if(uOnlyArms>.5)vInfo.x=mix(vInfo.x,.967,smoothstep(.608,.666,p.y));
      else{
        float s=j==21?-1.:1.;
        mat4 arm=uBones[j-1];
        vec3 A=(arm*vec4(.154*s,.797,.007,1.)).xyz;
        vec3 U=(arm*vec4(.068*s,-.156,.012,0.)).xyz;
        vec3 edge=local.xyz-(A+.817*U);
        vec3 axis=normalize(U);
        float past=dot(edge,axis);
        float dist=past+.441*(length(edge-axis*past)-.064);
        float contact=.601+.399*smoothstep(-.008,.066,dist);
        vInfo.x=mix(vInfo.x,contact,.921*smoothstep(.546,.64,p.y));
      }
    }
  #endif
}
`,dr=`
#ifndef CAST
varying vec3 vWorld,vNormal,vMass;
varying vec4 vColour,vInfo;
#if defined(FLEECE) || defined(LINT)
  varying float vClear;
#endif
#ifndef LINT
varying vec3 vBind;
#endif
#ifdef FABRIC
varying vec3 vBindN;
varying vec2 vLock;
#endif
#endif
${jt}
uniform int uCount;
uniform bool uRoves;
uniform sampler2D uTow;
uniform float uBodyNap,uLoft;
uniform vec4 uFinder;
// Stronger forward scatter in the raised wool at the crown. Use
// the whole head for the roll-off, individual curls for local contrast.
float sunward(vec3 N,vec3 V,float ao){
  if(uStudio>.5)return 0.;
  vec3 n=normalize(vMass);
  vec3 key=normalize(vec3(-.979,.699,.522));
  float veil=dot(n,key)+.347*(1.-smoothstep(-.6,.21,n.y))+.095*smoothstep(.228,.713,n.y);
  float v=dot(n,V);
  float through=smoothstep(-.271,.652,veil)*pow(clamp(1.-v,0.,1.),1.249);
  float crest=smoothstep(.095,.741,veil);
  float scatter=clamp(.271+.775*dot(N,key),0.,1.);
  #if defined(FLEECE) || defined(LINT)
    float light=vClear;
  #else
    float light=leaves(vWorld);
  #endif
  return (.408*crest+.836*through)*(.531+.574*light)*(.263+.821*scatter)
     *mix(1.,.063,uDusk)*smoothstep(.259,.896,ao);
}
vec3 glassEye(vec3 N,vec3 V,float ao){
  vec3 R=reflect(-V,N);
  vec3 U=normalize(cross(vec3(0.,1.,0.),V));
  vec3 W=cross(V,U);
  // A pressed bead is slightly oval in front. Keep its one round
  // reflection on the visible glass as it turns against the cheek.
  float foot=min(.867,length(fwidth(N)));
  float blur=1.+8.4*foot*foot;
  #ifdef FABRIC
    if(vBind.y>.94){
      float side=dot(U,normalize(vMass));
      float farEye=smoothstep(.583,.912,side);
      float closeup=1.-smoothstep(.038,.318,foot);
      float windowSide=mix(-.437+.478*farEye,.413,uStudio)+.041*side;
      vec3 key=normalize(windowSide*U+(.274-.034*side)*W+.686*V);
      vec2 flaw=texture(uPress,vBind.xy*4.98+vBind.z*vec2(.651,1.74)).rg-vec2(.46);
      vec3 arc=R-key+closeup*.253*(U*flaw.x+W*flaw.y);
      float along=dot(arc,W);
      float rr=dot(arc,arc)+.277*along*along;
      float spread=mix(0.203,0.1399,closeup)+.735*foot;
      float bell=exp(-2.47*rr/(spread+.003));
      float pin=mix(1.-smoothstep(.028,spread,rr),bell,.462*closeup)/sqrt(blur);
      float sky=smoothstep(-.132,.525,R.y+.107*dot(R,U)-.079);
      vec3 horizon=vec3(.771,.867,1.)*sky*(.033+.966*max(.0,dot(N,V)))
        *(.642+.535*smoothstep(-.44,.98,R.y));
      // The wider reflection beside the catchlight breaks into a
      // thread at the rim of the glass. Ease it out below one pixel.
      float windowLight=pow(max(0.,dot(R,normalize(.532*U+.707*W+.617*V))),4.7);
      vec3 panel=normalize((1.-2.*uStudio)*(.791-.059*side)*U+.434*W-.104*V);
      float stile=dot(R,panel);
      float y=dot(R,W)-.471;
      float glint=exp(-41.*max(0.,1.-stile)-y*y*9.);
      vec3 ground=mix(vec3(.078,.061,.042),vec3(.046,.04,.032),sky);
      float edge=1.-clamp(dot(N,V),0.,1.);
      vec3 colour=ground*1.063+horizon*.105+
        windowLight*vec3(.095,.105,.134)+glint*vec3(.144,.165,.177)*closeup+
        edge*vec3(.024,.023,.017)+.015*flaw.x*closeup;
      float spark=(0.939-.064*closeup)*pin+.109*pow(max(.0,dot(R,key)),10.3);
      return colour*(.31+.763*ao)+spark*vec3(1.,.952,.912);
    }
  #endif
  vec3 catchLight=normalize(-.229*U+.364*W+.681*V);
  float e=max(0.,dot(R,catchLight));
  // At miniature scale allow for the whole width of the pixel.
  float pin=pow(e,19.84/blur)/sqrt(blur);
  float reflection=smoothstep(-.44,.98,R.y);
  float edge=1.-clamp(dot(N,V),0.,1.);
  vec3 colour=vec3(.058,.048,.042)+reflection*vec3(.118,.116,.107)+edge*vec3(.057,.048,.042);
  colour+=vec3(.071,.071,.068)*pow(max(0.,dot(R,W)),3.);
  return colour*(.37+.694*ao)+(.781*pin+.286*pow(e,7.))*vec3(1.,.985,.911);
}
void main(){
  vec3 V=normalize(cameraPosition-vWorld),N=normalize(vNormal);
  float ao=vInfo.x;
  if(abs(vInfo.y-1.)<.2)ao=max(ao,.487+.21*ao);
  vec3 dye=vColour.rgb;
  #ifdef FLEECE
    vec3 P=(vBind+vInfo.w*.008*vec3(.32,-1.,.25));
    vec2 uv=(P.xy+P.z*vec2(.84,.62))*2.67;
    uv+=P.yz*1.38+vInfo.w*.019*vec2(P.z,-P.x)+.027*vec2(sin(P.z*99.+4.*P.x),cos(P.z*97.+13.*P.y));
    float card;
    // No flyaway plies through the glass. The wool grows back
    // in the same exposure that the bead swaps for its eyelid.
    if((abs(vInfo.y-5.)<.1||abs(vInfo.y-10.)<.1)&&vInfo.z>.134)discard;
    if(uFinder.w>0.){
      // The back of the wrist fills hundreds of pixels. Use a rotated
      // 3D lattice here to avoid stretching a single projection edge-on.
      vec3 q=mat3(.866,.5,0.,-.25,.433,.866,.433,-.75,.5)*P;
      ivec3 cell=ivec3(floor(q*2368.));
      card=texelFetch(uFlecks,(cell.xy+cell.z*ivec2(31,147))&ivec2(255),0).r;
      // The finder starts at zero under the lip of the frame. Dissolve
      // the distant flock into the wrist detail before the hands rise.
      if(uFinder.w<.04)card=mix(texture(uFlecks,uv).r,card,smoothstep(0.,.04,uFinder.w));
    }else card=texture(uFlecks,uv).r;
    float density=card-.592-.388*vInfo.w;
    if(density<0.)discard;
    float edge=1.-max(dot(V,N),0.);
    float a=(.066+.31*edge)*(1.-.71*vInfo.w);
    if(uFinder.w>0.)a*=mix(1.,vInfo.y>14.5&&vInfo.y<15.5?mix(.997,.985,edge):mix(.686,.89,edge),smoothstep(0.,.04,uFinder.w));
    float wrap=max(0.,dot(N,uSun));
    vec3 light=dye*(.73+.37*wrap)+vec3(.09,.079,.057)*(.59+.89*edge)*card;
    if(uStudio<.5){
      float halo=wrap*(.35+.65*vClear);
      light+=(edge*.37+.1)*halo*vec3(1.,.752,.515);
      light*=mix(vec3(1.),vec3(.702,.624,.564),uDusk);
    }
    if(abs(vInfo.y-1.)<.2){
      float k=sunward(N,V,ao);
      light+=vec3(1.,.699,.331)*k*(.613+.76*card);
      a*=1.718+.688*k;light*=.893;
    }
    if(uRoves&&uStudio<.5){
      light*=mix(vec3(.847,.764,.766),vec3(1.),uDusk);
      a*=(.924+.854*edge)*(1.-.159*uDusk);
    }
    gl_FragColor=vec4(light*(.32+.7*ao),a*uLoft);
  #elif defined LINT
    float nl=dot(N,uSun),edge=1.-max(0.,dot(N,V));
    float brightness=.779+.36*max(nl,0.)+.09*edge;
    vec3 light=dye*brightness+vec3(.068,.046,.029)*(.43+edge)*(.54+max(0.,nl));
    if(uStudio<.5){
      float key=clamp(.36+.65*nl,0.,1.)*(.17+.85*vClear);
      light+=vec3(1.,.684,.38)*key*(.13+.43*edge);
      light*=mix(vec3(1.),vec3(.731,.611,.527),uDusk);
    }
    float strength=(uStudio>1.5?.606:.38)+.17*edge;
    if(uCount>0&&uStudio>.5){strength*=0.767;light*=mix(vec3(.762,.674,.513),vec3(.963,.899,.739),smoothstep(-.153,.759,nl));}
    if(uStudio<.5&&uCount>0){light*=vec3(0.9040,0.8507,0.7829); strength*=0.724;
      if(vInfo.y<.5&&dye.r>dye.g){
        light=mix(light,dye*vec3(1.,.833,.571),0.4360);
        light+=vec3(1.,.669,.128)*0.1570*(.26+.764*max(.0,nl));
        strength*=1.1410;
      }}
    if(uRoves&&uStudio<.5){
      strength*=mix(.765+.384*edge,.738,uDusk);
      light*=mix(vec3(.792,.724,.746),vec3(1.),uDusk);
    }
    if(vInfo.y>5.5&&vInfo.y<7.5&&uStudio<.5){
      float day=1.-uDusk;
      light*=1.-day*(.092+.146*max(.0,nl)*vClear);
      strength*=1.+day*(.249*edge-.069);
    }
    if(abs(vInfo.y-8.)<.2){
        strength*=0.5139+0.4628*edge;
        light*=vec3(1.06,.99,.89);
        light+=vec3(.082,.047,.038)*uDusk;
      }
    if(abs(vInfo.y-14.)<.1){
      strength*=(1.026+.577*edge)*(1.-.558*(1.-smoothstep(-.009,.088,vWorld.y))*(1.-uStudio));
      strength*=1.-0.720*smoothstep(.28,.88,-N.y);
      light+=vec3(1.,.889,.776)*.071;
    }
    if(abs(vInfo.y-5.)<.2)strength*=.748;
    if(vInfo.y>15.5&&vInfo.y<18.5)strength*=.884*(.733+.554*edge);
    if(abs(vInfo.y-11.5)<.51){
      float sun=max(0.,nl)*(.339+.661*vClear)*(1.-uDusk)*(1.-uStudio);
      strength*=.94*(.466+1.016*edge);
      light*=vec3(.939,.914,.823);
      light+=vec3(1.,.777,.482)*sun*(.140+.195*edge);
      light+=vec3(1.,.798,.538)*.237*uDusk*(.43+.57*edge);
      strength*=1.-.221*uDusk;
    }
    if(uFinder.w>0.&&abs(vInfo.y-9.)<.2)strength*=.624+.42*edge;
    if(abs(vInfo.y-15.)<.2)strength+=.041;
    if(abs(vInfo.y-1.)<.2){
      float k=sunward(N,V,ao);
      light=.929*light+vec3(.932,.56,.264)*k*(.932+.362*edge);
      light*=1.031-.276*smoothstep(.087,.936,k);
      strength*=0.84*(.858+.611*edge+.166*k)*smoothstep(.05,.816,ao);
    }
    if(vInfo.y>50.5){
      float pale=step(51.5,vInfo.y);
      light=mix(.687*light,.831*dye+.021,pale);
      strength=mix(.618,.754,pale);
    }
    gl_FragColor=vec4(grade(light*(.36+.73*ao)),vColour.a*strength*uBodyNap);
  #else
    if(abs(vInfo.y-2.)<.2){
      gl_FragColor=vec4(glassEye(N,V,ao),1.);
      return;
    }
    float hair=float(abs(vInfo.y-1.)<.2);
    float embroider=float(abs(vInfo.y-3.)<.2);
    float grain;
    vec3 jitter=wool(vBind*1.016,normalize(vBindN),grain);
    vec3 n=normalize(N+jitter*(.40-.22*embroider));
    float mottling=texture(uCloth,(vBind.xy+vBind.z*.314)*.454).r-.5;
    float shade=1.+grain*(.145-.10*embroider+.026*hair)+mottling*.034;
    dye*=shade;
    if(uCount>0){
      float catchment=nap(vBind*2.93,normalize(vBindN));
      if(abs(vInfo.y-4.)<.1){
        vec2 uv=vec2(atan(vBind.x,vBind.z)*.357,length(vBind.xz)*.531);
        float veil=texture(uNap,uv).r-.367;
        dye+=vec3(.806,.647,.537)*(catchment*.108+grain*.073+veil*.127);
        dye+=vec3(.045,.012,-.028);
      }else dye+=vec3(.903,.857,.749)*(catchment*.344+grain*.307);
    }
    if(uRoves){
      vec3 tuft=vBind*1.841;
      vec2 flow=tuft.xy+tuft.z*vec2(.71,.27);
      flow.x+=.023*sin(flow.y*43.+flow.x*37.);
      float wisp=texture(uNap,flow*vec2(1.092,.46)).r-.382;
      float roving=texture(uNap,flow.yx*vec2(.744,1.41)).r-.375;
      dye+=vec3(.38,.32,.27)*(.77*wisp+.36*roving+.336*grain)*(1.-embroider);
    }
    bool worsted=abs(vInfo.y-8.)<.1;
    float fibre=nap(vBind*(worsted?.881:.618),normalize(vBindN));
    float filament=.94*fibre+.32*nap(vBind*1.39,normalize(vBindN));
    filament=max(filament*.43,filament)*(worsted?.51:1.);
    dye+=filament*(1.-.38*embroider)*(.34-.24*dye);
    float filamentLight=0.;
    if(hair>.5){
      vec2 uv=vec2(atan(vLock.y,vLock.x)*.159155,vInfo.z);
      // Differentiate the unit circle, avoiding an angular seam in the
      // footprint of the filter at the back of each combed lock.
      vec2 side=.159155*vec2(-vLock.y,vLock.x);
      vec2 dx=vec2(dot(dFdx(vLock),side),dFdx(uv.y));
      vec2 dy=vec2(dot(dFdy(vLock),side),dFdy(uv.y));
      float brush=textureGrad(uTow,uv,dx,dy).r-.477;
      float woolly=textureGrad(uTow,uv*vec2(1.,.53)+.372,dx*vec2(1.,.53),dy*vec2(1.,.53)).r-.477;
      float wave=.572*sin(31.416*uv.x+sin(19.*uv.y))+.347*sin(44.*uv.x-11.*uv.y);
      float clump=textureGrad(uTow,uv*vec2(1.,.412)+.61,dx*vec2(1.,.412),dy*vec2(1.,.412)).r-.479;
      filamentLight=.52*brush+.431*woolly+.344*clump+.18*wave;
      dye+=vec3(.227,.197,.157)*(filamentLight+.11*filament+.043);
      dye+=vec3(.012,.013,.009);
    }
    dye=max(dye-vec3(.013,.011,.009),vec3(.006));
    if(uStudio>1.5){
      // Keep the illumination locked to the macro camera. A fleck
      // belongs to the wool here, not to either garden backdrop.
      vec3 weave=texture(uPress,vBind.xz*1.39+vBind.y*vec2(.714,.38)).rgb;
      float ridge=nap(vBind*2.696,normalize(vBindN));
      float fly=nap(vBind*4.738,normalize(vBindN));
      float tram=nap(vBind*1.761+vec3(.328,.391,.518),normalize(vBindN));
      float velour=dot(weave-vec3(.456,.463,.469),vec3(.642,.266,.092));
      float hollow=nap(vBind*.434,normalize(vBindN));
      float card=.192*fibre+.572*ridge+.357*fly+.061*hollow+.487*tram;
      float ember=.054*grain+.076*velour+.269*card+.356*max(.0,card-.049);
      if(embroider>.5){
        float theta=atan(vLock.y,vLock.x);
        float spiral=theta+10.65*vInfo.z;
        vec2 winding=vec2(spiral*.159155,vInfo.z*.59);
        vec2 side=.159155*vec2(-vLock.y,vLock.x);
        vec2 dx=vec2(dot(dFdx(vLock),side)+1.695*dFdx(vInfo.z),.59*dFdx(vInfo.z));
        vec2 dy=vec2(dot(dFdy(vLock),side)+1.695*dFdy(vInfo.z),.59*dFdy(vInfo.z));
        float ply=textureGrad(uTow,winding,dx,dy).r-.478;
        float angle=spiral*3.;
        ember+=.049*sin(angle)+.24*ply-.114*pow(max(0.,cos(angle)),8.);
      }
      float rim=1.-max(.0,dot(V,N));
      float wrap=clamp(.327+.693*dot(N,uSun),.032,1.);
      vec3 colour=dye*(vec3(.65,.604,.563)+vec3(.469,.392,.346)*wrap);
      colour+=vec3(1.,.713,.498)*(ember+.114*rim*rim+.036*grain);
      gl_FragColor=vec4(grade(colour*(.163+.847*ao)),1.);
      return;
    }
    float shadow=contact(vWorld,N);
    vec3 result=lit(vWorld,n,N,V,dye,ao,1.-.25*embroider,shadow);
    if(uCount>0&&uStudio>.5){
      float petal=abs(vInfo.y-4.)<.1?1.:0.;
      float wax=texture(uPress,vBind.xz*8.436).g-.468;
      float wool=nap(vBind*4.131,N);
      float fluff=grain*.371+wax*.391+wool*.271;
      float light=smoothstep(-.21,.619,dot(uSun,N));
      if(vColour.r>vColour.g){
        result*=mix(vec3(.965,.907,.853)*.817,vec3(.956,.899,.804)*0.8670,petal);
        result*=mix(vec3(0.6860,0.6421,0.5742),vec3(0.8190),light);
        result+=vec3(1.,.719,.188)*.148*(1.-petal);
        result+=vec3(.754,.673,.471)*(.053+0.5110*fluff)*(.571+.429*shadow);
        result+=vec3(.984,.841,.579)*0.137*petal*(.124+light)*(.378+.622*shadow);
      }else result*=vec3(.691,.724,.472);
    }
    if(uCount>0&&uStudio<.5){
      float high=shadow*clamp(.391+.698*dot(n,uSun),0.,1.);
      if(abs(vInfo.y-4.)<.1){
        float dist=length(cameraPosition-vWorld);
        float near=1.-smoothstep(1.037,3.478,dist);
        float facing=1.-smoothstep(.627,2.16,dist);
        float key=max(0.,dot(N,uSun));
        float dry=key*key;
        float shine=smoothstep(.49,1.14,max(result.r,result.g));
        result*=vec3(.953,.98,.988)*(0.943-.069*near-.229*near*high-.106*shine);
        result*=1.-0.187*shine*(.317+.683*high);
        result+=vec3(.821,.745,.651)*(0.115*(.41+.59*facing)*(1.-.674*high)
            +.087*dry*facing+0.144*(1.-high)*(.337+.663*facing)+near*(.104*fibre+.087*grain));
        // The legs land in two rows on this roll. In its own
        // coordinates the contacts stay fixed as the stalk bows.
        if(vInfo.z>0.){
          vec2 x=vBind.xz*1000.;
          vec2 y=x+vec2(26.56,63.12);
          vec2 leg=mat2(.9,.435,-.435,.9)*y;
          vec2 wing=leg/vec2(14.,21.);
          vec2 pin=leg;
          pin.x=abs(pin.x)-9.74;
          pin.y-=9.6*clamp(floor(.5+pin.y/9.6),-1.,1.);
          float press=0.349*exp(-0.2020*dot(pin,pin));
          float shade=0.252*exp(-.87*dot(wing,wing));
          result*=1.-vInfo.z*(press+shade);
        }
      }else if(vColour.g>=vColour.r){
        result*=vec3(.984,1.,.932)*0.931;
      }else{
        float crest=clamp(.58*N.y+.52*dot(uSun,N),-.23,1.);
        result*=vec3(.956,.977,.921)*(0.917+.126*crest-.153*high);
        result+=vec3(.996,.668,.167)*(.094+.106*grain+.058*fibre);
        float rough=nap(vBind*4.347,normalize(vBindN));
        result+=vec3(.871,.711,.242)*0.1540*rough;
      }
    }
    if(uRoves&&uStudio<.5){
      // The orange and white roving scatters particularly strongly.
      // Compress the sunlight first, to retain the hand-rubbed stripes.
      float high=shadow*clamp(.391+.698*dot(n,uSun),0.,1.);
      vec3 coat=vec3(.967,.972,.969)-high*vec3(.437,.442,.443);
      result*=mix(coat,vec3(1.),uDusk);
      if(uDusk>.01){
        float cream=smoothstep(.421,.776,vColour.b);
        float twist=1.-max(0.,dot(V,n));
        float lightSide=smoothstep(-.62,.87,N.y);
        float amber=smoothstep(.436,.806,vColour.r)*(1.-cream);
        float roll=1.-smoothstep(-.471,-.226,vBind.z);
        vec3 furShade=mix(vec3(.838,.755,.661),vec3(.913,.913,.913),cream);
        vec3 pale=vec3(.971,.924,.897)*(.132+.04*lightSide+.036*twist)*cream;
        vec3 ginger=vec3(1.,.815,.641)*(.021+filament*.083+.076*roll)*amber;
        result=mix(result,result*furShade+pale+ginger,uDusk);
      }
    }
    if(vInfo.y>5.5&&(vInfo.y<9.5||vInfo.y>14.5)){
      vec3 weight=vBindN*vBindN;weight*=weight;
      weight/=max(.0001,dot(weight,vec3(1.)));
      vec3 P=vBind*vec3(.793,1.126,.962);
      vec3 light=texture(uPress,P.yz).rgb*weight.x+
        texture(uPress,P.xz).rgb*weight.y+texture(uPress,P.xy).rgb*weight.z-vec3(.452,.463,.469);
      float cord=dot(light,vec3(.659,.249,.093));
      float dyeLot=nap(vBind*.404,normalize(vBindN));
      float spot=.693*cord+.314*dyeLot+.108*filament;
      vec3 tint=vec3(.971,.897,.806);
      if(vInfo.y>14.5){
        float soft=nap(vBind*1.766,normalize(vBindN));
        float spike=nap(vBind*3.508,normalize(vBindN));
        float crest=max(0.,soft-.072);
        float warm=clamp(.761*N.y+.26,0.,1.);
        float up=(.13+.71*ao)*(.712+.277*warm);
        vec3 flax=vec3(1.,.894,.784)*up;
        float twist=.31*soft+.154*spike+.454*crest+.163*spot+.044*grain;
        if(vInfo.y<15.5){
          float sky=smoothstep(.046,.913,N.y);
          float grazing=1.-max(.0,dot(N,V));
          // Short hairs follow the roll round the bar. The two directions
          // belong to the same nap, each with its own reflected highlight.
          float theta=atan(vBind.y-.7,.28-vBind.z)*.159155;
          vec2 field=vec2(vBind.x*4.92+theta,theta);
          float roll=texture(uTow,field).r-.478;
          float roll2=texture(uTow,vec2(vBind.x*4.272-theta,theta*2.)+.352).r-.48;
          float print=.73*roll+.615*roll2+.087*grain;
          float crown=smoothstep(.582,.984,N.y+.432*print)*min(1.,grazing*3.31);
          float sun=(.467+.577*shadow)*(.638+.502*max(.0,dot(uSun,N)));
          float rim=(crown+.478*grazing*grazing*sky)*sun*(1.-uStudio)*(1.-.638*uDusk);
          result+=vec3(1.,.752,.573)*rim*(.517+1.013*twist+.447*print);
          result+=flax*(twist*(.409+.36*sky)+.241*print);
          if(uFinder.w>0.){
            // Catch only the fibres bent over the lip of the grip.
            float curl=smoothstep(-.192,1.,(vBind.y-.708)*49.);
            result+=vec3(1.,.804,.568)*.183*(.027+curl*curl*curl)*(.622+2.56*twist+.44*print)*(.284+.716*ao);
            float shine=smoothstep(.514,.957,N.y+.135*twist);
            result*=1.-.802*sky*(1.-shine*.869);
            result+=vec3(1.,.741,.528)*(.231*shine*shine*(.282+2.87*twist+.517*print)+.234*twist)*(.468+.532*ao);
            result-=vec3(.078,.048,.033)*(1.-shine)*sky;
            result+=vec3(.103,.084,.077)*smoothstep(.02,.063,twist)*shine;
          }
          result*=mix(vec3(1.),vec3(.872,.752,.536),1.-.88*sky);
        }else{
          float sky=smoothstep(-.107,.947,N.y);
          float thread=(soft*.154+spike*.078+crest*.642+.083*grain+.084*spot)*1.272;
          if(vInfo.y>17.5){
            vec2 uv=vec2(atan(vLock.y,vLock.x)*.159155,vInfo.z);
            vec2 side=.159155*vec2(-vLock.y,vLock.x);
            vec2 dx=vec2(dot(dFdx(vLock),side),dFdx(uv.y));
            vec2 dy=vec2(dot(dFdy(vLock),side),dFdy(uv.y));
            float winding=textureGrad(uTow,uv*vec2(3.,.462),dx*vec2(3.,.462),dy*vec2(3.,.462)).r-.48;
            thread+=winding*.411+.167*soft;
          }
          float turn=smoothstep(.338,.912,sky)*((1.-uStudio)*(.083+.069*shadow));
          result+=flax*thread*(.742+.256*shadow);
          result+=vec3(1.,.718,.466)*turn*(.492+.549*ao+1.74*thread);
          // Ease off the key on the two undyed rails.
          if(uFinder.w>0.&&vInfo.y<16.5&&vColour.r>.591){
            vec3 distant=result;
            float sun=shadow*smoothstep(-.342,.923,dot(N,uSun));
            float falloff=mix(.943,.694,sun);
            float down=smoothstep(.19,.82,N.y);
            float over=smoothstep(.671,1.21,result.r);
            result*=vec3(1.,.968,.944)*(falloff-.263*over*(.632+.368*sun));
            result+=vec3(1.,.875,.614)*(.047*down+.602*twist);
            result=mix(distant,result,smoothstep(0.,.04,uFinder.w));
          }
        }
      }else if(vInfo.y>8.5){
        // Short tufts pressed down by the needle and a paler halo.
        float grit=nap(vBind*1.847,normalize(vBindN));
        result*=1.-(1.-uStudio)*(.013+.044*shadow);
        result+=vec3(1.023,.801,.551)*(.079*spot+.103*grit+.039*grain+.091*fibre-.004);
        if(uFinder.w>0.){
          vec3 hand=normalize(vBindN);
          float tuft=nap(vBind*2.723,hand);
          float grainy=nap(vBind*5.236,hand);
          float surface=.464*tuft+.396*grainy+.136*grit+.072*fibre+.046*grain;
          float cut=1.-smoothstep(.028,.067,length(vBind.yz-vec2(.445,.026)));
          float forearm=smoothstep(.515,.589,vBind.y);
          float side=smoothstep(.222,.291,abs(vBind.x));
          float spread=(side-.55)*forearm;
          float saddle=smoothstep(.263,.292,abs(vBind.x))*(1.-forearm);
          float faceArm=clamp((vBind.z-.039)*22.,0.,1.);
          float fade=1.-clamp((vBind.z-.013)*17.,0.,1.);
          float cream=smoothstep(.518,.635,vBind.y);
          float seam=1.-smoothstep(.0,.016,abs(vBind.y-.519+.003*surface));
          float wrist=1.-smoothstep(.009,.052,abs(vBind.y-.509));
          float sky=smoothstep(-.421,.893,N.y);
          float roll=smoothstep(.504,.545,vBind.y);
          float raw=max(result.r,result.g);
          result*=1.-.197*smoothstep(.832,1.28,raw);
          result*=vec3(.963,.890,.841)*mix(vec3(1.),vec3(1.,.876,.733),wrist);
          result*=(1.-.093*wrist+.068*roll-.151*cut-.498*spread);
          result+=vec3(1.057,.852,.593)*(1.432*surface+.068*spot-.006)*(.32+.68*ao);
          result*=vec3(1.)-vec3(.524,.582,.620)*seam;
          result+=vec3(.221,.161,.073)*.906*sky*(.371+.629*shadow);
          float back=1.-smoothstep(.021,.081,vBind.z);
          result*=1.-.361*forearm*(.243+.757*fade)-.041*faceArm*forearm;
          result-=vec3(.093,.074,.031)*.177*spread;
          result*=(1.-.316*saddle*back);
          result+=vec3(1.,.834,.471)*.46*saddle*(.817*sky+.183*ao)*(.142+.128*hand.z+surface);
          result*=1.-.282*seam*seam*cream;
          result*=mix(vec3(1.,1.,.885),vec3(1.),forearm);
          float shade=smoothstep(-.728,.492,dot(N,uSun));
          result+=forearm*vec3(1.,.751,.426)*(.086*sky*sky+.026*surface);
          result*=1.-.166*smoothstep(.596,.682,vBind.y)*(.362+.638*shade);
          result*=1.-.123*smoothstep(.517,.856,result.r)*(1.-forearm);
          result*=vec3(1.,1.,.958);
        }
      }else if(vInfo.y>7.5){
        float loop=max(.0,fibre-.061);
        result+=vec3(1.,.783,.441)*.041*(1.-uStudio)*(1.-uDusk)*ao;
        float wisp=nap(vBind*1.833,normalize(vBindN));
        float small=.425*wisp+.455*fibre+.134*spot;
        float lint=(max(.0,wisp-.062)*.797+max(.0,filament-.051)*.577-.015);
        result+=vec3(1.,.885,.736)*(.247*lint+.17*small)*(.482+.533*ao);
        vec3 warm=vec3(1.,.722,.469);
        vec3 red=vec3(1.,.644,.557);
        float rim=pow(max(.0,1.-dot(N,V)),2.);
        result+=(warm*(.061*(1.-uDusk)+.049*rim)+red*.093*uDusk)*(1.-.51*uStudio)
           *(.457+.561*ao+.505*clamp(.19+.8*N.y,0.,1.));
        result+=tint*(.093*spot+.317*loop+.062*grain+.089*max(0.,dyeLot)-.015)*(.264+.754*ao);
        float thread=(.259*lint+.24*small+.112*mottling+.083*spot+.11*grain);
        float fibreShade=clamp((ao-.787)*1.715,-1.,1.);
        float selvage=0.4180*fibreShade*(1.-.368*uDusk);
        result*=mix(vec3(1.),vec3(0.887,0.781,0.788)*(1.+selvage*.361),(1.-clamp(uStudio,0.,1.))*(1.-.74*uDusk));
        result+=vec3(1.,.793,.719)*0.5360*(thread-.006)*(.47+.53*ao);
        result+=vec3(.653,.341,.184)*0.4800*rim*(.862+.196*ao)*(.397+.603*shadow)*(1.-uDusk);
      }else{
        // Cream wool is just below the shoulder of the film curve.
        // Taper the key first, then return the nap in the highlights.
        if(uStudio<.5){
          float litSide=clamp(dot(N,uSun)*.737+.307,.0,1.);
          float warm=clamp(shadow*litSide,.0,1.);
          result*=vec3(1.075,1.01605,0.9745);
          float day=1.-uDusk;
          float strength=0.979-.379*warm;
          result*=mix(vec3(1.),vec3(1.,.981,.951)*strength,day);
          vec3 extra=max(vec3(.0),result-.89);
          result-=day*extra*(1.-1./(1.+3.1*extra));
          float halo=1.-clamp(dot(V,N),.0,1.);
          result+=day*vec3(1.,.84,.619)*.152*halo*halo*(.22+.78*warm);
          float slub=nap(vBind*1.81,normalize(vBindN));
          result+=day*tint*(0.167*slub+.172*fibre+.101*spot)*(.628+.427*ao);
        }
        result+=tint*(.167*spot+.04*grain-.001);
      }
    }
    if(uFinder.w>0.&&abs(vInfo.y-3.)<.5&&abs(vBind.y-.7)<.034&&vBind.z<.319&&vColour.r>.59){
      result+=vec3(1.,.785,.535)*.137*(.418+.572*ao);
    }
    if(abs(vInfo.y-11.5)<.51){
      // Catch the very short fibres on the sunward side of the cap.
      vec3 face=normalize(vBindN);
      float fine=nap(vBind*3.62,face);
      float tufts=nap(vBind*1.993,face);
      float curl=.798*fine+.546*tufts+.448*filament;
      float outside=1.-max(.0,dot(N,V));
      float across=smoothstep(-.156,.67,dot(N,uSun));
      float edge=outside*outside*across*(1.-uDusk)*(1.-uStudio);
      float rim=edge*(.484+.516*shadow);
      float level=.691+.309*clamp(dot(N,uSun),0.,1.);
      float wing=step(11.5,vInfo.y);
      float fold=0.592*(1.-smoothstep(.043,.076,abs(vBind.z+.012)))*smoothstep(.019,.044,abs(vBind.x));
      result*=1.-.503*fold*(1.-wing);
      result*=.95+N.y*0.111+.128*fine;
      result+=vec3(.992,.854,.697)*(0.205*(curl-.045)+.064*grain)*(.487+.513*ao)*level;
      result+=vec3(1.,.765,.439)*0.985*rim*(.918+.926*max(0.,curl));
      if(uDusk>.01){
        float bib=smoothstep(.486,.737,vColour.r)*(1.-smoothstep(.219,.371,vColour.b));
        float cream=smoothstep(.34,.617,vColour.b);
        float high=smoothstep(-.18,.55,N.y);
        float lamp=(.38+.62*high)*(.031+.31*outside*outside);
        result*=1.-.016*uDusk;
        result+=uDusk*(vec3(1.,.754,.416)*lamp*(.89+.93*curl)+
          vec3(1.,.915,.861)*.097*cream+vec3(1.,.297,.019)*(.211+.147*curl)*bib);
      }
    }
    if(abs(vInfo.y-14.)<.1){
      float mist=nap(vBind*1.785,normalize(vBindN));
      float dotty=nap(vBind*3.61,normalize(vBindN));
      float fine=mist*.632+dotty*.348+fibre*.341;
      float fold=max(.0,mist-.096)+max(.0,fibre-.091)*.811;
      float light=(.412+.588*ao)*(.86+.14*N.y);
      result*=vec3(.963,.934,.898)*(1.-.112*(1.-uDusk)*shadow*(1.-uStudio));
      result+=vec3(.976,.794,.627)*light*(fine*.241+fold*.562+.137*uDusk);
      float down=1.-smoothstep(.0,0.033,vBind.y);
      float tilt=smoothstep(-.043,.5,-vBindN.y);
      float sole=down*(0.618+0.382*tilt);
      float lobe=sole*(1.-0.370*uDusk);
      float moss=max(.0,1.-N.y);
      result*=mix(vec3(1.),vec3(.928,0.980,.784),lobe);
      result*=1.-0.514*lobe;
      result+=lobe*vec3(.562,.657,.261)*(0.052*moss+.219*fine);
      // The padded ribs meet the felt in a shallow hollow. Most of
      // the sole is in shade, with light on the ridge towards the sun.
      float foot=1.-smoothstep(.001,.016,vBind.y);
      float roll=1.-smoothstep(-.0067,.0003,vBind.y);
      float groove=smoothstep(-.008,.0,vBind.y)*(1.-smoothstep(.001,.012,vBind.y));
      float lit=clamp(.71+.76*dot(uSun,N),.0,1.);
      float raking=mix(0.250,1.,uDusk);
      result*=1.-groove*raking*0.460;
      result+=vec3(1.,.84,.637)*(roll*lit*raking*0.177+0.292*fine*foot);
      
    }
    if(abs(vInfo.y-5.)<.1){
      // Light carried around the cheek by the fine ochre fibres.
      float turn=1.-abs(dot(N,V));
      float tight=nap(vBind*1.312,normalize(vBindN));
      vec2 plane=vBind.xy+vBind.z*vec2(.419,.822);
      vec3 weave=texture(uPress,plane*1.316).rgb-vec3(.452,.463,.469);
      float fleck=dot(weave,vec3(.088,.073,.013));
      float tuft=.117*tight+.054*fibre+.023*grain+.496*fleck;
      float halo=.953*max(0.,fibre-.046)+.689*max(0.,tight-.031);
      result+=vec3(1.,.853,.671)*(tuft+0.213*halo-.005)*(.393+.651*ao);
      vec3 iris=vec3((abs(vBind.x)-.121)*1.133,vBind.y-1.132,vBind.z-.221);
      float press=smoothstep(.018,.244,vInfo.z)*(1.-smoothstep(.025,.046,length(iris)));
      result*=1.-.682*press+.024*smoothstep(.268,.293,vBind.z);
      result*=mix(vec3(.983,.974,.981),vec3(.986,.896,.786),uDusk);
      float under=1.-smoothstep(.98,1.112,vBind.y);
      result*=vec3(1.022,1.002,1.);
      result+=under*vec3(1.,.704,.477)*0.013*(.427+.573*ao);
      result*=1.-0.006*under*(1.-smoothstep(.947,1.031,vBind.y));
      float glow=(.01+.035*uDusk+.003*under)*(.523+.477*ao);
      result+=glow*vec3(1.,.677,.412);
      result+=vec3(.027,.018,.01)*(1.-smoothstep(.821,.987,ao))*under;
      float diffuse=(.281+.719*ao)*(1.-.583*shadow);
      float m=mix(.377,.619,turn);
      result+=dye*diffuse*m*mix(vec3(.236,.273,.286),vec3(.063,.103,.156),uDusk);
    }
    // Taper the contact into the ochre nap at each end of a stitch.
    if(embroider>.5&&vLock.x>-.879&&vLock.x<-.85){
      float whisker=step(.563,vInfo.z);
      float edge=1.-max(dot(V,N),0.);
      float foot=1.-min(1.,length(fwidth(vBind))*125.);
      float point=smoothstep(.09,.193,abs(vInfo.z-.776))*whisker;
      float satin=.26*edge*edge+.14*point+.129*grain+.183*fibre+.378*filament;
      result*=1.-0.259*whisker;
      result+=vec3(1.,.61,.349)*satin*0.881*(.38+.62*foot)*(.674+.326*whisker);
    }
    if(vInfo.y<.5&&vInfo.z>.82&&vBind.y>1.11){
      vec2 silk=vec2(vBind.y*8.,vBind.x*.876)+vBind.z*vec2(-3.83,1.43);
      float comb=texture(uTow,silk).r-.482;
      float softness=1.-max(0.,dot(N,V));
      result+=vec3(.203,.131,.074)*softness*softness;
      result+=vec3(1.,.815,.716)*(.118*fibre+.044*grain+.184*comb+.047*filament);
    }
    if(hair>.5){
      float fluff=sunward(N,V,ao);
      // Carded fleece is darker on the return into a bend and lets
      // the raking light through along the exposed outermost fibres.
      vec3 shape=normalize(vMass);
      float outward=dot(N,shape);
      float lift=smoothstep(.826,1.251,vBind.y);
      float roll=smoothstep(-.69,1.03,outward)-.57;
      float side=smoothstep(.47,.928,ao);
      float contrast=clamp((ao-.62)*2.8,-1.,1.);
      float velvet=smoothstep(.12,.947,1.-max(0.,dot(N,V)));
      float grit=.091*grain+.161*nap(vBind*1.918,normalize(vBindN))+.11*filament;
      float warmth=uDusk*smoothstep(1.022,1.333,vBind.y);
      result*=0.663+.319*contrast+0.43*roll+.072*(lift-.528);
      result+=(.478+.591*side)*vec3(1.,.847,.731)*
        (.236*grit+.023*(filamentLight-.018)+0.027*velvet+.057*warmth);
      result*=vec3(.948,.985,1.024)*(1.-abs(shape.x)*0.106);
      result*=mix(0.617,1.077,smoothstep(.451,.981,ao));
      fluff*=.703*mix(1.,smoothstep(.13,.939,outward),.237);
      float down=1.-smoothstep(.831,1.229,vBind.y);
      vec3 veil=vec3(1.,.786,.656)*(0.432+.532*side+.273*velvet);
      result+=veil*(.264*grit+.144*max(0.,filamentLight-.087)+.011*down+.017*velvet);
      result*=vec3(.844,.821,.809)*1.102;
      float downy=.291*max(0.,fibre-.037)+.213*max(0.,filament-.036)+.217*grit;
      result+=vec3(.958,.763,.609)*((.242+.715*side)*downy+.014*velvet
        +.021*smoothstep(.174,.793,ao)*(.624+.387*fluff));
      result+=vec3(1.238,.807,.485)*fluff*.694*max(.052,.554+.773*filamentLight);
    }
    gl_FragColor=vec4(grade(result),1.);
  #endif
}`;async function ko(t,e,{seed:o=8888,lint:n=1,fibreScale:a=1,fur:i=!1,shared:d=null}={}){let h=Array.from({length:46},()=>new no.Matrix4),f=new no.Group,c=new no.Group;e.scene.add(f),e.casters.add(c);let x={...e.uniforms,uBones:{value:h},uOnlyArms:{value:0},uAside:{value:0},uSettle:{value:0},uFinder:{value:new no.Vector4(0,0,0,0)},uCount:{value:0},uRoves:{value:i},uMachine:{value:t==="push"},uBodyNap:{value:1},uLoft:{value:1}},p=(b,y=!1)=>{let V=new no.ShaderMaterial({uniforms:x,vertexShader:pr,fragmentShader:b==="CAST"?"void main(){gl_FragColor=vec4(1.);}":dr,defines:{[b]:1},transparent:y,depthWrite:!y}),B=b==="LINT"?new no.LineSegments(void 0,V):new no.Mesh(void 0,V);return B.frustumCulled=!1,t==="buckeye"&&(B.userData.macro=!0),b==="FLEECE"&&(B.renderOrder=5),b==="LINT"&&(B.renderOrder=6),(b==="CAST"?c:f).add(B),B},r=p("FABRIC"),s=p("FLEECE",!0),l=p("LINT",!0),k=p("CAST"),z=t==="earth"?.134:t==="butterfly"?.216:1,u=d||await jo(t,o,n,a,z);r.geometry=u.plain,s.geometry=u.plush,l.geometry=u.ends,k.geometry=u.caster;let m=[];if(t==="mo")for(let b of[r,s,l]){let y=b.geometry,V=y.index.array,B=y.attributes.skin.array,g=b.isLine?2:3,C=(P,T)=>P===21||P===22||P===28||P===29||(P===20||P===27)&&T===9,H=new V.constructor(V.length),J=0,S=V.length;for(let P=0;P<V.length;P+=g){let T=C(B[V[P]*4],y.attributes.detail.array[V[P]*4+1]);T||(S-=g);let F=T?J:S;for(let U=0;U<g;U++)H[F++]=V[P+U];T&&(J=F)}V.set(H),m.push([y,J])}let v=new no.Vector3,w=t==="mo",O=t==="push";function W(){for(let[b,y]of m)b.setDrawRange(0,x.uOnlyArms.value>.5?y:1/0);if(f.updateMatrixWorld(!0),c.matrixAutoUpdate=!1,c.matrix.copy(f.matrixWorld),c.matrixWorldNeedsUpdate=!0,c.visible=f.visible,e.camera&&e.scale&&t!=="buckeye"&&x.uOnlyArms.value<.5){v.set(0,w?1.11:O?.29:.14,O?.84:0).applyMatrix4(f.matrixWorld);let b=e.scale/Math.max(.15,v.distanceTo(e.camera.position)),y=w?.138+91e-5*b:O?.245+.00116*b:t==="kitten"?.023+39e-5*b+Math.min(.528,Math.max(0,b-460)*97e-5):z<1?z:.066+46e-5*b;y=Math.min(1,y*e.fibres);let V=u.ends.userData.full;u.ends.setDrawRange(0,Math.round(.5*V*y)*2),x.uBodyNap.value=1+.558*(1-y)}else x.uBodyNap.value=1;u.plush.instanceCount=e.uniforms.uFleece.value,s.visible=u.plush.instanceCount>0}return{name:t,geometry:u,root:f,cast:c,sync:W,bones:h,surface:r,shell:s,fibres:l,caster:k,uniforms:x}}function mr(t,e={}){let{yaw:o=0,nod:n=0,cant:a=0,breath:i=0,blink:d=!1,song:h=0,wing:f=0,fly:c=0,flap:x=0,flick:p=0,tail:r=0,crouch:s=0,peck:l=0,feet:k=c,chin:z=0,grip:u=0,launch:m=0,fold:v=0}=e,w=t.bones,O=K(.34,.959,l),W=1-O,b=l+.038*O*(1-K(.881,1,l)),y=Me(0,.042,-.004),V=w[1].copy(mt(y,Me(0,.042-.009*s-.0016*O,-.004+.004*l),$e(.133*s+.969*l+.512*c-.047*i*W),Me(1+.037*i*W,1-.06*s,1+.025*i*W))),B=Me(0,.104,.015),g=B.clone().applyMatrix4(V),C=w[2].copy(mt(B,g,$e(n*W+1.365*b-.17*h+.26*c-.105*z,o*W+.046*O,a*W)));w[d?4:3].copy(C),w[d?3:4].copy(Nt),w[5].copy(C).multiply(Dt(Me(0,.132,.057),$e(-.144*h))),w[6].copy(C).multiply(Dt(Me(0,.132,.057),$e(.367*h)));for(let H of[-1,1]){let J=H<0?7:11,S=Me(H*.038,.108,.013),P=$e(.551*f),T=$e(0,0,(1.529*f+.099*x+.079*p)*H).multiply(P);T.premultiply($e(0,-1.523*f*H)),T.premultiply($e(0,0,.969*x*H)),T.premultiply($e(-.33*c+m));let F=w[J].copy(V).multiply(Dt(S,T)),U=Me(H*.044,.083,-.024);for(let Q=1;Q<4;Q++){let E=(2-Q)*.131*f;w[J+Q].copy(F).multiply(mt(U,U,$e(E,(.039*x+.097*f)*H,-.038*f*H),Me(1,1+.428*f,1+.552*f)))}let G=Me(H*.015,.053,-.009),ae=Me(H*.021,.004,.002),ce=K(.054,.78,k),D=G.clone().applyMatrix4(V),se=$e(1.45*k+.368*v,.112*k*H,-.078*k*H),Y=ae.clone().sub(G).applyQuaternion(se).add(D);Y.z+=.014*v,Y.y+=.0067*v;let re=mt(ae,ae.clone().lerp(Y,ce),se,Me(1,1,1));w[H<0?16:17].copy(re),w[H<0?26:27].copy(re).multiply(mt(ae,ae,$e(),Me(1,1-.211*s*W,1)));let fe=H<0?18:22,le=u+.983*ce*(1-u)+.46*v;for(let Q=0;Q<3;Q++){let E=[.345,.53,.721][Q]*le,R=Me(H*.021,.004,.002+[.00149,.0067,.01172][Q]);w[fe+Q].copy(re).multiply(Dt(R,$e(E)))}w[fe+3].copy(re).multiply(Dt(Me(H*.021,.004,-.005),$e(-.435*le)))}w[15].copy(V).multiply(Dt(Me(0,.058,-.047),$e(r*.593+.21*c,.144*p)))}function ca(t,e={}){let{yaw:o=0,nod:n=0,tilt:a=0,bob:i=0,blink:d=!1,sniff:h=0,clutch:f=0,down:c=0,peek:x=0,pop:p=0,duck:r=!1}=e,s=t.bones,l=Me(0,.114,.003),k=l.clone().add(Me(0,-.012+.004*i-.162*c-.074*c**4+.018*p+.004*x,.006*i-.015*x));s[1].copy(mt(l,k,$e(.151*c,.328*o)));let z=s[2].copy(mt(l,k,$e(n+(r?.681*c:0),o,a)));s[d?4:3].copy(z),s[d?3:4].copy(Nt);let u=Me(0,.167,.102);s[5].copy(z).multiply(mt(u,u.clone().add(Me(0,.004*h,.003*h)),$e(-.214*h)));for(let m of[-1,1]){let v=Me(m*.082,.094,.079),w=f*(m>0?.474:1),O=K(m<0?.162:.014,m<0?.719:.493,c),W=4*O*(1-O),b=(r?-.135*c:-.083*O+.043*W)+.005*w+.002,y=v.clone().add(Me(-m*.036*O,b,-.035*O));s[m<0?6:7].copy(mt(v,y,$e(-.273*w-.589*W,-m*.13,.124*w)))}}function hr(t,e=0,o=e){for(let n of[-1,1])for(let a=0;a<2;a++){let i=(n>0?3:1)+a;t.bones[i].makeRotationZ((a?e:o)*n)}}var Ii=[[.186,.192,.023,.14,.271,.072],[-.212,.205,.019,.164,.31,.056],[-1.147,.233,.029,.194,.358,.143],[-1.453,.217,.019,.195,.294,.099],[-1.772,.18,.021,.203,.389,.175],[2.124,.222,.028,.218,.314,.113],[1.861,.213,.022,.247,.266,.073],[1.182,.238,.03,.287,.272,.114],[1.386,.178,.017,.298,.37,.175],[1.659,.226,.016,.233,.266,.097]];function ua(t,e){let o=t.bones;if(!(e===t.time||e>1&&t.time>1)){t.time=e;for(let n=1;n<=4;n++){let a=ie((e-.138-n*.033)/(.176+n*.019)),i=a*(1-a);o[n].makeTranslation(.009*L(n*2.383)*i,.106*i,.017*$(n*2.349)*i)}for(let[n,[a,i,d,h,f,c]]of Ii.entries()){let x=o[n+5],p=(e-h)/f;if(p>1.539){x.identity();continue}let r=ie(p),s=ie((p-1)*2.3),l=4*s*(1-s),k=.222-.88*i+d*.26,z=.045*(1-r)+4*r*(1-r)*c+l*.012,u=(.111-i)*(1-r)-.021*(1-s),m=Me(L(a)*i,k,$(a)*i);if(p<0){x.makeTranslation(-.734*m.x,-.032,-.734*m.z);continue}let v=Me(m.x+L(a)*u,m.y+z,m.z+$(a)*u),w=1-r+.149*(1-s);x.copy(mt(m,v,$e(-w*2.03*$(a),w*.816,w*2.177*L(a))))}}}var $o=2;function fa(t,e,o,n,a,i,d,h,f=0){let{end:c,reduced:x}=e,p=t.aspect,r=ie((p-.75)*2),s=(P,T)=>xe(P,T,r),l=!x&&!e.skip,k=we(c-$o);if(t.near=xe(.025,.0027,l?1-K(.14,.61,k):0),c<$o){let P=l?K(1.2,2.34,c):0,T=i.clone().sub(a),F=He(T.x,T.z),U=ut(T.x,T.z),G=U+ie(Qe(ut(-a.x,-a.z)-U),-.673,.673)*P,ae=xe(ut(-T.y,F),.785,P);if(e.first)return o.copy(a),o.y+=P*.21,n.copy(i),n.y+=P*(.19+.66*F),[d-2*P,h*(1-P)];let ce=.986*P;return o.set(ie(a.x-L(U)*ce,-4.5,4.5),a.y+2.152*P,ie(a.z-$(U)*ce,-5,9)),n.copy(o).add(Me(L(G),-Math.tan(ae),$(G)).multiplyScalar(pe(.2,F))),[xe(d,s(61,48),P),h*(1-P)]}let z=x?1:K(1.908,2.8,c);o.set(xe(-1.913,-.4,z),xe(3.384,1.7,z),xe(4.795,6.6,z)),n.set(xe(.512,s(2.6,2),z),xe(.32,s(.95,1.05),z),-1),d=xe(s(67,48),s(58,42),z);let u=K(2.796,3.687,c)*(1-K(4.546,6.054,c)),m=K(2.795,4.131,c)*(1-K(4.357,5.999,c)),v=ie((.46-p)/.126),w=pe(0,.592/p-.606)*K(1.929,2.839,c)*(1-K(2.769,3.674,c));n.x-=s(2.584,1.216)*u,n.y-=s(.654,.694)*u,o.y+=s(1.286,.919)*m,o.z-=s(.247,.703)*m,d+=s(1.83+13*v,-.544)*u;let O=K(4.411,6.064,c),W=K(7.897,10.49,c),b=ie((1.752-p)/.527),y=Me(s(xe(.056,1.227,W),xe(1.183,.691,W)),s(xe(1.148,1.135,W),xe(.888,.971,W)),s(xe(5.454,4.5,W),xe(4.729,4.879,W))),V=Me(s(xe(1.423,2.0464,W),xe(1.601,1.379,W)),s(xe(.616,.5962,W),xe(.684,.728,W)),s(1.051-.555*W,1.48)),B=ie((p-.462)/.321),g=2/eo*Math.atan(xe(.384+.082*B,.471+.081*B,W)/pe(p,.309)),C=s(g,xe(44.932,40.11,W)+15*b);o.lerp(y,O),n.lerp(V,O),d=xe(d,C,O);let H=f*W,J=H*xe(.917,.508,r),S=1-1.279*H*r;return S<1&&(d=2/eo*Math.atan(Math.tan(d*eo*.5)/S)),[d,r*O*xe(-.125,-.082,W)-2*J-.1*B*(1-r)*O,r*O*xe(-.189,-.064,W)+.653*H*r-w-.045*(1-r)*O*(1-W)]}var Xo=(t,e,o)=>Math.max(e,Math.min(o,t)),Ai=(t,e)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function Ls({W:t,D:e,corner:o=0,cut:n=.8,speed:a=1.4,ahead:i=.85,edge:d=.3,burst:h=1.1,keep:f=1/0,start:c,random:x=Math.random}){let r=Math.round(t/.04),s=Math.round(e/.04),l=new Uint8Array(r*s*4),k=new Uint8Array(r*s),z=0,u=0,m=0,v=0,w=g=>(g+.5)*.04-t/2,O=g=>(g+.5)*.04-e/2,W=(g,C)=>{let H=Math.max(0,Math.abs(g)-(t/2-o)),J=Math.max(0,Math.abs(C)-(e/2-o));return o?Math.hypot(H,J)<=o:!H&&!J};for(let g=0;g<s;g++)for(let C=0;C<r;C++)W(w(C),O(g))&&(k[g*r+C]=1,z++);let b={mask:l,cols:r,rows:s,phase:"ready",time:0,daisies:[],picked:0},y=(g,C)=>{let H=Math.floor((g+t/2)/.04),J=Math.floor((C+e/2)/.04);return H<0||J<0||H>=r||J>=s||!k[J*r+H]||l[(J*r+H)*4]>0};function V(g,C,H,J,S,P,T){let F=Math.max(0,Math.floor((Math.min(g,H)-S+t/2)/.04)),U=Math.min(r-1,Math.ceil((Math.max(g,H)+S+t/2)/.04)),G=Math.max(0,Math.floor((Math.min(C,J)-S+e/2)/.04)),ae=Math.min(s-1,Math.ceil((Math.max(C,J)+S+e/2)/.04)),ce=H-g,D=J-C,se=1/Math.max(1e-9,ce*ce+D*D),Y=0;for(let re=G;re<=ae;re++)for(let fe=F;fe<=U;fe++){let le=re*r+fe;if(!k[le])continue;let Q=w(fe)-g,E=O(re)-C,R=Xo((Q*ce+E*D)*se,0,1);if((Q-ce*R)**2+(E-D*R)**2>S*S)continue;let oe=le*4;l[oe]||(l[oe]=255,u++,Y++),l[oe+2]=Math.round(127.5*(1+P)),l[oe+3]=Math.round(127.5*(1+T)),b.onLay?.(le)}return Y*.04*.04}function B(){let g=null,C=-1/0;for(let H=0;H<60;H++){let J=(x()-.5)*(t-1.2),S=(x()-.5)*(e-1.2),P=Math.hypot(J-b.deck.x,S-b.deck.z);if(y(J,S)||P<Math.min(1.6,t*.35))continue;let T=x();for(let F=0;F<8;F++)y(J+Math.cos(F*.785)*.7,S+Math.sin(F*.785)*.7)||T++;b.daisies.length||(T-=Math.abs(P-2.4)*2),T>C&&(C=T,g={x:J,z:S,picked:!1,age:0})}g&&b.daisies.push(g)}return b.isCut=y,b.progress=()=>u/z,b.width=()=>n*(1+.15*b.picked),b.reset=()=>{for(let g=0;g<l.length;g++)l[g]=0;u=m=v=0,Object.assign(b,{x:c.x,z:c.z,angle:c.angle,v:0,turn:0,walked:0}),Object.assign(b,{phase:"ready",time:0,daisies:[],picked:0}),b.deck={x:b.x+i*Math.sin(b.angle),z:b.z+i*Math.cos(b.angle)},B()},b.advance=(g,C,H)=>{let J=0,S=0,P=!!H&&H.go!==void 0&&(H.go||H.turn);if(P?(g.phase==="ready"&&(g.phase="mowing"),g.turn+=Xo(H.turn*1.9-g.turn,-9*C,9*C),J=H.go<0?H.go*a*.45:H.go*a*(1-.3*Math.abs(H.turn))):H&&H.power>.05&&(g.phase==="ready"&&(g.phase="mowing"),S=Ai(g.angle,Math.atan2(H.x,H.z)),J=a*H.power*Math.max(0,Math.cos(S))),g.phase==="mowing"&&(g.time+=C),!P){let D=Math.min(3.4,Math.abs(g.turn)+20*C)*C;g.turn=Xo(S*(1-Math.exp(-16*C)),-D,D)/C}g.angle+=g.turn*C,g.v+=Xo(J-g.v,-8*C,5*C);let T=Math.sin(g.angle),F=Math.cos(g.angle),U=g.deck,G=Xo(U.x+T*g.v*C,d-t/2,t/2-d),ae=Xo(U.z+F*g.v*C,d-e/2,e/2-d);if(o){let D=Math.max(o,d),se=t/2-D,Y=e/2-D,re=Math.abs(G)-se,fe=Math.abs(ae)-Y,le=Math.hypot(re,fe);re>0&&fe>0&&le>D-d&&(G=Math.sign(G)*(se+re/le*(D-d)),ae=Math.sign(ae)*(Y+fe/le*(D-d)))}G=Xo(G,i*T-t/2-f,i*T+t/2+f),ae=Xo(ae,i*F-e/2-f,i*F+e/2+f);let ce=Math.hypot(G-U.x,ae-U.z);return g.walked+=ce,g.v=Math.sign(g.v)*Math.min(Math.abs(g.v),ce/C+.05),g.deck={x:G,z:ae},g.x=G-i*T,g.z=ae-i*F,{from:U,x:G,z:ae,sx:T,sz:F,moved:ce}},b.step=(g,C)=>{if(b.phase==="done"||b.phase==="finishing")return 0;let{from:H,x:J,z:S,sx:P,sz:T,moved:F}=b.advance(b,g,C),U=0;b.blade!==!1&&b.phase==="mowing"&&F>1e-6&&(U=V(H.x,H.z,J,S,b.width()/2,P,T));for(let G of b.daisies)G.age+=g,b.blade!==!1&&!G.picked&&Math.hypot(G.x-J,G.z-S)<b.width()/2+.1&&(G.picked=!0,G.age=0,b.picked++),G.picked&&G.age<.45&&(U+=V(G.x,G.z,G.x,G.z,h*(1-(1-G.age/.45)**3),P,T));return b.daisies.length<3&&b.progress()>=[0,.24,.5][b.daisies.length]&&B(),b.progress()>m+.01?(m=b.progress(),v=0):b.phase==="mowing"&&(v+=g),(b.progress()>=.9||b.progress()>=.84&&v>5)&&(b.phase="finishing"),U},b.sweep=(g,C)=>{b.phase="finishing";for(let H=0;H<r;H++){let J=C&&g<1?Xo(C(w(H)),0,1):g;for(let S=Math.floor(s*(1-J));S<s;S++){let P=S*r+H,T=P*4;!k[P]||l[T]||(l[T]=255,u++,l[T+2]=128,l[T+3]=Math.floor((w(H)+t/2)/n)%2?255:0,b.onLay?.(P))}}g>=1&&(b.phase="done")},b.reset(),b}import{Quaternion as _i,Euler as $i,PerspectiveCamera as e1,Vector3 as t1,Vector4 as o1,Raycaster as n1,Vector2 as s1,Plane as r1}from"../vendor/three.module.min.js";import{Euler as da,Quaternion as ma,Vector3 as Ei}from"../vendor/three.module.min.js";var rs=new da(0,0,0,"YXZ"),Qi=new da(0,0,0,"YXZ"),vr=new ma,pa=new ma,Ts=new Ei,It={},as=new WeakMap,Zn=t=>as.get(t);function ha(t,e,o,n){if(t.picked)return;let a=as.get(t),i=t.x-e.x,d=t.z-e.z,h=L(e.angle),f=$(e.angle),c=i*h+d*f,x=i*f-d*h,p=c-ie(c,-.099,n?.604:.987),r=He(x,p),s=.597-.094*K(.207,.588,c);if(r>s+.083&&!a)return;let l=a||{x:0,z:0,y:0,sink:0,weight:0,v:0},k=s-r,z=k>.069?k:pe(0,k+.069)**2/.276,u=1-K(.079,.412,r),m=u;if(l.sink>u){let y=l.v+25*(l.sink-u),V=Math.exp(-25*o);m=u+V*(l.sink-u+y*o),l.v=V*(l.v-y*25*o),m<.001&&(m=l.v=0)}else l.v=0;let v=z*(1-K(.936,1,m))/pe(.02,r),w=v*(x*f+p*h),O=v*(p*f-x*h),W=z<1e-4?Math.exp(-o*17):0;l.x=xe(w,l.x,W),l.z=xe(O,l.z,W),l.sink=m,l.weight=He(l.x,l.z),l.y=-.082*Le(1,l.weight**2*6.79)-m*.574,l.sink>1e-4||l.weight>1e-4?as.set(t,l):a&&as.delete(t)}function is(t,e){let o=t.clock,n=t.reduced?0:L(o*3.9),a=t.reduced?0:L(o*1.7),i=t.visit?.d===e?t.visit.bow:0,d=t.lens.camera.position;It.x=e.x+.009*a,It.z=e.z+.004*a,It.y=zn+.012*n-.013*i;let h=d?we(d.y-It.y)/pe(.308,He(d.x-e.x,d.z-e.z)):0;It.rx=.742+.228*(1-K(.092,.264,h))+.067*a-.103*i,It.ry=d?ut(d.x-e.x,d.z-e.z):0;let f=rn(t);if(d&&f){let x=t.lens.camera,p=x.matrixWorld?.elements,r=p?Qe(ut(p[8],p[10])-It.ry):0,s=f*K(.856,1.47,x.aspect)*(1-K(.813,1.52,we(r)));It.ry+=.84*r*s,It.rx+=.134*s-.066*s*K(.281,.783,we(r))}It.rz=.084+.056*a+.069*i,It.scale=1.799*(1+n*.027);let c=as.get(e);return c&&(It.x+=c.x,It.z+=c.z,It.y+=c.y,It.scale*=1-.571*c.sink,It.rx+=c.weight*.461,It.rz+=c.x*.639),It}function va(t,e,o){let n=is(t,e);vr.setFromEuler(rs.set(n.rx,n.ry,n.rz)),Ts.set(-.027573,.020792,-.068372).multiplyScalar(n.scale).applyQuaternion(vr),o.x=n.x+Ts.x,o.y=n.y+Ts.y,o.z=n.z+Ts.z,pa.setFromEuler(Qi.set(-.227736,.426,-.106752)).premultiply(vr),rs.setFromQuaternion(pa),o.yaw=rs.y,o.pitch=rs.x,o.bank=rs.z}function ya(t,e,o){let n=t.visit;if(!n||n.off||t.clock<n.contact-.055)return e;va(t,n.d,o);let a=K(-.055,-.006,t.clock-n.contact);for(let i of["x","y","z"])o[i]=xe(e[i],o[i],a);for(let i of["yaw","pitch","bank"])o[i]=e[i]+a*Qe(o[i]-e[i]);return o}var un=(t,e)=>He(t.x-e.x,t.z-e.z);function xa(t,e,o){let n=t.s,a=new WeakSet,i=0,d={},h={},f={},c=()=>{f.x=o.x,f.y=o.y,f.z=o.z,f.yaw=o.yaw,f.pitch=o.pitch,f.bank=o.bank};function x(){a=new WeakSet,i=1.628,t.visit=null,o.fold=0}function p(s){let l=t.clock;if(!t.visit){if(t.arrival>=0){i=l+.855;return}if(l<i||e.wait<4.22||e.mode!=="hide"||t.end>=0||t.reduced)return;i=l+.331;let y;for(let V of n.daisies)if(!(V.age<.53||V.picked||a.has(V))&&!(un(e,V)<.521||un(o,V)>3.667||un(n.deck,V)<1.881||un(n,V)<1.3)){y=V;break}if(!y)return;a.add(y),t.visit={d:y,began:l,bow:0,contact:l+.901+.329*un(o,y),off:0,x:o.x,y:o.y,z:o.z},c(),i=l+7.8}let k=t.visit,z=k.d,u=l-k.contact;if(!k.off&&(z.picked||un(n.deck,z)<1.452||un(n,z)<1.19||u>1.544||e.wait<2.066||e.mode!=="hide"||t.end>=0)&&(k.off=l,k.release=o.fold,k.load=k.bow,Object.assign(h,f)),k.off){let y=l-k.off;if(k.bow=k.load*(1-K(0,.145,y)-.39*Je(.067,.202,.218,.41,y)),o.fold=k.release*(1-K(0,.119,y)),y>=.494){t.visit=null;return}let V=K(0,.124,y);h.y+=s*V*1.866,h.x+=s*V*.396,h.z+=s*V*.421,h.pitch-=s*V*2.897,r(h,1-K(.085,.433,y));return}k.bow=K(-.013,.164,u)+.566*Je(.035,.143,.154,.296,u)-.246*Je(.184,.316,.343,.497,u),o.fold=K(-.084,.172,u),va(t,z,d);let m=ie((l-k.began)/(k.contact-k.began)),v=L(m*Ne)*(1-K(.753,1,m)),w=K(.147,.831,m),O=K(-.689,-.064,u);d.x=xe(k.x,d.x,w)+v*(.151+.078*L(u*11.71)),d.z=xe(k.z,d.z,w)+v*(.18+.052*L(u*14.067)),d.y=xe(k.y,d.y,K(0,1,m))+v*(.334+.114*$(u*9.841))+.103*Je(.438,.633,.763,1,m);let W=ut(d.x-f.x,d.z-f.z),b=f.yaw+ie(Qe(W-f.yaw),-s*6.95,s*6.95);d.yaw=b+Qe(d.yaw-b)*O,d.pitch=xe(.287+.174*$(u*10.431),d.pitch,O),d.bank=xe(.48*L(u*8.2),d.bank,O),r(d,K(0,.287,m)),c()}function r(s,l){o.x=xe(o.x,s.x,l),o.y=xe(o.y,s.y,l),o.z=xe(o.z,s.z,l),o.yaw+=Qe(s.yaw-o.yaw)*l,o.pitch=xe(o.pitch,s.pitch,l),o.bank=xe(o.bank,s.bank,l)}return{reset:x,visit:p}}function ga(t){function e(a,i){a.setFromCamera(i,t)}function o(a){return a.project(t)}function n(a,i){return i.subVectors(t.position,a).normalize()}return{project:o,aim:e,sight:n}}function ba(t,e,o,n){let{s:a}=t,i=1/30,d={phase:a.phase,time:a.time,angle:a.angle,v:a.v,turn:a.turn,walked:0,deck:a.deck},h={steady:t.steady,lens:t.lens,first:t.first,reduced:t.reduced,s:d},f=t.target&&o?.x!=null,c=[{...e,d:0}],x=e,p=0;for(let r=0;r<32&&p<.786;r++){let s=o;if(f){let z=t.target.x-d.deck.x,u=t.target.z-d.deck.z,m=He(z,u);s=m<.033?null:{x:z,z:u,power:ie(m/.4,.1,1)}}a.advance(d,i,s);let l=n(h),k=He(l.x-x.x,l.z-x.z);if(k<1e-6)break;p+=k,c.push({...l,d:p}),x=l}return c}function Vn(t,e){let o=t.length;if(e<=0||o<2)return t[0];if(e>=t[o-1].d)return t[o-1];let n=1;for(;t[n].d<e;)n++;let a=t[n-1],i=t[n],d=(e-a.d)/(i.d-a.d);return{x:xe(a.x,i.x,d),z:xe(a.z,i.z,d),angle:xe(a.angle,i.angle,d),d:e}}var fn=.375;function So(t){let{s:e,first:o}=t,n=o||t.reduced?0:t.enteringFirst?1-K(5.237,6.649,t.arrival):1-K(.02,.862,e.time),a=t.enteringFirst?an(t.lens.camera.aspect):n?K(1.156,1.696,t.lens?.camera?.aspect??1.778):0,i=e.angle-(t.enteringFirst?.207+.122*a:t.steady?.171+.098*a:.242+.26*a)*n,d=e.deck.x-L(i),h=e.deck.z-$(i);return{x:d,z:h,angle:i,welcome:n,turn:a}}var Vs=(t,e,o)=>{let n=L(o),a=$(o),i=we(t+.048*n)+.072*we(a)+.091*we(n)-3.4,d=we(e+.048*a)+.072*we(n)+.091*we(a)-3.55;return .002+.044*K(-.025,.063,pe(i,d))},js=(t,e,o)=>({x:t,z:e,a:o,h:Vs(t,e,o)}),Zs=(t,e,o=t.angle,n=0,a=.121)=>js(t.x+L(o)*n+e*a*$(o),t.z+$(o)*n-e*a*L(o),o),yr=(t,e,o)=>js(xe(t.x,e.x,o),xe(t.z,e.z,o),t.a+Qe(e.a-t.a)*o),ls=(t,e)=>{t.anchor=e,t.world=e,t.swing=0,t.t=0,t.ground=!0,t.lift=0,t.offset=0};function wa(){let t=[-1,1].map(D=>({s:D})),e=new Lt,o=new Lt,n=new Lt,a=new Lt,i,d=null,h=null,f=0,c=1,x=0,p=0,r=fn,s=0,l=0,k=0,z=0,u=0,m=0,v=0,w=0,O=0,W=0,b=-25,y=0;function V(D){e.reset(0),o.reset(0),n.reset(0),a.reset(0);let se=D.turn||0,Y=D.angle+(.015+.142*se)*D.welcome;for(let re of t)ls(re,Zs(D,re.s,Y,(re.s<0?.086+.005*se:-.079-.059*se)*D.welcome));d=h=null,i=D,p=s=l=w=0,r=fn,f=0,c=1,k=z=0,u=D.angle,m=O=W=y=0,v=(t[0].anchor.h+t[1].anchor.h)*.5,b=-25}function B(D,se=fn){d=D,p=0,r=se,D.start=D.world,D.aim=null,D.offset=D.ground?0:D.t,D.ground=!1,D.swing=1,D.t=D.offset,h=null}function g(D,se,Y){let re=js(se.x,se.z,se.a);ls(D,re),D.landed=Y,y=Y,s++,l+=r}function C(D,se,Y,re,fe=!1){let le=L(D.angle),Q=$(D.angle),E=Qe(Y.a-D.angle),R=(Y.x-D.x)*Q-(Y.z-D.z)*le,oe=(Y.x-D.x)*le+(Y.z-D.z)*Q,_=se*.108*$(re),ee=-se*.108*L(re),me=He(R-_,oe-ee),qe=Le(1,(fe?.243:.26)/pe(.001,me)),ge=(fe?.389:.399)-(.21*$(E)+.105*we(L(E))),Ce=fe?.264:.284;return R=ie(_+(R-_)*qe,-Ce,Ce),oe=ie(ee+(oe-ee)*qe,-.232,Le(.267,ge)),Y.x=D.x+Q*R+le*oe,Y.z=D.z+Q*oe-le*R,Y}function H(D,se,Y){let re=t[se.s===1?0:1].world,fe=Qe(Y.a-D.angle),le=Qe(re.a-D.angle),Q=D.angle+.5*(fe+le),E=$(Q)*se.s,R=-L(Q)*se.s,oe=(Y.x-re.x)*E+(Y.z-re.z)*R,_=(Y.z-re.z)*E-(Y.x-re.x)*R,ee=(fe-le)*.5,me=$(ee),qe=L(ee),ge=.024*me+.096*qe*se.s,Ce=.265+.068*we(qe)+.036*pe(0,-qe*se.s),Oe=.003*K(.078,.268,-qe*se.s),be=Z=>pe(.24,Ce-ge)+Oe-.111*K(.157,.387,we(Z))+.008*K(.104,.238,we(Z))*K(.407,.329,we(Z))+.006*K(.189,.261,-Z*se.s)*K(.396,.334,-Z*se.s),j=-.5*(fe+le)*se.s,N=K(.511,.958,j)*K(.437,.229,_*se.s)*K(.123,.269,_*se.s),q=be(_)+.03*N,M=ie(oe,pe(.098,q),.32)-oe;Y.x+=E*M,Y.z+=R*M,C(D,se.s,Y,e.x*.932);for(let Z=0;Z<2;Z++){let I=(Y.z-re.z)*E-(Y.x-re.x)*R,ne=be(I)-((Y.x-re.x)*E+(Y.z-re.z)*R);if(ne<=.003)break;let A=$(D.angle),te=L(D.angle),ve=A*E-te*R,ye=te*E+A*R,de=(Y.x-D.x)*te+(Y.z-D.z)*A,ke=ye>0?de>.399-(.21*$(fe)+.105*we(L(fe)))-.005:de<-.227,Ke=ie(ne/(ke?ve*ve+.057:ye*ye+.057),0,.144),Ve=ke?ve*Ke:0,Te=ke?0:ye*Ke;Y.x+=A*Ve+te*Te,Y.z+=A*Te-te*Ve,C(D,se.s,Y,e.x*.932)}let he=()=>be((Y.z-re.z)*E-(Y.x-re.x)*R)-((Y.x-re.x)*E+(Y.z-re.z)*R),ue=he();if(ue>.004){let Z=D.angle+e.x*.932,I=D.x+.108*se.s*$(Z),ne=D.z-.108*se.s*L(Z),A=(re.x-I)*E+(re.z-ne)*R,te=Y.x,ve=Y.z,ye=(Y.z-ne)*E-(Y.x-I)*R,de=ie(A+be((Y.z-re.z)*E-(Y.x-re.x)*R),-.25,.259),ke=Math.sqrt(.26*.26-de*de),Ke=ie(ye,-ke,ke);Y.x=I+E*de-R*Ke,Y.z=ne+R*de+E*Ke,C(D,se.s,Y,e.x*.932),he()>ue&&(Y.x=te,Y.z=ve)}return Y.h=Vs(Y.x,Y.z,Y.a),Y}function J(D,se){let{world:Y,s:re}=se,fe=Y.x-D.x,le=Y.z-D.z,Q=L(D.angle),E=$(D.angle),R=fe*E-le*Q,oe=fe*Q+le*E,_=Y.a-D.angle,ee=.206*$(_)+.105*we(L(_)),me=e.x*.932,qe=re*(R*$(me)-oe*L(me)),ge=R-re*.108*$(me),Ce=oe+re*.108*L(me);return qe>.001&&qe<.247&&we(R)<.284&&oe>-.25&&oe<.289&&oe+ee<.411&&He(ge,Ce)<.273}function S(D,se,Y,re,fe){let{world:le,s:Q}=se,E=le.x-D.x,R=le.z-D.z,oe=D.angle+e.x*.932,_=Q*(E*$(oe)-R*L(oe)),ee=we(Qe(le.a-D.angle)-e.x*.932),me=Q*(E*$(le.a)-R*L(le.a)),qe=r-p;return(p>.621*r||qe<.071*re)&&_<.037+.064*K(.581,1.283,ee)||p>.36*r&&me<-.015&&ee>.735||p>.226*r&&me<-.006&&ee>.304&&_<.058?!0:!J(D,se)||!J(Vn(fe,Le(qe,Y*1.04)),se)}function P(D,se,Y){let re=Vn(D,Y),fe=Vn(D,Y+.179),le=Vn(D,Y+fn),Q=le.x-re.x,E=le.z-re.z,R=He(Q,E),oe=Qe(ut(Q,E)-fe.angle);T(oe)&&(oe=Qe(oe+Ne));let _=ie(ie(oe,-1.513,1.513),e.x-.551,e.x+.551),ee=xe(e.x*.8,_,K(.012,.172,R)),me=re.angle+ie(Qe(fe.angle+ee-re.angle),-1.52,1.52),qe=Zs(fe,se,me,0,.119);for(let ge of[le,fe,re]){let Ce=ie(Qe(me-ge.angle),-1.34,1.34);C(ge,se,qe,Ce,!0)}return qe}function T(D){return we(D)>Ne*.5+.15*e.x*(D<0?-1:1)}function F(D,se,Y,re,fe){let le=!d;if(le){let be=$(D.angle)*k-L(D.angle)*z,j=t[0].world,N=t[1].world,q=(j.x-N.x)*L(D.angle)+(j.z-N.z)*$(D.angle),M=D.welcome>.95&&we(be)<.67?-1:we(be)>.27?be>0?1:-1:q*c>.015?1:-1,he=t.find(ue=>ue.s===M);if(h)for(let ue of t)ls(ue,ue.world);B(he,.21-.006*D.welcome)}p+=se,w+=se;let Q=d,E=t[Q.s===1?0:1];E.ground&&p<r&&!le&&S(D,E,se,Y,fe)&&(E.ground=!1,E.lift=p-se*.5,E.time=re);let R=be=>{let j=P(fe,Q.s,be);if(Q.aim){let N=K(.769,.988,Q.t),q=xe(15.371,1.083,N),M=He(j.x-Q.aim.x,j.z-Q.aim.z),he=Le(1,x*q/pe(.001,M));j.x=xe(Q.aim.x,j.x,he),j.z=xe(Q.aim.z,j.z,he);let ue=Qe(j.a-D.angle)-Qe(Q.aim.a-D.angle),Z=xe(31,3.186,N)*x;j.a=Q.aim.a+ie(ue,-Z,Z)}return Q.aim=js(j.x,j.z,j.a),j},oe=be=>{let j=t[Q.s===1?0:1].world,N=Qe(j.a-D.angle),q=.879+.422*K(.25,.972,Q.t),M=(Qe(be.a-D.angle)-N)*Q.s;be.a=D.angle+N+Q.s*ie(M,-.293,q),be.a=Q.world.a+ie(Qe(be.a-D.angle)-Qe(Q.world.a-D.angle),-16*x,16*x),H(D,Q,be);let he=be.x-Q.world.x,ue=be.z-Q.world.z,Z=He(he,ue),I=Le(11.12,3.17+3.06*Y);if(Z>x*I){let A=x*I/Z;be.x=Q.world.x+he*A,be.z=Q.world.z+ue*A}H(D,Q,be);let ne=He(be.x-Q.world.x,be.z-Q.world.z);if(ne>x*11.52){let A=x*11.52/ne;be.x=xe(Q.world.x,be.x,A),be.z=xe(Q.world.z,be.z,A),C(D,Q.s,be,e.x*.932),be.h=Vs(be.x,be.z,be.a)}return be};E.ground||(r=Le(r,p+pe(0,.065-(re-E.time))*Y));let _=E.ground||p<r;if(!E.ground){let be=p-E.lift,j=be/(be+fn);E.swing=.293,E.t=j;let N=E.anchor,q=P(fe,E.s,r-p+fn),M=yr(N,q,K(0,.976,j)),he=D.angle+xe(Qe(N.a-D.angle),Qe(q.a-D.angle),j),ue=Qe(E.world.a-D.angle);M.a=D.angle+ue+ie(Qe(he-D.angle)-ue,-15*x,15*x);let Z=e.x*.932,I=D.angle+Z,ne=(M.x-D.x)*$(I)-(M.z-D.z)*L(I),A=ie(ne*E.s,.093,.192)*E.s-ne;M.x+=A*$(I),M.z-=A*L(I),C(D,E.s,M,Z,!0);let te=He(M.x-E.world.x,M.z-E.world.z),ve=Le(1,pe(.001,x*(4.23+1.72*Y))/pe(te,.001));M.x=xe(E.world.x,M.x,ve),M.z=xe(E.world.z,M.z,ve),C(D,E.s,M,Z),M.h=Vs(M.x,M.z,M.a),E.world=M}if(p>=r&&!le){let be=p-r,j=oe(R(-be));g(Q,j,re),Q=t[Q.s===1?0:1],B(Q),p=be}let ee=ie(p/r);Q.t=xe(Q.offset,1,ee),Q.swing=Q.offset>0?xe(.293,1,K(0,.291,ee)):1;let me=R(pe(0,r-p)),qe=K(0,.977,ee),ge=yr(Q.start,me,qe);ge.a=D.angle+xe(Qe(Q.start.a-D.angle),Qe(me.a-D.angle),qe),_&&(Q.world=oe(ge));let Ce=t[Q.s===1?0:1];Ce.ground&&(Ce.t=ee,Ce.swing=0);let Oe=r/fn;m=ee,O=xe(.748,1,Oe)}function U(D,se){if(d){let me=t[d.s===1?0:1];me.ground||ls(me,me.world);let qe=Zs(D,d.s,D.angle+e.x*.55,c*.067),ge=d.t;ge>.818&&(qe.x=xe(qe.x,d.world.x,.85),qe.z=xe(qe.z,d.world.z,.85)),h={l:d,from:d.world,to:qe,t:ge,span:.11+.147*(1-ge),start:se,tidy:!1},d=null,b=se}if(!h)return;let{l:Y,from:re,to:fe,t:le,span:Q,start:E,tidy:R}=h,oe=ie((se-E)/Q),_=K(0,1,oe);Y.world=H(D,Y,yr(re,fe,_)),Y.t=xe(le,1,oe),Y.swing=R?.368:.83,m=Y.t;let ee=t[Y.s===1?0:1];if(ee.t=xe(ee.t,.19,_),oe>=1&&(ls(Y,Y.world),Y.landed=se,h=null,!R)){let me=Zs(D,ee.s,D.angle,-c*.064),qe=ee.world;(He(qe.x-me.x,qe.z-me.z)>.103||we(Qe(qe.a-D.angle))>.443)&&(ee.ground=!1,h={l:ee,from:qe,to:me,t:0,span:.226,start:se,tidy:!0})}}function G(D,se,Y,re){x=se;let fe=D.x-i.x,le=D.z-i.z,Q=He(fe,le);if(Q>.213||we(Qe(D.angle-i.angle))>.49){V(D);return}if(se<=0)return;let E=Q/se,R=Qe(D.angle-i.angle)/se,oe=(fe*L(D.angle)+le*$(D.angle))/se,_=E>.012;if(f=_?0:f+se,_){k=fe/Q,z=le/Q,u=ut(k,z);let me=re&&Vn(re,.142),qe=Qe(u-D.angle),ge=qe;if(me&&me.d>.011){let M=ut(me.x-D.x,me.z-D.z),he=Qe(M-(me.angle+D.angle)*.5);ge+=Qe(he-qe)*.71}ge=Qe(ge),c=T(ge)?-1:1;let Ce=Qe(ge+(c<0?Ne:0)),Oe=t[d?.s===1?0:1].world,be=Qe(Oe.a-D.angle),j=ie(Ce,-1.399,1.399),N=xe(.445,1.712,K(.117,.818,E)),q=ie(j,be-N,be+N);e.to(q,26,se)}else e.to(0,13,se);W=bo(W,R,26,se),a.to(ie(R/2.13,-1,1),11,se),o.to(Le(E,2.7),19,se),n.to(oe,17,se),_?F(D,Q,E,Y,re||[{...D,d:0}]):f>.008&&(U(D,Y),O=bo(O,0,9,se));let ee=(t[0].world.h+t[1].world.h)*.5;v=bo(v,ee,27,se),i=D}function ae(D,se){let{x:Y,z:re,a:fe,h:le}=D.world,Q=Y-se.x,E=re-se.z,R=L(se.angle),oe=$(se.angle);return{x:oe*Q-R*E,z:R*Q+oe*E,y:le-v,yaw:Qe(fe-se.angle)}}function ce(D,se,Y){let re=t[0].world,fe=t[1].world,le=.5*(Qe(re.a-D.angle)+Qe(fe.a-D.angle)),Q=xe(e.x*.932,le,.27)+se,E=Q+D.angle,R=fe.x-re.x,oe=fe.z-re.z,_=R*$(E)-oe*L(E),ee=R*L(E)+oe*$(E),me=_-ie(_,.143,.288);return Q+=ie(me*ee/(ee*ee+.011),-.277,.277),Q=ie(Q,-1.422,1.422),Y==null?Q:ie(Q,Y-.529,Y+.529)}return{reset:V,update:G,legs:t,foot:ae,angle:e,velocity:o,forward:n,lean:a,pelvis:ce,get ground(){return v},get travel(){return w},get stride(){return l+p},get moving(){return!!d},get steps(){return s},get height(){return O},get swing(){return d?.s||h?.l.s||0},get turn(){return W},get direction(){return c},get phase(){return m},get still(){return f},get lastStop(){return b},get beat(){return y}}}var pn=(...t)=>new t1(...t);function Ms(t,e,o){let n=e-t;return n>=o?t:n<=-o?e:t-.25*(o-n)**2/o}var a1=(t,e,o,n)=>n===0?ie(t,e,o):-Ms(-Ms(t,o,n),-e,n);function Os(t,e,o){let n=t*Math.sqrt(.5+Math.sqrt(.25+(o/t)**2));return e*n>=t?t/e:n+o*(Math.acos(ie(e,-1,1))-Math.acos(t/n))}var i1=new r1(pn(0,1,0),0),qa={dx:1.32,dz:4.73,height:2.02,slant:.254,tilt:.144};function l1(t,e,o){let{dx:n,dz:a,height:i,slant:d,tilt:h}=qa,f=L(d),c=$(d),x=e*$(h)/i,p=e*L(h);return{x:t*c+p*f+x*n,z:-t*f+p*c+x*a,power:o}}var jn=new n1,Cs=new s1,_t=pn();function za(){let t=new e1(40,1,.025,85),e=ga(t),o=pn(),n=new $i,a=new _i,i=0,d=0,h=0,f=0,c=0,x=0,p=!1,r,s=new Lt,l=new Lt,k=new Lt,z=new Lt,u=new Lt,m=new Lt,v=new Lt,w=new Lt,O=new Lt,W=new Lt,b=pn(),y=pn(),V=pn(),B=pn(),g=new Lt,C=new Lt,H=0,J=0,S=0,P=0,T=!1,F=!1,U=40,G=null,ae=0,ce=null;function D(E){s.reset(E.x),l.reset(E.z),k.reset(E.angle),O.reset(E.deck.x),W.reset(E.deck.z),g.reset(0),C.reset(0),G=ce=null,ae=0}let se=new o1,Y={height:1.2,fov:74,dip:1,shift:0,focus:1.08,scale:1};function re(E,R,oe=0){let _=t.aspect,ee=t.aspect=E/R,qe=K(.859,1.243,ee)*pe(0,1.77778-ee)/(ee+.135),ge=K(713,424,R)*K(1.02,1.722,ee);H=pe(qe,.176*ge);let Ce=E<=650&&R>=E,Oe=Ce?169:R<=465?73:89,be=Ce?.26-.119*K(.432,.937,ee):xe(.224,R<=465?.088:.069,K(1.117,1.778,ee)),j=Ce?1:K(1526,1251,E);J=R>1?ie(((Oe+oe)/R-be)*j,0,.295):0,F=F||Math.abs(_-ee)>.383,t.updateProjectionMatrix();let N=ie((ee-.75)*2),q=(ke,Ke)=>xe(ke,Ke,N),M=q(Math.atan2(1,3.4),.218),he=Y.height=1.2;Y.dip=3.4*Math.tan(M),Y.fov=q(74,72);let ue=K(701,391,R)*K(1.13,1.735,ee),Z=K(.874,.56,ee),I=q(.5,.19+.5*Math.tan(M)/Math.tan(.5*Y.fov*eo))-.054*ue-.053*Z;Y.shift=2*I-1,Y.scale=q(1,1.063);let ne=q(.935,1.296);Y.focus=q(1.321,1.078);let A=.5/Math.tan(.5*Y.fov*eo),te=q(.814,.885)-.106*ue-I,ve=(te*$(M)+A*L(M))/ne,ye=(A*$(M)-te*L(M))/ne,de=xe(.649,.477,K(.434,1.54,ee))/Y.scale;se.set(ie(ee*de/(.316*ne),.816,2.18)-1,he-.7-ve,ye-.58,q(5.82,2.326)*eo)}function fe(E,R,oe){if(Cs.set(E/innerWidth*2-1,1-R/innerHeight*2),e.aim(jn,Cs),oe){let _=1/0,ee;for(let me of oe.daisies){if(me.picked)continue;let qe=Zn(me);if(_t.set(me.x,zn,me.z),qe&&_t.add(qe),_t.y<.069)continue;let ge=_t.distanceTo(t.position),Ce=ie(ge*Math.tan(t.fov*eo*.5)*.079,.212,.311);if(ge>=_)continue;let Oe=jn.ray.distanceSqToPoint(_t)<Ce*Ce;if(!Oe&&r?.s===oe&&r.lens){let be=is(r,me);a.setFromEuler(n.set(be.rx,be.ry,be.rz,"YXZ"));let j=pe(13/innerHeight,.099*t.projectionMatrix.elements[5]/pe(.58,ge));for(let N=0;N<8;N++){let q=(N+.46)*Ne/4;if(o.set(.086*L(q),.004,.086*$(q)).multiplyScalar(be.scale).applyQuaternion(a).add(be),e.project(o),we(o.z)<1&&He((o.x-Cs.x)*t.aspect,o.y-Cs.y)<j){Oe=!0;break}}}Oe&&(ee=me,_=ge)}if(ee)return{x:ee.x,z:ee.z}}return oe&&jn.ray.direction.y<-.001&&(jn.ray.at((.321-t.position.y)/jn.ray.direction.y,_t),we(_t.x)<=3.412&&we(_t.z)<=3.566&&!oe.isCut(_t.x,_t.z))?{x:_n(_t.x),z:$n(_t.z)}:!jn.ray.intersectPlane(i1,_t)||Math.abs(_t.x)>3.88||Math.abs(_t.z)>4.04?null:{x:_n(_t.x),z:$n(_t.z)}}function le(){V.copy(b),B.copy(y),U=t.fov,S=t.projectionMatrix.elements[9],P=t.projectionMatrix.elements[8]}function Q(E,R,oe=!1){r=E;let{s:_,look:ee,end:me,reduced:qe}=E,ge=E.first||E.enteringFirst,Ce=ie((t.aspect-.75)*2),Oe=(ye,de)=>xe(ye,de,Ce);oe=oe||me<0&&(T!==ge||F||p!==!!E.steady),T=ge,F=!1,p=!!E.steady,oe&&D(_);let be=E.steady&&!ge&&me<0,j=g.x;be&&!ee.active&&(g.v=ie(g.v,Le(0,-10*j),pe(0,-10*j)),C.v=ie(C.v,Le(0,-10*C.x),pe(0,-10*C.x)));let N=g.to(ee.x,ee.active?ge?24:13:ge?11:10.56,R);if(be&&!oe&&R>0){let ye=ee.active?Le(1.75,2.3*t.aspect):ie(1.54*t.aspect,.72,1.24);N=g.x=ie(N,j-R*ye,j+R*ye),g.v=ie(g.v,-ye,ye)}let q=C.x,M=C.to(ee.y,ee.active?ge?24:19:ge?11:10.56,R);if(!ge&&R>0&&!oe){let ye=be?ee.active?1.22:.86:1.596;M=C.x=ie(M,q-ye*R,q+ye*R),be&&(C.v=ie(C.v,-ye,ye))}let he=k.to(k.x+Qe(_.angle-k.x),ge?37:qe?11:5,R),ue,Z=0,I=0,ne=1-.129*K(.82,1.64,t.aspect);if(t.near=.025,me>=0)[ue,Z,I=0]=fa(t,E,b,y,V,B,U,S,J),me<2&&(I=P*(1-(qe||E.skip?0:K(1.2,2.34,me))));else if(ge){Z=Y.shift;let ye=.243;b.set(_.x+ye*L(_.angle)-(.3+ye)*L(he),Y.height,_.z+ye*$(_.angle)-(.3+ye)*$(he)),y.set(b.x+3.4*L(he+N),b.y-Y.dip+M*2,b.z+3.4*$(he+N)),ue=Y.fov}else if(E.steady){let ye=_.deck,de=ie(ye.x,-2.55,2.55),ke=ie(ye.z,-2.7,2.7);oe&&(O.reset(de),W.reset(ke),h=de,f=ke,c=x=d=0,i=_.angle);let Ke=de-h,Ve=ke-f;if(h=de,f=ke,He(Ke,Ve)<1e-8)i=_.angle,d=0;else{let et=we(Qe(_.angle-i)),at=K(.093,.175,et),it=$(i),pt=-L(i),lt=we(de)>=2.55||we(ke)>=2.7?0:(Ke*it+Ve*pt)*(1-at)*(1-K(.17,.37,d));c+=it*lt,x+=pt*lt;let vt=He(c,x);vt>.143&&(c*=.143/vt,x*=.143/vt),c=ie(c,de-2.55,de+2.55),x=ie(x,ke-2.7,ke+2.7),d=we(_.turn)<1e-4?d+R:0,d>.37&&(i=_.angle)}let X=13.6,ze=O.to(de-c,X,R),Pe=W.to(ke-x,X,R),je=K(.684,1.36,t.aspect),{dx:Xe,dz:De,height:Be,slant:Ye,tilt:Re}=qa,rt=Ye+N,ct=Re-.84*M;b.set(ze+Xe,Be,Pe+De),y.set(b.x-4*L(rt),b.y-4*Math.tan(ct),b.z-4*$(rt));let We=51.6+3.36*K(.744,.446,t.aspect)-je*9.8,Se=2*Math.atan(.356/t.aspect)/eo;ue=pe(We,Se);let Ie=De*$(Ye)+Xe*L(Ye),Ze=Be-.229,Ge=Ie*$(Re)+Ze*L(Re),Fe=1/Math.tan(.5*ue*eo);I=Fe/t.aspect*(De*L(Ye)-Xe*$(Ye))/Ge-.12,Z=Fe*(Ie*L(Re)-Ze*$(Re))/Ge+.11}else{let nn=function(mo,vo,Eo,$t){mo-=b.x,vo-=b.z;let In=ao*mo+fo*vo,An=ao*vo-fo*mo,En=Eo-b.y,Qn=pe(.43,In*Bt-En*Lo),tr=pe(.01,Qn*Qn-Bt*Bt*$t*$t),Ur=An*Qn/tr,Yr=$t*Math.sqrt(tr+An*An*Bt*Bt)/tr;go=Le(go,Ur-Yr),Bo=pe(Bo,Ur+Yr);let Br=((In-$t)*Lo+En*Bt)/pe(.12,Qn-$t*Bt),Ir=((In+$t)*Lo+En*Bt)/(Qn+$t*Bt);on=pe(on,Br,Ir),Io=Le(Io,Br,Ir)},ye=s.to(_.x,25.2,R),de=l.to(_.z,25.2,R),ke=Oe(.53,.523),Ke=Oe(1.312,1.555),Ve=Oe(4.21,2.821)-ke,Te=He(Ke,Ve),X=ut(Ke,Ve),ze=1-ke,Pe=ye*ke+O.to(_.deck.x,18,R)*ze,je=de*ke+W.to(_.deck.z,18,R)*ze,Xe=1-K(.57,1.13,t.aspect),De=Qe(_.angle-he),Be=ie(De,0,.95),Ye=he+X+N+.927*Be-.583*ie(-De,0,.94);(oe||G===null)&&(G=Ye,ae=0);let Re=Qe(Ye-G),rt=1.954,ct=1-K(.18,2.1,-_.turn*ae),We=ie(9.85*Re,-rt,rt),Se=ct*We;ae+=ie((Se-ae)*(1-Math.exp(-20.6*R)),-23.41*R,23.41*R),G+=ae*R;let Ie=-L(G),Ze=-$(G),Ge=(mo,vo,Eo,$t)=>{let In=Le(Os(4.5-mo,Eo,1.67),Os(4.5+mo,-Eo,1.67)),An=Le(Os(9-vo,$t,1.67),Os(5+vo,-$t,1.67)),En=Le(In,An);return Ms(Te,En,.421)},Fe=Ge(Pe,je,Ie,Ze),_e=u;oe&&_e.reset(Fe+.221);let et=Ms(_e.to(Fe+.221,13,R),Fe,.219),at=mo=>{let vo=G+ae*mo,Eo=ie(Pe+mo*(ke*s.v+ze*O.v),-3.41,3.41),$t=ie(je+mo*(ke*l.v+ze*W.v),-3.54,3.54);return Ge(Eo,$t,-L(vo),-$(vo))+.724*mo},it=Le(et,at(.16),at(.336),at(.52)),pt=K(Te+.003,1.227,it);oe&&z.reset(pt);let ht=z.to(pt,13.44,R),lt=Oe(1.862,1.143),vt=xe(lt,1.618,ht);b.set(Pe+Ie*et,vt,je+Ze*et);let zt=X-Oe(.261,.151);(oe||ce===null)&&(ce=ht*zt*.341),ce+=ie((ht*zt*.341-ce)*R*10,-.132*R,.132*R);let yt=G-zt+ce,ro=xe(Oe(.187,.095),.482,ht)-.49*M;y.set(b.x+4*L(yt),b.y-4*Math.tan(ro),b.z+4*$(yt));let Lo=L(ro),Bt=$(ro),ao=L(yt),fo=$(yt),ho=t.aspect/ne,go=9,Bo=-9,Io=9,on=-9,po=So(E),$s=L(po.angle),er=$(po.angle);nn(po.x+.056*$s,po.z+.056*er,1.226,.357),nn(po.x,po.z,1.551,.158),nn(po.x,po.z,.036,.156),nn(_.deck.x,_.deck.z,.084,.437),nn(_.deck.x,_.deck.z,.356,.354);let Dn=.951,Hn=.939,No=(Bo+go)*.5,xs=(on+Io)*.5,Un=.5*(Bo-go)/Dn/ho,bn=.5*(on-Io)/Hn,Yn=pe(Un,bn),gs=pe(Oe(56,56.4),2*ut(.359,t.aspect)/eo)+H*26,Jr=xe(gs,82+Xe*25,ht),Bn=pe(Jr,2*ut(Yn*1.061,1)/eo);oe&&m.reset(Bn);let bs=m.x,Zt=m.to(Bn,11.3,R);m.x=ie(Zt,bs-26*R,bs+35*R);let Ft=pe(Yn,Math.tan(.5*m.x*eo));ue=2*ut(Ft,1)/eo;let Ao=Ft*ho,Po=(mo,vo,Eo)=>{let $t=pe(0,Eo);return a1(mo,vo-$t,vo+$t,Le(.031,$t))},wn=Math.tan(gs*eo*.5)*$(Oe(.187,.095))*ho,qn=Math.tan(Math.atan(Oe(-.046,-.251)*wn)+ce)/(Ao*Bt),Hi=xe(Oe(-.073,-.052),-.097,ht),Dr=Po(qn,No/Ao,Dn-Un/Ft-.027),Hr=Po(Hi,xs/Ft,Hn-bn/Ft-.015);oe&&(w.reset(Dr),v.reset(Hr)),I=Po(w.to(Dr,16,R),No/Ao,Dn-Un/Ft),Z=Po(v.to(Hr,15,R),xs/Ft,Hn-bn/Ft)}let A=E.arrival>=0,te=A?Er(E.arrival,E.enteringFirst):1;A&&(ue=Qr(E,b,y,ue,te),I*=te,Z*=te),t.position.copy(b),t.fov=ue,t.lookAt(y),t.updateProjectionMatrix();let ve=ge||E.steady?1:xe(ne,1,me>=0?K(1.24,1.96,me):1-te);(I||Z||ve!==1)&&(t.projectionMatrix.elements[0]*=ve,t.projectionMatrix.elements[8]=I,t.projectionMatrix.elements[9]=Z,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()),t.updateMatrixWorld()}return{camera:t,eye:b,at:y,size:re,pick:fe,onScreen:l1,finish:le,update:Q,reset:D,finder:se,chest:Y,optics:e,project:e.project}}var xr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function ka(t,e){let o=Ue("garden"),n=Ue("map"),a=Ue("stick"),i=a.querySelector("i"),d=new Set,h=t.look,f=null,c=null,x=46,p=0,r=()=>t.stopped||document.querySelector("dialog[open]")||document.body.classList.contains("portfolio-open"),s=()=>{let y=(V,B)=>Number(d.has(V)||d.has(B));return{go:y("ArrowUp","KeyW")-y("ArrowDown","KeyS"),turn:y("ArrowLeft","KeyA")-y("ArrowRight","KeyD")}};function l(y,V){let B=.59*x/pe(1,He(y,V));a.classList.toggle("held",!!(y||V)),i.style.transform=y||V?"translate("+y*B+"px,"+V*B+"px)":""}function k(){f=null,c=null,Object.assign(h,{active:!1,x:0,y:0}),a.style.transform="",a.classList.remove("roving"),l(0,0)}function z(){d.clear(),t.target=null,k()}function u(y){!y||t.end>=0||(z(),t.target={...y,born:t.clock},p=0,o.focus({preventScroll:!0}))}function m(y){if(d.size)return s();if(c)return t.steady&&!t.first?c.screen:c.follow;if(!t.target)return null;let{x:V,z:B}=t.s.deck,g=t.target.x-V,C=t.target.z-B,H=He(g,C);return p=H>(t.target.dist??1e6)-5e-5?p+y:0,t.target.dist=H,H<.034||p>1.8?(t.target=null,null):{x:g,z:C,power:ie(H/.4,.1,1)}}function v(y){if(y.defaultPrevented||y.metaKey||y.ctrlKey||y.altKey||y.target.closest?.("#editions"))return;if(Ue("settings").open){y.code==="Space"&&!y.target.closest("input,button,select")&&(y.preventDefault(),Ue("settings").close());return}if(r())return;let V=y.target.closest?.("a,button,input,select,#map");if(t.arrival>=0){if(V&&(y.code==="Enter"||y.code==="Space")||y.repeat||y.isComposing||/^(Tab|Shift|Alt|AltGraph|Meta|Control|CapsLock|NumLock|ScrollLock|Fn|FnLock)$/.test(y.key))return;if(e.take(),!xr.has(y.code)){y.preventDefault();return}}if(t.end>=0){!V&&(xr.has(y.code)||y.code==="Space")&&y.preventDefault();return}if(!(V&&["Space","Enter"].includes(y.code))&&!y.target.matches("select,input"))if(xr.has(y.code)){if(y.preventDefault(),y.repeat||d.has(y.code))return;e.wake(),o.focus({preventScroll:!0}),f&&k(),d.add(y.code),t.target=null;let B=s();x=a.offsetWidth*.5,l(-B.turn,-B.go)}else y.repeat||((y.code==="Escape"||y.code==="Space")&&(y.preventDefault(),e.pause()),(y.code==="KeyV"||y.code==="KeyC")&&e.camera(),y.code==="KeyM"&&e.sound())}window.addEventListener("keydown",v),window.addEventListener("keyup",y=>{if(!d.delete(y.code))return;let V=s();l(-V.turn,-V.go)}),window.addEventListener("blur",z),window.addEventListener("pagehide",z),o.addEventListener("contextmenu",y=>y.preventDefault());function w(y){if(y.button!==0||r()||f)return;if(t.arrival>=0){y.preventDefault(),e.take();return}if(t.end>=0){y.preventDefault();return}y.preventDefault(),e.wake(),o.focus({preventScroll:!0});let V=a.getBoundingClientRect(),B=x=V.width/2,g=V.left+B,C=V.top+B,H=He(y.clientX-g,y.clientY-C),J=H<B+3,S=y.pointerType!=="mouse"&&y.clientY>innerHeight*.5,P=J&&H>.36*B;f={id:y.pointerId,x:P?g:y.clientX,y:P?C:y.clientY,mode:J?"stick":S?"walk":"look",drag:J,cx:g,cy:C,rad:B},o.setPointerCapture(y.pointerId),J&&(t.target=null,d.clear(),O(y))}function O(y){if(y.pointerId!==f?.id||r())return;let V=f,B=y.clientX-V.x,g=y.clientY-V.y,C=He(B,g);if(!V.drag&&C<7)return;if(V.drag||(V.drag=!0,V.mode==="walk"&&(d.clear(),t.target=null,a.classList.add("roving"),a.style.transform="translate("+(V.x-V.cx)+"px,"+(V.y-V.cy)+"px)")),V.mode==="look"){h.active=!0,h.x=ie(B*2.4/innerWidth,-Ne/4,Ne/4),h.y=ie(g*1.3/innerHeight,-.38,.38);return}let H=pe(C,V.mode==="stick"?V.rad*.8:58),J=B/H,S=g/H,P=C/H,T=ie((P-.14)*1.25/.86),F=ce=>ce*K(.14,.32,we(ce)/P),U=T>0?t.lens.onScreen(F(J),F(S),T):null,G=ce=>Math.sign(ce)*pe(0,we(ce)-.14)/.86,ae=-G(J)*(.45+.55*we(J))*(1.15/1.9);c={screen:U,follow:{go:ie(-G(S)*1.25,-1,1),turn:ae}},l(J,S)}function W(y){if(y.pointerId!==f?.id)return;let V=!f.drag&&y.type==="pointerup"&&!r();k(),V&&u(t.lens.pick(y.clientX,y.clientY,t.s))}for(let y of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(y,W);o.addEventListener("pointerdown",w),o.addEventListener("pointermove",O);function b(y){if(r()||t.end>=0||y.button>0)return;e.wake();let V=n.getBoundingClientRect();u({x:_n(((y.clientX-V.left)/V.width-.5)*to),z:$n(((y.clientY-V.top)/V.height-.5)*Ut)})}return n.addEventListener("pointerdown",y=>{y.isPrimary&&(y.preventDefault(),n.setPointerCapture(y.pointerId),b(y))}),n.addEventListener("pointermove",y=>{n.hasPointerCapture(y.pointerId)&&b(y)}),n.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),y.stopPropagation(),e.wake(),u({x:0,z:0}))}),{clear:z,input:m,target:u}}function Sa(t){let{s:e}=t,o=Ue("map"),n=o.getContext("2d"),a=o.width,i=o.height,d=n.createImageData(a,i),h=new Uint32Array(d.data.buffer),f=Uint32Array.from(h,(z,u)=>4*(Math.floor(Math.floor(u/a)*e.rows/i)*e.cols+Math.floor(u%a*e.cols/a))),c=matchMedia("(pointer:coarse)"),x=()=>{Ue("hint").textContent=c.matches?"Drag to steer or tap the grass":"Click the grass or use the arrow keys"};x(),c.addEventListener("change",x);let p=-1,r=0,s=0,l=0;function k(z=!1){let u=e.phase==="ready";if(Ue("meter").hidden!==u&&(Ue("welcome").hidden=!u,Ue("meter").hidden=u,z=!0),u){p=-1,r=s=l=0,Ue("percent").textContent!=="0%"&&(Ue("percent").textContent="0%");return}if(t.clock-p<.08&&!z||t.end>=0&&!t.skip&&!t.curtain)return;p=t.clock;let m=Math.floor(e.progress()*100+1e-5);(r!==m||z)&&(Ue("percent").textContent=m+"%",r=m);let v="";Math.floor(m/25)>s&&(s=Math.floor(m/25),v=s*25+"% mown. "),e.picked>l&&(l=e.picked,v+="Daisy "+l+" of 3. The mower now cuts a wider stripe."),v&&!t.curtain&&(Ue("announce").textContent=v);for(let w=0;w<h.length;w++)h[w]=e.mask[f[w]]?4203666118:3693888551;n.putImageData(d,0,0),n.save(),n.translate(a*(.5+e.deck.x/to),i*(.5+e.deck.z/Ut)),n.rotate(Ne-e.angle),n.beginPath(),n.moveTo(0,-10),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.fillStyle="white",n.strokeStyle="#193623",n.lineWidth=2,n.fill(),n.stroke(),n.restore()}return{update:k}}import*as St from"../vendor/three.module.min.js";var c1=[[0,2.6],[0,2.14],[0,1.84],[0,1.62],[1,1.5],[2,1.5],[3,1.5],[4,1.5],[5,1.5]],u1=[[0,4915200],[0,36e5],[0,29e5],[0,2384e3],[0,19e5],[0,16e5],[1,16e5],[2,16e5],[3,16e5],[4,128e4],[5,818e3]],f1=42,p1=32,d1=56;function Ka(t,e,o,n,a){let i=t.phone?c1:u1,d=t.phone?1:0,h=i.findIndex(S=>S[0]===4),f=i.findIndex(S=>S[0]===1),c=1,x=1,p=-1,r=d,s=0,l=0,k=0,z=0,u=0,m=null,v=0,w=!1,O=i.map(()=>0),W=[];function b(){let S=i[r][1],P=t.phone?p>=5?362e3:p>=4?534e3:r?141e4:185e4:t.quality==="high"?4915200:S,T=Le(t.phone?S:2,devicePixelRatio,Math.sqrt(P/(c*x)));e.setDrawingBufferSize(c,x,T)}function y(S){let P=c*x,T=i[S][1],F=Le(t.phone?T:2,devicePixelRatio)**2*P;return Le(F,t.phone?S?141e4:185e4:T)}function V(S){let P=r+S;for(;i[P+S]&&i[P][0]===p&&p===0&&Math.abs(y(P)-y(r))<1;)P+=S;return P}function B(S,P){c=S,x=P,b(),g()}function g(){l=k=s=0}function C(S){g(),z=u=0,w=!1,r=S;let P=i[S][0];if(P!==p){p=P,t.detail=p,p>0&&a.halation.setSize(4,4),o.uniforms.uFleece.value=p<2?t.phone?5:9:p<5?t.phone?2:3:1;let T=p<3?t.phone?1536:2048:p>=5?768:1024;o.shadow.setSize(T,T),n.amount(p<4?1:p===4?.794:.628)}c>1&&b()}function H(){W.length=0,O.fill(0),m=null,v=0,a.samples(t.quality),C(t.quality==="low"?h:d)}function J(S){if(t.quality!=="auto"||t.photo||t.end>=0||t.stopped||(s+=Le(.106,S),l++,S>.0246&&k++,s<(W.length?2:1)))return;let P=l/s;if(W.length===12&&W.shift(),W.push({level:p,rung:r,fps:P,missed:k/l}),g(),m){let{from:T,before:F,deep:U}=m;if(m=null,P<F*1.12&&F>=24){U?(v=F,C(T)):(m={from:T,before:F,deep:!0},C(h));return}O[T]++}if(P>=(v?v*.85:p>=3?p1:f1)){z=0,u=P>=d1?u+1:0;let T=V(-1);u>=(p>1?1:2)&&T>=0&&O[T]<2&&(i[T][0]!==p||y(T)!==y(r))&&(C(T),w=!0);return}if(u=0,!(++z<2&&P>=(t.phone?20:30))&&r!==i.length-1){if(P<34&&r<f&&!v&&!w){let T=y(r)*P/50,F=r+1;for(;F<f&&y(F)>T;)F++;m={from:r,before:P},C(F);return}O[r]+=w?2:1,v=0,C(V(1))}}return H(),{resize:B,reset:H,sample:J,history:W,get level(){return p},get rung(){return r}}}var On=1.69,m1=[[500,500,488,463,451,423,382,177,0,0,0,0,0,0,0,0,0],[500,500,489,465,447,434,385,342,175,0,0,0,0,0,0,0,0],[500,500,492,467,448,430,402,335,283,162,0,0,0,0,0,0,0],[500,500,495,471,446,430,401,370,303,246,159,0,0,0,0,0,0],[500,500,497,478,448,421,403,365,328,259,193,113,0,0,0,0,0],[500,500,496,480,458,425,387,362,323,286,220,149,47,0,0,0,0],[500,500,496,480,460,436,403,356,312,262,211,154,75,0,0,0,0],[500,500,493,476,458,432,403,371,326,275,206,138,40,0,0,0,0],[500,497,491,473,455,431,402,365,326,281,228,166,85,0,0,0,0],[500,495,483,461,441,413,382,347,301,251,184,120,19,0,0,0,0]];function La(t,e,o,n,a){return(t+4*e+o+a*(3*(o-t)+a*(3*(t-2*e+o)+a*(n-t+3*(e-o)))))/6}function Ns(t,e,o){let n=m1[t>9?18-t:we(t)];return La(n[we(e-1)],n[e],n[e+1],n[e+2],o)}function Wa(t,e,o){if(t<=-.105)return 0;let n=pe(0,-t/.0075),a=Ae(n),i=n-a,d=ut(o,e)*5.7295779513,h=Ae(d);return 1e-4*La(Ns(h-1,a,i),Ns(h,a,i),Ns(h+1,a,i),Ns(h+2,a,i),d-h)}function Ps([t,e,o,n]){let a=.20525*(t+e+o+n),i=.12374947/Wt.radius*(t+o-e-n),d=.43728*(o+n-t-e);return{heave:a,rake:i,bank:d}}function Gs(t,e,o,n,a){if(a.fill(0),we(t)<2.824&&we(e)<2.974)return!1;for(let i=0;i<4;i++){let d=i<2?-.283:.283,h=i%2?Wt.front:-Wt.back,f=we(t+d*n+h*o)-3.4,c=we(e-d*o+h*n)-3.55;a[i]=pe(Wa(f,we(n),we(o)),Wa(c,we(o),we(n)))}return!!(a[0]+a[1]+a[2]+a[3])}var ja=[-1,1],wr=Me(0,.491,0),gr=(t,e)=>Jt(-t*e),Ta=Me(0,1.235,0),Za=(t,e)=>Me(.13*t,.001,e),Va=t=>t<0?-1:1;function Oa(t,e,{blink:o=!1,grin:n=0,lift:a=0,query:i=0,trail:d=0,wipe:h=0,swipe:f=0,spring:c=0,fluff:x=0,follow:p=null,laugh:r=0}={}){let s=t.bones;for(let l=nt.head;l<=nt.crown;l++)s[l].copy(e);if(s[o?nt.bead:nt.lid].copy(Nt),r>.075){let l=1-.397*Le(1.2,r),k=mt(Me(0,1.014,0),Me(0,1.014,.00227*r),$e(),Me(1,l,1));s[nt.lip].copy(e).multiply(k),s[nt.lipMid].copy(s[nt.lip]),s[nt.grin].copy(s[nt.lip]),s[nt.jaw].copy(s[nt.lip]).multiply(To().makeTranslation(0,.0045-.0288*r/l,-.0021*r))}else s[nt.lip].copy(Nt),s[nt.jaw].copy(Nt);s[nt.grin].multiply(Dt(Me(0,1.081,0),$e(-n*.052))),s[nt.lipMid].multiply(Dt(Me(0,1.081,0),$e(n*.012)));for(let l of ja){let k=s[l<0?nt.browL:nt.browR];if(k.multiply(Dt(Me(0,1.108,0),$e(-a*.067-i*l*.041))),k.multiply(Dt(Me(.115*l,1.209,.208),$e(0,0,-.073*l*n-.116*i))),h>.86){let z=K(.916,1,h)*(l<0?K(.374,.748,f):.5*K(.213,0,f));k.multiply(To().makeTranslation(-.003*z,.002*z,-3e-4*z))}for(let z=0;z<3;z++){let u=p?.[z],m=u?u[0]:d*(z===2?1.24:z===1?.847:1),v=u?u[1]:c*(z===2?1.17:z===1?.81:1),w=u?u[2]:x,O=s[nt.waves[z][l<0?0:1]],W=m*(.959+.041*l),b=v*l*.2528+m*.434,y=u?.[3]||0,V=y*(z===0?.032:z===1?.014:.076),B=l>0&&z===2,g=Me((l*.022-.013)*y*.064,Ta.y+V*(B?.383:.693),-V*(B?.367:.779));O.copy(e).multiply(mt(Ta,g,$e(v*.46444+m*l*.176,W,b),Me(1+.24*w,1+w,1+.31*w)))}}}function Ca(t,e,o,n,a,i,d=.074,h=.011){let f=t.bones,c=wo(e),x=xt(Qo,e),p=xt(ns,e),r=xt(cn,e),s=n.clone().sub(o),l=s.length();s.normalize();let k=i.clone().addScaledVector(s,-i.dot(s)).normalize(),z=o.clone().lerp(n,ie(.5+.0042/(l*l),.5,.604));z.addScaledVector(k,ie(Math.sqrt(pe(1e-4,.16*.16-z.distanceToSquared(o))),h,d)),f[c.arm].copy(Zo(x,p,o,z)),ir(f,e,o,z,n,a),f[c.hand].copy(Nt),e<0&&f[nt.mug].copy(Nt),f[c.relaxed].copy(mt(r,n,a)),f[c.cuffPin].copy(f[c.relaxed])}function h1(t,e,o,n,a){let{s:i,t:d,swing:h}=e,f=t.foot(e,o),{x:c,y:x,z:p,yaw:r}=f,s=L(d*Ne),l=L(r)*c+$(r)*p,k=n.move,z=n.dir,u=t.legs[i<0?1:0].world,m=we(Qe(u.a-e.world.a)),v=K(.632,.164,m)*K(1.032,.142,we(r))*(1-.821*K(.163,.774,we(n.turn)))*K(-.41,.47,n.speed+.147*n.hello),w=xe(.371,.581,v),O=l<0?w*K(-.069,-.196,l):-.236*K(.061,.172,l),W=z<0?1-d:d,b=(E,R,oe)=>{let ee=.241*(K(0,.12,E)*(1-K(.26,.557,E)))*v*K(.412,.08,m)*K(.042,-.057,R),me=w+xe(.106,.147,v)*L(Ne*ie(E/.489))-K(.152,.826,E)*(w+.247)+ee,qe=h*(.033+.013*k-.029*v*K(.143,.598,me))*oe,ge=xe(me,O,K(.039,.166,R)*K(-.18,.23,me-O));return{pitch:xe(O,ge,ie(h*oe*2.85))*k,y:qe}},y=b(W,l,s);if(e.exposure!==n){let E=pe(0,.135-n.delay*3.733333333333333)*v*ie(n.speed),R=Le(1,W+E),oe=l-.375*E,_=oe+.75*h*(K(0,.977,R)-K(0,.977,W));e.held=e.ground?{pitch:k*(oe<0?w*K(-.069,-.196,oe):-.236*K(.061,.172,oe)),y:0}:b(R,_,L(Ne*R)),e.exposure=n}let V=K(.559,.112,pe(m,we(r)))*K(.591,.141,we(t.turn))*K(.132,-.012,l)*K(-.23,.822,n.speed),B=h*K(.02,.191,W)*(1-K(.666,.969,W)),g=V*xe(.391,.491,B),C=y.pitch+ie(e.held.pitch-y.pitch,-g,g),H=V*h*(.017+.021*B),J=y.y+ie(e.held.y-y.y,-Le(H,.72*y.y),H),S=C>0?.193:-.097,P=L(e.world.a),T=$(e.world.a),F=L(C),U=$(C),G=C*(.007512-26e-6*i-.011946*we(C)+C*(-.00256-375e-6*i+(.015557+172e-6*i)*we(C)+C*(.011377+C*(-.027689+.010985*C)))),ae=S+.067*F+(.046-S)*U+G,ce=e.world.x+ae*P+i*.011*T,D=e.world.z+ae*T-i*.011*P,se=e.world.h+.001+J+.067*U-(.046-S)*F,Y=e.shoe,re=Y&&a>0?1/a:0,fe=re?ie((ce-Y.left)*re,-3.5,3.5):0,le=re?ie((se-Y.up)*re,-1.3,1.3):0,Q=re?ie((D-Y.front)*re,-3.5,3.5):0;e.shoe={x:c+L(r)*G,y:x,z:p+$(r)*G,yaw:r,along:l,weight:k,lift:s,swingHeight:J,pitch:C,toe:S,a:P,b:T,u:F,v:U,left:ce,front:D,up:se,vx:fe,vy:le,vz:Q}}function v1(t,e,o){let{s:n,swing:a}=e,i=t.bones,d=wo(n),{x:h,y:f,z:c,yaw:x,along:p,weight:r,lift:s,swingHeight:l,pitch:k,toe:z}=e.shoe,u=i[d.shoe];u.copy(mt(Za(n,0),Me(h,f+.001+l,c),$e(0,x))),u.multiply(Dt(Za(n,z),$e(k)));let m=xt(kn,n),v=xt(os,n),w=xt(ln,n),O=m.clone().applyMatrix4(i[nt.hips]),W=w.clone().applyMatrix4(u),b=xe(o.hips,x,.472),y=W.clone().sub(O),V=y.length();y.normalize();let B=Me(L(b),0,$(b));B.addScaledVector(y,-B.dot(y)).normalize();let g=ie(Math.sqrt(pe(0,.204*.204-.25*V*V)),.009,.106);ta(i,n,O,W,y,B,xe(.01,g,pe(r,o.dip)),o.hips,x);let C=xe(x,b,.15),H=(o.hem[n<0?0:1]-p)*.069,J=W.clone().add(Me(L(C)*H,.002*s,$(C)*H)),S=Me(0,1,0).transformDirection(i[d.shin]),P=ut(S.x*L(C)+S.z*$(C),S.y),T=.925*k+.167*s*a,F=P+ie(T-P,-.231,.216),U=S.z*L(C)-S.x*$(C),G=ie(U-ie(U,-.19,.19),-.24,.24);i[d.hem].copy(mt(w,J,$e(F,C,G)))}var Ma=[1,16,17,18,19,23,24,25,26,34,35,36,37,38,39];function Na(t,e,o,n,a,i){let d=t.bones,{move:h,bob:f,hips:c,hello:x}=n,p=a?0:n.wipe,r=1-.72*p,s=a?0:n.effort*(n.openingBrace??1),l=s*(1-x),k=n.stride,z=(.045+.006*h)*r+.008*s+(.057*k-.016)*l,u=Me(.021*x,wr.y+f+z,-.032*r+.009*x+.006*h-.018*p+(.008-.022*k)*l);d[nt.hips].copy(mt(wr,u,$e(.034*h,c+.056*x*s,-.015*x+.023*l),Me(1+.045*r+.069*s+.066*l,1,1+.092*r+.111*s)));let m=L(e.angle),v=$(e.angle);for(let w of o.legs){let b=function(y,V,B,g,C){let H=d[V].elements,J=W[y],S=H[0]*B*w.s+H[4]*g+H[12],P=H[2]*B*w.s+H[6]*g+H[14],T=e.x+v*S+m*P,F=e.z-m*S+v*P,U=o.ground+H[1]*B*w.s+H[5]*g+H[13],G=i>0&&J.r?1/i:0;J.vx=G?ie((T-J.x)*G,-3.5,3.5):0,J.vy=G?ie((U-J.y)*G,-1.3,1.3):0,J.vz=G?ie((F-J.z)*G,-3.5,3.5):0,J.x=T,J.z=F,J.y=U,J.r=C};v1(t,w,n);let O=wo(w.s),W=w.pins||=Array.from({length:5},()=>({}));b(0,O.hem,.13,.16,.165),b(1,O.shin,.126,.224,.145),b(2,w.s<0?35:38,.113,.295,.127),b(3,O.thigh,.107,.38,.126),b(4,nt.hips,.106,.475,.126)}Object.assign(t,{base:u,rise:z,hold:r,brace:s,reachUp:l,stride:k,first:a})}function y1(t,e,o,n,a,i,d=!1,h=16/9){let f=t.bones,c=n.rig;d!==c.first&&Na(c,o,n,a,d,0);for(let G of Ma)f[G].copy(c.bones[G]);let{move:x,turn:p,twist:r,bend:s,tip:l,nod:k,look:z,hello:u,wipe:m,swipe:v}=a,{base:w,rise:O,hold:W,brace:b,reachUp:y,stride:V}=c,B=$e(s+b*(.017+.077*u),r*(1-.401*(1-V)*y)-(.019+.132*V)*y,-p*.121-.024*u+b*(.053*u-.024));f[nt.body].copy(mt(wr,w,B,Me(1+.005*u+.081*W+.07*b+.046*y,1-O/.394,1+.153*W+.091*b+.082*u)));let g=xt(zs),C=g.clone().applyMatrix4(f[nt.body]);C.y-=.021*u+.002*y;let H=a.attention,J=$e(k+b*(.06*u-.065)-.151*H,z+.052*H,l-b*(.037+.016*u)-.139*H);C.z-=.004*u;let S=L(Ne*m);C.x+=.054*m+.041*S,C.y+=.042*m+.022*S+.011*K(0,.08,m)*(1-m),C.z+=.064*m,C.y+=.021*H;let P=1+.022*b*u-.012*b-.023*y,T=Me(P,1-b*(.061-.034*u)-.019*H,P);Oa(t,mt(g,C,J,T),a);let F=Me(0,.793,0),U=Me(0,.985,0);f[nt.neck].copy(Zo(F,U,Me(0,.804,0).applyMatrix4(f[nt.body]),Me(0,.976,.007).applyMatrix4(f[nt.head]))).scale(Me(.982,1,.982));for(let G of n.legs){let{s:ae}=G,ce=xt(Qo,ae).applyMatrix4(f[nt.body]),D=a.board??(d?1:0),se=xt(qs,ae).lerp(xt($r,ae),D).applyMatrix4(e.bones[nt.handle]);se.y-=n.ground,ce.y+=.007*b,ce.z-=.009*y;let Y=ie(ce.z,-.051,.019),re=ce.z-Y;if(ce.z=Y+re/(1+we(re)*13.6),ae>0||m<=0){let oe=xe(.323+.037*u-.098*x+.039*ae*p-b*(.164-.117*u),.027-.201*K(.685,1.62,h)-.026*x+ae*(.017*p-.197)*K(.56,1.35,h),D),_=$e(-Ne/2-oe).premultiply(i),ee=.029+.016*p*ae+b*(.032-.007*u);lr(t,ae,ce,se,_,ee,.076-.007*x-.012*b-.014*y,b,u);continue}ce.x-=.053*m,ce.y-=.01*m,ce.z-=.044*m;let fe=se.add(Me(0,.016,-.071)),le=$e(-Ne/2-.622*(1-m)-1.753*m,z*m,.604*m),Q=Me(.006,-.053,.005).applyQuaternion(le),E=Me(.031-.174*v,1.211+.015*L(Ne*v),.2999-.004*v+.008*K(.23,.71,v)+.001*L(Ne*v)-.007*K(.762,1,v)).applyMatrix4(f[nt.head]).sub(Q);fe.lerp(E,m).add(Me(-.194,.019,.01).multiplyScalar(L(m*Ne)));let R=fe.clone().sub(ce);R.length()>.353&&fe.copy(ce).add(R.setLength(.353)),Ca(t,ae,ce,fe,le,Me(-1,.012,.245),.14,.011+.066*K(.13,.768,m))}}var br=Me(0,.269,.758);function Pa(t,e,o,n,a,i,d,h=0,f=null,c=0,x=null){let p=t.bones,r=.004*d,s=n*Ee;p[nt.deck].makeTranslation(0,r*.46*L(s*16.23)+h,0),p[nt.motor].makeTranslation(r*.47*L(s*12.23),r*L(s*16.23)+h,r*.33*$(s*18.3));let l,k=0,z=0;if(x){let b=Ps(x),{heave:y}=b;k=b.rake,z=b.bank,l=mt(Me(0,.163,1),Me(0,.163+y,1),$e(k,0,z));for(let V of[nt.deck,nt.motor])p[V].premultiply(l)}let u=f?ie(.189*f.bob+.00284*f.speed,-.009,.005):0,m=f?ie(f.turn,-1,1):0,v=br.clone();l&&v.applyMatrix4(l);let w=$e(u+(f?.braced||0)-.868*h-.692*(v.y-br.y),.0056*m,-.011*m+.312*z);v.y+=h,p[nt.handle].copy(mt(br,v,w)),p[nt.cable].copy(p[nt.handle]);let O=p[nt.cable].elements;O[12]+=c,O[13]+=.186*c+r*.42*L(s*9.051),O[14]-=.302*c;let W=Me(0,.207,.543);p[nt.box].copy(mt(W,Me(0,.207-.009*o+h,.543),$e(),Me(1+.137*o,1+.034*o,1+.0103*o))),l&&p[nt.box].premultiply(l);for(let b=0;b<4;b++){let y=p[nt.feet[b]];if(y.copy(Dt(xt(rr[b]),$e(e[b]))),x?.[b]){let V=x[b],B=y.elements,g=1-On*V;B[1]*=g,B[5]*=g,B[9]*=g,B[13]=B[13]*g+V}}for(let b=0;b<3;b++){if(b>=a){p[nt.stars[b]].copy(Nt);continue}let y=b===a-1?K(.474,.724,i):1,V=xt(ss(b)),B=L(Ne*y),g=y+.471*B;p[nt.stars[b]].copy(mt(V,V.clone().add(Me(0,.011*B+h+r*.46*L(s*16.23),0)),$e(0,-.14*B),Me(g,g,g))),l&&p[nt.stars[b]].premultiply(l)}return w}function Ga(t,e,o){let n=wa();n.rig={bones:[]};for(let T of Ma)n.rig.bones[T]=To();let a=[0,0,0,0],i=new Float64Array(4),d=Array.from({length:4},()=>Me()),h=new Lt,f=new Lt,c=new Lt,x=new Lt,p=0,r=0,s=0,l=null,k=-10,z=-10,u=-1,m,v,w,O,W,b=-10,y=0,V=0,B=0,g=0;function C(){m=So(t),n.reset(m),p=r=s=0,l=null,k=-10,z=-10,a.fill(0),u=-1,w={...t.s.deck,a:m.angle},O=0,W=[0,0],b=-10,y=0,V=B=g=0,h.reset(0),f.reset(0),c.reset(0),x.reset(0),v=null}function H(T,F){let U=So(t),{clock:G,s:ae}=t,ce=Qe(U.angle-w.a),D=ae.deck.x-w.x,se=ae.deck.z-w.z,Y=D*L(U.angle-ce*.5)+se*$(U.angle-ce*.5),re=He(D,se)>.245||we(ce)>.5;if(re)u=-1;else for(let Zt=0;Zt<4;Zt++)a[Zt]+=(Y-ce*rr[Zt][0])/.12;if(T>0&&!t.reduced){let Zt=ie(ae.turn-s,-T*15.8,T*15.8);s=ae.turn,r=(r+.277*Zt-386*p*T)*gr(T,10.51),p=ie(p+r*T,-.023,.021)}else t.reduced&&(r=p=0);w={...ae.deck,a:U.angle};let fe=T>0&&we(ce)+He(U.x-m.x,U.z-m.z)>1e-4?ba(t,U,F,So):null;if(n.update(U,T,G,fe),T>0&&!re&&ae.phase==="mowing"&&t.end<0&&G>.092){for(let Zt of n.legs)if(Zt.landed===G){let{x:Ft,z:Ao,h:Po}=Zt.anchor,wn=.486+.514*K(.06,1.362,n.velocity.x),qn=.926+.048*Zt.s+.061*L(G*11.061);t.note?.(Po>.022?"brick":"felt",Ft,Ao,wn*(t.first?.636:1),qn)}}m=U;let le=ae.phase==="mowing",Q=n.velocity.x;le&&Q>.081?(B||(V=G),B=1):Q<.03&&(B=0),le||(y=G),g=xe(g,le?1:0,1-gr(T,12));let E=-.082+.092*L(G*1.21)+n.turn*.419,R=0,oe=3.664,_=0,ee;for(let Zt of ae.daisies){if(Zt.picked)continue;let Ft=Zn(Zt);if(Ft?.sink>.4)continue;let Ao=Zt.x+(Ft?.x||0)-m.x,Po=Zt.z+(Ft?.z||0)-m.z,wn=Qe(ut(Ao,Po)-m.angle),qn=He(Ao,Po);we(wn)>2.202||qn>oe||(oe=qn,ee=Zt,_=wn)}if(z=pe(z,G+.581*K(.296,.726,we(ae.turn))),ee&&le){G>=z&&oe<2.902&&we(_)<1.823&&ae.time>.474&&(ee!==l||G-k>4.213&&B)&&(l=ee,k=G);let Zt=ee===l?Je(.011,.174,.49,1.021,G-k):0;R=K(3.842,2.323,oe)*K(2.202,1.423,we(_))*(.089+.911*Zt),E=xe(E,ie(_,-1.261,1.261),R*.865)}let me=ee===l?Je(0,.136,.275,.597,G-k):0,qe=ee===l?Je(.163,.433,.675,1.176,G-k):0;h.to(ie(E,-1.325,1.245),13,T);let Ce=(le?Le(G-t.lastMove,n.still):0)%14.67,Oe=le&&!t.first&&!t.reduced&&t.end<0?Je(7.52,8.073,8.79,9.35,Ce):0;f.to(Oe,Oe?26:28,T),c.to(!t.first&&!t.reduced?Je(7.22,7.704,9.26,9.881,Ce):0,Ce?24:20,T),x.to(t.first?0:Je(3.93,4.48,5.626,6.268,Ce),Ce?23:16,T);let be=Ae(G*12+1e-6),j=be/12,N=n.phase,q=t.reduced?.45:1,M=m.welcome,he=ae.time,ue=G-t.lastPick;((t.enteringFirst?G>3.604&&G<3.697||G>4.89&&G<4.98:t.arrival>=0?G>1.899&&G<2.004:G%5.917>3.19&&G%5.917<3.31)||G%8.82>6.813&&G%8.82<6.923||he>.114&&he<.234||ue>.117&&ue<.237||Ce>4.24&&Ce<4.36)&&G-b>.69&&(b=G-.5*T);let I=G-b<.12||f.x>.573;if(be===u){v.blink=I||v.wipe>.641,J(T);return}let ne=ie(pe(n.height,Q*.543)),A=G-V,te=Je(-.044,.098,.174,.493,A)*B,ve=G-n.lastStop,ye=ve<.62?L(14.36*ve)*gr(ve,5.41):0,de=n.swing*$(Ne*N)*ne*n.direction,ke=ie(n.forward.x/1.4,-.68,1.26),Ke=n.lean.x,Ve=L(j*2.437+.225)+.3*L(j*4.95),X=(.038*(.5-.5*$(Ee*(N-.103)))-.036)*ne+.00448*Ve-.023*te-.021*ye,ze=Je(.024,.516,1.021,1.608,ue),Pe=x.x,je=pe(ze,Pe),Xe=t.enteringFirst?K(3.408,4.348,j):t.arrival>=0?K(1.794,2.93,t.arrival):1,De=t.enteringFirst?Je(1.72,2.384,3.628,4.104,j):t.arrival>=0?Je(.296,.947,1.738,2.281,j):0,Be=t.enteringFirst?Je(3.617,4.208,4.904,5.521,j):Xe*(1-K(.043,.663,he)),Ye=t.enteringFirst?an(t.lens.camera.aspect):K(1.156,1.696,t.lens?.camera?.aspect??1.778),Re=pe(Be,je),rt=c.x*Je(8.852,9.24,9.48,9.836,Ce),ct=t.curtain,We=ct&&!t.first?j-ct.start:-1,Se=t.skip?Je(.097,.48,.661,1.088,We):0,Ie=ct?Je(.045,.298,.571,.871,We-ct.drop):0,Ze=ct?Je(-.156,.139,.757,1.069,We-ct.drop):0,Ge=t.enteringFirst?.253*M+.727*Je(3.957,4.37,5.054,5.745,j):pe(.388*rt,(.443-.011*Ye)*M,je,qe*.524,.792*De,Ze*.92),Fe=Ce>7.41&&Ce<10?K(8.161,8.756,Ce):f.x>.027&&v?.swipe||0,_e=ie(f.x),et=_e<.047||t.first?0:_e,at=n.pelvis(m,.083*de+.157*M-.178*je-.186*c.x,v?.hips),it=.042*de+.071*Ke+n.angle.x*.161,pt=ie(it*(1-.56*je)-(.422-.348*Ye)*M*(.629+.371*Xe)-.612*je-.614*c.x,-.698,.401);pt=ie(pt,at-.844,at+.819),u>=0&&(pt=ie(pt,v.twist-.223,v.twist+.231));let ht=xe(.042+.103*ke+.057*te+.096*ye+.022*ne*L(Ee*N)-.018*et,.038+.062*De,M),lt=q*((.104+.064*Ye)*M-.123*Ke+.021*Ve+.121*je+.188*et+.093*De+.067*qe*Va(_)),vt=q*(.068+(.144-.134*Ye)*R+.031*Ve-.03*Ye*ne+.024*ne*$(Ee*N)+.042*te-.022*Ke);vt=xe(vt,-.024-(.048-.023*Ye)*M+.026*L(j*1.81)+.1*Je(.326,.451,.57,.801,ue),Re)+.426*et+.332*De,t.enteringFirst&&(vt+=.064*Be+.183*Je(4.333,4.581,4.596,4.804,j)-.035*Je(4.626,4.887,4.914,5.086,j)),vt+=.115*Se-.176*Ie;let zt=t.enteringFirst?-1.127+.141*Ye:-1.855+.4357*K(.69,1.567,t.lens?.camera?.aspect??1.778)-.019*Ye,yt=xe(Xe<1?-.217+.14*De:h.x*(1-.253*Ye),zt+.037*L(j*2.68),Be);if(yt=xe(yt,-2.035-.052*L(j*4.28),je),yt=xe(yt,-1.76+.176*Fe,c.x),yt=xe(yt,-.273,.607*Se),yt+=.113*Ie,u>=0){yt=ie(yt,v.look-.414,v.look+.407);let Zt=Qe(m.angle+yt-O);yt+=ie(Zt,-.528,.528)-Zt}yt=ie(yt,pt-1.459,pt+1.439);let ro=m.angle+yt,Lo=u<0?0:Qe(O-ro),Bt=[q*ie(Lo,-.653,.653),...v?.lag??[0,0,0,0,0]].slice(0,6),ao=q*ie(.338*(ke-(v?.speed??ke))-.031*ne*L(Ee*(N-.22))-.086*ye,-.175,.164);O=ro;let fo=q*(-.031*ne*L(Ee*(N-.24))+.036*te+.01*Ve),[ho,go,Bo,Io,on,nn]=Bt,po=.346*ho+.314*go+.026*Bo-.118*Io-.044*on,$s=.45*ho+.105*go-.068*Bo-.027*Io,er=.22*ho+.382*go+.184*Bo-.056*Io-.106*on-.059*nn,Dn=v?.spring??ao,Hn=v?.fluff??fo,No=q*ke*(1-.77*je)*.956,xs=[[ie(po,-.417,.417),ao+.118184*No,fo,No],[ie($s,-.327,.327),.844*ao+.051271*No,.77*fo,No],[ie(er,po-.139,po+.139),.787*ao+.619*Dn+.157289*No,fo+.73*Hn,No]],Un=W;W=n.legs.map(Zt=>{let Ft=n.foot(Zt,m);return Ft.x*L(Ft.yaw)+Ft.z*$(Ft.yaw)});let bn=Ye*(1-pe(je,c.x,et)),Yn=K(.285,.837,ke)*(1-.832*K(.169,.919,we(Ke)))*(1-.73*K(.26,.996,we(at))),gs=u<0?Yn:ie(Yn,v.stride-.467,v.stride+.316),Bn=q*(Ye+(1-Ye)*.466)*(1-pe(je,c.x,et))*ne*(1-M)*(.513+.487*K(.078,.53,-yt)),bs=v?xe(Bn,v.attention,.19):Bn;v={k:be,openingBrace:t.enteringFirst?1-K(5.86,6.576,j):1,delay:pe(0,G-j),effort:bn,stride:gs,attention:bs,braced:t.first?0:.027*M*bn,move:ne,bob:X,turn:Ke,twist:pt,hips:at,bend:ht,tip:lt,nod:vt,look:yt,hello:M,speed:ke,dir:n.direction,blink:I,grin:Ge,lift:je+.537*me-.47*te+.161*M-.49*et+.121*rt+.55*De+.58*Ie,query:Pe+.364*Se+.317*me*Va(_)+.081*M+.524*ze-.59*et-.324*De,trail:po,spring:ao,fluff:fo,lag:Bt,follow:xs,wipe:et,swipe:Fe,dip:ie(-X/.051),hem:Un},u=be,J(T)}function J(T){for(let F of n.legs)h1(n,F,m,v,T);Na(n.rig,m,n,v,!!t.first,T),t.trainers=t.end<0?n.legs:null,t.end<0&&(t.stance=m)}function S(){let{s:T,first:F,clock:U}=t;m||C(),u<0&&H(0,null),ar(e,o,"drive");let G=Gs(T.deck.x,T.deck.z,L(m.angle),$(m.angle),i);t.axles=G?i:null;let ae=t.enteringFirst?Math.floor(t.arrival*12+1e-5)/12:-1,ce=ae<0?0:-.005*Je(.373,.523,.607,.721,ae)+.0137*Je(.582,.745,.756,.914,ae)+.0083*Je(.893,.999,1.008,1.249,ae)+.0036*Je(1.203,1.325,1.341,1.54,ae),D=Pa(o,a,T.progress(),U,T.picked,U-t.lastPick,g,(t.bump||0)+ce,t.reduced?null:v,p,G?i:null);v.board=t.enteringFirst?K(5.769,6.692,t.arrival):null,y1(e,o,m,n,F&&v.wipe?{...v,wipe:0}:v,D,F,t.lens?.camera?.aspect),e.uniforms.uOnlyArms.value=F?1:0,e.root.position.set(m.x,n.ground,m.z),o.root.position.set(m.x,0,m.z);for(let se of[e,o])se.root.rotation.y=m.angle,se.sync();P(),t.stance=m}function P(){let T=0;for(let F of ja){let U=e.bones[wo(F).shoe];for(let G of[-.045,.138])d[T++].set(F*.141,.001,G).applyMatrix4(U).applyMatrix4(e.root.matrixWorld)}t.soles=d}return C(),{step:H,show:S,reset:C,feet:n,spin:a,travel:i,contacts:P,get p(){return m},get pose(){return v},get driving(){return g}}}import*as Fs from"../vendor/three.module.min.js";import*as Ot from"../vendor/three.module.min.js";var cs=()=>new Ot.Vector3,Xa=`
  attribute vec3 tangentU;
  attribute vec4 roll;
  #ifndef CAST
  varying vec3 vWorld,vN;
  varying vec2 vUv;
  #endif
  uniform float uRadius,uTurns;
  uniform vec2 uLimits;
  void main(){
    float a=roll.w*uTurns+roll.z;
    float ca=cos(a),sa=sin(a);
    vec3 U=normal,V=cross(tangentU,U);
    vec3 x=U*ca+V*sa;
    vec3 y=V*ca-U*sa;
    vec3 radial=x*roll.x+y*roll.y;
    float soft=1.+.046*sin(78.76*roll.w+.348*roll.z)+.034*cos(173.1*roll.w);
    float cap=smoothstep(-.176,1.,min(roll.w-uLimits.x,uLimits.y-roll.w)/max(.0001,uRadius*.718));
    vec3 q=position+soft*uRadius*(.398+.602*cap)*(radial*.617+x*.423);
    #ifndef CAST
      vWorld=q;
      vN=normalize(radial-tangentU*(roll.y*.407*uTurns*uRadius));
      vUv=vec2(roll.w,roll.x);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
  }
`,x1=`
  varying vec3 vWorld,vN;
  varying vec2 vUv;
  uniform vec3 uDye;
  uniform float uGold;
  ${jt}
  void main(){
    vec3 V=normalize(cameraPosition-vWorld),N=normalize(vN);
    float curl=texture(uNap,vUv.xy*vec2(1.119,.162)).r-.37;
    float crevice=smoothstep(-.77,.41,vUv.y);
    float gradeA=nap(vWorld*2.22,N);
    float knot=texture(uCloth,vUv*vec2(3.95,.285)).r-.51;
    float glint=max(0.,curl-.008)*.294+max(0.,gradeA)*.507;
    vec3 fibre=uDye*(1.+1.094*curl+.438*knot+.289*gradeA)*(.577+.468*crevice)
                +vec3(1.,.884,.718)*glint;
    float occ=mix(.73,1.,smoothstep(.008,.054,vWorld.y));
    vec3 yarn=lit(vWorld,N,N,V,fibre,occ,.979,contact(vWorld,N));
    gl_FragColor=vec4(grade(mix(yarn,fibre*1.36,uGold)),1.);
  }
`;function g1(t,e,o,n){let a=new Ot.BufferGeometry;for(let s of["position","normal","tangentU","roll"])a.setAttribute(s,t.getAttribute(s));let i=new Ot.BufferAttribute(new Float32Array((o+1)*e*4),4),d=ft(57389),h=[],f=5,c=Math.floor(e/f),x=[];for(let s=0;s<=o;s++)for(let l=0;l<f;l++)for(let k=0;k<c;k++){let z=l*c+k,u=s*e+z,m=(s+f-l)%f;(!s||m===0)&&(x[z]={side:d()>.5?Ne:0,start:d(-2.17,2.17),rate:d(-1.139,.41),twist:d(-.711,.988),rise:d(.249,.817)*(d()<.113?1.98:1),dye:d(.72,1.43)});let{side:v,start:w,rate:O,twist:W,rise:b,dye:y}=x[z],V=m/(f-1),B=L(Ne*V),g=.428+b*B,C=w+m*O+W*B;i.setXYZW(u,g*$(C),g*L(C),v,(.557+.414*B)*y),s&&m>0&&h.push(u-e,u)}a.setIndex(h),a.setAttribute("hair",i);let p=new Ot.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec3 tangentU;
    attribute vec4 roll,hair;
    uniform float uRadius,uTurns;
    uniform vec3 uDye,uSun;
    uniform float uDusk;
    varying vec4 ink;
    void main(){
      float a=roll.w*uTurns+hair.z;
      vec3 up=normal,side=cross(tangentU,up);
      vec3 axis=cos(a)*up+sin(a)*side;
      vec3 turn=cross(tangentU,axis);
      vec3 edge=axis*hair.x+turn*hair.y;
      vec3 p=position+uRadius*(.423*axis+edge);
      float k=.5+.5*dot(normalize(edge),uSun);
      vec3 light=mix(vec3(1.,.893,.751),vec3(1.,.724,.424),uDusk);
      vec3 tint=mix(uDye,light,.295)*(.861+.398*k)*hair.w;
      ink=vec4(tint,clamp(hair.w*(.453+.115*k),0.,.51));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec4 ink;
    void main(){gl_FragColor=ink;}`}),r=new Ot.LineSegments(a,p);return r.frustumCulled=!1,r.renderOrder=6,{wisps:r,draw:s=>a.setDrawRange(0,s*c*(f-1)*2)}}function Xs(t,{radius:e=.006,turns:o=18,colour:n=[.38,.221,.112],glow:a=0,capacity:i=144,sides:d=6,cast:h=!1}={}){let f=new Ot.BufferGeometry,c=[],x=2*(d+1);function p(S,P){let T=new Ot.BufferAttribute(new Float32Array((i+1)*x*P),P).setUsage(Ot.DynamicDrawUsage);return f.setAttribute(S,T),T}let r=p("position",3),s=p("normal",3),l=p("tangentU",3),k=p("roll",4),z=[];for(let S=0;S<=i;S++){z.push(cs());for(let P=0;P<2;P++)for(let T=0;T<=d;T++){let F=S*x+P*(d+1)+T,U=Ee*T/d;k.setXYZW(F,$(U),L(U),Ee*P*.5,0),S<i&&T<d&&c.push(F,F+1,F+x,F+1,F+1+x,F+x)}}let u=[];for(let S=0;S<=1;S++)for(let P=0;P<2;P++){let T=P*(d+1);for(let F=1;F<d-1;F++)S?u.push(T,T+F,T+F+1):u.push(T,T+F+1,T+F)}let m=u.length/2;f.setIndex(u.concat(c)),f.index.setUsage(Ot.DynamicDrawUsage);let v=0,w={...t.uniforms,uLimits:{value:new Ot.Vector2},uDye:{value:new Ot.Vector3(...n)},uGold:{value:a},uTurns:{value:Ee*o},uRadius:{value:e}},O=new Ot.Mesh(f,new Ot.ShaderMaterial({vertexShader:Xa,fragmentShader:x1,uniforms:w}));O.frustumCulled=!1,t.scene.add(O);let W=h?g1(f,x,i,w):null;W&&t.scene.add(W.wisps);let b=h?new Ot.Mesh(f,new Ot.ShaderMaterial({defines:{CAST:1},vertexShader:Xa,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",uniforms:w})):null;b&&(t.casters.add(b),b.frustumCulled=!1);let y=cs(),V=cs(),B=cs().set(0,1,0),g=cs().set(1,0,0),C=new Float32Array(i+1);function H(S){O.visible=S,b&&(b.visible=W.wisps.visible=S)}function J(S,P,T=e,F=0,U=null){if(H(S>1&&T>19e-6),!O.visible)return;S=Le(S,i),w.uRadius.value=T;let G=F;for(let ce=0;ce<=S;ce++)P(z[ce],ce/S,ce),ce&&(G+=z[ce].distanceTo(z[ce-1])),C[ce]=G;let ae=U?.ring||0;for(let ce=0;ce<=S;ce++){let D=ce<=ae?ae-ce:ce,se=z[D];y.subVectors(z[Le(D+1,S)],z[pe(0,D-1)]).normalize(),U&&D===ae&&y.copy(U.direction),ce?ae&&D===ae+1&&V.copy(U.up):V.copy(U?U.up:we(y.y)<.955?B:g),V.addScaledVector(y,-y.dot(V)).normalize(),V.lengthSq()<.6&&V.crossVectors(y,we(y.y)<.955?B:g).normalize();for(let Y=0;Y<x;Y++){let re=D*x+Y;r.setXYZ(re,se.x,se.y,se.z),l.setXYZ(re,y.x,y.y,y.z),s.setXYZ(re,V.x,V.y,V.z),k.setW(re,C[D])}}for(let ce of[r,s,l,k])ce.clearUpdateRanges(),ce.addUpdateRange(0,(S+1)*ce.itemSize*x),ce.needsUpdate=!0;if(w.uLimits.value.set(F,G),v!==S){v=S;for(let ce=m;ce<u.length;ce++)f.index.array[ce]=u[ce]+S*x;f.index.clearUpdateRanges(),f.index.addUpdateRange(m,m),f.index.needsUpdate=!0}return f.setDrawRange(0,u.length+S*d*12),W?.draw(S),G}return H(!1),{lay:J,points:z,visible:H,mesh:O,uni:w,get count(){return v}}}function Fa(t,e,o){let n=Xs(e,{glow:.437,radius:.006,turns:17,colour:[.996,.777,.295],capacity:152}),a=new Fs.Vector3,i=a.clone(),d=a.clone(),h=a.clone(),f=new Fs.CubicBezierCurve3(a,i,d,h),c=a.clone(),x=Array.from({length:11},()=>a.clone());function p(){let{s:r,clock:s,lastPick:l}=t,k=s-l;if(t.end>=0||t.reduced||!r.picked||k>.754||k<0){n.visible(!1);return}let z=Le(2,r.picked-1),u=o.root.matrixWorld,m=r.daisies.find(g=>g.picked&&Math.abs(g.age-k)<.082);if(!m){n.visible(!1);return}a.set(m.x,zn+.037,m.z);let v=Zn(m);v&&a.add(v),i.copy(a),i.y+=.562,d.set(-.576,.85,1.136).applyMatrix4(u),h.fromArray(ss(z)).applyMatrix4(u);let w=K(.042,.528,k),O=K(.219,.688,k),W=K(.476,.739,k),b=0;for(let g of x)g.fromArray(ea(z,b++)).applyMatrix4(u);function y(g,C){let H=ie(C)*10,J=Le(9,Math.floor(H));return g.copy(x[J]).lerp(x[J+1],H-J)}let V=pe(.006,w-O+W*.296),B=.00684*K(.01,.093,k)*(1-K(.674,.748,k));n.lay(140,(g,C)=>{let H=O+C*V;if(H>1)return y(g,(H-1)/.296);f.getPoint(H,g);let J=L(Ne*H);g.x+=.126*J*L(H*Ee+k*5),g.z+=.161*J*$(H*Ee+k*5),g.addScaledVector(c.subVectors(x[0],h),H*H)},B,k*.4)}return{show:p,gold:n}}import*as Fo from"../vendor/three.module.min.js";function Ra(t){let e=new Float32Array(24),o=new Float32Array([1,1,0,1]);t.glassRect={value:e},t.glassArea={value:o};let n=document.documentElement,a=document.body,i=w=>document.querySelector(w),d=i("#hud"),h=i("#stick"),f=i("#top");if(!d||!f||!h||!window.ResizeObserver)return;let c=matchMedia("(prefers-reduced-transparency:reduce), (forced-colors:active), (prefers-contrast:more)"),x=!1,p=!1,r,s=new WeakSet,l=()=>[i('#top [data-play="mode"]'),h,i("#mow-all"),i("#person"),i("#pause"),i("#start-over")];function k(){x=!1;let w=innerWidth,O=innerHeight,W=w>0&&O>0&&n.dataset.lens==="dew"&&!c.matches&&!f.inert&&!d.inert&&a.dataset.skin==="shelf"&&!a.classList.contains("curtain-call")&&!a.classList.contains("opening")&&!!i(".edition[data-cap]")&&CSS.supports("selector(&)")&&getComputedStyle(h).getPropertyValue("--g-filter")!=="",b=0,y=O;if(e.fill(0),W){let V=0;for(let B of l()){if(!B||(s.has(B)||(u.observe(B),s.add(B)),B===h&&p))continue;let g=B.getBoundingClientRect();g.width<5||g.height<5||getComputedStyle(B).visibility==="hidden"||(e[V++]=g.x+g.width/2,e[V++]=g.y+g.height/2,e[V++]=g.width/2,e[V++]=g.height/2,g.y<O/2?b=Math.max(b,g.bottom):y=Math.min(y,g.top))}}o[0]=w,o[1]=O,o[2]=b?b+14:0,o[3]=y<O?y-12:O,n.toggleAttribute("data-optics",W),h.toggleAttribute("data-moving-glass",p)}function z(){x||(x=!0,requestAnimationFrame(k))}let u=new ResizeObserver(z);u.observe(d),u.observe(f);let m=new MutationObserver(z);for(let w of[a,n,d,f,i("#meter")])w&&m.observe(w,{attributeFilter:["class","inert","data-lens","data-skin","hidden"]});new MutationObserver(()=>{h.classList.contains("roving")?(clearTimeout(r),p=!0,z()):p&&(clearTimeout(r),r=setTimeout(()=>{p=!1,z()},210))}).observe(h,{attributeFilter:["class"]}),addEventListener("resize",z,{passive:!0}),document.fonts.ready.then(z),document.fonts.addEventListener("loadingdone",z);for(let w of document.querySelectorAll("link[rel=stylesheet]"))w.sheet||w.addEventListener("load",z,{once:!0});c.addEventListener("change",z),z()}function Ja(t,e){let o={plate:e.plate};Ra(o);let n=[],a=[];for(let f=0;f<6;f++){n.push(-1,1,0,1,1,0,1,-1,0,-1,1,0,1,-1,0,-1,-1,0);for(let c=0;c<6;c++)a.push(f)}let i=new Fo.BufferGeometry;i.setAttribute("position",new Fo.Float32BufferAttribute(n,3)),i.setAttribute("cap",new Fo.Float32BufferAttribute(a,1));let d=new Fo.ShaderMaterial({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
    uniform vec4 glassRect[6];
    uniform vec4 glassArea;
    attribute float cap;
    varying vec4 shape;
    varying vec2 p;
    void main(){
      shape=glassRect[int(cap)];
      p=position.xy*(shape.zw+vec2(12.,14.));
      vec2 st=(shape.xy+p)/glassArea.xy;
      gl_Position=shape.w>.01?vec4(st*vec2(2.,-2.)+vec2(-1.,1.),0.,1.):vec4(-2.,-2.,0.,1.);
    }
    `,fragmentShader:`
    uniform vec4 glassArea;
    uniform sampler2D plate;
    varying vec4 shape;
    varying vec2 p;
    vec3 diffuse(vec2 uv,vec2 r){
      // Nine bilinear samples on a rotated grid. No frame copy or CPU
      // readback and no dependency on the resolution of the stage.
      vec2 a=vec2(.943,.331)*r;
      vec2 b=vec2(-.331,.943)*r;
      vec3 col=texture(plate,uv).rgb*.16;
      col+=.14*(texture(plate,uv+a).rgb+texture(plate,uv-a).rgb+
                 texture(plate,uv+b).rgb+texture(plate,uv-b).rgb);
      col+=.07*(texture(plate,uv+a+b).rgb+texture(plate,uv-a-b).rgb+
                 texture(plate,uv+a-b).rgb+texture(plate,uv-a+b).rgb);
      return col;
    }
    void main(){
      vec2 q=p;
      float flatPart=max(0.,shape.z-shape.w);
      q.x-=clamp(p.x,-flatPart,flatPart);
      float d=length(q);
      vec2 n=q/max(d,.001);
      float inside=shape.w-d;
      if(inside<=0.){
        float below=.5+.5*n.y;
        float shade=(.115+.157*below)*(1.-smoothstep(0.,4.7+8.3*below,-inside));
        gl_FragColor=vec4(0.,0.,0.,shade);
        return;
      }
      float edge=min(10.5,.39*shape.w);
      float t=clamp(1.-inside/edge,0.,1.);
      float power=t*t;
      float travel=(.93*power+.37*power*power)*edge+.026*d;
      vec2 st=(shape.xy+p-n*travel)/glassArea.xy;
      vec3 source=diffuse(vec2(st.x,1.-st.y),vec2(1.84-1.17*power)/glassArea.xy);
      float facing=dot(n,vec2(.516,.857));
      float spec=.13*power+.085*power*facing+
        .16*pow(max(0.,facing),4.)*power+
        .115*pow(max(0.,-facing),6.)*power*power;
      float lum=dot(source,vec3(.245,.652,.103));
      vec3 body=mix(vec3(lum),source,1.19)*(1.28/(1.+1.60*lum));
      gl_FragColor=vec4(body+spec*vec3(1.,.981,.93),1.);
    }
    `}),h=new Fo.Mesh(i,d);return h.frustumCulled=!1,h.renderOrder=9,t.add(h),h}import*as Kt from"../vendor/three.module.min.js";function Da(t,e=!1,o=!1){let n=new Kt.DepthTexture(8,8,Kt.UnsignedIntType);n.minFilter=n.magFilter=Kt.NearestFilter;let a=new Kt.WebGLRenderTarget(8,8,{depthTexture:n,samples:o?4:0});function i(O){let W=O==="high"?e?2:4:0;W!==a.samples&&(a.setSize(8,8),a.samples=W)}let d=new Kt.WebGLRenderTarget(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt.LinearMipMapLinearFilter}),h=new Kt.OrthographicCamera(-1,1,1,-1,.001,2),f=new Kt.Scene,c={tiltLens:{value:new Kt.Vector2},gold:{value:d.texture},intensity:{value:0},openingLight:{value:0},plate:{value:a.texture},zPlate:{value:n},stepUV:{value:new Kt.Vector2},lens:{value:new Kt.Vector4},look:{value:new Kt.Vector4}},x=`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,p=new Kt.ShaderMaterial({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:x,fragmentShader:`
    varying vec2 st;
    uniform sampler2D plate,zPlate;
    uniform vec4 lens;
    uniform vec2 stepUV;
    vec4 fringe(vec2 uv){
      vec4 raw=texture(plate,uv);
      vec3 col=raw.rgb;
      float e=dot(col,vec3(.428,.435,.137));
      float k=smoothstep(.591,1.04,e);
      // The close yarn also uses alpha for multisample coverage.
      // Only distant gaps represent excess light through the trees.
      float z=texture(zPlate,uv).r;
      float d=lens.x*lens.y/(lens.y+(lens.x-lens.y)*z);
      return vec4(col*k,(1.-raw.a)*smoothstep(11.,15.,d));
    }
    void main(){
      vec2 d=stepUV*1.1;
      vec4 hot=fringe(st+d)+fringe(st-d)+fringe(st+vec2(d.x,-d.y))+fringe(st+vec2(-d.x,d.y));
      gl_FragColor=.25*hot;
    }`}),r=O=>new Kt.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:c,vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D plate,zPlate,gold;
      uniform float intensity,openingLight;
      uniform vec2 tiltLens;
      varying vec2 st;
      uniform vec2 stepUV;
      uniform vec4 lens,look;
      ${Ln}
      float distanceAt(vec2 uv){
        float z=texture(zPlate,uv).r;
        return lens.x*lens.y/(lens.y+(lens.x-lens.y)*z);
      }
      void main(){
        vec3 col=texture(plate,st).rgb;
        // The tabletop lens can bring an inclined row of fibres into focus.
        float focus=lens.z${o?"/(1.+dot(tiltLens,st-.5))":""};
        float depth=distanceAt(st);
        float blur=clamp(abs(1.-focus/max(.08,depth))*lens.w-look.y,0.,look.x);
        // Pull focus through the butterfly's passing wing.
        if(lens.x<.025&&depth<.409)
          blur*=1.-.831*(1.-smoothstep(.003,.023,lens.x))*(1.-smoothstep(.166,.403,depth));
        // The first falloff keeps the arm and the near yarn together.
        // Let the next layer drift a little beyond the house.
        blur+=min(1.,look.x)*.916*smoothstep(9.443,15.679,depth)*(1.-smoothstep(22.,36.,depth));
        ${o?"":`
        // The lens curves away from the cut plane near the front corners.
        if(tiltLens.x>0.){
          float edge=smoothstep(0.1940,.506,abs(st.x-.5));
          float near=1.-smoothstep(0.1260,1.,st.y);
          float corner=near*edge*(1.-smoothstep(.973,1.25,depth/focus));
          blur=max(blur,corner*tiltLens.x);
        }
        `}
        float grain=hash21(gl_FragCoord.xy);
        if(blur>.29){
          vec2 delta=stepUV*blur;
          float rotation=grain*6.283185;
          vec2 d=vec2(cos(rotation),sin(rotation));
          mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
          float sum=1.;
          for(int i=0;i<${O};i++){
            d=turn*d;
            vec2 a=st+delta*d*sqrt((float(i)+.5)*${(1/O).toFixed(7)});
            float z=distanceAt(a);
            float w=.045+.955*smoothstep(-.08,.0,(z-depth)/max(depth,.1));
            vec3 c=texture(plate,a).rgb;
            w*=1.+2.3*smoothstep(.53,.98,dot(c,vec3(.25,.654,.096)));
            col+=c*w;sum+=w;
          }
          col/=sum;
        }
        if(tiltLens.y>.5&&blur<1.1270){
          // Resolve the thin strips in the plane of focus.
          float fall=smoothstep(3.1070,4.6710,depth);
          vec2 d=stepUV*(mix(0.5780,0.7470,fall));
          vec3 a=texture(plate,st+d).rgb;
          vec3 b=texture(plate,st-d).rgb;
          vec3 c=texture(plate,st+vec2(-d.x,d.y)).rgb;
          vec3 k=texture(plate,st+vec2(d.x,-d.y)).rgb;
          vec3 mean=(a+b+c+k)*.25;
          vec3 delta=abs(a-b)+abs(c-k);
          float edge=dot(delta,vec3(.251,.609,.14));
          float cover=0.5590+0.2315*smoothstep(.023,.378,edge);
          vec3 change=abs(mean-col);
          float line=dot(change,vec3(.251,.609,.14));
          cover*=1.-.085*smoothstep(.044,.29,line);
          cover+=.620*smoothstep(0.,.077,line)*max(0.,.081-edge);
          // A single fibre across a dark field often has very little
          // contrast along its own axis. Preserve a little of that line.
          float tilt=abs(dot(abs(a-b)-abs(c-k),vec3(.251,.609,.14)));
          cover+=.281*smoothstep(.01,.209,edge-tilt);
          cover-=.136*smoothstep(.017,.19,tilt);
          col=mix(col,mean,min(0.9250,cover+0.1630*fall)*(1.-smoothstep(.343,1.1270,blur)));
        }
        vec2 q=st-.5;
        float vignette=dot(q,q);
        vec3 tone=col*(vec3(1.031,.998,.954)-.226*vignette);
        tone+=.033*vec3(1.,.773,.49)*smoothstep(1.,1.68,st.y+1.-st.x);
        tone=mix(tone,vec3(.049,.036,.012),.186*(1.-smoothstep(.05,.32,dot(col,vec3(.25,.6,.15)))));
        col=mix(col,tone,look.z);
        if(intensity>.001){
          vec4 close=textureLod(gold,st,1.22),mid=textureLod(gold,st,2.92),far=textureLod(gold,st,4.19);
          vec4 spill=.37*close+.46*mid+.41*far;
          vec3 glow=spill.rgb*vec3(.967,.793,.543);
          col+=intensity*glow*(1.-.621*col);
          // Scattered sky light in three scales. This only blooms around
          // a visible opening in the branches, never through a solid limb.
          float opening=.412*close.a+.507*mid.a+.441*far.a;
          float amount=1.-exp(-5.218*opening);
          col+=amount*vec3(.966,.603,.166)*(1.-.851*col);
          float warmth=dot(col,vec3(.41,.481,.109));
          col+=intensity*(vec3(.037,.008,-.033)*smoothstep(.24,.699,warmth)+vec3(.061,.027,.009)*(1.-smoothstep(.153,.331,warmth)));
        }
        if(intensity<0.){
          float L=dot(col,vec3(.368,.51,.122));
          col-=intensity*(vec3(.037,.008,-.033)*smoothstep(.24,.699,L)+vec3(.061,.027,.009)*(1.-smoothstep(.153,.331,L))+vec3(.969,.789,.516)*(1.-.621*col)*(.027+.861*col*smoothstep(.533,1.08,L)));
        }
        // Match the early close-ups when the movie gives way to live wool.
        // Bring up the midtones. Keep the pupil black and the glint white.
        if(openingLight>0.){
          float y=dot(col,vec3(.31,.561,.129));
          float mid=smoothstep(.09,.435,y);
          vec3 fill=vec3(.078,.093,.099)*mid*(1.-smoothstep(.532,.894,y));
          fill+=vec3(.010,.007,-.040)*smoothstep(0.,.21,y)*(1.-mid);
          col+=openingLight*fill;
        }
        gl_FragColor=vec4(col+(grain-.5)*look.w,1.);
      }
    `}),s=r(20),l=o||e?s:r(12),k=new Kt.Mesh(new Kt.PlaneGeometry(2,2),s);k.frustumCulled=!1,f.add(k);let z=Ja(f,c);function u(O,W,b,y=4,V=3,B=.2,g=.74,C=.021,H=0,J=0,S=0,P=0){let{width:T,height:F}=t.domElement;(a.width!==T||a.height!==F)&&a.setSize(T,F),c.stepUV.value.set(1/T,1/F),c.lens.value.set(W.near,W.far,b,y*F/900*(e?S:1)),o?c.tiltLens.value.set(J,J*.02407):c.tiltLens.value.set(e?0:J*F/900,a.samples?0:1),c.look.value.set(V*F/900,B,g,C),a.resolveDepthBuffer=H>=0,t.setRenderTarget(a),t.render(O,W),c.intensity.value=H,c.openingLight.value=P,H>.001&&(z.visible=!1,d.setSize(Math.max(1,T>>2),Math.max(1,F>>2)),k.material=p,t.setRenderTarget(d),t.render(f,h)),z.visible=m(),k.material=y>3.71||W.near<.025?s:l,t.setRenderTarget(null),t.render(f,h)}function m(){let O=z.material.uniforms.glassArea.value;return O[2]>0||O[3]<O[1]}function v(){k.material=p,t.setRenderTarget(d),t.compile(f,h),k.material=s,t.setRenderTarget(null),t.compile(f,h),s!==l&&(k.material=l,t.compile(f,h))}function w(){let O=new Kt.WebGLRenderTarget(2,2);try{c.lens.value.set(.05,52,3,1),k.material=p,t.setRenderTarget(d),t.render(f,h),t.setRenderTarget(O),k.material=s,t.render(f,h),s!==l&&(k.material=l,t.render(f,h))}finally{t.setRenderTarget(null),O.dispose()}}return{prime:w,draw:u,plate:a,units:c,halation:d,prepare:v,samples:i}}import*as io from"../vendor/three.module.min.js";function Ha(t,e){let o=[],n=[],a=[],i=[];for(let x of[!0,!1]){let p=x?.0175:.0117;for(let r=0;r<13;r++){let s=r*Ee/13,l=o.length/3;for(let k=0;k<=10;k++){let z=k/10,u=2*z-1,m=s+u*(x?.19:.162),v=(x?-.0063:.0072)-u*u*.01,w=.177+.002*L(s*3+z);for(let O=0;O<8;O++){let W=O*Ee/8,b=u*Math.acosh(1.24),y=p*Math.pow(.001+L(z*Ne),.28),V=w+y*$(W);o.push(V*$(m),v+y*L(W),V*L(m));let B=new io.Vector3($(W)*$(m)-b*L(m),L(W),$(W)*L(m)+b*$(m)).normalize();a.push(B.x,B.y,B.z),i.push(x?0:1);let g=l+k*8+O,C=g+(O===7?-7:1);k&&n.push(g,C,C-8,g,C-8,g-8)}}}}let d=new io.BufferGeometry;d.setIndex(n),d.setAttribute("position",new io.Float32BufferAttribute(o,3)),d.setAttribute("normal",new io.Float32BufferAttribute(a,3)),d.setAttribute("dye",new io.Float32BufferAttribute(i,1));let h=new io.ShaderMaterial({uniforms:e.uniforms,side:io.DoubleSide,vertexShader:`
      attribute float dye;
      varying vec3 vP,vN;
      varying float paper;
      void main(){
        paper=dye;
        vP=(modelMatrix*vec4(position,1.)).xyz;
        vN=mat3(modelMatrix)*normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
      }`,fragmentShader:`
      varying vec3 vP,vN;
      varying float paper;
      ${jt}
      void main(){
        vec3 n=normalize(vN);
        float yarn=texture(uNap,vP.xz*3.).r-.41;
        vec3 dye=mix(vec3(.18,.193,.084),vec3(1.32,1.216,.957),paper);
        gl_FragColor=vec4(dye*(.779+.257*dot(n,uSun)+.243*yarn),1.);
      }`}),f=new io.Mesh(d,h);e.scene.add(f),f.visible=!1;function c(){let x=t.target;if(f.visible=!!x&&t.end<0,!f.visible)return;let{x:p,z:r}=x,s=t.s.isCut(p,r);"level"in x||(x.level=s?.047:.397);let l=s?.047:.397;x.level=xe(x.level,l,ie(t.dt*18));let k=t.reduced?0:1-K(.014,.31,t.clock-x.born);f.position.set(p,x.level+.043*k,r);let{camera:z}=t.lens,u=z.position.x-p,m=z.position.z-r,v=ie(He(u,m)*.051,0,s?.155:.337);f.rotation.set(v,Math.atan2(u,m),0,"YXZ"),f.scale.setScalar((1+.366*k)*(.55+.45*K(0,.338,x.dist||1)))}return c}import*as st from"../vendor/three.module.min.js";var Ua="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",Ya=[[5520,.273,.8741407,.0247],[5524,.24,.826463,.0228],[5604,.078,.4800843,.0245],[5686,.938,.7963143,.0244],[5766,.119,.8099682,.0247],[6424,.52,.8930512,.0247],[6508,.881,.9133733,.0246],[6587,.117,.4160513,.0247],[6588,.127,.8036953,.0247],[6591,.311,.6623964,.0241],[6673,.556,.8278662,.0247],[6676,.8249,.9689,.0242],[6754,.3009,.4973,.0247],[6759,.6914,.1367,.0242],[6760,.357,.4757,.0229],[6835,.4624,.4352,.0229],[6837,.117,.96203,.0243],[6838,.2144,.9118,.0247],[6915,.0572,.5565,.0247],[6916,.868,.820216,.0232],[6917,.124,.9247482,.0241],[6918,.426,.70916,.0244],[6920,.741,.30932,.0236],[6921,.2839,.7401,.0247],[6996,.041,.4101,.0247],[6997,.8537,.129,.0242],[6998,.5837,.7749,.0242],[6999,.521,.641694,.023],[7e3,.789,.595866,.0239],[7001,.346,.433734,.0215],[7002,.314,.26184,.024],[7003,.173,.779692,.0238],[7004,.217,.858076,.0244],[7005,.317,.718548,.0244],[7006,.722,.66357,.0234],[7008,.2168,.9688,.0247]];var Ba="7O3s6NTQxtnDzNfvu8na5czY3/C7w7/wube6w8jL093V397qtrq4ssXE1eXM0ODoy8/S4rm4ubTN0eX4zdHK4r/G5/bJz9nmsrS00czKwc3J1fLlwsnL6b29vc/b4uft1Nnn+MbM0dfT1eLx09Xa8Nfg4u7Bv7q3xczQ8dbU2+68urXBycnDxM7Q4PPQ0s7Lys7b8cfN0+u8w83vra6yytbY1ObGxcfrx8TM4s7Q1cy7sqSpyMvMyLm4ve3P1Of6u8DJ9sXHwMXW3O72vr7EucnG0++2srDlzNDJ1NPTzsTR3OjKydDf8Nbg5/bP2uf2xcnX98/TzbDEztPJztDR3MvIy/TKx8rqusDG5tbX2vLR1t3fzNXh89vf4OvY3eXxvMHL4c3VxafS0dbuxc7Q6MrL0OvY2t/31tnn8MTLzOrc4uTx4+Tv++Dk4bK7ub3vt7DD57KursW0us3ypKC66aakudazs8Xzr7C026unu+OqoKfBub3b5qq0w9+pscPzs6ym37u2rLuxs83grrCrq6ao0eyio7rrrKenu7u8v9W1utn1wr/E6ru9v/C5vtPwsK6xzrS2qrGtrrrXs7S1x7Gzudq1t8TQtqu01LOsp8y1r8Pop66916avr8urp6HOqqqou6Opo8isqKTCs7O9rrCu1O2sstfrsLbK8bW1vduys77qsLC937SyxfSzr7PatLnE1bS4v7Gtp67ctaymu6mopNa5tqy2trzR3Kyzuuy0vMPNvcrc7qqsstevpKTfsK2y57W0zPOxsLjVtLLS9aittMy0trzlur7L3cDK3PLJx8/jsay33rW/zuGjp7DiqqbD8bWqud2qrrG6tba42sLH1Ou9v8jtxsnI4s3R2O3S1+PrrbbQ97SpufOysq7UsbOyuqagrtuno6O9qKjSw6+vvdynpLjyr7TD86OntO2korfem6Ku46ipqN26sdPdp6mq0ainq7Sno7bjqKKpzqirvvCvsLnrsbW64ra1y+evrrjnn6Slo5mYo6+tp5uiqqSdrKyuv+G1uOL4rLLM8LGxxvOoq8Ttp6a99pqfsuyXl5yunJ+gxaSgnceop8PipJ7D26Giw+imo6PSpqC9+Kilw/K1s6zLtrvA1a20wumorbXQtLLM67Cys8aqpJuZqJm99qWbouCelpHVoaGewq2vruKutLLmtbe71rzAyNupoq/msqGiz6mhkaytpa2/r6615K+0vtuurb7ttLS4ybW4vrXAw8zVs7S88bG5xuOppqrbl5masaGWo72ooafUp6Wy6LOzu+G7xdLkusTS6r7Axt/Hw8PVy9HX76qvsNSop6jIq6m78LCpp8CmpKeypZy4tKCfoYywra3Nr6y/7rGrrdqloKrSrK22w6irzvO5t7Gorq3J3aOknpykp6W9q6i61bG0y+itrtDspqijq6qmoa6hobzGqaWfnqKiqOOanJyknJmj1qahxfCiqL7vqauutrO2xdC5uMTqraytpq6sy+eko7LalI2OjZydlp+emaDKp6aqq6aclZagob7voqGw5aWkmcSwrazNsrC56bW1sb61vcjYp6660KyosdyqqdTfnaDD8aGZkpqpnabqoZuStqmmn7myusDNtLzF4LvD2vK/yNPVsrDJ7K+gqeWspabWq6OUlrGzsZy0uM3msLW/6rG0vtq4w9Twt7u9zKenqc2pq7O8pazC65qVoNmnoZ/Mo6Wh3qmmqt2tq6Kptrm+wbfE1eyuuMPmvbu649XT2NSus7jEo6e42KChqMWkpKG2qqbG7Kerts2kpcTysKzT9Kapx+akn8PmqJ+t3aOjoKikpKbIqKeuv6yx1vOmpL/nqa/P9Kuuweausbnhpqip5p+fpcijnKHYpp216Kafqtevq8Dhnp617J6ivvKoqbndqairxauuwfKzsKe4sLG6za2qq8Smq7jZpaWqpaWesM+noqXJpJqs7aCc2PCroK/nqaOZsaOan96npZynsKCVtK6zy+qqrrbJt8DS2aakpq+jnZ7Cppuv8J+YtfGcnKbSp52hxZ+Tjq6wsKudsbLD76yvudi3usPYt7jL8bGnueymo6jGsqunrrCvssaysLjDub/HybS+z+yyv8/juL3Q9q2uxuuppajbpampoKSot9ijoq7UpqOky62lodK4trXWtrnD27G4wdittsflqK2+6svS3/HV1NzirrDH5qGepKygp8bnnqbD7aSkvuutqabGpp2kwauko8ygn67dn6Smn62suNKmp6arp6Sr26mprsyqqsnXqKityaSrweWpo63ntrbC4Kmrte2mqqnApaaosaapsc6qpaO5ranC7JyfqdCgoZ2uuLbK8Le4xdevsMbhqqi25qust/GzsbfZsLK60aeorM6qqs7jnp2XpZ+ZqqqrqcTtqqKkzaenoaedoKXQnKOkzLm0t+mtt8XmsbTA17W31fWooprDqaiYwZyanNGgmZSboJmQj6OencGpoaLQsLG14rC2ye6mqq/MrK+96qKqwduop6u6pqCp3a2rrMKys7jas7nW57C4x+TDytfcu8rZ6qqywOeknp/LqJ6o3KqfnrWrqMPpp63I9amortOrra3NqKm43q2vvOa4xt3vqq+/5qioteXDy9n22+Ts9Lm6tsWssdDso6SmvKSjwvCqqcHppaTE9qCdoLChmY+OoZ6YpaegnrypqLbWrbC+6LW00uylo6Wpsa/M8KuupqSkn7zopKCcmaOil56ur8HjqaO88a2rrd2oqKyoq6vO9KGmstqhoKnlpqO59a+yxNy0sKikoqGquqmirLCrqanXtrna96ytsMeooqG3pqa026SmvvCoorHpqKqz0JqdnK2ipr7epKaow6iqwt+0trTMr6+327W42vijqr/fp6TA8ayoqMCanZ6vl5igv6acnsipp6W2paTEvKiky+60sbzksa+z36OgsO+gnaDKqKKeobCxwd+pqKe2rrO54aqvu+Kvs7/0t7vBzbrC1++wtr3mo5in56ufm7+toZmqrqeiv7Cxtbm2tbnWp6isrKqqtdqus7vbsLHQ47Cxv+S5usDpx87Q59ja2+a/vMjBurjZ8rKvuNKlnKK7pqehsaSiorWlornepqGXm62mqcukoqi7pqu96q+0w+y4vtz2r6+646enq+evqrjWpZ+bvpqbqcyTjJPRp5yZsK+mxa2rqMrrqqPJ6aKisOWhoa7HnZufxKimsNijo6ivsrK2xqasxOmioLLYsqzP7Kexv9Wlo8Ttq6vL9KSjtNesq67MrauiqKWnoaakqrjQoqGotaSioLespbjmtK2t1Kilobyvr8Xwq6q3taakq861sL7kop+Yn5uZsMmTk6Pfq6mt9KqrytiqqsrPr6ynqrKqr+Oso6bgoKCo2qqmoKu3t8PPurrE5KyxwOWtqrbnu7jI87G1zdW8wMu1qqqy1Kajo82upp+mrKSj3amhpN6wsLztuMHM1bS3ye20t8Hosa6u3LOppuatqZWosrm9q73E1Ozd4urovsTd+rOwweqxs7foq6W88aukpaqppbzUqaGVs7Ksv+ahn8nznJ6256mzyOCys7jmqqqv0K2qor+io67YpKGamqWfl6CfoqnkmJWdvq6isemnqLa+r6rY+KysvuKrpqSnnpuao52ZlbSlnKTZsa6/3KeqyeSiot3mpqejoaOitueipaXDrKqz366ux+upqqm2qaqoy7K1utyyttnwrqq7zaeoy/Kemazto6Gs6aeeq+OimpeTp6Chx66otOipqbvksrC44LOwstKopq/hop+oyqOequaoq7vsoKCs07OsrdmzqbDosautw6ensNKpqa/MtrzS7rK3wNasq7LhtbS877WxvfGnorHlqq/H5KanqZOwqKvErqqlx6qlpNSmparkq6yxvba8wbS7yN3xs7rG2q+uvu6pnK/vp6Odo7O9y7TN0N7y5ejw+Le4s6mxqp+xrKmgtq+wv8Cpra+5rbLP46+steSkqbjunqGx0pigqd2ipqvJoaKhxqyvr9qppKm2oqOesaSduuulpLvkoJ2286yiyPWvpsXwpqWiwKiruOanpKjXq6ypzKShr7+dm6HOpp6esbK00+Ovs7O8q7PO9pudqs6hnJutnJWJnq2qpbWinKHbr6mpzaKqxuOoo6apt77Z7bS5x+a1tMfxpqutwaanqsGooarNnJGc0Z2dkaKjoZm0oKChrausteG2uMbqraaq3qujrbycnrLtoqWq1aWjqNWmo6farKijpqilseirq7jFsKqx6Kaqr82ssb7aube81LGzssC1tbnns6603aiiqc+xp5eZr6S37q6qp96lpK7gpaSnx6amvuuutsjWv8vb3LO0ueevsbnlp6GjvaagoL2tq6fHw8jM58LFyd2ruMvgmZ6r4pyelruvrdDlssDi5qqywOO0trjcp6278p2kq+Smpr/voZ2ctJ2horyqqp+Zpqau0KSiosGeocXooaau2qqqu6awr8juqKOu5KqhyOicnJ2mqaCbwaObpNWinpvTpaCg5KqpzvauqLDiraOc6qyque2amrXnnJi166Cbm8Gdn5+oqKTJ76eosLqlqcTwt7PY96u0xdOwsNPup6etra6rrc+vqrjqqKW77qGdmrGpoLXZpqO356KnuNu6v931srCwuaikpaKjm5Oym5uaxp+fnKOopajZpaS47aKfv+6tpMS0raajz66pqeCpp6zYtLzC3rvF2uyxsrG8srG02qyioMeyp6HKraer0qyprdKwq6jYrq6z1K6vve6rtMHhtLrK8LvB1Oq0tMHgsKmkq6ynpcadl6Ljo6eoxMC+xOHLzdTPqLC43aapsdGjpLPVsK7B3qqyvtewuMzzrK214q+tsruuqanDuLC8qp+fs+Cdoda/rKWYpbCwuuK0s9/2qaWqya+ysLK5wNjxrKy1taKgm6unqaWvm56bsKqgmZeZlrnxp5+huKadru+hnLDjopmdvKypsfOpqKamn6Ogr6OhrdGooqGeqKjI6aensOCmo6bZn52q37Cvtt6uqKXmoaSy0p+hn7iutLjgqqust7q4usGkpKe/oJmguaihvPCysanZt7/W7KqvuOOgm67nqKGhya+os+ihmp/apqKi2K2rsMylqrriqqesu7CuppWtqsbwsbG1073G2PC7vMzUs7PC56Oho7itpK3hrJ+k66acos2npabLtbWzvrvC0O+7vb/tsbjB4LK1wee2udLssrC/0rOtt/GpoJq9o5+awbK+yvKxrLrd1NjTybu90uqutdPqqa+79KuursumqazXn6aiuqqrqrqxs7bHpqity7OvyuqnqJ/elZjLyZ+ass6zssjos7C63a+ywfG9v8fYra6y2rO0xOenssLdp6m65a2vs7+sq8fgm5y09aObuO2vq6jFq6G76KSfobOutbrIpabA0qyssdWyss3YrLXV9KGkte+dnJbBo52es56Zpt6spJqhrq2kl6ikr+qfnZqorK/I7rK4ws6xssPzqafQ9K6pte2qprvxtrG06a6sq7Srr7O7nJ6516iglq2wpMzDpaCbrq2qvPOyt77apKm436OouuWtrLDMsbK137S6weWxtMDfqKuv5Kqov+ubkpm2qJyaw6ylnMKlo6S0pqq117e9wdLBx8zWtLrGy7S0veCxrqi8r6qw2K+qp6W2r8Pms6qjmK+tpsewr6+qycfT5N3l8/e6uNP1rrHJ9K6ywuagnqO1m56mxqqmq9+yrKW7tLS7vKmsyOCwrqi2s7DM9amjxfShobDuqqW356akn72xrsLmrKu24Kqmo9e3ueTusbi7062y2fOsrrDWoqe01ZSXvuOdm56praaktaeloa+tsL/gq7PH7qmrtc6zt8HNrbO656Kqw7Ceoqq5pqTE4qummp+wp8HsqaKeoa2ln76jnrzpnJiTtJ+cmrCrrNDIs67T07Gsu/O3u7vjpaSjuqigrtaxranXpai02J+coZKgoaCjqJW37rCnnsWxsKXKsLG44bC0u9KkpbLbq6es3bOztM6vt7/hsay47qSjqdSlpKnVo5eey62gi6GdoKOUoaOw26utt9y2wtXwtr3T862zvuioqaa4p6Kq5qeflqGspJ/FsLDG87OssOGusK/et7nD577ByNvP0NvptLLA6KOjp6+vp8HloZi46aWhm6Clo73qpaSt6qOpyfGgqL/qsq6tsp+hv+Oeoa7Wo56pyKainpahnZeerKihwaein62lpMDXtbCzvLW4wMSvtbrusKqs06CXrfCXo7TnmZygra+uq8Gtssfspqq646isstChpsrzpKa91a6mpKKnpLDpq6XK9KSfpMisqqK/rbG20KqsseOpsLbHp6emzZiZq+aalbXwmpvL5qijrM+rpaK+s7K22aamqsWkoJmfp6Kerqenptecnbnwn5SVraCWkr+lnpOPraioobS3vt6ztLnXtbjG7rKzuNKys8Tcrqujo6ejqs2foaPYm5WWp6OZlMOqobnrn6CsyJydrMysrsbus7nA3qqyxNy3ubm2ramjo6ein8qnoabhoJ6f3aSosdKxtLnCuLrE2MDDyNbJzs/j3+Hfzq6sq62sqqixnZeamqqiko6nn6rjpKClwKiin7Cgpa7Qoq6736qottKjn9HyoKS20Z+hnJGpqa/bpJ6w16yjqdGoqNvvsa3F8Z+kr+yrsL3xq7Cw3a+sq6mknKjbmJOd0KaepMO0tsTjusDO2q23zO2nrL3op6eu5qigsO2knKPWpZ6evaijoNmoo6fRo6Knw66uw+Kjp6ixqrC946ipy/Cim5i4oZydq5mUkZeemp+3oKGr37a0ttWxsLTUopyp2KWgnaidmaPenJiz6ZyXsOSgl5jNpZuTi6ijo7WrpqjCtrS/4rzF0OC3wdbyrrPQ66ikm52inZrHnZuYnqKbsuqupae4pKvB5KOrtdqqqqjWtLjD562xz+evr7zgrKmtwp+bsN+dlJ2xp5yq7qKao9KmqbHIs7zE5rfAx9a7v8fp19rc7tjd6fC7vL66s7Tm36ukop6hn6fYpqG99qyvzvaopKnJqKmknqqu1/KqraienJucsp+hocmhoKOyqaqvw6ipyeSmqKnMsbHB5qqsr7uTlpW+op+p5qmouOWjoaC8p6Wi2qqon62vrK3Dt7PE77rB0uKtstbsrLK4vqiqteWrrqm4oJ+rxKullo+qpZ6tq67H86+70PKkpbvopaWjrqyzutuvuuHup6ustqOdo9afmJSkn52Xkp+Yo9yrpKeyurTf7bCvy/GtrMbsm5ee05eRnamYkpS8q6SOiK2epeOooKPRrK2x67S2ze+/wMXbvMXV6qWotdiZlaDOqp6j26aktu2gnaXBtbbB7LS5y+mwt9DyrK+51rvByNq5vsveqKSs46Wes/Cfla7nnJWRsaSjy7qoobLhs7G2v7zI3fC6xODot7nQ8sLGyera2tXMub3e8ainwt2opJyjpaq98LGswN23vcm8q7PX7Zycnrehn5app6Wy46CiusWjn6rboaS976mq0/Opr8/zrqrC76iurrizstP0m5mZvp2UkbCuqauoqKO316OfptSwstvlsbbR6a6zuvGqrrLerLG11aqsvvGnnp/CoZ6ap52aqtKtppy4tK7C5q2vutamrrvvr7bK8KurtuWxtr+7s7LG3KmqveWgobXhnpil5qOamMKhnZi+o56h27SvwOyurtPnnpqdsqKanKucko2KnJeJhZ+UpuumoJq+qqSjvqaqsOCtt8fLwMnY6bm3vdekoarknpWWu7KjobOqn5rQraeiw7a1tsq/xsnavL/C4Lm9vMuztL/RpKi24qGamMCakZjSn5Gh0qeZte2topiTq6egnLKyste9v8jkt8HS7bq+xea8vcTO4Obn3MLC2teyt9j0pqaz1rOzu8uytbvWtr7b8qWwx+abmZalmpadypqUo8ejnaPMpqLC76mkoqWpqbfNuLq90rG1u+WqrLbfoaSy1pyblpKloqGyo5vS3KiitfCurMPkr6m66bO1vNamq67epqOm2p2cnrqooZy/npqczpiVtuiend7Uram577Guq8+0tbrusbG03Lq91O68vse9qausza2knK6yrrCkpp+jt56XmMGpn57coJybx6eptumsrK+6sa+qzp+iobKelYiPpJGo55+UoMWhnsLzraytqra4v9m0uMzoq6/A4rWxrbauqaK/n5SQz6CSnPSpoJiapaKm1aChmpibna7Ds7TA3cfP3e62tK6irbLC8ZyToeOclpvjnZSa2qCYmtmvo6K1qaqgqqekory4usHduMXU8K+1xOyyr7fix7m24cvI4PKwrrG6s67N6q21xvGtr7zlqaeewLKxqrOsrrWyrKm43aKcqdOclqznnZas9KaYn+Cqo770qqmnxq6rqb6wr63IrKuyyaChnayrqb7rqqG55Jqgzfiem56zqqKrurKnpK6vrrzws66prqOjtfCdm6raop6Vpaegm6OmprbUr6rN3a2pttymp8LwoaSl4KSjoqawrqW3rbK47bOtteOlnZSbp6GXtbKn1/Kxqbv0n5+dua2oosiqrNDhp6inuqSim5+koJicnpOyqKeWjKKimpq/rKSv3bOus7y2vMjorrO08auqtNupoafUsqWu8qWgo92qoaDNqaGcrq6nruesq7fkrrG227G4xeK6u8LVqaeZpaSTpp+hlZ/bo5Sf4JmRluWonZyzq6ihtLSwr7KtrrTVur3R7bq8y+usrbrLqaan2cC2pbvR1uDuqq+8srq/0e2vsrXMqKaq07GvxOmxsszkt7a90rS51+6opqu1p6CayaGZkZCfmqTko5ySlqqnqs6vtcXmrLS4yLi+0/GtsL3dq6q22Kinw6CmnqXKq6Obt6+lpdeuprbvopufzKejqeGfnaGto6SjoJ6bq86doafar6qy1LKtw+mwtMLUrbK4waOnqt6koaPQo6KitJyboMSjnbXWlpiczZ2as/Orpq/Oo6Kv56CkrMioqrLYrqyysqSjsNCpop22o5eLiaSMsPKgj6/onJGp8aSiosa5wszZtbvF3LrDyOiup6vRpZycy6Cana+dm7PhrKais62sqMetrLHWsrKvvK21wuq3w9Lju8PT3qyqsOWkmaTurJyd0bamnuCun5itqailyKeop8yzs7XWvsHM4LrF1Om7vcfbpaOht6qnrdrHwb3S39zksrewnqyrrqzIo6KlvqioyO6ooZy6trDH6Kimpa6rr7XgpKS/9aqiqO6fmaPUnpaSt5yYjomnp9bIs7CsyLe5wdixttHzo6u60KGht+iio8bynZqdoqOgm9CppJWerKSww5ualJelnrvipKG78KObsuCdm5i9mpSi6qilosirpsTspKSloqqsrrSmqaq1q6m06Z2blaOamomQnZ3F8ZyYsuOlnbrxp5up4aqmqteqqK7Tpamstqimwt6rpLPzpJem7aGTqtihlpuumIyHipyYr8+sp5+UsbK1yrnD1ui0ur/dqJ+h4aWcl7SYl5ednpui3qqlrtqssrnWrrC6262ttuGyuMjctL7G1q6sr9+ooKfwo5S376GempCqoo+xqKuq1KqxusmusrzduMHP5rrCz++ssLveoqGgrKenpLCnnZSfuLWz3snDvqSys7zfqaWhtKehmamfncnop6qryq6rr8mko56aoaKmzaWZnMWnpq/RoJ2bsqqfocujo67XrrGzxq2z4Peqr67GrKmx5qObquWZmpaQl5aWp5ublqSqo57FrKyksLSzub2wrqu1n5u18qWenpWil7jypJOs25mMmb6ZmJWvoJup2amoqa6srLzcsa/C5qSlsdmclKflnJSbyaOdoquxrb3wrKLI4K2poaqloJGmoKO23qSkqdmloa7top2ZuqWimJqmm7Lgq6SorKGbu+isqKmpqayw27e/yL+3vcbLraipyp+Uq+6clZrKpZmt2aCeqNepqq3KsrnK8LS5x+uwttDbubmyn7GrteqfmaHflpWc25qVm72el5i/rqGVm6efloyoq66suMfd8LnH2fO2usXko6Wv36GYm7ugl5nCrJ6izcfDyerIytzytLLB6aunvOeyrbTVoZ/I9KqktNqmparsnaGm7qSgreSfmZ6+qKSfwKWer+qjnZ2no6XO8qSosNa5t97UtbfB6aumuOiimZSgmZifz5yZmJeiorLZrK264LzE4fS1uMTrq6y86aGfrs6in7DQpqHB8aeclp2elp/RoJqUn6egnp2ko6/jqKWp5be4z/alp8LyoqCcyqCZk5e1sLbGoaGgqKKeo7Sen6LkqaajxqKfqdqrn6nUnpuWt6KYlJOmnJWvrKKamKypopG3ucfWu8HI66ivuOausbfasK7X7aigmdahnJfKnpqm356VmcWpoJORs7Sw0bG6yN61vcvqs7TM5q+jq6qblqHompWm356cnMWalqHWp6Wpu6uir+CtpaK8qqu0zrW7y+62wNDurqmntKCOjJOakLXhrZan6a6mxfDKyNfjz93k7LXA0eqvudD0r62pmK2pqrSrqKXSpaDB6Z+Yr8iqo52ZpaGXnq+oreGopq3Vpqm836mop6mpqsnyr6+wvKOmn56vqp2doZuxv52TkZ2ulZrarqKw0LCuvvSxtrbas7vR8K+yxPKkpqq8oqS31KainLSkn5mhppySm5qTlaewp5/Lo5y38KCdtumqpaLnuLW6uKGfnKanoqTGtbTF3K6rxvKnobPKlpCSpKWcn9SpprHUq6Ou36CYofWdlomPoZio5KCVlrCurK6uvMTZ5rzE1vKzt7Plra+z5qClx+2po5rOqKSg1KGhppeioKGwq6Gan7O2udK2v8XhusTR67a91fediZ/jn5eb452gmcKnnZCkoaSfraGjqt2ysLnfuLS/5La5w+W2v8vjuLfH5pmBs/WlnK/QoYmZpq+sm4W2qc71z8nCo9Lc6vO8xdDwtLzB17ex0vWmpaa+op2TpK2nnq2porrgpp6t7qabqeqhoK7fpajA6KStvvGtrNnrpaintrCzvcGkoZ/Mo56cmqigse+om6bqnJWQnqWcmKSqpKPcsbPQ8rG1uNOtpKzdnqKgsZ6dnsOimrmjsJ7F2qOYq++dl6OVop6e16OdsvSenKjXr6qknK+0yeanqqXErKet0K2pqq+op6S3paaepaCcsuitpqvvsKa29aOelMWloKrkmJaZ3puSmteso6bWubWroLW/ytewvM/mrq286J2Ulp2ZmqzwoJ2YsKqlp9WrraujpqSmsKWeo9SxrrnstLO21MPM4+2yp6PQppuNjJ6Xjo+hlY2qpJ6apZ2eqeCmpbHStsHV2r3Dzbe0vcSuuMDP57Suxu6soabSmJCh4qOUqdipn52fta+jmMvKyavW1NrpuLzG56utra+zsr/Us6mpyqqlqtGpoqrnqqyu26mrweGjo6zNo6Gn5KmnqbisqsHrr6uqxqWlpbagp8Hpn56l36GfpturotTrpaSz3aKhoKWooqzmpaOg1aaioLetr7ferrK4zqalrd+im5qRqpiWpqyhodWtpqXHn6PC9aqeo9ikobPVrams0aynwee2tbrfq6ulsqWnuuqrp73xq6DA7ailrem1rLDesK6st7SyxtykoJ6zqp+YrKGWhnyfnqnfsJ6Vv7Suscqxt9Lur7rJ3qemnZagm5qsl5aox6ybjrOkpJ+MrrW17LO6ztuonajnp6yx2a66u8W5vMXcurWzyaudo8qmmJzPnpKRuqOdpueqrbbjqa+43rS3uMrG1e3uwMTU7LKkkc6wqZ+up56qwqOalKSfnazZoZyh1LCzt97X2ObazszY0q+mprSsoqzPraWz2qmusuC3tsXtqq2/3aGnxdGforzxrqWy5aykpc+po5Odopycz6ynpamfnp28oaGhrZSVlKehnKbQtLKq4bq2yuCzsL3IpKGp0qGinZCenJugpaeqwbO2xOWnpcXwn5Om1p+btvCon6vssK++8bK4ydixsKvDtLGrtKWjnJuwqqmxqp6jvqyop8GYlpWhpp2s6qSmwvCjnp24sK+53rOxrLasrqmirqex27Kpq8Oim5OgoJiy5qiipuauravmq660uqqpu9Cjnrbio5eUqaGVk7WopKjjpqiv3ri9wby9xdnkvcPQ6bK+zOqqtMDlsKulxqugq82wo67Yp5+n4qaipL6vrbjdsrS94Li9ye+9yd/uxtLduru3uMCyrc31ppiZ3aOUtuigm7XYn5mhwqGfnqW5vb/e19na78zPxaSuqpqbpqSgorGyuty0uMn0rbG66ayussedn7DlpKWcl7GposuzppihoJiczJqan6ysq6jTqKOz756buO6dnJq0pKXB76uqq9G4urjJucDL46230vGjprvkqKKbmKehnqudnKbqopykwqSbrdeenbnLpKGdurCxqdK6v8fJubvA5qyqss6qqbfMpaKiuqidtu+knafjqKCz8Kipq8umoajopaan1aeimqGwsKq3tbTW2K+wvu2ioK3QpaWx6qmjruCipqnaop2fzKenr+ylkpOYqZmYn6CXj5yinKfZqaais6yrpai0uNnpydPf28TR4um5xdnxrrK38qWhp9WlnrLnq6Ocp6Spv6Ohq7eXrLC+5Kasss6st8Xlt8HU6bKwyuysr7bLpJ2b06GVmM2dl4yjnJWOoLCurpazsr/mu8XP4tHg8PnBxc3on6Orz6elxfewqbXqub/E7ra7y+unp7jrqJ+p46qmm76qqKGsp6KnzaelrNihmarhoJ+cwK6qptOgnqjwp6Km4KmorOGysK61q6uur7Gyr7eytLa5rauv4aGWreqal6bhnJys5Z6erO6op56nqKaw66utrKevq7HSvcHR573AwMm1sKTAqaa66amhp+imoqXgpaGov6+prM2sq7DapqWjq6SfmqmglY++q6CYt7Wvw/WprLTYqau43qWntOCgn7HZn6CnxJSSlauclZOfnpehxqKVs/KgmJShn5mi0a2tx++2ubzUwMXM0cnP1/K4vMTEtLi90KutrOqil53dnpifxaygr+Gqp9a9sazJpbCvxum2vM3ps7zM5LCtseakm67Qnp6u6qGcnuGkmZvYoJqYuKyrqKy1tbfIvsDO6L7J59rM2+70yMnJ1qeuy/KvrsDcrKqlybe0st2tr7jTqKutwaajnpqeobTnpKSUjaytzO6tqq3aoJyatp6hp+WqorTfsaumtaqrtumiqbLKrrC72qmrxOKmoK3kurCl26uqyeusn6zxopycoqShocGtqqOjp6ilpK+zr7Cst9Ptqai88LKuueqzrK7srKew6aagwfOgnqjLp6Ws07KyttSurKa+qqyqw5yYmK2hm5/YoZqo5aipseCsrKvNrq204K2yzvWvrbbLq6edk56amaqgmZWml5eTt6OWoeSqpKLloqG406KgtcmtsbLSr7i+4MDP4OvE0eT4v8HM7rCtqLaknqfro6Sp6KCZnLiqn6PNurPRpLK5wKC0u8PCxtPn88TO4uS1pq6sppuTo5+Wjpyim5KTpZ+l66GcmZ2npKjksrG4yMbL4e7I2ufC2+fw8+Ln7/m8vcPasLG936mnnamzpajqsKy77qKkpbWvq7XkqqCpxbOuociys9DsqaSlyaaer+2hpbTroairvLKy0/Oss7W/qLLF5q2vr8+ipr/wp6OpxqSflqqkn6jepqmz7a2pseKyrsHirqnDx7K3wdCxvM/fqq28x66otO2opafFq6Kp262mnMOinbfxp6iw26Kmsdyur8jtpaWk37Cpu+2ooKLKpZ+ftKSgm8+inajUoZ+v4qejq8qtqqe0op2n5qyjnbujm6fKp56f5amfos+so6XmpqWo26ersN+qqrHWqamtta64xti/zNjru8TQ6rKwvem0rrDmpKixtKGjttydm6DWqKSozru3uuLCydrzvsPb3LzL5Oy2usTgrKKr5Kyrnbipn7XzqqatzqSpsreqrrXTrKu20K+6yue8zNnp0Njh4dLV4PLN1N3ttrS4262qr+aqqaOyo5qp5quknK6rqK/nrbDN6aKisLyppqTBpqS07aurqM+orKqpo6ant6mtudOvt8/rurrB0q2s28mnpJ/fsrS96KWdpOmkn7/zo5/C4rKvsqq5wMKyqbO8vK201u+srK/PusHHv6+t1uqun77aqJ2i2J6Yp+WpqLXor6+spqKpweSmq7TenaCesqGcrLmio6mst7C87q2owfCqpqTKoqGku6Ogm6KmoJmdoJifx5+YsPSlo6S1pKCToaultuuopqnqrKey3KOiqNCtr7fjsK254bu9wNu0wdPptsPb9r7B3PW2rcPnsrOzwaKmrreqsL65qaWr3rWyvOPGzt72xM/e67zG09izt7TapKCZl6KaoOGloanTrqum6LWv08WwuM21ssDa7LW+zee2xNLsx9Df9MXM2ujQ0M/z2t3Z4ba4vOKsrqzTrqvA6aCjrr+hoqS7oaWk4KCnvfGko7nuo5yi0KqquOC4uL7Ut8Lg96mutcqvra/KrbO74LKuqMaxqaClrqOl4qqho+WkpqjBo5+Sn7CyuMC4ur3IvcfY8a+7zuuvr8Djn52u5aSereGsrLLhp6CtraKcmuCZmZCzpaahra2xudKvsrbDo6aw4rCssNanprrioqKy56emq9eusrriqaWit5uctt+dkoqpp5+VkKifpL+in63mpqWp0q2rvuanqaarrau056uprtGspZ++sLO1vbu+xuHFztvnvcnm9bzByN/AwMXQsrLF6qSmreKts7nOrrK847Gxuey6vc7ow8vT4rbAzuKvusXmt7bK7a6npderoqXfsquryLa3tOGzs8C8t73I5sDI1ti+xdbrwsfP8MC+wOe2vdHtvLrF4sfI0PS1ubfns7i3ube2us2goa3nop+q26CfuuiXlJfEo5uWnqqkr+u2tMHDwcTN4rK0wOSxvNDvu7nB1Kqrw/SgnKnjpJq586GhmqCkpJyasa631rOwucKtuMvvrrG21LO3uOSut7bJp6HR+KmpsdmmrKfhrKqhnaWfnZaooKbMqqKj2a2trN6prLXovLi0qLS2tde8u73us7TJ8Kywze+wssTvtrK2wK+us8uppLPxoJqYoqKXptyfl6vqpaGq3qisyO+wtsDPsre93LS1tLmtrLrvrK2twLm/ye3Cw9HwxtHg8r3Axtq+t8TotbGutKyru9uln6TWsq6yz7e4xt2prrjfsbe2wLTB3/CorbfRpKq24KqpsMqspLLopZy35KyrrJuur7HesbK88MDI08u+zNbks7XJ78LH0+yup7HusbW45snMxeDX4+bxv8fa+L7E0uWwsbrvpqus2a2wyaWmp7HcoJuiyKijoZ+ysbHRtbK257Wys8Oopaywp6q6zbSjsuCooaLgpp2k2KSms+KgqKnCnaasyKKrttOvu8fqsrbG1KKkocClobTxoaS26KmuqLKtq7HTsLC41bWtnKysqqS1sayjxJqdrOigoaHRo6C327Ksv+63uND0u8DM4rCzw9+yubvWqqmjnberm6SrpJmQpqKe4aOemuGooa7oqaSgoqesssmussDltb3I2aywtdKmrKnesLK58aWquOSus73Jx9Li8bzDz/Kvscn3r6mrua6uqcOspL/tsK6357i70/asrbzlrK2sr7C0xNCwsb/iqKWv7aKjq+mqqbTfsqek46SgreWnq7feq6ar3auuttSywMvjucXS5LO+1uenp6WvqaOdt6mmqsW3tbPMwMztxbC5vuy4wNv1r7S50LO3wuWru+Lin6Omtqyqr9u1sbDesKzA8K+tsu2to6XbqJ6hzqaho8G0rKCnuKrX9rS0t9uwsL/erbGx1rG2veGzvtHorLK/3KSnoaGjorb1lpKs3aWiotuzr6q0rrS0q62xusmwrKKppqOgtbeqqsipo67lnKK29pifrduosLfXsLPE2rfB2tuusdDuqay/yqeemMWpnanRo52ksKqeqOqpn5m4raefu7Kwtu20tbS7rrO4zLO0uuCnqai0paKcs6iordOttL3bsbnH2LzH2uC0ucPipKSnuaOcoLqnn6nbp5+m2rS0qJywtrnGusHR57Szud6ys7HHoKCpzp+Yp+uem6DTqKOmu6+tpLGvrau1oZ+em7SwrMWxtLvdvsTQ58LM4fC7wc/Zqaix5Kqip+Ozq6OpysnEzMbN1dulp67Bq6zH4rC1tMO0s7nXtLnD3a2vwOClqMjprKeZoKCiwO6ln67hq6GfuKOdqeCioJ+npqG04LG3uvKywMnss7jB1KSmtdm0p6qpubK86quqsM+hoK/TnZ2w9aejq9mxrbTNsLCipayxwL2bnajYnZmr7qairNmsqbzusq/ex6qrsd2urMDxq6qrtZ2lr7+ll7PBppq+3J2cmMGmpsvsqZudraekrueppKXCraey5q2rqseusLPXqquyzayssNimpa7Qrae05bCmwOysq7LfrbbB5MPI1u3Ey9Tlt7nC46WlrNepoZ7HqZ+ez6WiodWvtsnju8DP5b7I3vLAxtbytLW/6LKtuuOjop+pqqOirqqoteGtrKjDo6y+6aSjr+GxsrjVwcLQ8bvD0PK1tbresK214LCwudeupKC3saypz7zAxOfCv8LtpaaswKuvvOCorLjft7vB37K6zPSut7rqrK62q6ObqdCpqLjwqaGSwqikpeCln5+/oqSquayru+K2tsXkq7PI552jt/Sgo8bxo5u95qagl8Cqoq7Yq6rB7a2puN6wqqu0n6GeyZ+btNahoabVnp+h6pycvu+goaOso6Kov7G01Oa6wMKqt7jF4aOmr82fm6DLn5SVnqKdnM+kmJCgraaWg7Srqu+uscLlqKu+7aivud2urqbGrqqmxKKgqOajpKXDnJ2bs6+uueiyt8XzqrG/3bvAydq+wMjtsLK2zqmmseqjoaPHpJ+h4qKkrN2lqLTbqKiprrnAy7a/y+HttMDIzauvv+ymoLDtqqmooaehnpyvrbXHsrK616Cmt9+pr7zhsrbK6re3sam1urzOsK2u1KmlteirpqbRq6Waoa2qqavFyNX009jd8L/E2fOtsLzesKurt66st+ekq6bTqaWcp6KamtutoKzvoaKunK2ppZqxsrO6tLbM6qqzw+2stcjqsK+/87q+we2vrKnhpaCer6inrtWlnrG0qKOnxaqnq823tdjqsLKuzJibqc6gmqnvpKOz56ikqtqtqKPEqLO63aOlrbG4vcTKub/C1a2rn6qgnKTipZ+q16OYsvaqn6vZp6WcjqOlqcemp67VsrrK6aaqscukpKrQqaGh1bSppbevo67vnZql56WosueytbfGsLe73LzC0u27wcrit7zC6Kmrt/KnpKPKpqaeuqejnrWmpKS1qq+68bKytMKss8forrPJ36iqst6pqbHmqqG496qqqsKzrbPBuLi98K6yueKqrbjTrL7Y9KqsueivpZvAsrCy3a+loa2pnqTpqaamyq6kveuvrayUxcXP2OXu8/DCyNPnsLOxsaWqsNizrLPmoaOu852gl5mpnZ6rrqOs4LSqrOG6vbm9ubi85rbG3M+jr7vHnqS2xZuYo+KxpZ7Drqqqz6Smn9Cvr6u2q6fD8K2putSqq6y9qKy977Wxyvapo67SqaO0766rst+trq/Bs7O4vrG8zuy2usnYsLS636eiopSto7vsr6Ww76ehvemqobDysqmvwJ6ltsyfqLjarq6x0LS90eupq7bQpqa776CYqNirp7OztK6y6qukpLu0tbret77D3bi7wt60u8Xbr7K+3q2uu8CoqabKpaWo4qWkt+CysbParrK457a5xvOwsbXcra6v2KyptOSnpqq4qqahv6Gbm62joKPGp6a04ba0tte1tMnws7jH4LO8xuW0t8bwtqy16q+qoKSooKXipaWs7KSlsPGrqbLqvbjE1cPJz8Xd5e3txcvn86SgpeKcn5mUmpaorKKdocGkpJ2hs62nxKusqqy4v83nwMjX6LrCzee9xMi8s7Lc9p6evvabmJnEo52r2KWjoaqsr6CfrbG72qerrbClprPfpKzQpaKkv/Wnn6LZsq+22LaxpLixsbCrqqWpzK6xw+uusK6vrKipvaOcsu+fm7jzp6Cu46ulmaaur66zsauzyrOxudG0v9rnp7C01bu3y+y6uMTxraS18ZiTrt+hnZOdn5upu6+zvuu/wMnjwsnR4r/Cwty0s7fVs7Oyu6uotvCgnaHSo5ee8KursOWwr7jowMvn17W4uM62uLzcsbG57K2tsdOxqaO0s6yv6bKrtOSinZ+8pqSo1KOfmLKyra7buri3nrfC1+y0vMTTwsHK5rewqN6tn5q3r6u66LKtp6e1uL3atrKxv7m3t9PR2NvJzs3P6bOwzfSgpL3QqJ268KSjpbOrpqDPrqCq2bm+wdStusrgscPQ9Kqpq62hopyhtq+36amcxeWcnKfgn6Omr6Gfo7yytKyTqrvT8q61ytiosLjoq6qz46WjqdmmoZ26oaKkrp+issyssb7ctrrAqpqSnNqjp52hopqMj6SezvatoKLlqZ6w7KumnZ6rqqbarbSzxLvBy6S1vNfzs7i2p7e117Oyp6/ooJie2aukobWeoKKyoZ+186mkqNSytbfXwczW6b7E1/O2ubbktrfM6Kurrc2vpq3po56e0Z2Vk7qpoZKRr6ufq7e4vcW4vMTgt7y727W1vuemo6Pmr5+45LGnoKKvsK7Rpam236Sjrt+pqL3usK+ww77I2Oa7xMnlv8DJ07y3vvSuqKrkrKGx36iioMGxuM7Zs7W707jAzeq+vMDox8ja6760r5+jrK/Frauy3LWxseWmnqXSrqa35bGts9+zssvdtcPT7a6ztNCttMTyl5miy6SauqSnnq/rn56t5ZydmZOin5mfqqWhtaq1z+urrrLXsbS0tLOoy/WnoK7fq6iel6aoqqSkpLXWtLrI1bC0vsmYlazlnpmpmqCc0bmon6ypq6Sm4qqvueisqKvNrrCuybG7yt6vtrfcq7CzzKCjxeyjoKzirKy66KipwO2hnJawpp6cwqKVo9mpoaDEtLOqvr7EzNeusbXSpaOv8Kmnte+ooa/mpaW00qujpd+toqXhq6GVjqWjoJ+rrrfktrzC162yu9CoqcLtqZ2w9aOcnJyina7ZrqupsbW2xt63wc7trrCxzLG5yey7u73RuLm73LCx3eqsrLDYpaOmx62jpcyppLTQsrPH5rG4xdS+xtLox8ra9cjP4PLBwcf1t7vC5K2rvNG4vb7KsbXG8K2yyO+mq63IqbPJ7rOzr66qqKSrnp6n2pqgvvGmq73ZrqC26qaus66nrLzxpZugrqmbq+qlorHYqqu0zrGw1PW4sL/3raux0LGqp8SrrbPFp6eqxqyqwPCfoKS5nqKv4JaakZeYpbvso6DM7bKuwu6ysbLKqrC73K+zwNupqqanrKujyZ6ep96cna3qq6etxquosOyupbLDoJqn3qGZma+ro5iipaWpw7W+z/K1s8HvsrS/5amosOarpavdpKbB5qypsuC8vMqurrCov62uwO6pqamyubvE2LjA2uinrr7Hqqy11KWhpt2im6DQoJ2l1qiqr9K7vsjGvsLM1LG1tOSys73wsKytyrKutOCvrLbgnpyfo5ycsOKxsLHSq6Ws0a6praK3t7SZvsfU4crY5vTKz+Hwz93g9rnB1eq4tbnEs7jC4bvF4vauusbZrrHF66mquOCmnpuorainxK+otO6qoqPDqqymqaSiqOGxr7PVsqy25qijs+ahoKfeqamwyK2yvMG0tr7arrbF656ordOzrrHfqp6p1pyitOino9DwnKKitqGaoMKlpbvvqKa55bK4xNe+wL/UtLvQ6K60wPG4sLDKtKymu6aiuOSfpLvloaW77aanttytq6zNsayjrqujpZuhmKriqJ+r656jscqpsL/ZsLHI4aympLylpK3ZoZ+br5+focmrqaa0ub/T47S3w+WvtdLusrjB77izuemysrbppqeoraaosdWnoqTUoJuXl5uVkbOkoajPuLzN4brD0bi3xOTRr62w4K2mqr+poaLiqaShyKqjsdKysrKts7XC5aihtO+on6vnt7m6tLrI1NG3v8fh0tLb+dfg6/WzuMDlp6y32bizuuK8xNPpsbSxvqyroammpKa4qaGq27Cnnqmxrqy7sK+52KeruOSbnKfaoJ6d0Kqloa2ysq/kpaapzK2vueWvt8DMpaimqaadhpestdzhm4zV9piXtsyfjr7woKCdt6iqqK+ws8bnt72/4LXBys+qtbC9r7C23cDA0u+4utjvsK2iqKqlrcasqLPhpazP7ainvO22sLrWqqSkwaOhruijprHmsKqx6qmnqNioprP0sa+47qmmwuymop+3pqOizqWimJGlpKjMsbe5y7/G1fWyvs3rtbvH5q6rtO6npaXDq6Wiv7CloMinpZ6rpaKeyqCal7CooqGgpqWn3bizrbm7vcnsv8bX8bK6zPKuqqu+pqKp5aOdm9Krp6SnuLfAw7K0xuGoqK7Vp6Sry7Oyv+izwOLZsrCxu8nL0ezN1tzoq7XK8KSuxfOsrrPuqrCzzKurs9Kurqq/pqOfx6qkreuloJudnZqVmqqiwOidmqfgoaGt7aepqsqtq6++srS/0ra91umwusboqrGxtKWho8Kdn6mRo6697p+ip86kmbzyq6iovaqiipG5uLuhvMDU6rK+xum9yOLmoam14La0wuerqKi3tLjB3qanqrOlqK7hrquy1qmns9urscmtsLDa5bGttu6vqa3dsrG/4ba1x9e3tLvktq+qya2rprapqKzIqaWhlKSin6OppqXAs7e+7LW5u9S5vsDPwcbP4L3AyeapqqmiqZ+Vt6ajnKmjm5zjqJ+Xyaqir+SjnqHMqKar2KmireyxsbTYsLXAy7i+ztu2ucnhpqe06aWmteqnpajdpqWs67S8zO6wtsTkrLPB8aWorsWqrrbkqKKx67Kwqcm8wbnQ09jY26+3x+epp7vvnpmevqupttavrK2vsbne9KSouNGhoKPWoJ+25Z6anLmflbi+oqDC8LWyoZm0tbrcrqyyzq6xwNS6wtHovcDQ8KSaruuZkbTom4u45KKcuPConY+tpZ6boaaqssOwtb/VucDI4bS5x9ivrquztbfQ5KOkvfajn67WpKWjtqusr8WpqqiurKyuw6uvvdueoaPIpp+m26ystLWro6/uo6em46OmsNG2t8TkpqWsu7Kwq6uqqanWqaKk3q6sr6+oq7votb/M3bS60+yyutDttLO66rK0wum1tbTBqauyzqeflJehmJzVm5OSs6SesO2koKzoqaair6+0wummpqznrau047OzwNu2vMbmtbrF0KinrKGgnbLNpKOnx6qlpNy0tLrlsbjQx7O3weyvs8LooqKgsKGgoq+ypKrcrKifs9XSyu+3wNPzqqqjyKSgp8isqq27uL3D0aqwwu2epcXgnKOt26KfrOuinci0paOaurO12PPCxMnRt7i32re8xt2goZnasbOuqqmmquKgmqDVo6G75pOTz/ampp+ptLa627Szvsqvu83mtL7O5q6usMCrpZmpp5Gk7q2qvfSxrM35q6u/1KKjqsepqarZpqq01bO6wM+ysrjAtLTI66Sit+6koKTWrq205Kalq8yrr7HDqainvKigoLWqop63op+dwqanqcaysL/osLfB5rW4xda4wNrsrq+55rOxs8y0srPPsrW83a2or96qo6PRqJ6MlZ2Zm8ilpKjmsa6w5ra1u9W4usPorrS71qmwvOusrbTJrLLG8LK1v9Omr9Xto52z4a6joNm5sbLgsbG73LawsNS3vsnaq7K/26GirN6noqO7q6SfttDI1+7Q0dHftbjD0Kyvv/S2r6yttbS61KqosuWbnqPIqaSi3aOire2toLHco6eVl6Wq1cSvtsDSucHa68TM3/SxuNX0q7bI76SZq+2iqKfdnaCgy6CZnaijoKXIrK6swL3G0tu+y9jps8TZ9a+2vM+uq7jXoJi18ZOVvOafn6rgr7KswK2prs2xra2vramw6K2vuNulqarPsLCx2rC2xvSnrLrkra2yvK2tvuWurcrerKyoqrCvrteqp6OvpKSw1qmpwO6tsrbPtre72L3BzOK6xM7vt7e3tKektuiqp7DnpaSfr6urstmko7PspJ2l4qmfqPCjoKfWqqCZx7Gwr+C1tb/gsbnJ36qzvuGhqaWwp6mm0qOgwPetrbPKqarI1aKgveipoZmusrGrtq6uvO+urLXtvL7C0rO0z+6pp67Hrqa656youvbOz9j12OHj9LG5zOmqs8HvtrrL4qyvr6SlrMvvqaCz2qGemJaroZqrsa+y26ysreCnr7bPuMPP5rG4stGztcDYrbfU9ZSanbyYkI+kn52iwqChmZSpqKaotbvG6LO9x9zEydTpuMC/5MLExuK0tMLep6y54aanvPaamJuvpqOjnayvpq68wNPrsrbM7quoqbuurq/Fp6m256muw/Kyt8Poo66z3qalpb6gnKmspJ+r0KWdoMajo6/mpaScsKerwu6qqbPwrrfI47S7xuS/xN72s7SwzKumo7eiqKnKoKOozp2dm8Ken6ndp6XA9aSfqdWYkZbFoJiSp6mkoay1vMbvt7zH7LrAztqoq7Dcram746unp8apoKzns6u246iowO2uqqWpsKylqquqtMqnpa3Qr66uvrGzudeztcHKrqvW9qmqt96pqbXnvbi+yNPW2PWrrsTqpLCwyaiuzOufn63Zn5yi56WdptOnpZygq6vB7KqvvOGqq6/CtbvN8aiepuiinpevparK9aGcubyomKLSnJix5aeppqmppaSysrnJ1bfA0+6vtcTms7LU95ydpsuzt7HNs7XM9Kmts9ejp6bCrKmxzq6tstGuq6OpuLm6r7SzwuSrqMPzrqyp0LC0vuuurrjRsrvR2aettt2io6TEnZifwpyXpNykn6/wqaCh37Gvt+axtMv1qa3a8rS6xuqytbbEsrO11ra4tMuzsbzxqKSjo6Ofj6OjmJ/TsKyz566sp7aio6Swmpyw0pmSremwrcrDurq/0sXQ3vC5wNXxnpm18qGWl52emqXMpaKlqaacmtyzs7fTtbe44bGxsritrq/CsK6/7LCss+mxs77isamt2KmlqdWprLHOqq+/58TKyM/CxNb2pqWm2Z6lqMWip6WooqPM8qadlJSjn5+zsK271bSzu8KvtcvwsLC3wbOtt/Glr7ren5mgz6GUo9KwrKnMtrSnl6u0yvOvsMHjtLjL8rnAydW9vt70sLXD8LCrrOGfp6i7pKGgya2mqMusp7zqsrG0v7W1yLm2tcvqr7C62q2vvumsqK7htbKs3Kqtut+nqrDjuLq+zbS5weCrrrLRsK215Z+Xk5qfmKrno6Gj0qqtweyipKXKsra13K+wt9OjoazNqKW14LCssMy5u8HXqaas356cpuykmqTkqZyTkqurucOvsMnqoaWmua2rsNavqZy0tLHFtrq2xuu5xNDfsLPC5KGovemZk5bBnpaNiaCZjpS0rK7Zs7O72K2yttKtsMDopKKq0rqxv823usTurqWlyaymrcmvrK7JrrCwzKaosay7vcPj0dLn86mqrsKtrtLsoqSopqikn6asrra2rq3H8rWxwvKxttDenZ+/s6mnxsmooaLXmpeTlZmam9OpnJuytrK77a23wt+ksLfmsrW/37W1waOvrL3ksKe92LGmsdOopaWyq6iou6ShsvCjp6WosLC83ra3tt23wM72tba94rK2zuqhoqO8p6eZqa6yw/Cws7jPsrO11bOzsMe0t9HXqK2vzLS0sL2xrK3rr62y0Kqnn62vsLzNrrC52aWmsN60ub/SoZ608amryfKmpKfJqaKs5b7BzeOqr8Pvp6Ws2KWdnMqnn5nDqau446Cop8WrsbjWurbC67CyutyztLzrr7W9uqWuw+uakpq4opqXoZyVjZGompTKsK6lnK6xx/SytLzQrLjH56u1zfC0tMGxuLGp57SrrO2sqb3urKyu2q2tqs+ip7nWw8PU88vNwM+wt8rMsbS706+ytMeys7/RusPd7rO+0+myuL7qp6fD9JyUj5mspaK/raKr7KKmoLCvq7/rtK6zw6etyvKkq7O/n6Km0K6rtvOss8jasq/H8quvud2poqKhrKu93KmmqMCdmqDZnp2cvKepp8CussbwtbbA3K+3w9SwrrLpr6jO4aKgyvGqrdH4rK6/4qytsMmpqrvkqa262qut0fGlqr7xqq277rSwyvCkpKjMtbe54K+569etsLTArq+zyqmoqMKgnanIpKGo3Kioq9Owtr/Ut77L3rq+2PWcl5CqnJ+m2a6ttMi0u8Peu77J7rzBzu+3uMnqp6Gdpqejko2gm6rlnZiZoaWdmaGdk5G+l5Sez6SfmqSpqcryrbG26bm/zNi+wM7vuLSqo7Kjxeqkop2upKenq6eqqMqho6fItrOyw8zI1vbG2ePutrrO8bzD0um+wdn2vcDI2rW91+6usLzor7G+4KWltvOWmZaonJyWrKeoq9q6u7jYsLjP4qyxvvGtrLXuo6ax16+pp96qpqrdq6ervaiqp7yioKCgqqijv62m4PKtqLjfnp6u5aalop2npKfJsLG70bG52PCnp77irKfL862qrrOppaOUqaarr6qppqGtqq/Trqqr6KqouPC1t7XRr6+zvbS6xuCzuMforrK7yra1tdC0uMOxr7LV6ququeujoqbUqJ+d7Kqbr+qqrMbpqqmmk7e6w9myt8PJqKvA76qotuqopay+tbrF6rS83t+3urXjurfH6KehqdWmnajUpZqZu62opLGkoJ+8pJ6j2Kans+6jqLzto6i54bO1uLG3wNHuuL3R5qyqpMmjnJ/Ao5+Skaektu6uq6y/s6/A9Ly82fW5tbvT1uLm8cTP4Pa3vNHurKqnx7mxqc+0sL7prLC+3ravq66sp6KsnKKoyKeuueGqrbneusDe7bC1wKOtrqvOpJ/GrbKov+2uqKvCp6SlwauvvNWwtbbVs7K2wKSh0PSzs7G5sbTI7Kymtd2tsL7mqK6mq7S4us2utNDsqK/A26ippKqtr6u/ra/B4rCysLC4u8Xaqq2wu7q7zc+6vsjqrq3H8qeot9ysqrbDsK7G06yutt2jobPXr62517OvxuOloqCroJq98qKjqtKvoK/frKWSk6WjrM+vsLC0xszZ8KqxwOSampbCm5qguKikqOioq62rqZ+ZsKSalLWknqjdpJWi1q2mmZqvqZyKraqt4LC0t9ytssbxpqi13q2trL+srrjVs7S+266tsNOopqzXoqCgtKacmLOqoabLsq24x7m3z/XIytryzNHW6t/m6O3AxdPaubvR6amqweKkoZyanJus4q6spcm0rqWXu8PF2rO1s9azucjbp6my6KuqteaxsrLOsKqv67WuzfWqqqndpqKt2qekq9Oqra7XpqGfxaGcpeyjnp25r6qglLKy1+eusLXEr7Gws6mts8Sxu8jfuLjT76yrs92qqKavrq2vtqqozu2kp6vSub3g7q+1wNKzuMXruby+y7C1udOyr7XBsqjE56iorMampLjyoJul46Sdmte0r6zsrqiu3qusrtSuqazdqqaftaWhnqumpsPzt7m53czU5PK+xMrwpqSqw5+WmZ+kop66pZ2lpqSjzc6ppKfWpp2gwaCboqurn67srKWr3aeop7qxuL/RtrnC2Kuqseeopai4qKeluKurrtW1sbXvsbCqxZyZma6YmZ/bq56n7a2qqtyzrKiowczY8cTL2vTDw9Dqsbasuaqmo72sr6yunZagvaKasuqpqq3KuLzB2b3I4dW/wr7zsrjS9qiqssOpqKnapaGglaGbos2uq6S2sq6tyq2rrbOosMDJra+83J2guOygmLT4mpWduqaioLWrs930rLO63q21weqpqtP2tLa22KemuuGlpcrsrqyz0Kuvveewr62jrq+856+yvdu7vsPct7m94bGvt+uusLLbpqeox6ypu+CnpK71pqSozKWcmtmim77trKilxamooJ6rsK6qvsPJ47a4vuOusLzcrK63562tp9e5v9qnvLnD2LCywu+kmZi4oJaRh5+Yk5+iosv1sKqnyLKtqc6fm6Xnq6Kr6a6rqb+uts3srrbJ5LW70/GxqbHEn52m46yomZ6gl6vjrqvLwbqwx/CmoKTHnJyl2Kmin8mmpKfMpainxK+2xvS6v8rfuKy76qGfsNenoZ60qKWenKypsO+vr8TvsK2x0rC2vcO1wenjraifq7Csr9aimKPPo56coaSly+ydn6XNp6iira2usc25s930rrPM8aKituilpaXHpaKer6mgmqWrrbXdpqqwv7W0veOytNrzpbG8zainy/CsprS8rKawsaqwy96rr6acury/17W22/exsdPusq+97a2qstyto6LMq66v0aasvPCurq/goqGy5qeoq9Klm6jRpJSWl6ygteyppqKvtrrF38TI1fK3v8fVr7TH8KijpLWppq7gqKWkrKqipreqorjjn5md4pqUosucmaLDqaXD7q6usbuytcHjtrS+6rKwvOatqqe+qa2svK6z1eCurKjApaay36efreitqJiSo52p3qimteyzsrDTqaXA952bob+em6DApaCzzqmurr6rr7jhwsLL6NPX2uSzr6fGpqGp5aynt9S+vNzsqay3vqepptuhoK/qqKHVwaWevfSup6zQq6Cn16uiusmlpq3DnaWp2KKlsNSkps/2nqGo2Z6el6mtqJmto6G456ilqtCxs7atrbbR7bCyvsyztMjtq67D3aKms9Wjp6qlsK6loqqr0PWppqWsvcTZ9LG1v+eopq3Lp6OkxbCvvOWopaKtr6uqwq2yu9Oxv+C2rqiw7bCnpeKrparJqZ2hm7atqayupLvhrbC/8Ki2x+yxvMbmt7u13bCux/OmpKGgmpin0Z+coMGdnJSzppuSo6KHldmhnZbNpJ+8+J6Vmsyspp2dt7vJ47a7wuCtr8LsqKWmyqikp8iusMy6qKir0qelqN6ro7zxt6jM9qigwa2opqq4qa68166yvNmhqLPkqam116ejm6Crq62uq63D4rOtzuDS3ePvs7W92Le4xPnBzOPLvsLd6bWzz+Wio7vwm6Kq6rGir7GtpKnErqygqLe4q7q3tdL2rq6mqp+jtOyXnJyetLPI7qOjsdGqpqm5qqeo0aOetN6xsMbnoaamyaWpruajp6mxtLrg96aprbikqMrnp6SeqK2nop2ztbGysrS3v6yuuNSowNTkr6+wyK+xrJ+qrMLsqqqpvaqkv/SytsvsoqmovKaoyN6ln5q4q6Obt6ylscyrp7rkoaCpuauopsmwusjzsrjO3LG0ud+mpqK2pKGcsJicosCoo6fEn5ufsKyov+Oxss/tp63F8aOau+KlnZektrG33MHE1Oy4ub3Mo6Ow1qeurrKuqqi5raqz7aahpu6ppaTasrKrsL2/zLKvq7zooJug5KukmaiutcXhqrG/5bOz2fizs8fpqaG97qamoqewptTWy9Xi7bfAyea4v8nsxsrS6rrCze6yr77kpZy216iipMGup523raWkxa6opLGstsfprK603aOlru+dmJvDpqey3rO20cW9wMLKqaepx6CgoLuinpaprKmfq6ijlsmppK3eqaurxK2lv+CqqNLxqKKrvbKxvt6wr6eTt7zI1bi60/S1tc/po6SuurOsxPatqbHZsrKwr7C2yO6rrKzIqq62r7GqtKukn6Cropy13aSkuOqqpbXktLPB5aOms+utqbLtsK6z17i1uMq3tbe/rKWiwZeVmraVkpOnn5yjzqqaquSusLHEr7bn2q2yutSysqWmq6K157eysci/vcDkrbCz2KCfmaGhnq3opqChwqalvPCipaWirKehsre7vdi2s8van5aUu6CclZesn52ts7rJ666zzOy2tLPHrqqoya6hx/WqpJ+jwcXIzdzj7fDCx9Hvs73h46eyxe+srrPMrbS8zrCtveOtsbSbqKPY65+gtteysbrfn6LD8Zueq9KurbLGqafG9KOmr9CvvNTJvb/H37S71vOtrsfvq6eo56Wjsd6ioKrnqqOo3q2rxO+cnKS0nZ+ct6WkpLO1wez5q6690cDC2vGusc/vrLC727Cry++yrbe3pqKdmbKzxuqzs7i/s7nQ8Kuuvt6opaO3sKqvzq6pvuqwtMPyqq/C8KurscCioqnJp6iqv6qqyO6moKLft7W746elrducobDjoZ+vt6Wg1++1rrXyqamw17O3xeDCy9Tct7TB66yvueSpra/IsLK657GyweGnpLDSpaiv4K6kqcSrqazNo6Wdp7KtqsesrMbrtr3I3KOnoKCjnrvvsqey3a2osuinoL3UsK/S8qiopKyinJ66naCo2amysOjBw7uuvb++1Z6en7efoKrep6SlvrGusc+usLbRsLS96K+u4velnMftr6qn06OgpLifnJearq/C4KOlrsekrLXXrrS/w7a8s6WtrdLoqKrD7aWrtuyjoqGanpyp2ZiSr/KjocLsmJebrqaortCopaPDsr3Q8q+zwti1ttverK7U8q60tLy1sKetpqO43qimq9u0t8zpq6686bavx9Wvqa7qs6+tv7Gzut+yusnwq7PD66+yr8mur8LxnJ+ct56dn6GjnpeQsa6w27asw/aqprTrpaex3aunwe+rp6vWq6elv7OzqqSwt7urvcC+uLS2va6rsLvkpKWsxa+svuKkqKrKrKvN8q+xzPW4u9TbsKmz5aimoK61r7TfwsrX7661xOeipLj2mp+pyaqhqM6yo7XrrrG8xK6vs8Csq7XOtLC90qSen66rsLXl2t3n7a+sw+Ooqrfuoae4866oq9Susrvmq7G906qsvaulpajZpqOpv6KpxPiup6/UtLvV5K62yuqqq7XPsLXJ5quus/Gmp7TOp52eoKWirbalp6Tbqqemt6Ckue6clavdopyRm6qkmJ6joZ6msK+3yMLFxrq0tq+xsbbE3K6ytbyqrbnQqrC0vKurs96mra++qqqvyaWopLGvrM3sq6rE9bCuuuyvrrDArbC/2a2xvtypqKStr62kpqmjsN+mnpWGp57JyLGiqtCwsKvZsLLE8q21zO+ts7fFqqrBxqqlor+1sK3is7bG562vrrywt77MpaCm2ayu3fOfnqfEpqiywKirq7e5xs+9sL7VsqeqteulqKK4rqqo8ry+xPWwr6nErK+w3aKjo6uxq6HJqqWknJufqMGjnqK9u77K3LnA1Ouyu8XWxMK96MnT1uu1t8bws7C1xKqmtM2ss7bkrKzS9qWnsuKln5yZpqG/2qSosbyqo6znsLPP9bm8vKa3ws7bu77FzLC31e2ioqGrpqO68KqmrM2rorbqrbDK7LCwwuqemZSamprD76KhnLCtqrS9r73U5bS5v8Wwqr/zoavY962yr9mtrayipJ3H5p6Zr+WoorrqnJqz7Kuxxtyxs77jr7CxsrK2tKukprTmr6y016yquuSwrqWepKOw5qKeos6lnpamoJjMpaOYjMupppywtq2r3bSxvfC6w9PcusHX4bOwpqmspJi1sq7D6ailu/GyrsDwqKa58aWgqdqtqMvto5ylyaCaob2joqHRtb7R76qzy96kpKXRoZ+bpqSjn9qtrbfZr66otammqc2krb3osLO7w7Grw/KfnaTHoqOqx8PM5O2uts7hq7jC9bu7uunJzt32tbXEtKqpt9Wuqq3NpKKbqq2ppKyjpLjrrqeluq6rscmnqsDvsrnG5Li/yOm1vsG4sbrE5rKw2fWno7XTpam06qKgqNmiorHqo56WmKSlp7ugn9TvpqOpvaqpoaqqqMLpqauqoLS+0eOvs975qa217Zmspa2uqqPSoZ/S8Z+hqNSfnaPRq6eeoaOnud2nqq2oubzN7KiltNauscHpq6yorrCtp9Omm5e7ppyWr6ylve6koKXLl5mn5qerwOqooqbYqqDBq7Oso5K8wszlr7a1x8HI1uuwqrDHnZu/76KdmcGjqs3qpqq/8KamqcmmoaCzpqOspqenrtCsqLDcsLTD7LW6vty3v8/woqCotKijp8Kpnp/QpaKt3qioysqlqa/fp6qwzrKws8qtrbXqpaa23aqksOizub3Ts7/e66mxq621u7/P3Ons9LG22/OsrLu3qKTL7qqluu2vq5qnsKK54aektt2qp6zDs7bB1K+71/Kns7u+sa6pt6etvemrqarJpqGWnaehtO6ioqLIoaDK8p6boMOinqHLpJ3C4Kylp8yuraqqtLXJ9K66xumsuLvLpa6zwqyprcCtrKqopaDPzKSho7Gqq7Hdsay0x7O2trWxu8rptcTh9Lu9vbuwtNLxqq2/5aOqrdCtrKbMqKax5KuhnKWlpKLQrq2sza2pzPOrsNL0q7TF2Kmmo62xq7jmrqirsrK1xOqvtbvwpqm46KOjsbekoaLRpqCcr52lqrulqb3xp6y50KmsrNCjpqa0rKfY6rSxv+O1s7fjr7PA5rKwwOypoZGeo56XmqSgnteqqqzgrqyuvLe7y+26v8jwtL3Tta6t0/OrqJ7PrKyz37K2vui1trrEy83b99Pa6fa4u8jqsrDR7K+tyuS0sLPSrbG75a6mo6OorMD2r7PB4LawtOqtu9nxqK3I8LSstOyppa7Ypaay36Sfmp6oqbDMpqmrw6Gfq9Oinp6ZqaSw062mqOCysM/3q62vv7K2xM2yvcbsu8HN3qqor9ienZuXrafE2a2ozvGpqaWrsLm37by/wLK0u8DRsrnc8q6ytsTGw9PwrbO/2aWinpugnpzCsrCsyrS2z+ewsbzzm5ql1aKilqapp6/dtrzDz7q8yt2nqrjarKKgrKyiodyup57Us7W886etwOmsn6Xbnp2746qklqaqq6/erKuy36+zwuWrsb3Uq6u76aamrc6rpbLno5y7866puvG0tLzStbK50a2mseKjnpqypqWi16asruG9vc3itLrD7be70O+uscLep6Cy9a6qoLGoqKzTuLvD58vFuLjW2uTRwb/Aybu6uOatrq3JsK+tvLS0uNywtMPdrbjB6KyxxvKrqazbq7C54quvsrarqMXprqKetLGmqNOlprLWsqqq3rS9yO6qqrnvqKi66auuut6rpqnBqKfB9rGuyeywt9Hnp6uz7KWpsuqko6jEq6idoLCj3PWtsbO4rrK33q21zPOttbzSs7zAz6241eq2s7nIt7HO8KypqdGhmqTnqqSgybu2uufAxNvnp6mmzZiXmayanJi+qKel07C0s+C8v8PQuLzE2KmirO6gobnioqGs2Ketp8+xssrttLPK452emY+ppbfjpaaouqmprd6rscfrsLbK6aWqt+6gmKTmoJ6duaakp6qjqK/ksbG94ba2tcC5tb/hqqemnqWnr+GvtcTdtr3L77m7wtO2urrIq6mjoqSgl8GrpqnRqaC27Li3tMa1tcnp0tzp+MDI3+6tsK+tnZ2nw6qmqsyus6/atLnD7qqttu6gq8ztpqarsaemrMmssrzatbu/1qm2yKWjp8HtqKqz1q2tyeutsLbKr6+tsLzE2fWxvM/voKGw16uor9CpqaCgrrTY7rCwsaSsr7bhq6XA66Wl0/SsnMnmsbGqrLa5v92ttMrYqrDC2qqy0fKnq7HLsK+qsra1sLmrq7Plrq2vsLKwqsWyusHjq6qdmbOxut2jmarkp6Ot1Kiiyei1utD3sLLI9Lu9yvSwrL/wqqDC3Z2ans2poKCzsrS1zLi7yNmtr8fAqai37KijpcyusLbsrbG63rG2xfCpoZ2opp6WkKibp6qkpLbjpqWmyK6nqtS0t8ztt7/Wz7OyseKtrKfOqqy48a+zwvW+wsDQqKiimaaem7efoaq7o5+pwqWfuvS2q6bAycnb8Nja3te3usHkp6+2z5+luOioqLvtra27866zrt6ysrC9qaypsK61t9KjoqrMqq241J+jqKKko8zQqaXB7KmouOSoqLDXqavC9KinuuXByMvdrbK925qmtdqmpqvNpKWiwKmmqsGqq7nRoqvM+aqnv+qrpqmfo53E7q6yva2xr7jTrLPT8qKnq7+nstL0qanE66+ko9irr7jop6ysvrC3wNSwt7zsqLG426KloammpKDFqJ+16rCnpc2ppqzVq6ahtLa4udaytMjst7awzK2iotuhpK7mnp+ozLWztca1vczluMLZ9qisttiuoqC0pqiq5rWxl4G0s7Gkqauz16ynq8ino6/Ps6uao6+rs9yoqK3SuL3N8bi8vtq4usSssK+z7LCzt+Gwp6/lt7nA6KepsLigl5OkoZah4Z6YnNyrqLrlta2s0MrL2PfP2NvysbK42q6zwfGop7TgpKes4LSxxvWyrbPBrLSuy6msvOStrLnfr6+/5ra0wN6upbO+pafP7KKf1+ysqLP1rrG1tbCyxua3ucPVwMPEr6Wmt7emp77Lqqi35rGqvuatoqe8rK2ks6ampqyprL/TrqfH9Jucmayoo5qtrrPA5aqyuMmvsbrGtb3K46+psuCtpKvosa6nrri9xeu6w9bqsrW/5KGirNynqKvWsKy98aCel6Kim67yoJik6J+dse6vqbTVtra+p6ipo7GgnKLYn5qavauoq960tbvyt7q94bO7yOaxsrnZraKw5aWbwd+uqqjDu7/O477B1OS1sK2ppaGhuKqmrNumqKLCqK6q2LK6vuO5wdPurrCsy6yqwuqtnpjCt66pyra4zeSos7XFl56mvqGeqsiioMTvrKimprKvwe+1sbLJyca8ua+ppKSjn5+2p6Sdo62psce0sbnVsrLN86WstsakqrSynJudwqShk8SqnrTwsqqqtqOZr+uwq7XTr6234KqrtNOutcLZtr3D4be41uaxqKG9r6vB5q6mxO+mo7Lxp6Ofqq6ryuuvr73ir7Lg3q+pqK2go6W1oqKjyK6twuKpsazHsrXD8bOxtditsKrAsay66bKxstqqra7Lp6enz7O41fGsqKivpqOepqmfp+iqpqrYpKCr5aaenbadm5m7pKKfzK6yvt2qr7/tpqepxqefo9Wmn5zBpqGfpqunpNuxsbzrrqiqv7Cey/CinKnSoJuUqLKxr6a5vcXSucHh7aitvOmlorPmoqCk16SkqdmlqbTjtr3Q36Gls9Gjnpy5nZWRrKOZk6Som5Sjq6rI56Kpye+uuNXDp6ex36qmpKC7vsHVzNDJ5tvZ6ua0r9btn5mpyaKdkp6sraXCr7fH6ry9v8ypp7jllp2w3ZSRp+Cjnpu8pZ2av6Kco9erqb3vrKqmsZ+tusqrs83opquy3Le20darq67ApqOr4qWjo8SmorvipaOkpqmnwfCenbbPpKSpqKeoq7ivrMDgq66xuqqopMCppqbTpqq27aOkwOqpobPoqqGeqa2vra2prsbnpKWqz62psdWpp8bmram83q2nseqoqZ+nrqbJ66ukstqtpqDOqKWaq6uordK4ucjktrq+17CyssmoqLfXq6m176WhxOqfm8frq6KUj6yfvNOuqJiYsKOn1qafmKmnoKfLt7C/7qm0xeigoaCsqajN9qqowdirqq7VqKedsq6uqb2jop+4qKa88KCbk5yknLLxo52Ula+nr9i2vOD4q6+u0K6xyOqtrbDWs7O85b6+0fDX2eLlrazP6qakmaiopbXbqqvW9Z6pv+ixtLvPr6PVpKKS0siqns/2pqKr3aCeqt+emqG8oJ2graqsueapp8LtsK2kv7Kuo6aspNT2op6x55+jte2inqLLqKOas6mrvterq8/0q6ensKaosb6in6Crp6ejxKyvtMeqpbr2qKWiy6Cly9uinJWdsKels7S2wdqussXio6yqvau0yu2prLbNqKfS+KmtvfGpq6O8paW+56GhpsetramftLCzv6ulw+q0r6Giubq04ay30vKytLrbqKzG6KOin6mpp67ZoZ6hvq2knqSxpqOrrqWj0KymnrCdnKzznZ6n4LGryPOrrbLJn6qz5qShtdWtpJ3Co6W4x6KlstOsp6Kip6Ct2KipvPCipKq+qZ/E7KShuuWtrr7curzCu7/Ez+Cwr7a4ra2xxLKyscvAw9r2ztPa3qusrcOioaS1pquxxaKq2/KkqLXmoaiy46SgkpKel+fvppOSn5+amrKgnaHNoKGo0a2ut96sr6/Tsa3RvLyz4vOsqr7Oq6KbvaOkxuqdoLzZoJ6euaOgueKqqq+6sqy0y7iyycOsqanTpKWnp6is1emopbrynZuq0qeloKSfo73hoJ+cpa6pvNuzr6W7tbrY6aqqwvCrsLXIsLLD46Kdqtimp7PWp6iltqmnnq2fobrWqauqtK2xwPGsra+/r6rV26eku7WvsNPzrrPO5KapqL+ho67Np6Or16inq9ajpaWktKzT7q+w1O2dmqPemqHA8KqepsimpaXMpaWmuqCbm5yinKOqpaSiramkq9Cenpq2p6jF7qiju/GppbPVrqve7qqgtLGnn8HHt7PH38DK1uW9xNTvt8HX9amrveCvqaGbztPb4Nbg4tezstLmra2qs7e5z8iwssjrrKrH5J+an6WkmqueopqcwKahn7qfmZSglZikyamuvd+tr7/brrfT17e6xry4sNHwqKfI86elo6eqqKTDnqCo0K+qvd6pqKKnsq22uK6pt9yqqK7gq6q5ta2isemjpqWZqabQtKegxPKiorTIp6irsbKwt8Kqqam6q6iz47ezsLOwq7TsqbPZ9Z2fsMSenpSYoZiUpqOkucqlpKuysau556uurbOoqbfppq3j2KesyvKmprGzoaq6vrG23O2yuMXAqqy3x6+wrLyqs9Hwp6mwva+40quwstHwqqmy8Kaprbuoo6C/pqieqq2mvt+kobqnqaHR5ausv+WkoLnxnZ6r2J6eq7aio7jmqKC15KmkoJuwqcvFqaSzpq2qs+y2t7ezsbK87a2vtcuno6HGr6G06b622e/AvrTHuLXe47q3zfi4tsvwsLSvr7K2r7empaGfoaCkzJ2XjJGZmpmsqKfQ86ekvOK1sbzorrKymaKqveGyr9D2rKy30bSwts2vrLPKopuUq6OivtmlpKCjqLTi1Kay3/aqp8PzqqXHw6mt1+2lp+H3sKfFwaunrayimJCgpJi58K+92e6ytLjjq7HL9K2zvNipoqCsq6aWnqmjutKfoqyupp3I3qOalqOcoMfppa6/76mrq76sp83nrKPE36aowqSiq9Xpqpyhn6ChvcWsrK7Msri+27K5yfSlprLTsKnY66+06vKlq+PYp6W316ixvsqkqKmrrq213ainzfCoo67Ts6qZp66qvuafoaOprKy25KOgt+uhn6S0pZyfmaqnlJKooK3RraKYoaigtdelo6bYr6ez666pp9Whn7b2np2s1KKfwNm/uMyn1tjf5Li73fGsr8bjs7O+8amqptqoq7vUoqWhyaKixdyhpaCqo6Pc2KaenKybnKnRop6w7KyqyPmqqLvvqqqz16qknKG1sa+vsa++1aipu+mbm6filJSw456Wm62moJ+Zpp+YmKymq9minaOso6auxLCroaWllcb2ppmz2bCn0fGosdLxlp7D8qSkqb+1stDhqqeloK6svpucotiso5iWnKKjrcWloaK8pKTN8qmloaeqrb70oaK04aSYmpannpyqqpiz4aKaoqOmo6CerKqvv7Cxud+sqr7rsKu8wbK24sGsrtnnpqOkt62oqaapq8Trqqqsr7a4weCzsrrIs6+2yKus2/WgnqngmJm40aaim5+rq8rlqam04LCp1OetqaGmtaK94qWin6GmocD1pqTD66Wen6OqoZawqqbV4aGbrdmrn5qbuL7k7dLa8vqutLi8rLTM3KyyxOOwsLHJqqetz6SsrLepqL3jrq2qpKymy+udoLfYmpm07quop7G2sLfLqaS+w6Ofm7aknZa6pqSlwLew4PO2ttTwp6jA8p6jxuebl5+1paPCraqbuMimnpmeo5qvzaWfopeopM6ymJSBs6qfruCorcrxmqewwKCftNKfp67Am6jn+rOtrLuvnY2gpKDb1Z+Top2qpaq2pKCl6KeinLqimrDsqqaknJ+nzeqdnbC+opubnqmnp+KkpbfmqKOnvrGwveiysK+9s7DG86qq26yorsypqqm91K6swOi3ur/SqK3E57a2u722u8PUwMHm6LCy2eiorMm7pKjK9p+jn6yhoLfOqKKZkq2spr6ztsSfu66rnK6fvM2fotr1qKS98auqvumpqL/XrKqrnaqSsNulnYyaq5+oxLetopzj6fDowMDB1aervvCloqjKra+43rG0tbmysKesqqqkvKywvOmiqrbVoqPN76+trc64uL3WtrOvtKqnpp2pnb/OpJ654pqhr8ilqLP1trW+57W2yLq2t7vTp6Kaq56cwuyppKjUqaGly6Ku4feXnMDkmrbO4ZWSkIqwopm+sqqx7rO+zbOtqZqQopiEnp2WvMCjquimsLbu1K6wx/Wfn8zrl5m486ShnqKmnZPMqKmfs6Oforimnpqgq6LGo6Camr2trKG5rrCzzrWx2PCyrrbJqaO+7Kmcss6poZWoq6iaoKelyKGyrbDet73L36+vw/S1tcztvsDc2LvP1bu3udvZs7K706Omx+Olpb/aq6uvtq2rv++qqJWfsam52ri42OWzu+nmrq7Ny6OlnKirp5y9qKWYkKGi4bClmLOippCTlbSoveLNy+n62eHez8TI7/mzr66iqaCWoq2qwui1sayxtbLO16qwuuywutvyq667yqysuNe+wLzbvMHA4bKwsq+1ssHPtavR87Suvemno7DjsbHA8K2wo7qztc3uqKrV8LOtzcKxqL3HubTFyKmk1fWiss7rnJ+imqmnt+ynk7bws6CexrCtqc65ud36xM7IrKSgutCklZWmpcDt16quwOCurMG8pKba6aGmteSrqbDooZ+u06mrq7qoqtbptLW+47i06/OuqbW1ravK7bi1tsK3uMnzrq3P4bm2qqetocTdqJmlsbq5uqytqaS2qam45bq54Pi3vtb3tb3i+bm+4um1sM2ytLSxwry5tberra60s7i83LGxyfOxreHzsK7Lzbmq5Oa2v+HOucLTsaywsauws9LktrSuobi1v96lprbpp5bU5rOz7viyqr6mwb/A0+Lq7eTY2+nkvrrN4r23vNHOw+f2xL3C0dHU6vjJ0Nvnyc/Y29HY4+7N0e74xcrV5MvJzevMydf0y8fg9dHQ0s/KycTfxsK1t8PBzPPKy8POua7D1b2yxOrLvNru0MfQ8c7T2vq0ssbbytPf7sjI1a/Kx7me6PDu6sXDt8S5ubHf0tHe3NbdxtmzvOH2ubfM+NLc3+fO6ff5wMHAncXEz7jW0tzhx8HT5LGyw+S6trepzMzp9MbF18DW0O32zcnc8c3G1OvJz9Xbur3K0c/M2MrZ1O/0x7C5tM/V57vT2O3evcHe+tDMx87Q0NHhzM/a7c3Py93AvM3hydTltMbN8NzW1erjwb24w9fX2PXHx9r6ysnVvcK9573b3uTf1NriydDZ6evGzNTZ0dvr99zg7PnJ0uHQxcnd9dff4a25t62oytDe6N/j5t0=";import*as yo from"../vendor/three.module.min.js";var Ro=ft(824913),dn=ft(732409),Ia=4.5,us=(t,e=3)=>new yo.Float32BufferAttribute(t,e);function Oo({veil:t=!1,coarse:e=!1,tips:o=!1,hairs:n=!1,loose:a=!1,down:i=!1,hand:d=!1,light:h=!1,inPlay:f=!1,middle:c=!1,foundation:x=null}={}){let p=C=>x?Array.from(x.getAttribute(C).array):[],r=p("position"),s=p("normal"),l=p("info"),k=x?Array.from(x.index.array):[],z=e?0:d?1.944:a?.684:o?.559:Ia,u=t?5:d?7:a?i?10:6:o?7:c?6:e||h?5:f?6:8,m=t?c?6:9:d?21:a?i?21:11:o?9:c?11:e?6:h?29:f?34:92,v=d?11.17:a?4.12:o?4.36:18.7,w=-z*Ee,O=!o&&!a&&!e,W=a&&!d,b=O?.462:W?.397:.381,y=O?.618:W?.668:.651,V=O?.771:W?.827:.849,B=(C,H,J,S,P,T,F)=>{let U=w*(O&&!n?Le(1,C):C)+Ne*J,G=$(U),ae=-L(U),ce=$(H),D=L(H),se=e?0:b,Y=e?1:y,re=e?1:V,fe=(se+Y*ce)*S,le=re*D*S;r.push(G*fe+ae*le,C,ae*fe-G*le);let Q=w*(D*((re-Y*Y/re)*ce-se*Y/re))/v,E=Mt(1-P*P)/Mt(1+Q*Q);s.push(E*(ce*G+D*ae*Y/re),P||E*Q,E*(ce*ae-D*G*Y/re)),l.push(T,F,0,J)};if(n)if(i&&a){let C=ft(770417);for(let H=0;H<229;H++){let J=r.length/3,S=H%2,P=C(0,Ee),T=C(-1.243,1.243),F=C(.364,.983),U=C(.018,.071),G=H>=137,ae=G?26:31,ce=H%7===1,D=G?C(.037,.134):ce?C(.234,.459):C(.048,.263),se=H%4<2?1:-1,Y=G?se>0?.958:.042:C(-.002,.998-D),re=G?C(.14,.496):C(.111,ce?.351:.518),fe=C(-2.1,2.1),le=C(1.37,2.945)*Ee;for(let Q=0;Q<=ae;Q++){let E=Q/ae,R=L(E*Ne),oe=L(le*E+P),_=R*(oe*U+.034*$(le*1.67*E+P)),ee=fe+T*(E*(G?.574:.21)+_),me=Y+(G?se:1)*D*E+_*.054,qe=(G?.894:.978)+re*(G?E:R)+_,ge=G?.841-.484*E:.568+.294*R;B(me,ee,S,qe,0,F*ge,L(P)),l[l.length-1]=2+S,Q&&k.push(J+Q-1,J+Q)}}for(let H of[-1,1])for(let J=0;J<15;J++){let S=J*2.39996+H*.491,P=C(.333,.928),T=S+C(-1.461,1.461),F=C(-2.41,2.415),U=C(.103,.392),G=C(.257,.412),ae=.391*C(.459,1.116),ce=C(0,Ee);for(let D=0;D<10;D++){let se=r.length/3,Y=12,re=D===0,fe=C(.062,.172),le=C(.352,.995),Q=C(0,Ee),E=C(-.985,.875),R=C(.51,.975)*.105,oe=C(-.182,.182)+S,_=P+C(-.115,.076),ee=re?ae*1.513:ae*C(.738,1.242),me=C(1.955,3.431)*Ee;for(let qe=0;qe<=Y;qe++){let ge=qe/Y,Ce=L(ge*Ne),Oe=T+F*ge,be=ge*(1.75-ge),j=R*Ce*(.571*L(me*ge+Q)+.513*L(25*ge+ce)+.51*$(9*ge+ce)),N=be*U+.153*Ce*L(8*ge+ce)+j,q=H>0?1:0,M=_*$(oe)+N*$(Oe)+j+ge*fe*$(Q+ge*2),he=q+H*(ge*(G+ee)-G+.047*Ce*L(8*ge+ce)+j)*.159,ue=_*L(oe)+N*L(Oe)-j*.834+ge*fe*L(Q+ge*2);r.push(M,he,ue),s.push($(Oe)*ge,H*(1-ge),L(Oe)*ge),l.push(le*(.591+.497*Ce)*(1-.336*ge),E,0,4),qe&&k.push(se+qe-1,se+qe)}}}}else if(!o&&!a){let C=ft(c?314717:i?871647:195277),H=c?h?6:14:h?19:i?126:f?32:108;for(let P=0;P<H;P++){let T=P%2,F=P<H*.149,U=P>H*(c?.724:.703),G=r.length/3,ae=C(0,Ee),ce=C(-1.743,1.743),D=U?C(.011,.096):C(.031,.128),se=F?C(.852,.933):C(.023,.957),Y=F?1-se+(i?.009:.013):U?Le(1-se,C(.058,c?.2197:f?.127:.195)):Le(1-se,C(.041,c?.173:f?.088:.147)),re=i?U?C(.062,.199):C(.095,.444):U?C(.059,.289):C(.238,c?1.183:f?.866:.944),fe=C(.4,2.7),le=C(f?1.114:2.3,f?2.211:3.8)*Ee,Q=c?6:i?U?23:16:f?h?4:U?10:6:28;for(let E=0;E<=Q;E++){let R=E/Q,oe=se+Y*R,_=L(R*Ne),ee=D*_*(f?.392:1.149),me=.938+re*_+.071*L(R*7+ae)+ee*($(R*le+ae)+.38*$(R*le*1.716+ae)),qe=ce+(U?R*.753:_*(.24*$(R*fe*Ne+ae)+ee*1.63*$(R*le+ae)));B(oe,qe,T,me,0,.157+_*.825,L(ae)),l[l.length-2]=1.194*ee*(L(R*le+ae)+.532*L(R*29+ae)),E&&k.push(G+E-1,G+E)}}if(i){let P=ft(714886);for(let T=0;T<16;T++){let F=T*2.39996,U=P(.189,.846),G=F+P(-1.36,1.36),ae=P(-2.56,1.59),ce=P(.164,.509),D=P(.768,1.02)*1.189,se=P(0,Ee),Y=P(-.728,.584),re=P(.034,.096),fe=P(9,20);for(let le=0;le<7;le++){let Q=r.length/3,E=13,R=P(0,Ee),oe=le===0,_=P(.086,.207),ee=F+P(-.236,.236),me=U+P(-.096,.163),qe=P(.086,.247),ge=P(.056,.124),Ce=D*(oe?1.322:P(.633,1.171)),Oe=ie(Y+P(-.546,.646),-.974,.977),be=P(.447,.914);for(let j=0;j<=E;j++){let N=j/E,q=N*(1.827-N),M=L(N*Ne),he=G+ae*N,ue=R+N*fe,Z=M*(re*L(N*23+se)+ge*$(ue)+.022*$(2*ue+R)),I=q*ce+.143*M*L(N*8+se)+Z,ne=$(ee)*me+$(he)*I+N*_*$(R+N*2.66)+Z,A=L(ee)*me+L(he)*I+N*_*L(R+N*2.66)-Z*.757;r.push(ne,1,A),s.push($(he)*N,1-N,L(he)*N),l.push(be*(.762+.376*M-.411*N),Oe,N*(qe+Ce)-qe+Z,0),j&&k.push(Q+j-1,Q+j)}}}for(let T=3;T<l.length;T+=4)l[T]+=2}let J=c?2:h?6:i?0:f?11:74,S=f?6:21;for(let P=0;P<J;P++){let T=C(0,Ee),F=C(.041,.89),U=C(.718,1.45),G=$(T)*F,ae=L(T)*F,ce=T+C(-1.06,1.06),D=C(0,Ee),se=C(-2.72,1.95),Y=r.length/3,re=C(1.9,3.23)*Ee;for(let fe=0;fe<=S;fe++){let le=fe/S,Q=L(le*Ne),E=le*se+ce,R=Q*(.078*L(le*re+D)+.04*$(le*28+D)),oe=le*(.463*U+.268*Q)+R;r.push(G+$(E)*oe,1,ae+L(E)*oe),s.push($(E)*le,1-le,L(E)*le),l.push((.458+.441*Q)*(1-.575*le),L(D),-.167+le*U+Q*.392+R,0),fe&&k.push(Y+fe-1,Y+fe)}}}else{let C=f&&a&&!d,H=d?55:a?21:46;for(let J=0;J<H;J++){let S=J%2,P=J<H*.293,T=J>H*.67,F=r.length/3,U=Ro(0,Ee),G=Ro(-1.738,1.738),ae=Ro(.126,T?.421:o?.536:d?.691:.517),ce=P?Ro(.72,.98):Ro(.021,.872),D=P?1-ce+(o?Ro(.033,.102):Ro(.026,.083)):T?Le(1.01-ce,Ro(.169,.359)):Le(a&&!d?1.036-ce:2,Ro(.092,.259)),se=C?4:d?9:a?7:11;for(let Y=0;Y<=se;Y++){let re=C?Qt(Y*7/se)/7:Y/se,fe=ce+D*re,le=L(re*Ne),Q=.994+ae*le+.058*L(re*9+U)+.031*L(re*16+U*.67),E=G+(T?re*.348:.332*L(re*4+U)+.189*L(8.3*re+U));B(fe,E,S,Q,0,.14+le*.86,L(U)),Y&&k.push(F+Y-1,F+Y)}}if(o){let J=ft(372656);for(let S=0;S<30;S++){let P=r.length/3,T=S*2.39996+J(-.53,.53),F=J(.037,.216),U=J(.226,.519),G=J(0,Ee),ae=J(.24,.747),ce=J(-.57,.57),D=J(-.8,.59);for(let se=0;se<=7;se++){let Y=se/7,re=L(Y*Ne),fe=.051*L(G+12*Y),le=F+(U-F)*Y+re*fe,Q=.874+ae*re+.11*L(G+Y*12)+fe,E=T+ce*Y+re*(.11*$(13*Y+G)+fe);r.push(Q*$(E),le,Q*L(E)),s.push($(E),.39,L(E)),l.push(.13+re*1.014,D,0,0),se&&k.push(P+se-1,P+se)}}}if(o||a){let J=o?72:d?48:22,S=C?3:o?11:d?8:4;for(let P=0;P<J;P++){let T=dn(0,Ee),F=.822*Mt(dn()),U=$(T)*F,G=L(T)*F,ae=T+dn(-1.38,1.38),ce=a&&P%2?-1:1,D=ce<0?0:1,se=dn(.322,o?.995:1.223),Y=dn(-.323,.312),re=dn(-1.4,1.412),fe=dn(0,Ee),le=r.length/3;for(let Q=0;Q<=S;Q++){let E=C?Qt(Q*4/S)/4:Q/S,R=L(E*Ne),oe=ae+re*E,_=o?se*E*.496+Y*R+.072*L(9.92*E+fe)*R:se*E*.389+Y*R+.063*L(12*E+fe),ee=D+ce*(o?-.016+E*.211*se+.044*R-.024*E*E+.012*L(E*10.77+fe)*R:d?-.009+E*.131*se+.026*R-.018*E*E:-.047+E*.159*se+.042*R-.039*E*E);r.push(U+$(oe)*_,ee,G+L(oe)*_),s.push($(oe)*E,ce*(1-E),L(oe)*E),l.push((.511+.451*R)*(1-.501*E),L(fe),0,0),Q&&k.push(le+Q-1,le+Q)}}}}else for(let C=0;C<(e?1:2);C++){let H=r.length/3,J=a?2:0,S=Math.acos(-b/y),P=e?u:u+1;for(let T=-J;T<=m+2;T++){let F=T<0||T>m,U=ie(T/m),G=W?1-.076*K(.898,1,U)-.047*K(.904,1,1-U):1-.031*K(.89,1,U),ae=F?T===-1||T===m+1?o?.886:a&&!d?.776:.759:.001:G,ce=F?(T>0?1:-1)*(ae>.1?o?.117:d?.082:a?.081:.382:o?.221:d?.128:a?.13:.606)/v:0;for(let D=0;D<P;D++){let se=e?Ee*D/u:S*(2*D/u-1);if(B(U+ce,se,C,ae,F?Math.sign(T)*(ae>.1?.73:1):0,$(se),L(se)),T<=m+1&&D<u){let Y=H+(T+J)*P+D,re=H+(T+J)*P+(D+1)%P;w<0?k.push(Y,re,re+P,Y,re+P,Y+P):k.push(Y,re,Y+P,Y+P,re,re+P)}}}}let g=new yo.InstancedBufferGeometry;return g.setAttribute("position",us(r)),g.setAttribute("normal",us(s)),g.setAttribute("info",us(l,4)),g.setIndex(k),g}function Aa(){let t=[],e=[],o=[];for(let i=0;i<6;i++)for(let d=-1;d<=1;d++){t.push(d,Le(1,i*.2),d===0?1:.03),e.push(0,0,0,0);let h=3*i+d+1;i<5&&d<1&&o.push(h,h+1,h+3,h+3,h+1,h+4)}let n=t.length/3;t.push(0,1,0),e.push(0,0,.59,0),o.push(n-3,n-2,n,n-2,n-1,n);let a=new yo.InstancedBufferGeometry;return a.setAttribute("position",us(t)),a.setAttribute("info",us(e,4)),a.setIndex(o),a}var b1=`
attribute vec4 info;
#ifdef CAST
vec3 vWorld,vNormal,vColour,vState,vAxis,vRound;
vec4 vWool;
#else
varying vec3 vWorld,vNormal,vColour;
varying vec4 vWool;
varying vec3 vState;
varying vec3 vAxis,vRound;
#endif
// Specialise per draw in the garden and keep the sample together.
#ifdef STRAND
  const int uPly=STRAND;
  const bool uFlyaways=HAIR_MODE,uVeil=VEIL_MODE;
#else
  uniform int uPly;
  uniform bool uFlyaways,uVeil;
#endif
#ifdef STRAND
  uniform float uClock;
  const float uStudio=0.;
#else
  uniform float uClock,uStudio;
#endif
uniform vec3 uSun;
vec3 rotateQ(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
attribute vec4 root,tip,seed;
attribute vec4 repose,bank;
#ifndef CAST
attribute vec4 guest,dome;
varying vec2 vBank;
varying float vOpen;
#endif
uniform vec4 uBar;
uniform vec4 uLifts;
uniform vec2 uFeet,uKnife;
uniform vec3 uSole[4];
uniform vec3 uPaw,uHill[3],uMuzzle,uBrush[2];
uniform vec2 uSpill[3];
uniform float uStill,uZoom;
// The same rolling contact that shades the baize, from heel to toe.
float pressFoot(vec2 p,vec3 a,vec3 b){
  vec2 d=b.xz-a.xz;
  float inv=1./max(.0004,dot(d,d));
  float t=dot(p-a.xz,d)*inv;
  vec2 e=p-mix(a.xz,b.xz,clamp(t,0.,1.));
  float edge=dot(e,d);
  float dist=dot(e,e)+(uPly<3?1.047:1.826)*edge*edge*inv;
  float y=mix(a.y,b.y,clamp(t,-.386,1.386));
  return max(0.,y-.0126)+(uPly<3?.651*smoothstep(.0155,.055,dist):.242*smoothstep(.01581,.0348,dist));
}
// Follow each wheel below its axle then roll over the leading lip.
// A long lock has enough free length to take the wider shoulder.
float underside(vec2 at,bool tall){
  vec2 delta=at-uBar.xy;
  vec2 local=vec2(dot(vec2(uBar.w,-uBar.z),delta),dot(uBar.zw,delta));
  vec2 gap=abs(abs(local+vec2(0.,${Wt.offset}))-vec2(.283,${Wt.radius}));
  float f=max(.0,gap.y-.004);
  float tread=f*f*(3.71+64.61*f*f);
  float plate=max(abs(local.x)-.281,abs(local.y)-.33);
  float box=abs(local.y+.443);
  if(tall){
    tread+=.566*smoothstep(.113,.234,f)+.632*smoothstep(.058,.158,gap.x);
    box=max(abs(local.x)-.201,box-.121);
    return min(tread,.05+.639*smoothstep(.0,.174,min(plate,box)));
  }
  tread+=.243*smoothstep(.06,.115,gap.x);
  box=max(abs(local.x)-.196,box-.123);
  return min(tread,.053+.233*smoothstep(.0,.109,min(plate,box)));
}
float bothFeet(vec2 at){
  return min(pressFoot(at,uSole[0],uSole[1]),pressFoot(at,uSole[2],uSole[3]));
}
// For a sleeping clipping only the section under the rubber yields.
void rollOver(inout vec3 p,inout vec3 N,float height,float amount){
  float limitY=underside(p.xz,false);
  if(uPly==4)limitY=min(limitY,bothFeet(p.xz));
  float u=mix(1.,min(1.,limitY/height),amount);
  // At toe-off the rounded end dips further into the stitched sole.
  float bed=uPly==4?.0112:.0067;
  p.y=(p.y+bed)*u-bed;
  N.y/=max(.189,u);
}
// Only the fine ends can reach beyond the contact made by the
// curved centre of a clipping. Let them brush the rolling tread and
// tuck along the two drums rather than cutting the whole curl short.
// x measures distance along the axle, yz span its circular section.
vec3 feather(vec3 p,float halfLength,float radius){
  float along=halfLength-abs(p.x),across=dot(p.yz,p.yz);
  if(along<=0.||across>=radius*radius)return vec3(0.);
  float r=sqrt(across),gap=radius-r;
  if(along<gap)return vec3(sign(p.x)*along,0.,0.);
  return vec3(.0,p.yz*(gap/max(.0001,r)));
}
void soften(inout vec3 p){
  vec2 delta=p.xz-uBar.xy;
  if(dot(delta,delta)>.335||p.y<0.||p.y>.481)return;
  vec2 side=vec2(uBar.w,-uBar.z);
  vec2 local=vec2(dot(side,delta),dot(uBar.zw,delta));
  if(p.y<.273&&abs(local.x)>.223){
    vec2 pair=local.x<0.?uLifts.xy:uLifts.zw;
    float lift=local.y<0.?pair.x:pair.y;
    float height=1.-lift*${On};
    vec2 axis=local+vec2(0.,${Wt.offset})-sign(local)*vec2(.283,${Wt.radius});
    vec3 shift=feather(vec3(axis.x,(p.y-lift)/height-.12,axis.y),.0546,.12047);
    p.xz+=side*shift.x+uBar.zw*shift.z;
    p.y+=shift.y*height;
  }else if(p.y>.204&&dot(delta,delta)<.034){
    vec3 shift=feather(vec3(p.y-.323,delta),.1126,.1834);
    shift+=feather(vec3(p.y+shift.x-.455,delta+shift.yz),.0206,.0688);
    p.xz+=shift.yz;
    p.y+=shift.x;
  }
}
// Four slivers of dyed fleece, with dark fibres showing between them.
vec3 colour(float n){
  return n<.314?vec3(.445,.468,.247):n<.563?vec3(.312,.396,.156):
    n<.775?vec3(.14,.273,.153):vec3(.352,.419,.162);
}
void main(){
  float t=position.y;
  #ifndef CAST
    vBank=vec2(0.);vOpen=.79;
  #endif
  vec3 p,N;
  vAxis=vec3(position.x,position.z,t);
  vRound=normal;
  if(uPly==4){
    vec4 centre=root,spin=tip,palette=seed;
    #ifdef ARCH
      float bow=.033+.814*palette.w;
      float s=t*3.14159;
      vec3 tangent=rotateQ(spin,vec3(bow*3.14159*cos(s),4.42*palette.z,0.));
      vec3 edge=cross(uSun,tangent);
      float width=(uStudio>.5?.735:smoothstep(.062,.133,centre.y))*(1.127-.216*abs(t-.5));
      vec3 ring=rotateQ(spin,vec3(bow*sin(s),(t-.5)*4.42*palette.z,0.));
      p=centre.xyz+centre.w*(ring+edge*inversesqrt(.001+dot(edge,edge))*position.x*width);
      N=uSun;
    #else
    vec3 l=vec3(position.x+(.033+.814*palette.w)*sin(3.14159*t),(t-.5)*4.42+info.z,position.z);
    // The longer shreds in the handful are already held at an angle.
    // Add only a little kink and the loose tooth of the shears.
    vec3 n=normal;
    float heapHeight=0.;
    if(palette.x>=2.){
      float turn=palette.w*37.9;
      // The compacted scrap has progressively opened up at both ends.
      float change=.42*(palette.z-2.484)+.116*cos(turn+6.577*t);
      float a=-6.283*(t-.5)*change+.183*sin(turn+9.946*t);
      mat2 texelFrame=mat2(cos(a),-sin(a),sin(a),cos(a));
      n.xz=texelFrame*n.xz;
      l.xz=texelFrame*position.xz;
      l.x+=(.033+.814*palette.w)*sin(3.14159*t);
      float wave=sin(6.283*t);
      float crown=sin(3.14159*t);
      l.z+=.177*wave+.166*crown*cos(turn+t*3.14159);
      l.x+=.082*wave*cos(turn);
      float blunt=smoothstep(.437,.5,abs(t-.5));
      l.y+=.078*blunt*sin(turn+dot(l.xz,vec2(7.13,4.67)))/palette.z;
      if(uFlyaways){
        l+=.057*vec3(sin(29.41*t+turn+info.y*4.72),cos(35.*t+info.y),cos(17.2*t+turn+info.x));
      }
      n.y-=n.x*(.033+.814*palette.w)*.71*cos(3.14159*t)/palette.z+
        n.z*(.306*cos(6.283*t)+.139*cos(turn+6.283*t))/palette.z;
      heapHeight=1.944+change;
    }
    if(palette.x<2.){
      // Let each ply keep a little of the original pitch. On leaving
      // the shears both ends unwind, exposing the slanted cross-section.
      float revolutions=(.211+.814*palette.z-.054*palette.w)*(uStudio>.5?.771:1.);
      float turnAtT=(t-.5)*(revolutions-.684)+.0214*sin(6.283*t);
      float a=turnAtT*6.283185;
      mat2 frame=mat2(cos(a),sin(a),-sin(a),cos(a));
      n.xz=frame*n.xz;
      n.y*=revolutions/.684;
      l.xz=frame*position.xz;
      float lift=(.033+.814*palette.w);
      float curve=lift*sin(3.14159*t);
      float blunt=smoothstep(.346,.492,abs(t-.5));
      float turn=8.119*palette.w;
      float grain=.191*cos(turn+dot(position.xz,vec2(5.87,3.12)));
      // Carry a section perpendicular to the curve, including the
      // lint past the ends. A shear here turned the tips of the
      // steeper curls into flat blades whenever they rolled over.
      float rake=blunt*(.196*l.x*sin(turn)+.219*l.z*cos(turn)+grain*0.6670);
      float tooth=sin(turn+dot(position.xz,vec2(12.361,7.21))+t*11.35)+.613*cos(turn+dot(position.xz,vec2(6.3,-11.511)));
      rake+=0.0540*tooth*blunt;
      l.xz*=1.+grain*.258+blunt*(.041*tooth-.032);
      float grade=lift*.71077*cos(3.14159*t)/palette.z;
      vec2 tilt=vec2(1.,grade)*inversesqrt(1.+grade*grade);
      mat2 section=mat2(tilt.x,-tilt.y,tilt.y,tilt.x);
      vec2 edge=section*vec2(l.x,rake);
      l.xy+=vec2(curve+edge.x-l.x,edge.y/palette.z);
      n.xy=section*vec2(n.x,n.y/palette.z);
      if(uFlyaways){
        l+=.025*vec3(sin(17.*t+turn+info.y*4.),cos(33.*t+info.y),cos(11.1*t+turn+info.x));
      }
    }
    p=centre.xyz+rotateQ(spin,l*centre.w*vec3(1.,palette.z,1.));
    N=rotateQ(spin,n);
    if(palette.x<2.&&uStudio<.5&&centre.y<.144){
      vec2 away=centre.xz-uBar.xy;
      if(dot(away,away)<.58||dot(centre.xz-uFeet,centre.xz-uFeet)<.524){
        float depth=abs(1.-2.*dot(spin.xz,spin.xz))*2.21*palette.z;
        float h=max(p.y+.0091,centre.y+.008+centre.w*(2.27+depth));
        rollOver(p,N,h,1.-smoothstep(.104,.144,centre.y));
      }
    }
    if(uFlyaways&&palette.x>=0.&&palette.x<2.&&uStudio<.5)soften(p);
    vColour=colour(palette.x)*palette.y;
    float flying=smoothstep(.024,.17,centre.y);
    float area=centre.w*projectionMatrix[1][1]/max(.01,distance(centre.xyz,cameraPosition));
    if(uStudio<.5){
      float close=smoothstep(.017,.094,area);
      vec3 shade=mix(vColour,vec3(.588-.081*close,.633-.023*close,.279+.01*close),.516-.166*close);
      vec3 air=vColour*vec3(.88,.873,.719)+vec3(.103,.082,.038)*close;
      vColour=mix(shade,air,flying);
    }
    #ifndef CAST
      if(uStudio<.5&&palette.x>=.0&&palette.x<1.){
        // Light travels through the loose plies of a snip. A short
        // scrap high over the tips has no dark backing to absorb it.
        vBank.x=smoothstep(.144,.449,centre.y);
        vBank.y=1.-smoothstep(0.18,.594,palette.x);
        vRound=vec3(centre.xz,1.-smoothstep(.019,.133,centre.y));
      }else vRound=vec3(0.);
    #endif
    if(palette.x<0.)vColour=vec3(.407,.245,.121)*palette.y;
    if(palette.x>=2.){
      // Interpolate the light between the free and buried ends.
      float pigment=.19+.237*(floor(palette.x)-2.);
      float light=palette.y+(fract(palette.x)-.5)*(2.*clamp(t,0.,1.)-1.);
      vColour=colour(pigment)*light;
    }
    vState=vec3(.55+.39*flying,smoothstep(.466,.554,abs(t-.5)),(heapHeight>0.?palette.w+2.:min(1.982,palette.w*.648)));
    vWool=vec4(info.xy,t*(heapHeight>0.?heapHeight:.211+.814*palette.z-.054*palette.w),info.w);

    #ifndef CAST
      vOpen=smoothstep(.006,.039,area);
    #endif
    if(uFlyaways&&info.w>1.5){
      vWool.x*=smoothstep(.012,.038,area)*(1.+smoothstep(.047,.119,area)*0.6500);
    }
    #endif
  }else{
    vec2 q=root.xy;
    float h=root.z;
    float restHeight=repose.x;
    float rad=root.w;
    float a=seed.x;
    float flow=uClock*(1.-uStill);
    float curl=tip.z;
    float flop=tip.w;
    vec2 d=tip.xy;
    // A little more twist in a tall strand. Keep the number of turns
    // independent of bending and LOD. Cover the last fifth more loosely,
    // where the tangent turns down towards the ground.
    float lay=clamp(.966+2.162*(restHeight-.34)-9.17*(rad-.022)+.124*(seed.z-.5),uStudio>.5?.748:.67,uStudio>.5?1.172:1.227);
    float lock=fract(seed.y*12.34+seed.z*3.61);
    // Half a revolution of each of the two plies contributes a rib.
    // There are about nine visible ribs on an uncut lock.
    float run=clamp(flop/restHeight,0.,.546);
    float t1=min(t,1.);
    float st=uFlyaways?t:t1;
    float tension=uStudio>.5?.009+.018*run+.026*lock*st:.367*(lock-.431)+.31*(seed.z-.468);
    float turnsAtT=4.5*lay*(uStudio>.5?1.51867:1.0433)*st*(1.+tension*(1.-st));
    float tail=smoothstep(.584+.157*lock,1.,t);
    turnsAtT-=tail*(.005+.067*seed.z);
    float dist=length(q-cameraPosition.xz)*uZoom;
    float edge=smoothstep(2.382,2.573,dist+.141*(seed.y-.5));
    edge+=smoothstep(3.751,3.975,dist-.768*seed.y);
    float along=dot(q-uBar.xy,uBar.zw);
    vec2 ahead=uBar.xy+uBar.zw*clamp(along,-.532,.289);
    vec2 reach=q-ahead;
    // A tuft may lean toward the cutter while its root is outside the
    // track. Test the tip as well before it enters a wheel or the box.
    vec2 crook=repose.yz;
    float forward=.079*mix(.289,1.,smoothstep(-.833,-.261,along))*smoothstep(.104,.394,run);
    vec2 tipQ=q+d*mix(.572,.762,smoothstep(-.862,-.453,along))-uBar.xy+crook*(forward/max(.039,length(crook)));
    vec2 nearTip=tipQ-uBar.zw*clamp(dot(tipQ,uBar.zw),-.545,.278);
    // Leave space for the outboard wheels. Yarns just beyond the steel
    // are caught by a tyre, turned outwards and allowed to spring back.
    float blade=smoothstep(.09,.465,along);
    float elbow=smoothstep(-.624,-.123,along);
    float sideRange=mix(mix(.669,.657,elbow),.646,blade);
    float touch=1.-smoothstep(mix(.337,.278,blade),sideRange,min(length(reach),length(nearTip)));
    // Air spills past the lip. Some of the longer crooks are lifted
    // out of the surrounding pile just before they bend away.
    float puff=0.;
    if(uPly<3&&uKnife.y>0.){
      float wake=length(q-uBar.xy)-max(.421,uKnife.x);
      float face=smoothstep(-.037,0.48,along);
      float lift=smoothstep(-.08,.19,wake)*(1.-smoothstep(.191,0.62,wake));
      float hollow=smoothstep(.398,.837,.54*seed.z+.46*lock);
      puff=uKnife.y*lift*face*(.084+.814*hollow);
      touch*=1.-puff*.588;
    }
    vec2 foot=q-uFeet;
    float feet=1.-smoothstep(0.16,.646,min(length(foot),length(foot+d*.683)));
    // A lock trampled in the last step still carries the earlier load.
    feet=max(feet,bank.w);
    float face=smoothstep(.207,.447,along);
    touch*=1.-.251*face;
    touch*=mix(.979,1.,smoothstep(-.606,.139,along));
    float tailgate=1.-smoothstep(-.427,-.149,along);
    touch*=1.-.271*tailgate*smoothstep(.221,.623,abs(dot(q-uBar.xy,vec2(uBar.w,-uBar.z))));
    float press=max(feet,touch);
    vec2 close=q-uPaw.xy;
    // A softer nest under the kitten. The chin brushes its way through
    // the top few centimetres while the lower wool still hides the bib.
    float paw=0.,brush=0.,buried=0.,sunk=0.;
    vec2 scatter=vec2(0.);
    if(dot(close,close)<.623&&uPaw.z>.0){
      paw=.211*uPaw.z*(1.-smoothstep(.108,.271,min(length(close),length(close+d*.831))));
      vec2 whisker=q-uMuzzle.xz;
      // Keep the wool pressed just below the kitten's chin, where the
      // front paws have been resting. Catch a locked curl leaning back
      // towards its own root as well as a straight piece leaning out.
      float strand=clamp(-dot(d,whisker)/max(.0001,dot(d,d)),0.,1.);
      float faceRoom=1.-smoothstep(.219,.411,length(whisker+d*strand));
      brush=faceRoom*(1.-smoothstep(.336,.492,uMuzzle.y))*min(1.,uPaw.z*2.);
      scatter=close/max(.108,length(close))*paw;
      // Let the last white tuft of the tail poke through the pile.
      vec2 tip=q+d*.71-uBrush[1].xz;
      float flick=(1.-smoothstep(.029,.138,length(tip)))*
         (1.-smoothstep(.327,.49,uBrush[1].y));
      scatter+=.392*flick*tip/max(.063,length(tip));
      paw=max(paw,.338*flick);
    }
    for(int i=0;i<3;i++){
      vec2 rim=q-uHill[i].xy;
      float force=uHill[i].z;
      if(force<.003||dot(rim,rim)>1.96)continue;
      // The loosened soil is thrown out on the side where the
      // forepaws hook over the rim. Keep its depression after he dives.
      vec2 advance=rim-uSpill[i];
      vec2 path=uSpill[i]/.308;
      vec2 endPoint=rim+d*.78;
      // The collapsed earth forms a short tongue under the paws.
      // Lower those crowns and leave a bank at the sides of the hole.
      vec2 channel=rim-path*clamp(dot(rim,path),0.,.409);
      vec2 crossing=endPoint-path*clamp(dot(endPoint,path),0.,.409);
      float border=min(length(channel),length(crossing));
      float lip=min(length(advance),length(advance+d*.81));
      float band=min(min(length(rim),length(rim+d*.791)),lip+.132);
      float nest=force*(1.-smoothstep(.246,.464,band));
      buried=max(buried,force*(1.-smoothstep(.207,.243,length(rim))));
      vec2 tilt=vec2(-rim.y,rim.x);
      scatter+=(rim*(.247+.226*seed.z)+tilt*(seed.y-.387)*.812)/max(.239,length(rim))*nest;
      nest*=.634+.209*seed.y;
      nest=max(nest,force*(.817+.233*seed.y)*(1.-smoothstep(.166,.48,border)));
      paw=max(paw,nest);
      sunk=max(sunk,nest);
    }
    float alive=smoothstep(0.,.08,seed.w-uClock+.08);
    if(uPly==3){
      float cover=1.-smoothstep(repose.w,repose.w+.08,uClock);
      alive=(1.-alive)*cover*(1.-smoothstep(2.644,3.61,dist));
      h=.039+.095*smoothstep(.143,.834,seed.z)+.049*lock+.014*cos(seed.x*3.812);
      if(uStudio<.5){
        float high=.612*seed.z+.388*lock;
        h=.026+.059*smoothstep(.146,.889,high)+.007*sin(seed.x*4.616);
      }
      // Follow the lower envelope of each tyre and the underside of
      // the deck. This compression is applied after the shear and the
      // loose fibres, so a fresh tuft will lie under a turning wheel.
      h*=1.-.719*(1.-smoothstep(.13,.343,length(foot)));
      rad*=uStudio>.5?.831+.157*lock:.77;
      if(uStudio>.5){
        d=d*.153+h*.263*vec2(cos(seed.x*3.967),sin(seed.x*3.967));
        curl*=.617;
      }
      else{
        d=(d*.91+.213*vec2(cos(seed.x),sin(seed.x)))*h;
        curl*=.151;
      }
      flop=0.;
      press=0.;touch=0.;feet=0.;
      edge=0.;
    }
    vec2 lateral=vec2(-repose.z,repose.y)/max(.036,length(repose.yz));
    vec2 breeze=(1.-uStill)*vec2(.009,.006)*sin(q.x*3.6+q.y*3.1+flow*1.18+a*.22);
    if(uPly==3&&uStudio<.5)breeze*=.084;
    // A broad contact patch. A direction normalised all the way to
    // the centre flips on a pivot as the bag or shoe passes over a root.
    vec2 bend=(reach/max(.249,length(reach)))*touch+(foot/max(.228,length(foot)))*feet*.427;
    bend+=scatter*.914;
    bend/=max(1.,length(bend)*1.081);
    d*=1.-max(press*.856,paw*(.627-.51*sunk));
    d+=bend*h*.741+breeze;
    vec2 limit=vec2(3.536,3.686)-.103*smoothstep(.096,.664,max(press,paw));
    h=mix(h,min(h,max(.062,uMuzzle.y-.041)),brush);
    paw*=1.-.851*brush;
    h*=1.-max(paw*.711,press*mix(mix(.876,.781,elbow),.523,smoothstep(.143,.53,along)));
    press=max(paw,press);
    flop*=1.-press*(.92-.559*sunk);
    // The front edge first combs the pile outwards. In the last hand's
    // breadth the draught under the deck catches the ends, turns them
    // back and draws them into the mouth. Always cut at the mask's root.
    vec2 drawIn=vec2(0.);
    float stoop=0.,feed=0.;
    if(uPly!=3&&uKnife.y>0.&&abs(along)<.94){
      vec2 away=q-uBar.xy;
      float throat=1.-smoothstep(uKnife.x-.012,uKnife.x+.153+.125*seed.y,length(away));
      if(throat>0.){
        vec2 right=vec2(uBar.w,-uBar.z);
        vec2 nearest=right*clamp(dot(away,right),-.243,.243)+uBar.zw*clamp(along,-.297,.304);
        nearest+=.033*vec2(cos(seed.x),sin(seed.x));
        float bite=throat*uKnife.y*(.158+.842*smoothstep(-.231,.19,along));
        vec2 pull=nearest-away;
        // On a wide swath a short tuft can reach only as far as its
        // own length. Reserve a little for the arch at the intake.
        pull*=min(1.,restHeight*.852/max(.001,length(pull)));
        feed=bite*smoothstep(-.185,.168,along);
        d=mix(d,pull*.802,mix(bite*.198,bite,smoothstep(-.174,.092,along)));
        float scale=1.-.317*abs(dot(away,right));
        h=mix(h,.073*scale,bite);
        stoop=(.078+.123*seed.z)*bite*(1.23-.644*bite)*smoothstep(.064,.188,length(pull));
        // The hook turns back under the lip without moving its root.
        // Only the length left after reaching the cutter makes the arch.
        float reserve=sqrt(max(.00001,restHeight*restHeight-dot(pull,pull)*.861));
        float boost=.398*reserve*(.806+.192*seed.z);
        stoop=mix(stoop,bite*boost,smoothstep(.031,.193,along));
        flop*=1.-bite;
        curl*=1.-.614*bite;
        drawIn=pull*(bite*(1.-alive));
      }
    }
    if(uPly!=3&&abs(along)<.75){
      // The entering tread rolls the tallest ends of the yarn down.
      // Two distinct contacts separated by half a metre.
      vec2 right=vec2(uBar.w,-uBar.z);
      float side=dot(q-uBar.xy,right);
      float range=length(vec2(abs(side)-.283,abs(along+${Wt.offset})-${Wt.radius}));
      float tyre=1.-smoothstep(.116,.397,range);
      h*=1.-.452*tyre;
      d+=right*(sign(side)*.089*tyre*(1.-feed)*smoothstep(.395,.571,abs(side)));
      stoop*=1.-.893*tyre*(1.-.335*feed);
      float sideway=smoothstep(.232,.394,abs(side))*(1.-smoothstep(.402,.55,abs(side)));
      h*=1.-.087*sideway*tyre;
    }
    if(puff>0.){
      puff*=mix(.665,1.,smoothstep(.341,.688,length(nearTip)));
      puff*=(1.-max(paw,brush))*(1.-feed);
      d=mix(d,vec2(0.),puff*.334);
      h+=max(0.,root.z*1.018-h)*puff*.811;
    }
    h=max(.0186,h);
    if(buried>0.){
      d*=1.-buried;
      flop*=1.-buried;
      h*=1.-buried;
      curl*=1.-buried;
    }
    d=mix(d,clamp(q+d,-limit,limit)-q,.982);
    vec2 wave=lateral*curl;
    vec2 kinks=(uPly==3?0.:.0067)*(1.-press)*vec2(cos(a),sin(a));
    // Model the rolled-over tip as a bent piece of yarn. Transport a
    // straight lower length into a circular crown. Integrating the tangent
    // keeps adjacent sections separated even on the inside of the hook.
    vec2 dir=repose.yz;
    float deviation=(seed.z-.5)*.758+(lock-.5)*.391;
    dir=normalize(dir+vec2(-dir.y,dir.x)*deviation);
    float bendable=smoothstep(.035,.169,h)*(1.-.236*press);
    float extension=flop/max(.04,tip.w);
    float shape=clamp(bendable*extension,0.,1.);
    float hooked=smoothstep(.178,.463,run);
    float portion=clamp(.216+.705*run+.131*(seed.z-.5),.194,.587);
    float droop=hooked*(.094+.063*lock+.039*seed.z);
    float entry=1.-portion;
    // A loaded strand goes from the resting arc to a bowed line.
    // Mixing tangents rather than unwinding the whole angle prevents
    // the end from whipping out sideways as a boot leaves it.
    float flex=shape;
    float load=.403+.597*flex;
    float rake=(.699+4.033*run+.563*hooked)*load;
    float rate=rake/(portion-droop);
    float trail=max(0.,t1-1.+droop);
    float arc=max(0.,t1-entry-trail);
    float phase=rate*arc;
    float C=cos(phase),S=sin(phase);
    float lengthwise=t1-arc+(phase<.009?arc:S/max(rate,.00001))+trail*(C-1.);
    float acrossArc=(1.-C)/max(.00001,rate)+trail*S;
    float stem=h*(1.+.057+.166*hooked);
    vec2 lean=d*(.851-.313*run);
    float inside=clamp(dot(lean,dir),-.585*stem,.569*stem);
    vec2 offset=mix(t1*d,lean*lengthwise+(stem*acrossArc)*dir,flex);
    vec2 tangent=mix(d,lean*C+dir*(stem*S),flex);
    float rise=mix(h*t1,stem*lengthwise-inside*acrossArc,flex);
    float slope=mix(h,stem*C-inside*S,flex);
    // Carry the reference frame through the same fraction of the arc.
    C=cos(phase*flex);S=sin(phase*flex);
    // The short end of a twist is sheared across its own section.
    offset+=tangent*(t-t1);rise+=slope*(t-t1);
    offset+=wave*(t*(1.-t)*3.54);
    tangent+=wave*((1.-2.*t)*3.54);
    float ripple=9.25*t+seed.x;
    float weight=t*(2.-t);
    offset+=kinks*weight*sin(ripple);
    tangent+=kinks*(9.25*weight*cos(ripple)+2.*(1.-t)*sin(ripple));
    if(uPly==3){
      rise=h*t-.0026*(1.-smoothstep(.0,.61,t));
      float nick=uStudio>.5?.846:.841;
      offset*=nick;
      tangent*=nick;
    }
    if(stoop>0.){
      float u=3.14159*t;
      rise+=stoop*sin(u);
      slope+=stoop*3.14159*cos(u);
    }
    if(uPly==3){
      // The scissors leave a slant on the short shank, with a few
      // ridges shorter on one side of the sheared surface.
      float end=smoothstep(.663,.999,t);
      // The last bite catches more of one ply than the other.
      float scrape=position.x*.276+position.z*.177+
        .164*cos(4.86*position.z+3.47*position.x+a);
      scrape+=.216*sin(a*3.6+dot(position.xz,vec2(5.764,6.42)))+
        .123*cos(a*1.74+dot(position.xz,vec2(-8.421,4.663)));
      scrape*=uStudio>.5?1.352:1.141;
      rise+=end*rad*scrape;
      rad*=1.+.196*smoothstep(.658,1.,t)-.038*seed.z;
      rad*=1.+.046*sin(t*7.+a+position.z);
      slope=h;
    }
    // Push the shank down into the earth as the hill opens, so
    // the twists in its crown keep their length.
    if(uPly<3){
      float under=max(0.,root.z-h)*min(1.,1.54*sunk);
      rise-=under*(1.-t)*.872;
      slope+=under*.872;
    }
    vec3 axis=normalize(vec3(tangent.x,slope,tangent.y));
    // Carry the two lobes round the arc, then tip that moving frame
    // onto the exact tangent. The reference for the second rotation is
    // never the vertical. A lock hanging straight down has no roll jump.
    vec3 radial=vec3(dir.x,0.,dir.y);
    vec3 course=vec3(dir.x*S,C,dir.y*S);
    vec3 across=vec3(1.,0.,0.)+radial*((C-1.)*dir.x);
    across.y=-dir.x*S;
    across-=(axis+course)*(dot(across,axis)/max(.0001,1.+dot(course,axis)));
    vec3 over=cross(across,axis);
    // The nearer geometry arrives pre-twisted. The distant geometry
    // keeps straight generators, so the short triangles can't turn
    // inside out. Its normal rotates in the fragment shader instead.
    // At a nest of petals and at the arrival mark, let the visible
    // length slide a little way past the shoulder. A tyre bends the
    // shank without spinning it about its own axis.
    float buriedTwist=.133*repose.w;
    if(uPly<3)turnsAtT+=4.5*lay*(.58-st)*buriedTwist;
    // Mix clockwise and counterclockwise plies on the lawn. Change the
    // helix and its longitudinal slope together. On the distant tube
    // store its sign so the analytic normal has the same winding.
    float hand=uStudio<.5&&uPly<3?2.*step(.396,lock)-1.:1.;
    turnsAtT*=hand;
    float unwind=(uPly==0&&!uVeil)?(turnsAtT-st*4.5)*6.283185:0.;
    float wandering=sin(21.*st+seed.x)*.43+sin(st*9.+seed.z*42.);
    float winding=a+unwind+.149*sin(15.*st+seed.x)+(uPly<3?(uStudio>.5?.292:.459)*wandering:0.);
    rad*=1.+(uStudio>.5||uPly>=3?.064:.113)*sin(23.*t+seed.x*1.8)+.023*sin(38.*t+seed.z*19.);
    if(uFlyaways&&uPly<3)rad*=(1.013+.059*tail)*(uStudio>.5?1.077:1.082);
    if(uPly!=3)rad*=(.773+.077*lock)*(uStudio>.5?.821:mix(.709,.88,smoothstep(2.144,4.61,dist))*(1.-.061*t))*(1.-tail*((uStudio>.5?.154:.193)+.061*seed.z+.113*smoothstep(2.,4.,dist)));
    float ca=cos(winding),sa=sin(winding);
    mat3 basis=mat3(ca*across+sa*over,axis,ca*over-sa*across);
    if(uPly==1||uPly==2){
      vAxis=axis;
      rad*=uPly==1?1.063:1.181;
      if(uPly==2&&!uVeil&&!uFlyaways){
        float twist=-turnsAtT*6.283185;
        float seam=abs(dot(vec2(cos(twist),sin(twist)),info.xy));
        rad*=.968+.042*seam;
      }
    }
    #ifndef CAST
      if(!uFlyaways&&uPly<3)rad*=uPly==0||uStudio>.5||uVeil?1.034:.982;
      if(uVeil)rad*=(uStudio>.5?1.339:1.472)+.121*tail;
    #endif
    #ifdef ARCH
      vec3 right=normalize(cross(axis,uSun));
      vec3 front=cross(right,axis);
      vec3 off=(right*position.x+front*position.z+axis*info.z)*rad*(1.-.052*t);
    #else
      vec3 off=basis*vec3(position.x,info.z,position.z)*rad*(1.-.052*t);
    #endif
    if(uPly==0&&tail>0.&&!uVeil){
      float spin=-st*28.274334;
      float flare=uFlyaways?.83:smoothstep(-.695,.641,info.x)*(1.-smoothstep(1.,1.0324,t));
      float loose=tail*tail*(1.-mod(info.w,2.)*2.)*((uStudio>.5?.042+.134*lock:.073+.294*lock))*flare;
      off+=basis*vec3(cos(spin),.637*(2.*lock-1.),-sin(spin))*rad*loose;
    }
    p=vec3(q.x+offset.x,rise-.008,q.y+offset.y)+off;
    N=basis*normal;
    if(uPly==0&&!uFlyaways&&!uVeil)N=basis*vec3(normal.x,normal.y*mix(uStudio>.5?1.5187:hand*1.0433,1.,step(1.,t)),normal.z);
    if(uFlyaways){
      float f=t*(uPly==3?.38:.791);
      float frizz=uPly<3?(.00053+.00049*seed.y):.00064+.00043*seed.y;
      if(uStudio>.5)frizz*=1.844;else if(uPly<3)frizz*=1.759;
      p+=frizz*vec3(sin(94.*f+seed.x*4.+info.y*8.),sin(f*166.+seed.z*4.),cos(119.*f+seed.x+info.y*3.))*info.x;
    }
    if(uPly<3){
      vAxis=axis;vRound=uPly==0?basis*vec3(position.x,0.,position.z):N;
    }
    vec2 turn=info.xy;

    vec3 tint=colour(seed.y);
    if(uStudio>.5&&uPly<3){
      tint=seed.y<.314?vec3(.421,.432,.246):seed.y<.563?vec3(.331,.367,.16):
        seed.y<.775?vec3(.101,.181,.119):vec3(.283,.317,.112);
    }
    tint*=mix(.848,1.073,seed.z);
    if(uPly<3&&uStudio<.5){
      tint=seed.y<.314?vec3(.485,.492,.247):seed.y<.563?vec3(.387,.433,.213):
        seed.y<.775?vec3(.143,.267,.144):vec3(.334,.413,.172);
      tint*=mix(.866,1.103,seed.z);
    }
    vColour=tint;
    #ifndef CAST
      if(uPly<3){
        // First two moments of the missing neighbours. The first one
        // faces the new opening and the second admits diffuse skylight.
        float slope=t*4.-.75;
        float a=mix(dome.x,dome.y,clamp(slope,0.,1.));
        a=mix(a,dome.z,clamp(slope-1.,0.,1.));
        vOpen=mix(a,dome.w,clamp(slope-2.,0.,1.));
        vec3 opening=bank.xyz*1.477;
        float diffuse=min(1.,.813*opening.z+.219*length(opening.xy));
        float direct=max(.0,dot(opening.xy,uSun.xz));
        float distance=length(q-uBar.xy);
        float width=distance-uKnife.x;
        float mouth=uKnife.y*(1.-smoothstep(.193,.614,width))*smoothstep(-.231,.397,along);
        float border=uKnife.y*(1.-smoothstep(.125,.634,width))*smoothstep(-.481,.332,along);
        float crown=smoothstep(.21,.914,t);
        float edge=clamp(dot(uBar.xy-q,uSun.xz)/max(distance,.001),0.,1.);
        float air=mouth*(.161+.769*edge);
        float glisten=.183+.417*seed.z+.378*lock+.346*puff;
        float sunlit=(.404+.577*crown)*glisten;
        vBank.x=min(1.,diffuse+mouth*.914)*sunlit;
        vBank.y=min(1.,.527*direct+.146*diffuse+.673*air+.318*border)*sunlit;
      }
      // The small umbra at the exact crossing is finer than a texel
      // of the garden shadow map. Carry it with the supporting strand.
      if(guest.w>0.&&uPly<3){
        vec3 touch=guest.xyz-p;
        float gap=dot(touch,touch)/pow(guest.w+.0028,2.);
        float pin=.757*exp(-.437*gap)+.231*exp(-.077*gap);
        vColour*=1.-pin;
      }
    #endif
    vWool=vec4(turn,t*${Ia.toFixed(1)},info.w);
    if(uPly==1||uPly==2){vWool.z=turnsAtT;vWool.w=hand;}
    vState=vec3(t,edge,seed.z);
    // Positive values crossfade to the next bank. Use the other half
    // of the range for the extra nap visible at the front of the lens.
    if(uPly==0&&uStudio<.5&&edge==0.){
      float size=root.w*projectionMatrix[1][1];
      vState.y=-smoothstep(.0215,.091,size/max(.25,length(p-cameraPosition)));
      if(uFlyaways&&info.w>1.5){
        vec3 grip=vec3(q.x,.746*restHeight,q.y);
        vWool.w=2.+smoothstep(.062,.089,size/max(.011,length(grip-cameraPosition)));
      }
    }
    if(uPly==3){
      vWool.z=t*.559;
      if(!uFlyaways)vColour*=1.+.126*(lock-.541);
      if(uStudio>.5&&uFlyaways)vWool.x*=1.171;
      vState.y=smoothstep(.94,1.036,t);
      vColour=mix(vColour,vec3(.465,.47,.177),uStudio>.5?.374:.634);
      if(uStudio>.5)vColour*=.817+.224*lock;
      else{
        vColour*=mix(.873,1.149,lock);
        vWool.x*=uFlyaways?1.227:1.;
      }
    }
    // Drop a severed stem into the bed. Mask changes take eighty ms.
    p.xz=mix(q,p.xz,alive)+drawIn;
    p.y=mix(-.028,p.y-.053*buried,alive);
    if(uPly==3&&abs(along)<.84)rollOver(p,N,h+.047,1.);
    if(uPly<3&&abs(along+.454)<1.478&&abs(dot(q-uBar.xy,vec2(uBar.w,-uBar.z)))<1.051){
      // The main bow acts on the centre line. Seat every fibre of a
      // folded end against the same tread, even in a blade-off turn.
      float limitY=underside(p.xz,true);
      if(along<-.211)limitY=min(limitY,bothFeet(p.xz));
      float y=max(.0,p.y+.0118);
      float pad=min(.052,limitY*.674);
      float shoulder=max(0.,pad-abs(y-limitY));
      float soft=.25*shoulder*shoulder/max(.001,pad);
      p.y=min(p.y,limitY-.0118)-soft;
    }
  }
  vWorld=p;vNormal=N;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,Ea=(t={})=>`
varying vec3 vWorld,vNormal,vColour;
varying vec4 vWool;
varying vec3 vState;
varying vec3 vAxis,vRound;
// Specialise per draw in the garden and keep the sample together.
#ifdef STRAND
  const int uPly=STRAND;
  const bool uFlyaways=HAIR_MODE,uVeil=VEIL_MODE;
#else
  uniform int uPly;
  uniform bool uFlyaways,uVeil;
#endif
uniform sampler2D uTow,uWeft,uAge,uDown;
uniform bool uReveal;
// Automatic resolves the edges in the lens. Give the last loose fibres
// a little variation in coverage on the way into that single sample.
void coverage(float alpha){
  if(uReveal&&uPly!=1&&!uFlyaways&&alpha<.991){
    float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(alpha<.378+.112*(dither-.5))discard;
  }
}
uniform vec2 uLawnSize;
varying vec2 vBank;
varying float vOpen;
${jt}
#if !defined(STRAND) || STRAND>=3
uniform vec2 uFeet;
uniform vec4 uBar;
uniform vec3 uSole[4];
${Tn}
${Ks}
#endif
void main(){
  float coat=1.;
  if(uPly<3){
    if(uFlyaways||uVeil){
      // Both are transparent. Change the loft continuously as the strand
      // comes into focus, including the last few hairs at middle distance.
      coat=uPly==0?1.-max(.0,vState.y):1.-abs(vState.y-1.);
    }else{
      if(uPly==0){
        if(vState.y>0.&&hash21(gl_FragCoord.xy)<vState.y)discard;
      }else if(uPly==2){
        if(vState.y<1.&&hash21(gl_FragCoord.xy)>vState.y)discard;
        if(vState.y>1.&&hash21(gl_FragCoord.xy)<vState.y-1.)discard;
      }else if(vState.y<2.&&hash21(gl_FragCoord.xy)>vState.y-1.)discard;
    }
  }
  vec3 V=normalize(cameraPosition-vWorld);
  vec3 N=normalize(vNormal);
  float t=vState.x;
  if(uVeil){
    // A loose coat on the outside of the twist. The fibres are attached
    // to a second sleeve, swept round the same curved centre line.
    vec2 xy=normalize(vWool.xy);
    float a=atan(xy.y,xy.x)*.1591549;
    vec2 uv=vec2(a*.171+.031*t,t*.386)+vState.z;
    float down=texture(uNap,uv,-1.071).r-.366;
    float tufts=texture(uNap,uv*vec2(.616,.614)+vec2(t*.033,.173),-.526).r-.366;
    float seed=texture(uWeft,uv*vec2(.801,.64),-.62).r-.462;
    float fluff=max(.0,.194+down*.67+tufts*.85+.437*seed);
    if(uStudio<.5){
      vec3 tips=texture(uDown,vec2(a*.152+.092*t,t*.226-.061*a)*0.8300+vState.z,-.582).rgb-.5;
      fluff=max(.0,.184+down*.36+tufts*.55+.351*seed+0.7100*tips.g+0.5650*tips.b);
    }
    vec3 side=cross(vAxis,V);
    float r=abs(dot(side,N))*inversesqrt(.001+dot(side,side));
    float fly=smoothstep(.795,.96,r);
    float fluffRim=smoothstep(.24,.68,r);
    float opacity=uStudio>.5?.569+1.396*fluffRim:0.8093+2.8262*fluffRim;
    float alpha=min(.656,fluff*opacity*(1.-fly*.86));
    vec3 uvz=(uKey*vec4(vWorld,1.)).xyz*.5+.5;
    float leaf=leaves(vWorld);
    float sun=texture(uDepth,uvz-vec3(0.,0.,.000208))*leaf;
    float tip=smoothstep(.012,.787,t);
    vec3 tint=vColour*(uStudio>.5?vec3(.924,.891,.871):vec3(.9,.922,.894));
    vec3 cream=vec3(.356,.368,.193)*(uStudio>.5?.197+.711*sun+.969*vBank.y:.162+.794*sun+.785*vBank.y);
    vec3 lit=(tint+cream)*(uStudio>.5?.317+.651*tip:.293+.634*tip)*(.841+.341*N.y+.218*dot(uSun,N))*mix(1.,.627+.376*sun,uStudio);
    float open=.68+(1.-.68)*smoothstep(.416,.914,r);
    gl_FragColor=vec4(grade(lit),alpha*(1.-.43*uStudio)*coat*(uStudio>.5?1.:open*0.5920));
    return;
  }
  float shadow;
  // A hair spans a fraction of the penumbra. The comparison sampler
  // already covers four depths. Keep the larger disk for the body.
  if((uPly==1||uFlyaways&&uPly!=3)&&uStudio<.5){
    vec3 p=(uKey*vec4(vWorld,1.)).xyz*.5+.5;
    shadow=texture(uDepth,p-vec3(0.,0.,.00022))*leaves(vWorld);
  }else shadow=contact(vWorld,N);
  float fade=clamp(t,0.,1.);
  float height=smoothstep(.014,.941,fade);
  if(uPly<3&&uFlyaways){
    vec3 lamp=vec3(.794,.766,.391)*(.318+.625*shadow+.768*vBank.y);
    vec3 result=mix(vColour,vec3(.802,.813,.487),.146+.231*vWool.y)*(.613+.418*height)+lamp*(.163+.287*vWool.y);
    result*=mix(vec3(1.),vec3(.697,.612,.576),uDusk);
    float alpha=min(.874,((uStudio>.5?.501:.532)+(uStudio>.5?.195:.209)*max(0.,dot(N,uSun)))*vWool.x)*(1.-.356*uStudio);
    if(uPly==2&&uStudio<.5){
      float gleam=(.887+.409*vWool.y+.304*max(0.,dot(N,uSun)))*(.407+.593*height);
      result+=vec3(1.,.721,.333)*(0.1702+0.6551*shadow)*gleam*(1.-.689*uDusk);
      alpha*=1.0124;
    }else if(uPly==0&&uStudio<.5){
      float mx=max(0.,-vState.y);
      if(vWool.w>1.5)alpha*=smoothstep(.44,.967,mx)*(vWool.w-2.);
      float end=smoothstep(.884,.989,t);
      alpha*=1.+mx*(0.3290*end-0.5000);
      result=mix(result,(vec3(.733,.753,.426)+.096*vec3(1.,.666,.246))*(.667+.423*shadow+.493*vWool.y),mx*0.5860);
      alpha*=1.+1.1110*mx;
      result*=1.+mx*(end*.243-.194)*(1.+.389*vWool.y);
    }
    ${t.lint||""}
    gl_FragColor=vec4(grade(result),alpha*coat*(uStudio>.5?1.:0.6880));
    return;
  }
  float alpha=1.;
  float grain=0.,valley=1.,rope=0.,crest=0.,shrink=1.,shine=0.;
  float broad=dot(N,V);
  vec3 base=vColour;
  if(uPly==3){
    height=.72+.28*t;
  }else if(uPly==4){
    height=.925;
  }
  if(uFlyaways){
    alpha=(.377+.339*max(0.,dot(N,uSun)))*vWool.x*(uPly>=3?1.379:1.);
    if(uPly==4&&vState.z>=2.){
      float lit=smoothstep(.132,.5,max(base.x,base.y));
      alpha*=.512+.342*lit;
      base=mix(base,vec3(.881,.866,.597),(.277+.209*vWool.y)*lit);
    }else if(uPly==4){
      float close=vWool.w>1.5?1.:0.;
      alpha*=.694+.465*close+.421*vBank.x;
      base+=vec3(.317,.269,.158)*vBank.x*vBank.y;
      base=mix(base,vec3(.887,.815,.564),.249+.137*close+.317*vWool.y);
      if(vWool.w>3.5){
        alpha*=1.8230;
        base*=vec3(1.,.964,.996)*(.792+.38*vWool.y);
      }
    }else base=mix(base,vec3(.973,.919,.746),.576+.242*vWool.y);
  }else if(uPly==1||uPly==2){
    vec2 u=normalize(vWool.xy);
    float phi=-vWool.z*6.2831853;
    vec2 phase=mat2(cos(phi),-sin(phi),sin(phi),cos(phi))*u;
    float mip=1.-smoothstep(.112,0.2690,length(vec2(dFdx(vWool.z),dFdy(vWool.z))));
    // Intersect a radial line with one of the same two ellipses
    // used in cord(). In units of its short radius the offset is
    // .462/.618 and the aspect is .618/.771. Differentiate the
    // winding surface along both the angle and the length of the yarn.
    float s=sign(phase.x);
    float X=abs(phase.x),Y=s*phase.y;
    float A=X*X+.64253*Y*Y,B=.74757*X;
    float radial=sqrt(B*B+.44112*A);
    float rho=(B+radial)/max(.1,A);
    float groove=(.74757-.35747*rho*X)*Y;
    float around=X*rho-.74757;
    crest=mip*max(.0,around);
    vec3 axis=normalize(vAxis);
    vec3 d=cross(axis,N);
    broad=dot(N,V);
    N=normalize(N*radial+(d+.796*rho*axis*vWool.w)*(groove*mip*0.7700));
    valley=mix(.915,0.6350+0.4140*smoothstep(-.818,.669,around),mip);
    float spindle=atan(.80156*rho*Y,around)*.0433;
    vec2 flow=vec2(spindle-.0567*vWool.z+.49*vState.z+.0086*sin(8.17*vWool.z+6.14*vState.z)+.0116*cos(2.937*vWool.z+59.*vState.z)+.135*(1.-s),vWool.z*.055+.411*vState.z);
    rope=texture(uTow,flow*vec2(1.33,1.19),-.673).r-.483;
    vec2 fibre=vec2(atan(phase.y,phase.x)*.0253,vWool.z*.048);
    float filaments=texture(uNap,fibre*vec2(1.4,.76)).r-.37;
    grain=.61*(texture(uCloth,vWorld.xy*1.07+vWorld.z*.78).r-.5)+.716*filaments+.583*rope;
    // Width seen across the yarn when viewed from the camera ray.
    vec3 side=cross(axis,V);
    float C=abs(dot(side,X*vRound-Y*d))*inversesqrt(.01+dot(side,side));
    float outline=.462*C+sqrt(.59444-.21252*C*C);
    shrink=mix(1.,.966/outline,mip*.917);
  }else{
    float az=atan(vWool.y,vWool.x)*.159155;
    vec2 fibre=vec2(.117*az+.032*vWool.w+.461*vState.z,vWool.z*.069+.31*vState.z);
    fibre.x+=-.018*vWool.z+.00218*sin(vWool.z*6.283+vState.z*41.);
    fibre.y+=.0041*sin(az*8.71+vWool.z*2.79+vState.z*14.);
    float fray=texture(uNap,fibre*vec2(1.51,.656)).r-.366;
    float grains=texture(uNap,fibre*vec2(2.4,.72)).r-.366;
    float comb=texture(uNap,fibre*vec2(3.42,.537)).r-.366;
    float noise=texture(uPress,vWorld.xy*1.12+vWorld.z*.68).r-.46;
    float pilling=texture(uCloth,vec2(fibre.x*3.57,fibre.y*4.026)).r-.5;
    grain=.528*fray+.538*noise+.451*grains+max(-.106,comb)*.684+.549*pilling;
    valley=((uStudio<.5&&uPly==0)?(.501+.519*smoothstep(-.582,.811,vWool.x)):(.528+.475*smoothstep(-.711,.844,vWool.x)))*(1.-(uStudio>.5?.062:.018)*vWool.w);
    if(uPly==0){
      vec2 run=vec2(az*.272-.0567*vWool.z+.49*vState.z+.0086*sin(8.17*vWool.z+6.14*vState.z)+.0116*cos(2.937*vWool.z+59.*vState.z)+.27*vWool.w,vWool.z*.055+.411*vState.z);
      rope=texture(uTow,run*vec2(1.33,1.19),-.672).r-.483;
      broad=mix(dot(vRound,V),broad,.267+.733*smoothstep(.956,1.013,t));
      grain=.798*grain+.483*rope;
      if(uStudio<.5){
        // The small twist in a bundle runs against the main lay.
        float u=az*6.283185;
        float speed=6.283185*vWool.z;
        float turn=u*4.179-1.551*(speed-.246*sin(speed+vState.z*10.))+vState.z*42.45;
        float feather=1.-smoothstep(1.062,4.517,fwidth(turn));
        float travel=.697*rope+.493*grain;
        vec3 side=normalize(cross(N,vAxis)+vAxis*.424);
        float relief=feather*(.397+.701*smoothstep(-.746,.721,vWool.x));
        float line=turn+.867*travel+.21*sin(turn*.577);
        float crest=cos(line)*relief;
        vec2 curlUV=vec2(az*.113+vWool.z*.106,.072*vWool.z-.147*az)+vState.z;
        vec3 tufts=texture(uDown,(curlUV*vec2(.578,.431)+run*.135)*0.7730,-.251).rgb-.5;
        float frizz=0.4840*mix(tufts.x,tufts.y,.769*shadow)+0.2860*tufts.z;
        float fluff=max(.0,-vState.y);
        if(fluff>0.){
          vec2 fuzzUV=run*vec2(7.87,9.24)+.031*sin(az*12.+speed*4.68+frizz*5.);
          float fine=texture(uTow,fuzzUV,-.515).r-.479;
          float knot=texture(uDown,curlUV*2.36*.847+frizz*.01,-.395).x-.5;
          grain+=fluff*(1.741*fine+.487*knot);
          rope+=fluff*(.642*fine+.433*knot);
        }
        float crossed=texture(uWeft,run.yx*vec2(3.636,1.347)+.27,-.61).r-.459;
        N=normalize(N+side*(.417*sin(line+9.36*frizz)*relief+.124*travel+.761*crossed));
        grain=grain*.781+1.421*frizz+1.623*crossed+.173*crest+.061*travel+.247*fray;
        rope=rope*.56+.316*frizz+.138*crest;
      }
      ${t.bundle||""}
      crest=clamp(vWool.x,0.,1.);
    }else if(uPly==4&&vState.z<2.){
      float warp=.0031*vOpen*(.63*sin(az*14.011+vWool.z*24.171+vState.z*11.08)+.53*cos(vWool.z*9.748-az*15.));
      vec2 run=vec2(az*.263-.073*vWool.z+.431*vState.z+.277*vWool.w+warp,vWool.z*.056+.12*vState.z);
      rope=texture(uTow,run*1.306,-.617).r-.483;
      vec2 fleeceUV=run*vec2(7.214,8.593)+vec2(.024*cos(27.*vWool.z+az*18.),.058*az);
      float ridge=texture(uTow,fleeceUV,-.58).r-.481;
      float curl=texture(uWeft,run.yx*vec2(11.263,7.876)+vec2(.004*sin(az*27.),.091)*vWool.z,-.516).r-.46;
      float open=texture(uWeft,run*vec2(3.791,4.71)+.414,-.54).r-.464;
      grain=.663*grain+.387*rope+.765*ridge+.654*open;
      crest=clamp(vWool.x,0.,1.);
      // Lift the constant-u tangent out of the two screen derivatives.
      // The sheen travels with a fibre as it rolls from shade to sun.
      vec3 along=dFdx(vWorld)*dFdy(run.x)-dFdy(vWorld)*dFdx(run.x);
      along*=inversesqrt(max(1.e-22,dot(along,along)));
      float direct=dot(along,normalize(V+uSun));
      float soft=dot(along,normalize(V+vec3(-.356,.844,.233)));
      float spec=exp2(-9.491*direct*direct);
      float sheen=exp2(-7.033*soft*soft);
      float lock=texture(uTow,run*vec2(.827,.918)+.582,-.732).r-.482;
      float mixlight=mix(.279*sheen,spec,shadow);
      float slope=clamp(.273+.472*lock+.887*ridge+.668*open+.751*grain+2.781*curl,.0,1.);
      shine=vOpen*mixlight*(.226+.842*crest)*slope;
      grain+=vOpen*(.184*lock+.367*open+.071*ridge+1.357*curl);
      valley=(.443+.653*smoothstep(-.383,.784,vWool.x))*(1.-.094*vWool.w);
    }
    // Carry the end grain across the cut plane. The longitudinal map
    // collapses at the last ring and used to leave a little pinwheel.
    float face=uPly==4?abs(vAxis.z-.5)+.5:(uPly==0?t:vAxis.z);
    if(uPly==4&&vState.z>=2.)face=.963+3.71*(face-1.);
    float cut=smoothstep(uPly==0?.976:.911,uPly==0?1.012:1.028,face);
    if(cut>0.){
      vec2 endgrain=(uPly==0?vWool.xy*(uStudio>.5?1.:length(vRound)):vAxis.xy)*.061+vec2(vState.z,.319*vWool.w);
      float broken=texture(uPress,endgrain).r-.45;
      float floss=texture(uNap,endgrain*1.86).r-.363;
      grain=mix(grain,broken*.571+floss*.714,cut);
      if(uPly==0&&uStudio<.5&&vState.y<0.){
        vec2 uv=endgrain*1.733;
        float felt=texture(uWeft,uv).r-.487;
        vec3 nap=texture(uDown,(uv+vec2(.0053*felt,-.0027*felt))*.875).rgb-.5;
        grain-=vState.y*cut*(.917*felt+.691*nap.z+.544*nap.y);
      }
      if(uPly==4&&vState.z<2.){
        vec3 motes=texture(uDown,endgrain*2.479-.764).rgb-.5;
        float n=texture(uWeft,endgrain*3.233).r-.487;
        float lint=.312*motes.z+.278*motes.y+.618*motes.x;
        grain+=cut*(n*0.741+lint*0.714);
        float seal=smoothstep(.989,1.023,face);
        crest=mix(crest,.574+.936*n,seal);
        shine=mix(shine,(.139+.109*shadow+.296*n+.287*lint)*vOpen,seal);
        rope=mix(rope,n+lint,seal);
      }
      valley=mix(valley,uPly==4?.937:.961,cut);
    }
  }
  ${t.bevel||""}
  float nl=dot(N,uSun);
  float wrap=clamp(.33+.68*nl,0.,1.);
  float edge=1.-clamp(broad,0.,1.);
  float rim=edge*edge*(.64+.36*edge);
  if(uPly<3&&!uFlyaways){
    vec3 side=cross(vAxis,V);
    float dt=dot(side,side);
    // At the end of a twist the triangles close across the section.
    // Coverage belongs to the fibre radius, not to the turning normal.
    float radius=abs(dot(side,vRound))*shrink*inversesqrt(.001+dt);
    float lint=smoothstep(uStudio>.5?.914:.856,uStudio>.5?1.022:1.009,t);
    if(uPly!=1)radius=mix(radius,max(uStudio>.5?.896:.976,radius),lint);
    float fleece=uPly==1&&uStudio<.5?0.:texture(uNap,vec2(vWool.y*.046+vState.z,vWool.z*.029+.012*vWool.x),-.883).r-.36;
    float halo=smoothstep(.624,.998,radius);
    // The simpler mesh carries its own soft edge instead of a second
    // transparent surface over every distant lock.
    float fluffCut=1.-smoothstep(.663,1.009,radius-(uPly==2?.754:uStudio>.5?.473:.996)*fleece-(uStudio>.5?.167:.351)*grain);
    alpha=mix(1.,fluffCut,.928*max(lint,smoothstep(.011,.133,dt)));
    if(uPly==0&&uStudio<.5){
      // Leave the core intact behind the open twist. Fade the side of
      // a lock and the exposed end by their own projected radii.
      float lift=max(0.,-vState.y);
      float edge=abs(dot(side,vRound))*shrink*inversesqrt(.001+dt);
      float cover=1.-smoothstep(.628,.989,edge-(.496*fleece+0.4120*grain)-.033*lint);
      float top=1.-smoothstep(.529,.958,.718-0.6820*grain-.488*fleece);
      float flank=mix(cover,top,lint*0.7180);
      float weight=smoothstep(.011,.133,dt);
      float mask=1.-(1.-flank)*(.861+.071*weight);
      float take=0.3440*lint;
      alpha=mix(alpha,mask,take+(1.-take)*lift);
    }
    vec3 result;
    if(uStudio<.5){
      vec3 roll=normalize(vRound);
      vec3 axis=normalize(vAxis);
      float range=distance(cameraPosition,vWorld);
      float far=smoothstep(2.331,5.767,range);
      // The arc shades its own foot. Let the bank brighten on the
      // newly exposed side and sink into the shade below its neighbours.
      float optical=1.-smoothstep(1.327,2.75,range);
      float rise=smoothstep(.036,.382,vWorld.y);
      float crown=smoothstep(.167,.891,t);
      float sky=smoothstep(.557,.941,vOpen);
      float air=clamp(vBank.x+.41*vBank.y,0.,1.);
      float open=clamp(mix(.269*crown+.731*rise,sky,.637)+air*.351,0.,1.);
      float root=smoothstep(.009,.098,vWorld.y);
      float fuzz=(.716*grain+.392*rope)*0.5880;
      vec3 olive=vec3(.742,.821,.341);

      // The outer coat catches the sun above an unlit groove. Spread the
      // reflection across the ribbon wound around each of the two plies.
      vec3 M=normalize(mix(roll,N,0.4310));
      vec3 H=normalize(V+uSun);
      vec3 stream=normalize(axis-.698*cross(axis,roll));
      float axial=dot(stream,H);
      float glint=max(0.,1.-3.183*axial*axial);
      float gather=max(.0,dot(M,H));
      float pearl=gather*gather*glint*glint;
      float wall=smoothstep(1.797,3.709,vWorld.z);
      float skyLight=clamp(.491+.39*M.y+.22*dot(M,vec3(-.31,.102,.764)),0.,1.);
      float wide=clamp(0.2800+.614*dot(M,uSun),0.,1.);
      float seam=mix(1.,valley,0.8690+.171*(vState.z-.5));
      float wick=dot(V,uSun);
      float back=smoothstep(-.04,.769,-wick);
      float pith=clamp(.486+.839*fuzz+.44*rope,.023,.963);
      float window=smoothstep(.07,.97,shadow);
      float where=clamp(.38+.517*M.y-.211*dot(M.xz,V.xz),0.,1.);
      vec3 raw=mix(vColour,vec3(.339,.406,.176),0.3590);
      float stem=0.4480+(1.-0.4480)*(.646*open+.237*rise+.117*crown);
      float shoulder=stem*seam*(0.5460+(1.-0.5460)*root);
      // Diffuse colour from the other strands and the brick wall.
      float surround=.649+.539*skyLight+0.2130*(crest-.46);
      vec3 skyDye=vec3(.957+.172*wall,1.042,.979-.089*wall);
      vec3 bounce=raw*surround*skyDye*0.8220;
      vec3 nest=vec3(.143,.159,.071)*(.387+.351*sky+.259*air);
      vec3 wash=vec3(.73,.793,.373)*air*0.1770;
      vec3 key=vec3(1.,.894,.628);
      float light=window*(.69*wide+.31*wrap);
      vec3 direct=raw*key*0.7240*(.68+.41*seam)*light;
      result=shoulder*(bounce+direct+wash)+nest;
      result*=1.+fuzz*0.6850;
      // Directional sheen turns with the curved shoulder. At grazing
      // incidence the shorter fibres scatter back through the tuft.
      float cover=(.421+.579*open)*(.469+.571*pith)*(.463+.537*seam);
      float scatter=(.207+.793*wide)*(.41+.656*crest);
      float fleck=window*(0.3200*pearl+0.3160*wide*wide*(.188+.661*crest));
      float halo=(.179+.821*window)*rim*(0.1580+.376*back);
      float bright=(.194+.806*wide)*vBank.y*0.4500;
      float rimTip=crown*rise*open*(0.2870*scatter+rim*0.1590)*(.379+.621*window);
      result+=cover*(key*(fleck+bright+halo)+vec3(.845,.881,.453)*rimTip);
      // Tone the brightest faces, preserving the gold on their outline.
      float excess=max(.0,result.g-(0.3600+.114*window*pearl));
      result*=1.-0.3500*excess/(excess+0.2730);
      result=mix(result,vec3(.348,.404,.172)*(.647+.443*stem+.192*window),0.1610*far);
      result+=vec3(.716,.783,.374)*(.436+.557*where)*0.1370*(pith-.486)*(.5+.5*stem);
      result*=1.+0.4080*(.67*grain+.322*rope);
      // Two broad reflectors at opposite ends of the small set.
      float cool=smoothstep(.023,.676,-V.z);
      float chilly=1.-wall;
      vec3 reflector=vec3(.313,.343,.119)*(.613+1.17*pith);
      result+=cool*reflector*clamp(dot(M,vec3(-.321,.656,-.87))+.033,.0,1.)*stem*seam*0.1890;
      result+=wall*vec3(.126,.073,.023)*(.33+crest)*stem*seam;
      float heightMask=(.311+.689*rise);
      result*=vec3(.953-.024*chilly+.079*wall,.966-.065*wall,.867+.027*chilly);
      result*=1.+.138*(.667-open-crest*.588)*(.332-cool)+.19*cool*(.5*where-.208);
      result+=stem*vec3(.938,.821,.649)*.057*seam*wide*window*heightMask;
      float crease=smoothstep(.021,.947,.61*open+.22*crest+.24*rise);
      float clump=seam*(.35+.65*where)*(.56+.44*crest);
      float silk=rim*(.28+.72*wide)+.61*pearl;
      float flecks=.273*clump+.31*scatter+.261*silk+.352*pith;
      float stray=clamp(flecks*1.89-.53,0.,1.);
      float border=1.-.54*crease-.19*where;
      result*=1.-0.3140*(border-.49)-.061*optical-.041;
      result*=1.-0.1900*(1.-cool)*(.371-.83*clump)-.131*cool*border;
      result*=1.-.231*(1.-smoothstep(.041,.349,vWorld.y));
      float shield=.38+.47*rise+.17*air;
      result+=vec3(.281,.313,.129)*seam*0.2630*stray*stem*(1.-window);
      result+=key*silk*seam*0.2060*(.198+.744*window);
      result+=vec3(.774,.636,.277)*cool*0.4270*seam*stray*stray*shield;
      result+=vec3(.859,.927,.607)*0.0890*seam*stem*(.94+.24*wall-.77*window)*pith;
      result+=vec3(-.034,.02,.145)*0.3060*(1.-window)*(.28+.72*open);
      result*=1.-.112*max(0.,result.g-.537)*2.*(1.-.837*cool);

      if(vWorld.y<.116){
        float bed=textureLod(uAge,(vWorld.xz+vec2(3.4,3.55))/uLawnSize,0.).a;
        result+=olive*(.611+.584*fuzz)*(1.-root)*smoothstep(.017,.312,bed+.263*air)*.213;
      }
      if(uPly==0&&vState.y<.0){
        float tip=smoothstep(.943,1.018,t);
        float seal=tip*(-vState.y);
        vec3 fleece=texture(uDown,vec2(vRound.xy+.37*vRound.z)*.167+vState.z).rgb-.5;
        float fibre=dot(fleece,vec3(.713,.222,.313))+.449*grain;
        result*=1.+(-vState.y)*(0.359*(seam-.911)-0.312*(1.-shadow)*.726);
        result+=seal*vec3(.873,.711,.468)*(0.064+0.407*fibre+.038*shadow);
        result*=mix(vec3(1.),vec3(.997,.967,1.081),-vState.y*.813);
      }
      result*=mix(vec3(1.),vec3(.697,.612,.576),uDusk);
    }else{
    ${t.yarn||"result=base;"}
    }
    coverage(alpha);
    gl_FragColor=vec4(grade(result),alpha);
    return;
  }
  vec3 dye=base*(1.+grain);
  vec3 sky=vec3(.522,.557,.488)*(.436+.564*height);
  vec3 key=vec3(.843,.766,.528)*wrap*shadow;
  if(uStudio<.5){
    sky=vec3(.845,.915,.781)*(.621+.379*height);
    key*=vec3(.918,.797,.647);
  }
  // Wool facing open sky is brighter than the underside of the next twist.
  sky*=.819+.219*N.y+.174*max(0.,dot(V,N))+.103*nl;
  vec3 result=dye*(sky+key)*(.539+.461*sqrt(fade))*valley;
  result+=vec3(.258,.206,.135)*(rim*shadow*(.29+.71*wrap)+.039*height);
  result+=vec3(.069,.062,.036)*height*shadow*wrap;
  result+=vec3(1.,.93,.64)*shadow*max(0.,grain)*(.42+.41*height)*max(.18,wrap);
  result+=vec3(.057,.042,.021)*rim;
  if(uPly==3){
    if(uStudio<.5){
      float face=smoothstep(.846,1.028,t);
      float veil=texture(uWeft,vAxis.xy*vec2(.067,.042)+vec2(.313,.82)*vState.z).r-.469;
      vec3 top=mix(.575*result,vec3(.397,.426,.219),.534);
      top+=vec3(.782,.754,.493)*(veil*1.313+.412*shadow*(.318+(1.-.318)*wrap));
      result=mix(result,top,face*.738);
    }
    result+=vec3(.099,.08,.048)*smoothstep(.883,1.,t);
    ${t.shear||""};
    result*=(.546+.313*smoothstep(-.126,.968,t))*(uStudio>.5?1.:.963);
    float bed=1.-smoothstep(.0,.016,vWorld.y);
    result=mix(result,vec3(.223,.237,.09)*(.874+.297*grain+.797*shadow),.787*bed);
  }else if(uPly==4){
    result*=mix(.57,1.,smoothstep(-.74,.64,N.y));
    result+=vec3(.113,.102,.034)*smoothstep(.12,.344,vWorld.y)*rim;
    if(vState.z<2.&&uStudio<.5&&!uFlyaways){
      float sky=.254+.746*smoothstep(-.961,.843,N.y);
      float weight=smoothstep(.038,.34,vWorld.y);
      float light=(.44+.56*shadow)*(.371+.629*wrap);
      float nap=texture(uWeft,vec2(vWool.z*.147,vWool.y*.044)+vState.z*.339).r-.45;
      result+=vec3(.817,.736,.516)*crest*(.052+.083*weight)*(.386+.614*sky)*(.73+1.371*nap+1.167*grain);
      result+=vec3(.251,.214,.158)*nap*(.716+.284*sky);
      result+=vec3(.267,.182,.093)*(.164+.836*weight)*(.124+.5*shadow+.376*sky)*rim;
      result+=base*(.118+.126*light)*weight;
      float glow=vBank.x*vBank.y;
      float gold=glow*(.567+.407*light)*(.764+.481*sky+.661*grain);
      float cap=smoothstep(.449,1.119,max(result.r,result.g));
      gold*=1.-.814*cap;
      result+=vec3(.369,.303,.146)*gold*(.534+.269*crest+.463*rim+.432*vState.y);
      result*=vec3(1.,.951,1.051)*(1.-.17*vBank.x*(1.-vBank.y));
      result+=vBank.x*(1.-vBank.y)*vec3(.983,.805,.733)*.039;
      // Preserve individual plies when sunlight also catches a frayed end.
      result*=1.-smoothstep(.746,1.18,max(result.r,result.g))*.146*vBank.x;
    }
  }
  if(uPly>=3&&!uFlyaways){
    vec2 napUV=vWool.xy*.057+vec2(vWool.z*.077,vState.z);
    if(uPly==4&&vState.z<2.)napUV=mix(napUV,vAxis.xy*.077+.417*vState.z,smoothstep(.932,1.031,abs(vAxis.z-.5)+.5));
    if(uPly==3&&uStudio<.5)napUV=mix(napUV,vAxis.xy*.086+.47*vState.z,smoothstep(.814,1.,t));
    float fluff=texture(uPress,napUV).r-.46;
    result+=(vec3(.026,.018,.012)+fluff*.371)*vState.y;
    alpha=.261+.739*smoothstep(.042,.462,max(0.,broad)+.58*grain+.737*fluff);
    // Unravel the lip into the clumps. Use multisample coverage so
    // the last fraction of an opaque ply feathers into the open air.
    if(uPly==4&&vState.z<2.){
      float cut=smoothstep(.373,.509,abs(vAxis.z-.5));
      float bits=texture(uWeft,napUV*2.483,-.76).r-.464;
      float skim=(1.-.632*max(.0,broad));
      float loft=smoothstep(.331,.661,abs(vAxis.z-.5)-.131*grain-.215*bits-.147*fluff);
      alpha*=1.-min(.993,skim*(loft*.988+cut*.241));
      float face=smoothstep(.918,1.006,abs(vAxis.z-.5)+.5);
      float seal=face*vOpen;
      alpha=mix(alpha,1.-smoothstep(.821,1.077,.894-.367*grain-.381*bits),seal*0.266);
      result*=1.+(fluff*.533+bits*.933-.233)*cut*skim;
      vec3 light=base*(.497+.217*shadow+.218*N.y+.144*grain+.269*fluff);
      vec3 bloom=vec3(.913,.816,.557)*(.049+.148*bits+.117*grain+.076*fluff);
      result=mix(result,light+bloom,seal*0.864);
      result+=vec3(.853,.802,.514)*vBank.x*vOpen*(.723+.426*shadow)*(0.041+0.443*(.389*grain+.288*rope+.299*crest-.183));
      result*=1.+vBank.x*vOpen*(0.254*(.511*grain+.283*rope+.467*valley-.356));
    }

  }
  ${t.offcut||""}
  if(uStudio<.5){
    result+=base*height*.086;
    float halo=pow(1.-max(0.,dot(N,V)),2.);
    vec3 gold=vec3(.44,.321,.147);
    result+=gold*halo*(.053+max(.0,nl))*(.16+.84*shadow);
    result+=vec3(.16,.105,.052)*rim*height*(.179+.821*shadow);
    // Bounced light from the surrounding mat. Integrate most of it at
    // the centre of the curl so a crossing never dyes one end to match
    // a different stripe. Plies above the ground see much less green.
    if(uPly==4&&vRound.z>.0&&uDusk<.998){
      vec4 bed=textureLod(uAge,(mix(vWorld.xz,vRound.xy,.731)+vec2(3.4,3.55))/uLawnSize,0.);
      vec3 moss=mix(mix(vec3(.338,.391,.129),vec3(.504,.544,.227),bed.g),vec3(.674,.697,.301),bed.r);
      float sun=leaves(vWorld);
      float high=smoothstep(-.002,.039,vWorld.y);
      float read=smoothstep(.327,1.421,distance(cameraPosition,vWorld));
      moss+=vec3(.212,.183,.074)*(.118*sun+.882*shadow);
      float curve=(.444-.172*read)*(.862*N.y+.171*wrap-.446)+.536*grain+.298*(crest-.293);
      float touch=mix(.181,.672,read)*vRound.z*bed.a*(1.-.302*high)*(1.-uDusk);
      result=mix(result,moss*(1.+curve-.084*(1.-valley)),touch);
    }
    result*=mix(vec3(1.),vec3(.697,.612,.576),uDusk);
  }
  if(uPly==4&&uStudio<.5&&uDusk>.01&&vWorld.y<.061){
    vec4 card=textureLod(uAge,(vWorld.xz+vec2(3.4,3.55))/uLawnSize,.0);
    vec3 dyeLot=mix(vec3(.341,.343,.13),vec3(.487,.462,.196),card.g);
    float edge=.784*(1.-smoothstep(.009,.052,vWorld.y));
    float warp=(.875+.317*N.y+.321*grain+.179*(crest-.3));
    result=mix(result,dyeLot*warp,edge*uDusk);
  }
  if(uPly==4&&vState.z<2.&&!uFlyaways&&uStudio<.5){
    float cresting=.177+.823*crest;
    float pale=clamp(.139+.433*valley+.791*grain+.282*rope,.0,1.);
    result*=1.-vOpen*(.183-.082*pale);
    result+=vec3(.83,.781,.611)*.118*vOpen*(.403+.597*shadow)*pale*cresting+
      vec3(1.,.928,.693)*.279*shine;
    result*=mix(vec3(1.),vec3(1.0109,.9917,1.048),vOpen);
  }
  #if !defined(STRAND) || STRAND>=3
  if(uStudio<.5&&vWorld.y<0.097){
    vec2 d=vWorld.xz-uFeet;
    vec2 p=vec2(dot(d,vec2(uBar.w,-uBar.z)),dot(d,uBar.zw));
    if(abs(p.x)<.92&&p.y>-.632&&p.y<1.938){
      float closed=treadBed(p);
      closed+=0.736*max(footBed(uSole[0],uSole[1],vWorld.xz),footBed(uSole[2],uSole[3],vWorld.xz));
      result*=1.-0.852*min(0.779,closed)*(1.-smoothstep(0.018,0.097,vWorld.y));
    }
  }
  #endif
  ${t.tip||""}
  coverage(alpha);
  gl_FragColor=vec4(grade(result),alpha);
}
`,w1=Ea();function Cn(t,e={},o=!1,n=o){let a=t.uStudio.swatch,i=e.LOOSE?4:e.TIP?3:e.MID?2:e.FAR?1:0,d=o?n?{CAST:1,ARCH:1}:{CAST:1}:{},h=!!e.HAIR,f=!!e.VEIL;return a||(d.STRAND=i,d.HAIR_MODE=String(h),d.VEIL_MODE=String(f)),new yo.ShaderMaterial({uniforms:{...t,uPly:{value:i},uFlyaways:{value:h},uVeil:{value:f}},defines:d,vertexShader:b1,fragmentShader:o?"void main(){gl_FragColor=vec4(1.);}":a?Ea(a):w1,alphaToCoverage:!o&&!h&&!f&&(i!==1||t.uStudio.value===1),blending:h||f?yo.NormalBlending:yo.NoBlending,transparent:h||f,depthWrite:!(h||f)})}import*as gt from"../vendor/three.module.min.js";var qr=t=>({value:t}),zr=`
uniform sampler2D uCut,uAge;
uniform vec2 uLawnSize;
uniform vec2 uFeet;
${Ws}
uniform vec3 uBird,uSit,uPalm;
uniform vec3 uCord[19];
uniform vec3 uSole[4],uKnot,uHeap;
uniform vec4 uBar;
uniform float uHasMo;
vec2 chart(vec2 p){return min(p+vec2(3.4,3.55),uLawnSize-vec2(.02,.06))/uLawnSize;}
vec3 pileColour(vec4 age){
  vec3 dark=vec3(.239,.269,.119);
  vec3 pale=vec3(.448,.449,.212);
  vec3 fresh=vec3(.81,.816,.49);
  return mix(mix(dark,pale,smoothstep(.222,.778,age.g)),fresh,age.r);
}
${Tn}
${Ks}
float compression(vec2 p){
  vec2 right=vec2(uBar.w,-uBar.z);
  vec2 dir=p-uFeet;
  vec2 local=vec2(dot(dir,right),dot(dir,uBar.zw));
  float back=max(footBed(uSole[0],uSole[1],p),footBed(uSole[2],uSole[3],p));

  vec2 body=dir-vec2(.117,-.018);
  float shade=back+.142*exp(-dot(body,body)*5.451)*(1.-uSit.z)+treadBed(local);
  float animal=pawShadow(p,0.)+.479*exp(-dot(p-uBird.xy,p-uBird.xy)*668.)*uBird.z;
  // These nineteen points only contribute in the close-up. Even a
  // short piece of brown wool should cast a shadow where it touches.
  if(uKnot.z>0.){
    vec2 r=(p-uKnot.xy)*vec2(.903,1.139);
    float piled=smoothstep(.2,1.,uKnot.z);
    float ground=dot(r,r);
    if(ground<mix(.777,.066,piled)){
      float d=1.;
      for(int j=0;j<19;j++){
        vec2 q=p-uCord[j].xz;
        float h=max(.0,uCord[j].y-.014);
        d=min(d,dot(q,q)+h*h*.477);
      }
      animal+=.611*exp(-d*1991.)+.239*exp(-d*612.)+.543*exp(-ground*174.)*piled;
    }
  }
  if(uHeap.z>0.){
    vec2 r=(p-uHeap.xy)*vec2(.947,1.289);
    animal+=.782*exp(-dot(r,r)*84.)*uHeap.z;
  }
  vec2 chair=p-uSit.xy;
  vec2 palm=p-uPalm.xy;
  float rest=(.69*exp(-dot(chair,chair)*16.)+.27*exp(-dot(chair,chair)*58.))*uSit.z+
    .821*exp(-dot(palm,palm)*247.)*uPalm.z;
  return clamp(shade*uHasMo+animal+rest,0.,.896);
}
`,q1=`
varying vec3 vP;
uniform vec4 uDent;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  vP=p.xyz;
  if(uDent.w>.0){
    vec2 q=p.xz-uDent.xy;
    float warp=exp(-dot(q,q)*66.);
    p.y+=uDent.z*warp;
    p.xz+=q*warp*(uDent.z*3.12);
  }
  gl_Position=projectionMatrix*viewMatrix*p;
}
`,z1=`
varying vec3 vP;
uniform vec4 uSatin,uDent;
uniform sampler2D uWeft,uDown;
${jt}
${zr}
void main(){
  vec2 uv=chart(vP.xz);
  // Keep the cloth reveal in sync with the collapsing strand.
  float sewn=smoothstep(.1,.91,texture(uAge,uv).a);
  vec2 p=vP.xz;
  // The cloth plate stores overcast, raking light and height in that
  // order. A broad second sample picks up small differences of pressure.
  float clear=castAt(vP,vec3(0.,1.,0.),1.);
  float shadow=clear*leaves(vP);
  float direct=mix(smoothstep(.016,.96,shadow),clamp(shadow,0.,1.),.249);
  vec3 V=normalize(cameraPosition-vP);
  vec2 scale=vec2(.827,1.178);
  vec2 drift=p*scale;
  vec2 walk=V.xz/max(.189,V.y)*scale;
  vec2 ds=dFdx(drift),dt=dFdy(drift);
  // At a grazing angle trace the upper surface of the matted fibre.
  // Use a soft intersection on the broad height signal and then take
  // the surface sample with the original footprint, stable in a pan.
  float footprint=max(length(ds),length(dt));
  float visible=1.-smoothstep(.003,.012,footprint);
  float relief=.0;
  if((uStudio>.5||uDusk>.0001)&&visible>.004){
    vec2 stride=.018*walk;
    float d=.438;
    for(int j=0;j<5;j++){
      float pile=textureLod(uPress,drift+d*stride,1.89).b-.473;
      d-=.147*smoothstep(.0,.139,d-pile);
    }
    relief=d*visible;
  }
  vec3 n=textureGrad(uPress,drift+relief*.018*walk,.807*ds,.807*dt).rgb-vec3(.452,.463,.47);
  vec2 lay=mat2(.851,.548,-.548,.851)*p;
  vec3 b=texture(uPress,lay*vec2(.212,.364),-.417).rgb-vec3(.452,.463,.47);
  float tufts=texture(uNap,p*.729,-.13).r-.367;
  float lint=texture(uNap,p*1.297).r-.367;
  float thread=mix(n.r,n.g,direct);
  float broad=mix(b.r,b.g,direct);
  vec3 normal=normalize(vec3((n.r-n.g)*.991,1.,-.319*b.b));
  float knots=texture(uCloth,p*.934+vec2(.2,.35)).r-.5;
  float ribs=texture(uCloth,p*vec2(.243,1.37)).r-.5;
  float ridge=smoothstep(.053,.19,knots+.571*ribs);
  // Lay the combed fibres on the long bias. An oblique second pass
  // offsets the weft, sharing relief with the primer beneath it.
  vec2 bias=uStudio>.5?vec2(0.8059,-0.5920):vec2(-0.307,-0.952);
  mat2 loom=mat2(bias.x,-bias.y,bias.y,bias.x);
  vec2 card=loom*(p+V.xz*(relief*.011/max(.18,V.y)));
  vec2 weave=card*(uStudio>.5?vec2(1.121,0.8822):vec2(0.297,0.434));
  vec2 crossed=uStudio>.5?mat2(.178,.984,-.984,.178)*card:mat2(.767,.642,-.642,.767)*card;
  vec2 knotsUV=crossed*(uStudio>.5?vec2(1.4461,1.248):vec2(1.052,.864))+vec2(.17,.37);
  vec2 warp=.017*sin(card.yx*vec2(7.38,10.41))+.005*sin(card.yx*vec2(29.69,22.479));
  if(uStudio<.5)warp=0.009*sin(card.yx*vec2(5.22,7.19))+0.0024*sin(card.yx*vec2(27.74,24.61));
  float felt=textureGrad(uWeft,weave+warp,dFdx(weave)*.734,dFdy(weave)*.734).r-.497;
  float slub=textureGrad(uWeft,knotsUV+.49*warp,dFdx(knotsUV)*.87,dFdy(knotsUV)*.87).r-.497;
  // Light scatters more strongly along the raised fibres when seen
  // against their lay. The underlying material stays fixed as Mo turns.
  float across=smoothstep(-.698,.596,-V.z);
  float flock=felt+.675*slub;
  if(uStudio<.5)flock=mix(0.682,0.634,across)*felt+mix(0.239,0.267,across)*slub+.048*thread;
  else flock=flock*1.017+.173*thread;
  // Cut and uncut follow the same silhouette as the stems. Between
  // two laid stripes some fibre ends still cross the parting.
  vec2 crossBias=.048*n.rg+.043*b.gb+.038*vec2(ribs,knots);
  vec2 stray=vec2(slub,felt);
  vec2 lean=uStudio>.5?clamp(crossBias+.064*stray,vec2(-.018),vec2(.018)):
    clamp(crossBias+.101*stray,vec2(-.022),vec2(.022));
  vec4 age=texture(uAge,uv+lean/uLawnSize);
  vec3 face=pileColour(age);
  float tuft=texture(uNap,crossed*vec2(.913,1.611)+warp,-.473).r-.367;
  float rub=tuft+.319*lint-.259*thread;
  float bump=flock*1.037+thread*.352+broad*.282+tufts*.146+lint*.122+ribs*.117+relief*.111;
  float loops=(max(0.,-.097-tufts)+.734*max(0.,-.113-lint))*(.479+.571*n.b)+max(0.,flock-.114)*.477;
  vec2 edge=vP.xz-uBar.xy;
  float spread=smoothstep(.179,.401,length(edge))*(1.-smoothstep(.65,.96,length(edge)));
  vec3 deep=vec3(.122,.178,.073)+vec3(.109,.142,.036)*spread;
  float penumbra=0.;
  vec2 inset=vec2(.13,.075)/uLawnSize;
  for(int j=0;j<8;j++){
    float occ=texture(uCut,uv+disc[j]*inset*1.534).r;
    penumbra+=occ*.125;
  }
  float shade=compression(p);
  float occlusion=mix(.648,1.,penumbra)*(1.-shade*(.734+.266*sewn));
  vec3 dye=mix(deep,face,sewn);
  dye*=1.+bump;
  dye+=vec3(1.042,.973,.699)*max(0.,flock+.012)*.408;
  dye+=(loops-.029)*vec3(1.33,1.27,1.014);
  dye+=vec3(.148,.129,.073)*b.b+vec3(.588,.529,.251)*max(-.087,rub)*visible;
  dye+=ridge*vec3(.067,.065,.046);
  dye+=max(0.,tufts+.31*lint)*.183;
  vec3 result=vec3(0.);
  if(uStudio>.5){
    dye+=vec3(1.01,.964,.772)*max(.0,lint-.127)*.577;
    result=lit(vP,normal,vec3(0.,1.,0.),V,dye,occlusion,1.,shadow);
    float high=smoothstep(.418,.833,max(result.r,result.g));
    result*=mix(vec3(1.019,1.031,1.013),vec3(1.011,1.,1.136),high)*(1.022-.136*high);
  }
  else if(uDusk>.0001){
    // At dusk the two directions of the pile still have different
    // reflectance. Let the paler combs lift out of a cool, soft shadow.
    float along=smoothstep(.082,.918,age.g);
    float warm=exp(-.067*dot(p+vec2(.55,4.7),p+vec2(.55,4.7)));
    vec3 dusk=mix(vec3(.341,.343,.13),vec3(.487,.462,.196),along);
    dusk+=vec3(.114,.061,.031)*warm+age.r*vec3(.089,.116,.063);
    vec3 heap=texture(uPress,p*vec2(.195,.234)+.037*b.rb,-.581).rgb-vec3(.452,.463,.47);
    float clump=(b.g-n.g)*.117+b.b*.298+heap.g*.731+heap.b*.362;
    dusk*=1.+.564*bump+.425*clump;
    dusk+=.729*(ridge*vec3(.058,.066,.039)+tufts*.083);
    dusk+=max(0.,tufts+.393*lint)*.0801;
    dusk+=vec3(.691,.707,.446)*max(0.,flock-.016)*.1203;
    dusk+=vec3(.813,.798,.517)*loops*.2421;
    float layShade=textureGrad(uPress,card*vec2(.493,.527),ds*1.641,dt*1.641).r-.452;
    float furrow=texture(uNap,vec2(card.x*.53,card.y*.724),-.22).r-.388;
    dusk+=vec3(1.,.935,.64)*(.314*layShade+.316*furrow);
    dusk=mix(deep*(.65+bump),dusk,sewn);
    dusk*=mix(vec3(.756,.781,.892),vec3(1.),clear);
    result=dusk*(occlusion*.845+.155);
  }
  if(uStudio<.5&&uDusk<.9999){
    // Fine loops under the longer nap. The low raking light and the
    // diffuse sky see the same tiny bridged hollows, in different ratios.
    float along=smoothstep(.192,.805,age.g);
    float full=1.-smoothstep(.433,.881,V.y);
    float sun=direct;
    mat2 comb=mat2(.975,0.2221,-0.2221,.975);
    vec2 coarse=comb*p;
    vec2 crosswise=mat2(.867,-.498,.498,.867)*p;
    vec2 roll=coarse*vec2(.59,.267);
    vec2 lining=crosswise*vec2(.3088,.2231);
    vec2 dx=dFdx(roll)*.697,dy=dFdy(roll)*.697;
    // The bright curled tips lie above the more compact, soft layers.
    vec3 dip=textureGrad(uDown,lining+.294*warp,dFdx(lining)*.82,dFdy(lining)*.82).rgb-.5;
    vec2 offset=dip.gb*.0036+vec2(knots,ribs)*.002+.28*warp;
    vec2 knot=roll+offset+.005*dip.gb;
    float loft=.015*(1.-.947*age.b)*(1.-smoothstep(.0042,.017,footprint));
    vec2 rake=comb*V.xz*vec2(.743,.336)/max(.249,V.y);
    vec2 line=rake*loft;
    // A wide footprint gives a stable height. Step once along the eye
    // ray, then let the closest curls regain their full contrast.
    float where=textureGrad(uDown,knot,dx*1.382,dy*1.382).b-.5;
    vec3 pile=textureGrad(uDown,knot+line*where,dx,dy).rgb-.5;
    float highNap=pile.b-where;
    pile.rg+=highNap*.358;
    float top=mix(pile.r,pile.g,.69*sun);
    float fly=mix(dip.r,dip.g,sun);
    // Narrow fibres spanning the clefts. Keep the same orientation on
    // the whole patch, opening the loose ends in the brighter direction.
    vec2 drift2=mat2(0.9874,-0.1583,0.1583,0.9874)*p*vec2(1.0530,.589);
    vec3 veil=textureGrad(uDown,drift2+.212*warp-offset,.712*dFdx(drift2),.712*dFdy(drift2)).rgb-.5;
    float fine=mix(veil.r,veil.g,sun);
    float tufting=.572*fine+0.6075*top+.231*fly+.116*felt+.106*slub;
    float clump=(.691-.077*across)*tufting+.085*pile.b+.076*thread;
    // Dyed fibres have a pale side and an olive core. Sliding a blade
    // across the backing changes which side faces the low sun.
    float beam=mix(sun,smoothstep(.062,.964,shadow+.54*clump),.58);
    float fresh=age.r*sewn;
    float loose=1.-along;
    vec3 straw=vec3(1.,.924,.613);
    vec3 dark=vec3(.319,.374,.136)+beam*vec3(.132,.102,.056);
    vec3 pale=vec3(.546,.574,.217)+beam*vec3(.19,.153,.098);
    vec3 standing=vec3(.818,.811,.431)+beam*vec3(.128,.099,.064);
    pale+=straw*(.071*across-.024)*full;
    dark+=straw*across*(.092+.007*full);
    dark-=vec3(.97,.898,.473)*.019*(1.-across)*beam;
    vec3 day=mix(mix(dark,pale,along),standing,age.r*(1.+(1.-age.r)*.512));
    float sheen=.017+.061*beam-along*(.01+.041*beam*(2.-across));
    // The baked pile stores three independent signals in RGB. Loose
    // ends that catch the sun in green rise above the height in blue.
    float curl=smoothstep(-.059,.11,clump)-.411;
    float linty=clamp(.21*thread+.4*top+.24*fly+.249*fine,-.314,.366);
    float bright=smoothstep(.042,.235,linty+.291*lint+.134*thread);
    float tip=.719*pile.g+.414*veil.g+.247*dip.r-.411*pile.b;
    float sparks=.217*(smoothstep(.059,.316,tip+.082*thread)-.144);
    sparks+=.142*(smoothstep(.014,.184,veil.g-.386*veil.b-.112)-.045);
    sparks*=mix(.83+.17*across,.15,along)*(.411+.781*beam);
    float rime=clamp(.311*(pile.g-pile.r)+.487*veil.g+.242*dip.g-.263*clump,-.152,.334);
    sparks+=.192*(smoothstep(.073,.29,rime)+.19*rime-.029)*(.556+1.151*beam)*(.728+.306*across);
    sparks+=.059*(.29+1.024*beam)*(veil.g+.62*top)*(.562+.438*full);
    day+=straw*(sparks+sheen*(1.-age.r)-.023);
    // Even at a sharp change of lay a few loose ends curl across the seam.
    float lip=1.-smoothstep(.153,.485,abs(age.g-.5));
    float fibres=.176*(.587*fine+.314*thread+.648*top)+.085*linty;
    day*=1.+((.2723+.178*beam)*clump+.071*curl)*(1.-.16*age.r);
    day+=straw*(fibres+bright*(.051+.093*beam)+.047*lip*(.585+2.693*fine+.313*beam))*(1.-.251*age.r);
    day+=vec3(.687,.818,.391)*bright*(.089+.041*beam)*loose;

    float foot=clamp(1.-dot(vP.xz-uFeet,vP.xz-uFeet)*1.913,.0,1.);
    float bowl=1.-smoothstep(.098,.503,occlusion);
    float hollow=min(.921,(1.-occlusion)*(.711+.221*bowl));
    day*=1.-hollow*(1.-fresh*(.848-.567*bowl));
    day*=mix(vec3(.901,.919,.958),vec3(1.),clear)*(1.-.165*foot*bowl);
    if(fresh>.0){
      // The just-cut ends stand up. More sky can reach them. Contact
      // with the boot, catcher and tyres closes off the little hollows.
      float rim=1.-smoothstep(.371,1.277,length(edge));
      float sky=smoothstep(.191,.736,occlusion);
      float exposed=smoothstep(.417,.914,occlusion);
      float shadowed=1.-smoothstep(.632,1.,occlusion);
      float plane=smoothstep(.39,.716,V.y)*(1.-.858*rim);
      day+=straw*fresh*(.718+.282*full)*(.123*(1.-beam)-.071*foot)*(.319+.681*occlusion);
      day-=max(vec3(0.),day-vec3(.761,.769,.429))*fresh*.582;
      day+=straw*fresh*(1.-foot)*(.023*(1.-across)+.082*(1.-clear));
      day*=1.-fresh*(.018+.138*(1.-clear))*foot;
      float scatter=sky*(1.-across)*(1.-.89*foot)*(.322*(1.-occlusion)+.051*full);
      scatter+=(.15*top+.147*fine-.021)*(.5+.5*full);
      scatter+=(.04174*rim+.02*sky)*(.702+.298*occlusion);
      scatter+=(.025*(1.-plane)+.153*shadowed*sky+.016*across+.012)*(1.-foot*.74);
      float polish=.073*(1.-foot)*(1.-.719*across)*(1.-.79*full);
      vec3 under=vec3(.94,.781,.517)*polish+vec3(.125,.069,.0609)*plane;
      under+=vec3(.931,.841,.523)*.039*(1.-rim)*smoothstep(.27,.81,V.y);
      day+=fresh*(straw*scatter-under);
      // Ease the hottest highlights back into the dye without losing
      // the shadow of an individual curl against a sunlit stripe.
      float lift=smoothstep(.623,.879,dot(day,vec3(.286,.601,.113))-.676*clump);
      float distanceFade=1.-smoothstep(1.739,3.282,length(vP-cameraPosition));
      vec3 tone=vec3(1.081,.936,.641)*((.039+.097*lift)*(.438+.562*exposed)-.048*across);
      tone+=vec3(.072,.041,.0328)*(1.-rim)*plane;
      float hair=.078*(1.-exposed)*sky+.227*linty+.059*distanceFade*rim*(1.-shadowed);
      day+=fresh*(straw*hair-tone+direct*vec3(.93,.871,.644)*(.059*(beam-.397)+.083*bright));
    }
    day+=straw*(1.-age.r)*(.654+.346*beam)*(.072*along-.041)*(1.-across);
    float gaps=smoothstep(.128,1.02,shadow+.166*clump);
    float glimmer=(.151*gaps-.034)*(1.-0.2700); 
    float highNapLight=(gaps-.453)*.137*clump;
    day+=straw*(1.-age.r)*(glimmer+highNapLight)*mix(.612,1.,along)*(.91+.09*across);
    day+=vec3(.94,.801,.524)*age.r*(gaps-.4)*.048*(.184+.816*occlusion);
    day-=straw*(1.-age.r)*along*.048*(1.-across);
    day+=vec3(.983,.931,.644)*(.018*(1.-age.r)+.012*age.r);
    // The pale, brushed side receives more sky than the low pile.
    // Keep the direction visible through soft pockets of moving shade.
    float rakeDay=(.912+.088*full)*(1.-age.r)*(.373+.627*occlusion);
    float washed=smoothstep(.028,.966,beam);
    float cleared=clamp(clear*.76+.24*occlusion,0.,1.);
    float shadeLift=0.0340*(1.-0.9000*washed)*(.19+.81*cleared);
    float low=0.0810*(.62+.38*across)*(.824+.356*beam);
    float resole=along*shadeLift-(1.-along)*low;
    day+=rakeDay*straw*(resole-0.0290)*(.896+.26*clump);
    day-=vec3(.936,.916,.472)*0.0450*across*along*rakeDay;
    day+=vec3(-.003,.009,-.004)*(1.-age.r)*(.3+.7*cleared);
    day+=straw*(.564-washed)*0.1500*(.229+.133*age.r-.111*(1.-along))*(.338+.662*cleared);
    day*=1.-0.0610*across*age.r*(.439+.561*washed)*(.469+.531*cleared);
    day+=vec3(.191,.197,.086)*0.8480*clump;
    day-=vec3(.209,.19,.143)*0.0080*bright;
    float border=smoothstep(.0,.598,penumbra);
    deep+=vec3(.86,.94,.413)*(.077+.315*border);
    vec3 bed=deep*(.931+1.292*clump+.31*beam)+.132*vec3(.77,.704,.296)*max(.0,clump+.172)*border;
    day=mix(bed,day,sewn);
    day*=1.-.827*(1.-smoothstep(.194,.967,penumbra))*sewn;
    if(uDusk>.0001)result=mix(day,result,uDusk);
    else result=day;
  }
  if(uDent.w>.0){
    vec2 q=p-uDent.xy;
    float a=dot(q,q);
    float pinch=exp(-a*67.);
    float rake=dot(q,uSun.xz)*uDent.z*84.;
    result*=1.+pinch*rake-uDent.w*(.674*exp(-a*367.)+.153*pinch);
  }
  if(uSatin.w>.29){
    // Fold onto the nearest octant. A soft pocket remains just
    // beyond the last raised stitch. Only expose it as the yarn lands.
    vec2 q=p-uSatin.xy;
    float a=uSatin.z;
    vec2 x=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
    vec2 u=abs(x);
    float r=max(max(u.x,u.y),.707107*(u.x+u.y));
    float z=min(min(u.x,u.y),.707107*abs(u.x-u.y));
    float t=clamp((r-.334)*.804,0.,1.);
    float w=.081+.172*pow(sin(1.964*t),1.78)+.096*t;
    float dist=length(vec2(max(r-1.244,0.),z))-w;
    float shade=.268*(1.-smoothstep(-.021,.099,dist));
    if(uSatin.w<8.){
      float petal=mod(floor(atan(x.y,x.x+.0001)*1.27324+.5),8.);
      shade*=smoothstep(.391,.762,uSatin.w-petal-.267*t);
    }
    result*=1.-shade;
  }
  // Flatten the highlights under the shoe. As pressure comes off,
  // a narrow, pale flash precedes the raised nap.
  float pressure=age.b*(1.-uDusk);
  result+=pressure*(vec3(.072,.074,.022)-.756*flock*face);
  // The close side of a stripe shows shorter, tangled lengths over
  // the compressed knots. Use the same fleece at two fibre pitches,
  // each one fading out before a thread can cross a pixel in a pan.
  float fine=1.-smoothstep(.00071,.00319,footprint);
  if(fine>.001){
    vec2 sample0=mat2(.871,.493,-.493,.871)*card;
    vec2 twist=.008*sin(sample0.yx*48.73)+.019*sin(crossed*23.14);
    float weft=textureGrad(uWeft,card*vec2(4.233,3.197)+twist,ds*3.74,dt*3.74).r-.492;
    float twist2=textureGrad(uWeft,sample0*vec2(8.076,7.413)+warp*2.31,ds*6.373,dt*6.373).r-.492;
    float tooth=textureGrad(uPress,crossed*6.42,ds*5.716,dt*5.716).g-.463;
    float exposed=weft+.79*twist2+.594*tooth;
    float tuftGain=fine*mix(.282,.727,sewn)*(1.-.113*uDusk);
    if(uStudio<.5)tuftGain*=mix(.91,1.,uDusk);
    result*=1.+(exposed*.839-.019)*tuftGain;
    result+=vec3(.795,.701,.483)*max(.0,exposed-.106)*tuftGain*(.368+.497*direct);
  }
  result*=.91+.09*sewn;
  gl_FragColor=vec4(grade(result),1.);
}
`;function k1(t,e){let o=ft(642),n=[],a=0,i=e?5:4,d=e?46:43,h=e?11:8,f=[],c=[],x=[],p=(u,m,v,w,O,W,b,y,V,B,g)=>{let C=f.length/3,H=a++%i===0?c:n;for(let J=0;J<=B;J++){let S=J/B,P=L(S*Math.PI),T=S*y*(e?1:1.16)+b,F=w*(e?1:.79)*(S-.5)+P*O*(e?.603:.779)*L(T),U=e?O*($(T)-.5):O*(.882*($(T)-.5)+P*.238*L(3.7*T));f.push(u+F*$(v)-U*L(v),-4e-4+W*(P+.16*L(T))+83e-5*S,m+F*L(v)+U*$(v)),x.push(V+g*P*(e?1:.981)+.089*L(S*16.35+b)),J&&H.push(C+J-1,C+J)}};for(let u=0;u<d;u++){let m=o(-.089,.089),v=o(-.089,.089),w=o(-.693,.693)+(u%3?0:o(-1.76,1.76)),O=u<9?2:1;for(let W=0;W<O;W++){let b=a%i===0,y=o(-.243,.314)+(b?.184:.052)-(e?0:.017),V=o(.0041,.0113)*(b?1.262:1)*(e?1:1.113),B=w+o(-.225,.225);p(m+o(-.005,.005),v+o(-.006,.006),B,b?o(.022,.057):o(.018,.043),o(.0018,.0073),V,o(0,Ee),o(4.812,8.9),y,h,o(.096,.233))}}let r=new gt.Float32BufferAttribute(f,3),s=new gt.Float32BufferAttribute(x,1),l=new gt.ShaderMaterial({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      ${zr}
      attribute vec4 tuft;attribute float shade,reach;uniform float uDusk;
      varying vec3 vWorld,vDye;
      varying float opacity;
      void main(){
        vec2 p=tuft.xy+mat2(tuft.zw,-tuft.w,tuft.z)*position.xz;
        vWorld=vec3(p.x,position.y,p.y);
        vec2 uv=chart(p);
        vec4 age=textureLod(uAge,uv,0.);
        vWorld.y*=1.-age.b*.941;
        vWorld.xz+=position.y*age.b*vec2(.44,-.37);
        vDye=mix(pileColour(age),vec3(.261,.283,.118)+age.g*vec3(.177,.158,.077),uDusk)+shade*vec3(1.158,1.049,.777)*(1.-.619*uDusk);
        opacity=age.a*reach*(1.-.41*uDusk);
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }
    `,fragmentShader:`
      varying vec3 vWorld,vDye;
      varying float opacity;
      ${jt}
      ${zr}
      void main(){
        float castShadow=contact(vWorld,vec3(0.,1.,0.));
        float level=uStudio>.5?.486:.5046;
        vec3 curl=vDye*(.876+.589*castShadow);
        if(uStudio<.5)curl=vDye*(.876+.436*castShadow)+vec3(1.,.886,.491)*.084*castShadow;
        gl_FragColor=vec4(curl*(1.-.199*uDusk)*(1.-compression(vWorld.xz)),level*opacity);
      }
    `}),k=new gt.Group,z=[c,n].map((u,m)=>{let v=new gt.InstancedBufferGeometry,w=new gt.InstancedBufferAttribute(new Float32Array(1600*4),4),O=new gt.InstancedBufferAttribute(new Float32Array(1600),1);w.setUsage(gt.DynamicDrawUsage),O.setUsage(gt.DynamicDrawUsage),v.setAttribute("position",r),v.setAttribute("shade",s),v.setIndex(u),v.instanceCount=0,v.setAttribute("tuft",w),v.setAttribute("reach",O);let W=new gt.LineSegments(v,l);return W.frustumCulled=!1,W.renderOrder=1,k.add(W),{geo:v,batch:w,gain:O,object:W,full:e?m?1.081:2.072:m?1.31:2.18,fall:e?m?2.39:3.869:m?2.87:3.913}});return{mesh:k,layers:z}}function Qa(t,e,o,n=!1){let a=n?2:to,i=n?2:Ut,d=e.cols*e.rows,h=new Float32Array(d).fill(-200),f=new Float32Array(d),c=new Uint8Array(d*4),x=new Uint16Array(d),p=0,r=ae=>{let ce=new gt.DataTexture(ae,e.cols,e.rows,gt.RGBAFormat);return ce.magFilter=ce.minFilter=gt.LinearFilter,ce.needsUpdate=!0,ce},s=r(e.mask),l=r(c);Object.assign(o,{uCut:qr(s),uAge:qr(l),uLawnSize:qr(new gt.Vector2(.04*e.cols,.04*e.rows))});let k=new gt.PlaneGeometry(a,i,Qt(a*19),Qt(i*19));k.rotateX(-Math.PI/2);let z=ft(5492),u=k.attributes.position;for(let ae=0;ae<u.count;ae++)u.setY(ae,z(-98e-5,.00113));let m=new gt.Mesh(k,new gt.ShaderMaterial({uniforms:o,vertexShader:q1,fragmentShader:z1}));m.renderOrder=9;let{mesh:v,layers:w}=k1(o,n),O=new gt.Group;O.add(m,v),t.scene.add(O);let W=[];for(let ae=-a*.5+.09;ae<a*.5;ae+=.18)for(let ce=-i*.5+.09;ce<i*.5;ce+=.18){let D=z(-.432,.432)+(z()>.5?0:Math.PI)-(n?.586:z()>.41?1.942:1.291);W.push(n?[ae,ce,$(D),L(D)]:[ae+z(-.032,.032),ce+z(-.028,.028),$(D),L(D)])}let b=new Float32Array(d),y=new Uint32Array(d),V=0,B=-1;function g(ae,ce,D,se){if(se<.001)return;let Y=(ae+Ht)*25-.5,re=(ce+Rt)*25-.5,fe=25*D,le=Le(e.cols-1,Ae(Y+fe)),Q=Le(e.rows-1,Ae(re+fe));for(let E=pe(0,Math.ceil(re-fe));E<=Q;E++){let R=(E-re)*(E-re);for(let oe=pe(0,Math.ceil(Y-fe));oe<=le;oe++){let _=E*e.cols+oe;if(!e.mask[_*4])continue;let ee=se*(1-K(.083,1,((oe-Y)*(oe-Y)+R)/(fe*fe)));ee<=b[_]||(b[_]||(y[V++]=_),b[_]=ee)}}}function C(ae){if(n||ae<=B)return;let ce=ae-B;B=ae;let D=Math.exp(-ce*6.873),se=0,Y=!1;for(let le=0;le<p;le++){let Q=x[le],E=Qt(255*K(0,.08,ae-h[Q]));E!==c[Q*4+3]&&(c[Q*4+3]=E,Y=!0),E<255&&(x[se++]=Q)}p=se,se=0;for(let le=0;le<V;le++){let Q=y[le],E=b[Q]*D;E<=.012?(b[Q]=0,c[Q*4+2]=0,Y=!0):(b[Q]=E,y[se++]=Q)}V=se;let re=o.uBar.value;for(let le of[-1,1])for(let Q of[-Wt.back,Wt.front])g(re.x+Q*re.z+.283*le*re.w,re.y+Q*re.w-.283*le*re.z,.069,.786);let fe=o.uSole.value;for(let le=0;le<4;le+=2){let Q=fe[le],E=fe[le+1];for(let R=0;R<4;R++){let oe=R/3,_=Q.y+(E.y-Q.y)*oe;g(Q.x+(E.x-Q.x)*oe,Q.z+(E.z-Q.z)*oe,.122,1-K(.004,.039,_))}}for(let le=0;le<V;le++){let Q=y[le],E=Q*4+2,R=Qt(b[Q]*255);R!==c[E]&&(c[E]=R,Y=!0)}Y&&(l.needsUpdate=!0)}let H=new Uint8Array(d),J=new Uint16Array(d),S=[],P=0;n||(e.onLay=ae=>{H[ae]||(H[ae]=1,J[P++]=ae)});function T(ae,ce,D=!1){let se=!1,Y=[];for(let fe=0;fe<(n?d:P);fe++){let le=n?fe:J[fe],Q=4*le;if(H[le]=0,!e.mask[Q])continue;let E=e.mask[Q+2]-127.5,R=e.mask[Q+3]-127.5,oe=(Math.abs(E)>Math.abs(R)?E:R)<0?255:0;if(h[le]<-160)h[le]=ae,n||(x[p++]=le),ce&&ce(le);else if(c[Q+1]===oe)continue;f[le]=ae,c[Q+1]=oe,n&&(c[Q+3]=255),Y.push(le),se=!0}P=0,Y.length&&S.push({lit:Y,at:f[Y[0]],last:-1,finishing:D});let re=0;for(let fe of S){let le=fe.finishing?.296:10,Q=(1-K(0,le,ae-fe.at))*(fe.finishing?.78:1),E=Qt(255*Q*(.136+.864*Q));if(E!==fe.last){for(let R of fe.lit)f[R]===fe.at&&(c[4*R]=E);fe.last=E,se=!0}ae-fe.at<le+.1&&(S[re++]=fe)}S.length=re,se&&(l.needsUpdate=!0,s.needsUpdate=!0)}function F(){P=0,H.fill(0),S.length=0,p=0,h.fill(-200),f.fill(0),c.fill(0),b.fill(0),B=-1,V=0,l.needsUpdate=s.needsUpdate=!0}let U=new gt.Vector3;function G(ae,ce){let D=ae.position,se=n?2.72:ie((t.scale||802)/896,.673,1.39),Y=1/(se*se),re=D.y*D.y*.33;for(let fe of w)fe.geo.instanceCount=0;for(let[fe,le,Q,E]of W){let R=((fe-D.x)**2+(le-D.z)**2+re)*Y;if(R>19.697||!e.isCut(fe,le))continue;U.set(fe,0,le);let oe=!0;for(let ee of ce.planes)if(ee.distanceToPoint(U)<-.19){oe=!1;break}if(!oe)continue;let _=Math.sqrt(R);for(let{geo:ee,batch:me,gain:qe,full:ge,fall:Ce}of w){if(_>=Ce)continue;let Oe=ee.instanceCount++;me.setXYZW(Oe,fe,le,Q,E),qe.setX(Oe,1-K(ge,Ce,_))}}for(let{geo:fe,batch:le,gain:Q,object:E}of w){let R=fe.instanceCount;E.visible=R>0,R&&(le.clearUpdateRanges(),le.addUpdateRange(0,R*4),le.needsUpdate=!0,Q.clearUpdateRanges(),Q.addUpdateRange(0,R),Q.needsUpdate=!0)}}return{group:O,surface:m,mesh:v,reset:F,refresh:T,wisps:G,times:h,pressure:C}}import*as dt from"../vendor/three.module.min.js";import{Vector3 as _a}from"../vendor/three.module.min.js";function $a(){let t,e,o,n,a,i,d,h,f,c,x,p,r,s,l,k,z=new Float64Array(4),u,m,v,w,O,W,b=!1;function y(){o=void 0,b=!1}function V(R,oe,_,ee=0){k=.036*ee,n=R.x-t,a=R.z-e,i=Qe(oe-o),t=R.x,e=R.z,o=oe,_>0&&n*n+a*a<.06&&we(i)<.5||(n=a=i=0);let me=_>0?1/_:0;x=n*me,p=a*me,r=i*me}function B(R){let oe=o+i*(R-1);if(f=L(oe),c=$(oe),d=t+n*(R-1),h=e+a*(R-1),s=x*c-p*f,l=x*f+p*c,b=Gs(d,h,f,c,z),b){let{heave:_,rake:ee,bank:me}=Ps(z);O=_,m=L(ee),u=$(ee),w=L(me),v=$(me),W=_+.106*(u*v-1)+.242*m}}let g,C,H,J,S,P,T;function F(R,oe,_,ee,me,qe,ge=0,Ce=0){R>=g||(g=R,C=oe,H=_,J=ee,S=s+r*qe,P=ge,T=l-r*me+Ce)}function U(R,oe,_,ee,me,qe,ge,Ce,Oe,be=0){let j=we(we(R)-be)-ee,N=we(oe-Ce)-me,q=we(_-Oe)-qe,M=pe(j,N,q);if(M>=g)return;let he=(R<0?-1:1)*(we(R)<be?-1:1),ue=oe<Ce?-1:1,Z=_<Oe?-1:1,I=pe(j+ge,0),ne=pe(N+ge,0),A=pe(q+ge,0);if(I*ne+ne*A+A*I>0){let te=Mt(I*I+ne*ne+A*A);F(te-ge,he*I/te,ue*ne/te,Z*A/te,R,_)}else F(M,M===j?he:0,M===N?ue:0,M===q?Z:0,R,_)}function G(R,oe,_,ee,me,qe){let ge=pe(ee-oe,oe-me),Ce=Mt(R*R+_*_),Oe=Ce-qe,be=pe(ge,Oe);if(be>=g)return;let j=Ce>1e-5?1/Ce:1,N=oe*2<ee+me?-1:1,q=pe(0,Oe+.008),M=pe(0,ge+.008);if(q*M>0){let he=Mt(q*q+M*M);F(he-.008,q*R*j/he,M*N/he,q*_*j/he,R,_)}else be===ge?F(be,0,N,0,R,_):F(be,R*j,0,_*j,R,_)}function ae(R,oe,_){let ee=we(R),me=ee-Le(.202,ee),qe=oe-.7,ge=_+.72,Ce=ee>.106?.054:.03,Oe=Mt(me*me+qe*qe+ge*ge);Oe-Ce<g&&Oe>0&&F(Oe-Ce,Math.sign(R)*me/Oe,qe/Oe,ge/Oe,R,_);let be=Le(1,pe(0,((oe-.25)*.444-(_+.235)*.477)/.424665));me=ee-(.221+.01*L(3.142*be)-.006*be),qe=oe-.25-.444*be,ge=_+.235+.477*be,Oe=Mt(me*me+qe*qe+ge*ge),Oe>0&&F(Oe-.023,Math.sign(R)*me/Oe,qe/Oe,ge/Oe,R,_)}function ce(R,oe,_){if(!(oe>.511)){if(_<-.123&&_>-.383&&oe>.115&&oe<.363&&we(R)>.129&&(U(R,oe,_,.033,.067,.047,.017,.238,-.236,.219),U(R,oe,_,.021,.032,.031,.017,.269,-.242,.251)),oe>.169&&(G(R,oe,_,.21,.437,.186),oe>.386&&G(R,oe,_,.413,.476,.089)),_<-.244&&oe<.453){if(oe>.324&&we(R)<.114){let ee=we(R)-.012,me=pe(0,oe-.354),qe=_+.432,ge=Mt(ee*ee+me*me),Ce=ge>1e-5?.052/ge:0,Oe=(ee>0?ee*(1-Ce):0)*Math.sign(R),be=ee>0?me*(1-Ce):me-.052,j=Mt(Oe*Oe+be*be+qe*qe);j>1e-5&&F(j-.016,Oe/j,be/j,qe/j,R,_)}if(oe>.249&&U(R,oe,_,.203,.046,.122,.026,.318,-.45),oe<.339){let ee=(oe-.184)*7.96;U(R,oe,_,.2+k*pe(0,1-ee*ee),.129,.123,.026,.184,-.448)}}oe>.287||U(R,oe,_,.28,.086,.33,.024,.139,0)}}function D(R,oe,_){if(oe>.207&&oe<.863&&_<-.176&&_>-.823){let ve=b?W*(1+.692*(_+.242))+.312*R*w:0;ae(R,oe-ve,_)}if(oe>.756&&_<-.426&&U(R,oe,_,.329,.301,.293,.212,1.155,-.903),_<-.63){U(R,oe,_,.209,.478,.194,.059,.501,-1),oe>.423&&U(R,oe,_,.251,.184,.189,.082,.746,-.884);return}if(b){let ve=oe-.163-O,ye=u*ve+m*_,de=g;if(ce(v*R+w*ye,.163-w*R+v*ye,u*_-m*ve),g<de){let ke=v*C-w*H,Ke=w*C+v*H;C=ke,H=u*Ke-m*J,J=m*Ke+u*J,S=s+r*_,T=l-r*R}}else ce(R,oe,_);if(oe>.287)return;let ee=R<0?-1:1,me=_<0?-1:1,qe=b?z[(ee<0?0:2)+(me<0?0:1)]:0,ge=1-On*qe,Ce=R-.283*ee,Oe=(oe-qe)/ge-.12,be=_-(me>0?Wt.front:-Wt.back),j=we(Ce)-.056;if(j>=g)return;let N=Mt(Oe*Oe+be*be),q=qe?Mt(Oe*Oe/(ge*ge)+be*be):N,M=(N-.122)*(q>1e-5?N/q:1);if(M>=g)return;let he=(l-r*.283*ee)/.12,ue=pe(j+.004,0),Z=pe(M+.004,0),I=Ce<0?-1:1,ne=q>1e-5?1/q:1,A=Oe*ne/ge,te=-he*be*ge;if(ue*Z>0){let ve=Mt(ue*ue+Z*Z);F(ve-.004,I*ue/ve,A*Z/ve,be*ne*Z/ve,R,_,te,he*Oe)}else j>M?F(j,I,0,0,R,_,te,he*Oe):F(M,0,A,be*ne,R,_,te,he*Oe)}function se(R,oe,_){return g=.042,D((R-d)*c-(_-h)*f,oe,(R-d)*f+(_-h)*c),g>=.042}let Y=new _a,re=new _a,fe=[1,.944548,.784343,.537152,.230389,-.101924];function le(R,oe){let{p:_,v:ee,radius:me,q:qe,dye:ge}=R,Ce=_.x-d,Oe=_.z-h;if(_.y>1.55||_.y<.033||Ce*Ce+Oe*Oe>1.82)return;let be=Ce*c-Oe*f,j=Ce*f+Oe*c;if(R.puff>0){if(R.puff<.218||_.y>.42){let te=1.897*Math.sign(be);ee.x+=(x+te*c-ee.x)*Le(1,oe*21.28),ee.z+=(p-te*f-ee.z)*Le(1,oe*21.28)}R.puff-=oe}if(we(be)>.449||j>.465||j<-1.298||j>-.139&&_.y>.559)return;Y.set(0,1,0).applyQuaternion(qe).multiplyScalar(2.21*me*ge.z),re.set(1,0,0).applyQuaternion(qe).multiplyScalar((.033+.814*ge.w)*me);let N=Y.x*c-Y.z*f,q=Y.x*f+Y.z*c,M=re.x*c-re.z*f,he=re.x*f+re.z*c,ue=ge.w>1.736||ge.z>1.47,Z=ue?5:2,I=(ue?1.312:1.222)*me,ne=oe*4.78,A=!1;for(let te=0;te<6;te++){g=I;for(let Ve=-Z;Ve<=Z;Ve++){let Te=Ve*(ue?.213:.542),X=ue?fe[we(Ve)]:Ve===0?1:Ve%2?.658952:-.131564;D(be+N*Te+M*X,_.y+Y.y*Te+re.y*X,j+q*Te+he*X)}if(g>=I)break;A=!0;let ve=Le(I-g+13e-5,ne);be+=C*ve,_.y+=H*ve,j+=J*ve,_.x=d+be*c+j*f,_.z=h-be*f+j*c;let ye=ee.x*c-ee.z*f-S,de=ee.x*f+ee.z*c-T,ke=ee.y-P,Ke=C*ye+H*ke+J*de;if(Ke<0){let Ve=Le(.234,-.224*Ke),Te=-(1.247-Ve)*Ke,X=H>.69?Le(.165,oe*4.6):0,ze=C*Te-ye*Ve+(be<0?-X:X),Pe=J*Te-de*Ve+(j<0?-.53:.53)*X;ee.x+=ze*c+Pe*f,ee.z+=-ze*f+Pe*c,ee.y+=H*Te-ke*Ve,R.omega*=1-Le(.461,.247*-Ke)}if(ne-=ve,ne<=0)break}if(!A||_.y<.162||_.y>.506){R.hum=pe(0,R.hum-.36*oe);return}if(R.hum+=oe,R.hum>.127+.128*ge.w){let te=j<-.137&&j>-.371&&_.y<.353&&we(be)<.209;te&&(R.puff=.327);let ve=(be<0?-1:1)*(te?-.063:1.029+.457*ge.z),ye=te?.044:j<-.258?.496:j<0?-.519:.618;ee.x=x+ve*c+ye*f,ee.z=p-ve*f+ye*c,ee.y=(te?1.523:1.134)+.318*ge.y,R.omega=16*(R.axis.x<0?-1:1),R.hum=0}}function Q(R,oe,_){let{p:ee,v:me,radius:qe,q:ge,dye:Ce}=R;if(!oe||ee.y<.092||ee.y>.614)return;let Oe=!1;for(let be=0;be<2;be++){let j=oe[be].pins;if(!j)continue;let N=j[2],q=ee.x-N.x,M=ee.z-N.z;if(q*q+M*M>.493*.493)continue;Oe||(Y.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*qe*Ce.z),re.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Ce.w)*qe),Oe=!0);let he=1.344*qe;g=he;for(let ne=1;ne<j.length;ne++){let A=j[ne-1],te=j[ne],ve=te.x-A.x,ye=te.z-A.z,de=te.y-A.y,ke=1/pe(1e-4,ve*ve+ye*ye+de*de);for(let Ke=-5;Ke<=5;Ke++){let Ve=.213*Ke,Te=fe[we(Ke)],X=ee.x-A.x+Y.x*Ve+re.x*Te,ze=ee.y-A.y+Y.y*Ve+re.y*Te,Pe=ee.z-A.z+Y.z*Ve+re.z*Te,je=Le(1,pe(0,(X*ve+ze*de+Pe*ye)*ke)),Xe=X-ve*je,De=ze-de*je,Be=Pe-ye*je,Ye=A.r+(te.r-A.r)*je,Re=Xe*Xe+De*De+Be*Be;if(Re>=(Ye+g)*(Ye+g)||Re<1e-10)continue;let rt=Mt(Re);ne===1&&ze<-.058||(g=rt-Ye,C=Xe/rt,H=De/rt,J=Be/rt,S=A.vx+(te.vx-A.vx)*je,P=A.vy+(te.vy-A.vy)*je,T=A.vz+(te.vz-A.vz)*je)}}if(g>=he)continue;let ue=Le(_*4.29,he-g+19e-5);ee.x+=ue*C,ee.y+=ue*H,ee.z+=ue*J;let Z=(me.x-S)*C+(me.y-P)*H+(me.z-T)*J;if(Z>=0)continue;let I=Le(3.261,-1.154*Z);me.x+=I*C,me.y+=I*H,me.z+=I*J,R.omega*=.813}}function E(R,oe,_){let{p:ee,v:me,radius:qe,q:ge,dye:Ce}=R;if(Q(R,oe,_),!(!oe||ee.y<.057||ee.y>.373))for(let Oe=0;Oe<2;Oe++){let be=oe[Oe].shoe,j=ee.x-be.left,N=ee.z-be.front,q=ee.y-be.up;if(j*j+N*N>.063||we(q)>.221)continue;Y.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*qe*Ce.z),re.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Ce.w)*qe);let M=qe*1.438;g=M;for(let ve=-2;ve<=2;ve++){let ye=ve*.54,de=ve===0?1:ve%2?.659:-.126,ke=j+Y.x*ye+re.x*de,Ke=N+Y.z*ye+re.z*de,Ve=q+Y.y*ye+re.y*de,Te=ke*be.a+Ke*be.b;U(ke*be.b-Ke*be.a,Ve*be.v+Te*be.u,Te*be.v-Ve*be.u,.143,.096,.173,.061,.002,0)}if(g>=M)continue;let he=H*be.u+J*be.v,ue=H*be.v-J*be.u,Z=C*be.b+he*be.a,I=-C*be.a+he*be.b,ne=Le(_*5.67,M-g+1e-4);ee.x+=ne*Z,ee.y+=ne*ue,ee.z+=ne*I;let A=(me.x-be.vx)*Z+(me.y-be.vy)*ue+(me.z-be.vz)*I;if(A>=0)continue;let te=Le(3.571,-1.149*A);me.x+=te*Z,me.y+=te*ue,me.z+=te*I,R.omega*=.786}}return{begin:V,reset:y,at:B,clear:se,bump:le,instep:E,get x(){return d},get z(){return h},get a(){return f},get b(){return c}}}import{Vector3 as mn,Quaternion as Rs}from"../vendor/three.module.min.js";var fs=104,kr=13,Pt=10,Js=(t,e)=>Ae(t*kr+52)+fs*Ae(e*kr+52);function ei(t,e,o,n){let a=new Int32Array(fs*fs).fill(-1),i=t.length*Pt,d=new Int32Array(i),h=new Float32Array(i),f=new Float32Array(i),c=new Float32Array(i),x=new Float32Array(i),p=new Float32Array(i),r=new Float32Array(i),s=new Float32Array(i),l=new Float32Array(i),k=new Float32Array(i),z=new Float32Array(t.length),u=0;for(let Z of t){let{dx:I,dz:ne,h:A,roll:te}=Z,ve=ie(Z.flop/A,0,.546),ye=(Z.c*12.34+Z.k*3.61)%1,de=(Z.k-.5)*.758+(ye-.5)*.391,ke=He(I,ne),Ke=1/pe(1e-4,ke*Math.sqrt(1+de*de)),Ve=(I-ne*de)*Ke,Te=(ne+I*de)*Ke,X=K(.178,.463,ve),ze=ie(.216+.705*ve+.131*(Z.k-.5),.194,.587),Pe=X*(.094+.063*ye+.039*Z.k),je=Le(1,Z.flop/.04),Xe=(.699+4.033*ve+.563*X)*(.403+.597*je)/(ze-Pe),De=1.057+.166*X,Be=A*De,Ye=.851-.313*ve,Re=ie((I*Ve+ne*Te)*Ye,-.585*Be,.569*Be),rt=Le(1,1-ze+ut(Be,Re)/Xe),ct=Z.w/pe(.036,ke),We=$(te)*.0067,Se=L(te)*.0067;z[u/Pt]=3.6*Z.x+3.1*Z.z+.22*te;for(let Ie=0;Ie<Pt;Ie++){let Ze=Le(1,rt+.146)-(Pt-Ie-1)*.062,Ge=pe(0,Ze-1+Pe),Fe=pe(0,Ze-1+ze-Ge),_e=Xe*Fe,et=Ze-Fe+L(_e)/Xe+Ge*($(_e)-1),at=(1-$(_e))/Xe+Ge*L(_e),it=3.54*Ze*(1-Ze)*ct,pt=Ze*(2-Ze)*L(9.25*Ze+te),ht=je*et*Ye+(1-je)*Ze;h[u]=Z.x+ht*I+Be*at*je*Ve-it*ne+pt*We,f[u]=(Be*et-Re*at)*je+A*Ze*(1-je)-.008,c[u]=Z.z+ht*ne+Be*at*je*Te+it*I+pt*Se,x[u]=ht,r[u]=et*De*je+Ze*(1-je),s[u]=at*De*je,p[u]=at*Ye*je,l[u]=(.838-.127*K(.723,1,Ze))*Z.r;let lt=K(.584+.157*ye,1,Ze),vt=Z.r*(.773+.077*ye)*.715*(1-.056*Ze)*(1-lt*(.154+.061*Z.k));k[u]=1.017*vt*(1+.064*L(23*Ze+Z.roll*1.8)+.023*L(38*Ze+Z.k*19))+9e-5;let zt=Js(h[u],c[u]);d[u]=a[zt],a[zt]=u++}}let m=new Int32Array(a.length).fill(-1),v=new Int32Array(i),w=new Float32Array(a.length).fill(1),O=new Float32Array(a.length).fill(-1);for(let Z=0;Z<i;Z++){if(Z%Pt<Pt-6)continue;let I=Js(h[Z],c[Z]);v[Z]=m[I],m[I]=Z,f[Z]<w[I]&&(w[I]=f[Z]),f[Z]>O[I]&&(O[I]=f[Z])}let W=new Int32Array(t.length),b=1,y=new mn;function V(Z,I,ne){let A=ne.wake,te=L(z[I]+(n.reduced?0:n.clock*1.18)),ve=.009*te+(ne.pushX||0)+(A?A.x:0)+(ne.freeX||0),ye=.006*te+(ne.pushZ||0)+(A?A.z:0)+(ne.freeZ||0),de=(A?A.y:0)+ne.h*(ne.press||0);if(y.x=h[Z]+x[Z]*ve,y.y=f[Z]-r[Z]*de,y.z=c[Z]+x[Z]*ye,de||p[Z]>1e-4){let ke=(ne.k-.5)*.758+((ne.c*12.34+ne.k*3.61)%1-.5)*.391,Ke=ne.dx-ne.dz*ke,Ve=ne.dz+ne.dx*ke,Te=1/pe(1e-4,He(Ke,Ve));y.x-=de*s[Z]*Ke*Te,y.z-=de*s[Z]*Ve*Te,y.y-=p[Z]*(ve*Ke+ye*Ve)*Te}return y}let B=0,g=1,C=10,H=10,J=new Set,S=new Uint8Array(t.length);function P(Z,I,ne=!1){if(!ne&&S[Z]||I.cut<=n.clock||I.press>.026)return!1;let A=I.wake;if(A&&(A.foot>.019||A.x*A.x+A.z*A.z>.00129))return!1;let te=I.x-C,ve=I.z-H;if(te*te+ve*ve<3.3){let de=te*g-ve*B,ke=te*B+ve*g,Ke=ke-ie(ke,-.581,.289),Te=.484+.274*(1-K(.096,.459,ke))+(ne?0:.053);if(de*de+Ke*Ke<Te*Te||de*de+(ke+1)*(ke+1)<.438)return!1;let X=I.dx+(I.freeX||0),ze=I.dz+(I.freeZ||0),Pe=de+.86*(X*g-ze*B),je=ke+.86*(X*B+ze*g),Xe=je-ie(je,-.613,.278);if(Pe*Pe+Xe*Xe<Te*Te||Pe*Pe+(je+1)*(je+1)<.383)return!1}let ye=o.uPaw.value;if(ye.z>.02){if((ye.x-I.x)**2+(ye.y-I.z)**2<.143)return!1;let de=o.uMuzzle.value,ke=o.uBrush.value[1];if(de.y<.49&&(de.x-I.x-I.dx*.47)**2+(de.z-I.z-I.dz*.47)**2<.22||ke.y<.49&&(ke.x-I.x-I.dx*.71)**2+(ke.z-I.z-I.dz*.71)**2<.026)return!1}for(let de of o.uHill.value)if(de.z>.021&&(de.x-I.x)**2+(de.y-I.z)**2<.107)return!1;return!0}let T=new Rs,F=7,U=new Float64Array(F*3),G=new Float64Array(F*3),ae=Float64Array.from({length:F},(Z,I)=>L(I*3.14159265/(F-1)));function ce(Z,I,ne,A){se.set(0,1,0).applyQuaternion(ne).multiplyScalar(2.21*Z.radius*Z.dye.z),Y.set(1,0,0).applyQuaternion(ne).multiplyScalar((.033+.814*Z.dye.w)*Z.radius);for(let te=0,ve=0;te<F;te++){let ye=2*te/(F-1)-1,de=ae[te];A[ve++]=I.x+se.x*ye+Y.x*de,A[ve++]=I.y+se.y*ye+Y.y*de,A[ve++]=I.z+se.z*ye+Y.z*de}}function D(Z,I){let{p:ne,v:A,radius:te}=Z;if(ne.y>.508||I.y<.097||A.y>0||n.clock<Z.clear||Z.dye.x<0||we(ne.x)>3.612||we(ne.z)>3.75)return!1;let ve=Js(ne.x,ne.z);ce(Z,I,Z.from,U),ce(Z,ne,Z.q,G);for(let De=0;De<G.length;De++)G[De]-=U[De];let ye=-1,de=1,ke=0,Ke=te*(2.21*Z.dye.z+1),Ve=Ke>.046?2:1,Te=ne.y-Ke-.041,X=I.y+Ke+.038,ze=(Ke+.051)**2;for(let De=-Ve;De<=Ve;De++)for(let Be=-Ve;Be<=Ve;Be++){let Ye=ve+De*fs+Be;if(!(O[Ye]<Te||w[Ye]>X))for(let Re=m[Ye];Re>=0;Re=v[Re]){if(f[Re]<Te||f[Re]>X)continue;let rt=Re/Pt|0,ct=t[rt];if(S[rt]||W[rt]===-b)continue;if(W[rt]!==b){if(!P(rt,ct)){W[rt]=-b;continue}W[rt]=b}let We=V(Re,rt,ct),Se=l[Re]+te,Ie=We.x-ne.x,Ze=We.z-ne.z;if(!(Ie*Ie+Ze*Ze>ze))for(let Ge=0;Ge<G.length;Ge+=3){let Fe=U[Ge+1]-We.y,_e=G[Ge+1];if(Fe+_e>Se||Fe<0||_e>=0)continue;let et=U[Ge]-We.x,at=U[Ge+2]-We.z,it=G[Ge],pt=G[Ge+2],ht=et*it+Fe*_e+at*pt,lt=et*et+Fe*Fe+at*at-Se*Se;if(ht>=0||lt<-.218*Se*Se)continue;let vt=ht*ht-lt*(it*it+_e*_e+pt*pt);if(vt<=0)continue;let zt=pe(0,lt/(Math.sqrt(vt)-ht));zt>=de||Fe+zt*_e<.41*Se||(ye=Re,de=zt,ke=Ge/(F-1)*2/3-1)}}}if(ye<0)return!1;Z.loop=ye,Z.startT=ke;let Pe=Ae(ye/Pt),je=t[Pe];if(T.copy(Z.from).slerp(Z.q,de),Z.bed.copy(I).lerp(ne,de).sub(V(ye,Pe,je)),q(Z,T,Z.bed.x,Z.bed.z)>Z.bed.y+.0046)return Z.loop=-1,!1;ne.lerp(I,1-de),Z.q.copy(T),S[Pe]=1,je.perch=Z,je.recorded=!1;let Xe=ie(te*143,.587,1.361);return e?.pluck(je,.13*A.x*Xe,.13*A.z*Xe),Z.elapsed=0,Z.from.copy(Z.q),Z.hit=3,Z.v.set(0,0,0),J.add(Z),!0}let se=new mn,Y=new mn,re=new mn,fe=new Rs,le=new Rs,Q=new mn(0,1,0),E=new Rs,R=[-.274,.274,-.548,.548,-.822,.822,-1.096,1.096,-1.37,1.37,-1.644,1.644],oe=[0,-.381,.381,-.589,.589],_=Float64Array.from({length:15},(Z,I)=>$((I-7)/7*1.57079633)),ee=new Float64Array(45),me=[];function qe(Z){let I=Z.loop,ne=Ae(I/Pt),A=t[ne],te=V(I,ne,A),ve=te.x,ye=te.y,de=te.z,ke=Js(ve,de);me.length=0;let Ke=Z.radius*(2.21*Z.dye.z*1.54+.875+.596*Z.dye.w)+.053,Ve=Le(3,1+Ae(kr*Ke));for(let Te=-Ve;Te<=Ve;Te++)for(let X=-Ve;X<=Ve;X++)for(let ze=a[ke+Te*fs+X];ze>=0;ze=d[ze]){let Pe=Ae(ze/Pt);if(Pe===ne||we(f[ze]-ye)>.151)continue;let je=t[Pe];if(je.cut<=n.clock)continue;let Xe=V(ze,Pe,je),De=Xe.x-ve,Be=Xe.z-de;De*De+Be*Be<Ke*Ke&&me.push(De,Xe.y-ye,Be,k[ze])}}function ge(Z){let I=.0105,ne=Z.seat;for(let A=0;A<=14;A++){let te=(A-7)/7;re.copy(ne).addScaledVector(se,te).addScaledVector(Y,_[A]),ee[A*3]=re.x,ee[A*3+1]=re.y,ee[A*3+2]=re.z}for(let A=0;A<me.length;A+=4){let te=me[A+3]+Z.radius;if(!(we(me[A+1]-ne.y)>te+.016))for(let ve=0;ve<ee.length;ve+=3){let ye=me[A+1]-ee[ve+1],de=me[A]-ee[ve],ke=me[A+2]-ee[ve+2],Ke=de*de+ye*ye+ke*ke;Ke<(te+I)*(te+I)&&(I=Math.sqrt(Ke)-te)}}return I}function Ce(Z){qe(Z),Oe(Z);let I=ge(Z);if(I>.006)return;fe.copy(Z.end),le.copy(fe);let ne=0;for(let A of oe){for(let te of R){Z.end.copy(fe).premultiply(E.setFromAxisAngle(Q,te)),Oe(Z,A);let ye=ge(Z)-.00187*(we(te)+2.22*we(A));if(ye>I&&(I=ye,ne=A,le.copy(Z.end)),I>.006)break}if(I>.006)break}Z.end.copy(le),Oe(Z,ne)}function Oe(Z,I=0){Y.set(1,0,0).applyQuaternion(Z.end).multiplyScalar((.033+.814*Z.dye.w)*Z.radius);let ne=Le(.559,.0102/pe(1e-5,He(Z.bed.x,Z.bed.z))),A=ie(Z.startT*.427+I,-1,1);se.set(0,1,0).applyQuaternion(Z.end).multiplyScalar(2.21*Z.radius*Z.dye.z);let te=$(1.57079633*A);Z.seat.set(Z.bed.x*ne-Y.x*te-se.x*A,0,Z.bed.z*ne-Y.z*te-se.z*A),Z.lodged=Z.lodged||new mn,Z.lodged.copy(Y).multiplyScalar(te).addScaledVector(se,A),Z.seat.y=q(Z,Z.end,Z.seat.x,Z.seat.z,!0),Z.anchor=Z.anchor||new mn,Z.anchor.set((.033+.814*Z.dye.w)*$(Z.startT*1.57079633)*Z.radius,2.21*Z.radius*Z.dye.z*Z.startT,0).applyQuaternion(Z.from),Z.endT=A,Z.span=.212+Le(.121,.891*Z.seat.distanceTo(Z.bed))}let be=new Float64Array(Pt),j=new Float64Array(Pt),N=new Float64Array(Pt);function q(Z,I,ne,A,te=!1,ve=0){let ye=Z.loop,de=Ae(ye/Pt),ke=de*Pt,Ke=Z.radius;se.set(0,1,0).applyQuaternion(I).multiplyScalar(2.21*Ke*Z.dye.z),Y.set(1,0,0).applyQuaternion(I).multiplyScalar((.033+.814*Z.dye.w)*Ke);let Ve=-.17;if(te||ve>0){let Te=t[de],X=V(ye,de,Te),ze=X.x,Pe=X.y,je=X.z;for(let Xe=ke;Xe<ke+Pt;Xe++){let De=V(Xe,de,Te),Be=Xe-ke;be[Be]=De.x-ze,j[Be]=De.y-Pe,N[Be]=De.z-je}for(let Xe=-7;Xe<=7;Xe++){let De=Xe/7;re.copy(se).multiplyScalar(De).addScaledVector(Y,_[Xe+7]);let Be=re.x+ne,Ye=re.z+A;for(let Re=0;Re<Pt;Re++){let rt=ve*.00115+k[ke+Re]+.961*Ke,ct=Be-be[Re],We=Ye-N[Re],Se=rt*rt-ct*ct-We*We,Ie=Se>0?j[Re]+Math.sqrt(Se):-1;if(Re+1<Pt){let Ze=be[Re+1]-be[Re],Ge=j[Re+1]-j[Re],Fe=N[Re+1]-N[Re],_e=k[ke+Re+1]-k[ke+Re],et=Ze*Ze+Fe*Fe-_e*_e,at=ct*Ze+We*Fe+rt*_e,it=et*Se+at*at;if(it>0&&et>1e-10){let pt=(at+Ge*Math.sqrt(it/(et+Ge*Ge)))/et;pt>0&&pt<1&&(Ie=pe(Ie,j[Re]+Ge*pt+Math.sqrt(pe(0,Se+pt*(2*at-et*pt)))))}}Ie-re.y>Ve&&(Ve=Ie-re.y,te&&Z.pin.copy(re))}}return Ve+604e-6}for(let Te=-4;Te<=4;Te++){let X=Te*.25;re.copy(se).multiplyScalar(X).addScaledVector(Y,$(1.57079633*X));let ze=h[ye]+re.x+ne,Pe=c[ye]+re.z+A;for(let je=ke;je<ke+Pt;je++){let Xe=l[je]*.923+.943*Ke,De=h[je]-ze,Be=c[je]-Pe,Ye=Xe*Xe-De*De-Be*Be;if(Ye<=0)continue;let Re=f[je]-f[ye]+Math.sqrt(Ye)-re.y;Ve=pe(Ve,Re)}}return Ve}function M(Z,I,ne){b++,B=L(Z.angle),g=$(Z.angle),C=n.s.deck.x,H=n.s.deck.z;for(let A of J){let te=A.loop,ve=Ae(te/Pt),ye=t[ve];if(!P(ve,ye,!0)){he(A);let Ve=ye.wake,Te=A.p.x-C,X=A.p.z-H,ze=Te*B+X*g,Pe=Te*g-X*B,je=ie(we(n.s.v)*.8+we(n.s.turn)*.14)*(1-K(.68,1.38,ze*ze+Pe*Pe)),Xe=ie(Pe*4,-1,1)*(.289+.52*ye.k)*je,De=(.401+.318*ye.c)*je,Be=ie(ze*1.76,-.68,1)*.217*je;A.v.set(Xe*g+Be*B+(Ve?Ve.vx*.37:0),De-.121,Be*g-Xe*B+(Ve?Ve.vz*.37:0)),A.hit=0,A.omega*=.337,A.clear=n.clock+.395,ne.add(A);continue}A.elapsed+=I;let de=ie(A.elapsed/A.span),ke=K(0,1,de),Ke=A.p.y;if(A.p.copy(V(te,ve,ye)).addScaledVector(A.bed,1-ke).addScaledVector(A.seat,ke),de<1){A.q.copy(A.from).slerp(A.end,ke);let Ve=A.startT+(A.endT-A.startT)*ke,Te=(.033+.814*A.dye.w)*A.radius,X=$(1.57079633*A.startT)*(1-ke)+$(1.57079633*A.endT)*ke;re.set(Te*X,2.21*A.radius*A.dye.z*Ve,0).applyQuaternion(A.q);let ze=A.anchor.x*(1-ke)+A.lodged.x*ke-re.x,Pe=A.anchor.z*(1-ke)+A.lodged.z*ke-re.z,je=A.anchor.y*(1-ke)+A.lodged.y*ke-re.y;A.p.x+=ze,A.p.z+=Pe,A.p.y+=je*.294;let Xe=A.p.y-y.y,De=q(A,A.q,A.p.x-y.x,A.p.z-y.z,!1,1-ke),Be=De-Xe,Ye=K(0,.068,A.elapsed),Re=93e-5*L(de*3.14159)*(1-de);A.p.y+=De>-.146?pe(Re*(1-Ye)+Le(0,Be)*Ye*.923,Be):Re}else A.q.copy(A.end);A.p.y=ie(A.p.y,Ke-.825*I,Ke+.712*I)}}function he(Z){let I=Ae(Z.loop/Pt);S[I]=0,W[I]=0,t[I].perch=null,J.delete(Z)}function ue(){for(let Z of J)he(Z)}return{snag:D,step:M,balance:Ce,caught:J,remove:he,reset:ue,lobes:Pt}}import{Vector3 as Kr,Quaternion as S1}from"../vendor/three.module.min.js";var ti=5,Jo=72,K1=Jo*Jo/2+Jo/2,oi=(t,e)=>K1+Ae(t*ti)+Jo*Ae(e*ti),ps=11,Ko=ps*2,W1=Float32Array.from({length:ps},(t,e)=>L(Ne*e/(ps-1))),Sr=new Kr,en=new Kr,L1=new Kr(0,1,0),ni=new S1,T1=Array.from({length:310},(t,e)=>{let o=e*2.3999632,n=Mt(.017+.983*e/48),a=.822*L(1.851*e)*(.286+n);return{x:$(o),z:L(o),f:n,yaw:a,c:$(a),s:L(a)}});function si(t){let e=new Int16Array(Jo*Jo),o=new Int16Array(t),n=new Int16Array(t),a=new Float32Array(t*Ko),i=new Float32Array(t),d=new Float32Array(t),h=new Float32Array(t),f=new Float32Array(t),c=new Float32Array(Ko),x=new Float32Array(Ko),p=new Float32Array(Ko);function r(){e.fill(-1),n.fill(-1)}r();function s(z){let u=n[z];if(!(u<0)){if(e[u]===z)e[u]=o[z];else{let m=e[u];for(;m>=0&&o[m]!==z;)m=o[m];m>=0&&(o[m]=o[z])}n[z]=-1}}function l(z,u,m,v,w){let O=oi(z,u),W=0;for(let b=-Jo;b<=Jo;b+=Jo)for(let y=-1;y<=1;y++)for(let V=e[O+y+b];V>=0;V=o[V]){let B=z-i[V],g=u-d[V],C=v+f[V];if(B*B+g*g>=C*C)continue;let H=(m+h[V])*1.064+62e-5,J=H*H,S=(V+1)*Ko;for(let P=0;P<Ko;P+=2){let T=z+w[P],F=u+w[P+1];for(let U=S-Ko;U<S;U+=2){let G=T-a[U],ae=F-a[U+1];J=Le(J,G*G+ae*ae)}}if(J<H*H){let P=1-J/(H*H);W+=P*P*P}}return W}function k(z){let{p:u,v:m,radius:v,dye:w,i:O,end:W,bounce:b}=z;Sr.set(0,1,0).applyQuaternion(W).multiplyScalar(2.21*w.z*v),en.set(1,0,0).applyQuaternion(W).multiplyScalar((.033+.814*w.w)*v);let y=0;for(let U=0;U<ps;U++){let G=2*U/(ps-1)-1,ae=W1[U]-.614,ce=Sr.x*G+en.x*ae,D=Sr.z*G+en.z*ae;c[2*U]=ce,c[2*U+1]=D,y=pe(y,ce*ce+D*D)}let V=(1-Jt(-6*b))/6,B=u.x+m.x*V+.614*en.x,g=u.z+m.z*V+.614*en.z,C=Mt(y)+v*1.104+.001,H=l(B,g,v,C,c),J=B,S=g,P=0,T=c;if(H>0){let U=.022+v*3.16,G=z.i*1.819,ae=$(G),ce=L(G);for(let D of T1){let se=U*Le(1,D.f)+.084*pe(0,D.f-1),Y=B+se*(D.x*ae-D.z*ce),re=g+se*(D.x*ce+D.z*ae),{c:fe,s:le}=D;for(let E=0;E<Ko;E+=2)x[E]=fe*c[E]+le*c[E+1],x[E+1]=fe*c[E+1]-le*c[E];let Q=l(Y,re,v,C,x);if(Q<H&&(J=Y,S=re,H=Q,P=D.yaw,p.set(x),T=p,Q===0))break}}T!==c&&(W.premultiply(ni.setFromAxisAngle(L1,P)),en.applyQuaternion(ni),m.x=(J-u.x-.614*en.x)/V,m.z=(S-u.z-.614*en.z)/V);let F=oi(J,S);f[O]=C,h[O]=v,i[O]=J,d[O]=S,n[O]=F,o[O]=e[F],e[F]=O;for(let U=0;U<Ko;U+=2)a[O*Ko+U]=T[U]+J,a[O*Ko+U+1]=T[U+1]+S}return{hit:k,remove:s,reset:r}}var Wo=(...t)=>new dt.Vector3(...t),Do=(t,e,o)=>{let n=new dt.InstancedBufferAttribute(new Float32Array(4*o),4);return n.setUsage(dt.DynamicDrawUsage),t.setAttribute(e,n),n};function ri(t,e,o,n,a=null,i=null){let d=a?ei(a,i,o,e):null,h=Wo(),f=$a(),c=e.phone?400:900,x=si(c),p=Oo({loose:!0}),r=Oo({hairs:!0,loose:!0,inPlay:!!a}),s=Do(p,"centre",c),l=Do(p,"spin",c),k=Do(p,"palette",c);for(let q of[p,r])q.setAttribute("root",s),q.setAttribute("tip",l),q.setAttribute("seed",k),q.setAttribute("repose",k);let z=new dt.Mesh(p,Cn(o,{LOOSE:1})),u=new dt.LineSegments(r,Cn(o,{LOOSE:1,HAIR:1})),m=new dt.InstancedBufferGeometry;m.copy(new dt.PlaneGeometry(2,1,1,5).translate(0,.5,0));for(let[q,M]of[["root",s],["tip",l],["seed",k],["repose",k]])m.setAttribute(q,M);let v=new dt.Mesh(m,Cn(o,{LOOSE:1},!0,!0));v.frustumCulled=!1,v.material.side=dt.DoubleSide,t.casters?.add(v);let w=Oo({loose:!0,hairs:!0,down:!0,foundation:r}),O=Oo({loose:!0,down:!0}),W=Do(w,"root",c),b=Do(w,"tip",c),y=Do(w,"seed",c);w.setAttribute("repose",y);for(let q of["root","tip","seed","repose"])O.setAttribute(q,w.attributes[q]);let V=new dt.Mesh(O,z.material);V.frustumCulled=!1,n.add(V);let B=new dt.LineSegments(w,u.material);B.frustumCulled=!1,B.renderOrder=3,n.add(B);let g=new dt.InstancedBufferGeometry;g.copy(new dt.PlaneGeometry(1,1));for(let q of["centre","spin","palette"])g.setAttribute(q,p.attributes[q]);let C=new dt.Mesh(g,new dt.ShaderMaterial({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 centre,spin,palette;
      uniform float uStudio,uDusk;
      varying vec2 q,vArc,vKey;varying float vAlpha;
      void main(){
        vec2 aim=vec2(spin.x*spin.y-spin.w*spin.z,spin.z*spin.y+spin.w*spin.x);
        vec2 dir=normalize(aim+.00001);
        vec2 across=vec2(dir.y,-dir.x);
        vec2 bow=vec2(1.-2.*(spin.y*spin.y+spin.z*spin.z),2.*(spin.x*spin.z-spin.w*spin.y));
        float halfSize=4.42*length(aim)*palette.z;
        vArc=vec2(halfSize,dot(across,bow)*(.033+.814*palette.w));
        q=position.xy*2.*vec2(halfSize+3.21,4.02);
        vec2 p=centre.xz+(dir*q.x+across*q.y)*centre.w;
        vKey=uStudio>.5?vec2(dir.x+.335*dir.y,dir.y-.335*dir.x)*1.426:vec2(dir.x-.164*dir.y,dir.y+.164*dir.x);
        vAlpha=(1.-smoothstep(.016,.166,centre.y))*(1.-.421*uDusk);
        if(uStudio<.5&&palette.x>=0.&&palette.x<1.)vAlpha*=mix(.966,.604,smoothstep(.327,1.421,distance(cameraPosition,centre.xyz)));
        gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.0027,p.y,1.);
      }
    `,fragmentShader:`varying vec2 q,vArc,vKey;varying float vAlpha;
    float footprint(vec2 x){
      float along=min(1.,abs(x.x)/max(.01,vArc.x));
      vec2 delta=vec2(max(0.,abs(x.x)-vArc.x),x.y-vArc.y*cos(1.5707963*along));
      return dot(delta,delta);
    }
    void main(){
      float pin=exp(-.647*footprint(q));
      float side=exp(-.429*footprint(q-vKey*.971));
      gl_FragColor=vec4(.041,.053,.012,vAlpha*(.65*pin+.282*side));
    }`}));for(let q of[z,u,C])q.frustumCulled=!1,n.add(q);u.renderOrder=3,C.renderOrder=2;let H=0,J=0,S=0,P=0,T=ft(9971),F=0,U=0,G=new dt.Sphere,ae=new Set,ce=Array.from({length:c},(q,M)=>({i:M,p:Wo(),v:Wo(),bed:Wo(),seat:Wo(),pin:Wo(),loop:-1,clear:-1,q:new dt.Quaternion,axis:Wo(),from:new dt.Quaternion,end:new dt.Quaternion,hit:0,omega:0,radius:0,dye:new dt.Vector4})),D=new dt.Quaternion,se=Wo(0,1,0),Y=new dt.Matrix4;function re(q,M,he,ue,Z,I,ne=0,A=T(),te=T(.011,.021),ve=T(.56,1.43),ye=!1){let de=ce[H];H=(H+1)%c,J=Le(c,J+1),de.hit===3&&d?.remove(de),x.remove(de.i),de.clear=-1,de.loop=-1,de.hum=de.puff=0,de.p.set(q,M,he),de.v.set(ue,Z,I),de.axis.set(T(-1,1),T(-1,1),T(-1,1)).normalize();let ke=$(ne),Ke=L(ne);return Y.set(Ke,ke,0,0,0,0,-1,0,-ke,Ke,0,0,0,0,0,1),de.end.setFromRotationMatrix(Y).multiply(D.setFromAxisAngle(se,.237*L(ne*26.871))),de.q.copy(de.end),de.hit=0,de.radius=te,de.omega=(T()<.5?-1:1)*T(13,34),de.drag=T(.54,1.92),ye||de.q.multiply(D.setFromAxisAngle(de.axis,T(-3,3))),de.dye.set(A,T(.851,1.27),ve,T()**1.35),ye?(de.q.multiply(D.setFromAxisAngle(se,5.781*ne+A*5.62)),ae.delete(de)):ae.add(de),de}let fe=new dt.Group;n.add(fe);function le(q,M,he){if(fe.visible=!0,fe.children.length)return;let ue=Uint8Array.from(atob(q),Ke=>Ke.charCodeAt(0)),Z=ue.length/13,I=Oo({loose:!0,hand:!0}),ne=Oo({loose:!0,hairs:!0,hand:!0}),A=new dt.InstancedBufferGeometry().copy(new dt.PlaneGeometry(1,1)),te=Do(A,"centre",Z),ve=Do(A,"spin",Z),ye=Do(A,"palette",Z);for(let Ke of[I,ne])Ke.setAttribute("root",te),Ke.setAttribute("tip",ve),Ke.setAttribute("seed",ye),Ke.setAttribute("repose",ye),Ke.instanceCount=Z;A.instanceCount=Z;let de=new dt.LineSegments(ne,u.material),ke=new dt.Mesh(A,C.material);de.renderOrder=3,ke.renderOrder=2;for(let Ke of[new dt.Mesh(I,z.material),de,ke])Ke.frustumCulled=!1,fe.add(Ke);for(let Ke=0;Ke<Z;Ke++){let Ve=Ke*13,Te=Wo(M+(ue[Ve++]-128)/532,ue[Ve++]/1140,he+(ue[Ve++]-128)/532),X=new dt.Quaternion(ue[Ve++]-128,ue[Ve++]-128,ue[Ve++]-128,ue[Ve++]-128).normalize(),ze=ue[Ve++]/18100,Pe=ue[Ve++]/64,je=ue[Ve++]/255,Xe=ue[Ve++]/255,De=ue[Ve++]/187,Be=(ue[Ve++]-128)/411,Ye=Xe<.314?2:Xe<.563?3:Xe<.775?4:5;te.setXYZW(Ke,Te.x,Te.y,Te.z,ze),ve.setXYZW(Ke,X.x,X.y,X.z,X.w),ye.setXYZW(Ke,Ye+.5+Be,De,Pe,je)}}function Q(q,M,he,ue,Z,I){let ne=0;for(let A=0;A<6;A++){let te=ue*(A<3?.554:.778),ve=A%3*.317-.264,ye=M+te*I+ve*Z,de=he-te*Z+ve*I;we(ye)>3.398||we(de)>3.55?ne-=.854:q.isCut(ye,de)&&(ne+=1)}return ne}let E=1;function R(q){let M=1-K(.427,.846,E),{s:he}=e,{x:ue,z:Z,a:I,b:ne}=f,A=P++%23,te=A===3||A===8||A===11||A===19||T()<.151+.284*M,ve=!te&&(A<7||T()<.231),ye=te||ve,de=A===3||A===11||A===19,ke=ve&&(A<3||A===6||A===16||A===20),Ke=te?q<0?.697:.66:ve?q<0?.79:.738:.347,Ve=T()<Ke?q:-q,Te=(te||ve)&&T()<(Ve===q?Ve<0?.442:.757:.803),X=Ve*(Te?T(.094,.202):ye?T(.317,.334):T(.302,.319)),ze=Te?T(.354,.377):ye?T(-.077,.079):T(-.09,.091),Pe=ue+X*ne+ze*I,je=Z-X*I+ze*ne,Xe=Te?T(.117,.156):ye?T(.132,.173):T(.067,.118),De=Ve*(Te?T(.113,.819):te?T(.655,1.6):ve?T(.407,1.45):T(.152,1.013)),Be=he.v*(Te?1.026:ye?.98:.622)+(Te?T(-.197,.335):T(-.593,.517)),Ye=te?.129*M+T(2.159,2.717):ke?T(1.7512,2.571):ve?T(1.202,2.035):T(.262,.961),Re=ye&&T()<.716?T(.03,.576):T(),rt=te?T(.0086,.0148)*(Ve===q?Ve<0?.925:.947:1):ve?T(.0041,.00752):T(.0041,.0074),ct=te?T(1.312,2.212):ve?T(.484,1.337):T(.558,1.392),We=Te?.028*K(.111,.207,we(X))*K(.007,.023,rt*ct):0,Se=re(Pe+We*I,Xe,je+We*ne,De*ne+Be*I,Ye,-De*I+Be*ne,T(0,Ee),Re,rt,ct);if(ke&&(Se.radius*=.897,Se.dye.x=Re<.42?.58+.052*Re:.116+.347*Re),ye&&(Se.dye.w=ie(Se.dye.w*.986+.512*ct,.352,1.906),Se.omega*=1-.441*K(.935,1.963,ct),te)){let Ie=Se.dye.w,Ze=Ve===q&&Re<(Ve>0?.428:.783);if(Se.dye.x=Ze?.583+.139*Re:.041+.19*Re,q>0&&(Se.dye.y*=Ze?.84:1.131),de?Se.radius*=1.015:Se.radius*=M*.123+.66,Ve!==q&&(Se.dye.y*=1.247),de&&Te&&(Se.v.y-=.107*Se.dye.w),de||Se.dye.y<1.094||Ve!==q){Se.dye.w=Le(3.67,.85*ct*(1.23+.529*Ie)),Se.dye.z=ct*.98;let Ge=Se.axis,Fe=Ge.x*.49+.18*Ve,_e=Ge.y*.346,et=Ye/6.728+Ge.z*.057;if(de||Se.dye.x<.591){Se.omega*=.7382+.405*Ie/1.91,Ge.set(I+Fe*ne,_e,ne-Fe*I).normalize();let at=Se.dye.y*2.1294-2.2009,it=$(at)*ne-L(at)*I,pt=$(at)*I+L(at)*ne,ht=$(_e),lt=L(_e);Y.set(it*lt,it*ht,-pt,0,ht,-lt,0,0,-pt*lt,-pt*ht,-it,0,0,0,0,1),Se.q.setFromRotationMatrix(Y),Se.q.premultiply(D.setFromAxisAngle(Ge,-Se.omega*et))}}}}function oe(q,M){let he=ie(q.age/.45),ue=T(0,Ee),Z=T(.73,.961)*(1-(1-he)**3),I=T(.39,1.639),ne=T(.231,.347);for(let A=0;!f.clear(q.x+Z*$(ue),ne,q.z+Z*L(ue));A++){if(A===5){R(M);return}ue+=2.39996}re(q.x+Z*$(ue),ne,q.z+Z*L(ue),$(ue)*I,T(1.41,3.181),L(ue)*I,ue+.462,T(),T(.0064,.013),T(.597,1.833)),P++}let _=.527;function ee(q){let M=Le(1,q/_);return M+M*(1-M)*(.63-.367*M)}function me(q,M=e.stance||e.s){let{s:he}=e;if(f.begin(he.deck,M.angle,q,he.progress()),q<=0)return;d?.step(M,q,ae);let ue=Math.ceil(q*115)||1,Z=e.area>0&&e.end<0?e.area*117/ue:0;if(!P&&!F&&Z*ue>8&&(F=Z*ue*.98,Z*=.02),F&&e.end<0){let ve=ee(U);U+=q,Z+=F*(ee(U)-ve)/ue,U>=_&&(F=0)}else e.end>=0&&(F=0);let I=e.area/(pe(.32,we(he.v))*q*he.width()+1e-5);E+=(ie(I)-E)*(1-Jt(-q*11));let ne=null,A=0;if(Z){ne=he.picked?he.daisies.find(ke=>ke.picked&&ke.age<.45):null;let ve=L(M.angle),ye=$(M.angle);A=Q(he,he.deck.x,he.deck.z,1,ve,ye)-Q(he,he.deck.x,he.deck.z,-1,ve,ye)>.519?1:-1}let te=we(he.v)*q*he.width()*117/ue;for(let ve=0;ve<ue;ve++){if(S+=Z,S>=1)for(f.at(ve/ue);S>=1;)ne&&S>te+.48?oe(ne,A):R(A),S--;ae.size&&(f.at((ve+1)/ue),qe(q/ue))}}function qe(q){for(let M of ae){let{p:he,v:ue}=M;if(M.hit){let ne=M.bounce-M.elapsed,A=Le(q,ne);M.elapsed+=A;let te=A>=ne?1:ie(M.elapsed/M.bounce),ve=Jt(-A*6);he.x+=(1-ve)*ue.x/6,he.z+=(1-ve)*ue.z/6,ue.x*=ve,ue.z*=ve,M.q.copy(M.from).slerp(M.end,K(0,1,te)),he.y=Oe(M)+3.364*M.bounce*M.bounce*te*(1-te),ue.y=3.364*M.bounce*(1-2*te),te===1&&(M.hit=2,ue.set(0,0,0),ae.delete(M));continue}h.copy(he);let Z=Jt(-M.drag*q);if(he.addScaledVector(ue,q),he.y-=3.364*q*q,ue.y-=6.728*q,ue.x*=Z,ue.z*=Z,ue.y<0&&(ue.y*=Jt(-q*M.drag*.468)),M.from.copy(M.q),M.q.premultiply(D.setFromAxisAngle(M.axis,M.omega*q)),f.bump(M,q),f.instep(M,e.trainers,q),d?.snag(M,h)){Oe(M),be(M),d.balance(M),ae.delete(M);continue}if(ue.y>=0||he.y>.19)continue;let I=Oe(M);he.y<I&&(he.y=I,be(M),M.bounce=ie(-ue.y*(.062+.012*M.dye.w),.088,.227),ue.y=3.364*M.bounce,ue.x*=.423,ue.z*=.423,M.hit=1,M.elapsed=0,x.hit(M))}}let ge=Wo(),Ce=Wo();function Oe({q,p:M,radius:he,dye:ue}){ge.set(0,1,0).applyQuaternion(q),Ce.set(1,0,0).applyQuaternion(q);let Z=we(ge.y)*2.21*ue.z,I=-Ce.y*(.033+.814*ue.w),ne=pe(we(M.x)-3.4,we(M.z)-3.55),A=.047*K(-.022,.012,ne)*(1-K(.089,.132,ne)),te=I*1.570796327,ve=Z;if(te>Z){let ye=Z/te;ve=.636619772*Z*Math.asin(ye)+I*Math.sqrt(1-ye*ye)}return A+he*((ue.x<0?.619:.378)+ve)}function be(q){we(ge.y)>.997&&(ge.x=q.v.x,ge.z=q.v.z);let M=Math.atan2(ge.z,ge.x),he=$(M),ue=L(M),Z=Ce.x*ue-Ce.z*he<0?-1:1;Y.set(Z*ue,he,0,0,0,0,-Z,0,-Z*he,ue,0,0,0,0,0,1),q.end.setFromRotationMatrix(Y).multiply(D.setFromAxisAngle(se,.182*L(M*21.817))),q.from.copy(q.q)}function j(q,M){let he=0,ue=0,Z=0,I=M?.position,ne=M&&!(e.detail>=4)?(M.projectionMatrix.elements[5]/.015)**2:0,A=J;for(let ve=0;ve<J;ve++){let{p:ye,q:de,dye:ke,radius:Ke}=ce[ve];if(G.center.copy(ye),G.radius=Ke*(2.51*ke.z+1.85)+.021,q&&!q.intersectsSphere(G))continue;let Ve=I?I.distanceToSquared(ye):0,Te=Ve<(e.phone?12.96:26);if(Ve<ne*Ke*Ke&&ke.x>=0){W.setXYZW(Z,ye.x,ye.y,ye.z,Ke),b.setXYZW(Z,de.x,de.y,de.z,de.w),y.setXYZW(Z,ke.x,ke.y,ke.z,ke.w),Z++;continue}let X=Te?ue++:--A;s.setXYZW(X,ye.x,ye.y,ye.z,Ke),l.setXYZW(X,de.x,de.y,de.z,de.w),k.setXYZW(X,ke.x,ke.y,ke.z,ke.w),he++}let te=he+Z;if(te){let ve=function(ye,de){A!==ue&&A<J&&ye.array.copyWithin(4*ue,4*A,J*4),Z&&ye.array.set(de.array.subarray(0,4*Z),4*he),ye.clearUpdateRanges(),ye.addUpdateRange(0,te*4),ye.needsUpdate=!0};ve(s,W),ve(l,b),ve(k,y)}if(Z)for(let ve of[W,b,y])ve.clearUpdateRanges(),ve.addUpdateRange(0,Z*4),ve.needsUpdate=!0;O.instanceCount=w.instanceCount=Z,V.visible=B.visible=Z>0,v.visible=te>0&&!(e.detail>=3)&&(!a||ae.size>0||!!d?.caught.size),g.instanceCount=m.instanceCount=te,p.instanceCount=he,r.instanceCount=ue,C.visible=te>0,z.visible=he>0,u.visible=ue>0}function N(){E=1,f.reset(),x.reset(),ae.clear(),d?.reset(),fe.visible=!1,J=H=S=P=F=U=0,T=ft(9971),j()}return N(),{step:me,reset:N,sync:j,emit:re,handful:le,active:ae,pieces:ce,loops:d,mesh:z,strand:V,ends:u,down:B,flight:v,get count(){return J},get emitted(){return P}}}function ai(t,e,o){let n=new Lt,a=0,i=new Set;function d(p){i.delete(p),p.wake=null}function h(){n.reset(0),a=0;for(let p of i)d(p)}function f(p){return p.wake||(p.recorded=!1,i.add(p),p.wake={x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,bx:0,bz:0,foot:0,stance:0}),p.wake}function c(p,r,s){let l=f(p);l.vx+=ie(r,-.21,.21),l.vz+=ie(s,-.21,.21)}function x(p,r,s){if(s<=0)return;let{s:l}=p,k=l.blade!==!1&&l.phase==="mowing"?l.v:0,z=Math.ceil(s*120-1e-5)||1;for(let u=0;u<z;u++){let m=a+(k-a)*(u+.5)/z;n.to(K(.054,.369,we(m)),17.672,s/z)}if(a=k,l.phase==="mowing"&&!p.reduced){let{x:u,z:m}=l.deck,v=L(r),w=$(r),O=K(.163,.818,we(l.v)),W=.278+.722*O,b=1.568,y=pe(0,Ae((u+Ht-b)*e/to)),V=Le(e-1,Ae((u+Ht+b)*e/to)),B=pe(0,Ae((m+Rt-b)*o/Ut)),g=Le(o-1,Ae((m+Rt+b)*o/Ut));for(let C=B;C<=g;C++)for(let H=y;H<=V;H++){let J=t[C*e+H];if(J.cut<=p.clock)continue;let S=J.x-u+J.dx*.464,P=J.z-m+J.dz*.464,T=v*S+w*P,F=w*S-v*P,U=T-ie(T,-.661-.113*O,.212),G=Math.sqrt(F*F+(U<0?15.643:2.918)*U*U);if(G>.674||we(F)<.17)continue;let ae=W*(1-K(.388,.674,G))*K(.17,.314,we(F)),ce=ae*J.h*(.241+.149*J.k)*Math.sign(F),D=-.0688*ae*(l.v-.093*l.turn*F),se=f(J);se.tx=ce*w+D*v,se.tz=D*w-ce*v}}if(p.trainers&&l.phase==="mowing"){let u=K(.087,1.14,we(l.turn)+.864*we(L(r-l.angle)));for(let m of p.trainers){let v=m.shoe;if(!v)continue;let{a:w,b:O,u:W,v:b,left:y,front:V,up:B}=v,g=we(v.vx*$(r)-v.vz*L(r)),C=pe(u,.439*K(.651,2.621,g)),H=.243+.369*C,J=.121+.086*C,S=y-.067*w*W,P=V-.067*O*W,T=H+.318,F=pe(0,Ae((S+Ht-T)*e/to)),U=Le(e-1,Ae((S+Ht+T)*e/to)),G=pe(0,Ae((P+Rt-T)*o/Ut)),ae=Le(o-1,Ae((P+Rt+T)*o/Ut));for(let ce=G;ce<=ae;ce++)for(let D=F;D<=U;D++){let se=t[ce*e+D];if(se.cut<=p.clock)continue;let Y=se.x-S,re=se.z-P,fe=se.dx*.616,le=se.dz*.616,Q=ie(-(Y*fe+re*le)/(fe*fe+le*le+1e-4)),E=Y+fe*Q,R=re+le*Q,oe=E*w+R*O,_=E*O-R*w,ee=oe-ie(oe,-.102*b,.102*b),me=_*_+ee*ee;if(me>H*H)continue;let qe=(1-K(J,H,Math.sqrt(me)))*(.979-.079*K(.079,.171,B)),ge=f(se);ge.stance=pe(ge.stance,qe)}}}for(let u of i){if(u.cut<=p.clock-.08){d(u);continue}let m=u.wake,v=19.93+51*(.345-u.h)+3.51*u.c,w=5.974+1.713*u.k,O=Jt(-w*s),W=O*L(v*s)/v,b=O*$(v*s),y=b+w*W,V=b-w*W,B=(w*w+v*v)*W,g=(m.bx+m.tx)*.5,C=(m.bz+m.tz)*.5;m.bx=m.tx,m.bz=m.tz;let H=m.x-g,J=m.z-C;m.x=g+y*H+W*m.vx,m.z=C+y*J+W*m.vz,m.vx=V*m.vx-B*H,m.vz=V*m.vz-B*J;let S=m.stance;if(m.foot=ie(S,m.foot-s*3.66,m.foot+7.56*s),m.stance=0,m.foot<=0&&m.tx===0&&m.tz===0&&we(m.x)+we(m.z)+.045*(we(m.vx)+we(m.vz))<84e-5){d(u);continue}let P=m.x*m.x+m.z*m.z;m.y=ie(.48*(.22*Math.sqrt(P)+(.963*P+u.dx*m.x+u.dz*m.z)/u.h),-.037,u.h*.539),m.tx=m.tz=0}}return{reset:h,step:x,pluck:c,touched:i,get air(){return n.x<1e-4?0:n.x}}}var ii="/+//9f/99f//////8dv///////////////n//+T///NmiP9+////3f//9v//////////wP//////////xuvW////////////8rj/k///////////vf///7TNx8Oi//////v//7P//////7r/////6f+5cqzE9vnD////b17////////66fDs5eW0uv//zIKt//7/8P///8/////m///fyP/////////9/v//3fTo/f+x/6jN////6////2JzqOr//f//6/PZ0/3///Lyh3b3///////UjP/L9JP///H//+6hquGo/v////67/+n//6D5///////////48f/1/4n/xtq16WH+z7D/z9T/mK9b0pPQiv3+35f3pIf/yNm6Ydil8+3/////87yD+37Qia7Z//+t/9tz6t33////yXXM///XyNuE4P///5r37v/Y/P7i//Hk//GxxrNnx9qo++L//8ebsf//oNTw///N6dOHxNeq/v//q/9//7f6u9qjtKr+////2Mi7/9LY////mLmn7bvW/////+v////w/nH58//VUfb99//1kfWOw5vw1ejW4a+3qq//y3L3/9r/+qqw2GW4kef/kM3//8pj///8mP/HxP+3/4j/9PTutf/9tNHpwI11+/+Z/7fc///////8/6HCUZrLlfP//9S1Fna+/5zn3OSdxf/j6oKO8XTx/f+30ZL/5v/nwujc+u3l++z/4/rG/7HLT/+z7OT/sN7+5P7T+pTduH3//3/k94fw//+n9aPj/72Js9z3cP+52JqN07b/sXiCrNj/1m7x7dT5uMS4kv/////6s834mJz/0OC0xub/w7rdve53jM/E+///6Z+rb9lvrP//vf9zx/tt5/////HwzMTUmdT84Obpzv+w/7+u/51yzOqv/9P2okpgqb7/9vn//97nr9vf8Nb79//Y/+nL+urs//zd8rT//v///79daqzPvSic85f/+vT/0f////z/pdDMb8Sq79nytf///56ITZ6AzaXtxmTh6MeGz/75/+fI3LOt0Xv548PK+Oz+//7Jp//q0+j/pu6l68zFkf/K98C7n5ek/8n//9//56v//////+WIo+6k/+3AjP///+3/zB+YyJ/X9oTk+8Zu43zL8vKu6VDn4JbGo//W/dT7/PvM2Y7M6eOK3MW52H5x/+T/5Xrmhcb//////9d4k+7//////6jRmu7F/v+9bdlJ97qg/7Pk5qDw/7vVrcXV0rbR+4b/59Jytqzk//bi5PPY2u293L3vwqrq33iyuubi1f/byXFkwdjg2v////+/eoC+5f+M///J/ffS////opTn44z1//7s////3Gan/7Zyvv//yP2c9vd+4rWw4eyj54T2tfjnxv/DZsBlx//p/+rvyP+w1Kp6pTqh4//Rrv/ptb3uvnedWv////K6uerIr0nRjObx/+jy+v+5e9e68uRiwcPH/+2955bZk9aTyqfd41xciZbM8H3/0+3Xv5iBnf//9+Dp7c7V6v/Acsr///X2q7GasbH/2v/6/49il9Ds///Nxd+gucbInKLHVqzM+aj/q/no5cf0o/+8+97m0ee2/bG0xuzur7eesbKcf6fi0n3/+vTXtsG86MGy+uP/t/+DoWOVq//y//////brnuHd//+nnWvuqP/TuLzM5eHb9vH/////mMzz/6XU4/H//6D/69bD0P+Thf/Qt//ZnrLire3Smv/my+a96JvLq//Cu/+jruPdqy+X/////+r/3v/stM/5xv3//KD/1dy3g//dju///7Typ2Xb8//p/P//0////8p2pJzh/Nj/1qjw6YrfyZ3bzf3//8HIuWvKxqn///9myMTzeZ3F5v/2///i+Zz/1+jD24Tvr621y//z/5ys8dev9Op+uYD4/7P//dnu0rj///+i+OCcs7fqof+DbP7n1LFNlf/K6MzTvMnk1kL//8Je0P//03z/6O2S////+Oj+/9H//67z4aH//Gn/s97/0s3N39adtqu9X/ax56NjYtKqsWpT6rZtYMGLwe///87MoKrFmK3///7gnoXAo7R48ut5TLibv6nB06Zy////////8/X//////5uQ5M62p//8///Ku/7rd//W6NTbidumgtPvjvT2upyPZ3iX5v//7P+LndpVYrH/7/+ozt7kz67Off+HbLPWcGWqnt7Q//z///7/q5/xpO65/558ocSm4Ib/2///sE6KtNfW4PBurrHna23Q///Kc4m6xei/3crS//++3W3DvWeg/72clv+ktceTif+6lZ3AeJh+pvOUxv+8////xYbigerApKHg96v26f+dqdb8gLDlrNN7qvi0idBZx5DKwNfhodSkn7Sa/9f/96aNjE1b5ZBhm/+byeLufKzVr/b/hGvIb51+kETb/+C98vrI3P+4ceKmsqK4cGWsrv/9tuXnlMn1//+3/v/szOK3q8/MfL/B5uh9bl3DwerEeOHZyqpQgIK6esS/pIHpfrDH////5u7+1oeNyoQj///Wcr5afv//1Xprd77L/7zhov3g6PhfrmubytXc0dX/3fJj+c6auGCL0v3/6P+xgrjbYnyOt7BZznvQpcHLj2Gzb/DjZc7ZhovBuHjEy6Zdg7CfoKg8sND////uyEHThr60ls3Ljf7j4Y3U17aC9NTI/vP//HfP+6S1r47h3///pa/lrayEPHtWb3ySXZDMjM69poKZw1Fw/6V2fUuCktzsnf+/q2zW4JYWlP//7ffrzL5nzvqOzf2n2aCfjcLV22mOvb7l////obNp//Rl////ypWpx//s5ZOQSKiVbf+JbYieqsyGxv3B0/+Pw4Z9e4G6stjGxHeJtU6wMZn////xl//015+O/7Ooqf/A1+ed8r3ZqP7//97/gtLi69z1+vm6/8LY7MnUwL+dm7+hgr+ehv9jaXeRmsqmzP+to8zChGmkmv/weJbLfXuA65xHgP/W/5fB/1P3rar/tP/1+OiIxtKdxf/J1tvEmv/4uLp07ZxtJaur02DC/41723uK2JSr4a1EjrI2koCo8L3/8aT6/pTytP//tmmapqTA1H7/////////38zIcsXA+/qvoL/08f////+5nMDarfH799ri/8zQrKeor9C34v/cc7356mytrsaf/6mFSrSR//+k3rz8m/3G////99SWVWSaaf3A///5/////v+/rLn/do9r8tj38P7//f+rirPn5rPghv/gunuvvWe0g4lh+bPm7IH+/9bpidSjUpLTGGC0///Z6biUe9ip/////7OFkIx8po+Vl93///+N/8/XtdD//7rKZuLL3/Pm/sD+YFi3v+K2j8Tm8Na2y77dpO6ItLHIkNmg//+q1GfquXi2z1+m4ur/+7yfmm629P/h/1SpeMx7qnu+meX////OmoWJ0eiix8rFvtb9+P/a//KBqqurd8hw+/jJk9+H9bmMhv/T3LSksc7///j/vLLokHHl8v/7qqv//+ng/6jC6f//1tactv9/i5lffP/////////isePI/4vD4dH/sv//r5iUp9qS44uUzP9GnkKJd79SleX/w3B6t2ex/7D/7MZ5rfmxrNf7zf///+Gr4tX/+NH//9Co+Gn9n2jbk///////+////o//tf/x//29///B0Y+oxGCx8M3Q///x2mR9lp3Gxrf+//dl9P/Uw1jfjH3n25zR1IS+9f/L///f////ruLqv//u2LaKzrP+///////////////Qh43WseiouvD//73pjK//bo///9/0osFhytujZ//gtP+T///jzKqFo2D/1ff///r4yPPO/8iOvv/S//f3/7bq+EzA+/fb/////+j//////43i4P+oyav0uLnWppfl/v/h1v//zaCK0N6/fdzbb+rezuD/o+r141anl7Shzcr/3P+jxqv//9n/79O+////4PT59//elZnqju///7juuM3/////mOV+//+WZaC5aLH0+6L4//f/t8LFwODnw5DOpLVJusP//6/af6iOXcmOZLd/1//h////7bP///nDr6X//+uul9L/oNrX/7x8////7f/2////5P///7aZlnEuxVrG087o3NSqaviUvq6bk6+X/pLh/3X/5N2mQ2LgheLFd+S5////////////78Cott7U/f//9+SptMfC9v/A////Xbb70P/////I2u3Ppk2yUWmR/5Tk7e3X//v/meqe/6u765by54PP3//Da+9/oX166Pn///v/9///////df/sbZXs//hz4v9B65XKgeT/YJt81v/X3ML//////52UXq3Bnf/l//2fuX+Lgq3+tODb6JrWI8ZyW7vQ6oKYscO4kWbPi/+mlLiq///l////kvf3u+PDq+//odz9/W+0vu7AlbOgyv/Ie/H/////o6iq3fKgfrTlg7Glffme0lht6r7LeOKnjdvqozvWv67A3JPYy/////T//863qtHV2v/81nmnyL6J0dazPJGNlrbisPf/hv/P6f+h7P/si//L/FN320GOsoL0/69bja2wsbuv9tT/uclrvoez//DzqayUrpi/lMNW/5rU///lqP+y///prur6sa7//4r/ruS3Z8H/zv+gu///cGi5VqXY4P///7/DgN+UI1vw//98wZpllXj/3p7/24X75//3m2pxq77hsK6pY////77Dwa//rv////+X/a/e3t/A3cr/9L7/zpvp/+TWwc3ipIWwlqiW/////83UvrCNqM2C/8GXk56NwMNw6qZUqJjsp/+i/sTdyVphlK2J6//+7e3/5P/Pvoj1/7n/8Of6lGZFxMapwcrIZMyCsJT/////r///xOP/tf/////e/8uSz9n0V4f9tf5Zqv/q/9/BivjSoP/2346W/Ipa4OaU//ty/9n//+aoz4h+pP/5/5vP/4rh/v9zzb/CwOTX4//1u/mn/9Ok9f//rfX/x///////3vL/q2DmzLZ//37dh7L/56jK5X54cb7hgraai+D8/4n23Ob3ocb/1ujZ7f+2vsH//6/5///Wx2P/lrrayv5z96iW4b//7bXt/+r/7P///////9OJ7P/67Nb/ibW0atOa4qT//rHLgrrX77F2YP//lMnOx//cn7z//8/xpf7XylD69P////7/2KTZyci70Kbt17jl/8v/g3yi////////8f/////9/6ysmPH2heDN7MeoxUT/yKZvWoOcfqL80uHn+ZX/u6fr7P//vPz55I6Mkf+r5KjL+6r8SWqFn8N7xZHpscbo//////+i8////7XXfP////X//fz+1Kyzt/Rkz2U/OdHHkf+1zrc0hPO9pP+x3/+y/9D/9OCepdT/qfmFrv+9yNFo82ny5P+2t8dIhlLXvMzY2f//9LaxjLGUtOz//+P/x8myre7//sSBxf58usXvbv+Iln/AgHe0i9nw/12H6or/3v/3/+916f//////66L/y6OB4tKf1Jr1e6fDa5jVwej///////v//7l7//bJ8/v6/7Pw///R/8GSRZjvz269/7G+/NSua6XY957l/vuo7ZWh5pTl//7Orc7/9O+p/7/W+5rc7P///5Kcze/hzPaqc1v/2bGdoPT/faf/8pb/8qj1/5n/////1lZ7PJo6eYp3fGy+//Sp/++nTNX/6ayz//3/1PzO+P/6///R///Rv8ucv73Y3bro5db/vNlpmuecj9r6//jpz8GS//r6//H////Q/9v///9+/8FKNpm64Xrb/5zjpUu17+rQ4/37///O9f++1LD/6P/75O3/3NW66ba0/8bE+97KwP/7r/So5sb29v/I///12fLcv5b/vbTb//7//3nM///1hNi1kJ15uP///1z2dP//uaB+/2//tK/e/+2q/17p/9b/s23//uj/6Nvc3ojiqs3////KW6mrnpro0P/x//+ghvCJ///3kfzWw8PneP/8/8j//+V/14zQQuCRWMCOatKPwOr/0LuS//bMz9/v5e6O/8aF/9n/2KZmwLa6muXn///w7v/908zu8//F++79iOv/78x/6vX248T///+59qKx///////J////qv+4yK+Uvt7g7Ob//+Wf/umivPHE5ae57a3/VJaV///9/736+fT/r+ruyan/XG212Pya3v///6XImrHWj9PhmXr4rvny3pBrqeuV////////4Lz9oeXR/4uwcNz4pL2iY6vZzNX6s97////gnqPu/v/v/6fD9Nn78MryV8LGvdaj6P/T//+c06va/73R3oBwfd3/5////+Hr///f/7P///+bsf/L06N9/P//3mG5PIii7dihrsmv1fG8///G/8Kl2v/T/9HK6v/lrPPajaP/fczV2Jeouv+2luL/wYuI09zBT5HC/vDV//+Qtanju///////nt2Xa+ihybrfvE2Hard3hsu7//D09v//0v//+pn/5tn/mP9iweHS0Ova+ab25rVehu///9P/3eBn/6z/x8jF4Zmi59/3wan6sLeq27P/////lHuwvMX9/obMpKrCwm2YdZmdYrOptP//xD7/g8Pj0/Pg6e7Cdsec/7+64Ocypqf5p4q/4J22lpN9m///tcLT8b3X/+alp5WqmOvo/+3//5r/knv//8rj/7BNvav+/3ef/qTkurSG6c6h/5m6i7Ckzemt+f90462Jz4/5hvPrkL3bmJuPRcDy/8jVwG6E4cSexuLA/5DL54fArtjP///UwuT0///s//qp1em9i+T2RKOVrar/4r/x9//X/////0H/vX7k///Vx/DLzYF+nMOm+KCnQv//y8LcUMbF/513kJ9g/6b/f/+/vNyds7yyqsb/07z26cr/6v/QqOz/57+s//akx/r49v//3eiP/+z//9Ce89D45pvw/6iKwPe6kIH/t4fZm7nd+Mmu////4m/Qrq7h4+L/+f/Lg8P/f4fu/3///5///61m////uvZdrOD/lZjenbj/4/+hsLXajmzL/7Tl/6bf4bS3//v45f/J/OBqo///hfamwpX75YyqxLrEcHLJ12jI///Rj4S4//9h2P+zg/69///t////8//n5J/Ci+e+83Oz/4nzlf9wlM1l0qb/4//S/+Po/9nS/7fc9u7/0vzg9////M7shdKbYcFPr9P/tv/Orf3qs3rSzP//lKuzkZ6g/fj/0f+tg8T/cd3RjMjth4/FsY////+o/1TLtqPm/+//tf/SrLb/7/+W/3T+/7P/vOrG/K/81+eP/zxysUbK27///6Ps/0/O1Nre393N//9s///i////Zv/9t9j//4roocLDz///67Lfp/64esTOlOXn2W3//93mmfHVgdrU7qL9uuN899a0gq9LsrDxv+mjkLqM7/vjbP+HwfvRn/7/sv+puNL//////////8GT5aKYdbqO2t7Z+v///97O6vDRwleHyX/La4eykqLL3dR//6nXsMy+1P+fa6Smk7Sv0bD/2dP//v/21fT//1DLx5bLs/+l+Lr//////////+P/jLr7u9okqKL/rejF/+He//iB8Yitvv/cU3uzyreV/9//682j3tR05tD///+o3sT////Jjtj/x+KT6mv8mf/UvKeKtYz0/47L//nx/////16enl/L1JOh1equjuWX/8Tj9rO0Wb3193RI7pOS96apysD/y8T7a/zI6dd7+eP/8//o1bn//Obt+rGV55CJO9ej1P+W/93H///+svPS7f/////WcHCqqrXD0tXbkaaY////u5Ty/53GvpvsmcD/i9D/o6P///+9////hr750o65/+3hy/jXsdDLYOK7tfL/XeNlZp7IltqcjXiT9p/M0v7///90qf//6f7i0P+gmt3/5eHzma7F0rCbuXOOreSZ6JbMs8///8v/8tX64uub7Pnd/+3//+i9jNGGyd//w/z/w5yQuc1S///o4rv/3+jNm+uiuf///8D//7+S55Py7P//7v+35v/D//9yxp3tt8bK7f93sbefrf/i/+KbwfTDeNX5u4He08H4fmXR09zCvqi6ssf/rqU0mvuuYnC5reL86L+o/3/X///////s0o//27b///+e/8nH6v/i///b9f/K/5a/mLv/7//t/4D/v9zSgXHk3rb/w/90/7KXSv///1zspsLq6+iffJb//5bHkomx/8vK0dj+//////+///+x//+P+rKohNOJwaXh2V/X53f+yv/////B9Ofy/8/uy8L/2Glpk83o0P/V2Za336rY+Pv36Xn/h5uRe+uR///u3MFJ6Kud++n/6P/V//nt/5+qr//43/+8jf/S2Gz/37fHh8uV//+n/sT+uXj/sdDN+dL/y/viom21gaL51Knm/f/z5fXb9tuc+P/r+Yz/zP/u///LzqKX//7Z9////8rV5f7u/9qy/++4y+n7r9v7uH+Gv8m1/eCh/9jL5NH7tP/wkv/g9cd0wuG4kOLSvP6m6sqUvMD//K7f2v3XsuXR0rP///DdkuuzvxP////83f/a/+T////dn8TWqf7/6dj2vkzS////us3++qaf1Zi48q///9f/vMxfkrueaM3/6rrQ9+a2eqfDp9zF9LTB/8nmz7D/rf+X6KmqtYRlw+n0/9r/////y+//0rOF0N/r6f/1nZhO27nKwf+89pr44HD2yuH3/+T/ueX///q42bi+/63F8rb//97ky1LSqtSYx93d3////6z//+qugv9/s///89vc/9r/wb7uoNG/zf72///mify3xW3/zKzRwt3/+qtih6X7////scas///Zzr30l+fJtObwx9uo/7HzxtOp85ri4e//3v+wxa7Hl+Wh9v+HiP//l47/wvysyr+d/57mvND/vObR/v/8/7D/kvP9mrzEq8bAjpWK057//8P////HxVr/eNzG/3z/6f/7jNOjuH/mx/+m/2aM/bz/6qyNvO7d/6votP///+a16f+c3Z7/l5hXuZHf/f/UyOu5s///98HQ/6vAjlfN/91hdXnD39TMYf6awaHblv/s///967v73v////3F6v+L9MG4665m2//E/9Pxktn////v5P288dTOmpvKy//42v+whubN6f//uLb/nP9mhNr///HP9mX/gv9kzGyU++qH/8X0/8r/kf3//7L/9f//ne6llf+u9crVqFD68f2h5G3////4///u/9b/kdP//////9zz+87m//H///+qpfHXWOu2pLPltJdLw3DO3Y3p7vj///H//+6/Q8L//9v//P///+T//3j4/cP/vP30lv//0Mjd//////////+91u/////8///9mv/////////44rn//8Kqbu9bkdP//+KNzcjX5/////7zyf/1zdj////8/////////8b////caelt/97s2v//JbX/////8f/////H///////8/9b//P///9T////////Ryqv/6P//9/f//////9H/////wf//3/////+y////////////9P/////////////9/+aw//8=";var Lr=.7,Ds=11,li=.491,Hs=Lr*Lr,Z1=1/(14.78*Hs*Lr),Wr=.0912,ds=12.8;function ci(t,e,o){let n=atob(ii),a=new Set;for(let f=0;f<t.length;f++){let c=t[f];c.freeX=c.freeZ=c.pullX=c.pullZ=c.skyX=c.skyZ=c.sky=-0,c.slot=f,c.midX=c.dx*li,c.midZ=c.dz*li;let x=.071*(.13+.87*c.h/.351)*(1+.135*(c.k-.5)+.4*(c.flop/c.h-.267));c.sag=Z1*x*n.charCodeAt(f)/255}function i(){a.clear();for(let f of t)f.freeX=f.freeZ=f.pullX=f.pullZ=f.skyX=f.skyZ=f.sky=0,f.opening=null}i();function d(f,c){let x=Ae(f.slot/e),p=f.slot-x*e,r=pe(0,x-Ds),s=Le(o-1,x+Ds),l=pe(0,p-Ds),k=Le(e-1,p+Ds),z=.747+.678*(f.h-.27)+.174*f.k;for(let u=r;u<=s;u++)for(let m=l;m<=k;m++){let v=t[u*e+m];if(v.cut<=c)continue;let w=f.x-v.x,O=f.z-v.z,W=w*w+O*O,b=w-v.midX,y=O-v.midZ,V=b*b+y*y;if(W>=Wr&&V>=Hs)continue;if(V<Hs){let g=1-V/Hs,C=g*g*g*v.sag;v.pullX+=b*C,v.pullZ+=y*C}let B=v.opening;if(B||(B=v.opening={x:v.skyX,z:v.skyZ,y:v.sky,last:c,stamp:c,vx:0,vz:0},v.recorded=!1,a.add(v)),W<Wr){let g=1-W/Wr,C=g*g*z,H=.26*C/Math.sqrt(82e-5+W);B.x+=w*H,B.z+=O*H,B.y+=.109*C}B.last=c}}function h(f,c=!1){for(let x of a){let p=x.opening,r=c||f-p.last>.849||x.cut<f-.08,s=pe(0,f-p.stamp),l=r?1:1-Jt(-38*s);x.skyX+=(p.x-x.skyX)*l,x.skyZ+=(p.z-x.skyZ)*l,x.sky+=(p.y-x.sky)*l;let k=r?0:Jt(-ds*s),z=x.freeX-x.pullX,u=x.freeZ-x.pullZ,m=p.vx+ds*z,v=p.vz+ds*u;x.freeX=x.pullX+(z+m*s)*k,x.freeZ=x.pullZ+(u+v*s)*k,p.vx=(p.vx-m*ds*s)*k,p.vz=(p.vz-v*ds*s)*k,p.stamp=f,r&&(a.delete(x),x.opening=null,x.recorded=!1)}}return{expose:d,update:h,reset:i,work:a}}import*as bt from"../vendor/three.module.min.js";function Us(t,e,o){let n=(1-(t.z+Ut*.5)/Ut)*1.2,a=1-K(n-.03,n+.072,e.curtain?.front?1.2*e.curtain.front(t.x):e.end);return t.picked?a*(1-K(.037,.28,t.age+pe(0,e.end))):a*(o.daisies[0]===t||o.phase==="ready"?1:K(0,.29,t.age))}function V1(t=!1){return t?[[.299,.473,.392,.673,-.147,.318],[.25,.185,.389,.693,-.083,.224]]:[[-2.683,-2.921,.445,.839,.679,2.91],[-.337,-2.942,.435,.632,.674,-.225],[2.866,-2.807,.461,.818,.649,.111],[1.287,-1.292,.43,.768,.658,-2.976],[-2.098,-1.337,.462,.936,.291,.22],[-.468,-1.932,.425,.755,.426,.599],[.893,-.386,.452,.513,.849,.257],[1.019,.217,.445,.495,.822,.023],[-1.956,-.657,.453,.894,.462,-.089],[-.744,-.634,.445,.875,.552,1.505],[1.948,-.987,.421,.61,.646,.551],[2.905,-2.409,.447,.824,.604,-.429],[-2.048,.605,.42,.905,.623,-1.814],[-.764,.646,.459,.681,.38,.966],[.864,.516,.443,.945,1.082,-.111],[1.638,.594,.441,.531,.599,.129],[-3.247,1.201,.454,.815,.61,.146],[-2.851,2.294,.446,.675,.583,.483],[.803,.764,.422,.367,1.167,.091],[1.404,1.01,.443,.627,.62,.098],[-3.041,3.035,.439,.887,.576,.237],[-.39,3.333,.397,.674,.541,.286],[-.786,3.161,.36,.57,.532,.156],[2.446,2.798,.457,.93,.576,-1.28]]}async function ui(t,e,o,n,a,i){let d=[k(),k(),k()],h=await jo("daisy",812,48.8,i?.297:.336),f=Array.from({length:46},()=>new bt.Matrix4),c={...t.uniforms,uBones:{value:f},uCount:{value:0},uOnlyArms:{value:0},uFinder:{value:new bt.Vector4(0,0,0,0)},uSettle:{value:0},uRoves:{value:!1},uBodyNap:{value:1.19}},x={...c,uCount:{value:1}},p=[],r=Array.from({length:28},()=>new bt.Matrix4),s=new bt.Sphere;function l(F,U,G,ae=!1){let ce=new bt.InstancedBufferGeometry;ce.setIndex(F.index),ce.boundingSphere=F.boundingSphere,Object.assign(ce.attributes,F.attributes);let D=U==="LINT",se=D||U==="FLEECE",Y=new bt.ShaderMaterial({uniforms:U==="CAST"?x:c,defines:ae?{[U]:1,VELVET:1}:{[U]:1},vertexShader:pr,fragmentShader:U==="CAST"?"void main(){gl_FragColor=vec4(1.);}":dr,transparent:se,depthWrite:!se}),re=D?new bt.LineSegments(ce,Y):new bt.Mesh(ce,Y);if(re.frustumCulled=!1,se&&(re.renderOrder=D?6:5),D&&!i){let fe=2*Ae(ce.index.count*.0128);ae?ce.setDrawRange(fe,ce.index.count-fe):ce.setDrawRange(0,fe)}G.add(re),p.push([re,U==="FLEECE"?2:1,U==="CAST",ae])}l(h.plain,"FABRIC",e),l(h.plush,"FLEECE",e),l(h.ends,"LINT",e),l(h.caster,"CAST",o),i||l(h.ends,"LINT",e,!0);function k(){let F=new bt.Mesh(new bt.PlaneGeometry(.989,.989,6,6),new bt.ShaderMaterial({uniforms:{uAmount:{value:1},uTime:t.uniforms.uClock},blending:bt.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vUV;
      void main(){
        // Subdivide the veil through the same lens as the petals.
        // Sink only its depth. Moving the veil away in camera space
        // slid the light sideways across the shoulder of the lens.
        vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
        p.xy+=position.xy;vUV=uv-.5;
        gl_Position=projectionMatrix*p;
        // The top petal can lean away by a whole flower radius.
        // Keep the glow behind every tip, even during a visit.
        float bias=.219;
        gl_Position.z+=projectionMatrix[3].z*(-bias)/max(.001,bias-p.z);
      }
    `,fragmentShader:`
      varying vec2 vUV;uniform float uAmount,uTime;
      void main(){
        float q=length(vUV)*2.;
        float a=atan(vUV.y,vUV.x);
        float halo=exp(-q*q*7.994);
        float light=.5+.5*sin(uTime*3.9);
        float pulse=exp(-91.*pow(abs(q-.354-.064*light),2.));
        float stardust=0.;
        for(int i=0;i<8;i++){
          float h=float(i);
          float drift=sin(1.47*uTime+h*4.2);
          float spin=h*2.4+.4*drift;
          vec2 p=(.362+.222*fract(h*.435)+.043*drift)*vec2(cos(spin),sin(spin));
          vec2 d=vUV*2.-p;
          float sparkle=pow(.5+.5*sin(uTime*4.58+h*6.91),2.);
          stardust+=sparkle*(exp(-5609.*dot(d,d))+.2*exp(-532.*dot(d,d)));
        }
        vec2 cell=vec2(a*4.7746483,q*13.83);
        float stamp=mod(floor(cell.x),30.)*7.7162+floor(cell.y)*31.227;
        vec2 point=.324*vec2(sin(stamp),cos(stamp*2.116))+.5;
        vec2 v=fract(cell)-point;
        float firefly=.5+.5*sin(stamp*1.331+uTime*3.7);
        float spray=exp(-173.*dot(v,v)-37.*(q-.438)*(q-.438))*firefly*firefly;
        float glint=pow(max(0.,sin(a*13.+uTime*.9)),5.);
        float t=halo*(0.9450+.159*light+.028*glint)+.087*pulse*(1.-light)+.692*stardust+1.104*spray;
        gl_FragColor=vec4(1.,.502,.067,uAmount*0.978*t*(1.-smoothstep(.82,.999,q)));
      }
    `}));return F.renderOrder=9,e.add(F),F}let z=V1(i),u=new Float32Array(z.length),m=new bt.Quaternion,v=new bt.Vector3,w=new bt.Quaternion,O=new bt.Euler,W=new bt.Vector3,b=new bt.Vector3,y={x:-2.998,z:3.661,fold:0,v:0,wait:0,pin:!0};function V(F,U){let{x:G,z:ae}=y,ce=0,D=(se,Y,re,fe,le,Q,E)=>{let R=G-se,oe=ae-Y;if(R*R+oe*oe>1.34)return;let _=ie(R*re+oe*fe,le,Q);ce=pe(ce,1-K(E,E+.086,He(R-_*re,oe-_*fe)))};if(a.deck.z>2.827&&a.deck.x<-2.127){let se=L(a.angle),Y=$(a.angle),re=G-a.deck.x,fe=ae-a.deck.z,le=we(re*Y-fe*se),Q=re*se+fe*Y,E=(me,qe,ge)=>He(pe(0,me+ge),pe(0,qe+ge))-ge,R=E(we(le-.283)-.054,we(we(Q+Wt.offset)-Wt.radius)-.117,.031),oe=E(le-.278,we(Q)-.329,.131),_=E(le-.194-.033*a.progress(),we(Q+.448)-.115,.032),ee=Le(R,oe,_);ce=1-K(.01,.083,ee)}if(n.trainers)for(let se of n.trainers){let Y=se.shoe;Y&&Y.up<.238&&D(Y.left,Y.front-.059,Y.a,Y.b,-.103,.109,.171)}if(F.y<.36&&F.z>3.21&&F.x<-2.48&&D(F.x,F.z,L(F.yaw),$(F.yaw),-.147,.22,.134),ce>.921?y.wait=.072:y.wait>0&&(y.wait-=U,ce=1),ce>=y.fold)y.fold=ce,y.v=0;else{let se=Math.exp(-14.16*U),Y=y.fold-ce,re=y.v+14.16*Y;y.fold=ce+se*(Y+U*re),y.v=se*(y.v-14.16*U*re),y.fold<1e-4&&(y.fold=y.v=0)}}let B=z.map(()=>({x:0,z:0,dx:0,dz:0,hold:0,rest:0,load:0,ease:0}));function g(){u.fill(-1),y.fold=y.v=y.wait=0;for(let F of B)F.x=F.z=F.dx=F.dz=F.hold=F.rest=F.load=F.ease=0}function C(F,U,G){if(!(G>0))return;i||V(F,G);let ae=L(F.yaw),ce=$(F.yaw),D=1-K(.192,.409,F.y),se=n.stance||a;if(n.end<0&&!i)for(let fe of a.daisies)ha(fe,se,G,a.blade!==!1);let Y=G>1/45?2:1,re=G/Y;for(let fe=0;fe<z.length;fe++){if(u[fe]>=0)continue;let le=B[fe],[Q,E]=z[fe],R=Q-F.x,oe=E-F.z,_=ie(R*ae+oe*ce,-.14,.228),ee=0;if(n.trainers&&we(Q-se.x)<.919&&we(E-se.z)<.919)for(let be of n.trainers){let j=be.shoe;if(!j)continue;let N=Q-j.left,q=E-j.front,M=He(N*j.b-q*j.a,pe(0,we(N*j.a+q*j.b)-.097)),he=1-K(.16,.284,M);ee=pe(ee,he);let ue=Q-se.x,Z=E-se.z,I=ue-.111*be.s*$(se.angle),ne=Z+.111*be.s*L(se.angle),A=Le(He(I,ne),He(.46*I+.54*N,.46*ne+.54*q));ee=pe(ee,.74*(1-K(.151,.304,A)))}ee>.97?le.ease=.047:le.ease>0&&(le.ease-=G,ee=1),le.load=pe(ee,le.load*Math.exp(-11*G)),le.load<5e-4&&(le.load=0);let me=0,qe=0,ge=0;if(D&&R*R+oe*oe<.412){let be=He(R-_*ae,oe-_*ce),j=D*(1-K(.114,.315,be));if(j>.004){le.hold||(le.hold=R*ce-oe*ae<0?-1:1);let N=.191*j,q=(1-K(.161,.32,be))*le.hold;me=N*(ce*q+.19*ae),qe=N*(-ae*q+.19*ce),ge=j,le.rest=.312}}for(let be of U){let j=Q-be.x,N=E-be.z,q=j*j+N*N;if(q>.163||be.up<.004)continue;let M=Math.sqrt(q),he=be.up*(1-K(.229,.399,M));if(he>ge){let ue=he*.182/pe(.05,M);me=ue*j,qe=ue*N,ge=he}}if(!ge&&le.rest<=0&&Math.abs(le.dx)+Math.abs(le.dz)+Math.abs(le.x)+Math.abs(le.z)<3e-4)continue;le.rest-=G,le.rest<=0&&(le.hold=0);let Ce=22+21*ge,Oe=Math.exp(-re*Ce*(1.08+.48*ge));for(let be=0;be<Y;be++)le.dx=(le.dx+re*Ce*Ce*(me-le.x))*Oe,le.dz=(le.dz+re*Ce*Ce*(qe-le.z))*Oe,le.x+=le.dx*re,le.z+=le.dz*re}}function H(F){for(let U=0;U<z.length;U++){let[G,ae]=z[U];u[U]<0&&a.isCut(G,ae)&&(u[U]=F)}}let J=new bt.Vector3,S=new bt.Vector3,P=new bt.Vector3;function T(F,U,G,ae){let ce=0,D=0,se=0,Y=0,re=0;function fe(Q,E,R,oe,_,ee,me=null,qe=null,ge=null){let Ce=n.reduced?0:L(U*1.7+ee*13);if(me?(O.set(me.rx,me.ry,me.rz,"YXZ"),b.set(me.x,R,me.z)):(O.set(_+.102*Ce,ee,.084*$(ee)+.056*Ce,"YXZ"),b.set(Q+.009*Ce,R,E+.004*Ce)),w.setFromEuler(O),qe?.pin){let N=1.571*qe.fold;b.z+=.119*L(N),b.y-=.12*(1-$(N)),w.premultiply(m.setFromAxisAngle(v.set(1,0,0),2.032*qe.fold))}else if(qe){let N=Math.hypot(qe.x,qe.z);N>3e-4&&(b.x+=qe.x,b.z+=qe.z,b.y-=Le(.236,N*N*6.94),w.premultiply(m.setFromAxisAngle(v.set(qe.z/N,0,-qe.x/N),N*4.16)))}if(qe?.load){let N=qe.load,q=K(.25,.959,N);b.y=xe(b.y,-.022,q),w.slerp(m.setFromAxisAngle(v.set(0,1,0),ee),q),oe*=1-.365*q}if(b.y<=-.018)return;W.setScalar(oe),s.center.set(b.x,b.y-.139*oe,b.z),s.radius=.317*oe+.031;let Oe=G.intersectsSphere(s),be=Oe?f[ce++]:r[se++],j=(t.scale||2048)*oe*.203/pe(.002,b.distanceTo(F.position));if(be.compose(b,w,W),(qe||me)&&(be.elements[3]=b.x-Q,be.elements[11]=b.z-E),Oe&&!i&&(me||j>53)){let N=me?1:K(53,112,j),q=me?j:j*.724;Y=pe(Y,q);let M=n.visit,he=M&&M.d===ge,ue=0;he&&(ue=K(-.124,-.012,U-M.contact)*(M.off?1-K(0,.085,U-M.off):1)),be.elements[7]=N+ue;let Z=re++;if(Z!==ce-1){let I=f[Z];f[Z]=be,f[ce-1]=I}}if(me){let N=d[D++];N.position.copy(b),N.visible=!0;let q=b.distanceTo(F.position),M=ie(oe*.73)*xe(.378,1,K(1.23,3.964,q));if(!i&&ae&&n.lens?.project&&q>.456){let he=n.lens.project;if(he(J.copy(ae)),he(S.copy(b)),S.z<1&&J.z<1&&we(S.x-J.x)<1.32){let ue=He(F.aspect*(S.x-J.x),S.y-J.y),Z=.181*F.projectionMatrix.elements[5]/pe(.31,-P.copy(b).applyMatrix4(F.matrixWorldInverse).z);M*=.273+.727*K(.926,2.514,ue/Z)}}N.material.uniforms.uAmount.value=M*K(.017,.278,R)}}for(let Q of d)Q.visible=!1;if(!i&&n.end<1.34)for(let Q of a.daisies){if(Q.picked&&Q.age>.34)continue;let E=Us(Q,n,a);if(E<.001)continue;let R=is(n,Q);R.y<-.008||fe(Q.x,Q.z,R.y+(Q.picked?.314*(1-E):0),R.scale*E,.7,0,R,null,Q)}for(let Q=0;Q<z.length;Q++){let[E,R,oe,_,ee,me]=z[Q],qe=u[Q]<0?1:1-K(0,.091,U-u[Q]);if(qe<=.001)continue;let ge=n.stance?.angle??a.angle,Ce=ie((E-a.deck.x)*L(ge)+(R-a.deck.z)*$(ge),-.98,.242),Oe=He(a.deck.x+Ce*L(ge)-E,a.deck.z+Ce*$(ge)-R),be=i?0:1-K(.294,.589,Oe);if(!i)for(let j of a.daisies){let N=(E-j.x)**2+(R-j.z)**2;N<.101&&(be=pe(be,(1-K(.052,.101,N))*Us(j,n,a)))}fe(E,R,oe*qe*(1-be*.79),_*qe*(1-be*.56),ee+be*1.32,me,null,B[Q])}i||fe(y.x,y.z,.109,.609,1.171,.75,null,y);for(let Q=0;Q<se;Q++)f[ce+Q].copy(r[Q]);let le=ce+se;for(let[Q,E,R,oe]of p){if(Q.geometry.instanceCount=E*(R?le:oe?re:ce),oe){let _=.031+.969*K(26,331,Y),ee=Q.geometry;ee.setDrawRange(ee.drawRange.start,2*Ae((ee.index.count-ee.drawRange.start)*.5*_))}Q.visible=Q.geometry.instanceCount>0}c.uCount.value=pe(1,ce),x.uCount.value=pe(1,le)}return g(),{show:T,reset:g,step:H,brush:C,bows:B,sprig:y,down:u,glow:d[0],glows:d,flowers:z}}var Yt=t=>({value:t}),fi=new Uint32Array(Uint8Array.from(atob(Ba),t=>t.charCodeAt(0)).buffer),ms=new Int8Array(4),j1=new Uint32Array(ms.buffer);function pi(t,e,o,n,a=!1){let i=t.wake,d=t.press||0,h=a?t.h*.887:t.h;e[o]=t.x,e[o+1]=t.z,e[o+2]=(h-(i?i.y:0))*(1-d),e[o+3]=t.r,n&&t.shear?(e[o+4]=t.shear.x,e[o+5]=t.shear.z):(e[o+4]=t.dx+(t.pushX||0)+(i?i.x:0)+t.freeX,e[o+5]=t.dz+(t.pushZ||0)+(i?i.z:0)+t.freeZ),e[o+6]=t.w,e[o+7]=t.flop,e[o+8]=t.roll,e[o+9]=t.c,e[o+10]=t.k,e[o+11]=t.cut,e[o+12]=h,e[o+13]=t.dx,e[o+14]=t.dz,e[o+15]=n?t.until:d;let f=t.perch;if(f){let c=K(0,f.span,f.elapsed);e[o+16]=f.p.x+c*f.pin.x,e[o+17]=f.p.y+c*f.pin.y,e[o+18]=f.p.z+c*f.pin.z,e[o+19]=f.radius}else e[o+19]=0;return ms[0]=ie(Qt(t.skyX*86),-127,127),ms[1]=ie(Qt(t.skyZ*86),-127,127),ms[2]=Le(127,Qt(t.sky*86)),ms[3]=i?Qt(127*i.foot):0,j1[0]}function O1(t){t.lighting=pi(t,t.row,0,!1),t.recorded=!(t.wake||t.perch||t.opening||t.press||t.pushX||t.pushZ)}function tn(t,e=!1,o=!1){let n=o?8:20,a=new st.InstancedInterleavedBuffer(new Float32Array(t*n),n),i=o?new st.InstancedInterleavedBuffer(new Float32Array(t*8),8):null,d=o?new Float32Array(t*4):null,h=t,f=-1;i&&i.setUsage(st.DynamicDrawUsage);let c=new st.InstancedBufferAttribute(new Int8Array(t*4),4,!0),x=new st.InstancedBufferAttribute(new Uint8Array(t*4),4,!0),p=new Uint32Array(x.array.buffer),r=new Uint32Array(c.array.buffer),s=o?[a,c]:[a,c,x],l=!o&&!e?new Float64Array(t):null,k=0,z=t,u=-1;function m(S){S<z&&(z=S),S>u&&(u=S)}for(let S of s)S.setUsage(st.DynamicDrawUsage);let v=[],w=0;function O(S){let P=(T,F)=>F.forEach((U,G)=>S.setAttribute(U,new st.InterleavedBufferAttribute(T,4,4*G)));o?(P(a,["root","tip"]),P(i,["seed","repose"])):(P(a,["root","tip","seed","repose","guest"]),S.setAttribute("dome",x)),S.setAttribute("bank",c),v.push(S)}function W(S){if(l&&S.stamp){if(l[w]===S.stamp){w++;return}l[w]=S.stamp}m(w),p[w]=fi[S.slot],a.array.set(S.row,20*w),r[w]=S.lighting,w++}function b(S,P,T){let F=20*w,U=a.array,G=P!==void 0;m(w),p[w]=fi[S.slot],r[w]=pi(S,U,F,!0,G),G&&(U[F]=P,U[F+1]=T,U[F+3]=S.r*.806,U[F+8]=S.roll+1.9,U[F+10]=1.09-S.k),w++}let y=o?new Array(t):null;function V(S,P,T,F,U){let G=0;for(;G<U&&Object.is(S[P+G],T[F+G]);)G++;if(G===U)return!1;for(;G<U;G++)S[P+G]=T[F+G];return!0}function B(S,P){let T=S.sun,F=8*T,U=V(a.array,F,S.row,0,8)||r[T]!==S.lighting,G=V(i.array,F,S.row,8,8),ae=V(d,4*T,S.row,16,4);return(U||P)&&(m(T),r[T]=S.lighting),(G||P)&&(h=Le(h,T),f=pe(f,T)),U||G||ae||P}function g(S){let P=S.sun<0;P&&(S.sun=w,y[w++]=S),B(S,P)&&(S.stamp=++k)}function C(S){let P=S.sun,T=y[--w];P!==w&&(y[P]=T,T.sun=P,B(T,!0)),S.sun=-1}function H(S=!1){(!o||S)&&(w=0)}function J(){if(u=Le(u,w-1),z<=u)for(let S of s){let P=S.stride||4;S.clearUpdateRanges(),S.addUpdateRange(z*P,(u+1-z)*P),S.needsUpdate=!0}i&&h<w&&h<=f&&(i.clearUpdateRanges(),i.addUpdateRange(h*8,(Le(w,f+1)-h)*8),i.needsUpdate=!0),h=z=t,f=u=-1;for(let S of v)S.instanceCount=w}return{add:O,put:e?b:W,keep:g,drop:C,start:H,finish:J,get count(){return w}}}function C1(t,e=!1,o=!0){let n=e?2:to,a=e?2:Ut,i=Qt(n/.083),d=Qt(a/.083),h=t.isCut(0,Rt-1e-4)?t.rows-2:t.rows-1,f=[],c=ft(777101);if(e)for(let p=0;p<d;p++)for(let r=0;r<i;r++){let s=((r+c(.033,.974))/i-.5)*n,l=((p+c(.033,.974))/d-.5)*a,k=.34*c(.75,1.25),z=c(.0197,.0248),u=L(s*7.2+l*1.6)*1.8+L(l*7.95-s*1.77)*1.72+L(6.5*(s+l))*.684+c(-.934,.934),m=c(.244,.613),v=c(-.032,.032),w=L(s*3.53-l*8.16)*.324+.236*L(12.5*l-7*s),O=-.702+.18*u+.587*w,W=m*k*$(O),b=m*k*L(O),y=k*(.076+.399*c()**1.868),V=c(),B=c(0,Ee),g=c(),C=ie(g*1.27-.119);k+=(.425-k)*.289*C,y+=.033*k*K(.237,.511,l),f.push({x:s,z:l,h:k,r:z,dx:W,dz:b,w:v,flop:y,roll:B,c:V,k:g,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:Le(h,Ae((l+Rt)/.04))*t.cols+Ae((s+Ht)/.04)})}else{let p=atob(Ua),r=0,s=()=>p.charCodeAt(r++);for(let l=0;l<d;l++)for(let k=0;k<i;k++){let z=((k+s()/255)/i-.5)*n,u=((l+s()/255)/d-.5)*a,m=s()*367e-6-.0468,v=s()|s()<<8|s()<<16,w=s()|s()<<8,O=.255+(v&511)*(.17/511),W=O*(v>>9&511)*.001,b=(v>>18|(w&31)<<6)*3e-4-.3072,y=(w>>5)*3e-4-.3072;c(),c(),c();let V=c(.0197,.0248);c(),c(),c(),c();let B=c(),g=c(0,Ee),C=c(),H=Le(h,Ae((u+Rt)/.04))*t.cols+Ae((z+Ht)/.04);f.push({x:z,z:u,h:O,r:V,dx:b,dz:y,w:m,flop:W,roll:g,c:B,k:C,wake:void 0,perch:void 0,press:0,pushX:0,pushZ:0,cut:1/0,until:-1/0,id:H})}for(let[l,k,z,u]of Ya)Object.assign(f[l],{c:k,k:z,r:u})}if(e){let p=(r,s,l,k,z,u,m,v,w,O,W,b=.0246)=>{let y=f[s*i+r];Object.assign(y,{x:l,z:k,h:z,dx:u,dz:m,w:v,flop:w*z,k:O,c:W,r:b,id:Le(h,Ae((k+Rt)/.04))*t.cols+Ae((l+Ht)/.04)})};if(p(12,18,.004,.502,.424,.077,-.019,-.031,.443,.948,.193,.0247),p(13,17,.112,.461,.423,.172,-.053,-.027,.392,.866,.173,.0246),p(13,20,.113,.672,.314,.139,-.067,-.03,.406,.711,.278,.0249),p(12,16,.049,.366,.379,.02,-.099,-.022,.472,.491,.235,.0244),p(12,17,.016,.425,.391,.093,-.116,-.015,.213,.537,.164,.0245),p(13,18,.095,.526,.412,.102,-.151,-.004,.307,.912,.65,.0248),p(14,17,.19,.45,.362,.107,-.041,.006,.268,.737,.677,.0247),p(14,18,.242,.517,.384,.126,-.061,.009,.246,.682,.153,.0245),p(12,19,.048,.595,.323,.049,-.095,-.007,.351,.478,.657,.0244),p(12,20,.019,.737,.287,.078,-.086,.007,.458,.538,.499),p(12,21,.037,.809,.296,.121,-.083,.007,.484,.74,.568),p(15,18,.325,.533,.327,.135,-.035,.011,.223,.37,.782,.0237),p(15,17,.315,.456,.345,.081,-.097,.015,.278,.287,.197),p(15,19,.321,.618,.368,.173,-.079,-.012,.147,.821,.165),p(13,19,.128,.639,.355,.124,-.059,-.017,.408,.473,.32,.0241),p(12,15,.011,.299,.414,.081,-.105,.007,.203,.456,.612,.0246),p(15,16,.312,.356,.316,.113,-.128,.018,.298,.82,.405),p(12,11,.028,-.029,.309,.058,-.144,.002,.193,.734,.33),p(12,12,.034,.038,.355,.095,-.084,.022,.331,.721,.219),p(12,13,.026,.129,.349,.071,-.129,-.012,.267,.537,.121),p(12,14,.007,.18,.352,.006,-.134,-.017,.22,.751,.154,.0246),p(14,20,.244,.742,.265,.162,-.06,.017,.302,.65,.538),p(13,16,.119,.359,.415,.061,-.074,-.017,.177,.636,.138,.0248),p(14,19,.248,.607,.422,-.003,.059,-.031,.214,.354,.215,.0241),p(11,7,-.036,-.368,.261,-.023,-.023,.003,.092,.873,.651,.022),p(11,8,-.029,-.291,.261,-.023,-.023,.003,.092,.217,.318,.021),p(11,9,-.05,-.212,.261,-.023,-.023,.003,.092,.148,.813,.021),p(11,10,-.044,-.126,.261,-.023,-.023,.003,.092,.378,.672,.0215),p(11,11,-.044,-.06,.261,-.023,-.023,.003,.092,.493,.223,.0232),p(11,12,-.021,.029,.261,-.023,-.023,.003,.092,.196,.699,.0225),p(11,13,-.041,.101,.261,-.023,-.023,.003,.092,.234,.137,.0236),p(11,14,-.038,.237,.261,-.023,-.023,.003,.092,.533,.362,.0227),p(11,15,-.052,.33,.261,-.023,-.023,.003,.092,.688,.058,.0246),p(11,16,-.044,.397,.261,-.023,-.023,.003,.092,.297,.427,.0212),p(11,17,-.043,.466,.261,-.023,-.023,.003,.092,.838,.163,.0224),p(11,18,-.019,.559,.261,-.023,-.023,.003,.092,.41,.837,.0248),!o){let r=(s,l,k)=>{let z=f[s+i*l];z.pinned=k,z.room=k};r(12,18,.039),r(13,17,.071),r(12,16,.081),r(13,20,.145);for(let s=7;s<19;s++)r(11,s,.016)}}if(e&&typeof o=="string"){let p=atob(o),r=0,s=()=>p.charCodeAt(r++)<<24>>24;for(let l of f){let k=l.flop/l.h;l.x+=46e-5*s(),l.z+=46e-5*s(),l.h+=89e-5*s(),l.dx+=.00146*s(),l.dz+=.00146*s(),l.w+=74e-5*s(),l.flop=l.h*(k+.00249*s()),l.id=Le(h,Ae((l.z+Rt)/.04))*t.cols+Ae((l.x+Ht)/.04)}}let x=[];if(!e)for(let p of f){let r=p.x,s=p.z,l=we(r+1.591-.233*(s-2.62));if(s<2.255||l>.988)continue;let k=(1-K(.325,.633,l+.188*K(3.241,3.464,s)*K(-1.246,-.873,r)))*K(2.26,2.773,s),z=L(p.roll+r*9.7),u=K(3.111,3.466,s),m=.077+.124*(s-2.635)-.052*u+.045*p.k+.023*z+.062*K(.798,1,p.c)+u*(.018+.046*z+.037*p.k),v=K(-1.247,-.867,r)*K(2.669,3.081,s),w=.6+.4*L(12.63*r+9.11*s+p.roll),O=k*(1-v*(.991-.284*w))*ie(1-m/p.h);if(O<=0)continue;let W=(.082+.042*p.c)*O;x.push({q:p,pinch:O,x:W*(.63+.57*z),z:W*(.35+.51*p.k)})}return{sx:i,sz:d,tufts:f,parked:x}}async function di(t,e,o=!1,n=!0){let a=o?Ls({W:to,D:Ut,start:{x:-.36,z:.652,angle:Ne},ahead:1,cut:.74}):e.s,i=new st.Group,d=new st.Group;t.scene.add(i),t.casters.add(d);let h={...t.uniforms,uFeet:Yt(new st.Vector2),uSole:Yt(Array.from({length:4},()=>new st.Vector3(10,10,10))),uBar:Yt(new st.Vector4),uLifts:Yt(new st.Vector4(0,0,0,0)),uKnife:Yt(new st.Vector2),uCord:Yt(Array.from({length:19},()=>new st.Vector3(50,50,50))),uMuzzle:Yt(new st.Vector3(50,50,50)),uHeap:Yt(new st.Vector3(50,50,0)),uKnot:Yt(new st.Vector3(50,50,0)),uSit:Yt(new st.Vector3(50,50,0)),uPalm:Yt(new st.Vector3(50,50,0)),uSpill:Yt(Array.from({length:3},()=>new st.Vector2)),uHill:Yt(Array.from({length:3},()=>new st.Vector3(50,50,0))),uBird:Yt(new st.Vector3(50,50,0)),uStill:Yt(0),uZoom:Yt(o?.335:1),uHasMo:Yt(1)},{sx:f,sz:c,tufts:x,parked:p}=C1(a,o,n),r=new Float32Array(f*c*20);for(let We=0;We<x.length;We++){let Se=x[We];Se.row=r.subarray(We*20,We*20+20),o||(Se.wake=Se.perch=null),Se.sun=-1,Se.recorded=!1,Se.lighting=0,Se.stamp=0;let Ie=.141*(Se.c-.5),Ze=3.863+Se.c*.768;Se.near2=(2.574-Ie)**2,Se.mid2=(2.381-Ie)**2,Se.limit2=(Ze+.113)**2,Se.far2=(Ze-.113)**2,Se.omit=(Se.k*461.22+Se.c*1.4)%1}let s=f*c,l=tn(s,!1,!o),k=tn(s),z=tn(s),u=tn(s),m=tn(s*2,!0),v=tn(s),w=tn(s),O=tn(Math.min(816,s)),W=[l,k,z,u,m,v,w,O],b=new Int16Array(6400),y=new Int16Array(s),V=new Uint8Array(s),B=new WeakMap,g=new Set;function C(){for(let We of g)We.press=We.pushX=We.pushZ=0;if(g.clear(),!o){if(a.time<2.29)for(let{q:We,pinch:Se,x:Ie,z:Ze}of p){let Ge=1-K(.046+.246*We.k,1.306+.96*We.c,a.time);We.press=Se*Ge,We.pushX=Ie*Ge,We.pushZ=Ze*Ge,We.recorded=!1,g.add(We)}for(let We of a.daisies){let Se=Us(We,e,a);Se>.001&&H(We,We.x,We.z,.142,.34,.34,.077,Se)}for(let We=0;We<ct.flowers.length;We++){let Se=ct.flowers[We],Ie=ct.down[We],Ze=Ie<0?1:1-K(0,.207,e.clock-Ie);if(Ze>.001){let Ge=1-K(.4,.42,Se[2]);H(Se,Se[0],Se[1],xe(.049+.079*Se[3],.072,Ge),xe(.127+.102*Se[3],.117,Ge),Se[2]-.119+.026*Ge,.038,Ze)}}}}function H(We,Se,Ie,Ze,Ge,Fe,_e,et){let at=B.get(We);if(!at){at=[];for(let it of x){let pt=it.x-Se,ht=it.z-Ie;if(pt*pt+ht*ht>.43)continue;let lt=pt+it.dx,vt=ht+it.dz,zt=Le(He(lt,vt),He(pt+.55*it.dx,ht+.55*it.dz),He(pt,ht));if(zt>=Ge)continue;let yt=_e/(.017+He(pt,ht));at.push({q:it,rx:pt*yt,rz:ht*yt,w:1-K(Ze,Ge,zt)})}B.set(We,at)}for(let{q:it,rx:pt,rz:ht,w:lt}of at){let vt=lt*et;it.press=pe(it.press,vt*pe(0,1-(Fe+it.k*.018)/it.h)),it.pushX+=pt*vt,it.pushZ+=ht*vt,it.recorded=!1,g.add(it)}}let J=ai(x,f,c),S=ci(x,f,c),P=ui(t,i,d,e,a,o),T=Qa(t,a,h,o);i.add(T.group);let F=ri(t,e,h,i,o?null:x,J);function U(We,Se,Ie,Ze,Ge=!1){let Fe=Ge&&!o?Aa():Oo(Ie);Se.add(Fe);let _e=Cn(h,Ze,Ge,Ge&&!o),et=Ie.hairs?new st.LineSegments(Fe,_e):new st.Mesh(Fe,_e);return Ie.hairs&&(et.renderOrder=4),et.frustumCulled=!1,We.add(et),et}let G=U(d,l,{coarse:!0},{FAR:1},!0),ae=U(i,u,{coarse:!0},{FAR:1}),ce=U(i,z,{coarse:!0,middle:!0},{FAR:1,MID:1}),D=U(i,w,{hairs:!0,inPlay:!0,middle:!0,light:e.phone},{FAR:1,MID:1,HAIR:1}),se=U(i,k,{inPlay:!o,light:e.phone},{}),Y=U(i,v,{coarse:!0,veil:!0},{VEIL:1});Y.renderOrder=3;let re=U(i,v,{hairs:!0,inPlay:!o,light:e.phone},{HAIR:1}),fe;function le(){let We=Oo({inPlay:!0,hairs:!0,down:!0});O.add(We),fe=new st.LineSegments(We,re.material),fe.renderOrder=re.renderOrder,fe.frustumCulled=!1,i.add(fe)}let Q=U(i,m,{tips:!0},{TIP:1}),E=U(i,m,{tips:!0,hairs:!0},{TIP:1,HAIR:1});U(d,m,{tips:!0},{TIP:1},!0);let{attributes:R,parameters:oe}=T.surface.geometry,{widthSegments:_,heightSegments:ee,width:me,height:qe}=oe,ge=new Uint8Array(R.position.count);for(let We=0;We<ge.length;We++)ge[We]=Qt(127+R.position.getY(We)*1e5);let Ce=new st.DataTexture(ge,_+1,ee+1,st.RedFormat);Ce.needsUpdate=!0,h.uNapRise=Yt(Ce),h.uBed=Yt(new st.Vector2(me,qe));let Oe=new st.InstancedBufferGeometry().copy(new st.PlaneGeometry(5,5,5,5));m.add(Oe);let be=new st.Mesh(Oe,new st.ShaderMaterial({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 root,seed,tip,repose;
      uniform float uZoom,uClock,uStudio;
      uniform vec2 uBed;
      uniform vec4 uDent;
      uniform highp sampler2D uNapRise;
      varying vec2 vLocal,vLean;
      varying float vLift;
      void main(){
        vec2 q=root.xy;
        float dist=length(q-cameraPosition.xz)*uZoom;
        float born=smoothstep(seed.w,seed.w+.08,uClock);
        float t=born*(1.-smoothstep(repose.w,repose.w+.08,uClock))*(1.-smoothstep(2.644,3.61,dist));
        vLift=t*(uStudio>.5?1.052:1.017)*(.736+.256*seed.z);
        vLean=tip.xy*(uStudio>.5?1.818:.74)+vec2(.418,-.091);
        vec2 mesh=vec2(textureSize(uNapRise,0))-1.;
        vec2 index=floor((.5+q/uBed)*mesh)+.5+vec2(position.x,-position.y);
        index=clamp(index,vec2(.0),mesh);
        float height=(texelFetch(uNapRise,ivec2(index),0).r*255.-127.)*.00001;
        vec2 where=(index/mesh-.5)*uBed;
        vLocal=(where-q)/root.w;
        if(uDent.w>.0){
          vec2 delta=where-uDent.xy;
          float amount=exp(-dot(delta,delta)*66.)*uDent.z;
          height+=amount;
          where+=delta*amount*3.12;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(where.x,height+.000065,where.y,1.);
        gl_Position.z-=1.61e-7*gl_Position.w;
      }`,fragmentShader:`
      varying vec2 vLocal,vLean;
      varying float vLift;
      void main(){
        vec2 p=vLocal;
        vec2 q=p-vLean;
        float dark=.59*exp(-dot(p,p)*.747)+.391*exp(-dot(q,q)*.289);
        gl_FragColor=vec4(.059,.059,.022,min(.819,dark*vLift*.95));
      }`}));if(be.frustumCulled=!1,be.renderOrder=2,i.add(be),!o){let We=new st.InstancedBufferGeometry().copy(new st.PlaneGeometry(1,1));l.add(We);let Se=new st.Mesh(We,new st.ShaderMaterial({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
        attribute vec4 root,seed,tip;
        uniform float uZoom,uClock;
        varying vec2 vRest;
        varying float vAmount;
        void main(){
          vec2 q=root.xy;
          float fade=smoothstep(0.,.08,seed.w-uClock+.08);
          float dist=length(q-cameraPosition.xz)*uZoom;
          vRest=vec2(position.x,-position.y)*6.;
          vAmount=fade*(1.-smoothstep(2.68,3.94,dist));
          vec2 p=q+root.w*(vRest+tip.xy*.471);
          gl_Position=projectionMatrix*viewMatrix*vec4(p.x,.00127,p.y,1.);
        }
      `,fragmentShader:`
        varying vec2 vRest;
        varying float vAmount;
        void main(){
          float d=dot(vRest,vRest);
          float dark=exp(-d*0.5970)*(.724+0.3810*exp(-d*1.651));
          gl_FragColor=vec4(.064,.068,.034,dark*vAmount*0.7390);
        }
      `}));Se.frustumCulled=!1,Se.renderOrder=2,i.add(Se)}let j=new st.Frustum,N=new st.Matrix4,q=new Float64Array(18),M=new Set,he=0,ue=!0,Z=!0,I=1,ne=new Array(a.cols*a.rows),A=[];for(let We of x)(ne[We.id]??=[]).push(We);function te(We){if(ne[We])for(let Se of ne[We])A.push(Se)}let ve=(We,Se)=>We.slot-Se.slot;function ye(We){A.length=0,T.refresh(We,te,!!e.curtain),A.sort(ve);for(let Se of M)Ke(Se.x,Se.z)||(Se.until=We,M.delete(Se));for(let Se of We<he?x:A)if(Se.cut>We&&a.mask[Se.id*4])if(Se.cut=We,Se.recorded=!1,e.curtain&&Se.k<.053&&He(Se.x-a.deck.x,Se.z-a.deck.z)>.54&&He(Se.x-a.x,Se.z-a.z)>.4&&F.emit(Se.x,Se.h*.84,Se.z,.73*L(Se.roll),.63+1.17*Se.c,.44+.67*$(Se.roll),Se.roll,Se.c,Se.r*.84,.68+.83*(.5+.5*L(37*Se.c))),o||S.expose(Se,We),Ke(Se.x,Se.z)){if(!o){let Ie=Se.x-a.deck.x,Ze=Se.z-a.deck.z,Ge=.633/pe(.23,He(Ie,Ze));Se.shear={x:Se.dx*1.3+Ge*(Ze-.447*Ie),z:Se.dz*1.3-Ge*(Ie+.447*Ze)}}Se.until=1e6,M.add(Se)}else Se.until=-1e6;ct.step(We),ue=!1,he=We}function de(){M.clear();for(let We of x)We.cut=1e6,We.until=-1e6,We.shear=null,We.recorded=!1,We.sun=-1;for(let We of W)We.start(!0);S.reset(),J.reset(),ct.reset(),F.reset(),T.reset(),ue=!0,he=0,o&&Ve()}function ke(We,Se=a){o||((e.area>0||e.end>=0&&e.end<1.32)&&(ue=!0),S.work.size&&S.update(e.clock),ue&&ye(e.clock),J.step(e,Se.angle,We),F.step(We,Se))}function Ke(We,Se){return o?we(We)>.986||we(Se)>.986?!1:!a.isCut(We+.082,Se)||!a.isCut(We-.082,Se)||!a.isCut(We,Se+.082)||!a.isCut(We,Se-.082):!a.isCut(We+.074,Se)||!a.isCut(We-.074,Se)||!a.isCut(We,Se+.074)||!a.isCut(We,Se-.074)}function Ve(We=0){a.mask.fill(0);let Se=(Ze,Ge)=>We;for(let Ze=0,Ge=0;Ze<a.mask.length;Ze+=4,Ge++){let Fe=(Ge%a.cols+.5)*.04-Ht,_e=(Ae(Ge/a.cols)+.5)*.04-Rt;Fe>=Se(Fe,_e)||(a.mask[Ze]=255,a.mask[Ze+2]=128,a.mask[Ze+3]=Fe<-.4&&Fe>-.76?0:255)}ye(-16);let Ie=[[-.222,.274,.467,.208,1.434],[-.131,.427,.73,.373,1.186],[-.129,.211,-.478,.613,1.019],[-.12,.092,-.346,.219,1.145],[-.115,-.267,.861,.42,1.054],[-.148,-.069,-.282,.196,.802],[-.119,-.42,.865,.521,.631],[-.105,.287,.774,.431,.431]];for(let[Ze,Ge,Fe,_e,et]of Ie)F.emit(Ze,.01876,Ge,0,0,0,Fe,_e,.0171,et,!0)}let Te=new Int16Array(s),X=new Int16Array(s),ze=new Int16Array(s),Pe=0,je=0;function Xe(We){Pe=je=0;let Se=0;for(let Ie=0;Ie<x.length;Ie++){let Ze=x[Ie],Ge=Ze.sun>=0,Fe=Ze.cut,_e=I>=1||Ze.perch||Ze.omit<=I,et=_e&&We<Fe+.08,at=We<Ze.until+.08;ze[Se]=et?Ie:~Ie,(et?o||!Ze.recorded||!Ge:Ge)&&Se++,Te[Pe]=Ie,et&&Pe++,X[je]=Ie,_e&&at&&Fe<=We&&je++}return Se}function De(We){for(let Se=0;Se<We;Se++){let Ie=ze[Se];if(Ie<0){l.drop(x[~Ie]);continue}let Ze=x[Ie];o&&(Ze.row=r.subarray(Ie*20,Ie*20+20),Ze.recorded=!1),O1(Ze),o?l.put(Ze):l.keep(Ze)}}function Be(We,Se,Ie){for(let Ze=0;Ze<je;Ze++){let Ge=x[X[Ze]],{x:Fe,z:_e}=Ge,et=We-Fe,at=Se-_e;if((et*et+at*at)*Ie>=13.1044||q[0]*Fe+q[1]*_e<q[2]||q[3]*Fe+q[4]*_e<q[5]||q[6]*Fe+q[7]*_e<q[8]||q[9]*Fe+q[10]*_e<q[11]||q[12]*Fe+q[13]*_e<q[14]||q[15]*Fe+q[16]*_e<q[17])continue;m.put(Ge);let it=Fe+.037*L(Ge.roll),pt=_e+.041*$(Ge.roll);Ge.k>(o?.729:.867)&&a.isCut(it,pt)&&m.put(Ge,it,pt)}}function Ye(We,Se,Ie=!0){h.uClock.value=Se;let Ze=We.position,Ge=pe(0,we(Ze.x)-Ht,we(Ze.z)-Rt),Fe=K(1.9,3.47,Ge);if(h.uZoom.value=o?.335:e.phone?xe(.955,.605,Fe):xe(xe(.811,.92,rn(e)),.598,Fe),h.uStill.value=e.reduced?1:0,h.uHasMo.value=Ie?1:0,h.uKnife.value.set(a.width()*.5,J.air),!o&&e.end<2&&e.axles?h.uLifts.value.fromArray(e.axles):h.uLifts.value.setScalar(0),Ie){let lt=o?a:e.stance||a;h.uFeet.value.set(lt.x,lt.z),h.uBar.value.set(lt.x+L(lt.angle),lt.z+$(lt.angle),L(lt.angle),$(lt.angle))}else h.uFeet.value.set(16,16),h.uBar.value.set(16,16,1,0);for(let lt=0;lt<4;lt++){let vt=h.uSole.value[lt];Ie&&e.soles?vt.copy(e.soles[lt]):vt.set(10,10,10)}ue&&ye(Se),Se-he>.052&&(T.refresh(Se),he=Se),j.setFromProjectionMatrix(N.multiplyMatrices(We.projectionMatrix,We.matrixWorldInverse));for(let lt of W)lt.start();C();let _e=0;for(let lt of j.planes)q[_e++]=lt.normal.x,q[_e++]=lt.normal.z,q[_e++]=-.37-lt.constant-.15*lt.normal.y;let et=Ze.x,at=Ze.z,it=h.uZoom.value**2,pt=o||e.detail>=2?0:(We.projectionMatrix.elements[5]/.062)**2;b.fill(-1);let ht=0;De(Xe(Se)),Be(et,at,it);for(let lt=0;lt<Pe;lt++){let vt=Te[lt],zt=x[vt],{x:yt,z:ro}=zt,Lo=et-yt,Bt=at-ro,ao=(Lo*Lo+Bt*Bt)*it;if(q[0]*yt+q[1]*ro<q[2]||q[3]*yt+q[4]*ro<q[5]||q[6]*yt+q[7]*ro<q[8]||q[9]*yt+q[10]*ro<q[11]||q[12]*yt+q[13]*ro<q[14]||q[15]*yt+q[16]*ro<q[17])continue;let fo=0;if(ao<zt.near2){fo=1,v.put(zt);let go=Ze.y-zt.h*.746;Lo*Lo+Bt*Bt+go*go<pt*zt.r*zt.r&&O.count<816&&(fe||le(),O.put(zt))}ao>zt.mid2&&(ao<zt.limit2&&(fo|=2,w.put(zt)),ao>zt.far2&&(fo|=4)),V[vt]=fo;let ho=Le(6399,ao*24|0);y[vt]=b[ho],b[ho]=vt,ho>ht&&(ht=ho)}for(let lt=0;lt<=ht;lt++)for(let vt=b[lt];vt!==-1;vt=y[vt]){let zt=V[vt],yt=x[vt];zt&1&&k.put(yt),zt&2&&z.put(yt),zt&4&&u.put(yt)}for(let lt of W)lt.finish();fe&&(fe.visible=O.count>0),T.pressure(Se),T.wisps(We,j),ct.show(We,Se,j,h.uMuzzle.value),F.sync(j,We)}function Re(We){i.visible=d.visible=We}function rt(We=1){I=We}let ct=await P;return de(),{group:i,cast:d,s:a,tufts:x,tuft:O,near:k,middle:z,far:u,lip:m,all:l,show:Ye,step:ke,reset:de,visible:Re,swatch:Ve,refresh:ye,sunlight:S,brush:J,snippets:F,flowers:ct,floorCloth:T,uniforms:h,amount:rt}}import*as Ho from"../vendor/three.module.min.js";var Tr=Me(.129,.002,-1.703);var Lu=Me(0,1,0);var Tu=`
  varying vec3 vWorld,vN;
  varying vec4 vStitch;
  uniform bool uMiddle,uFibres;
  ${jt}
  void main(){
    vec3 V=normalize(cameraPosition-vWorld),N=normalize(vN);
    vec3 dye=vec3(.961,.939,.886);
    float occlusion=mix(.748,1.,smoothstep(.0,.031,vWorld.y))*
      (.841+.159*max(0.,N.y));
    if(uMiddle){
      dye=vec3(1.023,.746,.057);
      occlusion*=.976+.023*max(0.,N.y);
    }else{
      occlusion*=.719+.281*smoothstep(.032,.274,vStitch.x);
    }
    float fleck=nap(vWorld*1.442,N);
    float k=1.+.826*fleck;
    float alpha=1.;
    if(uFibres){
      alpha=.335;
      occlusion=.961;
    }
    vec3 c=dye*mix(vStitch.z,1.,.273)*vStitch.w*k;
    vec3 L=normalize(N+vec3(0.,.625,0.));
    vec3 col=lit(vWorld,L,L,V,c,occlusion,.646,.3+.655*contact(vWorld,N));
    gl_FragColor=vec4(grade(col),alpha);
  }`;import*as hs from"../vendor/three.module.min.js";var At={chest:1,rump:2,head:3,eyes:4,closed:5,chin:6,nose:7,ears:[8,9],whiskers:[10,11],tail:26},mi=[0,.234,.121];var hi=[0,.149,.075],vi=[0,.136,-.098],Ys=[0,.163,-.173],Zr=.278,Mn=15,Vr=[[.055,.146,.08],[.059,.091,.065],[.057,.034,.103]],jr=[[.059,.133,-.107],[.067,.081,-.142],[.064,.034,-.123]],Nn=(t,e)=>(e?12:18)+(t>0?3:0);var yi=[[-16.9,10.5,60.1],[-39.2,10.5,53.9],[-53.6,10.5,35.7],[-70.1,10.5,19.4],[-58,10.5,-.4],[-36,10.5,6.8],[-17.4,20.7,16],[-10.2,40.2,26.3],[-14.2,56.5,10.3],[-11.8,45,-9.7],[-19.9,29.9,-25.3],[-22.5,10.5,-13],[-4.1,10.5,1.1],[10.5,10.5,19],[30.1,22.8,19.4],[51.2,29.6,12.5],[47.8,36.2,-9.4],[30.6,51.7,-7.7],[23.1,49,14],[6.6,32.9,11.9],[4,29,-10.8],[3.2,10.7,-25],[4.3,20.3,-46.1],[-1.6,42.4,-42.2],[-16.3,57.9,-33.2],[-31.6,56.6,-15.9],[-37.1,43.4,2.3],[-40.9,33.1,22.8],[-27.7,20.1,36.7],[-6.1,12.4,40],[16.9,10.5,41.8],[39.6,10.5,36.8],[58.8,10.5,24],[72,10.5,4.9],[65,12.1,-17.1],[48,17,-32.1],[25.4,16.8,-27.1],[24.9,10.5,-4.8],[47.2,10.5,1.2]];var xi=38,f2=.9/xi;var p2=Me();var N1=([t,e,o])=>Me(1.506+(.875*t-.484*o)*.001,e*.001,2.767+(.484*t+.875*o)*.001);var P1=N1(yi[xi]);import*as gi from"../vendor/three.module.min.js";var bi=[-1,1],G1=Me(0,0,-1),X1=xt(mi),F1=[[0,0,0],[.004,.033,-.04],[.018,.088,-.077],[.036,.145,-.074],[.073,.188,-.045],[.106,.171,-.027],[.115,.132,-.019]].map(t=>Me(...t)),R1=[[0,0,0],[-.032,-.035,-.037],[-.091,-.059,-.044],[-.139,-.063,-.011],[-.172,-.052,.036],[-.178,.003,.072],[-.177,.05,.085]].map(t=>Me(...t)),J1=[[0,0,0],[-.043,-.008,-.028],[-.098,.003,-.028],[-.15,.021,-.004],[-.197,.061,.031],[-.227,.11,.054],[-.225,.164,.077]].map(t=>Me(...t)),D1=[[0,0,0],[-.004,.03,-.043],[-.017,.065,-.072],[-.019,.112,-.081],[-.012,.151,-.054],[.015,.158,-.014],[.032,.14,.026]].map(t=>Me(...t)),H1=[[0,0,0],[-.003,.052,-.049],[.003,.09,-.076],[.018,.133,-.087],[.029,.179,-.065],[.055,.211,-.016],[.061,.218,.039]].map(t=>Me(...t)),U1=[[0,0,0],[.007,.049,-.017],[.012,.098,-.024],[.013,.15,-.013],[.037,.181,.036],[.067,.171,.085],[.096,.126,.122]].map(t=>Me(...t)),Y1=[[0,0,0],[.007,.052,.012],[.028,.098,.041],[.07,.132,.073],[.114,.12,.104],[.149,.067,.121],[.162,.013,.135]].map(t=>Me(...t)),B1=[[0,0,0],[.033,.021,.039],[.066,.034,.088],[.095,.031,.139],[.095,.001,.191],[.063,-.04,.226],[.013,-.084,.235]].map(t=>Me(...t)),I1=[[0,0,0],[.019,-.027,.042],[.023,-.064,.096],[.004,-.094,.137],[-.045,-.107,.157],[-.104,-.11,.162],[-.164,-.113,.146]].map(t=>Me(...t));function A1(t,e,o){let{sit:n,stretch:a,bow:i,curl:d,time:h,twitch:f,trail:c,air:x,fan:p}=o,r=F1.map(m=>m.clone());for(let m=0;m<r.length;m++){let v=r[m],w=m/(r.length-1);v.lerp(R1[m],xe(n,o.tailSit??n,w)).lerp(D1[m],a).lerp(H1[m],i),o.tip&&v.lerp(J1[m],o.tip),v.x+=(L(3.36*h-2*w)*.035+p*.069+c*.063)*w*w,v.y+=w*((.009+.018*x)*L(h*5.1-3*w)+.043*f*w),v.z-=pe(0,w-.4)*.032*x,v.y+=.012*L(h*6.17-4.205*w)*x*w,v.y-=x*.022*f*w*w;let O=o.arch||0;v.y+=O*(.021*w-.196*(w-.5)**2*pe(0,2*w-1)),v.z+=O*(.281*pe(0,w-.79)**2-.02*L(w*Ne)),v.x*=1-.306*x*w,v.z+=i*w*w*(.063*L(8.29*h-2.8*w)-.047*o.pull),d>0&&(v.lerp(U1[m],K(.041,.287,d)),v.lerp(Y1[m],K(.287,.464,d)),v.lerp(B1[m],K(.464,.721,d)),v.lerp(I1[m],K(.721,.989,d)),v.y+=K(.597,.961,d)*K(.381,.809,w)*(.1355-e.y),v.y+=f*d*K(.65,.99,w)*.019),v.add(e)}let s=new gi.CatmullRomCurve3(r);s.arcLengthDivisions=48;let l=$e(),k=G1.clone(),z=$e(),u=Me();for(let m=0;m<=Mn;m++){let v=m/Mn,w=s.getPointAt(v),O=s.getTangentAt(v);z.setFromUnitVectors(k,O),l.premultiply(z),k.copy(O),u.fromArray(Ys),u.z-=v*Zr,t[At.tail+m].copy(mt(u,w,l))}}function Or(t,e={}){let o=t.bones,n={sit:0,stretch:0,bow:0,curl:0,press:0,time:0,tilt:0,nod:0,look:0,ears:0,left:0,right:0,blink:!1,twitch:0,trail:0,fan:0,air:0,inhale:0,step:0,walk:0,pull:0,reach:0,fold:0,rake:0,trailLeg:0,...e},{sit:a,stretch:i,bow:d,curl:h,press:f,time:c,tilt:x,nod:p,look:r,blink:s,inhale:l,step:k,walk:z,pull:u,reach:m,fold:v,rake:w,trailLeg:O}=n,W=n.chase||0,b=n.arch||0,y=Me(0,.149+.006*l,.075),V=Me(0,.136,-.098),B=Me(0,.234+.006*l,.121),g=(U,G,ae)=>U.lerp(Me(...G),ae);g(y,[0,.143+.006*l,.037],a),g(V,[0,.101,-.034],a),g(B,[0,.243+.005*l,.074],a),g(y,[0,.143,.079],i),g(V,[0,.128,-.105],i),g(B,[0,.196,.148],i),g(y,[0,.093+.011*u,.092],d),g(V,[0,.174-.026*u,-.095],d),g(B,[0,.131+.026*u,.161-.013*u],d),g(y,[-.019,.094+.0058*l,.021],h),g(V,[.087,.11+.0047*l,-.022],h),g(B,[-.126,.119+.0022*l,.093],h),V.z-=.019*W,V.y+=.011*W,y.z+=.013*W,B.y+=.013*W,B.z+=.018*W,V.z+=.016*b,V.y-=.032*b,y.y+=.023*b,B.y+=.026*b,B.z-=.002*b;let C=z*(.009-.008*$(k*2));y.y+=C-.058*f,V.y+=.008*z-.042*f-.028*v+.043*O,B.y+=C+m*.013-.075*f,B.z+=.022*f,B.y+=.0152*Je(.456,.704,.82,.987,h);let H=$e(-.136*b-.418*a+.203*d+.094*f,-.741*h,0),J=$e(-.181*b-.269*a+.04*i,-1.526*h,.234*h);o[At.chest].copy(mt(xt(hi),y,H,Me(1+.043*l+.134*h+.062*i+.051*d-.087*b,1-.067*h+.021*l+.128*i+.043*d-.145*b,1))),o[At.rump].copy(mt(xt(vi),V,J,Me(1+.034*l+.19*h+.078*i-.087*b,1-.116*a-.118*h+.03*l+.106*i-.105*b,1)));let S=o[At.head],P=p+.349*d+.191*f+.026*h+.062*i,T=$e(P,r+.321*h,x+.388*h-.02*a);S.copy(mt(X1,B,T,Me(1-.041*h,1-.041*h,1-.041*h)));for(let U=At.eyes;U<At.tail&&U<12;U++)o[U].copy(S);o[s||h>.702?At.eyes:At.closed].copy(Nt),o[At.chin].multiply(Dt(Me(0,.203,.191),$e(.221*u))),o[At.nose].multiply(Dt(Me(0,.22,.19),$e(.04*L(c*11.21)+.054*u)));for(let[U,G]of bi.entries()){let ae=n.ears+(G<0?n.left:n.right);o[At.ears[U]].multiply(Dt(Me(G*.076,.277,.139),$e(.318*ae-.343*f,G*(.337*ae+.129*d),-G*(ae*.367+.216*i+.286*h))));let ce=K(-.311,-.699,P)*a;o[At.whiskers[U]].multiply(Dt(Me(.031*G,.202,.197),$e(.135*u+.239*ce,G*(.06*L(10.9*c+G)+.264*i+.223*ce),-G*(.104*u+.17*ce))));for(let D of[!0,!1]){let se=Nn(G,D),[Y,re,fe]=(D?Vr:jr).map(I=>xt(I,G)),le=Y.clone().applyMatrix4(o[D?At.chest:At.rump]);D&&(le.z+=.021*i);let Q=k+(D?0:Ne*.804)+(G>0?Ne:0),E=L(Q),R=pe(0,-$(Q)),oe=fe.clone();oe.z+=z*E*.067,oe.y+=z*R*R*.039,g(oe,D?[.036*G,.034,.108]:[.078*G,.031,-.023],a),g(oe,D?[.053*G,.069-G*.011,.21+.012*G]:[.056*G,.046-G*.011,-.218+.012*G],i),g(oe,D?[.064*G,.034,.202+.012*G]:[.085*G,.034,-.127-.014*G],d),g(oe,D?[-.087+G*.025,.034,.125-.007*G]:[.051+.02*G,.035,.016+.038*G],h),oe.z+=f*(D?.023:.051)+v*.063,D?(oe.y-=.043*w,oe.z+=.012*w):(oe.y+=.042*O-.014*i+-.011*G*O,oe.z-=.011*O+.012*i*(.5+.5*O)),D&&(oe.y+=.033*m*(1-d),oe.z+=.016*m),oe.z+=W*(D?.034+.011*G:-.047-.004*G),oe.y+=W*(D?.016-.004*G:.007+.009*G);let _=G*(n.lead||1);oe.z+=b*(D?.039*_-.023*G:.005+.037*_-.008*G),oe.y+=b*(D?.019*_+.015*G-.015:.012*_+.002*G-.041),oe.x+=b*G*(D?.0061:.0038);let ee=n.prints?.[se];ee&&oe.lerp(ee.p,ee.weight??1);let me=D?.204*K(.624,.961,h):0;oe.y-=.034*me;let qe=oe.clone().sub(le),ge=1-(ee?.weight??(ee?1:0)),Ce=.163+.034*W;if(qe.length()>Ce&&ge>0){let I=qe.length();oe.addScaledVector(qe,(Ce/I-1)*ge)}let Oe=oe.clone().sub(le),be=Oe.length();Oe.normalize();let j=Me(G*(.244+.347*h),0,D?-1:(a+h-.34)*2.354);j.addScaledVector(Oe,-j.dot(Oe)).normalize();let N=le.clone().lerp(oe,.489),q=ie(Math.sqrt(pe(1e-6,.068*.068-.25*be*be)),.009,.053);if(N.addScaledVector(j,q),!D){let I=le.clone().lerp(N,.417),ne=Y.clone().lerp(re,.52);g(I,[.066*G,.078,-.012],a),g(I,[.074*G,.121,-.108],d),g(I,[.067+.009*G,.082,.04+.044*G],h),g(N,[.078*G,.058,-.052],a),g(N,[.064-.018*G,.064,.034*G-.021],h),o[G<0?42:43].copy(mt(ne,I,$e(.11*i-.13*d-.091*a,-1.25*h,.345*h)))}o[se].copy(Zo(Y,re,le,N)),o[se+1].copy(Zo(re,fe,N,oe));let M=(D?.118-.094*G:2.315)*i+(D?.835*w:.141*O)+R*z*.42,he=ee?xe(M,ee.angle,ee.weight??1):M,ue=ee?.yaw!=null?xe(-.445*h+.099*G,ee.yaw,ee.weight??1):-.445*h+.099*G,Z=1+W*.117+b*.052;o[se+2].copy(mt(fe,oe,$e(he,ue,0),Me(Z,Z*(1-me),Z)))}}let F=xt(Ys);return F.y+=.007*b,A1(o,F.applyMatrix4(o[At.rump]),n),S}function Cr(t){return Me(0,.202,.2134).applyMatrix4(t.bones[At.head]).applyMatrix4(t.root.matrixWorld)}function Bs(t,e=1){let o=Je(-.062,.243,.678,1.21,t);return{stretch:o,air:Je(-.034,.24,.74,1.117,t),press:.698*Je(-.46,-.224,-.14,.052,t)+.663*Je(.93,1.087,1.124,1.411,t),reach:Je(-.123,.175,.536,.865,t),trailLeg:Je(-.006,.18,.276,.518,t)+.824*Je(.699,1,1.048,1.204,t),rake:.533*Je(.562,.84,.943,1.06,t),fold:.688*Je(.481,.779,.846,1.116,t),nod:-.14+.271*L(Ne*t-.981),tilt:.075*e,ears:-.27*o+.427*Je(.876,1.088,1.14,1.34,t),twitch:.679*L(5.18*t-1.1),fan:.36*e,blink:t>1.002&&t<1.145}}function Mr(t,e){let o=e.uniforms.uPads.value,n=0,a=e.uniforms.uBrush?.value;if(a)for(let[i,d]of a.entries()){let h=i?Mn-1:Mn-5;d.fromArray(Ys),d.z-=Zr*h/Mn,d.applyMatrix4(t.bones[At.tail+h]).applyMatrix4(t.root.matrixWorld)}for(let i of[!0,!1])for(let d of bi){let h=o[n++].fromArray((i?Vr:jr)[2]);h.x*=d,h.applyMatrix4(t.bones[Nn(d,i)+2]).applyMatrix4(t.root.matrixWorld)}}var E1=8+2/12,N2=Me(1.731,.002,2.63);import*as vs from"../vendor/three.module.min.js";var vf=Me(0,1,0),yf=Me(),xf=Me(0,.491,0),Q1=Me(1.614,0,2.284);var gf=Me(2.2375,0,2.238),bf=Me(-.377,.003,.026);function wi(t){let e={},o=ft(565433),n,a,i,d,h,f,c,x,p=!0,r=!0,s=!1,l=0,k=0,z=-4,u=0,m=.08,v=0,w=0,O=new Set,W,b,y,V=!1;async function B(){H.missing=!1;try{if(W=await new Promise((_,ee)=>{let me=qe=>{qe?.preventDefault(),y?.terminate(),y=null,import("./effects.js?v=160889181b7").then(ge=>ge.makeFoley()).then(_,ee)};try{y=new Worker(new URL("./effects.js?v=160889181b7",import.meta.url),{type:"module"}),y.onmessage=({data:qe})=>{_(qe),y.terminate(),y=null},y.onerror=y.onmessageerror=me}catch{me()}}),n&&!s&&h)C();else if(U&&!s)try{b=g(U),W=null}catch{}}catch{W=null,H.missing=!0}}function g(_){let ee={},me=qe=>{let ge=Array.isArray(qe)?qe:[qe],Ce=_.createBuffer(ge.length,ge[0].length,32e3);return ge.forEach((Oe,be)=>Ce.copyToChannel(Oe,be)),Ce};for(let[qe,ge]of Object.entries(W))ee[qe]=qe==="snips"?ge.map(me):me(ge);return ee}function C(){Object.assign(e,b||g(n)),b=null,h.buffer=e.motor,h.loop=!0,h.connect(f),h.start(),W=null}let H={created:!1,plays:{},speed:0,quiet:!0,errors:[],missing:!1};B();let J={felt:.029,brick:.032,pop:.092,bump:.124,purr:.077,sing:.029,jump:.029,cut:.051,pickup:.158,pull:.044,tug:.043,huff:.067,sweep:.093,tea:.274,close:.05};function S(_,ee=1){let me=n.createGain();return me.gain.value=ee,me.connect(_),me}function P(_=2){let ee=n.createBiquadFilter();return ee.channelCount=_,ee.channelCountMode="explicit",ee}function T(_,ee,me=.67,qe=2){let ge=P(qe);return ge.type="lowpass",ge.Q.value=me,ge.frequency.value=ee,ge.connect(_),ge}let F=window.AudioContext||window.webkitAudioContext,U,G=0;if(t.sound&&F)try{U=new F({latencyHint:"interactive"}),U.state==="running"&&U.suspend().catch(()=>{})}catch{}function ae(){if(!F)return;n=U||new F({latencyHint:"interactive"}),U=null,H.created=!0,a=n.createGain(),a.gain.value=0,a.connect(n.destination);let _=T(a,7904),ee=P();ee.type="highpass",ee.frequency.value=39,ee.Q.value=.61,ee.connect(_),i=S(ee,1.089);let me=n.createDelay(.21);me.delayTime.value=.068,me.connect(T(S(i,.244),3187));let qe=n.createDelay(.21);qe.delayTime.value=.108,qe.connect(T(S(i,.122),1633)),x=S(me,.721),x.connect(qe),d=S(i),d.connect(x),c=T(i,287,.81,1),f=S(c,0),h=n.createBufferSource(),(b||W)&&C()}async function ce(){let _=n||U;if(!_||H.missing||s||!t.sound||t.stopped||t.arrival<0)return;let ee=++G;try{if(_.state!=="running"&&await _.resume(),ee!==G||_.state!=="running"||s)return;if(t.arrival<0||t.stopped||!t.sound){_===U&&await _.suspend();return}D(!0)}catch{}}function D(_=!1){if(++G,!(!t.sound||t.stopped||s)){if(!_&&H.missing&&!V&&(V=!0,B()),!n)try{ae()}catch{H.errors.push("init"),s=!0;return}p=!1,se(!1)}}function se(_){r=!!(_||p||!t.sound||t.stopped),H.quiet=r,!(!n||s)&&(clearTimeout(l),r?(a.gain.cancelScheduledValues(n.currentTime),a.gain.setTargetAtTime(0,n.currentTime,.006),l=setTimeout(()=>{r&&n.state==="running"&&n.suspend().catch(()=>{})},42)):(n.state!=="running"&&n.resume().catch(()=>{}),a.gain.setTargetAtTime(.947,n.currentTime,.017)))}function Y(_,ee){let qe=t.lens.camera.matrixWorld.elements,ge=_-qe[12],Ce=ee-qe[14],Oe=He(ge,Ce);return[ie((ge*qe[0]+Ce*qe[2])/pe(.42,Oe)*.987,-.823,.823),1-.726*K(1.281,7.664,Oe)]}function re(_,ee,me,qe=1,ge=0,Ce=0){if(r||!n||s||!e.motor)return;let Oe=_==="cut"?e.snips[w++*5%e.snips.length]:e[_];if(!Oe)return;let[be,j]=ee==null?[0,1]:Y(ee,me),N=qe*j*J[_];if(N<1e-4)return;let q=n.createBufferSource();q.buffer=Oe,q.playbackRate.value=ge||o(.923,1.086);let M=S(d,N);if(n.createStereoPanner){let he=n.createStereoPanner();he.pan.value=ie(be+(_==="cut"?o(-.286,.276):0),-.96,.96),q.connect(he),he.connect(M)}else q.connect(M);q.start(n.currentTime+Ce),O.add(q),q.onended=()=>{O.delete(q),q.disconnect(),M.disconnect()},H.plays[_]=(H.plays[_]||0)+1}function fe(){if(!(!n||s)){for(let _ of O)try{_.stop()}catch{}O.clear(),f.gain.cancelScheduledValues(n.currentTime),f.gain.setTargetAtTime(0,n.currentTime,.015),d.gain.setTargetAtTime(0,n.currentTime,.003),d.gain.setTargetAtTime(1,n.currentTime+.029,.006)}}function le(){fe(),k=v=w=0,z=-4,m=.08,u=0,H.speed=0,H.plays={}}function Q(_){if(r||!n||s||!e.motor)return;let{s:ee,area:me,end:qe}=t,ge=qe<0&&ee.phase==="mowing",Ce=ie(we(ee.v)/1.4),Oe=me>0?ie(me/pe(.001,ee.width()*_)):0,be=n.currentTime,j=ge?60+35*Ce-1.781*Oe+.869*L(be*7.1)+.536*L(be*11.939):44;if(H.speed=j,t.clock-v>.023||v===0){h.playbackRate.setTargetAtTime(j/64,be,ge?.091:.17),c.frequency.setTargetAtTime(331+Ce*168-62*Oe,be,.077);let N=ge?(.056+.011*Oe+.013*Ce)*(t.first?1.064:1):0;f.gain.setTargetAtTime(N,be,ge?.037:.133),v=t.clock}if(ge&&me>0&&(u+=me,t.clock-z>m||u>.216)){let q=ie(u/.105);re("cut",ee.deck.x,ee.deck.z,(.363+.415*Oe+.38*q)*o(.582,1.103),o(1.028,1.298)-.217*q),m=(o()<.692?o(.058,.086):o(.106,.168))*(.924+.215*q)/(Ce*.473+.502),z=t.clock,u=0}ee.picked>k&&(k=ee.picked,re("pickup",null,null,1,2**((k-1)/6)))}function E(){re("sweep")}function R(){fe()}function oe(){++G,y?.terminate(),U&&U.close().catch(()=>{}),n&&!s&&(s=!0,clearTimeout(l),n.close().catch(()=>{}))}return typeof window<"u"&&window.addEventListener("pagehide",_=>{_.persisted||oe()}),t.note=re,{wake:D,hush:se,note:re,step:Q,reset:le,finish:E,jump:R,report:H,close:oe,autoplayIntro:ce,get audible(){return!r&&!s&&!!e.motor&&n?.state==="running"},get context(){return n},get output(){return a},samples:e}}import*as As from"../vendor/three.module.min.js";import*as Co from"../vendor/three.module.min.js";var qi=[[-.29,.051],[-.169,.022],[-.044,.058],[.056,.062],[.111,.034],[.146,.026],[.169,.006],[.214,0]],_1=[[.031,-.115,.041],[.105,-.121,.096],[.17,-.126,.101],[.255,-.104,.069],[.33,-.149,.01],[.362,-.167,-.038],[.394,-.178,-.106],[.412,-.187,-.166]],zi=[.14,.05,.012,.007,.005,0,0,.031,.091,.254,.764,1.02,.431,-.536,-.427,.174,.59,.131,.023,.009,.006];function ki(t,e,o){let n=qi.length,a=new Co.BufferGeometry,i=[],d=new Co.BufferAttribute(new Float32Array(n*18),3).setUsage(Co.DynamicDrawUsage);a.setAttribute("position",d);let h=new Co.Mesh(a,new Co.MeshBasicMaterial);h.frustumCulled=!1,h.visible=!1,t.casters.add(h);for(let x=0;x<3;x++)for(let p=0;p<n-1;p++){let r=(x*n+p)*2,s=[r,r+1,r+2,r+2,r+1,r+3];i.push(...s,...s.reverse())}a.setIndex(i);for(let[x,[p,r]]of qi.entries())d.setXYZ(2*x,p,.022,r),d.setXYZ(2*x+1,p,.022,-r);let f=-100;function c(){let x=o.cross;if(h.visible=x>=-1.93&&x<1.776&&!e.reduced&&e.end<0,!h.visible)return;let p=Ae((x+1.029)*12),r=s=>zi[Le(zi.length-1,pe(s,0))];if(f!==p){let s=2*n;for(let l of[-1,1]){let k=r(p)+.14*l;for(let[z,u,m]of _1){let v=.62*(r(p-1)-r(p))*pe(0,z-.19),w=L(k)*z+v,O=$(k)*z*l;d.setXYZ(s++,u,w,O),d.setXYZ(s++,m,w+.011,O)}}f=p,d.needsUpdate=!0}h.position.set(-8.113+4.018*x,5.383-.042*x+.023*L(6.9*x),10.673-.469*x)}return{flap:h,show:c}}import{Vector3 as Pn}from"../vendor/three.module.min.js";import{Vector3 as $1}from"../vendor/three.module.min.js";var so={x:.973,y:.024,z:8.4,angle:Ne+.12},el=t=>({x:t.x,z:t.z}),vn=(t,e,o)=>({x:t.x+o*L(e),z:t.z+o*$(e)}),hn=(t,e,o)=>({x:xe(t.x,e.x,o),z:xe(t.z,e.z,o)}),Nr=(t,e)=>ut(e.x-t.x,e.z-t.z),tl=(t,e)=>He(t.x-e.x,t.z-e.z);function ol(t){let e=so.angle,o=.222,n=vn(so,e,-.121),a=vn(n,e-Ne*.5,-o),i=W=>vn(a,W-Ne*.5,o),d=el(t),h=i(0),f=Nr(d,h)+ie(Qe(t.yaw-Nr(d,h)),-.343,.343),c=vn(d,f,1.16),x=vn(h,Ne,.851),p=[d];for(let W=1;W<=103;W++){let b=W/103,y=hn(d,c,b),V=hn(c,x,b),B=hn(x,h,b);p.push(hn(hn(y,V,b),hn(V,B,b),b))}let r=p.length-1;for(let W=1;W<=63;W++)p.push(i(e*W/63));let s=p.length-1;for(let W=1;W<=16;W++)p.push(hn(n,so,W/16));let l=0,k=f,z=p.length-1;for(let W=0;W<p.length;W++){let b=p[W],y=p[pe(W-1,0)],V=Nr(y,p[Le(W+1,z)]);b.a=k+=Qe(V-k),l+=tl(y,b),b.d=l}let u=p[r].d,m=0,v=0;for(let W=0;W<p.length;W++){let b=p[W],y=p[pe(W-1,0)],V=K(u-.552,u+.037,b.d),B=xe(1.295,.601,V)*(.327+.673*K(0,.263,l-b.d));m+=(b.d-y.d)/B,v+=(b.d-y.d)/xe(.381,.237,V),b.t=m,b.step=v,b.curve=V}let w=(Math.round(v-.274)+.274)/v;for(let W of p)W.step*=w;v*=w;function O(W,b){let y=0,V=z;for(;V-y>1;){let J=V+y>>1;p[J][b]>W?V=J:y=J}let B=p[y],g=p[V],C=ie((W-B[b])/(g[b]-B[b])),H=J=>xe(B[J],g[J],C);return{x:H("x"),z:H("z"),step:H("step"),a:H("a"),curve:H("curve")}}return{at:O,time:m,steps:v,turn:p[r].t,out:p[s].t}}function Si(t,e,o){let n=Nn(e,o),a=(o?e>0:e<0)?.5:0,i={p:new $1,angle:0,yaw:0,weight:0},d=[];for(let f=-1;f<=Math.ceil(t.steps)+2;f++){let c=f+a,x=t.at(c,"step"),p=c>=t.steps,r=e*(p?o?.036:.078:o?.053:.062),s=p?o?.108:-.023:o?.089:-.098,l=p?so.angle:x.a,k=vn(vn(p?so:x,l,s),l+Ne*.5,r);d[f+1]={...k,a:l+.099*e,last:p}}function h(f,c,x){let p=Ae(x-a),r=d[Le(p+1,d.length-2)],s=d[Le(p+2,d.length-1)],l=r.last?0:ie((x-p-a-.207)/.586),k=(1.29-.866*l)*l*l+.576*l,z=xe(r.x,s.x,k)-f.x,u=xe(r.z,s.z,k)-f.z,m=L(l*Ne),v=.037*m,w=f.yaw;i.p.set(z*$(w)-u*L(w),so.y-f.y+.034+v,z*L(w)+u*$(w)),i.yaw=Qe(xe(r.a,s.a,k)-w),i.angle=m*(.425-.549*l),i.weight=K(0,.244,c),i.down=l===0||l===1}return{pin:i,id:n,touch:h}}function Pr(t){let e=ol(t),o=[-1,1].flatMap(f=>[Si(e,f,!0),Si(e,f,!1)]),n=Object.fromEntries(o.map(f=>[f.id,f.pin])),a=0,i=t.y;function d(f){let c=a+=f,x=e.at(c,"t");t.x=x.x,t.z=x.z,t.yaw=x.a,t.y=xe(i,so.y,K(0,.213,c));let p=pe(0,c-e.time),r=x.step+p*2.71;for(let s of o)s.touch(t,c,r);t.pace=Ee*r,p>.588&&(t.mode="bench",t.t=0)}function h(){let f=Ae(a*12)/12,c=e.at(f,"t"),x=K(e.time-.149,e.time+.366,f),p=L(Ne*K(e.turn-.41,e.out+.08,f)),r=1-K(.017,.267,f),s=L(Ne*K(-.036,.272,f));return{look:.51*p,tilt:-.19*p,trail:-.91*p,nod:-.073+.081*$(2*Ee*c.step)-.161*p+.181*L(Ne*x)+.184*s,ears:-.482*s-.236*x,press:.647*s,fold:.19*r,trailLeg:.61*r,tailSit:K(e.time+.014,e.time+.526,f),fan:L(f*4.26)*.46-.94*p,walk:(1-.53*c.curve)*(1-x)*(1-r),sit:x,step:c.step*Ee,prints:n}}return{advance:d,pose:h,path:e,get time(){return a}}}var Xt=(t,e,o=0)=>({x:t,z:e,y:o}),Gt=(t,e,o,n=0)=>Xt(t.x+o*L(e),t.z+o*$(e),n),ot=(t,e)=>He(t.x-e.x,t.z-e.z),qt=(t,e)=>ut(e.x-t.x,e.z-t.z),Uo=(t,e,o)=>t+ie(Qe(e-t),-o,o),ys=(t,e,o,n)=>(t.x=xe(e.x,o.x,n),t.z=xe(e.z,o.z,n),t.y=xe(e.y,o.y,n),t),oo=(t,e,o)=>{let n=o.x-e.x,a=o.z-e.z,i=ie(((t.x-e.x)*n+(t.z-e.z)*a)/pe(1e-5,n*n+a*a));return He(t.x-e.x-n*i,t.z-e.z-a*i)},Is=(t,e,o=1.4)=>ot(t.deck,e)>o&&ot(t,e)>.88,xo=(t,e,o=0)=>!t.isCut(e.x,e.z)&&(!o||!t.isCut(e.x-o,e.z)&&!t.isCut(e.x+o,e.z)&&!t.isCut(e.x,e.z-o)&&!t.isCut(e.x,e.z+o)),Gn=(t,e,o)=>t+Qe(e-t)*o,Xn=t=>Xt(t.x,t.z,t.y),yn=t=>Ae(t*12+1e-5)/12,Fn=(t,e)=>Math.max(0,$(qt(t,e)-t.angle)),Yo=Xt(so.x,so.z,so.y),Gr=Xt(-5.058,-1.315,1.459),nl=Xt(-5.058,2.79,1.459);function Ki(t){let{s:e}=t,o={},n={},a=[],i=[{},{},{}],d=xa(t,o,i[0]),h=()=>t.lens.camera.aspect<.84,f=()=>ws(t.lens.camera.aspect);function c(){let{index:j,x:N,z:q,y:M,yaw:he}=f();Object.assign(o,{perch:j,trail:null,x:N,z:q,y:M-.054,yaw:he})}let x,p,r=0,s=0,l=null,k=0;function z(j,N,q,M=1){t.note?.(j,N,q,M)}function u(){x=ft(77843),c(),Object.assign(o,{earliest:t.clock+8.017,late:t.clock+11.72,seek:0,mode:"hide",t:0,stroll:null,bound:null,hop:null,id:0,face:0,pose:{},wait:x(8,11.8),run:0,pace:0,target:null,ear:1,murmur:0}),Object.assign(n,Xt(e.deck.x,e.deck.z,.474),{mode:"button",t:0,yaw:1.525,wait:x(5.6,8.8),pose:{},wing:0,count:0,flight:null,search:0,cross:-100,passes:0,peck:0,press:null});for(let[j,N]of i.entries())Object.assign(N,Xt(j===0?1.78:j===1?-3.93:3.97,j===0?.75:j===1?-.593:1.61,.702),{phase:j*1.9,yaw:0,pitch:0,bank:0,t:0,top:0,bottom:0,visible:!0});d.reset(),a.length=0,p=-1,r=0,l=null,k=0,s=1.62,t.bump=0,Oe(0)}function m(j,N,q=1.438){if(oo(e.deck,j,N)<q||oo(e,j,N)<.871)return!1;let M=(j.x+Ht)/.04,he=(j.z+Rt)/.04,ue=(N.x+Ht)/.04,Z=(N.z+Rt)/.04,I=Ae(M),ne=Ae(he),A=Ae(ue),te=Ae(Z),ve=ue>M?1:-1,ye=Z>he?1:-1,de=we(Z-he),ke=we(ue-M),Ke=(ve>0?I+1-M:M-I)*de,Ve=(ye>0?ne+1-he:he-ne)*ke;for(;;){if(I<0||I>=e.cols||ne<0||ne>=e.rows||e.mask[(I+ne*e.cols)*4])return!1;if(I===A&&ne===te)return!0;I!==A&&(Ke<Ve||ne===te)?(Ke+=de,I+=ve):(Ve+=ke,ne+=ye)}}let v=new Pn,w=new Pn,O=new Pn,W=new Pn,b=0;function y(j,N){let{camera:q,project:M}=t.lens;if(!M)return 0;let{from:he,to:ue,ang:Z,high:I}=j,ne=xe(he.x,ue.x,.47)-N.x,A=xe(he.z,ue.z,.47)-N.z,te=I+.338,ve=L(Z),ye=$(Z),de=q.position.x-ne,ke=q.position.z-A,Ke=(de*ve+ke*ye)/pe(.01,He(de,ke)),Ve=K(-.351,.156,Ke)*(1-K(.657,.984,Ke));if(M(v.set(ne+ve*.176,te,A+ye*.176)),M(w.set(ne+ve*.458,te+.214,A+ye*.458)),v.z>1||we(v.x)>1.062||we(v.y)>.89)return-.843;let Te=He((v.x-W.x)*q.aspect,(v.y-W.y)*.797),X=t.first?0:1-K(-.033,.141,Te-b),ze=1-K(.703,.976,pe(we(v.x),we(w.x)));for(let Pe of e.daisies){if(Pe.picked)continue;M(O.set(Pe.x-N.x,.471,Pe.z-N.z));let je=He((O.x-v.x)*q.aspect,O.y-v.y);ze-=.614*(1-K(.073,.275,je))}return(.476+3.371*Ve)*ze-3.213*X+.387*Ke}function V(){if(t.lens.project){let te=So(t),{camera:ve,project:ye}=t.lens;ye(W.set(te.x,1.093,te.z)),b=.36/(Math.tan(.5*ve.fov*Ne/180)*pe(.21,ot(te,ve.position)))}let j=pe(-.532,Le(1.4,e.v)),N=[0,.438,1.173,2.053,2.831].map(te=>{let ve=Gt(e.deck,e.angle+ie(e.turn,-.79,.79)*Le(.41,.5*te),te*j);return ve.x=ie(ve.x,-3.12,3.12),ve.z=ie(ve.z,-3.27,3.27),ve}),q=[.684,1.496,2.386].map(te=>{let ve=Gt(e.deck,e.angle,te*j);return Xt(ie(ve.x,-3.12,3.12)-e.deck.x,ie(ve.z,-3.27,3.27)-e.deck.z)});function M(te,ve,ye){let de=N[ye],ke=N[ye+1],Ke=N[ye+2];return Le(oo(ke,te,ve),oo(Ke,te,ve),oo(te,de,ke),oo(ve,ke,Ke))}let he=-1/0,ue=null,Z=Xn(o),I=x()<.588?2:3,ne=t.lens.camera.position,A=ne?qt(Z,ne):e.angle+Ne;for(let te=0;te<124;te++){let ve=te===0?qt(o,i[0]):x(0,Ee),ye=Z,de=[];for(let Te=0;Te<I;Te++){let X=null;for(let ze=0;ze<4;ze++){let Pe=ie((Te?x(-2.362,2.362):x(-.457,.457))+.472*ze*(ze%2===0?-1:1),-2.403,2.403),je=te%2?1:-1,Xe=ne?qt(ye,ne)-je*x(1.032,1.483):ve,De=A+Ne+je*x(-.341,.473),Be=ze||te<79?ve+Pe:Te===0?De:ve+ie(Qe(Xe-ve),-2.316,2.316),Ye=Gt(ye,Be,te>=79&&!Te?x(.879,1.086):x(.621,1.088),.161);if(!(we(Ye.x)>3.176||we(Ye.z)>3.311||!xo(e,Ye,.075)||!m(ye,Ye,1.558))&&!a.some(Re=>!Re.flat&&ot(Re,Ye)<.485)){X={from:ye,to:Ye,ang:Be,span:x(.461,.554),high:x(.267,.386),side:Te%2?-1:1},de.push(X),ye=Ye,ve=Be;break}}if(!X)break}if(de.length<2)continue;let ke=1-we($(de[0].ang-e.angle)),Ke=0;for(let Te=0;Te<de.length;Te++){let X=M(de[Te].from,de[Te].to,Te);Ke-=(1-K(1.15,1.631,X))*(Te===0?13.341:Te===1?8.203:4.294)}let Ve=Fn(e,ye)*1.01+Fn(e,de[0].to)*.91+.677*B(ye)+.471*ke+.312*de.length+.32*$(de[0].ang-qt(o,i[0]))+.11*x()+Ke+y(de[0],q[0])+.919*y(de[1],q[1])+(de[2]?.647*y(de[2],q[2]):0);Ve>he&&(he=Ve,ue=de)}return ue?(o.mode="hunt",o.hop=ue,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0):!1}function B(j){let N=Math.sin(e.angle-qt(e,j));return K(.78,.384,we(N+.19))*(1-K(4.14,5.88,ot(e,j)))}function g(j){let N=-999,q=null,M=Gt(e.deck,e.angle,Le(pe(e.v*2.226,0),3.29));for(let he=0;he<108;he++){let ue=he===0?qt(o,Yo):he===1?qt(e.deck,o):x(-Ne,Ne),Z=Gt(o,ue,he===0&&j?Le(2,ot(o,Yo)):x(.813,3.967)),I=Xt(ie(Z.x,-3.216,3.216),ie(Z.z,-3.32,j?so.z:3.328));if(ot(o,I)<.38)continue;let ne=oo(e.deck,o,I)<Le(.944,ot(o,e.deck)-.014)||oo(e,o,I)<Le(.725,ot(o,e)-.014),A=xo(e,I),te=Le(2.63,ot(e.deck,I)),ve=j?(ot(o,Yo)-ot(I,Yo))*1.708+1.23*$(qt(o,I)-qt(o,Yo)):(A?6.4:0)+(xo(e,I,.159)?1.4:0)+1.04*B(I)+.88*Fn(e,I)-.523*ot(o,I),ye=oo(I,e.deck,M),de=K(2.522,3.264,pe(we(I.x),we(I.z))),ke=j?0:3.51*K(.875,1.746,ye)-1.91*de+1.03*(1-K(1.978,2.812,te))+.55*Fn(e,I),Ke=ve+te*.92+(te>1.675?2.89:0)-22*ne-.12*x()+ke;Ke>N&&(N=Ke,q=I)}o.trail=null,o.t=0,o.mode=j?"retire":"bolt",o.hop=null,o.target=q||Gt(o,qt(e.deck,o),1),j&&oo(e.deck,o,Yo)>1.25&&oo(e,o,Yo)>.82&&(o.target=Yo)}function C(j,N,q,M){let he=N.x-j.x,ue=N.z-j.z,{x:Z,z:I}=e.deck,ne=Le(Z,2.55),A=pe(Z,-2.55),te=Le(I,2.7),ve=pe(I,-2.7),ye=[0,1];function de(ke,Ke,Ve,Te){if(!(Ve===Te||we(Ke)<1e-8))for(let X of[Ve,Te]){let ze=(X-ke)/Ke;ze>0&&ze<1&&ye.push(ze)}}de(j.x,he,ne,A),de(j.z,ue,te,ve),ye.length>2&&ye.sort((ke,Ke)=>ke-Ke);for(let ke=1;ke<ye.length;ke++){let Ke=ye[ke-1],Ve=ye[ke],Te=.5*(Ke+Ve),X=j.x+he*Te,ze=j.z+ue*Te,Pe=X-ie(X,ne,A),je=ze-ie(ze,te,ve),Xe=Pe===0&&ne!==A?0:he,De=je===0&&te!==ve?0:ue,Be=q+Te*M,Ye=Xe*Xe+De*De-M*M,Re=Pe*Xe+je*De-Be*M,rt=Pe*Pe+je*je-Be*Be,ct=Ve-Te,We=Ye>0?ie(-Re/Ye,-ct,ct):Re<0?ct:-ct;if(rt+We*(2*Re+Ye*We)<0)return!1}return!0}function H(j,N){let q=pe(0,-N),M=1.482+1.4*q,he=j.span*1.4,ue=ot(o,e.deck),Z=te=>we(te.x)<3.192&&we(te.z)<3.319&&xo(e,te,.038)&&C(o,te,M,he)&&m(o,te,1.457)&&!a.some(ve=>!ve.flat&&ot(ve,te)<.485);if(ue<M)return!1;if(Z(j.to))return!0;let I=j.ang,ne,A=-1/0;for(let te=0;te<27;te++){let ve=I+(te%2?1:-1)*Math.ceil(te*.5)*.238,ye=te%3===2?.714:Le(1.137,j.span*2.185),de=Gt(o,ve,ye,.161);if(!Z(de))continue;let ke=Gt({x:0,z:0},e.angle,ie(e.v,-.43,1.4)*(j.span*.47+q)),Ke=y({from:o,to:de,ang:ve,high:j.high},ke),Ve=$(ve-I)+.419*$(ve-o.yaw)+.123*Le(3,ot(de,e.deck))+.337*Ke;Ve>A&&(A=Ve,ne=de)}if(!ne)return!1;j.to=ne,j.ang=qt(o,ne);for(let te=o.id+1;te<o.hop.length;te++){let ve=o.hop[te],ye=ve.from=o.hop[te-1].to,de=ot(ye,ve.to);(de<.52||de>1.143)&&(ve.to=Gt(ye,ve.ang,.864,.161)),ve.ang=qt(ye,ve.to)}return!0}function J(j){let N=o.hop[o.id];if(o.t<j&&(o.t<0&&o.t>=-.167&&!N.sighted&&(e.phase!=="ready"||!N.lead)&&(N.sighted=!0,H(N,o.t)),o.t>=0&&o.t-j<0&&!H(N,o.t))){g(!1);return}let{from:q,to:M,ang:he,span:ue,high:Z}=N,I=o.t/ue;if(!m(o,M,I>0?1.429:1.446)||!xo(e,o)){g(!1);return}let ne=ie(I);ys(o,q,M,ne),o.y+=Z*4*ne*(1-ne);let A=o.hop[o.id+1],te=A?Gn(he,A.ang,K(.929,1.521,I)):he;o.yaw=Uo(o.yaw,te,7.916*j),I>1.418?(o.id++,o.id===o.hop.length?(o.mode="hide",o.hop=null,o.t=0,o.ear=x()<.5?-1:1):o.t=-.123):o.t>=0&&o.t-j<0&&(k++,z("jump",o.x,o.z))}function S(j){if(!o.bound){let ne=xe(o.x,so.x,.383),A=Xt(ie(ne,-2.533,2.488),5.211,so.y);o.bound={from:Xn(o),foot:A,u:0,T:.733+Le(.078,we(A.x-o.x)*.038)},z("jump",o.x,o.z,.632)}let N=o.bound,{from:q,foot:M,T:he}=N,ue=j/he,Z=Le(1,ue/pe(.001,1-N.u));N.u=Le(1,N.u+ue);let I=qt(o,M);o.yaw=Uo(o.yaw,I,j*8.73),o.x=xe(o.x,M.x,Z),o.z=xe(o.z,M.z,Z),o.y=xe(q.y,M.y,N.u)+2.62*N.u*(1-N.u),N.u>=1&&(o.bound=null,o.pace=0,o.stroll=Pr(o),o.stroll.advance(0))}function P(j){let N=o.mode==="retire";if(N&&o.z>5.197){o.stroll??=Pr(o),o.stroll.advance(j),o.mode==="bench"&&(o.stroll=null);return}if(N&&(o.bound||o.z>=3.142)){S(j);return}let{target:q}=o,M=ot(o,q);if(M<.052){if(N){if(q!==Yo){g(!0);return}o.mode="bench",o.t=0,o.y=so.y;return}if(!Is(e,o,1.576)||!xo(e,o)){g(!1);return}o.mode="hide",o.t=0,o.wait=pe(.547,o.wait);return}let he=ot(e.deck,o)<1.475||ot(e,o)<.883;if(o.t>.195&&he&&(!Is(e,q,1.462)||oo(e.deck,o,q)<.832||oo(e,o,q)<.764)){g(N);return}let ue=qt(o,q),Z=1-K(.716,1.412,Le(ot(e.deck,o),ot(e,o)+.203));Z>0&&(ue=Gn(ue,qt(ot(e,o)+.203<ot(e.deck,o)?e:e.deck,o),.96*Z));let I=N?xe(1.295,2.331,K(2.612,3.152,o.z)):1.976,ne=Le(M,j*xe(I,3.112,Z)*xe(.429,1,K(0,.311,M)+Z*.6));o.yaw=Uo(o.yaw,ue,j*18.52),o.x+=L(ue)*ne,o.z+=$(ue)*ne,o.pace+=ne*Ee/.512;let A=xo(e,o)?.132:N?.026:.019;o.y=bo(o.y,A,14,j),o.t>2.87&&!N&&g(!1)}function T(j){if(k||o.target||o.wait>2.41||e.phase!=="ready"||t.first||t.reduced)return!1;let N=o.wait,q=Ar[o.perch],[M,he]=q[0],ue=ut(M,he);if(!o.trail){if(N<2.298)return!1;o.trail={x:o.x,z:o.z,pace:0,u:0,a:ue,from:o.yaw}}let Z=o.trail,I=K(1.948,.22,N);if(Z.pace=Je(.14,.536,1.841,2.39,2.41-N),o.pace+=He(M,he)*(I-Z.u)*Ee/.512,Z.u=I,o.x=Z.x+M*I,o.z=Z.z+he*I,Z.a=Gn(ue,q[1][0],K(.53,.018,N)),N>1.902?o.yaw=xe(Z.from,Z.a,K(2.421,1.941,N)):o.yaw=Uo(o.yaw,Z.a,6.625*j),o.y=.078-.057*Z.pace+.008*L(2*o.pace)*Z.pace,N>0)return!0;o.trail=null;let ne=Xn(o),A=[];for(let[te,ve]of q.slice(1).entries()){let[ye,de,ke,Ke,Ve]=ve,Te=te?.491:.486,X=Gt(ne,ye,de,.161);if(!m(ne,X,1.476)||!C(ne,X,1.482,Te*1.4))return!1;A.push({from:ne,to:X,ang:ye,span:Te,high:ke,lead:Ke,drift:Ve,side:te===0?1:-1}),ne=X}return o.mode="hunt",o.hop=A,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0}function F(){if(e.phase!=="mowing"||!t.lens.project)return o.wait<=0;if(t.clock>=o.late)return!0;if(t.clock<o.earliest||t.clock<o.seek||o.t<.17)return!1;o.seek=t.clock+.164;let j=ie(e.v,-.36,1.4)*.78,N=t.lens.project(v.set(o.x-j*L(e.angle),.683,o.z-j*$(e.angle))),q=we(N.x),M=we(N.y);return!(N.z>1||M>.801||we(e.turn)>.693||q>1.172||o.wait>.246&&(q>.832||M>.61||we(e.turn)>.256))}function U(j){o.t+=j,o.wait-=j;let N=o.mode==="retire"||o.mode==="bench";if(o.mode==="bench")return;let q=o.mode==="hunt"&&o.t>=j&&o.t<o.hop[o.id].span+j;if(!N&&!q&&e.progress()>=.75&&g(!0),o.mode==="hide"||o.mode==="hunt"){if(!Is(e,o,1.428)||!xo(e,o))g(!1);else if(o.mode==="hide"&&!T(j)){o.trail=null;let M=e.phase==="ready"&&!k?o.yaw:qt(o,e);o.yaw=Uo(o.yaw,M,1.312*j),o.y=bo(o.y,.078,4,j),F()&&!V()&&(o.wait=.396,o.seek=t.clock+.39,o.earliest=o.seek,o.late=pe(o.late,o.seek))}}if(o.mode==="hunt"?J(j):(o.mode==="bolt"||o.mode==="retire")&&P(j),o.z<4.38)for(let M of[e,e.deck]){let he=ot(M,o),ue=M===e?.576:.846;if(he<ue){let Z=qt(M,o);o.x+=L(Z)*(ue-he),o.z+=$(Z)*(ue-he)}}o.murmur-=j,o.murmur<=0&&ot(o,e.deck)<1.757&&e.phase==="mowing"&&(z("purr",o.x,o.z),o.murmur=4.6)}function G(j,N){for(let q=0;q<3;q++){let M=i[q],he,ue,Z,I,ne=3.86,A=N+M.phase;if(q===0)if(o.mode==="hunt"){let X=o.hop[o.id];I=X.ang;let ze=o.hop[o.id+1],Pe=ie(o.t/X.span),je=ze?Gn(I,ze.ang,K(.662,1.038,o.t/X.span)):I,Xe=X.lead?.022*L(7.62*N):.103*L(7.62*N),De=X.lead||.461+.063*L(Pe*Ne),Be=je+(X.drift||0);he=o.x+L(Be)*De+$(Be)*Xe,ue=o.z+$(Be)*De-L(Be)*Xe,Z=.666+(X.high-.217)*L(Pe*Ne)+.034*$(8*N)+.097*K(-.457,.11,o.t)+.087*Pe*Pe,X.lead&&(Z-=.052*L(Pe*Ne)),ne=21.275}else if(o.trail)I=o.trail.a+.273*L(7*N),he=o.x+.417*L(I),ue=o.z+.417*$(I),Z=.661+.067*L(N*7.631),ne=8.821;else{I=M.phase+.932*N+.267*L(1.21*A);let X=o.mode==="bench"||o.mode==="retire",ze=K(2.291,.132,o.wait),Pe=xe(1.014,.464,ze);he=ie((X?.131:o.x)+Pe*L(I),-3.163,3.16),ue=ie((X?.173:o.z)+Pe*$(I),-3.378,3.281),Z=.663+.136*L(3.2*A)+.057*$(7.6*A),e.isCut(he,ue)&&o.mode==="hide"&&(he=xe(he,o.x,.74),ue=xe(ue,o.z,.74))}else{let Te=q===2,X=Te?1:-1;he=X*(3.979+.189*L(.664*A)+.151*$(2.996*A)),ue=L((Te?.391:.448)*A)*3.156+.301*$(2.116*A),Z=.772+.163*L(A*2.45)+.069*L(A*5.62)+.351*(1-K(.26,1.8,we(ue+1))),I=ut(.51*X*$(.636*A),$(A*.478))}let te=Xt(he,ue,Z),ve=e.deck;if(oo(e,M,te)<.893||oo(ve,M,te)<.734){te.y=pe(te.y,1.819);let Te=ot(te,e)<.84?e:ve,X=qt(Te,M);te.x+=.613*L(X),te.z+=.613*$(X),ne=14.324}let ye=M.yaw;M.t||(M.x=te.x,M.z=te.z,M.y=te.y,M.yaw=I),M.t+=j;let de=qt(M,te),ke=ie(Qe(de-M.yaw),-.647,.647),Ke=.28+.093*L(N*4.8)-ie(te.y-M.y,-.24,.276);if(q===0&&o.mode==="hunt"){let Te=o.hop[o.id],X=o.t/Te.span,ze=Je(-.354,.163,.791,1.26,X),Pe=t.lens.camera.position;if(!Te.glide&&X>-.45){let je=Pe?qt(o,Pe)-Te.ang:-Te.side*1.262;t.lens.optics?.sight&&(v.set(xe(Te.from.x,Te.to.x,.52),.828,xe(Te.from.z,Te.to.z,.52)),t.lens.optics.sight(v,w),je=ut(w.x,w.z)-Te.ang),Te.glide=[-1.107*L(je),1.079*$(je)]}Te.glide&&(ke=xe(ke,Te.glide[0]+.198*L(9.8*N),ze),Ke=xe(Ke,Te.glide[1]+.316*L(8.212*N),ze))}M.bank=bo(M.bank,ke,q?5.145:10.691,j),ot(M,te)>.032&&(M.yaw=Uo(M.yaw,de,j*5.71)),M.pitch=bo(M.pitch,Ke,11.2,j);let Ve=Le(1,4.18*j/pe(1e-5,ot(M,te)),bo(0,1,ne,j));if(M.x=xe(M.x,te.x,Ve),M.z=xe(M.z,te.z,Ve),M.y=bo(M.y,te.y,ne,j),q===0){if(o.mode==="hunt"){let Te=ot(o,M),X=o.y+.51*(1-K(.218,.414,Te)),ze=pe(0,.063-we(X-M.y));M.y=pe(M.y,X)+ze*ze/.252}d.visit(j),M.t>j&&t.visit&&(M.yaw=Uo(ye,M.yaw,10.1*j))}M.y=pe(M.y,1.94*K(.897,.443,ot(M,e)),1.063*K(.817,.524,ot(M,e.deck)))}}function ae(j,N=0){let q=(j.x-e.deck.x)*L(e.angle)+(j.z-e.deck.z)*$(e.angle),M=(j.x-e.deck.x)*$(e.angle)-(j.z-e.deck.z)*L(e.angle),he=we(M)<1.237?(q-Math.sqrt(1.237**2-M**2))/pe(.01,e.v):3,ue=1-K(1.319,2.332,he),Z=t.lens.optics?.sight,I=N;Z&&(Z(v.set(j.x,.17,j.z),w),I=N+ie(Qe(ut(w.x,w.z)-N)*.612,-.754,.754));let ne={...j,hurry:ue,angle:I,watch:N,t:0,down:1,up:0,duck:!1,flat:!1,age:0,born:t.clock,pose:{}};return a.push(ne),l=ne,ne}let ce=new Pn;function D(j){if(!t.lens.project)return B(j);let{lens:N}=t,q=.173,M=Te=>N.project(ce.set(j.x-Te*L(e.angle),q,j.z-Te*$(e.angle))),he=ie(e.v,-.41,1.4),{x:ue,y:Z,z:I}=M(.39*he),ne=M(1.27*he).x,A=N.camera.aspect,te=t.first?.23:A<.84?.42:.267,ve=t.first?.44:A<.84?.449:.431,ye=t.first?we(ue):ue,de=t.first?we(ne):ne,ke=2.17*(1-K(0,ve,we(ye-te)))+1.61*(1-K(0,.453,we(de-(te+.179))));(I>1||we(ue)>.901||Z<-.49||Z>.676)&&(ke-=5),we(ne)>.9&&(ke-=.931);let Ke=Gt(e.deck,e.angle,he*2.4),Ve=oo(j,e.deck,Ke);ke+=1.289*K(.562,1.37,Ve)+.336*K(.337,1.444,ot(j,Ke));for(let Te of t.fieldFlowers||[]){if(e.isCut(Te[0],Te[1]))continue;let X=He(Te[0]-j.x,Te[1]-j.z);if(X<.296&&(ke-=2.01),X>2.3)continue;let ze=N.project(ce.set(Te[0],Te[2],Te[1]));ze.z<I+.001&&(ke-=1.92*(1-K(.092,.273,He((ue-ze.x)*A,Z-ze.y))))}return ke}function se(){let j=0,N;for(let q=0;q<60;q++){let M=e.angle+x(-.67,.67),he=Gt(e.deck,M,x(2.218,3.878));if(!xo(e,he,.241)||we(he.x)>3.116||we(he.z)>3.216||ot(o,he)<1.014||a.some(Z=>ot(Z,he)<.934)||e.daisies.some(Z=>!Z.picked&&ot(he,Z)<.841))continue;let ue=D(he)+.433*$(M-e.angle)+.433*x();ue>j&&(j=ue,N=he)}return N?(ae(N,qt(N,e)),!0):!1}function Y(j){e.phase==="mowing"&&a.length<3&&e.time>=s&&!l&&(s=e.time+(se()?x(11.1,16.73):.57)),t.bump=0;for(let N of a){let q=ot(N,e.deck);N.t+=j,!N.duck&&(N.t>4.662||q<1.23||ot(N,e)<1.143||ot(N,o)<.553||!xo(e,N))&&(N.duck=!0,N.age=0),N.duck?(N.age+=j,N.down=pe(N.down,K(0,.176,N.age)),N.down>=.999&&l===N&&(l=null)):(N.t>.215&&N.t-j<=.215&&z("pop",N.x,N.z),N.up=K(0,.276,N.t),N.down=1-K(.149,.474,N.t),N.watch=Uo(N.watch,qt(N,e),1.42*j)),!N.flat&&!xo(e,N)&&(N.flat=!0,N.buried=0,N.hit=q<.612,N.from=N.up,N.hit&&z("bump",N.x,N.z)),N.flat&&(N.buried+=j,N.up=N.from*(1-K(.016,.215,N.buried)),N.hit&&N.buried<.263&&(t.bump+=.023*Je(.015,.103,.116,.238,N.buried)))}}let re=j=>xe(K(0,1,j),j,.504);function fe(j){let N=e.angle+ie(e.turn,-.626,.626)*Le(.241,j),q=Gt(e.deck,N,ie(e.v,-.63,1.4)*j);return q.x=ie(q.x,-3.12,3.12),q.z=ie(q.z,-3.27,3.27),{deck:q,doll:Gt(q,N,-1)}}function le(j){let{from:N,goal:q,span:M,rise:he,dest:ue}=j,Z=qt(N,q),I=$(Z),ne=-L(Z),A=23,te=[];for(let Ke=1;Ke<A;Ke++){let Ve=Ke/A,Te=Ve*M,X=re(Ve),ze=ys({},N,q,X);ze.y+=4*he*Ve*(1-Ve)+.216*Je(0,.21,.27,.67,Ve);let{deck:Pe,doll:je}=fe(Te);te.push({t:Te,p:ze,doll:je,deck:Pe,b:L(Ne*Ve)})}let ve=Le(2.686,.414*ot(N,q)+.075),ye=1/0,de=j.side,ke={};for(let Ke=-9;Ke<10;Ke++){let Ve=Ke===0?j.side:ve*Ke/9,Te=.104*we(Ve-j.side);for(let{t:X,p:ze,deck:Pe,doll:je,b:Xe}of te){ke.x=ze.x+Ve*Xe*I,ke.z=ze.z+Ve*Xe*ne,(ke.x>4.432||we(ke.z)>4.09||ke.x<-5.099)&&(Te+=9);let De=He(ot(ke,je),pe(0,ze.y-1.492)),Be=He(ot(ke,Pe),pe(0,ze.y-.476));Te+=2.9*pe(0,1.062-De)**2+.13*pe(0,1.4-De)**2,!(j.button&&X<.26)&&(Te+=1.241*pe(0,.931-Be)**2,ke.x<-3.687&&(Te+=.241*pe(0,1.505-ze.y)))}Te<ye&&(ye=Te,de=Ve)}j.side=de}function Q(j,N,q=3.486){let M=Xn(n);n.flight={from:M,goal:j,dest:N,span:pe(.834,ot(j,n)/q),rise:N==="stripe"?.952:1.137,side:x(-.236,.236),button:n.mode==="button"},n.mode="fly",n.t=0,n.wing=0,N!=="stripe"&&le(n.flight)}function E(){let j=we(e.z-Gr.z)<1.247&&e.x<-.4?nl:Gr;Q(j,"fence",4.293),n.wait=x(5.792,8.93)}function R(j){return e.isCut(j.x,j.z)&&Is(e,j,1.314)&&we(j.x)<3.258&&we(j.z)<3.407&&ot(j,o)>.74}function oe(j){let N=ie(e.v,0,1.4)*j,q=Gt(e.deck,e.angle,N);return q.x=ie(q.x,-3.12,3.12),q.z=ie(q.z,-3.27,3.27),Gt(q,e.angle,-2.5,95e-5)}function _(j){return!(we(j.x)>3.253||we(j.z)>3.413||ot(j,o)<.784||!e.isCut(j.x,j.z)||t.freshness&&t.freshness(j)>5.923)}function ee(){if(t.area<=0||we(e.turn)>.215||e.v<.791)return;let j=5.382,N=oe(.893);for(let M=0;M<3;M++)N=oe(ie(ot(n,N)/j,.833,1.721));if(!_(N))return;Q(N,"stripe",j);let q=n.flight;q.span=ie(q.span,.833,1.721),q.bearing=e.angle,le(q)}let me=new Pn;function qe(j,N){let{project:q,camera:M}=t.lens,he=qt(j,e),ue=So(t),Z=0;q&&(q(W.set(ue.x,.574,ue.z)),q(me.set(j.x,.09,j.z)),Z=me.z<1?K(1.316,.862,pe(we(me.x),we(me.y))):0);let I=-100,ne=Xn(j);for(let A=0;A<35;A++){let te=N+2.4*A,ve=we(Qe(he+te-j.yaw));if(ve>2.04)continue;let ye=.157+.316*(.54+.46*L(A*2.11)),de=Gt(j,he+te,ye,95e-5);if(!R(de)||ot(de,e)<1.234||ot(de,e.deck)<1.828||Fn(e,de)>.781)continue;let ke=Gt(de,he+te,.179);if(!e.isCut(ke.x,ke.z)||!e.isCut(de.x-.108,de.z)||!e.isCut(de.x+.108,de.z)||!e.isCut(de.x,de.z-.108)||!e.isCut(de.x,de.z+.108))continue;let Ke=1.134*$(te)+.204*$(te+N)+.914*ye-.328*ve;if(q)if(q(me.set(de.x,.09,de.z)),me.z<1){let Ve=pe(we(me.x),we(me.y+.041)*1.17),Te=He((me.x-W.x)*M.aspect,me.y-W.y);Ke+=(1-K(.697,1,Ve))*(2.193+Z)-1.33*Le(1.89,Ve),Ke-=1-K(.156,.413,Te)}else Ke-=2.788;Ke>I&&(I=Ke,ne=de)}return ne}function ge(j){e.phase==="mowing"&&!t.reduced&&(n.cross>-10&&(n.cross+=j),(n.passes===0||n.passes===1&&n.cross>12&&o.mode==="bench")&&e.z<.88&&$(e.angle)>.69&&(n.cross=-1.94,n.passes++)),n.t+=j;let N=n.mode;if(N==="button"){if(n.x=e.deck.x,n.z=e.deck.z,n.yaw=t.enteringFirst?1.418+.107*K(1.718,5.94,t.arrival):t.arrival>=0?xe(1.377,1.525,K(.68,2.01,t.arrival)):1.525,e.phase==="ready")return;if(!n.press){let q=Math.ceil(t.clock*12-1e-5);n.press={k:q,from:So(t).angle,pose:n.pose}}if(n.yaw+=Qe(So(t).angle-n.press.from),t.clock*12+1e-5<n.press.k+1)return;Q(Gr,"fence",3.121),n.flight.beat=n.press.k+1,n.t=Math.max(0,t.clock-n.flight.beat/12),z("sing",n.x,n.z,.813)}if(n.mode==="fly"){let{span:q,goal:M,from:he,side:ue,rise:Z,dest:I}=n.flight;if(I==="stripe"){let Ke=q-n.t,Ve=we(Qe(n.flight.bearing-e.angle));if(Ke>.142&&Ve<.361){let X=oe(Ke);if(_(X)){let ze=Le(1,2.354*j/pe(.001,ot(M,X)));M.x=xe(M.x,X.x,ze),M.z=xe(M.z,X.z,ze)}}let Te=ot(M,e.deck);if(Ve>.813||Ke<.287&&(!R(M)||Te<1.829||ot(M,e)<1.251-1.325*pe(0,Ke))){E();return}}let ne=ie(n.t/q),A=qt(he,M),te=L(Ne*ne),ve=n.y;ys(n,he,M,re(ne)),n.x+=$(A)*ue*te,n.z-=L(A)*ue*te,n.y+=Z*4*ne*(1-ne)+.216*Je(0,.21,.27,.67,ne)+.037*L(n.t*19)*te;let ye=n.flight.button;ye&&(n.x+=2.414*n.t*(1-ie(n.t/.603))**2);let de={};for(let Ke=0;Ke<6;Ke++){let Ve=Ke*.061;if(n.t+Ve>q)break;let{deck:Te,doll:X}=fe(Ve),ze=(n.t+Ve)/q;ys(de,he,M,re(ze)),de.x+=$(A)*ue*L(ze*Ne),de.z-=L(A)*ue*L(ze*Ne);let Pe=Ve*4.483;(!ye||n.t>.294)&&(n.y=pe(n.y,1.038*K(1.047,.512,ot(Te,de))-Pe)),n.y=pe(n.y,1.912*K(1.093,.386,ot(X,de))-Pe)}n.y=ie(n.y,ve-6.639*j,ve+7.912*j);let ke=qt(M,e);if(n.yaw=Uo(n.yaw,Gn(A,ke,K(.536,.946,ne)),Le(j,n.t)*(ye?10.586:12.76)),n.wing=Je(0,.123,.921,1.09,ne),ne>=1){if(I==="stripe"&&n.y>M.y+.018){E();return}n.y=M.y,n.t=0,n.mode=I,n.wing=0,n.count=0,n.peck=0,n.dir=e.angle,I==="stripe"&&z("sing",n.x,n.z,.725)}}else if(N==="fence")n.wait-=j,n.wait<=0&&ee();else if(N==="stripe"){if(!R(n)||ot(e,n)<1.223||ot(e.deck,n)<1.784||Fn(e,n)>.918||n.t>4.173){E();return}let q=n.t;if(n.count<2&&q>(n.count===0?.412:1.931)){n.count++,n.from=Xn(n);let M=n.count===1?x(-.743,.465):x(-.465,.679);n.to=qe(n,M),n.hop=q,n.toward=ot(n,n.to)>.01?qt(n,n.to):n.yaw,n.head=n.yaw}if(n.count){let M=ie((q-n.hop)/.282);n.yaw=Gn(n.head,n.toward,K(0,1,M)),ys(n,n.from,n.to,M),n.y+=4*M*(1-M)*.139}}}function Ce(j){let N=yn(j),q=o,M=q.mode==="hunt",he=q.mode==="bench",ue=["bolt","retire"].includes(q.mode),Z=qt(q,i[0]),I=yn(q.t),ne=N%4.162,A=L(N*3.647),te=M?q.hop[q.id]:null,ve=M?ie(Qe(te.ang-q.yaw),-.77,.77):ie(Qe(Z-q.yaw),-.638,.634)*.813,ye=t.s.phase==="ready"?K(1.5,.31,q.wait):K(4,.66,q.wait),de=M?ve:ue?.077*L(q.pace):xe(.121*L(3.9*N),ve,ye),ke=he?1:ue?0:M?1-K(-.451,-.187,q.t):!k&&!q.target?1:K(.026,.337,I),Ke=Je(.967,1.232,1.709,1.912,ne),Ve=Je(.573,.742,.752,1.068,ne);if(q.pose={time:N,inhale:A,sit:ke,look:de,tip:q.mode==="hide"?ke*Je(.269,.579,1.019,1.422,ne):0,nod:-.087-.216*ye-.138*Ke-.036*$(3.32*N),tilt:.112*L(2.62*N)-.194*Ke,left:.82*Ve-.31*Ke,right:Ke*.871-.334*Ve,twitch:L(N*10.7)*.417+.442*Ve,blink:(N+.246)%3.751<.099,fan:.194*L(3.417*N),walk:ue?1:0,step:q.pace,stretch:0,...M?Bs(I/te.span,te.side):{}},q.mode==="hide"&&!k){let Ze=(1-ye)*(1-K(.017,.643,t.s.time)),Ge=ie(-.409-q.yaw,0,.49);if(q.trail||(q.pose.look+=Ge*Ze*(.94-.571*Je(.972,1.234,1.713,2.08,ne))),!t.reduced&&!t.first){let Fe=K(3.421,2.624,q.wait)*K(1.466,1.915,q.wait)*K(.279,0,t.s.time),_e=ie(ut(i[0].y-q.y-.213,ot(q,i[0])),.12,.657),et=ie(Qe(Z-q.yaw),-.647,1.052);q.pose.look=xe(q.pose.look,et,Fe),q.pose.nod=xe(q.pose.nod,-_e+.057,Fe),q.pose.tilt+=.126*Fe*et,q.pose.left+=.548*Je(3.347,3.101,2.86,2.633,q.wait),q.pose.right-=.362*Fe}}if(q.trail){let Ze=q.pose;Ze.sit=1-.667*q.trail.pace,Ze.walk=.814*q.trail.pace,Ze.nod+=.192*q.trail.pace,Ze.tip=xe(Ze.tip,.923+.064*L(q.pace),q.trail.pace),Ze.ears=.594*q.trail.pace}if(M){let Ze=q.pose;Ze.chase=Ze.stretch,Ze.arch=Ze.stretch*Je(.028,.269,.637,.964,I/te.span),Ze.lead=-te.side;let Ge=ut(i[0].y-q.y-.221,pe(.224,ot(q,i[0]))),Fe=Ze.stretch,_e=-1.01*ie(Ge,-.19,.618);Ze.nod=xe(Ze.nod,_e,.767*Fe+.26*(1-Fe))-.123*Fe,Ze.look=xe(Ze.look,ie(Qe(Z-q.yaw)*.855,-.499,.499),.882),q.t>te.span&&(Ze.look*=1-K(te.span,1.17*te.span,q.t))}if(q.bound){let{u:Ze,foot:Ge}=q.bound,Fe=Bs(Ze,Ge.x>q.x?1:-1);Fe.rake*=1-K(.74,.964,Ze),Fe.nod+=.324*L(Ne*(Ze-.423)),Object.assign(q.pose,Fe,{walk:0,look:ie(Qe(qt(q,Ge)-q.yaw),-.406,.404)})}else if(q.stroll)Object.assign(q.pose,q.stroll.pose());else if(q.mode==="retire"&&q.z>2.755){let Ze=Je(2.793,3.042,3.063,3.14,q.z);q.pose.press=.441*Ze,q.pose.nod=-.234*Ze,q.pose.ears=.29*Ze}he&&(q.pose.look=.823*ie(Qe(qt(q,e)-q.yaw),-.63,.63)+.072*L(3.55*N),q.pose.nod=-.052-.127*Ke-.027*$(3.41*N),q.pose.prints=null);let Te=Je(-.796,-.527,.246,.674,yn(n.cross));!t.reduced&&he&&(q.pose.nod-=.54*Te,q.pose.tilt+=.222*Te,q.pose.look=xe(q.pose.look,.743-1.19*K(-.286,.497,yn(n.cross)),Te));let X=n,ze=yn(X.t),Pe=X.mode==="stripe",je=X.mode==="button",Xe=X.mode==="fly",De=N%3.83,Be=je?De:Xe&&X.flight.button||Pe?ze+.235:0,Ye=Je(.252,.316,.352,.468,Be)+.887*Je(.507,.575,.631,.709,Be),Re=Pe?Je(.75,.875,.97,1.114,ze)+Je(1.14,1.26,1.285,1.46,ze)+Je(2.481,2.67,2.772,2.861,ze):0,rt=Je(.885,1.073,1.346,1.536,De)-.81*Je(1.717,1.92,2.46,2.713,De),ct=.538*ie(Qe(qt(X,e)-X.yaw),-.827,.863),We=Xe?X.wing:0,Se=Pe&&X.count?Je(0,.084,.179,.293,yn(X.t-X.hop)):0,Ie=Ae(N*12+.001);if(X.pose={cant:Xe?.031*L(Ie):.45*rt-.049,yaw:Xe?.06:Pe?.136:je?-.016+.484*rt+.471*Je(.144,.336,.687,.884,t.arrival??-1):ct+.376*rt,nod:(je?.081:-.05)-.058*$(6.43*N)+.066*rt-.243*Je(.67,.821,.934,1.14,De),breath:L(7.693*N),blink:(ze+.66)%3.236<.106,tail:(je?.627:0)+.096*L(6.2*N)+.582*Je(2.683,2.821,2.869,3.161,De),song:Ye,flick:rt+.269*Se,wing:We+.113*Se,fly:We+.138*Se,feet:We+.358*Se,flap:[.91,.187,-.616,.126][Ie%4]*We,peck:Math.min(1,Re*1.033),crouch:Pe?.886*Je(.21,.324,.389,.487,ze)+.813*Je(1.667,1.827,1.92,2.062,ze):0},je&&t.enteringFirst&&N<5.936){let Ze=Je(.061,.234,.472,.707,N),Ge=Je(.581,.758,.815,1.133,N),Fe=Je(.375,.563,.612,.73,N),_e=K(1.187,1.561,N),et=1-K(5.323,5.927,N),at={yaw:-.229+.947*Ze+.47*Ge-.786*_e,cant:-.087+.363*Ze-.037*Ge-.187*_e,nod:.094+.358*Fe-.193*Ge-.373*_e+.036*$(N*6.8),crouch:.93*Fe+.317*Je(.827,.906,.933,1.066,N),flick:.63*Ge,blink:N>=.5&&N<.578,tail:.57+.346*Ze-.294*Fe+.639*Ge+.101*L(7.31*N),wing:.43*Ge,flap:.73*Ge-.21*Fe,grip:.76,song:Je(.24,.308,.335,.464,N)+.85*Je(.478,.548,.604,.69,N)};for(let it in at)X.pose[it]=it==="blink"?at[it]:xe(X.pose[it]||0,at[it],et)}if(je&&X.press&&Ie>=X.press.k){let{pose:Ze}=X.press;Object.assign(X.pose,{crouch:.964,yaw:.196*Ze.yaw+.615,cant:Ze.cant*.438-.097,tail:.578+.263*Ze.tail,nod:.226+.231*Ze.nod,wing:.385,flap:.428,blink:!1,song:0})}if(Xe&&X.flight.beat!=null){let Ze=Ie-X.flight.beat,Ge=X.pose;Ge.flap=Ze===0?.916:Ze===1?.183:[.91,.19,-.727,.146][Ze%4],Ge.wing=Ze===0?.869:1,Ge.launch=Ze===0?-.585:0;let Fe=K(.043,.249,ze);Ge.yaw+=(Ze<1?.556:.44)*(1-Fe),Ge.cant+=.113*(1-Fe),Ge.nod-=.271*(1-Fe),Ge.fly=Fe,Ge.feet=K(.037,.224,ze),Ge.tail=(1-Fe)*.29+.061*L(Ie)}if(Xe){let Ze=X.flight.span-ze,Ge=K(.286,.061,Ze),Fe=X.pose;Fe.fly*=1-Ge,Fe.wing*=K(.012,.149,Ze),Fe.flap=xe(Fe.flap,.547*Fe.wing,Ge),Fe.feet*=K(.049,.197,Ze),Fe.fold=Fe.feet,Fe.nod+=.132*Ge,Fe.tail-=.407*Ge}if(X.mode==="fence"&&ze<.38){let Ze=Je(-.03,.056,.103,.37,ze);X.pose.crouch=.823*Ze,X.pose.tail+=.566*Ze,X.pose.wing=.179*(1-K(.014,.158,ze)),X.pose.flap=.061*Ze}X.mode==="fence"&&(X.pose.nod-=.54*Te,X.pose.cant+=.183*Te,X.pose.yaw+=.332*Te);for(let Ze of a){let Ge=yn(Ze.t),Fe=Ge+Ze.hurry*pe(0,Ge-.506)*1.509,_e=Je(.682,.882,1.316,1.566,Fe)-Je(1.531,1.851,2.307,2.536,Fe),et=L(17.81*Ge),at=Je(.328,.445,.468,.66,Ge)*(Ze.duck?0:1),it=Je(.161,.249,.261,.446,Ge)*(Ze.duck?0:1);Ze.pose={nod:-.134+.049*$(5.36*Ge)-.987*it-.066*at,tilt:_e*.197-.065*at,yaw:ie(.714*_e+ie(Qe(Ze.watch-Ze.angle),-.633,.633),-1.107,1.107),sniff:et,bob:L(6.83*Ge)+.433*et,down:Ze.duck?Ze.down:1-K(.149,.474,Ge),peek:it,pop:at,duck:Ze.duck,blink:(Ge+1.832)%2.362<.139||Ze.duck,clutch:Je(1.822,2.045,2.221,2.422,Ge)+.323*Je(.335,.406,.423,.527,Ge)}}for(let Ze of i){let Ge=N*Ee*3.976+Ze.phase+L(4.526*N)*1.51,Fe=.634-.391*Je(.413,.528,.689,.936,(N+Ze.phase)%1.623);if(Ze.top=.286+Fe*L(Ge),Ze.bottom=.244+Fe*L(Ge-.494),Ze.fold){let _e=N-t.visit.contact,et=Je(.493,.824,1.078,1.457,_e);Ze.top=xe(Ze.top,1.351-.89*et,Ze.fold),Ze.bottom=xe(Ze.bottom,1.298-.78*et,Ze.fold)}}p=Ae(j*12+1e-5)}function Oe(j){let N=t.clock;t.end>=2||((r<=0||e.phase==="ready"&&o.mode==="hide"&&!k)&&f().index!==o.perch&&c(),r=N,U(j),G(j,N),Y(j),ge(j),(p!==Ae(N*12+1e-5)||!j)&&Ce(N))}function be(j){if(["mid","first","turn","back"].includes(j)){if(j==="mid"||j==="first"){let N=t.lens.camera.aspect,q=h()||N<(j==="mid"?.954:1.51),M=j==="mid"&&!q,he=.443*Je(.984,1.164,1.231,1.572,N),ue=j==="first"&&!q,Z=M&&N>=1.566,I=q&&j==="mid",ne=I?.489:q?-.656:ue?-1.396:Z?.928:.782,A=I?Xt(.583,-1.134):q?Xt(.296,-.896):Z?Xt(1.741,-.041):M?Xt(2.033+he,.224):Xt(2.286,.108),te=q?.313:.421,ve=I?.357:Z?.313:M?.349:.39,ye={from:Gt(A,ne,-te,.166),to:Gt(A,ne,te,.157),ang:ne,span:.528,high:ve,side:-1};if(ue&&(ye.from=Xt(ie(1.305*t.lens.camera.aspect,1.887,2.936),-.99,.204),ye.to=Gt(ye.from,ne,.437,.16)),m(ye.from,ye.to)){Object.assign(o,ye.from,{mode:"hunt",t:ue?-.336:Z?.255:I?.259:.235,hop:[ye],id:0,yaw:ne}),J(0);let de=i[0],ke=I?.556:ue?ne-.107:Z?.692:M?ne-.164:ne,[Ke,Ve,Te,X,ze]=I?[.49,.998,1.289,.723,1.618]:Z?[.64,.832,1.384,.978,1.754]:M?[.506,.837,1.179,.627,.897]:ue?[.438,.709,1.365,.314,0]:[.386,.912,1.102,.314,0];Object.assign(de,Gt(o,ke,Ke,Ve),{yaw:ke,pitch:Te,bank:X,phase:ze})}if(!q||j==="mid"){let de=q?Xt(.675,-.468):Z?Xt(1.796,.8153):j==="mid"?Xt(1.888+.747*he,1.071):Xt(2.364,1.608);if(xo(e,de,.15)){a.length>=3&&a.pop();let ke=ae(de,Z?-1.093:M?-1.217:-1.352);Object.assign(ke,{up:1,down:0,t:Z?.462:M?.439:1.372})}}}Ce(t.clock)}}return u(),{cat:o,bird:n,hills:a,flies:i,step:Oe,mark:be,reset:u,pose:Ce,flyTo:Q,bolt:g,hunt:V,get hops(){return k},get focus(){return l}}}async function Wi(t,e,o,n){let a=await ko(t,e,n);return[a,...await Promise.all(Array.from({length:o-1},()=>ko(t,e,{shared:a.geometry})))]}async function Li(t,e){let[o,n,a,i,d]=await Promise.all([ko("kitten",e,{lint:26,seed:424,fibreScale:.697,fur:!0}),ko("robin",e,{lint:118,seed:134,fibreScale:.363}),ko("mole",e,{lint:85,seed:135,fibreScale:.423}),Wi("earth",e,3,{lint:41,seed:136,fibreScale:.476}),Wi("butterfly",e,3,{lint:242,seed:137,fibreScale:.228})]),h=[o,n,a,...i,...d],{s:f,lens:{camera:c}}=t,x=Ki(t),p={},{cat:r,bird:s,hills:l,flies:k}=x,z=ki(e,t,s),u=new As.Frustum,m=new As.Matrix4,v=Me(),w,O,W=null;function b(J){w=J,O=w.uniforms,t.fieldFlowers=w.flowers.flowers,t.freshness=S=>{let P=Ae((S.z+3.55)/.04)*f.cols+Ae((S.x+3.4)/.04);return t.clock-w.floorCloth.times[P]}}function y(J){let S=ft(711+l.indexOf(J)),P=ut(J.x-f.deck.x,J.z-f.deck.z);for(let T=0;T<27;T++){let F=T%3===1,U=F?S(.113,.186):S(.037,.167),G=F?P+(T%2===0?-1:1)*S(.437,1.687):S(0,Ee),ae=F?S(.622,1.427):S(.273,1.261),ce=F?S(.104,.135):S(.067,.103);w.snippets.emit(J.x+L(G)*U,ce,J.z+$(G)*U,L(G)*ae,F?S(1.578,2.391):S(.569,1.604),$(G)*ae,S(-Ne,Ne),-1,F?S(.011,.018):S(.006,.016),S(.298,.537))}}function V(J){if(x.step(J),w?.flowers?.brush(r,l,J),t.end<0)for(let S of l)S.flat&&S.hit&&!S.puff&&(S.puff=!0,y(S))}function B(J,S,P,T=0,F=0,U=S.yaw,G=!1){let ae=J.root;ae.position.set(S.x,S.y+F,S.z),ae.rotation.set(G?S.pitch:0,U||0,G?S.bank:0,"YXZ"),v.set(S.x,S.y+F+T,S.z);let ce=c.position.distanceTo(v);ae.visible=ce>P*.484;for(let D of u.planes)if(D.distanceToPoint(v)<-P){ae.visible=!1;break}J.sync(),J.cast.visible=v.y>.041,ae.visible&&(G&&(J.uniforms.uLoft.value=1-K(1.603,2.03,ce)),J.shell.visible=J.shell.visible&&(G?ce<2.03:ce<P*17.81),J.fibres.visible=ce<P*(J===n?31:18.1),J===n&&(J.uniforms.uBodyNap.value*=(1-.564*K(1.983,4.261,ce))*(1-K(4.261,5.456,ce))))}let g=J=>{J.root.visible=J.cast.visible=!1};function C(){for(let J of h)g(J);for(let J of O.uHill.value)J.set(50,50,0);O.uMuzzle.value.set(50,50,50),O.uPaw.value.set(50,50,0),O.uBird.value.set(50,50,0),z.flap.visible=!1,W=null}function H(J){if(t.end>=2){C();return}if(z.show(),u.setFromProjectionMatrix(m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),(r.pose!==W||r.stroll)&&Or(o,r.pose),r.pose!==W){mr(n,s.pose),x.focus&&ca(a,x.focus.pose);for(let[P,T]of k.entries())hr(d[P],T.top,T.bottom);W=r.pose}if(O.uPaw.value.set(r.x,r.z,.811*(1-K(.211,.398,r.y))),O.uBird.value.set(s.x,s.z,1-K(.014,.096,s.y)),B(o,r,.451,.162),O.uMuzzle.value.copy(Cr(o)),Mr(o,w),J&&(s.mode==="button"||s.mode==="fly"&&s.flight.button&&s.t<1e-5)){let P=v.set(0,.474,1.003).applyMatrix4(J.bones[nt.motor]).applyMatrix4(J.root.matrixWorld);B(n,P,.176,.083,0,s.yaw)}else B(n,s,.176,.083);for(let P=0;P<3;P++){let T=P?k[P]:ya(t,k[0],p),F=d[P];F.root.scale.setScalar(P===0?1.62:1.33),B(F,T,.114,0,0,T.yaw,!0);let U=l[P],G=i[P];U&&U.up>.01?(O.uHill.value[P].set(U.x,U.z,U.up),O.uSpill.value[P].set(.308*L(U.angle),.308*$(U.angle)),ua(G,Ae(U.t*12+1e-5)/12),G.root.scale.set(1+.113*(1-U.up),U.up,1+.088*(1-U.up)),B(G,U,.331,.07,0,U.angle)):(g(G),O.uHill.value[P].set(50,50,0))}let S=x.focus;S&&S.down<.99&&S.pose?B(a,S,.187,.122,.016,S.angle):g(a)}return{action:x,shadow:z,attach:b,kitten:o,robin:n,mole:a,earth:i,butterflies:d,step:V,show:H,hide:C,mark:x.mark,reset:x.reset}}import*as lo from"../vendor/three.module.min.js";function Ti(t,e,o,{uAge:n}){let a=new lo.Scene,i=new lo.PerspectiveCamera,d=new lo.WebGLRenderTarget(1080,278,{minFilter:lo.LinearFilter,generateMipmaps:!1}),h=t.material.uniforms;h.uAge=n;let f=o.map(c=>{let x=c.geometry.silver,{vertexShader:p,fragmentShader:r}=c.surface.material,s={...c.uniforms,uAside:{value:0},uOnlyArms:{value:0},uFinder:{value:new lo.Vector4}},l=new lo.Mesh(x,new lo.ShaderMaterial({vertexShader:p,fragmentShader:r,defines:{FABRIC:1},uniforms:s}));return l.frustumCulled=l.matrixAutoUpdate=!1,a.add(l),l});return i.rotation.y=Math.PI,function(x,p){if(!t.visible||e.end>=2)return;let r=K(1.97,.773,e.end),{x:s,y:l,z:k}=p.position,z=k-t.position.z;if(r===0||z<.02)return;i.position.set(s,l,t.position.z-z),i.projectionMatrix.makePerspective(s-4.596,s+4.596,2.394-l,.028-l,z,z+18);for(let m=0;m<o.length;m++){let{root:v}=o[m],w=f[m];w.visible=o[m].cast.visible,w.matrix.copy(v.matrixWorld),w.matrixWorldNeedsUpdate=!0}let u=x.getClearAlpha();x.setClearAlpha(0),x.setRenderTarget(d),x.render(a,i),x.setRenderTarget(null),x.setClearAlpha(u),h.uReflect.value=r,h.uMirror.value=d.texture}}import*as wt from"../vendor/three.module.min.js";import*as kt from"../vendor/three.module.min.js";import*as Vt from"../vendor/three.module.min.js";var sl=`
attribute vec4 material,fold,origin,volume,exposure;
uniform float uGust;
varying vec3 world,N,napCoord,leafDye;
varying vec4 light;
varying float isLeaf,margin;
void main(){
  float kind=material.a;
  float sky=exposure.y;
  vec3 scale=volume.xyx;
  mat2 turn=mat2(volume.z,-volume.w,volume.w,volume.z);
  vec3 p=position*scale;
  p.xz=turn*p.xz;
  vec3 n=normal/scale;
  n.xz=turn*n.xz;
  n=normalize(n);
  napCoord=position*scale;
  float surface=origin.w;
  float bud=step(.53,kind);
  // Fresh cut edges, a shadow between each pair and a slight delay
  // as the branch lifts its leaves into the light.
  float vein=fold.x;
  float stalk=step(kind,.15);
  margin=fold.y;
  // The coarse tuft keeps its exact shape, including the first thirteen
  // groups of leaves. The other groups tuck inside it before culling.
  if(fold.w>.0){
    vec3 d=cameraPosition-origin.xyz;
    float dist=dot(d,d)/(scale.x*scale.y);
    p*=1.-.678*smoothstep(117.+58.*fold.w,290.+14.*fold.w,dist);
  }
  // One wind field at the actual fork, shared by wood, buds and
  // folded leaves. Secondary motion starts at the base of a leaf.
  vec3 w=origin.xyz+p;
  float angle=dot(w.xz,vec2(.819,.596))+.16*w.y;
  float t=1.119*uGust+angle;
  float breath=.67*sin(t)+.34*sin(2.171*t+.74);
  float height=smoothstep(1.276,4.64,w.y);
  p+=vec3(.036,.008,.012)*(breath*height);
  if(stalk<.5){
    float flutter=sin(3.514*uGust+angle+fold.z*3.314);
    float lift=bud*max(vein-.146,0.);
    p+=vec3(.012,.027,.007)*flutter*lift;
    n=normalize(n+vec3(.143,.037,.127)*flutter*lift);
    napCoord+=origin.xzy;
  }
  world=origin.xyz+p;
  leafDye=material.rgb*exposure.z;
  N=n;
  isLeaf=kind;
  light=vec4(exposure.x,sky,surface,vein);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,rl=`
${jt}
varying vec3 world,N,napCoord,leafDye;
varying vec4 light;
varying float isLeaf,margin;
void main(){
  bool wood=isLeaf<.15;
  float leaf=step(.53,isLeaf);
  float vein=light.w;
  vec3 eye=cameraPosition-world;
  float dist=length(eye);
  vec3 V=eye/max(.001,dist);
  vec3 n=normalize(N);
  float key=dot(n,uSun),edge=1.-abs(dot(V,n));
  float direct=light.x;
  float sky=light.y;
  float top=.5+.5*n.y;
  vec3 cloth=texture(uCloth,napCoord.xy*.61+napCoord.z*vec2(.472,-.438)).rgb-.5;
  float stray=texture(uNap,napCoord.xz*.71+napCoord.y*vec2(-.442,.751)).r-.36;
  float plies=texture(uPress,napCoord.xy*.32+napCoord.z*vec2(-.275,.141)).g-.45;
  float variation=.416*cloth.x+.759*stray+.661*plies;
  float shade=clamp(.414+.648*sky+.172*(vein-.416)+.16*(top-.619),.271,1.);
  float hem=smoothstep(.62,1.,abs(margin)+.54*stray);
  float seam=isLeaf>1.1?1.-smoothstep(.016,.088,abs(margin)):0.;
  vec3 fibre=leafDye*(1.+variation);
  float wrap=clamp((key+.42)*.71,0.,1.);
  float glow=pow(max(0.,dot(-V,uSun)),3.);
  float focus=clamp(.123+direct*1.211,0.,1.);
  float lightness=focus*(wrap+.489*leaf*(1.-wrap));
  float burn=pow(max(.001,edge),3.);
  vec3 day=fibre*mix(vec3(.53,.468,.396),vec3(.943,.961,1.026),top)*shade;
  day+=vec3(1.,.803,.419)*lightness*(fibre*.951+vec3(.045,.039,.011));
  day+=vec3(1.,.772,.361)*glow*(.078+.281*direct)*(.196+leaf*.46+burn*.432);
  day+=vec3(.945,.794,.397)*burn*(.026+.11*direct);
  // Very little transmitted light at a fork in the wood.
  if(isLeaf>1.1){
    float tint=texture(uCanopy,(world.xz-world.y*uSun.xz/uSun.y)*.153+vec2(.126,.142)).g;
    day*=.59+.367*tint+.049*vein;
    day*=.758+.291*min(1.,sky+.29*direct);
    day+=vec3(.077,.055,.018)*stray+vec3(.083,.081,.023)*max(dot(-V,n),0.);
  }
  if(wood){
    day=fibre*(.52+.182*top+.197*max(0.,key))+.028*burn;
  }
  float west=1.-smoothstep(-6.6,-4.1,world.x);
  float arc=smoothstep(1.115,2.727,world.y);
  vec3 veil=evening(-V)*west*arc;
  float haze=mix(.023,.173,smoothstep(5.87,21.,dist));
  float brush=west*smoothstep(1.85,2.327,world.y);
  float edgeLeaf=clamp((1.-sky)*.58+.331*veil.r+.18*hem,.0,1.);
  day*=mix(vec3(1.),vec3(.714,.853,.731),brush);
  day+=vec3(.234,.151,.031)*brush*edgeLeaf*hem;
  day+=vec3(.058,.052,.027)*.81*(hem+.911*seam);
  day+=veil*vec3(1.,.908,.643)*(wood?.054:(.074+.097*burn+leaf*(.044+.095*vein+.291*hem))*.72);
  // Short wool on the understorey catches a lower rim.
  day+=veil*vec3(1.,.713,.135)*(.132*(1.-smoothstep(2.241,3.312,world.y))+.104*hem)*leaf;
  float side=smoothstep(.0,.926,leaf+.184*burn);
  float ray=clamp((.573*sky+.469*direct-variation*.23)*(.232+.473*hem+.269*vein+.415*burn),.023,.826);
  day+=west*arc*vec3(1.,.723,.211)*(.594*ray*side+.071*float(wood));
  if(isLeaf<1.1&&!wood){
    float moss=smoothstep(.529,.861,burn+.513*variation+.196*stray);
    day+=vec3(.113,.081,.016)*moss*(.396+.627*direct);
    day*=1.+.277*variation;
  }
  vec3 dusk=fibre*vec3(.64,.567,.562)*(.516+.473*shade);
  dusk+=vec3(.757,.37,.185)*(.37*lightness+.034*burn);
  float glint=clamp((veil.r-.44)*.923,.0,1.431);
  day+=brush*glint*vec3(1.,.713,.65)*(.032+.104*ray+.433*ray*ray);
  if(isLeaf>1.1){
    float lamp=smoothstep(.452,1.04,direct+sky*.354+variation*.401);
    day*=vec3(.927,1.031,.949);
    day+=vec3(.483,.342,.049)*lamp*hem;
    day+=vec3(.286,.182,.027)*brush*lamp*vein;
  }
  vec3 colour=mix(day,dusk,uDusk);
  colour=mix(colour,mix(vec3(.966,.824,.656),vec3(.591,.448,.49),uDusk),haze);
  gl_FragColor=vec4(grade(colour),1.);
}`,Vi=2.39996323,co=(t=0,e=0,o=0)=>new Vt.Vector3(t,e,o),Mo=(t,e,o=0)=>co(L(t)*e,o,$(t)*e),al=co(0,1,0);function Es(t){return co().crossVectors(Math.abs(t.y)<.976?al:co(0,0,1),t).normalize()}function il(t,e){return Mo(t,Mt(pe(0,1-e*e)),e)}var Rn=[.296,.185,.119];function Xr(){let t=[],e=[],o=[],n=[],a=[];function i(h,f,c,x,p=.611,r=0,s=0,l=0){return t.push(h.x,h.y,h.z),e.push(f.x,f.y,f.z),o.push(c[0],c[1],c[2],x),n.push(p,r,s,l),t.length/3-1}function d(h){let f=new Vt.InstancedBufferGeometry,c=(x,p,r)=>f.setAttribute(x,new Vt.Float32BufferAttribute(p,r));c("position",t,3),c("normal",e,3),c("material",o,4),c("fold",n,4),f.setIndex(a);for(let x of["origin","volume","exposure"]){let p=new Vt.InstancedBufferAttribute(new Float32Array(h*4),4);h>1&&p.setUsage(Vt.DynamicDrawUsage),f.setAttribute(x,p)}return f}return{pin:i,idx:a,batch:d}}function xn(t,e,o,n,a,i,d=5){let h=o.clone().sub(e).normalize(),f=Es(h),c=co().crossVectors(h,f),x;for(let p=0;p<=d;p++){let r=p*Ee/d,s=f.clone().multiplyScalar($(r)).addScaledVector(c,L(r)),l=t.pin(e.clone().addScaledVector(s,n),s,i,.023,.2);t.pin(o.clone().addScaledVector(s,a),s,i,.023,.291),p&&t.idx.push(x,l,x+1,x+1,l,l+1),x=l}}function Zi(t,e,o){let n=ft(862196),a=Xr(),{pin:i,idx:d}=a,h=[.281,.333,.114],f=(c,x,p)=>L(6.3*c-5.48*x-.847)*$(8.44*p+.665)+.59*L(10.3*x+3.67*p+5.84*c);for(let c=0;c<=o;c++)for(let x=0;x<e;x++){let p=Ee*(x+c%2*.5)/e,r=Ne*(c/o-.5),s=Mo(p,$(r),L(r)),l=f(s.x,s.y,s.z),k=i(s.clone().multiplyScalar(.815+.088*l),s.normalize(),h,.31,.357+.145*l);if(c){let z=x+1===e?k+1-e:k+1;d.push(k-e,z-e,k,k,z-e,z)}}for(let c=0;c<t;c++){let x=c*Vi,p=2*n(.047,.943)-1,r=il(x,p),s=Es(r),l=co().crossVectors(s,r),k=n(.776,1.18),z=r.clone().multiplyScalar(n(.585,.747)),u=n(.812,1.193),m=n(0,6.28),v=c%4===0?6:5;for(let w=0;w<v;w++){let O=w*Ee/v+m+n(-.236,.236),W=s.clone().multiplyScalar($(O)).addScaledVector(l,L(O)),b=W.clone().cross(r),y=W.clone().multiplyScalar(n(.43,1.06)).addScaledVector(r,n(.39,1.231));y.y-=n(.032,.574),y.normalize();let V=b.clone().addScaledVector(r,n(-.407,.476)).normalize(),B=V.clone().cross(y).normalize(),g=n(.791,1.116),C=[.351*g*u,.393*g*(.626+.374*u),.126*g],H=z.clone().addScaledVector(W,.09),J=n(.261,.399)*k,S=J*n(.25,.356),P=fe=>C.map(le=>le*fe),T=n(-1,1),F=r.clone().multiplyScalar(.692).addScaledVector(B,.42).addScaledVector(y,.46).normalize(),U=(fe,le,Q,E,R)=>i(H.clone().addScaledVector(y,J*fe).addScaledVector(V,le*S).addScaledVector(B,S*Q),F.clone().addScaledVector(V,le*.641).addScaledVector(B,.927*(.36-fe)).normalize(),P(R),.94,E,Math.abs(le),T,c<13?0:(c-12)/19),G=U(0,0,0,.02,.653),ae=U(.344,.907,.179,.41,1.063),ce=U(.392,-.876,.014,.46,.986),D=U(.646,0,-.314,.727,.952),se=U(.732,.801,.077,.837,1.084),Y=U(.692,-.826,-.18,.744,1.02),re=U(.98,-.16,-.558,.937,1.17);d.push(G,ae,ce,ae,D,ce,ae,se,D,D,Y,ce,se,re,D,D,re,Y)}}return a}function ll(){let{pin:t,idx:e,batch:o}=Xr(),n=ft(6512),a=[.283,.178,.076];function i(d,h,f,c,x,p,r,s){let l=co(d,h,f),k=co(c,x,p),z=k.clone().sub(l),u=Es(z.clone().normalize()),m=O=>l.clone().addScaledVector(z,O).add(Mo(s,.031*L(Ne*O),.111*L(Ne*O)*r)),v=(O,W,b,y,V,B)=>{let g=W.clone().cross(b).normalize();g.y<0&&g.negate();let C=y*n(.146,.252),H=n(-1,1),J=n(-.52,.468),S=(F,U)=>{let G=L(Ne*F),ae=V*1.49*Math.pow(G,.531)*(1.157-F*.419),ce=O.clone().addScaledVector(W,y*F).addScaledVector(b,U*ae).addScaledVector(g,C*G+(.323*Math.abs(U)+J*U*F)*ae),D=g.clone().addScaledVector(W,.649*(2*F-1)).addScaledVector(b,-.373*U).normalize(),se=(.769+.252*F)*(U?1.049:.936);return t(ce,D,B.map(Y=>Y*se),1.29,.147+F*.823,U,H)},P=S(0,0);for(let F=1;F<=2;F++){let U=F/3,G=S(U,-1),ae=S(U,0),ce=S(U,1);F===1?e.push(P,ae,G,P,ce,ae):e.push(P-1,P,ae,ae,G,P-1,P,P+1,ce,ce,ae,P),P=ae}let T=S(1,0);e.push(P-1,P,T,P,P+1,T)},w=l;for(let O=0;O<9;O++){let W=m((O+1)/9);if(xn({pin:t,idx:e},w,W,r*(.011-94e-5*O),r*(.011-94e-5*(O+1)),a,3),O){let b=O%2===0?-1:1,y=O===8?W:w.clone().lerp(W,n(.13,.89)),B=W.clone().sub(w).normalize().multiplyScalar(n(.38,.78)).addScaledVector(u,O===8?.035:n(.652,1.1)*b);B.y+=n(-.746,.3),B.normalize();let g=Es(B);g.applyAxisAngle(B,n(-.587,.616));let C=n(.91,1.198),H=r*n(.178,.276)*(1-.256*(O/9)**2);v(y,B,g,H,H*n(.232,.344),[.354*C,.446*C,.102*C])}w=W}}return i(0,0,0,.684,-.119,.117,.893,.44),i(.223,.048,.041,.593,-.361,-.268,1,1.33),i(.376,.033,.065,.514,-.279,.557,.913,2.7),{batch:o}}function cl(t,e,o){let n=ft(9628);function a(h){return h.z<-5.064&&h.x>-5.52&&(h.x=-5.52+.427*Math.tanh((h.x+5.52)/.427)),h}function i(h,f,c,x=1){let p=h,r=f.length;for(let s=0;s<r;s++){let l=s/r,k=(s+1)/r,z=a(co(...f[s]));xn(e,p,z,.874*c*(1.071-l),.874*c*(1.071-k),Rn,7);let u=s===0?1:s===1?3:6,m=z.clone().sub(p).normalize(),v=Math.atan2(-m.z,m.x);for(let w=0;w<u;w++){let B=function(g,C,H){if(g.x>-6.314&&g.z<-4.375){let S=C-.268915,P=(-4.997-g.x)/H;if(.531+.527*$(S)>P){let T=Math.acos(ie((P-.531)/.527,-1,1));C=.268915+(L(S)<0?-1:1)*(T+.11*(Ne-T))}}let J=H*n(.635,1.334);o.push({p:g,s:H,h:J,twig:!0,cs:$(C),sn:L(C),sun:n(.648,1),sky:n(.61,1),dye:n(.647,1.064),reach:new Vt.Sphere(g,.939*pe(H,J)+.082)})},O=p.clone().lerp(z,ie((.614+w)/u)),W=v+((w+s)%2?.97:-.97)+n(-.44,.51),b=a(O.clone().add(Mo(W+1.571,n(.247,.69),n(-.11,.26)))),y=a(O.clone().lerp(b,.486).add(Mo(W,.087,.065)));xn(e,O,y,.013,.0087,Rn,5),xn(e,y,b,.0087,.004,Rn,5);let V=n(.759,1.162)*x*.749;B(b,W+n(-.741,.71),V),w%4!==1&&B(y,W+(s%2?1:-1)*1.33,V*n(.748,1.25))}p=z}return p}i(t[2](.461),[[-7.259,2.497,1.331],[-6.985,2.471,.823],[-6.482,2.474,.29],[-6.173,2.647,-.223]],.076,.832),i(t[2](.659),[[-7.255,3.872,.354],[-6.963,4.094,-.534],[-6.473,4.325,-1.37],[-6.095,4.441,-2.118],[-5.467,4.217,-2.639]],.107,1.107),i(t[0](.701),[[-6.5681,3.5891,-8.2681],[-6.1448,3.8018,-7.5239],[-5.7093,3.7813,-6.3971],[-5.623,3.748,-5.528]],.078,.9828),i(t[1](.692),[[-8.857,2.042,-3.116],[-8.219,2.216,-2.551],[-7.755,2.65,-2.379]],.064,.716),i(t[6](.591),[[-7.5669,2.7748,10.3292],[-6.8927,2.983,10.9123],[-7.0066,3.8881,11.5525],[-6.968,4.296,11.981]],.074,.7834),i(t[2](.542),[[-7.117,3.146,.37],[-6.771,3.669,-.486],[-6.337,3.742,-1.364],[-6.19,3.804,-2.183]],.084,.898),i(t[2](.487),[[-7.553,2.818,.167],[-7.6,2.961,-.784],[-7.193,3.064,-1.52],[-7.238,3.284,-2.453],[-6.713,3.417,-2.918]],.073,.837),i(t[2](.465),[[-7.117,2.896,1.605],[-6.475,3.277,1.418],[-6.279,3.931,.917],[-5.799,3.817,.176]],.068,.746),i(t[1](.694),[[-9.2282,2.4889,-3.4504],[-8.9475,2.7748,-4.2114],[-8.3828,2.8852,-4.7738],[-7.6288,2.8137,-4.7103],[-7.188,2.66,-5.406]],.076,.7291),i(t[0](.752),[[-6.6799,3.5784,-7.7185],[-6.5825,4.3362,-7.0012],[-5.7866,4.9301,-6.0839],[-4.819,4.799,-5.879]],.061,1.0134),i(t[6](.791),[[-7.457,3.376,9.935],[-7.218,3.924,10.783],[-6.871,4.13,11.408],[-6.274,4.235,12.582]],.064,1.189),i(t[6](.397),[[-7.49,2.0287,10.3552],[-7.19,2.3231,10.6551],[-6.7947,2.5705,11.3448],[-6.545,3,11.995]],.092,.9086),i(t[0](.37),[[-6.953,2.45,-8.328],[-6.393,2.39,-8.138],[-5.663,2.56,-7.618],[-5.251,2.18,-7.318]],.068,.473),i(t[0](.513),[[-6.8058,3.3812,-8.1587],[-6.7501,3.5394,-7.6517],[-6.2936,3.7946,-6.8527],[-6.0051,3.4278,-6.2603],[-5.452,3.401,-5.758]],.058,.439),i(t[0](.451),[[-6.8862,3.1583,-7.9766],[-6.2773,3.4189,-7.5097],[-5.8549,3.6969,-7.0128],[-5.589,3.6752,-6.2676],[-5.181,3.525,-5.91]],.082,.5048),i(t[0](.456),[[-7.031,2.94,-9.331],[-6.613,3.027,-9.597],[-6.032,3.53,-9.421],[-5.527,3.516,-8.913],[-5.331,3.235,-8.576]],.074,.619),i(t[0](.382),[[-6.89,2.489,-8.422],[-6.941,2.524,-7.877],[-7.01,2.438,-7.297],[-6.746,2.481,-6.778]],.066,.488),i(t[1](.686),[[-8.7626,2.2897,-3.5032],[-8.2272,2.585,-4.0625],[-7.7457,3.1739,-4.3719],[-7.1896,3.2698,-4.2301],[-6.559,3.1877,-3.705]],.063,.4953),i(t[0](.503),[[-6.726,3.114,-8.829],[-6.206,3.485,-9.115],[-5.514,3.652,-8.663],[-5.115,3.888,-8.183]],.072,.551),i(t[0](.462),[[-7.128,2.828,-8.65],[-6.568,3.081,-8.688],[-5.934,2.996,-8.414],[-5.521,2.589,-7.868]],.061,.428);let d=i(t[1](.733),[[-8.2059,2.2507,-3.387],[-7.5964,2.5143,-3.7233],[-7.1464,2.8286,-4.1725],[-6.4587,3.1492,-4.2995],[-5.919,3.516,-3.915]],.077,.8245);i(t[0](.285),[[-7.126,1.896,-8.351],[-6.586,1.99,-7.764],[-6.097,2.236,-7.38],[-5.505,2.365,-6.99],[-5.044,2.254,-6.441]],.057,.841),i(t[1](.631),[[-8.492,3.095,-5.917],[-7.907,3.236,-5.52],[-7.419,3.167,-5.18],[-7.173,3.014,-4.701]],.067,.9018),i(t[1](.586),[[-8.315,2.859,-6.217],[-7.776,2.735,-6.16],[-7.334,2.759,-5.966],[-6.906,2.76,-5.622]],.071,.5341);{let h=d,f=co(-5.656,3.408,-4.201),c=co(-5.387,3.08,-4.315);xn(e,h,f,.007,.011,Rn,5),xn(e,f,c,.011,.005,Rn,5);let x=1.11,p=1.32,r=.632;o.push({p:c,s:x,h:p,twig:!0,cs:$(r),sn:L(r),sun:.85,sky:.763,dye:.913,reach:new Vt.Sphere(c,.939*pe(x,p)+.082)})}}function ul(t,e){let o=Xr(),n=[],a=ft(50132),i=[],d=[],h=[],f=(l,k)=>l.map(z=>z*k);function c(l,k,z,u,m){xn(o,l,k,z,u,f(Rn,a(.869,1.082)),m)}for(let l of t){let{x:k,z,y:u,h:m,w:v,a:w}=l,O=a(-1,1),W=g=>co(k+v*g*(.35*O+.118*$(9*g)),u+m*3.76*g,z+v*(g*.169+L(g*7.92)*.069));h.push(W);let b=[],y=l.y>=-.127&&m>.615;if(y)for(let g=0;g<9;g++)c(W(g/9),W((g+1)/9),v*(.192-.017*g),v*(.179-.017*g),8);let V=y?13:9;for(let g=0;g<V;g++){let C=w+g*Vi+a(-.26,.213),H=g/(V-1),J=a(1.096,1.535)*v*(1.096-.851*H*H),S=W(.385+.56*H).add(Mo(C,J,m*(.914+.22*H+a(-.392,.288)))),P=W(.322+.426*H),T=P.clone().lerp(S,.497).add(Mo(C+.945,a(.043,.201),a(-.216,.197))),F=T.clone().lerp(S,.59).add(Mo(C-1.62,.073,.037));y&&(c(P,T,v*.087,v*.057,6),c(T,F,v*.061,v*.04,5),c(F,S,v*.045,v*.011,5));let U=a(.813,1.218)*l.shade*(l.edge?1.25:1);for(let G=0;G<3;G++){let ae=G===0?0:G===1?-1:1,ce=ae?T:F,se=ae?(ae?F:S).clone().add(Mo(C+ae*a(.93,1.63),a(.348,.736)*v,a(-.428,.247)*m)):S;if(y&&ae){let E=ce.clone().lerp(se,.62).add(Mo(C+2.27*ae,.067,-.093));c(ce,E,v*.037,v*.026,4),c(E,se,v*.029,.008,4)}let Y=a(.442,.783)*(ae?.894:1)*(l.loft??1),re=m*Y*a(.661,1.019),fe=v*Y*a(.861,1.174),le=a(0,Ee),Q={p:se,s:fe,h:re,sn:L(le),cs:$(le),dye:U*a(.859,1.074),reach:new Vt.Sphere(se,pe(re,fe)*1.126+.077)};n.push(Q),b.push(Q)}}let B=new Vt.Sphere().makeEmpty();for(let g of b)B.union(g.reach);i.push({brush:b,extent:B})}cl(h,o,d);let x=co(),p=n.concat(d),r=new Map;function s(l,k){let z=l+","+k;return r.has(z)||r.set(z,[]),r.get(z)}for(let l of p){let k=Ae(l.p.x/4),z=Ae(l.p.z/4);for(let u=k-1;u<=k+1;u++)for(let m=z-1;m<=z+1;m++)s(u,m).push(l)}for(let l of p){let k=0,z=0;for(let u of s(Ae(l.p.x/4),Ae(l.p.z/4))){if(l===u)continue;let m=u.p.y-l.p.y;if(m<-.92||m>3.94)continue;x.subVectors(u.p,l.p);let v=x.lengthSq();if(v>14.37)continue;let w=x.dot(e),O=u.twig?u.s*.286:u.s;if(w>.047){let b=O+(l.twig?.112:.28)*l.s+.167*w,y=(v-w*w)/(b*b);y<2.21&&(k+=.853*pe(0,1-y*.662)**2)}let W=O*O;z+=W/(W+v+(l.twig?.124:1.32)*l.s*l.s)*K(-.68,.865,m)}l.sky=.168+.832*Jt(-.408*z),l.sun=l.twig?l.sun*(.151+.849*Jt(-1.189*k)):Jt(-2.164*k)}return{clumps:n,clusters:i,forks:o,grafts:d}}function ji(t,e){let{clumps:o,clusters:n,forks:a,grafts:i}=ul(t.tree,e.sun),d=new Vt.ShaderMaterial({uniforms:e.uniforms,vertexShader:sl,fragmentShader:rl,side:Vt.DoubleSide,blending:Vt.NoBlending}),h=new Vt.Group;function f(l,k){let z=new Vt.Mesh(l.batch(k),d);z.frustumCulled=!1,z.renderOrder=8,h.add(z);let u=new Array(k),m=!1,v=W=>{let b=z.geometry.instanceCount++;if(u[b]===W)return;u[b]=W,m=!0;let{p:y,s:V,h:B,cs:g,sn:C,sun:H,sky:J,dye:S}=W,{origin:P,volume:T,exposure:F}=z.geometry.attributes;P.setXYZW(b,y.x,y.y,y.z,1),T.setXYZW(b,V,B,g,C),F.setXYZW(b,H,J,S,0)},w=()=>z.geometry.instanceCount=0,O=()=>{let W=z.geometry.instanceCount;if(z.visible=W>0,!!m&&(m=!1,W))for(let b of["origin","volume","exposure"]){let y=z.geometry.attributes[b];y.clearUpdateRanges(),y.addUpdateRange(0,W*4),y.needsUpdate=!0}};return w(),{mesh:z,add:v,reset:w,show:O}}let c=f(a,1);c.add({p:co(),s:1,h:1,cs:1,sn:0,sun:.23,sky:.4,dye:1}),c.show();let x=f(Zi(31,10,7),o.length),p=f(ll(),i.length),r=f(Zi(13,10,7),o.length);function s(l,k){let z=l.position;x.reset(),r.reset(),p.reset();for(let u of i)k.intersectsSphere(u.reach)&&p.add(u);for(let u of n)if(k.intersectsSphere(u.extent))for(let m of u.brush){if(!k.intersectsSphere(m.reach))continue;(z.distanceToSquared(m.p)<312*m.s*m.h?x:r).add(m)}x.show(),r.show(),p.show(),c.mesh.visible=x.mesh.visible||r.mesh.visible||p.mesh.visible}return{root:h,frame:s,clumps:o,layers:[c,x,r,p]}}var Oi=[-1,1].flatMap(t=>[[t*1.226,9.164,.562,.339,"hosta"],[t*1.905,9.197,.584,.548,"box"],[t*2.559,9.118,.643,.4,"salvia"],[t*3.207,5.331,.526,.367,t<0?"hosta":"salvia"]]),Jn=["hosta","ground","plume","foxglove","salvia","fern","allium","bush","climbing","ivy","topiary","hedge","may"];function Ci(t=13758){let e=ft(t),o=r=>r[Math.floor(e(0,r.length))],n=Object.fromEntries([...Jn,"tree"].map(r=>[r,[]]));function a(r,s,l,k=1,z=k,u=-.037,m=e(0,Ee),v=0,w=1){let O=e(-1,1),W=e(.841,1.165);r==="ivy"&&(u+=1.722*(1-z)),n[r].push({x:s,z:l,y:u,w:k,h:z,a:m,seed:O,shade:W,variant:v,pad:w})}let i=(r,s)=>Math.hypot(r+1.6,s-3.645);for(let r of[-1,1]){let s=r<0?Ne*.5:-Ne*.5;for(let l=0;l<25;l++){let k=-4.291+l*.377+e(-.119,.106),z=r<0,u=pe(0,Math.abs(k)-3.129),m=o(z?["ground","ground","hosta","ground","salvia","fern"]:["fern","hosta","hosta","plume","ground","ground"]),v=m==="ground"?e(.759,1.43):e(.572,.992);a(m,r*e(3.695,3.795),k,v,v),(m!=="ground"||e()<.51)&&a("ground",r*e(3.731,4.031),k+.202,e(.734,1.38));let w=k+e(-.119,.192),O=o(z?["salvia","salvia","bush","bush","plume","fern","ground"]:["fern","bush","bush","allium","allium","salvia","hosta"]),W=e(.924,1.41);if(a(O,r*e(4.002,4.281),w,W,W,-.033,e(0,Ee),O==="bush"&&(!z||e()<.37)?1:0),l%2===1&&Math.abs(w)<4.2){let b=z?e(.73,1):e(.686,1.026),y=z?2:e()<.69?1:2;for(let V=0;V<y;V++){let B=r*e(4.472,4.816),g=V?b*e(.683,.924):Math.min(1.046,b*1.129);a("foxglove",B,w+(V?.256:0),e(.82,1.14),g,-.034,s+e(-1.56,1.13),e()<.376?1:0)}}else a(o(["hosta","fern","salvia","ground"]),r*e(4.422,4.766),k,e(1,1.46));a("ground",r*e(4.279,4.767),w+.08,e(1.21,1.76))}a("climbing",r*4.638,-5.169,1,.961,-.031,-.14*r,1),a("climbing",r*4.723,-5.21,.83,.898,-.004,-r*.369,.939),a("bush",r*4.492,-4.879,1.398,1.521,-.013,-r*.37,1);for(let l=0;l<4;l++)a("ground",r*e(4.359,4.81),e(-5.113,-4.61),e(.972,1.487))}let d=["salvia","bush","plume","salvia","bush","hosta","plume","allium","bush","plume","salvia","plume","bush","salvia","salvia","plume","bush","salvia","plume"];for(let r=0;r<d.length;r++){let s=d[r],l=(r-9)*.371+e(-.062,.062),k=s==="bush"?e(.843,1.02):s==="salvia"?e(.657,.923):s==="allium"?.741:e(.862,1.31);a(s,l,e(-4.36,-4.066),e(.786,1.187),k),e()<.5&&a(s,l+.183,e(-4.37,-3.98),e(.624,.936),.727*k);let z=o(["hosta","ground","ground","ground","ground","ground","fern"]);a(z,l+.063,e(-3.949,-3.817),e(.684,1.014),z==="ground"?e(.72,1.311):e(.45,.792)),a("ground",l-.115,e(-4.14,-3.881),e(.832,1.114)),a("ground",l+.112,e(-4.371,-4.188),e(.887,1.33))}for(let r=0;r<21;r++){let s=(r-10)*.331+e(-.057,.057);for(let l=0;l<3;l++){let k=3.839+.382*l+e(-.077,.075),z=.13+.87*K(.19,1.228,i(s,k)),u=l===0?"ground":o(["ground","hosta","ground","fern","ground","ground","salvia","plume","bush"]),m={ground:1.29,plume:.79,fern:.473,hosta:.828,salvia:.58,bush:.632}[u]*e(.613,1.074)*z;a(u,s+e(-.092,.092),k,e(.673,1.027),m),l!==0&&a("ground",s+e(.054,.183),k-.113,e(.714,1.194),z*e(.773,1.207))}}for(let[r,s,l,k,z]of Oi){let u=.021+.884*k;z==="box"?a("topiary",r,s,1,.96,u):a(z,r,s,l*(z==="hosta"?2.422:2.082),e(1.109,1.448),u),z==="salvia"&&a("hosta",r,s,l*2.216,.96,u),z==="hosta"&&a("salvia",r,s+.06,.834,.921,u)}for(let r=0;r<17;r++){let s=-4.931+r*.981;a("hedge",5.538,s,e(.995,1.047),e(.765,.833),1.683,-Ne/2),r!==0&&a("ivy",5.018,s+e(-.165,.15),e(.893,1.223),e(.673,1.009),0,-Ne/2+e(-.03,.023))}for(let r=0;r<=10;r++)a("hedge",r*.984-4.92,11.438,1.063,e(1.249,1.363),1.89,Ne);for(let r=0;r<6;r++){let s=[-4.13,-2.97,-1.145,1.09,2.93,4.176][r],l=[.598,.803,.742,.72,.808,.583];a("climbing",s,10.693,e(.873,1.133),l[r],-.027,Ne+e(-.113,.114),e(.19,.515)),a("climbing",s+.487,10.717,e(.867,1.126),l[r]*.9,-.021,Ne+e(-.242,.231),e(.15,.73))}for(let r=0;r<23;r++){let s=-4.78+.431*r;a(o(["bush","salvia","foxglove","fern","ground","hosta"]),s,e(9.986,10.311),e(1.12,1.742),e(.824,1.265)),a("ground",s+e(-.139,.117),e(10.213,10.586),e(1.227,1.973)),a("fern",s+e(-.158,.107),e(9.808,10.061),e(.734,1.672),e(.775,1.65))}for(let r=0;r<=7;r++)a("tree",-e(6.918,8.35),-6.081+r*2.598,e(.89,1.364),e(.841,1.315),0);for(let r=0;r<=4;r++)a("tree",-6.743+r*3.725,e(13.729,16.844),e(.816,1.281),[.813,.716,.737,.821,.989][r],0);for(let r=0;r<4;r++)a("tree",e(7.58,9.91),e(9.93,14.46),e(.769,1.145),e(.667,.925),0);e=ft(t^2855395808);for(let r=0;r<59;r++){let s=r*.118-3.424;a("ground",s,e(-4.136,-3.811),e(1.002,1.563),e(.871,1.437));let l=e(3.845,4.541);a("ground",s,l,e(1.171,1.558),(.26+.74*K(.036,.657,i(s,l)))*e(1.002,1.451))}for(let r=0;r<77;r++){let s=-4.924+r*.128;a("ground",s,e(9.794,10.487),e(1.239,2),e(1.416,2.438));for(let l of[-1,1]){let k=-4.421+r*.119;a("ground",l*e(3.779,4.126),k,e(1.123,1.584),e(1.124,1.992)),a("ground",l*e(4.214,4.782),k,e(1.457,2.081),e(1.282,2.397))}}for(let r=0;r<10;r++){let s=r*1.982-6.16;a("tree",-e(9.016,10.714),s,1.347,e(.568,.895),-.856),a("hedge",-6.351,s+.219,1.934,e(.617,1.089),1.07,Ne/2),a("hedge",-6.309,s+.217,1.994,2.135,-.055,Ne/2)}for(let r of n.tree)r.x<0&&r.z<-.9&&(r.y===0?(r.w*=.768,r.z<-5?r.z-=1.732:(r.z+=1.62,r.h*=1.368)):r.y-=.535);e=ft(t^3598363579);for(let r=0;r<5;r++)a("tree",-e(8.638,9.775),e(-9.685,-4.981),e(.587,.884),e(.312,.492),e(-.116,.243));Object.assign(n.tree[0],{z:-8.897,x:-7.436,h:1.496,w:.689}),Object.assign(n.tree[1],{z:-6.155,x:-8.919,w:.924,h:1.304}),Object.assign(n.tree[2],{z:2.029,x:-7.728,w:.913,h:1.359}),Object.assign(n.tree[3],{z:3.718,x:-9.81,w:.935,h:1.02}),Object.assign(n.tree[6],{x:-7.448,z:9.43,h:1.48,w:.715}),Object.assign(n.tree[7],{x:-8.124,z:13.36,h:1.436,w:.832});for(let r of[0,6,7])n.tree[r].loft=.561;n.tree[1].loft=.618;for(let r of n.hedge)r.x<-5.99&&r.z<-.9&&(r.y-=.42);for(let[r,s,l,k,z]of[[-8.816,-.021,-11.417,.618,1.313],[-10.806,-.137,-12.27,.581,1.472],[-10.524,.696,-8.749,.578,1.075]])a("tree",r,l,z,k,s),n.tree[n.tree.length-1].edge=!0;Object.assign(n.tree[29],{x:-9.421,y:.231,z:-7.441,h:.464,w:.876}),Object.assign(n.tree[30],{x:-9.432,y:.398,z:-8.435,h:.471,w:.929}),Object.assign(n.tree[8],{x:-6.11,y:0,z:15.15,h:.921,w:.843}),Object.assign(n.tree[9],{x:-4.854,y:0,z:16.031,h:1.032,w:.874}),Object.assign(n.tree[10],{x:.085,y:0,z:16.283,h:.939,w:.967}),Object.assign(n.tree[11],{x:4.52,y:0,z:15.697,h:.794,w:.744}),Object.assign(n.tree[12],{x:8.644,y:0,z:15.573,h:1.067,w:.861}),Object.assign(n.tree[13],{x:8.621,y:0,z:13.311,h:.835,w:.8568}),Object.assign(n.tree[14],{x:8.414,y:0,z:14.255,h:.787,w:.7784}),Object.assign(n.tree[15],{x:9.77,y:0,z:10.412,h:.822,w:.9853}),Object.assign(n.tree[16],{x:9.579,y:0,z:12.698,h:.894,w:.8715}),Object.assign(n.tree[26],{x:-9.773,y:-.624,z:14.067,h:.797,w:.881}),e=ft(t^213226);for(let[r,s,l,k,z]of Oi)if(z!=="box")for(let u=0;u<3;u++){let m=2.094*u+e(-.334,.382);a("ground",r+.174*l*L(m),s+.174*l*$(m),e(.699,.9)*l,e(.451,.616),.022+k*.885)}e=ft(t^741343);for(let[r,s]of[[-3.122,-4.043],[-2.367,-3.928],[-1.299,-3.92],[-.571,-4.157],[.274,-4.047],[1.317,-3.911],[2.306,-3.966],[3.173,-3.951]])a("may",r,s,e(.856,1.109),e(.926,1.148),-.024,e(-.693,.524));for(let r of n.plume)r.z<-3.66&&Math.abs(r.x)<3.579&&(r.h=Le(r.h,1.042));for(let r of n.salvia)r.z<-3.65&&Math.abs(r.x)<3.556&&(r.h=Le(1.012,r.h*1.167));e=ft(t^3817329);for(let r of n.ivy)r.variant=e(-.216,.243),r.w*=e(.93,1.147),r.z>2.126&&r.z<2.93&&(r.variant=.143),r.z>10.064&&(r.variant=-.34);for(let[r,s,l]of[[-4.634,.18,.617],[-2.596,-.149,.388],[-.613,.175,.96],[1.626,-.27,.485],[3.31,.133,.91],[5.357,-.312,.734],[6.483,.242,.467],[9.262,-.183,.81]])a("ivy",4.994,r,e(.831,.92),l,0,-Ne*.5+e(-.022,.024),s);let h=n.climbing.filter(r=>r.z>10);[[-4.206,.546,.085],[-3.716,.678,.062],[-3.291,.827,.077],[-2.062,.795,-.047],[-1.887,.721,.053],[-1.119,.636,-.022],[.704,.691,.062],[1.752,.725,-.078],[2.18,.599,.057],[2.751,.795,.051],[3.629,.864,-.04],[4.183,.625,-.038]].forEach(([r,s,l],k)=>{Object.assign(h[k],{x:r,h:s,cane:l,variant:e(.252,.647)})});for(let r of n.foxglove)r.z>9.7&&we(r.x)<.667&&(r.x+=Math.sign(r.x)*1.574,r.h*=.857);for(let r of[-1,1]){let s=r<0?Ne*.5:-Ne*.5;for(let l=0;l<5;l++)a("hosta",r*(2.736+l*.242),e(4.565,4.753),e(.798,1.228),e(.697,.921)),a("ground",r*(3.436+l*.334),e(4.587,4.782),e(1.281,1.956),e(1.437,1.965));for(let[l,k,z,u,m,v]of[[3.66,4.627,"salvia",1.332,1.12,0],[3.875,4.219,"fern",1.126,1.187,0],[3.584,4.177,"bush",.893,1.29,1],[4.231,4.54,"foxglove",1.178,.967,r<0?0:1],[4.723,4.746,"foxglove",.942,1.032,r<0?.91:0],[4.55,4.293,"foxglove",.871,.768,0],[4.153,4.559,"fern",1.341,1.386,0],[3.723,3.691,"may",1.051,1.092,0],[4.017,3.809,"bush",1.134,1.554,.891]])a(z,r*l,k,u,m,-.031,s+e(-.628,.792),v);for(let l=0;l<8;l++)a("salvia",r*e(2.274,4.831),e(9.832,10.291),e(1.253,1.632),e(1.219,1.965))}for(let r of n.salvia)r.z<-3.64&&we(r.x)<3.51&&(r.h=Le(r.h,.964));for(let r of n.plume)r.z>3.64&&we(r.x)<3.51&&(r.h=Le(r.h,.759));for(let r of n.foxglove)r.h=Le(r.h,1.047);for(let r of n.hedge)r.x>5.24&&r.z<10.494&&(r.h=Le(.808,r.h),r.x+=.021*r.seed-.024),(r.x>5.24||r.z>10.97)&&(r.seed>.13&&(r.a+=Ne),r.w*=1+.049*r.seed,r.a+=.032*L(8.138*r.z+11.032*r.x));for(let r of["ground","plume","hosta","fern","salvia","bush"])for(let s of n[r]){if(we(s.x)>3.51||s.z<3.65||s.z>4.836)continue;let l=1-K(3.765,4.173,s.z);s.h*=1-(.472+(.767-.472)*l),s.w*=1-.12*l}e=ft(t^57243);for(let r of[-1,1])for(let s=0;s<49;s++){let l=3.624+e(-.021,.063),k=-3.539+s*.145+e(-.046,.038);a("ground",r*l,k,e(.614,.964),e(.681,1.589))}let f=n.foxglove,c=f.filter(r=>r.x<-4.1&&r.z<-.363);for(let[r,s,l,k,z,u,m]of[[0,-4.396,-3.369,1.046,.948,.826,1.587],[1,-4.374,-3.729,.943,.885,.101,.582],[2,-4.357,-4.117,.944,.878,0,.261],[3,-4.834,-2.814,.572,.934,0,.697],[4,-4.716,-2.074,.778,1.033,.075,1.976],[5,-4.528,-1.808,.575,.91,.934,.914]])c[r]&&Object.assign(c[r],{x:s,z:l,h:k,w:z,variant:u,a:m});for(let r of n.bush)r.x<-4.1&&r.z<-2.012&&r.z>-4.659&&(r.h*=.684,r.w*=.826,r.variant=.346);for(let r of n.may)r.z<0&&(r.h*=.494,r.w*=.494,r.shade*=.79);for(let r of["plume","salvia","bush"])for(let s of n[r])we(s.x)<3.53&&s.z<-3.65&&(r==="bush"&&(s.h=Le(1.154,s.h*1.517),s.a*=.251,s.w*=1.306,s.variant=.042),r==="plume"&&(s.h=pe(.806,Le(1.055,s.h)),s.shade*=1.076),r==="salvia"&&(s.h=pe(.832,Le(.963,s.h*1.236)),s.w*=1.176));let x=n.plume.find(r=>r.x<-4.1&&r.z<-3);x&&Object.assign(x,{x:-3.856,z:-3.819,w:1.091,h:1.087}),e=ft(t^840786);for(let r of[-1.652,-.813,-.112,.576,1.292,1.737,2.577,3.246])a("salvia",r,-4.284+e(-.137,.122),e(.977,1.23),e(.882,.96));for(let r of n.climbing)if(r.z<0){let s=Math.sign(r.x),l=r.h<.948;r.x=s*(l?4.697:4.636),r.a=-s*(l?.833:.479),r.cane=s*(l?.008:-.008),r.w*=l?.902:.948,r.shade*=.867,r.h=l?.801:.955}n.foxglove=f.filter(r=>r.x<0||r.z>-3.056),n.allium=n.allium.filter(r=>r.z<1.76||r.z>4.266);for(let r of n.allium)r.x>3.5&&(r.z<-2.577&&Object.assign(r,{x:4.427,z:-2.147,w:1.099,h:1.146}),r.z>1.2&&r.z<1.76&&Object.assign(r,{x:4.239,z:1.238,h:1.291,w:1.299}));let p=f.filter(r=>r.x>3.5&&r.z>1.23&&r.z<3.346);p.length===4&&(Object.assign(p[0],{x:4.768,z:1.372,h:1.026}),Object.assign(p[1],{x:4.683,z:2.651,h:.578}),Object.assign(p[2],{x:4.544,z:2.867,h:.562}),Object.assign(p[3],{x:4.408,z:3.037,h:.825})),a("fern",4.259,2.629,1.574,2.082,-.029,-1.219),a("fern",4.144,2.382,1.446,1.166,-.011,-1.497),a("fern",4.472,2.336,1.529,1.731,-.024,-2.147),a("may",4.028,1.124,1.329,1.754,-.026,-2.386),a("may",3.938,1.882,1.127,1.664,-.026,-1.321),a("salvia",4.181,3.336,1.201,1.613,-.032,.567);for(let r of n.salvia)r.z<-4.035&&r.x>.24&&r.x<.834&&(r.variant=.51,r.h=.962,r.w*=1.42);for(let r=0;r<32;r++){let s=-3.386+r*.2185;a("ground",s,-4.349+e(-.068,.033),e(1.191,1.545),e(1.893,2.47))}for(let r of[-3.207,-2.597,-1.494,-.244,.976,1.938,2.279])a("salvia",r,-4.18+e(-.207,.117),e(1.097,1.325),e(.786,.959));a("fern",4.023,1.893,1.334,1.81,-.026,-1.387);for(let r of[-1,1])a("salvia",r*4.363,-4.548,1.647,1.109,-.021,-r*.901);return n}var fl=`
attribute vec4 iRoot,iSize,iAir,skin,dye,detail;
uniform float uGust;
#ifndef SHADE
varying vec3 vP,vN,vLocal,vBindN;
varying vec4 vDye,vParams;
varying vec2 vLeaf;
#endif
void main(){
  vec3 scale=iSize.xyx;
  mat2 turn=mat2(iSize.z,-iSize.w,iSize.w,iSize.z);
  vec3 p=position*scale;
  p.xz=turn*p.xz;
  float local=position.y;
  // On the east wall each trailing stem has its own rake. The same
  // shear is applied before baking the ambient contact on the bricks.
  float slope=abs(skin.x-9.)<.1?iAir.x:0.;
  p.z+=slope*(1.724-local)*iSize.y;
  bool rose=abs(skin.x-8.)<.1;
  float cane=rose?iAir.y:0.;
  float wind=rose?.004:iAir.y;
  p.x+=cane*local*local;
  float gust=uGust*1.22+iRoot.x*1.725+iRoot.z*2.412+local;
  float wave=.782*sin(gust+.423*position.x)+.274*sin(1.783*gust+.29*iRoot.w+position.z*8.01);
  p.xz+=vec2(.86,.45)*wind*max(0.,local*abs(local))*wave;
  p+=iRoot.xyz;
  #ifndef SHADE
    vP=p;
    vLocal=position;
    vLocal.xz=turn*vLocal.xz;
    vLocal+=vec3(iRoot.x*.465,.076*iRoot.w,iRoot.z*.615);
    vec3 N=normal/max(scale,vec3(.15));
    N.xz=turn*N.xz;
    vBindN=normal;
    vBindN.xz=turn*vBindN.xz;
    N.y+=slope*N.z-2.*local*cane*N.x/iSize.y;
    vN=normalize(N);
    vec3 col=dye.rgb;
    if(abs(detail.y-49.)<.32){
      col=col*0.97100+iRoot.w*vec3(.024,.012,.003);
    }else if(abs(detail.y-44.)<.32){
      col*=mix(1.,1./iAir.z,.769)*0.92500;
    }else if(abs(detail.y-40.)<.32){
      float level=col.r;
      // Warm pink bells with deep violet in the rolled lip.
      float bell=step(.21,col.r-col.g)*step(col.g+.053,col.b);
      col*=mix(vec3(1.),vec3(.881,1.019,.938),bell);
      col=mix(col,level*vec3(1.,.969,.881),iAir.x);
    }else if(abs(detail.y-41.)<.32){
      col=mix(col,col.r*vec3(.986,.77,.28),iAir.x);
    }else if(abs(detail.y-42.)<.28&&iAir.x>.1){
      col=vec3(1.14,.841,.325)*(0.666+.493*col.b);
    }else if(abs(detail.y-45.)<.2){
      col=col*.96+.04;
    }else if(abs(detail.y-47.)<.2){
      col=mix(col,vec3(.611,.512,.361),.71*iAir.x);
    }else if(detail.y>41.5&&detail.y<43.5){
      col+=vec3(.058,.038,.037)*iRoot.w;
      if(detail.y<42.5)col=mix(col,vec3(.391,.344,.733),0.406);
    }else{
      col+=vec3(.063,.033,-.026)*iRoot.w;
    }
    if(abs(detail.y-38.)<.2&&abs(skin.x-3.)<.2)col*=vec3(1.259,1.171,.849);
    if(abs(detail.y-40.)<.2&&abs(skin.x-3.)<.2){
      col+=0.106*vec3(.87,.51,.39);
      col=mix(col,col*vec3(1.186,.985,.865),0.243);
    }
    vDye=vec4(max(col,vec3(.029))*iAir.z,dye.a);
    vParams=vec4(skin.w/255.,detail.y,iAir.w,iAir.y);
    vLeaf=detail.zw/255.;
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,pl=`
${jt}
#ifndef SHADE
varying vec3 vP,vN,vLocal,vBindN;
varying vec4 vDye,vParams;
varying vec2 vLeaf;
#endif
uniform bool uFibres;
void main(){
  if(vParams.z<1.){
    // Both grids see the same die roll at this pixel. Negative coverage
    // takes the complementary samples, including all its layers of leaves.
    float speck=texture(uFlecks,gl_FragCoord.xy/256.).r;
    if(vParams.z<0.?speck<1.+vParams.z:speck>=vParams.z)discard;
  }
  vec3 V=normalize(cameraPosition-vP),N=normalize(vN);
  vec3 tint=vDye.rgb;
  float soft=1.;
  float opacity=1.;
  float base=vParams.x;
  float tuft=step(43.5,vParams.y)*step(vParams.y,44.5);
  float shade=contact(vP,N);
  base*=mix(.617,1.,smoothstep(.009,.167,vP.y));
  vec3 n;
  if(uFibres){
    n=N;
    opacity=(.47+0.13600*tuft)*vDye.a;
    tint+=.081+0.05400*tuft;
  }else{
    float grain;
    // Select the projection in the coordinate system of the cloth.
    // Using the turned normal here would stretch a vertical leaf at
    // right angles to the wall across a single row of texels.
    vec3 bind=normalize(vBindN);
    n=normalize(N+.52*wool(vLocal,bind,grain));
    float fleck=nap(vLocal*.84,bind);
    if(vParams.y>37.5&&vParams.y<39.5){
      float side=abs(2.*vLeaf.x-1.);
      float t=vLeaf.y;
      float crossVein=t-side*(.149+.171*t);
      float blade=abs(fract(crossVein*6.52)-.5);
      float width=length(fwidth(vLeaf.xy));
      float vein=(1.-smoothstep(.018,.112,blade))*(1.-smoothstep(.064,.312,width));
      tint+=(.013+.019*grain)*(vein*2.-1.)+vec3(.058,.057,.033)*(1.-smoothstep(.0,.119+width,side));
      if(vParams.y>38.5){
        float edge=side+.057*grain+.061*sin(53.*t+vLeaf.x*4.)+.074*vein;
        float border=smoothstep(.737-width,.84+width,edge);
        tint=mix(tint,vec3(.916,.913,.746),border);
      }
    }
    if(abs(vParams.y-49.)<.4){
      // A pale branching rib on the raised side of the fold.
      vec2 p=vec2(abs(vLeaf.x-.5),vLeaf.y-.309);
      float lateral=min(abs(.911*p.y-.327*p.x),abs(.59*p.y+.751*p.x));
      float stem=min(p.x,lateral+.118*p.x);
      float width=length(fwidth(vLeaf.xy));
      float vein=1.-smoothstep(.006,.023+min(.046,width),stem);
      tint+=vec3(.134,.159,.029)*vein*(1.-smoothstep(.096,.326,width));
    }
    if(tuft>.5){
      // Keep the wool continuous along the full wall. Project the nap
      // in three planes so a sheared end looks as full as its crown.
      vec3 w=N*N;
      vec3 p=vP*.387;
      vec3 card=texture(uPress,p.zy,-.32).rgb*w.x+texture(uPress,p.zx,-.32).rgb*w.y+
          texture(uPress,p.xy,-.32).rgb*w.z-vec3(.452,.463,.47);
      vec3 q=vP*.158+.031*card;
      vec3 crown=texture(uPress,q.zy,-.22).rgb*w.x+texture(uPress,q.zx,-.22).rgb*w.y+
          texture(uPress,q.xy,-.22).rgb*w.z-vec3(.452,.463,.47);
      float tidy=mix(card.r,card.g,.552);
      float curl=.546*tidy+.226*card.b+.429*crown.g+.147*crown.b+.427*fleck;
      float tuftLight=.527*curl+.091*max(0.,tidy)+.237*max(-.081,-fleck);
      tint*=1.+.18*grain+.479*crown.r;
      tint+=vec3(1.,.963,.721)*tuftLight;
      n=normalize(n+.66*(card.grb-.214*crown));
    }
    tint=tint*(1.+.319*grain)+(.276+.141*tint)*fleck;
  }
  vec3 result=lit(vP,n,N,V,tint,base,.842,shade);
  float day=1.-uDusk;
  if(abs(vParams.y-42.)<.28)result+=vec3(.453,.479,.955)*0.056*(day*.678+.322)*(.641+.352*base);
  if(abs(vParams.y-45.)<.2)result=mix(result,tint*(.913-.227*uDusk),.442);
  if(abs(vParams.y-40.)<.22){
    float aloft=smoothstep(.376,1.237,vP.y);
    float edge=clamp(.9-abs(dot(V,N)),0.,1.);
    result+=edge*vec3(.935,.717,.427)*day*aloft*0.242;
    result=mix(result,tint*(.581+.223*base),day*aloft*0.248);
  }
  if(abs(vParams.y-46.)<.1){
    float back=max(.0,dot(-V,uSun));
    vec3 light=tint*(.572+.18*shade)+vec3(.457,.319,.176)*max(N.y,.0);
    result+=light*(.124+.163*back)*(.547+.627*base);
    result+=vec3(.347,.262,.122)*(.28+.7*shade)*smoothstep(.14,.471,vP.y)*(.334-.116*uDusk);
  }
  if(tuft>.5&&vP.y>1.68&&vP.x>4.968&&vP.z<10.934){
    float gold=smoothstep(1.906,2.164,vP.y)*(.363+.637*max(0.,N.y));
    float pile=nap(vLocal*.613,N);
    result*=0.78600+0.10400*pile;
    result+=vec3(1.066,.943,.682)*gold*0.08700*(.716+.382*pile)*(1.-.94*uDusk);
    result+=vec3(.716,.821,.516)*0.02200*(.514+.46*uDusk)*(.63+.37*base);
  }
  float shone=clamp(.437-dot(n,uSun),0.,1.);
  float litThrough=pow(max(dot(-V,uSun),.0),2.)*shone;
  result+=shade*litThrough*(vec3(.241,.191,.056)+.39*tint)*(.94-.83*uDusk);
  result+=evening(-V)*(.552*smoothstep(.934,3.41,vP.y)+.136*smoothstep(.461,1.212,vP.y)*smoothstep(4.137,4.748,-vP.x));
  gl_FragColor=vec4(grade(result),opacity);
}`;function Qs(t,e){let o=t.attributes.skin.array,n=t.index.array,a=new Uint32Array(Jn.length),i=new Uint8Array(Jn.length);for(let h=0;h<n.length;h+=e){let f=o[n[h]*4];a[f]+=e;for(let c=0;c<e;c++)n[h+c]>=65535&&(i[f]=1)}let d=Jn.map((h,f)=>new(i[f]?Uint32Array:Uint16Array)(a[f]));a.fill(0);for(let h=0;h<n.length;h+=e){let f=o[n[h]*4],c=d[f],x=a[f];for(let p=0;p<e;p++)c[x+p]=n[h+p];a[f]+=e}return d}function _s(t,e,o){let n=new kt.InstancedBufferGeometry;Object.assign(n.attributes,t.attributes),n.setIndex(new kt.BufferAttribute(e,1)),n.boundingSphere=t.boundingSphere,n.instanceCount=o,n.userData.order=new Array(o);for(let a of["iRoot","iSize","iAir"]){let i=new kt.InstancedBufferAttribute(new Float32Array(o*4),4);i.setUsage(kt.DynamicDrawUsage),n.setAttribute(a,i)}return n}var dl=["iRoot","iSize","iAir"];async function Mi(t,e){let o=Ci(),n=(y={})=>new kt.ShaderMaterial({uniforms:{...t.uniforms,uFibres:{value:!!y.LINT}},defines:y.SHADE?{SHADE:1}:{},blending:y.LINT?kt.NormalBlending:kt.NoBlending,vertexShader:fl,fragmentShader:y.SHADE?"void main(){gl_FragColor=vec4(1.);}":pl,transparent:!!y.LINT,depthWrite:!y.LINT}),a=[n(),n({LINT:1}),n({SHADE:1})];t.prepare?.(a);let i=await jo("herbarium",1242,.203,1.078,1,{plush:!1}),d=Qs(i.garden,3),h=Qs(i.plain,3),f=Qs(i.ends,2),c=Qs(i.caster,3),x=new kt.Group,p=new kt.Group,r=ji(o,t);x.add(r.root),t.scene.add(x),t.scenery.add(p);let s=[.39,.271,.329,.732,.39,.468,.385,.444,1.42,1.09,.592,.84,.322],l=[.173,.104,.189,.584,.273,.236,.328,.259,1.309,.936,.435,.241,.182],k=[.061,.052,.084,.033,.059,.059,.068,.044,.004,.001,.009,.002,.09];function z(y,V,B,g=1){let{attributes:C,userData:H}=V.geometry;if(H.order[B]===y){C.iAir.array[B*4+3]!==Math.fround(g)&&(C.iAir.setW(B,g),H.fade=!0);return}H.order[B]=y,H.dirty=!0,C.iRoot.setXYZW(B,y.x,y.y,y.z,y.seed),C.iSize.setXYZW(B,y.w,y.h,y.cs,y.sn),C.iAir.setXYZW(B,y.variant,y.sway,y.shade,g)}function u(y){return y.frustumCulled=!1,y}let m=Jn.map((y,V)=>{let B=o[y],g=B.length,C=_s(i.plain,h[V],g),H=u(new kt.Mesh(C,a[0])),J=u(new kt.Mesh(_s(i.garden,d[V],g),a[0])),S=u(new kt.LineSegments(_s(i.ends,f[V],g),a[1])),P=u(new kt.Mesh(_s(i.caster,c[V],g),a[2]));S.renderOrder=3,x.add(H,J,S),p.add(P);let T=0;for(let F of B){let{x:U,y:G,z:ae,w:ce,h:D,a:se}=F,Y=(F.cane||0)*3.616,re=new kt.Vector3(U+Y,G+l[V]*D,ae);F.sphere=new kt.Sphere(re,s[V]*pe(ce,D)+.05+we(Y)*.7),F.cs=$(se),F.sn=L(se),F.sway=y==="climbing"?F.cane||0:k[V],z(F,P,T++)}return{key:y,clump:H,coarse:J,lint:S,caster:P,plants:B}}),v=new kt.Vector3,w=new kt.Vector3,O=new kt.Vector3;function W(y,V){if(y.visible=V>0,!V)return;let B=y.geometry;B.instanceCount=V;let g=B.userData;if(!(!g.dirty&&!g.fade)){for(let C of dl){if(!g.dirty&&C!=="iAir")continue;let H=B.attributes[C];H.clearUpdateRanges(),H.addUpdateRange(0,V*4),H.needsUpdate=!0}g.dirty=g.fade=!1}}function b(y,V){let B=y.position;r.frame(y,V);let{s:g}=e;w.set(g.x,.799,g.z);let C=v.subVectors(w,B).length();v.normalize();for(let{key:H,clump:J,coarse:S,lint:P,plants:T}of m){let F=0,U=0,G=0;for(let ae of T){let ce=ae.sphere;if(!V.intersectsSphere(ce))continue;let D=1,se=O.subVectors(ce.center,B).length(),Y=O.dot(v);if(Y<C+.32){let Q=O.addScaledVector(v,-ie(Y,0,C)).length();D=K(ce.radius*.52,ce.radius+.25,Q)*K(.08,ce.radius*.91,se)}if(D<.012)continue;let fe=(H==="ground"?3.36+ce.radius*.317:4.128+ce.radius)+ae.seed*.576,le=K(fe-.388,fe+.388,se);le<.001||D<.999&&le<.5?z(ae,J,F++,D):le>.999||D<.999?z(ae,S,G++,D):(z(ae,J,F++,1-le),z(ae,S,G++,-le)),se<4.864&&z(ae,P,U++,D*K(4.864,3.826,se))}W(J,F),W(S,G),W(P,U)}}return{frame:b,root:x,cast:p,beds:m,rows:o,trees:r}}import*as Ct from"../vendor/three.module.min.js";var Ni=`
 uniform float uDusk,uGust;
 float tungsten(vec2 fixture){
   float t=uDusk-fixture.x;
   return smoothstep(-.038,.017,t)*(.986+.011*sin(3.137*uGust+fixture.y)+.35*exp(-3427.*t*t));
 }
`;function Pi(t){let e=ft(9771),o=(...v)=>new Ct.Vector3(...v),n=[],a=[],i=[],d=[],h=[],f=[],c=(v,w,O,W)=>{n.push(v.x,v.y,v.z),a.push(w.x,w.y,w.z),i.push(O),d.push(...W)};function x(v,w,O,W){let y=(W?.481:.497)*w;function V(J){let S=(W?1.689:2.534)-O*(.5-.5*$(J*Ne*(W?10:8)))-.011*L(J*Ee*9);return W?o(4.77-.026*L(J*13),S,v+J*y):o(v+J*y,S,-5.134+.026*$(J*19))}let B=o(0,1,0),g=W?o(-1,0,0):o(0,0,1),C=n.length/3,H=7*w;for(let J=0;J<=H;J++){let S=J/H,P=V(S);for(let T=0;T<6;T++){let F=Ee*T/6+J*.71,U=g.clone().multiplyScalar($(F)).addScaledVector(B,L(F));c(P.clone().addScaledVector(U,.0071),U,-2,[0,0]);let G=C+J*6+T,ae=G+(T===5?-5:1);J&&h.push(G,ae,G-6,ae,ae-6,G-6)}}for(let J=0;J<w;J++){let S=(J+.5)/w,P=V(S),T=[.282+.38*(W?.54+.46*S:.54*S)+e(-.012,.022),e(0,Ee)],F=e(.964,1.075),U=e(-.117,.128),G=e(.067,.084),ae=Y=>P.clone().add(o(Y*U,-Y*F,.049*Y*$(J))),ce=ae(G);f.push([ce,T,F]);let D=[[0,.009,-2],[.023,.011,-2],[.024,.018,-1],[G-.026,.0171,-1],[G-.019,.019,.76],[G-.009,.025,.93],[G+.004,.026,1.04],[G+.019,.0193,.95],[G+.026,.009,.85],[G+.027,2e-4,.754]],se=n.length/3;for(let Y=0;Y<D.length;Y++){let[re,fe,le]=D[Y];for(let Q=0;Q<9;Q++){let E=Q*Ee/9+T[1]+.214*Y,R=o(L(E),le>0?(G-re)/.022:0,$(E)),oe=ae(re).addScaledVector(o(R.x,0,R.z),fe*F);c(oe,R.normalize(),le,T);let _=se+Y*9+Q,ee=_+(Q===8?-8:1);Y&&h.push(_,ee,_-9,ee,ee-9,_-9)}}}}x(-4.714,19,.067,!1),x(-5.196,33,.081,!0);let p=new Ct.BufferGeometry,r=(v,w)=>new Ct.Float32BufferAttribute(v,w);p.setAttribute("position",r(n,3)),p.setAttribute("normal",r(a,3)),p.setAttribute("part",r(i,1)),p.setAttribute("socket",r(d,2)),p.setIndex(h);let s=new Ct.ShaderMaterial({uniforms:t.uniforms,side:Ct.DoubleSide,vertexShader:`
    attribute vec2 socket;attribute float part;
    varying vec3 vNormal;varying vec3 vP;varying float vPart,vLight;
    ${Ni}
    void main(){
      vPart=part;vLight=tungsten(socket);vNormal=normal;vP=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 vNormal,vP;varying float vPart,vLight;
    uniform sampler2D uNap;
    void main(){
      vec3 n=normalize(vNormal);
      float key=.48+.38*n.y-.29*n.x+.12*n.z;
      float nv=max(dot(n,normalize(cameraPosition-vP)),0.);
      float fibre=texture(uNap,vec2(vP.x+.73*vP.z,vP.y)*9.).r;
      vec3 shade=vec3(.179,.144,.117)*(.38+key+.36*fibre);
      if(vPart>0.){
        shade=vec3(.746,.643,.467)*(.617+.25*key+.39*(fibre-.256));
        vec3 light=vec3(1.43,1.09,.535)*(.62+.32*nv+.31*fibre)*vPart;
        shade=mix(shade,light,vLight);
      }else if(vPart>-1.2)shade+=vec3(.305,.193,.072)*(.15+.78*vLight)*(.85+.31*fibre);
      gl_FragColor=vec4(shade,1.);
    }`}),l=new Ct.Mesh(p,s);for(let v=-1;v<=1;v++){let w=1.521+[-.008,.011,-.002][v+1];f.push([o(-2.347+v*.474,w,-6.558),[.404,v],-1.73])}f.push([o(0,1.625,-8.027),[.346,0],-2.37],[o(4.347,1.354,-6.769),[.48,0],-3.17]);let k=new Ct.InstancedBufferGeometry().copy(new Ct.PlaneGeometry(.5,.5));k.instanceCount=f.length;let z=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,w,O])=>[...v.toArray(),O])),4),u=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,w])=>w)),2);k.setAttribute("bulb",z),k.setAttribute("socket",u);let m=new Ct.Mesh(k,new Ct.ShaderMaterial({uniforms:t.uniforms,transparent:!0,depthWrite:!1,blending:Ct.AdditiveBlending,vertexShader:`
      attribute vec4 bulb;attribute vec2 socket;
      varying vec2 vLens;varying float vHeat,vRoom;
      ${Ni}
      void main(){
        vec4 p=viewMatrix*vec4(bulb.xyz,1.);
        vRoom=bulb.w<0.?1.:0.;
        bool shade=bulb.w<0.&&bulb.w>-2.;
        p.xy+=abs(bulb.w)*position.xy*vec2(1.,shade?.758:1.);
        // Move depth to the front of the felt housing along each
        // sightline. Changing z alone would also move a lamp laterally
        // when seen near the edge of the window.
        float clearance=vRoom>0.?(shade?.259:-.081*bulb.w):.034;
        p.xyz*=max(.031,1.-clearance/max(.01,-p.z));
        vLens=position.xy*4.;
        vHeat=vRoom>0.?smoothstep(socket.x-.06,socket.x+.122,uDusk):tungsten(socket);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec2 vLens;varying float vHeat,vRoom;
      void main(){
        vec2 a=abs(vLens);
        float d=length(a);
        float spike=exp(-min(abs(a.x-a.y)*.71,min(a.x,a.y))*72.-d*5.);
        float ring=exp(-d*5.2)*.65+exp(-d*d*72.)*.611+spike*.31;
        if(vRoom>.5)ring=.361*exp(-3.44*d)+.217*exp(-21.*d*d);
        gl_FragColor=vec4(vec3(1.,.538,.179),ring*vHeat);
      }`}));return m.frustumCulled=!1,m.renderOrder=9,t.scene.add(l,m),{row:l,glow:m,frame(){m.visible=t.uniforms.uDusk.value>.215}}}import*as Et from"../vendor/three.module.min.js";import*as uo from"../vendor/three.module.min.js";var ml=`
attribute vec4 orb,roll;
uniform float uGust,uDusk;
varying vec3 vP,vDye;
varying vec2 vFold;
varying float sky;
void main(){
  vec2 t=position.xy;
  float r=position.z;
  float a=roll.z+4.396*t.x;
  float bump=sin(a+3.137*t.y)*cos(4.233*t.y);
  float tilt=roll.y+uDusk*.075;
  vec2 e=t*orb.zw*(1.+.142*bump*r);
  e.y*=1.-uDusk*.299;
  e.y+=e.x*tilt;
  // More distant layers barely drift. The texture moves with the cloth.
  float drift=.0128*sin(uGust*.039+roll.x*.069);
  vec2 d=(orb.xy+e)*.017453293;
  vec3 p=vec3(sin(d.x)*cos(d.y),sin(d.y),-cos(d.x)*cos(d.y));
  vP=p*59.1;
  d.x+=drift;
  float high=sqrt(max(0.,1.-dot(t,t)));
  p=vec3(sin(d.x)*cos(d.y),sin(d.y),-cos(d.x)*cos(d.y));
  vDye=vec3(t,high);
  vFold=vec2(roll.w<0.?-roll.w*uDusk:roll.w,roll.x);
  sky=r;
  float depth=61.7-4.71*roll.x-1.133*high*orb.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p*depth,1.);
}`,hl=`
uniform sampler2D uNap,uCloth;
uniform float uDusk,uLate;
varying vec3 vP,vDye;
varying vec2 vFold;
varying float sky;
${Ln}
void main(){
  float cover=vFold.x;
  if(cover<.012)discard;
  vec2 uv=vP.xy*vec2(.386,.324)+vP.z*vec2(-.341,.218)+vec2(.964,.618)*vFold.y;
  float nap=texture(uNap,uv*.879).r-.377;
  vec3 fibre=texture(uCloth,uv*.584).rgb-.5;
  float wool=nap*.256+fibre.x*.298;
  float marble=softNoise(uv*13.65+fibre.xy)-.5;
  float lace=softNoise(uv*4.68+.579*fibre.yx)-.5;
  vec3 n=normalize(vDye+vec3(.306*fibre.y+.263*lace,.387*fibre.z+.336*marble,0.));
  float edge=sky+.093*marble+.098*lace+wool*.385;
  float strength=1.-smoothstep(.592,1.026,edge);
  if(strength<.014)discard;
  float b=clamp(.485+.496*n.y+.192*n.x,0.,1.);
  float glow=clamp(.46+.482*n.x-.401*n.y,0.,1.);
  vec3 day=mix(vec3(0.739,0.642,0.559),vec3(1.049,0.977,0.919),b);
  day+=vec3(.17,.113,.055)*glow*sky;
  float light=(1.-smoothstep(-.896,-.016,n.y+.203*lace))*(.49+.73*sky);
  vec3 dusk=mix(vec3(.801,.423,.387),vec3(.377,.352,.451),b);
  dusk+=vec3(.312,.219,.076)*light*(1.-.686*uLate);
  dusk+=vec3(.164,.119,.091)*glow*sky;
  dusk+=vec3(.073,.068,.096)*uLate;
  vec3 colour=mix(day,dusk,uDusk);
  colour+=.041*marble+.051*lace+wool*0.50500;
  gl_FragColor=vec4(colour,cover*strength);
}`;function Gi(t){let e=new uo.InstancedBufferGeometry,o=[0,0,0],n=[],a=20;for(let z=0;z<4;z++)for(let u=0;u<a;u++){let m=Ee*(u+.238*z)/a,v=[.407,.731,.927,1.067][z];o.push($(m)*v,L(m)*v,v);let w=1+z*a+u,O=u===a-1?w+1-a:w+1;z?n.push(w-a,w,O,O,O-a,w-a):n.push(0,w,O)}e.setAttribute("position",new uo.Float32BufferAttribute(o,3)),e.setIndex(n);let i=ft(88377),d=[],h=[],f=[[-20.41,9.63,9.87,2.55],[-7.31,13.1,6.05,2.47],[7.56,9.88,8.174,4.98],[21.4,11.493,5.46,2.893],[28.935,12.47,3.182,1.678],[45.6,8.06,9.08,2.19],[69.435,12.77,12.88,4.083],[98.73,8.326,11.74,3.943],[121.968,6.996,6.235,2.424],[153.473,8.94,13.225,4.124],[171.74,7.862,10.154,4.16],[185.627,7.615,11.284,4.216],[201.625,10.81,14.448,5.343],[226.553,9.526,11.311,3.997],[277.875,8.328,12.424,4.747],[314.957,12.43,13.407,5.328],[28.673,9.61,2.509,.994],[22.716,8.759,2.156,.713],[17.06,8.44,6.131,2.358],[165.68,6.89,7.541,2.552],[198.377,6.61,5.726,2.232],[14.858,12.771,15.126,2.516,.97],[23.15,9.173,7.541,1.571,.532],[27.065,14.982,13.332,3.473,.994],[28.09,8.046,10.275,1.312,.49],[36.885,10.783,13.488,2.314,.828],[40.773,17.125,12.288,2.472,.856]],c;function x(z,u,m,v,w,O,W){d.push(z,u,m,v),h.push(w,O,i(0,Ee),c?-c*W:W)}for(let[z,u,m,v,w]of f){c=w;let O=i(-.071,.09),W=6+Ae(i(0,5));for(let V=0;V<W;V++){let B=(V+.5)/W-.5,g=1-2.7*B*B;x(z+B*m,u+B*m*O+v*i(-.18,.084),i(.167,.373)*m*g,v*i(.221,.314)*g,.1,O,.804)}let b=Ae(i(4,7)),y=[];for(let V=0;V<b;V++){let B=(V+i(.11,.864))/b-.5,g=1-2.746*B*B,C=v*g*(V===Ae(b*.44)?.614:i(.294,.548)),H=z+B*m*.923,J=u+C*.319+O*B*m,S=i(.96,1.674);x(H,J,C*S,C,.317+V*.053,O+i(-.141,.163),i(.859,.967)),y.push([H,J,C,S])}for(let V=0;V<17;V++){let[B,g,C,H]=y[V%b],J=i(-.169,3.46),S=C*i(.14,.514);x(B+$(J)*C*H*.689,g+L(J)*C*.751,S*i(1.006,1.339),S,.685+V*.013,i(-.311,.292),i(.381,.862))}for(let V=0;V<5;V++){let B=i(-.42,.461);x(z+B*m,u+O*m*B-v*i(.05,.151),m*i(.104,.236),v*i(.163,.296),.944,i(-.174,.238),i(.422,.718))}}e.setAttribute("orb",new uo.InstancedBufferAttribute(Float32Array.from(d),4)),e.setAttribute("roll",new uo.InstancedBufferAttribute(Float32Array.from(h),4)),e.instanceCount=d.length/4;let p=new uo.Mesh(e,new uo.ShaderMaterial({uniforms:t,vertexShader:ml,fragmentShader:hl,transparent:!0,depthWrite:!1}));p.frustumCulled=!1,p.renderOrder=-5;let r=e.instanceCount,s=new Float32Array(d.length),l=new Uint16Array(r);l.fill(65535);for(let z=0;z<d.length;z+=4){let u=d[z]*Ne/180,m=d[z+1]*Ne/180,v=d[z+2],w=d[z+3];s[z]=L(u)*$(m),s[z+1]=L(m),s[z+2]=-$(u)*$(m),s[z+3]=.014+1.234*Ne/180*(Math.max(v,w)+v*(we(h[z+1])+.075))}let k=e.attributes;return k.orb.setUsage(uo.DynamicDrawUsage),k.roll.setUsage(uo.DynamicDrawUsage),p.userData.frame=(z,u)=>{let m=t.uDusk.value,v=0,w=!1,O=z.planes,W=u?.338:.109;for(let b=0;b<s.length;b+=4){if(h[b+3]<0&&m===0)continue;let y=s[b],V=s[b+1],B=s[b+2],g=s[b+3]+W,C=0;for(;C<4;C++){let H=O[C].normal;if(H.x*y+H.y*V+H.z*B<-g)break}C<4||(l[v]!==b&&(k.orb.setXYZW(v,d[b],d[b+1],d[b+2],d[b+3]),k.roll.setXYZW(v,h[b],h[b+1],h[b+2],h[b+3]),l[v]=b,w=!0),v++)}w&&(k.orb.needsUpdate=!0,k.roll.needsUpdate=!0),e.instanceCount=v,p.visible=v>0},p}var vl=`
varying vec3 vSky;
uniform bool uPlate;
${jt}
void main(){
  vec3 d=normalize(vSky);
  float h=clamp(d.y,-.14,.99);
  float high=smoothstep(-.111,.286,h);
  float key=max(0.,dot(d,uSun));
  float west=max(0.,dot(d,normalize(vec3(-1.,.16,.1))));
  vec3 sky=mix(vec3(1.132,.946,.762),vec3(.51,.633,.791),high);
  sky=mix(sky,vec3(.326,.452,.593),smoothstep(.286,1.,h));
  float blush=pow(max(.001,d.x*.52-d.z*.85),4.)*(1.-smoothstep(.103,.295,h));
  sky+=blush*vec3(0.15500,0.02790,-0.11610);
  float terrace=smoothstep(.137,.912,d.z);
  sky+=vec3(-.027,.021,.109)*terrace*smoothstep(.128,.237,h);
  sky+=vec3(.165,.016,.033)*terrace*(1.-smoothstep(.079,.264,h));
  sky+=vec3(1.,.827,.433)*(.21*pow(key,6.)+.21*pow(west,11.));
  sky+=vec3(1.,.942,.783)*(1.48*pow(key,266.)+3.*smoothstep(.9989,.99988,key));
  float w=pow(max(.001,d.x*.77-d.z*.58),4.);
  float east=pow(max(.001,d.x*.472-d.z*.881),3.);
  // Thin, uneven layers of carded wool, catching the last sun from
  // underneath. Let the apricot die away first as Mo lifts the cup.
  float tangent=d.x+.462*d.z;
  float haze=softNoise(vec2(tangent*8.67,119.9*h));
  float bank=softNoise(vec2(tangent*4.17,71.63*h-tangent*7.562)+haze*.491);
  float hems=softNoise(vec2(tangent*11.535,274.*h-tangent*24.767)+bank*.617);
  float rag=.537*(bank-.5)+.287*(hems-.5)+.176*(haze-.5);
  float u=h+.046*rag;
  vec3 dusk=mix(vec3(1.041,.504,.172),vec3(.304,.339,.577),smoothstep(.061,.309+.047*east,u));
  dusk+=vec3(1.,.432,.147)*(.161*w+.076*(1.-high));
  float fire=exp(-.5*pow(abs(u-.158)*14.,2.));
  dusk+=vec3(.176,.049,.119)*fire;
  dusk+=vec3(.087,.068,.036)*rag;
  dusk+=vec3(.167,.234,.137)*rag*fire;
  dusk+=vec3(.099,.049,-.065)*fire*(1.-uLate);
  dusk+=vec3(.028,0.08000,0.06458)*uLate*fire;
  dusk+=fire*vec3(0.,0.03885,-0.02420);
  vec3 colour=mix(sky,dusk,uDusk)+.735*evening(d)-vec3(.04,.156,.15)*(1.-uDusk)*smoothstep(.12,.866,evening(d).r);
  vec2 uv=vec2(d.x+d.z*.53,d.y*.93);
  float marks=texture(uCloth,uv*.84).r-.5;
  float fluff=texture(uNap,d.xy*1.46+d.zz*.513).r-.362;
  float smoke=softNoise(vec2(uv.x,uv.y*3.9)*22.+marks*.78);
  colour+=.065*marks+.086*fluff+.068*(smoke-.5);
  // The plate is only eight bits per component. In its spare coverage
  // channel carry the excess light of unobstructed sky. The trees and
  // architecture cover it by depth, down to individual MSAA samples.
  float source=evening(d).r;
  float opening=uPlate?1.-exp(-1.381*source):0.;
  gl_FragColor=vec4(grade(colour),1.-opening);
}`,yl=`
varying vec3 vLocal,vN;
varying vec4 vDye;
varying vec2 vLabel;
uniform bool uWisps;
${jt}
void main(){
  vec3 N=normalize(vN);
  float kind=vLabel.y;
  vec3 V=normalize(-vLocal);
  float shade=.31+.66*max(0.,dot(N,V));
  vec3 tone=vDye.rgb;
  float opacity=uWisps?vDye.a*.53:1.;
  float grain=texture(uCloth,(vLocal.xy+.563*vLocal.z)*.169).r-.5;
  float fluff=nap(vLocal*.102,N);
  float fibres=.217*grain+.31*fluff;
  vec3 colour;
  {
    vec3 dawn=mix(tone*shade,vec3(.832,.831,.878),kind>33.5?.113:.19);
    vec3 night=mix(tone*shade*vec3(.684,.572,.729),vec3(.547,.417,.497),kind>33.5?.143:.21);
    colour=mix(dawn,night,uDusk);
    colour+=fibres*.68;
    if(abs(kind-33.)<.34)colour=mix(colour,vec3(1.343,.915,.518),smoothstep(vLabel.x*.47+.243,vLabel.x*.47+.424,uDusk));
    if(abs(kind-36.)<.34){
      colour=mix(tone*shade+fibres*.43,tone*vec3(.692,.576,.641)+fibres*.347,uDusk);
      colour+=vec3(.91,.778,.633)*.059*(1.-uDusk);
      colour=mix(colour,vec3(.492,.558,.677)+fibres*.48-vec3(.137,.171,.213)*uDusk,.302);
    }
    if(abs(kind-37.)<.34)colour=mix(vec3(0.915,0.786138,0.686768),vec3(.519,.443,.52),uDusk)*(.781+.31*shade);
    if(abs(kind-32.)<.34)colour+=vec3(.096,.074,.047)*max(0.,N.x);
    if(abs(kind-35.)<.3||abs(kind-41.)<.3){
      float k=smoothstep(.391+.45*vLabel.x,.49+.45*vLabel.x,uDusk)*step(.47,vLabel.x);
      vec3 glow=mix(vec3(.936,.494,.181),vec3(1.043,.862,.519),vLabel.x);
      colour=mix(colour,glow+fibres*.49,k);
    }
    if(abs(kind-38.)<.3||abs(kind-39.)<.3){
      vec2 pos=vec2(atan(vLocal.x,-vLocal.z),atan(vLocal.y,length(vLocal.xz)))*57.29578;
      vec2 st=pos*(kind<38.5?vec2(3.072,6.931):vec2(4.427,4.741));
      st.x+=step(1.,mod(floor(st.y),2.))*.49;
      float variation=hash21(floor(st))-.5;
      colour*=mix(vec3(0.83482,0.78979,0.69626),vec3(1.),uDusk);
      vec2 d=abs(fract(st)-.5);
      float ridge=1.-smoothstep(.388,.566,max(d.x,d.y));
      colour*=1.+.061*variation;
      colour+=vec3(.071,.062,.048)*(ridge-.61)+.059*fluff;
    }
    if(abs(kind-42.)<.3){
      vec2 a=vec2(atan(vLocal.x,-vLocal.z),atan(vLocal.y,length(vLocal.xz)))*57.29578;
      vec2 p=a-vec2(33.041,6.012);
      // Two intertwined lines of running stitch follow the curvature.
      float width=max(.26,1.-.24*p.y*p.y);
      vec2 ribs=(3.37*p.x/width+.046*p.y*p.y)+vec2(1.86,-1.86)*p.y;
      vec2 seam=abs(fract(ribs)-.5);
      vec2 px=clamp(fwidth(ribs),vec2(.022),vec2(.5));
      vec2 stitch=1.-smoothstep(vec2(.0),vec2(.061)+px*.62,seam);
      colour+=vec3(.15,.151,.133)*max(stitch.x,stitch.y)*(1.-1.72*px.x);
      colour+=vec3(.059,.06,.047)*(.86-p.x);
    }
    if(kind>42.5){
      colour=mix(tone*shade,tone*vec3(.689,.608,.544),uDusk)+.014+fibres*.73;
      if(kind>50.5){
        vec2 tuft=(vLocal.xy+.36*vLocal.z)*vec2(1.,.92);
        vec3 curls=texture(uPress,tuft*.716).rgb-vec3(.452,.463,.47);
        float spun=.46*curls.r+.49*curls.g+.25*curls.b;
        float lace=texture(uNap,tuft*1.383).r-.354;
        float lift=.5+.5*N.y;
        float curl=spun+.573*grain+.46*lace;
        float seam=vLabel.x+.323*curl;
        if(seam>.957)discard;
        float rim=smoothstep(.572,.968,seam);
        colour=mix(colour,tone*(.83+.329*lift)+fibres*.52,.219-.183*uDusk);
        colour+=vec3(.661,.716,.556)*curl*.491;
        colour+=rim*(vec3(.228,.206,.157)*max(0.,lift-.27)-.069);
      }
    }
  }
  gl_FragColor=vec4(grade(colour),opacity);
}`;async function Xi(t){let e=t.uniforms,o=new Et.Group,n={value:!1},a=new Et.Mesh(new Et.SphereGeometry(73,32,19),new Et.ShaderMaterial({uniforms:{...e,uPlate:n},side:Et.BackSide,depthWrite:!1,fragmentShader:vl,vertexShader:`
      varying vec3 vSky;
      void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `}));a.onBeforeRender=p=>{n.value=!!p.getRenderTarget()};function i(p=!1){return new Et.ShaderMaterial({uniforms:{...e,uWisps:{value:p}},transparent:p,blending:p?Et.NormalBlending:Et.NoBlending,vertexShader:`
        attribute vec4 dye,detail;
        varying vec4 vDye;varying vec2 vLabel;
        varying vec3 vLocal,vN;
        void main(){
          vDye=dye;vN=normal;vLocal=position;vLabel=vec2(detail.x/255.,detail.y);
          vec3 p=position;
          float lon=atan(p.x,-p.z);
          float elevation=atan(p.y,length(p.xz));
          float loc=length(p);
          // The city sits just above the hedge on a low hill.
          // Keep its angular sizes and its compass bearing.
          if(loc>34.&&loc<40.){
            float angle=lon-.4537856;
            elevation+=.017453293*(.593+0.07*cos(39.84*lon+2.14)-0.307*smoothstep(-.037,.071,angle))* (1.-smoothstep(.142,.366,abs(angle)));
          }else if(loc>47.)elevation-=.0174533*.729*(1.-smoothstep(.115,.211,abs(lon-.454)));
          else if(loc>44.&&loc<47.)lon=.4537856+(lon-.4537856)*1.059;
          elevation+=.03665;
          p=loc*vec3(sin(lon)*cos(elevation),sin(elevation),-cos(lon)*cos(elevation));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        }`,fragmentShader:yl})}let d=new Et.Mesh(void 0,i()),h=new Et.LineSegments(void 0,i(!0));a.renderOrder=13,d.renderOrder=12,h.renderOrder=1;let f=Gi(e);o.add(a,d,h,f),t.scene.add(o);let c=await jo("london",7517,.0036,6.1,.156,{plush:!1,caster:!1});d.geometry=c.plain,h.geometry=c.ends;function x(p){o.position.copy(p.position)}return{root:o,frame:x,sphere:a,flats:d,lint:h,cloud:f}}var xl=`
attribute vec4 dye,skin,detail;
uniform int uScenery;
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  vN=normalize(mat3(modelMatrix)*normal);
  vP=p.xyz;
  vLocal=position;
  vDye=dye;vSkin=skin;vDetail=detail;
  gl_Position=projectionMatrix*viewMatrix*p;
}
`,gl=`
${Ws}
${jt}
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
uniform int uScenery;
uniform bool uFlyaways;
uniform sampler2D uBounce;
uniform vec4 uSteps;
uniform vec3 uTouch[4];
${Tn}
float bedLight(vec3 p){
  vec2 pixel=(p.xz+vec2(5.28,5.5))/.01375;
  float weight;
  if(abs(vDetail.y-26.)<.3){
    float tile=floor(vDetail.x+.5);
    pixel=vec2(768.,1200.)+64.*(vec2(mod(tile,4.),floor(tile*.25))+vDetail.zw/255.);
    float soil=texture(uBounce,pixel/vec2(1024.,1344.)).r;
    return .194+.778*soil*soil;
  }
  if(uScenery==1){
    float clay=step(-4.477,p.z)*step(p.z,4.845);
    weight=(1.-smoothstep(.026,.375,p.y))*(1.-.687*clay*smoothstep(-.015,.042,p.y));
  }else if(uScenery==2){
    pixel.x=768.+clamp(p.y/.01375,.51,127.);
    weight=1.-smoothstep(1.638,1.741,p.y);
  }else if(uScenery==3){
    pixel.x=896.+clamp(p.y/.01375,.51,127.);
    weight=(1.-smoothstep(1.31,1.45,p.y))*.44;
  }else{
    pixel.y=1200.+clamp(p.y/.01375,.51,143.);
    weight=1.-smoothstep(1.876,1.958,p.y);
  }
  float light=texture(uBounce,pixel/vec2(1024.,1344.)).r;
  float ambient=1.-min(.934,1.31*(1.-light))*weight;
  if(uScenery==1){
    vec2 foot=p.xz-uSteps.xy;
    vec2 wheel=p.xz-uSteps.zw;
    if(p.z>4.84&&p.y<.123&&uPaw.y>4.38){
      ambient*=1.-min(.917,pawShadow(p.xz,.022)*1.082);
    }
    // Continue each pin shadow past the cut edge and up each brick.
    float cover=.69*exp(-dot(wheel,wheel)*18.)+.168*exp(-dot(foot,foot)*5.451);
    if(dot(wheel,wheel)<.537){
      vec2 path=uSteps.zw-uSteps.xy;
      vec2 d=abs(vec2(dot(wheel,vec2(path.y,-path.x)),dot(wheel,path)+${Wt.offset}))-vec2(.283,${Wt.radius});
      cover+=.812*exp(-dot(d,d)*149.);
    }
    if(dot(foot,foot)<.667){
      vec3 lift=vec3(0.,p.y,0.);
      cover+=max(footBed(uTouch[0]-lift,uTouch[1]-lift,p.xz),
                 footBed(uTouch[2]-lift,uTouch[3]-lift,p.xz));
    }
    ambient*=max(.063,1.-cover);
  }
  return ambient;
}
vec3 roomLight(vec3 dye,vec3 N,vec3 V){
  vec3 daylight=vSkin.xyz/127.;
  vec3 electric=vDetail.xzw/127.;
  float ao=vSkin.w/255.;
  float kind=vDetail.y;
  float fresnel=1.-max(0.,dot(N,V));
  vec3 sky=daylight*daylight*mix(vec3(.87,.793,.694),vec3(.131,.123,.135),uDusk);
  // The nearly isotropic daylight fades first. The light that spills
  // from the pendants responds to the same switch as their filaments.
  float lamps=smoothstep(.332,.547,uDusk);
  vec3 tungsten=electric*electric*mix(vec3(.728),vec3(4.587,3.488,1.634),lamps);
  vec3 light=sqrt(max(vec3(.002),sky+tungsten+vec3(.041,.029,.022)*(.28+.72*ao)*(1.+1.761*uDusk)));
  vec3 result=(dye+.046*fresnel*fresnel)*light;
  result*=.659+.341*sqrt(ao);
  result*=1.-lamps*(.064+.141*(1.-sqrt(ao)));
  if(abs(kind-10.)<.4){
    result+=.034+.056*max(N.y,0.);
    result+=vec3(.193,.101,.042)*(1.-smoothstep(1.521,1.574,vP.y))*lamps;
  }
  if(abs(kind-11.)<.4)return mix(vec3(1.049,.898,.667),vec3(1.86,1.29,.741),lamps);
  if(abs(kind-13.)<.4)return mix(vec3(1.143,.951,.688),vec3(2.48,1.678,.958),lamps);
  
  if(abs(kind-12.)<.4){
    float pane=softNoise(vP.xy*8.43);
    return mix(result,vec3(1.013,.726,.379)*(.819+.294*pane),.193+.461*lamps);
  }
  if(abs(kind-14.)<.4){
    float base=1.-smoothstep(1.219,1.553,vP.y);
    float gather=sin(18.*atan(vP.x-4.347,vP.z+6.769));
    vec3 shade=dye*vec3(1.013,.986,.884)*(.873+.31*lamps+.079*gather);
    result=mix(result,shade,.726);
    result+=vec3(.222,.193,.146)*(.371+base*.821*lamps);
  }
  if(abs(kind-19.)<.4){
    float seam=dot(N,normalize(vec3(-.487,.604,.56)));
    result+=vec3(.413,.284,.138)*(.086+.74*pow(max(.0,seam),6.));
  }
  if(abs(kind-20.)<.4)result=mix(result,vec3(.684,.517,.268),.517);
  return result;
}
void main(){
  vec3 N=normalize(vN),V=normalize(cameraPosition-vP);
  vec3 tint=vDye.rgb;
  float shadow;
  float alpha=1.;
  float gloss=.72;
  vec3 n;
  if(uFlyaways){
    float nv=max(0.,dot(N,V));
    tint+=.079*(1.-nv);
    alpha=vDye.a*.412;
    gloss=1.;
    n=N;
  }else{
    float fibre;
    float scale=uScenery==5?1.41:1.;
    n=normalize(N+.568*wool(vLocal*(.858*scale),N,fibre));
    float fleck=nap(vLocal*(.645*scale),N);
    float fleck2=texture(uCloth,(vLocal.xy+vLocal.z*vec2(.354,.843))*.431).r-.50;
    if(uScenery==5){
      float down=dot(n-N,normalize(vec3(-.3,.861,.92)));
      float mottle=.281*fibre+.071*fleck2;
      tint*=1.+mottle+.269*down;
      tint+=max(.564*fleck,fleck)*(.203+.164*tint);
    }else{
      tint*=1.+.323*fibre+.138*fleck2;
      tint+=max(.59*fleck,fleck)*(.327+.178*tint);
    }
  }
  vec3 result;
  if(uScenery==5){
    result=roomLight(tint,N,V);
  }else{
    shadow=contact(vP,N);
    float ao=vSkin.w/255.;
    if(uScenery>0)ao*=bedLight(vP);
    if(uScenery==1&&abs(vP.z)>4.498){
      // The upward-facing pile on the flags catches the sun. Their
      // rounded edges are short nap compared with the sewn borders.
      float flag=(1.-smoothstep(.028,.058,vP.y))*(1.-uDusk);
      tint*=mix(vec3(1.),vec3(.911,.914,.919),flag);
      gloss*=1.-.706*flag;
      // Keep a thread of occlusion in the joints when the gap is subpixel.
      vec2 tiles=vP.z>0.?vec2(10.134/18.,4.87/8.):vec2(10.134/17.,.892/2.);
      vec2 cell=(vP.xz+vec2(5.067,vP.z>0.?-4.85:5.392))/tiles;
      cell.x+=.5*mod(floor(cell.y),2.);
      vec2 dy=tiles*abs(fract(cell+.5)-.5);
      float groove=1.-smoothstep(.004,.015,min(dy.x,dy.y));
      tint*=1.-.34*flag*groove;
      shadow*=1.-.22*flag;
    }
    result=lit(vP,n,N,V,tint,ao,gloss,shadow);
    if(uScenery==3){
      float side=smoothstep(.4,1.43,vP.y);
      float gold=smoothstep(1.23,1.448,vP.y);
      result+=vec3(.793,.781,.715)*side*.103*(1.-.83*uDusk)*ao;
      result+=vec3(1.,.783,.421)*gold*.248*max(0.,N.y+.24)*(1.-uDusk);
    }
    if(uScenery==2)result+=vec3(.821,.772,.611)*.052*(1.-.68*uDusk)*ao;
    if(abs(vDetail.y-61.)<.3){
      float rim=1.-max(0.,dot(V,N));
      float fibre=nap(vP*.756,N);
      result*=vec3(0.946,1.057,1.009);
      result+=mix(.79,1.,ao)*(0.122*tint+1.546*max(fibre*.28,fibre)*vec3(.458,.403,.321)+0.123*rim*rim);
    }
    if(abs(vDetail.y-22.)<.3){
      float moss=nap(vP*.459,N);
      result=mix(result,tint*.85,.253)+vec3(.192,.148,.1)*moss*1.17;
    }
    if(abs(vDetail.y-25.)<.3)result=mix(result,tint*vec3(.862,.916,.922),.594-.287*uDusk);
    if(abs(vDetail.y-24.)<.3)result=mix(result,tint*.996,.297);
    if(abs(vDetail.y-21.)<.3||abs(vDetail.y-23.)<.3){
      // Project the sky on the plane of the window, even in front of
      // the silhouette of a leaf some way behind it.
      bool plant=vDetail.y>22.5;
      float d=max(.014,(-5.348-vP.z)/max(.21,V.z));
      vec2 glass=vP.xy+d*V.xy;
      float number=floor(glass.x/2.143)+2.;
      vec2 pane=glass-vec2((number-1.5)*2.143,3.757);
      vec2 rc=vec2(-V.x,-V.y)/max(.34,V.z);
      float leaves=texture(uCanopy,rc*.487+.022*glass,1.21).b;
      float clouds=smoothstep(.029,.444,rc.y+.177*leaves);
      float frost=nap(vec3(glass,0.),vec3(0.,0.,1.));
      float angle=1.-max(0.,V.z);
      float dusk=smoothstep(.39+.071*number,.524+.071*number,uDusk);
      vec3 sky=mix(vec3(.209,.187,.163),vec3(.329,.335,.379),.534*clouds+.497*angle);
      sky+=vec3(.037,.042,.045)*leaves+.131*frost;
      vec3 day=sky+(.061+.016*ao)*tint;
      float f=1.-.217*abs(pane.x)*1.9-.12*abs(pane.y);
      float glow=exp(-dot(pane+vec2(.035,.211),pane+vec2(.035,.211))*3.317);
      float spot=1.+.116*sin(number*4.27);
      vec3 tea=tint*(.427+.441*ao)*f*spot*vec3(1.011,.587,.242);
      tea+=vec3(.242,.144,.084)*(.459+.695*glow)+.163*sky;
      if(plant)tea=vec3(.091,.044,.021)+tint*(.278+.321*ao);
      // Fall of the sun first, the little pools upstairs a beat later.
      float cool=.881*smoothstep(.226+.043*number,.909+.021*number,uLate);
      vec3 jamb=vec3(.262,.267,.313)*(.419+.538*clouds)+.046*leaves;
      tea=mix(tea,jamb+tea*vec3(.193,.134,.117)-float(plant)*.032,cool);
      result=mix(day*(1.-.34*uDusk),tea,dusk);
    }
  }
  if(vP.x < -4.8)result+=.46*evening(-V)*smoothstep(.74,2.179,vP.y);
  gl_FragColor=vec4(grade(result),alpha);
}`;function bl(t){let o=t.index.array,n=t.attributes.position.array,a=[],i=new wt.Vector3;for(let d=0;d<o.length;d+=3072){let h=new wt.Box3,f=Math.min(d+3072,o.length);for(let c=d;c<f;c++)h.expandByPoint(i.fromArray(n,o[c]*3));a.push(h.expandByScalar(.05))}return d=>{let h=0,f=a.length-1;for(;h<=f&&!d.intersectsBox(a[h]);)h++;for(;f>h&&!d.intersectsBox(a[f]);)f--;return t.setDrawRange(h*3072,(f+1-h)*3072),h<=f}}async function gn(t,e,{seed:o=541,lint:n=.036,kind:a=0,shadows:i=!0}={}){let d=new wt.Group,h=(r=!1)=>new wt.ShaderMaterial({uniforms:{...e.uniforms,uScenery:{value:a},uFlyaways:{value:r}},vertexShader:xl,fragmentShader:gl,transparent:r,blending:r?wt.NormalBlending:wt.NoBlending,depthWrite:!0}),f=new wt.Mesh(void 0,h());d.add(f);let c=new wt.LineSegments(void 0,h(!0));n&&(c.renderOrder=3,d.add(c));let x=new wt.Mesh(void 0,new wt.MeshBasicMaterial);i&&e.scenery.add(x),e.scene.add(d);let p=await jo(t,o,n,1,a?1:.588,{plush:!1,caster:i});return f.geometry=p.plain,c.geometry=p.ends,i&&(x.geometry=p.caster),{root:d,caster:x,surface:f,fibres:c,trim:bl(p.plain)}}async function Fi(t,e){let o=new wt.Vector4(23,23,23,23),n=Sn(()=>new wt.TextureLoader().loadAsync(new URL("./wool/ambient.webp",import.meta.url).href)),a=Array.from({length:4},()=>new wt.Vector3(10,10,10));t.uniforms.uSteps={value:o},t.uniforms.uTouch={value:a},t.uniforms.uBounce={value:null};let i=wl(t),d=Pi(t),[h,f,c,x,p,r,s,l,k,z]=await Promise.all([gn("room",t,{kind:5,lint:.104,shadows:!1}),gn("house",t,{lint:.053}),gn("edge",t,{kind:1,lint:.083}),gn("patio",t,{kind:1,lint:.044}),gn("fence",t,{kind:3,lint:.061}),gn("wall",t,{kind:2,lint:.053}),gn("rear",t,{kind:4,lint:.048}),Xi(t),Mi(t,e),n]);z.flipY=!1,z.anisotropy=2,t.uniforms.uBounce.value=z;let u=[h,f,c,x,p,r,s],m=u.map(b=>b.surface.geometry.boundingBox.clone().expandByScalar(.117));i.frustumCulled=!1;for(let b of u)b.surface.frustumCulled=b.fibres.frustumCulled=!1;let v=new wt.Frustum,w=new wt.Matrix4,O=new wt.Box3().setFromObject(i);function W(b,y){let V=e.s,B=e.stance||V;if(o.set(B.x,B.z,B.x+Math.sin(B.angle),B.z+Math.cos(B.angle)),e.soles)for(let g=0;g<4;g++)a[g].copy(e.soles[g]);l.frame(b),d.frame(),v.setFromProjectionMatrix(w.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),i.material.uniforms.uReflect.value=0,i.visible=v.intersectsBox(O),l.cloud.userData.frame(v,e.first),k.frame(b,v);for(let g=0;g<u.length;g++){let C=u[g];C.root.visible=v.intersectsBox(m[g]),C.root.visible&&(C.surface.visible=C.trim(v))}}return{room:h,house:f,glass:i,bulbs:d,edge:c,patio:x,fence:p,wall:r,rear:s,london:l,plants:k,frame:W}}function wl(t){let e=new wt.Mesh(new wt.PlaneGeometry(9.192,2.366,49,16),new wt.ShaderMaterial({uniforms:{...t.uniforms,uMirror:{value:null},uReflect:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec3 vP;
      void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vP;
      ${jt}
      uniform sampler2D uMirror,uAge;
      uniform float uReflect;
      void main(){
        vec3 eye=normalize(cameraPosition-vP);
        vec3 r=reflect(-eye,vec3(0.,0.,1.));
        vec2 q=r.xy/max(.18,r.z);
        float trees=smoothstep(-.03,.41,q.y+.23*softNoise(q*11.)-.31);
        float reflection=pow(1.-max(.0,eye.z),3.);
        float side=step(.5,fract(vP.x/2.3));
        float sky=(.019+.065*trees)*(.71+.42*side);
        vec3 dye=mix(vec3(.359,.403,.308),vec3(.796,.861,.911),trees);
        float alpha=(sky+reflection*.65)*(1.-.67*uDusk);
        vec4 sheen=vec4(dye*alpha,alpha);
        if(uReflect>0.){
          vec2 film=vec2(.5-vP.x/9.192,(vP.y-.028)/2.366);
          float ripple=texture(uCloth,vP.xy*.23).r-.5;
          vec4 ghost=texture(uMirror,film+vec2(.000189,.000531)*ripple);
          // Seen from the other side of this pane the lawn has the
          // same stripes, with their direction and fresh-cut colour.
          vec3 ray=normalize(r+vec3((side-.5)*.004,0.,.0));
          vec2 uv=vP.xz+ray.xz*vP.y/max(.04,-ray.y);
          vec4 stripeAge=texture(uAge,.5+uv/vec2(6.8,7.1));
          vec3 strip=mix(vec3(.296,.379,.171),vec3(.606,.69,.298),stripeAge.g);
          vec3 bed=mix(vec3(.281,.349,.179),mix(strip,vec3(.85,.86,.495),stripeAge.r),stripeAge.a);
          float nearGrass=smoothstep(-4.517,-3.346,uv.y)*(1.-smoothstep(3.356,4.04,uv.y))*(1.-smoothstep(3.359,3.913,abs(uv.x)));
          float dap=leaves(vec3(uv.x,0.,uv.y));
          float leaf=texture(uCanopy,q*.853,1.69).g;
          float roof=smoothstep(-.044,.072,ray.y-.21+.125*leaf);
          vec3 outside=mix(vec3(.311,.368,.231)*(.81+.621*leaf),vec3(.778,.811,.892),roof);
          outside=mix(outside,bed*(.81+.67*dap),nearGrass);
          outside=mix(outside,vec3(.769,.699,.525),1.-smoothstep(-4.635,-4.399,uv.y));
          float power=.117+.052*side+reflection*.454;
          float occlusion=ghost.a;
          vec3 lit=ghost.rgb*vec3(1.127,1.162,1.225)+vec3(.019,.023,.035)*occlusion;
          vec4 flare=vec4(outside*(1.-occlusion)*power+lit*.303,mix(power,.303,occlusion));
          sheen+=uReflect*flare*(1.-alpha);
        }
        gl_FragColor=sheen;
      }`}));return e.position.set(0,1.211,-5.34),e.renderOrder=4,t.scene.add(e),e}async function Ri(t,e,o={}){if(new URLSearchParams((window.parent.Shelf?parent:window).location.search).has("studio"))return(await import("./atelier.js")).atelier(t,e);let n=new St.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1});n.info.autoReset=!1,n.outputColorSpace=St.LinearSRGBColorSpace;let a=navigator.hardwareConcurrency||4,i=ia(Le(4,pe(1,a-1))),d=o.audio=wi(t),h=la(t,n),{scene:f,uniforms:c}=h,{s:x,lens:{camera:p}}=t;h.camera=p,f.background=new St.Color(2636067),c.uStudio.value=0,h.shadow.setSize(t.phone?1536:2048,t.phone?1536:2048),h.sun.set(-.804,.622,.281).normalize();let r=Promise.all([ko("mo",h),ko("push",h,{seed:54321}),di(h,t),Fi(h,t),Li(t,h)]).then(([fe,le,Q,E,R])=>{R.attach(Q);let oe=Ga(t,fe,le),_=Fa(t,h,le),ee=Ti(E.glass,t,[fe,le,R.kitten,R.robin],Q.uniforms);return{mo:fe,push:le,grass:Q,set:E,cast:R,action:oe,star:_,reflect:ee}}),s=Ha(t,h),l=Da(n,t.phone),k=[r,null,null,h.loaded];function z(){n.compile(f,p),n.compile(h.casters,h.key),n.compile(h.scenery,h.key)}let u=n.getContext(),m=()=>{if(u.isContextLost())throw Error("Graphics context lost")};async function v(){let fe=new St.Scene,le=!1,Q=performance.now();async function E(_=!1){let ee=performance.now(),me=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0);if(!me)throw Error("Could not prepare the drawing surface");let qe=performance.now()-ee;u.flush();try{for(;_&&(m(),u.clientWaitSync(me,0,0)===u.TIMEOUT_EXPIRED);)await new Promise(Oe=>setTimeout(Oe,9))}finally{u.deleteSync(me)}let ge=performance.now();!_&&qe>5&&(le=!0),!_&&ge-Q>12&&(await new Promise(Ce=>setTimeout(Ce,0)),m(),Q=performance.now())}async function R(_,ee,me){let qe=[],ge=[],Ce=new Set;try{me.traverse(Oe=>{if(!Oe.material||!Oe.geometry?.attributes.position)return;let be=Oe.geometry,j=Oe.material,N=n.properties?.get?.(j)?.currentProgram;if(N){let Z=[N.id,Oe.isLine,be.isInstancedBufferGeometry,be.index?.array.constructor.name,j.side,j.transparent,j.blending,j.depthTest,j.depthWrite,j.depthFunc,j.alphaToCoverage,j.colorWrite],I=new Map;for(let[A,te]of Object.entries(be.attributes)){let ve=te.data||te;I.has(ve)||I.set(ve,I.size),Z.push(A,I.get(ve),te.array.constructor.name,te.itemSize,te.normalized,te.offset,ve.stride,ve.meshPerAttribute,te.gpuType)}let ne=Z.join(":");if(Ce.has(ne))return;Ce.add(ne)}let q=be.isInstancedBufferGeometry?new St.InstancedBufferGeometry:new St.BufferGeometry,M=Oe.isLine?2:3,he=new Map;for(let[Z,I]of Object.entries(be.attributes)){let ne=I.itemSize,A=I.normalized,te=I.array.constructor,ve;if(I.isInterleavedBufferAttribute){let ye=I.data;if(!he.has(ye)){let de=ye.isInstancedInterleavedBuffer?St.InstancedInterleavedBuffer:St.InterleavedBuffer;he.set(ye,new de(new te(M*ye.stride),ye.stride))}ve=new St.InterleavedBufferAttribute(he.get(ye),ne,I.offset,A)}else{let ye=I.isInstancedBufferAttribute?St.InstancedBufferAttribute:St.BufferAttribute;ve=new ye(new te(ne*M),ne,A)}q.setAttribute(Z,ve)}be.index&&q.setIndex(new St.BufferAttribute(new be.index.array.constructor(Oe.isLine?[0,1]:[0,1,2]),1)),be.isInstancedBufferGeometry&&(q.instanceCount=1);let ue=Oe.isLine?new St.LineSegments(q,Oe.material):new St.Mesh(q,Oe.material);ue.frustumCulled=!1,qe.push(q),ge.push(ue)}),n.setRenderTarget(_);for(let Oe of ge)fe.add(Oe),le&&(n.render(fe,ee),fe.clear(),await E());fe.children.length&&n.render(fe,ee)}finally{n.setRenderTarget(null),fe.clear();for(let Oe of qe)Oe.dispose()}}l.samples(t.quality);let oe=new Set;f.traverse(_=>{if(_.material?.uniforms)for(let ee of Object.values(_.material.uniforms)){let me=ee.value;me?.isTexture&&!me.isDepthTexture&&!me.isRenderTargetTexture&&oe.add(me)}});for(let _ of oe)n.initTexture(_);await R(h.shadow,h.key,h.casters),await E(),await R(h.shadow,h.key,h.scenery),await R(l.plate,p,f),l.prime(),await E(!0)}async function w(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let fe=n.info.programs;for(;fe.some(le=>!le.isReady());)await new Promise(le=>setTimeout(le,12)),m()}async function O(){for(let fe of n.info.programs)if(m(),fe.getUniforms(),fe.getAttributes(),fe.diagnostics?.runnable===!1)throw Error("Could not prepare felt material");await v()}async function W(){try{z(),l.prepare(),u.flush();let fe=await Promise.all(k);return m(),z(),o.linking=!0,await w(),await O(),fe}catch(fe){throw d.close(),n.dispose(),fe}finally{i()}}let[{mo:b,push:y,grass:V,set:B,cast:g,action:C,star:H,reflect:J},S,P]=await W(),T=Ka(t,n,h,V,l),F=new St.Vector3(0,1.04,2.73),U=new St.Vector3;function G(fe,le){n.info.reset();let{clock:Q,first:E,end:R}=t;h.scale=n.domElement.height*p.projectionMatrix.elements[5]*.5,h.fibres=T.level>=4?.536:T.level>=2?.776:1;for(let me of[b,y]){let qe=me.uniforms.uFinder.value;E?(qe.copy(t.lens.finder),t.enteringFirst&&qe.multiplyScalar(K(sn,7.931,t.arrival))):qe.w=0}let oe=.334*K(.538,1.651,p.aspect)+.398*K(1.459,3.74,p.aspect);y.uniforms.uAside.value=b.uniforms.uAside.value=t.enteringFirst?oe*K(5.767,sn,t.arrival)*(1-K(sn,7.979,t.arrival)):0,c.uReveal.value=!l.plate.samples,c.uClock.value=Q,c.uGust.value=t.reduced?0:Q,c.uDusk.value=K(1.18,4.58,R),c.uLate.value=K(6.519,10.8,R),P?.show()||(C.show(),g.show(y)),S?.(),H.show(),s(),V.show(p,Q),B.frame(p,Q),h.map(F,18.69),J(n,p);let _=p.position.distanceTo(U.set(x.x,.65,x.z)),ee=t.enteringFirst?1-K(4.66,sn,t.arrival):0;if(T.level>0)l.draw(f,p,_,0,0,.642,.793,.019,xe(-.217,-.263,rn(t)),0,0,ee);else if(t.arrival>=0){let me=t.enteringFirst?K(2.004,6.525,t.arrival):K(1.267,3.62,t.arrival),qe=rn(t);l.draw(f,p,t.focus,xe(10.776-6.496*me,3.41,qe),xe(6.32-2.97*me,4.182,qe),xe(.361+.327*me,.627,qe),xe(.814,.796,qe),xe(.019,.017,qe),xe(.286-.069*me,.263,qe),3.19*qe,t.enteringFirst?1-K(5.414,6.39,t.arrival):0,ee)}else if(P&&R>=$o){let me=K(2.28,2.977,R)*(1-K(4.771,5.686,R)),qe=p.position.distanceTo(b.root.position),ge=p.position.distanceTo(Tr)-.44,Ce=K(4.761,6.149,R);l.draw(f,p,qe+me*(ge-qe)+.017*Ce,4.392+5.714*me+1.035*Ce,2.218+2.557*me+.838*Ce,1.121-.442*me+.056*Ce,.768+.018*Ce,.026-.002*Ce,.211+.077*Ce)}else E?l.draw(f,p,t.lens.chest.focus,3.41,4.182,.627,.796,.017,.263,3.19):l.draw(f,p,_+.19,2.211,3.051,.604,.791,.019,.21,.476+2.334*K(-.062,-.846,p.matrixWorld.elements[10]))}let{resize:ae,sample:ce,reset:D}=T;function se(fe){V.reset(),C.reset(),g.reset(),P?.reset(),fe||d.reset()}function Y(fe,le,Q){C.step(fe,le),V.step(fe,C.p),g.step(fe),P?.step(fe),Q||d.step(fe)}function re(){V.refresh(t.clock-.11),d.jump()}return{quality:D,tuning:T,calibrate:ce,get level(){return T.level},night:P,audio:d,wake:d.wake,hush:d.hush,finish:d.finish,draw:G,resize:ae,r:n,mo:b,push:y,lights:h,grass:V,reset:se,step:Y,jump:re,filmic:l,set:B,action:C,star:H,cast:g,mark:g.mark}}var Ji=["clock","dt","arrival","first","enteringFirst","area","lastMove","lastPick","reduced"];function Di(t,e){let o=[],{s:n}=t,a=(f,c=0,x=null)=>{let p={cue:f,dt:c,input:x};for(let r of Ji)p[r]=t[r];p.ages=n.daisies.map(r=>r.age),o.push(p)};function i(f){for(let c of Ji)t[c]=f[c];f.ages.forEach((c,x)=>{n.daisies[x]&&(n.daisies[x].age=c)})}async function d(f,c){let x=0,p=!c;for(;x<o.length;){a("now");let r=o.pop(),{note:s}=t,l=performance.now()+7;t.note=()=>{};try{for(;x<o.length&&performance.now()<l;){let k=o[x++];!p&&k.cue==="tick"&&(p=!0,c()),i(k),k.cue==="reset"?(t.lens.update(t,0,!0),f.reset(!0)):k.cue==="cast"?f.cast.step(k.dt):k.cue==="place"?f.action.reset():k.cue==="pace"?f.action.step(k.dt):f.step(k.dt,k.input,!0),t.lens.update(t,k.dt,k.cue!=="tick")}}finally{t.note=s,i(r),t.lens.update(t,0,!0)}x<o.length&&await new Promise(k=>setTimeout(k,0))}return f}let h=()=>{};return{audio:e,rehearse:d,wake:e.wake,hush:e.hush,resize:h,draw:h,reset(){o.length=0,a("reset"),e.reset()},step(f,c){a("tick",f,c),e.step(f)},cast:{step:f=>a("cast",f)},action:{reset:()=>a("place"),step:f=>a("pace",f)}}}var Fr=472e4,Rr=3358e3;async function Vd(t){let e=Ue("garden"),o=Ue("settings"),n=document.body,a=new URLSearchParams(location.search),i=a.get("camera")==="first",d=matchMedia("(prefers-reduced-motion:reduce)");function h(){let X=ws(innerWidth/innerHeight).seeds;return ft(X[Math.floor(Math.random()*X.length)])}let f=h(),c=Ls({W:to,D:Ut,cut:.74,speed:1.4,ahead:1,edge:.28,burst:.95,keep:.15,random:()=>f(),start:{x:-1.6,z:3.6,angle:Ne}}),p=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches,r=p||Le(innerWidth,innerHeight)<=540||d.matches,s={s:c,lens:za(),curtain:null,arrival:-1,fade:-1,look:{x:0,y:0,active:!1},clock:0,dt:0,reduced:d.matches,first:!1,enteringFirst:!1,skip:!1,end:-1,settled:!1,lastMove:0,lastPick:-100,firstRun:!0,sound:Go.get("sound","on")!=="off",intro:Go.get("intro","on")!=="off",quality:Go.get("quality","auto"),target:null,area:0,stopped:!1,steady:Go.get("steady",r?"on":"off")==="on",phone:p,photo:!1},l=0,k=0,z=!1,u=!1,m=-1,v=i,w=!1,O=!1,W=()=>{!z&&!o.open&&!b()&&e.focus({preventScroll:!0})},b=()=>n.classList.contains("portfolio-open")||window.frameElement?.inert,y=()=>!b()&&(s.intro||i&&a.get("intro")==="1")&&!s.reduced&&!navigator.connection?.saveData&&a.get("intro")!=="0"&&!a.has("studio")&&a.get("view")!=="portfolio"&&location.hash!=="#work",V=_r(s,Ue("arrival-scene"));i&&y()&&V.prepare();let B=Sa(s),g;e.addEventListener("webglcontextlost",X=>{X.preventDefault(),A(Error("Graphics context lost"))});let C={},H=!1;i&&y()&&D();let J=Ri(s,e,C).finally(()=>{H=!0}),S=!1;try{S=await Promise.race([J.then(()=>!1),se()]),g=S?Di(s,C.audio):await J}catch(X){throw V.release(),X}if(z){g.audio?.close();return}let P=ka(s,{wake:G,pause:E,camera:le,sound:fe,take:re});V.onthaw=()=>{S&&(l=0,n.classList.remove("holding-film"),!s.stopped&&!u&&!k&&(k=requestAnimationFrame(ne)))};let T=Ue("skip-ending"),F=Ue("play-ending"),U=1/0;function G(){u&&(u=!1,s.photo=!1,te()),g.wake?.()}let ae=Ue("intro-audio");function ce(){let X=String(!!g.audio?.audible);ae.getAttribute("aria-pressed")!==X&&ae.setAttribute("aria-pressed",X)}function D(){let X=window.reel;if(!X||X.failed)return;let ze=-1,Pe=0;Vo.hold();let je=setInterval(()=>{let Xe=performance.now();X.got!==ze&&(ze=X.got,Pe=Xe),(Xe-Pe>1800||!y())&&Vo.release(),X.paused&&(H||Vo.got>.985*Rr)&&X.resume(),(X.done||X.failed)&&clearInterval(je)},50);X.onpause=()=>Vo.release(),X.start().then(()=>Vo.release()),X.paused&&Vo.release()}function se(){return new Promise(X=>{let ze=[],Pe=setInterval(()=>{let je=(window.reel?.got||0)+Vo.got*Fr/Rr;if(ze.push([performance.now(),je]),ze.length>62&&ze.shift(),H){clearInterval(Pe);return}let Xe=window.reel,De=performance.now();if(!(!i||!y()||document.hidden||!V.buffered)){if(!Xe||Xe.failed){if(!s.phone||!C.linking)return}else{if(Xe.paused)return;let Be=pe((je-ze[0][1])/pe(400,De-ze[0][0]),je/pe(1,De-Xe.from)),Ye=pe(0,Fr-Vo.got*Fr/Rr)/Be,Re=Xe.done?0:pe(0,(Xe.size||5e6)-Xe.got)/Be;if(Re>1e3*V.seconds-700||Ye+Re>4200)return}clearInterval(Pe),X(!0)}},40)})}function Y(X){if(s.arrival<0&&!X)return;s.arrival=X?0:-1,s.enteringFirst=X&&v,s.first=X?!1:v,X&&(m=-1,Ue("dip").style.opacity=0,Q()),n.classList.toggle("opening",X&&!S),Ue("top").inert=Ue("hud").inert=X,X||n.classList.remove("showing-film","holding-film");let ze=Ue("arrival-scene");ze.hidden=!X,ze.style.opacity="",ze.style.transition=s.enteringFirst?"none":"",s.enteringFirst&&!u?(s.phone&&g.resize(innerWidth,innerHeight),V.begin()):V.release(),X?(ce(),W(),g.cast?.step?.(0),g.action?.reset()):W()}function re(){if(s.arrival<0)return;let X=V.covered;Y(!1),g.action?.reset(),g.action?.step(0),g.cast?.step?.(0),s.lens.update(s,0,!0),X&&I(0)}function fe(){s.sound=!s.sound,Go.set("sound",s.sound?"on":"off"),Ue("audio").setAttribute("aria-pressed",String(s.sound)),G(),g.hush?.(!s.sound||s.stopped)}function le(){s.end>=0||(G(),v=!v,m=s.reduced?.12:0,Q(),W())}function Q(){let X=v?"Third person":"First person",ze=Ue("person");Ue("steady").checked=s.steady&&!v,Ue("view").setAttribute("aria-pressed",String(v)),ze.dataset.now=v?"first":"behind",ze.title=X,ze.setAttribute("aria-label",X),ze.querySelector("span").textContent=X,Ue("camera-news").textContent=v?"First person":"Third person"}function E(){!s.stopped&&s.end<0&&(Ue("replay-intro").hidden=s.s.phase!=="ready"||s.reduced,o.showModal(),te())}function R(){if(s.curtain){ge();return}if(re(),P.clear(),!document.getElementById("folio")){parent.location.replace("/?gfx=felt-garden&view=portfolio");return}n.classList.add("portfolio-open"),te()}function oe(X){Ue("top").querySelector('[data-play="mode"],#modes')?.before(X),X.hidden=!1}function _(){U=s.end+.8,Ue("announce").textContent="Lawn complete. The ending is playing. Choose Skip ending to go straight to tea.",W()}function ee(){U=1/0,T.hidden=F.hidden=!0}function me(){ee(),s.skip?M():s.fade<0&&!s.settled&&(s.fade=0,g.audio?.jump())}function qe(){let X=s.curtain;X&&(s.curtain=null,clearTimeout(X.timer),X.cloth?.remove(),n.classList.remove("curtain-call","last-stripe"),Ue("hud").inert=Ue("top").inert=!1,Ue("dip").style.opacity=0)}function ge(){s.curtain&&(s.settled=!0,c.phase!=="done"&&c.sweep(1),Ue("announce").textContent=s.skip?"Opening portfolio.":"Lawn complete. Opening portfolio.",qe(),R())}function Ce(X){parent.Shelf?.warmStage?.()?.then(ze=>{!ze||X.stage===ze||s.curtain!==X||X.time>=X.drop||(X.cloth?.remove(),X.stage=ze,X.cloth=ze.lower())}).catch(()=>{})}function Oe(X){if(s.settled||s.end>=0)return;let ze=c.phase==="ready";P.clear(),re(),s.lens.finish(),s.area=0,s.skip=X,s.end=0,c.phase="finishing",c.v=c.turn=0,m=-1,Ue("dip").style.opacity=0,Ue("mow-all").disabled=!0,Ue("work").textContent="Mow again";let Pe=X?1.128:.463,je=s.curtain={start:s.clock,time:0,amount:0,sweep:Pe,drop:Pe+.085,ready:ze,cloth:null};if(s.reduced||u||!window.frameElement){ge();return}je.front=Xe=>{let De=je.amount,Be=Xe-c.deck.x,Ye=.105-.218*K(0,4.94,Math.abs(Be)),Re=.021*L(3.83*Xe+7.37*De)+.012*$(9.31*Xe-6.18*De);return ie(De+(Ye+Re)*4*De*(1-De))},je.timer=setTimeout(()=>{s.curtain===je&&ge()},1e3*(je.drop+2.12)),Ce(je),W(),Ue("hud").inert=Ue("top").inert=!0,Ue("announce").textContent=(X?"Finishing the lawn.":"Lawn complete.")+" Tap or press Enter for the portfolio.",n.classList.toggle("last-stripe",!ze),n.classList.add("curtain-call"),G(),s.note?.("sweep",null,null,X?1.05:.63,X?1.05:1.55)}e.addEventListener("keydown",X=>{s.curtain&&X.code==="Enter"&&!X.repeat&&(X.preventDefault(),ge())}),e.addEventListener("pointerdown",X=>{s.curtain?.time>.3&&X.isPrimary&&X.button===0&&(s.curtain.press=X)}),e.addEventListener("pointerup",X=>{let ze=s.curtain?.press;ze?.pointerId===X.pointerId&&Math.hypot(X.clientX-ze.clientX,X.clientY-ze.clientY)<10&&ge()});function be(X){let ze=s.curtain;ze.time+=X;let Pe=ze.time;if(c.phase!=="done"){let Xe=ie((Pe-.021)/(ze.sweep-.021));ze.amount=Xe+.43*Xe*(1-Xe)*(2*Xe-1),c.sweep(ze.amount,ze.front)}let je=Pe-ze.drop;if(je>=0&&je<X&&s.note?.("pull",null,null,.94,.83),je>=.314&&je-X<.314&&s.note?.("huff",null,null,1.02,.876),je>=1.048&&je-X<1.048&&s.note?.("close",null,null,1.3,1.22),je>=1.23){ge();return}g.step?.(X,null),s.lens.update(s,X)}function j(){let X=s.curtain,ze=X.time-X.drop;if(!(ze<0)){if(X.cloth&&!X.dissolve)try{if(X.cloth.draw(ze))return}catch{X.cloth.remove(),X.cloth=null}X.dissolve=!0,Ue("dip").style.opacity=String(K(0,.29,ze)),ze>=.3&&ge()}}function N(X){s.end>=0||(P.clear(),re(),u||G(),s.lens.finish(),s.end=0,s.skip=X,c.phase="finishing",c.v=c.turn=0,m=-1,Ue("dip").style.opacity=0,X?(Ue("mow-all").disabled=!0,n.classList.add("skipping")):(n.classList.add("finale"),s.reduced?W():_()),s.reduced?me():u||g.finish?.())}function q(X=!1){if(!s.settled){if(ee(),s.settled=!0,Ue("mow-all").disabled=!0,Ue("work").textContent="Mow again",s.skip){R();return}Ue("tea").hidden=!1,X&&oe(F),Ue("announce").textContent=X?"Lawn’s done! Mow again, view work or play the ending.":"Lawn’s done! Mow again or view work.",Ue("final-title").focus({preventScroll:!0})}}function M(){s.end<0||s.settled||(s.fade=-1,Ue("dip").style.opacity=0,c.sweep(1),s.end=10.8,s.first=!1,g.jump?.(),q())}function he(){s.stopped||!s.settled||F.hidden||(F.hidden=Ue("tea").hidden=!0,s.settled=!1,s.end=$o,G(),_())}function ue(){qe(),ee(),Y(!1),P.clear(),f=h(),c.reset(),f=Math.random,Object.assign(s,{clock:0,dt:0,area:0,end:-1,fade:-1,skip:!1,settled:!1,lastMove:0,lastPick:-100,target:null,photo:!1}),s.first=v,m=-1,O=!1,Ue("dip").style.opacity=0,n.classList.remove("finale","skipping"),Ue("tea").hidden=!0,Ue("work").textContent="View work",Ue("mow-all").disabled=!1,Ue("announce").textContent="",o.open&&o.close(),s.lens.update(s,0,!0),g.reset?.(),Q(),B.update(!0),u||(W(),te())}function Z(X,ze){if(s.settled&&b())return;let Pe=c.picked;if(s.clock+=X,s.dt=X,s.arrival>=0){if(s.arrival===0&&!u&&g.audio?.autoplayIntro?.(),ce(),s.arrival<.282&&s.arrival+X>=.282&&s.note?.("sing",c.deck.x,c.deck.z,.823),s.enteringFirst&&s.arrival<1.21)for(let[je,Xe,De]of[[.588,.692,1.16],[.892,.438,1.02],[1.201,.203,.914]])s.arrival<je&&s.arrival+X>=je&&s.note?.("bump",c.deck.x,c.deck.z,Xe,De);s.arrival+=X,s.enteringFirst&&(s.first=s.arrival>=sn,s.arrival>ts-.302&&(Ue("arrival-scene").style.opacity=String(K(ts,ts-.302,s.arrival)))),s.arrival>=(s.enteringFirst?ts:es)&&Y(!1)}if(s.curtain){be(X);return}if(s.fade>=0){s.fade+=X;let je=s.fade;Ue("dip").style.opacity=String(K(0,.245,je)*(1-K(.293,.677,je))),je>=.257&&s.end<10.8&&(c.sweep(1),s.end=10.8,s.first=!1,s.area=0,g.jump?.(),s.note?.("tea",null,null,1,1,.079)),je>=.677&&(s.fade=-1,q(!0)),je>=.257&&s.lens.update(s,X);return}if(s.end>=0)s.end+=X,c.phase!=="done"&&c.sweep(Le(1,s.end/1.2)),s.end>=$o&&(s.first=!1),s.end>=U&&(U=1/0,oe(T)),s.end>=(s.skip?1.21:10.8)&&q(),s.area=0;else{if(ze&&(s.lastMove=s.clock),s.area=c.step(X,ze),Pe!==c.picked&&(s.lastPick=s.clock),c.phase==="finishing"){Oe(!1);return}!O&&!s.photo&&!u&&c.progress()>.635&&(O=!0,window.frameElement&&parent.Shelf?.dressStage?.())}g.step?.(X,ze),s.lens.update(s,X)}function I(X,ze=!1){ze&&s.lens.update(s,0,!0),!S&&(g.draw(X,ze),s.curtain?.ready||B.update(ze),s.curtain&&j())}function ne(X){if(k=0,!(s.stopped||z||u))try{if(S){if(!s.enteringFirst)return;if(!V.running){n.classList.remove("showing-film","holding-film"),k=requestAnimationFrame(ne);return}if(V.held)return}let ze=l?pe(1e-5,(X-l)*.001):1/60,Pe=V.advance(Le(ze,.1),S);if(Pe>.31&&s.enteringFirst){let Xe=Pe-.04;s.arrival+=Xe,s.clock+=Xe,Pe=.04}S&&n.classList.toggle("showing-film",V.covered),l=X,s.enteringFirst||g.calibrate?.(ze),m>=0&&(m+=Pe,m>=.125&&(s.first=v),Ue("dip").style.opacity=String(s.reduced?0:pe(0,1-Math.abs(1-m*8))),m>=.25&&(m=-1));let je=Math.ceil(Pe*30);for(let Xe=0;Xe<je;Xe++)if(Z(Pe/je,P.input(Pe/je)),s.stopped)return;if(S&&s.enteringFirst&&V.running&&(V.held||s.arrival>=5.061)){V.hold(),n.classList.add("holding-film");return}!V.covered&&(s.fade<0||s.fade>=.257)&&I(ze),!s.stopped&&!u&&!k&&(k=requestAnimationFrame(ne))}catch(ze){A(ze)}}function A(X){z||(s.curtain&&ge(),z=!0,s.stopped=!0,V.release(),cancelAnimationFrame(k),g?.hush?.(!0),g?.audio?.close(),t(X))}function te(){z||document.hidden||b()||!!document.querySelector("dialog[open]")?(s.stopped=!0,P.clear(),s.enteringFirst&&V.release(),cancelAnimationFrame(k),k=l=0,g.hush?.(!0)):(s.stopped=!1,g.hush?.(!s.sound),!k&&!u&&(k=requestAnimationFrame(ne)))}function ve(){let X=innerWidth||1,ze=innerHeight||1,Pe=parseFloat(getComputedStyle(n).getPropertyValue("--matte"))||0;s.lens.size(X,ze,Pe),g.resize(X,ze),V.resize(),s.curtain&&s.curtain.time<s.curtain.drop&&Ce(s.curtain),u&&I(0,!0)}function ye(){let X=n.classList.contains("portfolio-open");X&&Y(!1),!X&&w&&s.settled&&ue(),w=X,te()}Ue("pause").onclick=E,Ue("resume").onclick=()=>o.close(),o.onclose=()=>{te(),W()},Ue("quality").value=s.quality,Ue("quality").onchange=X=>{s.quality=X.target.value,Go.set("quality",s.quality),g.quality?.(),ve()},Ue("steady").onchange=X=>{s.steady=X.target.checked,Go.set("steady",s.steady?"on":"off"),s.steady&&v&&(v=s.first=!1,m=-1,Ue("dip").style.opacity=0),Q(),c.phase==="ready"&&g.action?.reset(),s.lens.update(s,0,!0),I(0)},Ue("blade").onchange=X=>{c.blade=X.target.checked},ae.querySelector("span").textContent=(s.phone?"Tap":"Click")+" for sound",ae.onclick=()=>{let X=!!g.audio?.audible;X||!s.sound?fe():G(),X||s.note?.("sing",null,null,.693),ce()},Ue("skip-intro").onclick=re,T.onclick=()=>{!T.hidden&&!s.stopped&&M()},F.onclick=he,Ue("replay-intro").onclick=()=>{s.reduced||(ue(),Y(!0),s.lens.update(s,0,!0))},Ue("autoplay-intro").checked=s.intro,Ue("autoplay-intro").onchange=X=>{s.intro=X.target.checked,Go.set("intro",s.intro?"on":"off")},Ue("audio").setAttribute("aria-pressed",String(s.sound)),Ue("audio").onclick=fe,Ue("view").onclick=Ue("person").onclick=le,Ue("name").onclick=X=>{X.preventDefault(),R()},Ue("workbtn").onclick=Ue("view-work").onclick=R,Ue("work").onclick=()=>n.classList.toggle("portfolio-open"),Ue("mow-all").onclick=()=>Oe(!0),Ue("again").onclick=Ue("start-over").onclick=Ue("restart").onclick=()=>{u=!1,ue()};let de=new MutationObserver(ye);if(de.observe(n,{attributes:!0,attributeFilter:["class"]}),window.frameElement&&de.observe(window.frameElement,{attributes:!0,attributeFilter:["inert"]}),new MutationObserver(te).observe(n,{attributes:!0,subtree:!0,attributeFilter:["open"]}),d.addEventListener("change",()=>{s.reduced=d.matches,s.reduced&&(re(),s.curtain?ge():s.end>=0&&me())}),window.addEventListener("resize",ve),document.addEventListener("visibilitychange",te),window.addEventListener("pagehide",X=>{g.hush?.(!0),P.clear(),V.release(),!X.persisted&&window.parent!==window&&parent.felt===window.felt&&delete parent.felt}),window.addEventListener("pageshow",te),s.phone&&s.quality==="high"&&(s.first=v),ve(),ue(),y()?Y(!0):V.release(),S){s.lens.update(s,0,!0);try{let X=await J;if(z)return;X.resize(innerWidth,innerHeight),await g.rehearse(X,()=>X.draw(0,!0)),g=X}catch(X){A(X);return}if(z)return;S=!1,g.resize(innerWidth,innerHeight),V.resume(),n.classList.remove("showing-film","holding-film"),n.classList.toggle("opening",s.arrival>=0),l=0}I(0,!0),e.dataset.ready="1",n.classList.remove("preparing"),!a.has("studio")&&window.frameElement&&V.afterRelease(()=>parent.Shelf?.warmStage?.());function ke(X=!0){u=X,X?(V.release(),cancelAnimationFrame(k),k=l=0,g.hush?.(!0)):(s.photo=!1,te())}function Ke(X,ze=null){if(!(X>0))return I(0),c.progress();let Pe=Math.max(1,Math.ceil(X*60));for(let je=0;je<Pe;je++)Z(X/Pe,typeof ze=="function"?ze(c,je*X/Pe):ze);return b()||I(X),c.progress()}function Ve(X="start",ze=10.8){if(ke(),v=X==="arrival"&&i,ue(),s.photo=!0,X==="arrival"){Y(!0),I(0,!0);return}if(X==="start"){I(0,!0);return}let Pe=(Ye,Re,rt)=>{c.angle=rt,c.x=Ye,c.z=Re,c.deck={x:Ye+L(rt),z:Re+$(rt)}},je=s.lens.camera.aspect,Xe=je<.954?.685:2.165+.46*K(.978,1.162,je)*(1-K(1.249,1.583,je));if(c.daisies=[{x:-3.05,z:-1.032,picked:!1,age:3},{x:-1.51,z:.92,picked:!1,age:3},{x:X==="mid"?Xe:je<.75?.701:2.957,z:X==="mid"?je<.954?2.099:1.035:je<.75?1.493:.051,picked:!1,age:3}],X==="back"&&(c.daisies[2]=je>=.84?{x:2.255,z:-2.44,picked:!1,age:3}:{x:1.713,z:-.993,picked:!1,age:3}),X==="first"){let Ye=s.lens.camera.aspect,Re=K(1.021,1.681,Ye);c.daisies[2]=Ye<.84?{x:.516,z:.229,picked:!1,age:3}:{x:.028+Le(2.836,(.624+.107*Re)*Ye),z:.747-2.612*Re,picked:!1,age:3}}let De={go:1,turn:0};c.phase="mowing";function Be(Ye,Re,rt=305){let ct=Re?Ne:0;Pe(Ye+1,Re?3.26:-3.26,1.5*Ne),c.v=0;for(let We=0;We<56;We++)Z(1/60,{go:0,turn:Re?-1:1});if(c.angle=ct,c.turn=0,X==="back"&&!Re&&Ye>0&&je>=.84)for(let We=0;We<3;We++)Z(1/60,null);for(let We=0;We<rt;We++)Z(1/60,De)}if(X==="mid"&&je>=1.566){let Ye=function(We){for(let Se=1;Se<=63;Se++){let Ie=Le(Se,63-Se,13)/13;Z(1/60,{go:0,turn:We*Ie*.6*Ne/1.9})}},Re=function(We,Se=1){for(let Ie=0;Ie<We;Ie++)Z(1/60,{go:Se,turn:0})};c.daisies[0]={x:-2.735,z:2.611,picked:!1,age:3},c.daisies[1]={x:-2.02,z:-2.797,picked:!1,age:3},c.daisies[2]={x:2.123,z:.5903,picked:!1,age:3},Pe(-2.046,3.27,1.5*Ne),Ye(-1);let rt=-1;for(let[We,Se]of[[.794,21],[.95,44],[.965,45],[.961,45]])Re(305),Ye(rt),Re(Se,We),Re(13,0),Ye(rt),rt=-rt;let ct=(We,Se)=>We>0&&We<Se?L(We*Ne/Se):0;Re(25);for(let We=1;We<=136;We++){let Se=.792*(ct(We,35)-ct(We-61,35))-.17*(ct(We-95,13)-ct(We-111,13)),Ie=(We>61&&We<=117?.273:1)*Math.sqrt(1-Se*Se);Z(1/60,{go:Ie,turn:Se})}}else{Be(-3.06,!0),Be(-2.295,!1),Be(-1.53,!0),Be(-.751,!1);let Ye=X==="back"||X==="turn",Re=je>=(X==="mid"?.954:.84);if(Be(.028,!0,Ye?300:X==="mid"?Re?114:93:X==="first"&&Re?117:81),X==="mid"&&!Re)for(let We=0;We<15;We++)Z(1/60,{go:Math.sqrt(1- -.708*-.708),turn:-.708});Ye&&Be(.769,!1,X==="turn"?4:Re?124:129)}X==="first"&&(v=s.first=!0),(X==="end"||X==="thread"||X==="finish")&&(N(!1),Ke(X==="thread"?7.53:ze),ke()),g.mark?.(X),Q(),I(0,X!=="mid"&&X!=="back"&&X!=="turn")}let Te={rules:c,play:Ke,show:Ve,freeze:ke,reset:ue,render:()=>I(0,!0),g:s,world:g};window.felt=Te,window.parent!==window&&parent.Shelf&&(parent.felt=Te),te()}export{Vd as boot};

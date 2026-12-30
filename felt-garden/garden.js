// Mo the lawn! / Felt. Generated from main.js by tools/pack.mjs.
var rr=[[.528,-.948,.954,.156,-.179,[3,25,36,66,148,159,211,268,481]],[.718,-.483,1.057,.149,-.367,[4097,5590,8591,5444,41,3416,9452,7930,3634]],[.92,-.229,1.528,.143,-.422,[8900,3646,6e3,6149,3290,3941,8685,5392,1035]],[1.134,.586,1.732,.132,-.49,[7564,6364,198,7744,4810,7214,1398,3361,4662]],[1.396,.645,1.938,.129,-.641,[4275,3671,8535,5571,4918,3227,9053,7705,7221]],[1.578,.053,1.847,.142,-.713,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1.961,-.127,1.536,.144,-.922,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1/0,.094,2.041,.147,-.653,[4,39,31,3671,8535,4275,2696,2225,7221]]].map(([e,t,o,n,r,i],d)=>({upTo:e,x:t,z:o,y:n,yaw:r,seeds:i,index:d}));function qs(e){for(let t of rr)if(e<t.upTo)return t;return rr[rr.length-1]}var _r=[[[.734,-1.343],[-1.104,.775,.37,.495,-.2],[.299,.634,.323,.546,.125]],[[.59,-1.109],[-1.278,.724,.356,.512,-.061],[.3,.634,.332,.548,.096]],[[.715,-1.052],[-1.551,.816,.359,.453,.118],[.478,.634,.362,.412,-.089]],[[.769,-1.118],[-1.513,.634,.38,.501,.169],[-1.143,.634,.356,.432,-.094]],[[.912,-.827],[-1.212,.634,.325,.501,-.196],[-1.188,.634,.38,.531,-.139]],[[1.086,-1.567],[-1.976,1.103,.38,.501,.287],[-1.52,.873,.349,.474,.144]],[[1.283,-1.108],[-2.145,1.071,.38,.471,.287],[-1.753,.767,.354,.468,.173]],[[1.274,-.784],[-1.759,.739,.35,.489,-.218],[-.318,.656,.349,.456,.182]]];var{sin:K,cos:ee,abs:qe,max:pe,min:We,sqrt:Mt,atan2:ut,hypot:Ue,PI:Ge,exp:Jt,pow:Kl,floor:Ae,round:Qt}=Math,Ee=Ge*2,eo=Ge/180,le=(e,t=0,o=1)=>We(o,pe(t,e)),xe=(e,t,o)=>e+(t-e)*o,wo=(e,t,o,n)=>t+(e-t)*Jt(-o*n),Qe=e=>ut(K(e),ee(e)),Ai=e=>e*e*(3-2*e),S=(e,t,o)=>Ai(le((o-e)/(t-e))),De=(e,t,o,n,r)=>S(e,t,r)*(1-S(o,n,r));function ft(e=42){let t=e|0;return(o=0,n=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,xe(o,n,t/4294967296))}var Lt=class{constructor(t=0){this.reset(t)}reset(t){this.x=t,this.v=0}to(t,o,n){let r=this.x-t,i=this.v+o*r,d=Jt(-o*n);return this.v=(this.v-i*o*n)*d,this.x=t+(r+i*n)*d,this.x}},zn=.473,to=6.8,Ut=7.1,Ht=to*.5,Rt=Ut*.5,$n=e=>le(e,-Ht+.28,Ht-.28),es=e=>le(e,-Rt+.28,Rt-.28),Ye=e=>document.getElementById(e),Go={get(e,t){try{return localStorage.getItem("mo:felt:"+e)??t}catch{return t}},set(e,t){try{localStorage.setItem("mo:felt:"+e,t)}catch{}}};var ts=3.684,os=8.25,sn=6.72,rn=e=>e.enteringFirst?S(5.35,8.14,e.arrival):e.first?1:0,$r=(e,t=!1)=>t?S(5.29,8.12,e):S(1.28,ts,e),an=e=>e<=2/3?0:e<=9/7?.45:1;function ea(e,t,o,n,r){if(e.enteringFirst)return Ei(e,t,o,n,r);let i=e.arrival,{x:d,z:h}=e.s.deck,f=le((e.lens.camera.aspect-.75)*2),u=(H,Z)=>xe(H,Z,f),x=S(-.268/3.649,1,i/ts),p=S(.314,u(1.776,1.676),i),a=S(.087,u(2.936,2.536),i),s=S(.594,ts,i),l=ut(t.x-d,t.z-h),k=Ue(t.x-d,t.z-h),z=Ue(t.x-o.x,t.z-o.z),g=t.y-o.y,c=ut(t.x-o.x,t.z-o.z)-l,v=xe(u(1.661,1.926),l,s)-u(1.482,1.761)*(x-s),b=xe(u(.891,.979),k,s)+.526*(x-s)+u(1.795,.585)*(p-s),O=xe(u(.452,.484),t.y,s)+u(.944,.659)*(a-s);t.set(d+b*K(v),O,h+b*ee(v));let L=S(.289,u(1.655,1.981),i),m=t.x-d+u(.262,.214)*L,y=t.z-h-u(.503,.283)*L,W=Ue(m,y),D=xe(W,z,r),w=xe(ut(m,y),v+c,r),M=xe((O-u(.42,.38)-u(.39,.361)*L)/W,g/z,r);o.set(t.x-D*K(w),t.y-D*M,t.z-D*ee(w));let U=1-S(.457,2.637,i),F=Ue(b,O-.443),T=Ue(t.x-d+.39,t.y-1.129,t.z-h-.814);return e.focus=xe(xe(T,t.distanceTo(o),r*.367),F,U),xe(u(56.1,43.26)+u(7.81,4.25)*a,n,r)}function Ei(e,t,o,n,r){let i=e.arrival,{x:d,z:h}=e.s.deck,f=e.lens.camera.aspect,u=an(f),x=(be,C)=>xe(be,C,u),p=be=>Math.tan(be*Ge/360),a=be=>Math.atan(be)*360/Ge,s=Math.atan2(t.y-o.y,Ue(t.x-o.x,t.z-o.z)),l=e.lens.chest.shift,k=Ue(t.x-d,t.z-h),z=t.y,g=S(1.62,3.78,i),c=S(1.73,3.8,i),v=S(0,1.95,i),b=S(5.12,8.167,i),O=1-b,L=xe(S(5.28,6.855,i),S(5.413,7.836,i),S(.99,1.866,f)),m=x(1.991,2.249),y=x(.694,.77),W=x(1.155,1.152),D=x(-.215,-.306),w=x(.991,.734)+.167*(u===.45?1:0),M=x(1.967,1.932)-.047*v,U=x(.925,1.004)+.032*v,F=(u===0?.498:.581)+.014*v,T=xe(U*K(M),m,g)*O,H=k*k-y*y,Z=.879*m*m/H,X=xe(U*ee(M),Math.sqrt(y*y+H*(1-O*O)**Z),g),G=xe(xe(F,W,c),z,b);t.set(d+T,G,h+X);let j=D*g,$=w*g,ae=Ue(T-j,X-$),re=ut(m-D,y-w)-ut(m,y),B=g<1?ut(T-j,X-$):ut(T,X)+re*(1-S(5.142,6.695,i)),ie=xe(x(.415,.388),.927,c),fe=g<1?Math.atan2(G-ie,ae):Math.atan2(W-.927,Ue(m-D,y-w)),ce=s-Math.atan(l*p(n)),Q=xe(fe,ce,S(5.883,7.986,i)),E=Math.hypot(T,X,z-.536),J=p(n)*Math.hypot(k,z-.536),ne=a(J/E),_=xe(x(46.18,38.115),x(41.66,29.92),g),te=f>15/7&&f<=2.4?15/7/f:1,me=xe(te===1?_:a(p(_)*te),ne,L),ze=Math.tan(Q+Math.atan(l*r*p(me)));o.set(t.x-3.4*K(B),t.y-3.4*ze,t.z-3.4*ee(B));let ge=1-S(5.159,5.697,i),Ce=Ue(T,X,G-.527)-.044*ge,Oe=Ue(T+.276,X-.875,G-1.121)-.113*ge;return e.focus=xe(xe(Ce,Oe,S(1.884,3.37,i)),e.lens.chest.focus,S(5.283,7.094,i)),me}function ta(e,t){let o=()=>an(innerWidth/innerHeight),n=()=>!e.reduced&&!navigator.connection?.saveData&&innerWidth<=2.4*innerHeight,r=null,i=null;function d(){let c=r;if(!c)return;r=null;let{video:v,url:b}=c;c.reel&&(c.reel.onpart=null),c.request.abort(),v.onloadedmetadata=v.onloadeddata=v.onerror=null,v.pause(),v.removeAttribute("src"),v.remove(),v.load(),b&&URL.revokeObjectURL(b),c.after?.()}function h(c){let v=c.video;if(!(c!==r||!c.started||c.playing||v.readyState<1||document.hidden)){if(e.arrival>1.43){d();return}c.playing=!0;try{e.arrival>.148&&v.seekable.length&&v.seekable.end(0)>e.arrival+.082&&(v.currentTime=e.arrival+.063),v.play().then(()=>{c.running=!0},c.cancel)}catch{c.cancel()}}}function f(){if(!n()||r)return;let c=document.createElement("video");if(!c.canPlayType("video/mp4"))return;let v=o(),b=v===0?"tall":v===1?"wide":"square",O=window.reel?.name===b&&!window.reel.failed&&!window.reel.stopped?window.reel:null,L=new AbortController,m=r={video:c,crop:v,request:L,cover:!1,wait:0,since:null};m.cancel=()=>{r===m&&d()},c.playsInline=c.muted=c.defaultMuted=!0,c.disablePictureInPicture=c.disableRemotePlayback=!0,c.setAttribute("aria-hidden","true"),c.style.cssText="transition:none;opacity:0;pointer-events:none",c.preload="auto",c.onloadedmetadata=c.onloadeddata=()=>h(m);let y="./overture/"+b+".mp4?v=2611a0c4397";if(c.onerror=()=>{if(r===m){if(m.playing||e.arrival>.36){d();return}c.onerror=m.cancel,fetch(y,{signal:L.signal,priority:"low"}).then(D=>D.ok?D.blob():null).then(D=>{if(r===m){if(!D?.size){d();return}m.url=URL.createObjectURL(D.type==="video/mp4"?D:D.slice(0,D.size,"video/mp4")),c.src=m.url,c.load()}}).catch(m.cancel)}},t.prepend(c),!O){c.src=y,c.load();return}m.reel=O;function W(){if(!(r!==m||!m.reel)){if(O.onpart=null,O.cancel?.(),m.playing){d();return}m.url&&URL.revokeObjectURL(m.url),m.url=m.reel=null,c.src=y,c.load()}}if(O.live)try{u(m,W)}catch{W();return}O.start().then(D=>{if(!(r!==m||!m.reel||D&&O.live)){if(!D){W();return}m.reel=null,m.url=URL.createObjectURL(new Blob(O.parts,{type:"video/mp4"})),c.src=m.url,c.load()}})}function u(c,v){let{video:b,reel:O}=c,L=new O.Source;c.url=URL.createObjectURL(L),L.addEventListener("sourceopen",()=>{if(c!==r||L.readyState!=="open")return;let m;try{m=L.addSourceBuffer(O.codec)}catch{v();return}m.onerror=v;let y=0,W=()=>{if(!(c!==r||L.readyState!=="open"||m.updating))try{y<O.parts.length?m.appendBuffer(O.parts[y++]):O.done&&L.endOfStream()}catch{v()}};m.onupdateend=O.onpart=W,W()},{once:!0}),b.src=c.url,b.load(),b.requestVideoFrameCallback?.(()=>h(c))}function x(){p(),f(),r&&(r.started=!0,h(r))}function p(){r&&(r.crop!==o()||!n())&&d()}function a(c,v=!1){let b=r;if(!b||!b.started)return c;let O=b.video,L=e.arrival;if(!b.recued&&b.running&&b.since===null&&L<.12&&O.currentTime-L>.186&&O.seekable.length&&O.seekable.start(0)<=L&&O.seekable.end(0)>L+.08){b.recued=!0;try{O.currentTime=L,b.seekUntil=performance.now()+307}catch{}}if(O.seeking&&b.seekUntil>performance.now())return 0;if(v&&b.cover&&(O.paused||O.ended||O.readyState<2||O.seeking||O.currentTime>=5.667))return s(),O.seeking?0:pe(0,O.currentTime-L);if(!b.running||O.seeking||O.readyState<2)return(b.since!==null||L>1.58)&&d(),c;let m=O.currentTime;if(b.since===null){if(L>1.59)return d(),c;let D=m-L-c;if(v&&D>.29&&m<1.43)return b.since=m,m-L;if(Math.abs(D)>.014)return Math.abs(D)>.29?(d(),c):We(1.21*c,pe(.561*c,c+.31*D));b.since=L<.056?-.24:L}if(b.wait=m>L+1e-4?0:b.wait+c,b.wait>.14&&v&&b.cover)return s(),k(b),0;if(b.wait>.14||O.paused||O.ended||m>=5.667)return d(),m>=5.667&&m-L>.31?m-L:c;if(!b.join&&!v&&m>.5&&m<5.22){let D=O.buffered;D.length===1&&D.start(0)<=m&&D.end(0)<m+.25&&(b.join=m)}if(b.join&&m>=b.join+.15)return d(),pe(0,m-L);let y=b.join?S(b.join+.15,b.join,m):S(5.635,5.25,m),W=S(b.since,b.since+.15,m)*(v?1:y);return O.style.opacity=String(W*(.997+5e-4*m)),b.cover=W===1&&(v||m<4.93),pe(0,m-L)}function s(){!r?.running||r.held||(r.held=!0,r.video.pause())}let l=c=>c.buffered.length?c.buffered.end(c.buffered.length-1):0;function k(c){let v=c.video,b=setInterval(()=>{if(c!==r||!c.held){clearInterval(b);return}let O=l(v);v.readyState<3||O<We(v.currentTime+1.5,5.7)||(clearInterval(b),z(),i?.())},60)}function z(){let c=r;if(c?.held){if(c.video.ended||c.video.currentTime>=5.667||c.video.readyState<2){d();return}c.held=!1,c.wait=0,c.video.play().catch(c.cancel)}}function g(c){let v=r?.video;if(!(!v?.videoWidth||v.readyState<2))try{let b=document.createElement("canvas");b.width=v.videoWidth,b.height=v.videoHeight,b.getContext("2d",{alpha:!1}).drawImage(v,0,0),b.setAttribute("aria-hidden","true"),c.prepend(b)}catch{}}return{prepare:f,begin:x,resize:p,release:d,advance:a,hold:s,resume:z,still:g,afterRelease(c){r?r.after=c:c()},set onthaw(c){i=c},get buffered(){let c=r?.video;if(!c)return!1;let{reel:v}=r;return v?.done?c.readyState>=1:c.readyState<2?!1:v?.live?l(c)>1.3:c.readyState===4||c.buffered.length>0&&c.buffered.end(0)>3},get seconds(){return r?l(r.video):0},get inHand(){return r?l(r.video)-r.video.currentTime:0},get held(){return!!r?.held},get running(){return!!r?.running},get covered(){return!!r?.cover}}}import*as zo from"../vendor/three.module.min.js";var kn=[.108,.467,0],ns=[.121,.293,.006],ln=[.13,.097,0],Qo=[.154,.797,.007],ss=[.222,.641,.019],cn=[.246,.516,.042],zs=[.126,.7,.28],oa=[.158,.7,.28],ks=[0,.885,0],st={root:0,hips:1,body:2,head:3,browL:7,browR:8,waves:[[4,15],[5,6],[12,30]],bead:9,lid:10,grin:11,neck:13,lipMid:14,crown:15,cable:27,deck:30,motor:31,box:32,handle:33,stars:[38,39,40],lip:40,jaw:41,yarn:41,feet:[34,35,36,37],mug:42,tea:43,handThread:44},qo=e=>{let t=e<0?16:23;return{thigh:t,shin:t+1,hem:t+2,shoe:t+3,arm:t+4,fore:t+5,hand:t+6,yoke:e<0?33:43,cuffPin:e<0?31:32,relaxed:e<0?45:44}},Ss=[.224,.261,.295,.33,.38],Ks=e=>e<0?[17,34,35,36,16]:[24,37,38,39,23];var ar=.247,ir=.288,Wt={front:ar,back:ir,radius:(ar+ir)*.5,offset:(ir-ar)*.5},lr=[-1,1].flatMap(e=>[-1,1].map(t=>[e*.283,.12,1+(t>0?Wt.front:-Wt.back)])),rs=e=>[-.237,.215,.922+e*.078];function na(e,t){let[o,n,r]=rs(e),i=t*Math.PI/5,d=t%2?.013:.026,h=d*Math.cos(i),f=d*Math.sin(i);return[o+h,n+.154*h-.0024*Math.cos(i*2),r+f]}var Pe=(...e)=>new zo.Vector3(...e),xt=(e,t=1)=>Pe(e[0]*t,e[1],e[2]),Zo=()=>new zo.Matrix4,et=(e=0,t=0,o=0)=>new zo.Quaternion().setFromEuler(new zo.Euler(e,t,o,"YXZ")),mt=(e,t,o,n=Pe(1,1,1))=>Zo().compose(t,o,n).multiply(Zo().makeTranslation(-e.x,-e.y,-e.z)),Dt=(e,t)=>mt(e,e,t),Nt=Zo().makeScale(0,0,0);function cr(e,t,o=!1,n=!1,r=!1){let i=e.bones;for(let d of i)d.identity();for(let d of t.bones)d.identity();i[st.lid].copy(Nt),i[st.lip].copy(Nt),i[st.jaw].copy(Nt),i[st.mug].copy(Nt);for(let d of st.stars)t.bones[d].copy(Nt);for(let d of[-1,1]){let h=qo(d);if(i[h.relaxed].copy(o?Nt:Zo()),o||i[h.hand].copy(Nt),n||r){let u=d<0?.173:-.193,x=-d*.32,p=xt(kn,d),a=xt(ns,d),s=xt(ln,d),l=xt(ln,d);l.z+=u,l.y+=d<0?.025:.064;let k=p.clone().lerp(l,.48).add(Pe(0,.012,.032));i[h.thigh].copy(Vo(p,a,p,k)),i[h.shin].copy(Vo(a,s,k,l)),i[h.shoe].copy(mt(s,l,et(-x,0,0))),i[h.hem].copy(i[h.shin]),ra(i,d)}if(!o||o==="drive")continue;let f=xt(Qo,d);if(fr(e,d,f,xt(zs,d).add(Pe(0,n?.047:0,n?.094:0)),et(-Ge/2),.04),n){i[h.hand].copy(Nt),d<0&&i[st.mug].copy(Nt);let u=xt(cn,d),x=u.clone().applyMatrix4(i[h.cuffPin]);i[h.relaxed].copy(mt(u,x,et(-1.69,0,0))),i[h.cuffPin].copy(i[h.relaxed])}}}function Vo(e,t,o,n,r=0){let i=t.clone().sub(e),d=n.clone().sub(o),h=d.length()/i.length(),f=i.normalize(),u=d.normalize(),x=et(0,r),p=new zo.Quaternion().setFromUnitVectors(f.clone().applyQuaternion(x),u).multiply(x),a=new zo.Quaternion().setFromUnitVectors(Pe(0,1,0),f),s=mt(e,o,p),l=Dt(e,a);return s.multiply(l).multiply(mt(e,e,et(),Pe(1,h,1))).multiply(l.clone().invert())}function sa(e,t,o,n,r,i,d,h,f){let u=Ks(t),x=xt(kn,t),p=xt(ln,t),a=x.clone().sub(p).normalize(),s=n.clone().lerp(o,.5),l=n.distanceTo(o),k=pe(1e-4,We(.212*l,d*.576)),z=2*ut(2*k,l),g=.5*l/K(z),c=g*z*2,v=Pe(),b=new zo.Quaternion,O=b.clone(),L=Pe(),m=Pe(1,c/(x.y-p.y),1);for(let y=0;y<u.length;y++){let W=(Ss[y]-p.y)/(x.y-p.y),D=(2*W-1)*z,w=ee(D),M=K(D),U=s.clone().addScaledVector(r,-g*M).addScaledVector(i,g*(w-ee(z))),F=v.copy(r).multiplyScalar(-w).addScaledVector(i,-M),T=.295*S(.292,.774,W)*S(.889,.478,F.y);F.y+=T*(1-F.y),F.x*=1-T,F.z*=1-T,F.normalize(),b.setFromAxisAngle(L.set(0,1,0),xe(f,h,W+T*(1-W)*.85)),O.setFromUnitVectors(L.copy(a).applyQuaternion(b),F).multiply(b),e[u[y]].copy(mt(L.copy(p).lerp(x,W),U,O,m))}}function ra(e,t){let o=Ks(t),n=e[o[0]].elements,r=e[o[4]].elements;for(let i=1;i<o.length-1;i++){let d=S(.225,.357,Ss[i]),h=e[o[i]].elements;for(let f=0;f<16;f++)h[f]=xe(n[f],r[f],d)}}function ur(e,t,o,n,r,i,d=1){let h=qo(t),f=xt(Qo,t),u=xt(ss,t),x=xt(cn,t),p=n.clone().sub(o),a=r.clone().sub(n),s=p.clone().normalize(),l=a.clone().normalize(),k=Pe(0,-1,0).applyQuaternion(i),z=s.clone().lerp(l,.59).normalize(),g=et().setFromUnitVectors(k,z).multiply(i),c=et().setFromUnitVectors(z,s).multiply(g);function v(W,D,w,M,U,F,T){let H=U.clone().applyQuaternion(M).multiplyScalar(T),Z=W.makeRotationFromQuaternion(M).scale(Pe(T,T,T)).elements,X=F.sub(H);Z[4]+=X.x/U.y,Z[5]+=X.y/U.y,Z[6]+=X.z/U.y;let G=D.clone().applyMatrix4(W);Z[12]=w.x-G.x,Z[13]=w.y-G.y,Z[14]=w.z-G.z}let b=x.clone().sub(u),O=b.clone().applyQuaternion(i),L=e[h.fore];v(L,u,n,g,b,O.lerp(a,.38),d);let y=f.clone().applyMatrix4(L).sub(n).addScaledVector(s,-.35*p.length()).addScaledVector(l,.35*p.length());v(e[h.yoke],f,o,c,f.clone().sub(u),y,d)}function fr(e,t,o,n,r,i,d=.073,h=0,f=0){let u=e.bones,x=qo(t),p=xt(Qo,t),a=xt(ss,t),s=xt(cn,t),l=Pe(0,-.071,-.016),k=n.clone().sub(l.applyQuaternion(r));u[x.hand].copy(mt(s,k,r)),u[x.cuffPin].copy(u[x.hand]),t<0&&u[st.mug].copy(u[x.hand]);let z=k.clone().sub(o),g=z.length();z.normalize();let c=Pe(t*i,-.067+h*(.026-.004*f),-.014);c.addScaledVector(z,-c.dot(z)).normalize();let v=.16,b=.132,O=le((v*v-b*b+g*g)/(2*g),.04,g*.526),L=le(Math.sqrt(pe(0,v*v-O*O)),.012,d+h*.022*S(.247,.159,g)),m=o.clone().addScaledVector(z,O-.002*h).addScaledVector(c,L);if(u[x.arm].copy(Vo(p,a,o,m)),ur(u,t,o,m,k,r,1+.045*h),h){let y=1+.062*h;u[x.arm].multiply(mt(p,p,et(),Pe(y,1,y)))}}import*as no from"../vendor/three.module.min.js";import*as ko from"../vendor/three.module.min.js";var Ws=[],Sn=1/0,pr=0;function Ls(){for(;pr<Sn&&Ws.length;)pr++,Ws.shift().start()}var yo={got:0,hold(){Sn=0},share(e){Sn!==1/0&&(Sn=e,Ls())},release(){Sn=1/0,Ls()}};async function Kn(e,t=0){if(Sn===1/0)return e();await new Promise(o=>{Ws.push({start:o,rank:t}),Ws.sort((n,r)=>r.rank-n.rank),Ls()});try{return await e()}finally{pr--,Ls()}}async function aa(e){if(!e.body?.getReader)return e.arrayBuffer();let t=e.body.getReader(),o=[],n=0;for(;;){let{done:d,value:h}=await t.read();if(d)break;o.push(h),n+=h.length,yo.got+=h.length}let r=new Uint8Array(n),i=0;for(let d of o)r.set(d,i),i+=d.length;return r.buffer}var Ln=[],_o=[];function la(e){return import("./decode.js?v=7919e9f2fe4").then(({comb:t})=>t(e))}function mr(e){if(e.current||!Ln.length)return;let t=e.current=Ln.shift();e.thread.postMessage(t.args)}function ca(e){for(let o=0;o<e;o++){let n;try{n=new Worker(new URL("./decode.js?v=7919e9f2fe4",import.meta.url),{type:"module"})}catch{break}let r={thread:n,current:null};_o.push(r),n.onmessage=({data:i})=>{let{resolve:d,reject:h}=r.current;i.error?h(Error(i.error)):d(i),r.current=null,mr(r)},n.onerror=i=>{i.preventDefault(),n.terminate();let d=_o.indexOf(r);if(!(d<0))if(_o.splice(d,1),r.current&&Ln.unshift(r.current),_o.length)for(let h of _o)mr(h);else for(let h of Ln.splice(0))h.resolve(la(h.args))}}function t(){for(let o of _o.splice(0))o.thread.terminate();Ln.length=0}return t}var Wn=(e,t=3,o=!1)=>new ko.BufferAttribute(e,t,o);function ia({position:e,directions:t,skin:o,dye:n,detail:r}){return{position:Wn(e),normal:Wn(t,4,!0),skin:Wn(o,4),dye:Wn(n,4,!0),detail:Wn(r,4)}}function Qi(e){return _o.length?new Promise((t,o)=>{Ln.push({args:e,resolve:t,reject:o});for(let n of _o)mr(n)}):la(e)}var dr=["mo","room","herbarium","house","push","fence","patio"];async function jo(e,t=841,o=1,n=1,r=1,i={}){let d=await Kn(async()=>{let l=await fetch(new URL("./wool/"+e+".bin",import.meta.url));if(!l.ok)throw Error("Missing wool pattern "+e);return aa(l)},dr.includes(e)?1+dr.length-dr.indexOf(e):1),f=await Qi({name:e,seed:t,amount:o,scale:n,portion:r,meshes:i,source:d}),u=ia(f),x=new ko.Box3().setFromArray(f.box),p=new ko.Box3().setFromArray(f.ends.box);function a(l,k=0,z=u){let g=k?new ko.InstancedBufferGeometry:new ko.BufferGeometry;return Object.assign(g.attributes,z),g.boundingBox=z===u?x:p,g.boundingSphere=g.boundingBox.getBoundingSphere(new ko.Sphere),g.setIndex(Wn(l,1)),k&&(g.instanceCount=k),g}let s=a(f.ends.index,0,ia(f.ends));return s.userData.full=f.ends.total??s.index.count,r<1&&s.setDrawRange(0,2*Math.floor(s.userData.full*.5*r)),{plain:a(f.index),plush:f.fur?a(f.fur,9):null,caster:f.shadow?a(f.shadow):null,garden:f.garden?a(f.garden):null,silver:f.silver?a(f.silver):null,ends:s}}import*as ot from"../vendor/three.module.min.js";var Tt=e=>({value:e});function ua(e,t,o=!1){let n=new ot.ImageLoader,r=[],[i,d,h,f,u,x,p]=["card.jpg","floss.jpg","pressed.jpg","canopy.webp","tow.jpg","skein.jpg",...o?[]:["down.jpg"]].map(F=>{let T=new ot.Texture;return r.push(Kn(()=>n.loadAsync(new URL("./wool/"+F,import.meta.url).href)).then(H=>{T.image=H,T.needsUpdate=!0,e.phone&&!o&&t.initTexture(T)})),T}),a=Promise.all(r);p&&(p.wrapS=p.wrapT=ot.RepeatWrapping,p.anisotropy=2),u.wrapS=u.wrapT=ot.RepeatWrapping,u.anisotropy=2,f.wrapS=f.wrapT=ot.RepeatWrapping,x.wrapS=x.wrapT=ot.RepeatWrapping,x.anisotropy=2,h.wrapS=h.wrapT=ot.RepeatWrapping,h.anisotropy=o?3:1,d.wrapS=d.wrapT=ot.RepeatWrapping,d.anisotropy=o?2:1,i.wrapS=i.wrapT=ot.RepeatWrapping,i.anisotropy=o?3:1;let s=ft(31991),l=new ot.DataTexture(Uint8Array.from({length:256*256},()=>s(0,256)),256,256,ot.RedFormat);l.wrapS=l.wrapT=ot.RepeatWrapping,l.magFilter=ot.NearestFilter,l.minFilter=ot.NearestFilter,l.needsUpdate=!0;let k=new ot.Scene,z=new ot.Scene,g=new ot.Scene,c=new ot.OrthographicCamera(-1,1,1,-1,.1,40),v=new ot.DepthTexture(1024,1024,ot.UnsignedIntType);v.compareFunction=ot.LessEqualCompare,v.minFilter=v.magFilter=ot.LinearFilter;let b=new ot.WebGLRenderTarget(1024,1024,{format:ot.RedFormat,depthTexture:v,generateMipmaps:!1}),O=new ot.DepthTexture(1,1,ot.UnsignedIntType);O.compareFunction=ot.LessEqualCompare,O.minFilter=O.magFilter=ot.LinearFilter;let L=new ot.WebGLRenderTarget(1,1,{format:ot.RedFormat,depthTexture:O,generateMipmaps:!1}),m=new ot.Matrix4,y=!1;function W(){if(e.phone)return t.copyTextureToTexture(L.depthTexture,v);let{state:F,properties:T}=t,H=T?.get?.(L)?.__webglFramebuffer,Z=T?.get?.(b)?.__webglFramebuffer;if(ot.REVISION!=="170"||!H||!Z||!F?.bindFramebuffer)return t.copyTextureToTexture(L.depthTexture,v);let X=t.getContext(),{width:G,height:j}=b;F.bindFramebuffer(X.READ_FRAMEBUFFER,H),F.bindFramebuffer(X.DRAW_FRAMEBUFFER,Z);try{X.blitFramebuffer(0,0,G,j,0,0,G,j,X.DEPTH_BUFFER_BIT,X.NEAREST)}finally{F.bindFramebuffer(X.READ_FRAMEBUFFER,null),F.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}}let D=new ot.Vector3(-.54,.89,.74).normalize(),w={uReveal:Tt(!1),uGust:Tt(0),uCanopy:Tt(f),uCloth:Tt(i),uTow:Tt(u),uPress:Tt(h),uWeft:Tt(x),uDown:Tt(p||x),uNap:Tt(d),uFlecks:Tt(l),uSun:Tt(D),uDepth:Tt(v),uKey:Tt(new ot.Matrix4),uBlur:Tt(.0023),uBias:Tt(12e-5),uSunSize:Tt(1),uDusk:Tt(0),uLate:Tt(0),uStudio:Tt(1),uClock:Tt(0),uBrush:Tt([new ot.Vector3(50,50,50),new ot.Vector3(50,50,50)]),uPads:Tt(Array.from({length:4},()=>new ot.Vector3(50,50,50))),uPaw:Tt(new ot.Vector3(50,50,0)),uDent:Tt(new ot.Vector4(0,0,0,0)),uSatin:Tt(new ot.Vector4(0,0,0,0)),uFleece:Tt(e.phone?5:9)};function M(F,T,H=!0){c.left=c.bottom=-T*.5,c.right=c.top=T*.5,c.position.copy(F).addScaledVector(D,19),c.lookAt(F),c.updateProjectionMatrix(),c.updateMatrixWorld(),w.uKey.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),w.uBlur.value=(H?.023:.0172)/T,w.uSunSize.value=T,w.uBias.value=H?31e-5:77e-6,g.children.length>0&&((b.width!==L.width||!y||!m.equals(w.uKey.value))&&(L.setSize(b.width,b.height),t.setRenderTarget(L),t.render(g,c),t.setRenderTarget(null),m.copy(w.uKey.value),y=!0),t.initRenderTarget(b),W(),t.autoClear=!1),t.setRenderTarget(b),t.render(z,c),t.autoClear=!0,t.setRenderTarget(null)}function U(F){t.compile(new ot.Mesh(void 0,F),c,k)}return{scene:k,casters:z,scenery:g,baked:L,uniforms:w,sun:D,key:c,shadow:b,map:M,prepare:U,loaded:a}}var Tn=`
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
`,hr=`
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
${Tn}
const vec2 disc[12]=vec2[12](
 vec2(.11,.07),vec2(-.26,.31),vec2(.46,-.29),vec2(.12,.68),
 vec2(-.76,-.39),vec2(.74,.37),vec2(-.61,.71),vec2(-.17,-.79),
 vec2(-.9,.12),vec2(.84,-.48),vec2(-.34,-.18),vec2(.27,-.89));
${hr}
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
`,Zn=`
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
`,Ts=`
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
`,Zs=`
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
`;var vr=`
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
  ${hr}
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
`,yr=`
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
}`;async function So(e,t,{seed:o=8888,lint:n=1,fibreScale:r=1,fur:i=!1,shared:d=null}={}){let h=Array.from({length:46},()=>new no.Matrix4),f=new no.Group,u=new no.Group;t.scene.add(f),t.casters.add(u);let x={...t.uniforms,uBones:{value:h},uOnlyArms:{value:0},uAside:{value:0},uSettle:{value:0},uFinder:{value:new no.Vector4(0,0,0,0)},uCount:{value:0},uRoves:{value:i},uMachine:{value:e==="push"},uBodyNap:{value:1},uLoft:{value:1}},p=(m,y=!1)=>{let W=new no.ShaderMaterial({uniforms:x,vertexShader:vr,fragmentShader:m==="CAST"?"void main(){gl_FragColor=vec4(1.);}":yr,defines:{[m]:1},transparent:y,depthWrite:!y}),D=m==="LINT"?new no.LineSegments(void 0,W):new no.Mesh(void 0,W);return D.frustumCulled=!1,e==="buckeye"&&(D.userData.macro=!0),m==="FLEECE"&&(D.renderOrder=5),m==="LINT"&&(D.renderOrder=6),(m==="CAST"?u:f).add(D),D},a=p("FABRIC"),s=p("FLEECE",!0),l=p("LINT",!0),k=p("CAST"),z=e==="earth"?.134:e==="butterfly"?.216:1,g=d||await jo(e,o,n,r,z);a.geometry=g.plain,s.geometry=g.plush,l.geometry=g.ends,k.geometry=g.caster;let c=[];if(e==="mo")for(let m of[a,s,l]){let y=m.geometry,W=y.index.array,D=y.attributes.skin.array,w=m.isLine?2:3,M=(H,Z)=>H===21||H===22||H===28||H===29||(H===20||H===27)&&Z===9,U=new W.constructor(W.length),F=0,T=W.length;for(let H=0;H<W.length;H+=w){let Z=M(D[W[H]*4],y.attributes.detail.array[W[H]*4+1]);Z||(T-=w);let X=Z?F:T;for(let G=0;G<w;G++)U[X++]=W[H+G];Z&&(F=X)}W.set(U),c.push([y,F])}let v=new no.Vector3,b=e==="mo",O=e==="push";function L(){for(let[m,y]of c)m.setDrawRange(0,x.uOnlyArms.value>.5?y:1/0);if(f.updateMatrixWorld(!0),u.matrixAutoUpdate=!1,u.matrix.copy(f.matrixWorld),u.matrixWorldNeedsUpdate=!0,u.visible=f.visible,t.camera&&t.scale&&e!=="buckeye"&&x.uOnlyArms.value<.5){v.set(0,b?1.11:O?.29:.14,O?.84:0).applyMatrix4(f.matrixWorld);let m=t.scale/Math.max(.15,v.distanceTo(t.camera.position)),y=b?.138+91e-5*m:O?.245+.00116*m:e==="kitten"?.023+39e-5*m+Math.min(.528,Math.max(0,m-460)*97e-5):z<1?z:.066+46e-5*m;y=Math.min(1,y*t.fibres);let W=g.ends.userData.full;g.ends.setDrawRange(0,Math.round(.5*W*y)*2),x.uBodyNap.value=1+.558*(1-y)}else x.uBodyNap.value=1;g.plush.instanceCount=t.uniforms.uFleece.value,s.visible=g.plush.instanceCount>0}return{name:e,geometry:g,root:f,cast:u,sync:L,bones:h,surface:a,shell:s,fibres:l,caster:k,uniforms:x}}function xr(e,t={}){let{yaw:o=0,nod:n=0,cant:r=0,breath:i=0,blink:d=!1,song:h=0,wing:f=0,fly:u=0,flap:x=0,flick:p=0,tail:a=0,crouch:s=0,peck:l=0,feet:k=u,chin:z=0,grip:g=0,launch:c=0,fold:v=0}=t,b=e.bones,O=S(.34,.959,l),L=1-O,m=l+.038*O*(1-S(.881,1,l)),y=Pe(0,.042,-.004),W=b[1].copy(mt(y,Pe(0,.042-.009*s-.0016*O,-.004+.004*l),et(.133*s+.969*l+.512*u-.047*i*L),Pe(1+.037*i*L,1-.06*s,1+.025*i*L))),D=Pe(0,.104,.015),w=D.clone().applyMatrix4(W),M=b[2].copy(mt(D,w,et(n*L+1.365*m-.17*h+.26*u-.105*z,o*L+.046*O,r*L)));b[d?4:3].copy(M),b[d?3:4].copy(Nt),b[5].copy(M).multiply(Dt(Pe(0,.132,.057),et(-.144*h))),b[6].copy(M).multiply(Dt(Pe(0,.132,.057),et(.367*h)));for(let U of[-1,1]){let F=U<0?7:11,T=Pe(U*.038,.108,.013),H=et(.551*f),Z=et(0,0,(1.529*f+.099*x+.079*p)*U).multiply(H);Z.premultiply(et(0,-1.523*f*U)),Z.premultiply(et(0,0,.969*x*U)),Z.premultiply(et(-.33*u+c));let X=b[F].copy(W).multiply(Dt(T,Z)),G=Pe(U*.044,.083,-.024);for(let Q=1;Q<4;Q++){let E=(2-Q)*.131*f;b[F+Q].copy(X).multiply(mt(G,G,et(E,(.039*x+.097*f)*U,-.038*f*U),Pe(1,1+.428*f,1+.552*f)))}let j=Pe(U*.015,.053,-.009),$=Pe(U*.021,.004,.002),ae=S(.054,.78,k),R=j.clone().applyMatrix4(W),re=et(1.45*k+.368*v,.112*k*U,-.078*k*U),B=$.clone().sub(j).applyQuaternion(re).add(R);B.z+=.014*v,B.y+=.0067*v;let ie=mt($,$.clone().lerp(B,ae),re,Pe(1,1,1));b[U<0?16:17].copy(ie),b[U<0?26:27].copy(ie).multiply(mt($,$,et(),Pe(1,1-.211*s*L,1)));let fe=U<0?18:22,ce=g+.983*ae*(1-g)+.46*v;for(let Q=0;Q<3;Q++){let E=[.345,.53,.721][Q]*ce,J=Pe(U*.021,.004,.002+[.00149,.0067,.01172][Q]);b[fe+Q].copy(ie).multiply(Dt(J,et(E)))}b[fe+3].copy(ie).multiply(Dt(Pe(U*.021,.004,-.005),et(-.435*ce)))}b[15].copy(W).multiply(Dt(Pe(0,.058,-.047),et(a*.593+.21*u,.144*p)))}function fa(e,t={}){let{yaw:o=0,nod:n=0,tilt:r=0,bob:i=0,blink:d=!1,sniff:h=0,clutch:f=0,down:u=0,peek:x=0,pop:p=0,duck:a=!1}=t,s=e.bones,l=Pe(0,.114,.003),k=l.clone().add(Pe(0,-.012+.004*i-.162*u-.074*u**4+.018*p+.004*x,.006*i-.015*x));s[1].copy(mt(l,k,et(.151*u,.328*o)));let z=s[2].copy(mt(l,k,et(n+(a?.681*u:0),o,r)));s[d?4:3].copy(z),s[d?3:4].copy(Nt);let g=Pe(0,.167,.102);s[5].copy(z).multiply(mt(g,g.clone().add(Pe(0,.004*h,.003*h)),et(-.214*h)));for(let c of[-1,1]){let v=Pe(c*.082,.094,.079),b=f*(c>0?.474:1),O=S(c<0?.162:.014,c<0?.719:.493,u),L=4*O*(1-O),m=(a?-.135*u:-.083*O+.043*L)+.005*b+.002,y=v.clone().add(Pe(-c*.036*O,m,-.035*O));s[c<0?6:7].copy(mt(v,y,et(-.273*b-.589*L,-c*.13,.124*b)))}}function gr(e,t=0,o=t){for(let n of[-1,1])for(let r=0;r<2;r++){let i=(n>0?3:1)+r;e.bones[i].makeRotationZ((r?t:o)*n)}}var _i=[[.186,.192,.023,.14,.271,.072],[-.212,.205,.019,.164,.31,.056],[-1.147,.233,.029,.194,.358,.143],[-1.453,.217,.019,.195,.294,.099],[-1.772,.18,.021,.203,.389,.175],[2.124,.222,.028,.218,.314,.113],[1.861,.213,.022,.247,.266,.073],[1.182,.238,.03,.287,.272,.114],[1.386,.178,.017,.298,.37,.175],[1.659,.226,.016,.233,.266,.097]];function pa(e,t){let o=e.bones;if(!(t===e.time||t>1&&e.time>1)){e.time=t;for(let n=1;n<=4;n++){let r=le((t-.138-n*.033)/(.176+n*.019)),i=r*(1-r);o[n].makeTranslation(.009*K(n*2.383)*i,.106*i,.017*ee(n*2.349)*i)}for(let[n,[r,i,d,h,f,u]]of _i.entries()){let x=o[n+5],p=(t-h)/f;if(p>1.539){x.identity();continue}let a=le(p),s=le((p-1)*2.3),l=4*s*(1-s),k=.222-.88*i+d*.26,z=.045*(1-a)+4*a*(1-a)*u+l*.012,g=(.111-i)*(1-a)-.021*(1-s),c=Pe(K(r)*i,k,ee(r)*i);if(p<0){x.makeTranslation(-.734*c.x,-.032,-.734*c.z);continue}let v=Pe(c.x+K(r)*g,c.y+z,c.z+ee(r)*g),b=1-a+.149*(1-s);x.copy(mt(c,v,et(-b*2.03*ee(r),b*.816,b*2.177*K(r))))}}}var $o=2;function da(e,t,o,n,r,i,d,h,f=0){let{end:u,reduced:x}=t,p=e.aspect,a=le((p-.75)*2),s=(H,Z)=>xe(H,Z,a),l=!x&&!t.skip,k=qe(u-$o);if(e.near=xe(.025,.0027,l?1-S(.14,.61,k):0),u<$o){let H=l?S(1.2,2.34,u):0,Z=i.clone().sub(r),X=Ue(Z.x,Z.z),G=ut(Z.x,Z.z),j=G+le(Qe(ut(-r.x,-r.z)-G),-.673,.673)*H,$=xe(ut(-Z.y,X),.785,H);if(t.first)return o.copy(r),o.y+=H*.21,n.copy(i),n.y+=H*(.19+.66*X),[d-2*H,h*(1-H)];let ae=.986*H;return o.set(le(r.x-K(G)*ae,-4.5,4.5),r.y+2.152*H,le(r.z-ee(G)*ae,-5,9)),n.copy(o).add(Pe(K(j),-Math.tan($),ee(j)).multiplyScalar(pe(.2,X))),[xe(d,s(61,48),H),h*(1-H)]}let z=x?1:S(1.908,2.8,u);o.set(xe(-1.913,-.4,z),xe(3.384,1.7,z),xe(4.795,6.6,z)),n.set(xe(.512,s(2.6,2),z),xe(.32,s(.95,1.05),z),-1),d=xe(s(67,48),s(58,42),z);let g=S(2.796,3.687,u)*(1-S(4.546,6.054,u)),c=S(2.795,4.131,u)*(1-S(4.357,5.999,u)),v=le((.46-p)/.126),b=pe(0,.592/p-.606)*S(1.929,2.839,u)*(1-S(2.769,3.674,u));n.x-=s(2.584,1.216)*g,n.y-=s(.654,.694)*g,o.y+=s(1.286,.919)*c,o.z-=s(.247,.703)*c,d+=s(1.83+13*v,-.544)*g;let O=S(4.411,6.064,u),L=S(7.897,10.49,u),m=le((1.752-p)/.527),y=Pe(s(xe(.056,1.227,L),xe(1.183,.691,L)),s(xe(1.148,1.135,L),xe(.888,.971,L)),s(xe(5.454,4.5,L),xe(4.729,4.879,L))),W=Pe(s(xe(1.423,2.0464,L),xe(1.601,1.379,L)),s(xe(.616,.5962,L),xe(.684,.728,L)),s(1.051-.555*L,1.48)),D=le((p-.462)/.321),w=2/eo*Math.atan(xe(.384+.082*D,.471+.081*D,L)/pe(p,.309)),M=s(w,xe(44.932,40.11,L)+15*m);o.lerp(y,O),n.lerp(W,O),d=xe(d,M,O);let U=f*L,F=U*xe(.917,.508,a),T=1-1.279*U*a;return T<1&&(d=2/eo*Math.atan(Math.tan(d*eo*.5)/T)),[d,a*O*xe(-.125,-.082,L)-2*F-.1*D*(1-a)*O,a*O*xe(-.189,-.064,L)+.653*U*a-b-.045*(1-a)*O*(1-L)]}var Xo=(e,t,o)=>Math.max(t,Math.min(o,e)),$i=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function Vs({W:e,D:t,corner:o=0,cut:n=.8,speed:r=1.4,ahead:i=.85,edge:d=.3,burst:h=1.1,keep:f=1/0,start:u,random:x=Math.random}){let a=Math.round(e/.04),s=Math.round(t/.04),l=new Uint8Array(a*s*4),k=new Uint8Array(a*s),z=0,g=0,c=0,v=0,b=w=>(w+.5)*.04-e/2,O=w=>(w+.5)*.04-t/2,L=(w,M)=>{let U=Math.max(0,Math.abs(w)-(e/2-o)),F=Math.max(0,Math.abs(M)-(t/2-o));return o?Math.hypot(U,F)<=o:!U&&!F};for(let w=0;w<s;w++)for(let M=0;M<a;M++)L(b(M),O(w))&&(k[w*a+M]=1,z++);let m={mask:l,cols:a,rows:s,phase:"ready",time:0,daisies:[],picked:0},y=(w,M)=>{let U=Math.floor((w+e/2)/.04),F=Math.floor((M+t/2)/.04);return U<0||F<0||U>=a||F>=s||!k[F*a+U]||l[(F*a+U)*4]>0};function W(w,M,U,F,T,H,Z){let X=Math.max(0,Math.floor((Math.min(w,U)-T+e/2)/.04)),G=Math.min(a-1,Math.ceil((Math.max(w,U)+T+e/2)/.04)),j=Math.max(0,Math.floor((Math.min(M,F)-T+t/2)/.04)),$=Math.min(s-1,Math.ceil((Math.max(M,F)+T+t/2)/.04)),ae=U-w,R=F-M,re=1/Math.max(1e-9,ae*ae+R*R),B=0;for(let ie=j;ie<=$;ie++)for(let fe=X;fe<=G;fe++){let ce=ie*a+fe;if(!k[ce])continue;let Q=b(fe)-w,E=O(ie)-M,J=Xo((Q*ae+E*R)*re,0,1);if((Q-ae*J)**2+(E-R*J)**2>T*T)continue;let ne=ce*4;l[ne]||(l[ne]=255,g++,B++),l[ne+2]=Math.round(127.5*(1+H)),l[ne+3]=Math.round(127.5*(1+Z)),m.onLay?.(ce)}return B*.04*.04}function D(){let w=null,M=-1/0;for(let U=0;U<60;U++){let F=(x()-.5)*(e-1.2),T=(x()-.5)*(t-1.2),H=Math.hypot(F-m.deck.x,T-m.deck.z);if(y(F,T)||H<Math.min(1.6,e*.35))continue;let Z=x();for(let X=0;X<8;X++)y(F+Math.cos(X*.785)*.7,T+Math.sin(X*.785)*.7)||Z++;m.daisies.length||(Z-=Math.abs(H-2.4)*2),Z>M&&(M=Z,w={x:F,z:T,picked:!1,age:0})}w&&m.daisies.push(w)}return m.isCut=y,m.progress=()=>g/z,m.width=()=>n*(1+.15*m.picked),m.reset=()=>{for(let w=0;w<l.length;w++)l[w]=0;g=c=v=0,Object.assign(m,{x:u.x,z:u.z,angle:u.angle,v:0,turn:0,walked:0}),Object.assign(m,{phase:"ready",time:0,daisies:[],picked:0}),m.deck={x:m.x+i*Math.sin(m.angle),z:m.z+i*Math.cos(m.angle)},D()},m.advance=(w,M,U)=>{let F=0,T=0,H=!!U&&U.go!==void 0&&(U.go||U.turn);if(H?(w.phase==="ready"&&(w.phase="mowing"),w.turn+=Xo(U.turn*1.9-w.turn,-9*M,9*M),F=U.go<0?U.go*r*.45:U.go*r*(1-.3*Math.abs(U.turn))):U&&U.power>.05&&(w.phase==="ready"&&(w.phase="mowing"),T=$i(w.angle,Math.atan2(U.x,U.z)),F=r*U.power*Math.max(0,Math.cos(T))),w.phase==="mowing"&&(w.time+=M),!H){let R=Math.min(3.4,Math.abs(w.turn)+20*M)*M;w.turn=Xo(T*(1-Math.exp(-16*M)),-R,R)/M}w.angle+=w.turn*M,w.v+=Xo(F-w.v,-8*M,5*M);let Z=Math.sin(w.angle),X=Math.cos(w.angle),G=w.deck,j=Xo(G.x+Z*w.v*M,d-e/2,e/2-d),$=Xo(G.z+X*w.v*M,d-t/2,t/2-d);if(o){let R=Math.max(o,d),re=e/2-R,B=t/2-R,ie=Math.abs(j)-re,fe=Math.abs($)-B,ce=Math.hypot(ie,fe);ie>0&&fe>0&&ce>R-d&&(j=Math.sign(j)*(re+ie/ce*(R-d)),$=Math.sign($)*(B+fe/ce*(R-d)))}j=Xo(j,i*Z-e/2-f,i*Z+e/2+f),$=Xo($,i*X-t/2-f,i*X+t/2+f);let ae=Math.hypot(j-G.x,$-G.z);return w.walked+=ae,w.v=Math.sign(w.v)*Math.min(Math.abs(w.v),ae/M+.05),w.deck={x:j,z:$},w.x=j-i*Z,w.z=$-i*X,{from:G,x:j,z:$,sx:Z,sz:X,moved:ae}},m.step=(w,M)=>{if(m.phase==="done"||m.phase==="finishing")return 0;let{from:U,x:F,z:T,sx:H,sz:Z,moved:X}=m.advance(m,w,M),G=0;m.blade!==!1&&m.phase==="mowing"&&X>1e-6&&(G=W(U.x,U.z,F,T,m.width()/2,H,Z));for(let j of m.daisies)j.age+=w,m.blade!==!1&&!j.picked&&Math.hypot(j.x-F,j.z-T)<m.width()/2+.1&&(j.picked=!0,j.age=0,m.picked++),j.picked&&j.age<.45&&(G+=W(j.x,j.z,j.x,j.z,h*(1-(1-j.age/.45)**3),H,Z));return m.daisies.length<3&&m.progress()>=[0,.24,.5][m.daisies.length]&&D(),m.progress()>c+.01?(c=m.progress(),v=0):m.phase==="mowing"&&(v+=w),(m.progress()>=.9||m.progress()>=.84&&v>5)&&(m.phase="finishing"),G},m.sweep=(w,M)=>{m.phase="finishing";for(let U=0;U<a;U++){let F=M&&w<1?Xo(M(b(U)),0,1):w;for(let T=Math.floor(s*(1-F));T<s;T++){let H=T*a+U,Z=H*4;!k[H]||l[Z]||(l[Z]=255,g++,l[Z+2]=128,l[Z+3]=Math.floor((b(U)+e/2)/n)%2?255:0,m.onLay?.(H))}}w>=1&&(m.phase="done")},m.reset(),m}import{Quaternion as o1,Euler as n1,PerspectiveCamera as s1,Vector3 as r1,Vector4 as a1,Raycaster as i1,Vector2 as l1,Plane as c1}from"../vendor/three.module.min.js";import{Euler as ha,Quaternion as va,Vector3 as e1}from"../vendor/three.module.min.js";var as=new ha(0,0,0,"YXZ"),t1=new ha(0,0,0,"YXZ"),br=new va,ma=new va,js=new e1,It={},is=new WeakMap,Vn=e=>is.get(e);function ya(e,t,o,n){if(e.picked)return;let r=is.get(e),i=e.x-t.x,d=e.z-t.z,h=K(t.angle),f=ee(t.angle),u=i*h+d*f,x=i*f-d*h,p=u-le(u,-.099,n?.604:.987),a=Ue(x,p),s=.597-.094*S(.207,.588,u);if(a>s+.083&&!r)return;let l=r||{x:0,z:0,y:0,sink:0,weight:0,v:0},k=s-a,z=k>.069?k:pe(0,k+.069)**2/.276,g=1-S(.079,.412,a),c=g;if(l.sink>g){let y=l.v+25*(l.sink-g),W=Math.exp(-25*o);c=g+W*(l.sink-g+y*o),l.v=W*(l.v-y*25*o),c<.001&&(c=l.v=0)}else l.v=0;let v=z*(1-S(.936,1,c))/pe(.02,a),b=v*(x*f+p*h),O=v*(p*f-x*h),L=z<1e-4?Math.exp(-o*17):0;l.x=xe(b,l.x,L),l.z=xe(O,l.z,L),l.sink=c,l.weight=Ue(l.x,l.z),l.y=-.082*We(1,l.weight**2*6.79)-c*.574,l.sink>1e-4||l.weight>1e-4?is.set(e,l):r&&is.delete(e)}function ls(e,t){let o=e.clock,n=e.reduced?0:K(o*3.9),r=e.reduced?0:K(o*1.7),i=e.visit?.d===t?e.visit.bow:0,d=e.lens.camera.position;It.x=t.x+.009*r,It.z=t.z+.004*r,It.y=zn+.012*n-.013*i;let h=d?qe(d.y-It.y)/pe(.308,Ue(d.x-t.x,d.z-t.z)):0;It.rx=.742+.228*(1-S(.092,.264,h))+.067*r-.103*i,It.ry=d?ut(d.x-t.x,d.z-t.z):0;let f=rn(e);if(d&&f){let x=e.lens.camera,p=x.matrixWorld?.elements,a=p?Qe(ut(p[8],p[10])-It.ry):0,s=f*S(.856,1.47,x.aspect)*(1-S(.813,1.52,qe(a)));It.ry+=.84*a*s,It.rx+=.134*s-.066*s*S(.281,.783,qe(a))}It.rz=.084+.056*r+.069*i,It.scale=1.799*(1+n*.027);let u=is.get(t);return u&&(It.x+=u.x,It.z+=u.z,It.y+=u.y,It.scale*=1-.571*u.sink,It.rx+=u.weight*.461,It.rz+=u.x*.639),It}function xa(e,t,o){let n=ls(e,t);br.setFromEuler(as.set(n.rx,n.ry,n.rz)),js.set(-.027573,.020792,-.068372).multiplyScalar(n.scale).applyQuaternion(br),o.x=n.x+js.x,o.y=n.y+js.y,o.z=n.z+js.z,ma.setFromEuler(t1.set(-.227736,.426,-.106752)).premultiply(br),as.setFromQuaternion(ma),o.yaw=as.y,o.pitch=as.x,o.bank=as.z}function ga(e,t,o){let n=e.visit;if(!n||n.off||e.clock<n.contact-.055)return t;xa(e,n.d,o);let r=S(-.055,-.006,e.clock-n.contact);for(let i of["x","y","z"])o[i]=xe(t[i],o[i],r);for(let i of["yaw","pitch","bank"])o[i]=t[i]+r*Qe(o[i]-t[i]);return o}var un=(e,t)=>Ue(e.x-t.x,e.z-t.z);function ba(e,t,o){let n=e.s,r=new WeakSet,i=0,d={},h={},f={},u=()=>{f.x=o.x,f.y=o.y,f.z=o.z,f.yaw=o.yaw,f.pitch=o.pitch,f.bank=o.bank};function x(){r=new WeakSet,i=1.628,e.visit=null,o.fold=0}function p(s){let l=e.clock;if(!e.visit){if(e.arrival>=0){i=l+.855;return}if(l<i||t.wait<4.22||t.mode!=="hide"||e.end>=0||e.reduced)return;i=l+.331;let y;for(let W of n.daisies)if(!(W.age<.53||W.picked||r.has(W))&&!(un(t,W)<.521||un(o,W)>3.667||un(n.deck,W)<1.881||un(n,W)<1.3)){y=W;break}if(!y)return;r.add(y),e.visit={d:y,began:l,bow:0,contact:l+.901+.329*un(o,y),off:0,x:o.x,y:o.y,z:o.z},u(),i=l+7.8}let k=e.visit,z=k.d,g=l-k.contact;if(!k.off&&(z.picked||un(n.deck,z)<1.452||un(n,z)<1.19||g>1.544||t.wait<2.066||t.mode!=="hide"||e.end>=0)&&(k.off=l,k.release=o.fold,k.load=k.bow,Object.assign(h,f)),k.off){let y=l-k.off;if(k.bow=k.load*(1-S(0,.145,y)-.39*De(.067,.202,.218,.41,y)),o.fold=k.release*(1-S(0,.119,y)),y>=.494){e.visit=null;return}let W=S(0,.124,y);h.y+=s*W*1.866,h.x+=s*W*.396,h.z+=s*W*.421,h.pitch-=s*W*2.897,a(h,1-S(.085,.433,y));return}k.bow=S(-.013,.164,g)+.566*De(.035,.143,.154,.296,g)-.246*De(.184,.316,.343,.497,g),o.fold=S(-.084,.172,g),xa(e,z,d);let c=le((l-k.began)/(k.contact-k.began)),v=K(c*Ge)*(1-S(.753,1,c)),b=S(.147,.831,c),O=S(-.689,-.064,g);d.x=xe(k.x,d.x,b)+v*(.151+.078*K(g*11.71)),d.z=xe(k.z,d.z,b)+v*(.18+.052*K(g*14.067)),d.y=xe(k.y,d.y,S(0,1,c))+v*(.334+.114*ee(g*9.841))+.103*De(.438,.633,.763,1,c);let L=ut(d.x-f.x,d.z-f.z),m=f.yaw+le(Qe(L-f.yaw),-s*6.95,s*6.95);d.yaw=m+Qe(d.yaw-m)*O,d.pitch=xe(.287+.174*ee(g*10.431),d.pitch,O),d.bank=xe(.48*K(g*8.2),d.bank,O),a(d,S(0,.287,c)),u()}function a(s,l){o.x=xe(o.x,s.x,l),o.y=xe(o.y,s.y,l),o.z=xe(o.z,s.z,l),o.yaw+=Qe(s.yaw-o.yaw)*l,o.pitch=xe(o.pitch,s.pitch,l),o.bank=xe(o.bank,s.bank,l)}return{reset:x,visit:p}}function wa(e){function t(r,i){r.setFromCamera(i,e)}function o(r){return r.project(e)}function n(r,i){return i.subVectors(e.position,r).normalize()}return{project:o,aim:t,sight:n}}function qa(e,t,o,n){let{s:r}=e,i=1/30,d={phase:r.phase,time:r.time,angle:r.angle,v:r.v,turn:r.turn,walked:0,deck:r.deck},h={steady:e.steady,lens:e.lens,first:e.first,reduced:e.reduced,s:d},f=e.target&&o?.x!=null,u=[{...t,d:0}],x=t,p=0;for(let a=0;a<32&&p<.786;a++){let s=o;if(f){let z=e.target.x-d.deck.x,g=e.target.z-d.deck.z,c=Ue(z,g);s=c<.033?null:{x:z,z:g,power:le(c/.4,.1,1)}}r.advance(d,i,s);let l=n(h),k=Ue(l.x-x.x,l.z-x.z);if(k<1e-6)break;p+=k,u.push({...l,d:p}),x=l}return u}function jn(e,t){let o=e.length;if(t<=0||o<2)return e[0];if(t>=e[o-1].d)return e[o-1];let n=1;for(;e[n].d<t;)n++;let r=e[n-1],i=e[n],d=(t-r.d)/(i.d-r.d);return{x:xe(r.x,i.x,d),z:xe(r.z,i.z,d),angle:xe(r.angle,i.angle,d),d:t}}var fn=.375;function Ko(e){let{s:t,first:o}=e,n=o||e.reduced?0:e.enteringFirst?1-S(5.237,6.649,e.arrival):1-S(.02,.862,t.time),r=e.enteringFirst?an(e.lens.camera.aspect):n?S(1.156,1.696,e.lens?.camera?.aspect??1.778):0,i=t.angle-(e.enteringFirst?.207+.122*r:e.steady?.171+.098*r:.242+.26*r)*n,d=t.deck.x-K(i),h=t.deck.z-ee(i);return{x:d,z:h,angle:i,welcome:n,turn:r}}var Cs=(e,t,o)=>{let n=K(o),r=ee(o),i=qe(e+.048*n)+.072*qe(r)+.091*qe(n)-3.4,d=qe(t+.048*r)+.072*qe(n)+.091*qe(r)-3.55;return .002+.044*S(-.025,.063,pe(i,d))},Ms=(e,t,o)=>({x:e,z:t,a:o,h:Cs(e,t,o)}),Os=(e,t,o=e.angle,n=0,r=.121)=>Ms(e.x+K(o)*n+t*r*ee(o),e.z+ee(o)*n-t*r*K(o),o),wr=(e,t,o)=>Ms(xe(e.x,t.x,o),xe(e.z,t.z,o),e.a+Qe(t.a-e.a)*o),cs=(e,t)=>{e.anchor=t,e.world=t,e.swing=0,e.t=0,e.ground=!0,e.lift=0,e.offset=0};function za(){let e=[-1,1].map(R=>({s:R})),t=new Lt,o=new Lt,n=new Lt,r=new Lt,i,d=null,h=null,f=0,u=1,x=0,p=0,a=fn,s=0,l=0,k=0,z=0,g=0,c=0,v=0,b=0,O=0,L=0,m=-25,y=0;function W(R){t.reset(0),o.reset(0),n.reset(0),r.reset(0);let re=R.turn||0,B=R.angle+(.015+.142*re)*R.welcome;for(let ie of e)cs(ie,Os(R,ie.s,B,(ie.s<0?.086+.005*re:-.079-.059*re)*R.welcome));d=h=null,i=R,p=s=l=b=0,a=fn,f=0,u=1,k=z=0,g=R.angle,c=O=L=y=0,v=(e[0].anchor.h+e[1].anchor.h)*.5,m=-25}function D(R,re=fn){d=R,p=0,a=re,R.start=R.world,R.aim=null,R.offset=R.ground?0:R.t,R.ground=!1,R.swing=1,R.t=R.offset,h=null}function w(R,re,B){let ie=Ms(re.x,re.z,re.a);cs(R,ie),R.landed=B,y=B,s++,l+=a}function M(R,re,B,ie,fe=!1){let ce=K(R.angle),Q=ee(R.angle),E=Qe(B.a-R.angle),J=(B.x-R.x)*Q-(B.z-R.z)*ce,ne=(B.x-R.x)*ce+(B.z-R.z)*Q,_=re*.108*ee(ie),te=-re*.108*K(ie),me=Ue(J-_,ne-te),ze=We(1,(fe?.243:.26)/pe(.001,me)),ge=(fe?.389:.399)-(.21*ee(E)+.105*qe(K(E))),Ce=fe?.264:.284;return J=le(_+(J-_)*ze,-Ce,Ce),ne=le(te+(ne-te)*ze,-.232,We(.267,ge)),B.x=R.x+Q*J+ce*ne,B.z=R.z+Q*ne-ce*J,B}function U(R,re,B){let ie=e[re.s===1?0:1].world,fe=Qe(B.a-R.angle),ce=Qe(ie.a-R.angle),Q=R.angle+.5*(fe+ce),E=ee(Q)*re.s,J=-K(Q)*re.s,ne=(B.x-ie.x)*E+(B.z-ie.z)*J,_=(B.z-ie.z)*E-(B.x-ie.x)*J,te=(fe-ce)*.5,me=ee(te),ze=K(te),ge=.024*me+.096*ze*re.s,Ce=.265+.068*qe(ze)+.036*pe(0,-ze*re.s),Oe=.003*S(.078,.268,-ze*re.s),be=V=>pe(.24,Ce-ge)+Oe-.111*S(.157,.387,qe(V))+.008*S(.104,.238,qe(V))*S(.407,.329,qe(V))+.006*S(.189,.261,-V*re.s)*S(.396,.334,-V*re.s),C=-.5*(fe+ce)*re.s,P=S(.511,.958,C)*S(.437,.229,_*re.s)*S(.123,.269,_*re.s),q=be(_)+.03*P,N=le(ne,pe(.098,q),.32)-ne;B.x+=E*N,B.z+=J*N,M(R,re.s,B,t.x*.932);for(let V=0;V<2;V++){let I=(B.z-ie.z)*E-(B.x-ie.x)*J,se=be(I)-((B.x-ie.x)*E+(B.z-ie.z)*J);if(se<=.003)break;let A=ee(R.angle),oe=K(R.angle),ve=A*E-oe*J,ye=oe*E+A*J,de=(B.x-R.x)*oe+(B.z-R.z)*A,ke=ye>0?de>.399-(.21*ee(fe)+.105*qe(K(fe)))-.005:de<-.227,Se=le(se/(ke?ve*ve+.057:ye*ye+.057),0,.144),Ze=ke?ve*Se:0,Le=ke?0:ye*Se;B.x+=A*Ze+oe*Le,B.z+=A*Le-oe*Ze,M(R,re.s,B,t.x*.932)}let he=()=>be((B.z-ie.z)*E-(B.x-ie.x)*J)-((B.x-ie.x)*E+(B.z-ie.z)*J),ue=he();if(ue>.004){let V=R.angle+t.x*.932,I=R.x+.108*re.s*ee(V),se=R.z-.108*re.s*K(V),A=(ie.x-I)*E+(ie.z-se)*J,oe=B.x,ve=B.z,ye=(B.z-se)*E-(B.x-I)*J,de=le(A+be((B.z-ie.z)*E-(B.x-ie.x)*J),-.25,.259),ke=Math.sqrt(.26*.26-de*de),Se=le(ye,-ke,ke);B.x=I+E*de-J*Se,B.z=se+J*de+E*Se,M(R,re.s,B,t.x*.932),he()>ue&&(B.x=oe,B.z=ve)}return B.h=Cs(B.x,B.z,B.a),B}function F(R,re){let{world:B,s:ie}=re,fe=B.x-R.x,ce=B.z-R.z,Q=K(R.angle),E=ee(R.angle),J=fe*E-ce*Q,ne=fe*Q+ce*E,_=B.a-R.angle,te=.206*ee(_)+.105*qe(K(_)),me=t.x*.932,ze=ie*(J*ee(me)-ne*K(me)),ge=J-ie*.108*ee(me),Ce=ne+ie*.108*K(me);return ze>.001&&ze<.247&&qe(J)<.284&&ne>-.25&&ne<.289&&ne+te<.411&&Ue(ge,Ce)<.273}function T(R,re,B,ie,fe){let{world:ce,s:Q}=re,E=ce.x-R.x,J=ce.z-R.z,ne=R.angle+t.x*.932,_=Q*(E*ee(ne)-J*K(ne)),te=qe(Qe(ce.a-R.angle)-t.x*.932),me=Q*(E*ee(ce.a)-J*K(ce.a)),ze=a-p;return(p>.621*a||ze<.071*ie)&&_<.037+.064*S(.581,1.283,te)||p>.36*a&&me<-.015&&te>.735||p>.226*a&&me<-.006&&te>.304&&_<.058?!0:!F(R,re)||!F(jn(fe,We(ze,B*1.04)),re)}function H(R,re,B){let ie=jn(R,B),fe=jn(R,B+.179),ce=jn(R,B+fn),Q=ce.x-ie.x,E=ce.z-ie.z,J=Ue(Q,E),ne=Qe(ut(Q,E)-fe.angle);Z(ne)&&(ne=Qe(ne+Ge));let _=le(le(ne,-1.513,1.513),t.x-.551,t.x+.551),te=xe(t.x*.8,_,S(.012,.172,J)),me=ie.angle+le(Qe(fe.angle+te-ie.angle),-1.52,1.52),ze=Os(fe,re,me,0,.119);for(let ge of[ce,fe,ie]){let Ce=le(Qe(me-ge.angle),-1.34,1.34);M(ge,re,ze,Ce,!0)}return ze}function Z(R){return qe(R)>Ge*.5+.15*t.x*(R<0?-1:1)}function X(R,re,B,ie,fe){let ce=!d;if(ce){let be=ee(R.angle)*k-K(R.angle)*z,C=e[0].world,P=e[1].world,q=(C.x-P.x)*K(R.angle)+(C.z-P.z)*ee(R.angle),N=R.welcome>.95&&qe(be)<.67?-1:qe(be)>.27?be>0?1:-1:q*u>.015?1:-1,he=e.find(ue=>ue.s===N);if(h)for(let ue of e)cs(ue,ue.world);D(he,.21-.006*R.welcome)}p+=re,b+=re;let Q=d,E=e[Q.s===1?0:1];E.ground&&p<a&&!ce&&T(R,E,re,B,fe)&&(E.ground=!1,E.lift=p-re*.5,E.time=ie);let J=be=>{let C=H(fe,Q.s,be);if(Q.aim){let P=S(.769,.988,Q.t),q=xe(15.371,1.083,P),N=Ue(C.x-Q.aim.x,C.z-Q.aim.z),he=We(1,x*q/pe(.001,N));C.x=xe(Q.aim.x,C.x,he),C.z=xe(Q.aim.z,C.z,he);let ue=Qe(C.a-R.angle)-Qe(Q.aim.a-R.angle),V=xe(31,3.186,P)*x;C.a=Q.aim.a+le(ue,-V,V)}return Q.aim=Ms(C.x,C.z,C.a),C},ne=be=>{let C=e[Q.s===1?0:1].world,P=Qe(C.a-R.angle),q=.879+.422*S(.25,.972,Q.t),N=(Qe(be.a-R.angle)-P)*Q.s;be.a=R.angle+P+Q.s*le(N,-.293,q),be.a=Q.world.a+le(Qe(be.a-R.angle)-Qe(Q.world.a-R.angle),-16*x,16*x),U(R,Q,be);let he=be.x-Q.world.x,ue=be.z-Q.world.z,V=Ue(he,ue),I=We(11.12,3.17+3.06*B);if(V>x*I){let A=x*I/V;be.x=Q.world.x+he*A,be.z=Q.world.z+ue*A}U(R,Q,be);let se=Ue(be.x-Q.world.x,be.z-Q.world.z);if(se>x*11.52){let A=x*11.52/se;be.x=xe(Q.world.x,be.x,A),be.z=xe(Q.world.z,be.z,A),M(R,Q.s,be,t.x*.932),be.h=Cs(be.x,be.z,be.a)}return be};E.ground||(a=We(a,p+pe(0,.065-(ie-E.time))*B));let _=E.ground||p<a;if(!E.ground){let be=p-E.lift,C=be/(be+fn);E.swing=.293,E.t=C;let P=E.anchor,q=H(fe,E.s,a-p+fn),N=wr(P,q,S(0,.976,C)),he=R.angle+xe(Qe(P.a-R.angle),Qe(q.a-R.angle),C),ue=Qe(E.world.a-R.angle);N.a=R.angle+ue+le(Qe(he-R.angle)-ue,-15*x,15*x);let V=t.x*.932,I=R.angle+V,se=(N.x-R.x)*ee(I)-(N.z-R.z)*K(I),A=le(se*E.s,.093,.192)*E.s-se;N.x+=A*ee(I),N.z-=A*K(I),M(R,E.s,N,V,!0);let oe=Ue(N.x-E.world.x,N.z-E.world.z),ve=We(1,pe(.001,x*(4.23+1.72*B))/pe(oe,.001));N.x=xe(E.world.x,N.x,ve),N.z=xe(E.world.z,N.z,ve),M(R,E.s,N,V),N.h=Cs(N.x,N.z,N.a),E.world=N}if(p>=a&&!ce){let be=p-a,C=ne(J(-be));w(Q,C,ie),Q=e[Q.s===1?0:1],D(Q),p=be}let te=le(p/a);Q.t=xe(Q.offset,1,te),Q.swing=Q.offset>0?xe(.293,1,S(0,.291,te)):1;let me=J(pe(0,a-p)),ze=S(0,.977,te),ge=wr(Q.start,me,ze);ge.a=R.angle+xe(Qe(Q.start.a-R.angle),Qe(me.a-R.angle),ze),_&&(Q.world=ne(ge));let Ce=e[Q.s===1?0:1];Ce.ground&&(Ce.t=te,Ce.swing=0);let Oe=a/fn;c=te,O=xe(.748,1,Oe)}function G(R,re){if(d){let me=e[d.s===1?0:1];me.ground||cs(me,me.world);let ze=Os(R,d.s,R.angle+t.x*.55,u*.067),ge=d.t;ge>.818&&(ze.x=xe(ze.x,d.world.x,.85),ze.z=xe(ze.z,d.world.z,.85)),h={l:d,from:d.world,to:ze,t:ge,span:.11+.147*(1-ge),start:re,tidy:!1},d=null,m=re}if(!h)return;let{l:B,from:ie,to:fe,t:ce,span:Q,start:E,tidy:J}=h,ne=le((re-E)/Q),_=S(0,1,ne);B.world=U(R,B,wr(ie,fe,_)),B.t=xe(ce,1,ne),B.swing=J?.368:.83,c=B.t;let te=e[B.s===1?0:1];if(te.t=xe(te.t,.19,_),ne>=1&&(cs(B,B.world),B.landed=re,h=null,!J)){let me=Os(R,te.s,R.angle,-u*.064),ze=te.world;(Ue(ze.x-me.x,ze.z-me.z)>.103||qe(Qe(ze.a-R.angle))>.443)&&(te.ground=!1,h={l:te,from:ze,to:me,t:0,span:.226,start:re,tidy:!0})}}function j(R,re,B,ie){x=re;let fe=R.x-i.x,ce=R.z-i.z,Q=Ue(fe,ce);if(Q>.213||qe(Qe(R.angle-i.angle))>.49){W(R);return}if(re<=0)return;let E=Q/re,J=Qe(R.angle-i.angle)/re,ne=(fe*K(R.angle)+ce*ee(R.angle))/re,_=E>.012;if(f=_?0:f+re,_){k=fe/Q,z=ce/Q,g=ut(k,z);let me=ie&&jn(ie,.142),ze=Qe(g-R.angle),ge=ze;if(me&&me.d>.011){let N=ut(me.x-R.x,me.z-R.z),he=Qe(N-(me.angle+R.angle)*.5);ge+=Qe(he-ze)*.71}ge=Qe(ge),u=Z(ge)?-1:1;let Ce=Qe(ge+(u<0?Ge:0)),Oe=e[d?.s===1?0:1].world,be=Qe(Oe.a-R.angle),C=le(Ce,-1.399,1.399),P=xe(.445,1.712,S(.117,.818,E)),q=le(C,be-P,be+P);t.to(q,26,re)}else t.to(0,13,re);L=wo(L,J,26,re),r.to(le(J/2.13,-1,1),11,re),o.to(We(E,2.7),19,re),n.to(ne,17,re),_?X(R,Q,E,B,ie||[{...R,d:0}]):f>.008&&(G(R,B),O=wo(O,0,9,re));let te=(e[0].world.h+e[1].world.h)*.5;v=wo(v,te,27,re),i=R}function $(R,re){let{x:B,z:ie,a:fe,h:ce}=R.world,Q=B-re.x,E=ie-re.z,J=K(re.angle),ne=ee(re.angle);return{x:ne*Q-J*E,z:J*Q+ne*E,y:ce-v,yaw:Qe(fe-re.angle)}}function ae(R,re,B){let ie=e[0].world,fe=e[1].world,ce=.5*(Qe(ie.a-R.angle)+Qe(fe.a-R.angle)),Q=xe(t.x*.932,ce,.27)+re,E=Q+R.angle,J=fe.x-ie.x,ne=fe.z-ie.z,_=J*ee(E)-ne*K(E),te=J*K(E)+ne*ee(E),me=_-le(_,.143,.288);return Q+=le(me*te/(te*te+.011),-.277,.277),Q=le(Q,-1.422,1.422),B==null?Q:le(Q,B-.529,B+.529)}return{reset:W,update:j,legs:e,foot:$,angle:t,velocity:o,forward:n,lean:r,pelvis:ae,get ground(){return v},get travel(){return b},get stride(){return l+p},get moving(){return!!d},get steps(){return s},get height(){return O},get swing(){return d?.s||h?.l.s||0},get turn(){return L},get direction(){return u},get phase(){return c},get still(){return f},get lastStop(){return m},get beat(){return y}}}var pn=(...e)=>new r1(...e);function Gs(e,t,o){let n=t-e;return n>=o?e:n<=-o?t:e-.25*(o-n)**2/o}var u1=(e,t,o,n)=>n===0?le(e,t,o):-Gs(-Gs(e,o,n),-t,n);function Ns(e,t,o){let n=e*Math.sqrt(.5+Math.sqrt(.25+(o/e)**2));return t*n>=e?e/t:n+o*(Math.acos(le(t,-1,1))-Math.acos(e/n))}var f1=new c1(pn(0,1,0),0),ka={dx:1.32,dz:4.73,height:2.02,slant:.254,tilt:.144};function p1(e,t,o){let{dx:n,dz:r,height:i,slant:d,tilt:h}=ka,f=K(d),u=ee(d),x=t*ee(h)/i,p=t*K(h);return{x:e*u+p*f+x*n,z:-e*f+p*u+x*r,power:o}}var On=new i1,Ps=new l1,_t=pn();function Sa(){let e=new s1(40,1,.025,85),t=wa(e),o=pn(),n=new n1,r=new o1,i=0,d=0,h=0,f=0,u=0,x=0,p=!1,a,s=new Lt,l=new Lt,k=new Lt,z=new Lt,g=new Lt,c=new Lt,v=new Lt,b=new Lt,O=new Lt,L=new Lt,m=pn(),y=pn(),W=pn(),D=pn(),w=new Lt,M=new Lt,U=0,F=0,T=0,H=0,Z=!1,X=!1,G=40,j=null,$=0,ae=null;function R(E){s.reset(E.x),l.reset(E.z),k.reset(E.angle),O.reset(E.deck.x),L.reset(E.deck.z),w.reset(0),M.reset(0),j=ae=null,$=0}let re=new a1,B={height:1.2,fov:74,dip:1,shift:0,focus:1.08,scale:1};function ie(E,J,ne=0){let _=e.aspect,te=e.aspect=E/J,ze=S(.859,1.243,te)*pe(0,1.77778-te)/(te+.135),ge=S(713,424,J)*S(1.02,1.722,te);U=pe(ze,.176*ge);let Ce=E<=650&&J>=E,Oe=Ce?169:J<=465?73:89,be=Ce?.26-.119*S(.432,.937,te):xe(.224,J<=465?.088:.069,S(1.117,1.778,te)),C=Ce?1:S(1526,1251,E);F=J>1?le(((Oe+ne)/J-be)*C,0,.295):0,X=X||Math.abs(_-te)>.383,e.updateProjectionMatrix();let P=le((te-.75)*2),q=(ke,Se)=>xe(ke,Se,P),N=q(Math.atan2(1,3.4),.218),he=B.height=1.2;B.dip=3.4*Math.tan(N),B.fov=q(74,72);let ue=S(701,391,J)*S(1.13,1.735,te),V=S(.874,.56,te),I=q(.5,.19+.5*Math.tan(N)/Math.tan(.5*B.fov*eo))-.054*ue-.053*V;B.shift=2*I-1,B.scale=q(1,1.063);let se=q(.935,1.296);B.focus=q(1.321,1.078);let A=.5/Math.tan(.5*B.fov*eo),oe=q(.814,.885)-.106*ue-I,ve=(oe*ee(N)+A*K(N))/se,ye=(A*ee(N)-oe*K(N))/se,de=xe(.649,.477,S(.434,1.54,te))/B.scale;re.set(le(te*de/(.316*se),.816,2.18)-1,he-.7-ve,ye-.58,q(5.82,2.326)*eo)}function fe(E,J,ne){if(Ps.set(E/innerWidth*2-1,1-J/innerHeight*2),t.aim(On,Ps),ne){let _=1/0,te;for(let me of ne.daisies){if(me.picked)continue;let ze=Vn(me);if(_t.set(me.x,zn,me.z),ze&&_t.add(ze),_t.y<.069)continue;let ge=_t.distanceTo(e.position),Ce=le(ge*Math.tan(e.fov*eo*.5)*.079,.212,.311);if(ge>=_)continue;let Oe=On.ray.distanceSqToPoint(_t)<Ce*Ce;if(!Oe&&a?.s===ne&&a.lens){let be=ls(a,me);r.setFromEuler(n.set(be.rx,be.ry,be.rz,"YXZ"));let C=pe(13/innerHeight,.099*e.projectionMatrix.elements[5]/pe(.58,ge));for(let P=0;P<8;P++){let q=(P+.46)*Ge/4;if(o.set(.086*K(q),.004,.086*ee(q)).multiplyScalar(be.scale).applyQuaternion(r).add(be),t.project(o),qe(o.z)<1&&Ue((o.x-Ps.x)*e.aspect,o.y-Ps.y)<C){Oe=!0;break}}}Oe&&(te=me,_=ge)}if(te)return{x:te.x,z:te.z}}return ne&&On.ray.direction.y<-.001&&(On.ray.at((.321-e.position.y)/On.ray.direction.y,_t),qe(_t.x)<=3.412&&qe(_t.z)<=3.566&&!ne.isCut(_t.x,_t.z))?{x:$n(_t.x),z:es(_t.z)}:!On.ray.intersectPlane(f1,_t)||Math.abs(_t.x)>3.88||Math.abs(_t.z)>4.04?null:{x:$n(_t.x),z:es(_t.z)}}function ce(){W.copy(m),D.copy(y),G=e.fov,T=e.projectionMatrix.elements[9],H=e.projectionMatrix.elements[8]}function Q(E,J,ne=!1){a=E;let{s:_,look:te,end:me,reduced:ze}=E,ge=E.first||E.enteringFirst,Ce=le((e.aspect-.75)*2),Oe=(ye,de)=>xe(ye,de,Ce);ne=ne||me<0&&(Z!==ge||X||p!==!!E.steady),Z=ge,X=!1,p=!!E.steady,ne&&R(_);let be=E.steady&&!ge&&me<0,C=w.x;be&&!te.active&&(w.v=le(w.v,We(0,-10*C),pe(0,-10*C)),M.v=le(M.v,We(0,-10*M.x),pe(0,-10*M.x)));let P=w.to(te.x,te.active?ge?24:13:ge?11:10.56,J);if(be&&!ne&&J>0){let ye=te.active?We(1.75,2.3*e.aspect):le(1.54*e.aspect,.72,1.24);P=w.x=le(P,C-J*ye,C+J*ye),w.v=le(w.v,-ye,ye)}let q=M.x,N=M.to(te.y,te.active?ge?24:19:ge?11:10.56,J);if(!ge&&J>0&&!ne){let ye=be?te.active?1.22:.86:1.596;N=M.x=le(N,q-ye*J,q+ye*J),be&&(M.v=le(M.v,-ye,ye))}let he=k.to(k.x+Qe(_.angle-k.x),ge?37:ze?11:5,J),ue,V=0,I=0,se=1-.129*S(.82,1.64,e.aspect);if(e.near=.025,me>=0)[ue,V,I=0]=da(e,E,m,y,W,D,G,T,F),me<2&&(I=H*(1-(ze||E.skip?0:S(1.2,2.34,me))));else if(ge){V=B.shift;let ye=.243;m.set(_.x+ye*K(_.angle)-(.3+ye)*K(he),B.height,_.z+ye*ee(_.angle)-(.3+ye)*ee(he)),y.set(m.x+3.4*K(he+P),m.y-B.dip+N*2,m.z+3.4*ee(he+P)),ue=B.fov}else if(E.steady){let ye=_.deck,de=le(ye.x,-2.55,2.55),ke=le(ye.z,-2.7,2.7);ne&&(O.reset(de),L.reset(ke),h=de,f=ke,u=x=d=0,i=_.angle);let Se=de-h,Ze=ke-f;if(h=de,f=ke,Ue(Se,Ze)<1e-8)i=_.angle,d=0;else{let tt=qe(Qe(_.angle-i)),it=S(.093,.175,tt),lt=ee(i),pt=-K(i),ct=qe(de)>=2.55||qe(ke)>=2.7?0:(Se*lt+Ze*pt)*(1-it)*(1-S(.17,.37,d));u+=lt*ct,x+=pt*ct;let vt=Ue(u,x);vt>.143&&(u*=.143/vt,x*=.143/vt),u=le(u,de-2.55,de+2.55),x=le(x,ke-2.7,ke+2.7),d=qe(_.turn)<1e-4?d+J:0,d>.37&&(i=_.angle)}let Te=13.6,Y=O.to(de-u,Te,J),Ve=L.to(ke-x,Te,J),Me=S(.684,1.36,e.aspect),{dx:Ne,dz:Fe,height:Be,slant:Ie,tilt:Je}=ka,_e=Ie+P,rt=Je-.84*N;m.set(Y+Ne,Be,Ve+Fe),y.set(m.x-4*K(_e),m.y-4*Math.tan(rt),m.z-4*ee(_e));let je=51.6+3.36*S(.744,.446,e.aspect)-Me*9.8,we=2*Math.atan(.356/e.aspect)/eo;ue=pe(je,we);let He=Fe*ee(Ie)+Ne*K(Ie),Ke=Be-.229,Xe=He*ee(Je)+Ke*K(Je),Re=1/Math.tan(.5*ue*eo);I=Re/e.aspect*(Fe*K(Ie)-Ne*ee(Ie))/Xe-.12,V=Re*(He*K(Je)-Ke*ee(Je))/Xe+.11}else{let nn=function(mo,vo,Eo,$t){mo-=m.x,vo-=m.z;let An=ao*mo+fo*vo,En=ao*vo-fo*mo,Qn=Eo-m.y,_n=pe(.43,An*Bt-Qn*To),sr=pe(.01,_n*_n-Bt*Bt*$t*$t),Ir=En*_n/sr,Ar=$t*Math.sqrt(sr+En*En*Bt*Bt)/sr;bo=We(bo,Ir-Ar),Bo=pe(Bo,Ir+Ar);let Er=((An-$t)*To+Qn*Bt)/pe(.12,_n-$t*Bt),Qr=((An+$t)*To+Qn*Bt)/(_n+$t*Bt);on=pe(on,Er,Qr),Io=We(Io,Er,Qr)},ye=s.to(_.x,25.2,J),de=l.to(_.z,25.2,J),ke=Oe(.53,.523),Se=Oe(1.312,1.555),Ze=Oe(4.21,2.821)-ke,Le=Ue(Se,Ze),Te=ut(Se,Ze),Y=1-ke,Ve=ye*ke+O.to(_.deck.x,18,J)*Y,Me=de*ke+L.to(_.deck.z,18,J)*Y,Ne=1-S(.57,1.13,e.aspect),Fe=Qe(_.angle-he),Be=le(Fe,0,.95),Ie=he+Te+P+.927*Be-.583*le(-Fe,0,.94);(ne||j===null)&&(j=Ie,$=0);let Je=Qe(Ie-j),_e=1.954,rt=1-S(.18,2.1,-_.turn*$),je=le(9.85*Je,-_e,_e),we=rt*je;$+=le((we-$)*(1-Math.exp(-20.6*J)),-23.41*J,23.41*J),j+=$*J;let He=-K(j),Ke=-ee(j),Xe=(mo,vo,Eo,$t)=>{let An=We(Ns(4.5-mo,Eo,1.67),Ns(4.5+mo,-Eo,1.67)),En=We(Ns(9-vo,$t,1.67),Ns(5+vo,-$t,1.67)),Qn=We(An,En);return Gs(Le,Qn,.421)},Re=Xe(Ve,Me,He,Ke),$e=g;ne&&$e.reset(Re+.221);let tt=Gs($e.to(Re+.221,13,J),Re,.219),it=mo=>{let vo=j+$*mo,Eo=le(Ve+mo*(ke*s.v+Y*O.v),-3.41,3.41),$t=le(Me+mo*(ke*l.v+Y*L.v),-3.54,3.54);return Xe(Eo,$t,-K(vo),-ee(vo))+.724*mo},lt=We(tt,it(.16),it(.336),it(.52)),pt=S(Le+.003,1.227,lt);ne&&z.reset(pt);let ht=z.to(pt,13.44,J),ct=Oe(1.862,1.143),vt=xe(ct,1.618,ht);m.set(Ve+He*tt,vt,Me+Ke*tt);let zt=Te-Oe(.261,.151);(ne||ae===null)&&(ae=ht*zt*.341),ae+=le((ht*zt*.341-ae)*J*10,-.132*J,.132*J);let yt=j-zt+ae,ro=xe(Oe(.187,.095),.482,ht)-.49*N;y.set(m.x+4*K(yt),m.y-4*Math.tan(ro),m.z+4*ee(yt));let To=K(ro),Bt=ee(ro),ao=K(yt),fo=ee(yt),ho=e.aspect/se,bo=9,Bo=-9,Io=9,on=-9,po=Ko(E),or=K(po.angle),nr=ee(po.angle);nn(po.x+.056*or,po.z+.056*nr,1.226,.357),nn(po.x,po.z,1.551,.158),nn(po.x,po.z,.036,.156),nn(_.deck.x,_.deck.z,.084,.437),nn(_.deck.x,_.deck.z,.356,.354);let Hn=.951,Un=.939,No=(Bo+bo)*.5,gs=(on+Io)*.5,Yn=.5*(Bo-bo)/Hn/ho,bn=.5*(on-Io)/Un,Bn=pe(Yn,bn),bs=pe(Oe(56,56.4),2*ut(.359,e.aspect)/eo)+U*26,Ur=xe(bs,82+Ne*25,ht),In=pe(Ur,2*ut(Bn*1.061,1)/eo);ne&&c.reset(In);let ws=c.x,Zt=c.to(In,11.3,J);c.x=le(Zt,ws-26*J,ws+35*J);let Ft=pe(Bn,Math.tan(.5*c.x*eo));ue=2*ut(Ft,1)/eo;let Ao=Ft*ho,Po=(mo,vo,Eo)=>{let $t=pe(0,Eo);return u1(mo,vo-$t,vo+$t,We(.031,$t))},wn=Math.tan(bs*eo*.5)*ee(Oe(.187,.095))*ho,qn=Math.tan(Math.atan(Oe(-.046,-.251)*wn)+ae)/(Ao*Bt),Ii=xe(Oe(-.073,-.052),-.097,ht),Yr=Po(qn,No/Ao,Hn-Yn/Ft-.027),Br=Po(Ii,gs/Ft,Un-bn/Ft-.015);ne&&(b.reset(Yr),v.reset(Br)),I=Po(b.to(Yr,16,J),No/Ao,Hn-Yn/Ft),V=Po(v.to(Br,15,J),gs/Ft,Un-bn/Ft)}let A=E.arrival>=0,oe=A?$r(E.arrival,E.enteringFirst):1;A&&(ue=ea(E,m,y,ue,oe),I*=oe,V*=oe),e.position.copy(m),e.fov=ue,e.lookAt(y),e.updateProjectionMatrix();let ve=ge||E.steady?1:xe(se,1,me>=0?S(1.24,1.96,me):1-oe);(I||V||ve!==1)&&(e.projectionMatrix.elements[0]*=ve,e.projectionMatrix.elements[8]=I,e.projectionMatrix.elements[9]=V,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()),e.updateMatrixWorld()}return{camera:e,eye:m,at:y,size:ie,pick:fe,onScreen:p1,finish:ce,update:Q,reset:R,finder:re,chest:B,optics:t,project:t.project}}var qr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Ka(e,t){let o=Ye("garden"),n=Ye("map"),r=Ye("stick"),i=r.querySelector("i"),d=new Set,h=e.look,f=null,u=null,x=46,p=0,a=()=>e.stopped||document.querySelector("dialog[open]")||document.body.classList.contains("portfolio-open"),s=()=>{let y=(W,D)=>Number(d.has(W)||d.has(D));return{go:y("ArrowUp","KeyW")-y("ArrowDown","KeyS"),turn:y("ArrowLeft","KeyA")-y("ArrowRight","KeyD")}};function l(y,W){let D=.59*x/pe(1,Ue(y,W));r.classList.toggle("held",!!(y||W)),i.style.transform=y||W?"translate("+y*D+"px,"+W*D+"px)":""}function k(){f=null,u=null,Object.assign(h,{active:!1,x:0,y:0}),r.style.transform="",r.classList.remove("roving"),l(0,0)}function z(){d.clear(),e.target=null,k()}function g(y){!y||e.end>=0||(z(),e.target={...y,born:e.clock},p=0,o.focus({preventScroll:!0}))}function c(y){if(d.size)return s();if(u)return e.steady&&!e.first?u.screen:u.follow;if(!e.target)return null;let{x:W,z:D}=e.s.deck,w=e.target.x-W,M=e.target.z-D,U=Ue(w,M);return p=U>(e.target.dist??1e6)-5e-5?p+y:0,e.target.dist=U,U<.034||p>1.8?(e.target=null,null):{x:w,z:M,power:le(U/.4,.1,1)}}function v(y){if(y.defaultPrevented||y.metaKey||y.ctrlKey||y.altKey||y.target.closest?.("#editions"))return;if(Ye("settings").open){y.code==="Space"&&!y.target.closest("input,button,select")&&(y.preventDefault(),Ye("settings").close());return}if(a())return;let W=y.target.closest?.("a,button,input,select,#map");if(e.arrival>=0){if(W&&(y.code==="Enter"||y.code==="Space")||y.repeat||y.isComposing||/^(Tab|Shift|Alt|AltGraph|Meta|Control|CapsLock|NumLock|ScrollLock|Fn|FnLock)$/.test(y.key))return;if(t.take(),!qr.has(y.code)){y.preventDefault();return}}if(e.end>=0){!W&&(qr.has(y.code)||y.code==="Space")&&y.preventDefault();return}if(!(W&&["Space","Enter"].includes(y.code))&&!y.target.matches("select,input"))if(qr.has(y.code)){if(y.preventDefault(),y.repeat||d.has(y.code))return;t.wake(),o.focus({preventScroll:!0}),f&&k(),d.add(y.code),e.target=null;let D=s();x=r.offsetWidth*.5,l(-D.turn,-D.go)}else y.repeat||((y.code==="Escape"||y.code==="Space")&&(y.preventDefault(),t.pause()),(y.code==="KeyV"||y.code==="KeyC")&&t.camera(),y.code==="KeyM"&&t.sound())}window.addEventListener("keydown",v),window.addEventListener("keyup",y=>{if(!d.delete(y.code))return;let W=s();l(-W.turn,-W.go)}),window.addEventListener("blur",z),window.addEventListener("pagehide",z),o.addEventListener("contextmenu",y=>y.preventDefault());function b(y){if(y.button!==0||a()||f)return;if(e.arrival>=0){y.preventDefault(),t.take();return}if(e.end>=0){y.preventDefault();return}y.preventDefault(),t.wake(),o.focus({preventScroll:!0});let W=r.getBoundingClientRect(),D=x=W.width/2,w=W.left+D,M=W.top+D,U=Ue(y.clientX-w,y.clientY-M),F=U<D+3,T=y.pointerType!=="mouse"&&y.clientY>innerHeight*.5,H=F&&U>.36*D;f={id:y.pointerId,x:H?w:y.clientX,y:H?M:y.clientY,mode:F?"stick":T?"walk":"look",drag:F,cx:w,cy:M,rad:D},o.setPointerCapture(y.pointerId),F&&(e.target=null,d.clear(),O(y))}function O(y){if(y.pointerId!==f?.id||a())return;let W=f,D=y.clientX-W.x,w=y.clientY-W.y,M=Ue(D,w);if(!W.drag&&M<7)return;if(W.drag||(W.drag=!0,W.mode==="walk"&&(d.clear(),e.target=null,r.classList.add("roving"),r.style.transform="translate("+(W.x-W.cx)+"px,"+(W.y-W.cy)+"px)")),W.mode==="look"){h.active=!0,h.x=le(D*2.4/innerWidth,-Ge/4,Ge/4),h.y=le(w*1.3/innerHeight,-.38,.38);return}let U=pe(M,W.mode==="stick"?W.rad*.8:58),F=D/U,T=w/U,H=M/U,Z=le((H-.14)*1.25/.86),X=ae=>ae*S(.14,.32,qe(ae)/H),G=Z>0?e.lens.onScreen(X(F),X(T),Z):null,j=ae=>Math.sign(ae)*pe(0,qe(ae)-.14)/.86,$=-j(F)*(.45+.55*qe(F))*(1.15/1.9);u={screen:G,follow:{go:le(-j(T)*1.25,-1,1),turn:$}},l(F,T)}function L(y){if(y.pointerId!==f?.id)return;let W=!f.drag&&y.type==="pointerup"&&!a();k(),W&&g(e.lens.pick(y.clientX,y.clientY,e.s))}for(let y of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(y,L);o.addEventListener("pointerdown",b),o.addEventListener("pointermove",O);function m(y){if(a()||e.end>=0||y.button>0)return;t.wake();let W=n.getBoundingClientRect();g({x:$n(((y.clientX-W.left)/W.width-.5)*to),z:es(((y.clientY-W.top)/W.height-.5)*Ut)})}return n.addEventListener("pointerdown",y=>{y.isPrimary&&(y.preventDefault(),n.setPointerCapture(y.pointerId),m(y))}),n.addEventListener("pointermove",y=>{n.hasPointerCapture(y.pointerId)&&m(y)}),n.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),y.stopPropagation(),t.wake(),g({x:0,z:0}))}),{clear:z,input:c,target:g}}function Wa(e){let{s:t}=e,o=Ye("map"),n=o.getContext("2d"),r=o.width,i=o.height,d=n.createImageData(r,i),h=new Uint32Array(d.data.buffer),f=Uint32Array.from(h,(L,m)=>4*(Math.floor(Math.floor(m/r)*t.rows/i)*t.cols+Math.floor(m%r*t.cols/r))),u=matchMedia("(pointer:coarse)"),x=matchMedia("(hover:none)"),p=Ye("hint"),a=Ye("map-note"),s=Ye("meter"),l=Ye("percent");function k(){let L=e.curtain?"Finishing…":t.blade===!1?"Cut grass is off":"Finish at 90%";a.textContent!==L&&(a.textContent=L)}function z(){let L=u.matches||navigator.maxTouchPoints>0&&x.matches;p.textContent=L?"Drag to steer or tap the grass":"Click the grass or use the arrow keys"}z(),u.addEventListener("change",z),x.addEventListener("change",z);let g=-1,c=0,v=0,b=0;function O(L=!1){let m=t.phase==="ready";if(s.hidden!==m&&(Ye("welcome").hidden=!m,s.hidden=m,L=!0),m){g=-1,c=v=b=0,l.textContent!=="0%"&&(l.textContent="0%");return}if(e.clock-g<.08&&!L||e.end>=0&&!e.skip&&!e.curtain)return;g=e.clock,k();let y=Math.floor(t.progress()*100+1e-5);(c!==y||L)&&(l.textContent=y+"%",c=y);let W="";Math.floor(y/25)>v&&(v=Math.floor(y/25),W=v*25+"% mown. "),t.picked>b&&(b=t.picked,W+="Daisy "+b+" of 3. The mower now cuts a wider stripe."),W&&!e.curtain&&(Ye("announce").textContent=W);for(let M=0;M<h.length;M++)h[M]=t.mask[f[M]]?4203666118:3693888551;n.putImageData(d,0,0);let D=.5+t.deck.x/to,w=.5+t.deck.z/Ut;n.save(),n.translate(r*D,i*w),n.rotate(Ge-t.angle),n.beginPath(),n.moveTo(0,-10),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.fillStyle="white",n.strokeStyle="#193623",n.lineWidth=2,n.fill(),n.stroke(),n.restore()}return{update:O}}import*as St from"../vendor/three.module.min.js";var d1=[[0,2.6],[0,2.14],[0,1.84],[0,1.62],[1,1.5],[2,1.5],[3,1.5],[4,1.5],[5,1.5]],zr=[[0,4915200],[0,36e5],[0,29e5],[0,2384e3],[0,19e5],[0,16e5],[1,16e5],[2,16e5],[3,16e5],[4,128e4],[5,818e3]],m1=42,h1=32,v1=56;function La(e,t,o,n,r){let i=e.phone?d1:zr,d=e.phone?1:0,h=i.findIndex(Z=>Z[0]===4),f=i.findIndex(Z=>Z[0]===1),u=1,x=1,p=-1,a=d,s=0,l=0,k=0,z=0,g=0,c=0,v=null,b=0,O=!1,L=i.map(()=>0),m=[];function y(){let Z=i[a][1],X=e.phone?p>=5?362e3:p>=4?534e3:a?141e4:185e4:e.quality==="high"?4915200:Z,G=We(e.phone?Z:2,devicePixelRatio,Math.sqrt(X/(u*x))),j=p===0&&e.quality==="auto"&&D(),$=j?We(2,devicePixelRatio,Math.sqrt(zr[0][1]/(u*x))):G,ae=t.domElement;if((!j||t.getPixelRatio()!==$||ae.width!==Math.floor(u*$)||ae.height!==Math.floor(x*$))&&t.setDrawingBufferSize(u,x,$),j&&G<$){let R=Math.floor(u*G),re=Math.floor(x*G);r.renderSize={width:R,height:re},t.setViewport(0,0,(R+.125)/$,(re+.125)/$),ae.style.transform="scale("+ae.width/(R-.5)+","+ae.height/(re-.5)+")"}else r.renderSize&&(r.renderSize=null,t.setViewport(0,0,u,x),ae.style.transform="")}function W(Z){let X=u*x,G=i[Z][1],j=We(e.phone?G:2,devicePixelRatio)**2*X;return We(j,e.phone?Z?141e4:185e4:G)}function D(){return!e.phone&&devicePixelRatio>1&&W(0)>zr[3][1]}function w(Z){let X=a+Z;for(;i[X+Z]&&i[X][0]===p&&p===0&&Math.abs(W(X)-W(a))<1;)X+=Z;return X}function M(Z,X){u=Z,x=X,y(),U()}function U(){l=k=c=s=0}function F(Z){U(),z=g=0,O=!1,a=Z;let X=i[Z][0];if(X!==p){p=X,e.detail=p,p>0&&r.halation.setSize(4,4),o.uniforms.uFleece.value=p<2?e.phone?5:9:p<5?e.phone?2:3:1;let G=p<3?e.phone?1536:2048:p>=5?768:1024;o.shadow.setSize(G,G),n.amount(p<4?1:p===4?.794:.628)}u>1&&y()}function T(){m.length=0,L.fill(0),v=null,b=0,r.samples(e.quality),F(e.quality==="low"?h:d)}function H(Z){if(e.quality!=="auto"||e.photo||e.end>=0||e.stopped)return;let X=!m.length&&a===0&&D();if(e.enteringFirst&&!X)return;if(s+=We(.106,Z),l++,Z>.0246&&k++,Z>.04&&c++,X&&k>=8&&c>=2&&k>=.6*l&&l<s*34){let j=W(0)*l/s/50,$=1;for(;$<3&&W($)>j;)$++;m.push({level:p,rung:a,fps:l/s,missed:k/l}),F($);return}if(e.enteringFirst||s<(m.length?2:1))return;let G=l/s;if(m.length===12&&m.shift(),m.push({level:p,rung:a,fps:G,missed:k/l}),U(),v){let{from:j,before:$,deep:ae}=v;if(v=null,G<$*1.12&&$>=24){ae?(b=$,F(j)):(v={from:j,before:$,deep:!0},F(h));return}L[j]++}if(G>=(b?b*.85:p>=3?h1:m1)){z=0,g=G>=v1?g+1:0;let j=w(-1);g>=(p>1?1:2)&&j>=0&&L[j]<2&&(i[j][0]!==p||W(j)!==W(a))&&(F(j),O=!0);return}if(g=0,!(++z<2&&G>=(e.phone?20:30))&&a!==i.length-1){if(G<34&&a<f&&!b&&!O){let j=W(a)*G/50,$=a+1;for(;$<f&&W($)>j;)$++;v={from:a,before:G},F($);return}L[a]+=O?2:1,b=0,F(w(1))}}return T(),{resize:M,reset:T,sample:H,history:m,get level(){return p},get rung(){return a}}}var Cn=1.69,y1=[[500,500,488,463,451,423,382,177,0,0,0,0,0,0,0,0,0],[500,500,489,465,447,434,385,342,175,0,0,0,0,0,0,0,0],[500,500,492,467,448,430,402,335,283,162,0,0,0,0,0,0,0],[500,500,495,471,446,430,401,370,303,246,159,0,0,0,0,0,0],[500,500,497,478,448,421,403,365,328,259,193,113,0,0,0,0,0],[500,500,496,480,458,425,387,362,323,286,220,149,47,0,0,0,0],[500,500,496,480,460,436,403,356,312,262,211,154,75,0,0,0,0],[500,500,493,476,458,432,403,371,326,275,206,138,40,0,0,0,0],[500,497,491,473,455,431,402,365,326,281,228,166,85,0,0,0,0],[500,495,483,461,441,413,382,347,301,251,184,120,19,0,0,0,0]];function Za(e,t,o,n,r){return(e+4*t+o+r*(3*(o-e)+r*(3*(e-2*t+o)+r*(n-e+3*(t-o)))))/6}function Xs(e,t,o){let n=y1[e>9?18-e:qe(e)];return Za(n[qe(t-1)],n[t],n[t+1],n[t+2],o)}function Ta(e,t,o){if(e<=-.105)return 0;let n=pe(0,-e/.0075),r=Ae(n),i=n-r,d=ut(o,t)*5.7295779513,h=Ae(d);return 1e-4*Za(Xs(h-1,r,i),Xs(h,r,i),Xs(h+1,r,i),Xs(h+2,r,i),d-h)}function Fs([e,t,o,n]){let r=.20525*(e+t+o+n),i=.12374947/Wt.radius*(e+o-t-n),d=.43728*(o+n-e-t);return{heave:r,rake:i,bank:d}}function Rs(e,t,o,n,r){if(r.fill(0),qe(e)<2.824&&qe(t)<2.974)return!1;for(let i=0;i<4;i++){let d=i<2?-.283:.283,h=i%2?Wt.front:-Wt.back,f=qe(e+d*n+h*o)-3.4,u=qe(t-d*o+h*n)-3.55;r[i]=pe(Ta(f,qe(n),qe(o)),Ta(u,qe(o),qe(n)))}return!!(r[0]+r[1]+r[2]+r[3])}var Ca=[-1,1],Kr=Pe(0,.491,0),kr=(e,t)=>Jt(-e*t),Va=Pe(0,1.235,0),ja=(e,t)=>Pe(.13*e,.001,t),Oa=e=>e<0?-1:1;function Ma(e,t,{blink:o=!1,grin:n=0,lift:r=0,query:i=0,trail:d=0,wipe:h=0,swipe:f=0,spring:u=0,fluff:x=0,follow:p=null,laugh:a=0}={}){let s=e.bones;for(let l=st.head;l<=st.crown;l++)s[l].copy(t);if(s[o?st.bead:st.lid].copy(Nt),a>.075){let l=1-.397*We(1.2,a),k=mt(Pe(0,1.014,0),Pe(0,1.014,.00227*a),et(),Pe(1,l,1));s[st.lip].copy(t).multiply(k),s[st.lipMid].copy(s[st.lip]),s[st.grin].copy(s[st.lip]),s[st.jaw].copy(s[st.lip]).multiply(Zo().makeTranslation(0,.0045-.0288*a/l,-.0021*a))}else s[st.lip].copy(Nt),s[st.jaw].copy(Nt);s[st.grin].multiply(Dt(Pe(0,1.081,0),et(-n*.052))),s[st.lipMid].multiply(Dt(Pe(0,1.081,0),et(n*.012)));for(let l of Ca){let k=s[l<0?st.browL:st.browR];if(k.multiply(Dt(Pe(0,1.108,0),et(-r*.067-i*l*.041))),k.multiply(Dt(Pe(.115*l,1.209,.208),et(0,0,-.073*l*n-.116*i))),h>.86){let z=S(.916,1,h)*(l<0?S(.374,.748,f):.5*S(.213,0,f));k.multiply(Zo().makeTranslation(-.003*z,.002*z,-3e-4*z))}for(let z=0;z<3;z++){let g=p?.[z],c=g?g[0]:d*(z===2?1.24:z===1?.847:1),v=g?g[1]:u*(z===2?1.17:z===1?.81:1),b=g?g[2]:x,O=s[st.waves[z][l<0?0:1]],L=c*(.959+.041*l),m=v*l*.2528+c*.434,y=g?.[3]||0,W=y*(z===0?.032:z===1?.014:.076),D=l>0&&z===2,w=Pe((l*.022-.013)*y*.064,Va.y+W*(D?.383:.693),-W*(D?.367:.779));O.copy(t).multiply(mt(Va,w,et(v*.46444+c*l*.176,L,m),Pe(1+.24*b,1+b,1+.31*b)))}}}function Na(e,t,o,n,r,i,d=.074,h=.011){let f=e.bones,u=qo(t),x=xt(Qo,t),p=xt(ss,t),a=xt(cn,t),s=n.clone().sub(o),l=s.length();s.normalize();let k=i.clone().addScaledVector(s,-i.dot(s)).normalize(),z=o.clone().lerp(n,le(.5+.0042/(l*l),.5,.604));z.addScaledVector(k,le(Math.sqrt(pe(1e-4,.16*.16-z.distanceToSquared(o))),h,d)),f[u.arm].copy(Vo(x,p,o,z)),ur(f,t,o,z,n,r),f[u.hand].copy(Nt),t<0&&f[st.mug].copy(Nt),f[u.relaxed].copy(mt(a,n,r)),f[u.cuffPin].copy(f[u.relaxed])}function x1(e,t,o,n,r){let{s:i,t:d,swing:h}=t,f=e.foot(t,o),{x:u,y:x,z:p,yaw:a}=f,s=K(d*Ge),l=K(a)*u+ee(a)*p,k=n.move,z=n.dir,g=e.legs[i<0?1:0].world,c=qe(Qe(g.a-t.world.a)),v=S(.632,.164,c)*S(1.032,.142,qe(a))*(1-.821*S(.163,.774,qe(n.turn)))*S(-.41,.47,n.speed+.147*n.hello),b=xe(.371,.581,v),O=l<0?b*S(-.069,-.196,l):-.236*S(.061,.172,l),L=z<0?1-d:d,m=(E,J,ne)=>{let te=.241*(S(0,.12,E)*(1-S(.26,.557,E)))*v*S(.412,.08,c)*S(.042,-.057,J),me=b+xe(.106,.147,v)*K(Ge*le(E/.489))-S(.152,.826,E)*(b+.247)+te,ze=h*(.033+.013*k-.029*v*S(.143,.598,me))*ne,ge=xe(me,O,S(.039,.166,J)*S(-.18,.23,me-O));return{pitch:xe(O,ge,le(h*ne*2.85))*k,y:ze}},y=m(L,l,s);if(t.exposure!==n){let E=pe(0,.135-n.delay*3.733333333333333)*v*le(n.speed),J=We(1,L+E),ne=l-.375*E,_=ne+.75*h*(S(0,.977,J)-S(0,.977,L));t.held=t.ground?{pitch:k*(ne<0?b*S(-.069,-.196,ne):-.236*S(.061,.172,ne)),y:0}:m(J,_,K(Ge*J)),t.exposure=n}let W=S(.559,.112,pe(c,qe(a)))*S(.591,.141,qe(e.turn))*S(.132,-.012,l)*S(-.23,.822,n.speed),D=h*S(.02,.191,L)*(1-S(.666,.969,L)),w=W*xe(.391,.491,D),M=y.pitch+le(t.held.pitch-y.pitch,-w,w),U=W*h*(.017+.021*D),F=y.y+le(t.held.y-y.y,-We(U,.72*y.y),U),T=M>0?.193:-.097,H=K(t.world.a),Z=ee(t.world.a),X=K(M),G=ee(M),j=M*(.007512-26e-6*i-.011946*qe(M)+M*(-.00256-375e-6*i+(.015557+172e-6*i)*qe(M)+M*(.011377+M*(-.027689+.010985*M)))),$=T+.067*X+(.046-T)*G+j,ae=t.world.x+$*H+i*.011*Z,R=t.world.z+$*Z-i*.011*H,re=t.world.h+.001+F+.067*G-(.046-T)*X,B=t.shoe,ie=B&&r>0?1/r:0,fe=ie?le((ae-B.left)*ie,-3.5,3.5):0,ce=ie?le((re-B.up)*ie,-1.3,1.3):0,Q=ie?le((R-B.front)*ie,-3.5,3.5):0;t.shoe={x:u+K(a)*j,y:x,z:p+ee(a)*j,yaw:a,along:l,weight:k,lift:s,swingHeight:F,pitch:M,toe:T,a:H,b:Z,u:X,v:G,left:ae,front:R,up:re,vx:fe,vy:ce,vz:Q}}function g1(e,t,o){let{s:n,swing:r}=t,i=e.bones,d=qo(n),{x:h,y:f,z:u,yaw:x,along:p,weight:a,lift:s,swingHeight:l,pitch:k,toe:z}=t.shoe,g=i[d.shoe];g.copy(mt(ja(n,0),Pe(h,f+.001+l,u),et(0,x))),g.multiply(Dt(ja(n,z),et(k)));let c=xt(kn,n),v=xt(ns,n),b=xt(ln,n),O=c.clone().applyMatrix4(i[st.hips]),L=b.clone().applyMatrix4(g),m=xe(o.hips,x,.472),y=L.clone().sub(O),W=y.length();y.normalize();let D=Pe(K(m),0,ee(m));D.addScaledVector(y,-D.dot(y)).normalize();let w=le(Math.sqrt(pe(0,.204*.204-.25*W*W)),.009,.106);sa(i,n,O,L,y,D,xe(.01,w,pe(a,o.dip)),o.hips,x);let M=xe(x,m,.15),U=(o.hem[n<0?0:1]-p)*.069,F=L.clone().add(Pe(K(M)*U,.002*s,ee(M)*U)),T=Pe(0,1,0).transformDirection(i[d.shin]),H=ut(T.x*K(M)+T.z*ee(M),T.y),Z=.925*k+.167*s*r,X=H+le(Z-H,-.231,.216),G=T.z*K(M)-T.x*ee(M),j=le(G-le(G,-.19,.19),-.24,.24);i[d.hem].copy(mt(b,F,et(X,M,j)))}var Pa=[1,16,17,18,19,23,24,25,26,34,35,36,37,38,39];function Ga(e,t,o,n,r,i){let d=e.bones,{move:h,bob:f,hips:u,hello:x}=n,p=r?0:n.wipe,a=1-.72*p,s=r?0:n.effort*(n.openingBrace??1),l=s*(1-x),k=n.stride,z=(.045+.006*h)*a+.008*s+(.057*k-.016)*l,g=Pe(.021*x,Kr.y+f+z,-.032*a+.009*x+.006*h-.018*p+(.008-.022*k)*l);d[st.hips].copy(mt(Kr,g,et(.034*h,u+.056*x*s,-.015*x+.023*l),Pe(1+.045*a+.069*s+.066*l,1,1+.092*a+.111*s)));let c=K(t.angle),v=ee(t.angle);for(let b of o.legs){let m=function(y,W,D,w,M){let U=d[W].elements,F=L[y],T=U[0]*D*b.s+U[4]*w+U[12],H=U[2]*D*b.s+U[6]*w+U[14],Z=t.x+v*T+c*H,X=t.z-c*T+v*H,G=o.ground+U[1]*D*b.s+U[5]*w+U[13],j=i>0&&F.r?1/i:0;F.vx=j?le((Z-F.x)*j,-3.5,3.5):0,F.vy=j?le((G-F.y)*j,-1.3,1.3):0,F.vz=j?le((X-F.z)*j,-3.5,3.5):0,F.x=Z,F.z=X,F.y=G,F.r=M};g1(e,b,n);let O=qo(b.s),L=b.pins||=Array.from({length:5},()=>({}));m(0,O.hem,.13,.16,.165),m(1,O.shin,.126,.224,.145),m(2,b.s<0?35:38,.113,.295,.127),m(3,O.thigh,.107,.38,.126),m(4,st.hips,.106,.475,.126)}Object.assign(e,{base:g,rise:z,hold:a,brace:s,reachUp:l,stride:k,first:r})}function b1(e,t,o,n,r,i,d=!1,h=16/9){let f=e.bones,u=n.rig;d!==u.first&&Ga(u,o,n,r,d,0);for(let j of Pa)f[j].copy(u.bones[j]);let{move:x,turn:p,twist:a,bend:s,tip:l,nod:k,look:z,hello:g,wipe:c,swipe:v}=r,{base:b,rise:O,hold:L,brace:m,reachUp:y,stride:W}=u,D=et(s+m*(.017+.077*g),a*(1-.401*(1-W)*y)-(.019+.132*W)*y,-p*.121-.024*g+m*(.053*g-.024));f[st.body].copy(mt(Kr,b,D,Pe(1+.005*g+.081*L+.07*m+.046*y,1-O/.394,1+.153*L+.091*m+.082*g)));let w=xt(ks),M=w.clone().applyMatrix4(f[st.body]);M.y-=.021*g+.002*y;let U=r.attention,F=et(k+m*(.06*g-.065)-.151*U,z+.052*U,l-m*(.037+.016*g)-.139*U);M.z-=.004*g;let T=K(Ge*c);M.x+=.054*c+.041*T,M.y+=.042*c+.022*T+.011*S(0,.08,c)*(1-c),M.z+=.064*c,M.y+=.021*U;let H=1+.022*m*g-.012*m-.023*y,Z=Pe(H,1-m*(.061-.034*g)-.019*U,H);Ma(e,mt(w,M,F,Z),r);let X=Pe(0,.793,0),G=Pe(0,.985,0);f[st.neck].copy(Vo(X,G,Pe(0,.804,0).applyMatrix4(f[st.body]),Pe(0,.976,.007).applyMatrix4(f[st.head]))).scale(Pe(.982,1,.982));for(let j of n.legs){let{s:$}=j,ae=xt(Qo,$).applyMatrix4(f[st.body]),R=r.board??(d?1:0),re=xt(zs,$).lerp(xt(oa,$),R).applyMatrix4(t.bones[st.handle]);re.y-=n.ground,ae.y+=.007*m,ae.z-=.009*y;let B=le(ae.z,-.051,.019),ie=ae.z-B;if(ae.z=B+ie/(1+qe(ie)*13.6),$>0||c<=0){let ne=xe(.323+.037*g-.098*x+.039*$*p-m*(.164-.117*g),.027-.201*S(.685,1.62,h)-.026*x+$*(.017*p-.197)*S(.56,1.35,h),R),_=et(-Ge/2-ne).premultiply(i),te=.029+.016*p*$+m*(.032-.007*g);fr(e,$,ae,re,_,te,.076-.007*x-.012*m-.014*y,m,g);continue}ae.x-=.053*c,ae.y-=.01*c,ae.z-=.044*c;let fe=re.add(Pe(0,.016,-.071)),ce=et(-Ge/2-.622*(1-c)-1.753*c,z*c,.604*c),Q=Pe(.006,-.053,.005).applyQuaternion(ce),E=Pe(.031-.174*v,1.211+.015*K(Ge*v),.2999-.004*v+.008*S(.23,.71,v)+.001*K(Ge*v)-.007*S(.762,1,v)).applyMatrix4(f[st.head]).sub(Q);fe.lerp(E,c).add(Pe(-.194,.019,.01).multiplyScalar(K(c*Ge)));let J=fe.clone().sub(ae);J.length()>.353&&fe.copy(ae).add(J.setLength(.353)),Na(e,$,ae,fe,ce,Pe(-1,.012,.245),.14,.011+.066*S(.13,.768,c))}}var Sr=Pe(0,.269,.758);function Xa(e,t,o,n,r,i,d,h=0,f=null,u=0,x=null){let p=e.bones,a=.004*d,s=n*Ee;p[st.deck].makeTranslation(0,a*.46*K(s*16.23)+h,0),p[st.motor].makeTranslation(a*.47*K(s*12.23),a*K(s*16.23)+h,a*.33*ee(s*18.3));let l,k=0,z=0;if(x){let m=Fs(x),{heave:y}=m;k=m.rake,z=m.bank,l=mt(Pe(0,.163,1),Pe(0,.163+y,1),et(k,0,z));for(let W of[st.deck,st.motor])p[W].premultiply(l)}let g=f?le(.189*f.bob+.00284*f.speed,-.009,.005):0,c=f?le(f.turn,-1,1):0,v=Sr.clone();l&&v.applyMatrix4(l);let b=et(g+(f?.braced||0)-.868*h-.692*(v.y-Sr.y),.0056*c,-.011*c+.312*z);v.y+=h,p[st.handle].copy(mt(Sr,v,b)),p[st.cable].copy(p[st.handle]);let O=p[st.cable].elements;O[12]+=u,O[13]+=.186*u+a*.42*K(s*9.051),O[14]-=.302*u;let L=Pe(0,.207,.543);p[st.box].copy(mt(L,Pe(0,.207-.009*o+h,.543),et(),Pe(1+.137*o,1+.034*o,1+.0103*o))),l&&p[st.box].premultiply(l);for(let m=0;m<4;m++){let y=p[st.feet[m]];if(y.copy(Dt(xt(lr[m]),et(t[m]))),x?.[m]){let W=x[m],D=y.elements,w=1-Cn*W;D[1]*=w,D[5]*=w,D[9]*=w,D[13]=D[13]*w+W}}for(let m=0;m<3;m++){if(m>=r){p[st.stars[m]].copy(Nt);continue}let y=m===r-1?S(.474,.724,i):1,W=xt(rs(m)),D=K(Ge*y),w=y+.471*D;p[st.stars[m]].copy(mt(W,W.clone().add(Pe(0,.011*D+h+a*.46*K(s*16.23),0)),et(0,-.14*D),Pe(w,w,w))),l&&p[st.stars[m]].premultiply(l)}return b}function Fa(e,t,o){let n=za();n.rig={bones:[]};for(let Z of Pa)n.rig.bones[Z]=Zo();let r=[0,0,0,0],i=new Float64Array(4),d=Array.from({length:4},()=>Pe()),h=new Lt,f=new Lt,u=new Lt,x=new Lt,p=0,a=0,s=0,l=null,k=-10,z=-10,g=-1,c,v,b,O,L,m=-10,y=0,W=0,D=0,w=0;function M(){c=Ko(e),n.reset(c),p=a=s=0,l=null,k=-10,z=-10,r.fill(0),g=-1,b={...e.s.deck,a:c.angle},O=0,L=[0,0],m=-10,y=0,W=D=w=0,h.reset(0),f.reset(0),u.reset(0),x.reset(0),v=null}function U(Z,X){let G=Ko(e),{clock:j,s:$}=e,ae=Qe(G.angle-b.a),R=$.deck.x-b.x,re=$.deck.z-b.z,B=R*K(G.angle-ae*.5)+re*ee(G.angle-ae*.5),ie=Ue(R,re)>.245||qe(ae)>.5;if(ie)g=-1;else for(let Zt=0;Zt<4;Zt++)r[Zt]+=(B-ae*lr[Zt][0])/.12;if(Z>0&&!e.reduced){let Zt=le($.turn-s,-Z*15.8,Z*15.8);s=$.turn,a=(a+.277*Zt-386*p*Z)*kr(Z,10.51),p=le(p+a*Z,-.023,.021)}else e.reduced&&(a=p=0);b={...$.deck,a:G.angle};let fe=Z>0&&qe(ae)+Ue(G.x-c.x,G.z-c.z)>1e-4?qa(e,G,X,Ko):null;if(n.update(G,Z,j,fe),Z>0&&!ie&&$.phase==="mowing"&&e.end<0&&j>.092){for(let Zt of n.legs)if(Zt.landed===j){let{x:Ft,z:Ao,h:Po}=Zt.anchor,wn=.486+.514*S(.06,1.362,n.velocity.x),qn=.926+.048*Zt.s+.061*K(j*11.061);e.note?.(Po>.022?"brick":"felt",Ft,Ao,wn*(e.first?.636:1),qn)}}c=G;let ce=$.phase==="mowing",Q=n.velocity.x;ce&&Q>.081?(D||(W=j),D=1):Q<.03&&(D=0),ce||(y=j),w=xe(w,ce?1:0,1-kr(Z,12));let E=-.082+.092*K(j*1.21)+n.turn*.419,J=0,ne=3.664,_=0,te;for(let Zt of $.daisies){if(Zt.picked)continue;let Ft=Vn(Zt);if(Ft?.sink>.4)continue;let Ao=Zt.x+(Ft?.x||0)-c.x,Po=Zt.z+(Ft?.z||0)-c.z,wn=Qe(ut(Ao,Po)-c.angle),qn=Ue(Ao,Po);qe(wn)>2.202||qn>ne||(ne=qn,te=Zt,_=wn)}if(z=pe(z,j+.581*S(.296,.726,qe($.turn))),te&&ce){j>=z&&ne<2.902&&qe(_)<1.823&&$.time>.474&&(te!==l||j-k>4.213&&D)&&(l=te,k=j);let Zt=te===l?De(.011,.174,.49,1.021,j-k):0;J=S(3.842,2.323,ne)*S(2.202,1.423,qe(_))*(.089+.911*Zt),E=xe(E,le(_,-1.261,1.261),J*.865)}let me=te===l?De(0,.136,.275,.597,j-k):0,ze=te===l?De(.163,.433,.675,1.176,j-k):0;h.to(le(E,-1.325,1.245),13,Z);let Ce=(ce?We(j-e.lastMove,n.still):0)%14.67,Oe=ce&&!e.first&&!e.reduced&&e.end<0?De(7.52,8.073,8.79,9.35,Ce):0;f.to(Oe,Oe?26:28,Z),u.to(!e.first&&!e.reduced?De(7.22,7.704,9.26,9.881,Ce):0,Ce?24:20,Z),x.to(e.first?0:De(3.93,4.48,5.626,6.268,Ce),Ce?23:16,Z);let be=Ae(j*12+1e-6),C=be/12,P=n.phase,q=e.reduced?.45:1,N=c.welcome,he=$.time,ue=j-e.lastPick;((e.enteringFirst?j>3.604&&j<3.697||j>4.89&&j<4.98:e.arrival>=0?j>1.899&&j<2.004:j%5.917>3.19&&j%5.917<3.31)||j%8.82>6.813&&j%8.82<6.923||he>.114&&he<.234||ue>.117&&ue<.237||Ce>4.24&&Ce<4.36)&&j-m>.69&&(m=j-.5*Z);let I=j-m<.12||f.x>.573;if(be===g){v.blink=I||v.wipe>.641,F(Z);return}let se=le(pe(n.height,Q*.543)),A=j-W,oe=De(-.044,.098,.174,.493,A)*D,ve=j-n.lastStop,ye=ve<.62?K(14.36*ve)*kr(ve,5.41):0,de=n.swing*ee(Ge*P)*se*n.direction,ke=le(n.forward.x/1.4,-.68,1.26),Se=n.lean.x,Ze=K(C*2.437+.225)+.3*K(C*4.95),Te=(.038*(.5-.5*ee(Ee*(P-.103)))-.036)*se+.00448*Ze-.023*oe-.021*ye,Y=De(.024,.516,1.021,1.608,ue),Ve=x.x,Me=pe(Y,Ve),Ne=e.enteringFirst?S(3.408,4.348,C):e.arrival>=0?S(1.794,2.93,e.arrival):1,Fe=e.enteringFirst?De(1.72,2.384,3.628,4.104,C):e.arrival>=0?De(.296,.947,1.738,2.281,C):0,Be=e.enteringFirst?De(3.617,4.208,4.904,5.521,C):Ne*(1-S(.043,.663,he)),Ie=e.enteringFirst?an(e.lens.camera.aspect):S(1.156,1.696,e.lens?.camera?.aspect??1.778),Je=pe(Be,Me),_e=u.x*De(8.852,9.24,9.48,9.836,Ce),rt=e.curtain,je=rt&&!e.first?C-rt.start:-1,we=e.skip?De(.097,.48,.661,1.088,je):0,He=rt?De(.045,.298,.571,.871,je-rt.drop):0,Ke=rt?De(-.156,.139,.757,1.069,je-rt.drop):0,Xe=e.enteringFirst?.253*N+.727*De(3.957,4.37,5.054,5.745,C):pe(.388*_e,(.443-.011*Ie)*N,Me,ze*.524,.792*Fe,Ke*.92),Re=Ce>7.41&&Ce<10?S(8.161,8.756,Ce):f.x>.027&&v?.swipe||0,$e=le(f.x),tt=$e<.047||e.first?0:$e,it=n.pelvis(c,.083*de+.157*N-.178*Me-.186*u.x,v?.hips),lt=.042*de+.071*Se+n.angle.x*.161,pt=le(lt*(1-.56*Me)-(.422-.348*Ie)*N*(.629+.371*Ne)-.612*Me-.614*u.x,-.698,.401);pt=le(pt,it-.844,it+.819),g>=0&&(pt=le(pt,v.twist-.223,v.twist+.231));let ht=xe(.042+.103*ke+.057*oe+.096*ye+.022*se*K(Ee*P)-.018*tt,.038+.062*Fe,N),ct=q*((.104+.064*Ie)*N-.123*Se+.021*Ze+.121*Me+.188*tt+.093*Fe+.067*ze*Oa(_)),vt=q*(.068+(.144-.134*Ie)*J+.031*Ze-.03*Ie*se+.024*se*ee(Ee*P)+.042*oe-.022*Se);vt=xe(vt,-.024-(.048-.023*Ie)*N+.026*K(C*1.81)+.1*De(.326,.451,.57,.801,ue),Je)+.426*tt+.332*Fe,e.enteringFirst&&(vt+=.064*Be+.183*De(4.333,4.581,4.596,4.804,C)-.035*De(4.626,4.887,4.914,5.086,C)),vt+=.115*we-.176*He;let zt=e.enteringFirst?-1.127+.141*Ie:-1.855+.4357*S(.69,1.567,e.lens?.camera?.aspect??1.778)-.019*Ie,yt=xe(Ne<1?-.217+.14*Fe:h.x*(1-.253*Ie),zt+.037*K(C*2.68),Be);if(yt=xe(yt,-2.035-.052*K(C*4.28),Me),yt=xe(yt,-1.76+.176*Re,u.x),yt=xe(yt,-.273,.607*we),yt+=.113*He,g>=0){yt=le(yt,v.look-.414,v.look+.407);let Zt=Qe(c.angle+yt-O);yt+=le(Zt,-.528,.528)-Zt}yt=le(yt,pt-1.459,pt+1.439);let ro=c.angle+yt,To=g<0?0:Qe(O-ro),Bt=[q*le(To,-.653,.653),...v?.lag??[0,0,0,0,0]].slice(0,6),ao=q*le(.338*(ke-(v?.speed??ke))-.031*se*K(Ee*(P-.22))-.086*ye,-.175,.164);O=ro;let fo=q*(-.031*se*K(Ee*(P-.24))+.036*oe+.01*Ze),[ho,bo,Bo,Io,on,nn]=Bt,po=.346*ho+.314*bo+.026*Bo-.118*Io-.044*on,or=.45*ho+.105*bo-.068*Bo-.027*Io,nr=.22*ho+.382*bo+.184*Bo-.056*Io-.106*on-.059*nn,Hn=v?.spring??ao,Un=v?.fluff??fo,No=q*ke*(1-.77*Me)*.956,gs=[[le(po,-.417,.417),ao+.118184*No,fo,No],[le(or,-.327,.327),.844*ao+.051271*No,.77*fo,No],[le(nr,po-.139,po+.139),.787*ao+.619*Hn+.157289*No,fo+.73*Un,No]],Yn=L;L=n.legs.map(Zt=>{let Ft=n.foot(Zt,c);return Ft.x*K(Ft.yaw)+Ft.z*ee(Ft.yaw)});let bn=Ie*(1-pe(Me,u.x,tt)),Bn=S(.285,.837,ke)*(1-.832*S(.169,.919,qe(Se)))*(1-.73*S(.26,.996,qe(it))),bs=g<0?Bn:le(Bn,v.stride-.467,v.stride+.316),In=q*(Ie+(1-Ie)*.466)*(1-pe(Me,u.x,tt))*se*(1-N)*(.513+.487*S(.078,.53,-yt)),ws=v?xe(In,v.attention,.19):In;v={k:be,openingBrace:e.enteringFirst?1-S(5.86,6.576,C):1,delay:pe(0,j-C),effort:bn,stride:bs,attention:ws,braced:e.first?0:.027*N*bn,move:se,bob:Te,turn:Se,twist:pt,hips:it,bend:ht,tip:ct,nod:vt,look:yt,hello:N,speed:ke,dir:n.direction,blink:I,grin:Xe,lift:Me+.537*me-.47*oe+.161*N-.49*tt+.121*_e+.55*Fe+.58*He,query:Ve+.364*we+.317*me*Oa(_)+.081*N+.524*Y-.59*tt-.324*Fe,trail:po,spring:ao,fluff:fo,lag:Bt,follow:gs,wipe:tt,swipe:Re,dip:le(-Te/.051),hem:Yn},g=be,F(Z)}function F(Z){for(let X of n.legs)x1(n,X,c,v,Z);Ga(n.rig,c,n,v,!!e.first,Z),e.trainers=e.end<0?n.legs:null,e.end<0&&(e.stance=c)}function T(){let{s:Z,first:X,clock:G}=e;c||M(),g<0&&U(0,null),cr(t,o,"drive");let j=Rs(Z.deck.x,Z.deck.z,K(c.angle),ee(c.angle),i);e.axles=j?i:null;let $=e.enteringFirst?Math.floor(e.arrival*12+1e-5)/12:-1,ae=$<0?0:-.005*De(.373,.523,.607,.721,$)+.0137*De(.582,.745,.756,.914,$)+.0083*De(.893,.999,1.008,1.249,$)+.0036*De(1.203,1.325,1.341,1.54,$),R=Xa(o,r,Z.progress(),G,Z.picked,G-e.lastPick,w,(e.bump||0)+ae,e.reduced?null:v,p,j?i:null);v.board=e.enteringFirst?S(5.769,6.692,e.arrival):null,b1(t,o,c,n,X&&v.wipe?{...v,wipe:0}:v,R,X,e.lens?.camera?.aspect),t.uniforms.uOnlyArms.value=X?1:0,t.root.position.set(c.x,n.ground,c.z),o.root.position.set(c.x,0,c.z);for(let re of[t,o])re.root.rotation.y=c.angle,re.sync();H(),e.stance=c}function H(){let Z=0;for(let X of Ca){let G=t.bones[qo(X).shoe];for(let j of[-.045,.138])d[Z++].set(X*.141,.001,j).applyMatrix4(G).applyMatrix4(t.root.matrixWorld)}e.soles=d}return M(),{step:U,show:T,reset:M,feet:n,spin:r,travel:i,contacts:H,get p(){return c},get pose(){return v},get driving(){return w}}}import*as Ds from"../vendor/three.module.min.js";import*as Ot from"../vendor/three.module.min.js";var us=()=>new Ot.Vector3,Ra=`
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
`,w1=`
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
`;function q1(e,t,o,n){let r=new Ot.BufferGeometry;for(let s of["position","normal","tangentU","roll"])r.setAttribute(s,e.getAttribute(s));let i=new Ot.BufferAttribute(new Float32Array((o+1)*t*4),4),d=ft(57389),h=[],f=5,u=Math.floor(t/f),x=[];for(let s=0;s<=o;s++)for(let l=0;l<f;l++)for(let k=0;k<u;k++){let z=l*u+k,g=s*t+z,c=(s+f-l)%f;(!s||c===0)&&(x[z]={side:d()>.5?Ge:0,start:d(-2.17,2.17),rate:d(-1.139,.41),twist:d(-.711,.988),rise:d(.249,.817)*(d()<.113?1.98:1),dye:d(.72,1.43)});let{side:v,start:b,rate:O,twist:L,rise:m,dye:y}=x[z],W=c/(f-1),D=K(Ge*W),w=.428+m*D,M=b+c*O+L*D;i.setXYZW(g,w*ee(M),w*K(M),v,(.557+.414*D)*y),s&&c>0&&h.push(g-t,g)}r.setIndex(h),r.setAttribute("hair",i);let p=new Ot.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    void main(){gl_FragColor=ink;}`}),a=new Ot.LineSegments(r,p);return a.frustumCulled=!1,a.renderOrder=6,{wisps:a,draw:s=>r.setDrawRange(0,s*u*(f-1)*2)}}function Js(e,{radius:t=.006,turns:o=18,colour:n=[.38,.221,.112],glow:r=0,capacity:i=144,sides:d=6,cast:h=!1}={}){let f=new Ot.BufferGeometry,u=[],x=2*(d+1);function p(T,H){let Z=new Ot.BufferAttribute(new Float32Array((i+1)*x*H),H).setUsage(Ot.DynamicDrawUsage);return f.setAttribute(T,Z),Z}let a=p("position",3),s=p("normal",3),l=p("tangentU",3),k=p("roll",4),z=[];for(let T=0;T<=i;T++){z.push(us());for(let H=0;H<2;H++)for(let Z=0;Z<=d;Z++){let X=T*x+H*(d+1)+Z,G=Ee*Z/d;k.setXYZW(X,ee(G),K(G),Ee*H*.5,0),T<i&&Z<d&&u.push(X,X+1,X+x,X+1,X+1+x,X+x)}}let g=[];for(let T=0;T<=1;T++)for(let H=0;H<2;H++){let Z=H*(d+1);for(let X=1;X<d-1;X++)T?g.push(Z,Z+X,Z+X+1):g.push(Z,Z+X+1,Z+X)}let c=g.length/2;f.setIndex(g.concat(u)),f.index.setUsage(Ot.DynamicDrawUsage);let v=0,b={...e.uniforms,uLimits:{value:new Ot.Vector2},uDye:{value:new Ot.Vector3(...n)},uGold:{value:r},uTurns:{value:Ee*o},uRadius:{value:t}},O=new Ot.Mesh(f,new Ot.ShaderMaterial({vertexShader:Ra,fragmentShader:w1,uniforms:b}));O.frustumCulled=!1,e.scene.add(O);let L=h?q1(f,x,i,b):null;L&&e.scene.add(L.wisps);let m=h?new Ot.Mesh(f,new Ot.ShaderMaterial({defines:{CAST:1},vertexShader:Ra,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",uniforms:b})):null;m&&(e.casters.add(m),m.frustumCulled=!1);let y=us(),W=us(),D=us().set(0,1,0),w=us().set(1,0,0),M=new Float32Array(i+1);function U(T){O.visible=T,m&&(m.visible=L.wisps.visible=T)}function F(T,H,Z=t,X=0,G=null){if(U(T>1&&Z>19e-6),!O.visible)return;T=We(T,i),b.uRadius.value=Z;let j=X;for(let ae=0;ae<=T;ae++)H(z[ae],ae/T,ae),ae&&(j+=z[ae].distanceTo(z[ae-1])),M[ae]=j;let $=G?.ring||0;for(let ae=0;ae<=T;ae++){let R=ae<=$?$-ae:ae,re=z[R];y.subVectors(z[We(R+1,T)],z[pe(0,R-1)]).normalize(),G&&R===$&&y.copy(G.direction),ae?$&&R===$+1&&W.copy(G.up):W.copy(G?G.up:qe(y.y)<.955?D:w),W.addScaledVector(y,-y.dot(W)).normalize(),W.lengthSq()<.6&&W.crossVectors(y,qe(y.y)<.955?D:w).normalize();for(let B=0;B<x;B++){let ie=R*x+B;a.setXYZ(ie,re.x,re.y,re.z),l.setXYZ(ie,y.x,y.y,y.z),s.setXYZ(ie,W.x,W.y,W.z),k.setW(ie,M[R])}}for(let ae of[a,s,l,k])ae.clearUpdateRanges(),ae.addUpdateRange(0,(T+1)*ae.itemSize*x),ae.needsUpdate=!0;if(b.uLimits.value.set(X,j),v!==T){v=T;for(let ae=c;ae<g.length;ae++)f.index.array[ae]=g[ae]+T*x;f.index.clearUpdateRanges(),f.index.addUpdateRange(c,c),f.index.needsUpdate=!0}return f.setDrawRange(0,g.length+T*d*12),L?.draw(T),j}return U(!1),{lay:F,points:z,visible:U,mesh:O,uni:b,get count(){return v}}}function Ja(e,t,o){let n=Js(t,{glow:.437,radius:.006,turns:17,colour:[.996,.777,.295],capacity:152}),r=new Ds.Vector3,i=r.clone(),d=r.clone(),h=r.clone(),f=new Ds.CubicBezierCurve3(r,i,d,h),u=r.clone(),x=Array.from({length:11},()=>r.clone());function p(){let{s:a,clock:s,lastPick:l}=e,k=s-l;if(e.end>=0||e.reduced||!a.picked||k>.754||k<0){n.visible(!1);return}let z=We(2,a.picked-1),g=o.root.matrixWorld,c=a.daisies.find(w=>w.picked&&Math.abs(w.age-k)<.082);if(!c){n.visible(!1);return}r.set(c.x,zn+.037,c.z);let v=Vn(c);v&&r.add(v),i.copy(r),i.y+=.562,d.set(-.576,.85,1.136).applyMatrix4(g),h.fromArray(rs(z)).applyMatrix4(g);let b=S(.042,.528,k),O=S(.219,.688,k),L=S(.476,.739,k),m=0;for(let w of x)w.fromArray(na(z,m++)).applyMatrix4(g);function y(w,M){let U=le(M)*10,F=We(9,Math.floor(U));return w.copy(x[F]).lerp(x[F+1],U-F)}let W=pe(.006,b-O+L*.296),D=.00684*S(.01,.093,k)*(1-S(.674,.748,k));n.lay(140,(w,M)=>{let U=O+M*W;if(U>1)return y(w,(U-1)/.296);f.getPoint(U,w);let F=K(Ge*U);w.x+=.126*F*K(U*Ee+k*5),w.z+=.161*F*ee(U*Ee+k*5),w.addScaledVector(u.subVectors(x[0],h),U*U)},D,k*.4)}return{show:p,gold:n}}import*as Fo from"../vendor/three.module.min.js";function Da(e){let t=new Float32Array(24),o=new Float32Array([1,1,0,1]);e.glassRect={value:t},e.glassArea={value:o};let n=document.documentElement,r=document.body,i=b=>document.querySelector(b),d=i("#hud"),h=i("#stick"),f=i("#top");if(!d||!f||!h||!window.ResizeObserver)return;let u=matchMedia("(prefers-reduced-transparency:reduce), (forced-colors:active), (prefers-contrast:more)"),x=!1,p=!1,a,s=new WeakSet,l=()=>[i('#top [data-play="mode"]'),h,i("#mow-all"),i("#person"),i("#pause")];function k(){x=!1;let b=innerWidth,O=innerHeight,L=b>0&&O>0&&n.dataset.lens==="dew"&&!u.matches&&!f.inert&&!d.inert&&r.dataset.skin==="shelf"&&!r.classList.contains("curtain-call")&&!r.classList.contains("opening")&&!!i(".edition[data-cap]")&&CSS.supports("selector(&)")&&getComputedStyle(h).getPropertyValue("--g-filter")!=="",m=0,y=O;if(t.fill(0),L){let W=0;for(let D of l()){if(!D||(s.has(D)||(g.observe(D),s.add(D)),D===h&&p))continue;let w=D.getBoundingClientRect();w.width<5||w.height<5||getComputedStyle(D).visibility==="hidden"||(t[W++]=w.x+w.width/2,t[W++]=w.y+w.height/2,t[W++]=w.width/2,t[W++]=w.height/2,w.y<O/2?m=Math.max(m,w.bottom):y=Math.min(y,w.top))}}o[0]=b,o[1]=O,o[2]=m?m+14:0,o[3]=y<O?y-12:O,n.toggleAttribute("data-optics",L),h.toggleAttribute("data-moving-glass",p)}function z(){x||(x=!0,requestAnimationFrame(k))}let g=new ResizeObserver(z);g.observe(d),g.observe(f);let c=new MutationObserver(z);for(let b of[r,n,d,f,i("#meter")])b&&c.observe(b,{attributeFilter:["class","inert","data-lens","data-skin","hidden"]});new MutationObserver(()=>{h.classList.contains("roving")?(clearTimeout(a),p=!0,z()):p&&(clearTimeout(a),a=setTimeout(()=>{p=!1,z()},210))}).observe(h,{attributeFilter:["class"]}),addEventListener("resize",z,{passive:!0}),document.fonts.ready.then(z),document.fonts.addEventListener("loadingdone",z);for(let b of document.querySelectorAll("link[rel=stylesheet]"))b.sheet||b.addEventListener("load",z,{once:!0});u.addEventListener("change",z),z()}function Ha(e,t){let o={plate:t.plate};Da(o);let n=[],r=[];for(let f=0;f<6;f++){n.push(-1,1,0,1,1,0,1,-1,0,-1,1,0,1,-1,0,-1,-1,0);for(let u=0;u<6;u++)r.push(f)}let i=new Fo.BufferGeometry;i.setAttribute("position",new Fo.Float32BufferAttribute(n,3)),i.setAttribute("cap",new Fo.Float32BufferAttribute(r,1));let d=new Fo.ShaderMaterial({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
    `}),h=new Fo.Mesh(i,d);return h.frustumCulled=!1,h.renderOrder=9,e.add(h),h}import*as Kt from"../vendor/three.module.min.js";function Ua(e,t=!1,o=!1){let n=new Kt.DepthTexture(8,8,Kt.UnsignedIntType);n.minFilter=n.magFilter=Kt.NearestFilter;let r=new Kt.WebGLRenderTarget(8,8,{depthTexture:n,samples:o?4:0});function i(L){let m=L==="high"?t?2:4:0;m!==r.samples&&(r.setSize(8,8),r.samples=m)}let d=new Kt.WebGLRenderTarget(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt.LinearMipMapLinearFilter}),h=new Kt.OrthographicCamera(-1,1,1,-1,.001,2),f=new Kt.Scene,u={tiltLens:{value:new Kt.Vector2},gold:{value:d.texture},intensity:{value:0},openingLight:{value:0},plate:{value:r.texture},zPlate:{value:n},stepUV:{value:new Kt.Vector2},lens:{value:new Kt.Vector4},look:{value:new Kt.Vector4}},x=`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,p=new Kt.ShaderMaterial({uniforms:u,depthWrite:!1,depthTest:!1,vertexShader:x,fragmentShader:`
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
    }`}),a=L=>new Kt.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:u,vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D plate,zPlate,gold;
      uniform float intensity,openingLight;
      uniform vec2 tiltLens;
      varying vec2 st;
      uniform vec2 stepUV;
      uniform vec4 lens,look;
      ${Tn}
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
          for(int i=0;i<${L};i++){
            d=turn*d;
            vec2 a=st+delta*d*sqrt((float(i)+.5)*${(1/L).toFixed(7)});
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
    `}),s=a(20),l=o||t?s:a(12),k=new Kt.Mesh(new Kt.PlaneGeometry(2,2),s);k.frustumCulled=!1,f.add(k);let z=Ha(f,u),g={renderSize:null};function c(L,m,y,W=4,D=3,w=.2,M=.74,U=.021,F=0,T=0,H=0,Z=0){let{width:X,height:G}=g.renderSize||e.domElement;(r.width!==X||r.height!==G)&&r.setSize(X,G),u.stepUV.value.set(1/X,1/G),u.lens.value.set(m.near,m.far,y,W*G/900*(t?H:1)),o?u.tiltLens.value.set(T,T*.02407):u.tiltLens.value.set(t?0:T*G/900,r.samples?0:1),u.look.value.set(D*G/900,w,M,U),r.resolveDepthBuffer=F>=0,e.setRenderTarget(r),e.render(L,m),u.intensity.value=F,u.openingLight.value=Z,F>.001&&(z.visible=!1,d.setSize(Math.max(1,X>>2),Math.max(1,G>>2)),k.material=p,e.setRenderTarget(d),e.render(f,h)),z.visible=v(),k.material=W>3.71||m.near<.025?s:l,e.setRenderTarget(null),e.render(f,h)}function v(){let L=z.material.uniforms.glassArea.value;return L[2]>0||L[3]<L[1]}function b(){k.material=p,e.setRenderTarget(d),e.compile(f,h),k.material=s,e.setRenderTarget(null),e.compile(f,h),s!==l&&(k.material=l,e.compile(f,h))}function O(){let L=new Kt.WebGLRenderTarget(2,2);try{u.lens.value.set(.05,52,3,1),k.material=p,e.setRenderTarget(d),e.render(f,h),e.setRenderTarget(L),k.material=s,e.render(f,h),s!==l&&(k.material=l,e.render(f,h))}finally{e.setRenderTarget(null),L.dispose()}}return Object.assign(g,{prime:O,draw:c,plate:r,units:u,halation:d,prepare:b,samples:i})}import*as io from"../vendor/three.module.min.js";function Ya(e,t){let o=[],n=[],r=[],i=[];for(let x of[!0,!1]){let p=x?.0175:.0117;for(let a=0;a<13;a++){let s=a*Ee/13,l=o.length/3;for(let k=0;k<=10;k++){let z=k/10,g=2*z-1,c=s+g*(x?.19:.162),v=(x?-.0063:.0072)-g*g*.01,b=.177+.002*K(s*3+z);for(let O=0;O<8;O++){let L=O*Ee/8,m=g*Math.acosh(1.24),y=p*Math.pow(.001+K(z*Ge),.28),W=b+y*ee(L);o.push(W*ee(c),v+y*K(L),W*K(c));let D=new io.Vector3(ee(L)*ee(c)-m*K(c),K(L),ee(L)*K(c)+m*ee(c)).normalize();r.push(D.x,D.y,D.z),i.push(x?0:1);let w=l+k*8+O,M=w+(O===7?-7:1);k&&n.push(w,M,M-8,w,M-8,w-8)}}}}let d=new io.BufferGeometry;d.setIndex(n),d.setAttribute("position",new io.Float32BufferAttribute(o,3)),d.setAttribute("normal",new io.Float32BufferAttribute(r,3)),d.setAttribute("dye",new io.Float32BufferAttribute(i,1));let h=new io.ShaderMaterial({uniforms:t.uniforms,side:io.DoubleSide,vertexShader:`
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
      }`}),f=new io.Mesh(d,h);t.scene.add(f),f.visible=!1;function u(){let x=e.target;if(f.visible=!!x&&e.end<0,!f.visible)return;let{x:p,z:a}=x,s=e.s.isCut(p,a);"level"in x||(x.level=s?.047:.397);let l=s?.047:.397;x.level=xe(x.level,l,le(e.dt*18));let k=e.reduced?0:1-S(.014,.31,e.clock-x.born);f.position.set(p,x.level+.043*k,a);let{camera:z}=e.lens,g=z.position.x-p,c=z.position.z-a,v=le(Ue(g,c)*.051,0,s?.155:.337);f.rotation.set(v,Math.atan2(g,c),0,"YXZ"),f.scale.setScalar((1+.366*k)*(.55+.45*S(0,.338,x.dist||1)))}return u}import*as at from"../vendor/three.module.min.js";var Ba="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",Ia=[[5520,.273,.8741407,.0247],[5524,.24,.826463,.0228],[5604,.078,.4800843,.0245],[5686,.938,.7963143,.0244],[5766,.119,.8099682,.0247],[6424,.52,.8930512,.0247],[6508,.881,.9133733,.0246],[6587,.117,.4160513,.0247],[6588,.127,.8036953,.0247],[6591,.311,.6623964,.0241],[6673,.556,.8278662,.0247],[6676,.8249,.9689,.0242],[6754,.3009,.4973,.0247],[6759,.6914,.1367,.0242],[6760,.357,.4757,.0229],[6835,.4624,.4352,.0229],[6837,.117,.96203,.0243],[6838,.2144,.9118,.0247],[6915,.0572,.5565,.0247],[6916,.868,.820216,.0232],[6917,.124,.9247482,.0241],[6918,.426,.70916,.0244],[6920,.741,.30932,.0236],[6921,.2839,.7401,.0247],[6996,.041,.4101,.0247],[6997,.8537,.129,.0242],[6998,.5837,.7749,.0242],[6999,.521,.641694,.023],[7e3,.789,.595866,.0239],[7001,.346,.433734,.0215],[7002,.314,.26184,.024],[7003,.173,.779692,.0238],[7004,.217,.858076,.0244],[7005,.317,.718548,.0244],[7006,.722,.66357,.0234],[7008,.2168,.9688,.0247]];var Aa="7O3s6NTQxtnDzNfvu8na5czY3/C7w7/wube6w8jL093V397qtrq4ssXE1eXM0ODoy8/S4rm4ubTN0eX4zdHK4r/G5/bJz9nmsrS00czKwc3J1fLlwsnL6b29vc/b4uft1Nnn+MbM0dfT1eLx09Xa8Nfg4u7Bv7q3xczQ8dbU2+68urXBycnDxM7Q4PPQ0s7Lys7b8cfN0+u8w83vra6yytbY1ObGxcfrx8TM4s7Q1cy7sqSpyMvMyLm4ve3P1Of6u8DJ9sXHwMXW3O72vr7EucnG0++2srDlzNDJ1NPTzsTR3OjKydDf8Nbg5/bP2uf2xcnX98/TzbDEztPJztDR3MvIy/TKx8rqusDG5tbX2vLR1t3fzNXh89vf4OvY3eXxvMHL4c3VxafS0dbuxc7Q6MrL0OvY2t/31tnn8MTLzOrc4uTx4+Tv++Dk4bK7ub3vt7DD57KursW0us3ypKC66aakudazs8Xzr7C026unu+OqoKfBub3b5qq0w9+pscPzs6ym37u2rLuxs83grrCrq6ao0eyio7rrrKenu7u8v9W1utn1wr/E6ru9v/C5vtPwsK6xzrS2qrGtrrrXs7S1x7Gzudq1t8TQtqu01LOsp8y1r8Pop66916avr8urp6HOqqqou6Opo8isqKTCs7O9rrCu1O2sstfrsLbK8bW1vduys77qsLC937SyxfSzr7PatLnE1bS4v7Gtp67ctaymu6mopNa5tqy2trzR3Kyzuuy0vMPNvcrc7qqsstevpKTfsK2y57W0zPOxsLjVtLLS9aittMy0trzlur7L3cDK3PLJx8/jsay33rW/zuGjp7DiqqbD8bWqud2qrrG6tba42sLH1Ou9v8jtxsnI4s3R2O3S1+PrrbbQ97SpufOysq7UsbOyuqagrtuno6O9qKjSw6+vvdynpLjyr7TD86OntO2korfem6Ku46ipqN26sdPdp6mq0ainq7Sno7bjqKKpzqirvvCvsLnrsbW64ra1y+evrrjnn6Slo5mYo6+tp5uiqqSdrKyuv+G1uOL4rLLM8LGxxvOoq8Ttp6a99pqfsuyXl5yunJ+gxaSgnceop8PipJ7D26Giw+imo6PSpqC9+Kilw/K1s6zLtrvA1a20wumorbXQtLLM67Cys8aqpJuZqJm99qWbouCelpHVoaGewq2vruKutLLmtbe71rzAyNupoq/msqGiz6mhkaytpa2/r6615K+0vtuurb7ttLS4ybW4vrXAw8zVs7S88bG5xuOppqrbl5masaGWo72ooafUp6Wy6LOzu+G7xdLkusTS6r7Axt/Hw8PVy9HX76qvsNSop6jIq6m78LCpp8CmpKeypZy4tKCfoYywra3Nr6y/7rGrrdqloKrSrK22w6irzvO5t7Gorq3J3aOknpykp6W9q6i61bG0y+itrtDspqijq6qmoa6hobzGqaWfnqKiqOOanJyknJmj1qahxfCiqL7vqauutrO2xdC5uMTqraytpq6sy+eko7LalI2OjZydlp+emaDKp6aqq6aclZagob7voqGw5aWkmcSwrazNsrC56bW1sb61vcjYp6660KyosdyqqdTfnaDD8aGZkpqpnabqoZuStqmmn7myusDNtLzF4LvD2vK/yNPVsrDJ7K+gqeWspabWq6OUlrGzsZy0uM3msLW/6rG0vtq4w9Twt7u9zKenqc2pq7O8pazC65qVoNmnoZ/Mo6Wh3qmmqt2tq6Kptrm+wbfE1eyuuMPmvbu649XT2NSus7jEo6e42KChqMWkpKG2qqbG7Kerts2kpcTysKzT9Kapx+akn8PmqJ+t3aOjoKikpKbIqKeuv6yx1vOmpL/nqa/P9Kuuweausbnhpqip5p+fpcijnKHYpp216Kafqtevq8Dhnp617J6ivvKoqbndqairxauuwfKzsKe4sLG6za2qq8Smq7jZpaWqpaWesM+noqXJpJqs7aCc2PCroK/nqaOZsaOan96npZynsKCVtK6zy+qqrrbJt8DS2aakpq+jnZ7Cppuv8J+YtfGcnKbSp52hxZ+Tjq6wsKudsbLD76yvudi3usPYt7jL8bGnueymo6jGsqunrrCvssaysLjDub/HybS+z+yyv8/juL3Q9q2uxuuppajbpampoKSot9ijoq7UpqOky62lodK4trXWtrnD27G4wdittsflqK2+6svS3/HV1NzirrDH5qGepKygp8bnnqbD7aSkvuutqabGpp2kwauko8ygn67dn6Smn62suNKmp6arp6Sr26mprsyqqsnXqKityaSrweWpo63ntrbC4Kmrte2mqqnApaaosaapsc6qpaO5ranC7JyfqdCgoZ2uuLbK8Le4xdevsMbhqqi25qust/GzsbfZsLK60aeorM6qqs7jnp2XpZ+ZqqqrqcTtqqKkzaenoaedoKXQnKOkzLm0t+mtt8XmsbTA17W31fWooprDqaiYwZyanNGgmZSboJmQj6OencGpoaLQsLG14rC2ye6mqq/MrK+96qKqwduop6u6pqCp3a2rrMKys7jas7nW57C4x+TDytfcu8rZ6qqywOeknp/LqJ6o3KqfnrWrqMPpp63I9amortOrra3NqKm43q2vvOa4xt3vqq+/5qioteXDy9n22+Ts9Lm6tsWssdDso6SmvKSjwvCqqcHppaTE9qCdoLChmY+OoZ6YpaegnrypqLbWrbC+6LW00uylo6Wpsa/M8KuupqSkn7zopKCcmaOil56ur8HjqaO88a2rrd2oqKyoq6vO9KGmstqhoKnlpqO59a+yxNy0sKikoqGquqmirLCrqanXtrna96ytsMeooqG3pqa026SmvvCoorHpqKqz0JqdnK2ipr7epKaow6iqwt+0trTMr6+327W42vijqr/fp6TA8ayoqMCanZ6vl5igv6acnsipp6W2paTEvKiky+60sbzksa+z36OgsO+gnaDKqKKeobCxwd+pqKe2rrO54aqvu+Kvs7/0t7vBzbrC1++wtr3mo5in56ufm7+toZmqrqeiv7Cxtbm2tbnWp6isrKqqtdqus7vbsLHQ47Cxv+S5usDpx87Q59ja2+a/vMjBurjZ8rKvuNKlnKK7pqehsaSiorWlornepqGXm62mqcukoqi7pqu96q+0w+y4vtz2r6+646enq+evqrjWpZ+bvpqbqcyTjJPRp5yZsK+mxa2rqMrrqqPJ6aKisOWhoa7HnZufxKimsNijo6ivsrK2xqasxOmioLLYsqzP7Kexv9Wlo8Ttq6vL9KSjtNesq67MrauiqKWnoaakqrjQoqGotaSioLespbjmtK2t1Kilobyvr8Xwq6q3taakq861sL7kop+Yn5uZsMmTk6Pfq6mt9KqrytiqqsrPr6ynqrKqr+Oso6bgoKCo2qqmoKu3t8PPurrE5KyxwOWtqrbnu7jI87G1zdW8wMu1qqqy1Kajo82upp+mrKSj3amhpN6wsLztuMHM1bS3ye20t8Hosa6u3LOppuatqZWosrm9q73E1Ozd4urovsTd+rOwweqxs7foq6W88aukpaqppbzUqaGVs7Ksv+ahn8nznJ6256mzyOCys7jmqqqv0K2qor+io67YpKGamqWfl6CfoqnkmJWdvq6isemnqLa+r6rY+KysvuKrpqSnnpuao52ZlbSlnKTZsa6/3KeqyeSiot3mpqejoaOitueipaXDrKqz366ux+upqqm2qaqoy7K1utyyttnwrqq7zaeoy/Kemazto6Gs6aeeq+OimpeTp6Chx66otOipqbvksrC44LOwstKopq/hop+oyqOequaoq7vsoKCs07OsrdmzqbDosautw6ensNKpqa/MtrzS7rK3wNasq7LhtbS877WxvfGnorHlqq/H5KanqZOwqKvErqqlx6qlpNSmparkq6yxvba8wbS7yN3xs7rG2q+uvu6pnK/vp6Odo7O9y7TN0N7y5ejw+Le4s6mxqp+xrKmgtq+wv8Cpra+5rbLP46+steSkqbjunqGx0pigqd2ipqvJoaKhxqyvr9qppKm2oqOesaSduuulpLvkoJ2286yiyPWvpsXwpqWiwKiruOanpKjXq6ypzKShr7+dm6HOpp6esbK00+Ovs7O8q7PO9pudqs6hnJutnJWJnq2qpbWinKHbr6mpzaKqxuOoo6apt77Z7bS5x+a1tMfxpqutwaanqsGooarNnJGc0Z2dkaKjoZm0oKChrausteG2uMbqraaq3qujrbycnrLtoqWq1aWjqNWmo6farKijpqilseirq7jFsKqx6Kaqr82ssb7aube81LGzssC1tbnns6603aiiqc+xp5eZr6S37q6qp96lpK7gpaSnx6amvuuutsjWv8vb3LO0ueevsbnlp6GjvaagoL2tq6fHw8jM58LFyd2ruMvgmZ6r4pyelruvrdDlssDi5qqywOO0trjcp6278p2kq+Smpr/voZ2ctJ2horyqqp+Zpqau0KSiosGeocXooaau2qqqu6awr8juqKOu5KqhyOicnJ2mqaCbwaObpNWinpvTpaCg5KqpzvauqLDiraOc6qyque2amrXnnJi166Cbm8Gdn5+oqKTJ76eosLqlqcTwt7PY96u0xdOwsNPup6etra6rrc+vqrjqqKW77qGdmrGpoLXZpqO356KnuNu6v931srCwuaikpaKjm5Oym5uaxp+fnKOopajZpaS47aKfv+6tpMS0raajz66pqeCpp6zYtLzC3rvF2uyxsrG8srG02qyioMeyp6HKraer0qyprdKwq6jYrq6z1K6vve6rtMHhtLrK8LvB1Oq0tMHgsKmkq6ynpcadl6Ljo6eoxMC+xOHLzdTPqLC43aapsdGjpLPVsK7B3qqyvtewuMzzrK214q+tsruuqanDuLC8qp+fs+Cdoda/rKWYpbCwuuK0s9/2qaWqya+ysLK5wNjxrKy1taKgm6unqaWvm56bsKqgmZeZlrnxp5+huKadru+hnLDjopmdvKypsfOpqKamn6Ogr6OhrdGooqGeqKjI6aensOCmo6bZn52q37Cvtt6uqKXmoaSy0p+hn7iutLjgqqust7q4usGkpKe/oJmguaihvPCysanZt7/W7KqvuOOgm67nqKGhya+os+ihmp/apqKi2K2rsMylqrriqqesu7CuppWtqsbwsbG1073G2PC7vMzUs7PC56Oho7itpK3hrJ+k66acos2npabLtbWzvrvC0O+7vb/tsbjB4LK1wee2udLssrC/0rOtt/GpoJq9o5+awbK+yvKxrLrd1NjTybu90uqutdPqqa+79KuursumqazXn6aiuqqrqrqxs7bHpqity7OvyuqnqJ/elZjLyZ+ass6zssjos7C63a+ywfG9v8fYra6y2rO0xOenssLdp6m65a2vs7+sq8fgm5y09aObuO2vq6jFq6G76KSfobOutbrIpabA0qyssdWyss3YrLXV9KGkte+dnJbBo52es56Zpt6spJqhrq2kl6ikr+qfnZqorK/I7rK4ws6xssPzqafQ9K6pte2qprvxtrG06a6sq7Srr7O7nJ6516iglq2wpMzDpaCbrq2qvPOyt77apKm436OouuWtrLDMsbK137S6weWxtMDfqKuv5Kqov+ubkpm2qJyaw6ylnMKlo6S0pqq117e9wdLBx8zWtLrGy7S0veCxrqi8r6qw2K+qp6W2r8Pms6qjmK+tpsewr6+qycfT5N3l8/e6uNP1rrHJ9K6ywuagnqO1m56mxqqmq9+yrKW7tLS7vKmsyOCwrqi2s7DM9amjxfShobDuqqW356akn72xrsLmrKu24Kqmo9e3ueTusbi7062y2fOsrrDWoqe01ZSXvuOdm56praaktaeloa+tsL/gq7PH7qmrtc6zt8HNrbO656Kqw7Ceoqq5pqTE4qummp+wp8HsqaKeoa2ln76jnrzpnJiTtJ+cmrCrrNDIs67T07Gsu/O3u7vjpaSjuqigrtaxranXpai02J+coZKgoaCjqJW37rCnnsWxsKXKsLG44bC0u9KkpbLbq6es3bOztM6vt7/hsay47qSjqdSlpKnVo5eey62gi6GdoKOUoaOw26utt9y2wtXwtr3T862zvuioqaa4p6Kq5qeflqGspJ/FsLDG87OssOGusK/et7nD577ByNvP0NvptLLA6KOjp6+vp8HloZi46aWhm6Clo73qpaSt6qOpyfGgqL/qsq6tsp+hv+Oeoa7Wo56pyKainpahnZeerKihwaein62lpMDXtbCzvLW4wMSvtbrusKqs06CXrfCXo7TnmZygra+uq8Gtssfspqq646isstChpsrzpKa91a6mpKKnpLDpq6XK9KSfpMisqqK/rbG20KqsseOpsLbHp6emzZiZq+aalbXwmpvL5qijrM+rpaK+s7K22aamqsWkoJmfp6Kerqenptecnbnwn5SVraCWkr+lnpOPraioobS3vt6ztLnXtbjG7rKzuNKys8Tcrqujo6ejqs2foaPYm5WWp6OZlMOqobnrn6CsyJydrMysrsbus7nA3qqyxNy3ubm2ramjo6ein8qnoabhoJ6f3aSosdKxtLnCuLrE2MDDyNbJzs/j3+Hfzq6sq62sqqixnZeamqqiko6nn6rjpKClwKiin7Cgpa7Qoq6736qottKjn9HyoKS20Z+hnJGpqa/bpJ6w16yjqdGoqNvvsa3F8Z+kr+yrsL3xq7Cw3a+sq6mknKjbmJOd0KaepMO0tsTjusDO2q23zO2nrL3op6eu5qigsO2knKPWpZ6evaijoNmoo6fRo6Knw66uw+Kjp6ixqrC946ipy/Cim5i4oZydq5mUkZeemp+3oKGr37a0ttWxsLTUopyp2KWgnaidmaPenJiz6ZyXsOSgl5jNpZuTi6ijo7WrpqjCtrS/4rzF0OC3wdbyrrPQ66ikm52inZrHnZuYnqKbsuqupae4pKvB5KOrtdqqqqjWtLjD562xz+evr7zgrKmtwp+bsN+dlJ2xp5yq7qKao9KmqbHIs7zE5rfAx9a7v8fp19rc7tjd6fC7vL66s7Tm36ukop6hn6fYpqG99qyvzvaopKnJqKmknqqu1/KqraienJucsp+hocmhoKOyqaqvw6ipyeSmqKnMsbHB5qqsr7uTlpW+op+p5qmouOWjoaC8p6Wi2qqon62vrK3Dt7PE77rB0uKtstbsrLK4vqiqteWrrqm4oJ+rxKullo+qpZ6tq67H86+70PKkpbvopaWjrqyzutuvuuHup6ustqOdo9afmJSkn52Xkp+Yo9yrpKeyurTf7bCvy/GtrMbsm5ee05eRnamYkpS8q6SOiK2epeOooKPRrK2x67S2ze+/wMXbvMXV6qWotdiZlaDOqp6j26aktu2gnaXBtbbB7LS5y+mwt9DyrK+51rvByNq5vsveqKSs46Wes/Cfla7nnJWRsaSjy7qoobLhs7G2v7zI3fC6xODot7nQ8sLGyera2tXMub3e8ainwt2opJyjpaq98LGswN23vcm8q7PX7Zycnrehn5app6Wy46CiusWjn6rboaS976mq0/Opr8/zrqrC76iurrizstP0m5mZvp2UkbCuqauoqKO316OfptSwstvlsbbR6a6zuvGqrrLerLG11aqsvvGnnp/CoZ6ap52aqtKtppy4tK7C5q2vutamrrvvr7bK8KurtuWxtr+7s7LG3KmqveWgobXhnpil5qOamMKhnZi+o56h27SvwOyurtPnnpqdsqKanKucko2KnJeJhZ+UpuumoJq+qqSjvqaqsOCtt8fLwMnY6bm3vdekoarknpWWu7KjobOqn5rQraeiw7a1tsq/xsnavL/C4Lm9vMuztL/RpKi24qGamMCakZjSn5Gh0qeZte2topiTq6egnLKyste9v8jkt8HS7bq+xea8vcTO4Obn3MLC2teyt9j0pqaz1rOzu8uytbvWtr7b8qWwx+abmZalmpadypqUo8ejnaPMpqLC76mkoqWpqbfNuLq90rG1u+WqrLbfoaSy1pyblpKloqGyo5vS3KiitfCurMPkr6m66bO1vNamq67epqOm2p2cnrqooZy/npqczpiVtuiend7Uram577Guq8+0tbrusbG03Lq91O68vse9qausza2knK6yrrCkpp+jt56XmMGpn57coJybx6eptumsrK+6sa+qzp+iobKelYiPpJGo55+UoMWhnsLzraytqra4v9m0uMzoq6/A4rWxrbauqaK/n5SQz6CSnPSpoJiapaKm1aChmpibna7Ds7TA3cfP3e62tK6irbLC8ZyToeOclpvjnZSa2qCYmtmvo6K1qaqgqqekory4usHduMXU8K+1xOyyr7fix7m24cvI4PKwrrG6s67N6q21xvGtr7zlqaeewLKxqrOsrrWyrKm43aKcqdOclqznnZas9KaYn+Cqo770qqmnxq6rqb6wr63IrKuyyaChnayrqb7rqqG55Jqgzfiem56zqqKrurKnpK6vrrzws66prqOjtfCdm6raop6Vpaegm6OmprbUr6rN3a2pttymp8LwoaSl4KSjoqawrqW3rbK47bOtteOlnZSbp6GXtbKn1/Kxqbv0n5+dua2oosiqrNDhp6inuqSim5+koJicnpOyqKeWjKKimpq/rKSv3bOus7y2vMjorrO08auqtNupoafUsqWu8qWgo92qoaDNqaGcrq6nruesq7fkrrG227G4xeK6u8LVqaeZpaSTpp+hlZ/bo5Sf4JmRluWonZyzq6ihtLSwr7KtrrTVur3R7bq8y+usrbrLqaan2cC2pbvR1uDuqq+8srq/0e2vsrXMqKaq07GvxOmxsszkt7a90rS51+6opqu1p6CayaGZkZCfmqTko5ySlqqnqs6vtcXmrLS4yLi+0/GtsL3dq6q22Kinw6CmnqXKq6Obt6+lpdeuprbvopufzKejqeGfnaGto6SjoJ6bq86doafar6qy1LKtw+mwtMLUrbK4waOnqt6koaPQo6KitJyboMSjnbXWlpiczZ2as/Orpq/Oo6Kv56CkrMioqrLYrqyysqSjsNCpop22o5eLiaSMsPKgj6/onJGp8aSiosa5wszZtbvF3LrDyOiup6vRpZycy6Cana+dm7PhrKais62sqMetrLHWsrKvvK21wuq3w9Lju8PT3qyqsOWkmaTurJyd0bamnuCun5itqailyKeop8yzs7XWvsHM4LrF1Om7vcfbpaOht6qnrdrHwb3S39zksrewnqyrrqzIo6KlvqioyO6ooZy6trDH6Kimpa6rr7XgpKS/9aqiqO6fmaPUnpaSt5yYjomnp9bIs7CsyLe5wdixttHzo6u60KGht+iio8bynZqdoqOgm9CppJWerKSww5ualJelnrvipKG78KObsuCdm5i9mpSi6qilosirpsTspKSloqqsrrSmqaq1q6m06Z2blaOamomQnZ3F8ZyYsuOlnbrxp5up4aqmqteqqK7Tpamstqimwt6rpLPzpJem7aGTqtihlpuumIyHipyYr8+sp5+UsbK1yrnD1ui0ur/dqJ+h4aWcl7SYl5ednpui3qqlrtqssrnWrrC6262ttuGyuMjctL7G1q6sr9+ooKfwo5S376GempCqoo+xqKuq1KqxusmusrzduMHP5rrCz++ssLveoqGgrKenpLCnnZSfuLWz3snDvqSys7zfqaWhtKehmamfncnop6qryq6rr8mko56aoaKmzaWZnMWnpq/RoJ2bsqqfocujo67XrrGzxq2z4Peqr67GrKmx5qObquWZmpaQl5aWp5ublqSqo57FrKyksLSzub2wrqu1n5u18qWenpWil7jypJOs25mMmb6ZmJWvoJup2amoqa6srLzcsa/C5qSlsdmclKflnJSbyaOdoquxrb3wrKLI4K2poaqloJGmoKO23qSkqdmloa7top2ZuqWimJqmm7Lgq6SorKGbu+isqKmpqayw27e/yL+3vcbLraipyp+Uq+6clZrKpZmt2aCeqNepqq3KsrnK8LS5x+uwttDbubmyn7GrteqfmaHflpWc25qVm72el5i/rqGVm6efloyoq66suMfd8LnH2fO2usXko6Wv36GYm7ugl5nCrJ6izcfDyerIytzytLLB6aunvOeyrbTVoZ/I9KqktNqmparsnaGm7qSgreSfmZ6+qKSfwKWer+qjnZ2no6XO8qSosNa5t97UtbfB6aumuOiimZSgmZifz5yZmJeiorLZrK264LzE4fS1uMTrq6y86aGfrs6in7DQpqHB8aeclp2elp/RoJqUn6egnp2ko6/jqKWp5be4z/alp8LyoqCcyqCZk5e1sLbGoaGgqKKeo7Sen6LkqaajxqKfqdqrn6nUnpuWt6KYlJOmnJWvrKKamKypopG3ucfWu8HI66ivuOausbfasK7X7aigmdahnJfKnpqm356VmcWpoJORs7Sw0bG6yN61vcvqs7TM5q+jq6qblqHompWm356cnMWalqHWp6Wpu6uir+CtpaK8qqu0zrW7y+62wNDurqmntKCOjJOakLXhrZan6a6mxfDKyNfjz93k7LXA0eqvudD0r62pmK2pqrSrqKXSpaDB6Z+Yr8iqo52ZpaGXnq+oreGopq3Vpqm836mop6mpqsnyr6+wvKOmn56vqp2doZuxv52TkZ2ulZrarqKw0LCuvvSxtrbas7vR8K+yxPKkpqq8oqS31KainLSkn5mhppySm5qTlaewp5/Lo5y38KCdtumqpaLnuLW6uKGfnKanoqTGtbTF3K6rxvKnobPKlpCSpKWcn9SpprHUq6Ou36CYofWdlomPoZio5KCVlrCurK6uvMTZ5rzE1vKzt7Plra+z5qClx+2po5rOqKSg1KGhppeioKGwq6Gan7O2udK2v8XhusTR67a91fediZ/jn5eb452gmcKnnZCkoaSfraGjqt2ysLnfuLS/5La5w+W2v8vjuLfH5pmBs/WlnK/QoYmZpq+sm4W2qc71z8nCo9Lc6vO8xdDwtLzB17ex0vWmpaa+op2TpK2nnq2porrgpp6t7qabqeqhoK7fpajA6KStvvGtrNnrpaintrCzvcGkoZ/Mo56cmqigse+om6bqnJWQnqWcmKSqpKPcsbPQ8rG1uNOtpKzdnqKgsZ6dnsOimrmjsJ7F2qOYq++dl6OVop6e16OdsvSenKjXr6qknK+0yeanqqXErKet0K2pqq+op6S3paaepaCcsuitpqvvsKa29aOelMWloKrkmJaZ3puSmteso6bWubWroLW/ytewvM/mrq286J2Ulp2ZmqzwoJ2YsKqlp9WrraujpqSmsKWeo9SxrrnstLO21MPM4+2yp6PQppuNjJ6Xjo+hlY2qpJ6apZ2eqeCmpbHStsHV2r3Dzbe0vcSuuMDP57Suxu6soabSmJCh4qOUqdipn52fta+jmMvKyavW1NrpuLzG56utra+zsr/Us6mpyqqlqtGpoqrnqqyu26mrweGjo6zNo6Gn5KmnqbisqsHrr6uqxqWlpbagp8Hpn56l36GfpturotTrpaSz3aKhoKWooqzmpaOg1aaioLetr7ferrK4zqalrd+im5qRqpiWpqyhodWtpqXHn6PC9aqeo9ikobPVrams0aynwee2tbrfq6ulsqWnuuqrp73xq6DA7ailrem1rLDesK6st7SyxtykoJ6zqp+YrKGWhnyfnqnfsJ6Vv7Suscqxt9Lur7rJ3qemnZagm5qsl5aox6ybjrOkpJ+MrrW17LO6ztuonajnp6yx2a66u8W5vMXcurWzyaudo8qmmJzPnpKRuqOdpueqrbbjqa+43rS3uMrG1e3uwMTU7LKkkc6wqZ+up56qwqOalKSfnazZoZyh1LCzt97X2ObazszY0q+mprSsoqzPraWz2qmusuC3tsXtqq2/3aGnxdGforzxrqWy5aykpc+po5Odopycz6ynpamfnp28oaGhrZSVlKehnKbQtLKq4bq2yuCzsL3IpKGp0qGinZCenJugpaeqwbO2xOWnpcXwn5Om1p+btvCon6vssK++8bK4ydixsKvDtLGrtKWjnJuwqqmxqp6jvqyop8GYlpWhpp2s6qSmwvCjnp24sK+53rOxrLasrqmirqex27Kpq8Oim5OgoJiy5qiipuauravmq660uqqpu9Cjnrbio5eUqaGVk7WopKjjpqiv3ri9wby9xdnkvcPQ6bK+zOqqtMDlsKulxqugq82wo67Yp5+n4qaipL6vrbjdsrS94Li9ye+9yd/uxtLduru3uMCyrc31ppiZ3aOUtuigm7XYn5mhwqGfnqW5vb/e19na78zPxaSuqpqbpqSgorGyuty0uMn0rbG66ayussedn7DlpKWcl7GposuzppihoJiczJqan6ysq6jTqKOz756buO6dnJq0pKXB76uqq9G4urjJucDL46230vGjprvkqKKbmKehnqudnKbqopykwqSbrdeenbnLpKGdurCxqdK6v8fJubvA5qyqss6qqbfMpaKiuqidtu+knafjqKCz8Kipq8umoajopaan1aeimqGwsKq3tbTW2K+wvu2ioK3QpaWx6qmjruCipqnaop2fzKenr+ylkpOYqZmYn6CXj5yinKfZqaais6yrpai0uNnpydPf28TR4um5xdnxrrK38qWhp9WlnrLnq6Ocp6Spv6Ohq7eXrLC+5Kasss6st8Xlt8HU6bKwyuysr7bLpJ2b06GVmM2dl4yjnJWOoLCurpazsr/mu8XP4tHg8PnBxc3on6Orz6elxfewqbXqub/E7ra7y+unp7jrqJ+p46qmm76qqKGsp6KnzaelrNihmarhoJ+cwK6qptOgnqjwp6Km4KmorOGysK61q6uur7Gyr7eytLa5rauv4aGWreqal6bhnJys5Z6erO6op56nqKaw66utrKevq7HSvcHR573AwMm1sKTAqaa66amhp+imoqXgpaGov6+prM2sq7DapqWjq6SfmqmglY++q6CYt7Wvw/WprLTYqau43qWntOCgn7HZn6CnxJSSlauclZOfnpehxqKVs/KgmJShn5mi0a2tx++2ubzUwMXM0cnP1/K4vMTEtLi90KutrOqil53dnpifxaygr+Gqp9a9sazJpbCvxum2vM3ps7zM5LCtseakm67Qnp6u6qGcnuGkmZvYoJqYuKyrqKy1tbfIvsDO6L7J59rM2+70yMnJ1qeuy/KvrsDcrKqlybe0st2tr7jTqKutwaajnpqeobTnpKSUjaytzO6tqq3aoJyatp6hp+WqorTfsaumtaqrtumiqbLKrrC72qmrxOKmoK3kurCl26uqyeusn6zxopycoqShocGtqqOjp6ilpK+zr7Cst9Ptqai88LKuueqzrK7srKew6aagwfOgnqjLp6Ws07KyttSurKa+qqyqw5yYmK2hm5/YoZqo5aipseCsrKvNrq204K2yzvWvrbbLq6edk56amaqgmZWml5eTt6OWoeSqpKLloqG406KgtcmtsbLSr7i+4MDP4OvE0eT4v8HM7rCtqLaknqfro6Sp6KCZnLiqn6PNurPRpLK5wKC0u8PCxtPn88TO4uS1pq6sppuTo5+Wjpyim5KTpZ+l66GcmZ2npKjksrG4yMbL4e7I2ufC2+fw8+Ln7/m8vcPasLG936mnnamzpajqsKy77qKkpbWvq7XkqqCpxbOuociys9DsqaSlyaaer+2hpbTroairvLKy0/Oss7W/qLLF5q2vr8+ipr/wp6OpxqSflqqkn6jepqmz7a2pseKyrsHirqnDx7K3wdCxvM/fqq28x66otO2opafFq6Kp262mnMOinbfxp6iw26Kmsdyur8jtpaWk37Cpu+2ooKLKpZ+ftKSgm8+inajUoZ+v4qejq8qtqqe0op2n5qyjnbujm6fKp56f5amfos+so6XmpqWo26ersN+qqrHWqamtta64xti/zNjru8TQ6rKwvem0rrDmpKixtKGjttydm6DWqKSozru3uuLCydrzvsPb3LzL5Oy2usTgrKKr5Kyrnbipn7XzqqatzqSpsreqrrXTrKu20K+6yue8zNnp0Njh4dLV4PLN1N3ttrS4262qr+aqqaOyo5qp5quknK6rqK/nrbDN6aKisLyppqTBpqS07aurqM+orKqpo6ant6mtudOvt8/rurrB0q2s28mnpJ/fsrS96KWdpOmkn7/zo5/C4rKvsqq5wMKyqbO8vK201u+srK/PusHHv6+t1uqun77aqJ2i2J6Yp+WpqLXor6+spqKpweSmq7TenaCesqGcrLmio6mst7C87q2owfCqpqTKoqGku6Ogm6KmoJmdoJifx5+YsPSlo6S1pKCToaultuuopqnqrKey3KOiqNCtr7fjsK254bu9wNu0wdPptsPb9r7B3PW2rcPnsrOzwaKmrreqsL65qaWr3rWyvOPGzt72xM/e67zG09izt7TapKCZl6KaoOGloanTrqum6LWv08WwuM21ssDa7LW+zee2xNLsx9Df9MXM2ujQ0M/z2t3Z4ba4vOKsrqzTrqvA6aCjrr+hoqS7oaWk4KCnvfGko7nuo5yi0KqquOC4uL7Ut8Lg96mutcqvra/KrbO74LKuqMaxqaClrqOl4qqho+WkpqjBo5+Sn7CyuMC4ur3IvcfY8a+7zuuvr8Djn52u5aSereGsrLLhp6CtraKcmuCZmZCzpaahra2xudKvsrbDo6aw4rCssNanprrioqKy56emq9eusrriqaWit5uctt+dkoqpp5+VkKifpL+in63mpqWp0q2rvuanqaarrau056uprtGspZ++sLO1vbu+xuHFztvnvcnm9bzByN/AwMXQsrLF6qSmreKts7nOrrK847Gxuey6vc7ow8vT4rbAzuKvusXmt7bK7a6npderoqXfsquryLa3tOGzs8C8t73I5sDI1ti+xdbrwsfP8MC+wOe2vdHtvLrF4sfI0PS1ubfns7i3ube2us2goa3nop+q26CfuuiXlJfEo5uWnqqkr+u2tMHDwcTN4rK0wOSxvNDvu7nB1Kqrw/SgnKnjpJq586GhmqCkpJyasa631rOwucKtuMvvrrG21LO3uOSut7bJp6HR+KmpsdmmrKfhrKqhnaWfnZaooKbMqqKj2a2trN6prLXovLi0qLS2tde8u73us7TJ8Kywze+wssTvtrK2wK+us8uppLPxoJqYoqKXptyfl6vqpaGq3qisyO+wtsDPsre93LS1tLmtrLrvrK2twLm/ye3Cw9HwxtHg8r3Axtq+t8TotbGutKyru9uln6TWsq6yz7e4xt2prrjfsbe2wLTB3/CorbfRpKq24KqpsMqspLLopZy35KyrrJuur7HesbK88MDI08u+zNbks7XJ78LH0+yup7HusbW45snMxeDX4+bxv8fa+L7E0uWwsbrvpqus2a2wyaWmp7HcoJuiyKijoZ+ysbHRtbK257Wys8Oopaywp6q6zbSjsuCooaLgpp2k2KSms+KgqKnCnaasyKKrttOvu8fqsrbG1KKkocClobTxoaS26KmuqLKtq7HTsLC41bWtnKysqqS1sayjxJqdrOigoaHRo6C327Ksv+63uND0u8DM4rCzw9+yubvWqqmjnberm6SrpJmQpqKe4aOemuGooa7oqaSgoqesssmussDltb3I2aywtdKmrKnesLK58aWquOSus73Jx9Li8bzDz/Kvscn3r6mrua6uqcOspL/tsK6357i70/asrbzlrK2sr7C0xNCwsb/iqKWv7aKjq+mqqbTfsqek46SgreWnq7feq6ar3auuttSywMvjucXS5LO+1uenp6WvqaOdt6mmqsW3tbPMwMztxbC5vuy4wNv1r7S50LO3wuWru+Lin6Omtqyqr9u1sbDesKzA8K+tsu2to6XbqJ6hzqaho8G0rKCnuKrX9rS0t9uwsL/erbGx1rG2veGzvtHorLK/3KSnoaGjorb1lpKs3aWiotuzr6q0rrS0q62xusmwrKKppqOgtbeqqsipo67lnKK29pifrduosLfXsLPE2rfB2tuusdDuqay/yqeemMWpnanRo52ksKqeqOqpn5m4raefu7Kwtu20tbS7rrO4zLO0uuCnqai0paKcs6iordOttL3bsbnH2LzH2uC0ucPipKSnuaOcoLqnn6nbp5+m2rS0qJywtrnGusHR57Szud6ys7HHoKCpzp+Yp+uem6DTqKOmu6+tpLGvrau1oZ+em7SwrMWxtLvdvsTQ58LM4fC7wc/Zqaix5Kqip+Ozq6OpysnEzMbN1dulp67Bq6zH4rC1tMO0s7nXtLnD3a2vwOClqMjprKeZoKCiwO6ln67hq6GfuKOdqeCioJ+npqG04LG3uvKywMnss7jB1KSmtdm0p6qpubK86quqsM+hoK/TnZ2w9aejq9mxrbTNsLCipayxwL2bnajYnZmr7qairNmsqbzusq/ex6qrsd2urMDxq6qrtZ2lr7+ll7PBppq+3J2cmMGmpsvsqZudraekrueppKXCraey5q2rqseusLPXqquyzayssNimpa7Qrae05bCmwOysq7LfrbbB5MPI1u3Ey9Tlt7nC46WlrNepoZ7HqZ+ez6WiodWvtsnju8DP5b7I3vLAxtbytLW/6LKtuuOjop+pqqOirqqoteGtrKjDo6y+6aSjr+GxsrjVwcLQ8bvD0PK1tbresK214LCwudeupKC3saypz7zAxOfCv8LtpaaswKuvvOCorLjft7vB37K6zPSut7rqrK62q6ObqdCpqLjwqaGSwqikpeCln5+/oqSquayru+K2tsXkq7PI552jt/Sgo8bxo5u95qagl8Cqoq7Yq6rB7a2puN6wqqu0n6GeyZ+btNahoabVnp+h6pycvu+goaOso6Kov7G01Oa6wMKqt7jF4aOmr82fm6DLn5SVnqKdnM+kmJCgraaWg7Srqu+uscLlqKu+7aivud2urqbGrqqmxKKgqOajpKXDnJ2bs6+uueiyt8XzqrG/3bvAydq+wMjtsLK2zqmmseqjoaPHpJ+h4qKkrN2lqLTbqKiprrnAy7a/y+HttMDIzauvv+ymoLDtqqmooaehnpyvrbXHsrK616Cmt9+pr7zhsrbK6re3sam1urzOsK2u1KmlteirpqbRq6Waoa2qqavFyNX009jd8L/E2fOtsLzesKurt66st+ekq6bTqaWcp6KamtutoKzvoaKunK2ppZqxsrO6tLbM6qqzw+2stcjqsK+/87q+we2vrKnhpaCer6inrtWlnrG0qKOnxaqnq823tdjqsLKuzJibqc6gmqnvpKOz56ikqtqtqKPEqLO63aOlrbG4vcTKub/C1a2rn6qgnKTipZ+q16OYsvaqn6vZp6WcjqOlqcemp67VsrrK6aaqscukpKrQqaGh1bSppbevo67vnZql56WosueytbfGsLe73LzC0u27wcrit7zC6Kmrt/KnpKPKpqaeuqejnrWmpKS1qq+68bKytMKss8forrPJ36iqst6pqbHmqqG496qqqsKzrbPBuLi98K6yueKqrbjTrL7Y9KqsueivpZvAsrCy3a+loa2pnqTpqaamyq6kveuvrayUxcXP2OXu8/DCyNPnsLOxsaWqsNizrLPmoaOu852gl5mpnZ6rrqOs4LSqrOG6vbm9ubi85rbG3M+jr7vHnqS2xZuYo+KxpZ7Drqqqz6Smn9Cvr6u2q6fD8K2putSqq6y9qKy977Wxyvapo67SqaO0766rst+trq/Bs7O4vrG8zuy2usnYsLS636eiopSto7vsr6Ww76ehvemqobDysqmvwJ6ltsyfqLjarq6x0LS90eupq7bQpqa776CYqNirp7OztK6y6qukpLu0tbret77D3bi7wt60u8Xbr7K+3q2uu8CoqabKpaWo4qWkt+CysbParrK457a5xvOwsbXcra6v2KyptOSnpqq4qqahv6Gbm62joKPGp6a04ba0tte1tMnws7jH4LO8xuW0t8bwtqy16q+qoKSooKXipaWs7KSlsPGrqbLqvbjE1cPJz8Xd5e3txcvn86SgpeKcn5mUmpaorKKdocGkpJ2hs62nxKusqqy4v83nwMjX6LrCzee9xMi8s7Lc9p6evvabmJnEo52r2KWjoaqsr6CfrbG72qerrbClprPfpKzQpaKkv/Wnn6LZsq+22LaxpLixsbCrqqWpzK6xw+uusK6vrKipvaOcsu+fm7jzp6Cu46ulmaaur66zsauzyrOxudG0v9rnp7C01bu3y+y6uMTxraS18ZiTrt+hnZOdn5upu6+zvuu/wMnjwsnR4r/Cwty0s7fVs7Oyu6uotvCgnaHSo5ee8KursOWwr7jowMvn17W4uM62uLzcsbG57K2tsdOxqaO0s6yv6bKrtOSinZ+8pqSo1KOfmLKyra7buri3nrfC1+y0vMTTwsHK5rewqN6tn5q3r6u66LKtp6e1uL3atrKxv7m3t9PR2NvJzs3P6bOwzfSgpL3QqJ268KSjpbOrpqDPrqCq2bm+wdStusrgscPQ9Kqpq62hopyhtq+36amcxeWcnKfgn6Omr6Gfo7yytKyTqrvT8q61ytiosLjoq6qz46WjqdmmoZ26oaKkrp+issyssb7ctrrAqpqSnNqjp52hopqMj6SezvatoKLlqZ6w7KumnZ6rqqbarbSzxLvBy6S1vNfzs7i2p7e117Oyp6/ooJie2aukobWeoKKyoZ+186mkqNSytbfXwczW6b7E1/O2ubbktrfM6Kurrc2vpq3po56e0Z2Vk7qpoZKRr6ufq7e4vcW4vMTgt7y727W1vuemo6Pmr5+45LGnoKKvsK7Rpam236Sjrt+pqL3usK+ww77I2Oa7xMnlv8DJ07y3vvSuqKrkrKGx36iioMGxuM7Zs7W707jAzeq+vMDox8ja6760r5+jrK/Frauy3LWxseWmnqXSrqa35bGts9+zssvdtcPT7a6ztNCttMTyl5miy6SauqSnnq/rn56t5ZydmZOin5mfqqWhtaq1z+urrrLXsbS0tLOoy/WnoK7fq6iel6aoqqSkpLXWtLrI1bC0vsmYlazlnpmpmqCc0bmon6ypq6Sm4qqvueisqKvNrrCuybG7yt6vtrfcq7CzzKCjxeyjoKzirKy66KipwO2hnJawpp6cwqKVo9mpoaDEtLOqvr7EzNeusbXSpaOv8Kmnte+ooa/mpaW00qujpd+toqXhq6GVjqWjoJ+rrrfktrzC162yu9CoqcLtqZ2w9aOcnJyina7ZrqupsbW2xt63wc7trrCxzLG5yey7u73RuLm73LCx3eqsrLDYpaOmx62jpcyppLTQsrPH5rG4xdS+xtLox8ra9cjP4PLBwcf1t7vC5K2rvNG4vb7KsbXG8K2yyO+mq63IqbPJ7rOzr66qqKSrnp6n2pqgvvGmq73ZrqC26qaus66nrLzxpZugrqmbq+qlorHYqqu0zrGw1PW4sL/3raux0LGqp8SrrbPFp6eqxqyqwPCfoKS5nqKv4JaakZeYpbvso6DM7bKuwu6ysbLKqrC73K+zwNupqqanrKujyZ6ep96cna3qq6etxquosOyupbLDoJqn3qGZma+ro5iipaWpw7W+z/K1s8HvsrS/5amosOarpavdpKbB5qypsuC8vMqurrCov62uwO6pqamyubvE2LjA2uinrr7Hqqy11KWhpt2im6DQoJ2l1qiqr9K7vsjGvsLM1LG1tOSys73wsKytyrKutOCvrLbgnpyfo5ycsOKxsLHSq6Ws0a6praK3t7SZvsfU4crY5vTKz+Hwz93g9rnB1eq4tbnEs7jC4bvF4vauusbZrrHF66mquOCmnpuorainxK+otO6qoqPDqqymqaSiqOGxr7PVsqy25qijs+ahoKfeqamwyK2yvMG0tr7arrbF656ordOzrrHfqp6p1pyitOino9DwnKKitqGaoMKlpbvvqKa55bK4xNe+wL/UtLvQ6K60wPG4sLDKtKymu6aiuOSfpLvloaW77aanttytq6zNsayjrqujpZuhmKriqJ+r656jscqpsL/ZsLHI4aympLylpK3ZoZ+br5+focmrqaa0ub/T47S3w+WvtdLusrjB77izuemysrbppqeoraaosdWnoqTUoJuXl5uVkbOkoajPuLzN4brD0bi3xOTRr62w4K2mqr+poaLiqaShyKqjsdKysrKts7XC5aihtO+on6vnt7m6tLrI1NG3v8fh0tLb+dfg6/WzuMDlp6y32bizuuK8xNPpsbSxvqyroammpKa4qaGq27Cnnqmxrqy7sK+52KeruOSbnKfaoJ6d0Kqloa2ysq/kpaapzK2vueWvt8DMpaimqaadhpestdzhm4zV9piXtsyfjr7woKCdt6iqqK+ws8bnt72/4LXBys+qtbC9r7C23cDA0u+4utjvsK2iqKqlrcasqLPhpazP7ainvO22sLrWqqSkwaOhruijprHmsKqx6qmnqNioprP0sa+47qmmwuymop+3pqOizqWimJGlpKjMsbe5y7/G1fWyvs3rtbvH5q6rtO6npaXDq6Wiv7CloMinpZ6rpaKeyqCal7CooqGgpqWn3bizrbm7vcnsv8bX8bK6zPKuqqu+pqKp5aOdm9Krp6SnuLfAw7K0xuGoqK7Vp6Sry7Oyv+izwOLZsrCxu8nL0ezN1tzoq7XK8KSuxfOsrrPuqrCzzKurs9Kurqq/pqOfx6qkreuloJudnZqVmqqiwOidmqfgoaGt7aepqsqtq6++srS/0ra91umwusboqrGxtKWho8Kdn6mRo6697p+ip86kmbzyq6iovaqiipG5uLuhvMDU6rK+xum9yOLmoam14La0wuerqKi3tLjB3qanqrOlqK7hrquy1qmns9urscmtsLDa5bGttu6vqa3dsrG/4ba1x9e3tLvktq+qya2rprapqKzIqaWhlKSin6OppqXAs7e+7LW5u9S5vsDPwcbP4L3AyeapqqmiqZ+Vt6ajnKmjm5zjqJ+Xyaqir+SjnqHMqKar2KmireyxsbTYsLXAy7i+ztu2ucnhpqe06aWmteqnpajdpqWs67S8zO6wtsTkrLPB8aWorsWqrrbkqKKx67Kwqcm8wbnQ09jY26+3x+epp7vvnpmevqupttavrK2vsbne9KSouNGhoKPWoJ+25Z6anLmflbi+oqDC8LWyoZm0tbrcrqyyzq6xwNS6wtHovcDQ8KSaruuZkbTom4u45KKcuPConY+tpZ6boaaqssOwtb/VucDI4bS5x9ivrquztbfQ5KOkvfajn67WpKWjtqusr8WpqqiurKyuw6uvvdueoaPIpp+m26ystLWro6/uo6em46OmsNG2t8TkpqWsu7Kwq6uqqanWqaKk3q6sr6+oq7votb/M3bS60+yyutDttLO66rK0wum1tbTBqauyzqeflJehmJzVm5OSs6SesO2koKzoqaair6+0wummpqznrau047OzwNu2vMbmtbrF0KinrKGgnbLNpKOnx6qlpNy0tLrlsbjQx7O3weyvs8LooqKgsKGgoq+ypKrcrKifs9XSyu+3wNPzqqqjyKSgp8isqq27uL3D0aqwwu2epcXgnKOt26KfrOuinci0paOaurO12PPCxMnRt7i32re8xt2goZnasbOuqqmmquKgmqDVo6G75pOTz/ampp+ptLa627Szvsqvu83mtL7O5q6usMCrpZmpp5Gk7q2qvfSxrM35q6u/1KKjqsepqarZpqq01bO6wM+ysrjAtLTI66Sit+6koKTWrq205Kalq8yrr7HDqainvKigoLWqop63op+dwqanqcaysL/osLfB5rW4xda4wNrsrq+55rOxs8y0srPPsrW83a2or96qo6PRqJ6MlZ2Zm8ilpKjmsa6w5ra1u9W4usPorrS71qmwvOusrbTJrLLG8LK1v9Omr9Xto52z4a6joNm5sbLgsbG73LawsNS3vsnaq7K/26GirN6noqO7q6SfttDI1+7Q0dHftbjD0Kyvv/S2r6yttbS61KqosuWbnqPIqaSi3aOire2toLHco6eVl6Wq1cSvtsDSucHa68TM3/SxuNX0q7bI76SZq+2iqKfdnaCgy6CZnaijoKXIrK6swL3G0tu+y9jps8TZ9a+2vM+uq7jXoJi18ZOVvOafn6rgr7KswK2prs2xra2vramw6K2vuNulqarPsLCx2rC2xvSnrLrkra2yvK2tvuWurcrerKyoqrCvrteqp6OvpKSw1qmpwO6tsrbPtre72L3BzOK6xM7vt7e3tKektuiqp7DnpaSfr6urstmko7PspJ2l4qmfqPCjoKfWqqCZx7Gwr+C1tb/gsbnJ36qzvuGhqaWwp6mm0qOgwPetrbPKqarI1aKgveipoZmusrGrtq6uvO+urLXtvL7C0rO0z+6pp67Hrqa656youvbOz9j12OHj9LG5zOmqs8HvtrrL4qyvr6SlrMvvqaCz2qGemJaroZqrsa+y26ysreCnr7bPuMPP5rG4stGztcDYrbfU9ZSanbyYkI+kn52iwqChmZSpqKaotbvG6LO9x9zEydTpuMC/5MLExuK0tMLep6y54aanvPaamJuvpqOjnayvpq68wNPrsrbM7quoqbuurq/Fp6m256muw/Kyt8Poo66z3qalpb6gnKmspJ+r0KWdoMajo6/mpaScsKerwu6qqbPwrrfI47S7xuS/xN72s7SwzKumo7eiqKnKoKOozp2dm8Ken6ndp6XA9aSfqdWYkZbFoJiSp6mkoay1vMbvt7zH7LrAztqoq7Dcram746unp8apoKzns6u246iowO2uqqWpsKylqquqtMqnpa3Qr66uvrGzudeztcHKrqvW9qmqt96pqbXnvbi+yNPW2PWrrsTqpLCwyaiuzOufn63Zn5yi56WdptOnpZygq6vB7KqvvOGqq6/CtbvN8aiepuiinpevparK9aGcubyomKLSnJix5aeppqmppaSysrnJ1bfA0+6vtcTms7LU95ydpsuzt7HNs7XM9Kmts9ejp6bCrKmxzq6tstGuq6OpuLm6r7SzwuSrqMPzrqyp0LC0vuuurrjRsrvR2aettt2io6TEnZifwpyXpNykn6/wqaCh37Gvt+axtMv1qa3a8rS6xuqytbbEsrO11ra4tMuzsbzxqKSjo6Ofj6OjmJ/TsKyz566sp7aio6Swmpyw0pmSremwrcrDurq/0sXQ3vC5wNXxnpm18qGWl52emqXMpaKlqaacmtyzs7fTtbe44bGxsritrq/CsK6/7LCss+mxs77isamt2KmlqdWprLHOqq+/58TKyM/CxNb2pqWm2Z6lqMWip6WooqPM8qadlJSjn5+zsK271bSzu8KvtcvwsLC3wbOtt/Glr7ren5mgz6GUo9KwrKnMtrSnl6u0yvOvsMHjtLjL8rnAydW9vt70sLXD8LCrrOGfp6i7pKGgya2mqMusp7zqsrG0v7W1yLm2tcvqr7C62q2vvumsqK7htbKs3Kqtut+nqrDjuLq+zbS5weCrrrLRsK215Z+Xk5qfmKrno6Gj0qqtweyipKXKsra13K+wt9OjoazNqKW14LCssMy5u8HXqaas356cpuykmqTkqZyTkqurucOvsMnqoaWmua2rsNavqZy0tLHFtrq2xuu5xNDfsLPC5KGovemZk5bBnpaNiaCZjpS0rK7Zs7O72K2yttKtsMDopKKq0rqxv823usTurqWlyaymrcmvrK7JrrCwzKaosay7vcPj0dLn86mqrsKtrtLsoqSopqikn6asrra2rq3H8rWxwvKxttDenZ+/s6mnxsmooaLXmpeTlZmam9OpnJuytrK77a23wt+ksLfmsrW/37W1waOvrL3ksKe92LGmsdOopaWyq6iou6ShsvCjp6WosLC83ra3tt23wM72tba94rK2zuqhoqO8p6eZqa6yw/Cws7jPsrO11bOzsMe0t9HXqK2vzLS0sL2xrK3rr62y0Kqnn62vsLzNrrC52aWmsN60ub/SoZ608amryfKmpKfJqaKs5b7BzeOqr8Pvp6Ws2KWdnMqnn5nDqau446Cop8WrsbjWurbC67CyutyztLzrr7W9uqWuw+uakpq4opqXoZyVjZGompTKsK6lnK6xx/SytLzQrLjH56u1zfC0tMGxuLGp57SrrO2sqb3urKyu2q2tqs+ip7nWw8PU88vNwM+wt8rMsbS706+ytMeys7/RusPd7rO+0+myuL7qp6fD9JyUj5mspaK/raKr7KKmoLCvq7/rtK6zw6etyvKkq7O/n6Km0K6rtvOss8jasq/H8quvud2poqKhrKu93KmmqMCdmqDZnp2cvKepp8CussbwtbbA3K+3w9SwrrLpr6jO4aKgyvGqrdH4rK6/4qytsMmpqrvkqa262qut0fGlqr7xqq277rSwyvCkpKjMtbe54K+569etsLTArq+zyqmoqMKgnanIpKGo3Kioq9Owtr/Ut77L3rq+2PWcl5CqnJ+m2a6ttMi0u8Peu77J7rzBzu+3uMnqp6Gdpqejko2gm6rlnZiZoaWdmaGdk5G+l5Sez6SfmqSpqcryrbG26bm/zNi+wM7vuLSqo7Kjxeqkop2upKenq6eqqMqho6fItrOyw8zI1vbG2ePutrrO8bzD0um+wdn2vcDI2rW91+6usLzor7G+4KWltvOWmZaonJyWrKeoq9q6u7jYsLjP4qyxvvGtrLXuo6ax16+pp96qpqrdq6ervaiqp7yioKCgqqijv62m4PKtqLjfnp6u5aalop2npKfJsLG70bG52PCnp77irKfL862qrrOppaOUqaarr6qppqGtqq/Trqqr6KqouPC1t7XRr6+zvbS6xuCzuMforrK7yra1tdC0uMOxr7LV6ququeujoqbUqJ+d7Kqbr+qqrMbpqqmmk7e6w9myt8PJqKvA76qotuqopay+tbrF6rS83t+3urXjurfH6KehqdWmnajUpZqZu62opLGkoJ+8pJ6j2Kans+6jqLzto6i54bO1uLG3wNHuuL3R5qyqpMmjnJ/Ao5+Skaektu6uq6y/s6/A9Ly82fW5tbvT1uLm8cTP4Pa3vNHurKqnx7mxqc+0sL7prLC+3ravq66sp6KsnKKoyKeuueGqrbneusDe7bC1wKOtrqvOpJ/GrbKov+2uqKvCp6SlwauvvNWwtbbVs7K2wKSh0PSzs7G5sbTI7Kymtd2tsL7mqK6mq7S4us2utNDsqK/A26ippKqtr6u/ra/B4rCysLC4u8Xaqq2wu7q7zc+6vsjqrq3H8qeot9ysqrbDsK7G06yutt2jobPXr62517OvxuOloqCroJq98qKjqtKvoK/frKWSk6WjrM+vsLC0xszZ8KqxwOSampbCm5qguKikqOioq62rqZ+ZsKSalLWknqjdpJWi1q2mmZqvqZyKraqt4LC0t9ytssbxpqi13q2trL+srrjVs7S+266tsNOopqzXoqCgtKacmLOqoabLsq24x7m3z/XIytryzNHW6t/m6O3AxdPaubvR6amqweKkoZyanJus4q6spcm0rqWXu8PF2rO1s9azucjbp6my6KuqteaxsrLOsKqv67WuzfWqqqndpqKt2qekq9Oqra7XpqGfxaGcpeyjnp25r6qglLKy1+eusLXEr7Gws6mts8Sxu8jfuLjT76yrs92qqKavrq2vtqqozu2kp6vSub3g7q+1wNKzuMXruby+y7C1udOyr7XBsqjE56iorMampLjyoJul46Sdmte0r6zsrqiu3qusrtSuqazdqqaftaWhnqumpsPzt7m53czU5PK+xMrwpqSqw5+WmZ+kop66pZ2lpqSjzc6ppKfWpp2gwaCboqurn67srKWr3aeop7qxuL/RtrnC2Kuqseeopai4qKeluKurrtW1sbXvsbCqxZyZma6YmZ/bq56n7a2qqtyzrKiowczY8cTL2vTDw9Dqsbasuaqmo72sr6yunZagvaKasuqpqq3KuLzB2b3I4dW/wr7zsrjS9qiqssOpqKnapaGglaGbos2uq6S2sq6tyq2rrbOosMDJra+83J2guOygmLT4mpWduqaioLWrs930rLO63q21weqpqtP2tLa22KemuuGlpcrsrqyz0Kuvveewr62jrq+856+yvdu7vsPct7m94bGvt+uusLLbpqeox6ypu+CnpK71pqSozKWcmtmim77trKilxamooJ6rsK6qvsPJ47a4vuOusLzcrK63562tp9e5v9qnvLnD2LCywu+kmZi4oJaRh5+Yk5+iosv1sKqnyLKtqc6fm6Xnq6Kr6a6rqb+uts3srrbJ5LW70/GxqbHEn52m46yomZ6gl6vjrqvLwbqwx/CmoKTHnJyl2Kmin8mmpKfMpainxK+2xvS6v8rfuKy76qGfsNenoZ60qKWenKypsO+vr8TvsK2x0rC2vcO1wenjraifq7Csr9aimKPPo56coaSly+ydn6XNp6iira2usc25s930rrPM8aKituilpaXHpaKer6mgmqWrrbXdpqqwv7W0veOytNrzpbG8zainy/CsprS8rKawsaqwy96rr6acury/17W22/exsdPusq+97a2qstyto6LMq66v0aasvPCurq/goqGy5qeoq9Klm6jRpJSWl6ygteyppqKvtrrF38TI1fK3v8fVr7TH8KijpLWppq7gqKWkrKqipreqorjjn5md4pqUosucmaLDqaXD7q6usbuytcHjtrS+6rKwvOatqqe+qa2svK6z1eCurKjApaay36efreitqJiSo52p3qimteyzsrDTqaXA952bob+em6DApaCzzqmurr6rr7jhwsLL6NPX2uSzr6fGpqGp5aynt9S+vNzsqay3vqepptuhoK/qqKHVwaWevfSup6zQq6Cn16uiusmlpq3DnaWp2KKlsNSkps/2nqGo2Z6el6mtqJmto6G456ilqtCxs7atrbbR7bCyvsyztMjtq67D3aKms9Wjp6qlsK6loqqr0PWppqWsvcTZ9LG1v+eopq3Lp6OkxbCvvOWopaKtr6uqwq2yu9Oxv+C2rqiw7bCnpeKrparJqZ2hm7atqayupLvhrbC/8Ki2x+yxvMbmt7u13bCux/OmpKGgmpin0Z+coMGdnJSzppuSo6KHldmhnZbNpJ+8+J6Vmsyspp2dt7vJ47a7wuCtr8LsqKWmyqikp8iusMy6qKir0qelqN6ro7zxt6jM9qigwa2opqq4qa68166yvNmhqLPkqam116ejm6Crq62uq63D4rOtzuDS3ePvs7W92Le4xPnBzOPLvsLd6bWzz+Wio7vwm6Kq6rGir7GtpKnErqygqLe4q7q3tdL2rq6mqp+jtOyXnJyetLPI7qOjsdGqpqm5qqeo0aOetN6xsMbnoaamyaWpruajp6mxtLrg96aprbikqMrnp6SeqK2nop2ztbGysrS3v6yuuNSowNTkr6+wyK+xrJ+qrMLsqqqpvaqkv/SytsvsoqmovKaoyN6ln5q4q6Obt6ylscyrp7rkoaCpuauopsmwusjzsrjO3LG0ud+mpqK2pKGcsJicosCoo6fEn5ufsKyov+Oxss/tp63F8aOau+KlnZektrG33MHE1Oy4ub3Mo6Ow1qeurrKuqqi5raqz7aahpu6ppaTasrKrsL2/zLKvq7zooJug5KukmaiutcXhqrG/5bOz2fizs8fpqaG97qamoqewptTWy9Xi7bfAyea4v8nsxsrS6rrCze6yr77kpZy216iipMGup523raWkxa6opLGstsfprK603aOlru+dmJvDpqey3rO20cW9wMLKqaepx6CgoLuinpaprKmfq6ijlsmppK3eqaurxK2lv+CqqNLxqKKrvbKxvt6wr6eTt7zI1bi60/S1tc/po6SuurOsxPatqbHZsrKwr7C2yO6rrKzIqq62r7GqtKukn6Cropy13aSkuOqqpbXktLPB5aOms+utqbLtsK6z17i1uMq3tbe/rKWiwZeVmraVkpOnn5yjzqqaquSusLHEr7bn2q2yutSysqWmq6K157eysci/vcDkrbCz2KCfmaGhnq3opqChwqalvPCipaWirKehsre7vdi2s8van5aUu6CclZesn52ts7rJ666zzOy2tLPHrqqoya6hx/WqpJ+jwcXIzdzj7fDCx9Hvs73h46eyxe+srrPMrbS8zrCtveOtsbSbqKPY65+gtteysbrfn6LD8Zueq9KurbLGqafG9KOmr9CvvNTJvb/H37S71vOtrsfvq6eo56Wjsd6ioKrnqqOo3q2rxO+cnKS0nZ+ct6WkpLO1wez5q6690cDC2vGusc/vrLC727Cry++yrbe3pqKdmbKzxuqzs7i/s7nQ8Kuuvt6opaO3sKqvzq6pvuqwtMPyqq/C8KurscCioqnJp6iqv6qqyO6moKLft7W746elrducobDjoZ+vt6Wg1++1rrXyqamw17O3xeDCy9Tct7TB66yvueSpra/IsLK657GyweGnpLDSpaiv4K6kqcSrqazNo6Wdp7KtqsesrMbrtr3I3KOnoKCjnrvvsqey3a2osuinoL3UsK/S8qiopKyinJ66naCo2amysOjBw7uuvb++1Z6en7efoKrep6SlvrGusc+usLbRsLS96K+u4velnMftr6qn06OgpLifnJearq/C4KOlrsekrLXXrrS/w7a8s6WtrdLoqKrD7aWrtuyjoqGanpyp2ZiSr/KjocLsmJebrqaortCopaPDsr3Q8q+zwti1ttverK7U8q60tLy1sKetpqO43qimq9u0t8zpq6686bavx9Wvqa7qs6+tv7Gzut+yusnwq7PD66+yr8mur8LxnJ+ct56dn6GjnpeQsa6w27asw/aqprTrpaex3aunwe+rp6vWq6elv7OzqqSwt7urvcC+uLS2va6rsLvkpKWsxa+svuKkqKrKrKvN8q+xzPW4u9TbsKmz5aimoK61r7TfwsrX7661xOeipLj2mp+pyaqhqM6yo7XrrrG8xK6vs8Csq7XOtLC90qSen66rsLXl2t3n7a+sw+Ooqrfuoae4866oq9Susrvmq7G906qsvaulpajZpqOpv6KpxPiup6/UtLvV5K62yuqqq7XPsLXJ5quus/Gmp7TOp52eoKWirbalp6Tbqqemt6Ckue6clavdopyRm6qkmJ6joZ6msK+3yMLFxrq0tq+xsbbE3K6ytbyqrbnQqrC0vKurs96mra++qqqvyaWopLGvrM3sq6rE9bCuuuyvrrDArbC/2a2xvtypqKStr62kpqmjsN+mnpWGp57JyLGiqtCwsKvZsLLE8q21zO+ts7fFqqrBxqqlor+1sK3is7bG562vrrywt77MpaCm2ayu3fOfnqfEpqiywKirq7e5xs+9sL7VsqeqteulqKK4rqqo8ry+xPWwr6nErK+w3aKjo6uxq6HJqqWknJufqMGjnqK9u77K3LnA1Ouyu8XWxMK96MnT1uu1t8bws7C1xKqmtM2ss7bkrKzS9qWnsuKln5yZpqG/2qSosbyqo6znsLPP9bm8vKa3ws7bu77FzLC31e2ioqGrpqO68KqmrM2rorbqrbDK7LCwwuqemZSamprD76KhnLCtqrS9r73U5bS5v8Wwqr/zoavY962yr9mtrayipJ3H5p6Zr+WoorrqnJqz7Kuxxtyxs77jr7CxsrK2tKukprTmr6y016yquuSwrqWepKOw5qKeos6lnpamoJjMpaOYjMupppywtq2r3bSxvfC6w9PcusHX4bOwpqmspJi1sq7D6ailu/GyrsDwqKa58aWgqdqtqMvto5ylyaCaob2joqHRtb7R76qzy96kpKXRoZ+bpqSjn9qtrbfZr66otammqc2krb3osLO7w7Grw/KfnaTHoqOqx8PM5O2uts7hq7jC9bu7uunJzt32tbXEtKqpt9Wuqq3NpKKbqq2ppKyjpLjrrqeluq6rscmnqsDvsrnG5Li/yOm1vsG4sbrE5rKw2fWno7XTpam06qKgqNmiorHqo56WmKSlp7ugn9TvpqOpvaqpoaqqqMLpqauqoLS+0eOvs975qa217Zmspa2uqqPSoZ/S8Z+hqNSfnaPRq6eeoaOnud2nqq2oubzN7KiltNauscHpq6yorrCtp9Omm5e7ppyWr6ylve6koKXLl5mn5qerwOqooqbYqqDBq7Oso5K8wszlr7a1x8HI1uuwqrDHnZu/76KdmcGjqs3qpqq/8KamqcmmoaCzpqOspqenrtCsqLDcsLTD7LW6vty3v8/woqCotKijp8Kpnp/QpaKt3qioysqlqa/fp6qwzrKws8qtrbXqpaa23aqksOizub3Ts7/e66mxq621u7/P3Ons9LG22/OsrLu3qKTL7qqluu2vq5qnsKK54aektt2qp6zDs7bB1K+71/Kns7u+sa6pt6etvemrqarJpqGWnaehtO6ioqLIoaDK8p6boMOinqHLpJ3C4Kylp8yuraqqtLXJ9K66xumsuLvLpa6zwqyprcCtrKqopaDPzKSho7Gqq7Hdsay0x7O2trWxu8rptcTh9Lu9vbuwtNLxqq2/5aOqrdCtrKbMqKax5KuhnKWlpKLQrq2sza2pzPOrsNL0q7TF2Kmmo62xq7jmrqirsrK1xOqvtbvwpqm46KOjsbekoaLRpqCcr52lqrulqb3xp6y50KmsrNCjpqa0rKfY6rSxv+O1s7fjr7PA5rKwwOypoZGeo56XmqSgnteqqqzgrqyuvLe7y+26v8jwtL3Tta6t0/OrqJ7PrKyz37K2vui1trrEy83b99Pa6fa4u8jqsrDR7K+tyuS0sLPSrbG75a6mo6OorMD2r7PB4LawtOqtu9nxqK3I8LSstOyppa7Ypaay36Sfmp6oqbDMpqmrw6Gfq9Oinp6ZqaSw062mqOCysM/3q62vv7K2xM2yvcbsu8HN3qqor9ienZuXrafE2a2ozvGpqaWrsLm37by/wLK0u8DRsrnc8q6ytsTGw9PwrbO/2aWinpugnpzCsrCsyrS2z+ewsbzzm5ql1aKilqapp6/dtrzDz7q8yt2nqrjarKKgrKyiodyup57Us7W886etwOmsn6Xbnp2746qklqaqq6/erKuy36+zwuWrsb3Uq6u76aamrc6rpbLno5y7866puvG0tLzStbK50a2mseKjnpqypqWi16asruG9vc3itLrD7be70O+uscLep6Cy9a6qoLGoqKzTuLvD58vFuLjW2uTRwb/Aybu6uOatrq3JsK+tvLS0uNywtMPdrbjB6KyxxvKrqazbq7C54quvsrarqMXprqKetLGmqNOlprLWsqqq3rS9yO6qqrnvqKi66auuut6rpqnBqKfB9rGuyeywt9Hnp6uz7KWpsuqko6jEq6idoLCj3PWtsbO4rrK33q21zPOttbzSs7zAz6241eq2s7nIt7HO8KypqdGhmqTnqqSgybu2uufAxNvnp6mmzZiXmayanJi+qKel07C0s+C8v8PQuLzE2KmirO6gobnioqGs2Ketp8+xssrttLPK452emY+ppbfjpaaouqmprd6rscfrsLbK6aWqt+6gmKTmoJ6duaakp6qjqK/ksbG94ba2tcC5tb/hqqemnqWnr+GvtcTdtr3L77m7wtO2urrIq6mjoqSgl8GrpqnRqaC27Li3tMa1tcnp0tzp+MDI3+6tsK+tnZ2nw6qmqsyus6/atLnD7qqttu6gq8ztpqarsaemrMmssrzatbu/1qm2yKWjp8HtqKqz1q2tyeutsLbKr6+tsLzE2fWxvM/voKGw16uor9CpqaCgrrTY7rCwsaSsr7bhq6XA66Wl0/SsnMnmsbGqrLa5v92ttMrYqrDC2qqy0fKnq7HLsK+qsra1sLmrq7Plrq2vsLKwqsWyusHjq6qdmbOxut2jmarkp6Ot1Kiiyei1utD3sLLI9Lu9yvSwrL/wqqDC3Z2ans2poKCzsrS1zLi7yNmtr8fAqai37KijpcyusLbsrbG63rG2xfCpoZ2opp6WkKibp6qkpLbjpqWmyK6nqtS0t8ztt7/Wz7OyseKtrKfOqqy48a+zwvW+wsDQqKiimaaem7efoaq7o5+pwqWfuvS2q6bAycnb8Nja3te3usHkp6+2z5+luOioqLvtra27866zrt6ysrC9qaypsK61t9KjoqrMqq241J+jqKKko8zQqaXB7KmouOSoqLDXqavC9KinuuXByMvdrbK925qmtdqmpqvNpKWiwKmmqsGqq7nRoqvM+aqnv+qrpqmfo53E7q6yva2xr7jTrLPT8qKnq7+nstL0qanE66+ko9irr7jop6ysvrC3wNSwt7zsqLG426KloammpKDFqJ+16rCnpc2ppqzVq6ahtLa4udaytMjst7awzK2iotuhpK7mnp+ozLWztca1vczluMLZ9qisttiuoqC0pqiq5rWxl4G0s7Gkqauz16ynq8ino6/Ps6uao6+rs9yoqK3SuL3N8bi8vtq4usSssK+z7LCzt+Gwp6/lt7nA6KepsLigl5OkoZah4Z6YnNyrqLrlta2s0MrL2PfP2NvysbK42q6zwfGop7TgpKes4LSxxvWyrbPBrLSuy6msvOStrLnfr6+/5ra0wN6upbO+pafP7KKf1+ysqLP1rrG1tbCyxua3ucPVwMPEr6Wmt7emp77Lqqi35rGqvuatoqe8rK2ks6ampqyprL/TrqfH9Jucmayoo5qtrrPA5aqyuMmvsbrGtb3K46+psuCtpKvosa6nrri9xeu6w9bqsrW/5KGirNynqKvWsKy98aCel6Kim67yoJik6J+dse6vqbTVtra+p6ipo7GgnKLYn5qavauoq960tbvyt7q94bO7yOaxsrnZraKw5aWbwd+uqqjDu7/O477B1OS1sK2ppaGhuKqmrNumqKLCqK6q2LK6vuO5wdPurrCsy6yqwuqtnpjCt66pyra4zeSos7XFl56mvqGeqsiioMTvrKimprKvwe+1sbLJyca8ua+ppKSjn5+2p6Sdo62psce0sbnVsrLN86WstsakqrSynJudwqShk8SqnrTwsqqqtqOZr+uwq7XTr6234KqrtNOutcLZtr3D4be41uaxqKG9r6vB5q6mxO+mo7Lxp6Ofqq6ryuuvr73ir7Lg3q+pqK2go6W1oqKjyK6twuKpsazHsrXD8bOxtditsKrAsay66bKxstqqra7Lp6enz7O41fGsqKivpqOepqmfp+iqpqrYpKCr5aaenbadm5m7pKKfzK6yvt2qr7/tpqepxqefo9Wmn5zBpqGfpqunpNuxsbzrrqiqv7Cey/CinKnSoJuUqLKxr6a5vcXSucHh7aitvOmlorPmoqCk16SkqdmlqbTjtr3Q36Gls9Gjnpy5nZWRrKOZk6Som5Sjq6rI56Kpye+uuNXDp6ex36qmpKC7vsHVzNDJ5tvZ6ua0r9btn5mpyaKdkp6sraXCr7fH6ry9v8ypp7jllp2w3ZSRp+Cjnpu8pZ2av6Kco9erqb3vrKqmsZ+tusqrs83opquy3Le20darq67ApqOr4qWjo8SmorvipaOkpqmnwfCenbbPpKSpqKeoq7ivrMDgq66xuqqopMCppqbTpqq27aOkwOqpobPoqqGeqa2vra2prsbnpKWqz62psdWpp8bmram83q2nseqoqZ+nrqbJ66ukstqtpqDOqKWaq6uordK4ucjktrq+17CyssmoqLfXq6m176WhxOqfm8frq6KUj6yfvNOuqJiYsKOn1qafmKmnoKfLt7C/7qm0xeigoaCsqajN9qqowdirqq7VqKedsq6uqb2jop+4qKa88KCbk5yknLLxo52Ula+nr9i2vOD4q6+u0K6xyOqtrbDWs7O85b6+0fDX2eLlrazP6qakmaiopbXbqqvW9Z6pv+ixtLvPr6PVpKKS0siqns/2pqKr3aCeqt+emqG8oJ2graqsueapp8LtsK2kv7Kuo6aspNT2op6x55+jte2inqLLqKOas6mrvterq8/0q6ensKaosb6in6Crp6ejxKyvtMeqpbr2qKWiy6Cly9uinJWdsKels7S2wdqussXio6yqvau0yu2prLbNqKfS+KmtvfGpq6O8paW+56GhpsetramftLCzv6ulw+q0r6Giubq04ay30vKytLrbqKzG6KOin6mpp67ZoZ6hvq2knqSxpqOrrqWj0KymnrCdnKzznZ6n4LGryPOrrbLJn6qz5qShtdWtpJ3Co6W4x6KlstOsp6Kip6Ct2KipvPCipKq+qZ/E7KShuuWtrr7curzCu7/Ez+Cwr7a4ra2xxLKyscvAw9r2ztPa3qusrcOioaS1pquxxaKq2/KkqLXmoaiy46SgkpKel+fvppOSn5+amrKgnaHNoKGo0a2ut96sr6/Tsa3RvLyz4vOsqr7Oq6KbvaOkxuqdoLzZoJ6euaOgueKqqq+6sqy0y7iyycOsqanTpKWnp6is1emopbrynZuq0qeloKSfo73hoJ+cpa6pvNuzr6W7tbrY6aqqwvCrsLXIsLLD46Kdqtimp7PWp6iltqmnnq2fobrWqauqtK2xwPGsra+/r6rV26eku7WvsNPzrrPO5KapqL+ho67Np6Or16inq9ajpaWktKzT7q+w1O2dmqPemqHA8KqepsimpaXMpaWmuqCbm5yinKOqpaSiramkq9Cenpq2p6jF7qiju/GppbPVrqve7qqgtLGnn8HHt7PH38DK1uW9xNTvt8HX9amrveCvqaGbztPb4Nbg4tezstLmra2qs7e5z8iwssjrrKrH5J+an6WkmqueopqcwKahn7qfmZSglZikyamuvd+tr7/brrfT17e6xry4sNHwqKfI86elo6eqqKTDnqCo0K+qvd6pqKKnsq22uK6pt9yqqK7gq6q5ta2isemjpqWZqabQtKegxPKiorTIp6irsbKwt8Kqqam6q6iz47ezsLOwq7TsqbPZ9Z2fsMSenpSYoZiUpqOkucqlpKuysau556uurbOoqbfppq3j2KesyvKmprGzoaq6vrG23O2yuMXAqqy3x6+wrLyqs9Hwp6mwva+40quwstHwqqmy8Kaprbuoo6C/pqieqq2mvt+kobqnqaHR5ausv+WkoLnxnZ6r2J6eq7aio7jmqKC15KmkoJuwqcvFqaSzpq2qs+y2t7ezsbK87a2vtcuno6HGr6G06b622e/AvrTHuLXe47q3zfi4tsvwsLSvr7K2r7empaGfoaCkzJ2XjJGZmpmsqKfQ86ekvOK1sbzorrKymaKqveGyr9D2rKy30bSwts2vrLPKopuUq6OivtmlpKCjqLTi1Kay3/aqp8PzqqXHw6mt1+2lp+H3sKfFwaunrayimJCgpJi58K+92e6ytLjjq7HL9K2zvNipoqCsq6aWnqmjutKfoqyupp3I3qOalqOcoMfppa6/76mrq76sp83nrKPE36aowqSiq9Xpqpyhn6ChvcWsrK7Msri+27K5yfSlprLTsKnY66+06vKlq+PYp6W316ixvsqkqKmrrq213ainzfCoo67Ts6qZp66qvuafoaOprKy25KOgt+uhn6S0pZyfmaqnlJKooK3RraKYoaigtdelo6bYr6ez666pp9Whn7b2np2s1KKfwNm/uMyn1tjf5Li73fGsr8bjs7O+8amqptqoq7vUoqWhyaKixdyhpaCqo6Pc2KaenKybnKnRop6w7KyqyPmqqLvvqqqz16qknKG1sa+vsa++1aipu+mbm6filJSw456Wm62moJ+Zpp+YmKymq9minaOso6auxLCroaWllcb2ppmz2bCn0fGosdLxlp7D8qSkqb+1stDhqqeloK6svpucotiso5iWnKKjrcWloaK8pKTN8qmloaeqrb70oaK04aSYmpannpyqqpiz4aKaoqOmo6CerKqvv7Cxud+sqr7rsKu8wbK24sGsrtnnpqOkt62oqaapq8Trqqqsr7a4weCzsrrIs6+2yKus2/WgnqngmJm40aaim5+rq8rlqam04LCp1OetqaGmtaK94qWin6GmocD1pqTD66Wen6OqoZawqqbV4aGbrdmrn5qbuL7k7dLa8vqutLi8rLTM3KyyxOOwsLHJqqetz6SsrLepqL3jrq2qpKymy+udoLfYmpm07quop7G2sLfLqaS+w6Ofm7aknZa6pqSlwLew4PO2ttTwp6jA8p6jxuebl5+1paPCraqbuMimnpmeo5qvzaWfopeopM6ymJSBs6qfruCorcrxmqewwKCftNKfp67Am6jn+rOtrLuvnY2gpKDb1Z+Top2qpaq2pKCl6KeinLqimrDsqqaknJ+nzeqdnbC+opubnqmnp+KkpbfmqKOnvrGwveiysK+9s7DG86qq26yorsypqqm91K6swOi3ur/SqK3E57a2u722u8PUwMHm6LCy2eiorMm7pKjK9p+jn6yhoLfOqKKZkq2spr6ztsSfu66rnK6fvM2fotr1qKS98auqvumpqL/XrKqrnaqSsNulnYyaq5+oxLetopzj6fDowMDB1aervvCloqjKra+43rG0tbmysKesqqqkvKywvOmiqrbVoqPN76+trc64uL3WtrOvtKqnpp2pnb/OpJ654pqhr8ilqLP1trW+57W2yLq2t7vTp6Kaq56cwuyppKjUqaGly6Ku4feXnMDkmrbO4ZWSkIqwopm+sqqx7rO+zbOtqZqQopiEnp2WvMCjquimsLbu1K6wx/Wfn8zrl5m486ShnqKmnZPMqKmfs6Oforimnpqgq6LGo6Camr2trKG5rrCzzrWx2PCyrrbJqaO+7Kmcss6poZWoq6iaoKelyKGyrbDet73L36+vw/S1tcztvsDc2LvP1bu3udvZs7K706Omx+Olpb/aq6uvtq2rv++qqJWfsam52ri42OWzu+nmrq7Ny6OlnKirp5y9qKWYkKGi4bClmLOippCTlbSoveLNy+n62eHez8TI7/mzr66iqaCWoq2qwui1sayxtbLO16qwuuywutvyq667yqysuNe+wLzbvMHA4bKwsq+1ssHPtavR87Suvemno7DjsbHA8K2wo7qztc3uqKrV8LOtzcKxqL3HubTFyKmk1fWiss7rnJ+imqmnt+ynk7bws6CexrCtqc65ud36xM7IrKSgutCklZWmpcDt16quwOCurMG8pKba6aGmteSrqbDooZ+u06mrq7qoqtbptLW+47i06/OuqbW1ravK7bi1tsK3uMnzrq3P4bm2qqetocTdqJmlsbq5uqytqaS2qam45bq54Pi3vtb3tb3i+bm+4um1sM2ytLSxwry5tberra60s7i83LGxyfOxreHzsK7Lzbmq5Oa2v+HOucLTsaywsauws9LktrSuobi1v96lprbpp5bU5rOz7viyqr6mwb/A0+Lq7eTY2+nkvrrN4r23vNHOw+f2xL3C0dHU6vjJ0Nvnyc/Y29HY4+7N0e74xcrV5MvJzevMydf0y8fg9dHQ0s/KycTfxsK1t8PBzPPKy8POua7D1b2yxOrLvNru0MfQ8c7T2vq0ssbbytPf7sjI1a/Kx7me6PDu6sXDt8S5ubHf0tHe3NbdxtmzvOH2ubfM+NLc3+fO6ff5wMHAncXEz7jW0tzhx8HT5LGyw+S6trepzMzp9MbF18DW0O32zcnc8c3G1OvJz9Xbur3K0c/M2MrZ1O/0x7C5tM/V57vT2O3evcHe+tDMx87Q0NHhzM/a7c3Py93AvM3hydTltMbN8NzW1erjwb24w9fX2PXHx9r6ysnVvcK9573b3uTf1NriydDZ6evGzNTZ0dvr99zg7PnJ0uHQxcnd9dff4a25t62oytDe6N/j5t0=";import*as xo from"../vendor/three.module.min.js";var Ro=ft(824913),dn=ft(732409),Ea=4.5,fs=(e,t=3)=>new xo.Float32BufferAttribute(e,t);function Oo({veil:e=!1,coarse:t=!1,tips:o=!1,hairs:n=!1,loose:r=!1,down:i=!1,hand:d=!1,light:h=!1,inPlay:f=!1,middle:u=!1,foundation:x=null}={}){let p=M=>x?Array.from(x.getAttribute(M).array):[],a=p("position"),s=p("normal"),l=p("info"),k=x?Array.from(x.index.array):[],z=t?0:d?1.944:r?.684:o?.559:Ea,g=e?5:d?7:r?i?10:6:o?7:u?6:t||h?5:f?6:8,c=e?u?6:9:d?21:r?i?21:11:o?9:u?11:t?6:h?29:f?34:92,v=d?11.17:r?4.12:o?4.36:18.7,b=-z*Ee,O=!o&&!r&&!t,L=r&&!d,m=O?.462:L?.397:.381,y=O?.618:L?.668:.651,W=O?.771:L?.827:.849,D=(M,U,F,T,H,Z,X)=>{let G=b*(O&&!n?We(1,M):M)+Ge*F,j=ee(G),$=-K(G),ae=ee(U),R=K(U),re=t?0:m,B=t?1:y,ie=t?1:W,fe=(re+B*ae)*T,ce=ie*R*T;a.push(j*fe+$*ce,M,$*fe-j*ce);let Q=b*(R*((ie-B*B/ie)*ae-re*B/ie))/v,E=Mt(1-H*H)/Mt(1+Q*Q);s.push(E*(ae*j+R*$*B/ie),H||E*Q,E*(ae*$-R*j*B/ie)),l.push(Z,X,0,F)};if(n)if(i&&r){let M=ft(770417);for(let U=0;U<229;U++){let F=a.length/3,T=U%2,H=M(0,Ee),Z=M(-1.243,1.243),X=M(.364,.983),G=M(.018,.071),j=U>=137,$=j?26:31,ae=U%7===1,R=j?M(.037,.134):ae?M(.234,.459):M(.048,.263),re=U%4<2?1:-1,B=j?re>0?.958:.042:M(-.002,.998-R),ie=j?M(.14,.496):M(.111,ae?.351:.518),fe=M(-2.1,2.1),ce=M(1.37,2.945)*Ee;for(let Q=0;Q<=$;Q++){let E=Q/$,J=K(E*Ge),ne=K(ce*E+H),_=J*(ne*G+.034*ee(ce*1.67*E+H)),te=fe+Z*(E*(j?.574:.21)+_),me=B+(j?re:1)*R*E+_*.054,ze=(j?.894:.978)+ie*(j?E:J)+_,ge=j?.841-.484*E:.568+.294*J;D(me,te,T,ze,0,X*ge,K(H)),l[l.length-1]=2+T,Q&&k.push(F+Q-1,F+Q)}}for(let U of[-1,1])for(let F=0;F<15;F++){let T=F*2.39996+U*.491,H=M(.333,.928),Z=T+M(-1.461,1.461),X=M(-2.41,2.415),G=M(.103,.392),j=M(.257,.412),$=.391*M(.459,1.116),ae=M(0,Ee);for(let R=0;R<10;R++){let re=a.length/3,B=12,ie=R===0,fe=M(.062,.172),ce=M(.352,.995),Q=M(0,Ee),E=M(-.985,.875),J=M(.51,.975)*.105,ne=M(-.182,.182)+T,_=H+M(-.115,.076),te=ie?$*1.513:$*M(.738,1.242),me=M(1.955,3.431)*Ee;for(let ze=0;ze<=B;ze++){let ge=ze/B,Ce=K(ge*Ge),Oe=Z+X*ge,be=ge*(1.75-ge),C=J*Ce*(.571*K(me*ge+Q)+.513*K(25*ge+ae)+.51*ee(9*ge+ae)),P=be*G+.153*Ce*K(8*ge+ae)+C,q=U>0?1:0,N=_*ee(ne)+P*ee(Oe)+C+ge*fe*ee(Q+ge*2),he=q+U*(ge*(j+te)-j+.047*Ce*K(8*ge+ae)+C)*.159,ue=_*K(ne)+P*K(Oe)-C*.834+ge*fe*K(Q+ge*2);a.push(N,he,ue),s.push(ee(Oe)*ge,U*(1-ge),K(Oe)*ge),l.push(ce*(.591+.497*Ce)*(1-.336*ge),E,0,4),ze&&k.push(re+ze-1,re+ze)}}}}else if(!o&&!r){let M=ft(u?314717:i?871647:195277),U=u?h?6:14:h?19:i?126:f?32:108;for(let H=0;H<U;H++){let Z=H%2,X=H<U*.149,G=H>U*(u?.724:.703),j=a.length/3,$=M(0,Ee),ae=M(-1.743,1.743),R=G?M(.011,.096):M(.031,.128),re=X?M(.852,.933):M(.023,.957),B=X?1-re+(i?.009:.013):G?We(1-re,M(.058,u?.2197:f?.127:.195)):We(1-re,M(.041,u?.173:f?.088:.147)),ie=i?G?M(.062,.199):M(.095,.444):G?M(.059,.289):M(.238,u?1.183:f?.866:.944),fe=M(.4,2.7),ce=M(f?1.114:2.3,f?2.211:3.8)*Ee,Q=u?6:i?G?23:16:f?h?4:G?10:6:28;for(let E=0;E<=Q;E++){let J=E/Q,ne=re+B*J,_=K(J*Ge),te=R*_*(f?.392:1.149),me=.938+ie*_+.071*K(J*7+$)+te*(ee(J*ce+$)+.38*ee(J*ce*1.716+$)),ze=ae+(G?J*.753:_*(.24*ee(J*fe*Ge+$)+te*1.63*ee(J*ce+$)));D(ne,ze,Z,me,0,.157+_*.825,K($)),l[l.length-2]=1.194*te*(K(J*ce+$)+.532*K(J*29+$)),E&&k.push(j+E-1,j+E)}}if(i){let H=ft(714886);for(let Z=0;Z<16;Z++){let X=Z*2.39996,G=H(.189,.846),j=X+H(-1.36,1.36),$=H(-2.56,1.59),ae=H(.164,.509),R=H(.768,1.02)*1.189,re=H(0,Ee),B=H(-.728,.584),ie=H(.034,.096),fe=H(9,20);for(let ce=0;ce<7;ce++){let Q=a.length/3,E=13,J=H(0,Ee),ne=ce===0,_=H(.086,.207),te=X+H(-.236,.236),me=G+H(-.096,.163),ze=H(.086,.247),ge=H(.056,.124),Ce=R*(ne?1.322:H(.633,1.171)),Oe=le(B+H(-.546,.646),-.974,.977),be=H(.447,.914);for(let C=0;C<=E;C++){let P=C/E,q=P*(1.827-P),N=K(P*Ge),he=j+$*P,ue=J+P*fe,V=N*(ie*K(P*23+re)+ge*ee(ue)+.022*ee(2*ue+J)),I=q*ae+.143*N*K(P*8+re)+V,se=ee(te)*me+ee(he)*I+P*_*ee(J+P*2.66)+V,A=K(te)*me+K(he)*I+P*_*K(J+P*2.66)-V*.757;a.push(se,1,A),s.push(ee(he)*P,1-P,K(he)*P),l.push(be*(.762+.376*N-.411*P),Oe,P*(ze+Ce)-ze+V,0),C&&k.push(Q+C-1,Q+C)}}}for(let Z=3;Z<l.length;Z+=4)l[Z]+=2}let F=u?2:h?6:i?0:f?11:74,T=f?6:21;for(let H=0;H<F;H++){let Z=M(0,Ee),X=M(.041,.89),G=M(.718,1.45),j=ee(Z)*X,$=K(Z)*X,ae=Z+M(-1.06,1.06),R=M(0,Ee),re=M(-2.72,1.95),B=a.length/3,ie=M(1.9,3.23)*Ee;for(let fe=0;fe<=T;fe++){let ce=fe/T,Q=K(ce*Ge),E=ce*re+ae,J=Q*(.078*K(ce*ie+R)+.04*ee(ce*28+R)),ne=ce*(.463*G+.268*Q)+J;a.push(j+ee(E)*ne,1,$+K(E)*ne),s.push(ee(E)*ce,1-ce,K(E)*ce),l.push((.458+.441*Q)*(1-.575*ce),K(R),-.167+ce*G+Q*.392+J,0),fe&&k.push(B+fe-1,B+fe)}}}else{let M=f&&r&&!d,U=d?55:r?21:46;for(let F=0;F<U;F++){let T=F%2,H=F<U*.293,Z=F>U*.67,X=a.length/3,G=Ro(0,Ee),j=Ro(-1.738,1.738),$=Ro(.126,Z?.421:o?.536:d?.691:.517),ae=H?Ro(.72,.98):Ro(.021,.872),R=H?1-ae+(o?Ro(.033,.102):Ro(.026,.083)):Z?We(1.01-ae,Ro(.169,.359)):We(r&&!d?1.036-ae:2,Ro(.092,.259)),re=M?4:d?9:r?7:11;for(let B=0;B<=re;B++){let ie=M?Qt(B*7/re)/7:B/re,fe=ae+R*ie,ce=K(ie*Ge),Q=.994+$*ce+.058*K(ie*9+G)+.031*K(ie*16+G*.67),E=j+(Z?ie*.348:.332*K(ie*4+G)+.189*K(8.3*ie+G));D(fe,E,T,Q,0,.14+ce*.86,K(G)),B&&k.push(X+B-1,X+B)}}if(o){let F=ft(372656);for(let T=0;T<30;T++){let H=a.length/3,Z=T*2.39996+F(-.53,.53),X=F(.037,.216),G=F(.226,.519),j=F(0,Ee),$=F(.24,.747),ae=F(-.57,.57),R=F(-.8,.59);for(let re=0;re<=7;re++){let B=re/7,ie=K(B*Ge),fe=.051*K(j+12*B),ce=X+(G-X)*B+ie*fe,Q=.874+$*ie+.11*K(j+B*12)+fe,E=Z+ae*B+ie*(.11*ee(13*B+j)+fe);a.push(Q*ee(E),ce,Q*K(E)),s.push(ee(E),.39,K(E)),l.push(.13+ie*1.014,R,0,0),re&&k.push(H+re-1,H+re)}}}if(o||r){let F=o?72:d?48:22,T=M?3:o?11:d?8:4;for(let H=0;H<F;H++){let Z=dn(0,Ee),X=.822*Mt(dn()),G=ee(Z)*X,j=K(Z)*X,$=Z+dn(-1.38,1.38),ae=r&&H%2?-1:1,R=ae<0?0:1,re=dn(.322,o?.995:1.223),B=dn(-.323,.312),ie=dn(-1.4,1.412),fe=dn(0,Ee),ce=a.length/3;for(let Q=0;Q<=T;Q++){let E=M?Qt(Q*4/T)/4:Q/T,J=K(E*Ge),ne=$+ie*E,_=o?re*E*.496+B*J+.072*K(9.92*E+fe)*J:re*E*.389+B*J+.063*K(12*E+fe),te=R+ae*(o?-.016+E*.211*re+.044*J-.024*E*E+.012*K(E*10.77+fe)*J:d?-.009+E*.131*re+.026*J-.018*E*E:-.047+E*.159*re+.042*J-.039*E*E);a.push(G+ee(ne)*_,te,j+K(ne)*_),s.push(ee(ne)*E,ae*(1-E),K(ne)*E),l.push((.511+.451*J)*(1-.501*E),K(fe),0,0),Q&&k.push(ce+Q-1,ce+Q)}}}}else for(let M=0;M<(t?1:2);M++){let U=a.length/3,F=r?2:0,T=Math.acos(-m/y),H=t?g:g+1;for(let Z=-F;Z<=c+2;Z++){let X=Z<0||Z>c,G=le(Z/c),j=L?1-.076*S(.898,1,G)-.047*S(.904,1,1-G):1-.031*S(.89,1,G),$=X?Z===-1||Z===c+1?o?.886:r&&!d?.776:.759:.001:j,ae=X?(Z>0?1:-1)*($>.1?o?.117:d?.082:r?.081:.382:o?.221:d?.128:r?.13:.606)/v:0;for(let R=0;R<H;R++){let re=t?Ee*R/g:T*(2*R/g-1);if(D(G+ae,re,M,$,X?Math.sign(Z)*($>.1?.73:1):0,ee(re),K(re)),Z<=c+1&&R<g){let B=U+(Z+F)*H+R,ie=U+(Z+F)*H+(R+1)%H;b<0?k.push(B,ie,ie+H,B,ie+H,B+H):k.push(B,ie,B+H,B+H,ie,ie+H)}}}}let w=new xo.InstancedBufferGeometry;return w.setAttribute("position",fs(a)),w.setAttribute("normal",fs(s)),w.setAttribute("info",fs(l,4)),w.setIndex(k),w}function Qa(){let e=[],t=[],o=[];for(let i=0;i<6;i++)for(let d=-1;d<=1;d++){e.push(d,We(1,i*.2),d===0?1:.03),t.push(0,0,0,0);let h=3*i+d+1;i<5&&d<1&&o.push(h,h+1,h+3,h+3,h+1,h+4)}let n=e.length/3;e.push(0,1,0),t.push(0,0,.59,0),o.push(n-3,n-2,n,n-2,n-1,n);let r=new xo.InstancedBufferGeometry;return r.setAttribute("position",fs(e)),r.setAttribute("info",fs(t,4)),r.setIndex(o),r}var z1=`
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
    float height=1.-lift*${Cn};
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
    vWool=vec4(turn,t*${Ea.toFixed(1)},info.w);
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
`,_a=(e={})=>`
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
${Zn}
${Ts}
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
    ${e.lint||""}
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
      ${e.bundle||""}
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
  ${e.bevel||""}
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
    ${e.yarn||"result=base;"}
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
    ${e.shear||""};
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
  ${e.offcut||""}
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
  ${e.tip||""}
  coverage(alpha);
  gl_FragColor=vec4(grade(result),alpha);
}
`,k1=_a();function Mn(e,t={},o=!1,n=o){let r=e.uStudio.swatch,i=t.LOOSE?4:t.TIP?3:t.MID?2:t.FAR?1:0,d=o?n?{CAST:1,ARCH:1}:{CAST:1}:{},h=!!t.HAIR,f=!!t.VEIL;return r||(d.STRAND=i,d.HAIR_MODE=String(h),d.VEIL_MODE=String(f)),new xo.ShaderMaterial({uniforms:{...e,uPly:{value:i},uFlyaways:{value:h},uVeil:{value:f}},defines:d,vertexShader:z1,fragmentShader:o?"void main(){gl_FragColor=vec4(1.);}":r?_a(r):k1,alphaToCoverage:!o&&!h&&!f&&(i!==1||e.uStudio.value===1),blending:h||f?xo.NormalBlending:xo.NoBlending,transparent:h||f,depthWrite:!(h||f)})}import*as gt from"../vendor/three.module.min.js";var Wr=e=>({value:e}),Lr=`
uniform sampler2D uCut,uAge;
uniform vec2 uLawnSize;
uniform vec2 uFeet;
${Zs}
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
${Zn}
${Ts}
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
`,S1=`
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
`,K1=`
varying vec3 vP;
uniform vec4 uSatin,uDent;
uniform sampler2D uWeft,uDown;
${jt}
${Lr}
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
`;function W1(e,t){let o=ft(642),n=[],r=0,i=t?5:4,d=t?46:43,h=t?11:8,f=[],u=[],x=[],p=(g,c,v,b,O,L,m,y,W,D,w)=>{let M=f.length/3,U=r++%i===0?u:n;for(let F=0;F<=D;F++){let T=F/D,H=K(T*Math.PI),Z=T*y*(t?1:1.16)+m,X=b*(t?1:.79)*(T-.5)+H*O*(t?.603:.779)*K(Z),G=t?O*(ee(Z)-.5):O*(.882*(ee(Z)-.5)+H*.238*K(3.7*Z));f.push(g+X*ee(v)-G*K(v),-4e-4+L*(H+.16*K(Z))+83e-5*T,c+X*K(v)+G*ee(v)),x.push(W+w*H*(t?1:.981)+.089*K(T*16.35+m)),F&&U.push(M+F-1,M+F)}};for(let g=0;g<d;g++){let c=o(-.089,.089),v=o(-.089,.089),b=o(-.693,.693)+(g%3?0:o(-1.76,1.76)),O=g<9?2:1;for(let L=0;L<O;L++){let m=r%i===0,y=o(-.243,.314)+(m?.184:.052)-(t?0:.017),W=o(.0041,.0113)*(m?1.262:1)*(t?1:1.113),D=b+o(-.225,.225);p(c+o(-.005,.005),v+o(-.006,.006),D,m?o(.022,.057):o(.018,.043),o(.0018,.0073),W,o(0,Ee),o(4.812,8.9),y,h,o(.096,.233))}}let a=new gt.Float32BufferAttribute(f,3),s=new gt.Float32BufferAttribute(x,1),l=new gt.ShaderMaterial({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      ${Lr}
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
      ${Lr}
      void main(){
        float castShadow=contact(vWorld,vec3(0.,1.,0.));
        float level=uStudio>.5?.486:.5046;
        vec3 curl=vDye*(.876+.589*castShadow);
        if(uStudio<.5)curl=vDye*(.876+.436*castShadow)+vec3(1.,.886,.491)*.084*castShadow;
        gl_FragColor=vec4(curl*(1.-.199*uDusk)*(1.-compression(vWorld.xz)),level*opacity);
      }
    `}),k=new gt.Group,z=[u,n].map((g,c)=>{let v=new gt.InstancedBufferGeometry,b=new gt.InstancedBufferAttribute(new Float32Array(1600*4),4),O=new gt.InstancedBufferAttribute(new Float32Array(1600),1);b.setUsage(gt.DynamicDrawUsage),O.setUsage(gt.DynamicDrawUsage),v.setAttribute("position",a),v.setAttribute("shade",s),v.setIndex(g),v.instanceCount=0,v.setAttribute("tuft",b),v.setAttribute("reach",O);let L=new gt.LineSegments(v,l);return L.frustumCulled=!1,L.renderOrder=1,k.add(L),{geo:v,batch:b,gain:O,object:L,full:t?c?1.081:2.072:c?1.31:2.18,fall:t?c?2.39:3.869:c?2.87:3.913}});return{mesh:k,layers:z}}function $a(e,t,o,n=!1){let r=n?2:to,i=n?2:Ut,d=t.cols*t.rows,h=new Float32Array(d).fill(-200),f=new Float32Array(d),u=new Uint8Array(d*4),x=new Uint16Array(d),p=0,a=$=>{let ae=new gt.DataTexture($,t.cols,t.rows,gt.RGBAFormat);return ae.magFilter=ae.minFilter=gt.LinearFilter,ae.needsUpdate=!0,ae},s=a(t.mask),l=a(u);Object.assign(o,{uCut:Wr(s),uAge:Wr(l),uLawnSize:Wr(new gt.Vector2(.04*t.cols,.04*t.rows))});let k=new gt.PlaneGeometry(r,i,Qt(r*19),Qt(i*19));k.rotateX(-Math.PI/2);let z=ft(5492),g=k.attributes.position;for(let $=0;$<g.count;$++)g.setY($,z(-98e-5,.00113));let c=new gt.Mesh(k,new gt.ShaderMaterial({uniforms:o,vertexShader:S1,fragmentShader:K1}));c.renderOrder=9;let{mesh:v,layers:b}=W1(o,n),O=new gt.Group;O.add(c,v),e.scene.add(O);let L=[];for(let $=-r*.5+.09;$<r*.5;$+=.18)for(let ae=-i*.5+.09;ae<i*.5;ae+=.18){let R=z(-.432,.432)+(z()>.5?0:Math.PI)-(n?.586:z()>.41?1.942:1.291);L.push(n?[$,ae,ee(R),K(R)]:[$+z(-.032,.032),ae+z(-.028,.028),ee(R),K(R)])}let m=new Float32Array(d),y=new Uint32Array(d),W=0,D=-1;function w($,ae,R,re){if(re<.001)return;let B=($+Ht)*25-.5,ie=(ae+Rt)*25-.5,fe=25*R,ce=We(t.cols-1,Ae(B+fe)),Q=We(t.rows-1,Ae(ie+fe));for(let E=pe(0,Math.ceil(ie-fe));E<=Q;E++){let J=(E-ie)*(E-ie);for(let ne=pe(0,Math.ceil(B-fe));ne<=ce;ne++){let _=E*t.cols+ne;if(!t.mask[_*4])continue;let te=re*(1-S(.083,1,((ne-B)*(ne-B)+J)/(fe*fe)));te<=m[_]||(m[_]||(y[W++]=_),m[_]=te)}}}function M($){if(n||$<=D)return;let ae=$-D;D=$;let R=Math.exp(-ae*6.873),re=0,B=!1;for(let ce=0;ce<p;ce++){let Q=x[ce],E=Qt(255*S(0,.08,$-h[Q]));E!==u[Q*4+3]&&(u[Q*4+3]=E,B=!0),E<255&&(x[re++]=Q)}p=re,re=0;for(let ce=0;ce<W;ce++){let Q=y[ce],E=m[Q]*R;E<=.012?(m[Q]=0,u[Q*4+2]=0,B=!0):(m[Q]=E,y[re++]=Q)}W=re;let ie=o.uBar.value;for(let ce of[-1,1])for(let Q of[-Wt.back,Wt.front])w(ie.x+Q*ie.z+.283*ce*ie.w,ie.y+Q*ie.w-.283*ce*ie.z,.069,.786);let fe=o.uSole.value;for(let ce=0;ce<4;ce+=2){let Q=fe[ce],E=fe[ce+1];for(let J=0;J<4;J++){let ne=J/3,_=Q.y+(E.y-Q.y)*ne;w(Q.x+(E.x-Q.x)*ne,Q.z+(E.z-Q.z)*ne,.122,1-S(.004,.039,_))}}for(let ce=0;ce<W;ce++){let Q=y[ce],E=Q*4+2,J=Qt(m[Q]*255);J!==u[E]&&(u[E]=J,B=!0)}B&&(l.needsUpdate=!0)}let U=new Uint8Array(d),F=new Uint16Array(d),T=[],H=0;n||(t.onLay=$=>{U[$]||(U[$]=1,F[H++]=$)});function Z($,ae,R=!1){let re=!1,B=[];for(let fe=0;fe<(n?d:H);fe++){let ce=n?fe:F[fe],Q=4*ce;if(U[ce]=0,!t.mask[Q])continue;let E=t.mask[Q+2]-127.5,J=t.mask[Q+3]-127.5,ne=(Math.abs(E)>Math.abs(J)?E:J)<0?255:0;if(h[ce]<-160)h[ce]=$,n||(x[p++]=ce),ae&&ae(ce);else if(u[Q+1]===ne)continue;f[ce]=$,u[Q+1]=ne,n&&(u[Q+3]=255),B.push(ce),re=!0}H=0,B.length&&T.push({lit:B,at:f[B[0]],last:-1,finishing:R});let ie=0;for(let fe of T){let ce=fe.finishing?.296:10,Q=(1-S(0,ce,$-fe.at))*(fe.finishing?.78:1),E=Qt(255*Q*(.136+.864*Q));if(E!==fe.last){for(let J of fe.lit)f[J]===fe.at&&(u[4*J]=E);fe.last=E,re=!0}$-fe.at<ce+.1&&(T[ie++]=fe)}T.length=ie,re&&(l.needsUpdate=!0,s.needsUpdate=!0)}function X(){H=0,U.fill(0),T.length=0,p=0,h.fill(-200),f.fill(0),u.fill(0),m.fill(0),D=-1,W=0,l.needsUpdate=s.needsUpdate=!0}let G=new gt.Vector3;function j($,ae){let R=$.position,re=n?2.72:le((e.scale||802)/896,.673,1.39),B=1/(re*re),ie=R.y*R.y*.33;for(let fe of b)fe.geo.instanceCount=0;for(let[fe,ce,Q,E]of L){let J=((fe-R.x)**2+(ce-R.z)**2+ie)*B;if(J>19.697||!t.isCut(fe,ce))continue;G.set(fe,0,ce);let ne=!0;for(let te of ae.planes)if(te.distanceToPoint(G)<-.19){ne=!1;break}if(!ne)continue;let _=Math.sqrt(J);for(let{geo:te,batch:me,gain:ze,full:ge,fall:Ce}of b){if(_>=Ce)continue;let Oe=te.instanceCount++;me.setXYZW(Oe,fe,ce,Q,E),ze.setX(Oe,1-S(ge,Ce,_))}}for(let{geo:fe,batch:ce,gain:Q,object:E}of b){let J=fe.instanceCount;E.visible=J>0,J&&(ce.clearUpdateRanges(),ce.addUpdateRange(0,J*4),ce.needsUpdate=!0,Q.clearUpdateRanges(),Q.addUpdateRange(0,J),Q.needsUpdate=!0)}}return{group:O,surface:c,mesh:v,reset:X,refresh:Z,wisps:j,times:h,pressure:M}}import*as dt from"../vendor/three.module.min.js";import{Vector3 as ei}from"../vendor/three.module.min.js";function ti(){let e,t,o,n,r,i,d,h,f,u,x,p,a,s,l,k,z=new Float64Array(4),g,c,v,b,O,L,m=!1;function y(){o=void 0,m=!1}function W(J,ne,_,te=0){k=.036*te,n=J.x-e,r=J.z-t,i=Qe(ne-o),e=J.x,t=J.z,o=ne,_>0&&n*n+r*r<.06&&qe(i)<.5||(n=r=i=0);let me=_>0?1/_:0;x=n*me,p=r*me,a=i*me}function D(J){let ne=o+i*(J-1);if(f=K(ne),u=ee(ne),d=e+n*(J-1),h=t+r*(J-1),s=x*u-p*f,l=x*f+p*u,m=Rs(d,h,f,u,z),m){let{heave:_,rake:te,bank:me}=Fs(z);O=_,c=K(te),g=ee(te),b=K(me),v=ee(me),L=_+.106*(g*v-1)+.242*c}}let w,M,U,F,T,H,Z;function X(J,ne,_,te,me,ze,ge=0,Ce=0){J>=w||(w=J,M=ne,U=_,F=te,T=s+a*ze,H=ge,Z=l-a*me+Ce)}function G(J,ne,_,te,me,ze,ge,Ce,Oe,be=0){let C=qe(qe(J)-be)-te,P=qe(ne-Ce)-me,q=qe(_-Oe)-ze,N=pe(C,P,q);if(N>=w)return;let he=(J<0?-1:1)*(qe(J)<be?-1:1),ue=ne<Ce?-1:1,V=_<Oe?-1:1,I=pe(C+ge,0),se=pe(P+ge,0),A=pe(q+ge,0);if(I*se+se*A+A*I>0){let oe=Mt(I*I+se*se+A*A);X(oe-ge,he*I/oe,ue*se/oe,V*A/oe,J,_)}else X(N,N===C?he:0,N===P?ue:0,N===q?V:0,J,_)}function j(J,ne,_,te,me,ze){let ge=pe(te-ne,ne-me),Ce=Mt(J*J+_*_),Oe=Ce-ze,be=pe(ge,Oe);if(be>=w)return;let C=Ce>1e-5?1/Ce:1,P=ne*2<te+me?-1:1,q=pe(0,Oe+.008),N=pe(0,ge+.008);if(q*N>0){let he=Mt(q*q+N*N);X(he-.008,q*J*C/he,N*P/he,q*_*C/he,J,_)}else be===ge?X(be,0,P,0,J,_):X(be,J*C,0,_*C,J,_)}function $(J,ne,_){let te=qe(J),me=te-We(.202,te),ze=ne-.7,ge=_+.72,Ce=te>.106?.054:.03,Oe=Mt(me*me+ze*ze+ge*ge);Oe-Ce<w&&Oe>0&&X(Oe-Ce,Math.sign(J)*me/Oe,ze/Oe,ge/Oe,J,_);let be=We(1,pe(0,((ne-.25)*.444-(_+.235)*.477)/.424665));me=te-(.221+.01*K(3.142*be)-.006*be),ze=ne-.25-.444*be,ge=_+.235+.477*be,Oe=Mt(me*me+ze*ze+ge*ge),Oe>0&&X(Oe-.023,Math.sign(J)*me/Oe,ze/Oe,ge/Oe,J,_)}function ae(J,ne,_){if(!(ne>.511)){if(_<-.123&&_>-.383&&ne>.115&&ne<.363&&qe(J)>.129&&(G(J,ne,_,.033,.067,.047,.017,.238,-.236,.219),G(J,ne,_,.021,.032,.031,.017,.269,-.242,.251)),ne>.169&&(j(J,ne,_,.21,.437,.186),ne>.386&&j(J,ne,_,.413,.476,.089)),_<-.244&&ne<.453){if(ne>.324&&qe(J)<.114){let te=qe(J)-.012,me=pe(0,ne-.354),ze=_+.432,ge=Mt(te*te+me*me),Ce=ge>1e-5?.052/ge:0,Oe=(te>0?te*(1-Ce):0)*Math.sign(J),be=te>0?me*(1-Ce):me-.052,C=Mt(Oe*Oe+be*be+ze*ze);C>1e-5&&X(C-.016,Oe/C,be/C,ze/C,J,_)}if(ne>.249&&G(J,ne,_,.203,.046,.122,.026,.318,-.45),ne<.339){let te=(ne-.184)*7.96;G(J,ne,_,.2+k*pe(0,1-te*te),.129,.123,.026,.184,-.448)}}ne>.287||G(J,ne,_,.28,.086,.33,.024,.139,0)}}function R(J,ne,_){if(ne>.207&&ne<.863&&_<-.176&&_>-.823){let ve=m?L*(1+.692*(_+.242))+.312*J*b:0;$(J,ne-ve,_)}if(ne>.756&&_<-.426&&G(J,ne,_,.329,.301,.293,.212,1.155,-.903),_<-.63){G(J,ne,_,.209,.478,.194,.059,.501,-1),ne>.423&&G(J,ne,_,.251,.184,.189,.082,.746,-.884);return}if(m){let ve=ne-.163-O,ye=g*ve+c*_,de=w;if(ae(v*J+b*ye,.163-b*J+v*ye,g*_-c*ve),w<de){let ke=v*M-b*U,Se=b*M+v*U;M=ke,U=g*Se-c*F,F=c*Se+g*F,T=s+a*_,Z=l-a*J}}else ae(J,ne,_);if(ne>.287)return;let te=J<0?-1:1,me=_<0?-1:1,ze=m?z[(te<0?0:2)+(me<0?0:1)]:0,ge=1-Cn*ze,Ce=J-.283*te,Oe=(ne-ze)/ge-.12,be=_-(me>0?Wt.front:-Wt.back),C=qe(Ce)-.056;if(C>=w)return;let P=Mt(Oe*Oe+be*be),q=ze?Mt(Oe*Oe/(ge*ge)+be*be):P,N=(P-.122)*(q>1e-5?P/q:1);if(N>=w)return;let he=(l-a*.283*te)/.12,ue=pe(C+.004,0),V=pe(N+.004,0),I=Ce<0?-1:1,se=q>1e-5?1/q:1,A=Oe*se/ge,oe=-he*be*ge;if(ue*V>0){let ve=Mt(ue*ue+V*V);X(ve-.004,I*ue/ve,A*V/ve,be*se*V/ve,J,_,oe,he*Oe)}else C>N?X(C,I,0,0,J,_,oe,he*Oe):X(N,0,A,be*se,J,_,oe,he*Oe)}function re(J,ne,_){return w=.042,R((J-d)*u-(_-h)*f,ne,(J-d)*f+(_-h)*u),w>=.042}let B=new ei,ie=new ei,fe=[1,.944548,.784343,.537152,.230389,-.101924];function ce(J,ne){let{p:_,v:te,radius:me,q:ze,dye:ge}=J,Ce=_.x-d,Oe=_.z-h;if(_.y>1.55||_.y<.033||Ce*Ce+Oe*Oe>1.82)return;let be=Ce*u-Oe*f,C=Ce*f+Oe*u;if(J.puff>0){if(J.puff<.218||_.y>.42){let oe=1.897*Math.sign(be);te.x+=(x+oe*u-te.x)*We(1,ne*21.28),te.z+=(p-oe*f-te.z)*We(1,ne*21.28)}J.puff-=ne}if(qe(be)>.449||C>.465||C<-1.298||C>-.139&&_.y>.559)return;B.set(0,1,0).applyQuaternion(ze).multiplyScalar(2.21*me*ge.z),ie.set(1,0,0).applyQuaternion(ze).multiplyScalar((.033+.814*ge.w)*me);let P=B.x*u-B.z*f,q=B.x*f+B.z*u,N=ie.x*u-ie.z*f,he=ie.x*f+ie.z*u,ue=ge.w>1.736||ge.z>1.47,V=ue?5:2,I=(ue?1.312:1.222)*me,se=ne*4.78,A=!1;for(let oe=0;oe<6;oe++){w=I;for(let Ze=-V;Ze<=V;Ze++){let Le=Ze*(ue?.213:.542),Te=ue?fe[qe(Ze)]:Ze===0?1:Ze%2?.658952:-.131564;R(be+P*Le+N*Te,_.y+B.y*Le+ie.y*Te,C+q*Le+he*Te)}if(w>=I)break;A=!0;let ve=We(I-w+13e-5,se);be+=M*ve,_.y+=U*ve,C+=F*ve,_.x=d+be*u+C*f,_.z=h-be*f+C*u;let ye=te.x*u-te.z*f-T,de=te.x*f+te.z*u-Z,ke=te.y-H,Se=M*ye+U*ke+F*de;if(Se<0){let Ze=We(.234,-.224*Se),Le=-(1.247-Ze)*Se,Te=U>.69?We(.165,ne*4.6):0,Y=M*Le-ye*Ze+(be<0?-Te:Te),Ve=F*Le-de*Ze+(C<0?-.53:.53)*Te;te.x+=Y*u+Ve*f,te.z+=-Y*f+Ve*u,te.y+=U*Le-ke*Ze,J.omega*=1-We(.461,.247*-Se)}if(se-=ve,se<=0)break}if(!A||_.y<.162||_.y>.506){J.hum=pe(0,J.hum-.36*ne);return}if(J.hum+=ne,J.hum>.127+.128*ge.w){let oe=C<-.137&&C>-.371&&_.y<.353&&qe(be)<.209;oe&&(J.puff=.327);let ve=(be<0?-1:1)*(oe?-.063:1.029+.457*ge.z),ye=oe?.044:C<-.258?.496:C<0?-.519:.618;te.x=x+ve*u+ye*f,te.z=p-ve*f+ye*u,te.y=(oe?1.523:1.134)+.318*ge.y,J.omega=16*(J.axis.x<0?-1:1),J.hum=0}}function Q(J,ne,_){let{p:te,v:me,radius:ze,q:ge,dye:Ce}=J;if(!ne||te.y<.092||te.y>.614)return;let Oe=!1;for(let be=0;be<2;be++){let C=ne[be].pins;if(!C)continue;let P=C[2],q=te.x-P.x,N=te.z-P.z;if(q*q+N*N>.493*.493)continue;Oe||(B.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*ze*Ce.z),ie.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Ce.w)*ze),Oe=!0);let he=1.344*ze;w=he;for(let se=1;se<C.length;se++){let A=C[se-1],oe=C[se],ve=oe.x-A.x,ye=oe.z-A.z,de=oe.y-A.y,ke=1/pe(1e-4,ve*ve+ye*ye+de*de);for(let Se=-5;Se<=5;Se++){let Ze=.213*Se,Le=fe[qe(Se)],Te=te.x-A.x+B.x*Ze+ie.x*Le,Y=te.y-A.y+B.y*Ze+ie.y*Le,Ve=te.z-A.z+B.z*Ze+ie.z*Le,Me=We(1,pe(0,(Te*ve+Y*de+Ve*ye)*ke)),Ne=Te-ve*Me,Fe=Y-de*Me,Be=Ve-ye*Me,Ie=A.r+(oe.r-A.r)*Me,Je=Ne*Ne+Fe*Fe+Be*Be;if(Je>=(Ie+w)*(Ie+w)||Je<1e-10)continue;let _e=Mt(Je);se===1&&Y<-.058||(w=_e-Ie,M=Ne/_e,U=Fe/_e,F=Be/_e,T=A.vx+(oe.vx-A.vx)*Me,H=A.vy+(oe.vy-A.vy)*Me,Z=A.vz+(oe.vz-A.vz)*Me)}}if(w>=he)continue;let ue=We(_*4.29,he-w+19e-5);te.x+=ue*M,te.y+=ue*U,te.z+=ue*F;let V=(me.x-T)*M+(me.y-H)*U+(me.z-Z)*F;if(V>=0)continue;let I=We(3.261,-1.154*V);me.x+=I*M,me.y+=I*U,me.z+=I*F,J.omega*=.813}}function E(J,ne,_){let{p:te,v:me,radius:ze,q:ge,dye:Ce}=J;if(Q(J,ne,_),!(!ne||te.y<.057||te.y>.373))for(let Oe=0;Oe<2;Oe++){let be=ne[Oe].shoe,C=te.x-be.left,P=te.z-be.front,q=te.y-be.up;if(C*C+P*P>.063||qe(q)>.221)continue;B.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*ze*Ce.z),ie.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Ce.w)*ze);let N=ze*1.438;w=N;for(let ve=-2;ve<=2;ve++){let ye=ve*.54,de=ve===0?1:ve%2?.659:-.126,ke=C+B.x*ye+ie.x*de,Se=P+B.z*ye+ie.z*de,Ze=q+B.y*ye+ie.y*de,Le=ke*be.a+Se*be.b;G(ke*be.b-Se*be.a,Ze*be.v+Le*be.u,Le*be.v-Ze*be.u,.143,.096,.173,.061,.002,0)}if(w>=N)continue;let he=U*be.u+F*be.v,ue=U*be.v-F*be.u,V=M*be.b+he*be.a,I=-M*be.a+he*be.b,se=We(_*5.67,N-w+1e-4);te.x+=se*V,te.y+=se*ue,te.z+=se*I;let A=(me.x-be.vx)*V+(me.y-be.vy)*ue+(me.z-be.vz)*I;if(A>=0)continue;let oe=We(3.571,-1.149*A);me.x+=oe*V,me.y+=oe*ue,me.z+=oe*I,J.omega*=.786}}return{begin:W,reset:y,at:D,clear:re,bump:ce,instep:E,get x(){return d},get z(){return h},get a(){return f},get b(){return u}}}import{Vector3 as mn,Quaternion as Hs}from"../vendor/three.module.min.js";var ps=104,Tr=13,Pt=10,Us=(e,t)=>Ae(e*Tr+52)+ps*Ae(t*Tr+52);function oi(e,t,o,n){let r=new Int32Array(ps*ps).fill(-1),i=e.length*Pt,d=new Int32Array(i),h=new Float32Array(i),f=new Float32Array(i),u=new Float32Array(i),x=new Float32Array(i),p=new Float32Array(i),a=new Float32Array(i),s=new Float32Array(i),l=new Float32Array(i),k=new Float32Array(i),z=new Float32Array(e.length),g=0;for(let V of e){let{dx:I,dz:se,h:A,roll:oe}=V,ve=le(V.flop/A,0,.546),ye=(V.c*12.34+V.k*3.61)%1,de=(V.k-.5)*.758+(ye-.5)*.391,ke=Ue(I,se),Se=1/pe(1e-4,ke*Math.sqrt(1+de*de)),Ze=(I-se*de)*Se,Le=(se+I*de)*Se,Te=S(.178,.463,ve),Y=le(.216+.705*ve+.131*(V.k-.5),.194,.587),Ve=Te*(.094+.063*ye+.039*V.k),Me=We(1,V.flop/.04),Ne=(.699+4.033*ve+.563*Te)*(.403+.597*Me)/(Y-Ve),Fe=1.057+.166*Te,Be=A*Fe,Ie=.851-.313*ve,Je=le((I*Ze+se*Le)*Ie,-.585*Be,.569*Be),_e=We(1,1-Y+ut(Be,Je)/Ne),rt=V.w/pe(.036,ke),je=ee(oe)*.0067,we=K(oe)*.0067;z[g/Pt]=3.6*V.x+3.1*V.z+.22*oe;for(let He=0;He<Pt;He++){let Ke=We(1,_e+.146)-(Pt-He-1)*.062,Xe=pe(0,Ke-1+Ve),Re=pe(0,Ke-1+Y-Xe),$e=Ne*Re,tt=Ke-Re+K($e)/Ne+Xe*(ee($e)-1),it=(1-ee($e))/Ne+Xe*K($e),lt=3.54*Ke*(1-Ke)*rt,pt=Ke*(2-Ke)*K(9.25*Ke+oe),ht=Me*tt*Ie+(1-Me)*Ke;h[g]=V.x+ht*I+Be*it*Me*Ze-lt*se+pt*je,f[g]=(Be*tt-Je*it)*Me+A*Ke*(1-Me)-.008,u[g]=V.z+ht*se+Be*it*Me*Le+lt*I+pt*we,x[g]=ht,a[g]=tt*Fe*Me+Ke*(1-Me),s[g]=it*Fe*Me,p[g]=it*Ie*Me,l[g]=(.838-.127*S(.723,1,Ke))*V.r;let ct=S(.584+.157*ye,1,Ke),vt=V.r*(.773+.077*ye)*.715*(1-.056*Ke)*(1-ct*(.154+.061*V.k));k[g]=1.017*vt*(1+.064*K(23*Ke+V.roll*1.8)+.023*K(38*Ke+V.k*19))+9e-5;let zt=Us(h[g],u[g]);d[g]=r[zt],r[zt]=g++}}let c=new Int32Array(r.length).fill(-1),v=new Int32Array(i),b=new Float32Array(r.length).fill(1),O=new Float32Array(r.length).fill(-1);for(let V=0;V<i;V++){if(V%Pt<Pt-6)continue;let I=Us(h[V],u[V]);v[V]=c[I],c[I]=V,f[V]<b[I]&&(b[I]=f[V]),f[V]>O[I]&&(O[I]=f[V])}let L=new Int32Array(e.length),m=1,y=new mn;function W(V,I,se){let A=se.wake,oe=K(z[I]+(n.reduced?0:n.clock*1.18)),ve=.009*oe+(se.pushX||0)+(A?A.x:0)+(se.freeX||0),ye=.006*oe+(se.pushZ||0)+(A?A.z:0)+(se.freeZ||0),de=(A?A.y:0)+se.h*(se.press||0);if(y.x=h[V]+x[V]*ve,y.y=f[V]-a[V]*de,y.z=u[V]+x[V]*ye,de||p[V]>1e-4){let ke=(se.k-.5)*.758+((se.c*12.34+se.k*3.61)%1-.5)*.391,Se=se.dx-se.dz*ke,Ze=se.dz+se.dx*ke,Le=1/pe(1e-4,Ue(Se,Ze));y.x-=de*s[V]*Se*Le,y.z-=de*s[V]*Ze*Le,y.y-=p[V]*(ve*Se+ye*Ze)*Le}return y}let D=0,w=1,M=10,U=10,F=new Set,T=new Uint8Array(e.length);function H(V,I,se=!1){if(!se&&T[V]||I.cut<=n.clock||I.press>.026)return!1;let A=I.wake;if(A&&(A.foot>.019||A.x*A.x+A.z*A.z>.00129))return!1;let oe=I.x-M,ve=I.z-U;if(oe*oe+ve*ve<3.3){let de=oe*w-ve*D,ke=oe*D+ve*w,Se=ke-le(ke,-.581,.289),Le=.484+.274*(1-S(.096,.459,ke))+(se?0:.053);if(de*de+Se*Se<Le*Le||de*de+(ke+1)*(ke+1)<.438)return!1;let Te=I.dx+(I.freeX||0),Y=I.dz+(I.freeZ||0),Ve=de+.86*(Te*w-Y*D),Me=ke+.86*(Te*D+Y*w),Ne=Me-le(Me,-.613,.278);if(Ve*Ve+Ne*Ne<Le*Le||Ve*Ve+(Me+1)*(Me+1)<.383)return!1}let ye=o.uPaw.value;if(ye.z>.02){if((ye.x-I.x)**2+(ye.y-I.z)**2<.143)return!1;let de=o.uMuzzle.value,ke=o.uBrush.value[1];if(de.y<.49&&(de.x-I.x-I.dx*.47)**2+(de.z-I.z-I.dz*.47)**2<.22||ke.y<.49&&(ke.x-I.x-I.dx*.71)**2+(ke.z-I.z-I.dz*.71)**2<.026)return!1}for(let de of o.uHill.value)if(de.z>.021&&(de.x-I.x)**2+(de.y-I.z)**2<.107)return!1;return!0}let Z=new Hs,X=7,G=new Float64Array(X*3),j=new Float64Array(X*3),$=Float64Array.from({length:X},(V,I)=>K(I*3.14159265/(X-1)));function ae(V,I,se,A){re.set(0,1,0).applyQuaternion(se).multiplyScalar(2.21*V.radius*V.dye.z),B.set(1,0,0).applyQuaternion(se).multiplyScalar((.033+.814*V.dye.w)*V.radius);for(let oe=0,ve=0;oe<X;oe++){let ye=2*oe/(X-1)-1,de=$[oe];A[ve++]=I.x+re.x*ye+B.x*de,A[ve++]=I.y+re.y*ye+B.y*de,A[ve++]=I.z+re.z*ye+B.z*de}}function R(V,I){let{p:se,v:A,radius:oe}=V;if(se.y>.508||I.y<.097||A.y>0||n.clock<V.clear||V.dye.x<0||qe(se.x)>3.612||qe(se.z)>3.75)return!1;let ve=Us(se.x,se.z);ae(V,I,V.from,G),ae(V,se,V.q,j);for(let Fe=0;Fe<j.length;Fe++)j[Fe]-=G[Fe];let ye=-1,de=1,ke=0,Se=oe*(2.21*V.dye.z+1),Ze=Se>.046?2:1,Le=se.y-Se-.041,Te=I.y+Se+.038,Y=(Se+.051)**2;for(let Fe=-Ze;Fe<=Ze;Fe++)for(let Be=-Ze;Be<=Ze;Be++){let Ie=ve+Fe*ps+Be;if(!(O[Ie]<Le||b[Ie]>Te))for(let Je=c[Ie];Je>=0;Je=v[Je]){if(f[Je]<Le||f[Je]>Te)continue;let _e=Je/Pt|0,rt=e[_e];if(T[_e]||L[_e]===-m)continue;if(L[_e]!==m){if(!H(_e,rt)){L[_e]=-m;continue}L[_e]=m}let je=W(Je,_e,rt),we=l[Je]+oe,He=je.x-se.x,Ke=je.z-se.z;if(!(He*He+Ke*Ke>Y))for(let Xe=0;Xe<j.length;Xe+=3){let Re=G[Xe+1]-je.y,$e=j[Xe+1];if(Re+$e>we||Re<0||$e>=0)continue;let tt=G[Xe]-je.x,it=G[Xe+2]-je.z,lt=j[Xe],pt=j[Xe+2],ht=tt*lt+Re*$e+it*pt,ct=tt*tt+Re*Re+it*it-we*we;if(ht>=0||ct<-.218*we*we)continue;let vt=ht*ht-ct*(lt*lt+$e*$e+pt*pt);if(vt<=0)continue;let zt=pe(0,ct/(Math.sqrt(vt)-ht));zt>=de||Re+zt*$e<.41*we||(ye=Je,de=zt,ke=Xe/(X-1)*2/3-1)}}}if(ye<0)return!1;V.loop=ye,V.startT=ke;let Ve=Ae(ye/Pt),Me=e[Ve];if(Z.copy(V.from).slerp(V.q,de),V.bed.copy(I).lerp(se,de).sub(W(ye,Ve,Me)),q(V,Z,V.bed.x,V.bed.z)>V.bed.y+.0046)return V.loop=-1,!1;se.lerp(I,1-de),V.q.copy(Z),T[Ve]=1,Me.perch=V,Me.recorded=!1;let Ne=le(oe*143,.587,1.361);return t?.pluck(Me,.13*A.x*Ne,.13*A.z*Ne),V.elapsed=0,V.from.copy(V.q),V.hit=3,V.v.set(0,0,0),F.add(V),!0}let re=new mn,B=new mn,ie=new mn,fe=new Hs,ce=new Hs,Q=new mn(0,1,0),E=new Hs,J=[-.274,.274,-.548,.548,-.822,.822,-1.096,1.096,-1.37,1.37,-1.644,1.644],ne=[0,-.381,.381,-.589,.589],_=Float64Array.from({length:15},(V,I)=>ee((I-7)/7*1.57079633)),te=new Float64Array(45),me=[];function ze(V){let I=V.loop,se=Ae(I/Pt),A=e[se],oe=W(I,se,A),ve=oe.x,ye=oe.y,de=oe.z,ke=Us(ve,de);me.length=0;let Se=V.radius*(2.21*V.dye.z*1.54+.875+.596*V.dye.w)+.053,Ze=We(3,1+Ae(Tr*Se));for(let Le=-Ze;Le<=Ze;Le++)for(let Te=-Ze;Te<=Ze;Te++)for(let Y=r[ke+Le*ps+Te];Y>=0;Y=d[Y]){let Ve=Ae(Y/Pt);if(Ve===se||qe(f[Y]-ye)>.151)continue;let Me=e[Ve];if(Me.cut<=n.clock)continue;let Ne=W(Y,Ve,Me),Fe=Ne.x-ve,Be=Ne.z-de;Fe*Fe+Be*Be<Se*Se&&me.push(Fe,Ne.y-ye,Be,k[Y])}}function ge(V){let I=.0105,se=V.seat;for(let A=0;A<=14;A++){let oe=(A-7)/7;ie.copy(se).addScaledVector(re,oe).addScaledVector(B,_[A]),te[A*3]=ie.x,te[A*3+1]=ie.y,te[A*3+2]=ie.z}for(let A=0;A<me.length;A+=4){let oe=me[A+3]+V.radius;if(!(qe(me[A+1]-se.y)>oe+.016))for(let ve=0;ve<te.length;ve+=3){let ye=me[A+1]-te[ve+1],de=me[A]-te[ve],ke=me[A+2]-te[ve+2],Se=de*de+ye*ye+ke*ke;Se<(oe+I)*(oe+I)&&(I=Math.sqrt(Se)-oe)}}return I}function Ce(V){ze(V),Oe(V);let I=ge(V);if(I>.006)return;fe.copy(V.end),ce.copy(fe);let se=0;for(let A of ne){for(let oe of J){V.end.copy(fe).premultiply(E.setFromAxisAngle(Q,oe)),Oe(V,A);let ye=ge(V)-.00187*(qe(oe)+2.22*qe(A));if(ye>I&&(I=ye,se=A,ce.copy(V.end)),I>.006)break}if(I>.006)break}V.end.copy(ce),Oe(V,se)}function Oe(V,I=0){B.set(1,0,0).applyQuaternion(V.end).multiplyScalar((.033+.814*V.dye.w)*V.radius);let se=We(.559,.0102/pe(1e-5,Ue(V.bed.x,V.bed.z))),A=le(V.startT*.427+I,-1,1);re.set(0,1,0).applyQuaternion(V.end).multiplyScalar(2.21*V.radius*V.dye.z);let oe=ee(1.57079633*A);V.seat.set(V.bed.x*se-B.x*oe-re.x*A,0,V.bed.z*se-B.z*oe-re.z*A),V.lodged=V.lodged||new mn,V.lodged.copy(B).multiplyScalar(oe).addScaledVector(re,A),V.seat.y=q(V,V.end,V.seat.x,V.seat.z,!0),V.anchor=V.anchor||new mn,V.anchor.set((.033+.814*V.dye.w)*ee(V.startT*1.57079633)*V.radius,2.21*V.radius*V.dye.z*V.startT,0).applyQuaternion(V.from),V.endT=A,V.span=.212+We(.121,.891*V.seat.distanceTo(V.bed))}let be=new Float64Array(Pt),C=new Float64Array(Pt),P=new Float64Array(Pt);function q(V,I,se,A,oe=!1,ve=0){let ye=V.loop,de=Ae(ye/Pt),ke=de*Pt,Se=V.radius;re.set(0,1,0).applyQuaternion(I).multiplyScalar(2.21*Se*V.dye.z),B.set(1,0,0).applyQuaternion(I).multiplyScalar((.033+.814*V.dye.w)*Se);let Ze=-.17;if(oe||ve>0){let Le=e[de],Te=W(ye,de,Le),Y=Te.x,Ve=Te.y,Me=Te.z;for(let Ne=ke;Ne<ke+Pt;Ne++){let Fe=W(Ne,de,Le),Be=Ne-ke;be[Be]=Fe.x-Y,C[Be]=Fe.y-Ve,P[Be]=Fe.z-Me}for(let Ne=-7;Ne<=7;Ne++){let Fe=Ne/7;ie.copy(re).multiplyScalar(Fe).addScaledVector(B,_[Ne+7]);let Be=ie.x+se,Ie=ie.z+A;for(let Je=0;Je<Pt;Je++){let _e=ve*.00115+k[ke+Je]+.961*Se,rt=Be-be[Je],je=Ie-P[Je],we=_e*_e-rt*rt-je*je,He=we>0?C[Je]+Math.sqrt(we):-1;if(Je+1<Pt){let Ke=be[Je+1]-be[Je],Xe=C[Je+1]-C[Je],Re=P[Je+1]-P[Je],$e=k[ke+Je+1]-k[ke+Je],tt=Ke*Ke+Re*Re-$e*$e,it=rt*Ke+je*Re+_e*$e,lt=tt*we+it*it;if(lt>0&&tt>1e-10){let pt=(it+Xe*Math.sqrt(lt/(tt+Xe*Xe)))/tt;pt>0&&pt<1&&(He=pe(He,C[Je]+Xe*pt+Math.sqrt(pe(0,we+pt*(2*it-tt*pt)))))}}He-ie.y>Ze&&(Ze=He-ie.y,oe&&V.pin.copy(ie))}}return Ze+604e-6}for(let Le=-4;Le<=4;Le++){let Te=Le*.25;ie.copy(re).multiplyScalar(Te).addScaledVector(B,ee(1.57079633*Te));let Y=h[ye]+ie.x+se,Ve=u[ye]+ie.z+A;for(let Me=ke;Me<ke+Pt;Me++){let Ne=l[Me]*.923+.943*Se,Fe=h[Me]-Y,Be=u[Me]-Ve,Ie=Ne*Ne-Fe*Fe-Be*Be;if(Ie<=0)continue;let Je=f[Me]-f[ye]+Math.sqrt(Ie)-ie.y;Ze=pe(Ze,Je)}}return Ze}function N(V,I,se){m++,D=K(V.angle),w=ee(V.angle),M=n.s.deck.x,U=n.s.deck.z;for(let A of F){let oe=A.loop,ve=Ae(oe/Pt),ye=e[ve];if(!H(ve,ye,!0)){he(A);let Ze=ye.wake,Le=A.p.x-M,Te=A.p.z-U,Y=Le*D+Te*w,Ve=Le*w-Te*D,Me=le(qe(n.s.v)*.8+qe(n.s.turn)*.14)*(1-S(.68,1.38,Y*Y+Ve*Ve)),Ne=le(Ve*4,-1,1)*(.289+.52*ye.k)*Me,Fe=(.401+.318*ye.c)*Me,Be=le(Y*1.76,-.68,1)*.217*Me;A.v.set(Ne*w+Be*D+(Ze?Ze.vx*.37:0),Fe-.121,Be*w-Ne*D+(Ze?Ze.vz*.37:0)),A.hit=0,A.omega*=.337,A.clear=n.clock+.395,se.add(A);continue}A.elapsed+=I;let de=le(A.elapsed/A.span),ke=S(0,1,de),Se=A.p.y;if(A.p.copy(W(oe,ve,ye)).addScaledVector(A.bed,1-ke).addScaledVector(A.seat,ke),de<1){A.q.copy(A.from).slerp(A.end,ke);let Ze=A.startT+(A.endT-A.startT)*ke,Le=(.033+.814*A.dye.w)*A.radius,Te=ee(1.57079633*A.startT)*(1-ke)+ee(1.57079633*A.endT)*ke;ie.set(Le*Te,2.21*A.radius*A.dye.z*Ze,0).applyQuaternion(A.q);let Y=A.anchor.x*(1-ke)+A.lodged.x*ke-ie.x,Ve=A.anchor.z*(1-ke)+A.lodged.z*ke-ie.z,Me=A.anchor.y*(1-ke)+A.lodged.y*ke-ie.y;A.p.x+=Y,A.p.z+=Ve,A.p.y+=Me*.294;let Ne=A.p.y-y.y,Fe=q(A,A.q,A.p.x-y.x,A.p.z-y.z,!1,1-ke),Be=Fe-Ne,Ie=S(0,.068,A.elapsed),Je=93e-5*K(de*3.14159)*(1-de);A.p.y+=Fe>-.146?pe(Je*(1-Ie)+We(0,Be)*Ie*.923,Be):Je}else A.q.copy(A.end);A.p.y=le(A.p.y,Se-.825*I,Se+.712*I)}}function he(V){let I=Ae(V.loop/Pt);T[I]=0,L[I]=0,e[I].perch=null,F.delete(V)}function ue(){for(let V of F)he(V)}return{snag:R,step:N,balance:Ce,caught:F,remove:he,reset:ue,lobes:Pt}}import{Vector3 as Vr,Quaternion as L1}from"../vendor/three.module.min.js";var ni=5,Jo=72,T1=Jo*Jo/2+Jo/2,si=(e,t)=>T1+Ae(e*ni)+Jo*Ae(t*ni),ds=11,Wo=ds*2,Z1=Float32Array.from({length:ds},(e,t)=>K(Ge*t/(ds-1))),Zr=new Vr,en=new Vr,V1=new Vr(0,1,0),ri=new L1,j1=Array.from({length:310},(e,t)=>{let o=t*2.3999632,n=Mt(.017+.983*t/48),r=.822*K(1.851*t)*(.286+n);return{x:ee(o),z:K(o),f:n,yaw:r,c:ee(r),s:K(r)}});function ai(e){let t=new Int16Array(Jo*Jo),o=new Int16Array(e),n=new Int16Array(e),r=new Float32Array(e*Wo),i=new Float32Array(e),d=new Float32Array(e),h=new Float32Array(e),f=new Float32Array(e),u=new Float32Array(Wo),x=new Float32Array(Wo),p=new Float32Array(Wo);function a(){t.fill(-1),n.fill(-1)}a();function s(z){let g=n[z];if(!(g<0)){if(t[g]===z)t[g]=o[z];else{let c=t[g];for(;c>=0&&o[c]!==z;)c=o[c];c>=0&&(o[c]=o[z])}n[z]=-1}}function l(z,g,c,v,b){let O=si(z,g),L=0;for(let m=-Jo;m<=Jo;m+=Jo)for(let y=-1;y<=1;y++)for(let W=t[O+y+m];W>=0;W=o[W]){let D=z-i[W],w=g-d[W],M=v+f[W];if(D*D+w*w>=M*M)continue;let U=(c+h[W])*1.064+62e-5,F=U*U,T=(W+1)*Wo;for(let H=0;H<Wo;H+=2){let Z=z+b[H],X=g+b[H+1];for(let G=T-Wo;G<T;G+=2){let j=Z-r[G],$=X-r[G+1];F=We(F,j*j+$*$)}}if(F<U*U){let H=1-F/(U*U);L+=H*H*H}}return L}function k(z){let{p:g,v:c,radius:v,dye:b,i:O,end:L,bounce:m}=z;Zr.set(0,1,0).applyQuaternion(L).multiplyScalar(2.21*b.z*v),en.set(1,0,0).applyQuaternion(L).multiplyScalar((.033+.814*b.w)*v);let y=0;for(let G=0;G<ds;G++){let j=2*G/(ds-1)-1,$=Z1[G]-.614,ae=Zr.x*j+en.x*$,R=Zr.z*j+en.z*$;u[2*G]=ae,u[2*G+1]=R,y=pe(y,ae*ae+R*R)}let W=(1-Jt(-6*m))/6,D=g.x+c.x*W+.614*en.x,w=g.z+c.z*W+.614*en.z,M=Mt(y)+v*1.104+.001,U=l(D,w,v,M,u),F=D,T=w,H=0,Z=u;if(U>0){let G=.022+v*3.16,j=z.i*1.819,$=ee(j),ae=K(j);for(let R of j1){let re=G*We(1,R.f)+.084*pe(0,R.f-1),B=D+re*(R.x*$-R.z*ae),ie=w+re*(R.x*ae+R.z*$),{c:fe,s:ce}=R;for(let E=0;E<Wo;E+=2)x[E]=fe*u[E]+ce*u[E+1],x[E+1]=fe*u[E+1]-ce*u[E];let Q=l(B,ie,v,M,x);if(Q<U&&(F=B,T=ie,U=Q,H=R.yaw,p.set(x),Z=p,Q===0))break}}Z!==u&&(L.premultiply(ri.setFromAxisAngle(V1,H)),en.applyQuaternion(ri),c.x=(F-g.x-.614*en.x)/W,c.z=(T-g.z-.614*en.z)/W);let X=si(F,T);f[O]=M,h[O]=v,i[O]=F,d[O]=T,n[O]=X,o[O]=t[X],t[X]=O;for(let G=0;G<Wo;G+=2)r[O*Wo+G]=Z[G]+F,r[O*Wo+G+1]=Z[G+1]+T}return{hit:k,remove:s,reset:a}}var Lo=(...e)=>new dt.Vector3(...e),Do=(e,t,o)=>{let n=new dt.InstancedBufferAttribute(new Float32Array(4*o),4);return n.setUsage(dt.DynamicDrawUsage),e.setAttribute(t,n),n};function ii(e,t,o,n,r=null,i=null){let d=r?oi(r,i,o,t):null,h=Lo(),f=ti(),u=t.phone?400:900,x=ai(u),p=Oo({loose:!0}),a=Oo({hairs:!0,loose:!0,inPlay:!!r}),s=Do(p,"centre",u),l=Do(p,"spin",u),k=Do(p,"palette",u);for(let q of[p,a])q.setAttribute("root",s),q.setAttribute("tip",l),q.setAttribute("seed",k),q.setAttribute("repose",k);let z=new dt.Mesh(p,Mn(o,{LOOSE:1})),g=new dt.LineSegments(a,Mn(o,{LOOSE:1,HAIR:1})),c=new dt.InstancedBufferGeometry;c.copy(new dt.PlaneGeometry(2,1,1,5).translate(0,.5,0));for(let[q,N]of[["root",s],["tip",l],["seed",k],["repose",k]])c.setAttribute(q,N);let v=new dt.Mesh(c,Mn(o,{LOOSE:1},!0,!0));v.frustumCulled=!1,v.material.side=dt.DoubleSide,e.casters?.add(v);let b=Oo({loose:!0,hairs:!0,down:!0,foundation:a}),O=Oo({loose:!0,down:!0}),L=Do(b,"root",u),m=Do(b,"tip",u),y=Do(b,"seed",u);b.setAttribute("repose",y);for(let q of["root","tip","seed","repose"])O.setAttribute(q,b.attributes[q]);let W=new dt.Mesh(O,z.material);W.frustumCulled=!1,n.add(W);let D=new dt.LineSegments(b,g.material);D.frustumCulled=!1,D.renderOrder=3,n.add(D);let w=new dt.InstancedBufferGeometry;w.copy(new dt.PlaneGeometry(1,1));for(let q of["centre","spin","palette"])w.setAttribute(q,p.attributes[q]);let M=new dt.Mesh(w,new dt.ShaderMaterial({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}));for(let q of[z,g,M])q.frustumCulled=!1,n.add(q);g.renderOrder=3,M.renderOrder=2;let U=0,F=0,T=0,H=0,Z=ft(9971),X=0,G=0,j=new dt.Sphere,$=new Set,ae=Array.from({length:u},(q,N)=>({i:N,p:Lo(),v:Lo(),bed:Lo(),seat:Lo(),pin:Lo(),loop:-1,clear:-1,q:new dt.Quaternion,axis:Lo(),from:new dt.Quaternion,end:new dt.Quaternion,hit:0,omega:0,radius:0,dye:new dt.Vector4})),R=new dt.Quaternion,re=Lo(0,1,0),B=new dt.Matrix4;function ie(q,N,he,ue,V,I,se=0,A=Z(),oe=Z(.011,.021),ve=Z(.56,1.43),ye=!1){let de=ae[U];U=(U+1)%u,F=We(u,F+1),de.hit===3&&d?.remove(de),x.remove(de.i),de.clear=-1,de.loop=-1,de.hum=de.puff=0,de.p.set(q,N,he),de.v.set(ue,V,I),de.axis.set(Z(-1,1),Z(-1,1),Z(-1,1)).normalize();let ke=ee(se),Se=K(se);return B.set(Se,ke,0,0,0,0,-1,0,-ke,Se,0,0,0,0,0,1),de.end.setFromRotationMatrix(B).multiply(R.setFromAxisAngle(re,.237*K(se*26.871))),de.q.copy(de.end),de.hit=0,de.radius=oe,de.omega=(Z()<.5?-1:1)*Z(13,34),de.drag=Z(.54,1.92),ye||de.q.multiply(R.setFromAxisAngle(de.axis,Z(-3,3))),de.dye.set(A,Z(.851,1.27),ve,Z()**1.35),ye?(de.q.multiply(R.setFromAxisAngle(re,5.781*se+A*5.62)),$.delete(de)):$.add(de),de}let fe=new dt.Group;n.add(fe);function ce(q,N,he){if(fe.visible=!0,fe.children.length)return;let ue=Uint8Array.from(atob(q),Se=>Se.charCodeAt(0)),V=ue.length/13,I=Oo({loose:!0,hand:!0}),se=Oo({loose:!0,hairs:!0,hand:!0}),A=new dt.InstancedBufferGeometry().copy(new dt.PlaneGeometry(1,1)),oe=Do(A,"centre",V),ve=Do(A,"spin",V),ye=Do(A,"palette",V);for(let Se of[I,se])Se.setAttribute("root",oe),Se.setAttribute("tip",ve),Se.setAttribute("seed",ye),Se.setAttribute("repose",ye),Se.instanceCount=V;A.instanceCount=V;let de=new dt.LineSegments(se,g.material),ke=new dt.Mesh(A,M.material);de.renderOrder=3,ke.renderOrder=2;for(let Se of[new dt.Mesh(I,z.material),de,ke])Se.frustumCulled=!1,fe.add(Se);for(let Se=0;Se<V;Se++){let Ze=Se*13,Le=Lo(N+(ue[Ze++]-128)/532,ue[Ze++]/1140,he+(ue[Ze++]-128)/532),Te=new dt.Quaternion(ue[Ze++]-128,ue[Ze++]-128,ue[Ze++]-128,ue[Ze++]-128).normalize(),Y=ue[Ze++]/18100,Ve=ue[Ze++]/64,Me=ue[Ze++]/255,Ne=ue[Ze++]/255,Fe=ue[Ze++]/187,Be=(ue[Ze++]-128)/411,Ie=Ne<.314?2:Ne<.563?3:Ne<.775?4:5;oe.setXYZW(Se,Le.x,Le.y,Le.z,Y),ve.setXYZW(Se,Te.x,Te.y,Te.z,Te.w),ye.setXYZW(Se,Ie+.5+Be,Fe,Ve,Me)}}function Q(q,N,he,ue,V,I){let se=0;for(let A=0;A<6;A++){let oe=ue*(A<3?.554:.778),ve=A%3*.317-.264,ye=N+oe*I+ve*V,de=he-oe*V+ve*I;qe(ye)>3.398||qe(de)>3.55?se-=.854:q.isCut(ye,de)&&(se+=1)}return se}let E=1;function J(q){let N=1-S(.427,.846,E),{s:he}=t,{x:ue,z:V,a:I,b:se}=f,A=H++%23,oe=A===3||A===8||A===11||A===19||Z()<.151+.284*N,ve=!oe&&(A<7||Z()<.231),ye=oe||ve,de=A===3||A===11||A===19,ke=ve&&(A<3||A===6||A===16||A===20),Se=oe?q<0?.697:.66:ve?q<0?.79:.738:.347,Ze=Z()<Se?q:-q,Le=(oe||ve)&&Z()<(Ze===q?Ze<0?.442:.757:.803),Te=Ze*(Le?Z(.094,.202):ye?Z(.317,.334):Z(.302,.319)),Y=Le?Z(.354,.377):ye?Z(-.077,.079):Z(-.09,.091),Ve=ue+Te*se+Y*I,Me=V-Te*I+Y*se,Ne=Le?Z(.117,.156):ye?Z(.132,.173):Z(.067,.118),Fe=Ze*(Le?Z(.113,.819):oe?Z(.655,1.6):ve?Z(.407,1.45):Z(.152,1.013)),Be=he.v*(Le?1.026:ye?.98:.622)+(Le?Z(-.197,.335):Z(-.593,.517)),Ie=oe?.129*N+Z(2.159,2.717):ke?Z(1.7512,2.571):ve?Z(1.202,2.035):Z(.262,.961),Je=ye&&Z()<.716?Z(.03,.576):Z(),_e=oe?Z(.0086,.0148)*(Ze===q?Ze<0?.925:.947:1):ve?Z(.0041,.00752):Z(.0041,.0074),rt=oe?Z(1.312,2.212):ve?Z(.484,1.337):Z(.558,1.392),je=Le?.028*S(.111,.207,qe(Te))*S(.007,.023,_e*rt):0,we=ie(Ve+je*I,Ne,Me+je*se,Fe*se+Be*I,Ie,-Fe*I+Be*se,Z(0,Ee),Je,_e,rt);if(ke&&(we.radius*=.897,we.dye.x=Je<.42?.58+.052*Je:.116+.347*Je),ye&&(we.dye.w=le(we.dye.w*.986+.512*rt,.352,1.906),we.omega*=1-.441*S(.935,1.963,rt),oe)){let He=we.dye.w,Ke=Ze===q&&Je<(Ze>0?.428:.783);if(we.dye.x=Ke?.583+.139*Je:.041+.19*Je,q>0&&(we.dye.y*=Ke?.84:1.131),de?we.radius*=1.015:we.radius*=N*.123+.66,Ze!==q&&(we.dye.y*=1.247),de&&Le&&(we.v.y-=.107*we.dye.w),de||we.dye.y<1.094||Ze!==q){we.dye.w=We(3.67,.85*rt*(1.23+.529*He)),we.dye.z=rt*.98;let Xe=we.axis,Re=Xe.x*.49+.18*Ze,$e=Xe.y*.346,tt=Ie/6.728+Xe.z*.057;if(de||we.dye.x<.591){we.omega*=.7382+.405*He/1.91,Xe.set(I+Re*se,$e,se-Re*I).normalize();let it=we.dye.y*2.1294-2.2009,lt=ee(it)*se-K(it)*I,pt=ee(it)*I+K(it)*se,ht=ee($e),ct=K($e);B.set(lt*ct,lt*ht,-pt,0,ht,-ct,0,0,-pt*ct,-pt*ht,-lt,0,0,0,0,1),we.q.setFromRotationMatrix(B),we.q.premultiply(R.setFromAxisAngle(Xe,-we.omega*tt))}}}}function ne(q,N){let he=le(q.age/.45),ue=Z(0,Ee),V=Z(.73,.961)*(1-(1-he)**3),I=Z(.39,1.639),se=Z(.231,.347);for(let A=0;!f.clear(q.x+V*ee(ue),se,q.z+V*K(ue));A++){if(A===5){J(N);return}ue+=2.39996}ie(q.x+V*ee(ue),se,q.z+V*K(ue),ee(ue)*I,Z(1.41,3.181),K(ue)*I,ue+.462,Z(),Z(.0064,.013),Z(.597,1.833)),H++}let _=.527;function te(q){let N=We(1,q/_);return N+N*(1-N)*(.63-.367*N)}function me(q,N=t.stance||t.s){let{s:he}=t;if(f.begin(he.deck,N.angle,q,he.progress()),q<=0)return;d?.step(N,q,$);let ue=Math.ceil(q*115)||1,V=t.area>0&&t.end<0?t.area*117/ue:0;if(!H&&!X&&V*ue>8&&(X=V*ue*.98,V*=.02),X&&t.end<0){let ve=te(G);G+=q,V+=X*(te(G)-ve)/ue,G>=_&&(X=0)}else t.end>=0&&(X=0);let I=t.area/(pe(.32,qe(he.v))*q*he.width()+1e-5);E+=(le(I)-E)*(1-Jt(-q*11));let se=null,A=0;if(V){se=he.picked?he.daisies.find(ke=>ke.picked&&ke.age<.45):null;let ve=K(N.angle),ye=ee(N.angle);A=Q(he,he.deck.x,he.deck.z,1,ve,ye)-Q(he,he.deck.x,he.deck.z,-1,ve,ye)>.519?1:-1}let oe=qe(he.v)*q*he.width()*117/ue;for(let ve=0;ve<ue;ve++){if(T+=V,T>=1)for(f.at(ve/ue);T>=1;)se&&T>oe+.48?ne(se,A):J(A),T--;$.size&&(f.at((ve+1)/ue),ze(q/ue))}}function ze(q){for(let N of $){let{p:he,v:ue}=N;if(N.hit){let se=N.bounce-N.elapsed,A=We(q,se);N.elapsed+=A;let oe=A>=se?1:le(N.elapsed/N.bounce),ve=Jt(-A*6);he.x+=(1-ve)*ue.x/6,he.z+=(1-ve)*ue.z/6,ue.x*=ve,ue.z*=ve,N.q.copy(N.from).slerp(N.end,S(0,1,oe)),he.y=Oe(N)+3.364*N.bounce*N.bounce*oe*(1-oe),ue.y=3.364*N.bounce*(1-2*oe),oe===1&&(N.hit=2,ue.set(0,0,0),$.delete(N));continue}h.copy(he);let V=Jt(-N.drag*q);if(he.addScaledVector(ue,q),he.y-=3.364*q*q,ue.y-=6.728*q,ue.x*=V,ue.z*=V,ue.y<0&&(ue.y*=Jt(-q*N.drag*.468)),N.from.copy(N.q),N.q.premultiply(R.setFromAxisAngle(N.axis,N.omega*q)),f.bump(N,q),f.instep(N,t.trainers,q),d?.snag(N,h)){Oe(N),be(N),d.balance(N),$.delete(N);continue}if(ue.y>=0||he.y>.19)continue;let I=Oe(N);he.y<I&&(he.y=I,be(N),N.bounce=le(-ue.y*(.062+.012*N.dye.w),.088,.227),ue.y=3.364*N.bounce,ue.x*=.423,ue.z*=.423,N.hit=1,N.elapsed=0,x.hit(N))}}let ge=Lo(),Ce=Lo();function Oe({q,p:N,radius:he,dye:ue}){ge.set(0,1,0).applyQuaternion(q),Ce.set(1,0,0).applyQuaternion(q);let V=qe(ge.y)*2.21*ue.z,I=-Ce.y*(.033+.814*ue.w),se=pe(qe(N.x)-3.4,qe(N.z)-3.55),A=.047*S(-.022,.012,se)*(1-S(.089,.132,se)),oe=I*1.570796327,ve=V;if(oe>V){let ye=V/oe;ve=.636619772*V*Math.asin(ye)+I*Math.sqrt(1-ye*ye)}return A+he*((ue.x<0?.619:.378)+ve)}function be(q){qe(ge.y)>.997&&(ge.x=q.v.x,ge.z=q.v.z);let N=Math.atan2(ge.z,ge.x),he=ee(N),ue=K(N),V=Ce.x*ue-Ce.z*he<0?-1:1;B.set(V*ue,he,0,0,0,0,-V,0,-V*he,ue,0,0,0,0,0,1),q.end.setFromRotationMatrix(B).multiply(R.setFromAxisAngle(re,.182*K(N*21.817))),q.from.copy(q.q)}function C(q,N){let he=0,ue=0,V=0,I=N?.position,se=N&&!(t.detail>=4)?(N.projectionMatrix.elements[5]/.015)**2:0,A=F;for(let ve=0;ve<F;ve++){let{p:ye,q:de,dye:ke,radius:Se}=ae[ve];if(j.center.copy(ye),j.radius=Se*(2.51*ke.z+1.85)+.021,q&&!q.intersectsSphere(j))continue;let Ze=I?I.distanceToSquared(ye):0,Le=Ze<(t.phone?12.96:26);if(Ze<se*Se*Se&&ke.x>=0){L.setXYZW(V,ye.x,ye.y,ye.z,Se),m.setXYZW(V,de.x,de.y,de.z,de.w),y.setXYZW(V,ke.x,ke.y,ke.z,ke.w),V++;continue}let Te=Le?ue++:--A;s.setXYZW(Te,ye.x,ye.y,ye.z,Se),l.setXYZW(Te,de.x,de.y,de.z,de.w),k.setXYZW(Te,ke.x,ke.y,ke.z,ke.w),he++}let oe=he+V;if(oe){let ve=function(ye,de){A!==ue&&A<F&&ye.array.copyWithin(4*ue,4*A,F*4),V&&ye.array.set(de.array.subarray(0,4*V),4*he),ye.clearUpdateRanges(),ye.addUpdateRange(0,oe*4),ye.needsUpdate=!0};ve(s,L),ve(l,m),ve(k,y)}if(V)for(let ve of[L,m,y])ve.clearUpdateRanges(),ve.addUpdateRange(0,V*4),ve.needsUpdate=!0;O.instanceCount=b.instanceCount=V,W.visible=D.visible=V>0,v.visible=oe>0&&!(t.detail>=3)&&(!r||$.size>0||!!d?.caught.size),w.instanceCount=c.instanceCount=oe,p.instanceCount=he,a.instanceCount=ue,M.visible=oe>0,z.visible=he>0,g.visible=ue>0}function P(){E=1,f.reset(),x.reset(),$.clear(),d?.reset(),fe.visible=!1,F=U=T=H=X=G=0,Z=ft(9971),C()}return P(),{step:me,reset:P,sync:C,emit:ie,handful:ce,active:$,pieces:ae,loops:d,mesh:z,strand:W,ends:g,down:D,flight:v,get count(){return F},get emitted(){return H}}}function li(e,t,o){let n=new Lt,r=0,i=new Set;function d(p){i.delete(p),p.wake=null}function h(){n.reset(0),r=0;for(let p of i)d(p)}function f(p){return p.wake||(p.recorded=!1,i.add(p),p.wake={x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,bx:0,bz:0,foot:0,stance:0}),p.wake}function u(p,a,s){let l=f(p);l.vx+=le(a,-.21,.21),l.vz+=le(s,-.21,.21)}function x(p,a,s){if(s<=0)return;let{s:l}=p,k=l.blade!==!1&&l.phase==="mowing"?l.v:0,z=Math.ceil(s*120-1e-5)||1;for(let g=0;g<z;g++){let c=r+(k-r)*(g+.5)/z;n.to(S(.054,.369,qe(c)),17.672,s/z)}if(r=k,l.phase==="mowing"&&!p.reduced){let{x:g,z:c}=l.deck,v=K(a),b=ee(a),O=S(.163,.818,qe(l.v)),L=.278+.722*O,m=1.568,y=pe(0,Ae((g+Ht-m)*t/to)),W=We(t-1,Ae((g+Ht+m)*t/to)),D=pe(0,Ae((c+Rt-m)*o/Ut)),w=We(o-1,Ae((c+Rt+m)*o/Ut));for(let M=D;M<=w;M++)for(let U=y;U<=W;U++){let F=e[M*t+U];if(F.cut<=p.clock)continue;let T=F.x-g+F.dx*.464,H=F.z-c+F.dz*.464,Z=v*T+b*H,X=b*T-v*H,G=Z-le(Z,-.661-.113*O,.212),j=Math.sqrt(X*X+(G<0?15.643:2.918)*G*G);if(j>.674||qe(X)<.17)continue;let $=L*(1-S(.388,.674,j))*S(.17,.314,qe(X)),ae=$*F.h*(.241+.149*F.k)*Math.sign(X),R=-.0688*$*(l.v-.093*l.turn*X),re=f(F);re.tx=ae*b+R*v,re.tz=R*b-ae*v}}if(p.trainers&&l.phase==="mowing"){let g=S(.087,1.14,qe(l.turn)+.864*qe(K(a-l.angle)));for(let c of p.trainers){let v=c.shoe;if(!v)continue;let{a:b,b:O,u:L,v:m,left:y,front:W,up:D}=v,w=qe(v.vx*ee(a)-v.vz*K(a)),M=pe(g,.439*S(.651,2.621,w)),U=.243+.369*M,F=.121+.086*M,T=y-.067*b*L,H=W-.067*O*L,Z=U+.318,X=pe(0,Ae((T+Ht-Z)*t/to)),G=We(t-1,Ae((T+Ht+Z)*t/to)),j=pe(0,Ae((H+Rt-Z)*o/Ut)),$=We(o-1,Ae((H+Rt+Z)*o/Ut));for(let ae=j;ae<=$;ae++)for(let R=X;R<=G;R++){let re=e[ae*t+R];if(re.cut<=p.clock)continue;let B=re.x-T,ie=re.z-H,fe=re.dx*.616,ce=re.dz*.616,Q=le(-(B*fe+ie*ce)/(fe*fe+ce*ce+1e-4)),E=B+fe*Q,J=ie+ce*Q,ne=E*b+J*O,_=E*O-J*b,te=ne-le(ne,-.102*m,.102*m),me=_*_+te*te;if(me>U*U)continue;let ze=(1-S(F,U,Math.sqrt(me)))*(.979-.079*S(.079,.171,D)),ge=f(re);ge.stance=pe(ge.stance,ze)}}}for(let g of i){if(g.cut<=p.clock-.08){d(g);continue}let c=g.wake,v=19.93+51*(.345-g.h)+3.51*g.c,b=5.974+1.713*g.k,O=Jt(-b*s),L=O*K(v*s)/v,m=O*ee(v*s),y=m+b*L,W=m-b*L,D=(b*b+v*v)*L,w=(c.bx+c.tx)*.5,M=(c.bz+c.tz)*.5;c.bx=c.tx,c.bz=c.tz;let U=c.x-w,F=c.z-M;c.x=w+y*U+L*c.vx,c.z=M+y*F+L*c.vz,c.vx=W*c.vx-D*U,c.vz=W*c.vz-D*F;let T=c.stance;if(c.foot=le(T,c.foot-s*3.66,c.foot+7.56*s),c.stance=0,c.foot<=0&&c.tx===0&&c.tz===0&&qe(c.x)+qe(c.z)+.045*(qe(c.vx)+qe(c.vz))<84e-5){d(g);continue}let H=c.x*c.x+c.z*c.z;c.y=le(.48*(.22*Math.sqrt(H)+(.963*H+g.dx*c.x+g.dz*c.z)/g.h),-.037,g.h*.539),c.tx=c.tz=0}}return{reset:h,step:x,pluck:u,touched:i,get air(){return n.x<1e-4?0:n.x}}}var ci="/+//9f/99f//////8dv///////////////n//+T///NmiP9+////3f//9v//////////wP//////////xuvW////////////8rj/k///////////vf///7TNx8Oi//////v//7P//////7r/////6f+5cqzE9vnD////b17////////66fDs5eW0uv//zIKt//7/8P///8/////m///fyP/////////9/v//3fTo/f+x/6jN////6////2JzqOr//f//6/PZ0/3///Lyh3b3///////UjP/L9JP///H//+6hquGo/v////67/+n//6D5///////////48f/1/4n/xtq16WH+z7D/z9T/mK9b0pPQiv3+35f3pIf/yNm6Ydil8+3/////87yD+37Qia7Z//+t/9tz6t33////yXXM///XyNuE4P///5r37v/Y/P7i//Hk//GxxrNnx9qo++L//8ebsf//oNTw///N6dOHxNeq/v//q/9//7f6u9qjtKr+////2Mi7/9LY////mLmn7bvW/////+v////w/nH58//VUfb99//1kfWOw5vw1ejW4a+3qq//y3L3/9r/+qqw2GW4kef/kM3//8pj///8mP/HxP+3/4j/9PTutf/9tNHpwI11+/+Z/7fc///////8/6HCUZrLlfP//9S1Fna+/5zn3OSdxf/j6oKO8XTx/f+30ZL/5v/nwujc+u3l++z/4/rG/7HLT/+z7OT/sN7+5P7T+pTduH3//3/k94fw//+n9aPj/72Js9z3cP+52JqN07b/sXiCrNj/1m7x7dT5uMS4kv/////6s834mJz/0OC0xub/w7rdve53jM/E+///6Z+rb9lvrP//vf9zx/tt5/////HwzMTUmdT84Obpzv+w/7+u/51yzOqv/9P2okpgqb7/9vn//97nr9vf8Nb79//Y/+nL+urs//zd8rT//v///79daqzPvSic85f/+vT/0f////z/pdDMb8Sq79nytf///56ITZ6AzaXtxmTh6MeGz/75/+fI3LOt0Xv548PK+Oz+//7Jp//q0+j/pu6l68zFkf/K98C7n5ek/8n//9//56v//////+WIo+6k/+3AjP///+3/zB+YyJ/X9oTk+8Zu43zL8vKu6VDn4JbGo//W/dT7/PvM2Y7M6eOK3MW52H5x/+T/5Xrmhcb//////9d4k+7//////6jRmu7F/v+9bdlJ97qg/7Pk5qDw/7vVrcXV0rbR+4b/59Jytqzk//bi5PPY2u293L3vwqrq33iyuubi1f/byXFkwdjg2v////+/eoC+5f+M///J/ffS////opTn44z1//7s////3Gan/7Zyvv//yP2c9vd+4rWw4eyj54T2tfjnxv/DZsBlx//p/+rvyP+w1Kp6pTqh4//Rrv/ptb3uvnedWv////K6uerIr0nRjObx/+jy+v+5e9e68uRiwcPH/+2955bZk9aTyqfd41xciZbM8H3/0+3Xv5iBnf//9+Dp7c7V6v/Acsr///X2q7GasbH/2v/6/49il9Ds///Nxd+gucbInKLHVqzM+aj/q/no5cf0o/+8+97m0ee2/bG0xuzur7eesbKcf6fi0n3/+vTXtsG86MGy+uP/t/+DoWOVq//y//////brnuHd//+nnWvuqP/TuLzM5eHb9vH/////mMzz/6XU4/H//6D/69bD0P+Thf/Qt//ZnrLire3Smv/my+a96JvLq//Cu/+jruPdqy+X/////+r/3v/stM/5xv3//KD/1dy3g//dju///7Typ2Xb8//p/P//0////8p2pJzh/Nj/1qjw6YrfyZ3bzf3//8HIuWvKxqn///9myMTzeZ3F5v/2///i+Zz/1+jD24Tvr621y//z/5ys8dev9Op+uYD4/7P//dnu0rj///+i+OCcs7fqof+DbP7n1LFNlf/K6MzTvMnk1kL//8Je0P//03z/6O2S////+Oj+/9H//67z4aH//Gn/s97/0s3N39adtqu9X/ax56NjYtKqsWpT6rZtYMGLwe///87MoKrFmK3///7gnoXAo7R48ut5TLibv6nB06Zy////////8/X//////5uQ5M62p//8///Ku/7rd//W6NTbidumgtPvjvT2upyPZ3iX5v//7P+LndpVYrH/7/+ozt7kz67Off+HbLPWcGWqnt7Q//z///7/q5/xpO65/558ocSm4Ib/2///sE6KtNfW4PBurrHna23Q///Kc4m6xei/3crS//++3W3DvWeg/72clv+ktceTif+6lZ3AeJh+pvOUxv+8////xYbigerApKHg96v26f+dqdb8gLDlrNN7qvi0idBZx5DKwNfhodSkn7Sa/9f/96aNjE1b5ZBhm/+byeLufKzVr/b/hGvIb51+kETb/+C98vrI3P+4ceKmsqK4cGWsrv/9tuXnlMn1//+3/v/szOK3q8/MfL/B5uh9bl3DwerEeOHZyqpQgIK6esS/pIHpfrDH////5u7+1oeNyoQj///Wcr5afv//1Xprd77L/7zhov3g6PhfrmubytXc0dX/3fJj+c6auGCL0v3/6P+xgrjbYnyOt7BZznvQpcHLj2Gzb/DjZc7ZhovBuHjEy6Zdg7CfoKg8sND////uyEHThr60ls3Ljf7j4Y3U17aC9NTI/vP//HfP+6S1r47h3///pa/lrayEPHtWb3ySXZDMjM69poKZw1Fw/6V2fUuCktzsnf+/q2zW4JYWlP//7ffrzL5nzvqOzf2n2aCfjcLV22mOvb7l////obNp//Rl////ypWpx//s5ZOQSKiVbf+JbYieqsyGxv3B0/+Pw4Z9e4G6stjGxHeJtU6wMZn////xl//015+O/7Ooqf/A1+ed8r3ZqP7//97/gtLi69z1+vm6/8LY7MnUwL+dm7+hgr+ehv9jaXeRmsqmzP+to8zChGmkmv/weJbLfXuA65xHgP/W/5fB/1P3rar/tP/1+OiIxtKdxf/J1tvEmv/4uLp07ZxtJaur02DC/41723uK2JSr4a1EjrI2koCo8L3/8aT6/pTytP//tmmapqTA1H7/////////38zIcsXA+/qvoL/08f////+5nMDarfH799ri/8zQrKeor9C34v/cc7356mytrsaf/6mFSrSR//+k3rz8m/3G////99SWVWSaaf3A///5/////v+/rLn/do9r8tj38P7//f+rirPn5rPghv/gunuvvWe0g4lh+bPm7IH+/9bpidSjUpLTGGC0///Z6biUe9ip/////7OFkIx8po+Vl93///+N/8/XtdD//7rKZuLL3/Pm/sD+YFi3v+K2j8Tm8Na2y77dpO6ItLHIkNmg//+q1GfquXi2z1+m4ur/+7yfmm629P/h/1SpeMx7qnu+meX////OmoWJ0eiix8rFvtb9+P/a//KBqqurd8hw+/jJk9+H9bmMhv/T3LSksc7///j/vLLokHHl8v/7qqv//+ng/6jC6f//1tactv9/i5lffP/////////isePI/4vD4dH/sv//r5iUp9qS44uUzP9GnkKJd79SleX/w3B6t2ex/7D/7MZ5rfmxrNf7zf///+Gr4tX/+NH//9Co+Gn9n2jbk///////+////o//tf/x//29///B0Y+oxGCx8M3Q///x2mR9lp3Gxrf+//dl9P/Uw1jfjH3n25zR1IS+9f/L///f////ruLqv//u2LaKzrP+///////////////Qh43WseiouvD//73pjK//bo///9/0osFhytujZ//gtP+T///jzKqFo2D/1ff///r4yPPO/8iOvv/S//f3/7bq+EzA+/fb/////+j//////43i4P+oyav0uLnWppfl/v/h1v//zaCK0N6/fdzbb+rezuD/o+r141anl7Shzcr/3P+jxqv//9n/79O+////4PT59//elZnqju///7juuM3/////mOV+//+WZaC5aLH0+6L4//f/t8LFwODnw5DOpLVJusP//6/af6iOXcmOZLd/1//h////7bP///nDr6X//+uul9L/oNrX/7x8////7f/2////5P///7aZlnEuxVrG087o3NSqaviUvq6bk6+X/pLh/3X/5N2mQ2LgheLFd+S5////////////78Cott7U/f//9+SptMfC9v/A////Xbb70P/////I2u3Ppk2yUWmR/5Tk7e3X//v/meqe/6u765by54PP3//Da+9/oX166Pn///v/9///////df/sbZXs//hz4v9B65XKgeT/YJt81v/X3ML//////52UXq3Bnf/l//2fuX+Lgq3+tODb6JrWI8ZyW7vQ6oKYscO4kWbPi/+mlLiq///l////kvf3u+PDq+//odz9/W+0vu7AlbOgyv/Ie/H/////o6iq3fKgfrTlg7Glffme0lht6r7LeOKnjdvqozvWv67A3JPYy/////T//863qtHV2v/81nmnyL6J0dazPJGNlrbisPf/hv/P6f+h7P/si//L/FN320GOsoL0/69bja2wsbuv9tT/uclrvoez//DzqayUrpi/lMNW/5rU///lqP+y///prur6sa7//4r/ruS3Z8H/zv+gu///cGi5VqXY4P///7/DgN+UI1vw//98wZpllXj/3p7/24X75//3m2pxq77hsK6pY////77Dwa//rv////+X/a/e3t/A3cr/9L7/zpvp/+TWwc3ipIWwlqiW/////83UvrCNqM2C/8GXk56NwMNw6qZUqJjsp/+i/sTdyVphlK2J6//+7e3/5P/Pvoj1/7n/8Of6lGZFxMapwcrIZMyCsJT/////r///xOP/tf/////e/8uSz9n0V4f9tf5Zqv/q/9/BivjSoP/2346W/Ipa4OaU//ty/9n//+aoz4h+pP/5/5vP/4rh/v9zzb/CwOTX4//1u/mn/9Ok9f//rfX/x///////3vL/q2DmzLZ//37dh7L/56jK5X54cb7hgraai+D8/4n23Ob3ocb/1ujZ7f+2vsH//6/5///Wx2P/lrrayv5z96iW4b//7bXt/+r/7P///////9OJ7P/67Nb/ibW0atOa4qT//rHLgrrX77F2YP//lMnOx//cn7z//8/xpf7XylD69P////7/2KTZyci70Kbt17jl/8v/g3yi////////8f/////9/6ysmPH2heDN7MeoxUT/yKZvWoOcfqL80uHn+ZX/u6fr7P//vPz55I6Mkf+r5KjL+6r8SWqFn8N7xZHpscbo//////+i8////7XXfP////X//fz+1Kyzt/Rkz2U/OdHHkf+1zrc0hPO9pP+x3/+y/9D/9OCepdT/qfmFrv+9yNFo82ny5P+2t8dIhlLXvMzY2f//9LaxjLGUtOz//+P/x8myre7//sSBxf58usXvbv+Iln/AgHe0i9nw/12H6or/3v/3/+916f//////66L/y6OB4tKf1Jr1e6fDa5jVwej///////v//7l7//bJ8/v6/7Pw///R/8GSRZjvz269/7G+/NSua6XY957l/vuo7ZWh5pTl//7Orc7/9O+p/7/W+5rc7P///5Kcze/hzPaqc1v/2bGdoPT/faf/8pb/8qj1/5n/////1lZ7PJo6eYp3fGy+//Sp/++nTNX/6ayz//3/1PzO+P/6///R///Rv8ucv73Y3bro5db/vNlpmuecj9r6//jpz8GS//r6//H////Q/9v///9+/8FKNpm64Xrb/5zjpUu17+rQ4/37///O9f++1LD/6P/75O3/3NW66ba0/8bE+97KwP/7r/So5sb29v/I///12fLcv5b/vbTb//7//3nM///1hNi1kJ15uP///1z2dP//uaB+/2//tK/e/+2q/17p/9b/s23//uj/6Nvc3ojiqs3////KW6mrnpro0P/x//+ghvCJ///3kfzWw8PneP/8/8j//+V/14zQQuCRWMCOatKPwOr/0LuS//bMz9/v5e6O/8aF/9n/2KZmwLa6muXn///w7v/908zu8//F++79iOv/78x/6vX248T///+59qKx///////J////qv+4yK+Uvt7g7Ob//+Wf/umivPHE5ae57a3/VJaV///9/736+fT/r+ruyan/XG212Pya3v///6XImrHWj9PhmXr4rvny3pBrqeuV////////4Lz9oeXR/4uwcNz4pL2iY6vZzNX6s97////gnqPu/v/v/6fD9Nn78MryV8LGvdaj6P/T//+c06va/73R3oBwfd3/5////+Hr///f/7P///+bsf/L06N9/P//3mG5PIii7dihrsmv1fG8///G/8Kl2v/T/9HK6v/lrPPajaP/fczV2Jeouv+2luL/wYuI09zBT5HC/vDV//+Qtanju///////nt2Xa+ihybrfvE2Hard3hsu7//D09v//0v//+pn/5tn/mP9iweHS0Ova+ab25rVehu///9P/3eBn/6z/x8jF4Zmi59/3wan6sLeq27P/////lHuwvMX9/obMpKrCwm2YdZmdYrOptP//xD7/g8Pj0/Pg6e7Cdsec/7+64Ocypqf5p4q/4J22lpN9m///tcLT8b3X/+alp5WqmOvo/+3//5r/knv//8rj/7BNvav+/3ef/qTkurSG6c6h/5m6i7Ckzemt+f90462Jz4/5hvPrkL3bmJuPRcDy/8jVwG6E4cSexuLA/5DL54fArtjP///UwuT0///s//qp1em9i+T2RKOVrar/4r/x9//X/////0H/vX7k///Vx/DLzYF+nMOm+KCnQv//y8LcUMbF/513kJ9g/6b/f/+/vNyds7yyqsb/07z26cr/6v/QqOz/57+s//akx/r49v//3eiP/+z//9Ce89D45pvw/6iKwPe6kIH/t4fZm7nd+Mmu////4m/Qrq7h4+L/+f/Lg8P/f4fu/3///5///61m////uvZdrOD/lZjenbj/4/+hsLXajmzL/7Tl/6bf4bS3//v45f/J/OBqo///hfamwpX75YyqxLrEcHLJ12jI///Rj4S4//9h2P+zg/69///t////8//n5J/Ci+e+83Oz/4nzlf9wlM1l0qb/4//S/+Po/9nS/7fc9u7/0vzg9////M7shdKbYcFPr9P/tv/Orf3qs3rSzP//lKuzkZ6g/fj/0f+tg8T/cd3RjMjth4/FsY////+o/1TLtqPm/+//tf/SrLb/7/+W/3T+/7P/vOrG/K/81+eP/zxysUbK27///6Ps/0/O1Nre393N//9s///i////Zv/9t9j//4roocLDz///67Lfp/64esTOlOXn2W3//93mmfHVgdrU7qL9uuN899a0gq9LsrDxv+mjkLqM7/vjbP+HwfvRn/7/sv+puNL//////////8GT5aKYdbqO2t7Z+v///97O6vDRwleHyX/La4eykqLL3dR//6nXsMy+1P+fa6Smk7Sv0bD/2dP//v/21fT//1DLx5bLs/+l+Lr//////////+P/jLr7u9okqKL/rejF/+He//iB8Yitvv/cU3uzyreV/9//682j3tR05tD///+o3sT////Jjtj/x+KT6mv8mf/UvKeKtYz0/47L//nx/////16enl/L1JOh1equjuWX/8Tj9rO0Wb3193RI7pOS96apysD/y8T7a/zI6dd7+eP/8//o1bn//Obt+rGV55CJO9ej1P+W/93H///+svPS7f/////WcHCqqrXD0tXbkaaY////u5Ty/53GvpvsmcD/i9D/o6P///+9////hr750o65/+3hy/jXsdDLYOK7tfL/XeNlZp7IltqcjXiT9p/M0v7///90qf//6f7i0P+gmt3/5eHzma7F0rCbuXOOreSZ6JbMs8///8v/8tX64uub7Pnd/+3//+i9jNGGyd//w/z/w5yQuc1S///o4rv/3+jNm+uiuf///8D//7+S55Py7P//7v+35v/D//9yxp3tt8bK7f93sbefrf/i/+KbwfTDeNX5u4He08H4fmXR09zCvqi6ssf/rqU0mvuuYnC5reL86L+o/3/X///////s0o//27b///+e/8nH6v/i///b9f/K/5a/mLv/7//t/4D/v9zSgXHk3rb/w/90/7KXSv///1zspsLq6+iffJb//5bHkomx/8vK0dj+//////+///+x//+P+rKohNOJwaXh2V/X53f+yv/////B9Ofy/8/uy8L/2Glpk83o0P/V2Za336rY+Pv36Xn/h5uRe+uR///u3MFJ6Kud++n/6P/V//nt/5+qr//43/+8jf/S2Gz/37fHh8uV//+n/sT+uXj/sdDN+dL/y/viom21gaL51Knm/f/z5fXb9tuc+P/r+Yz/zP/u///LzqKX//7Z9////8rV5f7u/9qy/++4y+n7r9v7uH+Gv8m1/eCh/9jL5NH7tP/wkv/g9cd0wuG4kOLSvP6m6sqUvMD//K7f2v3XsuXR0rP///DdkuuzvxP////83f/a/+T////dn8TWqf7/6dj2vkzS////us3++qaf1Zi48q///9f/vMxfkrueaM3/6rrQ9+a2eqfDp9zF9LTB/8nmz7D/rf+X6KmqtYRlw+n0/9r/////y+//0rOF0N/r6f/1nZhO27nKwf+89pr44HD2yuH3/+T/ueX///q42bi+/63F8rb//97ky1LSqtSYx93d3////6z//+qugv9/s///89vc/9r/wb7uoNG/zf72///mify3xW3/zKzRwt3/+qtih6X7////scas///Zzr30l+fJtObwx9uo/7HzxtOp85ri4e//3v+wxa7Hl+Wh9v+HiP//l47/wvysyr+d/57mvND/vObR/v/8/7D/kvP9mrzEq8bAjpWK057//8P////HxVr/eNzG/3z/6f/7jNOjuH/mx/+m/2aM/bz/6qyNvO7d/6votP///+a16f+c3Z7/l5hXuZHf/f/UyOu5s///98HQ/6vAjlfN/91hdXnD39TMYf6awaHblv/s///967v73v////3F6v+L9MG4665m2//E/9Pxktn////v5P288dTOmpvKy//42v+whubN6f//uLb/nP9mhNr///HP9mX/gv9kzGyU++qH/8X0/8r/kf3//7L/9f//ne6llf+u9crVqFD68f2h5G3////4///u/9b/kdP//////9zz+87m//H///+qpfHXWOu2pLPltJdLw3DO3Y3p7vj///H//+6/Q8L//9v//P///+T//3j4/cP/vP30lv//0Mjd//////////+91u/////8///9mv/////////44rn//8Kqbu9bkdP//+KNzcjX5/////7zyf/1zdj////8/////////8b////caelt/97s2v//JbX/////8f/////H///////8/9b//P///9T////////Ryqv/6P//9/f//////9H/////wf//3/////+y////////////9P/////////////9/+aw//8=";var Or=.7,Ys=11,ui=.491,Bs=Or*Or,O1=1/(14.78*Bs*Or),jr=.0912,ms=12.8;function fi(e,t,o){let n=atob(ci),r=new Set;for(let f=0;f<e.length;f++){let u=e[f];u.freeX=u.freeZ=u.pullX=u.pullZ=u.skyX=u.skyZ=u.sky=-0,u.slot=f,u.midX=u.dx*ui,u.midZ=u.dz*ui;let x=.071*(.13+.87*u.h/.351)*(1+.135*(u.k-.5)+.4*(u.flop/u.h-.267));u.sag=O1*x*n.charCodeAt(f)/255}function i(){r.clear();for(let f of e)f.freeX=f.freeZ=f.pullX=f.pullZ=f.skyX=f.skyZ=f.sky=0,f.opening=null}i();function d(f,u){let x=Ae(f.slot/t),p=f.slot-x*t,a=pe(0,x-Ys),s=We(o-1,x+Ys),l=pe(0,p-Ys),k=We(t-1,p+Ys),z=.747+.678*(f.h-.27)+.174*f.k;for(let g=a;g<=s;g++)for(let c=l;c<=k;c++){let v=e[g*t+c];if(v.cut<=u)continue;let b=f.x-v.x,O=f.z-v.z,L=b*b+O*O,m=b-v.midX,y=O-v.midZ,W=m*m+y*y;if(L>=jr&&W>=Bs)continue;if(W<Bs){let w=1-W/Bs,M=w*w*w*v.sag;v.pullX+=m*M,v.pullZ+=y*M}let D=v.opening;if(D||(D=v.opening={x:v.skyX,z:v.skyZ,y:v.sky,last:u,stamp:u,vx:0,vz:0},v.recorded=!1,r.add(v)),L<jr){let w=1-L/jr,M=w*w*z,U=.26*M/Math.sqrt(82e-5+L);D.x+=b*U,D.z+=O*U,D.y+=.109*M}D.last=u}}function h(f,u=!1){for(let x of r){let p=x.opening,a=u||f-p.last>.849||x.cut<f-.08,s=pe(0,f-p.stamp),l=a?1:1-Jt(-38*s);x.skyX+=(p.x-x.skyX)*l,x.skyZ+=(p.z-x.skyZ)*l,x.sky+=(p.y-x.sky)*l;let k=a?0:Jt(-ms*s),z=x.freeX-x.pullX,g=x.freeZ-x.pullZ,c=p.vx+ms*z,v=p.vz+ms*g;x.freeX=x.pullX+(z+c*s)*k,x.freeZ=x.pullZ+(g+v*s)*k,p.vx=(p.vx-c*ms*s)*k,p.vz=(p.vz-v*ms*s)*k,p.stamp=f,a&&(r.delete(x),x.opening=null,x.recorded=!1)}}return{expose:d,update:h,reset:i,work:r}}import*as bt from"../vendor/three.module.min.js";function Is(e,t,o){let n=(1-(e.z+Ut*.5)/Ut)*1.2,r=1-S(n-.03,n+.072,t.curtain?.front?1.2*t.curtain.front(e.x):t.end);return e.picked?r*(1-S(.037,.28,e.age+pe(0,t.end))):r*(o.daisies[0]===e||o.phase==="ready"?1:S(0,.29,e.age))}function C1(e=!1){return e?[[.299,.473,.392,.673,-.147,.318],[.25,.185,.389,.693,-.083,.224]]:[[-2.683,-2.921,.445,.839,.679,2.91],[-.337,-2.942,.435,.632,.674,-.225],[2.866,-2.807,.461,.818,.649,.111],[1.287,-1.292,.43,.768,.658,-2.976],[-2.098,-1.337,.462,.936,.291,.22],[-.468,-1.932,.425,.755,.426,.599],[.893,-.386,.452,.513,.849,.257],[1.019,.217,.445,.495,.822,.023],[-1.956,-.657,.453,.894,.462,-.089],[-.744,-.634,.445,.875,.552,1.505],[1.948,-.987,.421,.61,.646,.551],[2.905,-2.409,.447,.824,.604,-.429],[-2.048,.605,.42,.905,.623,-1.814],[-.764,.646,.459,.681,.38,.966],[.864,.516,.443,.945,1.082,-.111],[1.638,.594,.441,.531,.599,.129],[-3.247,1.201,.454,.815,.61,.146],[-2.851,2.294,.446,.675,.583,.483],[.803,.764,.422,.367,1.167,.091],[1.404,1.01,.443,.627,.62,.098],[-3.041,3.035,.439,.887,.576,.237],[-.39,3.333,.397,.674,.541,.286],[-.786,3.161,.36,.57,.532,.156],[2.446,2.798,.457,.93,.576,-1.28]]}async function pi(e,t,o,n,r,i){let d=[k(),k(),k()],h=await jo("daisy",812,48.8,i?.297:.336),f=Array.from({length:46},()=>new bt.Matrix4),u={...e.uniforms,uBones:{value:f},uCount:{value:0},uOnlyArms:{value:0},uFinder:{value:new bt.Vector4(0,0,0,0)},uSettle:{value:0},uRoves:{value:!1},uBodyNap:{value:1.19}},x={...u,uCount:{value:1}},p=[],a=Array.from({length:28},()=>new bt.Matrix4),s=new bt.Sphere;function l(X,G,j,$=!1){let ae=new bt.InstancedBufferGeometry;ae.setIndex(X.index),ae.boundingSphere=X.boundingSphere,Object.assign(ae.attributes,X.attributes);let R=G==="LINT",re=R||G==="FLEECE",B=new bt.ShaderMaterial({uniforms:G==="CAST"?x:u,defines:$?{[G]:1,VELVET:1}:{[G]:1},vertexShader:vr,fragmentShader:G==="CAST"?"void main(){gl_FragColor=vec4(1.);}":yr,transparent:re,depthWrite:!re}),ie=R?new bt.LineSegments(ae,B):new bt.Mesh(ae,B);if(ie.frustumCulled=!1,re&&(ie.renderOrder=R?6:5),R&&!i){let fe=2*Ae(ae.index.count*.0128);$?ae.setDrawRange(fe,ae.index.count-fe):ae.setDrawRange(0,fe)}j.add(ie),p.push([ie,G==="FLEECE"?2:1,G==="CAST",$])}l(h.plain,"FABRIC",t),l(h.plush,"FLEECE",t),l(h.ends,"LINT",t),l(h.caster,"CAST",o),i||l(h.ends,"LINT",t,!0);function k(){let X=new bt.Mesh(new bt.PlaneGeometry(.989,.989,6,6),new bt.ShaderMaterial({uniforms:{uAmount:{value:1},uTime:e.uniforms.uClock},blending:bt.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return X.renderOrder=9,t.add(X),X}let z=C1(i),g=new Float32Array(z.length),c=new bt.Quaternion,v=new bt.Vector3,b=new bt.Quaternion,O=new bt.Euler,L=new bt.Vector3,m=new bt.Vector3,y={x:-2.998,z:3.661,fold:0,v:0,wait:0,pin:!0};function W(X,G){let{x:j,z:$}=y,ae=0,R=(re,B,ie,fe,ce,Q,E)=>{let J=j-re,ne=$-B;if(J*J+ne*ne>1.34)return;let _=le(J*ie+ne*fe,ce,Q);ae=pe(ae,1-S(E,E+.086,Ue(J-_*ie,ne-_*fe)))};if(r.deck.z>2.827&&r.deck.x<-2.127){let re=K(r.angle),B=ee(r.angle),ie=j-r.deck.x,fe=$-r.deck.z,ce=qe(ie*B-fe*re),Q=ie*re+fe*B,E=(me,ze,ge)=>Ue(pe(0,me+ge),pe(0,ze+ge))-ge,J=E(qe(ce-.283)-.054,qe(qe(Q+Wt.offset)-Wt.radius)-.117,.031),ne=E(ce-.278,qe(Q)-.329,.131),_=E(ce-.194-.033*r.progress(),qe(Q+.448)-.115,.032),te=We(J,ne,_);ae=1-S(.01,.083,te)}if(n.trainers)for(let re of n.trainers){let B=re.shoe;B&&B.up<.238&&R(B.left,B.front-.059,B.a,B.b,-.103,.109,.171)}if(X.y<.36&&X.z>3.21&&X.x<-2.48&&R(X.x,X.z,K(X.yaw),ee(X.yaw),-.147,.22,.134),ae>.921?y.wait=.072:y.wait>0&&(y.wait-=G,ae=1),ae>=y.fold)y.fold=ae,y.v=0;else{let re=Math.exp(-14.16*G),B=y.fold-ae,ie=y.v+14.16*B;y.fold=ae+re*(B+G*ie),y.v=re*(y.v-14.16*G*ie),y.fold<1e-4&&(y.fold=y.v=0)}}let D=z.map(()=>({x:0,z:0,dx:0,dz:0,hold:0,rest:0,load:0,ease:0}));function w(){g.fill(-1),y.fold=y.v=y.wait=0;for(let X of D)X.x=X.z=X.dx=X.dz=X.hold=X.rest=X.load=X.ease=0}function M(X,G,j){if(!(j>0))return;i||W(X,j);let $=K(X.yaw),ae=ee(X.yaw),R=1-S(.192,.409,X.y),re=n.stance||r;if(n.end<0&&!i)for(let fe of r.daisies)ya(fe,re,j,r.blade!==!1);let B=j>1/45?2:1,ie=j/B;for(let fe=0;fe<z.length;fe++){if(g[fe]>=0)continue;let ce=D[fe],[Q,E]=z[fe],J=Q-X.x,ne=E-X.z,_=le(J*$+ne*ae,-.14,.228),te=0;if(n.trainers&&qe(Q-re.x)<.919&&qe(E-re.z)<.919)for(let be of n.trainers){let C=be.shoe;if(!C)continue;let P=Q-C.left,q=E-C.front,N=Ue(P*C.b-q*C.a,pe(0,qe(P*C.a+q*C.b)-.097)),he=1-S(.16,.284,N);te=pe(te,he);let ue=Q-re.x,V=E-re.z,I=ue-.111*be.s*ee(re.angle),se=V+.111*be.s*K(re.angle),A=We(Ue(I,se),Ue(.46*I+.54*P,.46*se+.54*q));te=pe(te,.74*(1-S(.151,.304,A)))}te>.97?ce.ease=.047:ce.ease>0&&(ce.ease-=j,te=1),ce.load=pe(te,ce.load*Math.exp(-11*j)),ce.load<5e-4&&(ce.load=0);let me=0,ze=0,ge=0;if(R&&J*J+ne*ne<.412){let be=Ue(J-_*$,ne-_*ae),C=R*(1-S(.114,.315,be));if(C>.004){ce.hold||(ce.hold=J*ae-ne*$<0?-1:1);let P=.191*C,q=(1-S(.161,.32,be))*ce.hold;me=P*(ae*q+.19*$),ze=P*(-$*q+.19*ae),ge=C,ce.rest=.312}}for(let be of G){let C=Q-be.x,P=E-be.z,q=C*C+P*P;if(q>.163||be.up<.004)continue;let N=Math.sqrt(q),he=be.up*(1-S(.229,.399,N));if(he>ge){let ue=he*.182/pe(.05,N);me=ue*C,ze=ue*P,ge=he}}if(!ge&&ce.rest<=0&&Math.abs(ce.dx)+Math.abs(ce.dz)+Math.abs(ce.x)+Math.abs(ce.z)<3e-4)continue;ce.rest-=j,ce.rest<=0&&(ce.hold=0);let Ce=22+21*ge,Oe=Math.exp(-ie*Ce*(1.08+.48*ge));for(let be=0;be<B;be++)ce.dx=(ce.dx+ie*Ce*Ce*(me-ce.x))*Oe,ce.dz=(ce.dz+ie*Ce*Ce*(ze-ce.z))*Oe,ce.x+=ce.dx*ie,ce.z+=ce.dz*ie}}function U(X){for(let G=0;G<z.length;G++){let[j,$]=z[G];g[G]<0&&r.isCut(j,$)&&(g[G]=X)}}let F=new bt.Vector3,T=new bt.Vector3,H=new bt.Vector3;function Z(X,G,j,$){let ae=0,R=0,re=0,B=0,ie=0;function fe(Q,E,J,ne,_,te,me=null,ze=null,ge=null){let Ce=n.reduced?0:K(G*1.7+te*13);if(me?(O.set(me.rx,me.ry,me.rz,"YXZ"),m.set(me.x,J,me.z)):(O.set(_+.102*Ce,te,.084*ee(te)+.056*Ce,"YXZ"),m.set(Q+.009*Ce,J,E+.004*Ce)),b.setFromEuler(O),ze?.pin){let P=1.571*ze.fold;m.z+=.119*K(P),m.y-=.12*(1-ee(P)),b.premultiply(c.setFromAxisAngle(v.set(1,0,0),2.032*ze.fold))}else if(ze){let P=Math.hypot(ze.x,ze.z);P>3e-4&&(m.x+=ze.x,m.z+=ze.z,m.y-=We(.236,P*P*6.94),b.premultiply(c.setFromAxisAngle(v.set(ze.z/P,0,-ze.x/P),P*4.16)))}if(ze?.load){let P=ze.load,q=S(.25,.959,P);m.y=xe(m.y,-.022,q),b.slerp(c.setFromAxisAngle(v.set(0,1,0),te),q),ne*=1-.365*q}if(m.y<=-.018)return;L.setScalar(ne),s.center.set(m.x,m.y-.139*ne,m.z),s.radius=.317*ne+.031;let Oe=j.intersectsSphere(s),be=Oe?f[ae++]:a[re++],C=(e.scale||2048)*ne*.203/pe(.002,m.distanceTo(X.position));if(be.compose(m,b,L),(ze||me)&&(be.elements[3]=m.x-Q,be.elements[11]=m.z-E),Oe&&!i&&(me||C>53)){let P=me?1:S(53,112,C),q=me?C:C*.724;B=pe(B,q);let N=n.visit,he=N&&N.d===ge,ue=0;he&&(ue=S(-.124,-.012,G-N.contact)*(N.off?1-S(0,.085,G-N.off):1)),be.elements[7]=P+ue;let V=ie++;if(V!==ae-1){let I=f[V];f[V]=be,f[ae-1]=I}}if(me){let P=d[R++];P.position.copy(m),P.visible=!0;let q=m.distanceTo(X.position),N=le(ne*.73)*xe(.378,1,S(1.23,3.964,q));if(!i&&$&&n.lens?.project&&q>.456){let he=n.lens.project;if(he(F.copy($)),he(T.copy(m)),T.z<1&&F.z<1&&qe(T.x-F.x)<1.32){let ue=Ue(X.aspect*(T.x-F.x),T.y-F.y),V=.181*X.projectionMatrix.elements[5]/pe(.31,-H.copy(m).applyMatrix4(X.matrixWorldInverse).z);N*=.273+.727*S(.926,2.514,ue/V)}}P.material.uniforms.uAmount.value=N*S(.017,.278,J)}}for(let Q of d)Q.visible=!1;if(!i&&n.end<1.34)for(let Q of r.daisies){if(Q.picked&&Q.age>.34)continue;let E=Is(Q,n,r);if(E<.001)continue;let J=ls(n,Q);J.y<-.008||fe(Q.x,Q.z,J.y+(Q.picked?.314*(1-E):0),J.scale*E,.7,0,J,null,Q)}for(let Q=0;Q<z.length;Q++){let[E,J,ne,_,te,me]=z[Q],ze=g[Q]<0?1:1-S(0,.091,G-g[Q]);if(ze<=.001)continue;let ge=n.stance?.angle??r.angle,Ce=le((E-r.deck.x)*K(ge)+(J-r.deck.z)*ee(ge),-.98,.242),Oe=Ue(r.deck.x+Ce*K(ge)-E,r.deck.z+Ce*ee(ge)-J),be=i?0:1-S(.294,.589,Oe);if(!i)for(let C of r.daisies){let P=(E-C.x)**2+(J-C.z)**2;P<.101&&(be=pe(be,(1-S(.052,.101,P))*Is(C,n,r)))}fe(E,J,ne*ze*(1-be*.79),_*ze*(1-be*.56),te+be*1.32,me,null,D[Q])}i||fe(y.x,y.z,.109,.609,1.171,.75,null,y);for(let Q=0;Q<re;Q++)f[ae+Q].copy(a[Q]);let ce=ae+re;for(let[Q,E,J,ne]of p){if(Q.geometry.instanceCount=E*(J?ce:ne?ie:ae),ne){let _=.031+.969*S(26,331,B),te=Q.geometry;te.setDrawRange(te.drawRange.start,2*Ae((te.index.count-te.drawRange.start)*.5*_))}Q.visible=Q.geometry.instanceCount>0}u.uCount.value=pe(1,ae),x.uCount.value=pe(1,ce)}return w(),{show:Z,reset:w,step:U,brush:M,bows:D,sprig:y,down:g,glow:d[0],glows:d,flowers:z}}var Yt=e=>({value:e}),di=new Uint32Array(Uint8Array.from(atob(Aa),e=>e.charCodeAt(0)).buffer),hs=new Int8Array(4),M1=new Uint32Array(hs.buffer);function mi(e,t,o,n,r=!1){let i=e.wake,d=e.press||0,h=r?e.h*.887:e.h;t[o]=e.x,t[o+1]=e.z,t[o+2]=(h-(i?i.y:0))*(1-d),t[o+3]=e.r,n&&e.shear?(t[o+4]=e.shear.x,t[o+5]=e.shear.z):(t[o+4]=e.dx+(e.pushX||0)+(i?i.x:0)+e.freeX,t[o+5]=e.dz+(e.pushZ||0)+(i?i.z:0)+e.freeZ),t[o+6]=e.w,t[o+7]=e.flop,t[o+8]=e.roll,t[o+9]=e.c,t[o+10]=e.k,t[o+11]=e.cut,t[o+12]=h,t[o+13]=e.dx,t[o+14]=e.dz,t[o+15]=n?e.until:d;let f=e.perch;if(f){let u=S(0,f.span,f.elapsed);t[o+16]=f.p.x+u*f.pin.x,t[o+17]=f.p.y+u*f.pin.y,t[o+18]=f.p.z+u*f.pin.z,t[o+19]=f.radius}else t[o+19]=0;return hs[0]=le(Qt(e.skyX*86),-127,127),hs[1]=le(Qt(e.skyZ*86),-127,127),hs[2]=We(127,Qt(e.sky*86)),hs[3]=i?Qt(127*i.foot):0,M1[0]}function N1(e){e.lighting=mi(e,e.row,0,!1),e.recorded=!(e.wake||e.perch||e.opening||e.press||e.pushX||e.pushZ)}function tn(e,t=!1,o=!1){let n=o?8:20,r=new at.InstancedInterleavedBuffer(new Float32Array(e*n),n),i=o?new at.InstancedInterleavedBuffer(new Float32Array(e*8),8):null,d=o?new Float32Array(e*4):null,h=e,f=-1;i&&i.setUsage(at.DynamicDrawUsage);let u=new at.InstancedBufferAttribute(new Int8Array(e*4),4,!0),x=new at.InstancedBufferAttribute(new Uint8Array(e*4),4,!0),p=new Uint32Array(x.array.buffer),a=new Uint32Array(u.array.buffer),s=o?[r,u]:[r,u,x],l=!o&&!t?new Float64Array(e):null,k=0,z=e,g=-1;function c(T){T<z&&(z=T),T>g&&(g=T)}for(let T of s)T.setUsage(at.DynamicDrawUsage);let v=[],b=0;function O(T){let H=(Z,X)=>X.forEach((G,j)=>T.setAttribute(G,new at.InterleavedBufferAttribute(Z,4,4*j)));o?(H(r,["root","tip"]),H(i,["seed","repose"])):(H(r,["root","tip","seed","repose","guest"]),T.setAttribute("dome",x)),T.setAttribute("bank",u),v.push(T)}function L(T){if(l&&T.stamp){if(l[b]===T.stamp){b++;return}l[b]=T.stamp}c(b),p[b]=di[T.slot],r.array.set(T.row,20*b),a[b]=T.lighting,b++}function m(T,H,Z){let X=20*b,G=r.array,j=H!==void 0;c(b),p[b]=di[T.slot],a[b]=mi(T,G,X,!0,j),j&&(G[X]=H,G[X+1]=Z,G[X+3]=T.r*.806,G[X+8]=T.roll+1.9,G[X+10]=1.09-T.k),b++}let y=o?new Array(e):null;function W(T,H,Z,X,G){let j=0;for(;j<G&&Object.is(T[H+j],Z[X+j]);)j++;if(j===G)return!1;for(;j<G;j++)T[H+j]=Z[X+j];return!0}function D(T,H){let Z=T.sun,X=8*Z,G=W(r.array,X,T.row,0,8)||a[Z]!==T.lighting,j=W(i.array,X,T.row,8,8),$=W(d,4*Z,T.row,16,4);return(G||H)&&(c(Z),a[Z]=T.lighting),(j||H)&&(h=We(h,Z),f=pe(f,Z)),G||j||$||H}function w(T){let H=T.sun<0;H&&(T.sun=b,y[b++]=T),D(T,H)&&(T.stamp=++k)}function M(T){let H=T.sun,Z=y[--b];H!==b&&(y[H]=Z,Z.sun=H,D(Z,!0)),T.sun=-1}function U(T=!1){(!o||T)&&(b=0)}function F(){if(g=We(g,b-1),z<=g)for(let T of s){let H=T.stride||4;T.clearUpdateRanges(),T.addUpdateRange(z*H,(g+1-z)*H),T.needsUpdate=!0}i&&h<b&&h<=f&&(i.clearUpdateRanges(),i.addUpdateRange(h*8,(We(b,f+1)-h)*8),i.needsUpdate=!0),h=z=e,f=g=-1;for(let T of v)T.instanceCount=b}return{add:O,put:t?m:L,keep:w,drop:M,start:U,finish:F,get count(){return b}}}function P1(e,t=!1,o=!0){let n=t?2:to,r=t?2:Ut,i=Qt(n/.083),d=Qt(r/.083),h=e.isCut(0,Rt-1e-4)?e.rows-2:e.rows-1,f=[],u=ft(777101);if(t)for(let p=0;p<d;p++)for(let a=0;a<i;a++){let s=((a+u(.033,.974))/i-.5)*n,l=((p+u(.033,.974))/d-.5)*r,k=.34*u(.75,1.25),z=u(.0197,.0248),g=K(s*7.2+l*1.6)*1.8+K(l*7.95-s*1.77)*1.72+K(6.5*(s+l))*.684+u(-.934,.934),c=u(.244,.613),v=u(-.032,.032),b=K(s*3.53-l*8.16)*.324+.236*K(12.5*l-7*s),O=-.702+.18*g+.587*b,L=c*k*ee(O),m=c*k*K(O),y=k*(.076+.399*u()**1.868),W=u(),D=u(0,Ee),w=u(),M=le(w*1.27-.119);k+=(.425-k)*.289*M,y+=.033*k*S(.237,.511,l),f.push({x:s,z:l,h:k,r:z,dx:L,dz:m,w:v,flop:y,roll:D,c:W,k:w,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:We(h,Ae((l+Rt)/.04))*e.cols+Ae((s+Ht)/.04)})}else{let p=atob(Ba),a=0,s=()=>p.charCodeAt(a++);for(let l=0;l<d;l++)for(let k=0;k<i;k++){let z=((k+s()/255)/i-.5)*n,g=((l+s()/255)/d-.5)*r,c=s()*367e-6-.0468,v=s()|s()<<8|s()<<16,b=s()|s()<<8,O=.255+(v&511)*(.17/511),L=O*(v>>9&511)*.001,m=(v>>18|(b&31)<<6)*3e-4-.3072,y=(b>>5)*3e-4-.3072;u(),u(),u();let W=u(.0197,.0248);u(),u(),u(),u();let D=u(),w=u(0,Ee),M=u(),U=We(h,Ae((g+Rt)/.04))*e.cols+Ae((z+Ht)/.04);f.push({x:z,z:g,h:O,r:W,dx:m,dz:y,w:c,flop:L,roll:w,c:D,k:M,wake:void 0,perch:void 0,press:0,pushX:0,pushZ:0,cut:1/0,until:-1/0,id:U})}for(let[l,k,z,g]of Ia)Object.assign(f[l],{c:k,k:z,r:g})}if(t){let p=(a,s,l,k,z,g,c,v,b,O,L,m=.0246)=>{let y=f[s*i+a];Object.assign(y,{x:l,z:k,h:z,dx:g,dz:c,w:v,flop:b*z,k:O,c:L,r:m,id:We(h,Ae((k+Rt)/.04))*e.cols+Ae((l+Ht)/.04)})};if(p(12,18,.004,.502,.424,.077,-.019,-.031,.443,.948,.193,.0247),p(13,17,.112,.461,.423,.172,-.053,-.027,.392,.866,.173,.0246),p(13,20,.113,.672,.314,.139,-.067,-.03,.406,.711,.278,.0249),p(12,16,.049,.366,.379,.02,-.099,-.022,.472,.491,.235,.0244),p(12,17,.016,.425,.391,.093,-.116,-.015,.213,.537,.164,.0245),p(13,18,.095,.526,.412,.102,-.151,-.004,.307,.912,.65,.0248),p(14,17,.19,.45,.362,.107,-.041,.006,.268,.737,.677,.0247),p(14,18,.242,.517,.384,.126,-.061,.009,.246,.682,.153,.0245),p(12,19,.048,.595,.323,.049,-.095,-.007,.351,.478,.657,.0244),p(12,20,.019,.737,.287,.078,-.086,.007,.458,.538,.499),p(12,21,.037,.809,.296,.121,-.083,.007,.484,.74,.568),p(15,18,.325,.533,.327,.135,-.035,.011,.223,.37,.782,.0237),p(15,17,.315,.456,.345,.081,-.097,.015,.278,.287,.197),p(15,19,.321,.618,.368,.173,-.079,-.012,.147,.821,.165),p(13,19,.128,.639,.355,.124,-.059,-.017,.408,.473,.32,.0241),p(12,15,.011,.299,.414,.081,-.105,.007,.203,.456,.612,.0246),p(15,16,.312,.356,.316,.113,-.128,.018,.298,.82,.405),p(12,11,.028,-.029,.309,.058,-.144,.002,.193,.734,.33),p(12,12,.034,.038,.355,.095,-.084,.022,.331,.721,.219),p(12,13,.026,.129,.349,.071,-.129,-.012,.267,.537,.121),p(12,14,.007,.18,.352,.006,-.134,-.017,.22,.751,.154,.0246),p(14,20,.244,.742,.265,.162,-.06,.017,.302,.65,.538),p(13,16,.119,.359,.415,.061,-.074,-.017,.177,.636,.138,.0248),p(14,19,.248,.607,.422,-.003,.059,-.031,.214,.354,.215,.0241),p(11,7,-.036,-.368,.261,-.023,-.023,.003,.092,.873,.651,.022),p(11,8,-.029,-.291,.261,-.023,-.023,.003,.092,.217,.318,.021),p(11,9,-.05,-.212,.261,-.023,-.023,.003,.092,.148,.813,.021),p(11,10,-.044,-.126,.261,-.023,-.023,.003,.092,.378,.672,.0215),p(11,11,-.044,-.06,.261,-.023,-.023,.003,.092,.493,.223,.0232),p(11,12,-.021,.029,.261,-.023,-.023,.003,.092,.196,.699,.0225),p(11,13,-.041,.101,.261,-.023,-.023,.003,.092,.234,.137,.0236),p(11,14,-.038,.237,.261,-.023,-.023,.003,.092,.533,.362,.0227),p(11,15,-.052,.33,.261,-.023,-.023,.003,.092,.688,.058,.0246),p(11,16,-.044,.397,.261,-.023,-.023,.003,.092,.297,.427,.0212),p(11,17,-.043,.466,.261,-.023,-.023,.003,.092,.838,.163,.0224),p(11,18,-.019,.559,.261,-.023,-.023,.003,.092,.41,.837,.0248),!o){let a=(s,l,k)=>{let z=f[s+i*l];z.pinned=k,z.room=k};a(12,18,.039),a(13,17,.071),a(12,16,.081),a(13,20,.145);for(let s=7;s<19;s++)a(11,s,.016)}}if(t&&typeof o=="string"){let p=atob(o),a=0,s=()=>p.charCodeAt(a++)<<24>>24;for(let l of f){let k=l.flop/l.h;l.x+=46e-5*s(),l.z+=46e-5*s(),l.h+=89e-5*s(),l.dx+=.00146*s(),l.dz+=.00146*s(),l.w+=74e-5*s(),l.flop=l.h*(k+.00249*s()),l.id=We(h,Ae((l.z+Rt)/.04))*e.cols+Ae((l.x+Ht)/.04)}}let x=[];if(!t)for(let p of f){let a=p.x,s=p.z,l=qe(a+1.591-.233*(s-2.62));if(s<2.255||l>.988)continue;let k=(1-S(.325,.633,l+.188*S(3.241,3.464,s)*S(-1.246,-.873,a)))*S(2.26,2.773,s),z=K(p.roll+a*9.7),g=S(3.111,3.466,s),c=.077+.124*(s-2.635)-.052*g+.045*p.k+.023*z+.062*S(.798,1,p.c)+g*(.018+.046*z+.037*p.k),v=S(-1.247,-.867,a)*S(2.669,3.081,s),b=.6+.4*K(12.63*a+9.11*s+p.roll),O=k*(1-v*(.991-.284*b))*le(1-c/p.h);if(O<=0)continue;let L=(.082+.042*p.c)*O;x.push({q:p,pinch:O,x:L*(.63+.57*z),z:L*(.35+.51*p.k)})}return{sx:i,sz:d,tufts:f,parked:x}}async function hi(e,t,o=!1,n=!0){let r=o?Vs({W:to,D:Ut,start:{x:-.36,z:.652,angle:Ge},ahead:1,cut:.74}):t.s,i=new at.Group,d=new at.Group;e.scene.add(i),e.casters.add(d);let h={...e.uniforms,uFeet:Yt(new at.Vector2),uSole:Yt(Array.from({length:4},()=>new at.Vector3(10,10,10))),uBar:Yt(new at.Vector4),uLifts:Yt(new at.Vector4(0,0,0,0)),uKnife:Yt(new at.Vector2),uCord:Yt(Array.from({length:19},()=>new at.Vector3(50,50,50))),uMuzzle:Yt(new at.Vector3(50,50,50)),uHeap:Yt(new at.Vector3(50,50,0)),uKnot:Yt(new at.Vector3(50,50,0)),uSit:Yt(new at.Vector3(50,50,0)),uPalm:Yt(new at.Vector3(50,50,0)),uSpill:Yt(Array.from({length:3},()=>new at.Vector2)),uHill:Yt(Array.from({length:3},()=>new at.Vector3(50,50,0))),uBird:Yt(new at.Vector3(50,50,0)),uStill:Yt(0),uZoom:Yt(o?.335:1),uHasMo:Yt(1)},{sx:f,sz:u,tufts:x,parked:p}=P1(r,o,n),a=new Float32Array(f*u*20);for(let je=0;je<x.length;je++){let we=x[je];we.row=a.subarray(je*20,je*20+20),o||(we.wake=we.perch=null),we.sun=-1,we.recorded=!1,we.lighting=0,we.stamp=0;let He=.141*(we.c-.5),Ke=3.863+we.c*.768;we.near2=(2.574-He)**2,we.mid2=(2.381-He)**2,we.limit2=(Ke+.113)**2,we.far2=(Ke-.113)**2,we.omit=(we.k*461.22+we.c*1.4)%1}let s=f*u,l=tn(s,!1,!o),k=tn(s),z=tn(s),g=tn(s),c=tn(s*2,!0),v=tn(s),b=tn(s),O=tn(Math.min(816,s)),L=[l,k,z,g,c,v,b,O],m=new Int16Array(6400),y=new Int16Array(s),W=new Uint8Array(s),D=new WeakMap,w=new Set;function M(){for(let je of w)je.press=je.pushX=je.pushZ=0;if(w.clear(),!o){if(r.time<2.29)for(let{q:je,pinch:we,x:He,z:Ke}of p){let Xe=1-S(.046+.246*je.k,1.306+.96*je.c,r.time);je.press=we*Xe,je.pushX=He*Xe,je.pushZ=Ke*Xe,je.recorded=!1,w.add(je)}for(let je of r.daisies){let we=Is(je,t,r);we>.001&&U(je,je.x,je.z,.142,.34,.34,.077,we)}for(let je=0;je<rt.flowers.length;je++){let we=rt.flowers[je],He=rt.down[je],Ke=He<0?1:1-S(0,.207,t.clock-He);if(Ke>.001){let Xe=1-S(.4,.42,we[2]);U(we,we[0],we[1],xe(.049+.079*we[3],.072,Xe),xe(.127+.102*we[3],.117,Xe),we[2]-.119+.026*Xe,.038,Ke)}}}}function U(je,we,He,Ke,Xe,Re,$e,tt){let it=D.get(je);if(!it){it=[];for(let lt of x){let pt=lt.x-we,ht=lt.z-He;if(pt*pt+ht*ht>.43)continue;let ct=pt+lt.dx,vt=ht+lt.dz,zt=We(Ue(ct,vt),Ue(pt+.55*lt.dx,ht+.55*lt.dz),Ue(pt,ht));if(zt>=Xe)continue;let yt=$e/(.017+Ue(pt,ht));it.push({q:lt,rx:pt*yt,rz:ht*yt,w:1-S(Ke,Xe,zt)})}D.set(je,it)}for(let{q:lt,rx:pt,rz:ht,w:ct}of it){let vt=ct*tt;lt.press=pe(lt.press,vt*pe(0,1-(Re+lt.k*.018)/lt.h)),lt.pushX+=pt*vt,lt.pushZ+=ht*vt,lt.recorded=!1,w.add(lt)}}let F=li(x,f,u),T=fi(x,f,u),H=pi(e,i,d,t,r,o),Z=$a(e,r,h,o);i.add(Z.group);let X=ii(e,t,h,i,o?null:x,F);function G(je,we,He,Ke,Xe=!1){let Re=Xe&&!o?Qa():Oo(He);we.add(Re);let $e=Mn(h,Ke,Xe,Xe&&!o),tt=He.hairs?new at.LineSegments(Re,$e):new at.Mesh(Re,$e);return He.hairs&&(tt.renderOrder=4),tt.frustumCulled=!1,je.add(tt),tt}let j=G(d,l,{coarse:!0},{FAR:1},!0),$=G(i,g,{coarse:!0},{FAR:1}),ae=G(i,z,{coarse:!0,middle:!0},{FAR:1,MID:1}),R=G(i,b,{hairs:!0,inPlay:!0,middle:!0,light:t.phone},{FAR:1,MID:1,HAIR:1}),re=G(i,k,{inPlay:!o,light:t.phone},{}),B=G(i,v,{coarse:!0,veil:!0},{VEIL:1});B.renderOrder=3;let ie=G(i,v,{hairs:!0,inPlay:!o,light:t.phone},{HAIR:1}),fe;function ce(){let je=Oo({inPlay:!0,hairs:!0,down:!0});O.add(je),fe=new at.LineSegments(je,ie.material),fe.renderOrder=ie.renderOrder,fe.frustumCulled=!1,i.add(fe)}let Q=G(i,c,{tips:!0},{TIP:1}),E=G(i,c,{tips:!0,hairs:!0},{TIP:1,HAIR:1});G(d,c,{tips:!0},{TIP:1},!0);let{attributes:J,parameters:ne}=Z.surface.geometry,{widthSegments:_,heightSegments:te,width:me,height:ze}=ne,ge=new Uint8Array(J.position.count);for(let je=0;je<ge.length;je++)ge[je]=Qt(127+J.position.getY(je)*1e5);let Ce=new at.DataTexture(ge,_+1,te+1,at.RedFormat);Ce.needsUpdate=!0,h.uNapRise=Yt(Ce),h.uBed=Yt(new at.Vector2(me,ze));let Oe=new at.InstancedBufferGeometry().copy(new at.PlaneGeometry(5,5,5,5));c.add(Oe);let be=new at.Mesh(Oe,new at.ShaderMaterial({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));if(be.frustumCulled=!1,be.renderOrder=2,i.add(be),!o){let je=new at.InstancedBufferGeometry().copy(new at.PlaneGeometry(1,1));l.add(je);let we=new at.Mesh(je,new at.ShaderMaterial({uniforms:h,transparent:!0,depthWrite:!1,vertexShader:`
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
      `}));we.frustumCulled=!1,we.renderOrder=2,i.add(we)}let C=new at.Frustum,P=new at.Matrix4,q=new Float64Array(18),N=new Set,he=0,ue=!0,V=!0,I=1,se=new Array(r.cols*r.rows),A=[];for(let je of x)(se[je.id]??=[]).push(je);function oe(je){if(se[je])for(let we of se[je])A.push(we)}let ve=(je,we)=>je.slot-we.slot;function ye(je){A.length=0,Z.refresh(je,oe,!!t.curtain),A.sort(ve);for(let we of N)Se(we.x,we.z)||(we.until=je,N.delete(we));for(let we of je<he?x:A)if(we.cut>je&&r.mask[we.id*4])if(we.cut=je,we.recorded=!1,t.curtain&&we.k<.053&&Ue(we.x-r.deck.x,we.z-r.deck.z)>.54&&Ue(we.x-r.x,we.z-r.z)>.4&&X.emit(we.x,we.h*.84,we.z,.73*K(we.roll),.63+1.17*we.c,.44+.67*ee(we.roll),we.roll,we.c,we.r*.84,.68+.83*(.5+.5*K(37*we.c))),o||T.expose(we,je),Se(we.x,we.z)){if(!o){let He=we.x-r.deck.x,Ke=we.z-r.deck.z,Xe=.633/pe(.23,Ue(He,Ke));we.shear={x:we.dx*1.3+Xe*(Ke-.447*He),z:we.dz*1.3-Xe*(He+.447*Ke)}}we.until=1e6,N.add(we)}else we.until=-1e6;rt.step(je),ue=!1,he=je}function de(){N.clear();for(let je of x)je.cut=1e6,je.until=-1e6,je.shear=null,je.recorded=!1,je.sun=-1;for(let je of L)je.start(!0);T.reset(),F.reset(),rt.reset(),X.reset(),Z.reset(),ue=!0,he=0,o&&Ze()}function ke(je,we=r){o||((t.area>0||t.end>=0&&t.end<1.32)&&(ue=!0),T.work.size&&T.update(t.clock),ue&&ye(t.clock),F.step(t,we.angle,je),X.step(je,we))}function Se(je,we){return o?qe(je)>.986||qe(we)>.986?!1:!r.isCut(je+.082,we)||!r.isCut(je-.082,we)||!r.isCut(je,we+.082)||!r.isCut(je,we-.082):!r.isCut(je+.074,we)||!r.isCut(je-.074,we)||!r.isCut(je,we+.074)||!r.isCut(je,we-.074)}function Ze(je=0){r.mask.fill(0);let we=(Ke,Xe)=>je;for(let Ke=0,Xe=0;Ke<r.mask.length;Ke+=4,Xe++){let Re=(Xe%r.cols+.5)*.04-Ht,$e=(Ae(Xe/r.cols)+.5)*.04-Rt;Re>=we(Re,$e)||(r.mask[Ke]=255,r.mask[Ke+2]=128,r.mask[Ke+3]=Re<-.4&&Re>-.76?0:255)}ye(-16);let He=[[-.222,.274,.467,.208,1.434],[-.131,.427,.73,.373,1.186],[-.129,.211,-.478,.613,1.019],[-.12,.092,-.346,.219,1.145],[-.115,-.267,.861,.42,1.054],[-.148,-.069,-.282,.196,.802],[-.119,-.42,.865,.521,.631],[-.105,.287,.774,.431,.431]];for(let[Ke,Xe,Re,$e,tt]of He)X.emit(Ke,.01876,Xe,0,0,0,Re,$e,.0171,tt,!0)}let Le=new Int16Array(s),Te=new Int16Array(s),Y=new Int16Array(s),Ve=0,Me=0;function Ne(je){Ve=Me=0;let we=0;for(let He=0;He<x.length;He++){let Ke=x[He],Xe=Ke.sun>=0,Re=Ke.cut,$e=I>=1||Ke.perch||Ke.omit<=I,tt=$e&&je<Re+.08,it=je<Ke.until+.08;Y[we]=tt?He:~He,(tt?o||!Ke.recorded||!Xe:Xe)&&we++,Le[Ve]=He,tt&&Ve++,Te[Me]=He,$e&&it&&Re<=je&&Me++}return we}function Fe(je){for(let we=0;we<je;we++){let He=Y[we];if(He<0){l.drop(x[~He]);continue}let Ke=x[He];o&&(Ke.row=a.subarray(He*20,He*20+20),Ke.recorded=!1),N1(Ke),o?l.put(Ke):l.keep(Ke)}}function Be(je,we,He){for(let Ke=0;Ke<Me;Ke++){let Xe=x[Te[Ke]],{x:Re,z:$e}=Xe,tt=je-Re,it=we-$e;if((tt*tt+it*it)*He>=13.1044||q[0]*Re+q[1]*$e<q[2]||q[3]*Re+q[4]*$e<q[5]||q[6]*Re+q[7]*$e<q[8]||q[9]*Re+q[10]*$e<q[11]||q[12]*Re+q[13]*$e<q[14]||q[15]*Re+q[16]*$e<q[17])continue;c.put(Xe);let lt=Re+.037*K(Xe.roll),pt=$e+.041*ee(Xe.roll);Xe.k>(o?.729:.867)&&r.isCut(lt,pt)&&c.put(Xe,lt,pt)}}function Ie(je,we,He=!0){h.uClock.value=we;let Ke=je.position,Xe=pe(0,qe(Ke.x)-Ht,qe(Ke.z)-Rt),Re=S(1.9,3.47,Xe);if(h.uZoom.value=o?.335:t.phone?xe(.955,.605,Re):xe(xe(.811,.92,rn(t)),.598,Re),h.uStill.value=t.reduced?1:0,h.uHasMo.value=He?1:0,h.uKnife.value.set(r.width()*.5,F.air),!o&&t.end<2&&t.axles?h.uLifts.value.fromArray(t.axles):h.uLifts.value.setScalar(0),He){let ct=o?r:t.stance||r;h.uFeet.value.set(ct.x,ct.z),h.uBar.value.set(ct.x+K(ct.angle),ct.z+ee(ct.angle),K(ct.angle),ee(ct.angle))}else h.uFeet.value.set(16,16),h.uBar.value.set(16,16,1,0);for(let ct=0;ct<4;ct++){let vt=h.uSole.value[ct];He&&t.soles?vt.copy(t.soles[ct]):vt.set(10,10,10)}ue&&ye(we),we-he>.052&&(Z.refresh(we),he=we),C.setFromProjectionMatrix(P.multiplyMatrices(je.projectionMatrix,je.matrixWorldInverse));for(let ct of L)ct.start();M();let $e=0;for(let ct of C.planes)q[$e++]=ct.normal.x,q[$e++]=ct.normal.z,q[$e++]=-.37-ct.constant-.15*ct.normal.y;let tt=Ke.x,it=Ke.z,lt=h.uZoom.value**2,pt=o||t.detail>=2?0:(je.projectionMatrix.elements[5]/.062)**2;m.fill(-1);let ht=0;Fe(Ne(we)),Be(tt,it,lt);for(let ct=0;ct<Ve;ct++){let vt=Le[ct],zt=x[vt],{x:yt,z:ro}=zt,To=tt-yt,Bt=it-ro,ao=(To*To+Bt*Bt)*lt;if(q[0]*yt+q[1]*ro<q[2]||q[3]*yt+q[4]*ro<q[5]||q[6]*yt+q[7]*ro<q[8]||q[9]*yt+q[10]*ro<q[11]||q[12]*yt+q[13]*ro<q[14]||q[15]*yt+q[16]*ro<q[17])continue;let fo=0;if(ao<zt.near2){fo=1,v.put(zt);let bo=Ke.y-zt.h*.746;To*To+Bt*Bt+bo*bo<pt*zt.r*zt.r&&O.count<816&&(fe||ce(),O.put(zt))}ao>zt.mid2&&(ao<zt.limit2&&(fo|=2,b.put(zt)),ao>zt.far2&&(fo|=4)),W[vt]=fo;let ho=We(6399,ao*24|0);y[vt]=m[ho],m[ho]=vt,ho>ht&&(ht=ho)}for(let ct=0;ct<=ht;ct++)for(let vt=m[ct];vt!==-1;vt=y[vt]){let zt=W[vt],yt=x[vt];zt&1&&k.put(yt),zt&2&&z.put(yt),zt&4&&g.put(yt)}for(let ct of L)ct.finish();fe&&(fe.visible=O.count>0),Z.pressure(we),Z.wisps(je,C),rt.show(je,we,C,h.uMuzzle.value),X.sync(C,je)}function Je(je){i.visible=d.visible=je}function _e(je=1){I=je}let rt=await H;return de(),{group:i,cast:d,s:r,tufts:x,tuft:O,near:k,middle:z,far:g,lip:c,all:l,show:Ie,step:ke,reset:de,visible:Je,swatch:Ze,refresh:ye,sunlight:T,brush:F,snippets:X,flowers:rt,floorCloth:Z,uniforms:h,amount:_e}}import*as Ho from"../vendor/three.module.min.js";var Cr=Pe(.129,.002,-1.703);var Vu=Pe(0,1,0);var ju=`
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
  }`;import*as vs from"../vendor/three.module.min.js";var At={chest:1,rump:2,head:3,eyes:4,closed:5,chin:6,nose:7,ears:[8,9],whiskers:[10,11],tail:26},vi=[0,.234,.121];var yi=[0,.149,.075],xi=[0,.136,-.098],As=[0,.163,-.173],Mr=.278,Nn=15,Nr=[[.055,.146,.08],[.059,.091,.065],[.057,.034,.103]],Pr=[[.059,.133,-.107],[.067,.081,-.142],[.064,.034,-.123]],Pn=(e,t)=>(t?12:18)+(e>0?3:0);var gi=[[-16.9,10.5,60.1],[-39.2,10.5,53.9],[-53.6,10.5,35.7],[-70.1,10.5,19.4],[-58,10.5,-.4],[-36,10.5,6.8],[-17.4,20.7,16],[-10.2,40.2,26.3],[-14.2,56.5,10.3],[-11.8,45,-9.7],[-19.9,29.9,-25.3],[-22.5,10.5,-13],[-4.1,10.5,1.1],[10.5,10.5,19],[30.1,22.8,19.4],[51.2,29.6,12.5],[47.8,36.2,-9.4],[30.6,51.7,-7.7],[23.1,49,14],[6.6,32.9,11.9],[4,29,-10.8],[3.2,10.7,-25],[4.3,20.3,-46.1],[-1.6,42.4,-42.2],[-16.3,57.9,-33.2],[-31.6,56.6,-15.9],[-37.1,43.4,2.3],[-40.9,33.1,22.8],[-27.7,20.1,36.7],[-6.1,12.4,40],[16.9,10.5,41.8],[39.6,10.5,36.8],[58.8,10.5,24],[72,10.5,4.9],[65,12.1,-17.1],[48,17,-32.1],[25.4,16.8,-27.1],[24.9,10.5,-4.8],[47.2,10.5,1.2]];var bi=38,m2=.9/bi;var h2=Pe();var X1=([e,t,o])=>Pe(1.506+(.875*e-.484*o)*.001,t*.001,2.767+(.484*e+.875*o)*.001);var F1=X1(gi[bi]);import*as wi from"../vendor/three.module.min.js";var qi=[-1,1],R1=Pe(0,0,-1),J1=xt(vi),D1=[[0,0,0],[.004,.033,-.04],[.018,.088,-.077],[.036,.145,-.074],[.073,.188,-.045],[.106,.171,-.027],[.115,.132,-.019]].map(e=>Pe(...e)),H1=[[0,0,0],[-.032,-.035,-.037],[-.091,-.059,-.044],[-.139,-.063,-.011],[-.172,-.052,.036],[-.178,.003,.072],[-.177,.05,.085]].map(e=>Pe(...e)),U1=[[0,0,0],[-.043,-.008,-.028],[-.098,.003,-.028],[-.15,.021,-.004],[-.197,.061,.031],[-.227,.11,.054],[-.225,.164,.077]].map(e=>Pe(...e)),Y1=[[0,0,0],[-.004,.03,-.043],[-.017,.065,-.072],[-.019,.112,-.081],[-.012,.151,-.054],[.015,.158,-.014],[.032,.14,.026]].map(e=>Pe(...e)),B1=[[0,0,0],[-.003,.052,-.049],[.003,.09,-.076],[.018,.133,-.087],[.029,.179,-.065],[.055,.211,-.016],[.061,.218,.039]].map(e=>Pe(...e)),I1=[[0,0,0],[.007,.049,-.017],[.012,.098,-.024],[.013,.15,-.013],[.037,.181,.036],[.067,.171,.085],[.096,.126,.122]].map(e=>Pe(...e)),A1=[[0,0,0],[.007,.052,.012],[.028,.098,.041],[.07,.132,.073],[.114,.12,.104],[.149,.067,.121],[.162,.013,.135]].map(e=>Pe(...e)),E1=[[0,0,0],[.033,.021,.039],[.066,.034,.088],[.095,.031,.139],[.095,.001,.191],[.063,-.04,.226],[.013,-.084,.235]].map(e=>Pe(...e)),Q1=[[0,0,0],[.019,-.027,.042],[.023,-.064,.096],[.004,-.094,.137],[-.045,-.107,.157],[-.104,-.11,.162],[-.164,-.113,.146]].map(e=>Pe(...e));function _1(e,t,o){let{sit:n,stretch:r,bow:i,curl:d,time:h,twitch:f,trail:u,air:x,fan:p}=o,a=D1.map(c=>c.clone());for(let c=0;c<a.length;c++){let v=a[c],b=c/(a.length-1);v.lerp(H1[c],xe(n,o.tailSit??n,b)).lerp(Y1[c],r).lerp(B1[c],i),o.tip&&v.lerp(U1[c],o.tip),v.x+=(K(3.36*h-2*b)*.035+p*.069+u*.063)*b*b,v.y+=b*((.009+.018*x)*K(h*5.1-3*b)+.043*f*b),v.z-=pe(0,b-.4)*.032*x,v.y+=.012*K(h*6.17-4.205*b)*x*b,v.y-=x*.022*f*b*b;let O=o.arch||0;v.y+=O*(.021*b-.196*(b-.5)**2*pe(0,2*b-1)),v.z+=O*(.281*pe(0,b-.79)**2-.02*K(b*Ge)),v.x*=1-.306*x*b,v.z+=i*b*b*(.063*K(8.29*h-2.8*b)-.047*o.pull),d>0&&(v.lerp(I1[c],S(.041,.287,d)),v.lerp(A1[c],S(.287,.464,d)),v.lerp(E1[c],S(.464,.721,d)),v.lerp(Q1[c],S(.721,.989,d)),v.y+=S(.597,.961,d)*S(.381,.809,b)*(.1355-t.y),v.y+=f*d*S(.65,.99,b)*.019),v.add(t)}let s=new wi.CatmullRomCurve3(a);s.arcLengthDivisions=48;let l=et(),k=R1.clone(),z=et(),g=Pe();for(let c=0;c<=Nn;c++){let v=c/Nn,b=s.getPointAt(v),O=s.getTangentAt(v);z.setFromUnitVectors(k,O),l.premultiply(z),k.copy(O),g.fromArray(As),g.z-=v*Mr,e[At.tail+c].copy(mt(g,b,l))}}function Gr(e,t={}){let o=e.bones,n={sit:0,stretch:0,bow:0,curl:0,press:0,time:0,tilt:0,nod:0,look:0,ears:0,left:0,right:0,blink:!1,twitch:0,trail:0,fan:0,air:0,inhale:0,step:0,walk:0,pull:0,reach:0,fold:0,rake:0,trailLeg:0,...t},{sit:r,stretch:i,bow:d,curl:h,press:f,time:u,tilt:x,nod:p,look:a,blink:s,inhale:l,step:k,walk:z,pull:g,reach:c,fold:v,rake:b,trailLeg:O}=n,L=n.chase||0,m=n.arch||0,y=Pe(0,.149+.006*l,.075),W=Pe(0,.136,-.098),D=Pe(0,.234+.006*l,.121),w=(G,j,$)=>G.lerp(Pe(...j),$);w(y,[0,.143+.006*l,.037],r),w(W,[0,.101,-.034],r),w(D,[0,.243+.005*l,.074],r),w(y,[0,.143,.079],i),w(W,[0,.128,-.105],i),w(D,[0,.196,.148],i),w(y,[0,.093+.011*g,.092],d),w(W,[0,.174-.026*g,-.095],d),w(D,[0,.131+.026*g,.161-.013*g],d),w(y,[-.019,.094+.0058*l,.021],h),w(W,[.087,.11+.0047*l,-.022],h),w(D,[-.126,.119+.0022*l,.093],h),W.z-=.019*L,W.y+=.011*L,y.z+=.013*L,D.y+=.013*L,D.z+=.018*L,W.z+=.016*m,W.y-=.032*m,y.y+=.023*m,D.y+=.026*m,D.z-=.002*m;let M=z*(.009-.008*ee(k*2));y.y+=M-.058*f,W.y+=.008*z-.042*f-.028*v+.043*O,D.y+=M+c*.013-.075*f,D.z+=.022*f,D.y+=.0152*De(.456,.704,.82,.987,h);let U=et(-.136*m-.418*r+.203*d+.094*f,-.741*h,0),F=et(-.181*m-.269*r+.04*i,-1.526*h,.234*h);o[At.chest].copy(mt(xt(yi),y,U,Pe(1+.043*l+.134*h+.062*i+.051*d-.087*m,1-.067*h+.021*l+.128*i+.043*d-.145*m,1))),o[At.rump].copy(mt(xt(xi),W,F,Pe(1+.034*l+.19*h+.078*i-.087*m,1-.116*r-.118*h+.03*l+.106*i-.105*m,1)));let T=o[At.head],H=p+.349*d+.191*f+.026*h+.062*i,Z=et(H,a+.321*h,x+.388*h-.02*r);T.copy(mt(J1,D,Z,Pe(1-.041*h,1-.041*h,1-.041*h)));for(let G=At.eyes;G<At.tail&&G<12;G++)o[G].copy(T);o[s||h>.702?At.eyes:At.closed].copy(Nt),o[At.chin].multiply(Dt(Pe(0,.203,.191),et(.221*g))),o[At.nose].multiply(Dt(Pe(0,.22,.19),et(.04*K(u*11.21)+.054*g)));for(let[G,j]of qi.entries()){let $=n.ears+(j<0?n.left:n.right);o[At.ears[G]].multiply(Dt(Pe(j*.076,.277,.139),et(.318*$-.343*f,j*(.337*$+.129*d),-j*($*.367+.216*i+.286*h))));let ae=S(-.311,-.699,H)*r;o[At.whiskers[G]].multiply(Dt(Pe(.031*j,.202,.197),et(.135*g+.239*ae,j*(.06*K(10.9*u+j)+.264*i+.223*ae),-j*(.104*g+.17*ae))));for(let R of[!0,!1]){let re=Pn(j,R),[B,ie,fe]=(R?Nr:Pr).map(I=>xt(I,j)),ce=B.clone().applyMatrix4(o[R?At.chest:At.rump]);R&&(ce.z+=.021*i);let Q=k+(R?0:Ge*.804)+(j>0?Ge:0),E=K(Q),J=pe(0,-ee(Q)),ne=fe.clone();ne.z+=z*E*.067,ne.y+=z*J*J*.039,w(ne,R?[.036*j,.034,.108]:[.078*j,.031,-.023],r),w(ne,R?[.053*j,.069-j*.011,.21+.012*j]:[.056*j,.046-j*.011,-.218+.012*j],i),w(ne,R?[.064*j,.034,.202+.012*j]:[.085*j,.034,-.127-.014*j],d),w(ne,R?[-.087+j*.025,.034,.125-.007*j]:[.051+.02*j,.035,.016+.038*j],h),ne.z+=f*(R?.023:.051)+v*.063,R?(ne.y-=.043*b,ne.z+=.012*b):(ne.y+=.042*O-.014*i+-.011*j*O,ne.z-=.011*O+.012*i*(.5+.5*O)),R&&(ne.y+=.033*c*(1-d),ne.z+=.016*c),ne.z+=L*(R?.034+.011*j:-.047-.004*j),ne.y+=L*(R?.016-.004*j:.007+.009*j);let _=j*(n.lead||1);ne.z+=m*(R?.039*_-.023*j:.005+.037*_-.008*j),ne.y+=m*(R?.019*_+.015*j-.015:.012*_+.002*j-.041),ne.x+=m*j*(R?.0061:.0038);let te=n.prints?.[re];te&&ne.lerp(te.p,te.weight??1);let me=R?.204*S(.624,.961,h):0;ne.y-=.034*me;let ze=ne.clone().sub(ce),ge=1-(te?.weight??(te?1:0)),Ce=.163+.034*L;if(ze.length()>Ce&&ge>0){let I=ze.length();ne.addScaledVector(ze,(Ce/I-1)*ge)}let Oe=ne.clone().sub(ce),be=Oe.length();Oe.normalize();let C=Pe(j*(.244+.347*h),0,R?-1:(r+h-.34)*2.354);C.addScaledVector(Oe,-C.dot(Oe)).normalize();let P=ce.clone().lerp(ne,.489),q=le(Math.sqrt(pe(1e-6,.068*.068-.25*be*be)),.009,.053);if(P.addScaledVector(C,q),!R){let I=ce.clone().lerp(P,.417),se=B.clone().lerp(ie,.52);w(I,[.066*j,.078,-.012],r),w(I,[.074*j,.121,-.108],d),w(I,[.067+.009*j,.082,.04+.044*j],h),w(P,[.078*j,.058,-.052],r),w(P,[.064-.018*j,.064,.034*j-.021],h),o[j<0?42:43].copy(mt(se,I,et(.11*i-.13*d-.091*r,-1.25*h,.345*h)))}o[re].copy(Vo(B,ie,ce,P)),o[re+1].copy(Vo(ie,fe,P,ne));let N=(R?.118-.094*j:2.315)*i+(R?.835*b:.141*O)+J*z*.42,he=te?xe(N,te.angle,te.weight??1):N,ue=te?.yaw!=null?xe(-.445*h+.099*j,te.yaw,te.weight??1):-.445*h+.099*j,V=1+L*.117+m*.052;o[re+2].copy(mt(fe,ne,et(he,ue,0),Pe(V,V*(1-me),V)))}}let X=xt(As);return X.y+=.007*m,_1(o,X.applyMatrix4(o[At.rump]),n),T}function Xr(e){return Pe(0,.202,.2134).applyMatrix4(e.bones[At.head]).applyMatrix4(e.root.matrixWorld)}function Es(e,t=1){let o=De(-.062,.243,.678,1.21,e);return{stretch:o,air:De(-.034,.24,.74,1.117,e),press:.698*De(-.46,-.224,-.14,.052,e)+.663*De(.93,1.087,1.124,1.411,e),reach:De(-.123,.175,.536,.865,e),trailLeg:De(-.006,.18,.276,.518,e)+.824*De(.699,1,1.048,1.204,e),rake:.533*De(.562,.84,.943,1.06,e),fold:.688*De(.481,.779,.846,1.116,e),nod:-.14+.271*K(Ge*e-.981),tilt:.075*t,ears:-.27*o+.427*De(.876,1.088,1.14,1.34,e),twitch:.679*K(5.18*e-1.1),fan:.36*t,blink:e>1.002&&e<1.145}}function Fr(e,t){let o=t.uniforms.uPads.value,n=0,r=t.uniforms.uBrush?.value;if(r)for(let[i,d]of r.entries()){let h=i?Nn-1:Nn-5;d.fromArray(As),d.z-=Mr*h/Nn,d.applyMatrix4(e.bones[At.tail+h]).applyMatrix4(e.root.matrixWorld)}for(let i of[!0,!1])for(let d of qi){let h=o[n++].fromArray((i?Nr:Pr)[2]);h.x*=d,h.applyMatrix4(e.bones[Pn(d,i)+2]).applyMatrix4(e.root.matrixWorld)}}var $1=8+2/12,X2=Pe(1.731,.002,2.63);import*as ys from"../vendor/three.module.min.js";var gf=Pe(0,1,0),bf=Pe(),wf=Pe(0,.491,0),el=Pe(1.614,0,2.284);var qf=Pe(2.2375,0,2.238),zf=Pe(-.377,.003,.026);function zi(e){let t={},o=ft(565433),n,r,i,d,h,f,u,x,p=!0,a=!0,s=!1,l=0,k=0,z=-4,g=0,c=.08,v=0,b=0,O=new Set,L,m,y,W=!1;async function D(){U.missing=!1;try{if(L=await new Promise((_,te)=>{let me=ze=>{ze?.preventDefault(),y?.terminate(),y=null,import("./effects.js?v=160889181b7").then(ge=>ge.makeFoley()).then(_,te)};try{y=new Worker(new URL("./effects.js?v=160889181b7",import.meta.url),{type:"module"}),y.onmessage=({data:ze})=>{_(ze),y.terminate(),y=null},y.onerror=y.onmessageerror=me}catch{me()}}),n&&!s&&h)M();else if(G&&!s)try{m=w(G),L=null}catch{}}catch{L=null,U.missing=!0}}function w(_){let te={},me=ze=>{let ge=Array.isArray(ze)?ze:[ze],Ce=_.createBuffer(ge.length,ge[0].length,32e3);return ge.forEach((Oe,be)=>Ce.copyToChannel(Oe,be)),Ce};for(let[ze,ge]of Object.entries(L))te[ze]=ze==="snips"?ge.map(me):me(ge);return te}function M(){Object.assign(t,m||w(n)),m=null,h.buffer=t.motor,h.loop=!0,h.connect(f),h.start(),L=null}let U={created:!1,plays:{},speed:0,quiet:!0,errors:[],missing:!1};D();let F={felt:.029,brick:.032,pop:.092,bump:.124,purr:.077,sing:.029,jump:.029,cut:.051,pickup:.158,pull:.044,tug:.043,huff:.067,sweep:.093,tea:.274,close:.05};function T(_,te=1){let me=n.createGain();return me.gain.value=te,me.connect(_),me}function H(_=2){let te=n.createBiquadFilter();return te.channelCount=_,te.channelCountMode="explicit",te}function Z(_,te,me=.67,ze=2){let ge=H(ze);return ge.type="lowpass",ge.Q.value=me,ge.frequency.value=te,ge.connect(_),ge}let X=window.AudioContext||window.webkitAudioContext,G,j=0;if(e.sound&&X)try{G=new X({latencyHint:"interactive"}),G.state==="running"&&G.suspend().catch(()=>{})}catch{}function $(){if(!X)return;n=G||new X({latencyHint:"interactive"}),G=null,U.created=!0,r=n.createGain(),r.gain.value=0,r.connect(n.destination);let _=Z(r,7904),te=H();te.type="highpass",te.frequency.value=39,te.Q.value=.61,te.connect(_),i=T(te,1.089);let me=n.createDelay(.21);me.delayTime.value=.068,me.connect(Z(T(i,.244),3187));let ze=n.createDelay(.21);ze.delayTime.value=.108,ze.connect(Z(T(i,.122),1633)),x=T(me,.721),x.connect(ze),d=T(i),d.connect(x),u=Z(i,287,.81,1),f=T(u,0),h=n.createBufferSource(),(m||L)&&M()}async function ae(){let _=n||G;if(!_||U.missing||s||!e.sound||e.stopped||e.arrival<0)return;let te=++j;try{if(_.state!=="running"&&await _.resume(),te!==j||_.state!=="running"||s)return;if(e.arrival<0||e.stopped||!e.sound){_===G&&await _.suspend();return}R(!0)}catch{}}function R(_=!1){if(++j,!(!e.sound||e.stopped||s)){if(!_&&U.missing&&!W&&(W=!0,D()),!n)try{$()}catch{U.errors.push("init"),s=!0;return}p=!1,re(!1)}}function re(_){a=!!(_||p||!e.sound||e.stopped),U.quiet=a,!(!n||s)&&(clearTimeout(l),a?(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.006),l=setTimeout(()=>{a&&n.state==="running"&&n.suspend().catch(()=>{})},42)):(n.state!=="running"&&n.resume().catch(()=>{}),r.gain.setTargetAtTime(.947,n.currentTime,.017)))}function B(_,te){let ze=e.lens.camera.matrixWorld.elements,ge=_-ze[12],Ce=te-ze[14],Oe=Ue(ge,Ce);return[le((ge*ze[0]+Ce*ze[2])/pe(.42,Oe)*.987,-.823,.823),1-.726*S(1.281,7.664,Oe)]}function ie(_,te,me,ze=1,ge=0,Ce=0){if(a||!n||s||!t.motor)return;let Oe=_==="cut"?t.snips[b++*5%t.snips.length]:t[_];if(!Oe)return;let[be,C]=te==null?[0,1]:B(te,me),P=ze*C*F[_];if(P<1e-4)return;let q=n.createBufferSource();q.buffer=Oe,q.playbackRate.value=ge||o(.923,1.086);let N=T(d,P);if(n.createStereoPanner){let he=n.createStereoPanner();he.pan.value=le(be+(_==="cut"?o(-.286,.276):0),-.96,.96),q.connect(he),he.connect(N)}else q.connect(N);q.start(n.currentTime+Ce),O.add(q),q.onended=()=>{O.delete(q),q.disconnect(),N.disconnect()},U.plays[_]=(U.plays[_]||0)+1}function fe(){if(!(!n||s)){for(let _ of O)try{_.stop()}catch{}O.clear(),f.gain.cancelScheduledValues(n.currentTime),f.gain.setTargetAtTime(0,n.currentTime,.015),d.gain.setTargetAtTime(0,n.currentTime,.003),d.gain.setTargetAtTime(1,n.currentTime+.029,.006)}}function ce(){fe(),k=v=b=0,z=-4,c=.08,g=0,U.speed=0,U.plays={}}function Q(_){if(a||!n||s||!t.motor)return;let{s:te,area:me,end:ze}=e,ge=ze<0&&te.phase==="mowing",Ce=le(qe(te.v)/1.4),Oe=me>0?le(me/pe(.001,te.width()*_)):0,be=n.currentTime,C=ge?60+35*Ce-1.781*Oe+.869*K(be*7.1)+.536*K(be*11.939):44;if(U.speed=C,e.clock-v>.023||v===0){h.playbackRate.setTargetAtTime(C/64,be,ge?.091:.17),u.frequency.setTargetAtTime(331+Ce*168-62*Oe,be,.077);let P=ge?(.056+.011*Oe+.013*Ce)*(e.first?1.064:1):0;f.gain.setTargetAtTime(P,be,ge?.037:.133),v=e.clock}if(ge&&me>0&&(g+=me,e.clock-z>c||g>.216)){let q=le(g/.105);ie("cut",te.deck.x,te.deck.z,(.363+.415*Oe+.38*q)*o(.582,1.103),o(1.028,1.298)-.217*q),c=(o()<.692?o(.058,.086):o(.106,.168))*(.924+.215*q)/(Ce*.473+.502),z=e.clock,g=0}te.picked>k&&(k=te.picked,ie("pickup",null,null,1,2**((k-1)/6)))}function E(){ie("sweep")}function J(){fe()}function ne(){++j,y?.terminate(),G&&G.close().catch(()=>{}),n&&!s&&(s=!0,clearTimeout(l),n.close().catch(()=>{}))}return typeof window<"u"&&window.addEventListener("pagehide",_=>{_.persisted||ne()}),e.note=ie,{wake:R,hush:re,note:ie,step:Q,reset:ce,finish:E,jump:J,report:U,close:ne,autoplayIntro:ae,get audible(){return!a&&!s&&!!t.motor&&n?.state==="running"},get context(){return n},get output(){return r},samples:t}}import*as _s from"../vendor/three.module.min.js";import*as Co from"../vendor/three.module.min.js";var ki=[[-.29,.051],[-.169,.022],[-.044,.058],[.056,.062],[.111,.034],[.146,.026],[.169,.006],[.214,0]],tl=[[.031,-.115,.041],[.105,-.121,.096],[.17,-.126,.101],[.255,-.104,.069],[.33,-.149,.01],[.362,-.167,-.038],[.394,-.178,-.106],[.412,-.187,-.166]],Si=[.14,.05,.012,.007,.005,0,0,.031,.091,.254,.764,1.02,.431,-.536,-.427,.174,.59,.131,.023,.009,.006];function Ki(e,t,o){let n=ki.length,r=new Co.BufferGeometry,i=[],d=new Co.BufferAttribute(new Float32Array(n*18),3).setUsage(Co.DynamicDrawUsage);r.setAttribute("position",d);let h=new Co.Mesh(r,new Co.MeshBasicMaterial);h.frustumCulled=!1,h.visible=!1,e.casters.add(h);for(let x=0;x<3;x++)for(let p=0;p<n-1;p++){let a=(x*n+p)*2,s=[a,a+1,a+2,a+2,a+1,a+3];i.push(...s,...s.reverse())}r.setIndex(i);for(let[x,[p,a]]of ki.entries())d.setXYZ(2*x,p,.022,a),d.setXYZ(2*x+1,p,.022,-a);let f=-100;function u(){let x=o.cross;if(h.visible=x>=-1.93&&x<1.776&&!t.reduced&&t.end<0,!h.visible)return;let p=Ae((x+1.029)*12),a=s=>Si[We(Si.length-1,pe(s,0))];if(f!==p){let s=2*n;for(let l of[-1,1]){let k=a(p)+.14*l;for(let[z,g,c]of tl){let v=.62*(a(p-1)-a(p))*pe(0,z-.19),b=K(k)*z+v,O=ee(k)*z*l;d.setXYZ(s++,g,b,O),d.setXYZ(s++,c,b+.011,O)}}f=p,d.needsUpdate=!0}h.position.set(-8.113+4.018*x,5.383-.042*x+.023*K(6.9*x),10.673-.469*x)}return{flap:h,show:u}}import{Vector3 as Gn}from"../vendor/three.module.min.js";import{Vector3 as ol}from"../vendor/three.module.min.js";var so={x:.973,y:.024,z:8.4,angle:Ge+.12},nl=e=>({x:e.x,z:e.z}),vn=(e,t,o)=>({x:e.x+o*K(t),z:e.z+o*ee(t)}),hn=(e,t,o)=>({x:xe(e.x,t.x,o),z:xe(e.z,t.z,o)}),Rr=(e,t)=>ut(t.x-e.x,t.z-e.z),sl=(e,t)=>Ue(e.x-t.x,e.z-t.z);function rl(e){let t=so.angle,o=.222,n=vn(so,t,-.121),r=vn(n,t-Ge*.5,-o),i=L=>vn(r,L-Ge*.5,o),d=nl(e),h=i(0),f=Rr(d,h)+le(Qe(e.yaw-Rr(d,h)),-.343,.343),u=vn(d,f,1.16),x=vn(h,Ge,.851),p=[d];for(let L=1;L<=103;L++){let m=L/103,y=hn(d,u,m),W=hn(u,x,m),D=hn(x,h,m);p.push(hn(hn(y,W,m),hn(W,D,m),m))}let a=p.length-1;for(let L=1;L<=63;L++)p.push(i(t*L/63));let s=p.length-1;for(let L=1;L<=16;L++)p.push(hn(n,so,L/16));let l=0,k=f,z=p.length-1;for(let L=0;L<p.length;L++){let m=p[L],y=p[pe(L-1,0)],W=Rr(y,p[We(L+1,z)]);m.a=k+=Qe(W-k),l+=sl(y,m),m.d=l}let g=p[a].d,c=0,v=0;for(let L=0;L<p.length;L++){let m=p[L],y=p[pe(L-1,0)],W=S(g-.552,g+.037,m.d),D=xe(1.295,.601,W)*(.327+.673*S(0,.263,l-m.d));c+=(m.d-y.d)/D,v+=(m.d-y.d)/xe(.381,.237,W),m.t=c,m.step=v,m.curve=W}let b=(Math.round(v-.274)+.274)/v;for(let L of p)L.step*=b;v*=b;function O(L,m){let y=0,W=z;for(;W-y>1;){let F=W+y>>1;p[F][m]>L?W=F:y=F}let D=p[y],w=p[W],M=le((L-D[m])/(w[m]-D[m])),U=F=>xe(D[F],w[F],M);return{x:U("x"),z:U("z"),step:U("step"),a:U("a"),curve:U("curve")}}return{at:O,time:c,steps:v,turn:p[a].t,out:p[s].t}}function Wi(e,t,o){let n=Pn(t,o),r=(o?t>0:t<0)?.5:0,i={p:new ol,angle:0,yaw:0,weight:0},d=[];for(let f=-1;f<=Math.ceil(e.steps)+2;f++){let u=f+r,x=e.at(u,"step"),p=u>=e.steps,a=t*(p?o?.036:.078:o?.053:.062),s=p?o?.108:-.023:o?.089:-.098,l=p?so.angle:x.a,k=vn(vn(p?so:x,l,s),l+Ge*.5,a);d[f+1]={...k,a:l+.099*t,last:p}}function h(f,u,x){let p=Ae(x-r),a=d[We(p+1,d.length-2)],s=d[We(p+2,d.length-1)],l=a.last?0:le((x-p-r-.207)/.586),k=(1.29-.866*l)*l*l+.576*l,z=xe(a.x,s.x,k)-f.x,g=xe(a.z,s.z,k)-f.z,c=K(l*Ge),v=.037*c,b=f.yaw;i.p.set(z*ee(b)-g*K(b),so.y-f.y+.034+v,z*K(b)+g*ee(b)),i.yaw=Qe(xe(a.a,s.a,k)-b),i.angle=c*(.425-.549*l),i.weight=S(0,.244,u),i.down=l===0||l===1}return{pin:i,id:n,touch:h}}function Jr(e){let t=rl(e),o=[-1,1].flatMap(f=>[Wi(t,f,!0),Wi(t,f,!1)]),n=Object.fromEntries(o.map(f=>[f.id,f.pin])),r=0,i=e.y;function d(f){let u=r+=f,x=t.at(u,"t");e.x=x.x,e.z=x.z,e.yaw=x.a,e.y=xe(i,so.y,S(0,.213,u));let p=pe(0,u-t.time),a=x.step+p*2.71;for(let s of o)s.touch(e,u,a);e.pace=Ee*a,p>.588&&(e.mode="bench",e.t=0)}function h(){let f=Ae(r*12)/12,u=t.at(f,"t"),x=S(t.time-.149,t.time+.366,f),p=K(Ge*S(t.turn-.41,t.out+.08,f)),a=1-S(.017,.267,f),s=K(Ge*S(-.036,.272,f));return{look:.51*p,tilt:-.19*p,trail:-.91*p,nod:-.073+.081*ee(2*Ee*u.step)-.161*p+.181*K(Ge*x)+.184*s,ears:-.482*s-.236*x,press:.647*s,fold:.19*a,trailLeg:.61*a,tailSit:S(t.time+.014,t.time+.526,f),fan:K(f*4.26)*.46-.94*p,walk:(1-.53*u.curve)*(1-x)*(1-a),sit:x,step:u.step*Ee,prints:n}}return{advance:d,pose:h,path:t,get time(){return r}}}var Xt=(e,t,o=0)=>({x:e,z:t,y:o}),Gt=(e,t,o,n=0)=>Xt(e.x+o*K(t),e.z+o*ee(t),n),nt=(e,t)=>Ue(e.x-t.x,e.z-t.z),qt=(e,t)=>ut(t.x-e.x,t.z-e.z),Uo=(e,t,o)=>e+le(Qe(t-e),-o,o),xs=(e,t,o,n)=>(e.x=xe(t.x,o.x,n),e.z=xe(t.z,o.z,n),e.y=xe(t.y,o.y,n),e),oo=(e,t,o)=>{let n=o.x-t.x,r=o.z-t.z,i=le(((e.x-t.x)*n+(e.z-t.z)*r)/pe(1e-5,n*n+r*r));return Ue(e.x-t.x-n*i,e.z-t.z-r*i)},Qs=(e,t,o=1.4)=>nt(e.deck,t)>o&&nt(e,t)>.88,go=(e,t,o=0)=>!e.isCut(t.x,t.z)&&(!o||!e.isCut(t.x-o,t.z)&&!e.isCut(t.x+o,t.z)&&!e.isCut(t.x,t.z-o)&&!e.isCut(t.x,t.z+o)),Xn=(e,t,o)=>e+Qe(t-e)*o,Fn=e=>Xt(e.x,e.z,e.y),yn=e=>Ae(e*12+1e-5)/12,Rn=(e,t)=>Math.max(0,ee(qt(e,t)-e.angle)),Yo=Xt(so.x,so.z,so.y),Dr=Xt(-5.058,-1.315,1.459),al=Xt(-5.058,2.79,1.459);function Li(e){let{s:t}=e,o={},n={},r=[],i=[{},{},{}],d=ba(e,o,i[0]),h=()=>e.lens.camera.aspect<.84,f=()=>qs(e.lens.camera.aspect);function u(){let{index:C,x:P,z:q,y:N,yaw:he}=f();Object.assign(o,{perch:C,trail:null,x:P,z:q,y:N-.054,yaw:he})}let x,p,a=0,s=0,l=null,k=0;function z(C,P,q,N=1){e.note?.(C,P,q,N)}function g(){x=ft(77843),u(),Object.assign(o,{earliest:e.clock+8.017,late:e.clock+11.72,seek:0,mode:"hide",t:0,stroll:null,bound:null,hop:null,id:0,face:0,pose:{},wait:x(8,11.8),run:0,pace:0,target:null,ear:1,murmur:0}),Object.assign(n,Xt(t.deck.x,t.deck.z,.474),{mode:"button",t:0,yaw:1.525,wait:x(5.6,8.8),pose:{},wing:0,count:0,flight:null,search:0,cross:-100,passes:0,peck:0,press:null});for(let[C,P]of i.entries())Object.assign(P,Xt(C===0?1.78:C===1?-3.93:3.97,C===0?.75:C===1?-.593:1.61,.702),{phase:C*1.9,yaw:0,pitch:0,bank:0,t:0,top:0,bottom:0,visible:!0});d.reset(),r.length=0,p=-1,a=0,l=null,k=0,s=1.62,e.bump=0,Oe(0)}function c(C,P,q=1.438){if(oo(t.deck,C,P)<q||oo(t,C,P)<.871)return!1;let N=(C.x+Ht)/.04,he=(C.z+Rt)/.04,ue=(P.x+Ht)/.04,V=(P.z+Rt)/.04,I=Ae(N),se=Ae(he),A=Ae(ue),oe=Ae(V),ve=ue>N?1:-1,ye=V>he?1:-1,de=qe(V-he),ke=qe(ue-N),Se=(ve>0?I+1-N:N-I)*de,Ze=(ye>0?se+1-he:he-se)*ke;for(;;){if(I<0||I>=t.cols||se<0||se>=t.rows||t.mask[(I+se*t.cols)*4])return!1;if(I===A&&se===oe)return!0;I!==A&&(Se<Ze||se===oe)?(Se+=de,I+=ve):(Ze+=ke,se+=ye)}}let v=new Gn,b=new Gn,O=new Gn,L=new Gn,m=0;function y(C,P){let{camera:q,project:N}=e.lens;if(!N)return 0;let{from:he,to:ue,ang:V,high:I}=C,se=xe(he.x,ue.x,.47)-P.x,A=xe(he.z,ue.z,.47)-P.z,oe=I+.338,ve=K(V),ye=ee(V),de=q.position.x-se,ke=q.position.z-A,Se=(de*ve+ke*ye)/pe(.01,Ue(de,ke)),Ze=S(-.351,.156,Se)*(1-S(.657,.984,Se));if(N(v.set(se+ve*.176,oe,A+ye*.176)),N(b.set(se+ve*.458,oe+.214,A+ye*.458)),v.z>1||qe(v.x)>1.062||qe(v.y)>.89)return-.843;let Le=Ue((v.x-L.x)*q.aspect,(v.y-L.y)*.797),Te=e.first?0:1-S(-.033,.141,Le-m),Y=1-S(.703,.976,pe(qe(v.x),qe(b.x)));for(let Ve of t.daisies){if(Ve.picked)continue;N(O.set(Ve.x-P.x,.471,Ve.z-P.z));let Me=Ue((O.x-v.x)*q.aspect,O.y-v.y);Y-=.614*(1-S(.073,.275,Me))}return(.476+3.371*Ze)*Y-3.213*Te+.387*Se}function W(){if(e.lens.project){let oe=Ko(e),{camera:ve,project:ye}=e.lens;ye(L.set(oe.x,1.093,oe.z)),m=.36/(Math.tan(.5*ve.fov*Ge/180)*pe(.21,nt(oe,ve.position)))}let C=pe(-.532,We(1.4,t.v)),P=[0,.438,1.173,2.053,2.831].map(oe=>{let ve=Gt(t.deck,t.angle+le(t.turn,-.79,.79)*We(.41,.5*oe),oe*C);return ve.x=le(ve.x,-3.12,3.12),ve.z=le(ve.z,-3.27,3.27),ve}),q=[.684,1.496,2.386].map(oe=>{let ve=Gt(t.deck,t.angle,oe*C);return Xt(le(ve.x,-3.12,3.12)-t.deck.x,le(ve.z,-3.27,3.27)-t.deck.z)});function N(oe,ve,ye){let de=P[ye],ke=P[ye+1],Se=P[ye+2];return We(oo(ke,oe,ve),oo(Se,oe,ve),oo(oe,de,ke),oo(ve,ke,Se))}let he=-1/0,ue=null,V=Fn(o),I=x()<.588?2:3,se=e.lens.camera.position,A=se?qt(V,se):t.angle+Ge;for(let oe=0;oe<124;oe++){let ve=oe===0?qt(o,i[0]):x(0,Ee),ye=V,de=[];for(let Le=0;Le<I;Le++){let Te=null;for(let Y=0;Y<4;Y++){let Ve=le((Le?x(-2.362,2.362):x(-.457,.457))+.472*Y*(Y%2===0?-1:1),-2.403,2.403),Me=oe%2?1:-1,Ne=se?qt(ye,se)-Me*x(1.032,1.483):ve,Fe=A+Ge+Me*x(-.341,.473),Be=Y||oe<79?ve+Ve:Le===0?Fe:ve+le(Qe(Ne-ve),-2.316,2.316),Ie=Gt(ye,Be,oe>=79&&!Le?x(.879,1.086):x(.621,1.088),.161);if(!(qe(Ie.x)>3.176||qe(Ie.z)>3.311||!go(t,Ie,.075)||!c(ye,Ie,1.558))&&!r.some(Je=>!Je.flat&&nt(Je,Ie)<.485)){Te={from:ye,to:Ie,ang:Be,span:x(.461,.554),high:x(.267,.386),side:Le%2?-1:1},de.push(Te),ye=Ie,ve=Be;break}}if(!Te)break}if(de.length<2)continue;let ke=1-qe(ee(de[0].ang-t.angle)),Se=0;for(let Le=0;Le<de.length;Le++){let Te=N(de[Le].from,de[Le].to,Le);Se-=(1-S(1.15,1.631,Te))*(Le===0?13.341:Le===1?8.203:4.294)}let Ze=Rn(t,ye)*1.01+Rn(t,de[0].to)*.91+.677*D(ye)+.471*ke+.312*de.length+.32*ee(de[0].ang-qt(o,i[0]))+.11*x()+Se+y(de[0],q[0])+.919*y(de[1],q[1])+(de[2]?.647*y(de[2],q[2]):0);Ze>he&&(he=Ze,ue=de)}return ue?(o.mode="hunt",o.hop=ue,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=e.clock+8.021,o.late=e.clock+11.79,o.seek=0,!0):!1}function D(C){let P=Math.sin(t.angle-qt(t,C));return S(.78,.384,qe(P+.19))*(1-S(4.14,5.88,nt(t,C)))}function w(C){let P=-999,q=null,N=Gt(t.deck,t.angle,We(pe(t.v*2.226,0),3.29));for(let he=0;he<108;he++){let ue=he===0?qt(o,Yo):he===1?qt(t.deck,o):x(-Ge,Ge),V=Gt(o,ue,he===0&&C?We(2,nt(o,Yo)):x(.813,3.967)),I=Xt(le(V.x,-3.216,3.216),le(V.z,-3.32,C?so.z:3.328));if(nt(o,I)<.38)continue;let se=oo(t.deck,o,I)<We(.944,nt(o,t.deck)-.014)||oo(t,o,I)<We(.725,nt(o,t)-.014),A=go(t,I),oe=We(2.63,nt(t.deck,I)),ve=C?(nt(o,Yo)-nt(I,Yo))*1.708+1.23*ee(qt(o,I)-qt(o,Yo)):(A?6.4:0)+(go(t,I,.159)?1.4:0)+1.04*D(I)+.88*Rn(t,I)-.523*nt(o,I),ye=oo(I,t.deck,N),de=S(2.522,3.264,pe(qe(I.x),qe(I.z))),ke=C?0:3.51*S(.875,1.746,ye)-1.91*de+1.03*(1-S(1.978,2.812,oe))+.55*Rn(t,I),Se=ve+oe*.92+(oe>1.675?2.89:0)-22*se-.12*x()+ke;Se>P&&(P=Se,q=I)}o.trail=null,o.t=0,o.mode=C?"retire":"bolt",o.hop=null,o.target=q||Gt(o,qt(t.deck,o),1),C&&oo(t.deck,o,Yo)>1.25&&oo(t,o,Yo)>.82&&(o.target=Yo)}function M(C,P,q,N){let he=P.x-C.x,ue=P.z-C.z,{x:V,z:I}=t.deck,se=We(V,2.55),A=pe(V,-2.55),oe=We(I,2.7),ve=pe(I,-2.7),ye=[0,1];function de(ke,Se,Ze,Le){if(!(Ze===Le||qe(Se)<1e-8))for(let Te of[Ze,Le]){let Y=(Te-ke)/Se;Y>0&&Y<1&&ye.push(Y)}}de(C.x,he,se,A),de(C.z,ue,oe,ve),ye.length>2&&ye.sort((ke,Se)=>ke-Se);for(let ke=1;ke<ye.length;ke++){let Se=ye[ke-1],Ze=ye[ke],Le=.5*(Se+Ze),Te=C.x+he*Le,Y=C.z+ue*Le,Ve=Te-le(Te,se,A),Me=Y-le(Y,oe,ve),Ne=Ve===0&&se!==A?0:he,Fe=Me===0&&oe!==ve?0:ue,Be=q+Le*N,Ie=Ne*Ne+Fe*Fe-N*N,Je=Ve*Ne+Me*Fe-Be*N,_e=Ve*Ve+Me*Me-Be*Be,rt=Ze-Le,je=Ie>0?le(-Je/Ie,-rt,rt):Je<0?rt:-rt;if(_e+je*(2*Je+Ie*je)<0)return!1}return!0}function U(C,P){let q=pe(0,-P),N=1.482+1.4*q,he=C.span*1.4,ue=nt(o,t.deck),V=oe=>qe(oe.x)<3.192&&qe(oe.z)<3.319&&go(t,oe,.038)&&M(o,oe,N,he)&&c(o,oe,1.457)&&!r.some(ve=>!ve.flat&&nt(ve,oe)<.485);if(ue<N)return!1;if(V(C.to))return!0;let I=C.ang,se,A=-1/0;for(let oe=0;oe<27;oe++){let ve=I+(oe%2?1:-1)*Math.ceil(oe*.5)*.238,ye=oe%3===2?.714:We(1.137,C.span*2.185),de=Gt(o,ve,ye,.161);if(!V(de))continue;let ke=Gt({x:0,z:0},t.angle,le(t.v,-.43,1.4)*(C.span*.47+q)),Se=y({from:o,to:de,ang:ve,high:C.high},ke),Ze=ee(ve-I)+.419*ee(ve-o.yaw)+.123*We(3,nt(de,t.deck))+.337*Se;Ze>A&&(A=Ze,se=de)}if(!se)return!1;C.to=se,C.ang=qt(o,se);for(let oe=o.id+1;oe<o.hop.length;oe++){let ve=o.hop[oe],ye=ve.from=o.hop[oe-1].to,de=nt(ye,ve.to);(de<.52||de>1.143)&&(ve.to=Gt(ye,ve.ang,.864,.161)),ve.ang=qt(ye,ve.to)}return!0}function F(C){let P=o.hop[o.id];if(o.t<C&&(o.t<0&&o.t>=-.167&&!P.sighted&&(t.phase!=="ready"||!P.lead)&&(P.sighted=!0,U(P,o.t)),o.t>=0&&o.t-C<0&&!U(P,o.t))){w(!1);return}let{from:q,to:N,ang:he,span:ue,high:V}=P,I=o.t/ue;if(!c(o,N,I>0?1.429:1.446)||!go(t,o)){w(!1);return}let se=le(I);xs(o,q,N,se),o.y+=V*4*se*(1-se);let A=o.hop[o.id+1],oe=A?Xn(he,A.ang,S(.929,1.521,I)):he;o.yaw=Uo(o.yaw,oe,7.916*C),I>1.418?(o.id++,o.id===o.hop.length?(o.mode="hide",o.hop=null,o.t=0,o.ear=x()<.5?-1:1):o.t=-.123):o.t>=0&&o.t-C<0&&(k++,z("jump",o.x,o.z))}function T(C){if(!o.bound){let se=xe(o.x,so.x,.383),A=Xt(le(se,-2.533,2.488),5.211,so.y);o.bound={from:Fn(o),foot:A,u:0,T:.733+We(.078,qe(A.x-o.x)*.038)},z("jump",o.x,o.z,.632)}let P=o.bound,{from:q,foot:N,T:he}=P,ue=C/he,V=We(1,ue/pe(.001,1-P.u));P.u=We(1,P.u+ue);let I=qt(o,N);o.yaw=Uo(o.yaw,I,C*8.73),o.x=xe(o.x,N.x,V),o.z=xe(o.z,N.z,V),o.y=xe(q.y,N.y,P.u)+2.62*P.u*(1-P.u),P.u>=1&&(o.bound=null,o.pace=0,o.stroll=Jr(o),o.stroll.advance(0))}function H(C){let P=o.mode==="retire";if(P&&o.z>5.197){o.stroll??=Jr(o),o.stroll.advance(C),o.mode==="bench"&&(o.stroll=null);return}if(P&&(o.bound||o.z>=3.142)){T(C);return}let{target:q}=o,N=nt(o,q);if(N<.052){if(P){if(q!==Yo){w(!0);return}o.mode="bench",o.t=0,o.y=so.y;return}if(!Qs(t,o,1.576)||!go(t,o)){w(!1);return}o.mode="hide",o.t=0,o.wait=pe(.547,o.wait);return}let he=nt(t.deck,o)<1.475||nt(t,o)<.883;if(o.t>.195&&he&&(!Qs(t,q,1.462)||oo(t.deck,o,q)<.832||oo(t,o,q)<.764)){w(P);return}let ue=qt(o,q),V=1-S(.716,1.412,We(nt(t.deck,o),nt(t,o)+.203));V>0&&(ue=Xn(ue,qt(nt(t,o)+.203<nt(t.deck,o)?t:t.deck,o),.96*V));let I=P?xe(1.295,2.331,S(2.612,3.152,o.z)):1.976,se=We(N,C*xe(I,3.112,V)*xe(.429,1,S(0,.311,N)+V*.6));o.yaw=Uo(o.yaw,ue,C*18.52),o.x+=K(ue)*se,o.z+=ee(ue)*se,o.pace+=se*Ee/.512;let A=go(t,o)?.132:P?.026:.019;o.y=wo(o.y,A,14,C),o.t>2.87&&!P&&w(!1)}function Z(C){if(k||o.target||o.wait>2.41||t.phase!=="ready"||e.first||e.reduced)return!1;let P=o.wait,q=_r[o.perch],[N,he]=q[0],ue=ut(N,he);if(!o.trail){if(P<2.298)return!1;o.trail={x:o.x,z:o.z,pace:0,u:0,a:ue,from:o.yaw}}let V=o.trail,I=S(1.948,.22,P);if(V.pace=De(.14,.536,1.841,2.39,2.41-P),o.pace+=Ue(N,he)*(I-V.u)*Ee/.512,V.u=I,o.x=V.x+N*I,o.z=V.z+he*I,V.a=Xn(ue,q[1][0],S(.53,.018,P)),P>1.902?o.yaw=xe(V.from,V.a,S(2.421,1.941,P)):o.yaw=Uo(o.yaw,V.a,6.625*C),o.y=.078-.057*V.pace+.008*K(2*o.pace)*V.pace,P>0)return!0;o.trail=null;let se=Fn(o),A=[];for(let[oe,ve]of q.slice(1).entries()){let[ye,de,ke,Se,Ze]=ve,Le=oe?.491:.486,Te=Gt(se,ye,de,.161);if(!c(se,Te,1.476)||!M(se,Te,1.482,Le*1.4))return!1;A.push({from:se,to:Te,ang:ye,span:Le,high:ke,lead:Se,drift:Ze,side:oe===0?1:-1}),se=Te}return o.mode="hunt",o.hop=A,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=e.clock+8.021,o.late=e.clock+11.79,o.seek=0,!0}function X(){if(t.phase!=="mowing"||!e.lens.project)return o.wait<=0;if(e.clock>=o.late)return!0;if(e.clock<o.earliest||e.clock<o.seek||o.t<.17)return!1;o.seek=e.clock+.164;let C=le(t.v,-.36,1.4)*.78,P=e.lens.project(v.set(o.x-C*K(t.angle),.683,o.z-C*ee(t.angle))),q=qe(P.x),N=qe(P.y);return!(P.z>1||N>.801||qe(t.turn)>.693||q>1.172||o.wait>.246&&(q>.832||N>.61||qe(t.turn)>.256))}function G(C){o.t+=C,o.wait-=C;let P=o.mode==="retire"||o.mode==="bench";if(o.mode==="bench")return;let q=o.mode==="hunt"&&o.t>=C&&o.t<o.hop[o.id].span+C;if(!P&&!q&&t.progress()>=.75&&w(!0),o.mode==="hide"||o.mode==="hunt"){if(!Qs(t,o,1.428)||!go(t,o))w(!1);else if(o.mode==="hide"&&!Z(C)){o.trail=null;let N=t.phase==="ready"&&!k?o.yaw:qt(o,t);o.yaw=Uo(o.yaw,N,1.312*C),o.y=wo(o.y,.078,4,C),X()&&!W()&&(o.wait=.396,o.seek=e.clock+.39,o.earliest=o.seek,o.late=pe(o.late,o.seek))}}if(o.mode==="hunt"?F(C):(o.mode==="bolt"||o.mode==="retire")&&H(C),o.z<4.38)for(let N of[t,t.deck]){let he=nt(N,o),ue=N===t?.576:.846;if(he<ue){let V=qt(N,o);o.x+=K(V)*(ue-he),o.z+=ee(V)*(ue-he)}}o.murmur-=C,o.murmur<=0&&nt(o,t.deck)<1.757&&t.phase==="mowing"&&(z("purr",o.x,o.z),o.murmur=4.6)}function j(C,P){for(let q=0;q<3;q++){let N=i[q],he,ue,V,I,se=3.86,A=P+N.phase;if(q===0)if(o.mode==="hunt"){let Te=o.hop[o.id];I=Te.ang;let Y=o.hop[o.id+1],Ve=le(o.t/Te.span),Me=Y?Xn(I,Y.ang,S(.662,1.038,o.t/Te.span)):I,Ne=Te.lead?.022*K(7.62*P):.103*K(7.62*P),Fe=Te.lead||.461+.063*K(Ve*Ge),Be=Me+(Te.drift||0);he=o.x+K(Be)*Fe+ee(Be)*Ne,ue=o.z+ee(Be)*Fe-K(Be)*Ne,V=.666+(Te.high-.217)*K(Ve*Ge)+.034*ee(8*P)+.097*S(-.457,.11,o.t)+.087*Ve*Ve,Te.lead&&(V-=.052*K(Ve*Ge)),se=21.275}else if(o.trail)I=o.trail.a+.273*K(7*P),he=o.x+.417*K(I),ue=o.z+.417*ee(I),V=.661+.067*K(P*7.631),se=8.821;else{I=N.phase+.932*P+.267*K(1.21*A);let Te=o.mode==="bench"||o.mode==="retire",Y=S(2.291,.132,o.wait),Ve=xe(1.014,.464,Y);he=le((Te?.131:o.x)+Ve*K(I),-3.163,3.16),ue=le((Te?.173:o.z)+Ve*ee(I),-3.378,3.281),V=.663+.136*K(3.2*A)+.057*ee(7.6*A),t.isCut(he,ue)&&o.mode==="hide"&&(he=xe(he,o.x,.74),ue=xe(ue,o.z,.74))}else{let Le=q===2,Te=Le?1:-1;he=Te*(3.979+.189*K(.664*A)+.151*ee(2.996*A)),ue=K((Le?.391:.448)*A)*3.156+.301*ee(2.116*A),V=.772+.163*K(A*2.45)+.069*K(A*5.62)+.351*(1-S(.26,1.8,qe(ue+1))),I=ut(.51*Te*ee(.636*A),ee(A*.478))}let oe=Xt(he,ue,V),ve=t.deck;if(oo(t,N,oe)<.893||oo(ve,N,oe)<.734){oe.y=pe(oe.y,1.819);let Le=nt(oe,t)<.84?t:ve,Te=qt(Le,N);oe.x+=.613*K(Te),oe.z+=.613*ee(Te),se=14.324}let ye=N.yaw;N.t||(N.x=oe.x,N.z=oe.z,N.y=oe.y,N.yaw=I),N.t+=C;let de=qt(N,oe),ke=le(Qe(de-N.yaw),-.647,.647),Se=.28+.093*K(P*4.8)-le(oe.y-N.y,-.24,.276);if(q===0&&o.mode==="hunt"){let Le=o.hop[o.id],Te=o.t/Le.span,Y=De(-.354,.163,.791,1.26,Te),Ve=e.lens.camera.position;if(!Le.glide&&Te>-.45){let Me=Ve?qt(o,Ve)-Le.ang:-Le.side*1.262;e.lens.optics?.sight&&(v.set(xe(Le.from.x,Le.to.x,.52),.828,xe(Le.from.z,Le.to.z,.52)),e.lens.optics.sight(v,b),Me=ut(b.x,b.z)-Le.ang),Le.glide=[-1.107*K(Me),1.079*ee(Me)]}Le.glide&&(ke=xe(ke,Le.glide[0]+.198*K(9.8*P),Y),Se=xe(Se,Le.glide[1]+.316*K(8.212*P),Y))}N.bank=wo(N.bank,ke,q?5.145:10.691,C),nt(N,oe)>.032&&(N.yaw=Uo(N.yaw,de,C*5.71)),N.pitch=wo(N.pitch,Se,11.2,C);let Ze=We(1,4.18*C/pe(1e-5,nt(N,oe)),wo(0,1,se,C));if(N.x=xe(N.x,oe.x,Ze),N.z=xe(N.z,oe.z,Ze),N.y=wo(N.y,oe.y,se,C),q===0){if(o.mode==="hunt"){let Le=nt(o,N),Te=o.y+.51*(1-S(.218,.414,Le)),Y=pe(0,.063-qe(Te-N.y));N.y=pe(N.y,Te)+Y*Y/.252}d.visit(C),N.t>C&&e.visit&&(N.yaw=Uo(ye,N.yaw,10.1*C))}N.y=pe(N.y,1.94*S(.897,.443,nt(N,t)),1.063*S(.817,.524,nt(N,t.deck)))}}function $(C,P=0){let q=(C.x-t.deck.x)*K(t.angle)+(C.z-t.deck.z)*ee(t.angle),N=(C.x-t.deck.x)*ee(t.angle)-(C.z-t.deck.z)*K(t.angle),he=qe(N)<1.237?(q-Math.sqrt(1.237**2-N**2))/pe(.01,t.v):3,ue=1-S(1.319,2.332,he),V=e.lens.optics?.sight,I=P;V&&(V(v.set(C.x,.17,C.z),b),I=P+le(Qe(ut(b.x,b.z)-P)*.612,-.754,.754));let se={...C,hurry:ue,angle:I,watch:P,t:0,down:1,up:0,duck:!1,flat:!1,age:0,born:e.clock,pose:{}};return r.push(se),l=se,se}let ae=new Gn;function R(C){if(!e.lens.project)return D(C);let{lens:P}=e,q=.173,N=Le=>P.project(ae.set(C.x-Le*K(t.angle),q,C.z-Le*ee(t.angle))),he=le(t.v,-.41,1.4),{x:ue,y:V,z:I}=N(.39*he),se=N(1.27*he).x,A=P.camera.aspect,oe=e.first?.23:A<.84?.42:.267,ve=e.first?.44:A<.84?.449:.431,ye=e.first?qe(ue):ue,de=e.first?qe(se):se,ke=2.17*(1-S(0,ve,qe(ye-oe)))+1.61*(1-S(0,.453,qe(de-(oe+.179))));(I>1||qe(ue)>.901||V<-.49||V>.676)&&(ke-=5),qe(se)>.9&&(ke-=.931);let Se=Gt(t.deck,t.angle,he*2.4),Ze=oo(C,t.deck,Se);ke+=1.289*S(.562,1.37,Ze)+.336*S(.337,1.444,nt(C,Se));for(let Le of e.fieldFlowers||[]){if(t.isCut(Le[0],Le[1]))continue;let Te=Ue(Le[0]-C.x,Le[1]-C.z);if(Te<.296&&(ke-=2.01),Te>2.3)continue;let Y=P.project(ae.set(Le[0],Le[2],Le[1]));Y.z<I+.001&&(ke-=1.92*(1-S(.092,.273,Ue((ue-Y.x)*A,V-Y.y))))}return ke}function re(){let C=0,P;for(let q=0;q<60;q++){let N=t.angle+x(-.67,.67),he=Gt(t.deck,N,x(2.218,3.878));if(!go(t,he,.241)||qe(he.x)>3.116||qe(he.z)>3.216||nt(o,he)<1.014||r.some(V=>nt(V,he)<.934)||t.daisies.some(V=>!V.picked&&nt(he,V)<.841))continue;let ue=R(he)+.433*ee(N-t.angle)+.433*x();ue>C&&(C=ue,P=he)}return P?($(P,qt(P,t)),!0):!1}function B(C){t.phase==="mowing"&&r.length<3&&t.time>=s&&!l&&(s=t.time+(re()?x(11.1,16.73):.57)),e.bump=0;for(let P of r){let q=nt(P,t.deck);P.t+=C,!P.duck&&(P.t>4.662||q<1.23||nt(P,t)<1.143||nt(P,o)<.553||!go(t,P))&&(P.duck=!0,P.age=0),P.duck?(P.age+=C,P.down=pe(P.down,S(0,.176,P.age)),P.down>=.999&&l===P&&(l=null)):(P.t>.215&&P.t-C<=.215&&z("pop",P.x,P.z),P.up=S(0,.276,P.t),P.down=1-S(.149,.474,P.t),P.watch=Uo(P.watch,qt(P,t),1.42*C)),!P.flat&&!go(t,P)&&(P.flat=!0,P.buried=0,P.hit=q<.612,P.from=P.up,P.hit&&z("bump",P.x,P.z)),P.flat&&(P.buried+=C,P.up=P.from*(1-S(.016,.215,P.buried)),P.hit&&P.buried<.263&&(e.bump+=.023*De(.015,.103,.116,.238,P.buried)))}}let ie=C=>xe(S(0,1,C),C,.504);function fe(C){let P=t.angle+le(t.turn,-.626,.626)*We(.241,C),q=Gt(t.deck,P,le(t.v,-.63,1.4)*C);return q.x=le(q.x,-3.12,3.12),q.z=le(q.z,-3.27,3.27),{deck:q,doll:Gt(q,P,-1)}}function ce(C){let{from:P,goal:q,span:N,rise:he,dest:ue}=C,V=qt(P,q),I=ee(V),se=-K(V),A=23,oe=[];for(let Se=1;Se<A;Se++){let Ze=Se/A,Le=Ze*N,Te=ie(Ze),Y=xs({},P,q,Te);Y.y+=4*he*Ze*(1-Ze)+.216*De(0,.21,.27,.67,Ze);let{deck:Ve,doll:Me}=fe(Le);oe.push({t:Le,p:Y,doll:Me,deck:Ve,b:K(Ge*Ze)})}let ve=We(2.686,.414*nt(P,q)+.075),ye=1/0,de=C.side,ke={};for(let Se=-9;Se<10;Se++){let Ze=Se===0?C.side:ve*Se/9,Le=.104*qe(Ze-C.side);for(let{t:Te,p:Y,deck:Ve,doll:Me,b:Ne}of oe){ke.x=Y.x+Ze*Ne*I,ke.z=Y.z+Ze*Ne*se,(ke.x>4.432||qe(ke.z)>4.09||ke.x<-5.099)&&(Le+=9);let Fe=Ue(nt(ke,Me),pe(0,Y.y-1.492)),Be=Ue(nt(ke,Ve),pe(0,Y.y-.476));Le+=2.9*pe(0,1.062-Fe)**2+.13*pe(0,1.4-Fe)**2,!(C.button&&Te<.26)&&(Le+=1.241*pe(0,.931-Be)**2,ke.x<-3.687&&(Le+=.241*pe(0,1.505-Y.y)))}Le<ye&&(ye=Le,de=Ze)}C.side=de}function Q(C,P,q=3.486){let N=Fn(n);n.flight={from:N,goal:C,dest:P,span:pe(.834,nt(C,n)/q),rise:P==="stripe"?.952:1.137,side:x(-.236,.236),button:n.mode==="button"},n.mode="fly",n.t=0,n.wing=0,P!=="stripe"&&ce(n.flight)}function E(){let C=qe(t.z-Dr.z)<1.247&&t.x<-.4?al:Dr;Q(C,"fence",4.293),n.wait=x(5.792,8.93)}function J(C){return t.isCut(C.x,C.z)&&Qs(t,C,1.314)&&qe(C.x)<3.258&&qe(C.z)<3.407&&nt(C,o)>.74}function ne(C){let P=le(t.v,0,1.4)*C,q=Gt(t.deck,t.angle,P);return q.x=le(q.x,-3.12,3.12),q.z=le(q.z,-3.27,3.27),Gt(q,t.angle,-2.5,95e-5)}function _(C){return!(qe(C.x)>3.253||qe(C.z)>3.413||nt(C,o)<.784||!t.isCut(C.x,C.z)||e.freshness&&e.freshness(C)>5.923)}function te(){if(e.area<=0||qe(t.turn)>.215||t.v<.791)return;let C=5.382,P=ne(.893);for(let N=0;N<3;N++)P=ne(le(nt(n,P)/C,.833,1.721));if(!_(P))return;Q(P,"stripe",C);let q=n.flight;q.span=le(q.span,.833,1.721),q.bearing=t.angle,ce(q)}let me=new Gn;function ze(C,P){let{project:q,camera:N}=e.lens,he=qt(C,t),ue=Ko(e),V=0;q&&(q(L.set(ue.x,.574,ue.z)),q(me.set(C.x,.09,C.z)),V=me.z<1?S(1.316,.862,pe(qe(me.x),qe(me.y))):0);let I=-100,se=Fn(C);for(let A=0;A<35;A++){let oe=P+2.4*A,ve=qe(Qe(he+oe-C.yaw));if(ve>2.04)continue;let ye=.157+.316*(.54+.46*K(A*2.11)),de=Gt(C,he+oe,ye,95e-5);if(!J(de)||nt(de,t)<1.234||nt(de,t.deck)<1.828||Rn(t,de)>.781)continue;let ke=Gt(de,he+oe,.179);if(!t.isCut(ke.x,ke.z)||!t.isCut(de.x-.108,de.z)||!t.isCut(de.x+.108,de.z)||!t.isCut(de.x,de.z-.108)||!t.isCut(de.x,de.z+.108))continue;let Se=1.134*ee(oe)+.204*ee(oe+P)+.914*ye-.328*ve;if(q)if(q(me.set(de.x,.09,de.z)),me.z<1){let Ze=pe(qe(me.x),qe(me.y+.041)*1.17),Le=Ue((me.x-L.x)*N.aspect,me.y-L.y);Se+=(1-S(.697,1,Ze))*(2.193+V)-1.33*We(1.89,Ze),Se-=1-S(.156,.413,Le)}else Se-=2.788;Se>I&&(I=Se,se=de)}return se}function ge(C){t.phase==="mowing"&&!e.reduced&&(n.cross>-10&&(n.cross+=C),(n.passes===0||n.passes===1&&n.cross>12&&o.mode==="bench")&&t.z<.88&&ee(t.angle)>.69&&(n.cross=-1.94,n.passes++)),n.t+=C;let P=n.mode;if(P==="button"){if(n.x=t.deck.x,n.z=t.deck.z,n.yaw=e.enteringFirst?1.418+.107*S(1.718,5.94,e.arrival):e.arrival>=0?xe(1.377,1.525,S(.68,2.01,e.arrival)):1.525,t.phase==="ready")return;if(!n.press){let q=Math.ceil(e.clock*12-1e-5);n.press={k:q,from:Ko(e).angle,pose:n.pose}}if(n.yaw+=Qe(Ko(e).angle-n.press.from),e.clock*12+1e-5<n.press.k+1)return;Q(Dr,"fence",3.121),n.flight.beat=n.press.k+1,n.t=Math.max(0,e.clock-n.flight.beat/12),z("sing",n.x,n.z,.813)}if(n.mode==="fly"){let{span:q,goal:N,from:he,side:ue,rise:V,dest:I}=n.flight;if(I==="stripe"){let Se=q-n.t,Ze=qe(Qe(n.flight.bearing-t.angle));if(Se>.142&&Ze<.361){let Te=ne(Se);if(_(Te)){let Y=We(1,2.354*C/pe(.001,nt(N,Te)));N.x=xe(N.x,Te.x,Y),N.z=xe(N.z,Te.z,Y)}}let Le=nt(N,t.deck);if(Ze>.813||Se<.287&&(!J(N)||Le<1.829||nt(N,t)<1.251-1.325*pe(0,Se))){E();return}}let se=le(n.t/q),A=qt(he,N),oe=K(Ge*se),ve=n.y;xs(n,he,N,ie(se)),n.x+=ee(A)*ue*oe,n.z-=K(A)*ue*oe,n.y+=V*4*se*(1-se)+.216*De(0,.21,.27,.67,se)+.037*K(n.t*19)*oe;let ye=n.flight.button;ye&&(n.x+=2.414*n.t*(1-le(n.t/.603))**2);let de={};for(let Se=0;Se<6;Se++){let Ze=Se*.061;if(n.t+Ze>q)break;let{deck:Le,doll:Te}=fe(Ze),Y=(n.t+Ze)/q;xs(de,he,N,ie(Y)),de.x+=ee(A)*ue*K(Y*Ge),de.z-=K(A)*ue*K(Y*Ge);let Ve=Ze*4.483;(!ye||n.t>.294)&&(n.y=pe(n.y,1.038*S(1.047,.512,nt(Le,de))-Ve)),n.y=pe(n.y,1.912*S(1.093,.386,nt(Te,de))-Ve)}n.y=le(n.y,ve-6.639*C,ve+7.912*C);let ke=qt(N,t);if(n.yaw=Uo(n.yaw,Xn(A,ke,S(.536,.946,se)),We(C,n.t)*(ye?10.586:12.76)),n.wing=De(0,.123,.921,1.09,se),se>=1){if(I==="stripe"&&n.y>N.y+.018){E();return}n.y=N.y,n.t=0,n.mode=I,n.wing=0,n.count=0,n.peck=0,n.dir=t.angle,I==="stripe"&&z("sing",n.x,n.z,.725)}}else if(P==="fence")n.wait-=C,n.wait<=0&&te();else if(P==="stripe"){if(!J(n)||nt(t,n)<1.223||nt(t.deck,n)<1.784||Rn(t,n)>.918||n.t>4.173){E();return}let q=n.t;if(n.count<2&&q>(n.count===0?.412:1.931)){n.count++,n.from=Fn(n);let N=n.count===1?x(-.743,.465):x(-.465,.679);n.to=ze(n,N),n.hop=q,n.toward=nt(n,n.to)>.01?qt(n,n.to):n.yaw,n.head=n.yaw}if(n.count){let N=le((q-n.hop)/.282);n.yaw=Xn(n.head,n.toward,S(0,1,N)),xs(n,n.from,n.to,N),n.y+=4*N*(1-N)*.139}}}function Ce(C){let P=yn(C),q=o,N=q.mode==="hunt",he=q.mode==="bench",ue=["bolt","retire"].includes(q.mode),V=qt(q,i[0]),I=yn(q.t),se=P%4.162,A=K(P*3.647),oe=N?q.hop[q.id]:null,ve=N?le(Qe(oe.ang-q.yaw),-.77,.77):le(Qe(V-q.yaw),-.638,.634)*.813,ye=e.s.phase==="ready"?S(1.5,.31,q.wait):S(4,.66,q.wait),de=N?ve:ue?.077*K(q.pace):xe(.121*K(3.9*P),ve,ye),ke=he?1:ue?0:N?1-S(-.451,-.187,q.t):!k&&!q.target?1:S(.026,.337,I),Se=De(.967,1.232,1.709,1.912,se),Ze=De(.573,.742,.752,1.068,se);if(q.pose={time:P,inhale:A,sit:ke,look:de,tip:q.mode==="hide"?ke*De(.269,.579,1.019,1.422,se):0,nod:-.087-.216*ye-.138*Se-.036*ee(3.32*P),tilt:.112*K(2.62*P)-.194*Se,left:.82*Ze-.31*Se,right:Se*.871-.334*Ze,twitch:K(P*10.7)*.417+.442*Ze,blink:(P+.246)%3.751<.099,fan:.194*K(3.417*P),walk:ue?1:0,step:q.pace,stretch:0,...N?Es(I/oe.span,oe.side):{}},q.mode==="hide"&&!k){let Ke=(1-ye)*(1-S(.017,.643,e.s.time)),Xe=le(-.409-q.yaw,0,.49);if(q.trail||(q.pose.look+=Xe*Ke*(.94-.571*De(.972,1.234,1.713,2.08,se))),!e.reduced&&!e.first){let Re=S(3.421,2.624,q.wait)*S(1.466,1.915,q.wait)*S(.279,0,e.s.time),$e=le(ut(i[0].y-q.y-.213,nt(q,i[0])),.12,.657),tt=le(Qe(V-q.yaw),-.647,1.052);q.pose.look=xe(q.pose.look,tt,Re),q.pose.nod=xe(q.pose.nod,-$e+.057,Re),q.pose.tilt+=.126*Re*tt,q.pose.left+=.548*De(3.347,3.101,2.86,2.633,q.wait),q.pose.right-=.362*Re}}if(q.trail){let Ke=q.pose;Ke.sit=1-.667*q.trail.pace,Ke.walk=.814*q.trail.pace,Ke.nod+=.192*q.trail.pace,Ke.tip=xe(Ke.tip,.923+.064*K(q.pace),q.trail.pace),Ke.ears=.594*q.trail.pace}if(N){let Ke=q.pose;Ke.chase=Ke.stretch,Ke.arch=Ke.stretch*De(.028,.269,.637,.964,I/oe.span),Ke.lead=-oe.side;let Xe=ut(i[0].y-q.y-.221,pe(.224,nt(q,i[0]))),Re=Ke.stretch,$e=-1.01*le(Xe,-.19,.618);Ke.nod=xe(Ke.nod,$e,.767*Re+.26*(1-Re))-.123*Re,Ke.look=xe(Ke.look,le(Qe(V-q.yaw)*.855,-.499,.499),.882),q.t>oe.span&&(Ke.look*=1-S(oe.span,1.17*oe.span,q.t))}if(q.bound){let{u:Ke,foot:Xe}=q.bound,Re=Es(Ke,Xe.x>q.x?1:-1);Re.rake*=1-S(.74,.964,Ke),Re.nod+=.324*K(Ge*(Ke-.423)),Object.assign(q.pose,Re,{walk:0,look:le(Qe(qt(q,Xe)-q.yaw),-.406,.404)})}else if(q.stroll)Object.assign(q.pose,q.stroll.pose());else if(q.mode==="retire"&&q.z>2.755){let Ke=De(2.793,3.042,3.063,3.14,q.z);q.pose.press=.441*Ke,q.pose.nod=-.234*Ke,q.pose.ears=.29*Ke}he&&(q.pose.look=.823*le(Qe(qt(q,t)-q.yaw),-.63,.63)+.072*K(3.55*P),q.pose.nod=-.052-.127*Se-.027*ee(3.41*P),q.pose.prints=null);let Le=De(-.796,-.527,.246,.674,yn(n.cross));!e.reduced&&he&&(q.pose.nod-=.54*Le,q.pose.tilt+=.222*Le,q.pose.look=xe(q.pose.look,.743-1.19*S(-.286,.497,yn(n.cross)),Le));let Te=n,Y=yn(Te.t),Ve=Te.mode==="stripe",Me=Te.mode==="button",Ne=Te.mode==="fly",Fe=P%3.83,Be=Me?Fe:Ne&&Te.flight.button||Ve?Y+.235:0,Ie=De(.252,.316,.352,.468,Be)+.887*De(.507,.575,.631,.709,Be),Je=Ve?De(.75,.875,.97,1.114,Y)+De(1.14,1.26,1.285,1.46,Y)+De(2.481,2.67,2.772,2.861,Y):0,_e=De(.885,1.073,1.346,1.536,Fe)-.81*De(1.717,1.92,2.46,2.713,Fe),rt=.538*le(Qe(qt(Te,t)-Te.yaw),-.827,.863),je=Ne?Te.wing:0,we=Ve&&Te.count?De(0,.084,.179,.293,yn(Te.t-Te.hop)):0,He=Ae(P*12+.001);if(Te.pose={cant:Ne?.031*K(He):.45*_e-.049,yaw:Ne?.06:Ve?.136:Me?-.016+.484*_e+.471*De(.144,.336,.687,.884,e.arrival??-1):rt+.376*_e,nod:(Me?.081:-.05)-.058*ee(6.43*P)+.066*_e-.243*De(.67,.821,.934,1.14,Fe),breath:K(7.693*P),blink:(Y+.66)%3.236<.106,tail:(Me?.627:0)+.096*K(6.2*P)+.582*De(2.683,2.821,2.869,3.161,Fe),song:Ie,flick:_e+.269*we,wing:je+.113*we,fly:je+.138*we,feet:je+.358*we,flap:[.91,.187,-.616,.126][He%4]*je,peck:Math.min(1,Je*1.033),crouch:Ve?.886*De(.21,.324,.389,.487,Y)+.813*De(1.667,1.827,1.92,2.062,Y):0},Me&&e.enteringFirst&&P<5.936){let Ke=De(.061,.234,.472,.707,P),Xe=De(.581,.758,.815,1.133,P),Re=De(.375,.563,.612,.73,P),$e=S(1.187,1.561,P),tt=1-S(5.323,5.927,P),it={yaw:-.229+.947*Ke+.47*Xe-.786*$e,cant:-.087+.363*Ke-.037*Xe-.187*$e,nod:.094+.358*Re-.193*Xe-.373*$e+.036*ee(P*6.8),crouch:.93*Re+.317*De(.827,.906,.933,1.066,P),flick:.63*Xe,blink:P>=.5&&P<.578,tail:.57+.346*Ke-.294*Re+.639*Xe+.101*K(7.31*P),wing:.43*Xe,flap:.73*Xe-.21*Re,grip:.76,song:De(.24,.308,.335,.464,P)+.85*De(.478,.548,.604,.69,P)};for(let lt in it)Te.pose[lt]=lt==="blink"?it[lt]:xe(Te.pose[lt]||0,it[lt],tt)}if(Me&&Te.press&&He>=Te.press.k){let{pose:Ke}=Te.press;Object.assign(Te.pose,{crouch:.964,yaw:.196*Ke.yaw+.615,cant:Ke.cant*.438-.097,tail:.578+.263*Ke.tail,nod:.226+.231*Ke.nod,wing:.385,flap:.428,blink:!1,song:0})}if(Ne&&Te.flight.beat!=null){let Ke=He-Te.flight.beat,Xe=Te.pose;Xe.flap=Ke===0?.916:Ke===1?.183:[.91,.19,-.727,.146][Ke%4],Xe.wing=Ke===0?.869:1,Xe.launch=Ke===0?-.585:0;let Re=S(.043,.249,Y);Xe.yaw+=(Ke<1?.556:.44)*(1-Re),Xe.cant+=.113*(1-Re),Xe.nod-=.271*(1-Re),Xe.fly=Re,Xe.feet=S(.037,.224,Y),Xe.tail=(1-Re)*.29+.061*K(He)}if(Ne){let Ke=Te.flight.span-Y,Xe=S(.286,.061,Ke),Re=Te.pose;Re.fly*=1-Xe,Re.wing*=S(.012,.149,Ke),Re.flap=xe(Re.flap,.547*Re.wing,Xe),Re.feet*=S(.049,.197,Ke),Re.fold=Re.feet,Re.nod+=.132*Xe,Re.tail-=.407*Xe}if(Te.mode==="fence"&&Y<.38){let Ke=De(-.03,.056,.103,.37,Y);Te.pose.crouch=.823*Ke,Te.pose.tail+=.566*Ke,Te.pose.wing=.179*(1-S(.014,.158,Y)),Te.pose.flap=.061*Ke}Te.mode==="fence"&&(Te.pose.nod-=.54*Le,Te.pose.cant+=.183*Le,Te.pose.yaw+=.332*Le);for(let Ke of r){let Xe=yn(Ke.t),Re=Xe+Ke.hurry*pe(0,Xe-.506)*1.509,$e=De(.682,.882,1.316,1.566,Re)-De(1.531,1.851,2.307,2.536,Re),tt=K(17.81*Xe),it=De(.328,.445,.468,.66,Xe)*(Ke.duck?0:1),lt=De(.161,.249,.261,.446,Xe)*(Ke.duck?0:1);Ke.pose={nod:-.134+.049*ee(5.36*Xe)-.987*lt-.066*it,tilt:$e*.197-.065*it,yaw:le(.714*$e+le(Qe(Ke.watch-Ke.angle),-.633,.633),-1.107,1.107),sniff:tt,bob:K(6.83*Xe)+.433*tt,down:Ke.duck?Ke.down:1-S(.149,.474,Xe),peek:lt,pop:it,duck:Ke.duck,blink:(Xe+1.832)%2.362<.139||Ke.duck,clutch:De(1.822,2.045,2.221,2.422,Xe)+.323*De(.335,.406,.423,.527,Xe)}}for(let Ke of i){let Xe=P*Ee*3.976+Ke.phase+K(4.526*P)*1.51,Re=.634-.391*De(.413,.528,.689,.936,(P+Ke.phase)%1.623);if(Ke.top=.286+Re*K(Xe),Ke.bottom=.244+Re*K(Xe-.494),Ke.fold){let $e=P-e.visit.contact,tt=De(.493,.824,1.078,1.457,$e);Ke.top=xe(Ke.top,1.351-.89*tt,Ke.fold),Ke.bottom=xe(Ke.bottom,1.298-.78*tt,Ke.fold)}}p=Ae(C*12+1e-5)}function Oe(C){let P=e.clock;e.end>=2||((a<=0||t.phase==="ready"&&o.mode==="hide"&&!k)&&f().index!==o.perch&&u(),a=P,G(C),j(C,P),B(C),ge(C),(p!==Ae(P*12+1e-5)||!C)&&Ce(P))}function be(C){if(["mid","first","turn","back"].includes(C)){if(C==="mid"||C==="first"){let P=e.lens.camera.aspect,q=h()||P<(C==="mid"?.954:1.51),N=C==="mid"&&!q,he=.443*De(.984,1.164,1.231,1.572,P),ue=C==="first"&&!q,V=N&&P>=1.566,I=q&&C==="mid",se=I?.489:q?-.656:ue?-1.396:V?.928:.782,A=I?Xt(.583,-1.134):q?Xt(.296,-.896):V?Xt(1.741,-.041):N?Xt(2.033+he,.224):Xt(2.286,.108),oe=q?.313:.421,ve=I?.357:V?.313:N?.349:.39,ye={from:Gt(A,se,-oe,.166),to:Gt(A,se,oe,.157),ang:se,span:.528,high:ve,side:-1};if(ue&&(ye.from=Xt(le(1.305*e.lens.camera.aspect,1.887,2.936),-.99,.204),ye.to=Gt(ye.from,se,.437,.16)),c(ye.from,ye.to)){Object.assign(o,ye.from,{mode:"hunt",t:ue?-.336:V?.255:I?.259:.235,hop:[ye],id:0,yaw:se}),F(0);let de=i[0],ke=I?.556:ue?se-.107:V?.692:N?se-.164:se,[Se,Ze,Le,Te,Y]=I?[.49,.998,1.289,.723,1.618]:V?[.64,.832,1.384,.978,1.754]:N?[.506,.837,1.179,.627,.897]:ue?[.438,.709,1.365,.314,0]:[.386,.912,1.102,.314,0];Object.assign(de,Gt(o,ke,Se,Ze),{yaw:ke,pitch:Le,bank:Te,phase:Y})}if(!q||C==="mid"){let de=q?Xt(.675,-.468):V?Xt(1.796,.8153):C==="mid"?Xt(1.888+.747*he,1.071):Xt(2.364,1.608);if(go(t,de,.15)){r.length>=3&&r.pop();let ke=$(de,V?-1.093:N?-1.217:-1.352);Object.assign(ke,{up:1,down:0,t:V?.462:N?.439:1.372})}}}Ce(e.clock)}}return g(),{cat:o,bird:n,hills:r,flies:i,step:Oe,mark:be,reset:g,pose:Ce,flyTo:Q,bolt:w,hunt:W,get hops(){return k},get focus(){return l}}}async function Ti(e,t,o,n){let r=await So(e,t,n);return[r,...await Promise.all(Array.from({length:o-1},()=>So(e,t,{shared:r.geometry})))]}async function Zi(e,t){let[o,n,r,i,d]=await Promise.all([So("kitten",t,{lint:26,seed:424,fibreScale:.697,fur:!0}),So("robin",t,{lint:118,seed:134,fibreScale:.363}),So("mole",t,{lint:85,seed:135,fibreScale:.423}),Ti("earth",t,3,{lint:41,seed:136,fibreScale:.476}),Ti("butterfly",t,3,{lint:242,seed:137,fibreScale:.228})]),h=[o,n,r,...i,...d],{s:f,lens:{camera:u}}=e,x=Li(e),p={},{cat:a,bird:s,hills:l,flies:k}=x,z=Ki(t,e,s),g=new _s.Frustum,c=new _s.Matrix4,v=Pe(),b,O,L=null;function m(F){b=F,O=b.uniforms,e.fieldFlowers=b.flowers.flowers,e.freshness=T=>{let H=Ae((T.z+3.55)/.04)*f.cols+Ae((T.x+3.4)/.04);return e.clock-b.floorCloth.times[H]}}function y(F){let T=ft(711+l.indexOf(F)),H=ut(F.x-f.deck.x,F.z-f.deck.z);for(let Z=0;Z<27;Z++){let X=Z%3===1,G=X?T(.113,.186):T(.037,.167),j=X?H+(Z%2===0?-1:1)*T(.437,1.687):T(0,Ee),$=X?T(.622,1.427):T(.273,1.261),ae=X?T(.104,.135):T(.067,.103);b.snippets.emit(F.x+K(j)*G,ae,F.z+ee(j)*G,K(j)*$,X?T(1.578,2.391):T(.569,1.604),ee(j)*$,T(-Ge,Ge),-1,X?T(.011,.018):T(.006,.016),T(.298,.537))}}function W(F){if(x.step(F),b?.flowers?.brush(a,l,F),e.end<0)for(let T of l)T.flat&&T.hit&&!T.puff&&(T.puff=!0,y(T))}function D(F,T,H,Z=0,X=0,G=T.yaw,j=!1){let $=F.root;$.position.set(T.x,T.y+X,T.z),$.rotation.set(j?T.pitch:0,G||0,j?T.bank:0,"YXZ"),v.set(T.x,T.y+X+Z,T.z);let ae=u.position.distanceTo(v);$.visible=ae>H*.484;for(let R of g.planes)if(R.distanceToPoint(v)<-H){$.visible=!1;break}F.sync(),F.cast.visible=v.y>.041,$.visible&&(j&&(F.uniforms.uLoft.value=1-S(1.603,2.03,ae)),F.shell.visible=F.shell.visible&&(j?ae<2.03:ae<H*17.81),F.fibres.visible=ae<H*(F===n?31:18.1),F===n&&(F.uniforms.uBodyNap.value*=(1-.564*S(1.983,4.261,ae))*(1-S(4.261,5.456,ae))))}let w=F=>{F.root.visible=F.cast.visible=!1};function M(){for(let F of h)w(F);for(let F of O.uHill.value)F.set(50,50,0);O.uMuzzle.value.set(50,50,50),O.uPaw.value.set(50,50,0),O.uBird.value.set(50,50,0),z.flap.visible=!1,L=null}function U(F){if(e.end>=2){M();return}if(z.show(),g.setFromProjectionMatrix(c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),(a.pose!==L||a.stroll)&&Gr(o,a.pose),a.pose!==L){xr(n,s.pose),x.focus&&fa(r,x.focus.pose);for(let[H,Z]of k.entries())gr(d[H],Z.top,Z.bottom);L=a.pose}if(O.uPaw.value.set(a.x,a.z,.811*(1-S(.211,.398,a.y))),O.uBird.value.set(s.x,s.z,1-S(.014,.096,s.y)),D(o,a,.451,.162),O.uMuzzle.value.copy(Xr(o)),Fr(o,b),F&&(s.mode==="button"||s.mode==="fly"&&s.flight.button&&s.t<1e-5)){let H=v.set(0,.474,1.003).applyMatrix4(F.bones[st.motor]).applyMatrix4(F.root.matrixWorld);D(n,H,.176,.083,0,s.yaw)}else D(n,s,.176,.083);for(let H=0;H<3;H++){let Z=H?k[H]:ga(e,k[0],p),X=d[H];X.root.scale.setScalar(H===0?1.62:1.33),D(X,Z,.114,0,0,Z.yaw,!0);let G=l[H],j=i[H];G&&G.up>.01?(O.uHill.value[H].set(G.x,G.z,G.up),O.uSpill.value[H].set(.308*K(G.angle),.308*ee(G.angle)),pa(j,Ae(G.t*12+1e-5)/12),j.root.scale.set(1+.113*(1-G.up),G.up,1+.088*(1-G.up)),D(j,G,.331,.07,0,G.angle)):(w(j),O.uHill.value[H].set(50,50,0))}let T=x.focus;T&&T.down<.99&&T.pose?D(r,T,.187,.122,.016,T.angle):w(r)}return{action:x,shadow:z,attach:m,kitten:o,robin:n,mole:r,earth:i,butterflies:d,step:W,show:U,hide:M,mark:x.mark,reset:x.reset}}import*as lo from"../vendor/three.module.min.js";function Vi(e,t,o,{uAge:n}){let r=new lo.Scene,i=new lo.PerspectiveCamera,d=new lo.WebGLRenderTarget(1080,278,{minFilter:lo.LinearFilter,generateMipmaps:!1}),h=e.material.uniforms;h.uAge=n;let f=o.map(u=>{let x=u.geometry.silver,{vertexShader:p,fragmentShader:a}=u.surface.material,s={...u.uniforms,uAside:{value:0},uOnlyArms:{value:0},uFinder:{value:new lo.Vector4}},l=new lo.Mesh(x,new lo.ShaderMaterial({vertexShader:p,fragmentShader:a,defines:{FABRIC:1},uniforms:s}));return l.frustumCulled=l.matrixAutoUpdate=!1,r.add(l),l});return i.rotation.y=Math.PI,function(x,p){if(!e.visible||t.end>=2)return;let a=S(1.97,.773,t.end),{x:s,y:l,z:k}=p.position,z=k-e.position.z;if(a===0||z<.02)return;i.position.set(s,l,e.position.z-z),i.projectionMatrix.makePerspective(s-4.596,s+4.596,2.394-l,.028-l,z,z+18);for(let c=0;c<o.length;c++){let{root:v}=o[c],b=f[c];b.visible=o[c].cast.visible,b.matrix.copy(v.matrixWorld),b.matrixWorldNeedsUpdate=!0}let g=x.getClearAlpha();x.setClearAlpha(0),x.setRenderTarget(d),x.render(r,i),x.setRenderTarget(null),x.setClearAlpha(g),h.uReflect.value=a,h.uMirror.value=d.texture}}import*as wt from"../vendor/three.module.min.js";import*as kt from"../vendor/three.module.min.js";import*as Vt from"../vendor/three.module.min.js";var il=`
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
}`,ll=`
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
}`,Oi=2.39996323,co=(e=0,t=0,o=0)=>new Vt.Vector3(e,t,o),Mo=(e,t,o=0)=>co(K(e)*t,o,ee(e)*t),cl=co(0,1,0);function $s(e){return co().crossVectors(Math.abs(e.y)<.976?cl:co(0,0,1),e).normalize()}function ul(e,t){return Mo(e,Mt(pe(0,1-t*t)),t)}var Jn=[.296,.185,.119];function Hr(){let e=[],t=[],o=[],n=[],r=[];function i(h,f,u,x,p=.611,a=0,s=0,l=0){return e.push(h.x,h.y,h.z),t.push(f.x,f.y,f.z),o.push(u[0],u[1],u[2],x),n.push(p,a,s,l),e.length/3-1}function d(h){let f=new Vt.InstancedBufferGeometry,u=(x,p,a)=>f.setAttribute(x,new Vt.Float32BufferAttribute(p,a));u("position",e,3),u("normal",t,3),u("material",o,4),u("fold",n,4),f.setIndex(r);for(let x of["origin","volume","exposure"]){let p=new Vt.InstancedBufferAttribute(new Float32Array(h*4),4);h>1&&p.setUsage(Vt.DynamicDrawUsage),f.setAttribute(x,p)}return f}return{pin:i,idx:r,batch:d}}function xn(e,t,o,n,r,i,d=5){let h=o.clone().sub(t).normalize(),f=$s(h),u=co().crossVectors(h,f),x;for(let p=0;p<=d;p++){let a=p*Ee/d,s=f.clone().multiplyScalar(ee(a)).addScaledVector(u,K(a)),l=e.pin(t.clone().addScaledVector(s,n),s,i,.023,.2);e.pin(o.clone().addScaledVector(s,r),s,i,.023,.291),p&&e.idx.push(x,l,x+1,x+1,l,l+1),x=l}}function ji(e,t,o){let n=ft(862196),r=Hr(),{pin:i,idx:d}=r,h=[.281,.333,.114],f=(u,x,p)=>K(6.3*u-5.48*x-.847)*ee(8.44*p+.665)+.59*K(10.3*x+3.67*p+5.84*u);for(let u=0;u<=o;u++)for(let x=0;x<t;x++){let p=Ee*(x+u%2*.5)/t,a=Ge*(u/o-.5),s=Mo(p,ee(a),K(a)),l=f(s.x,s.y,s.z),k=i(s.clone().multiplyScalar(.815+.088*l),s.normalize(),h,.31,.357+.145*l);if(u){let z=x+1===t?k+1-t:k+1;d.push(k-t,z-t,k,k,z-t,z)}}for(let u=0;u<e;u++){let x=u*Oi,p=2*n(.047,.943)-1,a=ul(x,p),s=$s(a),l=co().crossVectors(s,a),k=n(.776,1.18),z=a.clone().multiplyScalar(n(.585,.747)),g=n(.812,1.193),c=n(0,6.28),v=u%4===0?6:5;for(let b=0;b<v;b++){let O=b*Ee/v+c+n(-.236,.236),L=s.clone().multiplyScalar(ee(O)).addScaledVector(l,K(O)),m=L.clone().cross(a),y=L.clone().multiplyScalar(n(.43,1.06)).addScaledVector(a,n(.39,1.231));y.y-=n(.032,.574),y.normalize();let W=m.clone().addScaledVector(a,n(-.407,.476)).normalize(),D=W.clone().cross(y).normalize(),w=n(.791,1.116),M=[.351*w*g,.393*w*(.626+.374*g),.126*w],U=z.clone().addScaledVector(L,.09),F=n(.261,.399)*k,T=F*n(.25,.356),H=fe=>M.map(ce=>ce*fe),Z=n(-1,1),X=a.clone().multiplyScalar(.692).addScaledVector(D,.42).addScaledVector(y,.46).normalize(),G=(fe,ce,Q,E,J)=>i(U.clone().addScaledVector(y,F*fe).addScaledVector(W,ce*T).addScaledVector(D,T*Q),X.clone().addScaledVector(W,ce*.641).addScaledVector(D,.927*(.36-fe)).normalize(),H(J),.94,E,Math.abs(ce),Z,u<13?0:(u-12)/19),j=G(0,0,0,.02,.653),$=G(.344,.907,.179,.41,1.063),ae=G(.392,-.876,.014,.46,.986),R=G(.646,0,-.314,.727,.952),re=G(.732,.801,.077,.837,1.084),B=G(.692,-.826,-.18,.744,1.02),ie=G(.98,-.16,-.558,.937,1.17);d.push(j,$,ae,$,R,ae,$,re,R,R,B,ae,re,ie,R,R,ie,B)}}return r}function fl(){let{pin:e,idx:t,batch:o}=Hr(),n=ft(6512),r=[.283,.178,.076];function i(d,h,f,u,x,p,a,s){let l=co(d,h,f),k=co(u,x,p),z=k.clone().sub(l),g=$s(z.clone().normalize()),c=O=>l.clone().addScaledVector(z,O).add(Mo(s,.031*K(Ge*O),.111*K(Ge*O)*a)),v=(O,L,m,y,W,D)=>{let w=L.clone().cross(m).normalize();w.y<0&&w.negate();let M=y*n(.146,.252),U=n(-1,1),F=n(-.52,.468),T=(X,G)=>{let j=K(Ge*X),$=W*1.49*Math.pow(j,.531)*(1.157-X*.419),ae=O.clone().addScaledVector(L,y*X).addScaledVector(m,G*$).addScaledVector(w,M*j+(.323*Math.abs(G)+F*G*X)*$),R=w.clone().addScaledVector(L,.649*(2*X-1)).addScaledVector(m,-.373*G).normalize(),re=(.769+.252*X)*(G?1.049:.936);return e(ae,R,D.map(B=>B*re),1.29,.147+X*.823,G,U)},H=T(0,0);for(let X=1;X<=2;X++){let G=X/3,j=T(G,-1),$=T(G,0),ae=T(G,1);X===1?t.push(H,$,j,H,ae,$):t.push(H-1,H,$,$,j,H-1,H,H+1,ae,ae,$,H),H=$}let Z=T(1,0);t.push(H-1,H,Z,H,H+1,Z)},b=l;for(let O=0;O<9;O++){let L=c((O+1)/9);if(xn({pin:e,idx:t},b,L,a*(.011-94e-5*O),a*(.011-94e-5*(O+1)),r,3),O){let m=O%2===0?-1:1,y=O===8?L:b.clone().lerp(L,n(.13,.89)),D=L.clone().sub(b).normalize().multiplyScalar(n(.38,.78)).addScaledVector(g,O===8?.035:n(.652,1.1)*m);D.y+=n(-.746,.3),D.normalize();let w=$s(D);w.applyAxisAngle(D,n(-.587,.616));let M=n(.91,1.198),U=a*n(.178,.276)*(1-.256*(O/9)**2);v(y,D,w,U,U*n(.232,.344),[.354*M,.446*M,.102*M])}b=L}}return i(0,0,0,.684,-.119,.117,.893,.44),i(.223,.048,.041,.593,-.361,-.268,1,1.33),i(.376,.033,.065,.514,-.279,.557,.913,2.7),{batch:o}}function pl(e,t,o){let n=ft(9628);function r(h){return h.z<-5.064&&h.x>-5.52&&(h.x=-5.52+.427*Math.tanh((h.x+5.52)/.427)),h}function i(h,f,u,x=1){let p=h,a=f.length;for(let s=0;s<a;s++){let l=s/a,k=(s+1)/a,z=r(co(...f[s]));xn(t,p,z,.874*u*(1.071-l),.874*u*(1.071-k),Jn,7);let g=s===0?1:s===1?3:6,c=z.clone().sub(p).normalize(),v=Math.atan2(-c.z,c.x);for(let b=0;b<g;b++){let D=function(w,M,U){if(w.x>-6.314&&w.z<-4.375){let T=M-.268915,H=(-4.997-w.x)/U;if(.531+.527*ee(T)>H){let Z=Math.acos(le((H-.531)/.527,-1,1));M=.268915+(K(T)<0?-1:1)*(Z+.11*(Ge-Z))}}let F=U*n(.635,1.334);o.push({p:w,s:U,h:F,twig:!0,cs:ee(M),sn:K(M),sun:n(.648,1),sky:n(.61,1),dye:n(.647,1.064),reach:new Vt.Sphere(w,.939*pe(U,F)+.082)})},O=p.clone().lerp(z,le((.614+b)/g)),L=v+((b+s)%2?.97:-.97)+n(-.44,.51),m=r(O.clone().add(Mo(L+1.571,n(.247,.69),n(-.11,.26)))),y=r(O.clone().lerp(m,.486).add(Mo(L,.087,.065)));xn(t,O,y,.013,.0087,Jn,5),xn(t,y,m,.0087,.004,Jn,5);let W=n(.759,1.162)*x*.749;D(m,L+n(-.741,.71),W),b%4!==1&&D(y,L+(s%2?1:-1)*1.33,W*n(.748,1.25))}p=z}return p}i(e[2](.461),[[-7.259,2.497,1.331],[-6.985,2.471,.823],[-6.482,2.474,.29],[-6.173,2.647,-.223]],.076,.832),i(e[2](.659),[[-7.255,3.872,.354],[-6.963,4.094,-.534],[-6.473,4.325,-1.37],[-6.095,4.441,-2.118],[-5.467,4.217,-2.639]],.107,1.107),i(e[0](.701),[[-6.5681,3.5891,-8.2681],[-6.1448,3.8018,-7.5239],[-5.7093,3.7813,-6.3971],[-5.623,3.748,-5.528]],.078,.9828),i(e[1](.692),[[-8.857,2.042,-3.116],[-8.219,2.216,-2.551],[-7.755,2.65,-2.379]],.064,.716),i(e[6](.591),[[-7.5669,2.7748,10.3292],[-6.8927,2.983,10.9123],[-7.0066,3.8881,11.5525],[-6.968,4.296,11.981]],.074,.7834),i(e[2](.542),[[-7.117,3.146,.37],[-6.771,3.669,-.486],[-6.337,3.742,-1.364],[-6.19,3.804,-2.183]],.084,.898),i(e[2](.487),[[-7.553,2.818,.167],[-7.6,2.961,-.784],[-7.193,3.064,-1.52],[-7.238,3.284,-2.453],[-6.713,3.417,-2.918]],.073,.837),i(e[2](.465),[[-7.117,2.896,1.605],[-6.475,3.277,1.418],[-6.279,3.931,.917],[-5.799,3.817,.176]],.068,.746),i(e[1](.694),[[-9.2282,2.4889,-3.4504],[-8.9475,2.7748,-4.2114],[-8.3828,2.8852,-4.7738],[-7.6288,2.8137,-4.7103],[-7.188,2.66,-5.406]],.076,.7291),i(e[0](.752),[[-6.6799,3.5784,-7.7185],[-6.5825,4.3362,-7.0012],[-5.7866,4.9301,-6.0839],[-4.819,4.799,-5.879]],.061,1.0134),i(e[6](.791),[[-7.457,3.376,9.935],[-7.218,3.924,10.783],[-6.871,4.13,11.408],[-6.274,4.235,12.582]],.064,1.189),i(e[6](.397),[[-7.49,2.0287,10.3552],[-7.19,2.3231,10.6551],[-6.7947,2.5705,11.3448],[-6.545,3,11.995]],.092,.9086),i(e[0](.37),[[-6.953,2.45,-8.328],[-6.393,2.39,-8.138],[-5.663,2.56,-7.618],[-5.251,2.18,-7.318]],.068,.473),i(e[0](.513),[[-6.8058,3.3812,-8.1587],[-6.7501,3.5394,-7.6517],[-6.2936,3.7946,-6.8527],[-6.0051,3.4278,-6.2603],[-5.452,3.401,-5.758]],.058,.439),i(e[0](.451),[[-6.8862,3.1583,-7.9766],[-6.2773,3.4189,-7.5097],[-5.8549,3.6969,-7.0128],[-5.589,3.6752,-6.2676],[-5.181,3.525,-5.91]],.082,.5048),i(e[0](.456),[[-7.031,2.94,-9.331],[-6.613,3.027,-9.597],[-6.032,3.53,-9.421],[-5.527,3.516,-8.913],[-5.331,3.235,-8.576]],.074,.619),i(e[0](.382),[[-6.89,2.489,-8.422],[-6.941,2.524,-7.877],[-7.01,2.438,-7.297],[-6.746,2.481,-6.778]],.066,.488),i(e[1](.686),[[-8.7626,2.2897,-3.5032],[-8.2272,2.585,-4.0625],[-7.7457,3.1739,-4.3719],[-7.1896,3.2698,-4.2301],[-6.559,3.1877,-3.705]],.063,.4953),i(e[0](.503),[[-6.726,3.114,-8.829],[-6.206,3.485,-9.115],[-5.514,3.652,-8.663],[-5.115,3.888,-8.183]],.072,.551),i(e[0](.462),[[-7.128,2.828,-8.65],[-6.568,3.081,-8.688],[-5.934,2.996,-8.414],[-5.521,2.589,-7.868]],.061,.428);let d=i(e[1](.733),[[-8.2059,2.2507,-3.387],[-7.5964,2.5143,-3.7233],[-7.1464,2.8286,-4.1725],[-6.4587,3.1492,-4.2995],[-5.919,3.516,-3.915]],.077,.8245);i(e[0](.285),[[-7.126,1.896,-8.351],[-6.586,1.99,-7.764],[-6.097,2.236,-7.38],[-5.505,2.365,-6.99],[-5.044,2.254,-6.441]],.057,.841),i(e[1](.631),[[-8.492,3.095,-5.917],[-7.907,3.236,-5.52],[-7.419,3.167,-5.18],[-7.173,3.014,-4.701]],.067,.9018),i(e[1](.586),[[-8.315,2.859,-6.217],[-7.776,2.735,-6.16],[-7.334,2.759,-5.966],[-6.906,2.76,-5.622]],.071,.5341);{let h=d,f=co(-5.656,3.408,-4.201),u=co(-5.387,3.08,-4.315);xn(t,h,f,.007,.011,Jn,5),xn(t,f,u,.011,.005,Jn,5);let x=1.11,p=1.32,a=.632;o.push({p:u,s:x,h:p,twig:!0,cs:ee(a),sn:K(a),sun:.85,sky:.763,dye:.913,reach:new Vt.Sphere(u,.939*pe(x,p)+.082)})}}function dl(e,t){let o=Hr(),n=[],r=ft(50132),i=[],d=[],h=[],f=(l,k)=>l.map(z=>z*k);function u(l,k,z,g,c){xn(o,l,k,z,g,f(Jn,r(.869,1.082)),c)}for(let l of e){let{x:k,z,y:g,h:c,w:v,a:b}=l,O=r(-1,1),L=w=>co(k+v*w*(.35*O+.118*ee(9*w)),g+c*3.76*w,z+v*(w*.169+K(w*7.92)*.069));h.push(L);let m=[],y=l.y>=-.127&&c>.615;if(y)for(let w=0;w<9;w++)u(L(w/9),L((w+1)/9),v*(.192-.017*w),v*(.179-.017*w),8);let W=y?13:9;for(let w=0;w<W;w++){let M=b+w*Oi+r(-.26,.213),U=w/(W-1),F=r(1.096,1.535)*v*(1.096-.851*U*U),T=L(.385+.56*U).add(Mo(M,F,c*(.914+.22*U+r(-.392,.288)))),H=L(.322+.426*U),Z=H.clone().lerp(T,.497).add(Mo(M+.945,r(.043,.201),r(-.216,.197))),X=Z.clone().lerp(T,.59).add(Mo(M-1.62,.073,.037));y&&(u(H,Z,v*.087,v*.057,6),u(Z,X,v*.061,v*.04,5),u(X,T,v*.045,v*.011,5));let G=r(.813,1.218)*l.shade*(l.edge?1.25:1);for(let j=0;j<3;j++){let $=j===0?0:j===1?-1:1,ae=$?Z:X,re=$?($?X:T).clone().add(Mo(M+$*r(.93,1.63),r(.348,.736)*v,r(-.428,.247)*c)):T;if(y&&$){let E=ae.clone().lerp(re,.62).add(Mo(M+2.27*$,.067,-.093));u(ae,E,v*.037,v*.026,4),u(E,re,v*.029,.008,4)}let B=r(.442,.783)*($?.894:1)*(l.loft??1),ie=c*B*r(.661,1.019),fe=v*B*r(.861,1.174),ce=r(0,Ee),Q={p:re,s:fe,h:ie,sn:K(ce),cs:ee(ce),dye:G*r(.859,1.074),reach:new Vt.Sphere(re,pe(ie,fe)*1.126+.077)};n.push(Q),m.push(Q)}}let D=new Vt.Sphere().makeEmpty();for(let w of m)D.union(w.reach);i.push({brush:m,extent:D})}pl(h,o,d);let x=co(),p=n.concat(d),a=new Map;function s(l,k){let z=l+","+k;return a.has(z)||a.set(z,[]),a.get(z)}for(let l of p){let k=Ae(l.p.x/4),z=Ae(l.p.z/4);for(let g=k-1;g<=k+1;g++)for(let c=z-1;c<=z+1;c++)s(g,c).push(l)}for(let l of p){let k=0,z=0;for(let g of s(Ae(l.p.x/4),Ae(l.p.z/4))){if(l===g)continue;let c=g.p.y-l.p.y;if(c<-.92||c>3.94)continue;x.subVectors(g.p,l.p);let v=x.lengthSq();if(v>14.37)continue;let b=x.dot(t),O=g.twig?g.s*.286:g.s;if(b>.047){let m=O+(l.twig?.112:.28)*l.s+.167*b,y=(v-b*b)/(m*m);y<2.21&&(k+=.853*pe(0,1-y*.662)**2)}let L=O*O;z+=L/(L+v+(l.twig?.124:1.32)*l.s*l.s)*S(-.68,.865,c)}l.sky=.168+.832*Jt(-.408*z),l.sun=l.twig?l.sun*(.151+.849*Jt(-1.189*k)):Jt(-2.164*k)}return{clumps:n,clusters:i,forks:o,grafts:d}}function Ci(e,t){let{clumps:o,clusters:n,forks:r,grafts:i}=dl(e.tree,t.sun),d=new Vt.ShaderMaterial({uniforms:t.uniforms,vertexShader:il,fragmentShader:ll,side:Vt.DoubleSide,blending:Vt.NoBlending}),h=new Vt.Group;function f(l,k){let z=new Vt.Mesh(l.batch(k),d);z.frustumCulled=!1,z.renderOrder=8,h.add(z);let g=new Array(k),c=!1,v=L=>{let m=z.geometry.instanceCount++;if(g[m]===L)return;g[m]=L,c=!0;let{p:y,s:W,h:D,cs:w,sn:M,sun:U,sky:F,dye:T}=L,{origin:H,volume:Z,exposure:X}=z.geometry.attributes;H.setXYZW(m,y.x,y.y,y.z,1),Z.setXYZW(m,W,D,w,M),X.setXYZW(m,U,F,T,0)},b=()=>z.geometry.instanceCount=0,O=()=>{let L=z.geometry.instanceCount;if(z.visible=L>0,!!c&&(c=!1,L))for(let m of["origin","volume","exposure"]){let y=z.geometry.attributes[m];y.clearUpdateRanges(),y.addUpdateRange(0,L*4),y.needsUpdate=!0}};return b(),{mesh:z,add:v,reset:b,show:O}}let u=f(r,1);u.add({p:co(),s:1,h:1,cs:1,sn:0,sun:.23,sky:.4,dye:1}),u.show();let x=f(ji(31,10,7),o.length),p=f(fl(),i.length),a=f(ji(13,10,7),o.length);function s(l,k){let z=l.position;x.reset(),a.reset(),p.reset();for(let g of i)k.intersectsSphere(g.reach)&&p.add(g);for(let g of n)if(k.intersectsSphere(g.extent))for(let c of g.brush){if(!k.intersectsSphere(c.reach))continue;(z.distanceToSquared(c.p)<312*c.s*c.h?x:a).add(c)}x.show(),a.show(),p.show(),u.mesh.visible=x.mesh.visible||a.mesh.visible||p.mesh.visible}return{root:h,frame:s,clumps:o,layers:[u,x,a,p]}}var Mi=[-1,1].flatMap(e=>[[e*1.226,9.164,.562,.339,"hosta"],[e*1.905,9.197,.584,.548,"box"],[e*2.559,9.118,.643,.4,"salvia"],[e*3.207,5.331,.526,.367,e<0?"hosta":"salvia"]]),Dn=["hosta","ground","plume","foxglove","salvia","fern","allium","bush","climbing","ivy","topiary","hedge","may"];function Ni(e=13758){let t=ft(e),o=a=>a[Math.floor(t(0,a.length))],n=Object.fromEntries([...Dn,"tree"].map(a=>[a,[]]));function r(a,s,l,k=1,z=k,g=-.037,c=t(0,Ee),v=0,b=1){let O=t(-1,1),L=t(.841,1.165);a==="ivy"&&(g+=1.722*(1-z)),n[a].push({x:s,z:l,y:g,w:k,h:z,a:c,seed:O,shade:L,variant:v,pad:b})}let i=(a,s)=>Math.hypot(a+1.6,s-3.645);for(let a of[-1,1]){let s=a<0?Ge*.5:-Ge*.5;for(let l=0;l<25;l++){let k=-4.291+l*.377+t(-.119,.106),z=a<0,g=pe(0,Math.abs(k)-3.129),c=o(z?["ground","ground","hosta","ground","salvia","fern"]:["fern","hosta","hosta","plume","ground","ground"]),v=c==="ground"?t(.759,1.43):t(.572,.992);r(c,a*t(3.695,3.795),k,v,v),(c!=="ground"||t()<.51)&&r("ground",a*t(3.731,4.031),k+.202,t(.734,1.38));let b=k+t(-.119,.192),O=o(z?["salvia","salvia","bush","bush","plume","fern","ground"]:["fern","bush","bush","allium","allium","salvia","hosta"]),L=t(.924,1.41);if(r(O,a*t(4.002,4.281),b,L,L,-.033,t(0,Ee),O==="bush"&&(!z||t()<.37)?1:0),l%2===1&&Math.abs(b)<4.2){let m=z?t(.73,1):t(.686,1.026),y=z?2:t()<.69?1:2;for(let W=0;W<y;W++){let D=a*t(4.472,4.816),w=W?m*t(.683,.924):Math.min(1.046,m*1.129);r("foxglove",D,b+(W?.256:0),t(.82,1.14),w,-.034,s+t(-1.56,1.13),t()<.376?1:0)}}else r(o(["hosta","fern","salvia","ground"]),a*t(4.422,4.766),k,t(1,1.46));r("ground",a*t(4.279,4.767),b+.08,t(1.21,1.76))}r("climbing",a*4.638,-5.169,1,.961,-.031,-.14*a,1),r("climbing",a*4.723,-5.21,.83,.898,-.004,-a*.369,.939),r("bush",a*4.492,-4.879,1.398,1.521,-.013,-a*.37,1);for(let l=0;l<4;l++)r("ground",a*t(4.359,4.81),t(-5.113,-4.61),t(.972,1.487))}let d=["salvia","bush","plume","salvia","bush","hosta","plume","allium","bush","plume","salvia","plume","bush","salvia","salvia","plume","bush","salvia","plume"];for(let a=0;a<d.length;a++){let s=d[a],l=(a-9)*.371+t(-.062,.062),k=s==="bush"?t(.843,1.02):s==="salvia"?t(.657,.923):s==="allium"?.741:t(.862,1.31);r(s,l,t(-4.36,-4.066),t(.786,1.187),k),t()<.5&&r(s,l+.183,t(-4.37,-3.98),t(.624,.936),.727*k);let z=o(["hosta","ground","ground","ground","ground","ground","fern"]);r(z,l+.063,t(-3.949,-3.817),t(.684,1.014),z==="ground"?t(.72,1.311):t(.45,.792)),r("ground",l-.115,t(-4.14,-3.881),t(.832,1.114)),r("ground",l+.112,t(-4.371,-4.188),t(.887,1.33))}for(let a=0;a<21;a++){let s=(a-10)*.331+t(-.057,.057);for(let l=0;l<3;l++){let k=3.839+.382*l+t(-.077,.075),z=.13+.87*S(.19,1.228,i(s,k)),g=l===0?"ground":o(["ground","hosta","ground","fern","ground","ground","salvia","plume","bush"]),c={ground:1.29,plume:.79,fern:.473,hosta:.828,salvia:.58,bush:.632}[g]*t(.613,1.074)*z;r(g,s+t(-.092,.092),k,t(.673,1.027),c),l!==0&&r("ground",s+t(.054,.183),k-.113,t(.714,1.194),z*t(.773,1.207))}}for(let[a,s,l,k,z]of Mi){let g=.021+.884*k;z==="box"?r("topiary",a,s,1,.96,g):r(z,a,s,l*(z==="hosta"?2.422:2.082),t(1.109,1.448),g),z==="salvia"&&r("hosta",a,s,l*2.216,.96,g),z==="hosta"&&r("salvia",a,s+.06,.834,.921,g)}for(let a=0;a<17;a++){let s=-4.931+a*.981;r("hedge",5.538,s,t(.995,1.047),t(.765,.833),1.683,-Ge/2),a!==0&&r("ivy",5.018,s+t(-.165,.15),t(.893,1.223),t(.673,1.009),0,-Ge/2+t(-.03,.023))}for(let a=0;a<=10;a++)r("hedge",a*.984-4.92,11.438,1.063,t(1.249,1.363),1.89,Ge);for(let a=0;a<6;a++){let s=[-4.13,-2.97,-1.145,1.09,2.93,4.176][a],l=[.598,.803,.742,.72,.808,.583];r("climbing",s,10.693,t(.873,1.133),l[a],-.027,Ge+t(-.113,.114),t(.19,.515)),r("climbing",s+.487,10.717,t(.867,1.126),l[a]*.9,-.021,Ge+t(-.242,.231),t(.15,.73))}for(let a=0;a<23;a++){let s=-4.78+.431*a;r(o(["bush","salvia","foxglove","fern","ground","hosta"]),s,t(9.986,10.311),t(1.12,1.742),t(.824,1.265)),r("ground",s+t(-.139,.117),t(10.213,10.586),t(1.227,1.973)),r("fern",s+t(-.158,.107),t(9.808,10.061),t(.734,1.672),t(.775,1.65))}for(let a=0;a<=7;a++)r("tree",-t(6.918,8.35),-6.081+a*2.598,t(.89,1.364),t(.841,1.315),0);for(let a=0;a<=4;a++)r("tree",-6.743+a*3.725,t(13.729,16.844),t(.816,1.281),[.813,.716,.737,.821,.989][a],0);for(let a=0;a<4;a++)r("tree",t(7.58,9.91),t(9.93,14.46),t(.769,1.145),t(.667,.925),0);t=ft(e^2855395808);for(let a=0;a<59;a++){let s=a*.118-3.424;r("ground",s,t(-4.136,-3.811),t(1.002,1.563),t(.871,1.437));let l=t(3.845,4.541);r("ground",s,l,t(1.171,1.558),(.26+.74*S(.036,.657,i(s,l)))*t(1.002,1.451))}for(let a=0;a<77;a++){let s=-4.924+a*.128;r("ground",s,t(9.794,10.487),t(1.239,2),t(1.416,2.438));for(let l of[-1,1]){let k=-4.421+a*.119;r("ground",l*t(3.779,4.126),k,t(1.123,1.584),t(1.124,1.992)),r("ground",l*t(4.214,4.782),k,t(1.457,2.081),t(1.282,2.397))}}for(let a=0;a<10;a++){let s=a*1.982-6.16;r("tree",-t(9.016,10.714),s,1.347,t(.568,.895),-.856),r("hedge",-6.351,s+.219,1.934,t(.617,1.089),1.07,Ge/2),r("hedge",-6.309,s+.217,1.994,2.135,-.055,Ge/2)}for(let a of n.tree)a.x<0&&a.z<-.9&&(a.y===0?(a.w*=.768,a.z<-5?a.z-=1.732:(a.z+=1.62,a.h*=1.368)):a.y-=.535);t=ft(e^3598363579);for(let a=0;a<5;a++)r("tree",-t(8.638,9.775),t(-9.685,-4.981),t(.587,.884),t(.312,.492),t(-.116,.243));Object.assign(n.tree[0],{z:-8.897,x:-7.436,h:1.496,w:.689}),Object.assign(n.tree[1],{z:-6.155,x:-8.919,w:.924,h:1.304}),Object.assign(n.tree[2],{z:2.029,x:-7.728,w:.913,h:1.359}),Object.assign(n.tree[3],{z:3.718,x:-9.81,w:.935,h:1.02}),Object.assign(n.tree[6],{x:-7.448,z:9.43,h:1.48,w:.715}),Object.assign(n.tree[7],{x:-8.124,z:13.36,h:1.436,w:.832});for(let a of[0,6,7])n.tree[a].loft=.561;n.tree[1].loft=.618;for(let a of n.hedge)a.x<-5.99&&a.z<-.9&&(a.y-=.42);for(let[a,s,l,k,z]of[[-8.816,-.021,-11.417,.618,1.313],[-10.806,-.137,-12.27,.581,1.472],[-10.524,.696,-8.749,.578,1.075]])r("tree",a,l,z,k,s),n.tree[n.tree.length-1].edge=!0;Object.assign(n.tree[29],{x:-9.421,y:.231,z:-7.441,h:.464,w:.876}),Object.assign(n.tree[30],{x:-9.432,y:.398,z:-8.435,h:.471,w:.929}),Object.assign(n.tree[8],{x:-6.11,y:0,z:15.15,h:.921,w:.843}),Object.assign(n.tree[9],{x:-4.854,y:0,z:16.031,h:1.032,w:.874}),Object.assign(n.tree[10],{x:.085,y:0,z:16.283,h:.939,w:.967}),Object.assign(n.tree[11],{x:4.52,y:0,z:15.697,h:.794,w:.744}),Object.assign(n.tree[12],{x:8.644,y:0,z:15.573,h:1.067,w:.861}),Object.assign(n.tree[13],{x:8.621,y:0,z:13.311,h:.835,w:.8568}),Object.assign(n.tree[14],{x:8.414,y:0,z:14.255,h:.787,w:.7784}),Object.assign(n.tree[15],{x:9.77,y:0,z:10.412,h:.822,w:.9853}),Object.assign(n.tree[16],{x:9.579,y:0,z:12.698,h:.894,w:.8715}),Object.assign(n.tree[26],{x:-9.773,y:-.624,z:14.067,h:.797,w:.881}),t=ft(e^213226);for(let[a,s,l,k,z]of Mi)if(z!=="box")for(let g=0;g<3;g++){let c=2.094*g+t(-.334,.382);r("ground",a+.174*l*K(c),s+.174*l*ee(c),t(.699,.9)*l,t(.451,.616),.022+k*.885)}t=ft(e^741343);for(let[a,s]of[[-3.122,-4.043],[-2.367,-3.928],[-1.299,-3.92],[-.571,-4.157],[.274,-4.047],[1.317,-3.911],[2.306,-3.966],[3.173,-3.951]])r("may",a,s,t(.856,1.109),t(.926,1.148),-.024,t(-.693,.524));for(let a of n.plume)a.z<-3.66&&Math.abs(a.x)<3.579&&(a.h=We(a.h,1.042));for(let a of n.salvia)a.z<-3.65&&Math.abs(a.x)<3.556&&(a.h=We(1.012,a.h*1.167));t=ft(e^3817329);for(let a of n.ivy)a.variant=t(-.216,.243),a.w*=t(.93,1.147),a.z>2.126&&a.z<2.93&&(a.variant=.143),a.z>10.064&&(a.variant=-.34);for(let[a,s,l]of[[-4.634,.18,.617],[-2.596,-.149,.388],[-.613,.175,.96],[1.626,-.27,.485],[3.31,.133,.91],[5.357,-.312,.734],[6.483,.242,.467],[9.262,-.183,.81]])r("ivy",4.994,a,t(.831,.92),l,0,-Ge*.5+t(-.022,.024),s);let h=n.climbing.filter(a=>a.z>10);[[-4.206,.546,.085],[-3.716,.678,.062],[-3.291,.827,.077],[-2.062,.795,-.047],[-1.887,.721,.053],[-1.119,.636,-.022],[.704,.691,.062],[1.752,.725,-.078],[2.18,.599,.057],[2.751,.795,.051],[3.629,.864,-.04],[4.183,.625,-.038]].forEach(([a,s,l],k)=>{Object.assign(h[k],{x:a,h:s,cane:l,variant:t(.252,.647)})});for(let a of n.foxglove)a.z>9.7&&qe(a.x)<.667&&(a.x+=Math.sign(a.x)*1.574,a.h*=.857);for(let a of[-1,1]){let s=a<0?Ge*.5:-Ge*.5;for(let l=0;l<5;l++)r("hosta",a*(2.736+l*.242),t(4.565,4.753),t(.798,1.228),t(.697,.921)),r("ground",a*(3.436+l*.334),t(4.587,4.782),t(1.281,1.956),t(1.437,1.965));for(let[l,k,z,g,c,v]of[[3.66,4.627,"salvia",1.332,1.12,0],[3.875,4.219,"fern",1.126,1.187,0],[3.584,4.177,"bush",.893,1.29,1],[4.231,4.54,"foxglove",1.178,.967,a<0?0:1],[4.723,4.746,"foxglove",.942,1.032,a<0?.91:0],[4.55,4.293,"foxglove",.871,.768,0],[4.153,4.559,"fern",1.341,1.386,0],[3.723,3.691,"may",1.051,1.092,0],[4.017,3.809,"bush",1.134,1.554,.891]])r(z,a*l,k,g,c,-.031,s+t(-.628,.792),v);for(let l=0;l<8;l++)r("salvia",a*t(2.274,4.831),t(9.832,10.291),t(1.253,1.632),t(1.219,1.965))}for(let a of n.salvia)a.z<-3.64&&qe(a.x)<3.51&&(a.h=We(a.h,.964));for(let a of n.plume)a.z>3.64&&qe(a.x)<3.51&&(a.h=We(a.h,.759));for(let a of n.foxglove)a.h=We(a.h,1.047);for(let a of n.hedge)a.x>5.24&&a.z<10.494&&(a.h=We(.808,a.h),a.x+=.021*a.seed-.024),(a.x>5.24||a.z>10.97)&&(a.seed>.13&&(a.a+=Ge),a.w*=1+.049*a.seed,a.a+=.032*K(8.138*a.z+11.032*a.x));for(let a of["ground","plume","hosta","fern","salvia","bush"])for(let s of n[a]){if(qe(s.x)>3.51||s.z<3.65||s.z>4.836)continue;let l=1-S(3.765,4.173,s.z);s.h*=1-(.472+(.767-.472)*l),s.w*=1-.12*l}t=ft(e^57243);for(let a of[-1,1])for(let s=0;s<49;s++){let l=3.624+t(-.021,.063),k=-3.539+s*.145+t(-.046,.038);r("ground",a*l,k,t(.614,.964),t(.681,1.589))}let f=n.foxglove,u=f.filter(a=>a.x<-4.1&&a.z<-.363);for(let[a,s,l,k,z,g,c]of[[0,-4.396,-3.369,1.046,.948,.826,1.587],[1,-4.374,-3.729,.943,.885,.101,.582],[2,-4.357,-4.117,.944,.878,0,.261],[3,-4.834,-2.814,.572,.934,0,.697],[4,-4.716,-2.074,.778,1.033,.075,1.976],[5,-4.528,-1.808,.575,.91,.934,.914]])u[a]&&Object.assign(u[a],{x:s,z:l,h:k,w:z,variant:g,a:c});for(let a of n.bush)a.x<-4.1&&a.z<-2.012&&a.z>-4.659&&(a.h*=.684,a.w*=.826,a.variant=.346);for(let a of n.may)a.z<0&&(a.h*=.494,a.w*=.494,a.shade*=.79);for(let a of["plume","salvia","bush"])for(let s of n[a])qe(s.x)<3.53&&s.z<-3.65&&(a==="bush"&&(s.h=We(1.154,s.h*1.517),s.a*=.251,s.w*=1.306,s.variant=.042),a==="plume"&&(s.h=pe(.806,We(1.055,s.h)),s.shade*=1.076),a==="salvia"&&(s.h=pe(.832,We(.963,s.h*1.236)),s.w*=1.176));let x=n.plume.find(a=>a.x<-4.1&&a.z<-3);x&&Object.assign(x,{x:-3.856,z:-3.819,w:1.091,h:1.087}),t=ft(e^840786);for(let a of[-1.652,-.813,-.112,.576,1.292,1.737,2.577,3.246])r("salvia",a,-4.284+t(-.137,.122),t(.977,1.23),t(.882,.96));for(let a of n.climbing)if(a.z<0){let s=Math.sign(a.x),l=a.h<.948;a.x=s*(l?4.697:4.636),a.a=-s*(l?.833:.479),a.cane=s*(l?.008:-.008),a.w*=l?.902:.948,a.shade*=.867,a.h=l?.801:.955}n.foxglove=f.filter(a=>a.x<0||a.z>-3.056),n.allium=n.allium.filter(a=>a.z<1.76||a.z>4.266);for(let a of n.allium)a.x>3.5&&(a.z<-2.577&&Object.assign(a,{x:4.427,z:-2.147,w:1.099,h:1.146}),a.z>1.2&&a.z<1.76&&Object.assign(a,{x:4.239,z:1.238,h:1.291,w:1.299}));let p=f.filter(a=>a.x>3.5&&a.z>1.23&&a.z<3.346);p.length===4&&(Object.assign(p[0],{x:4.768,z:1.372,h:1.026}),Object.assign(p[1],{x:4.683,z:2.651,h:.578}),Object.assign(p[2],{x:4.544,z:2.867,h:.562}),Object.assign(p[3],{x:4.408,z:3.037,h:.825})),r("fern",4.259,2.629,1.574,2.082,-.029,-1.219),r("fern",4.144,2.382,1.446,1.166,-.011,-1.497),r("fern",4.472,2.336,1.529,1.731,-.024,-2.147),r("may",4.028,1.124,1.329,1.754,-.026,-2.386),r("may",3.938,1.882,1.127,1.664,-.026,-1.321),r("salvia",4.181,3.336,1.201,1.613,-.032,.567);for(let a of n.salvia)a.z<-4.035&&a.x>.24&&a.x<.834&&(a.variant=.51,a.h=.962,a.w*=1.42);for(let a=0;a<32;a++){let s=-3.386+a*.2185;r("ground",s,-4.349+t(-.068,.033),t(1.191,1.545),t(1.893,2.47))}for(let a of[-3.207,-2.597,-1.494,-.244,.976,1.938,2.279])r("salvia",a,-4.18+t(-.207,.117),t(1.097,1.325),t(.786,.959));r("fern",4.023,1.893,1.334,1.81,-.026,-1.387);for(let a of[-1,1])r("salvia",a*4.363,-4.548,1.647,1.109,-.021,-a*.901);return n}var ml=`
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
}`,hl=`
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
}`;function er(e,t){let o=e.attributes.skin.array,n=e.index.array,r=new Uint32Array(Dn.length),i=new Uint8Array(Dn.length);for(let h=0;h<n.length;h+=t){let f=o[n[h]*4];r[f]+=t;for(let u=0;u<t;u++)n[h+u]>=65535&&(i[f]=1)}let d=Dn.map((h,f)=>new(i[f]?Uint32Array:Uint16Array)(r[f]));r.fill(0);for(let h=0;h<n.length;h+=t){let f=o[n[h]*4],u=d[f],x=r[f];for(let p=0;p<t;p++)u[x+p]=n[h+p];r[f]+=t}return d}function tr(e,t,o){let n=new kt.InstancedBufferGeometry;Object.assign(n.attributes,e.attributes),n.setIndex(new kt.BufferAttribute(t,1)),n.boundingSphere=e.boundingSphere,n.instanceCount=o,n.userData.order=new Array(o);for(let r of["iRoot","iSize","iAir"]){let i=new kt.InstancedBufferAttribute(new Float32Array(o*4),4);i.setUsage(kt.DynamicDrawUsage),n.setAttribute(r,i)}return n}var vl=["iRoot","iSize","iAir"];async function Pi(e,t){let o=Ni(),n=(y={})=>new kt.ShaderMaterial({uniforms:{...e.uniforms,uFibres:{value:!!y.LINT}},defines:y.SHADE?{SHADE:1}:{},blending:y.LINT?kt.NormalBlending:kt.NoBlending,vertexShader:ml,fragmentShader:y.SHADE?"void main(){gl_FragColor=vec4(1.);}":hl,transparent:!!y.LINT,depthWrite:!y.LINT}),r=[n(),n({LINT:1}),n({SHADE:1})];e.prepare?.(r);let i=await jo("herbarium",1242,.203,1.078,1,{plush:!1}),d=er(i.garden,3),h=er(i.plain,3),f=er(i.ends,2),u=er(i.caster,3),x=new kt.Group,p=new kt.Group,a=Ci(o,e);x.add(a.root),e.scene.add(x),e.scenery.add(p);let s=[.39,.271,.329,.732,.39,.468,.385,.444,1.42,1.09,.592,.84,.322],l=[.173,.104,.189,.584,.273,.236,.328,.259,1.309,.936,.435,.241,.182],k=[.061,.052,.084,.033,.059,.059,.068,.044,.004,.001,.009,.002,.09];function z(y,W,D,w=1){let{attributes:M,userData:U}=W.geometry;if(U.order[D]===y){M.iAir.array[D*4+3]!==Math.fround(w)&&(M.iAir.setW(D,w),U.fade=!0);return}U.order[D]=y,U.dirty=!0,M.iRoot.setXYZW(D,y.x,y.y,y.z,y.seed),M.iSize.setXYZW(D,y.w,y.h,y.cs,y.sn),M.iAir.setXYZW(D,y.variant,y.sway,y.shade,w)}function g(y){return y.frustumCulled=!1,y}let c=Dn.map((y,W)=>{let D=o[y],w=D.length,M=tr(i.plain,h[W],w),U=g(new kt.Mesh(M,r[0])),F=g(new kt.Mesh(tr(i.garden,d[W],w),r[0])),T=g(new kt.LineSegments(tr(i.ends,f[W],w),r[1])),H=g(new kt.Mesh(tr(i.caster,u[W],w),r[2]));T.renderOrder=3,x.add(U,F,T),p.add(H);let Z=0;for(let X of D){let{x:G,y:j,z:$,w:ae,h:R,a:re}=X,B=(X.cane||0)*3.616,ie=new kt.Vector3(G+B,j+l[W]*R,$);X.sphere=new kt.Sphere(ie,s[W]*pe(ae,R)+.05+qe(B)*.7),X.cs=ee(re),X.sn=K(re),X.sway=y==="climbing"?X.cane||0:k[W],z(X,H,Z++)}return{key:y,clump:U,coarse:F,lint:T,caster:H,plants:D}}),v=new kt.Vector3,b=new kt.Vector3,O=new kt.Vector3;function L(y,W){if(y.visible=W>0,!W)return;let D=y.geometry;D.instanceCount=W;let w=D.userData;if(!(!w.dirty&&!w.fade)){for(let M of vl){if(!w.dirty&&M!=="iAir")continue;let U=D.attributes[M];U.clearUpdateRanges(),U.addUpdateRange(0,W*4),U.needsUpdate=!0}w.dirty=w.fade=!1}}function m(y,W){let D=y.position;a.frame(y,W);let{s:w}=t;b.set(w.x,.799,w.z);let M=v.subVectors(b,D).length();v.normalize();for(let{key:U,clump:F,coarse:T,lint:H,plants:Z}of c){let X=0,G=0,j=0;for(let $ of Z){let ae=$.sphere;if(!W.intersectsSphere(ae))continue;let R=1,re=O.subVectors(ae.center,D).length(),B=O.dot(v);if(B<M+.32){let Q=O.addScaledVector(v,-le(B,0,M)).length();R=S(ae.radius*.52,ae.radius+.25,Q)*S(.08,ae.radius*.91,re)}if(R<.012)continue;let fe=(U==="ground"?3.36+ae.radius*.317:4.128+ae.radius)+$.seed*.576,ce=S(fe-.388,fe+.388,re);ce<.001||R<.999&&ce<.5?z($,F,X++,R):ce>.999||R<.999?z($,T,j++,R):(z($,F,X++,1-ce),z($,T,j++,-ce)),re<4.864&&z($,H,G++,R*S(4.864,3.826,re))}L(F,X),L(T,j),L(H,G)}}return{frame:m,root:x,cast:p,beds:c,rows:o,trees:a}}import*as Ct from"../vendor/three.module.min.js";var Gi=`
 uniform float uDusk,uGust;
 float tungsten(vec2 fixture){
   float t=uDusk-fixture.x;
   return smoothstep(-.038,.017,t)*(.986+.011*sin(3.137*uGust+fixture.y)+.35*exp(-3427.*t*t));
 }
`;function Xi(e){let t=ft(9771),o=(...v)=>new Ct.Vector3(...v),n=[],r=[],i=[],d=[],h=[],f=[],u=(v,b,O,L)=>{n.push(v.x,v.y,v.z),r.push(b.x,b.y,b.z),i.push(O),d.push(...L)};function x(v,b,O,L){let y=(L?.481:.497)*b;function W(F){let T=(L?1.689:2.534)-O*(.5-.5*ee(F*Ge*(L?10:8)))-.011*K(F*Ee*9);return L?o(4.77-.026*K(F*13),T,v+F*y):o(v+F*y,T,-5.134+.026*ee(F*19))}let D=o(0,1,0),w=L?o(-1,0,0):o(0,0,1),M=n.length/3,U=7*b;for(let F=0;F<=U;F++){let T=F/U,H=W(T);for(let Z=0;Z<6;Z++){let X=Ee*Z/6+F*.71,G=w.clone().multiplyScalar(ee(X)).addScaledVector(D,K(X));u(H.clone().addScaledVector(G,.0071),G,-2,[0,0]);let j=M+F*6+Z,$=j+(Z===5?-5:1);F&&h.push(j,$,j-6,$,$-6,j-6)}}for(let F=0;F<b;F++){let T=(F+.5)/b,H=W(T),Z=[.282+.38*(L?.54+.46*T:.54*T)+t(-.012,.022),t(0,Ee)],X=t(.964,1.075),G=t(-.117,.128),j=t(.067,.084),$=B=>H.clone().add(o(B*G,-B*X,.049*B*ee(F))),ae=$(j);f.push([ae,Z,X]);let R=[[0,.009,-2],[.023,.011,-2],[.024,.018,-1],[j-.026,.0171,-1],[j-.019,.019,.76],[j-.009,.025,.93],[j+.004,.026,1.04],[j+.019,.0193,.95],[j+.026,.009,.85],[j+.027,2e-4,.754]],re=n.length/3;for(let B=0;B<R.length;B++){let[ie,fe,ce]=R[B];for(let Q=0;Q<9;Q++){let E=Q*Ee/9+Z[1]+.214*B,J=o(K(E),ce>0?(j-ie)/.022:0,ee(E)),ne=$(ie).addScaledVector(o(J.x,0,J.z),fe*X);u(ne,J.normalize(),ce,Z);let _=re+B*9+Q,te=_+(Q===8?-8:1);B&&h.push(_,te,_-9,te,te-9,_-9)}}}}x(-4.714,19,.067,!1),x(-5.196,33,.081,!0);let p=new Ct.BufferGeometry,a=(v,b)=>new Ct.Float32BufferAttribute(v,b);p.setAttribute("position",a(n,3)),p.setAttribute("normal",a(r,3)),p.setAttribute("part",a(i,1)),p.setAttribute("socket",a(d,2)),p.setIndex(h);let s=new Ct.ShaderMaterial({uniforms:e.uniforms,side:Ct.DoubleSide,vertexShader:`
    attribute vec2 socket;attribute float part;
    varying vec3 vNormal;varying vec3 vP;varying float vPart,vLight;
    ${Gi}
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
    }`}),l=new Ct.Mesh(p,s);for(let v=-1;v<=1;v++){let b=1.521+[-.008,.011,-.002][v+1];f.push([o(-2.347+v*.474,b,-6.558),[.404,v],-1.73])}f.push([o(0,1.625,-8.027),[.346,0],-2.37],[o(4.347,1.354,-6.769),[.48,0],-3.17]);let k=new Ct.InstancedBufferGeometry().copy(new Ct.PlaneGeometry(.5,.5));k.instanceCount=f.length;let z=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,b,O])=>[...v.toArray(),O])),4),g=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,b])=>b)),2);k.setAttribute("bulb",z),k.setAttribute("socket",g);let c=new Ct.Mesh(k,new Ct.ShaderMaterial({uniforms:e.uniforms,transparent:!0,depthWrite:!1,blending:Ct.AdditiveBlending,vertexShader:`
      attribute vec4 bulb;attribute vec2 socket;
      varying vec2 vLens;varying float vHeat,vRoom;
      ${Gi}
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
      }`}));return c.frustumCulled=!1,c.renderOrder=9,e.scene.add(l,c),{row:l,glow:c,frame(){c.visible=e.uniforms.uDusk.value>.215}}}import*as Et from"../vendor/three.module.min.js";import*as uo from"../vendor/three.module.min.js";var yl=`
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
}`,xl=`
uniform sampler2D uNap,uCloth;
uniform float uDusk,uLate;
varying vec3 vP,vDye;
varying vec2 vFold;
varying float sky;
${Tn}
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
}`;function Fi(e){let t=new uo.InstancedBufferGeometry,o=[0,0,0],n=[],r=20;for(let z=0;z<4;z++)for(let g=0;g<r;g++){let c=Ee*(g+.238*z)/r,v=[.407,.731,.927,1.067][z];o.push(ee(c)*v,K(c)*v,v);let b=1+z*r+g,O=g===r-1?b+1-r:b+1;z?n.push(b-r,b,O,O,O-r,b-r):n.push(0,b,O)}t.setAttribute("position",new uo.Float32BufferAttribute(o,3)),t.setIndex(n);let i=ft(88377),d=[],h=[],f=[[-20.41,9.63,9.87,2.55],[-7.31,13.1,6.05,2.47],[7.56,9.88,8.174,4.98],[21.4,11.493,5.46,2.893],[28.935,12.47,3.182,1.678],[45.6,8.06,9.08,2.19],[69.435,12.77,12.88,4.083],[98.73,8.326,11.74,3.943],[121.968,6.996,6.235,2.424],[153.473,8.94,13.225,4.124],[171.74,7.862,10.154,4.16],[185.627,7.615,11.284,4.216],[201.625,10.81,14.448,5.343],[226.553,9.526,11.311,3.997],[277.875,8.328,12.424,4.747],[314.957,12.43,13.407,5.328],[28.673,9.61,2.509,.994],[22.716,8.759,2.156,.713],[17.06,8.44,6.131,2.358],[165.68,6.89,7.541,2.552],[198.377,6.61,5.726,2.232],[14.858,12.771,15.126,2.516,.97],[23.15,9.173,7.541,1.571,.532],[27.065,14.982,13.332,3.473,.994],[28.09,8.046,10.275,1.312,.49],[36.885,10.783,13.488,2.314,.828],[40.773,17.125,12.288,2.472,.856]],u;function x(z,g,c,v,b,O,L){d.push(z,g,c,v),h.push(b,O,i(0,Ee),u?-u*L:L)}for(let[z,g,c,v,b]of f){u=b;let O=i(-.071,.09),L=6+Ae(i(0,5));for(let W=0;W<L;W++){let D=(W+.5)/L-.5,w=1-2.7*D*D;x(z+D*c,g+D*c*O+v*i(-.18,.084),i(.167,.373)*c*w,v*i(.221,.314)*w,.1,O,.804)}let m=Ae(i(4,7)),y=[];for(let W=0;W<m;W++){let D=(W+i(.11,.864))/m-.5,w=1-2.746*D*D,M=v*w*(W===Ae(m*.44)?.614:i(.294,.548)),U=z+D*c*.923,F=g+M*.319+O*D*c,T=i(.96,1.674);x(U,F,M*T,M,.317+W*.053,O+i(-.141,.163),i(.859,.967)),y.push([U,F,M,T])}for(let W=0;W<17;W++){let[D,w,M,U]=y[W%m],F=i(-.169,3.46),T=M*i(.14,.514);x(D+ee(F)*M*U*.689,w+K(F)*M*.751,T*i(1.006,1.339),T,.685+W*.013,i(-.311,.292),i(.381,.862))}for(let W=0;W<5;W++){let D=i(-.42,.461);x(z+D*c,g+O*c*D-v*i(.05,.151),c*i(.104,.236),v*i(.163,.296),.944,i(-.174,.238),i(.422,.718))}}t.setAttribute("orb",new uo.InstancedBufferAttribute(Float32Array.from(d),4)),t.setAttribute("roll",new uo.InstancedBufferAttribute(Float32Array.from(h),4)),t.instanceCount=d.length/4;let p=new uo.Mesh(t,new uo.ShaderMaterial({uniforms:e,vertexShader:yl,fragmentShader:xl,transparent:!0,depthWrite:!1}));p.frustumCulled=!1,p.renderOrder=-5;let a=t.instanceCount,s=new Float32Array(d.length),l=new Uint16Array(a);l.fill(65535);for(let z=0;z<d.length;z+=4){let g=d[z]*Ge/180,c=d[z+1]*Ge/180,v=d[z+2],b=d[z+3];s[z]=K(g)*ee(c),s[z+1]=K(c),s[z+2]=-ee(g)*ee(c),s[z+3]=.014+1.234*Ge/180*(Math.max(v,b)+v*(qe(h[z+1])+.075))}let k=t.attributes;return k.orb.setUsage(uo.DynamicDrawUsage),k.roll.setUsage(uo.DynamicDrawUsage),p.userData.frame=(z,g)=>{let c=e.uDusk.value,v=0,b=!1,O=z.planes,L=g?.338:.109;for(let m=0;m<s.length;m+=4){if(h[m+3]<0&&c===0)continue;let y=s[m],W=s[m+1],D=s[m+2],w=s[m+3]+L,M=0;for(;M<4;M++){let U=O[M].normal;if(U.x*y+U.y*W+U.z*D<-w)break}M<4||(l[v]!==m&&(k.orb.setXYZW(v,d[m],d[m+1],d[m+2],d[m+3]),k.roll.setXYZW(v,h[m],h[m+1],h[m+2],h[m+3]),l[v]=m,b=!0),v++)}b&&(k.orb.needsUpdate=!0,k.roll.needsUpdate=!0),t.instanceCount=v,p.visible=v>0},p}var gl=`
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
}`,bl=`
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
}`;async function Ri(e){let t=e.uniforms,o=new Et.Group,n={value:!1},r=new Et.Mesh(new Et.SphereGeometry(73,32,19),new Et.ShaderMaterial({uniforms:{...t,uPlate:n},side:Et.BackSide,depthWrite:!1,fragmentShader:gl,vertexShader:`
      varying vec3 vSky;
      void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `}));r.onBeforeRender=p=>{n.value=!!p.getRenderTarget()};function i(p=!1){return new Et.ShaderMaterial({uniforms:{...t,uWisps:{value:p}},transparent:p,blending:p?Et.NormalBlending:Et.NoBlending,vertexShader:`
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
        }`,fragmentShader:bl})}let d=new Et.Mesh(void 0,i()),h=new Et.LineSegments(void 0,i(!0));r.renderOrder=13,d.renderOrder=12,h.renderOrder=1;let f=Fi(t);o.add(r,d,h,f),e.scene.add(o);let u=await jo("london",7517,.0036,6.1,.156,{plush:!1,caster:!1});d.geometry=u.plain,h.geometry=u.ends;function x(p){o.position.copy(p.position)}return{root:o,frame:x,sphere:r,flats:d,lint:h,cloud:f}}var wl=`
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
`,ql=`
${Zs}
${jt}
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
uniform int uScenery;
uniform bool uFlyaways;
uniform sampler2D uBounce;
uniform vec4 uSteps;
uniform vec3 uTouch[4];
${Zn}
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
}`;function zl(e){let o=e.index.array,n=e.attributes.position.array,r=[],i=new wt.Vector3;for(let d=0;d<o.length;d+=3072){let h=new wt.Box3,f=Math.min(d+3072,o.length);for(let u=d;u<f;u++)h.expandByPoint(i.fromArray(n,o[u]*3));r.push(h.expandByScalar(.05))}return d=>{let h=0,f=r.length-1;for(;h<=f&&!d.intersectsBox(r[h]);)h++;for(;f>h&&!d.intersectsBox(r[f]);)f--;return e.setDrawRange(h*3072,(f+1-h)*3072),h<=f}}async function gn(e,t,{seed:o=541,lint:n=.036,kind:r=0,shadows:i=!0}={}){let d=new wt.Group,h=(a=!1)=>new wt.ShaderMaterial({uniforms:{...t.uniforms,uScenery:{value:r},uFlyaways:{value:a}},vertexShader:wl,fragmentShader:ql,transparent:a,blending:a?wt.NormalBlending:wt.NoBlending,depthWrite:!0}),f=new wt.Mesh(void 0,h());d.add(f);let u=new wt.LineSegments(void 0,h(!0));n&&(u.renderOrder=3,d.add(u));let x=new wt.Mesh(void 0,new wt.MeshBasicMaterial);i&&t.scenery.add(x),t.scene.add(d);let p=await jo(e,o,n,1,r?1:.588,{plush:!1,caster:i});return f.geometry=p.plain,u.geometry=p.ends,i&&(x.geometry=p.caster),{root:d,caster:x,surface:f,fibres:u,trim:zl(p.plain)}}async function Ji(e,t){let o=new wt.Vector4(23,23,23,23),n=Kn(()=>new wt.TextureLoader().loadAsync(new URL("./wool/ambient.webp",import.meta.url).href)),r=Array.from({length:4},()=>new wt.Vector3(10,10,10));e.uniforms.uSteps={value:o},e.uniforms.uTouch={value:r},e.uniforms.uBounce={value:null};let i=kl(e),d=Xi(e),[h,f,u,x,p,a,s,l,k,z]=await Promise.all([gn("room",e,{kind:5,lint:.104,shadows:!1}),gn("house",e,{lint:.053}),gn("edge",e,{kind:1,lint:.083}),gn("patio",e,{kind:1,lint:.044}),gn("fence",e,{kind:3,lint:.061}),gn("wall",e,{kind:2,lint:.053}),gn("rear",e,{kind:4,lint:.048}),Ri(e),Pi(e,t),n]);z.flipY=!1,z.anisotropy=2,e.uniforms.uBounce.value=z;let g=[h,f,u,x,p,a,s],c=g.map(m=>m.surface.geometry.boundingBox.clone().expandByScalar(.117));i.frustumCulled=!1;for(let m of g)m.surface.frustumCulled=m.fibres.frustumCulled=!1;let v=new wt.Frustum,b=new wt.Matrix4,O=new wt.Box3().setFromObject(i);function L(m,y){let W=t.s,D=t.stance||W;if(o.set(D.x,D.z,D.x+Math.sin(D.angle),D.z+Math.cos(D.angle)),t.soles)for(let w=0;w<4;w++)r[w].copy(t.soles[w]);l.frame(m),d.frame(),v.setFromProjectionMatrix(b.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)),i.material.uniforms.uReflect.value=0,i.visible=v.intersectsBox(O),l.cloud.userData.frame(v,t.first),k.frame(m,v);for(let w=0;w<g.length;w++){let M=g[w];M.root.visible=v.intersectsBox(c[w]),M.root.visible&&(M.surface.visible=M.trim(v))}}return{room:h,house:f,glass:i,bulbs:d,edge:u,patio:x,fence:p,wall:a,rear:s,london:l,plants:k,frame:L}}function kl(e){let t=new wt.Mesh(new wt.PlaneGeometry(9.192,2.366,49,16),new wt.ShaderMaterial({uniforms:{...e.uniforms,uMirror:{value:null},uReflect:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec3 vP;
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
      }`}));return t.position.set(0,1.211,-5.34),t.renderOrder=4,e.scene.add(t),t}async function Di(e,t,o={}){if(new URLSearchParams((window.parent.Shelf?parent:window).location.search).has("studio"))return(await import("./atelier.js")).atelier(e,t);let n=new St.WebGLRenderer({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1});n.info.autoReset=!1,n.outputColorSpace=St.LinearSRGBColorSpace;let r=navigator.hardwareConcurrency||4,i=ca(We(4,pe(1,r-1))),d=o.audio=zi(e),h=ua(e,n),{scene:f,uniforms:u}=h,{s:x,lens:{camera:p}}=e;h.camera=p,f.background=new St.Color(2636067),u.uStudio.value=0,h.shadow.setSize(e.phone?1536:2048,e.phone?1536:2048),h.sun.set(-.804,.622,.281).normalize();let a=Promise.all([So("mo",h),So("push",h,{seed:54321}),hi(h,e),Ji(h,e),Zi(e,h)]).then(([fe,ce,Q,E,J])=>{J.attach(Q);let ne=Fa(e,fe,ce),_=Ja(e,h,ce),te=Vi(E.glass,e,[fe,ce,J.kitten,J.robin],Q.uniforms);return{mo:fe,push:ce,grass:Q,set:E,cast:J,action:ne,star:_,reflect:te}}),s=Ya(e,h),l=Ua(n,e.phone),k=[a,null,null,h.loaded];function z(){n.compile(f,p),n.compile(h.casters,h.key),n.compile(h.scenery,h.key)}let g=n.getContext(),c=()=>{if(g.isContextLost())throw Error("Graphics context lost")};async function v(){let fe=new St.Scene,ce=!1,Q=performance.now();async function E(_=!1){let te=performance.now(),me=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);if(!me)throw Error("Could not prepare the drawing surface");let ze=performance.now()-te;g.flush();try{for(;_&&(c(),g.clientWaitSync(me,0,0)===g.TIMEOUT_EXPIRED);)await new Promise(Oe=>setTimeout(Oe,9))}finally{g.deleteSync(me)}let ge=performance.now();!_&&ze>5&&(ce=!0),!_&&ge-Q>12&&(await new Promise(Ce=>setTimeout(Ce,0)),c(),Q=performance.now())}async function J(_,te,me){let ze=[],ge=[],Ce=new Set;try{me.traverse(Oe=>{if(!Oe.material||!Oe.geometry?.attributes.position)return;let be=Oe.geometry,C=Oe.material,P=n.properties?.get?.(C)?.currentProgram;if(P){let V=[P.id,Oe.isLine,be.isInstancedBufferGeometry,be.index?.array.constructor.name,C.side,C.transparent,C.blending,C.depthTest,C.depthWrite,C.depthFunc,C.alphaToCoverage,C.colorWrite],I=new Map;for(let[A,oe]of Object.entries(be.attributes)){let ve=oe.data||oe;I.has(ve)||I.set(ve,I.size),V.push(A,I.get(ve),oe.array.constructor.name,oe.itemSize,oe.normalized,oe.offset,ve.stride,ve.meshPerAttribute,oe.gpuType)}let se=V.join(":");if(Ce.has(se))return;Ce.add(se)}let q=be.isInstancedBufferGeometry?new St.InstancedBufferGeometry:new St.BufferGeometry,N=Oe.isLine?2:3,he=new Map;for(let[V,I]of Object.entries(be.attributes)){let se=I.itemSize,A=I.normalized,oe=I.array.constructor,ve;if(I.isInterleavedBufferAttribute){let ye=I.data;if(!he.has(ye)){let de=ye.isInstancedInterleavedBuffer?St.InstancedInterleavedBuffer:St.InterleavedBuffer;he.set(ye,new de(new oe(N*ye.stride),ye.stride))}ve=new St.InterleavedBufferAttribute(he.get(ye),se,I.offset,A)}else{let ye=I.isInstancedBufferAttribute?St.InstancedBufferAttribute:St.BufferAttribute;ve=new ye(new oe(se*N),se,A)}q.setAttribute(V,ve)}be.index&&q.setIndex(new St.BufferAttribute(new be.index.array.constructor(Oe.isLine?[0,1]:[0,1,2]),1)),be.isInstancedBufferGeometry&&(q.instanceCount=1);let ue=Oe.isLine?new St.LineSegments(q,Oe.material):new St.Mesh(q,Oe.material);ue.frustumCulled=!1,ze.push(q),ge.push(ue)}),n.setRenderTarget(_);for(let Oe of ge)fe.add(Oe),ce&&(n.render(fe,te),fe.clear(),await E());fe.children.length&&n.render(fe,te)}finally{n.setRenderTarget(null),fe.clear();for(let Oe of ze)Oe.dispose()}}l.samples(e.quality);let ne=new Set;f.traverse(_=>{if(_.material?.uniforms)for(let te of Object.values(_.material.uniforms)){let me=te.value;me?.isTexture&&!me.isDepthTexture&&!me.isRenderTargetTexture&&ne.add(me)}});for(let _ of ne)n.initTexture(_);await J(h.shadow,h.key,h.casters),await E(),await J(h.shadow,h.key,h.scenery),await J(l.plate,p,f),l.prime(),await E(!0)}async function b(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let fe=n.info.programs;for(;fe.some(ce=>!ce.isReady());)await new Promise(ce=>setTimeout(ce,12)),c()}async function O(){for(let fe of n.info.programs)if(c(),fe.getUniforms(),fe.getAttributes(),fe.diagnostics?.runnable===!1)throw Error("Could not prepare felt material");await v()}async function L(){try{z(),l.prepare(),g.flush();let fe=await Promise.all(k);return c(),z(),o.linking=!0,await b(),await O(),fe}catch(fe){throw d.close(),n.dispose(),fe}finally{i()}}let[{mo:m,push:y,grass:W,set:D,cast:w,action:M,star:U,reflect:F},T,H]=await L(),Z=La(e,n,h,W,l),X=new St.Vector3(0,1.04,2.73),G=new St.Vector3;function j(fe,ce){n.info.reset();let{clock:Q,first:E,end:J}=e;h.scale=(l.renderSize||n.domElement).height*p.projectionMatrix.elements[5]*.5,h.fibres=Z.level>=4?.536:Z.level>=2?.776:1;for(let me of[m,y]){let ze=me.uniforms.uFinder.value;E?(ze.copy(e.lens.finder),e.enteringFirst&&ze.multiplyScalar(S(sn,7.931,e.arrival))):ze.w=0}let ne=.334*S(.538,1.651,p.aspect)+.398*S(1.459,3.74,p.aspect);y.uniforms.uAside.value=m.uniforms.uAside.value=e.enteringFirst?ne*S(5.767,sn,e.arrival)*(1-S(sn,7.979,e.arrival)):0,u.uReveal.value=!l.plate.samples,u.uClock.value=Q,u.uGust.value=e.reduced?0:Q,u.uDusk.value=S(1.18,4.58,J),u.uLate.value=S(6.519,10.8,J),H?.show()||(M.show(),w.show(y)),T?.(),U.show(),s(),W.show(p,Q),D.frame(p,Q),h.map(X,18.69),F(n,p);let _=p.position.distanceTo(G.set(x.x,.65,x.z)),te=e.enteringFirst?1-S(4.66,sn,e.arrival):0;if(Z.level>0)l.draw(f,p,_,0,0,.642,.793,.019,xe(-.217,-.263,rn(e)),0,0,te);else if(e.arrival>=0){let me=e.enteringFirst?S(2.004,6.525,e.arrival):S(1.267,3.62,e.arrival),ze=rn(e);l.draw(f,p,e.focus,xe(10.776-6.496*me,3.41,ze),xe(6.32-2.97*me,4.182,ze),xe(.361+.327*me,.627,ze),xe(.814,.796,ze),xe(.019,.017,ze),xe(.286-.069*me,.263,ze),3.19*ze,e.enteringFirst?1-S(5.414,6.39,e.arrival):0,te)}else if(H&&J>=$o){let me=S(2.28,2.977,J)*(1-S(4.771,5.686,J)),ze=p.position.distanceTo(m.root.position),ge=p.position.distanceTo(Cr)-.44,Ce=S(4.761,6.149,J);l.draw(f,p,ze+me*(ge-ze)+.017*Ce,4.392+5.714*me+1.035*Ce,2.218+2.557*me+.838*Ce,1.121-.442*me+.056*Ce,.768+.018*Ce,.026-.002*Ce,.211+.077*Ce)}else E?l.draw(f,p,e.lens.chest.focus,3.41,4.182,.627,.796,.017,.263,3.19):l.draw(f,p,_+.19,2.211,3.051,.604,.791,.019,.21,.476+2.334*S(-.062,-.846,p.matrixWorld.elements[10]))}let{resize:$,sample:ae,reset:R}=Z;function re(fe){W.reset(),M.reset(),w.reset(),H?.reset(),fe||d.reset()}function B(fe,ce,Q){M.step(fe,ce),W.step(fe,M.p),w.step(fe),H?.step(fe),Q||d.step(fe)}function ie(){W.refresh(e.clock-.11),d.jump()}return{quality:R,tuning:Z,calibrate:ae,get level(){return Z.level},night:H,audio:d,wake:d.wake,hush:d.hush,finish:d.finish,draw:j,resize:$,r:n,mo:m,push:y,lights:h,grass:W,reset:re,step:B,jump:ie,filmic:l,set:D,action:M,star:U,cast:w,mark:w.mark}}var Hi=["clock","dt","arrival","first","enteringFirst","area","lastMove","lastPick","reduced"];function Ui(e,t){let o=[],{s:n}=e,r=(f,u=0,x=null)=>{let p={cue:f,dt:u,input:x};for(let a of Hi)p[a]=e[a];p.ages=n.daisies.map(a=>a.age),o.push(p)};function i(f){for(let u of Hi)e[u]=f[u];f.ages.forEach((u,x)=>{n.daisies[x]&&(n.daisies[x].age=u)})}async function d(f,u){let x=0,p=!u;for(;x<o.length;){r("now");let a=o.pop(),{note:s}=e,l=performance.now()+7;e.note=()=>{};try{for(;x<o.length&&performance.now()<l;){let k=o[x++];!p&&k.cue==="tick"&&(p=!0,u()),i(k),k.cue==="reset"?(e.lens.update(e,0,!0),f.reset(!0)):k.cue==="cast"?f.cast.step(k.dt):k.cue==="place"?f.action.reset():k.cue==="pace"?f.action.step(k.dt):f.step(k.dt,k.input,!0),e.lens.update(e,k.dt,k.cue!=="tick")}}finally{e.note=s,i(a),e.lens.update(e,0,!0)}x<o.length&&await new Promise(k=>setTimeout(k,0))}return f}let h=()=>{};return{audio:t,rehearse:d,wake:t.wake,hush:t.hush,resize:h,draw:h,reset(){o.length=0,r("reset"),t.reset()},step(f,u){r("tick",f,u),t.step(f)},cast:{step:f=>r("cast",f)},action:{reset:()=>r("place"),step:f=>r("pace",f)}}}var Yi=472e4,Bi=3358e3;async function Cd(e){let t=Ye("garden"),o=Ye("settings"),n=document.body,r=new URLSearchParams(location.search),i=r.get("camera")==="first",d=matchMedia("(prefers-reduced-motion:reduce)");function h(){let Y=qs(innerWidth/innerHeight).seeds;return ft(Y[Math.floor(Math.random()*Y.length)])}let f=h(),u=Vs({W:to,D:Ut,cut:.74,speed:1.4,ahead:1,edge:.28,burst:.95,keep:.15,random:()=>f(),start:{x:-1.6,z:3.6,angle:Ge}}),p=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches,a=p||We(innerWidth,innerHeight)<=540||d.matches,s={s:u,lens:Sa(),curtain:null,arrival:-1,fade:-1,look:{x:0,y:0,active:!1},clock:0,dt:0,reduced:d.matches,first:!1,enteringFirst:!1,skip:!1,end:-1,settled:!1,lastMove:0,lastPick:-100,firstRun:!0,sound:Go.get("sound","on")!=="off",intro:Go.get("intro","on")!=="off",quality:Go.get("quality","auto"),target:null,area:0,stopped:!1,steady:Go.get("steady",a?"on":"off")==="on",phone:p,photo:!1},l=0,k=0,z=!1,g=!1,c=-1,v=i,b=!1,O=!1,L=()=>{!z&&!o.open&&!m()&&t.focus({preventScroll:!0})},m=()=>n.classList.contains("portfolio-open")||window.frameElement?.inert,y=()=>!m()&&(s.intro||i&&r.get("intro")==="1")&&!s.reduced&&!navigator.connection?.saveData&&r.get("intro")!=="0"&&!r.has("studio")&&r.get("view")!=="portfolio"&&location.hash!=="#work",W=ta(s,Ye("arrival-scene"));i&&y()&&W.prepare();let D=Wa(s),w;t.addEventListener("webglcontextlost",Y=>{Y.preventDefault(),A(Error("Graphics context lost"))});let M={},U=!1;i&&y()&&R();let F=Di(s,t,M).finally(()=>{U=!0}),T=!1;try{T=await Promise.race([F.then(()=>!1),re()]),w=T?Ui(s,M.audio):await F}catch(Y){throw W.release(),Y}if(z){w.audio?.close();return}let H=Ka(s,{wake:j,pause:E,camera:ce,sound:fe,take:ie});W.onthaw=()=>{T&&(l=0,n.classList.remove("holding-film"),!s.stopped&&!g&&!k&&(k=requestAnimationFrame(se)))};let Z=Ye("skip-ending"),X=Ye("play-ending"),G=1/0;function j(){g&&(g=!1,s.photo=!1,oe()),w.wake?.()}let $=Ye("intro-audio");function ae(){let Y=String(!!w.audio?.audible);$.getAttribute("aria-pressed")!==Y&&$.setAttribute("aria-pressed",Y)}function R(){let Y=window.reel;if(!Y||Y.failed)return;let Ve=-1,Me=0;yo.hold();let Ne=setInterval(()=>{let Fe=performance.now();if(Y.got!==Ve&&(Ve=Y.got,Me=Fe),(Fe-Me>1800||!y())&&yo.release(),Y.live&&Y.size&&!Y.paused){let Be=Ve/Y.size;if(Be>=.16){let Ie=W.running?W.inHand:1/0;Be>=.52&&Ie>=1.05?yo.release():yo.share(Ie<.58?1:Ie<.88?2:3)}}Y.paused&&(U||yo.got>.985*Bi)&&Y.resume(),(Y.done||Y.failed||Y.stopped)&&clearInterval(Ne)},50);Y.onpause=()=>yo.release(),Y.start().then(()=>{clearInterval(Ne),Y.onpause=null,yo.release()}),Y.paused&&yo.release()}function re(){return new Promise(Y=>{let Ve=[],Me=setInterval(()=>{if(U){clearInterval(Me);return}let Ne=window.reel,Fe=performance.now(),Be=Ne?.live&&!Ne.done,Ie=yo.got*(Be?1:Yi/Bi),Je=(Ne?.got||0)+Ie;if(Ve.push([Fe,Je]),Ve.length>62&&Ve.shift(),!(!i||!y()||document.hidden||!W.buffered)){if(!Ne||Ne.failed){if(!s.phone||!M.linking)return}else{let _e=window.ManagedMediaSource?2.35:2.18;if(Ne.paused||Be&&W.seconds<_e)return;let rt=pe((Je-Ve[0][1])/pe(400,Fe-Ve[0][0]),Je/pe(1,Fe-Ne.from)),je=pe(0,Yi-Ie)/rt,we=Ne.done?0:pe(0,(Ne.size||5e6)-Ne.got)/rt;if(we>1e3*W.seconds-310||je+we>4230)return}clearInterval(Me),Y(!0)}},40)})}function B(Y){if(s.arrival<0&&!Y)return;s.arrival=Y?0:-1,s.enteringFirst=Y&&v,s.first=Y?!1:v,Y&&(c=-1,Ye("dip").style.opacity=0,Q()),n.classList.toggle("opening",Y&&!T),Ye("top").inert=Ye("hud").inert=Y,Y||n.classList.remove("showing-film","holding-film");let Ve=Ye("arrival-scene");Ve.hidden=!Y,Ve.style.opacity="",Ve.style.transition=s.enteringFirst?"none":"",s.enteringFirst&&!g?(s.phone&&w.resize(innerWidth,innerHeight),W.begin()):W.release(),Y?(ae(),L(),w.cast?.step?.(0),w.action?.reset()):L()}function ie(){if(s.arrival<0)return;let Y=W.covered;T&&Y&&W.still(Ye("garden-loading")),s.enteringFirst&&(yo.release(),window.reel?.cancel?.()),B(!1),w.action?.reset(),w.action?.step(0),w.cast?.step?.(0),s.lens.update(s,0,!0),Y&&I(0)}function fe(){s.sound=!s.sound,Go.set("sound",s.sound?"on":"off"),Ye("audio").setAttribute("aria-pressed",String(s.sound)),j(),w.hush?.(!s.sound||s.stopped)}function ce(){s.end>=0||(j(),v=!v,c=s.reduced?.12:0,Q(),L())}function Q(){let Y=v?"Third person":"First person",Ve=Ye("person");Ye("steady").checked=s.steady&&!v,Ye("view").setAttribute("aria-pressed",String(v)),Ve.dataset.now=v?"first":"behind",Ve.title=Y,Ve.setAttribute("aria-label",Y),Ve.querySelector("span").textContent=Y,Ye("camera-news").textContent=v?"First person":"Third person"}function E(){!s.stopped&&s.end<0&&(Ye("replay-intro").hidden=s.s.phase!=="ready"||s.reduced,o.showModal(),oe())}function J(){if(s.curtain){ge();return}if(ie(),H.clear(),!document.getElementById("folio")){parent.location.replace("/?gfx=felt-garden&view=portfolio");return}n.classList.add("portfolio-open"),oe()}function ne(Y){Ye("top").querySelector('[data-play="mode"],#modes')?.before(Y),Y.hidden=!1}function _(){G=s.end+.8,Ye("announce").textContent="Lawn complete. The ending is playing. Choose Skip ending to go straight to tea.",L()}function te(){G=1/0,Z.hidden=X.hidden=!0}function me(){te(),s.skip?N():s.fade<0&&!s.settled&&(s.fade=0,w.audio?.jump())}function ze(){let Y=s.curtain;Y&&(s.curtain=null,clearTimeout(Y.timer),Y.cloth?.remove(),n.classList.remove("curtain-call","last-stripe"),Ye("hud").inert=Ye("top").inert=!1,Ye("dip").style.opacity=0)}function ge(){s.curtain&&(s.settled=!0,u.phase!=="done"&&u.sweep(1),Ye("announce").textContent=s.skip?"Opening portfolio.":"Lawn complete. Opening portfolio.",ze(),J())}function Ce(Y){parent.Shelf?.warmStage?.()?.then(Ve=>{!Ve||Y.stage===Ve||s.curtain!==Y||Y.time>=Y.drop||(Y.cloth?.remove(),Y.stage=Ve,Y.cloth=Ve.lower())}).catch(()=>{})}function Oe(Y){if(s.settled||s.end>=0)return;let Ve=u.phase==="ready";H.clear(),ie(),s.lens.finish(),s.area=0,s.skip=Y,s.end=0,u.phase="finishing",u.v=u.turn=0,c=-1,Ye("dip").style.opacity=0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again";let Me=Y?1.128:.463,Ne=s.curtain={start:s.clock,time:0,amount:0,sweep:Me,drop:Me+.085,ready:Ve,cloth:null};if(s.reduced||g||!window.frameElement){ge();return}Ne.front=Fe=>{let Be=Ne.amount,Ie=Fe-u.deck.x,Je=.105-.218*S(0,4.94,Math.abs(Ie)),_e=.021*K(3.83*Fe+7.37*Be)+.012*ee(9.31*Fe-6.18*Be);return le(Be+(Je+_e)*4*Be*(1-Be))},Ne.timer=setTimeout(()=>{s.curtain===Ne&&ge()},1e3*(Ne.drop+2.12)),Ce(Ne),L(),Ye("hud").inert=Ye("top").inert=!0,Ye("announce").textContent=(Y?"Finishing the lawn.":"Lawn complete.")+" Tap or press Enter for the portfolio.",n.classList.toggle("last-stripe",!Ve),n.classList.add("curtain-call"),j(),s.note?.("sweep",null,null,Y?1.05:.63,Y?1.05:1.55)}t.addEventListener("keydown",Y=>{s.curtain&&Y.code==="Enter"&&!Y.repeat&&(Y.preventDefault(),ge())}),t.addEventListener("pointerdown",Y=>{s.curtain?.time>.3&&Y.isPrimary&&Y.button===0&&(s.curtain.press=Y)}),t.addEventListener("pointerup",Y=>{let Ve=s.curtain?.press;Ve?.pointerId===Y.pointerId&&Math.hypot(Y.clientX-Ve.clientX,Y.clientY-Ve.clientY)<10&&ge()});function be(Y){let Ve=s.curtain;Ve.time+=Y;let Me=Ve.time;if(u.phase!=="done"){let Fe=le((Me-.021)/(Ve.sweep-.021));Ve.amount=Fe+.43*Fe*(1-Fe)*(2*Fe-1),u.sweep(Ve.amount,Ve.front)}let Ne=Me-Ve.drop;if(Ne>=0&&Ne<Y&&s.note?.("pull",null,null,.94,.83),Ne>=.314&&Ne-Y<.314&&s.note?.("huff",null,null,1.02,.876),Ne>=1.048&&Ne-Y<1.048&&s.note?.("close",null,null,1.3,1.22),Ne>=1.23){ge();return}w.step?.(Y,null),s.lens.update(s,Y)}function C(){let Y=s.curtain,Ve=Y.time-Y.drop;if(!(Ve<0)){if(Y.cloth&&!Y.dissolve)try{if(Y.cloth.draw(Ve))return}catch{Y.cloth.remove(),Y.cloth=null}Y.dissolve=!0,Ye("dip").style.opacity=String(S(0,.29,Ve)),Ve>=.3&&ge()}}function P(Y){s.end>=0||(H.clear(),ie(),g||j(),s.lens.finish(),s.end=0,s.skip=Y,u.phase="finishing",u.v=u.turn=0,c=-1,Ye("dip").style.opacity=0,Y?(Ye("mow-all").disabled=!0,n.classList.add("skipping")):(n.classList.add("finale"),s.reduced?L():_()),s.reduced?me():g||w.finish?.())}function q(Y=!1){if(!s.settled){if(te(),s.settled=!0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again",s.skip){J();return}Ye("tea").hidden=!1,Y&&ne(X),Ye("announce").textContent=Y?"Lawn’s done! Mow again, view work or play the ending.":"Lawn’s done! Mow again or view work.",Ye("final-title").focus({preventScroll:!0})}}function N(){s.end<0||s.settled||(s.fade=-1,Ye("dip").style.opacity=0,u.sweep(1),s.end=10.8,s.first=!1,w.jump?.(),q())}function he(){s.stopped||!s.settled||X.hidden||(X.hidden=Ye("tea").hidden=!0,s.settled=!1,s.end=$o,j(),_())}function ue(){ze(),te(),B(!1),H.clear(),f=h(),u.reset(),f=Math.random,Object.assign(s,{clock:0,dt:0,area:0,end:-1,fade:-1,skip:!1,settled:!1,lastMove:0,lastPick:-100,target:null,photo:!1}),s.first=v,c=-1,O=!1,Ye("dip").style.opacity=0,n.classList.remove("finale","skipping"),Ye("tea").hidden=!0,Ye("work").textContent="View work",Ye("mow-all").disabled=!1,Ye("announce").textContent="",o.open&&o.close(),s.lens.update(s,0,!0),w.reset?.(),Q(),D.update(!0),g||(L(),oe())}function V(Y,Ve){if(s.settled&&m())return;let Me=u.picked;if(s.clock+=Y,s.dt=Y,s.arrival>=0){if(s.arrival===0&&!g&&w.audio?.autoplayIntro?.(),ae(),s.arrival<.282&&s.arrival+Y>=.282&&s.note?.("sing",u.deck.x,u.deck.z,.823),s.enteringFirst&&s.arrival<1.21)for(let[Ne,Fe,Be]of[[.588,.692,1.16],[.892,.438,1.02],[1.201,.203,.914]])s.arrival<Ne&&s.arrival+Y>=Ne&&s.note?.("bump",u.deck.x,u.deck.z,Fe,Be);s.arrival+=Y,s.enteringFirst&&(s.first=s.arrival>=sn,s.arrival>os-.302&&(Ye("arrival-scene").style.opacity=String(S(os,os-.302,s.arrival)))),s.arrival>=(s.enteringFirst?os:ts)&&B(!1)}if(s.curtain){be(Y);return}if(s.fade>=0){s.fade+=Y;let Ne=s.fade;Ye("dip").style.opacity=String(S(0,.245,Ne)*(1-S(.293,.677,Ne))),Ne>=.257&&s.end<10.8&&(u.sweep(1),s.end=10.8,s.first=!1,s.area=0,w.jump?.(),s.note?.("tea",null,null,1,1,.079)),Ne>=.677&&(s.fade=-1,q(!0)),Ne>=.257&&s.lens.update(s,Y);return}if(s.end>=0)s.end+=Y,u.phase!=="done"&&u.sweep(We(1,s.end/1.2)),s.end>=$o&&(s.first=!1),s.end>=G&&(G=1/0,ne(Z)),s.end>=(s.skip?1.21:10.8)&&q(),s.area=0;else{if(Ve&&(s.lastMove=s.clock),s.area=u.step(Y,Ve),Me!==u.picked&&(s.lastPick=s.clock),u.phase==="finishing"){Oe(!1);return}!O&&!s.photo&&!g&&u.progress()>.635&&(O=!0,window.frameElement&&parent.Shelf?.dressStage?.())}w.step?.(Y,Ve),s.lens.update(s,Y)}function I(Y,Ve=!1){Ve&&s.lens.update(s,0,!0),!T&&(w.draw(Y,Ve),s.curtain?.ready||D.update(Ve),s.curtain&&C())}function se(Y){if(k=0,!(s.stopped||z||g))try{if(T){if(!s.enteringFirst)return;if(!W.running){n.classList.remove("showing-film","holding-film"),k=requestAnimationFrame(se);return}if(W.held)return}let Ve=l?pe(1e-5,(Y-l)*.001):1/60,Me=W.advance(We(Ve,.1),T);if(Me>.31&&s.enteringFirst){let Fe=Me-.04;s.arrival+=Fe,s.clock+=Fe,Me=.04}T&&n.classList.toggle("showing-film",W.covered),l=Y,(!s.enteringFirst||!s.phone&&s.first&&s.arrival>=7.05&&!W.covered)&&w.calibrate?.(Ve),c>=0&&(c+=Me,c>=.125&&(s.first=v),Ye("dip").style.opacity=String(s.reduced?0:pe(0,1-Math.abs(1-c*8))),c>=.25&&(c=-1));let Ne=Math.ceil(Me*30);for(let Fe=0;Fe<Ne;Fe++)if(V(Me/Ne,H.input(Me/Ne)),s.stopped)return;if(T&&s.enteringFirst&&W.running&&(W.held||s.arrival>=5.061)){W.hold(),n.classList.add("holding-film");return}!W.covered&&(s.fade<0||s.fade>=.257)&&I(Ve),!s.stopped&&!g&&!k&&(k=requestAnimationFrame(se))}catch(Ve){A(Ve)}}function A(Y){z||(s.curtain&&ge(),z=!0,s.stopped=!0,W.release(),cancelAnimationFrame(k),w?.hush?.(!0),w?.audio?.close(),e(Y))}function oe(){z||document.hidden||m()||!!document.querySelector("dialog[open]")?(s.stopped=!0,H.clear(),s.enteringFirst&&W.release(),cancelAnimationFrame(k),k=l=0,w.hush?.(!0)):(s.stopped=!1,w.hush?.(!s.sound),!k&&!g&&(k=requestAnimationFrame(se)))}function ve(){let Y=innerWidth||1,Ve=innerHeight||1,Me=getComputedStyle(n),Ne=Math.max(parseFloat(Me.getPropertyValue("--inner-bottom"))||0,parseFloat(Me.getPropertyValue("--outer-bottom"))||0);s.lens.size(Y,Ve,Ne),w.resize(Y,Ve),W.resize(),s.curtain&&s.curtain.time<s.curtain.drop&&Ce(s.curtain),g&&I(0,!0)}function ye(){let Y=n.classList.contains("portfolio-open");Y&&B(!1),!Y&&b&&s.settled&&ue(),b=Y,oe()}Ye("pause").onclick=E,Ye("resume").onclick=()=>o.close(),o.onclose=()=>{oe(),L()},Ye("quality").value=s.quality,Ye("quality").onchange=Y=>{s.quality=Y.target.value,Go.set("quality",s.quality),w.quality?.(),ve()},Ye("steady").onchange=Y=>{s.steady=Y.target.checked,Go.set("steady",s.steady?"on":"off"),s.steady&&v&&(v=s.first=!1,c=-1,Ye("dip").style.opacity=0),Q(),u.phase==="ready"&&w.action?.reset(),s.lens.update(s,0,!0),I(0)},Ye("blade").onchange=Y=>{u.blade=Y.target.checked,D.update(!0)},$.querySelector("span").textContent=(s.phone?"Tap":"Click")+" for sound",$.onclick=()=>{let Y=!!w.audio?.audible;Y||!s.sound?fe():j(),Y||s.note?.("sing",null,null,.693),ae()},Ye("skip-intro").onclick=ie,Z.onclick=()=>{!Z.hidden&&!s.stopped&&N()},X.onclick=he,Ye("replay-intro").onclick=()=>{s.reduced||(ue(),B(!0),s.lens.update(s,0,!0))},Ye("autoplay-intro").checked=s.intro,Ye("autoplay-intro").onchange=Y=>{s.intro=Y.target.checked,Go.set("intro",s.intro?"on":"off")},Ye("audio").setAttribute("aria-pressed",String(s.sound)),Ye("audio").onclick=fe,Ye("view").onclick=Ye("person").onclick=ce,Ye("name").onclick=Y=>{Y.preventDefault(),J()},Ye("workbtn").onclick=Ye("view-work").onclick=J,Ye("work").onclick=()=>n.classList.toggle("portfolio-open"),Ye("mow-all").onclick=()=>Oe(!0),Ye("again").onclick=Ye("restart").onclick=()=>{g=!1,ue()};let de=new MutationObserver(ye);if(de.observe(n,{attributes:!0,attributeFilter:["class"]}),window.frameElement&&de.observe(window.frameElement,{attributes:!0,attributeFilter:["inert"]}),new MutationObserver(oe).observe(n,{attributes:!0,subtree:!0,attributeFilter:["open"]}),d.addEventListener("change",()=>{s.reduced=d.matches,s.reduced&&(ie(),s.curtain?ge():s.end>=0&&me())}),window.addEventListener("resize",ve),document.addEventListener("visibilitychange",oe),window.addEventListener("pagehide",Y=>{w.hush?.(!0),H.clear(),W.release(),!Y.persisted&&window.parent!==window&&parent.felt===window.felt&&delete parent.felt}),window.addEventListener("pageshow",oe),s.phone&&s.quality==="high"&&(s.first=v),ve(),ue(),y()?B(!0):W.release(),T){s.lens.update(s,0,!0);try{let Y=await F;if(z)return;Y.resize(innerWidth,innerHeight),await w.rehearse(Y,()=>Y.draw(0,!0)),w=Y}catch(Y){A(Y);return}if(z)return;T=!1,w.resize(innerWidth,innerHeight),W.resume(),n.classList.remove("showing-film","holding-film"),n.classList.toggle("opening",s.arrival>=0),l=0}I(0,!0),t.dataset.ready="1",n.classList.remove("preparing");let ke=Ye("garden-loading").querySelector("canvas");ke&&setTimeout(()=>ke.remove(),350),!r.has("studio")&&window.frameElement&&W.afterRelease(()=>parent.Shelf?.warmStage?.());function Se(Y=!0){g=Y,Y?(W.release(),cancelAnimationFrame(k),k=l=0,w.hush?.(!0)):(s.photo=!1,oe())}function Ze(Y,Ve=null){if(!(Y>0))return I(0),u.progress();let Me=Math.max(1,Math.ceil(Y*60));for(let Ne=0;Ne<Me;Ne++)V(Y/Me,typeof Ve=="function"?Ve(u,Ne*Y/Me):Ve);return m()||I(Y),u.progress()}function Le(Y="start",Ve=10.8){if(Se(),v=Y==="arrival"&&i,ue(),s.photo=!0,Y==="arrival"){B(!0),I(0,!0);return}if(Y==="start"){I(0,!0);return}let Me=(Je,_e,rt)=>{u.angle=rt,u.x=Je,u.z=_e,u.deck={x:Je+K(rt),z:_e+ee(rt)}},Ne=s.lens.camera.aspect,Fe=Ne<.954?.685:2.165+.46*S(.978,1.162,Ne)*(1-S(1.249,1.583,Ne));if(u.daisies=[{x:-3.05,z:-1.032,picked:!1,age:3},{x:-1.51,z:.92,picked:!1,age:3},{x:Y==="mid"?Fe:Ne<.75?.701:2.957,z:Y==="mid"?Ne<.954?2.099:1.035:Ne<.75?1.493:.051,picked:!1,age:3}],Y==="back"&&(u.daisies[2]=Ne>=.84?{x:2.255,z:-2.44,picked:!1,age:3}:{x:1.713,z:-.993,picked:!1,age:3}),Y==="first"){let Je=s.lens.camera.aspect,_e=S(1.021,1.681,Je);u.daisies[2]=Je<.84?{x:.516,z:.229,picked:!1,age:3}:{x:.028+We(2.836,(.624+.107*_e)*Je),z:.747-2.612*_e,picked:!1,age:3}}let Be={go:1,turn:0};u.phase="mowing";function Ie(Je,_e,rt=305){let je=_e?Ge:0;Me(Je+1,_e?3.26:-3.26,1.5*Ge),u.v=0;for(let we=0;we<56;we++)V(1/60,{go:0,turn:_e?-1:1});if(u.angle=je,u.turn=0,Y==="back"&&!_e&&Je>0&&Ne>=.84)for(let we=0;we<3;we++)V(1/60,null);for(let we=0;we<rt;we++)V(1/60,Be)}if(Y==="mid"&&Ne>=1.566){let Je=function(we){for(let He=1;He<=63;He++){let Ke=We(He,63-He,13)/13;V(1/60,{go:0,turn:we*Ke*.6*Ge/1.9})}},_e=function(we,He=1){for(let Ke=0;Ke<we;Ke++)V(1/60,{go:He,turn:0})};u.daisies[0]={x:-2.735,z:2.611,picked:!1,age:3},u.daisies[1]={x:-2.02,z:-2.797,picked:!1,age:3},u.daisies[2]={x:2.123,z:.5903,picked:!1,age:3},Me(-2.046,3.27,1.5*Ge),Je(-1);let rt=-1;for(let[we,He]of[[.794,21],[.95,44],[.965,45],[.961,45]])_e(305),Je(rt),_e(He,we),_e(13,0),Je(rt),rt=-rt;let je=(we,He)=>we>0&&we<He?K(we*Ge/He):0;_e(25);for(let we=1;we<=136;we++){let He=.792*(je(we,35)-je(we-61,35))-.17*(je(we-95,13)-je(we-111,13)),Ke=(we>61&&we<=117?.273:1)*Math.sqrt(1-He*He);V(1/60,{go:Ke,turn:He})}}else{Ie(-3.06,!0),Ie(-2.295,!1),Ie(-1.53,!0),Ie(-.751,!1);let Je=Y==="back"||Y==="turn",_e=Ne>=(Y==="mid"?.954:.84);if(Ie(.028,!0,Je?300:Y==="mid"?_e?114:93:Y==="first"&&_e?117:81),Y==="mid"&&!_e)for(let we=0;we<15;we++)V(1/60,{go:Math.sqrt(1- -.708*-.708),turn:-.708});Je&&Ie(.769,!1,Y==="turn"?4:_e?124:129)}Y==="first"&&(v=s.first=!0),(Y==="end"||Y==="thread"||Y==="finish")&&(P(!1),Ze(Y==="thread"?7.53:Ve),Se()),w.mark?.(Y),Q(),I(0,Y!=="mid"&&Y!=="back"&&Y!=="turn")}let Te={rules:u,play:Ze,show:Le,freeze:Se,reset:ue,render:()=>I(0,!0),g:s,world:w};window.felt=Te,window.parent!==window&&parent.Shelf&&(parent.felt=Te),oe()}export{Cd as boot};

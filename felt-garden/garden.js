// Mo the lawn! / Felt. Generated from main.js by tools/pack.mjs.
var rr=[[.528,-.948,.954,.156,-.179,[3,25,36,66,148,159,211,268,481]],[.718,-.483,1.057,.149,-.367,[4097,5590,8591,5444,41,3416,9452,7930,3634]],[.92,-.229,1.528,.143,-.422,[8900,3646,6e3,6149,3290,3941,8685,5392,1035]],[1.134,.586,1.732,.132,-.49,[7564,6364,198,7744,4810,7214,1398,3361,4662]],[1.396,.645,1.938,.129,-.641,[4275,3671,8535,5571,4918,3227,9053,7705,7221]],[1.578,.053,1.847,.142,-.713,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1.961,-.127,1.536,.144,-.922,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1/0,.094,2.041,.147,-.653,[4,39,31,3671,8535,4275,2696,2225,7221]]].map(([t,e,o,n,a,l],p)=>({upTo:t,x:e,z:o,y:n,yaw:a,seeds:l,index:p}));function qs(t){for(let e of rr)if(t<e.upTo)return e;return rr[rr.length-1]}var _r=[[[.734,-1.343],[-1.104,.775,.37,.495,-.2],[.299,.634,.323,.546,.125]],[[.59,-1.109],[-1.278,.724,.356,.512,-.061],[.3,.634,.332,.548,.096]],[[.715,-1.052],[-1.551,.816,.359,.453,.118],[.478,.634,.362,.412,-.089]],[[.769,-1.118],[-1.513,.634,.38,.501,.169],[-1.143,.634,.356,.432,-.094]],[[.912,-.827],[-1.212,.634,.325,.501,-.196],[-1.188,.634,.38,.531,-.139]],[[1.086,-1.567],[-1.976,1.103,.38,.501,.287],[-1.52,.873,.349,.474,.144]],[[1.283,-1.108],[-2.145,1.071,.38,.471,.287],[-1.753,.767,.354,.468,.173]],[[1.274,-.784],[-1.759,.739,.35,.489,-.218],[-.318,.656,.349,.456,.182]]];var{sin:K,cos:$,abs:ge,max:he,min:We,sqrt:Mt,atan2:ut,hypot:He,PI:Pe,exp:Jt,pow:Kl,floor:Ae,round:Qt}=Math,Ee=Pe*2,eo=Pe/180,ae=(t,e=0,o=1)=>We(o,he(e,t)),be=(t,e,o)=>t+(e-t)*o,bo=(t,e,o,n)=>e+(t-e)*Jt(-o*n),Qe=t=>ut(K(t),$(t)),Ii=t=>t*t*(3-2*t),S=(t,e,o)=>Ii(ae((o-t)/(e-t))),Je=(t,e,o,n,a)=>S(t,e,a)*(1-S(o,n,a));function ft(t=42){let e=t|0;return(o=0,n=1)=>(e=Math.imul(e,1664525)+1013904223>>>0,be(o,n,e/4294967296))}var Lt=class{constructor(e=0){this.reset(e)}reset(e){this.x=e,this.v=0}to(e,o,n){let a=this.x-e,l=this.v+o*a,p=Jt(-o*n);return this.v=(this.v-l*o*n)*p,this.x=e+(a+l*n)*p,this.x}},zn=.473,to=6.8,Ut=7.1,Ht=to*.5,Rt=Ut*.5,$n=t=>ae(t,-Ht+.28,Ht-.28),es=t=>ae(t,-Rt+.28,Rt-.28),Ye=t=>document.getElementById(t),Go={get(t,e){try{return localStorage.getItem("mo:felt:"+t)??e}catch{return e}},set(t,e){try{localStorage.setItem("mo:felt:"+t,e)}catch{}}};var ts=3.684,os=8.25,sn=6.72,rn=t=>t.enteringFirst?S(5.35,8.14,t.arrival):t.first?1:0,$r=(t,e=!1)=>e?S(5.29,8.12,t):S(1.28,ts,t),an=t=>t<=2/3?0:t<=9/7?.45:1;function ea(t,e,o,n,a){if(t.enteringFirst)return Bi(t,e,o,n,a);let l=t.arrival,{x:p,z:m}=t.s.deck,f=ae((t.lens.camera.aspect-.75)*2),u=(U,V)=>be(U,V,f),y=S(-.268/3.649,1,l/ts),d=S(.314,u(1.776,1.676),l),r=S(.087,u(2.936,2.536),l),s=S(.594,ts,l),i=ut(e.x-p,e.z-m),q=He(e.x-p,e.z-m),z=He(e.x-o.x,e.z-o.z),x=e.y-o.y,c=ut(e.x-o.x,e.z-o.z)-i,v=be(u(1.661,1.926),i,s)-u(1.482,1.761)*(y-s),b=be(u(.891,.979),q,s)+.526*(y-s)+u(1.795,.585)*(d-s),O=be(u(.452,.484),e.y,s)+u(.944,.659)*(r-s);e.set(p+b*K(v),O,m+b*$(v));let T=S(.289,u(1.655,1.981),l),h=e.x-p+u(.262,.214)*T,L=e.z-m-u(.503,.283)*T,w=He(h,L),G=be(w,z,a),g=be(ut(h,L),v+c,a),C=be((O-u(.42,.38)-u(.39,.361)*T)/w,x/z,a);o.set(e.x-G*K(g),e.y-G*C,e.z-G*$(g));let H=1-S(.457,2.637,l),R=He(b,O-.443),W=He(e.x-p+.39,e.y-1.129,e.z-m-.814);return t.focus=be(be(W,e.distanceTo(o),a*.367),R,H),be(u(56.1,43.26)+u(7.81,4.25)*r,n,a)}function Bi(t,e,o,n,a){let l=t.arrival,{x:p,z:m}=t.s.deck,f=t.lens.camera.aspect,u=an(f),y=(ye,Z)=>be(ye,Z,u),d=ye=>Math.tan(ye*Pe/360),r=ye=>Math.atan(ye)*360/Pe,s=Math.atan2(e.y-o.y,He(e.x-o.x,e.z-o.z)),i=t.lens.chest.shift,q=He(e.x-p,e.z-m),z=e.y,x=S(1.62,3.78,l),c=S(1.73,3.8,l),v=S(0,1.95,l),b=S(5.12,8.167,l),O=1-b,T=be(S(5.28,6.855,l),S(5.413,7.836,l),S(.99,1.866,f)),h=y(1.991,2.249),L=y(.694,.77),w=y(1.155,1.152),G=y(-.215,-.306),g=y(.991,.734)+.167*(u===.45?1:0),C=y(1.967,1.932)-.047*v,H=y(.925,1.004)+.032*v,R=(u===0?.498:.581)+.014*v,W=be(H*K(C),h,x)*O,U=q*q-L*L,V=.879*h*h/U,F=be(H*$(C),Math.sqrt(L*L+U*(1-O*O)**V),x),D=be(be(R,w,c),z,b);e.set(p+W,D,m+F);let M=G*x,Q=g*x,te=He(W-M,F-Q),se=ut(h-G,L-g)-ut(h,L),A=x<1?ut(W-M,F-Q):ut(W,F)+se*(1-S(5.142,6.695,l)),ie=be(y(.415,.388),.927,c),ue=x<1?Math.atan2(D-ie,te):Math.atan2(w-.927,He(h-G,L-g)),re=s-Math.atan(i*d(n)),_=be(ue,re,S(5.883,7.986,l)),E=Math.hypot(W,F,z-.536),J=d(n)*Math.hypot(q,z-.536),oe=r(J/E),le=be(y(46.18,38.115),y(41.66,29.92),x),fe=f>15/7&&f<=2.4?15/7/f:1,we=be(fe===1?le:r(d(le)*fe),oe,T),Le=Math.tan(_+Math.atan(i*a*d(we)));o.set(e.x-3.4*K(A),e.y-3.4*Le,e.z-3.4*$(A));let xe=1-S(5.159,5.697,l),Se=He(W,F,D-.527)-.044*xe,Ve=He(W+.276,F-.875,D-1.121)-.113*xe;return t.focus=be(be(Se,Ve,S(1.884,3.37,l)),t.lens.chest.focus,S(5.283,7.094,l)),we}function ta(t,e){let o=()=>an(innerWidth/innerHeight),n=()=>!t.reduced&&!navigator.connection?.saveData&&innerWidth<=2.4*innerHeight,a=null,l=null;function p(){let c=a;if(!c)return;a=null;let{video:v,url:b}=c;c.reel&&(c.reel.onpart=null),c.request.abort(),v.onloadedmetadata=v.onloadeddata=v.onerror=null,v.pause(),v.removeAttribute("src"),v.remove(),v.load(),b&&URL.revokeObjectURL(b),c.after?.()}function m(c){let v=c.video;if(!(c!==a||!c.started||c.playing||v.readyState<1||document.hidden)){if(t.arrival>1.43){p();return}c.playing=!0;try{t.arrival>.148&&v.seekable.length&&v.seekable.end(0)>t.arrival+.082&&(v.currentTime=t.arrival+.063),v.play().then(()=>{c.running=!0},c.cancel)}catch{c.cancel()}}}function f(){if(!n()||a)return;let c=document.createElement("video");if(!c.canPlayType("video/mp4"))return;let v=o(),b=v===0?"tall":v===1?"wide":"square",O=window.reel?.name===b&&!window.reel.failed&&!window.reel.stopped?window.reel:null,T=new AbortController,h=a={video:c,crop:v,request:T,cover:!1,wait:0,since:null};h.cancel=()=>{a===h&&p()},c.playsInline=c.muted=c.defaultMuted=!0,c.disablePictureInPicture=c.disableRemotePlayback=!0,c.setAttribute("aria-hidden","true"),c.style.cssText="transition:none;opacity:0;pointer-events:none",c.preload="auto",c.onloadedmetadata=c.onloadeddata=()=>m(h);let L="./overture/"+b+".mp4?v=2611a0c4397";if(c.onerror=()=>{if(a===h){if(h.playing||t.arrival>.36){p();return}c.onerror=h.cancel,fetch(L,{signal:T.signal,priority:"low"}).then(G=>G.ok?G.blob():null).then(G=>{if(a===h){if(!G?.size){p();return}h.url=URL.createObjectURL(G.type==="video/mp4"?G:G.slice(0,G.size,"video/mp4")),c.src=h.url,c.load()}}).catch(h.cancel)}},e.prepend(c),!O){c.src=L,c.load();return}h.reel=O;function w(){if(!(a!==h||!h.reel)){if(O.onpart=null,O.cancel?.(),h.playing){p();return}h.url&&URL.revokeObjectURL(h.url),h.url=h.reel=null,c.src=L,c.load()}}if(O.live)try{u(h,w)}catch{w();return}O.start().then(G=>{if(!(a!==h||!h.reel||G&&O.live)){if(!G){w();return}h.reel=null,h.url=URL.createObjectURL(new Blob(O.parts,{type:"video/mp4"})),c.src=h.url,c.load()}})}function u(c,v){let{video:b,reel:O}=c,T=new O.Source;c.url=URL.createObjectURL(T),T.addEventListener("sourceopen",()=>{if(c!==a||T.readyState!=="open")return;let h;try{h=T.addSourceBuffer(O.codec)}catch{v();return}h.onerror=v;let L=0,w=()=>{if(!(c!==a||T.readyState!=="open"||h.updating))try{L<O.parts.length?h.appendBuffer(O.parts[L++]):O.done&&T.endOfStream()}catch{v()}};h.onupdateend=O.onpart=w,w()},{once:!0}),b.src=c.url,b.load(),b.requestVideoFrameCallback?.(()=>m(c))}function y(){d(),f(),a&&(a.started=!0,m(a))}function d(){a&&(a.crop!==o()||!n())&&p()}function r(c,v=!1){let b=a;if(!b||!b.started)return c;let O=b.video,T=t.arrival;if(!b.recued&&b.running&&b.since===null&&T<.12&&O.currentTime-T>.186&&O.seekable.length&&O.seekable.start(0)<=T&&O.seekable.end(0)>T+.08){b.recued=!0;try{O.currentTime=T,b.seekUntil=performance.now()+307}catch{}}if(O.seeking&&b.seekUntil>performance.now())return 0;if(v&&b.cover&&(O.paused||O.ended||O.readyState<2||O.seeking||O.currentTime>=5.667))return s(),O.seeking?0:he(0,O.currentTime-T);if(!b.running||O.seeking||O.readyState<2)return(b.since!==null||T>1.58)&&p(),c;let h=O.currentTime;if(b.since===null){if(T>1.59)return p(),c;let G=h-T-c;if(v&&G>.29&&h<1.43)return b.since=h,h-T;if(Math.abs(G)>.014)return Math.abs(G)>.29?(p(),c):We(1.21*c,he(.561*c,c+.31*G));b.since=T<.056?-.24:T}if(b.wait=h>T+1e-4?0:b.wait+c,b.wait>.14&&v&&b.cover)return s(),q(b),0;if(b.wait>.14||O.paused||O.ended||h>=5.667)return p(),h>=5.667&&h-T>.31?h-T:c;if(!b.join&&!v&&h>.5&&h<5.22){let G=O.buffered;G.length===1&&G.start(0)<=h&&G.end(0)<h+.25&&(b.join=h)}if(b.join&&h>=b.join+.15)return p(),he(0,h-T);let L=b.join?S(b.join+.15,b.join,h):S(5.635,5.25,h),w=S(b.since,b.since+.15,h)*(v?1:L);return O.style.opacity=String(w*(.997+5e-4*h)),b.cover=w===1&&(v||h<4.93),he(0,h-T)}function s(){!a?.running||a.held||(a.held=!0,a.video.pause())}let i=c=>c.buffered.length?c.buffered.end(c.buffered.length-1):0;function q(c){let v=c.video,b=setInterval(()=>{if(c!==a||!c.held){clearInterval(b);return}let O=i(v);v.readyState<3||O<We(v.currentTime+1.5,5.7)||(clearInterval(b),z(),l?.())},60)}function z(){let c=a;if(c?.held){if(c.video.ended||c.video.currentTime>=5.667||c.video.readyState<2){p();return}c.held=!1,c.wait=0,c.video.play().catch(c.cancel)}}function x(c){let v=a?.video;if(!(!v?.videoWidth||v.readyState<2))try{let b=document.createElement("canvas");b.width=v.videoWidth,b.height=v.videoHeight,b.getContext("2d",{alpha:!1}).drawImage(v,0,0),b.setAttribute("aria-hidden","true"),c.prepend(b)}catch{}}return{prepare:f,begin:y,resize:d,release:p,advance:r,hold:s,resume:z,still:x,afterRelease(c){a?a.after=c:c()},set onthaw(c){l=c},get buffered(){let c=a?.video;if(!c)return!1;let{reel:v}=a;return v?.done?c.readyState>=1:c.readyState<2?!1:v?.live?i(c)>1.3:c.readyState===4||c.buffered.length>0&&c.buffered.end(0)>3},get seconds(){return a?i(a.video):0},get inHand(){return a?i(a.video)-a.video.currentTime:0},get held(){return!!a?.held},get running(){return!!a?.running},get covered(){return!!a?.cover}}}import*as qo from"../vendor/three.module.min.js";var kn=[.108,.467,0],ns=[.121,.293,.006],ln=[.13,.097,0],Qo=[.154,.797,.007],ss=[.222,.641,.019],cn=[.246,.516,.042],zs=[.126,.7,.28],oa=[.158,.7,.28],ks=[0,.885,0],st={root:0,hips:1,body:2,head:3,browL:7,browR:8,waves:[[4,15],[5,6],[12,30]],bead:9,lid:10,grin:11,neck:13,lipMid:14,crown:15,cable:27,deck:30,motor:31,box:32,handle:33,stars:[38,39,40],lip:40,jaw:41,yarn:41,feet:[34,35,36,37],mug:42,tea:43,handThread:44},wo=t=>{let e=t<0?16:23;return{thigh:e,shin:e+1,hem:e+2,shoe:e+3,arm:e+4,fore:e+5,hand:e+6,yoke:t<0?33:43,cuffPin:t<0?31:32,relaxed:t<0?45:44}},Ss=[.224,.261,.295,.33,.38],Ks=t=>t<0?[17,34,35,36,16]:[24,37,38,39,23];var ar=.247,ir=.288,Wt={front:ar,back:ir,radius:(ar+ir)*.5,offset:(ir-ar)*.5},lr=[-1,1].flatMap(t=>[-1,1].map(e=>[t*.283,.12,1+(e>0?Wt.front:-Wt.back)])),rs=t=>[-.237,.215,.922+t*.078];function na(t,e){let[o,n,a]=rs(t),l=e*Math.PI/5,p=e%2?.013:.026,m=p*Math.cos(l),f=p*Math.sin(l);return[o+m,n+.154*m-.0024*Math.cos(l*2),a+f]}var Ne=(...t)=>new qo.Vector3(...t),xt=(t,e=1)=>Ne(t[0]*e,t[1],t[2]),Vo=()=>new qo.Matrix4,$e=(t=0,e=0,o=0)=>new qo.Quaternion().setFromEuler(new qo.Euler(t,e,o,"YXZ")),mt=(t,e,o,n=Ne(1,1,1))=>Vo().compose(e,o,n).multiply(Vo().makeTranslation(-t.x,-t.y,-t.z)),Dt=(t,e)=>mt(t,t,e),Nt=Vo().makeScale(0,0,0);function cr(t,e,o=!1,n=!1,a=!1){let l=t.bones;for(let p of l)p.identity();for(let p of e.bones)p.identity();l[st.lid].copy(Nt),l[st.lip].copy(Nt),l[st.jaw].copy(Nt),l[st.mug].copy(Nt);for(let p of st.stars)e.bones[p].copy(Nt);for(let p of[-1,1]){let m=wo(p);if(l[m.relaxed].copy(o?Nt:Vo()),o||l[m.hand].copy(Nt),n||a){let u=p<0?.173:-.193,y=-p*.32,d=xt(kn,p),r=xt(ns,p),s=xt(ln,p),i=xt(ln,p);i.z+=u,i.y+=p<0?.025:.064;let q=d.clone().lerp(i,.48).add(Ne(0,.012,.032));l[m.thigh].copy(Zo(d,r,d,q)),l[m.shin].copy(Zo(r,s,q,i)),l[m.shoe].copy(mt(s,i,$e(-y,0,0))),l[m.hem].copy(l[m.shin]),ra(l,p)}if(!o||o==="drive")continue;let f=xt(Qo,p);if(fr(t,p,f,xt(zs,p).add(Ne(0,n?.047:0,n?.094:0)),$e(-Pe/2),.04),n){l[m.hand].copy(Nt),p<0&&l[st.mug].copy(Nt);let u=xt(cn,p),y=u.clone().applyMatrix4(l[m.cuffPin]);l[m.relaxed].copy(mt(u,y,$e(-1.69,0,0))),l[m.cuffPin].copy(l[m.relaxed])}}}function Zo(t,e,o,n,a=0){let l=e.clone().sub(t),p=n.clone().sub(o),m=p.length()/l.length(),f=l.normalize(),u=p.normalize(),y=$e(0,a),d=new qo.Quaternion().setFromUnitVectors(f.clone().applyQuaternion(y),u).multiply(y),r=new qo.Quaternion().setFromUnitVectors(Ne(0,1,0),f),s=mt(t,o,d),i=Dt(t,r);return s.multiply(i).multiply(mt(t,t,$e(),Ne(1,m,1))).multiply(i.clone().invert())}function sa(t,e,o,n,a,l,p,m,f){let u=Ks(e),y=xt(kn,e),d=xt(ln,e),r=y.clone().sub(d).normalize(),s=n.clone().lerp(o,.5),i=n.distanceTo(o),q=he(1e-4,We(.212*i,p*.576)),z=2*ut(2*q,i),x=.5*i/K(z),c=x*z*2,v=Ne(),b=new qo.Quaternion,O=b.clone(),T=Ne(),h=Ne(1,c/(y.y-d.y),1);for(let L=0;L<u.length;L++){let w=(Ss[L]-d.y)/(y.y-d.y),G=(2*w-1)*z,g=$(G),C=K(G),H=s.clone().addScaledVector(a,-x*C).addScaledVector(l,x*(g-$(z))),R=v.copy(a).multiplyScalar(-g).addScaledVector(l,-C),W=.295*S(.292,.774,w)*S(.889,.478,R.y);R.y+=W*(1-R.y),R.x*=1-W,R.z*=1-W,R.normalize(),b.setFromAxisAngle(T.set(0,1,0),be(f,m,w+W*(1-w)*.85)),O.setFromUnitVectors(T.copy(r).applyQuaternion(b),R).multiply(b),t[u[L]].copy(mt(T.copy(d).lerp(y,w),H,O,h))}}function ra(t,e){let o=Ks(e),n=t[o[0]].elements,a=t[o[4]].elements;for(let l=1;l<o.length-1;l++){let p=S(.225,.357,Ss[l]),m=t[o[l]].elements;for(let f=0;f<16;f++)m[f]=be(n[f],a[f],p)}}function ur(t,e,o,n,a,l,p=1){let m=wo(e),f=xt(Qo,e),u=xt(ss,e),y=xt(cn,e),d=n.clone().sub(o),r=a.clone().sub(n),s=d.clone().normalize(),i=r.clone().normalize(),q=Ne(0,-1,0).applyQuaternion(l),z=s.clone().lerp(i,.59).normalize(),x=$e().setFromUnitVectors(q,z).multiply(l),c=$e().setFromUnitVectors(z,s).multiply(x);function v(w,G,g,C,H,R,W){let U=H.clone().applyQuaternion(C).multiplyScalar(W),V=w.makeRotationFromQuaternion(C).scale(Ne(W,W,W)).elements,F=R.sub(U);V[4]+=F.x/H.y,V[5]+=F.y/H.y,V[6]+=F.z/H.y;let D=G.clone().applyMatrix4(w);V[12]=g.x-D.x,V[13]=g.y-D.y,V[14]=g.z-D.z}let b=y.clone().sub(u),O=b.clone().applyQuaternion(l),T=t[m.fore];v(T,u,n,x,b,O.lerp(r,.38),p);let L=f.clone().applyMatrix4(T).sub(n).addScaledVector(s,-.35*d.length()).addScaledVector(i,.35*d.length());v(t[m.yoke],f,o,c,f.clone().sub(u),L,p)}function fr(t,e,o,n,a,l,p=.073,m=0,f=0){let u=t.bones,y=wo(e),d=xt(Qo,e),r=xt(ss,e),s=xt(cn,e),i=Ne(0,-.071,-.016),q=n.clone().sub(i.applyQuaternion(a));u[y.hand].copy(mt(s,q,a)),u[y.cuffPin].copy(u[y.hand]),e<0&&u[st.mug].copy(u[y.hand]);let z=q.clone().sub(o),x=z.length();z.normalize();let c=Ne(e*l,-.067+m*(.026-.004*f),-.014);c.addScaledVector(z,-c.dot(z)).normalize();let v=.16,b=.132,O=ae((v*v-b*b+x*x)/(2*x),.04,x*.526),T=ae(Math.sqrt(he(0,v*v-O*O)),.012,p+m*.022*S(.247,.159,x)),h=o.clone().addScaledVector(z,O-.002*m).addScaledVector(c,T);if(u[y.arm].copy(Zo(d,r,o,h)),ur(u,e,o,h,q,a,1+.045*m),m){let L=1+.062*m;u[y.arm].multiply(mt(d,d,$e(),Ne(L,1,L)))}}import*as no from"../vendor/three.module.min.js";import*as ko from"../vendor/three.module.min.js";var Ws=[],Sn=1/0,pr=0;function Ls(){for(;pr<Sn&&Ws.length;)pr++,Ws.shift().start()}var zo={got:0,hold(){Sn=0},share(t){Sn!==1/0&&(Sn=t,Ls())},release(){Sn=1/0,Ls()}};async function Kn(t,e=0){if(Sn===1/0)return t();await new Promise(o=>{Ws.push({start:o,rank:e}),Ws.sort((n,a)=>a.rank-n.rank),Ls()});try{return await t()}finally{pr--,Ls()}}async function aa(t){if(!t.body?.getReader)return t.arrayBuffer();let e=t.body.getReader(),o=[],n=0;for(;;){let{done:p,value:m}=await e.read();if(p)break;o.push(m),n+=m.length,zo.got+=m.length}let a=new Uint8Array(n),l=0;for(let p of o)a.set(p,l),l+=p.length;return a.buffer}var Ln=[],_o=[];function la(t){return import("./decode.js?v=7919e9f2fe4").then(({comb:e})=>e(t))}function mr(t){if(t.current||!Ln.length)return;let e=t.current=Ln.shift();t.thread.postMessage(e.args)}function ca(t){for(let o=0;o<t;o++){let n;try{n=new Worker(new URL("./decode.js?v=7919e9f2fe4",import.meta.url),{type:"module"})}catch{break}let a={thread:n,current:null};_o.push(a),n.onmessage=({data:l})=>{let{resolve:p,reject:m}=a.current;l.error?m(Error(l.error)):p(l),a.current=null,mr(a)},n.onerror=l=>{l.preventDefault(),n.terminate();let p=_o.indexOf(a);if(!(p<0))if(_o.splice(p,1),a.current&&Ln.unshift(a.current),_o.length)for(let m of _o)mr(m);else for(let m of Ln.splice(0))m.resolve(la(m.args))}}function e(){for(let o of _o.splice(0))o.thread.terminate();Ln.length=0}return e}var Wn=(t,e=3,o=!1)=>new ko.BufferAttribute(t,e,o);function ia({position:t,directions:e,skin:o,dye:n,detail:a}){return{position:Wn(t),normal:Wn(e,4,!0),skin:Wn(o,4),dye:Wn(n,4,!0),detail:Wn(a,4)}}function Ai(t){return _o.length?new Promise((e,o)=>{Ln.push({args:t,resolve:e,reject:o});for(let n of _o)mr(n)}):la(t)}var dr=["mo","room","herbarium","house","push","fence","patio"];async function jo(t,e=841,o=1,n=1,a=1,l={}){let p=await Kn(async()=>{let i=new URL("./wool/"+t+".bin",import.meta.url);t==="patio"&&i.searchParams.set("v","c19775decd7");let q=await fetch(i);if(!q.ok)throw Error("Missing wool pattern "+t);return aa(q)},dr.includes(t)?1+dr.length-dr.indexOf(t):1),f=await Ai({name:t,seed:e,amount:o,scale:n,portion:a,meshes:l,source:p}),u=ia(f),y=new ko.Box3().setFromArray(f.box),d=new ko.Box3().setFromArray(f.ends.box);function r(i,q=0,z=u){let x=q?new ko.InstancedBufferGeometry:new ko.BufferGeometry;return Object.assign(x.attributes,z),x.boundingBox=z===u?y:d,x.boundingSphere=x.boundingBox.getBoundingSphere(new ko.Sphere),x.setIndex(Wn(i,1)),q&&(x.instanceCount=q),x}let s=r(f.ends.index,0,ia(f.ends));return s.userData.full=f.ends.total??s.index.count,a<1&&s.setDrawRange(0,2*Math.floor(s.userData.full*.5*a)),{plain:r(f.index),plush:f.fur?r(f.fur,9):null,caster:f.shadow?r(f.shadow):null,garden:f.garden?r(f.garden):null,silver:f.silver?r(f.silver):null,ends:s}}import*as ot from"../vendor/three.module.min.js";var Tt=t=>({value:t});function ua(t,e,o=!1){let n=new ot.ImageLoader,a=[],[l,p,m,f,u,y,d]=["card.jpg","floss.jpg","pressed.jpg","canopy.webp","tow.jpg","skein.jpg",...o?[]:["down.jpg"]].map(R=>{let W=new ot.Texture;return a.push(Kn(()=>n.loadAsync(new URL("./wool/"+R,import.meta.url).href)).then(U=>{W.image=U,W.needsUpdate=!0,t.phone&&!o&&e.initTexture(W)})),W}),r=Promise.all(a);d&&(d.wrapS=d.wrapT=ot.RepeatWrapping,d.anisotropy=2),u.wrapS=u.wrapT=ot.RepeatWrapping,u.anisotropy=2,f.wrapS=f.wrapT=ot.RepeatWrapping,y.wrapS=y.wrapT=ot.RepeatWrapping,y.anisotropy=2,m.wrapS=m.wrapT=ot.RepeatWrapping,m.anisotropy=o?3:1,p.wrapS=p.wrapT=ot.RepeatWrapping,p.anisotropy=o?2:1,l.wrapS=l.wrapT=ot.RepeatWrapping,l.anisotropy=o?3:1;let s=ft(31991),i=new ot.DataTexture(Uint8Array.from({length:256*256},()=>s(0,256)),256,256,ot.RedFormat);i.wrapS=i.wrapT=ot.RepeatWrapping,i.magFilter=ot.NearestFilter,i.minFilter=ot.NearestFilter,i.needsUpdate=!0;let q=new ot.Scene,z=new ot.Scene,x=new ot.Scene,c=new ot.OrthographicCamera(-1,1,1,-1,.1,40),v=new ot.DepthTexture(1024,1024,ot.UnsignedIntType);v.compareFunction=ot.LessEqualCompare,v.minFilter=v.magFilter=ot.LinearFilter;let b=new ot.WebGLRenderTarget(1024,1024,{format:ot.RedFormat,depthTexture:v,generateMipmaps:!1}),O=new ot.DepthTexture(1,1,ot.UnsignedIntType);O.compareFunction=ot.LessEqualCompare,O.minFilter=O.magFilter=ot.LinearFilter;let T=new ot.WebGLRenderTarget(1,1,{format:ot.RedFormat,depthTexture:O,generateMipmaps:!1}),h=new ot.Matrix4,L=!1;function w(){if(t.phone)return e.copyTextureToTexture(T.depthTexture,v);let{state:R,properties:W}=e,U=W?.get?.(T)?.__webglFramebuffer,V=W?.get?.(b)?.__webglFramebuffer;if(ot.REVISION!=="170"||!U||!V||!R?.bindFramebuffer)return e.copyTextureToTexture(T.depthTexture,v);let F=e.getContext(),{width:D,height:M}=b;R.bindFramebuffer(F.READ_FRAMEBUFFER,U),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);try{F.blitFramebuffer(0,0,D,M,0,0,D,M,F.DEPTH_BUFFER_BIT,F.NEAREST)}finally{R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}}let G=new ot.Vector3(-.54,.89,.74).normalize(),g={uReveal:Tt(!1),uGust:Tt(0),uCanopy:Tt(f),uCloth:Tt(l),uTow:Tt(u),uPress:Tt(m),uWeft:Tt(y),uDown:Tt(d||y),uNap:Tt(p),uFlecks:Tt(i),uSun:Tt(G),uDepth:Tt(v),uKey:Tt(new ot.Matrix4),uBlur:Tt(.0023),uBias:Tt(12e-5),uSunSize:Tt(1),uDusk:Tt(0),uLate:Tt(0),uStudio:Tt(1),uClock:Tt(0),uBrush:Tt([new ot.Vector3(50,50,50),new ot.Vector3(50,50,50)]),uPads:Tt(Array.from({length:4},()=>new ot.Vector3(50,50,50))),uPaw:Tt(new ot.Vector3(50,50,0)),uDent:Tt(new ot.Vector4(0,0,0,0)),uSatin:Tt(new ot.Vector4(0,0,0,0)),uFleece:Tt(t.phone?5:9)};function C(R,W,U=!0){c.left=c.bottom=-W*.5,c.right=c.top=W*.5,c.position.copy(R).addScaledVector(G,19),c.lookAt(R),c.updateProjectionMatrix(),c.updateMatrixWorld(),g.uKey.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),g.uBlur.value=(U?.023:.0172)/W,g.uSunSize.value=W,g.uBias.value=U?31e-5:77e-6,x.children.length>0&&((b.width!==T.width||!L||!h.equals(g.uKey.value))&&(T.setSize(b.width,b.height),e.setRenderTarget(T),e.render(x,c),e.setRenderTarget(null),h.copy(g.uKey.value),L=!0),e.initRenderTarget(b),w(),e.autoClear=!1),e.setRenderTarget(b),e.render(z,c),e.autoClear=!0,e.setRenderTarget(null)}function H(R){e.compile(new ot.Mesh(void 0,R),c,q)}return{scene:q,casters:z,scenery:x,baked:T,uniforms:g,sun:G,key:c,shadow:b,map:C,prepare:H,loaded:r}}var Tn=`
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
`,Vn=`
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
`,Vs=`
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
}`;async function So(t,e,{seed:o=8888,lint:n=1,fibreScale:a=1,fur:l=!1,shared:p=null}={}){let m=Array.from({length:46},()=>new no.Matrix4),f=new no.Group,u=new no.Group;e.scene.add(f),e.casters.add(u);let y={...e.uniforms,uBones:{value:m},uOnlyArms:{value:0},uAside:{value:0},uSettle:{value:0},uFinder:{value:new no.Vector4(0,0,0,0)},uCount:{value:0},uRoves:{value:l},uMachine:{value:t==="push"},uBodyNap:{value:1},uLoft:{value:1}},d=(h,L=!1)=>{let w=new no.ShaderMaterial({uniforms:y,vertexShader:vr,fragmentShader:h==="CAST"?"void main(){gl_FragColor=vec4(1.);}":yr,defines:{[h]:1},transparent:L,depthWrite:!L}),G=h==="LINT"?new no.LineSegments(void 0,w):new no.Mesh(void 0,w);return G.frustumCulled=!1,t==="buckeye"&&(G.userData.macro=!0),h==="FLEECE"&&(G.renderOrder=5),h==="LINT"&&(G.renderOrder=6),(h==="CAST"?u:f).add(G),G},r=d("FABRIC"),s=d("FLEECE",!0),i=d("LINT",!0),q=d("CAST"),z=t==="earth"?.134:t==="butterfly"?.216:1,x=p||await jo(t,o,n,a,z);r.geometry=x.plain,s.geometry=x.plush,i.geometry=x.ends,q.geometry=x.caster;let c=[];if(t==="mo")for(let h of[r,s,i]){let L=h.geometry,w=L.index.array,G=L.attributes.skin.array,g=h.isLine?2:3,C=(U,V)=>U===21||U===22||U===28||U===29||(U===20||U===27)&&V===9,H=new w.constructor(w.length),R=0,W=w.length;for(let U=0;U<w.length;U+=g){let V=C(G[w[U]*4],L.attributes.detail.array[w[U]*4+1]);V||(W-=g);let F=V?R:W;for(let D=0;D<g;D++)H[F++]=w[U+D];V&&(R=F)}w.set(H),c.push([L,R])}let v=new no.Vector3,b=t==="mo",O=t==="push";function T(){for(let[h,L]of c)h.setDrawRange(0,y.uOnlyArms.value>.5?L:1/0);if(f.updateMatrixWorld(!0),u.matrixAutoUpdate=!1,u.matrix.copy(f.matrixWorld),u.matrixWorldNeedsUpdate=!0,u.visible=f.visible,e.camera&&e.scale&&t!=="buckeye"&&y.uOnlyArms.value<.5){v.set(0,b?1.11:O?.29:.14,O?.84:0).applyMatrix4(f.matrixWorld);let h=e.scale/Math.max(.15,v.distanceTo(e.camera.position)),L=b?.138+91e-5*h:O?.245+.00116*h:t==="kitten"?.023+39e-5*h+Math.min(.528,Math.max(0,h-460)*97e-5):z<1?z:.066+46e-5*h;L=Math.min(1,L*e.fibres);let w=x.ends.userData.full;x.ends.setDrawRange(0,Math.round(.5*w*L)*2),y.uBodyNap.value=1+.558*(1-L)}else y.uBodyNap.value=1;x.plush.instanceCount=e.uniforms.uFleece.value,s.visible=x.plush.instanceCount>0}return{name:t,geometry:x,root:f,cast:u,sync:T,bones:m,surface:r,shell:s,fibres:i,caster:q,uniforms:y}}function xr(t,e={}){let{yaw:o=0,nod:n=0,cant:a=0,breath:l=0,blink:p=!1,song:m=0,wing:f=0,fly:u=0,flap:y=0,flick:d=0,tail:r=0,crouch:s=0,peck:i=0,feet:q=u,chin:z=0,grip:x=0,launch:c=0,fold:v=0}=e,b=t.bones,O=S(.34,.959,i),T=1-O,h=i+.038*O*(1-S(.881,1,i)),L=Ne(0,.042,-.004),w=b[1].copy(mt(L,Ne(0,.042-.009*s-.0016*O,-.004+.004*i),$e(.133*s+.969*i+.512*u-.047*l*T),Ne(1+.037*l*T,1-.06*s,1+.025*l*T))),G=Ne(0,.104,.015),g=G.clone().applyMatrix4(w),C=b[2].copy(mt(G,g,$e(n*T+1.365*h-.17*m+.26*u-.105*z,o*T+.046*O,a*T)));b[p?4:3].copy(C),b[p?3:4].copy(Nt),b[5].copy(C).multiply(Dt(Ne(0,.132,.057),$e(-.144*m))),b[6].copy(C).multiply(Dt(Ne(0,.132,.057),$e(.367*m)));for(let H of[-1,1]){let R=H<0?7:11,W=Ne(H*.038,.108,.013),U=$e(.551*f),V=$e(0,0,(1.529*f+.099*y+.079*d)*H).multiply(U);V.premultiply($e(0,-1.523*f*H)),V.premultiply($e(0,0,.969*y*H)),V.premultiply($e(-.33*u+c));let F=b[R].copy(w).multiply(Dt(W,V)),D=Ne(H*.044,.083,-.024);for(let _=1;_<4;_++){let E=(2-_)*.131*f;b[R+_].copy(F).multiply(mt(D,D,$e(E,(.039*y+.097*f)*H,-.038*f*H),Ne(1,1+.428*f,1+.552*f)))}let M=Ne(H*.015,.053,-.009),Q=Ne(H*.021,.004,.002),te=S(.054,.78,q),X=M.clone().applyMatrix4(w),se=$e(1.45*q+.368*v,.112*q*H,-.078*q*H),A=Q.clone().sub(M).applyQuaternion(se).add(X);A.z+=.014*v,A.y+=.0067*v;let ie=mt(Q,Q.clone().lerp(A,te),se,Ne(1,1,1));b[H<0?16:17].copy(ie),b[H<0?26:27].copy(ie).multiply(mt(Q,Q,$e(),Ne(1,1-.211*s*T,1)));let ue=H<0?18:22,re=x+.983*te*(1-x)+.46*v;for(let _=0;_<3;_++){let E=[.345,.53,.721][_]*re,J=Ne(H*.021,.004,.002+[.00149,.0067,.01172][_]);b[ue+_].copy(ie).multiply(Dt(J,$e(E)))}b[ue+3].copy(ie).multiply(Dt(Ne(H*.021,.004,-.005),$e(-.435*re)))}b[15].copy(w).multiply(Dt(Ne(0,.058,-.047),$e(r*.593+.21*u,.144*d)))}function fa(t,e={}){let{yaw:o=0,nod:n=0,tilt:a=0,bob:l=0,blink:p=!1,sniff:m=0,clutch:f=0,down:u=0,peek:y=0,pop:d=0,duck:r=!1}=e,s=t.bones,i=Ne(0,.114,.003),q=i.clone().add(Ne(0,-.012+.004*l-.162*u-.074*u**4+.018*d+.004*y,.006*l-.015*y));s[1].copy(mt(i,q,$e(.151*u,.328*o)));let z=s[2].copy(mt(i,q,$e(n+(r?.681*u:0),o,a)));s[p?4:3].copy(z),s[p?3:4].copy(Nt);let x=Ne(0,.167,.102);s[5].copy(z).multiply(mt(x,x.clone().add(Ne(0,.004*m,.003*m)),$e(-.214*m)));for(let c of[-1,1]){let v=Ne(c*.082,.094,.079),b=f*(c>0?.474:1),O=S(c<0?.162:.014,c<0?.719:.493,u),T=4*O*(1-O),h=(r?-.135*u:-.083*O+.043*T)+.005*b+.002,L=v.clone().add(Ne(-c*.036*O,h,-.035*O));s[c<0?6:7].copy(mt(v,L,$e(-.273*b-.589*T,-c*.13,.124*b)))}}function gr(t,e=0,o=e){for(let n of[-1,1])for(let a=0;a<2;a++){let l=(n>0?3:1)+a;t.bones[l].makeRotationZ((a?e:o)*n)}}var Ei=[[.186,.192,.023,.14,.271,.072],[-.212,.205,.019,.164,.31,.056],[-1.147,.233,.029,.194,.358,.143],[-1.453,.217,.019,.195,.294,.099],[-1.772,.18,.021,.203,.389,.175],[2.124,.222,.028,.218,.314,.113],[1.861,.213,.022,.247,.266,.073],[1.182,.238,.03,.287,.272,.114],[1.386,.178,.017,.298,.37,.175],[1.659,.226,.016,.233,.266,.097]];function pa(t,e){let o=t.bones;if(!(e===t.time||e>1&&t.time>1)){t.time=e;for(let n=1;n<=4;n++){let a=ae((e-.138-n*.033)/(.176+n*.019)),l=a*(1-a);o[n].makeTranslation(.009*K(n*2.383)*l,.106*l,.017*$(n*2.349)*l)}for(let[n,[a,l,p,m,f,u]]of Ei.entries()){let y=o[n+5],d=(e-m)/f;if(d>1.539){y.identity();continue}let r=ae(d),s=ae((d-1)*2.3),i=4*s*(1-s),q=.222-.88*l+p*.26,z=.045*(1-r)+4*r*(1-r)*u+i*.012,x=(.111-l)*(1-r)-.021*(1-s),c=Ne(K(a)*l,q,$(a)*l);if(d<0){y.makeTranslation(-.734*c.x,-.032,-.734*c.z);continue}let v=Ne(c.x+K(a)*x,c.y+z,c.z+$(a)*x),b=1-r+.149*(1-s);y.copy(mt(c,v,$e(-b*2.03*$(a),b*.816,b*2.177*K(a))))}}}var $o=2;function da(t,e,o,n,a,l,p,m,f=0){let{end:u,reduced:y}=e,d=t.aspect,r=ae((d-.75)*2),s=(U,V)=>be(U,V,r),i=!y&&!e.skip,q=ge(u-$o);if(t.near=be(.025,.0027,i?1-S(.14,.61,q):0),u<$o){let U=i?S(1.2,2.34,u):0,V=l.clone().sub(a),F=He(V.x,V.z),D=ut(V.x,V.z),M=D+ae(Qe(ut(-a.x,-a.z)-D),-.673,.673)*U,Q=be(ut(-V.y,F),.785,U);if(e.first)return o.copy(a),o.y+=U*.21,n.copy(l),n.y+=U*(.19+.66*F),[p-2*U,m*(1-U)];let te=.986*U;return o.set(ae(a.x-K(D)*te,-4.5,4.5),a.y+2.152*U,ae(a.z-$(D)*te,-5,9)),n.copy(o).add(Ne(K(M),-Math.tan(Q),$(M)).multiplyScalar(he(.2,F))),[be(p,s(61,48),U),m*(1-U)]}let z=y?1:S(1.908,2.8,u);o.set(be(-1.913,-.4,z),be(3.384,1.7,z),be(4.795,6.6,z)),n.set(be(.512,s(2.6,2),z),be(.32,s(.95,1.05),z),-1),p=be(s(67,48),s(58,42),z);let x=S(2.796,3.687,u)*(1-S(4.546,6.054,u)),c=S(2.795,4.131,u)*(1-S(4.357,5.999,u)),v=ae((.46-d)/.126),b=he(0,.592/d-.606)*S(1.929,2.839,u)*(1-S(2.769,3.674,u));n.x-=s(2.584,1.216)*x,n.y-=s(.654,.694)*x,o.y+=s(1.286,.919)*c,o.z-=s(.247,.703)*c,p+=s(1.83+13*v,-.544)*x;let O=S(4.411,6.064,u),T=S(7.897,10.49,u),h=ae((1.752-d)/.527),L=Ne(s(be(.056,1.227,T),be(1.183,.691,T)),s(be(1.148,1.135,T),be(.888,.971,T)),s(be(5.454,4.5,T),be(4.729,4.879,T))),w=Ne(s(be(1.423,2.0464,T),be(1.601,1.379,T)),s(be(.616,.5962,T),be(.684,.728,T)),s(1.051-.555*T,1.48)),G=ae((d-.462)/.321),g=2/eo*Math.atan(be(.384+.082*G,.471+.081*G,T)/he(d,.309)),C=s(g,be(44.932,40.11,T)+15*h);o.lerp(L,O),n.lerp(w,O),p=be(p,C,O);let H=f*T,R=H*be(.917,.508,r),W=1-1.279*H*r;return W<1&&(p=2/eo*Math.atan(Math.tan(p*eo*.5)/W)),[p,r*O*be(-.125,-.082,T)-2*R-.1*G*(1-r)*O,r*O*be(-.189,-.064,T)+.653*H*r-b-.045*(1-r)*O*(1-T)]}var Xo=(t,e,o)=>Math.max(e,Math.min(o,t)),Qi=(t,e)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function Zs({W:t,D:e,corner:o=0,cut:n=.8,speed:a=1.4,ahead:l=.85,edge:p=.3,burst:m=1.1,keep:f=1/0,start:u,random:y=Math.random}){let r=Math.round(t/.04),s=Math.round(e/.04),i=new Uint8Array(r*s*4),q=new Uint8Array(r*s),z=0,x=0,c=0,v=0,b=g=>(g+.5)*.04-t/2,O=g=>(g+.5)*.04-e/2,T=(g,C)=>{let H=Math.max(0,Math.abs(g)-(t/2-o)),R=Math.max(0,Math.abs(C)-(e/2-o));return o?Math.hypot(H,R)<=o:!H&&!R};for(let g=0;g<s;g++)for(let C=0;C<r;C++)T(b(C),O(g))&&(q[g*r+C]=1,z++);let h={mask:i,cols:r,rows:s,phase:"ready",time:0,daisies:[],picked:0},L=(g,C)=>{let H=Math.floor((g+t/2)/.04),R=Math.floor((C+e/2)/.04);return H<0||R<0||H>=r||R>=s||!q[R*r+H]||i[(R*r+H)*4]>0};function w(g,C,H,R,W,U,V){let F=Math.max(0,Math.floor((Math.min(g,H)-W+t/2)/.04)),D=Math.min(r-1,Math.ceil((Math.max(g,H)+W+t/2)/.04)),M=Math.max(0,Math.floor((Math.min(C,R)-W+e/2)/.04)),Q=Math.min(s-1,Math.ceil((Math.max(C,R)+W+e/2)/.04)),te=H-g,X=R-C,se=1/Math.max(1e-9,te*te+X*X),A=0;for(let ie=M;ie<=Q;ie++)for(let ue=F;ue<=D;ue++){let re=ie*r+ue;if(!q[re])continue;let _=b(ue)-g,E=O(ie)-C,J=Xo((_*te+E*X)*se,0,1);if((_-te*J)**2+(E-X*J)**2>W*W)continue;let oe=re*4;i[oe]||(i[oe]=255,x++,A++),i[oe+2]=Math.round(127.5*(1+U)),i[oe+3]=Math.round(127.5*(1+V)),h.onLay?.(re)}return A*.04*.04}function G(){let g=null,C=-1/0;for(let H=0;H<60;H++){let R=(y()-.5)*(t-1.2),W=(y()-.5)*(e-1.2),U=Math.hypot(R-h.deck.x,W-h.deck.z);if(L(R,W)||U<Math.min(1.6,t*.35))continue;let V=y();for(let F=0;F<8;F++)L(R+Math.cos(F*.785)*.7,W+Math.sin(F*.785)*.7)||V++;h.daisies.length||(V-=Math.abs(U-2.4)*2),V>C&&(C=V,g={x:R,z:W,picked:!1,age:0})}g&&h.daisies.push(g)}return h.isCut=L,h.progress=()=>x/z,h.width=()=>n*(1+.15*h.picked),h.reset=()=>{for(let g=0;g<i.length;g++)i[g]=0;x=c=v=0,Object.assign(h,{x:u.x,z:u.z,angle:u.angle,v:0,turn:0,walked:0}),Object.assign(h,{phase:"ready",time:0,daisies:[],picked:0}),h.deck={x:h.x+l*Math.sin(h.angle),z:h.z+l*Math.cos(h.angle)},G()},h.advance=(g,C,H)=>{let R=0,W=0,U=!!H&&H.go!==void 0&&(H.go||H.turn);if(U?(g.phase==="ready"&&(g.phase="mowing"),g.turn+=Xo(H.turn*1.9-g.turn,-9*C,9*C),R=H.go<0?H.go*a*.45:H.go*a*(1-.3*Math.abs(H.turn))):H&&H.power>.05&&(g.phase==="ready"&&(g.phase="mowing"),W=Qi(g.angle,Math.atan2(H.x,H.z)),R=a*H.power*Math.max(0,Math.cos(W))),g.phase==="mowing"&&(g.time+=C),!U){let X=Math.min(3.4,Math.abs(g.turn)+20*C)*C;g.turn=Xo(W*(1-Math.exp(-16*C)),-X,X)/C}g.angle+=g.turn*C,g.v+=Xo(R-g.v,-8*C,5*C);let V=Math.sin(g.angle),F=Math.cos(g.angle),D=g.deck,M=Xo(D.x+V*g.v*C,p-t/2,t/2-p),Q=Xo(D.z+F*g.v*C,p-e/2,e/2-p);if(o){let X=Math.max(o,p),se=t/2-X,A=e/2-X,ie=Math.abs(M)-se,ue=Math.abs(Q)-A,re=Math.hypot(ie,ue);ie>0&&ue>0&&re>X-p&&(M=Math.sign(M)*(se+ie/re*(X-p)),Q=Math.sign(Q)*(A+ue/re*(X-p)))}M=Xo(M,l*V-t/2-f,l*V+t/2+f),Q=Xo(Q,l*F-e/2-f,l*F+e/2+f);let te=Math.hypot(M-D.x,Q-D.z);return g.walked+=te,g.v=Math.sign(g.v)*Math.min(Math.abs(g.v),te/C+.05),g.deck={x:M,z:Q},g.x=M-l*V,g.z=Q-l*F,{from:D,x:M,z:Q,sx:V,sz:F,moved:te}},h.step=(g,C)=>{if(h.phase==="done"||h.phase==="finishing")return 0;let{from:H,x:R,z:W,sx:U,sz:V,moved:F}=h.advance(h,g,C),D=0;h.blade!==!1&&h.phase==="mowing"&&F>1e-6&&(D=w(H.x,H.z,R,W,h.width()/2,U,V));for(let M of h.daisies)M.age+=g,h.blade!==!1&&!M.picked&&Math.hypot(M.x-R,M.z-W)<h.width()/2+.1&&(M.picked=!0,M.age=0,h.picked++),M.picked&&M.age<.45&&(D+=w(M.x,M.z,M.x,M.z,m*(1-(1-M.age/.45)**3),U,V));return h.daisies.length<3&&h.progress()>=[0,.24,.5][h.daisies.length]&&G(),h.progress()>c+.01?(c=h.progress(),v=0):h.phase==="mowing"&&(v+=g),(h.progress()>=.9||h.progress()>=.84&&v>5)&&(h.phase="finishing"),D},h.sweep=(g,C)=>{h.phase="finishing";for(let H=0;H<r;H++){let R=C&&g<1?Xo(C(b(H)),0,1):g;for(let W=Math.floor(s*(1-R));W<s;W++){let U=W*r+H,V=U*4;!q[U]||i[V]||(i[V]=255,x++,i[V+2]=128,i[V+3]=Math.floor((b(H)+t/2)/n)%2?255:0,h.onLay?.(U))}}g>=1&&(h.phase="done")},h.reset(),h}import{Quaternion as e1,Euler as t1,PerspectiveCamera as o1,Vector3 as n1,Vector4 as s1,Raycaster as r1,Vector2 as a1,Plane as i1}from"../vendor/three.module.min.js";import{Euler as ha,Quaternion as va,Vector3 as _i}from"../vendor/three.module.min.js";var as=new ha(0,0,0,"YXZ"),$i=new ha(0,0,0,"YXZ"),br=new va,ma=new va,js=new _i,Bt={},is=new WeakMap,Zn=t=>is.get(t);function ya(t,e,o,n){if(t.picked)return;let a=is.get(t),l=t.x-e.x,p=t.z-e.z,m=K(e.angle),f=$(e.angle),u=l*m+p*f,y=l*f-p*m,d=u-ae(u,-.099,n?.604:.987),r=He(y,d),s=.597-.094*S(.207,.588,u);if(r>s+.083&&!a)return;let i=a||{x:0,z:0,y:0,sink:0,weight:0,v:0},q=s-r,z=q>.069?q:he(0,q+.069)**2/.276,x=1-S(.079,.412,r),c=x;if(i.sink>x){let L=i.v+25*(i.sink-x),w=Math.exp(-25*o);c=x+w*(i.sink-x+L*o),i.v=w*(i.v-L*25*o),c<.001&&(c=i.v=0)}else i.v=0;let v=z*(1-S(.936,1,c))/he(.02,r),b=v*(y*f+d*m),O=v*(d*f-y*m),T=z<1e-4?Math.exp(-o*17):0;i.x=be(b,i.x,T),i.z=be(O,i.z,T),i.sink=c,i.weight=He(i.x,i.z),i.y=-.082*We(1,i.weight**2*6.79)-c*.574,i.sink>1e-4||i.weight>1e-4?is.set(t,i):a&&is.delete(t)}function ls(t,e){let o=t.clock,n=t.reduced?0:K(o*3.9),a=t.reduced?0:K(o*1.7),l=t.visit?.d===e?t.visit.bow:0,p=t.lens.camera.position;Bt.x=e.x+.009*a,Bt.z=e.z+.004*a,Bt.y=zn+.012*n-.013*l;let m=p?ge(p.y-Bt.y)/he(.308,He(p.x-e.x,p.z-e.z)):0;Bt.rx=.742+.228*(1-S(.092,.264,m))+.067*a-.103*l,Bt.ry=p?ut(p.x-e.x,p.z-e.z):0;let f=rn(t);if(p&&f){let y=t.lens.camera,d=y.matrixWorld?.elements,r=d?Qe(ut(d[8],d[10])-Bt.ry):0,s=f*S(.856,1.47,y.aspect)*(1-S(.813,1.52,ge(r)));Bt.ry+=.84*r*s,Bt.rx+=.134*s-.066*s*S(.281,.783,ge(r))}Bt.rz=.084+.056*a+.069*l,Bt.scale=1.799*(1+n*.027);let u=is.get(e);return u&&(Bt.x+=u.x,Bt.z+=u.z,Bt.y+=u.y,Bt.scale*=1-.571*u.sink,Bt.rx+=u.weight*.461,Bt.rz+=u.x*.639),Bt}function xa(t,e,o){let n=ls(t,e);br.setFromEuler(as.set(n.rx,n.ry,n.rz)),js.set(-.027573,.020792,-.068372).multiplyScalar(n.scale).applyQuaternion(br),o.x=n.x+js.x,o.y=n.y+js.y,o.z=n.z+js.z,ma.setFromEuler($i.set(-.227736,.426,-.106752)).premultiply(br),as.setFromQuaternion(ma),o.yaw=as.y,o.pitch=as.x,o.bank=as.z}function ga(t,e,o){let n=t.visit;if(!n||n.off||t.clock<n.contact-.055)return e;xa(t,n.d,o);let a=S(-.055,-.006,t.clock-n.contact);for(let l of["x","y","z"])o[l]=be(e[l],o[l],a);for(let l of["yaw","pitch","bank"])o[l]=e[l]+a*Qe(o[l]-e[l]);return o}var un=(t,e)=>He(t.x-e.x,t.z-e.z);function ba(t,e,o){let n=t.s,a=new WeakSet,l=0,p={},m={},f={},u=()=>{f.x=o.x,f.y=o.y,f.z=o.z,f.yaw=o.yaw,f.pitch=o.pitch,f.bank=o.bank};function y(){a=new WeakSet,l=1.628,t.visit=null,o.fold=0}function d(s){let i=t.clock;if(!t.visit){if(t.arrival>=0){l=i+.855;return}if(i<l||e.wait<4.22||e.mode!=="hide"||t.end>=0||t.reduced)return;l=i+.331;let L;for(let w of n.daisies)if(!(w.age<.53||w.picked||a.has(w))&&!(un(e,w)<.521||un(o,w)>3.667||un(n.deck,w)<1.881||un(n,w)<1.3)){L=w;break}if(!L)return;a.add(L),t.visit={d:L,began:i,bow:0,contact:i+.901+.329*un(o,L),off:0,x:o.x,y:o.y,z:o.z},u(),l=i+7.8}let q=t.visit,z=q.d,x=i-q.contact;if(!q.off&&(z.picked||un(n.deck,z)<1.452||un(n,z)<1.19||x>1.544||e.wait<2.066||e.mode!=="hide"||t.end>=0)&&(q.off=i,q.release=o.fold,q.load=q.bow,Object.assign(m,f)),q.off){let L=i-q.off;if(q.bow=q.load*(1-S(0,.145,L)-.39*Je(.067,.202,.218,.41,L)),o.fold=q.release*(1-S(0,.119,L)),L>=.494){t.visit=null;return}let w=S(0,.124,L);m.y+=s*w*1.866,m.x+=s*w*.396,m.z+=s*w*.421,m.pitch-=s*w*2.897,r(m,1-S(.085,.433,L));return}q.bow=S(-.013,.164,x)+.566*Je(.035,.143,.154,.296,x)-.246*Je(.184,.316,.343,.497,x),o.fold=S(-.084,.172,x),xa(t,z,p);let c=ae((i-q.began)/(q.contact-q.began)),v=K(c*Pe)*(1-S(.753,1,c)),b=S(.147,.831,c),O=S(-.689,-.064,x);p.x=be(q.x,p.x,b)+v*(.151+.078*K(x*11.71)),p.z=be(q.z,p.z,b)+v*(.18+.052*K(x*14.067)),p.y=be(q.y,p.y,S(0,1,c))+v*(.334+.114*$(x*9.841))+.103*Je(.438,.633,.763,1,c);let T=ut(p.x-f.x,p.z-f.z),h=f.yaw+ae(Qe(T-f.yaw),-s*6.95,s*6.95);p.yaw=h+Qe(p.yaw-h)*O,p.pitch=be(.287+.174*$(x*10.431),p.pitch,O),p.bank=be(.48*K(x*8.2),p.bank,O),r(p,S(0,.287,c)),u()}function r(s,i){o.x=be(o.x,s.x,i),o.y=be(o.y,s.y,i),o.z=be(o.z,s.z,i),o.yaw+=Qe(s.yaw-o.yaw)*i,o.pitch=be(o.pitch,s.pitch,i),o.bank=be(o.bank,s.bank,i)}return{reset:y,visit:d}}function wa(t){function e(a,l){a.setFromCamera(l,t)}function o(a){return a.project(t)}function n(a,l){return l.subVectors(t.position,a).normalize()}return{project:o,aim:e,sight:n}}function qa(t,e,o,n){let{s:a}=t,l=1/30,p={phase:a.phase,time:a.time,angle:a.angle,v:a.v,turn:a.turn,walked:0,deck:a.deck},m={steady:t.steady,lens:t.lens,first:t.first,reduced:t.reduced,s:p},f=t.target&&o?.x!=null,u=[{...e,d:0}],y=e,d=0;for(let r=0;r<32&&d<.786;r++){let s=o;if(f){let z=t.target.x-p.deck.x,x=t.target.z-p.deck.z,c=He(z,x);s=c<.033?null:{x:z,z:x,power:ae(c/.4,.1,1)}}a.advance(p,l,s);let i=n(m),q=He(i.x-y.x,i.z-y.z);if(q<1e-6)break;d+=q,u.push({...i,d}),y=i}return u}function jn(t,e){let o=t.length;if(e<=0||o<2)return t[0];if(e>=t[o-1].d)return t[o-1];let n=1;for(;t[n].d<e;)n++;let a=t[n-1],l=t[n],p=(e-a.d)/(l.d-a.d);return{x:be(a.x,l.x,p),z:be(a.z,l.z,p),angle:be(a.angle,l.angle,p),d:e}}var fn=.375;function Ko(t){let{s:e,first:o}=t,n=o||t.reduced?0:t.enteringFirst?1-S(5.237,6.649,t.arrival):1-S(.02,.862,e.time),a=t.enteringFirst?an(t.lens.camera.aspect):n?S(1.156,1.696,t.lens?.camera?.aspect??1.778):0,l=e.angle-(t.enteringFirst?.207+.122*a:t.steady?.171+.098*a:.242+.26*a)*n,p=e.deck.x-K(l),m=e.deck.z-$(l);return{x:p,z:m,angle:l,welcome:n,turn:a}}var Cs=(t,e,o)=>{let n=K(o),a=$(o),l=ge(t+.048*n)+.072*ge(a)+.091*ge(n)-3.4,p=ge(e+.048*a)+.072*ge(n)+.091*ge(a)-3.55;return .002+.044*S(-.025,.063,he(l,p))},Ms=(t,e,o)=>({x:t,z:e,a:o,h:Cs(t,e,o)}),Os=(t,e,o=t.angle,n=0,a=.121)=>Ms(t.x+K(o)*n+e*a*$(o),t.z+$(o)*n-e*a*K(o),o),wr=(t,e,o)=>Ms(be(t.x,e.x,o),be(t.z,e.z,o),t.a+Qe(e.a-t.a)*o),cs=(t,e)=>{t.anchor=e,t.world=e,t.swing=0,t.t=0,t.ground=!0,t.lift=0,t.offset=0};function za(){let t=[-1,1].map(X=>({s:X})),e=new Lt,o=new Lt,n=new Lt,a=new Lt,l,p=null,m=null,f=0,u=1,y=0,d=0,r=fn,s=0,i=0,q=0,z=0,x=0,c=0,v=0,b=0,O=0,T=0,h=-25,L=0;function w(X){e.reset(0),o.reset(0),n.reset(0),a.reset(0);let se=X.turn||0,A=X.angle+(.015+.142*se)*X.welcome;for(let ie of t)cs(ie,Os(X,ie.s,A,(ie.s<0?.086+.005*se:-.079-.059*se)*X.welcome));p=m=null,l=X,d=s=i=b=0,r=fn,f=0,u=1,q=z=0,x=X.angle,c=O=T=L=0,v=(t[0].anchor.h+t[1].anchor.h)*.5,h=-25}function G(X,se=fn){p=X,d=0,r=se,X.start=X.world,X.aim=null,X.offset=X.ground?0:X.t,X.ground=!1,X.swing=1,X.t=X.offset,m=null}function g(X,se,A){let ie=Ms(se.x,se.z,se.a);cs(X,ie),X.landed=A,L=A,s++,i+=r}function C(X,se,A,ie,ue=!1){let re=K(X.angle),_=$(X.angle),E=Qe(A.a-X.angle),J=(A.x-X.x)*_-(A.z-X.z)*re,oe=(A.x-X.x)*re+(A.z-X.z)*_,le=se*.108*$(ie),fe=-se*.108*K(ie),we=He(J-le,oe-fe),Le=We(1,(ue?.243:.26)/he(.001,we)),xe=(ue?.389:.399)-(.21*$(E)+.105*ge(K(E))),Se=ue?.264:.284;return J=ae(le+(J-le)*Le,-Se,Se),oe=ae(fe+(oe-fe)*Le,-.232,We(.267,xe)),A.x=X.x+_*J+re*oe,A.z=X.z+_*oe-re*J,A}function H(X,se,A){let ie=t[se.s===1?0:1].world,ue=Qe(A.a-X.angle),re=Qe(ie.a-X.angle),_=X.angle+.5*(ue+re),E=$(_)*se.s,J=-K(_)*se.s,oe=(A.x-ie.x)*E+(A.z-ie.z)*J,le=(A.z-ie.z)*E-(A.x-ie.x)*J,fe=(ue-re)*.5,we=$(fe),Le=K(fe),xe=.024*we+.096*Le*se.s,Se=.265+.068*ge(Le)+.036*he(0,-Le*se.s),Ve=.003*S(.078,.268,-Le*se.s),ye=j=>he(.24,Se-xe)+Ve-.111*S(.157,.387,ge(j))+.008*S(.104,.238,ge(j))*S(.407,.329,ge(j))+.006*S(.189,.261,-j*se.s)*S(.396,.334,-j*se.s),Z=-.5*(ue+re)*se.s,N=S(.511,.958,Z)*S(.437,.229,le*se.s)*S(.123,.269,le*se.s),k=ye(le)+.03*N,P=ae(oe,he(.098,k),.32)-oe;A.x+=E*P,A.z+=J*P,C(X,se.s,A,e.x*.932);for(let j=0;j<2;j++){let I=(A.z-ie.z)*E-(A.x-ie.x)*J,ee=ye(I)-((A.x-ie.x)*E+(A.z-ie.z)*J);if(ee<=.003)break;let Y=$(X.angle),ne=K(X.angle),ve=Y*E-ne*J,pe=ne*E+Y*J,de=(A.x-X.x)*ne+(A.z-X.z)*Y,ze=pe>0?de>.399-(.21*$(ue)+.105*ge(K(ue)))-.005:de<-.227,Ke=ae(ee/(ze?ve*ve+.057:pe*pe+.057),0,.144),Oe=ze?ve*Ke:0,Te=ze?0:pe*Ke;A.x+=Y*Oe+ne*Te,A.z+=Y*Te-ne*Oe,C(X,se.s,A,e.x*.932)}let me=()=>ye((A.z-ie.z)*E-(A.x-ie.x)*J)-((A.x-ie.x)*E+(A.z-ie.z)*J),ce=me();if(ce>.004){let j=X.angle+e.x*.932,I=X.x+.108*se.s*$(j),ee=X.z-.108*se.s*K(j),Y=(ie.x-I)*E+(ie.z-ee)*J,ne=A.x,ve=A.z,pe=(A.z-ee)*E-(A.x-I)*J,de=ae(Y+ye((A.z-ie.z)*E-(A.x-ie.x)*J),-.25,.259),ze=Math.sqrt(.26*.26-de*de),Ke=ae(pe,-ze,ze);A.x=I+E*de-J*Ke,A.z=ee+J*de+E*Ke,C(X,se.s,A,e.x*.932),me()>ce&&(A.x=ne,A.z=ve)}return A.h=Cs(A.x,A.z,A.a),A}function R(X,se){let{world:A,s:ie}=se,ue=A.x-X.x,re=A.z-X.z,_=K(X.angle),E=$(X.angle),J=ue*E-re*_,oe=ue*_+re*E,le=A.a-X.angle,fe=.206*$(le)+.105*ge(K(le)),we=e.x*.932,Le=ie*(J*$(we)-oe*K(we)),xe=J-ie*.108*$(we),Se=oe+ie*.108*K(we);return Le>.001&&Le<.247&&ge(J)<.284&&oe>-.25&&oe<.289&&oe+fe<.411&&He(xe,Se)<.273}function W(X,se,A,ie,ue){let{world:re,s:_}=se,E=re.x-X.x,J=re.z-X.z,oe=X.angle+e.x*.932,le=_*(E*$(oe)-J*K(oe)),fe=ge(Qe(re.a-X.angle)-e.x*.932),we=_*(E*$(re.a)-J*K(re.a)),Le=r-d;return(d>.621*r||Le<.071*ie)&&le<.037+.064*S(.581,1.283,fe)||d>.36*r&&we<-.015&&fe>.735||d>.226*r&&we<-.006&&fe>.304&&le<.058?!0:!R(X,se)||!R(jn(ue,We(Le,A*1.04)),se)}function U(X,se,A){let ie=jn(X,A),ue=jn(X,A+.179),re=jn(X,A+fn),_=re.x-ie.x,E=re.z-ie.z,J=He(_,E),oe=Qe(ut(_,E)-ue.angle);V(oe)&&(oe=Qe(oe+Pe));let le=ae(ae(oe,-1.513,1.513),e.x-.551,e.x+.551),fe=be(e.x*.8,le,S(.012,.172,J)),we=ie.angle+ae(Qe(ue.angle+fe-ie.angle),-1.52,1.52),Le=Os(ue,se,we,0,.119);for(let xe of[re,ue,ie]){let Se=ae(Qe(we-xe.angle),-1.34,1.34);C(xe,se,Le,Se,!0)}return Le}function V(X){return ge(X)>Pe*.5+.15*e.x*(X<0?-1:1)}function F(X,se,A,ie,ue){let re=!p;if(re){let ye=$(X.angle)*q-K(X.angle)*z,Z=t[0].world,N=t[1].world,k=(Z.x-N.x)*K(X.angle)+(Z.z-N.z)*$(X.angle),P=X.welcome>.95&&ge(ye)<.67?-1:ge(ye)>.27?ye>0?1:-1:k*u>.015?1:-1,me=t.find(ce=>ce.s===P);if(m)for(let ce of t)cs(ce,ce.world);G(me,.21-.006*X.welcome)}d+=se,b+=se;let _=p,E=t[_.s===1?0:1];E.ground&&d<r&&!re&&W(X,E,se,A,ue)&&(E.ground=!1,E.lift=d-se*.5,E.time=ie);let J=ye=>{let Z=U(ue,_.s,ye);if(_.aim){let N=S(.769,.988,_.t),k=be(15.371,1.083,N),P=He(Z.x-_.aim.x,Z.z-_.aim.z),me=We(1,y*k/he(.001,P));Z.x=be(_.aim.x,Z.x,me),Z.z=be(_.aim.z,Z.z,me);let ce=Qe(Z.a-X.angle)-Qe(_.aim.a-X.angle),j=be(31,3.186,N)*y;Z.a=_.aim.a+ae(ce,-j,j)}return _.aim=Ms(Z.x,Z.z,Z.a),Z},oe=ye=>{let Z=t[_.s===1?0:1].world,N=Qe(Z.a-X.angle),k=.879+.422*S(.25,.972,_.t),P=(Qe(ye.a-X.angle)-N)*_.s;ye.a=X.angle+N+_.s*ae(P,-.293,k),ye.a=_.world.a+ae(Qe(ye.a-X.angle)-Qe(_.world.a-X.angle),-16*y,16*y),H(X,_,ye);let me=ye.x-_.world.x,ce=ye.z-_.world.z,j=He(me,ce),I=We(11.12,3.17+3.06*A);if(j>y*I){let Y=y*I/j;ye.x=_.world.x+me*Y,ye.z=_.world.z+ce*Y}H(X,_,ye);let ee=He(ye.x-_.world.x,ye.z-_.world.z);if(ee>y*11.52){let Y=y*11.52/ee;ye.x=be(_.world.x,ye.x,Y),ye.z=be(_.world.z,ye.z,Y),C(X,_.s,ye,e.x*.932),ye.h=Cs(ye.x,ye.z,ye.a)}return ye};E.ground||(r=We(r,d+he(0,.065-(ie-E.time))*A));let le=E.ground||d<r;if(!E.ground){let ye=d-E.lift,Z=ye/(ye+fn);E.swing=.293,E.t=Z;let N=E.anchor,k=U(ue,E.s,r-d+fn),P=wr(N,k,S(0,.976,Z)),me=X.angle+be(Qe(N.a-X.angle),Qe(k.a-X.angle),Z),ce=Qe(E.world.a-X.angle);P.a=X.angle+ce+ae(Qe(me-X.angle)-ce,-15*y,15*y);let j=e.x*.932,I=X.angle+j,ee=(P.x-X.x)*$(I)-(P.z-X.z)*K(I),Y=ae(ee*E.s,.093,.192)*E.s-ee;P.x+=Y*$(I),P.z-=Y*K(I),C(X,E.s,P,j,!0);let ne=He(P.x-E.world.x,P.z-E.world.z),ve=We(1,he(.001,y*(4.23+1.72*A))/he(ne,.001));P.x=be(E.world.x,P.x,ve),P.z=be(E.world.z,P.z,ve),C(X,E.s,P,j),P.h=Cs(P.x,P.z,P.a),E.world=P}if(d>=r&&!re){let ye=d-r,Z=oe(J(-ye));g(_,Z,ie),_=t[_.s===1?0:1],G(_),d=ye}let fe=ae(d/r);_.t=be(_.offset,1,fe),_.swing=_.offset>0?be(.293,1,S(0,.291,fe)):1;let we=J(he(0,r-d)),Le=S(0,.977,fe),xe=wr(_.start,we,Le);xe.a=X.angle+be(Qe(_.start.a-X.angle),Qe(we.a-X.angle),Le),le&&(_.world=oe(xe));let Se=t[_.s===1?0:1];Se.ground&&(Se.t=fe,Se.swing=0);let Ve=r/fn;c=fe,O=be(.748,1,Ve)}function D(X,se){if(p){let we=t[p.s===1?0:1];we.ground||cs(we,we.world);let Le=Os(X,p.s,X.angle+e.x*.55,u*.067),xe=p.t;xe>.818&&(Le.x=be(Le.x,p.world.x,.85),Le.z=be(Le.z,p.world.z,.85)),m={l:p,from:p.world,to:Le,t:xe,span:.11+.147*(1-xe),start:se,tidy:!1},p=null,h=se}if(!m)return;let{l:A,from:ie,to:ue,t:re,span:_,start:E,tidy:J}=m,oe=ae((se-E)/_),le=S(0,1,oe);A.world=H(X,A,wr(ie,ue,le)),A.t=be(re,1,oe),A.swing=J?.368:.83,c=A.t;let fe=t[A.s===1?0:1];if(fe.t=be(fe.t,.19,le),oe>=1&&(cs(A,A.world),A.landed=se,m=null,!J)){let we=Os(X,fe.s,X.angle,-u*.064),Le=fe.world;(He(Le.x-we.x,Le.z-we.z)>.103||ge(Qe(Le.a-X.angle))>.443)&&(fe.ground=!1,m={l:fe,from:Le,to:we,t:0,span:.226,start:se,tidy:!0})}}function M(X,se,A,ie){y=se;let ue=X.x-l.x,re=X.z-l.z,_=He(ue,re);if(_>.213||ge(Qe(X.angle-l.angle))>.49){w(X);return}if(se<=0)return;let E=_/se,J=Qe(X.angle-l.angle)/se,oe=(ue*K(X.angle)+re*$(X.angle))/se,le=E>.012;if(f=le?0:f+se,le){q=ue/_,z=re/_,x=ut(q,z);let we=ie&&jn(ie,.142),Le=Qe(x-X.angle),xe=Le;if(we&&we.d>.011){let P=ut(we.x-X.x,we.z-X.z),me=Qe(P-(we.angle+X.angle)*.5);xe+=Qe(me-Le)*.71}xe=Qe(xe),u=V(xe)?-1:1;let Se=Qe(xe+(u<0?Pe:0)),Ve=t[p?.s===1?0:1].world,ye=Qe(Ve.a-X.angle),Z=ae(Se,-1.399,1.399),N=be(.445,1.712,S(.117,.818,E)),k=ae(Z,ye-N,ye+N);e.to(k,26,se)}else e.to(0,13,se);T=bo(T,J,26,se),a.to(ae(J/2.13,-1,1),11,se),o.to(We(E,2.7),19,se),n.to(oe,17,se),le?F(X,_,E,A,ie||[{...X,d:0}]):f>.008&&(D(X,A),O=bo(O,0,9,se));let fe=(t[0].world.h+t[1].world.h)*.5;v=bo(v,fe,27,se),l=X}function Q(X,se){let{x:A,z:ie,a:ue,h:re}=X.world,_=A-se.x,E=ie-se.z,J=K(se.angle),oe=$(se.angle);return{x:oe*_-J*E,z:J*_+oe*E,y:re-v,yaw:Qe(ue-se.angle)}}function te(X,se,A){let ie=t[0].world,ue=t[1].world,re=.5*(Qe(ie.a-X.angle)+Qe(ue.a-X.angle)),_=be(e.x*.932,re,.27)+se,E=_+X.angle,J=ue.x-ie.x,oe=ue.z-ie.z,le=J*$(E)-oe*K(E),fe=J*K(E)+oe*$(E),we=le-ae(le,.143,.288);return _+=ae(we*fe/(fe*fe+.011),-.277,.277),_=ae(_,-1.422,1.422),A==null?_:ae(_,A-.529,A+.529)}return{reset:w,update:M,legs:t,foot:Q,angle:e,velocity:o,forward:n,lean:a,pelvis:te,get ground(){return v},get travel(){return b},get stride(){return i+d},get moving(){return!!p},get steps(){return s},get height(){return O},get swing(){return p?.s||m?.l.s||0},get turn(){return T},get direction(){return u},get phase(){return c},get still(){return f},get lastStop(){return h},get beat(){return L}}}var pn=(...t)=>new n1(...t);function Gs(t,e,o){let n=e-t;return n>=o?t:n<=-o?e:t-.25*(o-n)**2/o}var l1=(t,e,o,n)=>n===0?ae(t,e,o):-Gs(-Gs(t,o,n),-e,n);function Ns(t,e,o){let n=t*Math.sqrt(.5+Math.sqrt(.25+(o/t)**2));return e*n>=t?t/e:n+o*(Math.acos(ae(e,-1,1))-Math.acos(t/n))}var c1=new i1(pn(0,1,0),0),ka={dx:1.32,dz:4.73,height:2.02,slant:.254,tilt:.144};function u1(t,e,o){let{dx:n,dz:a,height:l,slant:p,tilt:m}=ka,f=K(p),u=$(p),y=e*$(m)/l,d=e*K(m);return{x:t*u+d*f+y*n,z:-t*f+d*u+y*a,power:o}}var On=new r1,Ps=new a1,_t=pn();function Sa(){let t=new o1(40,1,.025,85),e=wa(t),o=pn(),n=new t1,a=new e1,l=0,p=0,m=0,f=0,u=0,y=0,d=!1,r,s=new Lt,i=new Lt,q=new Lt,z=new Lt,x=new Lt,c=new Lt,v=new Lt,b=new Lt,O=new Lt,T=new Lt,h=pn(),L=pn(),w=pn(),G=pn(),g=new Lt,C=new Lt,H=0,R=0,W=0,U=0,V=!1,F=!1,D=40,M=null,Q=0,te=null;function X(E){s.reset(E.x),i.reset(E.z),q.reset(E.angle),O.reset(E.deck.x),T.reset(E.deck.z),g.reset(0),C.reset(0),M=te=null,Q=0}let se=new s1,A={height:1.2,fov:74,dip:1,shift:0,focus:1.08,scale:1};function ie(E,J,oe=0){let le=t.aspect,fe=t.aspect=E/J,Le=S(.859,1.243,fe)*he(0,1.77778-fe)/(fe+.135),xe=S(713,424,J)*S(1.02,1.722,fe);H=he(Le,.176*xe);let Se=E<=650&&J>=E,Ve=Se?169:J<=465?73:89,ye=Se?.26-.119*S(.432,.937,fe):be(.224,J<=465?.088:.069,S(1.117,1.778,fe)),Z=Se?1:S(1526,1251,E);R=J>1?ae(((Ve+oe)/J-ye)*Z,0,.295):0,F=F||Math.abs(le-fe)>.383,t.updateProjectionMatrix();let N=ae((fe-.75)*2),k=(ze,Ke)=>be(ze,Ke,N),P=k(Math.atan2(1,3.4),.218),me=A.height=1.2;A.dip=3.4*Math.tan(P),A.fov=k(74,72);let ce=S(701,391,J)*S(1.13,1.735,fe),j=S(.874,.56,fe),I=k(.5,.19+.5*Math.tan(P)/Math.tan(.5*A.fov*eo))-.054*ce-.053*j;A.shift=2*I-1,A.scale=k(1,1.063);let ee=k(.935,1.296);A.focus=k(1.321,1.078);let Y=.5/Math.tan(.5*A.fov*eo),ne=k(.814,.885)-.106*ce-I,ve=(ne*$(P)+Y*K(P))/ee,pe=(Y*$(P)-ne*K(P))/ee,de=be(.649,.477,S(.434,1.54,fe))/A.scale;se.set(ae(fe*de/(.316*ee),.816,2.18)-1,me-.7-ve,pe-.58,k(5.82,2.326)*eo)}function ue(E,J,oe){if(Ps.set(E/innerWidth*2-1,1-J/innerHeight*2),e.aim(On,Ps),oe){let le=1/0,fe;for(let we of oe.daisies){if(we.picked)continue;let Le=Zn(we);if(_t.set(we.x,zn,we.z),Le&&_t.add(Le),_t.y<.069)continue;let xe=_t.distanceTo(t.position),Se=ae(xe*Math.tan(t.fov*eo*.5)*.079,.212,.311);if(xe>=le)continue;let Ve=On.ray.distanceSqToPoint(_t)<Se*Se;if(!Ve&&r?.s===oe&&r.lens){let ye=ls(r,we);a.setFromEuler(n.set(ye.rx,ye.ry,ye.rz,"YXZ"));let Z=he(13/innerHeight,.099*t.projectionMatrix.elements[5]/he(.58,xe));for(let N=0;N<8;N++){let k=(N+.46)*Pe/4;if(o.set(.086*K(k),.004,.086*$(k)).multiplyScalar(ye.scale).applyQuaternion(a).add(ye),e.project(o),ge(o.z)<1&&He((o.x-Ps.x)*t.aspect,o.y-Ps.y)<Z){Ve=!0;break}}}Ve&&(fe=we,le=xe)}if(fe)return{x:fe.x,z:fe.z}}return oe&&On.ray.direction.y<-.001&&(On.ray.at((.321-t.position.y)/On.ray.direction.y,_t),ge(_t.x)<=3.412&&ge(_t.z)<=3.566&&!oe.isCut(_t.x,_t.z))?{x:$n(_t.x),z:es(_t.z)}:!On.ray.intersectPlane(c1,_t)||Math.abs(_t.x)>3.88||Math.abs(_t.z)>4.04?null:{x:$n(_t.x),z:es(_t.z)}}function re(){w.copy(h),G.copy(L),D=t.fov,W=t.projectionMatrix.elements[9],U=t.projectionMatrix.elements[8]}function _(E,J,oe=!1){r=E;let{s:le,look:fe,end:we,reduced:Le}=E,xe=E.first||E.enteringFirst,Se=ae((t.aspect-.75)*2),Ve=(pe,de)=>be(pe,de,Se);oe=oe||we<0&&(V!==xe||F||d!==!!E.steady),V=xe,F=!1,d=!!E.steady,oe&&X(le);let ye=E.steady&&!xe&&we<0,Z=g.x;ye&&!fe.active&&(g.v=ae(g.v,We(0,-10*Z),he(0,-10*Z)),C.v=ae(C.v,We(0,-10*C.x),he(0,-10*C.x)));let N=g.to(fe.x,fe.active?xe?24:13:xe?11:10.56,J);if(ye&&!oe&&J>0){let pe=fe.active?We(1.75,2.3*t.aspect):ae(1.54*t.aspect,.72,1.24);N=g.x=ae(N,Z-J*pe,Z+J*pe),g.v=ae(g.v,-pe,pe)}let k=C.x,P=C.to(fe.y,fe.active?xe?24:19:xe?11:10.56,J);if(!xe&&J>0&&!oe){let pe=ye?fe.active?1.22:.86:1.596;P=C.x=ae(P,k-pe*J,k+pe*J),ye&&(C.v=ae(C.v,-pe,pe))}let me=q.to(q.x+Qe(le.angle-q.x),xe?37:Le?11:5,J),ce,j=0,I=0,ee=1-.129*S(.82,1.64,t.aspect);if(t.near=.025,we>=0)[ce,j,I=0]=da(t,E,h,L,w,G,D,W,R),we<2&&(I=U*(1-(Le||E.skip?0:S(1.2,2.34,we))));else if(xe){j=A.shift;let pe=.243;h.set(le.x+pe*K(le.angle)-(.3+pe)*K(me),A.height,le.z+pe*$(le.angle)-(.3+pe)*$(me)),L.set(h.x+3.4*K(me+N),h.y-A.dip+P*2,h.z+3.4*$(me+N)),ce=A.fov}else if(E.steady){let pe=le.deck,de=ae(pe.x,-2.55,2.55),ze=ae(pe.z,-2.7,2.7);oe&&(O.reset(de),T.reset(ze),m=de,f=ze,u=y=p=0,l=le.angle);let Ke=de-m,Oe=ze-f;if(m=de,f=ze,He(Ke,Oe)<1e-8)l=le.angle,p=0;else{let tt=ge(Qe(le.angle-l)),it=S(.093,.175,tt),lt=$(l),pt=-K(l),ct=ge(de)>=2.55||ge(ze)>=2.7?0:(Ke*lt+Oe*pt)*(1-it)*(1-S(.17,.37,p));u+=lt*ct,y+=pt*ct;let vt=He(u,y);vt>.143&&(u*=.143/vt,y*=.143/vt),u=ae(u,de-2.55,de+2.55),y=ae(y,ze-2.7,ze+2.7),p=ge(le.turn)<1e-4?p+J:0,p>.37&&(l=le.angle)}let je=13.6,Xe=O.to(de-u,je,J),De=T.to(ze-y,je,J),B=S(.684,1.36,t.aspect),{dx:Ce,dz:Fe,height:Ge,slant:Ue,tilt:Ie}=ka,at=Ue+N,et=Ie-.84*P;h.set(Xe+Ce,Ge,De+Fe),L.set(h.x-4*K(at),h.y-4*Math.tan(et),h.z-4*$(at));let Ze=51.6+3.36*S(.744,.446,t.aspect)-B*9.8,ke=2*Math.atan(.356/t.aspect)/eo;ce=he(Ze,ke);let Be=Fe*$(Ue)+Ce*K(Ue),qe=Ge-.229,Me=Be*$(Ie)+qe*K(Ie),Re=1/Math.tan(.5*ce*eo);I=Re/t.aspect*(Fe*K(Ue)-Ce*$(Ue))/Me-.12,j=Re*(Be*K(Ie)-qe*$(Ie))/Me+.11}else{let nn=function(mo,vo,Eo,$t){mo-=h.x,vo-=h.z;let An=ao*mo+fo*vo,En=ao*vo-fo*mo,Qn=Eo-h.y,_n=he(.43,An*It-Qn*To),sr=he(.01,_n*_n-It*It*$t*$t),Br=En*_n/sr,Ar=$t*Math.sqrt(sr+En*En*It*It)/sr;go=We(go,Br-Ar),Io=he(Io,Br+Ar);let Er=((An-$t)*To+Qn*It)/he(.12,_n-$t*It),Qr=((An+$t)*To+Qn*It)/(_n+$t*It);on=he(on,Er,Qr),Bo=We(Bo,Er,Qr)},pe=s.to(le.x,25.2,J),de=i.to(le.z,25.2,J),ze=Ve(.53,.523),Ke=Ve(1.312,1.555),Oe=Ve(4.21,2.821)-ze,Te=He(Ke,Oe),je=ut(Ke,Oe),Xe=1-ze,De=pe*ze+O.to(le.deck.x,18,J)*Xe,B=de*ze+T.to(le.deck.z,18,J)*Xe,Ce=1-S(.57,1.13,t.aspect),Fe=Qe(le.angle-me),Ge=ae(Fe,0,.95),Ue=me+je+N+.927*Ge-.583*ae(-Fe,0,.94);(oe||M===null)&&(M=Ue,Q=0);let Ie=Qe(Ue-M),at=1.954,et=1-S(.18,2.1,-le.turn*Q),Ze=ae(9.85*Ie,-at,at),ke=et*Ze;Q+=ae((ke-Q)*(1-Math.exp(-20.6*J)),-23.41*J,23.41*J),M+=Q*J;let Be=-K(M),qe=-$(M),Me=(mo,vo,Eo,$t)=>{let An=We(Ns(4.5-mo,Eo,1.67),Ns(4.5+mo,-Eo,1.67)),En=We(Ns(9-vo,$t,1.67),Ns(5+vo,-$t,1.67)),Qn=We(An,En);return Gs(Te,Qn,.421)},Re=Me(De,B,Be,qe),_e=x;oe&&_e.reset(Re+.221);let tt=Gs(_e.to(Re+.221,13,J),Re,.219),it=mo=>{let vo=M+Q*mo,Eo=ae(De+mo*(ze*s.v+Xe*O.v),-3.41,3.41),$t=ae(B+mo*(ze*i.v+Xe*T.v),-3.54,3.54);return Me(Eo,$t,-K(vo),-$(vo))+.724*mo},lt=We(tt,it(.16),it(.336),it(.52)),pt=S(Te+.003,1.227,lt);oe&&z.reset(pt);let ht=z.to(pt,13.44,J),ct=Ve(1.862,1.143),vt=be(ct,1.618,ht);h.set(De+Be*tt,vt,B+qe*tt);let zt=je-Ve(.261,.151);(oe||te===null)&&(te=ht*zt*.341),te+=ae((ht*zt*.341-te)*J*10,-.132*J,.132*J);let yt=M-zt+te,ro=be(Ve(.187,.095),.482,ht)-.49*P;L.set(h.x+4*K(yt),h.y-4*Math.tan(ro),h.z+4*$(yt));let To=K(ro),It=$(ro),ao=K(yt),fo=$(yt),ho=t.aspect/ee,go=9,Io=-9,Bo=9,on=-9,po=Ko(E),or=K(po.angle),nr=$(po.angle);nn(po.x+.056*or,po.z+.056*nr,1.226,.357),nn(po.x,po.z,1.551,.158),nn(po.x,po.z,.036,.156),nn(le.deck.x,le.deck.z,.084,.437),nn(le.deck.x,le.deck.z,.356,.354);let Hn=.951,Un=.939,No=(Io+go)*.5,gs=(on+Bo)*.5,Yn=.5*(Io-go)/Hn/ho,bn=.5*(on-Bo)/Un,In=he(Yn,bn),bs=he(Ve(56,56.4),2*ut(.359,t.aspect)/eo)+H*26,Ur=be(bs,82+Ce*25,ht),Bn=he(Ur,2*ut(In*1.061,1)/eo);oe&&c.reset(Bn);let ws=c.x,Vt=c.to(Bn,11.3,J);c.x=ae(Vt,ws-26*J,ws+35*J);let Ft=he(In,Math.tan(.5*c.x*eo));ce=2*ut(Ft,1)/eo;let Ao=Ft*ho,Po=(mo,vo,Eo)=>{let $t=he(0,Eo);return l1(mo,vo-$t,vo+$t,We(.031,$t))},wn=Math.tan(bs*eo*.5)*$(Ve(.187,.095))*ho,qn=Math.tan(Math.atan(Ve(-.046,-.251)*wn)+te)/(Ao*It),Yi=be(Ve(-.073,-.052),-.097,ht),Yr=Po(qn,No/Ao,Hn-Yn/Ft-.027),Ir=Po(Yi,gs/Ft,Un-bn/Ft-.015);oe&&(b.reset(Yr),v.reset(Ir)),I=Po(b.to(Yr,16,J),No/Ao,Hn-Yn/Ft),j=Po(v.to(Ir,15,J),gs/Ft,Un-bn/Ft)}let Y=E.arrival>=0,ne=Y?$r(E.arrival,E.enteringFirst):1;Y&&(ce=ea(E,h,L,ce,ne),I*=ne,j*=ne),t.position.copy(h),t.fov=ce,t.lookAt(L),t.updateProjectionMatrix();let ve=xe||E.steady?1:be(ee,1,we>=0?S(1.24,1.96,we):1-ne);(I||j||ve!==1)&&(t.projectionMatrix.elements[0]*=ve,t.projectionMatrix.elements[8]=I,t.projectionMatrix.elements[9]=j,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()),t.updateMatrixWorld()}return{camera:t,eye:h,at:L,size:ie,pick:ue,onScreen:u1,finish:re,update:_,reset:X,finder:se,chest:A,optics:e,project:e.project}}var qr=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Ka(t,e){let o=Ye("garden"),n=Ye("map"),a=Ye("stick"),l=a.querySelector("i"),p=new Set,m=t.look,f=null,u=null,y=46,d=0,r=()=>t.stopped||document.querySelector("dialog[open]")||document.body.classList.contains("portfolio-open"),s=()=>{let w=(G,g)=>Number(p.has(G)||p.has(g));return{go:w("ArrowUp","KeyW")-w("ArrowDown","KeyS"),turn:w("ArrowLeft","KeyA")-w("ArrowRight","KeyD")}};function i(w,G){let g=.59*y/he(1,He(w,G));a.classList.toggle("held",!!(w||G)),l.style.transform=w||G?"translate("+w*g+"px,"+G*g+"px)":""}function q(){f=null,u=null,Object.assign(m,{active:!1,x:0,y:0}),a.style.transform="",a.classList.remove("roving"),i(0,0)}function z(){p.clear(),t.target=null,q()}function x(w){!w||t.end>=0||(z(),t.target={...w,born:t.clock},d=0,o.focus({preventScroll:!0}))}function c(w){if(p.size)return s();if(u)return t.steady&&!t.first?u.screen:u.follow;if(!t.target)return null;let{x:G,z:g}=t.s.deck,C=t.target.x-G,H=t.target.z-g,R=He(C,H);return d=R>(t.target.dist??1e6)-5e-5?d+w:0,t.target.dist=R,R<.034||d>1.8?(t.target=null,null):{x:C,z:H,power:ae(R/.4,.1,1)}}function v(w){if(w.defaultPrevented||w.metaKey||w.ctrlKey||w.altKey||w.target.closest?.("#editions"))return;if(Ye("settings").open){w.code==="Space"&&!w.target.closest("input,button,select")&&(w.preventDefault(),Ye("settings").close());return}if(r())return;let G=w.target.closest?.("a,button,input,select,#map");if(t.arrival>=0){if(G&&(w.code==="Enter"||w.code==="Space")||w.repeat||w.isComposing||/^(Tab|Shift|Alt|AltGraph|Meta|Control|CapsLock|NumLock|ScrollLock|Fn|FnLock)$/.test(w.key))return;if(e.take(),!qr.has(w.code)){w.preventDefault();return}}if(t.end>=0){!G&&(qr.has(w.code)||w.code==="Space")&&w.preventDefault();return}if(!(G&&["Space","Enter"].includes(w.code))&&!w.target.matches("select,input"))if(qr.has(w.code)){if(w.preventDefault(),w.repeat||p.has(w.code))return;e.wake(),o.focus({preventScroll:!0}),f&&q(),p.add(w.code),t.target=null;let g=s();y=a.offsetWidth*.5,i(-g.turn,-g.go)}else w.repeat||((w.code==="Escape"||w.code==="Space")&&(w.preventDefault(),e.pause()),(w.code==="KeyV"||w.code==="KeyC")&&e.camera(),w.code==="KeyM"&&e.sound())}window.addEventListener("keydown",v),window.addEventListener("keyup",w=>{if(!p.delete(w.code))return;let G=s();i(-G.turn,-G.go)}),window.addEventListener("blur",z),window.addEventListener("pagehide",z),o.addEventListener("contextmenu",w=>w.preventDefault());function b(w){if(w.button!==0||r()||f)return;if(t.arrival>=0){w.preventDefault(),e.take();return}if(t.end>=0){w.preventDefault();return}w.preventDefault(),e.wake(),o.focus({preventScroll:!0});let G=a.getBoundingClientRect(),g=y=G.width/2,C=G.left+g,H=G.top+g,R=He(w.clientX-C,w.clientY-H),W=R<g+3,U=w.pointerType!=="mouse"&&w.clientY>innerHeight*.5,V=W&&R>.36*g;f={id:w.pointerId,x:V?C:w.clientX,y:V?H:w.clientY,mode:W?"stick":U?"walk":"look",drag:W,cx:C,cy:H,rad:g},o.setPointerCapture(w.pointerId),W&&(t.target=null,p.clear(),O(w))}function O(w){if(w.pointerId!==f?.id||r())return;let G=f,g=w.clientX-G.x,C=w.clientY-G.y,H=He(g,C);if(!G.drag&&H<7)return;if(G.drag||(G.drag=!0,G.mode==="walk"&&(p.clear(),t.target=null,a.classList.add("roving"),a.style.transform="translate("+(G.x-G.cx)+"px,"+(G.y-G.cy)+"px)")),G.mode==="look"){m.active=!0,m.x=ae(g*2.4/innerWidth,-Pe/4,Pe/4),m.y=ae(C*1.3/innerHeight,-.38,.38);return}let R=he(H,G.mode==="stick"?G.rad*.8:58),W=g/R,U=C/R,V=H/R,F=ae((V-.14)*1.25/.86),D=X=>X*S(.14,.32,ge(X)/V),M=F>0?t.lens.onScreen(D(W),D(U),F):null,Q=X=>Math.sign(X)*he(0,ge(X)-.14)/.86,te=-Q(W)*(.45+.55*ge(W))*(1.15/1.9);u={screen:M,follow:{go:ae(-Q(U)*1.25,-1,1),turn:te}},i(W,U)}function T(w){if(w.pointerId!==f?.id)return;let G=!f.drag&&w.type==="pointerup"&&!r();q(),G&&x(t.lens.pick(w.clientX,w.clientY,t.s))}for(let w of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(w,T);function h(){t.sound&&!r()&&t.arrival<0&&t.end<0&&e.wake()}for(let w of[o,n])w.addEventListener("touchend",h,{passive:!0}),w.addEventListener("pointerup",G=>{G.isPrimary&&G.pointerType!=="mouse"&&h(G)});o.addEventListener("pointerdown",b),o.addEventListener("pointermove",O);function L(w){if(r()||t.end>=0||w.button>0)return;e.wake();let G=n.getBoundingClientRect();x({x:$n(((w.clientX-G.left)/G.width-.5)*to),z:es(((w.clientY-G.top)/G.height-.5)*Ut)})}return n.addEventListener("pointerdown",w=>{w.isPrimary&&(w.preventDefault(),n.setPointerCapture(w.pointerId),L(w))}),n.addEventListener("pointermove",w=>{n.hasPointerCapture(w.pointerId)&&L(w)}),n.addEventListener("keydown",w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),w.stopPropagation(),e.wake(),x({x:0,z:0}))}),{clear:z,input:c,target:x}}function Wa(t){let{s:e}=t,o=Ye("map"),n=o.getContext("2d"),a=o.width,l=o.height,p=n.createImageData(a,l),m=new Uint32Array(p.data.buffer),f=Uint32Array.from(m,(T,h)=>4*(Math.floor(Math.floor(h/a)*e.rows/l)*e.cols+Math.floor(h%a*e.cols/a))),u=matchMedia("(pointer:coarse)"),y=matchMedia("(hover:none)"),d=Ye("hint"),r=Ye("map-note"),s=Ye("meter"),i=Ye("percent");function q(){let T=t.curtain?"Finishing…":e.blade===!1?"Cut grass is off":"Finish at 90%";r.textContent!==T&&(r.textContent=T)}function z(){let T=u.matches||navigator.maxTouchPoints>0&&y.matches;d.textContent=T?"Drag to steer or tap the grass":"Click the grass or use the arrow keys"}z(),u.addEventListener("change",z),y.addEventListener("change",z);let x=-1,c=0,v=0,b=0;function O(T=!1){let h=e.phase==="ready";if(s.hidden!==h&&(Ye("welcome").hidden=!h,s.hidden=h,T=!0),h){x=-1,c=v=b=0,i.textContent!=="0%"&&(i.textContent="0%");return}if(t.clock-x<.08&&!T||t.end>=0&&!t.skip&&!t.curtain)return;x=t.clock,q();let L=Math.floor(e.progress()*100+1e-5);(c!==L||T)&&(i.textContent=L+"%",c=L);let w="";Math.floor(L/25)>v&&(v=Math.floor(L/25),w=v*25+"% mown. "),e.picked>b&&(b=e.picked,w+="Daisy "+b+" of 3. The mower now cuts a wider stripe."),w&&!t.curtain&&(Ye("announce").textContent=w);for(let C=0;C<m.length;C++)m[C]=e.mask[f[C]]?4203666118:3693888551;n.putImageData(p,0,0);let G=.5+e.deck.x/to,g=.5+e.deck.z/Ut;n.save(),n.translate(a*G,l*g),n.rotate(Pe-e.angle),n.beginPath(),n.moveTo(0,-10),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.fillStyle="white",n.strokeStyle="#193623",n.lineWidth=2,n.fill(),n.stroke(),n.restore()}return{update:O}}import*as St from"../vendor/three.module.min.js";var f1=[[0,2.6],[0,2.14],[0,1.84],[0,1.62],[1,1.5],[2,1.5],[3,1.5],[4,1.5],[5,1.5]],zr=[[0,4915200],[0,36e5],[0,29e5],[0,2384e3],[0,19e5],[0,16e5],[1,16e5],[2,16e5],[3,16e5],[4,128e4],[5,818e3]],p1=42,d1=32,m1=56;function La(t,e,o,n,a){let l=t.phone?f1:zr,p=t.phone?1:0,m=l.findIndex(V=>V[0]===4),f=l.findIndex(V=>V[0]===1),u=1,y=1,d=-1,r=p,s=0,i=0,q=0,z=0,x=0,c=0,v=null,b=0,O=!1,T=l.map(()=>0),h=[];function L(){let V=l[r][1],F=t.phone?d>=5?362e3:d>=4?534e3:r?141e4:185e4:t.quality==="high"?4915200:V,D=We(t.phone?V:2,devicePixelRatio,Math.sqrt(F/(u*y))),M=d===0&&t.quality==="auto"&&G(),Q=M?We(2,devicePixelRatio,Math.sqrt(zr[0][1]/(u*y))):D,te=e.domElement;if((!M||e.getPixelRatio()!==Q||te.width!==Math.floor(u*Q)||te.height!==Math.floor(y*Q))&&e.setDrawingBufferSize(u,y,Q),M&&D<Q){let X=Math.floor(u*D),se=Math.floor(y*D);a.renderSize={width:X,height:se},e.setViewport(0,0,(X+.125)/Q,(se+.125)/Q),te.style.transform="scale("+te.width/(X-.5)+","+te.height/(se-.5)+")"}else a.renderSize&&(a.renderSize=null,e.setViewport(0,0,u,y),te.style.transform="")}function w(V){let F=u*y,D=l[V][1],M=We(t.phone?D:2,devicePixelRatio)**2*F;return We(M,t.phone?V?141e4:185e4:D)}function G(){return!t.phone&&devicePixelRatio>1&&w(0)>zr[3][1]}function g(V){let F=r+V;for(;l[F+V]&&l[F][0]===d&&d===0&&Math.abs(w(F)-w(r))<1;)F+=V;return F}function C(V,F){u=V,y=F,L(),H()}function H(){i=q=c=s=0}function R(V){H(),z=x=0,O=!1,r=V;let F=l[V][0];if(F!==d){d=F,t.detail=d,d>0&&a.halation.setSize(4,4),o.uniforms.uFleece.value=d<2?t.phone?5:9:d<5?t.phone?2:3:1;let D=d<3?t.phone?1536:2048:d>=5?768:1024;o.shadow.setSize(D,D),n.amount(d<4?1:d===4?.794:.628)}u>1&&L()}function W(){h.length=0,T.fill(0),v=null,b=0,a.samples(t.quality),R(t.quality==="low"?m:p)}function U(V){if(t.quality!=="auto"||t.photo||t.end>=0||t.stopped)return;let F=!h.length&&r===0&&G();if(t.enteringFirst&&!F)return;if(s+=We(.106,V),i++,V>.0246&&q++,V>.04&&c++,F&&q>=8&&c>=2&&q>=.6*i&&i<s*34){let M=w(0)*i/s/50,Q=1;for(;Q<3&&w(Q)>M;)Q++;h.push({level:d,rung:r,fps:i/s,missed:q/i}),R(Q);return}if(t.enteringFirst||s<(h.length?2:1))return;let D=i/s;if(h.length===12&&h.shift(),h.push({level:d,rung:r,fps:D,missed:q/i}),H(),v){let{from:M,before:Q,deep:te}=v;if(v=null,D<Q*1.12&&Q>=24){te?(b=Q,R(M)):(v={from:M,before:Q,deep:!0},R(m));return}T[M]++}if(D>=(b?b*.85:d>=3?d1:p1)){z=0,x=D>=m1?x+1:0;let M=g(-1);x>=(d>1?1:2)&&M>=0&&T[M]<2&&(l[M][0]!==d||w(M)!==w(r))&&(R(M),O=!0);return}if(x=0,!(++z<2&&D>=(t.phone?20:30))&&r!==l.length-1){if(D<34&&r<f&&!b&&!O){let M=w(r)*D/50,Q=r+1;for(;Q<f&&w(Q)>M;)Q++;v={from:r,before:D},R(Q);return}T[r]+=O?2:1,b=0,R(g(1))}}return W(),{resize:C,reset:W,sample:U,history:h,get level(){return d},get rung(){return r}}}var Cn=1.69,h1=[[500,500,488,463,451,423,382,177,0,0,0,0,0,0,0,0,0],[500,500,489,465,447,434,385,342,175,0,0,0,0,0,0,0,0],[500,500,492,467,448,430,402,335,283,162,0,0,0,0,0,0,0],[500,500,495,471,446,430,401,370,303,246,159,0,0,0,0,0,0],[500,500,497,478,448,421,403,365,328,259,193,113,0,0,0,0,0],[500,500,496,480,458,425,387,362,323,286,220,149,47,0,0,0,0],[500,500,496,480,460,436,403,356,312,262,211,154,75,0,0,0,0],[500,500,493,476,458,432,403,371,326,275,206,138,40,0,0,0,0],[500,497,491,473,455,431,402,365,326,281,228,166,85,0,0,0,0],[500,495,483,461,441,413,382,347,301,251,184,120,19,0,0,0,0]];function Va(t,e,o,n,a){return(t+4*e+o+a*(3*(o-t)+a*(3*(t-2*e+o)+a*(n-t+3*(e-o)))))/6}function Xs(t,e,o){let n=h1[t>9?18-t:ge(t)];return Va(n[ge(e-1)],n[e],n[e+1],n[e+2],o)}function Ta(t,e,o){if(t<=-.105)return 0;let n=he(0,-t/.0075),a=Ae(n),l=n-a,p=ut(o,e)*5.7295779513,m=Ae(p);return 1e-4*Va(Xs(m-1,a,l),Xs(m,a,l),Xs(m+1,a,l),Xs(m+2,a,l),p-m)}function Fs([t,e,o,n]){let a=.20525*(t+e+o+n),l=.12374947/Wt.radius*(t+o-e-n),p=.43728*(o+n-t-e);return{heave:a,rake:l,bank:p}}function Rs(t,e,o,n,a){if(a.fill(0),ge(t)<2.824&&ge(e)<2.974)return!1;for(let l=0;l<4;l++){let p=l<2?-.283:.283,m=l%2?Wt.front:-Wt.back,f=ge(t+p*n+m*o)-3.4,u=ge(e-p*o+m*n)-3.55;a[l]=he(Ta(f,ge(n),ge(o)),Ta(u,ge(o),ge(n)))}return!!(a[0]+a[1]+a[2]+a[3])}var Ca=[-1,1],Kr=Ne(0,.491,0),kr=(t,e)=>Jt(-t*e),Za=Ne(0,1.235,0),ja=(t,e)=>Ne(.13*t,.001,e),Oa=t=>t<0?-1:1;function Ma(t,e,{blink:o=!1,grin:n=0,lift:a=0,query:l=0,trail:p=0,wipe:m=0,swipe:f=0,spring:u=0,fluff:y=0,follow:d=null,laugh:r=0}={}){let s=t.bones;for(let i=st.head;i<=st.crown;i++)s[i].copy(e);if(s[o?st.bead:st.lid].copy(Nt),r>.075){let i=1-.397*We(1.2,r),q=mt(Ne(0,1.014,0),Ne(0,1.014,.00227*r),$e(),Ne(1,i,1));s[st.lip].copy(e).multiply(q),s[st.lipMid].copy(s[st.lip]),s[st.grin].copy(s[st.lip]),s[st.jaw].copy(s[st.lip]).multiply(Vo().makeTranslation(0,.0045-.0288*r/i,-.0021*r))}else s[st.lip].copy(Nt),s[st.jaw].copy(Nt);s[st.grin].multiply(Dt(Ne(0,1.081,0),$e(-n*.052))),s[st.lipMid].multiply(Dt(Ne(0,1.081,0),$e(n*.012)));for(let i of Ca){let q=s[i<0?st.browL:st.browR];if(q.multiply(Dt(Ne(0,1.108,0),$e(-a*.067-l*i*.041))),q.multiply(Dt(Ne(.115*i,1.209,.208),$e(0,0,-.073*i*n-.116*l))),m>.86){let z=S(.916,1,m)*(i<0?S(.374,.748,f):.5*S(.213,0,f));q.multiply(Vo().makeTranslation(-.003*z,.002*z,-3e-4*z))}for(let z=0;z<3;z++){let x=d?.[z],c=x?x[0]:p*(z===2?1.24:z===1?.847:1),v=x?x[1]:u*(z===2?1.17:z===1?.81:1),b=x?x[2]:y,O=s[st.waves[z][i<0?0:1]],T=c*(.959+.041*i),h=v*i*.2528+c*.434,L=x?.[3]||0,w=L*(z===0?.032:z===1?.014:.076),G=i>0&&z===2,g=Ne((i*.022-.013)*L*.064,Za.y+w*(G?.383:.693),-w*(G?.367:.779));O.copy(e).multiply(mt(Za,g,$e(v*.46444+c*i*.176,T,h),Ne(1+.24*b,1+b,1+.31*b)))}}}function Na(t,e,o,n,a,l,p=.074,m=.011){let f=t.bones,u=wo(e),y=xt(Qo,e),d=xt(ss,e),r=xt(cn,e),s=n.clone().sub(o),i=s.length();s.normalize();let q=l.clone().addScaledVector(s,-l.dot(s)).normalize(),z=o.clone().lerp(n,ae(.5+.0042/(i*i),.5,.604));z.addScaledVector(q,ae(Math.sqrt(he(1e-4,.16*.16-z.distanceToSquared(o))),m,p)),f[u.arm].copy(Zo(y,d,o,z)),ur(f,e,o,z,n,a),f[u.hand].copy(Nt),e<0&&f[st.mug].copy(Nt),f[u.relaxed].copy(mt(r,n,a)),f[u.cuffPin].copy(f[u.relaxed])}function v1(t,e,o,n,a){let{s:l,t:p,swing:m}=e,f=t.foot(e,o),{x:u,y,z:d,yaw:r}=f,s=K(p*Pe),i=K(r)*u+$(r)*d,q=n.move,z=n.dir,x=t.legs[l<0?1:0].world,c=ge(Qe(x.a-e.world.a)),v=S(.632,.164,c)*S(1.032,.142,ge(r))*(1-.821*S(.163,.774,ge(n.turn)))*S(-.41,.47,n.speed+.147*n.hello),b=be(.371,.581,v),O=i<0?b*S(-.069,-.196,i):-.236*S(.061,.172,i),T=z<0?1-p:p,h=(E,J,oe)=>{let fe=.241*(S(0,.12,E)*(1-S(.26,.557,E)))*v*S(.412,.08,c)*S(.042,-.057,J),we=b+be(.106,.147,v)*K(Pe*ae(E/.489))-S(.152,.826,E)*(b+.247)+fe,Le=m*(.033+.013*q-.029*v*S(.143,.598,we))*oe,xe=be(we,O,S(.039,.166,J)*S(-.18,.23,we-O));return{pitch:be(O,xe,ae(m*oe*2.85))*q,y:Le}},L=h(T,i,s);if(e.exposure!==n){let E=he(0,.135-n.delay*3.733333333333333)*v*ae(n.speed),J=We(1,T+E),oe=i-.375*E,le=oe+.75*m*(S(0,.977,J)-S(0,.977,T));e.held=e.ground?{pitch:q*(oe<0?b*S(-.069,-.196,oe):-.236*S(.061,.172,oe)),y:0}:h(J,le,K(Pe*J)),e.exposure=n}let w=S(.559,.112,he(c,ge(r)))*S(.591,.141,ge(t.turn))*S(.132,-.012,i)*S(-.23,.822,n.speed),G=m*S(.02,.191,T)*(1-S(.666,.969,T)),g=w*be(.391,.491,G),C=L.pitch+ae(e.held.pitch-L.pitch,-g,g),H=w*m*(.017+.021*G),R=L.y+ae(e.held.y-L.y,-We(H,.72*L.y),H),W=C>0?.193:-.097,U=K(e.world.a),V=$(e.world.a),F=K(C),D=$(C),M=C*(.007512-26e-6*l-.011946*ge(C)+C*(-.00256-375e-6*l+(.015557+172e-6*l)*ge(C)+C*(.011377+C*(-.027689+.010985*C)))),Q=W+.067*F+(.046-W)*D+M,te=e.world.x+Q*U+l*.011*V,X=e.world.z+Q*V-l*.011*U,se=e.world.h+.001+R+.067*D-(.046-W)*F,A=e.shoe,ie=A&&a>0?1/a:0,ue=ie?ae((te-A.left)*ie,-3.5,3.5):0,re=ie?ae((se-A.up)*ie,-1.3,1.3):0,_=ie?ae((X-A.front)*ie,-3.5,3.5):0;e.shoe={x:u+K(r)*M,y,z:d+$(r)*M,yaw:r,along:i,weight:q,lift:s,swingHeight:R,pitch:C,toe:W,a:U,b:V,u:F,v:D,left:te,front:X,up:se,vx:ue,vy:re,vz:_}}function y1(t,e,o){let{s:n,swing:a}=e,l=t.bones,p=wo(n),{x:m,y:f,z:u,yaw:y,along:d,weight:r,lift:s,swingHeight:i,pitch:q,toe:z}=e.shoe,x=l[p.shoe];x.copy(mt(ja(n,0),Ne(m,f+.001+i,u),$e(0,y))),x.multiply(Dt(ja(n,z),$e(q)));let c=xt(kn,n),v=xt(ns,n),b=xt(ln,n),O=c.clone().applyMatrix4(l[st.hips]),T=b.clone().applyMatrix4(x),h=be(o.hips,y,.472),L=T.clone().sub(O),w=L.length();L.normalize();let G=Ne(K(h),0,$(h));G.addScaledVector(L,-G.dot(L)).normalize();let g=ae(Math.sqrt(he(0,.204*.204-.25*w*w)),.009,.106);sa(l,n,O,T,L,G,be(.01,g,he(r,o.dip)),o.hips,y);let C=be(y,h,.15),H=(o.hem[n<0?0:1]-d)*.069,R=T.clone().add(Ne(K(C)*H,.002*s,$(C)*H)),W=Ne(0,1,0).transformDirection(l[p.shin]),U=ut(W.x*K(C)+W.z*$(C),W.y),V=.925*q+.167*s*a,F=U+ae(V-U,-.231,.216),D=W.z*K(C)-W.x*$(C),M=ae(D-ae(D,-.19,.19),-.24,.24);l[p.hem].copy(mt(b,R,$e(F,C,M)))}var Pa=[1,16,17,18,19,23,24,25,26,34,35,36,37,38,39];function Ga(t,e,o,n,a,l){let p=t.bones,{move:m,bob:f,hips:u,hello:y}=n,d=a?0:n.wipe,r=1-.72*d,s=a?0:n.effort*(n.openingBrace??1),i=s*(1-y),q=n.stride,z=(.045+.006*m)*r+.008*s+(.057*q-.016)*i,x=Ne(.021*y,Kr.y+f+z,-.032*r+.009*y+.006*m-.018*d+(.008-.022*q)*i);p[st.hips].copy(mt(Kr,x,$e(.034*m,u+.056*y*s,-.015*y+.023*i),Ne(1+.045*r+.069*s+.066*i,1,1+.092*r+.111*s)));let c=K(e.angle),v=$(e.angle);for(let b of o.legs){let h=function(L,w,G,g,C){let H=p[w].elements,R=T[L],W=H[0]*G*b.s+H[4]*g+H[12],U=H[2]*G*b.s+H[6]*g+H[14],V=e.x+v*W+c*U,F=e.z-c*W+v*U,D=o.ground+H[1]*G*b.s+H[5]*g+H[13],M=l>0&&R.r?1/l:0;R.vx=M?ae((V-R.x)*M,-3.5,3.5):0,R.vy=M?ae((D-R.y)*M,-1.3,1.3):0,R.vz=M?ae((F-R.z)*M,-3.5,3.5):0,R.x=V,R.z=F,R.y=D,R.r=C};y1(t,b,n);let O=wo(b.s),T=b.pins||=Array.from({length:5},()=>({}));h(0,O.hem,.13,.16,.165),h(1,O.shin,.126,.224,.145),h(2,b.s<0?35:38,.113,.295,.127),h(3,O.thigh,.107,.38,.126),h(4,st.hips,.106,.475,.126)}Object.assign(t,{base:x,rise:z,hold:r,brace:s,reachUp:i,stride:q,first:a})}function x1(t,e,o,n,a,l,p=!1,m=16/9){let f=t.bones,u=n.rig;p!==u.first&&Ga(u,o,n,a,p,0);for(let M of Pa)f[M].copy(u.bones[M]);let{move:y,turn:d,twist:r,bend:s,tip:i,nod:q,look:z,hello:x,wipe:c,swipe:v}=a,{base:b,rise:O,hold:T,brace:h,reachUp:L,stride:w}=u,G=$e(s+h*(.017+.077*x),r*(1-.401*(1-w)*L)-(.019+.132*w)*L,-d*.121-.024*x+h*(.053*x-.024));f[st.body].copy(mt(Kr,b,G,Ne(1+.005*x+.081*T+.07*h+.046*L,1-O/.394,1+.153*T+.091*h+.082*x)));let g=xt(ks),C=g.clone().applyMatrix4(f[st.body]);C.y-=.021*x+.002*L;let H=a.attention,R=$e(q+h*(.06*x-.065)-.151*H,z+.052*H,i-h*(.037+.016*x)-.139*H);C.z-=.004*x;let W=K(Pe*c);C.x+=.054*c+.041*W,C.y+=.042*c+.022*W+.011*S(0,.08,c)*(1-c),C.z+=.064*c,C.y+=.021*H;let U=1+.022*h*x-.012*h-.023*L,V=Ne(U,1-h*(.061-.034*x)-.019*H,U);Ma(t,mt(g,C,R,V),a);let F=Ne(0,.793,0),D=Ne(0,.985,0);f[st.neck].copy(Zo(F,D,Ne(0,.804,0).applyMatrix4(f[st.body]),Ne(0,.976,.007).applyMatrix4(f[st.head]))).scale(Ne(.982,1,.982));for(let M of n.legs){let{s:Q}=M,te=xt(Qo,Q).applyMatrix4(f[st.body]),X=a.board??(p?1:0),se=xt(zs,Q).lerp(xt(oa,Q),X).applyMatrix4(e.bones[st.handle]);se.y-=n.ground,te.y+=.007*h,te.z-=.009*L;let A=ae(te.z,-.051,.019),ie=te.z-A;if(te.z=A+ie/(1+ge(ie)*13.6),Q>0||c<=0){let oe=be(.323+.037*x-.098*y+.039*Q*d-h*(.164-.117*x),.027-.201*S(.685,1.62,m)-.026*y+Q*(.017*d-.197)*S(.56,1.35,m),X),le=$e(-Pe/2-oe).premultiply(l),fe=.029+.016*d*Q+h*(.032-.007*x);fr(t,Q,te,se,le,fe,.076-.007*y-.012*h-.014*L,h,x);continue}te.x-=.053*c,te.y-=.01*c,te.z-=.044*c;let ue=se.add(Ne(0,.016,-.071)),re=$e(-Pe/2-.622*(1-c)-1.753*c,z*c,.604*c),_=Ne(.006,-.053,.005).applyQuaternion(re),E=Ne(.031-.174*v,1.211+.015*K(Pe*v),.2999-.004*v+.008*S(.23,.71,v)+.001*K(Pe*v)-.007*S(.762,1,v)).applyMatrix4(f[st.head]).sub(_);ue.lerp(E,c).add(Ne(-.194,.019,.01).multiplyScalar(K(c*Pe)));let J=ue.clone().sub(te);J.length()>.353&&ue.copy(te).add(J.setLength(.353)),Na(t,Q,te,ue,re,Ne(-1,.012,.245),.14,.011+.066*S(.13,.768,c))}}var Sr=Ne(0,.269,.758);function Xa(t,e,o,n,a,l,p,m=0,f=null,u=0,y=null){let d=t.bones,r=.004*p,s=n*Ee;d[st.deck].makeTranslation(0,r*.46*K(s*16.23)+m,0),d[st.motor].makeTranslation(r*.47*K(s*12.23),r*K(s*16.23)+m,r*.33*$(s*18.3));let i,q=0,z=0;if(y){let h=Fs(y),{heave:L}=h;q=h.rake,z=h.bank,i=mt(Ne(0,.163,1),Ne(0,.163+L,1),$e(q,0,z));for(let w of[st.deck,st.motor])d[w].premultiply(i)}let x=f?ae(.189*f.bob+.00284*f.speed,-.009,.005):0,c=f?ae(f.turn,-1,1):0,v=Sr.clone();i&&v.applyMatrix4(i);let b=$e(x+(f?.braced||0)-.868*m-.692*(v.y-Sr.y),.0056*c,-.011*c+.312*z);v.y+=m,d[st.handle].copy(mt(Sr,v,b)),d[st.cable].copy(d[st.handle]);let O=d[st.cable].elements;O[12]+=u,O[13]+=.186*u+r*.42*K(s*9.051),O[14]-=.302*u;let T=Ne(0,.207,.543);d[st.box].copy(mt(T,Ne(0,.207-.009*o+m,.543),$e(),Ne(1+.137*o,1+.034*o,1+.0103*o))),i&&d[st.box].premultiply(i);for(let h=0;h<4;h++){let L=d[st.feet[h]];if(L.copy(Dt(xt(lr[h]),$e(e[h]))),y?.[h]){let w=y[h],G=L.elements,g=1-Cn*w;G[1]*=g,G[5]*=g,G[9]*=g,G[13]=G[13]*g+w}}for(let h=0;h<3;h++){if(h>=a){d[st.stars[h]].copy(Nt);continue}let L=h===a-1?S(.474,.724,l):1,w=xt(rs(h)),G=K(Pe*L),g=L+.471*G;d[st.stars[h]].copy(mt(w,w.clone().add(Ne(0,.011*G+m+r*.46*K(s*16.23),0)),$e(0,-.14*G),Ne(g,g,g))),i&&d[st.stars[h]].premultiply(i)}return b}function Fa(t,e,o){let n=za();n.rig={bones:[]};for(let V of Pa)n.rig.bones[V]=Vo();let a=[0,0,0,0],l=new Float64Array(4),p=Array.from({length:4},()=>Ne()),m=new Lt,f=new Lt,u=new Lt,y=new Lt,d=0,r=0,s=0,i=null,q=-10,z=-10,x=-1,c,v,b,O,T,h=-10,L=0,w=0,G=0,g=0;function C(){c=Ko(t),n.reset(c),d=r=s=0,i=null,q=-10,z=-10,a.fill(0),x=-1,b={...t.s.deck,a:c.angle},O=0,T=[0,0],h=-10,L=0,w=G=g=0,m.reset(0),f.reset(0),u.reset(0),y.reset(0),v=null}function H(V,F){let D=Ko(t),{clock:M,s:Q}=t,te=Qe(D.angle-b.a),X=Q.deck.x-b.x,se=Q.deck.z-b.z,A=X*K(D.angle-te*.5)+se*$(D.angle-te*.5),ie=He(X,se)>.245||ge(te)>.5;if(ie)x=-1;else for(let Vt=0;Vt<4;Vt++)a[Vt]+=(A-te*lr[Vt][0])/.12;if(V>0&&!t.reduced){let Vt=ae(Q.turn-s,-V*15.8,V*15.8);s=Q.turn,r=(r+.277*Vt-386*d*V)*kr(V,10.51),d=ae(d+r*V,-.023,.021)}else t.reduced&&(r=d=0);b={...Q.deck,a:D.angle};let ue=V>0&&ge(te)+He(D.x-c.x,D.z-c.z)>1e-4?qa(t,D,F,Ko):null;if(n.update(D,V,M,ue),V>0&&!ie&&Q.phase==="mowing"&&t.end<0&&M>.092){for(let Vt of n.legs)if(Vt.landed===M){let{x:Ft,z:Ao,h:Po}=Vt.anchor,wn=.486+.514*S(.06,1.362,n.velocity.x),qn=.926+.048*Vt.s+.061*K(M*11.061);t.note?.(Po>.022?"brick":"felt",Ft,Ao,wn*(t.first?.636:1),qn)}}c=D;let re=Q.phase==="mowing",_=n.velocity.x;re&&_>.081?(G||(w=M),G=1):_<.03&&(G=0),re||(L=M),g=be(g,re?1:0,1-kr(V,12));let E=-.082+.092*K(M*1.21)+n.turn*.419,J=0,oe=3.664,le=0,fe;for(let Vt of Q.daisies){if(Vt.picked)continue;let Ft=Zn(Vt);if(Ft?.sink>.4)continue;let Ao=Vt.x+(Ft?.x||0)-c.x,Po=Vt.z+(Ft?.z||0)-c.z,wn=Qe(ut(Ao,Po)-c.angle),qn=He(Ao,Po);ge(wn)>2.202||qn>oe||(oe=qn,fe=Vt,le=wn)}if(z=he(z,M+.581*S(.296,.726,ge(Q.turn))),fe&&re){M>=z&&oe<2.902&&ge(le)<1.823&&Q.time>.474&&(fe!==i||M-q>4.213&&G)&&(i=fe,q=M);let Vt=fe===i?Je(.011,.174,.49,1.021,M-q):0;J=S(3.842,2.323,oe)*S(2.202,1.423,ge(le))*(.089+.911*Vt),E=be(E,ae(le,-1.261,1.261),J*.865)}let we=fe===i?Je(0,.136,.275,.597,M-q):0,Le=fe===i?Je(.163,.433,.675,1.176,M-q):0;m.to(ae(E,-1.325,1.245),13,V);let Se=(re?We(M-t.lastMove,n.still):0)%14.67,Ve=re&&!t.first&&!t.reduced&&t.end<0?Je(7.52,8.073,8.79,9.35,Se):0;f.to(Ve,Ve?26:28,V),u.to(!t.first&&!t.reduced?Je(7.22,7.704,9.26,9.881,Se):0,Se?24:20,V),y.to(t.first?0:Je(3.93,4.48,5.626,6.268,Se),Se?23:16,V);let ye=Ae(M*12+1e-6),Z=ye/12,N=n.phase,k=t.reduced?.45:1,P=c.welcome,me=Q.time,ce=M-t.lastPick;((t.enteringFirst?M>3.604&&M<3.697||M>4.89&&M<4.98:t.arrival>=0?M>1.899&&M<2.004:M%5.917>3.19&&M%5.917<3.31)||M%8.82>6.813&&M%8.82<6.923||me>.114&&me<.234||ce>.117&&ce<.237||Se>4.24&&Se<4.36)&&M-h>.69&&(h=M-.5*V);let I=M-h<.12||f.x>.573;if(ye===x){v.blink=I||v.wipe>.641,R(V);return}let ee=ae(he(n.height,_*.543)),Y=M-w,ne=Je(-.044,.098,.174,.493,Y)*G,ve=M-n.lastStop,pe=ve<.62?K(14.36*ve)*kr(ve,5.41):0,de=n.swing*$(Pe*N)*ee*n.direction,ze=ae(n.forward.x/1.4,-.68,1.26),Ke=n.lean.x,Oe=K(Z*2.437+.225)+.3*K(Z*4.95),je=(.038*(.5-.5*$(Ee*(N-.103)))-.036)*ee+.00448*Oe-.023*ne-.021*pe,Xe=Je(.024,.516,1.021,1.608,ce),De=y.x,B=he(Xe,De),Ce=t.enteringFirst?S(3.408,4.348,Z):t.arrival>=0?S(1.794,2.93,t.arrival):1,Fe=t.enteringFirst?Je(1.72,2.384,3.628,4.104,Z):t.arrival>=0?Je(.296,.947,1.738,2.281,Z):0,Ge=t.enteringFirst?Je(3.617,4.208,4.904,5.521,Z):Ce*(1-S(.043,.663,me)),Ue=t.enteringFirst?an(t.lens.camera.aspect):S(1.156,1.696,t.lens?.camera?.aspect??1.778),Ie=he(Ge,B),at=u.x*Je(8.852,9.24,9.48,9.836,Se),et=t.curtain,Ze=et&&!t.first?Z-et.start:-1,ke=t.skip?Je(.097,.48,.661,1.088,Ze):0,Be=et?Je(.045,.298,.571,.871,Ze-et.drop):0,qe=et?Je(-.156,.139,.757,1.069,Ze-et.drop):0,Me=t.enteringFirst?.253*P+.727*Je(3.957,4.37,5.054,5.745,Z):he(.388*at,(.443-.011*Ue)*P,B,Le*.524,.792*Fe,qe*.92),Re=Se>7.41&&Se<10?S(8.161,8.756,Se):f.x>.027&&v?.swipe||0,_e=ae(f.x),tt=_e<.047||t.first?0:_e,it=n.pelvis(c,.083*de+.157*P-.178*B-.186*u.x,v?.hips),lt=.042*de+.071*Ke+n.angle.x*.161,pt=ae(lt*(1-.56*B)-(.422-.348*Ue)*P*(.629+.371*Ce)-.612*B-.614*u.x,-.698,.401);pt=ae(pt,it-.844,it+.819),x>=0&&(pt=ae(pt,v.twist-.223,v.twist+.231));let ht=be(.042+.103*ze+.057*ne+.096*pe+.022*ee*K(Ee*N)-.018*tt,.038+.062*Fe,P),ct=k*((.104+.064*Ue)*P-.123*Ke+.021*Oe+.121*B+.188*tt+.093*Fe+.067*Le*Oa(le)),vt=k*(.068+(.144-.134*Ue)*J+.031*Oe-.03*Ue*ee+.024*ee*$(Ee*N)+.042*ne-.022*Ke);vt=be(vt,-.024-(.048-.023*Ue)*P+.026*K(Z*1.81)+.1*Je(.326,.451,.57,.801,ce),Ie)+.426*tt+.332*Fe,t.enteringFirst&&(vt+=.064*Ge+.183*Je(4.333,4.581,4.596,4.804,Z)-.035*Je(4.626,4.887,4.914,5.086,Z)),vt+=.115*ke-.176*Be;let zt=t.enteringFirst?-1.127+.141*Ue:-1.855+.4357*S(.69,1.567,t.lens?.camera?.aspect??1.778)-.019*Ue,yt=be(Ce<1?-.217+.14*Fe:m.x*(1-.253*Ue),zt+.037*K(Z*2.68),Ge);if(yt=be(yt,-2.035-.052*K(Z*4.28),B),yt=be(yt,-1.76+.176*Re,u.x),yt=be(yt,-.273,.607*ke),yt+=.113*Be,x>=0){yt=ae(yt,v.look-.414,v.look+.407);let Vt=Qe(c.angle+yt-O);yt+=ae(Vt,-.528,.528)-Vt}yt=ae(yt,pt-1.459,pt+1.439);let ro=c.angle+yt,To=x<0?0:Qe(O-ro),It=[k*ae(To,-.653,.653),...v?.lag??[0,0,0,0,0]].slice(0,6),ao=k*ae(.338*(ze-(v?.speed??ze))-.031*ee*K(Ee*(N-.22))-.086*pe,-.175,.164);O=ro;let fo=k*(-.031*ee*K(Ee*(N-.24))+.036*ne+.01*Oe),[ho,go,Io,Bo,on,nn]=It,po=.346*ho+.314*go+.026*Io-.118*Bo-.044*on,or=.45*ho+.105*go-.068*Io-.027*Bo,nr=.22*ho+.382*go+.184*Io-.056*Bo-.106*on-.059*nn,Hn=v?.spring??ao,Un=v?.fluff??fo,No=k*ze*(1-.77*B)*.956,gs=[[ae(po,-.417,.417),ao+.118184*No,fo,No],[ae(or,-.327,.327),.844*ao+.051271*No,.77*fo,No],[ae(nr,po-.139,po+.139),.787*ao+.619*Hn+.157289*No,fo+.73*Un,No]],Yn=T;T=n.legs.map(Vt=>{let Ft=n.foot(Vt,c);return Ft.x*K(Ft.yaw)+Ft.z*$(Ft.yaw)});let bn=Ue*(1-he(B,u.x,tt)),In=S(.285,.837,ze)*(1-.832*S(.169,.919,ge(Ke)))*(1-.73*S(.26,.996,ge(it))),bs=x<0?In:ae(In,v.stride-.467,v.stride+.316),Bn=k*(Ue+(1-Ue)*.466)*(1-he(B,u.x,tt))*ee*(1-P)*(.513+.487*S(.078,.53,-yt)),ws=v?be(Bn,v.attention,.19):Bn;v={k:ye,openingBrace:t.enteringFirst?1-S(5.86,6.576,Z):1,delay:he(0,M-Z),effort:bn,stride:bs,attention:ws,braced:t.first?0:.027*P*bn,move:ee,bob:je,turn:Ke,twist:pt,hips:it,bend:ht,tip:ct,nod:vt,look:yt,hello:P,speed:ze,dir:n.direction,blink:I,grin:Me,lift:B+.537*we-.47*ne+.161*P-.49*tt+.121*at+.55*Fe+.58*Be,query:De+.364*ke+.317*we*Oa(le)+.081*P+.524*Xe-.59*tt-.324*Fe,trail:po,spring:ao,fluff:fo,lag:It,follow:gs,wipe:tt,swipe:Re,dip:ae(-je/.051),hem:Yn},x=ye,R(V)}function R(V){for(let F of n.legs)v1(n,F,c,v,V);Ga(n.rig,c,n,v,!!t.first,V),t.trainers=t.end<0?n.legs:null,t.end<0&&(t.stance=c)}function W(){let{s:V,first:F,clock:D}=t;c||C(),x<0&&H(0,null),cr(e,o,"drive");let M=Rs(V.deck.x,V.deck.z,K(c.angle),$(c.angle),l);t.axles=M?l:null;let Q=t.enteringFirst?Math.floor(t.arrival*12+1e-5)/12:-1,te=Q<0?0:-.005*Je(.373,.523,.607,.721,Q)+.0137*Je(.582,.745,.756,.914,Q)+.0083*Je(.893,.999,1.008,1.249,Q)+.0036*Je(1.203,1.325,1.341,1.54,Q),X=Xa(o,a,V.progress(),D,V.picked,D-t.lastPick,g,(t.bump||0)+te,t.reduced?null:v,d,M?l:null);v.board=t.enteringFirst?S(5.769,6.692,t.arrival):null,x1(e,o,c,n,F&&v.wipe?{...v,wipe:0}:v,X,F,t.lens?.camera?.aspect),e.uniforms.uOnlyArms.value=F?1:0,e.root.position.set(c.x,n.ground,c.z),o.root.position.set(c.x,0,c.z);for(let se of[e,o])se.root.rotation.y=c.angle,se.sync();U(),t.stance=c}function U(){let V=0;for(let F of Ca){let D=e.bones[wo(F).shoe];for(let M of[-.045,.138])p[V++].set(F*.141,.001,M).applyMatrix4(D).applyMatrix4(e.root.matrixWorld)}t.soles=p}return C(),{step:H,show:W,reset:C,feet:n,spin:a,travel:l,contacts:U,get p(){return c},get pose(){return v},get driving(){return g}}}import*as Ds from"../vendor/three.module.min.js";import*as Ot from"../vendor/three.module.min.js";var us=()=>new Ot.Vector3,Ra=`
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
`,g1=`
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
`;function b1(t,e,o,n){let a=new Ot.BufferGeometry;for(let s of["position","normal","tangentU","roll"])a.setAttribute(s,t.getAttribute(s));let l=new Ot.BufferAttribute(new Float32Array((o+1)*e*4),4),p=ft(57389),m=[],f=5,u=Math.floor(e/f),y=[];for(let s=0;s<=o;s++)for(let i=0;i<f;i++)for(let q=0;q<u;q++){let z=i*u+q,x=s*e+z,c=(s+f-i)%f;(!s||c===0)&&(y[z]={side:p()>.5?Pe:0,start:p(-2.17,2.17),rate:p(-1.139,.41),twist:p(-.711,.988),rise:p(.249,.817)*(p()<.113?1.98:1),dye:p(.72,1.43)});let{side:v,start:b,rate:O,twist:T,rise:h,dye:L}=y[z],w=c/(f-1),G=K(Pe*w),g=.428+h*G,C=b+c*O+T*G;l.setXYZW(x,g*$(C),g*K(C),v,(.557+.414*G)*L),s&&c>0&&m.push(x-e,x)}a.setIndex(m),a.setAttribute("hair",l);let d=new Ot.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    void main(){gl_FragColor=ink;}`}),r=new Ot.LineSegments(a,d);return r.frustumCulled=!1,r.renderOrder=6,{wisps:r,draw:s=>a.setDrawRange(0,s*u*(f-1)*2)}}function Js(t,{radius:e=.006,turns:o=18,colour:n=[.38,.221,.112],glow:a=0,capacity:l=144,sides:p=6,cast:m=!1}={}){let f=new Ot.BufferGeometry,u=[],y=2*(p+1);function d(W,U){let V=new Ot.BufferAttribute(new Float32Array((l+1)*y*U),U).setUsage(Ot.DynamicDrawUsage);return f.setAttribute(W,V),V}let r=d("position",3),s=d("normal",3),i=d("tangentU",3),q=d("roll",4),z=[];for(let W=0;W<=l;W++){z.push(us());for(let U=0;U<2;U++)for(let V=0;V<=p;V++){let F=W*y+U*(p+1)+V,D=Ee*V/p;q.setXYZW(F,$(D),K(D),Ee*U*.5,0),W<l&&V<p&&u.push(F,F+1,F+y,F+1,F+1+y,F+y)}}let x=[];for(let W=0;W<=1;W++)for(let U=0;U<2;U++){let V=U*(p+1);for(let F=1;F<p-1;F++)W?x.push(V,V+F,V+F+1):x.push(V,V+F+1,V+F)}let c=x.length/2;f.setIndex(x.concat(u)),f.index.setUsage(Ot.DynamicDrawUsage);let v=0,b={...t.uniforms,uLimits:{value:new Ot.Vector2},uDye:{value:new Ot.Vector3(...n)},uGold:{value:a},uTurns:{value:Ee*o},uRadius:{value:e}},O=new Ot.Mesh(f,new Ot.ShaderMaterial({vertexShader:Ra,fragmentShader:g1,uniforms:b}));O.frustumCulled=!1,t.scene.add(O);let T=m?b1(f,y,l,b):null;T&&t.scene.add(T.wisps);let h=m?new Ot.Mesh(f,new Ot.ShaderMaterial({defines:{CAST:1},vertexShader:Ra,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",uniforms:b})):null;h&&(t.casters.add(h),h.frustumCulled=!1);let L=us(),w=us(),G=us().set(0,1,0),g=us().set(1,0,0),C=new Float32Array(l+1);function H(W){O.visible=W,h&&(h.visible=T.wisps.visible=W)}function R(W,U,V=e,F=0,D=null){if(H(W>1&&V>19e-6),!O.visible)return;W=We(W,l),b.uRadius.value=V;let M=F;for(let te=0;te<=W;te++)U(z[te],te/W,te),te&&(M+=z[te].distanceTo(z[te-1])),C[te]=M;let Q=D?.ring||0;for(let te=0;te<=W;te++){let X=te<=Q?Q-te:te,se=z[X];L.subVectors(z[We(X+1,W)],z[he(0,X-1)]).normalize(),D&&X===Q&&L.copy(D.direction),te?Q&&X===Q+1&&w.copy(D.up):w.copy(D?D.up:ge(L.y)<.955?G:g),w.addScaledVector(L,-L.dot(w)).normalize(),w.lengthSq()<.6&&w.crossVectors(L,ge(L.y)<.955?G:g).normalize();for(let A=0;A<y;A++){let ie=X*y+A;r.setXYZ(ie,se.x,se.y,se.z),i.setXYZ(ie,L.x,L.y,L.z),s.setXYZ(ie,w.x,w.y,w.z),q.setW(ie,C[X])}}for(let te of[r,s,i,q])te.clearUpdateRanges(),te.addUpdateRange(0,(W+1)*te.itemSize*y),te.needsUpdate=!0;if(b.uLimits.value.set(F,M),v!==W){v=W;for(let te=c;te<x.length;te++)f.index.array[te]=x[te]+W*y;f.index.clearUpdateRanges(),f.index.addUpdateRange(c,c),f.index.needsUpdate=!0}return f.setDrawRange(0,x.length+W*p*12),T?.draw(W),M}return H(!1),{lay:R,points:z,visible:H,mesh:O,uni:b,get count(){return v}}}function Ja(t,e,o){let n=Js(e,{glow:.437,radius:.006,turns:17,colour:[.996,.777,.295],capacity:152}),a=new Ds.Vector3,l=a.clone(),p=a.clone(),m=a.clone(),f=new Ds.CubicBezierCurve3(a,l,p,m),u=a.clone(),y=Array.from({length:11},()=>a.clone());function d(){let{s:r,clock:s,lastPick:i}=t,q=s-i;if(t.end>=0||t.reduced||!r.picked||q>.754||q<0){n.visible(!1);return}let z=We(2,r.picked-1),x=o.root.matrixWorld,c=r.daisies.find(g=>g.picked&&Math.abs(g.age-q)<.082);if(!c){n.visible(!1);return}a.set(c.x,zn+.037,c.z);let v=Zn(c);v&&a.add(v),l.copy(a),l.y+=.562,p.set(-.576,.85,1.136).applyMatrix4(x),m.fromArray(rs(z)).applyMatrix4(x);let b=S(.042,.528,q),O=S(.219,.688,q),T=S(.476,.739,q),h=0;for(let g of y)g.fromArray(na(z,h++)).applyMatrix4(x);function L(g,C){let H=ae(C)*10,R=We(9,Math.floor(H));return g.copy(y[R]).lerp(y[R+1],H-R)}let w=he(.006,b-O+T*.296),G=.00684*S(.01,.093,q)*(1-S(.674,.748,q));n.lay(140,(g,C)=>{let H=O+C*w;if(H>1)return L(g,(H-1)/.296);f.getPoint(H,g);let R=K(Pe*H);g.x+=.126*R*K(H*Ee+q*5),g.z+=.161*R*$(H*Ee+q*5),g.addScaledVector(u.subVectors(y[0],m),H*H)},G,q*.4)}return{show:d,gold:n}}import*as Fo from"../vendor/three.module.min.js";function Da(t){let e=new Float32Array(24),o=new Float32Array([1,1,0,1]);t.glassRect={value:e},t.glassArea={value:o};let n=document.documentElement,a=document.body,l=b=>document.querySelector(b),p=l("#hud"),m=l("#stick"),f=l("#top");if(!p||!f||!m||!window.ResizeObserver)return;let u=matchMedia("(prefers-reduced-transparency:reduce), (forced-colors:active), (prefers-contrast:more)"),y=!1,d=!1,r,s=new WeakSet,i=()=>[l('#top [data-play="mode"]'),m,l("#mow-all"),l("#person"),l("#pause")];function q(){y=!1;let b=innerWidth,O=innerHeight,T=b>0&&O>0&&n.dataset.lens==="dew"&&!u.matches&&!f.inert&&!p.inert&&a.dataset.skin==="shelf"&&!a.classList.contains("curtain-call")&&!a.classList.contains("opening")&&!!l(".edition[data-cap]")&&CSS.supports("selector(&)")&&getComputedStyle(m).getPropertyValue("--g-filter")!=="",h=0,L=O;if(e.fill(0),T){let w=0;for(let G of i()){if(!G||(s.has(G)||(x.observe(G),s.add(G)),G===m&&d))continue;let g=G.getBoundingClientRect();g.width<5||g.height<5||getComputedStyle(G).visibility==="hidden"||(e[w++]=g.x+g.width/2,e[w++]=g.y+g.height/2,e[w++]=g.width/2,e[w++]=g.height/2,g.y<O/2?h=Math.max(h,g.bottom):L=Math.min(L,g.top))}}o[0]=b,o[1]=O,o[2]=h?h+14:0,o[3]=L<O?L-12:O,n.toggleAttribute("data-optics",T),m.toggleAttribute("data-moving-glass",d)}function z(){y||(y=!0,requestAnimationFrame(q))}let x=new ResizeObserver(z);x.observe(p),x.observe(f);let c=new MutationObserver(z);for(let b of[a,n,p,f,l("#meter")])b&&c.observe(b,{attributeFilter:["class","inert","data-lens","data-skin","hidden"]});new MutationObserver(()=>{m.classList.contains("roving")?(clearTimeout(r),d=!0,z()):d&&(clearTimeout(r),r=setTimeout(()=>{d=!1,z()},210))}).observe(m,{attributeFilter:["class"]}),addEventListener("resize",z,{passive:!0}),document.fonts.ready.then(z),document.fonts.addEventListener("loadingdone",z);for(let b of document.querySelectorAll("link[rel=stylesheet]"))b.sheet||b.addEventListener("load",z,{once:!0});u.addEventListener("change",z),z()}function Ha(t,e){let o={plate:e.plate};Da(o);let n=[],a=[];for(let f=0;f<6;f++){n.push(-1,1,0,1,1,0,1,-1,0,-1,1,0,1,-1,0,-1,-1,0);for(let u=0;u<6;u++)a.push(f)}let l=new Fo.BufferGeometry;l.setAttribute("position",new Fo.Float32BufferAttribute(n,3)),l.setAttribute("cap",new Fo.Float32BufferAttribute(a,1));let p=new Fo.ShaderMaterial({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
    `}),m=new Fo.Mesh(l,p);return m.frustumCulled=!1,m.renderOrder=9,t.add(m),m}import*as Kt from"../vendor/three.module.min.js";function Ua(t,e=!1,o=!1){let n=new Kt.DepthTexture(8,8,Kt.UnsignedIntType);n.minFilter=n.magFilter=Kt.NearestFilter;let a=new Kt.WebGLRenderTarget(8,8,{depthTexture:n,samples:o?4:0});function l(T){let h=T==="high"?e?2:4:0;h!==a.samples&&(a.setSize(8,8),a.samples=h)}let p=new Kt.WebGLRenderTarget(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt.LinearMipMapLinearFilter}),m=new Kt.OrthographicCamera(-1,1,1,-1,.001,2),f=new Kt.Scene,u={tiltLens:{value:new Kt.Vector2},gold:{value:p.texture},intensity:{value:0},openingLight:{value:0},plate:{value:a.texture},zPlate:{value:n},stepUV:{value:new Kt.Vector2},lens:{value:new Kt.Vector4},look:{value:new Kt.Vector4}},y=`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,d=new Kt.ShaderMaterial({uniforms:u,depthWrite:!1,depthTest:!1,vertexShader:y,fragmentShader:`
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
    }`}),r=T=>new Kt.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:u,vertexShader:`varying vec2 st;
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
          for(int i=0;i<${T};i++){
            d=turn*d;
            vec2 a=st+delta*d*sqrt((float(i)+.5)*${(1/T).toFixed(7)});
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
    `}),s=r(20),i=o||e?s:r(12),q=new Kt.Mesh(new Kt.PlaneGeometry(2,2),s);q.frustumCulled=!1,f.add(q);let z=Ha(f,u),x={renderSize:null};function c(T,h,L,w=4,G=3,g=.2,C=.74,H=.021,R=0,W=0,U=0,V=0){let{width:F,height:D}=x.renderSize||t.domElement;(a.width!==F||a.height!==D)&&a.setSize(F,D),u.stepUV.value.set(1/F,1/D),u.lens.value.set(h.near,h.far,L,w*D/900*(e?U:1)),o?u.tiltLens.value.set(W,W*.02407):u.tiltLens.value.set(e?0:W*D/900,a.samples?0:1),u.look.value.set(G*D/900,g,C,H),a.resolveDepthBuffer=R>=0,t.setRenderTarget(a),t.render(T,h),u.intensity.value=R,u.openingLight.value=V,R>.001&&(z.visible=!1,p.setSize(Math.max(1,F>>2),Math.max(1,D>>2)),q.material=d,t.setRenderTarget(p),t.render(f,m)),z.visible=v(),q.material=w>3.71||h.near<.025?s:i,t.setRenderTarget(null),t.render(f,m)}function v(){let T=z.material.uniforms.glassArea.value;return T[2]>0||T[3]<T[1]}function b(){q.material=d,t.setRenderTarget(p),t.compile(f,m),q.material=s,t.setRenderTarget(null),t.compile(f,m),s!==i&&(q.material=i,t.compile(f,m))}function O(){let T=new Kt.WebGLRenderTarget(2,2);try{u.lens.value.set(.05,52,3,1),q.material=d,t.setRenderTarget(p),t.render(f,m),t.setRenderTarget(T),q.material=s,t.render(f,m),s!==i&&(q.material=i,t.render(f,m))}finally{t.setRenderTarget(null),T.dispose()}}return Object.assign(x,{prime:O,draw:c,plate:a,units:u,halation:p,prepare:b,samples:l})}import*as io from"../vendor/three.module.min.js";function Ya(t,e){let o=[],n=[],a=[],l=[];for(let y of[!0,!1]){let d=y?.0175:.0117;for(let r=0;r<13;r++){let s=r*Ee/13,i=o.length/3;for(let q=0;q<=10;q++){let z=q/10,x=2*z-1,c=s+x*(y?.19:.162),v=(y?-.0063:.0072)-x*x*.01,b=.177+.002*K(s*3+z);for(let O=0;O<8;O++){let T=O*Ee/8,h=x*Math.acosh(1.24),L=d*Math.pow(.001+K(z*Pe),.28),w=b+L*$(T);o.push(w*$(c),v+L*K(T),w*K(c));let G=new io.Vector3($(T)*$(c)-h*K(c),K(T),$(T)*K(c)+h*$(c)).normalize();a.push(G.x,G.y,G.z),l.push(y?0:1);let g=i+q*8+O,C=g+(O===7?-7:1);q&&n.push(g,C,C-8,g,C-8,g-8)}}}}let p=new io.BufferGeometry;p.setIndex(n),p.setAttribute("position",new io.Float32BufferAttribute(o,3)),p.setAttribute("normal",new io.Float32BufferAttribute(a,3)),p.setAttribute("dye",new io.Float32BufferAttribute(l,1));let m=new io.ShaderMaterial({uniforms:e.uniforms,side:io.DoubleSide,vertexShader:`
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
      }`}),f=new io.Mesh(p,m);e.scene.add(f),f.visible=!1;function u(){let y=t.target;if(f.visible=!!y&&t.end<0,!f.visible)return;let{x:d,z:r}=y,s=t.s.isCut(d,r);"level"in y||(y.level=s?.047:.397);let i=s?.047:.397;y.level=be(y.level,i,ae(t.dt*18));let q=t.reduced?0:1-S(.014,.31,t.clock-y.born);f.position.set(d,y.level+.043*q,r);let{camera:z}=t.lens,x=z.position.x-d,c=z.position.z-r,v=ae(He(x,c)*.051,0,s?.155:.337);f.rotation.set(v,Math.atan2(x,c),0,"YXZ"),f.scale.setScalar((1+.366*q)*(.55+.45*S(0,.338,y.dist||1)))}return u}import*as rt from"../vendor/three.module.min.js";var Ia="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",Ba=[[5520,.273,.8741407,.0247],[5524,.24,.826463,.0228],[5604,.078,.4800843,.0245],[5686,.938,.7963143,.0244],[5766,.119,.8099682,.0247],[6424,.52,.8930512,.0247],[6508,.881,.9133733,.0246],[6587,.117,.4160513,.0247],[6588,.127,.8036953,.0247],[6591,.311,.6623964,.0241],[6673,.556,.8278662,.0247],[6676,.8249,.9689,.0242],[6754,.3009,.4973,.0247],[6759,.6914,.1367,.0242],[6760,.357,.4757,.0229],[6835,.4624,.4352,.0229],[6837,.117,.96203,.0243],[6838,.2144,.9118,.0247],[6915,.0572,.5565,.0247],[6916,.868,.820216,.0232],[6917,.124,.9247482,.0241],[6918,.426,.70916,.0244],[6920,.741,.30932,.0236],[6921,.2839,.7401,.0247],[6996,.041,.4101,.0247],[6997,.8537,.129,.0242],[6998,.5837,.7749,.0242],[6999,.521,.641694,.023],[7e3,.789,.595866,.0239],[7001,.346,.433734,.0215],[7002,.314,.26184,.024],[7003,.173,.779692,.0238],[7004,.217,.858076,.0244],[7005,.317,.718548,.0244],[7006,.722,.66357,.0234],[7008,.2168,.9688,.0247]];var Aa="7O3s6NTQxtnDzNfvu8na5czY3/C7w7/wube6w8jL093V397qtrq4ssXE1eXM0ODoy8/S4rm4ubTN0eX4zdHK4r/G5/bJz9nmsrS00czKwc3J1fLlwsnL6b29vc/b4uft1Nnn+MbM0dfT1eLx09Xa8Nfg4u7Bv7q3xczQ8dbU2+68urXBycnDxM7Q4PPQ0s7Lys7b8cfN0+u8w83vra6yytbY1ObGxcfrx8TM4s7Q1cy7sqSpyMvMyLm4ve3P1Of6u8DJ9sXHwMXW3O72vr7EucnG0++2srDlzNDJ1NPTzsTR3OjKydDf8Nbg5/bP2uf2xcnX98/TzbDEztPJztDR3MvIy/TKx8rqusDG5tbX2vLR1t3fzNXh89vf4OvY3eXxvMHL4c3VxafS0dbuxc7Q6MrL0OvY2t/31tnn8MTLzOrc4uTx4+Tv++Dk4bK7ub3vt7DD57KursW0us3ypKC66aakudazs8Xzr7C026unu+OqoKfBub3b5qq0w9+pscPzs6ym37u2rLuxs83grrCrq6ao0eyio7rrrKenu7u8v9W1utn1wr/E6ru9v/C5vtPwsK6xzrS2qrGtrrrXs7S1x7Gzudq1t8TQtqu01LOsp8y1r8Pop66916avr8urp6HOqqqou6Opo8isqKTCs7O9rrCu1O2sstfrsLbK8bW1vduys77qsLC937SyxfSzr7PatLnE1bS4v7Gtp67ctaymu6mopNa5tqy2trzR3Kyzuuy0vMPNvcrc7qqsstevpKTfsK2y57W0zPOxsLjVtLLS9aittMy0trzlur7L3cDK3PLJx8/jsay33rW/zuGjp7DiqqbD8bWqud2qrrG6tba42sLH1Ou9v8jtxsnI4s3R2O3S1+PrrbbQ97SpufOysq7UsbOyuqagrtuno6O9qKjSw6+vvdynpLjyr7TD86OntO2korfem6Ku46ipqN26sdPdp6mq0ainq7Sno7bjqKKpzqirvvCvsLnrsbW64ra1y+evrrjnn6Slo5mYo6+tp5uiqqSdrKyuv+G1uOL4rLLM8LGxxvOoq8Ttp6a99pqfsuyXl5yunJ+gxaSgnceop8PipJ7D26Giw+imo6PSpqC9+Kilw/K1s6zLtrvA1a20wumorbXQtLLM67Cys8aqpJuZqJm99qWbouCelpHVoaGewq2vruKutLLmtbe71rzAyNupoq/msqGiz6mhkaytpa2/r6615K+0vtuurb7ttLS4ybW4vrXAw8zVs7S88bG5xuOppqrbl5masaGWo72ooafUp6Wy6LOzu+G7xdLkusTS6r7Axt/Hw8PVy9HX76qvsNSop6jIq6m78LCpp8CmpKeypZy4tKCfoYywra3Nr6y/7rGrrdqloKrSrK22w6irzvO5t7Gorq3J3aOknpykp6W9q6i61bG0y+itrtDspqijq6qmoa6hobzGqaWfnqKiqOOanJyknJmj1qahxfCiqL7vqauutrO2xdC5uMTqraytpq6sy+eko7LalI2OjZydlp+emaDKp6aqq6aclZagob7voqGw5aWkmcSwrazNsrC56bW1sb61vcjYp6660KyosdyqqdTfnaDD8aGZkpqpnabqoZuStqmmn7myusDNtLzF4LvD2vK/yNPVsrDJ7K+gqeWspabWq6OUlrGzsZy0uM3msLW/6rG0vtq4w9Twt7u9zKenqc2pq7O8pazC65qVoNmnoZ/Mo6Wh3qmmqt2tq6Kptrm+wbfE1eyuuMPmvbu649XT2NSus7jEo6e42KChqMWkpKG2qqbG7Kerts2kpcTysKzT9Kapx+akn8PmqJ+t3aOjoKikpKbIqKeuv6yx1vOmpL/nqa/P9Kuuweausbnhpqip5p+fpcijnKHYpp216Kafqtevq8Dhnp617J6ivvKoqbndqairxauuwfKzsKe4sLG6za2qq8Smq7jZpaWqpaWesM+noqXJpJqs7aCc2PCroK/nqaOZsaOan96npZynsKCVtK6zy+qqrrbJt8DS2aakpq+jnZ7Cppuv8J+YtfGcnKbSp52hxZ+Tjq6wsKudsbLD76yvudi3usPYt7jL8bGnueymo6jGsqunrrCvssaysLjDub/HybS+z+yyv8/juL3Q9q2uxuuppajbpampoKSot9ijoq7UpqOky62lodK4trXWtrnD27G4wdittsflqK2+6svS3/HV1NzirrDH5qGepKygp8bnnqbD7aSkvuutqabGpp2kwauko8ygn67dn6Smn62suNKmp6arp6Sr26mprsyqqsnXqKityaSrweWpo63ntrbC4Kmrte2mqqnApaaosaapsc6qpaO5ranC7JyfqdCgoZ2uuLbK8Le4xdevsMbhqqi25qust/GzsbfZsLK60aeorM6qqs7jnp2XpZ+ZqqqrqcTtqqKkzaenoaedoKXQnKOkzLm0t+mtt8XmsbTA17W31fWooprDqaiYwZyanNGgmZSboJmQj6OencGpoaLQsLG14rC2ye6mqq/MrK+96qKqwduop6u6pqCp3a2rrMKys7jas7nW57C4x+TDytfcu8rZ6qqywOeknp/LqJ6o3KqfnrWrqMPpp63I9amortOrra3NqKm43q2vvOa4xt3vqq+/5qioteXDy9n22+Ts9Lm6tsWssdDso6SmvKSjwvCqqcHppaTE9qCdoLChmY+OoZ6YpaegnrypqLbWrbC+6LW00uylo6Wpsa/M8KuupqSkn7zopKCcmaOil56ur8HjqaO88a2rrd2oqKyoq6vO9KGmstqhoKnlpqO59a+yxNy0sKikoqGquqmirLCrqanXtrna96ytsMeooqG3pqa026SmvvCoorHpqKqz0JqdnK2ipr7epKaow6iqwt+0trTMr6+327W42vijqr/fp6TA8ayoqMCanZ6vl5igv6acnsipp6W2paTEvKiky+60sbzksa+z36OgsO+gnaDKqKKeobCxwd+pqKe2rrO54aqvu+Kvs7/0t7vBzbrC1++wtr3mo5in56ufm7+toZmqrqeiv7Cxtbm2tbnWp6isrKqqtdqus7vbsLHQ47Cxv+S5usDpx87Q59ja2+a/vMjBurjZ8rKvuNKlnKK7pqehsaSiorWlornepqGXm62mqcukoqi7pqu96q+0w+y4vtz2r6+646enq+evqrjWpZ+bvpqbqcyTjJPRp5yZsK+mxa2rqMrrqqPJ6aKisOWhoa7HnZufxKimsNijo6ivsrK2xqasxOmioLLYsqzP7Kexv9Wlo8Ttq6vL9KSjtNesq67MrauiqKWnoaakqrjQoqGotaSioLespbjmtK2t1Kilobyvr8Xwq6q3taakq861sL7kop+Yn5uZsMmTk6Pfq6mt9KqrytiqqsrPr6ynqrKqr+Oso6bgoKCo2qqmoKu3t8PPurrE5KyxwOWtqrbnu7jI87G1zdW8wMu1qqqy1Kajo82upp+mrKSj3amhpN6wsLztuMHM1bS3ye20t8Hosa6u3LOppuatqZWosrm9q73E1Ozd4urovsTd+rOwweqxs7foq6W88aukpaqppbzUqaGVs7Ksv+ahn8nznJ6256mzyOCys7jmqqqv0K2qor+io67YpKGamqWfl6CfoqnkmJWdvq6isemnqLa+r6rY+KysvuKrpqSnnpuao52ZlbSlnKTZsa6/3KeqyeSiot3mpqejoaOitueipaXDrKqz366ux+upqqm2qaqoy7K1utyyttnwrqq7zaeoy/Kemazto6Gs6aeeq+OimpeTp6Chx66otOipqbvksrC44LOwstKopq/hop+oyqOequaoq7vsoKCs07OsrdmzqbDosautw6ensNKpqa/MtrzS7rK3wNasq7LhtbS877WxvfGnorHlqq/H5KanqZOwqKvErqqlx6qlpNSmparkq6yxvba8wbS7yN3xs7rG2q+uvu6pnK/vp6Odo7O9y7TN0N7y5ejw+Le4s6mxqp+xrKmgtq+wv8Cpra+5rbLP46+steSkqbjunqGx0pigqd2ipqvJoaKhxqyvr9qppKm2oqOesaSduuulpLvkoJ2286yiyPWvpsXwpqWiwKiruOanpKjXq6ypzKShr7+dm6HOpp6esbK00+Ovs7O8q7PO9pudqs6hnJutnJWJnq2qpbWinKHbr6mpzaKqxuOoo6apt77Z7bS5x+a1tMfxpqutwaanqsGooarNnJGc0Z2dkaKjoZm0oKChrausteG2uMbqraaq3qujrbycnrLtoqWq1aWjqNWmo6farKijpqilseirq7jFsKqx6Kaqr82ssb7aube81LGzssC1tbnns6603aiiqc+xp5eZr6S37q6qp96lpK7gpaSnx6amvuuutsjWv8vb3LO0ueevsbnlp6GjvaagoL2tq6fHw8jM58LFyd2ruMvgmZ6r4pyelruvrdDlssDi5qqywOO0trjcp6278p2kq+Smpr/voZ2ctJ2horyqqp+Zpqau0KSiosGeocXooaau2qqqu6awr8juqKOu5KqhyOicnJ2mqaCbwaObpNWinpvTpaCg5KqpzvauqLDiraOc6qyque2amrXnnJi166Cbm8Gdn5+oqKTJ76eosLqlqcTwt7PY96u0xdOwsNPup6etra6rrc+vqrjqqKW77qGdmrGpoLXZpqO356KnuNu6v931srCwuaikpaKjm5Oym5uaxp+fnKOopajZpaS47aKfv+6tpMS0raajz66pqeCpp6zYtLzC3rvF2uyxsrG8srG02qyioMeyp6HKraer0qyprdKwq6jYrq6z1K6vve6rtMHhtLrK8LvB1Oq0tMHgsKmkq6ynpcadl6Ljo6eoxMC+xOHLzdTPqLC43aapsdGjpLPVsK7B3qqyvtewuMzzrK214q+tsruuqanDuLC8qp+fs+Cdoda/rKWYpbCwuuK0s9/2qaWqya+ysLK5wNjxrKy1taKgm6unqaWvm56bsKqgmZeZlrnxp5+huKadru+hnLDjopmdvKypsfOpqKamn6Ogr6OhrdGooqGeqKjI6aensOCmo6bZn52q37Cvtt6uqKXmoaSy0p+hn7iutLjgqqust7q4usGkpKe/oJmguaihvPCysanZt7/W7KqvuOOgm67nqKGhya+os+ihmp/apqKi2K2rsMylqrriqqesu7CuppWtqsbwsbG1073G2PC7vMzUs7PC56Oho7itpK3hrJ+k66acos2npabLtbWzvrvC0O+7vb/tsbjB4LK1wee2udLssrC/0rOtt/GpoJq9o5+awbK+yvKxrLrd1NjTybu90uqutdPqqa+79KuursumqazXn6aiuqqrqrqxs7bHpqity7OvyuqnqJ/elZjLyZ+ass6zssjos7C63a+ywfG9v8fYra6y2rO0xOenssLdp6m65a2vs7+sq8fgm5y09aObuO2vq6jFq6G76KSfobOutbrIpabA0qyssdWyss3YrLXV9KGkte+dnJbBo52es56Zpt6spJqhrq2kl6ikr+qfnZqorK/I7rK4ws6xssPzqafQ9K6pte2qprvxtrG06a6sq7Srr7O7nJ6516iglq2wpMzDpaCbrq2qvPOyt77apKm436OouuWtrLDMsbK137S6weWxtMDfqKuv5Kqov+ubkpm2qJyaw6ylnMKlo6S0pqq117e9wdLBx8zWtLrGy7S0veCxrqi8r6qw2K+qp6W2r8Pms6qjmK+tpsewr6+qycfT5N3l8/e6uNP1rrHJ9K6ywuagnqO1m56mxqqmq9+yrKW7tLS7vKmsyOCwrqi2s7DM9amjxfShobDuqqW356akn72xrsLmrKu24Kqmo9e3ueTusbi7062y2fOsrrDWoqe01ZSXvuOdm56praaktaeloa+tsL/gq7PH7qmrtc6zt8HNrbO656Kqw7Ceoqq5pqTE4qummp+wp8HsqaKeoa2ln76jnrzpnJiTtJ+cmrCrrNDIs67T07Gsu/O3u7vjpaSjuqigrtaxranXpai02J+coZKgoaCjqJW37rCnnsWxsKXKsLG44bC0u9KkpbLbq6es3bOztM6vt7/hsay47qSjqdSlpKnVo5eey62gi6GdoKOUoaOw26utt9y2wtXwtr3T862zvuioqaa4p6Kq5qeflqGspJ/FsLDG87OssOGusK/et7nD577ByNvP0NvptLLA6KOjp6+vp8HloZi46aWhm6Clo73qpaSt6qOpyfGgqL/qsq6tsp+hv+Oeoa7Wo56pyKainpahnZeerKihwaein62lpMDXtbCzvLW4wMSvtbrusKqs06CXrfCXo7TnmZygra+uq8Gtssfspqq646isstChpsrzpKa91a6mpKKnpLDpq6XK9KSfpMisqqK/rbG20KqsseOpsLbHp6emzZiZq+aalbXwmpvL5qijrM+rpaK+s7K22aamqsWkoJmfp6Kerqenptecnbnwn5SVraCWkr+lnpOPraioobS3vt6ztLnXtbjG7rKzuNKys8Tcrqujo6ejqs2foaPYm5WWp6OZlMOqobnrn6CsyJydrMysrsbus7nA3qqyxNy3ubm2ramjo6ein8qnoabhoJ6f3aSosdKxtLnCuLrE2MDDyNbJzs/j3+Hfzq6sq62sqqixnZeamqqiko6nn6rjpKClwKiin7Cgpa7Qoq6736qottKjn9HyoKS20Z+hnJGpqa/bpJ6w16yjqdGoqNvvsa3F8Z+kr+yrsL3xq7Cw3a+sq6mknKjbmJOd0KaepMO0tsTjusDO2q23zO2nrL3op6eu5qigsO2knKPWpZ6evaijoNmoo6fRo6Knw66uw+Kjp6ixqrC946ipy/Cim5i4oZydq5mUkZeemp+3oKGr37a0ttWxsLTUopyp2KWgnaidmaPenJiz6ZyXsOSgl5jNpZuTi6ijo7WrpqjCtrS/4rzF0OC3wdbyrrPQ66ikm52inZrHnZuYnqKbsuqupae4pKvB5KOrtdqqqqjWtLjD562xz+evr7zgrKmtwp+bsN+dlJ2xp5yq7qKao9KmqbHIs7zE5rfAx9a7v8fp19rc7tjd6fC7vL66s7Tm36ukop6hn6fYpqG99qyvzvaopKnJqKmknqqu1/KqraienJucsp+hocmhoKOyqaqvw6ipyeSmqKnMsbHB5qqsr7uTlpW+op+p5qmouOWjoaC8p6Wi2qqon62vrK3Dt7PE77rB0uKtstbsrLK4vqiqteWrrqm4oJ+rxKullo+qpZ6tq67H86+70PKkpbvopaWjrqyzutuvuuHup6ustqOdo9afmJSkn52Xkp+Yo9yrpKeyurTf7bCvy/GtrMbsm5ee05eRnamYkpS8q6SOiK2epeOooKPRrK2x67S2ze+/wMXbvMXV6qWotdiZlaDOqp6j26aktu2gnaXBtbbB7LS5y+mwt9DyrK+51rvByNq5vsveqKSs46Wes/Cfla7nnJWRsaSjy7qoobLhs7G2v7zI3fC6xODot7nQ8sLGyera2tXMub3e8ainwt2opJyjpaq98LGswN23vcm8q7PX7Zycnrehn5app6Wy46CiusWjn6rboaS976mq0/Opr8/zrqrC76iurrizstP0m5mZvp2UkbCuqauoqKO316OfptSwstvlsbbR6a6zuvGqrrLerLG11aqsvvGnnp/CoZ6ap52aqtKtppy4tK7C5q2vutamrrvvr7bK8KurtuWxtr+7s7LG3KmqveWgobXhnpil5qOamMKhnZi+o56h27SvwOyurtPnnpqdsqKanKucko2KnJeJhZ+UpuumoJq+qqSjvqaqsOCtt8fLwMnY6bm3vdekoarknpWWu7KjobOqn5rQraeiw7a1tsq/xsnavL/C4Lm9vMuztL/RpKi24qGamMCakZjSn5Gh0qeZte2topiTq6egnLKyste9v8jkt8HS7bq+xea8vcTO4Obn3MLC2teyt9j0pqaz1rOzu8uytbvWtr7b8qWwx+abmZalmpadypqUo8ejnaPMpqLC76mkoqWpqbfNuLq90rG1u+WqrLbfoaSy1pyblpKloqGyo5vS3KiitfCurMPkr6m66bO1vNamq67epqOm2p2cnrqooZy/npqczpiVtuiend7Uram577Guq8+0tbrusbG03Lq91O68vse9qausza2knK6yrrCkpp+jt56XmMGpn57coJybx6eptumsrK+6sa+qzp+iobKelYiPpJGo55+UoMWhnsLzraytqra4v9m0uMzoq6/A4rWxrbauqaK/n5SQz6CSnPSpoJiapaKm1aChmpibna7Ds7TA3cfP3e62tK6irbLC8ZyToeOclpvjnZSa2qCYmtmvo6K1qaqgqqekory4usHduMXU8K+1xOyyr7fix7m24cvI4PKwrrG6s67N6q21xvGtr7zlqaeewLKxqrOsrrWyrKm43aKcqdOclqznnZas9KaYn+Cqo770qqmnxq6rqb6wr63IrKuyyaChnayrqb7rqqG55Jqgzfiem56zqqKrurKnpK6vrrzws66prqOjtfCdm6raop6Vpaegm6OmprbUr6rN3a2pttymp8LwoaSl4KSjoqawrqW3rbK47bOtteOlnZSbp6GXtbKn1/Kxqbv0n5+dua2oosiqrNDhp6inuqSim5+koJicnpOyqKeWjKKimpq/rKSv3bOus7y2vMjorrO08auqtNupoafUsqWu8qWgo92qoaDNqaGcrq6nruesq7fkrrG227G4xeK6u8LVqaeZpaSTpp+hlZ/bo5Sf4JmRluWonZyzq6ihtLSwr7KtrrTVur3R7bq8y+usrbrLqaan2cC2pbvR1uDuqq+8srq/0e2vsrXMqKaq07GvxOmxsszkt7a90rS51+6opqu1p6CayaGZkZCfmqTko5ySlqqnqs6vtcXmrLS4yLi+0/GtsL3dq6q22Kinw6CmnqXKq6Obt6+lpdeuprbvopufzKejqeGfnaGto6SjoJ6bq86doafar6qy1LKtw+mwtMLUrbK4waOnqt6koaPQo6KitJyboMSjnbXWlpiczZ2as/Orpq/Oo6Kv56CkrMioqrLYrqyysqSjsNCpop22o5eLiaSMsPKgj6/onJGp8aSiosa5wszZtbvF3LrDyOiup6vRpZycy6Cana+dm7PhrKais62sqMetrLHWsrKvvK21wuq3w9Lju8PT3qyqsOWkmaTurJyd0bamnuCun5itqailyKeop8yzs7XWvsHM4LrF1Om7vcfbpaOht6qnrdrHwb3S39zksrewnqyrrqzIo6KlvqioyO6ooZy6trDH6Kimpa6rr7XgpKS/9aqiqO6fmaPUnpaSt5yYjomnp9bIs7CsyLe5wdixttHzo6u60KGht+iio8bynZqdoqOgm9CppJWerKSww5ualJelnrvipKG78KObsuCdm5i9mpSi6qilosirpsTspKSloqqsrrSmqaq1q6m06Z2blaOamomQnZ3F8ZyYsuOlnbrxp5up4aqmqteqqK7Tpamstqimwt6rpLPzpJem7aGTqtihlpuumIyHipyYr8+sp5+UsbK1yrnD1ui0ur/dqJ+h4aWcl7SYl5ednpui3qqlrtqssrnWrrC6262ttuGyuMjctL7G1q6sr9+ooKfwo5S376GempCqoo+xqKuq1KqxusmusrzduMHP5rrCz++ssLveoqGgrKenpLCnnZSfuLWz3snDvqSys7zfqaWhtKehmamfncnop6qryq6rr8mko56aoaKmzaWZnMWnpq/RoJ2bsqqfocujo67XrrGzxq2z4Peqr67GrKmx5qObquWZmpaQl5aWp5ublqSqo57FrKyksLSzub2wrqu1n5u18qWenpWil7jypJOs25mMmb6ZmJWvoJup2amoqa6srLzcsa/C5qSlsdmclKflnJSbyaOdoquxrb3wrKLI4K2poaqloJGmoKO23qSkqdmloa7top2ZuqWimJqmm7Lgq6SorKGbu+isqKmpqayw27e/yL+3vcbLraipyp+Uq+6clZrKpZmt2aCeqNepqq3KsrnK8LS5x+uwttDbubmyn7GrteqfmaHflpWc25qVm72el5i/rqGVm6efloyoq66suMfd8LnH2fO2usXko6Wv36GYm7ugl5nCrJ6izcfDyerIytzytLLB6aunvOeyrbTVoZ/I9KqktNqmparsnaGm7qSgreSfmZ6+qKSfwKWer+qjnZ2no6XO8qSosNa5t97UtbfB6aumuOiimZSgmZifz5yZmJeiorLZrK264LzE4fS1uMTrq6y86aGfrs6in7DQpqHB8aeclp2elp/RoJqUn6egnp2ko6/jqKWp5be4z/alp8LyoqCcyqCZk5e1sLbGoaGgqKKeo7Sen6LkqaajxqKfqdqrn6nUnpuWt6KYlJOmnJWvrKKamKypopG3ucfWu8HI66ivuOausbfasK7X7aigmdahnJfKnpqm356VmcWpoJORs7Sw0bG6yN61vcvqs7TM5q+jq6qblqHompWm356cnMWalqHWp6Wpu6uir+CtpaK8qqu0zrW7y+62wNDurqmntKCOjJOakLXhrZan6a6mxfDKyNfjz93k7LXA0eqvudD0r62pmK2pqrSrqKXSpaDB6Z+Yr8iqo52ZpaGXnq+oreGopq3Vpqm836mop6mpqsnyr6+wvKOmn56vqp2doZuxv52TkZ2ulZrarqKw0LCuvvSxtrbas7vR8K+yxPKkpqq8oqS31KainLSkn5mhppySm5qTlaewp5/Lo5y38KCdtumqpaLnuLW6uKGfnKanoqTGtbTF3K6rxvKnobPKlpCSpKWcn9SpprHUq6Ou36CYofWdlomPoZio5KCVlrCurK6uvMTZ5rzE1vKzt7Plra+z5qClx+2po5rOqKSg1KGhppeioKGwq6Gan7O2udK2v8XhusTR67a91fediZ/jn5eb452gmcKnnZCkoaSfraGjqt2ysLnfuLS/5La5w+W2v8vjuLfH5pmBs/WlnK/QoYmZpq+sm4W2qc71z8nCo9Lc6vO8xdDwtLzB17ex0vWmpaa+op2TpK2nnq2porrgpp6t7qabqeqhoK7fpajA6KStvvGtrNnrpaintrCzvcGkoZ/Mo56cmqigse+om6bqnJWQnqWcmKSqpKPcsbPQ8rG1uNOtpKzdnqKgsZ6dnsOimrmjsJ7F2qOYq++dl6OVop6e16OdsvSenKjXr6qknK+0yeanqqXErKet0K2pqq+op6S3paaepaCcsuitpqvvsKa29aOelMWloKrkmJaZ3puSmteso6bWubWroLW/ytewvM/mrq286J2Ulp2ZmqzwoJ2YsKqlp9WrraujpqSmsKWeo9SxrrnstLO21MPM4+2yp6PQppuNjJ6Xjo+hlY2qpJ6apZ2eqeCmpbHStsHV2r3Dzbe0vcSuuMDP57Suxu6soabSmJCh4qOUqdipn52fta+jmMvKyavW1NrpuLzG56utra+zsr/Us6mpyqqlqtGpoqrnqqyu26mrweGjo6zNo6Gn5KmnqbisqsHrr6uqxqWlpbagp8Hpn56l36GfpturotTrpaSz3aKhoKWooqzmpaOg1aaioLetr7ferrK4zqalrd+im5qRqpiWpqyhodWtpqXHn6PC9aqeo9ikobPVrams0aynwee2tbrfq6ulsqWnuuqrp73xq6DA7ailrem1rLDesK6st7SyxtykoJ6zqp+YrKGWhnyfnqnfsJ6Vv7Suscqxt9Lur7rJ3qemnZagm5qsl5aox6ybjrOkpJ+MrrW17LO6ztuonajnp6yx2a66u8W5vMXcurWzyaudo8qmmJzPnpKRuqOdpueqrbbjqa+43rS3uMrG1e3uwMTU7LKkkc6wqZ+up56qwqOalKSfnazZoZyh1LCzt97X2ObazszY0q+mprSsoqzPraWz2qmusuC3tsXtqq2/3aGnxdGforzxrqWy5aykpc+po5Odopycz6ynpamfnp28oaGhrZSVlKehnKbQtLKq4bq2yuCzsL3IpKGp0qGinZCenJugpaeqwbO2xOWnpcXwn5Om1p+btvCon6vssK++8bK4ydixsKvDtLGrtKWjnJuwqqmxqp6jvqyop8GYlpWhpp2s6qSmwvCjnp24sK+53rOxrLasrqmirqex27Kpq8Oim5OgoJiy5qiipuauravmq660uqqpu9Cjnrbio5eUqaGVk7WopKjjpqiv3ri9wby9xdnkvcPQ6bK+zOqqtMDlsKulxqugq82wo67Yp5+n4qaipL6vrbjdsrS94Li9ye+9yd/uxtLduru3uMCyrc31ppiZ3aOUtuigm7XYn5mhwqGfnqW5vb/e19na78zPxaSuqpqbpqSgorGyuty0uMn0rbG66ayussedn7DlpKWcl7GposuzppihoJiczJqan6ysq6jTqKOz756buO6dnJq0pKXB76uqq9G4urjJucDL46230vGjprvkqKKbmKehnqudnKbqopykwqSbrdeenbnLpKGdurCxqdK6v8fJubvA5qyqss6qqbfMpaKiuqidtu+knafjqKCz8Kipq8umoajopaan1aeimqGwsKq3tbTW2K+wvu2ioK3QpaWx6qmjruCipqnaop2fzKenr+ylkpOYqZmYn6CXj5yinKfZqaais6yrpai0uNnpydPf28TR4um5xdnxrrK38qWhp9WlnrLnq6Ocp6Spv6Ohq7eXrLC+5Kasss6st8Xlt8HU6bKwyuysr7bLpJ2b06GVmM2dl4yjnJWOoLCurpazsr/mu8XP4tHg8PnBxc3on6Orz6elxfewqbXqub/E7ra7y+unp7jrqJ+p46qmm76qqKGsp6KnzaelrNihmarhoJ+cwK6qptOgnqjwp6Km4KmorOGysK61q6uur7Gyr7eytLa5rauv4aGWreqal6bhnJys5Z6erO6op56nqKaw66utrKevq7HSvcHR573AwMm1sKTAqaa66amhp+imoqXgpaGov6+prM2sq7DapqWjq6SfmqmglY++q6CYt7Wvw/WprLTYqau43qWntOCgn7HZn6CnxJSSlauclZOfnpehxqKVs/KgmJShn5mi0a2tx++2ubzUwMXM0cnP1/K4vMTEtLi90KutrOqil53dnpifxaygr+Gqp9a9sazJpbCvxum2vM3ps7zM5LCtseakm67Qnp6u6qGcnuGkmZvYoJqYuKyrqKy1tbfIvsDO6L7J59rM2+70yMnJ1qeuy/KvrsDcrKqlybe0st2tr7jTqKutwaajnpqeobTnpKSUjaytzO6tqq3aoJyatp6hp+WqorTfsaumtaqrtumiqbLKrrC72qmrxOKmoK3kurCl26uqyeusn6zxopycoqShocGtqqOjp6ilpK+zr7Cst9Ptqai88LKuueqzrK7srKew6aagwfOgnqjLp6Ws07KyttSurKa+qqyqw5yYmK2hm5/YoZqo5aipseCsrKvNrq204K2yzvWvrbbLq6edk56amaqgmZWml5eTt6OWoeSqpKLloqG406KgtcmtsbLSr7i+4MDP4OvE0eT4v8HM7rCtqLaknqfro6Sp6KCZnLiqn6PNurPRpLK5wKC0u8PCxtPn88TO4uS1pq6sppuTo5+Wjpyim5KTpZ+l66GcmZ2npKjksrG4yMbL4e7I2ufC2+fw8+Ln7/m8vcPasLG936mnnamzpajqsKy77qKkpbWvq7XkqqCpxbOuociys9DsqaSlyaaer+2hpbTroairvLKy0/Oss7W/qLLF5q2vr8+ipr/wp6OpxqSflqqkn6jepqmz7a2pseKyrsHirqnDx7K3wdCxvM/fqq28x66otO2opafFq6Kp262mnMOinbfxp6iw26Kmsdyur8jtpaWk37Cpu+2ooKLKpZ+ftKSgm8+inajUoZ+v4qejq8qtqqe0op2n5qyjnbujm6fKp56f5amfos+so6XmpqWo26ersN+qqrHWqamtta64xti/zNjru8TQ6rKwvem0rrDmpKixtKGjttydm6DWqKSozru3uuLCydrzvsPb3LzL5Oy2usTgrKKr5Kyrnbipn7XzqqatzqSpsreqrrXTrKu20K+6yue8zNnp0Njh4dLV4PLN1N3ttrS4262qr+aqqaOyo5qp5quknK6rqK/nrbDN6aKisLyppqTBpqS07aurqM+orKqpo6ant6mtudOvt8/rurrB0q2s28mnpJ/fsrS96KWdpOmkn7/zo5/C4rKvsqq5wMKyqbO8vK201u+srK/PusHHv6+t1uqun77aqJ2i2J6Yp+WpqLXor6+spqKpweSmq7TenaCesqGcrLmio6mst7C87q2owfCqpqTKoqGku6Ogm6KmoJmdoJifx5+YsPSlo6S1pKCToaultuuopqnqrKey3KOiqNCtr7fjsK254bu9wNu0wdPptsPb9r7B3PW2rcPnsrOzwaKmrreqsL65qaWr3rWyvOPGzt72xM/e67zG09izt7TapKCZl6KaoOGloanTrqum6LWv08WwuM21ssDa7LW+zee2xNLsx9Df9MXM2ujQ0M/z2t3Z4ba4vOKsrqzTrqvA6aCjrr+hoqS7oaWk4KCnvfGko7nuo5yi0KqquOC4uL7Ut8Lg96mutcqvra/KrbO74LKuqMaxqaClrqOl4qqho+WkpqjBo5+Sn7CyuMC4ur3IvcfY8a+7zuuvr8Djn52u5aSereGsrLLhp6CtraKcmuCZmZCzpaahra2xudKvsrbDo6aw4rCssNanprrioqKy56emq9eusrriqaWit5uctt+dkoqpp5+VkKifpL+in63mpqWp0q2rvuanqaarrau056uprtGspZ++sLO1vbu+xuHFztvnvcnm9bzByN/AwMXQsrLF6qSmreKts7nOrrK847Gxuey6vc7ow8vT4rbAzuKvusXmt7bK7a6npderoqXfsquryLa3tOGzs8C8t73I5sDI1ti+xdbrwsfP8MC+wOe2vdHtvLrF4sfI0PS1ubfns7i3ube2us2goa3nop+q26CfuuiXlJfEo5uWnqqkr+u2tMHDwcTN4rK0wOSxvNDvu7nB1Kqrw/SgnKnjpJq586GhmqCkpJyasa631rOwucKtuMvvrrG21LO3uOSut7bJp6HR+KmpsdmmrKfhrKqhnaWfnZaooKbMqqKj2a2trN6prLXovLi0qLS2tde8u73us7TJ8Kywze+wssTvtrK2wK+us8uppLPxoJqYoqKXptyfl6vqpaGq3qisyO+wtsDPsre93LS1tLmtrLrvrK2twLm/ye3Cw9HwxtHg8r3Axtq+t8TotbGutKyru9uln6TWsq6yz7e4xt2prrjfsbe2wLTB3/CorbfRpKq24KqpsMqspLLopZy35KyrrJuur7HesbK88MDI08u+zNbks7XJ78LH0+yup7HusbW45snMxeDX4+bxv8fa+L7E0uWwsbrvpqus2a2wyaWmp7HcoJuiyKijoZ+ysbHRtbK257Wys8Oopaywp6q6zbSjsuCooaLgpp2k2KSms+KgqKnCnaasyKKrttOvu8fqsrbG1KKkocClobTxoaS26KmuqLKtq7HTsLC41bWtnKysqqS1sayjxJqdrOigoaHRo6C327Ksv+63uND0u8DM4rCzw9+yubvWqqmjnberm6SrpJmQpqKe4aOemuGooa7oqaSgoqesssmussDltb3I2aywtdKmrKnesLK58aWquOSus73Jx9Li8bzDz/Kvscn3r6mrua6uqcOspL/tsK6357i70/asrbzlrK2sr7C0xNCwsb/iqKWv7aKjq+mqqbTfsqek46SgreWnq7feq6ar3auuttSywMvjucXS5LO+1uenp6WvqaOdt6mmqsW3tbPMwMztxbC5vuy4wNv1r7S50LO3wuWru+Lin6Omtqyqr9u1sbDesKzA8K+tsu2to6XbqJ6hzqaho8G0rKCnuKrX9rS0t9uwsL/erbGx1rG2veGzvtHorLK/3KSnoaGjorb1lpKs3aWiotuzr6q0rrS0q62xusmwrKKppqOgtbeqqsipo67lnKK29pifrduosLfXsLPE2rfB2tuusdDuqay/yqeemMWpnanRo52ksKqeqOqpn5m4raefu7Kwtu20tbS7rrO4zLO0uuCnqai0paKcs6iordOttL3bsbnH2LzH2uC0ucPipKSnuaOcoLqnn6nbp5+m2rS0qJywtrnGusHR57Szud6ys7HHoKCpzp+Yp+uem6DTqKOmu6+tpLGvrau1oZ+em7SwrMWxtLvdvsTQ58LM4fC7wc/Zqaix5Kqip+Ozq6OpysnEzMbN1dulp67Bq6zH4rC1tMO0s7nXtLnD3a2vwOClqMjprKeZoKCiwO6ln67hq6GfuKOdqeCioJ+npqG04LG3uvKywMnss7jB1KSmtdm0p6qpubK86quqsM+hoK/TnZ2w9aejq9mxrbTNsLCipayxwL2bnajYnZmr7qairNmsqbzusq/ex6qrsd2urMDxq6qrtZ2lr7+ll7PBppq+3J2cmMGmpsvsqZudraekrueppKXCraey5q2rqseusLPXqquyzayssNimpa7Qrae05bCmwOysq7LfrbbB5MPI1u3Ey9Tlt7nC46WlrNepoZ7HqZ+ez6WiodWvtsnju8DP5b7I3vLAxtbytLW/6LKtuuOjop+pqqOirqqoteGtrKjDo6y+6aSjr+GxsrjVwcLQ8bvD0PK1tbresK214LCwudeupKC3saypz7zAxOfCv8LtpaaswKuvvOCorLjft7vB37K6zPSut7rqrK62q6ObqdCpqLjwqaGSwqikpeCln5+/oqSquayru+K2tsXkq7PI552jt/Sgo8bxo5u95qagl8Cqoq7Yq6rB7a2puN6wqqu0n6GeyZ+btNahoabVnp+h6pycvu+goaOso6Kov7G01Oa6wMKqt7jF4aOmr82fm6DLn5SVnqKdnM+kmJCgraaWg7Srqu+uscLlqKu+7aivud2urqbGrqqmxKKgqOajpKXDnJ2bs6+uueiyt8XzqrG/3bvAydq+wMjtsLK2zqmmseqjoaPHpJ+h4qKkrN2lqLTbqKiprrnAy7a/y+HttMDIzauvv+ymoLDtqqmooaehnpyvrbXHsrK616Cmt9+pr7zhsrbK6re3sam1urzOsK2u1KmlteirpqbRq6Waoa2qqavFyNX009jd8L/E2fOtsLzesKurt66st+ekq6bTqaWcp6KamtutoKzvoaKunK2ppZqxsrO6tLbM6qqzw+2stcjqsK+/87q+we2vrKnhpaCer6inrtWlnrG0qKOnxaqnq823tdjqsLKuzJibqc6gmqnvpKOz56ikqtqtqKPEqLO63aOlrbG4vcTKub/C1a2rn6qgnKTipZ+q16OYsvaqn6vZp6WcjqOlqcemp67VsrrK6aaqscukpKrQqaGh1bSppbevo67vnZql56WosueytbfGsLe73LzC0u27wcrit7zC6Kmrt/KnpKPKpqaeuqejnrWmpKS1qq+68bKytMKss8forrPJ36iqst6pqbHmqqG496qqqsKzrbPBuLi98K6yueKqrbjTrL7Y9KqsueivpZvAsrCy3a+loa2pnqTpqaamyq6kveuvrayUxcXP2OXu8/DCyNPnsLOxsaWqsNizrLPmoaOu852gl5mpnZ6rrqOs4LSqrOG6vbm9ubi85rbG3M+jr7vHnqS2xZuYo+KxpZ7Drqqqz6Smn9Cvr6u2q6fD8K2putSqq6y9qKy977Wxyvapo67SqaO0766rst+trq/Bs7O4vrG8zuy2usnYsLS636eiopSto7vsr6Ww76ehvemqobDysqmvwJ6ltsyfqLjarq6x0LS90eupq7bQpqa776CYqNirp7OztK6y6qukpLu0tbret77D3bi7wt60u8Xbr7K+3q2uu8CoqabKpaWo4qWkt+CysbParrK457a5xvOwsbXcra6v2KyptOSnpqq4qqahv6Gbm62joKPGp6a04ba0tte1tMnws7jH4LO8xuW0t8bwtqy16q+qoKSooKXipaWs7KSlsPGrqbLqvbjE1cPJz8Xd5e3txcvn86SgpeKcn5mUmpaorKKdocGkpJ2hs62nxKusqqy4v83nwMjX6LrCzee9xMi8s7Lc9p6evvabmJnEo52r2KWjoaqsr6CfrbG72qerrbClprPfpKzQpaKkv/Wnn6LZsq+22LaxpLixsbCrqqWpzK6xw+uusK6vrKipvaOcsu+fm7jzp6Cu46ulmaaur66zsauzyrOxudG0v9rnp7C01bu3y+y6uMTxraS18ZiTrt+hnZOdn5upu6+zvuu/wMnjwsnR4r/Cwty0s7fVs7Oyu6uotvCgnaHSo5ee8KursOWwr7jowMvn17W4uM62uLzcsbG57K2tsdOxqaO0s6yv6bKrtOSinZ+8pqSo1KOfmLKyra7buri3nrfC1+y0vMTTwsHK5rewqN6tn5q3r6u66LKtp6e1uL3atrKxv7m3t9PR2NvJzs3P6bOwzfSgpL3QqJ268KSjpbOrpqDPrqCq2bm+wdStusrgscPQ9Kqpq62hopyhtq+36amcxeWcnKfgn6Omr6Gfo7yytKyTqrvT8q61ytiosLjoq6qz46WjqdmmoZ26oaKkrp+issyssb7ctrrAqpqSnNqjp52hopqMj6SezvatoKLlqZ6w7KumnZ6rqqbarbSzxLvBy6S1vNfzs7i2p7e117Oyp6/ooJie2aukobWeoKKyoZ+186mkqNSytbfXwczW6b7E1/O2ubbktrfM6Kurrc2vpq3po56e0Z2Vk7qpoZKRr6ufq7e4vcW4vMTgt7y727W1vuemo6Pmr5+45LGnoKKvsK7Rpam236Sjrt+pqL3usK+ww77I2Oa7xMnlv8DJ07y3vvSuqKrkrKGx36iioMGxuM7Zs7W707jAzeq+vMDox8ja6760r5+jrK/Frauy3LWxseWmnqXSrqa35bGts9+zssvdtcPT7a6ztNCttMTyl5miy6SauqSnnq/rn56t5ZydmZOin5mfqqWhtaq1z+urrrLXsbS0tLOoy/WnoK7fq6iel6aoqqSkpLXWtLrI1bC0vsmYlazlnpmpmqCc0bmon6ypq6Sm4qqvueisqKvNrrCuybG7yt6vtrfcq7CzzKCjxeyjoKzirKy66KipwO2hnJawpp6cwqKVo9mpoaDEtLOqvr7EzNeusbXSpaOv8Kmnte+ooa/mpaW00qujpd+toqXhq6GVjqWjoJ+rrrfktrzC162yu9CoqcLtqZ2w9aOcnJyina7ZrqupsbW2xt63wc7trrCxzLG5yey7u73RuLm73LCx3eqsrLDYpaOmx62jpcyppLTQsrPH5rG4xdS+xtLox8ra9cjP4PLBwcf1t7vC5K2rvNG4vb7KsbXG8K2yyO+mq63IqbPJ7rOzr66qqKSrnp6n2pqgvvGmq73ZrqC26qaus66nrLzxpZugrqmbq+qlorHYqqu0zrGw1PW4sL/3raux0LGqp8SrrbPFp6eqxqyqwPCfoKS5nqKv4JaakZeYpbvso6DM7bKuwu6ysbLKqrC73K+zwNupqqanrKujyZ6ep96cna3qq6etxquosOyupbLDoJqn3qGZma+ro5iipaWpw7W+z/K1s8HvsrS/5amosOarpavdpKbB5qypsuC8vMqurrCov62uwO6pqamyubvE2LjA2uinrr7Hqqy11KWhpt2im6DQoJ2l1qiqr9K7vsjGvsLM1LG1tOSys73wsKytyrKutOCvrLbgnpyfo5ycsOKxsLHSq6Ws0a6praK3t7SZvsfU4crY5vTKz+Hwz93g9rnB1eq4tbnEs7jC4bvF4vauusbZrrHF66mquOCmnpuorainxK+otO6qoqPDqqymqaSiqOGxr7PVsqy25qijs+ahoKfeqamwyK2yvMG0tr7arrbF656ordOzrrHfqp6p1pyitOino9DwnKKitqGaoMKlpbvvqKa55bK4xNe+wL/UtLvQ6K60wPG4sLDKtKymu6aiuOSfpLvloaW77aanttytq6zNsayjrqujpZuhmKriqJ+r656jscqpsL/ZsLHI4aympLylpK3ZoZ+br5+focmrqaa0ub/T47S3w+WvtdLusrjB77izuemysrbppqeoraaosdWnoqTUoJuXl5uVkbOkoajPuLzN4brD0bi3xOTRr62w4K2mqr+poaLiqaShyKqjsdKysrKts7XC5aihtO+on6vnt7m6tLrI1NG3v8fh0tLb+dfg6/WzuMDlp6y32bizuuK8xNPpsbSxvqyroammpKa4qaGq27Cnnqmxrqy7sK+52KeruOSbnKfaoJ6d0Kqloa2ysq/kpaapzK2vueWvt8DMpaimqaadhpestdzhm4zV9piXtsyfjr7woKCdt6iqqK+ws8bnt72/4LXBys+qtbC9r7C23cDA0u+4utjvsK2iqKqlrcasqLPhpazP7ainvO22sLrWqqSkwaOhruijprHmsKqx6qmnqNioprP0sa+47qmmwuymop+3pqOizqWimJGlpKjMsbe5y7/G1fWyvs3rtbvH5q6rtO6npaXDq6Wiv7CloMinpZ6rpaKeyqCal7CooqGgpqWn3bizrbm7vcnsv8bX8bK6zPKuqqu+pqKp5aOdm9Krp6SnuLfAw7K0xuGoqK7Vp6Sry7Oyv+izwOLZsrCxu8nL0ezN1tzoq7XK8KSuxfOsrrPuqrCzzKurs9Kurqq/pqOfx6qkreuloJudnZqVmqqiwOidmqfgoaGt7aepqsqtq6++srS/0ra91umwusboqrGxtKWho8Kdn6mRo6697p+ip86kmbzyq6iovaqiipG5uLuhvMDU6rK+xum9yOLmoam14La0wuerqKi3tLjB3qanqrOlqK7hrquy1qmns9urscmtsLDa5bGttu6vqa3dsrG/4ba1x9e3tLvktq+qya2rprapqKzIqaWhlKSin6OppqXAs7e+7LW5u9S5vsDPwcbP4L3AyeapqqmiqZ+Vt6ajnKmjm5zjqJ+Xyaqir+SjnqHMqKar2KmireyxsbTYsLXAy7i+ztu2ucnhpqe06aWmteqnpajdpqWs67S8zO6wtsTkrLPB8aWorsWqrrbkqKKx67Kwqcm8wbnQ09jY26+3x+epp7vvnpmevqupttavrK2vsbne9KSouNGhoKPWoJ+25Z6anLmflbi+oqDC8LWyoZm0tbrcrqyyzq6xwNS6wtHovcDQ8KSaruuZkbTom4u45KKcuPConY+tpZ6boaaqssOwtb/VucDI4bS5x9ivrquztbfQ5KOkvfajn67WpKWjtqusr8WpqqiurKyuw6uvvdueoaPIpp+m26ystLWro6/uo6em46OmsNG2t8TkpqWsu7Kwq6uqqanWqaKk3q6sr6+oq7votb/M3bS60+yyutDttLO66rK0wum1tbTBqauyzqeflJehmJzVm5OSs6SesO2koKzoqaair6+0wummpqznrau047OzwNu2vMbmtbrF0KinrKGgnbLNpKOnx6qlpNy0tLrlsbjQx7O3weyvs8LooqKgsKGgoq+ypKrcrKifs9XSyu+3wNPzqqqjyKSgp8isqq27uL3D0aqwwu2epcXgnKOt26KfrOuinci0paOaurO12PPCxMnRt7i32re8xt2goZnasbOuqqmmquKgmqDVo6G75pOTz/ampp+ptLa627Szvsqvu83mtL7O5q6usMCrpZmpp5Gk7q2qvfSxrM35q6u/1KKjqsepqarZpqq01bO6wM+ysrjAtLTI66Sit+6koKTWrq205Kalq8yrr7HDqainvKigoLWqop63op+dwqanqcaysL/osLfB5rW4xda4wNrsrq+55rOxs8y0srPPsrW83a2or96qo6PRqJ6MlZ2Zm8ilpKjmsa6w5ra1u9W4usPorrS71qmwvOusrbTJrLLG8LK1v9Omr9Xto52z4a6joNm5sbLgsbG73LawsNS3vsnaq7K/26GirN6noqO7q6SfttDI1+7Q0dHftbjD0Kyvv/S2r6yttbS61KqosuWbnqPIqaSi3aOire2toLHco6eVl6Wq1cSvtsDSucHa68TM3/SxuNX0q7bI76SZq+2iqKfdnaCgy6CZnaijoKXIrK6swL3G0tu+y9jps8TZ9a+2vM+uq7jXoJi18ZOVvOafn6rgr7KswK2prs2xra2vramw6K2vuNulqarPsLCx2rC2xvSnrLrkra2yvK2tvuWurcrerKyoqrCvrteqp6OvpKSw1qmpwO6tsrbPtre72L3BzOK6xM7vt7e3tKektuiqp7DnpaSfr6urstmko7PspJ2l4qmfqPCjoKfWqqCZx7Gwr+C1tb/gsbnJ36qzvuGhqaWwp6mm0qOgwPetrbPKqarI1aKgveipoZmusrGrtq6uvO+urLXtvL7C0rO0z+6pp67Hrqa656youvbOz9j12OHj9LG5zOmqs8HvtrrL4qyvr6SlrMvvqaCz2qGemJaroZqrsa+y26ysreCnr7bPuMPP5rG4stGztcDYrbfU9ZSanbyYkI+kn52iwqChmZSpqKaotbvG6LO9x9zEydTpuMC/5MLExuK0tMLep6y54aanvPaamJuvpqOjnayvpq68wNPrsrbM7quoqbuurq/Fp6m256muw/Kyt8Poo66z3qalpb6gnKmspJ+r0KWdoMajo6/mpaScsKerwu6qqbPwrrfI47S7xuS/xN72s7SwzKumo7eiqKnKoKOozp2dm8Ken6ndp6XA9aSfqdWYkZbFoJiSp6mkoay1vMbvt7zH7LrAztqoq7Dcram746unp8apoKzns6u246iowO2uqqWpsKylqquqtMqnpa3Qr66uvrGzudeztcHKrqvW9qmqt96pqbXnvbi+yNPW2PWrrsTqpLCwyaiuzOufn63Zn5yi56WdptOnpZygq6vB7KqvvOGqq6/CtbvN8aiepuiinpevparK9aGcubyomKLSnJix5aeppqmppaSysrnJ1bfA0+6vtcTms7LU95ydpsuzt7HNs7XM9Kmts9ejp6bCrKmxzq6tstGuq6OpuLm6r7SzwuSrqMPzrqyp0LC0vuuurrjRsrvR2aettt2io6TEnZifwpyXpNykn6/wqaCh37Gvt+axtMv1qa3a8rS6xuqytbbEsrO11ra4tMuzsbzxqKSjo6Ofj6OjmJ/TsKyz566sp7aio6Swmpyw0pmSremwrcrDurq/0sXQ3vC5wNXxnpm18qGWl52emqXMpaKlqaacmtyzs7fTtbe44bGxsritrq/CsK6/7LCss+mxs77isamt2KmlqdWprLHOqq+/58TKyM/CxNb2pqWm2Z6lqMWip6WooqPM8qadlJSjn5+zsK271bSzu8KvtcvwsLC3wbOtt/Glr7ren5mgz6GUo9KwrKnMtrSnl6u0yvOvsMHjtLjL8rnAydW9vt70sLXD8LCrrOGfp6i7pKGgya2mqMusp7zqsrG0v7W1yLm2tcvqr7C62q2vvumsqK7htbKs3Kqtut+nqrDjuLq+zbS5weCrrrLRsK215Z+Xk5qfmKrno6Gj0qqtweyipKXKsra13K+wt9OjoazNqKW14LCssMy5u8HXqaas356cpuykmqTkqZyTkqurucOvsMnqoaWmua2rsNavqZy0tLHFtrq2xuu5xNDfsLPC5KGovemZk5bBnpaNiaCZjpS0rK7Zs7O72K2yttKtsMDopKKq0rqxv823usTurqWlyaymrcmvrK7JrrCwzKaosay7vcPj0dLn86mqrsKtrtLsoqSopqikn6asrra2rq3H8rWxwvKxttDenZ+/s6mnxsmooaLXmpeTlZmam9OpnJuytrK77a23wt+ksLfmsrW/37W1waOvrL3ksKe92LGmsdOopaWyq6iou6ShsvCjp6WosLC83ra3tt23wM72tba94rK2zuqhoqO8p6eZqa6yw/Cws7jPsrO11bOzsMe0t9HXqK2vzLS0sL2xrK3rr62y0Kqnn62vsLzNrrC52aWmsN60ub/SoZ608amryfKmpKfJqaKs5b7BzeOqr8Pvp6Ws2KWdnMqnn5nDqau446Cop8WrsbjWurbC67CyutyztLzrr7W9uqWuw+uakpq4opqXoZyVjZGompTKsK6lnK6xx/SytLzQrLjH56u1zfC0tMGxuLGp57SrrO2sqb3urKyu2q2tqs+ip7nWw8PU88vNwM+wt8rMsbS706+ytMeys7/RusPd7rO+0+myuL7qp6fD9JyUj5mspaK/raKr7KKmoLCvq7/rtK6zw6etyvKkq7O/n6Km0K6rtvOss8jasq/H8quvud2poqKhrKu93KmmqMCdmqDZnp2cvKepp8CussbwtbbA3K+3w9SwrrLpr6jO4aKgyvGqrdH4rK6/4qytsMmpqrvkqa262qut0fGlqr7xqq277rSwyvCkpKjMtbe54K+569etsLTArq+zyqmoqMKgnanIpKGo3Kioq9Owtr/Ut77L3rq+2PWcl5CqnJ+m2a6ttMi0u8Peu77J7rzBzu+3uMnqp6Gdpqejko2gm6rlnZiZoaWdmaGdk5G+l5Sez6SfmqSpqcryrbG26bm/zNi+wM7vuLSqo7Kjxeqkop2upKenq6eqqMqho6fItrOyw8zI1vbG2ePutrrO8bzD0um+wdn2vcDI2rW91+6usLzor7G+4KWltvOWmZaonJyWrKeoq9q6u7jYsLjP4qyxvvGtrLXuo6ax16+pp96qpqrdq6ervaiqp7yioKCgqqijv62m4PKtqLjfnp6u5aalop2npKfJsLG70bG52PCnp77irKfL862qrrOppaOUqaarr6qppqGtqq/Trqqr6KqouPC1t7XRr6+zvbS6xuCzuMforrK7yra1tdC0uMOxr7LV6ququeujoqbUqJ+d7Kqbr+qqrMbpqqmmk7e6w9myt8PJqKvA76qotuqopay+tbrF6rS83t+3urXjurfH6KehqdWmnajUpZqZu62opLGkoJ+8pJ6j2Kans+6jqLzto6i54bO1uLG3wNHuuL3R5qyqpMmjnJ/Ao5+Skaektu6uq6y/s6/A9Ly82fW5tbvT1uLm8cTP4Pa3vNHurKqnx7mxqc+0sL7prLC+3ravq66sp6KsnKKoyKeuueGqrbneusDe7bC1wKOtrqvOpJ/GrbKov+2uqKvCp6SlwauvvNWwtbbVs7K2wKSh0PSzs7G5sbTI7Kymtd2tsL7mqK6mq7S4us2utNDsqK/A26ippKqtr6u/ra/B4rCysLC4u8Xaqq2wu7q7zc+6vsjqrq3H8qeot9ysqrbDsK7G06yutt2jobPXr62517OvxuOloqCroJq98qKjqtKvoK/frKWSk6WjrM+vsLC0xszZ8KqxwOSampbCm5qguKikqOioq62rqZ+ZsKSalLWknqjdpJWi1q2mmZqvqZyKraqt4LC0t9ytssbxpqi13q2trL+srrjVs7S+266tsNOopqzXoqCgtKacmLOqoabLsq24x7m3z/XIytryzNHW6t/m6O3AxdPaubvR6amqweKkoZyanJus4q6spcm0rqWXu8PF2rO1s9azucjbp6my6KuqteaxsrLOsKqv67WuzfWqqqndpqKt2qekq9Oqra7XpqGfxaGcpeyjnp25r6qglLKy1+eusLXEr7Gws6mts8Sxu8jfuLjT76yrs92qqKavrq2vtqqozu2kp6vSub3g7q+1wNKzuMXruby+y7C1udOyr7XBsqjE56iorMampLjyoJul46Sdmte0r6zsrqiu3qusrtSuqazdqqaftaWhnqumpsPzt7m53czU5PK+xMrwpqSqw5+WmZ+kop66pZ2lpqSjzc6ppKfWpp2gwaCboqurn67srKWr3aeop7qxuL/RtrnC2Kuqseeopai4qKeluKurrtW1sbXvsbCqxZyZma6YmZ/bq56n7a2qqtyzrKiowczY8cTL2vTDw9Dqsbasuaqmo72sr6yunZagvaKasuqpqq3KuLzB2b3I4dW/wr7zsrjS9qiqssOpqKnapaGglaGbos2uq6S2sq6tyq2rrbOosMDJra+83J2guOygmLT4mpWduqaioLWrs930rLO63q21weqpqtP2tLa22KemuuGlpcrsrqyz0Kuvveewr62jrq+856+yvdu7vsPct7m94bGvt+uusLLbpqeox6ypu+CnpK71pqSozKWcmtmim77trKilxamooJ6rsK6qvsPJ47a4vuOusLzcrK63562tp9e5v9qnvLnD2LCywu+kmZi4oJaRh5+Yk5+iosv1sKqnyLKtqc6fm6Xnq6Kr6a6rqb+uts3srrbJ5LW70/GxqbHEn52m46yomZ6gl6vjrqvLwbqwx/CmoKTHnJyl2Kmin8mmpKfMpainxK+2xvS6v8rfuKy76qGfsNenoZ60qKWenKypsO+vr8TvsK2x0rC2vcO1wenjraifq7Csr9aimKPPo56coaSly+ydn6XNp6iira2usc25s930rrPM8aKituilpaXHpaKer6mgmqWrrbXdpqqwv7W0veOytNrzpbG8zainy/CsprS8rKawsaqwy96rr6acury/17W22/exsdPusq+97a2qstyto6LMq66v0aasvPCurq/goqGy5qeoq9Klm6jRpJSWl6ygteyppqKvtrrF38TI1fK3v8fVr7TH8KijpLWppq7gqKWkrKqipreqorjjn5md4pqUosucmaLDqaXD7q6usbuytcHjtrS+6rKwvOatqqe+qa2svK6z1eCurKjApaay36efreitqJiSo52p3qimteyzsrDTqaXA952bob+em6DApaCzzqmurr6rr7jhwsLL6NPX2uSzr6fGpqGp5aynt9S+vNzsqay3vqepptuhoK/qqKHVwaWevfSup6zQq6Cn16uiusmlpq3DnaWp2KKlsNSkps/2nqGo2Z6el6mtqJmto6G456ilqtCxs7atrbbR7bCyvsyztMjtq67D3aKms9Wjp6qlsK6loqqr0PWppqWsvcTZ9LG1v+eopq3Lp6OkxbCvvOWopaKtr6uqwq2yu9Oxv+C2rqiw7bCnpeKrparJqZ2hm7atqayupLvhrbC/8Ki2x+yxvMbmt7u13bCux/OmpKGgmpin0Z+coMGdnJSzppuSo6KHldmhnZbNpJ+8+J6Vmsyspp2dt7vJ47a7wuCtr8LsqKWmyqikp8iusMy6qKir0qelqN6ro7zxt6jM9qigwa2opqq4qa68166yvNmhqLPkqam116ejm6Crq62uq63D4rOtzuDS3ePvs7W92Le4xPnBzOPLvsLd6bWzz+Wio7vwm6Kq6rGir7GtpKnErqygqLe4q7q3tdL2rq6mqp+jtOyXnJyetLPI7qOjsdGqpqm5qqeo0aOetN6xsMbnoaamyaWpruajp6mxtLrg96aprbikqMrnp6SeqK2nop2ztbGysrS3v6yuuNSowNTkr6+wyK+xrJ+qrMLsqqqpvaqkv/SytsvsoqmovKaoyN6ln5q4q6Obt6ylscyrp7rkoaCpuauopsmwusjzsrjO3LG0ud+mpqK2pKGcsJicosCoo6fEn5ufsKyov+Oxss/tp63F8aOau+KlnZektrG33MHE1Oy4ub3Mo6Ow1qeurrKuqqi5raqz7aahpu6ppaTasrKrsL2/zLKvq7zooJug5KukmaiutcXhqrG/5bOz2fizs8fpqaG97qamoqewptTWy9Xi7bfAyea4v8nsxsrS6rrCze6yr77kpZy216iipMGup523raWkxa6opLGstsfprK603aOlru+dmJvDpqey3rO20cW9wMLKqaepx6CgoLuinpaprKmfq6ijlsmppK3eqaurxK2lv+CqqNLxqKKrvbKxvt6wr6eTt7zI1bi60/S1tc/po6SuurOsxPatqbHZsrKwr7C2yO6rrKzIqq62r7GqtKukn6Cropy13aSkuOqqpbXktLPB5aOms+utqbLtsK6z17i1uMq3tbe/rKWiwZeVmraVkpOnn5yjzqqaquSusLHEr7bn2q2yutSysqWmq6K157eysci/vcDkrbCz2KCfmaGhnq3opqChwqalvPCipaWirKehsre7vdi2s8van5aUu6CclZesn52ts7rJ666zzOy2tLPHrqqoya6hx/WqpJ+jwcXIzdzj7fDCx9Hvs73h46eyxe+srrPMrbS8zrCtveOtsbSbqKPY65+gtteysbrfn6LD8Zueq9KurbLGqafG9KOmr9CvvNTJvb/H37S71vOtrsfvq6eo56Wjsd6ioKrnqqOo3q2rxO+cnKS0nZ+ct6WkpLO1wez5q6690cDC2vGusc/vrLC727Cry++yrbe3pqKdmbKzxuqzs7i/s7nQ8Kuuvt6opaO3sKqvzq6pvuqwtMPyqq/C8KurscCioqnJp6iqv6qqyO6moKLft7W746elrducobDjoZ+vt6Wg1++1rrXyqamw17O3xeDCy9Tct7TB66yvueSpra/IsLK657GyweGnpLDSpaiv4K6kqcSrqazNo6Wdp7KtqsesrMbrtr3I3KOnoKCjnrvvsqey3a2osuinoL3UsK/S8qiopKyinJ66naCo2amysOjBw7uuvb++1Z6en7efoKrep6SlvrGusc+usLbRsLS96K+u4velnMftr6qn06OgpLifnJearq/C4KOlrsekrLXXrrS/w7a8s6WtrdLoqKrD7aWrtuyjoqGanpyp2ZiSr/KjocLsmJebrqaortCopaPDsr3Q8q+zwti1ttverK7U8q60tLy1sKetpqO43qimq9u0t8zpq6686bavx9Wvqa7qs6+tv7Gzut+yusnwq7PD66+yr8mur8LxnJ+ct56dn6GjnpeQsa6w27asw/aqprTrpaex3aunwe+rp6vWq6elv7OzqqSwt7urvcC+uLS2va6rsLvkpKWsxa+svuKkqKrKrKvN8q+xzPW4u9TbsKmz5aimoK61r7TfwsrX7661xOeipLj2mp+pyaqhqM6yo7XrrrG8xK6vs8Csq7XOtLC90qSen66rsLXl2t3n7a+sw+Ooqrfuoae4866oq9Susrvmq7G906qsvaulpajZpqOpv6KpxPiup6/UtLvV5K62yuqqq7XPsLXJ5quus/Gmp7TOp52eoKWirbalp6Tbqqemt6Ckue6clavdopyRm6qkmJ6joZ6msK+3yMLFxrq0tq+xsbbE3K6ytbyqrbnQqrC0vKurs96mra++qqqvyaWopLGvrM3sq6rE9bCuuuyvrrDArbC/2a2xvtypqKStr62kpqmjsN+mnpWGp57JyLGiqtCwsKvZsLLE8q21zO+ts7fFqqrBxqqlor+1sK3is7bG562vrrywt77MpaCm2ayu3fOfnqfEpqiywKirq7e5xs+9sL7VsqeqteulqKK4rqqo8ry+xPWwr6nErK+w3aKjo6uxq6HJqqWknJufqMGjnqK9u77K3LnA1Ouyu8XWxMK96MnT1uu1t8bws7C1xKqmtM2ss7bkrKzS9qWnsuKln5yZpqG/2qSosbyqo6znsLPP9bm8vKa3ws7bu77FzLC31e2ioqGrpqO68KqmrM2rorbqrbDK7LCwwuqemZSamprD76KhnLCtqrS9r73U5bS5v8Wwqr/zoavY962yr9mtrayipJ3H5p6Zr+WoorrqnJqz7Kuxxtyxs77jr7CxsrK2tKukprTmr6y016yquuSwrqWepKOw5qKeos6lnpamoJjMpaOYjMupppywtq2r3bSxvfC6w9PcusHX4bOwpqmspJi1sq7D6ailu/GyrsDwqKa58aWgqdqtqMvto5ylyaCaob2joqHRtb7R76qzy96kpKXRoZ+bpqSjn9qtrbfZr66otammqc2krb3osLO7w7Grw/KfnaTHoqOqx8PM5O2uts7hq7jC9bu7uunJzt32tbXEtKqpt9Wuqq3NpKKbqq2ppKyjpLjrrqeluq6rscmnqsDvsrnG5Li/yOm1vsG4sbrE5rKw2fWno7XTpam06qKgqNmiorHqo56WmKSlp7ugn9TvpqOpvaqpoaqqqMLpqauqoLS+0eOvs975qa217Zmspa2uqqPSoZ/S8Z+hqNSfnaPRq6eeoaOnud2nqq2oubzN7KiltNauscHpq6yorrCtp9Omm5e7ppyWr6ylve6koKXLl5mn5qerwOqooqbYqqDBq7Oso5K8wszlr7a1x8HI1uuwqrDHnZu/76KdmcGjqs3qpqq/8KamqcmmoaCzpqOspqenrtCsqLDcsLTD7LW6vty3v8/woqCotKijp8Kpnp/QpaKt3qioysqlqa/fp6qwzrKws8qtrbXqpaa23aqksOizub3Ts7/e66mxq621u7/P3Ons9LG22/OsrLu3qKTL7qqluu2vq5qnsKK54aektt2qp6zDs7bB1K+71/Kns7u+sa6pt6etvemrqarJpqGWnaehtO6ioqLIoaDK8p6boMOinqHLpJ3C4Kylp8yuraqqtLXJ9K66xumsuLvLpa6zwqyprcCtrKqopaDPzKSho7Gqq7Hdsay0x7O2trWxu8rptcTh9Lu9vbuwtNLxqq2/5aOqrdCtrKbMqKax5KuhnKWlpKLQrq2sza2pzPOrsNL0q7TF2Kmmo62xq7jmrqirsrK1xOqvtbvwpqm46KOjsbekoaLRpqCcr52lqrulqb3xp6y50KmsrNCjpqa0rKfY6rSxv+O1s7fjr7PA5rKwwOypoZGeo56XmqSgnteqqqzgrqyuvLe7y+26v8jwtL3Tta6t0/OrqJ7PrKyz37K2vui1trrEy83b99Pa6fa4u8jqsrDR7K+tyuS0sLPSrbG75a6mo6OorMD2r7PB4LawtOqtu9nxqK3I8LSstOyppa7Ypaay36Sfmp6oqbDMpqmrw6Gfq9Oinp6ZqaSw062mqOCysM/3q62vv7K2xM2yvcbsu8HN3qqor9ienZuXrafE2a2ozvGpqaWrsLm37by/wLK0u8DRsrnc8q6ytsTGw9PwrbO/2aWinpugnpzCsrCsyrS2z+ewsbzzm5ql1aKilqapp6/dtrzDz7q8yt2nqrjarKKgrKyiodyup57Us7W886etwOmsn6Xbnp2746qklqaqq6/erKuy36+zwuWrsb3Uq6u76aamrc6rpbLno5y7866puvG0tLzStbK50a2mseKjnpqypqWi16asruG9vc3itLrD7be70O+uscLep6Cy9a6qoLGoqKzTuLvD58vFuLjW2uTRwb/Aybu6uOatrq3JsK+tvLS0uNywtMPdrbjB6KyxxvKrqazbq7C54quvsrarqMXprqKetLGmqNOlprLWsqqq3rS9yO6qqrnvqKi66auuut6rpqnBqKfB9rGuyeywt9Hnp6uz7KWpsuqko6jEq6idoLCj3PWtsbO4rrK33q21zPOttbzSs7zAz6241eq2s7nIt7HO8KypqdGhmqTnqqSgybu2uufAxNvnp6mmzZiXmayanJi+qKel07C0s+C8v8PQuLzE2KmirO6gobnioqGs2Ketp8+xssrttLPK452emY+ppbfjpaaouqmprd6rscfrsLbK6aWqt+6gmKTmoJ6duaakp6qjqK/ksbG94ba2tcC5tb/hqqemnqWnr+GvtcTdtr3L77m7wtO2urrIq6mjoqSgl8GrpqnRqaC27Li3tMa1tcnp0tzp+MDI3+6tsK+tnZ2nw6qmqsyus6/atLnD7qqttu6gq8ztpqarsaemrMmssrzatbu/1qm2yKWjp8HtqKqz1q2tyeutsLbKr6+tsLzE2fWxvM/voKGw16uor9CpqaCgrrTY7rCwsaSsr7bhq6XA66Wl0/SsnMnmsbGqrLa5v92ttMrYqrDC2qqy0fKnq7HLsK+qsra1sLmrq7Plrq2vsLKwqsWyusHjq6qdmbOxut2jmarkp6Ot1Kiiyei1utD3sLLI9Lu9yvSwrL/wqqDC3Z2ans2poKCzsrS1zLi7yNmtr8fAqai37KijpcyusLbsrbG63rG2xfCpoZ2opp6WkKibp6qkpLbjpqWmyK6nqtS0t8ztt7/Wz7OyseKtrKfOqqy48a+zwvW+wsDQqKiimaaem7efoaq7o5+pwqWfuvS2q6bAycnb8Nja3te3usHkp6+2z5+luOioqLvtra27866zrt6ysrC9qaypsK61t9KjoqrMqq241J+jqKKko8zQqaXB7KmouOSoqLDXqavC9KinuuXByMvdrbK925qmtdqmpqvNpKWiwKmmqsGqq7nRoqvM+aqnv+qrpqmfo53E7q6yva2xr7jTrLPT8qKnq7+nstL0qanE66+ko9irr7jop6ysvrC3wNSwt7zsqLG426KloammpKDFqJ+16rCnpc2ppqzVq6ahtLa4udaytMjst7awzK2iotuhpK7mnp+ozLWztca1vczluMLZ9qisttiuoqC0pqiq5rWxl4G0s7Gkqauz16ynq8ino6/Ps6uao6+rs9yoqK3SuL3N8bi8vtq4usSssK+z7LCzt+Gwp6/lt7nA6KepsLigl5OkoZah4Z6YnNyrqLrlta2s0MrL2PfP2NvysbK42q6zwfGop7TgpKes4LSxxvWyrbPBrLSuy6msvOStrLnfr6+/5ra0wN6upbO+pafP7KKf1+ysqLP1rrG1tbCyxua3ucPVwMPEr6Wmt7emp77Lqqi35rGqvuatoqe8rK2ks6ampqyprL/TrqfH9Jucmayoo5qtrrPA5aqyuMmvsbrGtb3K46+psuCtpKvosa6nrri9xeu6w9bqsrW/5KGirNynqKvWsKy98aCel6Kim67yoJik6J+dse6vqbTVtra+p6ipo7GgnKLYn5qavauoq960tbvyt7q94bO7yOaxsrnZraKw5aWbwd+uqqjDu7/O477B1OS1sK2ppaGhuKqmrNumqKLCqK6q2LK6vuO5wdPurrCsy6yqwuqtnpjCt66pyra4zeSos7XFl56mvqGeqsiioMTvrKimprKvwe+1sbLJyca8ua+ppKSjn5+2p6Sdo62psce0sbnVsrLN86WstsakqrSynJudwqShk8SqnrTwsqqqtqOZr+uwq7XTr6234KqrtNOutcLZtr3D4be41uaxqKG9r6vB5q6mxO+mo7Lxp6Ofqq6ryuuvr73ir7Lg3q+pqK2go6W1oqKjyK6twuKpsazHsrXD8bOxtditsKrAsay66bKxstqqra7Lp6enz7O41fGsqKivpqOepqmfp+iqpqrYpKCr5aaenbadm5m7pKKfzK6yvt2qr7/tpqepxqefo9Wmn5zBpqGfpqunpNuxsbzrrqiqv7Cey/CinKnSoJuUqLKxr6a5vcXSucHh7aitvOmlorPmoqCk16SkqdmlqbTjtr3Q36Gls9Gjnpy5nZWRrKOZk6Som5Sjq6rI56Kpye+uuNXDp6ex36qmpKC7vsHVzNDJ5tvZ6ua0r9btn5mpyaKdkp6sraXCr7fH6ry9v8ypp7jllp2w3ZSRp+Cjnpu8pZ2av6Kco9erqb3vrKqmsZ+tusqrs83opquy3Le20darq67ApqOr4qWjo8SmorvipaOkpqmnwfCenbbPpKSpqKeoq7ivrMDgq66xuqqopMCppqbTpqq27aOkwOqpobPoqqGeqa2vra2prsbnpKWqz62psdWpp8bmram83q2nseqoqZ+nrqbJ66ukstqtpqDOqKWaq6uordK4ucjktrq+17CyssmoqLfXq6m176WhxOqfm8frq6KUj6yfvNOuqJiYsKOn1qafmKmnoKfLt7C/7qm0xeigoaCsqajN9qqowdirqq7VqKedsq6uqb2jop+4qKa88KCbk5yknLLxo52Ula+nr9i2vOD4q6+u0K6xyOqtrbDWs7O85b6+0fDX2eLlrazP6qakmaiopbXbqqvW9Z6pv+ixtLvPr6PVpKKS0siqns/2pqKr3aCeqt+emqG8oJ2graqsueapp8LtsK2kv7Kuo6aspNT2op6x55+jte2inqLLqKOas6mrvterq8/0q6ensKaosb6in6Crp6ejxKyvtMeqpbr2qKWiy6Cly9uinJWdsKels7S2wdqussXio6yqvau0yu2prLbNqKfS+KmtvfGpq6O8paW+56GhpsetramftLCzv6ulw+q0r6Giubq04ay30vKytLrbqKzG6KOin6mpp67ZoZ6hvq2knqSxpqOrrqWj0KymnrCdnKzznZ6n4LGryPOrrbLJn6qz5qShtdWtpJ3Co6W4x6KlstOsp6Kip6Ct2KipvPCipKq+qZ/E7KShuuWtrr7curzCu7/Ez+Cwr7a4ra2xxLKyscvAw9r2ztPa3qusrcOioaS1pquxxaKq2/KkqLXmoaiy46SgkpKel+fvppOSn5+amrKgnaHNoKGo0a2ut96sr6/Tsa3RvLyz4vOsqr7Oq6KbvaOkxuqdoLzZoJ6euaOgueKqqq+6sqy0y7iyycOsqanTpKWnp6is1emopbrynZuq0qeloKSfo73hoJ+cpa6pvNuzr6W7tbrY6aqqwvCrsLXIsLLD46Kdqtimp7PWp6iltqmnnq2fobrWqauqtK2xwPGsra+/r6rV26eku7WvsNPzrrPO5KapqL+ho67Np6Or16inq9ajpaWktKzT7q+w1O2dmqPemqHA8KqepsimpaXMpaWmuqCbm5yinKOqpaSiramkq9Cenpq2p6jF7qiju/GppbPVrqve7qqgtLGnn8HHt7PH38DK1uW9xNTvt8HX9amrveCvqaGbztPb4Nbg4tezstLmra2qs7e5z8iwssjrrKrH5J+an6WkmqueopqcwKahn7qfmZSglZikyamuvd+tr7/brrfT17e6xry4sNHwqKfI86elo6eqqKTDnqCo0K+qvd6pqKKnsq22uK6pt9yqqK7gq6q5ta2isemjpqWZqabQtKegxPKiorTIp6irsbKwt8Kqqam6q6iz47ezsLOwq7TsqbPZ9Z2fsMSenpSYoZiUpqOkucqlpKuysau556uurbOoqbfppq3j2KesyvKmprGzoaq6vrG23O2yuMXAqqy3x6+wrLyqs9Hwp6mwva+40quwstHwqqmy8Kaprbuoo6C/pqieqq2mvt+kobqnqaHR5ausv+WkoLnxnZ6r2J6eq7aio7jmqKC15KmkoJuwqcvFqaSzpq2qs+y2t7ezsbK87a2vtcuno6HGr6G06b622e/AvrTHuLXe47q3zfi4tsvwsLSvr7K2r7empaGfoaCkzJ2XjJGZmpmsqKfQ86ekvOK1sbzorrKymaKqveGyr9D2rKy30bSwts2vrLPKopuUq6OivtmlpKCjqLTi1Kay3/aqp8PzqqXHw6mt1+2lp+H3sKfFwaunrayimJCgpJi58K+92e6ytLjjq7HL9K2zvNipoqCsq6aWnqmjutKfoqyupp3I3qOalqOcoMfppa6/76mrq76sp83nrKPE36aowqSiq9Xpqpyhn6ChvcWsrK7Msri+27K5yfSlprLTsKnY66+06vKlq+PYp6W316ixvsqkqKmrrq213ainzfCoo67Ts6qZp66qvuafoaOprKy25KOgt+uhn6S0pZyfmaqnlJKooK3RraKYoaigtdelo6bYr6ez666pp9Whn7b2np2s1KKfwNm/uMyn1tjf5Li73fGsr8bjs7O+8amqptqoq7vUoqWhyaKixdyhpaCqo6Pc2KaenKybnKnRop6w7KyqyPmqqLvvqqqz16qknKG1sa+vsa++1aipu+mbm6filJSw456Wm62moJ+Zpp+YmKymq9minaOso6auxLCroaWllcb2ppmz2bCn0fGosdLxlp7D8qSkqb+1stDhqqeloK6svpucotiso5iWnKKjrcWloaK8pKTN8qmloaeqrb70oaK04aSYmpannpyqqpiz4aKaoqOmo6CerKqvv7Cxud+sqr7rsKu8wbK24sGsrtnnpqOkt62oqaapq8Trqqqsr7a4weCzsrrIs6+2yKus2/WgnqngmJm40aaim5+rq8rlqam04LCp1OetqaGmtaK94qWin6GmocD1pqTD66Wen6OqoZawqqbV4aGbrdmrn5qbuL7k7dLa8vqutLi8rLTM3KyyxOOwsLHJqqetz6SsrLepqL3jrq2qpKymy+udoLfYmpm07quop7G2sLfLqaS+w6Ofm7aknZa6pqSlwLew4PO2ttTwp6jA8p6jxuebl5+1paPCraqbuMimnpmeo5qvzaWfopeopM6ymJSBs6qfruCorcrxmqewwKCftNKfp67Am6jn+rOtrLuvnY2gpKDb1Z+Top2qpaq2pKCl6KeinLqimrDsqqaknJ+nzeqdnbC+opubnqmnp+KkpbfmqKOnvrGwveiysK+9s7DG86qq26yorsypqqm91K6swOi3ur/SqK3E57a2u722u8PUwMHm6LCy2eiorMm7pKjK9p+jn6yhoLfOqKKZkq2spr6ztsSfu66rnK6fvM2fotr1qKS98auqvumpqL/XrKqrnaqSsNulnYyaq5+oxLetopzj6fDowMDB1aervvCloqjKra+43rG0tbmysKesqqqkvKywvOmiqrbVoqPN76+trc64uL3WtrOvtKqnpp2pnb/OpJ654pqhr8ilqLP1trW+57W2yLq2t7vTp6Kaq56cwuyppKjUqaGly6Ku4feXnMDkmrbO4ZWSkIqwopm+sqqx7rO+zbOtqZqQopiEnp2WvMCjquimsLbu1K6wx/Wfn8zrl5m486ShnqKmnZPMqKmfs6Oforimnpqgq6LGo6Camr2trKG5rrCzzrWx2PCyrrbJqaO+7Kmcss6poZWoq6iaoKelyKGyrbDet73L36+vw/S1tcztvsDc2LvP1bu3udvZs7K706Omx+Olpb/aq6uvtq2rv++qqJWfsam52ri42OWzu+nmrq7Ny6OlnKirp5y9qKWYkKGi4bClmLOippCTlbSoveLNy+n62eHez8TI7/mzr66iqaCWoq2qwui1sayxtbLO16qwuuywutvyq667yqysuNe+wLzbvMHA4bKwsq+1ssHPtavR87Suvemno7DjsbHA8K2wo7qztc3uqKrV8LOtzcKxqL3HubTFyKmk1fWiss7rnJ+imqmnt+ynk7bws6CexrCtqc65ud36xM7IrKSgutCklZWmpcDt16quwOCurMG8pKba6aGmteSrqbDooZ+u06mrq7qoqtbptLW+47i06/OuqbW1ravK7bi1tsK3uMnzrq3P4bm2qqetocTdqJmlsbq5uqytqaS2qam45bq54Pi3vtb3tb3i+bm+4um1sM2ytLSxwry5tberra60s7i83LGxyfOxreHzsK7Lzbmq5Oa2v+HOucLTsaywsauws9LktrSuobi1v96lprbpp5bU5rOz7viyqr6mwb/A0+Lq7eTY2+nkvrrN4r23vNHOw+f2xL3C0dHU6vjJ0Nvnyc/Y29HY4+7N0e74xcrV5MvJzevMydf0y8fg9dHQ0s/KycTfxsK1t8PBzPPKy8POua7D1b2yxOrLvNru0MfQ8c7T2vq0ssbbytPf7sjI1a/Kx7me6PDu6sXDt8S5ubHf0tHe3NbdxtmzvOH2ubfM+NLc3+fO6ff5wMHAncXEz7jW0tzhx8HT5LGyw+S6trepzMzp9MbF18DW0O32zcnc8c3G1OvJz9Xbur3K0c/M2MrZ1O/0x7C5tM/V57vT2O3evcHe+tDMx87Q0NHhzM/a7c3Py93AvM3hydTltMbN8NzW1erjwb24w9fX2PXHx9r6ysnVvcK9573b3uTf1NriydDZ6evGzNTZ0dvr99zg7PnJ0uHQxcnd9dff4a25t62oytDe6N/j5t0=";import*as yo from"../vendor/three.module.min.js";var Ro=ft(824913),dn=ft(732409),Ea=4.5,fs=(t,e=3)=>new yo.Float32BufferAttribute(t,e);function Oo({veil:t=!1,coarse:e=!1,tips:o=!1,hairs:n=!1,loose:a=!1,down:l=!1,hand:p=!1,light:m=!1,inPlay:f=!1,middle:u=!1,foundation:y=null}={}){let d=C=>y?Array.from(y.getAttribute(C).array):[],r=d("position"),s=d("normal"),i=d("info"),q=y?Array.from(y.index.array):[],z=e?0:p?1.944:a?.684:o?.559:Ea,x=t?5:p?7:a?l?10:6:o?7:u?6:e||m?5:f?6:8,c=t?u?6:9:p?21:a?l?21:11:o?9:u?11:e?6:m?29:f?34:92,v=p?11.17:a?4.12:o?4.36:18.7,b=-z*Ee,O=!o&&!a&&!e,T=a&&!p,h=O?.462:T?.397:.381,L=O?.618:T?.668:.651,w=O?.771:T?.827:.849,G=(C,H,R,W,U,V,F)=>{let D=b*(O&&!n?We(1,C):C)+Pe*R,M=$(D),Q=-K(D),te=$(H),X=K(H),se=e?0:h,A=e?1:L,ie=e?1:w,ue=(se+A*te)*W,re=ie*X*W;r.push(M*ue+Q*re,C,Q*ue-M*re);let _=b*(X*((ie-A*A/ie)*te-se*A/ie))/v,E=Mt(1-U*U)/Mt(1+_*_);s.push(E*(te*M+X*Q*A/ie),U||E*_,E*(te*Q-X*M*A/ie)),i.push(V,F,0,R)};if(n)if(l&&a){let C=ft(770417);for(let H=0;H<229;H++){let R=r.length/3,W=H%2,U=C(0,Ee),V=C(-1.243,1.243),F=C(.364,.983),D=C(.018,.071),M=H>=137,Q=M?26:31,te=H%7===1,X=M?C(.037,.134):te?C(.234,.459):C(.048,.263),se=H%4<2?1:-1,A=M?se>0?.958:.042:C(-.002,.998-X),ie=M?C(.14,.496):C(.111,te?.351:.518),ue=C(-2.1,2.1),re=C(1.37,2.945)*Ee;for(let _=0;_<=Q;_++){let E=_/Q,J=K(E*Pe),oe=K(re*E+U),le=J*(oe*D+.034*$(re*1.67*E+U)),fe=ue+V*(E*(M?.574:.21)+le),we=A+(M?se:1)*X*E+le*.054,Le=(M?.894:.978)+ie*(M?E:J)+le,xe=M?.841-.484*E:.568+.294*J;G(we,fe,W,Le,0,F*xe,K(U)),i[i.length-1]=2+W,_&&q.push(R+_-1,R+_)}}for(let H of[-1,1])for(let R=0;R<15;R++){let W=R*2.39996+H*.491,U=C(.333,.928),V=W+C(-1.461,1.461),F=C(-2.41,2.415),D=C(.103,.392),M=C(.257,.412),Q=.391*C(.459,1.116),te=C(0,Ee);for(let X=0;X<10;X++){let se=r.length/3,A=12,ie=X===0,ue=C(.062,.172),re=C(.352,.995),_=C(0,Ee),E=C(-.985,.875),J=C(.51,.975)*.105,oe=C(-.182,.182)+W,le=U+C(-.115,.076),fe=ie?Q*1.513:Q*C(.738,1.242),we=C(1.955,3.431)*Ee;for(let Le=0;Le<=A;Le++){let xe=Le/A,Se=K(xe*Pe),Ve=V+F*xe,ye=xe*(1.75-xe),Z=J*Se*(.571*K(we*xe+_)+.513*K(25*xe+te)+.51*$(9*xe+te)),N=ye*D+.153*Se*K(8*xe+te)+Z,k=H>0?1:0,P=le*$(oe)+N*$(Ve)+Z+xe*ue*$(_+xe*2),me=k+H*(xe*(M+fe)-M+.047*Se*K(8*xe+te)+Z)*.159,ce=le*K(oe)+N*K(Ve)-Z*.834+xe*ue*K(_+xe*2);r.push(P,me,ce),s.push($(Ve)*xe,H*(1-xe),K(Ve)*xe),i.push(re*(.591+.497*Se)*(1-.336*xe),E,0,4),Le&&q.push(se+Le-1,se+Le)}}}}else if(!o&&!a){let C=ft(u?314717:l?871647:195277),H=u?m?6:14:m?19:l?126:f?32:108;for(let U=0;U<H;U++){let V=U%2,F=U<H*.149,D=U>H*(u?.724:.703),M=r.length/3,Q=C(0,Ee),te=C(-1.743,1.743),X=D?C(.011,.096):C(.031,.128),se=F?C(.852,.933):C(.023,.957),A=F?1-se+(l?.009:.013):D?We(1-se,C(.058,u?.2197:f?.127:.195)):We(1-se,C(.041,u?.173:f?.088:.147)),ie=l?D?C(.062,.199):C(.095,.444):D?C(.059,.289):C(.238,u?1.183:f?.866:.944),ue=C(.4,2.7),re=C(f?1.114:2.3,f?2.211:3.8)*Ee,_=u?6:l?D?23:16:f?m?4:D?10:6:28;for(let E=0;E<=_;E++){let J=E/_,oe=se+A*J,le=K(J*Pe),fe=X*le*(f?.392:1.149),we=.938+ie*le+.071*K(J*7+Q)+fe*($(J*re+Q)+.38*$(J*re*1.716+Q)),Le=te+(D?J*.753:le*(.24*$(J*ue*Pe+Q)+fe*1.63*$(J*re+Q)));G(oe,Le,V,we,0,.157+le*.825,K(Q)),i[i.length-2]=1.194*fe*(K(J*re+Q)+.532*K(J*29+Q)),E&&q.push(M+E-1,M+E)}}if(l){let U=ft(714886);for(let V=0;V<16;V++){let F=V*2.39996,D=U(.189,.846),M=F+U(-1.36,1.36),Q=U(-2.56,1.59),te=U(.164,.509),X=U(.768,1.02)*1.189,se=U(0,Ee),A=U(-.728,.584),ie=U(.034,.096),ue=U(9,20);for(let re=0;re<7;re++){let _=r.length/3,E=13,J=U(0,Ee),oe=re===0,le=U(.086,.207),fe=F+U(-.236,.236),we=D+U(-.096,.163),Le=U(.086,.247),xe=U(.056,.124),Se=X*(oe?1.322:U(.633,1.171)),Ve=ae(A+U(-.546,.646),-.974,.977),ye=U(.447,.914);for(let Z=0;Z<=E;Z++){let N=Z/E,k=N*(1.827-N),P=K(N*Pe),me=M+Q*N,ce=J+N*ue,j=P*(ie*K(N*23+se)+xe*$(ce)+.022*$(2*ce+J)),I=k*te+.143*P*K(N*8+se)+j,ee=$(fe)*we+$(me)*I+N*le*$(J+N*2.66)+j,Y=K(fe)*we+K(me)*I+N*le*K(J+N*2.66)-j*.757;r.push(ee,1,Y),s.push($(me)*N,1-N,K(me)*N),i.push(ye*(.762+.376*P-.411*N),Ve,N*(Le+Se)-Le+j,0),Z&&q.push(_+Z-1,_+Z)}}}for(let V=3;V<i.length;V+=4)i[V]+=2}let R=u?2:m?6:l?0:f?11:74,W=f?6:21;for(let U=0;U<R;U++){let V=C(0,Ee),F=C(.041,.89),D=C(.718,1.45),M=$(V)*F,Q=K(V)*F,te=V+C(-1.06,1.06),X=C(0,Ee),se=C(-2.72,1.95),A=r.length/3,ie=C(1.9,3.23)*Ee;for(let ue=0;ue<=W;ue++){let re=ue/W,_=K(re*Pe),E=re*se+te,J=_*(.078*K(re*ie+X)+.04*$(re*28+X)),oe=re*(.463*D+.268*_)+J;r.push(M+$(E)*oe,1,Q+K(E)*oe),s.push($(E)*re,1-re,K(E)*re),i.push((.458+.441*_)*(1-.575*re),K(X),-.167+re*D+_*.392+J,0),ue&&q.push(A+ue-1,A+ue)}}}else{let C=f&&a&&!p,H=p?55:a?21:46;for(let R=0;R<H;R++){let W=R%2,U=R<H*.293,V=R>H*.67,F=r.length/3,D=Ro(0,Ee),M=Ro(-1.738,1.738),Q=Ro(.126,V?.421:o?.536:p?.691:.517),te=U?Ro(.72,.98):Ro(.021,.872),X=U?1-te+(o?Ro(.033,.102):Ro(.026,.083)):V?We(1.01-te,Ro(.169,.359)):We(a&&!p?1.036-te:2,Ro(.092,.259)),se=C?4:p?9:a?7:11;for(let A=0;A<=se;A++){let ie=C?Qt(A*7/se)/7:A/se,ue=te+X*ie,re=K(ie*Pe),_=.994+Q*re+.058*K(ie*9+D)+.031*K(ie*16+D*.67),E=M+(V?ie*.348:.332*K(ie*4+D)+.189*K(8.3*ie+D));G(ue,E,W,_,0,.14+re*.86,K(D)),A&&q.push(F+A-1,F+A)}}if(o){let R=ft(372656);for(let W=0;W<30;W++){let U=r.length/3,V=W*2.39996+R(-.53,.53),F=R(.037,.216),D=R(.226,.519),M=R(0,Ee),Q=R(.24,.747),te=R(-.57,.57),X=R(-.8,.59);for(let se=0;se<=7;se++){let A=se/7,ie=K(A*Pe),ue=.051*K(M+12*A),re=F+(D-F)*A+ie*ue,_=.874+Q*ie+.11*K(M+A*12)+ue,E=V+te*A+ie*(.11*$(13*A+M)+ue);r.push(_*$(E),re,_*K(E)),s.push($(E),.39,K(E)),i.push(.13+ie*1.014,X,0,0),se&&q.push(U+se-1,U+se)}}}if(o||a){let R=o?72:p?48:22,W=C?3:o?11:p?8:4;for(let U=0;U<R;U++){let V=dn(0,Ee),F=.822*Mt(dn()),D=$(V)*F,M=K(V)*F,Q=V+dn(-1.38,1.38),te=a&&U%2?-1:1,X=te<0?0:1,se=dn(.322,o?.995:1.223),A=dn(-.323,.312),ie=dn(-1.4,1.412),ue=dn(0,Ee),re=r.length/3;for(let _=0;_<=W;_++){let E=C?Qt(_*4/W)/4:_/W,J=K(E*Pe),oe=Q+ie*E,le=o?se*E*.496+A*J+.072*K(9.92*E+ue)*J:se*E*.389+A*J+.063*K(12*E+ue),fe=X+te*(o?-.016+E*.211*se+.044*J-.024*E*E+.012*K(E*10.77+ue)*J:p?-.009+E*.131*se+.026*J-.018*E*E:-.047+E*.159*se+.042*J-.039*E*E);r.push(D+$(oe)*le,fe,M+K(oe)*le),s.push($(oe)*E,te*(1-E),K(oe)*E),i.push((.511+.451*J)*(1-.501*E),K(ue),0,0),_&&q.push(re+_-1,re+_)}}}}else for(let C=0;C<(e?1:2);C++){let H=r.length/3,R=a?2:0,W=Math.acos(-h/L),U=e?x:x+1;for(let V=-R;V<=c+2;V++){let F=V<0||V>c,D=ae(V/c),M=T?1-.076*S(.898,1,D)-.047*S(.904,1,1-D):1-.031*S(.89,1,D),Q=F?V===-1||V===c+1?o?.886:a&&!p?.776:.759:.001:M,te=F?(V>0?1:-1)*(Q>.1?o?.117:p?.082:a?.081:.382:o?.221:p?.128:a?.13:.606)/v:0;for(let X=0;X<U;X++){let se=e?Ee*X/x:W*(2*X/x-1);if(G(D+te,se,C,Q,F?Math.sign(V)*(Q>.1?.73:1):0,$(se),K(se)),V<=c+1&&X<x){let A=H+(V+R)*U+X,ie=H+(V+R)*U+(X+1)%U;b<0?q.push(A,ie,ie+U,A,ie+U,A+U):q.push(A,ie,A+U,A+U,ie,ie+U)}}}}let g=new yo.InstancedBufferGeometry;return g.setAttribute("position",fs(r)),g.setAttribute("normal",fs(s)),g.setAttribute("info",fs(i,4)),g.setIndex(q),g}function Qa(){let t=[],e=[],o=[];for(let l=0;l<6;l++)for(let p=-1;p<=1;p++){t.push(p,We(1,l*.2),p===0?1:.03),e.push(0,0,0,0);let m=3*l+p+1;l<5&&p<1&&o.push(m,m+1,m+3,m+3,m+1,m+4)}let n=t.length/3;t.push(0,1,0),e.push(0,0,.59,0),o.push(n-3,n-2,n,n-2,n-1,n);let a=new yo.InstancedBufferGeometry;return a.setAttribute("position",fs(t)),a.setAttribute("info",fs(e,4)),a.setIndex(o),a}var w1=`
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
`,_a=(t={})=>`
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
${Vn}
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
`,q1=_a();function Mn(t,e={},o=!1,n=o){let a=t.uStudio.swatch,l=e.LOOSE?4:e.TIP?3:e.MID?2:e.FAR?1:0,p=o?n?{CAST:1,ARCH:1}:{CAST:1}:{},m=!!e.HAIR,f=!!e.VEIL;return a||(p.STRAND=l,p.HAIR_MODE=String(m),p.VEIL_MODE=String(f)),new yo.ShaderMaterial({uniforms:{...t,uPly:{value:l},uFlyaways:{value:m},uVeil:{value:f}},defines:p,vertexShader:w1,fragmentShader:o?"void main(){gl_FragColor=vec4(1.);}":a?_a(a):q1,alphaToCoverage:!o&&!m&&!f&&(l!==1||t.uStudio.value===1),blending:m||f?yo.NormalBlending:yo.NoBlending,transparent:m||f,depthWrite:!(m||f)})}import*as gt from"../vendor/three.module.min.js";var Wr=t=>({value:t}),Lr=`
uniform sampler2D uCut,uAge;
uniform vec2 uLawnSize;
uniform vec2 uFeet;
${Vs}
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
${Vn}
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
`,z1=`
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
`,k1=`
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
`;function S1(t,e){let o=ft(642),n=[],a=0,l=e?5:4,p=e?46:43,m=e?11:8,f=[],u=[],y=[],d=(x,c,v,b,O,T,h,L,w,G,g)=>{let C=f.length/3,H=a++%l===0?u:n;for(let R=0;R<=G;R++){let W=R/G,U=K(W*Math.PI),V=W*L*(e?1:1.16)+h,F=b*(e?1:.79)*(W-.5)+U*O*(e?.603:.779)*K(V),D=e?O*($(V)-.5):O*(.882*($(V)-.5)+U*.238*K(3.7*V));f.push(x+F*$(v)-D*K(v),-4e-4+T*(U+.16*K(V))+83e-5*W,c+F*K(v)+D*$(v)),y.push(w+g*U*(e?1:.981)+.089*K(W*16.35+h)),R&&H.push(C+R-1,C+R)}};for(let x=0;x<p;x++){let c=o(-.089,.089),v=o(-.089,.089),b=o(-.693,.693)+(x%3?0:o(-1.76,1.76)),O=x<9?2:1;for(let T=0;T<O;T++){let h=a%l===0,L=o(-.243,.314)+(h?.184:.052)-(e?0:.017),w=o(.0041,.0113)*(h?1.262:1)*(e?1:1.113),G=b+o(-.225,.225);d(c+o(-.005,.005),v+o(-.006,.006),G,h?o(.022,.057):o(.018,.043),o(.0018,.0073),w,o(0,Ee),o(4.812,8.9),L,m,o(.096,.233))}}let r=new gt.Float32BufferAttribute(f,3),s=new gt.Float32BufferAttribute(y,1),i=new gt.ShaderMaterial({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}),q=new gt.Group,z=[u,n].map((x,c)=>{let v=new gt.InstancedBufferGeometry,b=new gt.InstancedBufferAttribute(new Float32Array(1600*4),4),O=new gt.InstancedBufferAttribute(new Float32Array(1600),1);b.setUsage(gt.DynamicDrawUsage),O.setUsage(gt.DynamicDrawUsage),v.setAttribute("position",r),v.setAttribute("shade",s),v.setIndex(x),v.instanceCount=0,v.setAttribute("tuft",b),v.setAttribute("reach",O);let T=new gt.LineSegments(v,i);return T.frustumCulled=!1,T.renderOrder=1,q.add(T),{geo:v,batch:b,gain:O,object:T,full:e?c?1.081:2.072:c?1.31:2.18,fall:e?c?2.39:3.869:c?2.87:3.913}});return{mesh:q,layers:z}}function $a(t,e,o,n=!1){let a=n?2:to,l=n?2:Ut,p=e.cols*e.rows,m=new Float32Array(p).fill(-200),f=new Float32Array(p),u=new Uint8Array(p*4),y=new Uint16Array(p),d=0,r=Q=>{let te=new gt.DataTexture(Q,e.cols,e.rows,gt.RGBAFormat);return te.magFilter=te.minFilter=gt.LinearFilter,te.needsUpdate=!0,te},s=r(e.mask),i=r(u);Object.assign(o,{uCut:Wr(s),uAge:Wr(i),uLawnSize:Wr(new gt.Vector2(.04*e.cols,.04*e.rows))});let q=new gt.PlaneGeometry(a,l,Qt(a*19),Qt(l*19));q.rotateX(-Math.PI/2);let z=ft(5492),x=q.attributes.position;for(let Q=0;Q<x.count;Q++)x.setY(Q,z(-98e-5,.00113));let c=new gt.Mesh(q,new gt.ShaderMaterial({uniforms:o,vertexShader:z1,fragmentShader:k1}));c.renderOrder=9;let{mesh:v,layers:b}=S1(o,n),O=new gt.Group;O.add(c,v),t.scene.add(O);let T=[];for(let Q=-a*.5+.09;Q<a*.5;Q+=.18)for(let te=-l*.5+.09;te<l*.5;te+=.18){let X=z(-.432,.432)+(z()>.5?0:Math.PI)-(n?.586:z()>.41?1.942:1.291);T.push(n?[Q,te,$(X),K(X)]:[Q+z(-.032,.032),te+z(-.028,.028),$(X),K(X)])}let h=new Float32Array(p),L=new Uint32Array(p),w=0,G=-1;function g(Q,te,X,se){if(se<.001)return;let A=(Q+Ht)*25-.5,ie=(te+Rt)*25-.5,ue=25*X,re=We(e.cols-1,Ae(A+ue)),_=We(e.rows-1,Ae(ie+ue));for(let E=he(0,Math.ceil(ie-ue));E<=_;E++){let J=(E-ie)*(E-ie);for(let oe=he(0,Math.ceil(A-ue));oe<=re;oe++){let le=E*e.cols+oe;if(!e.mask[le*4])continue;let fe=se*(1-S(.083,1,((oe-A)*(oe-A)+J)/(ue*ue)));fe<=h[le]||(h[le]||(L[w++]=le),h[le]=fe)}}}function C(Q){if(n||Q<=G)return;let te=Q-G;G=Q;let X=Math.exp(-te*6.873),se=0,A=!1;for(let re=0;re<d;re++){let _=y[re],E=Qt(255*S(0,.08,Q-m[_]));E!==u[_*4+3]&&(u[_*4+3]=E,A=!0),E<255&&(y[se++]=_)}d=se,se=0;for(let re=0;re<w;re++){let _=L[re],E=h[_]*X;E<=.012?(h[_]=0,u[_*4+2]=0,A=!0):(h[_]=E,L[se++]=_)}w=se;let ie=o.uBar.value;for(let re of[-1,1])for(let _ of[-Wt.back,Wt.front])g(ie.x+_*ie.z+.283*re*ie.w,ie.y+_*ie.w-.283*re*ie.z,.069,.786);let ue=o.uSole.value;for(let re=0;re<4;re+=2){let _=ue[re],E=ue[re+1];for(let J=0;J<4;J++){let oe=J/3,le=_.y+(E.y-_.y)*oe;g(_.x+(E.x-_.x)*oe,_.z+(E.z-_.z)*oe,.122,1-S(.004,.039,le))}}for(let re=0;re<w;re++){let _=L[re],E=_*4+2,J=Qt(h[_]*255);J!==u[E]&&(u[E]=J,A=!0)}A&&(i.needsUpdate=!0)}let H=new Uint8Array(p),R=new Uint16Array(p),W=[],U=0;n||(e.onLay=Q=>{H[Q]||(H[Q]=1,R[U++]=Q)});function V(Q,te,X=!1){let se=!1,A=[];for(let ue=0;ue<(n?p:U);ue++){let re=n?ue:R[ue],_=4*re;if(H[re]=0,!e.mask[_])continue;let E=e.mask[_+2]-127.5,J=e.mask[_+3]-127.5,oe=(Math.abs(E)>Math.abs(J)?E:J)<0?255:0;if(m[re]<-160)m[re]=Q,n||(y[d++]=re),te&&te(re);else if(u[_+1]===oe)continue;f[re]=Q,u[_+1]=oe,n&&(u[_+3]=255),A.push(re),se=!0}U=0,A.length&&W.push({lit:A,at:f[A[0]],last:-1,finishing:X});let ie=0;for(let ue of W){let re=ue.finishing?.296:10,_=(1-S(0,re,Q-ue.at))*(ue.finishing?.78:1),E=Qt(255*_*(.136+.864*_));if(E!==ue.last){for(let J of ue.lit)f[J]===ue.at&&(u[4*J]=E);ue.last=E,se=!0}Q-ue.at<re+.1&&(W[ie++]=ue)}W.length=ie,se&&(i.needsUpdate=!0,s.needsUpdate=!0)}function F(){U=0,H.fill(0),W.length=0,d=0,m.fill(-200),f.fill(0),u.fill(0),h.fill(0),G=-1,w=0,i.needsUpdate=s.needsUpdate=!0}let D=new gt.Vector3;function M(Q,te){let X=Q.position,se=n?2.72:ae((t.scale||802)/896,.673,1.39),A=1/(se*se),ie=X.y*X.y*.33;for(let ue of b)ue.geo.instanceCount=0;for(let[ue,re,_,E]of T){let J=((ue-X.x)**2+(re-X.z)**2+ie)*A;if(J>19.697||!e.isCut(ue,re))continue;D.set(ue,0,re);let oe=!0;for(let fe of te.planes)if(fe.distanceToPoint(D)<-.19){oe=!1;break}if(!oe)continue;let le=Math.sqrt(J);for(let{geo:fe,batch:we,gain:Le,full:xe,fall:Se}of b){if(le>=Se)continue;let Ve=fe.instanceCount++;we.setXYZW(Ve,ue,re,_,E),Le.setX(Ve,1-S(xe,Se,le))}}for(let{geo:ue,batch:re,gain:_,object:E}of b){let J=ue.instanceCount;E.visible=J>0,J&&(re.clearUpdateRanges(),re.addUpdateRange(0,J*4),re.needsUpdate=!0,_.clearUpdateRanges(),_.addUpdateRange(0,J),_.needsUpdate=!0)}}return{group:O,surface:c,mesh:v,reset:F,refresh:V,wisps:M,times:m,pressure:C}}import*as dt from"../vendor/three.module.min.js";import{Vector3 as ei}from"../vendor/three.module.min.js";function ti(){let t,e,o,n,a,l,p,m,f,u,y,d,r,s,i,q,z=new Float64Array(4),x,c,v,b,O,T,h=!1;function L(){o=void 0,h=!1}function w(J,oe,le,fe=0){q=.036*fe,n=J.x-t,a=J.z-e,l=Qe(oe-o),t=J.x,e=J.z,o=oe,le>0&&n*n+a*a<.06&&ge(l)<.5||(n=a=l=0);let we=le>0?1/le:0;y=n*we,d=a*we,r=l*we}function G(J){let oe=o+l*(J-1);if(f=K(oe),u=$(oe),p=t+n*(J-1),m=e+a*(J-1),s=y*u-d*f,i=y*f+d*u,h=Rs(p,m,f,u,z),h){let{heave:le,rake:fe,bank:we}=Fs(z);O=le,c=K(fe),x=$(fe),b=K(we),v=$(we),T=le+.106*(x*v-1)+.242*c}}let g,C,H,R,W,U,V;function F(J,oe,le,fe,we,Le,xe=0,Se=0){J>=g||(g=J,C=oe,H=le,R=fe,W=s+r*Le,U=xe,V=i-r*we+Se)}function D(J,oe,le,fe,we,Le,xe,Se,Ve,ye=0){let Z=ge(ge(J)-ye)-fe,N=ge(oe-Se)-we,k=ge(le-Ve)-Le,P=he(Z,N,k);if(P>=g)return;let me=(J<0?-1:1)*(ge(J)<ye?-1:1),ce=oe<Se?-1:1,j=le<Ve?-1:1,I=he(Z+xe,0),ee=he(N+xe,0),Y=he(k+xe,0);if(I*ee+ee*Y+Y*I>0){let ne=Mt(I*I+ee*ee+Y*Y);F(ne-xe,me*I/ne,ce*ee/ne,j*Y/ne,J,le)}else F(P,P===Z?me:0,P===N?ce:0,P===k?j:0,J,le)}function M(J,oe,le,fe,we,Le){let xe=he(fe-oe,oe-we),Se=Mt(J*J+le*le),Ve=Se-Le,ye=he(xe,Ve);if(ye>=g)return;let Z=Se>1e-5?1/Se:1,N=oe*2<fe+we?-1:1,k=he(0,Ve+.008),P=he(0,xe+.008);if(k*P>0){let me=Mt(k*k+P*P);F(me-.008,k*J*Z/me,P*N/me,k*le*Z/me,J,le)}else ye===xe?F(ye,0,N,0,J,le):F(ye,J*Z,0,le*Z,J,le)}function Q(J,oe,le){let fe=ge(J),we=fe-We(.202,fe),Le=oe-.7,xe=le+.72,Se=fe>.106?.054:.03,Ve=Mt(we*we+Le*Le+xe*xe);Ve-Se<g&&Ve>0&&F(Ve-Se,Math.sign(J)*we/Ve,Le/Ve,xe/Ve,J,le);let ye=We(1,he(0,((oe-.25)*.444-(le+.235)*.477)/.424665));we=fe-(.221+.01*K(3.142*ye)-.006*ye),Le=oe-.25-.444*ye,xe=le+.235+.477*ye,Ve=Mt(we*we+Le*Le+xe*xe),Ve>0&&F(Ve-.023,Math.sign(J)*we/Ve,Le/Ve,xe/Ve,J,le)}function te(J,oe,le){if(!(oe>.511)){if(le<-.123&&le>-.383&&oe>.115&&oe<.363&&ge(J)>.129&&(D(J,oe,le,.033,.067,.047,.017,.238,-.236,.219),D(J,oe,le,.021,.032,.031,.017,.269,-.242,.251)),oe>.169&&(M(J,oe,le,.21,.437,.186),oe>.386&&M(J,oe,le,.413,.476,.089)),le<-.244&&oe<.453){if(oe>.324&&ge(J)<.114){let fe=ge(J)-.012,we=he(0,oe-.354),Le=le+.432,xe=Mt(fe*fe+we*we),Se=xe>1e-5?.052/xe:0,Ve=(fe>0?fe*(1-Se):0)*Math.sign(J),ye=fe>0?we*(1-Se):we-.052,Z=Mt(Ve*Ve+ye*ye+Le*Le);Z>1e-5&&F(Z-.016,Ve/Z,ye/Z,Le/Z,J,le)}if(oe>.249&&D(J,oe,le,.203,.046,.122,.026,.318,-.45),oe<.339){let fe=(oe-.184)*7.96;D(J,oe,le,.2+q*he(0,1-fe*fe),.129,.123,.026,.184,-.448)}}oe>.287||D(J,oe,le,.28,.086,.33,.024,.139,0)}}function X(J,oe,le){if(oe>.207&&oe<.863&&le<-.176&&le>-.823){let ve=h?T*(1+.692*(le+.242))+.312*J*b:0;Q(J,oe-ve,le)}if(oe>.756&&le<-.426&&D(J,oe,le,.329,.301,.293,.212,1.155,-.903),le<-.63){D(J,oe,le,.209,.478,.194,.059,.501,-1),oe>.423&&D(J,oe,le,.251,.184,.189,.082,.746,-.884);return}if(h){let ve=oe-.163-O,pe=x*ve+c*le,de=g;if(te(v*J+b*pe,.163-b*J+v*pe,x*le-c*ve),g<de){let ze=v*C-b*H,Ke=b*C+v*H;C=ze,H=x*Ke-c*R,R=c*Ke+x*R,W=s+r*le,V=i-r*J}}else te(J,oe,le);if(oe>.287)return;let fe=J<0?-1:1,we=le<0?-1:1,Le=h?z[(fe<0?0:2)+(we<0?0:1)]:0,xe=1-Cn*Le,Se=J-.283*fe,Ve=(oe-Le)/xe-.12,ye=le-(we>0?Wt.front:-Wt.back),Z=ge(Se)-.056;if(Z>=g)return;let N=Mt(Ve*Ve+ye*ye),k=Le?Mt(Ve*Ve/(xe*xe)+ye*ye):N,P=(N-.122)*(k>1e-5?N/k:1);if(P>=g)return;let me=(i-r*.283*fe)/.12,ce=he(Z+.004,0),j=he(P+.004,0),I=Se<0?-1:1,ee=k>1e-5?1/k:1,Y=Ve*ee/xe,ne=-me*ye*xe;if(ce*j>0){let ve=Mt(ce*ce+j*j);F(ve-.004,I*ce/ve,Y*j/ve,ye*ee*j/ve,J,le,ne,me*Ve)}else Z>P?F(Z,I,0,0,J,le,ne,me*Ve):F(P,0,Y,ye*ee,J,le,ne,me*Ve)}function se(J,oe,le){return g=.042,X((J-p)*u-(le-m)*f,oe,(J-p)*f+(le-m)*u),g>=.042}let A=new ei,ie=new ei,ue=[1,.944548,.784343,.537152,.230389,-.101924];function re(J,oe){let{p:le,v:fe,radius:we,q:Le,dye:xe}=J,Se=le.x-p,Ve=le.z-m;if(le.y>1.55||le.y<.033||Se*Se+Ve*Ve>1.82)return;let ye=Se*u-Ve*f,Z=Se*f+Ve*u;if(J.puff>0){if(J.puff<.218||le.y>.42){let ne=1.897*Math.sign(ye);fe.x+=(y+ne*u-fe.x)*We(1,oe*21.28),fe.z+=(d-ne*f-fe.z)*We(1,oe*21.28)}J.puff-=oe}if(ge(ye)>.449||Z>.465||Z<-1.298||Z>-.139&&le.y>.559)return;A.set(0,1,0).applyQuaternion(Le).multiplyScalar(2.21*we*xe.z),ie.set(1,0,0).applyQuaternion(Le).multiplyScalar((.033+.814*xe.w)*we);let N=A.x*u-A.z*f,k=A.x*f+A.z*u,P=ie.x*u-ie.z*f,me=ie.x*f+ie.z*u,ce=xe.w>1.736||xe.z>1.47,j=ce?5:2,I=(ce?1.312:1.222)*we,ee=oe*4.78,Y=!1;for(let ne=0;ne<6;ne++){g=I;for(let Oe=-j;Oe<=j;Oe++){let Te=Oe*(ce?.213:.542),je=ce?ue[ge(Oe)]:Oe===0?1:Oe%2?.658952:-.131564;X(ye+N*Te+P*je,le.y+A.y*Te+ie.y*je,Z+k*Te+me*je)}if(g>=I)break;Y=!0;let ve=We(I-g+13e-5,ee);ye+=C*ve,le.y+=H*ve,Z+=R*ve,le.x=p+ye*u+Z*f,le.z=m-ye*f+Z*u;let pe=fe.x*u-fe.z*f-W,de=fe.x*f+fe.z*u-V,ze=fe.y-U,Ke=C*pe+H*ze+R*de;if(Ke<0){let Oe=We(.234,-.224*Ke),Te=-(1.247-Oe)*Ke,je=H>.69?We(.165,oe*4.6):0,Xe=C*Te-pe*Oe+(ye<0?-je:je),De=R*Te-de*Oe+(Z<0?-.53:.53)*je;fe.x+=Xe*u+De*f,fe.z+=-Xe*f+De*u,fe.y+=H*Te-ze*Oe,J.omega*=1-We(.461,.247*-Ke)}if(ee-=ve,ee<=0)break}if(!Y||le.y<.162||le.y>.506){J.hum=he(0,J.hum-.36*oe);return}if(J.hum+=oe,J.hum>.127+.128*xe.w){let ne=Z<-.137&&Z>-.371&&le.y<.353&&ge(ye)<.209;ne&&(J.puff=.327);let ve=(ye<0?-1:1)*(ne?-.063:1.029+.457*xe.z),pe=ne?.044:Z<-.258?.496:Z<0?-.519:.618;fe.x=y+ve*u+pe*f,fe.z=d-ve*f+pe*u,fe.y=(ne?1.523:1.134)+.318*xe.y,J.omega=16*(J.axis.x<0?-1:1),J.hum=0}}function _(J,oe,le){let{p:fe,v:we,radius:Le,q:xe,dye:Se}=J;if(!oe||fe.y<.092||fe.y>.614)return;let Ve=!1;for(let ye=0;ye<2;ye++){let Z=oe[ye].pins;if(!Z)continue;let N=Z[2],k=fe.x-N.x,P=fe.z-N.z;if(k*k+P*P>.493*.493)continue;Ve||(A.set(0,1,0).applyQuaternion(xe).multiplyScalar(2.21*Le*Se.z),ie.set(1,0,0).applyQuaternion(xe).multiplyScalar((.033+.814*Se.w)*Le),Ve=!0);let me=1.344*Le;g=me;for(let ee=1;ee<Z.length;ee++){let Y=Z[ee-1],ne=Z[ee],ve=ne.x-Y.x,pe=ne.z-Y.z,de=ne.y-Y.y,ze=1/he(1e-4,ve*ve+pe*pe+de*de);for(let Ke=-5;Ke<=5;Ke++){let Oe=.213*Ke,Te=ue[ge(Ke)],je=fe.x-Y.x+A.x*Oe+ie.x*Te,Xe=fe.y-Y.y+A.y*Oe+ie.y*Te,De=fe.z-Y.z+A.z*Oe+ie.z*Te,B=We(1,he(0,(je*ve+Xe*de+De*pe)*ze)),Ce=je-ve*B,Fe=Xe-de*B,Ge=De-pe*B,Ue=Y.r+(ne.r-Y.r)*B,Ie=Ce*Ce+Fe*Fe+Ge*Ge;if(Ie>=(Ue+g)*(Ue+g)||Ie<1e-10)continue;let at=Mt(Ie);ee===1&&Xe<-.058||(g=at-Ue,C=Ce/at,H=Fe/at,R=Ge/at,W=Y.vx+(ne.vx-Y.vx)*B,U=Y.vy+(ne.vy-Y.vy)*B,V=Y.vz+(ne.vz-Y.vz)*B)}}if(g>=me)continue;let ce=We(le*4.29,me-g+19e-5);fe.x+=ce*C,fe.y+=ce*H,fe.z+=ce*R;let j=(we.x-W)*C+(we.y-U)*H+(we.z-V)*R;if(j>=0)continue;let I=We(3.261,-1.154*j);we.x+=I*C,we.y+=I*H,we.z+=I*R,J.omega*=.813}}function E(J,oe,le){let{p:fe,v:we,radius:Le,q:xe,dye:Se}=J;if(_(J,oe,le),!(!oe||fe.y<.057||fe.y>.373))for(let Ve=0;Ve<2;Ve++){let ye=oe[Ve].shoe,Z=fe.x-ye.left,N=fe.z-ye.front,k=fe.y-ye.up;if(Z*Z+N*N>.063||ge(k)>.221)continue;A.set(0,1,0).applyQuaternion(xe).multiplyScalar(2.21*Le*Se.z),ie.set(1,0,0).applyQuaternion(xe).multiplyScalar((.033+.814*Se.w)*Le);let P=Le*1.438;g=P;for(let ve=-2;ve<=2;ve++){let pe=ve*.54,de=ve===0?1:ve%2?.659:-.126,ze=Z+A.x*pe+ie.x*de,Ke=N+A.z*pe+ie.z*de,Oe=k+A.y*pe+ie.y*de,Te=ze*ye.a+Ke*ye.b;D(ze*ye.b-Ke*ye.a,Oe*ye.v+Te*ye.u,Te*ye.v-Oe*ye.u,.143,.096,.173,.061,.002,0)}if(g>=P)continue;let me=H*ye.u+R*ye.v,ce=H*ye.v-R*ye.u,j=C*ye.b+me*ye.a,I=-C*ye.a+me*ye.b,ee=We(le*5.67,P-g+1e-4);fe.x+=ee*j,fe.y+=ee*ce,fe.z+=ee*I;let Y=(we.x-ye.vx)*j+(we.y-ye.vy)*ce+(we.z-ye.vz)*I;if(Y>=0)continue;let ne=We(3.571,-1.149*Y);we.x+=ne*j,we.y+=ne*ce,we.z+=ne*I,J.omega*=.786}}return{begin:w,reset:L,at:G,clear:se,bump:re,instep:E,get x(){return p},get z(){return m},get a(){return f},get b(){return u}}}import{Vector3 as mn,Quaternion as Hs}from"../vendor/three.module.min.js";var ps=104,Tr=13,Pt=10,Us=(t,e)=>Ae(t*Tr+52)+ps*Ae(e*Tr+52);function oi(t,e,o,n){let a=new Int32Array(ps*ps).fill(-1),l=t.length*Pt,p=new Int32Array(l),m=new Float32Array(l),f=new Float32Array(l),u=new Float32Array(l),y=new Float32Array(l),d=new Float32Array(l),r=new Float32Array(l),s=new Float32Array(l),i=new Float32Array(l),q=new Float32Array(l),z=new Float32Array(t.length),x=0;for(let j of t){let{dx:I,dz:ee,h:Y,roll:ne}=j,ve=ae(j.flop/Y,0,.546),pe=(j.c*12.34+j.k*3.61)%1,de=(j.k-.5)*.758+(pe-.5)*.391,ze=He(I,ee),Ke=1/he(1e-4,ze*Math.sqrt(1+de*de)),Oe=(I-ee*de)*Ke,Te=(ee+I*de)*Ke,je=S(.178,.463,ve),Xe=ae(.216+.705*ve+.131*(j.k-.5),.194,.587),De=je*(.094+.063*pe+.039*j.k),B=We(1,j.flop/.04),Ce=(.699+4.033*ve+.563*je)*(.403+.597*B)/(Xe-De),Fe=1.057+.166*je,Ge=Y*Fe,Ue=.851-.313*ve,Ie=ae((I*Oe+ee*Te)*Ue,-.585*Ge,.569*Ge),at=We(1,1-Xe+ut(Ge,Ie)/Ce),et=j.w/he(.036,ze),Ze=$(ne)*.0067,ke=K(ne)*.0067;z[x/Pt]=3.6*j.x+3.1*j.z+.22*ne;for(let Be=0;Be<Pt;Be++){let qe=We(1,at+.146)-(Pt-Be-1)*.062,Me=he(0,qe-1+De),Re=he(0,qe-1+Xe-Me),_e=Ce*Re,tt=qe-Re+K(_e)/Ce+Me*($(_e)-1),it=(1-$(_e))/Ce+Me*K(_e),lt=3.54*qe*(1-qe)*et,pt=qe*(2-qe)*K(9.25*qe+ne),ht=B*tt*Ue+(1-B)*qe;m[x]=j.x+ht*I+Ge*it*B*Oe-lt*ee+pt*Ze,f[x]=(Ge*tt-Ie*it)*B+Y*qe*(1-B)-.008,u[x]=j.z+ht*ee+Ge*it*B*Te+lt*I+pt*ke,y[x]=ht,r[x]=tt*Fe*B+qe*(1-B),s[x]=it*Fe*B,d[x]=it*Ue*B,i[x]=(.838-.127*S(.723,1,qe))*j.r;let ct=S(.584+.157*pe,1,qe),vt=j.r*(.773+.077*pe)*.715*(1-.056*qe)*(1-ct*(.154+.061*j.k));q[x]=1.017*vt*(1+.064*K(23*qe+j.roll*1.8)+.023*K(38*qe+j.k*19))+9e-5;let zt=Us(m[x],u[x]);p[x]=a[zt],a[zt]=x++}}let c=new Int32Array(a.length).fill(-1),v=new Int32Array(l),b=new Float32Array(a.length).fill(1),O=new Float32Array(a.length).fill(-1);for(let j=0;j<l;j++){if(j%Pt<Pt-6)continue;let I=Us(m[j],u[j]);v[j]=c[I],c[I]=j,f[j]<b[I]&&(b[I]=f[j]),f[j]>O[I]&&(O[I]=f[j])}let T=new Int32Array(t.length),h=1,L=new mn;function w(j,I,ee){let Y=ee.wake,ne=K(z[I]+(n.reduced?0:n.clock*1.18)),ve=.009*ne+(ee.pushX||0)+(Y?Y.x:0)+(ee.freeX||0),pe=.006*ne+(ee.pushZ||0)+(Y?Y.z:0)+(ee.freeZ||0),de=(Y?Y.y:0)+ee.h*(ee.press||0);if(L.x=m[j]+y[j]*ve,L.y=f[j]-r[j]*de,L.z=u[j]+y[j]*pe,de||d[j]>1e-4){let ze=(ee.k-.5)*.758+((ee.c*12.34+ee.k*3.61)%1-.5)*.391,Ke=ee.dx-ee.dz*ze,Oe=ee.dz+ee.dx*ze,Te=1/he(1e-4,He(Ke,Oe));L.x-=de*s[j]*Ke*Te,L.z-=de*s[j]*Oe*Te,L.y-=d[j]*(ve*Ke+pe*Oe)*Te}return L}let G=0,g=1,C=10,H=10,R=new Set,W=new Uint8Array(t.length);function U(j,I,ee=!1){if(!ee&&W[j]||I.cut<=n.clock||I.press>.026)return!1;let Y=I.wake;if(Y&&(Y.foot>.019||Y.x*Y.x+Y.z*Y.z>.00129))return!1;let ne=I.x-C,ve=I.z-H;if(ne*ne+ve*ve<3.3){let de=ne*g-ve*G,ze=ne*G+ve*g,Ke=ze-ae(ze,-.581,.289),Te=.484+.274*(1-S(.096,.459,ze))+(ee?0:.053);if(de*de+Ke*Ke<Te*Te||de*de+(ze+1)*(ze+1)<.438)return!1;let je=I.dx+(I.freeX||0),Xe=I.dz+(I.freeZ||0),De=de+.86*(je*g-Xe*G),B=ze+.86*(je*G+Xe*g),Ce=B-ae(B,-.613,.278);if(De*De+Ce*Ce<Te*Te||De*De+(B+1)*(B+1)<.383)return!1}let pe=o.uPaw.value;if(pe.z>.02){if((pe.x-I.x)**2+(pe.y-I.z)**2<.143)return!1;let de=o.uMuzzle.value,ze=o.uBrush.value[1];if(de.y<.49&&(de.x-I.x-I.dx*.47)**2+(de.z-I.z-I.dz*.47)**2<.22||ze.y<.49&&(ze.x-I.x-I.dx*.71)**2+(ze.z-I.z-I.dz*.71)**2<.026)return!1}for(let de of o.uHill.value)if(de.z>.021&&(de.x-I.x)**2+(de.y-I.z)**2<.107)return!1;return!0}let V=new Hs,F=7,D=new Float64Array(F*3),M=new Float64Array(F*3),Q=Float64Array.from({length:F},(j,I)=>K(I*3.14159265/(F-1)));function te(j,I,ee,Y){se.set(0,1,0).applyQuaternion(ee).multiplyScalar(2.21*j.radius*j.dye.z),A.set(1,0,0).applyQuaternion(ee).multiplyScalar((.033+.814*j.dye.w)*j.radius);for(let ne=0,ve=0;ne<F;ne++){let pe=2*ne/(F-1)-1,de=Q[ne];Y[ve++]=I.x+se.x*pe+A.x*de,Y[ve++]=I.y+se.y*pe+A.y*de,Y[ve++]=I.z+se.z*pe+A.z*de}}function X(j,I){let{p:ee,v:Y,radius:ne}=j;if(ee.y>.508||I.y<.097||Y.y>0||n.clock<j.clear||j.dye.x<0||ge(ee.x)>3.612||ge(ee.z)>3.75)return!1;let ve=Us(ee.x,ee.z);te(j,I,j.from,D),te(j,ee,j.q,M);for(let Fe=0;Fe<M.length;Fe++)M[Fe]-=D[Fe];let pe=-1,de=1,ze=0,Ke=ne*(2.21*j.dye.z+1),Oe=Ke>.046?2:1,Te=ee.y-Ke-.041,je=I.y+Ke+.038,Xe=(Ke+.051)**2;for(let Fe=-Oe;Fe<=Oe;Fe++)for(let Ge=-Oe;Ge<=Oe;Ge++){let Ue=ve+Fe*ps+Ge;if(!(O[Ue]<Te||b[Ue]>je))for(let Ie=c[Ue];Ie>=0;Ie=v[Ie]){if(f[Ie]<Te||f[Ie]>je)continue;let at=Ie/Pt|0,et=t[at];if(W[at]||T[at]===-h)continue;if(T[at]!==h){if(!U(at,et)){T[at]=-h;continue}T[at]=h}let Ze=w(Ie,at,et),ke=i[Ie]+ne,Be=Ze.x-ee.x,qe=Ze.z-ee.z;if(!(Be*Be+qe*qe>Xe))for(let Me=0;Me<M.length;Me+=3){let Re=D[Me+1]-Ze.y,_e=M[Me+1];if(Re+_e>ke||Re<0||_e>=0)continue;let tt=D[Me]-Ze.x,it=D[Me+2]-Ze.z,lt=M[Me],pt=M[Me+2],ht=tt*lt+Re*_e+it*pt,ct=tt*tt+Re*Re+it*it-ke*ke;if(ht>=0||ct<-.218*ke*ke)continue;let vt=ht*ht-ct*(lt*lt+_e*_e+pt*pt);if(vt<=0)continue;let zt=he(0,ct/(Math.sqrt(vt)-ht));zt>=de||Re+zt*_e<.41*ke||(pe=Ie,de=zt,ze=Me/(F-1)*2/3-1)}}}if(pe<0)return!1;j.loop=pe,j.startT=ze;let De=Ae(pe/Pt),B=t[De];if(V.copy(j.from).slerp(j.q,de),j.bed.copy(I).lerp(ee,de).sub(w(pe,De,B)),k(j,V,j.bed.x,j.bed.z)>j.bed.y+.0046)return j.loop=-1,!1;ee.lerp(I,1-de),j.q.copy(V),W[De]=1,B.perch=j,B.recorded=!1;let Ce=ae(ne*143,.587,1.361);return e?.pluck(B,.13*Y.x*Ce,.13*Y.z*Ce),j.elapsed=0,j.from.copy(j.q),j.hit=3,j.v.set(0,0,0),R.add(j),!0}let se=new mn,A=new mn,ie=new mn,ue=new Hs,re=new Hs,_=new mn(0,1,0),E=new Hs,J=[-.274,.274,-.548,.548,-.822,.822,-1.096,1.096,-1.37,1.37,-1.644,1.644],oe=[0,-.381,.381,-.589,.589],le=Float64Array.from({length:15},(j,I)=>$((I-7)/7*1.57079633)),fe=new Float64Array(45),we=[];function Le(j){let I=j.loop,ee=Ae(I/Pt),Y=t[ee],ne=w(I,ee,Y),ve=ne.x,pe=ne.y,de=ne.z,ze=Us(ve,de);we.length=0;let Ke=j.radius*(2.21*j.dye.z*1.54+.875+.596*j.dye.w)+.053,Oe=We(3,1+Ae(Tr*Ke));for(let Te=-Oe;Te<=Oe;Te++)for(let je=-Oe;je<=Oe;je++)for(let Xe=a[ze+Te*ps+je];Xe>=0;Xe=p[Xe]){let De=Ae(Xe/Pt);if(De===ee||ge(f[Xe]-pe)>.151)continue;let B=t[De];if(B.cut<=n.clock)continue;let Ce=w(Xe,De,B),Fe=Ce.x-ve,Ge=Ce.z-de;Fe*Fe+Ge*Ge<Ke*Ke&&we.push(Fe,Ce.y-pe,Ge,q[Xe])}}function xe(j){let I=.0105,ee=j.seat;for(let Y=0;Y<=14;Y++){let ne=(Y-7)/7;ie.copy(ee).addScaledVector(se,ne).addScaledVector(A,le[Y]),fe[Y*3]=ie.x,fe[Y*3+1]=ie.y,fe[Y*3+2]=ie.z}for(let Y=0;Y<we.length;Y+=4){let ne=we[Y+3]+j.radius;if(!(ge(we[Y+1]-ee.y)>ne+.016))for(let ve=0;ve<fe.length;ve+=3){let pe=we[Y+1]-fe[ve+1],de=we[Y]-fe[ve],ze=we[Y+2]-fe[ve+2],Ke=de*de+pe*pe+ze*ze;Ke<(ne+I)*(ne+I)&&(I=Math.sqrt(Ke)-ne)}}return I}function Se(j){Le(j),Ve(j);let I=xe(j);if(I>.006)return;ue.copy(j.end),re.copy(ue);let ee=0;for(let Y of oe){for(let ne of J){j.end.copy(ue).premultiply(E.setFromAxisAngle(_,ne)),Ve(j,Y);let pe=xe(j)-.00187*(ge(ne)+2.22*ge(Y));if(pe>I&&(I=pe,ee=Y,re.copy(j.end)),I>.006)break}if(I>.006)break}j.end.copy(re),Ve(j,ee)}function Ve(j,I=0){A.set(1,0,0).applyQuaternion(j.end).multiplyScalar((.033+.814*j.dye.w)*j.radius);let ee=We(.559,.0102/he(1e-5,He(j.bed.x,j.bed.z))),Y=ae(j.startT*.427+I,-1,1);se.set(0,1,0).applyQuaternion(j.end).multiplyScalar(2.21*j.radius*j.dye.z);let ne=$(1.57079633*Y);j.seat.set(j.bed.x*ee-A.x*ne-se.x*Y,0,j.bed.z*ee-A.z*ne-se.z*Y),j.lodged=j.lodged||new mn,j.lodged.copy(A).multiplyScalar(ne).addScaledVector(se,Y),j.seat.y=k(j,j.end,j.seat.x,j.seat.z,!0),j.anchor=j.anchor||new mn,j.anchor.set((.033+.814*j.dye.w)*$(j.startT*1.57079633)*j.radius,2.21*j.radius*j.dye.z*j.startT,0).applyQuaternion(j.from),j.endT=Y,j.span=.212+We(.121,.891*j.seat.distanceTo(j.bed))}let ye=new Float64Array(Pt),Z=new Float64Array(Pt),N=new Float64Array(Pt);function k(j,I,ee,Y,ne=!1,ve=0){let pe=j.loop,de=Ae(pe/Pt),ze=de*Pt,Ke=j.radius;se.set(0,1,0).applyQuaternion(I).multiplyScalar(2.21*Ke*j.dye.z),A.set(1,0,0).applyQuaternion(I).multiplyScalar((.033+.814*j.dye.w)*Ke);let Oe=-.17;if(ne||ve>0){let Te=t[de],je=w(pe,de,Te),Xe=je.x,De=je.y,B=je.z;for(let Ce=ze;Ce<ze+Pt;Ce++){let Fe=w(Ce,de,Te),Ge=Ce-ze;ye[Ge]=Fe.x-Xe,Z[Ge]=Fe.y-De,N[Ge]=Fe.z-B}for(let Ce=-7;Ce<=7;Ce++){let Fe=Ce/7;ie.copy(se).multiplyScalar(Fe).addScaledVector(A,le[Ce+7]);let Ge=ie.x+ee,Ue=ie.z+Y;for(let Ie=0;Ie<Pt;Ie++){let at=ve*.00115+q[ze+Ie]+.961*Ke,et=Ge-ye[Ie],Ze=Ue-N[Ie],ke=at*at-et*et-Ze*Ze,Be=ke>0?Z[Ie]+Math.sqrt(ke):-1;if(Ie+1<Pt){let qe=ye[Ie+1]-ye[Ie],Me=Z[Ie+1]-Z[Ie],Re=N[Ie+1]-N[Ie],_e=q[ze+Ie+1]-q[ze+Ie],tt=qe*qe+Re*Re-_e*_e,it=et*qe+Ze*Re+at*_e,lt=tt*ke+it*it;if(lt>0&&tt>1e-10){let pt=(it+Me*Math.sqrt(lt/(tt+Me*Me)))/tt;pt>0&&pt<1&&(Be=he(Be,Z[Ie]+Me*pt+Math.sqrt(he(0,ke+pt*(2*it-tt*pt)))))}}Be-ie.y>Oe&&(Oe=Be-ie.y,ne&&j.pin.copy(ie))}}return Oe+604e-6}for(let Te=-4;Te<=4;Te++){let je=Te*.25;ie.copy(se).multiplyScalar(je).addScaledVector(A,$(1.57079633*je));let Xe=m[pe]+ie.x+ee,De=u[pe]+ie.z+Y;for(let B=ze;B<ze+Pt;B++){let Ce=i[B]*.923+.943*Ke,Fe=m[B]-Xe,Ge=u[B]-De,Ue=Ce*Ce-Fe*Fe-Ge*Ge;if(Ue<=0)continue;let Ie=f[B]-f[pe]+Math.sqrt(Ue)-ie.y;Oe=he(Oe,Ie)}}return Oe}function P(j,I,ee){h++,G=K(j.angle),g=$(j.angle),C=n.s.deck.x,H=n.s.deck.z;for(let Y of R){let ne=Y.loop,ve=Ae(ne/Pt),pe=t[ve];if(!U(ve,pe,!0)){me(Y);let Oe=pe.wake,Te=Y.p.x-C,je=Y.p.z-H,Xe=Te*G+je*g,De=Te*g-je*G,B=ae(ge(n.s.v)*.8+ge(n.s.turn)*.14)*(1-S(.68,1.38,Xe*Xe+De*De)),Ce=ae(De*4,-1,1)*(.289+.52*pe.k)*B,Fe=(.401+.318*pe.c)*B,Ge=ae(Xe*1.76,-.68,1)*.217*B;Y.v.set(Ce*g+Ge*G+(Oe?Oe.vx*.37:0),Fe-.121,Ge*g-Ce*G+(Oe?Oe.vz*.37:0)),Y.hit=0,Y.omega*=.337,Y.clear=n.clock+.395,ee.add(Y);continue}Y.elapsed+=I;let de=ae(Y.elapsed/Y.span),ze=S(0,1,de),Ke=Y.p.y;if(Y.p.copy(w(ne,ve,pe)).addScaledVector(Y.bed,1-ze).addScaledVector(Y.seat,ze),de<1){Y.q.copy(Y.from).slerp(Y.end,ze);let Oe=Y.startT+(Y.endT-Y.startT)*ze,Te=(.033+.814*Y.dye.w)*Y.radius,je=$(1.57079633*Y.startT)*(1-ze)+$(1.57079633*Y.endT)*ze;ie.set(Te*je,2.21*Y.radius*Y.dye.z*Oe,0).applyQuaternion(Y.q);let Xe=Y.anchor.x*(1-ze)+Y.lodged.x*ze-ie.x,De=Y.anchor.z*(1-ze)+Y.lodged.z*ze-ie.z,B=Y.anchor.y*(1-ze)+Y.lodged.y*ze-ie.y;Y.p.x+=Xe,Y.p.z+=De,Y.p.y+=B*.294;let Ce=Y.p.y-L.y,Fe=k(Y,Y.q,Y.p.x-L.x,Y.p.z-L.z,!1,1-ze),Ge=Fe-Ce,Ue=S(0,.068,Y.elapsed),Ie=93e-5*K(de*3.14159)*(1-de);Y.p.y+=Fe>-.146?he(Ie*(1-Ue)+We(0,Ge)*Ue*.923,Ge):Ie}else Y.q.copy(Y.end);Y.p.y=ae(Y.p.y,Ke-.825*I,Ke+.712*I)}}function me(j){let I=Ae(j.loop/Pt);W[I]=0,T[I]=0,t[I].perch=null,R.delete(j)}function ce(){for(let j of R)me(j)}return{snag:X,step:P,balance:Se,caught:R,remove:me,reset:ce,lobes:Pt}}import{Vector3 as Zr,Quaternion as K1}from"../vendor/three.module.min.js";var ni=5,Jo=72,W1=Jo*Jo/2+Jo/2,si=(t,e)=>W1+Ae(t*ni)+Jo*Ae(e*ni),ds=11,Wo=ds*2,L1=Float32Array.from({length:ds},(t,e)=>K(Pe*e/(ds-1))),Vr=new Zr,en=new Zr,T1=new Zr(0,1,0),ri=new K1,V1=Array.from({length:310},(t,e)=>{let o=e*2.3999632,n=Mt(.017+.983*e/48),a=.822*K(1.851*e)*(.286+n);return{x:$(o),z:K(o),f:n,yaw:a,c:$(a),s:K(a)}});function ai(t){let e=new Int16Array(Jo*Jo),o=new Int16Array(t),n=new Int16Array(t),a=new Float32Array(t*Wo),l=new Float32Array(t),p=new Float32Array(t),m=new Float32Array(t),f=new Float32Array(t),u=new Float32Array(Wo),y=new Float32Array(Wo),d=new Float32Array(Wo);function r(){e.fill(-1),n.fill(-1)}r();function s(z){let x=n[z];if(!(x<0)){if(e[x]===z)e[x]=o[z];else{let c=e[x];for(;c>=0&&o[c]!==z;)c=o[c];c>=0&&(o[c]=o[z])}n[z]=-1}}function i(z,x,c,v,b){let O=si(z,x),T=0;for(let h=-Jo;h<=Jo;h+=Jo)for(let L=-1;L<=1;L++)for(let w=e[O+L+h];w>=0;w=o[w]){let G=z-l[w],g=x-p[w],C=v+f[w];if(G*G+g*g>=C*C)continue;let H=(c+m[w])*1.064+62e-5,R=H*H,W=(w+1)*Wo;for(let U=0;U<Wo;U+=2){let V=z+b[U],F=x+b[U+1];for(let D=W-Wo;D<W;D+=2){let M=V-a[D],Q=F-a[D+1];R=We(R,M*M+Q*Q)}}if(R<H*H){let U=1-R/(H*H);T+=U*U*U}}return T}function q(z){let{p:x,v:c,radius:v,dye:b,i:O,end:T,bounce:h}=z;Vr.set(0,1,0).applyQuaternion(T).multiplyScalar(2.21*b.z*v),en.set(1,0,0).applyQuaternion(T).multiplyScalar((.033+.814*b.w)*v);let L=0;for(let D=0;D<ds;D++){let M=2*D/(ds-1)-1,Q=L1[D]-.614,te=Vr.x*M+en.x*Q,X=Vr.z*M+en.z*Q;u[2*D]=te,u[2*D+1]=X,L=he(L,te*te+X*X)}let w=(1-Jt(-6*h))/6,G=x.x+c.x*w+.614*en.x,g=x.z+c.z*w+.614*en.z,C=Mt(L)+v*1.104+.001,H=i(G,g,v,C,u),R=G,W=g,U=0,V=u;if(H>0){let D=.022+v*3.16,M=z.i*1.819,Q=$(M),te=K(M);for(let X of V1){let se=D*We(1,X.f)+.084*he(0,X.f-1),A=G+se*(X.x*Q-X.z*te),ie=g+se*(X.x*te+X.z*Q),{c:ue,s:re}=X;for(let E=0;E<Wo;E+=2)y[E]=ue*u[E]+re*u[E+1],y[E+1]=ue*u[E+1]-re*u[E];let _=i(A,ie,v,C,y);if(_<H&&(R=A,W=ie,H=_,U=X.yaw,d.set(y),V=d,_===0))break}}V!==u&&(T.premultiply(ri.setFromAxisAngle(T1,U)),en.applyQuaternion(ri),c.x=(R-x.x-.614*en.x)/w,c.z=(W-x.z-.614*en.z)/w);let F=si(R,W);f[O]=C,m[O]=v,l[O]=R,p[O]=W,n[O]=F,o[O]=e[F],e[F]=O;for(let D=0;D<Wo;D+=2)a[O*Wo+D]=V[D]+R,a[O*Wo+D+1]=V[D+1]+W}return{hit:q,remove:s,reset:r}}var Lo=(...t)=>new dt.Vector3(...t),Do=(t,e,o)=>{let n=new dt.InstancedBufferAttribute(new Float32Array(4*o),4);return n.setUsage(dt.DynamicDrawUsage),t.setAttribute(e,n),n};function ii(t,e,o,n,a=null,l=null){let p=a?oi(a,l,o,e):null,m=Lo(),f=ti(),u=e.phone?400:900,y=ai(u),d=Oo({loose:!0}),r=Oo({hairs:!0,loose:!0,inPlay:!!a}),s=Do(d,"centre",u),i=Do(d,"spin",u),q=Do(d,"palette",u);for(let k of[d,r])k.setAttribute("root",s),k.setAttribute("tip",i),k.setAttribute("seed",q),k.setAttribute("repose",q);let z=new dt.Mesh(d,Mn(o,{LOOSE:1})),x=new dt.LineSegments(r,Mn(o,{LOOSE:1,HAIR:1})),c=new dt.InstancedBufferGeometry;c.copy(new dt.PlaneGeometry(2,1,1,5).translate(0,.5,0));for(let[k,P]of[["root",s],["tip",i],["seed",q],["repose",q]])c.setAttribute(k,P);let v=new dt.Mesh(c,Mn(o,{LOOSE:1},!0,!0));v.frustumCulled=!1,v.material.side=dt.DoubleSide,t.casters?.add(v);let b=Oo({loose:!0,hairs:!0,down:!0,foundation:r}),O=Oo({loose:!0,down:!0}),T=Do(b,"root",u),h=Do(b,"tip",u),L=Do(b,"seed",u);b.setAttribute("repose",L);for(let k of["root","tip","seed","repose"])O.setAttribute(k,b.attributes[k]);let w=new dt.Mesh(O,z.material);w.frustumCulled=!1,n.add(w);let G=new dt.LineSegments(b,x.material);G.frustumCulled=!1,G.renderOrder=3,n.add(G);let g=new dt.InstancedBufferGeometry;g.copy(new dt.PlaneGeometry(1,1));for(let k of["centre","spin","palette"])g.setAttribute(k,d.attributes[k]);let C=new dt.Mesh(g,new dt.ShaderMaterial({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}));for(let k of[z,x,C])k.frustumCulled=!1,n.add(k);x.renderOrder=3,C.renderOrder=2;let H=0,R=0,W=0,U=0,V=ft(9971),F=0,D=0,M=new dt.Sphere,Q=new Set,te=Array.from({length:u},(k,P)=>({i:P,p:Lo(),v:Lo(),bed:Lo(),seat:Lo(),pin:Lo(),loop:-1,clear:-1,q:new dt.Quaternion,axis:Lo(),from:new dt.Quaternion,end:new dt.Quaternion,hit:0,omega:0,radius:0,dye:new dt.Vector4})),X=new dt.Quaternion,se=Lo(0,1,0),A=new dt.Matrix4;function ie(k,P,me,ce,j,I,ee=0,Y=V(),ne=V(.011,.021),ve=V(.56,1.43),pe=!1){let de=te[H];H=(H+1)%u,R=We(u,R+1),de.hit===3&&p?.remove(de),y.remove(de.i),de.clear=-1,de.loop=-1,de.hum=de.puff=0,de.p.set(k,P,me),de.v.set(ce,j,I),de.axis.set(V(-1,1),V(-1,1),V(-1,1)).normalize();let ze=$(ee),Ke=K(ee);return A.set(Ke,ze,0,0,0,0,-1,0,-ze,Ke,0,0,0,0,0,1),de.end.setFromRotationMatrix(A).multiply(X.setFromAxisAngle(se,.237*K(ee*26.871))),de.q.copy(de.end),de.hit=0,de.radius=ne,de.omega=(V()<.5?-1:1)*V(13,34),de.drag=V(.54,1.92),pe||de.q.multiply(X.setFromAxisAngle(de.axis,V(-3,3))),de.dye.set(Y,V(.851,1.27),ve,V()**1.35),pe?(de.q.multiply(X.setFromAxisAngle(se,5.781*ee+Y*5.62)),Q.delete(de)):Q.add(de),de}let ue=new dt.Group;n.add(ue);function re(k,P,me){if(ue.visible=!0,ue.children.length)return;let ce=Uint8Array.from(atob(k),Ke=>Ke.charCodeAt(0)),j=ce.length/13,I=Oo({loose:!0,hand:!0}),ee=Oo({loose:!0,hairs:!0,hand:!0}),Y=new dt.InstancedBufferGeometry().copy(new dt.PlaneGeometry(1,1)),ne=Do(Y,"centre",j),ve=Do(Y,"spin",j),pe=Do(Y,"palette",j);for(let Ke of[I,ee])Ke.setAttribute("root",ne),Ke.setAttribute("tip",ve),Ke.setAttribute("seed",pe),Ke.setAttribute("repose",pe),Ke.instanceCount=j;Y.instanceCount=j;let de=new dt.LineSegments(ee,x.material),ze=new dt.Mesh(Y,C.material);de.renderOrder=3,ze.renderOrder=2;for(let Ke of[new dt.Mesh(I,z.material),de,ze])Ke.frustumCulled=!1,ue.add(Ke);for(let Ke=0;Ke<j;Ke++){let Oe=Ke*13,Te=Lo(P+(ce[Oe++]-128)/532,ce[Oe++]/1140,me+(ce[Oe++]-128)/532),je=new dt.Quaternion(ce[Oe++]-128,ce[Oe++]-128,ce[Oe++]-128,ce[Oe++]-128).normalize(),Xe=ce[Oe++]/18100,De=ce[Oe++]/64,B=ce[Oe++]/255,Ce=ce[Oe++]/255,Fe=ce[Oe++]/187,Ge=(ce[Oe++]-128)/411,Ue=Ce<.314?2:Ce<.563?3:Ce<.775?4:5;ne.setXYZW(Ke,Te.x,Te.y,Te.z,Xe),ve.setXYZW(Ke,je.x,je.y,je.z,je.w),pe.setXYZW(Ke,Ue+.5+Ge,Fe,De,B)}}function _(k,P,me,ce,j,I){let ee=0;for(let Y=0;Y<6;Y++){let ne=ce*(Y<3?.554:.778),ve=Y%3*.317-.264,pe=P+ne*I+ve*j,de=me-ne*j+ve*I;ge(pe)>3.398||ge(de)>3.55?ee-=.854:k.isCut(pe,de)&&(ee+=1)}return ee}let E=1;function J(k){let P=1-S(.427,.846,E),{s:me}=e,{x:ce,z:j,a:I,b:ee}=f,Y=U++%23,ne=Y===3||Y===8||Y===11||Y===19||V()<.151+.284*P,ve=!ne&&(Y<7||V()<.231),pe=ne||ve,de=Y===3||Y===11||Y===19,ze=ve&&(Y<3||Y===6||Y===16||Y===20),Ke=ne?k<0?.697:.66:ve?k<0?.79:.738:.347,Oe=V()<Ke?k:-k,Te=(ne||ve)&&V()<(Oe===k?Oe<0?.442:.757:.803),je=Oe*(Te?V(.094,.202):pe?V(.317,.334):V(.302,.319)),Xe=Te?V(.354,.377):pe?V(-.077,.079):V(-.09,.091),De=ce+je*ee+Xe*I,B=j-je*I+Xe*ee,Ce=Te?V(.117,.156):pe?V(.132,.173):V(.067,.118),Fe=Oe*(Te?V(.113,.819):ne?V(.655,1.6):ve?V(.407,1.45):V(.152,1.013)),Ge=me.v*(Te?1.026:pe?.98:.622)+(Te?V(-.197,.335):V(-.593,.517)),Ue=ne?.129*P+V(2.159,2.717):ze?V(1.7512,2.571):ve?V(1.202,2.035):V(.262,.961),Ie=pe&&V()<.716?V(.03,.576):V(),at=ne?V(.0086,.0148)*(Oe===k?Oe<0?.925:.947:1):ve?V(.0041,.00752):V(.0041,.0074),et=ne?V(1.312,2.212):ve?V(.484,1.337):V(.558,1.392),Ze=Te?.028*S(.111,.207,ge(je))*S(.007,.023,at*et):0,ke=ie(De+Ze*I,Ce,B+Ze*ee,Fe*ee+Ge*I,Ue,-Fe*I+Ge*ee,V(0,Ee),Ie,at,et);if(ze&&(ke.radius*=.897,ke.dye.x=Ie<.42?.58+.052*Ie:.116+.347*Ie),pe&&(ke.dye.w=ae(ke.dye.w*.986+.512*et,.352,1.906),ke.omega*=1-.441*S(.935,1.963,et),ne)){let Be=ke.dye.w,qe=Oe===k&&Ie<(Oe>0?.428:.783);if(ke.dye.x=qe?.583+.139*Ie:.041+.19*Ie,k>0&&(ke.dye.y*=qe?.84:1.131),de?ke.radius*=1.015:ke.radius*=P*.123+.66,Oe!==k&&(ke.dye.y*=1.247),de&&Te&&(ke.v.y-=.107*ke.dye.w),de||ke.dye.y<1.094||Oe!==k){ke.dye.w=We(3.67,.85*et*(1.23+.529*Be)),ke.dye.z=et*.98;let Me=ke.axis,Re=Me.x*.49+.18*Oe,_e=Me.y*.346,tt=Ue/6.728+Me.z*.057;if(de||ke.dye.x<.591){ke.omega*=.7382+.405*Be/1.91,Me.set(I+Re*ee,_e,ee-Re*I).normalize();let it=ke.dye.y*2.1294-2.2009,lt=$(it)*ee-K(it)*I,pt=$(it)*I+K(it)*ee,ht=$(_e),ct=K(_e);A.set(lt*ct,lt*ht,-pt,0,ht,-ct,0,0,-pt*ct,-pt*ht,-lt,0,0,0,0,1),ke.q.setFromRotationMatrix(A),ke.q.premultiply(X.setFromAxisAngle(Me,-ke.omega*tt))}}}}function oe(k,P){let me=ae(k.age/.45),ce=V(0,Ee),j=V(.73,.961)*(1-(1-me)**3),I=V(.39,1.639),ee=V(.231,.347);for(let Y=0;!f.clear(k.x+j*$(ce),ee,k.z+j*K(ce));Y++){if(Y===5){J(P);return}ce+=2.39996}ie(k.x+j*$(ce),ee,k.z+j*K(ce),$(ce)*I,V(1.41,3.181),K(ce)*I,ce+.462,V(),V(.0064,.013),V(.597,1.833)),U++}let le=.527;function fe(k){let P=We(1,k/le);return P+P*(1-P)*(.63-.367*P)}function we(k,P=e.stance||e.s){let{s:me}=e;if(f.begin(me.deck,P.angle,k,me.progress()),k<=0)return;p?.step(P,k,Q);let ce=Math.ceil(k*115)||1,j=e.area>0&&e.end<0?e.area*117/ce:0;if(!U&&!F&&j*ce>8&&(F=j*ce*.98,j*=.02),F&&e.end<0){let ve=fe(D);D+=k,j+=F*(fe(D)-ve)/ce,D>=le&&(F=0)}else e.end>=0&&(F=0);let I=e.area/(he(.32,ge(me.v))*k*me.width()+1e-5);E+=(ae(I)-E)*(1-Jt(-k*11));let ee=null,Y=0;if(j){ee=me.picked?me.daisies.find(ze=>ze.picked&&ze.age<.45):null;let ve=K(P.angle),pe=$(P.angle);Y=_(me,me.deck.x,me.deck.z,1,ve,pe)-_(me,me.deck.x,me.deck.z,-1,ve,pe)>.519?1:-1}let ne=ge(me.v)*k*me.width()*117/ce;for(let ve=0;ve<ce;ve++){if(W+=j,W>=1)for(f.at(ve/ce);W>=1;)ee&&W>ne+.48?oe(ee,Y):J(Y),W--;Q.size&&(f.at((ve+1)/ce),Le(k/ce))}}function Le(k){for(let P of Q){let{p:me,v:ce}=P;if(P.hit){let ee=P.bounce-P.elapsed,Y=We(k,ee);P.elapsed+=Y;let ne=Y>=ee?1:ae(P.elapsed/P.bounce),ve=Jt(-Y*6);me.x+=(1-ve)*ce.x/6,me.z+=(1-ve)*ce.z/6,ce.x*=ve,ce.z*=ve,P.q.copy(P.from).slerp(P.end,S(0,1,ne)),me.y=Ve(P)+3.364*P.bounce*P.bounce*ne*(1-ne),ce.y=3.364*P.bounce*(1-2*ne),ne===1&&(P.hit=2,ce.set(0,0,0),Q.delete(P));continue}m.copy(me);let j=Jt(-P.drag*k);if(me.addScaledVector(ce,k),me.y-=3.364*k*k,ce.y-=6.728*k,ce.x*=j,ce.z*=j,ce.y<0&&(ce.y*=Jt(-k*P.drag*.468)),P.from.copy(P.q),P.q.premultiply(X.setFromAxisAngle(P.axis,P.omega*k)),f.bump(P,k),f.instep(P,e.trainers,k),p?.snag(P,m)){Ve(P),ye(P),p.balance(P),Q.delete(P);continue}if(ce.y>=0||me.y>.19)continue;let I=Ve(P);me.y<I&&(me.y=I,ye(P),P.bounce=ae(-ce.y*(.062+.012*P.dye.w),.088,.227),ce.y=3.364*P.bounce,ce.x*=.423,ce.z*=.423,P.hit=1,P.elapsed=0,y.hit(P))}}let xe=Lo(),Se=Lo();function Ve({q:k,p:P,radius:me,dye:ce}){xe.set(0,1,0).applyQuaternion(k),Se.set(1,0,0).applyQuaternion(k);let j=ge(xe.y)*2.21*ce.z,I=-Se.y*(.033+.814*ce.w),ee=he(ge(P.x)-3.4,ge(P.z)-3.55),Y=.047*S(-.022,.012,ee)*(1-S(.089,.132,ee)),ne=I*1.570796327,ve=j;if(ne>j){let pe=j/ne;ve=.636619772*j*Math.asin(pe)+I*Math.sqrt(1-pe*pe)}return Y+me*((ce.x<0?.619:.378)+ve)}function ye(k){ge(xe.y)>.997&&(xe.x=k.v.x,xe.z=k.v.z);let P=Math.atan2(xe.z,xe.x),me=$(P),ce=K(P),j=Se.x*ce-Se.z*me<0?-1:1;A.set(j*ce,me,0,0,0,0,-j,0,-j*me,ce,0,0,0,0,0,1),k.end.setFromRotationMatrix(A).multiply(X.setFromAxisAngle(se,.182*K(P*21.817))),k.from.copy(k.q)}function Z(k,P){let me=0,ce=0,j=0,I=P?.position,ee=P&&!(e.detail>=4)?(P.projectionMatrix.elements[5]/.015)**2:0,Y=R;for(let ve=0;ve<R;ve++){let{p:pe,q:de,dye:ze,radius:Ke}=te[ve];if(M.center.copy(pe),M.radius=Ke*(2.51*ze.z+1.85)+.021,k&&!k.intersectsSphere(M))continue;let Oe=I?I.distanceToSquared(pe):0,Te=Oe<(e.phone?12.96:26);if(Oe<ee*Ke*Ke&&ze.x>=0){T.setXYZW(j,pe.x,pe.y,pe.z,Ke),h.setXYZW(j,de.x,de.y,de.z,de.w),L.setXYZW(j,ze.x,ze.y,ze.z,ze.w),j++;continue}let je=Te?ce++:--Y;s.setXYZW(je,pe.x,pe.y,pe.z,Ke),i.setXYZW(je,de.x,de.y,de.z,de.w),q.setXYZW(je,ze.x,ze.y,ze.z,ze.w),me++}let ne=me+j;if(ne){let ve=function(pe,de){Y!==ce&&Y<R&&pe.array.copyWithin(4*ce,4*Y,R*4),j&&pe.array.set(de.array.subarray(0,4*j),4*me),pe.clearUpdateRanges(),pe.addUpdateRange(0,ne*4),pe.needsUpdate=!0};ve(s,T),ve(i,h),ve(q,L)}if(j)for(let ve of[T,h,L])ve.clearUpdateRanges(),ve.addUpdateRange(0,j*4),ve.needsUpdate=!0;O.instanceCount=b.instanceCount=j,w.visible=G.visible=j>0,v.visible=ne>0&&!(e.detail>=3)&&(!a||Q.size>0||!!p?.caught.size),g.instanceCount=c.instanceCount=ne,d.instanceCount=me,r.instanceCount=ce,C.visible=ne>0,z.visible=me>0,x.visible=ce>0}function N(){E=1,f.reset(),y.reset(),Q.clear(),p?.reset(),ue.visible=!1,R=H=W=U=F=D=0,V=ft(9971),Z()}return N(),{step:we,reset:N,sync:Z,emit:ie,handful:re,active:Q,pieces:te,loops:p,mesh:z,strand:w,ends:x,down:G,flight:v,get count(){return R},get emitted(){return U}}}function li(t,e,o){let n=new Lt,a=0,l=new Set;function p(d){l.delete(d),d.wake=null}function m(){n.reset(0),a=0;for(let d of l)p(d)}function f(d){return d.wake||(d.recorded=!1,l.add(d),d.wake={x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,bx:0,bz:0,foot:0,stance:0}),d.wake}function u(d,r,s){let i=f(d);i.vx+=ae(r,-.21,.21),i.vz+=ae(s,-.21,.21)}function y(d,r,s){if(s<=0)return;let{s:i}=d,q=i.blade!==!1&&i.phase==="mowing"?i.v:0,z=Math.ceil(s*120-1e-5)||1;for(let x=0;x<z;x++){let c=a+(q-a)*(x+.5)/z;n.to(S(.054,.369,ge(c)),17.672,s/z)}if(a=q,i.phase==="mowing"&&!d.reduced){let{x,z:c}=i.deck,v=K(r),b=$(r),O=S(.163,.818,ge(i.v)),T=.278+.722*O,h=1.568,L=he(0,Ae((x+Ht-h)*e/to)),w=We(e-1,Ae((x+Ht+h)*e/to)),G=he(0,Ae((c+Rt-h)*o/Ut)),g=We(o-1,Ae((c+Rt+h)*o/Ut));for(let C=G;C<=g;C++)for(let H=L;H<=w;H++){let R=t[C*e+H];if(R.cut<=d.clock)continue;let W=R.x-x+R.dx*.464,U=R.z-c+R.dz*.464,V=v*W+b*U,F=b*W-v*U,D=V-ae(V,-.661-.113*O,.212),M=Math.sqrt(F*F+(D<0?15.643:2.918)*D*D);if(M>.674||ge(F)<.17)continue;let Q=T*(1-S(.388,.674,M))*S(.17,.314,ge(F)),te=Q*R.h*(.241+.149*R.k)*Math.sign(F),X=-.0688*Q*(i.v-.093*i.turn*F),se=f(R);se.tx=te*b+X*v,se.tz=X*b-te*v}}if(d.trainers&&i.phase==="mowing"){let x=S(.087,1.14,ge(i.turn)+.864*ge(K(r-i.angle)));for(let c of d.trainers){let v=c.shoe;if(!v)continue;let{a:b,b:O,u:T,v:h,left:L,front:w,up:G}=v,g=ge(v.vx*$(r)-v.vz*K(r)),C=he(x,.439*S(.651,2.621,g)),H=.243+.369*C,R=.121+.086*C,W=L-.067*b*T,U=w-.067*O*T,V=H+.318,F=he(0,Ae((W+Ht-V)*e/to)),D=We(e-1,Ae((W+Ht+V)*e/to)),M=he(0,Ae((U+Rt-V)*o/Ut)),Q=We(o-1,Ae((U+Rt+V)*o/Ut));for(let te=M;te<=Q;te++)for(let X=F;X<=D;X++){let se=t[te*e+X];if(se.cut<=d.clock)continue;let A=se.x-W,ie=se.z-U,ue=se.dx*.616,re=se.dz*.616,_=ae(-(A*ue+ie*re)/(ue*ue+re*re+1e-4)),E=A+ue*_,J=ie+re*_,oe=E*b+J*O,le=E*O-J*b,fe=oe-ae(oe,-.102*h,.102*h),we=le*le+fe*fe;if(we>H*H)continue;let Le=(1-S(R,H,Math.sqrt(we)))*(.979-.079*S(.079,.171,G)),xe=f(se);xe.stance=he(xe.stance,Le)}}}for(let x of l){if(x.cut<=d.clock-.08){p(x);continue}let c=x.wake,v=19.93+51*(.345-x.h)+3.51*x.c,b=5.974+1.713*x.k,O=Jt(-b*s),T=O*K(v*s)/v,h=O*$(v*s),L=h+b*T,w=h-b*T,G=(b*b+v*v)*T,g=(c.bx+c.tx)*.5,C=(c.bz+c.tz)*.5;c.bx=c.tx,c.bz=c.tz;let H=c.x-g,R=c.z-C;c.x=g+L*H+T*c.vx,c.z=C+L*R+T*c.vz,c.vx=w*c.vx-G*H,c.vz=w*c.vz-G*R;let W=c.stance;if(c.foot=ae(W,c.foot-s*3.66,c.foot+7.56*s),c.stance=0,c.foot<=0&&c.tx===0&&c.tz===0&&ge(c.x)+ge(c.z)+.045*(ge(c.vx)+ge(c.vz))<84e-5){p(x);continue}let U=c.x*c.x+c.z*c.z;c.y=ae(.48*(.22*Math.sqrt(U)+(.963*U+x.dx*c.x+x.dz*c.z)/x.h),-.037,x.h*.539),c.tx=c.tz=0}}return{reset:m,step:y,pluck:u,touched:l,get air(){return n.x<1e-4?0:n.x}}}var ci="/+//9f/99f//////8dv///////////////n//+T///NmiP9+////3f//9v//////////wP//////////xuvW////////////8rj/k///////////vf///7TNx8Oi//////v//7P//////7r/////6f+5cqzE9vnD////b17////////66fDs5eW0uv//zIKt//7/8P///8/////m///fyP/////////9/v//3fTo/f+x/6jN////6////2JzqOr//f//6/PZ0/3///Lyh3b3///////UjP/L9JP///H//+6hquGo/v////67/+n//6D5///////////48f/1/4n/xtq16WH+z7D/z9T/mK9b0pPQiv3+35f3pIf/yNm6Ydil8+3/////87yD+37Qia7Z//+t/9tz6t33////yXXM///XyNuE4P///5r37v/Y/P7i//Hk//GxxrNnx9qo++L//8ebsf//oNTw///N6dOHxNeq/v//q/9//7f6u9qjtKr+////2Mi7/9LY////mLmn7bvW/////+v////w/nH58//VUfb99//1kfWOw5vw1ejW4a+3qq//y3L3/9r/+qqw2GW4kef/kM3//8pj///8mP/HxP+3/4j/9PTutf/9tNHpwI11+/+Z/7fc///////8/6HCUZrLlfP//9S1Fna+/5zn3OSdxf/j6oKO8XTx/f+30ZL/5v/nwujc+u3l++z/4/rG/7HLT/+z7OT/sN7+5P7T+pTduH3//3/k94fw//+n9aPj/72Js9z3cP+52JqN07b/sXiCrNj/1m7x7dT5uMS4kv/////6s834mJz/0OC0xub/w7rdve53jM/E+///6Z+rb9lvrP//vf9zx/tt5/////HwzMTUmdT84Obpzv+w/7+u/51yzOqv/9P2okpgqb7/9vn//97nr9vf8Nb79//Y/+nL+urs//zd8rT//v///79daqzPvSic85f/+vT/0f////z/pdDMb8Sq79nytf///56ITZ6AzaXtxmTh6MeGz/75/+fI3LOt0Xv548PK+Oz+//7Jp//q0+j/pu6l68zFkf/K98C7n5ek/8n//9//56v//////+WIo+6k/+3AjP///+3/zB+YyJ/X9oTk+8Zu43zL8vKu6VDn4JbGo//W/dT7/PvM2Y7M6eOK3MW52H5x/+T/5Xrmhcb//////9d4k+7//////6jRmu7F/v+9bdlJ97qg/7Pk5qDw/7vVrcXV0rbR+4b/59Jytqzk//bi5PPY2u293L3vwqrq33iyuubi1f/byXFkwdjg2v////+/eoC+5f+M///J/ffS////opTn44z1//7s////3Gan/7Zyvv//yP2c9vd+4rWw4eyj54T2tfjnxv/DZsBlx//p/+rvyP+w1Kp6pTqh4//Rrv/ptb3uvnedWv////K6uerIr0nRjObx/+jy+v+5e9e68uRiwcPH/+2955bZk9aTyqfd41xciZbM8H3/0+3Xv5iBnf//9+Dp7c7V6v/Acsr///X2q7GasbH/2v/6/49il9Ds///Nxd+gucbInKLHVqzM+aj/q/no5cf0o/+8+97m0ee2/bG0xuzur7eesbKcf6fi0n3/+vTXtsG86MGy+uP/t/+DoWOVq//y//////brnuHd//+nnWvuqP/TuLzM5eHb9vH/////mMzz/6XU4/H//6D/69bD0P+Thf/Qt//ZnrLire3Smv/my+a96JvLq//Cu/+jruPdqy+X/////+r/3v/stM/5xv3//KD/1dy3g//dju///7Typ2Xb8//p/P//0////8p2pJzh/Nj/1qjw6YrfyZ3bzf3//8HIuWvKxqn///9myMTzeZ3F5v/2///i+Zz/1+jD24Tvr621y//z/5ys8dev9Op+uYD4/7P//dnu0rj///+i+OCcs7fqof+DbP7n1LFNlf/K6MzTvMnk1kL//8Je0P//03z/6O2S////+Oj+/9H//67z4aH//Gn/s97/0s3N39adtqu9X/ax56NjYtKqsWpT6rZtYMGLwe///87MoKrFmK3///7gnoXAo7R48ut5TLibv6nB06Zy////////8/X//////5uQ5M62p//8///Ku/7rd//W6NTbidumgtPvjvT2upyPZ3iX5v//7P+LndpVYrH/7/+ozt7kz67Off+HbLPWcGWqnt7Q//z///7/q5/xpO65/558ocSm4Ib/2///sE6KtNfW4PBurrHna23Q///Kc4m6xei/3crS//++3W3DvWeg/72clv+ktceTif+6lZ3AeJh+pvOUxv+8////xYbigerApKHg96v26f+dqdb8gLDlrNN7qvi0idBZx5DKwNfhodSkn7Sa/9f/96aNjE1b5ZBhm/+byeLufKzVr/b/hGvIb51+kETb/+C98vrI3P+4ceKmsqK4cGWsrv/9tuXnlMn1//+3/v/szOK3q8/MfL/B5uh9bl3DwerEeOHZyqpQgIK6esS/pIHpfrDH////5u7+1oeNyoQj///Wcr5afv//1Xprd77L/7zhov3g6PhfrmubytXc0dX/3fJj+c6auGCL0v3/6P+xgrjbYnyOt7BZznvQpcHLj2Gzb/DjZc7ZhovBuHjEy6Zdg7CfoKg8sND////uyEHThr60ls3Ljf7j4Y3U17aC9NTI/vP//HfP+6S1r47h3///pa/lrayEPHtWb3ySXZDMjM69poKZw1Fw/6V2fUuCktzsnf+/q2zW4JYWlP//7ffrzL5nzvqOzf2n2aCfjcLV22mOvb7l////obNp//Rl////ypWpx//s5ZOQSKiVbf+JbYieqsyGxv3B0/+Pw4Z9e4G6stjGxHeJtU6wMZn////xl//015+O/7Ooqf/A1+ed8r3ZqP7//97/gtLi69z1+vm6/8LY7MnUwL+dm7+hgr+ehv9jaXeRmsqmzP+to8zChGmkmv/weJbLfXuA65xHgP/W/5fB/1P3rar/tP/1+OiIxtKdxf/J1tvEmv/4uLp07ZxtJaur02DC/41723uK2JSr4a1EjrI2koCo8L3/8aT6/pTytP//tmmapqTA1H7/////////38zIcsXA+/qvoL/08f////+5nMDarfH799ri/8zQrKeor9C34v/cc7356mytrsaf/6mFSrSR//+k3rz8m/3G////99SWVWSaaf3A///5/////v+/rLn/do9r8tj38P7//f+rirPn5rPghv/gunuvvWe0g4lh+bPm7IH+/9bpidSjUpLTGGC0///Z6biUe9ip/////7OFkIx8po+Vl93///+N/8/XtdD//7rKZuLL3/Pm/sD+YFi3v+K2j8Tm8Na2y77dpO6ItLHIkNmg//+q1GfquXi2z1+m4ur/+7yfmm629P/h/1SpeMx7qnu+meX////OmoWJ0eiix8rFvtb9+P/a//KBqqurd8hw+/jJk9+H9bmMhv/T3LSksc7///j/vLLokHHl8v/7qqv//+ng/6jC6f//1tactv9/i5lffP/////////isePI/4vD4dH/sv//r5iUp9qS44uUzP9GnkKJd79SleX/w3B6t2ex/7D/7MZ5rfmxrNf7zf///+Gr4tX/+NH//9Co+Gn9n2jbk///////+////o//tf/x//29///B0Y+oxGCx8M3Q///x2mR9lp3Gxrf+//dl9P/Uw1jfjH3n25zR1IS+9f/L///f////ruLqv//u2LaKzrP+///////////////Qh43WseiouvD//73pjK//bo///9/0osFhytujZ//gtP+T///jzKqFo2D/1ff///r4yPPO/8iOvv/S//f3/7bq+EzA+/fb/////+j//////43i4P+oyav0uLnWppfl/v/h1v//zaCK0N6/fdzbb+rezuD/o+r141anl7Shzcr/3P+jxqv//9n/79O+////4PT59//elZnqju///7juuM3/////mOV+//+WZaC5aLH0+6L4//f/t8LFwODnw5DOpLVJusP//6/af6iOXcmOZLd/1//h////7bP///nDr6X//+uul9L/oNrX/7x8////7f/2////5P///7aZlnEuxVrG087o3NSqaviUvq6bk6+X/pLh/3X/5N2mQ2LgheLFd+S5////////////78Cott7U/f//9+SptMfC9v/A////Xbb70P/////I2u3Ppk2yUWmR/5Tk7e3X//v/meqe/6u765by54PP3//Da+9/oX166Pn///v/9///////df/sbZXs//hz4v9B65XKgeT/YJt81v/X3ML//////52UXq3Bnf/l//2fuX+Lgq3+tODb6JrWI8ZyW7vQ6oKYscO4kWbPi/+mlLiq///l////kvf3u+PDq+//odz9/W+0vu7AlbOgyv/Ie/H/////o6iq3fKgfrTlg7Glffme0lht6r7LeOKnjdvqozvWv67A3JPYy/////T//863qtHV2v/81nmnyL6J0dazPJGNlrbisPf/hv/P6f+h7P/si//L/FN320GOsoL0/69bja2wsbuv9tT/uclrvoez//DzqayUrpi/lMNW/5rU///lqP+y///prur6sa7//4r/ruS3Z8H/zv+gu///cGi5VqXY4P///7/DgN+UI1vw//98wZpllXj/3p7/24X75//3m2pxq77hsK6pY////77Dwa//rv////+X/a/e3t/A3cr/9L7/zpvp/+TWwc3ipIWwlqiW/////83UvrCNqM2C/8GXk56NwMNw6qZUqJjsp/+i/sTdyVphlK2J6//+7e3/5P/Pvoj1/7n/8Of6lGZFxMapwcrIZMyCsJT/////r///xOP/tf/////e/8uSz9n0V4f9tf5Zqv/q/9/BivjSoP/2346W/Ipa4OaU//ty/9n//+aoz4h+pP/5/5vP/4rh/v9zzb/CwOTX4//1u/mn/9Ok9f//rfX/x///////3vL/q2DmzLZ//37dh7L/56jK5X54cb7hgraai+D8/4n23Ob3ocb/1ujZ7f+2vsH//6/5///Wx2P/lrrayv5z96iW4b//7bXt/+r/7P///////9OJ7P/67Nb/ibW0atOa4qT//rHLgrrX77F2YP//lMnOx//cn7z//8/xpf7XylD69P////7/2KTZyci70Kbt17jl/8v/g3yi////////8f/////9/6ysmPH2heDN7MeoxUT/yKZvWoOcfqL80uHn+ZX/u6fr7P//vPz55I6Mkf+r5KjL+6r8SWqFn8N7xZHpscbo//////+i8////7XXfP////X//fz+1Kyzt/Rkz2U/OdHHkf+1zrc0hPO9pP+x3/+y/9D/9OCepdT/qfmFrv+9yNFo82ny5P+2t8dIhlLXvMzY2f//9LaxjLGUtOz//+P/x8myre7//sSBxf58usXvbv+Iln/AgHe0i9nw/12H6or/3v/3/+916f//////66L/y6OB4tKf1Jr1e6fDa5jVwej///////v//7l7//bJ8/v6/7Pw///R/8GSRZjvz269/7G+/NSua6XY957l/vuo7ZWh5pTl//7Orc7/9O+p/7/W+5rc7P///5Kcze/hzPaqc1v/2bGdoPT/faf/8pb/8qj1/5n/////1lZ7PJo6eYp3fGy+//Sp/++nTNX/6ayz//3/1PzO+P/6///R///Rv8ucv73Y3bro5db/vNlpmuecj9r6//jpz8GS//r6//H////Q/9v///9+/8FKNpm64Xrb/5zjpUu17+rQ4/37///O9f++1LD/6P/75O3/3NW66ba0/8bE+97KwP/7r/So5sb29v/I///12fLcv5b/vbTb//7//3nM///1hNi1kJ15uP///1z2dP//uaB+/2//tK/e/+2q/17p/9b/s23//uj/6Nvc3ojiqs3////KW6mrnpro0P/x//+ghvCJ///3kfzWw8PneP/8/8j//+V/14zQQuCRWMCOatKPwOr/0LuS//bMz9/v5e6O/8aF/9n/2KZmwLa6muXn///w7v/908zu8//F++79iOv/78x/6vX248T///+59qKx///////J////qv+4yK+Uvt7g7Ob//+Wf/umivPHE5ae57a3/VJaV///9/736+fT/r+ruyan/XG212Pya3v///6XImrHWj9PhmXr4rvny3pBrqeuV////////4Lz9oeXR/4uwcNz4pL2iY6vZzNX6s97////gnqPu/v/v/6fD9Nn78MryV8LGvdaj6P/T//+c06va/73R3oBwfd3/5////+Hr///f/7P///+bsf/L06N9/P//3mG5PIii7dihrsmv1fG8///G/8Kl2v/T/9HK6v/lrPPajaP/fczV2Jeouv+2luL/wYuI09zBT5HC/vDV//+Qtanju///////nt2Xa+ihybrfvE2Hard3hsu7//D09v//0v//+pn/5tn/mP9iweHS0Ova+ab25rVehu///9P/3eBn/6z/x8jF4Zmi59/3wan6sLeq27P/////lHuwvMX9/obMpKrCwm2YdZmdYrOptP//xD7/g8Pj0/Pg6e7Cdsec/7+64Ocypqf5p4q/4J22lpN9m///tcLT8b3X/+alp5WqmOvo/+3//5r/knv//8rj/7BNvav+/3ef/qTkurSG6c6h/5m6i7Ckzemt+f90462Jz4/5hvPrkL3bmJuPRcDy/8jVwG6E4cSexuLA/5DL54fArtjP///UwuT0///s//qp1em9i+T2RKOVrar/4r/x9//X/////0H/vX7k///Vx/DLzYF+nMOm+KCnQv//y8LcUMbF/513kJ9g/6b/f/+/vNyds7yyqsb/07z26cr/6v/QqOz/57+s//akx/r49v//3eiP/+z//9Ce89D45pvw/6iKwPe6kIH/t4fZm7nd+Mmu////4m/Qrq7h4+L/+f/Lg8P/f4fu/3///5///61m////uvZdrOD/lZjenbj/4/+hsLXajmzL/7Tl/6bf4bS3//v45f/J/OBqo///hfamwpX75YyqxLrEcHLJ12jI///Rj4S4//9h2P+zg/69///t////8//n5J/Ci+e+83Oz/4nzlf9wlM1l0qb/4//S/+Po/9nS/7fc9u7/0vzg9////M7shdKbYcFPr9P/tv/Orf3qs3rSzP//lKuzkZ6g/fj/0f+tg8T/cd3RjMjth4/FsY////+o/1TLtqPm/+//tf/SrLb/7/+W/3T+/7P/vOrG/K/81+eP/zxysUbK27///6Ps/0/O1Nre393N//9s///i////Zv/9t9j//4roocLDz///67Lfp/64esTOlOXn2W3//93mmfHVgdrU7qL9uuN899a0gq9LsrDxv+mjkLqM7/vjbP+HwfvRn/7/sv+puNL//////////8GT5aKYdbqO2t7Z+v///97O6vDRwleHyX/La4eykqLL3dR//6nXsMy+1P+fa6Smk7Sv0bD/2dP//v/21fT//1DLx5bLs/+l+Lr//////////+P/jLr7u9okqKL/rejF/+He//iB8Yitvv/cU3uzyreV/9//682j3tR05tD///+o3sT////Jjtj/x+KT6mv8mf/UvKeKtYz0/47L//nx/////16enl/L1JOh1equjuWX/8Tj9rO0Wb3193RI7pOS96apysD/y8T7a/zI6dd7+eP/8//o1bn//Obt+rGV55CJO9ej1P+W/93H///+svPS7f/////WcHCqqrXD0tXbkaaY////u5Ty/53GvpvsmcD/i9D/o6P///+9////hr750o65/+3hy/jXsdDLYOK7tfL/XeNlZp7IltqcjXiT9p/M0v7///90qf//6f7i0P+gmt3/5eHzma7F0rCbuXOOreSZ6JbMs8///8v/8tX64uub7Pnd/+3//+i9jNGGyd//w/z/w5yQuc1S///o4rv/3+jNm+uiuf///8D//7+S55Py7P//7v+35v/D//9yxp3tt8bK7f93sbefrf/i/+KbwfTDeNX5u4He08H4fmXR09zCvqi6ssf/rqU0mvuuYnC5reL86L+o/3/X///////s0o//27b///+e/8nH6v/i///b9f/K/5a/mLv/7//t/4D/v9zSgXHk3rb/w/90/7KXSv///1zspsLq6+iffJb//5bHkomx/8vK0dj+//////+///+x//+P+rKohNOJwaXh2V/X53f+yv/////B9Ofy/8/uy8L/2Glpk83o0P/V2Za336rY+Pv36Xn/h5uRe+uR///u3MFJ6Kud++n/6P/V//nt/5+qr//43/+8jf/S2Gz/37fHh8uV//+n/sT+uXj/sdDN+dL/y/viom21gaL51Knm/f/z5fXb9tuc+P/r+Yz/zP/u///LzqKX//7Z9////8rV5f7u/9qy/++4y+n7r9v7uH+Gv8m1/eCh/9jL5NH7tP/wkv/g9cd0wuG4kOLSvP6m6sqUvMD//K7f2v3XsuXR0rP///DdkuuzvxP////83f/a/+T////dn8TWqf7/6dj2vkzS////us3++qaf1Zi48q///9f/vMxfkrueaM3/6rrQ9+a2eqfDp9zF9LTB/8nmz7D/rf+X6KmqtYRlw+n0/9r/////y+//0rOF0N/r6f/1nZhO27nKwf+89pr44HD2yuH3/+T/ueX///q42bi+/63F8rb//97ky1LSqtSYx93d3////6z//+qugv9/s///89vc/9r/wb7uoNG/zf72///mify3xW3/zKzRwt3/+qtih6X7////scas///Zzr30l+fJtObwx9uo/7HzxtOp85ri4e//3v+wxa7Hl+Wh9v+HiP//l47/wvysyr+d/57mvND/vObR/v/8/7D/kvP9mrzEq8bAjpWK057//8P////HxVr/eNzG/3z/6f/7jNOjuH/mx/+m/2aM/bz/6qyNvO7d/6votP///+a16f+c3Z7/l5hXuZHf/f/UyOu5s///98HQ/6vAjlfN/91hdXnD39TMYf6awaHblv/s///967v73v////3F6v+L9MG4665m2//E/9Pxktn////v5P288dTOmpvKy//42v+whubN6f//uLb/nP9mhNr///HP9mX/gv9kzGyU++qH/8X0/8r/kf3//7L/9f//ne6llf+u9crVqFD68f2h5G3////4///u/9b/kdP//////9zz+87m//H///+qpfHXWOu2pLPltJdLw3DO3Y3p7vj///H//+6/Q8L//9v//P///+T//3j4/cP/vP30lv//0Mjd//////////+91u/////8///9mv/////////44rn//8Kqbu9bkdP//+KNzcjX5/////7zyf/1zdj////8/////////8b////caelt/97s2v//JbX/////8f/////H///////8/9b//P///9T////////Ryqv/6P//9/f//////9H/////wf//3/////+y////////////9P/////////////9/+aw//8=";var Or=.7,Ys=11,ui=.491,Is=Or*Or,Z1=1/(14.78*Is*Or),jr=.0912,ms=12.8;function fi(t,e,o){let n=atob(ci),a=new Set;for(let f=0;f<t.length;f++){let u=t[f];u.freeX=u.freeZ=u.pullX=u.pullZ=u.skyX=u.skyZ=u.sky=-0,u.slot=f,u.midX=u.dx*ui,u.midZ=u.dz*ui;let y=.071*(.13+.87*u.h/.351)*(1+.135*(u.k-.5)+.4*(u.flop/u.h-.267));u.sag=Z1*y*n.charCodeAt(f)/255}function l(){a.clear();for(let f of t)f.freeX=f.freeZ=f.pullX=f.pullZ=f.skyX=f.skyZ=f.sky=0,f.opening=null}l();function p(f,u){let y=Ae(f.slot/e),d=f.slot-y*e,r=he(0,y-Ys),s=We(o-1,y+Ys),i=he(0,d-Ys),q=We(e-1,d+Ys),z=.747+.678*(f.h-.27)+.174*f.k;for(let x=r;x<=s;x++)for(let c=i;c<=q;c++){let v=t[x*e+c];if(v.cut<=u)continue;let b=f.x-v.x,O=f.z-v.z,T=b*b+O*O,h=b-v.midX,L=O-v.midZ,w=h*h+L*L;if(T>=jr&&w>=Is)continue;if(w<Is){let g=1-w/Is,C=g*g*g*v.sag;v.pullX+=h*C,v.pullZ+=L*C}let G=v.opening;if(G||(G=v.opening={x:v.skyX,z:v.skyZ,y:v.sky,last:u,stamp:u,vx:0,vz:0},v.recorded=!1,a.add(v)),T<jr){let g=1-T/jr,C=g*g*z,H=.26*C/Math.sqrt(82e-5+T);G.x+=b*H,G.z+=O*H,G.y+=.109*C}G.last=u}}function m(f,u=!1){for(let y of a){let d=y.opening,r=u||f-d.last>.849||y.cut<f-.08,s=he(0,f-d.stamp),i=r?1:1-Jt(-38*s);y.skyX+=(d.x-y.skyX)*i,y.skyZ+=(d.z-y.skyZ)*i,y.sky+=(d.y-y.sky)*i;let q=r?0:Jt(-ms*s),z=y.freeX-y.pullX,x=y.freeZ-y.pullZ,c=d.vx+ms*z,v=d.vz+ms*x;y.freeX=y.pullX+(z+c*s)*q,y.freeZ=y.pullZ+(x+v*s)*q,d.vx=(d.vx-c*ms*s)*q,d.vz=(d.vz-v*ms*s)*q,d.stamp=f,r&&(a.delete(y),y.opening=null,y.recorded=!1)}}return{expose:p,update:m,reset:l,work:a}}import*as bt from"../vendor/three.module.min.js";function Bs(t,e,o){let n=(1-(t.z+Ut*.5)/Ut)*1.2,a=1-S(n-.03,n+.072,e.curtain?.front?1.2*e.curtain.front(t.x):e.end);return t.picked?a*(1-S(.037,.28,t.age+he(0,e.end))):a*(o.daisies[0]===t||o.phase==="ready"?1:S(0,.29,t.age))}function j1(t=!1){return t?[[.299,.473,.392,.673,-.147,.318],[.25,.185,.389,.693,-.083,.224]]:[[-2.683,-2.921,.445,.839,.679,2.91],[-.337,-2.942,.435,.632,.674,-.225],[2.866,-2.807,.461,.818,.649,.111],[1.287,-1.292,.43,.768,.658,-2.976],[-2.098,-1.337,.462,.936,.291,.22],[-.468,-1.932,.425,.755,.426,.599],[.893,-.386,.452,.513,.849,.257],[1.019,.217,.445,.495,.822,.023],[-1.956,-.657,.453,.894,.462,-.089],[-.744,-.634,.445,.875,.552,1.505],[1.948,-.987,.421,.61,.646,.551],[2.905,-2.409,.447,.824,.604,-.429],[-2.048,.605,.42,.905,.623,-1.814],[-.764,.646,.459,.681,.38,.966],[.864,.516,.443,.945,1.082,-.111],[1.638,.594,.441,.531,.599,.129],[-3.247,1.201,.454,.815,.61,.146],[-2.851,2.294,.446,.675,.583,.483],[.803,.764,.422,.367,1.167,.091],[1.404,1.01,.443,.627,.62,.098],[-3.041,3.035,.439,.887,.576,.237],[-.39,3.333,.397,.674,.541,.286],[-.786,3.161,.36,.57,.532,.156],[2.446,2.798,.457,.93,.576,-1.28]]}async function pi(t,e,o,n,a,l){let p=[q(),q(),q()],m=await jo("daisy",812,48.8,l?.297:.336),f=Array.from({length:46},()=>new bt.Matrix4),u={...t.uniforms,uBones:{value:f},uCount:{value:0},uOnlyArms:{value:0},uFinder:{value:new bt.Vector4(0,0,0,0)},uSettle:{value:0},uRoves:{value:!1},uBodyNap:{value:1.19}},y={...u,uCount:{value:1}},d=[],r=Array.from({length:28},()=>new bt.Matrix4),s=new bt.Sphere;function i(F,D,M,Q=!1){let te=new bt.InstancedBufferGeometry;te.setIndex(F.index),te.boundingSphere=F.boundingSphere,Object.assign(te.attributes,F.attributes);let X=D==="LINT",se=X||D==="FLEECE",A=new bt.ShaderMaterial({uniforms:D==="CAST"?y:u,defines:Q?{[D]:1,VELVET:1}:{[D]:1},vertexShader:vr,fragmentShader:D==="CAST"?"void main(){gl_FragColor=vec4(1.);}":yr,transparent:se,depthWrite:!se}),ie=X?new bt.LineSegments(te,A):new bt.Mesh(te,A);if(ie.frustumCulled=!1,se&&(ie.renderOrder=X?6:5),X&&!l){let ue=2*Ae(te.index.count*.0128);Q?te.setDrawRange(ue,te.index.count-ue):te.setDrawRange(0,ue)}M.add(ie),d.push([ie,D==="FLEECE"?2:1,D==="CAST",Q])}i(m.plain,"FABRIC",e),i(m.plush,"FLEECE",e),i(m.ends,"LINT",e),i(m.caster,"CAST",o),l||i(m.ends,"LINT",e,!0);function q(){let F=new bt.Mesh(new bt.PlaneGeometry(.989,.989,6,6),new bt.ShaderMaterial({uniforms:{uAmount:{value:1},uTime:t.uniforms.uClock},blending:bt.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return F.renderOrder=9,e.add(F),F}let z=j1(l),x=new Float32Array(z.length),c=new bt.Quaternion,v=new bt.Vector3,b=new bt.Quaternion,O=new bt.Euler,T=new bt.Vector3,h=new bt.Vector3,L={x:-2.998,z:3.661,fold:0,v:0,wait:0,pin:!0};function w(F,D){let{x:M,z:Q}=L,te=0,X=(se,A,ie,ue,re,_,E)=>{let J=M-se,oe=Q-A;if(J*J+oe*oe>1.34)return;let le=ae(J*ie+oe*ue,re,_);te=he(te,1-S(E,E+.086,He(J-le*ie,oe-le*ue)))};if(a.deck.z>2.827&&a.deck.x<-2.127){let se=K(a.angle),A=$(a.angle),ie=M-a.deck.x,ue=Q-a.deck.z,re=ge(ie*A-ue*se),_=ie*se+ue*A,E=(we,Le,xe)=>He(he(0,we+xe),he(0,Le+xe))-xe,J=E(ge(re-.283)-.054,ge(ge(_+Wt.offset)-Wt.radius)-.117,.031),oe=E(re-.278,ge(_)-.329,.131),le=E(re-.194-.033*a.progress(),ge(_+.448)-.115,.032),fe=We(J,oe,le);te=1-S(.01,.083,fe)}if(n.trainers)for(let se of n.trainers){let A=se.shoe;A&&A.up<.238&&X(A.left,A.front-.059,A.a,A.b,-.103,.109,.171)}if(F.y<.36&&F.z>3.21&&F.x<-2.48&&X(F.x,F.z,K(F.yaw),$(F.yaw),-.147,.22,.134),te>.921?L.wait=.072:L.wait>0&&(L.wait-=D,te=1),te>=L.fold)L.fold=te,L.v=0;else{let se=Math.exp(-14.16*D),A=L.fold-te,ie=L.v+14.16*A;L.fold=te+se*(A+D*ie),L.v=se*(L.v-14.16*D*ie),L.fold<1e-4&&(L.fold=L.v=0)}}let G=z.map(()=>({x:0,z:0,dx:0,dz:0,hold:0,rest:0,load:0,ease:0}));function g(){x.fill(-1),L.fold=L.v=L.wait=0;for(let F of G)F.x=F.z=F.dx=F.dz=F.hold=F.rest=F.load=F.ease=0}function C(F,D,M){if(!(M>0))return;l||w(F,M);let Q=K(F.yaw),te=$(F.yaw),X=1-S(.192,.409,F.y),se=n.stance||a;if(n.end<0&&!l)for(let ue of a.daisies)ya(ue,se,M,a.blade!==!1);let A=M>1/45?2:1,ie=M/A;for(let ue=0;ue<z.length;ue++){if(x[ue]>=0)continue;let re=G[ue],[_,E]=z[ue],J=_-F.x,oe=E-F.z,le=ae(J*Q+oe*te,-.14,.228),fe=0;if(n.trainers&&ge(_-se.x)<.919&&ge(E-se.z)<.919)for(let ye of n.trainers){let Z=ye.shoe;if(!Z)continue;let N=_-Z.left,k=E-Z.front,P=He(N*Z.b-k*Z.a,he(0,ge(N*Z.a+k*Z.b)-.097)),me=1-S(.16,.284,P);fe=he(fe,me);let ce=_-se.x,j=E-se.z,I=ce-.111*ye.s*$(se.angle),ee=j+.111*ye.s*K(se.angle),Y=We(He(I,ee),He(.46*I+.54*N,.46*ee+.54*k));fe=he(fe,.74*(1-S(.151,.304,Y)))}fe>.97?re.ease=.047:re.ease>0&&(re.ease-=M,fe=1),re.load=he(fe,re.load*Math.exp(-11*M)),re.load<5e-4&&(re.load=0);let we=0,Le=0,xe=0;if(X&&J*J+oe*oe<.412){let ye=He(J-le*Q,oe-le*te),Z=X*(1-S(.114,.315,ye));if(Z>.004){re.hold||(re.hold=J*te-oe*Q<0?-1:1);let N=.191*Z,k=(1-S(.161,.32,ye))*re.hold;we=N*(te*k+.19*Q),Le=N*(-Q*k+.19*te),xe=Z,re.rest=.312}}for(let ye of D){let Z=_-ye.x,N=E-ye.z,k=Z*Z+N*N;if(k>.163||ye.up<.004)continue;let P=Math.sqrt(k),me=ye.up*(1-S(.229,.399,P));if(me>xe){let ce=me*.182/he(.05,P);we=ce*Z,Le=ce*N,xe=me}}if(!xe&&re.rest<=0&&Math.abs(re.dx)+Math.abs(re.dz)+Math.abs(re.x)+Math.abs(re.z)<3e-4)continue;re.rest-=M,re.rest<=0&&(re.hold=0);let Se=22+21*xe,Ve=Math.exp(-ie*Se*(1.08+.48*xe));for(let ye=0;ye<A;ye++)re.dx=(re.dx+ie*Se*Se*(we-re.x))*Ve,re.dz=(re.dz+ie*Se*Se*(Le-re.z))*Ve,re.x+=re.dx*ie,re.z+=re.dz*ie}}function H(F){for(let D=0;D<z.length;D++){let[M,Q]=z[D];x[D]<0&&a.isCut(M,Q)&&(x[D]=F)}}let R=new bt.Vector3,W=new bt.Vector3,U=new bt.Vector3;function V(F,D,M,Q){let te=0,X=0,se=0,A=0,ie=0;function ue(_,E,J,oe,le,fe,we=null,Le=null,xe=null){let Se=n.reduced?0:K(D*1.7+fe*13);if(we?(O.set(we.rx,we.ry,we.rz,"YXZ"),h.set(we.x,J,we.z)):(O.set(le+.102*Se,fe,.084*$(fe)+.056*Se,"YXZ"),h.set(_+.009*Se,J,E+.004*Se)),b.setFromEuler(O),Le?.pin){let N=1.571*Le.fold;h.z+=.119*K(N),h.y-=.12*(1-$(N)),b.premultiply(c.setFromAxisAngle(v.set(1,0,0),2.032*Le.fold))}else if(Le){let N=Math.hypot(Le.x,Le.z);N>3e-4&&(h.x+=Le.x,h.z+=Le.z,h.y-=We(.236,N*N*6.94),b.premultiply(c.setFromAxisAngle(v.set(Le.z/N,0,-Le.x/N),N*4.16)))}if(Le?.load){let N=Le.load,k=S(.25,.959,N);h.y=be(h.y,-.022,k),b.slerp(c.setFromAxisAngle(v.set(0,1,0),fe),k),oe*=1-.365*k}if(h.y<=-.018)return;T.setScalar(oe),s.center.set(h.x,h.y-.139*oe,h.z),s.radius=.317*oe+.031;let Ve=M.intersectsSphere(s),ye=Ve?f[te++]:r[se++],Z=(t.scale||2048)*oe*.203/he(.002,h.distanceTo(F.position));if(ye.compose(h,b,T),(Le||we)&&(ye.elements[3]=h.x-_,ye.elements[11]=h.z-E),Ve&&!l&&(we||Z>53)){let N=we?1:S(53,112,Z),k=we?Z:Z*.724;A=he(A,k);let P=n.visit,me=P&&P.d===xe,ce=0;me&&(ce=S(-.124,-.012,D-P.contact)*(P.off?1-S(0,.085,D-P.off):1)),ye.elements[7]=N+ce;let j=ie++;if(j!==te-1){let I=f[j];f[j]=ye,f[te-1]=I}}if(we){let N=p[X++];N.position.copy(h),N.visible=!0;let k=h.distanceTo(F.position),P=ae(oe*.73)*be(.378,1,S(1.23,3.964,k));if(!l&&Q&&n.lens?.project&&k>.456){let me=n.lens.project;if(me(R.copy(Q)),me(W.copy(h)),W.z<1&&R.z<1&&ge(W.x-R.x)<1.32){let ce=He(F.aspect*(W.x-R.x),W.y-R.y),j=.181*F.projectionMatrix.elements[5]/he(.31,-U.copy(h).applyMatrix4(F.matrixWorldInverse).z);P*=.273+.727*S(.926,2.514,ce/j)}}N.material.uniforms.uAmount.value=P*S(.017,.278,J)}}for(let _ of p)_.visible=!1;if(!l&&n.end<1.34)for(let _ of a.daisies){if(_.picked&&_.age>.34)continue;let E=Bs(_,n,a);if(E<.001)continue;let J=ls(n,_);J.y<-.008||ue(_.x,_.z,J.y+(_.picked?.314*(1-E):0),J.scale*E,.7,0,J,null,_)}for(let _=0;_<z.length;_++){let[E,J,oe,le,fe,we]=z[_],Le=x[_]<0?1:1-S(0,.091,D-x[_]);if(Le<=.001)continue;let xe=n.stance?.angle??a.angle,Se=ae((E-a.deck.x)*K(xe)+(J-a.deck.z)*$(xe),-.98,.242),Ve=He(a.deck.x+Se*K(xe)-E,a.deck.z+Se*$(xe)-J),ye=l?0:1-S(.294,.589,Ve);if(!l)for(let Z of a.daisies){let N=(E-Z.x)**2+(J-Z.z)**2;N<.101&&(ye=he(ye,(1-S(.052,.101,N))*Bs(Z,n,a)))}ue(E,J,oe*Le*(1-ye*.79),le*Le*(1-ye*.56),fe+ye*1.32,we,null,G[_])}l||ue(L.x,L.z,.109,.609,1.171,.75,null,L);for(let _=0;_<se;_++)f[te+_].copy(r[_]);let re=te+se;for(let[_,E,J,oe]of d){if(_.geometry.instanceCount=E*(J?re:oe?ie:te),oe){let le=.031+.969*S(26,331,A),fe=_.geometry;fe.setDrawRange(fe.drawRange.start,2*Ae((fe.index.count-fe.drawRange.start)*.5*le))}_.visible=_.geometry.instanceCount>0}u.uCount.value=he(1,te),y.uCount.value=he(1,re)}return g(),{show:V,reset:g,step:H,brush:C,bows:G,sprig:L,down:x,glow:p[0],glows:p,flowers:z}}var Yt=t=>({value:t}),di=new Uint32Array(Uint8Array.from(atob(Aa),t=>t.charCodeAt(0)).buffer),hs=new Int8Array(4),O1=new Uint32Array(hs.buffer);function mi(t,e,o,n,a=!1){let l=t.wake,p=t.press||0,m=a?t.h*.887:t.h;e[o]=t.x,e[o+1]=t.z,e[o+2]=(m-(l?l.y:0))*(1-p),e[o+3]=t.r,n&&t.shear?(e[o+4]=t.shear.x,e[o+5]=t.shear.z):(e[o+4]=t.dx+(t.pushX||0)+(l?l.x:0)+t.freeX,e[o+5]=t.dz+(t.pushZ||0)+(l?l.z:0)+t.freeZ),e[o+6]=t.w,e[o+7]=t.flop,e[o+8]=t.roll,e[o+9]=t.c,e[o+10]=t.k,e[o+11]=t.cut,e[o+12]=m,e[o+13]=t.dx,e[o+14]=t.dz,e[o+15]=n?t.until:p;let f=t.perch;if(f){let u=S(0,f.span,f.elapsed);e[o+16]=f.p.x+u*f.pin.x,e[o+17]=f.p.y+u*f.pin.y,e[o+18]=f.p.z+u*f.pin.z,e[o+19]=f.radius}else e[o+19]=0;return hs[0]=ae(Qt(t.skyX*86),-127,127),hs[1]=ae(Qt(t.skyZ*86),-127,127),hs[2]=We(127,Qt(t.sky*86)),hs[3]=l?Qt(127*l.foot):0,O1[0]}function C1(t){t.lighting=mi(t,t.row,0,!1),t.recorded=!(t.wake||t.perch||t.opening||t.press||t.pushX||t.pushZ)}function tn(t,e=!1,o=!1){let n=o?8:20,a=new rt.InstancedInterleavedBuffer(new Float32Array(t*n),n),l=o?new rt.InstancedInterleavedBuffer(new Float32Array(t*8),8):null,p=o?new Float32Array(t*4):null,m=t,f=-1;l&&l.setUsage(rt.DynamicDrawUsage);let u=new rt.InstancedBufferAttribute(new Int8Array(t*4),4,!0),y=new rt.InstancedBufferAttribute(new Uint8Array(t*4),4,!0),d=new Uint32Array(y.array.buffer),r=new Uint32Array(u.array.buffer),s=o?[a,u]:[a,u,y],i=!o&&!e?new Float64Array(t):null,q=0,z=t,x=-1;function c(W){W<z&&(z=W),W>x&&(x=W)}for(let W of s)W.setUsage(rt.DynamicDrawUsage);let v=[],b=0;function O(W){let U=(V,F)=>F.forEach((D,M)=>W.setAttribute(D,new rt.InterleavedBufferAttribute(V,4,4*M)));o?(U(a,["root","tip"]),U(l,["seed","repose"])):(U(a,["root","tip","seed","repose","guest"]),W.setAttribute("dome",y)),W.setAttribute("bank",u),v.push(W)}function T(W){if(i&&W.stamp){if(i[b]===W.stamp){b++;return}i[b]=W.stamp}c(b),d[b]=di[W.slot],a.array.set(W.row,20*b),r[b]=W.lighting,b++}function h(W,U,V){let F=20*b,D=a.array,M=U!==void 0;c(b),d[b]=di[W.slot],r[b]=mi(W,D,F,!0,M),M&&(D[F]=U,D[F+1]=V,D[F+3]=W.r*.806,D[F+8]=W.roll+1.9,D[F+10]=1.09-W.k),b++}let L=o?new Array(t):null;function w(W,U,V,F,D){let M=0;for(;M<D&&Object.is(W[U+M],V[F+M]);)M++;if(M===D)return!1;for(;M<D;M++)W[U+M]=V[F+M];return!0}function G(W,U){let V=W.sun,F=8*V,D=w(a.array,F,W.row,0,8)||r[V]!==W.lighting,M=w(l.array,F,W.row,8,8),Q=w(p,4*V,W.row,16,4);return(D||U)&&(c(V),r[V]=W.lighting),(M||U)&&(m=We(m,V),f=he(f,V)),D||M||Q||U}function g(W){let U=W.sun<0;U&&(W.sun=b,L[b++]=W),G(W,U)&&(W.stamp=++q)}function C(W){let U=W.sun,V=L[--b];U!==b&&(L[U]=V,V.sun=U,G(V,!0)),W.sun=-1}function H(W=!1){(!o||W)&&(b=0)}function R(){if(x=We(x,b-1),z<=x)for(let W of s){let U=W.stride||4;W.clearUpdateRanges(),W.addUpdateRange(z*U,(x+1-z)*U),W.needsUpdate=!0}l&&m<b&&m<=f&&(l.clearUpdateRanges(),l.addUpdateRange(m*8,(We(b,f+1)-m)*8),l.needsUpdate=!0),m=z=t,f=x=-1;for(let W of v)W.instanceCount=b}return{add:O,put:e?h:T,keep:g,drop:C,start:H,finish:R,get count(){return b}}}function M1(t,e=!1,o=!0){let n=e?2:to,a=e?2:Ut,l=Qt(n/.083),p=Qt(a/.083),m=t.isCut(0,Rt-1e-4)?t.rows-2:t.rows-1,f=[],u=ft(777101);if(e)for(let d=0;d<p;d++)for(let r=0;r<l;r++){let s=((r+u(.033,.974))/l-.5)*n,i=((d+u(.033,.974))/p-.5)*a,q=.34*u(.75,1.25),z=u(.0197,.0248),x=K(s*7.2+i*1.6)*1.8+K(i*7.95-s*1.77)*1.72+K(6.5*(s+i))*.684+u(-.934,.934),c=u(.244,.613),v=u(-.032,.032),b=K(s*3.53-i*8.16)*.324+.236*K(12.5*i-7*s),O=-.702+.18*x+.587*b,T=c*q*$(O),h=c*q*K(O),L=q*(.076+.399*u()**1.868),w=u(),G=u(0,Ee),g=u(),C=ae(g*1.27-.119);q+=(.425-q)*.289*C,L+=.033*q*S(.237,.511,i),f.push({x:s,z:i,h:q,r:z,dx:T,dz:h,w:v,flop:L,roll:G,c:w,k:g,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:We(m,Ae((i+Rt)/.04))*t.cols+Ae((s+Ht)/.04)})}else{let d=atob(Ia),r=0,s=()=>d.charCodeAt(r++);for(let i=0;i<p;i++)for(let q=0;q<l;q++){let z=((q+s()/255)/l-.5)*n,x=((i+s()/255)/p-.5)*a,c=s()*367e-6-.0468,v=s()|s()<<8|s()<<16,b=s()|s()<<8,O=.255+(v&511)*(.17/511),T=O*(v>>9&511)*.001,h=(v>>18|(b&31)<<6)*3e-4-.3072,L=(b>>5)*3e-4-.3072;u(),u(),u();let w=u(.0197,.0248);u(),u(),u(),u();let G=u(),g=u(0,Ee),C=u(),H=We(m,Ae((x+Rt)/.04))*t.cols+Ae((z+Ht)/.04);f.push({x:z,z:x,h:O,r:w,dx:h,dz:L,w:c,flop:T,roll:g,c:G,k:C,wake:void 0,perch:void 0,press:0,pushX:0,pushZ:0,cut:1/0,until:-1/0,id:H})}for(let[i,q,z,x]of Ba)Object.assign(f[i],{c:q,k:z,r:x})}if(e){let d=(r,s,i,q,z,x,c,v,b,O,T,h=.0246)=>{let L=f[s*l+r];Object.assign(L,{x:i,z:q,h:z,dx:x,dz:c,w:v,flop:b*z,k:O,c:T,r:h,id:We(m,Ae((q+Rt)/.04))*t.cols+Ae((i+Ht)/.04)})};if(d(12,18,.004,.502,.424,.077,-.019,-.031,.443,.948,.193,.0247),d(13,17,.112,.461,.423,.172,-.053,-.027,.392,.866,.173,.0246),d(13,20,.113,.672,.314,.139,-.067,-.03,.406,.711,.278,.0249),d(12,16,.049,.366,.379,.02,-.099,-.022,.472,.491,.235,.0244),d(12,17,.016,.425,.391,.093,-.116,-.015,.213,.537,.164,.0245),d(13,18,.095,.526,.412,.102,-.151,-.004,.307,.912,.65,.0248),d(14,17,.19,.45,.362,.107,-.041,.006,.268,.737,.677,.0247),d(14,18,.242,.517,.384,.126,-.061,.009,.246,.682,.153,.0245),d(12,19,.048,.595,.323,.049,-.095,-.007,.351,.478,.657,.0244),d(12,20,.019,.737,.287,.078,-.086,.007,.458,.538,.499),d(12,21,.037,.809,.296,.121,-.083,.007,.484,.74,.568),d(15,18,.325,.533,.327,.135,-.035,.011,.223,.37,.782,.0237),d(15,17,.315,.456,.345,.081,-.097,.015,.278,.287,.197),d(15,19,.321,.618,.368,.173,-.079,-.012,.147,.821,.165),d(13,19,.128,.639,.355,.124,-.059,-.017,.408,.473,.32,.0241),d(12,15,.011,.299,.414,.081,-.105,.007,.203,.456,.612,.0246),d(15,16,.312,.356,.316,.113,-.128,.018,.298,.82,.405),d(12,11,.028,-.029,.309,.058,-.144,.002,.193,.734,.33),d(12,12,.034,.038,.355,.095,-.084,.022,.331,.721,.219),d(12,13,.026,.129,.349,.071,-.129,-.012,.267,.537,.121),d(12,14,.007,.18,.352,.006,-.134,-.017,.22,.751,.154,.0246),d(14,20,.244,.742,.265,.162,-.06,.017,.302,.65,.538),d(13,16,.119,.359,.415,.061,-.074,-.017,.177,.636,.138,.0248),d(14,19,.248,.607,.422,-.003,.059,-.031,.214,.354,.215,.0241),d(11,7,-.036,-.368,.261,-.023,-.023,.003,.092,.873,.651,.022),d(11,8,-.029,-.291,.261,-.023,-.023,.003,.092,.217,.318,.021),d(11,9,-.05,-.212,.261,-.023,-.023,.003,.092,.148,.813,.021),d(11,10,-.044,-.126,.261,-.023,-.023,.003,.092,.378,.672,.0215),d(11,11,-.044,-.06,.261,-.023,-.023,.003,.092,.493,.223,.0232),d(11,12,-.021,.029,.261,-.023,-.023,.003,.092,.196,.699,.0225),d(11,13,-.041,.101,.261,-.023,-.023,.003,.092,.234,.137,.0236),d(11,14,-.038,.237,.261,-.023,-.023,.003,.092,.533,.362,.0227),d(11,15,-.052,.33,.261,-.023,-.023,.003,.092,.688,.058,.0246),d(11,16,-.044,.397,.261,-.023,-.023,.003,.092,.297,.427,.0212),d(11,17,-.043,.466,.261,-.023,-.023,.003,.092,.838,.163,.0224),d(11,18,-.019,.559,.261,-.023,-.023,.003,.092,.41,.837,.0248),!o){let r=(s,i,q)=>{let z=f[s+l*i];z.pinned=q,z.room=q};r(12,18,.039),r(13,17,.071),r(12,16,.081),r(13,20,.145);for(let s=7;s<19;s++)r(11,s,.016)}}if(e&&typeof o=="string"){let d=atob(o),r=0,s=()=>d.charCodeAt(r++)<<24>>24;for(let i of f){let q=i.flop/i.h;i.x+=46e-5*s(),i.z+=46e-5*s(),i.h+=89e-5*s(),i.dx+=.00146*s(),i.dz+=.00146*s(),i.w+=74e-5*s(),i.flop=i.h*(q+.00249*s()),i.id=We(m,Ae((i.z+Rt)/.04))*t.cols+Ae((i.x+Ht)/.04)}}let y=[];if(!e)for(let d of f){let r=d.x,s=d.z,i=ge(r+1.591-.233*(s-2.62));if(s<2.255||i>.988)continue;let q=(1-S(.325,.633,i+.188*S(3.241,3.464,s)*S(-1.246,-.873,r)))*S(2.26,2.773,s),z=K(d.roll+r*9.7),x=S(3.111,3.466,s),c=.077+.124*(s-2.635)-.052*x+.045*d.k+.023*z+.062*S(.798,1,d.c)+x*(.018+.046*z+.037*d.k),v=S(-1.247,-.867,r)*S(2.669,3.081,s),b=.6+.4*K(12.63*r+9.11*s+d.roll),O=q*(1-v*(.991-.284*b))*ae(1-c/d.h);if(O<=0)continue;let T=(.082+.042*d.c)*O;y.push({q:d,pinch:O,x:T*(.63+.57*z),z:T*(.35+.51*d.k)})}return{sx:l,sz:p,tufts:f,parked:y}}async function hi(t,e,o=!1,n=!0){let a=o?Zs({W:to,D:Ut,start:{x:-.36,z:.652,angle:Pe},ahead:1,cut:.74}):e.s,l=new rt.Group,p=new rt.Group;t.scene.add(l),t.casters.add(p);let m={...t.uniforms,uFeet:Yt(new rt.Vector2),uSole:Yt(Array.from({length:4},()=>new rt.Vector3(10,10,10))),uBar:Yt(new rt.Vector4),uLifts:Yt(new rt.Vector4(0,0,0,0)),uKnife:Yt(new rt.Vector2),uCord:Yt(Array.from({length:19},()=>new rt.Vector3(50,50,50))),uMuzzle:Yt(new rt.Vector3(50,50,50)),uHeap:Yt(new rt.Vector3(50,50,0)),uKnot:Yt(new rt.Vector3(50,50,0)),uSit:Yt(new rt.Vector3(50,50,0)),uPalm:Yt(new rt.Vector3(50,50,0)),uSpill:Yt(Array.from({length:3},()=>new rt.Vector2)),uHill:Yt(Array.from({length:3},()=>new rt.Vector3(50,50,0))),uBird:Yt(new rt.Vector3(50,50,0)),uStill:Yt(0),uZoom:Yt(o?.335:1),uHasMo:Yt(1)},{sx:f,sz:u,tufts:y,parked:d}=M1(a,o,n),r=new Float32Array(f*u*20);for(let Ze=0;Ze<y.length;Ze++){let ke=y[Ze];ke.row=r.subarray(Ze*20,Ze*20+20),o||(ke.wake=ke.perch=null),ke.sun=-1,ke.recorded=!1,ke.lighting=0,ke.stamp=0;let Be=.141*(ke.c-.5),qe=3.863+ke.c*.768;ke.near2=(2.574-Be)**2,ke.mid2=(2.381-Be)**2,ke.limit2=(qe+.113)**2,ke.far2=(qe-.113)**2,ke.omit=(ke.k*461.22+ke.c*1.4)%1}let s=f*u,i=tn(s,!1,!o),q=tn(s),z=tn(s),x=tn(s),c=tn(s*2,!0),v=tn(s),b=tn(s),O=tn(Math.min(816,s)),T=[i,q,z,x,c,v,b,O],h=new Int16Array(6400),L=new Int16Array(s),w=new Uint8Array(s),G=new WeakMap,g=new Set;function C(){for(let Ze of g)Ze.press=Ze.pushX=Ze.pushZ=0;if(g.clear(),!o){if(a.time<2.29)for(let{q:Ze,pinch:ke,x:Be,z:qe}of d){let Me=1-S(.046+.246*Ze.k,1.306+.96*Ze.c,a.time);Ze.press=ke*Me,Ze.pushX=Be*Me,Ze.pushZ=qe*Me,Ze.recorded=!1,g.add(Ze)}for(let Ze of a.daisies){let ke=Bs(Ze,e,a);ke>.001&&H(Ze,Ze.x,Ze.z,.142,.34,.34,.077,ke)}for(let Ze=0;Ze<et.flowers.length;Ze++){let ke=et.flowers[Ze],Be=et.down[Ze],qe=Be<0?1:1-S(0,.207,e.clock-Be);if(qe>.001){let Me=1-S(.4,.42,ke[2]);H(ke,ke[0],ke[1],be(.049+.079*ke[3],.072,Me),be(.127+.102*ke[3],.117,Me),ke[2]-.119+.026*Me,.038,qe)}}}}function H(Ze,ke,Be,qe,Me,Re,_e,tt){let it=G.get(Ze);if(!it){it=[];for(let lt of y){let pt=lt.x-ke,ht=lt.z-Be;if(pt*pt+ht*ht>.43)continue;let ct=pt+lt.dx,vt=ht+lt.dz,zt=We(He(ct,vt),He(pt+.55*lt.dx,ht+.55*lt.dz),He(pt,ht));if(zt>=Me)continue;let yt=_e/(.017+He(pt,ht));it.push({q:lt,rx:pt*yt,rz:ht*yt,w:1-S(qe,Me,zt)})}G.set(Ze,it)}for(let{q:lt,rx:pt,rz:ht,w:ct}of it){let vt=ct*tt;lt.press=he(lt.press,vt*he(0,1-(Re+lt.k*.018)/lt.h)),lt.pushX+=pt*vt,lt.pushZ+=ht*vt,lt.recorded=!1,g.add(lt)}}let R=li(y,f,u),W=fi(y,f,u),U=pi(t,l,p,e,a,o),V=$a(t,a,m,o);l.add(V.group);let F=ii(t,e,m,l,o?null:y,R);function D(Ze,ke,Be,qe,Me=!1){let Re=Me&&!o?Qa():Oo(Be);ke.add(Re);let _e=Mn(m,qe,Me,Me&&!o),tt=Be.hairs?new rt.LineSegments(Re,_e):new rt.Mesh(Re,_e);return Be.hairs&&(tt.renderOrder=4),tt.frustumCulled=!1,Ze.add(tt),tt}let M=D(p,i,{coarse:!0},{FAR:1},!0),Q=D(l,x,{coarse:!0},{FAR:1}),te=D(l,z,{coarse:!0,middle:!0},{FAR:1,MID:1}),X=D(l,b,{hairs:!0,inPlay:!0,middle:!0,light:e.phone},{FAR:1,MID:1,HAIR:1}),se=D(l,q,{inPlay:!o,light:e.phone},{}),A=D(l,v,{coarse:!0,veil:!0},{VEIL:1});A.renderOrder=3;let ie=D(l,v,{hairs:!0,inPlay:!o,light:e.phone},{HAIR:1}),ue;function re(){let Ze=Oo({inPlay:!0,hairs:!0,down:!0});O.add(Ze),ue=new rt.LineSegments(Ze,ie.material),ue.renderOrder=ie.renderOrder,ue.frustumCulled=!1,l.add(ue)}let _=D(l,c,{tips:!0},{TIP:1}),E=D(l,c,{tips:!0,hairs:!0},{TIP:1,HAIR:1});D(p,c,{tips:!0},{TIP:1},!0);let{attributes:J,parameters:oe}=V.surface.geometry,{widthSegments:le,heightSegments:fe,width:we,height:Le}=oe,xe=new Uint8Array(J.position.count);for(let Ze=0;Ze<xe.length;Ze++)xe[Ze]=Qt(127+J.position.getY(Ze)*1e5);let Se=new rt.DataTexture(xe,le+1,fe+1,rt.RedFormat);Se.needsUpdate=!0,m.uNapRise=Yt(Se),m.uBed=Yt(new rt.Vector2(we,Le));let Ve=new rt.InstancedBufferGeometry().copy(new rt.PlaneGeometry(5,5,5,5));c.add(Ve);let ye=new rt.Mesh(Ve,new rt.ShaderMaterial({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));if(ye.frustumCulled=!1,ye.renderOrder=2,l.add(ye),!o){let Ze=new rt.InstancedBufferGeometry().copy(new rt.PlaneGeometry(1,1));i.add(Ze);let ke=new rt.Mesh(Ze,new rt.ShaderMaterial({uniforms:m,transparent:!0,depthWrite:!1,vertexShader:`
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
      `}));ke.frustumCulled=!1,ke.renderOrder=2,l.add(ke)}let Z=new rt.Frustum,N=new rt.Matrix4,k=new Float64Array(18),P=new Set,me=0,ce=!0,j=!0,I=1,ee=new Array(a.cols*a.rows),Y=[];for(let Ze of y)(ee[Ze.id]??=[]).push(Ze);function ne(Ze){if(ee[Ze])for(let ke of ee[Ze])Y.push(ke)}let ve=(Ze,ke)=>Ze.slot-ke.slot;function pe(Ze){Y.length=0,V.refresh(Ze,ne,!!e.curtain),Y.sort(ve);for(let ke of P)Ke(ke.x,ke.z)||(ke.until=Ze,P.delete(ke));for(let ke of Ze<me?y:Y)if(ke.cut>Ze&&a.mask[ke.id*4])if(ke.cut=Ze,ke.recorded=!1,e.curtain&&ke.k<.053&&He(ke.x-a.deck.x,ke.z-a.deck.z)>.54&&He(ke.x-a.x,ke.z-a.z)>.4&&F.emit(ke.x,ke.h*.84,ke.z,.73*K(ke.roll),.63+1.17*ke.c,.44+.67*$(ke.roll),ke.roll,ke.c,ke.r*.84,.68+.83*(.5+.5*K(37*ke.c))),o||W.expose(ke,Ze),Ke(ke.x,ke.z)){if(!o){let Be=ke.x-a.deck.x,qe=ke.z-a.deck.z,Me=.633/he(.23,He(Be,qe));ke.shear={x:ke.dx*1.3+Me*(qe-.447*Be),z:ke.dz*1.3-Me*(Be+.447*qe)}}ke.until=1e6,P.add(ke)}else ke.until=-1e6;et.step(Ze),ce=!1,me=Ze}function de(){P.clear();for(let Ze of y)Ze.cut=1e6,Ze.until=-1e6,Ze.shear=null,Ze.recorded=!1,Ze.sun=-1;for(let Ze of T)Ze.start(!0);W.reset(),R.reset(),et.reset(),F.reset(),V.reset(),ce=!0,me=0,o&&Oe()}function ze(Ze,ke=a){o||((e.area>0||e.end>=0&&e.end<1.32)&&(ce=!0),W.work.size&&W.update(e.clock),ce&&pe(e.clock),R.step(e,ke.angle,Ze),F.step(Ze,ke))}function Ke(Ze,ke){return o?ge(Ze)>.986||ge(ke)>.986?!1:!a.isCut(Ze+.082,ke)||!a.isCut(Ze-.082,ke)||!a.isCut(Ze,ke+.082)||!a.isCut(Ze,ke-.082):!a.isCut(Ze+.074,ke)||!a.isCut(Ze-.074,ke)||!a.isCut(Ze,ke+.074)||!a.isCut(Ze,ke-.074)}function Oe(Ze=0){a.mask.fill(0);let ke=(qe,Me)=>Ze;for(let qe=0,Me=0;qe<a.mask.length;qe+=4,Me++){let Re=(Me%a.cols+.5)*.04-Ht,_e=(Ae(Me/a.cols)+.5)*.04-Rt;Re>=ke(Re,_e)||(a.mask[qe]=255,a.mask[qe+2]=128,a.mask[qe+3]=Re<-.4&&Re>-.76?0:255)}pe(-16);let Be=[[-.222,.274,.467,.208,1.434],[-.131,.427,.73,.373,1.186],[-.129,.211,-.478,.613,1.019],[-.12,.092,-.346,.219,1.145],[-.115,-.267,.861,.42,1.054],[-.148,-.069,-.282,.196,.802],[-.119,-.42,.865,.521,.631],[-.105,.287,.774,.431,.431]];for(let[qe,Me,Re,_e,tt]of Be)F.emit(qe,.01876,Me,0,0,0,Re,_e,.0171,tt,!0)}let Te=new Int16Array(s),je=new Int16Array(s),Xe=new Int16Array(s),De=0,B=0;function Ce(Ze){De=B=0;let ke=0;for(let Be=0;Be<y.length;Be++){let qe=y[Be],Me=qe.sun>=0,Re=qe.cut,_e=I>=1||qe.perch||qe.omit<=I,tt=_e&&Ze<Re+.08,it=Ze<qe.until+.08;Xe[ke]=tt?Be:~Be,(tt?o||!qe.recorded||!Me:Me)&&ke++,Te[De]=Be,tt&&De++,je[B]=Be,_e&&it&&Re<=Ze&&B++}return ke}function Fe(Ze){for(let ke=0;ke<Ze;ke++){let Be=Xe[ke];if(Be<0){i.drop(y[~Be]);continue}let qe=y[Be];o&&(qe.row=r.subarray(Be*20,Be*20+20),qe.recorded=!1),C1(qe),o?i.put(qe):i.keep(qe)}}function Ge(Ze,ke,Be){for(let qe=0;qe<B;qe++){let Me=y[je[qe]],{x:Re,z:_e}=Me,tt=Ze-Re,it=ke-_e;if((tt*tt+it*it)*Be>=13.1044||k[0]*Re+k[1]*_e<k[2]||k[3]*Re+k[4]*_e<k[5]||k[6]*Re+k[7]*_e<k[8]||k[9]*Re+k[10]*_e<k[11]||k[12]*Re+k[13]*_e<k[14]||k[15]*Re+k[16]*_e<k[17])continue;c.put(Me);let lt=Re+.037*K(Me.roll),pt=_e+.041*$(Me.roll);Me.k>(o?.729:.867)&&a.isCut(lt,pt)&&c.put(Me,lt,pt)}}function Ue(Ze,ke,Be=!0){m.uClock.value=ke;let qe=Ze.position,Me=he(0,ge(qe.x)-Ht,ge(qe.z)-Rt),Re=S(1.9,3.47,Me);if(m.uZoom.value=o?.335:e.phone?be(.955,.605,Re):be(be(.811,.92,rn(e)),.598,Re),m.uStill.value=e.reduced?1:0,m.uHasMo.value=Be?1:0,m.uKnife.value.set(a.width()*.5,R.air),!o&&e.end<2&&e.axles?m.uLifts.value.fromArray(e.axles):m.uLifts.value.setScalar(0),Be){let ct=o?a:e.stance||a;m.uFeet.value.set(ct.x,ct.z),m.uBar.value.set(ct.x+K(ct.angle),ct.z+$(ct.angle),K(ct.angle),$(ct.angle))}else m.uFeet.value.set(16,16),m.uBar.value.set(16,16,1,0);for(let ct=0;ct<4;ct++){let vt=m.uSole.value[ct];Be&&e.soles?vt.copy(e.soles[ct]):vt.set(10,10,10)}ce&&pe(ke),ke-me>.052&&(V.refresh(ke),me=ke),Z.setFromProjectionMatrix(N.multiplyMatrices(Ze.projectionMatrix,Ze.matrixWorldInverse));for(let ct of T)ct.start();C();let _e=0;for(let ct of Z.planes)k[_e++]=ct.normal.x,k[_e++]=ct.normal.z,k[_e++]=-.37-ct.constant-.15*ct.normal.y;let tt=qe.x,it=qe.z,lt=m.uZoom.value**2,pt=o||e.detail>=2?0:(Ze.projectionMatrix.elements[5]/.062)**2;h.fill(-1);let ht=0;Fe(Ce(ke)),Ge(tt,it,lt);for(let ct=0;ct<De;ct++){let vt=Te[ct],zt=y[vt],{x:yt,z:ro}=zt,To=tt-yt,It=it-ro,ao=(To*To+It*It)*lt;if(k[0]*yt+k[1]*ro<k[2]||k[3]*yt+k[4]*ro<k[5]||k[6]*yt+k[7]*ro<k[8]||k[9]*yt+k[10]*ro<k[11]||k[12]*yt+k[13]*ro<k[14]||k[15]*yt+k[16]*ro<k[17])continue;let fo=0;if(ao<zt.near2){fo=1,v.put(zt);let go=qe.y-zt.h*.746;To*To+It*It+go*go<pt*zt.r*zt.r&&O.count<816&&(ue||re(),O.put(zt))}ao>zt.mid2&&(ao<zt.limit2&&(fo|=2,b.put(zt)),ao>zt.far2&&(fo|=4)),w[vt]=fo;let ho=We(6399,ao*24|0);L[vt]=h[ho],h[ho]=vt,ho>ht&&(ht=ho)}for(let ct=0;ct<=ht;ct++)for(let vt=h[ct];vt!==-1;vt=L[vt]){let zt=w[vt],yt=y[vt];zt&1&&q.put(yt),zt&2&&z.put(yt),zt&4&&x.put(yt)}for(let ct of T)ct.finish();ue&&(ue.visible=O.count>0),V.pressure(ke),V.wisps(Ze,Z),et.show(Ze,ke,Z,m.uMuzzle.value),F.sync(Z,Ze)}function Ie(Ze){l.visible=p.visible=Ze}function at(Ze=1){I=Ze}let et=await U;return de(),{group:l,cast:p,s:a,tufts:y,tuft:O,near:q,middle:z,far:x,lip:c,all:i,show:Ue,step:ze,reset:de,visible:Ie,swatch:Oe,refresh:pe,sunlight:W,brush:R,snippets:F,flowers:et,floorCloth:V,uniforms:m,amount:at}}import*as Ho from"../vendor/three.module.min.js";var Cr=Ne(.129,.002,-1.703);var Zu=Ne(0,1,0);var ju=`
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
  }`;import*as vs from"../vendor/three.module.min.js";var At={chest:1,rump:2,head:3,eyes:4,closed:5,chin:6,nose:7,ears:[8,9],whiskers:[10,11],tail:26},vi=[0,.234,.121];var yi=[0,.149,.075],xi=[0,.136,-.098],As=[0,.163,-.173],Mr=.278,Nn=15,Nr=[[.055,.146,.08],[.059,.091,.065],[.057,.034,.103]],Pr=[[.059,.133,-.107],[.067,.081,-.142],[.064,.034,-.123]],Pn=(t,e)=>(e?12:18)+(t>0?3:0);var gi=[[-16.9,10.5,60.1],[-39.2,10.5,53.9],[-53.6,10.5,35.7],[-70.1,10.5,19.4],[-58,10.5,-.4],[-36,10.5,6.8],[-17.4,20.7,16],[-10.2,40.2,26.3],[-14.2,56.5,10.3],[-11.8,45,-9.7],[-19.9,29.9,-25.3],[-22.5,10.5,-13],[-4.1,10.5,1.1],[10.5,10.5,19],[30.1,22.8,19.4],[51.2,29.6,12.5],[47.8,36.2,-9.4],[30.6,51.7,-7.7],[23.1,49,14],[6.6,32.9,11.9],[4,29,-10.8],[3.2,10.7,-25],[4.3,20.3,-46.1],[-1.6,42.4,-42.2],[-16.3,57.9,-33.2],[-31.6,56.6,-15.9],[-37.1,43.4,2.3],[-40.9,33.1,22.8],[-27.7,20.1,36.7],[-6.1,12.4,40],[16.9,10.5,41.8],[39.6,10.5,36.8],[58.8,10.5,24],[72,10.5,4.9],[65,12.1,-17.1],[48,17,-32.1],[25.4,16.8,-27.1],[24.9,10.5,-4.8],[47.2,10.5,1.2]];var bi=38,m2=.9/bi;var h2=Ne();var P1=([t,e,o])=>Ne(1.506+(.875*t-.484*o)*.001,e*.001,2.767+(.484*t+.875*o)*.001);var G1=P1(gi[bi]);import*as wi from"../vendor/three.module.min.js";var qi=[-1,1],X1=Ne(0,0,-1),F1=xt(vi),R1=[[0,0,0],[.004,.033,-.04],[.018,.088,-.077],[.036,.145,-.074],[.073,.188,-.045],[.106,.171,-.027],[.115,.132,-.019]].map(t=>Ne(...t)),J1=[[0,0,0],[-.032,-.035,-.037],[-.091,-.059,-.044],[-.139,-.063,-.011],[-.172,-.052,.036],[-.178,.003,.072],[-.177,.05,.085]].map(t=>Ne(...t)),D1=[[0,0,0],[-.043,-.008,-.028],[-.098,.003,-.028],[-.15,.021,-.004],[-.197,.061,.031],[-.227,.11,.054],[-.225,.164,.077]].map(t=>Ne(...t)),H1=[[0,0,0],[-.004,.03,-.043],[-.017,.065,-.072],[-.019,.112,-.081],[-.012,.151,-.054],[.015,.158,-.014],[.032,.14,.026]].map(t=>Ne(...t)),U1=[[0,0,0],[-.003,.052,-.049],[.003,.09,-.076],[.018,.133,-.087],[.029,.179,-.065],[.055,.211,-.016],[.061,.218,.039]].map(t=>Ne(...t)),Y1=[[0,0,0],[.007,.049,-.017],[.012,.098,-.024],[.013,.15,-.013],[.037,.181,.036],[.067,.171,.085],[.096,.126,.122]].map(t=>Ne(...t)),I1=[[0,0,0],[.007,.052,.012],[.028,.098,.041],[.07,.132,.073],[.114,.12,.104],[.149,.067,.121],[.162,.013,.135]].map(t=>Ne(...t)),B1=[[0,0,0],[.033,.021,.039],[.066,.034,.088],[.095,.031,.139],[.095,.001,.191],[.063,-.04,.226],[.013,-.084,.235]].map(t=>Ne(...t)),A1=[[0,0,0],[.019,-.027,.042],[.023,-.064,.096],[.004,-.094,.137],[-.045,-.107,.157],[-.104,-.11,.162],[-.164,-.113,.146]].map(t=>Ne(...t));function E1(t,e,o){let{sit:n,stretch:a,bow:l,curl:p,time:m,twitch:f,trail:u,air:y,fan:d}=o,r=R1.map(c=>c.clone());for(let c=0;c<r.length;c++){let v=r[c],b=c/(r.length-1);v.lerp(J1[c],be(n,o.tailSit??n,b)).lerp(H1[c],a).lerp(U1[c],l),o.tip&&v.lerp(D1[c],o.tip),v.x+=(K(3.36*m-2*b)*.035+d*.069+u*.063)*b*b,v.y+=b*((.009+.018*y)*K(m*5.1-3*b)+.043*f*b),v.z-=he(0,b-.4)*.032*y,v.y+=.012*K(m*6.17-4.205*b)*y*b,v.y-=y*.022*f*b*b;let O=o.arch||0;v.y+=O*(.021*b-.196*(b-.5)**2*he(0,2*b-1)),v.z+=O*(.281*he(0,b-.79)**2-.02*K(b*Pe)),v.x*=1-.306*y*b,v.z+=l*b*b*(.063*K(8.29*m-2.8*b)-.047*o.pull),p>0&&(v.lerp(Y1[c],S(.041,.287,p)),v.lerp(I1[c],S(.287,.464,p)),v.lerp(B1[c],S(.464,.721,p)),v.lerp(A1[c],S(.721,.989,p)),v.y+=S(.597,.961,p)*S(.381,.809,b)*(.1355-e.y),v.y+=f*p*S(.65,.99,b)*.019),v.add(e)}let s=new wi.CatmullRomCurve3(r);s.arcLengthDivisions=48;let i=$e(),q=X1.clone(),z=$e(),x=Ne();for(let c=0;c<=Nn;c++){let v=c/Nn,b=s.getPointAt(v),O=s.getTangentAt(v);z.setFromUnitVectors(q,O),i.premultiply(z),q.copy(O),x.fromArray(As),x.z-=v*Mr,t[At.tail+c].copy(mt(x,b,i))}}function Gr(t,e={}){let o=t.bones,n={sit:0,stretch:0,bow:0,curl:0,press:0,time:0,tilt:0,nod:0,look:0,ears:0,left:0,right:0,blink:!1,twitch:0,trail:0,fan:0,air:0,inhale:0,step:0,walk:0,pull:0,reach:0,fold:0,rake:0,trailLeg:0,...e},{sit:a,stretch:l,bow:p,curl:m,press:f,time:u,tilt:y,nod:d,look:r,blink:s,inhale:i,step:q,walk:z,pull:x,reach:c,fold:v,rake:b,trailLeg:O}=n,T=n.chase||0,h=n.arch||0,L=Ne(0,.149+.006*i,.075),w=Ne(0,.136,-.098),G=Ne(0,.234+.006*i,.121),g=(D,M,Q)=>D.lerp(Ne(...M),Q);g(L,[0,.143+.006*i,.037],a),g(w,[0,.101,-.034],a),g(G,[0,.243+.005*i,.074],a),g(L,[0,.143,.079],l),g(w,[0,.128,-.105],l),g(G,[0,.196,.148],l),g(L,[0,.093+.011*x,.092],p),g(w,[0,.174-.026*x,-.095],p),g(G,[0,.131+.026*x,.161-.013*x],p),g(L,[-.019,.094+.0058*i,.021],m),g(w,[.087,.11+.0047*i,-.022],m),g(G,[-.126,.119+.0022*i,.093],m),w.z-=.019*T,w.y+=.011*T,L.z+=.013*T,G.y+=.013*T,G.z+=.018*T,w.z+=.016*h,w.y-=.032*h,L.y+=.023*h,G.y+=.026*h,G.z-=.002*h;let C=z*(.009-.008*$(q*2));L.y+=C-.058*f,w.y+=.008*z-.042*f-.028*v+.043*O,G.y+=C+c*.013-.075*f,G.z+=.022*f,G.y+=.0152*Je(.456,.704,.82,.987,m);let H=$e(-.136*h-.418*a+.203*p+.094*f,-.741*m,0),R=$e(-.181*h-.269*a+.04*l,-1.526*m,.234*m);o[At.chest].copy(mt(xt(yi),L,H,Ne(1+.043*i+.134*m+.062*l+.051*p-.087*h,1-.067*m+.021*i+.128*l+.043*p-.145*h,1))),o[At.rump].copy(mt(xt(xi),w,R,Ne(1+.034*i+.19*m+.078*l-.087*h,1-.116*a-.118*m+.03*i+.106*l-.105*h,1)));let W=o[At.head],U=d+.349*p+.191*f+.026*m+.062*l,V=$e(U,r+.321*m,y+.388*m-.02*a);W.copy(mt(F1,G,V,Ne(1-.041*m,1-.041*m,1-.041*m)));for(let D=At.eyes;D<At.tail&&D<12;D++)o[D].copy(W);o[s||m>.702?At.eyes:At.closed].copy(Nt),o[At.chin].multiply(Dt(Ne(0,.203,.191),$e(.221*x))),o[At.nose].multiply(Dt(Ne(0,.22,.19),$e(.04*K(u*11.21)+.054*x)));for(let[D,M]of qi.entries()){let Q=n.ears+(M<0?n.left:n.right);o[At.ears[D]].multiply(Dt(Ne(M*.076,.277,.139),$e(.318*Q-.343*f,M*(.337*Q+.129*p),-M*(Q*.367+.216*l+.286*m))));let te=S(-.311,-.699,U)*a;o[At.whiskers[D]].multiply(Dt(Ne(.031*M,.202,.197),$e(.135*x+.239*te,M*(.06*K(10.9*u+M)+.264*l+.223*te),-M*(.104*x+.17*te))));for(let X of[!0,!1]){let se=Pn(M,X),[A,ie,ue]=(X?Nr:Pr).map(I=>xt(I,M)),re=A.clone().applyMatrix4(o[X?At.chest:At.rump]);X&&(re.z+=.021*l);let _=q+(X?0:Pe*.804)+(M>0?Pe:0),E=K(_),J=he(0,-$(_)),oe=ue.clone();oe.z+=z*E*.067,oe.y+=z*J*J*.039,g(oe,X?[.036*M,.034,.108]:[.078*M,.031,-.023],a),g(oe,X?[.053*M,.069-M*.011,.21+.012*M]:[.056*M,.046-M*.011,-.218+.012*M],l),g(oe,X?[.064*M,.034,.202+.012*M]:[.085*M,.034,-.127-.014*M],p),g(oe,X?[-.087+M*.025,.034,.125-.007*M]:[.051+.02*M,.035,.016+.038*M],m),oe.z+=f*(X?.023:.051)+v*.063,X?(oe.y-=.043*b,oe.z+=.012*b):(oe.y+=.042*O-.014*l+-.011*M*O,oe.z-=.011*O+.012*l*(.5+.5*O)),X&&(oe.y+=.033*c*(1-p),oe.z+=.016*c),oe.z+=T*(X?.034+.011*M:-.047-.004*M),oe.y+=T*(X?.016-.004*M:.007+.009*M);let le=M*(n.lead||1);oe.z+=h*(X?.039*le-.023*M:.005+.037*le-.008*M),oe.y+=h*(X?.019*le+.015*M-.015:.012*le+.002*M-.041),oe.x+=h*M*(X?.0061:.0038);let fe=n.prints?.[se];fe&&oe.lerp(fe.p,fe.weight??1);let we=X?.204*S(.624,.961,m):0;oe.y-=.034*we;let Le=oe.clone().sub(re),xe=1-(fe?.weight??(fe?1:0)),Se=.163+.034*T;if(Le.length()>Se&&xe>0){let I=Le.length();oe.addScaledVector(Le,(Se/I-1)*xe)}let Ve=oe.clone().sub(re),ye=Ve.length();Ve.normalize();let Z=Ne(M*(.244+.347*m),0,X?-1:(a+m-.34)*2.354);Z.addScaledVector(Ve,-Z.dot(Ve)).normalize();let N=re.clone().lerp(oe,.489),k=ae(Math.sqrt(he(1e-6,.068*.068-.25*ye*ye)),.009,.053);if(N.addScaledVector(Z,k),!X){let I=re.clone().lerp(N,.417),ee=A.clone().lerp(ie,.52);g(I,[.066*M,.078,-.012],a),g(I,[.074*M,.121,-.108],p),g(I,[.067+.009*M,.082,.04+.044*M],m),g(N,[.078*M,.058,-.052],a),g(N,[.064-.018*M,.064,.034*M-.021],m),o[M<0?42:43].copy(mt(ee,I,$e(.11*l-.13*p-.091*a,-1.25*m,.345*m)))}o[se].copy(Zo(A,ie,re,N)),o[se+1].copy(Zo(ie,ue,N,oe));let P=(X?.118-.094*M:2.315)*l+(X?.835*b:.141*O)+J*z*.42,me=fe?be(P,fe.angle,fe.weight??1):P,ce=fe?.yaw!=null?be(-.445*m+.099*M,fe.yaw,fe.weight??1):-.445*m+.099*M,j=1+T*.117+h*.052;o[se+2].copy(mt(ue,oe,$e(me,ce,0),Ne(j,j*(1-we),j)))}}let F=xt(As);return F.y+=.007*h,E1(o,F.applyMatrix4(o[At.rump]),n),W}function Xr(t){return Ne(0,.202,.2134).applyMatrix4(t.bones[At.head]).applyMatrix4(t.root.matrixWorld)}function Es(t,e=1){let o=Je(-.062,.243,.678,1.21,t);return{stretch:o,air:Je(-.034,.24,.74,1.117,t),press:.698*Je(-.46,-.224,-.14,.052,t)+.663*Je(.93,1.087,1.124,1.411,t),reach:Je(-.123,.175,.536,.865,t),trailLeg:Je(-.006,.18,.276,.518,t)+.824*Je(.699,1,1.048,1.204,t),rake:.533*Je(.562,.84,.943,1.06,t),fold:.688*Je(.481,.779,.846,1.116,t),nod:-.14+.271*K(Pe*t-.981),tilt:.075*e,ears:-.27*o+.427*Je(.876,1.088,1.14,1.34,t),twitch:.679*K(5.18*t-1.1),fan:.36*e,blink:t>1.002&&t<1.145}}function Fr(t,e){let o=e.uniforms.uPads.value,n=0,a=e.uniforms.uBrush?.value;if(a)for(let[l,p]of a.entries()){let m=l?Nn-1:Nn-5;p.fromArray(As),p.z-=Mr*m/Nn,p.applyMatrix4(t.bones[At.tail+m]).applyMatrix4(t.root.matrixWorld)}for(let l of[!0,!1])for(let p of qi){let m=o[n++].fromArray((l?Nr:Pr)[2]);m.x*=p,m.applyMatrix4(t.bones[Pn(p,l)+2]).applyMatrix4(t.root.matrixWorld)}}var Q1=8+2/12,X2=Ne(1.731,.002,2.63);import*as ys from"../vendor/three.module.min.js";var gf=Ne(0,1,0),bf=Ne(),wf=Ne(0,.491,0),_1=Ne(1.614,0,2.284);var qf=Ne(2.2375,0,2.238),zf=Ne(-.377,.003,.026);function zi(t){let e={},o=ft(565433),n,a,l,p,m,f,u,y,d=!0,r=!0,s=!1,i=0,q=0,z=-4,x=0,c=.08,v=0,b=0,O=new Set,T,h,L,w=!1;async function G(){H.missing=!1;try{if(T=await new Promise((xe,Se)=>{let Ve=ye=>{ye?.preventDefault(),L?.terminate(),L=null,import("./effects.js?v=160889181b7").then(Z=>Z.makeFoley()).then(xe,Se)};try{L=new Worker(new URL("./effects.js?v=160889181b7",import.meta.url),{type:"module"}),L.onmessage=({data:ye})=>{xe(ye),L.terminate(),L=null},L.onerror=L.onmessageerror=Ve}catch{Ve()}}),n&&!s&&m)C();else if(te&&!s)try{h=g(te),T=null}catch{}}catch{T=null,H.missing=!0}}function g(xe){let Se={},Ve=ye=>{let Z=Array.isArray(ye)?ye:[ye],N=xe.createBuffer(Z.length,Z[0].length,32e3);return Z.forEach((k,P)=>N.copyToChannel(k,P)),N};for(let[ye,Z]of Object.entries(T))Se[ye]=ye==="snips"?Z.map(Ve):Ve(Z);return Se}function C(){Object.assign(e,h||g(n)),h=null,m.buffer=e.motor,m.loop=!0,m.connect(f),m.start(),T=null}let H={created:!1,plays:{},speed:0,quiet:!0,errors:[],missing:!1};G();let R={felt:.029,brick:.032,pop:.092,bump:.124,purr:.077,sing:.029,jump:.029,cut:.051,pickup:.158,pull:.044,tug:.043,huff:.067,sweep:.093,tea:.274,close:.05};function W(xe,Se=1){let Ve=n.createGain();return Ve.gain.value=Se,Ve.connect(xe),Ve}function U(xe=2){let Se=n.createBiquadFilter();return Se.channelCount=xe,Se.channelCountMode="explicit",Se}function V(xe,Se,Ve=.67,ye=2){let Z=U(ye);return Z.type="lowpass",Z.Q.value=Ve,Z.frequency.value=Se,Z.connect(xe),Z}let F=window.AudioContext||window.webkitAudioContext,D=!1,M=null;function Q(xe){if(t.phone)try{if(xe){if(D&&!M){let Se=navigator.audioSession;Se?.type==="auto"&&(Se.type="playback",M=Se)}}else{let Se=M;M=null,Se?.type==="playback"&&(Se.type="auto")}}catch{}}let te,X=0;if(t.sound&&F)try{te=new F({latencyHint:"interactive"}),te.state==="running"&&te.suspend().catch(()=>{})}catch{}function se(){if(!F)return;n=te||new F({latencyHint:"interactive"}),te=null,H.created=!0,a=n.createGain(),a.gain.value=0,a.connect(n.destination);let xe=V(a,7904),Se=U();Se.type="highpass",Se.frequency.value=39,Se.Q.value=.61,Se.connect(xe),l=W(Se,1.089);let Ve=n.createDelay(.21);Ve.delayTime.value=.068,Ve.connect(V(W(l,.244),3187));let ye=n.createDelay(.21);ye.delayTime.value=.108,ye.connect(V(W(l,.122),1633)),y=W(Ve,.721),y.connect(ye),p=W(l),p.connect(y),u=V(l,287,.81,1),f=W(u,0),m=n.createBufferSource(),(h||T)&&C()}async function A(){let xe=n||te;if(!xe||H.missing||s||!t.sound||t.stopped||t.arrival<0)return;let Se=++X;try{if(xe.state!=="running"&&await xe.resume(),Se!==X||xe.state!=="running"||s)return;if(t.arrival<0||t.stopped||!t.sound){xe===te&&await xe.suspend();return}ue(!0)}catch{}}function ie(){!t.sound||s||!F||D&&!r&&n?.state==="running"&&!H.missing||(D=!0,ue(!1,!0))}function ue(xe=!1,Se=!1){if(++X,!(!F||!t.sound||t.stopped&&!Se||s)){if(!t.stopped&&!n&&Q(!0),!xe&&H.missing&&!w&&(w=!0,G()),!n)try{se()}catch{Q(!1),H.errors.push("init"),s=!0;return}d=!1,Se&&t.stopped&&n.state!=="running"&&n.resume().catch(()=>{}),re(!1)}}function re(xe){r=!!(xe||d||!t.sound||t.stopped),H.quiet=r,t.sound||(D=!1),Q(!r&&!s),!(!n||s)&&(clearTimeout(i),r?(a.gain.cancelScheduledValues(n.currentTime),a.gain.setTargetAtTime(0,n.currentTime,.006),i=setTimeout(()=>{r&&n.state==="running"&&n.suspend().catch(()=>{})},42)):(n.state!=="running"&&n.resume().catch(()=>{}),a.gain.setTargetAtTime(.947,n.currentTime,.017)))}function _(xe,Se){let ye=t.lens.camera.matrixWorld.elements,Z=xe-ye[12],N=Se-ye[14],k=He(Z,N);return[ae((Z*ye[0]+N*ye[2])/he(.42,k)*.987,-.823,.823),1-.726*S(1.281,7.664,k)]}function E(xe,Se,Ve,ye=1,Z=0,N=0){if(r||!n||s||!e.motor)return;let k=xe==="cut"?e.snips[b++*5%e.snips.length]:e[xe];if(!k)return;let[P,me]=Se==null?[0,1]:_(Se,Ve),ce=ye*me*R[xe];if(ce<1e-4)return;let j=n.createBufferSource();j.buffer=k,j.playbackRate.value=Z||o(.923,1.086);let I=W(p,ce);if(n.createStereoPanner){let ee=n.createStereoPanner();ee.pan.value=ae(P+(xe==="cut"?o(-.286,.276):0),-.96,.96),j.connect(ee),ee.connect(I)}else j.connect(I);j.start(n.currentTime+N),O.add(j),j.onended=()=>{O.delete(j),j.disconnect(),I.disconnect()},H.plays[xe]=(H.plays[xe]||0)+1}function J(){if(!(!n||s)){for(let xe of O)try{xe.stop()}catch{}O.clear(),f.gain.cancelScheduledValues(n.currentTime),f.gain.setTargetAtTime(0,n.currentTime,.015),p.gain.setTargetAtTime(0,n.currentTime,.003),p.gain.setTargetAtTime(1,n.currentTime+.029,.006)}}function oe(){J(),q=v=b=0,z=-4,c=.08,x=0,H.speed=0,H.plays={}}function le(xe){if(r||n?.state!=="running"||s||!e.motor)return;let{s:Se,area:Ve,end:ye}=t,Z=ye<0&&Se.phase==="mowing",N=ae(ge(Se.v)/1.4),k=Ve>0?ae(Ve/he(.001,Se.width()*xe)):0,P=n.currentTime,me=Z?60+35*N-1.781*k+.869*K(P*7.1)+.536*K(P*11.939):44;if(H.speed=me,t.clock-v>.023||v===0){m.playbackRate.setTargetAtTime(me/64,P,Z?.091:.17),u.frequency.setTargetAtTime(331+N*168-62*k,P,.077);let ce=Z?(.056+.011*k+.013*N)*(t.first?1.064:1):0;f.gain.setTargetAtTime(ce,P,Z?.037:.133),v=t.clock}if(Z&&Ve>0&&(x+=Ve,t.clock-z>c||x>.216)){let j=ae(x/.105);E("cut",Se.deck.x,Se.deck.z,(.363+.415*k+.38*j)*o(.582,1.103),o(1.028,1.298)-.217*j),c=(o()<.692?o(.058,.086):o(.106,.168))*(.924+.215*j)/(N*.473+.502),z=t.clock,x=0}Se.picked>q&&(q=Se.picked,E("pickup",null,null,1,2**((q-1)/6)))}function fe(){E("sweep")}function we(){J()}function Le(){Q(!1),++X,L?.terminate(),te&&te.close().catch(()=>{}),n&&!s&&(s=!0,clearTimeout(i),n.close().catch(()=>{}))}return typeof window<"u"&&window.addEventListener("pagehide",xe=>{xe.persisted||Le()}),t.note=E,{wake:ue,enable:ie,hush:re,note:E,step:le,reset:oe,finish:fe,jump:we,report:H,close:Le,autoplayIntro:A,get audible(){return!r&&!s&&!!e.motor&&n?.state==="running"},get context(){return n},get output(){return a},samples:e}}import*as _s from"../vendor/three.module.min.js";import*as Co from"../vendor/three.module.min.js";var ki=[[-.29,.051],[-.169,.022],[-.044,.058],[.056,.062],[.111,.034],[.146,.026],[.169,.006],[.214,0]],$1=[[.031,-.115,.041],[.105,-.121,.096],[.17,-.126,.101],[.255,-.104,.069],[.33,-.149,.01],[.362,-.167,-.038],[.394,-.178,-.106],[.412,-.187,-.166]],Si=[.14,.05,.012,.007,.005,0,0,.031,.091,.254,.764,1.02,.431,-.536,-.427,.174,.59,.131,.023,.009,.006];function Ki(t,e,o){let n=ki.length,a=new Co.BufferGeometry,l=[],p=new Co.BufferAttribute(new Float32Array(n*18),3).setUsage(Co.DynamicDrawUsage);a.setAttribute("position",p);let m=new Co.Mesh(a,new Co.MeshBasicMaterial);m.frustumCulled=!1,m.visible=!1,t.casters.add(m);for(let y=0;y<3;y++)for(let d=0;d<n-1;d++){let r=(y*n+d)*2,s=[r,r+1,r+2,r+2,r+1,r+3];l.push(...s,...s.reverse())}a.setIndex(l);for(let[y,[d,r]]of ki.entries())p.setXYZ(2*y,d,.022,r),p.setXYZ(2*y+1,d,.022,-r);let f=-100;function u(){let y=o.cross;if(m.visible=y>=-1.93&&y<1.776&&!e.reduced&&e.end<0,!m.visible)return;let d=Ae((y+1.029)*12),r=s=>Si[We(Si.length-1,he(s,0))];if(f!==d){let s=2*n;for(let i of[-1,1]){let q=r(d)+.14*i;for(let[z,x,c]of $1){let v=.62*(r(d-1)-r(d))*he(0,z-.19),b=K(q)*z+v,O=$(q)*z*i;p.setXYZ(s++,x,b,O),p.setXYZ(s++,c,b+.011,O)}}f=d,p.needsUpdate=!0}m.position.set(-8.113+4.018*y,5.383-.042*y+.023*K(6.9*y),10.673-.469*y)}return{flap:m,show:u}}import{Vector3 as Gn}from"../vendor/three.module.min.js";import{Vector3 as el}from"../vendor/three.module.min.js";var so={x:.973,y:.024,z:8.4,angle:Pe+.12},tl=t=>({x:t.x,z:t.z}),vn=(t,e,o)=>({x:t.x+o*K(e),z:t.z+o*$(e)}),hn=(t,e,o)=>({x:be(t.x,e.x,o),z:be(t.z,e.z,o)}),Rr=(t,e)=>ut(e.x-t.x,e.z-t.z),ol=(t,e)=>He(t.x-e.x,t.z-e.z);function nl(t){let e=so.angle,o=.222,n=vn(so,e,-.121),a=vn(n,e-Pe*.5,-o),l=T=>vn(a,T-Pe*.5,o),p=tl(t),m=l(0),f=Rr(p,m)+ae(Qe(t.yaw-Rr(p,m)),-.343,.343),u=vn(p,f,1.16),y=vn(m,Pe,.851),d=[p];for(let T=1;T<=103;T++){let h=T/103,L=hn(p,u,h),w=hn(u,y,h),G=hn(y,m,h);d.push(hn(hn(L,w,h),hn(w,G,h),h))}let r=d.length-1;for(let T=1;T<=63;T++)d.push(l(e*T/63));let s=d.length-1;for(let T=1;T<=16;T++)d.push(hn(n,so,T/16));let i=0,q=f,z=d.length-1;for(let T=0;T<d.length;T++){let h=d[T],L=d[he(T-1,0)],w=Rr(L,d[We(T+1,z)]);h.a=q+=Qe(w-q),i+=ol(L,h),h.d=i}let x=d[r].d,c=0,v=0;for(let T=0;T<d.length;T++){let h=d[T],L=d[he(T-1,0)],w=S(x-.552,x+.037,h.d),G=be(1.295,.601,w)*(.327+.673*S(0,.263,i-h.d));c+=(h.d-L.d)/G,v+=(h.d-L.d)/be(.381,.237,w),h.t=c,h.step=v,h.curve=w}let b=(Math.round(v-.274)+.274)/v;for(let T of d)T.step*=b;v*=b;function O(T,h){let L=0,w=z;for(;w-L>1;){let R=w+L>>1;d[R][h]>T?w=R:L=R}let G=d[L],g=d[w],C=ae((T-G[h])/(g[h]-G[h])),H=R=>be(G[R],g[R],C);return{x:H("x"),z:H("z"),step:H("step"),a:H("a"),curve:H("curve")}}return{at:O,time:c,steps:v,turn:d[r].t,out:d[s].t}}function Wi(t,e,o){let n=Pn(e,o),a=(o?e>0:e<0)?.5:0,l={p:new el,angle:0,yaw:0,weight:0},p=[];for(let f=-1;f<=Math.ceil(t.steps)+2;f++){let u=f+a,y=t.at(u,"step"),d=u>=t.steps,r=e*(d?o?.036:.078:o?.053:.062),s=d?o?.108:-.023:o?.089:-.098,i=d?so.angle:y.a,q=vn(vn(d?so:y,i,s),i+Pe*.5,r);p[f+1]={...q,a:i+.099*e,last:d}}function m(f,u,y){let d=Ae(y-a),r=p[We(d+1,p.length-2)],s=p[We(d+2,p.length-1)],i=r.last?0:ae((y-d-a-.207)/.586),q=(1.29-.866*i)*i*i+.576*i,z=be(r.x,s.x,q)-f.x,x=be(r.z,s.z,q)-f.z,c=K(i*Pe),v=.037*c,b=f.yaw;l.p.set(z*$(b)-x*K(b),so.y-f.y+.034+v,z*K(b)+x*$(b)),l.yaw=Qe(be(r.a,s.a,q)-b),l.angle=c*(.425-.549*i),l.weight=S(0,.244,u),l.down=i===0||i===1}return{pin:l,id:n,touch:m}}function Jr(t){let e=nl(t),o=[-1,1].flatMap(f=>[Wi(e,f,!0),Wi(e,f,!1)]),n=Object.fromEntries(o.map(f=>[f.id,f.pin])),a=0,l=t.y;function p(f){let u=a+=f,y=e.at(u,"t");t.x=y.x,t.z=y.z,t.yaw=y.a,t.y=be(l,so.y,S(0,.213,u));let d=he(0,u-e.time),r=y.step+d*2.71;for(let s of o)s.touch(t,u,r);t.pace=Ee*r,d>.588&&(t.mode="bench",t.t=0)}function m(){let f=Ae(a*12)/12,u=e.at(f,"t"),y=S(e.time-.149,e.time+.366,f),d=K(Pe*S(e.turn-.41,e.out+.08,f)),r=1-S(.017,.267,f),s=K(Pe*S(-.036,.272,f));return{look:.51*d,tilt:-.19*d,trail:-.91*d,nod:-.073+.081*$(2*Ee*u.step)-.161*d+.181*K(Pe*y)+.184*s,ears:-.482*s-.236*y,press:.647*s,fold:.19*r,trailLeg:.61*r,tailSit:S(e.time+.014,e.time+.526,f),fan:K(f*4.26)*.46-.94*d,walk:(1-.53*u.curve)*(1-y)*(1-r),sit:y,step:u.step*Ee,prints:n}}return{advance:p,pose:m,path:e,get time(){return a}}}var Xt=(t,e,o=0)=>({x:t,z:e,y:o}),Gt=(t,e,o,n=0)=>Xt(t.x+o*K(e),t.z+o*$(e),n),nt=(t,e)=>He(t.x-e.x,t.z-e.z),qt=(t,e)=>ut(e.x-t.x,e.z-t.z),Uo=(t,e,o)=>t+ae(Qe(e-t),-o,o),xs=(t,e,o,n)=>(t.x=be(e.x,o.x,n),t.z=be(e.z,o.z,n),t.y=be(e.y,o.y,n),t),oo=(t,e,o)=>{let n=o.x-e.x,a=o.z-e.z,l=ae(((t.x-e.x)*n+(t.z-e.z)*a)/he(1e-5,n*n+a*a));return He(t.x-e.x-n*l,t.z-e.z-a*l)},Qs=(t,e,o=1.4)=>nt(t.deck,e)>o&&nt(t,e)>.88,xo=(t,e,o=0)=>!t.isCut(e.x,e.z)&&(!o||!t.isCut(e.x-o,e.z)&&!t.isCut(e.x+o,e.z)&&!t.isCut(e.x,e.z-o)&&!t.isCut(e.x,e.z+o)),Xn=(t,e,o)=>t+Qe(e-t)*o,Fn=t=>Xt(t.x,t.z,t.y),yn=t=>Ae(t*12+1e-5)/12,Rn=(t,e)=>Math.max(0,$(qt(t,e)-t.angle)),Yo=Xt(so.x,so.z,so.y),Dr=Xt(-5.058,-1.315,1.459),sl=Xt(-5.058,2.79,1.459);function Li(t){let{s:e}=t,o={},n={},a=[],l=[{},{},{}],p=ba(t,o,l[0]),m=()=>t.lens.camera.aspect<.84,f=()=>qs(t.lens.camera.aspect);function u(){let{index:Z,x:N,z:k,y:P,yaw:me}=f();Object.assign(o,{perch:Z,trail:null,x:N,z:k,y:P-.054,yaw:me})}let y,d,r=0,s=0,i=null,q=0;function z(Z,N,k,P=1){t.note?.(Z,N,k,P)}function x(){y=ft(77843),u(),Object.assign(o,{earliest:t.clock+8.017,late:t.clock+11.72,seek:0,mode:"hide",t:0,stroll:null,bound:null,hop:null,id:0,face:0,pose:{},wait:y(8,11.8),run:0,pace:0,target:null,ear:1,murmur:0}),Object.assign(n,Xt(e.deck.x,e.deck.z,.474),{mode:"button",t:0,yaw:1.525,wait:y(5.6,8.8),pose:{},wing:0,count:0,flight:null,search:0,cross:-100,passes:0,peck:0,press:null});for(let[Z,N]of l.entries())Object.assign(N,Xt(Z===0?1.78:Z===1?-3.93:3.97,Z===0?.75:Z===1?-.593:1.61,.702),{phase:Z*1.9,yaw:0,pitch:0,bank:0,t:0,top:0,bottom:0,visible:!0});p.reset(),a.length=0,d=-1,r=0,i=null,q=0,s=1.62,t.bump=0,Ve(0)}function c(Z,N,k=1.438){if(oo(e.deck,Z,N)<k||oo(e,Z,N)<.871)return!1;let P=(Z.x+Ht)/.04,me=(Z.z+Rt)/.04,ce=(N.x+Ht)/.04,j=(N.z+Rt)/.04,I=Ae(P),ee=Ae(me),Y=Ae(ce),ne=Ae(j),ve=ce>P?1:-1,pe=j>me?1:-1,de=ge(j-me),ze=ge(ce-P),Ke=(ve>0?I+1-P:P-I)*de,Oe=(pe>0?ee+1-me:me-ee)*ze;for(;;){if(I<0||I>=e.cols||ee<0||ee>=e.rows||e.mask[(I+ee*e.cols)*4])return!1;if(I===Y&&ee===ne)return!0;I!==Y&&(Ke<Oe||ee===ne)?(Ke+=de,I+=ve):(Oe+=ze,ee+=pe)}}let v=new Gn,b=new Gn,O=new Gn,T=new Gn,h=0;function L(Z,N){let{camera:k,project:P}=t.lens;if(!P)return 0;let{from:me,to:ce,ang:j,high:I}=Z,ee=be(me.x,ce.x,.47)-N.x,Y=be(me.z,ce.z,.47)-N.z,ne=I+.338,ve=K(j),pe=$(j),de=k.position.x-ee,ze=k.position.z-Y,Ke=(de*ve+ze*pe)/he(.01,He(de,ze)),Oe=S(-.351,.156,Ke)*(1-S(.657,.984,Ke));if(P(v.set(ee+ve*.176,ne,Y+pe*.176)),P(b.set(ee+ve*.458,ne+.214,Y+pe*.458)),v.z>1||ge(v.x)>1.062||ge(v.y)>.89)return-.843;let Te=He((v.x-T.x)*k.aspect,(v.y-T.y)*.797),je=t.first?0:1-S(-.033,.141,Te-h),Xe=1-S(.703,.976,he(ge(v.x),ge(b.x)));for(let De of e.daisies){if(De.picked)continue;P(O.set(De.x-N.x,.471,De.z-N.z));let B=He((O.x-v.x)*k.aspect,O.y-v.y);Xe-=.614*(1-S(.073,.275,B))}return(.476+3.371*Oe)*Xe-3.213*je+.387*Ke}function w(){if(t.lens.project){let ne=Ko(t),{camera:ve,project:pe}=t.lens;pe(T.set(ne.x,1.093,ne.z)),h=.36/(Math.tan(.5*ve.fov*Pe/180)*he(.21,nt(ne,ve.position)))}let Z=he(-.532,We(1.4,e.v)),N=[0,.438,1.173,2.053,2.831].map(ne=>{let ve=Gt(e.deck,e.angle+ae(e.turn,-.79,.79)*We(.41,.5*ne),ne*Z);return ve.x=ae(ve.x,-3.12,3.12),ve.z=ae(ve.z,-3.27,3.27),ve}),k=[.684,1.496,2.386].map(ne=>{let ve=Gt(e.deck,e.angle,ne*Z);return Xt(ae(ve.x,-3.12,3.12)-e.deck.x,ae(ve.z,-3.27,3.27)-e.deck.z)});function P(ne,ve,pe){let de=N[pe],ze=N[pe+1],Ke=N[pe+2];return We(oo(ze,ne,ve),oo(Ke,ne,ve),oo(ne,de,ze),oo(ve,ze,Ke))}let me=-1/0,ce=null,j=Fn(o),I=y()<.588?2:3,ee=t.lens.camera.position,Y=ee?qt(j,ee):e.angle+Pe;for(let ne=0;ne<124;ne++){let ve=ne===0?qt(o,l[0]):y(0,Ee),pe=j,de=[];for(let Te=0;Te<I;Te++){let je=null;for(let Xe=0;Xe<4;Xe++){let De=ae((Te?y(-2.362,2.362):y(-.457,.457))+.472*Xe*(Xe%2===0?-1:1),-2.403,2.403),B=ne%2?1:-1,Ce=ee?qt(pe,ee)-B*y(1.032,1.483):ve,Fe=Y+Pe+B*y(-.341,.473),Ge=Xe||ne<79?ve+De:Te===0?Fe:ve+ae(Qe(Ce-ve),-2.316,2.316),Ue=Gt(pe,Ge,ne>=79&&!Te?y(.879,1.086):y(.621,1.088),.161);if(!(ge(Ue.x)>3.176||ge(Ue.z)>3.311||!xo(e,Ue,.075)||!c(pe,Ue,1.558))&&!a.some(Ie=>!Ie.flat&&nt(Ie,Ue)<.485)){je={from:pe,to:Ue,ang:Ge,span:y(.461,.554),high:y(.267,.386),side:Te%2?-1:1},de.push(je),pe=Ue,ve=Ge;break}}if(!je)break}if(de.length<2)continue;let ze=1-ge($(de[0].ang-e.angle)),Ke=0;for(let Te=0;Te<de.length;Te++){let je=P(de[Te].from,de[Te].to,Te);Ke-=(1-S(1.15,1.631,je))*(Te===0?13.341:Te===1?8.203:4.294)}let Oe=Rn(e,pe)*1.01+Rn(e,de[0].to)*.91+.677*G(pe)+.471*ze+.312*de.length+.32*$(de[0].ang-qt(o,l[0]))+.11*y()+Ke+L(de[0],k[0])+.919*L(de[1],k[1])+(de[2]?.647*L(de[2],k[2]):0);Oe>me&&(me=Oe,ce=de)}return ce?(o.mode="hunt",o.hop=ce,o.id=0,o.t=-.454,o.wait=y(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0):!1}function G(Z){let N=Math.sin(e.angle-qt(e,Z));return S(.78,.384,ge(N+.19))*(1-S(4.14,5.88,nt(e,Z)))}function g(Z){let N=-999,k=null,P=Gt(e.deck,e.angle,We(he(e.v*2.226,0),3.29));for(let me=0;me<108;me++){let ce=me===0?qt(o,Yo):me===1?qt(e.deck,o):y(-Pe,Pe),j=Gt(o,ce,me===0&&Z?We(2,nt(o,Yo)):y(.813,3.967)),I=Xt(ae(j.x,-3.216,3.216),ae(j.z,-3.32,Z?so.z:3.328));if(nt(o,I)<.38)continue;let ee=oo(e.deck,o,I)<We(.944,nt(o,e.deck)-.014)||oo(e,o,I)<We(.725,nt(o,e)-.014),Y=xo(e,I),ne=We(2.63,nt(e.deck,I)),ve=Z?(nt(o,Yo)-nt(I,Yo))*1.708+1.23*$(qt(o,I)-qt(o,Yo)):(Y?6.4:0)+(xo(e,I,.159)?1.4:0)+1.04*G(I)+.88*Rn(e,I)-.523*nt(o,I),pe=oo(I,e.deck,P),de=S(2.522,3.264,he(ge(I.x),ge(I.z))),ze=Z?0:3.51*S(.875,1.746,pe)-1.91*de+1.03*(1-S(1.978,2.812,ne))+.55*Rn(e,I),Ke=ve+ne*.92+(ne>1.675?2.89:0)-22*ee-.12*y()+ze;Ke>N&&(N=Ke,k=I)}o.trail=null,o.t=0,o.mode=Z?"retire":"bolt",o.hop=null,o.target=k||Gt(o,qt(e.deck,o),1),Z&&oo(e.deck,o,Yo)>1.25&&oo(e,o,Yo)>.82&&(o.target=Yo)}function C(Z,N,k,P){let me=N.x-Z.x,ce=N.z-Z.z,{x:j,z:I}=e.deck,ee=We(j,2.55),Y=he(j,-2.55),ne=We(I,2.7),ve=he(I,-2.7),pe=[0,1];function de(ze,Ke,Oe,Te){if(!(Oe===Te||ge(Ke)<1e-8))for(let je of[Oe,Te]){let Xe=(je-ze)/Ke;Xe>0&&Xe<1&&pe.push(Xe)}}de(Z.x,me,ee,Y),de(Z.z,ce,ne,ve),pe.length>2&&pe.sort((ze,Ke)=>ze-Ke);for(let ze=1;ze<pe.length;ze++){let Ke=pe[ze-1],Oe=pe[ze],Te=.5*(Ke+Oe),je=Z.x+me*Te,Xe=Z.z+ce*Te,De=je-ae(je,ee,Y),B=Xe-ae(Xe,ne,ve),Ce=De===0&&ee!==Y?0:me,Fe=B===0&&ne!==ve?0:ce,Ge=k+Te*P,Ue=Ce*Ce+Fe*Fe-P*P,Ie=De*Ce+B*Fe-Ge*P,at=De*De+B*B-Ge*Ge,et=Oe-Te,Ze=Ue>0?ae(-Ie/Ue,-et,et):Ie<0?et:-et;if(at+Ze*(2*Ie+Ue*Ze)<0)return!1}return!0}function H(Z,N){let k=he(0,-N),P=1.482+1.4*k,me=Z.span*1.4,ce=nt(o,e.deck),j=ne=>ge(ne.x)<3.192&&ge(ne.z)<3.319&&xo(e,ne,.038)&&C(o,ne,P,me)&&c(o,ne,1.457)&&!a.some(ve=>!ve.flat&&nt(ve,ne)<.485);if(ce<P)return!1;if(j(Z.to))return!0;let I=Z.ang,ee,Y=-1/0;for(let ne=0;ne<27;ne++){let ve=I+(ne%2?1:-1)*Math.ceil(ne*.5)*.238,pe=ne%3===2?.714:We(1.137,Z.span*2.185),de=Gt(o,ve,pe,.161);if(!j(de))continue;let ze=Gt({x:0,z:0},e.angle,ae(e.v,-.43,1.4)*(Z.span*.47+k)),Ke=L({from:o,to:de,ang:ve,high:Z.high},ze),Oe=$(ve-I)+.419*$(ve-o.yaw)+.123*We(3,nt(de,e.deck))+.337*Ke;Oe>Y&&(Y=Oe,ee=de)}if(!ee)return!1;Z.to=ee,Z.ang=qt(o,ee);for(let ne=o.id+1;ne<o.hop.length;ne++){let ve=o.hop[ne],pe=ve.from=o.hop[ne-1].to,de=nt(pe,ve.to);(de<.52||de>1.143)&&(ve.to=Gt(pe,ve.ang,.864,.161)),ve.ang=qt(pe,ve.to)}return!0}function R(Z){let N=o.hop[o.id];if(o.t<Z&&(o.t<0&&o.t>=-.167&&!N.sighted&&(e.phase!=="ready"||!N.lead)&&(N.sighted=!0,H(N,o.t)),o.t>=0&&o.t-Z<0&&!H(N,o.t))){g(!1);return}let{from:k,to:P,ang:me,span:ce,high:j}=N,I=o.t/ce;if(!c(o,P,I>0?1.429:1.446)||!xo(e,o)){g(!1);return}let ee=ae(I);xs(o,k,P,ee),o.y+=j*4*ee*(1-ee);let Y=o.hop[o.id+1],ne=Y?Xn(me,Y.ang,S(.929,1.521,I)):me;o.yaw=Uo(o.yaw,ne,7.916*Z),I>1.418?(o.id++,o.id===o.hop.length?(o.mode="hide",o.hop=null,o.t=0,o.ear=y()<.5?-1:1):o.t=-.123):o.t>=0&&o.t-Z<0&&(q++,z("jump",o.x,o.z))}function W(Z){if(!o.bound){let ee=be(o.x,so.x,.383),Y=Xt(ae(ee,-2.533,2.488),5.211,so.y);o.bound={from:Fn(o),foot:Y,u:0,T:.733+We(.078,ge(Y.x-o.x)*.038)},z("jump",o.x,o.z,.632)}let N=o.bound,{from:k,foot:P,T:me}=N,ce=Z/me,j=We(1,ce/he(.001,1-N.u));N.u=We(1,N.u+ce);let I=qt(o,P);o.yaw=Uo(o.yaw,I,Z*8.73),o.x=be(o.x,P.x,j),o.z=be(o.z,P.z,j),o.y=be(k.y,P.y,N.u)+2.62*N.u*(1-N.u),N.u>=1&&(o.bound=null,o.pace=0,o.stroll=Jr(o),o.stroll.advance(0))}function U(Z){let N=o.mode==="retire";if(N&&o.z>5.197){o.stroll??=Jr(o),o.stroll.advance(Z),o.mode==="bench"&&(o.stroll=null);return}if(N&&(o.bound||o.z>=3.142)){W(Z);return}let{target:k}=o,P=nt(o,k);if(P<.052){if(N){if(k!==Yo){g(!0);return}o.mode="bench",o.t=0,o.y=so.y;return}if(!Qs(e,o,1.576)||!xo(e,o)){g(!1);return}o.mode="hide",o.t=0,o.wait=he(.547,o.wait);return}let me=nt(e.deck,o)<1.475||nt(e,o)<.883;if(o.t>.195&&me&&(!Qs(e,k,1.462)||oo(e.deck,o,k)<.832||oo(e,o,k)<.764)){g(N);return}let ce=qt(o,k),j=1-S(.716,1.412,We(nt(e.deck,o),nt(e,o)+.203));j>0&&(ce=Xn(ce,qt(nt(e,o)+.203<nt(e.deck,o)?e:e.deck,o),.96*j));let I=N?be(1.295,2.331,S(2.612,3.152,o.z)):1.976,ee=We(P,Z*be(I,3.112,j)*be(.429,1,S(0,.311,P)+j*.6));o.yaw=Uo(o.yaw,ce,Z*18.52),o.x+=K(ce)*ee,o.z+=$(ce)*ee,o.pace+=ee*Ee/.512;let Y=xo(e,o)?.132:N?.026:.019;o.y=bo(o.y,Y,14,Z),o.t>2.87&&!N&&g(!1)}function V(Z){if(q||o.target||o.wait>2.41||e.phase!=="ready"||t.first||t.reduced)return!1;let N=o.wait,k=_r[o.perch],[P,me]=k[0],ce=ut(P,me);if(!o.trail){if(N<2.298)return!1;o.trail={x:o.x,z:o.z,pace:0,u:0,a:ce,from:o.yaw}}let j=o.trail,I=S(1.948,.22,N);if(j.pace=Je(.14,.536,1.841,2.39,2.41-N),o.pace+=He(P,me)*(I-j.u)*Ee/.512,j.u=I,o.x=j.x+P*I,o.z=j.z+me*I,j.a=Xn(ce,k[1][0],S(.53,.018,N)),N>1.902?o.yaw=be(j.from,j.a,S(2.421,1.941,N)):o.yaw=Uo(o.yaw,j.a,6.625*Z),o.y=.078-.057*j.pace+.008*K(2*o.pace)*j.pace,N>0)return!0;o.trail=null;let ee=Fn(o),Y=[];for(let[ne,ve]of k.slice(1).entries()){let[pe,de,ze,Ke,Oe]=ve,Te=ne?.491:.486,je=Gt(ee,pe,de,.161);if(!c(ee,je,1.476)||!C(ee,je,1.482,Te*1.4))return!1;Y.push({from:ee,to:je,ang:pe,span:Te,high:ze,lead:Ke,drift:Oe,side:ne===0?1:-1}),ee=je}return o.mode="hunt",o.hop=Y,o.id=0,o.t=-.454,o.wait=y(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0}function F(){if(e.phase!=="mowing"||!t.lens.project)return o.wait<=0;if(t.clock>=o.late)return!0;if(t.clock<o.earliest||t.clock<o.seek||o.t<.17)return!1;o.seek=t.clock+.164;let Z=ae(e.v,-.36,1.4)*.78,N=t.lens.project(v.set(o.x-Z*K(e.angle),.683,o.z-Z*$(e.angle))),k=ge(N.x),P=ge(N.y);return!(N.z>1||P>.801||ge(e.turn)>.693||k>1.172||o.wait>.246&&(k>.832||P>.61||ge(e.turn)>.256))}function D(Z){o.t+=Z,o.wait-=Z;let N=o.mode==="retire"||o.mode==="bench";if(o.mode==="bench")return;let k=o.mode==="hunt"&&o.t>=Z&&o.t<o.hop[o.id].span+Z;if(!N&&!k&&e.progress()>=.75&&g(!0),o.mode==="hide"||o.mode==="hunt"){if(!Qs(e,o,1.428)||!xo(e,o))g(!1);else if(o.mode==="hide"&&!V(Z)){o.trail=null;let P=e.phase==="ready"&&!q?o.yaw:qt(o,e);o.yaw=Uo(o.yaw,P,1.312*Z),o.y=bo(o.y,.078,4,Z),F()&&!w()&&(o.wait=.396,o.seek=t.clock+.39,o.earliest=o.seek,o.late=he(o.late,o.seek))}}if(o.mode==="hunt"?R(Z):(o.mode==="bolt"||o.mode==="retire")&&U(Z),o.z<4.38)for(let P of[e,e.deck]){let me=nt(P,o),ce=P===e?.576:.846;if(me<ce){let j=qt(P,o);o.x+=K(j)*(ce-me),o.z+=$(j)*(ce-me)}}o.murmur-=Z,o.murmur<=0&&nt(o,e.deck)<1.757&&e.phase==="mowing"&&(z("purr",o.x,o.z),o.murmur=4.6)}function M(Z,N){for(let k=0;k<3;k++){let P=l[k],me,ce,j,I,ee=3.86,Y=N+P.phase;if(k===0)if(o.mode==="hunt"){let je=o.hop[o.id];I=je.ang;let Xe=o.hop[o.id+1],De=ae(o.t/je.span),B=Xe?Xn(I,Xe.ang,S(.662,1.038,o.t/je.span)):I,Ce=je.lead?.022*K(7.62*N):.103*K(7.62*N),Fe=je.lead||.461+.063*K(De*Pe),Ge=B+(je.drift||0);me=o.x+K(Ge)*Fe+$(Ge)*Ce,ce=o.z+$(Ge)*Fe-K(Ge)*Ce,j=.666+(je.high-.217)*K(De*Pe)+.034*$(8*N)+.097*S(-.457,.11,o.t)+.087*De*De,je.lead&&(j-=.052*K(De*Pe)),ee=21.275}else if(o.trail)I=o.trail.a+.273*K(7*N),me=o.x+.417*K(I),ce=o.z+.417*$(I),j=.661+.067*K(N*7.631),ee=8.821;else{I=P.phase+.932*N+.267*K(1.21*Y);let je=o.mode==="bench"||o.mode==="retire",Xe=S(2.291,.132,o.wait),De=be(1.014,.464,Xe);me=ae((je?.131:o.x)+De*K(I),-3.163,3.16),ce=ae((je?.173:o.z)+De*$(I),-3.378,3.281),j=.663+.136*K(3.2*Y)+.057*$(7.6*Y),e.isCut(me,ce)&&o.mode==="hide"&&(me=be(me,o.x,.74),ce=be(ce,o.z,.74))}else{let Te=k===2,je=Te?1:-1;me=je*(3.979+.189*K(.664*Y)+.151*$(2.996*Y)),ce=K((Te?.391:.448)*Y)*3.156+.301*$(2.116*Y),j=.772+.163*K(Y*2.45)+.069*K(Y*5.62)+.351*(1-S(.26,1.8,ge(ce+1))),I=ut(.51*je*$(.636*Y),$(Y*.478))}let ne=Xt(me,ce,j),ve=e.deck;if(oo(e,P,ne)<.893||oo(ve,P,ne)<.734){ne.y=he(ne.y,1.819);let Te=nt(ne,e)<.84?e:ve,je=qt(Te,P);ne.x+=.613*K(je),ne.z+=.613*$(je),ee=14.324}let pe=P.yaw;P.t||(P.x=ne.x,P.z=ne.z,P.y=ne.y,P.yaw=I),P.t+=Z;let de=qt(P,ne),ze=ae(Qe(de-P.yaw),-.647,.647),Ke=.28+.093*K(N*4.8)-ae(ne.y-P.y,-.24,.276);if(k===0&&o.mode==="hunt"){let Te=o.hop[o.id],je=o.t/Te.span,Xe=Je(-.354,.163,.791,1.26,je),De=t.lens.camera.position;if(!Te.glide&&je>-.45){let B=De?qt(o,De)-Te.ang:-Te.side*1.262;t.lens.optics?.sight&&(v.set(be(Te.from.x,Te.to.x,.52),.828,be(Te.from.z,Te.to.z,.52)),t.lens.optics.sight(v,b),B=ut(b.x,b.z)-Te.ang),Te.glide=[-1.107*K(B),1.079*$(B)]}Te.glide&&(ze=be(ze,Te.glide[0]+.198*K(9.8*N),Xe),Ke=be(Ke,Te.glide[1]+.316*K(8.212*N),Xe))}P.bank=bo(P.bank,ze,k?5.145:10.691,Z),nt(P,ne)>.032&&(P.yaw=Uo(P.yaw,de,Z*5.71)),P.pitch=bo(P.pitch,Ke,11.2,Z);let Oe=We(1,4.18*Z/he(1e-5,nt(P,ne)),bo(0,1,ee,Z));if(P.x=be(P.x,ne.x,Oe),P.z=be(P.z,ne.z,Oe),P.y=bo(P.y,ne.y,ee,Z),k===0){if(o.mode==="hunt"){let Te=nt(o,P),je=o.y+.51*(1-S(.218,.414,Te)),Xe=he(0,.063-ge(je-P.y));P.y=he(P.y,je)+Xe*Xe/.252}p.visit(Z),P.t>Z&&t.visit&&(P.yaw=Uo(pe,P.yaw,10.1*Z))}P.y=he(P.y,1.94*S(.897,.443,nt(P,e)),1.063*S(.817,.524,nt(P,e.deck)))}}function Q(Z,N=0){let k=(Z.x-e.deck.x)*K(e.angle)+(Z.z-e.deck.z)*$(e.angle),P=(Z.x-e.deck.x)*$(e.angle)-(Z.z-e.deck.z)*K(e.angle),me=ge(P)<1.237?(k-Math.sqrt(1.237**2-P**2))/he(.01,e.v):3,ce=1-S(1.319,2.332,me),j=t.lens.optics?.sight,I=N;j&&(j(v.set(Z.x,.17,Z.z),b),I=N+ae(Qe(ut(b.x,b.z)-N)*.612,-.754,.754));let ee={...Z,hurry:ce,angle:I,watch:N,t:0,down:1,up:0,duck:!1,flat:!1,age:0,born:t.clock,pose:{}};return a.push(ee),i=ee,ee}let te=new Gn;function X(Z){if(!t.lens.project)return G(Z);let{lens:N}=t,k=.173,P=Te=>N.project(te.set(Z.x-Te*K(e.angle),k,Z.z-Te*$(e.angle))),me=ae(e.v,-.41,1.4),{x:ce,y:j,z:I}=P(.39*me),ee=P(1.27*me).x,Y=N.camera.aspect,ne=t.first?.23:Y<.84?.42:.267,ve=t.first?.44:Y<.84?.449:.431,pe=t.first?ge(ce):ce,de=t.first?ge(ee):ee,ze=2.17*(1-S(0,ve,ge(pe-ne)))+1.61*(1-S(0,.453,ge(de-(ne+.179))));(I>1||ge(ce)>.901||j<-.49||j>.676)&&(ze-=5),ge(ee)>.9&&(ze-=.931);let Ke=Gt(e.deck,e.angle,me*2.4),Oe=oo(Z,e.deck,Ke);ze+=1.289*S(.562,1.37,Oe)+.336*S(.337,1.444,nt(Z,Ke));for(let Te of t.fieldFlowers||[]){if(e.isCut(Te[0],Te[1]))continue;let je=He(Te[0]-Z.x,Te[1]-Z.z);if(je<.296&&(ze-=2.01),je>2.3)continue;let Xe=N.project(te.set(Te[0],Te[2],Te[1]));Xe.z<I+.001&&(ze-=1.92*(1-S(.092,.273,He((ce-Xe.x)*Y,j-Xe.y))))}return ze}function se(){let Z=0,N;for(let k=0;k<60;k++){let P=e.angle+y(-.67,.67),me=Gt(e.deck,P,y(2.218,3.878));if(!xo(e,me,.241)||ge(me.x)>3.116||ge(me.z)>3.216||nt(o,me)<1.014||a.some(j=>nt(j,me)<.934)||e.daisies.some(j=>!j.picked&&nt(me,j)<.841))continue;let ce=X(me)+.433*$(P-e.angle)+.433*y();ce>Z&&(Z=ce,N=me)}return N?(Q(N,qt(N,e)),!0):!1}function A(Z){e.phase==="mowing"&&a.length<3&&e.time>=s&&!i&&(s=e.time+(se()?y(11.1,16.73):.57)),t.bump=0;for(let N of a){let k=nt(N,e.deck);N.t+=Z,!N.duck&&(N.t>4.662||k<1.23||nt(N,e)<1.143||nt(N,o)<.553||!xo(e,N))&&(N.duck=!0,N.age=0),N.duck?(N.age+=Z,N.down=he(N.down,S(0,.176,N.age)),N.down>=.999&&i===N&&(i=null)):(N.t>.215&&N.t-Z<=.215&&z("pop",N.x,N.z),N.up=S(0,.276,N.t),N.down=1-S(.149,.474,N.t),N.watch=Uo(N.watch,qt(N,e),1.42*Z)),!N.flat&&!xo(e,N)&&(N.flat=!0,N.buried=0,N.hit=k<.612,N.from=N.up,N.hit&&z("bump",N.x,N.z)),N.flat&&(N.buried+=Z,N.up=N.from*(1-S(.016,.215,N.buried)),N.hit&&N.buried<.263&&(t.bump+=.023*Je(.015,.103,.116,.238,N.buried)))}}let ie=Z=>be(S(0,1,Z),Z,.504);function ue(Z){let N=e.angle+ae(e.turn,-.626,.626)*We(.241,Z),k=Gt(e.deck,N,ae(e.v,-.63,1.4)*Z);return k.x=ae(k.x,-3.12,3.12),k.z=ae(k.z,-3.27,3.27),{deck:k,doll:Gt(k,N,-1)}}function re(Z){let{from:N,goal:k,span:P,rise:me,dest:ce}=Z,j=qt(N,k),I=$(j),ee=-K(j),Y=23,ne=[];for(let Ke=1;Ke<Y;Ke++){let Oe=Ke/Y,Te=Oe*P,je=ie(Oe),Xe=xs({},N,k,je);Xe.y+=4*me*Oe*(1-Oe)+.216*Je(0,.21,.27,.67,Oe);let{deck:De,doll:B}=ue(Te);ne.push({t:Te,p:Xe,doll:B,deck:De,b:K(Pe*Oe)})}let ve=We(2.686,.414*nt(N,k)+.075),pe=1/0,de=Z.side,ze={};for(let Ke=-9;Ke<10;Ke++){let Oe=Ke===0?Z.side:ve*Ke/9,Te=.104*ge(Oe-Z.side);for(let{t:je,p:Xe,deck:De,doll:B,b:Ce}of ne){ze.x=Xe.x+Oe*Ce*I,ze.z=Xe.z+Oe*Ce*ee,(ze.x>4.432||ge(ze.z)>4.09||ze.x<-5.099)&&(Te+=9);let Fe=He(nt(ze,B),he(0,Xe.y-1.492)),Ge=He(nt(ze,De),he(0,Xe.y-.476));Te+=2.9*he(0,1.062-Fe)**2+.13*he(0,1.4-Fe)**2,!(Z.button&&je<.26)&&(Te+=1.241*he(0,.931-Ge)**2,ze.x<-3.687&&(Te+=.241*he(0,1.505-Xe.y)))}Te<pe&&(pe=Te,de=Oe)}Z.side=de}function _(Z,N,k=3.486){let P=Fn(n);n.flight={from:P,goal:Z,dest:N,span:he(.834,nt(Z,n)/k),rise:N==="stripe"?.952:1.137,side:y(-.236,.236),button:n.mode==="button"},n.mode="fly",n.t=0,n.wing=0,N!=="stripe"&&re(n.flight)}function E(){let Z=ge(e.z-Dr.z)<1.247&&e.x<-.4?sl:Dr;_(Z,"fence",4.293),n.wait=y(5.792,8.93)}function J(Z){return e.isCut(Z.x,Z.z)&&Qs(e,Z,1.314)&&ge(Z.x)<3.258&&ge(Z.z)<3.407&&nt(Z,o)>.74}function oe(Z){let N=ae(e.v,0,1.4)*Z,k=Gt(e.deck,e.angle,N);return k.x=ae(k.x,-3.12,3.12),k.z=ae(k.z,-3.27,3.27),Gt(k,e.angle,-2.5,95e-5)}function le(Z){return!(ge(Z.x)>3.253||ge(Z.z)>3.413||nt(Z,o)<.784||!e.isCut(Z.x,Z.z)||t.freshness&&t.freshness(Z)>5.923)}function fe(){if(t.area<=0||ge(e.turn)>.215||e.v<.791)return;let Z=5.382,N=oe(.893);for(let P=0;P<3;P++)N=oe(ae(nt(n,N)/Z,.833,1.721));if(!le(N))return;_(N,"stripe",Z);let k=n.flight;k.span=ae(k.span,.833,1.721),k.bearing=e.angle,re(k)}let we=new Gn;function Le(Z,N){let{project:k,camera:P}=t.lens,me=qt(Z,e),ce=Ko(t),j=0;k&&(k(T.set(ce.x,.574,ce.z)),k(we.set(Z.x,.09,Z.z)),j=we.z<1?S(1.316,.862,he(ge(we.x),ge(we.y))):0);let I=-100,ee=Fn(Z);for(let Y=0;Y<35;Y++){let ne=N+2.4*Y,ve=ge(Qe(me+ne-Z.yaw));if(ve>2.04)continue;let pe=.157+.316*(.54+.46*K(Y*2.11)),de=Gt(Z,me+ne,pe,95e-5);if(!J(de)||nt(de,e)<1.234||nt(de,e.deck)<1.828||Rn(e,de)>.781)continue;let ze=Gt(de,me+ne,.179);if(!e.isCut(ze.x,ze.z)||!e.isCut(de.x-.108,de.z)||!e.isCut(de.x+.108,de.z)||!e.isCut(de.x,de.z-.108)||!e.isCut(de.x,de.z+.108))continue;let Ke=1.134*$(ne)+.204*$(ne+N)+.914*pe-.328*ve;if(k)if(k(we.set(de.x,.09,de.z)),we.z<1){let Oe=he(ge(we.x),ge(we.y+.041)*1.17),Te=He((we.x-T.x)*P.aspect,we.y-T.y);Ke+=(1-S(.697,1,Oe))*(2.193+j)-1.33*We(1.89,Oe),Ke-=1-S(.156,.413,Te)}else Ke-=2.788;Ke>I&&(I=Ke,ee=de)}return ee}function xe(Z){e.phase==="mowing"&&!t.reduced&&(n.cross>-10&&(n.cross+=Z),(n.passes===0||n.passes===1&&n.cross>12&&o.mode==="bench")&&e.z<.88&&$(e.angle)>.69&&(n.cross=-1.94,n.passes++)),n.t+=Z;let N=n.mode;if(N==="button"){if(n.x=e.deck.x,n.z=e.deck.z,n.yaw=t.enteringFirst?1.418+.107*S(1.718,5.94,t.arrival):t.arrival>=0?be(1.377,1.525,S(.68,2.01,t.arrival)):1.525,e.phase==="ready")return;if(!n.press){let k=Math.ceil(t.clock*12-1e-5);n.press={k,from:Ko(t).angle,pose:n.pose}}if(n.yaw+=Qe(Ko(t).angle-n.press.from),t.clock*12+1e-5<n.press.k+1)return;_(Dr,"fence",3.121),n.flight.beat=n.press.k+1,n.t=Math.max(0,t.clock-n.flight.beat/12),z("sing",n.x,n.z,.813)}if(n.mode==="fly"){let{span:k,goal:P,from:me,side:ce,rise:j,dest:I}=n.flight;if(I==="stripe"){let Ke=k-n.t,Oe=ge(Qe(n.flight.bearing-e.angle));if(Ke>.142&&Oe<.361){let je=oe(Ke);if(le(je)){let Xe=We(1,2.354*Z/he(.001,nt(P,je)));P.x=be(P.x,je.x,Xe),P.z=be(P.z,je.z,Xe)}}let Te=nt(P,e.deck);if(Oe>.813||Ke<.287&&(!J(P)||Te<1.829||nt(P,e)<1.251-1.325*he(0,Ke))){E();return}}let ee=ae(n.t/k),Y=qt(me,P),ne=K(Pe*ee),ve=n.y;xs(n,me,P,ie(ee)),n.x+=$(Y)*ce*ne,n.z-=K(Y)*ce*ne,n.y+=j*4*ee*(1-ee)+.216*Je(0,.21,.27,.67,ee)+.037*K(n.t*19)*ne;let pe=n.flight.button;pe&&(n.x+=2.414*n.t*(1-ae(n.t/.603))**2);let de={};for(let Ke=0;Ke<6;Ke++){let Oe=Ke*.061;if(n.t+Oe>k)break;let{deck:Te,doll:je}=ue(Oe),Xe=(n.t+Oe)/k;xs(de,me,P,ie(Xe)),de.x+=$(Y)*ce*K(Xe*Pe),de.z-=K(Y)*ce*K(Xe*Pe);let De=Oe*4.483;(!pe||n.t>.294)&&(n.y=he(n.y,1.038*S(1.047,.512,nt(Te,de))-De)),n.y=he(n.y,1.912*S(1.093,.386,nt(je,de))-De)}n.y=ae(n.y,ve-6.639*Z,ve+7.912*Z);let ze=qt(P,e);if(n.yaw=Uo(n.yaw,Xn(Y,ze,S(.536,.946,ee)),We(Z,n.t)*(pe?10.586:12.76)),n.wing=Je(0,.123,.921,1.09,ee),ee>=1){if(I==="stripe"&&n.y>P.y+.018){E();return}n.y=P.y,n.t=0,n.mode=I,n.wing=0,n.count=0,n.peck=0,n.dir=e.angle,I==="stripe"&&z("sing",n.x,n.z,.725)}}else if(N==="fence")n.wait-=Z,n.wait<=0&&fe();else if(N==="stripe"){if(!J(n)||nt(e,n)<1.223||nt(e.deck,n)<1.784||Rn(e,n)>.918||n.t>4.173){E();return}let k=n.t;if(n.count<2&&k>(n.count===0?.412:1.931)){n.count++,n.from=Fn(n);let P=n.count===1?y(-.743,.465):y(-.465,.679);n.to=Le(n,P),n.hop=k,n.toward=nt(n,n.to)>.01?qt(n,n.to):n.yaw,n.head=n.yaw}if(n.count){let P=ae((k-n.hop)/.282);n.yaw=Xn(n.head,n.toward,S(0,1,P)),xs(n,n.from,n.to,P),n.y+=4*P*(1-P)*.139}}}function Se(Z){let N=yn(Z),k=o,P=k.mode==="hunt",me=k.mode==="bench",ce=["bolt","retire"].includes(k.mode),j=qt(k,l[0]),I=yn(k.t),ee=N%4.162,Y=K(N*3.647),ne=P?k.hop[k.id]:null,ve=P?ae(Qe(ne.ang-k.yaw),-.77,.77):ae(Qe(j-k.yaw),-.638,.634)*.813,pe=t.s.phase==="ready"?S(1.5,.31,k.wait):S(4,.66,k.wait),de=P?ve:ce?.077*K(k.pace):be(.121*K(3.9*N),ve,pe),ze=me?1:ce?0:P?1-S(-.451,-.187,k.t):!q&&!k.target?1:S(.026,.337,I),Ke=Je(.967,1.232,1.709,1.912,ee),Oe=Je(.573,.742,.752,1.068,ee);if(k.pose={time:N,inhale:Y,sit:ze,look:de,tip:k.mode==="hide"?ze*Je(.269,.579,1.019,1.422,ee):0,nod:-.087-.216*pe-.138*Ke-.036*$(3.32*N),tilt:.112*K(2.62*N)-.194*Ke,left:.82*Oe-.31*Ke,right:Ke*.871-.334*Oe,twitch:K(N*10.7)*.417+.442*Oe,blink:(N+.246)%3.751<.099,fan:.194*K(3.417*N),walk:ce?1:0,step:k.pace,stretch:0,...P?Es(I/ne.span,ne.side):{}},k.mode==="hide"&&!q){let qe=(1-pe)*(1-S(.017,.643,t.s.time)),Me=ae(-.409-k.yaw,0,.49);if(k.trail||(k.pose.look+=Me*qe*(.94-.571*Je(.972,1.234,1.713,2.08,ee))),!t.reduced&&!t.first){let Re=S(3.421,2.624,k.wait)*S(1.466,1.915,k.wait)*S(.279,0,t.s.time),_e=ae(ut(l[0].y-k.y-.213,nt(k,l[0])),.12,.657),tt=ae(Qe(j-k.yaw),-.647,1.052);k.pose.look=be(k.pose.look,tt,Re),k.pose.nod=be(k.pose.nod,-_e+.057,Re),k.pose.tilt+=.126*Re*tt,k.pose.left+=.548*Je(3.347,3.101,2.86,2.633,k.wait),k.pose.right-=.362*Re}}if(k.trail){let qe=k.pose;qe.sit=1-.667*k.trail.pace,qe.walk=.814*k.trail.pace,qe.nod+=.192*k.trail.pace,qe.tip=be(qe.tip,.923+.064*K(k.pace),k.trail.pace),qe.ears=.594*k.trail.pace}if(P){let qe=k.pose;qe.chase=qe.stretch,qe.arch=qe.stretch*Je(.028,.269,.637,.964,I/ne.span),qe.lead=-ne.side;let Me=ut(l[0].y-k.y-.221,he(.224,nt(k,l[0]))),Re=qe.stretch,_e=-1.01*ae(Me,-.19,.618);qe.nod=be(qe.nod,_e,.767*Re+.26*(1-Re))-.123*Re,qe.look=be(qe.look,ae(Qe(j-k.yaw)*.855,-.499,.499),.882),k.t>ne.span&&(qe.look*=1-S(ne.span,1.17*ne.span,k.t))}if(k.bound){let{u:qe,foot:Me}=k.bound,Re=Es(qe,Me.x>k.x?1:-1);Re.rake*=1-S(.74,.964,qe),Re.nod+=.324*K(Pe*(qe-.423)),Object.assign(k.pose,Re,{walk:0,look:ae(Qe(qt(k,Me)-k.yaw),-.406,.404)})}else if(k.stroll)Object.assign(k.pose,k.stroll.pose());else if(k.mode==="retire"&&k.z>2.755){let qe=Je(2.793,3.042,3.063,3.14,k.z);k.pose.press=.441*qe,k.pose.nod=-.234*qe,k.pose.ears=.29*qe}me&&(k.pose.look=.823*ae(Qe(qt(k,e)-k.yaw),-.63,.63)+.072*K(3.55*N),k.pose.nod=-.052-.127*Ke-.027*$(3.41*N),k.pose.prints=null);let Te=Je(-.796,-.527,.246,.674,yn(n.cross));!t.reduced&&me&&(k.pose.nod-=.54*Te,k.pose.tilt+=.222*Te,k.pose.look=be(k.pose.look,.743-1.19*S(-.286,.497,yn(n.cross)),Te));let je=n,Xe=yn(je.t),De=je.mode==="stripe",B=je.mode==="button",Ce=je.mode==="fly",Fe=N%3.83,Ge=B?Fe:Ce&&je.flight.button||De?Xe+.235:0,Ue=Je(.252,.316,.352,.468,Ge)+.887*Je(.507,.575,.631,.709,Ge),Ie=De?Je(.75,.875,.97,1.114,Xe)+Je(1.14,1.26,1.285,1.46,Xe)+Je(2.481,2.67,2.772,2.861,Xe):0,at=Je(.885,1.073,1.346,1.536,Fe)-.81*Je(1.717,1.92,2.46,2.713,Fe),et=.538*ae(Qe(qt(je,e)-je.yaw),-.827,.863),Ze=Ce?je.wing:0,ke=De&&je.count?Je(0,.084,.179,.293,yn(je.t-je.hop)):0,Be=Ae(N*12+.001);if(je.pose={cant:Ce?.031*K(Be):.45*at-.049,yaw:Ce?.06:De?.136:B?-.016+.484*at+.471*Je(.144,.336,.687,.884,t.arrival??-1):et+.376*at,nod:(B?.081:-.05)-.058*$(6.43*N)+.066*at-.243*Je(.67,.821,.934,1.14,Fe),breath:K(7.693*N),blink:(Xe+.66)%3.236<.106,tail:(B?.627:0)+.096*K(6.2*N)+.582*Je(2.683,2.821,2.869,3.161,Fe),song:Ue,flick:at+.269*ke,wing:Ze+.113*ke,fly:Ze+.138*ke,feet:Ze+.358*ke,flap:[.91,.187,-.616,.126][Be%4]*Ze,peck:Math.min(1,Ie*1.033),crouch:De?.886*Je(.21,.324,.389,.487,Xe)+.813*Je(1.667,1.827,1.92,2.062,Xe):0},B&&t.enteringFirst&&N<5.936){let qe=Je(.061,.234,.472,.707,N),Me=Je(.581,.758,.815,1.133,N),Re=Je(.375,.563,.612,.73,N),_e=S(1.187,1.561,N),tt=1-S(5.323,5.927,N),it={yaw:-.229+.947*qe+.47*Me-.786*_e,cant:-.087+.363*qe-.037*Me-.187*_e,nod:.094+.358*Re-.193*Me-.373*_e+.036*$(N*6.8),crouch:.93*Re+.317*Je(.827,.906,.933,1.066,N),flick:.63*Me,blink:N>=.5&&N<.578,tail:.57+.346*qe-.294*Re+.639*Me+.101*K(7.31*N),wing:.43*Me,flap:.73*Me-.21*Re,grip:.76,song:Je(.24,.308,.335,.464,N)+.85*Je(.478,.548,.604,.69,N)};for(let lt in it)je.pose[lt]=lt==="blink"?it[lt]:be(je.pose[lt]||0,it[lt],tt)}if(B&&je.press&&Be>=je.press.k){let{pose:qe}=je.press;Object.assign(je.pose,{crouch:.964,yaw:.196*qe.yaw+.615,cant:qe.cant*.438-.097,tail:.578+.263*qe.tail,nod:.226+.231*qe.nod,wing:.385,flap:.428,blink:!1,song:0})}if(Ce&&je.flight.beat!=null){let qe=Be-je.flight.beat,Me=je.pose;Me.flap=qe===0?.916:qe===1?.183:[.91,.19,-.727,.146][qe%4],Me.wing=qe===0?.869:1,Me.launch=qe===0?-.585:0;let Re=S(.043,.249,Xe);Me.yaw+=(qe<1?.556:.44)*(1-Re),Me.cant+=.113*(1-Re),Me.nod-=.271*(1-Re),Me.fly=Re,Me.feet=S(.037,.224,Xe),Me.tail=(1-Re)*.29+.061*K(Be)}if(Ce){let qe=je.flight.span-Xe,Me=S(.286,.061,qe),Re=je.pose;Re.fly*=1-Me,Re.wing*=S(.012,.149,qe),Re.flap=be(Re.flap,.547*Re.wing,Me),Re.feet*=S(.049,.197,qe),Re.fold=Re.feet,Re.nod+=.132*Me,Re.tail-=.407*Me}if(je.mode==="fence"&&Xe<.38){let qe=Je(-.03,.056,.103,.37,Xe);je.pose.crouch=.823*qe,je.pose.tail+=.566*qe,je.pose.wing=.179*(1-S(.014,.158,Xe)),je.pose.flap=.061*qe}je.mode==="fence"&&(je.pose.nod-=.54*Te,je.pose.cant+=.183*Te,je.pose.yaw+=.332*Te);for(let qe of a){let Me=yn(qe.t),Re=Me+qe.hurry*he(0,Me-.506)*1.509,_e=Je(.682,.882,1.316,1.566,Re)-Je(1.531,1.851,2.307,2.536,Re),tt=K(17.81*Me),it=Je(.328,.445,.468,.66,Me)*(qe.duck?0:1),lt=Je(.161,.249,.261,.446,Me)*(qe.duck?0:1);qe.pose={nod:-.134+.049*$(5.36*Me)-.987*lt-.066*it,tilt:_e*.197-.065*it,yaw:ae(.714*_e+ae(Qe(qe.watch-qe.angle),-.633,.633),-1.107,1.107),sniff:tt,bob:K(6.83*Me)+.433*tt,down:qe.duck?qe.down:1-S(.149,.474,Me),peek:lt,pop:it,duck:qe.duck,blink:(Me+1.832)%2.362<.139||qe.duck,clutch:Je(1.822,2.045,2.221,2.422,Me)+.323*Je(.335,.406,.423,.527,Me)}}for(let qe of l){let Me=N*Ee*3.976+qe.phase+K(4.526*N)*1.51,Re=.634-.391*Je(.413,.528,.689,.936,(N+qe.phase)%1.623);if(qe.top=.286+Re*K(Me),qe.bottom=.244+Re*K(Me-.494),qe.fold){let _e=N-t.visit.contact,tt=Je(.493,.824,1.078,1.457,_e);qe.top=be(qe.top,1.351-.89*tt,qe.fold),qe.bottom=be(qe.bottom,1.298-.78*tt,qe.fold)}}d=Ae(Z*12+1e-5)}function Ve(Z){let N=t.clock;t.end>=2||((r<=0||e.phase==="ready"&&o.mode==="hide"&&!q)&&f().index!==o.perch&&u(),r=N,D(Z),M(Z,N),A(Z),xe(Z),(d!==Ae(N*12+1e-5)||!Z)&&Se(N))}function ye(Z){if(["mid","first","turn","back"].includes(Z)){if(Z==="mid"||Z==="first"){let N=t.lens.camera.aspect,k=m()||N<(Z==="mid"?.954:1.51),P=Z==="mid"&&!k,me=.443*Je(.984,1.164,1.231,1.572,N),ce=Z==="first"&&!k,j=P&&N>=1.566,I=k&&Z==="mid",ee=I?.489:k?-.656:ce?-1.396:j?.928:.782,Y=I?Xt(.583,-1.134):k?Xt(.296,-.896):j?Xt(1.741,-.041):P?Xt(2.033+me,.224):Xt(2.286,.108),ne=k?.313:.421,ve=I?.357:j?.313:P?.349:.39,pe={from:Gt(Y,ee,-ne,.166),to:Gt(Y,ee,ne,.157),ang:ee,span:.528,high:ve,side:-1};if(ce&&(pe.from=Xt(ae(1.305*t.lens.camera.aspect,1.887,2.936),-.99,.204),pe.to=Gt(pe.from,ee,.437,.16)),c(pe.from,pe.to)){Object.assign(o,pe.from,{mode:"hunt",t:ce?-.336:j?.255:I?.259:.235,hop:[pe],id:0,yaw:ee}),R(0);let de=l[0],ze=I?.556:ce?ee-.107:j?.692:P?ee-.164:ee,[Ke,Oe,Te,je,Xe]=I?[.49,.998,1.289,.723,1.618]:j?[.64,.832,1.384,.978,1.754]:P?[.506,.837,1.179,.627,.897]:ce?[.438,.709,1.365,.314,0]:[.386,.912,1.102,.314,0];Object.assign(de,Gt(o,ze,Ke,Oe),{yaw:ze,pitch:Te,bank:je,phase:Xe})}if(!k||Z==="mid"){let de=k?Xt(.675,-.468):j?Xt(1.796,.8153):Z==="mid"?Xt(1.888+.747*me,1.071):Xt(2.364,1.608);if(xo(e,de,.15)){a.length>=3&&a.pop();let ze=Q(de,j?-1.093:P?-1.217:-1.352);Object.assign(ze,{up:1,down:0,t:j?.462:P?.439:1.372})}}}Se(t.clock)}}return x(),{cat:o,bird:n,hills:a,flies:l,step:Ve,mark:ye,reset:x,pose:Se,flyTo:_,bolt:g,hunt:w,get hops(){return q},get focus(){return i}}}async function Ti(t,e,o,n){let a=await So(t,e,n);return[a,...await Promise.all(Array.from({length:o-1},()=>So(t,e,{shared:a.geometry})))]}async function Vi(t,e){let[o,n,a,l,p]=await Promise.all([So("kitten",e,{lint:26,seed:424,fibreScale:.697,fur:!0}),So("robin",e,{lint:118,seed:134,fibreScale:.363}),So("mole",e,{lint:85,seed:135,fibreScale:.423}),Ti("earth",e,3,{lint:41,seed:136,fibreScale:.476}),Ti("butterfly",e,3,{lint:242,seed:137,fibreScale:.228})]),m=[o,n,a,...l,...p],{s:f,lens:{camera:u}}=t,y=Li(t),d={},{cat:r,bird:s,hills:i,flies:q}=y,z=Ki(e,t,s),x=new _s.Frustum,c=new _s.Matrix4,v=Ne(),b,O,T=null;function h(R){b=R,O=b.uniforms,t.fieldFlowers=b.flowers.flowers,t.freshness=W=>{let U=Ae((W.z+3.55)/.04)*f.cols+Ae((W.x+3.4)/.04);return t.clock-b.floorCloth.times[U]}}function L(R){let W=ft(711+i.indexOf(R)),U=ut(R.x-f.deck.x,R.z-f.deck.z);for(let V=0;V<27;V++){let F=V%3===1,D=F?W(.113,.186):W(.037,.167),M=F?U+(V%2===0?-1:1)*W(.437,1.687):W(0,Ee),Q=F?W(.622,1.427):W(.273,1.261),te=F?W(.104,.135):W(.067,.103);b.snippets.emit(R.x+K(M)*D,te,R.z+$(M)*D,K(M)*Q,F?W(1.578,2.391):W(.569,1.604),$(M)*Q,W(-Pe,Pe),-1,F?W(.011,.018):W(.006,.016),W(.298,.537))}}function w(R){if(y.step(R),b?.flowers?.brush(r,i,R),t.end<0)for(let W of i)W.flat&&W.hit&&!W.puff&&(W.puff=!0,L(W))}function G(R,W,U,V=0,F=0,D=W.yaw,M=!1){let Q=R.root;Q.position.set(W.x,W.y+F,W.z),Q.rotation.set(M?W.pitch:0,D||0,M?W.bank:0,"YXZ"),v.set(W.x,W.y+F+V,W.z);let te=u.position.distanceTo(v);Q.visible=te>U*.484;for(let X of x.planes)if(X.distanceToPoint(v)<-U){Q.visible=!1;break}R.sync(),R.cast.visible=v.y>.041,Q.visible&&(M&&(R.uniforms.uLoft.value=1-S(1.603,2.03,te)),R.shell.visible=R.shell.visible&&(M?te<2.03:te<U*17.81),R.fibres.visible=te<U*(R===n?31:18.1),R===n&&(R.uniforms.uBodyNap.value*=(1-.564*S(1.983,4.261,te))*(1-S(4.261,5.456,te))))}let g=R=>{R.root.visible=R.cast.visible=!1};function C(){for(let R of m)g(R);for(let R of O.uHill.value)R.set(50,50,0);O.uMuzzle.value.set(50,50,50),O.uPaw.value.set(50,50,0),O.uBird.value.set(50,50,0),z.flap.visible=!1,T=null}function H(R){if(t.end>=2){C();return}if(z.show(),x.setFromProjectionMatrix(c.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),(r.pose!==T||r.stroll)&&Gr(o,r.pose),r.pose!==T){xr(n,s.pose),y.focus&&fa(a,y.focus.pose);for(let[U,V]of q.entries())gr(p[U],V.top,V.bottom);T=r.pose}if(O.uPaw.value.set(r.x,r.z,.811*(1-S(.211,.398,r.y))),O.uBird.value.set(s.x,s.z,1-S(.014,.096,s.y)),G(o,r,.451,.162),O.uMuzzle.value.copy(Xr(o)),Fr(o,b),R&&(s.mode==="button"||s.mode==="fly"&&s.flight.button&&s.t<1e-5)){let U=v.set(0,.474,1.003).applyMatrix4(R.bones[st.motor]).applyMatrix4(R.root.matrixWorld);G(n,U,.176,.083,0,s.yaw)}else G(n,s,.176,.083);for(let U=0;U<3;U++){let V=U?q[U]:ga(t,q[0],d),F=p[U];F.root.scale.setScalar(U===0?1.62:1.33),G(F,V,.114,0,0,V.yaw,!0);let D=i[U],M=l[U];D&&D.up>.01?(O.uHill.value[U].set(D.x,D.z,D.up),O.uSpill.value[U].set(.308*K(D.angle),.308*$(D.angle)),pa(M,Ae(D.t*12+1e-5)/12),M.root.scale.set(1+.113*(1-D.up),D.up,1+.088*(1-D.up)),G(M,D,.331,.07,0,D.angle)):(g(M),O.uHill.value[U].set(50,50,0))}let W=y.focus;W&&W.down<.99&&W.pose?G(a,W,.187,.122,.016,W.angle):g(a)}return{action:y,shadow:z,attach:h,kitten:o,robin:n,mole:a,earth:l,butterflies:p,step:w,show:H,hide:C,mark:y.mark,reset:y.reset}}import*as lo from"../vendor/three.module.min.js";function Zi(t,e,o,{uAge:n}){let a=new lo.Scene,l=new lo.PerspectiveCamera,p=new lo.WebGLRenderTarget(1080,278,{minFilter:lo.LinearFilter,generateMipmaps:!1}),m=t.material.uniforms;m.uAge=n;let f=o.map(u=>{let y=u.geometry.silver,{vertexShader:d,fragmentShader:r}=u.surface.material,s={...u.uniforms,uAside:{value:0},uOnlyArms:{value:0},uFinder:{value:new lo.Vector4}},i=new lo.Mesh(y,new lo.ShaderMaterial({vertexShader:d,fragmentShader:r,defines:{FABRIC:1},uniforms:s}));return i.frustumCulled=i.matrixAutoUpdate=!1,a.add(i),i});return l.rotation.y=Math.PI,function(y,d){if(!t.visible||e.end>=2)return;let r=S(1.97,.773,e.end),{x:s,y:i,z:q}=d.position,z=q-t.position.z;if(r===0||z<.02)return;l.position.set(s,i,t.position.z-z),l.projectionMatrix.makePerspective(s-4.596,s+4.596,2.394-i,.028-i,z,z+18);for(let c=0;c<o.length;c++){let{root:v}=o[c],b=f[c];b.visible=o[c].cast.visible,b.matrix.copy(v.matrixWorld),b.matrixWorldNeedsUpdate=!0}let x=y.getClearAlpha();y.setClearAlpha(0),y.setRenderTarget(p),y.render(a,l),y.setRenderTarget(null),y.setClearAlpha(x),m.uReflect.value=r,m.uMirror.value=p.texture}}import*as wt from"../vendor/three.module.min.js";import*as kt from"../vendor/three.module.min.js";import*as Zt from"../vendor/three.module.min.js";var rl=`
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
}`,al=`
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
}`,Oi=2.39996323,co=(t=0,e=0,o=0)=>new Zt.Vector3(t,e,o),Mo=(t,e,o=0)=>co(K(t)*e,o,$(t)*e),il=co(0,1,0);function $s(t){return co().crossVectors(Math.abs(t.y)<.976?il:co(0,0,1),t).normalize()}function ll(t,e){return Mo(t,Mt(he(0,1-e*e)),e)}var Jn=[.296,.185,.119];function Hr(){let t=[],e=[],o=[],n=[],a=[];function l(m,f,u,y,d=.611,r=0,s=0,i=0){return t.push(m.x,m.y,m.z),e.push(f.x,f.y,f.z),o.push(u[0],u[1],u[2],y),n.push(d,r,s,i),t.length/3-1}function p(m){let f=new Zt.InstancedBufferGeometry,u=(y,d,r)=>f.setAttribute(y,new Zt.Float32BufferAttribute(d,r));u("position",t,3),u("normal",e,3),u("material",o,4),u("fold",n,4),f.setIndex(a);for(let y of["origin","volume","exposure"]){let d=new Zt.InstancedBufferAttribute(new Float32Array(m*4),4);m>1&&d.setUsage(Zt.DynamicDrawUsage),f.setAttribute(y,d)}return f}return{pin:l,idx:a,batch:p}}function xn(t,e,o,n,a,l,p=5){let m=o.clone().sub(e).normalize(),f=$s(m),u=co().crossVectors(m,f),y;for(let d=0;d<=p;d++){let r=d*Ee/p,s=f.clone().multiplyScalar($(r)).addScaledVector(u,K(r)),i=t.pin(e.clone().addScaledVector(s,n),s,l,.023,.2);t.pin(o.clone().addScaledVector(s,a),s,l,.023,.291),d&&t.idx.push(y,i,y+1,y+1,i,i+1),y=i}}function ji(t,e,o){let n=ft(862196),a=Hr(),{pin:l,idx:p}=a,m=[.281,.333,.114],f=(u,y,d)=>K(6.3*u-5.48*y-.847)*$(8.44*d+.665)+.59*K(10.3*y+3.67*d+5.84*u);for(let u=0;u<=o;u++)for(let y=0;y<e;y++){let d=Ee*(y+u%2*.5)/e,r=Pe*(u/o-.5),s=Mo(d,$(r),K(r)),i=f(s.x,s.y,s.z),q=l(s.clone().multiplyScalar(.815+.088*i),s.normalize(),m,.31,.357+.145*i);if(u){let z=y+1===e?q+1-e:q+1;p.push(q-e,z-e,q,q,z-e,z)}}for(let u=0;u<t;u++){let y=u*Oi,d=2*n(.047,.943)-1,r=ll(y,d),s=$s(r),i=co().crossVectors(s,r),q=n(.776,1.18),z=r.clone().multiplyScalar(n(.585,.747)),x=n(.812,1.193),c=n(0,6.28),v=u%4===0?6:5;for(let b=0;b<v;b++){let O=b*Ee/v+c+n(-.236,.236),T=s.clone().multiplyScalar($(O)).addScaledVector(i,K(O)),h=T.clone().cross(r),L=T.clone().multiplyScalar(n(.43,1.06)).addScaledVector(r,n(.39,1.231));L.y-=n(.032,.574),L.normalize();let w=h.clone().addScaledVector(r,n(-.407,.476)).normalize(),G=w.clone().cross(L).normalize(),g=n(.791,1.116),C=[.351*g*x,.393*g*(.626+.374*x),.126*g],H=z.clone().addScaledVector(T,.09),R=n(.261,.399)*q,W=R*n(.25,.356),U=ue=>C.map(re=>re*ue),V=n(-1,1),F=r.clone().multiplyScalar(.692).addScaledVector(G,.42).addScaledVector(L,.46).normalize(),D=(ue,re,_,E,J)=>l(H.clone().addScaledVector(L,R*ue).addScaledVector(w,re*W).addScaledVector(G,W*_),F.clone().addScaledVector(w,re*.641).addScaledVector(G,.927*(.36-ue)).normalize(),U(J),.94,E,Math.abs(re),V,u<13?0:(u-12)/19),M=D(0,0,0,.02,.653),Q=D(.344,.907,.179,.41,1.063),te=D(.392,-.876,.014,.46,.986),X=D(.646,0,-.314,.727,.952),se=D(.732,.801,.077,.837,1.084),A=D(.692,-.826,-.18,.744,1.02),ie=D(.98,-.16,-.558,.937,1.17);p.push(M,Q,te,Q,X,te,Q,se,X,X,A,te,se,ie,X,X,ie,A)}}return a}function cl(){let{pin:t,idx:e,batch:o}=Hr(),n=ft(6512),a=[.283,.178,.076];function l(p,m,f,u,y,d,r,s){let i=co(p,m,f),q=co(u,y,d),z=q.clone().sub(i),x=$s(z.clone().normalize()),c=O=>i.clone().addScaledVector(z,O).add(Mo(s,.031*K(Pe*O),.111*K(Pe*O)*r)),v=(O,T,h,L,w,G)=>{let g=T.clone().cross(h).normalize();g.y<0&&g.negate();let C=L*n(.146,.252),H=n(-1,1),R=n(-.52,.468),W=(F,D)=>{let M=K(Pe*F),Q=w*1.49*Math.pow(M,.531)*(1.157-F*.419),te=O.clone().addScaledVector(T,L*F).addScaledVector(h,D*Q).addScaledVector(g,C*M+(.323*Math.abs(D)+R*D*F)*Q),X=g.clone().addScaledVector(T,.649*(2*F-1)).addScaledVector(h,-.373*D).normalize(),se=(.769+.252*F)*(D?1.049:.936);return t(te,X,G.map(A=>A*se),1.29,.147+F*.823,D,H)},U=W(0,0);for(let F=1;F<=2;F++){let D=F/3,M=W(D,-1),Q=W(D,0),te=W(D,1);F===1?e.push(U,Q,M,U,te,Q):e.push(U-1,U,Q,Q,M,U-1,U,U+1,te,te,Q,U),U=Q}let V=W(1,0);e.push(U-1,U,V,U,U+1,V)},b=i;for(let O=0;O<9;O++){let T=c((O+1)/9);if(xn({pin:t,idx:e},b,T,r*(.011-94e-5*O),r*(.011-94e-5*(O+1)),a,3),O){let h=O%2===0?-1:1,L=O===8?T:b.clone().lerp(T,n(.13,.89)),G=T.clone().sub(b).normalize().multiplyScalar(n(.38,.78)).addScaledVector(x,O===8?.035:n(.652,1.1)*h);G.y+=n(-.746,.3),G.normalize();let g=$s(G);g.applyAxisAngle(G,n(-.587,.616));let C=n(.91,1.198),H=r*n(.178,.276)*(1-.256*(O/9)**2);v(L,G,g,H,H*n(.232,.344),[.354*C,.446*C,.102*C])}b=T}}return l(0,0,0,.684,-.119,.117,.893,.44),l(.223,.048,.041,.593,-.361,-.268,1,1.33),l(.376,.033,.065,.514,-.279,.557,.913,2.7),{batch:o}}function ul(t,e,o){let n=ft(9628);function a(m){return m.z<-5.064&&m.x>-5.52&&(m.x=-5.52+.427*Math.tanh((m.x+5.52)/.427)),m}function l(m,f,u,y=1){let d=m,r=f.length;for(let s=0;s<r;s++){let i=s/r,q=(s+1)/r,z=a(co(...f[s]));xn(e,d,z,.874*u*(1.071-i),.874*u*(1.071-q),Jn,7);let x=s===0?1:s===1?3:6,c=z.clone().sub(d).normalize(),v=Math.atan2(-c.z,c.x);for(let b=0;b<x;b++){let G=function(g,C,H){if(g.x>-6.314&&g.z<-4.375){let W=C-.268915,U=(-4.997-g.x)/H;if(.531+.527*$(W)>U){let V=Math.acos(ae((U-.531)/.527,-1,1));C=.268915+(K(W)<0?-1:1)*(V+.11*(Pe-V))}}let R=H*n(.635,1.334);o.push({p:g,s:H,h:R,twig:!0,cs:$(C),sn:K(C),sun:n(.648,1),sky:n(.61,1),dye:n(.647,1.064),reach:new Zt.Sphere(g,.939*he(H,R)+.082)})},O=d.clone().lerp(z,ae((.614+b)/x)),T=v+((b+s)%2?.97:-.97)+n(-.44,.51),h=a(O.clone().add(Mo(T+1.571,n(.247,.69),n(-.11,.26)))),L=a(O.clone().lerp(h,.486).add(Mo(T,.087,.065)));xn(e,O,L,.013,.0087,Jn,5),xn(e,L,h,.0087,.004,Jn,5);let w=n(.759,1.162)*y*.749;G(h,T+n(-.741,.71),w),b%4!==1&&G(L,T+(s%2?1:-1)*1.33,w*n(.748,1.25))}d=z}return d}l(t[2](.461),[[-7.259,2.497,1.331],[-6.985,2.471,.823],[-6.482,2.474,.29],[-6.173,2.647,-.223]],.076,.832),l(t[2](.659),[[-7.255,3.872,.354],[-6.963,4.094,-.534],[-6.473,4.325,-1.37],[-6.095,4.441,-2.118],[-5.467,4.217,-2.639]],.107,1.107),l(t[0](.701),[[-6.5681,3.5891,-8.2681],[-6.1448,3.8018,-7.5239],[-5.7093,3.7813,-6.3971],[-5.623,3.748,-5.528]],.078,.9828),l(t[1](.692),[[-8.857,2.042,-3.116],[-8.219,2.216,-2.551],[-7.755,2.65,-2.379]],.064,.716),l(t[6](.591),[[-7.5669,2.7748,10.3292],[-6.8927,2.983,10.9123],[-7.0066,3.8881,11.5525],[-6.968,4.296,11.981]],.074,.7834),l(t[2](.542),[[-7.117,3.146,.37],[-6.771,3.669,-.486],[-6.337,3.742,-1.364],[-6.19,3.804,-2.183]],.084,.898),l(t[2](.487),[[-7.553,2.818,.167],[-7.6,2.961,-.784],[-7.193,3.064,-1.52],[-7.238,3.284,-2.453],[-6.713,3.417,-2.918]],.073,.837),l(t[2](.465),[[-7.117,2.896,1.605],[-6.475,3.277,1.418],[-6.279,3.931,.917],[-5.799,3.817,.176]],.068,.746),l(t[1](.694),[[-9.2282,2.4889,-3.4504],[-8.9475,2.7748,-4.2114],[-8.3828,2.8852,-4.7738],[-7.6288,2.8137,-4.7103],[-7.188,2.66,-5.406]],.076,.7291),l(t[0](.752),[[-6.6799,3.5784,-7.7185],[-6.5825,4.3362,-7.0012],[-5.7866,4.9301,-6.0839],[-4.819,4.799,-5.879]],.061,1.0134),l(t[6](.791),[[-7.457,3.376,9.935],[-7.218,3.924,10.783],[-6.871,4.13,11.408],[-6.274,4.235,12.582]],.064,1.189),l(t[6](.397),[[-7.49,2.0287,10.3552],[-7.19,2.3231,10.6551],[-6.7947,2.5705,11.3448],[-6.545,3,11.995]],.092,.9086),l(t[0](.37),[[-6.953,2.45,-8.328],[-6.393,2.39,-8.138],[-5.663,2.56,-7.618],[-5.251,2.18,-7.318]],.068,.473),l(t[0](.513),[[-6.8058,3.3812,-8.1587],[-6.7501,3.5394,-7.6517],[-6.2936,3.7946,-6.8527],[-6.0051,3.4278,-6.2603],[-5.452,3.401,-5.758]],.058,.439),l(t[0](.451),[[-6.8862,3.1583,-7.9766],[-6.2773,3.4189,-7.5097],[-5.8549,3.6969,-7.0128],[-5.589,3.6752,-6.2676],[-5.181,3.525,-5.91]],.082,.5048),l(t[0](.456),[[-7.031,2.94,-9.331],[-6.613,3.027,-9.597],[-6.032,3.53,-9.421],[-5.527,3.516,-8.913],[-5.331,3.235,-8.576]],.074,.619),l(t[0](.382),[[-6.89,2.489,-8.422],[-6.941,2.524,-7.877],[-7.01,2.438,-7.297],[-6.746,2.481,-6.778]],.066,.488),l(t[1](.686),[[-8.7626,2.2897,-3.5032],[-8.2272,2.585,-4.0625],[-7.7457,3.1739,-4.3719],[-7.1896,3.2698,-4.2301],[-6.559,3.1877,-3.705]],.063,.4953),l(t[0](.503),[[-6.726,3.114,-8.829],[-6.206,3.485,-9.115],[-5.514,3.652,-8.663],[-5.115,3.888,-8.183]],.072,.551),l(t[0](.462),[[-7.128,2.828,-8.65],[-6.568,3.081,-8.688],[-5.934,2.996,-8.414],[-5.521,2.589,-7.868]],.061,.428);let p=l(t[1](.733),[[-8.2059,2.2507,-3.387],[-7.5964,2.5143,-3.7233],[-7.1464,2.8286,-4.1725],[-6.4587,3.1492,-4.2995],[-5.919,3.516,-3.915]],.077,.8245);l(t[0](.285),[[-7.126,1.896,-8.351],[-6.586,1.99,-7.764],[-6.097,2.236,-7.38],[-5.505,2.365,-6.99],[-5.044,2.254,-6.441]],.057,.841),l(t[1](.631),[[-8.492,3.095,-5.917],[-7.907,3.236,-5.52],[-7.419,3.167,-5.18],[-7.173,3.014,-4.701]],.067,.9018),l(t[1](.586),[[-8.315,2.859,-6.217],[-7.776,2.735,-6.16],[-7.334,2.759,-5.966],[-6.906,2.76,-5.622]],.071,.5341);{let m=p,f=co(-5.656,3.408,-4.201),u=co(-5.387,3.08,-4.315);xn(e,m,f,.007,.011,Jn,5),xn(e,f,u,.011,.005,Jn,5);let y=1.11,d=1.32,r=.632;o.push({p:u,s:y,h:d,twig:!0,cs:$(r),sn:K(r),sun:.85,sky:.763,dye:.913,reach:new Zt.Sphere(u,.939*he(y,d)+.082)})}}function fl(t,e){let o=Hr(),n=[],a=ft(50132),l=[],p=[],m=[],f=(i,q)=>i.map(z=>z*q);function u(i,q,z,x,c){xn(o,i,q,z,x,f(Jn,a(.869,1.082)),c)}for(let i of t){let{x:q,z,y:x,h:c,w:v,a:b}=i,O=a(-1,1),T=g=>co(q+v*g*(.35*O+.118*$(9*g)),x+c*3.76*g,z+v*(g*.169+K(g*7.92)*.069));m.push(T);let h=[],L=i.y>=-.127&&c>.615;if(L)for(let g=0;g<9;g++)u(T(g/9),T((g+1)/9),v*(.192-.017*g),v*(.179-.017*g),8);let w=L?13:9;for(let g=0;g<w;g++){let C=b+g*Oi+a(-.26,.213),H=g/(w-1),R=a(1.096,1.535)*v*(1.096-.851*H*H),W=T(.385+.56*H).add(Mo(C,R,c*(.914+.22*H+a(-.392,.288)))),U=T(.322+.426*H),V=U.clone().lerp(W,.497).add(Mo(C+.945,a(.043,.201),a(-.216,.197))),F=V.clone().lerp(W,.59).add(Mo(C-1.62,.073,.037));L&&(u(U,V,v*.087,v*.057,6),u(V,F,v*.061,v*.04,5),u(F,W,v*.045,v*.011,5));let D=a(.813,1.218)*i.shade*(i.edge?1.25:1);for(let M=0;M<3;M++){let Q=M===0?0:M===1?-1:1,te=Q?V:F,se=Q?(Q?F:W).clone().add(Mo(C+Q*a(.93,1.63),a(.348,.736)*v,a(-.428,.247)*c)):W;if(L&&Q){let E=te.clone().lerp(se,.62).add(Mo(C+2.27*Q,.067,-.093));u(te,E,v*.037,v*.026,4),u(E,se,v*.029,.008,4)}let A=a(.442,.783)*(Q?.894:1)*(i.loft??1),ie=c*A*a(.661,1.019),ue=v*A*a(.861,1.174),re=a(0,Ee),_={p:se,s:ue,h:ie,sn:K(re),cs:$(re),dye:D*a(.859,1.074),reach:new Zt.Sphere(se,he(ie,ue)*1.126+.077)};n.push(_),h.push(_)}}let G=new Zt.Sphere().makeEmpty();for(let g of h)G.union(g.reach);l.push({brush:h,extent:G})}ul(m,o,p);let y=co(),d=n.concat(p),r=new Map;function s(i,q){let z=i+","+q;return r.has(z)||r.set(z,[]),r.get(z)}for(let i of d){let q=Ae(i.p.x/4),z=Ae(i.p.z/4);for(let x=q-1;x<=q+1;x++)for(let c=z-1;c<=z+1;c++)s(x,c).push(i)}for(let i of d){let q=0,z=0;for(let x of s(Ae(i.p.x/4),Ae(i.p.z/4))){if(i===x)continue;let c=x.p.y-i.p.y;if(c<-.92||c>3.94)continue;y.subVectors(x.p,i.p);let v=y.lengthSq();if(v>14.37)continue;let b=y.dot(e),O=x.twig?x.s*.286:x.s;if(b>.047){let h=O+(i.twig?.112:.28)*i.s+.167*b,L=(v-b*b)/(h*h);L<2.21&&(q+=.853*he(0,1-L*.662)**2)}let T=O*O;z+=T/(T+v+(i.twig?.124:1.32)*i.s*i.s)*S(-.68,.865,c)}i.sky=.168+.832*Jt(-.408*z),i.sun=i.twig?i.sun*(.151+.849*Jt(-1.189*q)):Jt(-2.164*q)}return{clumps:n,clusters:l,forks:o,grafts:p}}function Ci(t,e){let{clumps:o,clusters:n,forks:a,grafts:l}=fl(t.tree,e.sun),p=new Zt.ShaderMaterial({uniforms:e.uniforms,vertexShader:rl,fragmentShader:al,side:Zt.DoubleSide,blending:Zt.NoBlending}),m=new Zt.Group;function f(i,q){let z=new Zt.Mesh(i.batch(q),p);z.frustumCulled=!1,z.renderOrder=8,m.add(z);let x=new Array(q),c=!1,v=T=>{let h=z.geometry.instanceCount++;if(x[h]===T)return;x[h]=T,c=!0;let{p:L,s:w,h:G,cs:g,sn:C,sun:H,sky:R,dye:W}=T,{origin:U,volume:V,exposure:F}=z.geometry.attributes;U.setXYZW(h,L.x,L.y,L.z,1),V.setXYZW(h,w,G,g,C),F.setXYZW(h,H,R,W,0)},b=()=>z.geometry.instanceCount=0,O=()=>{let T=z.geometry.instanceCount;if(z.visible=T>0,!!c&&(c=!1,T))for(let h of["origin","volume","exposure"]){let L=z.geometry.attributes[h];L.clearUpdateRanges(),L.addUpdateRange(0,T*4),L.needsUpdate=!0}};return b(),{mesh:z,add:v,reset:b,show:O}}let u=f(a,1);u.add({p:co(),s:1,h:1,cs:1,sn:0,sun:.23,sky:.4,dye:1}),u.show();let y=f(ji(31,10,7),o.length),d=f(cl(),l.length),r=f(ji(13,10,7),o.length);function s(i,q){let z=i.position;y.reset(),r.reset(),d.reset();for(let x of l)q.intersectsSphere(x.reach)&&d.add(x);for(let x of n)if(q.intersectsSphere(x.extent))for(let c of x.brush){if(!q.intersectsSphere(c.reach))continue;(z.distanceToSquared(c.p)<312*c.s*c.h?y:r).add(c)}y.show(),r.show(),d.show(),u.mesh.visible=y.mesh.visible||r.mesh.visible||d.mesh.visible}return{root:m,frame:s,clumps:o,layers:[u,y,r,d]}}var pl=[{x:.023,z:3.937,w:.754,d:.51,top:.041,yaw:-.029},{x:-.03,z:4.559,w:.73,d:.517,top:.028,yaw:.019}],Mi=[-1,1].flatMap(t=>[[t*1.226,9.164,.562,.339,"hosta"],[t*1.905,9.197,.584,.548,"box"],[t*2.559,9.118,.643,.4,"salvia"],[t*3.207,5.331,.526,.367,t<0?"hosta":"salvia"]]),Dn=["hosta","ground","plume","foxglove","salvia","fern","allium","bush","climbing","ivy","topiary","hedge","may"];function Ni(t=13758){let e=ft(t),o=r=>r[Math.floor(e(0,r.length))],n=Object.fromEntries([...Dn,"tree"].map(r=>[r,[]]));function a(r,s,i,q=1,z=q,x=-.037,c=e(0,Ee),v=0,b=1){let O=e(-1,1),T=e(.841,1.165);r==="ivy"&&(x+=1.722*(1-z)),n[r].push({x:s,z:i,y:x,w:q,h:z,a:c,seed:O,shade:T,variant:v,pad:b})}for(let r of[-1,1]){let s=r<0?Pe*.5:-Pe*.5;for(let i=0;i<25;i++){let q=-4.291+i*.377+e(-.119,.106),z=r<0,x=he(0,Math.abs(q)-3.129),c=o(z?["ground","ground","hosta","ground","salvia","fern"]:["fern","hosta","hosta","plume","ground","ground"]),v=c==="ground"?e(.759,1.43):e(.572,.992);a(c,r*e(3.695,3.795),q,v,v),(c!=="ground"||e()<.51)&&a("ground",r*e(3.731,4.031),q+.202,e(.734,1.38));let b=q+e(-.119,.192),O=o(z?["salvia","salvia","bush","bush","plume","fern","ground"]:["fern","bush","bush","allium","allium","salvia","hosta"]),T=e(.924,1.41);if(a(O,r*e(4.002,4.281),b,T,T,-.033,e(0,Ee),O==="bush"&&(!z||e()<.37)?1:0),i%2===1&&Math.abs(b)<4.2){let h=z?e(.73,1):e(.686,1.026),L=z?2:e()<.69?1:2;for(let w=0;w<L;w++){let G=r*e(4.472,4.816),g=w?h*e(.683,.924):Math.min(1.046,h*1.129);a("foxglove",G,b+(w?.256:0),e(.82,1.14),g,-.034,s+e(-1.56,1.13),e()<.376?1:0)}}else a(o(["hosta","fern","salvia","ground"]),r*e(4.422,4.766),q,e(1,1.46));a("ground",r*e(4.279,4.767),b+.08,e(1.21,1.76))}a("climbing",r*4.638,-5.169,1,.961,-.031,-.14*r,1),a("climbing",r*4.723,-5.21,.83,.898,-.004,-r*.369,.939),a("bush",r*4.492,-4.879,1.398,1.521,-.013,-r*.37,1);for(let i=0;i<4;i++)a("ground",r*e(4.359,4.81),e(-5.113,-4.61),e(.972,1.487))}let l=["salvia","bush","plume","salvia","bush","hosta","plume","allium","bush","plume","salvia","plume","bush","salvia","salvia","plume","bush","salvia","plume"];for(let r=0;r<l.length;r++){let s=l[r],i=(r-9)*.371+e(-.062,.062),q=s==="bush"?e(.843,1.02):s==="salvia"?e(.657,.923):s==="allium"?.741:e(.862,1.31);a(s,i,e(-4.36,-4.066),e(.786,1.187),q),e()<.5&&a(s,i+.183,e(-4.37,-3.98),e(.624,.936),.727*q);let z=o(["hosta","ground","ground","ground","ground","ground","fern"]);a(z,i+.063,e(-3.949,-3.817),e(.684,1.014),z==="ground"?e(.72,1.311):e(.45,.792)),a("ground",i-.115,e(-4.14,-3.881),e(.832,1.114)),a("ground",i+.112,e(-4.371,-4.188),e(.887,1.33))}for(let r=0;r<21;r++){let s=(r-10)*.331+e(-.057,.057);for(let i=0;i<3;i++){let q=3.839+.382*i+e(-.077,.075),z=i===0?"ground":o(["ground","hosta","ground","fern","ground","ground","ground","ground","ground"]),x=(z==="hosta"?.936:z==="fern"?.812:i===0?1.04:1.68)*e(.762,1.13);a(z,s+e(-.092,.092),q,e(.673,1.027),x),i!==0&&a("ground",s+e(.054,.183),q-.113,e(.714,1.194),e(1.056,1.586))}}for(let[r,s,i,q,z]of Mi){let x=.021+.884*q;z==="box"?a("topiary",r,s,1,.96,x):a(z,r,s,i*(z==="hosta"?2.422:2.082),e(1.109,1.448),x),z==="salvia"&&a("hosta",r,s,i*2.216,.96,x),z==="hosta"&&a("salvia",r,s+.06,.834,.921,x)}for(let r=0;r<17;r++){let s=-4.931+r*.981;a("hedge",5.538,s,e(.995,1.047),e(.765,.833),1.683,-Pe/2),r!==0&&a("ivy",5.018,s+e(-.165,.15),e(.893,1.223),e(.673,1.009),0,-Pe/2+e(-.03,.023))}for(let r=0;r<=10;r++)a("hedge",r*.984-4.92,11.438,1.063,e(1.249,1.363),1.89,Pe);for(let r=0;r<6;r++){let s=[-4.13,-2.97,-1.145,1.09,2.93,4.176][r],i=[.598,.803,.742,.72,.808,.583];a("climbing",s,10.693,e(.873,1.133),i[r],-.027,Pe+e(-.113,.114),e(.19,.515)),a("climbing",s+.487,10.717,e(.867,1.126),i[r]*.9,-.021,Pe+e(-.242,.231),e(.15,.73))}for(let r=0;r<23;r++){let s=-4.78+.431*r;a(o(["bush","salvia","foxglove","fern","ground","hosta"]),s,e(9.986,10.311),e(1.12,1.742),e(.824,1.265)),a("ground",s+e(-.139,.117),e(10.213,10.586),e(1.227,1.973)),a("fern",s+e(-.158,.107),e(9.808,10.061),e(.734,1.672),e(.775,1.65))}for(let r=0;r<=7;r++)a("tree",-e(6.918,8.35),-6.081+r*2.598,e(.89,1.364),e(.841,1.315),0);for(let r=0;r<=4;r++)a("tree",-6.743+r*3.725,e(13.729,16.844),e(.816,1.281),[.813,.716,.737,.821,.989][r],0);for(let r=0;r<4;r++)a("tree",e(7.58,9.91),e(9.93,14.46),e(.769,1.145),e(.667,.925),0);e=ft(t^2855395808);for(let r=0;r<59;r++){let s=r*.118-3.424;a("ground",s,e(-4.136,-3.811),e(1.002,1.563),e(.871,1.437));let i=e(3.845,4.541);a("ground",s,i,e(1.171,1.558),e(1.025,1.69))}for(let r=0;r<77;r++){let s=-4.924+r*.128;a("ground",s,e(9.794,10.487),e(1.239,2),e(1.416,2.438));for(let i of[-1,1]){let q=-4.421+r*.119;a("ground",i*e(3.779,4.126),q,e(1.123,1.584),e(1.124,1.992)),a("ground",i*e(4.214,4.782),q,e(1.457,2.081),e(1.282,2.397))}}for(let r=0;r<10;r++){let s=r*1.982-6.16;a("tree",-e(9.016,10.714),s,1.347,e(.568,.895),-.856),a("hedge",-6.351,s+.219,1.934,e(.617,1.089),1.07,Pe/2),a("hedge",-6.309,s+.217,1.994,2.135,-.055,Pe/2)}for(let r of n.tree)r.x<0&&r.z<-.9&&(r.y===0?(r.w*=.768,r.z<-5?r.z-=1.732:(r.z+=1.62,r.h*=1.368)):r.y-=.535);e=ft(t^3598363579);for(let r=0;r<5;r++)a("tree",-e(8.638,9.775),e(-9.685,-4.981),e(.587,.884),e(.312,.492),e(-.116,.243));Object.assign(n.tree[0],{z:-8.897,x:-7.436,h:1.496,w:.689}),Object.assign(n.tree[1],{z:-6.155,x:-8.919,w:.924,h:1.304}),Object.assign(n.tree[2],{z:2.029,x:-7.728,w:.913,h:1.359}),Object.assign(n.tree[3],{z:3.718,x:-9.81,w:.935,h:1.02}),Object.assign(n.tree[6],{x:-7.448,z:9.43,h:1.48,w:.715}),Object.assign(n.tree[7],{x:-8.124,z:13.36,h:1.436,w:.832});for(let r of[0,6,7])n.tree[r].loft=.561;n.tree[1].loft=.618;for(let r of n.hedge)r.x<-5.99&&r.z<-.9&&(r.y-=.42);for(let[r,s,i,q,z]of[[-8.816,-.021,-11.417,.618,1.313],[-10.806,-.137,-12.27,.581,1.472],[-10.524,.696,-8.749,.578,1.075]])a("tree",r,i,z,q,s),n.tree[n.tree.length-1].edge=!0;Object.assign(n.tree[29],{x:-9.421,y:.231,z:-7.441,h:.464,w:.876}),Object.assign(n.tree[30],{x:-9.432,y:.398,z:-8.435,h:.471,w:.929}),Object.assign(n.tree[8],{x:-6.11,y:0,z:15.15,h:.921,w:.843}),Object.assign(n.tree[9],{x:-4.854,y:0,z:16.031,h:1.032,w:.874}),Object.assign(n.tree[10],{x:.085,y:0,z:16.283,h:.939,w:.967}),Object.assign(n.tree[11],{x:4.52,y:0,z:15.697,h:.794,w:.744}),Object.assign(n.tree[12],{x:8.644,y:0,z:15.573,h:1.067,w:.861}),Object.assign(n.tree[13],{x:8.621,y:0,z:13.311,h:.835,w:.8568}),Object.assign(n.tree[14],{x:8.414,y:0,z:14.255,h:.787,w:.7784}),Object.assign(n.tree[15],{x:9.77,y:0,z:10.412,h:.822,w:.9853}),Object.assign(n.tree[16],{x:9.579,y:0,z:12.698,h:.894,w:.8715}),Object.assign(n.tree[26],{x:-9.773,y:-.624,z:14.067,h:.797,w:.881}),e=ft(t^213226);for(let[r,s,i,q,z]of Mi)if(z!=="box")for(let x=0;x<3;x++){let c=2.094*x+e(-.334,.382);a("ground",r+.174*i*K(c),s+.174*i*$(c),e(.699,.9)*i,e(.451,.616),.022+q*.885)}e=ft(t^741343);for(let[r,s]of[[-3.122,-4.043],[-2.367,-3.928],[-1.299,-3.92],[-.571,-4.157],[.274,-4.047],[1.317,-3.911],[2.306,-3.966],[3.173,-3.951]])a("may",r,s,e(.856,1.109),e(.926,1.148),-.024,e(-.693,.524));for(let r of n.plume)r.z<-3.66&&Math.abs(r.x)<3.579&&(r.h=We(r.h,1.042));for(let r of n.salvia)r.z<-3.65&&Math.abs(r.x)<3.556&&(r.h=We(1.012,r.h*1.167));e=ft(t^3817329);for(let r of n.ivy)r.variant=e(-.216,.243),r.w*=e(.93,1.147),r.z>2.126&&r.z<2.93&&(r.variant=.143),r.z>10.064&&(r.variant=-.34);for(let[r,s,i]of[[-4.634,.18,.617],[-2.596,-.149,.388],[-.613,.175,.96],[1.626,-.27,.485],[3.31,.133,.91],[5.357,-.312,.734],[6.483,.242,.467],[9.262,-.183,.81]])a("ivy",4.994,r,e(.831,.92),i,0,-Pe*.5+e(-.022,.024),s);let p=n.climbing.filter(r=>r.z>10);[[-4.206,.546,.085],[-3.716,.678,.062],[-3.291,.827,.077],[-2.062,.795,-.047],[-1.887,.721,.053],[-1.119,.636,-.022],[.704,.691,.062],[1.752,.725,-.078],[2.18,.599,.057],[2.751,.795,.051],[3.629,.864,-.04],[4.183,.625,-.038]].forEach(([r,s,i],q)=>{Object.assign(p[q],{x:r,h:s,cane:i,variant:e(.252,.647)})});for(let r of n.foxglove)r.z>9.7&&ge(r.x)<.667&&(r.x+=Math.sign(r.x)*1.574,r.h*=.857);for(let r of[-1,1]){let s=r<0?Pe*.5:-Pe*.5;for(let i=0;i<5;i++)a("hosta",r*(2.736+i*.242),e(4.565,4.753),e(.798,1.228),e(.697,.921)),a("ground",r*(3.436+i*.334),e(4.587,4.782),e(1.281,1.956),e(1.437,1.965));for(let[i,q,z,x,c,v]of[[3.66,4.627,"salvia",1.332,1.12,0],[3.875,4.219,"fern",1.126,1.187,0],[3.584,4.177,"bush",.893,1.29,1],[4.231,4.54,"foxglove",1.178,.967,r<0?0:1],[4.723,4.746,"foxglove",.942,1.032,r<0?.91:0],[4.55,4.293,"foxglove",.871,.768,0],[4.153,4.559,"fern",1.341,1.386,0],[3.723,3.691,"may",1.051,1.092,0],[4.017,3.809,"bush",1.134,1.554,.891]])a(z,r*i,q,x,c,-.031,s+e(-.628,.792),v);for(let i=0;i<8;i++)a("salvia",r*e(2.274,4.831),e(9.832,10.291),e(1.253,1.632),e(1.219,1.965))}for(let r of n.salvia)r.z<-3.64&&ge(r.x)<3.51&&(r.h=We(r.h,.964));for(let r of n.foxglove)r.h=We(r.h,1.047);for(let r of n.hedge)r.x>5.24&&r.z<10.494&&(r.h=We(.808,r.h),r.x+=.021*r.seed-.024),(r.x>5.24||r.z>10.97)&&(r.seed>.13&&(r.a+=Pe),r.w*=1+.049*r.seed,r.a+=.032*K(8.138*r.z+11.032*r.x));e=ft(t^57243);for(let r of[-1,1])for(let s=0;s<49;s++){let i=3.624+e(-.021,.063),q=-3.539+s*.145+e(-.046,.038);a("ground",r*i,q,e(.614,.964),e(.681,1.589))}let m=n.foxglove,f=m.filter(r=>r.x<-4.1&&r.z<-.363);for(let[r,s,i,q,z,x,c]of[[0,-4.396,-3.369,1.046,.948,.826,1.587],[1,-4.374,-3.729,.943,.885,.101,.582],[2,-4.357,-4.117,.944,.878,0,.261],[3,-4.834,-2.814,.572,.934,0,.697],[4,-4.716,-2.074,.778,1.033,.075,1.976],[5,-4.528,-1.808,.575,.91,.934,.914]])f[r]&&Object.assign(f[r],{x:s,z:i,h:q,w:z,variant:x,a:c});for(let r of n.bush)r.x<-4.1&&r.z<-2.012&&r.z>-4.659&&(r.h*=.684,r.w*=.826,r.variant=.346);for(let r of n.may)r.z<0&&(r.h*=.494,r.w*=.494,r.shade*=.79);for(let r of["plume","salvia","bush"])for(let s of n[r])ge(s.x)<3.53&&s.z<-3.65&&(r==="bush"&&(s.h=We(1.154,s.h*1.517),s.a*=.251,s.w*=1.306,s.variant=.042),r==="plume"&&(s.h=he(.806,We(1.055,s.h)),s.shade*=1.076),r==="salvia"&&(s.h=he(.832,We(.963,s.h*1.236)),s.w*=1.176));let u=n.plume.find(r=>r.x<-4.1&&r.z<-3);u&&Object.assign(u,{x:-3.856,z:-3.819,w:1.091,h:1.087}),e=ft(t^840786);for(let r of[-1.652,-.813,-.112,.576,1.292,1.737,2.577,3.246])a("salvia",r,-4.284+e(-.137,.122),e(.977,1.23),e(.882,.96));for(let r of n.climbing)if(r.z<0){let s=Math.sign(r.x),i=r.h<.948;r.x=s*(i?4.697:4.636),r.a=-s*(i?.833:.479),r.cane=s*(i?.008:-.008),r.w*=i?.902:.948,r.shade*=.867,r.h=i?.801:.955}n.foxglove=m.filter(r=>r.x<0||r.z>-3.056),n.allium=n.allium.filter(r=>r.z<1.76||r.z>4.266);for(let r of n.allium)r.x>3.5&&(r.z<-2.577&&Object.assign(r,{x:4.427,z:-2.147,w:1.099,h:1.146}),r.z>1.2&&r.z<1.76&&Object.assign(r,{x:4.239,z:1.238,h:1.291,w:1.299}));let y=m.filter(r=>r.x>3.5&&r.z>1.23&&r.z<3.346);y.length===4&&(Object.assign(y[0],{x:4.768,z:1.372,h:1.026}),Object.assign(y[1],{x:4.683,z:2.651,h:.578}),Object.assign(y[2],{x:4.544,z:2.867,h:.562}),Object.assign(y[3],{x:4.408,z:3.037,h:.825})),a("fern",4.259,2.629,1.574,2.082,-.029,-1.219),a("fern",4.144,2.382,1.446,1.166,-.011,-1.497),a("fern",4.472,2.336,1.529,1.731,-.024,-2.147),a("may",4.028,1.124,1.329,1.754,-.026,-2.386),a("may",3.938,1.882,1.127,1.664,-.026,-1.321),a("salvia",4.181,3.336,1.201,1.613,-.032,.567);for(let r of n.salvia)r.z<-4.035&&r.x>.24&&r.x<.834&&(r.variant=.51,r.h=.962,r.w*=1.42);for(let r=0;r<32;r++){let s=-3.386+r*.2185;a("ground",s,-4.349+e(-.068,.033),e(1.191,1.545),e(1.893,2.47))}for(let r of[-3.207,-2.597,-1.494,-.244,.976,1.938,2.279])a("salvia",r,-4.18+e(-.207,.117),e(1.097,1.325),e(.786,.959));a("fern",4.023,1.893,1.334,1.81,-.026,-1.387);for(let r of[-1,1])a("salvia",r*4.363,-4.548,1.647,1.109,-.021,-r*.901);e=ft(t^655231);for(let[r,s,i,q]of[[-3.051,4.32,1.25,-.82],[-2.52,4.15,.986,.76],[-1.944,4.521,1.041,.057],[-.716,4.22,1.114,-.477],[.829,4.394,1.126,.513],[1.546,4.147,.921,-.966],[2.056,4.397,1.217,-.14],[2.907,4.15,1.105,.986]])a("bush",r,s,e(1.093,1.37),i,-.031,Pe+q,e(.015,.159));for(let[r,s,i,q]of[[-3.344,4.19,.886],[-2.752,4.483,.744],[-2.418,4.35,1.09],[-2.214,4.296,.915],[-1.535,4.55,.773,1],[-1.159,4.412,.956],[-1.028,4.205,.846],[-.674,4.56,.772],[.682,4.126,.883],[1.163,4.26,1.119],[1.373,4.522,.855],[1.861,4.189,.755],[2.324,4.136,.921,1],[2.565,4.245,1.123],[2.836,4.49,.998],[3.311,4.182,.848]])a("salvia",r,s,e(.98,1.264),i,-.033,e(0,Ee),q?.51:0);for(let[r,s,i]of[[-3.263,4.237,.818],[-2.769,4.028,.96],[-2.048,4.238,.686],[-1.379,4.371,.67],[-.63,4.017,.752],[.926,3.983,.749],[1.742,4.173,1.014],[2.609,3.97,.74],[3.171,4.328,.94]])a("plume",r,s,e(.811,1.13),i);for(let r of[-3.059,-2.327,-1.19,-.554,.817,1.52,2.158,3.054])a("may",r,e(3.883,4.013),e(.466,.621),e(.521,.692),-.023,Pe+e(-.91,.831));for(let[r,s]of[[-2.579,3.959],[-.888,3.971],[1.296,3.979],[2.89,3.985]])a("hosta",r,s,e(.782,.924),e(.719,.893));for(let[r,s,i]of[[-3.051,4.05,.932],[-1.476,4.12,.523],[.628,4.512,.938],[1.674,4.484,.96],[2.72,4.111,.818]])a("fern",r,s,e(.876,1.025),i,-.033,Pe+e(-.831,.815));a("allium",-2.772,4.464,.973,.985),a("allium",-2.948,4.524,.762,.785);for(let r of[-1,1]){for(let s=0;s<7;s++){let i=3.802+s*.157+e(-.036,.024);a("ground",r*e(.552,.61),i,e(.791,1.04),e(.899,1.422))}for(let s=0;s<17;s++){let i=r*(.538+s*.178+e(-.051,.062));a("ground",i,e(3.801,3.923),e(.719,1.13),e(.764,1.289))}}let d=pl.map(({x:r,z:s,w:i,d:q,yaw:z})=>({x:r,z:s,rx:.009+.5*(i*ge($(z))+q*ge(K(z))),rz:.009+.5*(q*ge($(z))+i*ge(K(z)))}));for(let[r,s]of[["ground",.25],["hosta",.296],["fern",.407]])n[r]=n[r].filter(i=>{if(i.z<3.65||i.z>4.84||ge(i.x)>3.51)return!0;if(ge(i.x)<.506)return!1;if(r==="fern"&&(i.z=We(i.z,4.625)),r==="ground"){let q=S(3.786,4.123,i.z),z=S(.268,.673,Math.hypot(i.x+1.817,i.z-3.635));i.h*=We(.671+.429*q,.343+.76*z),i.w=We(i.w*(.827+.173*q),(i.z-3.634)/s)}for(let q of d)ge(i.z-q.z)<q.rz+i.w*s&&(i.w=We(i.w,(ge(i.x-q.x)-q.rx)/s));return!0});return n}var dl=`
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
}`,ml=`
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
}`;function er(t,e){let o=t.attributes.skin.array,n=t.index.array,a=new Uint32Array(Dn.length),l=new Uint8Array(Dn.length);for(let m=0;m<n.length;m+=e){let f=o[n[m]*4];a[f]+=e;for(let u=0;u<e;u++)n[m+u]>=65535&&(l[f]=1)}let p=Dn.map((m,f)=>new(l[f]?Uint32Array:Uint16Array)(a[f]));a.fill(0);for(let m=0;m<n.length;m+=e){let f=o[n[m]*4],u=p[f],y=a[f];for(let d=0;d<e;d++)u[y+d]=n[m+d];a[f]+=e}return p}function tr(t,e,o){let n=new kt.InstancedBufferGeometry;Object.assign(n.attributes,t.attributes),n.setIndex(new kt.BufferAttribute(e,1)),n.boundingSphere=t.boundingSphere,n.instanceCount=o,n.userData.order=new Array(o);for(let a of["iRoot","iSize","iAir"]){let l=new kt.InstancedBufferAttribute(new Float32Array(o*4),4);l.setUsage(kt.DynamicDrawUsage),n.setAttribute(a,l)}return n}var hl=["iRoot","iSize","iAir"];async function Pi(t,e){let o=Ni(),n=(L={})=>new kt.ShaderMaterial({uniforms:{...t.uniforms,uFibres:{value:!!L.LINT}},defines:L.SHADE?{SHADE:1}:{},blending:L.LINT?kt.NormalBlending:kt.NoBlending,vertexShader:dl,fragmentShader:L.SHADE?"void main(){gl_FragColor=vec4(1.);}":ml,transparent:!!L.LINT,depthWrite:!L.LINT}),a=[n(),n({LINT:1}),n({SHADE:1})];t.prepare?.(a);let l=await jo("herbarium",1242,.203,1.078,1,{plush:!1}),p=er(l.garden,3),m=er(l.plain,3),f=er(l.ends,2),u=er(l.caster,3),y=new kt.Group,d=new kt.Group,r=Ci(o,t);y.add(r.root),t.scene.add(y),t.scenery.add(d);let s=[.39,.271,.329,.732,.39,.468,.385,.444,1.42,1.09,.592,.84,.322],i=[.173,.104,.189,.584,.273,.236,.328,.259,1.309,.936,.435,.241,.182],q=[.061,.052,.084,.033,.059,.059,.068,.044,.004,.001,.009,.002,.09];function z(L,w,G,g=1){let{attributes:C,userData:H}=w.geometry;if(H.order[G]===L){C.iAir.array[G*4+3]!==Math.fround(g)&&(C.iAir.setW(G,g),H.fade=!0);return}H.order[G]=L,H.dirty=!0,C.iRoot.setXYZW(G,L.x,L.y,L.z,L.seed),C.iSize.setXYZW(G,L.w,L.h,L.cs,L.sn),C.iAir.setXYZW(G,L.variant,L.sway,L.shade,g)}function x(L){return L.frustumCulled=!1,L}let c=Dn.map((L,w)=>{let G=o[L],g=G.length,C=tr(l.plain,m[w],g),H=x(new kt.Mesh(C,a[0])),R=x(new kt.Mesh(tr(l.garden,p[w],g),a[0])),W=x(new kt.LineSegments(tr(l.ends,f[w],g),a[1])),U=x(new kt.Mesh(tr(l.caster,u[w],g),a[2]));W.renderOrder=3,y.add(H,R,W),d.add(U);let V=0;for(let F of G){let{x:D,y:M,z:Q,w:te,h:X,a:se}=F,A=(F.cane||0)*3.616,ie=new kt.Vector3(D+A,M+i[w]*X,Q);F.sphere=new kt.Sphere(ie,s[w]*he(te,X)+.05+ge(A)*.7),F.cs=$(se),F.sn=K(se),F.sway=L==="climbing"?F.cane||0:q[w],z(F,U,V++)}return{key:L,clump:H,coarse:R,lint:W,caster:U,plants:G}}),v=new kt.Vector3,b=new kt.Vector3,O=new kt.Vector3;function T(L,w){if(L.visible=w>0,!w)return;let G=L.geometry;G.instanceCount=w;let g=G.userData;if(!(!g.dirty&&!g.fade)){for(let C of hl){if(!g.dirty&&C!=="iAir")continue;let H=G.attributes[C];H.clearUpdateRanges(),H.addUpdateRange(0,w*4),H.needsUpdate=!0}g.dirty=g.fade=!1}}function h(L,w){let G=L.position;r.frame(L,w);let{s:g}=e;b.set(g.x,.799,g.z);let C=v.subVectors(b,G).length();v.normalize();for(let{key:H,clump:R,coarse:W,lint:U,plants:V}of c){let F=0,D=0,M=0;for(let Q of V){let te=Q.sphere;if(!w.intersectsSphere(te))continue;let X=1,se=O.subVectors(te.center,G).length(),A=O.dot(v);if(A<C+.32){let _=O.addScaledVector(v,-ae(A,0,C)).length();X=S(te.radius*.52,te.radius+.25,_)*S(.08,te.radius*.91,se)}if(X<.012)continue;let ue=(H==="ground"?3.36+te.radius*.317:4.128+te.radius)+Q.seed*.576,re=S(ue-.388,ue+.388,se);re<.001||X<.999&&re<.5?z(Q,R,F++,X):re>.999||X<.999?z(Q,W,M++,X):(z(Q,R,F++,1-re),z(Q,W,M++,-re)),se<4.864&&z(Q,U,D++,X*S(4.864,3.826,se))}T(R,F),T(W,M),T(U,D)}}return{frame:h,root:y,cast:d,beds:c,rows:o,trees:r}}import*as Ct from"../vendor/three.module.min.js";var Gi=`
 uniform float uDusk,uGust;
 float tungsten(vec2 fixture){
   float t=uDusk-fixture.x;
   return smoothstep(-.038,.017,t)*(.986+.011*sin(3.137*uGust+fixture.y)+.35*exp(-3427.*t*t));
 }
`;function Xi(t){let e=ft(9771),o=(...v)=>new Ct.Vector3(...v),n=[],a=[],l=[],p=[],m=[],f=[],u=(v,b,O,T)=>{n.push(v.x,v.y,v.z),a.push(b.x,b.y,b.z),l.push(O),p.push(...T)};function y(v,b,O,T){let L=(T?.481:.497)*b;function w(R){let W=(T?1.689:2.534)-O*(.5-.5*$(R*Pe*(T?10:8)))-.011*K(R*Ee*9);return T?o(4.77-.026*K(R*13),W,v+R*L):o(v+R*L,W,-5.134+.026*$(R*19))}let G=o(0,1,0),g=T?o(-1,0,0):o(0,0,1),C=n.length/3,H=7*b;for(let R=0;R<=H;R++){let W=R/H,U=w(W);for(let V=0;V<6;V++){let F=Ee*V/6+R*.71,D=g.clone().multiplyScalar($(F)).addScaledVector(G,K(F));u(U.clone().addScaledVector(D,.0071),D,-2,[0,0]);let M=C+R*6+V,Q=M+(V===5?-5:1);R&&m.push(M,Q,M-6,Q,Q-6,M-6)}}for(let R=0;R<b;R++){let W=(R+.5)/b,U=w(W),V=[.282+.38*(T?.54+.46*W:.54*W)+e(-.012,.022),e(0,Ee)],F=e(.964,1.075),D=e(-.117,.128),M=e(.067,.084),Q=A=>U.clone().add(o(A*D,-A*F,.049*A*$(R))),te=Q(M);f.push([te,V,F]);let X=[[0,.009,-2],[.023,.011,-2],[.024,.018,-1],[M-.026,.0171,-1],[M-.019,.019,.76],[M-.009,.025,.93],[M+.004,.026,1.04],[M+.019,.0193,.95],[M+.026,.009,.85],[M+.027,2e-4,.754]],se=n.length/3;for(let A=0;A<X.length;A++){let[ie,ue,re]=X[A];for(let _=0;_<9;_++){let E=_*Ee/9+V[1]+.214*A,J=o(K(E),re>0?(M-ie)/.022:0,$(E)),oe=Q(ie).addScaledVector(o(J.x,0,J.z),ue*F);u(oe,J.normalize(),re,V);let le=se+A*9+_,fe=le+(_===8?-8:1);A&&m.push(le,fe,le-9,fe,fe-9,le-9)}}}}y(-4.714,19,.067,!1),y(-5.196,33,.081,!0);let d=new Ct.BufferGeometry,r=(v,b)=>new Ct.Float32BufferAttribute(v,b);d.setAttribute("position",r(n,3)),d.setAttribute("normal",r(a,3)),d.setAttribute("part",r(l,1)),d.setAttribute("socket",r(p,2)),d.setIndex(m);let s=new Ct.ShaderMaterial({uniforms:t.uniforms,side:Ct.DoubleSide,vertexShader:`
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
    }`}),i=new Ct.Mesh(d,s);for(let v=-1;v<=1;v++){let b=1.521+[-.008,.011,-.002][v+1];f.push([o(-2.347+v*.474,b,-6.558),[.404,v],-1.73])}f.push([o(0,1.625,-8.027),[.346,0],-2.37],[o(4.347,1.354,-6.769),[.48,0],-3.17]);let q=new Ct.InstancedBufferGeometry().copy(new Ct.PlaneGeometry(.5,.5));q.instanceCount=f.length;let z=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,b,O])=>[...v.toArray(),O])),4),x=new Ct.InstancedBufferAttribute(new Float32Array(f.flatMap(([v,b])=>b)),2);q.setAttribute("bulb",z),q.setAttribute("socket",x);let c=new Ct.Mesh(q,new Ct.ShaderMaterial({uniforms:t.uniforms,transparent:!0,depthWrite:!1,blending:Ct.AdditiveBlending,vertexShader:`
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
      }`}));return c.frustumCulled=!1,c.renderOrder=9,t.scene.add(i,c),{row:i,glow:c,frame(){c.visible=t.uniforms.uDusk.value>.215}}}import*as Et from"../vendor/three.module.min.js";import*as uo from"../vendor/three.module.min.js";var vl=`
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
}`,yl=`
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
}`;function Fi(t){let e=new uo.InstancedBufferGeometry,o=[0,0,0],n=[],a=20;for(let z=0;z<4;z++)for(let x=0;x<a;x++){let c=Ee*(x+.238*z)/a,v=[.407,.731,.927,1.067][z];o.push($(c)*v,K(c)*v,v);let b=1+z*a+x,O=x===a-1?b+1-a:b+1;z?n.push(b-a,b,O,O,O-a,b-a):n.push(0,b,O)}e.setAttribute("position",new uo.Float32BufferAttribute(o,3)),e.setIndex(n);let l=ft(88377),p=[],m=[],f=[[-20.41,9.63,9.87,2.55],[-7.31,13.1,6.05,2.47],[7.56,9.88,8.174,4.98],[21.4,11.493,5.46,2.893],[28.935,12.47,3.182,1.678],[45.6,8.06,9.08,2.19],[69.435,12.77,12.88,4.083],[98.73,8.326,11.74,3.943],[121.968,6.996,6.235,2.424],[153.473,8.94,13.225,4.124],[171.74,7.862,10.154,4.16],[185.627,7.615,11.284,4.216],[201.625,10.81,14.448,5.343],[226.553,9.526,11.311,3.997],[277.875,8.328,12.424,4.747],[314.957,12.43,13.407,5.328],[28.673,9.61,2.509,.994],[22.716,8.759,2.156,.713],[17.06,8.44,6.131,2.358],[165.68,6.89,7.541,2.552],[198.377,6.61,5.726,2.232],[14.858,12.771,15.126,2.516,.97],[23.15,9.173,7.541,1.571,.532],[27.065,14.982,13.332,3.473,.994],[28.09,8.046,10.275,1.312,.49],[36.885,10.783,13.488,2.314,.828],[40.773,17.125,12.288,2.472,.856]],u;function y(z,x,c,v,b,O,T){p.push(z,x,c,v),m.push(b,O,l(0,Ee),u?-u*T:T)}for(let[z,x,c,v,b]of f){u=b;let O=l(-.071,.09),T=6+Ae(l(0,5));for(let w=0;w<T;w++){let G=(w+.5)/T-.5,g=1-2.7*G*G;y(z+G*c,x+G*c*O+v*l(-.18,.084),l(.167,.373)*c*g,v*l(.221,.314)*g,.1,O,.804)}let h=Ae(l(4,7)),L=[];for(let w=0;w<h;w++){let G=(w+l(.11,.864))/h-.5,g=1-2.746*G*G,C=v*g*(w===Ae(h*.44)?.614:l(.294,.548)),H=z+G*c*.923,R=x+C*.319+O*G*c,W=l(.96,1.674);y(H,R,C*W,C,.317+w*.053,O+l(-.141,.163),l(.859,.967)),L.push([H,R,C,W])}for(let w=0;w<17;w++){let[G,g,C,H]=L[w%h],R=l(-.169,3.46),W=C*l(.14,.514);y(G+$(R)*C*H*.689,g+K(R)*C*.751,W*l(1.006,1.339),W,.685+w*.013,l(-.311,.292),l(.381,.862))}for(let w=0;w<5;w++){let G=l(-.42,.461);y(z+G*c,x+O*c*G-v*l(.05,.151),c*l(.104,.236),v*l(.163,.296),.944,l(-.174,.238),l(.422,.718))}}e.setAttribute("orb",new uo.InstancedBufferAttribute(Float32Array.from(p),4)),e.setAttribute("roll",new uo.InstancedBufferAttribute(Float32Array.from(m),4)),e.instanceCount=p.length/4;let d=new uo.Mesh(e,new uo.ShaderMaterial({uniforms:t,vertexShader:vl,fragmentShader:yl,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=-5;let r=e.instanceCount,s=new Float32Array(p.length),i=new Uint16Array(r);i.fill(65535);for(let z=0;z<p.length;z+=4){let x=p[z]*Pe/180,c=p[z+1]*Pe/180,v=p[z+2],b=p[z+3];s[z]=K(x)*$(c),s[z+1]=K(c),s[z+2]=-$(x)*$(c),s[z+3]=.014+1.234*Pe/180*(Math.max(v,b)+v*(ge(m[z+1])+.075))}let q=e.attributes;return q.orb.setUsage(uo.DynamicDrawUsage),q.roll.setUsage(uo.DynamicDrawUsage),d.userData.frame=(z,x)=>{let c=t.uDusk.value,v=0,b=!1,O=z.planes,T=x?.338:.109;for(let h=0;h<s.length;h+=4){if(m[h+3]<0&&c===0)continue;let L=s[h],w=s[h+1],G=s[h+2],g=s[h+3]+T,C=0;for(;C<4;C++){let H=O[C].normal;if(H.x*L+H.y*w+H.z*G<-g)break}C<4||(i[v]!==h&&(q.orb.setXYZW(v,p[h],p[h+1],p[h+2],p[h+3]),q.roll.setXYZW(v,m[h],m[h+1],m[h+2],m[h+3]),i[v]=h,b=!0),v++)}b&&(q.orb.needsUpdate=!0,q.roll.needsUpdate=!0),e.instanceCount=v,d.visible=v>0},d}var xl=`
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
}`,gl=`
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
}`;async function Ri(t){let e=t.uniforms,o=new Et.Group,n={value:!1},a=new Et.Mesh(new Et.SphereGeometry(73,32,19),new Et.ShaderMaterial({uniforms:{...e,uPlate:n},side:Et.BackSide,depthWrite:!1,fragmentShader:xl,vertexShader:`
      varying vec3 vSky;
      void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `}));a.onBeforeRender=d=>{n.value=!!d.getRenderTarget()};function l(d=!1){return new Et.ShaderMaterial({uniforms:{...e,uWisps:{value:d}},transparent:d,blending:d?Et.NormalBlending:Et.NoBlending,vertexShader:`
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
        }`,fragmentShader:gl})}let p=new Et.Mesh(void 0,l()),m=new Et.LineSegments(void 0,l(!0));a.renderOrder=13,p.renderOrder=12,m.renderOrder=1;let f=Fi(e);o.add(a,p,m,f),t.scene.add(o);let u=await jo("london",7517,.0036,6.1,.156,{plush:!1,caster:!1});p.geometry=u.plain,m.geometry=u.ends;function y(d){o.position.copy(d.position)}return{root:o,frame:y,sphere:a,flats:p,lint:m,cloud:f}}var bl=`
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
`,wl=`
${Vs}
${jt}
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
uniform int uScenery;
uniform bool uFlyaways;
uniform sampler2D uBounce;
uniform vec4 uSteps;
uniform vec3 uTouch[4];
${Vn}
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
    float clay=abs(vDetail.y-62.)<.3?0.:step(-4.477,p.z)*step(p.z,4.845);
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
    bool steppingStone=abs(vDetail.y-62.)<.3;
    if(uScenery==1&&(abs(vP.z)>4.498||steppingStone)){
      // The upward-facing pile on the flags catches the sun. Their
      // rounded edges are short nap compared with the sewn borders.
      float flag=(steppingStone?1.:1.-smoothstep(.028,.058,vP.y))*(1.-uDusk);
      tint*=mix(vec3(1.),vec3(.911,.914,.919),flag);
      gloss*=1.-.706*flag;
      // Outside the terrace the stepping stones have their own real joints.
      if(steppingStone){
        tint*=1.-.29*(1.-max(0.,N.y))*(1.-smoothstep(.005,.036,vP.y));
      }else{
        vec2 tiles=vP.z>0.?vec2(10.134/18.,4.87/8.):vec2(10.134/17.,.892/2.);
        vec2 cell=(vP.xz+vec2(5.067,vP.z>0.?-4.85:5.392))/tiles;
        cell.x+=.5*mod(floor(cell.y),2.);
        vec2 dy=tiles*abs(fract(cell+.5)-.5);
        float groove=1.-smoothstep(.004,.015,min(dy.x,dy.y));
        tint*=1.-.34*flag*groove;
      }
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
}`;function ql(t){let o=t.index.array,n=t.attributes.position.array,a=[],l=new wt.Vector3;for(let p=0;p<o.length;p+=3072){let m=new wt.Box3,f=Math.min(p+3072,o.length);for(let u=p;u<f;u++)m.expandByPoint(l.fromArray(n,o[u]*3));a.push(m.expandByScalar(.05))}return p=>{let m=0,f=a.length-1;for(;m<=f&&!p.intersectsBox(a[m]);)m++;for(;f>m&&!p.intersectsBox(a[f]);)f--;return t.setDrawRange(m*3072,(f+1-m)*3072),m<=f}}async function gn(t,e,{seed:o=541,lint:n=.036,kind:a=0,shadows:l=!0}={}){let p=new wt.Group,m=(r=!1)=>new wt.ShaderMaterial({uniforms:{...e.uniforms,uScenery:{value:a},uFlyaways:{value:r}},vertexShader:bl,fragmentShader:wl,transparent:r,blending:r?wt.NormalBlending:wt.NoBlending,depthWrite:!0}),f=new wt.Mesh(void 0,m());p.add(f);let u=new wt.LineSegments(void 0,m(!0));n&&(u.renderOrder=3,p.add(u));let y=new wt.Mesh(void 0,new wt.MeshBasicMaterial);l&&e.scenery.add(y),e.scene.add(p);let d=await jo(t,o,n,1,a?1:.588,{plush:!1,caster:l});return f.geometry=d.plain,u.geometry=d.ends,l&&(y.geometry=d.caster),{root:p,caster:y,surface:f,fibres:u,trim:ql(d.plain)}}async function Ji(t,e){let o=new wt.Vector4(23,23,23,23),n=new URL("./wool/ambient.webp",import.meta.url);n.searchParams.set("v","ac6c7a78f2a");let a=Kn(()=>new wt.TextureLoader().loadAsync(n.href)),l=Array.from({length:4},()=>new wt.Vector3(10,10,10));t.uniforms.uSteps={value:o},t.uniforms.uTouch={value:l},t.uniforms.uBounce={value:null};let p=zl(t),m=Xi(t),[f,u,y,d,r,s,i,q,z,x]=await Promise.all([gn("room",t,{kind:5,lint:.104,shadows:!1}),gn("house",t,{lint:.053}),gn("edge",t,{kind:1,lint:.083}),gn("patio",t,{kind:1,lint:.044}),gn("fence",t,{kind:3,lint:.061}),gn("wall",t,{kind:2,lint:.053}),gn("rear",t,{kind:4,lint:.048}),Ri(t),Pi(t,e),a]);x.flipY=!1,x.anisotropy=2,t.uniforms.uBounce.value=x;let c=[f,u,y,d,r,s,i],v=c.map(L=>L.surface.geometry.boundingBox.clone().expandByScalar(.117));p.frustumCulled=!1;for(let L of c)L.surface.frustumCulled=L.fibres.frustumCulled=!1;let b=new wt.Frustum,O=new wt.Matrix4,T=new wt.Box3().setFromObject(p);function h(L,w){let G=e.s,g=e.stance||G;if(o.set(g.x,g.z,g.x+Math.sin(g.angle),g.z+Math.cos(g.angle)),e.soles)for(let C=0;C<4;C++)l[C].copy(e.soles[C]);q.frame(L),m.frame(),b.setFromProjectionMatrix(O.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),p.material.uniforms.uReflect.value=0,p.visible=b.intersectsBox(T),q.cloud.userData.frame(b,e.first),z.frame(L,b);for(let C=0;C<c.length;C++){let H=c[C];H.root.visible=b.intersectsBox(v[C]),H.root.visible&&(H.surface.visible=H.trim(b))}}return{room:f,house:u,glass:p,bulbs:m,edge:y,patio:d,fence:r,wall:s,rear:i,london:q,plants:z,frame:h}}function zl(t){let e=new wt.Mesh(new wt.PlaneGeometry(9.192,2.366,49,16),new wt.ShaderMaterial({uniforms:{...t.uniforms,uMirror:{value:null},uReflect:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec3 vP;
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
      }`}));return e.position.set(0,1.211,-5.34),e.renderOrder=4,t.scene.add(e),e}async function Di(t,e,o={}){if(new URLSearchParams((window.parent.Shelf?parent:window).location.search).has("studio"))return(await import("./atelier.js")).atelier(t,e);let n=new St.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1});n.info.autoReset=!1,n.outputColorSpace=St.LinearSRGBColorSpace;let a=navigator.hardwareConcurrency||4,l=ca(We(4,he(1,a-1))),p=o.audio=zi(t),m=ua(t,n),{scene:f,uniforms:u}=m,{s:y,lens:{camera:d}}=t;m.camera=d,f.background=new St.Color(2636067),u.uStudio.value=0,m.shadow.setSize(t.phone?1536:2048,t.phone?1536:2048),m.sun.set(-.804,.622,.281).normalize();let r=Promise.all([So("mo",m),So("push",m,{seed:54321}),hi(m,t),Ji(m,t),Vi(t,m)]).then(([ue,re,_,E,J])=>{J.attach(_);let oe=Fa(t,ue,re),le=Ja(t,m,re),fe=Zi(E.glass,t,[ue,re,J.kitten,J.robin],_.uniforms);return{mo:ue,push:re,grass:_,set:E,cast:J,action:oe,star:le,reflect:fe}}),s=Ya(t,m),i=Ua(n,t.phone),q=[r,null,null,m.loaded];function z(){n.compile(f,d),n.compile(m.casters,m.key),n.compile(m.scenery,m.key)}let x=n.getContext(),c=()=>{if(x.isContextLost())throw Error("Graphics context lost")};async function v(){let ue=new St.Scene,re=!1,_=performance.now();async function E(le=!1){let fe=performance.now(),we=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);if(!we)throw Error("Could not prepare the drawing surface");let Le=performance.now()-fe;x.flush();try{for(;le&&(c(),x.clientWaitSync(we,0,0)===x.TIMEOUT_EXPIRED);)await new Promise(Ve=>setTimeout(Ve,9))}finally{x.deleteSync(we)}let xe=performance.now();!le&&Le>5&&(re=!0),!le&&xe-_>12&&(await new Promise(Se=>setTimeout(Se,0)),c(),_=performance.now())}async function J(le,fe,we){let Le=[],xe=[],Se=new Set;try{we.traverse(Ve=>{if(!Ve.material||!Ve.geometry?.attributes.position)return;let ye=Ve.geometry,Z=Ve.material,N=n.properties?.get?.(Z)?.currentProgram;if(N){let j=[N.id,Ve.isLine,ye.isInstancedBufferGeometry,ye.index?.array.constructor.name,Z.side,Z.transparent,Z.blending,Z.depthTest,Z.depthWrite,Z.depthFunc,Z.alphaToCoverage,Z.colorWrite],I=new Map;for(let[Y,ne]of Object.entries(ye.attributes)){let ve=ne.data||ne;I.has(ve)||I.set(ve,I.size),j.push(Y,I.get(ve),ne.array.constructor.name,ne.itemSize,ne.normalized,ne.offset,ve.stride,ve.meshPerAttribute,ne.gpuType)}let ee=j.join(":");if(Se.has(ee))return;Se.add(ee)}let k=ye.isInstancedBufferGeometry?new St.InstancedBufferGeometry:new St.BufferGeometry,P=Ve.isLine?2:3,me=new Map;for(let[j,I]of Object.entries(ye.attributes)){let ee=I.itemSize,Y=I.normalized,ne=I.array.constructor,ve;if(I.isInterleavedBufferAttribute){let pe=I.data;if(!me.has(pe)){let de=pe.isInstancedInterleavedBuffer?St.InstancedInterleavedBuffer:St.InterleavedBuffer;me.set(pe,new de(new ne(P*pe.stride),pe.stride))}ve=new St.InterleavedBufferAttribute(me.get(pe),ee,I.offset,Y)}else{let pe=I.isInstancedBufferAttribute?St.InstancedBufferAttribute:St.BufferAttribute;ve=new pe(new ne(ee*P),ee,Y)}k.setAttribute(j,ve)}ye.index&&k.setIndex(new St.BufferAttribute(new ye.index.array.constructor(Ve.isLine?[0,1]:[0,1,2]),1)),ye.isInstancedBufferGeometry&&(k.instanceCount=1);let ce=Ve.isLine?new St.LineSegments(k,Ve.material):new St.Mesh(k,Ve.material);ce.frustumCulled=!1,Le.push(k),xe.push(ce)}),n.setRenderTarget(le);for(let Ve of xe)ue.add(Ve),re&&(n.render(ue,fe),ue.clear(),await E());ue.children.length&&n.render(ue,fe)}finally{n.setRenderTarget(null),ue.clear();for(let Ve of Le)Ve.dispose()}}i.samples(t.quality);let oe=new Set;f.traverse(le=>{if(le.material?.uniforms)for(let fe of Object.values(le.material.uniforms)){let we=fe.value;we?.isTexture&&!we.isDepthTexture&&!we.isRenderTargetTexture&&oe.add(we)}});for(let le of oe)n.initTexture(le);await J(m.shadow,m.key,m.casters),await E(),await J(m.shadow,m.key,m.scenery),await J(i.plate,d,f),i.prime(),await E(!0)}async function b(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let ue=n.info.programs;for(;ue.some(re=>!re.isReady());)await new Promise(re=>setTimeout(re,12)),c()}async function O(){for(let ue of n.info.programs)if(c(),ue.getUniforms(),ue.getAttributes(),ue.diagnostics?.runnable===!1)throw Error("Could not prepare felt material");await v()}async function T(){try{z(),i.prepare(),x.flush();let ue=await Promise.all(q);return c(),z(),o.linking=!0,await b(),await O(),ue}catch(ue){throw p.close(),n.dispose(),ue}finally{l()}}let[{mo:h,push:L,grass:w,set:G,cast:g,action:C,star:H,reflect:R},W,U]=await T(),V=La(t,n,m,w,i),F=new St.Vector3(0,1.04,2.73),D=new St.Vector3;function M(ue,re){n.info.reset();let{clock:_,first:E,end:J}=t;m.scale=(i.renderSize||n.domElement).height*d.projectionMatrix.elements[5]*.5,m.fibres=V.level>=4?.536:V.level>=2?.776:1;for(let we of[h,L]){let Le=we.uniforms.uFinder.value;E?(Le.copy(t.lens.finder),t.enteringFirst&&Le.multiplyScalar(S(sn,7.931,t.arrival))):Le.w=0}let oe=.334*S(.538,1.651,d.aspect)+.398*S(1.459,3.74,d.aspect);L.uniforms.uAside.value=h.uniforms.uAside.value=t.enteringFirst?oe*S(5.767,sn,t.arrival)*(1-S(sn,7.979,t.arrival)):0,u.uReveal.value=!i.plate.samples,u.uClock.value=_,u.uGust.value=t.reduced?0:_,u.uDusk.value=S(1.18,4.58,J),u.uLate.value=S(6.519,10.8,J),U?.show()||(C.show(),g.show(L)),W?.(),H.show(),s(),w.show(d,_),G.frame(d,_),m.map(F,18.69),R(n,d);let le=d.position.distanceTo(D.set(y.x,.65,y.z)),fe=t.enteringFirst?1-S(4.66,sn,t.arrival):0;if(V.level>0)i.draw(f,d,le,0,0,.642,.793,.019,be(-.217,-.263,rn(t)),0,0,fe);else if(t.arrival>=0){let we=t.enteringFirst?S(2.004,6.525,t.arrival):S(1.267,3.62,t.arrival),Le=rn(t);i.draw(f,d,t.focus,be(10.776-6.496*we,3.41,Le),be(6.32-2.97*we,4.182,Le),be(.361+.327*we,.627,Le),be(.814,.796,Le),be(.019,.017,Le),be(.286-.069*we,.263,Le),3.19*Le,t.enteringFirst?1-S(5.414,6.39,t.arrival):0,fe)}else if(U&&J>=$o){let we=S(2.28,2.977,J)*(1-S(4.771,5.686,J)),Le=d.position.distanceTo(h.root.position),xe=d.position.distanceTo(Cr)-.44,Se=S(4.761,6.149,J);i.draw(f,d,Le+we*(xe-Le)+.017*Se,4.392+5.714*we+1.035*Se,2.218+2.557*we+.838*Se,1.121-.442*we+.056*Se,.768+.018*Se,.026-.002*Se,.211+.077*Se)}else E?i.draw(f,d,t.lens.chest.focus,3.41,4.182,.627,.796,.017,.263,3.19):i.draw(f,d,le+.19,2.211,3.051,.604,.791,.019,.21,.476+2.334*S(-.062,-.846,d.matrixWorld.elements[10]))}let{resize:Q,sample:te,reset:X}=V;function se(ue){w.reset(),C.reset(),g.reset(),U?.reset(),ue||p.reset()}function A(ue,re,_){C.step(ue,re),w.step(ue,C.p),g.step(ue),U?.step(ue),_||p.step(ue)}function ie(){w.refresh(t.clock-.11),p.jump()}return{quality:X,tuning:V,calibrate:te,get level(){return V.level},night:U,audio:p,wake:p.wake,hush:p.hush,finish:p.finish,draw:M,resize:Q,r:n,mo:h,push:L,lights:m,grass:w,reset:se,step:A,jump:ie,filmic:i,set:G,action:C,star:H,cast:g,mark:g.mark}}var Hi=["clock","dt","arrival","first","enteringFirst","area","lastMove","lastPick","reduced"];function Ui(t,e){let o=[],{s:n}=t,a=(f,u=0,y=null)=>{let d={cue:f,dt:u,input:y};for(let r of Hi)d[r]=t[r];d.ages=n.daisies.map(r=>r.age),o.push(d)};function l(f){for(let u of Hi)t[u]=f[u];f.ages.forEach((u,y)=>{n.daisies[y]&&(n.daisies[y].age=u)})}async function p(f,u){let y=0,d=!u;for(;y<o.length;){a("now");let r=o.pop(),{note:s}=t,i=performance.now()+7;t.note=()=>{};try{for(;y<o.length&&performance.now()<i;){let q=o[y++];!d&&q.cue==="tick"&&(d=!0,u()),l(q),q.cue==="reset"?(t.lens.update(t,0,!0),f.reset(!0)):q.cue==="cast"?f.cast.step(q.dt):q.cue==="place"?f.action.reset():q.cue==="pace"?f.action.step(q.dt):f.step(q.dt,q.input,!0),t.lens.update(t,q.dt,q.cue!=="tick")}}finally{t.note=s,l(r),t.lens.update(t,0,!0)}y<o.length&&await new Promise(q=>setTimeout(q,0))}return f}let m=()=>{};return{audio:e,rehearse:p,wake:e.wake,hush:e.hush,resize:m,draw:m,reset(){o.length=0,a("reset"),e.reset()},step(f,u){a("tick",f,u),e.step(f)},cast:{step:f=>a("cast",f)},action:{reset:()=>a("place"),step:f=>a("pace",f)}}}var kl=3358e3;async function Cd(t){let e=Ye("garden"),o=Ye("settings"),n=document.body,a=new URLSearchParams(location.search),l=a.get("camera")==="first",p=matchMedia("(prefers-reduced-motion:reduce)");function m(){let B=qs(innerWidth/innerHeight).seeds;return ft(B[Math.floor(Math.random()*B.length)])}let f=m(),u=Zs({W:to,D:Ut,cut:.74,speed:1.4,ahead:1,edge:.28,burst:.95,keep:.15,random:()=>f(),start:{x:-1.6,z:3.6,angle:Pe}}),d=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches,r=d||We(innerWidth,innerHeight)<=540||p.matches,s={s:u,lens:Sa(),curtain:null,arrival:-1,fade:-1,look:{x:0,y:0,active:!1},clock:0,dt:0,reduced:p.matches,first:!1,enteringFirst:!1,skip:!1,end:-1,settled:!1,lastMove:0,lastPick:-100,firstRun:!0,sound:Go.get("sound","on")!=="off",intro:Go.get("intro","on")!=="off",quality:Go.get("quality","auto"),target:null,area:0,stopped:!1,steady:Go.get("steady",r?"on":"off")==="on",phone:d,photo:!1},i=0,q=0,z=!1,x=!1,c=-1,v=l,b=!1,O=!1,T=()=>{!z&&!o.open&&!h()&&e.focus({preventScroll:!0})},h=()=>n.classList.contains("portfolio-open")||window.frameElement?.inert,L=()=>!h()&&(s.intro||l&&a.get("intro")==="1")&&!s.reduced&&!navigator.connection?.saveData&&a.get("intro")!=="0"&&!a.has("studio")&&a.get("view")!=="portfolio"&&location.hash!=="#work",w=ta(s,Ye("arrival-scene"));l&&L()&&w.prepare();let G=Wa(s),g;e.addEventListener("webglcontextlost",B=>{B.preventDefault(),ve(Error("Graphics context lost"))});let C={},H=!1;l&&L()&&A();let R=Di(s,e,C).finally(()=>{H=!0}),W=!1;try{W=await Promise.race([R.then(()=>!1),ie()]),g=W?Ui(s,C.audio):await R}catch(B){throw w.release(),B}if(z){g.audio?.close();return}let U=Ka(s,{wake:()=>M(!0),pause:oe,camera:E,sound:_,take:re});w.onthaw=()=>{W&&(i=0,!s.stopped&&!x&&!q&&(q=requestAnimationFrame(ne)))};let V=Ye("skip-ending"),F=Ye("play-ending"),D=1/0;function M(B=!1){x&&(x=!1,s.photo=!1,pe()),B&&!s.stopped?g.audio?.enable():g.wake?.()}let Q=Ye("intro-audio"),te=!1,X=null;function se(){let B=g.audio,Ce=!!B?.audible;te&&(Ce&&s.note?.("sing",null,null,.693),(Ce||!s.sound||s.stopped||B?.report.missing)&&(te=!1));let Fe=String(Ce);Q.getAttribute("aria-pressed")!==Fe&&Q.setAttribute("aria-pressed",Fe);let Ge=te&&B?.context?.state==="running";Ge!==Q.hasAttribute("aria-busy")&&(Ge?Q.setAttribute("aria-busy","true"):Q.removeAttribute("aria-busy"))}function A(){let B=window.reel;if(!B||B.failed)return;let Ce=-1,Fe=0;zo.hold();let Ge=setInterval(()=>{let Ue=performance.now();if(B.got!==Ce&&(Ce=B.got,Fe=Ue),(Ue-Fe>1800||!L())&&zo.release(),B.live&&B.size&&!B.paused){let Ie=Ce/B.size;if(Ie>=.16){let at=w.running?w.inHand:1/0;Ie>=.52&&at>=1.05?zo.release():zo.share(at<.58?1:at<.88?2:3)}}B.paused&&(H||zo.got>.985*kl)&&B.resume(),(B.done||B.failed||B.stopped)&&clearInterval(Ge)},50);B.onpause=()=>zo.release(),B.start().then(()=>{clearInterval(Ge),B.onpause=null,zo.release()}),B.paused&&zo.release()}function ie(){return new Promise(B=>{let Ce=setInterval(()=>{if(H){clearInterval(Ce);return}if(!s.phone||!l||!C.linking||!L()||document.hidden)return;let Fe=window.reel;Fe&&!Fe.failed&&!Fe.done||!w.buffered||(clearInterval(Ce),B(!0))},40)})}function ue(B){if(s.arrival<0&&!B)return;te=!1,X=null,Q.removeAttribute("aria-busy"),s.arrival=B?0:-1,s.enteringFirst=B&&v,s.first=B?!1:v,B&&(c=-1,Ye("dip").style.opacity=0,J()),n.classList.toggle("opening",B&&!W),Ye("top").inert=Ye("hud").inert=B,B||n.classList.remove("showing-film");let Ce=Ye("arrival-scene");Ce.hidden=!B,Ce.style.opacity="",Ce.style.transition=s.enteringFirst?"none":"",s.enteringFirst&&!x?(s.phone&&g.resize(innerWidth,innerHeight),w.begin()):w.release(),B?(se(),T(),g.cast?.step?.(0),g.action?.reset()):T()}function re(){if(s.arrival<0)return;let B=w.covered;W&&B&&w.still(Ye("garden-loading")),s.enteringFirst&&(zo.release(),window.reel?.cancel?.()),ue(!1),g.action?.reset(),g.action?.step(0),g.cast?.step?.(0),s.lens.update(s,0,!0),B&&Y(0)}function _(){s.sound=!s.sound,Go.set("sound",s.sound?"on":"off"),Ye("audio").setAttribute("aria-pressed",String(s.sound)),s.sound?g.audio?.enable():g.hush?.(!0)}function E(){s.end>=0||(M(),v=!v,c=s.reduced?.12:0,J(),T())}function J(){let B=v?"Third person":"First person",Ce=Ye("person");Ye("steady").checked=s.steady&&!v,Ye("view").setAttribute("aria-pressed",String(v)),Ce.dataset.now=v?"first":"behind",Ce.title=B,Ce.setAttribute("aria-label",B),Ce.querySelector("span").textContent=B,Ye("camera-news").textContent=v?"First person":"Third person"}function oe(){!s.stopped&&s.end<0&&(Ye("replay-intro").hidden=s.s.phase!=="ready"||s.reduced,o.showModal(),pe())}function le(){if(s.curtain){Ve();return}if(re(),U.clear(),!document.getElementById("folio")){parent.location.replace("/?gfx=felt-garden&view=portfolio");return}n.classList.add("portfolio-open"),pe()}function fe(B){Ye("top").querySelector('[data-play="mode"],#modes')?.before(B),B.hidden=!1}function we(){D=s.end+.8,Ye("announce").textContent="Lawn complete. The ending is playing. Choose Skip ending to go straight to tea.",T()}function Le(){D=1/0,V.hidden=F.hidden=!0}function xe(){Le(),s.skip?ce():s.fade<0&&!s.settled&&(s.fade=0,g.audio?.jump())}function Se(){let B=s.curtain;B&&(s.curtain=null,clearTimeout(B.timer),B.cloth?.remove(),n.classList.remove("curtain-call","last-stripe"),Ye("hud").inert=Ye("top").inert=!1,Ye("dip").style.opacity=0)}function Ve(){s.curtain&&(s.settled=!0,u.phase!=="done"&&u.sweep(1),Ye("announce").textContent=s.skip?"Opening portfolio.":"Lawn complete. Opening portfolio.",Se(),le())}function ye(B){parent.Shelf?.warmStage?.()?.then(Ce=>{!Ce||B.stage===Ce||s.curtain!==B||B.time>=B.drop||(B.cloth?.remove(),B.stage=Ce,B.cloth=Ce.lower())}).catch(()=>{})}function Z(B){if(s.settled||s.end>=0)return;let Ce=u.phase==="ready";U.clear(),re(),s.lens.finish(),s.area=0,s.skip=B,s.end=0,u.phase="finishing",u.v=u.turn=0,c=-1,Ye("dip").style.opacity=0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again";let Fe=B?1.128:.463,Ge=s.curtain={start:s.clock,time:0,amount:0,sweep:Fe,drop:Fe+.085,ready:Ce,cloth:null};if(s.reduced||x||!window.frameElement){Ve();return}Ge.front=Ue=>{let Ie=Ge.amount,at=Ue-u.deck.x,et=.105-.218*S(0,4.94,Math.abs(at)),Ze=.021*K(3.83*Ue+7.37*Ie)+.012*$(9.31*Ue-6.18*Ie);return ae(Ie+(et+Ze)*4*Ie*(1-Ie))},Ge.timer=setTimeout(()=>{s.curtain===Ge&&Ve()},1e3*(Ge.drop+2.12)),ye(Ge),T(),Ye("hud").inert=Ye("top").inert=!0,Ye("announce").textContent=(B?"Finishing the lawn.":"Lawn complete.")+" Tap or press Enter for the portfolio.",n.classList.toggle("last-stripe",!Ce),n.classList.add("curtain-call"),M(),s.note?.("sweep",null,null,B?1.05:.63,B?1.05:1.55)}e.addEventListener("keydown",B=>{s.curtain&&B.code==="Enter"&&!B.repeat&&(B.preventDefault(),Ve())}),e.addEventListener("pointerdown",B=>{s.curtain?.time>.3&&B.isPrimary&&B.button===0&&(s.curtain.press=B)}),e.addEventListener("pointerup",B=>{let Ce=s.curtain?.press;Ce?.pointerId===B.pointerId&&Math.hypot(B.clientX-Ce.clientX,B.clientY-Ce.clientY)<10&&Ve()});function N(B){let Ce=s.curtain;Ce.time+=B;let Fe=Ce.time;if(u.phase!=="done"){let Ue=ae((Fe-.021)/(Ce.sweep-.021));Ce.amount=Ue+.43*Ue*(1-Ue)*(2*Ue-1),u.sweep(Ce.amount,Ce.front)}let Ge=Fe-Ce.drop;if(Ge>=0&&Ge<B&&s.note?.("pull",null,null,.94,.83),Ge>=.314&&Ge-B<.314&&s.note?.("huff",null,null,1.02,.876),Ge>=1.048&&Ge-B<1.048&&s.note?.("close",null,null,1.3,1.22),Ge>=1.23){Ve();return}g.step?.(B,null),s.lens.update(s,B)}function k(){let B=s.curtain,Ce=B.time-B.drop;if(!(Ce<0)){if(B.cloth&&!B.dissolve)try{if(B.cloth.draw(Ce))return}catch{B.cloth.remove(),B.cloth=null}B.dissolve=!0,Ye("dip").style.opacity=String(S(0,.29,Ce)),Ce>=.3&&Ve()}}function P(B){s.end>=0||(U.clear(),re(),x||M(),s.lens.finish(),s.end=0,s.skip=B,u.phase="finishing",u.v=u.turn=0,c=-1,Ye("dip").style.opacity=0,B?(Ye("mow-all").disabled=!0,n.classList.add("skipping")):(n.classList.add("finale"),s.reduced?T():we()),s.reduced?xe():x||g.finish?.())}function me(B=!1){if(!s.settled){if(Le(),s.settled=!0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again",s.skip){le();return}Ye("tea").hidden=!1,B&&fe(F),Ye("announce").textContent=B?"Lawn’s done! Mow again, view work or play the ending.":"Lawn’s done! Mow again or view work.",Ye("final-title").focus({preventScroll:!0})}}function ce(){s.end<0||s.settled||(s.fade=-1,Ye("dip").style.opacity=0,u.sweep(1),s.end=10.8,s.first=!1,g.jump?.(),me())}function j(){s.stopped||!s.settled||F.hidden||(F.hidden=Ye("tea").hidden=!0,s.settled=!1,s.end=$o,M(),we())}function I(){Se(),Le(),ue(!1),U.clear(),f=m(),u.reset(),f=Math.random,Object.assign(s,{clock:0,dt:0,area:0,end:-1,fade:-1,skip:!1,settled:!1,lastMove:0,lastPick:-100,target:null,photo:!1}),s.first=v,c=-1,O=!1,Ye("dip").style.opacity=0,n.classList.remove("finale","skipping"),Ye("tea").hidden=!0,Ye("work").textContent="View work",Ye("mow-all").disabled=!1,Ye("announce").textContent="",o.open&&o.close(),s.lens.update(s,0,!0),g.reset?.(),J(),G.update(!0),x||(T(),pe())}function ee(B,Ce){if(s.settled&&h())return;let Fe=u.picked;if(s.clock+=B,s.dt=B,s.arrival>=0){if(s.arrival===0&&!x&&g.audio?.autoplayIntro?.(),se(),s.arrival<.282&&s.arrival+B>=.282&&s.note?.("sing",u.deck.x,u.deck.z,.823),s.enteringFirst&&s.arrival<1.21)for(let[Ge,Ue,Ie]of[[.588,.692,1.16],[.892,.438,1.02],[1.201,.203,.914]])s.arrival<Ge&&s.arrival+B>=Ge&&s.note?.("bump",u.deck.x,u.deck.z,Ue,Ie);s.arrival+=B,s.enteringFirst&&(s.first=s.arrival>=sn,s.arrival>os-.302&&(Ye("arrival-scene").style.opacity=String(S(os,os-.302,s.arrival)))),s.arrival>=(s.enteringFirst?os:ts)&&ue(!1)}if(s.curtain){N(B);return}if(s.fade>=0){s.fade+=B;let Ge=s.fade;Ye("dip").style.opacity=String(S(0,.245,Ge)*(1-S(.293,.677,Ge))),Ge>=.257&&s.end<10.8&&(u.sweep(1),s.end=10.8,s.first=!1,s.area=0,g.jump?.(),s.note?.("tea",null,null,1,1,.079)),Ge>=.677&&(s.fade=-1,me(!0)),Ge>=.257&&s.lens.update(s,B);return}if(s.end>=0)s.end+=B,u.phase!=="done"&&u.sweep(We(1,s.end/1.2)),s.end>=$o&&(s.first=!1),s.end>=D&&(D=1/0,fe(V)),s.end>=(s.skip?1.21:10.8)&&me(),s.area=0;else{if(Ce&&(s.lastMove=s.clock),s.area=u.step(B,Ce),Fe!==u.picked&&(s.lastPick=s.clock),u.phase==="finishing"){Z(!1);return}!O&&!s.photo&&!x&&u.progress()>.635&&(O=!0,window.frameElement&&parent.Shelf?.dressStage?.())}g.step?.(B,Ce),s.lens.update(s,B)}function Y(B,Ce=!1){Ce&&s.lens.update(s,0,!0),!W&&(g.draw(B,Ce),s.curtain?.ready||G.update(Ce),s.curtain&&k())}function ne(B){if(q=0,!(s.stopped||z||x))try{if(W){if(!s.enteringFirst)return;if(!w.running){n.classList.remove("showing-film"),q=requestAnimationFrame(ne);return}if(w.held)return}let Ce=i?he(1e-5,(B-i)*.001):1/60,Fe=w.advance(We(Ce,.1),W);if(Fe>.31&&s.enteringFirst){let Ue=Fe-.04;s.arrival+=Ue,s.clock+=Ue,Fe=.04}W&&n.classList.toggle("showing-film",w.covered),i=B,(!s.enteringFirst||!s.phone&&s.first&&s.arrival>=7.05&&!w.covered)&&g.calibrate?.(Ce),c>=0&&(c+=Fe,c>=.125&&(s.first=v),Ye("dip").style.opacity=String(s.reduced?0:he(0,1-Math.abs(1-c*8))),c>=.25&&(c=-1));let Ge=Math.ceil(Fe*30);for(let Ue=0;Ue<Ge;Ue++)if(ee(Fe/Ge,U.input(Fe/Ge)),s.stopped)return;if(W&&s.enteringFirst&&w.running&&(w.held||s.arrival>=5.061)){w.hold();return}!w.covered&&(s.fade<0||s.fade>=.257)&&Y(Ce),!s.stopped&&!x&&!q&&(q=requestAnimationFrame(ne))}catch(Ce){ve(Ce)}}function ve(B){z||(s.curtain&&Ve(),z=!0,s.stopped=!0,w.release(),cancelAnimationFrame(q),g?.hush?.(!0),g?.audio?.close(),t(B))}function pe(){z||document.hidden||h()||!!document.querySelector("dialog[open]")?(te=!1,s.stopped=!0,U.clear(),s.enteringFirst&&w.release(),cancelAnimationFrame(q),q=i=0,g.hush?.(!0)):(s.stopped=!1,g.hush?.(!s.sound),!q&&!x&&(q=requestAnimationFrame(ne)))}function de(){let B=innerWidth||1,Ce=innerHeight||1,Fe=getComputedStyle(n),Ge=Math.max(parseFloat(Fe.getPropertyValue("--inner-bottom"))||0,parseFloat(Fe.getPropertyValue("--outer-bottom"))||0);s.lens.size(B,Ce,Ge),g.resize(B,Ce),w.resize(),s.curtain&&s.curtain.time<s.curtain.drop&&ye(s.curtain),x&&Y(0,!0)}function ze(){let B=n.classList.contains("portfolio-open");B&&ue(!1),!B&&b&&s.settled&&I(),b=B,pe()}Ye("pause").onclick=oe,Ye("resume").onclick=()=>o.close(),o.onclose=()=>{pe(),T()},Ye("quality").value=s.quality,Ye("quality").onchange=B=>{s.quality=B.target.value,Go.set("quality",s.quality),g.quality?.(),de()},Ye("steady").onchange=B=>{s.steady=B.target.checked,Go.set("steady",s.steady?"on":"off"),s.steady&&v&&(v=s.first=!1,c=-1,Ye("dip").style.opacity=0),J(),u.phase==="ready"&&g.action?.reset(),s.lens.update(s,0,!0),Y(0)},Ye("blade").onchange=B=>{u.blade=B.target.checked,G.update(!0)},Q.querySelector("span").textContent=(s.phone?"Tap":"Click")+" for sound",Q.onpointerdown=B=>{B.isPrimary&&B.button===0&&(X=Q.getAttribute("aria-pressed")==="true"||Q.hasAttribute("aria-busy"))},Q.onpointercancel=()=>{X=null},Q.onclick=B=>{let Ce=g.audio,Fe=B.detail&&X!==null?X:Ce?.audible||te&&Ce?.context?.state==="running";X=null,te=!Fe,Fe||!s.sound?_():Ce?.enable(),se()},Ye("skip-intro").onclick=re,V.onclick=()=>{!V.hidden&&!s.stopped&&ce()},F.onclick=j,Ye("replay-intro").onclick=()=>{s.reduced||(I(),ue(!0),s.lens.update(s,0,!0))},Ye("autoplay-intro").checked=s.intro,Ye("autoplay-intro").onchange=B=>{s.intro=B.target.checked,Go.set("intro",s.intro?"on":"off")},Ye("audio").setAttribute("aria-pressed",String(s.sound)),Ye("audio").onclick=_,Ye("view").onclick=Ye("person").onclick=E,Ye("name").onclick=B=>{B.preventDefault(),le()},Ye("workbtn").onclick=Ye("view-work").onclick=le,Ye("work").onclick=()=>n.classList.toggle("portfolio-open"),Ye("mow-all").onclick=()=>Z(!0),Ye("again").onclick=Ye("restart").onclick=()=>{x=!1,I()};let Ke=new MutationObserver(ze);if(Ke.observe(n,{attributes:!0,attributeFilter:["class"]}),window.frameElement&&Ke.observe(window.frameElement,{attributes:!0,attributeFilter:["inert"]}),new MutationObserver(pe).observe(n,{attributes:!0,subtree:!0,attributeFilter:["open"]}),p.addEventListener("change",()=>{s.reduced=p.matches,s.reduced&&(re(),s.curtain?Ve():s.end>=0&&xe())}),window.addEventListener("resize",de),document.addEventListener("visibilitychange",pe),window.addEventListener("pagehide",B=>{g.hush?.(!0),U.clear(),w.release(),!B.persisted&&window.parent!==window&&parent.felt===window.felt&&delete parent.felt}),window.addEventListener("pageshow",pe),s.phone&&s.quality==="high"&&(s.first=v),de(),I(),L()?ue(!0):w.release(),W){s.lens.update(s,0,!0);try{let B=await R;if(z)return;B.resize(innerWidth,innerHeight),await g.rehearse(B,()=>B.draw(0,!0)),g=B}catch(B){ve(B);return}if(z)return;W=!1,g.resize(innerWidth,innerHeight),w.resume(),n.classList.remove("showing-film"),n.classList.toggle("opening",s.arrival>=0),i=0}Y(0,!0),e.dataset.ready="1",n.classList.remove("preparing");let Oe=Ye("garden-loading").querySelector("canvas");Oe&&setTimeout(()=>Oe.remove(),350),!a.has("studio")&&window.frameElement&&w.afterRelease(()=>parent.Shelf?.warmStage?.());function Te(B=!0){x=B,B?(w.release(),cancelAnimationFrame(q),q=i=0,g.hush?.(!0)):(s.photo=!1,pe())}function je(B,Ce=null){if(!(B>0))return Y(0),u.progress();let Fe=Math.max(1,Math.ceil(B*60));for(let Ge=0;Ge<Fe;Ge++)ee(B/Fe,typeof Ce=="function"?Ce(u,Ge*B/Fe):Ce);return h()||Y(B),u.progress()}function Xe(B="start",Ce=10.8){if(Te(),v=B==="arrival"&&l,I(),s.photo=!0,B==="arrival"){ue(!0),Y(0,!0);return}if(B==="start"){Y(0,!0);return}let Fe=(et,Ze,ke)=>{u.angle=ke,u.x=et,u.z=Ze,u.deck={x:et+K(ke),z:Ze+$(ke)}},Ge=s.lens.camera.aspect,Ue=Ge<.954?.685:2.165+.46*S(.978,1.162,Ge)*(1-S(1.249,1.583,Ge));if(u.daisies=[{x:-3.05,z:-1.032,picked:!1,age:3},{x:-1.51,z:.92,picked:!1,age:3},{x:B==="mid"?Ue:Ge<.75?.701:2.957,z:B==="mid"?Ge<.954?2.099:1.035:Ge<.75?1.493:.051,picked:!1,age:3}],B==="back"&&(u.daisies[2]=Ge>=.84?{x:2.255,z:-2.44,picked:!1,age:3}:{x:1.713,z:-.993,picked:!1,age:3}),B==="first"){let et=s.lens.camera.aspect,Ze=S(1.021,1.681,et);u.daisies[2]=et<.84?{x:.516,z:.229,picked:!1,age:3}:{x:.028+We(2.836,(.624+.107*Ze)*et),z:.747-2.612*Ze,picked:!1,age:3}}let Ie={go:1,turn:0};u.phase="mowing";function at(et,Ze,ke=305){let Be=Ze?Pe:0;Fe(et+1,Ze?3.26:-3.26,1.5*Pe),u.v=0;for(let qe=0;qe<56;qe++)ee(1/60,{go:0,turn:Ze?-1:1});if(u.angle=Be,u.turn=0,B==="back"&&!Ze&&et>0&&Ge>=.84)for(let qe=0;qe<3;qe++)ee(1/60,null);for(let qe=0;qe<ke;qe++)ee(1/60,Ie)}if(B==="mid"&&Ge>=1.566){let et=function(qe){for(let Me=1;Me<=63;Me++){let Re=We(Me,63-Me,13)/13;ee(1/60,{go:0,turn:qe*Re*.6*Pe/1.9})}},Ze=function(qe,Me=1){for(let Re=0;Re<qe;Re++)ee(1/60,{go:Me,turn:0})};u.daisies[0]={x:-2.735,z:2.611,picked:!1,age:3},u.daisies[1]={x:-2.02,z:-2.797,picked:!1,age:3},u.daisies[2]={x:2.123,z:.5903,picked:!1,age:3},Fe(-2.046,3.27,1.5*Pe),et(-1);let ke=-1;for(let[qe,Me]of[[.794,21],[.95,44],[.965,45],[.961,45]])Ze(305),et(ke),Ze(Me,qe),Ze(13,0),et(ke),ke=-ke;let Be=(qe,Me)=>qe>0&&qe<Me?K(qe*Pe/Me):0;Ze(25);for(let qe=1;qe<=136;qe++){let Me=.792*(Be(qe,35)-Be(qe-61,35))-.17*(Be(qe-95,13)-Be(qe-111,13)),Re=(qe>61&&qe<=117?.273:1)*Math.sqrt(1-Me*Me);ee(1/60,{go:Re,turn:Me})}}else{at(-3.06,!0),at(-2.295,!1),at(-1.53,!0),at(-.751,!1);let et=B==="back"||B==="turn",Ze=Ge>=(B==="mid"?.954:.84);if(at(.028,!0,et?300:B==="mid"?Ze?114:93:B==="first"&&Ze?117:81),B==="mid"&&!Ze)for(let qe=0;qe<15;qe++)ee(1/60,{go:Math.sqrt(1- -.708*-.708),turn:-.708});et&&at(.769,!1,B==="turn"?4:Ze?124:129)}B==="first"&&(v=s.first=!0),(B==="end"||B==="thread"||B==="finish")&&(P(!1),je(B==="thread"?7.53:Ce),Te()),g.mark?.(B),J(),Y(0,B!=="mid"&&B!=="back"&&B!=="turn")}let De={rules:u,play:je,show:Xe,freeze:Te,reset:I,render:()=>Y(0,!0),g:s,world:g};window.felt=De,window.parent!==window&&parent.Shelf&&(parent.felt=De),pe()}export{Cd as boot};

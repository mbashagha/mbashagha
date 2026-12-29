// Mo the lawn! / Felt. Generated from main.js by tools/pack.mjs.
var ea=[[.528,-.948,.954,.156,-.179,[3,25,36,66,148,159,211,268,481]],[.718,-.483,1.057,.149,-.367,[4097,5590,8591,5444,41,3416,9452,7930,3634]],[.92,-.229,1.528,.143,-.422,[8900,3646,6e3,6149,3290,3941,8685,5392,1035]],[1.134,.586,1.732,.132,-.49,[7564,6364,198,7744,4810,7214,1398,3361,4662]],[1.396,.645,1.938,.129,-.641,[4275,3671,8535,5571,4918,3227,9053,7705,7221]],[1.578,.053,1.847,.142,-.713,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1.961,-.127,1.536,.144,-.922,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1/0,.094,2.041,.147,-.653,[4,39,31,3671,8535,4275,2696,2225,7221]]].map(([t,e,o,s,r,i],p)=>({upTo:t,x:e,z:o,y:s,yaw:r,seeds:i,index:p}));function bs(t){for(let e of ea)if(t<e.upTo)return e;return ea[ea.length-1]}var Ha=[[[.734,-1.343],[-1.104,.775,.37,.495,-.2],[.299,.634,.323,.546,.125]],[[.59,-1.109],[-1.278,.724,.356,.512,-.061],[.3,.634,.332,.548,.096]],[[.715,-1.052],[-1.551,.816,.359,.453,.118],[.478,.634,.362,.412,-.089]],[[.769,-1.118],[-1.513,.634,.38,.501,.169],[-1.143,.634,.356,.432,-.094]],[[.912,-.827],[-1.212,.634,.325,.501,-.196],[-1.188,.634,.38,.531,-.139]],[[1.086,-1.567],[-1.976,1.103,.38,.501,.287],[-1.52,.873,.349,.474,.144]],[[1.283,-1.108],[-2.145,1.071,.38,.471,.287],[-1.753,.767,.354,.468,.173]],[[1.274,-.784],[-1.759,.739,.35,.489,-.218],[-.318,.656,.349,.456,.182]]];var{sin:K,cos:$,abs:ze,max:me,min:Te,sqrt:Mt,atan2:ct,hypot:He,PI:Ce,exp:Jt,pow:cl,floor:Be,round:Qt}=Math,Ie=Ce*2,eo=Ce/180,ie=(t,e=0,o=1)=>Te(o,me(e,t)),we=(t,e,o)=>t+(e-t)*o,go=(t,e,o,s)=>e+(t-e)*Jt(-o*s),Ae=t=>ct(K(t),$(t)),Ni=t=>t*t*(3-2*t),S=(t,e,o)=>Ni(ie((o-t)/(e-t))),Je=(t,e,o,s,r)=>S(t,e,r)*(1-S(o,s,r));function ut(t=42){let e=t|0;return(o=0,s=1)=>(e=Math.imul(e,1664525)+1013904223>>>0,we(o,s,e/4294967296))}var Lt=class{constructor(e=0){this.reset(e)}reset(e){this.x=e,this.v=0}to(e,o,s){let r=this.x-e,i=this.v+o*r,p=Jt(-o*s);return this.v=(this.v-i*o*s)*p,this.x=e+(r+i*s)*p,this.x}},qn=.473,to=6.8,Yt=7.1,Ht=to*.5,Rt=Yt*.5,En=t=>ie(t,-Ht+.28,Ht-.28),Qn=t=>ie(t,-Rt+.28,Rt-.28),Ye=t=>document.getElementById(t),Go={get(t,e){try{return localStorage.getItem("mo:felt:"+t)??e}catch{return e}},set(t,e){try{localStorage.setItem("mo:felt:"+t,e)}catch{}}};var _n=3.684,$n=8.25,nn=6.72,sn=t=>t.enteringFirst?S(5.35,8.14,t.arrival):t.first?1:0,Ya=(t,e=!1)=>e?S(5.29,8.12,t):S(1.28,_n,t),an=t=>t<=2/3?0:t<=9/7?.45:1;function Ua(t,e,o,s,r){if(t.enteringFirst)return Gi(t,e,o,s,r);let i=t.arrival,{x:p,z:f}=t.s.deck,u=ie((t.lens.camera.aspect-.75)*2),c=(H,V)=>we(H,V,u),x=S(-.268/3.649,1,i/_n),d=S(.314,c(1.776,1.676),i),a=S(.087,c(2.936,2.536),i),n=S(.594,_n,i),l=ct(e.x-p,e.z-f),w=He(e.x-p,e.z-f),b=He(e.x-o.x,e.z-o.z),h=e.y-o.y,m=ct(e.x-o.x,e.z-o.z)-l,v=we(c(1.661,1.926),l,n)-c(1.482,1.761)*(x-n),k=we(c(.891,.979),w,n)+.526*(x-n)+c(1.795,.585)*(d-n),N=we(c(.452,.484),e.y,n)+c(.944,.659)*(a-n);e.set(p+k*K(v),N,f+k*$(v));let P=S(.289,c(1.655,1.981),i),z=e.x-p+c(.262,.214)*P,y=e.z-f-c(.503,.283)*P,O=He(z,y),U=we(O,b,r),g=we(ct(z,y),v+m,r),C=we((N-c(.42,.38)-c(.39,.361)*P)/O,h/b,r);o.set(e.x-U*K(g),e.y-U*C,e.z-U*$(g));let R=1-S(.457,2.637,i),X=He(k,N-.443),L=He(e.x-p+.39,e.y-1.129,e.z-f-.814);return t.focus=we(we(L,e.distanceTo(o),r*.367),X,R),we(c(56.1,43.26)+c(7.81,4.25)*a,s,r)}function Gi(t,e,o,s,r){let i=t.arrival,{x:p,z:f}=t.s.deck,u=t.lens.camera.aspect,c=an(u),x=(xe,j)=>we(xe,j,c),d=xe=>Math.tan(xe*Ce/360),a=xe=>Math.atan(xe)*360/Ce,n=Math.atan2(e.y-o.y,He(e.x-o.x,e.z-o.z)),l=t.lens.chest.shift,w=He(e.x-p,e.z-f),b=e.y,h=S(1.62,3.78,i),m=S(1.73,3.8,i),v=S(0,1.95,i),k=S(5.12,8.167,i),N=1-k,P=we(S(5.28,6.855,i),S(5.413,7.836,i),S(.99,1.866,u)),z=x(1.991,2.249),y=x(.694,.77),O=x(1.155,1.152),U=x(-.215,-.306),g=x(.991,.734)+.167*(c===.45?1:0),C=x(1.967,1.932)-.047*v,R=x(.925,1.004)+.032*v,X=(c===0?.498:.581)+.014*v,L=we(R*K(C),z,h)*N,H=w*w-y*y,V=.879*z*z/H,J=we(R*$(C),Math.sqrt(y*y+H*(1-N*N)**V),h),Y=we(we(X,O,m),b,k);e.set(p+L,Y,f+J);let G=U*h,se=g*h,ce=He(L-G,J-se),ae=ct(z-U,y-g)-ct(z,y),B=h<1?ct(L-G,J-se):ct(L,J)+ae*(1-S(5.142,6.695,i)),le=we(x(.415,.388),.927,m),be=h<1?Math.atan2(Y-le,ce):Math.atan2(O-.927,He(z-U,y-g)),ne=n-Math.atan(l*d(s)),E=we(be,ne,S(5.883,7.986,i)),I=Math.hypot(L,J,b-.536),D=d(s)*Math.hypot(w,b-.536),ee=a(D/I),_=we(x(46.18,38.115),x(41.66,29.92),h),te=u>15/7&&u<=2.4?15/7/u:1,ye=we(te===1?_:a(d(_)*te),ee,P),ke=Math.tan(E+Math.atan(l*r*d(ye)));o.set(e.x-3.4*K(B),e.y-3.4*ke,e.z-3.4*$(B));let ge=1-S(5.159,5.697,i),Oe=He(L,J,Y-.527)-.044*ge,Ze=He(L+.276,J-.875,Y-1.121)-.113*ge;return t.focus=we(we(Oe,Ze,S(1.884,3.37,i)),t.lens.chest.focus,S(5.283,7.094,i)),ye}function Ba(t,e){let o=()=>an(innerWidth/innerHeight),s=()=>!t.reduced&&!navigator.connection?.saveData&&innerWidth<=2.4*innerHeight,r=null;function i(){let n=r;if(!n)return;r=null;let{video:l,url:w}=n;n.request.abort(),l.onloadedmetadata=l.onloadeddata=l.onerror=null,l.pause(),l.removeAttribute("src"),l.remove(),l.load(),w&&URL.revokeObjectURL(w),n.after?.()}function p(n){let l=n.video;if(!(n!==r||!n.started||n.playing||l.readyState<1||document.hidden)){if(t.arrival>1.43){i();return}n.playing=!0;try{t.arrival>.148&&l.seekable.length&&l.seekable.end(0)>t.arrival+.082&&(l.currentTime=t.arrival+.063),l.play().then(()=>{n.running=!0},n.cancel)}catch{n.cancel()}}}function f(){if(!s()||r)return;let n=document.createElement("video");if(!n.canPlayType("video/mp4"))return;let l=o(),w=l===0?"tall":l===1?"wide":"square",b=new AbortController,h=r={video:n,crop:l,request:b,cover:!1,wait:0,since:null};h.cancel=()=>{r===h&&i()},n.playsInline=n.muted=n.defaultMuted=!0,n.disablePictureInPicture=n.disableRemotePlayback=!0,n.setAttribute("aria-hidden","true"),n.style.cssText="transition:none;opacity:0;pointer-events:none",n.preload="auto",n.onloadedmetadata=n.onloadeddata=()=>p(h);let m="./overture/"+w+".mp4?v=2611a0c4397";n.onerror=()=>{if(r===h){if(h.playing||t.arrival>.36){i();return}n.onerror=h.cancel,fetch(m,{signal:b.signal,priority:"low"}).then(v=>v.ok?v.blob():null).then(v=>{if(r===h){if(!v?.size){i();return}h.url=URL.createObjectURL(v.type==="video/mp4"?v:v.slice(0,v.size,"video/mp4")),n.src=h.url,n.load()}}).catch(h.cancel)}},e.prepend(n),n.src=m,n.load(),n.requestVideoFrameCallback?.(()=>p(h))}function u(){c(),f(),r&&(r.started=!0,p(r))}function c(){r&&(r.crop!==o()||!s())&&i()}function x(n,l=!1){let w=r;if(!w||!w.started)return n;let b=w.video,h=t.arrival;if(!w.recued&&w.running&&w.since===null&&h<.12&&b.currentTime-h>.186&&b.seekable.length&&b.seekable.start(0)<=h&&b.seekable.end(0)>h+.08){w.recued=!0;try{b.currentTime=h,w.seekUntil=performance.now()+307}catch{}}if(b.seeking&&w.seekUntil>performance.now())return 0;if(l&&w.cover&&(b.paused||b.ended||b.readyState<2||b.seeking||b.currentTime>=5.667))return d(),b.seeking?0:me(0,b.currentTime-h);if(!w.running||b.seeking||b.readyState<2)return(w.since!==null||h>1.58)&&i(),n;let m=b.currentTime;if(w.since===null){if(h>1.59)return i(),n;let N=m-h-n;if(Math.abs(N)>.014)return Math.abs(N)>.29?(i(),n):Te(1.21*n,me(.561*n,n+.31*N));w.since=h<.056?-.24:h}if(w.wait=m>h+1e-4?0:w.wait+n,w.wait>.14&&l&&w.cover)return d(),0;if(w.wait>.14||b.paused||b.ended||m>=5.667)return i(),m>=5.667&&m-h>.31?m-h:n;if(!w.join&&!l&&m>.5&&m<5.22){let N=b.buffered;N.length===1&&N.start(0)<=m&&N.end(0)<m+.25&&(w.join=m)}if(w.join&&m>=w.join+.15)return i(),me(0,m-h);let v=w.join?S(w.join+.15,w.join,m):S(5.635,5.25,m),k=S(w.since,w.since+.15,m)*(l?1:v);return b.style.opacity=String(k*(.997+5e-4*m)),w.cover=k===1&&(l||m<4.93),me(0,m-h)}function d(){!r?.running||r.held||(r.held=!0,r.video.pause())}function a(){let n=r;if(n?.held){if(n.video.ended||n.video.currentTime>=5.667||n.video.readyState<2){i();return}n.held=!1,n.wait=0,n.video.play().catch(n.cancel)}}return{prepare:f,begin:u,resize:c,release:i,advance:x,hold:d,resume:a,afterRelease(n){r?r.after=n:n()},get buffered(){let n=r?.video;return!n||n.readyState<2?!1:n.readyState===4||n.buffered.length>0&&n.buffered.end(0)>3},get held(){return!!r?.held},get running(){return!!r?.running},get covered(){return!!r?.cover}}}import*as qo from"../vendor/three.module.min.js";var zn=[.108,.467,0],es=[.121,.293,.006],rn=[.13,.097,0],Eo=[.154,.797,.007],ts=[.222,.641,.019],ln=[.246,.516,.042],gs=[.126,.7,.28],Ia=[.158,.7,.28],ws=[0,.885,0],ot={root:0,hips:1,body:2,head:3,browL:7,browR:8,waves:[[4,15],[5,6],[12,30]],bead:9,lid:10,grin:11,neck:13,lipMid:14,crown:15,cable:27,deck:30,motor:31,box:32,handle:33,stars:[38,39,40],lip:40,jaw:41,yarn:41,feet:[34,35,36,37],mug:42,tea:43,handThread:44},wo=t=>{let e=t<0?16:23;return{thigh:e,shin:e+1,hem:e+2,shoe:e+3,arm:e+4,fore:e+5,hand:e+6,yoke:t<0?33:43,cuffPin:t<0?31:32,relaxed:t<0?45:44}},qs=[.224,.261,.295,.33,.38],zs=t=>t<0?[17,34,35,36,16]:[24,37,38,39,23];var ta=.247,oa=.288,Wt={front:ta,back:oa,radius:(ta+oa)*.5,offset:(oa-ta)*.5},na=[-1,1].flatMap(t=>[-1,1].map(e=>[t*.283,.12,1+(e>0?Wt.front:-Wt.back)])),os=t=>[-.237,.215,.922+t*.078];function Aa(t,e){let[o,s,r]=os(t),i=e*Math.PI/5,p=e%2?.013:.026,f=p*Math.cos(i),u=p*Math.sin(i);return[o+f,s+.154*f-.0024*Math.cos(i*2),r+u]}var je=(...t)=>new qo.Vector3(...t),xt=(t,e=1)=>je(t[0]*e,t[1],t[2]),To=()=>new qo.Matrix4,$e=(t=0,e=0,o=0)=>new qo.Quaternion().setFromEuler(new qo.Euler(t,e,o,"YXZ")),mt=(t,e,o,s=je(1,1,1))=>To().compose(e,o,s).multiply(To().makeTranslation(-t.x,-t.y,-t.z)),Dt=(t,e)=>mt(t,t,e),Nt=To().makeScale(0,0,0);function sa(t,e,o=!1,s=!1,r=!1){let i=t.bones;for(let p of i)p.identity();for(let p of e.bones)p.identity();i[ot.lid].copy(Nt),i[ot.lip].copy(Nt),i[ot.jaw].copy(Nt),i[ot.mug].copy(Nt);for(let p of ot.stars)e.bones[p].copy(Nt);for(let p of[-1,1]){let f=wo(p);if(i[f.relaxed].copy(o?Nt:To()),o||i[f.hand].copy(Nt),s||r){let c=p<0?.173:-.193,x=-p*.32,d=xt(zn,p),a=xt(es,p),n=xt(rn,p),l=xt(rn,p);l.z+=c,l.y+=p<0?.025:.064;let w=d.clone().lerp(l,.48).add(je(0,.012,.032));i[f.thigh].copy(Zo(d,a,d,w)),i[f.shin].copy(Zo(a,n,w,l)),i[f.shoe].copy(mt(n,l,$e(-x,0,0))),i[f.hem].copy(i[f.shin]),Qa(i,p)}if(!o||o==="drive")continue;let u=xt(Eo,p);if(ra(t,p,u,xt(gs,p).add(je(0,s?.047:0,s?.094:0)),$e(-Ce/2),.04),s){i[f.hand].copy(Nt),p<0&&i[ot.mug].copy(Nt);let c=xt(ln,p),x=c.clone().applyMatrix4(i[f.cuffPin]);i[f.relaxed].copy(mt(c,x,$e(-1.69,0,0))),i[f.cuffPin].copy(i[f.relaxed])}}}function Zo(t,e,o,s,r=0){let i=e.clone().sub(t),p=s.clone().sub(o),f=p.length()/i.length(),u=i.normalize(),c=p.normalize(),x=$e(0,r),d=new qo.Quaternion().setFromUnitVectors(u.clone().applyQuaternion(x),c).multiply(x),a=new qo.Quaternion().setFromUnitVectors(je(0,1,0),u),n=mt(t,o,d),l=Dt(t,a);return n.multiply(l).multiply(mt(t,t,$e(),je(1,f,1))).multiply(l.clone().invert())}function Ea(t,e,o,s,r,i,p,f,u){let c=zs(e),x=xt(zn,e),d=xt(rn,e),a=x.clone().sub(d).normalize(),n=s.clone().lerp(o,.5),l=s.distanceTo(o),w=me(1e-4,Te(.212*l,p*.576)),b=2*ct(2*w,l),h=.5*l/K(b),m=h*b*2,v=je(),k=new qo.Quaternion,N=k.clone(),P=je(),z=je(1,m/(x.y-d.y),1);for(let y=0;y<c.length;y++){let O=(qs[y]-d.y)/(x.y-d.y),U=(2*O-1)*b,g=$(U),C=K(U),R=n.clone().addScaledVector(r,-h*C).addScaledVector(i,h*(g-$(b))),X=v.copy(r).multiplyScalar(-g).addScaledVector(i,-C),L=.295*S(.292,.774,O)*S(.889,.478,X.y);X.y+=L*(1-X.y),X.x*=1-L,X.z*=1-L,X.normalize(),k.setFromAxisAngle(P.set(0,1,0),we(u,f,O+L*(1-O)*.85)),N.setFromUnitVectors(P.copy(a).applyQuaternion(k),X).multiply(k),t[c[y]].copy(mt(P.copy(d).lerp(x,O),R,N,z))}}function Qa(t,e){let o=zs(e),s=t[o[0]].elements,r=t[o[4]].elements;for(let i=1;i<o.length-1;i++){let p=S(.225,.357,qs[i]),f=t[o[i]].elements;for(let u=0;u<16;u++)f[u]=we(s[u],r[u],p)}}function aa(t,e,o,s,r,i,p=1){let f=wo(e),u=xt(Eo,e),c=xt(ts,e),x=xt(ln,e),d=s.clone().sub(o),a=r.clone().sub(s),n=d.clone().normalize(),l=a.clone().normalize(),w=je(0,-1,0).applyQuaternion(i),b=n.clone().lerp(l,.59).normalize(),h=$e().setFromUnitVectors(w,b).multiply(i),m=$e().setFromUnitVectors(b,n).multiply(h);function v(O,U,g,C,R,X,L){let H=R.clone().applyQuaternion(C).multiplyScalar(L),V=O.makeRotationFromQuaternion(C).scale(je(L,L,L)).elements,J=X.sub(H);V[4]+=J.x/R.y,V[5]+=J.y/R.y,V[6]+=J.z/R.y;let Y=U.clone().applyMatrix4(O);V[12]=g.x-Y.x,V[13]=g.y-Y.y,V[14]=g.z-Y.z}let k=x.clone().sub(c),N=k.clone().applyQuaternion(i),P=t[f.fore];v(P,c,s,h,k,N.lerp(a,.38),p);let y=u.clone().applyMatrix4(P).sub(s).addScaledVector(n,-.35*d.length()).addScaledVector(l,.35*d.length());v(t[f.yoke],u,o,m,u.clone().sub(c),y,p)}function ra(t,e,o,s,r,i,p=.073,f=0,u=0){let c=t.bones,x=wo(e),d=xt(Eo,e),a=xt(ts,e),n=xt(ln,e),l=je(0,-.071,-.016),w=s.clone().sub(l.applyQuaternion(r));c[x.hand].copy(mt(n,w,r)),c[x.cuffPin].copy(c[x.hand]),e<0&&c[ot.mug].copy(c[x.hand]);let b=w.clone().sub(o),h=b.length();b.normalize();let m=je(e*i,-.067+f*(.026-.004*u),-.014);m.addScaledVector(b,-m.dot(b)).normalize();let v=.16,k=.132,N=ie((v*v-k*k+h*h)/(2*h),.04,h*.526),P=ie(Math.sqrt(me(0,v*v-N*N)),.012,p+f*.022*S(.247,.159,h)),z=o.clone().addScaledVector(b,N-.002*f).addScaledVector(m,P);if(c[x.arm].copy(Zo(d,a,o,z)),aa(c,e,o,z,w,r,1+.045*f),f){let y=1+.062*f;c[x.arm].multiply(mt(d,d,$e(),je(y,1,y)))}}import*as no from"../vendor/three.module.min.js";import*as zo from"../vendor/three.module.min.js";var Sn=[],Qo=[];function $a(t){return import("./decode.js?v=7919e9f2fe4").then(({comb:e})=>e(t))}function ia(t){if(t.current||!Sn.length)return;let e=t.current=Sn.shift();t.thread.postMessage(e.args)}function er(t){for(let o=0;o<t;o++){let s;try{s=new Worker(new URL("./decode.js?v=7919e9f2fe4",import.meta.url),{type:"module"})}catch{break}let r={thread:s,current:null};Qo.push(r),s.onmessage=({data:i})=>{let{resolve:p,reject:f}=r.current;i.error?f(Error(i.error)):p(i),r.current=null,ia(r)},s.onerror=i=>{i.preventDefault(),s.terminate();let p=Qo.indexOf(r);if(!(p<0))if(Qo.splice(p,1),r.current&&Sn.unshift(r.current),Qo.length)for(let f of Qo)ia(f);else for(let f of Sn.splice(0))f.resolve($a(f.args))}}function e(){for(let o of Qo.splice(0))o.thread.terminate();Sn.length=0}return e}var kn=(t,e=3,o=!1)=>new zo.BufferAttribute(t,e,o);function _a({position:t,directions:e,skin:o,dye:s,detail:r}){return{position:kn(t),normal:kn(e,4,!0),skin:kn(o,4),dye:kn(s,4,!0),detail:kn(r,4)}}function Pi(t){return Qo.length?new Promise((e,o)=>{Sn.push({args:t,resolve:e,reject:o});for(let s of Qo)ia(s)}):$a(t)}async function Vo(t,e=841,o=1,s=1,r=1,i={}){let p=await fetch(new URL("./wool/"+t+".bin",import.meta.url));if(!p.ok)throw Error("Missing wool pattern "+t);let f={name:t,seed:e,amount:o,scale:s,portion:r,meshes:i,source:await p.arrayBuffer()},u=await Pi(f),c=_a(u),x=new zo.Box3().setFromArray(u.box),d=new zo.Box3().setFromArray(u.ends.box);function a(l,w=0,b=c){let h=w?new zo.InstancedBufferGeometry:new zo.BufferGeometry;return Object.assign(h.attributes,b),h.boundingBox=b===c?x:d,h.boundingSphere=h.boundingBox.getBoundingSphere(new zo.Sphere),h.setIndex(kn(l,1)),w&&(h.instanceCount=w),h}let n=a(u.ends.index,0,_a(u.ends));return n.userData.full=u.ends.total??n.index.count,r<1&&n.setDrawRange(0,2*Math.floor(n.userData.full*.5*r)),{plain:a(u.index),plush:u.fur?a(u.fur,9):null,caster:u.shadow?a(u.shadow):null,garden:u.garden?a(u.garden):null,silver:u.silver?a(u.silver):null,ends:n}}import*as nt from"../vendor/three.module.min.js";var Tt=t=>({value:t});function tr(t,e,o=!1){let s=new nt.TextureLoader,r=[],[i,p,f,u,c,x,d]=["card.jpg","floss.jpg","pressed.jpg","canopy.webp","tow.jpg","skein.jpg",...o?[]:["down.jpg"]].map(X=>{let L;return r.push(new Promise((H,V)=>{L=s.load(new URL("./wool/"+X,import.meta.url).href,H,void 0,V)})),L}),a=Promise.all(r);d&&(d.wrapS=d.wrapT=nt.RepeatWrapping,d.anisotropy=2),c.wrapS=c.wrapT=nt.RepeatWrapping,c.anisotropy=2,u.wrapS=u.wrapT=nt.RepeatWrapping,x.wrapS=x.wrapT=nt.RepeatWrapping,x.anisotropy=2,f.wrapS=f.wrapT=nt.RepeatWrapping,f.anisotropy=o?3:1,p.wrapS=p.wrapT=nt.RepeatWrapping,p.anisotropy=o?2:1,i.wrapS=i.wrapT=nt.RepeatWrapping,i.anisotropy=o?3:1;let n=ut(31991),l=new nt.DataTexture(Uint8Array.from({length:256*256},()=>n(0,256)),256,256,nt.RedFormat);l.wrapS=l.wrapT=nt.RepeatWrapping,l.magFilter=nt.NearestFilter,l.minFilter=nt.NearestFilter,l.needsUpdate=!0;let w=new nt.Scene,b=new nt.Scene,h=new nt.Scene,m=new nt.OrthographicCamera(-1,1,1,-1,.1,40),v=new nt.DepthTexture(1024,1024,nt.UnsignedIntType);v.compareFunction=nt.LessEqualCompare,v.minFilter=v.magFilter=nt.LinearFilter;let k=new nt.WebGLRenderTarget(1024,1024,{format:nt.RedFormat,depthTexture:v,generateMipmaps:!1}),N=new nt.DepthTexture(1,1,nt.UnsignedIntType);N.compareFunction=nt.LessEqualCompare,N.minFilter=N.magFilter=nt.LinearFilter;let P=new nt.WebGLRenderTarget(1,1,{format:nt.RedFormat,depthTexture:N,generateMipmaps:!1}),z=new nt.Matrix4,y=!1;function O(){if(t.phone)return e.copyTextureToTexture(P.depthTexture,v);let{state:X,properties:L}=e,H=L?.get?.(P)?.__webglFramebuffer,V=L?.get?.(k)?.__webglFramebuffer;if(nt.REVISION!=="170"||!H||!V||!X?.bindFramebuffer)return e.copyTextureToTexture(P.depthTexture,v);let J=e.getContext(),{width:Y,height:G}=k;X.bindFramebuffer(J.READ_FRAMEBUFFER,H),X.bindFramebuffer(J.DRAW_FRAMEBUFFER,V);try{J.blitFramebuffer(0,0,Y,G,0,0,Y,G,J.DEPTH_BUFFER_BIT,J.NEAREST)}finally{X.bindFramebuffer(J.READ_FRAMEBUFFER,null),X.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}}let U=new nt.Vector3(-.54,.89,.74).normalize(),g={uReveal:Tt(!1),uGust:Tt(0),uCanopy:Tt(u),uCloth:Tt(i),uTow:Tt(c),uPress:Tt(f),uWeft:Tt(x),uDown:Tt(d||x),uNap:Tt(p),uFlecks:Tt(l),uSun:Tt(U),uDepth:Tt(v),uKey:Tt(new nt.Matrix4),uBlur:Tt(.0023),uBias:Tt(12e-5),uSunSize:Tt(1),uDusk:Tt(0),uLate:Tt(0),uStudio:Tt(1),uClock:Tt(0),uBrush:Tt([new nt.Vector3(50,50,50),new nt.Vector3(50,50,50)]),uPads:Tt(Array.from({length:4},()=>new nt.Vector3(50,50,50))),uPaw:Tt(new nt.Vector3(50,50,0)),uDent:Tt(new nt.Vector4(0,0,0,0)),uSatin:Tt(new nt.Vector4(0,0,0,0)),uFleece:Tt(t.phone?5:9)};function C(X,L,H=!0){m.left=m.bottom=-L*.5,m.right=m.top=L*.5,m.position.copy(X).addScaledVector(U,19),m.lookAt(X),m.updateProjectionMatrix(),m.updateMatrixWorld(),g.uKey.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),g.uBlur.value=(H?.023:.0172)/L,g.uSunSize.value=L,g.uBias.value=H?31e-5:77e-6,h.children.length>0&&((k.width!==P.width||!y||!z.equals(g.uKey.value))&&(P.setSize(k.width,k.height),e.setRenderTarget(P),e.render(h,m),e.setRenderTarget(null),z.copy(g.uKey.value),y=!0),e.initRenderTarget(k),O(),e.autoClear=!1),e.setRenderTarget(k),e.render(b,m),e.autoClear=!0,e.setRenderTarget(null)}function R(X){e.compile(new nt.Mesh(void 0,X),m,w)}return{scene:w,casters:b,scenery:h,baked:P,uniforms:g,sun:U,key:m,shadow:k,map:C,prepare:R,loaded:a}}var Kn=`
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
`,la=`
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
${Kn}
const vec2 disc[12]=vec2[12](
 vec2(.11,.07),vec2(-.26,.31),vec2(.46,-.29),vec2(.12,.68),
 vec2(-.76,-.39),vec2(.74,.37),vec2(-.61,.71),vec2(-.17,-.79),
 vec2(-.9,.12),vec2(.84,-.48),vec2(-.34,-.18),vec2(.27,-.89));
${la}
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
`,Wn=`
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
`,ks=`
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
`,Ss=`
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
`;var ca=`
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
  ${la}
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
`,ua=`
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
}`;async function ko(t,e,{seed:o=8888,lint:s=1,fibreScale:r=1,fur:i=!1,shared:p=null}={}){let f=Array.from({length:46},()=>new no.Matrix4),u=new no.Group,c=new no.Group;e.scene.add(u),e.casters.add(c);let x={...e.uniforms,uBones:{value:f},uOnlyArms:{value:0},uAside:{value:0},uSettle:{value:0},uFinder:{value:new no.Vector4(0,0,0,0)},uCount:{value:0},uRoves:{value:i},uMachine:{value:t==="push"},uBodyNap:{value:1},uLoft:{value:1}},d=(z,y=!1)=>{let O=new no.ShaderMaterial({uniforms:x,vertexShader:ca,fragmentShader:z==="CAST"?"void main(){gl_FragColor=vec4(1.);}":ua,defines:{[z]:1},transparent:y,depthWrite:!y}),U=z==="LINT"?new no.LineSegments(void 0,O):new no.Mesh(void 0,O);return U.frustumCulled=!1,t==="buckeye"&&(U.userData.macro=!0),z==="FLEECE"&&(U.renderOrder=5),z==="LINT"&&(U.renderOrder=6),(z==="CAST"?c:u).add(U),U},a=d("FABRIC"),n=d("FLEECE",!0),l=d("LINT",!0),w=d("CAST"),b=t==="earth"?.134:t==="butterfly"?.216:1,h=p||await Vo(t,o,s,r,b);a.geometry=h.plain,n.geometry=h.plush,l.geometry=h.ends,w.geometry=h.caster;let m=[];if(t==="mo")for(let z of[a,n,l]){let y=z.geometry,O=y.index.array,U=y.attributes.skin.array,g=z.isLine?2:3,C=(H,V)=>H===21||H===22||H===28||H===29||(H===20||H===27)&&V===9,R=new O.constructor(O.length),X=0,L=O.length;for(let H=0;H<O.length;H+=g){let V=C(U[O[H]*4],y.attributes.detail.array[O[H]*4+1]);V||(L-=g);let J=V?X:L;for(let Y=0;Y<g;Y++)R[J++]=O[H+Y];V&&(X=J)}O.set(R),m.push([y,X])}let v=new no.Vector3,k=t==="mo",N=t==="push";function P(){for(let[z,y]of m)z.setDrawRange(0,x.uOnlyArms.value>.5?y:1/0);if(u.updateMatrixWorld(!0),c.matrixAutoUpdate=!1,c.matrix.copy(u.matrixWorld),c.matrixWorldNeedsUpdate=!0,c.visible=u.visible,e.camera&&e.scale&&t!=="buckeye"&&x.uOnlyArms.value<.5){v.set(0,k?1.11:N?.29:.14,N?.84:0).applyMatrix4(u.matrixWorld);let z=e.scale/Math.max(.15,v.distanceTo(e.camera.position)),y=k?.138+91e-5*z:N?.245+.00116*z:t==="kitten"?.023+39e-5*z+Math.min(.528,Math.max(0,z-460)*97e-5):b<1?b:.066+46e-5*z;y=Math.min(1,y*e.fibres);let O=h.ends.userData.full;h.ends.setDrawRange(0,Math.round(.5*O*y)*2),x.uBodyNap.value=1+.558*(1-y)}else x.uBodyNap.value=1;h.plush.instanceCount=e.uniforms.uFleece.value,n.visible=h.plush.instanceCount>0}return{name:t,geometry:h,root:u,cast:c,sync:P,bones:f,surface:a,shell:n,fibres:l,caster:w,uniforms:x}}function fa(t,e={}){let{yaw:o=0,nod:s=0,cant:r=0,breath:i=0,blink:p=!1,song:f=0,wing:u=0,fly:c=0,flap:x=0,flick:d=0,tail:a=0,crouch:n=0,peck:l=0,feet:w=c,chin:b=0,grip:h=0,launch:m=0,fold:v=0}=e,k=t.bones,N=S(.34,.959,l),P=1-N,z=l+.038*N*(1-S(.881,1,l)),y=je(0,.042,-.004),O=k[1].copy(mt(y,je(0,.042-.009*n-.0016*N,-.004+.004*l),$e(.133*n+.969*l+.512*c-.047*i*P),je(1+.037*i*P,1-.06*n,1+.025*i*P))),U=je(0,.104,.015),g=U.clone().applyMatrix4(O),C=k[2].copy(mt(U,g,$e(s*P+1.365*z-.17*f+.26*c-.105*b,o*P+.046*N,r*P)));k[p?4:3].copy(C),k[p?3:4].copy(Nt),k[5].copy(C).multiply(Dt(je(0,.132,.057),$e(-.144*f))),k[6].copy(C).multiply(Dt(je(0,.132,.057),$e(.367*f)));for(let R of[-1,1]){let X=R<0?7:11,L=je(R*.038,.108,.013),H=$e(.551*u),V=$e(0,0,(1.529*u+.099*x+.079*d)*R).multiply(H);V.premultiply($e(0,-1.523*u*R)),V.premultiply($e(0,0,.969*x*R)),V.premultiply($e(-.33*c+m));let J=k[X].copy(O).multiply(Dt(L,V)),Y=je(R*.044,.083,-.024);for(let E=1;E<4;E++){let I=(2-E)*.131*u;k[X+E].copy(J).multiply(mt(Y,Y,$e(I,(.039*x+.097*u)*R,-.038*u*R),je(1,1+.428*u,1+.552*u)))}let G=je(R*.015,.053,-.009),se=je(R*.021,.004,.002),ce=S(.054,.78,w),F=G.clone().applyMatrix4(O),ae=$e(1.45*w+.368*v,.112*w*R,-.078*w*R),B=se.clone().sub(G).applyQuaternion(ae).add(F);B.z+=.014*v,B.y+=.0067*v;let le=mt(se,se.clone().lerp(B,ce),ae,je(1,1,1));k[R<0?16:17].copy(le),k[R<0?26:27].copy(le).multiply(mt(se,se,$e(),je(1,1-.211*n*P,1)));let be=R<0?18:22,ne=h+.983*ce*(1-h)+.46*v;for(let E=0;E<3;E++){let I=[.345,.53,.721][E]*ne,D=je(R*.021,.004,.002+[.00149,.0067,.01172][E]);k[be+E].copy(le).multiply(Dt(D,$e(I)))}k[be+3].copy(le).multiply(Dt(je(R*.021,.004,-.005),$e(-.435*ne)))}k[15].copy(O).multiply(Dt(je(0,.058,-.047),$e(a*.593+.21*c,.144*d)))}function or(t,e={}){let{yaw:o=0,nod:s=0,tilt:r=0,bob:i=0,blink:p=!1,sniff:f=0,clutch:u=0,down:c=0,peek:x=0,pop:d=0,duck:a=!1}=e,n=t.bones,l=je(0,.114,.003),w=l.clone().add(je(0,-.012+.004*i-.162*c-.074*c**4+.018*d+.004*x,.006*i-.015*x));n[1].copy(mt(l,w,$e(.151*c,.328*o)));let b=n[2].copy(mt(l,w,$e(s+(a?.681*c:0),o,r)));n[p?4:3].copy(b),n[p?3:4].copy(Nt);let h=je(0,.167,.102);n[5].copy(b).multiply(mt(h,h.clone().add(je(0,.004*f,.003*f)),$e(-.214*f)));for(let m of[-1,1]){let v=je(m*.082,.094,.079),k=u*(m>0?.474:1),N=S(m<0?.162:.014,m<0?.719:.493,c),P=4*N*(1-N),z=(a?-.135*c:-.083*N+.043*P)+.005*k+.002,y=v.clone().add(je(-m*.036*N,z,-.035*N));n[m<0?6:7].copy(mt(v,y,$e(-.273*k-.589*P,-m*.13,.124*k)))}}function pa(t,e=0,o=e){for(let s of[-1,1])for(let r=0;r<2;r++){let i=(s>0?3:1)+r;t.bones[i].makeRotationZ((r?e:o)*s)}}var Xi=[[.186,.192,.023,.14,.271,.072],[-.212,.205,.019,.164,.31,.056],[-1.147,.233,.029,.194,.358,.143],[-1.453,.217,.019,.195,.294,.099],[-1.772,.18,.021,.203,.389,.175],[2.124,.222,.028,.218,.314,.113],[1.861,.213,.022,.247,.266,.073],[1.182,.238,.03,.287,.272,.114],[1.386,.178,.017,.298,.37,.175],[1.659,.226,.016,.233,.266,.097]];function nr(t,e){let o=t.bones;if(!(e===t.time||e>1&&t.time>1)){t.time=e;for(let s=1;s<=4;s++){let r=ie((e-.138-s*.033)/(.176+s*.019)),i=r*(1-r);o[s].makeTranslation(.009*K(s*2.383)*i,.106*i,.017*$(s*2.349)*i)}for(let[s,[r,i,p,f,u,c]]of Xi.entries()){let x=o[s+5],d=(e-f)/u;if(d>1.539){x.identity();continue}let a=ie(d),n=ie((d-1)*2.3),l=4*n*(1-n),w=.222-.88*i+p*.26,b=.045*(1-a)+4*a*(1-a)*c+l*.012,h=(.111-i)*(1-a)-.021*(1-n),m=je(K(r)*i,w,$(r)*i);if(d<0){x.makeTranslation(-.734*m.x,-.032,-.734*m.z);continue}let v=je(m.x+K(r)*h,m.y+b,m.z+$(r)*h),k=1-a+.149*(1-n);x.copy(mt(m,v,$e(-k*2.03*$(r),k*.816,k*2.177*K(r))))}}}var _o=2;function sr(t,e,o,s,r,i,p,f,u=0){let{end:c,reduced:x}=e,d=t.aspect,a=ie((d-.75)*2),n=(H,V)=>we(H,V,a),l=!x&&!e.skip,w=ze(c-_o);if(t.near=we(.025,.0027,l?1-S(.14,.61,w):0),c<_o){let H=l?S(1.2,2.34,c):0,V=i.clone().sub(r),J=He(V.x,V.z),Y=ct(V.x,V.z),G=Y+ie(Ae(ct(-r.x,-r.z)-Y),-.673,.673)*H,se=we(ct(-V.y,J),.785,H);if(e.first)return o.copy(r),o.y+=H*.21,s.copy(i),s.y+=H*(.19+.66*J),[p-2*H,f*(1-H)];let ce=.986*H;return o.set(ie(r.x-K(Y)*ce,-4.5,4.5),r.y+2.152*H,ie(r.z-$(Y)*ce,-5,9)),s.copy(o).add(je(K(G),-Math.tan(se),$(G)).multiplyScalar(me(.2,J))),[we(p,n(61,48),H),f*(1-H)]}let b=x?1:S(1.908,2.8,c);o.set(we(-1.913,-.4,b),we(3.384,1.7,b),we(4.795,6.6,b)),s.set(we(.512,n(2.6,2),b),we(.32,n(.95,1.05),b),-1),p=we(n(67,48),n(58,42),b);let h=S(2.796,3.687,c)*(1-S(4.546,6.054,c)),m=S(2.795,4.131,c)*(1-S(4.357,5.999,c)),v=ie((.46-d)/.126),k=me(0,.592/d-.606)*S(1.929,2.839,c)*(1-S(2.769,3.674,c));s.x-=n(2.584,1.216)*h,s.y-=n(.654,.694)*h,o.y+=n(1.286,.919)*m,o.z-=n(.247,.703)*m,p+=n(1.83+13*v,-.544)*h;let N=S(4.411,6.064,c),P=S(7.897,10.49,c),z=ie((1.752-d)/.527),y=je(n(we(.056,1.227,P),we(1.183,.691,P)),n(we(1.148,1.135,P),we(.888,.971,P)),n(we(5.454,4.5,P),we(4.729,4.879,P))),O=je(n(we(1.423,2.0464,P),we(1.601,1.379,P)),n(we(.616,.5962,P),we(.684,.728,P)),n(1.051-.555*P,1.48)),U=ie((d-.462)/.321),g=2/eo*Math.atan(we(.384+.082*U,.471+.081*U,P)/me(d,.309)),C=n(g,we(44.932,40.11,P)+15*z);o.lerp(y,N),s.lerp(O,N),p=we(p,C,N);let R=u*P,X=R*we(.917,.508,a),L=1-1.279*R*a;return L<1&&(p=2/eo*Math.atan(Math.tan(p*eo*.5)/L)),[p,a*N*we(-.125,-.082,P)-2*X-.1*U*(1-a)*N,a*N*we(-.189,-.064,P)+.653*R*a-k-.045*(1-a)*N*(1-P)]}var Po=(t,e,o)=>Math.max(e,Math.min(o,t)),Fi=(t,e)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function Ks({W:t,D:e,corner:o=0,cut:s=.8,speed:r=1.4,ahead:i=.85,edge:p=.3,burst:f=1.1,keep:u=1/0,start:c,random:x=Math.random}){let a=Math.round(t/.04),n=Math.round(e/.04),l=new Uint8Array(a*n*4),w=new Uint8Array(a*n),b=0,h=0,m=0,v=0,k=g=>(g+.5)*.04-t/2,N=g=>(g+.5)*.04-e/2,P=(g,C)=>{let R=Math.max(0,Math.abs(g)-(t/2-o)),X=Math.max(0,Math.abs(C)-(e/2-o));return o?Math.hypot(R,X)<=o:!R&&!X};for(let g=0;g<n;g++)for(let C=0;C<a;C++)P(k(C),N(g))&&(w[g*a+C]=1,b++);let z={mask:l,cols:a,rows:n,phase:"ready",time:0,daisies:[],picked:0},y=(g,C)=>{let R=Math.floor((g+t/2)/.04),X=Math.floor((C+e/2)/.04);return R<0||X<0||R>=a||X>=n||!w[X*a+R]||l[(X*a+R)*4]>0};function O(g,C,R,X,L,H,V){let J=Math.max(0,Math.floor((Math.min(g,R)-L+t/2)/.04)),Y=Math.min(a-1,Math.ceil((Math.max(g,R)+L+t/2)/.04)),G=Math.max(0,Math.floor((Math.min(C,X)-L+e/2)/.04)),se=Math.min(n-1,Math.ceil((Math.max(C,X)+L+e/2)/.04)),ce=R-g,F=X-C,ae=1/Math.max(1e-9,ce*ce+F*F),B=0;for(let le=G;le<=se;le++)for(let be=J;be<=Y;be++){let ne=le*a+be;if(!w[ne])continue;let E=k(be)-g,I=N(le)-C,D=Po((E*ce+I*F)*ae,0,1);if((E-ce*D)**2+(I-F*D)**2>L*L)continue;let ee=ne*4;l[ee]||(l[ee]=255,h++,B++),l[ee+2]=Math.round(127.5*(1+H)),l[ee+3]=Math.round(127.5*(1+V)),z.onLay?.(ne)}return B*.04*.04}function U(){let g=null,C=-1/0;for(let R=0;R<60;R++){let X=(x()-.5)*(t-1.2),L=(x()-.5)*(e-1.2),H=Math.hypot(X-z.deck.x,L-z.deck.z);if(y(X,L)||H<Math.min(1.6,t*.35))continue;let V=x();for(let J=0;J<8;J++)y(X+Math.cos(J*.785)*.7,L+Math.sin(J*.785)*.7)||V++;z.daisies.length||(V-=Math.abs(H-2.4)*2),V>C&&(C=V,g={x:X,z:L,picked:!1,age:0})}g&&z.daisies.push(g)}return z.isCut=y,z.progress=()=>h/b,z.width=()=>s*(1+.15*z.picked),z.reset=()=>{for(let g=0;g<l.length;g++)l[g]=0;h=m=v=0,Object.assign(z,{x:c.x,z:c.z,angle:c.angle,v:0,turn:0,walked:0}),Object.assign(z,{phase:"ready",time:0,daisies:[],picked:0}),z.deck={x:z.x+i*Math.sin(z.angle),z:z.z+i*Math.cos(z.angle)},U()},z.advance=(g,C,R)=>{let X=0,L=0,H=!!R&&R.go!==void 0&&(R.go||R.turn);if(H?(g.phase==="ready"&&(g.phase="mowing"),g.turn+=Po(R.turn*1.9-g.turn,-9*C,9*C),X=R.go<0?R.go*r*.45:R.go*r*(1-.3*Math.abs(R.turn))):R&&R.power>.05&&(g.phase==="ready"&&(g.phase="mowing"),L=Fi(g.angle,Math.atan2(R.x,R.z)),X=r*R.power*Math.max(0,Math.cos(L))),g.phase==="mowing"&&(g.time+=C),!H){let F=Math.min(3.4,Math.abs(g.turn)+20*C)*C;g.turn=Po(L*(1-Math.exp(-16*C)),-F,F)/C}g.angle+=g.turn*C,g.v+=Po(X-g.v,-8*C,5*C);let V=Math.sin(g.angle),J=Math.cos(g.angle),Y=g.deck,G=Po(Y.x+V*g.v*C,p-t/2,t/2-p),se=Po(Y.z+J*g.v*C,p-e/2,e/2-p);if(o){let F=Math.max(o,p),ae=t/2-F,B=e/2-F,le=Math.abs(G)-ae,be=Math.abs(se)-B,ne=Math.hypot(le,be);le>0&&be>0&&ne>F-p&&(G=Math.sign(G)*(ae+le/ne*(F-p)),se=Math.sign(se)*(B+be/ne*(F-p)))}G=Po(G,i*V-t/2-u,i*V+t/2+u),se=Po(se,i*J-e/2-u,i*J+e/2+u);let ce=Math.hypot(G-Y.x,se-Y.z);return g.walked+=ce,g.v=Math.sign(g.v)*Math.min(Math.abs(g.v),ce/C+.05),g.deck={x:G,z:se},g.x=G-i*V,g.z=se-i*J,{from:Y,x:G,z:se,sx:V,sz:J,moved:ce}},z.step=(g,C)=>{if(z.phase==="done"||z.phase==="finishing")return 0;let{from:R,x:X,z:L,sx:H,sz:V,moved:J}=z.advance(z,g,C),Y=0;z.blade!==!1&&z.phase==="mowing"&&J>1e-6&&(Y=O(R.x,R.z,X,L,z.width()/2,H,V));for(let G of z.daisies)G.age+=g,z.blade!==!1&&!G.picked&&Math.hypot(G.x-X,G.z-L)<z.width()/2+.1&&(G.picked=!0,G.age=0,z.picked++),G.picked&&G.age<.45&&(Y+=O(G.x,G.z,G.x,G.z,f*(1-(1-G.age/.45)**3),H,V));return z.daisies.length<3&&z.progress()>=[0,.24,.5][z.daisies.length]&&U(),z.progress()>m+.01?(m=z.progress(),v=0):z.phase==="mowing"&&(v+=g),(z.progress()>=.9||z.progress()>=.84&&v>5)&&(z.phase="finishing"),Y},z.sweep=(g,C)=>{z.phase="finishing";for(let R=0;R<a;R++){let X=C&&g<1?Po(C(k(R)),0,1):g;for(let L=Math.floor(n*(1-X));L<n;L++){let H=L*a+R,V=H*4;!w[H]||l[V]||(l[V]=255,h++,l[V+2]=128,l[V+3]=Math.floor((k(R)+t/2)/s)%2?255:0,z.onLay?.(H))}}g>=1&&(z.phase="done")},z.reset(),z}import{Quaternion as Di,Euler as Hi,PerspectiveCamera as Yi,Vector3 as Ui,Vector4 as Bi,Raycaster as Ii,Vector2 as Ai,Plane as Ei}from"../vendor/three.module.min.js";import{Euler as rr,Quaternion as ir,Vector3 as Ri}from"../vendor/three.module.min.js";var ns=new rr(0,0,0,"YXZ"),Ji=new rr(0,0,0,"YXZ"),da=new ir,ar=new ir,Ws=new Ri,It={},ss=new WeakMap,Ln=t=>ss.get(t);function lr(t,e,o,s){if(t.picked)return;let r=ss.get(t),i=t.x-e.x,p=t.z-e.z,f=K(e.angle),u=$(e.angle),c=i*f+p*u,x=i*u-p*f,d=c-ie(c,-.099,s?.604:.987),a=He(x,d),n=.597-.094*S(.207,.588,c);if(a>n+.083&&!r)return;let l=r||{x:0,z:0,y:0,sink:0,weight:0,v:0},w=n-a,b=w>.069?w:me(0,w+.069)**2/.276,h=1-S(.079,.412,a),m=h;if(l.sink>h){let y=l.v+25*(l.sink-h),O=Math.exp(-25*o);m=h+O*(l.sink-h+y*o),l.v=O*(l.v-y*25*o),m<.001&&(m=l.v=0)}else l.v=0;let v=b*(1-S(.936,1,m))/me(.02,a),k=v*(x*u+d*f),N=v*(d*u-x*f),P=b<1e-4?Math.exp(-o*17):0;l.x=we(k,l.x,P),l.z=we(N,l.z,P),l.sink=m,l.weight=He(l.x,l.z),l.y=-.082*Te(1,l.weight**2*6.79)-m*.574,l.sink>1e-4||l.weight>1e-4?ss.set(t,l):r&&ss.delete(t)}function as(t,e){let o=t.clock,s=t.reduced?0:K(o*3.9),r=t.reduced?0:K(o*1.7),i=t.visit?.d===e?t.visit.bow:0,p=t.lens.camera.position;It.x=e.x+.009*r,It.z=e.z+.004*r,It.y=qn+.012*s-.013*i;let f=p?ze(p.y-It.y)/me(.308,He(p.x-e.x,p.z-e.z)):0;It.rx=.742+.228*(1-S(.092,.264,f))+.067*r-.103*i,It.ry=p?ct(p.x-e.x,p.z-e.z):0;let u=sn(t);if(p&&u){let x=t.lens.camera,d=x.matrixWorld?.elements,a=d?Ae(ct(d[8],d[10])-It.ry):0,n=u*S(.856,1.47,x.aspect)*(1-S(.813,1.52,ze(a)));It.ry+=.84*a*n,It.rx+=.134*n-.066*n*S(.281,.783,ze(a))}It.rz=.084+.056*r+.069*i,It.scale=1.799*(1+s*.027);let c=ss.get(e);return c&&(It.x+=c.x,It.z+=c.z,It.y+=c.y,It.scale*=1-.571*c.sink,It.rx+=c.weight*.461,It.rz+=c.x*.639),It}function cr(t,e,o){let s=as(t,e);da.setFromEuler(ns.set(s.rx,s.ry,s.rz)),Ws.set(-.027573,.020792,-.068372).multiplyScalar(s.scale).applyQuaternion(da),o.x=s.x+Ws.x,o.y=s.y+Ws.y,o.z=s.z+Ws.z,ar.setFromEuler(Ji.set(-.227736,.426,-.106752)).premultiply(da),ns.setFromQuaternion(ar),o.yaw=ns.y,o.pitch=ns.x,o.bank=ns.z}function ur(t,e,o){let s=t.visit;if(!s||s.off||t.clock<s.contact-.055)return e;cr(t,s.d,o);let r=S(-.055,-.006,t.clock-s.contact);for(let i of["x","y","z"])o[i]=we(e[i],o[i],r);for(let i of["yaw","pitch","bank"])o[i]=e[i]+r*Ae(o[i]-e[i]);return o}var cn=(t,e)=>He(t.x-e.x,t.z-e.z);function fr(t,e,o){let s=t.s,r=new WeakSet,i=0,p={},f={},u={},c=()=>{u.x=o.x,u.y=o.y,u.z=o.z,u.yaw=o.yaw,u.pitch=o.pitch,u.bank=o.bank};function x(){r=new WeakSet,i=1.628,t.visit=null,o.fold=0}function d(n){let l=t.clock;if(!t.visit){if(t.arrival>=0){i=l+.855;return}if(l<i||e.wait<4.22||e.mode!=="hide"||t.end>=0||t.reduced)return;i=l+.331;let y;for(let O of s.daisies)if(!(O.age<.53||O.picked||r.has(O))&&!(cn(e,O)<.521||cn(o,O)>3.667||cn(s.deck,O)<1.881||cn(s,O)<1.3)){y=O;break}if(!y)return;r.add(y),t.visit={d:y,began:l,bow:0,contact:l+.901+.329*cn(o,y),off:0,x:o.x,y:o.y,z:o.z},c(),i=l+7.8}let w=t.visit,b=w.d,h=l-w.contact;if(!w.off&&(b.picked||cn(s.deck,b)<1.452||cn(s,b)<1.19||h>1.544||e.wait<2.066||e.mode!=="hide"||t.end>=0)&&(w.off=l,w.release=o.fold,w.load=w.bow,Object.assign(f,u)),w.off){let y=l-w.off;if(w.bow=w.load*(1-S(0,.145,y)-.39*Je(.067,.202,.218,.41,y)),o.fold=w.release*(1-S(0,.119,y)),y>=.494){t.visit=null;return}let O=S(0,.124,y);f.y+=n*O*1.866,f.x+=n*O*.396,f.z+=n*O*.421,f.pitch-=n*O*2.897,a(f,1-S(.085,.433,y));return}w.bow=S(-.013,.164,h)+.566*Je(.035,.143,.154,.296,h)-.246*Je(.184,.316,.343,.497,h),o.fold=S(-.084,.172,h),cr(t,b,p);let m=ie((l-w.began)/(w.contact-w.began)),v=K(m*Ce)*(1-S(.753,1,m)),k=S(.147,.831,m),N=S(-.689,-.064,h);p.x=we(w.x,p.x,k)+v*(.151+.078*K(h*11.71)),p.z=we(w.z,p.z,k)+v*(.18+.052*K(h*14.067)),p.y=we(w.y,p.y,S(0,1,m))+v*(.334+.114*$(h*9.841))+.103*Je(.438,.633,.763,1,m);let P=ct(p.x-u.x,p.z-u.z),z=u.yaw+ie(Ae(P-u.yaw),-n*6.95,n*6.95);p.yaw=z+Ae(p.yaw-z)*N,p.pitch=we(.287+.174*$(h*10.431),p.pitch,N),p.bank=we(.48*K(h*8.2),p.bank,N),a(p,S(0,.287,m)),c()}function a(n,l){o.x=we(o.x,n.x,l),o.y=we(o.y,n.y,l),o.z=we(o.z,n.z,l),o.yaw+=Ae(n.yaw-o.yaw)*l,o.pitch=we(o.pitch,n.pitch,l),o.bank=we(o.bank,n.bank,l)}return{reset:x,visit:d}}function pr(t){function e(r,i){r.setFromCamera(i,t)}function o(r){return r.project(t)}function s(r,i){return i.subVectors(t.position,r).normalize()}return{project:o,aim:e,sight:s}}function dr(t,e,o,s){let{s:r}=t,i=1/30,p={phase:r.phase,time:r.time,angle:r.angle,v:r.v,turn:r.turn,walked:0,deck:r.deck},f={steady:t.steady,lens:t.lens,first:t.first,reduced:t.reduced,s:p},u=t.target&&o?.x!=null,c=[{...e,d:0}],x=e,d=0;for(let a=0;a<32&&d<.786;a++){let n=o;if(u){let b=t.target.x-p.deck.x,h=t.target.z-p.deck.z,m=He(b,h);n=m<.033?null:{x:b,z:h,power:ie(m/.4,.1,1)}}r.advance(p,i,n);let l=s(f),w=He(l.x-x.x,l.z-x.z);if(w<1e-6)break;d+=w,c.push({...l,d}),x=l}return c}function Tn(t,e){let o=t.length;if(e<=0||o<2)return t[0];if(e>=t[o-1].d)return t[o-1];let s=1;for(;t[s].d<e;)s++;let r=t[s-1],i=t[s],p=(e-r.d)/(i.d-r.d);return{x:we(r.x,i.x,p),z:we(r.z,i.z,p),angle:we(r.angle,i.angle,p),d:e}}var un=.375;function So(t){let{s:e,first:o}=t,s=o||t.reduced?0:t.enteringFirst?1-S(5.237,6.649,t.arrival):1-S(.02,.862,e.time),r=t.enteringFirst?an(t.lens.camera.aspect):s?S(1.156,1.696,t.lens?.camera?.aspect??1.778):0,i=e.angle-(t.enteringFirst?.207+.122*r:t.steady?.171+.098*r:.242+.26*r)*s,p=e.deck.x-K(i),f=e.deck.z-$(i);return{x:p,z:f,angle:i,welcome:s,turn:r}}var Ts=(t,e,o)=>{let s=K(o),r=$(o),i=ze(t+.048*s)+.072*ze(r)+.091*ze(s)-3.4,p=ze(e+.048*r)+.072*ze(s)+.091*ze(r)-3.55;return .002+.044*S(-.025,.063,me(i,p))},Zs=(t,e,o)=>({x:t,z:e,a:o,h:Ts(t,e,o)}),Ls=(t,e,o=t.angle,s=0,r=.121)=>Zs(t.x+K(o)*s+e*r*$(o),t.z+$(o)*s-e*r*K(o),o),ma=(t,e,o)=>Zs(we(t.x,e.x,o),we(t.z,e.z,o),t.a+Ae(e.a-t.a)*o),rs=(t,e)=>{t.anchor=e,t.world=e,t.swing=0,t.t=0,t.ground=!0,t.lift=0,t.offset=0};function mr(){let t=[-1,1].map(F=>({s:F})),e=new Lt,o=new Lt,s=new Lt,r=new Lt,i,p=null,f=null,u=0,c=1,x=0,d=0,a=un,n=0,l=0,w=0,b=0,h=0,m=0,v=0,k=0,N=0,P=0,z=-25,y=0;function O(F){e.reset(0),o.reset(0),s.reset(0),r.reset(0);let ae=F.turn||0,B=F.angle+(.015+.142*ae)*F.welcome;for(let le of t)rs(le,Ls(F,le.s,B,(le.s<0?.086+.005*ae:-.079-.059*ae)*F.welcome));p=f=null,i=F,d=n=l=k=0,a=un,u=0,c=1,w=b=0,h=F.angle,m=N=P=y=0,v=(t[0].anchor.h+t[1].anchor.h)*.5,z=-25}function U(F,ae=un){p=F,d=0,a=ae,F.start=F.world,F.aim=null,F.offset=F.ground?0:F.t,F.ground=!1,F.swing=1,F.t=F.offset,f=null}function g(F,ae,B){let le=Zs(ae.x,ae.z,ae.a);rs(F,le),F.landed=B,y=B,n++,l+=a}function C(F,ae,B,le,be=!1){let ne=K(F.angle),E=$(F.angle),I=Ae(B.a-F.angle),D=(B.x-F.x)*E-(B.z-F.z)*ne,ee=(B.x-F.x)*ne+(B.z-F.z)*E,_=ae*.108*$(le),te=-ae*.108*K(le),ye=He(D-_,ee-te),ke=Te(1,(be?.243:.26)/me(.001,ye)),ge=(be?.389:.399)-(.21*$(I)+.105*ze(K(I))),Oe=be?.264:.284;return D=ie(_+(D-_)*ke,-Oe,Oe),ee=ie(te+(ee-te)*ke,-.232,Te(.267,ge)),B.x=F.x+E*D+ne*ee,B.z=F.z+E*ee-ne*D,B}function R(F,ae,B){let le=t[ae.s===1?0:1].world,be=Ae(B.a-F.angle),ne=Ae(le.a-F.angle),E=F.angle+.5*(be+ne),I=$(E)*ae.s,D=-K(E)*ae.s,ee=(B.x-le.x)*I+(B.z-le.z)*D,_=(B.z-le.z)*I-(B.x-le.x)*D,te=(be-ne)*.5,ye=$(te),ke=K(te),ge=.024*ye+.096*ke*ae.s,Oe=.265+.068*ze(ke)+.036*me(0,-ke*ae.s),Ze=.003*S(.078,.268,-ke*ae.s),xe=W=>me(.24,Oe-ge)+Ze-.111*S(.157,.387,ze(W))+.008*S(.104,.238,ze(W))*S(.407,.329,ze(W))+.006*S(.189,.261,-W*ae.s)*S(.396,.334,-W*ae.s),j=-.5*(be+ne)*ae.s,Z=S(.511,.958,j)*S(.437,.229,_*ae.s)*S(.123,.269,_*ae.s),q=xe(_)+.03*Z,T=ie(ee,me(.098,q),.32)-ee;B.x+=I*T,B.z+=D*T,C(F,ae.s,B,e.x*.932);for(let W=0;W<2;W++){let Q=(B.z-le.z)*I-(B.x-le.x)*D,oe=xe(Q)-((B.x-le.x)*I+(B.z-le.z)*D);if(oe<=.003)break;let A=$(F.angle),re=K(F.angle),ve=A*I-re*D,he=re*I+A*D,fe=(B.x-F.x)*re+(B.z-F.z)*A,M=he>0?fe>.399-(.21*$(be)+.105*ze(K(be)))-.005:fe<-.227,pe=ie(oe/(M?ve*ve+.057:he*he+.057),0,.144),Se=M?ve*pe:0,qe=M?0:he*pe;B.x+=A*Se+re*qe,B.z+=A*qe-re*Se,C(F,ae.s,B,e.x*.932)}let de=()=>xe((B.z-le.z)*I-(B.x-le.x)*D)-((B.x-le.x)*I+(B.z-le.z)*D),ue=de();if(ue>.004){let W=F.angle+e.x*.932,Q=F.x+.108*ae.s*$(W),oe=F.z-.108*ae.s*K(W),A=(le.x-Q)*I+(le.z-oe)*D,re=B.x,ve=B.z,he=(B.z-oe)*I-(B.x-Q)*D,fe=ie(A+xe((B.z-le.z)*I-(B.x-le.x)*D),-.25,.259),M=Math.sqrt(.26*.26-fe*fe),pe=ie(he,-M,M);B.x=Q+I*fe-D*pe,B.z=oe+D*fe+I*pe,C(F,ae.s,B,e.x*.932),de()>ue&&(B.x=re,B.z=ve)}return B.h=Ts(B.x,B.z,B.a),B}function X(F,ae){let{world:B,s:le}=ae,be=B.x-F.x,ne=B.z-F.z,E=K(F.angle),I=$(F.angle),D=be*I-ne*E,ee=be*E+ne*I,_=B.a-F.angle,te=.206*$(_)+.105*ze(K(_)),ye=e.x*.932,ke=le*(D*$(ye)-ee*K(ye)),ge=D-le*.108*$(ye),Oe=ee+le*.108*K(ye);return ke>.001&&ke<.247&&ze(D)<.284&&ee>-.25&&ee<.289&&ee+te<.411&&He(ge,Oe)<.273}function L(F,ae,B,le,be){let{world:ne,s:E}=ae,I=ne.x-F.x,D=ne.z-F.z,ee=F.angle+e.x*.932,_=E*(I*$(ee)-D*K(ee)),te=ze(Ae(ne.a-F.angle)-e.x*.932),ye=E*(I*$(ne.a)-D*K(ne.a)),ke=a-d;return(d>.621*a||ke<.071*le)&&_<.037+.064*S(.581,1.283,te)||d>.36*a&&ye<-.015&&te>.735||d>.226*a&&ye<-.006&&te>.304&&_<.058?!0:!X(F,ae)||!X(Tn(be,Te(ke,B*1.04)),ae)}function H(F,ae,B){let le=Tn(F,B),be=Tn(F,B+.179),ne=Tn(F,B+un),E=ne.x-le.x,I=ne.z-le.z,D=He(E,I),ee=Ae(ct(E,I)-be.angle);V(ee)&&(ee=Ae(ee+Ce));let _=ie(ie(ee,-1.513,1.513),e.x-.551,e.x+.551),te=we(e.x*.8,_,S(.012,.172,D)),ye=le.angle+ie(Ae(be.angle+te-le.angle),-1.52,1.52),ke=Ls(be,ae,ye,0,.119);for(let ge of[ne,be,le]){let Oe=ie(Ae(ye-ge.angle),-1.34,1.34);C(ge,ae,ke,Oe,!0)}return ke}function V(F){return ze(F)>Ce*.5+.15*e.x*(F<0?-1:1)}function J(F,ae,B,le,be){let ne=!p;if(ne){let xe=$(F.angle)*w-K(F.angle)*b,j=t[0].world,Z=t[1].world,q=(j.x-Z.x)*K(F.angle)+(j.z-Z.z)*$(F.angle),T=F.welcome>.95&&ze(xe)<.67?-1:ze(xe)>.27?xe>0?1:-1:q*c>.015?1:-1,de=t.find(ue=>ue.s===T);if(f)for(let ue of t)rs(ue,ue.world);U(de,.21-.006*F.welcome)}d+=ae,k+=ae;let E=p,I=t[E.s===1?0:1];I.ground&&d<a&&!ne&&L(F,I,ae,B,be)&&(I.ground=!1,I.lift=d-ae*.5,I.time=le);let D=xe=>{let j=H(be,E.s,xe);if(E.aim){let Z=S(.769,.988,E.t),q=we(15.371,1.083,Z),T=He(j.x-E.aim.x,j.z-E.aim.z),de=Te(1,x*q/me(.001,T));j.x=we(E.aim.x,j.x,de),j.z=we(E.aim.z,j.z,de);let ue=Ae(j.a-F.angle)-Ae(E.aim.a-F.angle),W=we(31,3.186,Z)*x;j.a=E.aim.a+ie(ue,-W,W)}return E.aim=Zs(j.x,j.z,j.a),j},ee=xe=>{let j=t[E.s===1?0:1].world,Z=Ae(j.a-F.angle),q=.879+.422*S(.25,.972,E.t),T=(Ae(xe.a-F.angle)-Z)*E.s;xe.a=F.angle+Z+E.s*ie(T,-.293,q),xe.a=E.world.a+ie(Ae(xe.a-F.angle)-Ae(E.world.a-F.angle),-16*x,16*x),R(F,E,xe);let de=xe.x-E.world.x,ue=xe.z-E.world.z,W=He(de,ue),Q=Te(11.12,3.17+3.06*B);if(W>x*Q){let A=x*Q/W;xe.x=E.world.x+de*A,xe.z=E.world.z+ue*A}R(F,E,xe);let oe=He(xe.x-E.world.x,xe.z-E.world.z);if(oe>x*11.52){let A=x*11.52/oe;xe.x=we(E.world.x,xe.x,A),xe.z=we(E.world.z,xe.z,A),C(F,E.s,xe,e.x*.932),xe.h=Ts(xe.x,xe.z,xe.a)}return xe};I.ground||(a=Te(a,d+me(0,.065-(le-I.time))*B));let _=I.ground||d<a;if(!I.ground){let xe=d-I.lift,j=xe/(xe+un);I.swing=.293,I.t=j;let Z=I.anchor,q=H(be,I.s,a-d+un),T=ma(Z,q,S(0,.976,j)),de=F.angle+we(Ae(Z.a-F.angle),Ae(q.a-F.angle),j),ue=Ae(I.world.a-F.angle);T.a=F.angle+ue+ie(Ae(de-F.angle)-ue,-15*x,15*x);let W=e.x*.932,Q=F.angle+W,oe=(T.x-F.x)*$(Q)-(T.z-F.z)*K(Q),A=ie(oe*I.s,.093,.192)*I.s-oe;T.x+=A*$(Q),T.z-=A*K(Q),C(F,I.s,T,W,!0);let re=He(T.x-I.world.x,T.z-I.world.z),ve=Te(1,me(.001,x*(4.23+1.72*B))/me(re,.001));T.x=we(I.world.x,T.x,ve),T.z=we(I.world.z,T.z,ve),C(F,I.s,T,W),T.h=Ts(T.x,T.z,T.a),I.world=T}if(d>=a&&!ne){let xe=d-a,j=ee(D(-xe));g(E,j,le),E=t[E.s===1?0:1],U(E),d=xe}let te=ie(d/a);E.t=we(E.offset,1,te),E.swing=E.offset>0?we(.293,1,S(0,.291,te)):1;let ye=D(me(0,a-d)),ke=S(0,.977,te),ge=ma(E.start,ye,ke);ge.a=F.angle+we(Ae(E.start.a-F.angle),Ae(ye.a-F.angle),ke),_&&(E.world=ee(ge));let Oe=t[E.s===1?0:1];Oe.ground&&(Oe.t=te,Oe.swing=0);let Ze=a/un;m=te,N=we(.748,1,Ze)}function Y(F,ae){if(p){let ye=t[p.s===1?0:1];ye.ground||rs(ye,ye.world);let ke=Ls(F,p.s,F.angle+e.x*.55,c*.067),ge=p.t;ge>.818&&(ke.x=we(ke.x,p.world.x,.85),ke.z=we(ke.z,p.world.z,.85)),f={l:p,from:p.world,to:ke,t:ge,span:.11+.147*(1-ge),start:ae,tidy:!1},p=null,z=ae}if(!f)return;let{l:B,from:le,to:be,t:ne,span:E,start:I,tidy:D}=f,ee=ie((ae-I)/E),_=S(0,1,ee);B.world=R(F,B,ma(le,be,_)),B.t=we(ne,1,ee),B.swing=D?.368:.83,m=B.t;let te=t[B.s===1?0:1];if(te.t=we(te.t,.19,_),ee>=1&&(rs(B,B.world),B.landed=ae,f=null,!D)){let ye=Ls(F,te.s,F.angle,-c*.064),ke=te.world;(He(ke.x-ye.x,ke.z-ye.z)>.103||ze(Ae(ke.a-F.angle))>.443)&&(te.ground=!1,f={l:te,from:ke,to:ye,t:0,span:.226,start:ae,tidy:!0})}}function G(F,ae,B,le){x=ae;let be=F.x-i.x,ne=F.z-i.z,E=He(be,ne);if(E>.213||ze(Ae(F.angle-i.angle))>.49){O(F);return}if(ae<=0)return;let I=E/ae,D=Ae(F.angle-i.angle)/ae,ee=(be*K(F.angle)+ne*$(F.angle))/ae,_=I>.012;if(u=_?0:u+ae,_){w=be/E,b=ne/E,h=ct(w,b);let ye=le&&Tn(le,.142),ke=Ae(h-F.angle),ge=ke;if(ye&&ye.d>.011){let T=ct(ye.x-F.x,ye.z-F.z),de=Ae(T-(ye.angle+F.angle)*.5);ge+=Ae(de-ke)*.71}ge=Ae(ge),c=V(ge)?-1:1;let Oe=Ae(ge+(c<0?Ce:0)),Ze=t[p?.s===1?0:1].world,xe=Ae(Ze.a-F.angle),j=ie(Oe,-1.399,1.399),Z=we(.445,1.712,S(.117,.818,I)),q=ie(j,xe-Z,xe+Z);e.to(q,26,ae)}else e.to(0,13,ae);P=go(P,D,26,ae),r.to(ie(D/2.13,-1,1),11,ae),o.to(Te(I,2.7),19,ae),s.to(ee,17,ae),_?J(F,E,I,B,le||[{...F,d:0}]):u>.008&&(Y(F,B),N=go(N,0,9,ae));let te=(t[0].world.h+t[1].world.h)*.5;v=go(v,te,27,ae),i=F}function se(F,ae){let{x:B,z:le,a:be,h:ne}=F.world,E=B-ae.x,I=le-ae.z,D=K(ae.angle),ee=$(ae.angle);return{x:ee*E-D*I,z:D*E+ee*I,y:ne-v,yaw:Ae(be-ae.angle)}}function ce(F,ae,B){let le=t[0].world,be=t[1].world,ne=.5*(Ae(le.a-F.angle)+Ae(be.a-F.angle)),E=we(e.x*.932,ne,.27)+ae,I=E+F.angle,D=be.x-le.x,ee=be.z-le.z,_=D*$(I)-ee*K(I),te=D*K(I)+ee*$(I),ye=_-ie(_,.143,.288);return E+=ie(ye*te/(te*te+.011),-.277,.277),E=ie(E,-1.422,1.422),B==null?E:ie(E,B-.529,B+.529)}return{reset:O,update:G,legs:t,foot:se,angle:e,velocity:o,forward:s,lean:r,pelvis:ce,get ground(){return v},get travel(){return k},get stride(){return l+d},get moving(){return!!p},get steps(){return n},get height(){return N},get swing(){return p?.s||f?.l.s||0},get turn(){return P},get direction(){return c},get phase(){return m},get still(){return u},get lastStop(){return z},get beat(){return y}}}var fn=(...t)=>new Ui(...t);function Os(t,e,o){let s=e-t;return s>=o?t:s<=-o?e:t-.25*(o-s)**2/o}var Qi=(t,e,o,s)=>s===0?ie(t,e,o):-Os(-Os(t,o,s),-e,s);function Vs(t,e,o){let s=t*Math.sqrt(.5+Math.sqrt(.25+(o/t)**2));return e*s>=t?t/e:s+o*(Math.acos(ie(e,-1,1))-Math.acos(t/s))}var _i=new Ei(fn(0,1,0),0),hr={dx:1.32,dz:4.73,height:2.02,slant:.254,tilt:.144};function $i(t,e,o){let{dx:s,dz:r,height:i,slant:p,tilt:f}=hr,u=K(p),c=$(p),x=e*$(f)/i,d=e*K(f);return{x:t*c+d*u+x*s,z:-t*u+d*c+x*r,power:o}}var Zn=new Ii,js=new Ai,_t=fn();function vr(){let t=new Yi(40,1,.025,85),e=pr(t),o=fn(),s=new Hi,r=new Di,i=0,p=0,f=0,u=0,c=0,x=0,d=!1,a,n=new Lt,l=new Lt,w=new Lt,b=new Lt,h=new Lt,m=new Lt,v=new Lt,k=new Lt,N=new Lt,P=new Lt,z=fn(),y=fn(),O=fn(),U=fn(),g=new Lt,C=new Lt,R=0,X=0,L=0,H=0,V=!1,J=!1,Y=40,G=null,se=0,ce=null;function F(I){n.reset(I.x),l.reset(I.z),w.reset(I.angle),N.reset(I.deck.x),P.reset(I.deck.z),g.reset(0),C.reset(0),G=ce=null,se=0}let ae=new Bi,B={height:1.2,fov:74,dip:1,shift:0,focus:1.08,scale:1};function le(I,D,ee=0){let _=t.aspect,te=t.aspect=I/D,ke=S(.859,1.243,te)*me(0,1.77778-te)/(te+.135),ge=S(713,424,D)*S(1.02,1.722,te);R=me(ke,.176*ge);let Oe=I<=650&&D>=I,Ze=Oe?169:D<=465?73:89,xe=Oe?.26-.119*S(.432,.937,te):we(.224,D<=465?.088:.069,S(1.117,1.778,te)),j=Oe?1:S(1526,1251,I);X=D>1?ie(((Ze+ee)/D-xe)*j,0,.295):0,J=J||Math.abs(_-te)>.383,t.updateProjectionMatrix();let Z=ie((te-.75)*2),q=(M,pe)=>we(M,pe,Z),T=q(Math.atan2(1,3.4),.218),de=B.height=1.2;B.dip=3.4*Math.tan(T),B.fov=q(74,72);let ue=S(701,391,D)*S(1.13,1.735,te),W=S(.874,.56,te),Q=q(.5,.19+.5*Math.tan(T)/Math.tan(.5*B.fov*eo))-.054*ue-.053*W;B.shift=2*Q-1,B.scale=q(1,1.063);let oe=q(.935,1.296);B.focus=q(1.321,1.078);let A=.5/Math.tan(.5*B.fov*eo),re=q(.814,.885)-.106*ue-Q,ve=(re*$(T)+A*K(T))/oe,he=(A*$(T)-re*K(T))/oe,fe=we(.649,.477,S(.434,1.54,te))/B.scale;ae.set(ie(te*fe/(.316*oe),.816,2.18)-1,de-.7-ve,he-.58,q(5.82,2.326)*eo)}function be(I,D,ee){if(js.set(I/innerWidth*2-1,1-D/innerHeight*2),e.aim(Zn,js),ee){let _=1/0,te;for(let ye of ee.daisies){if(ye.picked)continue;let ke=Ln(ye);if(_t.set(ye.x,qn,ye.z),ke&&_t.add(ke),_t.y<.069)continue;let ge=_t.distanceTo(t.position),Oe=ie(ge*Math.tan(t.fov*eo*.5)*.079,.212,.311);if(ge>=_)continue;let Ze=Zn.ray.distanceSqToPoint(_t)<Oe*Oe;if(!Ze&&a?.s===ee&&a.lens){let xe=as(a,ye);r.setFromEuler(s.set(xe.rx,xe.ry,xe.rz,"YXZ"));let j=me(13/innerHeight,.099*t.projectionMatrix.elements[5]/me(.58,ge));for(let Z=0;Z<8;Z++){let q=(Z+.46)*Ce/4;if(o.set(.086*K(q),.004,.086*$(q)).multiplyScalar(xe.scale).applyQuaternion(r).add(xe),e.project(o),ze(o.z)<1&&He((o.x-js.x)*t.aspect,o.y-js.y)<j){Ze=!0;break}}}Ze&&(te=ye,_=ge)}if(te)return{x:te.x,z:te.z}}return ee&&Zn.ray.direction.y<-.001&&(Zn.ray.at((.321-t.position.y)/Zn.ray.direction.y,_t),ze(_t.x)<=3.412&&ze(_t.z)<=3.566&&!ee.isCut(_t.x,_t.z))?{x:En(_t.x),z:Qn(_t.z)}:!Zn.ray.intersectPlane(_i,_t)||Math.abs(_t.x)>3.88||Math.abs(_t.z)>4.04?null:{x:En(_t.x),z:Qn(_t.z)}}function ne(){O.copy(z),U.copy(y),Y=t.fov,L=t.projectionMatrix.elements[9],H=t.projectionMatrix.elements[8]}function E(I,D,ee=!1){a=I;let{s:_,look:te,end:ye,reduced:ke}=I,ge=I.first||I.enteringFirst,Oe=ie((t.aspect-.75)*2),Ze=(he,fe)=>we(he,fe,Oe);ee=ee||ye<0&&(V!==ge||J||d!==!!I.steady),V=ge,J=!1,d=!!I.steady,ee&&F(_);let xe=I.steady&&!ge&&ye<0,j=g.x;xe&&!te.active&&(g.v=ie(g.v,Te(0,-10*j),me(0,-10*j)),C.v=ie(C.v,Te(0,-10*C.x),me(0,-10*C.x)));let Z=g.to(te.x,te.active?ge?24:13:ge?11:10.56,D);if(xe&&!ee&&D>0){let he=te.active?Te(1.75,2.3*t.aspect):ie(1.54*t.aspect,.72,1.24);Z=g.x=ie(Z,j-D*he,j+D*he),g.v=ie(g.v,-he,he)}let q=C.x,T=C.to(te.y,te.active?ge?24:19:ge?11:10.56,D);if(!ge&&D>0&&!ee){let he=xe?te.active?1.22:.86:1.596;T=C.x=ie(T,q-he*D,q+he*D),xe&&(C.v=ie(C.v,-he,he))}let de=w.to(w.x+Ae(_.angle-w.x),ge?37:ke?11:5,D),ue,W=0,Q=0,oe=1-.129*S(.82,1.64,t.aspect);if(t.near=.025,ye>=0)[ue,W,Q=0]=sr(t,I,z,y,O,U,Y,L,X),ye<2&&(Q=H*(1-(ke||I.skip?0:S(1.2,2.34,ye))));else if(ge){W=B.shift;let he=.243;z.set(_.x+he*K(_.angle)-(.3+he)*K(de),B.height,_.z+he*$(_.angle)-(.3+he)*$(de)),y.set(z.x+3.4*K(de+Z),z.y-B.dip+T*2,z.z+3.4*$(de+Z)),ue=B.fov}else if(I.steady){let he=_.deck,fe=ie(he.x,-2.55,2.55),M=ie(he.z,-2.7,2.7);ee&&(N.reset(fe),P.reset(M),f=fe,u=M,c=x=p=0,i=_.angle);let pe=fe-f,Se=M-u;if(f=fe,u=M,He(pe,Se)<1e-8)i=_.angle,p=0;else{let et=ze(Ae(_.angle-i)),at=S(.093,.175,et),rt=$(i),ft=-K(i),it=ze(fe)>=2.55||ze(M)>=2.7?0:(pe*rt+Se*ft)*(1-at)*(1-S(.17,.37,p));c+=rt*it,x+=ft*it;let vt=He(c,x);vt>.143&&(c*=.143/vt,x*=.143/vt),c=ie(c,fe-2.55,fe+2.55),x=ie(x,M-2.7,M+2.7),p=ze(_.turn)<1e-4?p+D:0,p>.37&&(i=_.angle)}let Ke=13.6,Me=N.to(fe-c,Ke,D),Fe=P.to(M-x,Ke,D),Ne=S(.684,1.36,t.aspect),{dx:Pe,dz:De,height:Ee,slant:Re,tilt:Ue}=hr,lt=Re+Z,dt=Ue-.84*T;z.set(Me+Pe,Ee,Fe+De),y.set(z.x-4*K(lt),z.y-4*Math.tan(dt),z.z-4*$(lt));let Ve=51.6+3.36*S(.744,.446,t.aspect)-Ne*9.8,We=2*Math.atan(.356/t.aspect)/eo;ue=me(Ve,We);let Qe=De*$(Re)+Pe*K(Re),Le=Ee-.229,Ge=Qe*$(Ue)+Le*K(Ue),Xe=1/Math.tan(.5*ue*eo);Q=Xe/t.aspect*(De*K(Re)-Pe*$(Re))/Ge-.12,W=Xe*(Qe*K(Ue)-Le*$(Ue))/Ge+.11}else{let on=function(mo,vo,Ao,$t){mo-=z.x,vo-=z.z;let Un=ro*mo+fo*vo,Bn=ro*vo-fo*mo,In=Ao-z.y,An=me(.43,Un*Bt-In*Lo),$s=me(.01,An*An-Bt*Bt*$t*$t),Fa=Bn*An/$s,Ra=$t*Math.sqrt($s+Bn*Bn*Bt*Bt)/$s;bo=Te(bo,Fa-Ra),Uo=me(Uo,Fa+Ra);let Ja=((Un-$t)*Lo+In*Bt)/me(.12,An-$t*Bt),Da=((Un+$t)*Lo+In*Bt)/(An+$t*Bt);tn=me(tn,Ja,Da),Bo=Te(Bo,Ja,Da)},he=n.to(_.x,25.2,D),fe=l.to(_.z,25.2,D),M=Ze(.53,.523),pe=Ze(1.312,1.555),Se=Ze(4.21,2.821)-M,qe=He(pe,Se),Ke=ct(pe,Se),Me=1-M,Fe=he*M+N.to(_.deck.x,18,D)*Me,Ne=fe*M+P.to(_.deck.z,18,D)*Me,Pe=1-S(.57,1.13,t.aspect),De=Ae(_.angle-de),Ee=ie(De,0,.95),Re=de+Ke+Z+.927*Ee-.583*ie(-De,0,.94);(ee||G===null)&&(G=Re,se=0);let Ue=Ae(Re-G),lt=1.954,dt=1-S(.18,2.1,-_.turn*se),Ve=ie(9.85*Ue,-lt,lt),We=dt*Ve;se+=ie((We-se)*(1-Math.exp(-20.6*D)),-23.41*D,23.41*D),G+=se*D;let Qe=-K(G),Le=-$(G),Ge=(mo,vo,Ao,$t)=>{let Un=Te(Vs(4.5-mo,Ao,1.67),Vs(4.5+mo,-Ao,1.67)),Bn=Te(Vs(9-vo,$t,1.67),Vs(5+vo,-$t,1.67)),In=Te(Un,Bn);return Os(qe,In,.421)},Xe=Ge(Fe,Ne,Qe,Le),_e=h;ee&&_e.reset(Xe+.221);let et=Os(_e.to(Xe+.221,13,D),Xe,.219),at=mo=>{let vo=G+se*mo,Ao=ie(Fe+mo*(M*n.v+Me*N.v),-3.41,3.41),$t=ie(Ne+mo*(M*l.v+Me*P.v),-3.54,3.54);return Ge(Ao,$t,-K(vo),-$(vo))+.724*mo},rt=Te(et,at(.16),at(.336),at(.52)),ft=S(qe+.003,1.227,rt);ee&&b.reset(ft);let ht=b.to(ft,13.44,D),it=Ze(1.862,1.143),vt=we(it,1.618,ht);z.set(Fe+Qe*et,vt,Ne+Le*et);let zt=Ke-Ze(.261,.151);(ee||ce===null)&&(ce=ht*zt*.341),ce+=ie((ht*zt*.341-ce)*D*10,-.132*D,.132*D);let yt=G-zt+ce,ao=we(Ze(.187,.095),.482,ht)-.49*T;y.set(z.x+4*K(yt),z.y-4*Math.tan(ao),z.z+4*$(yt));let Lo=K(ao),Bt=$(ao),ro=K(yt),fo=$(yt),ho=t.aspect/oe,bo=9,Uo=-9,Bo=9,tn=-9,po=So(I),Qs=K(po.angle),_s=$(po.angle);on(po.x+.056*Qs,po.z+.056*_s,1.226,.357),on(po.x,po.z,1.551,.158),on(po.x,po.z,.036,.156),on(_.deck.x,_.deck.z,.084,.437),on(_.deck.x,_.deck.z,.356,.354);let Rn=.951,Jn=.939,Mo=(Uo+bo)*.5,vs=(tn+Bo)*.5,Dn=.5*(Uo-bo)/Rn/ho,bn=.5*(tn-Bo)/Jn,Hn=me(Dn,bn),ys=me(Ze(56,56.4),2*ct(.359,t.aspect)/eo)+R*26,Ga=we(ys,82+Pe*25,ht),Yn=me(Ga,2*ct(Hn*1.061,1)/eo);ee&&m.reset(Yn);let xs=m.x,Zt=m.to(Yn,11.3,D);m.x=ie(Zt,xs-26*D,xs+35*D);let Ft=me(Hn,Math.tan(.5*m.x*eo));ue=2*ct(Ft,1)/eo;let Io=Ft*ho,No=(mo,vo,Ao)=>{let $t=me(0,Ao);return Qi(mo,vo-$t,vo+$t,Te(.031,$t))},gn=Math.tan(ys*eo*.5)*$(Ze(.187,.095))*ho,wn=Math.tan(Math.atan(Ze(-.046,-.251)*gn)+ce)/(Io*Bt),Mi=we(Ze(-.073,-.052),-.097,ht),Pa=No(wn,Mo/Io,Rn-Dn/Ft-.027),Xa=No(Mi,vs/Ft,Jn-bn/Ft-.015);ee&&(k.reset(Pa),v.reset(Xa)),Q=No(k.to(Pa,16,D),Mo/Io,Rn-Dn/Ft),W=No(v.to(Xa,15,D),vs/Ft,Jn-bn/Ft)}let A=I.arrival>=0,re=A?Ya(I.arrival,I.enteringFirst):1;A&&(ue=Ua(I,z,y,ue,re),Q*=re,W*=re),t.position.copy(z),t.fov=ue,t.lookAt(y),t.updateProjectionMatrix();let ve=ge||I.steady?1:we(oe,1,ye>=0?S(1.24,1.96,ye):1-re);(Q||W||ve!==1)&&(t.projectionMatrix.elements[0]*=ve,t.projectionMatrix.elements[8]=Q,t.projectionMatrix.elements[9]=W,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()),t.updateMatrixWorld()}return{camera:t,eye:z,at:y,size:le,pick:be,onScreen:$i,finish:ne,update:E,reset:F,finder:ae,chest:B,optics:e,project:e.project}}var ha=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function yr(t,e){let o=Ye("garden"),s=Ye("map"),r=Ye("stick"),i=r.querySelector("i"),p=new Set,f=t.look,u=null,c=null,x=46,d=0,a=()=>t.stopped||document.querySelector("dialog[open]")||document.body.classList.contains("portfolio-open"),n=()=>{let y=(O,U)=>Number(p.has(O)||p.has(U));return{go:y("ArrowUp","KeyW")-y("ArrowDown","KeyS"),turn:y("ArrowLeft","KeyA")-y("ArrowRight","KeyD")}};function l(y,O){let U=.59*x/me(1,He(y,O));r.classList.toggle("held",!!(y||O)),i.style.transform=y||O?"translate("+y*U+"px,"+O*U+"px)":""}function w(){u=null,c=null,Object.assign(f,{active:!1,x:0,y:0}),r.style.transform="",r.classList.remove("roving"),l(0,0)}function b(){p.clear(),t.target=null,w()}function h(y){!y||t.end>=0||(b(),t.target={...y,born:t.clock},d=0,o.focus({preventScroll:!0}))}function m(y){if(p.size)return n();if(c)return t.steady&&!t.first?c.screen:c.follow;if(!t.target)return null;let{x:O,z:U}=t.s.deck,g=t.target.x-O,C=t.target.z-U,R=He(g,C);return d=R>(t.target.dist??1e6)-5e-5?d+y:0,t.target.dist=R,R<.034||d>1.8?(t.target=null,null):{x:g,z:C,power:ie(R/.4,.1,1)}}function v(y){if(y.defaultPrevented||y.metaKey||y.ctrlKey||y.altKey||y.target.closest?.("#editions"))return;if(Ye("settings").open){y.code==="Space"&&!y.target.closest("input,button,select")&&(y.preventDefault(),Ye("settings").close());return}if(a())return;let O=y.target.closest?.("a,button,input,select,#map");if(t.arrival>=0){if(O&&(y.code==="Enter"||y.code==="Space")||y.repeat||y.isComposing||/^(Tab|Shift|Alt|AltGraph|Meta|Control|CapsLock|NumLock|ScrollLock|Fn|FnLock)$/.test(y.key))return;if(e.take(),!ha.has(y.code)){y.preventDefault();return}}if(t.end>=0){!O&&(ha.has(y.code)||y.code==="Space")&&y.preventDefault();return}if(!(O&&["Space","Enter"].includes(y.code))&&!y.target.matches("select,input"))if(ha.has(y.code)){if(y.preventDefault(),y.repeat||p.has(y.code))return;e.wake(),o.focus({preventScroll:!0}),u&&w(),p.add(y.code),t.target=null;let U=n();x=r.offsetWidth*.5,l(-U.turn,-U.go)}else y.repeat||((y.code==="Escape"||y.code==="Space")&&(y.preventDefault(),e.pause()),(y.code==="KeyV"||y.code==="KeyC")&&e.camera(),y.code==="KeyM"&&e.sound())}window.addEventListener("keydown",v),window.addEventListener("keyup",y=>{if(!p.delete(y.code))return;let O=n();l(-O.turn,-O.go)}),window.addEventListener("blur",b),window.addEventListener("pagehide",b),o.addEventListener("contextmenu",y=>y.preventDefault());function k(y){if(y.button!==0||a()||u)return;if(t.arrival>=0){y.preventDefault(),e.take();return}if(t.end>=0){y.preventDefault();return}y.preventDefault(),e.wake(),o.focus({preventScroll:!0});let O=r.getBoundingClientRect(),U=x=O.width/2,g=O.left+U,C=O.top+U,R=He(y.clientX-g,y.clientY-C),X=R<U+3,L=y.pointerType!=="mouse"&&y.clientY>innerHeight*.5,H=X&&R>.36*U;u={id:y.pointerId,x:H?g:y.clientX,y:H?C:y.clientY,mode:X?"stick":L?"walk":"look",drag:X,cx:g,cy:C,rad:U},o.setPointerCapture(y.pointerId),X&&(t.target=null,p.clear(),N(y))}function N(y){if(y.pointerId!==u?.id||a())return;let O=u,U=y.clientX-O.x,g=y.clientY-O.y,C=He(U,g);if(!O.drag&&C<7)return;if(O.drag||(O.drag=!0,O.mode==="walk"&&(p.clear(),t.target=null,r.classList.add("roving"),r.style.transform="translate("+(O.x-O.cx)+"px,"+(O.y-O.cy)+"px)")),O.mode==="look"){f.active=!0,f.x=ie(U*2.4/innerWidth,-Ce/4,Ce/4),f.y=ie(g*1.3/innerHeight,-.38,.38);return}let R=me(C,O.mode==="stick"?O.rad*.8:58),X=U/R,L=g/R,H=C/R,V=ie((H-.14)*1.25/.86),J=ce=>ce*S(.14,.32,ze(ce)/H),Y=V>0?t.lens.onScreen(J(X),J(L),V):null,G=ce=>Math.sign(ce)*me(0,ze(ce)-.14)/.86,se=-G(X)*(.45+.55*ze(X))*(1.15/1.9);c={screen:Y,follow:{go:ie(-G(L)*1.25,-1,1),turn:se}},l(X,L)}function P(y){if(y.pointerId!==u?.id)return;let O=!u.drag&&y.type==="pointerup"&&!a();w(),O&&h(t.lens.pick(y.clientX,y.clientY,t.s))}for(let y of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(y,P);o.addEventListener("pointerdown",k),o.addEventListener("pointermove",N);function z(y){if(a()||t.end>=0||y.button>0)return;e.wake();let O=s.getBoundingClientRect();h({x:En(((y.clientX-O.left)/O.width-.5)*to),z:Qn(((y.clientY-O.top)/O.height-.5)*Yt)})}return s.addEventListener("pointerdown",y=>{y.isPrimary&&(y.preventDefault(),s.setPointerCapture(y.pointerId),z(y))}),s.addEventListener("pointermove",y=>{s.hasPointerCapture(y.pointerId)&&z(y)}),s.addEventListener("keydown",y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),y.stopPropagation(),e.wake(),h({x:0,z:0}))}),{clear:b,input:m,target:h}}function xr(t){let{s:e}=t,o=Ye("map"),s=o.getContext("2d"),r=o.width,i=o.height,p=s.createImageData(r,i),f=new Uint32Array(p.data.buffer),u=Uint32Array.from(f,(b,h)=>4*(Math.floor(Math.floor(h/r)*e.rows/i)*e.cols+Math.floor(h%r*e.cols/r))),c=matchMedia("(pointer:coarse)"),x=()=>{Ye("hint").textContent=c.matches?"Drag to steer or tap the grass":"Click the grass or use the arrow keys"};x(),c.addEventListener("change",x);let d=-1,a=0,n=0,l=0;function w(b=!1){let h=e.phase==="ready";if(Ye("meter").hidden!==h&&(Ye("welcome").hidden=!h,Ye("meter").hidden=h,b=!0),h){d=-1,a=n=l=0,Ye("percent").textContent!=="0%"&&(Ye("percent").textContent="0%");return}if(t.clock-d<.08&&!b||t.end>=0&&!t.skip&&!t.curtain)return;d=t.clock;let m=Math.floor(e.progress()*100+1e-5);(a!==m||b)&&(Ye("percent").textContent=m+"%",a=m);let v="";Math.floor(m/25)>n&&(n=Math.floor(m/25),v=n*25+"% mown. "),e.picked>l&&(l=e.picked,v+="Daisy "+l+" of 3. The mower now cuts a wider stripe."),v&&!t.curtain&&(Ye("announce").textContent=v);for(let k=0;k<f.length;k++)f[k]=e.mask[u[k]]?4203666118:3693888551;s.putImageData(p,0,0),s.save(),s.translate(r*(.5+e.deck.x/to),i*(.5+e.deck.z/Yt)),s.rotate(Ce-e.angle),s.beginPath(),s.moveTo(0,-10),s.lineTo(7,7),s.lineTo(0,4),s.lineTo(-7,7),s.closePath(),s.fillStyle="white",s.strokeStyle="#193623",s.lineWidth=2,s.fill(),s.stroke(),s.restore()}return{update:w}}import*as St from"../vendor/three.module.min.js";function br(t,e,o,s,r){let i=1,p=1,f=-1,u=2.14,c=0,x=0,d=0,a=[];function n(){let v=t.phone?f>=5?362e3:f>=4?534e3:141e4:f>=5?818e3:f>=4?128e4:t.quality==="high"?4915200:2384e3,k=t.phone&&f===0&&(t.first||t.enteringFirst),N=Te(k?u:t.phone?1.5:2,devicePixelRatio,Math.sqrt(v/(i*p)));e.setDrawingBufferSize(i,p,N)}function l(v,k){i=v,p=k,n(),w()}function w(){x=d=c=0}function b(v){if(w(),v===f)return;f=v,t.detail=v,v>0&&r.halation.setSize(4,4),o.uniforms.uFleece.value=v<2?t.phone?5:9:v<5?t.phone?2:3:1;let k=v<3?t.phone?1536:2048:v>=5?768:1024;o.shadow.setSize(k,k),s.amount(v<4?1:v===4?.794:.628),i>1&&n()}function h(){a.length=0,r.samples(t.quality);let v=u<2.14&&i>1&&f===0;u=2.14,b(t.quality==="low"?4:0),v&&f===0&&n()}function m(v){if(t.quality!=="auto"||f===5||t.photo||t.end>=0||t.stopped||(c+=Te(.106,v),x++,v>.0246&&d++,c<2))return;let k=x/c,N=d/x;if(a.length===12&&a.shift(),a.push({level:f,fps:k,missed:N}),k>=48.5&&N<=.244){w();return}t.phone&&t.first&&f===0&&u>2&&k>=40&&e.domElement.width>1.94*i?(u=1.84,n(),w()):b(f+1)}return h(),{resize:l,reset:h,sample:m,history:a,get level(){return f}}}var Vn=1.69,e1=[[500,500,488,463,451,423,382,177,0,0,0,0,0,0,0,0,0],[500,500,489,465,447,434,385,342,175,0,0,0,0,0,0,0,0],[500,500,492,467,448,430,402,335,283,162,0,0,0,0,0,0,0],[500,500,495,471,446,430,401,370,303,246,159,0,0,0,0,0,0],[500,500,497,478,448,421,403,365,328,259,193,113,0,0,0,0,0],[500,500,496,480,458,425,387,362,323,286,220,149,47,0,0,0,0],[500,500,496,480,460,436,403,356,312,262,211,154,75,0,0,0,0],[500,500,493,476,458,432,403,371,326,275,206,138,40,0,0,0,0],[500,497,491,473,455,431,402,365,326,281,228,166,85,0,0,0,0],[500,495,483,461,441,413,382,347,301,251,184,120,19,0,0,0,0]];function wr(t,e,o,s,r){return(t+4*e+o+r*(3*(o-t)+r*(3*(t-2*e+o)+r*(s-t+3*(e-o)))))/6}function Cs(t,e,o){let s=e1[t>9?18-t:ze(t)];return wr(s[ze(e-1)],s[e],s[e+1],s[e+2],o)}function gr(t,e,o){if(t<=-.105)return 0;let s=me(0,-t/.0075),r=Be(s),i=s-r,p=ct(o,e)*5.7295779513,f=Be(p);return 1e-4*wr(Cs(f-1,r,i),Cs(f,r,i),Cs(f+1,r,i),Cs(f+2,r,i),p-f)}function Ms([t,e,o,s]){let r=.20525*(t+e+o+s),i=.12374947/Wt.radius*(t+o-e-s),p=.43728*(o+s-t-e);return{heave:r,rake:i,bank:p}}function Ns(t,e,o,s,r){if(r.fill(0),ze(t)<2.824&&ze(e)<2.974)return!1;for(let i=0;i<4;i++){let p=i<2?-.283:.283,f=i%2?Wt.front:-Wt.back,u=ze(t+p*s+f*o)-3.4,c=ze(e-p*o+f*s)-3.55;r[i]=me(gr(u,ze(s),ze(o)),gr(c,ze(o),ze(s)))}return!!(r[0]+r[1]+r[2]+r[3])}var Sr=[-1,1],xa=je(0,.491,0),va=(t,e)=>Jt(-t*e),qr=je(0,1.235,0),zr=(t,e)=>je(.13*t,.001,e),kr=t=>t<0?-1:1;function Kr(t,e,{blink:o=!1,grin:s=0,lift:r=0,query:i=0,trail:p=0,wipe:f=0,swipe:u=0,spring:c=0,fluff:x=0,follow:d=null,laugh:a=0}={}){let n=t.bones;for(let l=ot.head;l<=ot.crown;l++)n[l].copy(e);if(n[o?ot.bead:ot.lid].copy(Nt),a>.075){let l=1-.397*Te(1.2,a),w=mt(je(0,1.014,0),je(0,1.014,.00227*a),$e(),je(1,l,1));n[ot.lip].copy(e).multiply(w),n[ot.lipMid].copy(n[ot.lip]),n[ot.grin].copy(n[ot.lip]),n[ot.jaw].copy(n[ot.lip]).multiply(To().makeTranslation(0,.0045-.0288*a/l,-.0021*a))}else n[ot.lip].copy(Nt),n[ot.jaw].copy(Nt);n[ot.grin].multiply(Dt(je(0,1.081,0),$e(-s*.052))),n[ot.lipMid].multiply(Dt(je(0,1.081,0),$e(s*.012)));for(let l of Sr){let w=n[l<0?ot.browL:ot.browR];if(w.multiply(Dt(je(0,1.108,0),$e(-r*.067-i*l*.041))),w.multiply(Dt(je(.115*l,1.209,.208),$e(0,0,-.073*l*s-.116*i))),f>.86){let b=S(.916,1,f)*(l<0?S(.374,.748,u):.5*S(.213,0,u));w.multiply(To().makeTranslation(-.003*b,.002*b,-3e-4*b))}for(let b=0;b<3;b++){let h=d?.[b],m=h?h[0]:p*(b===2?1.24:b===1?.847:1),v=h?h[1]:c*(b===2?1.17:b===1?.81:1),k=h?h[2]:x,N=n[ot.waves[b][l<0?0:1]],P=m*(.959+.041*l),z=v*l*.2528+m*.434,y=h?.[3]||0,O=y*(b===0?.032:b===1?.014:.076),U=l>0&&b===2,g=je((l*.022-.013)*y*.064,qr.y+O*(U?.383:.693),-O*(U?.367:.779));N.copy(e).multiply(mt(qr,g,$e(v*.46444+m*l*.176,P,z),je(1+.24*k,1+k,1+.31*k)))}}}function Wr(t,e,o,s,r,i,p=.074,f=.011){let u=t.bones,c=wo(e),x=xt(Eo,e),d=xt(ts,e),a=xt(ln,e),n=s.clone().sub(o),l=n.length();n.normalize();let w=i.clone().addScaledVector(n,-i.dot(n)).normalize(),b=o.clone().lerp(s,ie(.5+.0042/(l*l),.5,.604));b.addScaledVector(w,ie(Math.sqrt(me(1e-4,.16*.16-b.distanceToSquared(o))),f,p)),u[c.arm].copy(Zo(x,d,o,b)),aa(u,e,o,b,s,r),u[c.hand].copy(Nt),e<0&&u[ot.mug].copy(Nt),u[c.relaxed].copy(mt(a,s,r)),u[c.cuffPin].copy(u[c.relaxed])}function t1(t,e,o,s,r){let{s:i,t:p,swing:f}=e,u=t.foot(e,o),{x:c,y:x,z:d,yaw:a}=u,n=K(p*Ce),l=K(a)*c+$(a)*d,w=s.move,b=s.dir,h=t.legs[i<0?1:0].world,m=ze(Ae(h.a-e.world.a)),v=S(.632,.164,m)*S(1.032,.142,ze(a))*(1-.821*S(.163,.774,ze(s.turn)))*S(-.41,.47,s.speed+.147*s.hello),k=we(.371,.581,v),N=l<0?k*S(-.069,-.196,l):-.236*S(.061,.172,l),P=b<0?1-p:p,z=(I,D,ee)=>{let te=.241*(S(0,.12,I)*(1-S(.26,.557,I)))*v*S(.412,.08,m)*S(.042,-.057,D),ye=k+we(.106,.147,v)*K(Ce*ie(I/.489))-S(.152,.826,I)*(k+.247)+te,ke=f*(.033+.013*w-.029*v*S(.143,.598,ye))*ee,ge=we(ye,N,S(.039,.166,D)*S(-.18,.23,ye-N));return{pitch:we(N,ge,ie(f*ee*2.85))*w,y:ke}},y=z(P,l,n);if(e.exposure!==s){let I=me(0,.135-s.delay*3.733333333333333)*v*ie(s.speed),D=Te(1,P+I),ee=l-.375*I,_=ee+.75*f*(S(0,.977,D)-S(0,.977,P));e.held=e.ground?{pitch:w*(ee<0?k*S(-.069,-.196,ee):-.236*S(.061,.172,ee)),y:0}:z(D,_,K(Ce*D)),e.exposure=s}let O=S(.559,.112,me(m,ze(a)))*S(.591,.141,ze(t.turn))*S(.132,-.012,l)*S(-.23,.822,s.speed),U=f*S(.02,.191,P)*(1-S(.666,.969,P)),g=O*we(.391,.491,U),C=y.pitch+ie(e.held.pitch-y.pitch,-g,g),R=O*f*(.017+.021*U),X=y.y+ie(e.held.y-y.y,-Te(R,.72*y.y),R),L=C>0?.193:-.097,H=K(e.world.a),V=$(e.world.a),J=K(C),Y=$(C),G=C*(.007512-26e-6*i-.011946*ze(C)+C*(-.00256-375e-6*i+(.015557+172e-6*i)*ze(C)+C*(.011377+C*(-.027689+.010985*C)))),se=L+.067*J+(.046-L)*Y+G,ce=e.world.x+se*H+i*.011*V,F=e.world.z+se*V-i*.011*H,ae=e.world.h+.001+X+.067*Y-(.046-L)*J,B=e.shoe,le=B&&r>0?1/r:0,be=le?ie((ce-B.left)*le,-3.5,3.5):0,ne=le?ie((ae-B.up)*le,-1.3,1.3):0,E=le?ie((F-B.front)*le,-3.5,3.5):0;e.shoe={x:c+K(a)*G,y:x,z:d+$(a)*G,yaw:a,along:l,weight:w,lift:n,swingHeight:X,pitch:C,toe:L,a:H,b:V,u:J,v:Y,left:ce,front:F,up:ae,vx:be,vy:ne,vz:E}}function o1(t,e,o){let{s,swing:r}=e,i=t.bones,p=wo(s),{x:f,y:u,z:c,yaw:x,along:d,weight:a,lift:n,swingHeight:l,pitch:w,toe:b}=e.shoe,h=i[p.shoe];h.copy(mt(zr(s,0),je(f,u+.001+l,c),$e(0,x))),h.multiply(Dt(zr(s,b),$e(w)));let m=xt(zn,s),v=xt(es,s),k=xt(rn,s),N=m.clone().applyMatrix4(i[ot.hips]),P=k.clone().applyMatrix4(h),z=we(o.hips,x,.472),y=P.clone().sub(N),O=y.length();y.normalize();let U=je(K(z),0,$(z));U.addScaledVector(y,-U.dot(y)).normalize();let g=ie(Math.sqrt(me(0,.204*.204-.25*O*O)),.009,.106);Ea(i,s,N,P,y,U,we(.01,g,me(a,o.dip)),o.hips,x);let C=we(x,z,.15),R=(o.hem[s<0?0:1]-d)*.069,X=P.clone().add(je(K(C)*R,.002*n,$(C)*R)),L=je(0,1,0).transformDirection(i[p.shin]),H=ct(L.x*K(C)+L.z*$(C),L.y),V=.925*w+.167*n*r,J=H+ie(V-H,-.231,.216),Y=L.z*K(C)-L.x*$(C),G=ie(Y-ie(Y,-.19,.19),-.24,.24);i[p.hem].copy(mt(k,X,$e(J,C,G)))}var Lr=[1,16,17,18,19,23,24,25,26,34,35,36,37,38,39];function Tr(t,e,o,s,r,i){let p=t.bones,{move:f,bob:u,hips:c,hello:x}=s,d=r?0:s.wipe,a=1-.72*d,n=r?0:s.effort*(s.openingBrace??1),l=n*(1-x),w=s.stride,b=(.045+.006*f)*a+.008*n+(.057*w-.016)*l,h=je(.021*x,xa.y+u+b,-.032*a+.009*x+.006*f-.018*d+(.008-.022*w)*l);p[ot.hips].copy(mt(xa,h,$e(.034*f,c+.056*x*n,-.015*x+.023*l),je(1+.045*a+.069*n+.066*l,1,1+.092*a+.111*n)));let m=K(e.angle),v=$(e.angle);for(let k of o.legs){let z=function(y,O,U,g,C){let R=p[O].elements,X=P[y],L=R[0]*U*k.s+R[4]*g+R[12],H=R[2]*U*k.s+R[6]*g+R[14],V=e.x+v*L+m*H,J=e.z-m*L+v*H,Y=o.ground+R[1]*U*k.s+R[5]*g+R[13],G=i>0&&X.r?1/i:0;X.vx=G?ie((V-X.x)*G,-3.5,3.5):0,X.vy=G?ie((Y-X.y)*G,-1.3,1.3):0,X.vz=G?ie((J-X.z)*G,-3.5,3.5):0,X.x=V,X.z=J,X.y=Y,X.r=C};o1(t,k,s);let N=wo(k.s),P=k.pins||=Array.from({length:5},()=>({}));z(0,N.hem,.13,.16,.165),z(1,N.shin,.126,.224,.145),z(2,k.s<0?35:38,.113,.295,.127),z(3,N.thigh,.107,.38,.126),z(4,ot.hips,.106,.475,.126)}Object.assign(t,{base:h,rise:b,hold:a,brace:n,reachUp:l,stride:w,first:r})}function n1(t,e,o,s,r,i,p=!1,f=16/9){let u=t.bones,c=s.rig;p!==c.first&&Tr(c,o,s,r,p,0);for(let G of Lr)u[G].copy(c.bones[G]);let{move:x,turn:d,twist:a,bend:n,tip:l,nod:w,look:b,hello:h,wipe:m,swipe:v}=r,{base:k,rise:N,hold:P,brace:z,reachUp:y,stride:O}=c,U=$e(n+z*(.017+.077*h),a*(1-.401*(1-O)*y)-(.019+.132*O)*y,-d*.121-.024*h+z*(.053*h-.024));u[ot.body].copy(mt(xa,k,U,je(1+.005*h+.081*P+.07*z+.046*y,1-N/.394,1+.153*P+.091*z+.082*h)));let g=xt(ws),C=g.clone().applyMatrix4(u[ot.body]);C.y-=.021*h+.002*y;let R=r.attention,X=$e(w+z*(.06*h-.065)-.151*R,b+.052*R,l-z*(.037+.016*h)-.139*R);C.z-=.004*h;let L=K(Ce*m);C.x+=.054*m+.041*L,C.y+=.042*m+.022*L+.011*S(0,.08,m)*(1-m),C.z+=.064*m,C.y+=.021*R;let H=1+.022*z*h-.012*z-.023*y,V=je(H,1-z*(.061-.034*h)-.019*R,H);Kr(t,mt(g,C,X,V),r);let J=je(0,.793,0),Y=je(0,.985,0);u[ot.neck].copy(Zo(J,Y,je(0,.804,0).applyMatrix4(u[ot.body]),je(0,.976,.007).applyMatrix4(u[ot.head]))).scale(je(.982,1,.982));for(let G of s.legs){let{s:se}=G,ce=xt(Eo,se).applyMatrix4(u[ot.body]),F=r.board??(p?1:0),ae=xt(gs,se).lerp(xt(Ia,se),F).applyMatrix4(e.bones[ot.handle]);ae.y-=s.ground,ce.y+=.007*z,ce.z-=.009*y;let B=ie(ce.z,-.051,.019),le=ce.z-B;if(ce.z=B+le/(1+ze(le)*13.6),se>0||m<=0){let ee=we(.323+.037*h-.098*x+.039*se*d-z*(.164-.117*h),.027-.201*S(.685,1.62,f)-.026*x+se*(.017*d-.197)*S(.56,1.35,f),F),_=$e(-Ce/2-ee).premultiply(i),te=.029+.016*d*se+z*(.032-.007*h);ra(t,se,ce,ae,_,te,.076-.007*x-.012*z-.014*y,z,h);continue}ce.x-=.053*m,ce.y-=.01*m,ce.z-=.044*m;let be=ae.add(je(0,.016,-.071)),ne=$e(-Ce/2-.622*(1-m)-1.753*m,b*m,.604*m),E=je(.006,-.053,.005).applyQuaternion(ne),I=je(.031-.174*v,1.211+.015*K(Ce*v),.2999-.004*v+.008*S(.23,.71,v)+.001*K(Ce*v)-.007*S(.762,1,v)).applyMatrix4(u[ot.head]).sub(E);be.lerp(I,m).add(je(-.194,.019,.01).multiplyScalar(K(m*Ce)));let D=be.clone().sub(ce);D.length()>.353&&be.copy(ce).add(D.setLength(.353)),Wr(t,se,ce,be,ne,je(-1,.012,.245),.14,.011+.066*S(.13,.768,m))}}var ya=je(0,.269,.758);function Zr(t,e,o,s,r,i,p,f=0,u=null,c=0,x=null){let d=t.bones,a=.004*p,n=s*Ie;d[ot.deck].makeTranslation(0,a*.46*K(n*16.23)+f,0),d[ot.motor].makeTranslation(a*.47*K(n*12.23),a*K(n*16.23)+f,a*.33*$(n*18.3));let l,w=0,b=0;if(x){let z=Ms(x),{heave:y}=z;w=z.rake,b=z.bank,l=mt(je(0,.163,1),je(0,.163+y,1),$e(w,0,b));for(let O of[ot.deck,ot.motor])d[O].premultiply(l)}let h=u?ie(.189*u.bob+.00284*u.speed,-.009,.005):0,m=u?ie(u.turn,-1,1):0,v=ya.clone();l&&v.applyMatrix4(l);let k=$e(h+(u?.braced||0)-.868*f-.692*(v.y-ya.y),.0056*m,-.011*m+.312*b);v.y+=f,d[ot.handle].copy(mt(ya,v,k)),d[ot.cable].copy(d[ot.handle]);let N=d[ot.cable].elements;N[12]+=c,N[13]+=.186*c+a*.42*K(n*9.051),N[14]-=.302*c;let P=je(0,.207,.543);d[ot.box].copy(mt(P,je(0,.207-.009*o+f,.543),$e(),je(1+.137*o,1+.034*o,1+.0103*o))),l&&d[ot.box].premultiply(l);for(let z=0;z<4;z++){let y=d[ot.feet[z]];if(y.copy(Dt(xt(na[z]),$e(e[z]))),x?.[z]){let O=x[z],U=y.elements,g=1-Vn*O;U[1]*=g,U[5]*=g,U[9]*=g,U[13]=U[13]*g+O}}for(let z=0;z<3;z++){if(z>=r){d[ot.stars[z]].copy(Nt);continue}let y=z===r-1?S(.474,.724,i):1,O=xt(os(z)),U=K(Ce*y),g=y+.471*U;d[ot.stars[z]].copy(mt(O,O.clone().add(je(0,.011*U+f+a*.46*K(n*16.23),0)),$e(0,-.14*U),je(g,g,g))),l&&d[ot.stars[z]].premultiply(l)}return k}function Vr(t,e,o){let s=mr();s.rig={bones:[]};for(let V of Lr)s.rig.bones[V]=To();let r=[0,0,0,0],i=new Float64Array(4),p=Array.from({length:4},()=>je()),f=new Lt,u=new Lt,c=new Lt,x=new Lt,d=0,a=0,n=0,l=null,w=-10,b=-10,h=-1,m,v,k,N,P,z=-10,y=0,O=0,U=0,g=0;function C(){m=So(t),s.reset(m),d=a=n=0,l=null,w=-10,b=-10,r.fill(0),h=-1,k={...t.s.deck,a:m.angle},N=0,P=[0,0],z=-10,y=0,O=U=g=0,f.reset(0),u.reset(0),c.reset(0),x.reset(0),v=null}function R(V,J){let Y=So(t),{clock:G,s:se}=t,ce=Ae(Y.angle-k.a),F=se.deck.x-k.x,ae=se.deck.z-k.z,B=F*K(Y.angle-ce*.5)+ae*$(Y.angle-ce*.5),le=He(F,ae)>.245||ze(ce)>.5;if(le)h=-1;else for(let Zt=0;Zt<4;Zt++)r[Zt]+=(B-ce*na[Zt][0])/.12;if(V>0&&!t.reduced){let Zt=ie(se.turn-n,-V*15.8,V*15.8);n=se.turn,a=(a+.277*Zt-386*d*V)*va(V,10.51),d=ie(d+a*V,-.023,.021)}else t.reduced&&(a=d=0);k={...se.deck,a:Y.angle};let be=V>0&&ze(ce)+He(Y.x-m.x,Y.z-m.z)>1e-4?dr(t,Y,J,So):null;if(s.update(Y,V,G,be),V>0&&!le&&se.phase==="mowing"&&t.end<0&&G>.092){for(let Zt of s.legs)if(Zt.landed===G){let{x:Ft,z:Io,h:No}=Zt.anchor,gn=.486+.514*S(.06,1.362,s.velocity.x),wn=.926+.048*Zt.s+.061*K(G*11.061);t.note?.(No>.022?"brick":"felt",Ft,Io,gn*(t.first?.636:1),wn)}}m=Y;let ne=se.phase==="mowing",E=s.velocity.x;ne&&E>.081?(U||(O=G),U=1):E<.03&&(U=0),ne||(y=G),g=we(g,ne?1:0,1-va(V,12));let I=-.082+.092*K(G*1.21)+s.turn*.419,D=0,ee=3.664,_=0,te;for(let Zt of se.daisies){if(Zt.picked)continue;let Ft=Ln(Zt);if(Ft?.sink>.4)continue;let Io=Zt.x+(Ft?.x||0)-m.x,No=Zt.z+(Ft?.z||0)-m.z,gn=Ae(ct(Io,No)-m.angle),wn=He(Io,No);ze(gn)>2.202||wn>ee||(ee=wn,te=Zt,_=gn)}if(b=me(b,G+.581*S(.296,.726,ze(se.turn))),te&&ne){G>=b&&ee<2.902&&ze(_)<1.823&&se.time>.474&&(te!==l||G-w>4.213&&U)&&(l=te,w=G);let Zt=te===l?Je(.011,.174,.49,1.021,G-w):0;D=S(3.842,2.323,ee)*S(2.202,1.423,ze(_))*(.089+.911*Zt),I=we(I,ie(_,-1.261,1.261),D*.865)}let ye=te===l?Je(0,.136,.275,.597,G-w):0,ke=te===l?Je(.163,.433,.675,1.176,G-w):0;f.to(ie(I,-1.325,1.245),13,V);let Oe=(ne?Te(G-t.lastMove,s.still):0)%14.67,Ze=ne&&!t.first&&!t.reduced&&t.end<0?Je(7.52,8.073,8.79,9.35,Oe):0;u.to(Ze,Ze?26:28,V),c.to(!t.first&&!t.reduced?Je(7.22,7.704,9.26,9.881,Oe):0,Oe?24:20,V),x.to(t.first?0:Je(3.93,4.48,5.626,6.268,Oe),Oe?23:16,V);let xe=Be(G*12+1e-6),j=xe/12,Z=s.phase,q=t.reduced?.45:1,T=m.welcome,de=se.time,ue=G-t.lastPick;((t.enteringFirst?G>3.604&&G<3.697||G>4.89&&G<4.98:t.arrival>=0?G>1.899&&G<2.004:G%5.917>3.19&&G%5.917<3.31)||G%8.82>6.813&&G%8.82<6.923||de>.114&&de<.234||ue>.117&&ue<.237||Oe>4.24&&Oe<4.36)&&G-z>.69&&(z=G-.5*V);let Q=G-z<.12||u.x>.573;if(xe===h){v.blink=Q||v.wipe>.641,X(V);return}let oe=ie(me(s.height,E*.543)),A=G-O,re=Je(-.044,.098,.174,.493,A)*U,ve=G-s.lastStop,he=ve<.62?K(14.36*ve)*va(ve,5.41):0,fe=s.swing*$(Ce*Z)*oe*s.direction,M=ie(s.forward.x/1.4,-.68,1.26),pe=s.lean.x,Se=K(j*2.437+.225)+.3*K(j*4.95),Ke=(.038*(.5-.5*$(Ie*(Z-.103)))-.036)*oe+.00448*Se-.023*re-.021*he,Me=Je(.024,.516,1.021,1.608,ue),Fe=x.x,Ne=me(Me,Fe),Pe=t.enteringFirst?S(3.408,4.348,j):t.arrival>=0?S(1.794,2.93,t.arrival):1,De=t.enteringFirst?Je(1.72,2.384,3.628,4.104,j):t.arrival>=0?Je(.296,.947,1.738,2.281,j):0,Ee=t.enteringFirst?Je(3.617,4.208,4.904,5.521,j):Pe*(1-S(.043,.663,de)),Re=t.enteringFirst?an(t.lens.camera.aspect):S(1.156,1.696,t.lens?.camera?.aspect??1.778),Ue=me(Ee,Ne),lt=c.x*Je(8.852,9.24,9.48,9.836,Oe),dt=t.curtain,Ve=dt&&!t.first?j-dt.start:-1,We=t.skip?Je(.097,.48,.661,1.088,Ve):0,Qe=dt?Je(.045,.298,.571,.871,Ve-dt.drop):0,Le=dt?Je(-.156,.139,.757,1.069,Ve-dt.drop):0,Ge=t.enteringFirst?.253*T+.727*Je(3.957,4.37,5.054,5.745,j):me(.388*lt,(.443-.011*Re)*T,Ne,ke*.524,.792*De,Le*.92),Xe=Oe>7.41&&Oe<10?S(8.161,8.756,Oe):u.x>.027&&v?.swipe||0,_e=ie(u.x),et=_e<.047||t.first?0:_e,at=s.pelvis(m,.083*fe+.157*T-.178*Ne-.186*c.x,v?.hips),rt=.042*fe+.071*pe+s.angle.x*.161,ft=ie(rt*(1-.56*Ne)-(.422-.348*Re)*T*(.629+.371*Pe)-.612*Ne-.614*c.x,-.698,.401);ft=ie(ft,at-.844,at+.819),h>=0&&(ft=ie(ft,v.twist-.223,v.twist+.231));let ht=we(.042+.103*M+.057*re+.096*he+.022*oe*K(Ie*Z)-.018*et,.038+.062*De,T),it=q*((.104+.064*Re)*T-.123*pe+.021*Se+.121*Ne+.188*et+.093*De+.067*ke*kr(_)),vt=q*(.068+(.144-.134*Re)*D+.031*Se-.03*Re*oe+.024*oe*$(Ie*Z)+.042*re-.022*pe);vt=we(vt,-.024-(.048-.023*Re)*T+.026*K(j*1.81)+.1*Je(.326,.451,.57,.801,ue),Ue)+.426*et+.332*De,t.enteringFirst&&(vt+=.064*Ee+.183*Je(4.333,4.581,4.596,4.804,j)-.035*Je(4.626,4.887,4.914,5.086,j)),vt+=.115*We-.176*Qe;let zt=t.enteringFirst?-1.127+.141*Re:-1.855+.4357*S(.69,1.567,t.lens?.camera?.aspect??1.778)-.019*Re,yt=we(Pe<1?-.217+.14*De:f.x*(1-.253*Re),zt+.037*K(j*2.68),Ee);if(yt=we(yt,-2.035-.052*K(j*4.28),Ne),yt=we(yt,-1.76+.176*Xe,c.x),yt=we(yt,-.273,.607*We),yt+=.113*Qe,h>=0){yt=ie(yt,v.look-.414,v.look+.407);let Zt=Ae(m.angle+yt-N);yt+=ie(Zt,-.528,.528)-Zt}yt=ie(yt,ft-1.459,ft+1.439);let ao=m.angle+yt,Lo=h<0?0:Ae(N-ao),Bt=[q*ie(Lo,-.653,.653),...v?.lag??[0,0,0,0,0]].slice(0,6),ro=q*ie(.338*(M-(v?.speed??M))-.031*oe*K(Ie*(Z-.22))-.086*he,-.175,.164);N=ao;let fo=q*(-.031*oe*K(Ie*(Z-.24))+.036*re+.01*Se),[ho,bo,Uo,Bo,tn,on]=Bt,po=.346*ho+.314*bo+.026*Uo-.118*Bo-.044*tn,Qs=.45*ho+.105*bo-.068*Uo-.027*Bo,_s=.22*ho+.382*bo+.184*Uo-.056*Bo-.106*tn-.059*on,Rn=v?.spring??ro,Jn=v?.fluff??fo,Mo=q*M*(1-.77*Ne)*.956,vs=[[ie(po,-.417,.417),ro+.118184*Mo,fo,Mo],[ie(Qs,-.327,.327),.844*ro+.051271*Mo,.77*fo,Mo],[ie(_s,po-.139,po+.139),.787*ro+.619*Rn+.157289*Mo,fo+.73*Jn,Mo]],Dn=P;P=s.legs.map(Zt=>{let Ft=s.foot(Zt,m);return Ft.x*K(Ft.yaw)+Ft.z*$(Ft.yaw)});let bn=Re*(1-me(Ne,c.x,et)),Hn=S(.285,.837,M)*(1-.832*S(.169,.919,ze(pe)))*(1-.73*S(.26,.996,ze(at))),ys=h<0?Hn:ie(Hn,v.stride-.467,v.stride+.316),Yn=q*(Re+(1-Re)*.466)*(1-me(Ne,c.x,et))*oe*(1-T)*(.513+.487*S(.078,.53,-yt)),xs=v?we(Yn,v.attention,.19):Yn;v={k:xe,openingBrace:t.enteringFirst?1-S(5.86,6.576,j):1,delay:me(0,G-j),effort:bn,stride:ys,attention:xs,braced:t.first?0:.027*T*bn,move:oe,bob:Ke,turn:pe,twist:ft,hips:at,bend:ht,tip:it,nod:vt,look:yt,hello:T,speed:M,dir:s.direction,blink:Q,grin:Ge,lift:Ne+.537*ye-.47*re+.161*T-.49*et+.121*lt+.55*De+.58*Qe,query:Fe+.364*We+.317*ye*kr(_)+.081*T+.524*Me-.59*et-.324*De,trail:po,spring:ro,fluff:fo,lag:Bt,follow:vs,wipe:et,swipe:Xe,dip:ie(-Ke/.051),hem:Dn},h=xe,X(V)}function X(V){for(let J of s.legs)t1(s,J,m,v,V);Tr(s.rig,m,s,v,!!t.first,V),t.trainers=t.end<0?s.legs:null,t.end<0&&(t.stance=m)}function L(){let{s:V,first:J,clock:Y}=t;m||C(),h<0&&R(0,null),sa(e,o,"drive");let G=Ns(V.deck.x,V.deck.z,K(m.angle),$(m.angle),i);t.axles=G?i:null;let se=t.enteringFirst?Math.floor(t.arrival*12+1e-5)/12:-1,ce=se<0?0:-.005*Je(.373,.523,.607,.721,se)+.0137*Je(.582,.745,.756,.914,se)+.0083*Je(.893,.999,1.008,1.249,se)+.0036*Je(1.203,1.325,1.341,1.54,se),F=Zr(o,r,V.progress(),Y,V.picked,Y-t.lastPick,g,(t.bump||0)+ce,t.reduced?null:v,d,G?i:null);v.board=t.enteringFirst?S(5.769,6.692,t.arrival):null,n1(e,o,m,s,J&&v.wipe?{...v,wipe:0}:v,F,J,t.lens?.camera?.aspect),e.uniforms.uOnlyArms.value=J?1:0,e.root.position.set(m.x,s.ground,m.z),o.root.position.set(m.x,0,m.z);for(let ae of[e,o])ae.root.rotation.y=m.angle,ae.sync();H(),t.stance=m}function H(){let V=0;for(let J of Sr){let Y=e.bones[wo(J).shoe];for(let G of[-.045,.138])p[V++].set(J*.141,.001,G).applyMatrix4(Y).applyMatrix4(e.root.matrixWorld)}t.soles=p}return C(),{step:R,show:L,reset:C,feet:s,spin:r,travel:i,contacts:H,get p(){return m},get pose(){return v},get driving(){return g}}}import*as Ps from"../vendor/three.module.min.js";import*as Ot from"../vendor/three.module.min.js";var is=()=>new Ot.Vector3,jr=`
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
`,s1=`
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
`;function a1(t,e,o,s){let r=new Ot.BufferGeometry;for(let n of["position","normal","tangentU","roll"])r.setAttribute(n,t.getAttribute(n));let i=new Ot.BufferAttribute(new Float32Array((o+1)*e*4),4),p=ut(57389),f=[],u=5,c=Math.floor(e/u),x=[];for(let n=0;n<=o;n++)for(let l=0;l<u;l++)for(let w=0;w<c;w++){let b=l*c+w,h=n*e+b,m=(n+u-l)%u;(!n||m===0)&&(x[b]={side:p()>.5?Ce:0,start:p(-2.17,2.17),rate:p(-1.139,.41),twist:p(-.711,.988),rise:p(.249,.817)*(p()<.113?1.98:1),dye:p(.72,1.43)});let{side:v,start:k,rate:N,twist:P,rise:z,dye:y}=x[b],O=m/(u-1),U=K(Ce*O),g=.428+z*U,C=k+m*N+P*U;i.setXYZW(h,g*$(C),g*K(C),v,(.557+.414*U)*y),n&&m>0&&f.push(h-e,h)}r.setIndex(f),r.setAttribute("hair",i);let d=new Ot.ShaderMaterial({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
    void main(){gl_FragColor=ink;}`}),a=new Ot.LineSegments(r,d);return a.frustumCulled=!1,a.renderOrder=6,{wisps:a,draw:n=>r.setDrawRange(0,n*c*(u-1)*2)}}function Gs(t,{radius:e=.006,turns:o=18,colour:s=[.38,.221,.112],glow:r=0,capacity:i=144,sides:p=6,cast:f=!1}={}){let u=new Ot.BufferGeometry,c=[],x=2*(p+1);function d(L,H){let V=new Ot.BufferAttribute(new Float32Array((i+1)*x*H),H).setUsage(Ot.DynamicDrawUsage);return u.setAttribute(L,V),V}let a=d("position",3),n=d("normal",3),l=d("tangentU",3),w=d("roll",4),b=[];for(let L=0;L<=i;L++){b.push(is());for(let H=0;H<2;H++)for(let V=0;V<=p;V++){let J=L*x+H*(p+1)+V,Y=Ie*V/p;w.setXYZW(J,$(Y),K(Y),Ie*H*.5,0),L<i&&V<p&&c.push(J,J+1,J+x,J+1,J+1+x,J+x)}}let h=[];for(let L=0;L<=1;L++)for(let H=0;H<2;H++){let V=H*(p+1);for(let J=1;J<p-1;J++)L?h.push(V,V+J,V+J+1):h.push(V,V+J+1,V+J)}let m=h.length/2;u.setIndex(h.concat(c)),u.index.setUsage(Ot.DynamicDrawUsage);let v=0,k={...t.uniforms,uLimits:{value:new Ot.Vector2},uDye:{value:new Ot.Vector3(...s)},uGold:{value:r},uTurns:{value:Ie*o},uRadius:{value:e}},N=new Ot.Mesh(u,new Ot.ShaderMaterial({vertexShader:jr,fragmentShader:s1,uniforms:k}));N.frustumCulled=!1,t.scene.add(N);let P=f?a1(u,x,i,k):null;P&&t.scene.add(P.wisps);let z=f?new Ot.Mesh(u,new Ot.ShaderMaterial({defines:{CAST:1},vertexShader:jr,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",uniforms:k})):null;z&&(t.casters.add(z),z.frustumCulled=!1);let y=is(),O=is(),U=is().set(0,1,0),g=is().set(1,0,0),C=new Float32Array(i+1);function R(L){N.visible=L,z&&(z.visible=P.wisps.visible=L)}function X(L,H,V=e,J=0,Y=null){if(R(L>1&&V>19e-6),!N.visible)return;L=Te(L,i),k.uRadius.value=V;let G=J;for(let ce=0;ce<=L;ce++)H(b[ce],ce/L,ce),ce&&(G+=b[ce].distanceTo(b[ce-1])),C[ce]=G;let se=Y?.ring||0;for(let ce=0;ce<=L;ce++){let F=ce<=se?se-ce:ce,ae=b[F];y.subVectors(b[Te(F+1,L)],b[me(0,F-1)]).normalize(),Y&&F===se&&y.copy(Y.direction),ce?se&&F===se+1&&O.copy(Y.up):O.copy(Y?Y.up:ze(y.y)<.955?U:g),O.addScaledVector(y,-y.dot(O)).normalize(),O.lengthSq()<.6&&O.crossVectors(y,ze(y.y)<.955?U:g).normalize();for(let B=0;B<x;B++){let le=F*x+B;a.setXYZ(le,ae.x,ae.y,ae.z),l.setXYZ(le,y.x,y.y,y.z),n.setXYZ(le,O.x,O.y,O.z),w.setW(le,C[F])}}for(let ce of[a,n,l,w])ce.clearUpdateRanges(),ce.addUpdateRange(0,(L+1)*ce.itemSize*x),ce.needsUpdate=!0;if(k.uLimits.value.set(J,G),v!==L){v=L;for(let ce=m;ce<h.length;ce++)u.index.array[ce]=h[ce]+L*x;u.index.clearUpdateRanges(),u.index.addUpdateRange(m,m),u.index.needsUpdate=!0}return u.setDrawRange(0,h.length+L*p*12),P?.draw(L),G}return R(!1),{lay:X,points:b,visible:R,mesh:N,uni:k,get count(){return v}}}function Or(t,e,o){let s=Gs(e,{glow:.437,radius:.006,turns:17,colour:[.996,.777,.295],capacity:152}),r=new Ps.Vector3,i=r.clone(),p=r.clone(),f=r.clone(),u=new Ps.CubicBezierCurve3(r,i,p,f),c=r.clone(),x=Array.from({length:11},()=>r.clone());function d(){let{s:a,clock:n,lastPick:l}=t,w=n-l;if(t.end>=0||t.reduced||!a.picked||w>.754||w<0){s.visible(!1);return}let b=Te(2,a.picked-1),h=o.root.matrixWorld,m=a.daisies.find(g=>g.picked&&Math.abs(g.age-w)<.082);if(!m){s.visible(!1);return}r.set(m.x,qn+.037,m.z);let v=Ln(m);v&&r.add(v),i.copy(r),i.y+=.562,p.set(-.576,.85,1.136).applyMatrix4(h),f.fromArray(os(b)).applyMatrix4(h);let k=S(.042,.528,w),N=S(.219,.688,w),P=S(.476,.739,w),z=0;for(let g of x)g.fromArray(Aa(b,z++)).applyMatrix4(h);function y(g,C){let R=ie(C)*10,X=Te(9,Math.floor(R));return g.copy(x[X]).lerp(x[X+1],R-X)}let O=me(.006,k-N+P*.296),U=.00684*S(.01,.093,w)*(1-S(.674,.748,w));s.lay(140,(g,C)=>{let R=N+C*O;if(R>1)return y(g,(R-1)/.296);u.getPoint(R,g);let X=K(Ce*R);g.x+=.126*X*K(R*Ie+w*5),g.z+=.161*X*$(R*Ie+w*5),g.addScaledVector(c.subVectors(x[0],f),R*R)},U,w*.4)}return{show:d,gold:s}}import*as Xo from"../vendor/three.module.min.js";function Cr(t){let e=new Float32Array(24),o=new Float32Array([1,1,0,1]);t.glassRect={value:e},t.glassArea={value:o};let s=document.documentElement,r=document.body,i=k=>document.querySelector(k),p=i("#hud"),f=i("#stick"),u=i("#top");if(!p||!u||!f||!window.ResizeObserver)return;let c=matchMedia("(prefers-reduced-transparency:reduce), (forced-colors:active), (prefers-contrast:more)"),x=!1,d=!1,a,n=new WeakSet,l=()=>[i('#top [data-play="mode"]'),f,i("#mow-all"),i("#person"),i("#pause"),i("#start-over")];function w(){x=!1;let k=innerWidth,N=innerHeight,P=k>0&&N>0&&s.dataset.lens==="dew"&&!c.matches&&!u.inert&&!p.inert&&r.dataset.skin==="shelf"&&!r.classList.contains("curtain-call")&&!r.classList.contains("opening")&&!!i(".edition[data-cap]")&&CSS.supports("selector(&)")&&getComputedStyle(f).getPropertyValue("--g-filter")!=="",z=0,y=N;if(e.fill(0),P){let O=0;for(let U of l()){if(!U||(n.has(U)||(h.observe(U),n.add(U)),U===f&&d))continue;let g=U.getBoundingClientRect();g.width<5||g.height<5||getComputedStyle(U).visibility==="hidden"||(e[O++]=g.x+g.width/2,e[O++]=g.y+g.height/2,e[O++]=g.width/2,e[O++]=g.height/2,g.y<N/2?z=Math.max(z,g.bottom):y=Math.min(y,g.top))}}o[0]=k,o[1]=N,o[2]=z?z+14:0,o[3]=y<N?y-12:N,s.toggleAttribute("data-optics",P),f.toggleAttribute("data-moving-glass",d)}function b(){x||(x=!0,requestAnimationFrame(w))}let h=new ResizeObserver(b);h.observe(p),h.observe(u);let m=new MutationObserver(b);for(let k of[r,s,p,u,i("#meter")])k&&m.observe(k,{attributeFilter:["class","inert","data-lens","data-skin","hidden"]});new MutationObserver(()=>{f.classList.contains("roving")?(clearTimeout(a),d=!0,b()):d&&(clearTimeout(a),a=setTimeout(()=>{d=!1,b()},210))}).observe(f,{attributeFilter:["class"]}),addEventListener("resize",b,{passive:!0}),document.fonts.ready.then(b),document.fonts.addEventListener("loadingdone",b);for(let k of document.querySelectorAll("link[rel=stylesheet]"))k.sheet||k.addEventListener("load",b,{once:!0});c.addEventListener("change",b),b()}function Mr(t,e){let o={plate:e.plate};Cr(o);let s=[],r=[];for(let u=0;u<6;u++){s.push(-1,1,0,1,1,0,1,-1,0,-1,1,0,1,-1,0,-1,-1,0);for(let c=0;c<6;c++)r.push(u)}let i=new Xo.BufferGeometry;i.setAttribute("position",new Xo.Float32BufferAttribute(s,3)),i.setAttribute("cap",new Xo.Float32BufferAttribute(r,1));let p=new Xo.ShaderMaterial({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
    `}),f=new Xo.Mesh(i,p);return f.frustumCulled=!1,f.renderOrder=9,t.add(f),f}import*as Kt from"../vendor/three.module.min.js";function Nr(t,e=!1,o=!1){let s=new Kt.DepthTexture(8,8,Kt.UnsignedIntType);s.minFilter=s.magFilter=Kt.NearestFilter;let r=new Kt.WebGLRenderTarget(8,8,{depthTexture:s,samples:o?4:0});function i(N){let P=N==="high"?e?2:4:0;P!==r.samples&&(r.setSize(8,8),r.samples=P)}let p=new Kt.WebGLRenderTarget(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:Kt.LinearMipMapLinearFilter}),f=new Kt.OrthographicCamera(-1,1,1,-1,.001,2),u=new Kt.Scene,c={tiltLens:{value:new Kt.Vector2},gold:{value:p.texture},intensity:{value:0},openingLight:{value:0},plate:{value:r.texture},zPlate:{value:s},stepUV:{value:new Kt.Vector2},lens:{value:new Kt.Vector4},look:{value:new Kt.Vector4}},x=`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,d=new Kt.ShaderMaterial({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:x,fragmentShader:`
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
    }`}),a=N=>new Kt.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:c,vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D plate,zPlate,gold;
      uniform float intensity,openingLight;
      uniform vec2 tiltLens;
      varying vec2 st;
      uniform vec2 stepUV;
      uniform vec4 lens,look;
      ${Kn}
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
          for(int i=0;i<${N};i++){
            d=turn*d;
            vec2 a=st+delta*d*sqrt((float(i)+.5)*${(1/N).toFixed(7)});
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
    `}),n=a(20),l=o||e?n:a(12),w=new Kt.Mesh(new Kt.PlaneGeometry(2,2),n);w.frustumCulled=!1,u.add(w);let b=Mr(u,c);function h(N,P,z,y=4,O=3,U=.2,g=.74,C=.021,R=0,X=0,L=0,H=0){let{width:V,height:J}=t.domElement;(r.width!==V||r.height!==J)&&r.setSize(V,J),c.stepUV.value.set(1/V,1/J),c.lens.value.set(P.near,P.far,z,y*J/900*(e?L:1)),o?c.tiltLens.value.set(X,X*.02407):c.tiltLens.value.set(e?0:X*J/900,r.samples?0:1),c.look.value.set(O*J/900,U,g,C),r.resolveDepthBuffer=R>=0,t.setRenderTarget(r),t.render(N,P),c.intensity.value=R,c.openingLight.value=H,R>.001&&(b.visible=!1,p.setSize(Math.max(1,V>>2),Math.max(1,J>>2)),w.material=d,t.setRenderTarget(p),t.render(u,f)),b.visible=m(),w.material=y>3.71||P.near<.025?n:l,t.setRenderTarget(null),t.render(u,f)}function m(){let N=b.material.uniforms.glassArea.value;return N[2]>0||N[3]<N[1]}function v(){w.material=d,t.setRenderTarget(p),t.compile(u,f),w.material=n,t.setRenderTarget(null),t.compile(u,f),n!==l&&(w.material=l,t.compile(u,f))}function k(){let N=new Kt.WebGLRenderTarget(2,2);try{c.lens.value.set(.05,52,3,1),w.material=d,t.setRenderTarget(p),t.render(u,f),t.setRenderTarget(N),w.material=n,t.render(u,f),n!==l&&(w.material=l,t.render(u,f))}finally{t.setRenderTarget(null),N.dispose()}}return{prime:k,draw:h,plate:r,units:c,halation:p,prepare:v,samples:i}}import*as io from"../vendor/three.module.min.js";function Gr(t,e){let o=[],s=[],r=[],i=[];for(let x of[!0,!1]){let d=x?.0175:.0117;for(let a=0;a<13;a++){let n=a*Ie/13,l=o.length/3;for(let w=0;w<=10;w++){let b=w/10,h=2*b-1,m=n+h*(x?.19:.162),v=(x?-.0063:.0072)-h*h*.01,k=.177+.002*K(n*3+b);for(let N=0;N<8;N++){let P=N*Ie/8,z=h*Math.acosh(1.24),y=d*Math.pow(.001+K(b*Ce),.28),O=k+y*$(P);o.push(O*$(m),v+y*K(P),O*K(m));let U=new io.Vector3($(P)*$(m)-z*K(m),K(P),$(P)*K(m)+z*$(m)).normalize();r.push(U.x,U.y,U.z),i.push(x?0:1);let g=l+w*8+N,C=g+(N===7?-7:1);w&&s.push(g,C,C-8,g,C-8,g-8)}}}}let p=new io.BufferGeometry;p.setIndex(s),p.setAttribute("position",new io.Float32BufferAttribute(o,3)),p.setAttribute("normal",new io.Float32BufferAttribute(r,3)),p.setAttribute("dye",new io.Float32BufferAttribute(i,1));let f=new io.ShaderMaterial({uniforms:e.uniforms,side:io.DoubleSide,vertexShader:`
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
      }`}),u=new io.Mesh(p,f);e.scene.add(u),u.visible=!1;function c(){let x=t.target;if(u.visible=!!x&&t.end<0,!u.visible)return;let{x:d,z:a}=x,n=t.s.isCut(d,a);"level"in x||(x.level=n?.047:.397);let l=n?.047:.397;x.level=we(x.level,l,ie(t.dt*18));let w=t.reduced?0:1-S(.014,.31,t.clock-x.born);u.position.set(d,x.level+.043*w,a);let{camera:b}=t.lens,h=b.position.x-d,m=b.position.z-a,v=ie(He(h,m)*.051,0,n?.155:.337);u.rotation.set(v,Math.atan2(h,m),0,"YXZ"),u.scale.setScalar((1+.366*w)*(.55+.45*S(0,.338,x.dist||1)))}return c}import*as st from"../vendor/three.module.min.js";var Pr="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",Xr=[[5520,.273,.8741407,.0247],[5524,.24,.826463,.0228],[5604,.078,.4800843,.0245],[5686,.938,.7963143,.0244],[5766,.119,.8099682,.0247],[6424,.52,.8930512,.0247],[6508,.881,.9133733,.0246],[6587,.117,.4160513,.0247],[6588,.127,.8036953,.0247],[6591,.311,.6623964,.0241],[6673,.556,.8278662,.0247],[6676,.8249,.9689,.0242],[6754,.3009,.4973,.0247],[6759,.6914,.1367,.0242],[6760,.357,.4757,.0229],[6835,.4624,.4352,.0229],[6837,.117,.96203,.0243],[6838,.2144,.9118,.0247],[6915,.0572,.5565,.0247],[6916,.868,.820216,.0232],[6917,.124,.9247482,.0241],[6918,.426,.70916,.0244],[6920,.741,.30932,.0236],[6921,.2839,.7401,.0247],[6996,.041,.4101,.0247],[6997,.8537,.129,.0242],[6998,.5837,.7749,.0242],[6999,.521,.641694,.023],[7e3,.789,.595866,.0239],[7001,.346,.433734,.0215],[7002,.314,.26184,.024],[7003,.173,.779692,.0238],[7004,.217,.858076,.0244],[7005,.317,.718548,.0244],[7006,.722,.66357,.0234],[7008,.2168,.9688,.0247]];var Fr="7O3s6NTQxtnDzNfvu8na5czY3/C7w7/wube6w8jL093V397qtrq4ssXE1eXM0ODoy8/S4rm4ubTN0eX4zdHK4r/G5/bJz9nmsrS00czKwc3J1fLlwsnL6b29vc/b4uft1Nnn+MbM0dfT1eLx09Xa8Nfg4u7Bv7q3xczQ8dbU2+68urXBycnDxM7Q4PPQ0s7Lys7b8cfN0+u8w83vra6yytbY1ObGxcfrx8TM4s7Q1cy7sqSpyMvMyLm4ve3P1Of6u8DJ9sXHwMXW3O72vr7EucnG0++2srDlzNDJ1NPTzsTR3OjKydDf8Nbg5/bP2uf2xcnX98/TzbDEztPJztDR3MvIy/TKx8rqusDG5tbX2vLR1t3fzNXh89vf4OvY3eXxvMHL4c3VxafS0dbuxc7Q6MrL0OvY2t/31tnn8MTLzOrc4uTx4+Tv++Dk4bK7ub3vt7DD57KursW0us3ypKC66aakudazs8Xzr7C026unu+OqoKfBub3b5qq0w9+pscPzs6ym37u2rLuxs83grrCrq6ao0eyio7rrrKenu7u8v9W1utn1wr/E6ru9v/C5vtPwsK6xzrS2qrGtrrrXs7S1x7Gzudq1t8TQtqu01LOsp8y1r8Pop66916avr8urp6HOqqqou6Opo8isqKTCs7O9rrCu1O2sstfrsLbK8bW1vduys77qsLC937SyxfSzr7PatLnE1bS4v7Gtp67ctaymu6mopNa5tqy2trzR3Kyzuuy0vMPNvcrc7qqsstevpKTfsK2y57W0zPOxsLjVtLLS9aittMy0trzlur7L3cDK3PLJx8/jsay33rW/zuGjp7DiqqbD8bWqud2qrrG6tba42sLH1Ou9v8jtxsnI4s3R2O3S1+PrrbbQ97SpufOysq7UsbOyuqagrtuno6O9qKjSw6+vvdynpLjyr7TD86OntO2korfem6Ku46ipqN26sdPdp6mq0ainq7Sno7bjqKKpzqirvvCvsLnrsbW64ra1y+evrrjnn6Slo5mYo6+tp5uiqqSdrKyuv+G1uOL4rLLM8LGxxvOoq8Ttp6a99pqfsuyXl5yunJ+gxaSgnceop8PipJ7D26Giw+imo6PSpqC9+Kilw/K1s6zLtrvA1a20wumorbXQtLLM67Cys8aqpJuZqJm99qWbouCelpHVoaGewq2vruKutLLmtbe71rzAyNupoq/msqGiz6mhkaytpa2/r6615K+0vtuurb7ttLS4ybW4vrXAw8zVs7S88bG5xuOppqrbl5masaGWo72ooafUp6Wy6LOzu+G7xdLkusTS6r7Axt/Hw8PVy9HX76qvsNSop6jIq6m78LCpp8CmpKeypZy4tKCfoYywra3Nr6y/7rGrrdqloKrSrK22w6irzvO5t7Gorq3J3aOknpykp6W9q6i61bG0y+itrtDspqijq6qmoa6hobzGqaWfnqKiqOOanJyknJmj1qahxfCiqL7vqauutrO2xdC5uMTqraytpq6sy+eko7LalI2OjZydlp+emaDKp6aqq6aclZagob7voqGw5aWkmcSwrazNsrC56bW1sb61vcjYp6660KyosdyqqdTfnaDD8aGZkpqpnabqoZuStqmmn7myusDNtLzF4LvD2vK/yNPVsrDJ7K+gqeWspabWq6OUlrGzsZy0uM3msLW/6rG0vtq4w9Twt7u9zKenqc2pq7O8pazC65qVoNmnoZ/Mo6Wh3qmmqt2tq6Kptrm+wbfE1eyuuMPmvbu649XT2NSus7jEo6e42KChqMWkpKG2qqbG7Kerts2kpcTysKzT9Kapx+akn8PmqJ+t3aOjoKikpKbIqKeuv6yx1vOmpL/nqa/P9Kuuweausbnhpqip5p+fpcijnKHYpp216Kafqtevq8Dhnp617J6ivvKoqbndqairxauuwfKzsKe4sLG6za2qq8Smq7jZpaWqpaWesM+noqXJpJqs7aCc2PCroK/nqaOZsaOan96npZynsKCVtK6zy+qqrrbJt8DS2aakpq+jnZ7Cppuv8J+YtfGcnKbSp52hxZ+Tjq6wsKudsbLD76yvudi3usPYt7jL8bGnueymo6jGsqunrrCvssaysLjDub/HybS+z+yyv8/juL3Q9q2uxuuppajbpampoKSot9ijoq7UpqOky62lodK4trXWtrnD27G4wdittsflqK2+6svS3/HV1NzirrDH5qGepKygp8bnnqbD7aSkvuutqabGpp2kwauko8ygn67dn6Smn62suNKmp6arp6Sr26mprsyqqsnXqKityaSrweWpo63ntrbC4Kmrte2mqqnApaaosaapsc6qpaO5ranC7JyfqdCgoZ2uuLbK8Le4xdevsMbhqqi25qust/GzsbfZsLK60aeorM6qqs7jnp2XpZ+ZqqqrqcTtqqKkzaenoaedoKXQnKOkzLm0t+mtt8XmsbTA17W31fWooprDqaiYwZyanNGgmZSboJmQj6OencGpoaLQsLG14rC2ye6mqq/MrK+96qKqwduop6u6pqCp3a2rrMKys7jas7nW57C4x+TDytfcu8rZ6qqywOeknp/LqJ6o3KqfnrWrqMPpp63I9amortOrra3NqKm43q2vvOa4xt3vqq+/5qioteXDy9n22+Ts9Lm6tsWssdDso6SmvKSjwvCqqcHppaTE9qCdoLChmY+OoZ6YpaegnrypqLbWrbC+6LW00uylo6Wpsa/M8KuupqSkn7zopKCcmaOil56ur8HjqaO88a2rrd2oqKyoq6vO9KGmstqhoKnlpqO59a+yxNy0sKikoqGquqmirLCrqanXtrna96ytsMeooqG3pqa026SmvvCoorHpqKqz0JqdnK2ipr7epKaow6iqwt+0trTMr6+327W42vijqr/fp6TA8ayoqMCanZ6vl5igv6acnsipp6W2paTEvKiky+60sbzksa+z36OgsO+gnaDKqKKeobCxwd+pqKe2rrO54aqvu+Kvs7/0t7vBzbrC1++wtr3mo5in56ufm7+toZmqrqeiv7Cxtbm2tbnWp6isrKqqtdqus7vbsLHQ47Cxv+S5usDpx87Q59ja2+a/vMjBurjZ8rKvuNKlnKK7pqehsaSiorWlornepqGXm62mqcukoqi7pqu96q+0w+y4vtz2r6+646enq+evqrjWpZ+bvpqbqcyTjJPRp5yZsK+mxa2rqMrrqqPJ6aKisOWhoa7HnZufxKimsNijo6ivsrK2xqasxOmioLLYsqzP7Kexv9Wlo8Ttq6vL9KSjtNesq67MrauiqKWnoaakqrjQoqGotaSioLespbjmtK2t1Kilobyvr8Xwq6q3taakq861sL7kop+Yn5uZsMmTk6Pfq6mt9KqrytiqqsrPr6ynqrKqr+Oso6bgoKCo2qqmoKu3t8PPurrE5KyxwOWtqrbnu7jI87G1zdW8wMu1qqqy1Kajo82upp+mrKSj3amhpN6wsLztuMHM1bS3ye20t8Hosa6u3LOppuatqZWosrm9q73E1Ozd4urovsTd+rOwweqxs7foq6W88aukpaqppbzUqaGVs7Ksv+ahn8nznJ6256mzyOCys7jmqqqv0K2qor+io67YpKGamqWfl6CfoqnkmJWdvq6isemnqLa+r6rY+KysvuKrpqSnnpuao52ZlbSlnKTZsa6/3KeqyeSiot3mpqejoaOitueipaXDrKqz366ux+upqqm2qaqoy7K1utyyttnwrqq7zaeoy/Kemazto6Gs6aeeq+OimpeTp6Chx66otOipqbvksrC44LOwstKopq/hop+oyqOequaoq7vsoKCs07OsrdmzqbDosautw6ensNKpqa/MtrzS7rK3wNasq7LhtbS877WxvfGnorHlqq/H5KanqZOwqKvErqqlx6qlpNSmparkq6yxvba8wbS7yN3xs7rG2q+uvu6pnK/vp6Odo7O9y7TN0N7y5ejw+Le4s6mxqp+xrKmgtq+wv8Cpra+5rbLP46+steSkqbjunqGx0pigqd2ipqvJoaKhxqyvr9qppKm2oqOesaSduuulpLvkoJ2286yiyPWvpsXwpqWiwKiruOanpKjXq6ypzKShr7+dm6HOpp6esbK00+Ovs7O8q7PO9pudqs6hnJutnJWJnq2qpbWinKHbr6mpzaKqxuOoo6apt77Z7bS5x+a1tMfxpqutwaanqsGooarNnJGc0Z2dkaKjoZm0oKChrausteG2uMbqraaq3qujrbycnrLtoqWq1aWjqNWmo6farKijpqilseirq7jFsKqx6Kaqr82ssb7aube81LGzssC1tbnns6603aiiqc+xp5eZr6S37q6qp96lpK7gpaSnx6amvuuutsjWv8vb3LO0ueevsbnlp6GjvaagoL2tq6fHw8jM58LFyd2ruMvgmZ6r4pyelruvrdDlssDi5qqywOO0trjcp6278p2kq+Smpr/voZ2ctJ2horyqqp+Zpqau0KSiosGeocXooaau2qqqu6awr8juqKOu5KqhyOicnJ2mqaCbwaObpNWinpvTpaCg5KqpzvauqLDiraOc6qyque2amrXnnJi166Cbm8Gdn5+oqKTJ76eosLqlqcTwt7PY96u0xdOwsNPup6etra6rrc+vqrjqqKW77qGdmrGpoLXZpqO356KnuNu6v931srCwuaikpaKjm5Oym5uaxp+fnKOopajZpaS47aKfv+6tpMS0raajz66pqeCpp6zYtLzC3rvF2uyxsrG8srG02qyioMeyp6HKraer0qyprdKwq6jYrq6z1K6vve6rtMHhtLrK8LvB1Oq0tMHgsKmkq6ynpcadl6Ljo6eoxMC+xOHLzdTPqLC43aapsdGjpLPVsK7B3qqyvtewuMzzrK214q+tsruuqanDuLC8qp+fs+Cdoda/rKWYpbCwuuK0s9/2qaWqya+ysLK5wNjxrKy1taKgm6unqaWvm56bsKqgmZeZlrnxp5+huKadru+hnLDjopmdvKypsfOpqKamn6Ogr6OhrdGooqGeqKjI6aensOCmo6bZn52q37Cvtt6uqKXmoaSy0p+hn7iutLjgqqust7q4usGkpKe/oJmguaihvPCysanZt7/W7KqvuOOgm67nqKGhya+os+ihmp/apqKi2K2rsMylqrriqqesu7CuppWtqsbwsbG1073G2PC7vMzUs7PC56Oho7itpK3hrJ+k66acos2npabLtbWzvrvC0O+7vb/tsbjB4LK1wee2udLssrC/0rOtt/GpoJq9o5+awbK+yvKxrLrd1NjTybu90uqutdPqqa+79KuursumqazXn6aiuqqrqrqxs7bHpqity7OvyuqnqJ/elZjLyZ+ass6zssjos7C63a+ywfG9v8fYra6y2rO0xOenssLdp6m65a2vs7+sq8fgm5y09aObuO2vq6jFq6G76KSfobOutbrIpabA0qyssdWyss3YrLXV9KGkte+dnJbBo52es56Zpt6spJqhrq2kl6ikr+qfnZqorK/I7rK4ws6xssPzqafQ9K6pte2qprvxtrG06a6sq7Srr7O7nJ6516iglq2wpMzDpaCbrq2qvPOyt77apKm436OouuWtrLDMsbK137S6weWxtMDfqKuv5Kqov+ubkpm2qJyaw6ylnMKlo6S0pqq117e9wdLBx8zWtLrGy7S0veCxrqi8r6qw2K+qp6W2r8Pms6qjmK+tpsewr6+qycfT5N3l8/e6uNP1rrHJ9K6ywuagnqO1m56mxqqmq9+yrKW7tLS7vKmsyOCwrqi2s7DM9amjxfShobDuqqW356akn72xrsLmrKu24Kqmo9e3ueTusbi7062y2fOsrrDWoqe01ZSXvuOdm56praaktaeloa+tsL/gq7PH7qmrtc6zt8HNrbO656Kqw7Ceoqq5pqTE4qummp+wp8HsqaKeoa2ln76jnrzpnJiTtJ+cmrCrrNDIs67T07Gsu/O3u7vjpaSjuqigrtaxranXpai02J+coZKgoaCjqJW37rCnnsWxsKXKsLG44bC0u9KkpbLbq6es3bOztM6vt7/hsay47qSjqdSlpKnVo5eey62gi6GdoKOUoaOw26utt9y2wtXwtr3T862zvuioqaa4p6Kq5qeflqGspJ/FsLDG87OssOGusK/et7nD577ByNvP0NvptLLA6KOjp6+vp8HloZi46aWhm6Clo73qpaSt6qOpyfGgqL/qsq6tsp+hv+Oeoa7Wo56pyKainpahnZeerKihwaein62lpMDXtbCzvLW4wMSvtbrusKqs06CXrfCXo7TnmZygra+uq8Gtssfspqq646isstChpsrzpKa91a6mpKKnpLDpq6XK9KSfpMisqqK/rbG20KqsseOpsLbHp6emzZiZq+aalbXwmpvL5qijrM+rpaK+s7K22aamqsWkoJmfp6Kerqenptecnbnwn5SVraCWkr+lnpOPraioobS3vt6ztLnXtbjG7rKzuNKys8Tcrqujo6ejqs2foaPYm5WWp6OZlMOqobnrn6CsyJydrMysrsbus7nA3qqyxNy3ubm2ramjo6ein8qnoabhoJ6f3aSosdKxtLnCuLrE2MDDyNbJzs/j3+Hfzq6sq62sqqixnZeamqqiko6nn6rjpKClwKiin7Cgpa7Qoq6736qottKjn9HyoKS20Z+hnJGpqa/bpJ6w16yjqdGoqNvvsa3F8Z+kr+yrsL3xq7Cw3a+sq6mknKjbmJOd0KaepMO0tsTjusDO2q23zO2nrL3op6eu5qigsO2knKPWpZ6evaijoNmoo6fRo6Knw66uw+Kjp6ixqrC946ipy/Cim5i4oZydq5mUkZeemp+3oKGr37a0ttWxsLTUopyp2KWgnaidmaPenJiz6ZyXsOSgl5jNpZuTi6ijo7WrpqjCtrS/4rzF0OC3wdbyrrPQ66ikm52inZrHnZuYnqKbsuqupae4pKvB5KOrtdqqqqjWtLjD562xz+evr7zgrKmtwp+bsN+dlJ2xp5yq7qKao9KmqbHIs7zE5rfAx9a7v8fp19rc7tjd6fC7vL66s7Tm36ukop6hn6fYpqG99qyvzvaopKnJqKmknqqu1/KqraienJucsp+hocmhoKOyqaqvw6ipyeSmqKnMsbHB5qqsr7uTlpW+op+p5qmouOWjoaC8p6Wi2qqon62vrK3Dt7PE77rB0uKtstbsrLK4vqiqteWrrqm4oJ+rxKullo+qpZ6tq67H86+70PKkpbvopaWjrqyzutuvuuHup6ustqOdo9afmJSkn52Xkp+Yo9yrpKeyurTf7bCvy/GtrMbsm5ee05eRnamYkpS8q6SOiK2epeOooKPRrK2x67S2ze+/wMXbvMXV6qWotdiZlaDOqp6j26aktu2gnaXBtbbB7LS5y+mwt9DyrK+51rvByNq5vsveqKSs46Wes/Cfla7nnJWRsaSjy7qoobLhs7G2v7zI3fC6xODot7nQ8sLGyera2tXMub3e8ainwt2opJyjpaq98LGswN23vcm8q7PX7Zycnrehn5app6Wy46CiusWjn6rboaS976mq0/Opr8/zrqrC76iurrizstP0m5mZvp2UkbCuqauoqKO316OfptSwstvlsbbR6a6zuvGqrrLerLG11aqsvvGnnp/CoZ6ap52aqtKtppy4tK7C5q2vutamrrvvr7bK8KurtuWxtr+7s7LG3KmqveWgobXhnpil5qOamMKhnZi+o56h27SvwOyurtPnnpqdsqKanKucko2KnJeJhZ+UpuumoJq+qqSjvqaqsOCtt8fLwMnY6bm3vdekoarknpWWu7KjobOqn5rQraeiw7a1tsq/xsnavL/C4Lm9vMuztL/RpKi24qGamMCakZjSn5Gh0qeZte2topiTq6egnLKyste9v8jkt8HS7bq+xea8vcTO4Obn3MLC2teyt9j0pqaz1rOzu8uytbvWtr7b8qWwx+abmZalmpadypqUo8ejnaPMpqLC76mkoqWpqbfNuLq90rG1u+WqrLbfoaSy1pyblpKloqGyo5vS3KiitfCurMPkr6m66bO1vNamq67epqOm2p2cnrqooZy/npqczpiVtuiend7Uram577Guq8+0tbrusbG03Lq91O68vse9qausza2knK6yrrCkpp+jt56XmMGpn57coJybx6eptumsrK+6sa+qzp+iobKelYiPpJGo55+UoMWhnsLzraytqra4v9m0uMzoq6/A4rWxrbauqaK/n5SQz6CSnPSpoJiapaKm1aChmpibna7Ds7TA3cfP3e62tK6irbLC8ZyToeOclpvjnZSa2qCYmtmvo6K1qaqgqqekory4usHduMXU8K+1xOyyr7fix7m24cvI4PKwrrG6s67N6q21xvGtr7zlqaeewLKxqrOsrrWyrKm43aKcqdOclqznnZas9KaYn+Cqo770qqmnxq6rqb6wr63IrKuyyaChnayrqb7rqqG55Jqgzfiem56zqqKrurKnpK6vrrzws66prqOjtfCdm6raop6Vpaegm6OmprbUr6rN3a2pttymp8LwoaSl4KSjoqawrqW3rbK47bOtteOlnZSbp6GXtbKn1/Kxqbv0n5+dua2oosiqrNDhp6inuqSim5+koJicnpOyqKeWjKKimpq/rKSv3bOus7y2vMjorrO08auqtNupoafUsqWu8qWgo92qoaDNqaGcrq6nruesq7fkrrG227G4xeK6u8LVqaeZpaSTpp+hlZ/bo5Sf4JmRluWonZyzq6ihtLSwr7KtrrTVur3R7bq8y+usrbrLqaan2cC2pbvR1uDuqq+8srq/0e2vsrXMqKaq07GvxOmxsszkt7a90rS51+6opqu1p6CayaGZkZCfmqTko5ySlqqnqs6vtcXmrLS4yLi+0/GtsL3dq6q22Kinw6CmnqXKq6Obt6+lpdeuprbvopufzKejqeGfnaGto6SjoJ6bq86doafar6qy1LKtw+mwtMLUrbK4waOnqt6koaPQo6KitJyboMSjnbXWlpiczZ2as/Orpq/Oo6Kv56CkrMioqrLYrqyysqSjsNCpop22o5eLiaSMsPKgj6/onJGp8aSiosa5wszZtbvF3LrDyOiup6vRpZycy6Cana+dm7PhrKais62sqMetrLHWsrKvvK21wuq3w9Lju8PT3qyqsOWkmaTurJyd0bamnuCun5itqailyKeop8yzs7XWvsHM4LrF1Om7vcfbpaOht6qnrdrHwb3S39zksrewnqyrrqzIo6KlvqioyO6ooZy6trDH6Kimpa6rr7XgpKS/9aqiqO6fmaPUnpaSt5yYjomnp9bIs7CsyLe5wdixttHzo6u60KGht+iio8bynZqdoqOgm9CppJWerKSww5ualJelnrvipKG78KObsuCdm5i9mpSi6qilosirpsTspKSloqqsrrSmqaq1q6m06Z2blaOamomQnZ3F8ZyYsuOlnbrxp5up4aqmqteqqK7Tpamstqimwt6rpLPzpJem7aGTqtihlpuumIyHipyYr8+sp5+UsbK1yrnD1ui0ur/dqJ+h4aWcl7SYl5ednpui3qqlrtqssrnWrrC6262ttuGyuMjctL7G1q6sr9+ooKfwo5S376GempCqoo+xqKuq1KqxusmusrzduMHP5rrCz++ssLveoqGgrKenpLCnnZSfuLWz3snDvqSys7zfqaWhtKehmamfncnop6qryq6rr8mko56aoaKmzaWZnMWnpq/RoJ2bsqqfocujo67XrrGzxq2z4Peqr67GrKmx5qObquWZmpaQl5aWp5ublqSqo57FrKyksLSzub2wrqu1n5u18qWenpWil7jypJOs25mMmb6ZmJWvoJup2amoqa6srLzcsa/C5qSlsdmclKflnJSbyaOdoquxrb3wrKLI4K2poaqloJGmoKO23qSkqdmloa7top2ZuqWimJqmm7Lgq6SorKGbu+isqKmpqayw27e/yL+3vcbLraipyp+Uq+6clZrKpZmt2aCeqNepqq3KsrnK8LS5x+uwttDbubmyn7GrteqfmaHflpWc25qVm72el5i/rqGVm6efloyoq66suMfd8LnH2fO2usXko6Wv36GYm7ugl5nCrJ6izcfDyerIytzytLLB6aunvOeyrbTVoZ/I9KqktNqmparsnaGm7qSgreSfmZ6+qKSfwKWer+qjnZ2no6XO8qSosNa5t97UtbfB6aumuOiimZSgmZifz5yZmJeiorLZrK264LzE4fS1uMTrq6y86aGfrs6in7DQpqHB8aeclp2elp/RoJqUn6egnp2ko6/jqKWp5be4z/alp8LyoqCcyqCZk5e1sLbGoaGgqKKeo7Sen6LkqaajxqKfqdqrn6nUnpuWt6KYlJOmnJWvrKKamKypopG3ucfWu8HI66ivuOausbfasK7X7aigmdahnJfKnpqm356VmcWpoJORs7Sw0bG6yN61vcvqs7TM5q+jq6qblqHompWm356cnMWalqHWp6Wpu6uir+CtpaK8qqu0zrW7y+62wNDurqmntKCOjJOakLXhrZan6a6mxfDKyNfjz93k7LXA0eqvudD0r62pmK2pqrSrqKXSpaDB6Z+Yr8iqo52ZpaGXnq+oreGopq3Vpqm836mop6mpqsnyr6+wvKOmn56vqp2doZuxv52TkZ2ulZrarqKw0LCuvvSxtrbas7vR8K+yxPKkpqq8oqS31KainLSkn5mhppySm5qTlaewp5/Lo5y38KCdtumqpaLnuLW6uKGfnKanoqTGtbTF3K6rxvKnobPKlpCSpKWcn9SpprHUq6Ou36CYofWdlomPoZio5KCVlrCurK6uvMTZ5rzE1vKzt7Plra+z5qClx+2po5rOqKSg1KGhppeioKGwq6Gan7O2udK2v8XhusTR67a91fediZ/jn5eb452gmcKnnZCkoaSfraGjqt2ysLnfuLS/5La5w+W2v8vjuLfH5pmBs/WlnK/QoYmZpq+sm4W2qc71z8nCo9Lc6vO8xdDwtLzB17ex0vWmpaa+op2TpK2nnq2porrgpp6t7qabqeqhoK7fpajA6KStvvGtrNnrpaintrCzvcGkoZ/Mo56cmqigse+om6bqnJWQnqWcmKSqpKPcsbPQ8rG1uNOtpKzdnqKgsZ6dnsOimrmjsJ7F2qOYq++dl6OVop6e16OdsvSenKjXr6qknK+0yeanqqXErKet0K2pqq+op6S3paaepaCcsuitpqvvsKa29aOelMWloKrkmJaZ3puSmteso6bWubWroLW/ytewvM/mrq286J2Ulp2ZmqzwoJ2YsKqlp9WrraujpqSmsKWeo9SxrrnstLO21MPM4+2yp6PQppuNjJ6Xjo+hlY2qpJ6apZ2eqeCmpbHStsHV2r3Dzbe0vcSuuMDP57Suxu6soabSmJCh4qOUqdipn52fta+jmMvKyavW1NrpuLzG56utra+zsr/Us6mpyqqlqtGpoqrnqqyu26mrweGjo6zNo6Gn5KmnqbisqsHrr6uqxqWlpbagp8Hpn56l36GfpturotTrpaSz3aKhoKWooqzmpaOg1aaioLetr7ferrK4zqalrd+im5qRqpiWpqyhodWtpqXHn6PC9aqeo9ikobPVrams0aynwee2tbrfq6ulsqWnuuqrp73xq6DA7ailrem1rLDesK6st7SyxtykoJ6zqp+YrKGWhnyfnqnfsJ6Vv7Suscqxt9Lur7rJ3qemnZagm5qsl5aox6ybjrOkpJ+MrrW17LO6ztuonajnp6yx2a66u8W5vMXcurWzyaudo8qmmJzPnpKRuqOdpueqrbbjqa+43rS3uMrG1e3uwMTU7LKkkc6wqZ+up56qwqOalKSfnazZoZyh1LCzt97X2ObazszY0q+mprSsoqzPraWz2qmusuC3tsXtqq2/3aGnxdGforzxrqWy5aykpc+po5Odopycz6ynpamfnp28oaGhrZSVlKehnKbQtLKq4bq2yuCzsL3IpKGp0qGinZCenJugpaeqwbO2xOWnpcXwn5Om1p+btvCon6vssK++8bK4ydixsKvDtLGrtKWjnJuwqqmxqp6jvqyop8GYlpWhpp2s6qSmwvCjnp24sK+53rOxrLasrqmirqex27Kpq8Oim5OgoJiy5qiipuauravmq660uqqpu9Cjnrbio5eUqaGVk7WopKjjpqiv3ri9wby9xdnkvcPQ6bK+zOqqtMDlsKulxqugq82wo67Yp5+n4qaipL6vrbjdsrS94Li9ye+9yd/uxtLduru3uMCyrc31ppiZ3aOUtuigm7XYn5mhwqGfnqW5vb/e19na78zPxaSuqpqbpqSgorGyuty0uMn0rbG66ayussedn7DlpKWcl7GposuzppihoJiczJqan6ysq6jTqKOz756buO6dnJq0pKXB76uqq9G4urjJucDL46230vGjprvkqKKbmKehnqudnKbqopykwqSbrdeenbnLpKGdurCxqdK6v8fJubvA5qyqss6qqbfMpaKiuqidtu+knafjqKCz8Kipq8umoajopaan1aeimqGwsKq3tbTW2K+wvu2ioK3QpaWx6qmjruCipqnaop2fzKenr+ylkpOYqZmYn6CXj5yinKfZqaais6yrpai0uNnpydPf28TR4um5xdnxrrK38qWhp9WlnrLnq6Ocp6Spv6Ohq7eXrLC+5Kasss6st8Xlt8HU6bKwyuysr7bLpJ2b06GVmM2dl4yjnJWOoLCurpazsr/mu8XP4tHg8PnBxc3on6Orz6elxfewqbXqub/E7ra7y+unp7jrqJ+p46qmm76qqKGsp6KnzaelrNihmarhoJ+cwK6qptOgnqjwp6Km4KmorOGysK61q6uur7Gyr7eytLa5rauv4aGWreqal6bhnJys5Z6erO6op56nqKaw66utrKevq7HSvcHR573AwMm1sKTAqaa66amhp+imoqXgpaGov6+prM2sq7DapqWjq6SfmqmglY++q6CYt7Wvw/WprLTYqau43qWntOCgn7HZn6CnxJSSlauclZOfnpehxqKVs/KgmJShn5mi0a2tx++2ubzUwMXM0cnP1/K4vMTEtLi90KutrOqil53dnpifxaygr+Gqp9a9sazJpbCvxum2vM3ps7zM5LCtseakm67Qnp6u6qGcnuGkmZvYoJqYuKyrqKy1tbfIvsDO6L7J59rM2+70yMnJ1qeuy/KvrsDcrKqlybe0st2tr7jTqKutwaajnpqeobTnpKSUjaytzO6tqq3aoJyatp6hp+WqorTfsaumtaqrtumiqbLKrrC72qmrxOKmoK3kurCl26uqyeusn6zxopycoqShocGtqqOjp6ilpK+zr7Cst9Ptqai88LKuueqzrK7srKew6aagwfOgnqjLp6Ws07KyttSurKa+qqyqw5yYmK2hm5/YoZqo5aipseCsrKvNrq204K2yzvWvrbbLq6edk56amaqgmZWml5eTt6OWoeSqpKLloqG406KgtcmtsbLSr7i+4MDP4OvE0eT4v8HM7rCtqLaknqfro6Sp6KCZnLiqn6PNurPRpLK5wKC0u8PCxtPn88TO4uS1pq6sppuTo5+Wjpyim5KTpZ+l66GcmZ2npKjksrG4yMbL4e7I2ufC2+fw8+Ln7/m8vcPasLG936mnnamzpajqsKy77qKkpbWvq7XkqqCpxbOuociys9DsqaSlyaaer+2hpbTroairvLKy0/Oss7W/qLLF5q2vr8+ipr/wp6OpxqSflqqkn6jepqmz7a2pseKyrsHirqnDx7K3wdCxvM/fqq28x66otO2opafFq6Kp262mnMOinbfxp6iw26Kmsdyur8jtpaWk37Cpu+2ooKLKpZ+ftKSgm8+inajUoZ+v4qejq8qtqqe0op2n5qyjnbujm6fKp56f5amfos+so6XmpqWo26ersN+qqrHWqamtta64xti/zNjru8TQ6rKwvem0rrDmpKixtKGjttydm6DWqKSozru3uuLCydrzvsPb3LzL5Oy2usTgrKKr5Kyrnbipn7XzqqatzqSpsreqrrXTrKu20K+6yue8zNnp0Njh4dLV4PLN1N3ttrS4262qr+aqqaOyo5qp5quknK6rqK/nrbDN6aKisLyppqTBpqS07aurqM+orKqpo6ant6mtudOvt8/rurrB0q2s28mnpJ/fsrS96KWdpOmkn7/zo5/C4rKvsqq5wMKyqbO8vK201u+srK/PusHHv6+t1uqun77aqJ2i2J6Yp+WpqLXor6+spqKpweSmq7TenaCesqGcrLmio6mst7C87q2owfCqpqTKoqGku6Ogm6KmoJmdoJifx5+YsPSlo6S1pKCToaultuuopqnqrKey3KOiqNCtr7fjsK254bu9wNu0wdPptsPb9r7B3PW2rcPnsrOzwaKmrreqsL65qaWr3rWyvOPGzt72xM/e67zG09izt7TapKCZl6KaoOGloanTrqum6LWv08WwuM21ssDa7LW+zee2xNLsx9Df9MXM2ujQ0M/z2t3Z4ba4vOKsrqzTrqvA6aCjrr+hoqS7oaWk4KCnvfGko7nuo5yi0KqquOC4uL7Ut8Lg96mutcqvra/KrbO74LKuqMaxqaClrqOl4qqho+WkpqjBo5+Sn7CyuMC4ur3IvcfY8a+7zuuvr8Djn52u5aSereGsrLLhp6CtraKcmuCZmZCzpaahra2xudKvsrbDo6aw4rCssNanprrioqKy56emq9eusrriqaWit5uctt+dkoqpp5+VkKifpL+in63mpqWp0q2rvuanqaarrau056uprtGspZ++sLO1vbu+xuHFztvnvcnm9bzByN/AwMXQsrLF6qSmreKts7nOrrK847Gxuey6vc7ow8vT4rbAzuKvusXmt7bK7a6npderoqXfsquryLa3tOGzs8C8t73I5sDI1ti+xdbrwsfP8MC+wOe2vdHtvLrF4sfI0PS1ubfns7i3ube2us2goa3nop+q26CfuuiXlJfEo5uWnqqkr+u2tMHDwcTN4rK0wOSxvNDvu7nB1Kqrw/SgnKnjpJq586GhmqCkpJyasa631rOwucKtuMvvrrG21LO3uOSut7bJp6HR+KmpsdmmrKfhrKqhnaWfnZaooKbMqqKj2a2trN6prLXovLi0qLS2tde8u73us7TJ8Kywze+wssTvtrK2wK+us8uppLPxoJqYoqKXptyfl6vqpaGq3qisyO+wtsDPsre93LS1tLmtrLrvrK2twLm/ye3Cw9HwxtHg8r3Axtq+t8TotbGutKyru9uln6TWsq6yz7e4xt2prrjfsbe2wLTB3/CorbfRpKq24KqpsMqspLLopZy35KyrrJuur7HesbK88MDI08u+zNbks7XJ78LH0+yup7HusbW45snMxeDX4+bxv8fa+L7E0uWwsbrvpqus2a2wyaWmp7HcoJuiyKijoZ+ysbHRtbK257Wys8Oopaywp6q6zbSjsuCooaLgpp2k2KSms+KgqKnCnaasyKKrttOvu8fqsrbG1KKkocClobTxoaS26KmuqLKtq7HTsLC41bWtnKysqqS1sayjxJqdrOigoaHRo6C327Ksv+63uND0u8DM4rCzw9+yubvWqqmjnberm6SrpJmQpqKe4aOemuGooa7oqaSgoqesssmussDltb3I2aywtdKmrKnesLK58aWquOSus73Jx9Li8bzDz/Kvscn3r6mrua6uqcOspL/tsK6357i70/asrbzlrK2sr7C0xNCwsb/iqKWv7aKjq+mqqbTfsqek46SgreWnq7feq6ar3auuttSywMvjucXS5LO+1uenp6WvqaOdt6mmqsW3tbPMwMztxbC5vuy4wNv1r7S50LO3wuWru+Lin6Omtqyqr9u1sbDesKzA8K+tsu2to6XbqJ6hzqaho8G0rKCnuKrX9rS0t9uwsL/erbGx1rG2veGzvtHorLK/3KSnoaGjorb1lpKs3aWiotuzr6q0rrS0q62xusmwrKKppqOgtbeqqsipo67lnKK29pifrduosLfXsLPE2rfB2tuusdDuqay/yqeemMWpnanRo52ksKqeqOqpn5m4raefu7Kwtu20tbS7rrO4zLO0uuCnqai0paKcs6iordOttL3bsbnH2LzH2uC0ucPipKSnuaOcoLqnn6nbp5+m2rS0qJywtrnGusHR57Szud6ys7HHoKCpzp+Yp+uem6DTqKOmu6+tpLGvrau1oZ+em7SwrMWxtLvdvsTQ58LM4fC7wc/Zqaix5Kqip+Ozq6OpysnEzMbN1dulp67Bq6zH4rC1tMO0s7nXtLnD3a2vwOClqMjprKeZoKCiwO6ln67hq6GfuKOdqeCioJ+npqG04LG3uvKywMnss7jB1KSmtdm0p6qpubK86quqsM+hoK/TnZ2w9aejq9mxrbTNsLCipayxwL2bnajYnZmr7qairNmsqbzusq/ex6qrsd2urMDxq6qrtZ2lr7+ll7PBppq+3J2cmMGmpsvsqZudraekrueppKXCraey5q2rqseusLPXqquyzayssNimpa7Qrae05bCmwOysq7LfrbbB5MPI1u3Ey9Tlt7nC46WlrNepoZ7HqZ+ez6WiodWvtsnju8DP5b7I3vLAxtbytLW/6LKtuuOjop+pqqOirqqoteGtrKjDo6y+6aSjr+GxsrjVwcLQ8bvD0PK1tbresK214LCwudeupKC3saypz7zAxOfCv8LtpaaswKuvvOCorLjft7vB37K6zPSut7rqrK62q6ObqdCpqLjwqaGSwqikpeCln5+/oqSquayru+K2tsXkq7PI552jt/Sgo8bxo5u95qagl8Cqoq7Yq6rB7a2puN6wqqu0n6GeyZ+btNahoabVnp+h6pycvu+goaOso6Kov7G01Oa6wMKqt7jF4aOmr82fm6DLn5SVnqKdnM+kmJCgraaWg7Srqu+uscLlqKu+7aivud2urqbGrqqmxKKgqOajpKXDnJ2bs6+uueiyt8XzqrG/3bvAydq+wMjtsLK2zqmmseqjoaPHpJ+h4qKkrN2lqLTbqKiprrnAy7a/y+HttMDIzauvv+ymoLDtqqmooaehnpyvrbXHsrK616Cmt9+pr7zhsrbK6re3sam1urzOsK2u1KmlteirpqbRq6Waoa2qqavFyNX009jd8L/E2fOtsLzesKurt66st+ekq6bTqaWcp6KamtutoKzvoaKunK2ppZqxsrO6tLbM6qqzw+2stcjqsK+/87q+we2vrKnhpaCer6inrtWlnrG0qKOnxaqnq823tdjqsLKuzJibqc6gmqnvpKOz56ikqtqtqKPEqLO63aOlrbG4vcTKub/C1a2rn6qgnKTipZ+q16OYsvaqn6vZp6WcjqOlqcemp67VsrrK6aaqscukpKrQqaGh1bSppbevo67vnZql56WosueytbfGsLe73LzC0u27wcrit7zC6Kmrt/KnpKPKpqaeuqejnrWmpKS1qq+68bKytMKss8forrPJ36iqst6pqbHmqqG496qqqsKzrbPBuLi98K6yueKqrbjTrL7Y9KqsueivpZvAsrCy3a+loa2pnqTpqaamyq6kveuvrayUxcXP2OXu8/DCyNPnsLOxsaWqsNizrLPmoaOu852gl5mpnZ6rrqOs4LSqrOG6vbm9ubi85rbG3M+jr7vHnqS2xZuYo+KxpZ7Drqqqz6Smn9Cvr6u2q6fD8K2putSqq6y9qKy977Wxyvapo67SqaO0766rst+trq/Bs7O4vrG8zuy2usnYsLS636eiopSto7vsr6Ww76ehvemqobDysqmvwJ6ltsyfqLjarq6x0LS90eupq7bQpqa776CYqNirp7OztK6y6qukpLu0tbret77D3bi7wt60u8Xbr7K+3q2uu8CoqabKpaWo4qWkt+CysbParrK457a5xvOwsbXcra6v2KyptOSnpqq4qqahv6Gbm62joKPGp6a04ba0tte1tMnws7jH4LO8xuW0t8bwtqy16q+qoKSooKXipaWs7KSlsPGrqbLqvbjE1cPJz8Xd5e3txcvn86SgpeKcn5mUmpaorKKdocGkpJ2hs62nxKusqqy4v83nwMjX6LrCzee9xMi8s7Lc9p6evvabmJnEo52r2KWjoaqsr6CfrbG72qerrbClprPfpKzQpaKkv/Wnn6LZsq+22LaxpLixsbCrqqWpzK6xw+uusK6vrKipvaOcsu+fm7jzp6Cu46ulmaaur66zsauzyrOxudG0v9rnp7C01bu3y+y6uMTxraS18ZiTrt+hnZOdn5upu6+zvuu/wMnjwsnR4r/Cwty0s7fVs7Oyu6uotvCgnaHSo5ee8KursOWwr7jowMvn17W4uM62uLzcsbG57K2tsdOxqaO0s6yv6bKrtOSinZ+8pqSo1KOfmLKyra7buri3nrfC1+y0vMTTwsHK5rewqN6tn5q3r6u66LKtp6e1uL3atrKxv7m3t9PR2NvJzs3P6bOwzfSgpL3QqJ268KSjpbOrpqDPrqCq2bm+wdStusrgscPQ9Kqpq62hopyhtq+36amcxeWcnKfgn6Omr6Gfo7yytKyTqrvT8q61ytiosLjoq6qz46WjqdmmoZ26oaKkrp+issyssb7ctrrAqpqSnNqjp52hopqMj6SezvatoKLlqZ6w7KumnZ6rqqbarbSzxLvBy6S1vNfzs7i2p7e117Oyp6/ooJie2aukobWeoKKyoZ+186mkqNSytbfXwczW6b7E1/O2ubbktrfM6Kurrc2vpq3po56e0Z2Vk7qpoZKRr6ufq7e4vcW4vMTgt7y727W1vuemo6Pmr5+45LGnoKKvsK7Rpam236Sjrt+pqL3usK+ww77I2Oa7xMnlv8DJ07y3vvSuqKrkrKGx36iioMGxuM7Zs7W707jAzeq+vMDox8ja6760r5+jrK/Frauy3LWxseWmnqXSrqa35bGts9+zssvdtcPT7a6ztNCttMTyl5miy6SauqSnnq/rn56t5ZydmZOin5mfqqWhtaq1z+urrrLXsbS0tLOoy/WnoK7fq6iel6aoqqSkpLXWtLrI1bC0vsmYlazlnpmpmqCc0bmon6ypq6Sm4qqvueisqKvNrrCuybG7yt6vtrfcq7CzzKCjxeyjoKzirKy66KipwO2hnJawpp6cwqKVo9mpoaDEtLOqvr7EzNeusbXSpaOv8Kmnte+ooa/mpaW00qujpd+toqXhq6GVjqWjoJ+rrrfktrzC162yu9CoqcLtqZ2w9aOcnJyina7ZrqupsbW2xt63wc7trrCxzLG5yey7u73RuLm73LCx3eqsrLDYpaOmx62jpcyppLTQsrPH5rG4xdS+xtLox8ra9cjP4PLBwcf1t7vC5K2rvNG4vb7KsbXG8K2yyO+mq63IqbPJ7rOzr66qqKSrnp6n2pqgvvGmq73ZrqC26qaus66nrLzxpZugrqmbq+qlorHYqqu0zrGw1PW4sL/3raux0LGqp8SrrbPFp6eqxqyqwPCfoKS5nqKv4JaakZeYpbvso6DM7bKuwu6ysbLKqrC73K+zwNupqqanrKujyZ6ep96cna3qq6etxquosOyupbLDoJqn3qGZma+ro5iipaWpw7W+z/K1s8HvsrS/5amosOarpavdpKbB5qypsuC8vMqurrCov62uwO6pqamyubvE2LjA2uinrr7Hqqy11KWhpt2im6DQoJ2l1qiqr9K7vsjGvsLM1LG1tOSys73wsKytyrKutOCvrLbgnpyfo5ycsOKxsLHSq6Ws0a6praK3t7SZvsfU4crY5vTKz+Hwz93g9rnB1eq4tbnEs7jC4bvF4vauusbZrrHF66mquOCmnpuorainxK+otO6qoqPDqqymqaSiqOGxr7PVsqy25qijs+ahoKfeqamwyK2yvMG0tr7arrbF656ordOzrrHfqp6p1pyitOino9DwnKKitqGaoMKlpbvvqKa55bK4xNe+wL/UtLvQ6K60wPG4sLDKtKymu6aiuOSfpLvloaW77aanttytq6zNsayjrqujpZuhmKriqJ+r656jscqpsL/ZsLHI4aympLylpK3ZoZ+br5+focmrqaa0ub/T47S3w+WvtdLusrjB77izuemysrbppqeoraaosdWnoqTUoJuXl5uVkbOkoajPuLzN4brD0bi3xOTRr62w4K2mqr+poaLiqaShyKqjsdKysrKts7XC5aihtO+on6vnt7m6tLrI1NG3v8fh0tLb+dfg6/WzuMDlp6y32bizuuK8xNPpsbSxvqyroammpKa4qaGq27Cnnqmxrqy7sK+52KeruOSbnKfaoJ6d0Kqloa2ysq/kpaapzK2vueWvt8DMpaimqaadhpestdzhm4zV9piXtsyfjr7woKCdt6iqqK+ws8bnt72/4LXBys+qtbC9r7C23cDA0u+4utjvsK2iqKqlrcasqLPhpazP7ainvO22sLrWqqSkwaOhruijprHmsKqx6qmnqNioprP0sa+47qmmwuymop+3pqOizqWimJGlpKjMsbe5y7/G1fWyvs3rtbvH5q6rtO6npaXDq6Wiv7CloMinpZ6rpaKeyqCal7CooqGgpqWn3bizrbm7vcnsv8bX8bK6zPKuqqu+pqKp5aOdm9Krp6SnuLfAw7K0xuGoqK7Vp6Sry7Oyv+izwOLZsrCxu8nL0ezN1tzoq7XK8KSuxfOsrrPuqrCzzKurs9Kurqq/pqOfx6qkreuloJudnZqVmqqiwOidmqfgoaGt7aepqsqtq6++srS/0ra91umwusboqrGxtKWho8Kdn6mRo6697p+ip86kmbzyq6iovaqiipG5uLuhvMDU6rK+xum9yOLmoam14La0wuerqKi3tLjB3qanqrOlqK7hrquy1qmns9urscmtsLDa5bGttu6vqa3dsrG/4ba1x9e3tLvktq+qya2rprapqKzIqaWhlKSin6OppqXAs7e+7LW5u9S5vsDPwcbP4L3AyeapqqmiqZ+Vt6ajnKmjm5zjqJ+Xyaqir+SjnqHMqKar2KmireyxsbTYsLXAy7i+ztu2ucnhpqe06aWmteqnpajdpqWs67S8zO6wtsTkrLPB8aWorsWqrrbkqKKx67Kwqcm8wbnQ09jY26+3x+epp7vvnpmevqupttavrK2vsbne9KSouNGhoKPWoJ+25Z6anLmflbi+oqDC8LWyoZm0tbrcrqyyzq6xwNS6wtHovcDQ8KSaruuZkbTom4u45KKcuPConY+tpZ6boaaqssOwtb/VucDI4bS5x9ivrquztbfQ5KOkvfajn67WpKWjtqusr8WpqqiurKyuw6uvvdueoaPIpp+m26ystLWro6/uo6em46OmsNG2t8TkpqWsu7Kwq6uqqanWqaKk3q6sr6+oq7votb/M3bS60+yyutDttLO66rK0wum1tbTBqauyzqeflJehmJzVm5OSs6SesO2koKzoqaair6+0wummpqznrau047OzwNu2vMbmtbrF0KinrKGgnbLNpKOnx6qlpNy0tLrlsbjQx7O3weyvs8LooqKgsKGgoq+ypKrcrKifs9XSyu+3wNPzqqqjyKSgp8isqq27uL3D0aqwwu2epcXgnKOt26KfrOuinci0paOaurO12PPCxMnRt7i32re8xt2goZnasbOuqqmmquKgmqDVo6G75pOTz/ampp+ptLa627Szvsqvu83mtL7O5q6usMCrpZmpp5Gk7q2qvfSxrM35q6u/1KKjqsepqarZpqq01bO6wM+ysrjAtLTI66Sit+6koKTWrq205Kalq8yrr7HDqainvKigoLWqop63op+dwqanqcaysL/osLfB5rW4xda4wNrsrq+55rOxs8y0srPPsrW83a2or96qo6PRqJ6MlZ2Zm8ilpKjmsa6w5ra1u9W4usPorrS71qmwvOusrbTJrLLG8LK1v9Omr9Xto52z4a6joNm5sbLgsbG73LawsNS3vsnaq7K/26GirN6noqO7q6SfttDI1+7Q0dHftbjD0Kyvv/S2r6yttbS61KqosuWbnqPIqaSi3aOire2toLHco6eVl6Wq1cSvtsDSucHa68TM3/SxuNX0q7bI76SZq+2iqKfdnaCgy6CZnaijoKXIrK6swL3G0tu+y9jps8TZ9a+2vM+uq7jXoJi18ZOVvOafn6rgr7KswK2prs2xra2vramw6K2vuNulqarPsLCx2rC2xvSnrLrkra2yvK2tvuWurcrerKyoqrCvrteqp6OvpKSw1qmpwO6tsrbPtre72L3BzOK6xM7vt7e3tKektuiqp7DnpaSfr6urstmko7PspJ2l4qmfqPCjoKfWqqCZx7Gwr+C1tb/gsbnJ36qzvuGhqaWwp6mm0qOgwPetrbPKqarI1aKgveipoZmusrGrtq6uvO+urLXtvL7C0rO0z+6pp67Hrqa656youvbOz9j12OHj9LG5zOmqs8HvtrrL4qyvr6SlrMvvqaCz2qGemJaroZqrsa+y26ysreCnr7bPuMPP5rG4stGztcDYrbfU9ZSanbyYkI+kn52iwqChmZSpqKaotbvG6LO9x9zEydTpuMC/5MLExuK0tMLep6y54aanvPaamJuvpqOjnayvpq68wNPrsrbM7quoqbuurq/Fp6m256muw/Kyt8Poo66z3qalpb6gnKmspJ+r0KWdoMajo6/mpaScsKerwu6qqbPwrrfI47S7xuS/xN72s7SwzKumo7eiqKnKoKOozp2dm8Ken6ndp6XA9aSfqdWYkZbFoJiSp6mkoay1vMbvt7zH7LrAztqoq7Dcram746unp8apoKzns6u246iowO2uqqWpsKylqquqtMqnpa3Qr66uvrGzudeztcHKrqvW9qmqt96pqbXnvbi+yNPW2PWrrsTqpLCwyaiuzOufn63Zn5yi56WdptOnpZygq6vB7KqvvOGqq6/CtbvN8aiepuiinpevparK9aGcubyomKLSnJix5aeppqmppaSysrnJ1bfA0+6vtcTms7LU95ydpsuzt7HNs7XM9Kmts9ejp6bCrKmxzq6tstGuq6OpuLm6r7SzwuSrqMPzrqyp0LC0vuuurrjRsrvR2aettt2io6TEnZifwpyXpNykn6/wqaCh37Gvt+axtMv1qa3a8rS6xuqytbbEsrO11ra4tMuzsbzxqKSjo6Ofj6OjmJ/TsKyz566sp7aio6Swmpyw0pmSremwrcrDurq/0sXQ3vC5wNXxnpm18qGWl52emqXMpaKlqaacmtyzs7fTtbe44bGxsritrq/CsK6/7LCss+mxs77isamt2KmlqdWprLHOqq+/58TKyM/CxNb2pqWm2Z6lqMWip6WooqPM8qadlJSjn5+zsK271bSzu8KvtcvwsLC3wbOtt/Glr7ren5mgz6GUo9KwrKnMtrSnl6u0yvOvsMHjtLjL8rnAydW9vt70sLXD8LCrrOGfp6i7pKGgya2mqMusp7zqsrG0v7W1yLm2tcvqr7C62q2vvumsqK7htbKs3Kqtut+nqrDjuLq+zbS5weCrrrLRsK215Z+Xk5qfmKrno6Gj0qqtweyipKXKsra13K+wt9OjoazNqKW14LCssMy5u8HXqaas356cpuykmqTkqZyTkqurucOvsMnqoaWmua2rsNavqZy0tLHFtrq2xuu5xNDfsLPC5KGovemZk5bBnpaNiaCZjpS0rK7Zs7O72K2yttKtsMDopKKq0rqxv823usTurqWlyaymrcmvrK7JrrCwzKaosay7vcPj0dLn86mqrsKtrtLsoqSopqikn6asrra2rq3H8rWxwvKxttDenZ+/s6mnxsmooaLXmpeTlZmam9OpnJuytrK77a23wt+ksLfmsrW/37W1waOvrL3ksKe92LGmsdOopaWyq6iou6ShsvCjp6WosLC83ra3tt23wM72tba94rK2zuqhoqO8p6eZqa6yw/Cws7jPsrO11bOzsMe0t9HXqK2vzLS0sL2xrK3rr62y0Kqnn62vsLzNrrC52aWmsN60ub/SoZ608amryfKmpKfJqaKs5b7BzeOqr8Pvp6Ws2KWdnMqnn5nDqau446Cop8WrsbjWurbC67CyutyztLzrr7W9uqWuw+uakpq4opqXoZyVjZGompTKsK6lnK6xx/SytLzQrLjH56u1zfC0tMGxuLGp57SrrO2sqb3urKyu2q2tqs+ip7nWw8PU88vNwM+wt8rMsbS706+ytMeys7/RusPd7rO+0+myuL7qp6fD9JyUj5mspaK/raKr7KKmoLCvq7/rtK6zw6etyvKkq7O/n6Km0K6rtvOss8jasq/H8quvud2poqKhrKu93KmmqMCdmqDZnp2cvKepp8CussbwtbbA3K+3w9SwrrLpr6jO4aKgyvGqrdH4rK6/4qytsMmpqrvkqa262qut0fGlqr7xqq277rSwyvCkpKjMtbe54K+569etsLTArq+zyqmoqMKgnanIpKGo3Kioq9Owtr/Ut77L3rq+2PWcl5CqnJ+m2a6ttMi0u8Peu77J7rzBzu+3uMnqp6Gdpqejko2gm6rlnZiZoaWdmaGdk5G+l5Sez6SfmqSpqcryrbG26bm/zNi+wM7vuLSqo7Kjxeqkop2upKenq6eqqMqho6fItrOyw8zI1vbG2ePutrrO8bzD0um+wdn2vcDI2rW91+6usLzor7G+4KWltvOWmZaonJyWrKeoq9q6u7jYsLjP4qyxvvGtrLXuo6ax16+pp96qpqrdq6ervaiqp7yioKCgqqijv62m4PKtqLjfnp6u5aalop2npKfJsLG70bG52PCnp77irKfL862qrrOppaOUqaarr6qppqGtqq/Trqqr6KqouPC1t7XRr6+zvbS6xuCzuMforrK7yra1tdC0uMOxr7LV6ququeujoqbUqJ+d7Kqbr+qqrMbpqqmmk7e6w9myt8PJqKvA76qotuqopay+tbrF6rS83t+3urXjurfH6KehqdWmnajUpZqZu62opLGkoJ+8pJ6j2Kans+6jqLzto6i54bO1uLG3wNHuuL3R5qyqpMmjnJ/Ao5+Skaektu6uq6y/s6/A9Ly82fW5tbvT1uLm8cTP4Pa3vNHurKqnx7mxqc+0sL7prLC+3ravq66sp6KsnKKoyKeuueGqrbneusDe7bC1wKOtrqvOpJ/GrbKov+2uqKvCp6SlwauvvNWwtbbVs7K2wKSh0PSzs7G5sbTI7Kymtd2tsL7mqK6mq7S4us2utNDsqK/A26ippKqtr6u/ra/B4rCysLC4u8Xaqq2wu7q7zc+6vsjqrq3H8qeot9ysqrbDsK7G06yutt2jobPXr62517OvxuOloqCroJq98qKjqtKvoK/frKWSk6WjrM+vsLC0xszZ8KqxwOSampbCm5qguKikqOioq62rqZ+ZsKSalLWknqjdpJWi1q2mmZqvqZyKraqt4LC0t9ytssbxpqi13q2trL+srrjVs7S+266tsNOopqzXoqCgtKacmLOqoabLsq24x7m3z/XIytryzNHW6t/m6O3AxdPaubvR6amqweKkoZyanJus4q6spcm0rqWXu8PF2rO1s9azucjbp6my6KuqteaxsrLOsKqv67WuzfWqqqndpqKt2qekq9Oqra7XpqGfxaGcpeyjnp25r6qglLKy1+eusLXEr7Gws6mts8Sxu8jfuLjT76yrs92qqKavrq2vtqqozu2kp6vSub3g7q+1wNKzuMXruby+y7C1udOyr7XBsqjE56iorMampLjyoJul46Sdmte0r6zsrqiu3qusrtSuqazdqqaftaWhnqumpsPzt7m53czU5PK+xMrwpqSqw5+WmZ+kop66pZ2lpqSjzc6ppKfWpp2gwaCboqurn67srKWr3aeop7qxuL/RtrnC2Kuqseeopai4qKeluKurrtW1sbXvsbCqxZyZma6YmZ/bq56n7a2qqtyzrKiowczY8cTL2vTDw9Dqsbasuaqmo72sr6yunZagvaKasuqpqq3KuLzB2b3I4dW/wr7zsrjS9qiqssOpqKnapaGglaGbos2uq6S2sq6tyq2rrbOosMDJra+83J2guOygmLT4mpWduqaioLWrs930rLO63q21weqpqtP2tLa22KemuuGlpcrsrqyz0Kuvveewr62jrq+856+yvdu7vsPct7m94bGvt+uusLLbpqeox6ypu+CnpK71pqSozKWcmtmim77trKilxamooJ6rsK6qvsPJ47a4vuOusLzcrK63562tp9e5v9qnvLnD2LCywu+kmZi4oJaRh5+Yk5+iosv1sKqnyLKtqc6fm6Xnq6Kr6a6rqb+uts3srrbJ5LW70/GxqbHEn52m46yomZ6gl6vjrqvLwbqwx/CmoKTHnJyl2Kmin8mmpKfMpainxK+2xvS6v8rfuKy76qGfsNenoZ60qKWenKypsO+vr8TvsK2x0rC2vcO1wenjraifq7Csr9aimKPPo56coaSly+ydn6XNp6iira2usc25s930rrPM8aKituilpaXHpaKer6mgmqWrrbXdpqqwv7W0veOytNrzpbG8zainy/CsprS8rKawsaqwy96rr6acury/17W22/exsdPusq+97a2qstyto6LMq66v0aasvPCurq/goqGy5qeoq9Klm6jRpJSWl6ygteyppqKvtrrF38TI1fK3v8fVr7TH8KijpLWppq7gqKWkrKqipreqorjjn5md4pqUosucmaLDqaXD7q6usbuytcHjtrS+6rKwvOatqqe+qa2svK6z1eCurKjApaay36efreitqJiSo52p3qimteyzsrDTqaXA952bob+em6DApaCzzqmurr6rr7jhwsLL6NPX2uSzr6fGpqGp5aynt9S+vNzsqay3vqepptuhoK/qqKHVwaWevfSup6zQq6Cn16uiusmlpq3DnaWp2KKlsNSkps/2nqGo2Z6el6mtqJmto6G456ilqtCxs7atrbbR7bCyvsyztMjtq67D3aKms9Wjp6qlsK6loqqr0PWppqWsvcTZ9LG1v+eopq3Lp6OkxbCvvOWopaKtr6uqwq2yu9Oxv+C2rqiw7bCnpeKrparJqZ2hm7atqayupLvhrbC/8Ki2x+yxvMbmt7u13bCux/OmpKGgmpin0Z+coMGdnJSzppuSo6KHldmhnZbNpJ+8+J6Vmsyspp2dt7vJ47a7wuCtr8LsqKWmyqikp8iusMy6qKir0qelqN6ro7zxt6jM9qigwa2opqq4qa68166yvNmhqLPkqam116ejm6Crq62uq63D4rOtzuDS3ePvs7W92Le4xPnBzOPLvsLd6bWzz+Wio7vwm6Kq6rGir7GtpKnErqygqLe4q7q3tdL2rq6mqp+jtOyXnJyetLPI7qOjsdGqpqm5qqeo0aOetN6xsMbnoaamyaWpruajp6mxtLrg96aprbikqMrnp6SeqK2nop2ztbGysrS3v6yuuNSowNTkr6+wyK+xrJ+qrMLsqqqpvaqkv/SytsvsoqmovKaoyN6ln5q4q6Obt6ylscyrp7rkoaCpuauopsmwusjzsrjO3LG0ud+mpqK2pKGcsJicosCoo6fEn5ufsKyov+Oxss/tp63F8aOau+KlnZektrG33MHE1Oy4ub3Mo6Ow1qeurrKuqqi5raqz7aahpu6ppaTasrKrsL2/zLKvq7zooJug5KukmaiutcXhqrG/5bOz2fizs8fpqaG97qamoqewptTWy9Xi7bfAyea4v8nsxsrS6rrCze6yr77kpZy216iipMGup523raWkxa6opLGstsfprK603aOlru+dmJvDpqey3rO20cW9wMLKqaepx6CgoLuinpaprKmfq6ijlsmppK3eqaurxK2lv+CqqNLxqKKrvbKxvt6wr6eTt7zI1bi60/S1tc/po6SuurOsxPatqbHZsrKwr7C2yO6rrKzIqq62r7GqtKukn6Cropy13aSkuOqqpbXktLPB5aOms+utqbLtsK6z17i1uMq3tbe/rKWiwZeVmraVkpOnn5yjzqqaquSusLHEr7bn2q2yutSysqWmq6K157eysci/vcDkrbCz2KCfmaGhnq3opqChwqalvPCipaWirKehsre7vdi2s8van5aUu6CclZesn52ts7rJ666zzOy2tLPHrqqoya6hx/WqpJ+jwcXIzdzj7fDCx9Hvs73h46eyxe+srrPMrbS8zrCtveOtsbSbqKPY65+gtteysbrfn6LD8Zueq9KurbLGqafG9KOmr9CvvNTJvb/H37S71vOtrsfvq6eo56Wjsd6ioKrnqqOo3q2rxO+cnKS0nZ+ct6WkpLO1wez5q6690cDC2vGusc/vrLC727Cry++yrbe3pqKdmbKzxuqzs7i/s7nQ8Kuuvt6opaO3sKqvzq6pvuqwtMPyqq/C8KurscCioqnJp6iqv6qqyO6moKLft7W746elrducobDjoZ+vt6Wg1++1rrXyqamw17O3xeDCy9Tct7TB66yvueSpra/IsLK657GyweGnpLDSpaiv4K6kqcSrqazNo6Wdp7KtqsesrMbrtr3I3KOnoKCjnrvvsqey3a2osuinoL3UsK/S8qiopKyinJ66naCo2amysOjBw7uuvb++1Z6en7efoKrep6SlvrGusc+usLbRsLS96K+u4velnMftr6qn06OgpLifnJearq/C4KOlrsekrLXXrrS/w7a8s6WtrdLoqKrD7aWrtuyjoqGanpyp2ZiSr/KjocLsmJebrqaortCopaPDsr3Q8q+zwti1ttverK7U8q60tLy1sKetpqO43qimq9u0t8zpq6686bavx9Wvqa7qs6+tv7Gzut+yusnwq7PD66+yr8mur8LxnJ+ct56dn6GjnpeQsa6w27asw/aqprTrpaex3aunwe+rp6vWq6elv7OzqqSwt7urvcC+uLS2va6rsLvkpKWsxa+svuKkqKrKrKvN8q+xzPW4u9TbsKmz5aimoK61r7TfwsrX7661xOeipLj2mp+pyaqhqM6yo7XrrrG8xK6vs8Csq7XOtLC90qSen66rsLXl2t3n7a+sw+Ooqrfuoae4866oq9Susrvmq7G906qsvaulpajZpqOpv6KpxPiup6/UtLvV5K62yuqqq7XPsLXJ5quus/Gmp7TOp52eoKWirbalp6Tbqqemt6Ckue6clavdopyRm6qkmJ6joZ6msK+3yMLFxrq0tq+xsbbE3K6ytbyqrbnQqrC0vKurs96mra++qqqvyaWopLGvrM3sq6rE9bCuuuyvrrDArbC/2a2xvtypqKStr62kpqmjsN+mnpWGp57JyLGiqtCwsKvZsLLE8q21zO+ts7fFqqrBxqqlor+1sK3is7bG562vrrywt77MpaCm2ayu3fOfnqfEpqiywKirq7e5xs+9sL7VsqeqteulqKK4rqqo8ry+xPWwr6nErK+w3aKjo6uxq6HJqqWknJufqMGjnqK9u77K3LnA1Ouyu8XWxMK96MnT1uu1t8bws7C1xKqmtM2ss7bkrKzS9qWnsuKln5yZpqG/2qSosbyqo6znsLPP9bm8vKa3ws7bu77FzLC31e2ioqGrpqO68KqmrM2rorbqrbDK7LCwwuqemZSamprD76KhnLCtqrS9r73U5bS5v8Wwqr/zoavY962yr9mtrayipJ3H5p6Zr+WoorrqnJqz7Kuxxtyxs77jr7CxsrK2tKukprTmr6y016yquuSwrqWepKOw5qKeos6lnpamoJjMpaOYjMupppywtq2r3bSxvfC6w9PcusHX4bOwpqmspJi1sq7D6ailu/GyrsDwqKa58aWgqdqtqMvto5ylyaCaob2joqHRtb7R76qzy96kpKXRoZ+bpqSjn9qtrbfZr66otammqc2krb3osLO7w7Grw/KfnaTHoqOqx8PM5O2uts7hq7jC9bu7uunJzt32tbXEtKqpt9Wuqq3NpKKbqq2ppKyjpLjrrqeluq6rscmnqsDvsrnG5Li/yOm1vsG4sbrE5rKw2fWno7XTpam06qKgqNmiorHqo56WmKSlp7ugn9TvpqOpvaqpoaqqqMLpqauqoLS+0eOvs975qa217Zmspa2uqqPSoZ/S8Z+hqNSfnaPRq6eeoaOnud2nqq2oubzN7KiltNauscHpq6yorrCtp9Omm5e7ppyWr6ylve6koKXLl5mn5qerwOqooqbYqqDBq7Oso5K8wszlr7a1x8HI1uuwqrDHnZu/76KdmcGjqs3qpqq/8KamqcmmoaCzpqOspqenrtCsqLDcsLTD7LW6vty3v8/woqCotKijp8Kpnp/QpaKt3qioysqlqa/fp6qwzrKws8qtrbXqpaa23aqksOizub3Ts7/e66mxq621u7/P3Ons9LG22/OsrLu3qKTL7qqluu2vq5qnsKK54aektt2qp6zDs7bB1K+71/Kns7u+sa6pt6etvemrqarJpqGWnaehtO6ioqLIoaDK8p6boMOinqHLpJ3C4Kylp8yuraqqtLXJ9K66xumsuLvLpa6zwqyprcCtrKqopaDPzKSho7Gqq7Hdsay0x7O2trWxu8rptcTh9Lu9vbuwtNLxqq2/5aOqrdCtrKbMqKax5KuhnKWlpKLQrq2sza2pzPOrsNL0q7TF2Kmmo62xq7jmrqirsrK1xOqvtbvwpqm46KOjsbekoaLRpqCcr52lqrulqb3xp6y50KmsrNCjpqa0rKfY6rSxv+O1s7fjr7PA5rKwwOypoZGeo56XmqSgnteqqqzgrqyuvLe7y+26v8jwtL3Tta6t0/OrqJ7PrKyz37K2vui1trrEy83b99Pa6fa4u8jqsrDR7K+tyuS0sLPSrbG75a6mo6OorMD2r7PB4LawtOqtu9nxqK3I8LSstOyppa7Ypaay36Sfmp6oqbDMpqmrw6Gfq9Oinp6ZqaSw062mqOCysM/3q62vv7K2xM2yvcbsu8HN3qqor9ienZuXrafE2a2ozvGpqaWrsLm37by/wLK0u8DRsrnc8q6ytsTGw9PwrbO/2aWinpugnpzCsrCsyrS2z+ewsbzzm5ql1aKilqapp6/dtrzDz7q8yt2nqrjarKKgrKyiodyup57Us7W886etwOmsn6Xbnp2746qklqaqq6/erKuy36+zwuWrsb3Uq6u76aamrc6rpbLno5y7866puvG0tLzStbK50a2mseKjnpqypqWi16asruG9vc3itLrD7be70O+uscLep6Cy9a6qoLGoqKzTuLvD58vFuLjW2uTRwb/Aybu6uOatrq3JsK+tvLS0uNywtMPdrbjB6KyxxvKrqazbq7C54quvsrarqMXprqKetLGmqNOlprLWsqqq3rS9yO6qqrnvqKi66auuut6rpqnBqKfB9rGuyeywt9Hnp6uz7KWpsuqko6jEq6idoLCj3PWtsbO4rrK33q21zPOttbzSs7zAz6241eq2s7nIt7HO8KypqdGhmqTnqqSgybu2uufAxNvnp6mmzZiXmayanJi+qKel07C0s+C8v8PQuLzE2KmirO6gobnioqGs2Ketp8+xssrttLPK452emY+ppbfjpaaouqmprd6rscfrsLbK6aWqt+6gmKTmoJ6duaakp6qjqK/ksbG94ba2tcC5tb/hqqemnqWnr+GvtcTdtr3L77m7wtO2urrIq6mjoqSgl8GrpqnRqaC27Li3tMa1tcnp0tzp+MDI3+6tsK+tnZ2nw6qmqsyus6/atLnD7qqttu6gq8ztpqarsaemrMmssrzatbu/1qm2yKWjp8HtqKqz1q2tyeutsLbKr6+tsLzE2fWxvM/voKGw16uor9CpqaCgrrTY7rCwsaSsr7bhq6XA66Wl0/SsnMnmsbGqrLa5v92ttMrYqrDC2qqy0fKnq7HLsK+qsra1sLmrq7Plrq2vsLKwqsWyusHjq6qdmbOxut2jmarkp6Ot1Kiiyei1utD3sLLI9Lu9yvSwrL/wqqDC3Z2ans2poKCzsrS1zLi7yNmtr8fAqai37KijpcyusLbsrbG63rG2xfCpoZ2opp6WkKibp6qkpLbjpqWmyK6nqtS0t8ztt7/Wz7OyseKtrKfOqqy48a+zwvW+wsDQqKiimaaem7efoaq7o5+pwqWfuvS2q6bAycnb8Nja3te3usHkp6+2z5+luOioqLvtra27866zrt6ysrC9qaypsK61t9KjoqrMqq241J+jqKKko8zQqaXB7KmouOSoqLDXqavC9KinuuXByMvdrbK925qmtdqmpqvNpKWiwKmmqsGqq7nRoqvM+aqnv+qrpqmfo53E7q6yva2xr7jTrLPT8qKnq7+nstL0qanE66+ko9irr7jop6ysvrC3wNSwt7zsqLG426KloammpKDFqJ+16rCnpc2ppqzVq6ahtLa4udaytMjst7awzK2iotuhpK7mnp+ozLWztca1vczluMLZ9qisttiuoqC0pqiq5rWxl4G0s7Gkqauz16ynq8ino6/Ps6uao6+rs9yoqK3SuL3N8bi8vtq4usSssK+z7LCzt+Gwp6/lt7nA6KepsLigl5OkoZah4Z6YnNyrqLrlta2s0MrL2PfP2NvysbK42q6zwfGop7TgpKes4LSxxvWyrbPBrLSuy6msvOStrLnfr6+/5ra0wN6upbO+pafP7KKf1+ysqLP1rrG1tbCyxua3ucPVwMPEr6Wmt7emp77Lqqi35rGqvuatoqe8rK2ks6ampqyprL/TrqfH9Jucmayoo5qtrrPA5aqyuMmvsbrGtb3K46+psuCtpKvosa6nrri9xeu6w9bqsrW/5KGirNynqKvWsKy98aCel6Kim67yoJik6J+dse6vqbTVtra+p6ipo7GgnKLYn5qavauoq960tbvyt7q94bO7yOaxsrnZraKw5aWbwd+uqqjDu7/O477B1OS1sK2ppaGhuKqmrNumqKLCqK6q2LK6vuO5wdPurrCsy6yqwuqtnpjCt66pyra4zeSos7XFl56mvqGeqsiioMTvrKimprKvwe+1sbLJyca8ua+ppKSjn5+2p6Sdo62psce0sbnVsrLN86WstsakqrSynJudwqShk8SqnrTwsqqqtqOZr+uwq7XTr6234KqrtNOutcLZtr3D4be41uaxqKG9r6vB5q6mxO+mo7Lxp6Ofqq6ryuuvr73ir7Lg3q+pqK2go6W1oqKjyK6twuKpsazHsrXD8bOxtditsKrAsay66bKxstqqra7Lp6enz7O41fGsqKivpqOepqmfp+iqpqrYpKCr5aaenbadm5m7pKKfzK6yvt2qr7/tpqepxqefo9Wmn5zBpqGfpqunpNuxsbzrrqiqv7Cey/CinKnSoJuUqLKxr6a5vcXSucHh7aitvOmlorPmoqCk16SkqdmlqbTjtr3Q36Gls9Gjnpy5nZWRrKOZk6Som5Sjq6rI56Kpye+uuNXDp6ex36qmpKC7vsHVzNDJ5tvZ6ua0r9btn5mpyaKdkp6sraXCr7fH6ry9v8ypp7jllp2w3ZSRp+Cjnpu8pZ2av6Kco9erqb3vrKqmsZ+tusqrs83opquy3Le20darq67ApqOr4qWjo8SmorvipaOkpqmnwfCenbbPpKSpqKeoq7ivrMDgq66xuqqopMCppqbTpqq27aOkwOqpobPoqqGeqa2vra2prsbnpKWqz62psdWpp8bmram83q2nseqoqZ+nrqbJ66ukstqtpqDOqKWaq6uordK4ucjktrq+17CyssmoqLfXq6m176WhxOqfm8frq6KUj6yfvNOuqJiYsKOn1qafmKmnoKfLt7C/7qm0xeigoaCsqajN9qqowdirqq7VqKedsq6uqb2jop+4qKa88KCbk5yknLLxo52Ula+nr9i2vOD4q6+u0K6xyOqtrbDWs7O85b6+0fDX2eLlrazP6qakmaiopbXbqqvW9Z6pv+ixtLvPr6PVpKKS0siqns/2pqKr3aCeqt+emqG8oJ2graqsueapp8LtsK2kv7Kuo6aspNT2op6x55+jte2inqLLqKOas6mrvterq8/0q6ensKaosb6in6Crp6ejxKyvtMeqpbr2qKWiy6Cly9uinJWdsKels7S2wdqussXio6yqvau0yu2prLbNqKfS+KmtvfGpq6O8paW+56GhpsetramftLCzv6ulw+q0r6Giubq04ay30vKytLrbqKzG6KOin6mpp67ZoZ6hvq2knqSxpqOrrqWj0KymnrCdnKzznZ6n4LGryPOrrbLJn6qz5qShtdWtpJ3Co6W4x6KlstOsp6Kip6Ct2KipvPCipKq+qZ/E7KShuuWtrr7curzCu7/Ez+Cwr7a4ra2xxLKyscvAw9r2ztPa3qusrcOioaS1pquxxaKq2/KkqLXmoaiy46SgkpKel+fvppOSn5+amrKgnaHNoKGo0a2ut96sr6/Tsa3RvLyz4vOsqr7Oq6KbvaOkxuqdoLzZoJ6euaOgueKqqq+6sqy0y7iyycOsqanTpKWnp6is1emopbrynZuq0qeloKSfo73hoJ+cpa6pvNuzr6W7tbrY6aqqwvCrsLXIsLLD46Kdqtimp7PWp6iltqmnnq2fobrWqauqtK2xwPGsra+/r6rV26eku7WvsNPzrrPO5KapqL+ho67Np6Or16inq9ajpaWktKzT7q+w1O2dmqPemqHA8KqepsimpaXMpaWmuqCbm5yinKOqpaSiramkq9Cenpq2p6jF7qiju/GppbPVrqve7qqgtLGnn8HHt7PH38DK1uW9xNTvt8HX9amrveCvqaGbztPb4Nbg4tezstLmra2qs7e5z8iwssjrrKrH5J+an6WkmqueopqcwKahn7qfmZSglZikyamuvd+tr7/brrfT17e6xry4sNHwqKfI86elo6eqqKTDnqCo0K+qvd6pqKKnsq22uK6pt9yqqK7gq6q5ta2isemjpqWZqabQtKegxPKiorTIp6irsbKwt8Kqqam6q6iz47ezsLOwq7TsqbPZ9Z2fsMSenpSYoZiUpqOkucqlpKuysau556uurbOoqbfppq3j2KesyvKmprGzoaq6vrG23O2yuMXAqqy3x6+wrLyqs9Hwp6mwva+40quwstHwqqmy8Kaprbuoo6C/pqieqq2mvt+kobqnqaHR5ausv+WkoLnxnZ6r2J6eq7aio7jmqKC15KmkoJuwqcvFqaSzpq2qs+y2t7ezsbK87a2vtcuno6HGr6G06b622e/AvrTHuLXe47q3zfi4tsvwsLSvr7K2r7empaGfoaCkzJ2XjJGZmpmsqKfQ86ekvOK1sbzorrKymaKqveGyr9D2rKy30bSwts2vrLPKopuUq6OivtmlpKCjqLTi1Kay3/aqp8PzqqXHw6mt1+2lp+H3sKfFwaunrayimJCgpJi58K+92e6ytLjjq7HL9K2zvNipoqCsq6aWnqmjutKfoqyupp3I3qOalqOcoMfppa6/76mrq76sp83nrKPE36aowqSiq9Xpqpyhn6ChvcWsrK7Msri+27K5yfSlprLTsKnY66+06vKlq+PYp6W316ixvsqkqKmrrq213ainzfCoo67Ts6qZp66qvuafoaOprKy25KOgt+uhn6S0pZyfmaqnlJKooK3RraKYoaigtdelo6bYr6ez666pp9Whn7b2np2s1KKfwNm/uMyn1tjf5Li73fGsr8bjs7O+8amqptqoq7vUoqWhyaKixdyhpaCqo6Pc2KaenKybnKnRop6w7KyqyPmqqLvvqqqz16qknKG1sa+vsa++1aipu+mbm6filJSw456Wm62moJ+Zpp+YmKymq9minaOso6auxLCroaWllcb2ppmz2bCn0fGosdLxlp7D8qSkqb+1stDhqqeloK6svpucotiso5iWnKKjrcWloaK8pKTN8qmloaeqrb70oaK04aSYmpannpyqqpiz4aKaoqOmo6CerKqvv7Cxud+sqr7rsKu8wbK24sGsrtnnpqOkt62oqaapq8Trqqqsr7a4weCzsrrIs6+2yKus2/WgnqngmJm40aaim5+rq8rlqam04LCp1OetqaGmtaK94qWin6GmocD1pqTD66Wen6OqoZawqqbV4aGbrdmrn5qbuL7k7dLa8vqutLi8rLTM3KyyxOOwsLHJqqetz6SsrLepqL3jrq2qpKymy+udoLfYmpm07quop7G2sLfLqaS+w6Ofm7aknZa6pqSlwLew4PO2ttTwp6jA8p6jxuebl5+1paPCraqbuMimnpmeo5qvzaWfopeopM6ymJSBs6qfruCorcrxmqewwKCftNKfp67Am6jn+rOtrLuvnY2gpKDb1Z+Top2qpaq2pKCl6KeinLqimrDsqqaknJ+nzeqdnbC+opubnqmnp+KkpbfmqKOnvrGwveiysK+9s7DG86qq26yorsypqqm91K6swOi3ur/SqK3E57a2u722u8PUwMHm6LCy2eiorMm7pKjK9p+jn6yhoLfOqKKZkq2spr6ztsSfu66rnK6fvM2fotr1qKS98auqvumpqL/XrKqrnaqSsNulnYyaq5+oxLetopzj6fDowMDB1aervvCloqjKra+43rG0tbmysKesqqqkvKywvOmiqrbVoqPN76+trc64uL3WtrOvtKqnpp2pnb/OpJ654pqhr8ilqLP1trW+57W2yLq2t7vTp6Kaq56cwuyppKjUqaGly6Ku4feXnMDkmrbO4ZWSkIqwopm+sqqx7rO+zbOtqZqQopiEnp2WvMCjquimsLbu1K6wx/Wfn8zrl5m486ShnqKmnZPMqKmfs6Oforimnpqgq6LGo6Camr2trKG5rrCzzrWx2PCyrrbJqaO+7Kmcss6poZWoq6iaoKelyKGyrbDet73L36+vw/S1tcztvsDc2LvP1bu3udvZs7K706Omx+Olpb/aq6uvtq2rv++qqJWfsam52ri42OWzu+nmrq7Ny6OlnKirp5y9qKWYkKGi4bClmLOippCTlbSoveLNy+n62eHez8TI7/mzr66iqaCWoq2qwui1sayxtbLO16qwuuywutvyq667yqysuNe+wLzbvMHA4bKwsq+1ssHPtavR87Suvemno7DjsbHA8K2wo7qztc3uqKrV8LOtzcKxqL3HubTFyKmk1fWiss7rnJ+imqmnt+ynk7bws6CexrCtqc65ud36xM7IrKSgutCklZWmpcDt16quwOCurMG8pKba6aGmteSrqbDooZ+u06mrq7qoqtbptLW+47i06/OuqbW1ravK7bi1tsK3uMnzrq3P4bm2qqetocTdqJmlsbq5uqytqaS2qam45bq54Pi3vtb3tb3i+bm+4um1sM2ytLSxwry5tberra60s7i83LGxyfOxreHzsK7Lzbmq5Oa2v+HOucLTsaywsauws9LktrSuobi1v96lprbpp5bU5rOz7viyqr6mwb/A0+Lq7eTY2+nkvrrN4r23vNHOw+f2xL3C0dHU6vjJ0Nvnyc/Y29HY4+7N0e74xcrV5MvJzevMydf0y8fg9dHQ0s/KycTfxsK1t8PBzPPKy8POua7D1b2yxOrLvNru0MfQ8c7T2vq0ssbbytPf7sjI1a/Kx7me6PDu6sXDt8S5ubHf0tHe3NbdxtmzvOH2ubfM+NLc3+fO6ff5wMHAncXEz7jW0tzhx8HT5LGyw+S6trepzMzp9MbF18DW0O32zcnc8c3G1OvJz9Xbur3K0c/M2MrZ1O/0x7C5tM/V57vT2O3evcHe+tDMx87Q0NHhzM/a7c3Py93AvM3hydTltMbN8NzW1erjwb24w9fX2PXHx9r6ysnVvcK9573b3uTf1NriydDZ6evGzNTZ0dvr99zg7PnJ0uHQxcnd9dff4a25t62oytDe6N/j5t0=";import*as yo from"../vendor/three.module.min.js";var Fo=ut(824913),pn=ut(732409),Rr=4.5,ls=(t,e=3)=>new yo.Float32BufferAttribute(t,e);function jo({veil:t=!1,coarse:e=!1,tips:o=!1,hairs:s=!1,loose:r=!1,down:i=!1,hand:p=!1,light:f=!1,inPlay:u=!1,middle:c=!1,foundation:x=null}={}){let d=C=>x?Array.from(x.getAttribute(C).array):[],a=d("position"),n=d("normal"),l=d("info"),w=x?Array.from(x.index.array):[],b=e?0:p?1.944:r?.684:o?.559:Rr,h=t?5:p?7:r?i?10:6:o?7:c?6:e||f?5:u?6:8,m=t?c?6:9:p?21:r?i?21:11:o?9:c?11:e?6:f?29:u?34:92,v=p?11.17:r?4.12:o?4.36:18.7,k=-b*Ie,N=!o&&!r&&!e,P=r&&!p,z=N?.462:P?.397:.381,y=N?.618:P?.668:.651,O=N?.771:P?.827:.849,U=(C,R,X,L,H,V,J)=>{let Y=k*(N&&!s?Te(1,C):C)+Ce*X,G=$(Y),se=-K(Y),ce=$(R),F=K(R),ae=e?0:z,B=e?1:y,le=e?1:O,be=(ae+B*ce)*L,ne=le*F*L;a.push(G*be+se*ne,C,se*be-G*ne);let E=k*(F*((le-B*B/le)*ce-ae*B/le))/v,I=Mt(1-H*H)/Mt(1+E*E);n.push(I*(ce*G+F*se*B/le),H||I*E,I*(ce*se-F*G*B/le)),l.push(V,J,0,X)};if(s)if(i&&r){let C=ut(770417);for(let R=0;R<229;R++){let X=a.length/3,L=R%2,H=C(0,Ie),V=C(-1.243,1.243),J=C(.364,.983),Y=C(.018,.071),G=R>=137,se=G?26:31,ce=R%7===1,F=G?C(.037,.134):ce?C(.234,.459):C(.048,.263),ae=R%4<2?1:-1,B=G?ae>0?.958:.042:C(-.002,.998-F),le=G?C(.14,.496):C(.111,ce?.351:.518),be=C(-2.1,2.1),ne=C(1.37,2.945)*Ie;for(let E=0;E<=se;E++){let I=E/se,D=K(I*Ce),ee=K(ne*I+H),_=D*(ee*Y+.034*$(ne*1.67*I+H)),te=be+V*(I*(G?.574:.21)+_),ye=B+(G?ae:1)*F*I+_*.054,ke=(G?.894:.978)+le*(G?I:D)+_,ge=G?.841-.484*I:.568+.294*D;U(ye,te,L,ke,0,J*ge,K(H)),l[l.length-1]=2+L,E&&w.push(X+E-1,X+E)}}for(let R of[-1,1])for(let X=0;X<15;X++){let L=X*2.39996+R*.491,H=C(.333,.928),V=L+C(-1.461,1.461),J=C(-2.41,2.415),Y=C(.103,.392),G=C(.257,.412),se=.391*C(.459,1.116),ce=C(0,Ie);for(let F=0;F<10;F++){let ae=a.length/3,B=12,le=F===0,be=C(.062,.172),ne=C(.352,.995),E=C(0,Ie),I=C(-.985,.875),D=C(.51,.975)*.105,ee=C(-.182,.182)+L,_=H+C(-.115,.076),te=le?se*1.513:se*C(.738,1.242),ye=C(1.955,3.431)*Ie;for(let ke=0;ke<=B;ke++){let ge=ke/B,Oe=K(ge*Ce),Ze=V+J*ge,xe=ge*(1.75-ge),j=D*Oe*(.571*K(ye*ge+E)+.513*K(25*ge+ce)+.51*$(9*ge+ce)),Z=xe*Y+.153*Oe*K(8*ge+ce)+j,q=R>0?1:0,T=_*$(ee)+Z*$(Ze)+j+ge*be*$(E+ge*2),de=q+R*(ge*(G+te)-G+.047*Oe*K(8*ge+ce)+j)*.159,ue=_*K(ee)+Z*K(Ze)-j*.834+ge*be*K(E+ge*2);a.push(T,de,ue),n.push($(Ze)*ge,R*(1-ge),K(Ze)*ge),l.push(ne*(.591+.497*Oe)*(1-.336*ge),I,0,4),ke&&w.push(ae+ke-1,ae+ke)}}}}else if(!o&&!r){let C=ut(c?314717:i?871647:195277),R=c?f?6:14:f?19:i?126:u?32:108;for(let H=0;H<R;H++){let V=H%2,J=H<R*.149,Y=H>R*(c?.724:.703),G=a.length/3,se=C(0,Ie),ce=C(-1.743,1.743),F=Y?C(.011,.096):C(.031,.128),ae=J?C(.852,.933):C(.023,.957),B=J?1-ae+(i?.009:.013):Y?Te(1-ae,C(.058,c?.2197:u?.127:.195)):Te(1-ae,C(.041,c?.173:u?.088:.147)),le=i?Y?C(.062,.199):C(.095,.444):Y?C(.059,.289):C(.238,c?1.183:u?.866:.944),be=C(.4,2.7),ne=C(u?1.114:2.3,u?2.211:3.8)*Ie,E=c?6:i?Y?23:16:u?f?4:Y?10:6:28;for(let I=0;I<=E;I++){let D=I/E,ee=ae+B*D,_=K(D*Ce),te=F*_*(u?.392:1.149),ye=.938+le*_+.071*K(D*7+se)+te*($(D*ne+se)+.38*$(D*ne*1.716+se)),ke=ce+(Y?D*.753:_*(.24*$(D*be*Ce+se)+te*1.63*$(D*ne+se)));U(ee,ke,V,ye,0,.157+_*.825,K(se)),l[l.length-2]=1.194*te*(K(D*ne+se)+.532*K(D*29+se)),I&&w.push(G+I-1,G+I)}}if(i){let H=ut(714886);for(let V=0;V<16;V++){let J=V*2.39996,Y=H(.189,.846),G=J+H(-1.36,1.36),se=H(-2.56,1.59),ce=H(.164,.509),F=H(.768,1.02)*1.189,ae=H(0,Ie),B=H(-.728,.584),le=H(.034,.096),be=H(9,20);for(let ne=0;ne<7;ne++){let E=a.length/3,I=13,D=H(0,Ie),ee=ne===0,_=H(.086,.207),te=J+H(-.236,.236),ye=Y+H(-.096,.163),ke=H(.086,.247),ge=H(.056,.124),Oe=F*(ee?1.322:H(.633,1.171)),Ze=ie(B+H(-.546,.646),-.974,.977),xe=H(.447,.914);for(let j=0;j<=I;j++){let Z=j/I,q=Z*(1.827-Z),T=K(Z*Ce),de=G+se*Z,ue=D+Z*be,W=T*(le*K(Z*23+ae)+ge*$(ue)+.022*$(2*ue+D)),Q=q*ce+.143*T*K(Z*8+ae)+W,oe=$(te)*ye+$(de)*Q+Z*_*$(D+Z*2.66)+W,A=K(te)*ye+K(de)*Q+Z*_*K(D+Z*2.66)-W*.757;a.push(oe,1,A),n.push($(de)*Z,1-Z,K(de)*Z),l.push(xe*(.762+.376*T-.411*Z),Ze,Z*(ke+Oe)-ke+W,0),j&&w.push(E+j-1,E+j)}}}for(let V=3;V<l.length;V+=4)l[V]+=2}let X=c?2:f?6:i?0:u?11:74,L=u?6:21;for(let H=0;H<X;H++){let V=C(0,Ie),J=C(.041,.89),Y=C(.718,1.45),G=$(V)*J,se=K(V)*J,ce=V+C(-1.06,1.06),F=C(0,Ie),ae=C(-2.72,1.95),B=a.length/3,le=C(1.9,3.23)*Ie;for(let be=0;be<=L;be++){let ne=be/L,E=K(ne*Ce),I=ne*ae+ce,D=E*(.078*K(ne*le+F)+.04*$(ne*28+F)),ee=ne*(.463*Y+.268*E)+D;a.push(G+$(I)*ee,1,se+K(I)*ee),n.push($(I)*ne,1-ne,K(I)*ne),l.push((.458+.441*E)*(1-.575*ne),K(F),-.167+ne*Y+E*.392+D,0),be&&w.push(B+be-1,B+be)}}}else{let C=u&&r&&!p,R=p?55:r?21:46;for(let X=0;X<R;X++){let L=X%2,H=X<R*.293,V=X>R*.67,J=a.length/3,Y=Fo(0,Ie),G=Fo(-1.738,1.738),se=Fo(.126,V?.421:o?.536:p?.691:.517),ce=H?Fo(.72,.98):Fo(.021,.872),F=H?1-ce+(o?Fo(.033,.102):Fo(.026,.083)):V?Te(1.01-ce,Fo(.169,.359)):Te(r&&!p?1.036-ce:2,Fo(.092,.259)),ae=C?4:p?9:r?7:11;for(let B=0;B<=ae;B++){let le=C?Qt(B*7/ae)/7:B/ae,be=ce+F*le,ne=K(le*Ce),E=.994+se*ne+.058*K(le*9+Y)+.031*K(le*16+Y*.67),I=G+(V?le*.348:.332*K(le*4+Y)+.189*K(8.3*le+Y));U(be,I,L,E,0,.14+ne*.86,K(Y)),B&&w.push(J+B-1,J+B)}}if(o){let X=ut(372656);for(let L=0;L<30;L++){let H=a.length/3,V=L*2.39996+X(-.53,.53),J=X(.037,.216),Y=X(.226,.519),G=X(0,Ie),se=X(.24,.747),ce=X(-.57,.57),F=X(-.8,.59);for(let ae=0;ae<=7;ae++){let B=ae/7,le=K(B*Ce),be=.051*K(G+12*B),ne=J+(Y-J)*B+le*be,E=.874+se*le+.11*K(G+B*12)+be,I=V+ce*B+le*(.11*$(13*B+G)+be);a.push(E*$(I),ne,E*K(I)),n.push($(I),.39,K(I)),l.push(.13+le*1.014,F,0,0),ae&&w.push(H+ae-1,H+ae)}}}if(o||r){let X=o?72:p?48:22,L=C?3:o?11:p?8:4;for(let H=0;H<X;H++){let V=pn(0,Ie),J=.822*Mt(pn()),Y=$(V)*J,G=K(V)*J,se=V+pn(-1.38,1.38),ce=r&&H%2?-1:1,F=ce<0?0:1,ae=pn(.322,o?.995:1.223),B=pn(-.323,.312),le=pn(-1.4,1.412),be=pn(0,Ie),ne=a.length/3;for(let E=0;E<=L;E++){let I=C?Qt(E*4/L)/4:E/L,D=K(I*Ce),ee=se+le*I,_=o?ae*I*.496+B*D+.072*K(9.92*I+be)*D:ae*I*.389+B*D+.063*K(12*I+be),te=F+ce*(o?-.016+I*.211*ae+.044*D-.024*I*I+.012*K(I*10.77+be)*D:p?-.009+I*.131*ae+.026*D-.018*I*I:-.047+I*.159*ae+.042*D-.039*I*I);a.push(Y+$(ee)*_,te,G+K(ee)*_),n.push($(ee)*I,ce*(1-I),K(ee)*I),l.push((.511+.451*D)*(1-.501*I),K(be),0,0),E&&w.push(ne+E-1,ne+E)}}}}else for(let C=0;C<(e?1:2);C++){let R=a.length/3,X=r?2:0,L=Math.acos(-z/y),H=e?h:h+1;for(let V=-X;V<=m+2;V++){let J=V<0||V>m,Y=ie(V/m),G=P?1-.076*S(.898,1,Y)-.047*S(.904,1,1-Y):1-.031*S(.89,1,Y),se=J?V===-1||V===m+1?o?.886:r&&!p?.776:.759:.001:G,ce=J?(V>0?1:-1)*(se>.1?o?.117:p?.082:r?.081:.382:o?.221:p?.128:r?.13:.606)/v:0;for(let F=0;F<H;F++){let ae=e?Ie*F/h:L*(2*F/h-1);if(U(Y+ce,ae,C,se,J?Math.sign(V)*(se>.1?.73:1):0,$(ae),K(ae)),V<=m+1&&F<h){let B=R+(V+X)*H+F,le=R+(V+X)*H+(F+1)%H;k<0?w.push(B,le,le+H,B,le+H,B+H):w.push(B,le,B+H,B+H,le,le+H)}}}}let g=new yo.InstancedBufferGeometry;return g.setAttribute("position",ls(a)),g.setAttribute("normal",ls(n)),g.setAttribute("info",ls(l,4)),g.setIndex(w),g}function Jr(){let t=[],e=[],o=[];for(let i=0;i<6;i++)for(let p=-1;p<=1;p++){t.push(p,Te(1,i*.2),p===0?1:.03),e.push(0,0,0,0);let f=3*i+p+1;i<5&&p<1&&o.push(f,f+1,f+3,f+3,f+1,f+4)}let s=t.length/3;t.push(0,1,0),e.push(0,0,.59,0),o.push(s-3,s-2,s,s-2,s-1,s);let r=new yo.InstancedBufferGeometry;return r.setAttribute("position",ls(t)),r.setAttribute("info",ls(e,4)),r.setIndex(o),r}var r1=`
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
    float height=1.-lift*${Vn};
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
    vWool=vec4(turn,t*${Rr.toFixed(1)},info.w);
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
`,Dr=(t={})=>`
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
${Wn}
${ks}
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
`,i1=Dr();function jn(t,e={},o=!1,s=o){let r=t.uStudio.swatch,i=e.LOOSE?4:e.TIP?3:e.MID?2:e.FAR?1:0,p=o?s?{CAST:1,ARCH:1}:{CAST:1}:{},f=!!e.HAIR,u=!!e.VEIL;return r||(p.STRAND=i,p.HAIR_MODE=String(f),p.VEIL_MODE=String(u)),new yo.ShaderMaterial({uniforms:{...t,uPly:{value:i},uFlyaways:{value:f},uVeil:{value:u}},defines:p,vertexShader:r1,fragmentShader:o?"void main(){gl_FragColor=vec4(1.);}":r?Dr(r):i1,alphaToCoverage:!o&&!f&&!u&&(i!==1||t.uStudio.value===1),blending:f||u?yo.NormalBlending:yo.NoBlending,transparent:f||u,depthWrite:!(f||u)})}import*as bt from"../vendor/three.module.min.js";var ba=t=>({value:t}),ga=`
uniform sampler2D uCut,uAge;
uniform vec2 uLawnSize;
uniform vec2 uFeet;
${Ss}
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
${Wn}
${ks}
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
`,l1=`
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
`,c1=`
varying vec3 vP;
uniform vec4 uSatin,uDent;
uniform sampler2D uWeft,uDown;
${jt}
${ga}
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
`;function u1(t,e){let o=ut(642),s=[],r=0,i=e?5:4,p=e?46:43,f=e?11:8,u=[],c=[],x=[],d=(h,m,v,k,N,P,z,y,O,U,g)=>{let C=u.length/3,R=r++%i===0?c:s;for(let X=0;X<=U;X++){let L=X/U,H=K(L*Math.PI),V=L*y*(e?1:1.16)+z,J=k*(e?1:.79)*(L-.5)+H*N*(e?.603:.779)*K(V),Y=e?N*($(V)-.5):N*(.882*($(V)-.5)+H*.238*K(3.7*V));u.push(h+J*$(v)-Y*K(v),-4e-4+P*(H+.16*K(V))+83e-5*L,m+J*K(v)+Y*$(v)),x.push(O+g*H*(e?1:.981)+.089*K(L*16.35+z)),X&&R.push(C+X-1,C+X)}};for(let h=0;h<p;h++){let m=o(-.089,.089),v=o(-.089,.089),k=o(-.693,.693)+(h%3?0:o(-1.76,1.76)),N=h<9?2:1;for(let P=0;P<N;P++){let z=r%i===0,y=o(-.243,.314)+(z?.184:.052)-(e?0:.017),O=o(.0041,.0113)*(z?1.262:1)*(e?1:1.113),U=k+o(-.225,.225);d(m+o(-.005,.005),v+o(-.006,.006),U,z?o(.022,.057):o(.018,.043),o(.0018,.0073),O,o(0,Ie),o(4.812,8.9),y,f,o(.096,.233))}}let a=new bt.Float32BufferAttribute(u,3),n=new bt.Float32BufferAttribute(x,1),l=new bt.ShaderMaterial({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      ${ga}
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
      ${ga}
      void main(){
        float castShadow=contact(vWorld,vec3(0.,1.,0.));
        float level=uStudio>.5?.486:.5046;
        vec3 curl=vDye*(.876+.589*castShadow);
        if(uStudio<.5)curl=vDye*(.876+.436*castShadow)+vec3(1.,.886,.491)*.084*castShadow;
        gl_FragColor=vec4(curl*(1.-.199*uDusk)*(1.-compression(vWorld.xz)),level*opacity);
      }
    `}),w=new bt.Group,b=[c,s].map((h,m)=>{let v=new bt.InstancedBufferGeometry,k=new bt.InstancedBufferAttribute(new Float32Array(1600*4),4),N=new bt.InstancedBufferAttribute(new Float32Array(1600),1);k.setUsage(bt.DynamicDrawUsage),N.setUsage(bt.DynamicDrawUsage),v.setAttribute("position",a),v.setAttribute("shade",n),v.setIndex(h),v.instanceCount=0,v.setAttribute("tuft",k),v.setAttribute("reach",N);let P=new bt.LineSegments(v,l);return P.frustumCulled=!1,P.renderOrder=1,w.add(P),{geo:v,batch:k,gain:N,object:P,full:e?m?1.081:2.072:m?1.31:2.18,fall:e?m?2.39:3.869:m?2.87:3.913}});return{mesh:w,layers:b}}function Hr(t,e,o,s=!1){let r=s?2:to,i=s?2:Yt,p=e.cols*e.rows,f=new Float32Array(p).fill(-200),u=new Float32Array(p),c=new Uint8Array(p*4),x=new Uint16Array(p),d=0,a=se=>{let ce=new bt.DataTexture(se,e.cols,e.rows,bt.RGBAFormat);return ce.magFilter=ce.minFilter=bt.LinearFilter,ce.needsUpdate=!0,ce},n=a(e.mask),l=a(c);Object.assign(o,{uCut:ba(n),uAge:ba(l),uLawnSize:ba(new bt.Vector2(.04*e.cols,.04*e.rows))});let w=new bt.PlaneGeometry(r,i,Qt(r*19),Qt(i*19));w.rotateX(-Math.PI/2);let b=ut(5492),h=w.attributes.position;for(let se=0;se<h.count;se++)h.setY(se,b(-98e-5,.00113));let m=new bt.Mesh(w,new bt.ShaderMaterial({uniforms:o,vertexShader:l1,fragmentShader:c1}));m.renderOrder=9;let{mesh:v,layers:k}=u1(o,s),N=new bt.Group;N.add(m,v),t.scene.add(N);let P=[];for(let se=-r*.5+.09;se<r*.5;se+=.18)for(let ce=-i*.5+.09;ce<i*.5;ce+=.18){let F=b(-.432,.432)+(b()>.5?0:Math.PI)-(s?.586:b()>.41?1.942:1.291);P.push(s?[se,ce,$(F),K(F)]:[se+b(-.032,.032),ce+b(-.028,.028),$(F),K(F)])}let z=new Float32Array(p),y=new Uint32Array(p),O=0,U=-1;function g(se,ce,F,ae){if(ae<.001)return;let B=(se+Ht)*25-.5,le=(ce+Rt)*25-.5,be=25*F,ne=Te(e.cols-1,Be(B+be)),E=Te(e.rows-1,Be(le+be));for(let I=me(0,Math.ceil(le-be));I<=E;I++){let D=(I-le)*(I-le);for(let ee=me(0,Math.ceil(B-be));ee<=ne;ee++){let _=I*e.cols+ee;if(!e.mask[_*4])continue;let te=ae*(1-S(.083,1,((ee-B)*(ee-B)+D)/(be*be)));te<=z[_]||(z[_]||(y[O++]=_),z[_]=te)}}}function C(se){if(s||se<=U)return;let ce=se-U;U=se;let F=Math.exp(-ce*6.873),ae=0,B=!1;for(let ne=0;ne<d;ne++){let E=x[ne],I=Qt(255*S(0,.08,se-f[E]));I!==c[E*4+3]&&(c[E*4+3]=I,B=!0),I<255&&(x[ae++]=E)}d=ae,ae=0;for(let ne=0;ne<O;ne++){let E=y[ne],I=z[E]*F;I<=.012?(z[E]=0,c[E*4+2]=0,B=!0):(z[E]=I,y[ae++]=E)}O=ae;let le=o.uBar.value;for(let ne of[-1,1])for(let E of[-Wt.back,Wt.front])g(le.x+E*le.z+.283*ne*le.w,le.y+E*le.w-.283*ne*le.z,.069,.786);let be=o.uSole.value;for(let ne=0;ne<4;ne+=2){let E=be[ne],I=be[ne+1];for(let D=0;D<4;D++){let ee=D/3,_=E.y+(I.y-E.y)*ee;g(E.x+(I.x-E.x)*ee,E.z+(I.z-E.z)*ee,.122,1-S(.004,.039,_))}}for(let ne=0;ne<O;ne++){let E=y[ne],I=E*4+2,D=Qt(z[E]*255);D!==c[I]&&(c[I]=D,B=!0)}B&&(l.needsUpdate=!0)}let R=new Uint8Array(p),X=new Uint16Array(p),L=[],H=0;s||(e.onLay=se=>{R[se]||(R[se]=1,X[H++]=se)});function V(se,ce,F=!1){let ae=!1,B=[];for(let be=0;be<(s?p:H);be++){let ne=s?be:X[be],E=4*ne;if(R[ne]=0,!e.mask[E])continue;let I=e.mask[E+2]-127.5,D=e.mask[E+3]-127.5,ee=(Math.abs(I)>Math.abs(D)?I:D)<0?255:0;if(f[ne]<-160)f[ne]=se,s||(x[d++]=ne),ce&&ce(ne);else if(c[E+1]===ee)continue;u[ne]=se,c[E+1]=ee,s&&(c[E+3]=255),B.push(ne),ae=!0}H=0,B.length&&L.push({lit:B,at:u[B[0]],last:-1,finishing:F});let le=0;for(let be of L){let ne=be.finishing?.296:10,E=(1-S(0,ne,se-be.at))*(be.finishing?.78:1),I=Qt(255*E*(.136+.864*E));if(I!==be.last){for(let D of be.lit)u[D]===be.at&&(c[4*D]=I);be.last=I,ae=!0}se-be.at<ne+.1&&(L[le++]=be)}L.length=le,ae&&(l.needsUpdate=!0,n.needsUpdate=!0)}function J(){H=0,R.fill(0),L.length=0,d=0,f.fill(-200),u.fill(0),c.fill(0),z.fill(0),U=-1,O=0,l.needsUpdate=n.needsUpdate=!0}let Y=new bt.Vector3;function G(se,ce){let F=se.position,ae=s?2.72:ie((t.scale||802)/896,.673,1.39),B=1/(ae*ae),le=F.y*F.y*.33;for(let be of k)be.geo.instanceCount=0;for(let[be,ne,E,I]of P){let D=((be-F.x)**2+(ne-F.z)**2+le)*B;if(D>19.697||!e.isCut(be,ne))continue;Y.set(be,0,ne);let ee=!0;for(let te of ce.planes)if(te.distanceToPoint(Y)<-.19){ee=!1;break}if(!ee)continue;let _=Math.sqrt(D);for(let{geo:te,batch:ye,gain:ke,full:ge,fall:Oe}of k){if(_>=Oe)continue;let Ze=te.instanceCount++;ye.setXYZW(Ze,be,ne,E,I),ke.setX(Ze,1-S(ge,Oe,_))}}for(let{geo:be,batch:ne,gain:E,object:I}of k){let D=be.instanceCount;I.visible=D>0,D&&(ne.clearUpdateRanges(),ne.addUpdateRange(0,D*4),ne.needsUpdate=!0,E.clearUpdateRanges(),E.addUpdateRange(0,D),E.needsUpdate=!0)}}return{group:N,surface:m,mesh:v,reset:J,refresh:V,wisps:G,times:f,pressure:C}}import*as pt from"../vendor/three.module.min.js";import{Vector3 as Yr}from"../vendor/three.module.min.js";function Ur(){let t,e,o,s,r,i,p,f,u,c,x,d,a,n,l,w,b=new Float64Array(4),h,m,v,k,N,P,z=!1;function y(){o=void 0,z=!1}function O(D,ee,_,te=0){w=.036*te,s=D.x-t,r=D.z-e,i=Ae(ee-o),t=D.x,e=D.z,o=ee,_>0&&s*s+r*r<.06&&ze(i)<.5||(s=r=i=0);let ye=_>0?1/_:0;x=s*ye,d=r*ye,a=i*ye}function U(D){let ee=o+i*(D-1);if(u=K(ee),c=$(ee),p=t+s*(D-1),f=e+r*(D-1),n=x*c-d*u,l=x*u+d*c,z=Ns(p,f,u,c,b),z){let{heave:_,rake:te,bank:ye}=Ms(b);N=_,m=K(te),h=$(te),k=K(ye),v=$(ye),P=_+.106*(h*v-1)+.242*m}}let g,C,R,X,L,H,V;function J(D,ee,_,te,ye,ke,ge=0,Oe=0){D>=g||(g=D,C=ee,R=_,X=te,L=n+a*ke,H=ge,V=l-a*ye+Oe)}function Y(D,ee,_,te,ye,ke,ge,Oe,Ze,xe=0){let j=ze(ze(D)-xe)-te,Z=ze(ee-Oe)-ye,q=ze(_-Ze)-ke,T=me(j,Z,q);if(T>=g)return;let de=(D<0?-1:1)*(ze(D)<xe?-1:1),ue=ee<Oe?-1:1,W=_<Ze?-1:1,Q=me(j+ge,0),oe=me(Z+ge,0),A=me(q+ge,0);if(Q*oe+oe*A+A*Q>0){let re=Mt(Q*Q+oe*oe+A*A);J(re-ge,de*Q/re,ue*oe/re,W*A/re,D,_)}else J(T,T===j?de:0,T===Z?ue:0,T===q?W:0,D,_)}function G(D,ee,_,te,ye,ke){let ge=me(te-ee,ee-ye),Oe=Mt(D*D+_*_),Ze=Oe-ke,xe=me(ge,Ze);if(xe>=g)return;let j=Oe>1e-5?1/Oe:1,Z=ee*2<te+ye?-1:1,q=me(0,Ze+.008),T=me(0,ge+.008);if(q*T>0){let de=Mt(q*q+T*T);J(de-.008,q*D*j/de,T*Z/de,q*_*j/de,D,_)}else xe===ge?J(xe,0,Z,0,D,_):J(xe,D*j,0,_*j,D,_)}function se(D,ee,_){let te=ze(D),ye=te-Te(.202,te),ke=ee-.7,ge=_+.72,Oe=te>.106?.054:.03,Ze=Mt(ye*ye+ke*ke+ge*ge);Ze-Oe<g&&Ze>0&&J(Ze-Oe,Math.sign(D)*ye/Ze,ke/Ze,ge/Ze,D,_);let xe=Te(1,me(0,((ee-.25)*.444-(_+.235)*.477)/.424665));ye=te-(.221+.01*K(3.142*xe)-.006*xe),ke=ee-.25-.444*xe,ge=_+.235+.477*xe,Ze=Mt(ye*ye+ke*ke+ge*ge),Ze>0&&J(Ze-.023,Math.sign(D)*ye/Ze,ke/Ze,ge/Ze,D,_)}function ce(D,ee,_){if(!(ee>.511)){if(_<-.123&&_>-.383&&ee>.115&&ee<.363&&ze(D)>.129&&(Y(D,ee,_,.033,.067,.047,.017,.238,-.236,.219),Y(D,ee,_,.021,.032,.031,.017,.269,-.242,.251)),ee>.169&&(G(D,ee,_,.21,.437,.186),ee>.386&&G(D,ee,_,.413,.476,.089)),_<-.244&&ee<.453){if(ee>.324&&ze(D)<.114){let te=ze(D)-.012,ye=me(0,ee-.354),ke=_+.432,ge=Mt(te*te+ye*ye),Oe=ge>1e-5?.052/ge:0,Ze=(te>0?te*(1-Oe):0)*Math.sign(D),xe=te>0?ye*(1-Oe):ye-.052,j=Mt(Ze*Ze+xe*xe+ke*ke);j>1e-5&&J(j-.016,Ze/j,xe/j,ke/j,D,_)}if(ee>.249&&Y(D,ee,_,.203,.046,.122,.026,.318,-.45),ee<.339){let te=(ee-.184)*7.96;Y(D,ee,_,.2+w*me(0,1-te*te),.129,.123,.026,.184,-.448)}}ee>.287||Y(D,ee,_,.28,.086,.33,.024,.139,0)}}function F(D,ee,_){if(ee>.207&&ee<.863&&_<-.176&&_>-.823){let ve=z?P*(1+.692*(_+.242))+.312*D*k:0;se(D,ee-ve,_)}if(ee>.756&&_<-.426&&Y(D,ee,_,.329,.301,.293,.212,1.155,-.903),_<-.63){Y(D,ee,_,.209,.478,.194,.059,.501,-1),ee>.423&&Y(D,ee,_,.251,.184,.189,.082,.746,-.884);return}if(z){let ve=ee-.163-N,he=h*ve+m*_,fe=g;if(ce(v*D+k*he,.163-k*D+v*he,h*_-m*ve),g<fe){let M=v*C-k*R,pe=k*C+v*R;C=M,R=h*pe-m*X,X=m*pe+h*X,L=n+a*_,V=l-a*D}}else ce(D,ee,_);if(ee>.287)return;let te=D<0?-1:1,ye=_<0?-1:1,ke=z?b[(te<0?0:2)+(ye<0?0:1)]:0,ge=1-Vn*ke,Oe=D-.283*te,Ze=(ee-ke)/ge-.12,xe=_-(ye>0?Wt.front:-Wt.back),j=ze(Oe)-.056;if(j>=g)return;let Z=Mt(Ze*Ze+xe*xe),q=ke?Mt(Ze*Ze/(ge*ge)+xe*xe):Z,T=(Z-.122)*(q>1e-5?Z/q:1);if(T>=g)return;let de=(l-a*.283*te)/.12,ue=me(j+.004,0),W=me(T+.004,0),Q=Oe<0?-1:1,oe=q>1e-5?1/q:1,A=Ze*oe/ge,re=-de*xe*ge;if(ue*W>0){let ve=Mt(ue*ue+W*W);J(ve-.004,Q*ue/ve,A*W/ve,xe*oe*W/ve,D,_,re,de*Ze)}else j>T?J(j,Q,0,0,D,_,re,de*Ze):J(T,0,A,xe*oe,D,_,re,de*Ze)}function ae(D,ee,_){return g=.042,F((D-p)*c-(_-f)*u,ee,(D-p)*u+(_-f)*c),g>=.042}let B=new Yr,le=new Yr,be=[1,.944548,.784343,.537152,.230389,-.101924];function ne(D,ee){let{p:_,v:te,radius:ye,q:ke,dye:ge}=D,Oe=_.x-p,Ze=_.z-f;if(_.y>1.55||_.y<.033||Oe*Oe+Ze*Ze>1.82)return;let xe=Oe*c-Ze*u,j=Oe*u+Ze*c;if(D.puff>0){if(D.puff<.218||_.y>.42){let re=1.897*Math.sign(xe);te.x+=(x+re*c-te.x)*Te(1,ee*21.28),te.z+=(d-re*u-te.z)*Te(1,ee*21.28)}D.puff-=ee}if(ze(xe)>.449||j>.465||j<-1.298||j>-.139&&_.y>.559)return;B.set(0,1,0).applyQuaternion(ke).multiplyScalar(2.21*ye*ge.z),le.set(1,0,0).applyQuaternion(ke).multiplyScalar((.033+.814*ge.w)*ye);let Z=B.x*c-B.z*u,q=B.x*u+B.z*c,T=le.x*c-le.z*u,de=le.x*u+le.z*c,ue=ge.w>1.736||ge.z>1.47,W=ue?5:2,Q=(ue?1.312:1.222)*ye,oe=ee*4.78,A=!1;for(let re=0;re<6;re++){g=Q;for(let Se=-W;Se<=W;Se++){let qe=Se*(ue?.213:.542),Ke=ue?be[ze(Se)]:Se===0?1:Se%2?.658952:-.131564;F(xe+Z*qe+T*Ke,_.y+B.y*qe+le.y*Ke,j+q*qe+de*Ke)}if(g>=Q)break;A=!0;let ve=Te(Q-g+13e-5,oe);xe+=C*ve,_.y+=R*ve,j+=X*ve,_.x=p+xe*c+j*u,_.z=f-xe*u+j*c;let he=te.x*c-te.z*u-L,fe=te.x*u+te.z*c-V,M=te.y-H,pe=C*he+R*M+X*fe;if(pe<0){let Se=Te(.234,-.224*pe),qe=-(1.247-Se)*pe,Ke=R>.69?Te(.165,ee*4.6):0,Me=C*qe-he*Se+(xe<0?-Ke:Ke),Fe=X*qe-fe*Se+(j<0?-.53:.53)*Ke;te.x+=Me*c+Fe*u,te.z+=-Me*u+Fe*c,te.y+=R*qe-M*Se,D.omega*=1-Te(.461,.247*-pe)}if(oe-=ve,oe<=0)break}if(!A||_.y<.162||_.y>.506){D.hum=me(0,D.hum-.36*ee);return}if(D.hum+=ee,D.hum>.127+.128*ge.w){let re=j<-.137&&j>-.371&&_.y<.353&&ze(xe)<.209;re&&(D.puff=.327);let ve=(xe<0?-1:1)*(re?-.063:1.029+.457*ge.z),he=re?.044:j<-.258?.496:j<0?-.519:.618;te.x=x+ve*c+he*u,te.z=d-ve*u+he*c,te.y=(re?1.523:1.134)+.318*ge.y,D.omega=16*(D.axis.x<0?-1:1),D.hum=0}}function E(D,ee,_){let{p:te,v:ye,radius:ke,q:ge,dye:Oe}=D;if(!ee||te.y<.092||te.y>.614)return;let Ze=!1;for(let xe=0;xe<2;xe++){let j=ee[xe].pins;if(!j)continue;let Z=j[2],q=te.x-Z.x,T=te.z-Z.z;if(q*q+T*T>.493*.493)continue;Ze||(B.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*ke*Oe.z),le.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Oe.w)*ke),Ze=!0);let de=1.344*ke;g=de;for(let oe=1;oe<j.length;oe++){let A=j[oe-1],re=j[oe],ve=re.x-A.x,he=re.z-A.z,fe=re.y-A.y,M=1/me(1e-4,ve*ve+he*he+fe*fe);for(let pe=-5;pe<=5;pe++){let Se=.213*pe,qe=be[ze(pe)],Ke=te.x-A.x+B.x*Se+le.x*qe,Me=te.y-A.y+B.y*Se+le.y*qe,Fe=te.z-A.z+B.z*Se+le.z*qe,Ne=Te(1,me(0,(Ke*ve+Me*fe+Fe*he)*M)),Pe=Ke-ve*Ne,De=Me-fe*Ne,Ee=Fe-he*Ne,Re=A.r+(re.r-A.r)*Ne,Ue=Pe*Pe+De*De+Ee*Ee;if(Ue>=(Re+g)*(Re+g)||Ue<1e-10)continue;let lt=Mt(Ue);oe===1&&Me<-.058||(g=lt-Re,C=Pe/lt,R=De/lt,X=Ee/lt,L=A.vx+(re.vx-A.vx)*Ne,H=A.vy+(re.vy-A.vy)*Ne,V=A.vz+(re.vz-A.vz)*Ne)}}if(g>=de)continue;let ue=Te(_*4.29,de-g+19e-5);te.x+=ue*C,te.y+=ue*R,te.z+=ue*X;let W=(ye.x-L)*C+(ye.y-H)*R+(ye.z-V)*X;if(W>=0)continue;let Q=Te(3.261,-1.154*W);ye.x+=Q*C,ye.y+=Q*R,ye.z+=Q*X,D.omega*=.813}}function I(D,ee,_){let{p:te,v:ye,radius:ke,q:ge,dye:Oe}=D;if(E(D,ee,_),!(!ee||te.y<.057||te.y>.373))for(let Ze=0;Ze<2;Ze++){let xe=ee[Ze].shoe,j=te.x-xe.left,Z=te.z-xe.front,q=te.y-xe.up;if(j*j+Z*Z>.063||ze(q)>.221)continue;B.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*ke*Oe.z),le.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Oe.w)*ke);let T=ke*1.438;g=T;for(let ve=-2;ve<=2;ve++){let he=ve*.54,fe=ve===0?1:ve%2?.659:-.126,M=j+B.x*he+le.x*fe,pe=Z+B.z*he+le.z*fe,Se=q+B.y*he+le.y*fe,qe=M*xe.a+pe*xe.b;Y(M*xe.b-pe*xe.a,Se*xe.v+qe*xe.u,qe*xe.v-Se*xe.u,.143,.096,.173,.061,.002,0)}if(g>=T)continue;let de=R*xe.u+X*xe.v,ue=R*xe.v-X*xe.u,W=C*xe.b+de*xe.a,Q=-C*xe.a+de*xe.b,oe=Te(_*5.67,T-g+1e-4);te.x+=oe*W,te.y+=oe*ue,te.z+=oe*Q;let A=(ye.x-xe.vx)*W+(ye.y-xe.vy)*ue+(ye.z-xe.vz)*Q;if(A>=0)continue;let re=Te(3.571,-1.149*A);ye.x+=re*W,ye.y+=re*ue,ye.z+=re*Q,D.omega*=.786}}return{begin:O,reset:y,at:U,clear:ae,bump:ne,instep:I,get x(){return p},get z(){return f},get a(){return u},get b(){return c}}}import{Vector3 as dn,Quaternion as Xs}from"../vendor/three.module.min.js";var cs=104,wa=13,Gt=10,Fs=(t,e)=>Be(t*wa+52)+cs*Be(e*wa+52);function Br(t,e,o,s){let r=new Int32Array(cs*cs).fill(-1),i=t.length*Gt,p=new Int32Array(i),f=new Float32Array(i),u=new Float32Array(i),c=new Float32Array(i),x=new Float32Array(i),d=new Float32Array(i),a=new Float32Array(i),n=new Float32Array(i),l=new Float32Array(i),w=new Float32Array(i),b=new Float32Array(t.length),h=0;for(let W of t){let{dx:Q,dz:oe,h:A,roll:re}=W,ve=ie(W.flop/A,0,.546),he=(W.c*12.34+W.k*3.61)%1,fe=(W.k-.5)*.758+(he-.5)*.391,M=He(Q,oe),pe=1/me(1e-4,M*Math.sqrt(1+fe*fe)),Se=(Q-oe*fe)*pe,qe=(oe+Q*fe)*pe,Ke=S(.178,.463,ve),Me=ie(.216+.705*ve+.131*(W.k-.5),.194,.587),Fe=Ke*(.094+.063*he+.039*W.k),Ne=Te(1,W.flop/.04),Pe=(.699+4.033*ve+.563*Ke)*(.403+.597*Ne)/(Me-Fe),De=1.057+.166*Ke,Ee=A*De,Re=.851-.313*ve,Ue=ie((Q*Se+oe*qe)*Re,-.585*Ee,.569*Ee),lt=Te(1,1-Me+ct(Ee,Ue)/Pe),dt=W.w/me(.036,M),Ve=$(re)*.0067,We=K(re)*.0067;b[h/Gt]=3.6*W.x+3.1*W.z+.22*re;for(let Qe=0;Qe<Gt;Qe++){let Le=Te(1,lt+.146)-(Gt-Qe-1)*.062,Ge=me(0,Le-1+Fe),Xe=me(0,Le-1+Me-Ge),_e=Pe*Xe,et=Le-Xe+K(_e)/Pe+Ge*($(_e)-1),at=(1-$(_e))/Pe+Ge*K(_e),rt=3.54*Le*(1-Le)*dt,ft=Le*(2-Le)*K(9.25*Le+re),ht=Ne*et*Re+(1-Ne)*Le;f[h]=W.x+ht*Q+Ee*at*Ne*Se-rt*oe+ft*Ve,u[h]=(Ee*et-Ue*at)*Ne+A*Le*(1-Ne)-.008,c[h]=W.z+ht*oe+Ee*at*Ne*qe+rt*Q+ft*We,x[h]=ht,a[h]=et*De*Ne+Le*(1-Ne),n[h]=at*De*Ne,d[h]=at*Re*Ne,l[h]=(.838-.127*S(.723,1,Le))*W.r;let it=S(.584+.157*he,1,Le),vt=W.r*(.773+.077*he)*.715*(1-.056*Le)*(1-it*(.154+.061*W.k));w[h]=1.017*vt*(1+.064*K(23*Le+W.roll*1.8)+.023*K(38*Le+W.k*19))+9e-5;let zt=Fs(f[h],c[h]);p[h]=r[zt],r[zt]=h++}}let m=new Int32Array(r.length).fill(-1),v=new Int32Array(i),k=new Float32Array(r.length).fill(1),N=new Float32Array(r.length).fill(-1);for(let W=0;W<i;W++){if(W%Gt<Gt-6)continue;let Q=Fs(f[W],c[W]);v[W]=m[Q],m[Q]=W,u[W]<k[Q]&&(k[Q]=u[W]),u[W]>N[Q]&&(N[Q]=u[W])}let P=new Int32Array(t.length),z=1,y=new dn;function O(W,Q,oe){let A=oe.wake,re=K(b[Q]+(s.reduced?0:s.clock*1.18)),ve=.009*re+(oe.pushX||0)+(A?A.x:0)+(oe.freeX||0),he=.006*re+(oe.pushZ||0)+(A?A.z:0)+(oe.freeZ||0),fe=(A?A.y:0)+oe.h*(oe.press||0);if(y.x=f[W]+x[W]*ve,y.y=u[W]-a[W]*fe,y.z=c[W]+x[W]*he,fe||d[W]>1e-4){let M=(oe.k-.5)*.758+((oe.c*12.34+oe.k*3.61)%1-.5)*.391,pe=oe.dx-oe.dz*M,Se=oe.dz+oe.dx*M,qe=1/me(1e-4,He(pe,Se));y.x-=fe*n[W]*pe*qe,y.z-=fe*n[W]*Se*qe,y.y-=d[W]*(ve*pe+he*Se)*qe}return y}let U=0,g=1,C=10,R=10,X=new Set,L=new Uint8Array(t.length);function H(W,Q,oe=!1){if(!oe&&L[W]||Q.cut<=s.clock||Q.press>.026)return!1;let A=Q.wake;if(A&&(A.foot>.019||A.x*A.x+A.z*A.z>.00129))return!1;let re=Q.x-C,ve=Q.z-R;if(re*re+ve*ve<3.3){let fe=re*g-ve*U,M=re*U+ve*g,pe=M-ie(M,-.581,.289),qe=.484+.274*(1-S(.096,.459,M))+(oe?0:.053);if(fe*fe+pe*pe<qe*qe||fe*fe+(M+1)*(M+1)<.438)return!1;let Ke=Q.dx+(Q.freeX||0),Me=Q.dz+(Q.freeZ||0),Fe=fe+.86*(Ke*g-Me*U),Ne=M+.86*(Ke*U+Me*g),Pe=Ne-ie(Ne,-.613,.278);if(Fe*Fe+Pe*Pe<qe*qe||Fe*Fe+(Ne+1)*(Ne+1)<.383)return!1}let he=o.uPaw.value;if(he.z>.02){if((he.x-Q.x)**2+(he.y-Q.z)**2<.143)return!1;let fe=o.uMuzzle.value,M=o.uBrush.value[1];if(fe.y<.49&&(fe.x-Q.x-Q.dx*.47)**2+(fe.z-Q.z-Q.dz*.47)**2<.22||M.y<.49&&(M.x-Q.x-Q.dx*.71)**2+(M.z-Q.z-Q.dz*.71)**2<.026)return!1}for(let fe of o.uHill.value)if(fe.z>.021&&(fe.x-Q.x)**2+(fe.y-Q.z)**2<.107)return!1;return!0}let V=new Xs,J=7,Y=new Float64Array(J*3),G=new Float64Array(J*3),se=Float64Array.from({length:J},(W,Q)=>K(Q*3.14159265/(J-1)));function ce(W,Q,oe,A){ae.set(0,1,0).applyQuaternion(oe).multiplyScalar(2.21*W.radius*W.dye.z),B.set(1,0,0).applyQuaternion(oe).multiplyScalar((.033+.814*W.dye.w)*W.radius);for(let re=0,ve=0;re<J;re++){let he=2*re/(J-1)-1,fe=se[re];A[ve++]=Q.x+ae.x*he+B.x*fe,A[ve++]=Q.y+ae.y*he+B.y*fe,A[ve++]=Q.z+ae.z*he+B.z*fe}}function F(W,Q){let{p:oe,v:A,radius:re}=W;if(oe.y>.508||Q.y<.097||A.y>0||s.clock<W.clear||W.dye.x<0||ze(oe.x)>3.612||ze(oe.z)>3.75)return!1;let ve=Fs(oe.x,oe.z);ce(W,Q,W.from,Y),ce(W,oe,W.q,G);for(let De=0;De<G.length;De++)G[De]-=Y[De];let he=-1,fe=1,M=0,pe=re*(2.21*W.dye.z+1),Se=pe>.046?2:1,qe=oe.y-pe-.041,Ke=Q.y+pe+.038,Me=(pe+.051)**2;for(let De=-Se;De<=Se;De++)for(let Ee=-Se;Ee<=Se;Ee++){let Re=ve+De*cs+Ee;if(!(N[Re]<qe||k[Re]>Ke))for(let Ue=m[Re];Ue>=0;Ue=v[Ue]){if(u[Ue]<qe||u[Ue]>Ke)continue;let lt=Ue/Gt|0,dt=t[lt];if(L[lt]||P[lt]===-z)continue;if(P[lt]!==z){if(!H(lt,dt)){P[lt]=-z;continue}P[lt]=z}let Ve=O(Ue,lt,dt),We=l[Ue]+re,Qe=Ve.x-oe.x,Le=Ve.z-oe.z;if(!(Qe*Qe+Le*Le>Me))for(let Ge=0;Ge<G.length;Ge+=3){let Xe=Y[Ge+1]-Ve.y,_e=G[Ge+1];if(Xe+_e>We||Xe<0||_e>=0)continue;let et=Y[Ge]-Ve.x,at=Y[Ge+2]-Ve.z,rt=G[Ge],ft=G[Ge+2],ht=et*rt+Xe*_e+at*ft,it=et*et+Xe*Xe+at*at-We*We;if(ht>=0||it<-.218*We*We)continue;let vt=ht*ht-it*(rt*rt+_e*_e+ft*ft);if(vt<=0)continue;let zt=me(0,it/(Math.sqrt(vt)-ht));zt>=fe||Xe+zt*_e<.41*We||(he=Ue,fe=zt,M=Ge/(J-1)*2/3-1)}}}if(he<0)return!1;W.loop=he,W.startT=M;let Fe=Be(he/Gt),Ne=t[Fe];if(V.copy(W.from).slerp(W.q,fe),W.bed.copy(Q).lerp(oe,fe).sub(O(he,Fe,Ne)),q(W,V,W.bed.x,W.bed.z)>W.bed.y+.0046)return W.loop=-1,!1;oe.lerp(Q,1-fe),W.q.copy(V),L[Fe]=1,Ne.perch=W,Ne.recorded=!1;let Pe=ie(re*143,.587,1.361);return e?.pluck(Ne,.13*A.x*Pe,.13*A.z*Pe),W.elapsed=0,W.from.copy(W.q),W.hit=3,W.v.set(0,0,0),X.add(W),!0}let ae=new dn,B=new dn,le=new dn,be=new Xs,ne=new Xs,E=new dn(0,1,0),I=new Xs,D=[-.274,.274,-.548,.548,-.822,.822,-1.096,1.096,-1.37,1.37,-1.644,1.644],ee=[0,-.381,.381,-.589,.589],_=Float64Array.from({length:15},(W,Q)=>$((Q-7)/7*1.57079633)),te=new Float64Array(45),ye=[];function ke(W){let Q=W.loop,oe=Be(Q/Gt),A=t[oe],re=O(Q,oe,A),ve=re.x,he=re.y,fe=re.z,M=Fs(ve,fe);ye.length=0;let pe=W.radius*(2.21*W.dye.z*1.54+.875+.596*W.dye.w)+.053,Se=Te(3,1+Be(wa*pe));for(let qe=-Se;qe<=Se;qe++)for(let Ke=-Se;Ke<=Se;Ke++)for(let Me=r[M+qe*cs+Ke];Me>=0;Me=p[Me]){let Fe=Be(Me/Gt);if(Fe===oe||ze(u[Me]-he)>.151)continue;let Ne=t[Fe];if(Ne.cut<=s.clock)continue;let Pe=O(Me,Fe,Ne),De=Pe.x-ve,Ee=Pe.z-fe;De*De+Ee*Ee<pe*pe&&ye.push(De,Pe.y-he,Ee,w[Me])}}function ge(W){let Q=.0105,oe=W.seat;for(let A=0;A<=14;A++){let re=(A-7)/7;le.copy(oe).addScaledVector(ae,re).addScaledVector(B,_[A]),te[A*3]=le.x,te[A*3+1]=le.y,te[A*3+2]=le.z}for(let A=0;A<ye.length;A+=4){let re=ye[A+3]+W.radius;if(!(ze(ye[A+1]-oe.y)>re+.016))for(let ve=0;ve<te.length;ve+=3){let he=ye[A+1]-te[ve+1],fe=ye[A]-te[ve],M=ye[A+2]-te[ve+2],pe=fe*fe+he*he+M*M;pe<(re+Q)*(re+Q)&&(Q=Math.sqrt(pe)-re)}}return Q}function Oe(W){ke(W),Ze(W);let Q=ge(W);if(Q>.006)return;be.copy(W.end),ne.copy(be);let oe=0;for(let A of ee){for(let re of D){W.end.copy(be).premultiply(I.setFromAxisAngle(E,re)),Ze(W,A);let he=ge(W)-.00187*(ze(re)+2.22*ze(A));if(he>Q&&(Q=he,oe=A,ne.copy(W.end)),Q>.006)break}if(Q>.006)break}W.end.copy(ne),Ze(W,oe)}function Ze(W,Q=0){B.set(1,0,0).applyQuaternion(W.end).multiplyScalar((.033+.814*W.dye.w)*W.radius);let oe=Te(.559,.0102/me(1e-5,He(W.bed.x,W.bed.z))),A=ie(W.startT*.427+Q,-1,1);ae.set(0,1,0).applyQuaternion(W.end).multiplyScalar(2.21*W.radius*W.dye.z);let re=$(1.57079633*A);W.seat.set(W.bed.x*oe-B.x*re-ae.x*A,0,W.bed.z*oe-B.z*re-ae.z*A),W.lodged=W.lodged||new dn,W.lodged.copy(B).multiplyScalar(re).addScaledVector(ae,A),W.seat.y=q(W,W.end,W.seat.x,W.seat.z,!0),W.anchor=W.anchor||new dn,W.anchor.set((.033+.814*W.dye.w)*$(W.startT*1.57079633)*W.radius,2.21*W.radius*W.dye.z*W.startT,0).applyQuaternion(W.from),W.endT=A,W.span=.212+Te(.121,.891*W.seat.distanceTo(W.bed))}let xe=new Float64Array(Gt),j=new Float64Array(Gt),Z=new Float64Array(Gt);function q(W,Q,oe,A,re=!1,ve=0){let he=W.loop,fe=Be(he/Gt),M=fe*Gt,pe=W.radius;ae.set(0,1,0).applyQuaternion(Q).multiplyScalar(2.21*pe*W.dye.z),B.set(1,0,0).applyQuaternion(Q).multiplyScalar((.033+.814*W.dye.w)*pe);let Se=-.17;if(re||ve>0){let qe=t[fe],Ke=O(he,fe,qe),Me=Ke.x,Fe=Ke.y,Ne=Ke.z;for(let Pe=M;Pe<M+Gt;Pe++){let De=O(Pe,fe,qe),Ee=Pe-M;xe[Ee]=De.x-Me,j[Ee]=De.y-Fe,Z[Ee]=De.z-Ne}for(let Pe=-7;Pe<=7;Pe++){let De=Pe/7;le.copy(ae).multiplyScalar(De).addScaledVector(B,_[Pe+7]);let Ee=le.x+oe,Re=le.z+A;for(let Ue=0;Ue<Gt;Ue++){let lt=ve*.00115+w[M+Ue]+.961*pe,dt=Ee-xe[Ue],Ve=Re-Z[Ue],We=lt*lt-dt*dt-Ve*Ve,Qe=We>0?j[Ue]+Math.sqrt(We):-1;if(Ue+1<Gt){let Le=xe[Ue+1]-xe[Ue],Ge=j[Ue+1]-j[Ue],Xe=Z[Ue+1]-Z[Ue],_e=w[M+Ue+1]-w[M+Ue],et=Le*Le+Xe*Xe-_e*_e,at=dt*Le+Ve*Xe+lt*_e,rt=et*We+at*at;if(rt>0&&et>1e-10){let ft=(at+Ge*Math.sqrt(rt/(et+Ge*Ge)))/et;ft>0&&ft<1&&(Qe=me(Qe,j[Ue]+Ge*ft+Math.sqrt(me(0,We+ft*(2*at-et*ft)))))}}Qe-le.y>Se&&(Se=Qe-le.y,re&&W.pin.copy(le))}}return Se+604e-6}for(let qe=-4;qe<=4;qe++){let Ke=qe*.25;le.copy(ae).multiplyScalar(Ke).addScaledVector(B,$(1.57079633*Ke));let Me=f[he]+le.x+oe,Fe=c[he]+le.z+A;for(let Ne=M;Ne<M+Gt;Ne++){let Pe=l[Ne]*.923+.943*pe,De=f[Ne]-Me,Ee=c[Ne]-Fe,Re=Pe*Pe-De*De-Ee*Ee;if(Re<=0)continue;let Ue=u[Ne]-u[he]+Math.sqrt(Re)-le.y;Se=me(Se,Ue)}}return Se}function T(W,Q,oe){z++,U=K(W.angle),g=$(W.angle),C=s.s.deck.x,R=s.s.deck.z;for(let A of X){let re=A.loop,ve=Be(re/Gt),he=t[ve];if(!H(ve,he,!0)){de(A);let Se=he.wake,qe=A.p.x-C,Ke=A.p.z-R,Me=qe*U+Ke*g,Fe=qe*g-Ke*U,Ne=ie(ze(s.s.v)*.8+ze(s.s.turn)*.14)*(1-S(.68,1.38,Me*Me+Fe*Fe)),Pe=ie(Fe*4,-1,1)*(.289+.52*he.k)*Ne,De=(.401+.318*he.c)*Ne,Ee=ie(Me*1.76,-.68,1)*.217*Ne;A.v.set(Pe*g+Ee*U+(Se?Se.vx*.37:0),De-.121,Ee*g-Pe*U+(Se?Se.vz*.37:0)),A.hit=0,A.omega*=.337,A.clear=s.clock+.395,oe.add(A);continue}A.elapsed+=Q;let fe=ie(A.elapsed/A.span),M=S(0,1,fe),pe=A.p.y;if(A.p.copy(O(re,ve,he)).addScaledVector(A.bed,1-M).addScaledVector(A.seat,M),fe<1){A.q.copy(A.from).slerp(A.end,M);let Se=A.startT+(A.endT-A.startT)*M,qe=(.033+.814*A.dye.w)*A.radius,Ke=$(1.57079633*A.startT)*(1-M)+$(1.57079633*A.endT)*M;le.set(qe*Ke,2.21*A.radius*A.dye.z*Se,0).applyQuaternion(A.q);let Me=A.anchor.x*(1-M)+A.lodged.x*M-le.x,Fe=A.anchor.z*(1-M)+A.lodged.z*M-le.z,Ne=A.anchor.y*(1-M)+A.lodged.y*M-le.y;A.p.x+=Me,A.p.z+=Fe,A.p.y+=Ne*.294;let Pe=A.p.y-y.y,De=q(A,A.q,A.p.x-y.x,A.p.z-y.z,!1,1-M),Ee=De-Pe,Re=S(0,.068,A.elapsed),Ue=93e-5*K(fe*3.14159)*(1-fe);A.p.y+=De>-.146?me(Ue*(1-Re)+Te(0,Ee)*Re*.923,Ee):Ue}else A.q.copy(A.end);A.p.y=ie(A.p.y,pe-.825*Q,pe+.712*Q)}}function de(W){let Q=Be(W.loop/Gt);L[Q]=0,P[Q]=0,t[Q].perch=null,X.delete(W)}function ue(){for(let W of X)de(W)}return{snag:F,step:T,balance:Oe,caught:X,remove:de,reset:ue,lobes:Gt}}import{Vector3 as za,Quaternion as f1}from"../vendor/three.module.min.js";var Ir=5,Ro=72,p1=Ro*Ro/2+Ro/2,Ar=(t,e)=>p1+Be(t*Ir)+Ro*Be(e*Ir),us=11,Ko=us*2,d1=Float32Array.from({length:us},(t,e)=>K(Ce*e/(us-1))),qa=new za,$o=new za,m1=new za(0,1,0),Er=new f1,h1=Array.from({length:310},(t,e)=>{let o=e*2.3999632,s=Mt(.017+.983*e/48),r=.822*K(1.851*e)*(.286+s);return{x:$(o),z:K(o),f:s,yaw:r,c:$(r),s:K(r)}});function Qr(t){let e=new Int16Array(Ro*Ro),o=new Int16Array(t),s=new Int16Array(t),r=new Float32Array(t*Ko),i=new Float32Array(t),p=new Float32Array(t),f=new Float32Array(t),u=new Float32Array(t),c=new Float32Array(Ko),x=new Float32Array(Ko),d=new Float32Array(Ko);function a(){e.fill(-1),s.fill(-1)}a();function n(b){let h=s[b];if(!(h<0)){if(e[h]===b)e[h]=o[b];else{let m=e[h];for(;m>=0&&o[m]!==b;)m=o[m];m>=0&&(o[m]=o[b])}s[b]=-1}}function l(b,h,m,v,k){let N=Ar(b,h),P=0;for(let z=-Ro;z<=Ro;z+=Ro)for(let y=-1;y<=1;y++)for(let O=e[N+y+z];O>=0;O=o[O]){let U=b-i[O],g=h-p[O],C=v+u[O];if(U*U+g*g>=C*C)continue;let R=(m+f[O])*1.064+62e-5,X=R*R,L=(O+1)*Ko;for(let H=0;H<Ko;H+=2){let V=b+k[H],J=h+k[H+1];for(let Y=L-Ko;Y<L;Y+=2){let G=V-r[Y],se=J-r[Y+1];X=Te(X,G*G+se*se)}}if(X<R*R){let H=1-X/(R*R);P+=H*H*H}}return P}function w(b){let{p:h,v:m,radius:v,dye:k,i:N,end:P,bounce:z}=b;qa.set(0,1,0).applyQuaternion(P).multiplyScalar(2.21*k.z*v),$o.set(1,0,0).applyQuaternion(P).multiplyScalar((.033+.814*k.w)*v);let y=0;for(let Y=0;Y<us;Y++){let G=2*Y/(us-1)-1,se=d1[Y]-.614,ce=qa.x*G+$o.x*se,F=qa.z*G+$o.z*se;c[2*Y]=ce,c[2*Y+1]=F,y=me(y,ce*ce+F*F)}let O=(1-Jt(-6*z))/6,U=h.x+m.x*O+.614*$o.x,g=h.z+m.z*O+.614*$o.z,C=Mt(y)+v*1.104+.001,R=l(U,g,v,C,c),X=U,L=g,H=0,V=c;if(R>0){let Y=.022+v*3.16,G=b.i*1.819,se=$(G),ce=K(G);for(let F of h1){let ae=Y*Te(1,F.f)+.084*me(0,F.f-1),B=U+ae*(F.x*se-F.z*ce),le=g+ae*(F.x*ce+F.z*se),{c:be,s:ne}=F;for(let I=0;I<Ko;I+=2)x[I]=be*c[I]+ne*c[I+1],x[I+1]=be*c[I+1]-ne*c[I];let E=l(B,le,v,C,x);if(E<R&&(X=B,L=le,R=E,H=F.yaw,d.set(x),V=d,E===0))break}}V!==c&&(P.premultiply(Er.setFromAxisAngle(m1,H)),$o.applyQuaternion(Er),m.x=(X-h.x-.614*$o.x)/O,m.z=(L-h.z-.614*$o.z)/O);let J=Ar(X,L);u[N]=C,f[N]=v,i[N]=X,p[N]=L,s[N]=J,o[N]=e[J],e[J]=N;for(let Y=0;Y<Ko;Y+=2)r[N*Ko+Y]=V[Y]+X,r[N*Ko+Y+1]=V[Y+1]+L}return{hit:w,remove:n,reset:a}}var Wo=(...t)=>new pt.Vector3(...t),Jo=(t,e,o)=>{let s=new pt.InstancedBufferAttribute(new Float32Array(4*o),4);return s.setUsage(pt.DynamicDrawUsage),t.setAttribute(e,s),s};function _r(t,e,o,s,r=null,i=null){let p=r?Br(r,i,o,e):null,f=Wo(),u=Ur(),c=e.phone?400:900,x=Qr(c),d=jo({loose:!0}),a=jo({hairs:!0,loose:!0,inPlay:!!r}),n=Jo(d,"centre",c),l=Jo(d,"spin",c),w=Jo(d,"palette",c);for(let q of[d,a])q.setAttribute("root",n),q.setAttribute("tip",l),q.setAttribute("seed",w),q.setAttribute("repose",w);let b=new pt.Mesh(d,jn(o,{LOOSE:1})),h=new pt.LineSegments(a,jn(o,{LOOSE:1,HAIR:1})),m=new pt.InstancedBufferGeometry;m.copy(new pt.PlaneGeometry(2,1,1,5).translate(0,.5,0));for(let[q,T]of[["root",n],["tip",l],["seed",w],["repose",w]])m.setAttribute(q,T);let v=new pt.Mesh(m,jn(o,{LOOSE:1},!0,!0));v.frustumCulled=!1,v.material.side=pt.DoubleSide,t.casters?.add(v);let k=jo({loose:!0,hairs:!0,down:!0,foundation:a}),N=jo({loose:!0,down:!0}),P=Jo(k,"root",c),z=Jo(k,"tip",c),y=Jo(k,"seed",c);k.setAttribute("repose",y);for(let q of["root","tip","seed","repose"])N.setAttribute(q,k.attributes[q]);let O=new pt.Mesh(N,b.material);O.frustumCulled=!1,s.add(O);let U=new pt.LineSegments(k,h.material);U.frustumCulled=!1,U.renderOrder=3,s.add(U);let g=new pt.InstancedBufferGeometry;g.copy(new pt.PlaneGeometry(1,1));for(let q of["centre","spin","palette"])g.setAttribute(q,d.attributes[q]);let C=new pt.Mesh(g,new pt.ShaderMaterial({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}));for(let q of[b,h,C])q.frustumCulled=!1,s.add(q);h.renderOrder=3,C.renderOrder=2;let R=0,X=0,L=0,H=0,V=ut(9971),J=0,Y=0,G=new pt.Sphere,se=new Set,ce=Array.from({length:c},(q,T)=>({i:T,p:Wo(),v:Wo(),bed:Wo(),seat:Wo(),pin:Wo(),loop:-1,clear:-1,q:new pt.Quaternion,axis:Wo(),from:new pt.Quaternion,end:new pt.Quaternion,hit:0,omega:0,radius:0,dye:new pt.Vector4})),F=new pt.Quaternion,ae=Wo(0,1,0),B=new pt.Matrix4;function le(q,T,de,ue,W,Q,oe=0,A=V(),re=V(.011,.021),ve=V(.56,1.43),he=!1){let fe=ce[R];R=(R+1)%c,X=Te(c,X+1),fe.hit===3&&p?.remove(fe),x.remove(fe.i),fe.clear=-1,fe.loop=-1,fe.hum=fe.puff=0,fe.p.set(q,T,de),fe.v.set(ue,W,Q),fe.axis.set(V(-1,1),V(-1,1),V(-1,1)).normalize();let M=$(oe),pe=K(oe);return B.set(pe,M,0,0,0,0,-1,0,-M,pe,0,0,0,0,0,1),fe.end.setFromRotationMatrix(B).multiply(F.setFromAxisAngle(ae,.237*K(oe*26.871))),fe.q.copy(fe.end),fe.hit=0,fe.radius=re,fe.omega=(V()<.5?-1:1)*V(13,34),fe.drag=V(.54,1.92),he||fe.q.multiply(F.setFromAxisAngle(fe.axis,V(-3,3))),fe.dye.set(A,V(.851,1.27),ve,V()**1.35),he?(fe.q.multiply(F.setFromAxisAngle(ae,5.781*oe+A*5.62)),se.delete(fe)):se.add(fe),fe}let be=new pt.Group;s.add(be);function ne(q,T,de){if(be.visible=!0,be.children.length)return;let ue=Uint8Array.from(atob(q),pe=>pe.charCodeAt(0)),W=ue.length/13,Q=jo({loose:!0,hand:!0}),oe=jo({loose:!0,hairs:!0,hand:!0}),A=new pt.InstancedBufferGeometry().copy(new pt.PlaneGeometry(1,1)),re=Jo(A,"centre",W),ve=Jo(A,"spin",W),he=Jo(A,"palette",W);for(let pe of[Q,oe])pe.setAttribute("root",re),pe.setAttribute("tip",ve),pe.setAttribute("seed",he),pe.setAttribute("repose",he),pe.instanceCount=W;A.instanceCount=W;let fe=new pt.LineSegments(oe,h.material),M=new pt.Mesh(A,C.material);fe.renderOrder=3,M.renderOrder=2;for(let pe of[new pt.Mesh(Q,b.material),fe,M])pe.frustumCulled=!1,be.add(pe);for(let pe=0;pe<W;pe++){let Se=pe*13,qe=Wo(T+(ue[Se++]-128)/532,ue[Se++]/1140,de+(ue[Se++]-128)/532),Ke=new pt.Quaternion(ue[Se++]-128,ue[Se++]-128,ue[Se++]-128,ue[Se++]-128).normalize(),Me=ue[Se++]/18100,Fe=ue[Se++]/64,Ne=ue[Se++]/255,Pe=ue[Se++]/255,De=ue[Se++]/187,Ee=(ue[Se++]-128)/411,Re=Pe<.314?2:Pe<.563?3:Pe<.775?4:5;re.setXYZW(pe,qe.x,qe.y,qe.z,Me),ve.setXYZW(pe,Ke.x,Ke.y,Ke.z,Ke.w),he.setXYZW(pe,Re+.5+Ee,De,Fe,Ne)}}function E(q,T,de,ue,W,Q){let oe=0;for(let A=0;A<6;A++){let re=ue*(A<3?.554:.778),ve=A%3*.317-.264,he=T+re*Q+ve*W,fe=de-re*W+ve*Q;ze(he)>3.398||ze(fe)>3.55?oe-=.854:q.isCut(he,fe)&&(oe+=1)}return oe}let I=1;function D(q){let T=1-S(.427,.846,I),{s:de}=e,{x:ue,z:W,a:Q,b:oe}=u,A=H++%23,re=A===3||A===8||A===11||A===19||V()<.151+.284*T,ve=!re&&(A<7||V()<.231),he=re||ve,fe=A===3||A===11||A===19,M=ve&&(A<3||A===6||A===16||A===20),pe=re?q<0?.697:.66:ve?q<0?.79:.738:.347,Se=V()<pe?q:-q,qe=(re||ve)&&V()<(Se===q?Se<0?.442:.757:.803),Ke=Se*(qe?V(.094,.202):he?V(.317,.334):V(.302,.319)),Me=qe?V(.354,.377):he?V(-.077,.079):V(-.09,.091),Fe=ue+Ke*oe+Me*Q,Ne=W-Ke*Q+Me*oe,Pe=qe?V(.117,.156):he?V(.132,.173):V(.067,.118),De=Se*(qe?V(.113,.819):re?V(.655,1.6):ve?V(.407,1.45):V(.152,1.013)),Ee=de.v*(qe?1.026:he?.98:.622)+(qe?V(-.197,.335):V(-.593,.517)),Re=re?.129*T+V(2.159,2.717):M?V(1.7512,2.571):ve?V(1.202,2.035):V(.262,.961),Ue=he&&V()<.716?V(.03,.576):V(),lt=re?V(.0086,.0148)*(Se===q?Se<0?.925:.947:1):ve?V(.0041,.00752):V(.0041,.0074),dt=re?V(1.312,2.212):ve?V(.484,1.337):V(.558,1.392),Ve=qe?.028*S(.111,.207,ze(Ke))*S(.007,.023,lt*dt):0,We=le(Fe+Ve*Q,Pe,Ne+Ve*oe,De*oe+Ee*Q,Re,-De*Q+Ee*oe,V(0,Ie),Ue,lt,dt);if(M&&(We.radius*=.897,We.dye.x=Ue<.42?.58+.052*Ue:.116+.347*Ue),he&&(We.dye.w=ie(We.dye.w*.986+.512*dt,.352,1.906),We.omega*=1-.441*S(.935,1.963,dt),re)){let Qe=We.dye.w,Le=Se===q&&Ue<(Se>0?.428:.783);if(We.dye.x=Le?.583+.139*Ue:.041+.19*Ue,q>0&&(We.dye.y*=Le?.84:1.131),fe?We.radius*=1.015:We.radius*=T*.123+.66,Se!==q&&(We.dye.y*=1.247),fe&&qe&&(We.v.y-=.107*We.dye.w),fe||We.dye.y<1.094||Se!==q){We.dye.w=Te(3.67,.85*dt*(1.23+.529*Qe)),We.dye.z=dt*.98;let Ge=We.axis,Xe=Ge.x*.49+.18*Se,_e=Ge.y*.346,et=Re/6.728+Ge.z*.057;if(fe||We.dye.x<.591){We.omega*=.7382+.405*Qe/1.91,Ge.set(Q+Xe*oe,_e,oe-Xe*Q).normalize();let at=We.dye.y*2.1294-2.2009,rt=$(at)*oe-K(at)*Q,ft=$(at)*Q+K(at)*oe,ht=$(_e),it=K(_e);B.set(rt*it,rt*ht,-ft,0,ht,-it,0,0,-ft*it,-ft*ht,-rt,0,0,0,0,1),We.q.setFromRotationMatrix(B),We.q.premultiply(F.setFromAxisAngle(Ge,-We.omega*et))}}}}function ee(q,T){let de=ie(q.age/.45),ue=V(0,Ie),W=V(.73,.961)*(1-(1-de)**3),Q=V(.39,1.639),oe=V(.231,.347);for(let A=0;!u.clear(q.x+W*$(ue),oe,q.z+W*K(ue));A++){if(A===5){D(T);return}ue+=2.39996}le(q.x+W*$(ue),oe,q.z+W*K(ue),$(ue)*Q,V(1.41,3.181),K(ue)*Q,ue+.462,V(),V(.0064,.013),V(.597,1.833)),H++}let _=.527;function te(q){let T=Te(1,q/_);return T+T*(1-T)*(.63-.367*T)}function ye(q,T=e.stance||e.s){let{s:de}=e;if(u.begin(de.deck,T.angle,q,de.progress()),q<=0)return;p?.step(T,q,se);let ue=Math.ceil(q*115)||1,W=e.area>0&&e.end<0?e.area*117/ue:0;if(!H&&!J&&W*ue>8&&(J=W*ue*.98,W*=.02),J&&e.end<0){let ve=te(Y);Y+=q,W+=J*(te(Y)-ve)/ue,Y>=_&&(J=0)}else e.end>=0&&(J=0);let Q=e.area/(me(.32,ze(de.v))*q*de.width()+1e-5);I+=(ie(Q)-I)*(1-Jt(-q*11));let oe=null,A=0;if(W){oe=de.picked?de.daisies.find(M=>M.picked&&M.age<.45):null;let ve=K(T.angle),he=$(T.angle);A=E(de,de.deck.x,de.deck.z,1,ve,he)-E(de,de.deck.x,de.deck.z,-1,ve,he)>.519?1:-1}let re=ze(de.v)*q*de.width()*117/ue;for(let ve=0;ve<ue;ve++){if(L+=W,L>=1)for(u.at(ve/ue);L>=1;)oe&&L>re+.48?ee(oe,A):D(A),L--;se.size&&(u.at((ve+1)/ue),ke(q/ue))}}function ke(q){for(let T of se){let{p:de,v:ue}=T;if(T.hit){let oe=T.bounce-T.elapsed,A=Te(q,oe);T.elapsed+=A;let re=A>=oe?1:ie(T.elapsed/T.bounce),ve=Jt(-A*6);de.x+=(1-ve)*ue.x/6,de.z+=(1-ve)*ue.z/6,ue.x*=ve,ue.z*=ve,T.q.copy(T.from).slerp(T.end,S(0,1,re)),de.y=Ze(T)+3.364*T.bounce*T.bounce*re*(1-re),ue.y=3.364*T.bounce*(1-2*re),re===1&&(T.hit=2,ue.set(0,0,0),se.delete(T));continue}f.copy(de);let W=Jt(-T.drag*q);if(de.addScaledVector(ue,q),de.y-=3.364*q*q,ue.y-=6.728*q,ue.x*=W,ue.z*=W,ue.y<0&&(ue.y*=Jt(-q*T.drag*.468)),T.from.copy(T.q),T.q.premultiply(F.setFromAxisAngle(T.axis,T.omega*q)),u.bump(T,q),u.instep(T,e.trainers,q),p?.snag(T,f)){Ze(T),xe(T),p.balance(T),se.delete(T);continue}if(ue.y>=0||de.y>.19)continue;let Q=Ze(T);de.y<Q&&(de.y=Q,xe(T),T.bounce=ie(-ue.y*(.062+.012*T.dye.w),.088,.227),ue.y=3.364*T.bounce,ue.x*=.423,ue.z*=.423,T.hit=1,T.elapsed=0,x.hit(T))}}let ge=Wo(),Oe=Wo();function Ze({q,p:T,radius:de,dye:ue}){ge.set(0,1,0).applyQuaternion(q),Oe.set(1,0,0).applyQuaternion(q);let W=ze(ge.y)*2.21*ue.z,Q=-Oe.y*(.033+.814*ue.w),oe=me(ze(T.x)-3.4,ze(T.z)-3.55),A=.047*S(-.022,.012,oe)*(1-S(.089,.132,oe)),re=Q*1.570796327,ve=W;if(re>W){let he=W/re;ve=.636619772*W*Math.asin(he)+Q*Math.sqrt(1-he*he)}return A+de*((ue.x<0?.619:.378)+ve)}function xe(q){ze(ge.y)>.997&&(ge.x=q.v.x,ge.z=q.v.z);let T=Math.atan2(ge.z,ge.x),de=$(T),ue=K(T),W=Oe.x*ue-Oe.z*de<0?-1:1;B.set(W*ue,de,0,0,0,0,-W,0,-W*de,ue,0,0,0,0,0,1),q.end.setFromRotationMatrix(B).multiply(F.setFromAxisAngle(ae,.182*K(T*21.817))),q.from.copy(q.q)}function j(q,T){let de=0,ue=0,W=0,Q=T?.position,oe=T&&!(e.detail>=4)?(T.projectionMatrix.elements[5]/.015)**2:0,A=X;for(let ve=0;ve<X;ve++){let{p:he,q:fe,dye:M,radius:pe}=ce[ve];if(G.center.copy(he),G.radius=pe*(2.51*M.z+1.85)+.021,q&&!q.intersectsSphere(G))continue;let Se=Q?Q.distanceToSquared(he):0,qe=Se<(e.phone?12.96:26);if(Se<oe*pe*pe&&M.x>=0){P.setXYZW(W,he.x,he.y,he.z,pe),z.setXYZW(W,fe.x,fe.y,fe.z,fe.w),y.setXYZW(W,M.x,M.y,M.z,M.w),W++;continue}let Ke=qe?ue++:--A;n.setXYZW(Ke,he.x,he.y,he.z,pe),l.setXYZW(Ke,fe.x,fe.y,fe.z,fe.w),w.setXYZW(Ke,M.x,M.y,M.z,M.w),de++}let re=de+W;if(re){let ve=function(he,fe){A!==ue&&A<X&&he.array.copyWithin(4*ue,4*A,X*4),W&&he.array.set(fe.array.subarray(0,4*W),4*de),he.clearUpdateRanges(),he.addUpdateRange(0,re*4),he.needsUpdate=!0};ve(n,P),ve(l,z),ve(w,y)}if(W)for(let ve of[P,z,y])ve.clearUpdateRanges(),ve.addUpdateRange(0,W*4),ve.needsUpdate=!0;N.instanceCount=k.instanceCount=W,O.visible=U.visible=W>0,v.visible=re>0&&!(e.detail>=3)&&(!r||se.size>0||!!p?.caught.size),g.instanceCount=m.instanceCount=re,d.instanceCount=de,a.instanceCount=ue,C.visible=re>0,b.visible=de>0,h.visible=ue>0}function Z(){I=1,u.reset(),x.reset(),se.clear(),p?.reset(),be.visible=!1,X=R=L=H=J=Y=0,V=ut(9971),j()}return Z(),{step:ye,reset:Z,sync:j,emit:le,handful:ne,active:se,pieces:ce,loops:p,mesh:b,strand:O,ends:h,down:U,flight:v,get count(){return X},get emitted(){return H}}}function $r(t,e,o){let s=new Lt,r=0,i=new Set;function p(d){i.delete(d),d.wake=null}function f(){s.reset(0),r=0;for(let d of i)p(d)}function u(d){return d.wake||(d.recorded=!1,i.add(d),d.wake={x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,bx:0,bz:0,foot:0,stance:0}),d.wake}function c(d,a,n){let l=u(d);l.vx+=ie(a,-.21,.21),l.vz+=ie(n,-.21,.21)}function x(d,a,n){if(n<=0)return;let{s:l}=d,w=l.blade!==!1&&l.phase==="mowing"?l.v:0,b=Math.ceil(n*120-1e-5)||1;for(let h=0;h<b;h++){let m=r+(w-r)*(h+.5)/b;s.to(S(.054,.369,ze(m)),17.672,n/b)}if(r=w,l.phase==="mowing"&&!d.reduced){let{x:h,z:m}=l.deck,v=K(a),k=$(a),N=S(.163,.818,ze(l.v)),P=.278+.722*N,z=1.568,y=me(0,Be((h+Ht-z)*e/to)),O=Te(e-1,Be((h+Ht+z)*e/to)),U=me(0,Be((m+Rt-z)*o/Yt)),g=Te(o-1,Be((m+Rt+z)*o/Yt));for(let C=U;C<=g;C++)for(let R=y;R<=O;R++){let X=t[C*e+R];if(X.cut<=d.clock)continue;let L=X.x-h+X.dx*.464,H=X.z-m+X.dz*.464,V=v*L+k*H,J=k*L-v*H,Y=V-ie(V,-.661-.113*N,.212),G=Math.sqrt(J*J+(Y<0?15.643:2.918)*Y*Y);if(G>.674||ze(J)<.17)continue;let se=P*(1-S(.388,.674,G))*S(.17,.314,ze(J)),ce=se*X.h*(.241+.149*X.k)*Math.sign(J),F=-.0688*se*(l.v-.093*l.turn*J),ae=u(X);ae.tx=ce*k+F*v,ae.tz=F*k-ce*v}}if(d.trainers&&l.phase==="mowing"){let h=S(.087,1.14,ze(l.turn)+.864*ze(K(a-l.angle)));for(let m of d.trainers){let v=m.shoe;if(!v)continue;let{a:k,b:N,u:P,v:z,left:y,front:O,up:U}=v,g=ze(v.vx*$(a)-v.vz*K(a)),C=me(h,.439*S(.651,2.621,g)),R=.243+.369*C,X=.121+.086*C,L=y-.067*k*P,H=O-.067*N*P,V=R+.318,J=me(0,Be((L+Ht-V)*e/to)),Y=Te(e-1,Be((L+Ht+V)*e/to)),G=me(0,Be((H+Rt-V)*o/Yt)),se=Te(o-1,Be((H+Rt+V)*o/Yt));for(let ce=G;ce<=se;ce++)for(let F=J;F<=Y;F++){let ae=t[ce*e+F];if(ae.cut<=d.clock)continue;let B=ae.x-L,le=ae.z-H,be=ae.dx*.616,ne=ae.dz*.616,E=ie(-(B*be+le*ne)/(be*be+ne*ne+1e-4)),I=B+be*E,D=le+ne*E,ee=I*k+D*N,_=I*N-D*k,te=ee-ie(ee,-.102*z,.102*z),ye=_*_+te*te;if(ye>R*R)continue;let ke=(1-S(X,R,Math.sqrt(ye)))*(.979-.079*S(.079,.171,U)),ge=u(ae);ge.stance=me(ge.stance,ke)}}}for(let h of i){if(h.cut<=d.clock-.08){p(h);continue}let m=h.wake,v=19.93+51*(.345-h.h)+3.51*h.c,k=5.974+1.713*h.k,N=Jt(-k*n),P=N*K(v*n)/v,z=N*$(v*n),y=z+k*P,O=z-k*P,U=(k*k+v*v)*P,g=(m.bx+m.tx)*.5,C=(m.bz+m.tz)*.5;m.bx=m.tx,m.bz=m.tz;let R=m.x-g,X=m.z-C;m.x=g+y*R+P*m.vx,m.z=C+y*X+P*m.vz,m.vx=O*m.vx-U*R,m.vz=O*m.vz-U*X;let L=m.stance;if(m.foot=ie(L,m.foot-n*3.66,m.foot+7.56*n),m.stance=0,m.foot<=0&&m.tx===0&&m.tz===0&&ze(m.x)+ze(m.z)+.045*(ze(m.vx)+ze(m.vz))<84e-5){p(h);continue}let H=m.x*m.x+m.z*m.z;m.y=ie(.48*(.22*Math.sqrt(H)+(.963*H+h.dx*m.x+h.dz*m.z)/h.h),-.037,h.h*.539),m.tx=m.tz=0}}return{reset:f,step:x,pluck:c,touched:i,get air(){return s.x<1e-4?0:s.x}}}var ei="/+//9f/99f//////8dv///////////////n//+T///NmiP9+////3f//9v//////////wP//////////xuvW////////////8rj/k///////////vf///7TNx8Oi//////v//7P//////7r/////6f+5cqzE9vnD////b17////////66fDs5eW0uv//zIKt//7/8P///8/////m///fyP/////////9/v//3fTo/f+x/6jN////6////2JzqOr//f//6/PZ0/3///Lyh3b3///////UjP/L9JP///H//+6hquGo/v////67/+n//6D5///////////48f/1/4n/xtq16WH+z7D/z9T/mK9b0pPQiv3+35f3pIf/yNm6Ydil8+3/////87yD+37Qia7Z//+t/9tz6t33////yXXM///XyNuE4P///5r37v/Y/P7i//Hk//GxxrNnx9qo++L//8ebsf//oNTw///N6dOHxNeq/v//q/9//7f6u9qjtKr+////2Mi7/9LY////mLmn7bvW/////+v////w/nH58//VUfb99//1kfWOw5vw1ejW4a+3qq//y3L3/9r/+qqw2GW4kef/kM3//8pj///8mP/HxP+3/4j/9PTutf/9tNHpwI11+/+Z/7fc///////8/6HCUZrLlfP//9S1Fna+/5zn3OSdxf/j6oKO8XTx/f+30ZL/5v/nwujc+u3l++z/4/rG/7HLT/+z7OT/sN7+5P7T+pTduH3//3/k94fw//+n9aPj/72Js9z3cP+52JqN07b/sXiCrNj/1m7x7dT5uMS4kv/////6s834mJz/0OC0xub/w7rdve53jM/E+///6Z+rb9lvrP//vf9zx/tt5/////HwzMTUmdT84Obpzv+w/7+u/51yzOqv/9P2okpgqb7/9vn//97nr9vf8Nb79//Y/+nL+urs//zd8rT//v///79daqzPvSic85f/+vT/0f////z/pdDMb8Sq79nytf///56ITZ6AzaXtxmTh6MeGz/75/+fI3LOt0Xv548PK+Oz+//7Jp//q0+j/pu6l68zFkf/K98C7n5ek/8n//9//56v//////+WIo+6k/+3AjP///+3/zB+YyJ/X9oTk+8Zu43zL8vKu6VDn4JbGo//W/dT7/PvM2Y7M6eOK3MW52H5x/+T/5Xrmhcb//////9d4k+7//////6jRmu7F/v+9bdlJ97qg/7Pk5qDw/7vVrcXV0rbR+4b/59Jytqzk//bi5PPY2u293L3vwqrq33iyuubi1f/byXFkwdjg2v////+/eoC+5f+M///J/ffS////opTn44z1//7s////3Gan/7Zyvv//yP2c9vd+4rWw4eyj54T2tfjnxv/DZsBlx//p/+rvyP+w1Kp6pTqh4//Rrv/ptb3uvnedWv////K6uerIr0nRjObx/+jy+v+5e9e68uRiwcPH/+2955bZk9aTyqfd41xciZbM8H3/0+3Xv5iBnf//9+Dp7c7V6v/Acsr///X2q7GasbH/2v/6/49il9Ds///Nxd+gucbInKLHVqzM+aj/q/no5cf0o/+8+97m0ee2/bG0xuzur7eesbKcf6fi0n3/+vTXtsG86MGy+uP/t/+DoWOVq//y//////brnuHd//+nnWvuqP/TuLzM5eHb9vH/////mMzz/6XU4/H//6D/69bD0P+Thf/Qt//ZnrLire3Smv/my+a96JvLq//Cu/+jruPdqy+X/////+r/3v/stM/5xv3//KD/1dy3g//dju///7Typ2Xb8//p/P//0////8p2pJzh/Nj/1qjw6YrfyZ3bzf3//8HIuWvKxqn///9myMTzeZ3F5v/2///i+Zz/1+jD24Tvr621y//z/5ys8dev9Op+uYD4/7P//dnu0rj///+i+OCcs7fqof+DbP7n1LFNlf/K6MzTvMnk1kL//8Je0P//03z/6O2S////+Oj+/9H//67z4aH//Gn/s97/0s3N39adtqu9X/ax56NjYtKqsWpT6rZtYMGLwe///87MoKrFmK3///7gnoXAo7R48ut5TLibv6nB06Zy////////8/X//////5uQ5M62p//8///Ku/7rd//W6NTbidumgtPvjvT2upyPZ3iX5v//7P+LndpVYrH/7/+ozt7kz67Off+HbLPWcGWqnt7Q//z///7/q5/xpO65/558ocSm4Ib/2///sE6KtNfW4PBurrHna23Q///Kc4m6xei/3crS//++3W3DvWeg/72clv+ktceTif+6lZ3AeJh+pvOUxv+8////xYbigerApKHg96v26f+dqdb8gLDlrNN7qvi0idBZx5DKwNfhodSkn7Sa/9f/96aNjE1b5ZBhm/+byeLufKzVr/b/hGvIb51+kETb/+C98vrI3P+4ceKmsqK4cGWsrv/9tuXnlMn1//+3/v/szOK3q8/MfL/B5uh9bl3DwerEeOHZyqpQgIK6esS/pIHpfrDH////5u7+1oeNyoQj///Wcr5afv//1Xprd77L/7zhov3g6PhfrmubytXc0dX/3fJj+c6auGCL0v3/6P+xgrjbYnyOt7BZznvQpcHLj2Gzb/DjZc7ZhovBuHjEy6Zdg7CfoKg8sND////uyEHThr60ls3Ljf7j4Y3U17aC9NTI/vP//HfP+6S1r47h3///pa/lrayEPHtWb3ySXZDMjM69poKZw1Fw/6V2fUuCktzsnf+/q2zW4JYWlP//7ffrzL5nzvqOzf2n2aCfjcLV22mOvb7l////obNp//Rl////ypWpx//s5ZOQSKiVbf+JbYieqsyGxv3B0/+Pw4Z9e4G6stjGxHeJtU6wMZn////xl//015+O/7Ooqf/A1+ed8r3ZqP7//97/gtLi69z1+vm6/8LY7MnUwL+dm7+hgr+ehv9jaXeRmsqmzP+to8zChGmkmv/weJbLfXuA65xHgP/W/5fB/1P3rar/tP/1+OiIxtKdxf/J1tvEmv/4uLp07ZxtJaur02DC/41723uK2JSr4a1EjrI2koCo8L3/8aT6/pTytP//tmmapqTA1H7/////////38zIcsXA+/qvoL/08f////+5nMDarfH799ri/8zQrKeor9C34v/cc7356mytrsaf/6mFSrSR//+k3rz8m/3G////99SWVWSaaf3A///5/////v+/rLn/do9r8tj38P7//f+rirPn5rPghv/gunuvvWe0g4lh+bPm7IH+/9bpidSjUpLTGGC0///Z6biUe9ip/////7OFkIx8po+Vl93///+N/8/XtdD//7rKZuLL3/Pm/sD+YFi3v+K2j8Tm8Na2y77dpO6ItLHIkNmg//+q1GfquXi2z1+m4ur/+7yfmm629P/h/1SpeMx7qnu+meX////OmoWJ0eiix8rFvtb9+P/a//KBqqurd8hw+/jJk9+H9bmMhv/T3LSksc7///j/vLLokHHl8v/7qqv//+ng/6jC6f//1tactv9/i5lffP/////////isePI/4vD4dH/sv//r5iUp9qS44uUzP9GnkKJd79SleX/w3B6t2ex/7D/7MZ5rfmxrNf7zf///+Gr4tX/+NH//9Co+Gn9n2jbk///////+////o//tf/x//29///B0Y+oxGCx8M3Q///x2mR9lp3Gxrf+//dl9P/Uw1jfjH3n25zR1IS+9f/L///f////ruLqv//u2LaKzrP+///////////////Qh43WseiouvD//73pjK//bo///9/0osFhytujZ//gtP+T///jzKqFo2D/1ff///r4yPPO/8iOvv/S//f3/7bq+EzA+/fb/////+j//////43i4P+oyav0uLnWppfl/v/h1v//zaCK0N6/fdzbb+rezuD/o+r141anl7Shzcr/3P+jxqv//9n/79O+////4PT59//elZnqju///7juuM3/////mOV+//+WZaC5aLH0+6L4//f/t8LFwODnw5DOpLVJusP//6/af6iOXcmOZLd/1//h////7bP///nDr6X//+uul9L/oNrX/7x8////7f/2////5P///7aZlnEuxVrG087o3NSqaviUvq6bk6+X/pLh/3X/5N2mQ2LgheLFd+S5////////////78Cott7U/f//9+SptMfC9v/A////Xbb70P/////I2u3Ppk2yUWmR/5Tk7e3X//v/meqe/6u765by54PP3//Da+9/oX166Pn///v/9///////df/sbZXs//hz4v9B65XKgeT/YJt81v/X3ML//////52UXq3Bnf/l//2fuX+Lgq3+tODb6JrWI8ZyW7vQ6oKYscO4kWbPi/+mlLiq///l////kvf3u+PDq+//odz9/W+0vu7AlbOgyv/Ie/H/////o6iq3fKgfrTlg7Glffme0lht6r7LeOKnjdvqozvWv67A3JPYy/////T//863qtHV2v/81nmnyL6J0dazPJGNlrbisPf/hv/P6f+h7P/si//L/FN320GOsoL0/69bja2wsbuv9tT/uclrvoez//DzqayUrpi/lMNW/5rU///lqP+y///prur6sa7//4r/ruS3Z8H/zv+gu///cGi5VqXY4P///7/DgN+UI1vw//98wZpllXj/3p7/24X75//3m2pxq77hsK6pY////77Dwa//rv////+X/a/e3t/A3cr/9L7/zpvp/+TWwc3ipIWwlqiW/////83UvrCNqM2C/8GXk56NwMNw6qZUqJjsp/+i/sTdyVphlK2J6//+7e3/5P/Pvoj1/7n/8Of6lGZFxMapwcrIZMyCsJT/////r///xOP/tf/////e/8uSz9n0V4f9tf5Zqv/q/9/BivjSoP/2346W/Ipa4OaU//ty/9n//+aoz4h+pP/5/5vP/4rh/v9zzb/CwOTX4//1u/mn/9Ok9f//rfX/x///////3vL/q2DmzLZ//37dh7L/56jK5X54cb7hgraai+D8/4n23Ob3ocb/1ujZ7f+2vsH//6/5///Wx2P/lrrayv5z96iW4b//7bXt/+r/7P///////9OJ7P/67Nb/ibW0atOa4qT//rHLgrrX77F2YP//lMnOx//cn7z//8/xpf7XylD69P////7/2KTZyci70Kbt17jl/8v/g3yi////////8f/////9/6ysmPH2heDN7MeoxUT/yKZvWoOcfqL80uHn+ZX/u6fr7P//vPz55I6Mkf+r5KjL+6r8SWqFn8N7xZHpscbo//////+i8////7XXfP////X//fz+1Kyzt/Rkz2U/OdHHkf+1zrc0hPO9pP+x3/+y/9D/9OCepdT/qfmFrv+9yNFo82ny5P+2t8dIhlLXvMzY2f//9LaxjLGUtOz//+P/x8myre7//sSBxf58usXvbv+Iln/AgHe0i9nw/12H6or/3v/3/+916f//////66L/y6OB4tKf1Jr1e6fDa5jVwej///////v//7l7//bJ8/v6/7Pw///R/8GSRZjvz269/7G+/NSua6XY957l/vuo7ZWh5pTl//7Orc7/9O+p/7/W+5rc7P///5Kcze/hzPaqc1v/2bGdoPT/faf/8pb/8qj1/5n/////1lZ7PJo6eYp3fGy+//Sp/++nTNX/6ayz//3/1PzO+P/6///R///Rv8ucv73Y3bro5db/vNlpmuecj9r6//jpz8GS//r6//H////Q/9v///9+/8FKNpm64Xrb/5zjpUu17+rQ4/37///O9f++1LD/6P/75O3/3NW66ba0/8bE+97KwP/7r/So5sb29v/I///12fLcv5b/vbTb//7//3nM///1hNi1kJ15uP///1z2dP//uaB+/2//tK/e/+2q/17p/9b/s23//uj/6Nvc3ojiqs3////KW6mrnpro0P/x//+ghvCJ///3kfzWw8PneP/8/8j//+V/14zQQuCRWMCOatKPwOr/0LuS//bMz9/v5e6O/8aF/9n/2KZmwLa6muXn///w7v/908zu8//F++79iOv/78x/6vX248T///+59qKx///////J////qv+4yK+Uvt7g7Ob//+Wf/umivPHE5ae57a3/VJaV///9/736+fT/r+ruyan/XG212Pya3v///6XImrHWj9PhmXr4rvny3pBrqeuV////////4Lz9oeXR/4uwcNz4pL2iY6vZzNX6s97////gnqPu/v/v/6fD9Nn78MryV8LGvdaj6P/T//+c06va/73R3oBwfd3/5////+Hr///f/7P///+bsf/L06N9/P//3mG5PIii7dihrsmv1fG8///G/8Kl2v/T/9HK6v/lrPPajaP/fczV2Jeouv+2luL/wYuI09zBT5HC/vDV//+Qtanju///////nt2Xa+ihybrfvE2Hard3hsu7//D09v//0v//+pn/5tn/mP9iweHS0Ova+ab25rVehu///9P/3eBn/6z/x8jF4Zmi59/3wan6sLeq27P/////lHuwvMX9/obMpKrCwm2YdZmdYrOptP//xD7/g8Pj0/Pg6e7Cdsec/7+64Ocypqf5p4q/4J22lpN9m///tcLT8b3X/+alp5WqmOvo/+3//5r/knv//8rj/7BNvav+/3ef/qTkurSG6c6h/5m6i7Ckzemt+f90462Jz4/5hvPrkL3bmJuPRcDy/8jVwG6E4cSexuLA/5DL54fArtjP///UwuT0///s//qp1em9i+T2RKOVrar/4r/x9//X/////0H/vX7k///Vx/DLzYF+nMOm+KCnQv//y8LcUMbF/513kJ9g/6b/f/+/vNyds7yyqsb/07z26cr/6v/QqOz/57+s//akx/r49v//3eiP/+z//9Ce89D45pvw/6iKwPe6kIH/t4fZm7nd+Mmu////4m/Qrq7h4+L/+f/Lg8P/f4fu/3///5///61m////uvZdrOD/lZjenbj/4/+hsLXajmzL/7Tl/6bf4bS3//v45f/J/OBqo///hfamwpX75YyqxLrEcHLJ12jI///Rj4S4//9h2P+zg/69///t////8//n5J/Ci+e+83Oz/4nzlf9wlM1l0qb/4//S/+Po/9nS/7fc9u7/0vzg9////M7shdKbYcFPr9P/tv/Orf3qs3rSzP//lKuzkZ6g/fj/0f+tg8T/cd3RjMjth4/FsY////+o/1TLtqPm/+//tf/SrLb/7/+W/3T+/7P/vOrG/K/81+eP/zxysUbK27///6Ps/0/O1Nre393N//9s///i////Zv/9t9j//4roocLDz///67Lfp/64esTOlOXn2W3//93mmfHVgdrU7qL9uuN899a0gq9LsrDxv+mjkLqM7/vjbP+HwfvRn/7/sv+puNL//////////8GT5aKYdbqO2t7Z+v///97O6vDRwleHyX/La4eykqLL3dR//6nXsMy+1P+fa6Smk7Sv0bD/2dP//v/21fT//1DLx5bLs/+l+Lr//////////+P/jLr7u9okqKL/rejF/+He//iB8Yitvv/cU3uzyreV/9//682j3tR05tD///+o3sT////Jjtj/x+KT6mv8mf/UvKeKtYz0/47L//nx/////16enl/L1JOh1equjuWX/8Tj9rO0Wb3193RI7pOS96apysD/y8T7a/zI6dd7+eP/8//o1bn//Obt+rGV55CJO9ej1P+W/93H///+svPS7f/////WcHCqqrXD0tXbkaaY////u5Ty/53GvpvsmcD/i9D/o6P///+9////hr750o65/+3hy/jXsdDLYOK7tfL/XeNlZp7IltqcjXiT9p/M0v7///90qf//6f7i0P+gmt3/5eHzma7F0rCbuXOOreSZ6JbMs8///8v/8tX64uub7Pnd/+3//+i9jNGGyd//w/z/w5yQuc1S///o4rv/3+jNm+uiuf///8D//7+S55Py7P//7v+35v/D//9yxp3tt8bK7f93sbefrf/i/+KbwfTDeNX5u4He08H4fmXR09zCvqi6ssf/rqU0mvuuYnC5reL86L+o/3/X///////s0o//27b///+e/8nH6v/i///b9f/K/5a/mLv/7//t/4D/v9zSgXHk3rb/w/90/7KXSv///1zspsLq6+iffJb//5bHkomx/8vK0dj+//////+///+x//+P+rKohNOJwaXh2V/X53f+yv/////B9Ofy/8/uy8L/2Glpk83o0P/V2Za336rY+Pv36Xn/h5uRe+uR///u3MFJ6Kud++n/6P/V//nt/5+qr//43/+8jf/S2Gz/37fHh8uV//+n/sT+uXj/sdDN+dL/y/viom21gaL51Knm/f/z5fXb9tuc+P/r+Yz/zP/u///LzqKX//7Z9////8rV5f7u/9qy/++4y+n7r9v7uH+Gv8m1/eCh/9jL5NH7tP/wkv/g9cd0wuG4kOLSvP6m6sqUvMD//K7f2v3XsuXR0rP///DdkuuzvxP////83f/a/+T////dn8TWqf7/6dj2vkzS////us3++qaf1Zi48q///9f/vMxfkrueaM3/6rrQ9+a2eqfDp9zF9LTB/8nmz7D/rf+X6KmqtYRlw+n0/9r/////y+//0rOF0N/r6f/1nZhO27nKwf+89pr44HD2yuH3/+T/ueX///q42bi+/63F8rb//97ky1LSqtSYx93d3////6z//+qugv9/s///89vc/9r/wb7uoNG/zf72///mify3xW3/zKzRwt3/+qtih6X7////scas///Zzr30l+fJtObwx9uo/7HzxtOp85ri4e//3v+wxa7Hl+Wh9v+HiP//l47/wvysyr+d/57mvND/vObR/v/8/7D/kvP9mrzEq8bAjpWK057//8P////HxVr/eNzG/3z/6f/7jNOjuH/mx/+m/2aM/bz/6qyNvO7d/6votP///+a16f+c3Z7/l5hXuZHf/f/UyOu5s///98HQ/6vAjlfN/91hdXnD39TMYf6awaHblv/s///967v73v////3F6v+L9MG4665m2//E/9Pxktn////v5P288dTOmpvKy//42v+whubN6f//uLb/nP9mhNr///HP9mX/gv9kzGyU++qH/8X0/8r/kf3//7L/9f//ne6llf+u9crVqFD68f2h5G3////4///u/9b/kdP//////9zz+87m//H///+qpfHXWOu2pLPltJdLw3DO3Y3p7vj///H//+6/Q8L//9v//P///+T//3j4/cP/vP30lv//0Mjd//////////+91u/////8///9mv/////////44rn//8Kqbu9bkdP//+KNzcjX5/////7zyf/1zdj////8/////////8b////caelt/97s2v//JbX/////8f/////H///////8/9b//P///9T////////Ryqv/6P//9/f//////9H/////wf//3/////+y////////////9P/////////////9/+aw//8=";var Sa=.7,Rs=11,ti=.491,Js=Sa*Sa,v1=1/(14.78*Js*Sa),ka=.0912,fs=12.8;function oi(t,e,o){let s=atob(ei),r=new Set;for(let u=0;u<t.length;u++){let c=t[u];c.freeX=c.freeZ=c.pullX=c.pullZ=c.skyX=c.skyZ=c.sky=-0,c.slot=u,c.midX=c.dx*ti,c.midZ=c.dz*ti;let x=.071*(.13+.87*c.h/.351)*(1+.135*(c.k-.5)+.4*(c.flop/c.h-.267));c.sag=v1*x*s.charCodeAt(u)/255}function i(){r.clear();for(let u of t)u.freeX=u.freeZ=u.pullX=u.pullZ=u.skyX=u.skyZ=u.sky=0,u.opening=null}i();function p(u,c){let x=Be(u.slot/e),d=u.slot-x*e,a=me(0,x-Rs),n=Te(o-1,x+Rs),l=me(0,d-Rs),w=Te(e-1,d+Rs),b=.747+.678*(u.h-.27)+.174*u.k;for(let h=a;h<=n;h++)for(let m=l;m<=w;m++){let v=t[h*e+m];if(v.cut<=c)continue;let k=u.x-v.x,N=u.z-v.z,P=k*k+N*N,z=k-v.midX,y=N-v.midZ,O=z*z+y*y;if(P>=ka&&O>=Js)continue;if(O<Js){let g=1-O/Js,C=g*g*g*v.sag;v.pullX+=z*C,v.pullZ+=y*C}let U=v.opening;if(U||(U=v.opening={x:v.skyX,z:v.skyZ,y:v.sky,last:c,stamp:c,vx:0,vz:0},v.recorded=!1,r.add(v)),P<ka){let g=1-P/ka,C=g*g*b,R=.26*C/Math.sqrt(82e-5+P);U.x+=k*R,U.z+=N*R,U.y+=.109*C}U.last=c}}function f(u,c=!1){for(let x of r){let d=x.opening,a=c||u-d.last>.849||x.cut<u-.08,n=me(0,u-d.stamp),l=a?1:1-Jt(-38*n);x.skyX+=(d.x-x.skyX)*l,x.skyZ+=(d.z-x.skyZ)*l,x.sky+=(d.y-x.sky)*l;let w=a?0:Jt(-fs*n),b=x.freeX-x.pullX,h=x.freeZ-x.pullZ,m=d.vx+fs*b,v=d.vz+fs*h;x.freeX=x.pullX+(b+m*n)*w,x.freeZ=x.pullZ+(h+v*n)*w,d.vx=(d.vx-m*fs*n)*w,d.vz=(d.vz-v*fs*n)*w,d.stamp=u,a&&(r.delete(x),x.opening=null,x.recorded=!1)}}return{expose:p,update:f,reset:i,work:r}}import*as gt from"../vendor/three.module.min.js";function Ds(t,e,o){let s=(1-(t.z+Yt*.5)/Yt)*1.2,r=1-S(s-.03,s+.072,e.curtain?.front?1.2*e.curtain.front(t.x):e.end);return t.picked?r*(1-S(.037,.28,t.age+me(0,e.end))):r*(o.daisies[0]===t||o.phase==="ready"?1:S(0,.29,t.age))}function y1(t=!1){return t?[[.299,.473,.392,.673,-.147,.318],[.25,.185,.389,.693,-.083,.224]]:[[-2.683,-2.921,.445,.839,.679,2.91],[-.337,-2.942,.435,.632,.674,-.225],[2.866,-2.807,.461,.818,.649,.111],[1.287,-1.292,.43,.768,.658,-2.976],[-2.098,-1.337,.462,.936,.291,.22],[-.468,-1.932,.425,.755,.426,.599],[.893,-.386,.452,.513,.849,.257],[1.019,.217,.445,.495,.822,.023],[-1.956,-.657,.453,.894,.462,-.089],[-.744,-.634,.445,.875,.552,1.505],[1.948,-.987,.421,.61,.646,.551],[2.905,-2.409,.447,.824,.604,-.429],[-2.048,.605,.42,.905,.623,-1.814],[-.764,.646,.459,.681,.38,.966],[.864,.516,.443,.945,1.082,-.111],[1.638,.594,.441,.531,.599,.129],[-3.247,1.201,.454,.815,.61,.146],[-2.851,2.294,.446,.675,.583,.483],[.803,.764,.422,.367,1.167,.091],[1.404,1.01,.443,.627,.62,.098],[-3.041,3.035,.439,.887,.576,.237],[-.39,3.333,.397,.674,.541,.286],[-.786,3.161,.36,.57,.532,.156],[2.446,2.798,.457,.93,.576,-1.28]]}async function ni(t,e,o,s,r,i){let p=[w(),w(),w()],f=await Vo("daisy",812,48.8,i?.297:.336),u=Array.from({length:46},()=>new gt.Matrix4),c={...t.uniforms,uBones:{value:u},uCount:{value:0},uOnlyArms:{value:0},uFinder:{value:new gt.Vector4(0,0,0,0)},uSettle:{value:0},uRoves:{value:!1},uBodyNap:{value:1.19}},x={...c,uCount:{value:1}},d=[],a=Array.from({length:28},()=>new gt.Matrix4),n=new gt.Sphere;function l(J,Y,G,se=!1){let ce=new gt.InstancedBufferGeometry;ce.setIndex(J.index),ce.boundingSphere=J.boundingSphere,Object.assign(ce.attributes,J.attributes);let F=Y==="LINT",ae=F||Y==="FLEECE",B=new gt.ShaderMaterial({uniforms:Y==="CAST"?x:c,defines:se?{[Y]:1,VELVET:1}:{[Y]:1},vertexShader:ca,fragmentShader:Y==="CAST"?"void main(){gl_FragColor=vec4(1.);}":ua,transparent:ae,depthWrite:!ae}),le=F?new gt.LineSegments(ce,B):new gt.Mesh(ce,B);if(le.frustumCulled=!1,ae&&(le.renderOrder=F?6:5),F&&!i){let be=2*Be(ce.index.count*.0128);se?ce.setDrawRange(be,ce.index.count-be):ce.setDrawRange(0,be)}G.add(le),d.push([le,Y==="FLEECE"?2:1,Y==="CAST",se])}l(f.plain,"FABRIC",e),l(f.plush,"FLEECE",e),l(f.ends,"LINT",e),l(f.caster,"CAST",o),i||l(f.ends,"LINT",e,!0);function w(){let J=new gt.Mesh(new gt.PlaneGeometry(.989,.989,6,6),new gt.ShaderMaterial({uniforms:{uAmount:{value:1},uTime:t.uniforms.uClock},blending:gt.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return J.renderOrder=9,e.add(J),J}let b=y1(i),h=new Float32Array(b.length),m=new gt.Quaternion,v=new gt.Vector3,k=new gt.Quaternion,N=new gt.Euler,P=new gt.Vector3,z=new gt.Vector3,y={x:-2.998,z:3.661,fold:0,v:0,wait:0,pin:!0};function O(J,Y){let{x:G,z:se}=y,ce=0,F=(ae,B,le,be,ne,E,I)=>{let D=G-ae,ee=se-B;if(D*D+ee*ee>1.34)return;let _=ie(D*le+ee*be,ne,E);ce=me(ce,1-S(I,I+.086,He(D-_*le,ee-_*be)))};if(r.deck.z>2.827&&r.deck.x<-2.127){let ae=K(r.angle),B=$(r.angle),le=G-r.deck.x,be=se-r.deck.z,ne=ze(le*B-be*ae),E=le*ae+be*B,I=(ye,ke,ge)=>He(me(0,ye+ge),me(0,ke+ge))-ge,D=I(ze(ne-.283)-.054,ze(ze(E+Wt.offset)-Wt.radius)-.117,.031),ee=I(ne-.278,ze(E)-.329,.131),_=I(ne-.194-.033*r.progress(),ze(E+.448)-.115,.032),te=Te(D,ee,_);ce=1-S(.01,.083,te)}if(s.trainers)for(let ae of s.trainers){let B=ae.shoe;B&&B.up<.238&&F(B.left,B.front-.059,B.a,B.b,-.103,.109,.171)}if(J.y<.36&&J.z>3.21&&J.x<-2.48&&F(J.x,J.z,K(J.yaw),$(J.yaw),-.147,.22,.134),ce>.921?y.wait=.072:y.wait>0&&(y.wait-=Y,ce=1),ce>=y.fold)y.fold=ce,y.v=0;else{let ae=Math.exp(-14.16*Y),B=y.fold-ce,le=y.v+14.16*B;y.fold=ce+ae*(B+Y*le),y.v=ae*(y.v-14.16*Y*le),y.fold<1e-4&&(y.fold=y.v=0)}}let U=b.map(()=>({x:0,z:0,dx:0,dz:0,hold:0,rest:0,load:0,ease:0}));function g(){h.fill(-1),y.fold=y.v=y.wait=0;for(let J of U)J.x=J.z=J.dx=J.dz=J.hold=J.rest=J.load=J.ease=0}function C(J,Y,G){if(!(G>0))return;i||O(J,G);let se=K(J.yaw),ce=$(J.yaw),F=1-S(.192,.409,J.y),ae=s.stance||r;if(s.end<0&&!i)for(let be of r.daisies)lr(be,ae,G,r.blade!==!1);let B=G>1/45?2:1,le=G/B;for(let be=0;be<b.length;be++){if(h[be]>=0)continue;let ne=U[be],[E,I]=b[be],D=E-J.x,ee=I-J.z,_=ie(D*se+ee*ce,-.14,.228),te=0;if(s.trainers&&ze(E-ae.x)<.919&&ze(I-ae.z)<.919)for(let xe of s.trainers){let j=xe.shoe;if(!j)continue;let Z=E-j.left,q=I-j.front,T=He(Z*j.b-q*j.a,me(0,ze(Z*j.a+q*j.b)-.097)),de=1-S(.16,.284,T);te=me(te,de);let ue=E-ae.x,W=I-ae.z,Q=ue-.111*xe.s*$(ae.angle),oe=W+.111*xe.s*K(ae.angle),A=Te(He(Q,oe),He(.46*Q+.54*Z,.46*oe+.54*q));te=me(te,.74*(1-S(.151,.304,A)))}te>.97?ne.ease=.047:ne.ease>0&&(ne.ease-=G,te=1),ne.load=me(te,ne.load*Math.exp(-11*G)),ne.load<5e-4&&(ne.load=0);let ye=0,ke=0,ge=0;if(F&&D*D+ee*ee<.412){let xe=He(D-_*se,ee-_*ce),j=F*(1-S(.114,.315,xe));if(j>.004){ne.hold||(ne.hold=D*ce-ee*se<0?-1:1);let Z=.191*j,q=(1-S(.161,.32,xe))*ne.hold;ye=Z*(ce*q+.19*se),ke=Z*(-se*q+.19*ce),ge=j,ne.rest=.312}}for(let xe of Y){let j=E-xe.x,Z=I-xe.z,q=j*j+Z*Z;if(q>.163||xe.up<.004)continue;let T=Math.sqrt(q),de=xe.up*(1-S(.229,.399,T));if(de>ge){let ue=de*.182/me(.05,T);ye=ue*j,ke=ue*Z,ge=de}}if(!ge&&ne.rest<=0&&Math.abs(ne.dx)+Math.abs(ne.dz)+Math.abs(ne.x)+Math.abs(ne.z)<3e-4)continue;ne.rest-=G,ne.rest<=0&&(ne.hold=0);let Oe=22+21*ge,Ze=Math.exp(-le*Oe*(1.08+.48*ge));for(let xe=0;xe<B;xe++)ne.dx=(ne.dx+le*Oe*Oe*(ye-ne.x))*Ze,ne.dz=(ne.dz+le*Oe*Oe*(ke-ne.z))*Ze,ne.x+=ne.dx*le,ne.z+=ne.dz*le}}function R(J){for(let Y=0;Y<b.length;Y++){let[G,se]=b[Y];h[Y]<0&&r.isCut(G,se)&&(h[Y]=J)}}let X=new gt.Vector3,L=new gt.Vector3,H=new gt.Vector3;function V(J,Y,G,se){let ce=0,F=0,ae=0,B=0,le=0;function be(E,I,D,ee,_,te,ye=null,ke=null,ge=null){let Oe=s.reduced?0:K(Y*1.7+te*13);if(ye?(N.set(ye.rx,ye.ry,ye.rz,"YXZ"),z.set(ye.x,D,ye.z)):(N.set(_+.102*Oe,te,.084*$(te)+.056*Oe,"YXZ"),z.set(E+.009*Oe,D,I+.004*Oe)),k.setFromEuler(N),ke?.pin){let Z=1.571*ke.fold;z.z+=.119*K(Z),z.y-=.12*(1-$(Z)),k.premultiply(m.setFromAxisAngle(v.set(1,0,0),2.032*ke.fold))}else if(ke){let Z=Math.hypot(ke.x,ke.z);Z>3e-4&&(z.x+=ke.x,z.z+=ke.z,z.y-=Te(.236,Z*Z*6.94),k.premultiply(m.setFromAxisAngle(v.set(ke.z/Z,0,-ke.x/Z),Z*4.16)))}if(ke?.load){let Z=ke.load,q=S(.25,.959,Z);z.y=we(z.y,-.022,q),k.slerp(m.setFromAxisAngle(v.set(0,1,0),te),q),ee*=1-.365*q}if(z.y<=-.018)return;P.setScalar(ee),n.center.set(z.x,z.y-.139*ee,z.z),n.radius=.317*ee+.031;let Ze=G.intersectsSphere(n),xe=Ze?u[ce++]:a[ae++],j=(t.scale||2048)*ee*.203/me(.002,z.distanceTo(J.position));if(xe.compose(z,k,P),(ke||ye)&&(xe.elements[3]=z.x-E,xe.elements[11]=z.z-I),Ze&&!i&&(ye||j>53)){let Z=ye?1:S(53,112,j),q=ye?j:j*.724;B=me(B,q);let T=s.visit,de=T&&T.d===ge,ue=0;de&&(ue=S(-.124,-.012,Y-T.contact)*(T.off?1-S(0,.085,Y-T.off):1)),xe.elements[7]=Z+ue;let W=le++;if(W!==ce-1){let Q=u[W];u[W]=xe,u[ce-1]=Q}}if(ye){let Z=p[F++];Z.position.copy(z),Z.visible=!0;let q=z.distanceTo(J.position),T=ie(ee*.73)*we(.378,1,S(1.23,3.964,q));if(!i&&se&&s.lens?.project&&q>.456){let de=s.lens.project;if(de(X.copy(se)),de(L.copy(z)),L.z<1&&X.z<1&&ze(L.x-X.x)<1.32){let ue=He(J.aspect*(L.x-X.x),L.y-X.y),W=.181*J.projectionMatrix.elements[5]/me(.31,-H.copy(z).applyMatrix4(J.matrixWorldInverse).z);T*=.273+.727*S(.926,2.514,ue/W)}}Z.material.uniforms.uAmount.value=T*S(.017,.278,D)}}for(let E of p)E.visible=!1;if(!i&&s.end<1.34)for(let E of r.daisies){if(E.picked&&E.age>.34)continue;let I=Ds(E,s,r);if(I<.001)continue;let D=as(s,E);D.y<-.008||be(E.x,E.z,D.y+(E.picked?.314*(1-I):0),D.scale*I,.7,0,D,null,E)}for(let E=0;E<b.length;E++){let[I,D,ee,_,te,ye]=b[E],ke=h[E]<0?1:1-S(0,.091,Y-h[E]);if(ke<=.001)continue;let ge=s.stance?.angle??r.angle,Oe=ie((I-r.deck.x)*K(ge)+(D-r.deck.z)*$(ge),-.98,.242),Ze=He(r.deck.x+Oe*K(ge)-I,r.deck.z+Oe*$(ge)-D),xe=i?0:1-S(.294,.589,Ze);if(!i)for(let j of r.daisies){let Z=(I-j.x)**2+(D-j.z)**2;Z<.101&&(xe=me(xe,(1-S(.052,.101,Z))*Ds(j,s,r)))}be(I,D,ee*ke*(1-xe*.79),_*ke*(1-xe*.56),te+xe*1.32,ye,null,U[E])}i||be(y.x,y.z,.109,.609,1.171,.75,null,y);for(let E=0;E<ae;E++)u[ce+E].copy(a[E]);let ne=ce+ae;for(let[E,I,D,ee]of d){if(E.geometry.instanceCount=I*(D?ne:ee?le:ce),ee){let _=.031+.969*S(26,331,B),te=E.geometry;te.setDrawRange(te.drawRange.start,2*Be((te.index.count-te.drawRange.start)*.5*_))}E.visible=E.geometry.instanceCount>0}c.uCount.value=me(1,ce),x.uCount.value=me(1,ne)}return g(),{show:V,reset:g,step:R,brush:C,bows:U,sprig:y,down:h,glow:p[0],glows:p,flowers:b}}var Ut=t=>({value:t}),si=new Uint32Array(Uint8Array.from(atob(Fr),t=>t.charCodeAt(0)).buffer),ps=new Int8Array(4),x1=new Uint32Array(ps.buffer);function ai(t,e,o,s,r=!1){let i=t.wake,p=t.press||0,f=r?t.h*.887:t.h;e[o]=t.x,e[o+1]=t.z,e[o+2]=(f-(i?i.y:0))*(1-p),e[o+3]=t.r,s&&t.shear?(e[o+4]=t.shear.x,e[o+5]=t.shear.z):(e[o+4]=t.dx+(t.pushX||0)+(i?i.x:0)+t.freeX,e[o+5]=t.dz+(t.pushZ||0)+(i?i.z:0)+t.freeZ),e[o+6]=t.w,e[o+7]=t.flop,e[o+8]=t.roll,e[o+9]=t.c,e[o+10]=t.k,e[o+11]=t.cut,e[o+12]=f,e[o+13]=t.dx,e[o+14]=t.dz,e[o+15]=s?t.until:p;let u=t.perch;if(u){let c=S(0,u.span,u.elapsed);e[o+16]=u.p.x+c*u.pin.x,e[o+17]=u.p.y+c*u.pin.y,e[o+18]=u.p.z+c*u.pin.z,e[o+19]=u.radius}else e[o+19]=0;return ps[0]=ie(Qt(t.skyX*86),-127,127),ps[1]=ie(Qt(t.skyZ*86),-127,127),ps[2]=Te(127,Qt(t.sky*86)),ps[3]=i?Qt(127*i.foot):0,x1[0]}function b1(t){t.lighting=ai(t,t.row,0,!1),t.recorded=!(t.wake||t.perch||t.opening||t.press||t.pushX||t.pushZ)}function en(t,e=!1,o=!1){let s=o?8:20,r=new st.InstancedInterleavedBuffer(new Float32Array(t*s),s),i=o?new st.InstancedInterleavedBuffer(new Float32Array(t*8),8):null,p=o?new Float32Array(t*4):null,f=t,u=-1;i&&i.setUsage(st.DynamicDrawUsage);let c=new st.InstancedBufferAttribute(new Int8Array(t*4),4,!0),x=new st.InstancedBufferAttribute(new Uint8Array(t*4),4,!0),d=new Uint32Array(x.array.buffer),a=new Uint32Array(c.array.buffer),n=o?[r,c]:[r,c,x],l=!o&&!e?new Float64Array(t):null,w=0,b=t,h=-1;function m(L){L<b&&(b=L),L>h&&(h=L)}for(let L of n)L.setUsage(st.DynamicDrawUsage);let v=[],k=0;function N(L){let H=(V,J)=>J.forEach((Y,G)=>L.setAttribute(Y,new st.InterleavedBufferAttribute(V,4,4*G)));o?(H(r,["root","tip"]),H(i,["seed","repose"])):(H(r,["root","tip","seed","repose","guest"]),L.setAttribute("dome",x)),L.setAttribute("bank",c),v.push(L)}function P(L){if(l&&L.stamp){if(l[k]===L.stamp){k++;return}l[k]=L.stamp}m(k),d[k]=si[L.slot],r.array.set(L.row,20*k),a[k]=L.lighting,k++}function z(L,H,V){let J=20*k,Y=r.array,G=H!==void 0;m(k),d[k]=si[L.slot],a[k]=ai(L,Y,J,!0,G),G&&(Y[J]=H,Y[J+1]=V,Y[J+3]=L.r*.806,Y[J+8]=L.roll+1.9,Y[J+10]=1.09-L.k),k++}let y=o?new Array(t):null;function O(L,H,V,J,Y){let G=0;for(;G<Y&&Object.is(L[H+G],V[J+G]);)G++;if(G===Y)return!1;for(;G<Y;G++)L[H+G]=V[J+G];return!0}function U(L,H){let V=L.sun,J=8*V,Y=O(r.array,J,L.row,0,8)||a[V]!==L.lighting,G=O(i.array,J,L.row,8,8),se=O(p,4*V,L.row,16,4);return(Y||H)&&(m(V),a[V]=L.lighting),(G||H)&&(f=Te(f,V),u=me(u,V)),Y||G||se||H}function g(L){let H=L.sun<0;H&&(L.sun=k,y[k++]=L),U(L,H)&&(L.stamp=++w)}function C(L){let H=L.sun,V=y[--k];H!==k&&(y[H]=V,V.sun=H,U(V,!0)),L.sun=-1}function R(L=!1){(!o||L)&&(k=0)}function X(){if(h=Te(h,k-1),b<=h)for(let L of n){let H=L.stride||4;L.clearUpdateRanges(),L.addUpdateRange(b*H,(h+1-b)*H),L.needsUpdate=!0}i&&f<k&&f<=u&&(i.clearUpdateRanges(),i.addUpdateRange(f*8,(Te(k,u+1)-f)*8),i.needsUpdate=!0),f=b=t,u=h=-1;for(let L of v)L.instanceCount=k}return{add:N,put:e?z:P,keep:g,drop:C,start:R,finish:X,get count(){return k}}}function g1(t,e=!1,o=!0){let s=e?2:to,r=e?2:Yt,i=Qt(s/.083),p=Qt(r/.083),f=t.isCut(0,Rt-1e-4)?t.rows-2:t.rows-1,u=[],c=ut(777101);if(e)for(let d=0;d<p;d++)for(let a=0;a<i;a++){let n=((a+c(.033,.974))/i-.5)*s,l=((d+c(.033,.974))/p-.5)*r,w=.34*c(.75,1.25),b=c(.0197,.0248),h=K(n*7.2+l*1.6)*1.8+K(l*7.95-n*1.77)*1.72+K(6.5*(n+l))*.684+c(-.934,.934),m=c(.244,.613),v=c(-.032,.032),k=K(n*3.53-l*8.16)*.324+.236*K(12.5*l-7*n),N=-.702+.18*h+.587*k,P=m*w*$(N),z=m*w*K(N),y=w*(.076+.399*c()**1.868),O=c(),U=c(0,Ie),g=c(),C=ie(g*1.27-.119);w+=(.425-w)*.289*C,y+=.033*w*S(.237,.511,l),u.push({x:n,z:l,h:w,r:b,dx:P,dz:z,w:v,flop:y,roll:U,c:O,k:g,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:Te(f,Be((l+Rt)/.04))*t.cols+Be((n+Ht)/.04)})}else{let d=atob(Pr),a=0,n=()=>d.charCodeAt(a++);for(let l=0;l<p;l++)for(let w=0;w<i;w++){let b=((w+n()/255)/i-.5)*s,h=((l+n()/255)/p-.5)*r,m=n()*367e-6-.0468,v=n()|n()<<8|n()<<16,k=n()|n()<<8,N=.255+(v&511)*(.17/511),P=N*(v>>9&511)*.001,z=(v>>18|(k&31)<<6)*3e-4-.3072,y=(k>>5)*3e-4-.3072;c(),c(),c();let O=c(.0197,.0248);c(),c(),c(),c();let U=c(),g=c(0,Ie),C=c(),R=Te(f,Be((h+Rt)/.04))*t.cols+Be((b+Ht)/.04);u.push({x:b,z:h,h:N,r:O,dx:z,dz:y,w:m,flop:P,roll:g,c:U,k:C,wake:void 0,perch:void 0,press:0,pushX:0,pushZ:0,cut:1/0,until:-1/0,id:R})}for(let[l,w,b,h]of Xr)Object.assign(u[l],{c:w,k:b,r:h})}if(e){let d=(a,n,l,w,b,h,m,v,k,N,P,z=.0246)=>{let y=u[n*i+a];Object.assign(y,{x:l,z:w,h:b,dx:h,dz:m,w:v,flop:k*b,k:N,c:P,r:z,id:Te(f,Be((w+Rt)/.04))*t.cols+Be((l+Ht)/.04)})};if(d(12,18,.004,.502,.424,.077,-.019,-.031,.443,.948,.193,.0247),d(13,17,.112,.461,.423,.172,-.053,-.027,.392,.866,.173,.0246),d(13,20,.113,.672,.314,.139,-.067,-.03,.406,.711,.278,.0249),d(12,16,.049,.366,.379,.02,-.099,-.022,.472,.491,.235,.0244),d(12,17,.016,.425,.391,.093,-.116,-.015,.213,.537,.164,.0245),d(13,18,.095,.526,.412,.102,-.151,-.004,.307,.912,.65,.0248),d(14,17,.19,.45,.362,.107,-.041,.006,.268,.737,.677,.0247),d(14,18,.242,.517,.384,.126,-.061,.009,.246,.682,.153,.0245),d(12,19,.048,.595,.323,.049,-.095,-.007,.351,.478,.657,.0244),d(12,20,.019,.737,.287,.078,-.086,.007,.458,.538,.499),d(12,21,.037,.809,.296,.121,-.083,.007,.484,.74,.568),d(15,18,.325,.533,.327,.135,-.035,.011,.223,.37,.782,.0237),d(15,17,.315,.456,.345,.081,-.097,.015,.278,.287,.197),d(15,19,.321,.618,.368,.173,-.079,-.012,.147,.821,.165),d(13,19,.128,.639,.355,.124,-.059,-.017,.408,.473,.32,.0241),d(12,15,.011,.299,.414,.081,-.105,.007,.203,.456,.612,.0246),d(15,16,.312,.356,.316,.113,-.128,.018,.298,.82,.405),d(12,11,.028,-.029,.309,.058,-.144,.002,.193,.734,.33),d(12,12,.034,.038,.355,.095,-.084,.022,.331,.721,.219),d(12,13,.026,.129,.349,.071,-.129,-.012,.267,.537,.121),d(12,14,.007,.18,.352,.006,-.134,-.017,.22,.751,.154,.0246),d(14,20,.244,.742,.265,.162,-.06,.017,.302,.65,.538),d(13,16,.119,.359,.415,.061,-.074,-.017,.177,.636,.138,.0248),d(14,19,.248,.607,.422,-.003,.059,-.031,.214,.354,.215,.0241),d(11,7,-.036,-.368,.261,-.023,-.023,.003,.092,.873,.651,.022),d(11,8,-.029,-.291,.261,-.023,-.023,.003,.092,.217,.318,.021),d(11,9,-.05,-.212,.261,-.023,-.023,.003,.092,.148,.813,.021),d(11,10,-.044,-.126,.261,-.023,-.023,.003,.092,.378,.672,.0215),d(11,11,-.044,-.06,.261,-.023,-.023,.003,.092,.493,.223,.0232),d(11,12,-.021,.029,.261,-.023,-.023,.003,.092,.196,.699,.0225),d(11,13,-.041,.101,.261,-.023,-.023,.003,.092,.234,.137,.0236),d(11,14,-.038,.237,.261,-.023,-.023,.003,.092,.533,.362,.0227),d(11,15,-.052,.33,.261,-.023,-.023,.003,.092,.688,.058,.0246),d(11,16,-.044,.397,.261,-.023,-.023,.003,.092,.297,.427,.0212),d(11,17,-.043,.466,.261,-.023,-.023,.003,.092,.838,.163,.0224),d(11,18,-.019,.559,.261,-.023,-.023,.003,.092,.41,.837,.0248),!o){let a=(n,l,w)=>{let b=u[n+i*l];b.pinned=w,b.room=w};a(12,18,.039),a(13,17,.071),a(12,16,.081),a(13,20,.145);for(let n=7;n<19;n++)a(11,n,.016)}}if(e&&typeof o=="string"){let d=atob(o),a=0,n=()=>d.charCodeAt(a++)<<24>>24;for(let l of u){let w=l.flop/l.h;l.x+=46e-5*n(),l.z+=46e-5*n(),l.h+=89e-5*n(),l.dx+=.00146*n(),l.dz+=.00146*n(),l.w+=74e-5*n(),l.flop=l.h*(w+.00249*n()),l.id=Te(f,Be((l.z+Rt)/.04))*t.cols+Be((l.x+Ht)/.04)}}let x=[];if(!e)for(let d of u){let a=d.x,n=d.z,l=ze(a+1.591-.233*(n-2.62));if(n<2.255||l>.988)continue;let w=(1-S(.325,.633,l+.188*S(3.241,3.464,n)*S(-1.246,-.873,a)))*S(2.26,2.773,n),b=K(d.roll+a*9.7),h=S(3.111,3.466,n),m=.077+.124*(n-2.635)-.052*h+.045*d.k+.023*b+.062*S(.798,1,d.c)+h*(.018+.046*b+.037*d.k),v=S(-1.247,-.867,a)*S(2.669,3.081,n),k=.6+.4*K(12.63*a+9.11*n+d.roll),N=w*(1-v*(.991-.284*k))*ie(1-m/d.h);if(N<=0)continue;let P=(.082+.042*d.c)*N;x.push({q:d,pinch:N,x:P*(.63+.57*b),z:P*(.35+.51*d.k)})}return{sx:i,sz:p,tufts:u,parked:x}}async function ri(t,e,o=!1,s=!0){let r=o?Ks({W:to,D:Yt,start:{x:-.36,z:.652,angle:Ce},ahead:1,cut:.74}):e.s,i=new st.Group,p=new st.Group;t.scene.add(i),t.casters.add(p);let f={...t.uniforms,uFeet:Ut(new st.Vector2),uSole:Ut(Array.from({length:4},()=>new st.Vector3(10,10,10))),uBar:Ut(new st.Vector4),uLifts:Ut(new st.Vector4(0,0,0,0)),uKnife:Ut(new st.Vector2),uCord:Ut(Array.from({length:19},()=>new st.Vector3(50,50,50))),uMuzzle:Ut(new st.Vector3(50,50,50)),uHeap:Ut(new st.Vector3(50,50,0)),uKnot:Ut(new st.Vector3(50,50,0)),uSit:Ut(new st.Vector3(50,50,0)),uPalm:Ut(new st.Vector3(50,50,0)),uSpill:Ut(Array.from({length:3},()=>new st.Vector2)),uHill:Ut(Array.from({length:3},()=>new st.Vector3(50,50,0))),uBird:Ut(new st.Vector3(50,50,0)),uStill:Ut(0),uZoom:Ut(o?.335:1),uHasMo:Ut(1)},{sx:u,sz:c,tufts:x,parked:d}=g1(r,o,s),a=new Float32Array(u*c*20);for(let Ve=0;Ve<x.length;Ve++){let We=x[Ve];We.row=a.subarray(Ve*20,Ve*20+20),o||(We.wake=We.perch=null),We.sun=-1,We.recorded=!1,We.lighting=0,We.stamp=0;let Qe=.141*(We.c-.5),Le=3.863+We.c*.768;We.near2=(2.574-Qe)**2,We.mid2=(2.381-Qe)**2,We.limit2=(Le+.113)**2,We.far2=(Le-.113)**2,We.omit=(We.k*461.22+We.c*1.4)%1}let n=u*c,l=en(n,!1,!o),w=en(n),b=en(n),h=en(n),m=en(n*2,!0),v=en(n),k=en(n),N=en(Math.min(816,n)),P=[l,w,b,h,m,v,k,N],z=new Int16Array(6400),y=new Int16Array(n),O=new Uint8Array(n),U=new WeakMap,g=new Set;function C(){for(let Ve of g)Ve.press=Ve.pushX=Ve.pushZ=0;if(g.clear(),!o){if(r.time<2.29)for(let{q:Ve,pinch:We,x:Qe,z:Le}of d){let Ge=1-S(.046+.246*Ve.k,1.306+.96*Ve.c,r.time);Ve.press=We*Ge,Ve.pushX=Qe*Ge,Ve.pushZ=Le*Ge,Ve.recorded=!1,g.add(Ve)}for(let Ve of r.daisies){let We=Ds(Ve,e,r);We>.001&&R(Ve,Ve.x,Ve.z,.142,.34,.34,.077,We)}for(let Ve=0;Ve<dt.flowers.length;Ve++){let We=dt.flowers[Ve],Qe=dt.down[Ve],Le=Qe<0?1:1-S(0,.207,e.clock-Qe);if(Le>.001){let Ge=1-S(.4,.42,We[2]);R(We,We[0],We[1],we(.049+.079*We[3],.072,Ge),we(.127+.102*We[3],.117,Ge),We[2]-.119+.026*Ge,.038,Le)}}}}function R(Ve,We,Qe,Le,Ge,Xe,_e,et){let at=U.get(Ve);if(!at){at=[];for(let rt of x){let ft=rt.x-We,ht=rt.z-Qe;if(ft*ft+ht*ht>.43)continue;let it=ft+rt.dx,vt=ht+rt.dz,zt=Te(He(it,vt),He(ft+.55*rt.dx,ht+.55*rt.dz),He(ft,ht));if(zt>=Ge)continue;let yt=_e/(.017+He(ft,ht));at.push({q:rt,rx:ft*yt,rz:ht*yt,w:1-S(Le,Ge,zt)})}U.set(Ve,at)}for(let{q:rt,rx:ft,rz:ht,w:it}of at){let vt=it*et;rt.press=me(rt.press,vt*me(0,1-(Xe+rt.k*.018)/rt.h)),rt.pushX+=ft*vt,rt.pushZ+=ht*vt,rt.recorded=!1,g.add(rt)}}let X=$r(x,u,c),L=oi(x,u,c),H=ni(t,i,p,e,r,o),V=Hr(t,r,f,o);i.add(V.group);let J=_r(t,e,f,i,o?null:x,X);function Y(Ve,We,Qe,Le,Ge=!1){let Xe=Ge&&!o?Jr():jo(Qe);We.add(Xe);let _e=jn(f,Le,Ge,Ge&&!o),et=Qe.hairs?new st.LineSegments(Xe,_e):new st.Mesh(Xe,_e);return Qe.hairs&&(et.renderOrder=4),et.frustumCulled=!1,Ve.add(et),et}let G=Y(p,l,{coarse:!0},{FAR:1},!0),se=Y(i,h,{coarse:!0},{FAR:1}),ce=Y(i,b,{coarse:!0,middle:!0},{FAR:1,MID:1}),F=Y(i,k,{hairs:!0,inPlay:!0,middle:!0,light:e.phone},{FAR:1,MID:1,HAIR:1}),ae=Y(i,w,{inPlay:!o,light:e.phone},{}),B=Y(i,v,{coarse:!0,veil:!0},{VEIL:1});B.renderOrder=3;let le=Y(i,v,{hairs:!0,inPlay:!o,light:e.phone},{HAIR:1}),be;function ne(){let Ve=jo({inPlay:!0,hairs:!0,down:!0});N.add(Ve),be=new st.LineSegments(Ve,le.material),be.renderOrder=le.renderOrder,be.frustumCulled=!1,i.add(be)}let E=Y(i,m,{tips:!0},{TIP:1}),I=Y(i,m,{tips:!0,hairs:!0},{TIP:1,HAIR:1});Y(p,m,{tips:!0},{TIP:1},!0);let{attributes:D,parameters:ee}=V.surface.geometry,{widthSegments:_,heightSegments:te,width:ye,height:ke}=ee,ge=new Uint8Array(D.position.count);for(let Ve=0;Ve<ge.length;Ve++)ge[Ve]=Qt(127+D.position.getY(Ve)*1e5);let Oe=new st.DataTexture(ge,_+1,te+1,st.RedFormat);Oe.needsUpdate=!0,f.uNapRise=Ut(Oe),f.uBed=Ut(new st.Vector2(ye,ke));let Ze=new st.InstancedBufferGeometry().copy(new st.PlaneGeometry(5,5,5,5));m.add(Ze);let xe=new st.Mesh(Ze,new st.ShaderMaterial({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));if(xe.frustumCulled=!1,xe.renderOrder=2,i.add(xe),!o){let Ve=new st.InstancedBufferGeometry().copy(new st.PlaneGeometry(1,1));l.add(Ve);let We=new st.Mesh(Ve,new st.ShaderMaterial({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`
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
      `}));We.frustumCulled=!1,We.renderOrder=2,i.add(We)}let j=new st.Frustum,Z=new st.Matrix4,q=new Float64Array(18),T=new Set,de=0,ue=!0,W=!0,Q=1,oe=new Array(r.cols*r.rows),A=[];for(let Ve of x)(oe[Ve.id]??=[]).push(Ve);function re(Ve){if(oe[Ve])for(let We of oe[Ve])A.push(We)}let ve=(Ve,We)=>Ve.slot-We.slot;function he(Ve){A.length=0,V.refresh(Ve,re,!!e.curtain),A.sort(ve);for(let We of T)pe(We.x,We.z)||(We.until=Ve,T.delete(We));for(let We of Ve<de?x:A)if(We.cut>Ve&&r.mask[We.id*4])if(We.cut=Ve,We.recorded=!1,e.curtain&&We.k<.053&&He(We.x-r.deck.x,We.z-r.deck.z)>.54&&He(We.x-r.x,We.z-r.z)>.4&&J.emit(We.x,We.h*.84,We.z,.73*K(We.roll),.63+1.17*We.c,.44+.67*$(We.roll),We.roll,We.c,We.r*.84,.68+.83*(.5+.5*K(37*We.c))),o||L.expose(We,Ve),pe(We.x,We.z)){if(!o){let Qe=We.x-r.deck.x,Le=We.z-r.deck.z,Ge=.633/me(.23,He(Qe,Le));We.shear={x:We.dx*1.3+Ge*(Le-.447*Qe),z:We.dz*1.3-Ge*(Qe+.447*Le)}}We.until=1e6,T.add(We)}else We.until=-1e6;dt.step(Ve),ue=!1,de=Ve}function fe(){T.clear();for(let Ve of x)Ve.cut=1e6,Ve.until=-1e6,Ve.shear=null,Ve.recorded=!1,Ve.sun=-1;for(let Ve of P)Ve.start(!0);L.reset(),X.reset(),dt.reset(),J.reset(),V.reset(),ue=!0,de=0,o&&Se()}function M(Ve,We=r){o||((e.area>0||e.end>=0&&e.end<1.32)&&(ue=!0),L.work.size&&L.update(e.clock),ue&&he(e.clock),X.step(e,We.angle,Ve),J.step(Ve,We))}function pe(Ve,We){return o?ze(Ve)>.986||ze(We)>.986?!1:!r.isCut(Ve+.082,We)||!r.isCut(Ve-.082,We)||!r.isCut(Ve,We+.082)||!r.isCut(Ve,We-.082):!r.isCut(Ve+.074,We)||!r.isCut(Ve-.074,We)||!r.isCut(Ve,We+.074)||!r.isCut(Ve,We-.074)}function Se(Ve=0){r.mask.fill(0);let We=(Le,Ge)=>Ve;for(let Le=0,Ge=0;Le<r.mask.length;Le+=4,Ge++){let Xe=(Ge%r.cols+.5)*.04-Ht,_e=(Be(Ge/r.cols)+.5)*.04-Rt;Xe>=We(Xe,_e)||(r.mask[Le]=255,r.mask[Le+2]=128,r.mask[Le+3]=Xe<-.4&&Xe>-.76?0:255)}he(-16);let Qe=[[-.222,.274,.467,.208,1.434],[-.131,.427,.73,.373,1.186],[-.129,.211,-.478,.613,1.019],[-.12,.092,-.346,.219,1.145],[-.115,-.267,.861,.42,1.054],[-.148,-.069,-.282,.196,.802],[-.119,-.42,.865,.521,.631],[-.105,.287,.774,.431,.431]];for(let[Le,Ge,Xe,_e,et]of Qe)J.emit(Le,.01876,Ge,0,0,0,Xe,_e,.0171,et,!0)}let qe=new Int16Array(n),Ke=new Int16Array(n),Me=new Int16Array(n),Fe=0,Ne=0;function Pe(Ve){Fe=Ne=0;let We=0;for(let Qe=0;Qe<x.length;Qe++){let Le=x[Qe],Ge=Le.sun>=0,Xe=Le.cut,_e=Q>=1||Le.perch||Le.omit<=Q,et=_e&&Ve<Xe+.08,at=Ve<Le.until+.08;Me[We]=et?Qe:~Qe,(et?o||!Le.recorded||!Ge:Ge)&&We++,qe[Fe]=Qe,et&&Fe++,Ke[Ne]=Qe,_e&&at&&Xe<=Ve&&Ne++}return We}function De(Ve){for(let We=0;We<Ve;We++){let Qe=Me[We];if(Qe<0){l.drop(x[~Qe]);continue}let Le=x[Qe];o&&(Le.row=a.subarray(Qe*20,Qe*20+20),Le.recorded=!1),b1(Le),o?l.put(Le):l.keep(Le)}}function Ee(Ve,We,Qe){for(let Le=0;Le<Ne;Le++){let Ge=x[Ke[Le]],{x:Xe,z:_e}=Ge,et=Ve-Xe,at=We-_e;if((et*et+at*at)*Qe>=13.1044||q[0]*Xe+q[1]*_e<q[2]||q[3]*Xe+q[4]*_e<q[5]||q[6]*Xe+q[7]*_e<q[8]||q[9]*Xe+q[10]*_e<q[11]||q[12]*Xe+q[13]*_e<q[14]||q[15]*Xe+q[16]*_e<q[17])continue;m.put(Ge);let rt=Xe+.037*K(Ge.roll),ft=_e+.041*$(Ge.roll);Ge.k>(o?.729:.867)&&r.isCut(rt,ft)&&m.put(Ge,rt,ft)}}function Re(Ve,We,Qe=!0){f.uClock.value=We;let Le=Ve.position,Ge=me(0,ze(Le.x)-Ht,ze(Le.z)-Rt),Xe=S(1.9,3.47,Ge);if(f.uZoom.value=o?.335:e.phone?we(.955,.605,Xe):we(we(.811,.92,sn(e)),.598,Xe),f.uStill.value=e.reduced?1:0,f.uHasMo.value=Qe?1:0,f.uKnife.value.set(r.width()*.5,X.air),!o&&e.end<2&&e.axles?f.uLifts.value.fromArray(e.axles):f.uLifts.value.setScalar(0),Qe){let it=o?r:e.stance||r;f.uFeet.value.set(it.x,it.z),f.uBar.value.set(it.x+K(it.angle),it.z+$(it.angle),K(it.angle),$(it.angle))}else f.uFeet.value.set(16,16),f.uBar.value.set(16,16,1,0);for(let it=0;it<4;it++){let vt=f.uSole.value[it];Qe&&e.soles?vt.copy(e.soles[it]):vt.set(10,10,10)}ue&&he(We),We-de>.052&&(V.refresh(We),de=We),j.setFromProjectionMatrix(Z.multiplyMatrices(Ve.projectionMatrix,Ve.matrixWorldInverse));for(let it of P)it.start();C();let _e=0;for(let it of j.planes)q[_e++]=it.normal.x,q[_e++]=it.normal.z,q[_e++]=-.37-it.constant-.15*it.normal.y;let et=Le.x,at=Le.z,rt=f.uZoom.value**2,ft=o||e.detail>=2?0:(Ve.projectionMatrix.elements[5]/.062)**2;z.fill(-1);let ht=0;De(Pe(We)),Ee(et,at,rt);for(let it=0;it<Fe;it++){let vt=qe[it],zt=x[vt],{x:yt,z:ao}=zt,Lo=et-yt,Bt=at-ao,ro=(Lo*Lo+Bt*Bt)*rt;if(q[0]*yt+q[1]*ao<q[2]||q[3]*yt+q[4]*ao<q[5]||q[6]*yt+q[7]*ao<q[8]||q[9]*yt+q[10]*ao<q[11]||q[12]*yt+q[13]*ao<q[14]||q[15]*yt+q[16]*ao<q[17])continue;let fo=0;if(ro<zt.near2){fo=1,v.put(zt);let bo=Le.y-zt.h*.746;Lo*Lo+Bt*Bt+bo*bo<ft*zt.r*zt.r&&N.count<816&&(be||ne(),N.put(zt))}ro>zt.mid2&&(ro<zt.limit2&&(fo|=2,k.put(zt)),ro>zt.far2&&(fo|=4)),O[vt]=fo;let ho=Te(6399,ro*24|0);y[vt]=z[ho],z[ho]=vt,ho>ht&&(ht=ho)}for(let it=0;it<=ht;it++)for(let vt=z[it];vt!==-1;vt=y[vt]){let zt=O[vt],yt=x[vt];zt&1&&w.put(yt),zt&2&&b.put(yt),zt&4&&h.put(yt)}for(let it of P)it.finish();be&&(be.visible=N.count>0),V.pressure(We),V.wisps(Ve,j),dt.show(Ve,We,j,f.uMuzzle.value),J.sync(j,Ve)}function Ue(Ve){i.visible=p.visible=Ve}function lt(Ve=1){Q=Ve}let dt=await H;return fe(),{group:i,cast:p,s:r,tufts:x,tuft:N,near:w,middle:b,far:h,lip:m,all:l,show:Re,step:M,reset:fe,visible:Ue,swatch:Se,refresh:he,sunlight:L,brush:X,snippets:J,flowers:dt,floorCloth:V,uniforms:f,amount:lt}}import*as Do from"../vendor/three.module.min.js";var Ka=je(.129,.002,-1.703);var fu=je(0,1,0);var pu=`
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
  }`;import*as ds from"../vendor/three.module.min.js";var At={chest:1,rump:2,head:3,eyes:4,closed:5,chin:6,nose:7,ears:[8,9],whiskers:[10,11],tail:26},ii=[0,.234,.121];var li=[0,.149,.075],ci=[0,.136,-.098],Hs=[0,.163,-.173],Wa=.278,On=15,La=[[.055,.146,.08],[.059,.091,.065],[.057,.034,.103]],Ta=[[.059,.133,-.107],[.067,.081,-.142],[.064,.034,-.123]],Cn=(t,e)=>(e?12:18)+(t>0?3:0);var ui=[[-16.9,10.5,60.1],[-39.2,10.5,53.9],[-53.6,10.5,35.7],[-70.1,10.5,19.4],[-58,10.5,-.4],[-36,10.5,6.8],[-17.4,20.7,16],[-10.2,40.2,26.3],[-14.2,56.5,10.3],[-11.8,45,-9.7],[-19.9,29.9,-25.3],[-22.5,10.5,-13],[-4.1,10.5,1.1],[10.5,10.5,19],[30.1,22.8,19.4],[51.2,29.6,12.5],[47.8,36.2,-9.4],[30.6,51.7,-7.7],[23.1,49,14],[6.6,32.9,11.9],[4,29,-10.8],[3.2,10.7,-25],[4.3,20.3,-46.1],[-1.6,42.4,-42.2],[-16.3,57.9,-33.2],[-31.6,56.6,-15.9],[-37.1,43.4,2.3],[-40.9,33.1,22.8],[-27.7,20.1,36.7],[-6.1,12.4,40],[16.9,10.5,41.8],[39.6,10.5,36.8],[58.8,10.5,24],[72,10.5,4.9],[65,12.1,-17.1],[48,17,-32.1],[25.4,16.8,-27.1],[24.9,10.5,-4.8],[47.2,10.5,1.2]];var fi=38,Iu=.9/fi;var Au=je();var q1=([t,e,o])=>je(1.506+(.875*t-.484*o)*.001,e*.001,2.767+(.484*t+.875*o)*.001);var z1=q1(ui[fi]);import*as pi from"../vendor/three.module.min.js";var di=[-1,1],k1=je(0,0,-1),S1=xt(ii),K1=[[0,0,0],[.004,.033,-.04],[.018,.088,-.077],[.036,.145,-.074],[.073,.188,-.045],[.106,.171,-.027],[.115,.132,-.019]].map(t=>je(...t)),W1=[[0,0,0],[-.032,-.035,-.037],[-.091,-.059,-.044],[-.139,-.063,-.011],[-.172,-.052,.036],[-.178,.003,.072],[-.177,.05,.085]].map(t=>je(...t)),L1=[[0,0,0],[-.043,-.008,-.028],[-.098,.003,-.028],[-.15,.021,-.004],[-.197,.061,.031],[-.227,.11,.054],[-.225,.164,.077]].map(t=>je(...t)),T1=[[0,0,0],[-.004,.03,-.043],[-.017,.065,-.072],[-.019,.112,-.081],[-.012,.151,-.054],[.015,.158,-.014],[.032,.14,.026]].map(t=>je(...t)),Z1=[[0,0,0],[-.003,.052,-.049],[.003,.09,-.076],[.018,.133,-.087],[.029,.179,-.065],[.055,.211,-.016],[.061,.218,.039]].map(t=>je(...t)),V1=[[0,0,0],[.007,.049,-.017],[.012,.098,-.024],[.013,.15,-.013],[.037,.181,.036],[.067,.171,.085],[.096,.126,.122]].map(t=>je(...t)),j1=[[0,0,0],[.007,.052,.012],[.028,.098,.041],[.07,.132,.073],[.114,.12,.104],[.149,.067,.121],[.162,.013,.135]].map(t=>je(...t)),O1=[[0,0,0],[.033,.021,.039],[.066,.034,.088],[.095,.031,.139],[.095,.001,.191],[.063,-.04,.226],[.013,-.084,.235]].map(t=>je(...t)),C1=[[0,0,0],[.019,-.027,.042],[.023,-.064,.096],[.004,-.094,.137],[-.045,-.107,.157],[-.104,-.11,.162],[-.164,-.113,.146]].map(t=>je(...t));function M1(t,e,o){let{sit:s,stretch:r,bow:i,curl:p,time:f,twitch:u,trail:c,air:x,fan:d}=o,a=K1.map(m=>m.clone());for(let m=0;m<a.length;m++){let v=a[m],k=m/(a.length-1);v.lerp(W1[m],we(s,o.tailSit??s,k)).lerp(T1[m],r).lerp(Z1[m],i),o.tip&&v.lerp(L1[m],o.tip),v.x+=(K(3.36*f-2*k)*.035+d*.069+c*.063)*k*k,v.y+=k*((.009+.018*x)*K(f*5.1-3*k)+.043*u*k),v.z-=me(0,k-.4)*.032*x,v.y+=.012*K(f*6.17-4.205*k)*x*k,v.y-=x*.022*u*k*k;let N=o.arch||0;v.y+=N*(.021*k-.196*(k-.5)**2*me(0,2*k-1)),v.z+=N*(.281*me(0,k-.79)**2-.02*K(k*Ce)),v.x*=1-.306*x*k,v.z+=i*k*k*(.063*K(8.29*f-2.8*k)-.047*o.pull),p>0&&(v.lerp(V1[m],S(.041,.287,p)),v.lerp(j1[m],S(.287,.464,p)),v.lerp(O1[m],S(.464,.721,p)),v.lerp(C1[m],S(.721,.989,p)),v.y+=S(.597,.961,p)*S(.381,.809,k)*(.1355-e.y),v.y+=u*p*S(.65,.99,k)*.019),v.add(e)}let n=new pi.CatmullRomCurve3(a);n.arcLengthDivisions=48;let l=$e(),w=k1.clone(),b=$e(),h=je();for(let m=0;m<=On;m++){let v=m/On,k=n.getPointAt(v),N=n.getTangentAt(v);b.setFromUnitVectors(w,N),l.premultiply(b),w.copy(N),h.fromArray(Hs),h.z-=v*Wa,t[At.tail+m].copy(mt(h,k,l))}}function Za(t,e={}){let o=t.bones,s={sit:0,stretch:0,bow:0,curl:0,press:0,time:0,tilt:0,nod:0,look:0,ears:0,left:0,right:0,blink:!1,twitch:0,trail:0,fan:0,air:0,inhale:0,step:0,walk:0,pull:0,reach:0,fold:0,rake:0,trailLeg:0,...e},{sit:r,stretch:i,bow:p,curl:f,press:u,time:c,tilt:x,nod:d,look:a,blink:n,inhale:l,step:w,walk:b,pull:h,reach:m,fold:v,rake:k,trailLeg:N}=s,P=s.chase||0,z=s.arch||0,y=je(0,.149+.006*l,.075),O=je(0,.136,-.098),U=je(0,.234+.006*l,.121),g=(Y,G,se)=>Y.lerp(je(...G),se);g(y,[0,.143+.006*l,.037],r),g(O,[0,.101,-.034],r),g(U,[0,.243+.005*l,.074],r),g(y,[0,.143,.079],i),g(O,[0,.128,-.105],i),g(U,[0,.196,.148],i),g(y,[0,.093+.011*h,.092],p),g(O,[0,.174-.026*h,-.095],p),g(U,[0,.131+.026*h,.161-.013*h],p),g(y,[-.019,.094+.0058*l,.021],f),g(O,[.087,.11+.0047*l,-.022],f),g(U,[-.126,.119+.0022*l,.093],f),O.z-=.019*P,O.y+=.011*P,y.z+=.013*P,U.y+=.013*P,U.z+=.018*P,O.z+=.016*z,O.y-=.032*z,y.y+=.023*z,U.y+=.026*z,U.z-=.002*z;let C=b*(.009-.008*$(w*2));y.y+=C-.058*u,O.y+=.008*b-.042*u-.028*v+.043*N,U.y+=C+m*.013-.075*u,U.z+=.022*u,U.y+=.0152*Je(.456,.704,.82,.987,f);let R=$e(-.136*z-.418*r+.203*p+.094*u,-.741*f,0),X=$e(-.181*z-.269*r+.04*i,-1.526*f,.234*f);o[At.chest].copy(mt(xt(li),y,R,je(1+.043*l+.134*f+.062*i+.051*p-.087*z,1-.067*f+.021*l+.128*i+.043*p-.145*z,1))),o[At.rump].copy(mt(xt(ci),O,X,je(1+.034*l+.19*f+.078*i-.087*z,1-.116*r-.118*f+.03*l+.106*i-.105*z,1)));let L=o[At.head],H=d+.349*p+.191*u+.026*f+.062*i,V=$e(H,a+.321*f,x+.388*f-.02*r);L.copy(mt(S1,U,V,je(1-.041*f,1-.041*f,1-.041*f)));for(let Y=At.eyes;Y<At.tail&&Y<12;Y++)o[Y].copy(L);o[n||f>.702?At.eyes:At.closed].copy(Nt),o[At.chin].multiply(Dt(je(0,.203,.191),$e(.221*h))),o[At.nose].multiply(Dt(je(0,.22,.19),$e(.04*K(c*11.21)+.054*h)));for(let[Y,G]of di.entries()){let se=s.ears+(G<0?s.left:s.right);o[At.ears[Y]].multiply(Dt(je(G*.076,.277,.139),$e(.318*se-.343*u,G*(.337*se+.129*p),-G*(se*.367+.216*i+.286*f))));let ce=S(-.311,-.699,H)*r;o[At.whiskers[Y]].multiply(Dt(je(.031*G,.202,.197),$e(.135*h+.239*ce,G*(.06*K(10.9*c+G)+.264*i+.223*ce),-G*(.104*h+.17*ce))));for(let F of[!0,!1]){let ae=Cn(G,F),[B,le,be]=(F?La:Ta).map(Q=>xt(Q,G)),ne=B.clone().applyMatrix4(o[F?At.chest:At.rump]);F&&(ne.z+=.021*i);let E=w+(F?0:Ce*.804)+(G>0?Ce:0),I=K(E),D=me(0,-$(E)),ee=be.clone();ee.z+=b*I*.067,ee.y+=b*D*D*.039,g(ee,F?[.036*G,.034,.108]:[.078*G,.031,-.023],r),g(ee,F?[.053*G,.069-G*.011,.21+.012*G]:[.056*G,.046-G*.011,-.218+.012*G],i),g(ee,F?[.064*G,.034,.202+.012*G]:[.085*G,.034,-.127-.014*G],p),g(ee,F?[-.087+G*.025,.034,.125-.007*G]:[.051+.02*G,.035,.016+.038*G],f),ee.z+=u*(F?.023:.051)+v*.063,F?(ee.y-=.043*k,ee.z+=.012*k):(ee.y+=.042*N-.014*i+-.011*G*N,ee.z-=.011*N+.012*i*(.5+.5*N)),F&&(ee.y+=.033*m*(1-p),ee.z+=.016*m),ee.z+=P*(F?.034+.011*G:-.047-.004*G),ee.y+=P*(F?.016-.004*G:.007+.009*G);let _=G*(s.lead||1);ee.z+=z*(F?.039*_-.023*G:.005+.037*_-.008*G),ee.y+=z*(F?.019*_+.015*G-.015:.012*_+.002*G-.041),ee.x+=z*G*(F?.0061:.0038);let te=s.prints?.[ae];te&&ee.lerp(te.p,te.weight??1);let ye=F?.204*S(.624,.961,f):0;ee.y-=.034*ye;let ke=ee.clone().sub(ne),ge=1-(te?.weight??(te?1:0)),Oe=.163+.034*P;if(ke.length()>Oe&&ge>0){let Q=ke.length();ee.addScaledVector(ke,(Oe/Q-1)*ge)}let Ze=ee.clone().sub(ne),xe=Ze.length();Ze.normalize();let j=je(G*(.244+.347*f),0,F?-1:(r+f-.34)*2.354);j.addScaledVector(Ze,-j.dot(Ze)).normalize();let Z=ne.clone().lerp(ee,.489),q=ie(Math.sqrt(me(1e-6,.068*.068-.25*xe*xe)),.009,.053);if(Z.addScaledVector(j,q),!F){let Q=ne.clone().lerp(Z,.417),oe=B.clone().lerp(le,.52);g(Q,[.066*G,.078,-.012],r),g(Q,[.074*G,.121,-.108],p),g(Q,[.067+.009*G,.082,.04+.044*G],f),g(Z,[.078*G,.058,-.052],r),g(Z,[.064-.018*G,.064,.034*G-.021],f),o[G<0?42:43].copy(mt(oe,Q,$e(.11*i-.13*p-.091*r,-1.25*f,.345*f)))}o[ae].copy(Zo(B,le,ne,Z)),o[ae+1].copy(Zo(le,be,Z,ee));let T=(F?.118-.094*G:2.315)*i+(F?.835*k:.141*N)+D*b*.42,de=te?we(T,te.angle,te.weight??1):T,ue=te?.yaw!=null?we(-.445*f+.099*G,te.yaw,te.weight??1):-.445*f+.099*G,W=1+P*.117+z*.052;o[ae+2].copy(mt(be,ee,$e(de,ue,0),je(W,W*(1-ye),W)))}}let J=xt(Hs);return J.y+=.007*z,M1(o,J.applyMatrix4(o[At.rump]),s),L}function Va(t){return je(0,.202,.2134).applyMatrix4(t.bones[At.head]).applyMatrix4(t.root.matrixWorld)}function Ys(t,e=1){let o=Je(-.062,.243,.678,1.21,t);return{stretch:o,air:Je(-.034,.24,.74,1.117,t),press:.698*Je(-.46,-.224,-.14,.052,t)+.663*Je(.93,1.087,1.124,1.411,t),reach:Je(-.123,.175,.536,.865,t),trailLeg:Je(-.006,.18,.276,.518,t)+.824*Je(.699,1,1.048,1.204,t),rake:.533*Je(.562,.84,.943,1.06,t),fold:.688*Je(.481,.779,.846,1.116,t),nod:-.14+.271*K(Ce*t-.981),tilt:.075*e,ears:-.27*o+.427*Je(.876,1.088,1.14,1.34,t),twitch:.679*K(5.18*t-1.1),fan:.36*e,blink:t>1.002&&t<1.145}}function ja(t,e){let o=e.uniforms.uPads.value,s=0,r=e.uniforms.uBrush?.value;if(r)for(let[i,p]of r.entries()){let f=i?On-1:On-5;p.fromArray(Hs),p.z-=Wa*f/On,p.applyMatrix4(t.bones[At.tail+f]).applyMatrix4(t.root.matrixWorld)}for(let i of[!0,!1])for(let p of di){let f=o[s++].fromArray((i?La:Ta)[2]);f.x*=p,f.applyMatrix4(t.bones[Cn(p,i)+2]).applyMatrix4(t.root.matrixWorld)}}var N1=8+2/12,b2=je(1.731,.002,2.63);import*as ms from"../vendor/three.module.min.js";var _2=je(0,1,0),$2=je(),ef=je(0,.491,0),G1=je(1.614,0,2.284);var tf=je(2.2375,0,2.238),of=je(-.377,.003,.026);function mi(t){let e={},o=ut(565433),s,r,i,p,f,u,c,x,d=!0,a=!0,n=!1,l=0,w=0,b=-4,h=0,m=.08,v=0,k=0,N=new Set,P,z,y,O=!1;async function U(){R.missing=!1;try{if(P=await new Promise((_,te)=>{let ye=ke=>{ke?.preventDefault(),y?.terminate(),y=null,import("./effects.js?v=160889181b7").then(ge=>ge.makeFoley()).then(_,te)};try{y=new Worker(new URL("./effects.js?v=160889181b7",import.meta.url),{type:"module"}),y.onmessage=({data:ke})=>{_(ke),y.terminate(),y=null},y.onerror=y.onmessageerror=ye}catch{ye()}}),s&&!n&&f)C();else if(Y&&!n)try{z=g(Y),P=null}catch{}}catch{P=null,R.missing=!0}}function g(_){let te={},ye=ke=>{let ge=Array.isArray(ke)?ke:[ke],Oe=_.createBuffer(ge.length,ge[0].length,32e3);return ge.forEach((Ze,xe)=>Oe.copyToChannel(Ze,xe)),Oe};for(let[ke,ge]of Object.entries(P))te[ke]=ke==="snips"?ge.map(ye):ye(ge);return te}function C(){Object.assign(e,z||g(s)),z=null,f.buffer=e.motor,f.loop=!0,f.connect(u),f.start(),P=null}let R={created:!1,plays:{},speed:0,quiet:!0,errors:[],missing:!1};U();let X={felt:.029,brick:.032,pop:.092,bump:.124,purr:.077,sing:.029,jump:.029,cut:.051,pickup:.158,pull:.044,tug:.043,huff:.067,sweep:.093,tea:.274,close:.05};function L(_,te=1){let ye=s.createGain();return ye.gain.value=te,ye.connect(_),ye}function H(_=2){let te=s.createBiquadFilter();return te.channelCount=_,te.channelCountMode="explicit",te}function V(_,te,ye=.67,ke=2){let ge=H(ke);return ge.type="lowpass",ge.Q.value=ye,ge.frequency.value=te,ge.connect(_),ge}let J=window.AudioContext||window.webkitAudioContext,Y,G=0;if(t.sound&&J)try{Y=new J({latencyHint:"interactive"}),Y.state==="running"&&Y.suspend().catch(()=>{})}catch{}function se(){if(!J)return;s=Y||new J({latencyHint:"interactive"}),Y=null,R.created=!0,r=s.createGain(),r.gain.value=0,r.connect(s.destination);let _=V(r,7904),te=H();te.type="highpass",te.frequency.value=39,te.Q.value=.61,te.connect(_),i=L(te,1.089);let ye=s.createDelay(.21);ye.delayTime.value=.068,ye.connect(V(L(i,.244),3187));let ke=s.createDelay(.21);ke.delayTime.value=.108,ke.connect(V(L(i,.122),1633)),x=L(ye,.721),x.connect(ke),p=L(i),p.connect(x),c=V(i,287,.81,1),u=L(c,0),f=s.createBufferSource(),(z||P)&&C()}async function ce(){let _=s||Y;if(!_||R.missing||n||!t.sound||t.stopped||t.arrival<0)return;let te=++G;try{if(_.state!=="running"&&await _.resume(),te!==G||_.state!=="running"||n)return;if(t.arrival<0||t.stopped||!t.sound){_===Y&&await _.suspend();return}F(!0)}catch{}}function F(_=!1){if(++G,!(!t.sound||t.stopped||n)){if(!_&&R.missing&&!O&&(O=!0,U()),!s)try{se()}catch{R.errors.push("init"),n=!0;return}d=!1,ae(!1)}}function ae(_){a=!!(_||d||!t.sound||t.stopped),R.quiet=a,!(!s||n)&&(clearTimeout(l),a?(r.gain.cancelScheduledValues(s.currentTime),r.gain.setTargetAtTime(0,s.currentTime,.006),l=setTimeout(()=>{a&&s.state==="running"&&s.suspend().catch(()=>{})},42)):(s.state!=="running"&&s.resume().catch(()=>{}),r.gain.setTargetAtTime(.947,s.currentTime,.017)))}function B(_,te){let ke=t.lens.camera.matrixWorld.elements,ge=_-ke[12],Oe=te-ke[14],Ze=He(ge,Oe);return[ie((ge*ke[0]+Oe*ke[2])/me(.42,Ze)*.987,-.823,.823),1-.726*S(1.281,7.664,Ze)]}function le(_,te,ye,ke=1,ge=0,Oe=0){if(a||!s||n||!e.motor)return;let Ze=_==="cut"?e.snips[k++*5%e.snips.length]:e[_];if(!Ze)return;let[xe,j]=te==null?[0,1]:B(te,ye),Z=ke*j*X[_];if(Z<1e-4)return;let q=s.createBufferSource();q.buffer=Ze,q.playbackRate.value=ge||o(.923,1.086);let T=L(p,Z);if(s.createStereoPanner){let de=s.createStereoPanner();de.pan.value=ie(xe+(_==="cut"?o(-.286,.276):0),-.96,.96),q.connect(de),de.connect(T)}else q.connect(T);q.start(s.currentTime+Oe),N.add(q),q.onended=()=>{N.delete(q),q.disconnect(),T.disconnect()},R.plays[_]=(R.plays[_]||0)+1}function be(){if(!(!s||n)){for(let _ of N)try{_.stop()}catch{}N.clear(),u.gain.cancelScheduledValues(s.currentTime),u.gain.setTargetAtTime(0,s.currentTime,.015),p.gain.setTargetAtTime(0,s.currentTime,.003),p.gain.setTargetAtTime(1,s.currentTime+.029,.006)}}function ne(){be(),w=v=k=0,b=-4,m=.08,h=0,R.speed=0,R.plays={}}function E(_){if(a||!s||n||!e.motor)return;let{s:te,area:ye,end:ke}=t,ge=ke<0&&te.phase==="mowing",Oe=ie(ze(te.v)/1.4),Ze=ye>0?ie(ye/me(.001,te.width()*_)):0,xe=s.currentTime,j=ge?60+35*Oe-1.781*Ze+.869*K(xe*7.1)+.536*K(xe*11.939):44;if(R.speed=j,t.clock-v>.023||v===0){f.playbackRate.setTargetAtTime(j/64,xe,ge?.091:.17),c.frequency.setTargetAtTime(331+Oe*168-62*Ze,xe,.077);let Z=ge?(.056+.011*Ze+.013*Oe)*(t.first?1.064:1):0;u.gain.setTargetAtTime(Z,xe,ge?.037:.133),v=t.clock}if(ge&&ye>0&&(h+=ye,t.clock-b>m||h>.216)){let q=ie(h/.105);le("cut",te.deck.x,te.deck.z,(.363+.415*Ze+.38*q)*o(.582,1.103),o(1.028,1.298)-.217*q),m=(o()<.692?o(.058,.086):o(.106,.168))*(.924+.215*q)/(Oe*.473+.502),b=t.clock,h=0}te.picked>w&&(w=te.picked,le("pickup",null,null,1,2**((w-1)/6)))}function I(){le("sweep")}function D(){be()}function ee(){++G,y?.terminate(),Y&&Y.close().catch(()=>{}),s&&!n&&(n=!0,clearTimeout(l),s.close().catch(()=>{}))}return typeof window<"u"&&window.addEventListener("pagehide",_=>{_.persisted||ee()}),t.note=le,{wake:F,hush:ae,note:le,step:E,reset:ne,finish:I,jump:D,report:R,close:ee,autoplayIntro:ce,get audible(){return!a&&!n&&!!e.motor&&s?.state==="running"},get context(){return s},get output(){return r},samples:e}}import*as Bs from"../vendor/three.module.min.js";import*as Oo from"../vendor/three.module.min.js";var hi=[[-.29,.051],[-.169,.022],[-.044,.058],[.056,.062],[.111,.034],[.146,.026],[.169,.006],[.214,0]],P1=[[.031,-.115,.041],[.105,-.121,.096],[.17,-.126,.101],[.255,-.104,.069],[.33,-.149,.01],[.362,-.167,-.038],[.394,-.178,-.106],[.412,-.187,-.166]],vi=[.14,.05,.012,.007,.005,0,0,.031,.091,.254,.764,1.02,.431,-.536,-.427,.174,.59,.131,.023,.009,.006];function yi(t,e,o){let s=hi.length,r=new Oo.BufferGeometry,i=[],p=new Oo.BufferAttribute(new Float32Array(s*18),3).setUsage(Oo.DynamicDrawUsage);r.setAttribute("position",p);let f=new Oo.Mesh(r,new Oo.MeshBasicMaterial);f.frustumCulled=!1,f.visible=!1,t.casters.add(f);for(let x=0;x<3;x++)for(let d=0;d<s-1;d++){let a=(x*s+d)*2,n=[a,a+1,a+2,a+2,a+1,a+3];i.push(...n,...n.reverse())}r.setIndex(i);for(let[x,[d,a]]of hi.entries())p.setXYZ(2*x,d,.022,a),p.setXYZ(2*x+1,d,.022,-a);let u=-100;function c(){let x=o.cross;if(f.visible=x>=-1.93&&x<1.776&&!e.reduced&&e.end<0,!f.visible)return;let d=Be((x+1.029)*12),a=n=>vi[Te(vi.length-1,me(n,0))];if(u!==d){let n=2*s;for(let l of[-1,1]){let w=a(d)+.14*l;for(let[b,h,m]of P1){let v=.62*(a(d-1)-a(d))*me(0,b-.19),k=K(w)*b+v,N=$(w)*b*l;p.setXYZ(n++,h,k,N),p.setXYZ(n++,m,k+.011,N)}}u=d,p.needsUpdate=!0}f.position.set(-8.113+4.018*x,5.383-.042*x+.023*K(6.9*x),10.673-.469*x)}return{flap:f,show:c}}import{Vector3 as Mn}from"../vendor/three.module.min.js";import{Vector3 as X1}from"../vendor/three.module.min.js";var so={x:.973,y:.024,z:8.4,angle:Ce+.12},F1=t=>({x:t.x,z:t.z}),hn=(t,e,o)=>({x:t.x+o*K(e),z:t.z+o*$(e)}),mn=(t,e,o)=>({x:we(t.x,e.x,o),z:we(t.z,e.z,o)}),Oa=(t,e)=>ct(e.x-t.x,e.z-t.z),R1=(t,e)=>He(t.x-e.x,t.z-e.z);function J1(t){let e=so.angle,o=.222,s=hn(so,e,-.121),r=hn(s,e-Ce*.5,-o),i=P=>hn(r,P-Ce*.5,o),p=F1(t),f=i(0),u=Oa(p,f)+ie(Ae(t.yaw-Oa(p,f)),-.343,.343),c=hn(p,u,1.16),x=hn(f,Ce,.851),d=[p];for(let P=1;P<=103;P++){let z=P/103,y=mn(p,c,z),O=mn(c,x,z),U=mn(x,f,z);d.push(mn(mn(y,O,z),mn(O,U,z),z))}let a=d.length-1;for(let P=1;P<=63;P++)d.push(i(e*P/63));let n=d.length-1;for(let P=1;P<=16;P++)d.push(mn(s,so,P/16));let l=0,w=u,b=d.length-1;for(let P=0;P<d.length;P++){let z=d[P],y=d[me(P-1,0)],O=Oa(y,d[Te(P+1,b)]);z.a=w+=Ae(O-w),l+=R1(y,z),z.d=l}let h=d[a].d,m=0,v=0;for(let P=0;P<d.length;P++){let z=d[P],y=d[me(P-1,0)],O=S(h-.552,h+.037,z.d),U=we(1.295,.601,O)*(.327+.673*S(0,.263,l-z.d));m+=(z.d-y.d)/U,v+=(z.d-y.d)/we(.381,.237,O),z.t=m,z.step=v,z.curve=O}let k=(Math.round(v-.274)+.274)/v;for(let P of d)P.step*=k;v*=k;function N(P,z){let y=0,O=b;for(;O-y>1;){let X=O+y>>1;d[X][z]>P?O=X:y=X}let U=d[y],g=d[O],C=ie((P-U[z])/(g[z]-U[z])),R=X=>we(U[X],g[X],C);return{x:R("x"),z:R("z"),step:R("step"),a:R("a"),curve:R("curve")}}return{at:N,time:m,steps:v,turn:d[a].t,out:d[n].t}}function xi(t,e,o){let s=Cn(e,o),r=(o?e>0:e<0)?.5:0,i={p:new X1,angle:0,yaw:0,weight:0},p=[];for(let u=-1;u<=Math.ceil(t.steps)+2;u++){let c=u+r,x=t.at(c,"step"),d=c>=t.steps,a=e*(d?o?.036:.078:o?.053:.062),n=d?o?.108:-.023:o?.089:-.098,l=d?so.angle:x.a,w=hn(hn(d?so:x,l,n),l+Ce*.5,a);p[u+1]={...w,a:l+.099*e,last:d}}function f(u,c,x){let d=Be(x-r),a=p[Te(d+1,p.length-2)],n=p[Te(d+2,p.length-1)],l=a.last?0:ie((x-d-r-.207)/.586),w=(1.29-.866*l)*l*l+.576*l,b=we(a.x,n.x,w)-u.x,h=we(a.z,n.z,w)-u.z,m=K(l*Ce),v=.037*m,k=u.yaw;i.p.set(b*$(k)-h*K(k),so.y-u.y+.034+v,b*K(k)+h*$(k)),i.yaw=Ae(we(a.a,n.a,w)-k),i.angle=m*(.425-.549*l),i.weight=S(0,.244,c),i.down=l===0||l===1}return{pin:i,id:s,touch:f}}function Ca(t){let e=J1(t),o=[-1,1].flatMap(u=>[xi(e,u,!0),xi(e,u,!1)]),s=Object.fromEntries(o.map(u=>[u.id,u.pin])),r=0,i=t.y;function p(u){let c=r+=u,x=e.at(c,"t");t.x=x.x,t.z=x.z,t.yaw=x.a,t.y=we(i,so.y,S(0,.213,c));let d=me(0,c-e.time),a=x.step+d*2.71;for(let n of o)n.touch(t,c,a);t.pace=Ie*a,d>.588&&(t.mode="bench",t.t=0)}function f(){let u=Be(r*12)/12,c=e.at(u,"t"),x=S(e.time-.149,e.time+.366,u),d=K(Ce*S(e.turn-.41,e.out+.08,u)),a=1-S(.017,.267,u),n=K(Ce*S(-.036,.272,u));return{look:.51*d,tilt:-.19*d,trail:-.91*d,nod:-.073+.081*$(2*Ie*c.step)-.161*d+.181*K(Ce*x)+.184*n,ears:-.482*n-.236*x,press:.647*n,fold:.19*a,trailLeg:.61*a,tailSit:S(e.time+.014,e.time+.526,u),fan:K(u*4.26)*.46-.94*d,walk:(1-.53*c.curve)*(1-x)*(1-a),sit:x,step:c.step*Ie,prints:s}}return{advance:p,pose:f,path:e,get time(){return r}}}var Xt=(t,e,o=0)=>({x:t,z:e,y:o}),Pt=(t,e,o,s=0)=>Xt(t.x+o*K(e),t.z+o*$(e),s),tt=(t,e)=>He(t.x-e.x,t.z-e.z),qt=(t,e)=>ct(e.x-t.x,e.z-t.z),Ho=(t,e,o)=>t+ie(Ae(e-t),-o,o),hs=(t,e,o,s)=>(t.x=we(e.x,o.x,s),t.z=we(e.z,o.z,s),t.y=we(e.y,o.y,s),t),oo=(t,e,o)=>{let s=o.x-e.x,r=o.z-e.z,i=ie(((t.x-e.x)*s+(t.z-e.z)*r)/me(1e-5,s*s+r*r));return He(t.x-e.x-s*i,t.z-e.z-r*i)},Us=(t,e,o=1.4)=>tt(t.deck,e)>o&&tt(t,e)>.88,xo=(t,e,o=0)=>!t.isCut(e.x,e.z)&&(!o||!t.isCut(e.x-o,e.z)&&!t.isCut(e.x+o,e.z)&&!t.isCut(e.x,e.z-o)&&!t.isCut(e.x,e.z+o)),Nn=(t,e,o)=>t+Ae(e-t)*o,Gn=t=>Xt(t.x,t.z,t.y),vn=t=>Be(t*12+1e-5)/12,Pn=(t,e)=>Math.max(0,$(qt(t,e)-t.angle)),Yo=Xt(so.x,so.z,so.y),Ma=Xt(-5.058,-1.315,1.459),D1=Xt(-5.058,2.79,1.459);function bi(t){let{s:e}=t,o={},s={},r=[],i=[{},{},{}],p=fr(t,o,i[0]),f=()=>t.lens.camera.aspect<.84,u=()=>bs(t.lens.camera.aspect);function c(){let{index:j,x:Z,z:q,y:T,yaw:de}=u();Object.assign(o,{perch:j,trail:null,x:Z,z:q,y:T-.054,yaw:de})}let x,d,a=0,n=0,l=null,w=0;function b(j,Z,q,T=1){t.note?.(j,Z,q,T)}function h(){x=ut(77843),c(),Object.assign(o,{earliest:t.clock+8.017,late:t.clock+11.72,seek:0,mode:"hide",t:0,stroll:null,bound:null,hop:null,id:0,face:0,pose:{},wait:x(8,11.8),run:0,pace:0,target:null,ear:1,murmur:0}),Object.assign(s,Xt(e.deck.x,e.deck.z,.474),{mode:"button",t:0,yaw:1.525,wait:x(5.6,8.8),pose:{},wing:0,count:0,flight:null,search:0,cross:-100,passes:0,peck:0,press:null});for(let[j,Z]of i.entries())Object.assign(Z,Xt(j===0?1.78:j===1?-3.93:3.97,j===0?.75:j===1?-.593:1.61,.702),{phase:j*1.9,yaw:0,pitch:0,bank:0,t:0,top:0,bottom:0,visible:!0});p.reset(),r.length=0,d=-1,a=0,l=null,w=0,n=1.62,t.bump=0,Ze(0)}function m(j,Z,q=1.438){if(oo(e.deck,j,Z)<q||oo(e,j,Z)<.871)return!1;let T=(j.x+Ht)/.04,de=(j.z+Rt)/.04,ue=(Z.x+Ht)/.04,W=(Z.z+Rt)/.04,Q=Be(T),oe=Be(de),A=Be(ue),re=Be(W),ve=ue>T?1:-1,he=W>de?1:-1,fe=ze(W-de),M=ze(ue-T),pe=(ve>0?Q+1-T:T-Q)*fe,Se=(he>0?oe+1-de:de-oe)*M;for(;;){if(Q<0||Q>=e.cols||oe<0||oe>=e.rows||e.mask[(Q+oe*e.cols)*4])return!1;if(Q===A&&oe===re)return!0;Q!==A&&(pe<Se||oe===re)?(pe+=fe,Q+=ve):(Se+=M,oe+=he)}}let v=new Mn,k=new Mn,N=new Mn,P=new Mn,z=0;function y(j,Z){let{camera:q,project:T}=t.lens;if(!T)return 0;let{from:de,to:ue,ang:W,high:Q}=j,oe=we(de.x,ue.x,.47)-Z.x,A=we(de.z,ue.z,.47)-Z.z,re=Q+.338,ve=K(W),he=$(W),fe=q.position.x-oe,M=q.position.z-A,pe=(fe*ve+M*he)/me(.01,He(fe,M)),Se=S(-.351,.156,pe)*(1-S(.657,.984,pe));if(T(v.set(oe+ve*.176,re,A+he*.176)),T(k.set(oe+ve*.458,re+.214,A+he*.458)),v.z>1||ze(v.x)>1.062||ze(v.y)>.89)return-.843;let qe=He((v.x-P.x)*q.aspect,(v.y-P.y)*.797),Ke=t.first?0:1-S(-.033,.141,qe-z),Me=1-S(.703,.976,me(ze(v.x),ze(k.x)));for(let Fe of e.daisies){if(Fe.picked)continue;T(N.set(Fe.x-Z.x,.471,Fe.z-Z.z));let Ne=He((N.x-v.x)*q.aspect,N.y-v.y);Me-=.614*(1-S(.073,.275,Ne))}return(.476+3.371*Se)*Me-3.213*Ke+.387*pe}function O(){if(t.lens.project){let re=So(t),{camera:ve,project:he}=t.lens;he(P.set(re.x,1.093,re.z)),z=.36/(Math.tan(.5*ve.fov*Ce/180)*me(.21,tt(re,ve.position)))}let j=me(-.532,Te(1.4,e.v)),Z=[0,.438,1.173,2.053,2.831].map(re=>{let ve=Pt(e.deck,e.angle+ie(e.turn,-.79,.79)*Te(.41,.5*re),re*j);return ve.x=ie(ve.x,-3.12,3.12),ve.z=ie(ve.z,-3.27,3.27),ve}),q=[.684,1.496,2.386].map(re=>{let ve=Pt(e.deck,e.angle,re*j);return Xt(ie(ve.x,-3.12,3.12)-e.deck.x,ie(ve.z,-3.27,3.27)-e.deck.z)});function T(re,ve,he){let fe=Z[he],M=Z[he+1],pe=Z[he+2];return Te(oo(M,re,ve),oo(pe,re,ve),oo(re,fe,M),oo(ve,M,pe))}let de=-1/0,ue=null,W=Gn(o),Q=x()<.588?2:3,oe=t.lens.camera.position,A=oe?qt(W,oe):e.angle+Ce;for(let re=0;re<124;re++){let ve=re===0?qt(o,i[0]):x(0,Ie),he=W,fe=[];for(let qe=0;qe<Q;qe++){let Ke=null;for(let Me=0;Me<4;Me++){let Fe=ie((qe?x(-2.362,2.362):x(-.457,.457))+.472*Me*(Me%2===0?-1:1),-2.403,2.403),Ne=re%2?1:-1,Pe=oe?qt(he,oe)-Ne*x(1.032,1.483):ve,De=A+Ce+Ne*x(-.341,.473),Ee=Me||re<79?ve+Fe:qe===0?De:ve+ie(Ae(Pe-ve),-2.316,2.316),Re=Pt(he,Ee,re>=79&&!qe?x(.879,1.086):x(.621,1.088),.161);if(!(ze(Re.x)>3.176||ze(Re.z)>3.311||!xo(e,Re,.075)||!m(he,Re,1.558))&&!r.some(Ue=>!Ue.flat&&tt(Ue,Re)<.485)){Ke={from:he,to:Re,ang:Ee,span:x(.461,.554),high:x(.267,.386),side:qe%2?-1:1},fe.push(Ke),he=Re,ve=Ee;break}}if(!Ke)break}if(fe.length<2)continue;let M=1-ze($(fe[0].ang-e.angle)),pe=0;for(let qe=0;qe<fe.length;qe++){let Ke=T(fe[qe].from,fe[qe].to,qe);pe-=(1-S(1.15,1.631,Ke))*(qe===0?13.341:qe===1?8.203:4.294)}let Se=Pn(e,he)*1.01+Pn(e,fe[0].to)*.91+.677*U(he)+.471*M+.312*fe.length+.32*$(fe[0].ang-qt(o,i[0]))+.11*x()+pe+y(fe[0],q[0])+.919*y(fe[1],q[1])+(fe[2]?.647*y(fe[2],q[2]):0);Se>de&&(de=Se,ue=fe)}return ue?(o.mode="hunt",o.hop=ue,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0):!1}function U(j){let Z=Math.sin(e.angle-qt(e,j));return S(.78,.384,ze(Z+.19))*(1-S(4.14,5.88,tt(e,j)))}function g(j){let Z=-999,q=null,T=Pt(e.deck,e.angle,Te(me(e.v*2.226,0),3.29));for(let de=0;de<108;de++){let ue=de===0?qt(o,Yo):de===1?qt(e.deck,o):x(-Ce,Ce),W=Pt(o,ue,de===0&&j?Te(2,tt(o,Yo)):x(.813,3.967)),Q=Xt(ie(W.x,-3.216,3.216),ie(W.z,-3.32,j?so.z:3.328));if(tt(o,Q)<.38)continue;let oe=oo(e.deck,o,Q)<Te(.944,tt(o,e.deck)-.014)||oo(e,o,Q)<Te(.725,tt(o,e)-.014),A=xo(e,Q),re=Te(2.63,tt(e.deck,Q)),ve=j?(tt(o,Yo)-tt(Q,Yo))*1.708+1.23*$(qt(o,Q)-qt(o,Yo)):(A?6.4:0)+(xo(e,Q,.159)?1.4:0)+1.04*U(Q)+.88*Pn(e,Q)-.523*tt(o,Q),he=oo(Q,e.deck,T),fe=S(2.522,3.264,me(ze(Q.x),ze(Q.z))),M=j?0:3.51*S(.875,1.746,he)-1.91*fe+1.03*(1-S(1.978,2.812,re))+.55*Pn(e,Q),pe=ve+re*.92+(re>1.675?2.89:0)-22*oe-.12*x()+M;pe>Z&&(Z=pe,q=Q)}o.trail=null,o.t=0,o.mode=j?"retire":"bolt",o.hop=null,o.target=q||Pt(o,qt(e.deck,o),1),j&&oo(e.deck,o,Yo)>1.25&&oo(e,o,Yo)>.82&&(o.target=Yo)}function C(j,Z,q,T){let de=Z.x-j.x,ue=Z.z-j.z,{x:W,z:Q}=e.deck,oe=Te(W,2.55),A=me(W,-2.55),re=Te(Q,2.7),ve=me(Q,-2.7),he=[0,1];function fe(M,pe,Se,qe){if(!(Se===qe||ze(pe)<1e-8))for(let Ke of[Se,qe]){let Me=(Ke-M)/pe;Me>0&&Me<1&&he.push(Me)}}fe(j.x,de,oe,A),fe(j.z,ue,re,ve),he.length>2&&he.sort((M,pe)=>M-pe);for(let M=1;M<he.length;M++){let pe=he[M-1],Se=he[M],qe=.5*(pe+Se),Ke=j.x+de*qe,Me=j.z+ue*qe,Fe=Ke-ie(Ke,oe,A),Ne=Me-ie(Me,re,ve),Pe=Fe===0&&oe!==A?0:de,De=Ne===0&&re!==ve?0:ue,Ee=q+qe*T,Re=Pe*Pe+De*De-T*T,Ue=Fe*Pe+Ne*De-Ee*T,lt=Fe*Fe+Ne*Ne-Ee*Ee,dt=Se-qe,Ve=Re>0?ie(-Ue/Re,-dt,dt):Ue<0?dt:-dt;if(lt+Ve*(2*Ue+Re*Ve)<0)return!1}return!0}function R(j,Z){let q=me(0,-Z),T=1.482+1.4*q,de=j.span*1.4,ue=tt(o,e.deck),W=re=>ze(re.x)<3.192&&ze(re.z)<3.319&&xo(e,re,.038)&&C(o,re,T,de)&&m(o,re,1.457)&&!r.some(ve=>!ve.flat&&tt(ve,re)<.485);if(ue<T)return!1;if(W(j.to))return!0;let Q=j.ang,oe,A=-1/0;for(let re=0;re<27;re++){let ve=Q+(re%2?1:-1)*Math.ceil(re*.5)*.238,he=re%3===2?.714:Te(1.137,j.span*2.185),fe=Pt(o,ve,he,.161);if(!W(fe))continue;let M=Pt({x:0,z:0},e.angle,ie(e.v,-.43,1.4)*(j.span*.47+q)),pe=y({from:o,to:fe,ang:ve,high:j.high},M),Se=$(ve-Q)+.419*$(ve-o.yaw)+.123*Te(3,tt(fe,e.deck))+.337*pe;Se>A&&(A=Se,oe=fe)}if(!oe)return!1;j.to=oe,j.ang=qt(o,oe);for(let re=o.id+1;re<o.hop.length;re++){let ve=o.hop[re],he=ve.from=o.hop[re-1].to,fe=tt(he,ve.to);(fe<.52||fe>1.143)&&(ve.to=Pt(he,ve.ang,.864,.161)),ve.ang=qt(he,ve.to)}return!0}function X(j){let Z=o.hop[o.id];if(o.t<j&&(o.t<0&&o.t>=-.167&&!Z.sighted&&(e.phase!=="ready"||!Z.lead)&&(Z.sighted=!0,R(Z,o.t)),o.t>=0&&o.t-j<0&&!R(Z,o.t))){g(!1);return}let{from:q,to:T,ang:de,span:ue,high:W}=Z,Q=o.t/ue;if(!m(o,T,Q>0?1.429:1.446)||!xo(e,o)){g(!1);return}let oe=ie(Q);hs(o,q,T,oe),o.y+=W*4*oe*(1-oe);let A=o.hop[o.id+1],re=A?Nn(de,A.ang,S(.929,1.521,Q)):de;o.yaw=Ho(o.yaw,re,7.916*j),Q>1.418?(o.id++,o.id===o.hop.length?(o.mode="hide",o.hop=null,o.t=0,o.ear=x()<.5?-1:1):o.t=-.123):o.t>=0&&o.t-j<0&&(w++,b("jump",o.x,o.z))}function L(j){if(!o.bound){let oe=we(o.x,so.x,.383),A=Xt(ie(oe,-2.533,2.488),5.211,so.y);o.bound={from:Gn(o),foot:A,u:0,T:.733+Te(.078,ze(A.x-o.x)*.038)},b("jump",o.x,o.z,.632)}let Z=o.bound,{from:q,foot:T,T:de}=Z,ue=j/de,W=Te(1,ue/me(.001,1-Z.u));Z.u=Te(1,Z.u+ue);let Q=qt(o,T);o.yaw=Ho(o.yaw,Q,j*8.73),o.x=we(o.x,T.x,W),o.z=we(o.z,T.z,W),o.y=we(q.y,T.y,Z.u)+2.62*Z.u*(1-Z.u),Z.u>=1&&(o.bound=null,o.pace=0,o.stroll=Ca(o),o.stroll.advance(0))}function H(j){let Z=o.mode==="retire";if(Z&&o.z>5.197){o.stroll??=Ca(o),o.stroll.advance(j),o.mode==="bench"&&(o.stroll=null);return}if(Z&&(o.bound||o.z>=3.142)){L(j);return}let{target:q}=o,T=tt(o,q);if(T<.052){if(Z){if(q!==Yo){g(!0);return}o.mode="bench",o.t=0,o.y=so.y;return}if(!Us(e,o,1.576)||!xo(e,o)){g(!1);return}o.mode="hide",o.t=0,o.wait=me(.547,o.wait);return}let de=tt(e.deck,o)<1.475||tt(e,o)<.883;if(o.t>.195&&de&&(!Us(e,q,1.462)||oo(e.deck,o,q)<.832||oo(e,o,q)<.764)){g(Z);return}let ue=qt(o,q),W=1-S(.716,1.412,Te(tt(e.deck,o),tt(e,o)+.203));W>0&&(ue=Nn(ue,qt(tt(e,o)+.203<tt(e.deck,o)?e:e.deck,o),.96*W));let Q=Z?we(1.295,2.331,S(2.612,3.152,o.z)):1.976,oe=Te(T,j*we(Q,3.112,W)*we(.429,1,S(0,.311,T)+W*.6));o.yaw=Ho(o.yaw,ue,j*18.52),o.x+=K(ue)*oe,o.z+=$(ue)*oe,o.pace+=oe*Ie/.512;let A=xo(e,o)?.132:Z?.026:.019;o.y=go(o.y,A,14,j),o.t>2.87&&!Z&&g(!1)}function V(j){if(w||o.target||o.wait>2.41||e.phase!=="ready"||t.first||t.reduced)return!1;let Z=o.wait,q=Ha[o.perch],[T,de]=q[0],ue=ct(T,de);if(!o.trail){if(Z<2.298)return!1;o.trail={x:o.x,z:o.z,pace:0,u:0,a:ue,from:o.yaw}}let W=o.trail,Q=S(1.948,.22,Z);if(W.pace=Je(.14,.536,1.841,2.39,2.41-Z),o.pace+=He(T,de)*(Q-W.u)*Ie/.512,W.u=Q,o.x=W.x+T*Q,o.z=W.z+de*Q,W.a=Nn(ue,q[1][0],S(.53,.018,Z)),Z>1.902?o.yaw=we(W.from,W.a,S(2.421,1.941,Z)):o.yaw=Ho(o.yaw,W.a,6.625*j),o.y=.078-.057*W.pace+.008*K(2*o.pace)*W.pace,Z>0)return!0;o.trail=null;let oe=Gn(o),A=[];for(let[re,ve]of q.slice(1).entries()){let[he,fe,M,pe,Se]=ve,qe=re?.491:.486,Ke=Pt(oe,he,fe,.161);if(!m(oe,Ke,1.476)||!C(oe,Ke,1.482,qe*1.4))return!1;A.push({from:oe,to:Ke,ang:he,span:qe,high:M,lead:pe,drift:Se,side:re===0?1:-1}),oe=Ke}return o.mode="hunt",o.hop=A,o.id=0,o.t=-.454,o.wait=x(8.1,11.83),o.earliest=t.clock+8.021,o.late=t.clock+11.79,o.seek=0,!0}function J(){if(e.phase!=="mowing"||!t.lens.project)return o.wait<=0;if(t.clock>=o.late)return!0;if(t.clock<o.earliest||t.clock<o.seek||o.t<.17)return!1;o.seek=t.clock+.164;let j=ie(e.v,-.36,1.4)*.78,Z=t.lens.project(v.set(o.x-j*K(e.angle),.683,o.z-j*$(e.angle))),q=ze(Z.x),T=ze(Z.y);return!(Z.z>1||T>.801||ze(e.turn)>.693||q>1.172||o.wait>.246&&(q>.832||T>.61||ze(e.turn)>.256))}function Y(j){o.t+=j,o.wait-=j;let Z=o.mode==="retire"||o.mode==="bench";if(o.mode==="bench")return;let q=o.mode==="hunt"&&o.t>=j&&o.t<o.hop[o.id].span+j;if(!Z&&!q&&e.progress()>=.75&&g(!0),o.mode==="hide"||o.mode==="hunt"){if(!Us(e,o,1.428)||!xo(e,o))g(!1);else if(o.mode==="hide"&&!V(j)){o.trail=null;let T=e.phase==="ready"&&!w?o.yaw:qt(o,e);o.yaw=Ho(o.yaw,T,1.312*j),o.y=go(o.y,.078,4,j),J()&&!O()&&(o.wait=.396,o.seek=t.clock+.39,o.earliest=o.seek,o.late=me(o.late,o.seek))}}if(o.mode==="hunt"?X(j):(o.mode==="bolt"||o.mode==="retire")&&H(j),o.z<4.38)for(let T of[e,e.deck]){let de=tt(T,o),ue=T===e?.576:.846;if(de<ue){let W=qt(T,o);o.x+=K(W)*(ue-de),o.z+=$(W)*(ue-de)}}o.murmur-=j,o.murmur<=0&&tt(o,e.deck)<1.757&&e.phase==="mowing"&&(b("purr",o.x,o.z),o.murmur=4.6)}function G(j,Z){for(let q=0;q<3;q++){let T=i[q],de,ue,W,Q,oe=3.86,A=Z+T.phase;if(q===0)if(o.mode==="hunt"){let Ke=o.hop[o.id];Q=Ke.ang;let Me=o.hop[o.id+1],Fe=ie(o.t/Ke.span),Ne=Me?Nn(Q,Me.ang,S(.662,1.038,o.t/Ke.span)):Q,Pe=Ke.lead?.022*K(7.62*Z):.103*K(7.62*Z),De=Ke.lead||.461+.063*K(Fe*Ce),Ee=Ne+(Ke.drift||0);de=o.x+K(Ee)*De+$(Ee)*Pe,ue=o.z+$(Ee)*De-K(Ee)*Pe,W=.666+(Ke.high-.217)*K(Fe*Ce)+.034*$(8*Z)+.097*S(-.457,.11,o.t)+.087*Fe*Fe,Ke.lead&&(W-=.052*K(Fe*Ce)),oe=21.275}else if(o.trail)Q=o.trail.a+.273*K(7*Z),de=o.x+.417*K(Q),ue=o.z+.417*$(Q),W=.661+.067*K(Z*7.631),oe=8.821;else{Q=T.phase+.932*Z+.267*K(1.21*A);let Ke=o.mode==="bench"||o.mode==="retire",Me=S(2.291,.132,o.wait),Fe=we(1.014,.464,Me);de=ie((Ke?.131:o.x)+Fe*K(Q),-3.163,3.16),ue=ie((Ke?.173:o.z)+Fe*$(Q),-3.378,3.281),W=.663+.136*K(3.2*A)+.057*$(7.6*A),e.isCut(de,ue)&&o.mode==="hide"&&(de=we(de,o.x,.74),ue=we(ue,o.z,.74))}else{let qe=q===2,Ke=qe?1:-1;de=Ke*(3.979+.189*K(.664*A)+.151*$(2.996*A)),ue=K((qe?.391:.448)*A)*3.156+.301*$(2.116*A),W=.772+.163*K(A*2.45)+.069*K(A*5.62)+.351*(1-S(.26,1.8,ze(ue+1))),Q=ct(.51*Ke*$(.636*A),$(A*.478))}let re=Xt(de,ue,W),ve=e.deck;if(oo(e,T,re)<.893||oo(ve,T,re)<.734){re.y=me(re.y,1.819);let qe=tt(re,e)<.84?e:ve,Ke=qt(qe,T);re.x+=.613*K(Ke),re.z+=.613*$(Ke),oe=14.324}let he=T.yaw;T.t||(T.x=re.x,T.z=re.z,T.y=re.y,T.yaw=Q),T.t+=j;let fe=qt(T,re),M=ie(Ae(fe-T.yaw),-.647,.647),pe=.28+.093*K(Z*4.8)-ie(re.y-T.y,-.24,.276);if(q===0&&o.mode==="hunt"){let qe=o.hop[o.id],Ke=o.t/qe.span,Me=Je(-.354,.163,.791,1.26,Ke),Fe=t.lens.camera.position;if(!qe.glide&&Ke>-.45){let Ne=Fe?qt(o,Fe)-qe.ang:-qe.side*1.262;t.lens.optics?.sight&&(v.set(we(qe.from.x,qe.to.x,.52),.828,we(qe.from.z,qe.to.z,.52)),t.lens.optics.sight(v,k),Ne=ct(k.x,k.z)-qe.ang),qe.glide=[-1.107*K(Ne),1.079*$(Ne)]}qe.glide&&(M=we(M,qe.glide[0]+.198*K(9.8*Z),Me),pe=we(pe,qe.glide[1]+.316*K(8.212*Z),Me))}T.bank=go(T.bank,M,q?5.145:10.691,j),tt(T,re)>.032&&(T.yaw=Ho(T.yaw,fe,j*5.71)),T.pitch=go(T.pitch,pe,11.2,j);let Se=Te(1,4.18*j/me(1e-5,tt(T,re)),go(0,1,oe,j));if(T.x=we(T.x,re.x,Se),T.z=we(T.z,re.z,Se),T.y=go(T.y,re.y,oe,j),q===0){if(o.mode==="hunt"){let qe=tt(o,T),Ke=o.y+.51*(1-S(.218,.414,qe)),Me=me(0,.063-ze(Ke-T.y));T.y=me(T.y,Ke)+Me*Me/.252}p.visit(j),T.t>j&&t.visit&&(T.yaw=Ho(he,T.yaw,10.1*j))}T.y=me(T.y,1.94*S(.897,.443,tt(T,e)),1.063*S(.817,.524,tt(T,e.deck)))}}function se(j,Z=0){let q=(j.x-e.deck.x)*K(e.angle)+(j.z-e.deck.z)*$(e.angle),T=(j.x-e.deck.x)*$(e.angle)-(j.z-e.deck.z)*K(e.angle),de=ze(T)<1.237?(q-Math.sqrt(1.237**2-T**2))/me(.01,e.v):3,ue=1-S(1.319,2.332,de),W=t.lens.optics?.sight,Q=Z;W&&(W(v.set(j.x,.17,j.z),k),Q=Z+ie(Ae(ct(k.x,k.z)-Z)*.612,-.754,.754));let oe={...j,hurry:ue,angle:Q,watch:Z,t:0,down:1,up:0,duck:!1,flat:!1,age:0,born:t.clock,pose:{}};return r.push(oe),l=oe,oe}let ce=new Mn;function F(j){if(!t.lens.project)return U(j);let{lens:Z}=t,q=.173,T=qe=>Z.project(ce.set(j.x-qe*K(e.angle),q,j.z-qe*$(e.angle))),de=ie(e.v,-.41,1.4),{x:ue,y:W,z:Q}=T(.39*de),oe=T(1.27*de).x,A=Z.camera.aspect,re=t.first?.23:A<.84?.42:.267,ve=t.first?.44:A<.84?.449:.431,he=t.first?ze(ue):ue,fe=t.first?ze(oe):oe,M=2.17*(1-S(0,ve,ze(he-re)))+1.61*(1-S(0,.453,ze(fe-(re+.179))));(Q>1||ze(ue)>.901||W<-.49||W>.676)&&(M-=5),ze(oe)>.9&&(M-=.931);let pe=Pt(e.deck,e.angle,de*2.4),Se=oo(j,e.deck,pe);M+=1.289*S(.562,1.37,Se)+.336*S(.337,1.444,tt(j,pe));for(let qe of t.fieldFlowers||[]){if(e.isCut(qe[0],qe[1]))continue;let Ke=He(qe[0]-j.x,qe[1]-j.z);if(Ke<.296&&(M-=2.01),Ke>2.3)continue;let Me=Z.project(ce.set(qe[0],qe[2],qe[1]));Me.z<Q+.001&&(M-=1.92*(1-S(.092,.273,He((ue-Me.x)*A,W-Me.y))))}return M}function ae(){let j=0,Z;for(let q=0;q<60;q++){let T=e.angle+x(-.67,.67),de=Pt(e.deck,T,x(2.218,3.878));if(!xo(e,de,.241)||ze(de.x)>3.116||ze(de.z)>3.216||tt(o,de)<1.014||r.some(W=>tt(W,de)<.934)||e.daisies.some(W=>!W.picked&&tt(de,W)<.841))continue;let ue=F(de)+.433*$(T-e.angle)+.433*x();ue>j&&(j=ue,Z=de)}return Z?(se(Z,qt(Z,e)),!0):!1}function B(j){e.phase==="mowing"&&r.length<3&&e.time>=n&&!l&&(n=e.time+(ae()?x(11.1,16.73):.57)),t.bump=0;for(let Z of r){let q=tt(Z,e.deck);Z.t+=j,!Z.duck&&(Z.t>4.662||q<1.23||tt(Z,e)<1.143||tt(Z,o)<.553||!xo(e,Z))&&(Z.duck=!0,Z.age=0),Z.duck?(Z.age+=j,Z.down=me(Z.down,S(0,.176,Z.age)),Z.down>=.999&&l===Z&&(l=null)):(Z.t>.215&&Z.t-j<=.215&&b("pop",Z.x,Z.z),Z.up=S(0,.276,Z.t),Z.down=1-S(.149,.474,Z.t),Z.watch=Ho(Z.watch,qt(Z,e),1.42*j)),!Z.flat&&!xo(e,Z)&&(Z.flat=!0,Z.buried=0,Z.hit=q<.612,Z.from=Z.up,Z.hit&&b("bump",Z.x,Z.z)),Z.flat&&(Z.buried+=j,Z.up=Z.from*(1-S(.016,.215,Z.buried)),Z.hit&&Z.buried<.263&&(t.bump+=.023*Je(.015,.103,.116,.238,Z.buried)))}}let le=j=>we(S(0,1,j),j,.504);function be(j){let Z=e.angle+ie(e.turn,-.626,.626)*Te(.241,j),q=Pt(e.deck,Z,ie(e.v,-.63,1.4)*j);return q.x=ie(q.x,-3.12,3.12),q.z=ie(q.z,-3.27,3.27),{deck:q,doll:Pt(q,Z,-1)}}function ne(j){let{from:Z,goal:q,span:T,rise:de,dest:ue}=j,W=qt(Z,q),Q=$(W),oe=-K(W),A=23,re=[];for(let pe=1;pe<A;pe++){let Se=pe/A,qe=Se*T,Ke=le(Se),Me=hs({},Z,q,Ke);Me.y+=4*de*Se*(1-Se)+.216*Je(0,.21,.27,.67,Se);let{deck:Fe,doll:Ne}=be(qe);re.push({t:qe,p:Me,doll:Ne,deck:Fe,b:K(Ce*Se)})}let ve=Te(2.686,.414*tt(Z,q)+.075),he=1/0,fe=j.side,M={};for(let pe=-9;pe<10;pe++){let Se=pe===0?j.side:ve*pe/9,qe=.104*ze(Se-j.side);for(let{t:Ke,p:Me,deck:Fe,doll:Ne,b:Pe}of re){M.x=Me.x+Se*Pe*Q,M.z=Me.z+Se*Pe*oe,(M.x>4.432||ze(M.z)>4.09||M.x<-5.099)&&(qe+=9);let De=He(tt(M,Ne),me(0,Me.y-1.492)),Ee=He(tt(M,Fe),me(0,Me.y-.476));qe+=2.9*me(0,1.062-De)**2+.13*me(0,1.4-De)**2,!(j.button&&Ke<.26)&&(qe+=1.241*me(0,.931-Ee)**2,M.x<-3.687&&(qe+=.241*me(0,1.505-Me.y)))}qe<he&&(he=qe,fe=Se)}j.side=fe}function E(j,Z,q=3.486){let T=Gn(s);s.flight={from:T,goal:j,dest:Z,span:me(.834,tt(j,s)/q),rise:Z==="stripe"?.952:1.137,side:x(-.236,.236),button:s.mode==="button"},s.mode="fly",s.t=0,s.wing=0,Z!=="stripe"&&ne(s.flight)}function I(){let j=ze(e.z-Ma.z)<1.247&&e.x<-.4?D1:Ma;E(j,"fence",4.293),s.wait=x(5.792,8.93)}function D(j){return e.isCut(j.x,j.z)&&Us(e,j,1.314)&&ze(j.x)<3.258&&ze(j.z)<3.407&&tt(j,o)>.74}function ee(j){let Z=ie(e.v,0,1.4)*j,q=Pt(e.deck,e.angle,Z);return q.x=ie(q.x,-3.12,3.12),q.z=ie(q.z,-3.27,3.27),Pt(q,e.angle,-2.5,95e-5)}function _(j){return!(ze(j.x)>3.253||ze(j.z)>3.413||tt(j,o)<.784||!e.isCut(j.x,j.z)||t.freshness&&t.freshness(j)>5.923)}function te(){if(t.area<=0||ze(e.turn)>.215||e.v<.791)return;let j=5.382,Z=ee(.893);for(let T=0;T<3;T++)Z=ee(ie(tt(s,Z)/j,.833,1.721));if(!_(Z))return;E(Z,"stripe",j);let q=s.flight;q.span=ie(q.span,.833,1.721),q.bearing=e.angle,ne(q)}let ye=new Mn;function ke(j,Z){let{project:q,camera:T}=t.lens,de=qt(j,e),ue=So(t),W=0;q&&(q(P.set(ue.x,.574,ue.z)),q(ye.set(j.x,.09,j.z)),W=ye.z<1?S(1.316,.862,me(ze(ye.x),ze(ye.y))):0);let Q=-100,oe=Gn(j);for(let A=0;A<35;A++){let re=Z+2.4*A,ve=ze(Ae(de+re-j.yaw));if(ve>2.04)continue;let he=.157+.316*(.54+.46*K(A*2.11)),fe=Pt(j,de+re,he,95e-5);if(!D(fe)||tt(fe,e)<1.234||tt(fe,e.deck)<1.828||Pn(e,fe)>.781)continue;let M=Pt(fe,de+re,.179);if(!e.isCut(M.x,M.z)||!e.isCut(fe.x-.108,fe.z)||!e.isCut(fe.x+.108,fe.z)||!e.isCut(fe.x,fe.z-.108)||!e.isCut(fe.x,fe.z+.108))continue;let pe=1.134*$(re)+.204*$(re+Z)+.914*he-.328*ve;if(q)if(q(ye.set(fe.x,.09,fe.z)),ye.z<1){let Se=me(ze(ye.x),ze(ye.y+.041)*1.17),qe=He((ye.x-P.x)*T.aspect,ye.y-P.y);pe+=(1-S(.697,1,Se))*(2.193+W)-1.33*Te(1.89,Se),pe-=1-S(.156,.413,qe)}else pe-=2.788;pe>Q&&(Q=pe,oe=fe)}return oe}function ge(j){e.phase==="mowing"&&!t.reduced&&(s.cross>-10&&(s.cross+=j),(s.passes===0||s.passes===1&&s.cross>12&&o.mode==="bench")&&e.z<.88&&$(e.angle)>.69&&(s.cross=-1.94,s.passes++)),s.t+=j;let Z=s.mode;if(Z==="button"){if(s.x=e.deck.x,s.z=e.deck.z,s.yaw=t.enteringFirst?1.418+.107*S(1.718,5.94,t.arrival):t.arrival>=0?we(1.377,1.525,S(.68,2.01,t.arrival)):1.525,e.phase==="ready")return;if(!s.press){let q=Math.ceil(t.clock*12-1e-5);s.press={k:q,from:So(t).angle,pose:s.pose}}if(s.yaw+=Ae(So(t).angle-s.press.from),t.clock*12+1e-5<s.press.k+1)return;E(Ma,"fence",3.121),s.flight.beat=s.press.k+1,s.t=Math.max(0,t.clock-s.flight.beat/12),b("sing",s.x,s.z,.813)}if(s.mode==="fly"){let{span:q,goal:T,from:de,side:ue,rise:W,dest:Q}=s.flight;if(Q==="stripe"){let pe=q-s.t,Se=ze(Ae(s.flight.bearing-e.angle));if(pe>.142&&Se<.361){let Ke=ee(pe);if(_(Ke)){let Me=Te(1,2.354*j/me(.001,tt(T,Ke)));T.x=we(T.x,Ke.x,Me),T.z=we(T.z,Ke.z,Me)}}let qe=tt(T,e.deck);if(Se>.813||pe<.287&&(!D(T)||qe<1.829||tt(T,e)<1.251-1.325*me(0,pe))){I();return}}let oe=ie(s.t/q),A=qt(de,T),re=K(Ce*oe),ve=s.y;hs(s,de,T,le(oe)),s.x+=$(A)*ue*re,s.z-=K(A)*ue*re,s.y+=W*4*oe*(1-oe)+.216*Je(0,.21,.27,.67,oe)+.037*K(s.t*19)*re;let he=s.flight.button;he&&(s.x+=2.414*s.t*(1-ie(s.t/.603))**2);let fe={};for(let pe=0;pe<6;pe++){let Se=pe*.061;if(s.t+Se>q)break;let{deck:qe,doll:Ke}=be(Se),Me=(s.t+Se)/q;hs(fe,de,T,le(Me)),fe.x+=$(A)*ue*K(Me*Ce),fe.z-=K(A)*ue*K(Me*Ce);let Fe=Se*4.483;(!he||s.t>.294)&&(s.y=me(s.y,1.038*S(1.047,.512,tt(qe,fe))-Fe)),s.y=me(s.y,1.912*S(1.093,.386,tt(Ke,fe))-Fe)}s.y=ie(s.y,ve-6.639*j,ve+7.912*j);let M=qt(T,e);if(s.yaw=Ho(s.yaw,Nn(A,M,S(.536,.946,oe)),Te(j,s.t)*(he?10.586:12.76)),s.wing=Je(0,.123,.921,1.09,oe),oe>=1){if(Q==="stripe"&&s.y>T.y+.018){I();return}s.y=T.y,s.t=0,s.mode=Q,s.wing=0,s.count=0,s.peck=0,s.dir=e.angle,Q==="stripe"&&b("sing",s.x,s.z,.725)}}else if(Z==="fence")s.wait-=j,s.wait<=0&&te();else if(Z==="stripe"){if(!D(s)||tt(e,s)<1.223||tt(e.deck,s)<1.784||Pn(e,s)>.918||s.t>4.173){I();return}let q=s.t;if(s.count<2&&q>(s.count===0?.412:1.931)){s.count++,s.from=Gn(s);let T=s.count===1?x(-.743,.465):x(-.465,.679);s.to=ke(s,T),s.hop=q,s.toward=tt(s,s.to)>.01?qt(s,s.to):s.yaw,s.head=s.yaw}if(s.count){let T=ie((q-s.hop)/.282);s.yaw=Nn(s.head,s.toward,S(0,1,T)),hs(s,s.from,s.to,T),s.y+=4*T*(1-T)*.139}}}function Oe(j){let Z=vn(j),q=o,T=q.mode==="hunt",de=q.mode==="bench",ue=["bolt","retire"].includes(q.mode),W=qt(q,i[0]),Q=vn(q.t),oe=Z%4.162,A=K(Z*3.647),re=T?q.hop[q.id]:null,ve=T?ie(Ae(re.ang-q.yaw),-.77,.77):ie(Ae(W-q.yaw),-.638,.634)*.813,he=t.s.phase==="ready"?S(1.5,.31,q.wait):S(4,.66,q.wait),fe=T?ve:ue?.077*K(q.pace):we(.121*K(3.9*Z),ve,he),M=de?1:ue?0:T?1-S(-.451,-.187,q.t):!w&&!q.target?1:S(.026,.337,Q),pe=Je(.967,1.232,1.709,1.912,oe),Se=Je(.573,.742,.752,1.068,oe);if(q.pose={time:Z,inhale:A,sit:M,look:fe,tip:q.mode==="hide"?M*Je(.269,.579,1.019,1.422,oe):0,nod:-.087-.216*he-.138*pe-.036*$(3.32*Z),tilt:.112*K(2.62*Z)-.194*pe,left:.82*Se-.31*pe,right:pe*.871-.334*Se,twitch:K(Z*10.7)*.417+.442*Se,blink:(Z+.246)%3.751<.099,fan:.194*K(3.417*Z),walk:ue?1:0,step:q.pace,stretch:0,...T?Ys(Q/re.span,re.side):{}},q.mode==="hide"&&!w){let Le=(1-he)*(1-S(.017,.643,t.s.time)),Ge=ie(-.409-q.yaw,0,.49);if(q.trail||(q.pose.look+=Ge*Le*(.94-.571*Je(.972,1.234,1.713,2.08,oe))),!t.reduced&&!t.first){let Xe=S(3.421,2.624,q.wait)*S(1.466,1.915,q.wait)*S(.279,0,t.s.time),_e=ie(ct(i[0].y-q.y-.213,tt(q,i[0])),.12,.657),et=ie(Ae(W-q.yaw),-.647,1.052);q.pose.look=we(q.pose.look,et,Xe),q.pose.nod=we(q.pose.nod,-_e+.057,Xe),q.pose.tilt+=.126*Xe*et,q.pose.left+=.548*Je(3.347,3.101,2.86,2.633,q.wait),q.pose.right-=.362*Xe}}if(q.trail){let Le=q.pose;Le.sit=1-.667*q.trail.pace,Le.walk=.814*q.trail.pace,Le.nod+=.192*q.trail.pace,Le.tip=we(Le.tip,.923+.064*K(q.pace),q.trail.pace),Le.ears=.594*q.trail.pace}if(T){let Le=q.pose;Le.chase=Le.stretch,Le.arch=Le.stretch*Je(.028,.269,.637,.964,Q/re.span),Le.lead=-re.side;let Ge=ct(i[0].y-q.y-.221,me(.224,tt(q,i[0]))),Xe=Le.stretch,_e=-1.01*ie(Ge,-.19,.618);Le.nod=we(Le.nod,_e,.767*Xe+.26*(1-Xe))-.123*Xe,Le.look=we(Le.look,ie(Ae(W-q.yaw)*.855,-.499,.499),.882),q.t>re.span&&(Le.look*=1-S(re.span,1.17*re.span,q.t))}if(q.bound){let{u:Le,foot:Ge}=q.bound,Xe=Ys(Le,Ge.x>q.x?1:-1);Xe.rake*=1-S(.74,.964,Le),Xe.nod+=.324*K(Ce*(Le-.423)),Object.assign(q.pose,Xe,{walk:0,look:ie(Ae(qt(q,Ge)-q.yaw),-.406,.404)})}else if(q.stroll)Object.assign(q.pose,q.stroll.pose());else if(q.mode==="retire"&&q.z>2.755){let Le=Je(2.793,3.042,3.063,3.14,q.z);q.pose.press=.441*Le,q.pose.nod=-.234*Le,q.pose.ears=.29*Le}de&&(q.pose.look=.823*ie(Ae(qt(q,e)-q.yaw),-.63,.63)+.072*K(3.55*Z),q.pose.nod=-.052-.127*pe-.027*$(3.41*Z),q.pose.prints=null);let qe=Je(-.796,-.527,.246,.674,vn(s.cross));!t.reduced&&de&&(q.pose.nod-=.54*qe,q.pose.tilt+=.222*qe,q.pose.look=we(q.pose.look,.743-1.19*S(-.286,.497,vn(s.cross)),qe));let Ke=s,Me=vn(Ke.t),Fe=Ke.mode==="stripe",Ne=Ke.mode==="button",Pe=Ke.mode==="fly",De=Z%3.83,Ee=Ne?De:Pe&&Ke.flight.button||Fe?Me+.235:0,Re=Je(.252,.316,.352,.468,Ee)+.887*Je(.507,.575,.631,.709,Ee),Ue=Fe?Je(.75,.875,.97,1.114,Me)+Je(1.14,1.26,1.285,1.46,Me)+Je(2.481,2.67,2.772,2.861,Me):0,lt=Je(.885,1.073,1.346,1.536,De)-.81*Je(1.717,1.92,2.46,2.713,De),dt=.538*ie(Ae(qt(Ke,e)-Ke.yaw),-.827,.863),Ve=Pe?Ke.wing:0,We=Fe&&Ke.count?Je(0,.084,.179,.293,vn(Ke.t-Ke.hop)):0,Qe=Be(Z*12+.001);if(Ke.pose={cant:Pe?.031*K(Qe):.45*lt-.049,yaw:Pe?.06:Fe?.136:Ne?-.016+.484*lt+.471*Je(.144,.336,.687,.884,t.arrival??-1):dt+.376*lt,nod:(Ne?.081:-.05)-.058*$(6.43*Z)+.066*lt-.243*Je(.67,.821,.934,1.14,De),breath:K(7.693*Z),blink:(Me+.66)%3.236<.106,tail:(Ne?.627:0)+.096*K(6.2*Z)+.582*Je(2.683,2.821,2.869,3.161,De),song:Re,flick:lt+.269*We,wing:Ve+.113*We,fly:Ve+.138*We,feet:Ve+.358*We,flap:[.91,.187,-.616,.126][Qe%4]*Ve,peck:Math.min(1,Ue*1.033),crouch:Fe?.886*Je(.21,.324,.389,.487,Me)+.813*Je(1.667,1.827,1.92,2.062,Me):0},Ne&&t.enteringFirst&&Z<5.936){let Le=Je(.061,.234,.472,.707,Z),Ge=Je(.581,.758,.815,1.133,Z),Xe=Je(.375,.563,.612,.73,Z),_e=S(1.187,1.561,Z),et=1-S(5.323,5.927,Z),at={yaw:-.229+.947*Le+.47*Ge-.786*_e,cant:-.087+.363*Le-.037*Ge-.187*_e,nod:.094+.358*Xe-.193*Ge-.373*_e+.036*$(Z*6.8),crouch:.93*Xe+.317*Je(.827,.906,.933,1.066,Z),flick:.63*Ge,blink:Z>=.5&&Z<.578,tail:.57+.346*Le-.294*Xe+.639*Ge+.101*K(7.31*Z),wing:.43*Ge,flap:.73*Ge-.21*Xe,grip:.76,song:Je(.24,.308,.335,.464,Z)+.85*Je(.478,.548,.604,.69,Z)};for(let rt in at)Ke.pose[rt]=rt==="blink"?at[rt]:we(Ke.pose[rt]||0,at[rt],et)}if(Ne&&Ke.press&&Qe>=Ke.press.k){let{pose:Le}=Ke.press;Object.assign(Ke.pose,{crouch:.964,yaw:.196*Le.yaw+.615,cant:Le.cant*.438-.097,tail:.578+.263*Le.tail,nod:.226+.231*Le.nod,wing:.385,flap:.428,blink:!1,song:0})}if(Pe&&Ke.flight.beat!=null){let Le=Qe-Ke.flight.beat,Ge=Ke.pose;Ge.flap=Le===0?.916:Le===1?.183:[.91,.19,-.727,.146][Le%4],Ge.wing=Le===0?.869:1,Ge.launch=Le===0?-.585:0;let Xe=S(.043,.249,Me);Ge.yaw+=(Le<1?.556:.44)*(1-Xe),Ge.cant+=.113*(1-Xe),Ge.nod-=.271*(1-Xe),Ge.fly=Xe,Ge.feet=S(.037,.224,Me),Ge.tail=(1-Xe)*.29+.061*K(Qe)}if(Pe){let Le=Ke.flight.span-Me,Ge=S(.286,.061,Le),Xe=Ke.pose;Xe.fly*=1-Ge,Xe.wing*=S(.012,.149,Le),Xe.flap=we(Xe.flap,.547*Xe.wing,Ge),Xe.feet*=S(.049,.197,Le),Xe.fold=Xe.feet,Xe.nod+=.132*Ge,Xe.tail-=.407*Ge}if(Ke.mode==="fence"&&Me<.38){let Le=Je(-.03,.056,.103,.37,Me);Ke.pose.crouch=.823*Le,Ke.pose.tail+=.566*Le,Ke.pose.wing=.179*(1-S(.014,.158,Me)),Ke.pose.flap=.061*Le}Ke.mode==="fence"&&(Ke.pose.nod-=.54*qe,Ke.pose.cant+=.183*qe,Ke.pose.yaw+=.332*qe);for(let Le of r){let Ge=vn(Le.t),Xe=Ge+Le.hurry*me(0,Ge-.506)*1.509,_e=Je(.682,.882,1.316,1.566,Xe)-Je(1.531,1.851,2.307,2.536,Xe),et=K(17.81*Ge),at=Je(.328,.445,.468,.66,Ge)*(Le.duck?0:1),rt=Je(.161,.249,.261,.446,Ge)*(Le.duck?0:1);Le.pose={nod:-.134+.049*$(5.36*Ge)-.987*rt-.066*at,tilt:_e*.197-.065*at,yaw:ie(.714*_e+ie(Ae(Le.watch-Le.angle),-.633,.633),-1.107,1.107),sniff:et,bob:K(6.83*Ge)+.433*et,down:Le.duck?Le.down:1-S(.149,.474,Ge),peek:rt,pop:at,duck:Le.duck,blink:(Ge+1.832)%2.362<.139||Le.duck,clutch:Je(1.822,2.045,2.221,2.422,Ge)+.323*Je(.335,.406,.423,.527,Ge)}}for(let Le of i){let Ge=Z*Ie*3.976+Le.phase+K(4.526*Z)*1.51,Xe=.634-.391*Je(.413,.528,.689,.936,(Z+Le.phase)%1.623);if(Le.top=.286+Xe*K(Ge),Le.bottom=.244+Xe*K(Ge-.494),Le.fold){let _e=Z-t.visit.contact,et=Je(.493,.824,1.078,1.457,_e);Le.top=we(Le.top,1.351-.89*et,Le.fold),Le.bottom=we(Le.bottom,1.298-.78*et,Le.fold)}}d=Be(j*12+1e-5)}function Ze(j){let Z=t.clock;t.end>=2||((a<=0||e.phase==="ready"&&o.mode==="hide"&&!w)&&u().index!==o.perch&&c(),a=Z,Y(j),G(j,Z),B(j),ge(j),(d!==Be(Z*12+1e-5)||!j)&&Oe(Z))}function xe(j){if(["mid","first","turn","back"].includes(j)){if(j==="mid"||j==="first"){let Z=t.lens.camera.aspect,q=f()||Z<(j==="mid"?.954:1.51),T=j==="mid"&&!q,de=.443*Je(.984,1.164,1.231,1.572,Z),ue=j==="first"&&!q,W=T&&Z>=1.566,Q=q&&j==="mid",oe=Q?.489:q?-.656:ue?-1.396:W?.928:.782,A=Q?Xt(.583,-1.134):q?Xt(.296,-.896):W?Xt(1.741,-.041):T?Xt(2.033+de,.224):Xt(2.286,.108),re=q?.313:.421,ve=Q?.357:W?.313:T?.349:.39,he={from:Pt(A,oe,-re,.166),to:Pt(A,oe,re,.157),ang:oe,span:.528,high:ve,side:-1};if(ue&&(he.from=Xt(ie(1.305*t.lens.camera.aspect,1.887,2.936),-.99,.204),he.to=Pt(he.from,oe,.437,.16)),m(he.from,he.to)){Object.assign(o,he.from,{mode:"hunt",t:ue?-.336:W?.255:Q?.259:.235,hop:[he],id:0,yaw:oe}),X(0);let fe=i[0],M=Q?.556:ue?oe-.107:W?.692:T?oe-.164:oe,[pe,Se,qe,Ke,Me]=Q?[.49,.998,1.289,.723,1.618]:W?[.64,.832,1.384,.978,1.754]:T?[.506,.837,1.179,.627,.897]:ue?[.438,.709,1.365,.314,0]:[.386,.912,1.102,.314,0];Object.assign(fe,Pt(o,M,pe,Se),{yaw:M,pitch:qe,bank:Ke,phase:Me})}if(!q||j==="mid"){let fe=q?Xt(.675,-.468):W?Xt(1.796,.8153):j==="mid"?Xt(1.888+.747*de,1.071):Xt(2.364,1.608);if(xo(e,fe,.15)){r.length>=3&&r.pop();let M=se(fe,W?-1.093:T?-1.217:-1.352);Object.assign(M,{up:1,down:0,t:W?.462:T?.439:1.372})}}}Oe(t.clock)}}return h(),{cat:o,bird:s,hills:r,flies:i,step:Ze,mark:xe,reset:h,pose:Oe,flyTo:E,bolt:g,hunt:O,get hops(){return w},get focus(){return l}}}async function gi(t,e,o,s){let r=await ko(t,e,s);return[r,...await Promise.all(Array.from({length:o-1},()=>ko(t,e,{shared:r.geometry})))]}async function wi(t,e){let[o,s,r,i,p]=await Promise.all([ko("kitten",e,{lint:26,seed:424,fibreScale:.697,fur:!0}),ko("robin",e,{lint:118,seed:134,fibreScale:.363}),ko("mole",e,{lint:85,seed:135,fibreScale:.423}),gi("earth",e,3,{lint:41,seed:136,fibreScale:.476}),gi("butterfly",e,3,{lint:242,seed:137,fibreScale:.228})]),f=[o,s,r,...i,...p],{s:u,lens:{camera:c}}=t,x=bi(t),d={},{cat:a,bird:n,hills:l,flies:w}=x,b=yi(e,t,n),h=new Bs.Frustum,m=new Bs.Matrix4,v=je(),k,N,P=null;function z(X){k=X,N=k.uniforms,t.fieldFlowers=k.flowers.flowers,t.freshness=L=>{let H=Be((L.z+3.55)/.04)*u.cols+Be((L.x+3.4)/.04);return t.clock-k.floorCloth.times[H]}}function y(X){let L=ut(711+l.indexOf(X)),H=ct(X.x-u.deck.x,X.z-u.deck.z);for(let V=0;V<27;V++){let J=V%3===1,Y=J?L(.113,.186):L(.037,.167),G=J?H+(V%2===0?-1:1)*L(.437,1.687):L(0,Ie),se=J?L(.622,1.427):L(.273,1.261),ce=J?L(.104,.135):L(.067,.103);k.snippets.emit(X.x+K(G)*Y,ce,X.z+$(G)*Y,K(G)*se,J?L(1.578,2.391):L(.569,1.604),$(G)*se,L(-Ce,Ce),-1,J?L(.011,.018):L(.006,.016),L(.298,.537))}}function O(X){if(x.step(X),k?.flowers?.brush(a,l,X),t.end<0)for(let L of l)L.flat&&L.hit&&!L.puff&&(L.puff=!0,y(L))}function U(X,L,H,V=0,J=0,Y=L.yaw,G=!1){let se=X.root;se.position.set(L.x,L.y+J,L.z),se.rotation.set(G?L.pitch:0,Y||0,G?L.bank:0,"YXZ"),v.set(L.x,L.y+J+V,L.z);let ce=c.position.distanceTo(v);se.visible=ce>H*.484;for(let F of h.planes)if(F.distanceToPoint(v)<-H){se.visible=!1;break}X.sync(),X.cast.visible=v.y>.041,se.visible&&(G&&(X.uniforms.uLoft.value=1-S(1.603,2.03,ce)),X.shell.visible=X.shell.visible&&(G?ce<2.03:ce<H*17.81),X.fibres.visible=ce<H*(X===s?31:18.1),X===s&&(X.uniforms.uBodyNap.value*=(1-.564*S(1.983,4.261,ce))*(1-S(4.261,5.456,ce))))}let g=X=>{X.root.visible=X.cast.visible=!1};function C(){for(let X of f)g(X);for(let X of N.uHill.value)X.set(50,50,0);N.uMuzzle.value.set(50,50,50),N.uPaw.value.set(50,50,0),N.uBird.value.set(50,50,0),b.flap.visible=!1,P=null}function R(X){if(t.end>=2){C();return}if(b.show(),h.setFromProjectionMatrix(m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),(a.pose!==P||a.stroll)&&Za(o,a.pose),a.pose!==P){fa(s,n.pose),x.focus&&or(r,x.focus.pose);for(let[H,V]of w.entries())pa(p[H],V.top,V.bottom);P=a.pose}if(N.uPaw.value.set(a.x,a.z,.811*(1-S(.211,.398,a.y))),N.uBird.value.set(n.x,n.z,1-S(.014,.096,n.y)),U(o,a,.451,.162),N.uMuzzle.value.copy(Va(o)),ja(o,k),X&&(n.mode==="button"||n.mode==="fly"&&n.flight.button&&n.t<1e-5)){let H=v.set(0,.474,1.003).applyMatrix4(X.bones[ot.motor]).applyMatrix4(X.root.matrixWorld);U(s,H,.176,.083,0,n.yaw)}else U(s,n,.176,.083);for(let H=0;H<3;H++){let V=H?w[H]:ur(t,w[0],d),J=p[H];J.root.scale.setScalar(H===0?1.62:1.33),U(J,V,.114,0,0,V.yaw,!0);let Y=l[H],G=i[H];Y&&Y.up>.01?(N.uHill.value[H].set(Y.x,Y.z,Y.up),N.uSpill.value[H].set(.308*K(Y.angle),.308*$(Y.angle)),nr(G,Be(Y.t*12+1e-5)/12),G.root.scale.set(1+.113*(1-Y.up),Y.up,1+.088*(1-Y.up)),U(G,Y,.331,.07,0,Y.angle)):(g(G),N.uHill.value[H].set(50,50,0))}let L=x.focus;L&&L.down<.99&&L.pose?U(r,L,.187,.122,.016,L.angle):g(r)}return{action:x,shadow:b,attach:z,kitten:o,robin:s,mole:r,earth:i,butterflies:p,step:O,show:R,hide:C,mark:x.mark,reset:x.reset}}import*as lo from"../vendor/three.module.min.js";function qi(t,e,o,{uAge:s}){let r=new lo.Scene,i=new lo.PerspectiveCamera,p=new lo.WebGLRenderTarget(1080,278,{minFilter:lo.LinearFilter,generateMipmaps:!1}),f=t.material.uniforms;f.uAge=s;let u=o.map(c=>{let x=c.geometry.silver,{vertexShader:d,fragmentShader:a}=c.surface.material,n={...c.uniforms,uAside:{value:0},uOnlyArms:{value:0},uFinder:{value:new lo.Vector4}},l=new lo.Mesh(x,new lo.ShaderMaterial({vertexShader:d,fragmentShader:a,defines:{FABRIC:1},uniforms:n}));return l.frustumCulled=l.matrixAutoUpdate=!1,r.add(l),l});return i.rotation.y=Math.PI,function(x,d){if(!t.visible||e.end>=2)return;let a=S(1.97,.773,e.end),{x:n,y:l,z:w}=d.position,b=w-t.position.z;if(a===0||b<.02)return;i.position.set(n,l,t.position.z-b),i.projectionMatrix.makePerspective(n-4.596,n+4.596,2.394-l,.028-l,b,b+18);for(let m=0;m<o.length;m++){let{root:v}=o[m],k=u[m];k.visible=o[m].cast.visible,k.matrix.copy(v.matrixWorld),k.matrixWorldNeedsUpdate=!0}let h=x.getClearAlpha();x.setClearAlpha(0),x.setRenderTarget(p),x.render(r,i),x.setRenderTarget(null),x.setClearAlpha(h),f.uReflect.value=a,f.uMirror.value=p.texture}}import*as wt from"../vendor/three.module.min.js";import*as kt from"../vendor/three.module.min.js";import*as Vt from"../vendor/three.module.min.js";var H1=`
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
}`,Y1=`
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
}`,ki=2.39996323,co=(t=0,e=0,o=0)=>new Vt.Vector3(t,e,o),Co=(t,e,o=0)=>co(K(t)*e,o,$(t)*e),U1=co(0,1,0);function Is(t){return co().crossVectors(Math.abs(t.y)<.976?U1:co(0,0,1),t).normalize()}function B1(t,e){return Co(t,Mt(me(0,1-e*e)),e)}var Xn=[.296,.185,.119];function Na(){let t=[],e=[],o=[],s=[],r=[];function i(f,u,c,x,d=.611,a=0,n=0,l=0){return t.push(f.x,f.y,f.z),e.push(u.x,u.y,u.z),o.push(c[0],c[1],c[2],x),s.push(d,a,n,l),t.length/3-1}function p(f){let u=new Vt.InstancedBufferGeometry,c=(x,d,a)=>u.setAttribute(x,new Vt.Float32BufferAttribute(d,a));c("position",t,3),c("normal",e,3),c("material",o,4),c("fold",s,4),u.setIndex(r);for(let x of["origin","volume","exposure"]){let d=new Vt.InstancedBufferAttribute(new Float32Array(f*4),4);f>1&&d.setUsage(Vt.DynamicDrawUsage),u.setAttribute(x,d)}return u}return{pin:i,idx:r,batch:p}}function yn(t,e,o,s,r,i,p=5){let f=o.clone().sub(e).normalize(),u=Is(f),c=co().crossVectors(f,u),x;for(let d=0;d<=p;d++){let a=d*Ie/p,n=u.clone().multiplyScalar($(a)).addScaledVector(c,K(a)),l=t.pin(e.clone().addScaledVector(n,s),n,i,.023,.2);t.pin(o.clone().addScaledVector(n,r),n,i,.023,.291),d&&t.idx.push(x,l,x+1,x+1,l,l+1),x=l}}function zi(t,e,o){let s=ut(862196),r=Na(),{pin:i,idx:p}=r,f=[.281,.333,.114],u=(c,x,d)=>K(6.3*c-5.48*x-.847)*$(8.44*d+.665)+.59*K(10.3*x+3.67*d+5.84*c);for(let c=0;c<=o;c++)for(let x=0;x<e;x++){let d=Ie*(x+c%2*.5)/e,a=Ce*(c/o-.5),n=Co(d,$(a),K(a)),l=u(n.x,n.y,n.z),w=i(n.clone().multiplyScalar(.815+.088*l),n.normalize(),f,.31,.357+.145*l);if(c){let b=x+1===e?w+1-e:w+1;p.push(w-e,b-e,w,w,b-e,b)}}for(let c=0;c<t;c++){let x=c*ki,d=2*s(.047,.943)-1,a=B1(x,d),n=Is(a),l=co().crossVectors(n,a),w=s(.776,1.18),b=a.clone().multiplyScalar(s(.585,.747)),h=s(.812,1.193),m=s(0,6.28),v=c%4===0?6:5;for(let k=0;k<v;k++){let N=k*Ie/v+m+s(-.236,.236),P=n.clone().multiplyScalar($(N)).addScaledVector(l,K(N)),z=P.clone().cross(a),y=P.clone().multiplyScalar(s(.43,1.06)).addScaledVector(a,s(.39,1.231));y.y-=s(.032,.574),y.normalize();let O=z.clone().addScaledVector(a,s(-.407,.476)).normalize(),U=O.clone().cross(y).normalize(),g=s(.791,1.116),C=[.351*g*h,.393*g*(.626+.374*h),.126*g],R=b.clone().addScaledVector(P,.09),X=s(.261,.399)*w,L=X*s(.25,.356),H=be=>C.map(ne=>ne*be),V=s(-1,1),J=a.clone().multiplyScalar(.692).addScaledVector(U,.42).addScaledVector(y,.46).normalize(),Y=(be,ne,E,I,D)=>i(R.clone().addScaledVector(y,X*be).addScaledVector(O,ne*L).addScaledVector(U,L*E),J.clone().addScaledVector(O,ne*.641).addScaledVector(U,.927*(.36-be)).normalize(),H(D),.94,I,Math.abs(ne),V,c<13?0:(c-12)/19),G=Y(0,0,0,.02,.653),se=Y(.344,.907,.179,.41,1.063),ce=Y(.392,-.876,.014,.46,.986),F=Y(.646,0,-.314,.727,.952),ae=Y(.732,.801,.077,.837,1.084),B=Y(.692,-.826,-.18,.744,1.02),le=Y(.98,-.16,-.558,.937,1.17);p.push(G,se,ce,se,F,ce,se,ae,F,F,B,ce,ae,le,F,F,le,B)}}return r}function I1(){let{pin:t,idx:e,batch:o}=Na(),s=ut(6512),r=[.283,.178,.076];function i(p,f,u,c,x,d,a,n){let l=co(p,f,u),w=co(c,x,d),b=w.clone().sub(l),h=Is(b.clone().normalize()),m=N=>l.clone().addScaledVector(b,N).add(Co(n,.031*K(Ce*N),.111*K(Ce*N)*a)),v=(N,P,z,y,O,U)=>{let g=P.clone().cross(z).normalize();g.y<0&&g.negate();let C=y*s(.146,.252),R=s(-1,1),X=s(-.52,.468),L=(J,Y)=>{let G=K(Ce*J),se=O*1.49*Math.pow(G,.531)*(1.157-J*.419),ce=N.clone().addScaledVector(P,y*J).addScaledVector(z,Y*se).addScaledVector(g,C*G+(.323*Math.abs(Y)+X*Y*J)*se),F=g.clone().addScaledVector(P,.649*(2*J-1)).addScaledVector(z,-.373*Y).normalize(),ae=(.769+.252*J)*(Y?1.049:.936);return t(ce,F,U.map(B=>B*ae),1.29,.147+J*.823,Y,R)},H=L(0,0);for(let J=1;J<=2;J++){let Y=J/3,G=L(Y,-1),se=L(Y,0),ce=L(Y,1);J===1?e.push(H,se,G,H,ce,se):e.push(H-1,H,se,se,G,H-1,H,H+1,ce,ce,se,H),H=se}let V=L(1,0);e.push(H-1,H,V,H,H+1,V)},k=l;for(let N=0;N<9;N++){let P=m((N+1)/9);if(yn({pin:t,idx:e},k,P,a*(.011-94e-5*N),a*(.011-94e-5*(N+1)),r,3),N){let z=N%2===0?-1:1,y=N===8?P:k.clone().lerp(P,s(.13,.89)),U=P.clone().sub(k).normalize().multiplyScalar(s(.38,.78)).addScaledVector(h,N===8?.035:s(.652,1.1)*z);U.y+=s(-.746,.3),U.normalize();let g=Is(U);g.applyAxisAngle(U,s(-.587,.616));let C=s(.91,1.198),R=a*s(.178,.276)*(1-.256*(N/9)**2);v(y,U,g,R,R*s(.232,.344),[.354*C,.446*C,.102*C])}k=P}}return i(0,0,0,.684,-.119,.117,.893,.44),i(.223,.048,.041,.593,-.361,-.268,1,1.33),i(.376,.033,.065,.514,-.279,.557,.913,2.7),{batch:o}}function A1(t,e,o){let s=ut(9628);function r(f){return f.z<-5.064&&f.x>-5.52&&(f.x=-5.52+.427*Math.tanh((f.x+5.52)/.427)),f}function i(f,u,c,x=1){let d=f,a=u.length;for(let n=0;n<a;n++){let l=n/a,w=(n+1)/a,b=r(co(...u[n]));yn(e,d,b,.874*c*(1.071-l),.874*c*(1.071-w),Xn,7);let h=n===0?1:n===1?3:6,m=b.clone().sub(d).normalize(),v=Math.atan2(-m.z,m.x);for(let k=0;k<h;k++){let U=function(g,C,R){if(g.x>-6.314&&g.z<-4.375){let L=C-.268915,H=(-4.997-g.x)/R;if(.531+.527*$(L)>H){let V=Math.acos(ie((H-.531)/.527,-1,1));C=.268915+(K(L)<0?-1:1)*(V+.11*(Ce-V))}}let X=R*s(.635,1.334);o.push({p:g,s:R,h:X,twig:!0,cs:$(C),sn:K(C),sun:s(.648,1),sky:s(.61,1),dye:s(.647,1.064),reach:new Vt.Sphere(g,.939*me(R,X)+.082)})},N=d.clone().lerp(b,ie((.614+k)/h)),P=v+((k+n)%2?.97:-.97)+s(-.44,.51),z=r(N.clone().add(Co(P+1.571,s(.247,.69),s(-.11,.26)))),y=r(N.clone().lerp(z,.486).add(Co(P,.087,.065)));yn(e,N,y,.013,.0087,Xn,5),yn(e,y,z,.0087,.004,Xn,5);let O=s(.759,1.162)*x*.749;U(z,P+s(-.741,.71),O),k%4!==1&&U(y,P+(n%2?1:-1)*1.33,O*s(.748,1.25))}d=b}return d}i(t[2](.461),[[-7.259,2.497,1.331],[-6.985,2.471,.823],[-6.482,2.474,.29],[-6.173,2.647,-.223]],.076,.832),i(t[2](.659),[[-7.255,3.872,.354],[-6.963,4.094,-.534],[-6.473,4.325,-1.37],[-6.095,4.441,-2.118],[-5.467,4.217,-2.639]],.107,1.107),i(t[0](.701),[[-6.5681,3.5891,-8.2681],[-6.1448,3.8018,-7.5239],[-5.7093,3.7813,-6.3971],[-5.623,3.748,-5.528]],.078,.9828),i(t[1](.692),[[-8.857,2.042,-3.116],[-8.219,2.216,-2.551],[-7.755,2.65,-2.379]],.064,.716),i(t[6](.591),[[-7.5669,2.7748,10.3292],[-6.8927,2.983,10.9123],[-7.0066,3.8881,11.5525],[-6.968,4.296,11.981]],.074,.7834),i(t[2](.542),[[-7.117,3.146,.37],[-6.771,3.669,-.486],[-6.337,3.742,-1.364],[-6.19,3.804,-2.183]],.084,.898),i(t[2](.487),[[-7.553,2.818,.167],[-7.6,2.961,-.784],[-7.193,3.064,-1.52],[-7.238,3.284,-2.453],[-6.713,3.417,-2.918]],.073,.837),i(t[2](.465),[[-7.117,2.896,1.605],[-6.475,3.277,1.418],[-6.279,3.931,.917],[-5.799,3.817,.176]],.068,.746),i(t[1](.694),[[-9.2282,2.4889,-3.4504],[-8.9475,2.7748,-4.2114],[-8.3828,2.8852,-4.7738],[-7.6288,2.8137,-4.7103],[-7.188,2.66,-5.406]],.076,.7291),i(t[0](.752),[[-6.6799,3.5784,-7.7185],[-6.5825,4.3362,-7.0012],[-5.7866,4.9301,-6.0839],[-4.819,4.799,-5.879]],.061,1.0134),i(t[6](.791),[[-7.457,3.376,9.935],[-7.218,3.924,10.783],[-6.871,4.13,11.408],[-6.274,4.235,12.582]],.064,1.189),i(t[6](.397),[[-7.49,2.0287,10.3552],[-7.19,2.3231,10.6551],[-6.7947,2.5705,11.3448],[-6.545,3,11.995]],.092,.9086),i(t[0](.37),[[-6.953,2.45,-8.328],[-6.393,2.39,-8.138],[-5.663,2.56,-7.618],[-5.251,2.18,-7.318]],.068,.473),i(t[0](.513),[[-6.8058,3.3812,-8.1587],[-6.7501,3.5394,-7.6517],[-6.2936,3.7946,-6.8527],[-6.0051,3.4278,-6.2603],[-5.452,3.401,-5.758]],.058,.439),i(t[0](.451),[[-6.8862,3.1583,-7.9766],[-6.2773,3.4189,-7.5097],[-5.8549,3.6969,-7.0128],[-5.589,3.6752,-6.2676],[-5.181,3.525,-5.91]],.082,.5048),i(t[0](.456),[[-7.031,2.94,-9.331],[-6.613,3.027,-9.597],[-6.032,3.53,-9.421],[-5.527,3.516,-8.913],[-5.331,3.235,-8.576]],.074,.619),i(t[0](.382),[[-6.89,2.489,-8.422],[-6.941,2.524,-7.877],[-7.01,2.438,-7.297],[-6.746,2.481,-6.778]],.066,.488),i(t[1](.686),[[-8.7626,2.2897,-3.5032],[-8.2272,2.585,-4.0625],[-7.7457,3.1739,-4.3719],[-7.1896,3.2698,-4.2301],[-6.559,3.1877,-3.705]],.063,.4953),i(t[0](.503),[[-6.726,3.114,-8.829],[-6.206,3.485,-9.115],[-5.514,3.652,-8.663],[-5.115,3.888,-8.183]],.072,.551),i(t[0](.462),[[-7.128,2.828,-8.65],[-6.568,3.081,-8.688],[-5.934,2.996,-8.414],[-5.521,2.589,-7.868]],.061,.428);let p=i(t[1](.733),[[-8.2059,2.2507,-3.387],[-7.5964,2.5143,-3.7233],[-7.1464,2.8286,-4.1725],[-6.4587,3.1492,-4.2995],[-5.919,3.516,-3.915]],.077,.8245);i(t[0](.285),[[-7.126,1.896,-8.351],[-6.586,1.99,-7.764],[-6.097,2.236,-7.38],[-5.505,2.365,-6.99],[-5.044,2.254,-6.441]],.057,.841),i(t[1](.631),[[-8.492,3.095,-5.917],[-7.907,3.236,-5.52],[-7.419,3.167,-5.18],[-7.173,3.014,-4.701]],.067,.9018),i(t[1](.586),[[-8.315,2.859,-6.217],[-7.776,2.735,-6.16],[-7.334,2.759,-5.966],[-6.906,2.76,-5.622]],.071,.5341);{let f=p,u=co(-5.656,3.408,-4.201),c=co(-5.387,3.08,-4.315);yn(e,f,u,.007,.011,Xn,5),yn(e,u,c,.011,.005,Xn,5);let x=1.11,d=1.32,a=.632;o.push({p:c,s:x,h:d,twig:!0,cs:$(a),sn:K(a),sun:.85,sky:.763,dye:.913,reach:new Vt.Sphere(c,.939*me(x,d)+.082)})}}function E1(t,e){let o=Na(),s=[],r=ut(50132),i=[],p=[],f=[],u=(l,w)=>l.map(b=>b*w);function c(l,w,b,h,m){yn(o,l,w,b,h,u(Xn,r(.869,1.082)),m)}for(let l of t){let{x:w,z:b,y:h,h:m,w:v,a:k}=l,N=r(-1,1),P=g=>co(w+v*g*(.35*N+.118*$(9*g)),h+m*3.76*g,b+v*(g*.169+K(g*7.92)*.069));f.push(P);let z=[],y=l.y>=-.127&&m>.615;if(y)for(let g=0;g<9;g++)c(P(g/9),P((g+1)/9),v*(.192-.017*g),v*(.179-.017*g),8);let O=y?13:9;for(let g=0;g<O;g++){let C=k+g*ki+r(-.26,.213),R=g/(O-1),X=r(1.096,1.535)*v*(1.096-.851*R*R),L=P(.385+.56*R).add(Co(C,X,m*(.914+.22*R+r(-.392,.288)))),H=P(.322+.426*R),V=H.clone().lerp(L,.497).add(Co(C+.945,r(.043,.201),r(-.216,.197))),J=V.clone().lerp(L,.59).add(Co(C-1.62,.073,.037));y&&(c(H,V,v*.087,v*.057,6),c(V,J,v*.061,v*.04,5),c(J,L,v*.045,v*.011,5));let Y=r(.813,1.218)*l.shade*(l.edge?1.25:1);for(let G=0;G<3;G++){let se=G===0?0:G===1?-1:1,ce=se?V:J,ae=se?(se?J:L).clone().add(Co(C+se*r(.93,1.63),r(.348,.736)*v,r(-.428,.247)*m)):L;if(y&&se){let I=ce.clone().lerp(ae,.62).add(Co(C+2.27*se,.067,-.093));c(ce,I,v*.037,v*.026,4),c(I,ae,v*.029,.008,4)}let B=r(.442,.783)*(se?.894:1)*(l.loft??1),le=m*B*r(.661,1.019),be=v*B*r(.861,1.174),ne=r(0,Ie),E={p:ae,s:be,h:le,sn:K(ne),cs:$(ne),dye:Y*r(.859,1.074),reach:new Vt.Sphere(ae,me(le,be)*1.126+.077)};s.push(E),z.push(E)}}let U=new Vt.Sphere().makeEmpty();for(let g of z)U.union(g.reach);i.push({brush:z,extent:U})}A1(f,o,p);let x=co(),d=s.concat(p),a=new Map;function n(l,w){let b=l+","+w;return a.has(b)||a.set(b,[]),a.get(b)}for(let l of d){let w=Be(l.p.x/4),b=Be(l.p.z/4);for(let h=w-1;h<=w+1;h++)for(let m=b-1;m<=b+1;m++)n(h,m).push(l)}for(let l of d){let w=0,b=0;for(let h of n(Be(l.p.x/4),Be(l.p.z/4))){if(l===h)continue;let m=h.p.y-l.p.y;if(m<-.92||m>3.94)continue;x.subVectors(h.p,l.p);let v=x.lengthSq();if(v>14.37)continue;let k=x.dot(e),N=h.twig?h.s*.286:h.s;if(k>.047){let z=N+(l.twig?.112:.28)*l.s+.167*k,y=(v-k*k)/(z*z);y<2.21&&(w+=.853*me(0,1-y*.662)**2)}let P=N*N;b+=P/(P+v+(l.twig?.124:1.32)*l.s*l.s)*S(-.68,.865,m)}l.sky=.168+.832*Jt(-.408*b),l.sun=l.twig?l.sun*(.151+.849*Jt(-1.189*w)):Jt(-2.164*w)}return{clumps:s,clusters:i,forks:o,grafts:p}}function Si(t,e){let{clumps:o,clusters:s,forks:r,grafts:i}=E1(t.tree,e.sun),p=new Vt.ShaderMaterial({uniforms:e.uniforms,vertexShader:H1,fragmentShader:Y1,side:Vt.DoubleSide,blending:Vt.NoBlending}),f=new Vt.Group;function u(l,w){let b=new Vt.Mesh(l.batch(w),p);b.frustumCulled=!1,b.renderOrder=8,f.add(b);let h=new Array(w),m=!1,v=P=>{let z=b.geometry.instanceCount++;if(h[z]===P)return;h[z]=P,m=!0;let{p:y,s:O,h:U,cs:g,sn:C,sun:R,sky:X,dye:L}=P,{origin:H,volume:V,exposure:J}=b.geometry.attributes;H.setXYZW(z,y.x,y.y,y.z,1),V.setXYZW(z,O,U,g,C),J.setXYZW(z,R,X,L,0)},k=()=>b.geometry.instanceCount=0,N=()=>{let P=b.geometry.instanceCount;if(b.visible=P>0,!!m&&(m=!1,P))for(let z of["origin","volume","exposure"]){let y=b.geometry.attributes[z];y.clearUpdateRanges(),y.addUpdateRange(0,P*4),y.needsUpdate=!0}};return k(),{mesh:b,add:v,reset:k,show:N}}let c=u(r,1);c.add({p:co(),s:1,h:1,cs:1,sn:0,sun:.23,sky:.4,dye:1}),c.show();let x=u(zi(31,10,7),o.length),d=u(I1(),i.length),a=u(zi(13,10,7),o.length);function n(l,w){let b=l.position;x.reset(),a.reset(),d.reset();for(let h of i)w.intersectsSphere(h.reach)&&d.add(h);for(let h of s)if(w.intersectsSphere(h.extent))for(let m of h.brush){if(!w.intersectsSphere(m.reach))continue;(b.distanceToSquared(m.p)<312*m.s*m.h?x:a).add(m)}x.show(),a.show(),d.show(),c.mesh.visible=x.mesh.visible||a.mesh.visible||d.mesh.visible}return{root:f,frame:n,clumps:o,layers:[c,x,a,d]}}var Ki=[-1,1].flatMap(t=>[[t*1.226,9.164,.562,.339,"hosta"],[t*1.905,9.197,.584,.548,"box"],[t*2.559,9.118,.643,.4,"salvia"],[t*3.207,5.331,.526,.367,t<0?"hosta":"salvia"]]),Fn=["hosta","ground","plume","foxglove","salvia","fern","allium","bush","climbing","ivy","topiary","hedge","may"];function Wi(t=13758){let e=ut(t),o=a=>a[Math.floor(e(0,a.length))],s=Object.fromEntries([...Fn,"tree"].map(a=>[a,[]]));function r(a,n,l,w=1,b=w,h=-.037,m=e(0,Ie),v=0,k=1){let N=e(-1,1),P=e(.841,1.165);a==="ivy"&&(h+=1.722*(1-b)),s[a].push({x:n,z:l,y:h,w,h:b,a:m,seed:N,shade:P,variant:v,pad:k})}let i=(a,n)=>Math.hypot(a+1.6,n-3.645);for(let a of[-1,1]){let n=a<0?Ce*.5:-Ce*.5;for(let l=0;l<25;l++){let w=-4.291+l*.377+e(-.119,.106),b=a<0,h=me(0,Math.abs(w)-3.129),m=o(b?["ground","ground","hosta","ground","salvia","fern"]:["fern","hosta","hosta","plume","ground","ground"]),v=m==="ground"?e(.759,1.43):e(.572,.992);r(m,a*e(3.695,3.795),w,v,v),(m!=="ground"||e()<.51)&&r("ground",a*e(3.731,4.031),w+.202,e(.734,1.38));let k=w+e(-.119,.192),N=o(b?["salvia","salvia","bush","bush","plume","fern","ground"]:["fern","bush","bush","allium","allium","salvia","hosta"]),P=e(.924,1.41);if(r(N,a*e(4.002,4.281),k,P,P,-.033,e(0,Ie),N==="bush"&&(!b||e()<.37)?1:0),l%2===1&&Math.abs(k)<4.2){let z=b?e(.73,1):e(.686,1.026),y=b?2:e()<.69?1:2;for(let O=0;O<y;O++){let U=a*e(4.472,4.816),g=O?z*e(.683,.924):Math.min(1.046,z*1.129);r("foxglove",U,k+(O?.256:0),e(.82,1.14),g,-.034,n+e(-1.56,1.13),e()<.376?1:0)}}else r(o(["hosta","fern","salvia","ground"]),a*e(4.422,4.766),w,e(1,1.46));r("ground",a*e(4.279,4.767),k+.08,e(1.21,1.76))}r("climbing",a*4.638,-5.169,1,.961,-.031,-.14*a,1),r("climbing",a*4.723,-5.21,.83,.898,-.004,-a*.369,.939),r("bush",a*4.492,-4.879,1.398,1.521,-.013,-a*.37,1);for(let l=0;l<4;l++)r("ground",a*e(4.359,4.81),e(-5.113,-4.61),e(.972,1.487))}let p=["salvia","bush","plume","salvia","bush","hosta","plume","allium","bush","plume","salvia","plume","bush","salvia","salvia","plume","bush","salvia","plume"];for(let a=0;a<p.length;a++){let n=p[a],l=(a-9)*.371+e(-.062,.062),w=n==="bush"?e(.843,1.02):n==="salvia"?e(.657,.923):n==="allium"?.741:e(.862,1.31);r(n,l,e(-4.36,-4.066),e(.786,1.187),w),e()<.5&&r(n,l+.183,e(-4.37,-3.98),e(.624,.936),.727*w);let b=o(["hosta","ground","ground","ground","ground","ground","fern"]);r(b,l+.063,e(-3.949,-3.817),e(.684,1.014),b==="ground"?e(.72,1.311):e(.45,.792)),r("ground",l-.115,e(-4.14,-3.881),e(.832,1.114)),r("ground",l+.112,e(-4.371,-4.188),e(.887,1.33))}for(let a=0;a<21;a++){let n=(a-10)*.331+e(-.057,.057);for(let l=0;l<3;l++){let w=3.839+.382*l+e(-.077,.075),b=.13+.87*S(.19,1.228,i(n,w)),h=l===0?"ground":o(["ground","hosta","ground","fern","ground","ground","salvia","plume","bush"]),m={ground:1.29,plume:.79,fern:.473,hosta:.828,salvia:.58,bush:.632}[h]*e(.613,1.074)*b;r(h,n+e(-.092,.092),w,e(.673,1.027),m),l!==0&&r("ground",n+e(.054,.183),w-.113,e(.714,1.194),b*e(.773,1.207))}}for(let[a,n,l,w,b]of Ki){let h=.021+.884*w;b==="box"?r("topiary",a,n,1,.96,h):r(b,a,n,l*(b==="hosta"?2.422:2.082),e(1.109,1.448),h),b==="salvia"&&r("hosta",a,n,l*2.216,.96,h),b==="hosta"&&r("salvia",a,n+.06,.834,.921,h)}for(let a=0;a<17;a++){let n=-4.931+a*.981;r("hedge",5.538,n,e(.995,1.047),e(.765,.833),1.683,-Ce/2),a!==0&&r("ivy",5.018,n+e(-.165,.15),e(.893,1.223),e(.673,1.009),0,-Ce/2+e(-.03,.023))}for(let a=0;a<=10;a++)r("hedge",a*.984-4.92,11.438,1.063,e(1.249,1.363),1.89,Ce);for(let a=0;a<6;a++){let n=[-4.13,-2.97,-1.145,1.09,2.93,4.176][a],l=[.598,.803,.742,.72,.808,.583];r("climbing",n,10.693,e(.873,1.133),l[a],-.027,Ce+e(-.113,.114),e(.19,.515)),r("climbing",n+.487,10.717,e(.867,1.126),l[a]*.9,-.021,Ce+e(-.242,.231),e(.15,.73))}for(let a=0;a<23;a++){let n=-4.78+.431*a;r(o(["bush","salvia","foxglove","fern","ground","hosta"]),n,e(9.986,10.311),e(1.12,1.742),e(.824,1.265)),r("ground",n+e(-.139,.117),e(10.213,10.586),e(1.227,1.973)),r("fern",n+e(-.158,.107),e(9.808,10.061),e(.734,1.672),e(.775,1.65))}for(let a=0;a<=7;a++)r("tree",-e(6.918,8.35),-6.081+a*2.598,e(.89,1.364),e(.841,1.315),0);for(let a=0;a<=4;a++)r("tree",-6.743+a*3.725,e(13.729,16.844),e(.816,1.281),[.813,.716,.737,.821,.989][a],0);for(let a=0;a<4;a++)r("tree",e(7.58,9.91),e(9.93,14.46),e(.769,1.145),e(.667,.925),0);e=ut(t^2855395808);for(let a=0;a<59;a++){let n=a*.118-3.424;r("ground",n,e(-4.136,-3.811),e(1.002,1.563),e(.871,1.437));let l=e(3.845,4.541);r("ground",n,l,e(1.171,1.558),(.26+.74*S(.036,.657,i(n,l)))*e(1.002,1.451))}for(let a=0;a<77;a++){let n=-4.924+a*.128;r("ground",n,e(9.794,10.487),e(1.239,2),e(1.416,2.438));for(let l of[-1,1]){let w=-4.421+a*.119;r("ground",l*e(3.779,4.126),w,e(1.123,1.584),e(1.124,1.992)),r("ground",l*e(4.214,4.782),w,e(1.457,2.081),e(1.282,2.397))}}for(let a=0;a<10;a++){let n=a*1.982-6.16;r("tree",-e(9.016,10.714),n,1.347,e(.568,.895),-.856),r("hedge",-6.351,n+.219,1.934,e(.617,1.089),1.07,Ce/2),r("hedge",-6.309,n+.217,1.994,2.135,-.055,Ce/2)}for(let a of s.tree)a.x<0&&a.z<-.9&&(a.y===0?(a.w*=.768,a.z<-5?a.z-=1.732:(a.z+=1.62,a.h*=1.368)):a.y-=.535);e=ut(t^3598363579);for(let a=0;a<5;a++)r("tree",-e(8.638,9.775),e(-9.685,-4.981),e(.587,.884),e(.312,.492),e(-.116,.243));Object.assign(s.tree[0],{z:-8.897,x:-7.436,h:1.496,w:.689}),Object.assign(s.tree[1],{z:-6.155,x:-8.919,w:.924,h:1.304}),Object.assign(s.tree[2],{z:2.029,x:-7.728,w:.913,h:1.359}),Object.assign(s.tree[3],{z:3.718,x:-9.81,w:.935,h:1.02}),Object.assign(s.tree[6],{x:-7.448,z:9.43,h:1.48,w:.715}),Object.assign(s.tree[7],{x:-8.124,z:13.36,h:1.436,w:.832});for(let a of[0,6,7])s.tree[a].loft=.561;s.tree[1].loft=.618;for(let a of s.hedge)a.x<-5.99&&a.z<-.9&&(a.y-=.42);for(let[a,n,l,w,b]of[[-8.816,-.021,-11.417,.618,1.313],[-10.806,-.137,-12.27,.581,1.472],[-10.524,.696,-8.749,.578,1.075]])r("tree",a,l,b,w,n),s.tree[s.tree.length-1].edge=!0;Object.assign(s.tree[29],{x:-9.421,y:.231,z:-7.441,h:.464,w:.876}),Object.assign(s.tree[30],{x:-9.432,y:.398,z:-8.435,h:.471,w:.929}),Object.assign(s.tree[8],{x:-6.11,y:0,z:15.15,h:.921,w:.843}),Object.assign(s.tree[9],{x:-4.854,y:0,z:16.031,h:1.032,w:.874}),Object.assign(s.tree[10],{x:.085,y:0,z:16.283,h:.939,w:.967}),Object.assign(s.tree[11],{x:4.52,y:0,z:15.697,h:.794,w:.744}),Object.assign(s.tree[12],{x:8.644,y:0,z:15.573,h:1.067,w:.861}),Object.assign(s.tree[13],{x:8.621,y:0,z:13.311,h:.835,w:.8568}),Object.assign(s.tree[14],{x:8.414,y:0,z:14.255,h:.787,w:.7784}),Object.assign(s.tree[15],{x:9.77,y:0,z:10.412,h:.822,w:.9853}),Object.assign(s.tree[16],{x:9.579,y:0,z:12.698,h:.894,w:.8715}),Object.assign(s.tree[26],{x:-9.773,y:-.624,z:14.067,h:.797,w:.881}),e=ut(t^213226);for(let[a,n,l,w,b]of Ki)if(b!=="box")for(let h=0;h<3;h++){let m=2.094*h+e(-.334,.382);r("ground",a+.174*l*K(m),n+.174*l*$(m),e(.699,.9)*l,e(.451,.616),.022+w*.885)}e=ut(t^741343);for(let[a,n]of[[-3.122,-4.043],[-2.367,-3.928],[-1.299,-3.92],[-.571,-4.157],[.274,-4.047],[1.317,-3.911],[2.306,-3.966],[3.173,-3.951]])r("may",a,n,e(.856,1.109),e(.926,1.148),-.024,e(-.693,.524));for(let a of s.plume)a.z<-3.66&&Math.abs(a.x)<3.579&&(a.h=Te(a.h,1.042));for(let a of s.salvia)a.z<-3.65&&Math.abs(a.x)<3.556&&(a.h=Te(1.012,a.h*1.167));e=ut(t^3817329);for(let a of s.ivy)a.variant=e(-.216,.243),a.w*=e(.93,1.147),a.z>2.126&&a.z<2.93&&(a.variant=.143),a.z>10.064&&(a.variant=-.34);for(let[a,n,l]of[[-4.634,.18,.617],[-2.596,-.149,.388],[-.613,.175,.96],[1.626,-.27,.485],[3.31,.133,.91],[5.357,-.312,.734],[6.483,.242,.467],[9.262,-.183,.81]])r("ivy",4.994,a,e(.831,.92),l,0,-Ce*.5+e(-.022,.024),n);let f=s.climbing.filter(a=>a.z>10);[[-4.206,.546,.085],[-3.716,.678,.062],[-3.291,.827,.077],[-2.062,.795,-.047],[-1.887,.721,.053],[-1.119,.636,-.022],[.704,.691,.062],[1.752,.725,-.078],[2.18,.599,.057],[2.751,.795,.051],[3.629,.864,-.04],[4.183,.625,-.038]].forEach(([a,n,l],w)=>{Object.assign(f[w],{x:a,h:n,cane:l,variant:e(.252,.647)})});for(let a of s.foxglove)a.z>9.7&&ze(a.x)<.667&&(a.x+=Math.sign(a.x)*1.574,a.h*=.857);for(let a of[-1,1]){let n=a<0?Ce*.5:-Ce*.5;for(let l=0;l<5;l++)r("hosta",a*(2.736+l*.242),e(4.565,4.753),e(.798,1.228),e(.697,.921)),r("ground",a*(3.436+l*.334),e(4.587,4.782),e(1.281,1.956),e(1.437,1.965));for(let[l,w,b,h,m,v]of[[3.66,4.627,"salvia",1.332,1.12,0],[3.875,4.219,"fern",1.126,1.187,0],[3.584,4.177,"bush",.893,1.29,1],[4.231,4.54,"foxglove",1.178,.967,a<0?0:1],[4.723,4.746,"foxglove",.942,1.032,a<0?.91:0],[4.55,4.293,"foxglove",.871,.768,0],[4.153,4.559,"fern",1.341,1.386,0],[3.723,3.691,"may",1.051,1.092,0],[4.017,3.809,"bush",1.134,1.554,.891]])r(b,a*l,w,h,m,-.031,n+e(-.628,.792),v);for(let l=0;l<8;l++)r("salvia",a*e(2.274,4.831),e(9.832,10.291),e(1.253,1.632),e(1.219,1.965))}for(let a of s.salvia)a.z<-3.64&&ze(a.x)<3.51&&(a.h=Te(a.h,.964));for(let a of s.plume)a.z>3.64&&ze(a.x)<3.51&&(a.h=Te(a.h,.759));for(let a of s.foxglove)a.h=Te(a.h,1.047);for(let a of s.hedge)a.x>5.24&&a.z<10.494&&(a.h=Te(.808,a.h),a.x+=.021*a.seed-.024),(a.x>5.24||a.z>10.97)&&(a.seed>.13&&(a.a+=Ce),a.w*=1+.049*a.seed,a.a+=.032*K(8.138*a.z+11.032*a.x));for(let a of["ground","plume","hosta","fern","salvia","bush"])for(let n of s[a]){if(ze(n.x)>3.51||n.z<3.65||n.z>4.836)continue;let l=1-S(3.765,4.173,n.z);n.h*=1-(.472+(.767-.472)*l),n.w*=1-.12*l}e=ut(t^57243);for(let a of[-1,1])for(let n=0;n<49;n++){let l=3.624+e(-.021,.063),w=-3.539+n*.145+e(-.046,.038);r("ground",a*l,w,e(.614,.964),e(.681,1.589))}let u=s.foxglove,c=u.filter(a=>a.x<-4.1&&a.z<-.363);for(let[a,n,l,w,b,h,m]of[[0,-4.396,-3.369,1.046,.948,.826,1.587],[1,-4.374,-3.729,.943,.885,.101,.582],[2,-4.357,-4.117,.944,.878,0,.261],[3,-4.834,-2.814,.572,.934,0,.697],[4,-4.716,-2.074,.778,1.033,.075,1.976],[5,-4.528,-1.808,.575,.91,.934,.914]])c[a]&&Object.assign(c[a],{x:n,z:l,h:w,w:b,variant:h,a:m});for(let a of s.bush)a.x<-4.1&&a.z<-2.012&&a.z>-4.659&&(a.h*=.684,a.w*=.826,a.variant=.346);for(let a of s.may)a.z<0&&(a.h*=.494,a.w*=.494,a.shade*=.79);for(let a of["plume","salvia","bush"])for(let n of s[a])ze(n.x)<3.53&&n.z<-3.65&&(a==="bush"&&(n.h=Te(1.154,n.h*1.517),n.a*=.251,n.w*=1.306,n.variant=.042),a==="plume"&&(n.h=me(.806,Te(1.055,n.h)),n.shade*=1.076),a==="salvia"&&(n.h=me(.832,Te(.963,n.h*1.236)),n.w*=1.176));let x=s.plume.find(a=>a.x<-4.1&&a.z<-3);x&&Object.assign(x,{x:-3.856,z:-3.819,w:1.091,h:1.087}),e=ut(t^840786);for(let a of[-1.652,-.813,-.112,.576,1.292,1.737,2.577,3.246])r("salvia",a,-4.284+e(-.137,.122),e(.977,1.23),e(.882,.96));for(let a of s.climbing)if(a.z<0){let n=Math.sign(a.x),l=a.h<.948;a.x=n*(l?4.697:4.636),a.a=-n*(l?.833:.479),a.cane=n*(l?.008:-.008),a.w*=l?.902:.948,a.shade*=.867,a.h=l?.801:.955}s.foxglove=u.filter(a=>a.x<0||a.z>-3.056),s.allium=s.allium.filter(a=>a.z<1.76||a.z>4.266);for(let a of s.allium)a.x>3.5&&(a.z<-2.577&&Object.assign(a,{x:4.427,z:-2.147,w:1.099,h:1.146}),a.z>1.2&&a.z<1.76&&Object.assign(a,{x:4.239,z:1.238,h:1.291,w:1.299}));let d=u.filter(a=>a.x>3.5&&a.z>1.23&&a.z<3.346);d.length===4&&(Object.assign(d[0],{x:4.768,z:1.372,h:1.026}),Object.assign(d[1],{x:4.683,z:2.651,h:.578}),Object.assign(d[2],{x:4.544,z:2.867,h:.562}),Object.assign(d[3],{x:4.408,z:3.037,h:.825})),r("fern",4.259,2.629,1.574,2.082,-.029,-1.219),r("fern",4.144,2.382,1.446,1.166,-.011,-1.497),r("fern",4.472,2.336,1.529,1.731,-.024,-2.147),r("may",4.028,1.124,1.329,1.754,-.026,-2.386),r("may",3.938,1.882,1.127,1.664,-.026,-1.321),r("salvia",4.181,3.336,1.201,1.613,-.032,.567);for(let a of s.salvia)a.z<-4.035&&a.x>.24&&a.x<.834&&(a.variant=.51,a.h=.962,a.w*=1.42);for(let a=0;a<32;a++){let n=-3.386+a*.2185;r("ground",n,-4.349+e(-.068,.033),e(1.191,1.545),e(1.893,2.47))}for(let a of[-3.207,-2.597,-1.494,-.244,.976,1.938,2.279])r("salvia",a,-4.18+e(-.207,.117),e(1.097,1.325),e(.786,.959));r("fern",4.023,1.893,1.334,1.81,-.026,-1.387);for(let a of[-1,1])r("salvia",a*4.363,-4.548,1.647,1.109,-.021,-a*.901);return s}var Q1=`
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
}`,_1=`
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
}`;function As(t,e){let o=t.attributes.skin.array,s=t.index.array,r=new Uint32Array(Fn.length),i=new Uint8Array(Fn.length);for(let f=0;f<s.length;f+=e){let u=o[s[f]*4];r[u]+=e;for(let c=0;c<e;c++)s[f+c]>=65535&&(i[u]=1)}let p=Fn.map((f,u)=>new(i[u]?Uint32Array:Uint16Array)(r[u]));r.fill(0);for(let f=0;f<s.length;f+=e){let u=o[s[f]*4],c=p[u],x=r[u];for(let d=0;d<e;d++)c[x+d]=s[f+d];r[u]+=e}return p}function Es(t,e,o){let s=new kt.InstancedBufferGeometry;Object.assign(s.attributes,t.attributes),s.setIndex(new kt.BufferAttribute(e,1)),s.boundingSphere=t.boundingSphere,s.instanceCount=o,s.userData.order=new Array(o);for(let r of["iRoot","iSize","iAir"]){let i=new kt.InstancedBufferAttribute(new Float32Array(o*4),4);i.setUsage(kt.DynamicDrawUsage),s.setAttribute(r,i)}return s}var $1=["iRoot","iSize","iAir"];async function Li(t,e){let o=Wi(),s=(y={})=>new kt.ShaderMaterial({uniforms:{...t.uniforms,uFibres:{value:!!y.LINT}},defines:y.SHADE?{SHADE:1}:{},blending:y.LINT?kt.NormalBlending:kt.NoBlending,vertexShader:Q1,fragmentShader:y.SHADE?"void main(){gl_FragColor=vec4(1.);}":_1,transparent:!!y.LINT,depthWrite:!y.LINT}),r=[s(),s({LINT:1}),s({SHADE:1})];t.prepare?.(r);let i=await Vo("herbarium",1242,.203,1.078,1,{plush:!1}),p=As(i.garden,3),f=As(i.plain,3),u=As(i.ends,2),c=As(i.caster,3),x=new kt.Group,d=new kt.Group,a=Si(o,t);x.add(a.root),t.scene.add(x),t.scenery.add(d);let n=[.39,.271,.329,.732,.39,.468,.385,.444,1.42,1.09,.592,.84,.322],l=[.173,.104,.189,.584,.273,.236,.328,.259,1.309,.936,.435,.241,.182],w=[.061,.052,.084,.033,.059,.059,.068,.044,.004,.001,.009,.002,.09];function b(y,O,U,g=1){let{attributes:C,userData:R}=O.geometry;if(R.order[U]===y){C.iAir.array[U*4+3]!==Math.fround(g)&&(C.iAir.setW(U,g),R.fade=!0);return}R.order[U]=y,R.dirty=!0,C.iRoot.setXYZW(U,y.x,y.y,y.z,y.seed),C.iSize.setXYZW(U,y.w,y.h,y.cs,y.sn),C.iAir.setXYZW(U,y.variant,y.sway,y.shade,g)}function h(y){return y.frustumCulled=!1,y}let m=Fn.map((y,O)=>{let U=o[y],g=U.length,C=Es(i.plain,f[O],g),R=h(new kt.Mesh(C,r[0])),X=h(new kt.Mesh(Es(i.garden,p[O],g),r[0])),L=h(new kt.LineSegments(Es(i.ends,u[O],g),r[1])),H=h(new kt.Mesh(Es(i.caster,c[O],g),r[2]));L.renderOrder=3,x.add(R,X,L),d.add(H);let V=0;for(let J of U){let{x:Y,y:G,z:se,w:ce,h:F,a:ae}=J,B=(J.cane||0)*3.616,le=new kt.Vector3(Y+B,G+l[O]*F,se);J.sphere=new kt.Sphere(le,n[O]*me(ce,F)+.05+ze(B)*.7),J.cs=$(ae),J.sn=K(ae),J.sway=y==="climbing"?J.cane||0:w[O],b(J,H,V++)}return{key:y,clump:R,coarse:X,lint:L,caster:H,plants:U}}),v=new kt.Vector3,k=new kt.Vector3,N=new kt.Vector3;function P(y,O){if(y.visible=O>0,!O)return;let U=y.geometry;U.instanceCount=O;let g=U.userData;if(!(!g.dirty&&!g.fade)){for(let C of $1){if(!g.dirty&&C!=="iAir")continue;let R=U.attributes[C];R.clearUpdateRanges(),R.addUpdateRange(0,O*4),R.needsUpdate=!0}g.dirty=g.fade=!1}}function z(y,O){let U=y.position;a.frame(y,O);let{s:g}=e;k.set(g.x,.799,g.z);let C=v.subVectors(k,U).length();v.normalize();for(let{key:R,clump:X,coarse:L,lint:H,plants:V}of m){let J=0,Y=0,G=0;for(let se of V){let ce=se.sphere;if(!O.intersectsSphere(ce))continue;let F=1,ae=N.subVectors(ce.center,U).length(),B=N.dot(v);if(B<C+.32){let E=N.addScaledVector(v,-ie(B,0,C)).length();F=S(ce.radius*.52,ce.radius+.25,E)*S(.08,ce.radius*.91,ae)}if(F<.012)continue;let be=(R==="ground"?3.36+ce.radius*.317:4.128+ce.radius)+se.seed*.576,ne=S(be-.388,be+.388,ae);ne<.001||F<.999&&ne<.5?b(se,X,J++,F):ne>.999||F<.999?b(se,L,G++,F):(b(se,X,J++,1-ne),b(se,L,G++,-ne)),ae<4.864&&b(se,H,Y++,F*S(4.864,3.826,ae))}P(X,J),P(L,G),P(H,Y)}}return{frame:z,root:x,cast:d,beds:m,rows:o,trees:a}}import*as Ct from"../vendor/three.module.min.js";var Ti=`
 uniform float uDusk,uGust;
 float tungsten(vec2 fixture){
   float t=uDusk-fixture.x;
   return smoothstep(-.038,.017,t)*(.986+.011*sin(3.137*uGust+fixture.y)+.35*exp(-3427.*t*t));
 }
`;function Zi(t){let e=ut(9771),o=(...v)=>new Ct.Vector3(...v),s=[],r=[],i=[],p=[],f=[],u=[],c=(v,k,N,P)=>{s.push(v.x,v.y,v.z),r.push(k.x,k.y,k.z),i.push(N),p.push(...P)};function x(v,k,N,P){let y=(P?.481:.497)*k;function O(X){let L=(P?1.689:2.534)-N*(.5-.5*$(X*Ce*(P?10:8)))-.011*K(X*Ie*9);return P?o(4.77-.026*K(X*13),L,v+X*y):o(v+X*y,L,-5.134+.026*$(X*19))}let U=o(0,1,0),g=P?o(-1,0,0):o(0,0,1),C=s.length/3,R=7*k;for(let X=0;X<=R;X++){let L=X/R,H=O(L);for(let V=0;V<6;V++){let J=Ie*V/6+X*.71,Y=g.clone().multiplyScalar($(J)).addScaledVector(U,K(J));c(H.clone().addScaledVector(Y,.0071),Y,-2,[0,0]);let G=C+X*6+V,se=G+(V===5?-5:1);X&&f.push(G,se,G-6,se,se-6,G-6)}}for(let X=0;X<k;X++){let L=(X+.5)/k,H=O(L),V=[.282+.38*(P?.54+.46*L:.54*L)+e(-.012,.022),e(0,Ie)],J=e(.964,1.075),Y=e(-.117,.128),G=e(.067,.084),se=B=>H.clone().add(o(B*Y,-B*J,.049*B*$(X))),ce=se(G);u.push([ce,V,J]);let F=[[0,.009,-2],[.023,.011,-2],[.024,.018,-1],[G-.026,.0171,-1],[G-.019,.019,.76],[G-.009,.025,.93],[G+.004,.026,1.04],[G+.019,.0193,.95],[G+.026,.009,.85],[G+.027,2e-4,.754]],ae=s.length/3;for(let B=0;B<F.length;B++){let[le,be,ne]=F[B];for(let E=0;E<9;E++){let I=E*Ie/9+V[1]+.214*B,D=o(K(I),ne>0?(G-le)/.022:0,$(I)),ee=se(le).addScaledVector(o(D.x,0,D.z),be*J);c(ee,D.normalize(),ne,V);let _=ae+B*9+E,te=_+(E===8?-8:1);B&&f.push(_,te,_-9,te,te-9,_-9)}}}}x(-4.714,19,.067,!1),x(-5.196,33,.081,!0);let d=new Ct.BufferGeometry,a=(v,k)=>new Ct.Float32BufferAttribute(v,k);d.setAttribute("position",a(s,3)),d.setAttribute("normal",a(r,3)),d.setAttribute("part",a(i,1)),d.setAttribute("socket",a(p,2)),d.setIndex(f);let n=new Ct.ShaderMaterial({uniforms:t.uniforms,side:Ct.DoubleSide,vertexShader:`
    attribute vec2 socket;attribute float part;
    varying vec3 vNormal;varying vec3 vP;varying float vPart,vLight;
    ${Ti}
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
    }`}),l=new Ct.Mesh(d,n);for(let v=-1;v<=1;v++){let k=1.521+[-.008,.011,-.002][v+1];u.push([o(-2.347+v*.474,k,-6.558),[.404,v],-1.73])}u.push([o(0,1.625,-8.027),[.346,0],-2.37],[o(4.347,1.354,-6.769),[.48,0],-3.17]);let w=new Ct.InstancedBufferGeometry().copy(new Ct.PlaneGeometry(.5,.5));w.instanceCount=u.length;let b=new Ct.InstancedBufferAttribute(new Float32Array(u.flatMap(([v,k,N])=>[...v.toArray(),N])),4),h=new Ct.InstancedBufferAttribute(new Float32Array(u.flatMap(([v,k])=>k)),2);w.setAttribute("bulb",b),w.setAttribute("socket",h);let m=new Ct.Mesh(w,new Ct.ShaderMaterial({uniforms:t.uniforms,transparent:!0,depthWrite:!1,blending:Ct.AdditiveBlending,vertexShader:`
      attribute vec4 bulb;attribute vec2 socket;
      varying vec2 vLens;varying float vHeat,vRoom;
      ${Ti}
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
      }`}));return m.frustumCulled=!1,m.renderOrder=9,t.scene.add(l,m),{row:l,glow:m,frame(){m.visible=t.uniforms.uDusk.value>.215}}}import*as Et from"../vendor/three.module.min.js";import*as uo from"../vendor/three.module.min.js";var el=`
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
}`,tl=`
uniform sampler2D uNap,uCloth;
uniform float uDusk,uLate;
varying vec3 vP,vDye;
varying vec2 vFold;
varying float sky;
${Kn}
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
}`;function Vi(t){let e=new uo.InstancedBufferGeometry,o=[0,0,0],s=[],r=20;for(let b=0;b<4;b++)for(let h=0;h<r;h++){let m=Ie*(h+.238*b)/r,v=[.407,.731,.927,1.067][b];o.push($(m)*v,K(m)*v,v);let k=1+b*r+h,N=h===r-1?k+1-r:k+1;b?s.push(k-r,k,N,N,N-r,k-r):s.push(0,k,N)}e.setAttribute("position",new uo.Float32BufferAttribute(o,3)),e.setIndex(s);let i=ut(88377),p=[],f=[],u=[[-20.41,9.63,9.87,2.55],[-7.31,13.1,6.05,2.47],[7.56,9.88,8.174,4.98],[21.4,11.493,5.46,2.893],[28.935,12.47,3.182,1.678],[45.6,8.06,9.08,2.19],[69.435,12.77,12.88,4.083],[98.73,8.326,11.74,3.943],[121.968,6.996,6.235,2.424],[153.473,8.94,13.225,4.124],[171.74,7.862,10.154,4.16],[185.627,7.615,11.284,4.216],[201.625,10.81,14.448,5.343],[226.553,9.526,11.311,3.997],[277.875,8.328,12.424,4.747],[314.957,12.43,13.407,5.328],[28.673,9.61,2.509,.994],[22.716,8.759,2.156,.713],[17.06,8.44,6.131,2.358],[165.68,6.89,7.541,2.552],[198.377,6.61,5.726,2.232],[14.858,12.771,15.126,2.516,.97],[23.15,9.173,7.541,1.571,.532],[27.065,14.982,13.332,3.473,.994],[28.09,8.046,10.275,1.312,.49],[36.885,10.783,13.488,2.314,.828],[40.773,17.125,12.288,2.472,.856]],c;function x(b,h,m,v,k,N,P){p.push(b,h,m,v),f.push(k,N,i(0,Ie),c?-c*P:P)}for(let[b,h,m,v,k]of u){c=k;let N=i(-.071,.09),P=6+Be(i(0,5));for(let O=0;O<P;O++){let U=(O+.5)/P-.5,g=1-2.7*U*U;x(b+U*m,h+U*m*N+v*i(-.18,.084),i(.167,.373)*m*g,v*i(.221,.314)*g,.1,N,.804)}let z=Be(i(4,7)),y=[];for(let O=0;O<z;O++){let U=(O+i(.11,.864))/z-.5,g=1-2.746*U*U,C=v*g*(O===Be(z*.44)?.614:i(.294,.548)),R=b+U*m*.923,X=h+C*.319+N*U*m,L=i(.96,1.674);x(R,X,C*L,C,.317+O*.053,N+i(-.141,.163),i(.859,.967)),y.push([R,X,C,L])}for(let O=0;O<17;O++){let[U,g,C,R]=y[O%z],X=i(-.169,3.46),L=C*i(.14,.514);x(U+$(X)*C*R*.689,g+K(X)*C*.751,L*i(1.006,1.339),L,.685+O*.013,i(-.311,.292),i(.381,.862))}for(let O=0;O<5;O++){let U=i(-.42,.461);x(b+U*m,h+N*m*U-v*i(.05,.151),m*i(.104,.236),v*i(.163,.296),.944,i(-.174,.238),i(.422,.718))}}e.setAttribute("orb",new uo.InstancedBufferAttribute(Float32Array.from(p),4)),e.setAttribute("roll",new uo.InstancedBufferAttribute(Float32Array.from(f),4)),e.instanceCount=p.length/4;let d=new uo.Mesh(e,new uo.ShaderMaterial({uniforms:t,vertexShader:el,fragmentShader:tl,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,d.renderOrder=-5;let a=e.instanceCount,n=new Float32Array(p.length),l=new Uint16Array(a);l.fill(65535);for(let b=0;b<p.length;b+=4){let h=p[b]*Ce/180,m=p[b+1]*Ce/180,v=p[b+2],k=p[b+3];n[b]=K(h)*$(m),n[b+1]=K(m),n[b+2]=-$(h)*$(m),n[b+3]=.014+1.234*Ce/180*(Math.max(v,k)+v*(ze(f[b+1])+.075))}let w=e.attributes;return w.orb.setUsage(uo.DynamicDrawUsage),w.roll.setUsage(uo.DynamicDrawUsage),d.userData.frame=(b,h)=>{let m=t.uDusk.value,v=0,k=!1,N=b.planes,P=h?.338:.109;for(let z=0;z<n.length;z+=4){if(f[z+3]<0&&m===0)continue;let y=n[z],O=n[z+1],U=n[z+2],g=n[z+3]+P,C=0;for(;C<4;C++){let R=N[C].normal;if(R.x*y+R.y*O+R.z*U<-g)break}C<4||(l[v]!==z&&(w.orb.setXYZW(v,p[z],p[z+1],p[z+2],p[z+3]),w.roll.setXYZW(v,f[z],f[z+1],f[z+2],f[z+3]),l[v]=z,k=!0),v++)}k&&(w.orb.needsUpdate=!0,w.roll.needsUpdate=!0),e.instanceCount=v,d.visible=v>0},d}var ol=`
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
}`,nl=`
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
}`;async function ji(t){let e=t.uniforms,o=new Et.Group,s={value:!1},r=new Et.Mesh(new Et.SphereGeometry(73,32,19),new Et.ShaderMaterial({uniforms:{...e,uPlate:s},side:Et.BackSide,depthWrite:!1,fragmentShader:ol,vertexShader:`
      varying vec3 vSky;
      void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `}));r.onBeforeRender=d=>{s.value=!!d.getRenderTarget()};function i(d=!1){return new Et.ShaderMaterial({uniforms:{...e,uWisps:{value:d}},transparent:d,blending:d?Et.NormalBlending:Et.NoBlending,vertexShader:`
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
        }`,fragmentShader:nl})}let p=new Et.Mesh(void 0,i()),f=new Et.LineSegments(void 0,i(!0));r.renderOrder=13,p.renderOrder=12,f.renderOrder=1;let u=Vi(e);o.add(r,p,f,u),t.scene.add(o);let c=await Vo("london",7517,.0036,6.1,.156,{plush:!1,caster:!1});p.geometry=c.plain,f.geometry=c.ends;function x(d){o.position.copy(d.position)}return{root:o,frame:x,sphere:r,flats:p,lint:f,cloud:u}}var sl=`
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
`,al=`
${Ss}
${jt}
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
uniform int uScenery;
uniform bool uFlyaways;
uniform sampler2D uBounce;
uniform vec4 uSteps;
uniform vec3 uTouch[4];
${Wn}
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
}`;function rl(t){let o=t.index.array,s=t.attributes.position.array,r=[],i=new wt.Vector3;for(let p=0;p<o.length;p+=3072){let f=new wt.Box3,u=Math.min(p+3072,o.length);for(let c=p;c<u;c++)f.expandByPoint(i.fromArray(s,o[c]*3));r.push(f.expandByScalar(.05))}return p=>{let f=0,u=r.length-1;for(;f<=u&&!p.intersectsBox(r[f]);)f++;for(;u>f&&!p.intersectsBox(r[u]);)u--;return t.setDrawRange(f*3072,(u+1-f)*3072),f<=u}}async function xn(t,e,{seed:o=541,lint:s=.036,kind:r=0,shadows:i=!0}={}){let p=new wt.Group,f=(a=!1)=>new wt.ShaderMaterial({uniforms:{...e.uniforms,uScenery:{value:r},uFlyaways:{value:a}},vertexShader:sl,fragmentShader:al,transparent:a,blending:a?wt.NormalBlending:wt.NoBlending,depthWrite:!0}),u=new wt.Mesh(void 0,f());p.add(u);let c=new wt.LineSegments(void 0,f(!0));s&&(c.renderOrder=3,p.add(c));let x=new wt.Mesh(void 0,new wt.MeshBasicMaterial);i&&e.scenery.add(x),e.scene.add(p);let d=await Vo(t,o,s,1,r?1:.588,{plush:!1,caster:i});return u.geometry=d.plain,c.geometry=d.ends,i&&(x.geometry=d.caster),{root:p,caster:x,surface:u,fibres:c,trim:rl(d.plain)}}async function Oi(t,e){let o=new wt.Vector4(23,23,23,23),s=new wt.TextureLoader().loadAsync(new URL("./wool/ambient.webp",import.meta.url).href),r=Array.from({length:4},()=>new wt.Vector3(10,10,10));t.uniforms.uSteps={value:o},t.uniforms.uTouch={value:r},t.uniforms.uBounce={value:null};let i=il(t),p=Zi(t),[f,u,c,x,d,a,n,l,w,b]=await Promise.all([xn("room",t,{kind:5,lint:.104,shadows:!1}),xn("house",t,{lint:.053}),xn("edge",t,{kind:1,lint:.083}),xn("patio",t,{kind:1,lint:.044}),xn("fence",t,{kind:3,lint:.061}),xn("wall",t,{kind:2,lint:.053}),xn("rear",t,{kind:4,lint:.048}),ji(t),Li(t,e),s]);b.flipY=!1,b.anisotropy=2,t.uniforms.uBounce.value=b;let h=[f,u,c,x,d,a,n],m=h.map(z=>z.surface.geometry.boundingBox.clone().expandByScalar(.117));i.frustumCulled=!1;for(let z of h)z.surface.frustumCulled=z.fibres.frustumCulled=!1;let v=new wt.Frustum,k=new wt.Matrix4,N=new wt.Box3().setFromObject(i);function P(z,y){let O=e.s,U=e.stance||O;if(o.set(U.x,U.z,U.x+Math.sin(U.angle),U.z+Math.cos(U.angle)),e.soles)for(let g=0;g<4;g++)r[g].copy(e.soles[g]);l.frame(z),p.frame(),v.setFromProjectionMatrix(k.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse)),i.material.uniforms.uReflect.value=0,i.visible=v.intersectsBox(N),l.cloud.userData.frame(v,e.first),w.frame(z,v);for(let g=0;g<h.length;g++){let C=h[g];C.root.visible=v.intersectsBox(m[g]),C.root.visible&&(C.surface.visible=C.trim(v))}}return{room:f,house:u,glass:i,bulbs:p,edge:c,patio:x,fence:d,wall:a,rear:n,london:l,plants:w,frame:P}}function il(t){let e=new wt.Mesh(new wt.PlaneGeometry(9.192,2.366,49,16),new wt.ShaderMaterial({uniforms:{...t.uniforms,uMirror:{value:null},uReflect:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec3 vP;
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
      }`}));return e.position.set(0,1.211,-5.34),e.renderOrder=4,t.scene.add(e),e}async function Ci(t,e,o){if(new URLSearchParams((window.parent.Shelf?parent:window).location.search).has("studio"))return(await import("./atelier.js")).atelier(t,e);let s=new St.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance",alpha:!1});s.info.autoReset=!1,s.outputColorSpace=St.LinearSRGBColorSpace;let r=navigator.hardwareConcurrency||4,i=er(Te(4,me(1,r-1))),p=mi(t),f=tr(t,s),{scene:u,uniforms:c}=f,{s:x,lens:{camera:d}}=t;f.camera=d,u.background=new St.Color(2636067),c.uStudio.value=0,f.shadow.setSize(t.phone?1536:2048,t.phone?1536:2048),f.sun.set(-.804,.622,.281).normalize();let a=Promise.all([ko("mo",f),ko("push",f,{seed:54321}),ri(f,t),Oi(f,t),wi(t,f)]).then(([ne,E,I,D,ee])=>{ee.attach(I);let _=Vr(t,ne,E),te=Or(t,f,E),ye=qi(D.glass,t,[ne,E,ee.kitten,ee.robin],I.uniforms);return{mo:ne,push:E,grass:I,set:D,cast:ee,action:_,star:te,reflect:ye}}),n=Gr(t,f),l=Nr(s,t.phone),w=[a,null,null,f.loaded];function b(){s.compile(u,d),s.compile(f.casters,f.key),s.compile(f.scenery,f.key)}let h=s.getContext(),m=()=>{if(h.isContextLost())throw Error("Graphics context lost")};async function v(){let ne=new St.Scene,E=!1,I=performance.now();async function D(te=!1){let ye=performance.now(),ke=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);if(!ke)throw Error("Could not prepare the drawing surface");let ge=performance.now()-ye;h.flush();try{for(;te&&(m(),h.clientWaitSync(ke,0,0)===h.TIMEOUT_EXPIRED);)await new Promise(xe=>setTimeout(xe,9))}finally{h.deleteSync(ke)}let Oe=performance.now();!te&&ge>5&&(E=!0),!te&&Oe-I>12&&(await new Promise(Ze=>setTimeout(Ze,0)),m(),I=performance.now())}async function ee(te,ye,ke){let ge=[],Oe=[],Ze=new Set;try{ke.traverse(xe=>{if(!xe.material||!xe.geometry?.attributes.position)return;let j=xe.geometry,Z=xe.material,q=s.properties?.get?.(Z)?.currentProgram;if(q){let Q=[q.id,xe.isLine,j.isInstancedBufferGeometry,j.index?.array.constructor.name,Z.side,Z.transparent,Z.blending,Z.depthTest,Z.depthWrite,Z.depthFunc,Z.alphaToCoverage,Z.colorWrite],oe=new Map;for(let[re,ve]of Object.entries(j.attributes)){let he=ve.data||ve;oe.has(he)||oe.set(he,oe.size),Q.push(re,oe.get(he),ve.array.constructor.name,ve.itemSize,ve.normalized,ve.offset,he.stride,he.meshPerAttribute,ve.gpuType)}let A=Q.join(":");if(Ze.has(A))return;Ze.add(A)}let T=j.isInstancedBufferGeometry?new St.InstancedBufferGeometry:new St.BufferGeometry,de=xe.isLine?2:3,ue=new Map;for(let[Q,oe]of Object.entries(j.attributes)){let A=oe.itemSize,re=oe.normalized,ve=oe.array.constructor,he;if(oe.isInterleavedBufferAttribute){let fe=oe.data;if(!ue.has(fe)){let M=fe.isInstancedInterleavedBuffer?St.InstancedInterleavedBuffer:St.InterleavedBuffer;ue.set(fe,new M(new ve(de*fe.stride),fe.stride))}he=new St.InterleavedBufferAttribute(ue.get(fe),A,oe.offset,re)}else{let fe=oe.isInstancedBufferAttribute?St.InstancedBufferAttribute:St.BufferAttribute;he=new fe(new ve(A*de),A,re)}T.setAttribute(Q,he)}j.index&&T.setIndex(new St.BufferAttribute(new j.index.array.constructor(xe.isLine?[0,1]:[0,1,2]),1)),j.isInstancedBufferGeometry&&(T.instanceCount=1);let W=xe.isLine?new St.LineSegments(T,xe.material):new St.Mesh(T,xe.material);W.frustumCulled=!1,ge.push(T),Oe.push(W)}),s.setRenderTarget(te);for(let xe of Oe)ne.add(xe),E&&(s.render(ne,ye),ne.clear(),await D());ne.children.length&&s.render(ne,ye)}finally{s.setRenderTarget(null),ne.clear();for(let xe of ge)xe.dispose()}}l.samples(t.quality);let _=new Set;u.traverse(te=>{if(te.material?.uniforms)for(let ye of Object.values(te.material.uniforms)){let ke=ye.value;ke?.isTexture&&!ke.isDepthTexture&&!ke.isRenderTargetTexture&&_.add(ke)}});for(let te of _)s.initTexture(te);await ee(f.shadow,f.key,f.casters),await D(),await ee(f.shadow,f.key,f.scenery),await ee(l.plate,d,u),l.prime(),await D(!0)}let k;async function N(ne){if(!s.extensions.has("KHR_parallel_shader_compile"))return!1;let E=s.info.programs;for(;E.some(I=>!I.isReady());){if(ne?.())return!0;await new Promise(I=>setTimeout(I,12)),m()}return!1}async function P(){for(let ne of s.info.programs)if(m(),ne.getUniforms(),ne.getAttributes(),ne.diagnostics?.runnable===!1)throw Error("Could not prepare felt material");await v()}async function z(){try{b(),l.prepare(),h.flush();let ne=await Promise.all(w);return m(),b(),await N(o)?k=N().then(P).catch(E=>{throw p.close(),s.dispose(),E}):await P(),ne}catch(ne){throw p.close(),s.dispose(),ne}finally{i()}}let[{mo:y,push:O,grass:U,set:g,cast:C,action:R,star:X,reflect:L},H,V]=await z(),J=br(t,s,f,U,l),Y=new St.Vector3(0,1.04,2.73),G=new St.Vector3;function se(ne,E){s.info.reset();let{clock:I,first:D,end:ee}=t;f.scale=s.domElement.height*d.projectionMatrix.elements[5]*.5,f.fibres=J.level>=4?.536:J.level>=2?.776:1;for(let ke of[y,O]){let ge=ke.uniforms.uFinder.value;D?(ge.copy(t.lens.finder),t.enteringFirst&&ge.multiplyScalar(S(nn,7.931,t.arrival))):ge.w=0}let _=.334*S(.538,1.651,d.aspect)+.398*S(1.459,3.74,d.aspect);O.uniforms.uAside.value=y.uniforms.uAside.value=t.enteringFirst?_*S(5.767,nn,t.arrival)*(1-S(nn,7.979,t.arrival)):0,c.uReveal.value=!l.plate.samples,c.uClock.value=I,c.uGust.value=t.reduced?0:I,c.uDusk.value=S(1.18,4.58,ee),c.uLate.value=S(6.519,10.8,ee),V?.show()||(R.show(),C.show(O)),H?.(),X.show(),n(),U.show(d,I),g.frame(d,I),f.map(Y,18.69),L(s,d);let te=d.position.distanceTo(G.set(x.x,.65,x.z)),ye=t.enteringFirst?1-S(4.66,nn,t.arrival):0;if(J.level>0)l.draw(u,d,te,0,0,.642,.793,.019,we(-.217,-.263,sn(t)),0,0,ye);else if(t.arrival>=0){let ke=t.enteringFirst?S(2.004,6.525,t.arrival):S(1.267,3.62,t.arrival),ge=sn(t);l.draw(u,d,t.focus,we(10.776-6.496*ke,3.41,ge),we(6.32-2.97*ke,4.182,ge),we(.361+.327*ke,.627,ge),we(.814,.796,ge),we(.019,.017,ge),we(.286-.069*ke,.263,ge),3.19*ge,t.enteringFirst?1-S(5.414,6.39,t.arrival):0,ye)}else if(V&&ee>=_o){let ke=S(2.28,2.977,ee)*(1-S(4.771,5.686,ee)),ge=d.position.distanceTo(y.root.position),Oe=d.position.distanceTo(Ka)-.44,Ze=S(4.761,6.149,ee);l.draw(u,d,ge+ke*(Oe-ge)+.017*Ze,4.392+5.714*ke+1.035*Ze,2.218+2.557*ke+.838*Ze,1.121-.442*ke+.056*Ze,.768+.018*Ze,.026-.002*Ze,.211+.077*Ze)}else D?l.draw(u,d,t.lens.chest.focus,3.41,4.182,.627,.796,.017,.263,3.19):l.draw(u,d,te+.19,2.211,3.051,.604,.791,.019,.21,.476+2.334*S(-.062,-.846,d.matrixWorld.elements[10]))}let{resize:ce,sample:F,reset:ae}=J;function B(){U.reset(),R.reset(),C.reset(),V?.reset(),p.reset()}function le(ne,E){R.step(ne,E),U.step(ne,R.p),C.step(ne),V?.step(ne),p.step(ne)}function be(){U.refresh(t.clock-.11),p.jump()}return{warming:k,quality:ae,tuning:J,calibrate:F,get level(){return J.level},night:V,audio:p,wake:p.wake,hush:p.hush,finish:p.finish,draw:se,resize:ce,r:s,mo:y,push:O,lights:f,grass:U,reset:B,step:le,jump:be,filmic:l,set:g,action:R,star:X,cast:C,mark:C.mark}}async function ud(t){let e=Ye("garden"),o=Ye("settings"),s=document.body,r=new URLSearchParams(location.search),i=r.get("camera")==="first",p=matchMedia("(prefers-reduced-motion:reduce)");function f(){let M=bs(innerWidth/innerHeight).seeds;return ut(M[Math.floor(Math.random()*M.length)])}let u=f(),c=Ks({W:to,D:Yt,cut:.74,speed:1.4,ahead:1,edge:.28,burst:.95,keep:.15,random:()=>u(),start:{x:-1.6,z:3.6,angle:Ce}}),d=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches,a=d||Te(innerWidth,innerHeight)<=540||p.matches,n={s:c,lens:vr(),curtain:null,arrival:-1,fade:-1,look:{x:0,y:0,active:!1},clock:0,dt:0,reduced:p.matches,first:!1,enteringFirst:!1,skip:!1,end:-1,settled:!1,lastMove:0,lastPick:-100,firstRun:!0,sound:Go.get("sound","on")!=="off",intro:Go.get("intro","on")!=="off",quality:Go.get("quality","auto"),target:null,area:0,stopped:!1,steady:Go.get("steady",a?"on":"off")==="on",phone:d,photo:!1},l=0,w=0,b=!1,h=!1,m=-1,v=i,k=!1,N=!1,P=()=>{!b&&!o.open&&!z()&&e.focus({preventScroll:!0})},z=()=>s.classList.contains("portfolio-open")||window.frameElement?.inert,y=()=>!z()&&(n.intro||i&&r.get("intro")==="1")&&!n.reduced&&!navigator.connection?.saveData&&r.get("intro")!=="0"&&!r.has("studio")&&r.get("view")!=="portfolio"&&location.hash!=="#work",O=Ba(n,Ye("arrival-scene"));i&&y()&&O.prepare();let U=xr(n),g;e.addEventListener("webglcontextlost",M=>{M.preventDefault(),ue(Error("Graphics context lost"))});let C=()=>n.phone&&i&&y()&&!document.hidden&&O.buffered;try{g=await Ci(n,e,C)}catch(M){throw O.release(),M}let R=!!g.warming;if(b){g.audio?.close();return}let X=yr(n,{wake:J,pause:le,camera:ae,sound:F,take:ce}),L=Ye("skip-ending"),H=Ye("play-ending"),V=1/0;function J(){h&&(h=!1,n.photo=!1,W()),g.wake?.()}let Y=Ye("intro-audio");function G(){let M=String(!!g.audio?.audible);Y.getAttribute("aria-pressed")!==M&&Y.setAttribute("aria-pressed",M)}function se(M){if(n.arrival<0&&!M)return;n.arrival=M?0:-1,n.enteringFirst=M&&v,n.first=M?!1:v,M&&(m=-1,Ye("dip").style.opacity=0,B()),s.classList.toggle("opening",M&&!R),Ye("top").inert=Ye("hud").inert=M,M||s.classList.remove("showing-film","holding-film");let pe=Ye("arrival-scene");pe.hidden=!M,pe.style.opacity="",pe.style.transition=n.enteringFirst?"none":"",n.enteringFirst&&!h?(n.phone&&g.resize(innerWidth,innerHeight),O.begin()):O.release(),M?(G(),P(),g.cast?.step?.(0),g.action?.reset()):P()}function ce(){if(n.arrival<0)return;let M=O.covered;se(!1),g.action?.reset(),g.action?.step(0),g.cast?.step?.(0),n.lens.update(n,0,!0),M&&T(0)}function F(){n.sound=!n.sound,Go.set("sound",n.sound?"on":"off"),Ye("audio").setAttribute("aria-pressed",String(n.sound)),J(),g.hush?.(!n.sound||n.stopped)}function ae(){n.end>=0||(J(),v=!v,m=n.reduced?.12:0,B(),P())}function B(){let M=v?"Third person":"First person",pe=Ye("person");Ye("steady").checked=n.steady&&!v,Ye("view").setAttribute("aria-pressed",String(v)),pe.dataset.now=v?"first":"behind",pe.title=M,pe.setAttribute("aria-label",M),pe.querySelector("span").textContent=M,Ye("camera-news").textContent=v?"First person":"Third person"}function le(){!n.stopped&&n.end<0&&(Ye("replay-intro").hidden=n.s.phase!=="ready"||n.reduced,o.showModal(),W())}function be(){if(n.curtain){_();return}if(ce(),X.clear(),!document.getElementById("folio")){parent.location.replace("/?gfx=felt-garden&view=portfolio");return}s.classList.add("portfolio-open"),W()}function ne(M){Ye("top").querySelector('[data-play="mode"],#modes')?.before(M),M.hidden=!1}function E(){V=n.end+.8,Ye("announce").textContent="Lawn complete. The ending is playing. Choose Skip ending to go straight to tea.",P()}function I(){V=1/0,L.hidden=H.hidden=!0}function D(){I(),n.skip?xe():n.fade<0&&!n.settled&&(n.fade=0,g.audio?.jump())}function ee(){let M=n.curtain;M&&(n.curtain=null,clearTimeout(M.timer),M.cloth?.remove(),s.classList.remove("curtain-call","last-stripe"),Ye("hud").inert=Ye("top").inert=!1,Ye("dip").style.opacity=0)}function _(){n.curtain&&(n.settled=!0,c.phase!=="done"&&c.sweep(1),Ye("announce").textContent=n.skip?"Opening portfolio.":"Lawn complete. Opening portfolio.",ee(),be())}function te(M){parent.Shelf?.warmStage?.()?.then(pe=>{!pe||M.stage===pe||n.curtain!==M||M.time>=M.drop||(M.cloth?.remove(),M.stage=pe,M.cloth=pe.lower())}).catch(()=>{})}function ye(M){if(n.settled||n.end>=0)return;let pe=c.phase==="ready";X.clear(),ce(),n.lens.finish(),n.area=0,n.skip=M,n.end=0,c.phase="finishing",c.v=c.turn=0,m=-1,Ye("dip").style.opacity=0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again";let Se=M?1.128:.463,qe=n.curtain={start:n.clock,time:0,amount:0,sweep:Se,drop:Se+.085,ready:pe,cloth:null};if(n.reduced||h||!window.frameElement){_();return}qe.front=Ke=>{let Me=qe.amount,Fe=Ke-c.deck.x,Ne=.105-.218*S(0,4.94,Math.abs(Fe)),Pe=.021*K(3.83*Ke+7.37*Me)+.012*$(9.31*Ke-6.18*Me);return ie(Me+(Ne+Pe)*4*Me*(1-Me))},qe.timer=setTimeout(()=>{n.curtain===qe&&_()},1e3*(qe.drop+2.12)),te(qe),P(),Ye("hud").inert=Ye("top").inert=!0,Ye("announce").textContent=(M?"Finishing the lawn.":"Lawn complete.")+" Tap or press Enter for the portfolio.",s.classList.toggle("last-stripe",!pe),s.classList.add("curtain-call"),J(),n.note?.("sweep",null,null,M?1.05:.63,M?1.05:1.55)}e.addEventListener("keydown",M=>{n.curtain&&M.code==="Enter"&&!M.repeat&&(M.preventDefault(),_())}),e.addEventListener("pointerdown",M=>{n.curtain?.time>.3&&M.isPrimary&&M.button===0&&(n.curtain.press=M)}),e.addEventListener("pointerup",M=>{let pe=n.curtain?.press;pe?.pointerId===M.pointerId&&Math.hypot(M.clientX-pe.clientX,M.clientY-pe.clientY)<10&&_()});function ke(M){let pe=n.curtain;pe.time+=M;let Se=pe.time;if(c.phase!=="done"){let Ke=ie((Se-.021)/(pe.sweep-.021));pe.amount=Ke+.43*Ke*(1-Ke)*(2*Ke-1),c.sweep(pe.amount,pe.front)}let qe=Se-pe.drop;if(qe>=0&&qe<M&&n.note?.("pull",null,null,.94,.83),qe>=.314&&qe-M<.314&&n.note?.("huff",null,null,1.02,.876),qe>=1.048&&qe-M<1.048&&n.note?.("close",null,null,1.3,1.22),qe>=1.23){_();return}g.step?.(M,null),n.lens.update(n,M)}function ge(){let M=n.curtain,pe=M.time-M.drop;if(!(pe<0)){if(M.cloth&&!M.dissolve)try{if(M.cloth.draw(pe))return}catch{M.cloth.remove(),M.cloth=null}M.dissolve=!0,Ye("dip").style.opacity=String(S(0,.29,pe)),pe>=.3&&_()}}function Oe(M){n.end>=0||(X.clear(),ce(),h||J(),n.lens.finish(),n.end=0,n.skip=M,c.phase="finishing",c.v=c.turn=0,m=-1,Ye("dip").style.opacity=0,M?(Ye("mow-all").disabled=!0,s.classList.add("skipping")):(s.classList.add("finale"),n.reduced?P():E()),n.reduced?D():h||g.finish?.())}function Ze(M=!1){if(!n.settled){if(I(),n.settled=!0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again",n.skip){be();return}Ye("tea").hidden=!1,M&&ne(H),Ye("announce").textContent=M?"Lawn’s done! Mow again, view work or play the ending.":"Lawn’s done! Mow again or view work.",Ye("final-title").focus({preventScroll:!0})}}function xe(){n.end<0||n.settled||(n.fade=-1,Ye("dip").style.opacity=0,c.sweep(1),n.end=10.8,n.first=!1,g.jump?.(),Ze())}function j(){n.stopped||!n.settled||H.hidden||(H.hidden=Ye("tea").hidden=!0,n.settled=!1,n.end=_o,J(),E())}function Z(){ee(),I(),se(!1),X.clear(),u=f(),c.reset(),u=Math.random,Object.assign(n,{clock:0,dt:0,area:0,end:-1,fade:-1,skip:!1,settled:!1,lastMove:0,lastPick:-100,target:null,photo:!1}),n.first=v,m=-1,N=!1,Ye("dip").style.opacity=0,s.classList.remove("finale","skipping"),Ye("tea").hidden=!0,Ye("work").textContent="View work",Ye("mow-all").disabled=!1,Ye("announce").textContent="",o.open&&o.close(),n.lens.update(n,0,!0),g.reset?.(),B(),U.update(!0),h||(P(),W())}function q(M,pe){if(n.settled&&z())return;let Se=c.picked;if(n.clock+=M,n.dt=M,n.arrival>=0){if(n.arrival===0&&!h&&g.audio?.autoplayIntro?.(),G(),n.arrival<.282&&n.arrival+M>=.282&&n.note?.("sing",c.deck.x,c.deck.z,.823),n.enteringFirst&&n.arrival<1.21)for(let[qe,Ke,Me]of[[.588,.692,1.16],[.892,.438,1.02],[1.201,.203,.914]])n.arrival<qe&&n.arrival+M>=qe&&n.note?.("bump",c.deck.x,c.deck.z,Ke,Me);n.arrival+=M,n.enteringFirst&&(n.first=n.arrival>=nn,n.arrival>$n-.302&&(Ye("arrival-scene").style.opacity=String(S($n,$n-.302,n.arrival)))),n.arrival>=(n.enteringFirst?$n:_n)&&se(!1)}if(n.curtain){ke(M);return}if(n.fade>=0){n.fade+=M;let qe=n.fade;Ye("dip").style.opacity=String(S(0,.245,qe)*(1-S(.293,.677,qe))),qe>=.257&&n.end<10.8&&(c.sweep(1),n.end=10.8,n.first=!1,n.area=0,g.jump?.(),n.note?.("tea",null,null,1,1,.079)),qe>=.677&&(n.fade=-1,Ze(!0)),qe>=.257&&n.lens.update(n,M);return}if(n.end>=0)n.end+=M,c.phase!=="done"&&c.sweep(Te(1,n.end/1.2)),n.end>=_o&&(n.first=!1),n.end>=V&&(V=1/0,ne(L)),n.end>=(n.skip?1.21:10.8)&&Ze(),n.area=0;else{if(pe&&(n.lastMove=n.clock),n.area=c.step(M,pe),Se!==c.picked&&(n.lastPick=n.clock),c.phase==="finishing"){ye(!1);return}!N&&!n.photo&&!h&&c.progress()>.635&&(N=!0,window.frameElement&&parent.Shelf?.dressStage?.())}g.step?.(M,pe),n.lens.update(n,M)}function T(M,pe=!1){pe&&n.lens.update(n,0,!0),!R&&(g.draw(M,pe),n.curtain?.ready||U.update(pe),n.curtain&&ge())}function de(M){if(w=0,!(n.stopped||b||h))try{if(R){if(!n.enteringFirst)return;if(!O.running){s.classList.remove("showing-film","holding-film"),w=requestAnimationFrame(de);return}if(O.held)return}let pe=l?me(1e-5,(M-l)*.001):1/60,Se=O.advance(Te(pe,.1),R);if(Se>.31&&n.enteringFirst){let Ke=Se-.04;n.arrival+=Ke,n.clock+=Ke,Se=.04}R&&s.classList.toggle("showing-film",O.covered),l=M,n.enteringFirst||g.calibrate?.(pe),m>=0&&(m+=Se,m>=.125&&(n.first=v),Ye("dip").style.opacity=String(n.reduced?0:me(0,1-Math.abs(1-m*8))),m>=.25&&(m=-1));let qe=Math.ceil(Se*30);for(let Ke=0;Ke<qe;Ke++)if(q(Se/qe,X.input(Se/qe)),n.stopped)return;if(R&&n.enteringFirst&&O.running&&(O.held||n.arrival>=5.061)){O.hold(),s.classList.add("holding-film");return}!O.covered&&(n.fade<0||n.fade>=.257)&&T(pe),!n.stopped&&!h&&!w&&(w=requestAnimationFrame(de))}catch(pe){ue(pe)}}function ue(M){b||(n.curtain&&_(),b=!0,n.stopped=!0,O.release(),cancelAnimationFrame(w),g?.hush?.(!0),g?.audio?.close(),t(M))}function W(){b||document.hidden||z()||!!document.querySelector("dialog[open]")?(n.stopped=!0,X.clear(),n.enteringFirst&&O.release(),cancelAnimationFrame(w),w=l=0,g.hush?.(!0)):(n.stopped=!1,g.hush?.(!n.sound),!w&&!h&&(w=requestAnimationFrame(de)))}function Q(){let M=innerWidth||1,pe=innerHeight||1,Se=parseFloat(getComputedStyle(s).getPropertyValue("--matte"))||0;n.lens.size(M,pe,Se),g.resize(M,pe),O.resize(),n.curtain&&n.curtain.time<n.curtain.drop&&te(n.curtain),h&&T(0,!0)}function oe(){let M=s.classList.contains("portfolio-open");M&&se(!1),!M&&k&&n.settled&&Z(),k=M,W()}Ye("pause").onclick=le,Ye("resume").onclick=()=>o.close(),o.onclose=()=>{W(),P()},Ye("quality").value=n.quality,Ye("quality").onchange=M=>{n.quality=M.target.value,Go.set("quality",n.quality),g.quality?.(),Q()},Ye("steady").onchange=M=>{n.steady=M.target.checked,Go.set("steady",n.steady?"on":"off"),n.steady&&v&&(v=n.first=!1,m=-1,Ye("dip").style.opacity=0),B(),c.phase==="ready"&&g.action?.reset(),n.lens.update(n,0,!0),T(0)},Ye("blade").onchange=M=>{c.blade=M.target.checked},Y.querySelector("span").textContent=(n.phone?"Tap":"Click")+" for sound",Y.onclick=()=>{let M=!!g.audio?.audible;M||!n.sound?F():J(),M||n.note?.("sing",null,null,.693),G()},Ye("skip-intro").onclick=ce,L.onclick=()=>{!L.hidden&&!n.stopped&&xe()},H.onclick=j,Ye("replay-intro").onclick=()=>{n.reduced||(Z(),se(!0),n.lens.update(n,0,!0))},Ye("autoplay-intro").checked=n.intro,Ye("autoplay-intro").onchange=M=>{n.intro=M.target.checked,Go.set("intro",n.intro?"on":"off")},Ye("audio").setAttribute("aria-pressed",String(n.sound)),Ye("audio").onclick=F,Ye("view").onclick=Ye("person").onclick=ae,Ye("name").onclick=M=>{M.preventDefault(),be()},Ye("workbtn").onclick=Ye("view-work").onclick=be,Ye("work").onclick=()=>s.classList.toggle("portfolio-open"),Ye("mow-all").onclick=()=>ye(!0),Ye("again").onclick=Ye("start-over").onclick=Ye("restart").onclick=()=>{h=!1,Z()};let A=new MutationObserver(oe);if(A.observe(s,{attributes:!0,attributeFilter:["class"]}),window.frameElement&&A.observe(window.frameElement,{attributes:!0,attributeFilter:["inert"]}),new MutationObserver(W).observe(s,{attributes:!0,subtree:!0,attributeFilter:["open"]}),p.addEventListener("change",()=>{n.reduced=p.matches,n.reduced&&(ce(),n.curtain?_():n.end>=0&&D())}),window.addEventListener("resize",Q),document.addEventListener("visibilitychange",W),window.addEventListener("pagehide",M=>{g.hush?.(!0),X.clear(),O.release(),!M.persisted&&window.parent!==window&&parent.felt===window.felt&&delete parent.felt}),window.addEventListener("pageshow",W),n.phone&&n.quality==="high"&&(n.first=v),Q(),Z(),y()?se(!0):O.release(),R){n.lens.update(n,0,!0);try{await g.warming}catch(M){ue(M);return}if(b)return;R=!1,O.resume(),s.classList.remove("showing-film","holding-film"),s.classList.toggle("opening",n.arrival>=0),l=0}T(0,!0),e.dataset.ready="1",s.classList.remove("preparing"),!r.has("studio")&&window.frameElement&&O.afterRelease(()=>parent.Shelf?.warmStage?.());function re(M=!0){h=M,M?(O.release(),cancelAnimationFrame(w),w=l=0,g.hush?.(!0)):(n.photo=!1,W())}function ve(M,pe=null){if(!(M>0))return T(0),c.progress();let Se=Math.max(1,Math.ceil(M*60));for(let qe=0;qe<Se;qe++)q(M/Se,typeof pe=="function"?pe(c,qe*M/Se):pe);return z()||T(M),c.progress()}function he(M="start",pe=10.8){if(re(),v=M==="arrival"&&i,Z(),n.photo=!0,M==="arrival"){se(!0),T(0,!0);return}if(M==="start"){T(0,!0);return}let Se=(Ne,Pe,De)=>{c.angle=De,c.x=Ne,c.z=Pe,c.deck={x:Ne+K(De),z:Pe+$(De)}},qe=n.lens.camera.aspect,Ke=qe<.954?.685:2.165+.46*S(.978,1.162,qe)*(1-S(1.249,1.583,qe));if(c.daisies=[{x:-3.05,z:-1.032,picked:!1,age:3},{x:-1.51,z:.92,picked:!1,age:3},{x:M==="mid"?Ke:qe<.75?.701:2.957,z:M==="mid"?qe<.954?2.099:1.035:qe<.75?1.493:.051,picked:!1,age:3}],M==="back"&&(c.daisies[2]=qe>=.84?{x:2.255,z:-2.44,picked:!1,age:3}:{x:1.713,z:-.993,picked:!1,age:3}),M==="first"){let Ne=n.lens.camera.aspect,Pe=S(1.021,1.681,Ne);c.daisies[2]=Ne<.84?{x:.516,z:.229,picked:!1,age:3}:{x:.028+Te(2.836,(.624+.107*Pe)*Ne),z:.747-2.612*Pe,picked:!1,age:3}}let Me={go:1,turn:0};c.phase="mowing";function Fe(Ne,Pe,De=305){let Ee=Pe?Ce:0;Se(Ne+1,Pe?3.26:-3.26,1.5*Ce),c.v=0;for(let Re=0;Re<56;Re++)q(1/60,{go:0,turn:Pe?-1:1});if(c.angle=Ee,c.turn=0,M==="back"&&!Pe&&Ne>0&&qe>=.84)for(let Re=0;Re<3;Re++)q(1/60,null);for(let Re=0;Re<De;Re++)q(1/60,Me)}if(M==="mid"&&qe>=1.566){let Ne=function(Re){for(let Ue=1;Ue<=63;Ue++){let lt=Te(Ue,63-Ue,13)/13;q(1/60,{go:0,turn:Re*lt*.6*Ce/1.9})}},Pe=function(Re,Ue=1){for(let lt=0;lt<Re;lt++)q(1/60,{go:Ue,turn:0})};c.daisies[0]={x:-2.735,z:2.611,picked:!1,age:3},c.daisies[1]={x:-2.02,z:-2.797,picked:!1,age:3},c.daisies[2]={x:2.123,z:.5903,picked:!1,age:3},Se(-2.046,3.27,1.5*Ce),Ne(-1);let De=-1;for(let[Re,Ue]of[[.794,21],[.95,44],[.965,45],[.961,45]])Pe(305),Ne(De),Pe(Ue,Re),Pe(13,0),Ne(De),De=-De;let Ee=(Re,Ue)=>Re>0&&Re<Ue?K(Re*Ce/Ue):0;Pe(25);for(let Re=1;Re<=136;Re++){let Ue=.792*(Ee(Re,35)-Ee(Re-61,35))-.17*(Ee(Re-95,13)-Ee(Re-111,13)),lt=(Re>61&&Re<=117?.273:1)*Math.sqrt(1-Ue*Ue);q(1/60,{go:lt,turn:Ue})}}else{Fe(-3.06,!0),Fe(-2.295,!1),Fe(-1.53,!0),Fe(-.751,!1);let Ne=M==="back"||M==="turn",Pe=qe>=(M==="mid"?.954:.84);if(Fe(.028,!0,Ne?300:M==="mid"?Pe?114:93:M==="first"&&Pe?117:81),M==="mid"&&!Pe)for(let Re=0;Re<15;Re++)q(1/60,{go:Math.sqrt(1- -.708*-.708),turn:-.708});Ne&&Fe(.769,!1,M==="turn"?4:Pe?124:129)}M==="first"&&(v=n.first=!0),(M==="end"||M==="thread"||M==="finish")&&(Oe(!1),ve(M==="thread"?7.53:pe),re()),g.mark?.(M),B(),T(0,M!=="mid"&&M!=="back"&&M!=="turn")}let fe={rules:c,play:ve,show:he,freeze:re,reset:Z,render:()=>T(0,!0),g:n,world:g};window.felt=fe,window.parent!==window&&parent.Shelf&&(parent.felt=fe),W()}export{ud as boot};

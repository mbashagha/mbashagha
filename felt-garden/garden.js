// Mo the lawn! / Felt. Generated from main.js by tools/pack.mjs.
var ba=[[.528,-.948,.954,.156,-.179,[3,25,36,66,148,159,211,268,481]],[.718,-.483,1.057,.149,-.367,[4097,5590,8591,5444,41,3416,9452,7930,3634]],[.92,-.229,1.528,.143,-.422,[8900,3646,6e3,6149,3290,3941,8685,5392,1035]],[1.134,.586,1.732,.132,-.49,[7564,6364,198,7744,4810,7214,1398,3361,4662]],[1.396,.645,1.938,.129,-.641,[4275,3671,8535,5571,4918,3227,9053,7705,7221]],[1.578,.053,1.847,.142,-.713,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1.961,-.127,1.536,.144,-.922,[3671,8535,4513,4275,2696,2225,7221,4006,4918]],[1/0,.094,2.041,.147,-.653,[4,39,31,3671,8535,4275,2696,2225,7221]]].map(([e,t,o,n,r,i],c)=>({upTo:e,x:t,z:o,y:n,yaw:r,seeds:i,index:c}));function js(e){for(let t of ba)if(e<t.upTo)return t;return ba[ba.length-1]}var ur=[[[.734,-1.343],[-1.104,.775,.37,.495,-.2],[.299,.634,.323,.546,.125]],[[.59,-1.109],[-1.278,.724,.356,.512,-.061],[.3,.634,.332,.548,.096]],[[.715,-1.052],[-1.551,.816,.359,.453,.118],[.478,.634,.362,.412,-.089]],[[.769,-1.118],[-1.513,.634,.38,.501,.169],[-1.143,.634,.356,.432,-.094]],[[.912,-.827],[-1.212,.634,.325,.501,-.196],[-1.188,.634,.38,.531,-.139]],[[1.086,-1.567],[-1.976,1.103,.38,.501,.287],[-1.52,.873,.349,.474,.144]],[[1.283,-1.108],[-2.145,1.071,.38,.471,.287],[-1.753,.767,.354,.468,.173]],[[1.274,-.784],[-1.759,.739,.35,.489,-.218],[-.318,.656,.349,.456,.182]]];var{sin:k,cos:A,abs:qe,max:me,min:Te,sqrt:Vt,atan2:st,hypot:He,PI:Ze,exp:Jt,pow:dl,floor:Be,round:_t}=Math,Re=Ze*2,oo=Ze/180,ie=(e,t=0,o=1)=>Te(o,me(t,e)),fe=(e,t,o)=>e+(t-e)*o,Ko=(e,t,o,n)=>t+(e-t)*Jt(-o*n),Ae=e=>st(k(e),A(e)),W1=e=>e*e*(3-2*e),w=(e,t,o)=>W1(ie((o-e)/(t-e))),je=(e,t,o,n,r)=>w(e,t,r)*(1-w(o,n,r));function rt(e=42){let t=e|0;return(o=0,n=1)=>(t=Math.imul(t,1664525)+1013904223>>>0,fe(o,n,t/4294967296))}var Kt=class{constructor(t=0){this.reset(t)}reset(t){this.x=t,this.v=0}to(t,o,n){let r=this.x-t,i=this.v+o*r,c=Jt(-o*n);return this.v=(this.v-i*o*n)*c,this.x=t+(r+i*n)*c,this.x}},Vn=.473,no=6.8,Yt=7.1,Ht=no*.5,Ft=Yt*.5,is=e=>ie(e,-Ht+.28,Ht-.28),cs=e=>ie(e,-Ft+.28,Ft-.28),Ye=e=>document.getElementById(e),Fo={get(e,t){try{return localStorage.getItem("mo:felt:"+e)??t}catch{return t}},set(e,t){try{localStorage.setItem("mo:felt:"+e,t)}catch{}}};var ls=3.684,us=8.25,jn=6.72,dn=e=>e.enteringFirst?w(5.35,8.14,e.arrival):e.first?1:0,fr=(e,t=!1)=>t?w(5.29,8.12,e):w(1.28,ls,e),mn=e=>e<=2/3?0:e<=9/7?.45:1;function pr(e,t,o,n,r){if(e.enteringFirst)return L1(e,t,o,n,r);let i=e.arrival,{x:c,z:d}=e.s.deck,m=ie((e.lens.camera.aspect-.75)*2),f=(U,C)=>fe(U,C,m),h=w(-.268/3.649,1,i/ls),u=w(.314,f(1.776,1.676),i),a=w(.087,f(2.936,2.536),i),s=w(.594,ls,i),l=st(t.x-c,t.z-d),b=He(t.x-c,t.z-d),x=He(t.x-o.x,t.z-o.z),v=t.y-o.y,p=st(t.x-o.x,t.z-o.z)-l,y=fe(f(1.661,1.926),l,s)-f(1.482,1.761)*(h-s),z=fe(f(.891,.979),b,s)+.526*(h-s)+f(1.795,.585)*(u-s),Z=fe(f(.452,.484),t.y,s)+f(.944,.659)*(a-s);t.set(c+z*k(y),Z,d+z*A(y));let V=w(.289,f(1.655,1.981),i),q=t.x-c+f(.262,.214)*V,g=t.z-d-f(.503,.283)*V,S=He(q,g),R=fe(S,x,r),K=fe(st(q,g),y+p,r),j=fe((Z-f(.42,.38)-f(.39,.361)*V)/S,v/x,r);o.set(t.x-R*k(K),t.y-R*j,t.z-R*A(K));let D=1-w(.457,2.637,i),L=He(z,Z-.443),M=He(t.x-c+.39,t.y-1.129,t.z-d-.814);return e.focus=fe(fe(M,t.distanceTo(o),r*.367),L,D),fe(f(56.1,43.26)+f(7.81,4.25)*a,n,r)}function L1(e,t,o,n,r){let i=e.arrival,{x:c,z:d}=e.s.deck,m=e.lens.camera.aspect,f=mn(m),h=(be,J)=>fe(be,J,f),u=be=>Math.tan(be*Ze/360),a=be=>Math.atan(be)*360/Ze,s=Math.atan2(t.y-o.y,He(t.x-o.x,t.z-o.z)),l=e.lens.chest.shift,b=He(t.x-c,t.z-d),x=t.y,v=w(1.62,3.78,i),p=w(1.73,3.8,i),y=w(0,1.95,i),z=w(5.12,8.167,i),Z=1-z,V=fe(w(5.28,6.855,i),w(5.413,7.836,i),w(.99,1.866,m)),q=h(1.991,2.249),g=h(.694,.77),S=h(1.155,1.152),R=h(-.215,-.306),K=h(.991,.734)+.167*(f===.45?1:0),j=h(1.967,1.932)-.047*y,D=h(.925,1.004)+.032*y,L=(f===0?.498:.581)+.014*y,M=fe(D*k(j),q,v)*Z,U=b*b-g*g,C=.879*q*q/U,Q=fe(D*A(j),Math.sqrt(g*g+U*(1-Z*Z)**C),v),E=fe(fe(L,S,p),x,z);t.set(c+M,E,d+Q);let N=R*v,te=K*v,ee=He(M-N,Q-te),$=st(q-R,g-K)-st(q,g),H=v<1?st(M-N,Q-te):st(M,Q)+$*(1-w(5.142,6.695,i)),ne=fe(h(.415,.388),.927,p),ce=v<1?Math.atan2(E-ne,ee):Math.atan2(S-.927,He(q-R,g-K)),_=s-Math.atan(l*u(n)),I=fe(ce,_,w(5.883,7.986,i)),Y=Math.hypot(M,Q,x-.536),F=u(n)*Math.hypot(b,x-.536),B=a(F/Y),le=fe(h(46.18,38.115),h(41.66,29.92),v),pe=m>15/7&&m<=2.4?15/7/m:1,ve=fe(pe===1?le:a(u(le)*pe),B,V),Ke=Math.tan(I+Math.atan(l*r*u(ve)));o.set(t.x-3.4*k(H),t.y-3.4*Ke,t.z-3.4*A(H));let ge=1-w(5.159,5.697,i),Oe=He(M,Q,E-.527)-.044*ge,Ce=He(M+.276,Q-.875,E-1.121)-.113*ge;return e.focus=fe(fe(Oe,Ce,w(1.884,3.37,i)),e.lens.chest.focus,w(5.283,7.094,i)),ve}function dr(e,t){let o=()=>mn(innerWidth/innerHeight),n=()=>!e.reduced&&!navigator.connection?.saveData&&innerWidth<=2.4*innerHeight,r=null;function i(){let u=r;if(!u)return;r=null;let{video:a,url:s}=u;u.request.abort(),a.onloadedmetadata=a.onloadeddata=a.onerror=null,a.pause(),a.removeAttribute("src"),a.remove(),a.load(),s&&URL.revokeObjectURL(s)}function c(u){let a=u.video;if(!(u!==r||!u.started||u.playing||a.readyState<1||document.hidden)){if(e.arrival>1.43){i();return}u.playing=!0;try{e.arrival>.148&&a.seekable.length&&a.seekable.end(0)>e.arrival+.082&&(a.currentTime=e.arrival+.063),a.play().then(()=>{u.running=!0},u.cancel)}catch{u.cancel()}}}function d(){if(!n()||r)return;let u=document.createElement("video");if(!u.canPlayType("video/mp4"))return;let a=o(),s=a===0?"tall":a===1?"wide":"square",l=new AbortController,b=r={video:u,crop:a,request:l,cover:!1,wait:0,since:null};b.cancel=()=>{r===b&&i()},u.playsInline=u.muted=u.defaultMuted=!0,u.disablePictureInPicture=u.disableRemotePlayback=!0,u.setAttribute("aria-hidden","true"),u.style.cssText="transition:none;opacity:0;pointer-events:none",u.preload="auto",u.onloadedmetadata=u.onloadeddata=()=>c(b);let x="./overture/"+s+".mp4?v=2611a0c4397";u.onerror=()=>{if(r===b){if(b.playing||e.arrival>.36){i();return}u.onerror=b.cancel,fetch(x,{signal:l.signal,priority:"low"}).then(v=>v.ok?v.blob():null).then(v=>{if(r===b){if(!v?.size){i();return}b.url=URL.createObjectURL(v.type==="video/mp4"?v:v.slice(0,v.size,"video/mp4")),u.src=b.url,u.load()}}).catch(b.cancel)}},t.prepend(u),u.src=x,u.load()}function m(){f(),d(),r&&(r.started=!0,c(r))}function f(){r&&(r.crop!==o()||!n())&&i()}function h(u){let a=r;if(!a||!a.started)return u;let s=a.video,l=e.arrival;if(!a.running||s.seeking||s.readyState<2)return(a.since!==null||l>1.58)&&i(),u;let b=s.currentTime;if(a.since===null){if(l>1.59)return i(),u;let v=b-l-u;if(Math.abs(v)>.014)return Math.abs(v)>.29?(i(),u):Te(1.21*u,me(.561*u,u+.31*v));a.since=l<.056?-.24:l}if(a.wait=b>l+1e-4?0:a.wait+u,a.wait>.14||s.paused||s.ended||b>l+.32||b>=5.667)return i(),u;let x=w(a.since,a.since+.15,b)*w(5.635,5.25,b);return s.style.opacity=String(x*(.997+5e-4*b)),a.cover=x===1&&b<4.93,Te(.31,me(0,b-l))}return{prepare:d,begin:m,resize:f,release:i,advance:h,get covered(){return!!r?.cover}}}import*as So from"../vendor/three.module.min.js";var nn=[.108,.467,0],On=[.121,.293,.006],Vo=[.13,.097,0],Jo=[.154,.797,.007],fs=[.222,.641,.019],sn=[.246,.516,.042],Os=[.126,.7,.28],mr=[.158,.7,.28],ps=[0,.885,0],Qe={root:0,hips:1,body:2,head:3,browL:7,browR:8,waves:[[4,15],[5,6],[12,30]],bead:9,lid:10,grin:11,neck:13,lipMid:14,crown:15,cable:27,deck:30,motor:31,box:32,handle:33,stars:[38,39,40],lip:40,jaw:41,yarn:41,feet:[34,35,36,37],mug:42,tea:43,handThread:44},$t=e=>{let t=e<0?16:23;return{thigh:t,shin:t+1,hem:t+2,shoe:t+3,arm:t+4,fore:t+5,hand:t+6,yoke:e<0?33:43,cuffPin:e<0?31:32,relaxed:e<0?45:44}},ds=[.224,.261,.295,.33,.38],ms=e=>e<0?[17,34,35,36,16]:[24,37,38,39,23];var ga=.247,wa=.288,qt={front:ga,back:wa,radius:(ga+wa)*.5,offset:(wa-ga)*.5},qa=[-1,1].flatMap(e=>[-1,1].map(t=>[e*.283,.12,1+(t>0?qt.front:-qt.back)])),hs=e=>[-.237,.215,.922+e*.078];function hr(e,t){let[o,n,r]=hs(e),i=t*Math.PI/5,c=t%2?.013:.026,d=c*Math.cos(i),m=c*Math.sin(i);return[o+d,n+.154*d-.0024*Math.cos(i*2),r+m]}var we=(...e)=>new So.Vector3(...e),ct=(e,t=1)=>we(e[0]*t,e[1],e[2]),so=()=>new So.Matrix4,Ue=(e=0,t=0,o=0)=>new So.Quaternion().setFromEuler(new So.Euler(e,t,o,"YXZ")),at=(e,t,o,n=we(1,1,1))=>so().compose(t,o,n).multiply(so().makeTranslation(-e.x,-e.y,-e.z)),Rt=(e,t)=>at(e,e,t),jt=so().makeScale(0,0,0);function Cs(e,t,o=!1,n=!1,r=!1){let i=e.bones;for(let c of i)c.identity();for(let c of t.bones)c.identity();i[Qe.lid].copy(jt),i[Qe.lip].copy(jt),i[Qe.jaw].copy(jt),i[Qe.mug].copy(jt);for(let c of Qe.stars)t.bones[c].copy(jt);for(let c of[-1,1]){let d=$t(c);if(i[d.relaxed].copy(o?jt:so()),o||i[d.hand].copy(jt),n||r){let f=c<0?.173:-.193,h=-c*.32,u=ct(nn,c),a=ct(On,c),s=ct(Vo,c),l=ct(Vo,c);l.z+=f,l.y+=c<0?.025:.064;let b=u.clone().lerp(l,.48).add(we(0,.012,.032));i[d.thigh].copy(go(u,a,u,b)),i[d.shin].copy(go(a,s,b,l)),i[d.shoe].copy(at(s,l,Ue(-h,0,0))),i[d.hem].copy(i[d.shin]),za(i,c)}if(!o||o==="drive")continue;let m=ct(Jo,c);if(Ka(e,c,m,ct(Os,c).add(we(0,n?.047:0,n?.094:0)),Ue(-Ze/2),.04),n){i[d.hand].copy(jt),c<0&&i[Qe.mug].copy(jt);let f=ct(sn,c),h=f.clone().applyMatrix4(i[d.cuffPin]);i[d.relaxed].copy(at(f,h,Ue(-1.69,0,0))),i[d.cuffPin].copy(i[d.relaxed])}}}function go(e,t,o,n,r=0){let i=t.clone().sub(e),c=n.clone().sub(o),d=c.length()/i.length(),m=i.normalize(),f=c.normalize(),h=Ue(0,r),u=new So.Quaternion().setFromUnitVectors(m.clone().applyQuaternion(h),f).multiply(h),a=new So.Quaternion().setFromUnitVectors(we(0,1,0),m),s=at(e,o,u),l=Rt(e,a);return s.multiply(l).multiply(at(e,e,Ue(),we(1,d,1))).multiply(l.clone().invert())}function vr(e,t,o,n,r,i,c,d,m){let f=ms(t),h=ct(nn,t),u=ct(Vo,t),a=h.clone().sub(u).normalize(),s=n.clone().lerp(o,.5),l=n.distanceTo(o),b=me(1e-4,Te(.212*l,c*.576)),x=2*st(2*b,l),v=.5*l/k(x),p=v*x*2,y=we(),z=new So.Quaternion,Z=z.clone(),V=we(),q=we(1,p/(h.y-u.y),1);for(let g=0;g<f.length;g++){let S=(ds[g]-u.y)/(h.y-u.y),R=(2*S-1)*x,K=A(R),j=k(R),D=s.clone().addScaledVector(r,-v*j).addScaledVector(i,v*(K-A(x))),L=y.copy(r).multiplyScalar(-K).addScaledVector(i,-j),M=.295*w(.292,.774,S)*w(.889,.478,L.y);L.y+=M*(1-L.y),L.x*=1-M,L.z*=1-M,L.normalize(),z.setFromAxisAngle(V.set(0,1,0),fe(m,d,S+M*(1-S)*.85)),Z.setFromUnitVectors(V.copy(a).applyQuaternion(z),L).multiply(z),e[f[g]].copy(at(V.copy(u).lerp(h,S),D,Z,q))}}function za(e,t){let o=ms(t),n=e[o[0]].elements,r=e[o[4]].elements;for(let i=1;i<o.length-1;i++){let c=w(.225,.357,ds[i]),d=e[o[i]].elements;for(let m=0;m<16;m++)d[m]=fe(n[m],r[m],c)}}function ka(e,t,o,n,r,i,c=1){let d=$t(t),m=ct(Jo,t),f=ct(fs,t),h=ct(sn,t),u=n.clone().sub(o),a=r.clone().sub(n),s=u.clone().normalize(),l=a.clone().normalize(),b=we(0,-1,0).applyQuaternion(i),x=s.clone().lerp(l,.59).normalize(),v=Ue().setFromUnitVectors(b,x).multiply(i),p=Ue().setFromUnitVectors(x,s).multiply(v);function y(S,R,K,j,D,L,M){let U=D.clone().applyQuaternion(j).multiplyScalar(M),C=S.makeRotationFromQuaternion(j).scale(we(M,M,M)).elements,Q=L.sub(U);C[4]+=Q.x/D.y,C[5]+=Q.y/D.y,C[6]+=Q.z/D.y;let E=R.clone().applyMatrix4(S);C[12]=K.x-E.x,C[13]=K.y-E.y,C[14]=K.z-E.z}let z=h.clone().sub(f),Z=z.clone().applyQuaternion(i),V=e[d.fore];y(V,f,n,v,z,Z.lerp(a,.38),c);let g=m.clone().applyMatrix4(V).sub(n).addScaledVector(s,-.35*u.length()).addScaledVector(l,.35*u.length());y(e[d.yoke],m,o,p,m.clone().sub(f),g,c)}function Ka(e,t,o,n,r,i,c=.073,d=0,m=0){let f=e.bones,h=$t(t),u=ct(Jo,t),a=ct(fs,t),s=ct(sn,t),l=we(0,-.071,-.016),b=n.clone().sub(l.applyQuaternion(r));f[h.hand].copy(at(s,b,r)),f[h.cuffPin].copy(f[h.hand]),t<0&&f[Qe.mug].copy(f[h.hand]);let x=b.clone().sub(o),v=x.length();x.normalize();let p=we(t*i,-.067+d*(.026-.004*m),-.014);p.addScaledVector(x,-p.dot(x)).normalize();let y=.16,z=.132,Z=ie((y*y-z*z+v*v)/(2*v),.04,v*.526),V=ie(Math.sqrt(me(0,y*y-Z*Z)),.012,c+d*.022*w(.247,.159,v)),q=o.clone().addScaledVector(x,Z-.002*d).addScaledVector(p,V);if(f[h.arm].copy(go(u,a,o,q)),ka(f,t,o,q,b,r,1+.045*d),d){let g=1+.062*d;f[h.arm].multiply(at(u,u,Ue(),we(g,1,g)))}}import*as ro from"../vendor/three.module.min.js";import*as Wo from"../vendor/three.module.min.js";var Cn=[],an=[];function xr(e){return import("./decode.js?v=0b57c32c7fc").then(({comb:t})=>t(e))}function Sa(e){if(e.current||!Cn.length)return;let t=e.current=Cn.shift();e.thread.postMessage(t.args)}function br(e){for(let o=0;o<e;o++){let n;try{n=new Worker(new URL("./decode.js?v=0b57c32c7fc",import.meta.url),{type:"module"})}catch{break}let r={thread:n,current:null};an.push(r),n.onmessage=({data:i})=>{let{resolve:c,reject:d}=r.current;i.error?d(Error(i.error)):c(i),r.current=null,Sa(r)},n.onerror=i=>{i.preventDefault(),n.terminate();let c=an.indexOf(r);if(!(c<0))if(an.splice(c,1),r.current&&Cn.unshift(r.current),an.length)for(let d of an)Sa(d);else for(let d of Cn.splice(0))d.resolve(xr(d.args))}}function t(){for(let o of an.splice(0))o.thread.terminate();Cn.length=0}return t}var Ro=(e,t=3,o=!1)=>new Wo.BufferAttribute(e,t,o);function yr({position:e,directions:t,skin:o,dye:n,detail:r}){return{position:Ro(e),normal:Ro(t,4,!0),skin:Ro(o,4),dye:Ro(n,4,!0),detail:Ro(r,4)}}function gr(e){return an.length?new Promise((t,o)=>{Cn.push({args:e,resolve:t,reject:o});for(let n of an)Sa(n)}):xr(e)}async function wr(e){let{position:t,normal:o,index:n}=await gr({name:"needle"});e.setAttribute("position",Ro(t)),e.setAttribute("normal",Ro(o)),e.setIndex(Ro(n,1))}async function jo(e,t=841,o=1,n=1,r=1){let i=await fetch(new URL("./wool/"+e+".bin",import.meta.url));if(!i.ok)throw Error("Missing wool pattern "+e);let c={name:e,seed:t,amount:o,scale:n,portion:r,source:await i.arrayBuffer()},d=await gr(c),m=yr(d),f=new Wo.Box3().setFromArray(d.box),h=new Wo.Box3().setFromArray(d.ends.box);function u(s,l=0,b=m){let x=l?new Wo.InstancedBufferGeometry:new Wo.BufferGeometry;return Object.assign(x.attributes,b),x.boundingBox=b===m?f:h,x.boundingSphere=x.boundingBox.getBoundingSphere(new Wo.Sphere),x.setIndex(Ro(s,1)),l&&(x.instanceCount=l),x}let a=u(d.ends.index,0,yr(d.ends));return a.userData.full=d.ends.total??a.index.count,r<1&&a.setDrawRange(0,2*Math.floor(a.userData.full*.5*r)),{plain:u(d.index),plush:u(d.fur,9),caster:u(d.shadow),garden:d.garden?u(d.garden):null,silver:d.silver?u(d.silver):null,ends:a}}import*as tt from"../vendor/three.module.min.js";var Wt=e=>({value:e});function qr(e,t,o=!1){let n=new tt.TextureLoader,r=[],[i,c,d,m,f,h,u]=["card.jpg","floss.jpg","pressed.jpg","canopy.webp","tow.jpg","skein.jpg",...o?[]:["down.jpg"]].map(D=>{let L;return r.push(new Promise((M,U)=>{L=n.load(new URL("./wool/"+D,import.meta.url).href,M,void 0,U)})),L}),a=Promise.all(r);u&&(u.wrapS=u.wrapT=tt.RepeatWrapping,u.anisotropy=2),f.wrapS=f.wrapT=tt.RepeatWrapping,f.anisotropy=2,m.wrapS=m.wrapT=tt.RepeatWrapping,h.wrapS=h.wrapT=tt.RepeatWrapping,h.anisotropy=2,d.wrapS=d.wrapT=tt.RepeatWrapping,d.anisotropy=o?3:1,c.wrapS=c.wrapT=tt.RepeatWrapping,c.anisotropy=o?2:1,i.wrapS=i.wrapT=tt.RepeatWrapping,i.anisotropy=o?3:1;let s=rt(31991),l=new tt.DataTexture(Uint8Array.from({length:256*256},()=>s(0,256)),256,256,tt.RedFormat);l.wrapS=l.wrapT=tt.RepeatWrapping,l.magFilter=tt.NearestFilter,l.minFilter=tt.NearestFilter,l.needsUpdate=!0;let b=new tt.Scene,x=new tt.Scene,v=new tt.Scene,p=new tt.OrthographicCamera(-1,1,1,-1,.1,40),y=new tt.DepthTexture(1024,1024,tt.UnsignedIntType);y.compareFunction=tt.LessEqualCompare,y.minFilter=y.magFilter=tt.LinearFilter;let z=new tt.WebGLRenderTarget(1024,1024,{format:tt.RedFormat,depthTexture:y,generateMipmaps:!1}),Z=new tt.DepthTexture(1,1,tt.UnsignedIntType);Z.compareFunction=tt.LessEqualCompare,Z.minFilter=Z.magFilter=tt.LinearFilter;let V=new tt.WebGLRenderTarget(1,1,{format:tt.RedFormat,depthTexture:Z,generateMipmaps:!1}),q=new tt.Matrix4,g=!1,S=new tt.Vector3(-.54,.89,.74).normalize(),R={uReveal:Wt(!1),uGust:Wt(0),uCanopy:Wt(m),uCloth:Wt(i),uTow:Wt(f),uPress:Wt(d),uWeft:Wt(h),uDown:Wt(u||h),uNap:Wt(c),uFlecks:Wt(l),uSun:Wt(S),uDepth:Wt(y),uKey:Wt(new tt.Matrix4),uBlur:Wt(.0023),uBias:Wt(12e-5),uSunSize:Wt(1),uDusk:Wt(0),uLate:Wt(0),uStudio:Wt(1),uClock:Wt(0),uBrush:Wt([new tt.Vector3(50,50,50),new tt.Vector3(50,50,50)]),uPads:Wt(Array.from({length:4},()=>new tt.Vector3(50,50,50))),uPaw:Wt(new tt.Vector3(50,50,0)),uDent:Wt(new tt.Vector4),uSatin:Wt(new tt.Vector4),uFleece:Wt(e.phone?5:9)};function K(D,L,M=!0){p.left=p.bottom=-L*.5,p.right=p.top=L*.5,p.position.copy(D).addScaledVector(S,19),p.lookAt(D),p.updateProjectionMatrix(),p.updateMatrixWorld(),R.uKey.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),R.uBlur.value=(M?.023:.0172)/L,R.uSunSize.value=L,R.uBias.value=M?31e-5:77e-6,v.children.length>0&&((z.width!==V.width||!g||!q.equals(R.uKey.value))&&(V.setSize(z.width,z.height),t.setRenderTarget(V),t.render(v,p),t.setRenderTarget(null),t.initRenderTarget(z),q.copy(R.uKey.value),g=!0),t.copyTextureToTexture(V.depthTexture,y),t.autoClear=!1),t.setRenderTarget(z),t.render(x,p),t.autoClear=!0,t.setRenderTarget(null)}function j(D){t.compile(new tt.Mesh(void 0,D),p,b)}return{scene:b,casters:x,scenery:v,baked:V,uniforms:R,sun:S,key:p,shadow:z,map:K,prepare:j,loaded:a}}var hn=`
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
`,Wa=`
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
`,Ot=`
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
${hn}
const vec2 disc[12]=vec2[12](
 vec2(.11,.07),vec2(-.26,.31),vec2(.46,-.29),vec2(.12,.68),
 vec2(-.76,-.39),vec2(.74,.37),vec2(-.61,.71),vec2(-.17,-.79),
 vec2(-.9,.12),vec2(.84,-.48),vec2(-.34,-.18),vec2(.27,-.89));
${Wa}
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
`,Mn=`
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
`,Ms=`
float treadBed(vec2 local){
  vec2 wheel=abs(abs(local-vec2(0.,1.-${qt.offset}))-vec2(.283,${qt.radius}));
  // The four corners block the sky too. Measure from the nearest
  // part of each folded panel, then soften with distance from the nap.
  vec2 box=max(abs(local-vec2(0.,.547))-vec2(.0983,.0534),vec2(0.));
  vec2 belly=max(abs(local-vec2(0.,1.))-vec2(.1367,.1634),vec2(0.));
  vec2 edge=max(wheel-vec2(.018,.004),vec2(0.));
  float shade=.779*exp(-dot(edge,edge)*191.73)+
    .656*exp(-57.*dot(belly,belly))+.835*exp(-77.*dot(box,box));
  return shade;
}
`,Ns=`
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
`;var La=`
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
  ${Wa}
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
`,Ta=`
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
${Ot}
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
}`;async function yo(e,t,{seed:o=8888,lint:n=1,fibreScale:r=1,fur:i=!1,shared:c=null}={}){let d=Array.from({length:46},()=>new ro.Matrix4),m=new ro.Group,f=new ro.Group;t.scene.add(m),t.casters.add(f);let h={...t.uniforms,uBones:{value:d},uOnlyArms:{value:0},uAside:{value:0},uSettle:{value:0},uFinder:{value:new ro.Vector4(0,0,0,0)},uCount:{value:0},uRoves:{value:i},uMachine:{value:e==="push"},uBodyNap:{value:1},uLoft:{value:1}},u=(q,g=!1)=>{let S=new ro.ShaderMaterial({uniforms:h,vertexShader:La,fragmentShader:q==="CAST"?"void main(){gl_FragColor=vec4(1.);}":Ta,defines:{[q]:1},transparent:g,depthWrite:!g}),R=q==="LINT"?new ro.LineSegments(void 0,S):new ro.Mesh(void 0,S);return R.frustumCulled=!1,e==="buckeye"&&(R.userData.macro=!0),q==="FLEECE"&&(R.renderOrder=5),q==="LINT"&&(R.renderOrder=6),(q==="CAST"?f:m).add(R),R},a=u("FABRIC"),s=u("FLEECE",!0),l=u("LINT",!0),b=u("CAST"),x=e==="earth"?.134:e==="butterfly"?.216:1,v=c||await jo(e,o,n,r,x);a.geometry=v.plain,s.geometry=v.plush,l.geometry=v.ends,b.geometry=v.caster;let p=[];if(e==="mo")for(let q of[a,s,l]){let g=q.geometry,S=g.index.array,R=g.attributes.skin.array,K=q.isLine?2:3,j=(U,C)=>U===21||U===22||U===28||U===29||(U===20||U===27)&&C===9,D=new S.constructor(S.length),L=0,M=S.length;for(let U=0;U<S.length;U+=K){let C=j(R[S[U]*4],g.attributes.detail.array[S[U]*4+1]);C||(M-=K);let Q=C?L:M;for(let E=0;E<K;E++)D[Q++]=S[U+E];C&&(L=Q)}S.set(D),p.push([g,L])}let y=new ro.Vector3,z=e==="mo",Z=e==="push";function V(){for(let[q,g]of p)q.setDrawRange(0,h.uOnlyArms.value>.5?g:1/0);if(m.updateMatrixWorld(!0),f.matrixAutoUpdate=!1,f.matrix.copy(m.matrixWorld),f.matrixWorldNeedsUpdate=!0,f.visible=m.visible,t.camera&&t.scale&&e!=="buckeye"&&h.uOnlyArms.value<.5){y.set(0,z?1.11:Z?.29:.14,Z?.84:0).applyMatrix4(m.matrixWorld);let q=t.scale/Math.max(.15,y.distanceTo(t.camera.position)),g=z?.138+91e-5*q:Z?.245+.00116*q:e==="kitten"?.023+39e-5*q+Math.min(.528,Math.max(0,q-460)*97e-5):x<1?x:.066+46e-5*q;g=Math.min(1,g*t.fibres);let S=v.ends.userData.full;v.ends.setDrawRange(0,Math.round(.5*S*g)*2),h.uBodyNap.value=1+.558*(1-g)}else h.uBodyNap.value=1;v.plush.instanceCount=t.uniforms.uFleece.value,s.visible=v.plush.instanceCount>0}return{name:e,geometry:v,root:m,cast:f,sync:V,bones:d,surface:a,shell:s,fibres:l,caster:b,uniforms:h}}function Gs(e,t={}){let{yaw:o=0,nod:n=0,cant:r=0,breath:i=0,blink:c=!1,song:d=0,wing:m=0,fly:f=0,flap:h=0,flick:u=0,tail:a=0,crouch:s=0,peck:l=0,feet:b=f,chin:x=0,grip:v=0,launch:p=0,fold:y=0}=t,z=e.bones,Z=w(.34,.959,l),V=1-Z,q=l+.038*Z*(1-w(.881,1,l)),g=we(0,.042,-.004),S=z[1].copy(at(g,we(0,.042-.009*s-.0016*Z,-.004+.004*l),Ue(.133*s+.969*l+.512*f-.047*i*V),we(1+.037*i*V,1-.06*s,1+.025*i*V))),R=we(0,.104,.015),K=R.clone().applyMatrix4(S),j=z[2].copy(at(R,K,Ue(n*V+1.365*q-.17*d+.26*f-.105*x,o*V+.046*Z,r*V)));z[c?4:3].copy(j),z[c?3:4].copy(jt),z[5].copy(j).multiply(Rt(we(0,.132,.057),Ue(-.144*d))),z[6].copy(j).multiply(Rt(we(0,.132,.057),Ue(.367*d)));for(let D of[-1,1]){let L=D<0?7:11,M=we(D*.038,.108,.013),U=Ue(.551*m),C=Ue(0,0,(1.529*m+.099*h+.079*u)*D).multiply(U);C.premultiply(Ue(0,-1.523*m*D)),C.premultiply(Ue(0,0,.969*h*D)),C.premultiply(Ue(-.33*f+p));let Q=z[L].copy(S).multiply(Rt(M,C)),E=we(D*.044,.083,-.024);for(let I=1;I<4;I++){let Y=(2-I)*.131*m;z[L+I].copy(Q).multiply(at(E,E,Ue(Y,(.039*h+.097*m)*D,-.038*m*D),we(1,1+.428*m,1+.552*m)))}let N=we(D*.015,.053,-.009),te=we(D*.021,.004,.002),ee=w(.054,.78,b),G=N.clone().applyMatrix4(S),$=Ue(1.45*b+.368*y,.112*b*D,-.078*b*D),H=te.clone().sub(N).applyQuaternion($).add(G);H.z+=.014*y,H.y+=.0067*y;let ne=at(te,te.clone().lerp(H,ee),$,we(1,1,1));z[D<0?16:17].copy(ne),z[D<0?26:27].copy(ne).multiply(at(te,te,Ue(),we(1,1-.211*s*V,1)));let ce=D<0?18:22,_=v+.983*ee*(1-v)+.46*y;for(let I=0;I<3;I++){let Y=[.345,.53,.721][I]*_,F=we(D*.021,.004,.002+[.00149,.0067,.01172][I]);z[ce+I].copy(ne).multiply(Rt(F,Ue(Y)))}z[ce+3].copy(ne).multiply(Rt(we(D*.021,.004,-.005),Ue(-.435*_)))}z[15].copy(S).multiply(Rt(we(0,.058,-.047),Ue(a*.593+.21*f,.144*u)))}function zr(e,t={}){let{yaw:o=0,nod:n=0,tilt:r=0,bob:i=0,blink:c=!1,sniff:d=0,clutch:m=0,down:f=0,peek:h=0,pop:u=0,duck:a=!1}=t,s=e.bones,l=we(0,.114,.003),b=l.clone().add(we(0,-.012+.004*i-.162*f-.074*f**4+.018*u+.004*h,.006*i-.015*h));s[1].copy(at(l,b,Ue(.151*f,.328*o)));let x=s[2].copy(at(l,b,Ue(n+(a?.681*f:0),o,r)));s[c?4:3].copy(x),s[c?3:4].copy(jt);let v=we(0,.167,.102);s[5].copy(x).multiply(at(v,v.clone().add(we(0,.004*d,.003*d)),Ue(-.214*d)));for(let p of[-1,1]){let y=we(p*.082,.094,.079),z=m*(p>0?.474:1),Z=w(p<0?.162:.014,p<0?.719:.493,f),V=4*Z*(1-Z),q=(a?-.135*f:-.083*Z+.043*V)+.005*z+.002,g=y.clone().add(we(-p*.036*Z,q,-.035*Z));s[p<0?6:7].copy(at(y,g,Ue(-.273*z-.589*V,-p*.13,.124*z)))}}function Ps(e,t=0,o=t){for(let n of[-1,1])for(let r=0;r<2;r++){let i=(n>0?3:1)+r;e.bones[i].makeRotationZ((r?t:o)*n)}}var T1=[[.186,.192,.023,.14,.271,.072],[-.212,.205,.019,.164,.31,.056],[-1.147,.233,.029,.194,.358,.143],[-1.453,.217,.019,.195,.294,.099],[-1.772,.18,.021,.203,.389,.175],[2.124,.222,.028,.218,.314,.113],[1.861,.213,.022,.247,.266,.073],[1.182,.238,.03,.287,.272,.114],[1.386,.178,.017,.298,.37,.175],[1.659,.226,.016,.233,.266,.097]];function kr(e,t){let o=e.bones;if(!(t===e.time||t>1&&e.time>1)){e.time=t;for(let n=1;n<=4;n++){let r=ie((t-.138-n*.033)/(.176+n*.019)),i=r*(1-r);o[n].makeTranslation(.009*k(n*2.383)*i,.106*i,.017*A(n*2.349)*i)}for(let[n,[r,i,c,d,m,f]]of T1.entries()){let h=o[n+5],u=(t-d)/m;if(u>1.539){h.identity();continue}let a=ie(u),s=ie((u-1)*2.3),l=4*s*(1-s),b=.222-.88*i+c*.26,x=.045*(1-a)+4*a*(1-a)*f+l*.012,v=(.111-i)*(1-a)-.021*(1-s),p=we(k(r)*i,b,A(r)*i);if(u<0){h.makeTranslation(-.734*p.x,-.032,-.734*p.z);continue}let y=we(p.x+k(r)*v,p.y+x,p.z+A(r)*v),z=1-a+.149*(1-s);h.copy(at(p,y,Ue(-z*2.03*A(r),z*.816,z*2.177*k(r))))}}}var Oo=2;function Kr(e,t,o,n,r,i,c,d,m=0){let{end:f,reduced:h}=t,u=e.aspect,a=ie((u-.75)*2),s=(U,C)=>fe(U,C,a),l=!h&&!t.skip,b=qe(f-Oo);if(e.near=fe(.025,.0027,l?1-w(.14,.61,b):0),f<Oo){let U=l?w(1.2,2.34,f):0,C=i.clone().sub(r),Q=He(C.x,C.z),E=st(C.x,C.z),N=E+ie(Ae(st(-r.x,-r.z)-E),-.673,.673)*U,te=fe(st(-C.y,Q),.785,U);if(t.first)return o.copy(r),o.y+=U*.21,n.copy(i),n.y+=U*(.19+.66*Q),[c-2*U,d*(1-U)];let ee=.986*U;return o.set(ie(r.x-k(E)*ee,-4.5,4.5),r.y+2.152*U,ie(r.z-A(E)*ee,-5,9)),n.copy(o).add(we(k(N),-Math.tan(te),A(N)).multiplyScalar(me(.2,Q))),[fe(c,s(61,48),U),d*(1-U)]}let x=h?1:w(1.908,2.8,f);o.set(fe(-1.913,-.4,x),fe(3.384,1.7,x),fe(4.795,6.6,x)),n.set(fe(.512,s(2.6,2),x),fe(.32,s(.95,1.05),x),-1),c=fe(s(67,48),s(58,42),x);let v=w(2.796,3.687,f)*(1-w(4.546,6.054,f)),p=w(2.795,4.131,f)*(1-w(4.357,5.999,f)),y=ie((.46-u)/.126),z=me(0,.592/u-.606)*w(1.929,2.839,f)*(1-w(2.769,3.674,f));n.x-=s(2.584,1.216)*v,n.y-=s(.654,.694)*v,o.y+=s(1.286,.919)*p,o.z-=s(.247,.703)*p,c+=s(1.83+13*y,-.544)*v;let Z=w(4.411,6.064,f),V=w(7.897,10.49,f),q=ie((1.752-u)/.527),g=we(s(fe(.056,1.227,V),fe(1.183,.691,V)),s(fe(1.148,1.135,V),fe(.888,.971,V)),s(fe(5.454,4.5,V),fe(4.729,4.879,V))),S=we(s(fe(1.423,2.0464,V),fe(1.601,1.379,V)),s(fe(.616,.5962,V),fe(.684,.728,V)),s(1.051-.555*V,1.48)),R=ie((u-.462)/.321),K=2/oo*Math.atan(fe(.384+.082*R,.471+.081*R,V)/me(u,.309)),j=s(K,fe(44.932,40.11,V)+15*q);o.lerp(g,Z),n.lerp(S,Z),c=fe(c,j,Z);let D=m*V,L=D*fe(.917,.508,a),M=1-1.279*D*a;return M<1&&(c=2/oo*Math.atan(Math.tan(c*oo*.5)/M)),[c,a*Z*fe(-.125,-.082,V)-2*L-.1*R*(1-a)*Z,a*Z*fe(-.189,-.064,V)+.653*D*a-z-.045*(1-a)*Z*(1-V)]}async function Sr(e,t){let o=await yo("buckeye",t,{lint:e.phone?5.132:8.148,seed:1354,fibreScale:.727});o.uniforms.uStudio={value:2},o.uniforms.uSun={value:we()};for(let m of[o.surface,o.shell,o.fibres])m.material.uniforms.uSun=o.uniforms.uSun,m.material.uniforms.uStudio=o.uniforms.uStudio;let{camera:n}=e.lens,r=we(),i=we(0,0,1),c=Ue();function d(){let m=e.end;if(o.root.visible=o.cast.visible=!1,e.reduced||e.skip||m<1.19||m>2.853)return;o.uniforms.uSun.value.set(-.41,.738,.82).normalize().applyQuaternion(n.quaternion);let f=m-Oo,h=qe(f),u=f<0?-1:1,a=1.62,s=n.aspect,l=Te(.855/s,fe(.665,.45,w(.737,1.394,s))),b=l*s;o.uniforms.uFinder.value.set(1/b,1/l,0,-1);let x=.01037/me(b,l),v=w(.13,.512,h),p=Math.floor(m*12)/12,y=Re*4.345*p,z=w(.11,.311,h),Z=z*(.29+.786*A(y)),V=z*(.39+.763*A(y-.847)),q=x+(.047*w(0,.059,h)+.946*h)*h*fe(1,ie(.85/b,.88,3.01),w(.065,.38,h)),g=.359*k(Te(1,h/.176)*Ze*.5)+.186*w(.128,.427,h)+1.479*w(.402,.804,h),S=q*b*u*g,R=u*.018*h+q*l*(.266*k(f*7.2)+.148*u)*v,K=1.957-.379*v*k(f*8.7),j=v*(f>0?.7:-.813);c.copy(Ue(0,0,K)).multiply(Ue(Ze*.5+j,0,.126*z*u)),r.set(.029,.00536,.019).multiplyScalar(a*(1-v)).applyQuaternion(c);let D=o.root;D.position.set(S,R,-q).sub(r).applyMatrix4(n.matrixWorld),D.quaternion.copy(n.quaternion).multiply(c),D.scale.setScalar(a/16),D.visible=!0,Ps(o,Z,V),o.sync(),o.cast.visible=!1}return d}var Do=(e,t,o)=>Math.max(t,Math.min(o,e)),Z1=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e));function Xs({W:e,D:t,corner:o=0,cut:n=.8,speed:r=1.4,ahead:i=.85,edge:c=.3,burst:d=1.1,keep:m=1/0,start:f,random:h=Math.random}){let a=Math.round(e/.04),s=Math.round(t/.04),l=new Uint8Array(a*s*4),b=new Uint8Array(a*s),x=0,v=0,p=0,y=0,z=K=>(K+.5)*.04-e/2,Z=K=>(K+.5)*.04-t/2,V=(K,j)=>{let D=Math.max(0,Math.abs(K)-(e/2-o)),L=Math.max(0,Math.abs(j)-(t/2-o));return o?Math.hypot(D,L)<=o:!D&&!L};for(let K=0;K<s;K++)for(let j=0;j<a;j++)V(z(j),Z(K))&&(b[K*a+j]=1,x++);let q={mask:l,cols:a,rows:s,phase:"ready",time:0,daisies:[],picked:0},g=(K,j)=>{let D=Math.floor((K+e/2)/.04),L=Math.floor((j+t/2)/.04);return D<0||L<0||D>=a||L>=s||!b[L*a+D]||l[(L*a+D)*4]>0};function S(K,j,D,L,M,U,C){let Q=Math.max(0,Math.floor((Math.min(K,D)-M+e/2)/.04)),E=Math.min(a-1,Math.ceil((Math.max(K,D)+M+e/2)/.04)),N=Math.max(0,Math.floor((Math.min(j,L)-M+t/2)/.04)),te=Math.min(s-1,Math.ceil((Math.max(j,L)+M+t/2)/.04)),ee=D-K,G=L-j,$=1/Math.max(1e-9,ee*ee+G*G),H=0;for(let ne=N;ne<=te;ne++)for(let ce=Q;ce<=E;ce++){let _=ne*a+ce;if(!b[_])continue;let I=z(ce)-K,Y=Z(ne)-j,F=Do((I*ee+Y*G)*$,0,1);if((I-ee*F)**2+(Y-G*F)**2>M*M)continue;let B=_*4;l[B]||(l[B]=255,v++,H++),l[B+2]=Math.round(127.5*(1+U)),l[B+3]=Math.round(127.5*(1+C)),q.onLay?.(_)}return H*.04*.04}function R(){let K=null,j=-1/0;for(let D=0;D<60;D++){let L=(h()-.5)*(e-1.2),M=(h()-.5)*(t-1.2),U=Math.hypot(L-q.deck.x,M-q.deck.z);if(g(L,M)||U<Math.min(1.6,e*.35))continue;let C=h();for(let Q=0;Q<8;Q++)g(L+Math.cos(Q*.785)*.7,M+Math.sin(Q*.785)*.7)||C++;q.daisies.length||(C-=Math.abs(U-2.4)*2),C>j&&(j=C,K={x:L,z:M,picked:!1,age:0})}K&&q.daisies.push(K)}return q.isCut=g,q.progress=()=>v/x,q.width=()=>n*(1+.15*q.picked),q.reset=()=>{for(let K=0;K<l.length;K++)l[K]=0;v=p=y=0,Object.assign(q,{x:f.x,z:f.z,angle:f.angle,v:0,turn:0,walked:0}),Object.assign(q,{phase:"ready",time:0,daisies:[],picked:0}),q.deck={x:q.x+i*Math.sin(q.angle),z:q.z+i*Math.cos(q.angle)},R()},q.advance=(K,j,D)=>{let L=0,M=0,U=!!D&&D.go!==void 0&&(D.go||D.turn);if(U?(K.phase==="ready"&&(K.phase="mowing"),K.turn+=Do(D.turn*1.9-K.turn,-9*j,9*j),L=D.go<0?D.go*r*.45:D.go*r*(1-.3*Math.abs(D.turn))):D&&D.power>.05&&(K.phase==="ready"&&(K.phase="mowing"),M=Z1(K.angle,Math.atan2(D.x,D.z)),L=r*D.power*Math.max(0,Math.cos(M))),K.phase==="mowing"&&(K.time+=j),!U){let G=Math.min(3.4,Math.abs(K.turn)+20*j)*j;K.turn=Do(M*(1-Math.exp(-16*j)),-G,G)/j}K.angle+=K.turn*j,K.v+=Do(L-K.v,-8*j,5*j);let C=Math.sin(K.angle),Q=Math.cos(K.angle),E=K.deck,N=Do(E.x+C*K.v*j,c-e/2,e/2-c),te=Do(E.z+Q*K.v*j,c-t/2,t/2-c);if(o){let G=Math.max(o,c),$=e/2-G,H=t/2-G,ne=Math.abs(N)-$,ce=Math.abs(te)-H,_=Math.hypot(ne,ce);ne>0&&ce>0&&_>G-c&&(N=Math.sign(N)*($+ne/_*(G-c)),te=Math.sign(te)*(H+ce/_*(G-c)))}N=Do(N,i*C-e/2-m,i*C+e/2+m),te=Do(te,i*Q-t/2-m,i*Q+t/2+m);let ee=Math.hypot(N-E.x,te-E.z);return K.walked+=ee,K.v=Math.sign(K.v)*Math.min(Math.abs(K.v),ee/j+.05),K.deck={x:N,z:te},K.x=N-i*C,K.z=te-i*Q,{from:E,x:N,z:te,sx:C,sz:Q,moved:ee}},q.step=(K,j)=>{if(q.phase==="done"||q.phase==="finishing")return 0;let{from:D,x:L,z:M,sx:U,sz:C,moved:Q}=q.advance(q,K,j),E=0;q.blade!==!1&&q.phase==="mowing"&&Q>1e-6&&(E=S(D.x,D.z,L,M,q.width()/2,U,C));for(let N of q.daisies)N.age+=K,q.blade!==!1&&!N.picked&&Math.hypot(N.x-L,N.z-M)<q.width()/2+.1&&(N.picked=!0,N.age=0,q.picked++),N.picked&&N.age<.45&&(E+=S(N.x,N.z,N.x,N.z,d*(1-(1-N.age/.45)**3),U,C));return q.daisies.length<3&&q.progress()>=[0,.24,.5][q.daisies.length]&&R(),q.progress()>p+.01?(p=q.progress(),y=0):q.phase==="mowing"&&(y+=K),(q.progress()>=.9||q.progress()>=.84&&y>5)&&(q.phase="finishing"),E},q.sweep=(K,j)=>{q.phase="finishing";for(let D=0;D<a;D++){let L=j&&K<1?Do(j(z(D)),0,1):K;for(let M=Math.floor(s*(1-L));M<s;M++){let U=M*a+D,C=U*4;!b[U]||l[C]||(l[C]=255,v++,l[C+2]=128,l[C+3]=Math.floor((z(D)+e/2)/n)%2?255:0,q.onLay?.(U))}}K>=1&&(q.phase="done")},q.reset(),q}import{Quaternion as O1,Euler as C1,PerspectiveCamera as M1,Vector3 as N1,Vector4 as G1,Raycaster as P1,Vector2 as X1,Plane as F1}from"../vendor/three.module.min.js";import{Euler as Lr,Quaternion as Tr,Vector3 as V1}from"../vendor/three.module.min.js";var vs=new Lr(0,0,0,"YXZ"),j1=new Lr(0,0,0,"YXZ"),Za=new Tr,Wr=new Tr,Fs=new V1,Bt={},ys=new WeakMap,Nn=e=>ys.get(e);function Zr(e,t,o,n){if(e.picked)return;let r=ys.get(e),i=e.x-t.x,c=e.z-t.z,d=k(t.angle),m=A(t.angle),f=i*d+c*m,h=i*m-c*d,u=f-ie(f,-.099,n?.604:.987),a=He(h,u),s=.597-.094*w(.207,.588,f);if(a>s+.083&&!r)return;let l=r||{x:0,z:0,y:0,sink:0,weight:0,v:0},b=s-a,x=b>.069?b:me(0,b+.069)**2/.276,v=1-w(.079,.412,a),p=v;if(l.sink>v){let g=l.v+25*(l.sink-v),S=Math.exp(-25*o);p=v+S*(l.sink-v+g*o),l.v=S*(l.v-g*25*o),p<.001&&(p=l.v=0)}else l.v=0;let y=x*(1-w(.936,1,p))/me(.02,a),z=y*(h*m+u*d),Z=y*(u*m-h*d),V=x<1e-4?Math.exp(-o*17):0;l.x=fe(z,l.x,V),l.z=fe(Z,l.z,V),l.sink=p,l.weight=He(l.x,l.z),l.y=-.082*Te(1,l.weight**2*6.79)-p*.574,l.sink>1e-4||l.weight>1e-4?ys.set(e,l):r&&ys.delete(e)}function xs(e,t){let o=e.clock,n=e.reduced?0:k(o*3.9),r=e.reduced?0:k(o*1.7),i=e.visit?.d===t?e.visit.bow:0,c=e.lens.camera.position;Bt.x=t.x+.009*r,Bt.z=t.z+.004*r,Bt.y=Vn+.012*n-.013*i;let d=c?qe(c.y-Bt.y)/me(.308,He(c.x-t.x,c.z-t.z)):0;Bt.rx=.742+.228*(1-w(.092,.264,d))+.067*r-.103*i,Bt.ry=c?st(c.x-t.x,c.z-t.z):0;let m=dn(e);if(c&&m){let h=e.lens.camera,u=h.matrixWorld?.elements,a=u?Ae(st(u[8],u[10])-Bt.ry):0,s=m*w(.856,1.47,h.aspect)*(1-w(.813,1.52,qe(a)));Bt.ry+=.84*a*s,Bt.rx+=.134*s-.066*s*w(.281,.783,qe(a))}Bt.rz=.084+.056*r+.069*i,Bt.scale=1.799*(1+n*.027);let f=ys.get(t);return f&&(Bt.x+=f.x,Bt.z+=f.z,Bt.y+=f.y,Bt.scale*=1-.571*f.sink,Bt.rx+=f.weight*.461,Bt.rz+=f.x*.639),Bt}function Vr(e,t,o){let n=xs(e,t);Za.setFromEuler(vs.set(n.rx,n.ry,n.rz)),Fs.set(-.027573,.020792,-.068372).multiplyScalar(n.scale).applyQuaternion(Za),o.x=n.x+Fs.x,o.y=n.y+Fs.y,o.z=n.z+Fs.z,Wr.setFromEuler(j1.set(-.227736,.426,-.106752)).premultiply(Za),vs.setFromQuaternion(Wr),o.yaw=vs.y,o.pitch=vs.x,o.bank=vs.z}function jr(e,t,o){let n=e.visit;if(!n||n.off||e.clock<n.contact-.055)return t;Vr(e,n.d,o);let r=w(-.055,-.006,e.clock-n.contact);for(let i of["x","y","z"])o[i]=fe(t[i],o[i],r);for(let i of["yaw","pitch","bank"])o[i]=t[i]+r*Ae(o[i]-t[i]);return o}var vn=(e,t)=>He(e.x-t.x,e.z-t.z);function Or(e,t,o){let n=e.s,r=new WeakSet,i=0,c={},d={},m={},f=()=>{m.x=o.x,m.y=o.y,m.z=o.z,m.yaw=o.yaw,m.pitch=o.pitch,m.bank=o.bank};function h(){r=new WeakSet,i=1.628,e.visit=null,o.fold=0}function u(s){let l=e.clock;if(!e.visit){if(e.arrival>=0){i=l+.855;return}if(l<i||t.wait<4.22||t.mode!=="hide"||e.end>=0||e.reduced)return;i=l+.331;let g;for(let S of n.daisies)if(!(S.age<.53||S.picked||r.has(S))&&!(vn(t,S)<.521||vn(o,S)>3.667||vn(n.deck,S)<1.881||vn(n,S)<1.3)){g=S;break}if(!g)return;r.add(g),e.visit={d:g,began:l,bow:0,contact:l+.901+.329*vn(o,g),off:0,x:o.x,y:o.y,z:o.z},f(),i=l+7.8}let b=e.visit,x=b.d,v=l-b.contact;if(!b.off&&(x.picked||vn(n.deck,x)<1.452||vn(n,x)<1.19||v>1.544||t.wait<2.066||t.mode!=="hide"||e.end>=0)&&(b.off=l,b.release=o.fold,b.load=b.bow,Object.assign(d,m)),b.off){let g=l-b.off;if(b.bow=b.load*(1-w(0,.145,g)-.39*je(.067,.202,.218,.41,g)),o.fold=b.release*(1-w(0,.119,g)),g>=.494){e.visit=null;return}let S=w(0,.124,g);d.y+=s*S*1.866,d.x+=s*S*.396,d.z+=s*S*.421,d.pitch-=s*S*2.897,a(d,1-w(.085,.433,g));return}b.bow=w(-.013,.164,v)+.566*je(.035,.143,.154,.296,v)-.246*je(.184,.316,.343,.497,v),o.fold=w(-.084,.172,v),Vr(e,x,c);let p=ie((l-b.began)/(b.contact-b.began)),y=k(p*Ze)*(1-w(.753,1,p)),z=w(.147,.831,p),Z=w(-.689,-.064,v);c.x=fe(b.x,c.x,z)+y*(.151+.078*k(v*11.71)),c.z=fe(b.z,c.z,z)+y*(.18+.052*k(v*14.067)),c.y=fe(b.y,c.y,w(0,1,p))+y*(.334+.114*A(v*9.841))+.103*je(.438,.633,.763,1,p);let V=st(c.x-m.x,c.z-m.z),q=m.yaw+ie(Ae(V-m.yaw),-s*6.95,s*6.95);c.yaw=q+Ae(c.yaw-q)*Z,c.pitch=fe(.287+.174*A(v*10.431),c.pitch,Z),c.bank=fe(.48*k(v*8.2),c.bank,Z),a(c,w(0,.287,p)),f()}function a(s,l){o.x=fe(o.x,s.x,l),o.y=fe(o.y,s.y,l),o.z=fe(o.z,s.z,l),o.yaw+=Ae(s.yaw-o.yaw)*l,o.pitch=fe(o.pitch,s.pitch,l),o.bank=fe(o.bank,s.bank,l)}return{reset:h,visit:u}}function Cr(e){function t(r,i){r.setFromCamera(i,e)}function o(r){return r.project(e)}function n(r,i){return i.subVectors(e.position,r).normalize()}return{project:o,aim:t,sight:n}}function Mr(e,t,o,n){let{s:r}=e,i=1/30,c={phase:r.phase,time:r.time,angle:r.angle,v:r.v,turn:r.turn,walked:0,deck:r.deck},d={steady:e.steady,lens:e.lens,first:e.first,reduced:e.reduced,s:c},m=e.target&&o?.x!=null,f=[{...t,d:0}],h=t,u=0;for(let a=0;a<32&&u<.786;a++){let s=o;if(m){let x=e.target.x-c.deck.x,v=e.target.z-c.deck.z,p=He(x,v);s=p<.033?null:{x,z:v,power:ie(p/.4,.1,1)}}r.advance(c,i,s);let l=n(d),b=He(l.x-h.x,l.z-h.z);if(b<1e-6)break;u+=b,f.push({...l,d:u}),h=l}return f}function Gn(e,t){let o=e.length;if(t<=0||o<2)return e[0];if(t>=e[o-1].d)return e[o-1];let n=1;for(;e[n].d<t;)n++;let r=e[n-1],i=e[n],c=(t-r.d)/(i.d-r.d);return{x:fe(r.x,i.x,c),z:fe(r.z,i.z,c),angle:fe(r.angle,i.angle,c),d:t}}var yn=.375;function Lo(e){let{s:t,first:o}=e,n=o||e.reduced?0:e.enteringFirst?1-w(5.237,6.649,e.arrival):1-w(.02,.862,t.time),r=e.enteringFirst?mn(e.lens.camera.aspect):n?w(1.156,1.696,e.lens?.camera?.aspect??1.778):0,i=t.angle-(e.enteringFirst?.207+.122*r:e.steady?.171+.098*r:.242+.26*r)*n,c=t.deck.x-k(i),d=t.deck.z-A(i);return{x:c,z:d,angle:i,welcome:n,turn:r}}var Rs=(e,t,o)=>{let n=k(o),r=A(o),i=qe(e+.048*n)+.072*qe(r)+.091*qe(n)-3.4,c=qe(t+.048*r)+.072*qe(n)+.091*qe(r)-3.55;return .002+.044*w(-.025,.063,me(i,c))},Ds=(e,t,o)=>({x:e,z:t,a:o,h:Rs(e,t,o)}),Js=(e,t,o=e.angle,n=0,r=.121)=>Ds(e.x+k(o)*n+t*r*A(o),e.z+A(o)*n-t*r*k(o),o),Va=(e,t,o)=>Ds(fe(e.x,t.x,o),fe(e.z,t.z,o),e.a+Ae(t.a-e.a)*o),bs=(e,t)=>{e.anchor=t,e.world=t,e.swing=0,e.t=0,e.ground=!0,e.lift=0,e.offset=0};function Nr(){let e=[-1,1].map(G=>({s:G})),t=new Kt,o=new Kt,n=new Kt,r=new Kt,i,c=null,d=null,m=0,f=1,h=0,u=0,a=yn,s=0,l=0,b=0,x=0,v=0,p=0,y=0,z=0,Z=0,V=0,q=-25,g=0;function S(G){t.reset(0),o.reset(0),n.reset(0),r.reset(0);let $=G.turn||0,H=G.angle+(.015+.142*$)*G.welcome;for(let ne of e)bs(ne,Js(G,ne.s,H,(ne.s<0?.086+.005*$:-.079-.059*$)*G.welcome));c=d=null,i=G,u=s=l=z=0,a=yn,m=0,f=1,b=x=0,v=G.angle,p=Z=V=g=0,y=(e[0].anchor.h+e[1].anchor.h)*.5,q=-25}function R(G,$=yn){c=G,u=0,a=$,G.start=G.world,G.aim=null,G.offset=G.ground?0:G.t,G.ground=!1,G.swing=1,G.t=G.offset,d=null}function K(G,$,H){let ne=Ds($.x,$.z,$.a);bs(G,ne),G.landed=H,g=H,s++,l+=a}function j(G,$,H,ne,ce=!1){let _=k(G.angle),I=A(G.angle),Y=Ae(H.a-G.angle),F=(H.x-G.x)*I-(H.z-G.z)*_,B=(H.x-G.x)*_+(H.z-G.z)*I,le=$*.108*A(ne),pe=-$*.108*k(ne),ve=He(F-le,B-pe),Ke=Te(1,(ce?.243:.26)/me(.001,ve)),ge=(ce?.389:.399)-(.21*A(Y)+.105*qe(k(Y))),Oe=ce?.264:.284;return F=ie(le+(F-le)*Ke,-Oe,Oe),B=ie(pe+(B-pe)*Ke,-.232,Te(.267,ge)),H.x=G.x+I*F+_*B,H.z=G.z+I*B-_*F,H}function D(G,$,H){let ne=e[$.s===1?0:1].world,ce=Ae(H.a-G.angle),_=Ae(ne.a-G.angle),I=G.angle+.5*(ce+_),Y=A(I)*$.s,F=-k(I)*$.s,B=(H.x-ne.x)*Y+(H.z-ne.z)*F,le=(H.z-ne.z)*Y-(H.x-ne.x)*F,pe=(ce-_)*.5,ve=A(pe),Ke=k(pe),ge=.024*ve+.096*Ke*$.s,Oe=.265+.068*qe(Ke)+.036*me(0,-Ke*$.s),Ce=.003*w(.078,.268,-Ke*$.s),be=O=>me(.24,Oe-ge)+Ce-.111*w(.157,.387,qe(O))+.008*w(.104,.238,qe(O))*w(.407,.329,qe(O))+.006*w(.189,.261,-O*$.s)*w(.396,.334,-O*$.s),J=-.5*(ce+_)*$.s,P=w(.511,.958,J)*w(.437,.229,le*$.s)*w(.123,.269,le*$.s),T=be(le)+.03*P,X=ie(B,me(.098,T),.32)-B;H.x+=Y*X,H.z+=F*X,j(G,$.s,H,t.x*.932);for(let O=0;O<2;O++){let se=(H.z-ne.z)*Y-(H.x-ne.x)*F,ue=be(se)-((H.x-ne.x)*Y+(H.z-ne.z)*F);if(ue<=.003)break;let oe=A(G.angle),W=k(G.angle),ae=oe*Y-W*F,he=W*Y+oe*F,re=(H.x-G.x)*W+(H.z-G.z)*oe,ze=he>0?re>.399-(.21*A(ce)+.105*qe(k(ce)))-.005:re<-.227,Se=ie(ue/(ze?ae*ae+.057:he*he+.057),0,.144),Ve=ze?ae*Se:0,We=ze?0:he*Se;H.x+=oe*Ve+W*We,H.z+=oe*We-W*Ve,j(G,$.s,H,t.x*.932)}let xe=()=>be((H.z-ne.z)*Y-(H.x-ne.x)*F)-((H.x-ne.x)*Y+(H.z-ne.z)*F),de=xe();if(de>.004){let O=G.angle+t.x*.932,se=G.x+.108*$.s*A(O),ue=G.z-.108*$.s*k(O),oe=(ne.x-se)*Y+(ne.z-ue)*F,W=H.x,ae=H.z,he=(H.z-ue)*Y-(H.x-se)*F,re=ie(oe+be((H.z-ne.z)*Y-(H.x-ne.x)*F),-.25,.259),ze=Math.sqrt(.26*.26-re*re),Se=ie(he,-ze,ze);H.x=se+Y*re-F*Se,H.z=ue+F*re+Y*Se,j(G,$.s,H,t.x*.932),xe()>de&&(H.x=W,H.z=ae)}return H.h=Rs(H.x,H.z,H.a),H}function L(G,$){let{world:H,s:ne}=$,ce=H.x-G.x,_=H.z-G.z,I=k(G.angle),Y=A(G.angle),F=ce*Y-_*I,B=ce*I+_*Y,le=H.a-G.angle,pe=.206*A(le)+.105*qe(k(le)),ve=t.x*.932,Ke=ne*(F*A(ve)-B*k(ve)),ge=F-ne*.108*A(ve),Oe=B+ne*.108*k(ve);return Ke>.001&&Ke<.247&&qe(F)<.284&&B>-.25&&B<.289&&B+pe<.411&&He(ge,Oe)<.273}function M(G,$,H,ne,ce){let{world:_,s:I}=$,Y=_.x-G.x,F=_.z-G.z,B=G.angle+t.x*.932,le=I*(Y*A(B)-F*k(B)),pe=qe(Ae(_.a-G.angle)-t.x*.932),ve=I*(Y*A(_.a)-F*k(_.a)),Ke=a-u;return(u>.621*a||Ke<.071*ne)&&le<.037+.064*w(.581,1.283,pe)||u>.36*a&&ve<-.015&&pe>.735||u>.226*a&&ve<-.006&&pe>.304&&le<.058?!0:!L(G,$)||!L(Gn(ce,Te(Ke,H*1.04)),$)}function U(G,$,H){let ne=Gn(G,H),ce=Gn(G,H+.179),_=Gn(G,H+yn),I=_.x-ne.x,Y=_.z-ne.z,F=He(I,Y),B=Ae(st(I,Y)-ce.angle);C(B)&&(B=Ae(B+Ze));let le=ie(ie(B,-1.513,1.513),t.x-.551,t.x+.551),pe=fe(t.x*.8,le,w(.012,.172,F)),ve=ne.angle+ie(Ae(ce.angle+pe-ne.angle),-1.52,1.52),Ke=Js(ce,$,ve,0,.119);for(let ge of[_,ce,ne]){let Oe=ie(Ae(ve-ge.angle),-1.34,1.34);j(ge,$,Ke,Oe,!0)}return Ke}function C(G){return qe(G)>Ze*.5+.15*t.x*(G<0?-1:1)}function Q(G,$,H,ne,ce){let _=!c;if(_){let be=A(G.angle)*b-k(G.angle)*x,J=e[0].world,P=e[1].world,T=(J.x-P.x)*k(G.angle)+(J.z-P.z)*A(G.angle),X=G.welcome>.95&&qe(be)<.67?-1:qe(be)>.27?be>0?1:-1:T*f>.015?1:-1,xe=e.find(de=>de.s===X);if(d)for(let de of e)bs(de,de.world);R(xe,.21-.006*G.welcome)}u+=$,z+=$;let I=c,Y=e[I.s===1?0:1];Y.ground&&u<a&&!_&&M(G,Y,$,H,ce)&&(Y.ground=!1,Y.lift=u-$*.5,Y.time=ne);let F=be=>{let J=U(ce,I.s,be);if(I.aim){let P=w(.769,.988,I.t),T=fe(15.371,1.083,P),X=He(J.x-I.aim.x,J.z-I.aim.z),xe=Te(1,h*T/me(.001,X));J.x=fe(I.aim.x,J.x,xe),J.z=fe(I.aim.z,J.z,xe);let de=Ae(J.a-G.angle)-Ae(I.aim.a-G.angle),O=fe(31,3.186,P)*h;J.a=I.aim.a+ie(de,-O,O)}return I.aim=Ds(J.x,J.z,J.a),J},B=be=>{let J=e[I.s===1?0:1].world,P=Ae(J.a-G.angle),T=.879+.422*w(.25,.972,I.t),X=(Ae(be.a-G.angle)-P)*I.s;be.a=G.angle+P+I.s*ie(X,-.293,T),be.a=I.world.a+ie(Ae(be.a-G.angle)-Ae(I.world.a-G.angle),-16*h,16*h),D(G,I,be);let xe=be.x-I.world.x,de=be.z-I.world.z,O=He(xe,de),se=Te(11.12,3.17+3.06*H);if(O>h*se){let oe=h*se/O;be.x=I.world.x+xe*oe,be.z=I.world.z+de*oe}D(G,I,be);let ue=He(be.x-I.world.x,be.z-I.world.z);if(ue>h*11.52){let oe=h*11.52/ue;be.x=fe(I.world.x,be.x,oe),be.z=fe(I.world.z,be.z,oe),j(G,I.s,be,t.x*.932),be.h=Rs(be.x,be.z,be.a)}return be};Y.ground||(a=Te(a,u+me(0,.065-(ne-Y.time))*H));let le=Y.ground||u<a;if(!Y.ground){let be=u-Y.lift,J=be/(be+yn);Y.swing=.293,Y.t=J;let P=Y.anchor,T=U(ce,Y.s,a-u+yn),X=Va(P,T,w(0,.976,J)),xe=G.angle+fe(Ae(P.a-G.angle),Ae(T.a-G.angle),J),de=Ae(Y.world.a-G.angle);X.a=G.angle+de+ie(Ae(xe-G.angle)-de,-15*h,15*h);let O=t.x*.932,se=G.angle+O,ue=(X.x-G.x)*A(se)-(X.z-G.z)*k(se),oe=ie(ue*Y.s,.093,.192)*Y.s-ue;X.x+=oe*A(se),X.z-=oe*k(se),j(G,Y.s,X,O,!0);let W=He(X.x-Y.world.x,X.z-Y.world.z),ae=Te(1,me(.001,h*(4.23+1.72*H))/me(W,.001));X.x=fe(Y.world.x,X.x,ae),X.z=fe(Y.world.z,X.z,ae),j(G,Y.s,X,O),X.h=Rs(X.x,X.z,X.a),Y.world=X}if(u>=a&&!_){let be=u-a,J=B(F(-be));K(I,J,ne),I=e[I.s===1?0:1],R(I),u=be}let pe=ie(u/a);I.t=fe(I.offset,1,pe),I.swing=I.offset>0?fe(.293,1,w(0,.291,pe)):1;let ve=F(me(0,a-u)),Ke=w(0,.977,pe),ge=Va(I.start,ve,Ke);ge.a=G.angle+fe(Ae(I.start.a-G.angle),Ae(ve.a-G.angle),Ke),le&&(I.world=B(ge));let Oe=e[I.s===1?0:1];Oe.ground&&(Oe.t=pe,Oe.swing=0);let Ce=a/yn;p=pe,Z=fe(.748,1,Ce)}function E(G,$){if(c){let ve=e[c.s===1?0:1];ve.ground||bs(ve,ve.world);let Ke=Js(G,c.s,G.angle+t.x*.55,f*.067),ge=c.t;ge>.818&&(Ke.x=fe(Ke.x,c.world.x,.85),Ke.z=fe(Ke.z,c.world.z,.85)),d={l:c,from:c.world,to:Ke,t:ge,span:.11+.147*(1-ge),start:$,tidy:!1},c=null,q=$}if(!d)return;let{l:H,from:ne,to:ce,t:_,span:I,start:Y,tidy:F}=d,B=ie(($-Y)/I),le=w(0,1,B);H.world=D(G,H,Va(ne,ce,le)),H.t=fe(_,1,B),H.swing=F?.368:.83,p=H.t;let pe=e[H.s===1?0:1];if(pe.t=fe(pe.t,.19,le),B>=1&&(bs(H,H.world),H.landed=$,d=null,!F)){let ve=Js(G,pe.s,G.angle,-f*.064),Ke=pe.world;(He(Ke.x-ve.x,Ke.z-ve.z)>.103||qe(Ae(Ke.a-G.angle))>.443)&&(pe.ground=!1,d={l:pe,from:Ke,to:ve,t:0,span:.226,start:$,tidy:!0})}}function N(G,$,H,ne){h=$;let ce=G.x-i.x,_=G.z-i.z,I=He(ce,_);if(I>.213||qe(Ae(G.angle-i.angle))>.49){S(G);return}if($<=0)return;let Y=I/$,F=Ae(G.angle-i.angle)/$,B=(ce*k(G.angle)+_*A(G.angle))/$,le=Y>.012;if(m=le?0:m+$,le){b=ce/I,x=_/I,v=st(b,x);let ve=ne&&Gn(ne,.142),Ke=Ae(v-G.angle),ge=Ke;if(ve&&ve.d>.011){let X=st(ve.x-G.x,ve.z-G.z),xe=Ae(X-(ve.angle+G.angle)*.5);ge+=Ae(xe-Ke)*.71}ge=Ae(ge),f=C(ge)?-1:1;let Oe=Ae(ge+(f<0?Ze:0)),Ce=e[c?.s===1?0:1].world,be=Ae(Ce.a-G.angle),J=ie(Oe,-1.399,1.399),P=fe(.445,1.712,w(.117,.818,Y)),T=ie(J,be-P,be+P);t.to(T,26,$)}else t.to(0,13,$);V=Ko(V,F,26,$),r.to(ie(F/2.13,-1,1),11,$),o.to(Te(Y,2.7),19,$),n.to(B,17,$),le?Q(G,I,Y,H,ne||[{...G,d:0}]):m>.008&&(E(G,H),Z=Ko(Z,0,9,$));let pe=(e[0].world.h+e[1].world.h)*.5;y=Ko(y,pe,27,$),i=G}function te(G,$){let{x:H,z:ne,a:ce,h:_}=G.world,I=H-$.x,Y=ne-$.z,F=k($.angle),B=A($.angle);return{x:B*I-F*Y,z:F*I+B*Y,y:_-y,yaw:Ae(ce-$.angle)}}function ee(G,$,H){let ne=e[0].world,ce=e[1].world,_=.5*(Ae(ne.a-G.angle)+Ae(ce.a-G.angle)),I=fe(t.x*.932,_,.27)+$,Y=I+G.angle,F=ce.x-ne.x,B=ce.z-ne.z,le=F*A(Y)-B*k(Y),pe=F*k(Y)+B*A(Y),ve=le-ie(le,.143,.288);return I+=ie(ve*pe/(pe*pe+.011),-.277,.277),I=ie(I,-1.422,1.422),H==null?I:ie(I,H-.529,H+.529)}return{reset:S,update:N,legs:e,foot:te,angle:t,velocity:o,forward:n,lean:r,pelvis:ee,get ground(){return y},get travel(){return z},get stride(){return l+u},get moving(){return!!c},get steps(){return s},get height(){return Z},get swing(){return c?.s||d?.l.s||0},get turn(){return V},get direction(){return f},get phase(){return p},get still(){return m},get lastStop(){return q},get beat(){return g}}}var xn=(...e)=>new N1(...e);function Us(e,t,o){let n=t-e;return n>=o?e:n<=-o?t:e-.25*(o-n)**2/o}var J1=(e,t,o,n)=>n===0?ie(e,t,o):-Us(-Us(e,o,n),-t,n);function Hs(e,t,o){let n=e*Math.sqrt(.5+Math.sqrt(.25+(o/e)**2));return t*n>=e?e/t:n+o*(Math.acos(ie(t,-1,1))-Math.acos(e/n))}var R1=new F1(xn(0,1,0),0),Gr={dx:1.32,dz:4.73,height:2.02,slant:.254,tilt:.144};function D1(e,t,o){let{dx:n,dz:r,height:i,slant:c,tilt:d}=Gr,m=k(c),f=A(c),h=t*A(d)/i,u=t*k(d);return{x:e*f+u*m+h*n,z:-e*m+u*f+h*r,power:o}}var Pn=new P1,Ys=new X1,eo=xn();function Pr(){let e=new M1(40,1,.025,85),t=Cr(e),o=xn(),n=new C1,r=new O1,i=0,c=0,d=0,m=0,f=0,h=0,u=!1,a,s=new Kt,l=new Kt,b=new Kt,x=new Kt,v=new Kt,p=new Kt,y=new Kt,z=new Kt,Z=new Kt,V=new Kt,q=xn(),g=xn(),S=xn(),R=xn(),K=new Kt,j=new Kt,D=0,L=0,M=0,U=0,C=!1,Q=!1,E=40,N=null,te=0,ee=null;function G(Y){s.reset(Y.x),l.reset(Y.z),b.reset(Y.angle),Z.reset(Y.deck.x),V.reset(Y.deck.z),K.reset(0),j.reset(0),N=ee=null,te=0}let $=new G1,H={height:1.2,fov:74,dip:1,shift:0,focus:1.08,scale:1};function ne(Y,F,B=0){let le=e.aspect,pe=e.aspect=Y/F,Ke=w(.859,1.243,pe)*me(0,1.77778-pe)/(pe+.135),ge=w(713,424,F)*w(1.02,1.722,pe);D=me(Ke,.176*ge);let Oe=Y<=650&&F>=Y,Ce=Oe?169:F<=465?73:89,be=Oe?.26-.119*w(.432,.937,pe):fe(.224,F<=465?.088:.069,w(1.117,1.778,pe)),J=Oe?1:w(1526,1251,Y);L=F>1?ie(((Ce+B)/F-be)*J,0,.295):0,Q=Q||Math.abs(le-pe)>.383,e.updateProjectionMatrix();let P=ie((pe-.75)*2),T=(ze,Se)=>fe(ze,Se,P),X=T(Math.atan2(1,3.4),.218),xe=H.height=1.2;H.dip=3.4*Math.tan(X),H.fov=T(74,72);let de=w(701,391,F)*w(1.13,1.735,pe),O=w(.874,.56,pe),se=T(.5,.19+.5*Math.tan(X)/Math.tan(.5*H.fov*oo))-.054*de-.053*O;H.shift=2*se-1,H.scale=T(1,1.063);let ue=T(.935,1.296);H.focus=T(1.321,1.078);let oe=.5/Math.tan(.5*H.fov*oo),W=T(.814,.885)-.106*de-se,ae=(W*A(X)+oe*k(X))/ue,he=(oe*A(X)-W*k(X))/ue,re=fe(.649,.477,w(.434,1.54,pe))/H.scale;$.set(ie(pe*re/(.316*ue),.816,2.18)-1,xe-.7-ae,he-.58,T(5.82,2.326)*oo)}function ce(Y,F,B){if(Ys.set(Y/innerWidth*2-1,1-F/innerHeight*2),t.aim(Pn,Ys),B){let le=1/0,pe;for(let ve of B.daisies){if(ve.picked)continue;let Ke=Nn(ve);if(eo.set(ve.x,Vn,ve.z),Ke&&eo.add(Ke),eo.y<.069)continue;let ge=eo.distanceTo(e.position),Oe=ie(ge*Math.tan(e.fov*oo*.5)*.079,.212,.311);if(ge>=le)continue;let Ce=Pn.ray.distanceSqToPoint(eo)<Oe*Oe;if(!Ce&&a?.s===B&&a.lens){let be=xs(a,ve);r.setFromEuler(n.set(be.rx,be.ry,be.rz,"YXZ"));let J=me(13/innerHeight,.099*e.projectionMatrix.elements[5]/me(.58,ge));for(let P=0;P<8;P++){let T=(P+.46)*Ze/4;if(o.set(.086*k(T),.004,.086*A(T)).multiplyScalar(be.scale).applyQuaternion(r).add(be),t.project(o),qe(o.z)<1&&He((o.x-Ys.x)*e.aspect,o.y-Ys.y)<J){Ce=!0;break}}}Ce&&(pe=ve,le=ge)}if(pe)return{x:pe.x,z:pe.z}}return B&&Pn.ray.direction.y<-.001&&(Pn.ray.at((.321-e.position.y)/Pn.ray.direction.y,eo),qe(eo.x)<=3.412&&qe(eo.z)<=3.566&&!B.isCut(eo.x,eo.z))?{x:is(eo.x),z:cs(eo.z)}:!Pn.ray.intersectPlane(R1,eo)||Math.abs(eo.x)>3.88||Math.abs(eo.z)>4.04?null:{x:is(eo.x),z:cs(eo.z)}}function _(){S.copy(q),R.copy(g),E=e.fov,M=e.projectionMatrix.elements[9],U=e.projectionMatrix.elements[8]}function I(Y,F,B=!1){a=Y;let{s:le,look:pe,end:ve,reduced:Ke}=Y,ge=Y.first||Y.enteringFirst,Oe=ie((e.aspect-.75)*2),Ce=(he,re)=>fe(he,re,Oe);B=B||ve<0&&(C!==ge||Q||u!==!!Y.steady),C=ge,Q=!1,u=!!Y.steady,B&&G(le);let be=Y.steady&&!ge&&ve<0,J=K.x;be&&!pe.active&&(K.v=ie(K.v,Te(0,-10*J),me(0,-10*J)),j.v=ie(j.v,Te(0,-10*j.x),me(0,-10*j.x)));let P=K.to(pe.x,pe.active?ge?24:13:ge?11:10.56,F);if(be&&!B&&F>0){let he=pe.active?Te(1.75,2.3*e.aspect):ie(1.54*e.aspect,.72,1.24);P=K.x=ie(P,J-F*he,J+F*he),K.v=ie(K.v,-he,he)}let T=j.x,X=j.to(pe.y,pe.active?ge?24:19:ge?11:10.56,F);if(!ge&&F>0&&!B){let he=be?pe.active?1.22:.86:1.596;X=j.x=ie(X,T-he*F,T+he*F),be&&(j.v=ie(j.v,-he,he))}let xe=b.to(b.x+Ae(le.angle-b.x),ge?37:Ke?11:5,F),de,O=0,se=0,ue=1-.129*w(.82,1.64,e.aspect);if(e.near=.025,ve>=0)[de,O,se=0]=Kr(e,Y,q,g,S,R,E,M,L),ve<2&&(se=U*(1-(Ke||Y.skip?0:w(1.2,2.34,ve))));else if(ge){O=H.shift;let he=.243;q.set(le.x+he*k(le.angle)-(.3+he)*k(xe),H.height,le.z+he*A(le.angle)-(.3+he)*A(xe)),g.set(q.x+3.4*k(xe+P),q.y-H.dip+X*2,q.z+3.4*A(xe+P)),de=H.fov}else if(Y.steady){let he=le.deck,re=ie(he.x,-2.55,2.55),ze=ie(he.z,-2.7,2.7);B&&(Z.reset(re),V.reset(ze),d=re,m=ze,f=h=c=0,i=le.angle);let Se=re-d,Ve=ze-m;if(d=re,m=ze,He(Se,Ve)<1e-8)i=le.angle,c=0;else{let $e=qe(Ae(le.angle-i)),ft=w(.093,.175,$e),mt=A(i),dt=-k(i),Zt=qe(re)>=2.55||qe(ze)>=2.7?0:(Se*mt+Ve*dt)*(1-ft)*(1-w(.17,.37,c));f+=mt*Zt,h+=dt*Zt;let Dt=He(f,h);Dt>.143&&(f*=.143/Dt,h*=.143/Dt),f=ie(f,re-2.55,re+2.55),h=ie(h,ze-2.7,ze+2.7),c=qe(le.turn)<1e-4?c+F:0,c>.37&&(i=le.angle)}let Le=13.6,Me=Z.to(re-f,Le,F),Fe=V.to(ze-h,Le,F),ye=w(.684,1.36,e.aspect),{dx:ke,dz:Xe,height:Je,slant:De,tilt:Ie}=Gr,nt=De+P,it=Ie-.84*X;q.set(Me+ke,Je,Fe+Xe),g.set(q.x-4*k(nt),q.y-4*Math.tan(it),q.z-4*A(nt));let pt=51.6+3.36*w(.744,.446,e.aspect)-ye*9.8,Ee=2*Math.atan(.356/e.aspect)/oo;de=me(pt,Ee);let ut=Xe*A(De)+ke*k(De),Ne=Je-.229,Pe=ut*A(Ie)+Ne*k(Ie),Ge=1/Math.tan(.5*de*oo);se=Ge/e.aspect*(Xe*k(De)-ke*A(De))/Pe-.12,O=Ge*(ut*k(Ie)-Ne*A(Ie))/Pe+.11}else{let pn=function(vo,bo,on,to){vo-=q.x,bo-=q.z;let ns=Eo*vo+Qo*bo,ss=Eo*bo-Qo*vo,as=on-q.y,rs=me(.43,ns*mo-as*Ao),xa=me(.01,rs*rs-mo*mo*to*to),rr=ss*rs/xa,ir=to*Math.sqrt(xa+ss*ss*mo*mo)/xa;_o=Te(_o,rr-ir),$o=me($o,rr+ir);let cr=((ns-to)*Ao+as*mo)/me(.12,rs-to*mo),lr=((ns+to)*Ao+as*mo)/(rs+to*mo);fn=me(fn,cr,lr),en=Te(en,cr,lr)},he=s.to(le.x,25.2,F),re=l.to(le.z,25.2,F),ze=Ce(.53,.523),Se=Ce(1.312,1.555),Ve=Ce(4.21,2.821)-ze,We=He(Se,Ve),Le=st(Se,Ve),Me=1-ze,Fe=he*ze+Z.to(le.deck.x,18,F)*Me,ye=re*ze+V.to(le.deck.z,18,F)*Me,ke=1-w(.57,1.13,e.aspect),Xe=Ae(le.angle-xe),Je=ie(Xe,0,.95),De=xe+Le+P+.927*Je-.583*ie(-Xe,0,.94);(B||N===null)&&(N=De,te=0);let Ie=Ae(De-N),nt=1.954,it=1-w(.18,2.1,-le.turn*te),pt=ie(9.85*Ie,-nt,nt),Ee=it*pt;te+=ie((Ee-te)*(1-Math.exp(-20.6*F)),-23.41*F,23.41*F),N+=te*F;let ut=-k(N),Ne=-A(N),Pe=(vo,bo,on,to)=>{let ns=Te(Hs(4.5-vo,on,1.67),Hs(4.5+vo,-on,1.67)),ss=Te(Hs(9-bo,to,1.67),Hs(5+bo,-to,1.67)),as=Te(ns,ss);return Us(We,as,.421)},Ge=Pe(Fe,ye,ut,Ne),et=v;B&&et.reset(Ge+.221);let $e=Us(et.to(Ge+.221,13,F),Ge,.219),ft=vo=>{let bo=N+te*vo,on=ie(Fe+vo*(ze*s.v+Me*Z.v),-3.41,3.41),to=ie(ye+vo*(ze*l.v+Me*V.v),-3.54,3.54);return Pe(on,to,-k(bo),-A(bo))+.724*vo},mt=Te($e,ft(.16),ft(.336),ft(.52)),dt=w(We+.003,1.227,mt);B&&x.reset(dt);let kt=x.to(dt,13.44,F),Zt=Ce(1.862,1.143),Dt=fe(Zt,1.618,kt);q.set(Fe+ut*$e,Dt,ye+Ne*$e);let Qt=Le-Ce(.261,.151);(B||ee===null)&&(ee=kt*Qt*.341),ee+=ie((kt*Qt*.341-ee)*F*10,-.132*F,.132*F);let St=N-Qt+ee,xo=fe(Ce(.187,.095),.482,kt)-.49*X;g.set(q.x+4*k(St),q.y-4*Math.tan(xo),q.z+4*A(St));let Ao=k(xo),mo=A(xo),Eo=k(St),Qo=A(St),un=e.aspect/ue,_o=9,$o=-9,en=9,fn=-9,ho=Lo(Y),va=k(ho.angle),ya=A(ho.angle);pn(ho.x+.056*va,ho.z+.056*ya,1.226,.357),pn(ho.x,ho.z,1.551,.158),pn(ho.x,ho.z,.036,.156),pn(le.deck.x,le.deck.z,.084,.437),pn(le.deck.x,le.deck.z,.356,.354);let _n=.951,$n=.939,Po=($o+_o)*.5,Ts=(fn+en)*.5,es=.5*($o-_o)/_n/un,Ln=.5*(fn-en)/$n,ts=me(es,Ln),Zs=me(Ce(56,56.4),2*st(.359,e.aspect)/oo)+D*26,nr=fe(Zs,82+ke*25,kt),os=me(nr,2*st(ts*1.061,1)/oo);B&&p.reset(os);let Vs=p.x,Lt=p.to(os,11.3,F);p.x=ie(Lt,Vs-26*F,Vs+35*F);let Xt=me(ts,Math.tan(.5*p.x*oo));de=2*st(Xt,1)/oo;let tn=Xt*un,Xo=(vo,bo,on)=>{let to=me(0,on);return J1(vo,bo-to,bo+to,Te(.031,to))},Tn=Math.tan(Zs*oo*.5)*A(Ce(.187,.095))*un,Zn=Math.tan(Math.atan(Ce(-.046,-.251)*Tn)+ee)/(tn*mo),S1=fe(Ce(-.073,-.052),-.097,kt),sr=Xo(Zn,Po/tn,_n-es/Xt-.027),ar=Xo(S1,Ts/Xt,$n-Ln/Xt-.015);B&&(z.reset(sr),y.reset(ar)),se=Xo(z.to(sr,16,F),Po/tn,_n-es/Xt),O=Xo(y.to(ar,15,F),Ts/Xt,$n-Ln/Xt)}let oe=Y.arrival>=0,W=oe?fr(Y.arrival,Y.enteringFirst):1;oe&&(de=pr(Y,q,g,de,W),se*=W,O*=W),e.position.copy(q),e.fov=de,e.lookAt(g),e.updateProjectionMatrix();let ae=ge||Y.steady?1:fe(ue,1,ve>=0?w(1.24,1.96,ve):1-W);(se||O||ae!==1)&&(e.projectionMatrix.elements[0]*=ae,e.projectionMatrix.elements[8]=se,e.projectionMatrix.elements[9]=O,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()),e.updateMatrixWorld()}return{camera:e,eye:q,at:g,size:ne,pick:ce,onScreen:D1,finish:_,update:I,reset:G,finder:$,chest:H,optics:t,project:t.project}}var ja=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function Xr(e,t){let o=Ye("garden"),n=Ye("map"),r=Ye("stick"),i=r.querySelector("i"),c=new Set,d=e.look,m=null,f=null,h=46,u=0,a=()=>e.stopped||document.querySelector("dialog[open]")||document.body.classList.contains("portfolio-open"),s=()=>{let g=(S,R)=>Number(c.has(S)||c.has(R));return{go:g("ArrowUp","KeyW")-g("ArrowDown","KeyS"),turn:g("ArrowLeft","KeyA")-g("ArrowRight","KeyD")}};function l(g,S){let R=.59*h/me(1,He(g,S));r.classList.toggle("held",!!(g||S)),i.style.transform=g||S?"translate("+g*R+"px,"+S*R+"px)":""}function b(){m=null,f=null,Object.assign(d,{active:!1,x:0,y:0}),r.style.transform="",r.classList.remove("roving"),l(0,0)}function x(){c.clear(),e.target=null,b()}function v(g){!g||e.end>=0||(x(),e.target={...g,born:e.clock},u=0,o.focus({preventScroll:!0}))}function p(g){if(c.size)return s();if(f)return e.steady&&!e.first?f.screen:f.follow;if(!e.target)return null;let{x:S,z:R}=e.s.deck,K=e.target.x-S,j=e.target.z-R,D=He(K,j);return u=D>(e.target.dist??1e6)-5e-5?u+g:0,e.target.dist=D,D<.034||u>1.8?(e.target=null,null):{x:K,z:j,power:ie(D/.4,.1,1)}}function y(g){if(g.defaultPrevented||g.metaKey||g.ctrlKey||g.altKey||g.target.closest?.("#editions"))return;if(Ye("settings").open){g.code==="Space"&&!g.target.closest("input,button,select")&&(g.preventDefault(),Ye("settings").close());return}if(a())return;let S=g.target.closest?.("a,button,input,select,#map");if(e.arrival>=0){if(S&&(g.code==="Enter"||g.code==="Space")||g.key==="Tab"||g.repeat)return;if(t.take(),!ja.has(g.code)){g.preventDefault();return}}if(e.end>=0){!S&&(ja.has(g.code)||g.code==="Space")&&g.preventDefault();return}if(!(S&&["Space","Enter"].includes(g.code))&&!g.target.matches("select,input"))if(ja.has(g.code)){if(g.preventDefault(),g.repeat||c.has(g.code))return;t.wake(),o.focus({preventScroll:!0}),m&&b(),c.add(g.code),e.target=null;let R=s();h=r.offsetWidth*.5,l(-R.turn,-R.go)}else g.repeat||((g.code==="Escape"||g.code==="Space")&&(g.preventDefault(),t.pause()),(g.code==="KeyV"||g.code==="KeyC")&&t.camera(),g.code==="KeyM"&&t.sound())}window.addEventListener("keydown",y),window.addEventListener("keyup",g=>{if(!c.delete(g.code))return;let S=s();l(-S.turn,-S.go)}),window.addEventListener("blur",x),window.addEventListener("pagehide",x),o.addEventListener("contextmenu",g=>g.preventDefault());function z(g){if(g.button!==0||a()||m)return;if(e.arrival>=0){g.preventDefault(),t.take();return}if(e.end>=0){g.preventDefault();return}g.preventDefault(),t.wake(),o.focus({preventScroll:!0});let S=r.getBoundingClientRect(),R=h=S.width/2,K=S.left+R,j=S.top+R,D=He(g.clientX-K,g.clientY-j),L=D<R+3,M=g.pointerType!=="mouse"&&g.clientY>innerHeight*.5,U=L&&D>.36*R;m={id:g.pointerId,x:U?K:g.clientX,y:U?j:g.clientY,mode:L?"stick":M?"walk":"look",drag:L,cx:K,cy:j,rad:R},o.setPointerCapture(g.pointerId),L&&(e.target=null,c.clear(),Z(g))}function Z(g){if(g.pointerId!==m?.id||a())return;let S=m,R=g.clientX-S.x,K=g.clientY-S.y,j=He(R,K);if(!S.drag&&j<7)return;if(S.drag||(S.drag=!0,S.mode==="walk"&&(c.clear(),e.target=null,r.classList.add("roving"),r.style.transform="translate("+(S.x-S.cx)+"px,"+(S.y-S.cy)+"px)")),S.mode==="look"){d.active=!0,d.x=ie(R*2.4/innerWidth,-Ze/4,Ze/4),d.y=ie(K*1.3/innerHeight,-.38,.38);return}let D=me(j,S.mode==="stick"?S.rad*.8:58),L=R/D,M=K/D,U=j/D,C=ie((U-.14)*1.25/.86),Q=ee=>ee*w(.14,.32,qe(ee)/U),E=C>0?e.lens.onScreen(Q(L),Q(M),C):null,N=ee=>Math.sign(ee)*me(0,qe(ee)-.14)/.86,te=-N(L)*(.45+.55*qe(L))*(1.15/1.9);f={screen:E,follow:{go:ie(-N(M)*1.25,-1,1),turn:te}},l(L,M)}function V(g){if(g.pointerId!==m?.id)return;let S=!m.drag&&g.type==="pointerup"&&!a();b(),S&&v(e.lens.pick(g.clientX,g.clientY,e.s))}for(let g of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(g,V);o.addEventListener("pointerdown",z),o.addEventListener("pointermove",Z);function q(g){if(a()||e.end>=0||g.button>0)return;t.wake();let S=n.getBoundingClientRect();v({x:is(((g.clientX-S.left)/S.width-.5)*no),z:cs(((g.clientY-S.top)/S.height-.5)*Yt)})}return n.addEventListener("pointerdown",g=>{g.isPrimary&&(g.preventDefault(),n.setPointerCapture(g.pointerId),q(g))}),n.addEventListener("pointermove",g=>{n.hasPointerCapture(g.pointerId)&&q(g)}),n.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),g.stopPropagation(),t.wake(),v({x:0,z:0}))}),{clear:x,input:p,target:v}}function Fr(e){let{s:t}=e,o=Ye("map"),n=o.getContext("2d"),r=o.width,i=o.height,c=n.createImageData(r,i),d=new Uint32Array(c.data.buffer),m=Uint32Array.from(d,(x,v)=>4*(Math.floor(Math.floor(v/r)*t.rows/i)*t.cols+Math.floor(v%r*t.cols/r))),f=matchMedia("(pointer:coarse)"),h=()=>{Ye("hint").textContent=f.matches?"Drag to steer or tap the grass":"Click the grass or use the arrow keys"};h(),f.addEventListener("change",h);let u=-1,a=0,s=0,l=0;function b(x=!1){let v=t.phase==="ready";if(Ye("meter").hidden!==v&&(Ye("welcome").hidden=!v,Ye("meter").hidden=v,x=!0),v){u=-1,a=s=l=0,Ye("percent").textContent="0%";return}if(e.clock-u<.08&&!x||e.end>=0&&!e.skip&&!e.curtain)return;u=e.clock;let p=Math.floor(t.progress()*100+1e-5);(a!==p||x)&&(Ye("percent").textContent=p+"%",a=p);let y="";Math.floor(p/25)>s&&(s=Math.floor(p/25),y=s*25+"% mown. "),t.picked>l&&(l=t.picked,y+="Daisy "+l+" of 3. The mower now cuts a wider stripe."),y&&(Ye("announce").textContent=y);for(let z=0;z<d.length;z++)d[z]=t.mask[m[z]]?4203666118:3693888551;n.putImageData(c,0,0),n.save(),n.translate(r*(.5+t.deck.x/no),i*(.5+t.deck.z/Yt)),n.rotate(Ze-t.angle),n.beginPath(),n.moveTo(0,-10),n.lineTo(7,7),n.lineTo(0,4),n.lineTo(-7,7),n.closePath(),n.fillStyle="white",n.strokeStyle="#193623",n.lineWidth=2,n.fill(),n.stroke(),n.restore()}return{update:b}}import*as bt from"../vendor/three.module.min.js";function Jr(e,t,o,n,r){let i=1,c=1,d=-1,m=0,f=0,h=0,u=[];function a(){let p=e.phone?d>=5?362e3:d>=4?534e3:141e4:d>=5?818e3:d>=4?128e4:e.quality==="high"?4915200:2384e3,y=e.phone&&d===0&&(e.first||e.enteringFirst),z=Te(y?2.14:e.phone?1.5:2,devicePixelRatio,Math.sqrt(p/(i*c)));t.setDrawingBufferSize(i,c,z)}function s(p,y){i=p,c=y,a(),l()}function l(){f=h=m=0}function b(p){if(l(),p===d)return;d=p,e.detail=p,p>0&&r.halation.setSize(4,4),o.uniforms.uFleece.value=p<2?e.phone?5:9:p<5?e.phone?2:3:1;let y=p<3?e.phone?1536:2048:p>=5?768:1024;o.shadow.setSize(y,y),n.amount(p<4?1:p===4?.794:.628),i>1&&a()}function x(){u.length=0,r.samples(e.quality),b(e.quality==="low"?4:0)}function v(p){if(e.quality!=="auto"||d===5||e.photo||e.end>=0||e.stopped||(m+=Te(.106,p),f++,p>.0246&&h++,m<2))return;let y=f/m,z=h/f;u.length===12&&u.shift(),u.push({level:d,fps:y,missed:z}),y<48.5||z>.244?b(d+1):l()}return x(),{resize:s,reset:x,sample:v,history:u,get level(){return d}}}var Xn=1.69,H1=[[500,500,488,463,451,423,382,177,0,0,0,0,0,0,0,0,0],[500,500,489,465,447,434,385,342,175,0,0,0,0,0,0,0,0],[500,500,492,467,448,430,402,335,283,162,0,0,0,0,0,0,0],[500,500,495,471,446,430,401,370,303,246,159,0,0,0,0,0,0],[500,500,497,478,448,421,403,365,328,259,193,113,0,0,0,0,0],[500,500,496,480,458,425,387,362,323,286,220,149,47,0,0,0,0],[500,500,496,480,460,436,403,356,312,262,211,154,75,0,0,0,0],[500,500,493,476,458,432,403,371,326,275,206,138,40,0,0,0,0],[500,497,491,473,455,431,402,365,326,281,228,166,85,0,0,0,0],[500,495,483,461,441,413,382,347,301,251,184,120,19,0,0,0,0]];function Dr(e,t,o,n,r){return(e+4*t+o+r*(3*(o-e)+r*(3*(e-2*t+o)+r*(n-e+3*(t-o)))))/6}function Bs(e,t,o){let n=H1[e>9?18-e:qe(e)];return Dr(n[qe(t-1)],n[t],n[t+1],n[t+2],o)}function Rr(e,t,o){if(e<=-.105)return 0;let n=me(0,-e/.0075),r=Be(n),i=n-r,c=st(o,t)*5.7295779513,d=Be(c);return 1e-4*Dr(Bs(d-1,r,i),Bs(d,r,i),Bs(d+1,r,i),Bs(d+2,r,i),c-d)}function Is([e,t,o,n]){let r=.20525*(e+t+o+n),i=.12374947/qt.radius*(e+o-t-n),c=.43728*(o+n-e-t);return{heave:r,rake:i,bank:c}}function As(e,t,o,n,r){if(r.fill(0),qe(e)<2.824&&qe(t)<2.974)return!1;for(let i=0;i<4;i++){let c=i<2?-.283:.283,d=i%2?qt.front:-qt.back,m=qe(e+c*n+d*o)-3.4,f=qe(t-c*o+d*n)-3.55;r[i]=me(Rr(m,qe(n),qe(o)),Rr(f,qe(o),qe(n)))}return!!(r[0]+r[1]+r[2]+r[3])}var Br=[-1,1],Ma=we(0,.491,0),Oa=(e,t)=>Jt(-e*t),Hr=we(0,1.235,0),Yr=(e,t)=>we(.13*e,.001,t),Ur=e=>e<0?-1:1;function Na(e,t,{blink:o=!1,grin:n=0,lift:r=0,query:i=0,trail:c=0,wipe:d=0,swipe:m=0,spring:f=0,fluff:h=0,follow:u=null,laugh:a=0}={}){let s=e.bones;for(let l=Qe.head;l<=Qe.crown;l++)s[l].copy(t);if(s[o?Qe.bead:Qe.lid].copy(jt),a>.075){let l=1-.397*Te(1.2,a),b=at(we(0,1.014,0),we(0,1.014,.00227*a),Ue(),we(1,l,1));s[Qe.lip].copy(t).multiply(b),s[Qe.lipMid].copy(s[Qe.lip]),s[Qe.grin].copy(s[Qe.lip]),s[Qe.jaw].copy(s[Qe.lip]).multiply(so().makeTranslation(0,.0045-.0288*a/l,-.0021*a))}else s[Qe.lip].copy(jt),s[Qe.jaw].copy(jt);s[Qe.grin].multiply(Rt(we(0,1.081,0),Ue(-n*.052))),s[Qe.lipMid].multiply(Rt(we(0,1.081,0),Ue(n*.012)));for(let l of Br){let b=s[l<0?Qe.browL:Qe.browR];if(b.multiply(Rt(we(0,1.108,0),Ue(-r*.067-i*l*.041))),b.multiply(Rt(we(.115*l,1.209,.208),Ue(0,0,-.073*l*n-.116*i))),d>.86){let x=w(.916,1,d)*(l<0?w(.374,.748,m):.5*w(.213,0,m));b.multiply(so().makeTranslation(-.003*x,.002*x,-3e-4*x))}for(let x=0;x<3;x++){let v=u?.[x],p=v?v[0]:c*(x===2?1.24:x===1?.847:1),y=v?v[1]:f*(x===2?1.17:x===1?.81:1),z=v?v[2]:h,Z=s[Qe.waves[x][l<0?0:1]],V=p*(.959+.041*l),q=y*l*.2528+p*.434,g=v?.[3]||0,S=g*(x===0?.032:x===1?.014:.076),R=l>0&&x===2,K=we((l*.022-.013)*g*.064,Hr.y+S*(R?.383:.693),-S*(R?.367:.779));Z.copy(t).multiply(at(Hr,K,Ue(y*.46444+p*l*.176,V,q),we(1+.24*z,1+z,1+.31*z)))}}}function Es(e,t,o,n,r,i,c=.074,d=.011){let m=e.bones,f=$t(t),h=ct(Jo,t),u=ct(fs,t),a=ct(sn,t),s=n.clone().sub(o),l=s.length();s.normalize();let b=i.clone().addScaledVector(s,-i.dot(s)).normalize(),x=o.clone().lerp(n,ie(.5+.0042/(l*l),.5,.604));x.addScaledVector(b,ie(Math.sqrt(me(1e-4,.16*.16-x.distanceToSquared(o))),d,c)),m[f.arm].copy(go(h,u,o,x)),ka(m,t,o,x,n,r),m[f.hand].copy(jt),t<0&&m[Qe.mug].copy(jt),m[f.relaxed].copy(at(a,n,r)),m[f.cuffPin].copy(m[f.relaxed])}function Y1(e,t,o,n,r){let{s:i,t:c,swing:d}=t,m=e.foot(t,o),{x:f,y:h,z:u,yaw:a}=m,s=k(c*Ze),l=k(a)*f+A(a)*u,b=n.move,x=n.dir,v=e.legs[i<0?1:0].world,p=qe(Ae(v.a-t.world.a)),y=w(.632,.164,p)*w(1.032,.142,qe(a))*(1-.821*w(.163,.774,qe(n.turn)))*w(-.41,.47,n.speed+.147*n.hello),z=fe(.371,.581,y),Z=l<0?z*w(-.069,-.196,l):-.236*w(.061,.172,l),V=x<0?1-c:c,q=(Y,F,B)=>{let pe=.241*(w(0,.12,Y)*(1-w(.26,.557,Y)))*y*w(.412,.08,p)*w(.042,-.057,F),ve=z+fe(.106,.147,y)*k(Ze*ie(Y/.489))-w(.152,.826,Y)*(z+.247)+pe,Ke=d*(.033+.013*b-.029*y*w(.143,.598,ve))*B,ge=fe(ve,Z,w(.039,.166,F)*w(-.18,.23,ve-Z));return{pitch:fe(Z,ge,ie(d*B*2.85))*b,y:Ke}},g=q(V,l,s);if(t.exposure!==n){let Y=me(0,.135-n.delay*3.733333333333333)*y*ie(n.speed),F=Te(1,V+Y),B=l-.375*Y,le=B+.75*d*(w(0,.977,F)-w(0,.977,V));t.held=t.ground?{pitch:b*(B<0?z*w(-.069,-.196,B):-.236*w(.061,.172,B)),y:0}:q(F,le,k(Ze*F)),t.exposure=n}let S=w(.559,.112,me(p,qe(a)))*w(.591,.141,qe(e.turn))*w(.132,-.012,l)*w(-.23,.822,n.speed),R=d*w(.02,.191,V)*(1-w(.666,.969,V)),K=S*fe(.391,.491,R),j=g.pitch+ie(t.held.pitch-g.pitch,-K,K),D=S*d*(.017+.021*R),L=g.y+ie(t.held.y-g.y,-Te(D,.72*g.y),D),M=j>0?.193:-.097,U=k(t.world.a),C=A(t.world.a),Q=k(j),E=A(j),N=j*(.007512-26e-6*i-.011946*qe(j)+j*(-.00256-375e-6*i+(.015557+172e-6*i)*qe(j)+j*(.011377+j*(-.027689+.010985*j)))),te=M+.067*Q+(.046-M)*E+N,ee=t.world.x+te*U+i*.011*C,G=t.world.z+te*C-i*.011*U,$=t.world.h+.001+L+.067*E-(.046-M)*Q,H=t.shoe,ne=H&&r>0?1/r:0,ce=ne?ie((ee-H.left)*ne,-3.5,3.5):0,_=ne?ie(($-H.up)*ne,-1.3,1.3):0,I=ne?ie((G-H.front)*ne,-3.5,3.5):0;t.shoe={x:f+k(a)*N,y:h,z:u+A(a)*N,yaw:a,along:l,weight:b,lift:s,swingHeight:L,pitch:j,toe:M,a:U,b:C,u:Q,v:E,left:ee,front:G,up:$,vx:ce,vy:_,vz:I}}function U1(e,t,o){let{s:n,swing:r}=t,i=e.bones,c=$t(n),{x:d,y:m,z:f,yaw:h,along:u,weight:a,lift:s,swingHeight:l,pitch:b,toe:x}=t.shoe,v=i[c.shoe];v.copy(at(Yr(n,0),we(d,m+.001+l,f),Ue(0,h))),v.multiply(Rt(Yr(n,x),Ue(b)));let p=ct(nn,n),y=ct(On,n),z=ct(Vo,n),Z=p.clone().applyMatrix4(i[Qe.hips]),V=z.clone().applyMatrix4(v),q=fe(o.hips,h,.472),g=V.clone().sub(Z),S=g.length();g.normalize();let R=we(k(q),0,A(q));R.addScaledVector(g,-R.dot(g)).normalize();let K=ie(Math.sqrt(me(0,.204*.204-.25*S*S)),.009,.106);vr(i,n,Z,V,g,R,fe(.01,K,me(a,o.dip)),o.hips,h);let j=fe(h,q,.15),D=(o.hem[n<0?0:1]-u)*.069,L=V.clone().add(we(k(j)*D,.002*s,A(j)*D)),M=we(0,1,0).transformDirection(i[c.shin]),U=st(M.x*k(j)+M.z*A(j),M.y),C=.925*b+.167*s*r,Q=U+ie(C-U,-.231,.216),E=M.z*k(j)-M.x*A(j),N=ie(E-ie(E,-.19,.19),-.24,.24);i[c.hem].copy(at(z,L,Ue(Q,j,N)))}var Ir=[1,16,17,18,19,23,24,25,26,34,35,36,37,38,39];function Ar(e,t,o,n,r,i){let c=e.bones,{move:d,bob:m,hips:f,hello:h}=n,u=r?0:n.wipe,a=1-.72*u,s=r?0:n.effort*(n.openingBrace??1),l=s*(1-h),b=n.stride,x=(.045+.006*d)*a+.008*s+(.057*b-.016)*l,v=we(.021*h,Ma.y+m+x,-.032*a+.009*h+.006*d-.018*u+(.008-.022*b)*l);c[Qe.hips].copy(at(Ma,v,Ue(.034*d,f+.056*h*s,-.015*h+.023*l),we(1+.045*a+.069*s+.066*l,1,1+.092*a+.111*s)));let p=k(t.angle),y=A(t.angle);for(let z of o.legs){let q=function(g,S,R,K,j){let D=c[S].elements,L=V[g],M=D[0]*R*z.s+D[4]*K+D[12],U=D[2]*R*z.s+D[6]*K+D[14],C=t.x+y*M+p*U,Q=t.z-p*M+y*U,E=o.ground+D[1]*R*z.s+D[5]*K+D[13],N=i>0&&L.r?1/i:0;L.vx=N?ie((C-L.x)*N,-3.5,3.5):0,L.vy=N?ie((E-L.y)*N,-1.3,1.3):0,L.vz=N?ie((Q-L.z)*N,-3.5,3.5):0,L.x=C,L.z=Q,L.y=E,L.r=j};U1(e,z,n);let Z=$t(z.s),V=z.pins||=Array.from({length:5},()=>({}));q(0,Z.hem,.13,.16,.165),q(1,Z.shin,.126,.224,.145),q(2,z.s<0?35:38,.113,.295,.127),q(3,Z.thigh,.107,.38,.126),q(4,Qe.hips,.106,.475,.126)}Object.assign(e,{base:v,rise:x,hold:a,brace:s,reachUp:l,stride:b,first:r})}function B1(e,t,o,n,r,i,c=!1,d=16/9){let m=e.bones,f=n.rig;c!==f.first&&Ar(f,o,n,r,c,0);for(let N of Ir)m[N].copy(f.bones[N]);let{move:h,turn:u,twist:a,bend:s,tip:l,nod:b,look:x,hello:v,wipe:p,swipe:y}=r,{base:z,rise:Z,hold:V,brace:q,reachUp:g,stride:S}=f,R=Ue(s+q*(.017+.077*v),a*(1-.401*(1-S)*g)-(.019+.132*S)*g,-u*.121-.024*v+q*(.053*v-.024));m[Qe.body].copy(at(Ma,z,R,we(1+.005*v+.081*V+.07*q+.046*g,1-Z/.394,1+.153*V+.091*q+.082*v)));let K=ct(ps),j=K.clone().applyMatrix4(m[Qe.body]);j.y-=.021*v+.002*g;let D=r.attention,L=Ue(b+q*(.06*v-.065)-.151*D,x+.052*D,l-q*(.037+.016*v)-.139*D);j.z-=.004*v;let M=k(Ze*p);j.x+=.054*p+.041*M,j.y+=.042*p+.022*M+.011*w(0,.08,p)*(1-p),j.z+=.064*p,j.y+=.021*D;let U=1+.022*q*v-.012*q-.023*g,C=we(U,1-q*(.061-.034*v)-.019*D,U);Na(e,at(K,j,L,C),r);let Q=we(0,.793,0),E=we(0,.985,0);m[Qe.neck].copy(go(Q,E,we(0,.804,0).applyMatrix4(m[Qe.body]),we(0,.976,.007).applyMatrix4(m[Qe.head]))).scale(we(.982,1,.982));for(let N of n.legs){let{s:te}=N,ee=ct(Jo,te).applyMatrix4(m[Qe.body]),G=r.board??(c?1:0),$=ct(Os,te).lerp(ct(mr,te),G).applyMatrix4(t.bones[Qe.handle]);$.y-=n.ground,ee.y+=.007*q,ee.z-=.009*g;let H=ie(ee.z,-.051,.019),ne=ee.z-H;if(ee.z=H+ne/(1+qe(ne)*13.6),te>0||p<=0){let B=fe(.323+.037*v-.098*h+.039*te*u-q*(.164-.117*v),.027-.201*w(.685,1.62,d)-.026*h+te*(.017*u-.197)*w(.56,1.35,d),G),le=Ue(-Ze/2-B).premultiply(i),pe=.029+.016*u*te+q*(.032-.007*v);Ka(e,te,ee,$,le,pe,.076-.007*h-.012*q-.014*g,q,v);continue}ee.x-=.053*p,ee.y-=.01*p,ee.z-=.044*p;let ce=$.add(we(0,.016,-.071)),_=Ue(-Ze/2-.622*(1-p)-1.753*p,x*p,.604*p),I=we(.006,-.053,.005).applyQuaternion(_),Y=we(.031-.174*y,1.211+.015*k(Ze*y),.2999-.004*y+.008*w(.23,.71,y)+.001*k(Ze*y)-.007*w(.762,1,y)).applyMatrix4(m[Qe.head]).sub(I);ce.lerp(Y,p).add(we(-.194,.019,.01).multiplyScalar(k(p*Ze)));let F=ce.clone().sub(ee);F.length()>.353&&ce.copy(ee).add(F.setLength(.353)),Es(e,te,ee,ce,_,we(-1,.012,.245),.14,.011+.066*w(.13,.768,p))}}var Ca=we(0,.269,.758);function Ga(e,t,o,n,r,i,c,d=0,m=null,f=0,h=null){let u=e.bones,a=.004*c,s=n*Re;u[Qe.deck].makeTranslation(0,a*.46*k(s*16.23)+d,0),u[Qe.motor].makeTranslation(a*.47*k(s*12.23),a*k(s*16.23)+d,a*.33*A(s*18.3));let l,b=0,x=0;if(h){let q=Is(h),{heave:g}=q;b=q.rake,x=q.bank,l=at(we(0,.163,1),we(0,.163+g,1),Ue(b,0,x));for(let S of[Qe.deck,Qe.motor])u[S].premultiply(l)}let v=m?ie(.189*m.bob+.00284*m.speed,-.009,.005):0,p=m?ie(m.turn,-1,1):0,y=Ca.clone();l&&y.applyMatrix4(l);let z=Ue(v+(m?.braced||0)-.868*d-.692*(y.y-Ca.y),.0056*p,-.011*p+.312*x);y.y+=d,u[Qe.handle].copy(at(Ca,y,z)),u[Qe.cable].copy(u[Qe.handle]);let Z=u[Qe.cable].elements;Z[12]+=f,Z[13]+=.186*f+a*.42*k(s*9.051),Z[14]-=.302*f;let V=we(0,.207,.543);u[Qe.box].copy(at(V,we(0,.207-.009*o+d,.543),Ue(),we(1+.137*o,1+.034*o,1+.0103*o))),l&&u[Qe.box].premultiply(l);for(let q=0;q<4;q++){let g=u[Qe.feet[q]];if(g.copy(Rt(ct(qa[q]),Ue(t[q]))),h?.[q]){let S=h[q],R=g.elements,K=1-Xn*S;R[1]*=K,R[5]*=K,R[9]*=K,R[13]=R[13]*K+S}}for(let q=0;q<3;q++){if(q>=r){u[Qe.stars[q]].copy(jt);continue}let g=q===r-1?w(.474,.724,i):1,S=ct(hs(q)),R=k(Ze*g),K=g+.471*R;u[Qe.stars[q]].copy(at(S,S.clone().add(we(0,.011*R+d+a*.46*k(s*16.23),0)),Ue(0,-.14*R),we(K,K,K))),l&&u[Qe.stars[q]].premultiply(l)}return z}function Er(e,t,o){let n=Nr();n.rig={bones:[]};for(let C of Ir)n.rig.bones[C]=so();let r=[0,0,0,0],i=new Float64Array(4),c=Array.from({length:4},()=>we()),d=new Kt,m=new Kt,f=new Kt,h=new Kt,u=0,a=0,s=0,l=null,b=-10,x=-10,v=-1,p,y,z,Z,V,q=-10,g=0,S=0,R=0,K=0;function j(){p=Lo(e),n.reset(p),u=a=s=0,l=null,b=-10,x=-10,r.fill(0),v=-1,z={...e.s.deck,a:p.angle},Z=0,V=[0,0],q=-10,g=0,S=R=K=0,d.reset(0),m.reset(0),f.reset(0),h.reset(0),y=null}function D(C,Q){let E=Lo(e),{clock:N,s:te}=e,ee=Ae(E.angle-z.a),G=te.deck.x-z.x,$=te.deck.z-z.z,H=G*k(E.angle-ee*.5)+$*A(E.angle-ee*.5),ne=He(G,$)>.245||qe(ee)>.5;if(ne)v=-1;else for(let Lt=0;Lt<4;Lt++)r[Lt]+=(H-ee*qa[Lt][0])/.12;if(C>0&&!e.reduced){let Lt=ie(te.turn-s,-C*15.8,C*15.8);s=te.turn,a=(a+.277*Lt-386*u*C)*Oa(C,10.51),u=ie(u+a*C,-.023,.021)}else e.reduced&&(a=u=0);z={...te.deck,a:E.angle};let ce=C>0&&qe(ee)+He(E.x-p.x,E.z-p.z)>1e-4?Mr(e,E,Q,Lo):null;if(n.update(E,C,N,ce),C>0&&!ne&&te.phase==="mowing"&&e.end<0&&N>.092){for(let Lt of n.legs)if(Lt.landed===N){let{x:Xt,z:tn,h:Xo}=Lt.anchor,Tn=.486+.514*w(.06,1.362,n.velocity.x),Zn=.926+.048*Lt.s+.061*k(N*11.061);e.note?.(Xo>.022?"brick":"felt",Xt,tn,Tn*(e.first?.636:1),Zn)}}p=E;let _=te.phase==="mowing",I=n.velocity.x;_&&I>.081?(R||(S=N),R=1):I<.03&&(R=0),_||(g=N),K=fe(K,_?1:0,1-Oa(C,12));let Y=-.082+.092*k(N*1.21)+n.turn*.419,F=0,B=3.664,le=0,pe;for(let Lt of te.daisies){if(Lt.picked)continue;let Xt=Nn(Lt);if(Xt?.sink>.4)continue;let tn=Lt.x+(Xt?.x||0)-p.x,Xo=Lt.z+(Xt?.z||0)-p.z,Tn=Ae(st(tn,Xo)-p.angle),Zn=He(tn,Xo);qe(Tn)>2.202||Zn>B||(B=Zn,pe=Lt,le=Tn)}if(x=me(x,N+.581*w(.296,.726,qe(te.turn))),pe&&_){N>=x&&B<2.902&&qe(le)<1.823&&te.time>.474&&(pe!==l||N-b>4.213&&R)&&(l=pe,b=N);let Lt=pe===l?je(.011,.174,.49,1.021,N-b):0;F=w(3.842,2.323,B)*w(2.202,1.423,qe(le))*(.089+.911*Lt),Y=fe(Y,ie(le,-1.261,1.261),F*.865)}let ve=pe===l?je(0,.136,.275,.597,N-b):0,Ke=pe===l?je(.163,.433,.675,1.176,N-b):0;d.to(ie(Y,-1.325,1.245),13,C);let Oe=(_?Te(N-e.lastMove,n.still):0)%14.67,Ce=_&&!e.first&&!e.reduced&&e.end<0?je(7.52,8.073,8.79,9.35,Oe):0;m.to(Ce,Ce?26:28,C),f.to(!e.first&&!e.reduced?je(7.22,7.704,9.26,9.881,Oe):0,Oe?24:20,C),h.to(e.first?0:je(3.93,4.48,5.626,6.268,Oe),Oe?23:16,C);let be=Be(N*12+1e-6),J=be/12,P=n.phase,T=e.reduced?.45:1,X=p.welcome,xe=te.time,de=N-e.lastPick;((e.enteringFirst?N>3.604&&N<3.697||N>4.89&&N<4.98:e.arrival>=0?N>1.899&&N<2.004:N%5.917>3.19&&N%5.917<3.31)||N%8.82>6.813&&N%8.82<6.923||xe>.114&&xe<.234||de>.117&&de<.237||Oe>4.24&&Oe<4.36)&&N-q>.69&&(q=N-.5*C);let se=N-q<.12||m.x>.573;if(be===v){y.blink=se||y.wipe>.641,L(C);return}let ue=ie(me(n.height,I*.543)),oe=N-S,W=je(-.044,.098,.174,.493,oe)*R,ae=N-n.lastStop,he=ae<.62?k(14.36*ae)*Oa(ae,5.41):0,re=n.swing*A(Ze*P)*ue*n.direction,ze=ie(n.forward.x/1.4,-.68,1.26),Se=n.lean.x,Ve=k(J*2.437+.225)+.3*k(J*4.95),Le=(.038*(.5-.5*A(Re*(P-.103)))-.036)*ue+.00448*Ve-.023*W-.021*he,Me=je(.024,.516,1.021,1.608,de),Fe=h.x,ye=me(Me,Fe),ke=e.enteringFirst?w(3.408,4.348,J):e.arrival>=0?w(1.794,2.93,e.arrival):1,Xe=e.enteringFirst?je(1.72,2.384,3.628,4.104,J):e.arrival>=0?je(.296,.947,1.738,2.281,J):0,Je=e.enteringFirst?je(3.617,4.208,4.904,5.521,J):ke*(1-w(.043,.663,xe)),De=e.enteringFirst?mn(e.lens.camera.aspect):w(1.156,1.696,e.lens?.camera?.aspect??1.778),Ie=me(Je,ye),nt=f.x*je(8.852,9.24,9.48,9.836,Oe),it=e.curtain,pt=it&&!e.first?J-it.start:-1,Ee=e.skip?je(.097,.48,.661,1.088,pt):0,ut=it?je(.045,.298,.571,.871,pt-it.drop):0,Ne=it?je(-.156,.139,.757,1.069,pt-it.drop):0,Pe=e.enteringFirst?.253*X+.727*je(3.957,4.37,5.054,5.745,J):me(.388*nt,(.443-.011*De)*X,ye,Ke*.524,.792*Xe,Ne*.92),Ge=Oe>7.41&&Oe<10?w(8.161,8.756,Oe):m.x>.027&&y?.swipe||0,et=ie(m.x),$e=et<.047||e.first?0:et,ft=n.pelvis(p,.083*re+.157*X-.178*ye-.186*f.x,y?.hips),mt=.042*re+.071*Se+n.angle.x*.161,dt=ie(mt*(1-.56*ye)-(.422-.348*De)*X*(.629+.371*ke)-.612*ye-.614*f.x,-.698,.401);dt=ie(dt,ft-.844,ft+.819),v>=0&&(dt=ie(dt,y.twist-.223,y.twist+.231));let kt=fe(.042+.103*ze+.057*W+.096*he+.022*ue*k(Re*P)-.018*$e,.038+.062*Xe,X),Zt=T*((.104+.064*De)*X-.123*Se+.021*Ve+.121*ye+.188*$e+.093*Xe+.067*Ke*Ur(le)),Dt=T*(.068+(.144-.134*De)*F+.031*Ve-.03*De*ue+.024*ue*A(Re*P)+.042*W-.022*Se);Dt=fe(Dt,-.024-(.048-.023*De)*X+.026*k(J*1.81)+.1*je(.326,.451,.57,.801,de),Ie)+.426*$e+.332*Xe,e.enteringFirst&&(Dt+=.064*Je+.183*je(4.333,4.581,4.596,4.804,J)-.035*je(4.626,4.887,4.914,5.086,J)),Dt+=.115*Ee-.176*ut;let Qt=e.enteringFirst?-1.127+.141*De:-1.855+.4357*w(.69,1.567,e.lens?.camera?.aspect??1.778)-.019*De,St=fe(ke<1?-.217+.14*Xe:d.x*(1-.253*De),Qt+.037*k(J*2.68),Je);if(St=fe(St,-2.035-.052*k(J*4.28),ye),St=fe(St,-1.76+.176*Ge,f.x),St=fe(St,-.273,.607*Ee),St+=.113*ut,v>=0){St=ie(St,y.look-.414,y.look+.407);let Lt=Ae(p.angle+St-Z);St+=ie(Lt,-.528,.528)-Lt}St=ie(St,dt-1.459,dt+1.439);let xo=p.angle+St,Ao=v<0?0:Ae(Z-xo),mo=[T*ie(Ao,-.653,.653),...y?.lag??[0,0,0,0,0]].slice(0,6),Eo=T*ie(.338*(ze-(y?.speed??ze))-.031*ue*k(Re*(P-.22))-.086*he,-.175,.164);Z=xo;let Qo=T*(-.031*ue*k(Re*(P-.24))+.036*W+.01*Ve),[un,_o,$o,en,fn,pn]=mo,ho=.346*un+.314*_o+.026*$o-.118*en-.044*fn,va=.45*un+.105*_o-.068*$o-.027*en,ya=.22*un+.382*_o+.184*$o-.056*en-.106*fn-.059*pn,_n=y?.spring??Eo,$n=y?.fluff??Qo,Po=T*ze*(1-.77*ye)*.956,Ts=[[ie(ho,-.417,.417),Eo+.118184*Po,Qo,Po],[ie(va,-.327,.327),.844*Eo+.051271*Po,.77*Qo,Po],[ie(ya,ho-.139,ho+.139),.787*Eo+.619*_n+.157289*Po,Qo+.73*$n,Po]],es=V;V=n.legs.map(Lt=>{let Xt=n.foot(Lt,p);return Xt.x*k(Xt.yaw)+Xt.z*A(Xt.yaw)});let Ln=De*(1-me(ye,f.x,$e)),ts=w(.285,.837,ze)*(1-.832*w(.169,.919,qe(Se)))*(1-.73*w(.26,.996,qe(ft))),Zs=v<0?ts:ie(ts,y.stride-.467,y.stride+.316),os=T*(De+(1-De)*.466)*(1-me(ye,f.x,$e))*ue*(1-X)*(.513+.487*w(.078,.53,-St)),Vs=y?fe(os,y.attention,.19):os;y={k:be,openingBrace:e.enteringFirst?1-w(5.86,6.576,J):1,delay:me(0,N-J),effort:Ln,stride:Zs,attention:Vs,braced:e.first?0:.027*X*Ln,move:ue,bob:Le,turn:Se,twist:dt,hips:ft,bend:kt,tip:Zt,nod:Dt,look:St,hello:X,speed:ze,dir:n.direction,blink:se,grin:Pe,lift:ye+.537*ve-.47*W+.161*X-.49*$e+.121*nt+.55*Xe+.58*ut,query:Fe+.364*Ee+.317*ve*Ur(le)+.081*X+.524*Me-.59*$e-.324*Xe,trail:ho,spring:Eo,fluff:Qo,lag:mo,follow:Ts,wipe:$e,swipe:Ge,dip:ie(-Le/.051),hem:es},v=be,L(C)}function L(C){for(let Q of n.legs)Y1(n,Q,p,y,C);Ar(n.rig,p,n,y,!!e.first,C),e.trainers=e.end<0?n.legs:null,e.end<0&&(e.stance=p)}function M(){let{s:C,first:Q,clock:E}=e;p||j(),v<0&&D(0,null),Cs(t,o,"drive");let N=As(C.deck.x,C.deck.z,k(p.angle),A(p.angle),i);e.axles=N?i:null;let te=e.enteringFirst?Math.floor(e.arrival*12+1e-5)/12:-1,ee=te<0?0:-.005*je(.373,.523,.607,.721,te)+.0137*je(.582,.745,.756,.914,te)+.0083*je(.893,.999,1.008,1.249,te)+.0036*je(1.203,1.325,1.341,1.54,te),G=Ga(o,r,C.progress(),E,C.picked,E-e.lastPick,K,(e.bump||0)+ee,e.reduced?null:y,u,N?i:null);y.board=e.enteringFirst?w(5.769,6.692,e.arrival):null,B1(t,o,p,n,Q&&y.wipe?{...y,wipe:0}:y,G,Q,e.lens?.camera?.aspect),t.uniforms.uOnlyArms.value=Q?1:0,t.root.position.set(p.x,n.ground,p.z),o.root.position.set(p.x,0,p.z);for(let $ of[t,o])$.root.rotation.y=p.angle,$.sync();U(),e.stance=p}function U(){let C=0;for(let Q of Br){let E=t.bones[$t(Q).shoe];for(let N of[-.045,.138])c[C++].set(Q*.141,.001,N).applyMatrix4(E).applyMatrix4(t.root.matrixWorld)}e.soles=c}return j(),{step:D,show:M,reset:j,feet:n,spin:r,travel:i,contacts:U,get p(){return p},get pose(){return y},get driving(){return K}}}import*as Qs from"../vendor/three.module.min.js";import*as Ct from"../vendor/three.module.min.js";var gs=()=>new Ct.Vector3,Qr=`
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
`,I1=`
  varying vec3 vWorld,vN;
  varying vec2 vUv;
  uniform vec3 uDye;
  uniform float uGold;
  ${Ot}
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
`;function A1(e,t,o,n){let r=new Ct.BufferGeometry;for(let s of["position","normal","tangentU","roll"])r.setAttribute(s,e.getAttribute(s));let i=new Ct.BufferAttribute(new Float32Array((o+1)*t*4),4),c=rt(57389),d=[],m=5,f=Math.floor(t/m),h=[];for(let s=0;s<=o;s++)for(let l=0;l<m;l++)for(let b=0;b<f;b++){let x=l*f+b,v=s*t+x,p=(s+m-l)%m;(!s||p===0)&&(h[x]={side:c()>.5?Ze:0,start:c(-2.17,2.17),rate:c(-1.139,.41),twist:c(-.711,.988),rise:c(.249,.817)*(c()<.113?1.98:1),dye:c(.72,1.43)});let{side:y,start:z,rate:Z,twist:V,rise:q,dye:g}=h[x],S=p/(m-1),R=k(Ze*S),K=.428+q*R,j=z+p*Z+V*R;i.setXYZW(v,K*A(j),K*k(j),y,(.557+.414*R)*g),s&&p>0&&d.push(v-t,v)}r.setIndex(d),r.setAttribute("hair",i);let u=new Ct.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    void main(){gl_FragColor=ink;}`}),a=new Ct.LineSegments(r,u);return a.frustumCulled=!1,a.renderOrder=6,{wisps:a,draw:s=>r.setDrawRange(0,s*f*(m-1)*2)}}function Fn(e,{radius:t=.006,turns:o=18,colour:n=[.38,.221,.112],glow:r=0,capacity:i=144,sides:c=6,cast:d=!1}={}){let m=new Ct.BufferGeometry,f=[],h=2*(c+1);function u(M,U){let C=new Ct.BufferAttribute(new Float32Array((i+1)*h*U),U).setUsage(Ct.DynamicDrawUsage);return m.setAttribute(M,C),C}let a=u("position",3),s=u("normal",3),l=u("tangentU",3),b=u("roll",4),x=[];for(let M=0;M<=i;M++){x.push(gs());for(let U=0;U<2;U++)for(let C=0;C<=c;C++){let Q=M*h+U*(c+1)+C,E=Re*C/c;b.setXYZW(Q,A(E),k(E),Re*U*.5,0),M<i&&C<c&&f.push(Q,Q+1,Q+h,Q+1,Q+1+h,Q+h)}}let v=[];for(let M=0;M<=1;M++)for(let U=0;U<2;U++){let C=U*(c+1);for(let Q=1;Q<c-1;Q++)M?v.push(C,C+Q,C+Q+1):v.push(C,C+Q+1,C+Q)}let p=v.length/2;m.setIndex(v.concat(f)),m.index.setUsage(Ct.DynamicDrawUsage);let y=0,z={...e.uniforms,uLimits:{value:new Ct.Vector2},uDye:{value:new Ct.Vector3(...n)},uGold:{value:r},uTurns:{value:Re*o},uRadius:{value:t}},Z=new Ct.Mesh(m,new Ct.ShaderMaterial({vertexShader:Qr,fragmentShader:I1,uniforms:z}));Z.frustumCulled=!1,e.scene.add(Z);let V=d?A1(m,h,i,z):null;V&&e.scene.add(V.wisps);let q=d?new Ct.Mesh(m,new Ct.ShaderMaterial({defines:{CAST:1},vertexShader:Qr,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",uniforms:z})):null;q&&(e.casters.add(q),q.frustumCulled=!1);let g=gs(),S=gs(),R=gs().set(0,1,0),K=gs().set(1,0,0),j=new Float32Array(i+1);function D(M){Z.visible=M,q&&(q.visible=V.wisps.visible=M)}function L(M,U,C=t,Q=0,E=null){if(D(M>1&&C>19e-6),!Z.visible)return;M=Te(M,i),z.uRadius.value=C;let N=Q;for(let ee=0;ee<=M;ee++)U(x[ee],ee/M,ee),ee&&(N+=x[ee].distanceTo(x[ee-1])),j[ee]=N;let te=E?.ring||0;for(let ee=0;ee<=M;ee++){let G=ee<=te?te-ee:ee,$=x[G];g.subVectors(x[Te(G+1,M)],x[me(0,G-1)]).normalize(),E&&G===te&&g.copy(E.direction),ee?te&&G===te+1&&S.copy(E.up):S.copy(E?E.up:qe(g.y)<.955?R:K),S.addScaledVector(g,-g.dot(S)).normalize(),S.lengthSq()<.6&&S.crossVectors(g,qe(g.y)<.955?R:K).normalize();for(let H=0;H<h;H++){let ne=G*h+H;a.setXYZ(ne,$.x,$.y,$.z),l.setXYZ(ne,g.x,g.y,g.z),s.setXYZ(ne,S.x,S.y,S.z),b.setW(ne,j[G])}}for(let ee of[a,s,l,b])ee.clearUpdateRanges(),ee.addUpdateRange(0,(M+1)*ee.itemSize*h),ee.needsUpdate=!0;if(z.uLimits.value.set(Q,N),y!==M){y=M;for(let ee=p;ee<v.length;ee++)m.index.array[ee]=v[ee]+M*h;m.index.clearUpdateRanges(),m.index.addUpdateRange(p,p),m.index.needsUpdate=!0}return m.setDrawRange(0,v.length+M*c*12),V?.draw(M),N}return D(!1),{lay:L,points:x,visible:D,mesh:Z,uni:z,get count(){return y}}}function _r(e,t,o){let n=Fn(t,{glow:.437,radius:.006,turns:17,colour:[.996,.777,.295],capacity:152}),r=new Qs.Vector3,i=r.clone(),c=r.clone(),d=r.clone(),m=new Qs.CubicBezierCurve3(r,i,c,d),f=r.clone(),h=Array.from({length:11},()=>r.clone());function u(){let{s:a,clock:s,lastPick:l}=e,b=s-l;if(e.end>=0||e.reduced||!a.picked||b>.754||b<0){n.visible(!1);return}let x=Te(2,a.picked-1),v=o.root.matrixWorld,p=a.daisies.find(K=>K.picked&&Math.abs(K.age-b)<.082);if(!p){n.visible(!1);return}r.set(p.x,Vn+.037,p.z);let y=Nn(p);y&&r.add(y),i.copy(r),i.y+=.562,c.set(-.576,.85,1.136).applyMatrix4(v),d.fromArray(hs(x)).applyMatrix4(v);let z=w(.042,.528,b),Z=w(.219,.688,b),V=w(.476,.739,b),q=0;for(let K of h)K.fromArray(hr(x,q++)).applyMatrix4(v);function g(K,j){let D=ie(j)*10,L=Te(9,Math.floor(D));return K.copy(h[L]).lerp(h[L+1],D-L)}let S=me(.006,z-Z+V*.296),R=.00684*w(.01,.093,b)*(1-w(.674,.748,b));n.lay(140,(K,j)=>{let D=Z+j*S;if(D>1)return g(K,(D-1)/.296);m.getPoint(D,K);let L=k(Ze*D);K.x+=.126*L*k(D*Re+b*5),K.z+=.161*L*A(D*Re+b*5),K.addScaledVector(f.subVectors(h[0],d),D*D)},R,b*.4)}return{show:u,gold:n}}import*as gt from"../vendor/three.module.min.js";function $r(e,t=!1,o=!1){let n=new gt.DepthTexture(8,8,gt.UnsignedIntType);n.minFilter=n.magFilter=gt.NearestFilter;let r=new gt.WebGLRenderTarget(8,8,{depthTexture:n,samples:o?4:0});function i(y){let z=y==="high"?t?2:4:0;z!==r.samples&&(r.setSize(8,8),r.samples=z)}let c=new gt.WebGLRenderTarget(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:gt.LinearMipMapLinearFilter}),d=new gt.OrthographicCamera(-1,1,1,-1,.001,2),m=new gt.Scene,f={tiltLens:{value:new gt.Vector2},gold:{value:c.texture},intensity:{value:0},plate:{value:r.texture},zPlate:{value:n},stepUV:{value:new gt.Vector2},lens:{value:new gt.Vector4},look:{value:new gt.Vector4}},h=`
    varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,u=new gt.ShaderMaterial({uniforms:f,depthWrite:!1,depthTest:!1,vertexShader:h,fragmentShader:`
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
    }`}),a=y=>new gt.ShaderMaterial({depthWrite:!1,depthTest:!1,uniforms:f,vertexShader:`varying vec2 st;
    void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform sampler2D plate,zPlate,gold;
      uniform float intensity;
      uniform vec2 tiltLens;
      varying vec2 st;
      uniform vec2 stepUV;
      uniform vec4 lens,look;
      ${hn}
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
          for(int i=0;i<${y};i++){
            d=turn*d;
            vec2 a=st+delta*d*sqrt((float(i)+.5)*${(1/y).toFixed(7)});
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
        gl_FragColor=vec4(col+(grain-.5)*look.w,1.);
      }
    `}),s=a(20),l=o||t?s:a(12),b=new gt.Mesh(new gt.PlaneGeometry(2,2),s);b.frustumCulled=!1,m.add(b);function x(y,z,Z,V=4,q=3,g=.2,S=.74,R=.021,K=0,j=0,D=0){let{width:L,height:M}=e.domElement;(r.width!==L||r.height!==M)&&r.setSize(L,M),f.stepUV.value.set(1/L,1/M),f.lens.value.set(z.near,z.far,Z,V*M/900*(t?D:1)),o?f.tiltLens.value.set(j,j*.02407):f.tiltLens.value.set(t?0:j*M/900,r.samples?0:1),f.look.value.set(q*M/900,g,S,R),r.resolveDepthBuffer=K>=0,e.setRenderTarget(r),e.render(y,z),f.intensity.value=K,K>.001&&(c.setSize(Math.max(1,L>>2),Math.max(1,M>>2)),b.material=u,e.setRenderTarget(c),e.render(m,d)),b.material=V>3.71||z.near<.025?s:l,e.setRenderTarget(null),e.render(m,d)}function v(){b.material=u,e.setRenderTarget(c),e.compile(m,d),b.material=s,e.setRenderTarget(null),e.compile(m,d),s!==l&&(b.material=l,e.compile(m,d))}function p(){let y=new gt.WebGLRenderTarget(2,2);try{f.lens.value.set(.05,52,3,1),b.material=u,e.setRenderTarget(c),e.render(m,d),e.setRenderTarget(y),b.material=s,e.render(m,d),s!==l&&(b.material=l,e.render(m,d))}finally{e.setRenderTarget(null),y.dispose()}}return{prime:p,draw:x,plate:r,units:f,halation:c,prepare:v,samples:i}}import*as co from"../vendor/three.module.min.js";function ei(e,t){let o=[],n=[],r=[],i=[];for(let h of[!0,!1]){let u=h?.0175:.0117;for(let a=0;a<13;a++){let s=a*Re/13,l=o.length/3;for(let b=0;b<=10;b++){let x=b/10,v=2*x-1,p=s+v*(h?.19:.162),y=(h?-.0063:.0072)-v*v*.01,z=.177+.002*k(s*3+x);for(let Z=0;Z<8;Z++){let V=Z*Re/8,q=v*Math.acosh(1.24),g=u*Math.pow(.001+k(x*Ze),.28),S=z+g*A(V);o.push(S*A(p),y+g*k(V),S*k(p));let R=new co.Vector3(A(V)*A(p)-q*k(p),k(V),A(V)*k(p)+q*A(p)).normalize();r.push(R.x,R.y,R.z),i.push(h?0:1);let K=l+b*8+Z,j=K+(Z===7?-7:1);b&&n.push(K,j,j-8,K,j-8,K-8)}}}}let c=new co.BufferGeometry;c.setIndex(n),c.setAttribute("position",new co.Float32BufferAttribute(o,3)),c.setAttribute("normal",new co.Float32BufferAttribute(r,3)),c.setAttribute("dye",new co.Float32BufferAttribute(i,1));let d=new co.ShaderMaterial({uniforms:t.uniforms,side:co.DoubleSide,vertexShader:`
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
      ${Ot}
      void main(){
        vec3 n=normalize(vN);
        float yarn=texture(uNap,vP.xz*3.).r-.41;
        vec3 dye=mix(vec3(.18,.193,.084),vec3(1.32,1.216,.957),paper);
        gl_FragColor=vec4(dye*(.779+.257*dot(n,uSun)+.243*yarn),1.);
      }`}),m=new co.Mesh(c,d);t.scene.add(m),m.visible=!1;function f(){let h=e.target;if(m.visible=!!h&&e.end<0,!m.visible)return;let{x:u,z:a}=h,s=e.s.isCut(u,a);"level"in h||(h.level=s?.047:.397);let l=s?.047:.397;h.level=fe(h.level,l,ie(e.dt*18));let b=e.reduced?0:1-w(.014,.31,e.clock-h.born);m.position.set(u,h.level+.043*b,a);let{camera:x}=e.lens,v=x.position.x-u,p=x.position.z-a,y=ie(He(v,p)*.051,0,s?.155:.337);m.rotation.set(y,Math.atan2(v,p),0,"YXZ"),m.scale.setScalar((1+.366*b)*(.55+.45*w(0,.338,h.dist||1)))}return f}import*as ot from"../vendor/three.module.min.js";var ti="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",oi=[[5520,.273,.8741407,.0247],[5524,.24,.826463,.0228],[5604,.078,.4800843,.0245],[5686,.938,.7963143,.0244],[5766,.119,.8099682,.0247],[6424,.52,.8930512,.0247],[6508,.881,.9133733,.0246],[6587,.117,.4160513,.0247],[6588,.127,.8036953,.0247],[6591,.311,.6623964,.0241],[6673,.556,.8278662,.0247],[6676,.8249,.9689,.0242],[6754,.3009,.4973,.0247],[6759,.6914,.1367,.0242],[6760,.357,.4757,.0229],[6835,.4624,.4352,.0229],[6837,.117,.96203,.0243],[6838,.2144,.9118,.0247],[6915,.0572,.5565,.0247],[6916,.868,.820216,.0232],[6917,.124,.9247482,.0241],[6918,.426,.70916,.0244],[6920,.741,.30932,.0236],[6921,.2839,.7401,.0247],[6996,.041,.4101,.0247],[6997,.8537,.129,.0242],[6998,.5837,.7749,.0242],[6999,.521,.641694,.023],[7e3,.789,.595866,.0239],[7001,.346,.433734,.0215],[7002,.314,.26184,.024],[7003,.173,.779692,.0238],[7004,.217,.858076,.0244],[7005,.317,.718548,.0244],[7006,.722,.66357,.0234],[7008,.2168,.9688,.0247]];var ni="7O3s6NTQxtnDzNfvu8na5czY3/C7w7/wube6w8jL093V397qtrq4ssXE1eXM0ODoy8/S4rm4ubTN0eX4zdHK4r/G5/bJz9nmsrS00czKwc3J1fLlwsnL6b29vc/b4uft1Nnn+MbM0dfT1eLx09Xa8Nfg4u7Bv7q3xczQ8dbU2+68urXBycnDxM7Q4PPQ0s7Lys7b8cfN0+u8w83vra6yytbY1ObGxcfrx8TM4s7Q1cy7sqSpyMvMyLm4ve3P1Of6u8DJ9sXHwMXW3O72vr7EucnG0++2srDlzNDJ1NPTzsTR3OjKydDf8Nbg5/bP2uf2xcnX98/TzbDEztPJztDR3MvIy/TKx8rqusDG5tbX2vLR1t3fzNXh89vf4OvY3eXxvMHL4c3VxafS0dbuxc7Q6MrL0OvY2t/31tnn8MTLzOrc4uTx4+Tv++Dk4bK7ub3vt7DD57KursW0us3ypKC66aakudazs8Xzr7C026unu+OqoKfBub3b5qq0w9+pscPzs6ym37u2rLuxs83grrCrq6ao0eyio7rrrKenu7u8v9W1utn1wr/E6ru9v/C5vtPwsK6xzrS2qrGtrrrXs7S1x7Gzudq1t8TQtqu01LOsp8y1r8Pop66916avr8urp6HOqqqou6Opo8isqKTCs7O9rrCu1O2sstfrsLbK8bW1vduys77qsLC937SyxfSzr7PatLnE1bS4v7Gtp67ctaymu6mopNa5tqy2trzR3Kyzuuy0vMPNvcrc7qqsstevpKTfsK2y57W0zPOxsLjVtLLS9aittMy0trzlur7L3cDK3PLJx8/jsay33rW/zuGjp7DiqqbD8bWqud2qrrG6tba42sLH1Ou9v8jtxsnI4s3R2O3S1+PrrbbQ97SpufOysq7UsbOyuqagrtuno6O9qKjSw6+vvdynpLjyr7TD86OntO2korfem6Ku46ipqN26sdPdp6mq0ainq7Sno7bjqKKpzqirvvCvsLnrsbW64ra1y+evrrjnn6Slo5mYo6+tp5uiqqSdrKyuv+G1uOL4rLLM8LGxxvOoq8Ttp6a99pqfsuyXl5yunJ+gxaSgnceop8PipJ7D26Giw+imo6PSpqC9+Kilw/K1s6zLtrvA1a20wumorbXQtLLM67Cys8aqpJuZqJm99qWbouCelpHVoaGewq2vruKutLLmtbe71rzAyNupoq/msqGiz6mhkaytpa2/r6615K+0vtuurb7ttLS4ybW4vrXAw8zVs7S88bG5xuOppqrbl5masaGWo72ooafUp6Wy6LOzu+G7xdLkusTS6r7Axt/Hw8PVy9HX76qvsNSop6jIq6m78LCpp8CmpKeypZy4tKCfoYywra3Nr6y/7rGrrdqloKrSrK22w6irzvO5t7Gorq3J3aOknpykp6W9q6i61bG0y+itrtDspqijq6qmoa6hobzGqaWfnqKiqOOanJyknJmj1qahxfCiqL7vqauutrO2xdC5uMTqraytpq6sy+eko7LalI2OjZydlp+emaDKp6aqq6aclZagob7voqGw5aWkmcSwrazNsrC56bW1sb61vcjYp6660KyosdyqqdTfnaDD8aGZkpqpnabqoZuStqmmn7myusDNtLzF4LvD2vK/yNPVsrDJ7K+gqeWspabWq6OUlrGzsZy0uM3msLW/6rG0vtq4w9Twt7u9zKenqc2pq7O8pazC65qVoNmnoZ/Mo6Wh3qmmqt2tq6Kptrm+wbfE1eyuuMPmvbu649XT2NSus7jEo6e42KChqMWkpKG2qqbG7Kerts2kpcTysKzT9Kapx+akn8PmqJ+t3aOjoKikpKbIqKeuv6yx1vOmpL/nqa/P9Kuuweausbnhpqip5p+fpcijnKHYpp216Kafqtevq8Dhnp617J6ivvKoqbndqairxauuwfKzsKe4sLG6za2qq8Smq7jZpaWqpaWesM+noqXJpJqs7aCc2PCroK/nqaOZsaOan96npZynsKCVtK6zy+qqrrbJt8DS2aakpq+jnZ7Cppuv8J+YtfGcnKbSp52hxZ+Tjq6wsKudsbLD76yvudi3usPYt7jL8bGnueymo6jGsqunrrCvssaysLjDub/HybS+z+yyv8/juL3Q9q2uxuuppajbpampoKSot9ijoq7UpqOky62lodK4trXWtrnD27G4wdittsflqK2+6svS3/HV1NzirrDH5qGepKygp8bnnqbD7aSkvuutqabGpp2kwauko8ygn67dn6Smn62suNKmp6arp6Sr26mprsyqqsnXqKityaSrweWpo63ntrbC4Kmrte2mqqnApaaosaapsc6qpaO5ranC7JyfqdCgoZ2uuLbK8Le4xdevsMbhqqi25qust/GzsbfZsLK60aeorM6qqs7jnp2XpZ+ZqqqrqcTtqqKkzaenoaedoKXQnKOkzLm0t+mtt8XmsbTA17W31fWooprDqaiYwZyanNGgmZSboJmQj6OencGpoaLQsLG14rC2ye6mqq/MrK+96qKqwduop6u6pqCp3a2rrMKys7jas7nW57C4x+TDytfcu8rZ6qqywOeknp/LqJ6o3KqfnrWrqMPpp63I9amortOrra3NqKm43q2vvOa4xt3vqq+/5qioteXDy9n22+Ts9Lm6tsWssdDso6SmvKSjwvCqqcHppaTE9qCdoLChmY+OoZ6YpaegnrypqLbWrbC+6LW00uylo6Wpsa/M8KuupqSkn7zopKCcmaOil56ur8HjqaO88a2rrd2oqKyoq6vO9KGmstqhoKnlpqO59a+yxNy0sKikoqGquqmirLCrqanXtrna96ytsMeooqG3pqa026SmvvCoorHpqKqz0JqdnK2ipr7epKaow6iqwt+0trTMr6+327W42vijqr/fp6TA8ayoqMCanZ6vl5igv6acnsipp6W2paTEvKiky+60sbzksa+z36OgsO+gnaDKqKKeobCxwd+pqKe2rrO54aqvu+Kvs7/0t7vBzbrC1++wtr3mo5in56ufm7+toZmqrqeiv7Cxtbm2tbnWp6isrKqqtdqus7vbsLHQ47Cxv+S5usDpx87Q59ja2+a/vMjBurjZ8rKvuNKlnKK7pqehsaSiorWlornepqGXm62mqcukoqi7pqu96q+0w+y4vtz2r6+646enq+evqrjWpZ+bvpqbqcyTjJPRp5yZsK+mxa2rqMrrqqPJ6aKisOWhoa7HnZufxKimsNijo6ivsrK2xqasxOmioLLYsqzP7Kexv9Wlo8Ttq6vL9KSjtNesq67MrauiqKWnoaakqrjQoqGotaSioLespbjmtK2t1Kilobyvr8Xwq6q3taakq861sL7kop+Yn5uZsMmTk6Pfq6mt9KqrytiqqsrPr6ynqrKqr+Oso6bgoKCo2qqmoKu3t8PPurrE5KyxwOWtqrbnu7jI87G1zdW8wMu1qqqy1Kajo82upp+mrKSj3amhpN6wsLztuMHM1bS3ye20t8Hosa6u3LOppuatqZWosrm9q73E1Ozd4urovsTd+rOwweqxs7foq6W88aukpaqppbzUqaGVs7Ksv+ahn8nznJ6256mzyOCys7jmqqqv0K2qor+io67YpKGamqWfl6CfoqnkmJWdvq6isemnqLa+r6rY+KysvuKrpqSnnpuao52ZlbSlnKTZsa6/3KeqyeSiot3mpqejoaOitueipaXDrKqz366ux+upqqm2qaqoy7K1utyyttnwrqq7zaeoy/Kemazto6Gs6aeeq+OimpeTp6Chx66otOipqbvksrC44LOwstKopq/hop+oyqOequaoq7vsoKCs07OsrdmzqbDosautw6ensNKpqa/MtrzS7rK3wNasq7LhtbS877WxvfGnorHlqq/H5KanqZOwqKvErqqlx6qlpNSmparkq6yxvba8wbS7yN3xs7rG2q+uvu6pnK/vp6Odo7O9y7TN0N7y5ejw+Le4s6mxqp+xrKmgtq+wv8Cpra+5rbLP46+steSkqbjunqGx0pigqd2ipqvJoaKhxqyvr9qppKm2oqOesaSduuulpLvkoJ2286yiyPWvpsXwpqWiwKiruOanpKjXq6ypzKShr7+dm6HOpp6esbK00+Ovs7O8q7PO9pudqs6hnJutnJWJnq2qpbWinKHbr6mpzaKqxuOoo6apt77Z7bS5x+a1tMfxpqutwaanqsGooarNnJGc0Z2dkaKjoZm0oKChrausteG2uMbqraaq3qujrbycnrLtoqWq1aWjqNWmo6farKijpqilseirq7jFsKqx6Kaqr82ssb7aube81LGzssC1tbnns6603aiiqc+xp5eZr6S37q6qp96lpK7gpaSnx6amvuuutsjWv8vb3LO0ueevsbnlp6GjvaagoL2tq6fHw8jM58LFyd2ruMvgmZ6r4pyelruvrdDlssDi5qqywOO0trjcp6278p2kq+Smpr/voZ2ctJ2horyqqp+Zpqau0KSiosGeocXooaau2qqqu6awr8juqKOu5KqhyOicnJ2mqaCbwaObpNWinpvTpaCg5KqpzvauqLDiraOc6qyque2amrXnnJi166Cbm8Gdn5+oqKTJ76eosLqlqcTwt7PY96u0xdOwsNPup6etra6rrc+vqrjqqKW77qGdmrGpoLXZpqO356KnuNu6v931srCwuaikpaKjm5Oym5uaxp+fnKOopajZpaS47aKfv+6tpMS0raajz66pqeCpp6zYtLzC3rvF2uyxsrG8srG02qyioMeyp6HKraer0qyprdKwq6jYrq6z1K6vve6rtMHhtLrK8LvB1Oq0tMHgsKmkq6ynpcadl6Ljo6eoxMC+xOHLzdTPqLC43aapsdGjpLPVsK7B3qqyvtewuMzzrK214q+tsruuqanDuLC8qp+fs+Cdoda/rKWYpbCwuuK0s9/2qaWqya+ysLK5wNjxrKy1taKgm6unqaWvm56bsKqgmZeZlrnxp5+huKadru+hnLDjopmdvKypsfOpqKamn6Ogr6OhrdGooqGeqKjI6aensOCmo6bZn52q37Cvtt6uqKXmoaSy0p+hn7iutLjgqqust7q4usGkpKe/oJmguaihvPCysanZt7/W7KqvuOOgm67nqKGhya+os+ihmp/apqKi2K2rsMylqrriqqesu7CuppWtqsbwsbG1073G2PC7vMzUs7PC56Oho7itpK3hrJ+k66acos2npabLtbWzvrvC0O+7vb/tsbjB4LK1wee2udLssrC/0rOtt/GpoJq9o5+awbK+yvKxrLrd1NjTybu90uqutdPqqa+79KuursumqazXn6aiuqqrqrqxs7bHpqity7OvyuqnqJ/elZjLyZ+ass6zssjos7C63a+ywfG9v8fYra6y2rO0xOenssLdp6m65a2vs7+sq8fgm5y09aObuO2vq6jFq6G76KSfobOutbrIpabA0qyssdWyss3YrLXV9KGkte+dnJbBo52es56Zpt6spJqhrq2kl6ikr+qfnZqorK/I7rK4ws6xssPzqafQ9K6pte2qprvxtrG06a6sq7Srr7O7nJ6516iglq2wpMzDpaCbrq2qvPOyt77apKm436OouuWtrLDMsbK137S6weWxtMDfqKuv5Kqov+ubkpm2qJyaw6ylnMKlo6S0pqq117e9wdLBx8zWtLrGy7S0veCxrqi8r6qw2K+qp6W2r8Pms6qjmK+tpsewr6+qycfT5N3l8/e6uNP1rrHJ9K6ywuagnqO1m56mxqqmq9+yrKW7tLS7vKmsyOCwrqi2s7DM9amjxfShobDuqqW356akn72xrsLmrKu24Kqmo9e3ueTusbi7062y2fOsrrDWoqe01ZSXvuOdm56praaktaeloa+tsL/gq7PH7qmrtc6zt8HNrbO656Kqw7Ceoqq5pqTE4qummp+wp8HsqaKeoa2ln76jnrzpnJiTtJ+cmrCrrNDIs67T07Gsu/O3u7vjpaSjuqigrtaxranXpai02J+coZKgoaCjqJW37rCnnsWxsKXKsLG44bC0u9KkpbLbq6es3bOztM6vt7/hsay47qSjqdSlpKnVo5eey62gi6GdoKOUoaOw26utt9y2wtXwtr3T862zvuioqaa4p6Kq5qeflqGspJ/FsLDG87OssOGusK/et7nD577ByNvP0NvptLLA6KOjp6+vp8HloZi46aWhm6Clo73qpaSt6qOpyfGgqL/qsq6tsp+hv+Oeoa7Wo56pyKainpahnZeerKihwaein62lpMDXtbCzvLW4wMSvtbrusKqs06CXrfCXo7TnmZygra+uq8Gtssfspqq646isstChpsrzpKa91a6mpKKnpLDpq6XK9KSfpMisqqK/rbG20KqsseOpsLbHp6emzZiZq+aalbXwmpvL5qijrM+rpaK+s7K22aamqsWkoJmfp6Kerqenptecnbnwn5SVraCWkr+lnpOPraioobS3vt6ztLnXtbjG7rKzuNKys8Tcrqujo6ejqs2foaPYm5WWp6OZlMOqobnrn6CsyJydrMysrsbus7nA3qqyxNy3ubm2ramjo6ein8qnoabhoJ6f3aSosdKxtLnCuLrE2MDDyNbJzs/j3+Hfzq6sq62sqqixnZeamqqiko6nn6rjpKClwKiin7Cgpa7Qoq6736qottKjn9HyoKS20Z+hnJGpqa/bpJ6w16yjqdGoqNvvsa3F8Z+kr+yrsL3xq7Cw3a+sq6mknKjbmJOd0KaepMO0tsTjusDO2q23zO2nrL3op6eu5qigsO2knKPWpZ6evaijoNmoo6fRo6Knw66uw+Kjp6ixqrC946ipy/Cim5i4oZydq5mUkZeemp+3oKGr37a0ttWxsLTUopyp2KWgnaidmaPenJiz6ZyXsOSgl5jNpZuTi6ijo7WrpqjCtrS/4rzF0OC3wdbyrrPQ66ikm52inZrHnZuYnqKbsuqupae4pKvB5KOrtdqqqqjWtLjD562xz+evr7zgrKmtwp+bsN+dlJ2xp5yq7qKao9KmqbHIs7zE5rfAx9a7v8fp19rc7tjd6fC7vL66s7Tm36ukop6hn6fYpqG99qyvzvaopKnJqKmknqqu1/KqraienJucsp+hocmhoKOyqaqvw6ipyeSmqKnMsbHB5qqsr7uTlpW+op+p5qmouOWjoaC8p6Wi2qqon62vrK3Dt7PE77rB0uKtstbsrLK4vqiqteWrrqm4oJ+rxKullo+qpZ6tq67H86+70PKkpbvopaWjrqyzutuvuuHup6ustqOdo9afmJSkn52Xkp+Yo9yrpKeyurTf7bCvy/GtrMbsm5ee05eRnamYkpS8q6SOiK2epeOooKPRrK2x67S2ze+/wMXbvMXV6qWotdiZlaDOqp6j26aktu2gnaXBtbbB7LS5y+mwt9DyrK+51rvByNq5vsveqKSs46Wes/Cfla7nnJWRsaSjy7qoobLhs7G2v7zI3fC6xODot7nQ8sLGyera2tXMub3e8ainwt2opJyjpaq98LGswN23vcm8q7PX7Zycnrehn5app6Wy46CiusWjn6rboaS976mq0/Opr8/zrqrC76iurrizstP0m5mZvp2UkbCuqauoqKO316OfptSwstvlsbbR6a6zuvGqrrLerLG11aqsvvGnnp/CoZ6ap52aqtKtppy4tK7C5q2vutamrrvvr7bK8KurtuWxtr+7s7LG3KmqveWgobXhnpil5qOamMKhnZi+o56h27SvwOyurtPnnpqdsqKanKucko2KnJeJhZ+UpuumoJq+qqSjvqaqsOCtt8fLwMnY6bm3vdekoarknpWWu7KjobOqn5rQraeiw7a1tsq/xsnavL/C4Lm9vMuztL/RpKi24qGamMCakZjSn5Gh0qeZte2topiTq6egnLKyste9v8jkt8HS7bq+xea8vcTO4Obn3MLC2teyt9j0pqaz1rOzu8uytbvWtr7b8qWwx+abmZalmpadypqUo8ejnaPMpqLC76mkoqWpqbfNuLq90rG1u+WqrLbfoaSy1pyblpKloqGyo5vS3KiitfCurMPkr6m66bO1vNamq67epqOm2p2cnrqooZy/npqczpiVtuiend7Uram577Guq8+0tbrusbG03Lq91O68vse9qausza2knK6yrrCkpp+jt56XmMGpn57coJybx6eptumsrK+6sa+qzp+iobKelYiPpJGo55+UoMWhnsLzraytqra4v9m0uMzoq6/A4rWxrbauqaK/n5SQz6CSnPSpoJiapaKm1aChmpibna7Ds7TA3cfP3e62tK6irbLC8ZyToeOclpvjnZSa2qCYmtmvo6K1qaqgqqekory4usHduMXU8K+1xOyyr7fix7m24cvI4PKwrrG6s67N6q21xvGtr7zlqaeewLKxqrOsrrWyrKm43aKcqdOclqznnZas9KaYn+Cqo770qqmnxq6rqb6wr63IrKuyyaChnayrqb7rqqG55Jqgzfiem56zqqKrurKnpK6vrrzws66prqOjtfCdm6raop6Vpaegm6OmprbUr6rN3a2pttymp8LwoaSl4KSjoqawrqW3rbK47bOtteOlnZSbp6GXtbKn1/Kxqbv0n5+dua2oosiqrNDhp6inuqSim5+koJicnpOyqKeWjKKimpq/rKSv3bOus7y2vMjorrO08auqtNupoafUsqWu8qWgo92qoaDNqaGcrq6nruesq7fkrrG227G4xeK6u8LVqaeZpaSTpp+hlZ/bo5Sf4JmRluWonZyzq6ihtLSwr7KtrrTVur3R7bq8y+usrbrLqaan2cC2pbvR1uDuqq+8srq/0e2vsrXMqKaq07GvxOmxsszkt7a90rS51+6opqu1p6CayaGZkZCfmqTko5ySlqqnqs6vtcXmrLS4yLi+0/GtsL3dq6q22Kinw6CmnqXKq6Obt6+lpdeuprbvopufzKejqeGfnaGto6SjoJ6bq86doafar6qy1LKtw+mwtMLUrbK4waOnqt6koaPQo6KitJyboMSjnbXWlpiczZ2as/Orpq/Oo6Kv56CkrMioqrLYrqyysqSjsNCpop22o5eLiaSMsPKgj6/onJGp8aSiosa5wszZtbvF3LrDyOiup6vRpZycy6Cana+dm7PhrKais62sqMetrLHWsrKvvK21wuq3w9Lju8PT3qyqsOWkmaTurJyd0bamnuCun5itqailyKeop8yzs7XWvsHM4LrF1Om7vcfbpaOht6qnrdrHwb3S39zksrewnqyrrqzIo6KlvqioyO6ooZy6trDH6Kimpa6rr7XgpKS/9aqiqO6fmaPUnpaSt5yYjomnp9bIs7CsyLe5wdixttHzo6u60KGht+iio8bynZqdoqOgm9CppJWerKSww5ualJelnrvipKG78KObsuCdm5i9mpSi6qilosirpsTspKSloqqsrrSmqaq1q6m06Z2blaOamomQnZ3F8ZyYsuOlnbrxp5up4aqmqteqqK7Tpamstqimwt6rpLPzpJem7aGTqtihlpuumIyHipyYr8+sp5+UsbK1yrnD1ui0ur/dqJ+h4aWcl7SYl5ednpui3qqlrtqssrnWrrC6262ttuGyuMjctL7G1q6sr9+ooKfwo5S376GempCqoo+xqKuq1KqxusmusrzduMHP5rrCz++ssLveoqGgrKenpLCnnZSfuLWz3snDvqSys7zfqaWhtKehmamfncnop6qryq6rr8mko56aoaKmzaWZnMWnpq/RoJ2bsqqfocujo67XrrGzxq2z4Peqr67GrKmx5qObquWZmpaQl5aWp5ublqSqo57FrKyksLSzub2wrqu1n5u18qWenpWil7jypJOs25mMmb6ZmJWvoJup2amoqa6srLzcsa/C5qSlsdmclKflnJSbyaOdoquxrb3wrKLI4K2poaqloJGmoKO23qSkqdmloa7top2ZuqWimJqmm7Lgq6SorKGbu+isqKmpqayw27e/yL+3vcbLraipyp+Uq+6clZrKpZmt2aCeqNepqq3KsrnK8LS5x+uwttDbubmyn7GrteqfmaHflpWc25qVm72el5i/rqGVm6efloyoq66suMfd8LnH2fO2usXko6Wv36GYm7ugl5nCrJ6izcfDyerIytzytLLB6aunvOeyrbTVoZ/I9KqktNqmparsnaGm7qSgreSfmZ6+qKSfwKWer+qjnZ2no6XO8qSosNa5t97UtbfB6aumuOiimZSgmZifz5yZmJeiorLZrK264LzE4fS1uMTrq6y86aGfrs6in7DQpqHB8aeclp2elp/RoJqUn6egnp2ko6/jqKWp5be4z/alp8LyoqCcyqCZk5e1sLbGoaGgqKKeo7Sen6LkqaajxqKfqdqrn6nUnpuWt6KYlJOmnJWvrKKamKypopG3ucfWu8HI66ivuOausbfasK7X7aigmdahnJfKnpqm356VmcWpoJORs7Sw0bG6yN61vcvqs7TM5q+jq6qblqHompWm356cnMWalqHWp6Wpu6uir+CtpaK8qqu0zrW7y+62wNDurqmntKCOjJOakLXhrZan6a6mxfDKyNfjz93k7LXA0eqvudD0r62pmK2pqrSrqKXSpaDB6Z+Yr8iqo52ZpaGXnq+oreGopq3Vpqm836mop6mpqsnyr6+wvKOmn56vqp2doZuxv52TkZ2ulZrarqKw0LCuvvSxtrbas7vR8K+yxPKkpqq8oqS31KainLSkn5mhppySm5qTlaewp5/Lo5y38KCdtumqpaLnuLW6uKGfnKanoqTGtbTF3K6rxvKnobPKlpCSpKWcn9SpprHUq6Ou36CYofWdlomPoZio5KCVlrCurK6uvMTZ5rzE1vKzt7Plra+z5qClx+2po5rOqKSg1KGhppeioKGwq6Gan7O2udK2v8XhusTR67a91fediZ/jn5eb452gmcKnnZCkoaSfraGjqt2ysLnfuLS/5La5w+W2v8vjuLfH5pmBs/WlnK/QoYmZpq+sm4W2qc71z8nCo9Lc6vO8xdDwtLzB17ex0vWmpaa+op2TpK2nnq2porrgpp6t7qabqeqhoK7fpajA6KStvvGtrNnrpaintrCzvcGkoZ/Mo56cmqigse+om6bqnJWQnqWcmKSqpKPcsbPQ8rG1uNOtpKzdnqKgsZ6dnsOimrmjsJ7F2qOYq++dl6OVop6e16OdsvSenKjXr6qknK+0yeanqqXErKet0K2pqq+op6S3paaepaCcsuitpqvvsKa29aOelMWloKrkmJaZ3puSmteso6bWubWroLW/ytewvM/mrq286J2Ulp2ZmqzwoJ2YsKqlp9WrraujpqSmsKWeo9SxrrnstLO21MPM4+2yp6PQppuNjJ6Xjo+hlY2qpJ6apZ2eqeCmpbHStsHV2r3Dzbe0vcSuuMDP57Suxu6soabSmJCh4qOUqdipn52fta+jmMvKyavW1NrpuLzG56utra+zsr/Us6mpyqqlqtGpoqrnqqyu26mrweGjo6zNo6Gn5KmnqbisqsHrr6uqxqWlpbagp8Hpn56l36GfpturotTrpaSz3aKhoKWooqzmpaOg1aaioLetr7ferrK4zqalrd+im5qRqpiWpqyhodWtpqXHn6PC9aqeo9ikobPVrams0aynwee2tbrfq6ulsqWnuuqrp73xq6DA7ailrem1rLDesK6st7SyxtykoJ6zqp+YrKGWhnyfnqnfsJ6Vv7Suscqxt9Lur7rJ3qemnZagm5qsl5aox6ybjrOkpJ+MrrW17LO6ztuonajnp6yx2a66u8W5vMXcurWzyaudo8qmmJzPnpKRuqOdpueqrbbjqa+43rS3uMrG1e3uwMTU7LKkkc6wqZ+up56qwqOalKSfnazZoZyh1LCzt97X2ObazszY0q+mprSsoqzPraWz2qmusuC3tsXtqq2/3aGnxdGforzxrqWy5aykpc+po5Odopycz6ynpamfnp28oaGhrZSVlKehnKbQtLKq4bq2yuCzsL3IpKGp0qGinZCenJugpaeqwbO2xOWnpcXwn5Om1p+btvCon6vssK++8bK4ydixsKvDtLGrtKWjnJuwqqmxqp6jvqyop8GYlpWhpp2s6qSmwvCjnp24sK+53rOxrLasrqmirqex27Kpq8Oim5OgoJiy5qiipuauravmq660uqqpu9Cjnrbio5eUqaGVk7WopKjjpqiv3ri9wby9xdnkvcPQ6bK+zOqqtMDlsKulxqugq82wo67Yp5+n4qaipL6vrbjdsrS94Li9ye+9yd/uxtLduru3uMCyrc31ppiZ3aOUtuigm7XYn5mhwqGfnqW5vb/e19na78zPxaSuqpqbpqSgorGyuty0uMn0rbG66ayussedn7DlpKWcl7GposuzppihoJiczJqan6ysq6jTqKOz756buO6dnJq0pKXB76uqq9G4urjJucDL46230vGjprvkqKKbmKehnqudnKbqopykwqSbrdeenbnLpKGdurCxqdK6v8fJubvA5qyqss6qqbfMpaKiuqidtu+knafjqKCz8Kipq8umoajopaan1aeimqGwsKq3tbTW2K+wvu2ioK3QpaWx6qmjruCipqnaop2fzKenr+ylkpOYqZmYn6CXj5yinKfZqaais6yrpai0uNnpydPf28TR4um5xdnxrrK38qWhp9WlnrLnq6Ocp6Spv6Ohq7eXrLC+5Kasss6st8Xlt8HU6bKwyuysr7bLpJ2b06GVmM2dl4yjnJWOoLCurpazsr/mu8XP4tHg8PnBxc3on6Orz6elxfewqbXqub/E7ra7y+unp7jrqJ+p46qmm76qqKGsp6KnzaelrNihmarhoJ+cwK6qptOgnqjwp6Km4KmorOGysK61q6uur7Gyr7eytLa5rauv4aGWreqal6bhnJys5Z6erO6op56nqKaw66utrKevq7HSvcHR573AwMm1sKTAqaa66amhp+imoqXgpaGov6+prM2sq7DapqWjq6SfmqmglY++q6CYt7Wvw/WprLTYqau43qWntOCgn7HZn6CnxJSSlauclZOfnpehxqKVs/KgmJShn5mi0a2tx++2ubzUwMXM0cnP1/K4vMTEtLi90KutrOqil53dnpifxaygr+Gqp9a9sazJpbCvxum2vM3ps7zM5LCtseakm67Qnp6u6qGcnuGkmZvYoJqYuKyrqKy1tbfIvsDO6L7J59rM2+70yMnJ1qeuy/KvrsDcrKqlybe0st2tr7jTqKutwaajnpqeobTnpKSUjaytzO6tqq3aoJyatp6hp+WqorTfsaumtaqrtumiqbLKrrC72qmrxOKmoK3kurCl26uqyeusn6zxopycoqShocGtqqOjp6ilpK+zr7Cst9Ptqai88LKuueqzrK7srKew6aagwfOgnqjLp6Ws07KyttSurKa+qqyqw5yYmK2hm5/YoZqo5aipseCsrKvNrq204K2yzvWvrbbLq6edk56amaqgmZWml5eTt6OWoeSqpKLloqG406KgtcmtsbLSr7i+4MDP4OvE0eT4v8HM7rCtqLaknqfro6Sp6KCZnLiqn6PNurPRpLK5wKC0u8PCxtPn88TO4uS1pq6sppuTo5+Wjpyim5KTpZ+l66GcmZ2npKjksrG4yMbL4e7I2ufC2+fw8+Ln7/m8vcPasLG936mnnamzpajqsKy77qKkpbWvq7XkqqCpxbOuociys9DsqaSlyaaer+2hpbTroairvLKy0/Oss7W/qLLF5q2vr8+ipr/wp6OpxqSflqqkn6jepqmz7a2pseKyrsHirqnDx7K3wdCxvM/fqq28x66otO2opafFq6Kp262mnMOinbfxp6iw26Kmsdyur8jtpaWk37Cpu+2ooKLKpZ+ftKSgm8+inajUoZ+v4qejq8qtqqe0op2n5qyjnbujm6fKp56f5amfos+so6XmpqWo26ersN+qqrHWqamtta64xti/zNjru8TQ6rKwvem0rrDmpKixtKGjttydm6DWqKSozru3uuLCydrzvsPb3LzL5Oy2usTgrKKr5Kyrnbipn7XzqqatzqSpsreqrrXTrKu20K+6yue8zNnp0Njh4dLV4PLN1N3ttrS4262qr+aqqaOyo5qp5quknK6rqK/nrbDN6aKisLyppqTBpqS07aurqM+orKqpo6ant6mtudOvt8/rurrB0q2s28mnpJ/fsrS96KWdpOmkn7/zo5/C4rKvsqq5wMKyqbO8vK201u+srK/PusHHv6+t1uqun77aqJ2i2J6Yp+WpqLXor6+spqKpweSmq7TenaCesqGcrLmio6mst7C87q2owfCqpqTKoqGku6Ogm6KmoJmdoJifx5+YsPSlo6S1pKCToaultuuopqnqrKey3KOiqNCtr7fjsK254bu9wNu0wdPptsPb9r7B3PW2rcPnsrOzwaKmrreqsL65qaWr3rWyvOPGzt72xM/e67zG09izt7TapKCZl6KaoOGloanTrqum6LWv08WwuM21ssDa7LW+zee2xNLsx9Df9MXM2ujQ0M/z2t3Z4ba4vOKsrqzTrqvA6aCjrr+hoqS7oaWk4KCnvfGko7nuo5yi0KqquOC4uL7Ut8Lg96mutcqvra/KrbO74LKuqMaxqaClrqOl4qqho+WkpqjBo5+Sn7CyuMC4ur3IvcfY8a+7zuuvr8Djn52u5aSereGsrLLhp6CtraKcmuCZmZCzpaahra2xudKvsrbDo6aw4rCssNanprrioqKy56emq9eusrriqaWit5uctt+dkoqpp5+VkKifpL+in63mpqWp0q2rvuanqaarrau056uprtGspZ++sLO1vbu+xuHFztvnvcnm9bzByN/AwMXQsrLF6qSmreKts7nOrrK847Gxuey6vc7ow8vT4rbAzuKvusXmt7bK7a6npderoqXfsquryLa3tOGzs8C8t73I5sDI1ti+xdbrwsfP8MC+wOe2vdHtvLrF4sfI0PS1ubfns7i3ube2us2goa3nop+q26CfuuiXlJfEo5uWnqqkr+u2tMHDwcTN4rK0wOSxvNDvu7nB1Kqrw/SgnKnjpJq586GhmqCkpJyasa631rOwucKtuMvvrrG21LO3uOSut7bJp6HR+KmpsdmmrKfhrKqhnaWfnZaooKbMqqKj2a2trN6prLXovLi0qLS2tde8u73us7TJ8Kywze+wssTvtrK2wK+us8uppLPxoJqYoqKXptyfl6vqpaGq3qisyO+wtsDPsre93LS1tLmtrLrvrK2twLm/ye3Cw9HwxtHg8r3Axtq+t8TotbGutKyru9uln6TWsq6yz7e4xt2prrjfsbe2wLTB3/CorbfRpKq24KqpsMqspLLopZy35KyrrJuur7HesbK88MDI08u+zNbks7XJ78LH0+yup7HusbW45snMxeDX4+bxv8fa+L7E0uWwsbrvpqus2a2wyaWmp7HcoJuiyKijoZ+ysbHRtbK257Wys8Oopaywp6q6zbSjsuCooaLgpp2k2KSms+KgqKnCnaasyKKrttOvu8fqsrbG1KKkocClobTxoaS26KmuqLKtq7HTsLC41bWtnKysqqS1sayjxJqdrOigoaHRo6C327Ksv+63uND0u8DM4rCzw9+yubvWqqmjnberm6SrpJmQpqKe4aOemuGooa7oqaSgoqesssmussDltb3I2aywtdKmrKnesLK58aWquOSus73Jx9Li8bzDz/Kvscn3r6mrua6uqcOspL/tsK6357i70/asrbzlrK2sr7C0xNCwsb/iqKWv7aKjq+mqqbTfsqek46SgreWnq7feq6ar3auuttSywMvjucXS5LO+1uenp6WvqaOdt6mmqsW3tbPMwMztxbC5vuy4wNv1r7S50LO3wuWru+Lin6Omtqyqr9u1sbDesKzA8K+tsu2to6XbqJ6hzqaho8G0rKCnuKrX9rS0t9uwsL/erbGx1rG2veGzvtHorLK/3KSnoaGjorb1lpKs3aWiotuzr6q0rrS0q62xusmwrKKppqOgtbeqqsipo67lnKK29pifrduosLfXsLPE2rfB2tuusdDuqay/yqeemMWpnanRo52ksKqeqOqpn5m4raefu7Kwtu20tbS7rrO4zLO0uuCnqai0paKcs6iordOttL3bsbnH2LzH2uC0ucPipKSnuaOcoLqnn6nbp5+m2rS0qJywtrnGusHR57Szud6ys7HHoKCpzp+Yp+uem6DTqKOmu6+tpLGvrau1oZ+em7SwrMWxtLvdvsTQ58LM4fC7wc/Zqaix5Kqip+Ozq6OpysnEzMbN1dulp67Bq6zH4rC1tMO0s7nXtLnD3a2vwOClqMjprKeZoKCiwO6ln67hq6GfuKOdqeCioJ+npqG04LG3uvKywMnss7jB1KSmtdm0p6qpubK86quqsM+hoK/TnZ2w9aejq9mxrbTNsLCipayxwL2bnajYnZmr7qairNmsqbzusq/ex6qrsd2urMDxq6qrtZ2lr7+ll7PBppq+3J2cmMGmpsvsqZudraekrueppKXCraey5q2rqseusLPXqquyzayssNimpa7Qrae05bCmwOysq7LfrbbB5MPI1u3Ey9Tlt7nC46WlrNepoZ7HqZ+ez6WiodWvtsnju8DP5b7I3vLAxtbytLW/6LKtuuOjop+pqqOirqqoteGtrKjDo6y+6aSjr+GxsrjVwcLQ8bvD0PK1tbresK214LCwudeupKC3saypz7zAxOfCv8LtpaaswKuvvOCorLjft7vB37K6zPSut7rqrK62q6ObqdCpqLjwqaGSwqikpeCln5+/oqSquayru+K2tsXkq7PI552jt/Sgo8bxo5u95qagl8Cqoq7Yq6rB7a2puN6wqqu0n6GeyZ+btNahoabVnp+h6pycvu+goaOso6Kov7G01Oa6wMKqt7jF4aOmr82fm6DLn5SVnqKdnM+kmJCgraaWg7Srqu+uscLlqKu+7aivud2urqbGrqqmxKKgqOajpKXDnJ2bs6+uueiyt8XzqrG/3bvAydq+wMjtsLK2zqmmseqjoaPHpJ+h4qKkrN2lqLTbqKiprrnAy7a/y+HttMDIzauvv+ymoLDtqqmooaehnpyvrbXHsrK616Cmt9+pr7zhsrbK6re3sam1urzOsK2u1KmlteirpqbRq6Waoa2qqavFyNX009jd8L/E2fOtsLzesKurt66st+ekq6bTqaWcp6KamtutoKzvoaKunK2ppZqxsrO6tLbM6qqzw+2stcjqsK+/87q+we2vrKnhpaCer6inrtWlnrG0qKOnxaqnq823tdjqsLKuzJibqc6gmqnvpKOz56ikqtqtqKPEqLO63aOlrbG4vcTKub/C1a2rn6qgnKTipZ+q16OYsvaqn6vZp6WcjqOlqcemp67VsrrK6aaqscukpKrQqaGh1bSppbevo67vnZql56WosueytbfGsLe73LzC0u27wcrit7zC6Kmrt/KnpKPKpqaeuqejnrWmpKS1qq+68bKytMKss8forrPJ36iqst6pqbHmqqG496qqqsKzrbPBuLi98K6yueKqrbjTrL7Y9KqsueivpZvAsrCy3a+loa2pnqTpqaamyq6kveuvrayUxcXP2OXu8/DCyNPnsLOxsaWqsNizrLPmoaOu852gl5mpnZ6rrqOs4LSqrOG6vbm9ubi85rbG3M+jr7vHnqS2xZuYo+KxpZ7Drqqqz6Smn9Cvr6u2q6fD8K2putSqq6y9qKy977Wxyvapo67SqaO0766rst+trq/Bs7O4vrG8zuy2usnYsLS636eiopSto7vsr6Ww76ehvemqobDysqmvwJ6ltsyfqLjarq6x0LS90eupq7bQpqa776CYqNirp7OztK6y6qukpLu0tbret77D3bi7wt60u8Xbr7K+3q2uu8CoqabKpaWo4qWkt+CysbParrK457a5xvOwsbXcra6v2KyptOSnpqq4qqahv6Gbm62joKPGp6a04ba0tte1tMnws7jH4LO8xuW0t8bwtqy16q+qoKSooKXipaWs7KSlsPGrqbLqvbjE1cPJz8Xd5e3txcvn86SgpeKcn5mUmpaorKKdocGkpJ2hs62nxKusqqy4v83nwMjX6LrCzee9xMi8s7Lc9p6evvabmJnEo52r2KWjoaqsr6CfrbG72qerrbClprPfpKzQpaKkv/Wnn6LZsq+22LaxpLixsbCrqqWpzK6xw+uusK6vrKipvaOcsu+fm7jzp6Cu46ulmaaur66zsauzyrOxudG0v9rnp7C01bu3y+y6uMTxraS18ZiTrt+hnZOdn5upu6+zvuu/wMnjwsnR4r/Cwty0s7fVs7Oyu6uotvCgnaHSo5ee8KursOWwr7jowMvn17W4uM62uLzcsbG57K2tsdOxqaO0s6yv6bKrtOSinZ+8pqSo1KOfmLKyra7buri3nrfC1+y0vMTTwsHK5rewqN6tn5q3r6u66LKtp6e1uL3atrKxv7m3t9PR2NvJzs3P6bOwzfSgpL3QqJ268KSjpbOrpqDPrqCq2bm+wdStusrgscPQ9Kqpq62hopyhtq+36amcxeWcnKfgn6Omr6Gfo7yytKyTqrvT8q61ytiosLjoq6qz46WjqdmmoZ26oaKkrp+issyssb7ctrrAqpqSnNqjp52hopqMj6SezvatoKLlqZ6w7KumnZ6rqqbarbSzxLvBy6S1vNfzs7i2p7e117Oyp6/ooJie2aukobWeoKKyoZ+186mkqNSytbfXwczW6b7E1/O2ubbktrfM6Kurrc2vpq3po56e0Z2Vk7qpoZKRr6ufq7e4vcW4vMTgt7y727W1vuemo6Pmr5+45LGnoKKvsK7Rpam236Sjrt+pqL3usK+ww77I2Oa7xMnlv8DJ07y3vvSuqKrkrKGx36iioMGxuM7Zs7W707jAzeq+vMDox8ja6760r5+jrK/Frauy3LWxseWmnqXSrqa35bGts9+zssvdtcPT7a6ztNCttMTyl5miy6SauqSnnq/rn56t5ZydmZOin5mfqqWhtaq1z+urrrLXsbS0tLOoy/WnoK7fq6iel6aoqqSkpLXWtLrI1bC0vsmYlazlnpmpmqCc0bmon6ypq6Sm4qqvueisqKvNrrCuybG7yt6vtrfcq7CzzKCjxeyjoKzirKy66KipwO2hnJawpp6cwqKVo9mpoaDEtLOqvr7EzNeusbXSpaOv8Kmnte+ooa/mpaW00qujpd+toqXhq6GVjqWjoJ+rrrfktrzC162yu9CoqcLtqZ2w9aOcnJyina7ZrqupsbW2xt63wc7trrCxzLG5yey7u73RuLm73LCx3eqsrLDYpaOmx62jpcyppLTQsrPH5rG4xdS+xtLox8ra9cjP4PLBwcf1t7vC5K2rvNG4vb7KsbXG8K2yyO+mq63IqbPJ7rOzr66qqKSrnp6n2pqgvvGmq73ZrqC26qaus66nrLzxpZugrqmbq+qlorHYqqu0zrGw1PW4sL/3raux0LGqp8SrrbPFp6eqxqyqwPCfoKS5nqKv4JaakZeYpbvso6DM7bKuwu6ysbLKqrC73K+zwNupqqanrKujyZ6ep96cna3qq6etxquosOyupbLDoJqn3qGZma+ro5iipaWpw7W+z/K1s8HvsrS/5amosOarpavdpKbB5qypsuC8vMqurrCov62uwO6pqamyubvE2LjA2uinrr7Hqqy11KWhpt2im6DQoJ2l1qiqr9K7vsjGvsLM1LG1tOSys73wsKytyrKutOCvrLbgnpyfo5ycsOKxsLHSq6Ws0a6praK3t7SZvsfU4crY5vTKz+Hwz93g9rnB1eq4tbnEs7jC4bvF4vauusbZrrHF66mquOCmnpuorainxK+otO6qoqPDqqymqaSiqOGxr7PVsqy25qijs+ahoKfeqamwyK2yvMG0tr7arrbF656ordOzrrHfqp6p1pyitOino9DwnKKitqGaoMKlpbvvqKa55bK4xNe+wL/UtLvQ6K60wPG4sLDKtKymu6aiuOSfpLvloaW77aanttytq6zNsayjrqujpZuhmKriqJ+r656jscqpsL/ZsLHI4aympLylpK3ZoZ+br5+focmrqaa0ub/T47S3w+WvtdLusrjB77izuemysrbppqeoraaosdWnoqTUoJuXl5uVkbOkoajPuLzN4brD0bi3xOTRr62w4K2mqr+poaLiqaShyKqjsdKysrKts7XC5aihtO+on6vnt7m6tLrI1NG3v8fh0tLb+dfg6/WzuMDlp6y32bizuuK8xNPpsbSxvqyroammpKa4qaGq27Cnnqmxrqy7sK+52KeruOSbnKfaoJ6d0Kqloa2ysq/kpaapzK2vueWvt8DMpaimqaadhpestdzhm4zV9piXtsyfjr7woKCdt6iqqK+ws8bnt72/4LXBys+qtbC9r7C23cDA0u+4utjvsK2iqKqlrcasqLPhpazP7ainvO22sLrWqqSkwaOhruijprHmsKqx6qmnqNioprP0sa+47qmmwuymop+3pqOizqWimJGlpKjMsbe5y7/G1fWyvs3rtbvH5q6rtO6npaXDq6Wiv7CloMinpZ6rpaKeyqCal7CooqGgpqWn3bizrbm7vcnsv8bX8bK6zPKuqqu+pqKp5aOdm9Krp6SnuLfAw7K0xuGoqK7Vp6Sry7Oyv+izwOLZsrCxu8nL0ezN1tzoq7XK8KSuxfOsrrPuqrCzzKurs9Kurqq/pqOfx6qkreuloJudnZqVmqqiwOidmqfgoaGt7aepqsqtq6++srS/0ra91umwusboqrGxtKWho8Kdn6mRo6697p+ip86kmbzyq6iovaqiipG5uLuhvMDU6rK+xum9yOLmoam14La0wuerqKi3tLjB3qanqrOlqK7hrquy1qmns9urscmtsLDa5bGttu6vqa3dsrG/4ba1x9e3tLvktq+qya2rprapqKzIqaWhlKSin6OppqXAs7e+7LW5u9S5vsDPwcbP4L3AyeapqqmiqZ+Vt6ajnKmjm5zjqJ+Xyaqir+SjnqHMqKar2KmireyxsbTYsLXAy7i+ztu2ucnhpqe06aWmteqnpajdpqWs67S8zO6wtsTkrLPB8aWorsWqrrbkqKKx67Kwqcm8wbnQ09jY26+3x+epp7vvnpmevqupttavrK2vsbne9KSouNGhoKPWoJ+25Z6anLmflbi+oqDC8LWyoZm0tbrcrqyyzq6xwNS6wtHovcDQ8KSaruuZkbTom4u45KKcuPConY+tpZ6boaaqssOwtb/VucDI4bS5x9ivrquztbfQ5KOkvfajn67WpKWjtqusr8WpqqiurKyuw6uvvdueoaPIpp+m26ystLWro6/uo6em46OmsNG2t8TkpqWsu7Kwq6uqqanWqaKk3q6sr6+oq7votb/M3bS60+yyutDttLO66rK0wum1tbTBqauyzqeflJehmJzVm5OSs6SesO2koKzoqaair6+0wummpqznrau047OzwNu2vMbmtbrF0KinrKGgnbLNpKOnx6qlpNy0tLrlsbjQx7O3weyvs8LooqKgsKGgoq+ypKrcrKifs9XSyu+3wNPzqqqjyKSgp8isqq27uL3D0aqwwu2epcXgnKOt26KfrOuinci0paOaurO12PPCxMnRt7i32re8xt2goZnasbOuqqmmquKgmqDVo6G75pOTz/ampp+ptLa627Szvsqvu83mtL7O5q6usMCrpZmpp5Gk7q2qvfSxrM35q6u/1KKjqsepqarZpqq01bO6wM+ysrjAtLTI66Sit+6koKTWrq205Kalq8yrr7HDqainvKigoLWqop63op+dwqanqcaysL/osLfB5rW4xda4wNrsrq+55rOxs8y0srPPsrW83a2or96qo6PRqJ6MlZ2Zm8ilpKjmsa6w5ra1u9W4usPorrS71qmwvOusrbTJrLLG8LK1v9Omr9Xto52z4a6joNm5sbLgsbG73LawsNS3vsnaq7K/26GirN6noqO7q6SfttDI1+7Q0dHftbjD0Kyvv/S2r6yttbS61KqosuWbnqPIqaSi3aOire2toLHco6eVl6Wq1cSvtsDSucHa68TM3/SxuNX0q7bI76SZq+2iqKfdnaCgy6CZnaijoKXIrK6swL3G0tu+y9jps8TZ9a+2vM+uq7jXoJi18ZOVvOafn6rgr7KswK2prs2xra2vramw6K2vuNulqarPsLCx2rC2xvSnrLrkra2yvK2tvuWurcrerKyoqrCvrteqp6OvpKSw1qmpwO6tsrbPtre72L3BzOK6xM7vt7e3tKektuiqp7DnpaSfr6urstmko7PspJ2l4qmfqPCjoKfWqqCZx7Gwr+C1tb/gsbnJ36qzvuGhqaWwp6mm0qOgwPetrbPKqarI1aKgveipoZmusrGrtq6uvO+urLXtvL7C0rO0z+6pp67Hrqa656youvbOz9j12OHj9LG5zOmqs8HvtrrL4qyvr6SlrMvvqaCz2qGemJaroZqrsa+y26ysreCnr7bPuMPP5rG4stGztcDYrbfU9ZSanbyYkI+kn52iwqChmZSpqKaotbvG6LO9x9zEydTpuMC/5MLExuK0tMLep6y54aanvPaamJuvpqOjnayvpq68wNPrsrbM7quoqbuurq/Fp6m256muw/Kyt8Poo66z3qalpb6gnKmspJ+r0KWdoMajo6/mpaScsKerwu6qqbPwrrfI47S7xuS/xN72s7SwzKumo7eiqKnKoKOozp2dm8Ken6ndp6XA9aSfqdWYkZbFoJiSp6mkoay1vMbvt7zH7LrAztqoq7Dcram746unp8apoKzns6u246iowO2uqqWpsKylqquqtMqnpa3Qr66uvrGzudeztcHKrqvW9qmqt96pqbXnvbi+yNPW2PWrrsTqpLCwyaiuzOufn63Zn5yi56WdptOnpZygq6vB7KqvvOGqq6/CtbvN8aiepuiinpevparK9aGcubyomKLSnJix5aeppqmppaSysrnJ1bfA0+6vtcTms7LU95ydpsuzt7HNs7XM9Kmts9ejp6bCrKmxzq6tstGuq6OpuLm6r7SzwuSrqMPzrqyp0LC0vuuurrjRsrvR2aettt2io6TEnZifwpyXpNykn6/wqaCh37Gvt+axtMv1qa3a8rS6xuqytbbEsrO11ra4tMuzsbzxqKSjo6Ofj6OjmJ/TsKyz566sp7aio6Swmpyw0pmSremwrcrDurq/0sXQ3vC5wNXxnpm18qGWl52emqXMpaKlqaacmtyzs7fTtbe44bGxsritrq/CsK6/7LCss+mxs77isamt2KmlqdWprLHOqq+/58TKyM/CxNb2pqWm2Z6lqMWip6WooqPM8qadlJSjn5+zsK271bSzu8KvtcvwsLC3wbOtt/Glr7ren5mgz6GUo9KwrKnMtrSnl6u0yvOvsMHjtLjL8rnAydW9vt70sLXD8LCrrOGfp6i7pKGgya2mqMusp7zqsrG0v7W1yLm2tcvqr7C62q2vvumsqK7htbKs3Kqtut+nqrDjuLq+zbS5weCrrrLRsK215Z+Xk5qfmKrno6Gj0qqtweyipKXKsra13K+wt9OjoazNqKW14LCssMy5u8HXqaas356cpuykmqTkqZyTkqurucOvsMnqoaWmua2rsNavqZy0tLHFtrq2xuu5xNDfsLPC5KGovemZk5bBnpaNiaCZjpS0rK7Zs7O72K2yttKtsMDopKKq0rqxv823usTurqWlyaymrcmvrK7JrrCwzKaosay7vcPj0dLn86mqrsKtrtLsoqSopqikn6asrra2rq3H8rWxwvKxttDenZ+/s6mnxsmooaLXmpeTlZmam9OpnJuytrK77a23wt+ksLfmsrW/37W1waOvrL3ksKe92LGmsdOopaWyq6iou6ShsvCjp6WosLC83ra3tt23wM72tba94rK2zuqhoqO8p6eZqa6yw/Cws7jPsrO11bOzsMe0t9HXqK2vzLS0sL2xrK3rr62y0Kqnn62vsLzNrrC52aWmsN60ub/SoZ608amryfKmpKfJqaKs5b7BzeOqr8Pvp6Ws2KWdnMqnn5nDqau446Cop8WrsbjWurbC67CyutyztLzrr7W9uqWuw+uakpq4opqXoZyVjZGompTKsK6lnK6xx/SytLzQrLjH56u1zfC0tMGxuLGp57SrrO2sqb3urKyu2q2tqs+ip7nWw8PU88vNwM+wt8rMsbS706+ytMeys7/RusPd7rO+0+myuL7qp6fD9JyUj5mspaK/raKr7KKmoLCvq7/rtK6zw6etyvKkq7O/n6Km0K6rtvOss8jasq/H8quvud2poqKhrKu93KmmqMCdmqDZnp2cvKepp8CussbwtbbA3K+3w9SwrrLpr6jO4aKgyvGqrdH4rK6/4qytsMmpqrvkqa262qut0fGlqr7xqq277rSwyvCkpKjMtbe54K+569etsLTArq+zyqmoqMKgnanIpKGo3Kioq9Owtr/Ut77L3rq+2PWcl5CqnJ+m2a6ttMi0u8Peu77J7rzBzu+3uMnqp6Gdpqejko2gm6rlnZiZoaWdmaGdk5G+l5Sez6SfmqSpqcryrbG26bm/zNi+wM7vuLSqo7Kjxeqkop2upKenq6eqqMqho6fItrOyw8zI1vbG2ePutrrO8bzD0um+wdn2vcDI2rW91+6usLzor7G+4KWltvOWmZaonJyWrKeoq9q6u7jYsLjP4qyxvvGtrLXuo6ax16+pp96qpqrdq6ervaiqp7yioKCgqqijv62m4PKtqLjfnp6u5aalop2npKfJsLG70bG52PCnp77irKfL862qrrOppaOUqaarr6qppqGtqq/Trqqr6KqouPC1t7XRr6+zvbS6xuCzuMforrK7yra1tdC0uMOxr7LV6ququeujoqbUqJ+d7Kqbr+qqrMbpqqmmk7e6w9myt8PJqKvA76qotuqopay+tbrF6rS83t+3urXjurfH6KehqdWmnajUpZqZu62opLGkoJ+8pJ6j2Kans+6jqLzto6i54bO1uLG3wNHuuL3R5qyqpMmjnJ/Ao5+Skaektu6uq6y/s6/A9Ly82fW5tbvT1uLm8cTP4Pa3vNHurKqnx7mxqc+0sL7prLC+3ravq66sp6KsnKKoyKeuueGqrbneusDe7bC1wKOtrqvOpJ/GrbKov+2uqKvCp6SlwauvvNWwtbbVs7K2wKSh0PSzs7G5sbTI7Kymtd2tsL7mqK6mq7S4us2utNDsqK/A26ippKqtr6u/ra/B4rCysLC4u8Xaqq2wu7q7zc+6vsjqrq3H8qeot9ysqrbDsK7G06yutt2jobPXr62517OvxuOloqCroJq98qKjqtKvoK/frKWSk6WjrM+vsLC0xszZ8KqxwOSampbCm5qguKikqOioq62rqZ+ZsKSalLWknqjdpJWi1q2mmZqvqZyKraqt4LC0t9ytssbxpqi13q2trL+srrjVs7S+266tsNOopqzXoqCgtKacmLOqoabLsq24x7m3z/XIytryzNHW6t/m6O3AxdPaubvR6amqweKkoZyanJus4q6spcm0rqWXu8PF2rO1s9azucjbp6my6KuqteaxsrLOsKqv67WuzfWqqqndpqKt2qekq9Oqra7XpqGfxaGcpeyjnp25r6qglLKy1+eusLXEr7Gws6mts8Sxu8jfuLjT76yrs92qqKavrq2vtqqozu2kp6vSub3g7q+1wNKzuMXruby+y7C1udOyr7XBsqjE56iorMampLjyoJul46Sdmte0r6zsrqiu3qusrtSuqazdqqaftaWhnqumpsPzt7m53czU5PK+xMrwpqSqw5+WmZ+kop66pZ2lpqSjzc6ppKfWpp2gwaCboqurn67srKWr3aeop7qxuL/RtrnC2Kuqseeopai4qKeluKurrtW1sbXvsbCqxZyZma6YmZ/bq56n7a2qqtyzrKiowczY8cTL2vTDw9Dqsbasuaqmo72sr6yunZagvaKasuqpqq3KuLzB2b3I4dW/wr7zsrjS9qiqssOpqKnapaGglaGbos2uq6S2sq6tyq2rrbOosMDJra+83J2guOygmLT4mpWduqaioLWrs930rLO63q21weqpqtP2tLa22KemuuGlpcrsrqyz0Kuvveewr62jrq+856+yvdu7vsPct7m94bGvt+uusLLbpqeox6ypu+CnpK71pqSozKWcmtmim77trKilxamooJ6rsK6qvsPJ47a4vuOusLzcrK63562tp9e5v9qnvLnD2LCywu+kmZi4oJaRh5+Yk5+iosv1sKqnyLKtqc6fm6Xnq6Kr6a6rqb+uts3srrbJ5LW70/GxqbHEn52m46yomZ6gl6vjrqvLwbqwx/CmoKTHnJyl2Kmin8mmpKfMpainxK+2xvS6v8rfuKy76qGfsNenoZ60qKWenKypsO+vr8TvsK2x0rC2vcO1wenjraifq7Csr9aimKPPo56coaSly+ydn6XNp6iira2usc25s930rrPM8aKituilpaXHpaKer6mgmqWrrbXdpqqwv7W0veOytNrzpbG8zainy/CsprS8rKawsaqwy96rr6acury/17W22/exsdPusq+97a2qstyto6LMq66v0aasvPCurq/goqGy5qeoq9Klm6jRpJSWl6ygteyppqKvtrrF38TI1fK3v8fVr7TH8KijpLWppq7gqKWkrKqipreqorjjn5md4pqUosucmaLDqaXD7q6usbuytcHjtrS+6rKwvOatqqe+qa2svK6z1eCurKjApaay36efreitqJiSo52p3qimteyzsrDTqaXA952bob+em6DApaCzzqmurr6rr7jhwsLL6NPX2uSzr6fGpqGp5aynt9S+vNzsqay3vqepptuhoK/qqKHVwaWevfSup6zQq6Cn16uiusmlpq3DnaWp2KKlsNSkps/2nqGo2Z6el6mtqJmto6G456ilqtCxs7atrbbR7bCyvsyztMjtq67D3aKms9Wjp6qlsK6loqqr0PWppqWsvcTZ9LG1v+eopq3Lp6OkxbCvvOWopaKtr6uqwq2yu9Oxv+C2rqiw7bCnpeKrparJqZ2hm7atqayupLvhrbC/8Ki2x+yxvMbmt7u13bCux/OmpKGgmpin0Z+coMGdnJSzppuSo6KHldmhnZbNpJ+8+J6Vmsyspp2dt7vJ47a7wuCtr8LsqKWmyqikp8iusMy6qKir0qelqN6ro7zxt6jM9qigwa2opqq4qa68166yvNmhqLPkqam116ejm6Crq62uq63D4rOtzuDS3ePvs7W92Le4xPnBzOPLvsLd6bWzz+Wio7vwm6Kq6rGir7GtpKnErqygqLe4q7q3tdL2rq6mqp+jtOyXnJyetLPI7qOjsdGqpqm5qqeo0aOetN6xsMbnoaamyaWpruajp6mxtLrg96aprbikqMrnp6SeqK2nop2ztbGysrS3v6yuuNSowNTkr6+wyK+xrJ+qrMLsqqqpvaqkv/SytsvsoqmovKaoyN6ln5q4q6Obt6ylscyrp7rkoaCpuauopsmwusjzsrjO3LG0ud+mpqK2pKGcsJicosCoo6fEn5ufsKyov+Oxss/tp63F8aOau+KlnZektrG33MHE1Oy4ub3Mo6Ow1qeurrKuqqi5raqz7aahpu6ppaTasrKrsL2/zLKvq7zooJug5KukmaiutcXhqrG/5bOz2fizs8fpqaG97qamoqewptTWy9Xi7bfAyea4v8nsxsrS6rrCze6yr77kpZy216iipMGup523raWkxa6opLGstsfprK603aOlru+dmJvDpqey3rO20cW9wMLKqaepx6CgoLuinpaprKmfq6ijlsmppK3eqaurxK2lv+CqqNLxqKKrvbKxvt6wr6eTt7zI1bi60/S1tc/po6SuurOsxPatqbHZsrKwr7C2yO6rrKzIqq62r7GqtKukn6Cropy13aSkuOqqpbXktLPB5aOms+utqbLtsK6z17i1uMq3tbe/rKWiwZeVmraVkpOnn5yjzqqaquSusLHEr7bn2q2yutSysqWmq6K157eysci/vcDkrbCz2KCfmaGhnq3opqChwqalvPCipaWirKehsre7vdi2s8van5aUu6CclZesn52ts7rJ666zzOy2tLPHrqqoya6hx/WqpJ+jwcXIzdzj7fDCx9Hvs73h46eyxe+srrPMrbS8zrCtveOtsbSbqKPY65+gtteysbrfn6LD8Zueq9KurbLGqafG9KOmr9CvvNTJvb/H37S71vOtrsfvq6eo56Wjsd6ioKrnqqOo3q2rxO+cnKS0nZ+ct6WkpLO1wez5q6690cDC2vGusc/vrLC727Cry++yrbe3pqKdmbKzxuqzs7i/s7nQ8Kuuvt6opaO3sKqvzq6pvuqwtMPyqq/C8KurscCioqnJp6iqv6qqyO6moKLft7W746elrducobDjoZ+vt6Wg1++1rrXyqamw17O3xeDCy9Tct7TB66yvueSpra/IsLK657GyweGnpLDSpaiv4K6kqcSrqazNo6Wdp7KtqsesrMbrtr3I3KOnoKCjnrvvsqey3a2osuinoL3UsK/S8qiopKyinJ66naCo2amysOjBw7uuvb++1Z6en7efoKrep6SlvrGusc+usLbRsLS96K+u4velnMftr6qn06OgpLifnJearq/C4KOlrsekrLXXrrS/w7a8s6WtrdLoqKrD7aWrtuyjoqGanpyp2ZiSr/KjocLsmJebrqaortCopaPDsr3Q8q+zwti1ttverK7U8q60tLy1sKetpqO43qimq9u0t8zpq6686bavx9Wvqa7qs6+tv7Gzut+yusnwq7PD66+yr8mur8LxnJ+ct56dn6GjnpeQsa6w27asw/aqprTrpaex3aunwe+rp6vWq6elv7OzqqSwt7urvcC+uLS2va6rsLvkpKWsxa+svuKkqKrKrKvN8q+xzPW4u9TbsKmz5aimoK61r7TfwsrX7661xOeipLj2mp+pyaqhqM6yo7XrrrG8xK6vs8Csq7XOtLC90qSen66rsLXl2t3n7a+sw+Ooqrfuoae4866oq9Susrvmq7G906qsvaulpajZpqOpv6KpxPiup6/UtLvV5K62yuqqq7XPsLXJ5quus/Gmp7TOp52eoKWirbalp6Tbqqemt6Ckue6clavdopyRm6qkmJ6joZ6msK+3yMLFxrq0tq+xsbbE3K6ytbyqrbnQqrC0vKurs96mra++qqqvyaWopLGvrM3sq6rE9bCuuuyvrrDArbC/2a2xvtypqKStr62kpqmjsN+mnpWGp57JyLGiqtCwsKvZsLLE8q21zO+ts7fFqqrBxqqlor+1sK3is7bG562vrrywt77MpaCm2ayu3fOfnqfEpqiywKirq7e5xs+9sL7VsqeqteulqKK4rqqo8ry+xPWwr6nErK+w3aKjo6uxq6HJqqWknJufqMGjnqK9u77K3LnA1Ouyu8XWxMK96MnT1uu1t8bws7C1xKqmtM2ss7bkrKzS9qWnsuKln5yZpqG/2qSosbyqo6znsLPP9bm8vKa3ws7bu77FzLC31e2ioqGrpqO68KqmrM2rorbqrbDK7LCwwuqemZSamprD76KhnLCtqrS9r73U5bS5v8Wwqr/zoavY962yr9mtrayipJ3H5p6Zr+WoorrqnJqz7Kuxxtyxs77jr7CxsrK2tKukprTmr6y016yquuSwrqWepKOw5qKeos6lnpamoJjMpaOYjMupppywtq2r3bSxvfC6w9PcusHX4bOwpqmspJi1sq7D6ailu/GyrsDwqKa58aWgqdqtqMvto5ylyaCaob2joqHRtb7R76qzy96kpKXRoZ+bpqSjn9qtrbfZr66otammqc2krb3osLO7w7Grw/KfnaTHoqOqx8PM5O2uts7hq7jC9bu7uunJzt32tbXEtKqpt9Wuqq3NpKKbqq2ppKyjpLjrrqeluq6rscmnqsDvsrnG5Li/yOm1vsG4sbrE5rKw2fWno7XTpam06qKgqNmiorHqo56WmKSlp7ugn9TvpqOpvaqpoaqqqMLpqauqoLS+0eOvs975qa217Zmspa2uqqPSoZ/S8Z+hqNSfnaPRq6eeoaOnud2nqq2oubzN7KiltNauscHpq6yorrCtp9Omm5e7ppyWr6ylve6koKXLl5mn5qerwOqooqbYqqDBq7Oso5K8wszlr7a1x8HI1uuwqrDHnZu/76KdmcGjqs3qpqq/8KamqcmmoaCzpqOspqenrtCsqLDcsLTD7LW6vty3v8/woqCotKijp8Kpnp/QpaKt3qioysqlqa/fp6qwzrKws8qtrbXqpaa23aqksOizub3Ts7/e66mxq621u7/P3Ons9LG22/OsrLu3qKTL7qqluu2vq5qnsKK54aektt2qp6zDs7bB1K+71/Kns7u+sa6pt6etvemrqarJpqGWnaehtO6ioqLIoaDK8p6boMOinqHLpJ3C4Kylp8yuraqqtLXJ9K66xumsuLvLpa6zwqyprcCtrKqopaDPzKSho7Gqq7Hdsay0x7O2trWxu8rptcTh9Lu9vbuwtNLxqq2/5aOqrdCtrKbMqKax5KuhnKWlpKLQrq2sza2pzPOrsNL0q7TF2Kmmo62xq7jmrqirsrK1xOqvtbvwpqm46KOjsbekoaLRpqCcr52lqrulqb3xp6y50KmsrNCjpqa0rKfY6rSxv+O1s7fjr7PA5rKwwOypoZGeo56XmqSgnteqqqzgrqyuvLe7y+26v8jwtL3Tta6t0/OrqJ7PrKyz37K2vui1trrEy83b99Pa6fa4u8jqsrDR7K+tyuS0sLPSrbG75a6mo6OorMD2r7PB4LawtOqtu9nxqK3I8LSstOyppa7Ypaay36Sfmp6oqbDMpqmrw6Gfq9Oinp6ZqaSw062mqOCysM/3q62vv7K2xM2yvcbsu8HN3qqor9ienZuXrafE2a2ozvGpqaWrsLm37by/wLK0u8DRsrnc8q6ytsTGw9PwrbO/2aWinpugnpzCsrCsyrS2z+ewsbzzm5ql1aKilqapp6/dtrzDz7q8yt2nqrjarKKgrKyiodyup57Us7W886etwOmsn6Xbnp2746qklqaqq6/erKuy36+zwuWrsb3Uq6u76aamrc6rpbLno5y7866puvG0tLzStbK50a2mseKjnpqypqWi16asruG9vc3itLrD7be70O+uscLep6Cy9a6qoLGoqKzTuLvD58vFuLjW2uTRwb/Aybu6uOatrq3JsK+tvLS0uNywtMPdrbjB6KyxxvKrqazbq7C54quvsrarqMXprqKetLGmqNOlprLWsqqq3rS9yO6qqrnvqKi66auuut6rpqnBqKfB9rGuyeywt9Hnp6uz7KWpsuqko6jEq6idoLCj3PWtsbO4rrK33q21zPOttbzSs7zAz6241eq2s7nIt7HO8KypqdGhmqTnqqSgybu2uufAxNvnp6mmzZiXmayanJi+qKel07C0s+C8v8PQuLzE2KmirO6gobnioqGs2Ketp8+xssrttLPK452emY+ppbfjpaaouqmprd6rscfrsLbK6aWqt+6gmKTmoJ6duaakp6qjqK/ksbG94ba2tcC5tb/hqqemnqWnr+GvtcTdtr3L77m7wtO2urrIq6mjoqSgl8GrpqnRqaC27Li3tMa1tcnp0tzp+MDI3+6tsK+tnZ2nw6qmqsyus6/atLnD7qqttu6gq8ztpqarsaemrMmssrzatbu/1qm2yKWjp8HtqKqz1q2tyeutsLbKr6+tsLzE2fWxvM/voKGw16uor9CpqaCgrrTY7rCwsaSsr7bhq6XA66Wl0/SsnMnmsbGqrLa5v92ttMrYqrDC2qqy0fKnq7HLsK+qsra1sLmrq7Plrq2vsLKwqsWyusHjq6qdmbOxut2jmarkp6Ot1Kiiyei1utD3sLLI9Lu9yvSwrL/wqqDC3Z2ans2poKCzsrS1zLi7yNmtr8fAqai37KijpcyusLbsrbG63rG2xfCpoZ2opp6WkKibp6qkpLbjpqWmyK6nqtS0t8ztt7/Wz7OyseKtrKfOqqy48a+zwvW+wsDQqKiimaaem7efoaq7o5+pwqWfuvS2q6bAycnb8Nja3te3usHkp6+2z5+luOioqLvtra27866zrt6ysrC9qaypsK61t9KjoqrMqq241J+jqKKko8zQqaXB7KmouOSoqLDXqavC9KinuuXByMvdrbK925qmtdqmpqvNpKWiwKmmqsGqq7nRoqvM+aqnv+qrpqmfo53E7q6yva2xr7jTrLPT8qKnq7+nstL0qanE66+ko9irr7jop6ysvrC3wNSwt7zsqLG426KloammpKDFqJ+16rCnpc2ppqzVq6ahtLa4udaytMjst7awzK2iotuhpK7mnp+ozLWztca1vczluMLZ9qisttiuoqC0pqiq5rWxl4G0s7Gkqauz16ynq8ino6/Ps6uao6+rs9yoqK3SuL3N8bi8vtq4usSssK+z7LCzt+Gwp6/lt7nA6KepsLigl5OkoZah4Z6YnNyrqLrlta2s0MrL2PfP2NvysbK42q6zwfGop7TgpKes4LSxxvWyrbPBrLSuy6msvOStrLnfr6+/5ra0wN6upbO+pafP7KKf1+ysqLP1rrG1tbCyxua3ucPVwMPEr6Wmt7emp77Lqqi35rGqvuatoqe8rK2ks6ampqyprL/TrqfH9Jucmayoo5qtrrPA5aqyuMmvsbrGtb3K46+psuCtpKvosa6nrri9xeu6w9bqsrW/5KGirNynqKvWsKy98aCel6Kim67yoJik6J+dse6vqbTVtra+p6ipo7GgnKLYn5qavauoq960tbvyt7q94bO7yOaxsrnZraKw5aWbwd+uqqjDu7/O477B1OS1sK2ppaGhuKqmrNumqKLCqK6q2LK6vuO5wdPurrCsy6yqwuqtnpjCt66pyra4zeSos7XFl56mvqGeqsiioMTvrKimprKvwe+1sbLJyca8ua+ppKSjn5+2p6Sdo62psce0sbnVsrLN86WstsakqrSynJudwqShk8SqnrTwsqqqtqOZr+uwq7XTr6234KqrtNOutcLZtr3D4be41uaxqKG9r6vB5q6mxO+mo7Lxp6Ofqq6ryuuvr73ir7Lg3q+pqK2go6W1oqKjyK6twuKpsazHsrXD8bOxtditsKrAsay66bKxstqqra7Lp6enz7O41fGsqKivpqOepqmfp+iqpqrYpKCr5aaenbadm5m7pKKfzK6yvt2qr7/tpqepxqefo9Wmn5zBpqGfpqunpNuxsbzrrqiqv7Cey/CinKnSoJuUqLKxr6a5vcXSucHh7aitvOmlorPmoqCk16SkqdmlqbTjtr3Q36Gls9Gjnpy5nZWRrKOZk6Som5Sjq6rI56Kpye+uuNXDp6ex36qmpKC7vsHVzNDJ5tvZ6ua0r9btn5mpyaKdkp6sraXCr7fH6ry9v8ypp7jllp2w3ZSRp+Cjnpu8pZ2av6Kco9erqb3vrKqmsZ+tusqrs83opquy3Le20darq67ApqOr4qWjo8SmorvipaOkpqmnwfCenbbPpKSpqKeoq7ivrMDgq66xuqqopMCppqbTpqq27aOkwOqpobPoqqGeqa2vra2prsbnpKWqz62psdWpp8bmram83q2nseqoqZ+nrqbJ66ukstqtpqDOqKWaq6uordK4ucjktrq+17CyssmoqLfXq6m176WhxOqfm8frq6KUj6yfvNOuqJiYsKOn1qafmKmnoKfLt7C/7qm0xeigoaCsqajN9qqowdirqq7VqKedsq6uqb2jop+4qKa88KCbk5yknLLxo52Ula+nr9i2vOD4q6+u0K6xyOqtrbDWs7O85b6+0fDX2eLlrazP6qakmaiopbXbqqvW9Z6pv+ixtLvPr6PVpKKS0siqns/2pqKr3aCeqt+emqG8oJ2graqsueapp8LtsK2kv7Kuo6aspNT2op6x55+jte2inqLLqKOas6mrvterq8/0q6ensKaosb6in6Crp6ejxKyvtMeqpbr2qKWiy6Cly9uinJWdsKels7S2wdqussXio6yqvau0yu2prLbNqKfS+KmtvfGpq6O8paW+56GhpsetramftLCzv6ulw+q0r6Giubq04ay30vKytLrbqKzG6KOin6mpp67ZoZ6hvq2knqSxpqOrrqWj0KymnrCdnKzznZ6n4LGryPOrrbLJn6qz5qShtdWtpJ3Co6W4x6KlstOsp6Kip6Ct2KipvPCipKq+qZ/E7KShuuWtrr7curzCu7/Ez+Cwr7a4ra2xxLKyscvAw9r2ztPa3qusrcOioaS1pquxxaKq2/KkqLXmoaiy46SgkpKel+fvppOSn5+amrKgnaHNoKGo0a2ut96sr6/Tsa3RvLyz4vOsqr7Oq6KbvaOkxuqdoLzZoJ6euaOgueKqqq+6sqy0y7iyycOsqanTpKWnp6is1emopbrynZuq0qeloKSfo73hoJ+cpa6pvNuzr6W7tbrY6aqqwvCrsLXIsLLD46Kdqtimp7PWp6iltqmnnq2fobrWqauqtK2xwPGsra+/r6rV26eku7WvsNPzrrPO5KapqL+ho67Np6Or16inq9ajpaWktKzT7q+w1O2dmqPemqHA8KqepsimpaXMpaWmuqCbm5yinKOqpaSiramkq9Cenpq2p6jF7qiju/GppbPVrqve7qqgtLGnn8HHt7PH38DK1uW9xNTvt8HX9amrveCvqaGbztPb4Nbg4tezstLmra2qs7e5z8iwssjrrKrH5J+an6WkmqueopqcwKahn7qfmZSglZikyamuvd+tr7/brrfT17e6xry4sNHwqKfI86elo6eqqKTDnqCo0K+qvd6pqKKnsq22uK6pt9yqqK7gq6q5ta2isemjpqWZqabQtKegxPKiorTIp6irsbKwt8Kqqam6q6iz47ezsLOwq7TsqbPZ9Z2fsMSenpSYoZiUpqOkucqlpKuysau556uurbOoqbfppq3j2KesyvKmprGzoaq6vrG23O2yuMXAqqy3x6+wrLyqs9Hwp6mwva+40quwstHwqqmy8Kaprbuoo6C/pqieqq2mvt+kobqnqaHR5ausv+WkoLnxnZ6r2J6eq7aio7jmqKC15KmkoJuwqcvFqaSzpq2qs+y2t7ezsbK87a2vtcuno6HGr6G06b622e/AvrTHuLXe47q3zfi4tsvwsLSvr7K2r7empaGfoaCkzJ2XjJGZmpmsqKfQ86ekvOK1sbzorrKymaKqveGyr9D2rKy30bSwts2vrLPKopuUq6OivtmlpKCjqLTi1Kay3/aqp8PzqqXHw6mt1+2lp+H3sKfFwaunrayimJCgpJi58K+92e6ytLjjq7HL9K2zvNipoqCsq6aWnqmjutKfoqyupp3I3qOalqOcoMfppa6/76mrq76sp83nrKPE36aowqSiq9Xpqpyhn6ChvcWsrK7Msri+27K5yfSlprLTsKnY66+06vKlq+PYp6W316ixvsqkqKmrrq213ainzfCoo67Ts6qZp66qvuafoaOprKy25KOgt+uhn6S0pZyfmaqnlJKooK3RraKYoaigtdelo6bYr6ez666pp9Whn7b2np2s1KKfwNm/uMyn1tjf5Li73fGsr8bjs7O+8amqptqoq7vUoqWhyaKixdyhpaCqo6Pc2KaenKybnKnRop6w7KyqyPmqqLvvqqqz16qknKG1sa+vsa++1aipu+mbm6filJSw456Wm62moJ+Zpp+YmKymq9minaOso6auxLCroaWllcb2ppmz2bCn0fGosdLxlp7D8qSkqb+1stDhqqeloK6svpucotiso5iWnKKjrcWloaK8pKTN8qmloaeqrb70oaK04aSYmpannpyqqpiz4aKaoqOmo6CerKqvv7Cxud+sqr7rsKu8wbK24sGsrtnnpqOkt62oqaapq8Trqqqsr7a4weCzsrrIs6+2yKus2/WgnqngmJm40aaim5+rq8rlqam04LCp1OetqaGmtaK94qWin6GmocD1pqTD66Wen6OqoZawqqbV4aGbrdmrn5qbuL7k7dLa8vqutLi8rLTM3KyyxOOwsLHJqqetz6SsrLepqL3jrq2qpKymy+udoLfYmpm07quop7G2sLfLqaS+w6Ofm7aknZa6pqSlwLew4PO2ttTwp6jA8p6jxuebl5+1paPCraqbuMimnpmeo5qvzaWfopeopM6ymJSBs6qfruCorcrxmqewwKCftNKfp67Am6jn+rOtrLuvnY2gpKDb1Z+Top2qpaq2pKCl6KeinLqimrDsqqaknJ+nzeqdnbC+opubnqmnp+KkpbfmqKOnvrGwveiysK+9s7DG86qq26yorsypqqm91K6swOi3ur/SqK3E57a2u722u8PUwMHm6LCy2eiorMm7pKjK9p+jn6yhoLfOqKKZkq2spr6ztsSfu66rnK6fvM2fotr1qKS98auqvumpqL/XrKqrnaqSsNulnYyaq5+oxLetopzj6fDowMDB1aervvCloqjKra+43rG0tbmysKesqqqkvKywvOmiqrbVoqPN76+trc64uL3WtrOvtKqnpp2pnb/OpJ654pqhr8ilqLP1trW+57W2yLq2t7vTp6Kaq56cwuyppKjUqaGly6Ku4feXnMDkmrbO4ZWSkIqwopm+sqqx7rO+zbOtqZqQopiEnp2WvMCjquimsLbu1K6wx/Wfn8zrl5m486ShnqKmnZPMqKmfs6Oforimnpqgq6LGo6Camr2trKG5rrCzzrWx2PCyrrbJqaO+7Kmcss6poZWoq6iaoKelyKGyrbDet73L36+vw/S1tcztvsDc2LvP1bu3udvZs7K706Omx+Olpb/aq6uvtq2rv++qqJWfsam52ri42OWzu+nmrq7Ny6OlnKirp5y9qKWYkKGi4bClmLOippCTlbSoveLNy+n62eHez8TI7/mzr66iqaCWoq2qwui1sayxtbLO16qwuuywutvyq667yqysuNe+wLzbvMHA4bKwsq+1ssHPtavR87Suvemno7DjsbHA8K2wo7qztc3uqKrV8LOtzcKxqL3HubTFyKmk1fWiss7rnJ+imqmnt+ynk7bws6CexrCtqc65ud36xM7IrKSgutCklZWmpcDt16quwOCurMG8pKba6aGmteSrqbDooZ+u06mrq7qoqtbptLW+47i06/OuqbW1ravK7bi1tsK3uMnzrq3P4bm2qqetocTdqJmlsbq5uqytqaS2qam45bq54Pi3vtb3tb3i+bm+4um1sM2ytLSxwry5tberra60s7i83LGxyfOxreHzsK7Lzbmq5Oa2v+HOucLTsaywsauws9LktrSuobi1v96lprbpp5bU5rOz7viyqr6mwb/A0+Lq7eTY2+nkvrrN4r23vNHOw+f2xL3C0dHU6vjJ0Nvnyc/Y29HY4+7N0e74xcrV5MvJzevMydf0y8fg9dHQ0s/KycTfxsK1t8PBzPPKy8POua7D1b2yxOrLvNru0MfQ8c7T2vq0ssbbytPf7sjI1a/Kx7me6PDu6sXDt8S5ubHf0tHe3NbdxtmzvOH2ubfM+NLc3+fO6ff5wMHAncXEz7jW0tzhx8HT5LGyw+S6trepzMzp9MbF18DW0O32zcnc8c3G1OvJz9Xbur3K0c/M2MrZ1O/0x7C5tM/V57vT2O3evcHe+tDMx87Q0NHhzM/a7c3Py93AvM3hydTltMbN8NzW1erjwb24w9fX2PXHx9r6ysnVvcK9573b3uTf1NriydDZ6evGzNTZ0dvr99zg7PnJ0uHQxcnd9dff4a25t62oytDe6N/j5t0=";import*as wo from"../vendor/three.module.min.js";var Ho=rt(824913),bn=rt(732409),si=4.5,ws=(e,t=3)=>new wo.Float32BufferAttribute(e,t);function Co({veil:e=!1,coarse:t=!1,tips:o=!1,hairs:n=!1,loose:r=!1,down:i=!1,hand:c=!1,light:d=!1,inPlay:m=!1,middle:f=!1,foundation:h=null}={}){let u=j=>h?Array.from(h.getAttribute(j).array):[],a=u("position"),s=u("normal"),l=u("info"),b=h?Array.from(h.index.array):[],x=t?0:c?1.944:r?.684:o?.559:si,v=e?5:c?7:r?i?10:6:o?7:f?6:t||d?5:m?6:8,p=e?f?6:9:c?21:r?i?21:11:o?9:f?11:t?6:d?29:m?34:92,y=c?11.17:r?4.12:o?4.36:18.7,z=-x*Re,Z=!o&&!r&&!t,V=r&&!c,q=Z?.462:V?.397:.381,g=Z?.618:V?.668:.651,S=Z?.771:V?.827:.849,R=(j,D,L,M,U,C,Q)=>{let E=z*(Z&&!n?Te(1,j):j)+Ze*L,N=A(E),te=-k(E),ee=A(D),G=k(D),$=t?0:q,H=t?1:g,ne=t?1:S,ce=($+H*ee)*M,_=ne*G*M;a.push(N*ce+te*_,j,te*ce-N*_);let I=z*(G*((ne-H*H/ne)*ee-$*H/ne))/y,Y=Vt(1-U*U)/Vt(1+I*I);s.push(Y*(ee*N+G*te*H/ne),U||Y*I,Y*(ee*te-G*N*H/ne)),l.push(C,Q,0,L)};if(n)if(i&&r){let j=rt(770417);for(let D=0;D<229;D++){let L=a.length/3,M=D%2,U=j(0,Re),C=j(-1.243,1.243),Q=j(.364,.983),E=j(.018,.071),N=D>=137,te=N?26:31,ee=D%7===1,G=N?j(.037,.134):ee?j(.234,.459):j(.048,.263),$=D%4<2?1:-1,H=N?$>0?.958:.042:j(-.002,.998-G),ne=N?j(.14,.496):j(.111,ee?.351:.518),ce=j(-2.1,2.1),_=j(1.37,2.945)*Re;for(let I=0;I<=te;I++){let Y=I/te,F=k(Y*Ze),B=k(_*Y+U),le=F*(B*E+.034*A(_*1.67*Y+U)),pe=ce+C*(Y*(N?.574:.21)+le),ve=H+(N?$:1)*G*Y+le*.054,Ke=(N?.894:.978)+ne*(N?Y:F)+le,ge=N?.841-.484*Y:.568+.294*F;R(ve,pe,M,Ke,0,Q*ge,k(U)),l[l.length-1]=2+M,I&&b.push(L+I-1,L+I)}}for(let D of[-1,1])for(let L=0;L<15;L++){let M=L*2.39996+D*.491,U=j(.333,.928),C=M+j(-1.461,1.461),Q=j(-2.41,2.415),E=j(.103,.392),N=j(.257,.412),te=.391*j(.459,1.116),ee=j(0,Re);for(let G=0;G<10;G++){let $=a.length/3,H=12,ne=G===0,ce=j(.062,.172),_=j(.352,.995),I=j(0,Re),Y=j(-.985,.875),F=j(.51,.975)*.105,B=j(-.182,.182)+M,le=U+j(-.115,.076),pe=ne?te*1.513:te*j(.738,1.242),ve=j(1.955,3.431)*Re;for(let Ke=0;Ke<=H;Ke++){let ge=Ke/H,Oe=k(ge*Ze),Ce=C+Q*ge,be=ge*(1.75-ge),J=F*Oe*(.571*k(ve*ge+I)+.513*k(25*ge+ee)+.51*A(9*ge+ee)),P=be*E+.153*Oe*k(8*ge+ee)+J,T=D>0?1:0,X=le*A(B)+P*A(Ce)+J+ge*ce*A(I+ge*2),xe=T+D*(ge*(N+pe)-N+.047*Oe*k(8*ge+ee)+J)*.159,de=le*k(B)+P*k(Ce)-J*.834+ge*ce*k(I+ge*2);a.push(X,xe,de),s.push(A(Ce)*ge,D*(1-ge),k(Ce)*ge),l.push(_*(.591+.497*Oe)*(1-.336*ge),Y,0,4),Ke&&b.push($+Ke-1,$+Ke)}}}}else if(!o&&!r){let j=rt(f?314717:i?871647:195277),D=f?d?6:14:d?19:i?126:m?32:108;for(let U=0;U<D;U++){let C=U%2,Q=U<D*.149,E=U>D*(f?.724:.703),N=a.length/3,te=j(0,Re),ee=j(-1.743,1.743),G=E?j(.011,.096):j(.031,.128),$=Q?j(.852,.933):j(.023,.957),H=Q?1-$+(i?.009:.013):E?Te(1-$,j(.058,f?.2197:m?.127:.195)):Te(1-$,j(.041,f?.173:m?.088:.147)),ne=i?E?j(.062,.199):j(.095,.444):E?j(.059,.289):j(.238,f?1.183:m?.866:.944),ce=j(.4,2.7),_=j(m?1.114:2.3,m?2.211:3.8)*Re,I=f?6:i?E?23:16:m?d?4:E?10:6:28;for(let Y=0;Y<=I;Y++){let F=Y/I,B=$+H*F,le=k(F*Ze),pe=G*le*(m?.392:1.149),ve=.938+ne*le+.071*k(F*7+te)+pe*(A(F*_+te)+.38*A(F*_*1.716+te)),Ke=ee+(E?F*.753:le*(.24*A(F*ce*Ze+te)+pe*1.63*A(F*_+te)));R(B,Ke,C,ve,0,.157+le*.825,k(te)),l[l.length-2]=1.194*pe*(k(F*_+te)+.532*k(F*29+te)),Y&&b.push(N+Y-1,N+Y)}}if(i){let U=rt(714886);for(let C=0;C<16;C++){let Q=C*2.39996,E=U(.189,.846),N=Q+U(-1.36,1.36),te=U(-2.56,1.59),ee=U(.164,.509),G=U(.768,1.02)*1.189,$=U(0,Re),H=U(-.728,.584),ne=U(.034,.096),ce=U(9,20);for(let _=0;_<7;_++){let I=a.length/3,Y=13,F=U(0,Re),B=_===0,le=U(.086,.207),pe=Q+U(-.236,.236),ve=E+U(-.096,.163),Ke=U(.086,.247),ge=U(.056,.124),Oe=G*(B?1.322:U(.633,1.171)),Ce=ie(H+U(-.546,.646),-.974,.977),be=U(.447,.914);for(let J=0;J<=Y;J++){let P=J/Y,T=P*(1.827-P),X=k(P*Ze),xe=N+te*P,de=F+P*ce,O=X*(ne*k(P*23+$)+ge*A(de)+.022*A(2*de+F)),se=T*ee+.143*X*k(P*8+$)+O,ue=A(pe)*ve+A(xe)*se+P*le*A(F+P*2.66)+O,oe=k(pe)*ve+k(xe)*se+P*le*k(F+P*2.66)-O*.757;a.push(ue,1,oe),s.push(A(xe)*P,1-P,k(xe)*P),l.push(be*(.762+.376*X-.411*P),Ce,P*(Ke+Oe)-Ke+O,0),J&&b.push(I+J-1,I+J)}}}for(let C=3;C<l.length;C+=4)l[C]+=2}let L=f?2:d?6:i?0:m?11:74,M=m?6:21;for(let U=0;U<L;U++){let C=j(0,Re),Q=j(.041,.89),E=j(.718,1.45),N=A(C)*Q,te=k(C)*Q,ee=C+j(-1.06,1.06),G=j(0,Re),$=j(-2.72,1.95),H=a.length/3,ne=j(1.9,3.23)*Re;for(let ce=0;ce<=M;ce++){let _=ce/M,I=k(_*Ze),Y=_*$+ee,F=I*(.078*k(_*ne+G)+.04*A(_*28+G)),B=_*(.463*E+.268*I)+F;a.push(N+A(Y)*B,1,te+k(Y)*B),s.push(A(Y)*_,1-_,k(Y)*_),l.push((.458+.441*I)*(1-.575*_),k(G),-.167+_*E+I*.392+F,0),ce&&b.push(H+ce-1,H+ce)}}}else{let j=m&&r&&!c,D=c?55:r?21:46;for(let L=0;L<D;L++){let M=L%2,U=L<D*.293,C=L>D*.67,Q=a.length/3,E=Ho(0,Re),N=Ho(-1.738,1.738),te=Ho(.126,C?.421:o?.536:c?.691:.517),ee=U?Ho(.72,.98):Ho(.021,.872),G=U?1-ee+(o?Ho(.033,.102):Ho(.026,.083)):C?Te(1.01-ee,Ho(.169,.359)):Te(r&&!c?1.036-ee:2,Ho(.092,.259)),$=j?4:c?9:r?7:11;for(let H=0;H<=$;H++){let ne=j?_t(H*7/$)/7:H/$,ce=ee+G*ne,_=k(ne*Ze),I=.994+te*_+.058*k(ne*9+E)+.031*k(ne*16+E*.67),Y=N+(C?ne*.348:.332*k(ne*4+E)+.189*k(8.3*ne+E));R(ce,Y,M,I,0,.14+_*.86,k(E)),H&&b.push(Q+H-1,Q+H)}}if(o){let L=rt(372656);for(let M=0;M<30;M++){let U=a.length/3,C=M*2.39996+L(-.53,.53),Q=L(.037,.216),E=L(.226,.519),N=L(0,Re),te=L(.24,.747),ee=L(-.57,.57),G=L(-.8,.59);for(let $=0;$<=7;$++){let H=$/7,ne=k(H*Ze),ce=.051*k(N+12*H),_=Q+(E-Q)*H+ne*ce,I=.874+te*ne+.11*k(N+H*12)+ce,Y=C+ee*H+ne*(.11*A(13*H+N)+ce);a.push(I*A(Y),_,I*k(Y)),s.push(A(Y),.39,k(Y)),l.push(.13+ne*1.014,G,0,0),$&&b.push(U+$-1,U+$)}}}if(o||r){let L=o?72:c?48:22,M=j?3:o?11:c?8:4;for(let U=0;U<L;U++){let C=bn(0,Re),Q=.822*Vt(bn()),E=A(C)*Q,N=k(C)*Q,te=C+bn(-1.38,1.38),ee=r&&U%2?-1:1,G=ee<0?0:1,$=bn(.322,o?.995:1.223),H=bn(-.323,.312),ne=bn(-1.4,1.412),ce=bn(0,Re),_=a.length/3;for(let I=0;I<=M;I++){let Y=j?_t(I*4/M)/4:I/M,F=k(Y*Ze),B=te+ne*Y,le=o?$*Y*.496+H*F+.072*k(9.92*Y+ce)*F:$*Y*.389+H*F+.063*k(12*Y+ce),pe=G+ee*(o?-.016+Y*.211*$+.044*F-.024*Y*Y+.012*k(Y*10.77+ce)*F:c?-.009+Y*.131*$+.026*F-.018*Y*Y:-.047+Y*.159*$+.042*F-.039*Y*Y);a.push(E+A(B)*le,pe,N+k(B)*le),s.push(A(B)*Y,ee*(1-Y),k(B)*Y),l.push((.511+.451*F)*(1-.501*Y),k(ce),0,0),I&&b.push(_+I-1,_+I)}}}}else for(let j=0;j<(t?1:2);j++){let D=a.length/3,L=r?2:0,M=Math.acos(-q/g),U=t?v:v+1;for(let C=-L;C<=p+2;C++){let Q=C<0||C>p,E=ie(C/p),N=V?1-.076*w(.898,1,E)-.047*w(.904,1,1-E):1-.031*w(.89,1,E),te=Q?C===-1||C===p+1?o?.886:r&&!c?.776:.759:.001:N,ee=Q?(C>0?1:-1)*(te>.1?o?.117:c?.082:r?.081:.382:o?.221:c?.128:r?.13:.606)/y:0;for(let G=0;G<U;G++){let $=t?Re*G/v:M*(2*G/v-1);if(R(E+ee,$,j,te,Q?Math.sign(C)*(te>.1?.73:1):0,A($),k($)),C<=p+1&&G<v){let H=D+(C+L)*U+G,ne=D+(C+L)*U+(G+1)%U;z<0?b.push(H,ne,ne+U,H,ne+U,H+U):b.push(H,ne,H+U,H+U,ne,ne+U)}}}}let K=new wo.InstancedBufferGeometry;return K.setAttribute("position",ws(a)),K.setAttribute("normal",ws(s)),K.setAttribute("info",ws(l,4)),K.setIndex(b),K}function ai(){let e=[],t=[],o=[];for(let r=0;r<=6;r++){let i=r===6;for(let c=-1;c<=1;c++){e.push(i?0:c,Te(1,r*.2),i?0:c===0?1:.03),t.push(0,0,i?.59:0,0);let d=3*r+c+1;r<6&&c<1&&o.push(d,d+1,d+3,d+3,d+1,d+4)}}let n=new wo.InstancedBufferGeometry;return n.setAttribute("position",ws(e)),n.setAttribute("info",ws(t,4)),n.setIndex(o),n}var E1=`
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
  vec2 gap=abs(abs(local+vec2(0.,${qt.offset}))-vec2(.283,${qt.radius}));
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
    float height=1.-lift*${Xn};
    vec2 axis=local+vec2(0.,${qt.offset})-sign(local)*vec2(.283,${qt.radius});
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
      float range=length(vec2(abs(side)-.283,abs(along+${qt.offset})-${qt.radius}));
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
    vWool=vec4(turn,t*${si.toFixed(1)},info.w);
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
`,ri=(e={})=>`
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
${Ot}
#if !defined(STRAND) || STRAND>=3
uniform vec2 uFeet;
uniform vec4 uBar;
uniform vec3 uSole[4];
${Mn}
${Ms}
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
`,Q1=ri();function Jn(e,t={},o=!1,n=o){let r=e.uStudio.swatch,i=t.LOOSE?4:t.TIP?3:t.MID?2:t.FAR?1:0,c=o?n?{CAST:1,ARCH:1}:{CAST:1}:{},d=!!t.HAIR,m=!!t.VEIL;return r||(c.STRAND=i,c.HAIR_MODE=String(d),c.VEIL_MODE=String(m)),new wo.ShaderMaterial({uniforms:{...e,uPly:{value:i},uFlyaways:{value:d},uVeil:{value:m}},defines:c,vertexShader:E1,fragmentShader:o?"void main(){gl_FragColor=vec4(1.);}":r?ri(r):Q1,alphaToCoverage:!o&&!d&&!m&&(i!==1||e.uStudio.value===1),blending:d||m?wo.NormalBlending:wo.NoBlending,transparent:d||m,depthWrite:!(d||m)})}import*as ht from"../vendor/three.module.min.js";var Pa=e=>({value:e}),Xa=`
uniform sampler2D uCut,uAge;
uniform vec2 uLawnSize;
uniform vec2 uFeet;
${Ns}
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
${Mn}
${Ms}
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
`,_1=`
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
`,$1=`
varying vec3 vP;
uniform vec4 uSatin,uDent;
uniform sampler2D uWeft,uDown;
${Ot}
${Xa}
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
`;function ec(e,t){let o=rt(642),n=[],r=0,i=t?5:4,c=t?46:43,d=t?11:8,m=[],f=[],h=[],u=(v,p,y,z,Z,V,q,g,S,R,K)=>{let j=m.length/3,D=r++%i===0?f:n;for(let L=0;L<=R;L++){let M=L/R,U=k(M*Math.PI),C=M*g*(t?1:1.16)+q,Q=z*(t?1:.79)*(M-.5)+U*Z*(t?.603:.779)*k(C),E=t?Z*(A(C)-.5):Z*(.882*(A(C)-.5)+U*.238*k(3.7*C));m.push(v+Q*A(y)-E*k(y),-4e-4+V*(U+.16*k(C))+83e-5*M,p+Q*k(y)+E*A(y)),h.push(S+K*U*(t?1:.981)+.089*k(M*16.35+q)),L&&D.push(j+L-1,j+L)}};for(let v=0;v<c;v++){let p=o(-.089,.089),y=o(-.089,.089),z=o(-.693,.693)+(v%3?0:o(-1.76,1.76)),Z=v<9?2:1;for(let V=0;V<Z;V++){let q=r%i===0,g=o(-.243,.314)+(q?.184:.052)-(t?0:.017),S=o(.0041,.0113)*(q?1.262:1)*(t?1:1.113),R=z+o(-.225,.225);u(p+o(-.005,.005),y+o(-.006,.006),R,q?o(.022,.057):o(.018,.043),o(.0018,.0073),S,o(0,Re),o(4.812,8.9),g,d,o(.096,.233))}}let a=new ht.Float32BufferAttribute(m,3),s=new ht.Float32BufferAttribute(h,1),l=new ht.ShaderMaterial({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      ${Xa}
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
      ${Ot}
      ${Xa}
      void main(){
        float castShadow=contact(vWorld,vec3(0.,1.,0.));
        float level=uStudio>.5?.486:.5046;
        vec3 curl=vDye*(.876+.589*castShadow);
        if(uStudio<.5)curl=vDye*(.876+.436*castShadow)+vec3(1.,.886,.491)*.084*castShadow;
        gl_FragColor=vec4(curl*(1.-.199*uDusk)*(1.-compression(vWorld.xz)),level*opacity);
      }
    `}),b=new ht.Group,x=[f,n].map((v,p)=>{let y=new ht.InstancedBufferGeometry,z=new ht.InstancedBufferAttribute(new Float32Array(1600*4),4),Z=new ht.InstancedBufferAttribute(new Float32Array(1600),1);z.setUsage(ht.DynamicDrawUsage),Z.setUsage(ht.DynamicDrawUsage),y.setAttribute("position",a),y.setAttribute("shade",s),y.setIndex(v),y.instanceCount=0,y.setAttribute("tuft",z),y.setAttribute("reach",Z);let V=new ht.LineSegments(y,l);return V.frustumCulled=!1,V.renderOrder=1,b.add(V),{geo:y,batch:z,gain:Z,object:V,full:t?p?1.081:2.072:p?1.31:2.18,fall:t?p?2.39:3.869:p?2.87:3.913}});return{mesh:b,layers:x}}function ii(e,t,o,n=!1){let r=n?2:no,i=n?2:Yt,c=t.cols*t.rows,d=new Float32Array(c).fill(-200),m=new Float32Array(c),f=new Uint8Array(c*4),h=new Uint16Array(c),u=0,a=te=>{let ee=new ht.DataTexture(te,t.cols,t.rows,ht.RGBAFormat);return ee.magFilter=ee.minFilter=ht.LinearFilter,ee.needsUpdate=!0,ee},s=a(t.mask),l=a(f);Object.assign(o,{uCut:Pa(s),uAge:Pa(l),uLawnSize:Pa(new ht.Vector2(.04*t.cols,.04*t.rows))});let b=new ht.PlaneGeometry(r,i,_t(r*19),_t(i*19));b.rotateX(-Math.PI/2);let x=rt(5492),v=b.attributes.position;for(let te=0;te<v.count;te++)v.setY(te,x(-98e-5,.00113));let p=new ht.Mesh(b,new ht.ShaderMaterial({uniforms:o,vertexShader:_1,fragmentShader:$1}));p.renderOrder=9;let{mesh:y,layers:z}=ec(o,n),Z=new ht.Group;Z.add(p,y),e.scene.add(Z);let V=[];for(let te=-r*.5+.09;te<r*.5;te+=.18)for(let ee=-i*.5+.09;ee<i*.5;ee+=.18){let G=x(-.432,.432)+(x()>.5?0:Math.PI)-(n?.586:x()>.41?1.942:1.291);V.push(n?[te,ee,A(G),k(G)]:[te+x(-.032,.032),ee+x(-.028,.028),A(G),k(G)])}let q=new Float32Array(c),g=new Uint32Array(c),S=0,R=-1;function K(te,ee,G,$){if($<.001)return;let H=(te+Ht)*25-.5,ne=(ee+Ft)*25-.5,ce=25*G,_=Te(t.cols-1,Be(H+ce)),I=Te(t.rows-1,Be(ne+ce));for(let Y=me(0,Math.ceil(ne-ce));Y<=I;Y++){let F=(Y-ne)*(Y-ne);for(let B=me(0,Math.ceil(H-ce));B<=_;B++){let le=Y*t.cols+B;if(!t.mask[le*4])continue;let pe=$*(1-w(.083,1,((B-H)*(B-H)+F)/(ce*ce)));pe<=q[le]||(q[le]||(g[S++]=le),q[le]=pe)}}}function j(te){if(n||te<=R)return;let ee=te-R;R=te;let G=Math.exp(-ee*6.873),$=0,H=!1;for(let _=0;_<u;_++){let I=h[_],Y=_t(255*w(0,.08,te-d[I]));Y!==f[I*4+3]&&(f[I*4+3]=Y,H=!0),Y<255&&(h[$++]=I)}u=$,$=0;for(let _=0;_<S;_++){let I=g[_],Y=q[I]*G;Y<=.012?(q[I]=0,f[I*4+2]=0,H=!0):(q[I]=Y,g[$++]=I)}S=$;let ne=o.uBar.value;for(let _ of[-1,1])for(let I of[-qt.back,qt.front])K(ne.x+I*ne.z+.283*_*ne.w,ne.y+I*ne.w-.283*_*ne.z,.069,.786);let ce=o.uSole.value;for(let _=0;_<4;_+=2){let I=ce[_],Y=ce[_+1];for(let F=0;F<4;F++){let B=F/3,le=I.y+(Y.y-I.y)*B;K(I.x+(Y.x-I.x)*B,I.z+(Y.z-I.z)*B,.122,1-w(.004,.039,le))}}for(let _=0;_<S;_++){let I=g[_],Y=I*4+2,F=_t(q[I]*255);F!==f[Y]&&(f[Y]=F,H=!0)}H&&(l.needsUpdate=!0)}let D=new Uint8Array(c),L=new Uint16Array(c),M=[],U=0;n||(t.onLay=te=>{D[te]||(D[te]=1,L[U++]=te)});function C(te,ee,G=!1){let $=!1,H=[];for(let ce=0;ce<(n?c:U);ce++){let _=n?ce:L[ce],I=4*_;if(D[_]=0,!t.mask[I])continue;let Y=t.mask[I+2]-127.5,F=t.mask[I+3]-127.5,B=(Math.abs(Y)>Math.abs(F)?Y:F)<0?255:0;if(d[_]<-160)d[_]=te,n||(h[u++]=_),ee&&ee(_);else if(f[I+1]===B)continue;m[_]=te,f[I+1]=B,n&&(f[I+3]=255),H.push(_),$=!0}U=0,H.length&&M.push({lit:H,at:m[H[0]],last:-1,finishing:G});let ne=0;for(let ce of M){let _=ce.finishing?.296:10,I=(1-w(0,_,te-ce.at))*(ce.finishing?.78:1),Y=_t(255*I*(.136+.864*I));if(Y!==ce.last){for(let F of ce.lit)m[F]===ce.at&&(f[4*F]=Y);ce.last=Y,$=!0}te-ce.at<_+.1&&(M[ne++]=ce)}M.length=ne,$&&(l.needsUpdate=!0,s.needsUpdate=!0)}function Q(){U=0,D.fill(0),M.length=0,u=0,d.fill(-200),m.fill(0),f.fill(0),q.fill(0),R=-1,S=0,l.needsUpdate=s.needsUpdate=!0}let E=new ht.Vector3;function N(te,ee){let G=te.position,$=n?2.72:ie((e.scale||802)/896,.673,1.39),H=1/($*$),ne=G.y*G.y*.33;for(let ce of z)ce.geo.instanceCount=0;for(let[ce,_,I,Y]of V){let F=((ce-G.x)**2+(_-G.z)**2+ne)*H;if(F>19.697||!t.isCut(ce,_))continue;E.set(ce,0,_);let B=!0;for(let pe of ee.planes)if(pe.distanceToPoint(E)<-.19){B=!1;break}if(!B)continue;let le=Math.sqrt(F);for(let{geo:pe,batch:ve,gain:Ke,full:ge,fall:Oe}of z){if(le>=Oe)continue;let Ce=pe.instanceCount++;ve.setXYZW(Ce,ce,_,I,Y),Ke.setX(Ce,1-w(ge,Oe,le))}}for(let{geo:ce,batch:_,gain:I,object:Y}of z){let F=ce.instanceCount;Y.visible=F>0,F&&(_.clearUpdateRanges(),_.addUpdateRange(0,F*4),_.needsUpdate=!0,I.clearUpdateRanges(),I.addUpdateRange(0,F),I.needsUpdate=!0)}}return{group:Z,surface:p,mesh:y,reset:Q,refresh:C,wisps:N,times:d,pressure:j}}import*as lt from"../vendor/three.module.min.js";import{Vector3 as ci}from"../vendor/three.module.min.js";function li(){let e,t,o,n,r,i,c,d,m,f,h,u,a,s,l,b,x=new Float64Array(4),v,p,y,z,Z,V,q=!1;function g(){o=void 0,q=!1}function S(F,B,le,pe=0){b=.036*pe,n=F.x-e,r=F.z-t,i=Ae(B-o),e=F.x,t=F.z,o=B,le>0&&n*n+r*r<.06&&qe(i)<.5||(n=r=i=0);let ve=le>0?1/le:0;h=n*ve,u=r*ve,a=i*ve}function R(F){let B=o+i*(F-1);if(m=k(B),f=A(B),c=e+n*(F-1),d=t+r*(F-1),s=h*f-u*m,l=h*m+u*f,q=As(c,d,m,f,x),q){let{heave:le,rake:pe,bank:ve}=Is(x);Z=le,p=k(pe),v=A(pe),z=k(ve),y=A(ve),V=le+.106*(v*y-1)+.242*p}}let K,j,D,L,M,U,C;function Q(F,B,le,pe,ve,Ke,ge=0,Oe=0){F>=K||(K=F,j=B,D=le,L=pe,M=s+a*Ke,U=ge,C=l-a*ve+Oe)}function E(F,B,le,pe,ve,Ke,ge,Oe,Ce,be=0){let J=qe(qe(F)-be)-pe,P=qe(B-Oe)-ve,T=qe(le-Ce)-Ke,X=me(J,P,T);if(X>=K)return;let xe=(F<0?-1:1)*(qe(F)<be?-1:1),de=B<Oe?-1:1,O=le<Ce?-1:1,se=me(J+ge,0),ue=me(P+ge,0),oe=me(T+ge,0);if(se*ue+ue*oe+oe*se>0){let W=Vt(se*se+ue*ue+oe*oe);Q(W-ge,xe*se/W,de*ue/W,O*oe/W,F,le)}else Q(X,X===J?xe:0,X===P?de:0,X===T?O:0,F,le)}function N(F,B,le,pe,ve,Ke){let ge=me(pe-B,B-ve),Oe=Vt(F*F+le*le),Ce=Oe-Ke,be=me(ge,Ce);if(be>=K)return;let J=Oe>1e-5?1/Oe:1,P=B*2<pe+ve?-1:1,T=me(0,Ce+.008),X=me(0,ge+.008);if(T*X>0){let xe=Vt(T*T+X*X);Q(xe-.008,T*F*J/xe,X*P/xe,T*le*J/xe,F,le)}else be===ge?Q(be,0,P,0,F,le):Q(be,F*J,0,le*J,F,le)}function te(F,B,le){let pe=qe(F),ve=pe-Te(.202,pe),Ke=B-.7,ge=le+.72,Oe=pe>.106?.054:.03,Ce=Vt(ve*ve+Ke*Ke+ge*ge);Ce-Oe<K&&Ce>0&&Q(Ce-Oe,Math.sign(F)*ve/Ce,Ke/Ce,ge/Ce,F,le);let be=Te(1,me(0,((B-.25)*.444-(le+.235)*.477)/.424665));ve=pe-(.221+.01*k(3.142*be)-.006*be),Ke=B-.25-.444*be,ge=le+.235+.477*be,Ce=Vt(ve*ve+Ke*Ke+ge*ge),Ce>0&&Q(Ce-.023,Math.sign(F)*ve/Ce,Ke/Ce,ge/Ce,F,le)}function ee(F,B,le){if(!(B>.511)){if(le<-.123&&le>-.383&&B>.115&&B<.363&&qe(F)>.129&&(E(F,B,le,.033,.067,.047,.017,.238,-.236,.219),E(F,B,le,.021,.032,.031,.017,.269,-.242,.251)),B>.169&&(N(F,B,le,.21,.437,.186),B>.386&&N(F,B,le,.413,.476,.089)),le<-.244&&B<.453){if(B>.324&&qe(F)<.114){let pe=qe(F)-.012,ve=me(0,B-.354),Ke=le+.432,ge=Vt(pe*pe+ve*ve),Oe=ge>1e-5?.052/ge:0,Ce=(pe>0?pe*(1-Oe):0)*Math.sign(F),be=pe>0?ve*(1-Oe):ve-.052,J=Vt(Ce*Ce+be*be+Ke*Ke);J>1e-5&&Q(J-.016,Ce/J,be/J,Ke/J,F,le)}if(B>.249&&E(F,B,le,.203,.046,.122,.026,.318,-.45),B<.339){let pe=(B-.184)*7.96;E(F,B,le,.2+b*me(0,1-pe*pe),.129,.123,.026,.184,-.448)}}B>.287||E(F,B,le,.28,.086,.33,.024,.139,0)}}function G(F,B,le){if(B>.207&&B<.863&&le<-.176&&le>-.823){let ae=q?V*(1+.692*(le+.242))+.312*F*z:0;te(F,B-ae,le)}if(B>.756&&le<-.426&&E(F,B,le,.329,.301,.293,.212,1.155,-.903),le<-.63){E(F,B,le,.209,.478,.194,.059,.501,-1),B>.423&&E(F,B,le,.251,.184,.189,.082,.746,-.884);return}if(q){let ae=B-.163-Z,he=v*ae+p*le,re=K;if(ee(y*F+z*he,.163-z*F+y*he,v*le-p*ae),K<re){let ze=y*j-z*D,Se=z*j+y*D;j=ze,D=v*Se-p*L,L=p*Se+v*L,M=s+a*le,C=l-a*F}}else ee(F,B,le);if(B>.287)return;let pe=F<0?-1:1,ve=le<0?-1:1,Ke=q?x[(pe<0?0:2)+(ve<0?0:1)]:0,ge=1-Xn*Ke,Oe=F-.283*pe,Ce=(B-Ke)/ge-.12,be=le-(ve>0?qt.front:-qt.back),J=qe(Oe)-.056;if(J>=K)return;let P=Vt(Ce*Ce+be*be),T=Ke?Vt(Ce*Ce/(ge*ge)+be*be):P,X=(P-.122)*(T>1e-5?P/T:1);if(X>=K)return;let xe=(l-a*.283*pe)/.12,de=me(J+.004,0),O=me(X+.004,0),se=Oe<0?-1:1,ue=T>1e-5?1/T:1,oe=Ce*ue/ge,W=-xe*be*ge;if(de*O>0){let ae=Vt(de*de+O*O);Q(ae-.004,se*de/ae,oe*O/ae,be*ue*O/ae,F,le,W,xe*Ce)}else J>X?Q(J,se,0,0,F,le,W,xe*Ce):Q(X,0,oe,be*ue,F,le,W,xe*Ce)}function $(F,B,le){return K=.042,G((F-c)*f-(le-d)*m,B,(F-c)*m+(le-d)*f),K>=.042}let H=new ci,ne=new ci,ce=[1,.944548,.784343,.537152,.230389,-.101924];function _(F,B){let{p:le,v:pe,radius:ve,q:Ke,dye:ge}=F,Oe=le.x-c,Ce=le.z-d;if(le.y>1.55||le.y<.033||Oe*Oe+Ce*Ce>1.82)return;let be=Oe*f-Ce*m,J=Oe*m+Ce*f;if(F.puff>0){if(F.puff<.218||le.y>.42){let W=1.897*Math.sign(be);pe.x+=(h+W*f-pe.x)*Te(1,B*21.28),pe.z+=(u-W*m-pe.z)*Te(1,B*21.28)}F.puff-=B}if(qe(be)>.449||J>.465||J<-1.298||J>-.139&&le.y>.559)return;H.set(0,1,0).applyQuaternion(Ke).multiplyScalar(2.21*ve*ge.z),ne.set(1,0,0).applyQuaternion(Ke).multiplyScalar((.033+.814*ge.w)*ve);let P=H.x*f-H.z*m,T=H.x*m+H.z*f,X=ne.x*f-ne.z*m,xe=ne.x*m+ne.z*f,de=ge.w>1.736||ge.z>1.47,O=de?5:2,se=(de?1.312:1.222)*ve,ue=B*4.78,oe=!1;for(let W=0;W<6;W++){K=se;for(let Ve=-O;Ve<=O;Ve++){let We=Ve*(de?.213:.542),Le=de?ce[qe(Ve)]:Ve===0?1:Ve%2?.658952:-.131564;G(be+P*We+X*Le,le.y+H.y*We+ne.y*Le,J+T*We+xe*Le)}if(K>=se)break;oe=!0;let ae=Te(se-K+13e-5,ue);be+=j*ae,le.y+=D*ae,J+=L*ae,le.x=c+be*f+J*m,le.z=d-be*m+J*f;let he=pe.x*f-pe.z*m-M,re=pe.x*m+pe.z*f-C,ze=pe.y-U,Se=j*he+D*ze+L*re;if(Se<0){let Ve=Te(.234,-.224*Se),We=-(1.247-Ve)*Se,Le=D>.69?Te(.165,B*4.6):0,Me=j*We-he*Ve+(be<0?-Le:Le),Fe=L*We-re*Ve+(J<0?-.53:.53)*Le;pe.x+=Me*f+Fe*m,pe.z+=-Me*m+Fe*f,pe.y+=D*We-ze*Ve,F.omega*=1-Te(.461,.247*-Se)}if(ue-=ae,ue<=0)break}if(!oe||le.y<.162||le.y>.506){F.hum=me(0,F.hum-.36*B);return}if(F.hum+=B,F.hum>.127+.128*ge.w){let W=J<-.137&&J>-.371&&le.y<.353&&qe(be)<.209;W&&(F.puff=.327);let ae=(be<0?-1:1)*(W?-.063:1.029+.457*ge.z),he=W?.044:J<-.258?.496:J<0?-.519:.618;pe.x=h+ae*f+he*m,pe.z=u-ae*m+he*f,pe.y=(W?1.523:1.134)+.318*ge.y,F.omega=16*(F.axis.x<0?-1:1),F.hum=0}}function I(F,B,le){let{p:pe,v:ve,radius:Ke,q:ge,dye:Oe}=F;if(!B||pe.y<.092||pe.y>.614)return;let Ce=!1;for(let be=0;be<2;be++){let J=B[be].pins;if(!J)continue;let P=J[2],T=pe.x-P.x,X=pe.z-P.z;if(T*T+X*X>.493*.493)continue;Ce||(H.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*Ke*Oe.z),ne.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Oe.w)*Ke),Ce=!0);let xe=1.344*Ke;K=xe;for(let ue=1;ue<J.length;ue++){let oe=J[ue-1],W=J[ue],ae=W.x-oe.x,he=W.z-oe.z,re=W.y-oe.y,ze=1/me(1e-4,ae*ae+he*he+re*re);for(let Se=-5;Se<=5;Se++){let Ve=.213*Se,We=ce[qe(Se)],Le=pe.x-oe.x+H.x*Ve+ne.x*We,Me=pe.y-oe.y+H.y*Ve+ne.y*We,Fe=pe.z-oe.z+H.z*Ve+ne.z*We,ye=Te(1,me(0,(Le*ae+Me*re+Fe*he)*ze)),ke=Le-ae*ye,Xe=Me-re*ye,Je=Fe-he*ye,De=oe.r+(W.r-oe.r)*ye,Ie=ke*ke+Xe*Xe+Je*Je;if(Ie>=(De+K)*(De+K)||Ie<1e-10)continue;let nt=Vt(Ie);ue===1&&Me<-.058||(K=nt-De,j=ke/nt,D=Xe/nt,L=Je/nt,M=oe.vx+(W.vx-oe.vx)*ye,U=oe.vy+(W.vy-oe.vy)*ye,C=oe.vz+(W.vz-oe.vz)*ye)}}if(K>=xe)continue;let de=Te(le*4.29,xe-K+19e-5);pe.x+=de*j,pe.y+=de*D,pe.z+=de*L;let O=(ve.x-M)*j+(ve.y-U)*D+(ve.z-C)*L;if(O>=0)continue;let se=Te(3.261,-1.154*O);ve.x+=se*j,ve.y+=se*D,ve.z+=se*L,F.omega*=.813}}function Y(F,B,le){let{p:pe,v:ve,radius:Ke,q:ge,dye:Oe}=F;if(I(F,B,le),!(!B||pe.y<.057||pe.y>.373))for(let Ce=0;Ce<2;Ce++){let be=B[Ce].shoe,J=pe.x-be.left,P=pe.z-be.front,T=pe.y-be.up;if(J*J+P*P>.063||qe(T)>.221)continue;H.set(0,1,0).applyQuaternion(ge).multiplyScalar(2.21*Ke*Oe.z),ne.set(1,0,0).applyQuaternion(ge).multiplyScalar((.033+.814*Oe.w)*Ke);let X=Ke*1.438;K=X;for(let ae=-2;ae<=2;ae++){let he=ae*.54,re=ae===0?1:ae%2?.659:-.126,ze=J+H.x*he+ne.x*re,Se=P+H.z*he+ne.z*re,Ve=T+H.y*he+ne.y*re,We=ze*be.a+Se*be.b;E(ze*be.b-Se*be.a,Ve*be.v+We*be.u,We*be.v-Ve*be.u,.143,.096,.173,.061,.002,0)}if(K>=X)continue;let xe=D*be.u+L*be.v,de=D*be.v-L*be.u,O=j*be.b+xe*be.a,se=-j*be.a+xe*be.b,ue=Te(le*5.67,X-K+1e-4);pe.x+=ue*O,pe.y+=ue*de,pe.z+=ue*se;let oe=(ve.x-be.vx)*O+(ve.y-be.vy)*de+(ve.z-be.vz)*se;if(oe>=0)continue;let W=Te(3.571,-1.149*oe);ve.x+=W*O,ve.y+=W*de,ve.z+=W*se,F.omega*=.786}}return{begin:S,reset:g,at:R,clear:$,bump:_,instep:Y,get x(){return c},get z(){return d},get a(){return m},get b(){return f}}}import{Vector3 as gn,Quaternion as _s}from"../vendor/three.module.min.js";var qs=104,Fa=13,Nt=10,$s=(e,t)=>Be(e*Fa+52)+qs*Be(t*Fa+52);function ui(e,t,o,n){let r=new Int32Array(qs*qs).fill(-1),i=e.length*Nt,c=new Int32Array(i),d=new Float32Array(i),m=new Float32Array(i),f=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i),a=new Float32Array(i),s=new Float32Array(i),l=new Float32Array(i),b=new Float32Array(i),x=new Float32Array(e.length),v=0;for(let O of e){let{dx:se,dz:ue,h:oe,roll:W}=O,ae=ie(O.flop/oe,0,.546),he=(O.c*12.34+O.k*3.61)%1,re=(O.k-.5)*.758+(he-.5)*.391,ze=He(se,ue),Se=1/me(1e-4,ze*Math.sqrt(1+re*re)),Ve=(se-ue*re)*Se,We=(ue+se*re)*Se,Le=w(.178,.463,ae),Me=ie(.216+.705*ae+.131*(O.k-.5),.194,.587),Fe=Le*(.094+.063*he+.039*O.k),ye=Te(1,O.flop/.04),ke=(.699+4.033*ae+.563*Le)*(.403+.597*ye)/(Me-Fe),Xe=1.057+.166*Le,Je=oe*Xe,De=.851-.313*ae,Ie=ie((se*Ve+ue*We)*De,-.585*Je,.569*Je),nt=Te(1,1-Me+st(Je,Ie)/ke),it=O.w/me(.036,ze),pt=A(W)*.0067,Ee=k(W)*.0067;x[v/Nt]=3.6*O.x+3.1*O.z+.22*W;for(let ut=0;ut<Nt;ut++){let Ne=Te(1,nt+.146)-(Nt-ut-1)*.062,Pe=me(0,Ne-1+Fe),Ge=me(0,Ne-1+Me-Pe),et=ke*Ge,$e=Ne-Ge+k(et)/ke+Pe*(A(et)-1),ft=(1-A(et))/ke+Pe*k(et),mt=3.54*Ne*(1-Ne)*it,dt=Ne*(2-Ne)*k(9.25*Ne+W),kt=ye*$e*De+(1-ye)*Ne;d[v]=O.x+kt*se+Je*ft*ye*Ve-mt*ue+dt*pt,m[v]=(Je*$e-Ie*ft)*ye+oe*Ne*(1-ye)-.008,f[v]=O.z+kt*ue+Je*ft*ye*We+mt*se+dt*Ee,h[v]=kt,a[v]=$e*Xe*ye+Ne*(1-ye),s[v]=ft*Xe*ye,u[v]=ft*De*ye,l[v]=(.838-.127*w(.723,1,Ne))*O.r;let Zt=w(.584+.157*he,1,Ne),Dt=O.r*(.773+.077*he)*.715*(1-.056*Ne)*(1-Zt*(.154+.061*O.k));b[v]=1.017*Dt*(1+.064*k(23*Ne+O.roll*1.8)+.023*k(38*Ne+O.k*19))+9e-5;let Qt=$s(d[v],f[v]);c[v]=r[Qt],r[Qt]=v++}}let p=new Int32Array(r.length).fill(-1),y=new Int32Array(i),z=new Float32Array(r.length).fill(1),Z=new Float32Array(r.length).fill(-1);for(let O=0;O<i;O++){if(O%Nt<Nt-6)continue;let se=$s(d[O],f[O]);y[O]=p[se],p[se]=O,m[O]<z[se]&&(z[se]=m[O]),m[O]>Z[se]&&(Z[se]=m[O])}let V=new Int32Array(e.length),q=1,g=new gn;function S(O,se,ue){let oe=ue.wake,W=k(x[se]+(n.reduced?0:n.clock*1.18)),ae=.009*W+(ue.pushX||0)+(oe?oe.x:0)+(ue.freeX||0),he=.006*W+(ue.pushZ||0)+(oe?oe.z:0)+(ue.freeZ||0),re=(oe?oe.y:0)+ue.h*(ue.press||0);if(g.x=d[O]+h[O]*ae,g.y=m[O]-a[O]*re,g.z=f[O]+h[O]*he,re||u[O]>1e-4){let ze=(ue.k-.5)*.758+((ue.c*12.34+ue.k*3.61)%1-.5)*.391,Se=ue.dx-ue.dz*ze,Ve=ue.dz+ue.dx*ze,We=1/me(1e-4,He(Se,Ve));g.x-=re*s[O]*Se*We,g.z-=re*s[O]*Ve*We,g.y-=u[O]*(ae*Se+he*Ve)*We}return g}let R=0,K=1,j=10,D=10,L=new Set,M=new Uint8Array(e.length);function U(O,se,ue=!1){if(!ue&&M[O]||se.cut<=n.clock||se.press>.026)return!1;let oe=se.wake;if(oe&&(oe.foot>.019||oe.x*oe.x+oe.z*oe.z>.00129))return!1;let W=se.x-j,ae=se.z-D;if(W*W+ae*ae<3.3){let re=W*K-ae*R,ze=W*R+ae*K,Se=ze-ie(ze,-.581,.289),We=.484+.274*(1-w(.096,.459,ze))+(ue?0:.053);if(re*re+Se*Se<We*We||re*re+(ze+1)*(ze+1)<.438)return!1;let Le=se.dx+(se.freeX||0),Me=se.dz+(se.freeZ||0),Fe=re+.86*(Le*K-Me*R),ye=ze+.86*(Le*R+Me*K),ke=ye-ie(ye,-.613,.278);if(Fe*Fe+ke*ke<We*We||Fe*Fe+(ye+1)*(ye+1)<.383)return!1}let he=o.uPaw.value;if(he.z>.02){if((he.x-se.x)**2+(he.y-se.z)**2<.143)return!1;let re=o.uMuzzle.value,ze=o.uBrush.value[1];if(re.y<.49&&(re.x-se.x-se.dx*.47)**2+(re.z-se.z-se.dz*.47)**2<.22||ze.y<.49&&(ze.x-se.x-se.dx*.71)**2+(ze.z-se.z-se.dz*.71)**2<.026)return!1}for(let re of o.uHill.value)if(re.z>.021&&(re.x-se.x)**2+(re.y-se.z)**2<.107)return!1;return!0}let C=new _s,Q=7,E=new Float64Array(Q*3),N=new Float64Array(Q*3),te=Float64Array.from({length:Q},(O,se)=>k(se*3.14159265/(Q-1)));function ee(O,se,ue,oe){$.set(0,1,0).applyQuaternion(ue).multiplyScalar(2.21*O.radius*O.dye.z),H.set(1,0,0).applyQuaternion(ue).multiplyScalar((.033+.814*O.dye.w)*O.radius);for(let W=0,ae=0;W<Q;W++){let he=2*W/(Q-1)-1,re=te[W];oe[ae++]=se.x+$.x*he+H.x*re,oe[ae++]=se.y+$.y*he+H.y*re,oe[ae++]=se.z+$.z*he+H.z*re}}function G(O,se){let{p:ue,v:oe,radius:W}=O;if(ue.y>.508||se.y<.097||oe.y>0||n.clock<O.clear||O.dye.x<0||qe(ue.x)>3.612||qe(ue.z)>3.75)return!1;let ae=$s(ue.x,ue.z);ee(O,se,O.from,E),ee(O,ue,O.q,N);for(let Xe=0;Xe<N.length;Xe++)N[Xe]-=E[Xe];let he=-1,re=1,ze=0,Se=W*(2.21*O.dye.z+1),Ve=Se>.046?2:1,We=ue.y-Se-.041,Le=se.y+Se+.038,Me=(Se+.051)**2;for(let Xe=-Ve;Xe<=Ve;Xe++)for(let Je=-Ve;Je<=Ve;Je++){let De=ae+Xe*qs+Je;if(!(Z[De]<We||z[De]>Le))for(let Ie=p[De];Ie>=0;Ie=y[Ie]){if(m[Ie]<We||m[Ie]>Le)continue;let nt=Ie/Nt|0,it=e[nt];if(M[nt]||V[nt]===-q)continue;if(V[nt]!==q){if(!U(nt,it)){V[nt]=-q;continue}V[nt]=q}let pt=S(Ie,nt,it),Ee=l[Ie]+W,ut=pt.x-ue.x,Ne=pt.z-ue.z;if(!(ut*ut+Ne*Ne>Me))for(let Pe=0;Pe<N.length;Pe+=3){let Ge=E[Pe+1]-pt.y,et=N[Pe+1];if(Ge+et>Ee||Ge<0||et>=0)continue;let $e=E[Pe]-pt.x,ft=E[Pe+2]-pt.z,mt=N[Pe],dt=N[Pe+2],kt=$e*mt+Ge*et+ft*dt,Zt=$e*$e+Ge*Ge+ft*ft-Ee*Ee;if(kt>=0||Zt<-.218*Ee*Ee)continue;let Dt=kt*kt-Zt*(mt*mt+et*et+dt*dt);if(Dt<=0)continue;let Qt=me(0,Zt/(Math.sqrt(Dt)-kt));Qt>=re||Ge+Qt*et<.41*Ee||(he=Ie,re=Qt,ze=Pe/(Q-1)*2/3-1)}}}if(he<0)return!1;O.loop=he,O.startT=ze;let Fe=Be(he/Nt),ye=e[Fe];if(C.copy(O.from).slerp(O.q,re),O.bed.copy(se).lerp(ue,re).sub(S(he,Fe,ye)),T(O,C,O.bed.x,O.bed.z)>O.bed.y+.0046)return O.loop=-1,!1;ue.lerp(se,1-re),O.q.copy(C),M[Fe]=1,ye.perch=O,ye.recorded=!1;let ke=ie(W*143,.587,1.361);return t?.pluck(ye,.13*oe.x*ke,.13*oe.z*ke),O.elapsed=0,O.from.copy(O.q),O.hit=3,O.v.set(0,0,0),L.add(O),!0}let $=new gn,H=new gn,ne=new gn,ce=new _s,_=new _s,I=new gn(0,1,0),Y=new _s,F=[-.274,.274,-.548,.548,-.822,.822,-1.096,1.096,-1.37,1.37,-1.644,1.644],B=[0,-.381,.381,-.589,.589],le=Float64Array.from({length:15},(O,se)=>A((se-7)/7*1.57079633)),pe=new Float64Array(45),ve=[];function Ke(O){let se=O.loop,ue=Be(se/Nt),oe=e[ue],W=S(se,ue,oe),ae=W.x,he=W.y,re=W.z,ze=$s(ae,re);ve.length=0;let Se=O.radius*(2.21*O.dye.z*1.54+.875+.596*O.dye.w)+.053,Ve=Te(3,1+Be(Fa*Se));for(let We=-Ve;We<=Ve;We++)for(let Le=-Ve;Le<=Ve;Le++)for(let Me=r[ze+We*qs+Le];Me>=0;Me=c[Me]){let Fe=Be(Me/Nt);if(Fe===ue||qe(m[Me]-he)>.151)continue;let ye=e[Fe];if(ye.cut<=n.clock)continue;let ke=S(Me,Fe,ye),Xe=ke.x-ae,Je=ke.z-re;Xe*Xe+Je*Je<Se*Se&&ve.push(Xe,ke.y-he,Je,b[Me])}}function ge(O){let se=.0105,ue=O.seat;for(let oe=0;oe<=14;oe++){let W=(oe-7)/7;ne.copy(ue).addScaledVector($,W).addScaledVector(H,le[oe]),pe[oe*3]=ne.x,pe[oe*3+1]=ne.y,pe[oe*3+2]=ne.z}for(let oe=0;oe<ve.length;oe+=4){let W=ve[oe+3]+O.radius;if(!(qe(ve[oe+1]-ue.y)>W+.016))for(let ae=0;ae<pe.length;ae+=3){let he=ve[oe+1]-pe[ae+1],re=ve[oe]-pe[ae],ze=ve[oe+2]-pe[ae+2],Se=re*re+he*he+ze*ze;Se<(W+se)*(W+se)&&(se=Math.sqrt(Se)-W)}}return se}function Oe(O){Ke(O),Ce(O);let se=ge(O);if(se>.006)return;ce.copy(O.end),_.copy(ce);let ue=0;for(let oe of B){for(let W of F){O.end.copy(ce).premultiply(Y.setFromAxisAngle(I,W)),Ce(O,oe);let he=ge(O)-.00187*(qe(W)+2.22*qe(oe));if(he>se&&(se=he,ue=oe,_.copy(O.end)),se>.006)break}if(se>.006)break}O.end.copy(_),Ce(O,ue)}function Ce(O,se=0){H.set(1,0,0).applyQuaternion(O.end).multiplyScalar((.033+.814*O.dye.w)*O.radius);let ue=Te(.559,.0102/me(1e-5,He(O.bed.x,O.bed.z))),oe=ie(O.startT*.427+se,-1,1);$.set(0,1,0).applyQuaternion(O.end).multiplyScalar(2.21*O.radius*O.dye.z);let W=A(1.57079633*oe);O.seat.set(O.bed.x*ue-H.x*W-$.x*oe,0,O.bed.z*ue-H.z*W-$.z*oe),O.lodged=O.lodged||new gn,O.lodged.copy(H).multiplyScalar(W).addScaledVector($,oe),O.seat.y=T(O,O.end,O.seat.x,O.seat.z,!0),O.anchor=O.anchor||new gn,O.anchor.set((.033+.814*O.dye.w)*A(O.startT*1.57079633)*O.radius,2.21*O.radius*O.dye.z*O.startT,0).applyQuaternion(O.from),O.endT=oe,O.span=.212+Te(.121,.891*O.seat.distanceTo(O.bed))}let be=new Float64Array(Nt),J=new Float64Array(Nt),P=new Float64Array(Nt);function T(O,se,ue,oe,W=!1,ae=0){let he=O.loop,re=Be(he/Nt),ze=re*Nt,Se=O.radius;$.set(0,1,0).applyQuaternion(se).multiplyScalar(2.21*Se*O.dye.z),H.set(1,0,0).applyQuaternion(se).multiplyScalar((.033+.814*O.dye.w)*Se);let Ve=-.17;if(W||ae>0){let We=e[re],Le=S(he,re,We),Me=Le.x,Fe=Le.y,ye=Le.z;for(let ke=ze;ke<ze+Nt;ke++){let Xe=S(ke,re,We),Je=ke-ze;be[Je]=Xe.x-Me,J[Je]=Xe.y-Fe,P[Je]=Xe.z-ye}for(let ke=-7;ke<=7;ke++){let Xe=ke/7;ne.copy($).multiplyScalar(Xe).addScaledVector(H,le[ke+7]);let Je=ne.x+ue,De=ne.z+oe;for(let Ie=0;Ie<Nt;Ie++){let nt=ae*.00115+b[ze+Ie]+.961*Se,it=Je-be[Ie],pt=De-P[Ie],Ee=nt*nt-it*it-pt*pt,ut=Ee>0?J[Ie]+Math.sqrt(Ee):-1;if(Ie+1<Nt){let Ne=be[Ie+1]-be[Ie],Pe=J[Ie+1]-J[Ie],Ge=P[Ie+1]-P[Ie],et=b[ze+Ie+1]-b[ze+Ie],$e=Ne*Ne+Ge*Ge-et*et,ft=it*Ne+pt*Ge+nt*et,mt=$e*Ee+ft*ft;if(mt>0&&$e>1e-10){let dt=(ft+Pe*Math.sqrt(mt/($e+Pe*Pe)))/$e;dt>0&&dt<1&&(ut=me(ut,J[Ie]+Pe*dt+Math.sqrt(me(0,Ee+dt*(2*ft-$e*dt)))))}}ut-ne.y>Ve&&(Ve=ut-ne.y,W&&O.pin.copy(ne))}}return Ve+604e-6}for(let We=-4;We<=4;We++){let Le=We*.25;ne.copy($).multiplyScalar(Le).addScaledVector(H,A(1.57079633*Le));let Me=d[he]+ne.x+ue,Fe=f[he]+ne.z+oe;for(let ye=ze;ye<ze+Nt;ye++){let ke=l[ye]*.923+.943*Se,Xe=d[ye]-Me,Je=f[ye]-Fe,De=ke*ke-Xe*Xe-Je*Je;if(De<=0)continue;let Ie=m[ye]-m[he]+Math.sqrt(De)-ne.y;Ve=me(Ve,Ie)}}return Ve}function X(O,se,ue){q++,R=k(O.angle),K=A(O.angle),j=n.s.deck.x,D=n.s.deck.z;for(let oe of L){let W=oe.loop,ae=Be(W/Nt),he=e[ae];if(!U(ae,he,!0)){xe(oe);let Ve=he.wake,We=oe.p.x-j,Le=oe.p.z-D,Me=We*R+Le*K,Fe=We*K-Le*R,ye=ie(qe(n.s.v)*.8+qe(n.s.turn)*.14)*(1-w(.68,1.38,Me*Me+Fe*Fe)),ke=ie(Fe*4,-1,1)*(.289+.52*he.k)*ye,Xe=(.401+.318*he.c)*ye,Je=ie(Me*1.76,-.68,1)*.217*ye;oe.v.set(ke*K+Je*R+(Ve?Ve.vx*.37:0),Xe-.121,Je*K-ke*R+(Ve?Ve.vz*.37:0)),oe.hit=0,oe.omega*=.337,oe.clear=n.clock+.395,ue.add(oe);continue}oe.elapsed+=se;let re=ie(oe.elapsed/oe.span),ze=w(0,1,re),Se=oe.p.y;if(oe.p.copy(S(W,ae,he)).addScaledVector(oe.bed,1-ze).addScaledVector(oe.seat,ze),re<1){oe.q.copy(oe.from).slerp(oe.end,ze);let Ve=oe.startT+(oe.endT-oe.startT)*ze,We=(.033+.814*oe.dye.w)*oe.radius,Le=A(1.57079633*oe.startT)*(1-ze)+A(1.57079633*oe.endT)*ze;ne.set(We*Le,2.21*oe.radius*oe.dye.z*Ve,0).applyQuaternion(oe.q);let Me=oe.anchor.x*(1-ze)+oe.lodged.x*ze-ne.x,Fe=oe.anchor.z*(1-ze)+oe.lodged.z*ze-ne.z,ye=oe.anchor.y*(1-ze)+oe.lodged.y*ze-ne.y;oe.p.x+=Me,oe.p.z+=Fe,oe.p.y+=ye*.294;let ke=oe.p.y-g.y,Xe=T(oe,oe.q,oe.p.x-g.x,oe.p.z-g.z,!1,1-ze),Je=Xe-ke,De=w(0,.068,oe.elapsed),Ie=93e-5*k(re*3.14159)*(1-re);oe.p.y+=Xe>-.146?me(Ie*(1-De)+Te(0,Je)*De*.923,Je):Ie}else oe.q.copy(oe.end);oe.p.y=ie(oe.p.y,Se-.825*se,Se+.712*se)}}function xe(O){let se=Be(O.loop/Nt);M[se]=0,V[se]=0,e[se].perch=null,L.delete(O)}function de(){for(let O of L)xe(O)}return{snag:G,step:X,balance:Oe,caught:L,remove:xe,reset:de,lobes:Nt}}import{Vector3 as Ra,Quaternion as tc}from"../vendor/three.module.min.js";var fi=5,Yo=72,oc=Yo*Yo/2+Yo/2,pi=(e,t)=>oc+Be(e*fi)+Yo*Be(t*fi),zs=11,To=zs*2,nc=Float32Array.from({length:zs},(e,t)=>k(Ze*t/(zs-1))),Ja=new Ra,rn=new Ra,sc=new Ra(0,1,0),di=new tc,ac=Array.from({length:310},(e,t)=>{let o=t*2.3999632,n=Vt(.017+.983*t/48),r=.822*k(1.851*t)*(.286+n);return{x:A(o),z:k(o),f:n,yaw:r,c:A(r),s:k(r)}});function mi(e){let t=new Int16Array(Yo*Yo),o=new Int16Array(e),n=new Int16Array(e),r=new Float32Array(e*To),i=new Float32Array(e),c=new Float32Array(e),d=new Float32Array(e),m=new Float32Array(e),f=new Float32Array(To),h=new Float32Array(To),u=new Float32Array(To);function a(){t.fill(-1),n.fill(-1)}a();function s(x){let v=n[x];if(!(v<0)){if(t[v]===x)t[v]=o[x];else{let p=t[v];for(;p>=0&&o[p]!==x;)p=o[p];p>=0&&(o[p]=o[x])}n[x]=-1}}function l(x,v,p,y,z){let Z=pi(x,v),V=0;for(let q=-Yo;q<=Yo;q+=Yo)for(let g=-1;g<=1;g++)for(let S=t[Z+g+q];S>=0;S=o[S]){let R=x-i[S],K=v-c[S],j=y+m[S];if(R*R+K*K>=j*j)continue;let D=(p+d[S])*1.064+62e-5,L=D*D,M=(S+1)*To;for(let U=0;U<To;U+=2){let C=x+z[U],Q=v+z[U+1];for(let E=M-To;E<M;E+=2){let N=C-r[E],te=Q-r[E+1];L=Te(L,N*N+te*te)}}if(L<D*D){let U=1-L/(D*D);V+=U*U*U}}return V}function b(x){let{p:v,v:p,radius:y,dye:z,i:Z,end:V,bounce:q}=x;Ja.set(0,1,0).applyQuaternion(V).multiplyScalar(2.21*z.z*y),rn.set(1,0,0).applyQuaternion(V).multiplyScalar((.033+.814*z.w)*y);let g=0;for(let E=0;E<zs;E++){let N=2*E/(zs-1)-1,te=nc[E]-.614,ee=Ja.x*N+rn.x*te,G=Ja.z*N+rn.z*te;f[2*E]=ee,f[2*E+1]=G,g=me(g,ee*ee+G*G)}let S=(1-Jt(-6*q))/6,R=v.x+p.x*S+.614*rn.x,K=v.z+p.z*S+.614*rn.z,j=Vt(g)+y*1.104+.001,D=l(R,K,y,j,f),L=R,M=K,U=0,C=f;if(D>0){let E=.022+y*3.16,N=x.i*1.819,te=A(N),ee=k(N);for(let G of ac){let $=E*Te(1,G.f)+.084*me(0,G.f-1),H=R+$*(G.x*te-G.z*ee),ne=K+$*(G.x*ee+G.z*te),{c:ce,s:_}=G;for(let Y=0;Y<To;Y+=2)h[Y]=ce*f[Y]+_*f[Y+1],h[Y+1]=ce*f[Y+1]-_*f[Y];let I=l(H,ne,y,j,h);if(I<D&&(L=H,M=ne,D=I,U=G.yaw,u.set(h),C=u,I===0))break}}C!==f&&(V.premultiply(di.setFromAxisAngle(sc,U)),rn.applyQuaternion(di),p.x=(L-v.x-.614*rn.x)/S,p.z=(M-v.z-.614*rn.z)/S);let Q=pi(L,M);m[Z]=j,d[Z]=y,i[Z]=L,c[Z]=M,n[Z]=Q,o[Z]=t[Q],t[Q]=Z;for(let E=0;E<To;E+=2)r[Z*To+E]=C[E]+L,r[Z*To+E+1]=C[E+1]+M}return{hit:b,remove:s,reset:a}}var Zo=(...e)=>new lt.Vector3(...e),Uo=(e,t,o)=>{let n=new lt.InstancedBufferAttribute(new Float32Array(4*o),4);return n.setUsage(lt.DynamicDrawUsage),e.setAttribute(t,n),n};function hi(e,t,o,n,r=null,i=null){let c=r?ui(r,i,o,t):null,d=Zo(),m=li(),f=t.phone?400:900,h=mi(f),u=Co({loose:!0}),a=Co({hairs:!0,loose:!0,inPlay:!!r}),s=Uo(u,"centre",f),l=Uo(u,"spin",f),b=Uo(u,"palette",f);for(let T of[u,a])T.setAttribute("root",s),T.setAttribute("tip",l),T.setAttribute("seed",b),T.setAttribute("repose",b);let x=new lt.Mesh(u,Jn(o,{LOOSE:1})),v=new lt.LineSegments(a,Jn(o,{LOOSE:1,HAIR:1})),p=new lt.InstancedBufferGeometry;p.copy(new lt.PlaneGeometry(2,1,1,5).translate(0,.5,0));for(let[T,X]of[["root",s],["tip",l],["seed",b],["repose",b]])p.setAttribute(T,X);let y=new lt.Mesh(p,Jn(o,{LOOSE:1},!0,!0));y.frustumCulled=!1,y.material.side=lt.DoubleSide,e.casters?.add(y);let z=Co({loose:!0,hairs:!0,down:!0,foundation:a}),Z=Co({loose:!0,down:!0}),V=Uo(z,"root",f),q=Uo(z,"tip",f),g=Uo(z,"seed",f);z.setAttribute("repose",g);for(let T of["root","tip","seed","repose"])Z.setAttribute(T,z.attributes[T]);let S=new lt.Mesh(Z,x.material);S.frustumCulled=!1,n.add(S);let R=new lt.LineSegments(z,v.material);R.frustumCulled=!1,R.renderOrder=3,n.add(R);let K=new lt.InstancedBufferGeometry;K.copy(new lt.PlaneGeometry(1,1));for(let T of["centre","spin","palette"])K.setAttribute(T,u.attributes[T]);let j=new lt.Mesh(K,new lt.ShaderMaterial({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`}));for(let T of[x,v,j])T.frustumCulled=!1,n.add(T);v.renderOrder=3,j.renderOrder=2;let D=0,L=0,M=0,U=0,C=rt(9971),Q=0,E=0,N=new lt.Sphere,te=new Set,ee=Array.from({length:f},(T,X)=>({i:X,p:Zo(),v:Zo(),bed:Zo(),seat:Zo(),pin:Zo(),loop:-1,clear:-1,q:new lt.Quaternion,axis:Zo(),from:new lt.Quaternion,end:new lt.Quaternion,hit:0,omega:0,radius:0,dye:new lt.Vector4})),G=new lt.Quaternion,$=Zo(0,1,0),H=new lt.Matrix4;function ne(T,X,xe,de,O,se,ue=0,oe=C(),W=C(.011,.021),ae=C(.56,1.43),he=!1){let re=ee[D];D=(D+1)%f,L=Te(f,L+1),re.hit===3&&c?.remove(re),h.remove(re.i),re.clear=-1,re.loop=-1,re.hum=re.puff=0,re.p.set(T,X,xe),re.v.set(de,O,se),re.axis.set(C(-1,1),C(-1,1),C(-1,1)).normalize();let ze=A(ue),Se=k(ue);return H.set(Se,ze,0,0,0,0,-1,0,-ze,Se,0,0,0,0,0,1),re.end.setFromRotationMatrix(H).multiply(G.setFromAxisAngle($,.237*k(ue*26.871))),re.q.copy(re.end),re.hit=0,re.radius=W,re.omega=(C()<.5?-1:1)*C(13,34),re.drag=C(.54,1.92),he||re.q.multiply(G.setFromAxisAngle(re.axis,C(-3,3))),re.dye.set(oe,C(.851,1.27),ae,C()**1.35),he?(re.q.multiply(G.setFromAxisAngle($,5.781*ue+oe*5.62)),te.delete(re)):te.add(re),re}let ce=new lt.Group;n.add(ce);function _(T,X,xe){if(ce.visible=!0,ce.children.length)return;let de=Uint8Array.from(atob(T),Se=>Se.charCodeAt(0)),O=de.length/13,se=Co({loose:!0,hand:!0}),ue=Co({loose:!0,hairs:!0,hand:!0}),oe=new lt.InstancedBufferGeometry().copy(new lt.PlaneGeometry(1,1)),W=Uo(oe,"centre",O),ae=Uo(oe,"spin",O),he=Uo(oe,"palette",O);for(let Se of[se,ue])Se.setAttribute("root",W),Se.setAttribute("tip",ae),Se.setAttribute("seed",he),Se.setAttribute("repose",he),Se.instanceCount=O;oe.instanceCount=O;let re=new lt.LineSegments(ue,v.material),ze=new lt.Mesh(oe,j.material);re.renderOrder=3,ze.renderOrder=2;for(let Se of[new lt.Mesh(se,x.material),re,ze])Se.frustumCulled=!1,ce.add(Se);for(let Se=0;Se<O;Se++){let Ve=Se*13,We=Zo(X+(de[Ve++]-128)/532,de[Ve++]/1140,xe+(de[Ve++]-128)/532),Le=new lt.Quaternion(de[Ve++]-128,de[Ve++]-128,de[Ve++]-128,de[Ve++]-128).normalize(),Me=de[Ve++]/18100,Fe=de[Ve++]/64,ye=de[Ve++]/255,ke=de[Ve++]/255,Xe=de[Ve++]/187,Je=(de[Ve++]-128)/411,De=ke<.314?2:ke<.563?3:ke<.775?4:5;W.setXYZW(Se,We.x,We.y,We.z,Me),ae.setXYZW(Se,Le.x,Le.y,Le.z,Le.w),he.setXYZW(Se,De+.5+Je,Xe,Fe,ye)}}function I(T,X,xe,de,O,se){let ue=0;for(let oe=0;oe<6;oe++){let W=de*(oe<3?.554:.778),ae=oe%3*.317-.264,he=X+W*se+ae*O,re=xe-W*O+ae*se;qe(he)>3.398||qe(re)>3.55?ue-=.854:T.isCut(he,re)&&(ue+=1)}return ue}let Y=1;function F(T){let X=1-w(.427,.846,Y),{s:xe}=t,{x:de,z:O,a:se,b:ue}=m,oe=U++%23,W=oe===3||oe===8||oe===11||oe===19||C()<.151+.284*X,ae=!W&&(oe<7||C()<.231),he=W||ae,re=oe===3||oe===11||oe===19,ze=ae&&(oe<3||oe===6||oe===16||oe===20),Se=W?T<0?.697:.66:ae?T<0?.79:.738:.347,Ve=C()<Se?T:-T,We=(W||ae)&&C()<(Ve===T?Ve<0?.442:.757:.803),Le=Ve*(We?C(.094,.202):he?C(.317,.334):C(.302,.319)),Me=We?C(.354,.377):he?C(-.077,.079):C(-.09,.091),Fe=de+Le*ue+Me*se,ye=O-Le*se+Me*ue,ke=We?C(.117,.156):he?C(.132,.173):C(.067,.118),Xe=Ve*(We?C(.113,.819):W?C(.655,1.6):ae?C(.407,1.45):C(.152,1.013)),Je=xe.v*(We?1.026:he?.98:.622)+(We?C(-.197,.335):C(-.593,.517)),De=W?.129*X+C(2.159,2.717):ze?C(1.7512,2.571):ae?C(1.202,2.035):C(.262,.961),Ie=he&&C()<.716?C(.03,.576):C(),nt=W?C(.0086,.0148)*(Ve===T?Ve<0?.925:.947:1):ae?C(.0041,.00752):C(.0041,.0074),it=W?C(1.312,2.212):ae?C(.484,1.337):C(.558,1.392),pt=We?.028*w(.111,.207,qe(Le))*w(.007,.023,nt*it):0,Ee=ne(Fe+pt*se,ke,ye+pt*ue,Xe*ue+Je*se,De,-Xe*se+Je*ue,C(0,Re),Ie,nt,it);if(ze&&(Ee.radius*=.897,Ee.dye.x=Ie<.42?.58+.052*Ie:.116+.347*Ie),he&&(Ee.dye.w=ie(Ee.dye.w*.986+.512*it,.352,1.906),Ee.omega*=1-.441*w(.935,1.963,it),W)){let ut=Ee.dye.w,Ne=Ve===T&&Ie<(Ve>0?.428:.783);if(Ee.dye.x=Ne?.583+.139*Ie:.041+.19*Ie,T>0&&(Ee.dye.y*=Ne?.84:1.131),re?Ee.radius*=1.015:Ee.radius*=X*.123+.66,Ve!==T&&(Ee.dye.y*=1.247),re&&We&&(Ee.v.y-=.107*Ee.dye.w),re||Ee.dye.y<1.094||Ve!==T){Ee.dye.w=Te(3.67,.85*it*(1.23+.529*ut)),Ee.dye.z=it*.98;let Pe=Ee.axis,Ge=Pe.x*.49+.18*Ve,et=Pe.y*.346,$e=De/6.728+Pe.z*.057;if(re||Ee.dye.x<.591){Ee.omega*=.7382+.405*ut/1.91,Pe.set(se+Ge*ue,et,ue-Ge*se).normalize();let ft=Ee.dye.y*2.1294-2.2009,mt=A(ft)*ue-k(ft)*se,dt=A(ft)*se+k(ft)*ue,kt=A(et),Zt=k(et);H.set(mt*Zt,mt*kt,-dt,0,kt,-Zt,0,0,-dt*Zt,-dt*kt,-mt,0,0,0,0,1),Ee.q.setFromRotationMatrix(H),Ee.q.premultiply(G.setFromAxisAngle(Pe,-Ee.omega*$e))}}}}function B(T,X){let xe=ie(T.age/.45),de=C(0,Re),O=C(.73,.961)*(1-(1-xe)**3),se=C(.39,1.639),ue=C(.231,.347);for(let oe=0;!m.clear(T.x+O*A(de),ue,T.z+O*k(de));oe++){if(oe===5){F(X);return}de+=2.39996}ne(T.x+O*A(de),ue,T.z+O*k(de),A(de)*se,C(1.41,3.181),k(de)*se,de+.462,C(),C(.0064,.013),C(.597,1.833)),U++}let le=.527;function pe(T){let X=Te(1,T/le);return X+X*(1-X)*(.63-.367*X)}function ve(T,X=t.stance||t.s){let{s:xe}=t;if(m.begin(xe.deck,X.angle,T,xe.progress()),T<=0)return;c?.step(X,T,te);let de=Math.ceil(T*115)||1,O=t.area>0&&t.end<0?t.area*117/de:0;if(!U&&!Q&&O*de>8&&(Q=O*de*.98,O*=.02),Q&&t.end<0){let ae=pe(E);E+=T,O+=Q*(pe(E)-ae)/de,E>=le&&(Q=0)}else t.end>=0&&(Q=0);let se=t.area/(me(.32,qe(xe.v))*T*xe.width()+1e-5);Y+=(ie(se)-Y)*(1-Jt(-T*11));let ue=null,oe=0;if(O){ue=xe.picked?xe.daisies.find(ze=>ze.picked&&ze.age<.45):null;let ae=k(X.angle),he=A(X.angle);oe=I(xe,xe.deck.x,xe.deck.z,1,ae,he)-I(xe,xe.deck.x,xe.deck.z,-1,ae,he)>.519?1:-1}let W=qe(xe.v)*T*xe.width()*117/de;for(let ae=0;ae<de;ae++){if(M+=O,M>=1)for(m.at(ae/de);M>=1;)ue&&M>W+.48?B(ue,oe):F(oe),M--;te.size&&(m.at((ae+1)/de),Ke(T/de))}}function Ke(T){for(let X of te){let{p:xe,v:de}=X;if(X.hit){let ue=X.bounce-X.elapsed,oe=Te(T,ue);X.elapsed+=oe;let W=oe>=ue?1:ie(X.elapsed/X.bounce),ae=Jt(-oe*6);xe.x+=(1-ae)*de.x/6,xe.z+=(1-ae)*de.z/6,de.x*=ae,de.z*=ae,X.q.copy(X.from).slerp(X.end,w(0,1,W)),xe.y=Ce(X)+3.364*X.bounce*X.bounce*W*(1-W),de.y=3.364*X.bounce*(1-2*W),W===1&&(X.hit=2,de.set(0,0,0),te.delete(X));continue}d.copy(xe);let O=Jt(-X.drag*T);if(xe.addScaledVector(de,T),xe.y-=3.364*T*T,de.y-=6.728*T,de.x*=O,de.z*=O,de.y<0&&(de.y*=Jt(-T*X.drag*.468)),X.from.copy(X.q),X.q.premultiply(G.setFromAxisAngle(X.axis,X.omega*T)),m.bump(X,T),m.instep(X,t.trainers,T),c?.snag(X,d)){Ce(X),be(X),c.balance(X),te.delete(X);continue}if(de.y>=0||xe.y>.19)continue;let se=Ce(X);xe.y<se&&(xe.y=se,be(X),X.bounce=ie(-de.y*(.062+.012*X.dye.w),.088,.227),de.y=3.364*X.bounce,de.x*=.423,de.z*=.423,X.hit=1,X.elapsed=0,h.hit(X))}}let ge=Zo(),Oe=Zo();function Ce({q:T,p:X,radius:xe,dye:de}){ge.set(0,1,0).applyQuaternion(T),Oe.set(1,0,0).applyQuaternion(T);let O=qe(ge.y)*2.21*de.z,se=-Oe.y*(.033+.814*de.w),ue=me(qe(X.x)-3.4,qe(X.z)-3.55),oe=.047*w(-.022,.012,ue)*(1-w(.089,.132,ue)),W=se*1.570796327,ae=O;if(W>O){let he=O/W;ae=.636619772*O*Math.asin(he)+se*Math.sqrt(1-he*he)}return oe+xe*((de.x<0?.619:.378)+ae)}function be(T){qe(ge.y)>.997&&(ge.x=T.v.x,ge.z=T.v.z);let X=Math.atan2(ge.z,ge.x),xe=A(X),de=k(X),O=Oe.x*de-Oe.z*xe<0?-1:1;H.set(O*de,xe,0,0,0,0,-O,0,-O*xe,de,0,0,0,0,0,1),T.end.setFromRotationMatrix(H).multiply(G.setFromAxisAngle($,.182*k(X*21.817))),T.from.copy(T.q)}function J(T,X){let xe=0,de=0,O=0,se=X?.position,ue=X&&!(t.detail>=4)?(X.projectionMatrix.elements[5]/.015)**2:0,oe=L;for(let ae=0;ae<L;ae++){let{p:he,q:re,dye:ze,radius:Se}=ee[ae];if(N.center.copy(he),N.radius=Se*(2.51*ze.z+1.85)+.021,T&&!T.intersectsSphere(N))continue;let Ve=se?se.distanceToSquared(he):0,We=Ve<(t.phone?12.96:26);if(Ve<ue*Se*Se&&ze.x>=0){V.setXYZW(O,he.x,he.y,he.z,Se),q.setXYZW(O,re.x,re.y,re.z,re.w),g.setXYZW(O,ze.x,ze.y,ze.z,ze.w),O++;continue}let Le=We?de++:--oe;s.setXYZW(Le,he.x,he.y,he.z,Se),l.setXYZW(Le,re.x,re.y,re.z,re.w),b.setXYZW(Le,ze.x,ze.y,ze.z,ze.w),xe++}let W=xe+O;if(W){let ae=function(he,re){oe!==de&&oe<L&&he.array.copyWithin(4*de,4*oe,L*4),O&&he.array.set(re.array.subarray(0,4*O),4*xe),he.clearUpdateRanges(),he.addUpdateRange(0,W*4),he.needsUpdate=!0};ae(s,V),ae(l,q),ae(b,g)}if(O)for(let ae of[V,q,g])ae.clearUpdateRanges(),ae.addUpdateRange(0,O*4),ae.needsUpdate=!0;Z.instanceCount=z.instanceCount=O,S.visible=R.visible=O>0,y.visible=W>0&&!(t.detail>=3)&&(!r||te.size>0||!!c?.caught.size),K.instanceCount=p.instanceCount=W,u.instanceCount=xe,a.instanceCount=de,j.visible=W>0,x.visible=xe>0,v.visible=de>0}function P(){Y=1,m.reset(),h.reset(),te.clear(),c?.reset(),ce.visible=!1,L=D=M=U=Q=E=0,C=rt(9971),J()}return P(),{step:ve,reset:P,sync:J,emit:ne,handful:_,active:te,pieces:ee,loops:c,mesh:x,strand:S,ends:v,down:R,flight:y,get count(){return L},get emitted(){return U}}}function vi(e,t,o){let n=new Kt,r=0,i=new Set;function c(u){i.delete(u),u.wake=null}function d(){n.reset(0),r=0;for(let u of i)c(u)}function m(u){return u.wake||(u.recorded=!1,i.add(u),u.wake={x:0,z:0,y:0,vx:0,vz:0,tx:0,tz:0,bx:0,bz:0,foot:0,stance:0}),u.wake}function f(u,a,s){let l=m(u);l.vx+=ie(a,-.21,.21),l.vz+=ie(s,-.21,.21)}function h(u,a,s){if(s<=0)return;let{s:l}=u,b=l.blade!==!1&&l.phase==="mowing"?l.v:0,x=Math.ceil(s*120-1e-5)||1;for(let v=0;v<x;v++){let p=r+(b-r)*(v+.5)/x;n.to(w(.054,.369,qe(p)),17.672,s/x)}if(r=b,l.phase==="mowing"&&!u.reduced){let{x:v,z:p}=l.deck,y=k(a),z=A(a),Z=w(.163,.818,qe(l.v)),V=.278+.722*Z,q=1.568,g=me(0,Be((v+Ht-q)*t/no)),S=Te(t-1,Be((v+Ht+q)*t/no)),R=me(0,Be((p+Ft-q)*o/Yt)),K=Te(o-1,Be((p+Ft+q)*o/Yt));for(let j=R;j<=K;j++)for(let D=g;D<=S;D++){let L=e[j*t+D];if(L.cut<=u.clock)continue;let M=L.x-v+L.dx*.464,U=L.z-p+L.dz*.464,C=y*M+z*U,Q=z*M-y*U,E=C-ie(C,-.661-.113*Z,.212),N=Math.sqrt(Q*Q+(E<0?15.643:2.918)*E*E);if(N>.674||qe(Q)<.17)continue;let te=V*(1-w(.388,.674,N))*w(.17,.314,qe(Q)),ee=te*L.h*(.241+.149*L.k)*Math.sign(Q),G=-.0688*te*(l.v-.093*l.turn*Q),$=m(L);$.tx=ee*z+G*y,$.tz=G*z-ee*y}}if(u.trainers&&l.phase==="mowing"){let v=w(.087,1.14,qe(l.turn)+.864*qe(k(a-l.angle)));for(let p of u.trainers){let y=p.shoe;if(!y)continue;let{a:z,b:Z,u:V,v:q,left:g,front:S,up:R}=y,K=qe(y.vx*A(a)-y.vz*k(a)),j=me(v,.439*w(.651,2.621,K)),D=.243+.369*j,L=.121+.086*j,M=g-.067*z*V,U=S-.067*Z*V,C=D+.318,Q=me(0,Be((M+Ht-C)*t/no)),E=Te(t-1,Be((M+Ht+C)*t/no)),N=me(0,Be((U+Ft-C)*o/Yt)),te=Te(o-1,Be((U+Ft+C)*o/Yt));for(let ee=N;ee<=te;ee++)for(let G=Q;G<=E;G++){let $=e[ee*t+G];if($.cut<=u.clock)continue;let H=$.x-M,ne=$.z-U,ce=$.dx*.616,_=$.dz*.616,I=ie(-(H*ce+ne*_)/(ce*ce+_*_+1e-4)),Y=H+ce*I,F=ne+_*I,B=Y*z+F*Z,le=Y*Z-F*z,pe=B-ie(B,-.102*q,.102*q),ve=le*le+pe*pe;if(ve>D*D)continue;let Ke=(1-w(L,D,Math.sqrt(ve)))*(.979-.079*w(.079,.171,R)),ge=m($);ge.stance=me(ge.stance,Ke)}}}for(let v of i){if(v.cut<=u.clock-.08){c(v);continue}let p=v.wake,y=19.93+51*(.345-v.h)+3.51*v.c,z=5.974+1.713*v.k,Z=Jt(-z*s),V=Z*k(y*s)/y,q=Z*A(y*s),g=q+z*V,S=q-z*V,R=(z*z+y*y)*V,K=(p.bx+p.tx)*.5,j=(p.bz+p.tz)*.5;p.bx=p.tx,p.bz=p.tz;let D=p.x-K,L=p.z-j;p.x=K+g*D+V*p.vx,p.z=j+g*L+V*p.vz,p.vx=S*p.vx-R*D,p.vz=S*p.vz-R*L;let M=p.stance;if(p.foot=ie(M,p.foot-s*3.66,p.foot+7.56*s),p.stance=0,p.foot<=0&&p.tx===0&&p.tz===0&&qe(p.x)+qe(p.z)+.045*(qe(p.vx)+qe(p.vz))<84e-5){c(v);continue}let U=p.x*p.x+p.z*p.z;p.y=ie(.48*(.22*Math.sqrt(U)+(.963*U+v.dx*p.x+v.dz*p.z)/v.h),-.037,v.h*.539),p.tx=p.tz=0}}return{reset:d,step:h,pluck:f,touched:i,get air(){return n.x<1e-4?0:n.x}}}var yi="/+//9f/99f//////8dv///////////////n//+T///NmiP9+////3f//9v//////////wP//////////xuvW////////////8rj/k///////////vf///7TNx8Oi//////v//7P//////7r/////6f+5cqzE9vnD////b17////////66fDs5eW0uv//zIKt//7/8P///8/////m///fyP/////////9/v//3fTo/f+x/6jN////6////2JzqOr//f//6/PZ0/3///Lyh3b3///////UjP/L9JP///H//+6hquGo/v////67/+n//6D5///////////48f/1/4n/xtq16WH+z7D/z9T/mK9b0pPQiv3+35f3pIf/yNm6Ydil8+3/////87yD+37Qia7Z//+t/9tz6t33////yXXM///XyNuE4P///5r37v/Y/P7i//Hk//GxxrNnx9qo++L//8ebsf//oNTw///N6dOHxNeq/v//q/9//7f6u9qjtKr+////2Mi7/9LY////mLmn7bvW/////+v////w/nH58//VUfb99//1kfWOw5vw1ejW4a+3qq//y3L3/9r/+qqw2GW4kef/kM3//8pj///8mP/HxP+3/4j/9PTutf/9tNHpwI11+/+Z/7fc///////8/6HCUZrLlfP//9S1Fna+/5zn3OSdxf/j6oKO8XTx/f+30ZL/5v/nwujc+u3l++z/4/rG/7HLT/+z7OT/sN7+5P7T+pTduH3//3/k94fw//+n9aPj/72Js9z3cP+52JqN07b/sXiCrNj/1m7x7dT5uMS4kv/////6s834mJz/0OC0xub/w7rdve53jM/E+///6Z+rb9lvrP//vf9zx/tt5/////HwzMTUmdT84Obpzv+w/7+u/51yzOqv/9P2okpgqb7/9vn//97nr9vf8Nb79//Y/+nL+urs//zd8rT//v///79daqzPvSic85f/+vT/0f////z/pdDMb8Sq79nytf///56ITZ6AzaXtxmTh6MeGz/75/+fI3LOt0Xv548PK+Oz+//7Jp//q0+j/pu6l68zFkf/K98C7n5ek/8n//9//56v//////+WIo+6k/+3AjP///+3/zB+YyJ/X9oTk+8Zu43zL8vKu6VDn4JbGo//W/dT7/PvM2Y7M6eOK3MW52H5x/+T/5Xrmhcb//////9d4k+7//////6jRmu7F/v+9bdlJ97qg/7Pk5qDw/7vVrcXV0rbR+4b/59Jytqzk//bi5PPY2u293L3vwqrq33iyuubi1f/byXFkwdjg2v////+/eoC+5f+M///J/ffS////opTn44z1//7s////3Gan/7Zyvv//yP2c9vd+4rWw4eyj54T2tfjnxv/DZsBlx//p/+rvyP+w1Kp6pTqh4//Rrv/ptb3uvnedWv////K6uerIr0nRjObx/+jy+v+5e9e68uRiwcPH/+2955bZk9aTyqfd41xciZbM8H3/0+3Xv5iBnf//9+Dp7c7V6v/Acsr///X2q7GasbH/2v/6/49il9Ds///Nxd+gucbInKLHVqzM+aj/q/no5cf0o/+8+97m0ee2/bG0xuzur7eesbKcf6fi0n3/+vTXtsG86MGy+uP/t/+DoWOVq//y//////brnuHd//+nnWvuqP/TuLzM5eHb9vH/////mMzz/6XU4/H//6D/69bD0P+Thf/Qt//ZnrLire3Smv/my+a96JvLq//Cu/+jruPdqy+X/////+r/3v/stM/5xv3//KD/1dy3g//dju///7Typ2Xb8//p/P//0////8p2pJzh/Nj/1qjw6YrfyZ3bzf3//8HIuWvKxqn///9myMTzeZ3F5v/2///i+Zz/1+jD24Tvr621y//z/5ys8dev9Op+uYD4/7P//dnu0rj///+i+OCcs7fqof+DbP7n1LFNlf/K6MzTvMnk1kL//8Je0P//03z/6O2S////+Oj+/9H//67z4aH//Gn/s97/0s3N39adtqu9X/ax56NjYtKqsWpT6rZtYMGLwe///87MoKrFmK3///7gnoXAo7R48ut5TLibv6nB06Zy////////8/X//////5uQ5M62p//8///Ku/7rd//W6NTbidumgtPvjvT2upyPZ3iX5v//7P+LndpVYrH/7/+ozt7kz67Off+HbLPWcGWqnt7Q//z///7/q5/xpO65/558ocSm4Ib/2///sE6KtNfW4PBurrHna23Q///Kc4m6xei/3crS//++3W3DvWeg/72clv+ktceTif+6lZ3AeJh+pvOUxv+8////xYbigerApKHg96v26f+dqdb8gLDlrNN7qvi0idBZx5DKwNfhodSkn7Sa/9f/96aNjE1b5ZBhm/+byeLufKzVr/b/hGvIb51+kETb/+C98vrI3P+4ceKmsqK4cGWsrv/9tuXnlMn1//+3/v/szOK3q8/MfL/B5uh9bl3DwerEeOHZyqpQgIK6esS/pIHpfrDH////5u7+1oeNyoQj///Wcr5afv//1Xprd77L/7zhov3g6PhfrmubytXc0dX/3fJj+c6auGCL0v3/6P+xgrjbYnyOt7BZznvQpcHLj2Gzb/DjZc7ZhovBuHjEy6Zdg7CfoKg8sND////uyEHThr60ls3Ljf7j4Y3U17aC9NTI/vP//HfP+6S1r47h3///pa/lrayEPHtWb3ySXZDMjM69poKZw1Fw/6V2fUuCktzsnf+/q2zW4JYWlP//7ffrzL5nzvqOzf2n2aCfjcLV22mOvb7l////obNp//Rl////ypWpx//s5ZOQSKiVbf+JbYieqsyGxv3B0/+Pw4Z9e4G6stjGxHeJtU6wMZn////xl//015+O/7Ooqf/A1+ed8r3ZqP7//97/gtLi69z1+vm6/8LY7MnUwL+dm7+hgr+ehv9jaXeRmsqmzP+to8zChGmkmv/weJbLfXuA65xHgP/W/5fB/1P3rar/tP/1+OiIxtKdxf/J1tvEmv/4uLp07ZxtJaur02DC/41723uK2JSr4a1EjrI2koCo8L3/8aT6/pTytP//tmmapqTA1H7/////////38zIcsXA+/qvoL/08f////+5nMDarfH799ri/8zQrKeor9C34v/cc7356mytrsaf/6mFSrSR//+k3rz8m/3G////99SWVWSaaf3A///5/////v+/rLn/do9r8tj38P7//f+rirPn5rPghv/gunuvvWe0g4lh+bPm7IH+/9bpidSjUpLTGGC0///Z6biUe9ip/////7OFkIx8po+Vl93///+N/8/XtdD//7rKZuLL3/Pm/sD+YFi3v+K2j8Tm8Na2y77dpO6ItLHIkNmg//+q1GfquXi2z1+m4ur/+7yfmm629P/h/1SpeMx7qnu+meX////OmoWJ0eiix8rFvtb9+P/a//KBqqurd8hw+/jJk9+H9bmMhv/T3LSksc7///j/vLLokHHl8v/7qqv//+ng/6jC6f//1tactv9/i5lffP/////////isePI/4vD4dH/sv//r5iUp9qS44uUzP9GnkKJd79SleX/w3B6t2ex/7D/7MZ5rfmxrNf7zf///+Gr4tX/+NH//9Co+Gn9n2jbk///////+////o//tf/x//29///B0Y+oxGCx8M3Q///x2mR9lp3Gxrf+//dl9P/Uw1jfjH3n25zR1IS+9f/L///f////ruLqv//u2LaKzrP+///////////////Qh43WseiouvD//73pjK//bo///9/0osFhytujZ//gtP+T///jzKqFo2D/1ff///r4yPPO/8iOvv/S//f3/7bq+EzA+/fb/////+j//////43i4P+oyav0uLnWppfl/v/h1v//zaCK0N6/fdzbb+rezuD/o+r141anl7Shzcr/3P+jxqv//9n/79O+////4PT59//elZnqju///7juuM3/////mOV+//+WZaC5aLH0+6L4//f/t8LFwODnw5DOpLVJusP//6/af6iOXcmOZLd/1//h////7bP///nDr6X//+uul9L/oNrX/7x8////7f/2////5P///7aZlnEuxVrG087o3NSqaviUvq6bk6+X/pLh/3X/5N2mQ2LgheLFd+S5////////////78Cott7U/f//9+SptMfC9v/A////Xbb70P/////I2u3Ppk2yUWmR/5Tk7e3X//v/meqe/6u765by54PP3//Da+9/oX166Pn///v/9///////df/sbZXs//hz4v9B65XKgeT/YJt81v/X3ML//////52UXq3Bnf/l//2fuX+Lgq3+tODb6JrWI8ZyW7vQ6oKYscO4kWbPi/+mlLiq///l////kvf3u+PDq+//odz9/W+0vu7AlbOgyv/Ie/H/////o6iq3fKgfrTlg7Glffme0lht6r7LeOKnjdvqozvWv67A3JPYy/////T//863qtHV2v/81nmnyL6J0dazPJGNlrbisPf/hv/P6f+h7P/si//L/FN320GOsoL0/69bja2wsbuv9tT/uclrvoez//DzqayUrpi/lMNW/5rU///lqP+y///prur6sa7//4r/ruS3Z8H/zv+gu///cGi5VqXY4P///7/DgN+UI1vw//98wZpllXj/3p7/24X75//3m2pxq77hsK6pY////77Dwa//rv////+X/a/e3t/A3cr/9L7/zpvp/+TWwc3ipIWwlqiW/////83UvrCNqM2C/8GXk56NwMNw6qZUqJjsp/+i/sTdyVphlK2J6//+7e3/5P/Pvoj1/7n/8Of6lGZFxMapwcrIZMyCsJT/////r///xOP/tf/////e/8uSz9n0V4f9tf5Zqv/q/9/BivjSoP/2346W/Ipa4OaU//ty/9n//+aoz4h+pP/5/5vP/4rh/v9zzb/CwOTX4//1u/mn/9Ok9f//rfX/x///////3vL/q2DmzLZ//37dh7L/56jK5X54cb7hgraai+D8/4n23Ob3ocb/1ujZ7f+2vsH//6/5///Wx2P/lrrayv5z96iW4b//7bXt/+r/7P///////9OJ7P/67Nb/ibW0atOa4qT//rHLgrrX77F2YP//lMnOx//cn7z//8/xpf7XylD69P////7/2KTZyci70Kbt17jl/8v/g3yi////////8f/////9/6ysmPH2heDN7MeoxUT/yKZvWoOcfqL80uHn+ZX/u6fr7P//vPz55I6Mkf+r5KjL+6r8SWqFn8N7xZHpscbo//////+i8////7XXfP////X//fz+1Kyzt/Rkz2U/OdHHkf+1zrc0hPO9pP+x3/+y/9D/9OCepdT/qfmFrv+9yNFo82ny5P+2t8dIhlLXvMzY2f//9LaxjLGUtOz//+P/x8myre7//sSBxf58usXvbv+Iln/AgHe0i9nw/12H6or/3v/3/+916f//////66L/y6OB4tKf1Jr1e6fDa5jVwej///////v//7l7//bJ8/v6/7Pw///R/8GSRZjvz269/7G+/NSua6XY957l/vuo7ZWh5pTl//7Orc7/9O+p/7/W+5rc7P///5Kcze/hzPaqc1v/2bGdoPT/faf/8pb/8qj1/5n/////1lZ7PJo6eYp3fGy+//Sp/++nTNX/6ayz//3/1PzO+P/6///R///Rv8ucv73Y3bro5db/vNlpmuecj9r6//jpz8GS//r6//H////Q/9v///9+/8FKNpm64Xrb/5zjpUu17+rQ4/37///O9f++1LD/6P/75O3/3NW66ba0/8bE+97KwP/7r/So5sb29v/I///12fLcv5b/vbTb//7//3nM///1hNi1kJ15uP///1z2dP//uaB+/2//tK/e/+2q/17p/9b/s23//uj/6Nvc3ojiqs3////KW6mrnpro0P/x//+ghvCJ///3kfzWw8PneP/8/8j//+V/14zQQuCRWMCOatKPwOr/0LuS//bMz9/v5e6O/8aF/9n/2KZmwLa6muXn///w7v/908zu8//F++79iOv/78x/6vX248T///+59qKx///////J////qv+4yK+Uvt7g7Ob//+Wf/umivPHE5ae57a3/VJaV///9/736+fT/r+ruyan/XG212Pya3v///6XImrHWj9PhmXr4rvny3pBrqeuV////////4Lz9oeXR/4uwcNz4pL2iY6vZzNX6s97////gnqPu/v/v/6fD9Nn78MryV8LGvdaj6P/T//+c06va/73R3oBwfd3/5////+Hr///f/7P///+bsf/L06N9/P//3mG5PIii7dihrsmv1fG8///G/8Kl2v/T/9HK6v/lrPPajaP/fczV2Jeouv+2luL/wYuI09zBT5HC/vDV//+Qtanju///////nt2Xa+ihybrfvE2Hard3hsu7//D09v//0v//+pn/5tn/mP9iweHS0Ova+ab25rVehu///9P/3eBn/6z/x8jF4Zmi59/3wan6sLeq27P/////lHuwvMX9/obMpKrCwm2YdZmdYrOptP//xD7/g8Pj0/Pg6e7Cdsec/7+64Ocypqf5p4q/4J22lpN9m///tcLT8b3X/+alp5WqmOvo/+3//5r/knv//8rj/7BNvav+/3ef/qTkurSG6c6h/5m6i7Ckzemt+f90462Jz4/5hvPrkL3bmJuPRcDy/8jVwG6E4cSexuLA/5DL54fArtjP///UwuT0///s//qp1em9i+T2RKOVrar/4r/x9//X/////0H/vX7k///Vx/DLzYF+nMOm+KCnQv//y8LcUMbF/513kJ9g/6b/f/+/vNyds7yyqsb/07z26cr/6v/QqOz/57+s//akx/r49v//3eiP/+z//9Ce89D45pvw/6iKwPe6kIH/t4fZm7nd+Mmu////4m/Qrq7h4+L/+f/Lg8P/f4fu/3///5///61m////uvZdrOD/lZjenbj/4/+hsLXajmzL/7Tl/6bf4bS3//v45f/J/OBqo///hfamwpX75YyqxLrEcHLJ12jI///Rj4S4//9h2P+zg/69///t////8//n5J/Ci+e+83Oz/4nzlf9wlM1l0qb/4//S/+Po/9nS/7fc9u7/0vzg9////M7shdKbYcFPr9P/tv/Orf3qs3rSzP//lKuzkZ6g/fj/0f+tg8T/cd3RjMjth4/FsY////+o/1TLtqPm/+//tf/SrLb/7/+W/3T+/7P/vOrG/K/81+eP/zxysUbK27///6Ps/0/O1Nre393N//9s///i////Zv/9t9j//4roocLDz///67Lfp/64esTOlOXn2W3//93mmfHVgdrU7qL9uuN899a0gq9LsrDxv+mjkLqM7/vjbP+HwfvRn/7/sv+puNL//////////8GT5aKYdbqO2t7Z+v///97O6vDRwleHyX/La4eykqLL3dR//6nXsMy+1P+fa6Smk7Sv0bD/2dP//v/21fT//1DLx5bLs/+l+Lr//////////+P/jLr7u9okqKL/rejF/+He//iB8Yitvv/cU3uzyreV/9//682j3tR05tD///+o3sT////Jjtj/x+KT6mv8mf/UvKeKtYz0/47L//nx/////16enl/L1JOh1equjuWX/8Tj9rO0Wb3193RI7pOS96apysD/y8T7a/zI6dd7+eP/8//o1bn//Obt+rGV55CJO9ej1P+W/93H///+svPS7f/////WcHCqqrXD0tXbkaaY////u5Ty/53GvpvsmcD/i9D/o6P///+9////hr750o65/+3hy/jXsdDLYOK7tfL/XeNlZp7IltqcjXiT9p/M0v7///90qf//6f7i0P+gmt3/5eHzma7F0rCbuXOOreSZ6JbMs8///8v/8tX64uub7Pnd/+3//+i9jNGGyd//w/z/w5yQuc1S///o4rv/3+jNm+uiuf///8D//7+S55Py7P//7v+35v/D//9yxp3tt8bK7f93sbefrf/i/+KbwfTDeNX5u4He08H4fmXR09zCvqi6ssf/rqU0mvuuYnC5reL86L+o/3/X///////s0o//27b///+e/8nH6v/i///b9f/K/5a/mLv/7//t/4D/v9zSgXHk3rb/w/90/7KXSv///1zspsLq6+iffJb//5bHkomx/8vK0dj+//////+///+x//+P+rKohNOJwaXh2V/X53f+yv/////B9Ofy/8/uy8L/2Glpk83o0P/V2Za336rY+Pv36Xn/h5uRe+uR///u3MFJ6Kud++n/6P/V//nt/5+qr//43/+8jf/S2Gz/37fHh8uV//+n/sT+uXj/sdDN+dL/y/viom21gaL51Knm/f/z5fXb9tuc+P/r+Yz/zP/u///LzqKX//7Z9////8rV5f7u/9qy/++4y+n7r9v7uH+Gv8m1/eCh/9jL5NH7tP/wkv/g9cd0wuG4kOLSvP6m6sqUvMD//K7f2v3XsuXR0rP///DdkuuzvxP////83f/a/+T////dn8TWqf7/6dj2vkzS////us3++qaf1Zi48q///9f/vMxfkrueaM3/6rrQ9+a2eqfDp9zF9LTB/8nmz7D/rf+X6KmqtYRlw+n0/9r/////y+//0rOF0N/r6f/1nZhO27nKwf+89pr44HD2yuH3/+T/ueX///q42bi+/63F8rb//97ky1LSqtSYx93d3////6z//+qugv9/s///89vc/9r/wb7uoNG/zf72///mify3xW3/zKzRwt3/+qtih6X7////scas///Zzr30l+fJtObwx9uo/7HzxtOp85ri4e//3v+wxa7Hl+Wh9v+HiP//l47/wvysyr+d/57mvND/vObR/v/8/7D/kvP9mrzEq8bAjpWK057//8P////HxVr/eNzG/3z/6f/7jNOjuH/mx/+m/2aM/bz/6qyNvO7d/6votP///+a16f+c3Z7/l5hXuZHf/f/UyOu5s///98HQ/6vAjlfN/91hdXnD39TMYf6awaHblv/s///967v73v////3F6v+L9MG4665m2//E/9Pxktn////v5P288dTOmpvKy//42v+whubN6f//uLb/nP9mhNr///HP9mX/gv9kzGyU++qH/8X0/8r/kf3//7L/9f//ne6llf+u9crVqFD68f2h5G3////4///u/9b/kdP//////9zz+87m//H///+qpfHXWOu2pLPltJdLw3DO3Y3p7vj///H//+6/Q8L//9v//P///+T//3j4/cP/vP30lv//0Mjd//////////+91u/////8///9mv/////////44rn//8Kqbu9bkdP//+KNzcjX5/////7zyf/1zdj////8/////////8b////caelt/97s2v//JbX/////8f/////H///////8/9b//P///9T////////Ryqv/6P//9/f//////9H/////wf//3/////+y////////////9P/////////////9/+aw//8=";var Ha=.7,ea=11,xi=.491,ta=Ha*Ha,rc=1/(14.78*ta*Ha),Da=.0912,ks=12.8;function bi(e,t,o){let n=atob(yi),r=new Set;for(let m=0;m<e.length;m++){let f=e[m];f.slot=m,f.midX=f.dx*xi,f.midZ=f.dz*xi;let h=.071*(.13+.87*f.h/.351)*(1+.135*(f.k-.5)+.4*(f.flop/f.h-.267));f.sag=rc*h*n.charCodeAt(m)/255}function i(){r.clear();for(let m of e)m.freeX=m.freeZ=m.pullX=m.pullZ=m.skyX=m.skyZ=m.sky=0,m.opening=null}i();function c(m,f){let h=Be(m.slot/t),u=m.slot-h*t,a=me(0,h-ea),s=Te(o-1,h+ea),l=me(0,u-ea),b=Te(t-1,u+ea),x=.747+.678*(m.h-.27)+.174*m.k;for(let v=a;v<=s;v++)for(let p=l;p<=b;p++){let y=e[v*t+p];if(y.cut<=f)continue;let z=m.x-y.x,Z=m.z-y.z,V=z*z+Z*Z,q=z-y.midX,g=Z-y.midZ,S=q*q+g*g;if(V>=Da&&S>=ta)continue;if(S<ta){let K=1-S/ta,j=K*K*K*y.sag;y.pullX+=q*j,y.pullZ+=g*j}let R=y.opening;if(R||(R=y.opening={x:y.skyX,z:y.skyZ,y:y.sky,last:f,stamp:f,vx:0,vz:0},y.recorded=!1,r.add(y)),V<Da){let K=1-V/Da,j=K*K*x,D=.26*j/Math.sqrt(82e-5+V);R.x+=z*D,R.z+=Z*D,R.y+=.109*j}R.last=f}}function d(m,f=!1){for(let h of r){let u=h.opening,a=f||m-u.last>.849||h.cut<m-.08,s=me(0,m-u.stamp),l=a?1:1-Jt(-38*s);h.skyX+=(u.x-h.skyX)*l,h.skyZ+=(u.z-h.skyZ)*l,h.sky+=(u.y-h.sky)*l;let b=a?0:Jt(-ks*s),x=h.freeX-h.pullX,v=h.freeZ-h.pullZ,p=u.vx+ks*x,y=u.vz+ks*v;h.freeX=h.pullX+(x+p*s)*b,h.freeZ=h.pullZ+(v+y*s)*b,u.vx=(u.vx-p*ks*s)*b,u.vz=(u.vz-y*ks*s)*b,u.stamp=m,a&&(r.delete(h),h.opening=null,h.recorded=!1)}}return{expose:c,update:d,reset:i,work:r}}import*as vt from"../vendor/three.module.min.js";function oa(e,t,o){let n=(1-(e.z+Yt*.5)/Yt)*1.2,r=1-w(n-.03,n+.072,t.curtain?.front?1.2*t.curtain.front(e.x):t.end);return e.picked?r*(1-w(.037,.28,e.age+me(0,t.end))):r*(o.daisies[0]===e||o.phase==="ready"?1:w(0,.29,e.age))}function ic(e=!1){return e?[[.299,.473,.392,.673,-.147,.318],[.25,.185,.389,.693,-.083,.224]]:[[-2.683,-2.921,.445,.839,.679,2.91],[-.337,-2.942,.435,.632,.674,-.225],[2.866,-2.807,.461,.818,.649,.111],[1.287,-1.292,.43,.768,.658,-2.976],[-2.098,-1.337,.462,.936,.291,.22],[-.468,-1.932,.425,.755,.426,.599],[.893,-.386,.452,.513,.849,.257],[1.019,.217,.445,.495,.822,.023],[-1.956,-.657,.453,.894,.462,-.089],[-.744,-.634,.445,.875,.552,1.505],[1.948,-.987,.421,.61,.646,.551],[2.905,-2.409,.447,.824,.604,-.429],[-2.048,.605,.42,.905,.623,-1.814],[-.764,.646,.459,.681,.38,.966],[.864,.516,.443,.945,1.082,-.111],[1.638,.594,.441,.531,.599,.129],[-3.247,1.201,.454,.815,.61,.146],[-2.851,2.294,.446,.675,.583,.483],[.803,.764,.422,.367,1.167,.091],[1.404,1.01,.443,.627,.62,.098],[-3.041,3.035,.439,.887,.576,.237],[-.39,3.333,.397,.674,.541,.286],[-.786,3.161,.36,.57,.532,.156],[2.446,2.798,.457,.93,.576,-1.28]]}async function gi(e,t,o,n,r,i){let c=[b(),b(),b()],d=await jo("daisy",812,48.8,i?.297:.336),m=Array.from({length:46},()=>new vt.Matrix4),f={...e.uniforms,uBones:{value:m},uCount:{value:0},uOnlyArms:{value:0},uFinder:{value:new vt.Vector4(0,0,0,0)},uSettle:{value:0},uRoves:{value:!1},uBodyNap:{value:1.19}},h={...f,uCount:{value:1}},u=[],a=Array.from({length:28},()=>new vt.Matrix4),s=new vt.Sphere;function l(Q,E,N,te=!1){let ee=new vt.InstancedBufferGeometry;ee.setIndex(Q.index),ee.boundingSphere=Q.boundingSphere,Object.assign(ee.attributes,Q.attributes);let G=E==="LINT",$=G||E==="FLEECE",H=new vt.ShaderMaterial({uniforms:E==="CAST"?h:f,defines:te?{[E]:1,VELVET:1}:{[E]:1},vertexShader:La,fragmentShader:E==="CAST"?"void main(){gl_FragColor=vec4(1.);}":Ta,transparent:$,depthWrite:!$}),ne=G?new vt.LineSegments(ee,H):new vt.Mesh(ee,H);if(ne.frustumCulled=!1,$&&(ne.renderOrder=G?6:5),G&&!i){let ce=2*Be(ee.index.count*.0128);te?ee.setDrawRange(ce,ee.index.count-ce):ee.setDrawRange(0,ce)}N.add(ne),u.push([ne,E==="FLEECE"?2:1,E==="CAST",te])}l(d.plain,"FABRIC",t),l(d.plush,"FLEECE",t),l(d.ends,"LINT",t),l(d.caster,"CAST",o),i||l(d.ends,"LINT",t,!0);function b(){let Q=new vt.Mesh(new vt.PlaneGeometry(.989,.989,6,6),new vt.ShaderMaterial({uniforms:{uAmount:{value:1},uTime:e.uniforms.uClock},blending:vt.AdditiveBlending,transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));return Q.renderOrder=9,t.add(Q),Q}let x=ic(i),v=new Float32Array(x.length),p=new vt.Quaternion,y=new vt.Vector3,z=new vt.Quaternion,Z=new vt.Euler,V=new vt.Vector3,q=new vt.Vector3,g={x:-2.998,z:3.661,fold:0,v:0,wait:0,pin:!0};function S(Q,E){let{x:N,z:te}=g,ee=0,G=($,H,ne,ce,_,I,Y)=>{let F=N-$,B=te-H;if(F*F+B*B>1.34)return;let le=ie(F*ne+B*ce,_,I);ee=me(ee,1-w(Y,Y+.086,He(F-le*ne,B-le*ce)))};if(r.deck.z>2.827&&r.deck.x<-2.127){let $=k(r.angle),H=A(r.angle),ne=N-r.deck.x,ce=te-r.deck.z,_=qe(ne*H-ce*$),I=ne*$+ce*H,Y=(ve,Ke,ge)=>He(me(0,ve+ge),me(0,Ke+ge))-ge,F=Y(qe(_-.283)-.054,qe(qe(I+qt.offset)-qt.radius)-.117,.031),B=Y(_-.278,qe(I)-.329,.131),le=Y(_-.194-.033*r.progress(),qe(I+.448)-.115,.032),pe=Te(F,B,le);ee=1-w(.01,.083,pe)}if(n.trainers)for(let $ of n.trainers){let H=$.shoe;H&&H.up<.238&&G(H.left,H.front-.059,H.a,H.b,-.103,.109,.171)}if(Q.y<.36&&Q.z>3.21&&Q.x<-2.48&&G(Q.x,Q.z,k(Q.yaw),A(Q.yaw),-.147,.22,.134),ee>.921?g.wait=.072:g.wait>0&&(g.wait-=E,ee=1),ee>=g.fold)g.fold=ee,g.v=0;else{let $=Math.exp(-14.16*E),H=g.fold-ee,ne=g.v+14.16*H;g.fold=ee+$*(H+E*ne),g.v=$*(g.v-14.16*E*ne),g.fold<1e-4&&(g.fold=g.v=0)}}let R=x.map(()=>({x:0,z:0,dx:0,dz:0,hold:0,rest:0,load:0,ease:0}));function K(){v.fill(-1),g.fold=g.v=g.wait=0;for(let Q of R)Q.x=Q.z=Q.dx=Q.dz=Q.hold=Q.rest=Q.load=Q.ease=0}function j(Q,E,N){if(!(N>0))return;i||S(Q,N);let te=k(Q.yaw),ee=A(Q.yaw),G=1-w(.192,.409,Q.y),$=n.stance||r;if(n.end<0&&!i)for(let ce of r.daisies)Zr(ce,$,N,r.blade!==!1);let H=N>1/45?2:1,ne=N/H;for(let ce=0;ce<x.length;ce++){if(v[ce]>=0)continue;let _=R[ce],[I,Y]=x[ce],F=I-Q.x,B=Y-Q.z,le=ie(F*te+B*ee,-.14,.228),pe=0;if(n.trainers&&qe(I-$.x)<.919&&qe(Y-$.z)<.919)for(let be of n.trainers){let J=be.shoe;if(!J)continue;let P=I-J.left,T=Y-J.front,X=He(P*J.b-T*J.a,me(0,qe(P*J.a+T*J.b)-.097)),xe=1-w(.16,.284,X);pe=me(pe,xe);let de=I-$.x,O=Y-$.z,se=de-.111*be.s*A($.angle),ue=O+.111*be.s*k($.angle),oe=Te(He(se,ue),He(.46*se+.54*P,.46*ue+.54*T));pe=me(pe,.74*(1-w(.151,.304,oe)))}pe>.97?_.ease=.047:_.ease>0&&(_.ease-=N,pe=1),_.load=me(pe,_.load*Math.exp(-11*N)),_.load<5e-4&&(_.load=0);let ve=0,Ke=0,ge=0;if(G&&F*F+B*B<.412){let be=He(F-le*te,B-le*ee),J=G*(1-w(.114,.315,be));if(J>.004){_.hold||(_.hold=F*ee-B*te<0?-1:1);let P=.191*J,T=(1-w(.161,.32,be))*_.hold;ve=P*(ee*T+.19*te),Ke=P*(-te*T+.19*ee),ge=J,_.rest=.312}}for(let be of E){let J=I-be.x,P=Y-be.z,T=J*J+P*P;if(T>.163||be.up<.004)continue;let X=Math.sqrt(T),xe=be.up*(1-w(.229,.399,X));if(xe>ge){let de=xe*.182/me(.05,X);ve=de*J,Ke=de*P,ge=xe}}if(!ge&&_.rest<=0&&Math.abs(_.dx)+Math.abs(_.dz)+Math.abs(_.x)+Math.abs(_.z)<3e-4)continue;_.rest-=N,_.rest<=0&&(_.hold=0);let Oe=22+21*ge,Ce=Math.exp(-ne*Oe*(1.08+.48*ge));for(let be=0;be<H;be++)_.dx=(_.dx+ne*Oe*Oe*(ve-_.x))*Ce,_.dz=(_.dz+ne*Oe*Oe*(Ke-_.z))*Ce,_.x+=_.dx*ne,_.z+=_.dz*ne}}function D(Q){for(let E=0;E<x.length;E++){let[N,te]=x[E];v[E]<0&&r.isCut(N,te)&&(v[E]=Q)}}let L=new vt.Vector3,M=new vt.Vector3,U=new vt.Vector3;function C(Q,E,N,te){let ee=0,G=0,$=0,H=0,ne=0;function ce(I,Y,F,B,le,pe,ve=null,Ke=null,ge=null){let Oe=n.reduced?0:k(E*1.7+pe*13);if(ve?(Z.set(ve.rx,ve.ry,ve.rz,"YXZ"),q.set(ve.x,F,ve.z)):(Z.set(le+.102*Oe,pe,.084*A(pe)+.056*Oe,"YXZ"),q.set(I+.009*Oe,F,Y+.004*Oe)),z.setFromEuler(Z),Ke?.pin){let P=1.571*Ke.fold;q.z+=.119*k(P),q.y-=.12*(1-A(P)),z.premultiply(p.setFromAxisAngle(y.set(1,0,0),2.032*Ke.fold))}else if(Ke){let P=Math.hypot(Ke.x,Ke.z);P>3e-4&&(q.x+=Ke.x,q.z+=Ke.z,q.y-=Te(.236,P*P*6.94),z.premultiply(p.setFromAxisAngle(y.set(Ke.z/P,0,-Ke.x/P),P*4.16)))}if(Ke?.load){let P=Ke.load,T=w(.25,.959,P);q.y=fe(q.y,-.022,T),z.slerp(p.setFromAxisAngle(y.set(0,1,0),pe),T),B*=1-.365*T}if(q.y<=-.018)return;V.setScalar(B),s.center.set(q.x,q.y-.139*B,q.z),s.radius=.317*B+.031;let Ce=N.intersectsSphere(s),be=Ce?m[ee++]:a[$++],J=(e.scale||2048)*B*.203/me(.002,q.distanceTo(Q.position));if(be.compose(q,z,V),(Ke||ve)&&(be.elements[3]=q.x-I,be.elements[11]=q.z-Y),Ce&&!i&&(ve||J>53)){let P=ve?1:w(53,112,J),T=ve?J:J*.724;H=me(H,T);let X=n.visit,xe=X&&X.d===ge,de=0;xe&&(de=w(-.124,-.012,E-X.contact)*(X.off?1-w(0,.085,E-X.off):1)),be.elements[7]=P+de;let O=ne++;if(O!==ee-1){let se=m[O];m[O]=be,m[ee-1]=se}}if(ve){let P=c[G++];P.position.copy(q),P.visible=!0;let T=q.distanceTo(Q.position),X=ie(B*.73)*fe(.378,1,w(1.23,3.964,T));if(!i&&te&&n.lens?.project&&T>.456){let xe=n.lens.project;if(xe(L.copy(te)),xe(M.copy(q)),M.z<1&&L.z<1&&qe(M.x-L.x)<1.32){let de=He(Q.aspect*(M.x-L.x),M.y-L.y),O=.181*Q.projectionMatrix.elements[5]/me(.31,-U.copy(q).applyMatrix4(Q.matrixWorldInverse).z);X*=.273+.727*w(.926,2.514,de/O)}}P.material.uniforms.uAmount.value=X*w(.017,.278,F)}}for(let I of c)I.visible=!1;if(!i&&n.end<1.34)for(let I of r.daisies){if(I.picked&&I.age>.34)continue;let Y=oa(I,n,r);if(Y<.001)continue;let F=xs(n,I);F.y<-.008||ce(I.x,I.z,F.y+(I.picked?.314*(1-Y):0),F.scale*Y,.7,0,F,null,I)}for(let I=0;I<x.length;I++){let[Y,F,B,le,pe,ve]=x[I],Ke=v[I]<0?1:1-w(0,.091,E-v[I]);if(Ke<=.001)continue;let ge=n.stance?.angle??r.angle,Oe=ie((Y-r.deck.x)*k(ge)+(F-r.deck.z)*A(ge),-.98,.242),Ce=He(r.deck.x+Oe*k(ge)-Y,r.deck.z+Oe*A(ge)-F),be=i?0:1-w(.294,.589,Ce);if(!i)for(let J of r.daisies){let P=(Y-J.x)**2+(F-J.z)**2;P<.101&&(be=me(be,(1-w(.052,.101,P))*oa(J,n,r)))}ce(Y,F,B*Ke*(1-be*.79),le*Ke*(1-be*.56),pe+be*1.32,ve,null,R[I])}i||ce(g.x,g.z,.109,.609,1.171,.75,null,g);for(let I=0;I<$;I++)m[ee+I].copy(a[I]);let _=ee+$;for(let[I,Y,F,B]of u){if(I.geometry.instanceCount=Y*(F?_:B?ne:ee),B){let le=.031+.969*w(26,331,H),pe=I.geometry;pe.setDrawRange(pe.drawRange.start,2*Be((pe.index.count-pe.drawRange.start)*.5*le))}I.visible=I.geometry.instanceCount>0}f.uCount.value=me(1,ee),h.uCount.value=me(1,_)}return K(),{show:C,reset:K,step:D,brush:j,bows:R,sprig:g,down:v,glow:c[0],glows:c,flowers:x}}var Ut=e=>({value:e}),cc=new Uint32Array(Uint8Array.from(atob(ni),e=>e.charCodeAt(0)).buffer),Ks=new Int8Array(4),lc=new Uint32Array(Ks.buffer);function qi(e,t,o,n){let r=e.wake,i=e.press||0;t[o]=e.x,t[o+1]=e.z,t[o+2]=(e.h-(r?r.y:0))*(1-i),t[o+3]=e.r,n&&e.shear?(t[o+4]=e.shear.x,t[o+5]=e.shear.z):(t[o+4]=e.dx+(e.pushX||0)+(r?r.x:0)+e.freeX,t[o+5]=e.dz+(e.pushZ||0)+(r?r.z:0)+e.freeZ),t[o+6]=e.w,t[o+7]=e.flop,t[o+8]=e.roll,t[o+9]=e.c,t[o+10]=e.k,t[o+11]=e.cut,t[o+12]=e.h,t[o+13]=e.dx,t[o+14]=e.dz,t[o+15]=n?e.until:i;let c=e.perch;if(c){let d=w(0,c.span,c.elapsed);t[o+16]=c.p.x+d*c.pin.x,t[o+17]=c.p.y+d*c.pin.y,t[o+18]=c.p.z+d*c.pin.z,t[o+19]=c.radius}else t[o+19]=0;return Ks[0]=ie(_t(e.skyX*86),-127,127),Ks[1]=ie(_t(e.skyZ*86),-127,127),Ks[2]=Te(127,_t(e.sky*86)),Ks[3]=r?_t(127*r.foot):0,lc[0]}function wi(e){e.lighting=qi(e,e.row,0,!1),e.recorded=!(e.wake||e.perch||e.opening||e.press||e.pushX||e.pushZ)}function cn(e,t=!1,o=!1){let n=new ot.InstancedInterleavedBuffer(new Float32Array(e*20),20),r=new ot.InstancedBufferAttribute(new Int8Array(e*4),4,!0),i=new ot.InstancedBufferAttribute(new Uint8Array(e*4),4,!0),c=new Uint32Array(i.array.buffer),d=new Uint32Array(r.array.buffer),m=[n,r,i];for(let p of m)p.setUsage(ot.DynamicDrawUsage);let f=[],h=0;function u(p){["root","tip","seed","repose","guest"].forEach((z,Z)=>p.setAttribute(z,new ot.InterleavedBufferAttribute(n,4,4*Z))),p.setAttribute("dome",i),p.setAttribute("bank",r),f.push(p)}function a(p){c[h]=cc[p.slot],t?d[h]=qi(p,n.array,20*h,!0):(n.array.set(p.row,20*h),d[h]=p.lighting),h++}let s=o?new Array(e):null;function l(p){p.sun<0&&(p.sun=h,s[h++]=p),n.array.set(p.row,20*p.sun),d[p.sun]=p.lighting}function b(p){let y=p.sun,z=s[--h];y!==h&&(s[y]=z,z.sun=y,n.array.set(z.row,20*y),d[y]=z.lighting),p.sun=-1}function x(p=!1){(!o||p)&&(h=0)}function v(){if(h)for(let p of m)p.clearUpdateRanges(),p.addUpdateRange(0,h*(p.stride||4)),p.needsUpdate=!0;for(let p of f)p.instanceCount=h}return{add:u,put:a,keep:l,drop:b,start:x,finish:v,get count(){return h}}}function uc(e,t=!1,o=!0){let n=t?2:no,r=t?2:Yt,i=_t(n/.083),c=_t(r/.083),d=e.isCut(0,Ft-1e-4)?e.rows-2:e.rows-1,m=[],f=rt(777101);if(t)for(let u=0;u<c;u++)for(let a=0;a<i;a++){let s=((a+f(.033,.974))/i-.5)*n,l=((u+f(.033,.974))/c-.5)*r,b=.34*f(.75,1.25),x=f(.0197,.0248),v=k(s*7.2+l*1.6)*1.8+k(l*7.95-s*1.77)*1.72+k(6.5*(s+l))*.684+f(-.934,.934),p=f(.244,.613),y=f(-.032,.032),z=k(s*3.53-l*8.16)*.324+.236*k(12.5*l-7*s),Z=-.702+.18*v+.587*z,V=p*b*A(Z),q=p*b*k(Z),g=b*(.076+.399*f()**1.868),S=f(),R=f(0,Re),K=f(),j=ie(K*1.27-.119);b+=(.425-b)*.289*j,g+=.033*b*w(.237,.511,l),m.push({x:s,z:l,h:b,r:x,dx:V,dz:q,w:y,flop:g,roll:R,c:S,k:K,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:Te(d,Be((l+Ft)/.04))*e.cols+Be((s+Ht)/.04)})}else{let u=atob(ti),a=0,s=()=>u.charCodeAt(a++);for(let l=0;l<c;l++)for(let b=0;b<i;b++){let x=((b+s()/255)/i-.5)*n,v=((l+s()/255)/c-.5)*r,p=s()*367e-6-.0468,y=s()|s()<<8|s()<<16,z=s()|s()<<8,Z=.255+(y&511)*(.17/511),V=Z*(y>>9&511)*.001,q=(y>>18|(z&31)<<6)*3e-4-.3072,g=(z>>5)*3e-4-.3072;f(),f(),f();let S=f(.0197,.0248);f(),f(),f(),f();let R=f(),K=f(0,Re),j=f(),D=Te(d,Be((v+Ft)/.04))*e.cols+Be((x+Ht)/.04);m.push({x,z:v,h:Z,r:S,dx:q,dz:g,w:p,flop:V,roll:K,c:R,k:j,wake:null,perch:null,press:0,pushX:0,pushZ:0,cut:1e6,id:D})}for(let[l,b,x,v]of oi)Object.assign(m[l],{c:b,k:x,r:v})}if(t){let u=(a,s,l,b,x,v,p,y,z,Z,V,q=.0246)=>{let g=m[s*i+a];Object.assign(g,{x:l,z:b,h:x,dx:v,dz:p,w:y,flop:z*x,k:Z,c:V,r:q,id:Te(d,Be((b+Ft)/.04))*e.cols+Be((l+Ht)/.04)})};if(u(12,18,.004,.502,.424,.077,-.019,-.031,.443,.948,.193,.0247),u(13,17,.112,.461,.423,.172,-.053,-.027,.392,.866,.173,.0246),u(13,20,.113,.672,.314,.139,-.067,-.03,.406,.711,.278,.0249),u(12,16,.049,.366,.379,.02,-.099,-.022,.472,.491,.235,.0244),u(12,17,.016,.425,.391,.093,-.116,-.015,.213,.537,.164,.0245),u(13,18,.095,.526,.412,.102,-.151,-.004,.307,.912,.65,.0248),u(14,17,.19,.45,.362,.107,-.041,.006,.268,.737,.677,.0247),u(14,18,.242,.517,.384,.126,-.061,.009,.246,.682,.153,.0245),u(12,19,.048,.595,.323,.049,-.095,-.007,.351,.478,.657,.0244),u(12,20,.019,.737,.287,.078,-.086,.007,.458,.538,.499),u(12,21,.037,.809,.296,.121,-.083,.007,.484,.74,.568),u(15,18,.325,.533,.327,.135,-.035,.011,.223,.37,.782,.0237),u(15,17,.315,.456,.345,.081,-.097,.015,.278,.287,.197),u(15,19,.321,.618,.368,.173,-.079,-.012,.147,.821,.165),u(13,19,.128,.639,.355,.124,-.059,-.017,.408,.473,.32,.0241),u(12,15,.011,.299,.414,.081,-.105,.007,.203,.456,.612,.0246),u(15,16,.312,.356,.316,.113,-.128,.018,.298,.82,.405),u(12,11,.028,-.029,.309,.058,-.144,.002,.193,.734,.33),u(12,12,.034,.038,.355,.095,-.084,.022,.331,.721,.219),u(12,13,.026,.129,.349,.071,-.129,-.012,.267,.537,.121),u(12,14,.007,.18,.352,.006,-.134,-.017,.22,.751,.154,.0246),u(14,20,.244,.742,.265,.162,-.06,.017,.302,.65,.538),u(13,16,.119,.359,.415,.061,-.074,-.017,.177,.636,.138,.0248),u(14,19,.248,.607,.422,-.003,.059,-.031,.214,.354,.215,.0241),u(11,7,-.036,-.368,.261,-.023,-.023,.003,.092,.873,.651,.022),u(11,8,-.029,-.291,.261,-.023,-.023,.003,.092,.217,.318,.021),u(11,9,-.05,-.212,.261,-.023,-.023,.003,.092,.148,.813,.021),u(11,10,-.044,-.126,.261,-.023,-.023,.003,.092,.378,.672,.0215),u(11,11,-.044,-.06,.261,-.023,-.023,.003,.092,.493,.223,.0232),u(11,12,-.021,.029,.261,-.023,-.023,.003,.092,.196,.699,.0225),u(11,13,-.041,.101,.261,-.023,-.023,.003,.092,.234,.137,.0236),u(11,14,-.038,.237,.261,-.023,-.023,.003,.092,.533,.362,.0227),u(11,15,-.052,.33,.261,-.023,-.023,.003,.092,.688,.058,.0246),u(11,16,-.044,.397,.261,-.023,-.023,.003,.092,.297,.427,.0212),u(11,17,-.043,.466,.261,-.023,-.023,.003,.092,.838,.163,.0224),u(11,18,-.019,.559,.261,-.023,-.023,.003,.092,.41,.837,.0248),!o){let a=(s,l,b)=>{let x=m[s+i*l];x.pinned=b,x.room=b};a(12,18,.039),a(13,17,.071),a(12,16,.081),a(13,20,.145);for(let s=7;s<19;s++)a(11,s,.016)}}if(t&&typeof o=="string"){let u=atob(o),a=0,s=()=>u.charCodeAt(a++)<<24>>24;for(let l of m){let b=l.flop/l.h;l.x+=46e-5*s(),l.z+=46e-5*s(),l.h+=89e-5*s(),l.dx+=.00146*s(),l.dz+=.00146*s(),l.w+=74e-5*s(),l.flop=l.h*(b+.00249*s()),l.id=Te(d,Be((l.z+Ft)/.04))*e.cols+Be((l.x+Ht)/.04)}}let h=[];if(!t)for(let u of m){let a=u.x,s=u.z,l=qe(a+1.591-.233*(s-2.62));if(s<2.255||l>.988)continue;let b=(1-w(.325,.633,l+.188*w(3.241,3.464,s)*w(-1.246,-.873,a)))*w(2.26,2.773,s),x=k(u.roll+a*9.7),v=w(3.111,3.466,s),p=.077+.124*(s-2.635)-.052*v+.045*u.k+.023*x+.062*w(.798,1,u.c)+v*(.018+.046*x+.037*u.k),y=w(-1.247,-.867,a)*w(2.669,3.081,s),z=.6+.4*k(12.63*a+9.11*s+u.roll),Z=b*(1-y*(.991-.284*z))*ie(1-p/u.h);if(Z<=0)continue;let V=(.082+.042*u.c)*Z;h.push({q:u,pinch:Z,x:V*(.63+.57*x),z:V*(.35+.51*u.k)})}return{sx:i,sz:c,tufts:m,parked:h}}async function zi(e,t,o=!1,n=!0){let r=o?Xs({W:no,D:Yt,start:{x:-.36,z:.652,angle:Ze},ahead:1,cut:.74}):t.s,i=new ot.Group,c=new ot.Group;e.scene.add(i),e.casters.add(c);let d={...e.uniforms,uFeet:Ut(new ot.Vector2),uSole:Ut(Array.from({length:4},()=>new ot.Vector3(10,10,10))),uBar:Ut(new ot.Vector4),uLifts:Ut(new ot.Vector4(0,0,0,0)),uKnife:Ut(new ot.Vector2),uCord:Ut(Array.from({length:19},()=>new ot.Vector3(50,50,50))),uMuzzle:Ut(new ot.Vector3(50,50,50)),uHeap:Ut(new ot.Vector3(50,50,0)),uKnot:Ut(new ot.Vector3(50,50,0)),uSit:Ut(new ot.Vector3(50,50,0)),uPalm:Ut(new ot.Vector3(50,50,0)),uSpill:Ut(Array.from({length:3},()=>new ot.Vector2)),uHill:Ut(Array.from({length:3},()=>new ot.Vector3(50,50,0))),uBird:Ut(new ot.Vector3(50,50,0)),uStill:Ut(0),uZoom:Ut(o?.335:1),uHasMo:Ut(1)},{sx:m,sz:f,tufts:h,parked:u}=uc(r,o,n),a=new Float32Array(m*f*20);for(let ye=0;ye<h.length;ye++){let ke=h[ye];ke.row=a.subarray(ye*20,ye*20+20),ke.sun=-1,ke.recorded=!1,ke.lighting=0;let Xe=.141*(ke.c-.5),Je=3.863+ke.c*.768;ke.near2=(2.574-Xe)**2,ke.mid2=(2.381-Xe)**2,ke.limit2=(Je+.113)**2,ke.far2=(Je-.113)**2,ke.omit=(ke.k*461.22+ke.c*1.4)%1}let s=m*f,l=cn(s,!1,!o),b=cn(s),x=cn(s),v=cn(s),p=cn(s*2,!0),y=cn(s),z=cn(s),Z=cn(Math.min(816,s)),V=[l,b,x,v,p,y,z,Z],q=new Int16Array(6400),g=new Int16Array(s),S=new Uint8Array(s),R=new WeakMap,K=new Set;function j(){for(let ye of K)ye.press=ye.pushX=ye.pushZ=0;if(K.clear(),!o){if(r.time<2.29)for(let{q:ye,pinch:ke,x:Xe,z:Je}of u){let De=1-w(.046+.246*ye.k,1.306+.96*ye.c,r.time);ye.press=ke*De,ye.pushX=Xe*De,ye.pushZ=Je*De,ye.recorded=!1,K.add(ye)}for(let ye of r.daisies){let ke=oa(ye,t,r);ke>.001&&D(ye,ye.x,ye.z,.142,.34,.34,.077,ke)}for(let ye=0;ye<Fe.flowers.length;ye++){let ke=Fe.flowers[ye],Xe=Fe.down[ye],Je=Xe<0?1:1-w(0,.207,t.clock-Xe);if(Je>.001){let De=1-w(.4,.42,ke[2]);D(ke,ke[0],ke[1],fe(.049+.079*ke[3],.072,De),fe(.127+.102*ke[3],.117,De),ke[2]-.119+.026*De,.038,Je)}}}}function D(ye,ke,Xe,Je,De,Ie,nt,it){let pt=R.get(ye);if(!pt){pt=[];for(let Ee of h){let ut=Ee.x-ke,Ne=Ee.z-Xe;if(ut*ut+Ne*Ne>.43)continue;let Pe=ut+Ee.dx,Ge=Ne+Ee.dz,et=Te(He(Pe,Ge),He(ut+.55*Ee.dx,Ne+.55*Ee.dz),He(ut,Ne));if(et>=De)continue;let $e=nt/(.017+He(ut,Ne));pt.push({q:Ee,rx:ut*$e,rz:Ne*$e,w:1-w(Je,De,et)})}R.set(ye,pt)}for(let{q:Ee,rx:ut,rz:Ne,w:Pe}of pt){let Ge=Pe*it;Ee.press=me(Ee.press,Ge*me(0,1-(Ie+Ee.k*.018)/Ee.h)),Ee.pushX+=ut*Ge,Ee.pushZ+=Ne*Ge,Ee.recorded=!1,K.add(Ee)}}let L=vi(h,m,f),M=bi(h,m,f),U=gi(e,i,c,t,r,o),C=ii(e,r,d,o);i.add(C.group);let Q=hi(e,t,d,i,o?null:h,L);function E(ye,ke,Xe,Je,De=!1){let Ie=De&&!o?ai():Co(Xe);ke.add(Ie);let nt=Jn(d,Je,De,De&&!o),it=Xe.hairs?new ot.LineSegments(Ie,nt):new ot.Mesh(Ie,nt);return Xe.hairs&&(it.renderOrder=4),it.frustumCulled=!1,ye.add(it),it}let N=E(c,l,{coarse:!0},{FAR:1},!0),te=E(i,v,{coarse:!0},{FAR:1}),ee=E(i,x,{coarse:!0,middle:!0},{FAR:1,MID:1}),G=E(i,z,{hairs:!0,inPlay:!0,middle:!0,light:t.phone},{FAR:1,MID:1,HAIR:1}),$=E(i,b,{inPlay:!o,light:t.phone},{}),H=E(i,y,{coarse:!0,veil:!0},{VEIL:1});H.renderOrder=3;let ne=E(i,y,{hairs:!0,inPlay:!o,light:t.phone},{HAIR:1}),ce;function _(){let ye=Co({inPlay:!0,hairs:!0,down:!0});Z.add(ye),ce=new ot.LineSegments(ye,ne.material),ce.renderOrder=ne.renderOrder,ce.frustumCulled=!1,i.add(ce)}let I=E(i,p,{tips:!0},{TIP:1}),Y=E(i,p,{tips:!0,hairs:!0},{TIP:1,HAIR:1});E(c,p,{tips:!0},{TIP:1},!0);let{attributes:F,parameters:B}=C.surface.geometry,{widthSegments:le,heightSegments:pe,width:ve,height:Ke}=B,ge=new Uint8Array(F.position.count);for(let ye=0;ye<ge.length;ye++)ge[ye]=_t(127+F.position.getY(ye)*1e5);let Oe=new ot.DataTexture(ge,le+1,pe+1,ot.RedFormat);Oe.needsUpdate=!0,d.uNapRise=Ut(Oe),d.uBed=Ut(new ot.Vector2(ve,Ke));let Ce=new ot.InstancedBufferGeometry().copy(new ot.PlaneGeometry(5,5,5,5));p.add(Ce);let be=new ot.Mesh(Ce,new ot.ShaderMaterial({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}));if(be.frustumCulled=!1,be.renderOrder=2,i.add(be),!o){let ye=new ot.InstancedBufferGeometry().copy(new ot.PlaneGeometry(1,1));l.add(ye);let ke=new ot.Mesh(ye,new ot.ShaderMaterial({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`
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
      `}));ke.frustumCulled=!1,ke.renderOrder=2,i.add(ke)}let J=new ot.Frustum,P=new ot.Matrix4,T=new Float64Array(18),X=new Set,xe=0,de=!0,O=!0,se=1,ue=new Array(r.cols*r.rows),oe=[];for(let ye of h)(ue[ye.id]??=[]).push(ye);function W(ye){if(ue[ye])for(let ke of ue[ye])oe.push(ke)}let ae=(ye,ke)=>ye.slot-ke.slot;function he(ye){oe.length=0,C.refresh(ye,W,!!t.curtain),oe.sort(ae);for(let ke of X)Se(ke.x,ke.z)||(ke.until=ye,X.delete(ke));for(let ke of ye<xe?h:oe)if(ke.cut>ye&&r.mask[ke.id*4])if(ke.cut=ye,ke.recorded=!1,t.curtain&&ke.k<.053&&He(ke.x-r.deck.x,ke.z-r.deck.z)>.54&&He(ke.x-r.x,ke.z-r.z)>.4&&Q.emit(ke.x,ke.h*.84,ke.z,.73*k(ke.roll),.63+1.17*ke.c,.44+.67*A(ke.roll),ke.roll,ke.c,ke.r*.84,.68+.83*(.5+.5*k(37*ke.c))),o||M.expose(ke,ye),Se(ke.x,ke.z)){if(!o){let Xe=ke.x-r.deck.x,Je=ke.z-r.deck.z,De=.633/me(.23,He(Xe,Je));ke.shear={x:ke.dx*1.3+De*(Je-.447*Xe),z:ke.dz*1.3-De*(Xe+.447*Je)}}ke.until=1e6,X.add(ke)}else ke.until=-1e6;Fe.step(ye),de=!1,xe=ye}function re(){X.clear();for(let ye of h)ye.cut=1e6,ye.until=-1e6,ye.shear=null,ye.recorded=!1,ye.sun=-1;for(let ye of V)ye.start(!0);M.reset(),L.reset(),Fe.reset(),Q.reset(),C.reset(),de=!0,xe=0,o&&Ve()}function ze(ye,ke=r){o||((t.area>0||t.end>=0&&t.end<1.32)&&(de=!0),M.work.size&&M.update(t.clock),de&&he(t.clock),L.step(t,ke.angle,ye),Q.step(ye,ke))}function Se(ye,ke){return o?qe(ye)>.986||qe(ke)>.986?!1:!r.isCut(ye+.082,ke)||!r.isCut(ye-.082,ke)||!r.isCut(ye,ke+.082)||!r.isCut(ye,ke-.082):!r.isCut(ye+.074,ke)||!r.isCut(ye-.074,ke)||!r.isCut(ye,ke+.074)||!r.isCut(ye,ke-.074)}function Ve(ye=0){r.mask.fill(0);let ke=(Je,De)=>ye;for(let Je=0,De=0;Je<r.mask.length;Je+=4,De++){let Ie=(De%r.cols+.5)*.04-Ht,nt=(Be(De/r.cols)+.5)*.04-Ft;Ie>=ke(Ie,nt)||(r.mask[Je]=255,r.mask[Je+2]=128,r.mask[Je+3]=Ie<-.4&&Ie>-.76?0:255)}he(-16);let Xe=[[-.222,.274,.467,.208,1.434],[-.131,.427,.73,.373,1.186],[-.129,.211,-.478,.613,1.019],[-.12,.092,-.346,.219,1.145],[-.115,-.267,.861,.42,1.054],[-.148,-.069,-.282,.196,.802],[-.119,-.42,.865,.521,.631],[-.105,.287,.774,.431,.431]];for(let[Je,De,Ie,nt,it]of Xe)Q.emit(Je,.01876,De,0,0,0,Ie,nt,.0171,it,!0)}function We(ye,ke,Xe=!0){d.uClock.value=ke;let Je=ye.position,De=me(0,qe(Je.x)-Ht,qe(Je.z)-Ft),Ie=w(1.9,3.47,De);if(d.uZoom.value=o?.335:t.phone?fe(.955,.605,Ie):fe(fe(.811,.92,dn(t)),.598,Ie),d.uStill.value=t.reduced?1:0,d.uHasMo.value=Xe?1:0,d.uKnife.value.set(r.width()*.5,L.air),!o&&t.end<2&&t.axles?d.uLifts.value.fromArray(t.axles):d.uLifts.value.setScalar(0),Xe){let Pe=o?r:t.stance||r;d.uFeet.value.set(Pe.x,Pe.z),d.uBar.value.set(Pe.x+k(Pe.angle),Pe.z+A(Pe.angle),k(Pe.angle),A(Pe.angle))}else d.uFeet.value.set(16,16),d.uBar.value.set(16,16,1,0);for(let Pe=0;Pe<4;Pe++){let Ge=d.uSole.value[Pe];Xe&&t.soles?Ge.copy(t.soles[Pe]):Ge.set(10,10,10)}de&&he(ke),ke-xe>.052&&(C.refresh(ke),xe=ke),J.setFromProjectionMatrix(P.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse));for(let Pe of V)Pe.start();j();let nt=0;for(let Pe of J.planes)T[nt++]=Pe.normal.x,T[nt++]=Pe.normal.z,T[nt++]=-.37-Pe.constant-.15*Pe.normal.y;let it=Je.x,pt=Je.z,Ee=d.uZoom.value**2,ut=o||t.detail>=2?0:(ye.projectionMatrix.elements[5]/.062)**2;q.fill(-1);let Ne=0;for(let Pe=0;Pe<h.length;Pe++){let Ge=h[Pe],{x:et,z:$e,cut:ft}=Ge;if(se<1&&!Ge.perch&&Ge.omit>se){Ge.sun>=0&&l.drop(Ge);continue}let mt=ke<ft+.08;if(mt?o?(Ge.row=a.subarray(Pe*20,Pe*20+20),Ge.recorded=!1,wi(Ge),l.put(Ge)):(!Ge.recorded||Ge.sun<0)&&(wi(Ge),l.keep(Ge)):Ge.sun>=0&&l.drop(Ge),!mt&&ke>=Ge.until+.08)continue;let dt=it-et,kt=pt-$e,Zt=(dt*dt+kt*kt)*Ee,Dt=ft<=ke&&ke<Ge.until+.08&&Zt<13.1044;if(!mt&&!Dt||T[0]*et+T[1]*$e<T[2]||T[3]*et+T[4]*$e<T[5]||T[6]*et+T[7]*$e<T[8]||T[9]*et+T[10]*$e<T[11]||T[12]*et+T[13]*$e<T[14]||T[15]*et+T[16]*$e<T[17])continue;if(Dt){p.put(Ge);let xo=et+.037*k(Ge.roll),Ao=$e+.041*A(Ge.roll);Ge.k>(o?.729:.867)&&r.isCut(xo,Ao)&&p.put({...Ge,x:xo,z:Ao,h:Ge.h*.887,r:Ge.r*.806,roll:Ge.roll+1.9,k:1.09-Ge.k})}if(!mt)continue;let Qt=0;if(Zt<Ge.near2){Qt=1,y.put(Ge);let xo=Je.y-Ge.h*.746;dt*dt+kt*kt+xo*xo<ut*Ge.r*Ge.r&&Z.count<816&&(ce||_(),Z.put(Ge))}Zt>Ge.mid2&&(Zt<Ge.limit2&&(Qt|=2,z.put(Ge)),Zt>Ge.far2&&(Qt|=4)),S[Pe]=Qt;let St=Te(6399,Zt*24|0);g[Pe]=q[St],q[St]=Pe,St>Ne&&(Ne=St)}for(let Pe=0;Pe<=Ne;Pe++)for(let Ge=q[Pe];Ge!==-1;Ge=g[Ge]){let et=S[Ge],$e=h[Ge];et&1&&b.put($e),et&2&&x.put($e),et&4&&v.put($e)}for(let Pe of V)Pe.finish();ce&&(ce.visible=Z.count>0),C.pressure(ke),C.wisps(ye,J),Fe.show(ye,ke,J,d.uMuzzle.value),Q.sync(J,ye)}function Le(ye){i.visible=c.visible=ye}function Me(ye=1){se=ye}let Fe=await U;return re(),{group:i,cast:c,s:r,tufts:h,tuft:Z,near:b,middle:x,far:v,lip:p,all:l,show:We,step:ze,reset:re,visible:Le,swatch:Ve,refresh:he,sunlight:M,brush:L,snippets:Q,flowers:Fe,floorCloth:C,uniforms:d,amount:Me}}import*as It from"../vendor/three.module.min.js";var qo=we(.129,.002,-1.703),ki=.0763,Ya=2.8,na=[0,27,46,62,76,89,103,119,144];function wn(e){let t=(e-Ya)*60;if(t<0)return-1;if(t>=144)return 9;for(let o=0;o<8;o++)if(na[o+1]>t)return o+(t-na[o])/(na[o+1]-na[o]);return 8}function sa(e){let t=ki+e*Ze*.25;return{radial:we(A(t),0,k(t)),tangent:we(-k(t),0,A(t)),scale:e%2?.974:1}}var fc=we(0,1,0);function pc(e){let t=[],o=[],n=[],r=[],i=rt(e?14091:11073),c=[],d=[],m=[],f=[];function h(s,l,b,x,v,p){let y=i(0,Re),z=6,Z=[],V=[],q=0;for(let g=0;g<=l;g++){let S=g/l,R=s(S),K=Z[g-1];g&&(q+=R.distanceTo(K)),Z.push(R);let j=s(Te(1,S+.001)).sub(s(me(0,S-.001))).normalize(),D=j.clone().cross(fc).normalize(),L=D.clone().cross(j).normalize(),M=b(S)*(1+.036*k(q*53+y)+.027*k(q*24+9*y)),U=y+q*Re*x;V.push({x:R,z:j,y:D,u:L,t:S,r:M,a:U})}for(let g=0;g<=1;g++){let S=t.length/3;for(let R=0;R<=l;R++){let{x:K,z:j,y:D,u:L,t:M,r:U,a:C}=V[R],Q=C+Ze*g,E=A(Q),N=k(Q),te=p*(g?.973:1.028)*(1+.025*k(C*.53));for(let ee=0;ee<z;ee++){let G=ee*Re/z,$=A(G),H=k(G),ne=L.clone().multiplyScalar(E*$-N*H).addScaledVector(D,N*$+E*H),ce=K.clone().addScaledVector(L,.385*U*E).addScaledVector(D,.385*U*N).addScaledVector(ne,.657*U),_=ne.addScaledVector(j,-H*.385*U*Re*x).normalize();t.push(...ce.toArray()),o.push(..._.toArray()),n.push(M,v,.632+.368*w(-.78,.35,$),te);let I=S+R*z+ee,Y=I+(ee===z-1?1-z:1);R&&r.push(I,I-z,Y-z,I,Y-z,Y)}}}for(let g=0;g<l;g++){let S=i(2,6)|0,R=i(.13,2*Ze),K=i(.046,.38),j=i(-.2,.2),D=i(.318,1.259);for(let L=0;L<=S;L++){let{x:M,z:U,y:C,u:Q,t:E,r:N,a:te}=V[Te(g+L,l)],ee=L/S,G=k(Ze*ee),$=R+j*L+.25*te,H=Q.clone().multiplyScalar(A($)).addScaledVector(C,k($)),ne=M.clone().addScaledVector(H,(.788+(.208+K)*G)*N);L&&f.push(c.length/3-1,c.length/3),c.push(...ne.toArray()),d.push(...H.toArray()),m.push(E,v,.984,p*D)}}}if(e)h(b=>{let x=1-b,v=.418*x+.011,p=b*5.28*Re,y=Re*(b-.462*b*b)*152,z=.007*A(y)+.013*k(5*p+.6),Z=v+z;return we(A(p)*Z,.039+.082*(1-x*x)+.013*k(y)+.005*A(p*3),k(p)*Z)},1091,b=>.055*(.875+.104*k(b*286)+.054*A(b*390))*(.3+.7*w(0,.012,b)),5.63,0,1);else for(let s=-5;s<=5;s++){let l=s/5,b=qe(l),x=i(0,6),v=i(.976,1.032);h(z=>{let Z=.334+z*(1.247-.323*(1-Math.sqrt(1-.999*l*l))-.0011*s),V=k(z*Ze),q=.078+.171*k(z*Ze*.625)**1.78+.096*z,g=l*q+.019*k(z*6.28)+.003*A(21*z+x),S=.015+.014*V**.37+.013*V*(1-l*l)+.004*A(x+15*z)-.067*(w(.955,1,z)+w(.055,0,z));return we(Z,S,g)},105,z=>(.017+.016*Te(1,k(z*Ze)**.3*1.37)+.006*z)*v,i(4.121,5.826),l,i(.954,1.019))}let u=(s,l)=>new It.Float32BufferAttribute(s,l);function a(s,l,b,x){let v=new It.InstancedBufferGeometry;v.setAttribute("position",u(s,3)),v.setAttribute("normal",u(l,3)),v.setAttribute("stitch",u(b,4)),v.setIndex(x);let p=new Float32Array(32);for(let y=0;y<8;y++){let{radial:z,scale:Z}=sa(y);p.set(e?[1,0,1,0]:[z.x,z.z,Z,y],4*y)}return v.setAttribute("path",new It.InstancedBufferAttribute(p,4)),v.instanceCount=e?1:8,v}return[a(t,o,n,r),a(c,d,m,f)]}var dc=`
  uniform vec3 uCentre;
  uniform float uBloom;
  uniform bool uMiddle;
  attribute vec4 stitch,path;
  #ifndef CAST
  varying vec3 vWorld,vN;
  varying vec4 vStitch;
  #endif
  void main(){
    vec3 p=position;
    float t=uBloom-path.w;
    vec3 dir=normal;
    if(uMiddle){
      p.y*=.696;dir.y*=1.29;
      float k=smoothstep(7.24,8.09,uBloom+.261*stitch.x);
      p.y+=-.254*(1.-k)+.053*sin(k*3.14159);
      p.xz*=.867+.133*k;
      p.y+=.006*sin(p.z*16.);
    }else{
      mat2 spin=mat2(path.xy,-path.y,path.x);
      float pin=.562+.291*stitch.x+.152*abs(stitch.y);
      float k=smoothstep(pin-.16,pin+.087,t);
      p.x*=path.z;
      p.z*=.344+.656*k;
      p.z+=.023*sin(p.x*4.51+path.w);
      // The threads draw tight as the needle disappears. When the
      // pull releases, the satin lies just proud of the cut pile.
      float pressed=smoothstep(.34,.78,t-.28*stitch.x);
      p.y*=1.-.442*pressed;
      dir.y*=1.+.648*pressed;
      p.y+=-.151*(1.-k)+.055*sin(k*3.14159);
      p.xz=spin*p.xz;
      dir.xz=spin*dir.xz;
    }
    #ifndef CAST
      vWorld=uCentre+p;
      vN=dir;vStitch=stitch;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(uCentre+p,1.);
  }`,mc=`
  varying vec3 vWorld,vN;
  varying vec4 vStitch;
  uniform bool uMiddle,uFibres;
  ${Ot}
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
  }`;function Ki(e){let t={...e.uniforms,uCentre:{value:qo},uBloom:{value:0}},o=[];for(let n of[0,1]){let r=pc(n);for(let[i,c]of[["cloth",0],["fluff",1],["cast",0]]){let d=i==="cast",m=i==="fluff",f=d?{CAST:1}:{},h=new It.ShaderMaterial({defines:f,vertexShader:dc,fragmentShader:d?"void main(){gl_FragColor=vec4(1.);}":mc,uniforms:{...t,uMiddle:{value:n>0},uFibres:{value:m}},blending:m?It.NormalBlending:It.NoBlending,transparent:m,side:It.DoubleSide,depthWrite:!m}),u=m?new It.LineSegments(r[c],h):new It.Mesh(r[c],h);u.frustumCulled=!1,m&&(u.renderOrder=2),o.push({mesh:u,kind:n}),(d?e.casters:e.scene).add(u)}}return n=>{let r=wn(n);t.uBloom.value=r,e.uniforms.uSatin?.value.set(qo.x,qo.z,ki,r);for(let{mesh:i,kind:c}of o)i.visible=r>(c?6.92:.25),i.visible&&!c&&(i.geometry.instanceCount=Te(8,1+Be(r)))}}var hc=[[6.083,6.217,6.394,6.468,6.67],[6.654,6.756,6.96,7.048,7.25],[7.182,7.378,7.66,7.829,8.109]];function Ua(e){let t=0,o=0,n=0,r=.293;for(let i=0;i<3;i++){let[c,d,m,f,h]=hc[i],u=je(d,m,f,h,e);o+=u,n+=je(c,d,d,m-.077,e),r+=[.135,.184,.288][i]*w(d,m,e),t+=[.046,.072,.139][i]*w(f,h,e),t-=[0,.046,.072][i]*w(d,m,e)}return{length:r,slack:t+.044*n,strain:o,urge:n}}function vc(e){let t=je(11.866,12.779,14.443,15.311,e),o=je(12.381,13.062,13.882,14.687,e),n=w(13.077,13.882,e),r=je(13.112,13.24,13.68,13.85,e);return{glance:t,reach:o,sweep:n,press:r}}var Ba=e=>w(9.194,10.127,e);function Si(e,t=e,o=!1){let n=k(e*2.619),r=vc(o?0:e),{strain:i,urge:c,length:d}=Ua(e),m=w(4.713,5.351,e),f=w(4.947,5.519,e),h=je(5.376,5.494,5.563,5.75,e),u=je(4.741,5.103,5.251,5.663,e),a=je(5.968,6.189,6.226,6.631,e),s=1-w(8.536,9.721,e),l=je(5.112,5.616,8.42,9.618,e),b=je(6.253,6.476,6.631,6.827,e),x=je(7.314,7.536,7.988,8.285,e),v=je(7.286,7.642,7.795,8.21,e),p=.411*je(6.749,6.964,7.037,7.217,e)+.807*x+.353*v,y=je(7.396,7.716,8.054,8.49,e),z=y*k((e-7.656)*Re*3.472),Z=je(8.208,8.487,8.618,8.923,e),V=je(8.616,8.909,8.959,9.343,e),q=w(8.761,9.178,e),g=Ba(e),S=w(9.682,10.56,e),R=w(8.851,9.919,e),K=wn(e),j=je(2.79,3.124,4.624,4.992,e),D=je(5.679,6.122,6.231,6.749,e),L=.054*c-.029*i,M=je(8.121,8.58,9.257,9.862,e),U=.104*r.glance-.055+.131*j+.079*b-.047*i-.133*x-.046*y-.106*Z-.131*S-.109*v,C=t>=2.642&&t<2.762||t>=5.41&&t<5.53||t>=7.003&&t<7.123||t>=7.806&&t<8.016||t>=8.484&&t<8.604||t>=9.942&&t<10.062||t>=11.66&&(t-11.66)%5.472<.12,E=fe(-.933-.24*j+.133*j*A(.785*K)-.126*j*n,-.077,m)+.138*l+.119*i+.117*D+.807*M+.197*x+.216*v-.15*V+.168*R-.464*je(8.65,9.337,9.614,10.083,e),N=fe(fe(E,.776+.026*n+.04*je(9.72,10.079,10.294,10.773,e),S),1.044-.097*r.sweep,r.glance),te=fe(.29+.105*j*A(K*Re),.36,m)+.168*D+.104*c+.213*i-.168*y-.213*Z+.116*z+.232*M-.218*S-.127*R+.11*V+.153*je(9.138,9.511,9.856,10.218,e)-.162*v+.017*n+.105*h+.766*r.glance,ee=fe(-.057,.291,f)+.039*h-.158*a-.077*c+.065*i-.043*y+.029*z-.032*v+.077*Z-.125*V+.096*R-.051*S+.013*n-.149*r.glance,G=.312+.436*f+.05*i+.246*y+.179*S,$=.116+.963*b-.272*c+.448*i+.496*y+.224*S+.151*v,H=.157+.836*a+.315*i+.099*y-.322*Z+.253*S,ne=.141*h+.176*L+.083*z-.095*Z-.029*n,ce=-.17*je(4.91,5.201,5.288,5.677,e)-.069*M+.091*V-.027*n,_=je(6.071,6.311,7.999,8.307,e)*(.36*d+.715*i);return{stroke:r,down:f,impact:h,bend:u,weight:l,knees:s,lean:ee,tilt:U,look:N,nod:te,grin:G,lift:$,query:H,blink:C,shrug:Z,breath:n+z*1.5,trail:ce,curl:ne,hitch:_,laugh:p,dip:V,rock:z,grab:q>0?q:-1,mug:g}}import*as zo from"../vendor/three.module.min.js";var Wi=-.579;var yc=`
  varying vec3 vWorld,vN;
  varying float along;
  uniform float uFlash;
  void main(){
    vec3 V=normalize(cameraPosition-vWorld);
    vec3 n=normalize(vN),R=reflect(-V,n);
    float side=pow(1.-abs(dot(V,n)),2.);
    float sky=smoothstep(-.18,.29,R.y);
    vec3 light=mix(vec3(.225,.251,.234),vec3(.693,.811,.956),sky);
    light+=vec3(.347,.243,.151)*(1.-smoothstep(.16,.568,abs(R.y)));
    light*=.522+.48*smoothstep(-.61,.63,sin(R.x*9.+R.z*3.+R.y*5.));
    float a=abs(R.x*.89+R.y*.48+R.z*.37-.261);
    float b=abs(R.x*.312-R.z*.763-.30);
    vec3 glint=vec3(1.,.973,.921);
    light+=glint*(1.44*exp(-21.*a)+.69*exp(-26.*b)+.58*side);
    light+=glint*.765*exp(-17.*abs(along-uFlash));
    light+=vec3(.874,.923,1.04)*pow(max(0.,dot(R,normalize(vec3(-.765,.516,.326)))),15.);
    gl_FragColor=vec4(light*vec3(.928,.971,1.03),1.);
  }`,xc=`
  varying vec3 vWorld,vN;
  varying float along;
  void main(){
    vWorld=(modelMatrix*vec4(position,1.)).xyz;
    vN=mat3(modelMatrix)*normal;along=position.y;
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  }`;function Li(e,t){let o=Ki(t),n=new zo.BufferGeometry,r=wr(n),i={uFlash:{value:0}},c=new zo.Mesh(n,new zo.ShaderMaterial({uniforms:i,vertexShader:xc,fragmentShader:yc,side:zo.DoubleSide})),d=new zo.Mesh(n,new zo.MeshBasicMaterial({side:zo.DoubleSide}));t.scene.add(c),t.casters.add(d),c.matrixAutoUpdate=d.matrixAutoUpdate=!1;let m=.033,h=Fn(t,{...{colour:[1.015,.994,.956],glow:.096,turns:5.818,radius:m,sides:7,cast:!0},capacity:182}),u=we(),a=we(0,1,0),s=we(),l=we(),b=we(),x=we(),v=we(),p={eye:x,mid:b};function y(Z){o(Z);let V=wn(Z),q=V>=0&&V<8;c.visible=d.visible=q;let g=t.uniforms.uDent?.value;if(g&&(g.z=g.w=0),!q){h.visible(!1);return}let S=Be(V),R=V-S,{radial:K,tangent:j,scale:D}=sa(S),L=.332,M=.657,U=1.955+.088*A(S*.875),C=-.79*Math.pow(qe(K.z),5);function Q(ve){let Ke=(Ze-.43)*.245/((M-L)*.176);if(ve<L)return .039+.176*(ve/L)**(Ke*L);if(ve>M)return Ze-.039-.176*((1-ve)/(1-M))**(Ke*(1-M));let ge=(ve-L)/(M-L),Oe=Te(ge,1-ge),Ce=.149,be=(Ze-.43)*(.245*Oe+.755*(Oe<Ce?.5*Oe*Oe/Ce:Oe-Ce*.5)/(1-Ce));return .215+(ge<.5?be:Ze-.43-be)}let E=ve=>C*je(.239,.481,.521,.799,ve),N=ve=>ve<.5?.346:1.529*D;function te(ve){let Ke=Q(ve),ge=E(ve),Oe=(-.901+U*k(Ze*ve))*k(Ke)/A(Ke);return qo.clone().addScaledVector(K,N(ve)+Oe*A(ge)).addScaledVector(j,Oe*k(ge))}if(R<=L||R>=M)b.copy(te(R));else{let ve=M-L,Ke=(R-L)/ve,ge=1-Ke,Oe=Ce=>te(Ce+1e-4).sub(te(Ce-1e-4)).multiplyScalar(5e3*ve);b.copy(te(L)).lerp(te(M),Ke*Ke*(1+2*ge)).addScaledVector(Oe(L),Ke*ge*ge).addScaledVector(Oe(M),-Ke*Ke*ge)}b.y=-.901+U*k(Ze*R);let ee=Q(R),G=E(R),$=K.clone().multiplyScalar(A(G)).addScaledVector(j,k(G)),H=j.clone().multiplyScalar(A(G)).addScaledVector(K,-k(G));u.copy(a).multiplyScalar(A(ee)).addScaledVector($,k(ee));let ne=$.clone().multiplyScalar(A(ee)).addScaledVector(a,-k(ee)),ce=-.643+.313*k(4.426*R+S*.86)+.074*A(S*Ze*.25);if(s.copy(ne).multiplyScalar(A(ce)).addScaledVector(H,-k(ce)),l.crossVectors(s,u).normalize(),x.copy(b).addScaledVector(u,Wi),g){let ve=N(R),Ke=je(0,.068,.107,.271,R)+.628*je(.169,.261,.283,.412,R),ge=je(.536,.723,.78,.901,R)+.58*je(.78,.908,.934,1,R);g.set(qo.x+ve*K.x,qo.z+ve*K.z,.058*Ke-.049*ge,Ke+ge)}c.matrix.makeBasis(s,u,l).setPosition(b),d.matrix.copy(c.matrix),c.matrixWorldNeedsUpdate=d.matrixWorldNeedsUpdate=!0,i.uFlash.value=.858-R*1.631,v.copy(qo).addScaledVector(K,.346),v.y=-.032;let _=je(.252,.539,.676,.962,R),I=me(0,x.y);if(Object.assign(p,{i:S,u:R,tip:b.clone().addScaledVector(u,.75)}),R<.21||R>.981){h.visible(!1);return}let Y=1-w(.302,.481,R);v.x-=Y*l.x*.106,v.z-=Y*l.z*.106;let F=ie(x.distanceTo(v)),B=w(.598,.893,R),le=v.clone().lerp(x,.343).addScaledVector(a,.627*_+.029).addScaledVector(j,.247*_*k(2.766*S+.83)).addScaledVector(K,-.253*_).addScaledVector(l,-.183*Y).sub(v),pe=x.clone().addScaledVector(l,-(.071+.273*F+.161*Y)*(1-.45*B)).sub(x);h.lay(182,(ve,Ke,ge)=>{if(ge<=116){let be=ge/116,J=1-be;ve.copy(v).lerp(x,be*be*(1+2*J)).addScaledVector(le,3*be*J*J).addScaledVector(pe,3*J*be*be).addScaledVector(j,.089*k(be*Ze)**2*_*A(3.366*be+2.766*S));return}let Oe=(ge-116)/66,Ce=Oe*Oe;ve.copy(x).addScaledVector(l,.266*k(Oe*Ze*.795)+.083*Oe).addScaledVector(j,.181*Ce*k(4.733*Oe-4.219*R)).addScaledVector(u,-.344*Ce).addScaledVector(K,-.329*Ce),ve.y+=Ce*(.062*_-.491*I-.357*w(.742,.946,R))+.062*Ce*k(Oe*8.21)},m,0,{ring:116,up:s,direction:l})}function z(Z,V){if(Z<Ya||Z>5.32)return;let q=wn(Z),g=Be(q-.227);if(g>=0&&g<8&&wn(Z-V)<g+.227){let S=sa(g).radial;e.note?.("pull",qo.x+S.x,qo.z+S.z,2.19)}}return y(-1),{show:y,step:z,ready:r,silverware:c,shadow:d,sample:p,line:h}}var At={chest:1,rump:2,head:3,eyes:4,closed:5,chin:6,nose:7,ears:[8,9],whiskers:[10,11],tail:26},Ti=[0,.234,.121];var Zi=[0,.149,.075],Vi=[0,.136,-.098],aa=[0,.163,-.173],Ia=.278,Rn=15,Aa=[[.055,.146,.08],[.059,.091,.065],[.057,.034,.103]],Ea=[[.059,.133,-.107],[.067,.081,-.142],[.064,.034,-.123]],qn=(e,t)=>(t?12:18)+(e>0?3:0);var ji=.02316062,Qa=[[-16.9,10.5,60.1],[-39.2,10.5,53.9],[-53.6,10.5,35.7],[-70.1,10.5,19.4],[-58,10.5,-.4],[-36,10.5,6.8],[-17.4,20.7,16],[-10.2,40.2,26.3],[-14.2,56.5,10.3],[-11.8,45,-9.7],[-19.9,29.9,-25.3],[-22.5,10.5,-13],[-4.1,10.5,1.1],[10.5,10.5,19],[30.1,22.8,19.4],[51.2,29.6,12.5],[47.8,36.2,-9.4],[30.6,51.7,-7.7],[23.1,49,14],[6.6,32.9,11.9],[4,29,-10.8],[3.2,10.7,-25],[4.3,20.3,-46.1],[-1.6,42.4,-42.2],[-16.3,57.9,-33.2],[-31.6,56.6,-15.9],[-37.1,43.4,2.3],[-40.9,33.1,22.8],[-27.7,20.1,36.7],[-6.1,12.4,40],[16.9,10.5,41.8],[39.6,10.5,36.8],[58.8,10.5,24],[72,10.5,4.9],[65,12.1,-17.1],[48,17,-32.1],[25.4,16.8,-27.1],[24.9,10.5,-4.8],[47.2,10.5,1.2]];var Dn=120,wt=38,Oi=.9/wt,ra=10.13,lo=we(),Ci=.0113,Ni=([e,t,o])=>we(1.506+(.875*e-.484*o)*.001,t*.001,2.767+(.484*e+.875*o)*.001),bc=()=>Qa.map(Ni),Gi=Ni(Qa[wt]);function gc(e,t){e.y>=Ci||(e.y=Ci,t.y=e.y,t.x=fe(t.x,e.x,.354),t.z=fe(t.z,e.z,.354))}function Mi(e,t,o,n,r,i){if(e.y>r)return;let c=(e.x-t)/n,d=(e.z-o)/i,m=c*c+d*d;if(m>=1)return;let f=.999/Math.sqrt(me(.01,m));e.x=t+n*c*f,e.z=o+i*d*f}function Pi(e,t,o){let n=Math.ceil((ra-e)*Dn),r=new Float32Array((n+1)*(wt+1)*3),i=[],c=[],d=bc(),m=we(),f=we(),h=0;for(let L=0;L<=wt;L++){let M=L/wt,U=t(we(),M),C=(1-M)*(1-M),Q=U.clone().add(we(2.16*C,-2.233*C,-.934*C).multiplyScalar(1/Dn));i.push(U),c.push(Q)}function u(){for(let L of i)L.toArray(r,h),h+=3}u();let a=we();function s(L){let M=i[L],U=i[L+1],C=lo.subVectors(U,M),Q=C.length();if(Q<1e-6)return;let E=L===wt-1?1:.5,N=E*(1-Oi/Q);M.addScaledVector(C,N),E<1&&U.addScaledVector(C,-N)}function l(){for(let L=2;L<=wt;L++){let M=i[L-2],U=i[L];lo.subVectors(M,U);let C=lo.lengthSq();if(C<.0397*.0397){let Q=.417*(.0397/Math.sqrt(me(1e-7,C))-1);M.addScaledVector(lo,Q),L<wt&&U.addScaledVector(lo,-Q)}}}let b=we(),x=we(),v=.0227;function p(L,M=v){for(let U=4;U<=2*wt;U++){let C=U>>1,Q=U%2;Q?b.lerpVectors(L[C],L[C+1],.5):b.copy(L[C]);for(let E=U-4;E>=0;E--){let N=E>>1;if(Math.abs(L[N].x-b.x)>.038)continue;E%2?x.lerpVectors(L[N],L[N+1],.5):x.copy(L[N]),lo.subVectors(b,x);let te=lo.lengthSq();if(te>=M*M)continue;let ee=.551*(M/Math.sqrt(me(1e-10,te))-1);Q?(L[C].addScaledVector(lo,ee*.614),C+1<wt&&L[C+1].addScaledVector(lo,ee*.614)):C<wt&&L[C].addScaledVector(lo,ee),E%2?(L[N].addScaledVector(lo,-ee*.614),L[N+1].addScaledVector(lo,-ee*.614)):L[N].addScaledVector(lo,-ee)}}}let y=we(),z=we(),Z=0;function V(L){for(;Z<L;){let M=++Z,U=e+M/Dn,C=w(9.249,9.986,U),Q=o(f,U);for(let N=0;N<wt;N++){let te=i[N],ee=c[N];y.subVectors(te,ee).multiplyScalar(fe(.972,.836,C)),ee.copy(te),te.add(y),te.y-=10.362/(Dn*Dn),N>0&&(a.addVectors(i[N-1],i[N+1]).multiplyScalar(.5).sub(te),te.addScaledVector(a,.117*(1-C)));let G=N/wt,$=w(9.072-.126*G,9.936-.218*G,U);$>0&&(z.copy(d[N]),z.y+=.018*k(N*1.678)*$*(1-$),te.lerp(z,.014*$+.551*C*C))}i[wt].copy(Q);for(let N=0;N<24;N++){N<22&&(l(),N%4===1&&p(i));for(let te=0;te<wt;te++)s(N%2?te:wt-te-1);if(N%4===0||N===23)for(let te=0;te<wt;te++){let ee=i[te];Mi(ee,1.174,2.238,.173,.228,.146),Mi(ee,1.412,2.524,.176,.213,.166),gc(ee,c[te])}}let E=w(9.717,ra,U);if(E>0)for(let N=0;N<=wt;N++)i[N].lerp(d[N],E);u()}}let q=we(),g=we(),S=we(),R=we(),K=Array.from({length:wt+1},()=>we()),j=(L,M)=>(L*(wt+1)+M)*3;function D(L,M){let U=ie((L-e)*Dn,0,n),C=Be(U),Q=Te(n,C+1);C<n&&V(Q);let E=w(9.688,ra,L),N=fe(.999*Oi,ji,E);for(let ee=0;ee<=wt;ee++){let G=K[ee];C===n?G.copy(d[ee]):(G.fromArray(r,j(C,ee)),G.lerp(m.fromArray(r,j(Q,ee)),U-C))}y.subVectors(M,K[wt]);for(let ee=wt-6;ee<=wt;ee++)K[ee].addScaledVector(y,((ee-wt+6)/6)**2);function te(ee,G){let $=G*wt,H=Be($),ne=$-H,ce=ne*ne,_=ce*ne;return q.copy(K[me(0,H-1)]),g.copy(K[H]),S.copy(K[Te(wt,H+1)]),R.copy(K[Te(wt,H+2)]),ee.set(0,0,0).addScaledVector(q,.5*(-_+2*ce-ne)).addScaledVector(g,.5*(3*_-5*ce+2)).addScaledVector(S,.5*(-3*_+4*ce+ne)).addScaledVector(R,.5*(_-ce)),ee.y=me(.009,ee.y),ee}for(let ee=0;ee<5;ee++){ee>0&&L<ra&&p(K,.0211-.00178*E);for(let G=wt-1;G>=0;G--){let $=K[G],H=K[G+1],ne=lo.subVectors($,H);$.copy(H).addScaledVector(ne,N/me(1e-5,ne.length())),$.y=me(.0091,$.y)}if(ee===2||ee===3){let G=0;b.copy(K[0]);for(let $=1;$<=144;$++)te(x,$/144),G+=b.distanceTo(x),b.copy(x);N*=.9/me(.001,G)}}return te}return{sample:D,stack:r,goal:d,advance:V}}import*as Xi from"../vendor/three.module.min.js";var Fi=[-1,1],wc=we(0,0,-1),qc=ct(Ti),zc=[[0,0,0],[.004,.033,-.04],[.018,.088,-.077],[.036,.145,-.074],[.073,.188,-.045],[.106,.171,-.027],[.115,.132,-.019]].map(e=>we(...e)),kc=[[0,0,0],[-.032,-.035,-.037],[-.091,-.059,-.044],[-.139,-.063,-.011],[-.172,-.052,.036],[-.178,.003,.072],[-.177,.05,.085]].map(e=>we(...e)),Kc=[[0,0,0],[-.043,-.008,-.028],[-.098,.003,-.028],[-.15,.021,-.004],[-.197,.061,.031],[-.227,.11,.054],[-.225,.164,.077]].map(e=>we(...e)),Sc=[[0,0,0],[-.004,.03,-.043],[-.017,.065,-.072],[-.019,.112,-.081],[-.012,.151,-.054],[.015,.158,-.014],[.032,.14,.026]].map(e=>we(...e)),Wc=[[0,0,0],[-.003,.052,-.049],[.003,.09,-.076],[.018,.133,-.087],[.029,.179,-.065],[.055,.211,-.016],[.061,.218,.039]].map(e=>we(...e)),Lc=[[0,0,0],[.007,.049,-.017],[.012,.098,-.024],[.013,.15,-.013],[.037,.181,.036],[.067,.171,.085],[.096,.126,.122]].map(e=>we(...e)),Tc=[[0,0,0],[.007,.052,.012],[.028,.098,.041],[.07,.132,.073],[.114,.12,.104],[.149,.067,.121],[.162,.013,.135]].map(e=>we(...e)),Zc=[[0,0,0],[.033,.021,.039],[.066,.034,.088],[.095,.031,.139],[.095,.001,.191],[.063,-.04,.226],[.013,-.084,.235]].map(e=>we(...e)),Vc=[[0,0,0],[.019,-.027,.042],[.023,-.064,.096],[.004,-.094,.137],[-.045,-.107,.157],[-.104,-.11,.162],[-.164,-.113,.146]].map(e=>we(...e));function jc(e,t,o){let{sit:n,stretch:r,bow:i,curl:c,time:d,twitch:m,trail:f,air:h,fan:u}=o,a=zc.map(p=>p.clone());for(let p=0;p<a.length;p++){let y=a[p],z=p/(a.length-1);y.lerp(kc[p],fe(n,o.tailSit??n,z)).lerp(Sc[p],r).lerp(Wc[p],i),o.tip&&y.lerp(Kc[p],o.tip),y.x+=(k(3.36*d-2*z)*.035+u*.069+f*.063)*z*z,y.y+=z*((.009+.018*h)*k(d*5.1-3*z)+.043*m*z),y.z-=me(0,z-.4)*.032*h,y.y+=.012*k(d*6.17-4.205*z)*h*z,y.y-=h*.022*m*z*z;let Z=o.arch||0;y.y+=Z*(.021*z-.196*(z-.5)**2*me(0,2*z-1)),y.z+=Z*(.281*me(0,z-.79)**2-.02*k(z*Ze)),y.x*=1-.306*h*z,y.z+=i*z*z*(.063*k(8.29*d-2.8*z)-.047*o.pull),c>0&&(y.lerp(Lc[p],w(.041,.287,c)),y.lerp(Tc[p],w(.287,.464,c)),y.lerp(Zc[p],w(.464,.721,c)),y.lerp(Vc[p],w(.721,.989,c)),y.y+=w(.597,.961,c)*w(.381,.809,z)*(.1355-t.y),y.y+=m*c*w(.65,.99,z)*.019),y.add(t)}let s=new Xi.CatmullRomCurve3(a);s.arcLengthDivisions=48;let l=Ue(),b=wc.clone(),x=Ue(),v=we();for(let p=0;p<=Rn;p++){let y=p/Rn,z=s.getPointAt(y),Z=s.getTangentAt(y);x.setFromUnitVectors(b,Z),l.premultiply(x),b.copy(Z),v.fromArray(aa),v.z-=y*Ia,e[At.tail+p].copy(at(v,z,l))}}function Hn(e,t={}){let o=e.bones,n={sit:0,stretch:0,bow:0,curl:0,press:0,time:0,tilt:0,nod:0,look:0,ears:0,left:0,right:0,blink:!1,twitch:0,trail:0,fan:0,air:0,inhale:0,step:0,walk:0,pull:0,reach:0,fold:0,rake:0,trailLeg:0,...t},{sit:r,stretch:i,bow:c,curl:d,press:m,time:f,tilt:h,nod:u,look:a,blink:s,inhale:l,step:b,walk:x,pull:v,reach:p,fold:y,rake:z,trailLeg:Z}=n,V=n.chase||0,q=n.arch||0,g=we(0,.149+.006*l,.075),S=we(0,.136,-.098),R=we(0,.234+.006*l,.121),K=(E,N,te)=>E.lerp(we(...N),te);K(g,[0,.143+.006*l,.037],r),K(S,[0,.101,-.034],r),K(R,[0,.243+.005*l,.074],r),K(g,[0,.143,.079],i),K(S,[0,.128,-.105],i),K(R,[0,.196,.148],i),K(g,[0,.093+.011*v,.092],c),K(S,[0,.174-.026*v,-.095],c),K(R,[0,.131+.026*v,.161-.013*v],c),K(g,[-.019,.094+.0058*l,.021],d),K(S,[.087,.11+.0047*l,-.022],d),K(R,[-.126,.119+.0022*l,.093],d),S.z-=.019*V,S.y+=.011*V,g.z+=.013*V,R.y+=.013*V,R.z+=.018*V,S.z+=.016*q,S.y-=.032*q,g.y+=.023*q,R.y+=.026*q,R.z-=.002*q;let j=x*(.009-.008*A(b*2));g.y+=j-.058*m,S.y+=.008*x-.042*m-.028*y+.043*Z,R.y+=j+p*.013-.075*m,R.z+=.022*m,R.y+=.0152*je(.456,.704,.82,.987,d);let D=Ue(-.136*q-.418*r+.203*c+.094*m,-.741*d,0),L=Ue(-.181*q-.269*r+.04*i,-1.526*d,.234*d);o[At.chest].copy(at(ct(Zi),g,D,we(1+.043*l+.134*d+.062*i+.051*c-.087*q,1-.067*d+.021*l+.128*i+.043*c-.145*q,1))),o[At.rump].copy(at(ct(Vi),S,L,we(1+.034*l+.19*d+.078*i-.087*q,1-.116*r-.118*d+.03*l+.106*i-.105*q,1)));let M=o[At.head],U=u+.349*c+.191*m+.026*d+.062*i,C=Ue(U,a+.321*d,h+.388*d-.02*r);M.copy(at(qc,R,C,we(1-.041*d,1-.041*d,1-.041*d)));for(let E=At.eyes;E<At.tail&&E<12;E++)o[E].copy(M);o[s||d>.702?At.eyes:At.closed].copy(jt),o[At.chin].multiply(Rt(we(0,.203,.191),Ue(.221*v))),o[At.nose].multiply(Rt(we(0,.22,.19),Ue(.04*k(f*11.21)+.054*v)));for(let[E,N]of Fi.entries()){let te=n.ears+(N<0?n.left:n.right);o[At.ears[E]].multiply(Rt(we(N*.076,.277,.139),Ue(.318*te-.343*m,N*(.337*te+.129*c),-N*(te*.367+.216*i+.286*d))));let ee=w(-.311,-.699,U)*r;o[At.whiskers[E]].multiply(Rt(we(.031*N,.202,.197),Ue(.135*v+.239*ee,N*(.06*k(10.9*f+N)+.264*i+.223*ee),-N*(.104*v+.17*ee))));for(let G of[!0,!1]){let $=qn(N,G),[H,ne,ce]=(G?Aa:Ea).map(se=>ct(se,N)),_=H.clone().applyMatrix4(o[G?At.chest:At.rump]);G&&(_.z+=.021*i);let I=b+(G?0:Ze*.804)+(N>0?Ze:0),Y=k(I),F=me(0,-A(I)),B=ce.clone();B.z+=x*Y*.067,B.y+=x*F*F*.039,K(B,G?[.036*N,.034,.108]:[.078*N,.031,-.023],r),K(B,G?[.053*N,.069-N*.011,.21+.012*N]:[.056*N,.046-N*.011,-.218+.012*N],i),K(B,G?[.064*N,.034,.202+.012*N]:[.085*N,.034,-.127-.014*N],c),K(B,G?[-.087+N*.025,.034,.125-.007*N]:[.051+.02*N,.035,.016+.038*N],d),B.z+=m*(G?.023:.051)+y*.063,G?(B.y-=.043*z,B.z+=.012*z):(B.y+=.042*Z-.014*i+-.011*N*Z,B.z-=.011*Z+.012*i*(.5+.5*Z)),G&&(B.y+=.033*p*(1-c),B.z+=.016*p),B.z+=V*(G?.034+.011*N:-.047-.004*N),B.y+=V*(G?.016-.004*N:.007+.009*N);let le=N*(n.lead||1);B.z+=q*(G?.039*le-.023*N:.005+.037*le-.008*N),B.y+=q*(G?.019*le+.015*N-.015:.012*le+.002*N-.041),B.x+=q*N*(G?.0061:.0038);let pe=n.prints?.[$];pe&&B.lerp(pe.p,pe.weight??1);let ve=G?.204*w(.624,.961,d):0;B.y-=.034*ve;let Ke=B.clone().sub(_),ge=1-(pe?.weight??(pe?1:0)),Oe=.163+.034*V;if(Ke.length()>Oe&&ge>0){let se=Ke.length();B.addScaledVector(Ke,(Oe/se-1)*ge)}let Ce=B.clone().sub(_),be=Ce.length();Ce.normalize();let J=we(N*(.244+.347*d),0,G?-1:(r+d-.34)*2.354);J.addScaledVector(Ce,-J.dot(Ce)).normalize();let P=_.clone().lerp(B,.489),T=ie(Math.sqrt(me(1e-6,.068*.068-.25*be*be)),.009,.053);if(P.addScaledVector(J,T),!G){let se=_.clone().lerp(P,.417),ue=H.clone().lerp(ne,.52);K(se,[.066*N,.078,-.012],r),K(se,[.074*N,.121,-.108],c),K(se,[.067+.009*N,.082,.04+.044*N],d),K(P,[.078*N,.058,-.052],r),K(P,[.064-.018*N,.064,.034*N-.021],d),o[N<0?42:43].copy(at(ue,se,Ue(.11*i-.13*c-.091*r,-1.25*d,.345*d)))}o[$].copy(go(H,ne,_,P)),o[$+1].copy(go(ne,ce,P,B));let X=(G?.118-.094*N:2.315)*i+(G?.835*z:.141*Z)+F*x*.42,xe=pe?fe(X,pe.angle,pe.weight??1):X,de=pe?.yaw!=null?fe(-.445*d+.099*N,pe.yaw,pe.weight??1):-.445*d+.099*N,O=1+V*.117+q*.052;o[$+2].copy(at(ce,B,Ue(xe,de,0),we(O,O*(1-ve),O)))}}let Q=ct(aa);return Q.y+=.007*q,jc(o,Q.applyMatrix4(o[At.rump]),n),M}function Yn(e){return we(0,.202,.2134).applyMatrix4(e.bones[At.head]).applyMatrix4(e.root.matrixWorld)}function Ss(e,t=1){let o=je(-.062,.243,.678,1.21,e);return{stretch:o,air:je(-.034,.24,.74,1.117,e),press:.698*je(-.46,-.224,-.14,.052,e)+.663*je(.93,1.087,1.124,1.411,e),reach:je(-.123,.175,.536,.865,e),trailLeg:je(-.006,.18,.276,.518,e)+.824*je(.699,1,1.048,1.204,e),rake:.533*je(.562,.84,.943,1.06,e),fold:.688*je(.481,.779,.846,1.116,e),nod:-.14+.271*k(Ze*e-.981),tilt:.075*t,ears:-.27*o+.427*je(.876,1.088,1.14,1.34,e),twitch:.679*k(5.18*e-1.1),fan:.36*t,blink:e>1.002&&e<1.145}}function ia(e,t){let o=t.uniforms.uPads.value,n=0,r=t.uniforms.uBrush?.value;if(r)for(let[i,c]of r.entries()){let d=i?Rn-1:Rn-5;c.fromArray(aa),c.z-=Ia*d/Rn,c.applyMatrix4(e.bones[At.tail+d]).applyMatrix4(e.root.matrixWorld)}for(let i of[!0,!1])for(let c of Fi){let d=o[n++].fromArray((i?Aa:Ea)[2]);d.x*=c,d.applyMatrix4(e.bones[qn(c,i)+2]).applyMatrix4(e.root.matrixWorld)}}var ln=8+2/12,Oc=we(1.731,.002,2.63),Ji=1.313;function Ri(e,t,o,n,r,i){let{strain:c,urge:d,length:m,slack:f}=Ua(n),h=w(5.761,6.013,n),u=je(5.49,5.748,5.853,6.046,n),a={time:n,bow:h,pull:c,inhale:r,tilt:.086+.16*d-.167*c,nod:-.147*c-.343*h+.063*d+.113*u,look:-.459-.237*c+.086*d-.121*u,press:.056*d,ears:.38*c+.189*d,left:.384*u,walk:1-h,step:n*Re*2.49,blink:n>=7.001&&n<=7.108||n>=7.738&&n<7.843,twitch:.539*c-.618*d,fan:.186+.146*c,reach:.53*c+.39*d};if(n<5.777){let V=n<5.211?(n-4.71)/.423:(n-5.332)/.352,q=ie(V),g=je(-.321,-.189,-.104,.066,V)+je(.917,1.104,1.173,1.358,V),S=4*q*(1-q);Object.assign(a,{bow:0,stretch:.81*S,air:S,walk:1-S,step:V*Re,nod:.18*q,reach:S,press:g*.62,ears:S*.284,fan:.11})}Hn(e,a);let s=.014*je(6.213,6.287,6.319,6.414,n)+.024*je(6.707,6.832,6.861,6.989,n)+.041*je(7.374,7.505,7.542,7.681,n);e.root.position.set(0,.002+s,0),e.root.rotation.set(0,Ji-.169*c,0,"YXZ"),e.root.updateMatrixWorld();let l=Yn(e),b=me(.02,m-f-.012-.028*(1-w(6.05,6.294,n))),x=Vt(me(.003,b*b-(t.y-l.y)**2)),v=t.clone().add(we(-.931*x,l.y-t.y,.365*x)),p=e.root.position;if(p.x=v.x-l.x,p.z=v.z-l.z,n<6.022){let V=o<5.22,q=V?(o-4.71)/.423:(o-5.332)/.352,g=ie(q),S=4*g*(1-g),R=fe(-2.536,.748,ie((o-4.632)/1.194)),K=o>5.826?.748+.091*w(5.826,6.012,o):R,j=w(5.821,6.04,o);p.x=fe(K,p.x,j),p.y+=(V?.133:.079)*S,p.z=fe(2.583+.148*k((o-4.793)*3.24),p.z,w(5.34,6.04,o)),e.root.rotation.y=fe(1.304+.147*k(3.754*n),Ji,w(5.09,5.862,n))}e.sync(),i&&n>=6.083&&n<ln&&(a.prints=i(e,n),Hn(e,a));let y=Yn(e),z=t.clone().add(we(-.203,.033-t.y,.084));z.x+=.024*k(n*14)*je(5.26,5.442,5.56,5.917,n);let Z=z.lerp(y,w(5.877,6.058,o));return{at:y,end:Z,length:m,strain:c,slack:f,pose:a}}function Di(e,t,o,n,r,i=!1){let c=w(ln,8.456,t),d=ie((t-8.378)/.498),m=4*d*(1-d),f=w(8.787,9.729,t),h=w(9.332,10.231,o),u=w(9.237,10.181,t),a=w(ln,8.517,t),s=w(ln,8.412,t),l=fe(r.start.x,.313,s)+.75*d+.645*f,b=fe(r.start.z,2.656,s)+.248*k(ie((t-8.378)/1.262)*Ze)-.05*f;e.root.position.set(l,.002+m*.167,b).lerp(Oc,u);let x=je(9.262,9.57,9.804,10.087,t);e.root.position.z+=.058*x,e.root.position.x-=.009*x,e.root.rotation.set(0,fe(fe(r.yaw,1.022,a),1.897,w(.093,.912,d))-2.378*u,0,"YXZ");let v=i?0:je(13.137,13.321,13.402,13.633,o),p=i?0:je(13.44,13.581,13.598,13.782,o),y=(o-8.378)/.498,z=Ss(y),Z=je(-.088,.256,.631,1.127,y),V=je(-.403,-.235,-.143,.037,y)+je(.923,1.056,1.102,1.302,y),q={time:o,bow:1-c,press:.623*V,stretch:.93*Z,inhale:n,trailLeg:z.trailLeg,rake:z.rake,fold:z.fold,air:Z,step:Re*(o-8.926)*2.471,walk:je(8.926,9.024,9.31,9.621,o),look:fe(-.465,-.166,c)-.024*f,reach:z.reach,ears:.39*Z+.143*h,left:.241*p,right:.633*v-.21*p,blink:V>.731||o>9.811,nod:-.343*(1-c)-.087*Z+.222*je(8.839,9.138,9.619,10.013,o)-.184*h,tilt:.081*(1-c)-.136*k(o*8.431)*c*(1-h),trail:-.373*k(6.374*o)*c,curl:h,fan:.649*f+.19*(1-c),twitch:.97*je(9.912,10.314,10.441,10.616,o)+.457*je(.29,.574,.664,1.107,o%6.872)};r.pads&&o<10.335&&(e.root.updateMatrixWorld(),q.prints=r.pads(e,t,o)),Hn(e,q),e.sync();let g=Yn(e),S=ie((t-9.013)/.236),R=g.clone().lerp(Gi,S);return R.y+=.087*k(S*Ze),{at:g,end:R,length:.9,strain:0,slack:0,pose:q}}var Hi=[{12:[.91303884,.036,2.59347487],15:[.96887938,.036,2.47582355],18:[.61469769,.036,2.53653094],21:[.63096453,.036,2.36501012]},{12:[.78063114,.036,2.62843008],15:[.854247,.036,2.52100241],18:[.4966905,.036,2.5331701],21:[.53967904,.036,2.3663289]},{12:[.60897689,.036,2.6947905],15:[.68234293,.036,2.58719207],18:[.32489692,.036,2.60025829],21:[.36749767,.036,2.43331765]},{12:[.32254436,.036,2.80684486],15:[.39737793,.036,2.70026185],18:[.03031209,.036,2.69702187],21:[.07519641,.036,2.53068066]},{12:[.43550851,.036,2.77676064],15:[.49181919,.036,2.65933361],18:[.13720373,.036,2.71857192],21:[.1541565,.036,2.54711754]}],Yi=[{id:12,s:-1,fore:!0,start:[.43550851,.036,2.77676064],release:99.13,free:100.67,places:[{down:106.6,up:108.02,p:[1.25034456,.036,2.90964287],yaw:1.798},{down:109.84,up:111.31,p:[1.4682355,.036,2.86781493],yaw:1.798},{down:113.037,up:114.57,p:[1.72509913,.03658424,2.81188265],yaw:1.36217613},{down:116.212,up:117.97,p:[1.69900632,.036,2.81914795],yaw:.22131242},{down:120.358,up:131,p:[1.57404935,.036,2.69164892],yaw:-1.025}]},{id:15,s:1,fore:!0,start:[.49181919,.036,2.65933361],release:98.512,free:100.927,places:[{down:106.85,up:107.184,p:[1.20185139,.036,2.79947625],yaw:1.996},{down:108.494,up:109.708,p:[1.31251079,.036,2.79559768],yaw:1.996},{down:111.45,up:112.967,p:[1.58663729,.03604311,2.71097849],yaw:1.90023388},{down:114.674,up:116.436,p:[1.80464107,.036,2.71610871],yaw:.99025438},{down:118.147,up:119.365,p:[1.69869494,.036,2.78296079],yaw:-.16959781},{down:121.743,up:131,p:[1.62144039,.036,2.70592557],yaw:-.827}]},{id:18,s:-1,fore:!1,start:[.13720373,.036,2.71857192],release:100.45,free:101.436,places:[{down:108.081,up:109.941,p:[1.12387287,.036,2.98630554],yaw:1.798},{down:111.628,up:112.96,p:[1.39413648,.03608521,2.87775726],yaw:1.69000711},{down:114.71,up:116.478,p:[1.58049159,.03606812,2.64823916],yaw:.77816422},{down:118.11,up:119.71,p:[1.72358757,.03650025,2.59409919],yaw:-.41675065},{down:121.286,up:131,p:[1.76866116,.037,2.62483892],yaw:-1.025}]},{id:21,s:1,fore:!1,start:[.1541565,.036,2.54711754],release:100.338,free:101.344,places:[{down:107.586,up:108.476,p:[1.02059624,.036,2.87314612],yaw:1.996},{down:109.915,up:111.472,p:[1.21882249,.036,2.82402887],yaw:1.996},{down:113.084,up:114.65,p:[1.50956201,.03608641,2.66519756],yaw:1.54239956},{down:116.186,up:117.912,p:[1.72690548,.0362064,2.57137757],yaw:.4349975},{down:119.545,up:120.021,p:[1.79483423,.03665973,2.65453798],yaw:-.47076487},{down:121.817,up:131,p:[1.76895986,.037,2.71072205],yaw:-.827}]}],Ui=[[.49432651,.10165326,2.76666081],[.50673579,.06760451,2.76852482],[.50655365,.12162831,2.77178497],[.55981296,.24355669,2.80406707],[.70081471,.30822864,2.8532246],[.84908123,.34623074,2.85152421],[.98650169,.34654176,2.8289748],[1.10465061,.30558766,2.81049926],[1.21828269,.24074641,2.82016325],[1.30955473,.13717837,2.83692901],[1.34997752,.18921619,2.84629012],[1.45263597,.20516351,2.82556166],[1.52703753,.14882867,2.80107179],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948],[1.5467192,.0105,2.7908948]],Ws={cuff:[1.19138223,.17488263,2.49337903],start:[.2683528,.002,2.66571436],yaw:1.30900014,length:.9};function Bi(e,t,o){let n=we().subVectors(t,e),r=we(-n.z,0,n.x).normalize();function i(u,a,s){let l=k(Ze*a);u.copy(e).lerp(t,a);let b=u.y-s*l,x=me(0,.012-b);return u.y=me(.011,b),u.addScaledVector(r,(.329*s-.217*x)*k(a*Re)*l+.409*x*k(10.74*a)),u.y+=.003*x*(.6+.6*k(25.231*a)),u}let c=0,d=.349,m=we(),f=we();for(let u=0;u<12;u++){let a=(c+d)*.5;m.copy(e);let s=0;for(let l=1;l<=86;l++)i(f,l/86,a),s+=f.distanceTo(m),m.copy(f);s>o?d=a:c=a}let h=(c+d)*.5;return(u,a)=>i(u,a,h)}function Cc(){let e=Hi.map(o=>Object.fromEntries(Object.entries(o).map(([n,r])=>[n,we(...r)]))),t=[[73.9,76.8,.036],[80.5,83.7,.045],[88.26,92.24,.061],[94.45,97.2,.023]];return(o,n)=>{let r=o.root.matrixWorld.clone().invert(),i=n*12,c={};for(let d of[-1,1])for(let m of[!0,!1]){let f=qn(d,m),h=e[0][f].clone(),u=(m?.072:-.183)+d*(m?.189:-.172),a=0;for(let[s,[l,b,x]]of t.entries()){let v=ie((i-l-u)/(b-l)),p=4*v*(1-v);h.lerp(e[s+1][f],w(.078,.922,v)),h.y+=x*(m?1:.812)*p,a+=p*(m?-.46:.347)*A(Ze*v)}c[f]={p:h.applyMatrix4(r),angle:a}}return c}}function Mc(e){let t=Yi.map(o=>({...o,start:we(...o.start),places:o.places.map(n=>({...n,p:we(...n.p)}))}));return(o,n,r)=>{let i=n*12,c=o.root.matrixWorld.clone().invert(),d={};for(let{id:m,s:f,fore:h,start:u,release:a,free:s,places:l}of t){let b=l[0].down,x,v=0,p=0,y=1;if(i<s)x=u.clone(),p=e.yaw+.099*f,y=1-w(a,s,i),i>a&&h&&(x.y+=.031*k(Ze*(i-a)/(s-a)));else{if(i<b-1.364)continue;{let z=l[0];if(i<b)y=w(b-1.364,b,i),x=z.p.clone(),p=z.yaw;else{let Z=0;for(;Z+1<l.length&&i>=l[Z+1].down;)Z++;let V=l[Z];if(x=V.p.clone(),p=V.yaw,i>V.up&&Z+1<l.length){z=l[Z+1];let q=ie((i-V.up)/(z.down-V.up)),g=w(.014,.986,q),S=k(Ze*q),R=x.distanceTo(z.p);x.lerp(z.p,g),x.y+=S*(h?.166:.159)*R+.0077*S,v=(h?.315:-.388)*S*A(Ze*q),p=fe(p,z.yaw,g)}}}}d[m]={p:x.applyMatrix4(c),yaw:p-o.root.rotation.y,angle:v,weight:y}}return d}}function Nc(){let e=Ui.map(i=>we(...i)),t={start:we(...Ws.start),yaw:Ws.yaw},o=Bi(we(...Ws.cuff),e[0],Ws.length),n=Mc(t);return Object.assign(t,Pi(ln,o,(i,c)=>{let d=ie((c-ln)*12,0,25),m=Be(d);return i.copy(e[m]).lerp(e[m+1],d-m)}),{pads:n})}function Ii(e,t,o){let n=Fn(t,{radius:.0089,turns:14.216,colour:[.438,.277,.168],sides:8,cast:!0,capacity:147}),r=null;function i(){n.visible(!1),r=null}let c=Nc(),d=Cc();function m(f,h,u){if(f<4.535){u.uniforms.uKnot.value.z=0,i();return}let a=Be(f*12+1e-5)/12,{cuff:s}=h,l=k(a*3.3);o.root.visible=!0;let b=f<ln,x=b?Ri(o,s,f,a,l,d):Di(o,f,a,l,c,e.reduced),{at:v,end:p,length:y,strain:z,slack:Z}=x,V=o.root.position;u.uniforms.uPaw.value.set(V.x,V.z,1-w(.028,.237,V.y)),ia(o,u);let q=w(5.184,5.644,f),g=b?Bi(s,p,y):c.sample(f,p),S=y*q,R=b?me(3,Math.ceil(S*150)):144,K=n.lay(R,(M,U)=>g(M,U*q),.00905*q),j=n.points[Be(R*.5)],D=w(9.337,9.741,f);u.uniforms.uKnot.value.set(fe(j.x,1.506,D),fe(j.z,2.767,D),.17*q+.83*D);let L=u.uniforms.uCord?.value;if(L)for(let M=0;M<19;M++)L[M].copy(n.points[Be((M+.5)*R/19)]);r={mouth:v,end:p,actual:K,length:y,strain:z,slack:Z,live:b}}return i(),{show:m,hide:i,line:n,get snapshot(){return r}}}import*as Mo from"../vendor/three.module.min.js";var Cf=we(0,1,0),Mf=we(),Ai=we(0,.491,0),la=we(1.614,0,2.284),Un=-1.304,ca=-1.021,Gc=we(2.2375,0,2.238),Ei=we(-.377,.003,.026),Pc=(e,t)=>t.clone().applyMatrix4(e.root.matrixWorld);function Qi(e,t){let o=Gc.clone().add(we(-k(ca),0,-A(ca)));e.root.position.copy(o),e.root.rotation.y=ca,Ga(e,[.2,1.6,.4,.31],1,t.clock,t.s.picked,99,0,0,{braced:.224,turn:0,bob:0,speed:0},0),e.sync(),t.stance={x:o.x,z:o.z,angle:ca}}function Xc(e,t,o,n,r,i,c){if(c<=0)return;let d=ct(nn,t),m=ct(Vo,t),f=ms(t),h=o.distanceTo(n),u=o.clone().sub(n).normalize(),a=u.clone().cross(r).normalize(),s=n.clone().lerp(o,.5),l=Te(i*(t<0?.667:.817),h*.485),b=2*st(2*l,h),x=.5*h/k(b),v=x*2*b/(d.y-m.y),p=we(1,0,0).addScaledVector(u,-u.x).normalize(),y=Ue().setFromRotationMatrix(so().makeBasis(p,u,p.clone().cross(u)));function z(Z,V){let q=e[Z].elements,g=V.elements;for(let S=0;S<16;S++)q[S]=fe(q[S],g[S],c)}for(let Z=0;Z<f.length;Z++){let V=(ds[Z]-m.y)/(d.y-m.y),q=(2*V-1)*b,g=s.clone().addScaledVector(u,x*k(q)).addScaledVector(r,x*(A(q)-A(b))),S=Ue().setFromAxisAngle(a,-q*(1-.66*w(.486,.766,V))).multiply(y);z(f[Z],at(m.clone().lerp(d,V),g,S,we(.962,v,.948)))}if(t<0){let Z=Ue().setFromAxisAngle(a,b*.669).multiply(y).slerp(Ue(0,-.637),.326);z($t(t).hem,at(m,n,Z,we(.946,.915,.944)))}}function Fc(e,t,o,n,r,i,c){let d=$t(t),m=ct(Vo,t),f=ct(nn,t),h=ct(On,t),u=f.clone().applyMatrix4(e[Qe.hips]),a=Ue(n,r);o.y+=.101*A(n)+(n>0?.191:-.102)*k(n)-.004-.0029*(1-c)*i,e[d.shoe].copy(at(m,o,a));let s=o.clone().sub(u),l=s.length();s.normalize();let b=w(.56,.989,i),x=t<0?1.374*c*b:0,v=we(t*.051-k(x),s.z*A(x),-s.y*A(x));v.addScaledVector(s,-v.dot(s)).normalize();let p=Math.sqrt(me(.002,.19*.19-l*l*.25)),y=fe(p,fe(t<0?.022:.035,t<0?.144:.154,c),b),z=u.clone().lerp(o,.489).addScaledVector(v,y);e[d.thigh].copy(go(f,h,u,z,t<0?-.25*b*c:-.046*b)),e[d.shin].copy(go(h,m,z,o,r*.658)),za(e,t);let Z=st(o.z-z.z,z.y-o.y);return e[d.hem].copy(at(m,o,Ue(fe(n,-Z,.462+.056*c*b),r))),Xc(e,t,u,o,v,y,w(.001,.122,i)*w(.11,.684,c)),{H:u,K:z,A:o,pitch:n,yaw:r}}function _a(e,t=0,o=we()){let n=w(.328,.976,e),r=w(0,.733,e),i=k(Ze*e);return o.set(fe(Ei.x,-.008,n)-.02*i,fe(.003,.231+.003*t,r)+.066*i,fe(Ei.z,.181,n)+.119*i)}function Jc(e,t,o,n,r,i,c,d){let m=e.bones,f=$t(t),h=Ue(0,i,.027*c),u=so().compose(r,h,we(1.14,1.085,1.14)),a=w(.669,.839,d),s=w(.842,.993,d),l=we(-.1105,.091+.001*(1-s),0).applyMatrix4(u),b=Ue(-Ze/2).premultiply(Ue(0,.395+i,Ze*.495)),x=ct(sn,t),v=we(0,-.071,-.016).add(x),p=at(v,l,b,we(.891,.891,.943)),y=x.clone().applyMatrix4(p);if(d>=0){let z=k(d*Ze),Z=Ue(-1.523,-1.491,-.18).slerp(b,d*(1-.103*z)),V=we(-.253,.056,-.153).lerp(y,d);V.x-=.021*z,V.y+=.064*z;let q=w(.22,.66,d),g=we(fe(-.011,-.017,q),0,fe(-.01,.008,q));if(V.addScaledVector(g.applyQuaternion(h),w(0,.096,d)).lerp(y,a),Z.slerp(b,a),Es(e,t,o,V,Z,we(-.53,.007+.36*z,-1),.091),d>=.842){let S=fe(.467,.358,s);m[f.hand].copy(p),m[f.relaxed].copy(jt),m[f.cuffPin].copy(p),m[Qe.mug].copy(p).multiply(at(v,v,Ue(),we(1,S,S)))}}n.root.matrixAutoUpdate=!1,n.root.matrix.multiplyMatrices(e.root.matrixWorld,u),n.root.matrixWorldNeedsUpdate=!0,n.root.visible=!0,n.sync()}function _i(e,t,o,n,r={}){let{lean:i=.386,weight:c=0,knees:d=0,grin:m=.856,lift:f=.29,query:h=.38,look:u=.637,nod:a=.13,tilt:s=-.161,shrug:l=0,laugh:b=0,hitch:x=0,blink:v=!1,breath:p=0,trail:y=0,curl:z=0,mug:Z=1,grab:V=Z?1:-1,down:q=1,impact:g=0,rock:S=0,dip:R=0,bend:K=0}=r,j=t.bones;t.root.position.copy(la),t.root.rotation.y=Un,t.root.updateMatrixWorld(),t.uniforms.uOnlyArms.value=0;let D=w(.756,.981,q)*(.655+.345*(1-d));t.uniforms.uSettle&&(t.uniforms.uSettle.value=D);let L=we(.022*c,fe(.49,.106,q)+.003*p+.009*S-.012*g,fe(.211,.024+.041*c-.0085*(1-d),q));j[Qe.hips].copy(at(Ai,L,Ue(-1.181*q,0,.032*c)));let M=L.clone().add(we(.022*c,.013*q-.013*c-.029*R,-.032*q)),U=w(9.517,10.666,n),C=U*(1-(r.stroke?.glance||0)),Q=Ue(-i+.221*K+.03*je(9.297,9.608,10.25,10.83,n),.188+.021*c+.096*(r.stroke?.glance||0),-.069*c-.117*R),E=1-.012*U+.019*p+.068*l-.047*q-.056*g;j[Qe.body].copy(at(Ai,M,Q,we(1+.065*U,E,1+.018*p)));let N=ct(ps),te=N.clone().applyMatrix4(j[Qe.body]);te.z+=.008*b,te.y-=(.011+.005*(1-c))*q+.011*C,te.z+=.016*C,te.x+=.003*C;let ee=at(N,te,Ue(a-.084*q+.107*c,u+.122*c+.054*(1-c)*q,s+.035*q));Na(t,ee,{blink:v,laugh:b,grin:m,lift:f,query:h,trail:y,spring:z,fluff:.01*p});let G=je(7.319,7.648,7.921,8.207,n),$=w(9.584,10.41,n)*(1-(r.stroke?.glance||0)),H=.473*me(G,.886*$);for(let[B,le]of Qe.waves.entries())for(let pe of le){let ve=j[pe],Ke=(B===2?1:.819)*q;if(C>0&&ve.premultiply(so().makeScale(1+.064*C,1,1)),ve.premultiply(so().makeTranslation((.018-.012*c)*Ke,-.018*Ke,(.076-.008*c+.014*C)*Ke)),pe===le[1]&&H>0){let ge=H*(B===0?.621:B===1?1:.922),Oe=so().makeScale(1,1,1-ge);Oe.elements[14]=-.084*ge,ve.premultiply(Oe)}}let ne=w(9.084,10.023,n),ce=[];for(let B of[-1,1]){let le=B<0,pe=le?w(4.925,5.248,n):w(4.57,4.915,n),ve=k(pe*Ze),Ke=le?-.996:fe(-1.16,-.643,ne),ge=pe*fe(Ke,le?-.075:-.04,d)+.096*ve*k(pe*Re),Oe=le?fe(-.202,-.198,d):fe(.141,.176,d),Ce=le?fe(.491,.339,d):fe(.44,.359,d),be=we(fe(B*.128,Oe,pe),ve*(le?.043:.032),fe(.211+B*.024,Ce,pe)),J=pe*(le?fe(.174,-.675,d):fe(.309,.179,d));if(ce.push(Fc(j,B,be,ge,J,q,d)),B>0&&x>.001){let T=ct(Vo,B),X=we(-.016,.004,.021).multiplyScalar(x).add(T);j[$t(B).hem].multiply(at(T,X,Ue(.063*x,-.124*x,-.077*x),we(1-.123*x,1-.291*x,1+.112*x)))}let P=ct(Jo,B).applyMatrix4(j[Qe.body]);if(P.y+=(B<0?.041:.024)*l-.031*q+.005*p,B<0){let T=_a(Z,p);Jc(t,B,P,o,T,fe(-1.802,.117,w(.023,.857,Z)),Z,V)}if(B>0||V<0){let T=we(B*(B<0?.253:.26+.084*d),B<0?.056:.069,B<0?-.153:-.218+.022*d),X=1-w(.631,.966,q),xe=T.lerp(we(B*.263,P.y-.28,P.z-.034-.144*K),X),de=B>0?.376:.366,O=xe.clone().sub(P),se=O.length();if(se>de){let W=Te(.031,se-de)*q*(B>0?1:.64);P.y-=W,O.copy(xe).sub(P),O.length()>de&&xe.copy(P).addScaledVector(O,de/O.length())}let ue=B<0?Ue(-1.523*(1-X),-1.491*(1-X),-.18):Ue(.082*(1-X),.792*(1-X),1.437-1.257*X),oe=r.stroke;if(B>0&&oe?.reach){let{reach:W,sweep:ae,press:he}=oe,re=4*W*(1-W),ze=.0053*k(n*3.3),Se=we(.2807+.0502*ae,.2513+.0051*ae+ze-.0028*he+.001*k(Ze*ae),-.0339-.0576*ae);xe.lerp(Se,W),xe.y+=.092*re,xe.x-=.047*re,xe.z-=(.01+.03*(1-ae))*re,ue.slerp(Ue(-.4893+.0728*ae,.2717+.1587*ae,1.1539+.0081*ae),W),ue.multiply(Ue(0,0,-re*fe(.342,.162,ae)))}Es(t,B,P,xe,ue,we(B,.04,-.461),.13)}}t.sync();let _=we(.030563,.133715,.10509),I=$t(1),Y=_.clone().applyMatrix4(j[I.hem]).lerp(_.applyMatrix4(j[I.shin]),13/255);Y.y-=D*.859*me(0,Y.y+.009)*(1-w(0,.212,Y.y)),Y.applyMatrix4(t.root.matrixWorld);let F=Pc(t,we(0,1.122,.22).applyMatrix4(ee));return{legs:ce,cuff:Y,face:F,beat:r}}var $i=[2.321,2.696],e1="oweFg0EnwIVxOR97ik4HrY3C2Lyop1o9r6xxCVzUUWM1orW2H7ehogecxNi6dKVsn0ydkloHcl0n0omljFIusIzRB2pVTs7KnM6DVqKcfgin2EmNxoKAj2qIjG0SQH0w35Shzk5ow57REInM3GehlJeKJ7yaNwWh0kykyGexoRyes5IHbIkv2Vt6rFYvfp3ADK1iOiOma4uHY6GnThF9fXTjzXa+nqWYhqMGZywunaJ8i96Djph1Bph+r9nMjqvsfImVgAc/tG452Gd1flfEa8sEm9XJZbRhv+lro6FKDYxUab/hbog+242PjxNYeDLXrnSMqDSnl5QNn9+iasiAiCtBpH5zIWtVo8nXqHa6NJ14xAh4mnQs2XGIj1ekfkEMp9AwTpmTg0A8sZmnElMgZoDNobyzT66ikQi7myssnWel5TuWrjUZgd84WoiA0aRwnKS+FmpYLchShLrDMquagxGuy1c8v3GlN+KKf243bKAtKmeazFpnmXW/DZfV0qiOhdHt2JinRyON5UpNdn2usGGUhZMhYXUczHh2mbgum310E7A0TJ/QgNKnTZlSW0J8xU/NtYKnXSaNj8IReCVDkLx8bEA3n3NtIrCdWzPYgsZGQa6EkSlNQEvWqKjK2X2vqqkbp4SN3tOkkKFIxXw+MINcsOyXlbxsTJyNxh9syMa+U4WsvyCipmofm1A+33GJjZ4hiY5rP2Z2ce29cnh9c7Gawx+RloTsQ2/Ne96bblUkm6p42NCVetZjmKmlJFkvTbe+p5SlXKqqhReMtNyHxGKJW0d+dVNSfcRXw8ehkKQ7tHKSEn0rJ2+WboFIuXpqdS6XzzFuuJSYLXiZiYhCWzhIntKTkj9TmIC9JYbV3It+nMC7Mba4ZTOHlC5uJH2tx4Kgd6Q9WdDFw3CWj7iDp3ONIbDGRCuNYodjzp5ob1Nlv0PWnGR0FKSynr02bK6Y1DF6we9gt6BuM5WKt9TMaLDYNq+CgU5R00bJkHzFOJq2iIkxj5ccN3hpfCPFpn5ETYqTjvqXh4kUXbt4uENrJT9arYCDNN2qk38tsdGGQMiVf0SHlH11XXq/Snkhkb8lO4+XsCugvcVg0JlyqOGmpFdPjtiG1pqHcIpTrH2HW2G1JcRvfsK2VY58jCmb9XB8q4Rraempd100a4lh95tuiuO8i4yZKnPGh4oYYoOHIYGTc0WshRfFio6hXlOhZX9gY95Iv3aItLVstIubJ505UNOqccg/i7ZSRV9+qjgmZWmfwzKzeqpIYBs3c46ffH5my4qFQaPhpp+/drrQgqyDeWhtOnKj4qGhvlCkmLAoeyExdpSaqElPqZNnOZC/GmOZa7RW06qWnGhbCFx5iWl4OmCUj6Uwk4n4onR3jKCaprNiZHDDbuWebrbMpqd6oE1+8bV1kXt/VyjDZINOoj9Fj9ltnM+GmXB9dlwiXq6+cncrlKlqqT2FUks5zXSM5G2tj3Boiso0Sql/f4Cur6KZfmMqOrx9qc8PZc+Aj0ipwq/fi5nA42vCb2mCdt/LoY1sqR4VrHGtT326I75+dHSHFcxzclWoQTikyZRzo0W7dYeFWeRAeVdstbxD24ONY4W6EIJ9oYFMVqyIV3WCwojdtpSavGe7Yw==";function t1(e){let t=new Mo.InstancedBufferGeometry().copy(new Mo.PlaneGeometry(1,1,2,39));t.instanceCount=5;let o=Array.from({length:10},()=>we()),n={...e.uniforms,uTea:{value:0},uPath:{value:o}},r=new Mo.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,side:Mo.DoubleSide,vertexShader:`
      uniform float uTea;uniform vec3 uPath[10];
      varying vec2 vSt;varying float vAir;
      void main(){
        float j=float(gl_InstanceID);
        float t=uv.y;
        float f=uTea*3.062-j*4.427;
        float roll=sin(12.74*t-uTea*3.21);
        float w=.011+.0171*t+.005*cos(t*8.27-f);
        float wave=.021*sin(12.41*t-f)+.017*sin(t*6.62-.62*f+5.51);
        float lift=t*9.;
        int k=min(int(lift),8);
        vec3 p=mix(uPath[k],uPath[k+1],lift-float(k));
        p.x+=.016*cos(f*.43)+(.78*wave+.019*roll)*smoothstep(.003,.53,t)-(.136+.072*t)*t;
        p.z+=.012*cos(3.17*j)+t*.028*sin(8.1*t-f);
        p.y+=t*(.292+.073*cos(2.177*j+.312*uTea))+.008*sin(1.62*f)*t;
        p+=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*w*position.x*2.;
        vSt=uv;
        vAir=(.697+.29*sin(13.*t-1.13*f))*(.308+.692*smoothstep(9.17,9.534,uTea));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float uTea;
      varying vec2 vSt;varying float vAir;
      ${hn}
      void main(){
        float shape=smoothstep(.009,.14,vSt.y)*(1.-smoothstep(.29,.993,vSt.y));
        float warp=softNoise(vec2(3.1*vSt.x,12.*vSt.y-uTea*4.47));
        float fibre=softNoise(vec2(9.2*vSt.x+warp*.67,26.*vSt.y-uTea*9.31));
        float d=abs(vSt.x-.5+.041*(fibre-.5)+.083*(warp-.5));
        float a=.31*shape*vAir*(1.-smoothstep(.01,.479,d))*(.389+.768*fibre+.35*warp);
        gl_FragColor=vec4(.992,.957,.888,a);
      }`}),i=new Mo.Mesh(t,r);return i.frustumCulled=!1,i.visible=!1,i.renderOrder=11,e.scene.add(i),(c,d)=>{if(i.visible=d>=2,!i.visible)return;n.uTea.value=d;let m=o[0].set(0,.124,0).applyMatrix4(c.root.matrixWorld);for(let f=1;f<=9;f++){let h=d-f/18,u=_a(Ba(h),k(2.619*h),o[f]),{x:a,z:s}=u;u.set(la.x+a*A(Un)+s*k(Un),u.y+.13454,la.z+s*A(Un)-a*k(Un)),u.lerp(m,.893-.367*w(0,8,f)),u.y=fe(u.y,m.y,.349)}}}function o1(e){let[t,o]=$i;e.snippets.handful(e1,t,o),e.uniforms.uHeap.value.set(t,o,1)}function n1(e,t,o,n=o){if(o<8.791)return;let r=1-w(9.307,9.826,o),i=1-w(8.725,9.719,n),c=je(9.424,9.572,9.689,9.834,o),d=je(9.687,9.768,9.821,10.064,o),m=je(9.982,10.071,10.143,10.225,o)+je(10.204,10.287,10.367,10.448,o),f=Be(o*12.000001),h=we(.108,.7,.28).applyMatrix4(t.bones[Qe.handle]).add(we(0,.02691,-.002)).applyMatrix4(t.root.matrixWorld),u=e.root;u.visible=!0,u.position.copy(h);let a=i*w(0,.027,i);u.position.x+=a*2.807,u.position.z-=a*.451+.28*k(Ze*a),u.position.y+=1.172*w(.271,.849,i)+.824*i+.355*k(Ze*i)+.036*r*A(6*Ze*n)*w(.003,.147,i),u.rotation.set(0,fe(-1.021,-1.361,1-w(9.336,9.592,o))+.092*je(9.417,9.59,9.596,9.651,o),0,"YXZ");let s=je(10.548,10.677,11.691,11.79,o)+je(.716,.817,1.922,2.092,o%5.12)*w(10.746,11.123,o),l=je(2.13,2.234,2.712,2.828,o%6.893),b=je(.13,.243,.381,.514,o%3.476),x=o%6.813>1.251&&o%6.813<1.395;Gs(e,{fly:r,wing:r,feet:r*(1-w(9.401,9.639,o)),crouch:d,grip:w(9.513,9.657,o),flap:[.864,.172,-.623,.027][f%4]*r+.173*c,chin:c,flick:b,tail:-.616*c+.771*d+.327*b,breath:k(4.89*o),blink:x,nod:.269*w(9.55,8.913,o)+.287*s-.156*c+.058*k(4.53*o),yaw:.227-.188*s+.424*l,cant:.041+.294*s-.441*l,song:m});let v=w(9.607,9.986,o),p=so().makeRotationY((-1.087+.109*l)*v);for(let y=1;y<=15;y++)e.bones[y].premultiply(p);e.sync()}async function s1(e,t,o){let n=Li(e,t),r=t1(t),[i,{mo:c,push:d,cast:m,action:f,grass:h}]=await Promise.all([yo("teacup",t,{seed:462,lint:28.2,fibreScale:.477}),o,n.ready]),{kitten:u,robin:a}=m,s=Ii(e,t,u),l=null,b=!1;function x(){r(i,-1),s.hide(),i.root.visible=i.cast.visible=!1,h.uniforms.uSit.value.set(50,50,0),h.uniforms.uKnot.value.z=h.uniforms.uHeap.value.z=0,h.uniforms.uPalm.value.set(50,50,0)}function v(){c.uniforms.uSettle.value=0,b=!1,l=null,x(),n.show(-1)}function p(z){let Z=e.end;if(!(e.skip||Z<0||Z>10.67)){n.step(Z,z);for(let[V,q,g,S,R,K]of Rc)Z-z<V&&Z>=V&&e.note?.(q,R,K,g,S)}}function y(){let z=e.end,Z=Be(z*12+1e-5)/12;if(n.show(z),z<Oo)return x(),!1;m.hide(),Cs(c,d),Qi(d,e),b||(o1(h),b=!0);let V=Si(Z,z,e.reduced);l=_i(e,c,i,Z,V),f.contacts();for(let S=0;S<2;S++){let R=S?1:-1,K=1-w(.115,.637,-l.legs[S].pitch),j=c.bones[$t(R).shoe];for(let D=0;D<2;D++){let L=e.soles[2*S+D],M=(.142+(D-.5)*.095*(1-K))*R;L.set(M,.016,fe(-.091,D?.158:-.068,K)).applyMatrix4(j).applyMatrix4(c.root.matrixWorld),L.y=.0027}}let q=we(-.04,0,.072).applyMatrix4(c.root.matrixWorld);h.uniforms.uSit.value.set(q.x,q.z,w(.718,.969,V.down));let g=we(.246,.466,.049).applyMatrix4(c.bones[44]).applyMatrix4(c.root.matrixWorld);return h.uniforms.uPalm.value.set(g.x,g.z,1-w(.06,.17,g.y)),s.show(z,l,h),n1(a,d,Z,z),r(i,Z),!0}return v(),{reset:v,show:y,step:p,cup:i,needle:n,hem:s,get performance(){return s.snapshot},get pose(){return l}}}var Rc=[[1.82,"huff",.319,.886],[5.436,"bump",.782,.745,1.61,2.27],[5.673,"jump",.768,1.115,.48,2.611],[6.037,"purr",.648,.983,.813,2.647],[6.237,"tug",1.229,1.194,.878,2.647],[6.785,"tug",1.476,1.011,.758,2.65],[7.417,"tug",1.719,.851,.534,2.711],[8.112,"close",.96,1.27,.718,2.591],[8.337,"tea",1,1],[8.836,"jump",.47,.811,1.04,2.857],[9.209,"close",.64,.911,1.364,2.156],[9.692,"close",.469,1.19,2.87,1.958],[10.022,"sing",.686,.94,2.87,1.958],[10.084,"purr",.641,.84,1.705,2.613]];function a1(e){let t={},o=rt(565433),n,r,i,c,d,m,f,h,u=!0,a=!0,s=!1,l=0,b=0,x=-4,v=0,p=.08,y=0,z=0,Z=new Set,V;new Promise(ce=>{let _,I=()=>{_?.terminate(),import("./effects.js?v=9d5588e2d82").then(Y=>ce(Y.makeFoley()))};try{_=new Worker(new URL("./effects.js?v=9d5588e2d82",import.meta.url),{type:"module"}),_.onmessage=({data:Y})=>{ce(Y),_.terminate()},_.onerror=I}catch{I()}}).then(ce=>{V=ce,n&&!s&&d&&g()});function g(){let ce=_=>{let I=Array.isArray(_)?_:[_],Y=n.createBuffer(I.length,I[0].length,32e3);return I.forEach((F,B)=>Y.copyToChannel(F,B)),Y};for(let[_,I]of Object.entries(V))t[_]=_==="snips"?I.map(ce):ce(I);d.buffer=t.motor,d.loop=!0,d.connect(m),d.start(),V=null}let S={created:!1,plays:{},speed:0,quiet:!0,errors:[]},R={felt:.029,brick:.032,pop:.092,bump:.124,purr:.077,sing:.029,jump:.029,cut:.051,pickup:.158,pull:.044,tug:.043,huff:.067,sweep:.093,tea:.274,close:.05};function K(ce,_=1){let I=n.createGain();return I.gain.value=_,I.connect(ce),I}function j(ce=2){let _=n.createBiquadFilter();return _.channelCount=ce,_.channelCountMode="explicit",_}function D(ce,_,I=.67,Y=2){let F=j(Y);return F.type="lowpass",F.Q.value=I,F.frequency.value=_,F.connect(ce),F}let L=window.AudioContext||window.webkitAudioContext,M;if(e.sound&&L)try{M=new L({latencyHint:"interactive"}),M.state==="running"&&M.suspend().catch(()=>{})}catch{}function U(){if(!L)return;n=M||new L({latencyHint:"interactive"}),M=null,S.created=!0,r=n.createGain(),r.gain.value=0,r.connect(n.destination);let ce=D(r,7904),_=j();_.type="highpass",_.frequency.value=39,_.Q.value=.61,_.connect(ce),i=K(_,1.089);let I=n.createDelay(.21);I.delayTime.value=.068,I.connect(D(K(i,.244),3187));let Y=n.createDelay(.21);Y.delayTime.value=.108,Y.connect(D(K(i,.122),1633)),h=K(I,.721),h.connect(Y),c=K(i),c.connect(h),f=D(i,287,.81,1),m=K(f,0),d=n.createBufferSource(),V&&g()}function C(){if(!(!e.sound||e.stopped||s)){if(!n)try{U()}catch{S.errors.push("init"),s=!0;return}u=!1,Q(!1)}}function Q(ce){a=!!(ce||u||!e.sound||e.stopped),S.quiet=a,!(!n||s)&&(clearTimeout(l),a?(r.gain.cancelScheduledValues(n.currentTime),r.gain.setTargetAtTime(0,n.currentTime,.006),l=setTimeout(()=>{a&&n.state==="running"&&n.suspend().catch(()=>{})},42)):(n.state!=="running"&&n.resume().catch(()=>{}),r.gain.setTargetAtTime(.947,n.currentTime,.017)))}function E(ce,_){let Y=e.lens.camera.matrixWorld.elements,F=ce-Y[12],B=_-Y[14],le=He(F,B);return[ie((F*Y[0]+B*Y[2])/me(.42,le)*.987,-.823,.823),1-.726*w(1.281,7.664,le)]}function N(ce,_,I,Y=1,F=0,B=0){if(a||!n||s||!t.motor)return;let le=ce==="cut"?t.snips[z++*5%t.snips.length]:t[ce];if(!le)return;let[pe,ve]=_==null?[0,1]:E(_,I),Ke=Y*ve*R[ce];if(Ke<1e-4)return;let ge=n.createBufferSource();ge.buffer=le,ge.playbackRate.value=F||o(.923,1.086);let Oe=K(c,Ke);if(n.createStereoPanner){let Ce=n.createStereoPanner();Ce.pan.value=ie(pe+(ce==="cut"?o(-.286,.276):0),-.96,.96),ge.connect(Ce),Ce.connect(Oe)}else ge.connect(Oe);ge.start(n.currentTime+B),Z.add(ge),ge.onended=()=>{Z.delete(ge),ge.disconnect(),Oe.disconnect()},S.plays[ce]=(S.plays[ce]||0)+1}function te(){if(!(!n||s)){for(let ce of Z)try{ce.stop()}catch{}Z.clear(),m.gain.cancelScheduledValues(n.currentTime),m.gain.setTargetAtTime(0,n.currentTime,.015),c.gain.setTargetAtTime(0,n.currentTime,.003),c.gain.setTargetAtTime(1,n.currentTime+.029,.006)}}function ee(){te(),b=y=z=0,x=-4,p=.08,v=0,S.speed=0,S.plays={}}function G(ce){if(a||!n||s)return;let{s:_,area:I,end:Y}=e,F=Y<0&&_.phase==="mowing",B=ie(qe(_.v)/1.4),le=I>0?ie(I/me(.001,_.width()*ce)):0,pe=n.currentTime,ve=F?60+35*B-1.781*le+.869*k(pe*7.1)+.536*k(pe*11.939):44;if(S.speed=ve,e.clock-y>.023||y===0){d.playbackRate.setTargetAtTime(ve/64,pe,F?.091:.17),f.frequency.setTargetAtTime(331+B*168-62*le,pe,.077);let Ke=F?(.056+.011*le+.013*B)*(e.first?1.064:1):0;m.gain.setTargetAtTime(Ke,pe,F?.037:.133),y=e.clock}if(F&&I>0&&(v+=I,e.clock-x>p||v>.216)){let ge=ie(v/.105);N("cut",_.deck.x,_.deck.z,(.363+.415*le+.38*ge)*o(.582,1.103),o(1.028,1.298)-.217*ge),p=(o()<.692?o(.058,.086):o(.106,.168))*(.924+.215*ge)/(B*.473+.502),x=e.clock,v=0}_.picked>b&&(b=_.picked,N("pickup",null,null,1,2**((b-1)/6)))}function $(){N("sweep")}function H(){te()}function ne(){M&&M.close().catch(()=>{}),n&&!s&&(s=!0,clearTimeout(l),n.close().catch(()=>{}))}return typeof window<"u"&&window.addEventListener("pagehide",ce=>{ce.persisted||ne()}),e.note=N,{wake:C,hush:Q,note:N,step:G,reset:ee,finish:$,jump:H,report:S,close:ne,get context(){return n},get output(){return r},samples:t}}import*as fa from"../vendor/three.module.min.js";import*as No from"../vendor/three.module.min.js";var r1=[[-.29,.051],[-.169,.022],[-.044,.058],[.056,.062],[.111,.034],[.146,.026],[.169,.006],[.214,0]],Dc=[[.031,-.115,.041],[.105,-.121,.096],[.17,-.126,.101],[.255,-.104,.069],[.33,-.149,.01],[.362,-.167,-.038],[.394,-.178,-.106],[.412,-.187,-.166]],i1=[.14,.05,.012,.007,.005,0,0,.031,.091,.254,.764,1.02,.431,-.536,-.427,.174,.59,.131,.023,.009,.006];function c1(e,t,o){let n=r1.length,r=new No.BufferGeometry,i=[],c=new No.BufferAttribute(new Float32Array(n*18),3).setUsage(No.DynamicDrawUsage);r.setAttribute("position",c);let d=new No.Mesh(r,new No.MeshBasicMaterial);d.frustumCulled=!1,d.visible=!1,e.casters.add(d);for(let h=0;h<3;h++)for(let u=0;u<n-1;u++){let a=(h*n+u)*2,s=[a,a+1,a+2,a+2,a+1,a+3];i.push(...s,...s.reverse())}r.setIndex(i);for(let[h,[u,a]]of r1.entries())c.setXYZ(2*h,u,.022,a),c.setXYZ(2*h+1,u,.022,-a);let m=-100;function f(){let h=o.cross;if(d.visible=h>=-1.93&&h<1.776&&!t.reduced&&t.end<0,!d.visible)return;let u=Be((h+1.029)*12),a=s=>i1[Te(i1.length-1,me(s,0))];if(m!==u){let s=2*n;for(let l of[-1,1]){let b=a(u)+.14*l;for(let[x,v,p]of Dc){let y=.62*(a(u-1)-a(u))*me(0,x-.19),z=k(b)*x+y,Z=A(b)*x*l;c.setXYZ(s++,v,z,Z),c.setXYZ(s++,p,z+.011,Z)}}m=u,c.needsUpdate=!0}d.position.set(-8.113+4.018*h,5.383-.042*h+.023*k(6.9*h),10.673-.469*h)}return{flap:d,show:f}}import{Vector3 as Bn}from"../vendor/three.module.min.js";import{Vector3 as Hc}from"../vendor/three.module.min.js";var io={x:.973,y:.024,z:8.4,angle:Ze+.12},Yc=e=>({x:e.x,z:e.z}),kn=(e,t,o)=>({x:e.x+o*k(t),z:e.z+o*A(t)}),zn=(e,t,o)=>({x:fe(e.x,t.x,o),z:fe(e.z,t.z,o)}),$a=(e,t)=>st(t.x-e.x,t.z-e.z),Uc=(e,t)=>He(e.x-t.x,e.z-t.z);function Bc(e){let t=io.angle,o=.222,n=kn(io,t,-.121),r=kn(n,t-Ze*.5,-o),i=V=>kn(r,V-Ze*.5,o),c=Yc(e),d=i(0),m=$a(c,d)+ie(Ae(e.yaw-$a(c,d)),-.343,.343),f=kn(c,m,1.16),h=kn(d,Ze,.851),u=[c];for(let V=1;V<=103;V++){let q=V/103,g=zn(c,f,q),S=zn(f,h,q),R=zn(h,d,q);u.push(zn(zn(g,S,q),zn(S,R,q),q))}let a=u.length-1;for(let V=1;V<=63;V++)u.push(i(t*V/63));let s=u.length-1;for(let V=1;V<=16;V++)u.push(zn(n,io,V/16));let l=0,b=m,x=u.length-1;for(let V=0;V<u.length;V++){let q=u[V],g=u[me(V-1,0)],S=$a(g,u[Te(V+1,x)]);q.a=b+=Ae(S-b),l+=Uc(g,q),q.d=l}let v=u[a].d,p=0,y=0;for(let V=0;V<u.length;V++){let q=u[V],g=u[me(V-1,0)],S=w(v-.552,v+.037,q.d),R=fe(1.295,.601,S)*(.327+.673*w(0,.263,l-q.d));p+=(q.d-g.d)/R,y+=(q.d-g.d)/fe(.381,.237,S),q.t=p,q.step=y,q.curve=S}let z=(Math.round(y-.274)+.274)/y;for(let V of u)V.step*=z;y*=z;function Z(V,q){let g=0,S=x;for(;S-g>1;){let L=S+g>>1;u[L][q]>V?S=L:g=L}let R=u[g],K=u[S],j=ie((V-R[q])/(K[q]-R[q])),D=L=>fe(R[L],K[L],j);return{x:D("x"),z:D("z"),step:D("step"),a:D("a"),curve:D("curve")}}return{at:Z,time:p,steps:y,turn:u[a].t,out:u[s].t}}function l1(e,t,o){let n=qn(t,o),r=(o?t>0:t<0)?.5:0,i={p:new Hc,angle:0,yaw:0,weight:0},c=[];for(let m=-1;m<=Math.ceil(e.steps)+2;m++){let f=m+r,h=e.at(f,"step"),u=f>=e.steps,a=t*(u?o?.036:.078:o?.053:.062),s=u?o?.108:-.023:o?.089:-.098,l=u?io.angle:h.a,b=kn(kn(u?io:h,l,s),l+Ze*.5,a);c[m+1]={...b,a:l+.099*t,last:u}}function d(m,f,h){let u=Be(h-r),a=c[Te(u+1,c.length-2)],s=c[Te(u+2,c.length-1)],l=a.last?0:ie((h-u-r-.207)/.586),b=(1.29-.866*l)*l*l+.576*l,x=fe(a.x,s.x,b)-m.x,v=fe(a.z,s.z,b)-m.z,p=k(l*Ze),y=.037*p,z=m.yaw;i.p.set(x*A(z)-v*k(z),io.y-m.y+.034+y,x*k(z)+v*A(z)),i.yaw=Ae(fe(a.a,s.a,b)-z),i.angle=p*(.425-.549*l),i.weight=w(0,.244,f),i.down=l===0||l===1}return{pin:i,id:n,touch:d}}function er(e){let t=Bc(e),o=[-1,1].flatMap(m=>[l1(t,m,!0),l1(t,m,!1)]),n=Object.fromEntries(o.map(m=>[m.id,m.pin])),r=0,i=e.y;function c(m){let f=r+=m,h=t.at(f,"t");e.x=h.x,e.z=h.z,e.yaw=h.a,e.y=fe(i,io.y,w(0,.213,f));let u=me(0,f-t.time),a=h.step+u*2.71;for(let s of o)s.touch(e,f,a);e.pace=Re*a,u>.588&&(e.mode="bench",e.t=0)}function d(){let m=Be(r*12)/12,f=t.at(m,"t"),h=w(t.time-.149,t.time+.366,m),u=k(Ze*w(t.turn-.41,t.out+.08,m)),a=1-w(.017,.267,m),s=k(Ze*w(-.036,.272,m));return{look:.51*u,tilt:-.19*u,trail:-.91*u,nod:-.073+.081*A(2*Re*f.step)-.161*u+.181*k(Ze*h)+.184*s,ears:-.482*s-.236*h,press:.647*s,fold:.19*a,trailLeg:.61*a,tailSit:w(t.time+.014,t.time+.526,m),fan:k(m*4.26)*.46-.94*u,walk:(1-.53*f.curve)*(1-h)*(1-a),sit:h,step:f.step*Re,prints:n}}return{advance:c,pose:d,path:t,get time(){return r}}}var Pt=(e,t,o=0)=>({x:e,z:t,y:o}),Gt=(e,t,o,n=0)=>Pt(e.x+o*k(t),e.z+o*A(t),n),_e=(e,t)=>He(e.x-t.x,e.z-t.z),yt=(e,t)=>st(t.x-e.x,t.z-e.z),Bo=(e,t,o)=>e+ie(Ae(t-e),-o,o),Ls=(e,t,o,n)=>(e.x=fe(t.x,o.x,n),e.z=fe(t.z,o.z,n),e.y=fe(t.y,o.y,n),e),ao=(e,t,o)=>{let n=o.x-t.x,r=o.z-t.z,i=ie(((e.x-t.x)*n+(e.z-t.z)*r)/me(1e-5,n*n+r*r));return He(e.x-t.x-n*i,e.z-t.z-r*i)},ua=(e,t,o=1.4)=>_e(e.deck,t)>o&&_e(e,t)>.88,ko=(e,t,o=0)=>!e.isCut(t.x,t.z)&&(!o||!e.isCut(t.x-o,t.z)&&!e.isCut(t.x+o,t.z)&&!e.isCut(t.x,t.z-o)&&!e.isCut(t.x,t.z+o)),In=(e,t,o)=>e+Ae(t-e)*o,An=e=>Pt(e.x,e.z,e.y),Kn=e=>Be(e*12+1e-5)/12,En=(e,t)=>Math.max(0,A(yt(e,t)-e.angle)),Io=Pt(io.x,io.z,io.y),tr=Pt(-5.058,-1.315,1.459),Ic=Pt(-5.058,2.79,1.459);function u1(e){let{s:t}=e,o={},n={},r=[],i=[{},{},{}],c=Or(e,o,i[0]),d=()=>e.lens.camera.aspect<.84,m=()=>js(e.lens.camera.aspect);function f(){let{index:J,x:P,z:T,y:X,yaw:xe}=m();Object.assign(o,{perch:J,trail:null,x:P,z:T,y:X-.054,yaw:xe})}let h,u,a=0,s=0,l=null,b=0;function x(J,P,T,X=1){e.note?.(J,P,T,X)}function v(){h=rt(77843),f(),Object.assign(o,{earliest:e.clock+8.017,late:e.clock+11.72,seek:0,mode:"hide",t:0,stroll:null,bound:null,hop:null,id:0,face:0,pose:{},wait:h(8,11.8),run:0,pace:0,target:null,ear:1,murmur:0}),Object.assign(n,Pt(t.deck.x,t.deck.z,.474),{mode:"button",t:0,yaw:1.525,wait:h(5.6,8.8),pose:{},wing:0,count:0,flight:null,search:0,cross:-100,passes:0,peck:0,press:null});for(let[J,P]of i.entries())Object.assign(P,Pt(J===0?1.78:J===1?-3.93:3.97,J===0?.75:J===1?-.593:1.61,.702),{phase:J*1.9,yaw:0,pitch:0,bank:0,t:0,top:0,bottom:0,visible:!0});c.reset(),r.length=0,u=-1,a=0,l=null,b=0,s=1.62,e.bump=0,Ce(0)}function p(J,P,T=1.438){if(ao(t.deck,J,P)<T||ao(t,J,P)<.871)return!1;let X=(J.x+Ht)/.04,xe=(J.z+Ft)/.04,de=(P.x+Ht)/.04,O=(P.z+Ft)/.04,se=Be(X),ue=Be(xe),oe=Be(de),W=Be(O),ae=de>X?1:-1,he=O>xe?1:-1,re=qe(O-xe),ze=qe(de-X),Se=(ae>0?se+1-X:X-se)*re,Ve=(he>0?ue+1-xe:xe-ue)*ze;for(;;){if(se<0||se>=t.cols||ue<0||ue>=t.rows||t.mask[(se+ue*t.cols)*4])return!1;if(se===oe&&ue===W)return!0;se!==oe&&(Se<Ve||ue===W)?(Se+=re,se+=ae):(Ve+=ze,ue+=he)}}let y=new Bn,z=new Bn,Z=new Bn,V=new Bn,q=0;function g(J,P){let{camera:T,project:X}=e.lens;if(!X)return 0;let{from:xe,to:de,ang:O,high:se}=J,ue=fe(xe.x,de.x,.47)-P.x,oe=fe(xe.z,de.z,.47)-P.z,W=se+.338,ae=k(O),he=A(O),re=T.position.x-ue,ze=T.position.z-oe,Se=(re*ae+ze*he)/me(.01,He(re,ze)),Ve=w(-.351,.156,Se)*(1-w(.657,.984,Se));if(X(y.set(ue+ae*.176,W,oe+he*.176)),X(z.set(ue+ae*.458,W+.214,oe+he*.458)),y.z>1||qe(y.x)>1.062||qe(y.y)>.89)return-.843;let We=He((y.x-V.x)*T.aspect,(y.y-V.y)*.797),Le=e.first?0:1-w(-.033,.141,We-q),Me=1-w(.703,.976,me(qe(y.x),qe(z.x)));for(let Fe of t.daisies){if(Fe.picked)continue;X(Z.set(Fe.x-P.x,.471,Fe.z-P.z));let ye=He((Z.x-y.x)*T.aspect,Z.y-y.y);Me-=.614*(1-w(.073,.275,ye))}return(.476+3.371*Ve)*Me-3.213*Le+.387*Se}function S(){if(e.lens.project){let W=Lo(e),{camera:ae,project:he}=e.lens;he(V.set(W.x,1.093,W.z)),q=.36/(Math.tan(.5*ae.fov*Ze/180)*me(.21,_e(W,ae.position)))}let J=me(-.532,Te(1.4,t.v)),P=[0,.438,1.173,2.053,2.831].map(W=>{let ae=Gt(t.deck,t.angle+ie(t.turn,-.79,.79)*Te(.41,.5*W),W*J);return ae.x=ie(ae.x,-3.12,3.12),ae.z=ie(ae.z,-3.27,3.27),ae}),T=[.684,1.496,2.386].map(W=>{let ae=Gt(t.deck,t.angle,W*J);return Pt(ie(ae.x,-3.12,3.12)-t.deck.x,ie(ae.z,-3.27,3.27)-t.deck.z)});function X(W,ae,he){let re=P[he],ze=P[he+1],Se=P[he+2];return Te(ao(ze,W,ae),ao(Se,W,ae),ao(W,re,ze),ao(ae,ze,Se))}let xe=-1/0,de=null,O=An(o),se=h()<.588?2:3,ue=e.lens.camera.position,oe=ue?yt(O,ue):t.angle+Ze;for(let W=0;W<124;W++){let ae=W===0?yt(o,i[0]):h(0,Re),he=O,re=[];for(let We=0;We<se;We++){let Le=null;for(let Me=0;Me<4;Me++){let Fe=ie((We?h(-2.362,2.362):h(-.457,.457))+.472*Me*(Me%2===0?-1:1),-2.403,2.403),ye=W%2?1:-1,ke=ue?yt(he,ue)-ye*h(1.032,1.483):ae,Xe=oe+Ze+ye*h(-.341,.473),Je=Me||W<79?ae+Fe:We===0?Xe:ae+ie(Ae(ke-ae),-2.316,2.316),De=Gt(he,Je,W>=79&&!We?h(.879,1.086):h(.621,1.088),.161);if(!(qe(De.x)>3.176||qe(De.z)>3.311||!ko(t,De,.075)||!p(he,De,1.558))&&!r.some(Ie=>!Ie.flat&&_e(Ie,De)<.485)){Le={from:he,to:De,ang:Je,span:h(.461,.554),high:h(.267,.386),side:We%2?-1:1},re.push(Le),he=De,ae=Je;break}}if(!Le)break}if(re.length<2)continue;let ze=1-qe(A(re[0].ang-t.angle)),Se=0;for(let We=0;We<re.length;We++){let Le=X(re[We].from,re[We].to,We);Se-=(1-w(1.15,1.631,Le))*(We===0?13.341:We===1?8.203:4.294)}let Ve=En(t,he)*1.01+En(t,re[0].to)*.91+.677*R(he)+.471*ze+.312*re.length+.32*A(re[0].ang-yt(o,i[0]))+.11*h()+Se+g(re[0],T[0])+.919*g(re[1],T[1])+(re[2]?.647*g(re[2],T[2]):0);Ve>xe&&(xe=Ve,de=re)}return de?(o.mode="hunt",o.hop=de,o.id=0,o.t=-.454,o.wait=h(8.1,11.83),o.earliest=e.clock+8.021,o.late=e.clock+11.79,o.seek=0,!0):!1}function R(J){let P=Math.sin(t.angle-yt(t,J));return w(.78,.384,qe(P+.19))*(1-w(4.14,5.88,_e(t,J)))}function K(J){let P=-999,T=null,X=Gt(t.deck,t.angle,Te(me(t.v*2.226,0),3.29));for(let xe=0;xe<108;xe++){let de=xe===0?yt(o,Io):xe===1?yt(t.deck,o):h(-Ze,Ze),O=Gt(o,de,xe===0&&J?Te(2,_e(o,Io)):h(.813,3.967)),se=Pt(ie(O.x,-3.216,3.216),ie(O.z,-3.32,J?io.z:3.328));if(_e(o,se)<.38)continue;let ue=ao(t.deck,o,se)<Te(.944,_e(o,t.deck)-.014)||ao(t,o,se)<Te(.725,_e(o,t)-.014),oe=ko(t,se),W=Te(2.63,_e(t.deck,se)),ae=J?(_e(o,Io)-_e(se,Io))*1.708+1.23*A(yt(o,se)-yt(o,Io)):(oe?6.4:0)+(ko(t,se,.159)?1.4:0)+1.04*R(se)+.88*En(t,se)-.523*_e(o,se),he=ao(se,t.deck,X),re=w(2.522,3.264,me(qe(se.x),qe(se.z))),ze=J?0:3.51*w(.875,1.746,he)-1.91*re+1.03*(1-w(1.978,2.812,W))+.55*En(t,se),Se=ae+W*.92+(W>1.675?2.89:0)-22*ue-.12*h()+ze;Se>P&&(P=Se,T=se)}o.trail=null,o.t=0,o.mode=J?"retire":"bolt",o.hop=null,o.target=T||Gt(o,yt(t.deck,o),1),J&&ao(t.deck,o,Io)>1.25&&ao(t,o,Io)>.82&&(o.target=Io)}function j(J,P,T,X){let xe=P.x-J.x,de=P.z-J.z,{x:O,z:se}=t.deck,ue=Te(O,2.55),oe=me(O,-2.55),W=Te(se,2.7),ae=me(se,-2.7),he=[0,1];function re(ze,Se,Ve,We){if(!(Ve===We||qe(Se)<1e-8))for(let Le of[Ve,We]){let Me=(Le-ze)/Se;Me>0&&Me<1&&he.push(Me)}}re(J.x,xe,ue,oe),re(J.z,de,W,ae),he.length>2&&he.sort((ze,Se)=>ze-Se);for(let ze=1;ze<he.length;ze++){let Se=he[ze-1],Ve=he[ze],We=.5*(Se+Ve),Le=J.x+xe*We,Me=J.z+de*We,Fe=Le-ie(Le,ue,oe),ye=Me-ie(Me,W,ae),ke=Fe===0&&ue!==oe?0:xe,Xe=ye===0&&W!==ae?0:de,Je=T+We*X,De=ke*ke+Xe*Xe-X*X,Ie=Fe*ke+ye*Xe-Je*X,nt=Fe*Fe+ye*ye-Je*Je,it=Ve-We,pt=De>0?ie(-Ie/De,-it,it):Ie<0?it:-it;if(nt+pt*(2*Ie+De*pt)<0)return!1}return!0}function D(J,P){let T=me(0,-P),X=1.482+1.4*T,xe=J.span*1.4,de=_e(o,t.deck),O=W=>qe(W.x)<3.192&&qe(W.z)<3.319&&ko(t,W,.038)&&j(o,W,X,xe)&&p(o,W,1.457)&&!r.some(ae=>!ae.flat&&_e(ae,W)<.485);if(de<X)return!1;if(O(J.to))return!0;let se=J.ang,ue,oe=-1/0;for(let W=0;W<27;W++){let ae=se+(W%2?1:-1)*Math.ceil(W*.5)*.238,he=W%3===2?.714:Te(1.137,J.span*2.185),re=Gt(o,ae,he,.161);if(!O(re))continue;let ze=Gt({x:0,z:0},t.angle,ie(t.v,-.43,1.4)*(J.span*.47+T)),Se=g({from:o,to:re,ang:ae,high:J.high},ze),Ve=A(ae-se)+.419*A(ae-o.yaw)+.123*Te(3,_e(re,t.deck))+.337*Se;Ve>oe&&(oe=Ve,ue=re)}if(!ue)return!1;J.to=ue,J.ang=yt(o,ue);for(let W=o.id+1;W<o.hop.length;W++){let ae=o.hop[W],he=ae.from=o.hop[W-1].to,re=_e(he,ae.to);(re<.52||re>1.143)&&(ae.to=Gt(he,ae.ang,.864,.161)),ae.ang=yt(he,ae.to)}return!0}function L(J){let P=o.hop[o.id];if(o.t<J&&(o.t<0&&o.t>=-.167&&!P.sighted&&(t.phase!=="ready"||!P.lead)&&(P.sighted=!0,D(P,o.t)),o.t>=0&&o.t-J<0&&!D(P,o.t))){K(!1);return}let{from:T,to:X,ang:xe,span:de,high:O}=P,se=o.t/de;if(!p(o,X,se>0?1.429:1.446)||!ko(t,o)){K(!1);return}let ue=ie(se);Ls(o,T,X,ue),o.y+=O*4*ue*(1-ue);let oe=o.hop[o.id+1],W=oe?In(xe,oe.ang,w(.929,1.521,se)):xe;o.yaw=Bo(o.yaw,W,7.916*J),se>1.418?(o.id++,o.id===o.hop.length?(o.mode="hide",o.hop=null,o.t=0,o.ear=h()<.5?-1:1):o.t=-.123):o.t>=0&&o.t-J<0&&(b++,x("jump",o.x,o.z))}function M(J){if(!o.bound){let ue=fe(o.x,io.x,.383),oe=Pt(ie(ue,-2.533,2.488),5.211,io.y);o.bound={from:An(o),foot:oe,u:0,T:.733+Te(.078,qe(oe.x-o.x)*.038)},x("jump",o.x,o.z,.632)}let P=o.bound,{from:T,foot:X,T:xe}=P,de=J/xe,O=Te(1,de/me(.001,1-P.u));P.u=Te(1,P.u+de);let se=yt(o,X);o.yaw=Bo(o.yaw,se,J*8.73),o.x=fe(o.x,X.x,O),o.z=fe(o.z,X.z,O),o.y=fe(T.y,X.y,P.u)+2.62*P.u*(1-P.u),P.u>=1&&(o.bound=null,o.pace=0,o.stroll=er(o),o.stroll.advance(0))}function U(J){let P=o.mode==="retire";if(P&&o.z>5.197){o.stroll??=er(o),o.stroll.advance(J),o.mode==="bench"&&(o.stroll=null);return}if(P&&(o.bound||o.z>=3.142)){M(J);return}let{target:T}=o,X=_e(o,T);if(X<.052){if(P){if(T!==Io){K(!0);return}o.mode="bench",o.t=0,o.y=io.y;return}if(!ua(t,o,1.576)||!ko(t,o)){K(!1);return}o.mode="hide",o.t=0,o.wait=me(.547,o.wait);return}let xe=_e(t.deck,o)<1.475||_e(t,o)<.883;if(o.t>.195&&xe&&(!ua(t,T,1.462)||ao(t.deck,o,T)<.832||ao(t,o,T)<.764)){K(P);return}let de=yt(o,T),O=1-w(.716,1.412,Te(_e(t.deck,o),_e(t,o)+.203));O>0&&(de=In(de,yt(_e(t,o)+.203<_e(t.deck,o)?t:t.deck,o),.96*O));let se=P?fe(1.295,2.331,w(2.612,3.152,o.z)):1.976,ue=Te(X,J*fe(se,3.112,O)*fe(.429,1,w(0,.311,X)+O*.6));o.yaw=Bo(o.yaw,de,J*18.52),o.x+=k(de)*ue,o.z+=A(de)*ue,o.pace+=ue*Re/.512;let oe=ko(t,o)?.132:P?.026:.019;o.y=Ko(o.y,oe,14,J),o.t>2.87&&!P&&K(!1)}function C(J){if(b||o.target||o.wait>2.41||t.phase!=="ready"||e.first||e.reduced)return!1;let P=o.wait,T=ur[o.perch],[X,xe]=T[0],de=st(X,xe);if(!o.trail){if(P<2.298)return!1;o.trail={x:o.x,z:o.z,pace:0,u:0,a:de,from:o.yaw}}let O=o.trail,se=w(1.948,.22,P);if(O.pace=je(.14,.536,1.841,2.39,2.41-P),o.pace+=He(X,xe)*(se-O.u)*Re/.512,O.u=se,o.x=O.x+X*se,o.z=O.z+xe*se,O.a=In(de,T[1][0],w(.53,.018,P)),P>1.902?o.yaw=fe(O.from,O.a,w(2.421,1.941,P)):o.yaw=Bo(o.yaw,O.a,6.625*J),o.y=.078-.057*O.pace+.008*k(2*o.pace)*O.pace,P>0)return!0;o.trail=null;let ue=An(o),oe=[];for(let[W,ae]of T.slice(1).entries()){let[he,re,ze,Se,Ve]=ae,We=W?.491:.486,Le=Gt(ue,he,re,.161);if(!p(ue,Le,1.476)||!j(ue,Le,1.482,We*1.4))return!1;oe.push({from:ue,to:Le,ang:he,span:We,high:ze,lead:Se,drift:Ve,side:W===0?1:-1}),ue=Le}return o.mode="hunt",o.hop=oe,o.id=0,o.t=-.454,o.wait=h(8.1,11.83),o.earliest=e.clock+8.021,o.late=e.clock+11.79,o.seek=0,!0}function Q(){if(t.phase!=="mowing"||!e.lens.project)return o.wait<=0;if(e.clock>=o.late)return!0;if(e.clock<o.earliest||e.clock<o.seek||o.t<.17)return!1;o.seek=e.clock+.164;let J=ie(t.v,-.36,1.4)*.78,P=e.lens.project(y.set(o.x-J*k(t.angle),.683,o.z-J*A(t.angle))),T=qe(P.x),X=qe(P.y);return!(P.z>1||X>.801||qe(t.turn)>.693||T>1.172||o.wait>.246&&(T>.832||X>.61||qe(t.turn)>.256))}function E(J){o.t+=J,o.wait-=J;let P=o.mode==="retire"||o.mode==="bench";if(o.mode==="bench")return;let T=o.mode==="hunt"&&o.t>=J&&o.t<o.hop[o.id].span+J;if(!P&&!T&&t.progress()>=.75&&K(!0),o.mode==="hide"||o.mode==="hunt"){if(!ua(t,o,1.428)||!ko(t,o))K(!1);else if(o.mode==="hide"&&!C(J)){o.trail=null;let X=t.phase==="ready"&&!b?o.yaw:yt(o,t);o.yaw=Bo(o.yaw,X,1.312*J),o.y=Ko(o.y,.078,4,J),Q()&&!S()&&(o.wait=.396,o.seek=e.clock+.39,o.earliest=o.seek,o.late=me(o.late,o.seek))}}if(o.mode==="hunt"?L(J):(o.mode==="bolt"||o.mode==="retire")&&U(J),o.z<4.38)for(let X of[t,t.deck]){let xe=_e(X,o),de=X===t?.576:.846;if(xe<de){let O=yt(X,o);o.x+=k(O)*(de-xe),o.z+=A(O)*(de-xe)}}o.murmur-=J,o.murmur<=0&&_e(o,t.deck)<1.757&&t.phase==="mowing"&&(x("purr",o.x,o.z),o.murmur=4.6)}function N(J,P){for(let T=0;T<3;T++){let X=i[T],xe,de,O,se,ue=3.86,oe=P+X.phase;if(T===0)if(o.mode==="hunt"){let Le=o.hop[o.id];se=Le.ang;let Me=o.hop[o.id+1],Fe=ie(o.t/Le.span),ye=Me?In(se,Me.ang,w(.662,1.038,o.t/Le.span)):se,ke=Le.lead?.022*k(7.62*P):.103*k(7.62*P),Xe=Le.lead||.461+.063*k(Fe*Ze),Je=ye+(Le.drift||0);xe=o.x+k(Je)*Xe+A(Je)*ke,de=o.z+A(Je)*Xe-k(Je)*ke,O=.666+(Le.high-.217)*k(Fe*Ze)+.034*A(8*P)+.097*w(-.457,.11,o.t)+.087*Fe*Fe,Le.lead&&(O-=.052*k(Fe*Ze)),ue=21.275}else if(o.trail)se=o.trail.a+.273*k(7*P),xe=o.x+.417*k(se),de=o.z+.417*A(se),O=.661+.067*k(P*7.631),ue=8.821;else{se=X.phase+.932*P+.267*k(1.21*oe);let Le=o.mode==="bench"||o.mode==="retire",Me=w(2.291,.132,o.wait),Fe=fe(1.014,.464,Me);xe=ie((Le?.131:o.x)+Fe*k(se),-3.163,3.16),de=ie((Le?.173:o.z)+Fe*A(se),-3.378,3.281),O=.663+.136*k(3.2*oe)+.057*A(7.6*oe),t.isCut(xe,de)&&o.mode==="hide"&&(xe=fe(xe,o.x,.74),de=fe(de,o.z,.74))}else{let We=T===2,Le=We?1:-1;xe=Le*(3.979+.189*k(.664*oe)+.151*A(2.996*oe)),de=k((We?.391:.448)*oe)*3.156+.301*A(2.116*oe),O=.772+.163*k(oe*2.45)+.069*k(oe*5.62)+.351*(1-w(.26,1.8,qe(de+1))),se=st(.51*Le*A(.636*oe),A(oe*.478))}let W=Pt(xe,de,O),ae=t.deck;if(ao(t,X,W)<.893||ao(ae,X,W)<.734){W.y=me(W.y,1.819);let We=_e(W,t)<.84?t:ae,Le=yt(We,X);W.x+=.613*k(Le),W.z+=.613*A(Le),ue=14.324}let he=X.yaw;X.t||(X.x=W.x,X.z=W.z,X.y=W.y,X.yaw=se),X.t+=J;let re=yt(X,W),ze=ie(Ae(re-X.yaw),-.647,.647),Se=.28+.093*k(P*4.8)-ie(W.y-X.y,-.24,.276);if(T===0&&o.mode==="hunt"){let We=o.hop[o.id],Le=o.t/We.span,Me=je(-.354,.163,.791,1.26,Le),Fe=e.lens.camera.position;if(!We.glide&&Le>-.45){let ye=Fe?yt(o,Fe)-We.ang:-We.side*1.262;e.lens.optics?.sight&&(y.set(fe(We.from.x,We.to.x,.52),.828,fe(We.from.z,We.to.z,.52)),e.lens.optics.sight(y,z),ye=st(z.x,z.z)-We.ang),We.glide=[-1.107*k(ye),1.079*A(ye)]}We.glide&&(ze=fe(ze,We.glide[0]+.198*k(9.8*P),Me),Se=fe(Se,We.glide[1]+.316*k(8.212*P),Me))}X.bank=Ko(X.bank,ze,T?5.145:10.691,J),_e(X,W)>.032&&(X.yaw=Bo(X.yaw,re,J*5.71)),X.pitch=Ko(X.pitch,Se,11.2,J);let Ve=Te(1,4.18*J/me(1e-5,_e(X,W)),Ko(0,1,ue,J));if(X.x=fe(X.x,W.x,Ve),X.z=fe(X.z,W.z,Ve),X.y=Ko(X.y,W.y,ue,J),T===0){if(o.mode==="hunt"){let We=_e(o,X),Le=o.y+.51*(1-w(.218,.414,We)),Me=me(0,.063-qe(Le-X.y));X.y=me(X.y,Le)+Me*Me/.252}c.visit(J),X.t>J&&e.visit&&(X.yaw=Bo(he,X.yaw,10.1*J))}X.y=me(X.y,1.94*w(.897,.443,_e(X,t)),1.063*w(.817,.524,_e(X,t.deck)))}}function te(J,P=0){let T=(J.x-t.deck.x)*k(t.angle)+(J.z-t.deck.z)*A(t.angle),X=(J.x-t.deck.x)*A(t.angle)-(J.z-t.deck.z)*k(t.angle),xe=qe(X)<1.237?(T-Math.sqrt(1.237**2-X**2))/me(.01,t.v):3,de=1-w(1.319,2.332,xe),O=e.lens.optics?.sight,se=P;O&&(O(y.set(J.x,.17,J.z),z),se=P+ie(Ae(st(z.x,z.z)-P)*.612,-.754,.754));let ue={...J,hurry:de,angle:se,watch:P,t:0,down:1,up:0,duck:!1,flat:!1,age:0,born:e.clock,pose:{}};return r.push(ue),l=ue,ue}let ee=new Bn;function G(J){if(!e.lens.project)return R(J);let{lens:P}=e,T=.173,X=We=>P.project(ee.set(J.x-We*k(t.angle),T,J.z-We*A(t.angle))),xe=ie(t.v,-.41,1.4),{x:de,y:O,z:se}=X(.39*xe),ue=X(1.27*xe).x,oe=P.camera.aspect,W=e.first?.23:oe<.84?.42:.267,ae=e.first?.44:oe<.84?.449:.431,he=e.first?qe(de):de,re=e.first?qe(ue):ue,ze=2.17*(1-w(0,ae,qe(he-W)))+1.61*(1-w(0,.453,qe(re-(W+.179))));(se>1||qe(de)>.901||O<-.49||O>.676)&&(ze-=5),qe(ue)>.9&&(ze-=.931);let Se=Gt(t.deck,t.angle,xe*2.4),Ve=ao(J,t.deck,Se);ze+=1.289*w(.562,1.37,Ve)+.336*w(.337,1.444,_e(J,Se));for(let We of e.fieldFlowers||[]){if(t.isCut(We[0],We[1]))continue;let Le=He(We[0]-J.x,We[1]-J.z);if(Le<.296&&(ze-=2.01),Le>2.3)continue;let Me=P.project(ee.set(We[0],We[2],We[1]));Me.z<se+.001&&(ze-=1.92*(1-w(.092,.273,He((de-Me.x)*oe,O-Me.y))))}return ze}function $(){let J=0,P;for(let T=0;T<60;T++){let X=t.angle+h(-.67,.67),xe=Gt(t.deck,X,h(2.218,3.878));if(!ko(t,xe,.241)||qe(xe.x)>3.116||qe(xe.z)>3.216||_e(o,xe)<1.014||r.some(O=>_e(O,xe)<.934)||t.daisies.some(O=>!O.picked&&_e(xe,O)<.841))continue;let de=G(xe)+.433*A(X-t.angle)+.433*h();de>J&&(J=de,P=xe)}return P?(te(P,yt(P,t)),!0):!1}function H(J){t.phase==="mowing"&&r.length<3&&t.time>=s&&!l&&(s=t.time+($()?h(11.1,16.73):.57)),e.bump=0;for(let P of r){let T=_e(P,t.deck);P.t+=J,!P.duck&&(P.t>4.662||T<1.23||_e(P,t)<1.143||_e(P,o)<.553||!ko(t,P))&&(P.duck=!0,P.age=0),P.duck?(P.age+=J,P.down=me(P.down,w(0,.176,P.age)),P.down>=.999&&l===P&&(l=null)):(P.t>.215&&P.t-J<=.215&&x("pop",P.x,P.z),P.up=w(0,.276,P.t),P.down=1-w(.149,.474,P.t),P.watch=Bo(P.watch,yt(P,t),1.42*J)),!P.flat&&!ko(t,P)&&(P.flat=!0,P.buried=0,P.hit=T<.612,P.from=P.up,P.hit&&x("bump",P.x,P.z)),P.flat&&(P.buried+=J,P.up=P.from*(1-w(.016,.215,P.buried)),P.hit&&P.buried<.263&&(e.bump+=.023*je(.015,.103,.116,.238,P.buried)))}}let ne=J=>fe(w(0,1,J),J,.504);function ce(J){let P=t.angle+ie(t.turn,-.626,.626)*Te(.241,J),T=Gt(t.deck,P,ie(t.v,-.63,1.4)*J);return T.x=ie(T.x,-3.12,3.12),T.z=ie(T.z,-3.27,3.27),{deck:T,doll:Gt(T,P,-1)}}function _(J){let{from:P,goal:T,span:X,rise:xe,dest:de}=J,O=yt(P,T),se=A(O),ue=-k(O),oe=23,W=[];for(let Se=1;Se<oe;Se++){let Ve=Se/oe,We=Ve*X,Le=ne(Ve),Me=Ls({},P,T,Le);Me.y+=4*xe*Ve*(1-Ve)+.216*je(0,.21,.27,.67,Ve);let{deck:Fe,doll:ye}=ce(We);W.push({t:We,p:Me,doll:ye,deck:Fe,b:k(Ze*Ve)})}let ae=Te(2.686,.414*_e(P,T)+.075),he=1/0,re=J.side,ze={};for(let Se=-9;Se<10;Se++){let Ve=Se===0?J.side:ae*Se/9,We=.104*qe(Ve-J.side);for(let{t:Le,p:Me,deck:Fe,doll:ye,b:ke}of W){ze.x=Me.x+Ve*ke*se,ze.z=Me.z+Ve*ke*ue,(ze.x>4.432||qe(ze.z)>4.09||ze.x<-5.099)&&(We+=9);let Xe=He(_e(ze,ye),me(0,Me.y-1.492)),Je=He(_e(ze,Fe),me(0,Me.y-.476));We+=2.9*me(0,1.062-Xe)**2+.13*me(0,1.4-Xe)**2,!(J.button&&Le<.26)&&(We+=1.241*me(0,.931-Je)**2,ze.x<-3.687&&(We+=.241*me(0,1.505-Me.y)))}We<he&&(he=We,re=Ve)}J.side=re}function I(J,P,T=3.486){let X=An(n);n.flight={from:X,goal:J,dest:P,span:me(.834,_e(J,n)/T),rise:P==="stripe"?.952:1.137,side:h(-.236,.236),button:n.mode==="button"},n.mode="fly",n.t=0,n.wing=0,P!=="stripe"&&_(n.flight)}function Y(){let J=qe(t.z-tr.z)<1.247&&t.x<-.4?Ic:tr;I(J,"fence",4.293),n.wait=h(5.792,8.93)}function F(J){return t.isCut(J.x,J.z)&&ua(t,J,1.314)&&qe(J.x)<3.258&&qe(J.z)<3.407&&_e(J,o)>.74}function B(J){let P=ie(t.v,0,1.4)*J,T=Gt(t.deck,t.angle,P);return T.x=ie(T.x,-3.12,3.12),T.z=ie(T.z,-3.27,3.27),Gt(T,t.angle,-2.5,95e-5)}function le(J){return!(qe(J.x)>3.253||qe(J.z)>3.413||_e(J,o)<.784||!t.isCut(J.x,J.z)||e.freshness&&e.freshness(J)>5.923)}function pe(){if(e.area<=0||qe(t.turn)>.215||t.v<.791)return;let J=5.382,P=B(.893);for(let X=0;X<3;X++)P=B(ie(_e(n,P)/J,.833,1.721));if(!le(P))return;I(P,"stripe",J);let T=n.flight;T.span=ie(T.span,.833,1.721),T.bearing=t.angle,_(T)}let ve=new Bn;function Ke(J,P){let{project:T,camera:X}=e.lens,xe=yt(J,t),de=Lo(e),O=0;T&&(T(V.set(de.x,.574,de.z)),T(ve.set(J.x,.09,J.z)),O=ve.z<1?w(1.316,.862,me(qe(ve.x),qe(ve.y))):0);let se=-100,ue=An(J);for(let oe=0;oe<35;oe++){let W=P+2.4*oe,ae=qe(Ae(xe+W-J.yaw));if(ae>2.04)continue;let he=.157+.316*(.54+.46*k(oe*2.11)),re=Gt(J,xe+W,he,95e-5);if(!F(re)||_e(re,t)<1.234||_e(re,t.deck)<1.828||En(t,re)>.781)continue;let ze=Gt(re,xe+W,.179);if(!t.isCut(ze.x,ze.z)||!t.isCut(re.x-.108,re.z)||!t.isCut(re.x+.108,re.z)||!t.isCut(re.x,re.z-.108)||!t.isCut(re.x,re.z+.108))continue;let Se=1.134*A(W)+.204*A(W+P)+.914*he-.328*ae;if(T)if(T(ve.set(re.x,.09,re.z)),ve.z<1){let Ve=me(qe(ve.x),qe(ve.y+.041)*1.17),We=He((ve.x-V.x)*X.aspect,ve.y-V.y);Se+=(1-w(.697,1,Ve))*(2.193+O)-1.33*Te(1.89,Ve),Se-=1-w(.156,.413,We)}else Se-=2.788;Se>se&&(se=Se,ue=re)}return ue}function ge(J){t.phase==="mowing"&&!e.reduced&&(n.cross>-10&&(n.cross+=J),(n.passes===0||n.passes===1&&n.cross>12&&o.mode==="bench")&&t.z<.88&&A(t.angle)>.69&&(n.cross=-1.94,n.passes++)),n.t+=J;let P=n.mode;if(P==="button"){if(n.x=t.deck.x,n.z=t.deck.z,n.yaw=e.enteringFirst?1.418+.107*w(1.718,5.94,e.arrival):e.arrival>=0?fe(1.377,1.525,w(.68,2.01,e.arrival)):1.525,t.phase==="ready")return;if(!n.press){let T=Math.ceil(e.clock*12-1e-5);n.press={k:T,from:Lo(e).angle,pose:n.pose}}if(n.yaw+=Ae(Lo(e).angle-n.press.from),e.clock*12+1e-5<n.press.k+1)return;I(tr,"fence",3.121),n.flight.beat=n.press.k+1,n.t=Math.max(0,e.clock-n.flight.beat/12),x("sing",n.x,n.z,.813)}if(n.mode==="fly"){let{span:T,goal:X,from:xe,side:de,rise:O,dest:se}=n.flight;if(se==="stripe"){let Se=T-n.t,Ve=qe(Ae(n.flight.bearing-t.angle));if(Se>.142&&Ve<.361){let Le=B(Se);if(le(Le)){let Me=Te(1,2.354*J/me(.001,_e(X,Le)));X.x=fe(X.x,Le.x,Me),X.z=fe(X.z,Le.z,Me)}}let We=_e(X,t.deck);if(Ve>.813||Se<.287&&(!F(X)||We<1.829||_e(X,t)<1.251-1.325*me(0,Se))){Y();return}}let ue=ie(n.t/T),oe=yt(xe,X),W=k(Ze*ue),ae=n.y;Ls(n,xe,X,ne(ue)),n.x+=A(oe)*de*W,n.z-=k(oe)*de*W,n.y+=O*4*ue*(1-ue)+.216*je(0,.21,.27,.67,ue)+.037*k(n.t*19)*W;let he=n.flight.button;he&&(n.x+=2.414*n.t*(1-ie(n.t/.603))**2);let re={};for(let Se=0;Se<6;Se++){let Ve=Se*.061;if(n.t+Ve>T)break;let{deck:We,doll:Le}=ce(Ve),Me=(n.t+Ve)/T;Ls(re,xe,X,ne(Me)),re.x+=A(oe)*de*k(Me*Ze),re.z-=k(oe)*de*k(Me*Ze);let Fe=Ve*4.483;(!he||n.t>.294)&&(n.y=me(n.y,1.038*w(1.047,.512,_e(We,re))-Fe)),n.y=me(n.y,1.912*w(1.093,.386,_e(Le,re))-Fe)}n.y=ie(n.y,ae-6.639*J,ae+7.912*J);let ze=yt(X,t);if(n.yaw=Bo(n.yaw,In(oe,ze,w(.536,.946,ue)),Te(J,n.t)*(he?10.586:12.76)),n.wing=je(0,.123,.921,1.09,ue),ue>=1){if(se==="stripe"&&n.y>X.y+.018){Y();return}n.y=X.y,n.t=0,n.mode=se,n.wing=0,n.count=0,n.peck=0,n.dir=t.angle,se==="stripe"&&x("sing",n.x,n.z,.725)}}else if(P==="fence")n.wait-=J,n.wait<=0&&pe();else if(P==="stripe"){if(!F(n)||_e(t,n)<1.223||_e(t.deck,n)<1.784||En(t,n)>.918||n.t>4.173){Y();return}let T=n.t;if(n.count<2&&T>(n.count===0?.412:1.931)){n.count++,n.from=An(n);let X=n.count===1?h(-.743,.465):h(-.465,.679);n.to=Ke(n,X),n.hop=T,n.toward=_e(n,n.to)>.01?yt(n,n.to):n.yaw,n.head=n.yaw}if(n.count){let X=ie((T-n.hop)/.282);n.yaw=In(n.head,n.toward,w(0,1,X)),Ls(n,n.from,n.to,X),n.y+=4*X*(1-X)*.139}}}function Oe(J){let P=Kn(J),T=o,X=T.mode==="hunt",xe=T.mode==="bench",de=["bolt","retire"].includes(T.mode),O=yt(T,i[0]),se=Kn(T.t),ue=P%4.162,oe=k(P*3.647),W=X?T.hop[T.id]:null,ae=X?ie(Ae(W.ang-T.yaw),-.77,.77):ie(Ae(O-T.yaw),-.638,.634)*.813,he=e.s.phase==="ready"?w(1.5,.31,T.wait):w(4,.66,T.wait),re=X?ae:de?.077*k(T.pace):fe(.121*k(3.9*P),ae,he),ze=xe?1:de?0:X?1-w(-.451,-.187,T.t):!b&&!T.target?1:w(.026,.337,se),Se=je(.967,1.232,1.709,1.912,ue),Ve=je(.573,.742,.752,1.068,ue);if(T.pose={time:P,inhale:oe,sit:ze,look:re,tip:T.mode==="hide"?ze*je(.269,.579,1.019,1.422,ue):0,nod:-.087-.216*he-.138*Se-.036*A(3.32*P),tilt:.112*k(2.62*P)-.194*Se,left:.82*Ve-.31*Se,right:Se*.871-.334*Ve,twitch:k(P*10.7)*.417+.442*Ve,blink:(P+.246)%3.751<.099,fan:.194*k(3.417*P),walk:de?1:0,step:T.pace,stretch:0,...X?Ss(se/W.span,W.side):{}},T.mode==="hide"&&!b){let Ne=(1-he)*(1-w(.017,.643,e.s.time)),Pe=ie(-.409-T.yaw,0,.49);if(T.trail||(T.pose.look+=Pe*Ne*(.94-.571*je(.972,1.234,1.713,2.08,ue))),!e.reduced&&!e.first){let Ge=w(3.421,2.624,T.wait)*w(1.466,1.915,T.wait)*w(.279,0,e.s.time),et=ie(st(i[0].y-T.y-.213,_e(T,i[0])),.12,.657),$e=ie(Ae(O-T.yaw),-.647,1.052);T.pose.look=fe(T.pose.look,$e,Ge),T.pose.nod=fe(T.pose.nod,-et+.057,Ge),T.pose.tilt+=.126*Ge*$e,T.pose.left+=.548*je(3.347,3.101,2.86,2.633,T.wait),T.pose.right-=.362*Ge}}if(T.trail){let Ne=T.pose;Ne.sit=1-.667*T.trail.pace,Ne.walk=.814*T.trail.pace,Ne.nod+=.192*T.trail.pace,Ne.tip=fe(Ne.tip,.923+.064*k(T.pace),T.trail.pace),Ne.ears=.594*T.trail.pace}if(X){let Ne=T.pose;Ne.chase=Ne.stretch,Ne.arch=Ne.stretch*je(.028,.269,.637,.964,se/W.span),Ne.lead=-W.side;let Pe=st(i[0].y-T.y-.221,me(.224,_e(T,i[0]))),Ge=Ne.stretch,et=-1.01*ie(Pe,-.19,.618);Ne.nod=fe(Ne.nod,et,.767*Ge+.26*(1-Ge))-.123*Ge,Ne.look=fe(Ne.look,ie(Ae(O-T.yaw)*.855,-.499,.499),.882),T.t>W.span&&(Ne.look*=1-w(W.span,1.17*W.span,T.t))}if(T.bound){let{u:Ne,foot:Pe}=T.bound,Ge=Ss(Ne,Pe.x>T.x?1:-1);Ge.rake*=1-w(.74,.964,Ne),Ge.nod+=.324*k(Ze*(Ne-.423)),Object.assign(T.pose,Ge,{walk:0,look:ie(Ae(yt(T,Pe)-T.yaw),-.406,.404)})}else if(T.stroll)Object.assign(T.pose,T.stroll.pose());else if(T.mode==="retire"&&T.z>2.755){let Ne=je(2.793,3.042,3.063,3.14,T.z);T.pose.press=.441*Ne,T.pose.nod=-.234*Ne,T.pose.ears=.29*Ne}xe&&(T.pose.look=.823*ie(Ae(yt(T,t)-T.yaw),-.63,.63)+.072*k(3.55*P),T.pose.nod=-.052-.127*Se-.027*A(3.41*P),T.pose.prints=null);let We=je(-.796,-.527,.246,.674,Kn(n.cross));!e.reduced&&xe&&(T.pose.nod-=.54*We,T.pose.tilt+=.222*We,T.pose.look=fe(T.pose.look,.743-1.19*w(-.286,.497,Kn(n.cross)),We));let Le=n,Me=Kn(Le.t),Fe=Le.mode==="stripe",ye=Le.mode==="button",ke=Le.mode==="fly",Xe=P%3.83,Je=ye?Xe:ke&&Le.flight.button||Fe?Me+.235:0,De=je(.252,.316,.352,.468,Je)+.887*je(.507,.575,.631,.709,Je),Ie=Fe?je(.75,.875,.97,1.114,Me)+je(1.14,1.26,1.285,1.46,Me)+je(2.481,2.67,2.772,2.861,Me):0,nt=je(.885,1.073,1.346,1.536,Xe)-.81*je(1.717,1.92,2.46,2.713,Xe),it=.538*ie(Ae(yt(Le,t)-Le.yaw),-.827,.863),pt=ke?Le.wing:0,Ee=Fe&&Le.count?je(0,.084,.179,.293,Kn(Le.t-Le.hop)):0,ut=Be(P*12+.001);if(Le.pose={cant:ke?.031*k(ut):.45*nt-.049,yaw:ke?.06:Fe?.136:ye?-.016+.484*nt+.471*je(.144,.336,.687,.884,e.arrival??-1):it+.376*nt,nod:(ye?.081:-.05)-.058*A(6.43*P)+.066*nt-.243*je(.67,.821,.934,1.14,Xe),breath:k(7.693*P),blink:(Me+.66)%3.236<.106,tail:(ye?.627:0)+.096*k(6.2*P)+.582*je(2.683,2.821,2.869,3.161,Xe),song:De,flick:nt+.269*Ee,wing:pt+.113*Ee,fly:pt+.138*Ee,feet:pt+.358*Ee,flap:[.91,.187,-.616,.126][ut%4]*pt,peck:Math.min(1,Ie*1.033),crouch:Fe?.886*je(.21,.324,.389,.487,Me)+.813*je(1.667,1.827,1.92,2.062,Me):0},ye&&e.enteringFirst&&P<5.936){let Ne=je(.061,.234,.472,.707,P),Pe=je(.581,.758,.815,1.133,P),Ge=je(.375,.563,.612,.73,P),et=w(1.187,1.561,P),$e=1-w(5.323,5.927,P),ft={yaw:-.229+.947*Ne+.47*Pe-.786*et,cant:-.087+.363*Ne-.037*Pe-.187*et,nod:.094+.358*Ge-.193*Pe-.373*et+.036*A(P*6.8),crouch:.93*Ge+.317*je(.827,.906,.933,1.066,P),flick:.63*Pe,blink:P>=.5&&P<.578,tail:.57+.346*Ne-.294*Ge+.639*Pe+.101*k(7.31*P),wing:.43*Pe,flap:.73*Pe-.21*Ge,grip:.76,song:je(.24,.308,.335,.464,P)+.85*je(.478,.548,.604,.69,P)};for(let mt in ft)Le.pose[mt]=mt==="blink"?ft[mt]:fe(Le.pose[mt]||0,ft[mt],$e)}if(ye&&Le.press&&ut>=Le.press.k){let{pose:Ne}=Le.press;Object.assign(Le.pose,{crouch:.964,yaw:.196*Ne.yaw+.615,cant:Ne.cant*.438-.097,tail:.578+.263*Ne.tail,nod:.226+.231*Ne.nod,wing:.385,flap:.428,blink:!1,song:0})}if(ke&&Le.flight.beat!=null){let Ne=ut-Le.flight.beat,Pe=Le.pose;Pe.flap=Ne===0?.916:Ne===1?.183:[.91,.19,-.727,.146][Ne%4],Pe.wing=Ne===0?.869:1,Pe.launch=Ne===0?-.585:0;let Ge=w(.043,.249,Me);Pe.yaw+=(Ne<1?.556:.44)*(1-Ge),Pe.cant+=.113*(1-Ge),Pe.nod-=.271*(1-Ge),Pe.fly=Ge,Pe.feet=w(.037,.224,Me),Pe.tail=(1-Ge)*.29+.061*k(ut)}if(ke){let Ne=Le.flight.span-Me,Pe=w(.286,.061,Ne),Ge=Le.pose;Ge.fly*=1-Pe,Ge.wing*=w(.012,.149,Ne),Ge.flap=fe(Ge.flap,.547*Ge.wing,Pe),Ge.feet*=w(.049,.197,Ne),Ge.fold=Ge.feet,Ge.nod+=.132*Pe,Ge.tail-=.407*Pe}if(Le.mode==="fence"&&Me<.38){let Ne=je(-.03,.056,.103,.37,Me);Le.pose.crouch=.823*Ne,Le.pose.tail+=.566*Ne,Le.pose.wing=.179*(1-w(.014,.158,Me)),Le.pose.flap=.061*Ne}Le.mode==="fence"&&(Le.pose.nod-=.54*We,Le.pose.cant+=.183*We,Le.pose.yaw+=.332*We);for(let Ne of r){let Pe=Kn(Ne.t),Ge=Pe+Ne.hurry*me(0,Pe-.506)*1.509,et=je(.682,.882,1.316,1.566,Ge)-je(1.531,1.851,2.307,2.536,Ge),$e=k(17.81*Pe),ft=je(.328,.445,.468,.66,Pe)*(Ne.duck?0:1),mt=je(.161,.249,.261,.446,Pe)*(Ne.duck?0:1);Ne.pose={nod:-.134+.049*A(5.36*Pe)-.987*mt-.066*ft,tilt:et*.197-.065*ft,yaw:ie(.714*et+ie(Ae(Ne.watch-Ne.angle),-.633,.633),-1.107,1.107),sniff:$e,bob:k(6.83*Pe)+.433*$e,down:Ne.duck?Ne.down:1-w(.149,.474,Pe),peek:mt,pop:ft,duck:Ne.duck,blink:(Pe+1.832)%2.362<.139||Ne.duck,clutch:je(1.822,2.045,2.221,2.422,Pe)+.323*je(.335,.406,.423,.527,Pe)}}for(let Ne of i){let Pe=P*Re*3.976+Ne.phase+k(4.526*P)*1.51,Ge=.634-.391*je(.413,.528,.689,.936,(P+Ne.phase)%1.623);if(Ne.top=.286+Ge*k(Pe),Ne.bottom=.244+Ge*k(Pe-.494),Ne.fold){let et=P-e.visit.contact,$e=je(.493,.824,1.078,1.457,et);Ne.top=fe(Ne.top,1.351-.89*$e,Ne.fold),Ne.bottom=fe(Ne.bottom,1.298-.78*$e,Ne.fold)}}u=Be(J*12+1e-5)}function Ce(J){let P=e.clock;e.end>=2||((a<=0||t.phase==="ready"&&o.mode==="hide"&&!b)&&m().index!==o.perch&&f(),a=P,E(J),N(J,P),H(J),ge(J),(u!==Be(P*12+1e-5)||!J)&&Oe(P))}function be(J){if(["mid","first","turn","back"].includes(J)){if(J==="mid"||J==="first"){let P=e.lens.camera.aspect,T=d()||P<(J==="mid"?.954:1.51),X=J==="mid"&&!T,xe=.443*je(.984,1.164,1.231,1.572,P),de=J==="first"&&!T,O=X&&P>=1.566,se=T&&J==="mid",ue=se?.489:T?-.656:de?-1.396:O?.928:.782,oe=se?Pt(.583,-1.134):T?Pt(.296,-.896):O?Pt(1.741,-.041):X?Pt(2.033+xe,.224):Pt(2.286,.108),W=T?.313:.421,ae=se?.357:O?.313:X?.349:.39,he={from:Gt(oe,ue,-W,.166),to:Gt(oe,ue,W,.157),ang:ue,span:.528,high:ae,side:-1};if(de&&(he.from=Pt(ie(1.305*e.lens.camera.aspect,1.887,2.936),-.99,.204),he.to=Gt(he.from,ue,.437,.16)),p(he.from,he.to)){Object.assign(o,he.from,{mode:"hunt",t:de?-.336:O?.255:se?.259:.235,hop:[he],id:0,yaw:ue}),L(0);let re=i[0],ze=se?.556:de?ue-.107:O?.692:X?ue-.164:ue,[Se,Ve,We,Le,Me]=se?[.49,.998,1.289,.723,1.618]:O?[.64,.832,1.384,.978,1.754]:X?[.506,.837,1.179,.627,.897]:de?[.438,.709,1.365,.314,0]:[.386,.912,1.102,.314,0];Object.assign(re,Gt(o,ze,Se,Ve),{yaw:ze,pitch:We,bank:Le,phase:Me})}if(!T||J==="mid"){let re=T?Pt(.675,-.468):O?Pt(1.796,.8153):J==="mid"?Pt(1.888+.747*xe,1.071):Pt(2.364,1.608);if(ko(t,re,.15)){r.length>=3&&r.pop();let ze=te(re,O?-1.093:X?-1.217:-1.352);Object.assign(ze,{up:1,down:0,t:O?.462:X?.439:1.372})}}}Oe(e.clock)}}return v(),{cat:o,bird:n,hills:r,flies:i,step:Ce,mark:be,reset:v,pose:Oe,flyTo:I,bolt:K,hunt:S,get hops(){return b},get focus(){return l}}}async function f1(e,t,o,n){let r=await yo(e,t,n);return[r,...await Promise.all(Array.from({length:o-1},()=>yo(e,t,{shared:r.geometry})))]}async function p1(e,t){let[o,n,r,i,c]=await Promise.all([yo("kitten",t,{lint:26,seed:424,fibreScale:.697,fur:!0}),yo("robin",t,{lint:118,seed:134,fibreScale:.363}),yo("mole",t,{lint:85,seed:135,fibreScale:.423}),f1("earth",t,3,{lint:41,seed:136,fibreScale:.476}),f1("butterfly",t,3,{lint:242,seed:137,fibreScale:.228})]),d=[o,n,r,...i,...c],{s:m,lens:{camera:f}}=e,h=u1(e),u={},{cat:a,bird:s,hills:l,flies:b}=h,x=c1(t,e,s),v=new fa.Frustum,p=new fa.Matrix4,y=we(),z,Z,V=null;function q(L){z=L,Z=z.uniforms,e.fieldFlowers=z.flowers.flowers,e.freshness=M=>{let U=Be((M.z+3.55)/.04)*m.cols+Be((M.x+3.4)/.04);return e.clock-z.floorCloth.times[U]}}function g(L){let M=rt(711+l.indexOf(L)),U=st(L.x-m.deck.x,L.z-m.deck.z);for(let C=0;C<27;C++){let Q=C%3===1,E=Q?M(.113,.186):M(.037,.167),N=Q?U+(C%2===0?-1:1)*M(.437,1.687):M(0,Re),te=Q?M(.622,1.427):M(.273,1.261),ee=Q?M(.104,.135):M(.067,.103);z.snippets.emit(L.x+k(N)*E,ee,L.z+A(N)*E,k(N)*te,Q?M(1.578,2.391):M(.569,1.604),A(N)*te,M(-Ze,Ze),-1,Q?M(.011,.018):M(.006,.016),M(.298,.537))}}function S(L){if(h.step(L),z?.flowers?.brush(a,l,L),e.end<0)for(let M of l)M.flat&&M.hit&&!M.puff&&(M.puff=!0,g(M))}function R(L,M,U,C=0,Q=0,E=M.yaw,N=!1){let te=L.root;te.position.set(M.x,M.y+Q,M.z),te.rotation.set(N?M.pitch:0,E||0,N?M.bank:0,"YXZ"),y.set(M.x,M.y+Q+C,M.z);let ee=f.position.distanceTo(y);te.visible=ee>U*.484;for(let G of v.planes)if(G.distanceToPoint(y)<-U){te.visible=!1;break}L.sync(),L.cast.visible=y.y>.041,te.visible&&(N&&(L.uniforms.uLoft.value=1-w(1.603,2.03,ee)),L.shell.visible=L.shell.visible&&(N?ee<2.03:ee<U*17.81),L.fibres.visible=ee<U*(L===n?31:18.1),L===n&&(L.uniforms.uBodyNap.value*=(1-.564*w(1.983,4.261,ee))*(1-w(4.261,5.456,ee))))}let K=L=>{L.root.visible=L.cast.visible=!1};function j(){for(let L of d)K(L);for(let L of Z.uHill.value)L.set(50,50,0);Z.uMuzzle.value.set(50,50,50),Z.uPaw.value.set(50,50,0),Z.uBird.value.set(50,50,0),x.flap.visible=!1,V=null}function D(L){if(e.end>=2){j();return}if(x.show(),v.setFromProjectionMatrix(p.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)),(a.pose!==V||a.stroll)&&Hn(o,a.pose),a.pose!==V){Gs(n,s.pose),h.focus&&zr(r,h.focus.pose);for(let[U,C]of b.entries())Ps(c[U],C.top,C.bottom);V=a.pose}if(Z.uPaw.value.set(a.x,a.z,.811*(1-w(.211,.398,a.y))),Z.uBird.value.set(s.x,s.z,1-w(.014,.096,s.y)),R(o,a,.451,.162),Z.uMuzzle.value.copy(Yn(o)),ia(o,z),L&&(s.mode==="button"||s.mode==="fly"&&s.flight.button&&s.t<1e-5)){let U=y.set(0,.474,1.003).applyMatrix4(L.bones[Qe.motor]).applyMatrix4(L.root.matrixWorld);R(n,U,.176,.083,0,s.yaw)}else R(n,s,.176,.083);for(let U=0;U<3;U++){let C=U?b[U]:jr(e,b[0],u),Q=c[U];Q.root.scale.setScalar(U===0?1.62:1.33),R(Q,C,.114,0,0,C.yaw,!0);let E=l[U],N=i[U];E&&E.up>.01?(Z.uHill.value[U].set(E.x,E.z,E.up),Z.uSpill.value[U].set(.308*k(E.angle),.308*A(E.angle)),kr(N,Be(E.t*12+1e-5)/12),N.root.scale.set(1+.113*(1-E.up),E.up,1+.088*(1-E.up)),R(N,E,.331,.07,0,E.angle)):(K(N),Z.uHill.value[U].set(50,50,0))}let M=h.focus;M&&M.down<.99&&M.pose?R(r,M,.187,.122,.016,M.angle):K(r)}return{action:h,shadow:x,attach:q,kitten:o,robin:n,mole:r,earth:i,butterflies:c,step:S,show:D,hide:j,mark:h.mark,reset:h.reset}}import*as uo from"../vendor/three.module.min.js";function d1(e,t,o,{uAge:n}){let r=new uo.Scene,i=new uo.PerspectiveCamera,c=new uo.WebGLRenderTarget(1080,278,{minFilter:uo.LinearFilter,generateMipmaps:!1}),d=e.material.uniforms;d.uAge=n;let m=o.map(f=>{let h=f.geometry.silver,{vertexShader:u,fragmentShader:a}=f.surface.material,s={...f.uniforms,uAside:{value:0},uOnlyArms:{value:0},uFinder:{value:new uo.Vector4}},l=new uo.Mesh(h,new uo.ShaderMaterial({vertexShader:u,fragmentShader:a,defines:{FABRIC:1},uniforms:s}));return l.frustumCulled=l.matrixAutoUpdate=!1,r.add(l),l});return i.rotation.y=Math.PI,function(h,u){if(!e.visible||t.end>=2)return;let a=w(1.97,.773,t.end),{x:s,y:l,z:b}=u.position,x=b-e.position.z;if(a===0||x<.02)return;i.position.set(s,l,e.position.z-x),i.projectionMatrix.makePerspective(s-4.596,s+4.596,2.394-l,.028-l,x,x+18);for(let p=0;p<o.length;p++){let{root:y}=o[p],z=m[p];z.visible=o[p].cast.visible,z.matrix.copy(y.matrixWorld),z.matrixWorldNeedsUpdate=!0}let v=h.getClearAlpha();h.setClearAlpha(0),h.setRenderTarget(c),h.render(r,i),h.setRenderTarget(null),h.setClearAlpha(v),d.uReflect.value=a,d.uMirror.value=c.texture}}import*as xt from"../vendor/three.module.min.js";import*as zt from"../vendor/three.module.min.js";import*as Tt from"../vendor/three.module.min.js";var Ac=`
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
}`,Ec=`
${Ot}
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
}`,h1=2.39996323,fo=(e=0,t=0,o=0)=>new Tt.Vector3(e,t,o),Go=(e,t,o=0)=>fo(k(e)*t,o,A(e)*t),Qc=fo(0,1,0);function pa(e){return fo().crossVectors(Math.abs(e.y)<.976?Qc:fo(0,0,1),e).normalize()}function _c(e,t){return Go(e,Vt(me(0,1-t*t)),t)}var Qn=[.296,.185,.119];function or(){let e=[],t=[],o=[],n=[],r=[];function i(d,m,f,h,u=.611,a=0,s=0,l=0){return e.push(d.x,d.y,d.z),t.push(m.x,m.y,m.z),o.push(f[0],f[1],f[2],h),n.push(u,a,s,l),e.length/3-1}function c(d){let m=new Tt.InstancedBufferGeometry,f=(h,u,a)=>m.setAttribute(h,new Tt.Float32BufferAttribute(u,a));f("position",e,3),f("normal",t,3),f("material",o,4),f("fold",n,4),m.setIndex(r);for(let h of["origin","volume","exposure"]){let u=new Tt.InstancedBufferAttribute(new Float32Array(d*4),4);d>1&&u.setUsage(Tt.DynamicDrawUsage),m.setAttribute(h,u)}return m}return{pin:i,idx:r,batch:c}}function Sn(e,t,o,n,r,i,c=5){let d=o.clone().sub(t).normalize(),m=pa(d),f=fo().crossVectors(d,m),h;for(let u=0;u<=c;u++){let a=u*Re/c,s=m.clone().multiplyScalar(A(a)).addScaledVector(f,k(a)),l=e.pin(t.clone().addScaledVector(s,n),s,i,.023,.2);e.pin(o.clone().addScaledVector(s,r),s,i,.023,.291),u&&e.idx.push(h,l,h+1,h+1,l,l+1),h=l}}function m1(e,t,o){let n=rt(862196),r=or(),{pin:i,idx:c}=r,d=[.281,.333,.114],m=(f,h,u)=>k(6.3*f-5.48*h-.847)*A(8.44*u+.665)+.59*k(10.3*h+3.67*u+5.84*f);for(let f=0;f<=o;f++)for(let h=0;h<t;h++){let u=Re*(h+f%2*.5)/t,a=Ze*(f/o-.5),s=Go(u,A(a),k(a)),l=m(s.x,s.y,s.z),b=i(s.clone().multiplyScalar(.815+.088*l),s.normalize(),d,.31,.357+.145*l);if(f){let x=h+1===t?b+1-t:b+1;c.push(b-t,x-t,b,b,x-t,x)}}for(let f=0;f<e;f++){let h=f*h1,u=2*n(.047,.943)-1,a=_c(h,u),s=pa(a),l=fo().crossVectors(s,a),b=n(.776,1.18),x=a.clone().multiplyScalar(n(.585,.747)),v=n(.812,1.193),p=n(0,6.28),y=f%4===0?6:5;for(let z=0;z<y;z++){let Z=z*Re/y+p+n(-.236,.236),V=s.clone().multiplyScalar(A(Z)).addScaledVector(l,k(Z)),q=V.clone().cross(a),g=V.clone().multiplyScalar(n(.43,1.06)).addScaledVector(a,n(.39,1.231));g.y-=n(.032,.574),g.normalize();let S=q.clone().addScaledVector(a,n(-.407,.476)).normalize(),R=S.clone().cross(g).normalize(),K=n(.791,1.116),j=[.351*K*v,.393*K*(.626+.374*v),.126*K],D=x.clone().addScaledVector(V,.09),L=n(.261,.399)*b,M=L*n(.25,.356),U=ce=>j.map(_=>_*ce),C=n(-1,1),Q=a.clone().multiplyScalar(.692).addScaledVector(R,.42).addScaledVector(g,.46).normalize(),E=(ce,_,I,Y,F)=>i(D.clone().addScaledVector(g,L*ce).addScaledVector(S,_*M).addScaledVector(R,M*I),Q.clone().addScaledVector(S,_*.641).addScaledVector(R,.927*(.36-ce)).normalize(),U(F),.94,Y,Math.abs(_),C,f<13?0:(f-12)/19),N=E(0,0,0,.02,.653),te=E(.344,.907,.179,.41,1.063),ee=E(.392,-.876,.014,.46,.986),G=E(.646,0,-.314,.727,.952),$=E(.732,.801,.077,.837,1.084),H=E(.692,-.826,-.18,.744,1.02),ne=E(.98,-.16,-.558,.937,1.17);c.push(N,te,ee,te,G,ee,te,$,G,G,H,ee,$,ne,G,G,ne,H)}}return r}function $c(){let{pin:e,idx:t,batch:o}=or(),n=rt(6512),r=[.283,.178,.076];function i(c,d,m,f,h,u,a,s){let l=fo(c,d,m),b=fo(f,h,u),x=b.clone().sub(l),v=pa(x.clone().normalize()),p=Z=>l.clone().addScaledVector(x,Z).add(Go(s,.031*k(Ze*Z),.111*k(Ze*Z)*a)),y=(Z,V,q,g,S,R)=>{let K=V.clone().cross(q).normalize();K.y<0&&K.negate();let j=g*n(.146,.252),D=n(-1,1),L=n(-.52,.468),M=(Q,E)=>{let N=k(Ze*Q),te=S*1.49*Math.pow(N,.531)*(1.157-Q*.419),ee=Z.clone().addScaledVector(V,g*Q).addScaledVector(q,E*te).addScaledVector(K,j*N+(.323*Math.abs(E)+L*E*Q)*te),G=K.clone().addScaledVector(V,.649*(2*Q-1)).addScaledVector(q,-.373*E).normalize(),$=(.769+.252*Q)*(E?1.049:.936);return e(ee,G,R.map(H=>H*$),1.29,.147+Q*.823,E,D)},U=M(0,0);for(let Q=1;Q<=2;Q++){let E=Q/3,N=M(E,-1),te=M(E,0),ee=M(E,1);Q===1?t.push(U,te,N,U,ee,te):t.push(U-1,U,te,te,N,U-1,U,U+1,ee,ee,te,U),U=te}let C=M(1,0);t.push(U-1,U,C,U,U+1,C)},z=l;for(let Z=0;Z<9;Z++){let V=p((Z+1)/9);if(Sn({pin:e,idx:t},z,V,a*(.011-94e-5*Z),a*(.011-94e-5*(Z+1)),r,3),Z){let q=Z%2===0?-1:1,g=Z===8?V:z.clone().lerp(V,n(.13,.89)),R=V.clone().sub(z).normalize().multiplyScalar(n(.38,.78)).addScaledVector(v,Z===8?.035:n(.652,1.1)*q);R.y+=n(-.746,.3),R.normalize();let K=pa(R);K.applyAxisAngle(R,n(-.587,.616));let j=n(.91,1.198),D=a*n(.178,.276)*(1-.256*(Z/9)**2);y(g,R,K,D,D*n(.232,.344),[.354*j,.446*j,.102*j])}z=V}}return i(0,0,0,.684,-.119,.117,.893,.44),i(.223,.048,.041,.593,-.361,-.268,1,1.33),i(.376,.033,.065,.514,-.279,.557,.913,2.7),{batch:o}}function el(e,t,o){let n=rt(9628);function r(d){return d.z<-5.064&&d.x>-5.52&&(d.x=-5.52+.427*Math.tanh((d.x+5.52)/.427)),d}function i(d,m,f,h=1){let u=d,a=m.length;for(let s=0;s<a;s++){let l=s/a,b=(s+1)/a,x=r(fo(...m[s]));Sn(t,u,x,.874*f*(1.071-l),.874*f*(1.071-b),Qn,7);let v=s===0?1:s===1?3:6,p=x.clone().sub(u).normalize(),y=Math.atan2(-p.z,p.x);for(let z=0;z<v;z++){let R=function(K,j,D){if(K.x>-6.314&&K.z<-4.375){let M=j-.268915,U=(-4.997-K.x)/D;if(.531+.527*A(M)>U){let C=Math.acos(ie((U-.531)/.527,-1,1));j=.268915+(k(M)<0?-1:1)*(C+.11*(Ze-C))}}let L=D*n(.635,1.334);o.push({p:K,s:D,h:L,twig:!0,cs:A(j),sn:k(j),sun:n(.648,1),sky:n(.61,1),dye:n(.647,1.064),reach:new Tt.Sphere(K,.939*me(D,L)+.082)})},Z=u.clone().lerp(x,ie((.614+z)/v)),V=y+((z+s)%2?.97:-.97)+n(-.44,.51),q=r(Z.clone().add(Go(V+1.571,n(.247,.69),n(-.11,.26)))),g=r(Z.clone().lerp(q,.486).add(Go(V,.087,.065)));Sn(t,Z,g,.013,.0087,Qn,5),Sn(t,g,q,.0087,.004,Qn,5);let S=n(.759,1.162)*h*.749;R(q,V+n(-.741,.71),S),z%4!==1&&R(g,V+(s%2?1:-1)*1.33,S*n(.748,1.25))}u=x}return u}i(e[2](.461),[[-7.259,2.497,1.331],[-6.985,2.471,.823],[-6.482,2.474,.29],[-6.173,2.647,-.223]],.076,.832),i(e[2](.659),[[-7.255,3.872,.354],[-6.963,4.094,-.534],[-6.473,4.325,-1.37],[-6.095,4.441,-2.118],[-5.467,4.217,-2.639]],.107,1.107),i(e[0](.701),[[-6.5681,3.5891,-8.2681],[-6.1448,3.8018,-7.5239],[-5.7093,3.7813,-6.3971],[-5.623,3.748,-5.528]],.078,.9828),i(e[1](.692),[[-8.857,2.042,-3.116],[-8.219,2.216,-2.551],[-7.755,2.65,-2.379]],.064,.716),i(e[6](.591),[[-7.5669,2.7748,10.3292],[-6.8927,2.983,10.9123],[-7.0066,3.8881,11.5525],[-6.968,4.296,11.981]],.074,.7834),i(e[2](.542),[[-7.117,3.146,.37],[-6.771,3.669,-.486],[-6.337,3.742,-1.364],[-6.19,3.804,-2.183]],.084,.898),i(e[2](.487),[[-7.553,2.818,.167],[-7.6,2.961,-.784],[-7.193,3.064,-1.52],[-7.238,3.284,-2.453],[-6.713,3.417,-2.918]],.073,.837),i(e[2](.465),[[-7.117,2.896,1.605],[-6.475,3.277,1.418],[-6.279,3.931,.917],[-5.799,3.817,.176]],.068,.746),i(e[1](.694),[[-9.2282,2.4889,-3.4504],[-8.9475,2.7748,-4.2114],[-8.3828,2.8852,-4.7738],[-7.6288,2.8137,-4.7103],[-7.188,2.66,-5.406]],.076,.7291),i(e[0](.752),[[-6.6799,3.5784,-7.7185],[-6.5825,4.3362,-7.0012],[-5.7866,4.9301,-6.0839],[-4.819,4.799,-5.879]],.061,1.0134),i(e[6](.791),[[-7.457,3.376,9.935],[-7.218,3.924,10.783],[-6.871,4.13,11.408],[-6.274,4.235,12.582]],.064,1.189),i(e[6](.397),[[-7.49,2.0287,10.3552],[-7.19,2.3231,10.6551],[-6.7947,2.5705,11.3448],[-6.545,3,11.995]],.092,.9086),i(e[0](.37),[[-6.953,2.45,-8.328],[-6.393,2.39,-8.138],[-5.663,2.56,-7.618],[-5.251,2.18,-7.318]],.068,.473),i(e[0](.513),[[-6.8058,3.3812,-8.1587],[-6.7501,3.5394,-7.6517],[-6.2936,3.7946,-6.8527],[-6.0051,3.4278,-6.2603],[-5.452,3.401,-5.758]],.058,.439),i(e[0](.451),[[-6.8862,3.1583,-7.9766],[-6.2773,3.4189,-7.5097],[-5.8549,3.6969,-7.0128],[-5.589,3.6752,-6.2676],[-5.181,3.525,-5.91]],.082,.5048),i(e[0](.456),[[-7.031,2.94,-9.331],[-6.613,3.027,-9.597],[-6.032,3.53,-9.421],[-5.527,3.516,-8.913],[-5.331,3.235,-8.576]],.074,.619),i(e[0](.382),[[-6.89,2.489,-8.422],[-6.941,2.524,-7.877],[-7.01,2.438,-7.297],[-6.746,2.481,-6.778]],.066,.488),i(e[1](.686),[[-8.7626,2.2897,-3.5032],[-8.2272,2.585,-4.0625],[-7.7457,3.1739,-4.3719],[-7.1896,3.2698,-4.2301],[-6.559,3.1877,-3.705]],.063,.4953),i(e[0](.503),[[-6.726,3.114,-8.829],[-6.206,3.485,-9.115],[-5.514,3.652,-8.663],[-5.115,3.888,-8.183]],.072,.551),i(e[0](.462),[[-7.128,2.828,-8.65],[-6.568,3.081,-8.688],[-5.934,2.996,-8.414],[-5.521,2.589,-7.868]],.061,.428);let c=i(e[1](.733),[[-8.2059,2.2507,-3.387],[-7.5964,2.5143,-3.7233],[-7.1464,2.8286,-4.1725],[-6.4587,3.1492,-4.2995],[-5.919,3.516,-3.915]],.077,.8245);i(e[0](.285),[[-7.126,1.896,-8.351],[-6.586,1.99,-7.764],[-6.097,2.236,-7.38],[-5.505,2.365,-6.99],[-5.044,2.254,-6.441]],.057,.841),i(e[1](.631),[[-8.492,3.095,-5.917],[-7.907,3.236,-5.52],[-7.419,3.167,-5.18],[-7.173,3.014,-4.701]],.067,.9018),i(e[1](.586),[[-8.315,2.859,-6.217],[-7.776,2.735,-6.16],[-7.334,2.759,-5.966],[-6.906,2.76,-5.622]],.071,.5341);{let d=c,m=fo(-5.656,3.408,-4.201),f=fo(-5.387,3.08,-4.315);Sn(t,d,m,.007,.011,Qn,5),Sn(t,m,f,.011,.005,Qn,5);let h=1.11,u=1.32,a=.632;o.push({p:f,s:h,h:u,twig:!0,cs:A(a),sn:k(a),sun:.85,sky:.763,dye:.913,reach:new Tt.Sphere(f,.939*me(h,u)+.082)})}}function tl(e,t){let o=or(),n=[],r=rt(50132),i=[],c=[],d=[],m=(a,s)=>a.map(l=>l*s);function f(a,s,l,b,x){Sn(o,a,s,l,b,m(Qn,r(.869,1.082)),x)}for(let a of e){let{x:s,z:l,y:b,h:x,w:v,a:p}=a,y=r(-1,1),z=S=>fo(s+v*S*(.35*y+.118*A(9*S)),b+x*3.76*S,l+v*(S*.169+k(S*7.92)*.069));d.push(z);let Z=[],V=a.y>=-.127&&x>.615;if(V)for(let S=0;S<9;S++)f(z(S/9),z((S+1)/9),v*(.192-.017*S),v*(.179-.017*S),8);let q=V?13:9;for(let S=0;S<q;S++){let R=p+S*h1+r(-.26,.213),K=S/(q-1),j=r(1.096,1.535)*v*(1.096-.851*K*K),D=z(.385+.56*K).add(Go(R,j,x*(.914+.22*K+r(-.392,.288)))),L=z(.322+.426*K),M=L.clone().lerp(D,.497).add(Go(R+.945,r(.043,.201),r(-.216,.197))),U=M.clone().lerp(D,.59).add(Go(R-1.62,.073,.037));V&&(f(L,M,v*.087,v*.057,6),f(M,U,v*.061,v*.04,5),f(U,D,v*.045,v*.011,5));let C=r(.813,1.218)*a.shade*(a.edge?1.25:1);for(let Q=0;Q<3;Q++){let E=Q===0?0:Q===1?-1:1,N=E?M:U,ee=E?(E?U:D).clone().add(Go(R+E*r(.93,1.63),r(.348,.736)*v,r(-.428,.247)*x)):D;if(V&&E){let _=N.clone().lerp(ee,.62).add(Go(R+2.27*E,.067,-.093));f(N,_,v*.037,v*.026,4),f(_,ee,v*.029,.008,4)}let G=r(.442,.783)*(E?.894:1)*(a.loft??1),$=x*G*r(.661,1.019),H=v*G*r(.861,1.174),ne=r(0,Re),ce={p:ee,s:H,h:$,sn:k(ne),cs:A(ne),dye:C*r(.859,1.074),reach:new Tt.Sphere(ee,me($,H)*1.126+.077)};n.push(ce),Z.push(ce)}}let g=new Tt.Sphere().makeEmpty();for(let S of Z)g.union(S.reach);i.push({brush:Z,extent:g})}el(d,o,c);let h=fo(),u=n.concat(c);for(let a of u){let s=0,l=0;for(let b of u){if(a===b)continue;let x=b.p.y-a.p.y;if(x<-.92||x>3.94)continue;h.subVectors(b.p,a.p);let v=h.lengthSq();if(v>14.37)continue;let p=h.dot(t),y=b.twig?b.s*.286:b.s;if(p>.047){let Z=y+(a.twig?.112:.28)*a.s+.167*p,V=(v-p*p)/(Z*Z);V<2.21&&(s+=.853*me(0,1-V*.662)**2)}let z=y*y;l+=z/(z+v+(a.twig?.124:1.32)*a.s*a.s)*w(-.68,.865,x)}a.sky=.168+.832*Jt(-.408*l),a.sun=a.twig?a.sun*(.151+.849*Jt(-1.189*s)):Jt(-2.164*s)}return{clumps:n,clusters:i,forks:o,grafts:c}}function v1(e,t){let{clumps:o,clusters:n,forks:r,grafts:i}=tl(e.tree,t.sun),c=new Tt.ShaderMaterial({uniforms:t.uniforms,vertexShader:Ac,fragmentShader:Ec,side:Tt.DoubleSide,blending:Tt.NoBlending}),d=new Tt.Group;function m(l,b){let x=new Tt.Mesh(l.batch(b),c);x.frustumCulled=!1,x.renderOrder=8,d.add(x);let v=(z,Z,V,q,g,S,R,K)=>{let{origin:j,volume:D,exposure:L}=x.geometry.attributes,M=x.geometry.instanceCount++;j.setXYZW(M,z.x,z.y,z.z,1),D.setXYZW(M,Z,V,q,g),L.setXYZW(M,S,R,K,0)},p=()=>x.geometry.instanceCount=0,y=()=>{let z=x.geometry.instanceCount;if(x.visible=z>0,z)for(let Z of["origin","volume","exposure"]){let V=x.geometry.attributes[Z];V.clearUpdateRanges(),V.addUpdateRange(0,z*4),V.needsUpdate=!0}};return p(),{mesh:x,add:v,reset:p,show:y}}let f=m(r,1);f.add(fo(),1,1,1,0,.23,.4,1),f.show();let h=m(m1(31,10,7),o.length),u=m($c(),i.length),a=m(m1(13,10,7),o.length);function s(l,b){let x=l.position;h.reset(),a.reset(),u.reset();for(let v of i)b.intersectsSphere(v.reach)&&u.add(v.p,v.s,v.h,v.cs,v.sn,v.sun,v.sky,v.dye);for(let v of n)if(b.intersectsSphere(v.extent))for(let p of v.brush){if(!b.intersectsSphere(p.reach))continue;(x.distanceToSquared(p.p)<312*p.s*p.h?h:a).add(p.p,p.s,p.h,p.cs,p.sn,p.sun,p.sky,p.dye)}h.show(),a.show(),u.show(),f.mesh.visible=h.mesh.visible||a.mesh.visible||u.mesh.visible}return{root:d,frame:s,clumps:o,layers:[f,h,a,u]}}var y1=[-1,1].flatMap(e=>[[e*1.226,9.164,.562,.339,"hosta"],[e*1.905,9.197,.584,.548,"box"],[e*2.559,9.118,.643,.4,"salvia"],[e*3.207,5.331,.526,.367,e<0?"hosta":"salvia"]]),da=["hosta","ground","plume","foxglove","salvia","fern","allium","bush","climbing","ivy","topiary","hedge","may"];function x1(e=13758){let t=rt(e),o=a=>a[Math.floor(t(0,a.length))],n=Object.fromEntries([...da,"tree"].map(a=>[a,[]]));function r(a,s,l,b=1,x=b,v=-.037,p=t(0,Re),y=0,z=1){let Z=t(-1,1),V=t(.841,1.165);a==="ivy"&&(v+=1.722*(1-x)),n[a].push({x:s,z:l,y:v,w:b,h:x,a:p,seed:Z,shade:V,variant:y,pad:z})}let i=(a,s)=>Math.hypot(a+1.6,s-3.645);for(let a of[-1,1]){let s=a<0?Ze*.5:-Ze*.5;for(let l=0;l<25;l++){let b=-4.291+l*.377+t(-.119,.106),x=a<0,v=me(0,Math.abs(b)-3.129),p=o(x?["ground","ground","hosta","ground","salvia","fern"]:["fern","hosta","hosta","plume","ground","ground"]),y=p==="ground"?t(.759,1.43):t(.572,.992);r(p,a*t(3.695,3.795),b,y,y),(p!=="ground"||t()<.51)&&r("ground",a*t(3.731,4.031),b+.202,t(.734,1.38));let z=b+t(-.119,.192),Z=o(x?["salvia","salvia","bush","bush","plume","fern","ground"]:["fern","bush","bush","allium","allium","salvia","hosta"]),V=t(.924,1.41);if(r(Z,a*t(4.002,4.281),z,V,V,-.033,t(0,Re),Z==="bush"&&(!x||t()<.37)?1:0),l%2===1&&Math.abs(z)<4.2){let q=x?t(.73,1):t(.686,1.026),g=x?2:t()<.69?1:2;for(let S=0;S<g;S++){let R=a*t(4.472,4.816),K=S?q*t(.683,.924):Math.min(1.046,q*1.129);r("foxglove",R,z+(S?.256:0),t(.82,1.14),K,-.034,s+t(-1.56,1.13),t()<.376?1:0)}}else r(o(["hosta","fern","salvia","ground"]),a*t(4.422,4.766),b,t(1,1.46));r("ground",a*t(4.279,4.767),z+.08,t(1.21,1.76))}r("climbing",a*4.638,-5.169,1,.961,-.031,-.14*a,1),r("climbing",a*4.723,-5.21,.83,.898,-.004,-a*.369,.939),r("bush",a*4.492,-4.879,1.398,1.521,-.013,-a*.37,1);for(let l=0;l<4;l++)r("ground",a*t(4.359,4.81),t(-5.113,-4.61),t(.972,1.487))}let c=["salvia","bush","plume","salvia","bush","hosta","plume","allium","bush","plume","salvia","plume","bush","salvia","salvia","plume","bush","salvia","plume"];for(let a=0;a<c.length;a++){let s=c[a],l=(a-9)*.371+t(-.062,.062),b=s==="bush"?t(.843,1.02):s==="salvia"?t(.657,.923):s==="allium"?.741:t(.862,1.31);r(s,l,t(-4.36,-4.066),t(.786,1.187),b),t()<.5&&r(s,l+.183,t(-4.37,-3.98),t(.624,.936),.727*b);let x=o(["hosta","ground","ground","ground","ground","ground","fern"]);r(x,l+.063,t(-3.949,-3.817),t(.684,1.014),x==="ground"?t(.72,1.311):t(.45,.792)),r("ground",l-.115,t(-4.14,-3.881),t(.832,1.114)),r("ground",l+.112,t(-4.371,-4.188),t(.887,1.33))}for(let a=0;a<21;a++){let s=(a-10)*.331+t(-.057,.057);for(let l=0;l<3;l++){let b=3.839+.382*l+t(-.077,.075),x=.13+.87*w(.19,1.228,i(s,b)),v=l===0?"ground":o(["ground","hosta","ground","fern","ground","ground","salvia","plume","bush"]),p={ground:1.29,plume:.79,fern:.473,hosta:.828,salvia:.58,bush:.632}[v]*t(.613,1.074)*x;r(v,s+t(-.092,.092),b,t(.673,1.027),p),l!==0&&r("ground",s+t(.054,.183),b-.113,t(.714,1.194),x*t(.773,1.207))}}for(let[a,s,l,b,x]of y1){let v=.021+.884*b;x==="box"?r("topiary",a,s,1,.96,v):r(x,a,s,l*(x==="hosta"?2.422:2.082),t(1.109,1.448),v),x==="salvia"&&r("hosta",a,s,l*2.216,.96,v),x==="hosta"&&r("salvia",a,s+.06,.834,.921,v)}for(let a=0;a<17;a++){let s=-4.931+a*.981;r("hedge",5.538,s,t(.995,1.047),t(.765,.833),1.683,-Ze/2),a!==0&&r("ivy",5.018,s+t(-.165,.15),t(.893,1.223),t(.673,1.009),0,-Ze/2+t(-.03,.023))}for(let a=0;a<=10;a++)r("hedge",a*.984-4.92,11.438,1.063,t(1.249,1.363),1.89,Ze);for(let a=0;a<6;a++){let s=[-4.13,-2.97,-1.145,1.09,2.93,4.176][a],l=[.598,.803,.742,.72,.808,.583];r("climbing",s,10.693,t(.873,1.133),l[a],-.027,Ze+t(-.113,.114),t(.19,.515)),r("climbing",s+.487,10.717,t(.867,1.126),l[a]*.9,-.021,Ze+t(-.242,.231),t(.15,.73))}for(let a=0;a<23;a++){let s=-4.78+.431*a;r(o(["bush","salvia","foxglove","fern","ground","hosta"]),s,t(9.986,10.311),t(1.12,1.742),t(.824,1.265)),r("ground",s+t(-.139,.117),t(10.213,10.586),t(1.227,1.973)),r("fern",s+t(-.158,.107),t(9.808,10.061),t(.734,1.672),t(.775,1.65))}for(let a=0;a<=7;a++)r("tree",-t(6.918,8.35),-6.081+a*2.598,t(.89,1.364),t(.841,1.315),0);for(let a=0;a<=4;a++)r("tree",-6.743+a*3.725,t(13.729,16.844),t(.816,1.281),[.813,.716,.737,.821,.989][a],0);for(let a=0;a<4;a++)r("tree",t(7.58,9.91),t(9.93,14.46),t(.769,1.145),t(.667,.925),0);t=rt(e^2855395808);for(let a=0;a<59;a++){let s=a*.118-3.424;r("ground",s,t(-4.136,-3.811),t(1.002,1.563),t(.871,1.437));let l=t(3.845,4.541);r("ground",s,l,t(1.171,1.558),(.26+.74*w(.036,.657,i(s,l)))*t(1.002,1.451))}for(let a=0;a<77;a++){let s=-4.924+a*.128;r("ground",s,t(9.794,10.487),t(1.239,2),t(1.416,2.438));for(let l of[-1,1]){let b=-4.421+a*.119;r("ground",l*t(3.779,4.126),b,t(1.123,1.584),t(1.124,1.992)),r("ground",l*t(4.214,4.782),b,t(1.457,2.081),t(1.282,2.397))}}for(let a=0;a<10;a++){let s=a*1.982-6.16;r("tree",-t(9.016,10.714),s,1.347,t(.568,.895),-.856),r("hedge",-6.351,s+.219,1.934,t(.617,1.089),1.07,Ze/2),r("hedge",-6.309,s+.217,1.994,2.135,-.055,Ze/2)}for(let a of n.tree)a.x<0&&a.z<-.9&&(a.y===0?(a.w*=.768,a.z<-5?a.z-=1.732:(a.z+=1.62,a.h*=1.368)):a.y-=.535);t=rt(e^3598363579);for(let a=0;a<5;a++)r("tree",-t(8.638,9.775),t(-9.685,-4.981),t(.587,.884),t(.312,.492),t(-.116,.243));Object.assign(n.tree[0],{z:-8.897,x:-7.436,h:1.496,w:.689}),Object.assign(n.tree[1],{z:-6.155,x:-8.919,w:.924,h:1.304}),Object.assign(n.tree[2],{z:2.029,x:-7.728,w:.913,h:1.359}),Object.assign(n.tree[3],{z:3.718,x:-9.81,w:.935,h:1.02}),Object.assign(n.tree[6],{x:-7.448,z:9.43,h:1.48,w:.715}),Object.assign(n.tree[7],{x:-8.124,z:13.36,h:1.436,w:.832});for(let a of[0,6,7])n.tree[a].loft=.561;n.tree[1].loft=.618;for(let a of n.hedge)a.x<-5.99&&a.z<-.9&&(a.y-=.42);for(let[a,s,l,b,x]of[[-8.816,-.021,-11.417,.618,1.313],[-10.806,-.137,-12.27,.581,1.472],[-10.524,.696,-8.749,.578,1.075]])r("tree",a,l,x,b,s),n.tree[n.tree.length-1].edge=!0;Object.assign(n.tree[29],{x:-9.421,y:.231,z:-7.441,h:.464,w:.876}),Object.assign(n.tree[30],{x:-9.432,y:.398,z:-8.435,h:.471,w:.929}),Object.assign(n.tree[8],{x:-6.11,y:0,z:15.15,h:.921,w:.843}),Object.assign(n.tree[9],{x:-4.854,y:0,z:16.031,h:1.032,w:.874}),Object.assign(n.tree[10],{x:.085,y:0,z:16.283,h:.939,w:.967}),Object.assign(n.tree[11],{x:4.52,y:0,z:15.697,h:.794,w:.744}),Object.assign(n.tree[12],{x:8.644,y:0,z:15.573,h:1.067,w:.861}),Object.assign(n.tree[13],{x:8.621,y:0,z:13.311,h:.835,w:.8568}),Object.assign(n.tree[14],{x:8.414,y:0,z:14.255,h:.787,w:.7784}),Object.assign(n.tree[15],{x:9.77,y:0,z:10.412,h:.822,w:.9853}),Object.assign(n.tree[16],{x:9.579,y:0,z:12.698,h:.894,w:.8715}),Object.assign(n.tree[26],{x:-9.773,y:-.624,z:14.067,h:.797,w:.881}),t=rt(e^213226);for(let[a,s,l,b,x]of y1)if(x!=="box")for(let v=0;v<3;v++){let p=2.094*v+t(-.334,.382);r("ground",a+.174*l*k(p),s+.174*l*A(p),t(.699,.9)*l,t(.451,.616),.022+b*.885)}t=rt(e^741343);for(let[a,s]of[[-3.122,-4.043],[-2.367,-3.928],[-1.299,-3.92],[-.571,-4.157],[.274,-4.047],[1.317,-3.911],[2.306,-3.966],[3.173,-3.951]])r("may",a,s,t(.856,1.109),t(.926,1.148),-.024,t(-.693,.524));for(let a of n.plume)a.z<-3.66&&Math.abs(a.x)<3.579&&(a.h=Te(a.h,1.042));for(let a of n.salvia)a.z<-3.65&&Math.abs(a.x)<3.556&&(a.h=Te(1.012,a.h*1.167));t=rt(e^3817329);for(let a of n.ivy)a.variant=t(-.216,.243),a.w*=t(.93,1.147),a.z>2.126&&a.z<2.93&&(a.variant=.143),a.z>10.064&&(a.variant=-.34);for(let[a,s,l]of[[-4.634,.18,.617],[-2.596,-.149,.388],[-.613,.175,.96],[1.626,-.27,.485],[3.31,.133,.91],[5.357,-.312,.734],[6.483,.242,.467],[9.262,-.183,.81]])r("ivy",4.994,a,t(.831,.92),l,0,-Ze*.5+t(-.022,.024),s);let d=n.climbing.filter(a=>a.z>10);[[-4.206,.546,.085],[-3.716,.678,.062],[-3.291,.827,.077],[-2.062,.795,-.047],[-1.887,.721,.053],[-1.119,.636,-.022],[.704,.691,.062],[1.752,.725,-.078],[2.18,.599,.057],[2.751,.795,.051],[3.629,.864,-.04],[4.183,.625,-.038]].forEach(([a,s,l],b)=>{Object.assign(d[b],{x:a,h:s,cane:l,variant:t(.252,.647)})});for(let a of n.foxglove)a.z>9.7&&qe(a.x)<.667&&(a.x+=Math.sign(a.x)*1.574,a.h*=.857);for(let a of[-1,1]){let s=a<0?Ze*.5:-Ze*.5;for(let l=0;l<5;l++)r("hosta",a*(2.736+l*.242),t(4.565,4.753),t(.798,1.228),t(.697,.921)),r("ground",a*(3.436+l*.334),t(4.587,4.782),t(1.281,1.956),t(1.437,1.965));for(let[l,b,x,v,p,y]of[[3.66,4.627,"salvia",1.332,1.12,0],[3.875,4.219,"fern",1.126,1.187,0],[3.584,4.177,"bush",.893,1.29,1],[4.231,4.54,"foxglove",1.178,.967,a<0?0:1],[4.723,4.746,"foxglove",.942,1.032,a<0?.91:0],[4.55,4.293,"foxglove",.871,.768,0],[4.153,4.559,"fern",1.341,1.386,0],[3.723,3.691,"may",1.051,1.092,0],[4.017,3.809,"bush",1.134,1.554,.891]])r(x,a*l,b,v,p,-.031,s+t(-.628,.792),y);for(let l=0;l<8;l++)r("salvia",a*t(2.274,4.831),t(9.832,10.291),t(1.253,1.632),t(1.219,1.965))}for(let a of n.salvia)a.z<-3.64&&qe(a.x)<3.51&&(a.h=Te(a.h,.964));for(let a of n.plume)a.z>3.64&&qe(a.x)<3.51&&(a.h=Te(a.h,.759));for(let a of n.foxglove)a.h=Te(a.h,1.047);for(let a of n.hedge)a.x>5.24&&a.z<10.494&&(a.h=Te(.808,a.h),a.x+=.021*a.seed-.024),(a.x>5.24||a.z>10.97)&&(a.seed>.13&&(a.a+=Ze),a.w*=1+.049*a.seed,a.a+=.032*k(8.138*a.z+11.032*a.x));for(let a of["ground","plume","hosta","fern","salvia","bush"])for(let s of n[a]){if(qe(s.x)>3.51||s.z<3.65||s.z>4.836)continue;let l=1-w(3.765,4.173,s.z);s.h*=1-(.472+(.767-.472)*l),s.w*=1-.12*l}t=rt(e^57243);for(let a of[-1,1])for(let s=0;s<49;s++){let l=3.624+t(-.021,.063),b=-3.539+s*.145+t(-.046,.038);r("ground",a*l,b,t(.614,.964),t(.681,1.589))}let m=n.foxglove,f=m.filter(a=>a.x<-4.1&&a.z<-.363);for(let[a,s,l,b,x,v,p]of[[0,-4.396,-3.369,1.046,.948,.826,1.587],[1,-4.374,-3.729,.943,.885,.101,.582],[2,-4.357,-4.117,.944,.878,0,.261],[3,-4.834,-2.814,.572,.934,0,.697],[4,-4.716,-2.074,.778,1.033,.075,1.976],[5,-4.528,-1.808,.575,.91,.934,.914]])f[a]&&Object.assign(f[a],{x:s,z:l,h:b,w:x,variant:v,a:p});for(let a of n.bush)a.x<-4.1&&a.z<-2.012&&a.z>-4.659&&(a.h*=.684,a.w*=.826,a.variant=.346);for(let a of n.may)a.z<0&&(a.h*=.494,a.w*=.494,a.shade*=.79);for(let a of["plume","salvia","bush"])for(let s of n[a])qe(s.x)<3.53&&s.z<-3.65&&(a==="bush"&&(s.h=Te(1.154,s.h*1.517),s.a*=.251,s.w*=1.306,s.variant=.042),a==="plume"&&(s.h=me(.806,Te(1.055,s.h)),s.shade*=1.076),a==="salvia"&&(s.h=me(.832,Te(.963,s.h*1.236)),s.w*=1.176));let h=n.plume.find(a=>a.x<-4.1&&a.z<-3);h&&Object.assign(h,{x:-3.856,z:-3.819,w:1.091,h:1.087}),t=rt(e^840786);for(let a of[-1.652,-.813,-.112,.576,1.292,1.737,2.577,3.246])r("salvia",a,-4.284+t(-.137,.122),t(.977,1.23),t(.882,.96));for(let a of n.climbing)if(a.z<0){let s=Math.sign(a.x),l=a.h<.948;a.x=s*(l?4.697:4.636),a.a=-s*(l?.833:.479),a.cane=s*(l?.008:-.008),a.w*=l?.902:.948,a.shade*=.867,a.h=l?.801:.955}n.foxglove=m.filter(a=>a.x<0||a.z>-3.056),n.allium=n.allium.filter(a=>a.z<1.76||a.z>4.266);for(let a of n.allium)a.x>3.5&&(a.z<-2.577&&Object.assign(a,{x:4.427,z:-2.147,w:1.099,h:1.146}),a.z>1.2&&a.z<1.76&&Object.assign(a,{x:4.239,z:1.238,h:1.291,w:1.299}));let u=m.filter(a=>a.x>3.5&&a.z>1.23&&a.z<3.346);u.length===4&&(Object.assign(u[0],{x:4.768,z:1.372,h:1.026}),Object.assign(u[1],{x:4.683,z:2.651,h:.578}),Object.assign(u[2],{x:4.544,z:2.867,h:.562}),Object.assign(u[3],{x:4.408,z:3.037,h:.825})),r("fern",4.259,2.629,1.574,2.082,-.029,-1.219),r("fern",4.144,2.382,1.446,1.166,-.011,-1.497),r("fern",4.472,2.336,1.529,1.731,-.024,-2.147),r("may",4.028,1.124,1.329,1.754,-.026,-2.386),r("may",3.938,1.882,1.127,1.664,-.026,-1.321),r("salvia",4.181,3.336,1.201,1.613,-.032,.567);for(let a of n.salvia)a.z<-4.035&&a.x>.24&&a.x<.834&&(a.variant=.51,a.h=.962,a.w*=1.42);for(let a=0;a<32;a++){let s=-3.386+a*.2185;r("ground",s,-4.349+t(-.068,.033),t(1.191,1.545),t(1.893,2.47))}for(let a of[-3.207,-2.597,-1.494,-.244,.976,1.938,2.279])r("salvia",a,-4.18+t(-.207,.117),t(1.097,1.325),t(.786,.959));r("fern",4.023,1.893,1.334,1.81,-.026,-1.387);for(let a of[-1,1])r("salvia",a*4.363,-4.548,1.647,1.109,-.021,-a*.901);return n}var ol=`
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
}`,nl=`
${Ot}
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
}`;function ma(e,t){let o=e.attributes.skin.array,n=da.map(()=>[]),r=e.index.array;for(let i=0;i<r.length;i+=t){let c=o[r[i]*4],d=n[c];for(let m=0;m<t;m++)d.push(r[i+m])}return n}function ha(e,t,o){let n=new zt.InstancedBufferGeometry;Object.assign(n.attributes,e.attributes),n.setIndex(t),n.boundingSphere=e.boundingSphere,n.instanceCount=o;for(let r of["iRoot","iSize","iAir"]){let i=new zt.InstancedBufferAttribute(new Float32Array(o*4),4);i.setUsage(zt.DynamicDrawUsage),n.setAttribute(r,i)}return n}var sl=["iRoot","iSize","iAir"];async function b1(e,t){let o=x1(),n=(g={})=>new zt.ShaderMaterial({uniforms:{...e.uniforms,uFibres:{value:!!g.LINT}},defines:g.SHADE?{SHADE:1}:{},blending:g.LINT?zt.NormalBlending:zt.NoBlending,vertexShader:ol,fragmentShader:g.SHADE?"void main(){gl_FragColor=vec4(1.);}":nl,transparent:!!g.LINT,depthWrite:!g.LINT}),r=[n(),n({LINT:1}),n({SHADE:1})];e.prepare?.(r);let i=await jo("herbarium",1242,.203,1.078),c=ma(i.garden,3),d=ma(i.plain,3),m=ma(i.ends,2),f=ma(i.caster,3),h=new zt.Group,u=new zt.Group,a=v1(o,e);h.add(a.root),e.scene.add(h),e.scenery.add(u);let s=[.39,.271,.329,.732,.39,.468,.385,.444,1.42,1.09,.592,.84,.322],l=[.173,.104,.189,.584,.273,.236,.328,.259,1.309,.936,.435,.241,.182],b=[.061,.052,.084,.033,.059,.059,.068,.044,.004,.001,.009,.002,.09];function x(g,S,R,K=1){let j=S.geometry.attributes;j.iRoot.setXYZW(R,g.x,g.y,g.z,g.seed),j.iSize.setXYZW(R,g.w,g.h,g.cs,g.sn),j.iAir.setXYZW(R,g.variant,g.sway,g.shade,K)}function v(g){return g.frustumCulled=!1,g}let p=da.map((g,S)=>{let R=o[g],K=R.length,j=ha(i.plain,d[S],K),D=v(new zt.Mesh(j,r[0])),L=v(new zt.Mesh(ha(i.garden,c[S],K),r[0])),M=v(new zt.LineSegments(ha(i.ends,m[S],K),r[1])),U=v(new zt.Mesh(ha(i.caster,f[S],K),r[2]));M.renderOrder=3,h.add(D,L,M),u.add(U);let C=0;for(let Q of R){let{x:E,y:N,z:te,w:ee,h:G,a:$}=Q,H=(Q.cane||0)*3.616,ne=new zt.Vector3(E+H,N+l[S]*G,te);Q.sphere=new zt.Sphere(ne,s[S]*me(ee,G)+.05+qe(H)*.7),Q.cs=A($),Q.sn=k($),Q.sway=g==="climbing"?Q.cane||0:b[S],x(Q,U,C++)}return{key:g,clump:D,coarse:L,lint:M,caster:U,plants:R}}),y=new zt.Vector3,z=new zt.Vector3,Z=new zt.Vector3;function V(g,S){if(g.visible=S>0,!S)return;let R=g.geometry;R.instanceCount=S;for(let K of sl)R.attributes[K].needsUpdate=!0}function q(g,S){let R=g.position;a.frame(g,S);let{s:K}=t;z.set(K.x,.799,K.z);let j=y.subVectors(z,R).length();y.normalize();for(let{key:D,clump:L,coarse:M,lint:U,plants:C}of p){let Q=0,E=0,N=0;for(let te of C){let ee=te.sphere;if(!S.intersectsSphere(ee))continue;let G=1,$=Z.subVectors(ee.center,R).length(),H=Z.dot(y);if(H<j+.32){let I=Z.addScaledVector(y,-ie(H,0,j)).length();G=w(ee.radius*.52,ee.radius+.25,I)*w(.08,ee.radius*.91,$)}if(G<.012)continue;let ce=(D==="ground"?3.36+ee.radius*.317:4.128+ee.radius)+te.seed*.576,_=w(ce-.388,ce+.388,$);_<.001||G<.999&&_<.5?x(te,L,Q++,G):_>.999||G<.999?x(te,M,N++,G):(x(te,L,Q++,1-_),x(te,M,N++,-_)),$<4.864&&x(te,U,E++,G*w(4.864,3.826,$))}V(L,Q),V(M,N),V(U,E)}}return{frame:q,root:h,cast:u,beds:p,rows:o,trees:a}}import*as Mt from"../vendor/three.module.min.js";var g1=`
 uniform float uDusk,uGust;
 float tungsten(vec2 fixture){
   float t=uDusk-fixture.x;
   return smoothstep(-.038,.017,t)*(.986+.011*sin(3.137*uGust+fixture.y)+.35*exp(-3427.*t*t));
 }
`;function w1(e){let t=rt(9771),o=(...y)=>new Mt.Vector3(...y),n=[],r=[],i=[],c=[],d=[],m=[],f=(y,z,Z,V)=>{n.push(y.x,y.y,y.z),r.push(z.x,z.y,z.z),i.push(Z),c.push(...V)};function h(y,z,Z,V){let g=(V?.481:.497)*z;function S(L){let M=(V?1.689:2.534)-Z*(.5-.5*A(L*Ze*(V?10:8)))-.011*k(L*Re*9);return V?o(4.77-.026*k(L*13),M,y+L*g):o(y+L*g,M,-5.134+.026*A(L*19))}let R=o(0,1,0),K=V?o(-1,0,0):o(0,0,1),j=n.length/3,D=7*z;for(let L=0;L<=D;L++){let M=L/D,U=S(M);for(let C=0;C<6;C++){let Q=Re*C/6+L*.71,E=K.clone().multiplyScalar(A(Q)).addScaledVector(R,k(Q));f(U.clone().addScaledVector(E,.0071),E,-2,[0,0]);let N=j+L*6+C,te=N+(C===5?-5:1);L&&d.push(N,te,N-6,te,te-6,N-6)}}for(let L=0;L<z;L++){let M=(L+.5)/z,U=S(M),C=[.282+.38*(V?.54+.46*M:.54*M)+t(-.012,.022),t(0,Re)],Q=t(.964,1.075),E=t(-.117,.128),N=t(.067,.084),te=H=>U.clone().add(o(H*E,-H*Q,.049*H*A(L))),ee=te(N);m.push([ee,C,Q]);let G=[[0,.009,-2],[.023,.011,-2],[.024,.018,-1],[N-.026,.0171,-1],[N-.019,.019,.76],[N-.009,.025,.93],[N+.004,.026,1.04],[N+.019,.0193,.95],[N+.026,.009,.85],[N+.027,2e-4,.754]],$=n.length/3;for(let H=0;H<G.length;H++){let[ne,ce,_]=G[H];for(let I=0;I<9;I++){let Y=I*Re/9+C[1]+.214*H,F=o(k(Y),_>0?(N-ne)/.022:0,A(Y)),B=te(ne).addScaledVector(o(F.x,0,F.z),ce*Q);f(B,F.normalize(),_,C);let le=$+H*9+I,pe=le+(I===8?-8:1);H&&d.push(le,pe,le-9,pe,pe-9,le-9)}}}}h(-4.714,19,.067,!1),h(-5.196,33,.081,!0);let u=new Mt.BufferGeometry,a=(y,z)=>new Mt.Float32BufferAttribute(y,z);u.setAttribute("position",a(n,3)),u.setAttribute("normal",a(r,3)),u.setAttribute("part",a(i,1)),u.setAttribute("socket",a(c,2)),u.setIndex(d);let s=new Mt.ShaderMaterial({uniforms:e.uniforms,side:Mt.DoubleSide,vertexShader:`
    attribute vec2 socket;attribute float part;
    varying vec3 vNormal;varying vec3 vP;varying float vPart,vLight;
    ${g1}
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
    }`}),l=new Mt.Mesh(u,s);for(let y=-1;y<=1;y++){let z=1.521+[-.008,.011,-.002][y+1];m.push([o(-2.347+y*.474,z,-6.558),[.404,y],-1.73])}m.push([o(0,1.625,-8.027),[.346,0],-2.37],[o(4.347,1.354,-6.769),[.48,0],-3.17]);let b=new Mt.InstancedBufferGeometry().copy(new Mt.PlaneGeometry(.5,.5));b.instanceCount=m.length;let x=new Mt.InstancedBufferAttribute(new Float32Array(m.flatMap(([y,z,Z])=>[...y.toArray(),Z])),4),v=new Mt.InstancedBufferAttribute(new Float32Array(m.flatMap(([y,z])=>z)),2);b.setAttribute("bulb",x),b.setAttribute("socket",v);let p=new Mt.Mesh(b,new Mt.ShaderMaterial({uniforms:e.uniforms,transparent:!0,depthWrite:!1,blending:Mt.AdditiveBlending,vertexShader:`
      attribute vec4 bulb;attribute vec2 socket;
      varying vec2 vLens;varying float vHeat,vRoom;
      ${g1}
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
      }`}));return p.frustumCulled=!1,p.renderOrder=9,e.scene.add(l,p),{row:l,glow:p,frame(){p.visible=e.uniforms.uDusk.value>.215}}}import*as Et from"../vendor/three.module.min.js";import*as po from"../vendor/three.module.min.js";var al=`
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
}`,rl=`
uniform sampler2D uNap,uCloth;
uniform float uDusk,uLate;
varying vec3 vP,vDye;
varying vec2 vFold;
varying float sky;
${hn}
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
}`;function q1(e){let t=new po.InstancedBufferGeometry,o=[0,0,0],n=[],r=20;for(let x=0;x<4;x++)for(let v=0;v<r;v++){let p=Re*(v+.238*x)/r,y=[.407,.731,.927,1.067][x];o.push(A(p)*y,k(p)*y,y);let z=1+x*r+v,Z=v===r-1?z+1-r:z+1;x?n.push(z-r,z,Z,Z,Z-r,z-r):n.push(0,z,Z)}t.setAttribute("position",new po.Float32BufferAttribute(o,3)),t.setIndex(n);let i=rt(88377),c=[],d=[],m=[[-20.41,9.63,9.87,2.55],[-7.31,13.1,6.05,2.47],[7.56,9.88,8.174,4.98],[21.4,11.493,5.46,2.893],[28.935,12.47,3.182,1.678],[45.6,8.06,9.08,2.19],[69.435,12.77,12.88,4.083],[98.73,8.326,11.74,3.943],[121.968,6.996,6.235,2.424],[153.473,8.94,13.225,4.124],[171.74,7.862,10.154,4.16],[185.627,7.615,11.284,4.216],[201.625,10.81,14.448,5.343],[226.553,9.526,11.311,3.997],[277.875,8.328,12.424,4.747],[314.957,12.43,13.407,5.328],[28.673,9.61,2.509,.994],[22.716,8.759,2.156,.713],[17.06,8.44,6.131,2.358],[165.68,6.89,7.541,2.552],[198.377,6.61,5.726,2.232],[14.858,12.771,15.126,2.516,.97],[23.15,9.173,7.541,1.571,.532],[27.065,14.982,13.332,3.473,.994],[28.09,8.046,10.275,1.312,.49],[36.885,10.783,13.488,2.314,.828],[40.773,17.125,12.288,2.472,.856]],f;function h(x,v,p,y,z,Z,V){c.push(x,v,p,y),d.push(z,Z,i(0,Re),f?-f*V:V)}for(let[x,v,p,y,z]of m){f=z;let Z=i(-.071,.09),V=6+Be(i(0,5));for(let S=0;S<V;S++){let R=(S+.5)/V-.5,K=1-2.7*R*R;h(x+R*p,v+R*p*Z+y*i(-.18,.084),i(.167,.373)*p*K,y*i(.221,.314)*K,.1,Z,.804)}let q=Be(i(4,7)),g=[];for(let S=0;S<q;S++){let R=(S+i(.11,.864))/q-.5,K=1-2.746*R*R,j=y*K*(S===Be(q*.44)?.614:i(.294,.548)),D=x+R*p*.923,L=v+j*.319+Z*R*p,M=i(.96,1.674);h(D,L,j*M,j,.317+S*.053,Z+i(-.141,.163),i(.859,.967)),g.push([D,L,j,M])}for(let S=0;S<17;S++){let[R,K,j,D]=g[S%q],L=i(-.169,3.46),M=j*i(.14,.514);h(R+A(L)*j*D*.689,K+k(L)*j*.751,M*i(1.006,1.339),M,.685+S*.013,i(-.311,.292),i(.381,.862))}for(let S=0;S<5;S++){let R=i(-.42,.461);h(x+R*p,v+Z*p*R-y*i(.05,.151),p*i(.104,.236),y*i(.163,.296),.944,i(-.174,.238),i(.422,.718))}}t.setAttribute("orb",new po.InstancedBufferAttribute(Float32Array.from(c),4)),t.setAttribute("roll",new po.InstancedBufferAttribute(Float32Array.from(d),4)),t.instanceCount=c.length/4;let u=new po.Mesh(t,new po.ShaderMaterial({uniforms:e,vertexShader:al,fragmentShader:rl,transparent:!0,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=-5;let a=t.instanceCount,s=new Float32Array(c.length),l=new Uint16Array(a);l.fill(65535);for(let x=0;x<c.length;x+=4){let v=c[x]*Ze/180,p=c[x+1]*Ze/180,y=c[x+2],z=c[x+3];s[x]=k(v)*A(p),s[x+1]=k(p),s[x+2]=-A(v)*A(p),s[x+3]=.014+1.234*Ze/180*(Math.max(y,z)+y*(qe(d[x+1])+.075))}let b=t.attributes;return b.orb.setUsage(po.DynamicDrawUsage),b.roll.setUsage(po.DynamicDrawUsage),u.userData.frame=(x,v)=>{let p=e.uDusk.value,y=0,z=!1,Z=x.planes,V=v?.338:.109;for(let q=0;q<s.length;q+=4){if(d[q+3]<0&&p===0)continue;let g=s[q],S=s[q+1],R=s[q+2],K=s[q+3]+V,j=0;for(;j<4;j++){let D=Z[j].normal;if(D.x*g+D.y*S+D.z*R<-K)break}j<4||(l[y]!==q&&(b.orb.setXYZW(y,c[q],c[q+1],c[q+2],c[q+3]),b.roll.setXYZW(y,d[q],d[q+1],d[q+2],d[q+3]),l[y]=q,z=!0),y++)}z&&(b.orb.needsUpdate=!0,b.roll.needsUpdate=!0),t.instanceCount=y,u.visible=y>0},u}var il=`
varying vec3 vSky;
uniform bool uPlate;
${Ot}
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
}`,cl=`
varying vec3 vLocal,vN;
varying vec4 vDye;
varying vec2 vLabel;
uniform bool uWisps;
${Ot}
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
}`;async function z1(e){let t=e.uniforms,o=new Et.Group,n={value:!1},r=new Et.Mesh(new Et.SphereGeometry(73,32,19),new Et.ShaderMaterial({uniforms:{...t,uPlate:n},side:Et.BackSide,depthWrite:!1,fragmentShader:il,vertexShader:`
      varying vec3 vSky;
      void main(){vSky=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `}));r.onBeforeRender=u=>{n.value=!!u.getRenderTarget()};function i(u=!1){return new Et.ShaderMaterial({uniforms:{...t,uWisps:{value:u}},transparent:u,blending:u?Et.NormalBlending:Et.NoBlending,vertexShader:`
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
        }`,fragmentShader:cl})}let c=new Et.Mesh(void 0,i()),d=new Et.LineSegments(void 0,i(!0));r.renderOrder=13,c.renderOrder=12,d.renderOrder=1;let m=q1(t);o.add(r,c,d,m),e.scene.add(o);let f=await jo("london",7517,.0036,6.1,.156);c.geometry=f.plain,d.geometry=f.ends;function h(u){o.position.copy(u.position)}return{root:o,frame:h,sphere:r,flats:c,lint:d,cloud:m}}var ll=`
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
`,ul=`
${Ns}
${Ot}
varying vec3 vN,vP,vLocal;
varying vec4 vDye,vDetail,vSkin;
uniform int uScenery;
uniform bool uFlyaways;
uniform sampler2D uBounce;
uniform vec4 uSteps;
uniform vec3 uTouch[4];
${Mn}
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
      vec2 d=abs(vec2(dot(wheel,vec2(path.y,-path.x)),dot(wheel,path)+${qt.offset}))-vec2(.283,${qt.radius});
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
}`;async function Wn(e,t,{seed:o=541,lint:n=.036,kind:r=0,shadows:i=!0}={}){let c=new xt.Group,d=(a=!1)=>new xt.ShaderMaterial({uniforms:{...t.uniforms,uScenery:{value:r},uFlyaways:{value:a}},vertexShader:ll,fragmentShader:ul,transparent:a,blending:a?xt.NormalBlending:xt.NoBlending,depthWrite:!0}),m=new xt.Mesh(void 0,d());c.add(m);let f=new xt.LineSegments(void 0,d(!0));n&&(f.renderOrder=3,c.add(f));let h=new xt.Mesh(void 0,new xt.MeshBasicMaterial);i&&t.scenery.add(h),t.scene.add(c);let u=await jo(e,o,n,1,r?1:.588);return m.geometry=u.plain,f.geometry=u.ends,h.geometry=u.caster,{root:c,caster:h,surface:m,fibres:f}}async function k1(e,t){let o=new xt.Vector4(23,23,23,23),n=new xt.TextureLoader().loadAsync(new URL("./wool/ambient.webp",import.meta.url).href),r=Array.from({length:4},()=>new xt.Vector3(10,10,10));e.uniforms.uSteps={value:o},e.uniforms.uTouch={value:r},e.uniforms.uBounce={value:null};let i=fl(e),c=w1(e),[d,m,f,h,u,a,s,l,b,x]=await Promise.all([Wn("room",e,{kind:5,lint:.104,shadows:!1}),Wn("house",e,{lint:.053}),Wn("edge",e,{kind:1,lint:.083}),Wn("patio",e,{kind:1,lint:.044}),Wn("fence",e,{kind:3,lint:.061}),Wn("wall",e,{kind:2,lint:.053}),Wn("rear",e,{kind:4,lint:.048}),z1(e),b1(e,t),n]);x.flipY=!1,x.anisotropy=2,e.uniforms.uBounce.value=x;let v=[d,m,f,h,u,a,s],p=v.map(q=>q.surface.geometry.boundingBox.clone().expandByScalar(.117));i.frustumCulled=!1;for(let q of v)q.surface.frustumCulled=q.fibres.frustumCulled=!1;let y=new xt.Frustum,z=new xt.Matrix4,Z=new xt.Box3().setFromObject(i);function V(q,g){let S=t.s,R=t.stance||S;if(o.set(R.x,R.z,R.x+Math.sin(R.angle),R.z+Math.cos(R.angle)),t.soles)for(let K=0;K<4;K++)r[K].copy(t.soles[K]);l.frame(q),c.frame(),y.setFromProjectionMatrix(z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse)),i.material.uniforms.uReflect.value=0,i.visible=y.intersectsBox(Z),l.cloud.userData.frame(y,t.first),b.frame(q,y);for(let K=0;K<v.length;K++)v[K].root.visible=y.intersectsBox(p[K])}return{room:d,house:m,glass:i,bulbs:c,edge:f,patio:h,fence:u,wall:a,rear:s,london:l,plants:b,frame:V}}function fl(e){let t=new xt.Mesh(new xt.PlaneGeometry(9.192,2.366,49,16),new xt.ShaderMaterial({uniforms:{...e.uniforms,uMirror:{value:null},uReflect:{value:0}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`varying vec3 vP;
      void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:`varying vec3 vP;
      ${Ot}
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
      }`}));return t.position.set(0,1.211,-5.34),t.renderOrder=4,e.scene.add(t),t}async function K1(e,t){if(new URLSearchParams((window.parent.Shelf?parent:window).location.search).has("studio"))return(await import("./atelier.js")).atelier(e,t);let o=new bt.WebGLRenderer({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1});o.info.autoReset=!1,o.outputColorSpace=bt.LinearSRGBColorSpace;let n=navigator.hardwareConcurrency||4,r=br(Te(4,me(1,n-1))),i=a1(e),c=qr(e,o),{scene:d,uniforms:m}=c,{s:f,lens:{camera:h}}=e;c.camera=h,d.background=new bt.Color(2636067),m.uStudio.value=0,c.shadow.setSize(e.phone?1536:2048,e.phone?1536:2048),c.sun.set(-.804,.622,.281).normalize();let u=Promise.all([yo("mo",c),yo("push",c,{seed:54321}),zi(c,e),k1(c,e),p1(e,c)]).then(([$,H,ne,ce,_])=>{_.attach(ne);let I=Er(e,$,H),Y=_r(e,c,H),F=d1(ce.glass,e,[$,H,_.kitten,_.robin],ne.uniforms);return{mo:$,push:H,grass:ne,set:ce,cast:_,action:I,star:Y,reflect:F}}),a=ei(e,c),s=$r(o,e.phone),l=[u,Sr(e,c),s1(e,c,u),c.loaded];function b(){o.compile(d,h),o.compile(c.casters,c.key),o.compile(c.scenery,c.key)}let x=o.getContext(),v=()=>{if(x.isContextLost())throw Error("Graphics context lost")};async function p(){let $=new bt.Scene,H=!1,ne=performance.now();async function ce(Y=!1){let F=performance.now(),B=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);if(!B)throw Error("Could not prepare the drawing surface");let le=performance.now()-F;x.flush();try{for(;Y&&(v(),x.clientWaitSync(B,0,0)===x.TIMEOUT_EXPIRED);)await new Promise(Ke=>setTimeout(Ke,9))}finally{x.deleteSync(B)}let pe=performance.now();!Y&&le>5&&(H=!0),!Y&&pe-ne>12&&(await new Promise(ve=>setTimeout(ve,0)),v(),ne=performance.now())}async function _(Y,F,B){let le=[],pe=[];try{B.traverse(ve=>{if(!ve.material||!ve.geometry?.attributes.position)return;let Ke=ve.geometry,ge=Ke.isInstancedBufferGeometry?new bt.InstancedBufferGeometry:new bt.BufferGeometry,Oe=ve.isLine?2:3,Ce=new Map;for(let[J,P]of Object.entries(Ke.attributes)){let T=P.itemSize,X=P.normalized,xe=P.array.constructor,de;if(P.isInterleavedBufferAttribute){let O=P.data;if(!Ce.has(O)){let se=O.isInstancedInterleavedBuffer?bt.InstancedInterleavedBuffer:bt.InterleavedBuffer;Ce.set(O,new se(new xe(Oe*O.stride),O.stride))}de=new bt.InterleavedBufferAttribute(Ce.get(O),T,P.offset,X)}else{let O=P.isInstancedBufferAttribute?bt.InstancedBufferAttribute:bt.BufferAttribute;de=new O(new xe(T*Oe),T,X)}ge.setAttribute(J,de)}Ke.index&&ge.setIndex(new bt.BufferAttribute(new Ke.index.array.constructor(ve.isLine?[0,1]:[0,1,2]),1)),Ke.isInstancedBufferGeometry&&(ge.instanceCount=1);let be=ve.isLine?new bt.LineSegments(ge,ve.material):new bt.Mesh(ge,ve.material);be.frustumCulled=!1,le.push(ge),pe.push(be)}),o.setRenderTarget(Y);for(let ve of pe)$.add(ve),H&&(o.render($,F),$.clear(),await ce());$.children.length&&o.render($,F)}finally{o.setRenderTarget(null),$.clear();for(let ve of le)ve.dispose()}}s.samples(e.quality);let I=new Set;d.traverse(Y=>{if(Y.material?.uniforms)for(let F of Object.values(Y.material.uniforms)){let B=F.value;B?.isTexture&&!B.isDepthTexture&&!B.isRenderTargetTexture&&I.add(B)}});for(let Y of I)o.initTexture(Y);await _(c.shadow,c.key,c.casters),await ce(),await _(c.shadow,c.key,c.scenery),await _(s.plate,h,d),s.prime(),await ce(!0)}async function y(){try{b(),s.prepare(),x.flush();let $=await Promise.all(l);if(v(),b(),o.extensions.has("KHR_parallel_shader_compile")){let H=o.info.programs;for(;H.some(ne=>!ne.isReady());)await new Promise(ne=>setTimeout(ne,12)),v()}for(let H of o.info.programs)if(v(),H.getUniforms(),H.getAttributes(),H.diagnostics?.runnable===!1)throw Error("Could not prepare felt material");return await p(),$}catch($){throw i.close(),o.dispose(),$}finally{r()}}let[{mo:z,push:Z,grass:V,set:q,cast:g,action:S,star:R,reflect:K},j,D]=await y(),L=Jr(e,o,c,V,s),M=new bt.Vector3(0,1.04,2.73),U=new bt.Vector3;function C($,H){o.info.reset();let{clock:ne,first:ce,end:_}=e;c.scale=o.domElement.height*h.projectionMatrix.elements[5]*.5,c.fibres=L.level>=4?.536:L.level>=2?.776:1;for(let F of[z,Z]){let B=F.uniforms.uFinder.value;ce?(B.copy(e.lens.finder),e.enteringFirst&&B.multiplyScalar(w(jn,7.931,e.arrival))):B.w=0}let I=.334*w(.538,1.651,h.aspect)+.398*w(1.459,3.74,h.aspect);Z.uniforms.uAside.value=z.uniforms.uAside.value=e.enteringFirst?I*w(5.767,jn,e.arrival)*(1-w(jn,7.979,e.arrival)):0,m.uReveal.value=!s.plate.samples,m.uClock.value=ne,m.uGust.value=e.reduced?0:ne,m.uDusk.value=w(1.18,4.58,_),m.uLate.value=w(6.519,10.8,_),D.show()||(S.show(),g.show(Z)),j(),R.show(),a(),V.show(h,ne),q.frame(h,ne),c.map(M,18.69),K(o,h);let Y=h.position.distanceTo(U.set(f.x,.65,f.z));if(L.level>0)s.draw(d,h,Y,0,0,.642,.793,.019,fe(-.217,-.263,dn(e)));else if(e.arrival>=0){let F=e.enteringFirst?w(2.004,6.525,e.arrival):w(1.267,3.62,e.arrival),B=dn(e);s.draw(d,h,e.focus,fe(10.776-6.496*F,3.41,B),fe(6.32-2.97*F,4.182,B),fe(.361+.327*F,.627,B),fe(.814,.796,B),fe(.019,.017,B),fe(.286-.069*F,.263,B),3.19*B,e.enteringFirst?1-w(5.414,6.39,e.arrival):0)}else if(_>=Oo){let F=w(2.28,2.977,_)*(1-w(4.771,5.686,_)),B=h.position.distanceTo(z.root.position),le=h.position.distanceTo(qo)-.44,pe=w(4.761,6.149,_);s.draw(d,h,B+F*(le-B)+.017*pe,4.392+5.714*F+1.035*pe,2.218+2.557*F+.838*pe,1.121-.442*F+.056*pe,.768+.018*pe,.026-.002*pe,.211+.077*pe)}else ce?s.draw(d,h,e.lens.chest.focus,3.41,4.182,.627,.796,.017,.263,3.19):s.draw(d,h,Y+.19,2.211,3.051,.604,.791,.019,.21,.476+2.334*w(-.062,-.846,h.matrixWorld.elements[10]))}let{resize:Q,sample:E,reset:N}=L;function te(){V.reset(),S.reset(),g.reset(),D.reset(),i.reset()}function ee($,H){S.step($,H),V.step($,S.p),g.step($),D.step($),i.step($)}function G(){V.refresh(e.clock-.11),i.jump()}return{quality:N,tuning:L,calibrate:E,get level(){return L.level},night:D,audio:i,wake:i.wake,hush:i.hush,finish:i.finish,draw:C,resize:Q,r:o,mo:z,push:Z,lights:c,grass:V,reset:te,step:ee,jump:G,filmic:s,set:q,action:S,star:R,cast:g,mark:g.mark}}async function Ld(e){let t=Ye("garden"),o=Ye("settings"),n=document.body,r=new URLSearchParams(location.search),i=r.get("camera")==="first",c=matchMedia("(prefers-reduced-motion:reduce)");function d(){let W=js(innerWidth/innerHeight).seeds;return rt(W[Math.floor(Math.random()*W.length)])}let m=d(),f=Xs({W:no,D:Yt,cut:.74,speed:1.4,ahead:1,edge:.28,burst:.95,keep:.15,random:()=>m(),start:{x:-1.6,z:3.6,angle:Ze}}),u=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches,a=u||Te(innerWidth,innerHeight)<=540||c.matches,s={s:f,lens:Pr(),curtain:null,arrival:-1,fade:-1,look:{x:0,y:0,active:!1},clock:0,dt:0,reduced:c.matches,first:!1,enteringFirst:!1,skip:!1,end:-1,settled:!1,lastMove:0,lastPick:-100,firstRun:!0,sound:Fo.get("sound","on")!=="off",intro:Fo.get("intro","on")!=="off",quality:Fo.get("quality","auto"),target:null,area:0,stopped:!1,steady:Fo.get("steady",a?"on":"off")==="on",phone:u,photo:!1},l=0,b=0,x=!1,v=!1,p=-1,y=i,z=!1,Z=!1,V=()=>{!x&&!o.open&&!q()&&t.focus({preventScroll:!0})},q=()=>n.classList.contains("portfolio-open")||window.frameElement?.inert,g=()=>!q()&&(s.intro||i&&r.get("intro")==="1")&&!s.reduced&&!navigator.connection?.saveData&&r.get("intro")!=="0"&&!r.has("studio")&&r.get("view")!=="portfolio"&&location.hash!=="#work",S=dr(s,Ye("arrival-scene"));i&&g()&&S.prepare();let R=Fr(s),K;t.addEventListener("webglcontextlost",W=>{W.preventDefault(),P(Error("Graphics context lost"))});try{K=await K1(s,t)}catch(W){throw S.release(),W}if(x){K.audio?.close();return}let j=Xr(s,{wake:U,pause:ee,camera:N,sound:E,take:Q}),D=Ye("skip-ending"),L=Ye("play-ending"),M=1/0;function U(){v&&(v=!1,s.photo=!1,T()),K.wake?.()}function C(W){if(s.arrival<0&&!W)return;s.arrival=W?0:-1,s.enteringFirst=W&&y,s.first=W?!1:y,W&&(p=-1,Ye("dip").style.opacity=0,te()),n.classList.toggle("opening",W);let ae=Ye("arrival-scene");ae.hidden=!W,ae.style.opacity="",ae.style.transition=s.enteringFirst?"none":"",s.enteringFirst&&!v?(s.phone&&K.resize(innerWidth,innerHeight),S.begin()):S.release(),W?(Ye("intro-audio").setAttribute("aria-pressed","false"),t.focus({preventScroll:!0}),K.cast?.step?.(0),K.action?.reset()):V()}function Q(){if(s.arrival<0)return;let W=S.covered;C(!1),K.action?.reset(),K.action?.step(0),K.cast?.step?.(0),s.lens.update(s,0,!0),W&&be(0)}function E(){s.sound=!s.sound,Fo.set("sound",s.sound?"on":"off"),Ye("audio").setAttribute("aria-pressed",String(s.sound)),U(),K.hush?.(!s.sound||s.stopped)}function N(){s.end>=0||(U(),y=!y,p=s.reduced?.12:0,te(),V())}function te(){let W=y?"Third person":"First person",ae=Ye("person");Ye("steady").checked=s.steady&&!y,Ye("view").setAttribute("aria-pressed",String(y)),ae.dataset.now=y?"first":"behind",ae.title=W,ae.setAttribute("aria-label",W),ae.querySelector("span").textContent=W,Ye("camera-news").textContent=y?"First person":"Third person"}function ee(){!s.stopped&&s.end<0&&(Ye("replay-intro").hidden=s.s.phase!=="ready"||s.reduced,o.showModal(),T())}function G(){if(s.curtain){I();return}if(Q(),j.clear(),!document.getElementById("folio")){parent.location.replace("/?gfx=felt-garden&view=portfolio");return}n.classList.add("portfolio-open"),T()}function $(W){Ye("top").querySelector('[data-play="mode"],#modes')?.before(W),W.hidden=!1}function H(){M=s.end+.8,Ye("announce").textContent="Lawn complete. The ending is playing. Choose Skip ending to go straight to tea.",V()}function ne(){M=1/0,D.hidden=L.hidden=!0}function ce(){ne(),s.skip?Ke():s.fade<0&&!s.settled&&(s.fade=0,K.audio?.jump())}function _(){let W=s.curtain;W&&(s.curtain=null,clearTimeout(W.timer),W.cloth?.remove(),n.classList.remove("curtain-call","last-stripe"),Ye("hud").inert=Ye("top").inert=!1,Ye("dip").style.opacity=0)}function I(){s.curtain&&(s.settled=!0,f.phase!=="done"&&f.sweep(1),Ye("announce").textContent=s.skip?"Opening portfolio.":"Lawn complete. Opening portfolio.",_(),G())}function Y(W){parent.Shelf?.warmStage?.()?.then(ae=>{!ae||W.stage===ae||s.curtain!==W||W.time>=W.drop||(W.cloth?.remove(),W.stage=ae,W.cloth=ae.lower())}).catch(()=>{})}function F(W){if(s.settled||s.end>=0)return;let ae=f.phase==="ready";j.clear(),Q(),s.lens.finish(),s.area=0,s.skip=W,s.end=0,f.phase="finishing",f.v=f.turn=0,p=-1,Ye("dip").style.opacity=0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again";let he=W?1.128:.463,re=s.curtain={start:s.clock,time:0,amount:0,sweep:he,drop:he+.085,ready:ae,cloth:null};if(s.reduced||v||!window.frameElement){I();return}re.front=ze=>{let Se=re.amount,Ve=ze-f.deck.x,We=.105-.218*w(0,4.94,Math.abs(Ve)),Le=.021*k(3.83*ze+7.37*Se)+.012*A(9.31*ze-6.18*Se);return ie(Se+(We+Le)*4*Se*(1-Se))},re.timer=setTimeout(()=>{s.curtain===re&&I()},1e3*(re.drop+2.12)),Y(re),V(),Ye("hud").inert=Ye("top").inert=!0,Ye("announce").textContent=(W?"Finishing the lawn.":"Lawn complete.")+" Tap or press Enter for the portfolio.",n.classList.toggle("last-stripe",!ae),n.classList.add("curtain-call"),U(),s.note?.("sweep",null,null,W?1.05:.63,W?1.05:1.55)}t.addEventListener("keydown",W=>{s.curtain&&W.code==="Enter"&&!W.repeat&&(W.preventDefault(),I())}),t.addEventListener("pointerdown",W=>{s.curtain?.time>.3&&W.isPrimary&&W.button===0&&(s.curtain.press=W)}),t.addEventListener("pointerup",W=>{let ae=s.curtain?.press;ae?.pointerId===W.pointerId&&Math.hypot(W.clientX-ae.clientX,W.clientY-ae.clientY)<10&&I()});function B(W){let ae=s.curtain;ae.time+=W;let he=ae.time;if(f.phase!=="done"){let ze=ie((he-.021)/(ae.sweep-.021));ae.amount=ze+.43*ze*(1-ze)*(2*ze-1),f.sweep(ae.amount,ae.front)}let re=he-ae.drop;if(re>=0&&re<W&&s.note?.("pull",null,null,.94,.83),re>=.314&&re-W<.314&&s.note?.("huff",null,null,1.02,.876),re>=1.048&&re-W<1.048&&s.note?.("close",null,null,1.3,1.22),re>=1.23){I();return}K.step?.(W,null),s.lens.update(s,W)}function le(){let W=s.curtain,ae=W.time-W.drop;if(!(ae<0)){if(W.cloth&&!W.dissolve)try{if(W.cloth.draw(ae))return}catch{W.cloth.remove(),W.cloth=null}W.dissolve=!0,Ye("dip").style.opacity=String(w(0,.29,ae)),ae>=.3&&I()}}function pe(W){s.end>=0||(j.clear(),Q(),v||U(),s.lens.finish(),s.end=0,s.skip=W,f.phase="finishing",f.v=f.turn=0,p=-1,Ye("dip").style.opacity=0,W?(Ye("mow-all").disabled=!0,n.classList.add("skipping")):(n.classList.add("finale"),s.reduced?V():H()),s.reduced?ce():v||K.finish?.())}function ve(W=!1){if(!s.settled){if(ne(),s.settled=!0,Ye("mow-all").disabled=!0,Ye("work").textContent="Mow again",s.skip){G();return}Ye("tea").hidden=!1,W&&$(L),Ye("announce").textContent=W?"Lawn’s done! Mow again, view work or play the ending.":"Lawn’s done! Mow again or view work.",Ye("final-title").focus({preventScroll:!0})}}function Ke(){s.end<0||s.settled||(s.fade=-1,Ye("dip").style.opacity=0,f.sweep(1),s.end=10.8,s.first=!1,K.jump?.(),ve())}function ge(){s.stopped||!s.settled||L.hidden||(L.hidden=Ye("tea").hidden=!0,s.settled=!1,s.end=Oo,U(),H())}function Oe(){_(),ne(),C(!1),j.clear(),m=d(),f.reset(),m=Math.random,Object.assign(s,{clock:0,dt:0,area:0,end:-1,fade:-1,skip:!1,settled:!1,lastMove:0,lastPick:-100,target:null,photo:!1}),s.first=y,p=-1,Z=!1,Ye("dip").style.opacity=0,n.classList.remove("finale","skipping"),Ye("tea").hidden=!0,Ye("work").textContent="View work",Ye("mow-all").disabled=!1,Ye("announce").textContent="",o.open&&o.close(),s.lens.update(s,0,!0),K.reset?.(),te(),R.update(!0),v||(V(),T())}function Ce(W,ae){if(s.settled&&q())return;let he=f.picked;if(s.clock+=W,s.dt=W,s.arrival>=0){if(s.arrival<.282&&s.arrival+W>=.282&&s.note?.("sing",f.deck.x,f.deck.z,.823),s.enteringFirst&&s.arrival<1.21)for(let[re,ze,Se]of[[.588,.692,1.16],[.892,.438,1.02],[1.201,.203,.914]])s.arrival<re&&s.arrival+W>=re&&s.note?.("bump",f.deck.x,f.deck.z,ze,Se);s.arrival+=W,s.enteringFirst&&(s.first=s.arrival>=jn,s.arrival>us-.302&&(Ye("arrival-scene").style.opacity=String(w(us,us-.302,s.arrival)))),s.arrival>=(s.enteringFirst?us:ls)&&C(!1)}if(s.curtain){B(W);return}if(s.fade>=0){s.fade+=W;let re=s.fade;Ye("dip").style.opacity=String(w(0,.245,re)*(1-w(.293,.677,re))),re>=.257&&s.end<10.8&&(f.sweep(1),s.end=10.8,s.first=!1,s.area=0,K.jump?.(),s.note?.("tea",null,null,1,1,.079)),re>=.677&&(s.fade=-1,ve(!0)),re>=.257&&s.lens.update(s,W);return}if(s.end>=0)s.end+=W,f.phase!=="done"&&f.sweep(Te(1,s.end/1.2)),s.end>=Oo&&(s.first=!1),s.end>=M&&(M=1/0,$(D)),s.end>=(s.skip?1.21:10.8)&&ve(),s.area=0;else{if(ae&&(s.lastMove=s.clock),s.area=f.step(W,ae),he!==f.picked&&(s.lastPick=s.clock),f.phase==="finishing"){F(!1);return}!Z&&!s.photo&&!v&&f.progress()>.635&&(Z=!0,window.frameElement&&parent.Shelf?.dressStage?.())}K.step?.(W,ae),s.lens.update(s,W)}function be(W,ae=!1){ae&&s.lens.update(s,0,!0),K.draw(W,ae),s.curtain?.ready||R.update(ae),s.curtain&&le()}function J(W){if(b=0,!(s.stopped||x||v))try{let ae=l?me(1e-5,(W-l)*.001):.016666666666666666,he=S.advance(Te(ae,.1));l=W,s.enteringFirst||K.calibrate?.(ae),p>=0&&(p+=he,p>=.125&&(s.first=y),Ye("dip").style.opacity=String(s.reduced?0:me(0,1-Math.abs(1-p*8))),p>=.25&&(p=-1));let re=Math.ceil(he*30);for(let ze=0;ze<re;ze++)if(Ce(he/re,j.input(he/re)),s.stopped)return;!S.covered&&(s.fade<0||s.fade>=.257)&&be(ae),!s.stopped&&!v&&!b&&(b=requestAnimationFrame(J))}catch(ae){P(ae)}}function P(W){x||(s.curtain&&I(),x=!0,s.stopped=!0,S.release(),cancelAnimationFrame(b),K?.hush?.(!0),K?.audio?.close(),e(W))}function T(){x||document.hidden||q()||!!document.querySelector("dialog[open]")?(s.stopped=!0,j.clear(),s.enteringFirst&&S.release(),cancelAnimationFrame(b),b=l=0,K.hush?.(!0)):(s.stopped=!1,K.hush?.(!s.sound),!b&&!v&&(b=requestAnimationFrame(J)))}function X(){let W=innerWidth||1,ae=innerHeight||1,he=parseFloat(getComputedStyle(n).getPropertyValue("--matte"))||0;s.lens.size(W,ae,he),K.resize(W,ae),S.resize(),s.curtain&&s.curtain.time<s.curtain.drop&&Y(s.curtain),v&&be(0,!0)}function xe(){let W=n.classList.contains("portfolio-open");W&&C(!1),!W&&z&&s.settled&&Oe(),z=W,T()}Ye("pause").onclick=ee,Ye("resume").onclick=()=>o.close(),o.onclose=()=>{T(),V()},Ye("quality").value=s.quality,Ye("quality").onchange=W=>{s.quality=W.target.value,Fo.set("quality",s.quality),K.quality?.(),X()},Ye("steady").onchange=W=>{s.steady=W.target.checked,Fo.set("steady",s.steady?"on":"off"),s.steady&&y&&(y=s.first=!1,p=-1,Ye("dip").style.opacity=0),te(),f.phase==="ready"&&K.action?.reset(),s.lens.update(s,0,!0),be(0)},Ye("blade").onchange=W=>{f.blade=W.target.checked},Ye("intro-audio").querySelector("span").textContent=(s.phone?"Tap":"Click")+" for sound",Ye("intro-audio").onclick=()=>{let W=Ye("intro-audio"),ae=W.getAttribute("aria-pressed")==="true";s.sound===ae&&E(),ae||(U(),s.note?.("sing",null,null,.693)),W.setAttribute("aria-pressed",String(!ae))},Ye("skip-intro").onclick=Q,D.onclick=()=>{!D.hidden&&!s.stopped&&Ke()},L.onclick=ge,Ye("replay-intro").onclick=()=>{s.reduced||(Oe(),C(!0),s.lens.update(s,0,!0))},Ye("autoplay-intro").checked=s.intro,Ye("autoplay-intro").onchange=W=>{s.intro=W.target.checked,Fo.set("intro",s.intro?"on":"off")},Ye("audio").setAttribute("aria-pressed",String(s.sound)),Ye("audio").onclick=E,Ye("view").onclick=Ye("person").onclick=N,Ye("name").onclick=W=>{W.preventDefault(),G()},Ye("workbtn").onclick=Ye("view-work").onclick=G,Ye("work").onclick=()=>n.classList.toggle("portfolio-open"),Ye("mow-all").onclick=()=>F(!0),Ye("again").onclick=Ye("start-over").onclick=Ye("restart").onclick=()=>{v=!1,Oe()};let de=new MutationObserver(xe);de.observe(n,{attributes:!0,attributeFilter:["class"]}),window.frameElement&&de.observe(window.frameElement,{attributes:!0,attributeFilter:["inert"]}),new MutationObserver(T).observe(n,{attributes:!0,subtree:!0,attributeFilter:["open"]}),c.addEventListener("change",()=>{s.reduced=c.matches,s.reduced&&(Q(),s.curtain?I():s.end>=0&&ce())}),window.addEventListener("resize",X),document.addEventListener("visibilitychange",T),window.addEventListener("pagehide",W=>{K.hush?.(!0),j.clear(),S.release(),!W.persisted&&window.parent!==window&&parent.felt===window.felt&&delete parent.felt}),window.addEventListener("pageshow",T),X(),Oe(),g()?C(!0):S.release(),be(0,!0),t.dataset.ready="1",n.classList.remove("preparing"),!r.has("studio")&&window.frameElement&&parent.Shelf?.warmStage?.();function O(W=!0){v=W,W?(S.release(),cancelAnimationFrame(b),b=l=0,K.hush?.(!0)):(s.photo=!1,T())}function se(W,ae=null){if(!(W>0))return be(0),f.progress();let he=Math.max(1,Math.ceil(W*60));for(let re=0;re<he;re++)Ce(W/he,typeof ae=="function"?ae(f,re*W/he):ae);return q()||be(W),f.progress()}function ue(W="start",ae=10.8){if(O(),y=W==="arrival"&&i,Oe(),s.photo=!0,W==="arrival"){C(!0),be(0,!0);return}if(W==="start"){be(0,!0);return}let he=(We,Le,Me)=>{f.angle=Me,f.x=We,f.z=Le,f.deck={x:We+k(Me),z:Le+A(Me)}},re=s.lens.camera.aspect,ze=re<.954?.685:2.165+.46*w(.978,1.162,re)*(1-w(1.249,1.583,re));if(f.daisies=[{x:-3.05,z:-1.032,picked:!1,age:3},{x:-1.51,z:.92,picked:!1,age:3},{x:W==="mid"?ze:re<.75?.701:2.957,z:W==="mid"?re<.954?2.099:1.035:re<.75?1.493:.051,picked:!1,age:3}],W==="back"&&(f.daisies[2]=re>=.84?{x:2.255,z:-2.44,picked:!1,age:3}:{x:1.713,z:-.993,picked:!1,age:3}),W==="first"){let We=s.lens.camera.aspect,Le=w(1.021,1.681,We);f.daisies[2]=We<.84?{x:.516,z:.229,picked:!1,age:3}:{x:.028+Te(2.836,(.624+.107*Le)*We),z:.747-2.612*Le,picked:!1,age:3}}let Se={go:1,turn:0};f.phase="mowing";function Ve(We,Le,Me=305){let Fe=Le?Ze:0;he(We+1,Le?3.26:-3.26,1.5*Ze),f.v=0;for(let ye=0;ye<56;ye++)Ce(1/60,{go:0,turn:Le?-1:1});if(f.angle=Fe,f.turn=0,W==="back"&&!Le&&We>0&&re>=.84)for(let ye=0;ye<3;ye++)Ce(1/60,null);for(let ye=0;ye<Me;ye++)Ce(1/60,Se)}if(W==="mid"&&re>=1.566){let We=function(ye){for(let ke=1;ke<=63;ke++){let Xe=Te(ke,63-ke,13)/13;Ce(1/60,{go:0,turn:ye*Xe*.6*Ze/1.9})}},Le=function(ye,ke=1){for(let Xe=0;Xe<ye;Xe++)Ce(1/60,{go:ke,turn:0})};f.daisies[0]={x:-2.735,z:2.611,picked:!1,age:3},f.daisies[1]={x:-2.02,z:-2.797,picked:!1,age:3},f.daisies[2]={x:2.123,z:.5903,picked:!1,age:3},he(-2.046,3.27,1.5*Ze),We(-1);let Me=-1;for(let[ye,ke]of[[.794,21],[.95,44],[.965,45],[.961,45]])Le(305),We(Me),Le(ke,ye),Le(13,0),We(Me),Me=-Me;let Fe=(ye,ke)=>ye>0&&ye<ke?k(ye*Ze/ke):0;Le(25);for(let ye=1;ye<=136;ye++){let ke=.792*(Fe(ye,35)-Fe(ye-61,35))-.17*(Fe(ye-95,13)-Fe(ye-111,13)),Xe=(ye>61&&ye<=117?.273:1)*Math.sqrt(1-ke*ke);Ce(1/60,{go:Xe,turn:ke})}}else{Ve(-3.06,!0),Ve(-2.295,!1),Ve(-1.53,!0),Ve(-.751,!1);let We=W==="back"||W==="turn",Le=re>=(W==="mid"?.954:.84);if(Ve(.028,!0,We?300:W==="mid"?Le?114:93:W==="first"&&Le?117:81),W==="mid"&&!Le)for(let ye=0;ye<15;ye++)Ce(1/60,{go:Math.sqrt(1- -.708*-.708),turn:-.708});We&&Ve(.769,!1,W==="turn"?4:Le?124:129)}W==="first"&&(y=s.first=!0),(W==="end"||W==="thread"||W==="finish")&&(pe(!1),se(W==="thread"?7.53:ae),O()),K.mark?.(W),te(),be(0,W!=="mid"&&W!=="back"&&W!=="turn")}let oe={rules:f,play:se,show:ue,freeze:O,reset:Oe,render:()=>be(0,!0),g:s,world:K};window.felt=oe,window.parent!==window&&parent.Shelf&&(parent.felt=oe),T()}export{Ld as boot};

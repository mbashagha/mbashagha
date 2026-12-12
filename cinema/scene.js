import {detail,engine} from './detail.js';
import * as T from 'three';
import {prepare as garden} from '../summer.js?v=31';
import {GLTFLoader} from '../vendor/GLTFLoader.js';
import {MeshoptDecoder} from '../vendor/meshopt_decoder.mjs';
import {clamp,OBSTACLES} from '../sim-world.mjs';

const damp=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-dt*k));
const model=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('./cinema/mo.glb');
export async function cast(actor){
 const {root,animate}=actor,head=root.getObjectByName('head');
 if(!head)return actor;
 const [asset,cloth]=await Promise.all([model,new T.TextureLoader().loadAsync('./cotton.webp')]);
 const study=asset.scene;
 cloth.colorSpace=T.SRGBColorSpace;cloth.anisotropy=4;
 study.position.set(0,.133,.003);
 head.add(study);
 const wind={value:0};
 study.traverse(o=>{
  if(!o.isMesh)return;
  o.castShadow=o.receiveShadow=true;
  const m=o.material;
  if(m.name==='Portrait'){m.roughness=.84;m.color.setRGB(.94,.92,.91);return;}
  m.roughness=.77;m.envMapIntensity=.3;
  m.onBeforeCompile=s=>{
   s.uniforms.wind=wind;
   s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    diffuseColor.rgb=min(diffuseColor.rgb,vec3(.16,.12,.09));
    diffuseColor.gb=min(diffuseColor.gb,vec2(diffuseColor.r));`);
   s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <project_vertex>',`
    vec3 world=(modelMatrix*vec4(transformed,1.)).xyz;
    transformed.x+=wind*(1.-smoothstep(1.43,1.63,world.y))/length(modelMatrix[0].xyz);
    #include <project_vertex>`);
  };
 });
 const torso=root.getObjectByName('torso');
 const watch=new T.Group();torso.add(watch);watch.position.set(.249,.176,.41);watch.rotation.x=.31;
 for(const [r,h,color,y] of [[.033,.024,0x302725,0],[.023,.009,0xbcb7aa,.033],[.019,.002,0xf3ebda,.038]]){
  const part=new T.Mesh(new T.CylinderGeometry(r,r,h,24),new T.MeshStandardMaterial({color,roughness:.32,metalness:y===.033?.9:.12}));
  if(!y)part.rotation.x=Math.PI/2;part.position.y=y;watch.add(part);
 }
 root.traverse(o=>{
  if(!o.isSkinnedMesh)return;
  const m=o.material;
  if(/jersey|tobacco/.test(m.name)){
   o.geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(o.geometry.attributes.position.count*2),2));
  }
  if(/jersey/.test(m.name)){
   m.color.set(0xfffdfa);m.map=cloth;m.normalMap=null;
   const uv=o.geometry.attributes.uv;
   const p=o.geometry.attributes.position;
   // Fold the back from the shoulder blades to a loose hem in bind space.
   if(p.getY(0)<2&&!p.normalized){
    for(let i=0;i<p.count;i++){
     const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
     const u=x*64+Math.sin(y*16)+y*9;
     uv.setXY(i,(316+87*Math.sin(x*8+z*3))/1254,1-clamp((1.5-y)*500+30*Math.sin(10*x+15*z),63,372)/1064);
     p.setZ(i,z+clamp(-z*13,0,1)*(.005*Math.sin(u)+.003*Math.sin(2*u+y*14)+.003*Math.sin(y*98+x*21)));
    }
    uv.needsUpdate=true;
   }
  }
  if(/tobacco/.test(m.name)){
   m.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
      float value=clamp(diffuseColor.r,.058,.35);
      diffuseColor.rgb=vec3(1.,.48,.26)*value;`);
   };
   m.map=cloth;m.color.set(0xc9b5ae);m.normalMap=null;
   const p=o.geometry.attributes.position,uv=o.geometry.attributes.uv;
   const side=o.name.endsWith('L')?-1:1;
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i);
    uv.setXY(i,(315+side*75+24*Math.sin((x-side*.1)*11))/1254,1-clamp(399+(.81-y)*669,437,901)/1064);
   }
   uv.needsUpdate=true;
  }
  if(/warm skin/.test(m.name)){
   m.color.set(0xc88769);
   const pos=o.geometry.attributes.position,colors=[];
   for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),x=pos.getX(i);
    const ao=y>1.4?.48+.27*Math.min(1,Math.abs(x)*17):1-.36*T.MathUtils.smoothstep(y,1.14,1.29);
    colors.push(ao,ao,ao);
   }
   m.vertexColors=true;o.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  }
 });
 let lean=0,weight=0;
 const feet=new T.Vector4(),foot=new T.Vector3();
 // Increase the walking stride while keeping the foot flat during stance.
 const axis=new T.Vector3(1,0,0),adjust=new T.Quaternion();
 const legs=['L','R'].map(s=>({thigh:root.getObjectByName('thigh.'+s),foot:root.getObjectByName('foot.'+s),
  hipRotation:new T.Quaternion(),ankleRotation:new T.Quaternion(),applied:false}));
 const boots=['foot.L','foot.R'].map(n=>root.getObjectByName(n));
 return {...actor,feet,source:'cinema',revision:1,firstPerson(active){
  study.visible=!active;
  root.traverse(o=>{if(o.isSkinnedMesh)o.visible=!active||o.name==='Mo_Arms_Neck';});
 },animate(d,s,t,reduced,dt,turn){
  for(const l of legs)if(l.applied){
   l.thigh.quaternion.copy(l.hipRotation);l.foot.quaternion.copy(l.ankleRotation);
   l.thigh.position.y=l.y;l.applied=false;
  }
  animate(d*.62,s,t,reduced);
  if(reduced)return;
  lean=damp(lean,turn,5,dt);weight=damp(weight,Math.min(1,s),7,dt);
  const phase=d*5.75;
  // Roll about the line through the grip so the hands stay on the handle.
  const angle=.034*lean+.024*Math.sin(phase)*weight;
  torso.rotation.z=angle;torso.position.x=.16*Math.sin(angle);
  torso.position.y=.92+.005*Math.sin(t*2.33)+.008*weight*Math.sin(2*phase);
  head.rotation.y+=.19*lean+.045*Math.sin(t*.87);
  head.rotation.x+=.065+.05*weight+.022*Math.sin(t*1.67);
  wind.value=.004*Math.sin(t*2.4)+weight*.006*Math.sin(phase-.6)-lean*.005;
  // The exported gait travels .677 m per cycle. Extend each half-step
  // by rotating the entire leg, then correct height and ankle orientation.
  for(const l of legs){
   if(!l.foot||!l.thigh)continue;
   l.hipRotation.copy(l.thigh.quaternion);l.ankleRotation.copy(l.foot.quaternion);
   l.y=l.thigh.position.y;l.applied=true;
   root.worldToLocal(l.foot.getWorldPosition(foot));
   const z=foot.z-l.thigh.position.z,h=l.y-foot.y,len=Math.hypot(h,z);
   const goal=clamp(z/.62,-len*.55,len*.55);
   const delta=Math.atan2(z,h)-Math.asin(goal/len);
   l.thigh.quaternion.premultiply(adjust.setFromAxisAngle(axis,delta));
   l.thigh.position.y+=Math.sqrt(len*len-goal*goal)-h;
   l.foot.quaternion.premultiply(adjust.setFromAxisAngle(axis,-delta));
  }
  boots.forEach((b,i)=>{
   if(!b)return;root.worldToLocal(b.getWorldPosition(foot));
   feet.setComponent(i*2,foot.z+.16);feet.setComponent(i*2+1,clamp((foot.y-.05)*10,0,1));
  });
 }};
}

function room({scene,block,panel,glass,oak,metal,stone}){
 // Deep kitchen beyond the sliding doors. Reflected environment on outer glazing.
 panel(-3.52,3.52,0,3.73,20.5);
 const lime=new T.MeshStandardMaterial({color:0xc9bba5});
 const glow=new T.MeshBasicMaterial({color:0xffd693});
 for(const sign of [-1,1]){
  block(lime,sign*3.53,1.82,18.1,.08,3.64,4.9);
  block(metal,sign*1.62,1.8,16.24,.048,3.36,.14);
  for(const z of [17.45,18.52])for(const x of [-1.09,1.09])block(oak,x,.58,z,.08,.83,.08);
  for(let i=0;i<12;i++)block(oak,sign*(1.69+i*.146),.64,19.4,.14,1,.73);
  for(const z of [17.55,18.48]){
   block(oak,sign*1.5,.59,z,.43,.08,.43);
   block(oak,sign*1.7,.79,z,.054,.75,.43);
   for(const a of [-1,1])for(const b of [-1,1])block(oak,sign*1.5+a*.16,.38,z+b*.16,.035,.43,.035);
  }
 }
 block(stone,0,1.16,19.4,7,.065,.78);block(oak,0,1,18,2.6,.088,1.26);
 block(lime,0,.11,18,7,.1,5);block(lime,0,3.59,18,7,.15,5);
 for(const x of [-.83,0,.83]){
  block(metal,x,2.99,18,.013,1.12,.013);
  const lamp=new T.Mesh(new T.SphereGeometry(.158,16,12),glow);lamp.position.set(x,2.38,18);scene.add(lamp);
 }
 glass.opacity=.28;glass.envMapIntensity=1.8;glass.roughness=.15;
}
function grade(post,coarse){
 if(!post.material)return;
 let src=post.material.fragmentShader.replace('float vignette=',`
    vec2 texel=1./resolution;
    vec3 surround=(texture2D(colorMap,vUv+texel*vec2(.68,.68)).rgb+texture2D(colorMap,vUv-texel*vec2(.68,.68)).rgb
      +texture2D(colorMap,vUv+texel*vec2(.68,-.68)).rgb+texture2D(colorMap,vUv+texel*vec2(-.68,.68)).rgb)*.25;
    color=mix(color,surround,.34);
    float vignette=`);
 if(coarse)src=src.replace('i<12','i<6').replace('float(i)/15.','float(i)/7.').replace('occlusion/12.','occlusion/6.');
 post.material.fragmentShader=src.replace('gl_FragColor=vec4(color,1.);',`
  vec3 radiance=vec3(0.);
  for(int j=0;j<8;j++){
   float a=float(j)*2.39996;
   vec2 delta=vec2(cos(a),sin(a))*resolution.y/resolution*(.003+float(j)*.0025);
   vec3 sampleColor=texture2D(colorMap,vUv+delta).rgb;
   radiance+=max(vec3(0.),min(sampleColor,vec3(5.))-.85);
  }
  color+=radiance*.019;
  color=mix(vec3(dot(color,vec3(.24,.69,.07))),color,.93);
  color*=vec3(1.045,1.,.92);
  color+=vec3(.002,.004,.007);
  gl_FragColor=vec4(color,1.);`);
}
export async function prepare(){
 const [base,skyline]=await Promise.all([garden({room}),new T.TextureLoader().loadAsync('./cinema/sycamore.webp')]);
 skyline.colorSpace=T.SRGBColorSpace;skyline.anisotropy=4;
 const distant=new T.MeshBasicMaterial({map:skyline,side:T.DoubleSide});
 let motes;
 function build(scene,random){
  base.build(scene,random);
  // Leaf clusters cast an irregular soft shadow across the middle of the lawn.
  const ctx=base.shade.value.image.getContext('2d');
  ctx.fillStyle='rgba(0,0,0,.27)';ctx.filter='none';
  for(let i=0;i<265;i++){
   const a=random()*6.28,r=150+random()*290;
   const x=493+Math.cos(a)*r,y=471+Math.sin(a)*r*.68+Math.cos(a)*130;
   ctx.beginPath();
   for(let j=0;j<18;j++){
    ctx.ellipse(x+random()*89-44,y+random()*88-44,6+random()*16,5+random()*9,random()*3,0,Math.PI*2);ctx.closePath();
   }
   ctx.fill();
  }
  const soft=document.createElement('canvas');soft.width=soft.height=1024;
  const light=soft.getContext('2d');light.filter='blur(3px)';light.drawImage(ctx.canvas,0,0);
  base.shade.value.image=soft;base.shade.value.needsUpdate=true;
  for(const [x,z,a,w] of [[0,-14.4,0,25],[12.13,1.6,-1.571,33],[-12.13,1.6,1.571,33]]){
   const m=new T.Mesh(new T.PlaneGeometry(w,8.5),distant);
   m.rotation.y=a;m.position.set(x,4.14,z);scene.add(m);
  }
  const p=[];for(let i=0;i<255;i++)p.push(random()*22-11,random()*4,random()*25-12);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  motes=new T.Points(g,new T.PointsMaterial({color:0xffe7a4,size:.013,opacity:.37,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  scene.add(motes);
 }
 const aim=new T.Vector3(),eye=new T.Vector3();
 let initialized=false,time=0,intro=0,yaw=0,last='',turn=0;
 const portrait=new URLSearchParams(location.search).has('portrait');
 function follow(camera,r,dt,{first,aerial,orbitYaw,orbitPitch,reduced,started}){
  const mobile=camera.aspect<.9;
  if(!reduced)time+=dt;
  motes.visible=!aerial&&base.reveal.value===0;
  motes.position.set(.52*Math.sin(time*.6),Math.sin(time*.44)*.22,.31*Math.cos(time*.71));
  const view=first?'first':aerial?'air':'follow';
  const snap=!initialized||reduced||view!==last;
  if(started)intro=Math.min(1,intro+dt*.55);
  if(reduced||view!=='follow')intro=1;
  const t=intro*intro*(3-2*intro);
  const diff=r.yaw+orbitYaw-yaw;
  yaw=snap?r.yaw+orbitYaw:yaw+Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*6.4));
  const boom=yaw+(1-t)*(portrait?2.96:.55+.065*Math.sin(time*.36));
  const x=Math.sin(boom),z=Math.cos(boom),sx=Math.sin(r.yaw),sz=Math.cos(r.yaw);
  base.facing.value.set(sx,sz);
  const bx=r.x-1.05*sx,bz=r.z-1.05*sz;
  let fov=mobile?56:42;
  if(first){
   eye.set(bx+.14*sx,1.63,bz+.14*sz);aim.set(eye.x+4*x,eye.y-4.1+orbitPitch*2,eye.z+4*z);fov=mobile?85:72;
  }else if(aerial){
   eye.set(0,Math.max(28,23/camera.aspect),-.001);aim.set(0,0,0);fov=55;
  }else{
   fov+=(portrait?-6:-4)*(1-t)+Math.abs(r.speed)*1.9;
   const d=T.MathUtils.lerp(portrait?.91:mobile?4.12:4.52,mobile?3.71:4.11,t);
   const side=T.MathUtils.lerp(portrait?0:mobile?-.15:-.52,mobile?-1.58:-1.98,t);
   const h=T.MathUtils.lerp(portrait?1.63:1.19+.055*Math.cos(time*.46),2.6+orbitPitch*1.48,t);
   eye.set(bx-x*d+z*side,h,bz-z*d-x*side);
   const ex=eye.x,ez=eye.z;
   eye.x=clamp(ex,-10,10);eye.z=clamp(ez,-12.1,12.1);
   eye.y+=Math.hypot(ex-eye.x,ez-eye.z)*.86;
   const look=T.MathUtils.lerp(portrait?0:mobile?.51:1.08,1.68,t);
   aim.set(bx+sx*look,T.MathUtils.lerp(portrait?1.53:.915, .84,t),bz+sz*look);
   for(const o of OBSTACLES){
    const dx=bx-eye.x,dz=bz-eye.z;
    const u=clamp(((o.x-eye.x)*dx+(o.z-eye.z)*dz)/(dx*dx+dz*dz+.001),0,1);
    const dist=Math.hypot(eye.x+dx*u-o.x,eye.z+dz*u-o.z);
    const amount=1-T.MathUtils.smoothstep(dist,.55,1.36);
    eye.x+=dx*amount*(.12+u);eye.z+=dz*amount*(.12+u);eye.y+=amount*1.82;
   }
  }
  const k=snap?1:1-Math.exp(-dt*(first?24:10));
  camera.position.lerp(eye,k);
  camera.lookAt(aim);camera.rotateZ(reduced?0:turn*.013*t);
  camera.fov=fov;camera.updateProjectionMatrix();
  initialized=true;last=view;
 }
 return {...base,engine,dress(machine){base.dress(machine);detail(machine);},cinema:true,build,follow,grade,
  start(r){Object.assign(r,{x:1.75,z:-4.8,yaw:-.51,speed:0});initialized=false;},
  pose(r,mo,rate,dt){turn=damp(turn,rate,5,dt);},
  light(state){
   base.light(state);const {night}=state;distant.color.set(night?0x475e86:0xfff6e4);
   if(night){
    state.hemi.intensity=1.4;state.renderer.toneMappingExposure=1.33;
   }else{
    state.sun.position.set(31,24,-10);state.sun.intensity=4.22;state.sun.color.set(0xffdfae);
    state.hemi.intensity=state.renderer.shadowMap.enabled?1.15:2.25;
    state.scene.fog=new T.FogExp2(0xffdfab,.008);
   }
  }
 };
}

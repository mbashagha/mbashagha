import * as T from 'three';
import {clamp,free,OBSTACLES} from './sim-world.mjs';
import {mergeGeometries} from './vendor/BufferGeometryUtils.js';

// Soft penumbra from the neighbouring tree canopy beyond the play area.
// Clustered leaves share one world-space mask between turf and grass.
function canopy(random){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,1024,1024);
 ctx.fillStyle='rgba(0,0,0,.48)';
 for(const [x,z,r] of [[.85,.76,.28],[.16,.30,.31],[.83,.08,.32],[.98,.48,.25],[.38,.94,.16]]){
  for(let i=0;i<110;i++){
   const a=random()*6.28,d=random()*r,u=x+d*Math.cos(a),v=z+d*Math.sin(a);
   for(let j=0;j<65;j++){
    const angle=random()*6.28,rad=random()*.066;
    ctx.beginPath();ctx.ellipse(1024*(u+rad*Math.cos(angle)),1024*(v+rad*Math.sin(angle)),3+random()*6,2+random()*3,angle,0,Math.PI*2);ctx.fill();
   }
  }
 }
 const blur=document.createElement('canvas');blur.width=blur.height=1024;
 const b=blur.getContext('2d');b.filter='blur(3px)';b.drawImage(c,0,0);
 return new T.CanvasTexture(blur);
}

export async function prepare(extension){
 const loader=new T.TextureLoader();
 const [facade,flowers,rye]=await Promise.all(['terrace','border','rye'].map(n=>loader.loadAsync('./'+n+'.webp')));
 flowers.colorSpace=rye.colorSpace=T.SRGBColorSpace;
 flowers.anisotropy=rye.anisotropy=4;
 rye.wrapS=rye.wrapT=T.MirroredRepeatWrapping;
 const beds=new T.MeshBasicMaterial({map:flowers,alphaTest:.38,side:T.DoubleSide});
 facade.colorSpace=T.SRGBColorSpace;facade.anisotropy=8;
 const brick=new T.MeshStandardMaterial({map:facade,emissiveMap:facade,emissive:0xffffff,emissiveIntensity:.32,roughness:.92});
 const aim=new T.Vector3(),eye=new T.Vector3(),focus=new T.Vector3();
 let initialized=false,lastView='',heading=0;
 const shade={value:null};
 const feet={value:new T.Vector4()};
 const portrait=new URLSearchParams(location.search).get('portrait')==='1';
 const facing={value:new T.Vector2(0,1)};
 // Roll the grass in opposite directions for a final monogram on the cut turf.
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='black';ctx.fillRect(0,0,512,512);
 ctx.translate(256,256);ctx.scale(.89,.85);ctx.translate(-256,-256);
 ctx.strokeStyle='white';ctx.lineWidth=25;ctx.lineCap=ctx.lineJoin='round';
 ctx.beginPath();ctx.moveTo(84,352);ctx.lineTo(84,160);ctx.lineTo(154,261);ctx.lineTo(224,160);ctx.lineTo(224,352);
 ctx.moveTo(427,256);ctx.ellipse(352,256,75,96,0,0,Math.PI*2);ctx.stroke();
 const signature={value:new T.CanvasTexture(canvas)},reveal={value:0};
 const lift=new T.Vector3(),startRotation=new T.Quaternion();
 const topRotation=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(new T.Vector3(0,1,-.001),new T.Vector3(),new T.Vector3(0,1,0)));
 function finish(camera,t){
  if(t===0){
   lift.copy(camera.position);startRotation.copy(camera.quaternion);
   camera.fov=camera.aspect<.9?60:51;camera.updateProjectionMatrix();
  }
  const k=Math.min(1,t/2.4),s=k*k*(3-2*k);
  camera.position.copy(lift).lerp(eye.set(0,Math.max(17.7,16.8/camera.aspect),-.01),s);
  camera.quaternion.slerpQuaternions(startRotation,topRotation,s);
  reveal.value=Math.min(1,t/1.65);
 }
 function build(scene,rand){
  shade.value=canopy(rand);
  const batches=new Map();
  // Layer irregular strips of planting through the existing volumetric shrubs.
  const sprays=[];
  function border(x,z,angle,w,h){
   const g=new T.PlaneGeometry(w,h,12,2),p=g.attributes.position;
   for(let i=0;i<p.count;i++)p.setZ(i,.17*Math.sin(p.getX(i)*2.1)+rand()*.09);
   sprays.push(g.rotateY(angle).translate(x,h*.48,z));
  }
  for(const side of [-1,1]){
   for(let i=0;i<11;i++)border(side*(10.37+rand()*.4),-12+i*2.44,side*1.57+rand()*.6-.3,3.25+rand(),1.1+rand()*.86);
   for(let i=0;i<3;i++)border(side*(5.7+i*2.5),12.55+rand(),rand()*.44,3.6,1.2+rand()*.48);
  }
  for(let i=0;i<9;i++)border(-12+3*i,-13.1+rand()*.38,rand()*.42,4,1.2+rand());
  for(const tree of OBSTACLES)for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   border(tree.x+.65*Math.sin(a),tree.z+.65*Math.cos(a),a,1.22,.45+rand()*.25);
  }
  const bed=new T.Mesh(mergeGeometries(sprays),beds);scene.add(bed);
  function block(material,x,y,z,w,h,d){
   if(!batches.has(material))batches.set(material,[]);
   batches.get(material).push(new T.BoxGeometry(w,h,d).translate(x,y,z));
  }
  const metal=new T.MeshStandardMaterial({color:0x392f28,roughness:.55,metalness:.42});
  const roof=new T.MeshStandardMaterial({color:0x413d39});
  const stone=new T.MeshStandardMaterial({color:0xa49a85});
  const clay=new T.MeshStandardMaterial({color:0x98593a});
  // Draw each bay from its own part of the elevation. Recess the doors
  // behind the brick returns, with the outer panes catching the sky.
  const oak=new T.MeshStandardMaterial({color:0x926439,roughness:.83});
  const glass=new T.MeshStandardMaterial({color:0x42534a,roughness:.11,metalness:.36,transparent:true,opacity:.21,depthWrite:false,envMapIntensity:1.65});
  function panel(x0,x1,y0,y1,z,mat=brick){
   const g=new T.PlaneGeometry(x1-x0,y1-y0).rotateY(Math.PI).translate((x0+x1)/2,(y0+y1)/2,z);
   const {uv,position:p}=g.attributes;
   for(let i=0;i<4;i++)uv.setXY(i,.5-p.getX(i)/14,(p.getY(i)+.03)/7);
   const m=new T.Mesh(g,mat);m.receiveShadow=true;scene.add(m);
  }
  panel(-7,7,3.73,6.97,15.82);
  panel(-7,-3.52,0,3.73,15.82);
  panel(3.52,7,0,3.73,15.82);
  if(extension)extension.room({scene,block,brick,metal,oak,stone,glass,panel});
  else panel(-3.52,3.52,0,3.73,16.32);
  panel(-3.51,3.51,.18,3.46,16.24,glass);
  for(const s of [-1,1]){
   block(metal,s*3.54,1.83,16.03,.13,3.66,.64);
   block(metal,s*1.62,1.81,16.19,.082,3.49,.12);
   block(metal,s*1.53,1.27,16.08,.025,.45,.06);
   block(metal,s*3.98,3.5,15.71,.093,7,.16);
   for(let i=0;i<5;i++)block(metal,s*3.98,.47+i*1.55,15.71,.126,.068,.20);
   const x=s*1.94-.13;
   block(stone,x,4.21,15.72,1.78,.093,.32);
   block(stone,x,5.48,15.78,1.59,.045,.09);
   block(stone,x,5.46,15.78,.032,2.18,.08);
   panel(x-.69,x+.69,4.48,6.42,15.79,glass);
  }
  block(metal,0,3.72,15.64,7.23,.27,.4);
  block(metal,0,6.98,15.68,14,.13,.32);
  // Set adjoining buildings back behind the climbing plants.
  for(const s of [-1,1]){
   const wing=new T.Mesh(new T.PlaneGeometry(13,6.6),brick);
   wing.rotation.y=Math.PI;wing.position.set(13.5*s,3.28,17.85);wing.receiveShadow=true;scene.add(wing);
   block(clay,7*s,3.42,16.87,.18,6.9,2.1);
   block(roof,s*13.5,6.75,18.8,13,.48,2.45);
  }
  for(let i=0;i<17;i++)block(roof,0,7.01+i*.095,15.82+i*.2,14.2,.13,.29);
  for(const x of [-6.14,5.91]){
   block(clay,x,8.09,17.5,1.1,1.92,.7);
   block(stone,x,9.04,17.5,1.2,.13,.8);
   for(let i=-1;i<=1;i++){
    batches.get(clay).push(new T.CylinderGeometry(.102,.125,.53,12).translate(x+i*.33,9.35,17.5),
     new T.CylinderGeometry(.135,.135,.08,12).translate(x+i*.33,9.62,17.5));
   }
  }
  // Two courses of limestone steps and staggered terrace paving.
  for(let i=0;i<2;i++)for(let x=-4;x<=4;x++)
   block(stone,x,.043+i*.087,12.28+i*.37,.996,.086,.38);
  for(let z=0;z<5;z++)for(let x=-12;x<=12;x++)
   block(stone,x+(z%2)*.5,.084,13.2+z*.76,.994,.167,.754);
  block(metal,0,.18,16,7,.04,.55);
  for(const x of [-3.59,3.59]){
   block(oak,x,1.72,13.15,.16,3.15,.16);
   block(metal,x,.31,13.15,.18,.31,.18);
   for(const sign of [-1,1])batches.get(oak).push(new T.BoxGeometry(.098,.88,.11).rotateZ(-sign*.79).translate(x+sign*.34,2.9,13.15));
  }
  block(oak,0,3.31,13.15,8.46,.19,.16);
  block(oak,0,3.31,15.61,8.46,.19,.16);
  for(let i=-9;i<=9;i++)block(oak,i*.445,3.47,14.21,.092,.155,3.32);
  // Folded leaves, racemes and stems share vertex colours and one draw call.
  const pts=[],col=[],idx=[],c=new T.Color();
  function leaf(x,y,z,a,r,h,w,bend,tint){
   const u=Math.sin(a),v=Math.cos(a),i=pts.length/3;
   pts.push(x,y,z,x+u*r*.5+v*w,y+h*.5+bend,z+v*r*.5-u*w,
    x+u*r*.5,y+h*.5+bend+w*.44,z+v*r*.5,
    x+u*r*.5-v*w,y+h*.5+bend,z+v*r*.5+u*w,x+u*r,y+h,z+v*r);
   idx.push(i,i+1,i+2,i,i+2,i+3,i+1,i+4,i+2,i+2,i+4,i+3);
   c.set(tint).multiplyScalar(.66+rand()*.59);
   for(let j=0;j<5;j++)col.push(c.r,c.g,c.b);
  }
  function cluster(x,y,z,length,colour,scale=1){
   for(let j=0;j<15;j++){
    const t=j/15,d=(.086-.056*t)*(.67+rand()*.6)*scale;
    const a=j*2.4;
    leaf(x,y-length*t,z,a,d,-d*.69,d*.44,d*.13,colour);
    if(scale<1)leaf(x,y-length*t,z,a+.67,d*.91,-d*.49,d*.38,d*.22,colour);
   }
  }
  function vine(x,y,z,r){
   for(let j=0;j<44;j++){
    const a=rand()*6.28,d=r*rand();
    leaf(x+Math.sin(a)*d,y+rand()*.18,z+Math.cos(a)*d,a,.08+rand()*.15,rand()*.24-.17,.046,.041,j%4?0x465923:0x87933d);
   }
  }
  for(const s of [-1,1]){
   for(let j=0;j<18;j++)vine(s*(3.59+.089*Math.sin(j*.59)),.2+j*.178,13.12,.135);
   for(let j=0;j<(s>0?31:16);j++){
    const x=s*(4.1-j*.102),z=12.81+rand()*.39;
    vine(x,3.35+rand()*.19,z,.27);
    if(rand()<.72)cluster(x,3.5,z-.21,.24+rand()*.52,j%3?0x9a82bc:0xd5c7ea);
   }
  }
  for(const x of [-8.7,-6.5,-4.4,4.9,7,9.3]){
   const h=.42+rand()*.36,z=13.4+rand(),y=.17+h;
   batches.get(clay).push(new T.CylinderGeometry(h*.6,h*.39,h,24).translate(x,.17+h*.5,z),
    new T.CylinderGeometry(h*.65,h*.65,.09,24).translate(x,y,z));
   for(let i=0;i<125;i++){
    const a=rand()*6.28,d=rand()*h*.41;
    leaf(x+d*Math.sin(a),y,z+d*Math.cos(a),a,.08+rand()*.33,.48-d*1.55+rand()*.28,.026,.08+rand()*.12,i%3?0x596d33:0x808c55);
   }
  }
  // Plant the outer lip of the borders in drifting groups, with occasional
  // taller spires that break the line of the hedges.
  for(const s of [-1,1])for(let j=0;j<74;j++){
   const z=-11.7+j*.32,x=s*(10.21+.14*Math.sin(z*.29)+.075*Math.cos(z*.71));
   const drift=.5+.5*Math.sin(z*1.57+s*3);
   for(let k=0;k<30;k++){
    const a=rand()*6.28;
    leaf(x+rand()*.21*s,.05,z+rand()*.33,a,rand()*.38,.11+rand()*(.18+.32*drift),.008+rand()*.014,.1,k%3?0x596636:0x8b9156);
   }
   if(drift<.21)continue;
   for(let k=0;k<5;k++){
    const px=x+s*(rand()*.21-.09),pz=z+rand()*.32,h=.37+rand()*.59*drift;
    const dx=rand()*.25-.13;
    leaf(px,.04,pz,Math.PI/2,dx,h,.009,0,0x617337);
    leaf(px,.04,pz,1.4,dx,h,.008,0,0x617337);
    if(drift>.59)cluster(px+dx,h+.04,pz,.15+rand()*.09,k%3?0x825696:0xada1ca,.45);
    else for(let m=0;m<6;m++)leaf(px+dx,h+.04,pz,m*1.047,.037,.016,.016,.01,0xffefd5);
   }
  }
  const planting=new T.BufferGeometry();
  planting.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  planting.setAttribute('color',new T.Float32BufferAttribute(col,3));
  planting.setIndex(idx);planting.computeVertexNormals();
  const garden=new T.Mesh(planting,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86}));
  garden.receiveShadow=garden.castShadow=true;scene.add(garden);
  for(const [material,geos] of batches){
   const mesh=new T.Mesh(mergeGeometries(geos.map(g=>g.index?g.toNonIndexed():g)),material);
   mesh.receiveShadow=mesh.castShadow=true;scene.add(mesh);
  }
 }
 function light({night,sun,hemi,scene,renderer}){
  beds.color.set(night?0x7586a3:0xe5e6cf);
  brick.color.set(night?0x7788a8:0xdeddd5);
  brick.emissiveIntensity=night?.09:.32;
  if(night)return;
  sun.position.set(32,26,-9);sun.color.set(0xffe7c4);sun.intensity=4.25;
  hemi.color.set(0xc9deff);hemi.groundColor.set(0x9b9a6c);hemi.intensity=renderer.shadowMap.enabled?1.15:2.2;
  scene.environmentIntensity=.64;scene.fog=new T.FogExp2(0xe2d7bd,.0078);
  renderer.toneMappingExposure=1.04;
 }
 function start(r){Object.assign(r,{x:2.3,z:-5.15,yaw:-.295,speed:0});initialized=false;}
 function follow(camera,r,dt,{first,aerial,orbitYaw,orbitPitch,reduced,started}){
  facing.value.set(Math.sin(r.yaw),Math.cos(r.yaw));
  const mobile=camera.aspect<.9;
  const preview=!started&&portrait&&!first&&!aerial;
  const view=preview?'portrait':first?'first':aerial?'aerial':'follow';
  const snap=!initialized||reduced||lastView!==view;
  const yaw=r.yaw+orbitYaw;
  heading=snap?yaw:heading+Math.atan2(Math.sin(yaw-heading),Math.cos(yaw-heading))*(1-Math.exp(-dt*6));
  const sx=Math.sin(heading),sz=Math.cos(heading);
  if(preview){
   const offset=mobile?.96:.85,side=mobile?.2:.28;
   eye.set(r.x+sx*(offset-1.03)+sz*side,1.68,r.z+sz*(offset-1.03)-sx*side);
   focus.set(r.x-sx*1.04,1.52,r.z-sz*1.04);
  }else if(first){
   eye.set(r.x-1.02*Math.sin(r.yaw),1.65,r.z-1.02*Math.cos(r.yaw));
   focus.set(eye.x+sx*4,eye.y-3.3+orbitPitch*2,eye.z+sz*4);
  }else if(aerial){
   eye.set(0,Math.max(26,22/camera.aspect),-.01);focus.set(0,0,0);
  }else{
   const d=mobile?5.15:5.83,side=mobile?-1.06:-1.56;
   eye.set(r.x-sx*d+sz*side,2.08+orbitPitch*1.9,r.z-sz*d-sx*side);
   const ox=eye.x,oz=eye.z;
   eye.x=clamp(ox,-10.05,10.05);eye.z=clamp(oz,-12.3,12.3);
   eye.y+=Math.hypot(eye.x-ox,eye.z-oz)*.74;
   for(const tree of OBSTACLES){
    const dx=eye.x-tree.x,dz=eye.z-tree.z,len=Math.hypot(dx,dz);
    const rx=r.x-eye.x,rz=r.z-eye.z;
    const u=clamp((-dx*rx-dz*rz)/(rx*rx+rz*rz+.001),0,1);
    if(u>.05&&u<.92&&Math.hypot(dx+u*rx,dz+u*rz)<.79){
     eye.x+=rx*(u+.09);eye.z+=rz*(u+.09);eye.y+=1.5;
    }else if(len<1.25){eye.x+=dx*(1.25-len)/Math.max(.01,len);eye.z+=dz*(1.25-len)/Math.max(.01,len);}
   }
   focus.set(r.x+sx*.86,1.31,r.z+sz*.86);
  }
  const blend=snap?1:1-Math.exp(-dt*(first?20:9));
  camera.position.lerp(eye,blend);aim.lerp(focus,blend);camera.lookAt(aim);
  lastView=view;initialized=true;
 }
 // Steer around a tree on long point-and-walk routes.
 function waypoint(r,goal){
  const dx=goal.x-r.x,dz=goal.z-r.z,d=Math.hypot(dx,dz);
  if(d<.6)return goal;
  for(const tree of OBSTACLES){
   const tx=tree.x-r.x,tz=tree.z-r.z;
   const along=(tx*dx+tz*dz)/d,cross=(tx*dz-tz*dx)/d;
   if(along<=0||along>=d||Math.abs(cross)>tree.r+.52)continue;
   const offset=(cross<0?1:-1)*(tree.r+1.16);
   return {x:tree.x+offset*dz/d,z:tree.z-offset*dx/d};
  }
  return goal;
 }
 function drive(r,throttle,steer,dt,turn){
  const speed=throttle*(throttle<0?.79:1.39);
  r.speed+=(speed-r.speed)*(1-Math.exp(-dt*(throttle?5.6:10)));
  turn+=(steer*(1.85-.31*Math.abs(r.speed))-turn)*(1-Math.exp(-dt*12));
  const yaw=r.yaw+turn*dt;
  const valid=(x,z,a)=>free(x,z,.34)&&free(x-Math.sin(a)*1.21,z-Math.cos(a)*1.21,.2);
  if(valid(r.x,r.z,yaw))r.yaw=yaw;
  else {
   // Pivot about the operator when their heels would cross the boundary.
   const px=r.x+1.21*(Math.sin(yaw)-Math.sin(r.yaw));
   const pz=r.z+1.21*(Math.cos(yaw)-Math.cos(r.yaw));
   if(valid(px,pz,yaw)){r.x=px;r.z=pz;r.yaw=yaw;}
   else turn=0;
  }
  const x=r.x+Math.sin(r.yaw)*r.speed*dt,z=r.z+Math.cos(r.yaw)*r.speed*dt;
  if(valid(x,z,r.yaw)){r.x=x;r.z=z;}
  else r.speed=0;
  return turn;
 }
 function dress(machine){
  machine.traverse(o=>{if(o.isMesh&&o.material.color.r>o.material.color.g*2){o.material.color.set(0xc92b1b);o.material.roughness=.26;o.material.metalness=.32;}});
 }
 return {start,build,follow,waypoint,drive,shade,light,dress,rye,signature,reveal,facing,finish,feet};
}

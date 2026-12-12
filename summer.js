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

export async function prepare(){
 const loader=new T.TextureLoader();
 const [facade,flowers,rye]=await Promise.all(['terrace','border','rye'].map(n=>loader.loadAsync('./'+n+'.webp')));
 flowers.colorSpace=rye.colorSpace=T.SRGBColorSpace;
 flowers.anisotropy=rye.anisotropy=4;
 rye.wrapS=rye.wrapT=T.MirroredRepeatWrapping;
 const beds=new T.MeshBasicMaterial({map:flowers,alphaTest:.38,side:T.DoubleSide});
 facade.colorSpace=T.SRGBColorSpace;facade.anisotropy=8;
 const brick=new T.MeshBasicMaterial({map:facade});
 const aim=new T.Vector3(),eye=new T.Vector3(),focus=new T.Vector3();
 let initialized=false,lastView='',heading=0;
 const shade={value:null};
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
  const leaves=new T.MeshStandardMaterial({color:0x49622c,roughness:.95});
  // Recessed brick facade, projecting steel lintels and glazing mullions.
  for(const x of [-14,0,14]){
   const wall=new T.Mesh(new T.PlaneGeometry(14,7),brick);
   wall.rotation.y=Math.PI;wall.position.set(x,3.47,15.82);scene.add(wall);
   block(roof,x,7,15.9,14,.22,.68);
   block(metal,x,3.75,15.61,7.36,.31,.45);
   for(const dx of [-3.55,-1.62,1.62,3.55])block(metal,x+dx,1.84,15.68,.084,3.58,.21);
   for(const dx of [-1.94,1.88])block(stone,x+dx,4.31,15.72,1.79,.095,.27);
   for(const dx of [-3.99,3.99])block(metal,x+dx,3.5,15.71,.11,7,.18);
   block(roof,x,7.4,17.4,14,.95,3.1);
   for(const dx of [-5.8,4.8]){
    block(clay,x+dx,7.94,17.5,1.1,1.65,.7);
    for(let i=-1;i<=1;i++)block(clay,x+dx+i*.33,8.96,17.5,.23,.51,.23);
   }
  }
  for(let x=-12;x<=12;x++)for(let z=0;z<5;z++)block(stone,x,-.065,12.4+z*.8,.993,.119,.795);
  for(const x of [-8.7,-6.5,-4.4,4.9,7,9.3]){
   const h=.42+rand()*.36,z=13.4+rand();
   batches.get(clay).push(new T.CylinderGeometry(h*.6,h*.39,h,24).translate(x,h*.5,z),
    new T.CylinderGeometry(h*.65,h*.65,.09,24).translate(x,h,z));
   if(!batches.has(leaves))batches.set(leaves,[]);
   for(let i=0;i<56;i++)batches.get(leaves).push(new T.IcosahedronGeometry(.11,0).scale(1,2.1,1).translate(x+(rand()-.5)*h,h+rand()*.54,z+(rand()-.5)*h));
  }
  for(const [material,geos] of batches){
   const mesh=new T.Mesh(mergeGeometries(geos.map(g=>g.index?g.toNonIndexed():g)),material);
   mesh.receiveShadow=mesh.castShadow=true;scene.add(mesh);
  }
 }
 function light({night,sun,hemi,scene,renderer}){
  beds.color.set(night?0x7586a3:0xe5e6cf);
  brick.color.set(night?0x7487ad:0xe1dbcc);
  if(night)return;
  sun.position.set(32,26,-9);sun.color.set(0xffe7c4);sun.intensity=4.25;
  hemi.color.set(0xc9deff);hemi.groundColor.set(0x9b9a6c);hemi.intensity=renderer.shadowMap.enabled?1.15:2.2;
  scene.environmentIntensity=.64;scene.fog=new T.FogExp2(0xbfc8af,.009);
  renderer.toneMappingExposure=1.04;
 }
 function start(r){Object.assign(r,{x:2.3,z:-5.15,yaw:-.24,speed:0});initialized=false;}
 function follow(camera,r,dt,{first,aerial,orbitYaw,orbitPitch,reduced,started}){
  facing.value.set(Math.sin(r.yaw),Math.cos(r.yaw));
  const mobile=camera.aspect<.9,view=first?'first':aerial?'aerial':'follow';
  const snap=!initialized||reduced||lastView!==view;
  const yaw=r.yaw+orbitYaw;
  heading=snap?yaw:heading+Math.atan2(Math.sin(yaw-heading),Math.cos(yaw-heading))*(1-Math.exp(-dt*6));
  const sx=Math.sin(heading),sz=Math.cos(heading);
  if(first){
   eye.set(r.x-.88*Math.sin(r.yaw),1.65,r.z-.88*Math.cos(r.yaw));
   focus.set(eye.x+sx*4,eye.y-3.3+orbitPitch*2,eye.z+sz*4);
  }else if(aerial){
   eye.set(0,Math.max(26,22/camera.aspect),-.01);focus.set(0,0,0);
  }else{
   const d=mobile?4.65:4.06,side=mobile?-1.58:-2.65;
   eye.set(r.x-sx*d+sz*side,1.86+orbitPitch*1.9,r.z-sz*d-sx*side);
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
   focus.set(r.x+sx*.86,.93,r.z+sz*.86);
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
  const valid=(x,z,a)=>free(x,z,.34)&&free(x-Math.sin(a)*1.05,z-Math.cos(a)*1.05,.2);
  if(valid(r.x,r.z,yaw))r.yaw=yaw;
  else {
   // Pivot about the operator when their heels would cross the boundary.
   const px=r.x+1.05*(Math.sin(yaw)-Math.sin(r.yaw));
   const pz=r.z+1.05*(Math.cos(yaw)-Math.cos(r.yaw));
   if(valid(px,pz,yaw)){r.x=px;r.z=pz;r.yaw=yaw;}
   else turn=0;
  }
  const x=r.x+Math.sin(r.yaw)*r.speed*dt,z=r.z+Math.cos(r.yaw)*r.speed*dt;
  if(valid(x,z,r.yaw)){r.x=x;r.z=z;}
  else r.speed=0;
  return turn;
 }
 const legs=[];
 let hips,spine,head;
 function dress(actor,machine){
  actor.traverse(o=>{
   if(o.material?.name.includes('jersey')){
    o.material.color.set(0xeedcc6);
    const geo=o.geometry,p=geo.attributes.position;
    // Shape the hem, drape the fabric and add diagonal compression folds.
    for(let i=0;i<p.count;i++){
     const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
     const hem=clamp((1.32-y)*2.1,0,1);
     const fold=Math.sin(y*57+x*13+z*8+Math.sin(13*x)*2)*.006+
      Math.sin(x*65+Math.sin(y*11))*.0035+Math.sin(y*125-x*35)*.0018;
     p.setXYZ(i,x*(1-.078*hem),y+hem*.036, z*(1-.12*hem)+fold*(.17+hem*.58)*Math.sign(z));
    }
    p.needsUpdate=true;geo.computeVertexNormals();
   }
   if(o.material?.name.includes('dark waves')){
    const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,1.72-(1.72-p.getY(i))*.76);
    p.needsUpdate=true;
   }
   if(o.material?.name.includes('linen'))o.material.color.set(0xb67952);
  });
  hips=actor.getObjectByName('root');spine=actor.getObjectByName('torso');head=actor.getObjectByName('head');
  for(const side of ['L','R']){
   const leg=['thigh','shin','foot'].map(n=>actor.getObjectByName(n+side));
   if(leg.every(Boolean))legs.push(leg);
  }
  // Separate the deck highlights from the tyre and engine materials.
  machine.traverse(o=>{if(o.isMesh&&o.material.color.r>o.material.color.g*2){o.material.color.set(0xc92b1b);o.material.roughness=.26;o.material.metalness=.32;}});
 }
 // Distance drives foot placement. Stance travels at ground speed, swing
 // returns the heel through a smooth arc. Solve equal length femur/tibia.
 let weight=0;
 function pose(travel,speed,turn,dt){
  if(legs.length!==2||!hips)return;
  weight+=(Math.min(1,speed*2.8)-weight)*(1-Math.exp(-dt*13));
  const phase=travel/1.32,cycle=phase-Math.floor(phase);
  const bob=.033*Math.cos(cycle*Math.PI*4);
  hips.position.y=(-.049-bob)*weight;
  hips.position.x=.022*Math.sin(cycle*6.283)*weight;
  if(spine){
   spine.rotation.z=-turn*.035-.014*Math.sin(cycle*6.283)*weight;
   spine.rotation.x=.036*weight;
  }
  if(head)head.rotation.y=turn*.13;
  legs.forEach(([upper,lower,foot],i)=>{
   const t=(cycle+i*.5)%1, swing=t>.5, u=(t%.5)*2;
   const z=.33*(swing?2*u*u*(3-2*u)-1:1-2*u)*weight;
   const lift=swing?.135*Math.sin(Math.PI*u)**2*weight:0;
   const y=.85+hips.position.y-lift;
   const bend=Math.acos(Math.min(1,Math.hypot(y,z)/.85));
   const hip=Math.atan2(z,y)+bend;
   upper.rotation.set(Math.PI-hip,0,0);
   lower.rotation.set(bend*2,0,0);
   foot.quaternion.set(0,-Math.SQRT1_2,Math.SQRT1_2,0);
   foot.rotateX(hip-2*bend-lift*1.3);
  });
 }
 return {start,build,follow,waypoint,drive,shade,light,dress,pose,rye,signature,reveal,facing,finish};
}

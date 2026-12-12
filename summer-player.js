import * as T from 'three';
import {mergeGeometries} from './vendor/BufferGeometryUtils.js';

const V=T.Vector3, pi=Math.PI, {sin,cos,abs,sqrt}=Math;
const mix=T.MathUtils.lerp, sat=v=>Math.min(1,Math.max(0,v));
const smooth=t=>(t=sat(t),t*t*(3-2*t));
const white=0xffffff;
function add(parent,node,x=0,y=0,z=0){
 node.position.set(x,y,z);parent.add(node);return node;
}
function solid(parent,geo,mat,...xyz){
 const mesh=add(parent,new T.Mesh(geo,mat),...xyz);
 mesh.castShadow=mesh.receiveShadow=true;
 return mesh;
}
const finish=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.84,...options});
function sphere(x,y,z,w,h,d){return new T.SphereGeometry(1,14,10).scale(w,h,d).translate(x,y,z);}
function pipe(points,r,segments=16){
 return new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),segments,r,7,false);
}
function batch(parent,mat,geos){
 return solid(parent,mergeGeometries(geos.map(g=>g.index?g.toNonIndexed():g)),mat);
}

// A contour describes height, width, depth and centre at anatomical landmarks.
// Interpolate each dimension independently to retain flat seams and rounded volumes.
function section(rows,t){
 let k=0;
 while(k<rows.length-2&&t>rows[k+1][0])k++;
 const a=rows[k],b=rows[k+1],u=sat((t-a[0])/(b[0]-a[0]));
 return a.map((v,i)=>mix(v,b[i],u));
}

// Each half has its own UV island, with normals shared across the side seams.
function surface(parent,mat,rows,n,vertex){
 const p=[],uv=[],idx=[],width=n+1,stride=width*2;
 rows.forEach((row,j)=>{
  for(let side=0;side<2;side++)for(let i=0;i<=n;i++){
   const a=pi*(i/n-.5+side);
   const [x,y,z,u,v]=vertex(row,sin(a),-cos(a),side,a);
   const k=p.length/3;
   p.push(x,y,z);uv.push(u/1254,1-v/1254);
   if(j&&i)idx.push(k-stride-1,k-1,k,k-stride-1,k,k-stride);
  }
 });
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(idx);geo.computeVertexNormals();
 const normal=geo.attributes.normal;
 for(let j=0;j<rows.length;j++)for(const [a,b] of [[0,stride-1],[n,width]]){
  const i=j*stride+a,k=j*stride+b;
  const v=new V().fromBufferAttribute(normal,i).add(new V().fromBufferAttribute(normal,k)).normalize();
  normal.setXYZ(i,v.x,v.y,v.z);normal.setXYZ(k,v.x,v.y,v.z);
 }
 return solid(parent,geo,mat);
}
const slices=(start,end,n)=>Array.from({length:n+1},(_,i)=>mix(start,end,i/n));

// The project portrait is already a tight frontal projection. Keep its
// eyes, nose, beard and mouth in registration on the modelled face.
function headModel(parent,portrait,waves){
 const head=add(parent,new T.Group(),0,.566,.104);
 const face=finish(0xfff7ee,{map:portrait,roughness:.83,side:T.DoubleSide});
 const lid={value:0};
 face.onBeforeCompile=s=>{
  s.uniforms.blink=lid;
  s.fragmentShader='uniform float blink;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 uvFace=vMapUv;
    float dx=(abs(uvFace.x-.5)-.18)/.105;
    float dy=(uvFace.y-.701)/.053;
    float region=1.-smoothstep(.62,1.29,dx*dx+dy*dy);
    vec3 c=texture2D(map,uvFace).rgb;
    vec3 closed=texture2D(map,vec2(uvFace.x,.754+dy*.012)).rgb;
    closed*=1.-.66*exp(-pow(abs(dy+.18-.25*dx*dx)*7.,2.));
    diffuseColor.rgb*=mix(c,closed,region*blink);`);
 };
 const outline=[[0,.022,.065,.087],[.009,.043,.032,.093],[.027,.061,-.011,.094],
  [.047,.072,-.05,.096],[.069,.08,-.074,.099],[.105,.086,-.09,.095],
  [.141,.086,-.094,.093],[.17,.083,-.087,.09],[.2,.072,-.07,.081],
  [.223,.046,-.046,.059],[.239,.004,-.011,.013]];
 surface(head,face,slices(0,.239,94),64,(h,x,z,front)=>{
  const [,w,back,fore]=section(outline,h);
  const q=x*w;
  const g=(u,v)=>Math.exp(-u*u-v*v);
  const nose=.024*g(q/.016,(h-.09)/.023)+.012*g(q/.011,(h-.118)/.032);
  const cheek=.008*g((abs(q)-.048)/.03,(h-.098)/.024);
  const eyes=.009*g((abs(q)-.033)/.021,(h-.131)/.013);
  const lips=.007*g(q/.031,(h-.057)/.012);
  const y=mix(back,fore,(z+1)*.5)+(front?nose+cheek-eyes+lips:0);
  const u=front?.5-q/.188:.03;
  return [q,h,y,1254*u,1254*sat(1-h/.187)];
 });
 for(const s of [-1,1]){
  const ear=solid(head,new T.SphereGeometry(1,20,14),finish(0xb97657),s*.085,.105,-.004);
  ear.scale.set(.014,.031,.019);
 }
 const hair=add(head,new T.Group());
 // Soften the front edge where short roots meet the forehead.
 const roots=[];
 for(let i=0;i<96;i++){
  const a=pi+(i-48)*.0156;
  const path=[];
  for(let j=0;j<7;j++){
   const t=.67+j*.06;
   const p=point(t,a+.04*sin(t*6+i*.27),.001);
   p[1]-=.002*sin(i*7)*j/6;
   path.push(p);
  }
  roots.push(pipe(path,.00057,6));
 }
 batch(hair,finish(0x201713,{roughness:.9}),roots);
 const locks=finish(0xfaf4e9,{map:waves,side:T.DoubleSide,roughness:.83});
 // Hair grows from the crown, clearing the forehead and wrapping both
 // temples. Rear curls change depth independently of the head beneath.
 function point(t,a,layer=0){
  const x=sin(a),z=-cos(a);
  const back=smooth((.78-z)/.51);
  const length=.048+.045*x*x+.0018*sin(21*a-.4)+.002*cos(a*6)+.003*sin(a*3)+.231*back+.012*sin(8*a+.4)*back+.01*sin(a*3)*back;
  const down=t*length,lower=smooth((down-.111)/.163);
  const crown=sqrt(Math.max(.0005,1-Math.max(0,1-down/.141)**2));
  const wave=(.004*sin(11*a+38*down)+.0065*sin(7*a-26*down)+.004*sin(20*a+56*down))*(.24+.76*lower);
  const width=.108+.018*lower+wave+layer;
  const dx=width*x*crown+.013*lower*sin(55*down+3*a)+.007*lower*sin(104*down+8*a);
  const dz=(.123+wave+layer)*z*crown-.007-lower*.01;
  const curl=lower*Math.pow(t,5);
  return [dx+.004*curl*sin(43*a),.261-down+.007*curl*sin(24*a),dz-.012*curl];
 }
 surface(hair,locks,slices(1,.0001,84),80,(t,x,z,f,a)=>{
  const p=point(t,a);
  const v=sat((.261-p[1])/.324);
  const width=mix(.117,.35,smooth(v*4.8))-.138*smooth((v-.78)/.2);
  return [...p,1254*(.5+x*width),1254*(.065+v*.85)];
 });
 const glints=[],strands=[];
 for(let i=0;i<212;i++){
  const a=i*2.39996,z=-cos(a);
  if(z>.72)continue;
  const path=[];
  for(let j=0;j<14;j++){
   const t=.12+j*(.88+.039*sin(4*i))/13;
   const angle=a+.057*sin(t*9+i)+.023*sin(19*t+i);
   const p=point(t,angle,.002+sin(i*3.5)*.003);
   p[1]+=.005*cos(i)*t;
   path.push(p);
  }
  (i%5?strands:glints).push(pipe(path,.00035+.00016*(i%5),14));
 }
 batch(hair,finish(0x2b211b,{roughness:.83}),strands);
 batch(hair,finish(0x3b2b21,{roughness:.54}),glints);
 return {head,hair,lid};
}
function shirt(parent,cloth){
 // y above hip, radii, forward drift, image row and half-width.
 const outline=[
 [-.037,.207,.159,.002,593,117],[-.031,.21,.161,.002,589,117],[-.024,.208,.159,.003,584,116],
 [.044,.193,.147,.014,538,111],[.127,.182,.127,.032,475,105],[.208,.177,.125,.043,417,103],
 [.31,.181,.134,.052,350,108],[.4,.199,.135,.066,290,120],[.459,.217,.126,.076,249,125],
 [.49,.191,.112,.086,234,121],[.519,.134,.099,.092,215,81],[.552,.078,.079,.098,200,41],
 [.557,.076,.076,.098,196,40],[.56,.061,.061,.098,194,36]];
 surface(parent,cloth,slices(-.037,.56,90),48,(y,x,z,front,a)=>{
  const [,rx,rz,c,v,w]=section(outline,y);
  const crease=.005*sin(13*a+6*y)+.0025*sin(19*a+9*y)+
   .006*Math.sin(77*y+3*x+sin(8*x))*Math.exp(-(((y-.11)/.089)**2));
  const drop=front?smooth((y-.46)/.1)*(1-x*x)*.039:0;
  const hem=smooth((.11-y)/.13);
  const shape=t=>mix(t,Math.sign(t)*Math.pow(abs(t),.76),hem);
  return [(rx+.009-.015*hem+crease)*shape(x),y-drop+.005*sin(5*a)*smooth((.07-y)/.1),c+shape(z)*(rz+crease),front?932-w*x:315+w*x,front?Math.max(231,v+drop*650+2):v];
 });
 const collar=new T.TorusGeometry(.076,.005,8,56).rotateX(pi/2);
 const p=collar.attributes.position;
 for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)-Math.max(0,p.getZ(i))*.47);
 solid(parent,collar,finish(0xc7d1b8),0,.555,.098);
}

function trainer(parent,side){
 const foot=add(parent,new T.Group());
 const leather=finish(0xf7f2df),rubber=finish(0xc9bfa6),laces=finish(0xfffcf2);
 const sole=[[-.092,.002,.001,.028],[-.083,.04,.021,.028],[-.055,.054,.024,.028],[.04,.056,.021,.025],[.13,.065,.021,.024],[.18,.061,.02,.03],[.21,.043,.018,.036],[.222,.002,.002,.04]];
 const upper=[[-.09,.001,.001,.069],[-.078,.045,.045,.078],[-.045,.052,.058,.085],[.015,.055,.061,.088],[.07,.055,.047,.074],[.118,.06,.033,.062],[.18,.057,.024,.061],[.205,.04,.017,.057],[.215,.001,.001,.053]];
 for(const [mat,outline] of [[rubber,sole],[leather,upper]]){
  surface(foot,mat,slices(outline[0][0],outline.at(-1)[0],36),20,(z,x,y)=>{
   const [,w,h,cy]=section(outline,z);
   return [x*w,cy-y*h-.096,z,0,0];
  });
 }
 const cords=[];
 for(let i=0;i<6;i++){
  const z=.035+.015*i,h=.05-.009*i;
  cords.push(pipe([[-.036,h-.01,z],[0,h,z+.004],[.036,h-.01,z+.01]],.003,6));
 }
 batch(foot,laces,cords);
 solid(foot,new T.BoxGeometry(.046,.037,.009),finish(0xdad1bd),0,-.007,-.083);
 return foot;
}

// Continuous trouser mesh with weights across the knee, avoiding a joint gap.
function trousers(parent,sign,cloth){
 const rows=[[0,.056,.07,1160,27,216,388],[.014,.059,.076,1153,29,216,388],
 [.075,.066,.076,1110,36,217,392],[.19,.062,.078,1032,35,220,395],
 [.299,.065,.082,955,36,224,392],[.382,.067,.084,897,36,230,387],
 [.437,.072,.085,858,38,233,383],[.54,.082,.097,788,42,238,379],
 [.69,.096,.119,690,50,245,377],[.787,.101,.128,636,52,245,377],
 [.858,.092,.119,598,51,247,376],[.88,.086,.113,596,48,248,375]];
 const shell=surface(parent,cloth,slices(0,.865,68),32,(y,x,z,front,a)=>{
  const [,w,d,v,sw,l,r]=section(rows,y);
  const wrinkle=(.005*sin(93*y+sin(3*a)*3)+.003*sin(143*y-2*a))*(.3+.7*(Math.exp(-(((y-.42)/.085)**2))+Math.exp(-(((y-.08)/.08)**2))));
  const crease=.0023*sin(a*8+y*7)+wrinkle;
  const u=front?(sign<0?mix(1008,1018,smooth((v-800)/300)):mix(863,836,smooth((v-690)/320)))-x*sw*.72:(sign>0?r:l)+x*sw*.89;
  const hip=smooth((y-.68)/.132);
  const ease=.013*smooth((.65-y)/.32);
  return [(w+ease+crease)*x*(1-.145*hip)-sign*.012*hip,y+.006*sin(4*a)*smooth((.065-y)/.06),(d+ease+crease)*z*(1-.27*hip)-.012+.013*hip,u,front?Math.min(v,1128):Math.max(v,609)];
 });
 const g=shell.geometry,p=g.attributes.position;
 parent.remove(shell);
 const ids=[],weights=[];
 for(let i=0;i<p.count;i++){
  const k=smooth((p.getY(i)-.34)/.16);
  const fixed=smooth((p.getY(i)-.59)/.176);
  ids.push(0,1,2,0);weights.push(k-fixed,1-k,fixed,0);
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
 const mesh=add(parent,new T.SkinnedMesh(g,cloth));
 const thigh=add(mesh,new T.Bone(),0,.85),shin=add(thigh,new T.Bone(),0,-.425);
 mesh.bind(new T.Skeleton([thigh,shin,add(mesh,new T.Bone())]));mesh.castShadow=mesh.receiveShadow=true;
 mesh.frustumCulled=false;
 const shoe=trainer(parent,sign);
 return (x,y,z,ankle,roll)=>{
  const h=y-ankle,angle=Math.acos(sat(Math.hypot(h,z)/.85));
  const theta=Math.atan2(z,h)+angle;
  mesh.position.set(x,y-.85,0);thigh.rotation.x=-theta;shin.rotation.x=angle*2;
  shoe.position.set(x,ankle,z);shoe.rotation.set(roll,.048*sign,0);
 };
}

function arm(parent,sign,cloth,skin,skinMap){
 const bicep=add(parent,new T.Group()),fore=add(parent,new T.Group());
 // Local Y runs from distal joint to proximal joint.
 surface(bicep,cloth,slices(.068,.378,43),28,(y,x,z,front,a)=>{
  const [,radius,u,v,w]=section([[.068,.076,162,371,26],[.079,.078,162,364,24],
   [.19,.079,169,318,18],[.255,.079,177,289,12],[.308,.075,185,273,9],
   [.345,.059,191,255,5],[.378,.002,197,249,3]],y);
  const r=radius+.003+.003*sin(7*a+8*y);
  return [x*r-sign*.014*smooth((y-.19)/.15),y,z*r,(front?617:0)+(sign>0?630-u:u)+x*w,v+sign*x*6];
 });
 surface(bicep,skinMap,slices(-.026,.148,18),20,(y,x,z)=>{
  const r=.049+.008*sin((y+.02)*17);
  return [x*r,y,z*r,140+185*y+x*16,446-y*315];
 });
 solid(bicep,new T.SphereGeometry(.05,22,15),skin);
 const armRows=[[-.01,.032,84,584],[.05,.036,94,553],[.12,.042,110,519],
  [.205,.052,123,478],[.265,.049,138,453],[.31,.038,145,436]];
 surface(fore,skinMap,slices(-.01,.31,34),22,(y,x,z)=>{
  const [,r,u,v]=section(armRows,y);
  return [x*r,y,z*r,u+x*r*320,v+x*5];
 });
 const grip=add(parent,new T.Group(),sign*.187,1.097,.644);
 const parts=[sphere(0,.023,-.034,.043,.029,.057)];
 for(let j=0;j<4;j++){
  const x=sign*(j-1.5)*.019;
  parts.push(pipe([[x,.029,-.036],[x,.032,.007],[x,.014,.034],[x,-.014,.03],[x,-.027,.011]],.0104,12));
 }
 parts.push(pipe([[-sign*.025,.012,-.052],[-sign*.046,-.016,-.021],[-sign*.037,-.031,.001]],.014));
 batch(grip,skin,parts);
 const wrist=new V(sign*.19,1.112,.567),elbow=new V(),dir=new V(),pole=new V(),up=new V(0,1,0);
 function aim(mesh,from,to,rest){
  dir.subVectors(to,from);
  mesh.position.copy(from);mesh.scale.y=dir.length()/rest;
  mesh.quaternion.setFromUnitVectors(up,dir.normalize());
 }
 return shoulder=>{
  dir.subVectors(wrist,shoulder);
  const length=dir.length();dir.normalize();
  pole.set(sign*.26,-1,-.18);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
  const reach=(.31**2-.29**2+length**2)/(2*length);
  elbow.copy(shoulder).addScaledVector(dir,reach).addScaledVector(pole,sqrt(Math.max(.00001,.31**2-reach**2)));
  aim(bicep,elbow,shoulder,.31);aim(fore,wrist,elbow,.29);
 };
}

export async function summerPlayer(){
 const loader=new T.TextureLoader();
 const [outfit,portrait,waves]=await Promise.all(['cotton.webp','assets/mo-face.png','waves.webp'].map(n=>loader.loadAsync('./'+n)));
 for(const tex of [outfit,portrait,waves]){tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;}
 outfit.repeat.y=1254/1064; // clothing atlas omits the first 190 rows
 const root=new T.Group(),body=add(root,new T.Group());
 const cloth=finish(0xe9dece,{map:outfit,side:T.DoubleSide,roughness:.97});
 const skin=finish(0xb87856,{roughness:.71});
 cloth.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  float spill=smoothstep(.025,.12,min(diffuseColor.b,diffuseColor.g)-diffuseColor.r);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.113,.052),spill);`);
 };
 const sage=cloth.clone();sage.color.set(0xd1dac4);sage.onBeforeCompile=cloth.onBeforeCompile;
 shirt(body,sage);
 const neck=finish(0xc78864,{vertexColors:true});
 const neckMesh=surface(body,neck,slices(.46,.647,24),32,(y,x,z)=>{
  const width=.061+.017*(1-smooth((y-.468)/.053));
  return [x*width,y,.099+z*(width+.003),0,0];
 });
 const shade=[],pos=neckMesh.geometry.attributes.position;
 for(let i=0;i<pos.count;i++){
  const light=.95-.56*smooth((pos.getY(i)-.525)/.065);
  shade.push(light,light,light);
 }
 neckMesh.geometry.setAttribute('color',new T.Float32BufferAttribute(shade,3));
 const {head,hair,lid}=headModel(body,portrait,waves);
 const feet=new T.Vector4();
 const sides=[-1,1],legs=sides.map(s=>trousers(root,s,cloth)),arms=sides.map(s=>arm(root,s,sage,skin,cloth));
 const shoulder=new V();
 let weight=0,lean=0;
 function animate(distance,speed,time,reduced,dt=0,turn=0){
  weight+=((reduced?0:sat(speed*2.3))-weight)*(1-Math.exp(-dt*14));
  lean+=((reduced?0:turn)-lean)*(1-Math.exp(-dt*6));
  const phase=distance/1.26,angle=phase*pi*2;
  const blinkTime=(time+.09*sin(time*1.18))%4.92;
  lid.value=reduced?0:1-smooth(abs(blinkTime-3.31)/.115);
  const step=sin(angle)*weight,twist=cos(angle)*weight;
  const rise=.938-weight*(.031+.028*cos(2*angle));
  const sway=step*.021;
  body.position.set(sway,rise,.005);
  body.rotation.set(.052+weight*.051+(reduced?0:.006*sin(time*2.45)),twist*.071+lean*.032,-step*.026-lean*.044);
  const look=reduced?0:.026*sin(time*.91);
  head.rotation.set(-.024+.012*step+look*.41,lean*.158-twist*.045+look,.013*step);
  hair.rotation.set(.078+.067*weight+.022*twist,-lean*.036,.022*step-.03*lean);
  body.updateMatrix();
  sides.forEach((s,i)=>{
   const t=T.MathUtils.euclideanModulo(phase+i*.5,1);
   const u=sat((t-.5)*2),swing=sin(pi*u);
   const z=weight*.315*(t<.5?1-4*t:smooth(u)*2-1);
   const roll=weight*(swing*.55*(1-u)-.13*Math.max(0,cos(2*pi*t)));
   const lift=.091+weight*(.112*swing*swing+.008*abs(cos(angle)));
   feet.setComponent(i*2,z);feet.setComponent(i*2+1,swing*swing*weight);
   legs[i](s*.095+sway,rise,z,lift,roll);
   arms[i](shoulder.set(s*.188,.44,.071).applyMatrix4(body.matrix));
  });
 }
 animate(0,0,0,false);
 return {root,animate,feet,firstPerson:hidden=>{root.visible=!hidden;},source:'summer-tailored',revision:1};
}

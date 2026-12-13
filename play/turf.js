import * as THREE from 'three';

// World metres, +Z forward. Red records each harvested cell once, green
// stores the rolling tyre imprint, blue and alpha describe the lay of the cut.
function createSwath({minX,maxX,minZ,maxZ},reduced) {
  const width=maxX-minX, depth=maxZ-minZ;
  const cols=Math.ceil(width*54),rows=Math.ceil(depth*54);
  const dx=width/cols,dz=depth/rows;
  const texels=new Uint8Array(cols*rows*4);
  const texture=new THREE.DataTexture(texels,cols,rows,THREE.RGBAFormat);
  texture.minFilter=texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  // The persistent cut map keeps its original save format. A separate, short
  // lived channel records newly exposed tips as they settle into the stripe.
  const tips=new Uint8Array(cols*rows), active=new Uint32Array(tips.length);
  const fresh=new THREE.DataTexture(tips,cols,rows,THREE.RedFormat);
  fresh.minFilter=fresh.magFilter=THREE.LinearFilter;
  fresh.needsUpdate=true;
  // Keep the r1 byte for each cell beside its RGBA texel. Cell direction
  // never changes once cut, even when the wheels cross it again.
  const mask=new Uint8Array(cols*rows);
  let total=0,last=null,live=0,clock=0;
  // Use the existing mask allocation for a small subimage upload. Three
  // r170's copyTextureToTexture queries GL state on every call, stalling
  // some drivers. Other versions retain the ordinary DataTexture path.
  const region=new THREE.Box2();
  function sync(renderer){
    if(region.isEmpty())return;
    const web=THREE.REVISION==='170'&&renderer.isWebGLRenderer;
    const props=web&&renderer.properties.get(texture);
    if(props?.__webglTexture&&props.__version===texture.version){
      const gl=renderer.getContext(),state=renderer.state;
      const {min,max}=region;
      state.activeTexture();
      state.bindTexture(gl.TEXTURE_2D,props.__webglTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.pixelStorei(gl.UNPACK_ROW_LENGTH,cols);
      gl.texSubImage2D(gl.TEXTURE_2D,0,min.x,min.y,max.x-min.x,max.y-min.y,
        gl.RGBA,gl.UNSIGNED_BYTE,texels,4*(min.y*cols+min.x));
      gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
      state.unbindTexture();
    }else texture.needsUpdate=true;
    region.makeEmpty();
  }
  function settle(dt){
    if(!live)return;
    clock+=dt*255/1.25;
    const decay=Math.floor(clock);
    if(!decay)return;
    clock-=decay;
    let count=0;
    for(let j=0;j<live;j++){
      const cell=active[j];
      tips[cell]=Math.max(0,tips[cell]-decay);
      if(tips[cell])active[count++]=cell;
    }
    live=count;
    fresh.needsUpdate=true;
  }
  function clearTips(){
    live=clock=0;
    tips.fill(0);fresh.needsUpdate=true;
  }

  // Capsule signed distance from the swept path. Stamping a segment keeps
  // coverage continuous even on frames delayed by loading or shader compilation.
  function sweep(x,z,ex,ez,radius,track,sideX,sideZ) {
    const x0=Math.max(0,Math.floor((Math.min(x,ex)-radius-minX)/dx));
    const x1=Math.min(cols-1,Math.floor((Math.max(x,ex)+radius-minX)/dx));
    const z0=Math.max(0,Math.floor((Math.min(z,ez)-radius-minZ)/dz));
    const z1=Math.min(rows-1,Math.floor((Math.max(z,ez)+radius-minZ)/dz));
    const bx=Math.round(127.5*(1+sideX)),bz=Math.round(127.5*(1+sideZ));
    const bearing=track?0:128|((Math.round(Math.atan2(bx-127.5,bz-127.5)*8/Math.PI)&15)<<3);
    const a=ex-x,b=ez-z,inv=1/Math.max(1e-12,a*a+b*b);
    let changed=false;
    for(let row=z0;row<=z1;row++) {
      const pz=minZ+(row+.5)*dz-z;
      for(let col=x0;col<=x1;col++) {
        const i=(row*cols+col)*4;
        if(!track&&texels[i])continue;
        const px=minX+(col+.5)*dx-x;
        const t=Math.min(1,Math.max(0,(a*px+b*pz)*inv));
        const qx=px-a*t,qz=pz-b*t,d2=qx*qx+qz*qz;
        if(d2>radius*radius)continue;
        if(track) {
          const w=Math.min(1,2.1*(1-d2/(radius*radius)));
          const strength=Math.round(w*255);
          if(strength<=texels[i+1])continue;
          texels[i+1]=strength;
          mask[i/4]=(mask[i/4]&248)|Math.round(strength/255*7);
        } else {
          texels[i]=255;
          texels[i+2]=bx;
          texels[i+3]=bz;
          mask[i/4]=bearing|(mask[i/4]&7);
          if(!reduced){
            const cell=i/4;
            tips[cell]=255;active[live++]=cell;
          }
          total++;
        }
        changed=true;
      }
    }
    if(changed){
      region.min.x=Math.min(region.min.x,x0);
      region.min.y=Math.min(region.min.y,z0);
      region.max.x=Math.max(region.max.x,x1+1);
      region.max.y=Math.max(region.max.y,z1+1);
    }
  }
  function advance({x,z,angle,blade=true}) {
    const sx=Math.sin(angle),sz=Math.cos(angle);
    const here={x:x+1.05*sx,z:z+1.05*sz,sx,sz};
    const prev=last;
    last=here;
    if(!prev)return 0;
    const change=Math.hypot(here.x-prev.x,here.z-prev.z);
    if(change<1e-6&&Math.abs(sx-prev.sx)+Math.abs(sz-prev.sz)<1e-6)return 0;
    const before=total;
    if(blade)sweep(prev.x,prev.z,here.x,here.z,.44,false,sx,sz);
    for(const i of [-.39,.39])for(const j of [-.28,.28]){
      sweep(prev.x+i*prev.sz+j*prev.sx,prev.z-i*prev.sx+j*prev.sz,
            here.x+i*sz+j*sx,here.z-i*sx+j*sz,.071,true,0,0);
    }
    if(!reduced&&total!==before)fresh.needsUpdate=true;
    return (total-before)*dx*dz;
  }
  // One byte per cell in storage. Resolution remains constant when a phone
  // rotates or browser quality changes. Do not overwrite a valid field on error.
  const version='r1:'+cols+'x'+rows+':';
  function save(){
    if(mask.toBase64)return version+mask.toBase64();
    let bytes='';
    for(let k=0;k<mask.length;k+=8192)bytes+=String.fromCharCode(...mask.subarray(k,k+8192));
    return version+btoa(bytes);
  }
  function restore(encoded){
    if(typeof encoded!=='string'||!encoded.startsWith(version)||encoded.length!==version.length+4*Math.ceil(cols*rows/3))return false;
    let bytes;
    try {bytes=atob(encoded.slice(version.length))}catch{return false}
    if(bytes.length!==cols*rows)return false;
    total=0; last=null;clearTips();
    for(let k=0;k<bytes.length;k++){
      const i=k*4,v=bytes.charCodeAt(k),angle=(v>>3&15)*Math.PI/8;
      mask[k]=v&128?v:v&7;
      texels[i]=v&128?255:0;
      texels[i+1]=Math.round((v&7)*255/7);
      texels[i+2]=v&128?Math.round(127.5*(1+Math.sin(angle))):0;
      texels[i+3]=v&128?Math.round(127.5*(1+Math.cos(angle))):0;
      total+=v>>7;
    }
    texture.needsUpdate=true;
    return true;
  }
  // Positive world X projects to the left. Upload only the newly
  // mown columns. Preserve existing user stripes and tyre imprints.
  function finishColumns(start,end){
    const left=cols-end,right=cols-start;
    if(left>=right)return;
    for(let col=left;col<right;col++){
      const forward=Math.floor(col*dx/.88)%2;
      for(let cell=col;cell<mask.length;cell+=cols){
        const i=4*cell;
        if(texels[i])continue;
        texels[i]=255;
        texels[i+2]=128;
        texels[i+3]=forward?255:0;
        mask[cell]=(forward?128:192)|(mask[cell]&7);
        total++;
      }
    }
    region.min.x=Math.min(region.min.x,left);region.min.y=0;
    region.max.x=Math.max(region.max.x,right);region.max.y=rows;
  }
  function finish(){
    clearTips();
    for(let i=0;i<texels.length;i+=4)if(!texels[i]){
      texels[i]=255;
      texels[i+2]=128;
      texels[i+3]=Math.floor((i/4%cols)*dx/.88)%2?255:0;
      mask[i/4]=(texels[i+3]?128:192)|(mask[i/4]&7);
    }
    total=cols*rows;
    texture.needsUpdate=true;
  }
  return {
    texture,fresh,sync,settle,advance,save,restore,finish,finishColumns,progress:()=>total/(cols*rows),
    reset(){total=0; last=null;clearTips(); mask.fill(0); texels.fill(0); texture.needsUpdate=true;}
  };
}

function random(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}

function blades(bounds,mobile) {
  const {minX,maxX,minZ,maxZ}=bounds;
  const sx=maxX-minX,sz=maxZ-minZ,rng=random(40831);
  const count=Math.min(mobile?40500:94000,Math.round(sx*sz*(mobile?1300:3100)));
  const g=new THREE.InstancedBufferGeometry();
  // Width, distance from root and roll. Each tuft has shared prevailing lay.
  g.setAttribute('position',new THREE.Float32BufferAttribute(mobile?
    [-1,0,0, 1,0,0, 0,1,1]:
    [-1,0,0, 1,0,0, -.73,.55,.3, .73,.55,.3, 0,1,1],3));
  g.setIndex(mobile?[0,1,2]:[0,1,2,2,1,3,2,3,4]);
  const roots=new Float32Array(count*4),form=new Float32Array(count*4);
  let x,z,lay,height;
  for(let i=0;i<count;i++) {
    if(i%3===0){
      x=minX+sx*rng(); z=minZ+sz*rng();
      lay=.74*Math.cos(z*3+x*1.5)+.46*Math.sin(6*x-z*8)+.8*(rng()-.5);
      height=.075+.029*rng()+.011*Math.sin(12*x-8*z)+.007*Math.cos(z*17+x*6);
    }
    const a=lay+(rng()-.5)*1.7;
    const h=height*(.55+.77*rng());
    const spread=.18+.55*rng();
    roots[i*4]=x+.021*(rng()-.5);
    roots[i*4+1]=z+.021*(rng()-.5);
    roots[i*4+2]=h;
    roots[i*4+3]=(.0024+.0026*rng())*(mobile?1.38:1);
    // Match the prevailing lean of the long rye in the Cycles garden.
    form[i*4]=-Math.cos(a)*spread;
    form[i*4+1]=Math.sin(a)*spread;
    form[i*4+2]=rng();
    form[i*4+3]=rng();
  }
  g.setAttribute('rootWidth',new THREE.InstancedBufferAttribute(roots,4));
  g.setAttribute('form',new THREE.InstancedBufferAttribute(form,4));
  g.instanceCount=count;
  return g;
}

const shared=`
uniform mat4 capture;
uniform float signOff;
uniform vec2 signature;
uniform vec4 rect, person, shoeRight, shoeLeft;
uniform vec2 loadSoles;
uniform sampler2D swath, freshTips;
varying vec4 vTint;
varying vec4 vCoord;
varying vec2 vClip;
vec2 localXZ(vec2 location) {
  vec2 p=location-person.xy;
  return vec2(dot(p,vec2(person.w,-person.z)),dot(p,person.zw));
}
vec2 soleDistance(vec2 local, vec4 shoe) {
  vec2 delta=local-shoe.xy;
  return vec2(dot(delta,vec2(shoe.w,-shoe.z)),dot(delta,shoe.zw))*vec2(11.8,5.5);
}
float contact(vec2 local) {
  vec2 wheel=(abs(vec2(local.x,local.y-1.05))-vec2(.39,.28))*vec2(10.8,7.3);
  vec2 foot=soleDistance(local,shoeRight);
  vec2 other=soleDistance(local,shoeLeft);
  vec3 d=vec3(dot(wheel,wheel),dot(foot,foot),dot(other,other));
  vec3 pressure=(1.-smoothstep(vec3(.44),vec3(1.65),d))*vec3(1.,loadSoles);
  return max(pressure.x,max(pressure.y,pressure.z));
}
`;
const vertexShader=`
#include <common>
#include <shadowmap_pars_vertex>
${shared}
#ifdef LEAF
attribute vec4 rootWidth,form;
uniform float time,travel;
#endif
void main() {
  vec3 world=position;
  vTint=vec4(1.);
  #ifdef LEAF
    vec2 xz=rootWidth.xy;
    vec2 lawnXZ=xz-rect.xy;
    vec4 mark=texture2D(swath,lawnXZ*rect.zw);
    vec2 margins=min(lawnXZ,1./rect.zw-lawnXZ);
    float edge=smoothstep(0.,.21,min(margins.x,margins.y));
    float cut=mark.r;
    vec2 local=localXZ(xz);
    float crush=contact(local);
    float t=position.y;
    // A front of wind travels across the lawn, strongest on the long blades.
    float phase=dot(xz,vec2(2.35,-1.05))-time*2.15+.6*sin(xz.y*3.1+time*.46);
    float gust=smoothstep(-.6,.93,sin(phase)+.38*sin(phase*1.7+xz.y*3.));
    float ripple=sin(phase*3.2+xz.x*1.7+form.w);
    vec2 lean=form.xy*.90+vec2(-1.,.41)*(.055*ripple+.26*gust)*(1.-.82*cut);
    // The deck approaches from local -Z. Leave the roots fixed, bow the tips
    // around the two leading wheels and let tyre imprints persist behind them.
    vec2 nose=local-vec2(0.,1.05);
    float bow=(1.-smoothstep(.35,.715,length(nose)))*smoothstep(.05,.37,nose.y);
    bow*=travel*(1.-cut);
    lean+=bow*(person.zw*.54+vec2(person.w,-person.z)*nose.x*1.65);
    vec2 lay=mark.ba*2.-cut;
    float recent=texture2D(freshTips,lawnXZ*rect.zw).r;
    float h=mix(rootWidth.z,.022+form.z*.016+.012*recent,cut);
    float squeeze=(1.-.42*mark.g)*(1.-.955*crush)*(1.-.32*bow-.085*gust*(1.-cut));
    vec2 offset=h*(.31*t+.69*position.z)*lean;
    offset+=t*t*(lay*(.008+.02*mark.g)+person.zw*.036*crush);
    // Keep a sliver of leaf turned to the camera as the wind bends the tip.
    vec2 right=vec2(viewMatrix[0].x,viewMatrix[2].x);
    vec2 halfWidth=rootWidth.w*mix(.71,1.,cut)*(right+form.xy*.35);
    world=vec3(xz.x,t*h*squeeze*edge,xz.y);
    world.xz+=(halfWidth*position.x+offset)*edge;
    float light=(.46+.76*t+.13*position.x)*(.62+.77*form.w);
    vTint.rgb=vec3(.87+.235*form.z,1.,.93+.16*form.w)*light;
    vTint.rgb*=1.+t*(.23*gust+.042*ripple-.088)*(1.-cut);
    vTint.a=.35+.65*t;
    vCoord=vec4(xz,cut,mark.g);
    vClip=lay;
  #else
    vCoord=vec4(world.xz,0.,0.);
    vClip=vec2(0.);
  #endif
  vec4 worldPosition=vec4(world,1.);
  vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
  gl_Position=projectionMatrix*viewMatrix*worldPosition;
  #include <shadowmap_vertex>
}
`;
const fragmentShader=`
#include <common>
#include <packing>
#include <shadowmap_pars_fragment>
uniform bool receiveShadow;
#include <shadowmask_pars_fragment>
uniform sampler2D bake;
${shared}
void main(){
  vec2 uv=(vCoord.xy-rect.xy)*rect.zw;
  vec4 projected=capture*vec4(vCoord.x,0.,vCoord.y,1.);
  vec2 garden=projected.xy/projected.w*.5+.5;
  vec3 base=texture2D(bake,garden).rgb;
  #ifdef LEAF
    vec2 marks=vCoord.zw;
    vec2 lay=vClip;
    // A leaf covers multiple pixel rows. Root sampling avoids smearing and
    // maintains the shadow of the house as the tips shift in the wind.
    vec3 broad=textureLod(bake,garden,1.85).rgb;
    base=mix(base,broad,.49);
  #else
    vec2 inset=min(uv,1.-uv)/rect.zw;
    float border=min(inset.x,inset.y);
    float fringe=.025*sin(vCoord.x*65.+vCoord.y*32.);
    vec4 m=texture2D(swath,uv)*smoothstep(-.02,.17,border+fringe);
    vec2 marks=m.rg;
    vec2 lay=m.ba*2.-m.r;
  #endif
  float cut=marks.x;
  #ifndef LEAF
    cut+=cut*(1.-cut)*clamp((base.g-.125)*3.,-1.,1.);
  #endif
  // The roller brushes each strip in the direction of travel. Thin, bright
  // tips alternate with darker lengths when viewed against the lay.
  vec2 toEye=normalize(cameraPosition.xz-vCoord.xy);
  float grain=-.21*dot(lay,toEye);
  float straw=sin(dot(vCoord.xy,vec2(-lay.y,lay.x))*102.+5.*base.g);
  vec3 cropped=base*vec3(2.18,1.80,1.31)+vec3(.067,.076,.015);
  float recent=texture2D(freshTips,uv).r;
  cropped+=vec3(.057,.055,.010)*smoothstep(0.,1.,recent);
  vec3 lit=mix(base,cropped*(1.+grain+.038*straw),cut)*(1.-.44*marks.y);
  // Roll the cut grass into Mo's initials at the end of a pass.
  if(signOff>0.) {
    vec2 pos=vCoord.xy-signature;
    vec2 q=vec2(dot(pos,vec2(-.845,.535)),dot(pos,vec2(.535,.845))*.58);
    vec2 m=vec2(abs(q.x+.58), q.y);
    float upright=length(vec2(m.x-.44,m.y-clamp(m.y,-.60,.60)));
    vec2 diagonal=vec2(.44,.65);
    vec2 p0=m+vec2(0.,.05);
    float notch=length(p0-diagonal*clamp(dot(p0,diagonal)/dot(diagonal,diagonal),0.,1.));
    float o=abs(length((q-vec2(.62,0.))*vec2(1.18,.92))-.55);
    float stroke=1.-smoothstep(.066,.092,min(o,min(upright,notch)));
    float reveal=smoothstep(-.18,.18,signOff*2.9-1.45-q.x);
    lit=mix(lit,lit*1.65+vec3(.23,.26,.093),stroke*reveal);
  }
  vec2 p=localXZ(vCoord.xy);
  vec2 deck=(p-vec2(0.,.96))*vec2(2.05,1.6);
  // The low skirt screens the sky more than the higher rear handle.
  float ao=1.-.945*(1.-smoothstep(.24,1.60,dot(deck,deck)));
  ao*=1.-.56*contact(p);
  vec2 personAO=(p-vec2(0.,.025))*vec2(2.9,2.1);
  ao*=1.-.45*(1.-smoothstep(.06,1.2,dot(personAO,personAO)));
  ao*=1.-.28*(1.-smoothstep(.1,1.,length(vec2(abs(p.x)-.38,p.y-1.05)*vec2(5.,1.9))));
  // Ground the tyres and shoes. Further along the ground, bounce light
  // fills the shadows under the canopy and breaks up thin handle streaks.
  vec2 away=p-vec2(0.,.57);
  float fill=smoothstep(.53,4.1,dot(away,away));
  float shade=mix(getShadowMask(),1.,.055+.84*fill);
  vec3 filtered=mix(vec3(.21,.268,.395),vec3(1.),shade);
  // Recover the grazing light lost to filtering the Cycles plate across each blade.
  float sunlit=smoothstep(.02,.24,base.g);
  float tips=1.+sunlit*(1.-cut)*(.04+.38*vTint.a);
  // Keep the interactive blades and the underlying lawn at the same exposure.
  vec3 meadow=mix(vec3(2.07,1.82,.82),vec3(1.15,1.10,.78),smoothstep(.05,.207,base.g));
  #ifndef LEAF
    meadow=mix(vec3(1.43,1.35,1.),meadow,smoothstep(-.38,.11,border));
  #endif
  // Preserve the low tips in deep canopy shade.
  float bounce=smoothstep(.008,.083,base.g);
  #ifdef LEAF
    meadow*=1.-.052*bounce;
  #else
    // The turf under the long blades has narrow sunlit gaps.
    meadow*=mix(1.,.62+.55*base.g,bounce);
  #endif
  lit*=mix(meadow,vec3(1.),cut);
  gl_FragColor=vec4(lit*vTint.rgb*filtered*ao*tips,1.);
  #include <colorspace_fragment>
}
`;

// Short-lived pieces tumble under gravity and settle on the cut surface.
function scatter(group,mobile) {
  const count=mobile?224:384,rnd=random(57143);
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute([
    -.5,0,-.5, .5,0,-.5, -.36,.12,.15, .36,.12,.15, 0,.08,.5
  ],3));
  g.setIndex([0,1,2,2,1,3,2,3,4]);
  g.computeVertexNormals();
  const mat=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});
  const mesh=new THREE.InstancedMesh(g,mat,count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled=false; mesh.count=0;
  mesh.receiveShadow=true; mesh.name='Cut rye';
  const bits=Array.from({length:count},(_,i)=>{
    mesh.setColorAt(i,new THREE.Color().setHSL(.16+.093*rnd(),.53+.3*rnd(),.2+.37*rnd(),THREE.SRGBColorSpace));
    return {};
  });
  const dummy=new THREE.Object3D();
  let serial=0,remainder=0;
  group.add(mesh);
  return {
    reset(){serial=mesh.count=remainder=0;},
    update(dt,m,area){
      const sx=Math.sin(m.angle),sz=Math.cos(m.angle);
      // Only the area of newly clipped cells feeds the discharge. Limit the
      // first footprint to a small puff even when the first update is late.
      remainder+=Math.min(.054,area)*(mobile?290:440);
      while(remainder>=1) {
        remainder--;
        const b=bits[serial++%count],side=rnd()>.5?1:-1;
        const rx=side*(.245+.145*rnd()),vz=-.42-1.05*rnd(),vx=side*(.32+.94*rnd());
        b.x=m.x+rx*sz+.805*sx;
        b.z=m.z-rx*sx+.805*sz;
        b.y=.077;
        b.vx=vx*sz+vz*sx;
        b.vz=-vx*sx+vz*sz;
        b.vy=.44+1.43*rnd();
        b.size=.018+.034*rnd();
        b.rot=6.28*rnd(); b.spin=(rnd()-.5)*30;
        b.land=.018+.013*rnd(); b.still=false;
        mesh.count=Math.min(count,serial);
      }
      let dirty=false;
      for(let i=0;i<mesh.count;i++) {
        const b=bits[i];
        if(b.still)continue;
        const t=Math.min(dt,.066);
        const drag=1-Math.exp(-2.7*t);
        b.x+=.18*t+(b.vx-.18)*drag/2.7;
        b.z+=-.07*t+(b.vz+.07)*drag/2.7;
        b.vx+=(.18-b.vx)*drag; b.vz+=(-.07-b.vz)*drag;
        b.y+=t*(b.vy-4.905*t); b.vy-=9.81*t;
        b.rot+=b.spin*t;
        if(b.y<=b.land){b.y=b.land;b.still=true;}
        dummy.position.set(b.x,b.y,b.z);
        dummy.rotation.set(b.still?0:b.rot*1.4,b.rot,0);
        dummy.scale.set(.0065,b.size,b.size);
        dummy.updateMatrix();
        mesh.setMatrixAt(i,dummy.matrix);
        dirty=true;
      }
      if(dirty)mesh.instanceMatrix.needsUpdate=true;
    }
  };
}

function orient(out,sole) {
  out.set(sole.x,sole.y,Math.sin(sole.w),Math.cos(sole.w));
}

export function createTurf({bounds,texture,matrix,mobile=false,reduced=false}) {
  const {minX,maxX,minZ,maxZ}=bounds;
  const width=maxX-minX,depth=maxZ-minZ;
  const group=new THREE.Group();
  group.name='Rye and tyre trails';
  const path=createSwath(bounds,reduced);
  const uniforms={signature:{value:new THREE.Vector2(.55,1.25)},signOff:{value:0},
    bake:{value:texture},capture:{value:matrix},swath:{value:path.texture},freshTips:{value:path.fresh},
    rect:{value:new THREE.Vector4(minX,minZ,1/width,1/depth)},
    time:{value:0},travel:{value:0},person:{value:new THREE.Vector4(-30,-30,0,1)},
    shoeRight:{value:new THREE.Vector4()},shoeLeft:{value:new THREE.Vector4()},
    loadSoles:{value:new THREE.Vector2()}
  };
  const soil=new THREE.PlaneGeometry(width+3.6,depth+3.6).rotateX(-Math.PI/2).translate((minX+maxX)*.5,0,(minZ+maxZ)*.5);
  for(const leaf of [false,true]){
    const mat=new THREE.ShaderMaterial({
      defines:leaf?{LEAF:1}:{},
      uniforms:{...THREE.UniformsUtils.clone(THREE.UniformsLib.lights),...uniforms},
      vertexShader,fragmentShader,lights:true,
      side:leaf?THREE.DoubleSide:THREE.FrontSide
    });
    const mesh=new THREE.Mesh(leaf?blades(bounds,mobile):soil,mat);
    mesh.frustumCulled=false; mesh.receiveShadow=true;
    mesh.name=leaf?'Windblown rye':'Lawn base';
    mesh.renderOrder=leaf?1:0;
    if(!leaf)mesh.onBeforeRender=path.sync;
    group.add(mesh);
  }
  const cuttings=scatter(group,mobile);
  function update(dt,m,soles) {
    const {x,z,angle}=m;
    uniforms.person.value.set(x,z,Math.sin(angle),Math.cos(angle));
    if(!reduced)uniforms.time.value+=dt;
    uniforms.travel.value=Math.min(1,Math.abs(m.speed||0)/.75);
    // Use the same planted ankle transforms as the visible shoes during turns.
    // The starting pose also covers boot and reset before the first animation tick.
    if(soles){
      orient(uniforms.shoeRight.value,soles[0]);
      orient(uniforms.shoeLeft.value,soles[1]);
      uniforms.loadSoles.value.set(soles[0].z,soles[1].z);
    }else{
      uniforms.shoeRight.value.set(.10,-.109,0,1);
      uniforms.shoeLeft.value.set(-.10,.230,0,1);
      uniforms.loadSoles.value.set(1,1);
    }
    path.settle(dt);
    const area=path.advance(m);
    if(!reduced)cuttings.update(dt,m,area);
  }
  function reset(){path.reset();cuttings.reset();uniforms.time.value=uniforms.travel.value=0;}
  function restore(encoded){
    if(!path.restore(encoded))return false;
    cuttings.reset();
    return true;
  }
  function dispose(){
    for(const mesh of group.children){mesh.geometry.dispose();mesh.material.dispose();mesh.dispose?.();}
    path.texture.dispose();path.fresh.dispose();
  }
  return {group,update,reset,dispose,signature:uniforms.signature.value,sign:v=>uniforms.signOff.value=v,mask:path.texture,progress:path.progress,save:path.save,restore,finish:path.finish,finishColumns:path.finishColumns};
}

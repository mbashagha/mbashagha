// World axes are those of the Cycles plate after converting Blender Z-up to Y-up.
export const bounds={"minX":-2.5,"maxX":3.6,"minZ":-1.95,"maxZ":4.45};
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const start=()=>({x:0,z:-.58,angle:0,distance:0,speed:0,turn:0,blade:true});
export const deck=m=>({x:m.x+1.05*Math.sin(m.angle),z:m.z+1.05*Math.cos(m.angle)});
const deckPad=.23;
export const confine=(p,pad=deckPad)=>({x:clamp(p.x,bounds.minX+pad,bounds.maxX-pad),z:clamp(p.z,bounds.minZ+pad,bounds.maxZ-pad)});
export function step(m,input,dt){
  // Pivot at the wheels. During a turn the operator steps around the rear axle.
  const p=deck(m);
  // Ease away the outward part of the steering vector as the wheels
  // reach the verge. Retain the full along-edge component so diagonal
  // input glides past a border at the same speed at 30 and 120 Hz.
  let desired=m.angle,power=0;
  if(input){
    const {x,z}=input;
    const edgeX=x>0?bounds.maxX-p.x:p.x-bounds.minX;
    const edgeZ=z>0?bounds.maxZ-p.z:p.z-bounds.minZ;
    const fade=input.power>0?1:0;
    const dx=x*(1-fade*clamp(1-(edgeX-deckPad)/.28,0,1)**2);
    const dz=z*(1-fade*clamp(1-(edgeZ-deckPad)/.28,0,1)**2);
    const length=Math.hypot(x,z),along=Math.hypot(dx,dz);
    // Stop cleanly at the corner, without spinning on floating point
    // noise. A turn in place remains available when drive is zero.
    if(along>.03*length){
      desired=Math.atan2(dx,dz);
      power=input.power*along/length;
    }
  }
  const error=Math.atan2(Math.sin(desired-m.angle),Math.cos(desired-m.angle));
  // Build angular speed over 143 ms. A reversal takes the new direction
  // immediately. A shorter settling tail keeps the same time to target.
  const prior=m.turn*error>0?Math.abs(m.turn):0;
  const limit=Math.min(2.28,prior+16*dt)*dt;
  const diff=clamp(error*(1-Math.exp(-17.5*dt)),-limit,limit);
  m.angle+=diff;
  m.turn=diff/dt;
  // Let the deck pivot before powering into a keyboard row. Keep the
  // existing braking ramp, operator motion and analog steering response.
  const row=input?.keyboard && power>0;
  const aligned=row && Math.abs(error-diff)<.12;
  const intent=row&&!aligned?0:.96*power*Math.max(0,Math.cos(error));
  m.speed+=clamp(intent-m.speed,-5.4*dt,3.6*dt);
  const sx=Math.sin(m.angle),sz=Math.cos(m.angle);
  // During the last few degrees of easing, start on the requested line.
  const dx=aligned?Math.sin(desired):sx,dz=aligned?Math.cos(desired):sz;
  const q=confine({x:p.x+m.speed*dx*dt,z:p.z+m.speed*dz*dt});
  // Clip both ends of the rigid handle. Keep the operator on the lawn,
  // leaving the border strip clear for the outside shoe and the tyres.
  q.x=clamp(q.x,bounds.minX+.04+1.05*sx,bounds.maxX-.04+1.05*sx);
  q.z=clamp(q.z,bounds.minZ+.04+1.05*sz,bounds.maxZ-.04+1.05*sz);
  const advance=Math.hypot(q.x-p.x,q.z-p.z);
  m.distance+=advance;
  m.speed=Math.min(m.speed,advance/dt);
  m.x=q.x-1.05*sx;
  m.z=q.z-1.05*sz;
}

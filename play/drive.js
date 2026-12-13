// World axes are those of the Cycles plate after converting Blender Z-up to Y-up.
export const bounds={minX:-1.55,maxX:2.65,minZ:-.98,maxZ:3.55};
export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const start=()=>({x:0,z:-.58,angle:0,distance:0,speed:0,turn:0,blade:true});
export const deck=m=>({x:m.x+1.05*Math.sin(m.angle),z:m.z+1.05*Math.cos(m.angle)});
export const confine=(p,pad=.16)=>({x:clamp(p.x,bounds.minX+pad,bounds.maxX-pad),z:clamp(p.z,bounds.minZ+pad,bounds.maxZ-pad)});
export function step(m,input,dt){
  // Pivot at the wheels. During a turn the operator steps around the rear axle.
  const p=deck(m);
  const desired=input?Math.atan2(input.x,input.z):m.angle;
  const error=Math.atan2(Math.sin(desired-m.angle),Math.cos(desired-m.angle));
  // Build angular speed over 143 ms. A reversal takes the new direction
  // immediately. A shorter settling tail keeps the same time to target.
  const prior=m.turn*error>0?Math.abs(m.turn):0;
  const limit=Math.min(2.28,prior+16*dt)*dt;
  const diff=clamp(error*(1-Math.exp(-17.5*dt)),-limit,limit);
  m.angle+=diff;
  m.turn=diff/dt;
  const intent=input?.96*input.power*Math.max(0,Math.cos(error)):0;
  m.speed+=clamp(intent-m.speed,-5.4*dt,3.6*dt);
  const sx=Math.sin(m.angle),sz=Math.cos(m.angle);
  const q=confine({x:p.x+m.speed*sx*dt,z:p.z+m.speed*sz*dt});
  // Leave room for the person on the narrow verge between grass and flowerbeds.
  q.x=clamp(q.x,-2.22+1.05*sx,3.20+1.05*sx);
  q.z=clamp(q.z,-1.42+1.05*sz,4.32+1.05*sz);
  const advance=Math.hypot(q.x-p.x,q.z-p.z);
  m.distance+=advance;
  m.speed=Math.min(m.speed,advance/dt);
  m.x=q.x-1.05*sx;
  m.z=q.z-1.05*sz;
}

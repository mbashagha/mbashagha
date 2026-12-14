import * as T from 'three';
import {mergeGeometries} from '../vendor/BufferGeometryUtils.js';

export function detail(machine){
 const alloy=new T.MeshStandardMaterial({color:0x979795,metalness:.76,roughness:.33});
 const rubber=new T.MeshStandardMaterial({color:0x24221d,roughness:.71});
 const red=new T.MeshStandardMaterial({color:0xcc2914,roughness:.33,metalness:.28});
 const batch=(list,mat,parent=machine)=>{
  const mesh=new T.Mesh(mergeGeometries(list.map(g=>g.index?g.toNonIndexed():g)),mat);
  mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
 };
 const wheels=[];
 machine.traverse(o=>{
  if(o.name.startsWith('wheel_'))wheels.push(o);
  if(o.isMesh&&o.material.color.r<.07)o.material.envMapIntensity=1.42;
 });
 for(const wheel of wheels){
  const s=Math.sign(wheel.position.x);
  const rim=[new T.TorusGeometry(.081,.004,5,36).rotateY(Math.PI/2).translate(.066*s,0,0)];
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   rim.push(new T.CylinderGeometry(.006,.006,.013,6).rotateZ(Math.PI/2).translate(s*.068,.051*Math.cos(a),.051*Math.sin(a)));
  }
  batch(rim,alloy,wheel);
  batch([new T.CylinderGeometry(.028,.032,.023,20).rotateZ(Math.PI/2).translate(s*.072,0,0)],red,wheel);
 }
 const vents=[],bolts=[];
 for(const s of [-1,1]){
  for(const z of [-.32,.32])bolts.push(new T.CylinderGeometry(.014,.014,.012,6).translate(.256*s,.282,z));
  const line=new T.CatmullRomCurve3([new T.Vector3(.24*s,1.07,-.55),new T.Vector3(.34*s,.95,-.53),new T.Vector3(.29*s,.55,-.27),new T.Vector3(.18*s,.34,.03)]);
  vents.push(new T.TubeGeometry(line,20,.005,6));
 }
 batch(bolts,alloy);
 // Radial cooling slots on the starter housing.
 for(let i=0;i<28;i++){
  const a=i*Math.PI/14;
  vents.push(new T.BoxGeometry(.009,.004,.056).translate(0,0,.091).rotateY(a).translate(0,.531,.04));
 }
 batch([new T.CylinderGeometry(.044,.049,.008,36).translate(0,.534,.04)],red);
 batch(vents,rubber);
}

// Phase-locked combustion harmonics and a filtered, load-dependent cutting sound.
export function engine(context,osc,gain){
 const wave=new Float32Array([0,.95,.53,.14,.31,.08,.16,.065,.09,.05,.03,.04,.02]);
 osc.setPeriodicWave(context.createPeriodicWave(new Float32Array(wave.length),wave));
 const samples=context.createBuffer(1,context.sampleRate*3,context.sampleRate);
 const data=samples.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
 const noise=context.createBufferSource(),filter=context.createBiquadFilter(),amount=context.createGain(),pan=context.createStereoPanner();
 filter.type='bandpass';filter.Q.value=.56;filter.frequency.value=1350;
 noise.buffer=samples;noise.loop=true;noise.connect(filter).connect(amount).connect(pan).connect(gain);noise.start();
 return (load,turn)=>{
  amount.gain.setTargetAtTime(.25+1.9*load,context.currentTime,.06);
  pan.pan.setTargetAtTime(.17-turn*.22,context.currentTime,.09);
 };
}

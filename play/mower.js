import * as THREE from 'three';

// Preserve the part materials in a single draw per moving subassembly.
function mowerMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    name: 'R53 · enamel, rubber and cast metal',
    vertexColors: true, side: THREE.DoubleSide,
    roughness: 1, metalness: 1
  });
  mat.shadowSide = THREE.FrontSide;
  mat.onBeforeCompile = shader => {
    shader.vertexShader = 'attribute vec3 finish; varying vec3 vFinish; varying vec3 vBody;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFinish = finish;\nvBody = vec3((modelMatrix*vec4(position,1.)).y, position.z, position.x);');
    shader.fragmentShader = 'varying vec3 vFinish; varying vec3 vBody;\n' + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vFinish.r;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vFinish.g;')
      .replace('#include <opaque_fragment>', `
        // Height above the lawn, depth and lateral offset on each part.
        float enamel=smoothstep(.15,.36,diffuseColor.r-diffuseColor.g);
        // Analytic garden sky for the metal trim if there is no environment map.
        #ifndef USE_ENVMAP
          vec3 r = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
          vec3 garden = mix(vec3(.13, .136, .06), vec3(.84, .93, 1.06), smoothstep(-.22,.39,r.y));
          // Soft opening in the canopy on the side facing the sun.
          float sunPatch=pow(max(0.,dot(r,normalize(vec3(.82,.8,-.06)))),8.);
          garden+=vec3(2.3,1.93,1.38)*sunPatch;
          vec3 f0 = mix(vec3(.034), diffuseColor.rgb, metalnessFactor);
          float facing = clamp(dot(normalize(vViewPosition),normal),0.,1.);
          vec3 sheen = mix(f0, vec3(.48), pow(1.-facing, 5.));
          outgoingLight += garden * sheen * (1. - .84 * roughnessFactor);
          // Broad amber reflection across the top faces of the black shroud.
          vec3 worldN=inverseTransformDirection(normal,viewMatrix);
          float top=smoothstep(.65,.985,worldN.y);
          float sunlit=pow(max(0.,dot(r,normalize(vec3(.43,.50,.83)))),6.);
          float dark=1.-smoothstep(.045,.18,max(diffuseColor.r,diffuseColor.g));
          // Blend the silhouette of the narrow grille vanes into a broader
          // reflection from the sky. Their exposed edges share the same light.
          float crown=smoothstep(.49,.53,vBody.x)*(1.-smoothstep(.55,.61,vBody.x));
          vec3 warm=vec3(1.,.85,.68);
          float gloss=1.-roughnessFactor;
          outgoingLight+=warm*top*sunlit*dark*(.11+.71*gloss);
          outgoingLight+=vec3(.013,.025,.036)*max(0.,worldN.y)*dark;
          outgoingLight+=warm*dark*(.024+.33*crown)*smoothstep(.33,.46,vBody.x)
                         *smoothstep(-.49,.90,worldN.y);
          // Small vents cover less than a pixel at the game distance. Use
          // the surrounding lid's reflected sky for their upward bevels.
          float vents=(1.-smoothstep(.0015,.0035,abs(vBody.x-.429)))*step(.45,vBody.y);
          float grille=dark*vents*smoothstep(-.53,.6,worldN.y);
          float fine=smoothstep(.0015,.005,length(fwidth(vViewPosition)));
          float tank=smoothstep(.439,.474,vBody.x)*(1.-smoothstep(.47,.491,vBody.x));
          outgoingLight+=warm*tank*dark*(.061+.16*top)*sunlit;
          outgoingLight=mix(outgoingLight,vec3(.64,.56,.48)*(.69+.31*sunlit),(.17+.66*fine)*grille);
          // Catcher and deck coordinates are local to the frame. Engine
          // and wheel parts have their own origins below .36 along Z.
          float side=abs(vBody.z);
          float frame=step(.43,vBody.y);
          float back=frame*(1.-step(.81,vBody.y))*dark;
          float panel=smoothstep(.13,.245,vBody.x)*(1.-smoothstep(.32,.407,vBody.x));
          float wall=1.-smoothstep(.10,.91,worldN.y);
          outgoingLight*=1.-back*wall*(.94-.49*panel);
          outgoingLight+=back*panel*wall*(1.-smoothstep(.122,.144,side))*vec3(.092,.060,.018);
          // Fade the lid reflection towards the engine.
          float lid=back*smoothstep(.397,.416,vBody.x)*(1.-smoothstep(.429,.445,vBody.x));
          outgoingLight*=1.-lid*(.38*smoothstep(.65,.79,vBody.y)+.10*smoothstep(.10,.24,side));

          // Blend the facet highlights over the narrow roll on the painted lip.
          float hood=frame*(1.-smoothstep(.29,.36,vBody.x));
          float roll=smoothstep(.215,.284,side);
          float shoulder=smoothstep(.18,.25,vBody.x);
          float wrap=smoothstep(.286,.327,side);
          float openSky=smoothstep(.84,1.32,vBody.y);
          vec3 coating=outgoingLight*vec3(1.34,.62,.34)*mix(.34,1.62,openSky);
          vec3 red=mix(vec3(.274,.004,.012),vec3(.754,.035,.01),openSky);
          float curved=shoulder*roll;
          // Use the broad sky response over the bevel. Preserve the narrow
          // reflection that travels along its crown as the mower turns.
          // The coarse AO field over-darkens the transition where the two
          // bevels share a vertex. Smooth the response over this 50 mm strip.
          float edgeSky=.78+.22*max(0.,worldN.y);
          float lift=mix(1.,.92/max(.26,vFinish.b),.92*openSky);
          coating=mix(coating,red*edgeSky*lift*mix(1.,.17,wrap),.97*curved);
          float ridge=pow(max(0.,dot(r,normalize(vec3(-.17,.81,.56)))),12.);
          coating+=vec3(.302,.131,.144)*ridge*(1.-smoothstep(.706,.80,vBody.y));
          outgoingLight=mix(outgoingLight,coating,enamel*hood);
          // A tight highlight on the vermilion centre.
          float glint=pow(max(0.,dot(r,normalize(vec3(.41,.37,.83)))),88.);
          outgoingLight+=warm*enamel*crown*top*(.08+.61*glint);
          outgoingLight+=vec3(.12,.10,.067)*top*sunlit*(1.-dark)*(1.-hood);
          float motor=(1.-frame)*dark;
          outgoingLight+=motor*tank*warm*(.044+.025*top);
          outgoingLight*=1.-motor*.39*smoothstep(.485,.50,vBody.x)*(1.-smoothstep(.505,.52,vBody.x));
          // Sky along the top tread, soft contact with the turf below.
          float tread=smoothstep(.51,.60,roughnessFactor)*(1.-smoothstep(.68,.76,roughnessFactor));
          float tyre=tread*(1.-frame)*(1.-smoothstep(.33,.36,vBody.x));
          float skyBand=smoothstep(.226,.325,vBody.x);
          outgoingLight*=mix(vec3(1.),vec3(.61,1.1,1.17)*(.68+.45*skyBand),tyre);
          outgoingLight+=tyre*skyBand*(.13+.87*max(0.,worldN.y))*vec3(.188,.152,.126);
          outgoingLight*=1.-.12*frame*(1.-smoothstep(.15,.215,vBody.x));
          // Reduce the pinched band from the baked shadow between facets
          // without suppressing the reflection on the rounded rear corner.
          float shoulderLight=enamel*hood*curved*smoothstep(.91,1.23,vBody.y);
          outgoingLight*=1.-.56*(1.-frame)*(1.-smoothstep(.14,.225,vBody.x));
        #endif
        // Compress glints without clipping the vermilion badge to white.
        vec3 excess=max(outgoingLight-.78,vec3(0.));
        outgoingLight+=excess/(1.+4.*excess)-excess;
        outgoingLight *= vFinish.b;
        #ifndef USE_ENVMAP
          outgoingLight=mix(outgoingLight,red*edgeSky*mix(.89,.105,wrap),.85*shoulderLight);
        #endif
        #include <opaque_fragment>
      `);
  };
  return mat;
}

export async function loadMower() {
  const response = await fetch(new URL('./mower064.bin',import.meta.url));
  if (!response.ok) throw new Error('Missing mower geometry');
  const bytes = restoreMesh(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const view = new DataView(bytes);
  if (view.getUint32(0) !== 0x52353330) throw new Error('Invalid mower geometry');
  const size = view.getUint32(4, true);
  const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 8, size)));
  let i = size + 8;
  const group = new THREE.Group();
  group.name = 'R53';
  const mat = mowerMaterial();
  const wheels = [];
  let engine;
  for (const {id, origins, vertices, triangles} of meta.meshes) {
    const geo = new THREE.BufferGeometry();
    const position = new Float32Array(3*vertices);
    const normal = new Int8Array(3*vertices);
    const color = new Float32Array(3*vertices);
    const finish = new Uint8Array(3*vertices);
    const index = new Uint16Array(3*triangles);
    for (let j = 0; j < position.length; j+=3, i+=15) {
      for (let k = 0; k < 3; k++) {
        position[j+k] = view.getInt16(i+k*2, true) / 20000;
        normal[j+k] = view.getInt8(i+6+k);
        color[j+k] = (view.getUint8(i+9+k)/255)**2;
        finish[j+k] = view.getUint8(i+12+k);
      }
    }
    for (let j = 0; j < index.length; j++, i+=2) index[j] = view.getUint16(i, true);
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.setAttribute('position', new THREE.BufferAttribute(position, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normal, 3, true));
    geo.setAttribute('color', new THREE.BufferAttribute(color, 3));
    geo.setAttribute('finish', new THREE.BufferAttribute(finish, 3, true));
    geo.computeBoundingSphere();
    for (const origin of origins) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.fromArray(origin);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.name = id;
      group.add(mesh);
      if (id.startsWith('wheel_')) {
        mesh.name = 'wheel_' + wheels.length;
        wheels.push(mesh);
      } else if (id === 'engine') engine = mesh;
    }
  }
  if (i !== bytes.byteLength || !engine || wheels.length !== 4) throw new Error('Incomplete mower geometry');

  let prevTime, heading = 0;
  function pose(distanceMetres, speedMps, turnRateRadiansPerSecond, elapsedSeconds) {
    if (prevTime !== undefined && elapsedSeconds < prevTime) heading = 0;
    const dt = prevTime === undefined ? 0 : THREE.MathUtils.clamp(elapsedSeconds - prevTime, 0, .1);
    heading += turnRateRadiansPerSecond * dt;
    prevTime = elapsedSeconds;
    for (const wheel of wheels) {
      // The outside tyre rolls farther in a bend. Radius is measured under load.
      wheel.rotation.x = (distanceMetres - heading * wheel.position.x) / .16;
    }
    const drive = Math.min(1, Math.abs(speedMps) * 1.8);
    const cycle = 2 * Math.PI * 11.2 * elapsedSeconds;
    engine.position.y = .27 + drive * .0012 * Math.sin(cycle);
    engine.rotation.z = drive * .004 * Math.sin(cycle * .5 + .6);
  }
  return {group, pose};
}

function restoreMesh(buffer){
  // The small table describes consecutive groups of records. Rejoin their
  // byte columns, accumulating differences modulo 256 where requested.
  const v=new DataView(buffer),raw=new Uint8Array(buffer);
  if(v.getUint32(0)!==0x4d303634)throw Error('Invalid packed mesh');
  const groups=v.getUint32(4,true);
  let cursor=8+groups*6;
  const out=new Uint8Array(raw.length-cursor);
  for(let i=0,start=0;i<groups;i++){
    const header=8+6*i,rows=v.getUint32(header,true),width=raw[header+4],diff=raw[header+5];
    const end=start+width*rows;
    if(!width||!rows||end>out.length)throw Error('Invalid mesh section');
    for(let col=0;col<width;col++){
      let last=0;
      for(let at=start+col;at<end;at+=width){
        last=(raw[cursor++]+(diff?last:0))&255;
        out[at]=last;
      }
    }
    start=end;
  }
  if(cursor!==raw.length)throw Error('Incomplete mesh');
  return out.buffer;
}

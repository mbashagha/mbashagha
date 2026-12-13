// v043 geometry with the local stride and follow-through fields from Blender.
// Coordinates here are Three.js metres. Blender -Y is Three.js +Z.
import * as THREE from 'three';

const fields = `
attribute float actorPart;
uniform vec4 actorMotion;
uniform vec4 actorBody;
uniform vec4 actorRight;
uniform vec4 actorLeft;
uniform vec2 actorSteps;
uniform vec2 actorLook;
uniform vec4 actorPivot;
uniform vec4 actorFabric;

// Displacement in local Z and the two slopes of the same fold. Restrict
// the response to the back panels, leaving shoulder, sleeve and cuff fixed.
vec3 clothFold(vec3 q){
    if(actorPart<1.5){
        float free=(1.-smoothstep(1.025,1.246,q.y))*(1.-smoothstep(-.055,.015,q.z));
        // The handle arrests both shoulders as the hips turn underneath.
        // Oblique folds build over the working hip and release on the other.
        vec2 scale=vec2(35.,-32.);
        vec2 slope=vec2(-12.,-14.);
        vec2 d=scale*q.x+slope*(q.y-.99)-vec2(2.96,2.70)+.28*actorFabric.x;
        vec2 ridge=1./(1.+d*d);
        float pull=clamp(.64*actorFabric.x-.78*actorFabric.y,-1.,1.);
        vec2 height=-.0080*free*max(vec2(pull,-pull),vec2(0.))*ridge;
        vec2 grad=-2.*d*ridge*height;
        return vec3(height.x+height.y,dot(grad,scale),dot(grad,slope));
    }
    if(actorPart<2.5){
        bool right=q.x>0.;
        float bend=right?actorFabric.z:actorFabric.w;
        float signX=right?1.:-1.;
        float centre=right?mix(-.148,-.012,smoothstep(.17,.59,q.y)):.139;
        float rear=smoothstep(.014,.093,centre-q.z);
        float band=smoothstep(.16,.245,q.y)*(1.-smoothstep(.51,.615,q.y));
        // A soft diagonal roll at the knee and a shallower counterfold
        // down the shin. Keep the trouser pockets and shoe contact rigid.
        vec2 slope=vec2(40.,31.);
        vec2 across=vec2(12.,-8.)*signX;
        vec2 d=slope*(q.y-vec2(.411,.290))+across*(q.x-signX*.122)+.30*bend;
        vec2 ridge=1./(1.+d*d);
        vec2 height=vec2(-.0068,-.0038)*rear*band*bend*ridge;
        vec2 grad=-2.*d*ridge*height;
        return vec3(height.x+height.y,dot(grad,across),dot(grad,slope));
    }
    return vec3(0.);
}

vec3 actorPoint(vec3 p) {
    float sway=actorMotion.x, rise=actorMotion.y, moving=actorMotion.z, turn=actorMotion.w;
    float wave=actorBody.x;
    vec3 collar=actorBody.yzw;
    float x=p.x, y=-p.z, z=p.y;
    if (actorPart<1.5) {
        float shoulder=smoothstep(.90,1.34,z), hem=1.-smoothstep(.88,1.08,z);
        float drape=(1.-smoothstep(1.12,1.34,z))*smoothstep(.86,.98,z)*(1.-smoothstep(.17,.21,abs(x)));
        float backWeight=smoothstep(-.07,.02,y);
        float wrinkle=drape*sin(z*40.+x*20.+3.*cos(x*18.));
        p.x+=(.021-.007*shoulder)*sway-.017*(y+.112)*shoulder*turn+.001*hem*wave;
        p.y+=-.010*x*hem*sway+(.013-.003*shoulder)*rise-.003*shoulder*moving+.009*x*shoulder*turn-.0015*hem*wave;
        p.z+=-.003*wrinkle*(2.*backWeight-1.)*sway+.018*shoulder*moving-.017*x*shoulder*turn-(.002*hem+.0017*wrinkle)*wave;
    }
    else if (actorPart<4.5) {
        bool right=actorPart<2.5 ? x>0. : actorPart<3.5;
        vec4 stepState=right ? actorRight : actorLeft;
        float flex=right ? actorSteps.x : actorSteps.y;
        float side=right ? 1. : -1.;
        float pivot=right ? .169 : -.170;
        float advance=stepState.x;
        float lift=stepState.y;
        float sn=stepState.z, cm=stepState.w;
        float reach=right ? actorPivot.x : actorPivot.y;
        float yaw=right ? actorPivot.z : actorPivot.w;
        float boot=1.;
        if(actorPart<2.5){
            float hip=smoothstep(.12,.77,z);
            p.x+=.021*hip*sway;
            p.y+=.013*hip*rise;
            float strength=1.-smoothstep(.495,.615,z)*(1.-smoothstep(0.,.083,abs(x)));
            float cuff=strength*(1.-smoothstep(.115,.49,z));
            float leg=strength*(1.-smoothstep(.111,.829,z));
            float depth=1.-.37*clamp((z-.106)/.294,0.,1.)-.15*clamp((z-.4)/.099,0.,1.)
                -.27*clamp((z-.499)/.124,0.,1.)-.166*clamp((z-.623)/.122,0.,1.)-.044*clamp((z-.745)/.091,0.,1.);
            float mid=right ? .052 : -.138;
            float centre=mix(mix(pivot,mid,clamp((z-.1)/.36,0.,1.)),-.025,clamp((z-.46)/.235,0.,1.));
            float hem=strength*(1.-smoothstep(.125,.26,z));
            float knee=strength*smoothstep(.123,.448,z)*(1.-smoothstep(.448,.791,z));
            float crease=(z-.43+side*.24*(x-side*.122))/.077;
            float fold=.007*sin(119.*(z-.43)+32.*side*x)*exp(-crease*crease)*smoothstep(0.,.075,y-centre);
            p.x+=flex*side*.009*knee + reach*leg;
            boot=hem;
            p.z-=depth*strength*advance+hem*(-sn*(z-.078)+cm*(y-pivot))+flex*knee*(-.106+fold);
            p.y+=1.05*leg*smoothstep(.126,.301,z)*(y-centre)*advance+(.52*cuff+.48*leg)*lift
                +hem*(sn*(y-pivot)+cm*(z-.078))-.012*flex*knee;
        }else{
            p.x+=reach;
            p.z-=advance+cm*(y-pivot)-sn*(z-.078);
            p.y+=lift+sn*(y-pivot)+cm*(z-.078);
        }
        vec2 ankle=vec2(.10*side+reach,-pivot-advance);
        vec2 q=p.xz-ankle;
        p.xz+=boot*((cos(yaw)-1.)*q+sin(yaw)*vec2(q.y,-q.x));
    }
    else if(actorPart<5.5) p+=collar*smoothstep(-.396,-.185,y);
    else {
        // Ease neck rotation toward the collar, hold the roots of the groom.
        vec3 q=p-vec3(0.,1.546,.112);
        vec2 a=actorLook*smoothstep(1.46,1.533,z);
        p+=vec3(a.x*q.z,-a.y*q.z,a.y*q.y-a.x*q.x)+collar;
        if(actorPart>6.5){
            float t=1.-smoothstep(1.383,1.625,z);
            p+=t*vec3(-.009*turn-.011*a.x,-.004*wave+.0015*turn,-.006*moving-.002*wave);
        }
    }
    if(actorPart<2.5){
        p.z+=clothFold(position).x;
        if(actorPart<1.5){
            float loose=(1.-smoothstep(.846,1.127,z))*(1.-smoothstep(.180,.236,abs(x)));
            p.x+=.007*loose*actorFabric.x;
            p.y+=.006*x*loose*actorFabric.y;
        }
    }
    return p;
}
`;

function deform(material,uniforms) {
  material.customProgramCacheKey=()=> 'garden-push-v75-fibre';
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    if(material.isMeshStandardMaterial){
      // Anchor texture to rest coordinates. It should move with the surface and
      // disappear at a distance, especially when the camera pulls out on phones.
      // vSurface holds the light angle and an offset for each part.
      // On the trousers the offset follows the outer seam. On the groom
      // it records how close the surface is to the silhouette.
      const rest='varying vec4 vCloth; varying vec2 vSurface; varying float vFibre;\n';
      shader.vertexShader='attribute vec3 strand;\n'+rest+shader.vertexShader.replace('#include <color_vertex>',`
        #include <color_vertex>
        vCloth=vec4(position,actorPart);
        // Follow the larger shape of the curl mass through a turn.
        vSurface=vec2(0.);vFibre=0.;
        if(actorPart>5.5&&actorPart<6.5&&color.b>.99){
          vSurface=color.rg;
          vFibre=1.;
          vColor.rgb=vec3(.285,.259,.230);
        }else if(actorPart>5.5&&actorPart<6.5){
          vec3 local=vec3(position.x,.112-position.z,position.y-1.546);
          float a=abs(dot(local,vec3(.99191,-.11628,.05087)));
          float h=dot(local,vec3(-.07340,-.19860,.97733));
          float line=-.008+.040*smoothstep(.016,.068,a);
          float beard=smoothstep(-.070,-.032,h)*(1.-smoothstep(line-.012,line+.012,h));
          vFibre=-beard*smoothstep(.097,.147,position.z);
          vSurface=vec2(a,h);
        }
        if(actorPart>1.5&&actorPart<4.5){
          vSurface.x=dot(modelMatrix[0].xyz,vec3(.891,.3896,-.2332))*sign(position.x);
        }
        if(actorPart>1.5&&actorPart<2.5){
          // Axis of the outside seam from the two posed trouser panels.
          float h=position.y;
          float a=-.175+.38*clamp(h-.09,0.,.16)+.276*clamp(h-.25,0.,.29)
                  +.214*clamp(h-.54,0.,.16)+.117*max(h-.70,0.);
          float b=.151+.005*smoothstep(.08,.245,h)-.015*smoothstep(.24,.45,h)
                  -.334*clamp(h-.45,0.,.265)-.123*max(h-.715,0.);
          vSurface.y=position.z-(position.x>0.?a:b);
        }
        if(actorPart>6.5){
          vec3 radial=vec3(position.x,max(position.y-1.606,0.),position.z-.080);
          vec3 envelope=normalize(mat3(modelMatrix)*(radial*vec3(8.2,5.2,7.9)));
          vec3 toEye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
          // The direction of each curl controls where it catches the light.
          vec3 axis=mat3(modelMatrix)*strand;
          vec3 halfVector=normalize(toEye+vec3(.891,.3896,-.2332));
          vFibre=dot(axis,halfVector);
          vSurface=vec2(dot(envelope,vec3(.891,.3896,-.2332)),1.-max(dot(envelope,toEye),0.));
        }
      `);
      shader.fragmentShader=rest+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 q=vCloth.xyz;
        float kind=vCloth.w;
        float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float rim=edge*edge;
        vec3 worldN=inverseTransformDirection(normal,viewMatrix);
        // Low, warm sunlight through the opening to the left of the camera.
        float incidence=dot(worldN,vec3(.891,.3896,-.2332));
        float sun=smoothstep(-.14,.53,incidence);
        vec3 coverage=fwidth(q);
        float span=length(coverage);
        float sideWidth=clamp(fwidth(vSurface.y),.0015,.011);
        if(kind<2.5){
          // Fine cotton flecks and diffuse grazing light on the woven cloth.
          vec3 cell=floor(255.*q);
          vec3 h=fract(cell*vec3(.1031,.11369,.13787));
          h+=dot(h,h.yzx+19.19);
          float grain=fract((h.x+h.y)*h.z)-.5;
          outgoingLight*=1.+grain*.069*(1.-smoothstep(.002,.009,span));
          if(kind<1.5){
            float neck=length((q-vec3(0.,1.484,.072))*vec3(4.8,7.4,4.5));
            outgoingLight*=1.-.46*(1.-smoothstep(.35,1.23,neck));
            float napeShadow=smoothstep(1.386,1.448,q.y-.32*q.x*q.x)*(1.-smoothstep(.104,.167,abs(q.x)))
                           *(1.-smoothstep(.03,.123,q.z));
            outgoingLight*=1.-.18*napeShadow;
            outgoingLight*=mix(vec3(.92,1.,1.06),vec3(.99,.96,.90),sun);
            outgoingLight=vec3(1.036,1.090,1.147)*outgoingLight+vec3(.076,.082,.088)*rim;
            // The undersleeve sees cool reflected sky in the crease at the arm.
            float arm=smoothstep(.125,.222,abs(q.x))*smoothstep(.998,1.145,q.y);
            float occlusion=arm*(1.-smoothstep(-.74,.08,worldN.y));
            outgoingLight*=mix(vec3(1.),vec3(.55,.82,.99),occlusion);
            outgoingLight+=vec3(.024,.046,.047)*(1.-sun)*(1.+arm*.32)*(1.-occlusion*.68);
            // The turned hem sits 21 mm above the bottom edge of the tee.
            // Broad reflected light should survive beneath the arm and the
            // transition between direct sun and shade on the back.
            float rearLight=1.-smoothstep(-.062,.070,q.z);
            outgoingLight+=vec3(.016,.013,.008)*(1.-sun)*(.42+.8*arm);
            outgoingLight=mix(outgoingLight,vec3(.463,.487,.498),.24*rearLight);
            float hemUV=q.y-.862-.108*q.x*q.x;
            float cuffUV=.71*(q.y-q.z-1.028);
            float shoulder=smoothstep(.139,.193,abs(q.x))*smoothstep(.103,.18,q.z);
            float hemLine=1.-smoothstep(.0006,.002+min(.009,coverage.y),abs(hemUV));
            float stitch=1.-smoothstep(.0006,.002+min(.009,.71*(coverage.y+coverage.z)),abs(cuffUV));
            outgoingLight*=1.-.104*hemLine-.111*shoulder*stitch;
            // Smooth roll-off on the white knit in direct light.
            vec3 high=max(outgoingLight-.56,vec3(0.));
            outgoingLight+=high/(1.+high*3.5)-high;
          }else{
            float thigh=smoothstep(.535,.76,q.y);
            float seam=(1.-smoothstep(.0,.065,abs(q.x)))*smoothstep(.48,.70,q.y);
            float crease=.65+.35*smoothstep(-.24,.14,worldN.y);
            float litSide=smoothstep(-.69,.47,vSurface.x);
            float lower=1.-smoothstep(.48,.696,q.y);
            float hem=smoothstep(.735,.858,q.y);
            vec3 bounce=vec3(.353,.307,.204);
            vec3 direct=reflectedLight.directDiffuse;
            outgoingLight=outgoingLight*bounce*crease+direct*vec3(3.57,3.28,2.55)*sun;
            // The inside leg receives little sky or grazing fill. The hem
            // and the seat keep the broad shadow of the shirt above them.
            float inside=(1.-litSide)*(1.-smoothstep(.094,.216,abs(q.x)));
            float highRim=litSide*(.32+.68*lower);
            float sheltered=inside*lower;
            float fill=1.-.92*sheltered;
            outgoingLight+=vec3(.012,.007,.004)*highRim;
            outgoingLight+=vec3(.017,.016,.014)*rim+vec3(.046,.024,.011)*sun;
            outgoingLight*=(1.-.56*hem)*(1.-.48*seam)*fill*(1.-.42*thigh*sun)*mix(vec3(1.),vec3(1.035,1.014,.93-.18*thigh),sun);
            // Diffuse ambient fill survives when the other leg blocks the sun.
            outgoingLight+=vec3(.0052,.0030,.0016)*sheltered*(1.-sun);
            // Trace the actual pocket construction in cut_and_sew.py.
            // t runs across the patch. f runs up to the pocket opening.
            float f=clamp((q.y-.643)/.161,0.,1.);
            float t=(abs(q.x)-.111-.004*f)/(.065+.003*f);
            float r=min(abs(t),1.);
            float base=.643+.020*pow(r,1.28)+.011*smoothstep(.83,1.,r)-.004*t;
            float d=min(min((1.-abs(t))*.066,q.y-base),.804-.004*t-q.y);
            float filterWidth=clamp(max(coverage.x,coverage.y),.002,.009);
            float back=1.-smoothstep(-.030,.015,q.z);
            float piping=1.-smoothstep(.0003,.002+filterWidth*.75,abs(d+.002));
            float stitch=1.-smoothstep(.0,.0016+filterWidth,abs(d-.005));
            float tuck=.11+.73*(1.-smoothstep(-.25,.68,t))+.18*(1.-smoothstep(.644,.675,q.y));
            outgoingLight*=1.+back*tuck*(-.72*piping+.28*stitch);
            // Subtle uneven density in the twill and a short rolled cuff.
            float outsideLeg=smoothstep(.154,.192,abs(q.x));
            float sideUV=vSurface.y;
            float ridge=1.-smoothstep(.0008,.002+sideWidth,abs(sideUV-.004));
            float valley=1.-smoothstep(.0005,.002+sideWidth,abs(sideUV));
            outgoingLight*=1.+outsideLeg*(.21*ridge-.39*valley);
            float height=q.y-(q.x>0. ? .074 : .083);
            float cuff=1.-smoothstep(.001,.005+filterWidth,abs(height-.021));
            outgoingLight*=(1.+.18*litSide*(1.-smoothstep(.094,.154,height))-.19*cuff)*(1.+.16*grain*(1.-smoothstep(.004,.012,span)));
          }
        }else if(kind<4.5){
          // White canvas under the cuff receives cool sky and green lawn fill.
          float ground=smoothstep(.0,.048,q.y);
          outgoingLight*=vec3(.47,.58,.53)*(.57+.43*ground)*(.72+.40*smoothstep(-.66,.84,vSurface.x));
          outgoingLight+=vec3(.006,.012,.006)*ground;
        }else if(kind<5.5){
          float skin=smoothstep(.02,.13,diffuseColor.r-diffuseColor.b);
          float top=smoothstep(-.4,.91,worldN.y);
          outgoingLight*=1.+skin*(.45*top-.25);
          outgoingLight+=skin*vec3(.052,.043,.029)*top*rim;
        }else if(kind>5.5&&kind<6.5){
          if(vFibre>.5){
            // Soft limbal ring, brown iris and a restrained sky reflection.
            float radius=length(vSurface);
            float aa=clamp(span*350.,.42,2.1);
            float iris=1.-smoothstep(6.2-aa,6.2+aa,radius);
            float pupil=smoothstep(2.1-aa,2.1+aa,radius);
            float glint=1.-smoothstep(.24,1.6+aa,length((vSurface-vec2(-1.64,1.98))*vec2(.65,1.3)));
            float band=1.-smoothstep(4.1,5.9,radius);
            vec3 brown=vec3(.006,.003,.002)+vec3(.036,.013,.007)*pupil*band;
            float shade=1.-.52*smoothstep(.2,5.,vSurface.y)-.26*smoothstep(7.,16.,abs(vSurface.x));
            vec3 white=outgoingLight*.48+vec3(.030,.025,.023);
            outgoingLight=mix(white,brown,iris)*shade+vec3(.121,.139,.152)*glint;
          }else{
            // Broad sky bounce on skin. Preserve the occlusion of the beard.
            outgoingLight=mix(outgoingLight,diffuseColor.rgb,.20)*vec3(1.20,1.24,1.20);
            // Let the projected size fade out individual hairs before aliasing.
            vec3 cell=floor(q*vec3(755.,520.,750.));
            vec3 h=fract(cell*vec3(.1031,.11369,.13787));
            h+=dot(h,h.yzx+19.19);
            float grain=fract((h.x+h.y)*h.z)-.5;
            outgoingLight*=1.-grain*vFibre*.57*(1.-smoothstep(.0015,.0055,span));
          }
        }else if(kind>6.5){
          // Diffuse transmission at the tips, and a narrow line of sunlight
          // over the crown. Both follow the rotating groom in world space.
          float sky=smoothstep(1.46,1.73,q.y);
          float nape=1.-smoothstep(1.402,1.455,q.y);
          float crown=smoothstep(1.723,1.761,q.y);
          float canopy=smoothstep(-.20,.70,vSurface.x);
          float halo=smoothstep(.35,1.,vSurface.y);
          float backlight=canopy*(.14+.86*sky)*(.53+.44*sun+.20*rim);
          float band=1.-smoothstep(.0,.36,abs(vFibre+.075));
          float silver=smoothstep(.44,.99,vSurface.y)*(.17+.83*sky);
          float rimLight=silver*(.27+.73*canopy)*(.35+.65*sun);
          float temple=smoothstep(.098,.224,q.z);
          float ridge=canopy*smoothstep(1.54,1.652,q.y)*smoothstep(.23,.82,halo);
          float comb=1.-.77*temple;
          float streak=smoothstep(.0,.55,abs(vFibre));
          float glint=band*band*(.065+.935*canopy)*(.22+.40*halo+.38*sun);
          outgoingLight*=vec3(.63,.53,.49)*mix(1.,.55,canopy*sun);
          outgoingLight+=vec3(.004,.004,.006)*sky+vec3(.006,.004,.004)*rim
              +vec3(.095,.047,.023)*backlight*comb+vec3(.014,.011,.013)*halo
              +vec3(.075,.063,.062)*nape+vec3(.125,.087,.056)*glint*(.5+.5*comb)+vec3(.19,.15,.13)*rimLight*comb+vec3(.208,.125,.061)*ridge*comb
              +vec3(.79,.56,.36)*crown*crown*(.12+.22*sun+.52*halo+.12*rim);
          outgoingLight*=mix(vec3(1.),vec3(.48,.40,.35),temple*(.68+.32*streak));
          // A smaller contour light keeps the individual waves visible.
          float sheen=smoothstep(.37,.78,halo)*smoothstep(.4,.95,sky);
          outgoingLight+=vec3(.075,.047,.026)*sheen*canopy*comb;
          // Sky light diffuses through the thin, free ends over the collar.
          float fineTips=1.-smoothstep(1.413,1.474,q.y);
          outgoingLight+=vec3(.041,.031,.024)*fineTips*fineTips*(.42+.58*rim);
          // The uppermost arc receives sunlight over the shadowed waves.
          float arch=smoothstep(1.64,1.715,q.y)*(1.-smoothstep(1.727,1.755,q.y));
          outgoingLight+=vec3(.083,.052,.031)*arch*canopy*comb*halo;
          float bodyShade=(1.-temple)*(1.-sky);
          outgoingLight*=vec3(1.,.975,.93)*(1.-.24*ridge*comb-.08*bodyShade);
          outgoingLight+=vec3(.033,.019,.011)*canopy*halo*sky
                       +vec3(.003,.0025,.002)*temple
                       +vec3(.007,.006,.005)*smoothstep(.035,.125,-q.x)*sky;
          // Lift the warm side bounce along the upper bend, where the
          // cylindrical clumps face the sun but sit in their own shadow.
          float bendLight=canopy*sky*(1.-halo)*comb;
          outgoingLight+=vec3(.012,.007,.004)*bendLight;
          outgoingLight+=vec3(.035,.028,.025)*fineTips*fineTips*comb;
          // Warm transmitted light on finer hairs over the light shirt.
          float overCollar=1.-smoothstep(1.411,1.462,q.y-.22*q.x*q.x);
          outgoingLight+=vec3(.108,.091,.082)*overCollar*comb;
          vec3 excess=max(outgoingLight-.12,vec3(0.));
          outgoingLight+=excess/(1.+excess*(1.-crown)*2.4)-excess;
        }
        #include <opaque_fragment>
      `);
    }
    shader.vertexShader=fields+shader.vertexShader
      .replace('#include <begin_vertex>','vec3 transformed = actorPoint(position);')
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        if(actorPart<2.5){
          objectNormal.xy-=clothFold(position).yz*objectNormal.z;
        }
        if (actorPart>1.5 && actorPart<4.5) {
          bool right=actorPart<2.5 ? position.x>0. : actorPart<3.5;
          vec4 gait=right ? actorRight : actorLeft;
          float slope=(actorPart<2.5) ? gait.x*1.22*smoothstep(.11,.29,position.y)*(1.-smoothstep(.69,.85,position.y)) : gait.z;
          objectNormal.yz=normalize(vec2(1.,slope)).x*(objectNormal.yz+vec2(-objectNormal.z,objectNormal.y)*slope);
          float yaw=(right ? actorPivot.z : actorPivot.w)*(1.-smoothstep(.125,.26,position.y));
          objectNormal.xz=cos(yaw)*objectNormal.xz+sin(yaw)*vec2(objectNormal.z,-objectNormal.x);
        }
      `);
  };
  return material;
}

// Derive the direction of each lock from the centres of its neighbouring
// triangular rings. Read actual connections so a tip cannot use the next root.
function groomAxis(positions,part,index) {
  const first=part.indexOf(7),axis=new Int8Array(positions.length);
  if(first<0)return axis;
  const linked=new Uint8Array(part.length);
  for(let k=0;k<index.length;k+=3){
    const i=index[k];
    if(part[i]!==7)continue;
    const low=Math.min(i,index[k+1],index[k+2]);
    linked[low-(low-first)%3]=1;
  }
  for(let i=first;part[i]===7;i+=3){
    const j=i*3;
    const a=linked[i-3]?j-9:j,b=linked[i]?j+9:j;
    const x=positions[b]+positions[b+3]+positions[b+6]-positions[a]-positions[a+3]-positions[a+6];
    const y=positions[b+1]+positions[b+4]+positions[b+7]-positions[a+1]-positions[a+4]-positions[a+7];
    const z=positions[b+2]+positions[b+5]+positions[b+8]-positions[a+2]-positions[a+5]-positions[a+8];
    const m=127/Math.max(Math.hypot(x,y,z),.0001);
    for(let k=j;k<j+9;k+=3){
      axis[k]=Math.round(m*x);axis[k+1]=Math.round(m*y);axis[k+2]=Math.round(m*z);
    }
  }
  return axis;
}

function fitFace(positions,colors,part,index){
  // The head and two eye meshes share a motion channel. Find the first
  // component boundary from triangle connectivity at either level of detail.
  const first=part.indexOf(6);
  if(first<0)return;
  let stop=first;
  while(part[stop]===6)stop++;
  const links=new Int32Array(stop-first);
  for(let k=0;k<index.length;k+=3){
    const i=index[k];
    if(i<first||i>=stop)continue;
    const lo=Math.min(i,index[k+1],index[k+2])-first;
    links[lo]=Math.max(links[lo],i,index[k+1],index[k+2]);
  }
  let last=first;
  for(let i=first;i<=last;i++) last=Math.max(last,links[i-first]);
  const G=t=>Math.exp(-t*t);
  for(let i=first;i<part.length;i++){
    if(part[i]!==6)continue;
    const j=i*3;
    // Inverse of the export axes and skull rotation in face030.py, in mm.
    const u=positions[j]*1000,v=112-positions[j+2]*1000,w=positions[j+1]*1000-1546;
    const x=.991913*u-.116281*v+.050867*w;
    const y=.103543*u+.973159*v+.205525*w-112;
    const z=-.073400*u-.198596*v+.977329*w+1546;
    const a=Math.abs(x),s=Math.tanh(x/5);
    const front=ease((-y-141)/45),jaw=ease((-y-112)/58)*ease((z-1463)/37);
    const orbit=front*G(((a-32)/22)**2),lip=front*G((z-1552)/11);
    const dx=s*(jaw*(-3.65*G((a-60)/20)*G((z-1566)/47)+1.45*G((a-22)/13)*G((z-1504)/18))
      +front*(1.18*G((a-15)/7)*G((z-1583)/7)-.83*G((a-8)/6)*G((z-1604)/15))-.94*lip*G((a-27)/10));
    const dy=front*(2.55*G((a-45)/18)*G((z-1569)/28)-1.42*G((a-19)/16)*G((z-1518)/19)
      -1.45*G(x/9)*G((z-1607)/15)-.80*G((a-13)/6)*G((z-1583)/7))
      -orbit*(.79*G((z-1629)/4.8)+.52*G((z-1611)/6)) -lip*1.16*G((z-1549)/6)*G(x/20);
    const dz=jaw*ease((1610-z)/55)*(3.0*G(a/58)+.8*G((z-1496)/14))+.83*front*G(x/18)*G((z-1587)/13)
      +orbit*(1.74*G((a-31)/10)*G((z-1623)/5)-1.28*G((a-46)/7)*G((z-1619)/7)+(2.05*G((a-23)/14)-2.1*G((a-49)/12))*G((z-1640)/9))
      +lip*(1.22*Math.tanh((z-1552)/4)*G(x/20)-(1.6+.34*s)*G((a-27)/10));
    positions[j]+=(.991913*dx+.103543*dy-.073400*dz)*.001;
    positions[j+1]+=(.050867*dx+.205525*dy+.977329*dz)*.001;
    positions[j+2]-=(-.116281*dx+.973159*dy-.198596*dz)*.001;
    if(i>last&&i<stop){
      // Pack corneal coordinates into the eye's colour slots. The low-poly
      // material boundaries otherwise create jagged, misaligned pupils.
      colors[j]=x-31.3*s;
      colors[j+1]=z-1619.22+1.06*s;
      colors[j+2]=1;
    }else if(i<=last){
      // Preserve the original albedo. Carry short stubble along the jaw
      // through minification, without drawing a hard line on the upper lip.
      const beard=jaw*ease((1547+29*ease((a-13)/49)-z)/24)*ease((z-1476)/33);
      const warm=front*G((z-1565)/9)*G(x/22);
      const lid=.35*orbit*G((z-1622.1+.011*(a-29)**2)/2.15);
      const bridge=front*.12*G(x/8)*G((z-1605)/18);
      const ala=front*.32*G((a-12)/5)*G((z-1579)/3.7);
      const cheek=front*G((z-1590)/20)*G((a-42)/17);
      colors[j]*=1+bridge-ala-lid-.25*beard+.09*warm-.075*cheek;
      colors[j+1]*=1+bridge-ala-lid-.18*beard+.10*warm+.055*cheek;
      colors[j+2]*=1+bridge-ala-lid-.10*beard+.11*warm+.05*cheek;
    }
  }
}

async function geometry() {
  const response=await fetch(new URL('./actor064.bin',import.meta.url));
  if(!response.ok) throw new Error('Character load failed '+response.status);
  const bytes = restoreMesh(await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const [count,faces]=new Uint32Array(bytes,0,2);
  const Index=count<65536?Uint16Array:Uint32Array;
  const end=8+count*13;
  if(bytes.byteLength!==end+faces*3*Index.BYTES_PER_ELEMENT) throw new Error('Incomplete character mesh');
  const g=new THREE.BufferGeometry();
  const positions=Float32Array.from(new Int16Array(bytes,8,count*3),v=>v/16000);
  const normals=new Int8Array(bytes,8+count*6,count*3);
  const colors=Float32Array.from(new Uint8Array(bytes,8+count*9,count*3),v=>(v/255)**2);
  g.setAttribute('position',new THREE.BufferAttribute(positions,3));
  g.setAttribute('normal',new THREE.BufferAttribute(normals,3,true));
  g.setAttribute('color',new THREE.BufferAttribute(colors,3));
  g.setAttribute('actorPart',new THREE.BufferAttribute(new Uint8Array(bytes,8+count*12,count),1));
  // The exported groom uses triangular cross-sections. Broaden the
  // lower bends, taper the last few millimetres, then tuck the ends in.
  // Apply once to rest coordinates so the shadow mesh follows every curl.
  const part=g.getAttribute('actorPart').array;
  for(let i=part.indexOf(7);i>=0&&part[i]===7;i+=3){
    const j=3*i;
    const x=(positions[j]+positions[j+3]+positions[j+6])/3;
    const y=(positions[j+1]+positions[j+4]+positions[j+7])/3;
    if(y>1.67){
      const cap=.006*ease((y-1.70)/.054);
      for(let k=j;k<j+9;k+=3)positions[k+1]+=cap;
      continue;
    }
    const z=(positions[j+2]+positions[j+5]+positions[j+8])/3;
    const radius=Math.hypot(positions[j]-x,positions[j+1]-y,positions[j+2]-z);
    const curl=ease((1.59-y)/.128);
    const curlBend=.0057*ease((1.694-y)/.088)*Math.sin(75*y+21*x-28*z);
    // Keep finer guides as flyaways. Let the thicker locks carry the volume.
    const body=ease((radius-.0018)/.0016);
    const endCurl=ease((.0056-radius)/.004)*curl;
    // Shorten the projected width at the nape and taper the last two
    // bends. The cloth-casting mesh uses the same rest coordinates.
    const back=ease((.115-z)/.092);
    const collar=back*ease((1.537-y)/.135);
    const arc=collar*Math.sin(83*y-28*z+17*x);
    const extra=.0056*curl*body*(1.-.55*endCurl)*(1.-.13*collar);
    const tuck=ease((1.484-y)/.084);
    const nape=ease((1.505-y)/.085)*ease((.138-Math.abs(x))/.094)*ease((.11-z)/.10);
    const tip=curl*(1-ease((radius-.0012)/.0005))*(.37*ease((radius-.00046)/.00036)+.26*tuck*tuck);
    for(let k=j;k<j+9;k+=3){
      positions[k]+=normals[k]*extra/127+curlBend-.094*x*tuck-.024*x*collar+.005*arc+.0035*nape*Math.sin(y*121+z*48)+.002*endCurl*Math.sin(i*1.35)+tip*(positions[k-9]-x);
      positions[k+1]+=normals[k+1]*extra/127+.005*tuck-.020*nape-.001*arc-.002*endCurl*Math.sin(i*2.91)+tip*(positions[k-8]-y);
      positions[k+2]+=normals[k+2]*extra/127-.57*curlBend+.006*tuck-.001*endCurl-.003*collar+.005*arc+tip*(positions[k-7]-z);
    }
  }
  const index=new Index(bytes.slice(end));
  fitFace(positions,colors,part,index);
  g.setIndex(new THREE.BufferAttribute(index,1));
  g.setAttribute('strand',new THREE.BufferAttribute(groomAxis(positions,part,index),3,true));
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.885,.085),1.10);
  return g;
}

const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
export async function loadActor(){
  const group=new THREE.Group();
  group.name='Mo | v043';
  const u={};
  for(const k of ['actorMotion','actorBody','actorRight','actorLeft','actorPivot','actorFabric'])u[k]={value:new THREE.Vector4()};
  for(const k of ['actorSteps','actorLook'])u[k]={value:new THREE.Vector2()};
  const mat=deform(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}),u);
  // Thin patches and cuffs need front-face shadow casting as well.
  mat.shadowSide=THREE.DoubleSide;
  const mesh=new THREE.Mesh(await geometry(),mat);
  mesh.customDepthMaterial=deform(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),u);
  mesh.castShadow=mesh.receiveShadow=true;
  group.add(mesh);
  const feet=[{},{}];
  const soles=[new THREE.Vector4(),new THREE.Vector4()];
  const fabric=u.actorFabric.value;
  fabric.set(0,0,0,0);
  let trailing=0,twist=0;
  let last=0, steer=0, moving=0, restPhase=null, settling=0, extraCycles=0, lateral=0, lastPivot=0;
  function pose(distance=0,speed=0,turnRate=0,time=0) {
    if(time<last){
      // Restarting the garden also resets the accumulated step and turn state.
      trailing=twist=0;
      fabric.set(0,0,0,0);
      last=0;steer=0;moving=0;restPhase=null;settling=0;extraCycles=0;lateral=0;lastPivot=0;
      for(const foot of feet)foot.valid=false;
    }
    const dt=Math.min(.12,Math.max(0,time-last));last=time;
    steer+=(Math.max(-1,Math.min(1,turnRate*.55))-steer)*(1-Math.exp(-dt*8));
    moving+=(ease(Math.abs(speed)/.43)-moving)*(1-Math.exp(-dt*12));
    // The body travels around the deck even at zero wheel speed. Use a
    // single clock for walking and side steps so one sole always carries load.
    const forward=Math.abs(speed)/.68;
    const cadence=Math.max(forward,Math.min(2.69,Math.abs(turnRate)*1.24));
    if(restPhase!==null && cadence>=.14){
      // Resume at the settled pose. Start a stationary pivot with the
      // outside shoe so the other leg can support the first transfer.
      const prior=distance/.68-forward*dt+extraCycles;
      const blend=lateral>.01?ease(settling):settling;
      extraCycles+=(restPhase-prior)*blend;
      // A gradual turn starts slowly. Only switch feet if the deck is
      // stationary, so a forward push preserves the opening stagger.
      // Never swap legs until both shoes have landed. A half-cycle
      // change in mid-air also flips the upper-body sway in one frame.
      const grounded=Math.abs((restPhase-prior)*(1-blend))<.01 && moving<.1;
      if(grounded && Math.abs(turnRate)>.1 && forward<.001 && Math.sign(turnRate)*Math.cos(restPhase*2*Math.PI)>0)extraCycles+=.5;
      restPhase=null;
      settling=0;
    }
    extraCycles+=dt*(cadence-forward);
    const cycles=distance/.68+extraCycles;
    // Finish a stop at the nearer double-contact phase.
    if(cadence<.14){
      if(restPhase===null)restPhase=Math.round(2*cycles)*.5;
      // A lateral step should ease down rather than snap to the floor.
      settling=lateral>.01?Math.min(1,settling+dt/.17):1-(1-settling)*Math.exp(-dt*19);
    }
    const resolved=cycles+((restPhase??cycles)-cycles)*(lateral>.01?ease(settling):settling);
    const p=resolved-Math.floor(resolved), a=2*Math.PI*p;
    if(cadence>=.14) lateral+=(1-forward/cadence-lateral)*(1-Math.exp(-dt*14));
    const sway=-Math.sin(a)*(1-.23*lateral)-.24*steer;
    const rise=Math.sin(a)**2*(1-.45*lateral), turn=-Math.cos(a)*moving;
    u.actorMotion.value.set(sway,rise,moving,turn);
    // The loose edge lags the hips. Store residual sway and torso
    // rotation separately so the cotton relaxes after a steering change.
    trailing+=(sway-trailing)*(1-Math.exp(-dt*12));
    twist+=(turn+.58*steer-twist)*(1-Math.exp(-dt*16));
    fabric.x=Math.max(-1,Math.min(1,trailing-sway));
    fabric.y=Math.max(-1,Math.min(1,twist));
    u.actorBody.value.set(moving*Math.sin(2*a-.8),.014*sway,.010*rise-.003*moving+.002*(1-moving)*Math.sin(time*2.55),.018*moving);
    u.actorLook.value.set(.275*steer+.016*Math.sin(time*1.89),.065*moving+.020*Math.sin(time*2.91));
    const {x,z}=group.position, heading=group.rotation.y;
    const c=Math.cos(heading), s=Math.sin(heading);
    // Preserve the last pivot's lift envelope as the shoe lands.
    if(cadence>=.14)lastPivot=ease((Math.abs(turnRate)-.45)/1.5);
    const pivot=lastPivot;
    // Aim at mid-stance, a quarter cycle ahead. As the operator turns
    // around the deck 1.05 m away, step in 18.5 cm on a full pivot.
    const ahead=Math.min(.12,.25/Math.max(.2,cadence));
    const lead=ahead*turnRate;
    const rs=Math.sin(lead),rc=Math.cos(lead);
    for(let i=0;i<2;i++) {
      const foot=feet[i], side=i?-1:1, baseX=.10*side, baseZ=i?.170:-.169;
      const t=Math.min(1,Math.max(0,(2*p-i-.05+.05*pivot)/(.91+.09*pivot)));
      const flex=Math.sin(Math.PI*t)**2;
      const angle=flex*(.275*Math.cos(Math.PI*(t+.07))+.045)*(1-.7*lateral),sn=Math.sin(angle);
      const lift=(.043-.009*pivot)*flex+.023*pivot*ease(flex/.44)+.208*Math.max(0,sn)+.092*Math.max(0,-sn);
      const cm=Math.cos(angle)-1;
      // Reproject the loaded ankle from world space. During swing, reach
      // into the turn and shorten the fore/aft stride in proportion to it.
      const strideZ=baseZ-.68*(p-ease(t));
      const aimZ=strideZ*(1-pivot)+pivot*(1.05-.865*rc-.17*side*rs+.44*speed*ahead);
      const dx=foot.x-x, dz=foot.z-z;
      const reset=!foot.valid || dx*dx+dz*dz>.55*.55;
      const release=reset?1:ease((flex-.12+.025*pivot)/(.40-.36*pivot));
      const holdX=reset?baseX:c*dx-s*dz;
      const holdZ=reset?aimZ:s*dx+c*dz;
      const holdYaw=reset?0:foot.heading-heading;
      // Recover the original forward stride at the next full swing.
      if(reset || cadence<.14 || Math.abs(turnRate)>.02 || lateral>.01)foot.walk=false;
      else if(flex>.5)foot.walk=true;
      // Bound the ankle reach, yaw and swing speed on sudden reversals.
      const aimX=baseX+side*Math.max(-.031,Math.min(.228,.075*pivot-side*.8*rs));
      const swingLimit=5.2*dt/Math.max(.001,Math.hypot(aimX-holdX,aimZ-holdZ));
      // A stopped deck should not drag an airborne foot to a new
      // horizontal target as its step winds down.
      const rate=reset?1:cadence<.14&&lateral>.01?0:Math.min(foot.walk?1:release,swingLimit);
      const reach=side*Math.max(-.031,Math.min(.228,side*(holdX-baseX+(aimX-holdX)*rate)));
      const ankleZ=Math.max(-.218,Math.min(.218,holdZ+(aimZ-holdZ)*rate));
      const yaw=Math.max(-.26,Math.min(.26,holdYaw*(1-rate)+.65*lead*rate));
      foot.x=x+c*(baseX+reach)+s*ankleZ;
      foot.z=z-s*(baseX+reach)+c*ankleZ;
      foot.heading=heading+yaw;
      foot.valid=true;
      u.actorPivot.value.setComponent(i,reach).setComponent(i+2,yaw);
      (i?u.actorLeft:u.actorRight).value.set(baseZ-ankleZ,lift,sn,cm);
      u.actorSteps.value.setComponent(i,flex*(1-.45*lateral));
      // Twill holds the knee crease briefly after extension.
      const bend=u.actorSteps.value.getComponent(i), held=fabric.getComponent(i+2);
      fabric.setComponent(i+2,held+(bend-held)*(1-Math.exp(-dt*(bend>held?32:16))));
      // Local position, ground contact and heading for the turf. Sample
      // each outsole 6 cm ahead of the ankle and 7.6 cm below the pivot.
      const along=.06*(1+cm)-.076*sn;
      const height=lift-.06*sn-.076*cm;
      soles[i].set(baseX+reach+along*Math.sin(yaw),ankleZ+along*Math.cos(yaw),
        1-ease(height/.047),yaw);
    }
    return resolved*.68;
  }
  pose();
  for(const foot of feet)foot.valid=false;
  return {group,pose,soles};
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

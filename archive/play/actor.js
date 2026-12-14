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
uniform vec2 actorEyes;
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
        float side=sign(q.x),across=abs(q.x);
        float panel=smoothstep(.07,.178,across)*(1.-smoothstep(.242,.284,across));
        panel*=smoothstep(.966,1.118,q.y)*(1.-smoothstep(1.228,1.364,q.y));
        panel*=1.-smoothstep(.036,.138,q.z);
        vec2 dz=vec2(46.,62.);
        vec2 dx=side*vec2(23.,-18.);
        vec2 fold=(q.y-vec2(1.133,1.218))*dz+(across-.176)*side*dx;
        fold+=vec2(.52,-.33)*actorFabric.y*side;
        vec2 soft=1./(1.+fold*fold);
        vec2 relief=vec2(-.0042,.0027)*panel*soft;
        vec2 slopeArm=-2.*fold*soft*relief;
        return vec3(height.x+height.y+relief.x+relief.y,dot(grad,scale)+dot(slopeArm,dx),dot(grad,slope)+dot(slopeArm,dz));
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
        if(actorPart<6.5 && actorEyes.y>0.){
          // Close the lid aperture in the local frame of fitFace.
          vec3 uv=vec3(p.x,.112-p.z,p.y-1.546)*1000.;
          float u=dot(uv,vec3(.99191,-.11628,.05087));
          float v=dot(uv,vec3(-.07340,-.19860,.97733))-73.+sign(u);
          float corner=abs(u)-31.;
          float upper=smoothstep(.164,.194,p.z)*(1.-smoothstep(9.,19.,abs(corner)));
          float fold=clamp(v+2.+.006*corner*corner,-4.,8.);
          float drop=fold*upper*actorEyes.y*(1.-smoothstep(6.,18.,abs(v)));
          p-=drop*vec3(-.0000734,.00097733,.00019860);
        }
        // Ease neck rotation toward the collar, hold the roots of the groom.
        vec3 q=p-vec3(0.,1.546,.112);
        float neck=smoothstep(1.46,1.533,z);
        vec2 a=actorLook*neck;
        float raise=.163*neck;
        p.yz+=vec2(raise*q.z,-raise*q.y)-.5*raise*raise*q.yz;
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
  material.customProgramCacheKey=()=> 'garden-eye-085';
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    if(material.isMeshStandardMaterial){
      // Anchor texture to rest coordinates. It should move with the surface and
      // disappear at a distance, especially when the camera pulls out on phones.
      // vSurface holds the light angle and an offset for each part.
      // On the trousers the offset follows the outer seam. On the groom
      // it records how close the surface is to the silhouette.
      const rest='varying vec4 vCloth; varying vec2 vSurface; varying float vFibre; varying float vComb; varying float vFront085;\n';
      shader.vertexShader='attribute vec3 strand;\n'+rest+shader.vertexShader.replace('#include <color_vertex>',`
        #include <color_vertex>
        vCloth=vec4(position,actorPart);
        vComb=float(gl_VertexID%3); vFront085=0.;
        // Follow the larger shape of the curl mass through a turn.
        vSurface=vec2(0.);vFibre=0.;
        if(actorPart>5.5&&actorPart<6.5&&color.b>.99){
          vSurface=color.rg;
          vFibre=1.;
          vColor.rgb=vec3(.285,.259,.230);
        }else if(actorPart>5.5&&actorPart<6.5){
          vComb=dot(normal,vec3(-.103543,-.205525,.973159));
          vec3 local=vec3(position.x,.112-position.z,position.y-1.546);
          vSurface=vec2(dot(local,vec3(.99191,-.11628,.05087)),
                        dot(local,vec3(-.07340,-.19860,.97733)))*1000.;
          vFibre=-smoothstep(.015,.068,-dot(local,vec3(.10354,.97316,.20553)));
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
        if(actorPart<1.5){
          vSurface.x=dot(mat3(modelMatrix)*vec3(position.x,0.,position.z-.04),vec3(.891,.3896,-.2332));
        }
        if(actorPart>6.5){
          vec3 radial=vec3(position.x,max(position.y-1.606,0.),position.z-.080);
          vec3 envelope=normalize(mat3(modelMatrix)*(radial*vec3(8.2,5.2,7.9)));
          vec3 toEye=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
          // The direction of each curl controls where it catches the light.
          vec3 axis=mat3(modelMatrix)*strand;
          vec3 halfVector=normalize(toEye+vec3(.891,.3896,-.2332));
          vFibre=dot(axis,halfVector); vFront085=smoothstep(-.68,.19,dot(toEye,mat3(modelMatrix)[2]));
          vSurface=vec2(dot(envelope,vec3(.891,.3896,-.2332)),1.-max(dot(envelope,toEye),0.));
        }
      `);
      shader.fragmentShader='uniform sampler2D actorPigment; uniform vec2 actorEyes;\n'+rest+shader.fragmentShader.replace('#include <opaque_fragment>',`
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
            // The panel is lit by a large sky and a narrower sun to camera left.
            // A broad, model-space gradient carries the light across the back
            // instead of switching from ivory to blue at the shadow-map edge.
            float softSide=smoothstep(-.097,.145,vSurface.x);
            vec3 skyBounce=mix(vec3(.42,.48,.55),vec3(.639,.602,.539),softSide);
            float backPanel=rearLight*(1.-arm*.66)*(1.-napeShadow);
            outgoingLight=mix(outgoingLight,vec3(.463,.487,.498),.165*rearLight);
            outgoingLight=mix(outgoingLight,skyBounce,.22*backPanel);
            outgoingLight+=vec3(.014,.018,.022)*arm*(1.-occlusion);
            outgoingLight*=mix(vec3(1.),vec3(.90,.98,1.015),occlusion);
            // Sleeve seam at the back edge of the armhole. Suppress the line
            // where the sampling footprint exceeds the width of the seam.
            float seamY=clamp((q.y-1.15)/.238,0.,1.);
            float dart=abs(q.x)-(.225-.012*(1.-seamY))+.008*(q.z-.095);
            float seamBand=arm*smoothstep(1.138,1.264,q.y)*(1.-smoothstep(.084,.20,q.z));
            float thread=1.-smoothstep(.0006,.0026+min(.006,coverage.x),abs(dart));
            outgoingLight*=1.-.070*thread*seamBand;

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
            outgoingLight+=skin*vec3(.006,.013,.011)*top;
          outgoingLight+=skin*vec3(.052,.043,.029)*top*rim;
        }else if(kind>5.5&&kind<6.5){
          vec3 refPos=vec3(q.x,.112-q.z,q.y-1.546)*1000.;
          float D=dot(refPos,vec3(-.103543,-.973159,-.205525));
          float X=dot(refPos,vec3(.991913,-.116281,.050867));
          float Z=dot(refPos,vec3(-.073400,-.198596,.977329));
          vec2 photo=vec2(437.,570.)+vec2(X,73.-Z)*(1840./(872.-D));
          float ear077=smoothstep(74.,86.,abs(X))*(1.-smoothstep(18.,37.,D))*smoothstep(-6.,6.,Z);
          if(ear077>.01){
            photo.x=437.+abs(photo.x-437.)+(X<0.?15.:0.);
            photo.x-=.36*max(0.,D-4.);
          }
          vec2 uv077=(photo-vec2(248.,352.))/vec2(432.,544.);
          // Corneal colour and reflection have an independent horizontal axis.
          if(vFibre>.5)uv077.x-=actorEyes.x*2.36/432.;
          // Compensate for loss of small features at the gameplay distance.
          float far077=smoothstep(1.25,2.45,length(vViewPosition));
          vec4 detail=texture2D(actorPigment,uv077,-.74*far077);
          // Use the neighbouring lid tone around a closed eye. The animated
          // cornea alone should carry the pupil, even in a partial blink.
          vec2 eyeLocal=vec2(abs(photo.x-436.)-76.,photo.y-570.);
          float band077=(1.-smoothstep(22.,40.,abs(eyeLocal.x)))*
                     (1.-smoothstep(4.,11.,abs(eyeLocal.y-.007*eyeLocal.x*eyeLocal.x)));
          if(vFibre<.5&&actorEyes.y>.01){
            vec2 lidUV=vec2(uv077.x,(198.+.007*eyeLocal.x*eyeLocal.x)/544.);
            detail=mix(detail,textureLod(actorPigment,lidUV,.25),band077*actorEyes.y);
          }
          // Recover local contrast lost to filtering in the small pigment field.
          // Work in premultiplied space near the edge of the face.
          float footprint083=clamp(log2(max(.001,span*240.)),0.,2.65);
          vec4 soft083=textureLod(actorPigment,uv077,1.43+footprint083);
          vec3 albedo=detail.rgb/max(.005,detail.a);
          float clarity083=smoothstep(.66,.98,detail.a)*smoothstep(.6,.98,soft083.a);
          vec3 high083=albedo-soft083.rgb/max(.005,soft083.a);
          albedo+=clamp(high083,vec3(-.070),vec3(.056))*
                   (.395-.16*far077)*clarity083*(1.-band077*actorEyes.y);
          albedo=pow(max(vec3(0.),(albedo+.055)/1.055),vec3(2.4));
          if(vFibre>.5){
            // Use projected iris centres throughout. Mixing gaze coordinates
            // used to leave a second catchlight and a ghost pupil on turns.
            vec2 eye085=vec2(photo.x-(X<0.?360.:511.),photo.y-(X<0.?569.:568.))/2.36;
            eye085.x-=actorEyes.x;
            float aa085=clamp(span*340.,.4,2.1);
            float d085=length(eye085);
            float iris085=1.-smoothstep(5.93-aa085,5.93+aa085,d085);
            float pupil085=smoothstep(2.53-aa085,2.53+aa085,d085);
            float band085=1.-smoothstep(4.44,5.96,d085);
            float down085=smoothstep(-3.2,4.8,eye085.y);
            vec3 brown085=vec3(.007,.003,.002)+vec3(.051,.018,.010)*pupil085*band085*(.57+down085);
            float lid085=eyeLocal.y+11.8-.012*eyeLocal.x*eyeLocal.x;
            float shade085=(.42+.58*smoothstep(.0,12.,lid085))*(1.-.42*smoothstep(9.,16.,abs(vSurface.x)));
            vec3 white085=vec3(.268,.227,.214)*(.82+.16*sun);
            vec3 cornea085=mix(white085,brown085,iris085)*shade085;
            float lidBase085=eyeLocal.y-.11*eyeLocal.x;
            float blend085=smoothstep(1.,8.,lid085)*(1.-smoothstep(18.,36.,abs(eyeLocal.x)))
                          *(1.-smoothstep(3.,11.,lidBase085));
            outgoingLight=mix(albedo*(.97+.11*sun),cornea085,(.04+.54*blend085)*(1.-.4*far077));
            vec2 shine085=(eye085+vec2(1.63,1.51))*vec2(.63,1.25);
            float sky085=exp2(-dot(shine085,shine085)/(.43+aa085*.4));
            outgoingLight+=vec3(.205,.259,.31)*sky085*(1.-.74*far077);
            outgoingLight=mix(outgoingLight,vec3(.056,.021,.014),smoothstep(.57,.94,actorEyes.y));
            outgoingLight=mix(outgoingLight,albedo,smoothstep(8.,11.,lidBase085));
          }else{
            float x=vSurface.x, a=abs(x), z=vSurface.y+1546.;
            float w=-vFibre;
            float aa=clamp(span*280.,.35,2.3);
            float dx=a-30.;
            float s=sign(x);
            vec3 skin=mix(outgoingLight,diffuseColor.rgb,.24)*vec3(1.21,1.22,1.19);
            vec3 old=mix(outgoingLight,diffuseColor.rgb,.20)*vec3(1.20,1.24,1.20);
            // Soft occlusion and colour around the eye socket and nose.
            float lid=z-1623.6+.024*dx*dx+.86*s;
            float eye=1.-smoothstep(12.,19.,abs(dx));
            skin*=1.-eye*(.87*exp2(-lid*lid/(5.+aa))+.45*exp2(-pow(abs(lid-6.),2.)/2.8)
                        +.37*exp2(-pow(abs(lid+9.-.039*dx*dx),2.)/8.));
            skin*=1.-.29*eye*exp2(-.005*(lid-4.)*(lid-4.));
            float cheek=exp2(-.0028*(a-42.)*(a-42.)-.006*(z-1599.)*(z-1599.));
            float noseTip=exp2(-.019*x*x-.045*(z-1589.)*(z-1589.));
            skin+=vec3(.052,.019,.012)*cheek+vec3(.119,.078,.058)*noseTip;
            float bridge=exp2(-.016*x*x-.0027*(z-1605.)*(z-1605.));
            skin+=vec3(.052,.030,.022)*bridge;
            float nose=z-1582.-.26*(a-11.);
            float nostril=exp2(-.066*(a-11.)*(a-11.)-nose*nose/(1.9+aa));
            skin*=1.-.86*nostril-.19*exp2(-.049*(a-18.)*(a-18.)-.023*nose*nose);
            // Shaped brows with an arched tail and feathered inner edge.
            vec3 cell=floor(vec3(q.x+.21*q.y*sign(x),q.y,q.z)*vec3(1290.,476.,710.));
            vec3 h=fract(cell*vec3(.1031,.11369,.13787));
            h+=dot(h,h.yzx+19.19);
            float grain=(fract((h.x+h.y)*h.z)-.5)*(1.-smoothstep(.0014,.005,span));
            float bow=z-1644.4+.014*(a-26.)*(a-26.)+.45*s;
            float width=mix(5.0,2.1,smoothstep(24.,54.,a));
            float brow=smoothstep(7.,17.,a)*(1.-smoothstep(44.,56.,a));
            brow*=1.-smoothstep(.15*width,width*1.46+aa,abs(bow+grain*1.6));
            skin=mix(skin,vec3(.019,.010,.007),brow*(.91+.19*grain));
            // Connected short beard with cheek taper, lighter skin below the lip.
            float jaw=(1.-smoothstep(-17.,17.,z-1526.-.013*a*a))*smoothstep(1484.,1502.,z);
            float chin=exp2(-.001*x*x-.003*(z-1515.)*(z-1515.));
            float upper=exp2(-.000015*pow(a,3.)-.022*pow(abs(z-1566.+.012*a*a),2.));
            float corner=exp2(-.031*(a-30.)*(a-30.)-.006*(z-1550.)*(z-1550.));
            float soul=exp2(-.011*x*x-.035*(z-1539.)*(z-1539.));
            float beard=min(.77,.57*jaw+.18*chin+.61*upper+.46*soul+.14*corner);
            skin=mix(skin,vec3(.020,.014,.013),beard*(1.+grain*.41));
            float lip=z-1553.1-.001*a*a+.32*s+.41*exp2(-.05*x*x);
            float mouth=1.-smoothstep(21.,32.,a);
            float rose=exp2(-.016*lip*lip)*mouth;
            skin=mix(skin,skin*vec3(1.1,.53,.65),rose);
            skin+=vec3(.048,.017,.017)*exp2(-.13*(lip+4.)*(lip+4.)-.004*x*x);
            skin*=1.-.22*exp2(-.004*x*x-.073*(lip+11.)*(lip+11.));
            skin*=1.-.74*exp2(-lip*lip/(1.35+aa))*mouth;
            float mole=exp2(-.68*(x+24.)*(x+24.)-.59*(z-1579.)*(z-1579.));
            float cap=exp2(-.00082*pow(abs(z-1715.+.0038*x*x),2.));
            float side=smoothstep(44.,85.,a)*smoothstep(1545.,1640.,z);
            skin*=1.-.51*mole+.045*grain-.31*cap-.24*side;
            skin*=.92+.31*smoothstep(-.45,.70,incidence);
            skin+=vec3(.017,.008,.004)*sun;
            vec3 diffuse077=albedo;
            float flank=smoothstep(36.,68.,abs(X));
            float jawline=1.-smoothstep(-41.,-5.,Z);
            float wrap=max(flank,jawline)*(1.-smoothstep(24.,53.,Z));
            float strength=mix(smoothstep(31.,65.,D),smoothstep(36.,88.,D)*smoothstep(-.02,.54,vComb),wrap);
            float faceWeight=detail.a*strength;
            float light084=smoothstep(-.64,.87,incidence);
            float earLight=.55+.45*light084;
            float outer=smoothstep(73.,84.,abs(X))*(1.-smoothstep(13.,36.,D));
            float redSun=smoothstep(-12.,38.,X);
            float relight=.85+.35*light084+.13*worldN.y;
            relight=mix(relight,1.0,.75*band077);
            // Reduce the baked gradient on the sunward half. Diffuse sky fills
            // the other side even as the head turns away from direct light.
            relight*=1.13-.205*redSun;
            vec3 tonal=diffuse077*relight*vec3(1.04,.987,.98);
            vec3 border=mix(old,skin,w)*vec3(1.34,1.22,1.17);
            float baseBeard=1.-smoothstep(-40.,-6.,Z-.42*abs(X));
            float neck077=1.-smoothstep(-67.,-16.,Z);
            float whiskers077=baseBeard*smoothstep(45.,74.,D)*(1.-neck077);
            float collarAO=.86+.16*smoothstep(-99.,-64.,Z);
            float chinShadow=smoothstep(-92.,-44.,Z+.004*X*X)*(1.-smoothstep(10.,56.,abs(X)));
            float tendon=exp2(-.006*pow(abs(abs(X)-27.+.20*(Z+73.)),2.));
            vec3 neckTone=mix(vec3(.245,.090,.060),vec3(.565,.203,.123),mix(smoothstep(-46.,51.,X),light084,.72));
            vec3 neck077Color=neckTone*(.955+.24*sun+.085*grain+.115*worldN.y)*collarAO*(1.-.44*chinShadow+.085*tendon);
            border=mix(border,neck077Color,.77*neck077*(1.-smoothstep(37.,78.,D)));
            border*=1.+.54*whiskers077*grain-.18*whiskers077;
            float sideBeard=smoothstep(35.,61.,abs(X))*(1.-smoothstep(-16.,16.,Z-.3*abs(X)))*smoothstep(14.,58.,D)*smoothstep(-50.,-25.,Z);
            border*=1.+sideBeard*(.42*grain-.1);
            vec3 smallBeard=vec3(.410,.276,.218);
            float micro=smoothstep(38.,61.,abs(X))*smoothstep(-51.,-15.,Z)*(1.-smoothstep(18.,48.,Z));
            border=mix(border,smallBeard*smallBeard*(.85+.47*grain),micro*.18);
            float taper=smoothstep(761.,862.,photo.y+.003*(photo.x-435.)*(photo.x-435.));
            border*=1.-.34*taper*smoothstep(47.,71.,D);
            float root=smoothstep(116.,163.,Z+.009*X*X);
            tonal*=1.-.52*root;
            float shadowHair=smoothstep(141.,158.,Z+.009*X*X);
            border*=1.-.54*shadowHair;
            float underJaw=1.-smoothstep(-46.,-25.,Z-.010*X*X);
            tonal*=1.-.35*underJaw;
            tonal=mix(tonal,border,.25*smoothstep(56.,78.,abs(X)));
            border=mix(border,earLight*vec3(.54,.170,.107)*(.91+.13*sun+.08*grain),outer*.82);
            border=mix(border,earLight*diffuse077,ear077*detail.a*.79);
            outgoingLight=mix(border,tonal,faceWeight);
            // In the garden-wide shot, return the large-scale colour to the
            // player's outdoor light so the skin sits with the arms and neck.
            vec3 distanceLight=vec3(.57,.68,.77)+vec3(.14,.12,.11)*sun;
            outgoingLight*=mix(vec3(1.),distanceLight,far077);
            outgoingLight=mix(outgoingLight,skin,.12*far077*faceWeight);
            // Skin pass 082. Keep the eye sockets, brows, lids and corneas
            // intact. Correct the warm bias most on the sunward cheek.
            float socket082=(1.-smoothstep(21.,33.,abs(abs(X)-32.)))
                           *(1.-smoothstep(24.,39.,abs(Z-79.)));
            float side082=smoothstep(42.,77.,abs(X));
            float shade082=1.-smoothstep(-.5,.8,incidence);
            float cool082=.52+.29*redSun+.19*sun;
            vec3 tone082=outgoingLight*mix(vec3(1.),vec3(.876,1.008,1.109),cool082);
            // Sky reflection and softer shade across the cheekbone. Colour
            // remains attached to the moving surface as the player turns.
            tone082*=1.+.062*worldN.y+.044*(sun-.5)-.068*side082*shade082;
            tone082+=vec3(.0026,.0041,.0056)*shade082*(.45+.55*rim);
            // Carry the short beard from the chin onto the cheeks. The
            // existing strand noise is already filtered for pixel coverage.
            float sideJaw082=smoothstep(15.,49.,abs(X));
            float line082=-16.+.0125*X*X;
            float growth082=(1.-smoothstep(line082-15.,line082+15.,Z))
                            *smoothstep(-58.,-31.,Z)*smoothstep(9.,51.,D);
            growth082*=(1.-.81*outer)*(1.-.5*smoothstep(53.,76.,abs(X)));
            float beard082=growth082*(.67+.33*sideJaw082);
            tone082*=1.-beard082*(.094+.062*far077-.29*grain);
            // Preserve a lighter strip below the lip and blend the short
            // upper-lip hairs with the rest of the stubble.
            tone082+=vec3(.014,.009,.006)*upper*faceWeight;
            // Tilt the short growth with the cheeks. Average it out when a pixel
            // spans more than two hairs, keeping the underlying beard colour.
            float hairs083=1.-smoothstep(.0013,.0037,span);
            float lip083=1.-smoothstep(25.,32.,a);
            float mouth083=lip083*(1.-smoothstep(6.,11.,abs(lip)))*smoothstep(50.,79.,D);
            float grain083=grain*(.55+.45*smoothstep(-.45,.4,grain));
            float mask083=max(max(growth082,sideBeard*.77),max(soul*.60,upper*.62));
            float cover083=mask083*(1.-mouth083)*hairs083;
            // Taper stubble across the jaw, with a softer edge at the lip.
            float jaw085=smoothstep(-48.,-27.,Z)*(1.-smoothstep(-18.,3.,Z-.008*X*X))
                          *smoothstep(5.,44.,D)*(1.-outer);
            cover083=max(cover083,jaw085*(1.-mouth083)*hairs083);
            tone082*=1.-jaw085*(.109-.094*grain);
            // Keep the filaments below the nose as short as the cheek stubble.
            float lip085=smoothstep(5.,13.,Z)*(1.-smoothstep(17.,27.,Z+.009*a*a))
                        *(1.-smoothstep(24.,34.,a))*smoothstep(52.,79.,D);
            cover083=max(cover083,lip085*(1.-mouth083)*hairs083*.79);
            tone082+=lip085*vec3(.013,.007,.004)*(1.-mouth083)*faceWeight;
            // Offset each follicle in a skew grid and fade its tapered tip.
            // Cell width is in millimetres, so the pattern turns with the jaw.
            vec2 root083=vec2((X-.135*s*Z-.53*s*D)*1.02,Z*.57+.11*D);
            root083+=.53*sin(root083.yx*vec2(1.73,1.1)+root083*vec2(.64,1.1));
            vec2 tile083=floor(root083);
            vec3 seed083=fract(tile083.xyx*vec3(.1631,.1793,.1547));
            seed083+=dot(seed083,seed083.yxz+32.5);
            vec2 jitter083=fract((seed083.xx+seed083.yz)*seed083.zy)-.5;
            vec2 st083=fract(root083)-.5-jitter083*vec2(.72,.54);
            st083.x+=st083.y*(.31*s+jitter083.x*1.25);
            float whisker083=exp2(-77.*st083.x*st083.x-7.*st083.y*st083.y);
            tone082*=1.-cover083*((.42+.50*jitter083.x)*whisker083+.15*grain+.038);
            tone082*=1.+grain083*.067;
            // The short beard should read as one zone at playing distance.
            float beardLine083=smoothstep(15.,40.,abs(X))*(1.-smoothstep(53.,70.,abs(X)));
            float faceSide083=smoothstep(18.,66.,D)*(1.-smoothstep(42.,60.,Z));
            float beardShade083=faceSide083*(.68*growth082+.36*sideBeard+.19*beardLine083);
            tone082*=1.-(.095+.16*far077)*beardShade083;
            tone082+=vec3(.010,.006,.003)*upper*(1.-mouth083)*faceWeight;
            float cheek083=exp2(-.00085*(abs(X)-41.)*(abs(X)-41.)-.0013*(Z-44.)*(Z-44.));
            tone082*=vec3(1.,1.013,1.028)*(.965+.054*cheek083);
            // Reduce the orange specular edge on the mouth. Preserve
            // the reference lip colour across the separate lip surfaces.
            float meeting083=Z-5.1-.001*X*X+.36*s;
            vec3 lipTone083=albedo*vec3(.846,.892,.941)*mix(.94,.72,far077);
            tone082=mix(tone082,lipTone083,mouth083*.67*clarity083);
            tone082*=1.-.21*mouth083*exp2(-meeting083*meeting083/(.92+aa));
            // A wider cheek transition and a gradual return to neck colour.
            float bounce083=smoothstep(39.,69.,a)*(1.-smoothstep(3.,52.,Z))*smoothstep(-60.,-22.,Z);
            tone082+=vec3(.016,.008,.005)*bounce083*(1.-outer);
            // Soft colour from the nearby cheek rolls around the masseter.
            float cheekBlend084=smoothstep(39.,65.,a)*smoothstep(-38.,5.,Z)
                        *(1.-smoothstep(53.,85.,Z))*smoothstep(7.,56.,D);
            vec3 faceScatter084=vec3(.416,.164,.096)*(.62+.51*light084+.16*worldN.y);
            faceScatter084*=1.-.53*mask083;
            tone082=mix(tone082,faceScatter084*(1.+.14*grain),.32*cheekBlend084*(1.-outer));
            // Broad reflected skylight over the cheekbones, broken up by
            // microtexture. Keep the eyelids and the mouth free of gloss.
            vec3 eyeDir084=normalize(vViewPosition);
            vec3 sun084=mat3(viewMatrix)*vec3(.891,.3896,-.2332);
            float cosine084=clamp(dot(normal,normalize(eyeDir084+sun084)),0.,1.);
            float skin084=(1.-.83*mask083)*(1.-mouth083)*(1.-.85*band077)
                         *smoothstep(9.,70.,D)*(1.-shadowHair)*(1.-.90*socket082);
            float low084=pow(cosine084,12.);
            float shine084=low084*(.026+.026*low084*low084)*(1.+.25*grain);
            vec3 sheen084=vec3(.98,.84,.72)*shine084+vec3(.009,.014,.021)*rim*max(0.,worldN.y+.26);
            vec3 lit084=mix(tone082,outgoingLight,.86*socket082);
            float warm084=smoothstep(.17,.58,lit084.r)*smoothstep(.029,.135,lit084.g);
            lit084*=mix(vec3(1.),vec3(.90,1.,1.038),warm084);
            float flush084=smoothstep(.30,.64,lit084.r-lit084.g);
            lit084=mix(lit084,vec3(dot(lit084,vec3(.31,.58,.11))),flush084*.086);
            // Fine skin breakup and eyebrows follow the original projection.
            // Stop the lid's tiny bevel facets from pushing the pigment sampler
            // into a coarser mip or imprinting a triangle on the lower eyelid.
            float lower085=eyeLocal.y-.12*eyeLocal.x;
            float softLid085=smoothstep(4.,10.,lower085)*(1.-smoothstep(15.,25.,lower085))
                            *(1.-smoothstep(14.,28.,abs(eyeLocal.x)))*(1.-far077)
                            *smoothstep(55.,77.,D)*(1.-actorEyes.y);
            if(softLid085>.001){
              vec3 lidTone085=textureLod(actorPigment,uv077,0.).rgb;
              lit084=mix(lit084,lidTone085*lidTone085*vec3(.91,.78,.79),.95*softLid085);
            }
            float close085=1.-smoothstep(.0014,.0044,span);
            float browX085=abs(photo.x-435.)-55.;
            float browY085=photo.y-509.-.0104*browX085*browX085;
            float brow085=(1.-smoothstep(3.,13.,abs(browY085)))*(1.-smoothstep(29.,63.,abs(browX085)));
            float bristle085=fract(.34*browX085+.38*browY085+.008*browX085*browY085+.53*grain);
            float tufts085=smoothstep(.62,1.,bristle085);
            float fuzz085=(.052*grain+.23*brow085*smoothstep(25.,42.,abs(photo.x-435.))*(grain+.42-tufts085*1.65))*close085;
            lit084*=1.+fuzz085*faceWeight;
            // Model the cheek plane beneath the zygoma in lateral light.
            float hollow085=exp2(-.0026*(abs(X)-50.)*(abs(X)-50.)-.0032*(Z-21.)*(Z-21.));
            lit084*=1.-.108*hollow085*smoothstep(12.,50.,D);
            outgoingLight=lit084+sheen084*skin084*(1.-.37*far077);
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
          // The same ring corner carries the same coordinate along a guide.
          // Fade the fine tonal streaks as the actor recedes from the lens.
          // Deep shadow between curls near both sides of the head.
          float sideLocks=smoothstep(-.008,.11,q.z)*(1.-smoothstep(1.578,1.702,q.y));
          float warmEdge=smoothstep(.78,1.,halo)*canopy;
          outgoingLight*=mix(vec3(.54,.52,.54),vec3(.93,.88,.86),max(warmEdge,1.-smoothstep(-.027,.06,q.z)));
          outgoingLight*=mix(vec3(1.),vec3(.88,.84,.85),sideLocks);
          float strandLight=1.-smoothstep(.06,.42,fwidth(vComb));
          float fibres=sin(17.*vComb+q.y*48.)+.47*sin(28.*vComb-q.z*54.);
          float faceLight=smoothstep(.04,.175,q.z);
          outgoingLight*=1.+.17*fibres*strandLight;
          outgoingLight*=mix(vec3(1.),vec3(.91,.96,.99),faceLight);
          outgoingLight+=vec3(.027,.024,.024)*faceLight*band*(.27+.73*sun);
          // Light passing between the fine ends softens their shadow on white.
          float tips=1.-smoothstep(1.412,1.473,q.y-.14*q.x*q.x);
          outgoingLight+=vec3(.044,.031,.027)*tips*tips*(1.-faceLight);
          // Keep a narrow sun edge on the crown. Let the mass fall into
          // shadow while the curved fibres still reflect cool skylight.
          float trim=smoothstep(.56,.98,halo)*sky;
          outgoingLight*=mix(vec3(.64,.67,.73),vec3(1.03,.99,.92),max(trim,faceLight));
          outgoingLight+=vec3(.029,.023,.022)*band*band*(.41+.59*sky);
          outgoingLight+=vec3(.009,.006,.005)*smoothstep(.03,.16,q.z)*(.28+.72*sky);
          // Low sunlight scattered through the exposed edges of the waves.
          float through=smoothstep(.16,.91,vSurface.x)*smoothstep(1.478,1.582,q.y)
                       *(1.-smoothstep(1.675,1.738,q.y))*(1.-faceLight);
          outgoingLight+=vec3(.118,.076,.039)*through*(.46+.31*sun+.23*band);
          float glancing=halo*canopy*smoothstep(1.585,1.655,q.y)*(1.-smoothstep(1.69,1.733,q.y));
          outgoingLight+=vec3(.084,.047,.023)*glancing*(1.-faceLight);
          float crest=smoothstep(1.678,1.727,q.y)*smoothstep(.21,.85,halo);
          outgoingLight+=vec3(.21,.16,.11)*crest*(.32+.68*canopy)*(.35+.65*sun);
          // Keep the warm edge off the part and lift the dark side curls.
          float part085=vFront085*smoothstep(.0,.149,q.z)*smoothstep(1.54,1.705,q.y);
          float curl085=vFront085*smoothstep(.046,.164,q.z)*smoothstep(1.46,1.59,q.y);
          float crest085=vFront085*smoothstep(1.62,1.730,q.y)*smoothstep(-.022,.085,q.z);
          outgoingLight*=1.-part085*.24;
          outgoingLight/=1.+crest085*max(0.,outgoingLight.r-.047)*11.;
          outgoingLight+=crest085*(.007+.035*band)*vec3(.96,.86,.78);
          outgoingLight+=vec3(.063,.056,.049)*curl085*(.08+.92*band*band)*(.45+.55*halo);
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
        if(actorPart>5.5){
          float raise=.163*smoothstep(1.46,1.533,position.y);
          objectNormal.yz+=raise*vec2(objectNormal.z,-objectNormal.y);
        }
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
function shapeLocks(positions,part,index,normals){
  const start=part.indexOf(7);
  if(start<0)return;
  // Each ring has three points. Only the last ring of each guide lacks
  // a connection to the following one.
  const links=new Uint8Array(part.lastIndexOf(7)-start+1);
  for(let k=0;k<index.length;k+=3){
    const i=index[k];
    if(part[i]===7)links[Math.min(i,index[k+1],index[k+2])-start]=1;
  }
  const q=new Float32Array(126),{sin,cos}=Math;
  const centre=new THREE.Vector3(),axis=new THREE.Vector3(),right=new THREE.Vector3(),up=new THREE.Vector3();
  const m=new Float32Array(q.length),r=new Float32Array(q.length/3);
  for(let first=start;part[first]===7;){
    let n=1;
    while(links[first-start+3*(n-1)])n++;
    if(n*3>q.length)throw Error('Unexpected hair topology');
    const seed=first*2.39996;
    // Work in skull coordinates. +X is Mo's left, +Z is towards the nose.
    for(let i=0,p=3*first;i<n*3;i+=3,p+=9){
      const u=(positions[p]+positions[p+3]+positions[p+6])/3;
      const v=.112-(positions[p+2]+positions[p+5]+positions[p+8])/3;
      const w=(positions[p+1]+positions[p+4]+positions[p+7])/3-1.546;
      q[i]=.991913*u-.116281*v+.050867*w;
      q[i+1]=1.546-.073400*u-.198596*v+.977329*w;
      q[i+2]=.112-(.103543*u+.973159*v+.205525*w);
    }
    const side=q[3*(n-1)]>0?1:-1;
    const forward=ease((q[3*n-1]-.08)/.10);
    for(let i=0,p=3*first;i<n*3;i+=3,p+=9){
      const x=q[i],y=q[i+1],z=q[i+2],t=i/(3*n-3);
      let dx=0,dy=0,dz=0,width=1;
      // Soften the polygonal corners of the broad locks, preserving their
      // original sweep over the scalp and the roots of the parting.
      if(i>0&&i+3<n*3){
        const s=n===18?.22:.14;
        dx=s*(q[i-3]+q[i+3]-2*x);
        dy=s*(q[i-2]+q[i+4]-2*y);
        dz=s*(q[i-1]+q[i+5]-2*z);
      }
      const hairline=ease((y-1.635)/.065)*ease((z-.115)/.082);
      const sweep=ease((.081-Math.abs(x))/.066)*hairline;
      dx+=.025*sweep;
      dy+=sweep*(.011-.009*ease((x+.008)/.045));
      dz-=.009*sweep;
      if(n===10&&side<0&&q[3*n-1]>.16){
        // Seat the long bridge from the part into the swept forelock.
        const root=ease(t/.21)*ease((.91-t)/.29);
        dx+=.011*root;dy-=.011*root;dz-=.018*root;
      }
      if(n===28&&side<0){
        // Narrow the loose forelock, with a softer wave past the brow.
        const fringe=ease((z-.17)/.043)*ease((1.725-y)/.048);
        width-=.19*fringe;
        dx+=fringe*(.004+.005*sin(seed+80*y));
        dz-=.004*fringe;
      }
      if(n===28&&side>0&&z>.08){
        // A curtain hangs ahead of the left ear. Each guide rolls away
        // from the temple in a different phase before returning to the jaw.
        const fall=ease((1.69-y)/.08),phi=seed+95*(1.65-y);
        const loose=fall*ease((z-.08)/.055);
        dx+=loose*(.007+.005*cos(phi));
        dz+=loose*(.010+.009*sin(phi));
        dy+=loose*(.003*sin(phi)-.013*t*t);
        width+=loose*.27;
      }
      if(n===18){
        const tail=ease((t-.56)/.42);
        const tip=ease((t-.79)/.21);
        const phase=seed+20*t;
        const free=ease((1.662-y)/.100);
        const left=side>0?ease((z-.031)/.057):0;
        // Move a few thick guides forward to support the finer ringlets.
        const bank=ease((sin(seed)+.6)/1.3);
        dx+=free*(.006*cos(phase)+.004*sin(seed)+left*.008);
        dz+=free*(.006*sin(phase)+left*(.052+.033*bank)*ease((.171-z)/.061));
        // The last bend rolls inwards. Vary the height of the tips
        // so that the curl mass breaks up above the shoulder.
        dx+=tail*.004*cos(phase)-tip*x*.025;
        dy+=tail*(.003*sin(seed)+.013*forward)+tip*(.004+.004*cos(seed));
        dz+=tail*(.005*sin(phase)-.014*forward)+tip*(.05*(.085-z));
        if(i+3===n*3){
          dx+=.79*(q[i-3]-x)+.002*sin(seed);
          dy+=.55*(q[i-2]-y);
          dz+=.79*(q[i-1]-z)+.002*cos(seed);
        }
        width*=(1-.02*free)*(1-.59*tip);
        // Turn the lower layers into loose coils that finish above the collar.
        const layer=ease((t-.43)/.33)*ease((sin(seed*5.02)+.80)/.49);
        const radius=.012+.004*cos(seed);
        const endY=1.409+.010*cos(seed*3)+.042*forward;
        const turns=seed+22*t+2.25*tip;
        const sx=q[12*3],sz=q[12*3+2];
        const drop=ease((t-.61)/.39);
        const ax=sx+side*(.008+.006*bank)-side*.009*drop;
        const az=sz+forward*(.026+.017*bank)+left*.052;
        const ay=1.558-(1.558-endY)*(t-.66)/.31;
        dx+=layer*(ax+radius*sin(turns)-x-dx);
        dy+=layer*(ay+.005*sin(turns+.72)+.022*tip-y-dy);
        dz+=layer*(az+radius*cos(turns)-z-dz);
      }
      if(n===28&&side>0&&q[2]>.12&&q[3*n-1]>.121){
        dx+=.004*ease((1.69-y)/.06);
        width*=1.08;
      }
      if(n===18){
        const roll=ease((t-.86)/.14);
        const forwardTip=ease((z-.128)/.055);
        dx-=roll*.10*(x+dx);
        dy+=roll*(.004+.003*cos(seed));
        dz+=roll*.16*(.094-z-dz);
        width*=(1-.46*forwardTip*ease((1.596-y)/.084))*(1.+.14*ease((y-1.511)/.069));
        const fringe=ease((z-.105)/.054)*ease((1.632-y)/.080);
        dx+=side*fringe*(.004+.003*sin(seed+20*t+.92));
        dz-=.017*fringe;
      }
      // Blend forward strays back into the wave next to the cheek.
      if(n===18&&side<0&&q[3*n-1]>.170){
        const loose=ease((1.64-y)/.085);
        dx+=loose*(-.092+.009*sin(12*t)-x-dx);
        dz+=loose*(.144+.009*cos(12*t)-z-dz);
        width*=1-.32*loose;
      }
      // Taper into the collar instead of flaring away from the jaw.
      const sideTuck=ease((Math.abs(x+dx)-.075)/.062)*ease((1.635-y)/.147);
      dx-=Math.sign(x+dx)*.014*sideTuck;
      const wave=.004*ease((1.620-y)/.088)*Math.sin(103*(y+dy)+15*z+side*.83);
      dx+=wave;dz+=wave*.47;
      const cheek=ease((1.617-y)/.095)*ease((z+dz-.138)/.043);
      if(side>0)dz-=.017*cheek;
      m[i]=(positions[p]+positions[p+3]+positions[p+6])/3;
      m[i+1]=(positions[p+1]+positions[p+4]+positions[p+7])/3;
      m[i+2]=(positions[p+2]+positions[p+5]+positions[p+8])/3;
      r[i/3]=width*Math.hypot(positions[p]-m[i],positions[p+1]-m[i+1],positions[p+2]-m[i+2]);
      m[i]+=.991913*dx-.073400*dy-.103543*dz;
      m[i+1]+=.050867*dx+.977329*dy-.205525*dz;
      m[i+2]+=.116281*dx+.198596*dy+.973159*dz;
    }
    // Soften the remaining hard elbows in the sparse side guides.
    // Keep the fine strands that frame the eyes distinct.
    for(let i=3;i<3*n-3;i+=3){
      const w=n===18?.135:n===10?.08:.055;
      for(let j=i;j<i+3;j++)m[j]+=w*(m[j-3]+m[j+3]-2*m[j]);
    }
    if(n===18){
      for(let j=n*3-3;j<n*3;j++)m[j]+=.39*(m[j-3]-m[j]);
    }
    // Restyle the 076 groom. Use the skull frame so a change of posture
    // cannot drag the front curls away from their roots.
    const value=sin(seed*1.38),tone=cos(seed*3.02);
    const longWave=n===18;
    const wisp=longWave&&value>.56&&(q[38]>.012||value>.89);
    for(let i=0;i<3*n;i+=3){
      const t=i/(3*n-3),u=m[i],v=.112-m[i+2],w=m[i+1]-1.546;
      const x=.991913*u-.116281*v+.050867*w;
      const y=1.546-.073400*u-.198596*v+.977329*w;
      const z=.112-.103543*u-.973159*v-.205525*w;
      const low=ease((1.643-y)/.086),tip=ease((1.539-y)/.099);
      const nearEar=ease((Math.abs(x)-.040)/.048);
      const temple=ease((z-.015)/.10)*nearEar;
      const tuck=ease((1.712-y)/.087)*nearEar;
      let dx=-x*low*(.042+.066*tip)-tuck*(side>0?.012:-.008);
      let dy=tip*.011*nearEar,dz=-low*temple*(side>0?.030:.024);
      // Lower the rolled crown. Open the part above the left brow.
      const crown=ease((y-1.681)/.062);
      dy-=.010*crown;
      dx+=.006*ease((y-1.659)/.047)*ease((z-.117)/.057);
      let scale=(1-.27*tuck-.10*tip)*(1+.22*ease((.048-z)/.068));
      if(n===10){dy-=.007*crown*t*t;scale*=.77;}
      if(n===18){
        // Let the nearer waves breathe apart in front of the compact lining.
        const temple=ease((1.681-y)/.085)*ease((Math.abs(x)-.065)/.043);
        dx-=side*temple*(side>0?.003:.006);
        dz-=temple*.011;
        scale*=1-.095*temple;
        const loose=low*ease((z-.080)/.055)*ease((1.561-y)/.062);
        dx+=side*.011*loose;dz-=.012*loose;
        scale*=1-.38*loose;
      }
      if(n===28){
        const loose=ease((1.711-y)/.052);
        scale*=.66+.19*value;
        if(side>0){
          // The curl in front of the left ear stays clear of the cheek.
          dx+=loose*(.002+.003*sin(13*t+seed));
          dz+=loose*(.007+.005*cos(14*t+seed));
          dy+=loose*(.012*t+.005*sin(15*t+seed));
        }else{
          const bend=ease((z-.165)/.03)*loose;
          dx+=bend*(.001+.003*sin(12*t+seed));
          dz+=bend*.004*cos(17*t+seed);
        }
      }
      if(n===10&&tone>.26){
        // Soft flyaways break the otherwise solid arc of the crest.
        const cap=.5+.5*sin(6.5*t+seed);
        dx=.031-.086*t+.006*sin(seed)-x;
        dy=1.704+.020*sin(3.5*t)+.009*tone+.009*cap-.012*t*t-y;
        dz=.166+.024*sin(2.95*t)+.009*cos(seed)-z;
        r[i/3]=(.00042+.00024*value)*(1-.83*t*t);
      }else if(wisp){
        // Reuse selected dense guide rings for fine spirals around the neck.
        const c=sin(seed*.77),s=cos(seed*.77);
        const phi=seed+(10.6+tone*2.4)*t,amplitude=.009+.003*tone;
        const high=sin(seed*7)>-.21;
        const sgn=sin(seed*55)>.21?1:-1;
        const drop=high?1.646+.034*c-.104*t:1.566+.013*c-(.095+.004*value)*t;
        const radius=.093+.006*cos(seed*5)-.021*ease((t-.56)/.44);
        const az=sgn*((high?1.04:1.41)+.33*s);
        const grow=ease(t/.22);
        dx=sgn*((high?(sgn>0?.087:.096):radius)+amplitude*sin(phi))*(.88+.12*grow)-x;
        dy=drop+.005*sin(phi+1.2)+.015*ease((t-.78)/.22)-y;
        dz=.088+radius*cos(az)+amplitude*cos(phi)-z;
        r[i/3]=(.0011+.00078*cos(seed*11))*(1-.88*t*t*t);
      }else if(n===28&&value>.28&&side<0){
        // Fold a fine, irregular wave down from the swept part at the
        // forehead, then skim the temple rather than projecting outwards.
        const bridge=ease(t/.43);
        const phi=seed+16*t;
        dx=.022-.053*bridge-.026*t+.008*sin(12*t+.9+.6*tone)-x;
        dy=1.706+.016*sin(4*t)-.055*t*t+.004*cos(13*t+tone)-y;
        dz=.171+.028*sin(t*2.6)+.006*cos(phi)-z;
        r[i/3]=(.00124+.00046*tone)*(1-.88*t*t*t);
      }else{
        r[i/3]*=scale;
      }
      const gap=ease((1.609-y-dy)/.044)*ease((y+dy-1.452)/.078)*ease((z+dz+.017)/.131);
      // Taper the outer wall of the loose curls towards each shoulder.
      const back=ease((.087-z-dz)/.075)*ease((1.580-y-dy)/.076);
      if(longWave&&!wisp){
        dx-=.040*(x+dx)*back;
        dz-=.008*back;
        r[i/3]*=1-.15*back;
      }
      const ear=gap*ease((y+dy-1.526)/.038);
      if(x+dx>0){
        dz-=ear*(n===28?.015:.031);
        dx+=.008*gap-.012*ear;
        r[i/3]*=1.-ear*(n===28?.50:.23);
      }else{
        dx-=gap*.005;
      }
      m[i]+=.991913*dx-.073400*dy-.103543*dz;
      m[i+1]+=.050867*dx+.977329*dy-.205525*dz;
      m[i+2]+=.116281*dx+.198596*dy+.973159*dz;
    }
    for(let i=3;i<3*n-3;i+=3){
      const w=n===28?.26:wisp?.19:.18;
      for(let j=i;j<i+3;j++)m[j]+=w*(m[j-3]+m[j+3]-2*m[j]);
    }
    waves081(m,r,n,seed,side,wisp);
    comb085(m,r,n,seed);
    // Parallel transport each ring around its new axis so the lock stays
    // round across tight curves. The tangent also controls the shine.
    right.fromArray(normals,3*first).normalize();
    for(let i=0,p=3*first;i<n*3;i+=3,p+=9){
      const a=Math.max(0,i-3),b=Math.min(n*3-3,i+3);
      axis.set(m[b]-m[a],m[b+1]-m[a+1],m[b+2]-m[a+2]).normalize();
      right.addScaledVector(axis,-axis.dot(right)).normalize();
      up.crossVectors(axis,right);
      for(let k=0;k<3;k++){
        const angle=2.0943951*k;
        centre.copy(right).multiplyScalar(cos(angle)).addScaledVector(up,sin(angle));
        for(let d=0;d<3;d++){
          const j=p+3*k+d,v=centre.getComponent(d);
          normals[j]=Math.round(v*127);
          positions[j]=m[i+d]+r[i/3]*v;
        }
      }
    }
    first+=3*n;
  }
}

function comb085(m,r,n,seed){
  const {sin,cos}=Math;
  const a=sin(seed*1.793),b=cos(seed*.385),c=sin(seed*3.41);
  const head=(i,x,y,d)=>{
    m[i]=.001*(.991913*x-.0734*y-.103543*d);
    m[i+1]=1.546+.001*(.050867*x+.977329*y-.205525*d);
    m[i+2]=.112+.001*(.116281*x+.198596*y+.973159*d);
  };
  if(n===18){
    // The original thick roots sat flush with the surface. Sink the
    // first ring under the part, swell gradually and roll over the ridge.
    const x=.991913*m[0]-.116281*(.112-m[2])+.050867*(m[1]-1.546);
    const y=-.0734*m[0]-.198596*(.112-m[2])+.977329*(m[1]-1.546);
    if(x>.032&&x<.048&&y>.14&&m[2]>.15){
      for(let j=0;j<3;j++){
        const i=3*j,t=j/3,h=ease(1-t);
        m[i]+=h*(.003+.004*c);
        m[i+1]+=h*(-.004+.005*b);
        m[i+2]-=h*.007;
        r[j]*=.32+.68*ease(t);
      }
    }
  }else if(n===10){
    // The shortest guides had sharp zigzags across the part. Fan them
    // outwards in arcs from the high left part into the temple underlayer.
    const sign=b>.68?1:-1;
    for(let j=0;j<n;j++){
      const t=j/9,u=t*Math.PI;
      if(sign>0){
        head(j*3,31+5*c+(54+8*a)*sin(t*1.38),148+6*a+17*sin(u)-46*t*t,43+5*a+9*sin(u)-13*t);
        r[j]=(.0013+.0009*c)*(1-.95*t*t);
      }else{
        const bend=2.3*u+.8*b+1.5*a;
        const d=24+17*a+31*sin(u)+7*sin(bend);
        const x=27+10*c-(120+9*b)*sin(t*1.36)+6*sin(bend+.6);
        const y=146+11*c+27*sin(u*1.39+b*.24)-31*t*t+9*sin(u)+6*cos(bend);
        head(j*3,x,y,d);
        r[j]=(.0013+.0010*b)*(.35+.65*ease(t/.25))*(1-.94*t*t);
      }
    }
  }else if(n===28){
    const x=1000*(.991913*m[0]-.116281*(.112-m[2])+.050867*(m[1]-1.546));
    const y=1000*(-.0734*m[0]-.198596*(.112-m[2])+.977329*(m[1]-1.546));
    if(x>42&&x<59&&y>135&&y<153){
      // A wave crossing the ear. Ease through the narrow inward turn,
      // then separate into two curling tips beside the jaw.
      for(let j=0;j<n;j++){
        const t=j/27,w=t*(11.8+.63*a)+.68*b+1.1;
        const open=ease(t/.34);
        const X=47+38*open+8*sin(w)+6*b+4*sin(1.67*w);
        const Y=151-(191+20*c)*t+5*cos(w-.68)+3*a;
        const D=31+23*ease(t/.27)-30*ease((t-.45)/.54)+8*cos(w+.14)+7*c;
        head(3*j,X,Y,D);
        r[j]=(.0016+.0011*b)*(1-.93*t**3);
      }
    }else if(x< -23&&x> -38&&y>146){
      for(let j=0;j<n;j++){
        const t=j/27,w=15*t+.5*a;
        head(3*j,-36-36*ease(t/.27)-12*t+8*sin(w),156-161*t+4*sin(w),48+42*ease(t/.22)-46*t+12*cos(w)+3*b);
        r[j]=.0015*(1-.94*t**3);
      }
    }else if(y>154&&x>20){
      // Retain the forelock but curve its tip back below the brow.
      for(let j=0;j<n;j++){
        const t=j/27,h=ease((t-.4)/.6),u=t*Math.PI;
        const X=25+5*b-83*ease(t*1.39)+8*sin(4*u+b*.76)*h;
        const Y=145+7*a+27*sin(u*1.36)-19*t*t+6*sin(4*u+b+.35)+13*sin(u);
        const D=23+57*ease(t/.33)+13*h+6*cos(3.5*u+b)+6*c-10*ease((t-.8)/.2);
        head(j*3,X,Y,D);
        r[j]*=.84*(1-.48*h)*(.44+.56*ease(t/.27));
      }
    }
  }
}
function waves081(m,r,n,seed,side,wisp) {
  const {sin,cos,abs}=Math;
  const end=3*n-3,X=m[end],Z=m[end+2],S=X>0?1:-1;
  const rand=sin(seed*3.83),a=cos(seed*2.16);
  if(n===18&&!wisp){
    // Sample more of each guide below the crown, where the turns are tight.
    const path=m.slice(0,3*n),radius=r.slice(0,n);
    const theta=Math.atan2(X,.073-Z);
    const phase=2.0*sin(5.7*theta)+.7*sin(10*theta)+1.1*rand;
    const fall=1+.06*sin(4.3*theta)+.035*a;
    for(let j=0;j<n;j++){
      const i=j*3,t=j/17;
      const f=Math.min(17,17*t+2.25*sin(Math.PI*t)*(1.5-t));
      const k=Math.min(16,Math.floor(f)),w=f-k;
      const read=d=>path[3*k+d]*(1-w)+path[3*k+3+d]*w;
      const x=read(0),y=read(1),z=read(2);
      const root=ease((t-.04)/.30),free=ease((t-.23)/.34);
      const tail=ease((t-.66)/.34),hook=ease((t-.85)/.15);
      const phi=phase+((t-.33)*15+3*t*t)*fall+.23*hook;
      const arc=(.010*root+.006*free)*(.87+.24*a)*(1-.33*tail);
      const wave=arc*sin(phi),bend=arc*cos(phi);
      const temple=ease((abs(x)-.045)/.043)*ease((z-.005)/.079);
      const spread=free*(.004+.001*tail)*Math.sin(theta);
      m[i]=x+spread+wave*.96+S*.002*temple-.007*S*hook-.009*free*Math.sin(theta);
      m[i+1]=y+.0045*free*cos(phi+.75)+.007*tail*rand+.014*hook+.006*tail+.003*a*root;
      m[i+2]=z+1.03*bend+.004*free-.009*free*ease((.115-z)/.063)*ease((z-.01)/.047)+.037*temple*free+.006*hook;
      r[j]=(radius[k]*(1-w)+radius[k+1]*w)*(1+.08*root-.37*tail)*(1+.08*rand);
    }
    for(let i=3;i<end;i++){
      m[i]+=.179*(m[i-3]+m[i+3]-2*m[i]);
    }
  }else if(n===18&&wisp){
    // The part needs an underlayer over the crown and a few soft waves
    // bridging into the top of the side locks.
    const u=.5+.5*sin(seed*1.73),v=cos(seed*.47);
    for(let j=0;j<n;j++){
      const t=j/17,i=j*3,phi=12*t+rand*2.7;
      if(a<-.26){
        const s=v>-.46?1:-1;
        m[i]=s*(.066+.026*ease(t*4)+.009*sin(phi)+.011*u);
        m[i+1]=1.675-(.135+.050*u)*t+.006*cos(phi);
        m[i+2]=.166+.009*v-.028*t+.010*cos(phi);
        r[j]=(.0048+.0022*rand)*(1-.93*t**3);
      }else if(v<.15){
        const sweep=ease(t*1.84);
        m[i]=.003-(.083+.022*u)*sweep+.004*sin(phi);
        m[i+1]=1.713+.023*sin(5.8*t)+.006*rand-.076*t*t;
        m[i+2]=.156-.052*u-.058*t+.004*cos(phi);
        r[j]=(.005+.003*a)*(.36+.64*ease(t/.19))*(1-.89*t**3);
      }else{
        const arc=t*(1.66+.27*v)-.08;
        m[i]=.003+(.070*u-.042)*ease(t*1.9)+.009*sin(phi)+.013*rand;
        m[i+1]=1.592+(.135+.007*v)*cos(arc)+.004*cos(phi+.5);
        m[i+2]=.125-(.172+.011*rand)*sin(arc)+.011*cos(phi);
        r[j]=(.005+.0029*rand)*(1-.93*t**3);
      }
    }
  }else if(n===28||n===10){
    for(let i=0;i<=end;i+=3){
      const t=i/end,x=m[i],y=m[i+1],z=m[i+2];
      const roll=ease(t/.32)*ease((z-.10)/.09);
      const temple=ease((abs(x)-.052)/.032)*ease((1.69-y)/.055);
      const phi=16*t+.67*rand+3*side;
      m[i]+=.004*roll*sin(phi)+side*temple*(.002+.005*sin(phi));
      m[i+1]+=.003*roll*cos(phi+.65)+.003*a;
      m[i+2]+=.005*roll*cos(phi)+temple*(.009+.008*cos(phi));
      r[i/3]*=1+.55*temple;
      if(n===28&&a<-.39){
        const s=rand<.38?-1:1,angle=seed+14*t;
        m[i]=s*(.073+.034*ease(t/.31)-.012*ease((t-.7)/.30)+.012*sin(angle)+.003*rand);
        m[i+1]=1.667-t*(.141+.052*rand)+.007*cos(angle-.8);
        m[i+2]=.152-.028*t+.017*cos(angle)+.021*a;
        r[i/3]=(.0011+.00055*rand)*(1-.93*t**3);
      }
    }
  }
}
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
    const tip=front*G((z-1585)/14)*G(x/19);
    const smile=front*G((z-1551)/13)*G((a-24)/12);
    const dx=s*(jaw*(3.0*G((a-58)/24)*G((z-1566)/47)-4.5*G((a-35)/17)*G((z-1515)/21))
      +2.5*smile+1.12*tip*Math.tanh(a/9)+.78*orbit*Math.tanh((a-31)/11)*G((z-1619)/10))
      +s*(jaw*(-3.65*G((a-60)/20)*G((z-1566)/47)+1.45*G((a-22)/13)*G((z-1504)/18))
      +front*(1.18*G((a-15)/7)*G((z-1583)/7)-.83*G((a-8)/6)*G((z-1604)/15))-.94*lip*G((a-27)/10));
    const dy=tip*(1.65*G(x/8)-1.1*G((a-14)/6))-1.3*smile+front*(2.55*G((a-45)/18)*G((z-1569)/28)-1.42*G((a-19)/16)*G((z-1518)/19)
      -1.45*G(x/9)*G((z-1607)/15)-.80*G((a-13)/6)*G((z-1583)/7))
      -orbit*(.79*G((z-1629)/4.8)+.52*G((z-1611)/6)) -lip*1.16*G((z-1549)/6)*G(x/20);
    const dz=tip*1.7+(2.4-.26*s)*smile+orbit*(-.76*Math.tanh((z-1619)/3)*G((z-1619)/8)-.94*G((a-47)/8)*G((z-1619)/7))
      +jaw*ease((1540-z)/36)*G(a/42)*3.2+jaw*ease((1610-z)/55)*(3.0*G(a/58)+.8*G((z-1496)/14))+.83*front*G(x/18)*G((z-1587)/13)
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
      // Replace the original baked brow, beard and lip patches, keeping
      // the broad bone shading. Fade down the neck and behind the ears.
      const skin=ease((-y-103)/52)*ease((z-1472)/30);
      const face=skin*(.46+.33*G((z-1641)/13)+.26*G((z-1556)/24));
      const shade=1-.19*orbit*G((z-1620)/11)+.07*G((a-41)/22)*G((z-1598)/16);
      colors[j]+=(.398*shade-colors[j])*face;
      colors[j+1]+=(.146*shade-colors[j+1])*face;
      colors[j+2]+=(.086*shade-colors[j+2])*face;
    }
  }
}

function form083(positions,part,normals,colors){
  // Work in the same skull frame and millimetres as the pigment camera.
  function sculpt(x,d,z){
    const a=Math.abs(x);
    if(z>=58||z<=-97||a>=73||d<=17)return 0;
    const G=t=>Math.exp(-t*t);
    const lower=ease((-9-z)/11),outside=ease((a-35)/12);
    const mouthFree=1-(1-lower)*(1-outside)*(1-ease((z-23)/10));
    if(!mouthFree)return 0;
    // Bring forward the cheekbone slightly. The hollow below is broader
    // than the highlight and continues into the angle of the jaw.
    const cheek=G((a-48)/17)*(1.30*G((z-41)/16)-1.30*G((z-8)/23));
    const jaw=.95*G((a-51)/15)*G((z+22)/15);
    // Shallow fold under the lower lip. Roll the chin into the underside
    // of the jaw and ease the throat back beneath it.
    const chin=G(x/25)*(1.32*G((z+31)/10)-.92*G((z+17)/7.5));
    const throat=-2.18*G(x/39)*G((z+62)/18)*G((d-55)/24);
    // Round the front of the tip and separate it from the wings of the
    // nose. Leave the bridge and the eye sockets alone.
    const nose=G((z-39)/12)*(.93*G((x-2.4)/8.5)-.76*G((a-13)/6));
    const mask=ease((73-a)/13)*ease((58-z)/12)*ease((z+97)/16)*ease((d-17)/21);
    return mask*mouthFree*(throat+ease((d-47)/32)*(cheek+jaw+chin+nose));
  }
  for(let i=part.indexOf(6);i>=0&&i<part.length;i++){
    if(part[i]!==6||colors[3*i+2]===1)continue;
    const j=3*i;
    const u=positions[j]*1000,v=112-positions[j+2]*1000,w=positions[j+1]*1000-1546;
    const x=.991913*u-.116281*v+.050867*w;
    const d=-.103543*u-.973159*v-.205525*w;
    const z=-.073400*u-.198596*v+.977329*w;
    const delta=sculpt(x,d,z);
    if(delta===0)continue;
    // Stay on the ray through the original skin sample. Projecting the
    // new point back into the atlas yields the same two coordinates.
    const rx=-x/(872-d),rz=(73-z)/(872-d);
    positions[j]+=delta*(.991913*rx-.103543-.0734*rz)*.001;
    positions[j+1]+=delta*(.050867*rx-.205525+.977329*rz)*.001;
    positions[j+2]+=delta*(.116281*rx+.973159+.198596*rz)*.001;
    // Transform the existing smooth normals by the inverse transpose of
    // the local deformation. Half-millimetre samples keep the gradient
    // continuous through the jaw without welding separate beard triangles.
    const bx=sculpt(x+.5,d,z)-sculpt(x-.5,d,z);
    const bz=sculpt(x,d,z+.5)-sculpt(x,d,z-.5);
    const bd=sculpt(x,d+.5,z)-sculpt(x,d-.5,z);
    const U=normals[j],V=-normals[j+2],W=normals[j+1];
    const nx=.991913*U-.116281*V+.050867*W;
    const nd=-.103543*U-.973159*V-.205525*W;
    const nz=-.073400*U-.198596*V+.977329*W;
    const f=(nx*rx+nd+nz*rz)/(1+bx*rx+bd+bz*rz);
    const X=nx-f*bx,D=nd-f*(bd+delta/(872-d)),Z=nz-f*bz;
    const s=127/Math.max(.001,Math.hypot(X,D,Z));
    normals[j]=Math.round(s*(.991913*X-.103543*D-.0734*Z));
    normals[j+1]=Math.round(s*(.050867*X-.205525*D+.977329*Z));
    normals[j+2]=Math.round(s*(.116281*X+.973159*D+.198596*Z));
  }
}

function refine077(positions,part){
 const G=(x,y,w,h)=>Math.exp(-x*x/(w*w)-y*y/(h*h));
 for(let i=part.indexOf(6);i>=0&&part[i]===6;i++){
   const j=3*i;
   const u=positions[j]*1000,v=112-positions[j+2]*1000,w=positions[j+1]*1000-1546;
   const x=.991913*u-.116281*v+.050867*w,d=-.103543*u-.973159*v-.205525*w,z=-.0734*u-.198596*v+.977329*w;
   const scale=1840/(872-d),a=x*scale, b=(73-z)*scale;
   const f=ease((d-26)/48),s=Math.sign(a),side=Math.abs(a);
   const eye=G(side-76,b,49,29);
   const dx=(7.6*G(a+7,b-84,38,40)+(-2.5+3.4*s)*eye+1.2*G(a,b-158,68,27))*f
     +ease((d+6)/64)*(s*10.2+2.4)*G(side-121,b-219,52,51)
     +(s*5.0-1.8)*G(side-80,b-259,43,38)*f;
   const dy=((-3.3-1.75*s)*eye+2.4*G(side-111,b-12,13,12)
        -2.2*G(side-74,b+55,40,18)+1.6*G(a,b-92,40,35)-2*G(a,b-164,46,13))*f +4.5*G(a,b-290,65,25)*ease((d-23)/43);
   const ear=ease((Math.abs(x)-77)/10)*ease((31-d)/17)*ease((b-2)/21)*ease((163-b)/23);
   const X=(dx+8.3*ear)/scale,Y=(-dy-17.5*ear)/scale;
   positions[j]+=(.991913*X-.0734*Y)*.001;
   positions[j+1]+=(.050867*X+.977329*Y)*.001;
   positions[j+2]+=(.116281*X+.198596*Y)*.001;
 }
}

function mantle081(ring,random){
  // Fine outer layer. Related strands turn as a bundle with slight
  // differences in length and phase, opening at the ends.
  const {sin,cos}=Math;
  for(let b=0;b<22;b++){
    const theta=(b-7)*.232,phase=6.28*random(),offset=random();
    const turns=12+6*random(),length=.238+.033*offset;
    for(let k=0;k<4;k++){
      const drift=random()-.5,phi=phase+.64*drift;
      const radius=k===0?2.2:k===1?1.2:.30+.34*random();
      ring(t=>{
        const h=ease(t/.39),end=ease((t-.78)/.22);
        const w=phi+t*turns;
        const size=(.007+.009*h)*(.90+.23*drift);
        let x,y,z;
        if(b<15){
          const a=theta+.095*sin(w+.12)+drift*.072;
          x=(.039+.066*h-.021*end+.017*drift*h)*sin(a)+.006*cos(w)+.007*drift;
          y=1.709-length*t+.008*cos(w)+.019*end+.008*drift;
          z=.062-(.020+.094*h+.012*offset-.007*end)*cos(a)+size*cos(w+.47)+.006*drift;
        }else{
          // Bring the two temple cascades just ahead of the ears.
          const sign=b<20?1:-1;
          x=sign*(.065+.033*h+.011*sin(w)-.009*end)+.006*drift;
          y=1.677-t*(length-.049)+.006*cos(w)+.015*end+.009*drift;
          z=(sign>0?.174:.158)+.014*cos(w)-.030*t+.009*(b%3-1)+.004*drift;
        }
        return new THREE.Vector3(x,y,z);
      },radius,36);
    }
  }
}
function wisps077(g){
 const p=[],n=[],axis=[],colour=[],ids=[];
 const start=g.attributes.position.count;
 let rnd=773;const random=()=>((rnd=rnd*16807%2147483647)/2147483647);
 const {sin,cos,PI}=Math;
 const local=(x,z,d)=>new THREE.Vector3(.991913*x-.0734*z-.103543*d,1546+.050867*x+.977329*z-.205525*d,112+.116281*x+.198596*z+.973159*d).multiplyScalar(.001);
 const ring=(line,R,steps)=>{
   let pts=Array.from({length:steps+1},(_,k)=>line(k/steps));
   let right=new THREE.Vector3(0,0,1),tangent=new THREE.Vector3(),up=new THREE.Vector3(),normal=new THREE.Vector3();
   const brown=.014+random()**2*.038;
   for(let k=0;k<=steps;k++){
     tangent.subVectors(pts[Math.min(k+1,steps)],pts[Math.max(0,k-1)]).normalize();
     up.crossVectors(tangent,right).normalize();right.crossVectors(up,tangent).normalize();
     const i=start+p.length/3;
     const r=R*.001*(1-.91*(k/steps)**3);
     for(let j=0;j<3;j++){
       let a=j*PI*2/3;
       normal.copy(right).multiplyScalar(cos(a)).addScaledVector(up,sin(a));
       for(let m of ['x','y','z']){
         p.push(pts[k][m]+normal[m]*r);
         n.push(Math.round(normal[m]*127));
         axis.push(Math.round(tangent[m]*127));
       }
       colour.push(brown,brown*.48,brown*.32);
       if(!k)continue;
       const A=i+j,B=i+(j+1)%3;
       ids.push(A-3,B-3,A, B-3,B,A);
     }
   }
 };
 mantle081(ring,random);
 // Forelock over the higher temple, continuing past the corner of the brow.
 for(let i=0;i<14;i++){
   const phase=.27+random()*1.2,off=random()*10;
   const l=65+random()*12;
   ring(t=>local(-34-26*ease(t*3)+8.1*sin(10.5*t+phase*.89)+off*.42,157-l*t+2*sin(8*t+phase)+off*.34,51+41*ease(t*3)+6*cos(12*t+phase)-9*ease((t-.74)/.26)+off*.39),i%4===0?1.02:.17+.34*random(),34);
 }
 // Rounded highlights near the crest and short flyaways at the part.
 for(let i=0;i<22;i++){
   const phase=random()*6,sx=random()*32-4,off=random()*14;
   ring(t=>local(sx-67*t+7*sin(9*t+phase),151+24*sin(t*3.7)+off+3*sin(14*t+phase)-9*t,48+20*sin(t*4)+9*cos(9*t+phase)),i%4===0?.77:.17+random()*.37,28);
 }
 // Looser baby hairs and the deeper wave above the brow.
 for(let i=0;i<21;i++){
   const a=random()*6,span=67+random()*50,z0=147+random()*20;
   ring(t=>local(-60-30*ease(t*1.85)+9*cos(13*t+a)-12*t, z0-span*t+6*sin(13*t+a), 34+26*sin(t*3.4)+12*sin(12*t+a)),.23+random()*.46,32);
 }
 // Hold the original actor buffers exactly. Widen the index for the new tips.
 const extend=(key,values)=>{
   const a=g.attributes[key];const next=new a.array.constructor(a.array.length+values.length);
   next.set(a.array);next.set(values,a.array.length);
   g.setAttribute(key,new THREE.BufferAttribute(next,a.itemSize,a.normalized));
 };
 extend('position',p);extend('color',colour);extend('strand',axis);extend('normal',n);
 extend('actorPart',new Uint8Array(p.length/3).fill(7));
 const ix=new Uint32Array(g.index.count+ids.length);ix.set(g.index.array);ix.set(ids,g.index.count);
 g.setIndex(new THREE.BufferAttribute(ix,1));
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
  shapeLocks(positions,part,index,normals);
  fitFace(positions,colors,part,index);
  refine077(positions,part);
  form083(positions,part,normals,colors);
  g.setIndex(new THREE.BufferAttribute(index,1));
  g.setAttribute('strand',new THREE.BufferAttribute(groomAxis(positions,part,index),3,true));
  wisps077(g);
  // Match the silhouette in the last frame of the opening film. Keep the
  // hairline and the temple anchors in place while widening the rear.
  const hair=g.attributes.position.array;
  const kind=g.attributes.actorPart.array;
  for(let j=0;j<hair.length;j+=3){
    if(kind[j/3]!==7)continue;
    const x=hair[j],y=hair[j+1],z=hair[j+2];
    const rear=ease((.165-z)/.115),low=ease((1.616-y)/.151);
    const top=ease((y-1.641)/.087);
    hair[j]+=x*rear*(.073+.044*low);
    hair[j+1]+=.013*top*(.3+.7*rear)-.032*low*(.36+.64*rear);
    hair[j+2]-=.008*rear*low;
  }
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.885,.085),1.10);
  return g;
}

const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
export async function loadActor(){
  const group=new THREE.Group();
  group.name='Mo | v043';
  const u={};
  for(const k of ['actorMotion','actorBody','actorRight','actorLeft','actorPivot','actorFabric'])u[k]={value:new THREE.Vector4()};
  for(const k of ['actorSteps','actorLook','actorEyes'])u[k]={value:new THREE.Vector2()};
  const mat=deform(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}),u);
  // Thin patches and cuffs need front-face shadow casting as well.
  mat.shadowSide=THREE.DoubleSide;
  // Game-scale colours are bundled so no further request blocks play.
  const packed=Uint8Array.from(atob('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'),c=>c.charCodeAt(0));
  const stream=new Response(packed).body.pipeThrough(new DecompressionStream('gzip'));
  const [body,raw]=await Promise.all([geometry(),new Response(stream).arrayBuffer()]);
  const colours=new Uint8Array(raw);
  if(colours.length!==108*136*4)throw Error('Invalid surface data');
  for(let i=0;i<colours.length;i++)if(i%432>=4)colours[i]+=colours[i-4];
  const map=new THREE.DataTexture(colours,108,136);
  map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.needsUpdate=true;
  u.actorPigment={value:map};
  const mesh=new THREE.Mesh(body,mat);
  mesh.customDepthMaterial=deform(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}),u);
  mesh.castShadow=mesh.receiveShadow=true;
  group.add(mesh);
  const feet=[{},{}];
  const soles=[new THREE.Vector4(),new THREE.Vector4()];
  const fabric=u.actorFabric.value;
  fabric.set(0,0,0,0);
  let trailing=0,twist=0;
  let last=0, steer=0, moving=0, restPhase=null, settling=0, extraCycles=0, lateral=0, lastPivot=0, priorSpeed=0;
  function pose(distance=0,speed=0,turnRate=0,time=0) {
    if(time<last){
      // Restarting the garden also resets the accumulated step and turn state.
      trailing=twist=0;
      fabric.set(0,0,0,0);
      last=0;steer=0;moving=0;restPhase=null;settling=0;extraCycles=0;lateral=0;lastPivot=0;priorSpeed=0;
      for(const foot of feet)foot.valid=false;
    }
    const dt=Math.min(.12,Math.max(0,time-last));last=time;
    steer+=(Math.max(-1,Math.min(1,turnRate*.55))-steer)*(1-Math.exp(-dt*8));
    moving+=(ease(Math.abs(speed)/.43)-moving)*(1-Math.exp(-dt*12));
    // The body travels around the deck even at zero wheel speed. Use a
    // single clock for walking and side steps so one sole always carries load.
    const forward=Math.abs(speed)/.68;
    // A long arc around the rear axle needs more frequent, lower steps.
    // Gate the timing by actual yaw, with a slower envelope for the body.
    const shuffle=ease((Math.abs(steer)-.5)/.25);
    const sustained=shuffle*ease((Math.abs(turnRate)-1.55)/.65);
    const cadence=Math.max(forward,Math.min(2.69,Math.abs(turnRate)*1.24)*(1+.24*sustained));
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
    // The hips absorb a lateral change of direction over several frames.
    // Use the previous rendered sway so straight walking has no added lag.
    const targetSway=-Math.sin(a)*(1-.23*lateral-.16*shuffle)-.24*steer;
    const sway=targetSway+(u.actorMotion.value.x-targetSway)*lateral*Math.exp(-dt*30);
    const rise=Math.sin(a)**2*(1-.45*lateral-.18*shuffle), turn=-Math.cos(a)*moving;
    u.actorMotion.value.set(sway,rise,moving,turn);
    // The loose edge lags the hips. Store residual sway and torso
    // rotation separately so the cotton relaxes after a steering change.
    trailing+=(sway-trailing)*(1-Math.exp(-dt*12));
    twist+=(turn+.58*steer-twist)*(1-Math.exp(-dt*16));
    fabric.x=Math.max(-1,Math.min(1,trailing-sway));
    fabric.y=Math.max(-1,Math.min(1,twist));
    u.actorBody.value.set(moving*Math.sin(2*a-.8),.014*sway,.010*rise-.003*moving+.002*(1-moving)*Math.sin(time*2.55),.018*moving);
    u.actorLook.value.set(.275*steer+.016*Math.sin(time*1.89),.065*moving+.020*Math.sin(time*2.91));
    // Glance into a turn and settle, with a short asymmetric lid cycle.
    const clock=time%14.6;
    const beat=clock<4.6?clock-2.34:clock<9?clock-6.93:clock<11?clock-9.86:clock-13.51;
    const blink=ease((beat+.084)/.084)*(1-ease((beat-.024)/.134));
    const glance=.38*Math.tanh(4*Math.sin(time*1.55))+.17*Math.sin(2.14*time);
    u.actorEyes.value.set(1.47*steer+glance,blink);
    const {x,z}=group.position, heading=group.rotation.y;
    const c=Math.cos(heading), s=Math.sin(heading);
    // Preserve the last pivot's lift envelope as the shoe lands.
    if(cadence>=.14)lastPivot=ease((Math.abs(turnRate)-.45)/1.5);
    const pivot=lastPivot;
    // Aim at mid-stance, a quarter cycle ahead. As the operator turns
    // around the deck 1.05 m away, step in 17 cm on a full pivot.
    // Let a braking shoe coast down with the deck instead of racing
    // sideways to recover its nominal stride just before landing.
    const braking=priorSpeed>speed+.001&&Math.abs(turnRate)<.01;
    priorSpeed=speed;
    const swingSpeed=braking ? .78+.98*speed : 5.2;
    const ahead=Math.min(.12,.25/Math.max(.2,cadence));
    const lead=ahead*turnRate;
    // Place the loaded leg first. A trailing shoe can come underneath the
    // body on a lateral step if the other leg has made room for it.
    let support, supportSole, supportHalf;
    for(let j=0;j<2;j++) {
      const i=p<.5?1-j:j;
      const foot=feet[i], side=i?-1:1, baseX=.10*side, baseZ=i?.170:-.169;
      const t=Math.min(1,Math.max(0,(2*p-i-.05+.05*pivot)/(.91+.09*pivot)));
      const flex=Math.sin(Math.PI*t)**2;
      const angle=flex*(.275*Math.cos(Math.PI*(t+.07))+.045)*(1-.7*lateral),sn=Math.sin(angle);
      const lift=(1-.17*shuffle)*((.043-.009*pivot)*flex+.023*pivot*ease(flex/.44))+.208*Math.max(0,sn)+.092*Math.max(0,-sn);
      const cm=Math.cos(angle)-1;
      // Reproject the loaded ankle from world space. During swing, reach
      // into the turn and shorten the fore/aft stride in proportion to it.
      // Aim at the next support point around the axle. Before touchdown,
      // include the remaining swing time in the arc that the deck sweeps.
      const timeLeft=Math.max(0,.93-t)*.5/Math.max(.2,cadence);
      const bearing=lead+turnRate*sustained*Math.min(.085,timeLeft);
      const rs=Math.sin(bearing),rc=Math.cos(bearing);
      const strideZ=baseZ-.68*(p-ease((t-.05)/.89));
      // During a turn in place the outside foot will swing toward the
      // mower after it lands. Reserve up to four centimetres for that arc.
      const reserve=side*turnRate>0?.04*(1-ease(speed/.6))*sustained:0;
      const aimZ=strideZ*(1-pivot)+pivot*(1.05-.88*rc-.14*side*rs-reserve+.44*speed*ahead);
      const dx=foot.x-x, dz=foot.z-z;
      const reset=!foot.valid || dx*dx+dz*dz>.55*.55;
      const release=reset?1:ease((flex-.12+.025*pivot)/(.40-.36*pivot));
      const holdYaw=reset?0:foot.heading-heading;
      // During each stride, place the ball of the foot on the same
      // patch of ground through the small pitch change at heel strike.
      const roll=reset?0:foot.along-(.06*(1+cm)-.076*sn);
      const holdX=reset?baseX:c*dx-s*dz+roll*Math.sin(holdYaw);
      const holdZ=reset?aimZ:s*dx+c*dz+roll*Math.cos(holdYaw);
      // Recover the original forward stride at the next full swing.
      if(reset || cadence<.14 || Math.abs(turnRate)>.02 || lateral>.01)foot.walk=false;
      else if(flex>.5)foot.walk=true;else if(flex<.165)foot.walk=false;
      // Bound the ankle reach, yaw and swing speed on sudden reversals.
      const aimX=baseX+side*Math.max(-.065,Math.min(.211,.047*pivot-side*.96*rs*(1-.30*(1-shuffle)*ease(speed/.45))));
      // Ease the free ankle through toe-off and heel strike. Leave sustained
      // turns their full lateral travel once the steering has settled.
      const rocker=Math.max(0,lift-.06*sn-.076*cm);
      const envelope=1-pivot*(1-.74*shuffle)*(1-ease((rocker-.003)/.029));
      // Carry the lifted foot further on moving turns to reach the next plant in time.
      const carry=1+(.01+.05*ease(speed/.20))*pivot*ease(flex/.46);
      const swingLimit=envelope*carry*swingSpeed*dt/Math.max(.001,Math.hypot(aimX-holdX,aimZ-holdZ));
      // A stopped deck should not drag an airborne foot to a new
      // horizontal target as its step winds down.
      const rate=reset?1:cadence<.14?0:Math.min(foot.walk?1:release,swingLimit);
      const yaw=Math.max(-.26,Math.min(.26,holdYaw*(1-rate)+.72*lead*rate));
      // A turned boot has a different inner extent from a straight one.
      // Fit to both shoe meshes across the permitted yaw range, in metres.
      // Leave 17 mm between these estimates, then limit actual sole spread
      // independently. The supporting leg always retains priority.
      const toe=side*yaw, innerHalf=.068-.09*toe+.279*toe*toe;
      const soleOff=(.06*(1+cm)-.076*sn)*Math.sin(toe);
      const inner=j===0?-.085:Math.max(-.085,innerHalf+supportHalf+.017-support);
      const outer=j===0?.40:Math.min(.40,.647-supportSole-soleOff);
      const ankleX=Math.max(inner,Math.min(outer,side*(holdX+(aimX-holdX)*rate)));
      if(j===0){support=ankleX;supportHalf=innerHalf;supportSole=ankleX+soleOff;}
      const reach=side*ankleX-baseX;
      const ankleZ=Math.max(-.24,Math.min(.218,holdZ+(aimZ-holdZ)*rate));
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
      foot.along=along;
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

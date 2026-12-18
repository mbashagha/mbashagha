// v043 geometry with the local stride and follow-through fields from Blender.
// Coordinates here are Three.js metres. Blender -Y is Three.js +Z.
import * as THREE from 'three';

const fields = `
attribute float actorPart;
uniform vec4 groomLag095;
uniform vec4 actorMotion;
uniform vec4 actorBody;
uniform vec4 actorRight;
uniform vec4 actorLeft;
uniform vec2 actorSteps;
uniform vec2 actorLook;
uniform vec2 actorEyes;
uniform vec4 actorPivot;
uniform vec4 actorHips;
uniform vec4 actorKneeR;
uniform vec4 actorKneeL;

// Translate the belt, then rotate the two sides about the pelvis.
vec3 beltShift(vec3 q){
    return vec3((q.z-.024)*actorHips.z,actorHips.x+q.x*actorHips.w,actorHips.y-q.x*actorHips.z);
}

// The foot and the pelvis supply the endpoints. Turn cloth cross sections
// toward the corresponding bone, easing smoothly across the patella.
vec2 boneSlope(bool right, float z){
    vec3 knee=(right ? actorKneeR : actorKneeL).xyz;
    vec2 ankle=right ? vec2(actorPivot.x,-actorRight.x) : vec2(actorPivot.y,-actorLeft.x);
    vec2 hip=vec2(.021*actorMotion.x,actorHips.y+(right ? -.111 : .111)*actorHips.z);
    vec2 g=mix((knee.xz-ankle)/.361,(hip-knee.xz)/.376,smoothstep(.363,.540,z));
    return g*smoothstep(.11,.251,z)*(1.-smoothstep(.580,.825,z));
}

vec3 turnSection(vec3 q, vec2 g){
    float h=inversesqrt(1.+dot(g,g));
    vec2 axis=g*h;
    float dy=dot(q.xz,axis);
    q.xz+=axis*(q.y-dy/(1.+h));
    q.y=h*q.y-dy;
    return q;
}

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

uniform vec4 actorSpine;
uniform vec4 actorNeck;
uniform vec4 actorGesture;
uniform vec4 actorBreath;
uniform vec4 actorUpperR;
uniform vec4 actorUpperL;
uniform vec4 actorForeR;
uniform vec4 actorForeL;

vec3 rotated95(vec3 p,vec4 r) {
    return p+2.*cross(r.xyz,cross(r.xyz,p)+r.w*p);
}
float headWeight95(vec3 p){
    return actorPart>6.5 ? .64+.36*smoothstep(1.406,1.596,p.y)
                         : smoothstep(1.468,1.531,p.y+.043*smoothstep(.145,.213,p.z));
}
vec4 neck95(vec3 p){
    float w=headWeight95(p);
    return normalize(mix(actorSpine,actorNeck,w));
}
float sleeve95(vec3 p) {
    return smoothstep(1.092,1.154,p.y)*smoothstep(.151,.193,abs(p.x))*(1.-smoothstep(1.247,1.366,p.y));
}
vec3 arm95(vec3 p,vec3 v,bool point){
    bool r=p.x>0.;
    float side=r?1.:-1.;
    vec3 shoulder=vec3(.215*side,1.354,.120),wrist=vec3(.185*side,1.102,.405);
    vec3 elbow=vec3(.274*side,1.135,.228),pivot=vec3(0.,1.455,.103);
    vec4 upper=r?actorUpperR:actorUpperL,lower=r?actorForeR:actorForeL;
    float hinge=smoothstep(-.056,.051,dot(p-elbow,vec3(-.031*side,-.50,.866)));
    vec3 bicep,forearm;
    if(point){
      vec3 axis=rotated95(shoulder-pivot,actorSpine)+pivot+actorBody.yzw;
      bicep=axis+rotated95(p-shoulder,upper);
      forearm=wrist+rotated95(p-wrist,lower);
    }else{
      bicep=rotated95(v,upper);forearm=rotated95(v,lower);
    }
    vec3 arm=mix(bicep,forearm,hinge);
    return mix(arm,v,smoothstep(.354,.398,p.z));
}
vec3 expression95(vec3 p) {
    vec3 u=vec3(p.x,.112-p.z,p.y-1.546)*1000.;
    float X=dot(u,vec3(.991913,-.116281,.050867));
    float D=dot(u,vec3(-.103543,-.973159,-.205525));
    float Z=dot(u,vec3(-.0734,-.198596,.977329));
    float a=abs(X),s=sign(X),front=smoothstep(48.,83.,D);
    vec2 mouth=vec2((a-26.)/13.,(Z-6.)/11.);
    vec2 arch=vec2((a-25.)/22.,(Z-97.)/11.);
    vec2 cheek=vec2((a-39.)/21.,(Z-41.)/23.);
    vec2 lid=vec2((a-32.)/17.,(Z-71.)/9.);
    float smile=actorGesture.y*(1.-.17*s);
    float blink=actorEyes.y;
    float corner=smile*exp2(-dot(mouth,mouth));
    float brow=(actorGesture.z*(1.+.48*s)-blink*.21)*exp2(-dot(arch,arch));
    float volume=(smile+actorGesture.w)*exp2(-dot(cheek,cheek));
    float orbit=exp2(-dot(lid,lid));
    float lift=(1.93*corner+.87*volume+1.47*brow-.30*blink*orbit)*front;
    float width=s*(1.42*corner+.44*volume)*front;
    float protrude=(-1.07*corner+.83*volume+.47*blink*orbit)*front;
    p+=.001*vec3(.991913*width-.103543*protrude-.0734*lift,
                 .050867*width-.205525*protrude+.977329*lift,
                 .116281*width+.973159*protrude+.198596*lift);
    return p;
}

vec3 actorPoint(vec3 p) {
    float sway=actorMotion.x, rise=actorMotion.y, moving=actorMotion.z, turn=actorMotion.w;
    float wave=actorBody.x;
    vec3 collar=actorBody.yzw;
    float x=p.x, y=-p.z, z=p.y;
    if (actorPart<1.5) {
        // Join the shoulder girdle smoothly to the changing pelvis above
        // the waistband. The cuffs continue with the rotating upper arms.
        float shoulder=smoothstep(.912,1.356,z);
        float hem=1.-smoothstep(.88,1.08,z);
        float drape=(1.-smoothstep(1.12,1.34,z))*smoothstep(.86,.98,z)*(1.-smoothstep(.17,.21,abs(x)));
        float backWeight=smoothstep(-.07,.02,y);
        float wrinkle=drape*sin(z*40.+x*20.+3.*cos(x*18.));
        vec3 pivot=vec3(0.,1.455,.103);
        vec3 upper=pivot+rotated95(p-pivot,actorSpine)+collar;
        p+=beltShift(position)*(1.-smoothstep(.888,1.170,z));
        p+=vec3(.021*sway+.001*hem*wave,.013*rise-.010*x*hem*sway-.0015*hem*wave,0.);
        p=mix(p,upper,shoulder);
        float chest=smoothstep(.94,1.25,z)*(1.-smoothstep(1.29,1.427,z))*(1.-smoothstep(.105,.213,abs(x)));
        float pressure=actorBreath.x;
        p.z+=chest*pressure*(.0024+.0026*clamp((position.z-.074)*9.,-1.,1.));
        p.x+=x*.0081*chest*pressure;
        p.z+=-.003*wrinkle*(2.*backWeight-1.)*sway-(.002*hem+.0017*wrinkle)*wave;
        float band95=smoothstep(1.332,1.443,z)*(1.-smoothstep(.053,.153,abs(x)));
        float rib95=smoothstep(.087,.136,position.z)*band95;
        p.y-=.008*rib95;
        p.z-=.0007*rib95;
        if(abs(x)>.151)p=mix(p,arm95(position,position,true),sleeve95(position));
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
            vec4 k=right ? actorKneeR : actorKneeL;
            float hip=clamp((z-.449)/.371,0.,1.);
            float ankle=1.-clamp((z-.103)/.346,0.,1.);
            hip=mix(hip,smoothstep(.449,.820,z),.18);
            ankle=mix(ankle,1.-smoothstep(.103,.449,z),.18);
            float knee=1.-ankle-hip;
            float freeLeg=1.-smoothstep(.502,.637,z)*(1.-smoothstep(.0,.097,abs(x)));
            vec3 mid=k.xyz;
            mid=mix(.5*(actorKneeR.xyz+actorKneeL.xyz),mid,freeLeg);
            vec3 belt=beltShift(p)+vec3(.021*sway,.013*rise,0.);
            vec3 delta=vec3(reach,lift,-advance);
            float centre=mix(mix(-pivot,right ? -.052 : .138,1.-ankle),.024,hip);
            vec3 q=vec3(x-side*.122,0.,-y-centre);
            p+=knee*mid+hip*belt+ankle*delta;
            p+=freeLeg*(turnSection(q,boneSlope(right,z))-q);
            // A soft fold behind the bending knee. Carry the cuff only
            // through part of the shoe's roll so its edge remains loose.
            float crease=(z-.423+side*.21*(x-side*.122))/.066;
            p.z+=.006*flex*sin(115.*(z-.42)+32.*side*x)*exp(-crease*crease)*smoothstep(.0,.075,y+centre);
            boot=1.-smoothstep(.123,.250,z);
            p.z-=boot*(-sn*(z-.078)+cm*(y-pivot));
            p.y+=boot*(sn*(y-pivot)+cm*(z-.078));
        }else{
            p.x+=reach;
            p.z-=advance+cm*(y-pivot)-sn*(z-.078);
            p.y+=lift+sn*(y-pivot)+cm*(z-.078);
        }
        vec2 ankle=vec2(.10*side+reach,-pivot-advance);
        vec2 q=p.xz-ankle;
        p.xz+=boot*((cos(yaw)-1.)*q+sin(yaw)*vec2(q.y,-q.x));
        // Where the cloth brushes together, compress only the two inner
        // surfaces. Evaluate the separating plane at the animated height,
        // so a swinging cuff can pass a planted one in either direction.
        if(actorPart<2.5&&z<.64){
            float height95=p.y;
            float ankles95=.5*(actorPivot.x+actorPivot.y);
            float knees95=.5*(actorKneeR.x+actorKneeL.x);
            float plane95=mix(ankles95,knees95,smoothstep(.101,.435,height95));
            plane95=mix(plane95,.021*sway,smoothstep(.435,.786,height95));
            float d95=side*(p.x-plane95);
            float give95=max(0.,.023-d95);
            float relaxed95=max(0.,.037-give95);
            float push95=.0045+relaxed95*relaxed95/.074-d95;
            if(give95>0.)p.x+=side*push95*(1.-smoothstep(.514,.638,z));
        }
    }
    else if(actorPart<5.5)p=arm95(p,p,true);
    else {
        if(actorPart<6.5)p=expression95(p);
        vec3 pivot=mix(vec3(0.,1.455,.103),vec3(0.,1.546,.112),headWeight95(position));
        vec3 q=p-pivot;
        p=rotated95(q,neck95(position))+pivot+collar;
        // Lengthen the upper neck above the crew band, leaving the ends
        // of the curls in contact with the shoulder rather than levitating.
        float head95=actorPart>6.5?smoothstep(1.391,1.513,z)
            :smoothstep(1.451,1.508,z+.036*smoothstep(.154,.198,position.z));
        p.y+=0.0130*head95;
        if(actorPart<6.5){
            // The base rotates with the ribbed collar. Ease the front of
            // the throat behind the band, keeping full coverage at either shoulder.
            float under=1.-smoothstep(1.437,1.469,z);
            p.y-=.010*under;
            p.z+=.002*under;
        }
        if(actorPart>6.5){
            float loose=1.-smoothstep(1.396,1.624,z);
            vec3 lag=groomLag095.xyz+groomLag095.w*vec3(q.z,0.,-q.x);
            lag.y+=.16*lag.x*clamp(8.*x,-1.,1.);
            p+=loose*lag;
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

vec3 orientHair095(vec3 dir,float height){return rotated95(dir,neck95(position));}
// End hair orientation
`;

function deform(material,uniforms) {
  material.customProgramCacheKey=()=> 'garden-character-095';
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
        if(actorPart>2.5&&actorPart<4.5&&color.b<0.){
          vFibre=1.;
          vColor.b=-color.b;
        }
        if(actorPart>4.5&&actorPart<5.5&&color.r<0.){
          vFibre=-1.;
          vColor.r=-color.r;
        }
        if(actorPart>4.5&&actorPart<5.5&&color.g<0.){
          vFibre=1.;
          vColor.g=-color.g;
        }
        if(actorPart<1.5&&color.b<0.){
          vFibre=1.;
          vComb=-color.b-1.;
          vColor.rgb=vec3(.541,.557,.568);
        }

        if(actorPart>5.5&&actorPart<6.5){
          vComb=dot(normal,vec3(-.103543,-.205525,.973159));
          if(color.b>.99){
            vFibre=1.;vColor.rgb=vec3(.285,.259,.230);
          }else if(color.b<-.5){
            vFibre=-1.;vColor.rgb=vec3(.182,.076,.050);
          }
          // A small reflection shift follows the eye-to-camera ray.
          vec3 toEye95=normalize(-(modelViewMatrix*vec4(vec3(0.,1.61,.204)+actorBody.yzw,1.)).xyz);
          vec3 rightEye95=mat3(modelViewMatrix)*rotated95(vec3(.991913,.050867,.116281),actorNeck);
          vec3 upEye95=mat3(modelViewMatrix)*rotated95(vec3(-.073400,.977329,.198596),actorNeck);
          vSurface=vec2(dot(toEye95,rightEye95),dot(toEye95,upEye95));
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
          vec3 radial=vec3(position.x,max(position.y-1.612,0.),position.z-.086);
          vec3 mass=normalize(mat3(modelMatrix)*orientHair095(radial*vec3(8.,6.,6.35),position.y));
          vec3 view=normalize(cameraPosition-(modelMatrix*vec4(position,1.)).xyz);
          vec3 sunDir=vec3(.891,.3896,-.2332);
          vec3 tangent=normalize(mat3(modelMatrix)*orientHair095(strand,position.y));
          vSurface=vec2(dot(mass,sunDir),1.-max(0.,dot(mass,view)));
          vFibre=dot(tangent,normalize(view+sunDir));
          vComb=color.r;
          vec3 skull=vec3(dot(radial,vec3(.9919,.0509,.1163)),radial.y,dot(radial,vec3(-.1035,-.2055,.9732)));
          float density=smoothstep(.74,1.08,length(skull*vec3(9.8,7.6,7.85)));
          vFront085=clamp(color.b,.12,1.)*.6+density*.4;
          vColor.rgb=vec3(.024,.013,.008)*(color.g/.69);
          if(color.b<.1)vColor.r=1.-10.*color.b;
        }
      `);
      shader.fragmentShader='uniform sampler2D actorPigment; uniform sampler2D actorFeatures; uniform vec4 actorGesture; uniform vec2 actorEyes;\n'+rest+shader.fragmentShader.replace('#include <opaque_fragment>',`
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
          // Irregular yarn density anchored to the unposed fabric. Fade
          // across a pixel instead of letting it crawl as the camera moves.
          vec3 cell=floor((q+.372*q.zxy-.19*q.yzx)*703.);
          vec3 h=fract(cell*vec3(.1031,.11369,.13787));
          h+=dot(h,h.yzx+19.19);
          float grain=fract((h.x+h.y)*h.z)-.5;
          float fine=1.-smoothstep(.001,.0058,span);
          outgoingLight*=1.+grain*.106*fine;
          float a=abs(q.x);
          if(kind<1.5){
            float neck=length((q-vec3(0.,1.484,.072))*vec3(4.8,7.4,4.5));
            outgoingLight*=1.-.32*(1.-smoothstep(.39,1.27,neck));
            float napeShadow=smoothstep(1.386,1.448,q.y-.32*q.x*q.x)*(1.-smoothstep(.104,.167,a))
                           *(1.-smoothstep(.03,.123,q.z));
            outgoingLight*=1.-.18*napeShadow;
            outgoingLight*=mix(vec3(.95,1.,1.045),vec3(.98,.962,.929),sun);
            outgoingLight=vec3(1.055,1.09,1.132)*outgoingLight+vec3(.066,.073,.076)*rim;
            float arm=smoothstep(.125,.215,a)*smoothstep(1.06,1.18,q.y);
            float occlusion=arm*(1.-smoothstep(-.74,.08,worldN.y));
            outgoingLight*=mix(vec3(1.),vec3(.71,.75,.77),occlusion);
            outgoingLight+=vec3(.039,.047,.051)*(1.-sun)*(1.+arm*.23)*(1.-occlusion*.79);
            float rear=1.-smoothstep(-.062,.070,q.z);
            float softSide=smoothstep(-.097,.145,vSurface.x);
            vec3 sky=mix(vec3(.42,.48,.55),vec3(.639,.602,.539),softSide);
            float backPanel=rear*(1.-arm*.66)*(1.-napeShadow);
            outgoingLight=mix(outgoingLight,sky,.174*backPanel+.065*rear);
            // Sky fill wraps onto the raised shoulder, falling away at the armhole.
            outgoingLight+=vec3(.071,.100,.110)*arm*(1.-occlusion)*(.55+.45*rear);
            outgoingLight+=vec3(.044,.080,.091)*backPanel*(.5+.5*worldN.y);
            // Let the shoulder pick up sky reflected off the pale paving.
            float shoulder95=arm*rear*(1.-.73*occlusion)*(.41+.59*smoothstep(-.31,.4,worldN.y));
            outgoingLight+=vec3(.118,.139,.15)*shoulder95;
            vec3 high=max(outgoingLight-.54,vec3(0.));
            outgoingLight+=high/(1.+high*3.18)-high;
            // The crew rib has two rows of lockstitch at the outside and
            // narrow wales running from shoulder to neck.
            if(vFibre>.5){
              float wale=cos(176.*atan(q.z-.108,.73*q.x))*fine;
              float tuck=smoothstep(.78,1.,vComb);
              outgoingLight*=.86+.15*smoothstep(0.,.34,vComb)-.16*tuck+.041*wale;
              outgoingLight*=1.-.13*(1.-smoothstep(.012,.054+min(.12,span*9.),abs(vComb-.851)));
            }else{
              // Armhole follows the shoulder, cuff follows the humerus.
              float dart=a-.201+.18*(q.z-.107)+.48*(q.y-1.397)*(q.y-1.397);
              float band=smoothstep(1.182,1.276,q.y)*smoothstep(.124,.172,a);
              float w=clamp(.36*span,.0008,.006);
              float top=1.-smoothstep(.00045,.0017+w,abs(dart));
              float ridge=1.-smoothstep(.0007,.0032+w,abs(dart-.004));
              outgoingLight*=1.+band*(.065*ridge-.133*top);
              float cuff=dot(vec3(a,q.yz)-vec3(.245,1.201,.182),vec3(-.301,.817,-.494));
              float sleeve=smoothstep(.142,.181,a)*smoothstep(.108,.147,q.z)*smoothstep(1.123,1.174,q.y);
              float hem=q.y-.841-.108*q.x*q.x;
              float line=mix(hem,cuff,sleeve);
              float doubleRow=abs(abs(line-.0195)-.00165);
              float seam=1.-smoothstep(.0004,.0014+w,doubleRow);
              float roll=1.-smoothstep(.0004,.0014+w,abs(line-.0016));
              outgoingLight*=1.-(.082+.085*fine)*seam+.073*roll;
              float side=abs(q.z-.029-.139*(q.y-.85));
              float sideSeam=smoothstep(.152,.194,a)*(1.-smoothstep(1.13,1.213,q.y));
              outgoingLight*=1.-.105*sideSeam*(1.-smoothstep(.0003,.0011+w,side));
              if(!gl_FrontFacing)outgoingLight=.023*outgoingLight+vec3(.011,.008,.006);
            }
          }else{
            // Umber cotton twill, with less direct colour gain than the
            // earlier ochre response. Keep soft reflected light in the knee.
            float seam=(1.-smoothstep(.0,.051,a))*smoothstep(.53,.69,q.y);
            float crease=.74+.26*smoothstep(-.26,.22,worldN.y);
            float litSide=smoothstep(-.69,.47,vSurface.x);
            float lower=1.-smoothstep(.48,.696,q.y);
            float hem=smoothstep(.757,.85,q.y);
            vec3 direct=reflectedLight.directDiffuse;
            outgoingLight=outgoingLight*vec3(.54,.525,.481)*crease+direct*vec3(1.76,1.806,1.845)*sun;
            float inside=(1.-litSide)*(1.-smoothstep(.059,.176,a));
            float sheltered=inside*lower;
            outgoingLight+=vec3(.007,.0058,.004)*litSide*(.29+.71*lower);
            outgoingLight+=vec3(.013,.014,.013)*rim+vec3(.016,.013,.010)*sun;
            outgoingLight*=(1.-.47*hem)*(1.-.41*seam)*(1.-.67*sheltered)*(1.-.32*smoothstep(.53,.75,q.y)*sun);
            outgoingLight+=vec3(.0022,.0014,.0008)*(1.-sun);
            // The dark weave holds a warm grazing reflection. Keep the
            // bottom of the folds cool without lifting all the shadow values.
            outgoingLight*=mix(vec3(.733,.684,.575),vec3(1.145,.897,.708),sun);
            outgoingLight+=vec3(.014,.005,.0018)*litSide*sun;
            float f=clamp((q.y-.643)/.161,0.,1.);
            float t=(a-.111-.004*f)/(.065+.003*f);
            float r=min(abs(t),1.);
            float base=.643+.020*pow(r,1.28)+.011*smoothstep(.83,1.,r)-.004*t;
            float d=min(min((1.-abs(t))*.066,q.y-base),.804-.004*t-q.y);
            float filterWidth=clamp(max(coverage.x,coverage.y),.001,.006);
            float back=1.-smoothstep(-.030,.015,q.z);
            float piping=1.-smoothstep(.0003,.0018+filterWidth*.75,abs(d+.001));
            float stitch=1.-smoothstep(.0001,.0014+filterWidth,abs(abs(d-.005)-.0017));
            outgoingLight*=1.+back*(.58+.33*(1.-smoothstep(-.2,.68,t)))*(-.33*piping+.154*stitch);
            float outside=smoothstep(.154,.192,a);
            float ridge=1.-smoothstep(.0008,.002+sideWidth,abs(vSurface.y-.004));
            float valley=1.-smoothstep(.0005,.002+sideWidth,abs(vSurface.y));
            outgoingLight*=1.+outside*(.159*ridge-.289*valley);
            float h=q.z+(q.x>0.?.175:-.151);
            float height=q.y-.068+.0058*(1.-smoothstep(-.046,.017,h))-.068*max(0.,h-.021);
            float cuff=1.-smoothstep(.001,.003+filterWidth,abs(height-.021));
            outgoingLight*=(1.+.11*litSide*(1.-smoothstep(.076,.132,height))-.15*cuff)*(1.+.111*grain*fine);
          }
        }else if(kind<4.5){
          // White canvas, rounded rubber and the shadow of the trouser leg.
          float height=smoothstep(.0,.044,q.y);
          float z=q.z+(kind<3.5?.26094:-.07925);
          float x=abs(q.x)-.099;
          float toe=smoothstep(.129,.242,z);
          float shade=1.-.31*(1.-toe)*smoothstep(.042,.105,q.y);
          outgoingLight*=mix(vec3(.431,.434,.356),vec3(.826,.898,.943),height)*shade;
          outgoingLight+=vec3(.013,.016,.016)*height*toe;
          if(vFibre<.5){
            float w=clamp(.33*span,.00065,.0045);
            float topline=1.-smoothstep(.0004,.0014+w,abs(q.y-.016));
            float lid=abs(x)-.031+.076*(z-.15);
            float toeCap=z-.234+6.7*x*x;
            float edge=max(-lid,toeCap)+.0012*(1.-smoothstep(.0,.005,abs(lid+toeCap)));
            float seam=1.-smoothstep(.0006,.002+w,abs(edge));
            float stitch=1.-smoothstep(.00025,.0012+w,abs(edge+.004));
            float tab=1.-smoothstep(.0005,.0016+w,abs(z-.064-.25*(q.y-.04)));
            float eye=clamp(floor((z-.14)*62.5),0.,4.);
            float offset=z-.148-eye*.016-(2.*mod(eye,2.)-1.)*.066*x;
            float hole=length(vec2(abs(x)-(.027-.0012*eye),offset));
            float socket=1.-smoothstep(.001,.0036+w,hole);
            outgoingLight*=1.+(.081*stitch-.153*seam-.117*tab-.48*socket)*smoothstep(.022,.046,q.y)-.173*topline;
          }else outgoingLight=outgoingLight*1.12+vec3(.041,.037,.032);
        }else if(kind<5.5){
          float top=smoothstep(-.31,.86,worldN.y);
          if(vFibre>.5){
            // Warm reflected light and fine pigmentation on the arm. Keep
            // the contact shadow under the sleeve attached to its opening.
            float opening=dot(vec3(abs(q.x),q.yz)-vec3(.245,1.201,.182),vec3(.301,-.817,.494));
            float shelter=1.-smoothstep(-.007,.042,opening);
            float fine=1.-smoothstep(.0005,.0037,span);
            vec3 cell=floor((q+.274*q.yzx-.461*q.zxy)*568.);
            vec3 h=fract(cell*vec3(.1091,.1247,.1311));
            h+=dot(h,h.yzx+19.19);
            float pores=fract((h.x+h.y)*h.z)-.5;
            // The same warm pigment response as the neck. Use the
            // shadowed light for the tendons and a soft sheen across them.
            float key=clamp(outgoingLight.r/max(.044,diffuseColor.r),.177,1.81);
            float warmth=smoothstep(.59,1.49,key);
            vec3 skinLight=mix(vec3(.935,1.,1.052),vec3(1.054,1.01,.914),warmth);
            float sky=smoothstep(-.16,.87,worldN.y);
            float strength=.144+.654*key+.334*sky+.115*incidence;
            vec3 H=normalize(vViewPosition)+mat3(viewMatrix)*vec3(.891,.3896,-.2332);
            float gloss=pow(clamp(dot(normal,H)*inversesqrt(max(dot(H,H),.00001)),0.,1.),18.);
            vec3 sheen=vec3(.982,.907,.817)*gloss*(.021+.067*gloss)*(.21+.79*warmth);
            float rimSun=clamp(.13+.52*incidence+.58*worldN.y,0.,1.);
            vec3 scatter=vec3(.115,.070,.047)*rim*(.18+.82*rimSun);
            float sheenWidth=clamp(.94*worldN.y+.34*incidence,.0,1.);
            vec3 reflectedSky=vec3(.044,.038,.035)*sheenWidth*sheenWidth*(.43+.92*edge);
            outgoingLight=diffuseColor.rgb*skinLight*strength+sheen+scatter+reflectedSky;
            outgoingLight*=(1.-.59*shelter)*(1.+.103*pores*fine);
            // Fine, uneven forearm hair leans towards the wrist. Dissolve
            // before it becomes smaller than the pixel footprint.
            if(q.z<.46){
              float arm=smoothstep(.221,.273,q.z)*(1.-smoothstep(.398,.46,q.z));
              float bicep=smoothstep(.006,.031,opening)*(1.-smoothstep(.054,.101,opening));
              float radial=(abs(q.x)-.241)-.343*(q.z-.207);
              float valley=radial+.007+.32*(q.y-1.194);
              float ridge=radial-.007+.358*(q.y-1.194);
              outgoingLight*=1.+bicep*(.091*exp2(-10831.*ridge*ridge)-.068*exp2(-10360.*valley*valley));
              float axisX=.274-.463*clamp(q.z-.249,0.,.169);
              float axisY=1.136-.167*(q.z-.259);
              float a=atan(q.y-axisY,abs(q.x)-axisX);
              float lateral=(abs(q.x)-axisX)*23.8;
              vec2 tendon=lateral-vec2(.39,-.36)-vec2(2.34,-1.72)*(q.z-.306);
              vec2 lineA=exp2(-47.*tendon*tendon);
              vec2 lineB=exp2(-67.*(tendon+.142)*(tendon+.142));
              float form=dot(lineA-.614*lineB,vec2(.091,.062));
              outgoingLight*=1.+arm*top*form;
              // Wrap brushed forearm hairs around the unposed radius. Keep
              // the underside clean and break up the transition at the elbow.
              float outer95=smoothstep(-1.51,-.17,a)*(1.-smoothstep(1.75,2.63,a));
              float wash95=(.16+.84*outer95)*arm*(1.-smoothstep(.0026,.006,span));
              vec2 map95=vec2(192.+248.*step(0.,q.x)+clamp(q.z-.199,0.,.260)*896.+6.*sin(a*2.+q.z*12.),
                               401.+min(2.3,max(-2.2,a-.38))*18.31+2.6*sin(q.z*66.));
              float fibre95=texture2D(actorFeatures,(map95-vec2(181.,352.))/vec2(512.,544.)).r*(255./184.)-1.;
              outgoingLight*=1.+wash95*((.38+.132*fine)*fibre95-.014);
              float pulse95=lateral-.47+.118*sin(28.*q.z+q.x*17.)-.71*(q.z-.337);
              float vigour95=top*smoothstep(.26,.322,q.z)*(1.-smoothstep(.402,.453,q.z));
              float fade95=exp2(-92.*pulse95*pulse95)-.81*exp2(-102.*(pulse95+.104)*(pulse95+.104));
              outgoingLight+=vigour95*(vec3(.014,.008,.005)*fade95-vec3(.011,.002,.000)*exp2(-22.*pulse95*pulse95));
              // A warm fold under the radial muscle as the arm bends.
              float bend95=exp2(-300.*(q.z-.225)*(q.z-.225))*smoothstep(.04,.122,opening);
              outgoingLight*=1.+vec3(.013,-.062,-.048)*bend95;
              float crease=q.z-.237-.27*(q.y-1.168)+.28*(abs(q.x)-.256);
              outgoingLight*=1.-.066*top*(1.-smoothstep(.0003,.0032+coverage.z,abs(crease)));
            }else{
              // Compressed skin at the two bent joints, filtered by distance.
              float u=abs(q.x)-(q.x<0.?.183:.179);
              float knuckle=smoothstep(.503,.519,q.z);
              float ray=fract(u/.020)-.5;
              float a=atan(1.078-q.y,q.z-.5)-.015-.32*ray*ray-.12*smoothstep(.009,.034,u);
              float d=min(abs(a),abs(a-.94));
              float groove=min(abs(d-.024),abs(d-.118));
              outgoingLight*=1.-.158*(1.-smoothstep(.006,.043+6.*span,groove))*knuckle*fine;
              float pad=(1.-smoothstep(.08,.52,abs(ray)))*smoothstep(.475,.501,q.z);
              float knuckleTop=1.-smoothstep(.0,.013,abs(q.z-.504));
              outgoingLight*=1.+.125*pad*knuckleTop*top;
              float crease=1.-smoothstep(.0,.014,d*.033);
              outgoingLight*=1.-knuckle*crease*vec3(.037,.104,.111);
              // Soft occlusion between individual fingers and the shallow
              // fan of tendons running from the wrist to the knuckles.
              float side95=sign(q.x);
              float width95=clamp((q.z-.432)*16.2,0.,1.);
              float radial95=(u-(1.-width95)*.0105)/(.012+.008*width95);
              float sector95=clamp(floor(radial95),-2.,1.)+.5;
              float strip95=radial95-sector95;
              float proximal95=smoothstep(.439,.455,q.z)*(1.-smoothstep(.494,.512,q.z))*top;
              float cord95=exp2(-24.*strip95*strip95)-.81*exp2(-23.*(strip95+.198)*(strip95+.198));
              outgoingLight*=1.+.135*proximal95*cord95;
              float delta95=abs(ray);
              float indent95=smoothstep(.24,.52,delta95)*(1.-smoothstep(.033,.051,abs(u)));
              float gap95=smoothstep(.484,.51,q.z)*(1.-smoothstep(1.035,1.076,q.y)*.32);
              outgoingLight*=1.-.36*gap95*indent95;
              float plane95=exp2(-12653.*(q.z-.504)*(q.z-.504))*top;
              outgoingLight*=1.+plane95*(.07-.44*indent95);
              float joint95=exp2(-6.5*a*a)*knuckle;
              outgoingLight*=1.+vec3(.017,-.077,-.068)*joint95;
              float crease95=a+.055*sin(5.1*ray)+.084*sector95;
              float seam95=exp2(-940.*crease95*crease95)+.82*exp2(-610.*(crease95-.147)*(crease95-.147));
              outgoingLight*=1.-.178*fine*seam95*knuckle;
              // Ring casts a narrow shadow along the base of the finger.
              float underRing95=(1.-step(0.,side95))*top*exp2(-8300.*(u-.0106)*(u-.0106));
              float rim95=abs(q.z-.509-.0016*ray);
              outgoingLight*=1.-.5*underRing95*(1.-smoothstep(.003,.008+span,rim95));
            }
          }else if(vFibre<-.5){
            // Satin gold. Keep the highlight slim at game distance.
            outgoingLight*=.65+.53*top;
            outgoingLight+=vec3(.43,.286,.103)*rim*top;
            vec3 gloss95=normalize(vViewPosition)+mat3(viewMatrix)*vec3(.891,.3896,-.2332);
            float glint95=pow(clamp(dot(normal,gloss95)*inversesqrt(max(1.e-5,dot(gloss95,gloss95))),0.,1.),43.);
            outgoingLight+=vec3(.81,.603,.344)*glint95;
          }else{
            // Watch face and bevel. A narrow skylight reflection lies
            // over the enamel, hour indices and hands. Fade on small screens.
            vec3 local=1000.*q-vec3(-218.034,1130.723,437.861);
            vec2 dial=vec2(dot(local,vec3(.121411,-.336214,.933927)),dot(local,vec3(.75308,.64417,.13402)));
            float h=dot(local,vec3(-.64665,.68704,.33140));
            float r=length(dial);
            float watch=smoothstep(-10.,-6.,h)*(1.-smoothstep(19.,22.,r));
            if(watch>0.){
              float face=smoothstep(-1.12,-.24,h)*(1.-smoothstep(17.31,17.74,r));
              float mip=1.-smoothstep(.001,.006,span);
              vec3 E=normalize(vViewPosition);
              float across=dot(dial,vec2(.773,-.634))+9.*E.y;
              float band=smoothstep(-14.,-5.,across)*(1.-smoothstep(-3.,1.+796.*span,across));
              vec3 reflect95=reflect(-E,normal);
              float env=dot(inverseTransformDirection(reflect95,viewMatrix),vec3(.61,.79,.047));
              vec3 light=mix(vec3(.044,.036,.023),vec3(.39,.472,.55),smoothstep(.13,.51,env));
              float pin=1.-smoothstep(.72,1.13+750.*span,r);
              float margin=smoothstep(14.7,17.7,r);
              vec3 glass=outgoingLight*(1.-.48*margin)+vec3(.074,.086,.103)*(.12+.88*band);
              glass=mix(glass,vec3(.407,.257,.141),pin*mip);
              float crown=1.-smoothstep(1.12,1.38+530.*span,abs(18.52-r));
              float edge=clamp(span*370.,.07,1.8);
              float bevel=1.-smoothstep(.035,.19+edge,abs(r-18.84));
              vec3 steel=(.38+.33*sun)*outgoingLight+light*(.41+.45*rim);
              steel+=mip*crown*bevel*vec3(.227,.207,.19);
              outgoingLight=mix(outgoingLight,mix(steel,glass,face),watch*(.58+.42*mip));
            }else{
              outgoingLight+=vec3(.009,.008,.006)*(.08+rim*.92);
            }
          }
        }else if(kind>5.5&&kind<6.5){
          // All construction coordinates are attached to undeformed skin,
          // including the orbital rim. Only the travelling iris moves inside it.
          vec3 local95=vec3(q.x,.112-q.z,q.y-1.546)*1000.;
          float D=dot(local95,vec3(-.103543,-.973159,-.205525));
          float X=dot(local95,vec3(.991913,-.116281,.050867));
          float Z=dot(local95,vec3(-.073400,-.198596,.977329));
          vec2 pt=vec2(437.,570.)+vec2(X,73.-Z)*(1840./(872.-D));
          float A=abs(X),s=sign(X);
          float a=abs(pt.x-435.);
          float far95=smoothstep(1.29,2.65,length(vViewPosition));
          float face95=smoothstep(19.,69.,D);
          float ear95=smoothstep(73.,85.,A)*(1.-smoothstep(12.,35.,D))*smoothstep(-11.,9.,Z);
          vec2 uv95=pt;uv95.x=mix(pt.x,437.+abs(pt.x-437.)+(X<0.?15.:0.)-.36*max(0.,D-4.),ear95);
          uv95=(uv95-vec2(248.,352.))/vec2(432.,544.);
          // The small inherited colour field carries only broad colour.
          // Separate the original lighting gradient from feature contrast.
          float diam95=length(vViewPosition);
          float lod95=clamp(log2(max(.001,diam95*.427)),0.,2.7);
          vec4 body95=textureLod(actorPigment,uv95,lod95);
          vec4 broad95=textureLod(actorPigment,uv95,lod95+1.62);
          vec3 pigment=body95.rgb/max(.017,body95.a);
          float clarity=smoothstep(.50,.98,body95.a)*smoothstep(.46,.99,broad95.a);
          vec3 high95=pigment-broad95.rgb/max(.02,broad95.a);
          pigment+=clamp(high95,vec3(-.091),vec3(.058))*clarity*(.34-.12*far95);
          float baked95=smoothstep(-24.,37.,X);
          pigment*=mix(vec3(1.102,1.063,1.048),vec3(.880,.997,1.015),baked95);
          vec3 tone95=pow(max(vec3(0.),(pigment+.055)/1.055),vec3(2.4));
          float tip95=exp2(-.0031*(X-1.)*(X-1.)-.00057*(Z-51.)*(Z-51.))*face95;
          float red95=smoothstep(.26,.65,tone95.r-tone95.g);
          tone95=mix(tone95,vec3(dot(tone95,vec3(.29,.58,.13))),.081*red95+.093*tip95);
          float outside95=smoothstep(43.,72.,A);
          float lower95=1.-smoothstep(-48.,-11.,Z);
          float turn95=smoothstep(23.,80.,D);
          float front95=vFibre>.5 ? 1. : smoothstep(-.19,.41,vComb);
          float wt95=mix(face95,turn95*(.37+.63*front95),max(outside95,lower95));
          wt95*=smoothstep(.15,.95,body95.a)*(1.-smoothstep(57.,90.,A)*.51);
          vec3 base95=vec3(.47,.183,.116);
          float neck95=(1.-smoothstep(-70.,-21.,Z))*(1.-smoothstep(37.,79.,D));
          float under95=1.-smoothstep(-51.,-24.,Z-.008*X*X);
          float browCap95=smoothstep(115.,158.,Z+.007*X*X);
          float root95=Z-158.+.0058*X*X+24.*smoothstep(40.,65.,A)+40.*smoothstep(60.,75.,A)+3.*smoothstep(5.,40.,-X);
          float contact95=(1.-.37*browCap95)*(1.-.16*outside95);
          contact95*=1.-smoothstep(0.,18.,D)*(.29*smoothstep(-17.,2.,root95)+.58*smoothstep(-2.,4.,root95));
          // Neck tendons, throat and the soft occlusion directly under the chin.
          float tendon95=abs(X)-27.+.21*(Z+72.);
          float underChin95=smoothstep(-97.,-42.,Z+.003*X*X)*(1.-smoothstep(14.,58.,A));
          vec3 neckColour95=vec3(.467,.176,.100)*(.78+.23*smoothstep(-112.,-74.,Z));
          neckColour95*=1.-.51*underChin95+.126*exp2(-.008*tendon95*tendon95)
                   +.079*exp2(-.014*X*X-.008*(Z+84.)*(Z+84.));
          // The paired muscles fan out toward the jaw. Work in the shoulder
          // frame here, since the head can turn independently of the rib.
          float height95=(q.y-1.453)*1000.;
          float ax95=abs(q.x)*1000.;
          float column95=ax95-23.-.44*height95;
          float throat95=exp2(-.008*ax95*ax95-.0047*(height95-21.)*(height95-21.));
          float broadTendon95=exp2(-.006*(column95+1.)*(column95+1.));
          float shadedTendon95=exp2(-.009*(column95-12.)*(column95-12.));
          float frontThroat95=smoothstep(.088,.141,q.z)*(1.-smoothstep(1.481,1.507,q.y));
          float ribDist95=height95-.00346*ax95*ax95;
          float cast95=smoothstep(-.039,.04,q.x)*.047+.967;
          neckColour95*=cast95*(1.+frontThroat95*(.15*broadTendon95-.136*shadedTendon95+.138*throat95));
          neckColour95*=1.-.31*smoothstep(.041,.067,abs(q.x))-.245*(1.-smoothstep(.5,10.,ribDist95));
          neckColour95*=1.-.23*exp2(-.0066*ax95*ax95-.018*(height95-10.)*(height95-10.));
          neckColour95+=frontThroat95*vec3(.017,.004,.002);
          float jaw95=(1.-smoothstep(-24.,7.,Z-.008*X*X))*smoothstep(-56.,-30.,Z)*smoothstep(6.,46.,D);
          float side95=smoothstep(43.,68.,A)*(1.-smoothstep(13.,48.,Z))*smoothstep(-55.,-11.,Z)*smoothstep(2.,34.,D);
          float growth95=max(jaw95,side95);
          vec3 border95=mix(base95,vec3(.084,.042,.030),.84*growth95);
          border95*=1.-.32*under95;
          border95=mix(border95,neckColour95,neck95);
          border95=mix(border95,mix(vec3(.54,.178,.118),tone95,.70*body95.a),ear95);
          wt95*=1.-neck95;
          wt95*=1.-under95*(1.-smoothstep(63.,90.,D));
          border95*=1.-.36*under95*growth95;
          wt95*=1.-.84*browCap95;
          tone95=mix(border95,tone95,wt95);
          // Soft contact beneath the side curls. In profile a small
          // piece of the upper ear is visible between those waves.
          float covered95=smoothstep(71.,88.,A)*(1.-smoothstep(32.,63.,D))*smoothstep(-8.,22.,Z);
          tone95*=1.-.66*covered95;
          // Gentle warm bounce on the lower cheek and across the neck.
          float cheek95=smoothstep(36.,74.,D)*smoothstep(18.,39.,A)*(1.-smoothstep(45.,68.,Z));
          tone95*=mix(vec3(1.),vec3(1.041,.981,.951),cheek95);
          float core95=exp2(-.003*(A-50.)*(A-50.)-.004*(Z-21.)*(Z-21.))*smoothstep(17.,64.,D);
          float lowerJaw95=growth95*smoothstep(.25,.96,wt95);
          float archJaw95=Z+52.-.0079*X*X;
          float edgeJaw95=exp2(-.019*(archJaw95-.5)*(archJaw95-.5))*smoothstep(36.,62.,D);
          float jawSide95=(1.-smoothstep(3.,26.,Z-.004*X*X))*smoothstep(-43.,-16.,Z)*smoothstep(34.,74.,D);
          tone95*=1.+.098*jawSide95+.101*jawSide95*smoothstep(8.,35.,X);
          tone95+=vec3(.024,.011,.008)*jawSide95;
          tone95*=1.-.24*edgeJaw95;
          tone95+=vec3(.014,.0068,.003)*jawSide95;
          float chin95=exp2(-.001*X*X-.009*(Z+30.)*(Z+30.))*smoothstep(71.,96.,D);
          tone95+=vec3(.110,.057,.033)*chin95;
          float plane95=exp2(-.0016*(A-56.)*(A-56.)-.003*(Z+19.)*(Z+19.));
          tone95+=vec3(.038,.017,.010)*plane95*(.86+.25*s)*smoothstep(19.,46.,D);
          float cheekLight95=exp2(-.00095*(X-44.)*(X-44.)-.0019*(Z-45.)*(Z-45.));
          tone95+=vec3(.046,.023,.014)*cheekLight95*turn95*smoothstep(18.,33.,X);
          // The sides stay cooler under the jaw. Keep the darker
          // growth on the edge of the chin rather than over the neck.
          float underside95=under95*(1.-smoothstep(59.,93.,D))*smoothstep(-68.,-50.,Z);
          tone95=mix(tone95,vec3(.054,.023,.016)*(1.+.41*smoothstep(-25.,21.,X)),.61*underside95);
          float radix95=exp2(-.0094*X*X-.0021*(Z-64.)*(Z-64.))*smoothstep(68.,89.,D);
          tone95*=1.-.132*radix95;
          tone95*=1.-.078*core95-.154*lowerJaw95-.11*far95*growth95;
          tone95+=vec3(.018,.010,.006)*growth95;
          // End the stubble at the curve where the mandible meets
          // the front of the neck. Keep a distinct, soft contact under
          // the chin when the head is lifted and a little reflected light.
          float bone95=Z+51.46-.0077*X*X+(D-70.+.003*X*X)*.040;
          float softBone95=1.+2.2*smoothstep(13.,44.,A)+.32*(1.-smoothstep(54.,71.,D));
          float shave95=(1.-smoothstep(-2.25,1.45,bone95/softBone95))*smoothstep(-85.,-66.,Z)*(1.-smoothstep(48.,61.,A));
          float roll95=smoothstep(-21.,-3.,bone95);
          vec3 throat95a=mix(neckColour95,vec3(.387,.136,.082),.593*roll95);
          throat95a*=mix(1.,.94,roll95)*(.81+.36*smoothstep(-17.,25.,X));
          tone95=mix(tone95,throat95a,shave95);
          tone95*=1.-.29*exp2(-.21*(bone95-1.)*(bone95-1.))*smoothstep(42.,69.,D);
          float lip95=smoothstep(48.,85.,D)*(1.-smoothstep(64.,77.,a));
          float around95=(pt.y-734.84)-.00033*a*a+.006*(pt.x-435.);
          float join95=around95-1.65*exp2(-.0018*a*a)+2.3*exp2(-.004*(a-26.)*(a-26.));
          float width95=.8+far95*2.4;
          float seal95=exp2(-join95*join95/(1.46+width95*width95));
          float redLip95=lip95*(1.-smoothstep(9.,21.,abs(around95)));
          tone95*=1.-.564*seal95*lip95-.114*redLip95*exp2(-.028*(around95+6.)*(around95+6.));
          tone95*=1.-redLip95*vec3(.032,.15,.119);
          float lowerLip95=smoothstep(0.,6.,around95)*(1.-smoothstep(15.,23.,around95))*lip95;
          tone95*=1.-vec3(.092,.235,.194)*lowerLip95;
          tone95+=redLip95*vec3(.017,.003,.003)*exp2(-.037*(around95-8.)*(around95-8.));
          float lipHair95=exp2(-.0023*(pt.y-697.-.0031*a*a)*(pt.y-697.-.0031*a*a))*(1.-smoothstep(63.,96.,a))*turn95;
          tone95+=lipHair95*vec3(.003,.002,.001);
          // Fine asymmetric edge at the ala and the small right cheek mark.
          float ala95=pt.y-666.+(abs(pt.x-432.)-27.)*.30;
          float hole95=exp2(-.016*(abs(pt.x-432.)-28.)*(abs(pt.x-432.)-28.)-ala95*ala95/(6.+width95));
          vec2 mark95=pt-vec2(374.,670.);
          tone95*=1.-turn95*(.588*hole95+.37*exp2(-dot(mark95,mark95)/(2.8+width95)));
          // Continue the fine beard round the angle of the jaw instead
          // of repeating the frontal hairs down the side of the face.
          vec2 features=pt;
          features.x+=s*max(0.,72.-D)*smoothstep(50.,68.,A)*1.25;
          features.y+=max(0.,100.-.0075*X*X-D)*under95*1.78;
          float wrapped95=smoothstep(.105,.846,under95)*(1.-smoothstep(84.,102.,D));
          vec2 chinUV95=vec2(435.+3.12*X,812.+(97.-D)*2.06-.017*X*X);
          float backHair95=texture2D(actorFeatures,(chinUV95-vec2(181.,352.))/vec2(512.,544.)).r*(255./184.)-1.;
          float micro95=texture2D(actorFeatures,(features-vec2(181.,352.))/vec2(512.,544.)).r;
          micro95=(micro95*(255./184.)-1.)*smoothstep(5.,43.,D)*(1.-smoothstep(218.,251.,abs(features.x-435.)));
          micro95*=smoothstep(457.,475.,features.y);
          micro95*=smoothstep(-58.,-48.,Z)*(1.-smoothstep(865.,894.,features.y));
          backHair95*=smoothstep(-55.,-48.,Z)*smoothstep(53.,71.,D)*(1.-smoothstep(859.,887.,chinUV95.y));
          micro95=mix(micro95,backHair95,wrapped95*.95)*(1.-shave95);
          float brow95=(1.-smoothstep(18.,39.,abs(pt.y-511.-.0058*(a-59.)*(a-59.))))*face95;
          float filtered95=smoothstep(1.02,2.45,diam95);
          tone95*=1.+micro95*mix(.78,.86,brow95)*(1.-.48*filtered95);
          tone95+=vec3(.009,.0055,.004)*brow95;
          float shadowLip95=exp2(-.0098*(a-65.)*(a-65.)-.012*(pt.y-734.)*(pt.y-734.));
          tone95*=1.-.18*shadowLip95*turn95;
          // A tiny amount of stable, skin-bound texture under the gloss.
          vec3 cells95=floor(local95*vec3(1.81,1.95,1.83));
          vec3 hash95=fract(cells95*vec3(.1031,.11369,.13787));
          hash95+=dot(hash95,hash95.yzx+19.19);
          float pores95=(fract((hash95.x+hash95.y)*hash95.z)-.5)*(1.-smoothstep(.0013,.0033,span));
          tone95*=1.+(.093+.032*turn95*(1.-smoothstep(26.,42.,abs(X))))*pores95;
          // Use the shadowed, animated surface response from the garden.
          // Scatter into neighbouring skin, with more sky than ground fill.
          float key95=clamp(outgoingLight.r/max(.055,diffuseColor.r),.30,1.66);
          float warm95=smoothstep(.57,1.43,key95);
          float light95=.57+.49*key95+.076*worldN.y;
          vec3 warmth95=mix(vec3(.934,1.,1.056),vec3(1.012,.976,.927),warm95);
          vec3 lightColour95=warmth95*light95*mix(vec3(1.),vec3(.739,.805,.867),far95)*contact95;
          // Continue the roots across the small visible part on top.
          // Keep warm scalp between the dark clumps, clear of the hairline.
          float scalp95=smoothstep(153.,171.,Z-.36*max(0.,D-39.)+.0015*X*X);
          vec3 diffuse95=mix(tone95*lightColour95,vec3(.017,.009,.005)*(1.+.28*pores95+.3*warm95),scalp95);
          vec3 sky95=vec3(.0026,.0038,.0050)*(1.-warm95)*(.7+.3*rim);
          vec3 V95=normalize(vViewPosition);
          vec3 S95=mat3(viewMatrix)*vec3(.891,.3896,-.2332);
          vec3 sum95=V95+S95;
          float half95=clamp(dot(normal,sum95*inversesqrt(max(.00001,dot(sum95,sum95)))),0.,1.);
          float crest95=pow(half95,15.);
          float gloss95=crest95*(.012+.035*crest95*crest95)*(.25+.75*warm95)*(1.+.31*pores95);
          float wet95=(1.-.91*growth95)*(1.-.87*brow95)*(1.-.84*lipHair95)*(.69+.31*turn95);
          vec3 sheen95=vec3(.96,.86,.74)*gloss95+vec3(.009,.014,.021)*rim*max(0.,worldN.y+.26);
          outgoingLight=diffuse95+sky95+sheen95*wet95*(1.-.48*far95);
          // Preserve the natural broken edge of the short beard when the
          // actual whisker triangles are sub-pixel. Fade at garden distance.
          if(vFibre<-.5){
            vec3 whisker95=vec3(.039,.016,.010)*(.76+.49*warm95)+.32*sheen95;
            outgoingLight=mix(outgoingLight,whisker95,.526*(1.-far95)*(1.-shave95));
          }
          // Unequal eyelid arcs are fitted to the two orbits. Treat rim and
          // globe as one surface at the lid contact, including mid-blink.
          float right95=step(0.,X);
          float out95=(pt.x-mix(358.,510.,right95))*s;
          float t95=(out95+mix(32.35,33.65,right95))/mix(75.8,76.18,right95);
          float lidZone95=(1.-smoothstep(35.,50.,abs(out95-3.)))*smoothstep(69.,85.,D);
          if(lidZone95>.0&&abs(pt.y-570.)<48.){
            float AA=clamp(span*600.,.88,5.5);
            float u95=clamp(t95,0.,1.);
            float arch95=4.*u95*(1.-u95)*(1.22-.48*u95);
            float slope95=569.-.68*right95+mix(16.8,13.83,right95)*u95;
            // The two eyelid margins rise at slightly different angles.
            // Keep a narrower inner canthus on the left and a straighter
            // lower margin on the right.
            float canthus95=exp2(-.008*(out95-21.)*(out95-21.));
            float top95=slope95-mix(14.25,16.96,right95)*arch95-.68*canthus95;
            float bot95=slope95+mix(.57,4.43,right95)*arch95-.31*canthus95;
            float corners95=smoothstep(.65,1.,u95);
            top95+=1.26*exp2(-.015*(out95+20.)*(out95+20.))+.18*pores95;
            bot95+=arch95*(1.2-.8*right95-.83*exp2(-.012*(out95+14.)*(out95+14.)))-1.*corners95;
            // The tear duct rises briefly at the inner corner, the outer
            // fold relaxes away from the curved corneal surface.
            float innerRise95=exp2(-.008*(out95+22.)*(out95+22.));
            top95-=1.42*innerRise95;
            bot95+=.39*innerRise95+.48*exp2(-.028*(out95-22.)*(out95-22.));
            // A small cheek lift narrows the outside of the eye with a smile.
            float lift95=clamp(actorGesture.y-.24,0.,.72)*smoothstep(-18.,21.,out95);
            top95+=right95*(1.33*exp2(-.015*(out95-16.)*(out95-16.))+.58*exp2(-.016*(out95+15.)*(out95+15.))-.75*exp2(-.013*out95*out95));
            bot95-=arch95*(1.16*lift95+right95*(.78-1.93*exp2(-.013*(out95-15.)*(out95-15.))));
            float lidRaw95=pt.y-top95;
            float band95=pt.y-bot95;
            float zone95=(1.-smoothstep(3.,12.,max(-lidRaw95,band95)))*lidZone95;
            float close95=actorEyes.y;
            float focus95=actorGesture.x;
            top95+=(2.28*actorGesture.w+1.21*focus95)*arch95;
            bot95+=(-1.75*actorGesture.w+.53*focus95)*arch95;
            float meet95=mix(bot95,top95,.175);
            float up95=mix(top95,meet95,close95);
            float low95=mix(bot95,meet95,close95)+.22*arch95*pores95;
            float dy95=pt.y-up95;
            float dyLow95=pt.y-low95;
            float sideFade95=smoothstep(.34,.93,abs(vSurface.x));
            float horizontal95=min((t95+.002)*74.,(1.-t95)*74.);
            float ends95=smoothstep(-2.-AA,3.+AA,horizontal95);
            float inEye95=min(min(dy95,-dyLow95),horizontal95);
            float aperture95=smoothstep(-AA*1.18,AA*1.23,inEye95)*(1.-smoothstep(.86,1.,close95));
            // Regenerate the moving lid from the surrounding skin tone.
            // This removes any static iris or white left on the eyelid.
            vec3 flesh95=mix(vec3(.34,.128,.085),vec3(.54,.193,.125),right95);
            float socket95=.82-.26*exp2(-.005*(out95+29.)*(out95+29.))-.13*smoothstep(20.,43.,out95);
            float round95=exp2(-.0016*out95*out95);
            vec3 lids95=flesh95*socket95;
            float crease95=lidRaw95+9.+4.7*right95-close95*3.;
            crease95+=right95*(1.25*smoothstep(9.,24.,out95)-.46*innerRise95);
            float fold95=exp2(-crease95*crease95/(3.3+AA*AA));
            float lower95a=dyLow95-6.5;
            float lightRim95=exp2(-lower95a*lower95a/(3.+AA*AA));
            float soft95=exp2(-.023*(dy95+6.)*(dy95+6.));
            lids95*=.825+.32*soft95+.19*lightRim95-.335*fold95+.065*pores95;
            lids95*=1.-.22*smoothstep(0.,10.,dyLow95);
            vec3 lidLight95=mix(vec3(.92),lightColour95,.49);
            float orbital95=exp2(-.0086*(lidRaw95+16.)*(lidRaw95+16.))*right95*ends95;
            vec3 surface95=mix(outgoingLight,lids95*lidLight95,zone95);
            surface95*=1.+.187*orbital95;
            float lashes95=dy95+1.88+1.75*corners95+.89*pores95;
            float lash95=exp2(-lashes95*lashes95/(3.52+.55*AA*AA));
            float lashesOut95=exp2(-.023*(out95-29.)*(out95-29.)-.016*dy95*dy95);
            float duct95=exp2(-.014*(out95+30.)*(out95+30.)-.019*dy95*dy95);
            float line95=exp2(-dyLow95*dyLow95/(2.01+.46*AA*AA));
            float underLash95=exp2(-.064*(dy95-1.7)*(dy95-1.7));
            float k95=1.-.38*far95;
            float edgeFold95=exp2(-.33*(dy95+1.14)*(dy95+1.14));
            float creaseLine95=exp2(-crease95*crease95/(.95+.36*AA*AA));
            surface95*=1.-.29*creaseLine95*ends95*(1.-close95)*k95;
            surface95*=1.-ends95*k95*((.84+.089*pores95)*lash95+.31*line95*(1.-close95));
            surface95=mix(surface95,vec3(.024,.008,.005),.60*lashesOut95*(1.-close95));
            surface95+=vec3(.030,.014,.010)*ends95*lightRim95*round95*k95;
            vec2 irisUV95=vec2((pt.x-mix(358.45,509.82,right95))-actorEyes.x*2.36,
                              pt.y-mix(570.06,568.22,right95)-focus95*2.36);
            // Curvature reduces the apparent width of the iris towards
            // the outside of a three-quarter view.
            float tangent95=clamp(vSurface.x-.056*actorEyes.x,-.86,.86);
            irisUV95.x*=1.-.047*right95+.186*tangent95*tangent95;
            float irisD95=length(irisUV95);
            float iris95=1.-smoothstep(13.33-AA,13.33+AA,irisD95);
            float pupil95=smoothstep(6.4-AA*1.61,6.4+AA*1.61,irisD95);
            float outer95=1.-smoothstep(10.1-AA*.6,12.65+AA*.6,irisD95);
            float lowerIris95=smoothstep(-5.,11.,irisUV95.y);
            vec3 irisColour95=vec3(.0058,.0034,.0031)+vec3(.048,.0128,.0055)*pupil95*outer95*(.39+.68*lowerIris95+.33*pores95);
            float across95=smoothstep(-32.,-14.,out95)*(1.-smoothstep(11.,43.,out95));
            vec3 white95=mix(vec3(.136,.058,.046),vec3(.478,.359,.322),.70*across95+.21);
            float lidShade95=.28+.72*smoothstep(-1.,7.,dy95);
            lidShade95*=1.-.28*underLash95-.21*smoothstep(18.,40.,abs(out95));
            lidShade95*=1.-.48*corners95-.37*duct95;
            float inner95=exp2(-.022*(out95+13.5)*(out95+13.5));
            white95*=1.-.162*right95*inner95;
            vec3 globe95=mix(white95,irisColour95,iris95)*lidShade95;
            float underRim95=exp2(-.108*(dyLow95+.61)*(dyLow95+.61))*k95;
            globe95*=1.-.51*underRim95*(1.-iris95*.65);
            float lidShadow95=exp2(-dy95*dy95/13.)*ends95;
            globe95*=1.-.32*corners95-.36*lidShadow95;
            // The broad sky sits near the top of the cornea. Keep the
            // limbal ring visible even when the pupil turns into shadow.
            vec2 highlight95=irisUV95-vec2(4.66,-5.5)*vSurface+vec2(-1.18-.85*right95,1.57+1.84*right95);
            highlight95.x+=.48*actorEyes.x;
            highlight95.y+=.58+.043*highlight95.x+(.028-.017*right95)*highlight95.x*highlight95.x;
            float hDist95=highlight95.y*highlight95.y+(.036-.013*right95)*highlight95.x*highlight95.x;
            float skyDot95=exp2(-hDist95/(2.13+.41*AA));
            vec2 spark95=highlight95-vec2(4.32+2.47*right95,1.44+.56*right95);
            float glint95=exp2(-dot(spark95,spark95)/(1.06+.41*AA));
            float cut95=smoothstep(.3,2.6,abs(highlight95.x+1.47)-.14*highlight95.y);
            skyDot95*=.42+.58*cut95;
            float gleam95=(.81+.29*pores95)*(.79+.21*warm95);
            globe95+=vec3(.227,.288,.352)*(skyDot95*(.73+.23*right95)*gleam95+.012*iris95)*(1.-.76*far95);
            globe95+=vec3(.925,.974,1.)*glint95*.96*gleam95*(1.-.85*far95)*(1.-.43*sideFade95);
            globe95*=mix(.51,1.102,right95)*(.74+.22*light95);
            globe95*=1.-.26*lash95-.32*line95;
            // Variation along the upper lash edge breaks the straight
            // highlight across the pupil and ties it to the moving lid.
            float lashBar95=exp2(-.159*(dy95-1.4)*(dy95-1.4));
            globe95*=1.-(.12+.12*sin(out95*2.7+pt.y*.43))*lashBar95*k95;
            globe95=mix(globe95,vec3(.062,.013,.006),duct95*.76+.56*lashesOut95);
            globe95+=vec3(.059,.029,.017)*line95*across95*k95;
            globe95*=1.+.125*pores95;
            float center95=irisUV95.x+actorEyes.x*2.36;
            float fleck95=exp2(-.32*(center95-17.)*(center95-17.)-.41*(dyLow95-1.5)*(dyLow95-1.5));
            surface95+=vec3(.08,.047,.031)*fleck95;
            surface95=mix(surface95,diffuse95,(.28+.22*far95)*(1.-close95)*zone95*(1.-.5*aperture95));
            globe95=mix(globe95,diffuse95,(.15+.43*far95)*(1.-close95)*(1.-smoothstep(.45,2.0,abs(actorEyes.x))));
            surface95*=1.-.43*edgeFold95*ends95*k95;
            // Soft underside at the waterline, a broken line of lashes above.
            float under95b=exp2(-.176*(dyLow95-1.82)*(dyLow95-1.82));
            surface95*=1.-.43*line95*ends95*(1.-close95)*k95;
            surface95+=vec3(.026,.012,.009)*under95b*(1.-close95)*k95*ends95;
            surface95*=1.-.25*lash95*ends95*(.88+.16*pores95);
            float edgeC95=(1.-smoothstep(-3.2,.5,dyLow95))*(1.-smoothstep(20.,41.,abs(out95)));
            globe95=mix(globe95,surface95,.16*sideFade95*edgeC95);
            float feather95=exp2(-.18*(dyLow95+.6)*(dyLow95+.6));
            aperture95*=1.-(.22-.12*right95)*feather95;
            outgoingLight=mix(surface95,globe95,aperture95*lidZone95);
            // Warm reflected light on the lower waterline, interrupted at
            // the corner. Let the upper lashes shadow the top of the iris.
            float water95=exp2(-.58*(dyLow95-.8)*(dyLow95-.8))*right95*across95;
            outgoingLight+=vec3(.020,.017,.015)*water95*ends95*k95*(1.-close95);
            float tear95=exp2(-.56*(dyLow95-1.)*(dyLow95-1.))*across95*(1.-close95);
            outgoingLight+=vec3(.055,.037,.028)*tear95*k95*(.65+pores95);
            outgoingLight*=1.-.18*edgeFold95*ends95*k95;
          }
        }else if(kind>6.5){
          // Two fibre lobes. The cool, broader reflection sits above the warmer glint.
          float sky=smoothstep(1.455,1.739,q.y);
          float crown=smoothstep(1.65,1.747,q.y);
          float canopy=smoothstep(-.38,.73,vSurface.x);
          float outer=vFront085;
          float halo=smoothstep(.40,.97,vSurface.y);
          float width095=fwidth(vComb);
          float edge095=1.-smoothstep(.03,.58,width095);
          float detail=1.-smoothstep(.016,.121,width095);
          float profile095=mix(.84,1.-.68*pow(abs(2.*vComb-1.),2.),edge095);
          float fibres095=sin(34.*vComb+q.y*26.+q.x*38.)+.49*sin(83.*vComb-q.y*51.);
          float pitch095=vFibre+.113*detail*fibres095;
          float micro095=sin(123.*vComb+q.x*23.-q.y*41.+q.z*13.)*(1.-smoothstep(.006,.036,width095));
          float soft=exp2(-7.8*(pitch095+.16)*(pitch095+.16));
          float bright=exp2(-42.*(pitch095-.045)*(pitch095-.045));
          float tone095=(.13+.87*outer)*mix(.74,1.27,smoothstep(.007,.017,vColor.g));
          float bounce095=1.-smoothstep(1.402,1.484,q.y);
          float gold=canopy*(.18+.82*sky);
          vec3 tint095=vec3(.010,.0042,.0024)+vec3(.003,.003,.004)*sky;
          tint095+=vec3(.009,.005,.003)*canopy*(.38+.62*sun);
          tint095+=vec3(.018,.018,.022)*soft*(.17+.46*sky+.37*outer);
          tint095+=vec3(.063,.059,.055)*bright*(.24+.76*canopy)*(.28+.72*sun);
          tint095+=vec3(.016,.007,.004)*bounce095;
          tint095+=vec3(.16,.092,.058)*gold*halo*(.24+.76*outer);
          tint095+=vec3(.072,.048,.026)*crown*halo*(.23+.77*canopy);
          // Transmission through the outer curls. The upper arc sees
          // the sky even where individual fibres turn away from the sun.
          float mantle095=1.-smoothstep(.052,.175,q.z);
          float high095=smoothstep(1.687,1.750,q.y);
          float lift095=smoothstep(.26,.93,vSurface.y);
          float fringe095=canopy*(.22+.78*sky)*lift095;
          float sheen095=high095*(.42+.58*canopy)*(.12+.88*lift095);
          float cover095=(.18+.82*outer)*(.56+.44*sun);
          tint095+=vec3(.42,.29,.198)*fringe095*cover095*(.10+.90*mantle095);
          tint095+=vec3(.94,.65,.42)*sheen095*cover095*(.145+.855*mantle095);
          tint095*=mix(vec3(1.),vec3(1.04,.91,.77),mantle095);
          outgoingLight=(outgoingLight*.055+tint095)*tone095*profile095*(1.+.277*detail*fibres095+.27*micro095);
          outgoingLight+=vec3(.002,.0014,.0012);
          // Skin mixed through the first millimetres of fine baby hair.
          float start095=smoothstep(.12,.95,vColor.r);
          outgoingLight+=vec3(.073,.030,.016)*start095*(.61+.39*canopy);
        }
        #include <opaque_fragment>
      `);
    }
    shader.vertexShader=fields+shader.vertexShader
      .replace('#include <begin_vertex>','vec3 transformed = actorPoint(position);')
      .replace('#include <beginnormal_vertex>',`
        #include <beginnormal_vertex>
        if(actorPart>5.5){
          objectNormal=rotated95(objectNormal,neck95(position));
        }else if(actorPart>4.5){
          objectNormal=arm95(position,objectNormal,false);
        }else if(actorPart<1.5){
          vec3 base=objectNormal;
          objectNormal=mix(base,rotated95(base,actorSpine),smoothstep(.912,1.356,position.y));
          if(abs(position.x)>.151)objectNormal=mix(objectNormal,arm95(position,base,false),sleeve95(position));
        }
        if(actorPart<2.5){
          objectNormal.xy-=clothFold(position).yz*objectNormal.z;
        }
        if (actorPart>1.5 && actorPart<4.5) {
          bool right=actorPart<2.5 ? position.x>0. : actorPart<3.5;
          vec4 gait=right ? actorRight : actorLeft;
          if(actorPart<2.5){
            objectNormal=turnSection(objectNormal,boneSlope(right,position.y));
          }else{
            objectNormal.yz=objectNormal.yz*(1.+gait.w)+vec2(-objectNormal.z,objectNormal.y)*gait.z;
          }
          float yaw=(right ? actorPivot.z : actorPivot.w)*(1.-smoothstep(.125,.26,position.y));
          objectNormal.xz=cos(yaw)*objectNormal.xz+sin(yaw)*vec2(objectNormal.z,-objectNormal.x);
        }
      `);
  };
  return material;
}

// Groom 095
function hairResponse095(u){
  const lag=new THREE.Vector4();
  u.groomLag095={value:lag};
  const held=new Float64Array(8),rate=new Float64Array(8);
  let last=-1;
  return (time,turnRate)=>{
    const dt=time-last,reset=last<0||dt<0||dt>.35;
    last=time;
    const filter=(i,input,k)=>{
      if(reset){held[i]=input;rate[i]=0;return input}
      const decay=Math.exp(-k*dt),delta=held[i]-input;
      const step=(rate[i]+k*delta)*dt;
      held[i]=input+(delta+step)*decay;
      rate[i]=(rate[i]-k*step)*decay;
      return held[i];
    };
    const channel=(i,input,k,limit)=>{
      // Both ends accelerate smoothly, even if a key reverses instantly.
      const offset=filter(i,input,k)-filter(i+4,input,36);
      return Math.min(limit,Math.max(-limit,offset));
    };
    const body=u.actorBody.value,look=u.actorLook.value;
    lag.set(
      channel(0,.52*body.y,14,.0046),
      channel(1,.48*body.z,17,.0038),
      channel(2,.34*body.w+.0013*body.x,14,.0048),
      channel(3,.25*look.x+.009*Math.max(-2,Math.min(2,turnRate)),13,.041)
    );
  };
}
function shapeLocks(g){
  const {sin,cos,PI,min,max,round,sqrt}=Math;
  const V=THREE.Vector3;
  const A=g.attributes,base=A.actorPart.array,start=base.indexOf(7);
  let stop=start;
  while(base[stop]===7)stop++;
  if(start<0||stop===base.length)throw Error('Unexpected head order');
  // Reuse the first set of hair indices. Preserve every other index,
  // especially the eye components exported after the original hair.
  const gap=base.length-stop;
  const maxHair=65536,capacity=start+gap+maxHair;
  const put=id=>id<stop-start?start+id:start+id+gap;
  // Fill the final typed arrays directly and upload only the used range.
  const xyz=new Float32Array(capacity*3),nrm=new Int8Array(capacity*3);
  const tex=new Float32Array(capacity*3),tan=new Int8Array(capacity*3);
  const kind=new Uint8Array(capacity);
  xyz.set(A.position.array);nrm.set(A.normal.array);tex.set(A.color.array);
  kind.set(base);kind.fill(7,base.length);
  const ix=g.index.array;
  const tri=new Uint32Array(ix.length+maxHair*3);
  let vertices=0,cursor=0;
  for(let i=0;i<ix.length;i+=3){
    if(base[ix[i]]===7)continue;
    tri[cursor++]=ix[i];tri[cursor++]=ix[i+1];tri[cursor++]=ix[i+2];
  }
  const quad=(v,span)=>{
    const a=put(v-span-1),b=put(v-span),c=put(v-1),d=put(v);
    tri[cursor++]=a;tri[cursor++]=b;tri[cursor++]=c;
    tri[cursor++]=c;tri[cursor++]=b;tri[cursor++]=d;
  };
  let seed=31271;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const variation=()=>2*rand()-1;
  const P=(x,y,d)=>new V(x,y,d);
  const clamp=x=>min(1,max(0,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const X=(x,y,d)=>.991913*x-.0734*y-.103543*d;
  const Y=(x,y,d)=>.050867*x+.977329*y-.205525*d;
  const Z=(x,y,d)=>.116281*x+.198596*y+.973159*d;
  const unit=(dst,i,{x,y,z})=>{
    dst[i]=round(127*X(x,y,z));dst[i+1]=round(127*Y(x,y,z));dst[i+2]=round(127*Z(x,y,z));
  };
  const add=(p,n,t,u,value,outer)=>{
    const i=3*put(vertices++);
    xyz[i]=.001*X(p.x,p.y,p.z);
    xyz[i+1]=1.546+.001*Y(p.x,p.y,p.z);
    xyz[i+2]=.112+.001*Z(p.x,p.y,p.z);
    unit(nrm,i,n);unit(tan,i,t);
    tex[i]=u;tex[i+1]=value*.69;tex[i+2]=outer;
  };
  // Each row runs from the midline of the back to the front fringe.
  const sections=[
    [[12,168,-23],[16,168,-13],[22,168,10],[28,158,34],[32,151,53],[32,143,62]],
    [[7,192,-40],[22,191,-29],[33,191,2],[37,190,32],[39,186,54],[42,177,74]],
    [[4,174,-94],[41,176,-84],[65,171,-39],[70,164,9],[65,161,42],[57,158,77]],
    [[1,135,-131],[57,135,-120],[88,132,-69],[91,130,-9],[82,134,34],[67,132,71]],
    [[0,86,-153],[64,87,-139],[100,85,-81],[100,85,-7],[92,89,29],[77,92,65]],
    [[0,39,-160],[67,39,-143],[108,38,-87],[110,40,-9],[102,44,29],[83,52,59]],
    [[0,-9,-162],[69,-9,-148],[111,-8,-89],[114,-5,-12],[107,0,21],[89,13,52]],
    [[0,-55,-157],[70,-55,-145],[110,-52,-94],[113,-48,-21],[106,-43,15],[92,-21,40]],
    [[0,-95,-148],[68,-94,-139],[104,-90,-94],[106,-85,-32],[100,-79,0],[92,-51,24]],
    [[0,-120,-137],[62,-119,-129],[98,-115,-95],[99,-111,-47],[93,-104,-15],[87,-76,9]],
    [[0,-135,-123],[55,-134,-117],[90,-131,-93],[94,-126,-59],[92,-116,-30],[86,-89,1]]
  ];
  const spans=[0,.23,.48,.72,.88,1];
  const spline=(row,i,t)=>{
    const last=row.length-1,i0=max(i-1,0),i1=min(i+1,last),i2=min(i+2,last);
    const a=row[i0],b=row[i],c=row[i1],d=row[i2];
    const eval1=k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-d[k]+t*(3*(b[k]-c[k])+d[k]-a[k])));
    return P(eval1('x'),eval1('y'),eval1('z'));
  };
  function profile(h){
    const abs=Math.abs(h),sign=h>0?1:-1;
    let j=0;while(j<spans.length-2&&abs>spans[j+1])j++;
    const t=(abs-spans[j])/(spans[j+1]-spans[j]);
    const fan=ease(abs/.69);
    return sections.map((row,i)=>{
      const a=row[j],b=row[j+1];
      let x=mix(a[0],b[0],t),y=mix(a[1],b[1],t),d=mix(a[2],b[2],t);
      if(i===0)return P(x,y,d);
      x=x*sign+(i===1?7*(1-fan):i===2?4*(1-fan):0);
      if(i===1){
        const swept=ease(abs/.93);
        x=sign>0?7+35*swept:7-20*swept;
        y+=1*fan;
      }
      if(sign<0){
        if(i===1)y+=2*fan;
        if(i===2){x+=3*fan;y+=9*fan}
        if(i===3){y+=3*fan;x-=4*fan;}
        x-=4*fan*ease((i-3)/2);
      }else{
        if(i===1){y-=11*fan;x-=5*fan;d-=5*fan;}
        if(i===2){y-=9*fan;x-=5*fan;d-=3*fan;}
      }
      if(i<3&&abs<.35)y+=3*(1-abs/.35);
      if(i===3&&abs>.8)d-=(sign>0?5:1)*ease((abs-.8)/.2);
      if(i>2){
        d*=.935;
        x*=1-.054*ease((i-2)/2);
      }
      return P(x,y,d);
    });
  }
  function makeGuide(h,phase,twist,amp,length,depth){
    const row=profile(h),sign=Math.sign(h);
    // Vary the phase and radius together for each small family of curls.
    return t=>{
      const f=min(9.999999,10*t),i=f|0,p=spline(row,i,f-i);
      const nx=p.x,ny=max(p.y-95,0)*1.14,nz=p.z+26;
      const r2=nx*nx+nz*nz;
      const wave=phase+twist*(.83*t+.17*t*t)+.53*sin(t*8.3+phase);
      const size=amp*ease(t/.17)*(.28+.78*ease((t-.093)/.49));
      const hook=ease((t-.72)/.28),tuck=ease((t-.85)/.15);
      const side=size*(sin(wave)+.28*sin(1.71*wave+.83))/sqrt(r2+.0001);
      const bulge=(depth*ease(t/.23)+size*(.89*cos(wave)+.24*sin(.41*wave))-(11+7*cos(phase))*tuck)/sqrt(r2+ny*ny);
      p.x+=nx*bulge-nz*side;
      p.y+=ny*bulge;
      p.z+=nz*bulge+nx*side;
      p.y+=3*sin(phase+7*t)*ease(t/.12)*(1-ease((t-.18)/.22));
      p.y+=length*ease((t-.40)/.51)+size*(.095+.76*hook)*cos(wave+.42)+tuck*(20+9*sin(phase));
      p.x+=tuck*10*sin(phase+.17);
      p.z+=tuck*4*cos(phase+1.2);
      // The longer curls at the back sit on the shirt. Let some fall
      // lower between the shoulder blades, keeping the sides clear.
      const nape=1-ease((Math.abs(h)-.33)/.43);
      const fall=ease((t-.41)/.46)*nape;
      p.y-=(19+4.3*sin(phase))*fall;
      p.z-=fall*(4+3*cos(wave));
      p.x+=fall*(3.8*sin(wave*1.66+phase));
      // Round the low curls over the shoulder. A soft maximum preserves
      // the inward bend rather than clipping the ends against the shirt.
      if(t>.63){
        const floor=-81-.45*(Math.abs(p.x)-65)-.014*p.z*p.z-7*nape;
        const diff=p.y-floor;
        p.y+=.5*(sqrt(diff*diff+121)-diff)*ease((t-.63)/.22);
      }
      p.x+=sign*hook*size*.29*sin(wave);
      // Keep the wide undercoat behind the temple. Let the shorter
      // hairline and face-framing curves describe the edge instead.
      const arch=ease((Math.abs(h)-.79)/.18)*ease((p.y-20)/62)*ease((182-p.y)/49);
      p.x+=sign*arch*(sign>0?5.5:3.2);
      p.z-=arch*(sign>0?6.5:5);
      const sideRoot=ease((Math.abs(h)-.70)/.27)*ease((p.y+18)/35)*ease((105-p.y)/45);
      p.x+=sign*sideRoot*(sign>0?4.:2.5);
      return p;
    };
  }
  function band(line,steps,width,spread,phase,tone,outer,profile,tilt=0){
    const sample=i=>{
      const s=i/steps;
      // Tighter bends near the ends need more samples than the crown.
      return steps>35?s+.142*s*(1-s):s;
    };
    const pts=new Array(steps+1);
    for(let i=0;i<=steps;i++)pts[i]=line(sample(i));
    const tangent=P(0,0,0),right=P(0,0,0),normal=P(0,0,0),prev=P(0,0,0);
    const p=P(0,0,0),n=P(0,0,0),ref=P(0,0,0);
    let last=-1;
    for(let j=0;j<=steps;j++){
      const t=sample(j),a=pts[j];
      const left=pts[max(0,j-1)],next=pts[min(j+1,steps)];
      // Keep resolution on curved sections and short ends. Skip an
      // intermediate point on straight runs within sub-millimetre error.
      if(j%2&&j>1&&j<steps-1&&steps>=16){
        const dx=left.x+next.x-2*a.x,dy=left.y+next.y-2*a.y,dz=left.z+next.z-2*a.z;
        // Protect the small turns against the light skin at the temples.
        // Interior wisps can span a longer chord in the dark undercoat.
        const curved=outer===.95&&a.z>39&&a.y<160;
        const cut=curved?(width<.5?1.47:.62):width<.55?4.3:2.25;
        if(dx*dx+dy*dy+dz*dz<cut)continue;
      }
      tangent.subVectors(next,left).normalize();
      normal.set(a.x,max(0,a.y-80)*1.26,a.z+28).normalize();
      right.crossVectors(tangent,normal).normalize();
      if(j){
        if(right.dot(prev)<0)right.negate();
        right.lerp(prev,j-last===1 ? .71 : .50).addScaledVector(tangent,-right.dot(tangent)).normalize();
      }
      prev.copy(right);last=j;
      normal.crossVectors(right,tangent).normalize();
      const roll=tilt+.22*sin(12*t+phase),c=cos(roll),s=sin(roll);
      ref.copy(right);
      right.multiplyScalar(c).addScaledVector(normal,-s);
      normal.multiplyScalar(c).addScaledVector(ref,s);
      const root=outer<0;
      const w=width*(root?(.02+.98*ease((t-.10)/.54)):(.035+.965*ease(t/.16)))*(1-.93*ease((t-.69)/.31));
      const side=spread*(sin(phase+12*t)+.38*sin(phase*1.82+27*t))*ease(t/.29);
      for(let k=0;k<profile;k++){
        const u=k/(profile-1),f=2*u-1;
        p.copy(a).addScaledVector(right,w*f+side).addScaledVector(normal,w*(1-f*f)*.38);
        n.copy(normal).addScaledVector(right,.73*f).normalize();
        add(p,n,tangent,u,tone,root ? .097*ease((t-.07)/.49) : outer);
        if(j&&k)quad(vertices-1,profile);
      }
    }
  }
  // A thin dark layer prevents bright holes at the scalp as the curls move.
  const sides=36, rows=14;
  for(let i=0;i<=sides;i++){
    const h=(i/sides*2-1)*.985;
    const guide=makeGuide(h,h*7,18,1.5,0,-11);
    for(let j=0;j<=rows;j++){
      const t=.02+(.58+.16*(1.-ease((Math.abs(h)-.25)/.31)))*j/rows;
      const p=guide(t);
      const n=P(p.x,max(0,p.y-85),p.z+20).normalize();
      const tangent=guide(t+.002).sub(guide(t-.002)).normalize();
      const tuck=ease((t-.55)/.20);
      const ear=ease((Math.abs(h)-.47)/.20)*(1-ease((Math.abs(h)-.77)/.15));
      p.addScaledVector(n,ear*5*ease((t-.33)/.13)-9*tuck);
      p.x*=1-.25*tuck;
      add(p,n,tangent,i%2,.56+.06*sin(35*h+12*t),.14+.09*tuck);
      if(i&&j)quad(vertices-1,rows+1);
    }
  }
  // Broad undercoat, then two close waves and a loose edge per group.
  const count=42;
  for(let k=0;k<count;k++){
    const h=(k+.5)*2/count-1;
    const phase=variation()*PI;
    const len=variation()*14+11*ease((Math.abs(h)-.64)/.24);
    const twist=(rand()<.43?-1:1)*(17+7*rand());
    const amp=10+6*rand();
    band(makeGuide(h,phase,twist,amp*.63,len,-9),36,13,0,phase,.60+.22*rand(),.27,3);
    for(let j=0;j<2;j++){
      const x=h+.021*(j-.5);
      band(makeGuide(x,phase+.35*variation(),twist,amp,len+6*variation(),1+4*variation()),56,3.55+2.48*rand(),1.5,phase,.68+.56*rand(),.74,2,.48*variation());
    }
    for(let j=0;j<6;j++){
      const x=h+.025*variation();
      const loose=j>=3;
      band(makeGuide(x,phase+.39*variation(),twist+variation()*1.25,amp+variation()*3,len+variation()*8,8+4.35*variation()),loose&&Math.abs(h)<.84?48:52,loose ? .14+rand()*.28 : .51+1.28*rand(),2,phase,.68+.65*rand(),loose?1:.87,2,.39*variation());
    }
  }
  // A loose curl across the higher side of the brow and its fine edges.
  const wisp=(ctrl,w,steps,tone,tilt)=>{
    // Blend the handles as a cubic B-spline. Tight face-framing loops
    // need a continuous bend instead of angular interpolation at the knots.
    const row=ctrl.map(([x,y,z],i)=>{
      const p=P(x,y,z);
      if(i===0||i===ctrl.length-1)return p;
      const w=y>139?.087:.151;
      return p.multiplyScalar(1-2*w).addScaledVector(P(...ctrl[i-1]),w).addScaledVector(P(...ctrl[i+1]),w);
    });
    band(t=>{const f=min(.999999,t)*(row.length-1);return spline(row,f|0,f%1)},steps,w,.21,2,tone,.95,2,tilt);
  };
  // The prominent curls follow the off-centre sweep across the right temple.
  const roots=[
   [[35,139,54],[34,151,73],[17,161,78],[-2,166,78],[-20,164,79],[-40,157,75],[-54,142,68],[-62,131,66],[-69,123,57],[-78,97,41]],
   [[35,142,52],[44,151,67],[53,150,66],[60,144,66],[65,134,65],[69,120,61],[71,100,63],[77,80,57],[86,70,41]],
   [[24,151,61],[14,171,74],[-4,177,79],[-15,174,81],[-21,165,81],[-37,161,81],[-53,151,75],[-63,136,68],[-68,110,60],[-79,98,49]],
   [[34,149,59],[37,162,61],[49,159,66],[58,147,72],[64,131,72],[66,111,63],[73,97,62],[82,80,50],[90,65,43]],
   [[29,151,56],[15,172,76],[7,177,76],[1,178,79],[-5,172,83],[-12,168,80],[-28,165,81],[-44,162,78],[-60,148,67],[-62,137,59]],
   [[-32,153,55],[-52,166,69],[-63,154,72],[-59,143,75],[-54,134,85],[-52,120,91],[-57,112,90],[-70,104,85],[-78,92,85],[-76,80,71],[-76,71,56]],
   [[-45,144,57],[-65,148,69],[-72,127,66],[-66,120,81],[-68,112,89],[-82,110,88],[-93,101,88],[-89,88,86],[-84,84,77],[-81,72,62],[-81,57,54]],
   [[62,120,46],[66,114,65],[66,103,76],[69,92,78],[74,81,79],[77,68,82],[76,59,85],[79,50,87],[85,42,77],[92,26,62],[98,15,46]],
   [[-67,113,46],[-78,98,60],[-79,86,80],[-75,73,79],[-78,62,78],[-88,56,83],[-96,44,87],[-92,29,76],[-82,24,74],[-79,14,73],[-84,6,61],[-95,-3,52]],
  ];
  for(const [i,points] of roots.entries()){
    const thick=i<5;
    for(let j=0;j<(thick?18:12);j++){
      const shift=variation()*(thick?8:5),phase=rand()*6;
      const tuft=(i===1||i===3)?2.0-j*.41:3.4-j*.6;
      const weight=j<4?(thick?tuft:1.18-j*.23):.12+rand()*.4;
      wisp(points.map(([x,y,d],k)=>[x+.66*shift+1.6*sin(k*1.1+phase), y+.52*shift+2.3*sin(k*1.5+phase), d+.48*shift+3.7*cos(k*1.5+phase)+1.45*variation()]),weight,32,.68+.46*rand(),.5*variation());
    }
  }
  // Baby hair catches light along the edge of the front sweep.
  for(let j=0;j<30;j++){
    const ctrl=roots[j%9],p=rand()*6.28,offset=variation()*5.5;
    wisp(ctrl.map(([x,y,z],k)=>{
      const a=k/(ctrl.length-1),lift=ease(a/.28)*(1-ease((a-.51)/.32));
      return [x+offset+lift*6*sin(k*2+p),y+lift*(4*cos(k*1.86+p)+4)+offset,z+(4+6*sin(k+p))*lift];
    }),.11+.21*rand(),36,.85+.35*rand(),variation()*.91);
  }
  // Freer loops on the outside of the clumps.
  for(let j=0;j<45;j++){
    const h=.34+.65*rand(),s=j%2===0?1:-1;
    const phase=rand()*6.28;
    const guide=makeGuide(s*h,phase,18+5*rand(),14+4*rand(),variation()*13,10);
    const t0=rand()*.67;
    const length=min(.32+rand()*.20,1-t0);

    const loose=t=>{
      const p=guide(t0+t*length);
      const drift=(-19+27*ease(t/.42))*(1-ease((t-.77)/.23));
      p.x+=s*(drift+6*sin(9*t+phase));
      p.z+=8*cos(12*t+phase);
      // Below the ear a loose end turns back into its parent wave. A
      // wisp straying far forward here reads as a line under the chin.
      const returnToLock=ease((12-p.y)/49);
      p.z-=returnToLock*.93*max(0,p.z+5);
      p.x-=returnToLock*s*.52*max(0,Math.abs(p.x)-113);
      return p;
    };
    band(loose,30,.13+.30*rand(),.32,phase,.74+.43*rand(),1,2,variation());
  }
  // Hairline grown from samples of the actual forehead surface, with a
  // short, irregular transition to the swept roots at each temple.
  for(let i=0;i<169;i++){
    const x=70*(i/168*2-1);
    const a=Math.abs(x),s=x<0?-1:1;
    const y=158-.0058*x*x-24*ease((a-40)/25)-40*ease((a-60)/15)-3*ease((-x-5)/35);
    const d=75.3-.005*x*x+3*ease((a-40)/12)-22*ease((a-54)/11)+(1-s)*1.25*ease(a/32);
    const phase=rand()*6.28,w=i%4===0?1.4+rand():.13+.61*rand();
    const drift=x<30?-1:1,temple=ease((a-39)/25);
    const len=20+9*rand(),dy=variation()*2.3+1.25*sin(.198*x+.51)+.71*cos(.393*x);
    band(t=>{
      const arc=sin(t*PI);
      const offset=arc*(1.1*sin(t*8+phase)+.56*cos(13*t+phase));
      return P(
        x+drift*(len*t*(1.35-.64*t)+3*temple*arc)+offset,
        y+dy-3.6+len*t*(.64-.44*temple)+4*arc+offset,
        d-1+arc*(3.4+2.8*temple)+1.35*sin(t*6+phase)-t*t*(11-5*temple)
      );
    },11,w,.53,phase,.65+.34*rand(),-.1,2,.42*variation());
  }
  // The asymmetric part sits just above the left brow, with the hairs
  // growing back into the crown between the two sides of the part.
  for(let i=0;i<32;i++){
    const x=9+25*rand(),phase=rand()*6.28;
    const p=x+4*variation(),y=166+6.4*rand();
    wisp([[x,145,61],[x+3,155,71],[p,164,69],[p-3,y+3,59],[p-4,180+3*sin(phase),44],[p+1,181+6*cos(phase),30],[p,174,16]],i<13?2.6:.36+rand()*.48,25,.64+.26*rand(),.5*variation());
  }
  // The short curls in front of the ears have less volume than the
  // longer side waves. Let a second, finer edge escape from each group.
  for(const ctrl of [
    [[-43,139,54],[-53,138,70],[-54,127,77],[-53,116,85],[-65,108,88],[-78,103,85],[-87,97,76],[-88,81,74],[-84,69,76],[-78,64,72],[-78,54,63]],
    [[-61,107,48],[-69,103,64],[-73,90,76],[-71,82,78],[-77,74,81],[-91,72,79],[-96,65,68],[-94,54,61],[-89,45,55]],
    [[43,136,55],[55,138,68],[58,130,68],[62,115,70],[66,105,71],[66,94,74],[73,80,74],[79,72,73],[81,57,61],[89,49,44],[91,35,33]],
    [[67,92,29],[72,84,49],[73,73,68],[75,63,72],[73,52,74],[77,42,71],[85,35,70],[89,22,66],[84,11,61],[83,-1,59],[88,-8,51],[94,-10,42]],
  ]){
    for(let j=0;j<8;j++){
      const shift=variation()*4.4,phase=rand()*6.28;
      wisp(ctrl.map(([x,y,d],k)=>[
        x+.7*shift+2.1*sin(k*.91+phase),
        y+.5*shift+1.7*cos(k*1.41+phase),
        d+.75*shift+3.1*sin(k*1.31+phase)
      ]),j<3?1.24:.18+rand()*.46,32,.89+.28*rand(),.69*variation());
    }
  }
  // The front wave rises a little before it falls across the brow.
  const sweep=[[32,147,58],[25,158,75],[19,173,76],[8,181,78],[-3,179,85],[-7,172,86],[-15,166,81],[-28,165,80],[-45,159,76],[-55,151,72],[-60,138,65]];
  for(let i=0;i<21;i++){
    const phase=rand()*6.28,spread=variation()*5;
    wisp(sweep.map(([x,y,d],j)=>{
      const lift=sin(PI*j/(sweep.length-1));
      return [x+spread+1.1*cos(1.4*j+phase),y+lift*(spread*.71+2.2*sin(j*1.16+phase)),d+spread*.5+2.6*lift*cos(j*1.41+phase)];
    }),i<4?1.75:.18+rand()*.36,39,.91+rand()*.26,.62*variation());
  }
  // A handful of independent loops sit above the swept lock, and fan
  // into the part. Its parting is offset with the foremost curl returning
  // towards the left temple in the portrait view.
  const stray=[
    [[-34,144,60],[-29,155,73],[-18,155,85],[-7,158,89],[-3,165,91],[-1,174,92],[5,181,88],[14,182,82],[24,176,78],[34,159,67],[43,150,57]],
    [[-46,144,59],[-40,151,76],[-29,164,86],[-22,170,92],[-15,167,92],[-8,168,89],[-5,177,86],[4,182,78],[18,180,69],[24,153,57]],
    [[-88,83,53],[-86,101,68],[-77,107,80],[-68,104,89],[-57,105,86],[-54,111,83],[-58,120,79],[-70,124,75],[-89,118,79],[-86,101,85],[-81,89,62]],
    [[-70,93,47],[-76,99,60],[-73,116,75],[-62,130,81],[-63,143,79],[-57,162,75],[-46,177,70],[-36,178,66],[-16,172,54],[-7,168,40]],
    [[32,143,57],[41,150,73],[52,151,77],[60,142,76],[65,126,71],[66,113,71],[69,99,78],[80,91,68],[87,81,51]],
    [[56,111,38],[68,103,60],[71,91,74],[70,73,81],[73,61,79],[82,55,78],[88,46,71],[87,35,68],[80,24,62],[75,12,57],[78,4,47],[91,-1,28]],
    [[-64,67,46],[-74,68,79],[-93,77,76],[-102,69,71],[-103,55,65],[-94,47,71],[-81,48,75],[-79,56,77],[-96,64,77],[-102,47,67],[-89,29,53]],
    [[67,44,20],[76,37,42],[80,28,60],[89,18,66],[99,7,66],[101,-3,60],[96,-9,51],[91,-9,41],[91,-5,33],[99,-7,24],[108,-21,16],[106,-34,6]],
    [[-67,32,15],[-71,24,51],[-79,20,64],[-91,13,73],[-101,2,67],[-101,-11,54],[-95,-17,51],[-90,-14,50],[-91,-1,61],[-109,-8,67],[-113,-19,60],[-111,-30,46]]
  ];
  stray.forEach((ctrl,i)=>{
    for(let j=0;j<(i<2?14:8);j++){
      const off=variation()*(i<2?4.2:3.1),ph=rand()*6.28;
      const loose=j>4?1.7:1.;
      wisp(ctrl.map(([x,y,z],k)=>{
        const a=k/(ctrl.length-1),lift=sin(a*PI)*loose;
        return [x+off+lift*1.6*cos(.93*k+ph),y+off*.6+lift*2.1*sin(1.21*k+ph),z+off*.83+lift*3.3*cos(k+ph)-ease((-y-13)/48)*max(0,z-11)*.72];
      }),j<3?(i<2?1.54:.64):.10+.30*rand(),43,.67+.50*rand(),.85*variation());
    }
  });
  // A looser S-shaped layer in front of the left ear. Its lower end
  // loops into the side mass before it can silhouette against the neck.
  const temple=[[65,117,27],[67,103,47],[73,92,57],[79,85,64],[83,75,64],[80,64,61],[78,52,51],[83,41,43],[94,31,42],[102,23,49],[104,12,51],[99,0,43],[95,-6,32],[101,-4,19],[108,-16,12],[105,-25,-4]];
  for(let j=0;j<17;j++){
    const off=variation()*5.6,ph=rand()*6.28;
    wisp(temple.map(([x,y,d],k)=>[
      x+off+2.6*sin(k*.86+ph), y+off*.54+3.6*sin(k*.96+ph),d+.94*off+2.8*cos(k*1.27+ph)
    ]),j<4?3.1-j*.45:j<9?1.05:.15+.26*rand(),46,.73+rand()*.48,.8*variation());
  }
  if(vertices>maxHair||cursor>tri.length)throw Error('Unexpected hair density');
  const size=start+vertices+gap;
  const assign=(name,buf,n,norm=false)=>g.setAttribute(name,new THREE.BufferAttribute(buf.subarray(0,size*n),n,norm));
  assign('position',xyz,3);assign('normal',nrm,3,true);
  assign('color',tex,3);assign('strand',tan,3,true);assign('actorPart',kind,1);
  g.setIndex(new THREE.BufferAttribute(tri.subarray(0,cursor),1));
}

// Refit depth from the existing three-dimensional model. Motion, lighting
// and the silhouette see the new form, without sliding the pigment on the skin.
function anatomy95(p,parts,n,c){
  const g=(a,b)=>Math.exp(-(a*a+b*b));
  function depth(x,d,z,eye){
    const a=Math.abs(x);
    if(a>79||d<17||z<-99||z>104)return 0;
    let offset=0;
    if(z>=42&&a<62){
      const dx=a-(x<0?33.1:30.9),dz=z-73.7;
      const cap=(x<0?92.45:93.27)-.024*dx*dx-.027*dz*dz;
      // Round off isolated triangular facets at the intersection of the
      // upper lid and the cornea. Keep the central corneal cap independent.
      const weight=ease((d-75)/10)*ease((21-Math.abs(dx))/7)*ease((11-Math.abs(dz))/6);
      const lid=1.19+.24*Math.tanh(dz*.56);
      const target=cap+(eye?.5*g(dx/7,dz/6):lid);
      offset+=.73*weight*Math.tanh((target-d)/1.9)*1.9;
      if(!eye){
        // A small roll at the lower rim, fading into the cheekbone.
        offset+=.84*g((dx-3)/14,(dz+8)/3.8)-.57*g((dx-3)/17,(dz+13)/3);
        offset+=.77*g((dx-1)/17,(dz-19)/7.5);
      }
    }
    if(!eye&&z<82){
      const tip=g((x-2.2)/9.8,(z-41.6)/10.4);
      const ala=g((a-13.9)/5.5,(z-38.1)/6.8);
      const nostril=g((a-11.4)/4.6,(z-33.2)/3.6);
      const crest=g((x-.9)/8.4,(z-64.)/14.);
      const side=g((a-17.1-.182*(37-z))/4.9,(z-25)/18);
      const philtrum=g((a-4.7)/3.45,(z-21.)/6.8);
      const upper=g((a-7.9)/10.6,(z-10.1)/3.9);
      const lower=g(x/16.7,(z-1.3)/4.);
      const seam=g(x/20.2,(z-5.1-.001*x*x+.45*Math.sign(x))/1.95);
      const angle=g((a-27.)/6.3,(z-6.)/5.6);
      const cheek=g((a-41.)/16.2,(z-46.)/18.);
      const hollow=g((a-50.)/19.,(z-7.)/21.);
      offset+=ease((d-58)/25)*(-1.24*tip+.97*ala-1.77*nostril+.85*crest-.68*side+.67*philtrum
         +1.57*upper+2.37*lower-.78*seam-1.11*angle+.95*cheek-1.78*hollow);
      // Shorten the round overhang of the chin and ease it back into the
      // throat. Keep the jaw angle defined when seen over the near shoulder.
      offset+=-2.00*g(x/21,(z+29)/11)-2.38*g(x/32,(z+56)/15)*g((d-61)/21,0);
      offset+=1.18*g((a-51)/12,(z+15)/11)*ease((d-34)/18);
    }
    return offset*ease((d-19)/31)*ease((79-a)/12)*ease((104-z)/8);
  }
  for(let i=parts.indexOf(6);i>=0&&i<parts.length;i++){
    if(parts[i]!==6)continue;
    const j=i*3,U=p[j]*1000,V=112-p[j+2]*1000,W=p[j+1]*1000-1546;
    const x=.991913*U-.116281*V+.050867*W;
    const d=-.103543*U-.973159*V-.205525*W;
    const z=-.073400*U-.198596*V+.977329*W;
    // Round the corners of the mandible below the cheekbones. Move
    // every attached short hair with the surface it grows from.
    const corner=g((Math.abs(x)-56)/18,(z+18.7)/16.5)*ease((d-4)/37);
    const widen=(x<0?-1.42:2.27)*corner,fall=-1.72*corner;
    p[j]+=(.991913*widen-.0734*fall)*.001;
    p[j+1]+=(.050867*widen+.977329*fall)*.001;
    p[j+2]+=(.116281*widen+.198596*fall)*.001;
    const globe=c[j+2]>.99, shift=depth(x,d,z,globe);
    if(Math.abs(shift)<.0005)continue;
    const rx=-x/(872-d),rz=(73-z)/(872-d);
    p[j]+=shift*(.991913*rx-.103543-.0734*rz)*.001;
    p[j+1]+=shift*(.050867*rx-.205525+.977329*rz)*.001;
    p[j+2]+=shift*(.116281*rx+.973159+.198596*rz)*.001;
    const bx=depth(x+.5,d,z,globe)-depth(x-.5,d,z,globe);
    const bd=depth(x,d+.5,z,globe)-depth(x,d-.5,z,globe);
    const bz=depth(x,d,z+.5,globe)-depth(x,d,z-.5,globe);
    const u=n[j],v=-n[j+2],w=n[j+1];
    const nx=.991913*u-.116281*v+.050867*w;
    const nd=-.103543*u-.973159*v-.205525*w;
    const nz=-.073400*u-.198596*v+.977329*w;
    const f=(nx*rx+nd+nz*rz)/Math.max(.14,1+bx*rx+bd+bz*rz);
    const X=nx-f*bx,D=nd-f*(bd+shift/(872-d)),Z=nz-f*bz;
    const s=127/Math.max(.001,Math.hypot(X,D,Z));
    n[j]=Math.round(s*(.991913*X-.103543*D-.0734*Z));
    n[j+1]=Math.round(s*(.050867*X-.205525*D+.977329*Z));
    n[j+2]=Math.round(s*(.116281*X+.973159*D+.198596*Z));
  }
}
// Short hairs are generated in construction space once, then filtered with
// real mipmaps. Red is signed fibre contrast, 184 represents bare skin.
// No DOM canvas, image source, network traffic or per-frame random noise.
function featureMap95(){
  const W=1024,H=1088, base=184;
  const pixels=new Uint8Array(W*H).fill(base);
  let seed=0xff1e227;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed*2.3283064365386963e-10}
  const scatter=()=>rand()+rand()-1;
  function stroke(x,y,dx,dy,width,tone,bend){
    x=(x-181)*2;y=(y-352)*2;dx*=2;dy*=2;
    const n=Math.max(2,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*1.12));
    const bx=-dy*bend,by=dx*bend;
    const strength=tone*.99*Math.min(1,Math.sqrt(dx*dx+dy*dy)/n);
    for(let i=0;i<=n;i++){
      const t=i/n,curve=t*(1-t);
      const px=x+t*dx+curve*bx-.5,py=y+t*dy+curve*by-.5;
      const w=width*(.95+.18*curve-t*t*.54);
      const opacity=strength*(.86+.6*curve-.29*t*t)*Math.min(1,w+.29);
      const h=Math.min(1.64,w+.53),scale=1/(h*h);
      const minX=Math.max(0,Math.ceil(px-h)),maxX=Math.min(W-1,px+h);
      const minY=Math.max(0,Math.ceil(py-h)),maxY=Math.min(H-1,py+h);
      for(let j=minY;j<=maxY;j++)for(let k=minX;k<=maxX;k++){
        const a=1-((k-px)*(k-px)+(j-py)*(j-py))*scale;
        if(a<=0)continue;
        const slot=j*W+k,b=pixels[slot],v=opacity*a;
        pixels[slot]=v>0 ? b-(b-19)*v+.5 : b-(255-b)*v+.5;
      }
    }
  }
  for(const s of [-1,1]){
    // The inner brow rises in short fans. The hairs turn outwards along
    // the arch and lie flat across the long, tapered outer third.
    for(let i=0;i<560;i++){
      const p=rand(),a=(s>0?20:33)+p*(s>0?113:101),x=435+s*a;
      const y=(s>0?505:509)+(s>0?.0068:.0063)*(a-57)*(a-57);
      const w=1-ease((p-.39)/.67),start=ease(p/.25),spread=scatter();
      const tilt=(1-start)*(-1.4)+start*(.013*(a-56)-.22-spread*.58)+.3*scatter();
      const l=(5+13*rand())*(.75+w*.29),dx=s*l*Math.cos(tilt),dy=l*Math.sin(tilt);
      const yy=y+spread*(7+8*w)+scatter()*1.6;
      const tone=(rand()>.23?1:-1)*(.23+rand()*.52)*(.43+.57*w)*(.61+.39*start);
      stroke(x-.45*dx,yy-.5*dy,dx,dy,.52+.82*rand(),tone,-s*(.21+rand()*.73));
    }
    // Short connected beard. Shape three overlapping fields so the lip
    // and jaw stay connected but the skin under the lip shows through.
    for(let i=0;i<15300;i++){
      const a=rand()*235,y=634+264*rand(),x=435+s*a;
      const jawEdge=912-.0047*a*a+Math.max(0,a-124)*.92;
      const jawTop=785-.0043*a*a-.19*a+Math.max(0,a-143)*1.26;
      const cheek=ease((y-jawTop+49*scatter())/45)*ease((jawEdge+25-y)/18);
      const tuft=ease((42-a)/26)*ease((y-757)/15)*ease((824-y-.84*a)/21);
      const sideburn=ease((a-154)/24)*ease((y-627)/48)*ease((806-y)/57);
      if(rand()>Math.max(tuft*.81,cheek*(.58+.28*ease((y-jawTop)/64)),sideburn*.56))continue;
      const thick=ease((y-jawTop+12)/60);
      const len=(2.3+6.9*rand())*(.81+.32*thick);
      const dx=(.8*scatter()+.12*Math.sin(y*.067+a*.038)-.11)*len;
      const shade=rand()>.18?.30+.55*rand():-.45-rand()*.32;
      stroke(x,y,dx*s,len,.5+rand()*.74,shade*(.68+.33*thick),scatter()*.86);
    }
    // Keep the hair above the lip close cropped, with a soft broken edge.
    for(let i=0;i<1160;i++){
      const a=rand()*94,y=673+76*rand();
      const top=671+.36*a+4*scatter(),below=708+.0034*a*a+4*scatter();
      const h=ease((y-top)/7)*ease((below+12*ease((a-55)/33)-y)/8);
      if(!h)continue;
      const angle=.16+.60*Math.sin(a*.035)+scatter()*.77;
      const l=2+5.2*rand(),dx=s*Math.sin(angle)*l,dy=Math.cos(angle)*l;
      stroke(434+s*a,y,dx,dy,.47+.6*rand(),h*(rand()>.32?.29+.48*rand():-.56),s*scatter()*.85);
    }
    // Radial folds on the vermilion change direction across the midline.
    for(let i=0;i<105;i++){
      const a=64*rand(),y=731+scatter()*17,l=2+7*rand();
      const h=ease((64-a)/29)*ease((749-y)/9);
      stroke(435+s*a,y,s*(a*.026+scatter())*.42*l,l,.46+rand()*.61,h*(rand()>.38?.27:-.39),s*scatter()*.8);
    }
  }
  // Each arm gets its own field in the unused strip above the brows.
  // Use the same filtered material for both pigment and reflected wisps.
  for(let side=0;side<2;side++){
    for(let i=0;i<2032;i++){
      const u=rand(),v=rand();
      const x=188+248*side+u*232,y=357+v*91;
      const flow=.26*Math.sin(6.36*v+2.32*u)+.14*Math.sin(10.2*u+.82*v);
      const len=2.+5.8*rand()*(1.15-.32*u);
      const shade=(rand()>.19?.27+.47*rand():-.38-.36*rand());
      const width=.21+.29*rand();
      stroke(x,y,len,(flow+.44*scatter())*len,width,shade,.61*scatter()+.23*Math.sin(u*8.31));
      if(rand()<.16)stroke(x,y,.22,.18,width+.13,.48*rand(),0);
    }
  }
  const map=new THREE.DataTexture(pixels,W,H,THREE.RedFormat);
  map.magFilter=THREE.LinearFilter;
  map.minFilter=THREE.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.needsUpdate=true;
  return map;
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
    }else if(i>=stop){
      // Each separate triangle below the jaw is a tapered short hair.
      colors[j+2]=-1.;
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


// fit095
function tailorRest095(p,n,color,part,index) {
  // Garment dimensions below are millimetres. Make the same changes to
  // the visible surface and the shadow caster, once when the mesh loads.
  const {abs,sqrt,sin,cos,max,min}=Math;
  const smooth=t=>(t=max(0,min(1,t)),t*t*(3-2*t));
  const bell=t=>{const h=max(0,1-.25*t*t);return h*h*h*h};
  const fold=t=>bell(t)-.55*bell(t-1.48);
  const unit=(j,x,y,z)=>{
    const m=127/sqrt(x*x+y*y+z*z);
    n[j]=Math.round(m*x);n[j+1]=Math.round(m*y);n[j+2]=Math.round(m*z);
  };
  // The two shoulders support the same length of cloth. The folds below
  // them differ as a result of the forward reach and the offset of the hips.
  function jersey(x,y,z) {
    const a=abs(x),s=x>0?1:-1;
    const f=smooth((z-96)/86),b=smooth((67-z)/80),u=y-1175;
    let d=0;
    if(y>1100){
      const armhole=a-201+.18*(z-107)+.00048*(y-1397)*(y-1397);
      const arm=smooth((y-1155)/118);
      // Rolled armhole and a few longer folds from the shoulder.
      d+=arm*(1.15*bell((armhole-9)/10)-1.35*bell(armhole/7));
      d+=smooth((a-90)/84)*bell((y-1286)/128)*
        (2.8*fold((a-218-.32*(1350-y)+5*s)/16)+1.7*fold((a-249-.22*(1340-y)+7*s)/13));
      d+=smooth((a-177)/38)*bell((y-1237)/56)*bell((z-132)/72)*
        (2.2*fold((y-1226-.22*(a-211)-.57*(z-125)-4*s)/14));
      d+=f*bell((a-134)/65)*bell((y-1318)/108)*3.2*fold((a-153+.48*(1360-y)-4*s)/16);
      d+=b*bell((a-107)/69)*bell((y-1321)/101)*4.2;
    }
    // The rear panel is in tension between the two shoulder blades.
    d+=b*bell((a-129)/78)*bell((y-1161)/103)*
      (3.3*fold((u-.49*(a-126)+6*s)/19)+1.6*fold((u-52-.32*(a-118)-5*s)/17));
    d+=b*bell((y-1051)/151)*bell((x-64)/94)*3.4*fold((x-61-.19*(y-1039))/23);
    d+=b*bell((y-1090)/154)*bell((x+127)/68)*3.0*fold((x+133+.115*(y-1049))/20);
    d+=b*bell((x+40)/120)*bell((y-981)/69)*2.9*fold((y-975+.27*x-.00092*x*x)/19);
    // Soft chest, small drags across the side and just above the turned hem.
    d+=f*bell((a-92)/71)*bell((y-1373)/47)*2.5*fold((y-1374-.12*a+3*s)/26);
    d+=f*bell((a-122)/65)*bell((y-1366)/59)*2.8*fold((a-118+.64*(1360-y)-5*s)/18);
    d+=f*bell((a-83)/72)*bell((y-1260)/87)*6.2;
    d+=f*bell((x-87)/82)*bell((y-1111)/120)*3.1*fold((x-89+.225*(y-1090))/20);
    d+=f*bell((x+36)/133)*bell((y-1026)/113)*3.4*fold((y-1025+.37*x-.0015*x*x)/22);
    d+=f*bell((x-75)/109)*bell((y-946)/76)*2.7*fold((y-931-.31*x)/16);
    d+=bell((a-170)/53)*bell((y-1059)/94)*2.5*fold((y-1044-.43*(a-184)+.26*(z-65)-21*s)/18);
    return d*smooth((y-848)/68)*smooth((1440-y)/54);
  }
  // Straight-cut trouser legs. A long uninterrupted fall from the pocket
  // breaks into compressed diagonal folds at the knee and above the shoe.
  function twill(x,y,z) {
    if(y<=97||y>=648)return 0;
    const s=x>0?1:-1,t=abs(x)-121;
    const mid=s>0?-187+.364*(y-93)-.103*max(0,y-256):150-.045*max(0,y-285)-.26*max(0,y-450);
    const r=z-mid,b=smooth((-r+9)/89),f=smooth((r+9)/91);
    let d=-6.7*bell((y-318)/223);
    d+=3.95*fold((t+21*s+.093*(y-419))/24)*bell((y-367)/204)*(b+.66*f);
    d+=3.15*fold((t-47-.19*(y-416)+11*s)/23)*bell((y-441)/177)*(f+.54*b);
    d+=bell((y-413)/102)*(b*(5.2*fold((y-426+.35*t-13*s)/19)+3.4*fold((y-369-.24*t-7*s)/20))
                        +f*(3.3*fold((y-397-.28*t+9*s)/22)+4.3*bell((y-456)/78)*bell(t/65)));
    d+=bell((y-461)/117)*bell((t-74)/55)*3.65*fold((y-449-.44*r+7*s)/20);
    d+=bell((y-178)/92)*(4.6*fold((y-148+.26*t+.24*r+5*s)/17)+
                          3.3*fold((y-202-.39*t+.17*r-7*s)/21));
    return d*smooth((y-97)/52)*smooth((648-y)/87)*smooth((abs(x)-4)/46);
  }
  const leg=part.indexOf(2),band=leg-4*192,end=part.indexOf(3);
  for(let i=0;i<end;i++){
    const j=i*3, x=1000*p[j],y=1000*p[j+1],z=1000*p[j+2];
    if(i>=band&&i<leg)continue;
    if(i<band&&z>110&&y>1390){
      // The old floating collar left an occlusion stripe on the original
      // colour field. Reset the cotton under its former position.
      const w=smooth((z-110)/35)*smooth((y-1390)/31)*smooth((85-abs(x))/44);
      const light=.785-.118*smooth((y-1420)/28);
      for(let k=0;k<3;k++)color[j+k]+=w*(light-.004*k-color[j+k]);
    }
    const cloth=i<leg?jersey:twill;
    const dx=n[j]/127,dy=n[j+1]/127,dz=n[j+2]/127;
    const h=cloth(x,y,z);
    // Tilt the existing smooth normals by the gradient tangent to the
    // surface. Rebuilding faceted normals here exposes mesh decimation.
    if(Math.abs(h)>.0001){
      const u=(cloth(x+2,y,z)-h)*.5,v=(cloth(x,y+2,z)-h)*.5,w=(cloth(x,y,z+2)-h)*.5;
      const a=1+u*dx+v*dy+w*dz;
      unit(j,dx*a-u,dy*a-v,dz*a-w);
      p[j]+=dx*h*.001;p[j+1]+=dy*h*.001;p[j+2]+=dz*h*.001;
      const ao=max(.83,min(1.035,1+(i<leg?.022:.018)*min(h+(i<leg?0:4),2)));
      color[j]*=ao;color[j+1]*=ao;color[j+2]*=ao;
    }
  }
  // Bring the lower legs over the heel. The original hem extended 50 mm
  // behind each trainer and formed a rigid point on a bent knee. Let the
  // back of the fabric sit a little lower and keep the front over the laces.
  function drape(x,y,z){
    const right=x>0,side=right?1:-1;
    const a=abs(x)-120,h=y-(right?70:81);
    const f=1-smooth((h-13)/202),k=1-smooth((h-40)/78);
    const j=right?z+187-.343*h:z-148;
    const heel=smooth((4-j)/104);
    const rise=smooth((j-29)/57);
    const foldBack=bell((h-84-.26*a+side*6)/18)*heel;
    const u=.119+.025*bell((h-44+.31*j)/27);
    const delta=-u*a-10.1+.012*j;
    const r=heel*(32+17*k)+8.5*rise;
    const crest=bell((h-40-.246*a)/20)*rise;
    return [side*(delta+2.71*foldBack)*f,
      ((right?-3:-10)+.085*max(j-22,0)-5.98*heel)*k,
      f*(r-4*foldBack+3.3*crest)];
  }
  for(let i=leg;i<end;i++){
    const j=i*3,x=p[j]*1000,y=p[j+1]*1000,z=p[j+2]*1000;
    if(y>301)continue;
    const disp=drape(x,y,z),V=drape(x,y+1,z),U=drape(x+1,y,z),W=drape(x,y,z+1);
    const nx=n[j]/127,ny=n[j+1]/127,nz=n[j+2]/127;
    const slope=q=>nx*(q[0]-disp[0])+ny*(q[1]-disp[1])+nz*(q[2]-disp[2]);
    unit(j,nx-slope(U),ny-slope(V),nz-slope(W));
    for(let k=0;k<3;k++)p[j+k]+=disp[k]*.001;
  }
  // Swing the cuff about the shoulder. The adjustment goes to zero
  // smoothly just inside the armhole. Move both sides of the cuff with it.
  for(let i=0;i<band;i++){
    const j=3*i,x=1000*p[j],y=1000*p[j+1],z=1000*p[j+2],a=abs(x);
    if(a<=148||y<=1090||y>=1382)continue;
    const reach=smooth((a-148)/35)*smooth((y-1090)/68);
    const w=reach*smooth((1382-y)/128)*smooth((z-65)/86);
    const u=y-1354,v=z-120;
    const angle=.169*w,c=cos(angle),s=sin(angle);
    const ny=n[j+1],nz=n[j+2];
    p[j]+=Math.sign(x)*.004*w;
    p[j+1]=(1354+u*c-v*s)*.001;
    p[j+2]=(120+v*c+u*s)*.001;
    unit(j,n[j],c*ny-s*nz,c*nz+s*ny);
  }
  // The original, dark ring cut through the tee. Follow every point on
  // its actual cut edge and turn 1.6 mm of cotton down into the neckline.
  // The new rib uses exactly the original 768 vertices and 1536 triangles.
  const cut=[];
  for(let i=0;i<72;i++){
    const id=i===0?312:i<36?508+i:384-i;
    cut.push(id);
    if((i+6)%36<12)cut.push(-id);
  }
  const at=(k,i)=>band+96*((k+8)%8)+(i+96)%96;
  const edge=[0,.14,.42,.78,.945,1,1.04,0],rise=[-.4,1.1,1.6,1.4,1,.1,-2.2,-3];
  for(let i=0;i<96;i++){
    const f=3*abs(cut[i]),g=cut[i]<0?3*cut[(i+1)%96]:f;
    const x=(p[f]+p[g])*500,y=(p[f+1]+p[g+1])*500,z=(p[f+2]+p[g+2])*500;
    const c=x/80,s=(z-108)/60;
    const X=61*c,Y=1472-16*s,Z=108+(s>0?37:23)*s;
    for(let k=0;k<8;k++){
      const t=edge[k],r=rise[k],j=3*at(k,i);
      p[j]=(X+(x-X)*t+r*.41*c)*.001;
      p[j+1]=(Y+(y-Y)*t+r*.88)*.001;
      p[j+2]=(Z+(z-Z)*t+r*(.58*s+.22))*.001;
      color[j+2]=-1-t;
    }
    if(cut[i]>=0){
      unit(f,.47*c,.92,.69*s+.31);
      color[f]=color[f+1]=color[f+2]=.569;
    }
  }
  let q=index.indexOf(band);
  q-=q%3;
  for(let k=0;k<8;k++)for(let i=0;i<96;i++){
    const a=at(k,i),b=at(k+1,i),c=at(k,i+1),d=at(k+1,i+1);
    const u=at(k-1,i)*3,v=at(k,i-1)*3;
    const dx=p[3*b]-p[u],dy=p[3*b+1]-p[u+1],dz=p[3*b+2]-p[u+2];
    const ax=p[3*c]-p[v],ay=p[3*c+1]-p[v+1],az=p[3*c+2]-p[v+2];
    unit(a*3,dy*az-dz*ay,dz*ax-dx*az,dx*ay-dy*ax);
    index[q++]=a;index[q++]=b;index[q++]=c;index[q++]=c;index[q++]=b;index[q++]=d;
  }
  // The compacted grip merged the fingers into one surface. Loft the
  // original palm and joint profiles from character_detail.py within the
  // existing part-5 allocation. Keep the dial and leather strap unchanged.
  const first=part.indexOf(5),last=part.indexOf(6);
  let cursor=first,out=0;
  while(out<index.length&&part[index[out]]!==5)out+=3;
  const handIndex=out;
  let after=out;
  while(after<index.length&&index[after]>=first&&index[after]<last)after+=3;
  const signed=(x,k)=>Math.sign(x)*Math.pow(abs(x),k);
  function skin(x,y,z,tone=1,blush=0){
    const j=3*cursor++;
    if(z>454){
      // The padded crossbar is centred at (y=1078,z=500), radius 16.1.
      const a=y-1078,b=z-500,r=sqrt(a*a+b*b);
      if(r<16.66){y=1078+a*16.66/r;z=500+b*16.66/r}
      tone*=.51+.49*smooth((r-16)/14);
    }
    p[j]=x*.001;p[j+1]=y*.001;p[j+2]=z*.001;
    color[j]=(.352+.013*blush)*tone;
    color[j+1]=-(.139-.017*blush)*tone;
    color[j+2]=(.087-.011*blush)*tone;
  }
  function loft(s,count,width,sample,open=0){
    const start=cursor;
    const id=(k,i)=>start+width*((k+count)%count)+(i+width)%width;
    for(let k=0;k<count;k++)for(let i=0;i<width;i++){
      const a=i*Math.PI*2/width;
      sample(k,cos(a),sin(a));
    }
    function tri(a,b,c){
      index[out++]=a;index[out++]=s>0?b:c;index[out++]=s>0?c:b;
    }
    for(let k=0;k<count;k++)for(let i=0;i<width;i++){
      const a=id(k,i),b=id(k,i+1),c=id(k+1,i),d=id(k+1,i+1);
      const u=3*id(k,i-1),v=3*(k===0&&open!==3?a:id(k-1,i)),w=3*(k===count-1&&open!==3?a:c);
      const dx=p[3*b]-p[u],dy=p[3*b+1]-p[u+1],dz=p[3*b+2]-p[u+2];
      const ax=p[w]-p[v],ay=p[w+1]-p[v+1],az=p[w+2]-p[v+2];
      unit(3*a,s*(dy*az-dz*ay),s*(dz*ax-dx*az),s*(dx*ay-dy*ax));
      if(k<count-1||open===3){tri(a,b,c);tri(c,b,d)}
    }
    for(let i=1;i<width-1;i++){
      if(!(open&1))tri(start,id(0,i+1),id(0,i));
      if(!(open&2))tri(id(count-1,0),id(count-1,i),id(count-1,i+1));
    }
  }
  // Centre, inclination, half-width and half-depth from transverse
  // sections of the posed upper arm, forearm, wrist and palm.
  const arm=[
    [221,1282,139,1.23,45,46],[226,1261,146,1.21,45.5,47],
    [232,1243,153,1.19,45.6,47.5],[237.5,1225,160,1.17,45,47],
    [243,1208,167,1.16,44.6,46.5],[249,1191,175,1.14,44,46],
    [254,1175,182,1.12,42,44.6],[259,1159,190,1.06,40,42],
    [263,1146,198,.936,38.4,40.6],[266,1135,208,.732,37.8,40.5],
    [267,1127,220,.489,38,40.5],[266,1122,234,.232,38.5,41.3],
    [263,1119.6,251,.109,39,42.2],[258,1118.2,270,.055,39.6,42.4],
    [251,1117.4,290,.048,40,42.4],[241.5,1116.7,312,.045,39.1,41.3],
    [231,1115.8,334,.053,37.7,40],[220,1114.4,356,.079,36.1,38.4],
    [210,1112.4,376,.131,35.3,37.4],[202,1110,393,.212,34.8,35.9],
    [196,1107,406,.275,34.6,35.2],[194,1104,415,.317,33.2,34.1],
    [192.6,1101,423,.34,32.5,33.2],[191,1098.5,432,.323,31.6,31.6],
    [190,1098.4,441,.237,31.6,29],[189.5,1098,450,.155,33.2,26.4],
    [188,1098,459,.075,36.4,23.6],[186.7,1098.3,467,0,39.4,22],
    [185.7,1099,475,0,41,21],[184.5,1100,483,0,41.8,19.1],
    [183.6,1101.8,489,0,41.2,17.4],[183,1103,494,0,40.3,15.3]
  ];
  for(let i=0;i<20;i++){
    const w=(.19+.81*smooth(i/10))*(1-smooth((i-10)/10));
    arm[i][0]+=7*w;arm[i][1]+=16*w;arm[i][2]+=15*w;
    arm[i][3]+=.087*smooth((i-9)/4)-.07*(1-smooth((i-8)/4));
  }
  for(const s of [-1,1]){
    const centre=s<0?183:179;
    const palmEnd=cursor+32*(arm.length-1),roots=[];
    loft(s,arm.length,32,(k,c,t)=>{
      const [X,Y,Z,tilt,w,r]=arm[k],palm=smooth((Z-431)/50);
      // Spread the end of the palm evenly across four knuckles.
      const spread=smooth((Z-448)/46),u=1-2*Math.acos(c)/Math.PI;
      const biceps=bell((Z-169)/23),elbow=bell((Z-222)/25);
      const forearm=bell((Z-278)/67),taper=bell((Z-380)/35);
      const dx=w*(1-.026*biceps-.018*elbow+.026*forearm-.032*taper)*((1-spread)*signed(c,1-.19*palm)+spread*u);
      let dy=r*((1-spread)*signed(t,1-.21*palm)+spread*Math.sign(t)*sqrt(max(0,1-u**4)))-palm*(dx*.083+2.1*c*c);
      // Subtle changes of plane over the elbow, radial muscles and tendons.
      dy+=elbow*(2.2*bell((t+1)/.51)-1.37*bell((t-.88)/.46))*t;
      dy+=t*(biceps*(2.6*bell((c+.25)/.59)-1.15)-1.35*taper);
      dy+=bell((Z-185)/25)*smooth(t/.59)*(1.64*bell((c+.37)/.28)-1.22*bell((c-.09)/.23));
      const extensor=c-.47-.0027*(Z-320);
      dy+=forearm*t*(2.8*bell(extensor/.403)+1.4*bell((c+.55)/.36)-.53*bell((c-.12)/.27));
      const dorsal=bell((Z-374)/42)*smooth(t/.51);
      dy+=dorsal*(1.28*bell((c+.21-.004*(Z-391))/.18)+1.04*bell((extensor-.08)/.215));
      const ridge=bell((Z-496)/19)*smooth(t/.61);
      for(const ray of [-30,-9.6,10.6,29]){
        dy+=ridge*2.2*bell((dx-ray)/7.5);
        dy+=.89*bell((Z-468)/22)*smooth(t/.54)*bell((dx-ray*.81)/4.3);
      }
      const x=X+dx+(centre-183)*smooth((Z-205)/204);
      const y=Y+dy*cos(tilt),z=Z+dy*sin(tilt)-palm*(3*c+4*c*c);
      const opening=.301*(x-245)-.817*(y-1201)+.494*(z-182);
      let tone=(.37+.63*smooth((opening+33)/75))*(1-.13*smooth(-t));
      if(s<0)tone*=1-.31*bell((Z-424)/12);
      skin(s*x,y,z,tone,.62*ridge+.35*bell((Z-222)/41));
    },2);
    function digit(path,w){
      const thumb=w===14;
      if(!thumb)roots.push(cursor);
      // A swept, radiused cross-section stays perpendicular to the phalanx.
      loft(s,path.length,w,(k,c,t)=>{
        const [X,Y,Z,r,h]=path[k],a=path[max(k-1,0)],b=path[min(k+1,path.length-1)];
        const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2];
        const length=sqrt(ax*ax+ay*ay+az*az);
        const cosA=az/sqrt(ay*ay+az*az),sinA=ay/sqrt(ay*ay+az*az);
        const u=signed(c,.92)*r,v=signed(t,.91)*h;
        const x=X+u*sqrt(ay*ay+az*az)/length;
        const y=Y+v*cosA-sinA*u*ax/length,z=Z-v*sinA-cosA*u*ax/length;
        const blush=bell((k-2)/1.6)+bell((k-6)/1.3)+.74*bell((k-10)/1.33);
        skin(s*(centre+x),y,z,(.87+.14*max(t,0))*(1-.16*bell(t/.43)),blush);
      },thumb?0:1);
    }
    for(const [dx,w,reach,drop] of [[-30,10.2,1,1.5],[-9.6,10.35,4,1.3],[10.6,9.55,1,-.55],[29,8.65,-6,-3.5]]){
      const y=1104+drop,short=dx>20?1:0;
      digit([
        [dx,y,500-2.6*short,w*.936,13.6],[dx,y+.2,505-3*short,w*.96,13.3],
        [dx+.18,y-.9,510-3*short,w*.982,12.7],[dx+.35,y-4.3,515.4-2.4*short,w*.975,11.6],
        [dx+.6,y-9.8,520-2*short,w-.37,10.6],[dx+.8,y-16,524.6,w-.48,10.15],
        [dx+.8,y-23,526.7,w+.13,10.3],[dx+.7,y-29,526.2,w-.43,9.57],
        [dx+.65,y-35,524,w-.93,9.18],[dx+.2,1062+drop*.54+short,519.9,w-1.19,9.05],
        [dx-.5,1056+drop*.36+3*short,513.6+2*short,w-.97,9.12],
        [dx-1.1,1053+4*short,505-reach*.35+2*short,w-1.32,8.7],
        [dx-1.5,1053+4*short,497-reach,w-1.68,8.05],
        [dx-2,1054+4*short,492-reach,w-3.5,6.4],
        [dx-2.4,1054.5+4*short,489.2-reach,1.5,1.55]
      ],16);
    }
    // The roots share an open edge with the palm. Connect both knuckle
    // rows and close each small web between adjacent fingers.
    const P=i=>palmEnd+i%32,D=(f,i)=>roots[f]+i%16;
    const tri=(a,b,c)=>{index[out++]=a;index[out++]=s>0?b:c;index[out++]=s>0?c:b};
    for(let f=0;f<4;f++)for(let i=0;i<4;i++){
      for(const top of [true,false]){
        const u=(top?12-4*f:16+4*f)+i,v=(top?2:10)+i;
        tri(P(u),P(u+1),D(f,v));tri(D(f,v),P(u+1),D(f,v+1));
      }
      if(!f)tri(P(16),D(0,7+i),D(0,6+i));
      if(f===3)tri(P(0),D(3,15+i),D(3,14+i));
    }
    for(let f=0;f<3;f++){
      const loop=[P(12-4*f)];
      for(let i=18;i>=14;i--)loop.push(D(f,i));
      loop.push(P(20+4*f));
      for(let i=10;i>=6;i--)loop.push(D(f+1,i));
      const web=cursor;
      skin(s*(centre-20+f*20),1104,495,.77);
      for(let i=0;i<loop.length;i++)tri(web,loop[i],loop[(i+1)%loop.length]);
      unit(3*web,0,0,1);
    }
    for(let i=palmEnd;i<palmEnd+32;i++){
      const j=i*3;
      unit(j,n[j],n[j+1],n[j+2]+21);
    }
    for(const a of roots)for(let i=0;i<16;i++){
      const j=3*(a+i);
      unit(j,n[j]*.52,n[j+1],n[j+2]+29);
    }
    digit([
      [-4,1096,441,13,14],[-11,1094,448,16,18],[-19,1091,456,17,20],
      [-28,1086,461,17,19],[-34,1081,467,15,17],[-39,1075,471,13.2,14],
      [-43,1069,475,11.9,12.6],[-46,1063,480,11.2,11.4],
      [-48,1059,485,10.7,11.3],[-49,1056,490,10.6,10.8],
      [-49,1055,495,10.1,9.9],[-49,1054,500,9.2,8.9],
      [-49,1054,504,7.1,6.6],[-49,1054,506,3,3]
    ],14);
  }
  // Leather and the narrow satin band sit on the interpolated wrist and
  // ring finger, so neither floats above the bend nor cuts into the grip.
  function bandOn(start,step,s,profile,width,metal){
    const q=cursor;
    loft(s,profile.length,width,(k)=>{
      const u=(cursor-q)%width*step/width,i=Math.floor(u),x=u-i;
      const [level,offset]=profile[k],f=Math.floor(level),t=level-f;
      for(let j=0;j<3;j++){
        const a=3*(start+step*f+i)+j,b=3*(start+step*f+(i+1)%step)+j;
        const A=p[a]*(1-x)+p[b]*x,B=p[a+3*step]*(1-x)+p[b+3*step]*x;
        const C=n[a]*(1-x)+n[b]*x,D=n[a+3*step]*(1-x)+n[b+3*step]*x;
        p[3*cursor+j]=(1-t)*A+t*B+(C*(1-t)+D*t)*offset/127000;
        color[3*cursor+j]=metal[j];
      }
      cursor++;
    },3);
  }
  bandOn(first+1024+480,16,-1,[[1.56,.36],[1.63,.97],[1.92,1.1],[2.14,.94],[2.22,.39],[1.91,-.34]],24,[-.51,.331,.164]);
  // Facet chords can dip slightly inside the round bar even when all
  // vertices are outside. Project those few contacts back onto the rubber.
  for(let k=handIndex;k<out;k++){
    const a=index[k]*3,b=index[k%3===2?k-2:k+1]*3;
    if(p[a+2]<.452||p[b+2]<.452)continue;
    const u=p[a+1]-1.078,v=p[a+2]-.5,x=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const t=min(1,max(0,(-u*x-v*z)/(x*x+z*z)||0));
    const U=u+t*x,V=v+t*z,r=sqrt(U*U+V*V);
    if(r<.01623){
      const d=.01623/r-1;
      p[a+1]+=U*d;p[b+1]+=U*d;p[a+2]+=V*d;p[b+2]+=V*d;
    }
  }
  if(cursor>last||out>after)throw Error('Invalid player wrist layout');
  const trim=after-out;
  index.copyWithin(out,after);
  const watch=part.indexOf(5,last);
  cursor=watch;out=handIndex;
  while(out<index.length&&index[out]<watch)out+=3;
  after=out;
  while(after<index.length&&index[after]>=watch&&index[after]<watch+1388)after+=3;
  bandOn(first,32,-1,[
    [20.82,2.6],[20.88,3.18],[21.08,3.4],[21.48,3.4],[22,3.4],[22.51,3.4],
    [22.93,3.4],[23.12,3.27],[23.19,2.77],[23.2,1.05],[23.1,-.16],
    [22.5,-.39],[21.25,-.39],[20.82,.48]
  ],96,[.008,.0105,.016]);
  if(cursor>watch+1388||out>after)throw Error('Invalid watch band layout');
  index.copyWithin(out,after);
  // Enamel disk parallel to the hands. Its old, thin triangles let the
  // case show through at oblique angles.
  const dial=watch+1725;
  let used=index.length-trim-after+out;
  function replaceRange(lo,hi,build){
    let j=0;
    while(j<used&&(index[j]<lo||index[j]>=hi))j+=3;
    out=j;cursor=lo;
    while(j<used&&index[j]>=lo&&index[j]<hi)j+=3;
    build();
    if(cursor>hi||out>j)throw Error('Invalid player detail layout');
    index.copyWithin(out,j,used);used-=j-out;
  }
  replaceRange(dial,dial+74,()=>{
    loft(1,2,34,(k,c,t)=>{
      const j=cursor++*3,h=k===0?-.43:-.18;
      p[j]=(-218.034+17.6*(.121411*c+.75308*t)-.64665*h)*.001;
      p[j+1]=(1130.723+17.6*(-.336214*c+.64417*t)+.68704*h)*.001;
      p[j+2]=(437.861+17.6*(.933927*c+.13402*t)+.33140*h)*.001;
      color[j]=.721;color[j+1]=.697;color[j+2]=.65;
    });
    for(let i=dial;i<cursor;i++)unit(3*i,-.64665,.68704,.33140);
  });

  // Replace the disconnected toe and outsole strips within the original
  // shoe bounds. The old heel and toe ground contacts are retained through
  // the pitch range of the gait. Coordinates are measured from each heel.
  const left=part.indexOf(4);
  const up=[1,.992,.965,.925,.864,.787,.666,.511,.31,.124,.02,0];
  const across=[0,.129,.25,.37,.477,.585,.702,.808,.88,.927,.938,.95,.993,1,.973,.85,0];
  for(const side of [1,-1])replaceRange(side>0?end:left,side>0?left:first,()=>{
    const right=side>0,z0=right?-260.9375:79.25,len=right?303:302.8125;
    const heel=right?17:15.625,toe=heel+283;
    const rows=[
      [right?.75:.625,3,17],[2,6.5,22],[8,17,35],[heel,31,54],
      [31,43,78],[49,51,83],[65,54,82],[81,56,82],[99,59,91],
      [124.75,62,98.9375],[139,63,95],
      [right?159:157.6875,66,90.5],[right?168.9375:168.75,66,87.5],
      [181,64.8,83.2],[196,64.1,77.7],[211,63.9,70.5],[227,63,65],
      [244,61.7,59],[261,59,52],[279,51,45.1],[290,33,39.4],
      [len-7.75,22,35.6],[toe,14,34],[right?302:299.625,9.5,27],
      [right?302.5:301,5,20.8],[len-.26,1.05,17.3]
    ];
    const mid=right?98.72:99.47;
    const ground=z=>right&&z<2?4.1875+1.84375*(2-z):
      z<heel?(right?2.25:2)+(1.9375/15)*(heel-z):
      z<=toe?(right?2.25:2)+(z-heel)*(right?.0625:.125)/283:
      right?2.3125+.9375*(z-toe)+6.6875*max(0,z-302)+9.125*max(0,z-302.5):2.125+.875*(z-toe)+.55637*max(0,z-toe-1);
    loft(side,rows.length,32,(k)=>{
      const i=(cursor-(right?end:left))%32,u=min(i,32-i);
      const [z,w,h]=rows[k],a=across[u],l=ground(z),rim=min(20,l+.79*(h-l));
      let x=mid+Math.sign(i-16)*a*w;
      if(k===11&&i===(right?13:19))x=right?31.625:166.375;
      if(k===12&&i===(right?19:13))x=right?165.8125:32.5625;
      const y=u<12?rim+up[u]*(h-rim):l+(.93*(u===12)+.26*(u===13)+.09*(u===14)+.028*(u===15))*(rim-l);
      let Z=z;
      if(i===0&&k===0)Z=0;
      if(i===0&&k===rows.length-1)Z=len;
      const j=3*cursor++;
      p[j]=side*x*.001;p[j+1]=y*.001;p[j+2]=(z0+Z)*.001;
      const shade=u<10?.74:u===10?.365:u<14?.61:.37;
      color[j]=shade;color[j+1]=.977*shade;color[j+2]=.93*shade;
    });
    // Flat woven laces follow the convex tongue and tuck into the sides.
    for(let lace=0;lace<5;lace++)loft(side,8,8,(k,c,t)=>{
      const x=(k-3.5)*(8.6-.35*lace);
      const z=148+16*lace+(lace%2?1:-1)*x*.066+2.7*t;
      let k0=10;while(z>rows[k0+1][0])k0++;
      const [a,w,h]=rows[k0],b=rows[k0+1];
      const H=h+(b[2]-h)*(z-a)/(b[0]-a);
      const r=x/w,y=20+(H-20)*(1-.544*r*r-.216*r**4)+1.09+1.03*c-(k===0||k===7?5.12:0);
      const j=cursor++*3;
      p[j]=side*(mid+x)*.001;p[j+1]=y*.001;p[j+2]=(z0+z)*.001;
      color[j]=.79;color[j+1]=.77;color[j+2]=-.738;
    });
  });
  return index.subarray(0,used);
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
  const part=g.getAttribute('actorPart').array;
  let index=new Index(bytes.slice(end));
  fitFace(positions,colors,part,index);
  refine077(positions,part);
  form083(positions,part,normals,colors);
  anatomy95(positions,part,normals,colors);
  index=tailorRest095(positions,normals,colors,part,index);
  g.setIndex(new THREE.BufferAttribute(index,1));
  shapeLocks(g);
  g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.885,.085),1.10);
  return g;
}

const ease=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)};
// Upper-body controller. Distances in metres. The hands and wrists have
// unchanging targets on the steel bar. The elbows swing to keep both bone
// lengths while the shoulder girdle leans and rotates over the hips.
function upperBody95(u){
  const V=THREE.Vector3,Q=THREE.Quaternion;
  const values=['Spine','Neck','Gesture','Breath','UpperR','UpperL','ForeR','ForeL'];
  for(const channel of values)u['actor'+channel]={value:new THREE.Vector4()};
  const shoulders=new Q(),skull=new Q(),angles=new THREE.Euler(0,0,0,'YXZ');
  const pivot=new V(0,1.455,.103),shift=new V(),joint=new V(),axis=new V(),pole=new V(),tip=new V(),next=new V();
  const rotation=new Q();
  const arms=[1,-1].map(side=>{
    const shoulder=new V(side*.215,1.354,.120),elbow=new V(side*.274,1.135,.228),wrist=new V(side*.185,1.102,.405);
    const upper=elbow.clone().sub(shoulder),fore=elbow.clone().sub(wrist);
    const a=upper.length(),b=fore.length();
    return {side,shoulder,elbow,wrist,upper:upper.normalize(),fore:fore.normalize(),a,b,
      qU:u[side>0?'actorUpperR':'actorUpperL'].value,qF:u[side>0?'actorForeR':'actorForeL'].value};
  });
  const push=(v,q)=>v.set(q.x,q.y,q.z,q.w);
  function reach(arm,work,bend,breath){
    const {side,shoulder,elbow,wrist,upper,fore,a,b,qU,qF}=arm;
    joint.copy(shoulder).sub(pivot).applyQuaternion(shoulders).add(pivot).add(shift);
    axis.subVectors(wrist,joint);
    const len=Math.max(.001,axis.length());
    axis.multiplyScalar(1/len);
    const along=(a*a-b*b+len*len)/(2*len),height=Math.sqrt(Math.max(0,a*a-along*along));
    // Lower the elbows into the effort. Outside arm opens slightly to steer.
    pole.subVectors(elbow,shoulder);
    pole.y+=-.031*work+.003*breath-.012*bend*side;
    pole.x+=side*(-.003*work+.002*breath)-.021*bend;
    pole.addScaledVector(axis,-axis.dot(pole)).normalize();
    tip.copy(joint).addScaledVector(axis,along).addScaledVector(pole,height);
    push(qU,rotation.setFromUnitVectors(upper,next.subVectors(tip,joint).normalize()));
    push(qF,rotation.setFromUnitVectors(fore,next.subVectors(tip,wrist).normalize()));
  }
  // Analytic damped springs behave the same at 30, 60 and 120 Hz.
  const value=new Float64Array(17),velocity=new Float64Array(17);
  let last=-1,previousSpeed=0;
  const limit=(f,l=1)=>Math.min(l,Math.max(-l,f));
  function damp(i,goal,f,dt){
    const error=value[i]-goal,h=(velocity[i]+f*error)*dt,k=Math.exp(-f*dt);
    velocity[i]=(velocity[i]-f*h)*k;
    value[i]=goal+(h+error)*k;
    return value[i];
  }
  // Fixations have a short travel phase and a longer hold. The small
  // corrective glances happen independently of the walking cycle.
  const scans=[
    [0,0,0],[.71,-.56,.45],[1.66,-.43,.31],[2.29,.86,1.09],[3.69,.60,.80],
    [4.48,.13,.45],[5.89,-.27,.27],[6.78,-1.15,1.25],[7.35,-.82,1.16],
    [8.84,-.07,.65],[9.79,.42,.23],[10.98,.14,.49],[12.11,-.31,.57],
    [13.42,.91,1.02],[14.84,.41,1.09],[15.17,.19,.68],[16.14,-.27,.41],[17.95,-.60,.24],
    [19.29,.34,.87],[20.91,.57,.62],[22.57,-.86,.92],[24.22,-.12,.24],[25.75,0,0]
  ];
  const lids=[2.34,6.93,9.86,13.51,17.15,17.57,22.67];
  return (time,speed,angular,steer,moving,sway,rise,turn,walking,lateral)=>{
    const reset=last<0||time<last||time-last>.40,dt=reset?0:Math.max(0,time-last);
    if(reset){value.fill(0);velocity.fill(0);previousSpeed=speed}
    const acceleration=dt>.0001?limit((speed-previousSpeed)/dt/3.9):0;
    last=time;previousSpeed=speed;
    const cycle=time%26.82;
    let j=1;
    while(j<scans.length-1&&cycle>scans[j+1][0])j++;
    const src=scans[j-1],target=scans[j],jump=ease((cycle-target[0])/.083);
    const lookX=src[1]+(target[1]-src[1])*jump;
    const lookY=src[2]+(target[2]-src[2])*jump;
    let blink=0;
    for(let i=0;i<lids.length;i++){
      const d=cycle-lids[i];
      if(d<-.12||d>.21)continue;
      const duration=i===5?.76:1+.08*Math.sin(i*2.51),b=d/duration;
      blink=ease((b+.092)/.092)*(1-ease((b-.028)/.153));
    }
    const raw=limit(angular*.5),effort=damp(0,acceleration,17,dt);
    const power=damp(1,Math.max(moving,.76*walking),14,dt);
    const sweep=damp(2,steer,18,dt);
    const cant=damp(3,turn+.18*lateral*sway,21,dt);
    const settle=damp(4,rise,21,dt);
    const side=damp(5,sway,16,dt);
    const breathPhase=1.52*time+.23*Math.sin(.59*time)+.09*Math.sin(1.824*time);
    const breath=(Math.sin(breathPhase)+.095*Math.sin(2*breathPhase))*(1-.38*power);
    const idle=(1-power)*(1-Math.abs(sweep));
    const rest=idle*(.68*Math.sin(.77*time)+.32*Math.sin(1.34*time));
    // Follow the descent of the belt by a fraction, after the loaded
    // leg has taken the weight. The elbows absorb the rest of the drop.
    const hips=u.actorHips.value;
    const load=damp(13,hips.x,13,dt);
    const weight=damp(14,.98*rest+.22*Math.sin(time*.51)*idle,6.7,dt);
    const lead=damp(15,raw-sweep,15,dt);
    const bend=damp(16,hips.y,12,dt);
    const roll=.023*side-.054*sweep-.017*weight-.018*lead;
    const yaw=.047*cant+.084*sweep+.022*weight+.019*lead;
    const lean=.063*power+.036*effort+.012*Math.abs(sweep)+.006*breath;
    const height=.0093*settle-.010*power-.005*effort+.0036*breath+.48*load-.0034*weight*weight;
    const advance=.042*power+.019*effort+.004*breath+.31*bend+.0037*weight;
    shift.set(.014*side+.012*weight+.006*sweep+.012*lead,height,advance);
    shoulders.setFromEuler(angles.set(lean,yaw,roll,'YXZ'));
    push(u.actorSpine.value,shoulders);
    u.actorBody.value.set(.59*cant+.41*breath,shift.x,shift.y,shift.z);
    u.actorBreath.value.set(breath,effort,power,rest);
    reach(arms[0],power,sweep,breath);
    reach(arms[1],power,sweep,breath);
    // Attention follows the grass ahead and then the mower. The eyes
    // acquire a turn first, the chin follows, the neck comes to rest.
    const sc=damp(6,lookX,8,dt),down=damp(7,lookY,8,dt);
    const aiming=damp(8,raw,13.9,dt);
    const dip=damp(9,.080+.131*power+.044*(1-idle)+.026*effort+.077*down,11.5,dt);
    const anticipation=damp(10,raw,35,dt);
    const pitch=dip-.010*breath+.013*settle+.007*Math.sin(time*1.27)-.14*load;
    const swivel=.302*aiming+.091*sc*(1-.6*power)+.046*power+.017*weight-.011*side;
    const tilt=.039*aiming-.013*side+.022*weight+.015*sc;
    u.actorLook.value.set(swivel,pitch);
    skull.setFromEuler(angles.set(pitch-.163,swivel,tilt,'YXZ'));
    push(u.actorNeck.value,skull);
    const scan=lookX*1.03-.52*sc+.29*power;
    const track=limit(scan*(1-.65*Math.abs(aiming))+2.55*anticipation-1.38*aiming,2.13);
    const lower=limit(.94*lookY-.41*down+1.24*power+.26*Math.abs(aiming),2.2);
    const squint=.13*power+.068*Math.abs(sweep)+.039*breath+.051*settle;
    const smile=.29+damp(11,.19*idle-.23*power+.13*Math.sin(.83*time)+.32*weight,5,dt);
    const brow=damp(12,.47*Math.abs(sweep)+.26*sc-.39*power+.087*breath,10,dt);
    u.actorEyes.value.set(track,blink);
    u.actorGesture.value.set(lower,smile,brow,Math.max(0,squint));
  };
}

export async function loadActor(){
  const group=new THREE.Group();
  group.name='Mo | v095'; group.userData.neckRise=0.013;
  const u={};
  const followHair095=hairResponse095(u);
  for(const k of ['actorMotion','actorBody','actorRight','actorLeft','actorPivot','actorFabric','actorHips','actorKneeR','actorKneeL'])u[k]={value:new THREE.Vector4()};
  for(const k of ['actorSteps','actorLook','actorEyes'])u[k]={value:new THREE.Vector2()};
  const mat=deform(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}),u);
  // Thin patches and cuffs need front-face shadow casting as well.
  mat.shadowSide=THREE.DoubleSide;
  // Game-scale colours are bundled so no further request blocks play.
  const packed=Uint8Array.from(atob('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'),c=>c.charCodeAt(0));
  const stream=new Response(packed).body.pipeThrough(new DecompressionStream('gzip'));
  // Begin streaming the mesh first. Generate the fine features while the
  // mesh and the original pigment field are still in flight.
  const pending=Promise.all([geometry(),new Response(stream).arrayBuffer()]);
  u.actorFeatures={value:featureMap95()};
  const [body,raw]=await pending;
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
  const upperPose95=upperBody95(u);
  const feet=[{},{}];
  const soles=[new THREE.Vector4(),new THREE.Vector4()];
  const fabric=u.actorFabric.value;
  fabric.set(0,0,0,0);
  let trailing=0,twist=0;
  u.actorHips.value.set(0,0,0,0);
  u.actorMotion.value.set(0,0,0,0);
  let last=0, steer=0, moving=0, lateral=0;
  let rolling=0, gait=0, idle=1, recovery=false, quiet=0, pace=0, mode=0, oldSpeed=0, oldX=0, oldZ=0, oldYaw=0;
  const cap=(v,a,b)=>Math.min(b,Math.max(a,v));
  // Two equal segments, a forward/outward knee pole, and a soft
  // extension limit to avoid a snap as a loaded knee straightens.
  function solve(out,hx,hy,hz,dx,dy,dz,pole){
    const span=dx*dx+dy*dy+dz*dz;
    const w=(dx*pole+dz)/span;
    const x=pole-dx*w,y=-dy*w,z=1-dz*w;
    const h=.388*.388-.25*span;
    const r=Math.sqrt((.00024+.5*(h+Math.sqrt(h*h+.000006)))/(x*x+y*y+z*z));
    return out.set(hx+.5*dx+r*x,hy+.5*dy+r*y,hz+.5*dz+r*z,0);
  }
  const legRest=[
    solve(new THREE.Vector4(),.111,.820,.024,-.011,-.742,-.193,.18),
    solve(new THREE.Vector4(),-.111,.820,.024,.011,-.742,.146,-.18)
  ];
  function advanceLegs(x,z,heading,speed,dt){
    const c=Math.cos(heading), s=Math.sin(heading);
    const active=feet[0].valid && dt>0 && (oldX-x)**2+(oldZ-z)**2<.25;
    // Derive operator velocity in the mid-turn frame. The deck odometer
    // misses sideways motion and can mislead at the verge.
    const co=Math.cos((heading+oldYaw)*.5),si=Math.sin((heading+oldYaw)*.5);
    const vx=active?((x-oldX)*co-(z-oldZ)*si)/dt:0;
    const vz=active?((z-oldZ)*co+(x-oldX)*si)/dt:0;
    const yawRate=active?(heading-oldYaw)/dt:0;
    oldX=x;oldZ=z;oldYaw=heading;
    // A walking step covers about 44 cm. On a pivot use shorter steps
    // and allow for the shoe being ahead of the operator.
    const sideRate=Math.abs(vx+.162*yawRate)/.290;
    // Open out into the longer, rolling step only when advancing in a
    // straight row. While steering, save some reach for the outer leg.
    const room=ease((vz-.10)/.74)*(1-ease(lateral/.35));
    const frontRate=Math.abs(vz)/(.398+.043*room);
    const rate=Math.min(6.96,Math.max(Math.hypot(sideRate,frontRate),Math.abs(yawRate)/.51));
    const braking=speed<oldSpeed-.004&&Math.abs(yawRate)<.1;
    oldSpeed=speed;
    const lostBalance=feet[0].localX>.255||feet[1].localX>.255||feet[0].localX<.03||feet[1].localX<.03;
    const movingNow=rate>.08&&!(braking&&(lostBalance||recovery));
    quiet=movingNow&&!braking?0:quiet+dt;
    let previous=gait;
    if(movingNow){
      recovery=false;
      if(idle>.16&&Math.abs(gait-Math.round(gait))<.005){
        const left=sideRate>frontRate?vx<0:feet[0].localZ>feet[1].localZ;
        gait=Math.round(gait);
        if((gait&1)!==Number(left))gait++;
        if(sideRate>frontRate)gait+=.15;
      }
      idle=0;
      pace=Math.max(rate,Math.min(1.42,.73+Math.sqrt(rate)*.65));
      gait+=dt*pace;
      // Choose the supporting foot in double contact. On a reversal,
      // prefer the leg with reach left through the next step.
      if(Math.floor(previous)!==Math.floor(gait)||previous-Math.floor(previous)<.097){
        const next=Math.floor(gait)&1;
        // The wheel controller can still accelerate to 2.28 rad/s.
        // Allow up to half a step of extra lateral travel while it does.
        const anticipate=cap(2.28/Math.max(.1,Math.abs(yawRate)),1,1.5);
        const danger=i=>{
          const foot=feet[i],side=i?-1:1;
          const q=side*(vx+foot.localZ*yawRate)*Math.min(.22,1/pace)*anticipate;
          const w=foot.localX-q;
          return Math.max(w-.376,-.042-w,0);
        };
        if(danger(next^1)>danger(next)+.091)gait+=1;
      }
      const ratio=sideRate/Math.max(.01,Math.hypot(sideRate,frontRate));
      lateral+=(ratio-lateral)*(1-Math.exp(-dt*21));
      mode+=((.51+.49*ease(rate/2.1))-mode)*(1-Math.exp(-dt*23));
    }else{
      idle+=dt;
      const d=Math.round(gait)-gait;
      const gap=foot=>Math.abs(foot.localX-.14);
      // After stopping off balance, return the displaced foot under
      // the hip with one short step. Never slide both soles to centre.
      if(!recovery&&active&&idle>.033&&quiet<.174){
        const e0=gap(feet[0]),e1=gap(feet[1]);
        if(Math.abs(d)<.084&&Math.max(e0,e1)>.115){
          gait=Math.round(gait);
          if((gait&1)!==Number(e0<e1))gait++;
          previous=gait;
          recovery=true;
        }else if(gap(feet[Math.floor(gait)&1])>.115&&gait-Math.floor(gait)<.45)recovery=true;
      }
      if(recovery){
        mode+=(.7-mode)*(1-Math.exp(-dt*25));
        gait=Math.min(Math.floor(gait)+1,gait+dt*5.90);
        if(gait===Math.floor(gait))recovery=false;
      }else{
        gait+=cap(d,-dt*5,dt*5);
        if(Math.abs(d)<.001)mode*=Math.exp(-dt*12);
      }
    }
    const resolved=gait*.5,p=resolved-Math.floor(resolved),a=2*Math.PI*p;
    const impact=Math.sin(a);
    const shuffle=ease((Math.abs(steer)-.25)/.43);
    const targetSway=-impact*(1-.44*lateral)*mode-.21*steer;
    const sway=targetSway+(u.actorMotion.value.x-targetSway)*Math.exp(-dt*19);
    const rise=impact*impact*(1-.66*lateral)*mode;
    const targetTurn=-Math.cos(a)*moving,turn=targetTurn+(u.actorMotion.value.w-targetTurn)*Math.exp(-dt*27);
    u.actorMotion.value.set(sway,rise,moving,turn);
    const t=gait-Math.floor(gait);
    const t0=Math.floor(gait)===Math.floor(previous)?previous-Math.floor(previous):0;
    const interval=Math.min(1.12,1/Math.max(.1,pace));
    // Integrate the curved path to mid-stance. The straight limit
    // avoids division by a tiny yaw rate when a row is aligned.
    const horizon=Math.min(1.05,(1.5-t)*interval);
    const angle=yawRate*horizon,ca=Math.cos(angle),sa=Math.sin(angle);
    const d0=Math.abs(angle)<.0001?horizon:sa/yawRate;
    const d1=Math.abs(angle)<.0001?0:(1-ca)/yawRate;
    // In a forward row the heel leaves before the toe. Ease back into
    // the shorter, flatter contact of a sidestep as the deck turns.
    const push=ease((vz-.105)/.58)*(1-ease(lateral/.33));
    rolling+=(push-rolling)*(1-Math.exp(-dt*(push>rolling?12:20)));
    const width=.102+.128*lateral*(.21+.79*shuffle);
    const depth=-.023-.037*room+(.071+.099*shuffle)*lateral-.066*lateral*Math.min(1,Math.abs(vz));
    let support,supportSole,supportHalf;
    for(let j=0;j<2;j++){
      const i=p<.5?1-j:j, foot=feet[i], side=i?-1:1, baseX=.10*side, baseZ=i?.170:-.169;
      const f=j?t:0;
      const bend=Math.sin(Math.PI*f);
      const flex=bend*bend;
      const flat=flex*((.39+.066*room)*Math.cos(Math.PI*(f+.035))+.035)*(1-.8*lateral);
      // A short grounded roll at each end of the swing keeps one shoe
      // supporting the body as the other crosses the neutral position.
      const peel=ease(f/.308)*(1-ease((f-.282)/.32));
      const land=ease((f-.475)/.296)*(1-ease((f-.789)/.211));
      const roll=.352*peel-.179*land;
      const pitch=(flat+rolling*(roll-flat))*mode;
      const sn=Math.sin(pitch),cm=Math.cos(pitch)-1;
      // Keep vertical velocity continuous at heel strike. On a side
      // step, free the sole earlier without adding to the peak lift.
      const arc=bend**1.31*(1+1.08*lateral*(1-bend));
      const low=(.038-.008*lateral+.004*room)*mode*arc;
      // Pivot the lift against the measured rubber toe / heel limits.
      const sweep=.034*mode*ease((f-.079)/.394)*(1-ease((f-.49)/.441));
      const lift=low+rolling*(sweep-low+.076*cm)+.212*Math.max(0,sn)+.092*Math.max(0,-sn);
      // Hold the ball of the shoe in world space through ankle roll.
      const along=.06*(1+cm)-.076*sn;
      const dx=foot.x-x,dz=foot.z-z;
      const holdYaw=active?foot.heading-heading:0;
      const holdX=active?c*dx-s*dz:baseX;
      const holdZ=active?s*dx+c*dz:baseZ+.06;
      const aimX=recovery?side*.127:side*width*ca+(.85+.15*shuffle)*(vx*d0+vz*d1+(depth+.06)*sa);
      const aimZ=recovery?holdZ:vz*d0-vx*d1-side*width*sa+(depth+.06)*ca;
      const aimYaw=recovery ? .04*side : cap(angle,-.255,.255)*(.45+.55*shuffle);
      // Ease in and out on a forward step. A trapezoidal speed
      // profile gives a side step more travel in less time.
      const gain=q=>{
        const margin=.070-.043*lateral;
        const h=cap((q-margin)/(1-2*margin),0,1);
        const trap=h<.20?h*h/.32:h>.80?1-(1-h)**2/.32:(h-.10)/.80;
        const step=ease(h)*(1-lateral)+trap*lateral;
        // Complete travel over the heel, before weight transfers to
        // the sole. Short soft ramps at each end round the contact.
        const fwd=cap((q-.089)/.833,0,1);
        const end=Math.min(fwd,1-fwd);
        const run=end<.24 ? end**3*(1-end/.48)/(.24*.24) : end-.12;
        const travel=fwd<.5 ? run/.76 : 1-run/.76;
        return step+rolling*(travel-step);
      };
      const from=gain(t0);
      const k=(gain(f)-from)/Math.max(.00001,1-from);
      const envelope=ease(Math.min(f,1-f)/(.19-.048*lateral));
      const speedLimit=recovery ? 2.58 : braking ? .89+.78*speed : 3.79+2.01*lateral;
      const limit=speedLimit*envelope*dt/Math.max(.001,Math.hypot(aimX-holdX,aimZ-holdZ));
      const height=lift-.06*sn-.076*cm;
      const free=active&&j&&(movingNow||recovery);
      // Do not release the horizontal lock until the sole lifts 9.3 mm.
      const w=free&&Math.max(height,foot.height||0)>.0093 ? cap(k,0,limit) : 0;
      const yawStep=free ? cap((aimYaw-holdYaw)*cap(k,0,1),-6*dt,6*dt) : 0;
      const yaw=cap(holdYaw+yawStep,-.30,.30);
      // Test the loaded shoe first. Bound the swept inner toe edge
      // of both meshes across the available yaw.
      const toe=side*yaw,innerHalf=.069-.09*toe+.279*toe*toe;
      const soleOff=along*Math.sin(toe);
      const inner=j===0?-.085:Math.max(-.085,innerHalf+supportHalf+.017-support);
      // Allow a loaded foot a little extra reach while changing direction.
      // Keep the same overall stance width and the existing rear reach circle.
      const outer=j===0 ? .458 : Math.min(.458,.71-supportSole-soleOff);
      const ankleX=cap(side*(holdX+(aimX-holdX)*w)-soleOff,inner,outer);
      if(j===0){support=ankleX;supportHalf=innerHalf;supportSole=ankleX+soleOff;}
      const reach=side*ankleX-baseX;
      // Limit rear reach on a wide stance. A pitched toe can come
      // slightly further forward without touching the chassis.
      const behind=.024-Math.sqrt(.362*.362-(ankleX-.111)**2);
      const ankleZ=cap(holdZ+(aimZ-holdZ)*w-along*Math.cos(yaw),Math.max(behind,-.275-.061*room),.220+.071*sn);
      const sx=side*ankleX+along*Math.sin(yaw),sz=ankleZ+along*Math.cos(yaw);
      foot.x=x+c*sx+s*sz;
      foot.z=z-s*sx+c*sz;
      foot.heading=heading+yaw;
      foot.localX=ankleX;foot.localZ=ankleZ;foot.valid=true;
      u.actorPivot.value.setComponent(i,reach).setComponent(i+2,yaw);
      (i?u.actorLeft:u.actorRight).value.set(baseZ-ankleZ,lift,sn,cm);
      u.actorSteps.value.setComponent(i,flex*(1-.45*lateral));
      const held=fabric.getComponent(i+2);
      fabric.setComponent(i+2,held+(flex-held)*(1-Math.exp(-dt*(flex>held?32:16))));
      foot.height=height;
      soles[i].set(sx,sz,1-ease(height/.047),yaw);
    }
    // React to actual stance instead of counting the mower's wheel turns.
    const hips=u.actorHips.value;
    const settle=1-Math.exp(-dt*17);
    const spread=ease((feet[0].localX+feet[1].localX-.30)/.30);
    const trailingLeg=Math.min(feet[0].localZ,feet[1].localZ);
    const brace=ease((.05-trailingLeg)/.26);
    const offsetSq=foot=>(foot.localX-.111)**2+(foot.localZ-.024)**2;
    const reach=ease((Math.max(offsetSq(feet[0]),offsetSq(feet[1]))-.068)/.046);
    const drop=Math.max((.019+.010*brace)*lateral*mode+.008*spread,.039*reach);
    hips.x+=(-drop-hips.x)*(-drop<hips.x?1-Math.exp(-dt*32):settle);
    hips.y+=((.045-.056*brace)*lateral*mode+.009*mode-hips.y)*settle;
    hips.z+=(.35*(feet[1].localZ-feet[0].localZ)*mode-hips.z)*settle;
    hips.w+=(.053*sway-hips.w)*settle;
    // Absorb the last few millimetres of a long lateral step at the
    // pelvis. The rule works for either planted foot without changing
    // its world-space anchor or the player's direction.
    for(let i=0;i<2;i++){
      const side=i?-1:1,foot=feet[i],step=(i?u.actorLeft:u.actorRight).value;
      const dx=side*(foot.localX-.111)-.021*sway;
      const dz=foot.localZ-(.024+hips.y-.111*side*hips.z);
      const reachY=Math.sqrt(Math.max(0,.798*.798-dx*dx-dz*dz));
      const high=.742+.013*rise+hips.x+.111*side*hips.w-step.y-reachY;
      if(high>0){
        const shift=Math.min(high,Math.max(0,.039-(-hips.x)));
        hips.x-=shift;
        hips.w=cap(hips.w-side*(high-shift)/.111,-.077,.077);
      }
    }
    for(let i=0;i<2;i++){
      const side=i?-1:1,foot=feet[i],step=(i?u.actorLeft:u.actorRight).value;
      const hx=.111*side+.021*sway;
      const hy=.820+.013*rise+hips.x+.111*side*hips.w;
      const hz=.024+hips.y-.111*side*hips.z;
      const dx=side*foot.localX-hx,dy=.078+step.y-hy,dz=foot.localZ-hz;
      const pole=.18*side+.46*(foot.heading-heading);
      const knee=(i?u.actorKneeL:u.actorKneeR).value;
      solve(knee,hx,hy,hz,dx,dy,dz,pole);
      knee.sub(legRest[i]);
    }
  }
  function pose(distance=0,speed=0,turnRate=0,time=0) {
    if(time<last){
      // Restarting the garden also resets the accumulated step and turn state.
      trailing=twist=0;
      fabric.set(0,0,0,0);
      last=steer=moving=lateral=gait=pace=mode=oldSpeed=rolling=0;idle=1;quiet=0;recovery=false;
      u.actorMotion.value.set(0,0,0,0);
      u.actorHips.value.set(0,0,0,0);
      for(const foot of feet)foot.valid=false;
    }
    const dt=Math.min(.12,Math.max(0,time-last));last=time;
    steer+=(Math.max(-1,Math.min(1,turnRate*.55))-steer)*(1-Math.exp(-dt*8));
    moving+=(ease(Math.abs(speed)/.43)-moving)*(1-Math.exp(-dt*12));
    const {x,z}=group.position,heading=group.rotation.y;
    if(!dt&&feet[0].valid&&x===oldX&&z===oldZ&&heading===oldYaw)return gait*.34;
    // A slow frame can cover a third of a pivot step. Split only the
    // leg calculation, leaving movement, controls and render timing alone.
    const slices=feet[0].valid?Math.max(1,Math.round(dt*120)):1;
    const x0=oldX,z0=oldZ,h0=oldYaw,v0=oldSpeed;
    for(let n=1;n<=slices;n++){
      const w=n/slices;
      advanceLegs(x0+(x-x0)*w,z0+(z-z0)*w,h0+(heading-h0)*w,v0+(speed-v0)*w,dt/slices);
    }
    const resolved=gait*.5,p=resolved-Math.floor(resolved),a=2*Math.PI*p;
    const {x:sway,y:rise,w:turn}=u.actorMotion.value;
    // The loose edge lags the hips. Store residual sway and torso
    // rotation separately so the cotton relaxes after a steering change.
    trailing+=(sway-trailing)*(1-Math.exp(-dt*12));
    twist+=(turn+.58*steer-twist)*(1-Math.exp(-dt*16));
    fabric.x=Math.max(-1,Math.min(1,trailing-sway));
    fabric.y=Math.max(-1,Math.min(1,twist));
    upperPose95(time,speed,turnRate,steer,moving,sway,rise,turn,mode,lateral);

    followHair095(time,turnRate);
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

import{A as Ze,B as Ut,C as de,D as Co,E as Ro,F as Ft,H as Oe,J as jo,N as Mt,O as Te,P as Jt,Q as pe,R as Ge,S as Eo,V as We,X as so,Z as Ie,_ as Ye,aa as Vo,c as No,d as me,da as ne,g as ao,ga as Ae,h as ro,j as Ct,k as $t,l as no,p as ue,q as qe,r as ve,s as Uo,t as Ve,u as Be,y as ge,z as Rt}from"./UHU4GOOS.js";import{a as fa}from"./PIDU6KX7.js";var Ke=.03,da=.058,xe=(t,e,o)=>{let c=Math.min(1,Math.max(0,(o-t)/(e-t)));return c*c*(3-2*c)};function Se(t,e,o,c=1){let a=t<0?-1:1,r=Math.abs(t),n=o>.228?.012*(1-xe(.228,.36,o)):.012+.007*xe(1.135,1.354,e),m=.019*xe(1,1.35,e);return[t-a*(m+(n-m)*c)*Math.min(1,r/.19),e-.01*xe(.05,.215,r)*xe(1.16,1.35,e)*(1-xe(1.42,1.47,e))]}var co=`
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
uniform float actorTwist;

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
    return g*smoothstep(.11,.30,z)*(1.-smoothstep(.580,.825,z));
}

// Sine and cosine-1 of the cuff. It hangs from the shin, with a share of
// the shoe's own roll where the hem rests on the laces and heel.
vec2 cuffTurn(bool right){
    vec3 knee=(right ? actorKneeR : actorKneeL).xyz;
    vec4 shoe=right ? actorRight : actorLeft;
    float shin=atan((knee.z+shoe.x)/(.361+knee.y-shoe.y));
    float a=mix(shin,asin(clamp(shoe.z,-.99,.99)),.88-.50*smoothstep(.12,.62,shoe.z));
    return vec2(sin(a),cos(a)-1.);
}

vec3 turnSection(vec3 q, vec2 g){
    float h=inversesqrt(1.+dot(g,g));
    vec2 axis=g*h;
    float dy=dot(q.xz,axis);
    q.xz+=axis*(q.y-dy/(1.+h));
    q.y=h*q.y-dy;
    return q;
}

// The shoe folds across the ball of the foot, so the toes stay flat on
// the grass as the heel peels away. Returns height, depth and the angle.
vec3 toeBend(vec3 q,float pivot,float sn,float held){
    float fold=held*asin(clamp(sn,0.,.85))*smoothstep(.092,.152,q.z+pivot);
    vec2 d=vec2(q.y-.004,q.z+pivot-.125);
    float c=cos(fold),s=sin(fold);
    return vec3(.004+d.x*c+d.y*s,.125-pivot+d.y*c-d.x*s,fold);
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
    // The trousers are draped cloth and bring their own folds.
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
// Cloth cut from a pattern says itself how much of it is sleeve (0 to .9). The moulded shirt goes by place.
float sleeve95(vec3 p) {
    return (actorPart<.95 ? actorPart/.9 : smoothstep(1.092,1.154,p.y)*smoothstep(.151,.193,abs(p.x)))*(1.-smoothstep(1.247,1.366,p.y));
}
vec3 arm95(vec3 p,vec3 v,bool point){
    bool r=p.x>0.;
    float side=r?1.:-1.;
    vec3 shoulder=vec3(.196*side,1.344,.120),wrist=vec3(.185*side,1.102,.405);
    vec3 elbow=vec3(.262*side,1.135,.228),pivot=vec3(0.,1.455,.103);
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

// Going round a turn the hips face the way he walks and the shoulders stay
// square to the handle. The waist winds up in between, the sleeves do not.
vec2 wound95(vec3 q){
    float h=clamp((q.y-.92)/.38,0.,1.),free=actorPart<1.5?1.-sleeve95(q):1.;
    return actorTwist*free*vec2(1.-h*h*(3.-2.*h),-6.*h*(1.-h)/.38);
}
vec3 windPoint95(vec3 p,vec3 q){
    float a=wound95(q).x,c=cos(a),s=sin(a),z=p.z-.024;
    return vec3(c*p.x+s*z,p.y,c*z-s*p.x+.024);
}
vec3 windNormal95(vec3 n,vec3 q){
    vec2 w=wound95(q);float c=cos(w.x),s=sin(w.x);
    n.y-=w.y*((q.z-.024)*n.x-q.x*n.z);
    return vec3(c*n.x+s*n.z,n.y,c*n.z-s*n.x);
}

vec3 actorPoint(vec3 p) {
    float sway=actorMotion.x;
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
        p+=vec3(.021*sway+.001*hem*wave,-.0015*hem*wave,0.);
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
        if(abs(x)>.09)p=mix(p,arm95(position,position,true),sleeve95(position));
    }
    else if (actorPart<4.5) {
        bool right=actorPart<2.5 ? x>0. : actorPart<3.5;
        vec4 stepState=right ? actorRight : actorLeft;
        float toes=right ? actorSteps.x : actorSteps.y;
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
            // The line of the leg turns the corner at the knee over a hand's width.
            float bent=z-.449,soft=max(0.,.06-abs(bent));soft*=soft/.24;
            float hip=clamp((max(bent,0.)+soft)/.371,0.,1.);
            float ankle=clamp((max(-bent,0.)+soft)/.346,0.,1.);
            hip=mix(hip,smoothstep(.449,.820,z),.18);
            ankle=mix(ankle,1.-smoothstep(.103,.449,z),.18);
            float knee=1.-ankle-hip;
            float freeLeg=1.-smoothstep(.44,.665,z)*(1.-smoothstep(.0,.15,abs(x)));
            vec3 mid=k.xyz;
            mid=mix(.5*(actorKneeR.xyz+actorKneeL.xyz),mid,freeLeg);
            vec3 belt=beltShift(p)+vec3(.021*sway,0.,0.);
            vec3 delta=vec3(reach,lift,-advance);
            float centre=mix(mix(-pivot,right ? -.052 : .138,1.-ankle),.024,hip);
            vec3 q=vec3(x-side*.122,0.,-y-centre);
            p+=knee*mid+hip*belt+ankle*delta;
            p+=freeLeg*(turnSection(q,boneSlope(right,z))-q);
            // Carry the cuff only through part of the shoe's roll so its edge remains loose.
            // A long stride pulls the seat taut between the legs.
            vec2 stride=vec2(.339+actorRight.x-actorLeft.x,.244+actorPivot.x-actorPivot.y);
            p.y+=.012*smoothstep(.17,.34,dot(stride,stride))*(1.-smoothstep(.70,.86,z))*(1.-freeLeg);
            boot=1.-smoothstep(.11,.30,z);
            vec2 cuff=cuffTurn(right);
            sn=cuff.x;cm=cuff.y;
            // Above the ankle the line of the shin already leans; leaning it twice made a hump there.
            float cuffUp=min(z,.103)-.078;
            p.z-=boot*(-sn*cuffUp+cm*(y-pivot));
            p.y+=boot*(sn*(y-pivot)+cm*cuffUp);
        }else{
            vec3 b=toeBend(p,pivot,sn,toes);
            p.yz=b.xy;y=-b.y;z=b.x;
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
            // Only where the legs are side by side. One well ahead of the other hangs free.
            float apart95=mix(actorLeft.x-actorRight.x-.339,actorKneeR.z-actorKneeL.z-.190,smoothstep(.101,.435,height95))*(1.-smoothstep(.560,.786,height95));
            if(give95>0.)p.x+=side*push95*(1.-smoothstep(.514,.638,z))*(1.-smoothstep(.10,.20,abs(apart95)));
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
    if(actorPart<4.5)p=windPoint95(p,position);
    return p;
}

vec3 orientHair095(vec3 dir,float height){return rotated95(dir,neck95(position));}
// End hair orientation
`;function Bo(t,e){return t.customProgramCacheKey=()=>"garden-character-095",t.onBeforeCompile=o=>{if(Object.assign(o.uniforms,e),t.isMeshStandardMaterial){let c=`varying vec4 vCloth; varying vec2 vSurface; varying float vFibre; varying float vComb; varying float vFront085;
`;o.vertexShader=`attribute vec3 strand;
`+c+o.vertexShader.replace("#include <color_vertex>",`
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
      `),o.fragmentShader=`uniform sampler2D actorPigment; uniform sampler2D actorFeatures; uniform vec4 actorGesture; uniform vec2 actorEyes;
`+c+o.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)}o.vertexShader=co+o.vertexShader.replace("#include <begin_vertex>","vec3 transformed = actorPoint(position);").replace("#include <beginnormal_vertex>",`
        #include <beginnormal_vertex>
        if(actorPart>5.5){
          objectNormal=rotated95(objectNormal,neck95(position));
        }else if(actorPart>4.5){
          objectNormal=arm95(position,objectNormal,false);
        }else if(actorPart<1.5){
          vec3 base=objectNormal;
          objectNormal=mix(base,rotated95(base,actorSpine),smoothstep(.912,1.356,position.y));
          if(abs(position.x)>.09)objectNormal=mix(objectNormal,arm95(position,base,false),sleeve95(position));
        }
        if(actorPart<2.5){
          objectNormal.xy-=clothFold(position).yz*objectNormal.z;
        }
        if (actorPart>1.5 && actorPart<4.5) {
          bool right=actorPart<2.5 ? position.x>0. : actorPart<3.5;
          vec4 gait=right ? actorRight : actorLeft;
          if(actorPart<2.5){
            objectNormal=turnSection(objectNormal,boneSlope(right,position.y));
            vec2 cuff=cuffTurn(right)*(1.-smoothstep(.11,.30,position.y));
            objectNormal.yz=objectNormal.yz*(1.+cuff.y)+vec2(-objectNormal.z,objectNormal.y)*cuff.x;
          }else{
            float fold=toeBend(position,right ? .169 : -.170,gait.z,right ? actorSteps.x : actorSteps.y).z;
            objectNormal.yz=cos(fold)*objectNormal.yz+sin(fold)*vec2(objectNormal.z,-objectNormal.y);
            objectNormal.yz=objectNormal.yz*(1.+gait.w)+vec2(-objectNormal.z,objectNormal.y)*gait.z;
          }
          float yaw=(right ? actorPivot.z : actorPivot.w)*(1.-smoothstep(.125,.26,position.y));
          objectNormal.xz=cos(yaw)*objectNormal.xz+sin(yaw)*vec2(objectNormal.z,-objectNormal.x);
        }
        if(actorPart<4.5)objectNormal=windNormal95(objectNormal,position);
      `)},t}function pa(t){let e=new Ut;t.groomLag095={value:e};let o=new Float64Array(8),c=new Float64Array(8),a=-1;return(r,n)=>{let m=r-a,d=a<0||m<0||m>.35;a=r;let h=(x,g,k)=>{if(d)return o[x]=g,c[x]=0,g;let z=Math.exp(-k*m),T=o[x]-g,K=(c[x]+k*T)*m;return o[x]=g+(T+K)*z,c[x]=(c[x]-k*K)*z,o[x]},f=(x,g,k,z)=>{let T=h(x,g,k)-h(x+4,g,36);return Math.min(z,Math.max(-z,T))},l=t.actorBody.value,i=t.actorLook.value;e.set(f(0,.52*l.y,14,.0046),f(1,.48*l.z,17,.0038),f(2,.34*l.w+.0013*l.x,14,.0048),f(3,.25*i.x+.009*Math.max(-2,Math.min(2,n)),13,.041))}}function ma(t){let{sin:e,cos:o,PI:c,min:a,max:r,round:n,sqrt:m}=Math,d=Ft,h=t.attributes,f=h.actorPart.array,l=f.indexOf(7),i=l;for(;f[i]===7;)i++;if(l<0||i===f.length)throw Error("Unexpected head order");let x=f.length-i,g=65536,k=l+x+g,z=s=>s<i-l?l+s:l+s+x,T=new Float32Array(k*3),K=new Int8Array(k*3),Z=new Float32Array(k*3),_=new Int8Array(k*3),P=new Uint8Array(k);T.set(h.position.array),K.set(h.normal.array),Z.set(h.color.array),P.set(f),P.fill(7,f.length);let O=t.index.array,Q=new Uint32Array(O.length+g*3),$=0,et=0;for(let s=0;s<O.length;s+=3)f[O[s]]!==7&&(Q[et++]=O[s],Q[et++]=O[s+1],Q[et++]=O[s+2]);let B=(s,p)=>{let y=z(s-p-1),w=z(s-p),M=z(s-1),D=z(s);Q[et++]=y,Q[et++]=w,Q[et++]=M,Q[et++]=M,Q[et++]=w,Q[et++]=D},J=31271,C=()=>(J=J*16807%2147483647)/2147483647,v=()=>2*C()-1,X=(s,p,y)=>new d(s,p,y),j=s=>a(1,r(0,s)),ot=(s,p,y)=>s+(p-s)*y,at=(s,p,y)=>.991913*s-.0734*p-.103543*y,it=(s,p,y)=>.050867*s+.977329*p-.205525*y,ft=(s,p,y)=>.116281*s+.198596*p+.973159*y,wt=(s,p,{x:y,y:w,z:M})=>{s[p]=n(127*at(y,w,M)),s[p+1]=n(127*it(y,w,M)),s[p+2]=n(127*ft(y,w,M))},vt=(s,p,y,w,M,D)=>{let S=3*z($++);T[S]=.001*at(s.x,s.y,s.z),T[S+1]=1.546+.001*it(s.x,s.y,s.z),T[S+2]=.112+.001*ft(s.x,s.y,s.z),wt(K,S,p),wt(_,S,y),Z[S]=w,Z[S+1]=M*.69,Z[S+2]=D},ct=[[[12,168,-23],[16,168,-13],[22,168,10],[28,158,34],[32,151,53],[32,143,62]],[[7,192,-40],[22,191,-29],[33,191,2],[37,190,32],[39,186,54],[42,177,74]],[[4,174,-94],[41,176,-84],[65,171,-39],[70,164,9],[65,161,42],[57,158,77]],[[1,135,-131],[57,135,-120],[88,132,-69],[91,130,-9],[82,134,34],[67,132,71]],[[0,86,-153],[64,87,-139],[100,85,-81],[100,85,-7],[92,89,29],[77,92,65]],[[0,39,-160],[67,39,-143],[108,38,-87],[110,40,-9],[102,44,29],[83,52,59]],[[0,-9,-162],[69,-9,-148],[111,-8,-89],[114,-5,-12],[107,0,21],[89,13,52]],[[0,-55,-157],[70,-55,-145],[110,-52,-94],[113,-48,-21],[106,-43,15],[92,-21,40]],[[0,-95,-148],[68,-94,-139],[104,-90,-94],[106,-85,-32],[100,-79,0],[92,-51,24]],[[0,-120,-137],[62,-119,-129],[98,-115,-95],[99,-111,-47],[93,-104,-15],[87,-76,9]],[[0,-135,-123],[55,-134,-117],[90,-131,-93],[94,-126,-59],[92,-116,-30],[86,-89,1]]],ut=[0,.23,.48,.72,.88,1],I=(s,p,y)=>{let w=s.length-1,M=r(p-1,0),D=a(p+1,w),S=a(p+2,w),F=s[M],E=s[p],tt=s[D],rt=s[S],R=W=>E[W]+.5*y*(tt[W]-F[W]+y*(2*F[W]-5*E[W]+4*tt[W]-rt[W]+y*(3*(E[W]-tt[W])+rt[W]-F[W])));return X(R("x"),R("y"),R("z"))};function st(s){let p=Math.abs(s),y=s>0?1:-1,w=0;for(;w<ut.length-2&&p>ut[w+1];)w++;let M=(p-ut[w])/(ut[w+1]-ut[w]),D=V(p/.69);return ct.map((S,F)=>{let E=S[w],tt=S[w+1],rt=ot(E[0],tt[0],M),R=ot(E[1],tt[1],M),W=ot(E[2],tt[2],M);if(F===0)return X(rt,R,W);if(rt=rt*y+(F===1?7*(1-D):F===2?4*(1-D):0),F===1){let nt=V(p/.93);rt=y>0?7+35*nt:7-20*nt,R+=1*D}return y<0?(F===1&&(R+=2*D),F===2&&(rt+=3*D,R+=9*D),F===3&&(R+=3*D,rt-=4*D),rt-=4*D*V((F-3)/2)):(F===1&&(R-=11*D,rt-=5*D,W-=5*D),F===2&&(R-=9*D,rt-=5*D,W-=3*D)),F<3&&p<.35&&(R+=3*(1-p/.35)),F===3&&p>.8&&(W-=(y>0?5:1)*V((p-.8)/.2)),F>2&&(W*=.935,rt*=1-.054*V((F-2)/2)),X(rt,R,W)})}function Y(s,p,y,w,M,D){let S=st(s),F=Math.sign(s);return E=>{let tt=a(9.999999,10*E),rt=tt|0,R=I(S,rt,tt-rt),W=R.x,nt=r(R.y-95,0)*1.14,ht=R.z+26,gt=W*W+ht*ht,mt=p+y*(.83*E+.17*E*E)+.53*e(E*8.3+p),zt=w*V(E/.17)*(.28+.78*V((E-.093)/.49)),kt=V((E-.72)/.28),xt=V((E-.85)/.15),bt=zt*(e(mt)+.28*e(1.71*mt+.83))/m(gt+1e-4),qt=(D*V(E/.23)+zt*(.89*o(mt)+.24*e(.41*mt))-(11+7*o(p))*xt)/m(gt+nt*nt);R.x+=W*qt-ht*bt,R.y+=nt*qt,R.z+=ht*qt+W*bt,R.y+=3*e(p+7*E)*V(E/.12)*(1-V((E-.18)/.22)),R.y+=M*V((E-.4)/.51)+zt*(.095+.76*kt)*o(mt+.42)+xt*(20+9*e(p)),R.x+=xt*10*e(p+.17),R.z+=xt*4*o(p+1.2);let St=1-V((Math.abs(s)-.33)/.43),yt=V((E-.41)/.46)*St;if(R.y-=(19+4.3*e(p))*yt,R.z-=yt*(4+3*o(mt)),R.x+=yt*(3.8*e(mt*1.66+p)),E>.63){let Wt=-81-.45*(Math.abs(R.x)-65)-.014*R.z*R.z-7*St,Ht=R.y-Wt;R.y+=.5*(m(Ht*Ht+121)-Ht)*V((E-.63)/.22)}R.x+=F*kt*zt*.29*e(mt);let At=V((Math.abs(s)-.79)/.18)*V((R.y-20)/62)*V((182-R.y)/49);R.x+=F*At*(F>0?5.5:3.2),R.z-=At*(F>0?6.5:5);let Dt=V((Math.abs(s)-.7)/.27)*V((R.y+18)/35)*V((105-R.y)/45);return R.x+=F*Dt*(F>0?4:2.5),R}}function lt(s,p,y,w,M,D,S,F,E=0){let tt=xt=>{let bt=xt/p;return p>35?bt+.142*bt*(1-bt):bt},rt=new Array(p+1);for(let xt=0;xt<=p;xt++)rt[xt]=s(tt(xt));let R=X(0,0,0),W=X(0,0,0),nt=X(0,0,0),ht=X(0,0,0),gt=X(0,0,0),mt=X(0,0,0),zt=X(0,0,0),kt=-1;for(let xt=0;xt<=p;xt++){let bt=tt(xt),qt=rt[xt],St=rt[r(0,xt-1)],yt=rt[a(xt+1,p)];if(xt%2&&xt>1&&xt<p-1&&p>=16){let Xt=St.x+yt.x-2*qt.x,Nt=St.y+yt.y-2*qt.y,jt=St.z+yt.z-2*qt.z,Xe=S===.95&&qt.z>39&&qt.y<160?y<.5?1.47:.62:y<.55?4.3:2.25;if(Xt*Xt+Nt*Nt+jt*jt<Xe)continue}R.subVectors(yt,St).normalize(),nt.set(qt.x,r(0,qt.y-80)*1.26,qt.z+28).normalize(),W.crossVectors(R,nt).normalize(),xt&&(W.dot(ht)<0&&W.negate(),W.lerp(ht,xt-kt===1?.71:.5).addScaledVector(R,-W.dot(R)).normalize()),ht.copy(W),kt=xt,nt.crossVectors(W,R).normalize();let At=E+.22*e(12*bt+M),Dt=o(At),Wt=e(At);zt.copy(W),W.multiplyScalar(Dt).addScaledVector(nt,-Wt),nt.multiplyScalar(Dt).addScaledVector(zt,Wt);let Ht=S<0,Zt=y*(Ht?.02+.98*V((bt-.1)/.54):.035+.965*V(bt/.16))*(1-.93*V((bt-.69)/.31)),te=w*(e(M+12*bt)+.38*e(M*1.82+27*bt))*V(bt/.29);for(let Xt=0;Xt<F;Xt++){let Nt=Xt/(F-1),jt=2*Nt-1;gt.copy(qt).addScaledVector(W,Zt*jt+te).addScaledVector(nt,Zt*(1-jt*jt)*.38),mt.copy(nt).addScaledVector(W,.73*jt).normalize(),vt(gt,mt,R,Nt,D,Ht?.097*V((bt-.07)/.49):S),xt&&Xt&&B($-1,F)}}}let dt=36,L=14;for(let s=0;s<=dt;s++){let p=(s/dt*2-1)*.985,y=Y(p,p*7,18,1.5,0,-11);for(let w=0;w<=L;w++){let M=.02+(.58+.16*(1-V((Math.abs(p)-.25)/.31)))*w/L,D=y(M),S=X(D.x,r(0,D.y-85),D.z+20).normalize(),F=y(M+.002).sub(y(M-.002)).normalize(),E=V((M-.55)/.2),tt=V((Math.abs(p)-.47)/.2)*(1-V((Math.abs(p)-.77)/.15));D.addScaledVector(S,tt*5*V((M-.33)/.13)-9*E),D.x*=1-.25*E,vt(D,S,F,s%2,.56+.06*e(35*p+12*M),.14+.09*E),s&&w&&B($-1,L+1)}}let u=42;for(let s=0;s<u;s++){let p=(s+.5)*2/u-1,y=v()*c,w=v()*14+11*V((Math.abs(p)-.64)/.24),M=(C()<.43?-1:1)*(17+7*C()),D=10+6*C();lt(Y(p,y,M,D*.63,w,-9),36,13,0,y,.6+.22*C(),.27,3);for(let S=0;S<2;S++){let F=p+.021*(S-.5);lt(Y(F,y+.35*v(),M,D,w+6*v(),1+4*v()),56,3.55+2.48*C(),1.5,y,.68+.56*C(),.74,2,.48*v())}for(let S=0;S<6;S++){let F=p+.025*v(),E=S>=3;lt(Y(F,y+.39*v(),M+v()*1.25,D+v()*3,w+v()*8,8+4.35*v()),E&&Math.abs(p)<.84?48:52,E?.14+C()*.28:.51+1.28*C(),2,y,.68+.65*C(),E?1:.87,2,.39*v())}}let U=(s,p,y,w,M)=>{let D=s.map(([S,F,E],tt)=>{let rt=X(S,F,E);if(tt===0||tt===s.length-1)return rt;let R=F>139?.087:.151;return rt.multiplyScalar(1-2*R).addScaledVector(X(...s[tt-1]),R).addScaledVector(X(...s[tt+1]),R)});lt(S=>{let F=a(.999999,S)*(D.length-1);return I(D,F|0,F%1)},y,p,.21,2,w,.95,2,M)},q=[[[35,139,54],[34,151,73],[17,161,78],[-2,166,78],[-20,164,79],[-40,157,75],[-54,142,68],[-62,131,66],[-69,123,57],[-78,97,41]],[[35,142,52],[44,151,67],[53,150,66],[60,144,66],[65,134,65],[69,120,61],[71,100,63],[77,80,57],[86,70,41]],[[24,151,61],[14,171,74],[-4,177,79],[-15,174,81],[-21,165,81],[-37,161,81],[-53,151,75],[-63,136,68],[-68,110,60],[-79,98,49]],[[34,149,59],[37,162,61],[49,159,66],[58,147,72],[64,131,72],[66,111,63],[73,97,62],[82,80,50],[90,65,43]],[[29,151,56],[15,172,76],[7,177,76],[1,178,79],[-5,172,83],[-12,168,80],[-28,165,81],[-44,162,78],[-60,148,67],[-62,137,59]],[[-32,153,55],[-52,166,69],[-63,154,72],[-59,143,75],[-54,134,85],[-52,120,91],[-57,112,90],[-70,104,85],[-78,92,85],[-76,80,71],[-76,71,56]],[[-45,144,57],[-65,148,69],[-72,127,66],[-66,120,81],[-68,112,89],[-82,110,88],[-93,101,88],[-89,88,86],[-84,84,77],[-81,72,62],[-81,57,54]],[[62,120,46],[66,114,65],[66,103,76],[69,92,78],[74,81,79],[77,68,82],[76,59,85],[79,50,87],[85,42,77],[92,26,62],[98,15,46]],[[-67,113,46],[-78,98,60],[-79,86,80],[-75,73,79],[-78,62,78],[-88,56,83],[-96,44,87],[-92,29,76],[-82,24,74],[-79,14,73],[-84,6,61],[-95,-3,52]]];for(let[s,p]of q.entries()){let y=s<5;for(let w=0;w<(y?18:12);w++){let M=v()*(y?8:5),D=C()*6,S=s===1||s===3?2-w*.41:3.4-w*.6,F=w<4?y?S:1.18-w*.23:.12+C()*.4;U(p.map(([E,tt,rt],R)=>[E+.66*M+1.6*e(R*1.1+D),tt+.52*M+2.3*e(R*1.5+D),rt+.48*M+3.7*o(R*1.5+D)+1.45*v()]),F,32,.68+.46*C(),.5*v())}}for(let s=0;s<30;s++){let p=q[s%9],y=C()*6.28,w=v()*5.5;U(p.map(([M,D,S],F)=>{let E=F/(p.length-1),tt=V(E/.28)*(1-V((E-.51)/.32));return[M+w+tt*6*e(F*2+y),D+tt*(4*o(F*1.86+y)+4)+w,S+(4+6*e(F+y))*tt]}),.11+.21*C(),36,.85+.35*C(),v()*.91)}for(let s=0;s<45;s++){let p=.34+.65*C(),y=s%2===0?1:-1,w=C()*6.28,M=Y(y*p,w,18+5*C(),14+4*C(),v()*13,10),D=C()*.67,S=a(.32+C()*.2,1-D);lt(E=>{let tt=M(D+E*S),rt=(-19+27*V(E/.42))*(1-V((E-.77)/.23));tt.x+=y*(rt+6*e(9*E+w)),tt.z+=8*o(12*E+w);let R=V((12-tt.y)/49);return tt.z-=R*.93*r(0,tt.z+5),tt.x-=R*y*.52*r(0,Math.abs(tt.x)-113),tt},30,.13+.3*C(),.32,w,.74+.43*C(),1,2,v())}for(let s=0;s<169;s++){let p=70*(s/168*2-1),y=Math.abs(p),w=p<0?-1:1,M=158-.0058*p*p-24*V((y-40)/25)-40*V((y-60)/15)-3*V((-p-5)/35),D=75.3-.005*p*p+3*V((y-40)/12)-22*V((y-54)/11)+(1-w)*1.25*V(y/32),S=C()*6.28,F=s%4===0?1.4+C():.13+.61*C(),E=p<30?-1:1,tt=V((y-39)/25),rt=20+9*C(),R=v()*2.3+1.25*e(.198*p+.51)+.71*o(.393*p);lt(W=>{let nt=e(W*c),ht=nt*(1.1*e(W*8+S)+.56*o(13*W+S));return X(p+E*(rt*W*(1.35-.64*W)+3*tt*nt)+ht,M+R-3.6+rt*W*(.64-.44*tt)+4*nt+ht,D-1+nt*(3.4+2.8*tt)+1.35*e(W*6+S)-W*W*(11-5*tt))},11,F,.53,S,.65+.34*C(),-.1,2,.42*v())}for(let s=0;s<32;s++){let p=9+25*C(),y=C()*6.28,w=p+4*v(),M=166+6.4*C();U([[p,145,61],[p+3,155,71],[w,164,69],[w-3,M+3,59],[w-4,180+3*e(y),44],[w+1,181+6*o(y),30],[w,174,16]],s<13?2.6:.36+C()*.48,25,.64+.26*C(),.5*v())}for(let s of[[[-43,139,54],[-53,138,70],[-54,127,77],[-53,116,85],[-65,108,88],[-78,103,85],[-87,97,76],[-88,81,74],[-84,69,76],[-78,64,72],[-78,54,63]],[[-61,107,48],[-69,103,64],[-73,90,76],[-71,82,78],[-77,74,81],[-91,72,79],[-96,65,68],[-94,54,61],[-89,45,55]],[[43,136,55],[55,138,68],[58,130,68],[62,115,70],[66,105,71],[66,94,74],[73,80,74],[79,72,73],[81,57,61],[89,49,44],[91,35,33]],[[67,92,29],[72,84,49],[73,73,68],[75,63,72],[73,52,74],[77,42,71],[85,35,70],[89,22,66],[84,11,61],[83,-1,59],[88,-8,51],[94,-10,42]]])for(let p=0;p<8;p++){let y=v()*4.4,w=C()*6.28;U(s.map(([M,D,S],F)=>[M+.7*y+2.1*e(F*.91+w),D+.5*y+1.7*o(F*1.41+w),S+.75*y+3.1*e(F*1.31+w)]),p<3?1.24:.18+C()*.46,32,.89+.28*C(),.69*v())}let N=[[32,147,58],[25,158,75],[19,173,76],[8,181,78],[-3,179,85],[-7,172,86],[-15,166,81],[-28,165,80],[-45,159,76],[-55,151,72],[-60,138,65]];for(let s=0;s<21;s++){let p=C()*6.28,y=v()*5;U(N.map(([w,M,D],S)=>{let F=e(c*S/(N.length-1));return[w+y+1.1*o(1.4*S+p),M+F*(y*.71+2.2*e(S*1.16+p)),D+y*.5+2.6*F*o(S*1.41+p)]}),s<4?1.75:.18+C()*.36,39,.91+C()*.26,.62*v())}[[[-34,144,60],[-29,155,73],[-18,155,85],[-7,158,89],[-3,165,91],[-1,174,92],[5,181,88],[14,182,82],[24,176,78],[34,159,67],[43,150,57]],[[-46,144,59],[-40,151,76],[-29,164,86],[-22,170,92],[-15,167,92],[-8,168,89],[-5,177,86],[4,182,78],[18,180,69],[24,153,57]],[[-88,83,53],[-86,101,68],[-77,107,80],[-68,104,89],[-57,105,86],[-54,111,83],[-58,120,79],[-70,124,75],[-89,118,79],[-86,101,85],[-81,89,62]],[[-70,93,47],[-76,99,60],[-73,116,75],[-62,130,81],[-63,143,79],[-57,162,75],[-46,177,70],[-36,178,66],[-16,172,54],[-7,168,40]],[[32,143,57],[41,150,73],[52,151,77],[60,142,76],[65,126,71],[66,113,71],[69,99,78],[80,91,68],[87,81,51]],[[56,111,38],[68,103,60],[71,91,74],[70,73,81],[73,61,79],[82,55,78],[88,46,71],[87,35,68],[80,24,62],[75,12,57],[78,4,47],[91,-1,28]],[[-64,67,46],[-74,68,79],[-93,77,76],[-102,69,71],[-103,55,65],[-94,47,71],[-81,48,75],[-79,56,77],[-96,64,77],[-102,47,67],[-89,29,53]],[[67,44,20],[76,37,42],[80,28,60],[89,18,66],[99,7,66],[101,-3,60],[96,-9,51],[91,-9,41],[91,-5,33],[99,-7,24],[108,-21,16],[106,-34,6]],[[-67,32,15],[-71,24,51],[-79,20,64],[-91,13,73],[-101,2,67],[-101,-11,54],[-95,-17,51],[-90,-14,50],[-91,-1,61],[-109,-8,67],[-113,-19,60],[-111,-30,46]]].forEach((s,p)=>{for(let y=0;y<(p<2?14:8);y++){let w=v()*(p<2?4.2:3.1),M=C()*6.28,D=y>4?1.7:1;U(s.map(([S,F,E],tt)=>{let rt=tt/(s.length-1),R=e(rt*c)*D;return[S+w+R*1.6*o(.93*tt+M),F+w*.6+R*2.1*e(1.21*tt+M),E+w*.83+R*3.3*o(tt+M)-V((-F-13)/48)*r(0,E-11)*.72]}),y<3?p<2?1.54:.64:.1+.3*C(),43,.67+.5*C(),.85*v())}});let A=[[65,117,27],[67,103,47],[73,92,57],[79,85,64],[83,75,64],[80,64,61],[78,52,51],[83,41,43],[94,31,42],[102,23,49],[104,12,51],[99,0,43],[95,-6,32],[101,-4,19],[108,-16,12],[105,-25,-4]];for(let s=0;s<17;s++){let p=v()*5.6,y=C()*6.28;U(A.map(([w,M,D],S)=>[w+p+2.6*e(S*.86+y),M+p*.54+3.6*e(S*.96+y),D+.94*p+2.8*o(S*1.27+y)]),s<4?3.1-s*.45:s<9?1.05:.15+.26*C(),46,.73+C()*.48,.8*v())}if($>g||et>Q.length)throw Error("Unexpected hair density");let G=l+$+x,b=(s,p,y,w=!1)=>t.setAttribute(s,new Mt(p.subarray(0,G*y),y,w));b("position",T,3),b("normal",K,3,!0),b("color",Z,3),b("strand",_,3,!0),b("actorPart",P,1),t.setIndex(new Mt(Q.subarray(0,et),1))}function ua(t,e,o,c){let a=(n,m)=>Math.exp(-(n*n+m*m));function r(n,m,d,h){let f=Math.abs(n);if(f>79||m<17||d<-99||d>104)return 0;let l=0;if(d>=42&&f<62){let i=f-(n<0?33.1:30.9),x=d-73.7,g=(n<0?92.45:93.27)-.024*i*i-.027*x*x,k=V((m-75)/10)*V((21-Math.abs(i))/7)*V((11-Math.abs(x))/6),z=1.19+.24*Math.tanh(x*.56),T=g+(h?.5*a(i/7,x/6):z);l+=.73*k*Math.tanh((T-m)/1.9)*1.9,h||(l+=.84*a((i-3)/14,(x+8)/3.8)-.57*a((i-3)/17,(x+13)/3),l+=.77*a((i-1)/17,(x-19)/7.5))}if(!h&&d<82){let i=a((n-2.2)/9.8,(d-41.6)/10.4),x=a((f-13.9)/5.5,(d-38.1)/6.8),g=a((f-11.4)/4.6,(d-33.2)/3.6),k=a((n-.9)/8.4,(d-64)/14),z=a((f-17.1-.182*(37-d))/4.9,(d-25)/18),T=a((f-4.7)/3.45,(d-21)/6.8),K=a((f-7.9)/10.6,(d-10.1)/3.9),Z=a(n/16.7,(d-1.3)/4),_=a(n/20.2,(d-5.1-.001*n*n+.45*Math.sign(n))/1.95),P=a((f-27)/6.3,(d-6)/5.6),O=a((f-41)/16.2,(d-46)/18),Q=a((f-50)/19,(d-7)/21);l+=V((m-58)/25)*(-1.24*i+.97*x-1.77*g+.85*k-.68*z+.67*T+1.57*K+2.37*Z-.78*_-1.11*P+.95*O-1.78*Q),l+=-2*a(n/21,(d+29)/11)-2.38*a(n/32,(d+56)/15)*a((m-61)/21,0),l+=1.18*a((f-51)/12,(d+15)/11)*V((m-34)/18)}return l*V((m-19)/31)*V((79-f)/12)*V((104-d)/8)}for(let n=e.indexOf(6);n>=0&&n<e.length;n++){if(e[n]!==6)continue;let m=n*3,d=t[m]*1e3,h=112-t[m+2]*1e3,f=t[m+1]*1e3-1546,l=.991913*d-.116281*h+.050867*f,i=-.103543*d-.973159*h-.205525*f,x=-.0734*d-.198596*h+.977329*f,g=a((Math.abs(l)-56)/18,(x+18.7)/16.5)*V((i-4)/37),k=(l<0?-1.42:2.27)*g,z=-1.72*g;t[m]+=(.991913*k-.0734*z)*.001,t[m+1]+=(.050867*k+.977329*z)*.001,t[m+2]+=(.116281*k+.198596*z)*.001;let T=c[m+2]>.99,K=r(l,i,x,T);if(Math.abs(K)<5e-4)continue;let Z=-l/(872-i),_=(73-x)/(872-i);t[m]+=K*(.991913*Z-.103543-.0734*_)*.001,t[m+1]+=K*(.050867*Z-.205525+.977329*_)*.001,t[m+2]+=K*(.116281*Z+.973159+.198596*_)*.001;let P=r(l+.5,i,x,T)-r(l-.5,i,x,T),O=r(l,i+.5,x,T)-r(l,i-.5,x,T),Q=r(l,i,x+.5,T)-r(l,i,x-.5,T),$=o[m],et=-o[m+2],B=o[m+1],J=.991913*$-.116281*et+.050867*B,C=-.103543*$-.973159*et-.205525*B,v=-.0734*$-.198596*et+.977329*B,X=(J*Z+C+v*_)/Math.max(.14,1+P*Z+O+Q*_),j=J-X*P,ot=C-X*(O+K/(872-i)),at=v-X*Q,it=127/Math.max(.001,Math.hypot(j,ot,at));o[m]=Math.round(it*(.991913*j-.103543*ot-.0734*at)),o[m+1]=Math.round(it*(.050867*j-.205525*ot+.977329*at)),o[m+2]=Math.round(it*(.116281*j+.973159*ot+.198596*at))}}function va(){let c=new Uint8Array(1114112).fill(184),a=267510311;function r(){return a=Math.imul(a,1664525)+1013904223>>>0,a*23283064365386963e-26}let n=()=>r()+r()-1;function m(h,f,l,i,x,g,k){h=(h-181)*2,f=(f-352)*2,l*=2,i*=2;let z=Math.max(2,Math.ceil(Math.max(Math.abs(l),Math.abs(i))*1.12)),T=-i*k,K=l*k,Z=g*.99*Math.min(1,Math.sqrt(l*l+i*i)/z);for(let _=0;_<=z;_++){let P=_/z,O=P*(1-P),Q=h+P*l+O*T-.5,$=f+P*i+O*K-.5,et=x*(.95+.18*O-P*P*.54),B=Z*(.86+.6*O-.29*P*P)*Math.min(1,et+.29),J=Math.min(1.64,et+.53),C=1/(J*J),v=Math.max(0,Math.ceil(Q-J)),X=Math.min(1023,Q+J),j=Math.max(0,Math.ceil($-J)),ot=Math.min(1087,$+J);for(let at=j;at<=ot;at++)for(let it=v;it<=X;it++){let ft=1-((it-Q)*(it-Q)+(at-$)*(at-$))*C;if(ft<=0)continue;let wt=at*1024+it,vt=c[wt],ct=B*ft;c[wt]=ct>0?vt-(vt-19)*ct+.5:vt-(255-vt)*ct+.5}}}for(let h of[-1,1]){for(let f=0;f<560;f++){let l=r(),i=(h>0?20:33)+l*(h>0?113:101),x=435+h*i,g=(h>0?505:509)+(h>0?.0068:.0063)*(i-57)*(i-57),k=1-V((l-.39)/.67),z=V(l/.25),T=n(),K=(1-z)*-1.4+z*(.013*(i-56)-.22-T*.58)+.3*n(),Z=(5+13*r())*(.75+k*.29),_=h*Z*Math.cos(K),P=Z*Math.sin(K),O=g+T*(7+8*k)+n()*1.6,Q=(r()>.23?1:-1)*(.23+r()*.52)*(.43+.57*k)*(.61+.39*z);m(x-.45*_,O-.5*P,_,P,.52+.82*r(),Q,-h*(.21+r()*.73))}for(let f=0;f<15300;f++){let l=r()*235,i=634+264*r(),x=435+h*l,g=912-.0047*l*l+Math.max(0,l-124)*.92,k=785-.0043*l*l-.19*l+Math.max(0,l-143)*1.26,z=V((i-k+49*n())/45)*V((g+25-i)/18),T=V((42-l)/26)*V((i-757)/15)*V((824-i-.84*l)/21),K=V((l-154)/24)*V((i-627)/48)*V((806-i)/57);if(r()>Math.max(T*.81,z*(.58+.28*V((i-k)/64)),K*.56))continue;let Z=V((i-k+12)/60),_=(2.3+6.9*r())*(.81+.32*Z),P=(.8*n()+.12*Math.sin(i*.067+l*.038)-.11)*_,O=r()>.18?.3+.55*r():-.45-r()*.32;m(x,i,P*h,_,.5+r()*.74,O*(.68+.33*Z),n()*.86)}for(let f=0;f<1160;f++){let l=r()*94,i=673+76*r(),x=671+.36*l+4*n(),g=708+.0034*l*l+4*n(),k=V((i-x)/7)*V((g+12*V((l-55)/33)-i)/8);if(!k)continue;let z=.16+.6*Math.sin(l*.035)+n()*.77,T=2+5.2*r(),K=h*Math.sin(z)*T,Z=Math.cos(z)*T;m(434+h*l,i,K,Z,.47+.6*r(),k*(r()>.32?.29+.48*r():-.56),h*n()*.85)}for(let f=0;f<105;f++){let l=64*r(),i=731+n()*17,x=2+7*r(),g=V((64-l)/29)*V((749-i)/9);m(435+h*l,i,h*(l*.026+n())*.42*x,x,.46+r()*.61,g*(r()>.38?.27:-.39),h*n()*.8)}}for(let h=0;h<2;h++)for(let f=0;f<2032;f++){let l=r(),i=r(),x=188+248*h+l*232,g=357+i*91,k=.26*Math.sin(6.36*i+2.32*l)+.14*Math.sin(10.2*l+.82*i),z=2+5.8*r()*(1.15-.32*l),T=r()>.19?.27+.47*r():-.38-.36*r(),K=.21+.29*r();m(x,g,z,(k+.44*n())*z,K,T,.61*n()+.23*Math.sin(l*8.31)),r()<.16&&m(x,g,.22,.18,K+.13,.48*r(),0)}let d=new ne(c,1024,1088,ve);return d.magFilter=Ct,d.minFilter=$t,d.generateMipmaps=!0,d.needsUpdate=!0,d}function ga(t,e,o,c){let a=o.indexOf(6);if(a<0)return;let r=a;for(;o[r]===6;)r++;let n=new Int32Array(r-a);for(let h=0;h<c.length;h+=3){let f=c[h];if(f<a||f>=r)continue;let l=Math.min(f,c[h+1],c[h+2])-a;n[l]=Math.max(n[l],f,c[h+1],c[h+2])}let m=a;for(let h=a;h<=m;h++)m=Math.max(m,n[h-a]);let d=h=>Math.exp(-h*h);for(let h=a;h<o.length;h++){if(o[h]!==6)continue;let f=h*3,l=t[f]*1e3,i=112-t[f+2]*1e3,x=t[f+1]*1e3-1546,g=.991913*l-.116281*i+.050867*x,k=.103543*l+.973159*i+.205525*x-112,z=-.0734*l-.198596*i+.977329*x+1546,T=Math.abs(g),K=Math.tanh(g/5),Z=V((-k-141)/45),_=V((-k-112)/58)*V((z-1463)/37),P=Z*d(((T-32)/22)**2),O=Z*d((z-1552)/11),Q=Z*d((z-1585)/14)*d(g/19),$=Z*d((z-1551)/13)*d((T-24)/12),et=K*(_*(3*d((T-58)/24)*d((z-1566)/47)-4.5*d((T-35)/17)*d((z-1515)/21))+2.5*$+1.12*Q*Math.tanh(T/9)+.78*P*Math.tanh((T-31)/11)*d((z-1619)/10))+K*(_*(-3.65*d((T-60)/20)*d((z-1566)/47)+1.45*d((T-22)/13)*d((z-1504)/18))+Z*(1.18*d((T-15)/7)*d((z-1583)/7)-.83*d((T-8)/6)*d((z-1604)/15))-.94*O*d((T-27)/10)),B=Q*(1.65*d(g/8)-1.1*d((T-14)/6))-1.3*$+Z*(2.55*d((T-45)/18)*d((z-1569)/28)-1.42*d((T-19)/16)*d((z-1518)/19)-1.45*d(g/9)*d((z-1607)/15)-.8*d((T-13)/6)*d((z-1583)/7))-P*(.79*d((z-1629)/4.8)+.52*d((z-1611)/6))-O*1.16*d((z-1549)/6)*d(g/20),J=Q*1.7+(2.4-.26*K)*$+P*(-.76*Math.tanh((z-1619)/3)*d((z-1619)/8)-.94*d((T-47)/8)*d((z-1619)/7))+_*V((1540-z)/36)*d(T/42)*3.2+_*V((1610-z)/55)*(3*d(T/58)+.8*d((z-1496)/14))+.83*Z*d(g/18)*d((z-1587)/13)+P*(1.74*d((T-31)/10)*d((z-1623)/5)-1.28*d((T-46)/7)*d((z-1619)/7)+(2.05*d((T-23)/14)-2.1*d((T-49)/12))*d((z-1640)/9))+O*(1.22*Math.tanh((z-1552)/4)*d(g/20)-(1.6+.34*K)*d((T-27)/10));if(t[f]+=(.991913*et+.103543*B-.0734*J)*.001,t[f+1]+=(.050867*et+.205525*B+.977329*J)*.001,t[f+2]-=(-.116281*et+.973159*B-.198596*J)*.001,h>m&&h<r)e[f]=g-31.3*K,e[f+1]=z-1619.22+1.06*K,e[f+2]=1;else if(h>=r)e[f+2]=-1;else if(h<=m){let v=V((-k-103)/52)*V((z-1472)/30)*(.46+.33*d((z-1641)/13)+.26*d((z-1556)/24)),X=1-.19*P*d((z-1620)/11)+.07*d((T-41)/22)*d((z-1598)/16);e[f]+=(.398*X-e[f])*v,e[f+1]+=(.146*X-e[f+1])*v,e[f+2]+=(.086*X-e[f+2])*v}}}function xa(t,e,o,c){function a(r,n,m){let d=Math.abs(r);if(m>=58||m<=-97||d>=73||n<=17)return 0;let h=Z=>Math.exp(-Z*Z),f=V((-9-m)/11),l=V((d-35)/12),i=1-(1-f)*(1-l)*(1-V((m-23)/10));if(!i)return 0;let x=h((d-48)/17)*(1.3*h((m-41)/16)-1.3*h((m-8)/23)),g=.95*h((d-51)/15)*h((m+22)/15),k=h(r/25)*(1.32*h((m+31)/10)-.92*h((m+17)/7.5)),z=-2.18*h(r/39)*h((m+62)/18)*h((n-55)/24),T=h((m-39)/12)*(.93*h((r-2.4)/8.5)-.76*h((d-13)/6));return V((73-d)/13)*V((58-m)/12)*V((m+97)/16)*V((n-17)/21)*i*(z+V((n-47)/32)*(x+g+k+T))}for(let r=e.indexOf(6);r>=0&&r<e.length;r++){if(e[r]!==6||c[3*r+2]===1)continue;let n=3*r,m=t[n]*1e3,d=112-t[n+2]*1e3,h=t[n+1]*1e3-1546,f=.991913*m-.116281*d+.050867*h,l=-.103543*m-.973159*d-.205525*h,i=-.0734*m-.198596*d+.977329*h,x=a(f,l,i);if(x===0)continue;let g=-f/(872-l),k=(73-i)/(872-l);t[n]+=x*(.991913*g-.103543-.0734*k)*.001,t[n+1]+=x*(.050867*g-.205525+.977329*k)*.001,t[n+2]+=x*(.116281*g+.973159+.198596*k)*.001;let z=a(f+.5,l,i)-a(f-.5,l,i),T=a(f,l,i+.5)-a(f,l,i-.5),K=a(f,l+.5,i)-a(f,l-.5,i),Z=o[n],_=-o[n+2],P=o[n+1],O=.991913*Z-.116281*_+.050867*P,Q=-.103543*Z-.973159*_-.205525*P,$=-.0734*Z-.198596*_+.977329*P,et=(O*g+Q+$*k)/(1+z*g+K+T*k),B=O-et*z,J=Q-et*(K+x/(872-l)),C=$-et*T,v=127/Math.max(.001,Math.hypot(B,J,C));o[n]=Math.round(v*(.991913*B-.103543*J-.0734*C)),o[n+1]=Math.round(v*(.050867*B-.205525*J+.977329*C)),o[n+2]=Math.round(v*(.116281*B+.973159*J+.198596*C))}}function wa(t,e){let o=(c,a,r,n)=>Math.exp(-c*c/(r*r)-a*a/(n*n));for(let c=e.indexOf(6);c>=0&&e[c]===6;c++){let a=3*c,r=t[a]*1e3,n=112-t[a+2]*1e3,m=t[a+1]*1e3-1546,d=.991913*r-.116281*n+.050867*m,h=-.103543*r-.973159*n-.205525*m,f=-.0734*r-.198596*n+.977329*m,l=1840/(872-h),i=d*l,x=(73-f)*l,g=V((h-26)/48),k=Math.sign(i),z=Math.abs(i),T=o(z-76,x,49,29),K=(7.6*o(i+7,x-84,38,40)+(-2.5+3.4*k)*T+1.2*o(i,x-158,68,27))*g+V((h+6)/64)*(k*10.2+2.4)*o(z-121,x-219,52,51)+(k*5-1.8)*o(z-80,x-259,43,38)*g,Z=((-3.3-1.75*k)*T+2.4*o(z-111,x-12,13,12)-2.2*o(z-74,x+55,40,18)+1.6*o(i,x-92,40,35)-2*o(i,x-164,46,13))*g+4.5*o(i,x-290,65,25)*V((h-23)/43),_=V((Math.abs(d)-77)/10)*V((31-h)/17)*V((x-2)/21)*V((163-x)/23),P=(K+8.3*_)/l,O=(-Z-17.5*_)/l;t[a]+=(.991913*P-.0734*O)*.001,t[a+1]+=(.050867*P+.977329*O)*.001,t[a+2]+=(.116281*P+.198596*O)*.001}}function ba(t,e,o,c,a){let{abs:r,sqrt:n,sin:m,cos:d,max:h,min:f}=Math,l=L=>(L=h(0,f(1,L)),L*L*(3-2*L)),i=L=>{let u=h(0,1-.25*L*L);return u*u*u*u},x=L=>i(L)-.55*i(L-1.48),g=(L,u,U,q)=>{let N=127/n(u*u+U*U+q*q);e[L]=Math.round(N*u),e[L+1]=Math.round(N*U),e[L+2]=Math.round(N*q)};function k(L,u,U){let q=r(L),N=L>0?1:-1,H=l((U-96)/86),A=l((67-U)/80),G=u-1175,b=0;if(u>1100){let s=q-201+.18*(U-107)+48e-5*(u-1397)*(u-1397),p=l((u-1155)/118);b+=p*(1.15*i((s-9)/10)-1.35*i(s/7)),b+=l((q-90)/84)*i((u-1286)/128)*(2.8*x((q-218-.32*(1350-u)+5*N)/16)+1.7*x((q-249-.22*(1340-u)+7*N)/13)),b+=l((q-177)/38)*i((u-1237)/56)*i((U-132)/72)*(2.2*x((u-1226-.22*(q-211)-.57*(U-125)-4*N)/14)),b+=H*i((q-134)/65)*i((u-1318)/108)*3.2*x((q-153+.48*(1360-u)-4*N)/16),b+=A*i((q-107)/69)*i((u-1321)/101)*4.2}return b+=A*i((q-129)/78)*i((u-1161)/103)*(3.3*x((G-.49*(q-126)+6*N)/19)+1.6*x((G-52-.32*(q-118)-5*N)/17)),b+=A*i((u-1051)/151)*i((L-64)/94)*3.4*x((L-61-.19*(u-1039))/23),b+=A*i((u-1090)/154)*i((L+127)/68)*3*x((L+133+.115*(u-1049))/20),b+=A*i((L+40)/120)*i((u-981)/69)*2.9*x((u-975+.27*L-92e-5*L*L)/19),b+=H*i((q-92)/71)*i((u-1373)/47)*2.5*x((u-1374-.12*q+3*N)/26),b+=H*i((q-122)/65)*i((u-1366)/59)*2.8*x((q-118+.64*(1360-u)-5*N)/18),b+=H*i((q-83)/72)*i((u-1260)/87)*6.2,b+=H*i((L-87)/82)*i((u-1111)/120)*3.1*x((L-89+.225*(u-1090))/20),b+=H*i((L+36)/133)*i((u-1026)/113)*3.4*x((u-1025+.37*L-.0015*L*L)/22),b+=H*i((L-75)/109)*i((u-946)/76)*2.7*x((u-931-.31*L)/16),b+=i((q-170)/53)*i((u-1059)/94)*2.5*x((u-1044-.43*(q-184)+.26*(U-65)-21*N)/18),b*l((u-848)/68)*l((1440-u)/54)}function z(L,u,U){if(u<=97||u>=648)return 0;let q=L>0?1:-1,N=r(L)-121,H=q>0?-187+.364*(u-93)-.103*h(0,u-256):150-.045*h(0,u-285)-.26*h(0,u-450),A=U-H,G=l((-A+9)/89),b=l((A+9)/91),s=-6.7*i((u-318)/223);return s+=3.95*x((N+21*q+.093*(u-419))/24)*i((u-367)/204)*(G+.66*b),s+=3.15*x((N-47-.19*(u-416)+11*q)/23)*i((u-441)/177)*(b+.54*G),s+=i((u-413)/102)*(G*(5.2*x((u-426+.35*N-13*q)/19)+3.4*x((u-369-.24*N-7*q)/20))+b*(3.3*x((u-397-.28*N+9*q)/22)+4.3*i((u-456)/78)*i(N/65))),s+=i((u-461)/117)*i((N-74)/55)*3.65*x((u-449-.44*A+7*q)/20),s+=i((u-178)/92)*(4.6*x((u-148+.26*N+.24*A+5*q)/17)+3.3*x((u-202-.39*N+.17*A-7*q)/21)),s*l((u-97)/52)*l((648-u)/87)*l((r(L)-4)/46)}let T=c.indexOf(2),K=T-768,Z=c.indexOf(3);for(let L=0;L<Z;L++){let u=L*3,U=1e3*t[u],q=1e3*t[u+1],N=1e3*t[u+2];if(L>=K&&L<T)continue;if(L<K&&N>110&&q>1390){let p=l((N-110)/35)*l((q-1390)/31)*l((85-r(U))/44),y=.785-.118*l((q-1420)/28);for(let w=0;w<3;w++)o[u+w]+=p*(y-.004*w-o[u+w])}let H=L<T?k:z,A=e[u]/127,G=e[u+1]/127,b=e[u+2]/127,s=H(U,q,N);if(Math.abs(s)>1e-4){let p=(H(U+2,q,N)-s)*.5,y=(H(U,q+2,N)-s)*.5,w=(H(U,q,N+2)-s)*.5,M=1+p*A+y*G+w*b;g(u,A*M-p,G*M-y,b*M-w),t[u]+=A*s*.001,t[u+1]+=G*s*.001,t[u+2]+=b*s*.001;let D=h(.83,f(1.035,1+(L<T?.022:.018)*f(s+(L<T?0:4),2)));o[u]*=D,o[u+1]*=D,o[u+2]*=D}}function _(L,u,U){let q=L>0,N=q?1:-1,H=r(L)-120,A=u-(q?70:81),G=1-l((A-13)/202),b=1-l((A-40)/78),s=q?U+187-.343*A:U-148,p=l((4-s)/104),y=l((s-29)/57),w=i((A-84-.26*H+N*6)/18)*p,D=-(.119+.025*i((A-44+.31*s)/27))*H-10.1+.012*s,S=p*(32+17*b)+8.5*y,F=i((A-40-.246*H)/20)*y;return[N*(D+2.71*w)*G,((q?-3:-10)+.085*h(s-22,0)-5.98*p)*b,G*(S-4*w+3.3*F)]}for(let L=T;L<Z;L++){let u=L*3,U=t[u]*1e3,q=t[u+1]*1e3,N=t[u+2]*1e3;if(q>301)continue;let H=_(U,q,N),A=_(U,q+1,N),G=_(U+1,q,N),b=_(U,q,N+1),s=e[u]/127,p=e[u+1]/127,y=e[u+2]/127,w=M=>s*(M[0]-H[0])+p*(M[1]-H[1])+y*(M[2]-H[2]);g(u,s-w(G),p-w(A),y-w(b));for(let M=0;M<3;M++)t[u+M]+=H[M]*.001}for(let L=0;L<K;L++){let u=3*L,U=1e3*t[u],q=1e3*t[u+1],N=1e3*t[u+2],H=r(U);if(H<=148||q<=1090||q>=1382)continue;let G=l((H-148)/35)*l((q-1090)/68)*l((1382-q)/128)*l((N-65)/86),b=q-1354,s=N-120,p=.169*G,y=d(p),w=m(p),M=e[u+1],D=e[u+2];t[u]+=Math.sign(U)*.004*G,t[u+1]=(1354+b*y-s*w)*.001,t[u+2]=(120+s*y+b*w)*.001,g(u,e[u],y*M-w*D,y*D+w*M)}let P=[];for(let L=0;L<72;L++){let u=L===0?312:L<36?508+L:384-L;P.push(u),(L+6)%36<12&&P.push(-u)}let O=(L,u)=>K+96*((L+8)%8)+(u+96)%96,Q=[0,.14,.42,.78,.945,1,1.04,0],$=[-.4,1.1,1.6,1.4,1,.1,-2.2,-3];for(let L=0;L<96;L++){let u=3*r(P[L]),U=P[L]<0?3*P[(L+1)%96]:u,q=(t[u]+t[U])*500,N=(t[u+1]+t[U+1])*500,H=(t[u+2]+t[U+2])*500,A=q/80,G=(H-108)/60,b=61*A,s=1472-16*G,p=108+(G>0?37:23)*G;for(let y=0;y<8;y++){let w=Q[y],M=$[y],D=3*O(y,L);t[D]=(b+(q-b)*w+M*.41*A)*.001,t[D+1]=(s+(N-s)*w+M*.88)*.001,t[D+2]=(p+(H-p)*w+M*(.58*G+.22))*.001,o[D+2]=-1-w}P[L]>=0&&(g(u,.47*A,.92,.69*G+.31),o[u]=o[u+1]=o[u+2]=.569)}let et=a.indexOf(K);et-=et%3;for(let L=0;L<8;L++)for(let u=0;u<96;u++){let U=O(L,u),q=O(L+1,u),N=O(L,u+1),H=O(L+1,u+1),A=O(L-1,u)*3,G=O(L,u-1)*3,b=t[3*q]-t[A],s=t[3*q+1]-t[A+1],p=t[3*q+2]-t[A+2],y=t[3*N]-t[G],w=t[3*N+1]-t[G+1],M=t[3*N+2]-t[G+2];g(U*3,s*M-p*w,p*y-b*M,b*w-s*y),a[et++]=U,a[et++]=q,a[et++]=N,a[et++]=N,a[et++]=q,a[et++]=H}let B=c.indexOf(5),J=c.indexOf(6),C=B,v=0;for(;v<a.length&&c[a[v]]!==5;)v+=3;let X=v,j=v;for(;j<a.length&&a[j]>=B&&a[j]<J;)j+=3;let ot=(L,u)=>Math.sign(L)*Math.pow(r(L),u);function at(L,u,U,q=1,N=0){let H=3*C++;if(U>454){let A=u-1078,G=U-500,b=n(A*A+G*G);b<16.66&&(u=1078+A*16.66/b,U=500+G*16.66/b),q*=.51+.49*l((b-16)/14)}t[H]=L*.001,t[H+1]=u*.001,t[H+2]=U*.001,o[H]=(.352+.013*N)*q,o[H+1]=-(.139-.017*N)*q,o[H+2]=(.087-.011*N)*q}function it(L,u,U,q,N=0){let H=C,A=(b,s)=>H+U*((b+u)%u)+(s+U)%U;for(let b=0;b<u;b++)for(let s=0;s<U;s++){let p=s*Math.PI*2/U;q(b,d(p),m(p))}function G(b,s,p){a[v++]=b,a[v++]=L>0?s:p,a[v++]=L>0?p:s}for(let b=0;b<u;b++)for(let s=0;s<U;s++){let p=A(b,s),y=A(b,s+1),w=A(b+1,s),M=A(b+1,s+1),D=3*A(b,s-1),S=3*(b===0&&N!==3?p:A(b-1,s)),F=3*(b===u-1&&N!==3?p:w),E=t[3*y]-t[D],tt=t[3*y+1]-t[D+1],rt=t[3*y+2]-t[D+2],R=t[F]-t[S],W=t[F+1]-t[S+1],nt=t[F+2]-t[S+2];g(3*p,L*(tt*nt-rt*W),L*(rt*R-E*nt),L*(E*W-tt*R)),(b<u-1||N===3)&&(G(p,y,w),G(w,y,M))}for(let b=1;b<U-1;b++)N&1||G(H,A(0,b+1),A(0,b)),N&2||G(A(u-1,0),A(u-1,b),A(u-1,b+1))}let ft=[[221,1282,139,1.23,45,46],[226,1261,146,1.21,45.5,47],[232,1243,153,1.19,45.6,47.5],[237.5,1225,160,1.17,45,47],[243,1208,167,1.16,44.6,46.5],[249,1191,175,1.14,44,46],[254,1175,182,1.12,42,44.6],[259,1159,190,1.06,40,42],[263,1146,198,.936,38.4,40.6],[266,1135,208,.732,37.8,40.5],[267,1127,220,.489,38,40.5],[266,1122,234,.232,38.5,41.3],[263,1119.6,251,.109,39,42.2],[258,1118.2,270,.055,39.6,42.4],[251,1117.4,290,.048,40,42.4],[241.5,1116.7,312,.045,39.1,41.3],[231,1115.8,334,.053,37.7,40],[220,1114.4,356,.079,36.1,38.4],[210,1112.4,376,.131,35.3,37.4],[202,1110,393,.212,34.8,35.9],[196,1107,406,.275,34.6,35.2],[194,1104,415,.317,33.2,34.1],[192.6,1101,423,.34,32.5,33.2],[191,1098.5,432,.323,31.6,31.6],[190,1098.4,441,.237,31.6,29],[189.5,1098,450,.155,33.2,26.4],[188,1098,459,.075,36.4,23.6],[186.7,1098.3,467,0,39.4,22],[185.7,1099,475,0,41,21],[184.5,1100,483,0,41.8,19.1],[183.6,1101.8,489,0,41.2,17.4],[183,1103,494,0,40.3,15.3]];for(let L=0;L<20;L++){let u=(.19+.81*l(L/10))*(1-l((L-10)/10));ft[L][0]+=7*u,ft[L][1]+=16*u,ft[L][2]+=15*u,ft[L][3]+=.087*l((L-9)/4)-.07*(1-l((L-8)/4))}for(let L of[-1,1]){let N=function(b,s){let p=s===14;p||q.push(C),it(L,b.length,s,(y,w,M)=>{let[D,S,F,E,tt]=b[y],rt=b[h(y-1,0)],R=b[f(y+1,b.length-1)],W=R[0]-rt[0],nt=R[1]-rt[1],ht=R[2]-rt[2],gt=n(W*W+nt*nt+ht*ht),mt=ht/n(nt*nt+ht*ht),zt=nt/n(nt*nt+ht*ht),kt=ot(w,.92)*E,xt=ot(M,.91)*tt,bt=D+kt*n(nt*nt+ht*ht)/gt,qt=S+xt*mt-zt*kt*W/gt,St=F-xt*zt-mt*kt*W/gt,yt=i((y-2)/1.6)+i((y-6)/1.3)+.74*i((y-10)/1.33);at(L*(u+bt),qt,St,(.87+.14*h(M,0))*(1-.16*i(M/.43)),yt)},p?0:1)},u=L<0?183:179,U=C+32*(ft.length-1),q=[];it(L,ft.length,32,(b,s,p)=>{let[y,w,M,D,S,F]=ft[b],E=l((M-431)/50),tt=l((M-448)/46),rt=1-2*Math.acos(s)/Math.PI,R=i((M-169)/23),W=i((M-222)/25),nt=i((M-278)/67),ht=i((M-380)/35),gt=S*(1-.026*R-.018*W+.026*nt-.032*ht)*((1-tt)*ot(s,1-.19*E)+tt*rt),mt=F*((1-tt)*ot(p,1-.21*E)+tt*Math.sign(p)*n(h(0,1-rt**4)))-E*(gt*.083+2.1*s*s);mt+=W*(2.2*i((p+1)/.51)-1.37*i((p-.88)/.46))*p,mt+=p*(R*(2.6*i((s+.25)/.59)-1.15)-1.35*ht),mt+=i((M-185)/25)*l(p/.59)*(1.64*i((s+.37)/.28)-1.22*i((s-.09)/.23));let zt=s-.47-.0027*(M-320);mt+=nt*p*(2.8*i(zt/.403)+1.4*i((s+.55)/.36)-.53*i((s-.12)/.27));let kt=i((M-374)/42)*l(p/.51);mt+=kt*(1.28*i((s+.21-.004*(M-391))/.18)+1.04*i((zt-.08)/.215));let xt=i((M-496)/19)*l(p/.61);for(let Dt of[-30,-9.6,10.6,29])mt+=xt*2.2*i((gt-Dt)/7.5),mt+=.89*i((M-468)/22)*l(p/.54)*i((gt-Dt*.81)/4.3);let bt=y+gt+(u-183)*l((M-205)/204),qt=w+mt*d(D),St=M+mt*m(D)-E*(3*s+4*s*s),yt=.301*(bt-245)-.817*(qt-1201)+.494*(St-182),At=(.37+.63*l((yt+33)/75))*(1-.13*l(-p));L<0&&(At*=1-.31*i((M-424)/12)),at(L*bt,qt,St,At,.62*xt+.35*i((M-222)/41))},2);for(let[b,s,p,y]of[[-30,10.2,1,1.5],[-9.6,10.35,4,1.3],[10.6,9.55,1,-.55],[29,8.65,-6,-3.5]]){let w=1104+y,M=b>20?1:0;N([[b,w,500-2.6*M,s*.936,13.6],[b,w+.2,505-3*M,s*.96,13.3],[b+.18,w-.9,510-3*M,s*.982,12.7],[b+.35,w-4.3,515.4-2.4*M,s*.975,11.6],[b+.6,w-9.8,520-2*M,s-.37,10.6],[b+.8,w-16,524.6,s-.48,10.15],[b+.8,w-23,526.7,s+.13,10.3],[b+.7,w-29,526.2,s-.43,9.57],[b+.65,w-35,524,s-.93,9.18],[b+.2,1062+y*.54+M,519.9,s-1.19,9.05],[b-.5,1056+y*.36+3*M,513.6+2*M,s-.97,9.12],[b-1.1,1053+4*M,505-p*.35+2*M,s-1.32,8.7],[b-1.5,1053+4*M,497-p,s-1.68,8.05],[b-2,1054+4*M,492-p,s-3.5,6.4],[b-2.4,1054.5+4*M,489.2-p,1.5,1.55]],16)}let H=b=>U+b%32,A=(b,s)=>q[b]+s%16,G=(b,s,p)=>{a[v++]=b,a[v++]=L>0?s:p,a[v++]=L>0?p:s};for(let b=0;b<4;b++)for(let s=0;s<4;s++){for(let p of[!0,!1]){let y=(p?12-4*b:16+4*b)+s,w=(p?2:10)+s;G(H(y),H(y+1),A(b,w)),G(A(b,w),H(y+1),A(b,w+1))}b||G(H(16),A(0,7+s),A(0,6+s)),b===3&&G(H(0),A(3,15+s),A(3,14+s))}for(let b=0;b<3;b++){let s=[H(12-4*b)];for(let y=18;y>=14;y--)s.push(A(b,y));s.push(H(20+4*b));for(let y=10;y>=6;y--)s.push(A(b+1,y));let p=C;at(L*(u-20+b*20),1104,495,.77);for(let y=0;y<s.length;y++)G(p,s[y],s[(y+1)%s.length]);g(3*p,0,0,1)}for(let b=U;b<U+32;b++){let s=b*3;g(s,e[s],e[s+1],e[s+2]+21)}for(let b of q)for(let s=0;s<16;s++){let p=3*(b+s);g(p,e[p]*.52,e[p+1],e[p+2]+29)}N([[-4,1096,441,13,14],[-11,1094,448,16,18],[-19,1091,456,17,20],[-28,1086,461,17,19],[-34,1081,467,15,17],[-39,1075,471,13.2,14],[-43,1069,475,11.9,12.6],[-46,1063,480,11.2,11.4],[-48,1059,485,10.7,11.3],[-49,1056,490,10.6,10.8],[-49,1055,495,10.1,9.9],[-49,1054,500,9.2,8.9],[-49,1054,504,7.1,6.6],[-49,1054,506,3,3]],14)}function wt(L,u,U,q,N,H){let A=C;it(U,q.length,N,G=>{let b=(C-A)%N*u/N,s=Math.floor(b),p=b-s,[y,w]=q[G],M=Math.floor(y),D=y-M;for(let S=0;S<3;S++){let F=3*(L+u*M+s)+S,E=3*(L+u*M+(s+1)%u)+S,tt=t[F]*(1-p)+t[E]*p,rt=t[F+3*u]*(1-p)+t[E+3*u]*p,R=e[F]*(1-p)+e[E]*p,W=e[F+3*u]*(1-p)+e[E+3*u]*p;t[3*C+S]=(1-D)*tt+D*rt+(R*(1-D)+W*D)*w/127e3,o[3*C+S]=H[S]}C++},3)}wt(B+1024+480,16,-1,[[1.56,.36],[1.63,.97],[1.92,1.1],[2.14,.94],[2.22,.39],[1.91,-.34]],24,[-.51,.331,.164]);for(let L=X;L<v;L++){let u=a[L]*3,U=a[L%3===2?L-2:L+1]*3;if(t[u+2]<.452||t[U+2]<.452)continue;let q=t[u+1]-1.078,N=t[u+2]-.5,H=t[U+1]-t[u+1],A=t[U+2]-t[u+2],G=f(1,h(0,(-q*H-N*A)/(H*H+A*A)||0)),b=q+G*H,s=N+G*A,p=n(b*b+s*s);if(p<.01623){let y=.01623/p-1;t[u+1]+=b*y,t[U+1]+=b*y,t[u+2]+=s*y,t[U+2]+=s*y}}if(C>J||v>j)throw Error("Invalid player wrist layout");let vt=j-v;a.copyWithin(v,j);let ct=c.indexOf(5,J);for(C=ct,v=X;v<a.length&&a[v]<ct;)v+=3;for(j=v;j<a.length&&a[j]>=ct&&a[j]<ct+1388;)j+=3;if(wt(B,32,-1,[[20.82,2.6],[20.88,3.18],[21.08,3.4],[21.48,3.4],[22,3.4],[22.51,3.4],[22.93,3.4],[23.12,3.27],[23.19,2.77],[23.2,1.05],[23.1,-.16],[22.5,-.39],[21.25,-.39],[20.82,.48]],96,[.008,.0105,.016]),C>ct+1388||v>j)throw Error("Invalid watch band layout");a.copyWithin(v,j);let ut=ct+1725,I=a.length-vt-j+v;function st(L,u,U){let q=0;for(;q<I&&(a[q]<L||a[q]>=u);)q+=3;for(v=q,C=L;q<I&&a[q]>=L&&a[q]<u;)q+=3;if(U(),C>u||v>q)throw Error("Invalid player detail layout");a.copyWithin(v,q,I),I-=q-v}st(ut,ut+74,()=>{it(1,2,34,(L,u,U)=>{let q=C++*3,N=L===0?-.43:-.18;t[q]=(-218.034+17.6*(.121411*u+.75308*U)-.64665*N)*.001,t[q+1]=(1130.723+17.6*(-.336214*u+.64417*U)+.68704*N)*.001,t[q+2]=(437.861+17.6*(.933927*u+.13402*U)+.3314*N)*.001,o[q]=.721,o[q+1]=.697,o[q+2]=.65});for(let L=ut;L<C;L++)g(3*L,-.64665,.68704,.3314)});let Y=c.indexOf(4),lt=[1,.992,.965,.925,.864,.787,.666,.511,.31,.124,.02,0],dt=[0,.129,.25,.37,.477,.585,.702,.808,.88,.927,.938,.95,.993,1,.973,.85,0];for(let L of[1,-1])st(L>0?Z:Y,L>0?Y:B,()=>{let u=L>0,U=u?-260.9375:79.25,q=u?303:302.8125,N=u?17:15.625,H=N+283,A=[[u?.75:.625,3,17],[2,6.5,22],[8,17,35],[N,31,54],[31,43,78],[49,51,83],[65,54,82],[81,56,82],[99,59,91],[124.75,62,98.9375],[139,63,95],[u?159:157.6875,66,90.5],[u?168.9375:168.75,66,87.5],[181,64.8,83.2],[196,64.1,77.7],[211,63.9,70.5],[227,63,65],[244,61.7,59],[261,59,52],[279,51,45.1],[290,33,39.4],[q-7.75,22,35.6],[H,14,34],[u?302:299.625,9.5,27],[u?302.5:301,5,20.8],[q-.26,1.05,17.3]],G=u?98.72:99.47,b=s=>u&&s<2?4.1875+1.84375*(2-s):s<N?(u?2.25:2)+1.9375/15*(N-s):s<=H?(u?2.25:2)+(s-N)*(u?.0625:.125)/283:u?2.3125+.9375*(s-H)+6.6875*h(0,s-302)+9.125*h(0,s-302.5):2.125+.875*(s-H)+.55637*h(0,s-H-1);it(L,A.length,32,s=>{let p=(C-(u?Z:Y))%32,y=f(p,32-p),[w,M,D]=A[s],S=dt[y],F=b(w),E=f(20,F+.79*(D-F)),tt=G+Math.sign(p-16)*S*M;s===11&&p===(u?13:19)&&(tt=u?31.625:166.375),s===12&&p===(u?19:13)&&(tt=u?165.8125:32.5625);let rt=y<12?E+lt[y]*(D-E):F+(.93*(y===12)+.26*(y===13)+.09*(y===14)+.028*(y===15))*(E-F),R=w;p===0&&s===0&&(R=0),p===0&&s===A.length-1&&(R=q);let W=3*C++;t[W]=L*tt*.001,t[W+1]=rt*.001,t[W+2]=(U+R)*.001;let nt=y<10?.74:y===10?.365:y<14?.61:.37;o[W]=nt,o[W+1]=.977*nt,o[W+2]=.93*nt});for(let s=0;s<5;s++)it(L,8,8,(p,y,w)=>{let M=(p-3.5)*(8.6-.35*s),D=148+16*s+(s%2?1:-1)*M*.066+2.7*w,S=10;for(;D>A[S+1][0];)S++;let[F,E,tt]=A[S],rt=A[S+1],R=tt+(rt[2]-tt)*(D-F)/(rt[0]-F),W=M/E,nt=20+(R-20)*(1-.544*W*W-.216*W**4)+1.09+1.03*y-(p===0||p===7?5.12:0),ht=C++*3;t[ht]=L*(G+M)*.001,t[ht+1]=nt*.001,t[ht+2]=(U+D)*.001,o[ht]=.79,o[ht+1]=.77,o[ht+2]=-.738})});return a.subarray(0,I)}async function ya(){let t=await fetch(new URL("./actor064.bin",new URL("../shared/actor.js",import.meta.url).href));if(!t.ok)throw new Error("Character load failed "+t.status);let e=Ma(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),[o,c]=new Uint32Array(e,0,2),a=o<65536?Uint16Array:Uint32Array,r=8+o*13;if(e.byteLength!==r+c*3*a.BYTES_PER_ELEMENT)throw new Error("Incomplete character mesh");let n=new Jt,m=Float32Array.from(new Int16Array(e,8,o*3),i=>i/16e3),d=new Int8Array(e,8+o*6,o*3),h=Float32Array.from(new Uint8Array(e,8+o*9,o*3),i=>(i/255)**2);n.setAttribute("position",new Mt(m,3)),n.setAttribute("normal",new Mt(d,3,!0)),n.setAttribute("color",new Mt(h,3)),n.setAttribute("actorPart",new Mt(new Uint8Array(e,8+o*12,o),1));let f=n.getAttribute("actorPart").array,l=new a(e.slice(r));return ga(m,h,f,l),wa(m,f),xa(m,f,d,h),ua(m,f,d,h),l=ba(m,d,h,f,l),n.setIndex(new Mt(l,1)),ma(n),n.boundingSphere=new Oe(new Ft(0,.885,.085),1.1),n}var V=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));function za(t){let e=Ft,o=Ro,c=["Spine","Neck","Gesture","Breath","UpperR","UpperL","ForeR","ForeL"];for(let B of c)t["actor"+B]={value:new Ut};let a=new o,r=new o,n=new jo(0,0,0,"YXZ"),m=new e(0,1.455,.103),d=new e,h=new e,f=new e,l=new e,i=new e,x=new e,g=new o,k=[1,-1].map(B=>{let J=new e(B*.196,1.344,.12),C=new e(B*.262,1.135,.228),v=new e(B*.185,1.102,.405),X=C.clone().sub(J),j=C.clone().sub(v),ot=X.length(),at=j.length();return{side:B,shoulder:J,elbow:C,wrist:v,upper:X.normalize(),fore:j.normalize(),a:ot,b:at,qU:t[B>0?"actorUpperR":"actorUpperL"].value,qF:t[B>0?"actorForeR":"actorForeL"].value}}),z=(B,J)=>B.set(J.x,J.y,J.z,J.w);function T(B,J,C,v){let{side:X,shoulder:j,elbow:ot,wrist:at,upper:it,fore:ft,a:wt,b:vt,qU:ct,qF:ut}=B;h.copy(j).sub(m).applyQuaternion(a).add(m).add(d),f.subVectors(at,h);let I=Math.max(.001,f.length());f.multiplyScalar(1/I);let st=(wt*wt-vt*vt+I*I)/(2*I),Y=Math.sqrt(Math.max(0,wt*wt-st*st));l.subVectors(ot,j),l.y+=-.031*J+.003*v-.012*C*X,l.x+=X*(-.003*J+.002*v)-.021*C,l.addScaledVector(f,-f.dot(l)).normalize(),i.copy(h).addScaledVector(f,st).addScaledVector(l,Y),z(ct,g.setFromUnitVectors(it,x.subVectors(i,h).normalize())),z(ut,g.setFromUnitVectors(ft,x.subVectors(i,at).normalize()))}let K=new Float64Array(18),Z=new Float64Array(18),_=-1,P=0,O=(B,J=1)=>Math.min(J,Math.max(-J,B));function Q(B,J,C,v){let X=K[B]-J,j=(Z[B]+C*X)*v,ot=Math.exp(-C*v);return Z[B]=(Z[B]-C*j)*ot,K[B]=J+(j+X)*ot,K[B]}let $=[[0,0,0],[.71,-.56,.45],[1.66,-.43,.31],[2.29,.86,1.09],[3.69,.6,.8],[4.48,.13,.45],[5.89,-.27,.27],[6.78,-1.15,1.25],[7.35,-.82,1.16],[8.84,-.07,.65],[9.79,.42,.23],[10.98,.14,.49],[12.11,-.31,.57],[13.42,.91,1.02],[14.84,.41,1.09],[15.17,.19,.68],[16.14,-.27,.41],[17.95,-.6,.24],[19.29,.34,.87],[20.91,.57,.62],[22.57,-.86,.92],[24.22,-.12,.24],[25.75,0,0]],et=[2.34,6.93,9.86,13.51,17.15,17.57,22.67];return(B,J,C,v,X,j,ot,at,it,ft,wt)=>{let vt=_<0||B<_||B-_>.4,ct=vt?0:Math.max(0,B-_);vt&&(K.fill(0),Z.fill(0),P=J);let ut=ct>1e-4?O((J-P)/ct/3.9):0;_=B,P=J;let I=B%26.82,st=1;for(;st<$.length-1&&I>$[st+1][0];)st++;let Y=$[st-1],lt=$[st],dt=V((I-lt[0])/.083),L=Y[1]+(lt[1]-Y[1])*dt,u=Y[2]+(lt[2]-Y[2])*dt,U=0;for(let Xt=0;Xt<et.length;Xt++){let Nt=I-et[Xt];if(Nt<-.12||Nt>.21)continue;let jt=Xt===5?.76:1+.08*Math.sin(Xt*2.51),ce=Nt/jt;U=V((ce+.092)/.092)*(1-V((ce-.028)/.153))}let q=O(C*.5),N=Q(0,ut,17,ct),H=Q(1,Math.max(X,.76*it),14,ct),A=Q(2,v,18,ct),G=Q(3,at,21,ct),b=Q(4,ot,21,ct),s=1.52*B+.23*Math.sin(.59*B)+.09*Math.sin(1.824*B),p=(Math.sin(s)+.095*Math.sin(2*s))*(1-.38*H),y=(1-H)*(1-Math.abs(A)),w=y*(.68*Math.sin(.77*B)+.32*Math.sin(1.34*B)),M=t.actorHips.value,D=Q(17,wt.easy,14,ct),S=vt?K[13]=wt.up:Q(13,wt.up,60,ct),F=Q(5,wt.side,26,ct),E=Q(14,.98*w+.22*Math.sin(B*.51)*y,6.7,ct),tt=Q(15,q-A,15,ct),rt=Q(16,M.y,12,ct),R=1*F-.054*A-.017*E-.018*tt,W=.022*G+.084*A+.022*E+.019*tt,nt=.062*H+.036*N+.012*Math.abs(A)+.006*p,ht=S+.003*H-.005*N+.0036*p-.0034*E*E,gt=.026*H+.019*N+.004*p+.31*rt+.0037*E;d.set(.3*F+.012*E+.006*A+.012*tt,ht-da,gt),a.setFromEuler(n.set(nt,W,R,"YXZ")),z(t.actorSpine.value,a),t.actorBody.value.set(.59*G+.41*p,d.x,d.y,d.z),t.actorBreath.value.set(p,N,H,w),T(k[0],H,A,p),T(k[1],H,A,p);let mt=Q(6,L,8,ct),zt=Q(7,u,8,ct),kt=Q(8,q,13.9,ct),xt=Q(9,.08+(.06-.049*D)*H+(.044-.03*D)*(1-y)+.026*N+.077*zt,11.5,ct),bt=Q(10,q,35,ct),qt=xt-.01*p+.006*b+.007*Math.sin(B*1.27),St=.302*kt+.091*mt*(1-.6*H)+.046*H+.017*E-.12*F,yt=.039*kt-.15*F+.022*E+.015*mt;t.actorLook.value.set(St,qt),r.setFromEuler(n.set(qt-.163,St,yt,"YXZ")),z(t.actorNeck.value,r);let At=L*1.03-.52*mt+.29*H,Dt=O(At*(1-.65*Math.abs(kt))+2.55*bt-1.38*kt,2.13),Wt=O(.94*u-.41*zt+(.9-.21*D)*H+.26*Math.abs(kt),2.2),Ht=.13*H+.068*Math.abs(A)+.039*p+.051*b,Zt=.29+Q(11,.19*y-.23*H+.13*Math.sin(.83*B)+.32*E,5,ct),te=Q(12,.47*Math.abs(A)+.26*mt-.39*H+.087*p,10,ct);t.actorEyes.value.set(Dt,U),t.actorGesture.value.set(Wt,Zt,te,Math.max(0,Ht))}}async function c1(t){let e=new Ye;e.name="Mo | v095",e.userData.neckRise=.013;let o={},c=pa(o);for(let w of["actorMotion","actorBody","actorRight","actorLeft","actorPivot","actorFabric","actorHips","actorKneeR","actorKneeL"])o[w]={value:new Ut};for(let w of["actorSteps","actorLook","actorEyes"])o[w]={value:new Rt};o.actorTwist={value:0};let a=Bo(new Ae({vertexColors:!0,roughness:.85,side:me}),o);a.shadowSide=me;let r=Uint8Array.from(atob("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"),w=>w.charCodeAt(0)),n=new Response(r).body.pipeThrough(new DecompressionStream("gzip")),m=Promise.all([t||ya(),new Response(n).arrayBuffer()]);o.actorFeatures={value:va()};let[d,h]=await m,f=new Uint8Array(h);if(f.length!==14688*4)throw Error("Invalid surface data");for(let w=0;w<f.length;w++)w%432>=4&&(f[w]+=f[w-4]);let l=new ne(f,108,136);l.magFilter=Ct,l.minFilter=$t,l.generateMipmaps=!0,l.needsUpdate=!0,o.actorPigment={value:l};let i=new pe(d,a);i.customDepthMaterial=Bo(new Ie({depthPacking:Ve}),o),i.castShadow=i.receiveShadow=!0,e.add(i);let x=za(o),g=[{},{}],k=[new Ut,new Ut],z=o.actorFabric.value;z.set(0,0,0,0);let T=0,K=0;o.actorHips.value.set(-Ke,0,0,0),o.actorMotion.value.set(0,0,0,0);let Z=.61,_=.388-.5*Ke,P=.048,O=w=>{let M=w.length,D=w.map((S,F)=>{if(!F||F===M-1){let W=F||1;return(w[W][1]-w[W-1][1])/(w[W][0]-w[W-1][0])}let E=S[0]-w[F-1][0],tt=w[F+1][0]-S[0],rt=(S[1]-w[F-1][1])/E,R=(w[F+1][1]-S[1])/tt;return rt*R<=0?0:3*(E+tt)/((2*tt+E)/rt+(tt+2*E)/R)});return S=>{let F=0;for(;F<M-2&&S>w[F+1][0];)F++;let[E,tt]=w[F],[rt,R]=w[F+1],W=rt-E,nt=Math.min(1,Math.max(0,(S-E)/W)),ht=1-nt;return tt*(1+2*nt)*ht*ht+D[F]*W*nt*ht*ht+R*(3-2*nt)*nt*nt-D[F+1]*W*nt*nt*ht}},Q=O([[0,-.28],[.07,0],[.3,0],[.38,.02],[.45,.09],[.5,.19],[.56,.46],[.6,.74],[.64,.96],[.67,.98],[.72,.74],[.77,.4],[.83,.04],[.9,-.2],[.95,-.29],[1,-.28]]),$=O([[0,.13],[.05,.16],[.1,.215],[.15,.25],[.2,.235],[.25,.18],[.3,.135],[.35,.14],[.4,.18],[.45,.23],[.5,.295],[.56,.41],[.61,.58]]),et=O([0,.027,.086,.176,.287,.41,.54,.67,.79,.888,.954,.99,1].map((w,M)=>[M/12,w])),B=O([0,.011,.027,.039,.043,.039,.032,.026,.022,.018,.0125,.0055,0].map((w,M)=>[M/12,w])),J=0,C=0,v=0,X=0,j=0,ot=1.6,at=0,it=.79,ft=0,wt=0,vt=0,ct=!0,ut=0,I=0,st=0,Y={up:0,side:0,easy:0},lt=(w,M,D)=>Math.min(D,Math.max(M,w)),dt=(w,M)=>1-Math.exp(-w*M);function L(w,M,D,S,F,E,tt,rt,R=_){let W=F*F+E*E+tt*tt,nt=(F*rt+tt)/W,ht=rt-F*nt,gt=-E*nt,mt=1-tt*nt,zt=R*R-.25*W,kt=Math.sqrt((6e-5+.5*(zt+Math.sqrt(zt*zt+6e-6)))/(ht*ht+gt*gt+mt*mt));return w.set(M+.5*F+kt*ht,D+.5*E+kt*gt,S+.5*tt+kt*mt,0)}let u=[L(new Ut,.111,.82,.024,-.011,-.742,-.193,.04,.388),L(new Ut,-.111,.82,.024,.011,-.742,.146,-.04,.388)],U=0,q=0,N=0,H=0,A=0;function G(w,M,D,S){let F=w-N,E=M-H,tt=(D+A)*.5,rt=Math.cos(tt),R=Math.sin(tt);if(N=w,H=M,A=D,!g[0].valid||!S||F*F+E*E>.25){U=q=0;return}let W=(F*rt-E*R)/S,nt=(E*rt+F*R)/S,ht=Math.hypot(W,nt),gt=.7+.24*V((ht-1.3)/1),mt=lt(.82*Math.atan2(W,Math.max(nt,1e-4)),-gt,gt)*V((ht-.1)/.55)*V((nt+.3)/.22);q+=(lt((mt-U)*7,-2.4-gt,2.4+gt)-q)*(1-Math.exp(-S*14)),U+=q*S}let b=w=>Math.max(0,Math.abs(w.localX-.1)-.045)+Math.max(0,w.localZ-.175,-.115-w.localZ),s=w=>{let M=Math.sin(w),D=Math.cos(w)-1;return{sn:M,cm:D,lift:.076*D+.125*Math.max(0,M)+.092*Math.max(0,-M),along:.06-.076*M+(M>0?.125:-.092)*D}};function p(w,M,D,S){let F=Math.cos(D),E=Math.sin(D),tt=Math.cos((D+st)*.5),rt=Math.sin((D+st)*.5),R=!g[0].valid||(ut-w)**2+(I-M)**2>.25,W=!R&&S>0,nt=W?((w-ut)*tt-(M-I)*rt)/S:0,ht=W?((M-I)*tt+(w-ut)*rt)/S:0,gt=W?(D-st)/S:0;ut=w,I=M,st=D,R&&(ct=!0,j=0,at=ft=wt=v=0,it=.819,g.forEach((Lt,Pt)=>{let pt=Pt?-1:1,Vt=pt*.1,Tt=(Pt?-.055:.045)+.06;Object.assign(Lt,{x:w+F*Vt+E*Tt,z:M-E*Vt+F*Tt,heading:D+.12*pt,localX:.1,localZ:Tt-.06,pitch:0,amp:0,extra:0,bow:0,hx:.111*pt,hy:.819,hz:.024,valid:!0})}));let mt=Math.hypot(nt,ht),zt=Math.abs(nt),kt=Math.abs(ht),xt=Math.abs(gt),bt=mt>.04||xt>.06,qt=Math.max(Math.hypot(ht<0?2.25*Math.sqrt(kt):Math.max(1.69*Math.sqrt(kt),kt/.64),zt/.235*(1-.65*V(kt))),xt/.62),St=j;if(bt){if(ct){let Lt=zt>kt?nt<0:g[0].localZ>g[1].localZ==ht>=0;j=Math.round(j),(j&1)!==Number(Lt)&&j++,j+=.12,St=j,ct=!1,vt=0,ot=1.9}ot+=(lt(qt,vt<1?1.8:.95,6.9)-ot)*dt(14,S)}else if(ct){let Lt=b(g[1])>b(g[0])?1:0;b(g[Lt])>.02&&(j=Math.round(j),(j&1)!==Lt&&j++,ct=!1,ot=1.9)}else ot+=(2-ot)*dt(10,S);if(!ct){let Lt=g[1-(Math.floor(j)&1)],Pt=Math.max(0,Math.hypot(Lt.localX-.1,Lt.localZ)-.33);if(j+=S*ot*(1+Math.min(1.5,7*Pt)),Math.floor(j)!==Math.floor(St))if(vt++,bt){if(zt>.15){let pt=Math.floor(j)&1,Vt=Tt=>{let oe=g[Tt],ae=Tt?-1:1,Yt=oe.localX-ae*(nt+oe.localZ*gt)*Math.min(.24,1/ot);return Math.max(Yt-.38,-.05-Yt,0)};Vt(pt^1)>Vt(pt)+.09&&(j+=1)}}else{let pt=Math.floor(j)&1;b(g[pt])<=.02&&(b(g[1-pt])<=.02?(ct=!0,j=Math.floor(j)):j+=1)}}let yt=Math.floor(j),At=ct?0:j-yt,Dt=yt===Math.floor(St)&&!ct?St-yt:0,Wt=j*.5-Math.floor(j*.5),Ht=1/ot;v+=(zt/(mt+.05)*V(mt/.25)-v)*dt(16,S),ft+=((ct?0:V((ht-.02)/.4)*(1-V((v-.25)/.55)))-ft)*dt(12,S),wt+=((ct?0:V((-ht-.02)/.3)*(1-v))-wt)*dt(12,S),at+=((ct?0:bt?.62+.38*V(mt/.8):.5)-at)*dt(ct?7:10,S);let Zt=2*(Z+.05*(1-V(mt/.8))*(1-v)-.05*v)-1,te=(1+Zt)*.5,Xt=Math.min(1.05,(1.5-At)*Ht),Nt=gt*Xt,jt=Math.cos(Nt),ce=Math.sin(Nt),Xe=Math.abs(Nt)<1e-4?Xt:ce/gt,bo=Math.abs(Nt)<1e-4?0:(1-jt)/gt,yo=bt?P+.5*Math.max(0,.125+zt*Ht-2*P)*V((v-.1)/.55):.095,to=Lt=>{let Pt=Math.sin((yt+Lt)*12.9898)*43758.5453;return(Pt-Math.floor(Pt)-.5)*(bt?1:0)},Et=o.actorHips.value,aa=.021*o.actorMotion.value.x,zo=yt&1,Mo=0,ko=0,Ne=9;for(let Lt=0;Lt<2;Lt++){let Pt=Lt?zo:1-zo,pt=g[Pt],Vt=g[1-Pt],Tt=Pt?-1:1,oe=Pt?.17:-.169,ae=(Lt?1+At:At)*.5,Yt=ae<te?ae*Z/te:Z+(ae-te)*(1-Z)/(1-te),re=Lt&&!ct?lt((At-Zt)/(1-Zt),0,1):0,sa=Lt?lt((Dt-Zt)/(1-Zt),0,1):0,eo=re===0;(ct||Yt>.09&&Yt<.86)&&(pt.amp+=((ct?0:.62+.38*V(mt/.95))-pt.amp)*dt(12,S));let be=pt.amp*(ft*Q(Yt)+.34*wt*Q(Yt<Z?Z-Yt:1+Z-Yt))+(1-ft-wt)*.16*Math.sin(Math.PI*re)*at,To=pt.x-w,Ao=pt.z-M,Kt=F*To-E*Ao,It=E*To+F*Ao,Ot=pt.heading-D;if(eo&&pt.bow&&(Kt+=Tt*pt.bow,pt.bow=0),eo){let Qt=he=>{let fe=s(he);return Math.hypot(pt.hx-Kt+fe.along*Math.sin(Ot),pt.hy-.078-fe.lift,pt.hz-It+fe.along*Math.cos(Ot))},ze=2*_*.9965,Ee=0;if(It-.06<pt.hz+.05&&Qt(be)>ze){let he=Math.max(0,be),fe=1;for(let Xo=0;Xo<8;Xo++){let oo=(he+fe)*.5;Qt(oo)>ze?he=oo:fe=oo}Ee=fe-be}pt.extra+=(Ee-pt.extra)*dt(40,S);let Me=Kt-.111*Tt,ke=It-.084,Le=Math.hypot(Me,ke);Le>.56&&(Kt=.111*Tt+Me*.56/Le,It=.084+ke*.56/Le)}else{let Qt=Tt*(yo+.014*to(0))*jt+nt*Xe+ht*bo+.06*ce,ze=ht*Xe-nt*bo-Tt*yo*ce+(.06+(.03+.022*to(.3))*ft)*jt+(bt?0:.03),Ee=lt(Nt,-.26,.26)+(.1+.05*to(.6))*Tt,Me=et(sa),ke=lt((et(re)-Me)/Math.max(1e-5,1-Me),0,1),Le=Math.hypot(Qt-Kt,ze-It),he=Math.min(ke,6.5*S/Math.max(.001,Le));Kt+=(Qt-Kt)*he,It+=(ze-It)*he,Ot+=lt((Ee-Ot)*ke,-6*S,6*S),pt.extra*=Math.exp(-S*16)}Ot=lt(Ot,-.55,.55),pt.pitch=W?pt.pitch+lt(be+pt.extra-pt.pitch,-9*S,9*S):be;let le=s(pt.pitch),Ce=B(re)*(.62+.38*V(mt/.9))*(1-.15*v);pt.x=w+F*Kt+E*It,pt.z=M-E*Kt+F*It,pt.heading=D+Ot;let Re=It-le.along*Math.cos(Ot),je=Tt*(Kt-le.along*Math.sin(Ot)),So=Qt=>Qt>0?Qt*Qt/(Qt+.012):0,Po=je+So(.117-Vt.localX-je)*Math.sin(Math.PI*re)**2,ye=eo?je:Po+V(re/.35)*So(.117*(1-V((Math.abs(Re-Vt.localZ)-.1)/.24))-Vt.localX-Po);pt.bow=ye-je,pt.localX=ye,pt.localZ=Re,pt.air=Ce,pt.up=.078+le.lift+Ce,o.actorPivot.value.setComponent(Pt,Tt*ye-.1*Tt).setComponent(Pt+2,Ot),(Pt?o.actorLeft:o.actorRight).value.set(oe-Re,le.lift+Ce,le.sn,le.cm),o.actorSteps.value.setComponent(Pt,1-.75*V(re/.45)*(1-V((re-.8+.35*wt)/.2)));let ia=Tt*ye+le.along*Math.sin(Ot);k[Pt].set(ia,It,1-V(Ce/.047),Ot);let ca=.13+($(Math.min(Yt,Z))*(1-.35*(1-ft))+.1*(1-ft)-.13)*Math.min(1,at*1.15),Fo=2*_*Math.cos(ca*.5),la=.111*Tt+aa,ha=.024+Et.y-.111*Tt*Et.z,Ho=pt.up+Math.sqrt(Math.max(.25,Fo*Fo-(Tt*ye-la)**2-(Re-ha)**2))-.111*Tt*Et.w,Do=ct?.5:Lt?1-V(At/Zt/.8):V(At/Zt/.8);Mo+=Do,ko+=Do*Ho,Ne=Math.min(Ne,Ho)}let Ue=2*Math.PI*Wt,Lo=2*Math.PI*.045,qo=1-.35*v,ra=-(.0125/.021)*at*qo*Math.sin(Ue-2*Math.PI*.05+Lo),ee=o.actorMotion.value;ee.x+=(ra-ee.x)*dt(20,S);let na=-at*qo*(.037*Math.sin(Ue+.44+Lo)+.0115*Math.sin(3*Ue-.6));Et.w+=(na-Et.w)*dt(20,S),Et.z+=(.125*(g[1].localZ-g[0].localZ)*at-Et.z)*dt(20,S),Et.y+=(.01*at*ft-Et.y)*dt(9,S),it+=(lt(ct?Ne:ko/Math.max(.01,Mo),.745,.824-.016*v)-it)*dt(ct?12:34,S),R&&(it=Ne),Et.x=it-.82,ee.y=lt((it-.808)/.016,-1.2,1.2),ee.z=C,ee.w+=(-Math.cos(Ue)*at-ee.w)*dt(24,S),Y.up=it-.82+Ke,Y.side=.021*ee.x,Y.easy+=(ft-Y.easy)*dt(9,S);for(let Lt=0;Lt<2;Lt++){let Pt=Lt?-1:1,pt=g[Lt],Vt=.111*Pt+.021*ee.x,Tt=it+.111*Pt*Et.w,oe=.024+Et.y-.111*Pt*Et.z,ae=(Lt?o.actorKneeL:o.actorKneeR).value;pt.hx=Vt,pt.hy=Tt,pt.hz=oe,L(ae,Vt,Tt,oe,Pt*pt.localX-Vt,pt.up-Tt,pt.localZ-oe,.04*Pt+.46*(pt.heading-D)),ae.sub(u[Lt])}}function y(w=0,M=0,D=0,S=0){if(S<X){T=K=0,z.set(0,0,0,0),Y.up=Y.side=Y.easy=0,U=q=0,X=J=C=0,o.actorMotion.value.set(0,0,0,0),o.actorHips.value.set(-Ke,0,0,0);for(let yt of g)yt.valid=!1}let F=Math.min(.12,Math.max(0,S-X));X=S,J+=(Math.max(-1,Math.min(1,D*.55))-J)*(1-Math.exp(-F*8)),C+=(V(Math.abs(M)/.43)-C)*(1-Math.exp(-F*12));let{x:E,z:tt}=e.position,rt=e.rotation.y;if(!F&&g[0].valid&&E===N&&tt===H&&rt===A)return j*.34;let R=g[0].valid?Math.max(1,Math.round(F*120)):1,W=N,nt=H,ht=A;for(let yt=1;yt<=R;yt++){let At=yt/R,Dt=W+(E-W)*At,Wt=nt+(tt-nt)*At,Ht=ht+(rt-ht)*At;G(Dt,Wt,Ht,F/R),p(Dt+.024*(Math.sin(Ht)-Math.sin(Ht+U)),Wt+.024*(Math.cos(Ht)-Math.cos(Ht+U)),Ht+U,F/R)}o.actorTwist.value=U;let gt=Math.cos(U),mt=Math.sin(U);for(let yt of k){let At=yt.x,Dt=yt.y-.024;yt.x=gt*At+mt*Dt,yt.y=gt*Dt-mt*At+.024,yt.w+=U}let zt=j*.5,kt=zt-Math.floor(zt),xt=2*Math.PI*kt,{x:bt,y:qt,w:St}=o.actorMotion.value;return T+=(bt-T)*(1-Math.exp(-F*12)),K+=(St+.58*J-K)*(1-Math.exp(-F*16)),z.x=Math.max(-1,Math.min(1,T-bt)),z.y=Math.max(-1,Math.min(1,K)),x(S,M,D,J,C,bt,qt,St,at,v,Y),c(S,D),zt*.68}y();for(let w of g)w.valid=!1;return{group:e,pose:y,soles:k,uniforms:o}}function Ma(t){let e=new DataView(t),o=new Uint8Array(t);if(e.getUint32(0)!==1295005236)throw Error("Invalid packed mesh");let c=e.getUint32(4,!0),a=8+c*6,r=new Uint8Array(o.length-a);for(let n=0,m=0;n<c;n++){let d=8+6*n,h=e.getUint32(d,!0),f=o[d+4],l=o[d+5],i=m+f*h;if(!f||!h||i>r.length)throw Error("Invalid mesh section");for(let x=0;x<f;x++){let g=0;for(let k=m+x;k<i;k+=f)g=o[a++]+(l?g:0)&255,r[k]=g}m=i}if(a!==o.length)throw Error("Incomplete mesh");return r.buffer}var Gt={minX:-2.5,maxX:3.6,minZ:-1.95,maxZ:4.45},se=(t,e,o)=>Math.max(e,Math.min(o,t)),h1=()=>({x:0,z:-.58,angle:0,distance:0,speed:0,turn:0,blade:!0}),ka=t=>({x:t.x+1.05*Math.sin(t.angle),z:t.z+1.05*Math.cos(t.angle)}),lo=.23,La=(t,e=lo)=>({x:se(t.x,Gt.minX+e,Gt.maxX-e),z:se(t.z,Gt.minZ+e,Gt.maxZ-e)});function f1(t,e,o){let c=ka(t),a=t.angle,r=0;if(e){let{x:Z,z:_}=e,P=Z>0?Gt.maxX-c.x:c.x-Gt.minX,O=_>0?Gt.maxZ-c.z:c.z-Gt.minZ,Q=e.power>0?1:0,$=Z*(1-Q*se(1-(P-lo)/.28,0,1)**2),et=_*(1-Q*se(1-(O-lo)/.28,0,1)**2),B=Math.hypot(Z,_),J=Math.hypot($,et);J>.03*B&&(a=Math.atan2($,et),r=e.power*J/B)}let n=Math.atan2(Math.sin(a-t.angle),Math.cos(a-t.angle)),m=t.turn*n>0?Math.abs(t.turn):0,d=Math.min(2.28,m+16*o)*o,h=se(n*(1-Math.exp(-17.5*o)),-d,d);t.angle+=h,t.turn=h/o;let f=e?.keyboard&&r>0,l=f&&Math.abs(n-h)<.12,i=f&&!l?0:1.08*r*Math.max(0,Math.cos(n));t.speed+=se(i-t.speed,-5.4*o,3.6*o);let x=Math.sin(t.angle),g=Math.cos(t.angle),k=l?Math.sin(a):x,z=l?Math.cos(a):g,T=La({x:c.x+t.speed*k*o,z:c.z+t.speed*z*o});T.x=se(T.x,Gt.minX+.04+1.05*x,Gt.maxX-.04+1.05*x),T.z=se(T.z,Gt.minZ+.04+1.05*g,Gt.maxZ-.04+1.05*g);let K=Math.hypot(T.x-c.x,T.z-c.z);t.distance+=K,t.speed=Math.min(t.speed,K/o),t.x=T.x-1.05*x,t.z=T.z-1.05*g}var qa=t=>t&1?-(t+1>>1):t>>1,ho=class{constructor(e,o){this.b=e,this.at=o}take(e){let o=this.b,c=new Int32Array(e),a=o[this.at],r=this.at+1;this.at=r+e;for(let n=0;n<e;n++)c[n]=o[r+n];if(a&1){let n=this.at;this.at+=e;for(let m=0;m<e;m++)c[m]|=o[n+m]<<8}if(!(a&2))for(let n=0;n<e;n++)c[n]=qa(c[n]);return c}plain(e){let o=this.b.subarray(this.at,this.at+e);return this.at+=e,o}},Zo=(t,e)=>e===2?new Uint16Array(t):e===4?new Uint32Array(t):new Uint8Array(t);function Ta(t,e,o){let c=t.plain(e),a=t.take(1)[0],r=new Uint32Array(3*e),n=new Int32Array(3*o),m=new Uint8Array(o),d=new Int32Array(16),h=new Int32Array(16),f=new Int32Array(16),l=t.take(e-a),i=t.take(3*a),x=0,g=0,k=0,z=0,T=-1,K=(Z,_,P)=>{g=g+1&15,d[g]=Z,h[g]=_,f[g]=P};for(let Z=0;Z<e;Z++){let _,P,O,Q=c[Z];if(Q<15){let $=g-Q&15;_=h[$],P=d[$];let et=f[$],B=l[k++];B?O=x-B:(O=x++,m[O]=2,n[3*O]=_,n[3*O+1]=P,n[3*O+2]=et),K(P,O,_),K(O,_,P)}else{let $=[0,0,0],et=-1;for(let B=0;B<3;B++){let J=i[z++];J&&($[B]=x-J,et<0&&(et=$[B]))}z-=3;for(let B=0;B<3;B++){if(i[z++])continue;let J=$[B]=x++;et<0?(m[J]=0,n[3*J]=T,T=J):(m[J]=1,n[3*J]=et),et=J}[_,P,O]=$,K(_,P,O),K(P,O,_),K(O,_,P)}r[3*Z]=_,r[3*Z+1]=P,r[3*Z+2]=O}return{ix:r,back:n,kind:m}}function Aa(t,e,o){let{nv:c,nt:a}=e,{ix:r,back:n,kind:m}=Ta(t,a,c),d=Zo(o,e.ix[1]),h=e.ix[0]/e.ix[1];for(let x=0,g=0,k=0;x<3*a;x++)e.base&&g<e.base.length&&x===e.base[g][0]&&(k=e.base[g++][1]),d[h+x]=r[x]-k;let f=[0,0,0];for(let x=0;x<c;x++)f[m[x]]++;let l=[new Uint32Array(f[0]),new Uint32Array(f[1]),new Uint32Array(f[2])],i=[0,0,0];for(let x=0;x<c;x++)l[m[x]][i[m[x]]++]=x;for(let x of e.of){let g=new Int32Array(c*x.c),k=new Int32Array(c*x.c),z=x.c;for(let T=0;T<z;T++)for(let K=0;K<3;K++){let Z=l[K],_=t.take(Z.length);for(let P=0;P<Z.length;P++)k[Z[P]*z+T]=_[P]}for(let T=0;T<c;T++){let K=n[3*T];if(K<0){for(let Z=0;Z<z;Z++)g[T*z+Z]=k[T*z+Z];continue}if(m[T]===2&&!x.flat){let Z=n[3*T+1],_=n[3*T+2];for(let P=0;P<z;P++)g[T*z+P]=g[K*z+P]+g[Z*z+P]-g[_*z+P]+k[T*z+P]}else if(m[T]===2&&x.flat>1){let Z=n[3*T+1];for(let _=0;_<z;_++)g[T*z+_]=(g[K*z+_]+g[Z*z+_]>>1)+k[T*z+_]}else for(let Z=0;Z<z;Z++)g[T*z+Z]=g[K*z+Z]+k[T*z+Z]}Oo(g,c,x,o)}}function Oo(t,e,o,c){if(o.green)for(let d=0;d<e;d++){let h=t[3*d],f=t[3*d+1],l=t[3*d+2];t[3*d]=h+f,t[3*d+1]=h,t[3*d+2]=h+l}if(o.oct){let d=new Int8Array(c),h=2/o.top;for(let f=0;f<e;f++){let l=t[2*f]*h-1,i=t[2*f+1]*h-1,x=1-Math.abs(l)-Math.abs(i);if(x<0){let z=(1-Math.abs(i))*(l<0?-1:1);i=(1-Math.abs(l))*(i<0?-1:1),l=z}let g=127/Math.hypot(l,i,x),k=o.at+f*o.st;d[k]=Math.round(l*g),d[k+1]=Math.round(i*g),d[k+2]=Math.round(x*g)}return}if(o.dict){let d=new Float32Array(c),h=o.st>>2,f=o.at>>2,l=o.c;for(let i=0;i<l;i++){let x=Float32Array.from(o.dict[i]);for(let g=0;g<e;g++)d[f+g*h+i]=x[t[g*l+i]]}return}if(o.lo){let d=new Float32Array(c),h=o.st>>2,f=o.at>>2,l=o.c;for(let i=0;i<l;i++){let x=o.lo[i],g=(o.hi[i]-x)/o.top;for(let k=0;k<e;k++)d[f+k*h+i]=x+t[k*l+i]*g}return}let a=Zo(c,o.w),r=o.st/o.w,n=o.at/o.w,m=o.c;for(let d=0;d<m;d++){let h=o.scale?.[d]??o.scale??o.max/o.top;for(let f=0;f<e;f++)a[n+f*r+d]=h===1?t[f*m+d]:Math.round(t[f*m+d]*h)}}function Sa(t,e,o){let c=new Int32Array(e.n*e.c);for(let a=0;a<e.c;a++){let r=t.take(e.n),n=0;for(let m=0;m<e.n;m++)c[m*e.c+a]=e.alone?r[m]:n+=r[m]}Oo(c,e.n,e,o)}function Pa(t,e,o){let{w:c,h:a,at:r}=e,n=e.table&&new Uint16Array(e.table),m=n?new Uint16Array(o,r,c*a):new Int8Array(o),d=new Int32Array(c*a),h=t.take(c*a);for(let f=0,l=0;f<a;f++)for(let i=0;i<c;i++,l++){let x=i?d[l-1]:f?d[l-c]:0,g=f?d[l-c]:x,k=i&&f?d[l-c-1]:g,z=x>g?x:g,T=x>g?g:x;d[l]=h[l]+(k>=z?T:k<=T?z:x+g-k),n?m[l]=n[d[l]]:m[r+l*e.st]=d[l]*e.scale}}function Fa(t){let e=[],o=[[0,t-1]];for(;o.length;){let c=[];for(let[a,r]of o)if(r-a>1){let n=a+r>>1;e.push([n,a,r]),c.push([a,n],[n,r])}o=c}return e}function Ha(t){let e=[0,t-1],o=[];for(let[c,a,r]of Fa(t)){let n=-1,m=-1;for(let g of e)g<a&&g>n&&(n=g),g>r&&(m<0||g<m)&&(m=g);let d=r-a,h=(c-a)/d,f=2*h**3-3*h*h+1,l=1-f,i=(h**3-2*h*h+h)*d,x=(h**3-h*h)*d;o.push({c,a,b:r,l:n,r:m,w:d,A:f,B:l,G:i,H:x}),e.push(c)}return o}var Da=(t,e)=>{let o=e(t.a),c=e(t.b),a=t.l>=0?(c-e(t.l))/(t.b-t.l):(c-o)/t.w,r=t.r>=0?(e(t.r)-o)/(t.r-t.a):(c-o)/t.w;return t.A*o+t.B*c+t.G*a+t.H*r};function Xa(t,e,o){let{n:c,K:a,c:r,lo:n,step:m,at:d}=e,h=new Float32Array(o,d,c*a*r),f=Ha(a);for(let l=0;l<r;l++){let i=t.take(c),x=t.take(c),g=0,k=0;for(let z=0;z<c;z++)g+=i[z],k+=x[z],h[z*a*r+l]=n[l]+g*m[0],h[(z*a+a-1)*r+l]=n[l]+(g+k)*m[0]}for(let l of f){let i=m[Math.min(m.length-1,Math.max(0,Math.round(Math.log2((a-1)/l.w))))];for(let x=0;x<r;x++){let g=t.take(c);for(let k=0;k<c;k++){let z=k*a;h[(z+l.c)*r+x]=Da(l,T=>h[(z+T)*r+x])+g[k]*i}}}}function Na(t,e,o){let c=new Uint8Array(o),a=e.at+7;for(let r=0;r<e.n;r++)a=Math.imul(1664525,a)+1013904223>>>0,c[e.at+r*e.st]=a>>>24}var Ua={mesh:Aa,row:Sa,map:Pa,hairs:Xa,chance:Na,raw(t,e,o){new Uint8Array(o,e.at,e.n).set(t.plain(e.n))}};function Pe(t){if(t.byteLength<12||new Uint32Array(t,0,1)[0]!==827805517)return{buffer:t,info:null};let e=new Uint32Array(t,4,1)[0],o=JSON.parse(new TextDecoder().decode(new Uint8Array(t,8,e))),c=new ArrayBuffer(o.size),a=new ho(new Uint8Array(t),8+e);for(let r of o.do)Ua[r.is](a,r,c);return{buffer:c,info:o.info||null}}async function Fe(t){let e=new Uint8Array(t,0,Math.min(2,t.byteLength));return e[0]===31&&e[1]===139?new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t}var po=async t=>{let e=await fetch(t);if(!e.ok)throw Error("Missing "+t);return Pe(await Fe(await e.arrayBuffer())).buffer};async function x1(t,{flip:e=!0,mips:o=!0,filter:c=Ct}={}){let a=await fetch(t);if(!a.ok)throw Error("Missing "+t);let r=await createImageBitmap(await a.blob(),{imageOrientation:e?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),n=new Ze(r);return n.flipY=!1,n.colorSpace=Be,n.generateMipmaps=o,n.minFilter=o?$t:c,n.magFilter=c,n.anisotropy=4,n.onUpdate=()=>{n.onUpdate=null,r.close()},n.needsUpdate=!0,n}function w1(t,e,o,c,a=!0,r=Ct){let n=new Uint16Array(t);if(a){let d=e*c,h=new Uint16Array(n.length);for(let f=0;f<o;f++)h.set(n.subarray(f*d,(f+1)*d),(o-1-f)*d);n=h}let m=new ne(n,e,o,c===4?qe:Uo,ue);return m.minFilter=m.magFilter=r,m.onUpdate=()=>{m.onUpdate=null,m.image.data=null},m.needsUpdate=!0,m}var Ca=`
uniform sampler2D cookieMap;uniform vec3 cookieC,cookieR,cookieU;uniform float cookieS,cookieT;
float sunThrough(vec3 p,float lod){vec3 d=p-cookieC;vec2 uv=.5+vec2(dot(d,cookieR),dot(d,cookieU))/cookieS;
 uv+=vec2(sin(cookieT*.9+uv.y*31.),cos(cookieT*.7+uv.x*27.))*.0011;
 float a=textureLod(cookieMap,uv,lod).r*.4+textureLod(cookieMap,uv+vec2(.0021,.0009),lod).r*.2+textureLod(cookieMap,uv-vec2(.0017,.0013),lod).r*.2+textureLod(cookieMap,uv+vec2(-.0008,.0022),lod).r*.2;return a;}
`;function b1(t,e){let o=t.cookie,c=a=>new Ft(...a);return{cookieMap:{value:e},cookieC:{value:c(o.center)},cookieR:{value:c(o.right)},cookieU:{value:c(o.up)},cookieS:{value:o.size},cookieT:{value:0},grassAt:{value:new Ut(0,0,0,1)},grassTop:{value:new Rt(.05,.05)}}}var Io=`vec3 packHDR(vec3 c){return c/(1.+max(c.r,max(c.g,c.b))*.35);}vec3 openHDR(vec3 c){return c/max(.004,1.-max(c.r,max(c.g,c.b))*.35);}
`,Ra="7.2",ja=`
float h31(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ridge3(vec3 p){float m=2.*vn3(p)-1.,n=1.-sqrt(m*m+.045);return n*n*1.25;}
`,fo="vec3 headP=position;if(actorPart>5.5){float k=smoothstep(1.455,1.545,position.y)*.045;headP=vec3(0.,1.47,.075)+(position-vec3(0.,1.47,.075))*(1.-k);}vec3 transformed = actorPoint(headP);",Ea=`
uniform vec4 grassAt;uniform vec2 grassTop;float gLow=1.;
float amongBlades(vec3 p){float H=mix(grassTop.x,grassTop.y,smoothstep(.80,1.20,dot(p.xz-grassAt.xy,grassAt.zw)));if(p.y>H)return 1.;float d=min(1.,1.-p.y/H),f=1.-exp(-4.*d*d);gLow=mix(1.,.24,d*sqrt(d));
 vec2 q=vec2(dot(p,cookieR),dot(p,cookieU));q.x+=.22*q.y*(vn3(vec3(q*19.,7.))-.5);float n=.62*vn3(vec3(q.x*210.,q.y*24.,3.))+.38*vn3(vec3(q.x*430.,q.y*40.,11.));return mix(smoothstep(f-.13,f+.13,(n-.5)*1.7+.5),1.-f,mix(.95,.35,smoothstep(.1,.6,f)));}
`;function He(t,e,o){Object.assign(t.uniforms,e),t.fragmentShader=Io+Ca+ja+(o?Ea:"")+`vec3 gSun=vec3(0.);vec3 gSunDir=vec3(0.,1.,0.);
`+t.fragmentShader.replace("#include <lights_fragment_begin>",We.lights_fragment_begin.replace(/RE_Direct\( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight \);(?![\s\S]*RE_Direct\( directLight)/,c=>c).replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
      {vec3 wp=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xyz;directLight.color*=sunThrough(wp,2.2)${o?"*amongBlades(wp)":""};}`).replace(/(#pragma unroll_loop_start\s*for \( int i = 0; i < NUM_DIR_LIGHTS[\s\S]*?)(RE_Direct\()/,`$1 gSun=directLight.color;gSunDir=directLight.direction;
$2`)).replace("#include <lights_fragment_end>",c=>c+(o?`
reflectedLight.indirectDiffuse*=gLow*mix(vec3(.72,1.,.42),vec3(1.),gLow);reflectedLight.indirectSpecular*=gLow*gLow;`:"")).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
gl_FragColor.rgb=packHDR(max(gl_FragColor.rgb,vec3(0.)));`)}function y1(t,e){let o=new Set;t.traverse(c=>{if(!c.isMesh)return;c.castShadow=c.receiveShadow=!0;let a=c.material;if(o.has(a))return;o.add(a);let r=a.onBeforeCompile;a.envMapIntensity=1,a.onBeforeCompile=(n,m)=>{r.call(a,n,m),n.fragmentShader=n.fragmentShader.replace(/\/\/ Height above the lawn, depth and lateral offset[\s\S]*?#include <opaque_fragment>/,`
        outgoingLight*=mix(1.,vFinish.b,.82);
        #include <opaque_fragment>`),n.fragmentShader=n.fragmentShader.replace("float roughnessFactor = vFinish.r;",`
        float red=smoothstep(.10,.30,diffuseColor.r-diffuseColor.g);
        float grime=vn3(vBody*vec3(34.,41.,37.))*.6+vn3(vBody*131.)*.4;
        float low=1.-smoothstep(.10,.27,vBody.x);
        float roughnessFactor=mix(vFinish.r,.24+.18*grime,red);
        roughnessFactor=clamp(roughnessFactor+(grime-.45)*.20+low*.22,.12,1.);
        // Dust and dried clippings collect near the ground.
        float soil=low*smoothstep(.42,.66,grime);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.088,.032),soil*.55);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.82,.55,.60),red);
      `),He(n,e,!0)},a.customProgramCacheKey=()=>"mower-next",a.needsUpdate=!0})}var Bt=(t,e,o)=>{let c=Math.min(1,Math.max(0,(o-t)/(e-t)));return c*c*(3-2*c)};async function z1(t){let e=await po(new URL("./wear.bin",new URL("../shared/look.js",import.meta.url).href)),o=new Uint32Array(e,0,4),[c,a,r,n]=o,m=16,d=new Int16Array(e,m,r*3);m+=r*6;let h=new Int16Array(e,m,n*3);m+=n*6;let f=new Int8Array(e,m,r*3);m+=r*3;let l=new Uint8Array(e,m,r);m+=r;let i=new Uint8Array(e,m,r);m+=r;let x=new Uint8Array(e,m,a),g;t.group.traverse(I=>{I.isMesh&&I.geometry.attributes.actorPart&&(g=I)});let k=g.geometry,z=k.attributes,T=k.index.array,K=z.actorPart.array,Z=z.color.array,_=new Uint8Array(K.length),P=[],O=I=>Z[3*I]>=0&&Z[3*I+1]>=0&&Z[3*I+2]>=0;for(let I=0;I<T.length;I+=3){let st=T[I],Y=T[I+1],lt=T[I+2],dt=K[st];(dt===1||dt===2)&&O(st)&&O(Y)&&O(lt)||(P.push(st,Y,lt),_[st]=_[Y]=_[lt]=1)}let Q=new Uint32Array(K.length),$=0,et=[];for(let I=0;I<_.length;I++)_[I]&&(Q[I]=$++,et.push(I));if($!==c)throw Error("Figure and garment do not match "+$+" "+c);let B=24,J=8,C=2*B*J,v=$+r+C,X=new Float32Array(v*3),j=new Int8Array(v*3),ot=new Float32Array(v*3),at=new Uint8Array(v),it=new Int8Array(v*3),ft=new Uint8Array(v).fill(255),wt=0;et.forEach((I,st)=>{for(let Y=0;Y<3;Y++)X[3*st+Y]=z.position.array[3*I+Y],j[3*st+Y]=z.normal.array[3*I+Y],ot[3*st+Y]=Z[3*I+Y],it[3*st+Y]=z.strand.array[3*I+Y];if(at[st]=K[I],K[I]===3||K[I]===4){let Y=K[I]===3?1:-1,lt=Math.min(1,Math.max(0,(X[3*st+1]-.074)/.025)),dt=1-.24*lt*lt*(3-2*lt);X[3*st]=.1*Y+(X[3*st]-.1*Y)*dt,X[3*st+2]=-.169*Y+(X[3*st+2]+.169*Y)*dt}K[I]!==7&&(ft[st]=x[wt++])});for(let I=0;I<3;I++){let st=0;for(let Y=0;Y<r;Y++)st+=d[I*r+Y],X[3*($+Y)+I]=st/16e3,j[3*($+Y)+I]=f[I*r+Y],ot[3*($+Y)+I]=.5}{let I=m+a;if(e.byteLength>=I+3*r){let st=new Uint8Array(e,I,r),Y=new Int8Array(e,I+r,r),lt=new Int8Array(e,I+2*r,r);for(let dt=0;dt<r;dt++)ot.set([st[dt]/2e3,.1+Y[dt]/2e3,lt[dt]>126?3:lt[dt]<-126?.5:1+lt[dt]/1e3],3*($+dt))}}for(let I=0;I<r;I++)if(l[I]===1){let st=3*($+I),Y=Math.min(1,Math.max(0,(1.27-X[st+1])/.42)),lt=X[st+2]-.07;lt>0&&Y>0&&(X[st+2]=.07+lt*(1-.46*Y*Y*(3-2*Y)),j[st+1]=Math.max(-127,j[st+1]-.3*Y*(1-Y)*4*Math.max(0,j[st+2])))}{let I=(q,N)=>{let H=Math.min(q.length-1.001,Math.max(0,N/.05-1)),A=Math.floor(H),G=H-A,b=q[Math.max(0,A-1)],s=q[A],p=q[A+1],y=q[Math.min(q.length-1,A+2)];return s+.5*G*(p-b+G*(2*b-5*s+4*p-y+G*(3*(s-p)+y-b)))},st=[.01,.01,.012,.015,.02,.024,.027,.028,.028,.026,.021,.017,.013,.002,0,0,0,0],Y=[.008,.007,.006,.006,.006,.006,.006,.006,.006,.005,.004,.003,.002,0,0,0,0,0],lt=[.195,.202,.209,.216,.2225,.229,.238,.245,.25,.251,.25,.247,.2435,.238,.232,.219,.202,.181],dt=[.187,.188,.189,.19,.191,.192,.196,.2,.203,.206,.208,.21,.211,.211,.209,.205,.199,.189],L=[[-.185,-.175,-.162,-.148,-.1355,-.124,-.113,-.101,-.0905,-.0805,-.0685,-.053,-.0365,-.02,-.0075,.009,.0155,.0195],[.1435,.161,.1555,.1465,.138,.1295,.1215,.114,.107,.098,.0865,.0745,.06,.042,.023,.0155,.0165,.0205]],u=(q,N,H)=>{let A=q<0?-1:1,G=Math.abs(q),b=I(st,N),s=I(lt,N),p=I(Y,N),y=I(dt,N),w=G<b?G*p/Math.max(b,1e-6):p+(G-b)*(y-p)/(s-b),M=I(L[A>0?0:1],N),D=1-.16*Bt(.1,.4,N)*(1-Bt(.58,.78,N)),S=(1-Bt(0,.2,G))*(N<.7?Bt(.3,.7,N):1-Bt(.7,.91,N)),F=Bt(.75,.835,N);return[A*w*(1-.05*F),N-.055*S,(E=>E-(E>.03?(E-.03)*.3*F:0))(M+(H-M)*D)]},U=.002;for(let q=0;q<r;q++)if(l[q]===2){let N=3*($+q),H=X[N],A=X[N+1],G=X[N+2],b=u(H,A,G),s=[[U,0,0],[0,U,0],[0,0,U]].map(([R,W,nt])=>{let ht=H<0?-1:1,gt=u(H+R*ht,A+W,G+nt);return[(gt[0]-b[0])/U*(R?ht:1),(gt[1]-b[1])/U*(R?ht:1),(gt[2]-b[2])/U*(R?ht:1)]}),[p,y,w]=s,M=(R,W)=>[R[1]*W[2]-R[2]*W[1],R[2]*W[0]-R[0]*W[2],R[0]*W[1]-R[1]*W[0]],D=M(y,w),S=M(w,p),F=M(p,y),E=[0,1,2].map(R=>D[R]*j[N]+S[R]*j[N+1]+F[R]*j[N+2]),tt=Math.hypot(...E)||1;X.set(b,N),j.set(E.map(R=>Math.round(126*R/tt)),N);let rt=(1-Bt(.03,.12,Math.abs(b[0])))*Bt(.52,.62,b[1])*(1-Bt(.74,.84,b[1]));i[q]=Math.round(i[q]+(Math.max(i[q],150)-i[q])*rt*.7)}}at.set(l,$),ft.set(i,$);let vt=new Uint32Array(P.length+n*3+2*B*(J-1)*6);for(let I=0;I<P.length;I++)vt[I]=Q[P[I]];let ct=0;for(let I=0;I<n*3;I++)ct=ct+h[I]<<16>>>16,vt[P.length+I]=$+ct;{let I=new Map,st=new Int32Array(r).fill(-1),Y=[],lt=[],dt=[];for(let H=0;H<r;H++){let A=3*($+H),G=X[A],b=X[A+1],s=X[A+2],p=Math.abs(G);if(l[H]!==2||p>=.105||b<=.42||b>=.7)continue;let y=(1-Bt(.055,.105,p))*Bt(.42,.52,b)*(1-Bt(.655,.7,b)),w=(Math.round(G*4e3)+4096)*67108864+Math.round(b*4e3)*8192+Math.round(s*4e3)+4096,M=I.get(w);M===void 0&&(I.set(w,M=Y.length),Y.push(y),lt.push(G,b,s)),st[H]=M}for(let H=P.length,A=H+n*3;H<A;H+=3){let G=st[vt[H]-$],b=st[vt[H+1]-$],s=st[vt[H+2]-$];G>=0&&b>=0&&s>=0&&dt.push(3*G,3*b,3*s)}let L=Y.length,u=Int32Array.from(dt),U=Float32Array.from(lt),q=new Float32Array(3*L),N=new Uint8Array(L);for(let H of u)N[H/3]+=2;for(let H=0;H<30;H++){q.fill(0);for(let A=0;A<u.length;A+=3){let G=u[A],b=u[A+1],s=u[A+2];for(let p=0;p<3;p++){let y=U[G+p],w=U[b+p],M=U[s+p];q[G+p]+=w+M,q[b+p]+=y+M,q[s+p]+=y+w}}for(let A=0,G=0;A<L;A++,G+=3)if(N[A]>7){let b=.7*Y[A];U[G]+=b*(q[G]/N[A]-U[G]),U[G+1]+=b*(q[G+1]/N[A]-U[G+1]),U[G+2]+=b*(q[G+2]/N[A]-U[G+2])}}q.fill(0);for(let H=0;H<u.length;H+=3){let A=u[H],G=u[H+1],b=u[H+2],s=U[G]-U[A],p=U[G+1]-U[A+1],y=U[G+2]-U[A+2],w=U[b]-U[A],M=U[b+1]-U[A+1],D=U[b+2]-U[A+2];for(let S of[A,G,b])q[S]+=p*D-y*M,q[S+1]+=y*w-s*D,q[S+2]+=s*M-p*w}for(let H=0;H<r;H++)if(st[H]>=0){let A=3*st[H],G=3*($+H),b=Math.hypot(q[A],q[A+1],q[A+2])||1,s=Math.min(1,1.4*Y[st[H]]),p=((U[A]-lt[A])*q[A]+(U[A+1]-lt[A+1])*q[A+1]+(U[A+2]-lt[A+2])*q[A+2])/(b*b),y=[0,1,2].map(M=>j[G+M]*(1-s)+126*s*q[A+M]/b),w=Math.hypot(...y)||1;for(let M=0;M<3;M++)X[G+M]=lt[A+M]+p*q[A+M],j[G+M]=Math.round(126*y[M]/w)}}{let I=$+r,st=P.length+n*3;for(let Y of[1,-1]){let lt=.1*Y,dt=.012-.17*Y;for(let L=0;L<J;L++){let u=.07+.066*L/(J-1),U=.031-.007*Math.max(0,(u-.105)/.031),q=U+.012*Math.max(0,1-(u-.07)/.05)+.004;for(let N=0;N<B;N++){let H=N/B*2*Math.PI,A=I+L*B+N;if(X.set([lt+U*Math.cos(H),u,dt+q*Math.sin(H)],3*A),j.set([Math.round(126*Math.cos(H)),0,Math.round(126*Math.sin(H))],3*A),ot.set([.8,.79,.76],3*A),at[A]=Y>0?3:4,ft[A]=Math.round(255*(.62-.45*L/(J-1))),L<J-1){let G=I+L*B+(N+1)%B;vt.set([A,A+B,G,G,A+B,G+B],st),st+=6}}}I+=B*J}}let ut=new Jt;if(ut.setAttribute("position",new Mt(X,3)),ut.setAttribute("normal",new Mt(j,3,!0)),ut.setAttribute("color",new Mt(ot,3)),ut.setAttribute("actorPart",new Mt(at,1)),ut.setAttribute("strand",new Mt(it,3,!0)),ut.setAttribute("occl",new Mt(ft,1,!0)),ut.setIndex(new Mt(vt,1)),ut.boundingSphere=k.boundingSphere,g.geometry=ut,k.dispose(),t.dressed=!0,e.byteLength>=m+a+3*r){let I=new Int8Array(e,m+a+2*r,r),st=new Float32Array(at);for(let Y=0;Y<r;Y++)l[Y]===1&&(st[$+Y]=.9*Math.max(0,I[Y])/126);for(let Y=0;Y<r;Y++)if(l[Y]===1){let lt=3*($+Y),dt=st[$+Y]/.9,L=X[lt+1],u=Se(X[lt],L,X[lt+2],dt);X[lt]=u[0]*(1+.11*(1-dt)*(1-Bt(.84,1.2,L))),X[lt+1]=u[1]}for(let Y=0;Y<$;Y++)if(at[Y]===5||at[Y]===1){let lt=3*Y,dt=Se(X[lt],X[lt+1],X[lt+2],at[Y]===5?1:0);X[lt]=dt[0],X[lt+1]=dt[1]}ut.setAttribute("actorPart",new Mt(st,1))}}var Va="if(actorPart>6.5){float d=1.66-headP.y;if(d>0.)headP.y=1.66-(d<.1?d-1.2*d*d:.088+.76*(d-.1));}",Ba=`
            // Pigment only, matched to the arms, then lit by the garden.
            vec3 skin=max(outgoingLight,vec3(0.));float near=1.-smoothstep(.0006,.0030,span);
            skin=pow(skin,vec3(.92))*vec3(.86,1.02,.94);skin*=1.+(vn3(q*1150.)-.5)*.10*near;
            vec3 irr=keep/max(diffuseColor.rgb,vec3(.03));
            float nl=dot(normal,L);vec3 bleed=vec3(smoothstep(-.42,.5,nl),smoothstep(-.20,.5,nl),smoothstep(-.12,.5,nl))-smoothstep(0.,.5,nl);
            vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
            outgoingLight=skin*(irr+sunE*max(bleed,0.)*vec3(.30,.32,.36))+sp*.8;`,Za=`
float gSewn=1.;
float row(float d,float w){d/=w;return exp(-d*d);}
// Patch pocket on the seat: metres inside its edge, negative outside.
float pocket(vec3 c,vec3 q){if(c.b>1.09||c.b<.90||q.z>.02)return -1.;float u=abs(c.b-1.002),y=.828-q.y;return min(min(.0675-.035*y-u,y),(.142-y-.30*u)*.95);}
// Height of the cloth's own detail in metres.
float sewnH(vec3 c,vec3 q,float kind,float span){
  float near=1.-smoothstep(.0011,.0034,span),fine=1.-smoothstep(.0003,.0012,span),s=c.g-.1,h=c.r,H=0.,w=max(.0008,span*.95),e=max(.0012,span*1.2);near*=.0008/w*.5+.5;
  if(kind<1.5){
    // Knit wales run down the cloth; the hem is turned up and stitched with a twin needle, which ropes it a little.
    H+=(vn3(q*vec3(1050.,330.,1050.))-.5)*.000036*fine;
    float band=1.-smoothstep(.0205-e,.0205+e*.5,h);
    H+=near*(.00055*band+.0009*band*(vn3(q*vec3(95.,30.,95.)+5.)-.5)-.00040*(row(h-.0205,w)+row(h-.0172,w)));
    H+=near*(-.0007*row(s,w*1.5)+.00036*smoothstep(0.,e,s)*(1.-smoothstep(.0055,.0085,s))+.0006*(vn3(q*150.)-.5)*row(s,.010));
  }else{
    // Twill: a fine diagonal rib.
    float t=(q.x+q.z)*.7+q.y;H+=(.5+.5*sin(t*3900.))*.000035*fine+(vn3(q*vec3(420.,900.,420.))-.5)*.00005*fine;
    float band=1.-smoothstep(.0278-e,.0278+e*.5,h);
    H+=near*(.0008*band+.0011*band*(vn3(q*vec3(70.,26.,70.)+9.)-.5)-.0005*row(h-.0262,w));
    H+=near*(-.0006*row(s,w*1.5)+.0004*smoothstep(0.,e,s)*(1.-smoothstep(.0085,.0112,s))-.00024*(row(s-.0022,w)+row(s-.0082,w))+.0005*(vn3(q*120.)-.5)*row(s-.004,.011));
    float d=pocket(c,q);if(d>-.03)H+=near*(.0010*smoothstep(-e*.5,e*.5,d)-.00042*(row(d-.0026,w)+row(d-.0086,w))-.00040*row(.828-q.y-.024,w)*step(0.,d)+.0009*(vn3(q*110.+3.)-.5)*row(d-.004,.012));
  }
  return H;
}
// Seen from further away the relief is thinner than a pixel; what is left of it is a soft line.
float sewnShade(vec3 c,vec3 q,float kind,float span){
  float w=max(span*.62,.0013),k=.0013/w,s=c.g-.1,h=c.r,D;
  if(kind<1.5)D=.30*row(s,w)+.20*row(h-.0205,w)+.12*row(h-.0172,w);
  else{D=.52*row(s,w)+.26*row(h-.0272,w);float d=pocket(c,q);if(d>-.02)D+=.50*row(d,w)+.22*(row(d-.0084,w)+row(.828-q.y-.024,w)*step(0.,d));}
  return 1.-min(.6,D*k);
}
`;function M1(t,e,o,c=!1){t.traverse(a=>{if(!a.isMesh||!a.material.isMeshStandardMaterial)return;let r=a.material,n=r.onBeforeCompile,m=`vec3(${o.map(h=>h.toFixed(5)).join(",")})`;r.onBeforeCompile=(h,f)=>{n.call(r,h,f);let l=g=>g.replaceAll("vec3(.891,.3896,-.2332)",m),i=[/outgoingLight\*=(1\.\+\(\.081\*stitch[^;]+);/,/outgoingLight\*=(\.86\+\.15\*smoothstep[^;]+);/,/outgoingLight\*=(1\.-\.13\*\(1\.-smoothstep\(\.012[^;]+);/,/outgoingLight\*=(1\.\+band\*[^;]+);/,/outgoingLight\*=(1\.-\(\.082[^;]+);/,/outgoingLight\*=(1\.-\.105\*sideSeam[^;]+);/,/outgoingLight\*=(1\.\+back\*\([^;]+);/,/outgoingLight\*=(1\.\+outside\*[^;]+);/,/outgoingLight\*=(\(1\.\+\.11\*litSide[^;]+);/],x=0;for(let g of i)h.fragmentShader=h.fragmentShader.replace(g,(k,z)=>(x++,`{float dt=${z};outgoingLight*=dt;pbr*=${c&&x>3?"1.":"dt"};}`));if(x!==i.length&&console.warn("Fabric detail missing",x),h.vertexShader=l(h.vertexShader).replace("vec3 transformed = actorPoint(position);",fo),h.fragmentShader=l(h.fragmentShader),h.vertexShader=`varying vec3 vHairT;
`+h.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vHairT=vec3(0.);if(actorPart>6.5)vHairT=normalize(mat3(modelViewMatrix)*orientHair095(strand,position.y)+1e-5);`),h.vertexShader=`varying float vUp;
`+h.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vUp=actorPart>2.5&&actorPart<4.5?smoothstep(.01,.06,transformed.y-position.y):0.;`),h.fragmentShader=`varying float vUp;varying vec3 vHairT;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        float kindN=vCloth.w;vec3 qN=vCloth.xyz;float spanN=length(fwidth(qN));
        if(kindN<1.5){diffuseColor.rgb=vec3(.535,.525,.50)*(.93+.10*vn3(qN*9.));}
        else if(kindN<2.5){float wear=vn3(qN*vec3(13.,8.,13.))*.65+vn3(qN*37.)*.35;diffuseColor.rgb=mix(vec3(.080,.041,.023),vec3(.140,.077,.044),wear);}
        else if(kindN<4.5){float sole=1.-smoothstep(.018,.028,qN.y);float scuff=vn3(qN*41.)*.45+vn3(qN*103.+7.)*.35+vn3(qN*230.)*.2;diffuseColor.rgb=mix(vec3(.43,.42,.39),vec3(.36,.335,.29),sole);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.225,.075),smoothstep(.45,.8,scuff)*(1.-smoothstep(.02,.075,qN.y))*.62);diffuseColor.rgb*=mix(vec3(.74,.76,.62),vec3(1.),max(vUp,smoothstep(.0,.055,qN.y+.012*(scuff-.5))));}
        else if(kindN<5.5&&vFibre>.5){float p=vn3(qN*160.)*.5+vn3(qN*47.)*.5;diffuseColor.rgb=vec3(.42,.215,.128)*(.84+.32*p);}
        else if(kindN>6.5){diffuseColor.rgb=vec3(.030,.0165,.0098)*(.6+.9*clamp(vComb,0.,1.));}`).replace("#include <roughnessmap_fragment>",`float roughnessFactor=roughness;
        if(kindN<2.5)roughnessFactor=.94;else if(kindN<4.5)roughnessFactor=.72;else if(kindN<5.5)roughnessFactor=vFibre>.5?.52:.27;else if(kindN<6.5)roughnessFactor=.50;else roughnessFactor=.62;`).replace("#include <metalnessmap_fragment>","float metalnessFactor=(kindN>4.5&&kindN<5.5&&vFibre<-.5)?1.:0.;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(kindN<2.5){
          // Compression and drag folds in rest space, with the weave under them.
          vec3 p=qN;float H;
          if(kindN<1.5){
            float low=1.-smoothstep(.86,1.16,p.y),arm=smoothstep(.16,.22,abs(p.x));
            vec3 w=vec3(vn3(p*5.1),vn3(p*5.1+7.),vn3(p*5.1+13.))-.5;
            float drag=ridge3((p+w*.10)*vec3(7.5,3.6,7.5)+vec3(abs(p.x)*3.+p.y*2.6,0.,0.));
            float bunch=ridge3((p+w*.13)*vec3(5.2,15.,5.2));
            float sleeve=ridge3((p+w*.08)*vec3(17.,8.,12.));
            H=mix(drag*.0080*(.5+.5*low)+bunch*.0084*low,sleeve*.0078,arm);
          }else{
            vec3 w=vec3(vn3(p*6.3),vn3(p*6.3+3.),vn3(p*6.3+11.))-.5;
            float knee=exp(-pow((p.y-.47)/.11,2.)),ankle=1.-smoothstep(.09,.30,p.y),hip=smoothstep(.62,.80,p.y);
            H=ridge3((p+w*.10)*vec3(8.,19.,8.))*(.0110*knee+.0135*ankle+.0065*hip)+ridge3((p+w*.12)*vec3(12.,3.2,12.))*.0050;
          }
          H+=(vn3(p*vec3(620.,760.,620.))-.5)*.00016*(1.-smoothstep(.0004,.0016,spanN));
          vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float fd=dot(sx,R1);
          vec2 dH=clamp(vec2(dFdx(H),dFdy(H)),-.012,.012);
          vec3 bn=abs(fd)*normal-sign(fd)*(dH.x*R1+dH.y*R2)*1.15;float bl=dot(bn,bn);if(bl>1e-22&&bl<1e22)normal=bn*inversesqrt(bl);
        }`).replace("vec3 q=vCloth.xyz;",`vec3 pbr=outgoingLight;vec3 keep=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;outgoingLight/=${Ra};vec3 q=vCloth.xyz;`).replace(/#include <opaque_fragment>(?![\s\S]*#include <opaque_fragment>)/,`
        {
          vec3 V=normalize(vViewPosition),L=gSunDir;vec3 sunE=gSun/3.14159;
          if(kind<2.5){
            // Fibre fuzz at grazing angles and a little light through thin jersey.
            float f=pow(1.-max(0.,dot(normal,V)),3.5);vec3 sky=getIBLIrradiance(normal)/3.14159;
            pbr+=diffuseColor.rgb*f*(sky*.55+sunE*smoothstep(-.25,.55,dot(normal,L))*.35);
            float thin=kind<1.5?1.:.10;float wrap=max(0.,(-dot(normal,L)+.12))*max(0.,dot(-V,L)*.5+.5);
            pbr+=diffuseColor.rgb*vec3(1.,.84,.66)*sunE*wrap*.16*thin;
            // Neck, armpit and trouser shade that the geometry is too coarse to occlude.
            if(kind<1.5)pbr*=mix(.55,1.,smoothstep(.0,.075,length((q-vec3(0.,1.475,.07))*vec3(.62,1.,.72))-.045));
            else pbr*=mix(.42,1.,smoothstep(.03,.15,abs(q.x)))*mix(1.,.55,smoothstep(.76,.86,q.y));
            if(!gl_FrontFacing)pbr*=.25;
            outgoingLight=pbr;
          }else if(kind<4.5){outgoingLight=pbr*mix(.55,1.,smoothstep(.0,.04,q.y));}
          else if(kind<5.5){
            if(vFibre>.5){
              // Subsurface: red bleeds furthest past the terminator.
              float nl=dot(normal,L);vec3 bleed=vec3(smoothstep(-.42,.5,nl),smoothstep(-.20,.5,nl),smoothstep(-.12,.5,nl))-smoothstep(0.,.5,nl);
              outgoingLight=pbr+diffuseColor.rgb*sunE*max(bleed,0.)*vec3(.26,.30,.34);
              float open=dot(vec3(abs(q.x),q.yz)-vec3(.245,1.201,.182),vec3(.301,-.817,.494));outgoingLight*=mix(.40,1.,smoothstep(-.01,.05,open));
            }else outgoingLight=pbr;
          }else if(kind<6.5){
            vec3 irr=keep/max(diffuseColor.rgb,vec3(.03));vec3 tint=irr/max(.001,dot(irr,vec3(.3333)));
            outgoingLight=max(outgoingLight,vec3(0.))*4.7*mix(vec3(1.),tint,.70)*vec3(.98,.95,.90);
            outgoingLight.g=max(outgoingLight.g,outgoingLight.r*.45);outgoingLight.b=max(outgoingLight.b,outgoingLight.r*.275);
            float near=1.-smoothstep(.0006,.0030,span),lum=dot(outgoingLight,vec3(.3,.6,.1))/max(.05,dot(irr,vec3(.333))*1.8);
            float hairy=(1.-smoothstep(.16,.40,lum))*(1.-smoothstep(1.605,1.63,q.y));
            outgoingLight*=mix(1.,.62+.76*vn3(q*vec3(1500.,420.,1500.)),hairy*near*.8)*(1.+(vn3(q*1150.)-.5)*.09*near);
          }else{
            // Three-lobe fibre response: surface glint, coloured internal bounce, warm transmission.
            // Broad light follows the mass of the curls, not the facing of each ribbon.
            float hf=1.-smoothstep(.0008,.0040,span),front=clamp(vFront085,0.,1.),sx=clamp(vSurface.x,0.,1.),sy=clamp(vSurface.y,0.,1.);
            float fib=mix(.5,vn3(vec3(vComb*17.,q.y*9.,q.x*13.+q.z*11.))*.6+vn3(vec3(vComb*43.,q.y*14.+3.,q.x*21.))*.4,.35+.65*hf);
            vec3 Tn=normalize(vHairT);float j=(fib-.5)*.42;vec3 Ns=normalize(normal+V*mix(1.1,.35,hf));
            vec3 T1=normalize(Tn+Ns*(.10+j)),T2=normalize(Tn+Ns*(-.16+j*1.3));vec3 Hh=normalize(L+V);
            float s1=sqrt(max(0.,1.-pow(dot(T1,Hh),2.))),s2=sqrt(max(0.,1.-pow(dot(T2,Hh),2.)));
            float occ=smoothstep(-.45,.85,sx);occ*=mix(.86,.35+.65*smoothstep(-.5,.5,dot(normal,L)),hf);
            float tl=sqrt(max(0.,1.-pow(dot(Tn,L),2.)));
            float tt=pow(max(0.,dot(-V,L)),5.)*pow(tl,4.);
            vec3 sky=getIBLIrradiance(normalize(Ns+vec3(0.,.4,0.)))/3.14159;float dens=mix(mix(.50,1.,front)*(.55+.90*fib),.70+.30*front,1.-hf);
            vec3 c=diffuseColor.rgb*(sunE*tl*occ*.62+sky*1.25);
            c+=sunE*occ*(vec3(.026,.024,.022)*pow(s1,80.)+vec3(.060,.031,.015)*pow(s2,22.));
            c+=sunE*vec3(.36,.15,.05)*tt*.5*(.3+.7*smoothstep(.2,.9,sy));
            c+=sky*vec3(.022,.021,.021)*pow(1.-abs(dot(Tn,V)),2.);
            float roof=dot(diffuseColor.rgb,vec3(.333))*dot(sunE*.55+sky,vec3(.333))*3.2,cl=dot(c,vec3(.333));c*=min(1.,mix(roof,roof*2.2,hf)/max(cl,1e-4));outgoingLight=c*dens;
          }
          if(!(dot(outgoingLight,vec3(1.))<1e5))outgoingLight=diffuseColor.rgb*2.;outgoingLight=max(outgoingLight,vec3(0.));
        }
        #include <opaque_fragment>`),c){h.vertexShader=`attribute float occl;varying float vOcc;
`+h.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
vOcc=actorPart<1.5?max(occl,.10):actorPart>2.5&&actorPart<4.5?max(occl,.9*smoothstep(.01,.06,transformed.y-position.y)*(1.-smoothstep(.05,.10,position.y))):occl;if(actorPart>5.5)gl_Position=vec4(2.,2.,2.,1.);`);let g=(k,z)=>{h.fragmentShader.includes(k)||console.warn("Not found",k.slice(0,50)),h.fragmentShader=h.fragmentShader.replace(k,z)};h.fragmentShader=`varying float vOcc;
`+h.fragmentShader,g("#include <aomap_fragment>","if(kindN<6.5){vec3 al=diffuseColor.rgb*(kindN>5.5?2.:1.);vec3 q3=vec3(vOcc);vec3 mb=max(q3,((q3*(2.0404*al-.3324)+(-4.7951*al+.6417))*q3+(2.7552*al+.6903))*q3);reflectedLight.indirectDiffuse*=mb;reflectedLight.indirectSpecular*=vOcc*vOcc;}"),g("float light95=.57+.49*key95+.076*worldN.y;","float light95=1.;"),g("vec3 warmth95=mix(vec3(.934,1.,1.056),vec3(1.012,.976,.927),warm95);","vec3 warmth95=vec3(1.);"),g("vec3 lightColour95=warmth95*light95*mix(vec3(1.),vec3(.739,.805,.867),far95)*contact95;","vec3 lightColour95=vec3(1.);"),g("outgoingLight=diffuse95+sky95+sheen95*wet95*(1.-.48*far95);","outgoingLight=diffuse95;"),h.fragmentShader=h.fragmentShader.replace(/vec3 irr=keep\/max\(diffuseColor\.rgb,vec3\(\.03\)\);[\s\S]*?hairy\*near\*\.8\)[^;]*;/,Ba),g("H=mix(drag*.0080*(.5+.5*low)+bunch*.0084*low,sleeve*.0078,arm);","H=drag*.0004;"),g("H=ridge3((p+w*.10)*vec3(8.,19.,8.))*(.0110*knee+.0135*ankle+.0065*hip)+ridge3((p+w*.12)*vec3(12.,3.2,12.))*.0050;","H=0.;"),g("H+=(vn3(p*vec3(620.,760.,620.))-.5)*.00016*(1.-smoothstep(.0004,.0016,spanN));","if(vFibre<.5){H+=sewnH(vColor,p,kindN,spanN);gSewn=sewnShade(vColor,p,kindN,spanN);}"),g("if(!gl_FrontFacing)pbr*=.25;","if(kind>1.5)pbr-=(reflectedLight.directDiffuse+reflectedLight.directSpecular)*(1.-smoothstep(.30,.62,vOcc))*smoothstep(.50,.57,q.y)*(1.-smoothstep(.74,.80,q.y));pbr*=gSewn;if(!gl_FrontFacing)pbr*=kind<1.5?.5:.4;"),h.fragmentShader=h.fragmentShader.replace("void main() {",Za+"void main() {"),g("if(kind<1.5)pbr*=mix(.55,1.,smoothstep(.0,.075,length((q-vec3(0.,1.475,.07))*vec3(.62,1.,.72))-.045));",""),g("else pbr*=mix(.42,1.,smoothstep(.03,.15,abs(q.x)))*mix(1.,.55,smoothstep(.76,.86,q.y));",""),g("reflectedLight.indirectDiffuse*=mb;","reflectedLight.indirectDiffuse*=kindN<1.5?mb*mix(.80,1.,smoothstep(.35,.95,vOcc)):mb;"),g("vec3 sky=getIBLIrradiance(normal)/3.14159;","vec3 sky=getIBLIrradiance(normal)/3.14159*vOcc;")}He(h,e,!0)},r.customProgramCacheKey=()=>"actor-next"+c,r.needsUpdate=!0;let d=a.customDepthMaterial;if(d){let h=d.onBeforeCompile;d.onBeforeCompile=(f,l)=>{h.call(d,f,l),f.vertexShader=f.vertexShader.replace("vec3 transformed = actorPoint(position);",c?fo.replace("vec3 headP=position;","vec3 headP=position;"+Va)+"if(actorPart>5.5&&actorPart<6.5)transformed=vec3(0.,1.1,.05);":fo)},d.customProgramCacheKey=()=>"actor-depth-next"+c}})}function k1(t,e,[o,c]){let a=new Uint16Array(e),r=new Uint16Array(a.length);for(let h=0;h<c;h++)for(let f=0;f<o;f++){let l=4*(h*o+(f+o/4)%o),i=4*((c-1-h)*o+f);r[i]=a[l],r[i+1]=a[l+1],r[i+2]=a[l+2],r[i+3]=a[l+3]}let n=new ne(r,o,c,qe,ue);n.mapping=ao,n.minFilter=n.magFilter=Ct,n.needsUpdate=!0;let m=new so(t),d=m.fromEquirectangular(n).texture;return n.userData.pm=d,{texture:d,source:n}}function L1(t,e,[o,c]){let a=new de(o,c,{type:ue,depthBuffer:!1}),r=new _t("varying vec2 vUv;uniform sampler2D t;void main(){vec3 c=pow(textureLod(t,vUv,0.).rgb,vec3(2.2));gl_FragColor=vec4(c/(.35*max(.02,1.-max(c.r,max(c.g,c.b)))),1.);}",{t:{value:e}});r.draw(t,a),t.setRenderTarget(null),a.texture.mapping=ao;let n=new so(t),m=n.fromEquirectangular(a.texture).texture;return e.dispose(),a.dispose(),r.m.dispose(),{texture:m}}var Oa=`
vec3 agxC(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 film(vec3 c){
 const mat3 A=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);
 const mat3 I=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
 const mat3 O=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
 const mat3 B=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
 c=I*(A*max(c,0.));c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);c=agxC(c);
 // Medium-high contrast look
 float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.22));l=dot(c,vec3(.2126,.7152,.0722));c=l+(c-l)*1.16;
 c=O*c;c=pow(max(c,0.),vec3(2.2));c=B*c;return clamp(c,0.,1.);}
vec3 toSRGB(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(.41666))-.055,step(.0031308,c));}
`,Ga="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",_t=class{constructor(e,o,c={}){this.u=o,this.m=new Ge({vertexShader:Ga,fragmentShader:e,uniforms:o,depthTest:!1,depthWrite:!1,...c}),this.s=new Vo;let a=new Jt;a.setAttribute("position",new Te([-1,-1,0,3,-1,0,-1,3,0],3));let r=new pe(a,this.m);r.frustumCulled=!1,this.s.add(r),this.c=new Eo}draw(e,o=null){e.setRenderTarget(o),e.render(this.s,this.c)}},Go=class{constructor(e){let o={type:ue,depthBuffer:!1,minFilter:Ct,magFilter:Ct};this.l=[0,1,2,3].map(()=>new de(4,4,o)),this.k=[0,1,2,3].map(()=>new de(4,4,o)),this.down=new _t("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i&1,i>>1)*2.-1.;vec3 s=texture2D(t,vUv+o*px).rgb;s=min(s,vec3(60.));if(first>.5)s*=smoothstep(11.,34.,max(s.r,max(s.g,s.b)));c+=s*.25;}gl_FragColor=vec4(c,1.);}",{t:{value:null},px:{value:new Rt},first:{value:0}}),this.blur=new _t("varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.3846).rgb+texture2D(t,vUv-d*1.3846).rgb)*.3162;c+=(texture2D(t,vUv+d*3.2308).rgb+texture2D(t,vUv-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new Rt}}),this.out=new _t(Oa+`varying vec2 vUv;uniform sampler2D t,b0,b1,b2,b3;uniform float gain,time,aspect,fade;uniform vec2 size;
     float n(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
     float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
     void main(){vec2 r=(vUv-.5)*vec2(aspect,1.)/max(1.,aspect*.72);float d=dot(r,r);vec2 ca=(vUv-.5)*d*.0016;
      vec3 c=vec3(texture2D(t,vUv+ca).r,texture2D(t,vUv).g,texture2D(t,vUv-ca).b);
      // a restrained unsharp, as a camera would apply
      vec2 e=1./size;vec3 s=(texture2D(t,vUv+vec2(e.x,0.)).rgb+texture2D(t,vUv-vec2(e.x,0.)).rgb+texture2D(t,vUv+vec2(0.,e.y)).rgb+texture2D(t,vUv-vec2(0.,e.y)).rgb)*.25;
      c=max(c+(c-s)*.16,c*.6);
      c+=(texture2D(b0,vUv).rgb*vec3(.030)+texture2D(b1,vUv).rgb*vec3(.034,.030,.027)+texture2D(b2,vUv).rgb*vec3(.036,.028,.022)+texture2D(b3,vUv).rgb*vec3(.040,.028,.019));
      c*=1.-.62*smoothstep(.10,.95,d);c=film(c*gain);c=toSRGB(c);
      float g=(h(gl_FragCoord.xy+fract(time)*917.)+h(gl_FragCoord.xy*1.31+fract(time*1.7)*511.)-1.);float l=dot(c,vec3(.3,.6,.1));c+=g*.020*(1.-.7*l)*smoothstep(0.,.12,l+.03);
      gl_FragColor=vec4(c*fade+(n(gl_FragCoord.xy)-.5)/255.,1.);}`,{t:{value:null},b0:{value:null},b1:{value:null},b2:{value:null},b3:{value:null},gain:{value:2**e},time:{value:0},aspect:{value:1},fade:{value:1},size:{value:new Rt}})}resize(e,o){this.w=e,this.h=o;for(let c=0;c<4;c++){let a=Math.max(4,e>>c+2),r=Math.max(4,o>>c+2);this.l[c].setSize(a,r),this.k[c].setSize(a,r)}this.out.u.aspect.value=e/o,this.out.u.size.value.set(e,o)}render(e,o,c){let a=o,r=this.w,n=this.h;for(let m=0;m<4;m++){let{width:d,height:h}=this.l[m];this.down.u.t.value=a,this.down.u.first.value=m?0:1,this.down.u.px.value.set(.5/r,.5/n),m||this.down.u.px.value.set(1/r,1/n),this.down.draw(e,this.l[m]),this.blur.u.t.value=this.l[m].texture,this.blur.u.d.value.set(1/d,0),this.blur.draw(e,this.k[m]),this.blur.u.t.value=this.k[m].texture,this.blur.u.d.value.set(0,1/h),this.blur.draw(e,this.l[m]),a=this.l[m].texture,r=d,n=h,this.out.u["b"+m].value=a}this.out.u.t.value=o,this.out.u.time.value=c,this.out.draw(e)}},Wo=class{constructor(){let e={type:ue,depthBuffer:!1,minFilter:Ct,magFilter:Ct};this.h=new de(4,4,e),this.g=new de(4,4,e),this.f=new de(4,4,e);let o=Io+"uniform sampler2D zt;uniform vec2 nf;uniform float focus,aper,maxC;float zv(vec2 uv){float d=texture2D(zt,uv).r;return nf.x*nf.y/max(1e-5,nf.y-d*(nf.y-nf.x));}uniform float dead;float coc(float z){float e=z-focus;e=sign(e)*max(0.,abs(e)-dead);return clamp(aper*e/z*(e<0.?.5:1.),-maxC,maxC);}",c=()=>({zt:{value:null},nf:{value:new Rt},focus:{value:3},aper:{value:6},maxC:{value:9},dead:{value:.95}});this.a=new _t(o+"varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=vec3(0.);float w=0.,k=-99.;vec4 q[4];for(int i=0;i<4;i++){vec2 o=(vec2(i&1,i>>1)-.5)*px;vec3 tc=openHDR(texture2D(t,vUv+o).rgb);if(!(dot(tc,vec3(1.))<1e5))tc=vec3(0.);q[i]=vec4(tc,coc(zv(vUv+o)));k=max(k,q[i].a);}float zc=zv(vUv),zn=zc;for(int i=0;i<8;i++){float h=float(i)*.7854;zn=min(zn,zv(vUv+vec2(cos(h),sin(h))*px*1.9));}bool rim=k>.6&&coc(zn)<k*.45;for(int i=0;i<4;i++){float m=(1.-smoothstep(.2,.55,(k-q[i].a)/max(.6,abs(k)))+1e-4)/(1.+max(q[i].r,max(q[i].g,q[i].b))*.06);s+=q[i].rgb*m;w+=m;}gl_FragColor=vec4(s/w,rim?.011:k);}",{t:{value:null},px:{value:new Rt},...c()}),this.b=new _t(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;uniform float maxC;
     void main(){vec4 c=texture2D(t,vUv);bool rim=abs(c.a-.011)<.004;float w=rim?.02:1.,far=rim?maxC*.5:max(0.,c.a),near=0.;vec3 s=c.rgb*w;
      for(int i=0;i<44;i++){float r=sqrt((float(i)+.5)/44.)*maxC,h=float(i)*2.39996;vec4 q=texture2D(t,vUv+vec2(cos(h),sin(h))*r*px);float k=q.a>0.?min(q.a,far):-q.a;float m=smoothstep(r-.6,r+.5,k)*(q.a>-.4&&q.a<far*.45?0.:1.);s+=q.rgb*m;w+=m;if(q.a<-.5)near+=m;}
      gl_FragColor=vec4(s/w,clamp(near/44.*3.,0.,1.));}`,{t:{value:null},px:{value:new Rt},maxC:{value:9}}),this.d=new _t("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++)c+=texture2D(t,vUv+(vec2(i&1,i>>1)-.5)*px)*.25;gl_FragColor=c;}",{t:{value:null},px:{value:new Rt}}),this.c=new _t(o+`varying vec2 vUv;uniform sampler2D t,b;uniform vec2 px;float fg(float z0,vec2 uv){float z=zv(uv);return z<z0*.8&&abs(coc(z))<.9?1.:0.;}void main(){float z0=zv(vUv),k0=coc(z0),k=abs(k0);vec2 away=vec2(0.),to=vec2(0.);float touch=0.;
     // Beside a sharp edge, read the blur from the far side of it, so the foreground never tints its own outline.
     if(k0>1.2)for(int i=0;i<8;i++){float h=float(i)*.7854;vec2 o=vec2(cos(h),sin(h));float n=fg(z0,vUv+o*px*1.05);touch=max(touch,n);to+=o*n;away-=o*(fg(z0,vUv+o*px*2.)+fg(z0,vUv+o*px*4.));}
     float la=length(away);vec2 uv2=la>.3?vUv+away/la*px*4.5:vUv;vec4 q=texture2D(b,uv2);if(la>.3)q.a=0.;vec3 sharp=openHDR(texture2D(t,vUv).rgb),c=mix(sharp,q.rgb,max(smoothstep(.5,1.7,k),q.a));
     // The pixel on the outline itself holds a little of both. Work out how much, and keep only the foreground's share.
     if(touch>.5){vec3 f=openHDR(texture2D(t,vUv+normalize(to+1e-4)*px*1.6).rgb),d=f-q.rgb;c=mix(q.rgb,f,clamp(dot(sharp-q.rgb,d)/max(1e-4,dot(d,d)),0.,1.));}gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},px:{value:new Rt},...c()})}resize(e,o){this.w=e,this.hh=o,this.h.setSize(e>>1,o>>1),this.g.setSize(e>>1,o>>1),this.f.setSize(e,o)}render(e,o,c,a,r=1){let n=this.a.u,m=this.hh/900;n.t.value=o.texture,n.zt.value=o.depthTexture,n.nf.value.set(c.near,c.far),n.focus.value=a,n.aper.value=r*m,n.maxC.value=this.b.u.maxC.value=9*m,n.px.value.set(1/this.w,1/this.hh),this.a.draw(e,this.h),this.b.u.t.value=this.h.texture,this.b.u.px.value.set(2/this.w,2/this.hh),this.b.draw(e,this.g),this.d.u.t.value=this.g.texture,this.d.u.px.value.set(2/this.w,2/this.hh),this.d.draw(e,this.h);let d=this.c.u;for(let h of["zt","focus","aper","maxC"])d[h].value=n[h].value;return d.nf.value.copy(n.nf.value),d.px.value.copy(n.px.value),d.t.value=o.texture,d.b.value=this.h.texture,this.c.draw(e,this.f),this.f.texture}};function q1(t,e,o){let c=Math.sin(o.angle),a=Math.cos(o.angle);for(let r=0;r<2;r++){let n=e[r];t[r].set(o.x+n.x*a+n.y*c,o.z-n.x*c+n.y*a,n.z,n.w+o.angle)}}var ie={x:.74,wheelR:.8,wheelW:.62};function T1(t){let e=new Map,o=[];for(let a of t.children){if(!a.isMesh)continue;if(a.name.startsWith("wheel_")){let n=e.get(a.geometry);if(!n){n=a.geometry.clone(),n.computeBoundingBox();let d=n.boundingBox;n.scale(ie.wheelW,ie.wheelR,ie.wheelR),e.set(a.geometry,n),a.userData.r=(d.max.y-d.min.y)/2}let m=a.userData.r??.165;a.geometry=n,a.position.x*=ie.x*1.02,a.position.y-=m*(1-ie.wheelR),o.push([a.position.x,a.position.z,m*ie.wheelR])}}let c=new Map;for(let a of t.children){if(!a.isMesh||a.name.startsWith("wheel_"))continue;let r=c.get(a.geometry);if(!r){r=a.geometry.clone();let n=r.attributes.position,m=a.position.y;for(let d=0;d<n.count;d++){let h=n.getY(d)+m,f=Math.min(1,Math.max(0,(h-.45)/.5)),l=ie.x+(1-ie.x)*f*f*(3-2*f);n.setX(d,n.getX(d)*l)}n.needsUpdate=!0,c.set(a.geometry,r)}a.geometry=r}return o}var A1=`
uniform vec4 mow,feet[2];uniform vec2 hubs[4];
float boxAO(vec2 p,vec2 b,float s){vec2 d=abs(p)-b;float o=length(max(d,0.))+min(max(d.x,d.y),0.);return 1.-smoothstep(-s*.7,s,o);}
float contact(vec2 xz){vec2 d=xz-mow.xy;if(dot(d,d)>5.)return 0.;float s=sin(mow.z),c=cos(mow.z);vec2 l=vec2(d.x*c-d.y*s,d.x*s+d.y*c);
 float o=.84*boxAO(l-vec2(0.,1.06),vec2(.17,.30),.20);o=max(o,.55*boxAO(l-vec2(0.,.62),vec2(.14,.20),.24));o=max(o,.38*(1.-smoothstep(.05,.60,length(l-vec2(0.,.03)))));
 for(int i=0;i<4;i++)o=max(o,.90*boxAO(l-hubs[i],vec2(.022,.045),.075));
 for(int i=0;i<2;i++){vec2 q=xz-feet[i].xy;float a=feet[i].w,sa=sin(a),ca=cos(a);q=vec2(q.x*ca-q.y*sa,q.x*sa+q.y*ca);o=max(o,.86*feet[i].z*boxAO(q-vec2(0.,.03),vec2(.03,.10),.07));}
 return o;}
`;var Wa=new URL("../small/",new URL("../shared/parcels.js",import.meta.url).href).href,H1=!1,we=[],De=new Map,Ia=0,uo,Ko=2,Ya=new Promise(t=>uo=t),mo=()=>{--Ko||uo()};function Yo(t,e=mo){let o=()=>{let a=we.indexOf(c);a>=0&&we.splice(a,1);for(let[r,n]of De)n.w===c&&(De.delete(r),n.no(Error("Helper lost")))},c;try{c=e===mo?new Worker(t):new Worker(t,{type:"module"})}catch{return e()}c.busy=0,c.onerror=a=>{a.preventDefault?.();let r=we.includes(c);o(),r||e()},c.onmessage=({data:a})=>{if(a==="here")return uo(),we.push(c);let[r,n,m]=a,d=De.get(r);De.delete(r),c.busy--,n?d.ok({buffer:n,info:m}):d.no(Error(m))}}{let t=new URL("./helper.js",new URL("../shared/parcels.js",import.meta.url).href).href,e=null;for(let o=0;o<2;o++)Yo(t,()=>{e??=fetch(t).then(c=>c.blob()).then(c=>URL.createObjectURL(new Blob([c],{type:"text/javascript"}))),e.then(c=>Yo(c),mo)})}async function Ka(t){!we.length&&Ko&&await Promise.race([Ya,new Promise(c=>setTimeout(c,600))]);let e=we.reduce((c,a)=>!c||a.busy<c.busy?a:c,null);if(!e)return Pe(await Fe(t));e.busy++;let o=Ia++;return new Promise((c,a)=>{De.set(o,{ok:c,no:a,w:e}),e.postMessage([o,t],[t])})}var Qe=async t=>{let e=await fetch(Wa+t);if(!e.ok)throw Error("Missing "+t);return e},D1=async t=>(await Qe(t)).json();async function Je(t){let e=await(await Qe(t)).arrayBuffer();try{return await Ka(e)}catch(o){if(e.byteLength)throw o;return Pe(await Fe(await(await Qe(t)).arrayBuffer()))}}async function Qa(t,{flip:e=!0,anisotropy:o=4,one:c=!1}={}){let a=await createImageBitmap(await(await Qe(t)).blob(),{imageOrientation:e?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=new Ze(a);return r.flipY=!1,r.colorSpace=Be,r.minFilter=$t,r.anisotropy=o,c&&(r.format=ve),r.onUpdate=()=>{r.onUpdate=null,a.close()},r.needsUpdate=!0,r}var Ja={f32:Float32Array,i8:Int8Array,u8:Uint8Array,u16:Uint16Array,u32:Uint32Array};function Qo(t,e){let o={};for(let[c,a]of Object.entries(e.at))o[c]=new Ja[a.type](t,a.at,e.n*a.c);return o}var Jo=(t,[e,o,c])=>new(c===2?Uint16Array:Uint32Array)(t,e,o);function _o(t,e){let o=new Jt,c=Qo(t,e);for(let a in c)o.setAttribute(a,new Mt(c[a],e.at[a].c,e.at[a].norm));return o.setIndex(new Mt(Jo(t,e.index),1)),e.sphere&&(o.boundingSphere=new Oe(new Ft(...e.sphere),e.sphere[3])),o}var X1=async()=>{let{buffer:t,info:e}=await Je("body.bin");return _o(t,e)},N1=async()=>{let{buffer:t,info:e}=await Je("mower.bin");return e.meshes.map(o=>({geometry:_o(t,o),of:o.of}))},U1=async()=>{let[t,...e]=await Promise.all([Je("head.bin"),...["skin","normal","surface"].map(o=>Qa(`head-${o}.webp`,{flip:!1,anisotropy:8}))]);return[t.buffer,...e]};async function C1(t){let{buffer:e,info:o}=await Je(t);return{watch:o.watch,parts:o.parts.map(c=>{let a=Qo(e,c),r=[];for(let n=0;a["c"+n];n++)r.push(a["c"+n]);return{nv:c.n,nf:c.index[1]/3,pos:a.position,nor:a.normal,col:r,ix:Uint32Array.from(Jo(e,c.index))}})}}var R1=()=>new Promise(t=>{let e=new MessageChannel;e.port1.onmessage=()=>t(),requestAnimationFrame(()=>e.port2.postMessage(0)),setTimeout(t,60)});var i1={};fa(i1,{HANDS:()=>ea,PARTS:()=>s1,addHands:()=>a1,hide:()=>oa,lite:()=>wo,pieces:()=>n1,thrift:()=>xo,without:()=>r1});var $o=[[[.1175,1.0597,.51013],[-.28653,.05465,.95651],[-.93059,.22153,-.29142],[-.22782,-.97362,-.012617],20.94],[[-.111,1.0588,.50854],[.33368,-.023749,.94239],[.9163,.24304,-.31832],[.22148,-.96972,-.10286],20.98]],vo=[[[.1438,1.0706,.52693],[-.0046511,-.92119,.38909,-1.8328],[.99999,-.0039384,.0026293,.09901]],[[.1644,1.0664,.52623],[-0,-.96205,.27287,-3.5891],[1,0,0,.098039]],[[.1846,1.0708,.52698],[-.013952,-.91039,.41351,-1.9223],[.9999,-.01168,.0080217,.10309]],[[.2024,1.0812,.52518],[-.029399,-.74739,.66373,.25742],[.99956,-.019503,.022313,.11236]],[[-.1396,1.0713,.52773],[-.0046511,-.92315,.38441,-1.244],[-.99999,.003932,-.0026568,.09901]],[[-.1612,1.067,.5265],[.0042553,-.95528,.29567,-3.587],[-.99999,-.0037708,.0022088,.098039]],[[-.1814,1.0708,.52752],[.025573,-.89883,.43756,-1.6915],[-.99967,-.021432,.0144,.10309]],[[-.1993,1.083,.52648],[.067493,-.66388,.74479,.99212],[-.99772,-.043625,.051527,.11236]]],ea=new URL("./hands.bin",new URL("../shared/hands.js",import.meta.url).href).href,_e=co.replace("attribute float actorPart;","const float actorPart=5.;")+`
uniform vec2 grip;uniform vec3 watchAt;
`;function _a(t){let e=new DataView(t),o=new Uint8Array(t),c=[4,8,12].map(n=>e.getFloat32(n,!0)),a=[],r=16;for(;r<o.length;){let n=e.getUint32(r,!0),m=e.getUint32(r+4,!0),d=e.getUint32(r+8,!0),h=[...Array(6)].map((k,z)=>e.getFloat32(r+12+4*z,!0));r+=36;let f=new Float32Array(n*3),l=new Int8Array(n*3),i=[];for(let k=0;k<3;k++){let z=0;for(let T=0;T<n;T++){let K=o[r+T]|o[r+n+T]<<8;z=z+(K&1?-(K+1>>1):K>>1)&65535,f[3*T+k]=h[k]+z/65535*(h[3+k]-h[k])}r+=2*n}for(let k=0;k<3;k++){let z=0;for(let T=0;T<n;T++)z=z+o[r+T]&255,l[3*T+k]=z<<24>>24;r+=n}for(let k=0;k<d;k++){let z=new Uint8Array(n),T=0;for(let K=0;K<n;K++)z[K]=T=T+o[r+K]&255;r+=n,i.push(z)}let x=new Uint32Array(m*3),g=(k,z)=>{let T=o[r+3*k*m+z]|o[r+(3*k+1)*m+z]<<8|o[r+(3*k+2)*m+z]<<16;return T&1?-(T+1>>1):T>>1};for(let k=0,z=0;k<m;k++)z+=g(0,k),x[3*k]=z,x[3*k+1]=z+g(1,k),x[3*k+2]=z+g(2,k);r+=9*m,a.push({nv:n,nf:m,pos:f,nor:l,col:i,ix:x})}return{watch:c,parts:a}}function $a(){let e=new Uint8Array(110592),o=20011;for(let a=0;a<e.length;a++)o=Math.imul(1664525,o)+1013904223>>>0,e[a]=o>>>24;let c=new Co(e,48,48,48);return c.format=ve,c.type=no,c.minFilter=c.magFilter=Ct,c.wrapS=c.wrapT=c.wrapR=ro,c.unpackAlignment=1,c.needsUpdate=!0,c}var ta=`uniform lowp sampler3D grain;float gn(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(grain,(i+f+.5)/48.,0.).r;}
`;function oa(t=256){let e=new Float32Array(t*t),o=new Float32Array(t*t),c=new Float32Array(t*t),a=new Uint8Array(t*t*4),r=44/t,n=77213,m=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,d=(P,O=P)=>{let Q=Float32Array.from({length:P*O},m);return($,et)=>{$*=P,et*=O;let B=$|0,J=et|0,C=(B+1)%P,v=(J+1)%O*P,X=J%O*P,j=B%P,ot=$-B,at=et-J;return ot=ot*ot*(3-2*ot),at=at*at*(3-2*at),(Q[X+j]*(1-ot)+Q[X+C]*ot)*(1-at)+(Q[v+j]*(1-ot)+Q[v+C]*ot)*at}},h=[d(3),d(3),d(4)],f=[d(5),d(6),d(7)],l=d(15,30),i=d(46,84),x=d(6),g=d(6),k=d(8),z=30,T=47,K=Float32Array.from({length:z*T*2},(P,O)=>.1+.8*m());for(let P=0;P<t;P++)for(let O=0;O<t;O++){let Q=O/t,$=P/t,et=(Q+(x(Q,$)-.5)*.05+1)*z,B=($+(g(Q,$)-.5)*.06+1)*T,J=et|0,C=B|0,v=9,X=9;for(let ot=-1;ot<2;ot++)for(let at=-1;at<2;at++){let it=((C+ot)%T*z+(J+at)%z)*2,ft=J+at+K[it]-et,wt=C+ot+K[it+1]-B,vt=ft*ft+wt*wt;vt<v?(X=v,v=vt):vt<X&&(X=vt)}let j=Math.min(1,(Math.sqrt(X)-Math.sqrt(v))/.42);o[P*t+O]=(1-j*j*(3-2*j))*.034*(.42+.62*k(Q,$)),e[P*t+O]=(l(Q,$)-.5)*.016+(i(Q,$)-.5)*.02}[[520,2.5,8,.1,.34,.13,.046],[420,2,6,-.62,.34,.12,.038],[240,1.5,4,.95,.5,.11,.03]].forEach(([P,O,Q,$,et,B,J],C)=>{for(let v=0;v<P;v++){let X=m()*44,j=m()*44,ot=O+(Q-O)*m()*m(),at=$+(h[C](X/44,j/44)-.5)*1.1+(m()-.5)*et,it=Math.cos(at),ft=Math.sin(at),wt=(m()-.5)*.16,vt=J*(.35+.65*m())*Math.max(.25,Math.min(.9,f[C](X/44,j/44)*1.5-.2)),ct=B*(.8+.5*m()),ut=Math.ceil(ot/(r*.9)),I=Math.ceil(ct*2/r);for(let st=0;st<=ut;st++){let Y=st/ut,lt=(Y-.5)*ot,dt=wt*ot*(4*Y*(1-Y)),L=(X+it*lt-ft*dt)/r,u=(j+ft*lt+it*dt)/r,U=vt*Math.sqrt(4*Y*(1-Y)),q=Math.floor(L),N=Math.floor(u);for(let H=-I;H<=I;H++)for(let A=-I;A<=I;A++){let G=((q+A+.5-L)**2+(N+H+.5-u)**2)*r*r/(ct*ct);if(G<4){let b=(N+H+2*t)%t*t+(q+A+2*t)%t,s=U*Math.exp(-G);s>o[b]&&(o[b]=s)}}}}});for(let P=0;P<t*t;P++)e[P]-=o[P];for(let P=0;P<300;P++){let O=m()*t,Q=m()*t,$=.12+.12*m(),et=.5+.5*m(),B=Math.ceil($*2.5/r);for(let J=-B;J<=B;J++)for(let C=-B;C<=B;C++){let v=Math.floor(O)+C,X=Math.floor(Q)+J,j=Math.hypot(v+.5-O,X+.5-Q)*r/$,ot=(X+t)%t*t+(v+t)%t;c[ot]=Math.max(c[ot],et*Math.exp(-j*j))}}let Z=(P,O)=>Math.max(0,Math.min(255,Math.round(127.5+(P-O)/(2*r)*127.5/.7)));for(let P=0;P<t;P++)for(let O=0;O<t;O++){let Q=P*t+O;a[4*Q]=Z(e[P*t+(O+1)%t],e[P*t+(O+t-1)%t]),a[4*Q+1]=Z(e[(P+1)%t*t+O],e[(P+t-1)%t*t+O]),a[4*Q+2]=Math.max(0,Math.min(255,Math.round(255*(.9+e[Q]/.062)))),a[4*Q+3]=Math.round(255*c[Q])}let _=new ne(a,t,t,qe,no);return _.wrapS=_.wrapT=ro,_.minFilter=$t,_.magFilter=Ct,_.generateMipmaps=!0,_.anisotropy=4,_.needsUpdate=!0,_}var t1=`uniform sampler2D hide;vec4 hideOn(vec3 q,vec3 n,out vec3 g){vec3 p=q/.044,dx=dFdx(p)*.8,dy=dFdy(p)*.8,w=n*n;w*=w;w/=w.x+w.y+w.z;vec4 a=vec4(0.);g=vec3(0.);
  if(w.y>.03){vec4 t=textureGrad(hide,p.xz,dx.xz,dy.xz);a+=t*w.y;g.xz+=(t.xy-.498)*w.y;}if(w.z>.03){vec4 t=textureGrad(hide,p.xy+.37,dx.xy,dy.xy);a+=t*w.z;g.xy+=(t.xy-.498)*w.z;}if(w.x>.03){vec4 t=textureGrad(hide,p.yz+.61,dx.yz,dy.yz);a+=t*w.x;g.yz+=(t.xy-.498)*w.x;}g*=1.4;g-=n*dot(n,g);return a;}
`,go=[[.222,1.287,.141,.9],[.24,1.231,.1655,.86],[.253,1.2,.184,.83],[.274,1.135,.228,.8],[.243,1.124,.289,.8],[.212,1.112,.35,.89],[.181,1.101,.4115,1]];function e1(t){for(let e=0;e<t.length;e+=3){if(t[e+2]>.41)continue;let o=t[e]<0?-1:1,c=[t[e]*o,t[e+1],t[e+2]],a=0,r=[0,0,0],n=0,m=9,d=[];for(let h=0;h<go.length-1;h++){let f=go[h],l=go[h+1],i=[0,1,2].map(z=>l[z]-f[z]),x=Math.min(1,Math.max(0,[0,1,2].reduce((z,T)=>z+(c[T]-f[T])*i[T],0)/(i[0]**2+i[1]**2+i[2]**2))),g=[0,1,2,3].map(z=>f[z]+(l[z]-f[z])*x),k=Math.hypot(c[0]-g[0],c[1]-g[1],c[2]-g[2]);m=Math.min(m,k),d.push([g,k])}for(let[h,f]of d){let l=Math.exp(-(f-m)/.006);a+=l,n+=l*h[3];for(let i=0;i<3;i++)r[i]+=l*h[i]}n/=a;for(let h=0;h<3;h++){let f=r[h]/a;t[e+h]=(f+(c[h]-f)*n)*(h?1:o)}}}var $e=(t,e)=>{let o=new Uint8Array(e*4);for(let c=0;c<4;c++)for(let a=0;a<e;a++)o[4*a+c]=t[c]?t[c][a]:0;return o};function o1(t,e,o){let c=90210,a=()=>(c=Math.imul(1664525,c)+1013904223>>>0)/4294967296,r=[],n=[],m=[],d=k=>new Ft(...k),h=new Ft,f=new Ft,l=new Ft,i=new Ft,x=[0,1,2].map(()=>new Ft);for(let k of t){let z=k.pos[0]>0?1:-1,T=d([-.443*z,-.164,.881]),K=new Float32Array(k.nf),Z=0,_=(P,O)=>P.set(k.pos[3*O],k.pos[3*O+1],k.pos[3*O+2]);for(let P=0;P<k.nf;P++){x.forEach((it,ft)=>_(it,k.ix[3*P+ft]));let O=x[1].clone().sub(x[0]).cross(x[2].clone().sub(x[0])).length(),Q=k.nor[3*k.ix[3*P]+1]/127,$=k.nor[3*k.ix[3*P]]/127*z,et=x[0].z,B=k.ix[3*P],J=1-ge.smoothstep(et,.385,.425),C=Math.max(0,Q*.75+$*.55+.15),v=ge.smoothstep(et,.24,.29),X=Math.abs(k.col[4][B]-128)/8,j=et>.508?(X>9?1:0)*.42:0,ot=Math.max(0,Q*.85+$*.15-.25)*ge.smoothstep(Math.abs(x[0].x),.138,.16)*(1-ge.smoothstep(et,.466,.489))*1.9,at=O*C*(J*v+(1-J)*(ot+j*.7))*(1-k.col[0][B]/255)*(k.col[1][B]>110?1:0);k.pos[3*B+1]>1.21&&(at=0),Z+=at,K[P]=Z}for(let P=0;P<e;P++){let O=a()*Z,Q=0,$=k.nf-1;for(;Q<$;){let it=Q+$>>1;K[it]<O?Q=it+1:$=it}x.forEach((it,ft)=>_(it,k.ix[3*Q+ft]));let et=a(),B=a();et+B>1&&(et=1-et,B=1-B),f.copy(x[0]).multiplyScalar(1-et-B).addScaledVector(x[1],et).addScaledVector(x[2],B);let J=k.ix[3*Q];if(h.set(k.nor[3*J],k.nor[3*J+1],k.nor[3*J+2]).normalize(),o[0]*z>0){let it=i.set(f.x-o[0],f.y-o[1],f.z-o[2]).dot(T);if(it>-.0165&&it<.0118||i.length()<.0275)continue}let C=1-ge.smoothstep(f.z,.36,.43),v=(C?.006+.012*C*a():.0028+.004*a()*a())*(.6+.6*a());l.copy(T).multiplyScalar(.75).add(i.set(z*(.62+.3*a()),-.42,0)).add(i.set(a()-.5,a()-.5,a()-.5).multiplyScalar(.75)),l.addScaledVector(h,-l.dot(h)).normalize();let X=.2+.42*a(),j=(a()-.5)*.9;i.crossVectors(h,l);let ot=r.length/3,at=a();for(let it=0;it<4;it++){let ft=it/3,wt=v*(ft*X*(1.25-.95*ft)),vt=v*ft*(1-.12*X),ct=v*j*ft*ft*.45;for(let ut of[-1,1]){r.push(f.x+l.x*vt+h.x*wt+i.x*ct,f.y+l.y*vt+h.y*wt+i.y*ct,f.z+l.z*vt+h.z*wt+i.z*ct);let I=l.x+i.x*j*ft*.9+h.x*X*(1.25-1.9*ft),st=l.y+i.y*j*ft*.9+h.y*X*(1.25-1.9*ft),Y=l.z+i.z*j*ft*.9+h.z*X*(1.25-1.9*ft);n.push(I,st,Y,ut*(1.02-ft*.85)*(.75+.5*at))}if(it<3){let ut=ot+2*it;m.push(ut,ut+1,ut+2,ut+2,ut+1,ut+3)}}}}let g=new Jt;return g.setAttribute("position",new Te(r,3)),g.setAttribute("flow",new Te(n,4)),g.setIndex(m),g}async function a1(t,e,o,{data:c,hair:a=2150,cut:r=0,kin:n=null}={}){let{watch:m,parts:d}=c?.parts?c:_a(c||await po(ea)),h=d.slice(0,2),f=d[2],l=new Ye;for(let v of h)e1(v.pos);for(let v of h)for(let X=0;X<v.nv;X++){let j=3*X;v.pos[j+2]<.36&&v.pos.set(Se(v.pos[j],v.pos[j+1],v.pos[j+2]),j)}let i=!0,x=()=>!i,g={grip:{value:new Rt},easeL:{value:new Ut},easeR:{value:new Ut},watchAt:{value:new Ft(...m)},hairPx:{value:.001},tone:{value:new Ft(1,1,1)},grain:n?.grain||{value:$a()},hide:n?.hide||{value:oa()}};l.name="Hands";let k=We.shadowmap_vertex.replace("directionalLightShadows[ i ].shadowNormalBias",".0036"),z=v=>{Object.assign(v.uniforms,t.uniforms,g),v.vertexShader=v.vertexShader.replace("#include <shadowmap_vertex>",k)},T=(v,X,j,ot)=>{v[X].includes(j)||console.warn("Hands: not found",j),v[X]=v[X].replace(j,ot)},K=`uniform vec4 easeL,easeR;vec3 eased(vec3 p){float w=smoothstep(.508,.524,p.z)*max(smoothstep(.1245,.1295,abs(p.x)),smoothstep(1.066,1.074,p.y));if(w<=0.)return p;vec3 s=smoothstep(vec3(.149,.171,.1925),vec3(.154,.176,.1975),vec3(abs(p.x)));
    float a=w*dot(p.x>0.?easeL:easeR,vec4(1.-s.x,s.x-s.y,s.y-s.z,s.z));vec2 q=p.yz-vec2(1.1105,.506);return vec3(p.x,p.yz+vec2(q.y,-q.x)*a);}
`,Z=$o.map(v=>v.slice(0,4).map(X=>new Ft(...X)));g.nailL={value:$o.map(v=>v[4])},g.digJ={value:vo.map(v=>new Ft(...v[0]))},g.digU={value:vo.map(v=>new Ut(...v[1]))},g.digV={value:vo.map(v=>new Ut(...v[2]))},g.nailC={value:Z.map(v=>v[0])},g.nailU={value:Z.map(v=>v[1])},g.nailV={value:Z.map(v=>v[2])},g.nailW={value:Z.map(v=>v[3])};let _=`uniform vec3 nailC[2],nailU[2],nailV[2],nailW[2],digJ[8];uniform float nailL[2];uniform vec4 digU[8],digV[8];uniform highp mat3 normalMatrix;
    // 1 on the edge of the plate; millimetres, x towards the tip, y across.
    float rim(vec2 p){float a=abs(p.x+.9)/(p.x<-.9?7.9:7.5),b=abs(p.y)/7.2,n=p.x<-.9?2.2:2.75;return pow(pow(b,n)+pow(a,n),1./n);}
    // The fold of skin round it, and the crease between.
    // Folds of skin across a joint: x along the bone, y across it over the half width. Never evenly spaced, each fading out and starting again.
    float folds(vec2 p,float who,float first,float gap,float grow,int count,float px){float f=0.;for(int k=0;k<count;k++){float n=float(k),r=h31(vec3(who,n,3.)),at=first-n*gap-n*n*grow+(r-.5)*gap*.55,bend=(gn(vec3(p.y*2.1+n*9.,who*3.,n))-.5)*gap*.85+p.y*p.y*(.5+r)*.9,cut_=smoothstep(.30,.52,gn(vec3(p.y*1.7+r*40.,n*5.,who))),wd=.30+.16*h31(vec3(who,n,8.)),wide=max(wd,px*.62);
      f+=exp(-pow((p.x-at+bend)/wide,2.))*sqrt(wd/wide)*mix(.25,1.,cut_)*(.65+.35*h31(vec3(n,who,1.)));}return min(f,1.);}
    float cuff(vec2 p){float e=rim(p),k=1.-smoothstep(1.5,5.5,p.x);return (.34*exp(-pow((e-1.16)/.10,2.))-.30*exp(-pow((e-1.015)/.045,2.)))*k-.10*exp(-pow((e-1.02)/.05,2.))*(1.-k);}
`,P=new Ae({roughness:.5}),O="vec3 transformed=actorPoint(eased(position))+objectNormal*(handB.y*grip.x*.00075+handA.z*grip.y*.0002);";P.onBeforeCompile=v=>{z(v),v.vertexShader=`attribute vec4 handA,handB;varying vec3 vQ,vR,vW;varying vec4 vA,vB;
`+_e+K+v.vertexShader,T(v,"vertexShader","#include <beginnormal_vertex>","vec3 objectNormal=arm95(position,normal,false);vQ=position;vR=normal;vA=handA;vB=handB;{float b=smoothstep(.12,.85,normal.y)*smoothstep(.35,.41,position.z)*(1.-smoothstep(.503,.527,position.z))*(1.-handB.z)*max(smoothstep(.133,.147,abs(position.x)),1.-smoothstep(.405,.440,position.z));vW=normalMatrix*arm95(position,normalize(mix(normal,vec3(normal.x*.8,1.,normal.z*.6),b*.5)),false);}"),T(v,"vertexShader","#include <begin_vertex>",O),T(v,"vertexShader",k,k.replace(".0036","(.0036+.0085*smoothstep(.10,.55,normal.y)*smoothstep(.36,.41,position.z)*(1.-smoothstep(.505,.518,position.z))*(1.-handB.z)+.0050*smoothstep(.141,.133,abs(position.x))*smoothstep(.10,.60,normal.y*.45-normal.z)*smoothstep(.446,.456,position.z)*smoothstep(.489,.483,position.z)*smoothstep(1.102,1.094,position.y))"));let X=(j,ot)=>T(v,"fragmentShader",j,ot);X("#include <color_fragment>",`float span=length(fwidth(vQ)),near=1.-smoothstep(.00025,.0010,span),nail=smoothstep(.35,.65,vA.x),palm=vB.z,al=vB.x*51.-25.6,back=(1.-palm)*(1.-nail);
      float joint=1.-smoothstep(9.,14.,abs(al+1.5));vec3 mir=vec3(abs(vQ.x),vQ.yz);
      vec3 c=vec3(.189,.0980,.0545)*tone;plate4=hideOn(mir,normalize(vec3(vQ.x>0.?vR.x:-vR.x,vR.yz)),slope);if(vQ.x<0.)slope.x=-slope.x;
      // Sun on the top of the arm, paler below; blood and melanin sit in uneven patches.
      float big=gn(vQ*38.),mid=gn(vQ*110.+7.),fine=gn(vQ*330.+3.),up=smoothstep(-.35,.75,vR.y);
      c*=mix(vec3(1.10,1.13,1.13),vec3(.955,.93,.90),up);{float arm_=smoothstep(.42,.33,vQ.z);c*=mix(mix(vec3(.80,.72,.69),vec3(1.18,1.26,1.28),big*.30+mid*.36+fine*.34),vec3(.99),arm_*.45);float red_=smoothstep(.50,.80,gn(vQ*62.+21.)*.6+gn(vQ*170.+5.)*.4),olive=smoothstep(.50,.78,gn(vQ*54.+40.));c*=mix(vec3(1.),vec3(1.06,.905,.86),red_*.7*(1.-.5*arm_));c*=mix(vec3(1.),vec3(.92,.99,.90),olive*.6*(1.-.5*arm_));}
      // The caps of his index and middle knuckles are pink, a fifth less green than the skin round them; the skin between is thinner and paler.
      c*=mix(vec3(1.),vec3(1.10,.80,.80),smoothstep(.12,.95,vA.w*(.60+.7*mid)));c*=mix(vec3(1.),vec3(1.035,1.05,1.05),vB.y*.55*(1.-vA.w));
      int sideN=vQ.x>0.?0:1;vec3 nq=(vQ-nailC[sideN])*1e3,np=vec3(dot(nq,nailU[sideN]),dot(nq,nailV[sideN]),dot(nq,nailW[sideN]));
      vec3 gap=vQ.x>0.?vec3(.1537,.1750,.1955):vec3(.1490,.1717,.1935);int id=int(dot(step(gap,vec3(mir.x)),vec3(1.)))+sideN*4;vec3 dq=(vQ-digJ[id])*1e3;vec2 dp=vec2(dot(dq,digU[id].xyz)-digU[id].w,dot(dq,digV[id].xyz)*digV[id].w);
      float dig=smoothstep(.507,.519,vQ.z)*back*(1.-smoothstep(.72,1.02,abs(dp.y)))*(1.-smoothstep(-.4,1.4,dp.x));vec2 tp=vec2(np.x+nailL[sideN],np.y/10.4);
      float e=rim(np.xy),w=clamp(fwidth(e)*.75,.012,.3),in_=step(abs(np.x),13.)*step(abs(np.y),11.)*step(.6,np.z),plate=(1.-smoothstep(1.-w,1.+w,e))*in_,cuffed=in_*(1.-smoothstep(1.35,1.6,e));back*=1.-plate;
      float tip_=back*smoothstep(1.,4.,np.z)*(1.-smoothstep(.55,1.,abs(tp.y)))*exp(-pow((tp.x+1.)/7.5,2.));
      {// Skin drawn tight over a bent finger joint is a little paler, and a little redder round it.
        float top=exp(-pow((dp.x+3.+(mid-.5)*4.)/4.6,2.)-dp.y*dp.y*2.2)*dig,side=(exp(-pow((dp.x+13.5+(big-.5)*6.)/5.5,2.))+.7*smoothstep(.35,.85,abs(dp.y))*exp(-pow((dp.x+4.)/7.,2.)))*dig;
        c*=mix(vec3(1.),vec3(1.05,1.09,1.10),top*(.62+.5*fine));c*=mix(vec3(1.),vec3(1.0,.93,.91),clamp(side*(.40+.9*mid)*.85,0.,1.));}
      // The end of a thumb that presses is pinker round the nail.
      {float press=smoothstep(-15.,1.,np.x)*(1.-smoothstep(13.,18.,np.x))*step(-4.,np.z)*(1.-smoothstep(9.,13.,abs(np.y)));c*=mix(vec3(1.),vec3(1.02,.875,.845),press*(.45+.6*mid)*.8);c*=mix(vec3(1.),vec3(1.02,.87,.83),tip_*(.25+.8*big)*.6);}
      c=mix(c,vec3(.292,.150,.092)*mix(.93,1.07,mid),palm*.72);
      c*=mix(vec3(1.),vec3(.76,.90,.95),clamp(vA.z*.8,0.,1.));
      // Freckles and small marks.
      {vec3 g=mir*vec3(1.)*215.+vec3(vQ.x>0.?0.:37.);vec3 i=floor(g),h=fract(g)-.5;float k=h31(i);h-=(vec3(h31(i+3.),h31(i+5.),h31(i+9.))-.5)*.5;float dot_=(1.-smoothstep(.10,.24,length(h)))*step(.955,k)*up*back*(1.-joint);c*=mix(vec3(1.),vec3(.70,.58,.50),dot_*.75);}
      // Fold lines over the joints, and the fine diamond weave of the back of the hand.
      float fold=0.,px=span*1e3;if(dig>.01)fold=folds(dp,float(id),-1.4,3.5,.22,6,px*.8)*dig*smoothstep(-24.,-15.,dp.x)*.30;else if(tip_>.01)fold=folds(tp,float(sideN)+20.,6.6,2.5,.05,7,px*.6)*tip_*.92;
      float top_=plate4.z,skin_=(1.-palm*.6)*(1.-nail)*(1.-plate);
      c*=mix(vec3(1.),vec3(.70,.56,.51),fold*(.55+.45*near));c*=mix(vec3(1.),mix(vec3(.56,.51,.475)-.14*vA.w,vec3(1.17,1.185,1.195)+.05*vA.w,top_),skin_);c*=1.-plate4.w*vec3(.34,.40,.42)*skin_;
      // Nails: clear plate over pink, a pale half-moon and free edge.
      c=mix(c,vec3(.475,.280,.205)*mix(.95,1.05,mid),nail*.85);
      // The thumbs' are close to the lens.
      if(in_>.5&&e<1.7){
        float ridge=gn(vec3(np.y*2.4,np.x*.10,9.)),moon=1.-smoothstep(.74,1.08,length(vec2((np.x+9.4)/4.7,np.y/5.0))),far=smoothstep(2.8,4.6,np.x),tipE=smoothstep(.895-w,.895+w,e)*far,band=smoothstep(.74,.86,e)*(1.-tipE)*far;
        vec3 bed=vec3(.432,.196,.138)*tone*mix(.94,1.06,mid)*mix(.965,1.03,ridge);bed=mix(bed,vec3(.485,.296,.222),moon*.66);bed*=mix(vec3(1.),vec3(.95,.86,.84),band);bed=mix(bed,vec3(.560,.440,.330),tipE*.88);
        c=mix(mix(c,bed,.0),bed,plate);
        // Dry, slightly paler cuticle, then the dark line where the plate goes under the skin.
        float back_=1.-smoothstep(-3.,1.5,np.x);c=mix(c,c*vec3(1.13,1.17,1.20),(1.-plate)*cuffed*exp(-pow((e-1.075)/.045,2.))*back_*.8);
        c*=1.-mix(.50,.34,tipE)*exp(-pow((e-1.01)/max(.026,w*1.2),2.))*in_;nail=plate;}
      diffuseColor.rgb=c;`),X("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.70,.53,top_),.55,palm*.5)-.05*vB.y-.07*vA.w*joint+.05*fold;roughnessFactor=mix(roughnessFactor,.24,nail);roughnessFactor=mix(roughnessFactor,.27+.05*gn(vec3(np.y*2.4,np.x*.10,9.)),plate);"),X("#include <normal_fragment_maps>",`{float H=-fold*mix(.00022,.00036,dig);vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float fd=dot(sx,R1);vec2 dH=clamp(vec2(dFdx(H),dFdy(H)),-.002,.002);vec3 bn=abs(fd)*normal-sign(fd)*(dH.x*R1+dH.y*R2);float l2=dot(bn,bn);
      // Where the sun only grazes the skin, relief this fine would flake into light and dark: let it sink there.
      normal=normalize(normal-normalMatrix*slope*skin_*1.5);if(fold>.001&&l2>1e-22&&l2<1e22)normal=normalize(mix(normal,bn*inversesqrt(l2),mix(.16,1.,smoothstep(.05,.42,abs(dot(normal,directionalLights[0].direction))))));
      if(cuffed>0.){vec2 q=np.xy;float h0=cuff(q),gx=(cuff(q+vec2(.12,0.))-h0)/.12,gy=(cuff(q+vec2(0.,.12))-h0)/.12;
        // The plate bends across and barely along, whatever the mesh under it does.
        vec3 lie=normalize(nailW[sideN]+(.075+(np.x+1.)/70.)*nailU[sideN]+(np.y/10.75+(gn(vec3(np.y*2.4,np.x*.10,9.))-.5)*.05)*nailV[sideN]);
        vec3 n1=normalize(normal-normalMatrix*(gx*nailU[sideN]+gy*nailV[sideN])*cuffed);normal=normalize(mix(n1,normalMatrix*lie,plate*.92));}
      }`),X("#include <aomap_fragment>",`float open_=mix(1.,vA.y,.96);vec3 al_=diffuseColor.rgb*1.35,q3=vec3(open_);vec3 mb=max(q3,((q3*(2.0404*al_-.3324)+(-4.7951*al_+.6417))*q3+(2.7552*al_+.6903))*q3);
      reflectedLight.indirectDiffuse*=mb;reflectedLight.indirectSpecular*=open_*.72;reflectedLight.directSpecular*=mix(.26,.52,smoothstep(.1,.6,open_))*(1.+.7*plate)*mix(1.,mix(.35,1.35,top_)*mix(.7,1.2,mid),skin_);reflectedLight.directDiffuse*=mix(vec3(.62,.55,.52),vec3(1.),smoothstep(.02,.50,open_))*mix(vec3(1.),mix(vec3(.70,.64,.62),vec3(1.07),top_),skin_);`),X("#include <opaque_fragment>",`{vec3 L=gSunDir,sunE=gSun/3.14159;float nl=dot(normal,L);
      // Light that enters beside the shadow line and leaves again, red first.
      vec3 bleed=vec3(smoothstep(-.17,.5,nl),smoothstep(-.13,.5,nl),smoothstep(-.10,.5,nl))-smoothstep(0.,.5,nl);outgoingLight+=diffuseColor.rgb*sunE*max(bleed,0.)*vec3(.125,.150,.165)*vA.y*mix(1.,gLit,smoothstep(-.12,.22,nl));
      // The same scattering evens out bumps smaller than its reach: each colour sees the slopes through its own blur, red widest.
      {vec3 W=normalize(vW),bl=vec3(dot(normalize(mix(normal,W,.60)),L),dot(normalize(mix(normal,W,.55)),L),dot(normalize(mix(normal,W,.525)),L));outgoingLight+=diffuseColor.rgb*sunE*(max(bl,0.)-max(nl,0.))*vA.y*gLit*(1.-plate);outgoingLight=max(outgoingLight,vec3(0.));}
      if(!(dot(outgoingLight,vec3(1.))<1e5))outgoingLight=vec3(0.);}
      #include <opaque_fragment>`),v.fragmentShader=ta+t1+`varying vec3 vQ,vR,vW;varying vec4 vA,vB;uniform vec3 tone;vec3 slope=vec3(0.);vec4 plate4=vec4(0.);
float gLit=1.;
`+_+v.fragmentShader,He(v,e);{let j=v.fragmentShader;v.fragmentShader=j.replace(/getShadow\(( directionalShadowMap\[ i \],[^;]*?,) vDirectionalShadowCoord\[ i \] \)/,(ot,at)=>`(gLit=(${[[.94,.34],[-.76,.64],[-.18,-.98]].map(([it,ft])=>`getShadow(${at} vDirectionalShadowCoord[ i ]+vec4(${(it*1.15).toFixed(3)},${(ft*1.15).toFixed(3)},0.,0.)/directionalLightShadow.shadowMapSize.x)`).join("+")})/3.)`),j===v.fragmentShader&&console.warn("Hands: shadow lookup not found")}},P.customProgramCacheKey=()=>"hands-skin";let Q=(v,X)=>{let j=new Ie({depthPacking:Ve});return j.onBeforeCompile=ot=>{z(ot),ot.vertexShader=(X==="kit"?`attribute vec4 kitB;
`:"")+_e+(X==="kit"?$:"")+ot.vertexShader.replace("#include <begin_vertex>",v)},j.customProgramCacheKey=()=>"hands-depth-"+X,j},$=`vec3 kitPoint(vec3 p,vec3 v,bool point){// the watch is hard: all of it moves with one spot on the wrist
    if(kitB.z*255.<3.5||kitB.z*255.>5.5)return point?actorPoint(p):v;bool r=watchAt.x>0.;vec3 wrist=vec3(r?.185:-.185,1.102,.405);vec4 fore=r?actorForeR:actorForeL;float w=smoothstep(.354,.398,watchAt.z);vec3 q=point?wrist+rotated95(p-wrist,fore):rotated95(v,fore);return mix(q,v,w);}
`,et=(v,X,j,ot)=>{let at=new Jt;at.setAttribute("position",new Mt(v.pos,3)),at.setAttribute("normal",new Mt(v.nor,3,!0)),at.setIndex(new Mt(v.nv<65536?new Uint16Array(v.ix):v.ix,1)),X==="Kit"?(at.setAttribute("kitA",new Mt($e([v.col[0],v.col[1],v.col[2],v.col[6]],v.nv),4,!0)),at.setAttribute("kitB",new Mt($e([v.col[3],v.col[4],v.col[5]],v.nv),4,!0))):(at.setAttribute("handA",new Mt($e(v.col.slice(0,4),v.nv),4,!0)),at.setAttribute("handB",new Mt($e(v.col.slice(4),v.nv),4,!0)));let it=new pe(at,j);return it.name=X,it.customDepthMaterial=ot,it.castShadow=it.receiveShadow=!0,it.frustumCulled=!1,l.add(it),it},B=Q("vec3 transformed=actorPoint(position);","skin");for(let v of h){let X=et(v,"Hand",P,B);r&&X.geometry.setIndex(wo(X.geometry,r)),xo(X,.0028,null,null,x)(!0)}let J=new Ae({roughness:1,metalness:1,side:me});J.shadowSide=No,J.onBeforeCompile=v=>{z(v),v.vertexShader=`attribute vec4 kitA,kitB;varying vec3 vQ,vR,vAlong;varying vec4 vA,vB;
`+_e+$+v.vertexShader,v.fragmentShader=`uniform vec3 nailC[2],nailU[2];uniform float nailL[2];
`+v.fragmentShader,T(v,"vertexShader","#include <beginnormal_vertex>","vec3 objectNormal=kitPoint(position,normal,false);vQ=position;vR=normal;vA=kitA;vB=kitB;"),T(v,"vertexShader","#include <begin_vertex>",`vec3 transformed=kitPoint(position,position,true);vAlong=vec3(0.);
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
vAlong=(directionalShadowMatrix[0]*vec4(mat3(modelMatrix)*vec3(sign(position.x)*-.0944,-.9333,.3465),0.)).xyz;
#endif`);let X=(j,ot)=>T(v,"fragmentShader",j,ot);X("#include <color_fragment>",`float kind=vB.z*255.,span=length(fwidth(vQ)),near=1.-smoothstep(.0003,.0016,span);diffuseColor.rgb=vA.rgb*vA.rgb;bool foam=kind>1.5&&kind<2.5,paint=kind<1.5,dial=kind>4.5&&kind<5.5,bare=kind>5.5;
      float g1=gn(vQ*46.),g2=gn(vQ*210.),cell=0.,scr=0.,up=smoothstep(.1,.9,vR.y);
      if(foam){vec3 q=vQ*1250.;float keep=1.-smoothstep(.00022,.00085,span);cell=mix(gn(vQ*430.)*.55+.225,gn(q)*.6+gn(q*2.1)*.4,keep);float worn=smoothstep(.50,.78,g1*.6+g2*.4);diffuseColor.rgb*=mix(.72,1.28,cell)*mix(1.,1.45,worn*.6);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.066,.050),(.10+.22*smoothstep(.45,.75,g2))*up*.55);}
      if(paint){// satin powder coat, handled for a season
        scr=0.;diffuseColor.rgb*=1.+(g2-.5)*.10;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.077,.060),(.05+.10*up)*(.6+.6*g1));diffuseColor.rgb+=scr*.022;}
      if(bare){diffuseColor.rgb*=.95+.08*g2;vec3 ax=vec3(sign(vQ.x)*-0.0944,-0.9333,0.3465);float run=dot(vQ,ax);vec3 off=vQ-ax*run;scr=smoothstep(.50,.92,gn(off*1100.+run*5.))*.30;}
      if(kind>2.5&&kind<3.5)diffuseColor.rgb*=vec3(1.1,1.02,.92);
      if(kind>3.5&&kind<4.5&&vB.y<.5&&vA.r<.28)diffuseColor.rgb*=mix(.72,1.35,gn(vQ*1150.)*.6+g2*.4);`),X("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vB.x+(paint?(g2-.5)*.10+.07*up-scr*.08:foam?0.:kind>5.5?scr*.12+(g2-.5)*.08:(g2-.5)*.05),.06,1.);"),X("#include <metalnessmap_fragment>","float metalnessFactor=vB.y*(bare?.45:1.);"),X("#include <normal_fragment_maps>","{float H=foam?(cell-.5)*.00034*near:paint?(gn(vQ*900.)-.5)*.00004*near:kind<4.5&&vA.r<.28?(gn(vQ*1150.)*.65+gn(vQ*2300.)*.35-.5)*.00016*near:0.;if(H!=0.){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float fd=dot(sx,R1);vec2 dH=clamp(vec2(dFdx(H),dFdy(H)),-.002,.002);vec3 bn=abs(fd)*normal-sign(fd)*(dH.x*R1+dH.y*R2);float l2=dot(bn,bn);if(l2>1e-22&&l2<1e22)normal=bn*inversesqrt(l2);}}"),X("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
if(dial){material.specularColor=vec3(.085);material.roughness=.05;}`),X("#include <aomap_fragment>","float open_=dial?mix(.75,1.,vA.a):vA.a;if(foam){/* what the thumb covers, it also darkens round its edge */int k=vQ.x>0.?0:1;vec3 a=vQ-nailC[k];float t=clamp(dot(a,nailU[k])*1e3,-nailL[k]-12.,5.),d=length(a*1e3-nailU[k]*t),hold=1.-smoothstep(9.,19.,d);hold*=hold;open_*=1.-.55*hold;reflectedLight.directDiffuse*=1.-.62*hold;}reflectedLight.indirectDiffuse*=open_;reflectedLight.indirectSpecular*=mix(open_,1.,.15);if(kind>2.5&&kind<3.5){float g=dot(reflectedLight.indirectSpecular,vec3(.4,.45,.15));reflectedLight.indirectSpecular=g*vec3(2.35,1.22,.30)*(.55+2.2*g);}if(bare){float g=dot(reflectedLight.indirectSpecular,vec3(.35,.45,.2)),d=dot(reflectedLight.indirectDiffuse,vec3(.35,.45,.2));reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(g)*vec3(1.,1.01,1.03),.72);reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(d)*vec3(1.,1.01,1.03),.72);}reflectedLight.directDiffuse*=smoothstep(-.05,.35,open_);reflectedLight.directSpecular*=smoothstep(.05,.5,open_);"),v.fragmentShader=ta+`varying vec3 vQ,vR,vAlong;varying vec4 vA,vB;
`+v.fragmentShader,He(v,e);{let j=v.fragmentShader;v.fragmentShader=j.replace(/getShadow\(( directionalShadowMap\[ i \],[^;]*?,) vDirectionalShadowCoord\[ i \] \)/,(ot,at)=>`(bare?(${[-.0075,-.0045,-.0015,.0015,.0045,.0075].map(it=>`getShadow(${at} vDirectionalShadowCoord[ i ]+vec4(vAlong*${it.toFixed(4)},0.))`).join("+")})/6.:${ot})`),j===v.fragmentShader&&console.warn("Kit: shadow lookup not found")}v.fragmentShader=v.fragmentShader.replaceAll("directionalLightShadow.shadowMapSize,","directionalLightShadow.shadowMapSize*(bare?.5:1.),")},J.customProgramCacheKey=()=>"hands-kit2",xo(et(f,"Kit",J,Q("vec3 transformed=kitPoint(position,position,true);","kit")),.0036,null,null,x,v=>f.col[5][v]===4||f.col[5][v]===5)(!0);let C=null;if(a){let v=new Ge({transparent:!0,depthWrite:!1,side:me,uniforms:{...t.uniforms,...g,sunD:{value:o}},vertexShader:`attribute vec4 flow;uniform float hairPx;varying vec3 vT,vV;varying float vC;
`+_e+`
    void main(){vec3 p=actorPoint(position),t=normalize(arm95(position,flow.xyz,false));vec4 w=modelMatrix*vec4(p,1.);t=normalize(mat3(modelMatrix)*t);vec3 v=cameraPosition-w.xyz;float d=length(v);v/=d;float real=.000042*abs(flow.w),wide=max(real,hairPx*d*.42);w.xyz+=normalize(cross(t,v))*wide*sign(flow.w);vT=t;vV=v;vC=clamp(real/wide*1.25,0.,1.);gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform vec3 sunD;varying vec3 vT,vV;varying float vC;vec3 packHDR(vec3 c){return c/(1.+max(c.r,max(c.g,c.b))*.35);}
    void main(){vec3 t=normalize(vT);float tl=dot(t,sunD),tv=dot(t,vV),sl=sqrt(max(0.,1.-tl*tl)),sv=sqrt(max(0.,1.-tv*tv));float sp=pow(max(0.,sl*sv-tl*tv),40.);vec3 c=vec3(.050,.028,.016)*(1.2+sl*3.2)+vec3(1.,.72,.45)*sp*.55;gl_FragColor=vec4(packHDR(c),vC*.80);}`});C=new pe(o1(h,a,m),v),C.name="Arm hair",C.frustumCulled=!1,C.renderOrder=20,l.add(C)}return t.group.add(l),{group:l,own:g,skin:P,hard:J,close(v){i=v,C&&(C.visible=v),v||(l.position.set(0,0,0),l.quaternion.identity(),g.easeL.value.set(0,0,0,0),g.easeR.value.set(0,0,0,0),g.grip.value.set(.35,.4))},dispose(){l.removeFromParent(),g.grain.value.dispose(),g.hide.value.dispose(),l.traverse(v=>{v.isMesh&&(v.geometry.dispose(),v.material.dispose(),v.customDepthMaterial?.dispose())})}}}function wo(t,e,o,c){let a=t.attributes.position,r=t.index.array,n=a.count,m=new Uint8Array(n),d=new Int32Array(n),h=new Map,f=[];for(let i of r)m[i]=1;for(let i=0;i<n;i++)if(m[i]){let x=((Math.floor(a.getX(i)/e)+2048)*4096+Math.floor(a.getY(i)/e)+2048)*4096*8+(Math.floor(a.getZ(i)/e)+2048)*8+(o?o.getX(i)&7:0),g=h.get(x);g===void 0&&(h.set(x,g=f.length),f.push([0,0,0,0,-1,1e9])),d[i]=g;let k=f[g];k[0]+=a.getX(i),k[1]+=a.getY(i),k[2]+=a.getZ(i),k[3]++}for(let i=0;i<n;i++)if(m[i]){let x=f[d[i]],g=(a.getX(i)-x[0]/x[3])**2+(a.getY(i)-x[1]/x[3])**2+(a.getZ(i)-x[2]/x[3])**2;g<x[5]&&(x[5]=g,x[4]=i)}let l=[];for(let i=0;i<r.length;i+=3){if(c?.(r[i])){l.push(r[i],r[i+1],r[i+2]);continue}let x=d[r[i]],g=d[r[i+1]],k=d[r[i+2]];x!==g&&g!==k&&k!==x&&l.push(f[x][4],f[g][4],f[k][4])}return l}function xo(t,e,o,c,a,r){let n=t.geometry,m=n.index,d=m.count,h=wo(n,e,o,r),f=new Uint32Array(d+h.length);f.set(m.array),f.set(h,d);let l=new Mt(f,1),i=t.onBeforeRender,x=t.onBeforeShadow;return g=>{n.setIndex(g?l:m),n.setDrawRange(0,g?d:1/0),t.onBeforeRender=g?function(...k){i.apply(this,k),a?.()?n.setDrawRange(d,h.length):n.setDrawRange(0,!c||c()?d:0)}:i,t.onBeforeShadow=g?function(...k){x.apply(this,k),n.setDrawRange(d,h.length)}:x}}function r1(t,e){let o=t.index,c=o.array,a=[];for(let n=0;n<c.length;n+=3)e(c[n])&&e(c[n+1])&&e(c[n+2])||a.push(c[n],c[n+1],c[n+2]);let r=new Mt(new c.constructor(a),1);return n=>t.setIndex(n?r:o)}function n1(t,e=0){let o=t.attributes.position,c=t.index.array,a=o.count,r=Int32Array.from({length:a},(f,l)=>l),n=f=>{for(;r[f]!==f;)f=r[f]=r[r[f]];return f},m=new Map,d=new Float32Array(a).fill(-9),h=new Float32Array(a);for(let f=0;f<a;f++){let l=Math.round(o.getX(f)*5e3)+","+Math.round(o.getY(f)*5e3)+","+Math.round(o.getZ(f)*5e3);m.has(l)?r[n(f)]=n(m.get(l)):m.set(l,f)}for(let f=0;f<c.length;f+=3)r[n(c[f])]=n(c[f+1]),r[n(c[f])]=n(c[f+2]);for(let f=0;f<a;f++){let l=n(f);d[l]=Math.max(d[l],o.getY(f)+e)}for(let f=0;f<a;f++)h[f]=d[n(f)];return h}var s1=!0;export{co as a,c1 as b,Gt as c,se as d,h1 as e,ka as f,La as g,f1 as h,po as i,x1 as j,w1 as k,b1 as l,Io as m,fo as n,He as o,y1 as p,z1 as q,M1 as r,k1 as s,L1 as t,_t as u,Go as v,Wo as w,q1 as x,T1 as y,A1 as z,H1 as A,D1 as B,Je as C,Qa as D,X1 as E,N1 as F,U1 as G,C1 as H,R1 as I,s1 as J,i1 as K};

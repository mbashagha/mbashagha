// The shadows of the trees move over the lawn. The garden picture stays as it is: sun-wide.webp and sun-tall.webp say
// where the sun lies on it (red) and what is lawn (green), and each blade takes the light found a little further along,
// swaying with the leaves. Without WebGL2, or for people who prefer less motion, the picture simply stays still.
const VIEWS={wide:{size:[1672,941],top:.63,horizon:.575,flecks:.44},tall:{size:[911,1727],top:.60,horizon:.583,flecks:.78}}
const VERTEX=`#version 300 es
in vec2 p;out vec2 q;uniform float top;void main(){q=vec2(p.x,mix(top,1.,p.y));gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}`
const FRAGMENT=`#version 300 es
precision highp float;uniform sampler2D picture,sun;uniform float t,horizon,shape,flecks;in vec2 q;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec4 m=texture(sun,q);if(m.g<.004){o=vec4(0.);return;}
 float d=1./max(q.y-horizon,.03);vec2 w=vec2((q.x-.5)*shape*d,d);            // the place on the lawn, in metres or so
 float gust=.40+.60*n(vec2(t*.21,w.x*.13+3.));                              // it freshens and drops, and not everywhere at once
 vec2 sway=vec2(.17*sin(t*.71+w.y*.45)+.07*sin(t*1.63+w.x*1.1),.21*sin(t*.53+w.x*.42+1.)+.08*sin(t*1.9+w.y*1.3))*gust
  +.22*(vec2(n(vec2(w.x*1.5+t*.34,w.y*1.5)),n(vec2(w.x*1.5,w.y*1.5-t*.31+7.)))-.5);
 vec2 g=w+sway;vec2 e=vec2(.5+g.x/(shape*g.y),horizon+1./g.y);vec4 f=texture(sun,e);
 float s=mix(m.r,f.r,smoothstep(.5,.95,f.g));
 vec2 a=vec2(g.x*.80+g.y*.60,g.y*.80-g.x*.60)+sway*.9;                       // along the shadows, and across them
 float leaf=.62*n(a*vec2(3.1,7.5)+vec2(t*.16,0.))+.38*n(a*vec2(7.3,15.)-vec2(0.,t*.22)+5.);leaf=smoothstep(.30,.72,leaf)*2.-1.;
 s+=leaf*(.95*s*(1.-s)+.10*s)*smoothstep(13.,5.,d);                          // single leaves show along the edges of the light
 float gap=n(a*vec2(1.5,3.6)+vec2(t*.10,2.))*.6+n(a*vec2(4.6,9.)+vec2(9.,t*.17))*.4;s+=flecks*smoothstep(.57,.80,gap)*(1.-smoothstep(.0,.6,s))*smoothstep(12.,4.5,d)*smoothstep(1.,.86,q.y);   // and where the leaves part, a fleck of sun in the shade
 float x=clamp(s-m.r,-.75,.75);vec3 c=texture(picture,q).rgb*pow(vec3(2.26,1.86,2.27),vec3(x));o=vec4(c,1.)*smoothstep(0.,.9,m.g);
}`
const load=async url=>{const i=new Image();i.decoding='async';i.src=url;await i.decode();return i}
export function leaves(sky){
 const vista=sky.querySelector('.vista'),old=sky.querySelector('.light-pass'),upright=matchMedia('(max-aspect-ratio:1/1)')
 const canvas=document.createElement('canvas');canvas.className='leaf-light';canvas.setAttribute('aria-hidden','true')
 canvas.style.cssText='position:absolute;left:0;width:100%;opacity:0;transition:opacity 1.4s;pointer-events:none'
 const gl=canvas.getContext('webgl2',{premultipliedAlpha:true,antialias:false,powerPreference:'low-power'})
 if(!gl)return {active(){}}
 vista.append(canvas)
 let alive=false,raf=0,then=0,time=8,program=null,at={},shown='',token=0,ready=false
 function build(){
   const part=(kind,text)=>{const s=gl.createShader(kind);gl.shaderSource(s,text);gl.compileShader(s);return s}
   program=gl.createProgram();gl.attachShader(program,part(gl.VERTEX_SHADER,VERTEX));gl.attachShader(program,part(gl.FRAGMENT_SHADER,FRAGMENT));gl.linkProgram(program)
   if(!gl.getProgramParameter(program,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(program)||'leaves')
   gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW)
   const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
   at={};for(const k of ['top','picture','sun','t','horizon','shape','flecks'])at[k]=gl.getUniformLocation(program,k)
   gl.uniform1i(at.picture,0);gl.uniform1i(at.sun,1);shown='';ready=false
 }
 function paper(unit,image){
   gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image)
   for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)
 }
 // The same file the page shows behind it, so that both have the same grain.
 async function dress(){
   const url=getComputedStyle(vista).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1]
   if(!url||url===shown||gl.isContextLost())return
   const mine=++token,key=upright.matches?'tall':'wide',v=VIEWS[key];shown=url;ready=false;canvas.style.opacity=0
   try{
     const [a,b]=await Promise.all([load(url),load(new URL('./summer/sun-'+key+'.webp',import.meta.url).href)])
     if(mine!==token||gl.isContextLost())return
     canvas.width=a.naturalWidth;canvas.height=Math.round(a.naturalHeight*(1-v.top));canvas.style.top=v.top*100+'%';canvas.style.height=(1-v.top)*100+'%'
     for(const u of [0,1]){gl.activeTexture(gl.TEXTURE0+u);const t=gl.getParameter(gl.TEXTURE_BINDING_2D);if(t)gl.deleteTexture(t)}
     paper(0,a);paper(1,b);gl.viewport(0,0,canvas.width,canvas.height)
     gl.uniform1f(at.top,v.top);gl.uniform1f(at.horizon,v.horizon);gl.uniform1f(at.flecks,v.flecks);gl.uniform1f(at.shape,v.size[0]/v.size[1])
     ready=true;draw();canvas.style.opacity=1;if(old)old.style.visibility='hidden'
   }catch{if(mine===token)shown=''}
 }
 function draw(){gl.uniform1f(at.t,time);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 function tick(now){
   raf=requestAnimationFrame(tick)
   if(then&&now-then<15)return                                              // no need for more than 60 pictures a second
   time+=Math.min(60,then?now-then:16)*.001;then=now
   if(ready)draw()
 }
 function active(v){
   if(v)dress()
   if(alive===v)return
   alive=v;then=0;cancelAnimationFrame(raf)
   if(alive)raf=requestAnimationFrame(tick)
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();token++;ready=false;shown='';canvas.style.opacity=0;if(old)old.style.visibility=''})
 canvas.addEventListener('webglcontextrestored',()=>{build();if(alive)dress()})
 build()
 new ResizeObserver(()=>{if(alive)dress()}).observe(vista)
 return {active,get state(){return {alive,ready,time,shown}},still(t){time=t;if(ready)draw()}}
}

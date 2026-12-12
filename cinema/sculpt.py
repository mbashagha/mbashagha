"""blender -b -t 4 -P cinema/sculpt.py from project root. Source study in pixels."""
import bpy, random, math, os
from math import sin,cos,pi,exp
from mathutils import Vector
random.seed(88)
bpy.ops.wm.read_factory_settings(use_empty=True)
path=os.path.dirname(os.path.abspath(__file__))
im=bpy.data.images.load(path+'/study.jpg')
def material(name,color,photo=False):
 m=bpy.data.materials.new(name);m.use_nodes=True
 n=m.node_tree.nodes; b=n['Principled BSDF'];b.inputs['Roughness'].default_value=.72
 b.inputs['Base Color'].default_value=(*color,1)
 if photo:
  t=n.new('ShaderNodeTexImage');t.image=im;m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
 return m
face=material('Portrait',(1,1,1),True)
hair=material('Ringlets',(1,1,1),True)
fine=material('Filaments',(.025,.012,.007))
def grid(name,N,H,fn,mat):
 v=[];uv=[];faces=[]
 for j in range(H+1):
  for i in range(N+1):
   x,y,z,u,w=fn(i/N,j/H)
   v.append((x*.00042,(z-1080)*.00042,(300-y)*.00042))
   uv.append((u/2172,1-w/724))
   k=len(v)-1
   if i*j:faces.append((k-N-2,k-N-1,k,k-1))
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],faces);me.update()
 obj=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(obj)
 lay=me.uv_layers.new()
 for l in me.loops:lay.data[l.index].uv=uv[l.vertex_index]
 for p in me.polygons:p.use_smooth=True
 me.materials.append(mat);mat.use_backface_culling=False
 return obj
def curve(y,keys):
 for (a,b),(c,d) in zip(keys,keys[1:]):
  if y<=c:return b+(d-b)*(y-a)/(c-a)
 return keys[-1][1]
def portrait(u,v):
 y=52+v*551
 # horizontal sections from profile and frontal landmarks
 width=curve(y,[(52,65),(116,147),(213,181),(358,192),(428,181),(498,150),(555,98),(586,56),(603,8)])
 a=(.5-u)*pi
 x=width*sin(a);q=abs(x)
 base=curve(y,[(52,952),(127,860),(180,836),(255,814),(300,838),(350,826),(399,816),(432,790),(456,798),(491,799),(508,812),(542,786),(576,797),(603,890)])
 z=base+(1090-base)*(1-cos(a))**1.43
 def g(cx,cy,s,h):return exp(-((q-cx)/s)**2-((y-cy)/h)**2)
 z+=19*g(69,303,45,27)-19*g(98,366,61,48)-48*g(0,352,26,74)-35*g(0,385,32,22)-20*g(29,392,13,14)+15*g(63,452,28,30)-12*g(0,294,21,57)
 return x,y,z,368-x,y
grid('Mo',96,90,portrait,face)
def cap(a,t):
 top=34
 end=curve(abs(a),[(0,124),(.48,116),(.79,173),(1.1,318),(1.32,603),(1.8,690),(pi,722)])
 y=top+(end-top)*t
 w=(max(0,1-((min(y,295)-34-261)/261)**2))**.5
 w*=1+.055*sin(a*11+y*.024)+.018*sin(19*a-y*.05)+.013*cos(37*a+.02*y)
 w*=1+.085*sin(a*8+y*.03)*t**4
 x=(253+max(0,y-338)*.16)*sin(a)*w
 z=1083-(271 if cos(a)>0 else 285)*cos(a)*w+max(0,y-300)*.07
 return x,y,z
def locks(a,t,region):
 x,y,z=cap(a,t);r=abs(a)
 if region==0:return x,y,z,368-x*.82,72+min(1,abs(x)/190)**4*75+t*22
 if region==1:return x,y,z,min(1280,max(1160,z+114)),min(559,max(135,y*.83))
 return x,y,z,1822+x*min(.79,.34+y/510),min(607,59+y*.80)
for a,b,region in [(pi,2.12,2),(2.12,1.07,1),(1.07,-1.07,0),(-1.07,-2.12,1),(-2.12,-pi,2)]:
 grid('Waves',48,48,lambda u,t: locks(a+(b-a)*u,t,region),hair)
# tapered free curls and finer strands around temples and nape
for i in range(196):
 a=random.uniform(1.26,5.02)
 t0=random.uniform(.22,.77);freq=random.uniform(7,16);phase=random.random()*6
 radius=random.choice([1,1.4,2.4,5,10])
 def strand(u,t):
  s=t0+(1-t0)*t;angle=a+.084*sin(freq*t+phase)*t
  x,y,z=cap(angle if angle<pi else angle-2*pi,s)
  k=radius*(1-t**4);d=15+24*sin(phase+t*freq)+k*cos(2*pi*u)
  return x+d*sin(angle)+k*sin(2*pi*u)*cos(angle),y+16*t*t,z-d*cos(angle)+k*sin(2*pi*u)*sin(angle),0,0
 grid('Curl',4,24,strand,fine)
bpy.ops.object.select_all(action='DESELECT')
for o in bpy.context.scene.objects:
 if o.name.startswith('Curl'):o.select_set(True);bpy.context.view_layer.objects.active=o
bpy.ops.object.join();bpy.context.object.name='Tendrils'
bpy.ops.export_scene.gltf(filepath=path+'/head.glb',export_format='GLB',export_image_format='JPEG',export_jpeg_quality=91)

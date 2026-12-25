# ver_unas.py : las uñas nuevas, de cerca, sin textura
import bpy,numpy as np,sys
from mathutils import Vector
import unas
d=np.load('/tmp/un.npz');fs=[int(x) for x in sys.argv[1].split(',')];lado=int(sys.argv[2]);bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def mt(n,c,r):m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;return m
A,B,C_=mt('p',(.55,.33,.24),.5),mt('q',(.60,.36,.27),.5),mt('u',(.70,.45,.38),.22)
def malla(n,v,t,m):
    me=bpy.data.meshes.new(n);me.from_pydata(v.tolist(),[],t.tolist());me.update();o=bpy.data.objects.new(n,me);S.collection.objects.link(o);me.materials.append(m)
    for p in me.polygons:p.use_smooth=True
malla('m',d['v'],d['t'],A)
for f in range(1,6):
    P,L=d[f'P{f}'],d[f'L{f}'];malla(f'P{f}',P.reshape(-1,3),unas.rejas(*P.shape[:2]).reshape(-1,3),B);malla(f'L{f}',L.reshape(-1,3),unas.rejas(*L.shape[:2]).reshape(-1,3),C_)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.9,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=48;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=lado;S.view_settings.view_transform='Standard'
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.lens=85;cam.clip_start=.002;L_=bpy.data.lights.new('l','AREA');lo=bpy.data.objects.new('l',L_);S.collection.objects.link(lo);L_.energy=.09;L_.size=.05
import mathutils;k=0
for f in fs:
    c,n,dd,a=[Vector(d[f'{q}{f}']) for q in 'cnda'];c=c+dd*(.0045 if len(sys.argv)>3 and sys.argv[3]=='e' else 0)
    VI={'a':((0,.15,1),(.9,.35,.55),(-.75,.9,.35),(.35,-.9,.45)),'e':((1.,.5,.15),(-1.,.5,.15),(1.,1.,-.3),(-1.,1.,-.3)),'p':((0,1,.25),(-.9,.6,-.1),(.9,.6,-.1),(0,1,-.5))}[sys.argv[3] if len(sys.argv)>3 else 'a']
    for (i,j,h) in VI:
        e=(a*i+dd*j+n*h).normalized();y=(dd-e*dd.dot(e)).normalized() if abs(dd.dot(e))<.9 else (n-e*n.dot(e)).normalized();x=y.cross(e);M=mathutils.Matrix((x,y,e)).transposed().to_4x4();M.translation=c+e*float(sys.argv[4] if len(sys.argv)>4 else .115);co.matrix_world=M
        p=c+(e*.6+x*-.9+y*.8)*.07;lo.location=p;lo.rotation_euler=(c-p).to_track_quat('-Z','Y').to_euler();S.render.filepath=f'/tmp/uv{k}.png';bpy.ops.render.render(write_still=True);k+=1
import cv2;v=[cv2.imread(f'/tmp/uv{i}.png') for i in range(k)];cv2.imwrite('/tmp/rx.png',np.vstack([np.hstack(v[4*i:4*i+4]) for i in range(k//4)]))

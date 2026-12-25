import bpy,sys,numpy as np,math
from mathutils import Vector
H_='/home/claude/w/hand/';S=.01;exec(open(H_+'mira.py').read().split("if os.environ.get('TACO'):")[0].split("import bpy,sys,os,math,numpy as np")[1].replace("from mathutils import Vector","import os\nfrom mathutils import Vector",1))
z=np.load(H_+(sys.argv[1] if len(sys.argv)>1 else 'manga0.npz'));P=z['P'];NT,NS=int(z['NT']),int(z['NS'])
F=[(i*NT+j,i*NT+(j+1)%NT,(i+1)*NT+(j+1)%NT,(i+1)*NT+j) for i in range(NS-1) for j in range(NT)]
me=bpy.data.meshes.new('w');me.from_pydata([tuple(v) for v in P*S],[],F);me.update();o=bpy.data.objects.new('w',me);sc.collection.objects.link(o)
for q in me.polygons:q.use_smooth=True
s=o.modifiers.new('s','SOLIDIFY');s.thickness=.007;s.offset=1;s=o.modifiers.new('u','SUBSURF');s.levels=s.render_levels=1
m=bpy.data.materials.new('t');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(.78,.79,.80,1);b.inputs['Roughness'].default_value=.9;me.materials.append(m)
src=open(H_+'mira.py').read();src=src[src.index("W=bpy.data.worlds.new('w')"):];src=src.split("VI={")[0];exec(src)
for n,t,d,D in (('a',(0,-60,-10),(-.3,.5,1),11),('b',(0,-60,-10),(-1,.3,.1),11),('c',(0,-60,-10),(.5,1,.4),11)):
    d=Vector(d).normalized();co.location=Vector(t)*S+d*D;co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();sc.render.filepath='/tmp/res/mg_%s.png'%n;bpy.ops.render.render(write_still=True)

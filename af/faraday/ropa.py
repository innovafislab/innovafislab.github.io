# ropa.py: traje de hacia 1850: levita casi negra, chaleco, camisa blanca de cuello alzado y corbatín negro de seda (lo ejecuta escena.py)
from mathutils.bvhtree import BVHTree
from PIL import Image as PI
f_=D['trajef'];fu_=D['trajefu'];uv_=D['trajeuv'];ce=uv_[fu_].mean(1);ce=np.c_[ce[:,0]*610,(1-ce[:,1])*610]
def reg(a,b,c,d):return (ce[:,0]>a)&(ce[:,0]<b)&(ce[:,1]>c)&(ce[:,1]<d)
r_cue,r_pec,r_laz,r_b1,r_b2=reg(455,612,0,37),reg(455,612,37,135),reg(488,584,140,264),reg(515,553,352,393),reg(518,550,398,450);r_abr=~(r_cue|r_pec|r_laz|r_b1|r_b2)
def trozo(n,m,v=None,sub=1):return malla(n,D['trajev'] if v is None else v,f_[m],fu_[m],uv_,sub=sub)
def ruido(ns,ln,b,esc,fu,di,ex=(1,1,1)):
    tc=ns.new('ShaderNodeTexCoord');mp=ns.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=ex;ln.new(tc.outputs['Object'],mp.inputs['Vector']);nz=ns.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=esc;nz.inputs['Detail'].default_value=4;ln.new(mp.outputs[0],nz.inputs['Vector']);bu=ns.new('ShaderNodeBump');bu.inputs['Strength'].default_value=fu;bu.inputs['Distance'].default_value=di;ln.new(nz.outputs['Fac'],bu.inputs['Height']);return bu,nz
def tela(n,col,ro,esc,fu,di,ex=(1,1,1),sheen=0,arr=0):
    m=simple(n,col,ro);nt,ns,ln=nodo(m);b=ns['Principled BSDF'];bu,_=ruido(ns,ln,b,esc,fu,di,ex)
    if arr:b2,_=ruido(ns,ln,b,9,arr,.02,(1,1,.55));ln.new(b2.outputs[0],bu.inputs['Normal'])
    ln.new(bu.outputs[0],b.inputs['Normal']);b.inputs['Sheen Weight'].default_value=sheen;b.inputs['Sheen Roughness'].default_value=.4;return m
LEV=tela('levita',(.020,.019,.021),.78,900,.35,.0006,sheen=.10,arr=.55);BLA=tela('camisa',(.80,.79,.76),.70,700,.15,.0004,arr=.25);SED=tela('seda',(.014,.014,.017),.42,34,.30,.0030,(.5,.5,2.0),sheen=.15);CHA=tela('chaleco',(.075,.060,.050),.62,500,.35,.0005,sheen=.15)
o=trozo('levita',r_abr);o.data.materials.append(LEV);o=trozo('camisa',r_pec);o.data.materials.append(BLA);o=trozo('boton',r_b1,sub=0);o.data.materials.append(simple('bot',(.012,.012,.012),.35))
# corbatín: el lazo del traje, algo mayor
v=D['trajev'].copy();q=np.unique(f_[r_laz]);c0=np.array([0,1.440,.089]);v[q]=(v[q]-c0)*[1.16,1.18,1.0]+c0+[0,.001,.014];o=trozo('lazo',r_laz,v);o.data.materials.append(SED)
# el cuello de la persona, medido desde su eje
nb=BVHTree.FromPolygons([tuple(p) for p in X(D['cv'][:13380])],D['cf'].tolist())
def radio(fi,h):
    c=Vector((0,-(.022+(h-1.44)*.35),h));d=Vector((math.sin(fi),-math.cos(fi),0));r=nb.ray_cast(c,d,.2);return min(r[3],.0665) if r[0] is not None else .0665
def banda(n,f0,f1,nf,nv,alt,rad,mt,grueso):
    P=[];Q=[];F_=np.linspace(f0,f1,nf);R0=np.array([np.mean([radio(a,h) for h in(1.455,1.468,1.480)]) for a in F_]);R0=np.convolve(np.pad(R0,3,mode='edge' if f1-f0<6.2 else 'wrap'),np.ones(7)/7,'valid')
    for i,a in enumerate(F_):
        for k in range(nv+1):
            t=k/nv;h=alt(a,t);r=R0[i]+rad(a,t);P.append((r*math.sin(a),-(.022+(h-1.44)*.35)-r*math.cos(a),h))
    for i in range(nf-1):
        for k in range(nv):j=i*(nv+1)+k;Q.append((j,j+nv+1,j+nv+2,j+1))
    m=bpy.data.meshes.new(n);m.from_pydata(P,[],Q);m.update();m.polygons.foreach_set('use_smooth',[True]*len(m.polygons));o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);s=o.modifiers.new('g','SOLIDIFY');s.thickness=grueso;s.offset=0;m.materials.append(mt);return o
zb=lambda a:1.434-.018*math.cos(a);g_=math.radians
ab=lambda a:min(a,2*math.pi-a)
banda('alzado',g_(17),2*math.pi-g_(17),90,8,lambda a,t:zb(a)+t*(.046+.026*math.exp(-((ab(a)-g_(17))/g_(26))**2)),lambda a,t:.005+.010*t+.004*t*math.exp(-((ab(a)-g_(17))/g_(22))**2),BLA,.0011)
banda('corbata',0,2*math.pi,90,10,lambda a,t:zb(a)-.008+t*(.043+.004*math.cos(a)),lambda a,t:.0125+.0045*math.sin(math.pi*t)+.0008*math.sin(7*math.pi*t+2*math.sin(3*a)),SED,.001)
# chaleco: la pechera, por delante, con el escote en pico (lo recorta la transparencia)
n_=np.zeros_like(D['trajev']);p4=D['trajev'][f_];fn=np.cross(p4[:,2]-p4[:,0],p4[:,3]-p4[:,1]);[np.add.at(n_,f_[:,k],fn) for k in range(4)];n_/=np.maximum(np.linalg.norm(n_,axis=1,keepdims=True),1e-9)
o=trozo('chaleco',r_pec,D['trajev']+n_*.0055,sub=2);nt,ns,ln=nodo(CHA);b=ns['Principled BSDF'];tc=ns.new('ShaderNodeTexCoord');se=ns.new('ShaderNodeSeparateXYZ');ln.new(tc.outputs['Object'],se.inputs[0])
def op(k,a,b_=None):
    q=ns.new('ShaderNodeMath');q.operation=k
    for i,z in enumerate((a,b_)):
        if z is None:continue
        if isinstance(z,(int,float)):q.inputs[i].default_value=z
        else:ln.new(z,q.inputs[i])
    return q.outputs[0]
bo=op('SUBTRACT',op('ABSOLUTE',se.outputs[0]),op('MULTIPLY',op('MAXIMUM',op('SUBTRACT',se.outputs[2],1.292),0.),.44));ln.new(op('GREATER_THAN',bo,0.),b.inputs['Alpha'])
# ribete del escote y dibujo menudo de la tela
ck=ns.new('ShaderNodeTexChecker');ck.inputs['Scale'].default_value=260;ck.inputs['Color1'].default_value=(.085,.066,.052,1);ck.inputs['Color2'].default_value=(.050,.040,.036,1);ln.new(tc.outputs['Object'],ck.inputs['Vector']);mi=ns.new('ShaderNodeMix');mi.data_type='RGBA';ln.new(op('LESS_THAN',bo,.0022),mi.inputs[0]);ln.new(ck.outputs[0],mi.inputs[6]);mi.inputs[7].default_value=(.020,.017,.016,1);ln.new(mi.outputs[2],b.inputs['Base Color']);o.data.materials.append(CHA)
dg=bpy.context.evaluated_depsgraph_get();ch=BVHTree.FromObject(o,dg);BT=simple('bch',(.30,.22,.10),.28,Metallic=.9)
for h in(1.272,1.232,1.192,1.152):
    r=ch.ray_cast(Vector((0,-.4,h)),Vector((0,1,0)),.5)
    if r[0] is None:continue
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,radius=.0058,location=r[0]);k=bpy.context.object;k.scale=(1,.42,1);bpy.ops.object.shade_smooth();k.data.materials.append(BT)

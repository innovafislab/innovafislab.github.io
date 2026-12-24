# com.py: lo común a las imágenes de Recursos hechas con Blender. Todo en milímetros; x, a la derecha; y, hacia arriba en la imagen; z, hacia la cámara, que mira recto desde arriba
import bpy,math,os,time,addon_utils
S=.1;C=bpy.context
def nueva():
    bpy.ops.wm.read_factory_settings(use_empty=True);addon_utils.enable('cycles');sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.cycles.use_adaptive_sampling=True;sc.cycles.adaptive_threshold=.012;sc.cycles.max_bounces=8;sc.cycles.caustics_reflective=False;sc.cycles.caustics_refractive=False;sc.render.threads_mode='AUTO';return sc
def enl(o):
    bpy.context.scene.collection.objects.link(o);return o
def lin(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in v)+(1,)
class Nd:
    # un material de nodos, con atajos
    def __init__(s,n):
        s.m=bpy.data.materials.new(n);s.m.use_nodes=True;s.t=s.m.node_tree;s.n=s.t.nodes;s.n.clear();s.out=s.n.new('ShaderNodeOutputMaterial');s.b=s.n.new('ShaderNodeBsdfPrincipled');s.l(s.b.outputs[0],s.out.inputs[0]);s.co=s.n.new('ShaderNodeTexCoord')
    def l(s,a,b):s.t.links.new(a,b)
    def set(s,**k):
        for q,v in k.items():s.b.inputs[q.replace('_',' ')].default_value=v
        return s
    def nodo(s,t,**k):
        n=s.n.new('ShaderNode'+t)
        for q,v in k.items():setattr(n,q,v)
        return n
    def mat(s,a,op,b):
        n=s.nodo('Math',operation=op)
        for i,v in enumerate((a,b)):
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            elif v is not None:s.l(v,n.inputs[i])
        return n.outputs[0]
    def ruido(s,esc,det=3,rug=.5,vec=None,dist=0):
        mp=s.nodo('Mapping');mp.inputs['Scale'].default_value=esc if isinstance(esc,tuple) else (esc,)*3;s.l(vec or s.co.outputs['Object'],mp.inputs[0]);n=s.nodo('TexNoise');n.inputs['Scale'].default_value=1;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=rug;n.inputs['Distortion'].default_value=dist;s.l(mp.outputs[0],n.inputs['Vector']);return n.outputs[0]
    def rampa(s,f,*p,itp='LINEAR'):
        r=s.nodo('ValToRGB');r.color_ramp.interpolation=itp;e=r.color_ramp.elements
        while len(e)>1:e.remove(e[-1])
        for i,(x,c) in enumerate(p):
            c=c if isinstance(c,tuple) else (c,c,c,1);q=e[0] if i==0 else e.new(x);q.position=x;q.color=c
        s.l(f,r.inputs[0]);return r.outputs[0]
    def mez(s,f,a,b,modo='MIX'):
        n=s.nodo('Mix',data_type='RGBA',blend_type=modo)
        for q,v in((n.inputs[0],f),(n.inputs[6],a),(n.inputs[7],b)):
            if isinstance(v,(int,float)):q.default_value=v
            elif isinstance(v,tuple):q.default_value=v
            else:s.l(v,q)
        return n.outputs[2]
    def relieve(s,h,fuerza,dist,nor=None):
        n=s.nodo('Bump');n.inputs['Strength'].default_value=fuerza;n.inputs['Distance'].default_value=dist*S;s.l(h,n.inputs['Height'])
        if nor:s.l(nor,n.inputs['Normal'])
        return n.outputs[0]
    def imagen(s,f,x0,x1,y0,y1,col='Non-Color'):
        # imagen puesta en el plano: cubre de x0 a x1 y de y0 a y1 (mm), en coordenadas del objeto
        mp=s.nodo('Mapping',vector_type='POINT');mp.inputs['Location'].default_value=(-x0/(x1-x0),-y0/(y1-y0),0);mp.inputs['Scale'].default_value=(1/(S*(x1-x0)),1/(S*(y1-y0)),1);s.l(s.co.outputs['Object'],mp.inputs[0]);n=s.nodo('TexImage',extension='CLIP',interpolation='Cubic');n.image=bpy.data.images.load(f,check_existing=True);n.image.colorspace_settings.name=col;s.l(mp.outputs[0],n.inputs[0]);return n
    def arriba(s,k=.7):
        # 1 en las caras que miran a la cámara
        g=s.nodo('NewGeometry');q=s.nodo('SeparateXYZ');s.l(g.outputs['Normal'],q.inputs[0]);return s.mat(q.outputs[2],'GREATER_THAN',k)
def acero(n,col=(.60,.61,.62,1),rug=.30,marcas=None,cep=0):
    # acero cromado satinado: micro relieve muy fino, manchas de brillo casi invisibles y algún roce
    k=Nd(n);a=k.ruido((22,22,22),2,.6);b=k.ruido((1.1,1.6,1.1),3,.55);r=k.ruido((.9,46,46),2,.5) if cep else k.ruido((3.5,60,60),2,.5)
    ro=k.mat(k.mat(b,'MULTIPLY',.12),'ADD',rug-.06);ro=k.mat(ro,'ADD',k.mat(k.mat(r,'SUBTRACT',.5),'MULTIPLY',.22 if cep else .06));base=k.mez(k.mat(b,'MULTIPLY',.35),col,tuple(c*.86 for c in col[:3])+(1,));h=k.mat(k.mat(a,'MULTIPLY',.6),'ADD',k.mat(r,'MULTIPLY',.8 if cep else .25));k.set(Metallic=1.)
    nor=k.relieve(h,.16,.012)
    if marcas:
        im=k.imagen(*marcas);g=k.mat(im.outputs[0],'MULTIPLY',k.arriba());ng=k.mat(1,'SUBTRACT',g);base=k.mez(g,base,(.006,.0065,.0075,1));ro=k.mat(k.mat(ro,'MULTIPLY',ng),'ADD',k.mat(g,'MULTIPLY',.55));k.l(ng,k.b.inputs['Metallic']);nor=k.relieve(ng,.9,.030,nor)
    k.l(base,k.b.inputs['Base Color']);k.l(ro,k.b.inputs['Roughness']);k.l(nor,k.b.inputs['Normal']);return k.m
def liso(n,col,rug=.4,met=0.,grano=.0,esc=30,**kw):
    k=Nd(n);c=lin(col) if isinstance(col,str) else col;b=k.ruido((1.3,1.3,1.3),3,.55);k.l(k.mez(k.mat(b,'MULTIPLY',.22),c,tuple(v*.82 for v in c[:3])+(1,)),k.b.inputs['Base Color']);k.l(k.mat(k.mat(b,'MULTIPLY',.14),'ADD',rug-.07),k.b.inputs['Roughness']);k.set(Metallic=met)
    if grano:k.l(k.relieve(k.ruido((esc,)*3,2,.6),.35,grano),k.b.inputs['Normal'])
    for q,v in kw.items():k.b.inputs[q.replace('_',' ')].default_value=v
    return k.m
def extr(n,cont,z0,z1,m,bis=.25,res=3,hue=(),par=None):
    # contorno plano de puntos [x, y] (o [x, y, 'c'] si la curva pasa suave por él) subido de z0 a z1, con el canto redondeado; hue: agujeros
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='2D';c.fill_mode='BOTH';b=min(bis,(z1-z0)/2-1e-4);c.extrude=((z1-z0)/2-b)*S;c.bevel_depth=b*S;c.bevel_resolution=res;c.resolution_u=14
    for P in(cont,*hue):
        s=c.splines.new('BEZIER');s.bezier_points.add(len(P)-1);s.use_cyclic_u=True;N=len(P);cx=sum(p[0] for p in P)/N;cy=sum(p[1] for p in P)/N
        for i,p in enumerate(P):
            q=s.bezier_points[i];q.co=(p[0]*S,p[1]*S,0);t='AUTO' if len(p)>2 and p[2]=='c' else 'VECTOR';q.handle_left_type=q.handle_right_type=t
    # el bisel de las curvas crece hacia fuera: se mete lo mismo hacia dentro
    c.offset=-b*S;o=enl(bpy.data.objects.new(n,c));o.location=(0,0,(z0+z1)/2*S);c.materials.append(m)
    if par:o.parent=par
    return o
def rect(x0,y0,x1,y1,r=0,k=5):
    if r<=0:return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
    P=[]
    for cx,cy,a in((x1-r,y1-r,0),(x0+r,y1-r,90),(x0+r,y0+r,180),(x1-r,y0+r,270)):
        for i in range(k+1):t=math.radians(a+90*i/k);P.append([cx+r*math.cos(t),cy+r*math.sin(t)])
    return P
def circ(x,y,r,n=48):return [[x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n)] for i in range(n)]
def torno(n,P,m,loc=(0,0,0),eje='z',seg=96,par=None):
    # perfil [r, h] girado alrededor de su eje
    import bmesh
    V=[];F=[];N=len(P)
    for i in range(seg):
        a=2*math.pi*i/seg
        for r,h in P:
            x,y,z=r*math.cos(a),r*math.sin(a),h;V.append({'z':(x,y,z),'y':(x,z,-y),'x':(z,x,y)}[eje])
    for i in range(seg):
        for j in range(N-1):a=i*N+j;b=((i+1)%seg)*N+j;F.append((a,b,b+1,a+1))
    e=bpy.data.meshes.new(n);e.from_pydata([tuple(v*S for v in p) for p in V],[],F);e.materials.append(m);o=enl(bpy.data.objects.new(n,e));o.location=tuple(v*S for v in loc)
    bm=bmesh.new();bm.from_mesh(e);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(e);bm.free()
    for p in e.polygons:p.use_smooth=True
    o.modifiers.new('es','EDGE_SPLIT').split_angle=math.radians(38)
    if par:o.parent=par
    return o
def luz(n,pos,mira,tx,ty,W,col=(1,1,1)):
    from mathutils import Vector
    d=bpy.data.lights.new(n,'AREA');d.shape='RECTANGLE';d.size=tx*S;d.size_y=ty*S;d.energy=W;d.color=col;o=enl(bpy.data.objects.new(n,d));o.location=tuple(v*S for v in pos);o.rotation_euler=(Vector(mira)-Vector(pos)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;return o
def mundo(cen,hor,fz=1.):
    w=bpy.data.worlds.new('w');bpy.context.scene.world=w;w.use_nodes=True;t=w.node_tree;t.nodes.clear();o=t.nodes.new('ShaderNodeOutputWorld');b=t.nodes.new('ShaderNodeBackground');g=t.nodes.new('ShaderNodeTexCoord');s=t.nodes.new('ShaderNodeSeparateXYZ');r=t.nodes.new('ShaderNodeValToRGB');t.links.new(g.outputs['Generated'],s.inputs[0]);t.links.new(s.outputs[2],r.inputs[0]);r.color_ramp.elements[0].position=.0;r.color_ramp.elements[0].color=(*hor,1);r.color_ramp.elements[1].position=1.;r.color_ramp.elements[1].color=(*cen,1);t.links.new(r.outputs[0],b.inputs[0]);b.inputs[1].default_value=fz;t.links.new(b.outputs[0],o.inputs[0])
def recoge(z,x0,x1,y0,y1,n='rec'):
    # superficie que solo recoge sombras
    e=bpy.data.meshes.new(n);e.from_pydata([(x0*S,y0*S,z*S),(x1*S,y0*S,z*S),(x1*S,y1*S,z*S),(x0*S,y1*S,z*S)],[],[(0,1,2,3)]);o=enl(bpy.data.objects.new(n,e));o.is_shadow_catcher=True;return o
def foto(f,x0,x1,y0,y1,ppm,mu=192,exp=0.):
    sc=bpy.context.scene;cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=max(x1-x0,y1-y0)*S;cam.clip_end=1000;o=enl(bpy.data.objects.new('c',cam));o.location=((x0+x1)/2*S,(y0+y1)/2*S,60);sc.camera=o;sc.render.resolution_x=round((x1-x0)*ppm);sc.render.resolution_y=round((y1-y0)*ppm);sc.render.resolution_percentage=100;sc.cycles.samples=mu;sc.view_settings.exposure=exp;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.compression=30;sc.render.filepath=f;t=time.time();bpy.ops.render.render(write_still=True);print('FOTO',f,sc.render.resolution_x,sc.render.resolution_y,'%.0f s'%(time.time()-t),flush=True)

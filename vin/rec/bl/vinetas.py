# vinetas.py: las viñetas de Recursos. «aparatos» (calibre y multímetro en la mesa) y «errores» (la gráfica dibujada en una hoja)
#   v/bin/python vinetas.py aparatos|errores ancho muestras [salida]
import sys,math,os;sys.path.insert(0,'/home/claude/w/bl')
import com;from com import *
import bmesh,numpy as np
from mathutils import Vector,Matrix
Q,AN,MU=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);SAL=sys.argv[4] if len(sys.argv)>4 else '/home/claude/w/bl/out/vin-%s.png'%Q;B='/home/claude/w/bl/'
def carga(f,*mas):
    # las piezas de otro guion, sin sus fotos
    a=sys.argv;sys.argv=[f,'nada',*mas];g={'__name__':'pieza'};exec(compile(open(B+f).read(),f,'exec'),g);sys.argv=a;return g
sc=nueva();com.nueva=lambda:bpy.context.scene
if Q=='aparatos':
    c=carga('calibre3.py','esc_=V',*os.environ.get('CAL','').split());p=carga('poli.py')
    TE=os.environ.get('TECHO') # con el techo claro y seguido de la página, en vez de con focos
    for o in list(bpy.data.objects):
        if not TE and (o.type=='LIGHT' or o.name=='techo'):bpy.data.objects.remove(o)
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.render.film_transparent=False
# ---- mesa de listones de roble claro
def mesa():
    k=Nd('mesa');co=k.co.outputs['Object'];br=k.nodo('TexBrick',offset=.37,offset_frequency=2,squash=1.);mp=k.nodo('Mapping');mp.inputs['Scale'].default_value=(1/S,)*3;k.l(co,mp.inputs[0]);k.l(mp.outputs[0],br.inputs['Vector'])
    for q,v in(('Scale',1.),('Mortar Size',.10),('Mortar Smooth',.5),('Bias',0.),('Brick Width',330.),('Row Height',42.)):br.inputs[q].default_value=v
    br.inputs['Color1'].default_value=(0,0,0,1);br.inputs['Color2'].default_value=(1,1,1,1);br.inputs['Mortar'].default_value=(.5,.5,.5,1)
    ton=k.nodo('SeparateColor');k.l(br.outputs['Color'],ton.inputs[0]);t=ton.outputs[0]
    # cada listón, con su veta corrida
    ds=k.nodo('CombineXYZ');k.l(k.mat(t,'MULTIPLY',37.),ds.inputs[0]);k.l(k.mat(t,'MULTIPLY',91.),ds.inputs[1]);ad=k.nodo('VectorMath',operation='ADD');k.l(co,ad.inputs[0]);k.l(ds.outputs[0],ad.inputs[1]);V=ad.outputs[0]
    g=k.ruido((.045,.95,.95),5,.62,V,.6);v=k.ruido((.10,5.5,5.5),4,.6,V,.2);po=k.ruido((.55,17,17),2,.5,V)
    b=k.rampa(g,(.28,lin('#a8743f')),(.45,lin('#c4935b')),(.60,lin('#d6aa72')),(.78,lin('#ba864e')));b=k.mez(k.mat(k.rampa(v,(.38,0.),(.70,1.)),'MULTIPLY',.42),b,lin('#94622f'));b=k.mez(k.mat(k.rampa(po,(.60,0.),(.70,1.)),'MULTIPLY',.50),b,lin('#6c431f'))
    b=k.mez(k.mat(t,'MULTIPLY',.42),b,lin('#a4703c'));b=k.mez(k.mat(br.outputs['Fac'],'MULTIPLY',.75),b,lin('#5a3819'));k.l(b,k.b.inputs['Base Color'])
    ro=k.mat(k.mat(v,'MULTIPLY',.16),'ADD',.36);k.l(ro,k.b.inputs['Roughness']);k.b.inputs['Coat Weight'].default_value=.10;k.b.inputs['Coat Roughness'].default_value=.30;h=k.mat(k.mat(po,'MULTIPLY',-.5),'SUBTRACT',k.mat(br.outputs['Fac'],'MULTIPLY',1.2));k.l(k.relieve(h,.25,.10),k.b.inputs['Normal']);return k.m
def plano(n,x0,x1,y0,y1,z,m,par=None):
    e=bpy.data.meshes.new(n);e.from_pydata([(x0*S,y0*S,z*S),(x1*S,y0*S,z*S),(x1*S,y1*S,z*S),(x0*S,y1*S,z*S)],[],[(0,1,2,3)]);e.materials.append(m);o=enl(bpy.data.objects.new(n,e))
    if par:o.parent=par
    return o
MESA=plano('mesa',-900,900,-700,900,0,c['MESA'] if Q=='aparatos' else mesa()) # los aparatos, en la mesa azul de las prácticas
def cam(mira,dist,ele,azi,f=70,foc=None,apert=0):
    # ele: altura sobre la mesa en grados; azi: giro alrededor
    e,a=math.radians(ele),math.radians(azi);M=Vector(mira)*S;d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)));k=bpy.data.cameras.new('c');k.lens=f;k.sensor_width=36;k.clip_end=5000;o=enl(bpy.data.objects.new('c',k));o.location=M+d*dist*S;o.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();sc.camera=o
    if apert:k.dof.use_dof=True;k.dof.focus_distance=((Vector(foc or mira)*S)-o.location).length;k.dof.aperture_fstop=apert
    return o
def haz(exp=0.):
    sc.render.resolution_x=AN;sc.render.resolution_y=round(AN*.625);sc.render.resolution_percentage=100;sc.cycles.samples=MU;sc.cycles.use_denoising=True;sc.cycles.denoiser='OPENIMAGEDENOISE';sc.view_settings.exposure=exp;sc.render.filepath=SAL;sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGB';import time;t=time.time();bpy.ops.render.render(write_still=True);print('FOTO',SAL,round(time.time()-t),'s')
if Q=='errores':
    # ---- hoja: algo levantada en una esquina, como toda hoja suelta
    HW,HH=137,120;N,M=137,120;V=[];F=[];r=np.random.default_rng(4)
    def alto(x,y):
        d=math.hypot(max(0,x-(HW-52)),max(0,y-(HH-44)));e=max(0,(x-(HW-40))+(y-(HH-30))*1.0-6)/40;a=max(0,(16-x)+(18-y))/34
        return .12+9*e*e+3.2*a*a+.35*math.sin(x/31+.6)*math.sin(y/27+1.1)+.35
    for j in range(M+1):
        for i in range(N+1):x,y=HW*i/N,HH*j/M;V.append((x*S,y*S,alto(x,y)*S))
    for j in range(M):
        for i in range(N):a=j*(N+1)+i;F.append((a,a+1,a+N+2,a+N+1))
    e=bpy.data.meshes.new('hoja');e.from_pydata(V,[],F)
    for q in e.polygons:q.use_smooth=True
    k=Nd('papel');im=k.imagen(B+'tex/hoja.png',0,180,0,120,'sRGB');h=k.imagen(B+'tex/hojah.png',0,180,0,120);k.l(im.outputs[0],k.b.inputs['Base Color']);k.set(Roughness=.78);k.b.inputs['Specular IOR Level'].default_value=.22;k.l(k.relieve(h.outputs[0],.35,.06),k.b.inputs['Normal'])
    tr=k.nodo('BsdfTranslucent');k.l(im.outputs[0],tr.inputs[0]);mx=k.nodo('MixShader');mx.inputs[0].default_value=.16;k.l(k.b.outputs[0],mx.inputs[1]);k.l(tr.outputs[0],mx.inputs[2]);k.l(mx.outputs[0],k.out.inputs[0]);e.materials.append(k.m);HO=enl(bpy.data.objects.new('hoja',e));so=HO.modifiers.new('g','SOLIDIFY');so.thickness=.10*S;so.offset=-1
    # ---- lápices de color, hexagonales, afilados: donde el cono corta el lacado salen solas las ondas
    def lapiz(col,mina,pos,ang,L=90,z=.05):
        ri,rc,ta=3.45,1.55,.180;nt,ss=264,[];s=0
        while s<27:ss.append(s);s+=.045 if s<1 else .11 if s<11.5 else .055 if s<24 else .3
        ss+=[30,60,L-.2];FI=[(L+.25,.985),(L+.7,.93),(L+1.1,.80),(L+1.35,.60),(L+1.5,.32)];V=[];F=[];mi=[];fi=[2*math.pi*i/nt for i in range(nt)]
        def hx(a):
            u=(a+math.pi/6)%(math.pi/3)-math.pi/6;return (( ri/math.cos(u))**-26+(ri*1.105)**-26)**(-1/26)
        def co(s):return math.sqrt((s*ta)**2+.30**2)-(.30-.24 if s>0 else .06)
        RH=[hx(a) for a in fi]
        for s in ss:
            for a,h in zip(fi,RH):q=min(h,co(s));V.append((s*S,q*math.cos(a)*S,q*math.sin(a)*S))
        for s,q in FI:
            for a,h in zip(fi,RH):V.append((s*S,(q*h*(1-(1-q)*.0))*math.cos(a)*S,q*h*math.sin(a)*S))
        ss+=[q for q,_ in FI]
        for j in range(len(ss)-1):
            for i in range(nt):
                b=(i+1)%nt;F.append((j*nt+i,(j+1)*nt+i,(j+1)*nt+b,j*nt+b));sm=(ss[j]+ss[j+1])/2;cr=co(sm);mi.append(0 if RH[i]<cr else 2 if cr<rc else 1)
        F.append(tuple(range(nt)));mi.append(2);n0=(len(ss)-1)*nt;F.append(tuple(n0+i for i in range(nt)));mi.append(0);e=bpy.data.meshes.new('lap');e.from_pydata(V,[],F)
        lac=liso('laca',col,.20);lac.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.7;lac.node_tree.nodes['Principled BSDF'].inputs['Coat Roughness'].default_value=.08
        k=Nd('cedro');g=k.ruido((.35,7,7),4,.6);b=k.rampa(g,(.30,lin('#c79566')),(.55,lin('#ddb283')),(.75,lin('#cb9a69')));k.l(b,k.b.inputs['Base Color']);k.set(Roughness=.62);k.l(k.relieve(k.ruido((1.2,20,20),2,.5),.3,.05),k.b.inputs['Normal']);mn=liso('mina',mina,.42,0,.03,30)
        for m in(lac,k.m,mn):e.materials.append(m)
        for q,m in zip(e.polygons,mi):q.material_index=m;q.use_smooth=True
        bm=bmesh.new();bm.from_mesh(e);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(e);bm.free();o=enl(bpy.data.objects.new('lap',e));o.modifiers.new('es','EDGE_SPLIT').split_angle=math.radians(24)
        # tumbado sobre una cara: el eje queda a la altura del hexágono, y la punta, en el aire
        o.rotation_euler=(0,0,math.radians(ang));o.location=tuple(v*S for v in(pos[0],pos[1],ri+z));return o
    # los dos lápices, enteros, en la mesa, junto a la hoja
    L1=eval(os.environ.get('L1','((147.3,87),-88,80)'));L2=eval(os.environ.get('L2','((158.3,81),-85.5,73)'));lapiz('#1d3f9e','#173480',*L1);lapiz('#b9191c','#a81518',*L2)
    mundo((.55,.57,.60),(.22,.22,.24),.55);luz('ventana',(-260,330,330),(70,60,0),230,170,9000,(1,.985,.96));luz('panel',(160,60,520),(80,60,0),300,240,2300,(.97,.985,1));luz('rebote',(330,-150,200),(80,50,0),170,120,900,(1,.97,.93))
    sc.view_settings.look='None';sc.view_settings.view_transform='Khronos PBR Neutral'
    cam((float(os.environ.get('TX','93.5')),float(os.environ.get('TY','46')),0),float(os.environ.get('DI','412')),float(os.environ.get('EL','60')),float(os.environ.get('AZ','4')),f=95);haz(float(os.environ.get('EX','1.0')))
if Q=='aparatos':
    def grupo(objs,pos,ang):
        v=enl(bpy.data.objects.new('gr',None))
        for o in objs:o.parent=v
        v.location=tuple(q*S for q in pos);v.rotation_euler=(0,0,math.radians(ang));return v
    # solo el multímetro y sus cables; el tablero no sale
    for n,o in p['G'].items():
        if n in('poli','mando'):continue
        for q in[o]+list(o.children_recursive):q.hide_render=True
    # el origen del multímetro, en su centro
    X,Y=p['X'],p['Y'];cx,cy=X(1031),Y(328)
    ab_=1.0
    def calco(f,x,y,w,h,z,par):
        # trozo (x, y, w, h: medidas de la página) de lo escrito en la cara
        k=Nd('calco');im=k.imagen(f,X(818),X(1240),Y(656),Y(0),'sRGB');k.l(im.outputs[0],k.b.inputs['Base Color']);k.set(Roughness=.45);t=k.nodo('BsdfTransparent');m=k.nodo('MixShader');k.l(im.outputs[1],m.inputs[0]);k.l(t.outputs[0],m.inputs[1]);k.l(k.b.outputs[0],m.inputs[2]);k.l(m.outputs[0],k.out.inputs[0]);o=plano('calco',X(x),X(x+w),Y(y+h),Y(y),z,k.m,par);o.visible_shadow=False
    ZM=p['ZM'];PO=p['G']['poli'];T=B+'tex/cara.png'
    calco(T,884,58,294,108,ZM+.16,PO);calco(T,874,190,78,30,ZM+1.74,PO);calco(T,956,186,266,456,ZM+.03,PO);calco(T,846,222,110,420,ZM+.03,PO)
    p['R'].rotation_euler[2]=-math.radians(2*360/22)
    LE=p['LE']
    for k,x in(('cr',1155),('cn',1070)):LE[k].location=(X(x)*S,Y(584)*S,ZM*S)
    ME=grupo([PO,p['G']['mando'],LE['cr'],LE['cn']],(0,0,0),0)
    for q in('pr','pn'):
        for o in LE[q].children_recursive:o.hide_render=True
    for o in ME.children:o.location=o.location-Vector((cx*S,cy*S,0))
    MA=float(os.environ.get('MA','-9'));ME.location=(float(os.environ.get('MX','62'))*S,float(os.environ.get('MY','5'))*S,0);ME.rotation_euler[2]=math.radians(MA)
    # los cables salen de las clavijas, pasan por encima del canto, bajan a la mesa y acaban en sus puntas, que descansan delante: nada sale de la imagen
    bpy.context.view_layer.update()
    def cable(k,P,W,m,r=1.05):
        # P: desde la clavija, en sus ejes; W: ya sobre la mesa, en los de la mesa
        M=LE[k].matrix_world;Q=[M@(Vector(q)*S) for q in P]+[Vector(q)*S for q in W];c=bpy.data.curves.new('cable','CURVE');c.dimensions='3D';c.bevel_depth=r*S;c.bevel_resolution=8;c.resolution_u=30;s=c.splines.new('BEZIER');s.bezier_points.add(len(Q)-1)
        for q,v in zip(s.bezier_points,Q):q.co=v;q.handle_left_type=q.handle_right_type='AUTO'
        c.materials.append(m);enl(bpy.data.objects.new('cable',c))
    def punta(at,ang,c,cs):
        # punta de prueba tumbada: at, el extremo de la aguja; ang, hacia dónde queda el mango
        g=enl(bpy.data.objects.new('pta',None));y=math.radians
        torno('aguja',[[0,0],[.25,.4],[.95,3.4],[1.0,4.2],[1.0,17]],p['NIQ'],(0,0,0),'y',40,par=g);torno('capu',[[1.0,14.6],[2.0,14.9],[2.25,15.8],[2.25,19]],p['NEG'],(0,0,0),'y',48,par=g)
        torno('guar',[[2.0,18.2],[5.6,18.5],[6.3,19.2],[6.3,20.2],[5.5,21.2],[4.0,22.2],[3.7,24]],c,(0,0,0),'y',72,par=g);pr=[[3.7,23],[4.0,26]]
        for i in range(9):q=28+i*2.6;pr+=[[4.35,q],[4.35,q+1.35],[3.95,q+1.65],[3.95,q+2.3]]
        pr+=[[4.4,53],[4.7,64],[4.6,80],[4.1,88],[3.2,91.5],[2.0,92.5]];torno('mang',pr,c,(0,0,0),'y',72,par=g);pr=[[1.95,91.5]]
        for i in range(4):q=93+i*2.2;pr+=[[2.0-.12*i,q],[2.0-.12*i,q+1.3],[1.45,q+1.5],[1.45,q+2.0]]
        torno('ali',pr+[[1.3,102.2],[.9,102.4]],cs,(0,0,0),'y',48,par=g)
        g.location=(at[0]*S,at[1]*S,5.2*S);g.rotation_euler=(0,0,math.radians(ang-90));u=(math.cos(math.radians(ang)),math.sin(math.radians(ang)));return [(at[0]+u[0]*d,at[1]+u[1]*d,z) for d,z in((96,5.2),(103,5.0),(112,3.2))]
    RN=[float(v) for v in os.environ.get('PN','-104,-84,-7').split(',')];RR=[float(v) for v in os.environ.get('PR','-92,-101,-6').split(',')]
    fn=punta(RN[:2],RN[2],p['NEG'],p['NEB']);fr=punta(RR[:2],RR[2],p['ROJ'],p['ROO'])
    cable('cn',[(0,-9,4.8),(0,-14,4.8),(-.6,-21,2.5),(-2.4,-31,-13)],eval(os.environ.get('WN','[(47,-97,1.2),(33,-103,1.1)]'))+fn[::-1],p['NEB'])
    cable('cr',[(0,-9,4.8),(0,-14,4.8),(.4,-21,2.5),(.6,-31,-13)],eval(os.environ.get('WR','[(76,-103,1.2),(58,-116,1.1),(38,-112,1.1)]'))+fr[::-1],p['ROO'])
    # el calibre de clase, con la misma pieza que en la página: un cilindro de haya de 23,65 mm
    ab=23.65;c['MOV'].location.x=ab*S;c['VAR'].location.x=(c['RX'][1]+ab)*S
    for o in list(c['PIE'].children):bpy.data.objects.remove(o)
    torno('pieza',[[0,0],[5.7,0],[6,.3],[6,ab-.3],[5.7,ab],[0,ab]],c['madera'](),(0,c['YM'],6),'x',160,par=c['PIE'])
    CA=grupo([c['FIJ'],c['MOV'],c['VAR'],c['PIE']],(float(os.environ.get('CX','-100')),float(os.environ.get('CY','-38')),0),float(os.environ.get('CA','50')))
    if not TE:
        mundo((.55,.57,.60),(.20,.20,.22),.6);luz('ventana',(-300,330,340),(0,0,0),240,180,11000,(1,.985,.96));luz('panel',(60,80,560),(0,0,0),320,260,2600,(.97,.985,1));luz('rebote',(330,-190,220),(0,0,0),190,130,1300,(1,.97,.93))
        for x,w,W in((-150,40,float(os.environ.get('T1','700'))),(20,26,float(os.environ.get('T2','420')))):
            o=luz('tira',(x,120,240),(x+30,-20,0),w,300,W,(1,.995,.985))
    sc.view_settings.look='None';sc.view_settings.view_transform='Khronos PBR Neutral'
    cam((float(os.environ.get('TX','0')),float(os.environ.get('TY','-14')),6),float(os.environ.get('DI','760')),float(os.environ.get('EL','54')),float(os.environ.get('AZ','0')),f=85);haz(float(os.environ.get('EX','.35')))

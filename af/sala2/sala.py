# sala.py : lo ejecuta lab.py. La sala, lo que hay en ella, la luz y la cámara
X0,X1,Y0,Y1=-5.0,6.6,-6.2,8.2
# ---------------------------------------------------------------- suelo, techo, paredes
caja(SUE,X0-.1,X1+.1,Y0-.1,Y1+.1,-.05,0,0);caja(PLA,X0-.1,X1+.1,Y0-.1,Y1+.1,H,H+.05,0)
# el canal del techo por el que va la perfilería, y las pantallas: 1,20 x 0,60, alineadas con las placas
def pantalla(x,y,larga=True):
    a,b=(.585,.285) if larga else (.285,.285);caja(BLA,x-a-.015,x+a+.015,y-b-.015,y+b+.015,H-.012,H+.01,.002);caja(PAN,x-a,x+a,y-b,y+b,H-.016,H-.0125,0);[caja(ALU,x-a,x+a,y+q-.006,y+q+.006,H-.034,H-.012,0) for q in(-.19,-.095,0,.095,.19)];[caja(ALU,x+q-.004,x+q+.004,y-b,y+b,H-.034,H-.012,0) for q in[-.55+.11*i for i in range(11)]]
for y in(-4.5,-2.1,.9,3.3,5.7,7.5):
    for x in(-3.0,.0,3.0,5.4):
        if (x,y)!=(5.4,7.5):pantalla(x,y)
for x,y in((-1.5,2.1),(1.8,4.5),(4.2,1.5),(-3.6,4.5),(1.5,-3.3)):caja(ALU,x-.285,x+.285,y-.285,y+.285,H-.010,H+.01,.002);[caja(HUE,x-.24,x+.24,y-.23+.057*i,y-.205+.057*i,H-.012,H-.0095,0) for i in range(9)]
def pared_x(x,s,V):
    "pared en x, que mira hacia s; V: huecos de las ventanas [(y0,y1,z0,z1)]"
    y=Y0;g=.12;a,b=sorted((x,x-s*g))
    for y0,y1,z0,z1 in sorted(V):
        caja(PAR,a,b,y,y0,0,H,0);caja(PAR,a,b,y0,y1,0,z0,0);caja(PAR,a,b,y0,y1,z1,H,0);y=y1
    caja(PAR,a,b,y,Y1,0,H,0)
def ventana_x(x,s,y0,y1,z0,z1,n=3,per=(.35,.2,.5)):
    "carpintería negra de hojas correderas, con la persiana a media altura, y fuera, el cielo"
    m=.055;a,b=sorted((x+s*.012,x-s*.075))
    for q in((y0,y1,z0,z0+m),(y0,y1,z1-m,z1),(y0,y0+m,z0,z1),(y1-m,y1,z0,z1)):caja(MAR,a,b,*q,.004)
    w=(y1-y0-2*m)/n
    for i in range(n):
        u=y0+m+i*w
        if i:caja(MAR,a+.01,b-.01,u-.035,u+.035,z0+m,z1-m,.004)
        c,d=sorted((x-s*.045,x-s*.062));h=(z1-z0-2*m)*per[i%len(per)]
        for j in range(int(h/.045)):caja(PER,c,d,u+.036 if i else u,u+w-.036,z1-m-.045*(j+1)+.003,z1-m-.045*j,.004)
    c,d=sorted((x-s*.030,x-s*.034));caja(VID,c,d,y0+m,y1-m,z0+m,z1-m,0)
    caja(BLA,*sorted((x+s*.10,x-s*.012)),y0-.05,y1+.05,z0-.03,z0,.004)
VI=[(-4.6,-1.9,1.14,2.38),(.5,3.3,1.14,2.38),(4.3,7.2,1.14,2.38)];VD=[(3.9,7.1,1.14,2.38)]
pared_x(X0,1,VI);pared_x(X1,-1,VD);caja(PAR,X0-.12,X1+.12,Y1,Y1+.12,0,H,0);caja(PAR,X0-.12,X1+.12,Y0-.12,Y0,0,H,0)
for k,v in enumerate(VI):ventana_x(X0,1,*v,per=[(.30,.62,.22),(.45,.45,.12),(.20,.38,.55)][k])
for v in VD:ventana_x(X1,-1,*v,per=(.30,.18,.62))
# fuera: el cielo y, más abajo, árboles y la fachada de enfrente
for s,x in((-1,X0-7),(1,X1+7)):
    a,b=sorted((x,x+s*.1));caja(CIE,a,b,-16,18,-2,9,0)
NIT=bool(os.environ.get('NIT')) # NIT=1: para verlo casi nítido (Maxwell, 27 dic 2026): lo de fuera, quemado por la luz, como en una foto hecha desde dentro
ARB=[mat('arbol%d'%i,c,.9,var=.30 if NIT else .5,esc=9 if NIT else 5) for i,c in enumerate([(.17,.215,.135),(.23,.265,.175),(.135,.185,.120)] if NIT else [(.050,.105,.030),(.095,.145,.040),(.035,.075,.028)])];LAD=mat('ladrillo',(.52,.38,.28),.9,var=.1)
def luce(M,e):
    N=M.node_tree.nodes;L=M.node_tree.links;B=N['Principled BSDF'];l=B.inputs['Base Color'].links;L.new(l[0].from_socket,B.inputs['Emission Color']);B.inputs['Emission Strength'].default_value=e
for M in ARB:luce(M,9.)
luce(LAD,4.5)
for s,x in((-1,X0-4.5),(1,X1+4.5)):
    for i in range(34):
        y=-9+i*.68+R.uniform(-.3,.3);h=R.uniform(1.0,2.2);bm=malla(ARB[i%3]);q=bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1);bmesh.ops.transform(bm,matrix=T(x+s*R.uniform(-.7,.7),y,h*.5)@Matrix.Diagonal((R.uniform(.6,1.),R.uniform(.6,1.),h,1)),verts=q['verts']);[setattr(v,'co',v.co+Vector((R.uniform(-.07,.07),R.uniform(-.07,.07),R.uniform(-.07,.07)))) for v in q['verts']]
    caja(LAD,*sorted((x+s*2.0,x+s*2.2)),-14,-1.5,-1,3.3,0);caja(LAD,*sorted((x+s*2.0,x+s*2.2)),9.,16,-1,2.7,0)
caja(MAR,X0,X0+.012,Y0,Y1,0,.09,0);caja(MAR,X1-.012,X1,Y0,Y1,0,.09,0);caja(MAR,X0,X1,Y1-.012,Y1,0,.09,0);caja(MAR,X0,X1,Y0,Y0+.012,0,.09,0)
# ---------------------------------------------------------------- la pared del fondo
def puerta(x,y,s,w=.92,h=2.08,m=None,ojo=True):
    a,b=sorted((y,y+s*.05));caja(ALU,x-w/2-.06,x+w/2+.06,a,b,0,h+.06,.004);a,b=sorted((y+s*.02,y+s*.065));caja(m or PUE,x-w/2,x+w/2,a,b,.005,h,.004)
    if ojo:caja(HUE,x-.13,x+.13,*sorted((y+s*.066,y+s*.070)),1.32,1.72,.002)
    tubo(CRO,[(x+w/2-.09,y+s*.065,1.03),(x+w/2-.09,y+s*.115,1.03),(x+w/2-.22,y+s*.115,1.03)],.010,8)
def vitrina(x,y,s,w=1.0,h=2.05,zb=.0,sem=0):
    "armario con baldas y puertas de cristal; lleno de cajas y aparatos"
    r=random.Random(sem);p=.42;f=y+s*p;a,b=sorted((y,f));t=.025
    for q in((x-w/2,x-w/2+t,a,b,zb,zb+h),(x+w/2-t,x+w/2,a,b,zb,zb+h),(x-w/2,x+w/2,a,b,zb+h-t,zb+h),(x-w/2,x+w/2,a,b,zb,zb+.09),(x-w/2,x+w/2,*sorted((y,y+s*.015)),zb,zb+h)):caja(BLA,*q,.002)
    n=int((h-.15)/.36);
    for i in range(n):
        z=zb+.09+i*(h-.12)/n;caja(BLA,x-w/2+t,x+w/2-t,*sorted((y+s*.015,f-s*.03)),z-.010,z+.010,.001);u=x-w/2+.05
        while u<x+w/2-.16:
            g=r.uniform(.07,.24);hh=r.uniform(.08,.27)
            if r.random()<.82:caja(r.choice(COL+[CAR,CAR,FRE,CAJ]),u,min(u+g,x+w/2-.04),*sorted((y+s*.08,y+s*r.uniform(.22,.34))),z+.011,z+hh,.004)
            u+=g+r.uniform(.01,.07)
    for u in(x-w/2,x):
        for q in((u+.004,u+.045),(u+w/2-.045,u+w/2-.004)):caja(BLA,*q,*sorted((f,f+s*.018)),zb+.09,zb+h-.02,.003)
        for q in((zb+.09,zb+.135),(zb+h-.065,zb+h-.02)):caja(BLA,u+.004,u+w/2-.004,*sorted((f,f+s*.018)),*q,.003)
        caja(VID,u+.04,u+w/2-.04,*sorted((f+s*.007,f+s*.011)),zb+.13,zb+h-.06,0)
    for q in(-.03,.03):tubo(CRO,[(x+q,f+s*.018,zb+h*.5-.05),(x+q,f+s*.035,zb+h*.5-.05),(x+q,f+s*.035,zb+h*.5+.05),(x+q,f+s*.018,zb+h*.5+.05)],.005,8)
puerta(-3.75,Y1,-1);vitrina(-2.15,Y1,-1,1.05,2.05,sem=1);vitrina(-1.05,Y1,-1,1.05,2.05,sem=2)
# la pizarra, con su marco de aluminio, el cajetín de las tizas y restos de tiza
Wp0,Wp1,zp0,zp1=.95,4.55,.98,2.20;caja(PIZ,Wp0,Wp1,Y1-.022,Y1-.004,zp0,zp1,0);[caja(ALU,*q,.004) for q in((Wp0-.035,Wp1+.035,Y1-.035,Y1-.002,zp1,zp1+.035),(Wp0-.035,Wp1+.035,Y1-.035,Y1-.002,zp0-.035,zp0),(Wp0-.035,Wp0,Y1-.035,Y1-.002,zp0,zp1),(Wp1,Wp1+.035,Y1-.035,Y1-.002,zp0,zp1),(Wp0+.3,Wp1-.3,Y1-.11,Y1-.03,zp0-.05,zp0-.035))]
[caja(BLA,1.6+.4*i,1.66+.4*i,Y1-.085,Y1-.065,zp0-.035,zp0-.022,.003) for i in range(4)]
vitrina(5.55,Y1,-1,1.05,2.05,sem=3)
# canaleta de enchufes a lo largo de la pared y otras cosas de laboratorio
caja(BLA,-.5,.85,Y1-.05,Y1,1.05,1.17,.004);[caja(FRE,-.4+.16*i,-.30+.16*i,Y1-.056,Y1-.05,1.07,1.15,.004) for i in range(7)]
caja(ROJ,-4.62,-4.42,Y1-.16,Y1,.95,1.50,.05);caja(ROJ,-4.66,-4.40,Y1-.02,Y1,1.75,2.02,.004);caja(VER,-4.02,-3.48,Y1-.05,Y1-.01,2.30,2.46,.006);caja(BLA,.05,.40,Y1-.03,Y1,1.55,2.05,.004);cil(BLA,.55,Y1-.03,2.33,2.34,.001)
# ---------------------------------------------------------------- mesa corrida bajo las ventanas de la izquierda
def corrida(x0,x1,y0,y1,s):
    "encimera pegada a la pared; s: hacia dónde miran sus cajones (+1, +X; -1, -X)"
    caja(NEG,x0,x1,y0,y1,.866,.896,.003);caja(AZU,x0+.002,x1-.002,y0+.002,y1-.002,.8965,.900,.001);y=y0+.05;k=0;f=x1-.05 if s>0 else x0+.05
    while y<y1-.5:
        w=[.90,.45,.90,.60][k%4];w=min(w,y1-.05-y)
        if k%4!=2:
            caja(CRE,*sorted((f-s*.50,f)),y,y+w,.09,.862,.002);n=4 if k%4==1 else 1
            with en(Matrix.Translation((f,y,0))@Matrix.Rotation(pi/2 if s>0 else -pi/2,4,'Z')):
                if s>0:cajones(0,w,0,.10,.855,n,-1)
                else:cajones(-w,0,0,.10,.855,n,-1)
            caja(ZOC,*sorted((f-s*.5,f-s*.05)),y,y+w,0,.09,0)
        y+=w;k+=1
corrida(X0,X0+.68,-5.2,7.3,1);corrida(X1-.66,X1,3.2,7.4,-1)
# ---------------------------------------------------------------- las islas
def puesto(x,y,k):
    "lo que queda montado en un sitio de la mesa"
    if k==0:soporte(x,y,.75,R.uniform(0,6));fuente(x+.33,y+.05,R.uniform(-.4,.4));cables(x+.12,y-.10,3,.13)
    if k==1:rail(x+.10,y,1.15,R.uniform(-.12,.12));papeles(x-.35,y-.12,2)
    if k==2:portatil(x,y,R.uniform(-.4,.4));papeles(x+.34,y,3);vaso(x-.30,y+.10)
    if k==3:osciloscopio(x,y,R.uniform(-.3,.3));fuente(x+.36,y+.02,.15,.9);cables(x+.15,y-.16,4,.15)
    if k==4:cubeta(x,y,COL[0],R.uniform(-.3,.3));cubeta(x+.30,y+.04,COL[1],R.uniform(-.2,.2),h=.10)
    if k==5:bolsa(x,y,R.uniform(-.5,.5));papeles(x+.36,y-.04,2)
    if k==6:soporte(x,y,.62,1.);soporte(x+.28,y+.06,.85,2.);cajita(x-.28,y,.3)
    if k==7:cajita(x,y,.2);cajita(x+.02,y,.35,COL[9],.2,.16,.11,Z+.16);cubeta(x+.36,y,COL[4],.1)
def isla_en(x,y,L,W,sem,tor,gasd,pu,ta,si=()):
    with en(T(x,y)):
        isla(L,W,sem)
        for q in tor:
            with en(T(q,0)):torre(0,True)
        for q,a in gasd:
            with en(T(q,0)):gas(a)
        for u,v,k in pu:puesto(u,v,k)
        for u,v in ta:taburete(u,v,R.uniform(0,6),.60)
        for u,v,a in si:silla(u,v,a)
isla_en(.25,3.65,5.0,1.45,11,(-1.35,1.35),((-.55,0),(.55,pi),(-2.05,pi),(2.05,0)),((-1.95,.42,0),(-.70,-.40,3),(.35,.40,1),(2.05,.38,4),(-2.05,-.42,5),(1.70,-.42,6),(.75,-.45,2)),((-1.55,-1.02),(-.35,-1.12),(.85,-1.00),(2.0,-1.10),(-1.9,1.08),(.2,1.05),(1.5,1.12)))
isla_en(.55,6.25,5.6,1.30,12,(-1.7,.35,2.2),((-.95,0),(1.35,pi)),((-2.25,-.30,6),(-.55,.30,7),(.95,-.32,0),(1.75,.30,3),(-1.15,-.34,1),(2.45,-.05,4)),((-2.1,-.98),(-.7,-1.0),(1.7,-1.02)),((.5,-1.0,.25),(2.5,-1.05,-.3)))
isla_en(5.0,.55,1.45,3.8,13,(),(),((-.10,1.2,4),(.10,.1,0),(-.05,-1.1,7)),((-1.02,.9),(-1.05,-.5),(-1.0,-1.5)))
isla_en(1.0,-4.0,5.2,1.45,14,(-1.4,1.4),((-.55,0),(.6,pi)),((-2.0,.35,3),(-.6,.38,0),(.7,.36,6),(2.0,.30,2),(-1.8,-.40,1),(.2,-.36,4)),((-1.6,1.05),(-.2,1.08),(1.2,1.02),(2.3,1.1),(-.9,-1.1),(1.0,-1.1)))
# lo que hay sobre las mesas corridas
for y,k in((-4.2,7),(-2.6,3),(-1.2,4),(.4,6),(1.9,0),(3.4,7),(4.9,3),(6.3,4)):
    with en(T(X0+.36,y,0,pi/2)):puesto(0,0,k)
for y,k in((3.9,4),(5.0,0),(6.4,7)):
    with en(T(X1-.34,y,0,-pi/2)):puesto(0,0,k)
# ---------------------------------------------------------------- la pared de la derecha y la de detrás
with en(Matrix.Translation((X1,0,0))@Matrix.Rotation(pi/2,4,'Z')):
    vitrina(2.55,0,1,1.05,2.05,sem=4);vitrina(1.45,0,1,1.05,2.05,sem=5)
puerta_x=lambda y:None
with en(Matrix.Translation((X1,-2.6,0))@Matrix.Rotation(pi/2,4,'Z')):puerta(0,0,1,.95,2.08,MAD)
tubo(AMA,[(X1-.10,-1.55,0),(X1-.10,-1.55,2.25),(X1-.16,-1.55,2.32),(X1-.62,-1.55,2.32)],.021,12);cil(AMA,X1-.62,-1.55,2.20,2.32,.10,18)
caja(PZB,-1.6,1.9,Y0+.004,Y0+.022,.95,2.15,0);[caja(ALU,*q,.004) for q in((-1.63,1.93,Y0+.002,Y0+.035,2.15,2.18),(-1.63,1.93,Y0+.002,Y0+.035,.92,.95),(-1.63,-1.60,Y0+.002,Y0+.035,.95,2.15),(1.90,1.93,Y0+.002,Y0+.035,.95,2.15))]
puerta(3.6,Y0,1,.95,2.08,MAD);vitrina(5.3,Y0,1,1.05,2.05,sem=6);vitrina(-3.0,Y0,1,1.05,2.05,sem=7);vitrina(-4.1,Y0,1,1.05,2.05,sem=8)
# ---------------------------------------------------------------- a la escena
for n,(bm,m) in BM.items():
    me=bpy.data.meshes.new(n);bmesh.ops.recalc_face_normals(bm,faces=bm.faces) if n not in('asiento',) else None;bm.to_mesh(me);bm.free();me.materials.append(m);o=bpy.data.objects.new(n,me);S.collection.objects.link(o)
    if n in('pantalla','cielo'):o.visible_shadow=False
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.80,.90,1,1);W.node_tree.nodes['Background'].inputs[1].default_value=1.2
# el sol no entra; por las ventanas llega la luz del cielo
def area(p,d,w,h,e,c=(1,1,1)):
    L=bpy.data.lights.new('a','AREA');L.shape='RECTANGLE';L.size=w;L.size_y=h;L.energy=e;L.color=c;o=bpy.data.objects.new('a',L);S.collection.objects.link(o);o.location=p;o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;o.visible_glossy=False;return o
area((.8,1.,.93),(0,0,1),11.,13.5,RB,(1.,.975,.94))
for y0,y1,z0,z1 in VI:area((X0+.02,(y0+y1)/2,(z0+z1)/2),(1,0,-.12),1.1,y1-y0,LV*(y1-y0),(.92,.96,1.))
for y0,y1,z0,z1 in VD:area((X1-.02,(y0+y1)/2,(z0+z1)/2),(-1,0,-.12),1.1,y1-y0,LV*.8*(y1-y0),(.92,.96,1.))
# ---------------------------------------------------------------- la cámara
OJO=(-.559,-1.63,1.602);cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;co.location=OJO;co.rotation_euler=(pi/2,0,0)
r=S.render;S.render.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=SPP;C.use_denoising=True;C.max_bounces=7;C.diffuse_bounces=4;C.glossy_bounces=3;C.transparent_max_bounces=10;C.caustics_reflective=C.caustics_refractive=False;C.sample_clamp_indirect=4.;C.use_adaptive_sampling=True;C.adaptive_threshold=.02
EL=(-34,34);cam.type='PANO';cam.panorama_type='EQUIRECTANGULAR';az0,az1,el0,el1=REC or (-180,180,*EL)
cam.latitude_min,cam.latitude_max=math.radians(el0),math.radians(el1);cam.longitude_min,cam.longitude_max=math.radians(az0),math.radians(az1);r.resolution_x=ANC;r.resolution_y=round(ANC*(el1-el0)/(az1-az0));r.resolution_percentage=100
cam.clip_start=.05
if FOC:cam.dof.use_dof=True;cam.lens=50;cam.dof.focus_distance=1.75;cam.dof.aperture_fstop=FOC;cam.dof.aperture_blades=0
S.view_settings.view_transform='Raw';r.image_settings.file_format='OPEN_EXR';r.image_settings.color_depth='16';r.image_settings.color_mode='RGB';r.filepath=SAL
import time;t0=time.time();bpy.ops.render.render(write_still=True);print('hecho en',round(time.time()-t0),'s',r.resolution_x,r.resolution_y)

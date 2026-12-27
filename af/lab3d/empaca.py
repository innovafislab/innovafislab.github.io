# empaca.py [carpeta] : de lo que deja hornea.py (luz.npy, luz2.npy, trozos.json) al archivo que lleva la página, common/lab3d_d.js: la imagen, ya con los colores de la pantalla (webp), y las caras de la versión ligera
# EX: exposición; CAL: calidad del webp; NI: cuánto se avivan los bordes; LUZ: cuánto se aclaran los tonos medios (0, nada). Con el mismo python que hornea.py
import sys,os,json,base64,ctypes as Ct,glob
A=sys.argv[1:];SAL=A[0] if A else '/home/claude/w/l3d';EX=float(os.environ.get('EX','1'));CAL=int(os.environ.get('CAL','78'));NI=float(os.environ.get('NI','.35'));LUZ=float(os.environ.get('LUZ','.7'));DST=os.environ.get('DST')
AQ=os.path.dirname(os.path.abspath(__file__));sys.argv=['x'];exec(compile(open(AQ+'/modelo.py',encoding='utf8').read(),'modelo.py','exec'),globals())
import numpy as np,cv2
J=json.load(open(SAL+'/trozos.json'));AN,ALT=J['an'],J['al'];MG=3
def limpia(a):
    "quita el ruido con el Open Image Denoise que trae Blender"
    v=Ct.c_void_p;l=Ct.CDLL(glob.glob(sys.prefix+'/lib/python*/site-packages/bpy/lib/libOpenImageDenoise.so*')[0]);l.oidnNewDevice.restype=v;d=v(l.oidnNewDevice(0));l.oidnCommitDevice(d);l.oidnNewFilter.restype=v;f=v(l.oidnNewFilter(d,b'RT'));a=np.ascontiguousarray(a,np.float32);o=np.empty_like(a);h,w=a.shape[:2]
    s=l.oidnSetSharedFilterImage;s.restype=None;s.argtypes=[v,Ct.c_char_p,v,Ct.c_int]+[Ct.c_size_t]*5
    for n,q in((b'color',a),(b'output',o)):s(f,n,q.ctypes.data,3,w,h,0,0,0)
    b=l.oidnSetFilterBool;b.restype=None;b.argtypes=[v,Ct.c_char_p,Ct.c_bool];b(f,b'hdr',True);l.oidnCommitFilter(f);l.oidnExecuteFilter(f);return o
a=np.load(SAL+'/luz.npy');SS=a.shape[1]//AN
if os.path.exists(SAL+'/luz2.npy'):x,y,w,h=[v*SS for v in J['f2']];m=MG*SS;a[y-m:y+h+m,x-m:x+w+m]=np.load(SAL+'/luz2.npy')
a=limpia(a).astype(np.float64)
if SS>1:a=a.reshape(ALT,SS,AN,SS,3).mean((1,3))
# de luz a pantalla, con la misma película que en Física y en Acústica: las ventanas y las lámparas, quemadas, como en cualquier fotografía de interior
def ton(c,ex=.90,sat=1.10,con=.20):
    c=c*ex/.6;M=np.array([[.59719,.35458,.04823],[.07600,.90834,.01566],[.02840,.13383,.83777]]);c=c@M.T;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);M=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]]);c=np.clip(c@M.T,0,1);l=(c@np.array([.2126,.7152,.0722]))[...,None];c=np.maximum(l+(c-l)*sat,0);c=np.minimum(1.055*np.power(np.maximum(c,1e-9),.41667)-.055,1);c=np.maximum(c,0);return c+(c*c*(3-2*c)-c)*con
c=np.maximum(a,0)*1.28*EX;l=c.min(2);t=np.clip((l-1.2)/.4,0,1);s=ton(c*(1+3*(t*t*(3-2*t)))[...,None]*1.02).astype(np.float32)
s=np.clip(s+NI*(s-cv2.GaussianBlur(s,(0,0),1.0)),0,1)
# luz de relleno: los frentes de los muebles y el suelo, más claros, sin quemar las paredes, que es lo que se ve detrás en las prácticas que miran hacia abajo. Los tableros azules, no: van a juego con el de la práctica
z=np.clip((s[...,2]-s[...,0]-.03)/.09,0,1)[...,None];s=s+(1-z)*LUZ*s*(1-s)*(1-s**3)
# alrededor de cada trozo, su propio borde, para que al reducir la imagen no se cuele el negro ni lo de al lado
R=[tuple(p) for p in J['p']]+[tuple(J['f2'])];m=np.zeros(s.shape[:2],bool);z=np.full_like(s,.5)
for x,y,w,h in R:
    q=cv2.copyMakeBorder(s[y:y+h,x:x+w],MG,MG,MG,MG,cv2.BORDER_REPLICATE);z[y-MG:y+h+MG,x-MG:x+w+MG]=q;m[y-MG:y+h+MG,x-MG:x+w+MG]=True
# lo que no es de nadie, del color medio de lo que tiene cerca: ocupa menos
k=m.astype(np.float32)[...,None];g=cv2.GaussianBlur(z*k,(0,0),12);gk=cv2.GaussianBlur(k,(0,0),12)[...,None];z=np.where(m[...,None],z,np.where(gk>1e-3,g/np.maximum(gk,1e-3),.6))
u=np.clip(np.round(z*255+(np.random.default_rng(1).uniform(-.5,.5,z.shape[:2])[...,None])*.5),0,255).astype(np.uint8)[...,::-1];cv2.imwrite(SAL+'/imagen.png',u);W_=cv2.imencode('.webp',u,[cv2.IMWRITE_WEBP_QUALITY,CAL])[1].tobytes()
# ---------------- las caras. Puntos, en pasos de 0,25 mm desde la esquina de la sala; los de los moldes, de 0,05 mm desde su centro; sitio en la imagen, en octavos de punto
TODO=[p for p in PCH if p['de'] is None]+[p for m_ in MOL.values() for p in m_['P'] if p['de'] is None];SIT={id(p):r_ for p,r_ in zip(TODO,J['p'])}
f2=[p for p in PCH if p.get('g')=='F1'][0];O=(X0-.5,Y0-.5,-.1);V=[];I=[];G=[]
def mete(L,o,e):
    v0=len(V);i0=len(I)
    for p in L:
        x,y,w,h=SIT[id(p['de'] or p)];b=len(V)-v0
        for q,(s_,t_) in zip(p['V'],p['ST']):V.append([round((q[i]-o[i])/e) for i in range(3)]+[round((x+s_*w)*8),round((y+(1-t_)*h)*8)])
        for f in p['F']:I.extend(b+i for i in f)
    return [v0,len(V)-v0,i0,len(I)-i0]
E={}
for g in('','S','P','C','T','F1'):E[g]=mete([p for p in PCH if p['g']==g],O,.00025)
q=dict(f2);SIT[id(q)]=J['f2'];E['F2']=mete([q],O,.00025);ML={k:mete(m_['P'],(-1.6,-1.6,-.05),.00005) for k,m_ in MOL.items()}
K=list(ML);CP=[[K.index(k),{'':0,'C':1,'T':2}[g]]+[round(v,4) for v in M.translation]+[round(math.atan2(M[1][0],M[0][0]),4)] for k,M,g in COP]
v=np.array(V);assert v.min()>=0 and v.max()<65536,(v.min(),v.max());i=np.array(I);assert i.max()<65536
D=dict(an=AN,al=ALT,o=O,sala=[X0,X1,Y0,Y1,H],g=E,m=[ML[k] for k in K],c=CP,nv=len(V),ni=len(I))
t='''/* ================= el laboratorio que rodea la mesa: sus caras y su imagen ================= */
// Un laboratorio como el nuestro (mesas azules, muebles crema, torretas de enchufes, taburetes, pizarra, ventanas negras), modelado y fotografiado cara a cara. Lo escribe af/lab3d/empaca.py; lo dibuja lab3d.js, que explica qué es cada cosa
const LAB3D='''+json.dumps(D,separators=(',',':'))[:-1]+',b:"'+base64.b64encode(v.astype('<u2').tobytes()+i.astype('<u2').tobytes()).decode()+'",im:"data:image/webp;base64,'+base64.b64encode(W_).decode()+'"};\n'
open(DST or AQ+'/../common/lab3d_d.js','w',encoding='utf8').write(t);print('puntos',len(V),'triángulos',len(I)//3,'caras',v.size*2+i.size*2,'bytes; imagen',AN,'x',ALT,len(W_),'bytes; archivo',len(t));print({k:e for k,e in E.items()})

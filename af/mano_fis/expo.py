# expo.py: saca de la malla de MakeHuman (CC0) lo que necesita fis_mano.js: la mano derecha hasta algo más arriba de la muñeca, sus pesos, sus huesos y un trozo de la imagen de la piel
from pose import *
import base64,cv2
Q,QT,UV=quads();wr=B['wrist.R']['h'];da=N(B['lowerarm02.R']['h']-wr);s=(V0-wr)@da
q0=[i for i in range(len(Q)) if s[Q[i]].mean()<.75]
vs=sorted({v for i in q0 for v in Q[i]});iv={v:n for n,v in enumerate(vs)}
# rincones: (vértice, punto de la imagen)
bx=(725,1630,1135,2035);bf=(8,270,96,440);im=cv2.imread('skin_ym.png')
def uvn(t):
    x,y=UV[t][0]*2048,(1-UV[t][1])*2048
    return (x-bx[0],y-bx[1]) if bx[0]<=x<=bx[2] and bx[1]<=y<=bx[3] else (x-bf[0]+410,y-bf[1])
co={};qc=[]
for i in q0:
    r=[]
    for v,t in zip(Q[i],QT[i]):
        k=(iv[v],t)
        if k not in co:co[k]=len(co)
        r.append(co[k])
    qc.append(r)
W_,H_=498,405;P=np.array([V0[v]-wr for v in vs])*.1
at=np.zeros((H_,W_,3),np.uint8);at[:,:410]=im[bx[1]:bx[3],bx[0]:bx[2]];g=im[bf[1]:bf[3],bf[0]:bf[2]];at[:g.shape[0],410:]=g
# lo que queda fuera de las islas se rellena con el color de su orilla
m=np.zeros((H_,W_),np.uint8)
for r in qc:
    ks=[list(co)[c] for c in r] if False else None
K=list(co);
for r in qc:cv2.fillPoly(m,[np.array([uvn(K[c][1]) for c in r],np.float32).round().astype(np.int32)],255)
m=cv2.erode(m,np.ones((3,3)));a=at.astype(np.float32);w=(m>0).astype(np.float32)
out=a*w[...,None];ww=w.copy()
for k in range(60):
    b=cv2.blur(out,(3,3));bw=cv2.blur(ww,(3,3));f=(ww==0)&(bw>1e-4);out[f]=b[f]/bw[f][:,None];ww[f]=1
out[ww==0]=a[m>0].mean(0)
# un poco más de nitidez y el doble de puntos
o2=cv2.resize(out,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC);o2=np.clip(o2+.8*(o2-cv2.GaussianBlur(o2,(0,0),2.2)),0,255).astype(np.uint8)
cv2.imwrite('/tmp/mano_t.png',o2);ok,j=cv2.imencode('.jpg',o2,[cv2.IMWRITE_JPEG_QUALITY,84]);print('imagen',o2.shape,len(j))
b64=lambda x:base64.b64encode(np.asarray(x).tobytes()).decode()
WI=np.zeros((len(vs),4),np.uint8);WW=np.zeros((len(vs),4),np.uint8);nb=len(CH)
for n,v in enumerate(vs):
    l=[(WM[v,b],b) for b in range(nb) if WM[v,b]>.004]+([(REST[v],nb)] if REST[v]>.004 else [])
    l=sorted(l,reverse=True)[:4];t=sum(x for x,_ in l) or 1;q=[int(round(255*x/t)) for x,_ in l]
    if not l:l=[(1,nb)];q=[255]
    q[0]+=255-sum(q)
    for k,(x,b) in enumerate(l):WI[n,k]=b;WW[n,k]=q[k]
cu=np.array([uvn(k[1]) for k in co]);cu=np.c_[cu[:,0]/W_,1-cu[:,1]/H_]
# aF: para dibujar uñas y pliegues. un, vn: sitio en la uña (−1…1 a lo ancho, 0…1 a lo largo); t: por dónde va del dedo (0 a 3: una unidad por falange; −1 en la palma); pa: 1 en la cara de la palma, −1 en el dorso
NRM=np.zeros_like(V0)
for q in Q:
    P_=V0[q];n_=np.cross(P_[2]-P_[0],P_[3]-P_[1]);NRM[q]+=n_
NRM/=np.linalg.norm(NRM,axis=1)[:,None]
FB=[[CH.index('finger%d-%d.R'%(f,k)) for k in(1,2,3)] for f in range(1,6)]
# la uña de cada dedo en la malla: principio y fin (partes de la última falange), centro y media anchura (dm)
UNA={1:(.44,.97,-.008,.070),2:(.465,.94,.003,.051),3:(.435,.89,-.010,.053),4:(.485,.97,-.001,.051),5:(.595,.95,-.002,.041)}
def dorso(f):
    b=B['finger%d-3.R'%f];h,d=b['h'],b['d'];L=np.linalg.norm(b['t']-h);jb=CH.index('finger%d-3.R'%f);R=[];do=-b['pal']
    for q in Q:
        if WM[q,jb].mean()<.6:continue
        P=V0[q];n=np.cross(P[2]-P[0],P[3]-P[1]);R.append(((P.mean(0)-h)@d/L,n))
    for _ in range(12):do=N(sum(n for t,n in R if .42<t<.95 and N(n)@do>.80))
    return N(do-(do@d)*d)
DOR={f:dorso(f) for f in range(1,6)}
AF=np.zeros((len(co),4))
for n,(vi,_) in enumerate(co):
    v=vs[vi];w=np.array([WM[v,b].sum() for b in FB]);un,vn,t,pa=3.,-1.,-1.,0.
    f=int(np.argmax(w))+1
    if w[f-1]>.02:
        T=[]
        for k in(1,2,3):
            b=B['finger%d-%d.R'%(f,k)];L=np.linalg.norm(b['t']-b['h']);T.append(((V0[v]-b['h'])@b['d'])/L)
        t=T[0] if T[0]<1 and T[1]<.5 else (1+T[1] if T[1]<1 and T[2]<.5 else 2+T[2]);t=max(-1.,min(3.1,t))
        # la palma: donde el pulgar o el índice mandan, según su propia cara de palma
        k=1 if t<1 else 2 if t<2 else 3;b=B['finger%d-%d.R'%(f,k)];pa=float(NRM[v]@b['pal'])
        if k==3:
            t0,t1,c0,wd=UNA[f];pa=-float(NRM[v]@DOR[f]);lat=N(np.cross(b['d'],DOR[f]));q=V0[v]-b['h'];L=np.linalg.norm(b['t']-b['h']);vn=((q@b['d'])/L-t0)/(t1-t0);un=(q@lat-c0)/wd
            if pa>.05:un=np.sign(un or 1)*max(1.6,abs(un))
    else:pa=float(NRM[v]@nP)
    w2=np.sort(w)[::-1];pa*=(w2[0]-w2[1])/(w2[0]+w2[1]+1e-9) if w2[0]>.02 and t<1.7 else 1 # entre dos dedos, sin pliegues
    AF[n]=(un,vn,t,pa)
AFq=np.stack([np.clip(np.round(AF[:,0]*40),-127,127),np.clip(np.round(AF[:,1]*50),-127,127),np.clip(np.round(AF[:,2]*40),-127,127),np.clip(np.round(AF[:,3]*127),-127,127)],1).astype(np.int8)
r5=lambda v:[round(float(x),5) for x in v]
bo=[dict(n=b.replace('.R','').replace('metacarpal','m').replace('finger','f').replace('wrist','w'),p=CH.index(B[b]['p']) if B[b]['p'] else -1,h=r5((B[b]['h']-wr)*.1),a=r5(B[b]['ax']),d=r5(B[b]['d']),s=r5(nP if not b.startswith('finger1') else B[b]['pal'])) for b in CH]
print(len(vs),'vértices',len(qc),'caras',len(co),'rincones',np.abs(P).max())
D=dict(p=b64(np.round(P*1e5).astype(np.int16)),wi=b64(WI),ww=b64(WW),q=b64(np.array(qc,np.uint16)),cv=b64(np.array([k[0] for k in co],np.uint16)),cu=b64(np.round(np.clip(cu,0,1)*65535).astype(np.uint16)),b=bo,f=b64(AFq),e=r5(da),im='data:image/jpeg;base64,'+base64.b64encode(j.tobytes()).decode())
t='// Hecho con af/mano/expo.py a partir de la malla, los pesos y la piel de MakeHuman, que son de dominio público (CC0)\nconst MANO_D='+json.dumps(D,separators=(',',':'),ensure_ascii=False)+';\n'
open(H+'../common/fis_mano_d.js','w').write(t);print(len(t)//1024,'kB')
YE_={f:[iv[n] for n in YE[f]] for f in YE};print('yemas',YE_)
json.dump(dict(ye=YE_,wr=wr.tolist()),open('aux.json','w'))

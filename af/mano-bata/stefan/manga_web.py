# manga_web.py: la mano que cambia el montaje en Stefan-Boltzmann (common/cua_mano.js), en un archivo: img/mano/cambio.bin. La mano y su luz, de mano.bin (exporta.py); la manga entera y el puño del jersey, los de Stirling (stirling.bin), con el brazo alargado hasta 1,2 m
import gzip,json,numpy as np,sys,os
OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/w/webrepo/img/mano/';W='/home/claude/w/webrepo/img/mano/'
def lee(f):
    b=gzip.open(W+f).read();n=int(np.frombuffer(b,np.uint32,1)[0]);h=json.loads(b[4:4+n]);return h,{k:np.frombuffer(b,t,c,4+n+o) for k,t,o,c in h['ar']}
def suma(a,g):
    a=a.astype(np.int64)
    for _ in range(g):a=np.cumsum(a,0)
    return a
def dif(a,n=1):
    a=a.astype(np.int64)
    for _ in range(n):a=np.r_[a[:1],np.diff(a,axis=0)]
    assert np.abs(a).max()<32768,np.abs(a).max();return a.astype(np.int16)
hm,A=lee('mano.bin');hs,B=lee('stirling.bin');NT,NS=hs['NT'],hs['NS'];S=suma(B['S'].reshape(NS,-1),2).reshape(NS,NT,3)/hs['sS'];K=B['K'].reshape(NS,NT)
# el pliegue del codo se monta sobre sí mismo: de lejos se vería como una mancha negra. Se alisa ahí, y solo ahí, hasta que toda la tela mira hacia fuera
def mira(S):
    c=S.mean(1);d=np.gradient(c,axis=0);d/=np.linalg.norm(d,axis=1,keepdims=True);A=np.gradient(S,axis=0);B=np.roll(S,-1,1)-np.roll(S,1,1);N=np.cross(A,B);N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-12;R=S-c[:,None];R-=(R*d[:,None]).sum(2)[...,None]*d[:,None];R/=np.linalg.norm(R,axis=2,keepdims=True);q=(N*R).sum(2);return q if q.mean()>0 else -q
def difu(m,n):
    for _ in range(n):p=np.pad(m,((1,1),(0,0)),'edge');m=(p[:-2]+p[2:]+np.roll(m,1,1)+np.roll(m,-1,1)+2*m)/6
    return m
S=S.astype(float);q0=mira(S);print('mira, antes',q0.min().round(2));M_=difu((q0<.35).astype(float),10);M_=np.clip(M_*3,0,1)
for it in range(400):
    q=mira(S)
    if q.min()>.30:break
    p=np.pad(S,((1,1),(0,0),(0,0)),'edge');L=(p[:-2]+p[2:]+np.roll(S,1,1)+np.roll(S,-1,1))/4-S;S=S+.6*M_[...,None]*L
print('vueltas',it,'mira, después',mira(S).min().round(2));K=np.where(M_>0,K*(1-M_)+np.maximum(K,235)*M_,K)
c_=S.mean(1);d_=c_[-1]-c_[-12];d_/=np.linalg.norm(d_);p_=np.linalg.norm(c_[-1]-c_[-2]);largo=np.linalg.norm(np.diff(c_,axis=0),axis=1).sum();MAS=int((1200-largo)/p_);print('largo',largo,'filas',MAS)
# lo que falta hasta el hombro: los mismos pliegues, vistos en un espejo, y la junta, alisada
U=S-c_[:,None];U-=(U@d_)[...,None]*d_;EX=np.array([c_[-1]+d_*p_*k+U[-1]+(U[-1-k]-U[-1])*.9 for k in range(1,MAS+1)]);n0=NS;S=np.concatenate([S,EX]);K=np.concatenate([K.astype(float),K[::-1][1:MAS+1]]);NS+=MAS
w=np.exp(-((np.arange(NS)-n0+.5)/9.)**2)[:,None,None]
for _ in range(30):p=np.pad(S,((1,1),(0,0),(0,0)),'edge');S=S+.5*w*((p[:-2]+p[2:])/2-S)
print('manga',S.shape,'mira',mira(S)[:-1].min().round(2))
SS=int(32000/np.abs(S).max());AR=[(k,A[k]) for k in('P','Q','U','B','W','T')]+[('S',dif(np.round(S*SS).reshape(NS,-1),2)),('K',np.round(K).astype(np.uint8)),('C',B['C'])]
hd={k:v for k,v in hm.items() if k not in('ar','NT','NS')};hd.update(NT=NT,NS=NS,sS=SS,PT=hs['PT'],PS=hs['PS'],pv=hs['pv'],ar=[]);o=0
for n,a in AR:hd['ar'].append([n,a.dtype.name,o,a.size]);o+=a.nbytes+(-a.nbytes%4)
h=json.dumps(hd,separators=(',',':')).encode();h+=b' '*(-len(h)%4);buf=np.uint32(len(h)).tobytes()+h+b''.join(a.tobytes()+b'\0'*(-a.nbytes%4) for _,a in AR);zb=gzip.compress(buf,9,mtime=0);open(OUT+'cambio.bin','wb').write(zb);print('cambio.bin',len(buf),'→',len(zb),{n:len(gzip.compress(a.tobytes(),9)) for n,a in AR},'mano.bin',os.path.getsize(W+'mano.bin'))

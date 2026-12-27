# cuadro.py salida t[,t…] [vista: px,py,pz,tx,ty,tz,fov] [ancho] [muestras]: fotogramas del camino con la mano, el puño y la manga de verdad (Cycles)
from ruta import *
from pinta3 import *
from mangaruta import ejes
import sys
from PIL import Image
D=pickle.load(open(S_+'camino.pkl','rb'));sal=sys.argv[1];ts=[float(v) for v in sys.argv[2].split(',')];vv=[float(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 and sys.argv[3]!='-' else [12.7,551.4,1352.2,40,95,200,16.5];an=int(sys.argv[4]) if len(sys.argv)>4 else 640;mu=int(sys.argv[5]) if len(sys.argv)>5 else 16
zz=np.load(S_+'manga2.npz');NT,NS=int(zz['NT']),int(zz['NS']);PM=zz['P'].astype(float);FM=[(i*NT+k,i*NT+(k+1)%NT,(i+1)*NT+(k+1)%NT,(i+1)*NT+k) for i in range(NS-1) for k in range(NT)]
zp=np.load(S_+'puno.npz');PC=zp['P'].astype(float);n,m=PC.shape[:2];FC=[(i*m+k,i*m+(k+1)%m,(i+1)*m+(k+1)%m,(i+1)*m+k) for i in range(n-1) for k in range(m)];PC=PC.reshape(-1,3);I=[]
for s in ts:
    i=min(int(round(s*FPS)),len(D['t'])-1);s=D['t'][i];R=mat3(D['Q'][i]);q=dict(x=D['X'][i],R=R,o=D['O'][i],mu=D['MU'][i]);h1=s<=INST['suelta']+1e-6;h2=INST['freno']-1e-6<=s<=INST['suelta2']+1e-6;kw=dict(sin=[],d={},gira={})
    if s<INST['freno']:kw['sin'].append('GFR')
    for h,g,p in((h1,'GSO',P_),(h2,'GFR',S1)):
        if h:Rr=R@p['R'].T;kw['gira'][g]=Rr;kw['d'][g]=q['o']-Rr@p['o']
    V=piel(fk(arma(q['x']),q['mu']),PA,WA)@R.T+q['o'];M=PM@ejes(D['E'][i]).T+q['o'];C_=PC@(R@RMU(q['mu'])).T+q['o']
    pickle.dump(dict(M=[(V,QA,'piel',UVA,True),(M,FM,(.72,.73,.74),None,True),(C_,FC,(.045,.055,.085),None,True)],c=(30,85,205),piel='joven',vistas={'v':(tuple(vv[:3]),tuple(vv[3:6]),vv[6],1.3)},**kw),open('/tmp/res/ver3.pkl','wb'));f='/tmp/res/cu_%d.png'%len(I);subprocess.run(['/home/claude/w/bl/v/bin/python',S_+'ver3.py',f,'v',str(an),str(mu)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);I.append(Image.open(f.replace('.png','_v.png')).convert('RGB'))
w,h=I[0].size;nc=min(len(I),int(np.ceil(np.sqrt(len(I)))));W=Image.new('RGB',(w*nc,h*((len(I)+nc-1)//nc)));[W.paste(a,(k%nc*w,k//nc*h)) for k,a in enumerate(I)];W.save(sal,quality=93);print(W.size)

#!/usr/bin/env python3
# exporta.py: escribe af/motor/mano_d.js, la malla de la mano que pulsa la cuerda (mano.js la suaviza y la pinta).
# De partida, la mano derecha de la malla base de MakeHuman (licencia CC0, https://static.makehumancommunity.org/about/license.html), que saca mh.py del paquete makehuman-data de npm. pose.py la dobla con sus huesos.
# Postura A: el índice, apoyado en la cuerda; el origen es el punto en que la yema la toca, la cuerda va a lo largo de x y el espectador está en +z. Postura B: el índice, ya doblado, después de soltarla (solo cambian sus vértices, que van los primeros).
# De cada vértice: luz que le llega (sin la que tapan los otros dedos), uña, enrojecimiento, cuánto se ve (la mano se desvanece hacia la muñeca), distancia a la punta a lo largo del índice y lado (dorso o palma)
import sys,os,json,re,base64
W='/home/claude/w/mano';os.chdir(W);exec(open('/home/claude/w/taller/af/mano/pose.py').read().split("if __name__")[0]+open('/home/claude/w/taller/af/mano/pose.py').read().split("print('N',N)")[1])
A={1:(8,16,16),2:(10,18,10),3:(78,88,40),4:(82,90,40),5:(82,88,40)};B={**A,2:(20,36,24)}
f=u(np.array([-.50,-.50,-.70]));up=np.array([0,1.,0])
P,J,nn=posa(A);d=u(J[2][3]-J[2][2]);nn=u(nn-d*(nn@d));n=u(up-f*(up@f));R=np.stack([f,n,np.cross(f,n)],1)@np.stack([d,nn,np.cross(d,nn)],1).T;c=J[2][3]-d*.10
lle=lambda q:(R@(np.asarray(q)-c).T).T/10
PA=lle(P);PB=lle(posa(B)[0]);JA={k:[lle(q) for q in J[k]] for k in J}
Q=[j['Q'][i] for i,m in enumerate(j['M']) if m=='body'];Q=np.array(Q)
# la yema se apoya en la cuerda: su piel, en y = 0 bajo el origen
def norm(P,Q):
    n=np.cross(P[Q[:,2]]-P[Q[:,0]],P[Q[:,3]]-P[Q[:,1]]);N0=np.zeros_like(P)
    for a in range(4): np.add.at(N0,Q[:,a],n)
    return N0/np.maximum(np.linalg.norm(N0,axis=1,keepdims=True),1e-12)
use=np.unique(Q);m=(np.hypot(PA[:,0],PA[:,2])<.004)&np.isin(np.arange(len(PA)),use);y0=PA[m][:,1].min();
for X in(PA,PB): X[:,1]-=y0
for k in JA: JA[k]=[q-np.array([0,y0,0]) for q in JA[k]]
tip=JA[2][3]
# solo lo que llega a verse
dist=np.linalg.norm(PA-tip,axis=1);Q=Q[(dist[Q]<.190).all(1)]
wi=np.array([sum(SW[v][a] for a in range(4) if nom[SI[v][a]].startswith('finger2-') and nom[SI[v][a]].endswith('.R')) for v in range(len(V))])
vs=np.unique(Q);idx=[v for v in vs if np.abs(PA[v]-PB[v]).max()>2e-6];res=[v for v in vs if v not in set(idx)];orden=idx+res;ix={v:i for i,v in enumerate(orden)}
print('vértices',len(orden),'del índice',len(idx),'caras',len(Q))
# uñas: las seis caras grandes de cada placa y las que la cierran por la punta
nail=np.zeros(len(V));
for k in(1,2):
    a=F[k][2];dd=u(F[k][3]-a);L=np.linalg.norm(F[k][3]-a);C=V[Q].mean(1)-a;t=C@dd/L;ra=np.linalg.norm(C-(C@dd)[:,None]*dd,axis=1);nq=np.cross(V[Q[:,2]]-V[Q[:,0]],V[Q[:,3]]-V[Q[:,1]]);ar=np.linalg.norm(nq,axis=1)/2;nq=nq/(2*ar[:,None]);C0=np.where((t>.40)&(t<.88)&(ra<.13)&((nq@-N>.6) if k==2 else (t>0)))[0]
    g=list(C0[np.argsort(-ar[C0])][:6]);nm=u(nq[g].mean(0))
    for _ in range(2):
        ed={tuple(sorted((Q[q][i],Q[q][(i+1)%4]))) for q in g for i in range(4)}
        g+=[q for q in range(len(Q)) if q not in g and t[q]>.84 and t[q]<1.02 and nq[q]@nm>.80 and any(tuple(sorted((Q[q][i],Q[q][(i+1)%4]))) in ed for i in range(4))]
    print('uña',k,len(g),np.round(t[g],2));nail[np.unique(Q[g])]=1
# luz: rayos hacia fuera, contra la propia mano (hasta 6 cm)
NA=norm(PA,Q);T=np.concatenate([Q[:,[0,1,2]],Q[:,[0,2,3]]]);v0=PA[T[:,0]].astype('f4');e1=PA[T[:,1]].astype('f4')-v0;e2=PA[T[:,2]].astype('f4')-v0
rng=np.random.default_rng(3);nr=128;u1=(np.arange(nr)+.5)/nr;ph=np.arange(nr)*2.399963;D=np.stack([np.sqrt(u1)*np.cos(ph),np.sqrt(1-u1),np.sqrt(u1)*np.sin(ph)],1).astype('f4');ao=np.ones(len(V))
for v in orden:
    n_=NA[v];t1=u(np.cross(n_,[.3,.2,.93]));t2=np.cross(n_,t1);dr=(D[:,:1]*t1+D[:,1:2]*n_+D[:,2:]*t2).astype('f4');o=(PA[v]+n_*4e-4).astype('f4')
    h=np.cross(dr[:,None],e2[None]);det=(h*e1).sum(2);s=o-v0;inv=1/np.where(np.abs(det)<1e-14,1e-14,det);uu=(h*s).sum(2)*inv;q=np.cross(s,e1);vv=(dr@q.T)*inv;tt=(q*e2).sum(1)*inv
    ao[v]=1-(((uu>=0)&(vv>=0)&(uu+vv<=1)&(tt>1e-5)&(tt<.06)).any(1)).mean()
print('luz',ao[orden].min(),ao[orden].mean())
# enrojecimiento: nudillos, por el dorso, y yemas
red=np.zeros(len(V));
for k in range(1,6):
    for i,(r,a) in enumerate(((.011,.55),(.0085,.75),(.007,.6),(.0085,.9))): red=np.maximum(red,a*np.exp(-(np.linalg.norm(PA-JA[k][i],axis=1)/(r*1.35))**2))
vis=np.clip((.172-dist)/(.172-.098),0,1);vis=vis*vis*(3-2*vis)
# a lo largo del índice, desde la punta (mm), y lado
seg=[(JA[2][3],JA[2][2]),(JA[2][2],JA[2][1]),(JA[2][1],JA[2][0])];lar=np.full(len(V),200.);lado=np.zeros(len(V));ac=0
rR={i:None for i in range(3)};nd=[]
for i,(a,b) in enumerate(seg):
    l=np.linalg.norm(b-a);x=(PA-a)@(b-a)/l;tt=np.clip(x,0 if i else -.02,l);de=np.linalg.norm(PA-a-tt[:,None]*(b-a)/l,axis=1);nd.append((de,ac+tt*1000));ac+=l*1000
de=np.stack([q[0] for q in nd]);ll=np.stack([q[1] for q in nd]);b=de.argmin(0);lar=ll[b,np.arange(len(V))];lar=np.where(wi>.35,np.clip(lar+12,0,255),255);print('largo del índice',ac,'nudillos a',[round(np.linalg.norm(s[1]-s[0])*1000,1) for s in seg])
lado=np.clip(.5+.5*(NA@u(JA[2][1]-(JA[2][0]+JA[2][3])/2)),0,1)
lo=PA[orden].min(0)-.002;esc=65535/(max((PA[orden].max(0)-lo).max(),(PB[orden].max(0)-lo).max())+.002);q16=lambda X:np.round((X-lo)*esc).clip(0,65535).astype('<u2')
at=np.stack([ao,nail,red,vis,lar/255,lado],1)[orden];b=q16(PA[orden]).tobytes()+q16(PB[idx]).tobytes()+np.array([[ix[v] for v in q] for q in Q],'<u2').tobytes()+np.round(at*255).clip(0,255).astype('u1').tobytes()
s="/* ================= la malla de la mano (la escribe af/mano/exporta.py) ================= */\n// Mano derecha de la malla base de MakeHuman (CC0), en la postura de pulsar una cuerda con el índice\nconst MANO_D={n:%d,k:%d,q:%d,o:[%s],e:%.9g,d:'%s'};\n"%(len(orden),len(idx),len(Q),','.join('%.6f'%v for v in lo),1/esc,base64.b64encode(b).decode())
open('/home/claude/w/taller/af/motor/mano_d.js','w').write(s);print(len(s),'caracteres; y0',y0)

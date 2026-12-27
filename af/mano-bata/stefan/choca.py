# choca.py S|T parte [registro]: fotograma a fotograma, cuánto se meten la mano y la manga entera en los aparatos (mm). Los registros, de reg.js: /tmp/res/reg3_<S|T><parte>.json
import sys,json
K,Qp=sys.argv[1],int(sys.argv[2]);FI=sys.argv[3] if len(sys.argv)>3 else '/tmp/res/reg3_%s%d.json'%(K,Qp);src=open('/home/claude/w/hand/ste/agarra.py').read().split("CA={}")[0];sys.argv=['x',K];exec(src)
def dentro(T,S,NN,Q,lim=26.):
    d,k=T.query(Q,distance_upper_bound=lim);ok=np.isfinite(d);o=np.zeros(len(Q));kk=k[ok];o[ok]=np.clip(-((Q[ok]-S[kk])*NN[kk]).sum(1),0,None);return o
d=json.loads(open(FI).read().split('\nCONS')[0]);p=1-Qp;N=np.load('/home/claude/w/hand/ste/nube_%s.npz'%K)
# lo que está quieto: los aparatos (sin clavijas ni cables, que se mueven) y, aparte, la resistencia
P_=N['P%d'%p].astype(float);C_=N['M%d'%p];k=np.char.startswith(C_,'cla_')|(C_=='cab');cla,cc=P_[k],C_[k];P_,C_=P_[~k],C_[~k]
reg=N['P0'][N['M0']=='reg'].astype(float);k=C_!='reg';P_,C_=P_[k],C_[k]
F={k[2:]:N[k] for k in N.files if k[:2]=='F_'};sk=np.arange(0,len(PA),2);VR,WR=PA,WA;r0=None;ult=None;peor={}
# clavijas y mandos: se cogen, así que no cuentan los puntos junto a ellos
q=np.zeros(len(P_),bool)
for n in('kf','d1','d2','d3'):
    M=F[n];v=P_-M[:3,3]*1000;zz=v@M[:3,2];r=np.linalg.norm(np.cross(v,M[:3,2]),axis=1);q|=(r<(24 if n=='kf' else 19))&(zz>-1)&(zz<62)
P_,C_=P_[~q],C_[~q]
for h in d['L']:
    if h['al']<.3:continue
    M=np.array(h['R']).reshape(4,4).T;R=M[:3,:3];o=M[:3,3]*1000;B=np.array(h['B']).reshape(4,4).T[:3,:3];T=fk(arma(np.array(h['x'])),h['mu']);V=piel(T,VR,WR);NN=norm(V,TA);k=np.arange(0,len(V),2);tr=cKDTree(V[k])
    g=np.linalg.norm(P_-o,axis=1)<1300;Q,C=P_[g],C_[g]
    if h['res']:
        G=np.array(h['reg']).reshape(4,4).T
    a=np.zeros(len(Q));c=np.linalg.norm(Q-o,axis=1)<260;a[c]=dentro(tr,V[k],NN[k],(Q[c]-o)@R);b=dentro(KM,MP,MN,(Q-o)@B);y1=(V@R.T+o)[:,1].min();y2=(MP@B.T+o)[:,1];y2=y2[:].min();r=[]
    for nm_,e,um in(('mano',a,2.5),('manga',b,3.5)):
        for c in np.unique(C):
            z_=e[C==c];m=z_.max(initial=0)
            if m>um:i=np.where(C==c)[0][z_.argmax()];r.append('%s-%s %.0f @%s'%(nm_,c,m,Q[i].round().astype(int).tolist()));u_=(h['n'],nm_,c);peor[u_]=max(peor.get(u_,(0,0)),(round(float(m),1),h['t']))
    if y1<-1.:r.append('mano-mesa %.0f'%y1);peor[(h['n'],'mano','mesa')]=max(peor.get((h['n'],'mano','mesa'),(0,0)),(round(float(-y1),1),h['t']))
    if y2<-1.:r.append('manga-mesa %.0f'%y2);peor[(h['n'],'manga','mesa')]=max(peor.get((h['n'],'manga','mesa'),(0,0)),(round(float(-y2),1),h['t']))
print(K,Qp,'peor de cada paso: (paso, qué, con qué): (mm, cuándo)')
for k in sorted(peor):print(' ',k,peor[k])

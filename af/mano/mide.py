import sys
K=sys.argv[1];sys.argv=['x',K];exec(open('elige2.py').read().split("if __name__=='__main__':")[0])
def mide(n,v,ps=None):
    a=J[n];o=dict(D0,**a[4]);P0_=a[0] if ps is None else ps;S={}
    # una sola evaluación
    global busca_
    x,s,D=busca(P0_,a[1],0.,a[3],ex=24. if n in('kf','res') else 19. if n[0]=='d' else 11.,ini=v,nr=0,**dict(o,lib=1e6,st=1e6,maxit=0)) if False else (None,None,None)
def eva(n,v,ps=None):
    a=J[n];ps=ps or a[0];P=PS[ps];HP,HN,HT=cara(ps);vi=np.array(VI_['cla' if ps[:2]=='cl' else 'dia' if ps[:2]=='di' else ps]);ex=24. if n in('kf','res') else 19. if n[0]=='d' else 11.;R_=[]
    for k,par in a[1]:
        M=marco(k);zc=a[3];Q,C=SC_[par];g=np.linalg.norm(Q-M[:3,3]*1000,axis=1)<300;Q,C=Q[g],C[g];q=Q-M[:3,3]*1000;zz=q@M[:3,2];rad=np.linalg.norm(np.cross(q,M[:3,2]),axis=1);g=~((rad<ex)&(zz>-1)&(zz<62));Q,C=Q[g],C[g];Rm=RX(v[3],v[4]);R,o=coloca(P,M,np.radians(v[0]),np.radians(v[1]),np.radians(v[2]),zc);qh=(Q-o)@R;a1=dentro(HT,HP,HN,qh);a2=dentro(KM,MS,MN,qh@Rm);h=C==1;W=HP@R.T+o;W2=(MS@Rm.T)@R.T+o;e=R@Rm@e0;A=np.r_[W,W2];X=np.array([M[:3,3]*1000+M[:3,:3]@w for w in vi]);tp=0
        for x in X:q=A-x;t=q@V;tp+=bool(((t>1.5)&((q*q).sum(1)-t*t<9.)).any())
        R_.append('%s mano %.1f/%.1f manga %.1f/%.1f mesa %.0f %.0f tapa %.2f az %.0f el %.0f'%(k,a1[h].max(initial=0),a1[~h].max(initial=0),a2[h].max(initial=0),a2[~h].max(initial=0),W[:,1].min(),W2[:,1].min(),tp/len(X),np.degrees(np.arctan2(e[0],e[2])),np.degrees(np.arcsin(e[1]))))
    print(n,ps,v,' | '.join(R_))

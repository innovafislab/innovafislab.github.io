# dedos.py: con la mano quieta, otras posiciones de los dedos: abiertos (A) y, en los tornillos, rodados con el pomo (−1: al empezar a apretar; 1: al acabar). → posas.pkl
from agarra import *
import pickle
from pinta3 import dibuja
def solo(G,q,met,it=80,wx=.30,mover=None,mar=1.5):
    # met: [(dedo, t, punto al que va el centro de la yema, hacia dónde mira la yema, peso del giro)]; mover: dedos que se pueden mover
    R,o,x0=q['R'],q['o'],q['x'];Pn,Nn,Tn=G['esc'];pz=G.get('pz');ix_={1:range(4,9),2:range(0,4),3:range(9,13),4:range(13,17),5:range(17,21)};L=[i for f in (mover or [m[0] for m in met]) for i in ix_[f]];L=np.array(sorted(L))
    def r(v):
        x=x0.copy();x[L]=v;T=fk(arma(x));o_=[]
        for f,t,pt,n0,w in met:
            p,n=yem(T,f,t);p=R@p+o;n=R@n;o_+=list((p-pt)*1.4);o_.append(w*(1-n@n0))
        o_+=list((v-x0[L])/SG[L]*wx);V=piel(T,VR,WR)@R.T+o;d,k=Tn.query(V,distance_upper_bound=14.);h=np.full(len(V),99.);ok=np.isfinite(d);h[ok]=((V[ok]-Pn[k[ok]])*Nn[k[ok]]).sum(1);lej=np.zeros(len(V));lej[ok]=np.clip(mar-np.where(h[ok]<0,h[ok],d[ok]),0,None);z=np.sort(lej)[::-1];o_.append(np.sqrt((np.minimum(z[:60],8.)**2).sum()+1e-6))
        if pz is not None:c=np.clip(-pz(V)-.9,0,None);o_.append(1.6*np.sqrt((c**2).sum()+1e-6))
        return np.array(o_)
    s=least_squares(r,np.clip(x0[L],LO[L]+.05,HI[L]-.05),bounds=(LO[L],HI[L]),max_nfev=it,x_scale=SG[L],diff_step=1e-3);x=x0.copy();x[L]=s.x;T=fk(arma(x));e=[round(float(np.linalg.norm(R@yem(T,f,t)[0]+o-pt)),1) for f,t,pt,_,_ in met];return dict(x=x,R=R,o=o,mu=q['mu'],coste=2*s.cost,err=e,r=s.fun)
def yemas(q,L):
    T=fk(arma(q['x']));D={}
    for f,t in L:p,n=yem(T,f,t);D[f]=(q['R']@p+q['o'],q['R']@n)
    return D
if __name__=='__main__':
    ns={};exec(open('posa.py').read().split("b=pickle.load(open(S_+'pie2.pkl'")[0],ns)
    GP,GTOR,G4=ns['GP'],ns['GTOR'],ns['G4'];O=pickle.load(open(S_+'posas.pkl','rb'));O['pie']=pickle.load(open(S_+'pie3.pkl','rb'))[0][3]
    # tornillos: el pomo rueda entre las dos yemas
    for k,xs,ks in(('torD',74.3,('fijo','GSO','T0')),('torI',12.1,('fijo','GSO','T1'))):
        q=O[k];g=GTOR(xs,30,(6,30),0,tres=False);Y=yemas(q,[(1,.70),(2,.70)]);c=np.array([xs,41.6,222.7]);p=(Y[2][0]-Y[1][0])*np.array([1,0,1]);p=u(p);tg=np.cross([0,1,0],p) # girar en sentido negativo de y lleva el pulgar (−p) hacia…
        vt=np.cross([0,-1,0],-p) # velocidad del pulgar al apretar
        print(k,'pinza',p.round(2),'el pulgar va hacia',vt.round(2),'alturas',Y[1][0][1].round(1),Y[2][0][1].round(1))
        for s in(-1,0,1):
            met=[(1,.70,c-5.0*p*1.0+vt*3.3*s+np.array([0,Y[1][0][1]-c[1],0]),p,3.),(2,.70,c+5.0*p-vt*3.3*s+np.array([0,Y[2][0][1]-c[1],0]),-p,3.)];r=solo(g,q,met,mar=1.2);O['%s%+d'%(k,s)]=r;print('  rueda',s,'error',r['err'],'coste %.1f'%r['coste'],np.round(r['x'][:9]).astype(int).tolist(),choques(r,ks)[:3])
        q0=O[k+'+0'];met=[(1,.70,c-(5.4+6.5)*p+np.array([0,Y[1][0][1]-c[1]+1,0]),p,1.5),(2,.70,c+(5.4+6.0)*p+np.array([0,Y[2][0][1]-c[1]+1,0]),-p,1.5)];r=solo(g,q0,met,mar=1.2);O[k+'A']=r;print('  abierta','error',r['err'],'coste %.1f'%r['coste'],np.round(r['x'][:9]).astype(int).tolist(),choques(r,ks)[:3])
    q=O['pie'];g=GP();Y=yemas(q,[(1,.56),(2,.50),(3,.50)])
    for a,b in((13,6.),(18,7)):
        met=[(1,.56,Y[1][0]+np.array([2,0,a]),Y[1][1],1.),(2,.50,Y[2][0]+np.array([3,0,-b]),Y[2][1],1.),(3,.50,Y[3][0]+np.array([3,0,-b]),Y[3][1],1.)];r=solo(g,q,met,mar=2.);print('pie abierta',a,b,r['err'],'coste %.1f'%r['coste'],np.round(r['x'][:13]).astype(int).tolist(),choques(r,('fijo','GSO','T0','T1'))[:4])
        if a==13:O['pieA']=r
    from pes import CP
    q=O['pes'];g=G4(48,(6,16));Y=yemas(q,[(1,.62),(2,.55),(3,.52)])
    met=[(1,.62,Y[1][0]+np.array([4,11,1]),Y[1][1],1.),(2,.55,Y[2][0]+np.array([1,-5.,0]),Y[2][1],1.),(3,.52,Y[3][0]+np.array([1,-5.,0]),Y[3][1],1.)];r=solo(g,q,met,mar=1.5);O['pesA']=r;print('pesa abierta',r['err'],'coste %.1f'%r['coste'],np.round(r['x'][:13]).astype(int).tolist(),choques(r,('fijo','GSO','T0','T1','GFR'))[:4])
    # suelta, para ir de un sitio a otro
    pickle.dump(O,open(S_+'posas.pkl','wb'))

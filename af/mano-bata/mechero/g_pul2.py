# g_pul2.py : el mismo agarre, afinado: la yema, justo en el pulsador; el pulgar, recogido; y comprobado en los dos pulsadores y en las dos pantallas
from g_pul import *
def af(a):
    b,k,e,bx,th,we,t=a;Rm=esc_(k)['R'];el=u(e)@Rm;x0=b['x'].copy();x0[4:9]=th;c=np.array([bx,BY,BZ]);o0=b['o']+[bx-b['bx'],0,0];s0=todo(k);sd=lambda V:np.minimum(s0(V),libra(k,V,8.)*.5)
    g=ajusta([(2,t,0,cara,dict(p=c,wp=(1.5,1.5,.2),wd=5.,wn=.8,d=-.3))],sd,el,b['R'],o0,x0,libre=((2,0),),mu0=(-14,2),it=45,we=we,wsdf=3.,wR=3.,wo=.04);g['bx']=bx;g['e0']=e;g['t']=t;return float(g['inf']['cost']),k,e,bx,t,g
if __name__=='__main__':
    r=pickle.load(open('pul.pkl','rb'));TH=([22,8,-20,28,24],[14,2,-22,20,16],[26,-4,-30,14,20])
    L=[(r[i][4],'S',e,BX[0],TH[0],1.4,t) for i in(1,3) for e in([.66,.34,.67],) for t in(.86,.92,.97)]
    with Pool(2) as p:q=p.map(af,L,chunksize=1)
    print([l[-1] for l in L]);q.sort(key=lambda q:q[0])
    for b in q:print(round(b[0],1),*b[1:5],b[5]['inf'])
    pickle.dump(q,open('pul2.pkl','wb'));fotosP([b[5] for b in q[:4]],'/tmp/m/p2.png')

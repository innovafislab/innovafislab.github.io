# g_pul3.py : elige el agarre, lo prueba en los dos pulsadores y en las dos pantallas (S, apaisado; T, móvil) y lo abre (la yema, a 9 mm)
from g_pul2 import *
import coge
def choca(g,k,bx):
    V,_=coloca(g['X'],g['R'],g['o']+[bx-g['bx'],0,0]);E=esc_(k);d=np.minimum(E['N'].d(V),V[:,2]+2.);i=d.argmin();e=(u(g['e0'])@E['R']);X=g['X'].copy();mu=muneca(g['R'],e);X[21:23]=mu;_,Rb=brazo(X,g['R']);S=S0.reshape(-1,3)@Rb.T+g['o']+[bx-g['bx'],0,0];dS=E['N'].d(S);j=dS.argmin();return k,round(bx),'mano',round(float(d[i]),1),V[i].round().tolist(),'manga',round(float(dS[j]),1),S[j].round().tolist(),'muñeca',np.round(mu,1).tolist(),'tapa pantallas',round(float(libra(k,V,0.).min()),1)
if __name__=='__main__':
    coge.LO[0]=-15.;r=pickle.load(open('pul2.pkl','rb'));g0=r[0][5];x=g0['x'].copy();x[0]=-14;g0=dict(g0,x=x)
    c,k,e,bx,t,g=af((g0,'S',[.66,.34,.67],BX[0],[22,8,-20,28,24],1.4,.92));print(round(c,2),g['inf'])
    for k in 'ST':
        for b in BX:print(*choca(g,k,b))
    # abierto: la misma mano, con la yema a 9 mm del pulsador
    Rm=esc_('S')['R'];s0=todo('S');a=ajusta([(2,.92,0,cara,dict(d=9.,wd=3.,wn=.3))],s0,u(e)@Rm,g['R'],g['o'],g['x'],libre=(),mu0=(-14,2),wx=.6,wR=40.,wo=.25,it=60,wsdf=1.5,holg=2.);print('abierta',a['inf'],(a['o']-g['o']).round(1),'giro',round(float(np.degrees(np.arccos(np.clip((np.trace(a['R']@g['R'].T)-1)/2,-1,1)))),1))
    pickle.dump((g,a),open('pul3.pkl','wb'));h=dict(g,o=g['o']+[BX[1]-BX[0],0,0],bx=BX[1]);fotosP([g,h],'/tmp/m/p3.png');fotosP([g,h],'/tmp/m/p3t.png','T')

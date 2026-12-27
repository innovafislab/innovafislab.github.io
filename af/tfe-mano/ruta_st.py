import pickle,numpy as np,json,re,base64
import stirling as s
from post2 import M
mm=1e-3
t=open('/home/claude/w/taller/af/common/tfe_mano_sti.js').read()
Q={}
for nm in('MANO_PIE','MANO_PES'):
    i=t.index('const %s='%nm)+len('const %s='%nm);j=json.JSONDecoder().raw_decode(t[i:])[0]
    ce=np.frombuffer(base64.b64decode(j['ce']),np.int16).reshape(-1,3)*1e-5;ab=ce.copy();mv=np.frombuffer(base64.b64decode(j['mv']),np.uint16);ab[mv]=np.frombuffer(base64.b64decode(j['ab']),np.int16).reshape(-1,3)*1e-5
    w,e=np.array(j['w']),np.array(j['e']);sl=np.array([w+e*a+0 for a in np.linspace(.02,.24,12)]);Q[nm]=dict(ce=ce,ab=ab,w=w,e=e,sl=sl);print(nm,'muñeca',w*1000,'antebrazo',e)
def manga(P,sd):
    # cápsulas: distancia de la escena a los centros de la manga, menos su radio
    r=np.interp(np.linspace(.02,.24,12),[.02,.08,.24],[.026,.034,.050]);return (sd(P)-r).min()
def lib(nm,k,sd,D):
    q=Q[nm];D=np.asarray(D)*mm;W=q[k]+D;d=sd(W);i=d.argmin();return d[i]*1000,manga(q['sl']+D,sd)*1000,np.round(W[i]*1000).astype(int)
# el pie: lo que rodea a la mano cuando la pieza ya está puesta
P1=s.une(s.sd_pie_f,s.sd_pie_e2);E1=s.sd_pie_e2
print('--- pie, mano abierta que se va')
for x in range(0,64,4):
    r=[]
    for z in(0,3,6,10,15,20,30,40):
        a=lib('MANO_PIE','ab',P1,(x,0,z));r.append('%5.1f'%min(a[0],99))
    print('x',x,r)
print('--- pie: salida, por el camino elegido')
C=[(0,0,0),(4,0,2),(12,0,3.6),(17,0,5.2),(22,0,9),(30,1,18),(44,3,36),(75,9,60),(150,23,118),(300,51,234)]
for a in C:
    r=lib('MANO_PIE','ab',P1,a);print('  ',a,'mano %.1f  manga %.1f'%(r[0],r[1]),r[2])
print('--- pie: llegada, con la pieza en la mano')
for a in[(0,0,0),(0,3,6),(0,6,15),(4,10,30),(20,18,60),(60,30,110),(150,55,220),(300,90,400)]:
    r=lib('MANO_PIE','ce',E1,a);print('  ',a,'mano %.1f  manga %.1f'%(r[0],r[1]),r[2])
E2=s.sd_fre_e;P2=s.une(s.sd_fre_f,E2)
print('--- freno: llegada con la pieza')
for a in[(0,0,0),(0,0,6),(0,0,14),(0,0,24),(2,2,36),(14,12,60),(45,30,110),(120,70,220),(250,140,420)]:
    r=lib('MANO_PES','ce',E2,a);print('  ',a,'mano %.1f  manga %.1f'%(r[0],r[1]),r[2])
print('--- freno, mano abierta que se va')
for x in range(-4,40,4):
    r=[]
    for z in(0,4,8,12,16,20,26,34):
        a=lib('MANO_PES','ab',P2,(x,0,z));r.append('%5.1f'%min(a[0],99))
    print('x',x,r)

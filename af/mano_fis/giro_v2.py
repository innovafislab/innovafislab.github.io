from giro_ver import *
import io,contextlib
f=sys.argv[1]
for dx in(.0464,.0564,.0600):
    for mu in((0,0,0),(-14,-10,0),(-14,0,0),(0,-12,0),(0,12,0),(14,0,0),(-25,0,0)):
        r=mide(f,mu,dx,ver=False);q=pickle.load(open(f,'rb'));W=fk({'wrist.R':mu})['wrist.R'];e=W[:3,:3]@q['e'];print('dx',dx,'mu',mu,'e·Ee %.2f'%(e@Ee),'izq:',' '.join('%d:%.0f'%(v[0],v[1]) for v in r if v[0]>-30),'| dcha min %.0f'%min(v[2] for v in r if 0<=v[0]<=60))

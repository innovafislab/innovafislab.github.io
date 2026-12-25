# Baja del GFS (NOAA, AWS) los campos de un día, cada tres horas: análisis a las 00, 06, 12 y 18 y predicción a tres horas para las intermedias; 24 = 00 del día siguiente
import urllib.request,datetime,sys,os,re,numpy as np,eccodes as ec,time
from concurrent.futures import ThreadPoolExecutor
B='https://noaa-gfs-bdp-pds.s3.amazonaws.com/';NIV=(1000,850,700,500,250)
Q={'t0':('TMP','2 m above ground'),'u0':('UGRD','10 m above ground'),'v0':('VGRD','10 m above ground'),'r0':('RH','2 m above ground'),'ps':('PRES','surface'),'mslp':('PRMSL','mean sea level'),'cloud':('TCDC','entire atmosphere'),'water':('PWAT','entire atmosphere (considered as a single layer)'),'rate':('PRATE','surface'),'z0':('HGT','surface'),'land':('LAND','surface'),'snod':('SNOD','surface'),'icec':('ICEC','surface')}
for p in NIV:
    for k,v in(('t','TMP'),('z','HGT'),('u','UGRD'),('v','VGRD'),('r','RH')):Q[f'{k}{p}']=(v,f'{p} mb')
def pide(u,r=None):
    for i in range(6):
        try:
            q=urllib.request.Request(u,headers={'Range':f'bytes={r[0]}-{r[1]}'} if r else {});return urllib.request.urlopen(q,timeout=90).read()
        except Exception as e:
            if i==5:raise
            time.sleep(1.5*(i+1))
def dia(d,hs=range(0,25,3)):
    D=datetime.date(int(d[:4]),int(d[4:6]),int(d[6:]));os.makedirs(f'gfs/{d}',exist_ok=True)
    for h in hs:
        o=f'gfs/{d}/{h:02d}.npz'
        if os.path.exists(o):continue
        e=D+datetime.timedelta(days=h//24);hh=h%24;c=hh//6*6;f=hh-c;u=B+f'gfs.{e:%Y%m%d}/{c:02d}/atmos/gfs.t{c:02d}z.pgrb2.0p25.f{f:03d}';L=[l.split(':') for l in pide(u+'.idx').decode().split('\n') if l];cl='anl' if f==0 else f'{f} hour fcst';R={}
        for i,l in enumerate(L):
            for k,(v,n) in Q.items():
                if l[3]==v and l[4]==n and (l[5]==cl) and k not in R:R[k]=(int(l[1]),int(L[i+1][1])-1 if i+1<len(L) else '')
        fal=set(Q)-set(R)
        if fal:print(d,h,'faltan',fal)
        def uno(k):
            m=ec.codes_new_from_message(pide(u,R[k]));a=ec.codes_get_values(m).astype(np.float32);ni,nj=ec.codes_get(m,'Ni'),ec.codes_get(m,'Nj');mv=ec.codes_get(m,'missingValue');la=ec.codes_get(m,'latitudeOfFirstGridPointInDegrees');ec.codes_release(m);assert (ni,nj,la)==(1440,721,90.0),(ni,nj,la);a=a.reshape(nj,ni);a[a==mv]=np.nan;return k,a
        with ThreadPoolExecutor(10) as x:A=dict(x.map(uno,R))
        np.savez(o,**{k:v.astype(np.float32) for k,v in A.items()});print(d,h,len(A),'t2m',round(float(A['t0'].min()-273.15),1),round(float(A['t0'].max()-273.15),1),'mslp',round(float(np.nanmin(A['mslp'])/100),1),'lluvia media',round(float(A['rate'].mean()*86400),3),'mm/día',flush=True)
if __name__=='__main__':
    for d in sys.argv[1:]:dia(d)

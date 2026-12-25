# Todas las imágenes de un día, en la carpeta del día. python3 baja_dia.py AAAAMMDD [oeste,sur del recuadro especial]
from baja_im import *
import datetime
def dia(d,esp=None):
    D=datetime.date(int(d[:4]),int(d[4:6]),int(d[6:]));os.makedirs(d,exist_ok=True);J=[];T=lambda h:(datetime.datetime(D.year,D.month,D.day)+datetime.timedelta(hours=h)).strftime('%Y-%m-%dT%H:%M:%SZ')
    for h in range(0,25,3):
        J+=[(f'disco-{h:02d}','mtg_fd:rgb_geocolour',(-76,-62,76,62),1216,992,T(h)),(f'eum-{h:02d}','mtg_fd:rgb_geocolour',(-30,28,30,62),1440,816,T(h)),(f'irm-{h:02d}','mumi:worldcloudmap_ir108',(-180,-75,180,75),2880,1200,T(h))]
        if esp:J.append((f'tif-{h:02d}','mumi:worldcloudmap_ir108',(esp[0],esp[1],esp[0]+40,esp[1]+30),1200,900,T(h)))
    for h in range(25):J.append((f'esp-{h:02d}','mtg_fd:rgb_geocolour',(-14,32,9,47),1472,960,T(h)))
    def uno(j):
        n,c,b,w,h,t=j;f=f'{d}/{n}.png'
        if os.path.exists(f):return
        a=wms(c,b,w,h,t)
        if a is not None:cv2.imwrite(f,a)
        else:print('falta',f,flush=True)
    with ThreadPoolExecutor(5) as x:list(x.map(uno,J))
    # el mosaico VIIRS de ese día (NOAA-20 y, donde le falte, Suomi NPP), a 16 puntos por grado
    f=f'{d}/mapa.png'
    if not os.path.exists(f):
        def mos(l):
            Z=[(l,(-180+90*i,-90+90*j,-90+90*i,90*j)) for j in(1,0) for i in range(4)]
            with ThreadPoolExecutor(4) as x:P=list(x.map(lambda z:wms(z[0],z[1],1440,1440,f'{D:%Y-%m-%d}',B=N),Z))
            return np.vstack([np.hstack(P[:4]),np.hstack(P[4:])])
        a=mos('VIIRS_NOAA20_CorrectedReflectance_TrueColor');b=mos('VIIRS_SNPP_CorrectedReflectance_TrueColor');k=(a.max(2)<4)|(a.min(2)>253);a[k]=b[k];cv2.imwrite(f,a)
    print(d,len(os.listdir(d)),flush=True)
if __name__=='__main__':
    for a in sys.argv[1:]:
        p=a.split(':');dia(p[0],tuple(float(x) for x in p[1].split(',')) if len(p)>1 else None)

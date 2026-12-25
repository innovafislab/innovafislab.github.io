from baja_im import *
def mos(l,D):
    Z=[(l,(-180+90*i,-90+90*j,-90+90*i,90*j)) for j in(1,0) for i in range(4)]
    with ThreadPoolExecutor(4) as x:P=list(x.map(lambda z:wms(z[0],z[1],1440,1440,D,B=N),Z))
    return np.vstack([np.hstack(P[:4]),np.hstack(P[4:])])
for d in sys.argv[1:]:
    D=f'{d[:4]}-{d[4:6]}-{d[6:]}'
    for n,l in(('mapa_a','VIIRS_NOAA20_CorrectedReflectance_TrueColor'),('mapa_b','VIIRS_SNPP_CorrectedReflectance_TrueColor')):
        a=mos(l,D);cv2.imwrite(f'{d}/{n}.png',a);print(d,n,a.shape,'sin dato',round(float((a.max(2)<4).mean()),3),flush=True)

# Los mapas de un día en lib/meteo/tierra/AAAAMMDD/, cada tres horas (00 … 24): superficie-HH.bin, perfiles-HH.bin y altura-HH.bin, y mov.bin, lo que se mueven de unas a otras. Antes: baja_gfs.py y gcc -O3 -shared -fPIC -o $TRABAJO/rice.so rice.c
from lib import *
import struct,ctypes
from flujo_mapas import movimiento
C=ctypes.CDLL(TRABAJO+'/rice.so').rice;NIV=(1000,850,700,500,250)
def rice(a):a=np.ascontiguousarray(a.astype(np.int16));B=(ctypes.c_uint8*(a.size*8+64))();n=C(a.ctypes.data_as(ctypes.c_void_p),a.size,a.shape[1],B);return bytes(B[:n])
CAM={'superficie':['t0','u0','v0','r0','ps','mslp','cloud','water','rate'],'perfiles':[f't{p}' for p in NIV],'altura':[k+str(p) for p in NIV for k in 'uvr']}
PASO=lambda k:{'ps':.5,'mslp':.1,'water':.1,'rate':.1,'cloud':1}.get(k) or {'t':.1,'u':.25,'v':.25,'r':1}[k[0]]
UNI=lambda k,a:a/100 if k in('ps','mslp') else a*3600 if k=='rate' else a if k in('cloud','water') else a-273.15 if k[0]=='t' else a
MAL=[(-1,0,360,181,4),(-22,55,165,129,1)]+([(CFG['t'][0],CFG['t'][1]+30,161,121,1)] if 't' in CFG else [])   # oeste, norte, ancho, alto y cuántos nodos de 0,25° se saltan
def corta(a,m):
    x,y,w,h,s=m
    if x==-1:return a[::4,::4]
    i=(np.arange(w)+round(x*4))%1440;return a[round((90-y)*4):round((90-y)*4)+h][:,i]
if __name__=='__main__':
    os.makedirs(T,exist_ok=True);tot=0
    for h in HS:
        z=np.load(f'{TRABAJO}/gfs/{DIA}/{h:02d}.npz')
        for f,ks in CAM.items():
            B=bytearray(b'GFS2')+struct.pack('<IBB',int(DIA),h,len(MAL))
            for k in ks:
                a=np.round(UNI(k,np.nan_to_num(z[k].astype(np.float64)))/PASO(k))
                for m in MAL:r=rice(corta(a,m));B+=struct.pack('<I',len(r))+r
            open(T+f'{f}-{h:02d}.bin','wb').write(B);tot+=len(B)
    print(DIA,'mapas',round(tot/1e6,1),'MB');print({f:round(os.path.getsize(T+f'{f}-12.bin')/1024) for f in CAM},'KB a las 12')
    # cada 2°, en pasos de 0,05°: hacia el este y hacia el sur
    B=bytearray(b'MOV1')+struct.pack('<I',int(DIA));Z=[{k:v for k,v in np.load(f'{TRABAJO}/gfs/{DIA}/{h:02d}.npz').items() if k in('mslp','water','t850')} for h in HS]
    for a,b in zip(Z,Z[1:]):
        F=np.roll(cv2.resize(movimiento(a,b),(180,90),interpolation=cv2.INTER_AREA)/2,90,1)   # de 180° O a 180° E
        for i in(0,1):r=rice(np.round(F[...,i]/.05));B+=struct.pack('<I',len(r))+r
    open(T+'mov.bin','wb').write(B);print('mov.bin',round(len(B)/1024),'KB; lo más rápido',round(float(np.hypot(F[...,0],F[...,1]).max()),1),'° en tres horas')

# Abre las imágenes del disco de Meteosat de ese día
from lib import *
HD=horas('disco');c0=rd('disco-12.png');h_,w_=c0.shape[:2];LO,LA=malla(w_,h_,-76,76,-62,62);S=cv2.imread(SU+'mundo.png')[:,:,::-1].astype(np.float32)/255;bm=toma(S,LO,LA,-180,180,-90,90,True);yb=Y(bm);mar=(yb<.10)&(bm[...,2]>=bm[...,0]*.9);t=th(LO,LA)
C={h:rd(f'disco-{nom(h)}.png') for h in HD};E={h:sol(h%24,LO,LA) for h in HD}

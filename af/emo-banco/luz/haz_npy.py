#!/usr/bin/env python3
# haz_npy.py: quita el grano de sala.f32 (filtro bilateral en logaritmo, continuo en horizontal) y la guarda en sala.npy
import numpy as np, cv2
a=np.fromfile('sala.f32',np.float32).reshape(256,512,3);L=np.log1p(a*8).astype(np.float32);D=np.concatenate([L[:,-32:],L,L[:,:32]],1)
for i in range(2): D=cv2.bilateralFilter(D,7,.10,2.2)
b=np.expm1(D[:,32:-32])/8;b*=a.sum()/b.sum();np.save('sala.npy',b)

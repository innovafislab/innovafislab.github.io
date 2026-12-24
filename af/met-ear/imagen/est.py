from lib import *
HS=list(range(0,25,3));c0=rd('disco-12.jpg');h_,w_=c0.shape[:2];LO,LA=malla(w_,h_,-76,76,-62,62);S=cv2.imread('S/mundo.png')[:,:,::-1].astype(np.float32)/255;bm=toma(S,LO,LA,-180,180,-90,90,True);yb=Y(bm);mar=(yb<.10)&(bm[...,2]>=bm[...,0]*.9);t=th(LO,LA)
C={h:rd(f'disco-{h:02d}.jpg') for h in HS};E={h:sol(h%24,LO,LA) for h in HS}
if __name__=='__main__':
    for h in(9,12,15):
        k=(E[h]>20)&(t<50);y=Y(C[h]);print(h,'mar',np.round(np.percentile(y[k&mar],[1,5,20,50,80,95,99,99.8]),3),'tierra',np.round(np.percentile(y[k&~mar],[1,5,20,50,80,95,99,99.8]),3))
        q=k&(y>np.percentile(y[k],99.5));print('   color de lo más blanco',np.round(C[h][q].mean(0),3))
    for h in(0,3,6,18,21):
        k=(E[h]<-8)&(t<50);y=Y(C[h]);b=C[h][...,2]-C[h][...,0];print(h,'mar',np.round(np.percentile(y[k&mar],[1,5,20,50,80,95,99,99.8]),3),'tierra',np.round(np.percentile(y[k&~mar],[1,5,20,50,80,95,99,99.8]),3),'azul',np.round(np.percentile(b[k],[5,50,90,99]),3))

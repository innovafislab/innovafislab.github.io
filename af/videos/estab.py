# estab.py : la cámara, quieta. Lleva cada fotograma al central con los puntos del fondo (fuera de la cubeta) y suaviza la corrección
import cv2,numpy as np,glob,os,sys
D='/home/claude/w/vid/';fs=sorted(glob.glob(D+'fr/*.png'));N=len(fs);I=[cv2.imread(f) for f in fs];G=[cv2.cvtColor(i,cv2.COLOR_BGR2GRAY) for i in I];h,w=G[0].shape
R=N//2+40
# máscara: lo que no pasa por delante la cubeta ni son personas: la mesa, el armario, la base del motor, el suelo
m=np.zeros((h,w),np.uint8);m[930:1280,:]=255;m[420:930,0:130]=255;m[340:930,560:720]=255;m[180:420,0:80]=255;m[330:430,420:720]=255
s=cv2.SIFT_create(6000,contrastThreshold=.015);bf=cv2.BFMatcher();k0,d0=s.detectAndCompute(G[R],m);A=[];q=[]
for i in range(N):
    k,d=s.detectAndCompute(G[i],None);M=[a for a,b in bf.knnMatch(d,d0,k=2) if a.distance<.72*b.distance]
    P=np.float32([k[a.queryIdx].pt for a in M]);Q=np.float32([k0[a.trainIdx].pt for a in M]);T,inl=cv2.estimateAffinePartial2D(P,Q,ransacReprojThreshold=1.5,maxIters=8000,confidence=.9995)
    # afinar con la imagen, solo en la máscara
    try:
        W=cv2.invertAffineTransform(T).astype(np.float32);_,W=cv2.findTransformECC(G[R],G[i],W,cv2.MOTION_AFFINE,(cv2.TERM_CRITERIA_EPS|cv2.TERM_CRITERIA_COUNT,60,1e-6),m,5);T2=cv2.invertAffineTransform(W);ok=1
    except cv2.error:T2=T;ok=0
    A.append(T2);q.append((int(inl.sum()),ok))
A=np.array(A);np.save(D+'A.npy',A);print('sin afinar',sum(1-o for _,o in q),'mín. puntos',min(a for a,_ in q))
# la parte lenta casi no se mueve: se alisa; en la rápida se deja como sale
B=A.copy();k=np.hanning(13);k/=k.sum()
for a in range(2):
    for b in range(3):
        x=np.r_[A[58:58+6,a,b][::-1],A[58:,a,b],A[-6:,a,b][::-1]];B[58:,a,b]=np.convolve(x,k,'valid')
os.makedirs(D+'es',exist_ok=True);prev=None;dif=[]
for i in range(N):
    o=cv2.warpAffine(I[i],B[i],(w,h),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_CONSTANT,borderValue=(255,0,255));cv2.imwrite(D+'es/%04d.png'%(i+1),o)
    g=cv2.cvtColor(o,cv2.COLOR_BGR2GRAY).astype(np.float32);r=g[940:1270,20:700]
    if prev is not None:dif.append(float(np.mean(abs(r-prev))))
    prev=r
print('temblor en la base (nivel medio): rápida',round(np.mean(dif[:56]),2),'lenta',round(np.mean(dif[58:]),2))

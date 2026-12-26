# atlas.py : la textura de la mano y de las uñas en una sola imagen: color a media resolución y relieve a resolución completa (/tmp/at0.npz). Después van piel.py, que la pinta, y expo.py
import numpy as np,cv2,base64
from mv import *
W,H,X0,Y0=2048,1388,0,652          # la mano, tal cual, desde (X0, Y0) de la original; las uñas, reducidas, en una columna a la derecha
CX,EU=1846,.30
def coloca(m):
    uv=(m.UV-[2,0])*4096;uv[...,1]=4096-uv[...,1];o=np.empty_like(uv);R=[];s=m.isl==0;o[s]=uv[s]-[X0,Y0];y=14
    for f in range(1,6):
        s=m.isl==m.unas[f]['k'];q=uv[s];a,b=q.reshape(-1,2).min(0),q.reshape(-1,2).max(0);R.append((a,b,y));o[s]=(q-a)*EU+[CX,y];y+=int((b[1]-a[1])*EU)+40
    return o,R
def pinta(T,R,ink=0):
    # T: imagen original de 4096; la mano, copiada; las uñas, reducidas
    A=T[Y0:Y0+H,X0:X0+W].copy();A=np.pad(A,((0,H-A.shape[0]),(0,W-A.shape[1]))+((0,0),)*(T.ndim-2),mode='edge');mg=int(18/EU);B=A.copy();B[:,1826:]=np.median(A[600:900,300:700].reshape(-1,*T.shape[2:]),axis=0) if ink==0 else ink
    for a,b,y in R:
        x0,y0=(a-mg).astype(int);x1,y1=(b+mg).astype(int);xs=np.clip(np.arange(x0,x1),0,4095);ys=np.clip(np.arange(y0,y1),0,4095);q=T[np.ix_(ys,xs)];w,h=int(round((x1-x0)*EU)),int(round((y1-y0)*EU));q=cv2.resize(q,(w,h),interpolation=cv2.INTER_AREA)
        px,py=CX-int(round((a[0]-x0)*EU)),y-int(round((a[1]-y0)*EU));sx,sy=max(0,-px),max(0,-py);q=q[sy:,sx:];px,py=max(px,0),max(py,0);q=q[:H-py,:W-px];B[py:py+q.shape[0],px:px+q.shape[1]]=q
    return B
if __name__=='__main__':
    m=Mano(corte=.050);o,R=coloca(m);d=np.load(D+'tile1003.npz');c,h,r=d['c'].astype(np.float32),d['h'].astype(np.float32),d['r'].astype(np.float32)
    b7=cv2.GaussianBlur(h,(0,0),7);b22=cv2.GaussianBlur(h,(0,0),22);s=(h-b7)+.0075*np.tanh((b7-b22)/.0075);C=pinta(c,R);S=pinta(s,R,1e-9);Q=pinta(r,R)
    # fuera de la mano, liso
    k=np.zeros((H,W),np.uint8)
    for a in o:cv2.fillPoly(k,[np.round(a).astype(np.int32).reshape(-1,1,2)],255)
    np.savez('/tmp/atlas.npz',o=o,k=k);k2=cv2.dilate(k,np.ones((25,25),np.uint8));sm=cv2.GaussianBlur((k2>0).astype(np.float32),(0,0),4)
    # junto a las costuras la imagen original está estirada: ahí, sin relieve
    di=cv2.distanceTransform(cv2.morphologyEx(k,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)),cv2.DIST_L2,5);t=np.clip((di-6)/np.where(np.arange(H)[:,None]>560,70,26),0,1);t=t*t*(3-2*t);t[:,1826:]=1;S=S*sm*t
    print('relieve p0.5 %.4f p99.5 %.4f'%tuple(np.percentile(S[k>0],[.5,99.5])));g=np.clip(S/.030*.5+.5,0,1);g8=(g*255+.5).astype(np.uint8)
    cs=np.clip(C,0,1);srgb=np.where(cs<=.0031308,cs*12.92,1.055*np.power(np.maximum(cs,1e-9),1/2.4)-.055)
    # color: lo de fuera se rellena con lo de dentro, difuminado
    kf=(cv2.erode(k,np.ones((3,3),np.uint8))>0).astype(np.float32)[...,None];n1=cv2.GaussianBlur(srgb.astype(np.float32)*kf,(0,0),30);n0=cv2.GaussianBlur(kf,(0,0),30)[...,None] if cv2.GaussianBlur(kf,(0,0),30).ndim==2 else cv2.GaussianBlur(kf,(0,0),30);f=np.where(n0>1e-3,n1/np.maximum(n0,1e-3),srgb[1000,500]);k3=cv2.GaussianBlur((cv2.dilate(k,np.ones((17,17),np.uint8))>0).astype(np.float32),(0,0),3)[...,None];cc=srgb*k3+f*(1-k3)
    c8=(np.clip(cc,0,1)*255+.5).astype(np.uint8)[...,::-1];c2=cv2.resize(c8,(W//2,H//2),interpolation=cv2.INTER_AREA)
    for q in(60,75,85):print('color q',q,len(cv2.imencode('.webp',c2,[cv2.IMWRITE_WEBP_QUALITY,q])[1]))
    for q in(35,50,65,80):print('relieve q',q,len(cv2.imencode('.webp',g8,[cv2.IMWRITE_WEBP_QUALITY,q])[1]))
    g2=cv2.resize(g8,(1536,1041),interpolation=cv2.INTER_AREA);print('relieve 1536 q65',len(cv2.imencode('.webp',g2,[cv2.IMWRITE_WEBP_QUALITY,65])[1]))
    cv2.imwrite('/tmp/at_c.png',c2);cv2.imwrite('/tmp/at_h.png',g8);np.savez('/tmp/at0.npz',c8=c8,g8=g8,rug=Q);G=cv2.cvtColor(g8,cv2.COLOR_GRAY2BGR);z=lambda x,y,w=260:cv2.resize(G[y:y+w,x:x+w],(620,620),interpolation=cv2.INTER_CUBIC);cv2.imwrite('/tmp/ry.png',np.hstack([z(1180,20),z(330,180),z(1000,520,400)]));cv2.imwrite('/tmp/rx.png',np.vstack([cv2.resize(c8,(1024,694),interpolation=cv2.INTER_AREA),cv2.cvtColor(cv2.resize(g8,(1024,694),interpolation=cv2.INTER_AREA),cv2.COLOR_GRAY2BGR)]))
    print('rugosidad',np.percentile(Q[k>0],[5,50,95]),'uñas',[round(float(np.median(Q[y+20:y+80,CX+30:CX+90])),2) for _,_,y in R])

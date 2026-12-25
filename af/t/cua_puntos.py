#!/usr/bin/env python3
# cua_puntos.py cua-fra… : busca «puntillos» (píxeles que se salen de lo que tienen alrededor y que no están al dibujar lo mismo con cuatro veces más píxeles) desde once cámaras, en _<app>.html. Una hoja con los peores (izquierda, como se ve; derecha, con más píxeles) en /tmp/pun_<app>.png. Necesita cua_serv.js en marcha
import sys,json,base64,urllib.request,numpy as np,cv2
def pide(ruta,d):
    return urllib.request.urlopen(urllib.request.Request('http://localhost:8791/'+ruta,data=d.encode()),timeout=900).read().decode().strip()
def img(u):
    return cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),cv2.IMREAD_COLOR)
VIS=[('inicial',None)]+[(f'{a:.1f}/{e:.2f}/{k:.1f}',(a,e,k)) for a,e,k in((-.9,.25,.8),(.9,.25,.8),(-.6,.8,.7),(.6,.8,.7),(0,.12,.6),(2.6,.35,.9),(-2.4,.5,.8),(0,1.2,.7),(-.4,.35,.45),(.4,.35,.45))]
for app in sys.argv[1:]:
    print('==',app,pide('abre',json.dumps({'url':f'http://localhost:8790/_{app}.html','w':1280,'h':590,'dpr':1.5})),flush=True)
    pide('ev','window.__v0=[az,el,dist,TG.x,TG.y,TG.z];return 1');tot=[];hoja=[]
    for n,v in VIS:
        cam='const q=window.__v0;[az,el,dist]=q;TG.set(q[3],q[4],q[5]);' if v is None else f'const q=window.__v0;az={v[0]};el={v[1]};dist=q[2]*{v[2]};TG.set(q[3],q[4],q[5]);'
        r=json.loads(pide('ev',cam+"camSet();CAM.updateMatrixWorld();window.__draw=true;const p0=R3.getPixelRatio(),o=[];for(const p of[1.5,3]){R3.setPixelRatio(p);for(let i=0;i<2;i++){R3.setClearColor(SC.background,1);drawView(CAM,null)}o.push(R3.domElement.toDataURL('image/png'))}R3.setPixelRatio(p0);window.__draw=false;return JSON.stringify(o)"))
        A=img(r[0]);B=img(r[1]);B=cv2.resize(B,(A.shape[1],A.shape[0]),interpolation=cv2.INTER_AREA)
        a=A.astype(np.int16);m=cv2.medianBlur(A,5).astype(np.int16);b=B.astype(np.int16);mb=cv2.medianBlur(B,5).astype(np.int16)
        d=np.abs(a-m).max(2);e=np.abs(a-b).max(2);f=np.abs(b-mb).max(2);P=((d>30)&(e>30)&(f<d*.55)).astype(np.uint8)
        # zonas con varios puntos juntos (una fila, un corro): eso es lo que se nota
        k=cv2.boxFilter(P.astype(np.float32),-1,(41,41),normalize=False);tot.append((n,int(P.sum()),float(k.max())))
        K=k.copy()
        for _ in range(3):
            y,x=np.unravel_index(K.argmax(),K.shape)
            if K[y,x]<9:break
            y0=min(max(0,y-45),A.shape[0]-90);x0=min(max(0,x-45),A.shape[1]-90);hoja.append((K[y,x],n,x,y,A[y0:y0+90,x0:x0+90].copy(),B[y0:y0+90,x0:x0+90].copy()));K[max(0,y-60):y+60,max(0,x-60):x+60]=0
    print('  ',' '.join(f'{n}:{s}({k:.0f})' for n,s,k in tot),flush=True)
    hoja.sort(key=lambda t:-t[0]);H=hoja[:18]
    if H:
        F=[];
        for s,n,x,y,a,b in H:
            c=np.hstack([cv2.resize(a,(270,270),interpolation=cv2.INTER_NEAREST),cv2.resize(b,(270,270),interpolation=cv2.INTER_NEAREST)]);c=cv2.copyMakeBorder(c,26,4,2,8,cv2.BORDER_CONSTANT,value=(40,40,40));cv2.putText(c,f'{n} x{x} y{y} n{s:.0f}',(6,18),cv2.FONT_HERSHEY_SIMPLEX,.5,(255,255,255),1);F.append(c)
        while len(F)%3:F.append(np.zeros_like(F[0]))
        cv2.imwrite(f'/tmp/pun_{app}.png',np.vstack([np.hstack(F[i:i+3]) for i in range(0,len(F),3)]))

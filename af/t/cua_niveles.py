#!/usr/bin/env python3
# cua_niveles.py cua-fra… : compara cada vista con las piezas simplificadas de lejos (cua_motor.js) y con las completas, y enseña en /tmp/niv_<app>.png dónde se nota la diferencia: hasta 15 no se ve; más de 25, una cara tiene el brillo de otra. Necesita cua_serv.js en marcha
import sys,json,numpy as np,cv2,time
sys.argv,ap=[sys.argv[0]],sys.argv[1:]
src=open(__file__.replace('niveles','puntos')).read().split('for app in')[0];exec(src)
for app in ap:
    print('==',app,pide('abre',json.dumps({'url':f'http://localhost:8790/_{app}.html','w':1280,'h':590,'dpr':1.5})),flush=True)
    for _ in range(60):
        if pide('ev','return CUM.listo&&!CUM.cola.length?1:0')=='1':break
        time.sleep(.5)
    print('  ',pide('ev','window.__v0=[az,el,dist,TG.x,TG.y,TG.z];window.__cn=cuNivel;cuNivel=(cam,q)=>{__cn(cam,q);if(window.__l0)for(const m of CUB)m.geometry.setDrawRange(...m.userData.lod[0])};let v=0,t=0;for(const m of CUB){v+=m.geometry.attributes.position.count;t+=m.geometry.index.count}return CUB.length+" piezas, "+v+" puntos, "+t+" índices"'))
    tot=[];hoja=[]
    for n,v in VIS:
        cam='const q=window.__v0;[az,el,dist]=q;TG.set(q[3],q[4],q[5]);' if v is None else f'const q=window.__v0;az={v[0]};el={v[1]};dist=q[2]*{v[2]};TG.set(q[3],q[4],q[5]);'
        r=json.loads(pide('ev',cam+"camSet();CAM.updateMatrixWorld();window.__draw=true;const o=[];for(const l of[0,1]){window.__l0=l;for(let i=0;i<2;i++){R3.setClearColor(SC.background,1);drawView(CAM,null)}o.push(R3.domElement.toDataURL('image/png'))}window.__l0=0;window.__draw=false;return JSON.stringify(o)"))
        A=img(r[0]);B=img(r[1]);d=np.abs(cv2.GaussianBlur(A,(5,5),0).astype(np.int16)-cv2.GaussianBlur(B,(5,5),0)).max(2);k=cv2.boxFilter(d.astype(np.float32),-1,(15,15));tot.append((n,float(k.max())));K=k.copy()
        for _ in range(3):
            y,x=np.unravel_index(K.argmax(),K.shape)
            if K[y,x]<5:break
            y0=min(max(0,y-45),A.shape[0]-90);x0=min(max(0,x-45),A.shape[1]-90);hoja.append((K[y,x],n,x,y,A[y0:y0+90,x0:x0+90].copy(),B[y0:y0+90,x0:x0+90].copy()));K[max(0,y-50):y+50,max(0,x-50):x+50]=0
    print('  ',' '.join(f'{n}:{k:.0f}' for n,k in tot),flush=True)
    hoja.sort(key=lambda t:-t[0]);H=hoja[:18]
    if H:
        F=[]
        for s,n,x,y,a,b in H:
            c=np.hstack([cv2.resize(a,(270,270),interpolation=cv2.INTER_NEAREST),cv2.resize(b,(270,270),interpolation=cv2.INTER_NEAREST)]);c=cv2.copyMakeBorder(c,26,4,2,8,cv2.BORDER_CONSTANT,value=(40,40,40));cv2.putText(c,f'{n} x{x} y{y} d{s:.0f}',(6,18),cv2.FONT_HERSHEY_SIMPLEX,.5,(255,255,255),1);F.append(c)
        while len(F)%3:F.append(np.zeros_like(F[0]))
        cv2.imwrite(f'/tmp/niv_{app}.png',np.vstack([np.hstack(F[i:i+3]) for i in range(0,len(F),3)]))

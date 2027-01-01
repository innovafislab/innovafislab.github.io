# recoge2.py malla.json [giro de la mano] [hacia dónde queda la palanca] [ángulo del polarizador]: como recoge.py, para la mano izquierda (la misma malla, vista en un espejo puesto en el plano del disco). De aquí salen t1 y la tabla POLR de pol.js. malla.json lo saca malla.js de la página
import json,sys,numpy as np
D=json.load(open(sys.argv[1]));O=np.array(D['O']).reshape(-1,3);G=np.array(D['G']).reshape(-1,3);tc=np.array(D['tc']).reshape(-1,4);tc=tc/127 if abs(tc).max()>1.01 else tc
fa=tc[:,2];f=.34
def pose(u):
    K=u-1;m=np.clip(K*(1+f)-fa*f,0,1);m=(m*m*(3-2*m))[:,None];return O*(1-m)+G*m
def caja(d,h): # distancia con signo a una caja de medios lados h
    q=np.abs(d)-h;return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)
def anillo(x,r,r0,r1,x0,x1):return caja(np.stack([r-(r0+r1)/2,x-(x0+x1)/2],1),np.array([(r1-r0)/2,(x1-x0)/2]))
def poli(r,x,P): # polígono convexo en (r,x), en sentido antihorario
    P=np.array(P);n=len(P);p=np.stack([r,x],1);d=np.full(len(p),1e9);s=np.full(len(p),-1e9)
    for i in range(n):
        a,b=P[i],P[(i+1)%n];e=b-a;w=p-a;t=np.clip((w@e)/(e@e),0,1)[:,None];d=np.minimum(d,np.linalg.norm(w-t*e,axis=1));nn=np.array([e[1],-e[0]])/np.hypot(*e);s=np.maximum(s,(w@nn))
    return np.where(s<0,-d,d)
def disco(p,pal=True): # distancia con signo al polarizador, en su marco (escala hacia +x, palanca hacia +y)
    x=p[:,0];r=np.hypot(p[:,1],p[:,2]);d=anillo(x,r,.040,.075,-.0045,.0047)
    d=np.minimum(d,anillo(x,r,.0298,.0446,-.0060,.0055));d=np.minimum(d,poli(r,x,[[.0348,.0],[.0452,.0],[.0452,.0062],[.0370,.0124],[.0348,.0124]]))
    if pal:
        q=p-np.array([.0065,.060,0]);d=np.minimum(d,caja(q,np.array([.0013,.016,.014])));q=p-np.array([.0065,.088,0]);d=np.minimum(d,caja(q,np.array([.0013,.013,.0075])))
    q=p-np.array([0,-.0967,0]);a=np.hypot(q[:,0],q[:,2])-.0051;d=np.minimum(d,np.maximum(a,np.abs(q[:,1])-.0225));return d
fi=np.radians(68);g=np.array([0,np.sin(fi),np.cos(fi)])
def Rx(a):c,s=np.cos(a),np.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]])
pul=(G[:,0]>.004)&(G[:,1]<.1)  # los puntos del pulgar, en el agarre
DE=np.radians(float(sys.argv[2]) if len(sys.argv)>2 else 35);TH=np.radians(float(sys.argv[3]) if len(sys.argv)>3 else 123);s=.006;px,pz=.055,.135;ANG=np.radians(float(sys.argv[4]) if len(sys.argv)>4 else 0)
Mx=np.array([-1,1,1.]);up=np.array([0,1.,0])
mano=lambda V:((V+s*g)@Rx(DE).T)*Mx
yl=np.array([np.cos(TH),0,np.sin(TH)]);zl=np.array([-np.sin(TH),0,np.cos(TH)]);xl=-up;R0=np.stack([xl,yl,zl],1);assert abs(np.linalg.det(R0)-1)<1e-9
gg=Rx(DE)@g;w=R0@gg;aj=np.cross(w,up)
def rv(a,t):
    K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
cs=-( R0@np.array([0,-1,0]) )@w;cl=-(R0@np.array([0,np.cos(ANG),-np.sin(ANG)]))@w
yc=lambda t:max(.0124*np.cos(t)+.0370*np.sin(t),.0047*np.cos(t)+.075*np.sin(t),.0051*np.cos(t)+.1192*np.sin(t)*cs,.0078*np.cos(t)+.101*np.sin(t)*cl)+.0004
Vd=np.array(D['disco']).reshape(-1,3);Vk=np.array(D['palanca']).reshape(-1,3)@np.array([[1,0,0],[0,np.cos(ANG),np.sin(ANG)],[0,-np.sin(ANG),np.cos(ANG)]]).T
X=lambda t:(rv(aj,t)@R0,np.array([px,yc(t),pz]))
if __name__=='__main__':
    print('w',w.round(3),'eje',aj.round(3),'cs',cs.round(3),'cl',cl.round(3))
    for t in (0,.05,.1,.15):
        R,p=X(t);A=np.vstack([Vd,Vk]);y=(A@R.T+p)[:,1];print('t',t,'centro a',(p[1]*1000).round(2),'mm; lo más bajo del disco, a',(y.min()*1000).round(2))
    VG,VO=mano(G),mano(O);J=D
    ded=~pul
    e0=np.array([.891,.447,.077]);e=(Rx(DE)@e0)*Mx;print('antebrazo: en la mesa',(R0@e).round(3),' en el banco',e.round(3))
    lo,hi=0,np.radians(30)
    for _ in range(40):
        m=(lo+hi)/2;R,p=X(m);y=(VG@R.T+p)[:,1].min()
        if y>.0012:hi=m
        else:lo=m
    t1=hi;R1,p1=X(t1);print('inclinación final %.2f grados, t1=%.5f'%(np.degrees(t1),t1))
    def dd(P,t,sel):R,p=X(t);return disco((P[sel]-p)@R,pal=ANG==0).min()
    def ss(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
    out=[]
    for k in np.linspace(0,1,21):
        rho=.044*(1-ss(0,.72,k));u=1+ss(.46,1.,k);V=mano(pose(u))@R1.T+p1+w*rho;dy=.0012-V[:,1].min();V[:,1]+=dy;a,b=0,np.radians(30)
        if dd(V,0,ded)>-.0003:t=0
        else:
            for _ in range(30):
                m=(a+b)/2
                if dd(V,m,ded)>-.0003:b=m
                else:a=m
            t=b
        out.append((dy*1000,np.degrees(t)));print('k %.2f fuera %.1f u %.2f sube %.1f inclina %.2f pulgar a %.1f mm'%(k,rho*1000,u,dy*1000,np.degrees(t),dd(V,t,pul)*1000))
    print('['+','.join('[%.1f,%.2f]'%q for q in out)+']')

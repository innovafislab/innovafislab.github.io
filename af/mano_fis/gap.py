# por dónde se abre la pinza: la línea del pulgar a los otros dedos, y hacia dónde tiene que irse la mano para que lo que sujeta (y el hilo o la varilla) salga entre las puntas
import bpy,pickle,numpy as np
from expo import *
O=pickle.load(open('posturas.pkl','rb'))
for k,fs in(('pendulo',(1,2,3)),('pesas',(1,2,3)),('tubo',(1,2,3))):
    ce=O[k]['ce'];B=marcoN(ce['e'],ce['Ee']);Gk=M.fk(ce['p']);X={}
    for f in fs:
        y=post.yema(f,.62,10 if k=='pendulo' and f==1 else 0);x=(piel(Gk,y['p'][None],y['w'][None])[0]-ce['c'])@B;X[f]=x
    f_=(ce['Ee']@B);ang=lambda v:round(float(np.degrees(np.arctan2(v[2],v[1]))));print(k,'contactos: ángulo alrededor de la vertical desde el antebrazo',{f:(ang(x),round(float(x[0]*1000),1)) for f,x in X.items()})
    pc=(X[2]+X[3])/2-X[1];q=np.array([0,-pc[2],pc[1]]);q/=np.linalg.norm(q);mc=((piel(Gk,np.array(M.H[2][0])[None],np.eye(17)[None,0])[0]+M.H[1][1])/2-ce['c'])@B;q=q if q@mc>0 else -q;print('   línea pulgar-dedos',ang(pc),'· la mano se va hacia',ang(q),'(0, por el antebrazo) · altura del antebrazo',round(float(f_[0]),2))

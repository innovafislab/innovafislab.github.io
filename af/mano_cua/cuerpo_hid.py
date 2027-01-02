# cuerpo2.py datos.json [cada]: las dos manos del cambio de tubo: pronación respecto al hombro de quien está de pie delante de la mesa, muñeca, codo y lo deprisa que van
import json,sys,numpy as np
R=json.load(open(sys.argv[1]));n_=lambda v:v/np.linalg.norm(v);ca=int(sys.argv[2]) if len(sys.argv)>2 else 0;dt=R['L'][1]['t'];HO=[np.array([.38,.50,.72]),np.array([-.06,.50,.72])]
for h,nom in((0,'derecha'),(1,'izquierda')):
    o=[];P=None
    for r in R['L']:
        x=r['h'][h]
        if not x:P=None;continue
        M0=np.array(x['M']).reshape(4,4).T;M=M0[:3,:3];e=n_(np.array(x['ez']));mu=np.array(x['mu']);J=np.array(x['j'])@M.T+M0[:3,3];iz=np.linalg.det(M)<0;ra=J[4]-J[16];codo=mu+.26*e
        def pr(u):
            u=u-e*(e@u);q=ra-e*(e@ra);a=np.degrees(np.arctan2(np.cross(u,q)@e,u@q));return -a if iz else a
        # el hombro se mueve un poco con la mano: se pone a .30 m del codo, hacia el de la persona
        a=pr(np.array([0,1.,0]));b=pr(n_(HO[h]-codo));fl=np.degrees(np.arccos(np.clip(n_(J[8]-mu)@-e,-1,1)));v=0 if P is None else np.linalg.norm(mu-P[0])/dt;g=0 if P is None else ((a-P[1]+180)%360-180)/dt
        o.append((r['t'],a,b,np.degrees(x['be'][3]),fl,v,g,np.linalg.norm(HO[h]-codo)));P=(mu,a)
        if ca and len(o)%ca==1:print('%.2f %s f %.2f | pronación %4.0f° (con el hombro %4.0f°) | muñeca %2.0f° de más, %2.0f° en total | antebrazo %s | muñeca en %s | %.2f m/s %4.0f°/s'%(r['t'],x['st'],x['f'],a,b,np.degrees(x['be'][3]),fl,e.round(2),mu.round(2),v,g))
    o=np.array(o);print('== %s: pronación de %.0f a %.0f (con el hombro, de %.0f a %.0f) | muñeca hasta %.0f° | lo más deprisa %.2f m/s, %.0f°/s'%(nom,o[:,1].min(),o[:,1].max(),o[:,2].min(),o[:,2].max(),o[:,4].max(),o[:,5].max(),np.abs(o[:,6]).max()))

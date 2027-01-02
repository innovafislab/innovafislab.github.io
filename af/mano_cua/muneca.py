# muneca.py datos.json t1,t2…: cuánto se dobla la muñeca hacia atrás (+) o hacia delante (−), y de lado (+, hacia el meñique)
import json,sys,numpy as np
R=json.load(open(sys.argv[1]));n_=lambda v:v/np.linalg.norm(v);M_=[]
def med(x):
    M0=np.array(x['M']).reshape(4,4).T;M=M0[:3,:3];e=n_(np.array(x['ez']));mu=np.array(x['mu']);J=np.array(x['j'])@M.T+M0[:3,3];iz=np.linalg.det(M)<0
    d=n_(J[8]-mu);r=J[4]-J[16];r=n_(r-d*(d@r));n=np.cross(r,d);n=-n if iz else n # n: el dorso
    a=-e;x_,y_,z_=a@d,a@n,a@r # el antebrazo, hacia la mano, en el marco de la mano
    return np.degrees(np.arctan2(-y_,x_)),np.degrees(np.arcsin(np.clip(z_,-1,1))),np.degrees(np.arccos(np.clip(a@d,-1,1)))
for h,nom in((0,'der'),(1,'izq')):
    A=[(r['t'],r['h'][h]['st'],*med(r['h'][h])) for r in R['L'] if r['h'][h]];
    for st in sorted(set(a[1] for a in A)):
        q=np.array([a[2:] for a in A if a[1]==st]);print(nom,st,'hacia atrás de %.0f a %.0f | de lado de %.0f a %.0f | en total hasta %.0f'%(q[:,0].min(),q[:,0].max(),q[:,1].min(),q[:,1].max(),q[:,2].max()))

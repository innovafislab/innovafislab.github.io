# Mano derecha (malla base de MakeHuman, CC0) en la postura de pulsar una cuerda con el índice. Escribe la jaula en dos posturas, en metros: el origen, donde la yema toca la cuerda (eje x); el dedo apunta hacia −z y hacia abajo
import json,numpy as np,sys
j=json.load(open('mh.json'));m0=json.load(open('/tmp/mhp/d/package/public/data/models/human_full_size.json'))['metadata']['joint_pos_idxs']
V=np.array(j['V']);SI=np.array(j['SI']);SW=np.array(j['SW'],float);nom=j['nom'];par=j['par']
hd=lambda b:V[m0[b+'____head']].mean(0);tl=lambda b:V[m0[b+'____tail']].mean(0)
F={k:[hd(f'finger{k}-{i}.R') for i in(1,2,3)]+[tl(f'finger{k}-3.R')] for k in range(1,6)};W=hd('wrist.R');W2=tl('wrist.R')
u=lambda v:v/np.linalg.norm(v)
N=u(np.cross(F[2][0]-W,F[5][0]-W)) # normal de la palma; el signo se mira con las uñas
def rot(a,t):
    a=u(a);t=np.radians(t);K=np.array([[0,-a[2],a[1]],[a[2],0,-a[0]],[-a[1],a[0],0]]);return np.eye(3)+np.sin(t)*K+(1-np.cos(t))*K@K
if __name__=='__main__':
    print('wrist',W,W2);[print(k,np.round(np.array(F[k]),3).tolist()) for k in F];print('N',N)
def T(R,p): # giro R alrededor de p
    M=np.eye(4);M[:3,:3]=R;M[:3,3]=p-R@p;return M
ap=lambda M,p:(M[:3,:3]@np.asarray(p).T).T+M[:3,3]
def posa(A,extra={}): # A[k]=(a1,a2,a3): lo que se dobla cada articulación (grados); extra[k]=(abrir, girar) en la primera
    X={};J={}
    for k in F:
        p=[q.copy() for q in F[k]];M=np.eye(4);J[k]=[]
        for i in range(3):
            d=F[k][i+1]-F[k][i];ax=np.cross(d,N if k>1 else NP);R=rot(ax,A.get(k,(0,0,0))[i])
            if i==0 and k in extra: R=rot(N,extra[k][0])@rot(d,extra[k][1])@R
            M=M@T(R,F[k][i]);X[(k,i+1)]=M;J[k].append(ap(M,F[k][i]))
        J[k].append(ap(M,F[k][3]))
    import re
    tr=[np.eye(4)]*len(nom);tr=[X[(int(q.group(1)),int(q.group(2)))] if (q:=re.match(r'finger(\d)-(\d)\.R',n)) else np.eye(4) for n in nom]
    TR=np.array(tr);P=np.einsum('vaij,vj->vai',TR[SI][:,:,:3,:3],V)+TR[SI][:,:,:3,3];s=SW.sum(1,keepdims=True);w=SW/np.where(s>0,s,1);return (P*w[:,:,None]).sum(1),J,X[(2,3)][:3,:3]@(-N)
NP=u(np.cross(F[1][1]-F[1][0],np.array([0,0,1.]))+N*1.4) # hacia dónde se dobla el pulgar
def marco(J): # del dedo índice, ya en su postura: dirección de la última falange y su lado de la uña
    d=u(J[2][3]-J[2][2]);a=u(np.cross(J[2][3]-J[2][2],-N));n=u(np.cross(a,d));return d,n

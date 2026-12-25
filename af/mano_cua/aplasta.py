# aplasta.py: las yemas se aplastan contra el disco en la postura G; deja las tres mallas (puntos de la malla de partida, en metros, en el marco del polarizador)
from posturas import *
from atlas import M1,M2,F1,F2
M=(M2@M1).tocsr();MT=M.T.tocsr();ws=np.asarray(MT.sum(1)).ravel()
def aplasta(V,it=60,hol=-.00012):
    V=V.copy();V0=V.copy()
    for k in range(it):
        X=M@V;d=sdf(X);mal=d<hol
        if not mal.any():break
        g=grad(sdf,X[mal]);D=np.zeros_like(X);D[mal]=(hol-d[mal])[:,None]*g
        # lo que hay que mover arriba se reparte abajo
        c=MT@D;w=MT@(mal*1.);V+=np.where(w[:,None]>.02,c/np.maximum(w,.25)[:,None],0)*.9
    X=M@V;print('aplasta: queda metido %.2f mm; lo más movido %.2f mm'%(sdf(X).min()*1000,np.linalg.norm(V-V0,axis=1).max()*1000));return V
VG=aplasta(puesta('G'));VO=puesta('O');VR=puesta('R');X=M@VO;print('O contra el disco: holgura %.1f mm'%(sdf(X).min()*1000))
np.savez('cajas.npz',G=VG,O=VO,R=VR,**{'A'+k:antebrazo(k)[0] for k in 'GOR'},**{'t'+k:antebrazo(k)[1] for k in 'GOR'})

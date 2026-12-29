# anat.py : ¿puede un brazo derecho poner así la mano? Giro del antebrazo (0, el pulgar hacia el hombro; + palma hacia abajo, pronación; −, palma hacia arriba, supinación). Lo normal, de −85 a 85; con el hombro ayuda algo más
from coge import *
def giro(R,o,e,SH):
    d=-u(e);el=np.asarray(o,float)+260*u(e);s=np.asarray(SH,float)-el;L=np.linalg.norm(s);n=u(s-(s@d)*d);r=-R[:,0];r=u(r-(r@d)*d);dor=R[:,2]
    a=np.degrees(np.arctan2(np.cross(n,r)@d,n@r));return round(float(a)),round(float(L)),round(float(np.degrees(np.arccos(np.clip(u(s)@d,-1,1)))))
if __name__=='__main__':
    SH={'centro':(120,520,620),'izq':(-200,520,620),'der':(300,520,560)}
    # referencia: el agarre de la base del mechero, que ya está dado por bueno
    A=pickle.load(open('agarres.pkl','rb')) if 'pickle' in globals() else __import__('pickle').load(open('agarres.pkl','rb'))
    import pickle
    q=A['bas']['c'];print('base mechero (hueco)',{k:giro(q['R'],q['o']+[98,17,147],q['e'],v) for k,v in SH.items()})
    q=A['chi']['c'];print('chimenea',{k:giro(q['R'],q['o']+[216,0,147],q['e'],v) for k,v in SH.items()})
    V=pickle.load(open('vol.pkl','rb'))[0];print('volante, índice',{k:giro(V['R'],V['o']+[-46,110,181.5],V['e'],v) for k,v in SH.items()})
    T=pickle.load(open('tor7.pkl','rb'))
    for r in T[::2]:
        for g in r:print('tuerca',g['fi'],g['al'],{k:giro(g['R'],g['o']+[-46,110,201.5],g['e'],v) for k,v in SH.items()})
    R=pickle.load(open('can2.pkl','rb'))
    for i in(8,9,12,13):
        for g in R[i][::2]:print('canto',i,g['th'],{k:giro(g['R'],g['o']+[-46,110,181.5],g['e'],v) for k,v in SH.items()})
    g,a=pickle.load(open('pul3.pkl','rb'));Rm=RO.from_euler('y',.36).as_matrix();print('pulsador',{k:giro(Rm@g['R'],Rm@g['o']+[-312,0,-55],[.5,.52,.69],v) for k,v in SH.items()})

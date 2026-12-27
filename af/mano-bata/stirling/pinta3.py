# escribe ver3.pkl con la mano en una postura (R, o, x, mu) y su antebrazo, y la dibuja
from agarra import *
import pickle,subprocess
QA=z['Q'];UVA=z['UV']
def brazo(o,e,r=48.,L=430.,n=24):
    a=u(np.cross(e,[0,1,0.3]));b=np.cross(e,a);V=[];F=[]
    for i,s in enumerate(np.linspace(28,L,30)):
        for k in range(n):t=2*np.pi*k/n;V.append(o+s*e+(r+s*.03)*(np.cos(t)*a+np.sin(t)*b))
    for i in range(29):
        for k in range(n):F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    return np.array(V),F
def escribe(q,c,**kw):
    T=fk(arma(q['x']),q['mu']);V=piel(T,PA,WA)@q['R'].T+q['o'];e=q['R']@RMU(q['mu'])@e0;A,F=brazo(q['o'],e);pickle.dump(dict(M=[(V,QA,'piel',UVA,True),(A,F,(.7,.7,.7),None,True)],c=tuple(c),**kw),open('/tmp/res/ver3.pkl','wb'))
def dibuja(q,c,sal,vis='cer,izq,der,arr',an=420,mu=10,**kw):
    escribe(q,c,**kw);subprocess.run(['/home/claude/w/bl/v/bin/python',S_+'ver3.py',sal,vis,str(an),str(mu)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    from PIL import Image
    I=[Image.open(sal.replace('.png','_%s.png'%v)).convert('RGB') for v in vis.split(',')];w,h=I[0].size;W=Image.new('RGB',(w*2,h*((len(I)+1)//2)));[W.paste(a,(i%2*w,i//2*h)) for i,a in enumerate(I)];W.save(sal)
if __name__=='__main__':
    import sys
    b=pickle.load(open(S_+sys.argv[1]+'.pkl','rb'));k=int(sys.argv[2]);dibuja(b[k][3],(43,76,195),'/tmp/res/pz3.png',sin=('GFR',))

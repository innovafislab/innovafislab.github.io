# plac.py mov.json [t0 t1] [x,y,z del motor en la escena] : la mano y la manga con la placa y el tubo del motor (formas sencillas), en los ejes de GBQ en su hueco
from choque import *;import sdf
F=json.load(open(sys.argv[1]));t0,t1=float(sys.argv[2]),float(sys.argv[3]);H=np.array(list(map(float,sys.argv[4].split(',')))) if len(sys.argv)>4 else np.array([98.,17.,147.])
for j in range(int(t0*60),min(len(F),int(t1*60)),3):
    x,qo,b,c,gp,gq,ru,tv=F[j]
    if x is None:continue
    X=np.zeros(24);X[:23]=x;q=RO.from_quat(qo[:4]).as_matrix();o=np.array(qo[4:])*1000;V=piel(X)@q.T+o;e,Rb=brazo(X,q);S=S0.reshape(-1,3)@Rb.T+o
    r=[]
    for n,Z in(('mano',V),('manga',S)):
        P=Z-H;d=np.minimum(sdf.placa(P),sdf.tubo(P));i=d.argmin();r+=[n,round(float(d[i]),1),Z[i].round().astype(int).tolist()]
    print(round(j/60,2),np.round(np.array(b)*1000,1).tolist(),*r)

# glifos.py: las cifras grabadas de marcas3.py, como curvas de Bézier, para dibujarlas en la página con trazos. Escribe la lista GL de calibre3.js: letra: [ancho, [trazo, …]]; cada trazo, una lista de números: x, y y, después, grupos de 2 (recta) o de 6 (curva) puestos como [2, x, y] o [6, …]
import sys,math,json;sys.path.insert(0,'/home/claude/w/taller/vin/rec/bl')
from marcas3 import G
def arco(cx,cy,rx,ry,a,b):
    n=max(1,math.ceil(abs(b-a)/90-1e-6));o=[];d=math.radians((b-a)/n);k=4/3*math.tan(d/4)
    for i in range(n):
        t0=math.radians(a)+d*i;t1=t0+d;P=lambda t:(math.cos(t),math.sin(t));p,q=P(t0),P(t1);o.append([cx+rx*(p[0]-k*p[1]),cy+ry*(p[1]+k*p[0]),cx+rx*(q[0]+k*q[1]),cy+ry*(q[1]-k*q[0]),cx+rx*q[0],cy+ry*q[1]])
    p=(math.cos(math.radians(a)),math.sin(math.radians(a)));return [cx+rx*p[0],cy+ry*p[1]],o
R=lambda L:[round(v,3)+0. for v in L];S={}
for q,(w,T) in G.items():
    L=[]
    for tr in T:
        o=[];ini=None
        for p in tr:
            if p[0]=='a':
                a,c=arco(*p[1:])
                if ini is None:ini=R(a)
                else:o.append(R(a))
                o+=[R(x) for x in c]
            elif p[0]=='c':o.append(R([v for g in p[1:] for v in g]))
            elif ini is None:ini=R(p)
            else:o.append(R(p))
        L.append([ini]+o)
    S[q]=[w,L]
print(json.dumps(S,ensure_ascii=False,separators=(',',':')))

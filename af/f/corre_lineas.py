# corre_lineas.py <app> <n> [desde]: suma n a los números de línea de a.js en las listas de contactos admitidos y de piezas sujetas de <app>.json (cuando se añaden o quitan líneas); desde: solo a partir de esa línea. Entiende a14, a(14|63) y a7[5-9]
import sys,re,json
a,n,d=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]) if len(sys.argv)>3 else 0
v=lambda x:str(int(x)+n) if int(x)>=d else str(x)
def clase(m):
    c=m[2];L=[]
    for q in re.findall(r'\d-\d|\d',c): L+=range(int(q[0]),int(q[-1])+1)
    return 'a('+'|'.join(v(m[1]+str(k)) for k in L)+')'
P=re.compile(r'\ba(\d+)\[([\d-]+)\]|\ba\((\d+(?:\|\d+)*)\)|\ba(\d+)\b(?!\\d)')
def f(s): return P.sub(lambda m:clase(m) if m[2] else 'a('+'|'.join(map(v,m[3].split('|')))+')' if m[3] else 'a'+v(m[4]),s)
p=a+'.json';j=json.load(open(p));j['ok']=[[f(x),f(y),*r] for x,y,*r in j['ok']];
if 'sujeto' in j: j['sujeto']=[[f(x),*r] for x,*r in j['sujeto']]
open(p,'w').write(json.dumps(j,ensure_ascii=False))

# corre_lineas.py <app> <n> [desde]: suma n a los números de línea de a.js en las listas de contactos admitidos y de piezas sujetas de <app>.json (cuando se añaden o quitan líneas); desde: solo a partir de esa línea. Entiende a14, a(14|63), a7[5-9] y a(6[5-9]|7[0-4])
import sys,re,json
a,n,d=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]) if len(sys.argv)>3 else 0
v=lambda x:int(x)+n if int(x)>=d else int(x)
def abre(t): # 7[5-9] -> 75…79
    m=re.fullmatch(r'(\d*)\[([\d-]+)\]',t)
    if not m: return [int(t)]
    return [int(m[1]+str(k)) for q in re.findall(r'\d-\d|\d',m[2]) for k in range(int(q[0]),int(q[-1])+1)]
def pon(L): L=[v(x) for x in L]; return 'a'+(str(L[0]) if len(L)==1 else '('+'|'.join(map(str,L))+')')
T=r'\d*(?:\[[\d-]+\]|\d)'
P=re.compile(r'(?<=@)a(?:\((%s(?:\|%s)*)\)|(\d*\[[\d-]+\]|\d+)(?![(\\\d]))'%(T,T))
for q in json.load(open(a+'.json'))['ok']+json.load(open(a+'.json')).get('sujeto',[]):
    for x in q[:-1]:
        if re.search(r'@a(\d+\(|\([^)]*\\d|\d+\\d)',x): print('a mano:',x)
g=lambda s:re.sub(r'(?<=@)\((a\d+(?:\|a\d+)*)\)',lambda m:'('+'|'.join('a%d'%v(t[1:]) for t in m[1].split('|'))+')',s) # también @(a136|a138)
f=lambda s:g(P.sub(lambda m:pon([k for t in (m[1] or m[2]).split('|') for k in abre(t)]),s))
p=a+'.json';j=json.load(open(p));j['ok']=[[f(x),f(y),*r] for x,y,*r in j['ok']]
if 'sujeto' in j: j['sujeto']=[[f(x),*r] for x,*r in j['sujeto']]
open(p,'w').write(json.dumps(j,ensure_ascii=False))

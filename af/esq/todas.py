# python3 af/esq/todas.py web salida [página…]: para un cambio común a todos los dibujos de las guías. Escribe en «salida» las páginas de paginas.json con «El experimento» (texto y dibujo, en los dos idiomas) tal como sale ahora de las fuentes; lo demás de cada página no se toca.
# Lo que mueve los dibujos (cua_dib.js, dib.js…) tampoco: si cambia, se sustituye aparte la línea que sea, o se pone práctica por práctica con pon.py. Avisa si el texto publicado no es el de las fuentes: entonces hay que mirar por qué antes de publicar.
import sys,os,re,json,importlib
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H);W,O=[os.path.abspath(q) for q in sys.argv[1:3]];os.makedirs(O,exist_ok=True);os.chdir(H+'/..');import esq
R=json.load(open(H+'/paginas.json',encoding='utf8'));B={}
def blo(m):
    if m not in B:
        M=importlib.import_module(m);v=[]
        for en in (0,1):
            b=esq.bloque(M,en)
            for n,fn in M.DIB.items():b=b.replace('//@@FILE esq%s%s.html\n'%('_'+n if n else '','_en' if en else ''),fn(en))
            assert '@@FILE' not in b;v.append(b)
        B[m]=v
    return B[m]
qui=lambda s:re.sub(r'\s+',' ',re.sub(r'<svg[\s\S]*?</svg>|<div class="fra"[\s\S]*?</div>|<figcaption[\s\S]*?</figcaption>','',s)).strip() # el texto, sin dibujo ni frases
n=0
for b in (sys.argv[3:] or R):
    s=open(W+'/'+b,encoding='utf8').read();p=[(x.start(),x.end()) for x in re.finditer(re.escape(esq.INI)+r'.*?'+re.escape(esq.FIN)+'\n?',s,flags=re.S)];assert len(p)==2,(b,len(p));v=blo(R[b])
    for k in (0,1):
        if qui(s[p[k][0]:p[k][1]])!=qui(v[k]):print('OJO, el texto publicado es otro:',b,('es','en')[k])
    open(O+'/'+b,'w',encoding='utf8').write(s[:p[0][0]]+v[0]+s[p[0][1]:p[1][0]]+v[1]+s[p[1][1]:]);n+=1
print(n,'páginas')

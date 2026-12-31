# dib_ligeras.py web [página…]: por cada guía, dos páginas ligeras en la carpeta de la web, _l-página (español) y _m-página (inglés), solo con «El experimento», sus estilos, sus letras de verdad y lo que mueve los dibujos.
# Con el dibujo de las fuentes (af/esq), aunque aún no esté publicado. Se ven en segundos, sin cargar el montaje: las usan dib_cruza.js y dib_casos.js, con un servidor en la carpeta de la web (python3 -m http.server 8790). No se suben: bórralas o ponlas en .git/info/exclude (_*.html)
import sys,re,os,json
A=os.path.dirname(os.path.abspath(__file__))+'/../';sys.path.insert(0,A+'esq');import esq,pon
W=sys.argv[1].rstrip('/')+'/';PG=json.load(open(A+'esq/paginas.json'));L=sys.argv[2:] or list(PG)
h0=re.search(r"    h='<!doctype.*",open(A+'t/dibujos.py',encoding='utf8').read())[0].strip()
for b in L:
    s=pon.pon(PG[b],open(W+b,encoding='utf8').read())
    css=''.join(re.findall(r'<style[^>]*>[\s\S]*?</style>',s[:s.find('<script type="module"') if '<script type="module"' in s else 400000]))
    B=[];i=0
    while (i:=s.find(esq.INI,i))>=0:
        j=s.find(esq.FIN,i)+len(esq.FIN);B.append(s[i:j]);i=j
    J=re.findall(r'/\*dib-ini\*/([\s\S]*?)/\*dib-fin\*/',s);js='\n'.join(J).replace('const DIBV=[];','const DIBV=[];window.__ev=c=>eval(c);')
    g={'B':B,'css':css,'js':js,'re':re,'k':re.search(r'<link[^>]*katex[^>]*>',s)};exec(h0,g);h=g['h']
    open(W+'_l-'+b,'w',encoding='utf8').write(h);open(W+'_m-'+b,'w',encoding='utf8').write(h.replace('<html lang="es">','<html lang="en">').replace(B[0],B[1],1))
print(len(L))

# Las imágenes de los bloques en la portada, por juegos, para poder ir y volver de uno a otro.
#   python3 bloques.py ver                     qué imagen lleva ahora cada bloque
#   python3 bloques.py guarda <juego>          guarda las de ahora en <juego>.json (el trozo de cada tarjeta) y <juego>/ (copia de sus archivos)
#   python3 bloques.py pone <juego> [bloque…]  las pone en index.html: todas, o solo las de los bloques que se digan (fisica, termo, faioi…)
# En index.html solo cambia el <div class="fig shot">…</div> de cada tarjeta; el orden, los textos y lo demás se quedan como estén.
import json,os,re,shutil,sys
W=os.environ.get('WEB','/home/claude/innovafislab.github.io')+'/';H=os.path.dirname(os.path.abspath(__file__))+'/';P=W+'index.html'
def trozos(s):
    o={}
    for m in re.finditer(r'<a class="lab"[^>]*data-lab="([a-z]+)"',s):
        f=s.index('</a>',m.end());a=s.index('<div class="fig shot"',m.end(),f);b=s.index('</span></div>',a,f)+13
        assert s[a:b].count('<div')==1,m.group(1);o[m.group(1)]=(a,b)
    return o
def imgs(t):return list(dict.fromkeys(re.findall(r'src="([^"]+)"',t)))
def main(q,j=None,*L):
    s=open(P,encoding='utf8').read();T=trozos(s)
    if q=='ver':
        for k,(a,b) in T.items():print(f'{k:18}',' '.join(imgs(s[a:b])),'· con fórmula' if 'eqv' in s[a:b] else '· sin fórmula')
    elif q=='guarda':
        assert not os.path.exists(H+j+'.json'),j+' ya está guardado';D={k:s[a:b] for k,(a,b) in T.items()};os.makedirs(H+j,exist_ok=True)
        for t in D.values():
            for i in imgs(t):shutil.copy2(W+i,H+j+'/'+os.path.basename(i))
        json.dump(D,open(H+j+'.json','w',encoding='utf8'),ensure_ascii=False,indent=1);print('guardado',j,len(D),'bloques,',len(os.listdir(H+j)),'imágenes')
    elif q=='pone':
        D=json.load(open(H+j+'.json',encoding='utf8'));L=L or [k for k in D if k in T];assert all(k in D and k in T for k in L),L
        for t in (D[k] for k in L):
            for i in imgs(t):
                if not os.path.exists(W+i):shutil.copy2(H+j+'/'+os.path.basename(i),W+i);print('  recuperada',i)
        for k in sorted(L,key=lambda k:-T[k][0]):a,b=T[k];s=s[:a]+D[k]+s[b:]
        open(P,'w',encoding='utf8').write(s);print('puestas las de',j+':',', '.join(L))
main(*sys.argv[1:])

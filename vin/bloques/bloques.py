# Las imágenes de los bloques en la portada, por juegos, para poder ir y volver de uno a otro.
#   python3 bloques.py ver                     qué imagen lleva ahora cada bloque
#   python3 bloques.py guarda <juego>          guarda las de ahora: <juego>.json (el trozo de cada tarjeta) y <juego>/ (copia de sus archivos)
#   python3 bloques.py pone <juego> [bloque…]  las pone en index.html; sin decir bloques, solo los que cambian de un juego a otro. Recupera las bloque-* tal como se guardaron; las que comparte con la tarjeta de una práctica se quedan como estén
#   python3 bloques.py foto <bloque>[-n] <foto> [k g [c s]]  esa foto (960×600), sin fórmula, en img/vinetas/bloque-<bloque>[-n].webp y en su tarjeta (n, el número de la propuesta: con otro nombre, el navegador no enseña la que tenía guardada). k: lo que baja la luz hacia las esquinas, como en un objetivo (para que una pared blanca no se confunda con la tarjeta); g: gamma; c: contraste (0, el de la foto); s: saturación (1, la de la foto)
#   python3 bloques.py practica <bloque> <viñeta>  la misma imagen que la tarjeta de una práctica (img/vinetas/<viñeta>.webp y -dk), sin su fórmula: si esa viñeta cambia, la del bloque cambia con ella
#   python3 bloques.py limpia <bloque…>        la misma imagen, sin la fórmula
# En index.html solo cambia el <div class="fig shot">…</div> de cada tarjeta; el orden, los textos y lo demás se quedan como estén.
import filecmp,glob,json,os,re,shutil,sys
W=os.environ.get('WEB','/home/claude/innovafislab.github.io')+'/';H=os.path.dirname(os.path.abspath(__file__))+'/';P=W+'index.html'
A=' alt="" width="960" height="600" loading="lazy" decoding="async">'
def tarjeta(c,o):return f'<div class="fig shot" aria-hidden="true"><span class="sh"><img class="lt" src="{c}"{A}<img class="dk" src="{o}"{A}</span></div>'
def trozos(s):
    o={}
    for m in re.finditer(r'<a class="lab"[^>]*data-lab="([a-z]+)"',s):
        f=s.index('</a>',m.end());a=s.index('<div class="fig shot"',m.end(),f);b=s.index('</span></div>',a,f)+13
        assert s[a:b].count('<div')==1,m.group(1);o[m.group(1)]=(a,b)
    return o
def imgs(t):return list(dict.fromkeys(re.findall(r'src="([^"]+)"',t)))
def cambia(s,D):
    T=trozos(s);assert all(k in T for k in D),(list(D),list(T))
    for k in sorted(D,key=lambda k:-T[k][0]):a,b=T[k];s=s[:a]+D[k]+s[b:]
    open(P,'w',encoding='utf8').write(s)
lee=lambda j:json.load(open(H+j+'.json',encoding='utf8'))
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
        D=lee(j);O=[lee(os.path.basename(f)[:-5]) for f in glob.glob(H+'*.json') if os.path.basename(f)!=j+'.json' and not os.path.basename(f).startswith('tomas')]
        L=[k for k in (L or [k for k in D if any(k in o and o[k]!=D[k] for o in O)] or D) if k in T]
        for t in (D[k] for k in L):
            for i in imgs(t):
                f=H+j+'/'+os.path.basename(i)
                if os.path.exists(f) and (not os.path.exists(W+i) or 'bloque-' in i and not filecmp.cmp(f,W+i,False)):shutil.copy2(f,W+i);print('  recuperada',i)
        cambia(s,{k:D[k] for k in L});print('puestas las de',j+':',', '.join(L))
    elif q=='foto':
        import numpy as np
        from PIL import Image,ImageFilter
        im=Image.open(L[0]).convert('RGB');im=im if im.size==(960,600) else im.resize((960,600),Image.LANCZOS);S='img/vinetas/bloque-'+j+'.webp';j=j.split('-')[0]
        if L[1:]:
            k,g,c,sa=map(float,(list(L[1:])+['0','1'][max(0,len(L)-3):])[:4]);I=np.asarray(im).astype(np.float32)/255;h,w=I.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32);t=np.clip((np.hypot((x/w-.5)*1.7,(y/h-.52)*1.7)/1.2-.3)/.7,0,1)
            v=np.clip((I**2.2*(1-k*t*t*(3-2*t))[...,None])**(g/2.2),0,1);v=v+(v*v*(3-2*v)-v)*c;m=(v@np.array([.2126,.7152,.0722],np.float32))[...,None];v=m+(v-m)*sa;im=Image.fromarray(np.clip(np.rint(v*255+np.random.default_rng(1).uniform(-.5,.5,v.shape)),0,255).astype(np.uint8))
        im.filter(ImageFilter.UnsharpMask(.8,45,1)).save(W+S,'WEBP',quality=88,method=6)
        cambia(s,{j:tarjeta(S,S)});print(S,os.path.getsize(W+S)//1024,'KB')
    elif q=='practica':
        c,o=(f'img/vinetas/{L[0]}{x}.webp' for x in ('','-dk'));assert os.path.exists(W+c) and os.path.exists(W+o),L[0];cambia(s,{j:tarjeta(c,o)});print(j,'con la viñeta de la práctica,',c)
    elif q=='limpia':
        cambia(s,{k:re.sub(r'<svg.*?</svg>','',s[slice(*T[k])],flags=re.S) for k in (j,)+L});print('sin fórmula:',j,*L)
main(*sys.argv[1:])

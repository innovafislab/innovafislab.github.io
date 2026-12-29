# Lo común a los dibujos que se mueven, en todos los bloques (los mueve dib.js, en la carpeta de la práctica, con DIBG, de common/cua_dib.js). from mov import *
# Los hizo el chat de Cuántica el 28 dic 2026, por encargo del profesor: «repasa todas, sobre todo la intro después de objetivo, que suele ser lo más flojo», «todas las de todos los bloques». El dibujo enseña lo que pasa y por qué, por casos, con una frase corta en cada uno; quieto, sin el .js, tiene que entenderse igual
from esq import *
VI='#7d6fb3'
# las frases, una por caso, una encima de otra, para que el alto no cambie nunca; k, la que se ve quieta
FRE='margin:6px 2px 2px;font-size:.95em;line-height:1.38;text-align:center'
# el estilo nuevo, a prueba en Steiner: azul pizarra, algo más pequeña. El profesor, 29 dic 2026: «para que se vea visualmente que es un caption, no forma parte del texto de explicación». Si le gusta, en todas (FRE=FRN)
FRN='margin:8px 10px 4px;font-size:.88em;line-height:1.42;text-align:center;font-weight:500;color:#4f6f95;color:color-mix(in srgb,currentColor 40%,#5583c4)'
def FRA(q,k=0,e=None):return '<div class="fra" style="display:grid;%s">'%(e or FRE)+''.join('<span style="grid-area:1/1;visibility:%s">%s</span>'%('visible' if i==k else 'hidden',s) for i,s in enumerate(q))+'</div>'
# un grupo y un trazo con su clase, para que el .js los encuentre; ex, otros atributos. No usar p1, p2… ni pp: en las páginas son las clases de las partes
def GC(k,q,ex=''):return '<g class="%s"%s>%s</g>'%(k,(' '+ex if ex else ''),q)
def PA(k,d='',c=None,w=1.7,ds=None,ex='',fi='none'):return '<path class="%s" d="%s"%s%s/>'%(k,d,st(c,w,fi,ds),(' '+ex if ex else ''))
TR=lambda x,y,g=None:'transform="translate(%s %s)%s"'%(f(x),f(y),' rotate(%s)'%f(g) if g else '')
NV='style="visibility:hidden"' # lo que quieto no se ve
# flecha y cota en un solo trazo con su clase (las mueven DFL y DCO)
def pun(x,y,a,s):return 'M%s %sL%s %sL%s %sZ'%tuple(f(v) for v in (x,y,x-s*math.cos(a+.42),y-s*math.sin(a+.42),x-s*math.cos(a-.42),y-s*math.sin(a-.42)))
def FL(k,x1,y1,x2,y2,c=None,w=2,s=8,ex=''):
    a=math.atan2(y2-y1,x2-x1);q=s*.8;return '<path class="%s" d="M%s %sL%s %s%s" fill="%s" stroke="%s" stroke-width="%s"%s/>'%(k,f(x1),f(y1),f(x2-q*math.cos(a)),f(y2-q*math.sin(a)),pun(x2,y2,a,s),c or 'currentColor',c or 'currentColor',f(w),(' '+ex if ex else ''))
def CO(k,x1,y1,x2,y2,c=NA,w=1.5,s=7,ex=''):
    a=math.atan2(y2-y1,x2-x1);q=s*.7;return '<path class="%s" d="M%s %sL%s %s%s%s" fill="%s" stroke="%s" stroke-width="%s"%s/>'%(k,f(x1+q*math.cos(a)),f(y1+q*math.sin(a)),f(x2-q*math.cos(a)),f(y2-q*math.sin(a)),pun(x1,y1,a+math.pi,s),pun(x2,y2,a,s),c,c,f(w),(' '+ex if ex else ''))
# un trozo, de i a j, de una onda de n periodos y amplitud a entre dos puntos, que sale con la fase h (en vueltas). Lo mismo que DONDA
def ON(x1,y1,x2,y2,n,a,h=0,i=0,j=1):
    l=math.hypot(x2-x1,y2-y1);u,v=(x2-x1)/l,(y2-y1)/l;N=max(2,math.ceil(n*(j-i)*14));p=[]
    for m in range(N+1):
        w=i+(j-i)*m/N;s=w*l;z=a*min(1,s/5,(l-s)/5+.001)*math.sin(2*math.pi*(n*w-h));p.append('%s %s'%(f(x1+u*s-v*z),f(y1+v*s+u*z)))
    return 'M'+'L'.join(p)
# un muelle (el camino, como DMU) y una curva y=q(x) (como DCU)
def MU(x1,y1,x2,y2,n=8,h=9):
    l=math.hypot(x2-x1,y2-y1);u,v=(x2-x1)/l,(y2-y1)/l;q=min(6,l*.1);s=(l-2*q)/(2*n);p=[(x1,y1),(x1+u*q,y1+v*q)]
    for i in range(2*n):
        e=h/2*(1 if i%2 else -1);w=q+s*(i+.5);p.append((x1+u*w-v*e,y1+v*w+u*e))
    return 'M'+'L'.join('%s %s'%(f(a),f(b)) for a,b in p+[(x2-u*q,y2-v*q),(x2,y2)])
def CV(q,x1,x2,n=60):return 'M'+'L'.join('%s %s'%(f(x1+(x2-x1)*i/n),f(q(x1+(x2-x1)*i/n))) for i in range(n+1))
# de la figura que hace svg(), una con su clase y sus frases
def FIG(s,k,fr,ini=0,e=None):
    i=s.index('<svg ');return '<figure class="esq %s" style="margin:2px 0 14px">'%k+s[i:s.index('</svg>')+6]+FRA(fr,ini,e)+'</figure>\n'
it=lambda a,b='':'<i>%s</i>'%a+('<sub>%s</sub>'%b if b else '') # letra de fórmula en una frase

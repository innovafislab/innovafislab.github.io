# Lo común a los dibujos que se mueven, en todos los bloques (los mueve dib.js, en la carpeta de la práctica, con DIBG, de common/cua_dib.js). from mov import *
# Los hizo el chat de Cuántica el 28 dic 2026, por encargo del profesor: «repasa todas, sobre todo la intro después de objetivo, que suele ser lo más flojo», «todas las de todos los bloques». El dibujo enseña lo que pasa y por qué, por casos, con una frase corta en cada uno; quieto, sin el .js, tiene que entenderse igual
from esq import *
VI='#7d6fb3'
# las frases, una por caso, todas a la vista y quietas: «a veces es un poco estresante, porque […] se pasa muy rápido el texto […] al final son 4 o 5 frases y ya cada uno que lo lea a su ritmo» (el profesor, 30 dic 2026). Seguidas tienen que leerse como un texto. La rayita de la izquierda dice cuál es la del caso que se está viendo; k, la que la lleva con el dibujo quieto
FRR='<span style="display:block;padding-left:10px;border-left:2px solid %s">'
def FRA(q,k=0):return '<div class="fra" style="'+FRN+'">'+''.join(FRR%('#5583c4' if i==k else 'transparent')+s.replace('<sub>','<sub style="line-height:0">').replace('<sup>','<sup style="line-height:0">')+'</span>' for i,s in enumerate(q))+'</div>'
# un grupo y un trazo con su clase, para que el .js los encuentre; ex, otros atributos. No usar p1, p2… ni pp: en las páginas son las clases de las partes
def GC(k,q,ex=''):return '<g class="%s"%s>%s</g>'%(k,(' '+ex if ex else ''),q)
def PA(k,d='',c=None,w=1.7,ds=None,ex='',fi='none'):return '<path class="%s" d="%s"%s%s/>'%(k,d,st(c,w,fi,ds),(' '+ex if ex else ''))
TR=lambda x,y,g=None:'transform="translate(%s %s)%s"'%(f(x),f(y),' rotate(%s)'%f(g) if g else '')
NV='style="visibility:hidden"' # lo que quieto no se ve
# una carga con su signo dentro, positiva (roja) o negativa (pizarra), como las que se ven en los montajes; y el campo magnético que entra en el papel
def QC(x,y,g=1,r=5):k=r*.52;return Bc(x,y,r,RO if g>0 else PZ)+L(x-k,y,x+k,y,'#fff',1.5)+(L(x,y-k,x,y+k,'#fff',1.5) if g>0 else '')
def BE(x,y,r=5):k=r*.62;return C(x,y,r,AZ,1.4)+L(x-k,y-k,x+k,y+k,AZ,1.4)+L(x-k,y+k,x+k,y-k,AZ,1.4)
# el mismo signo, dentro de una frase
BEf='<svg viewBox="0 0 12 12" style="width:.92em;height:.92em;vertical-align:-.1em" stroke-linecap="round" aria-hidden="true">'+BE(6,6)+'</svg>'
# aparatos opacos, que se ponen después de lo que corre por el cable, para que pase por detrás y no tape su letra: medidor, pila y generador
FO='var(--bg,#fff)'
def MEo(x,y,t,c=NA,r=12.5,s=13):return C(x,y,r,None,1.7,FO)+T(x,y+s*.36,t,c,s)
def PIo(x,y):return B(x-14,y-5.5,28,13,FO,1)+PI(x,y)
def ACo(x,y,r=12.5,c=None):return Bc(x,y,r,FO)+AC(x,y,r,c)
# un rótulo con halo, para cuando pasa algo por debajo
def TH(*a,**k):return '<g %s>%s</g>'%(HA,T(*a,**k))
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
def FIG(s,k,fr,ini=0):
    i=s.index('<svg ');return '<figure class="esq %s" style="margin:2px 0 14px">'%k+s[i:s.index('</svg>')+6]+FRA(fr,ini)+'</figure>\n'
it=lambda a,b='':'<i>%s</i>'%a+('<sub>%s</sub>'%b if b else '') # letra de fórmula en una frase

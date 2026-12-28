# Lo común a los dibujos que se mueven (los mueve un .js de la carpeta de la práctica, con DIBG, de common/cua_dib.js). from mov import *
from esq import *
# las frases, una por caso, una encima de otra, para que el alto no cambie nunca; k, la que se ve quieta
def FRA(q,k=0):return '<div class="fra" style="display:grid;margin:6px 2px 2px;font-size:.95em;line-height:1.38;text-align:center">'+''.join('<span style="grid-area:1/1;visibility:%s">%s</span>'%('visible' if i==k else 'hidden',s) for i,s in enumerate(q))+'</div>'
# un grupo y un trazo con su clase, para que el .js los encuentre; ex, otros atributos
def GC(k,q,ex=''):return '<g class="%s"%s>%s</g>'%(k,(' '+ex if ex else ''),q)
def PA(k,d='',c=None,w=1.7,ds=None,ex='',fi='none'):return '<path class="%s" d="%s"%s%s/>'%(k,d,st(c,w,fi,ds),(' '+ex if ex else ''))
TR=lambda x,y,g=None:'transform="translate(%s %s)%s"'%(f(x),f(y),' rotate(%s)'%f(g) if g else '')
# un trozo, de i a j, de una onda de n periodos y amplitud a entre dos puntos, que sale con la fase h (en vueltas). Lo mismo que DONDA de cua_dib.js
def ON(x1,y1,x2,y2,n,a,h=0,i=0,j=1):
    l=math.hypot(x2-x1,y2-y1);u,v=(x2-x1)/l,(y2-y1)/l;N=max(2,math.ceil(n*(j-i)*14));p=[]
    for m in range(N+1):
        w=i+(j-i)*m/N;s=w*l;z=a*min(1,s/5,(l-s)/5+.001)*math.sin(2*math.pi*(n*w-h));p.append('%s %s'%(f(x1+u*s-v*z),f(y1+v*s+u*z)))
    return 'M'+'L'.join(p)
# de la figura que hace svg(), una con su clase y sus frases
def FIG(s,k,fr,ini=0):
    i=s.index('<svg ');return '<figure class="esq %s" style="margin:2px 0 14px">'%k+s[i:s.index('</svg>')+6]+FRA(fr,ini)+'</figure>\n'

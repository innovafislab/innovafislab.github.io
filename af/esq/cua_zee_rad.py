# Los anillos de Efecto Zeeman con sus nombres, para el fundamento de la guía (encargo del 1 ene 2027: qué es r con p, a, b y p + 1, y qué se resta en δ y en Δ).
# python3 af/esq/cua_zee_rad.py : escribe cua-zee/rad_a.html (los radios) y rad_b.html (sus cuadrados), y las dos en inglés (_en)
# Los anillos no son un dibujo: son los de la práctica, con su misma cuenta (RING, en cua-zee/c.js), con el imán en 44 mm y un centro cualquiera. En el primero, el perfil a lo largo del radio; en el segundo, el mismo a lo largo de r²
import math,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from esq import *
A=os.path.dirname(os.path.abspath(__file__))+'/../cua-zee/'
# la física de la práctica: lámina de cuarzo de 3 mm, lente de 300 mm; lo que se desplaza cada línea con el campo, en órdenes
n,ng,t,lam,fo,Re,fw=1.456704,1.474606,3e-3,643.84696e-9,300,.90,.036;n0=2*n*t/lam;s0=2*t*ng*9.2740100783e-24/(6.62607015e-34*299792458)*.4461;eps=.45
def orden(r):u=r*r/(r*r+fo*fo);x=u/n**2;return n0*x/(1+math.sqrt(1-x))
def radio(w): # el radio (mm) al que le toca el orden w
    a,b=0.,40.
    for _ in range(60):
        m=(a+b)/2
        if orden(m)<w:a=m
        else:b=m
    return a
sg=fw/2.3548;KC=[2*Re**k*math.exp(-2*math.pi**2*sg*sg*k*k) for k in range(1,81)];L0=1+sum(KC)
def perfil(w):return (1+sum(c*math.cos(2*math.pi*(k+1)*w) for k,c in enumerate(KC)))/L0
def color(w):
    d=w-eps;I=2*perfil(d)+perfil(d-s0)+perfil(d+s0);s=.74*(I+.016);r=1-math.exp(-2.5*s);g=.9*max(0,(r-.82)/.18)**1.6;return tuple(min(1,max(0,v)) for v in(r,g*.7+.02*r,g*.6+.03*r))
# paradas de un degradado: las justas para que entre dos no se note la diferencia
def paradas(fc,N=1400,tol=.020):
    P=[fc(i/N) for i in range(N+1)];S=[0]
    while S[-1]<N:
        a=S[-1];b=a+1
        while b<N and b-a<90 and all(abs(P[a][j]+(P[b+1][j]-P[a][j])*(q-a)/(b+1-a)-P[q][j])<tol for q in range(a+1,b+1) for j in range(3)):b+=1
        S.append(b)
    return ''.join('<stop offset="%s" stop-color="#%s"/>'%(('%.4f'%(i/N)).rstrip('0').rstrip('.') or '0',''.join('%02x'%int(round(255*v**(1/1.0))) for v in P[i])) for i in S)
PZ='#76828f';TA,TB='#23898a','#b5762a' # el color de cada letra: a, el verde azulado de lo que se mide; b, ámbar
# un símbolo de fórmula con subíndice: letras en cursiva; cifras y signos, rectos
def sim(x,y,l,sub='',c=None,s=17,a='middle',sup=''):
    def it(q):
        o=''
        for ch in q:fam,ex=(('KaTeX_Math',' font-style="italic"') if ch.isalpha() else ('KaTeX_Main',''));o+='<tspan font-family="%s,Times New Roman,serif"%s>%s</tspan>'%(fam,ex,html.escape(ch))
        return o
    o=it(l)
    if sup:o+='<tspan dy="%s" font-size="%s">%s</tspan><tspan dy="%s">\u200b</tspan>'%(f(-.40*s),f(s*.70),it(sup),f(.40*s))
    if sub:o+='<tspan%s dy="%s" font-size="%s">%s</tspan><tspan dy="%s">\u200b</tspan>'%(' dx="%s"'%f(-.44*s) if sup else '',f(.24*s),f(s*.72),it(sub),f(-.24*s))
    return '<text x="%s" y="%s" font-size="%s"%s fill="%s">%s</text>'%(f(x),f(y),f(s),' text-anchor="%s"'%a if a!='start' else '',c or 'currentColor',o)
# «r con su subíndice general = r con sus números», centrado en x
def par(x,y,g,n,c):
    a=sim(0,0,'r',g,c,17,'start');b=sim(0,0,' = r'.replace(' ','\u2009'),n,PZ,15.5,'start');i=a.index('>')+1;k=b.index('>')+1;return '<text x="%s" y="%s" font-size="17" text-anchor="middle" fill="%s">%s<tspan font-size="15.5" fill="%s">%s</tspan></text>'%(f(x),f(y),c,a[i:-7],PZ,b[k:-7])
def llave(x1,x2,y):return D('M%s %sv4.5H%sv-4.5'%(f(x1),f(y),f(x2)),GR,1.2) # corchete bajo un triplete
def figu(w,h,o,al,pie):return '<figure class="esq" style="margin:6px 0 16px"><svg viewBox="0 0 %s %s" role="img" aria-label="%s" style="display:block;width:100%%;max-width:%spx;height:auto;margin:0 auto" stroke-linecap="round" stroke-linejoin="round">%s</svg><figcaption style="display:block;margin:9px 2px 0;font-size:.88em;line-height:1.45;font-weight:500;color:#4f6f95;color:color-mix(in srgb,currentColor 40%%,#5583c4)">%s</figcaption></figure>\n'%(f(w),f(h),html.escape(al,True),f(w*1.12),o,pie)
W=344;X0=13
def figA(en):
    k=31.6;X=lambda p,q:X0+k*radio(eps+p-1+q*s0);H=118;RM=(W-4-X0)/k;o='<defs><radialGradient id="zra" gradientUnits="userSpaceOnUse" cx="%s" cy="%s" r="%s">%s</radialGradient><clipPath id="zrc"><rect x="%s" y="2" width="%s" height="%s" rx="4"/></clipPath></defs>'%(f(X0),f(H),f(k*RM),paradas(lambda v:color(orden(v*RM))),f(X0),f(W-4-X0),f(H-2))
    o+='<g clip-path="url(#zrc)"><rect x="%s" y="2" width="%s" height="%s" fill="#0d0507"/><rect x="%s" y="2" width="%s" height="%s" fill="url(#zra)"/></g>'%((f(X0),f(W-4-X0),f(H-2))*2)
    # el centro
    o+=Bc(X0,H,3.4,'#ffffff')+'<circle cx="%s" cy="%s" r="3.4" fill="none" stroke="#33414f" stroke-width="1"/>'%(f(X0),f(H))+'<text x="%s" y="%s" font-size="12.5" fill="#f2eeee">%s</text>'%(f(X0+8),f(H-6),'centre' if en else 'centro')
    # letras de cada triplete y su número
    for p in(1,2,3,4):
        for q,l,c in((0,'a',TA),(1,'b',TB)):
            x=X(p,q);o+=L(x,H+1,x,H+5,c,1.6)
            if p<3:o+=sim(x+(0 if p<2 else -1 if q==0 else 1),H+17,l,'',c,15)
        x1,x2=X(p,-1),X(p,1);o+=llave(x1-1.5,x2+1.5,H+22)
        o+=T((x1+x2)/2,H+42,'1' if p==1 else str(p),None,13,'middle',True)
    o+=T(X0-6,H+42,'triplet' if en else 'triplete',PZ,12.5,'start')
    # cotas desde el centro
    y=H+78;ys=[y,y+31,y+62];o+=L(X0,H+50,X0,ys[2]+5,GR,1.2)
    for yy,(p,q,sb,c) in zip(ys,((1,0,'p,a',TA),(1,1,'p,b',TB),(2,0,'p+1,a',TA))):
        x=X(p,q);o+=L(x,H+47,x,yy+5,c,1.1,'4 3')+K(X0,yy,x,yy,'',c,w=1.5)+par((X0+x)/2,yy-10,sb,{'p,a':'1,a','p,b':'1,b','p+1,a':'2,a'}[sb],c)
    o+=T(W-4,ys[0]-6,'with _p_ = 1' if en else 'con _p_ = 1',PZ,13,'end')
    al='Camera image of the rings, from the centre outwards, with four triplets numbered from 1 to 4. In each one, a is the central ring and b the outer one. Arrows from the centre show the radii r p a, r p b and r p plus 1 a.' if en else 'Imagen de la cámara con los anillos, del centro hacia fuera, con cuatro tripletes numerados del 1 al 4. En cada uno, a es el anillo central y b, el de fuera. Unas flechas desde el centro marcan los radios r p a, r p b y r p más 1 a.'
    pie=('The triplets are numbered from the centre, and that number is <i>p</i>. In each triplet, <i>a</i> is the central ring and <i>b</i> is one of its neighbours, here the outer one. All the radii are measured from the centre.' if en else 'Los tripletes se numeran desde el centro, y ese número es <i>p</i>. En cada uno, <i>a</i> es el anillo central y <i>b</i>, uno de sus vecinos, aquí el de fuera. Todos los radios se miden desde el centro.')
    return figu(W,ys[2]+9,o,al,pie)
def figB(en):
    wm=3.86;k=(W-4-X0)/wm;X=lambda p,q:X0+k*(eps+p-1+q*s0);Y0=24;H=70;o='<defs><linearGradient id="zrb" x1="0" x2="1" y1="0" y2="0">%s</linearGradient></defs>'%paradas(lambda v:color(v*wm))
    o+=F(X0+21,12,W-4,12,GR,1.3,7)+sim(X0,17,'r','',PZ,17,'start','2')+'<rect x="%s" y="%s" width="%s" height="%s" rx="4" fill="url(#zrb)"/>'%(f(X0),f(Y0),f(W-4-X0),f(H-Y0))+Bc(X0,H,3.4,'#ffffff')+'<circle cx="%s" cy="%s" r="3.4" fill="none" stroke="#33414f" stroke-width="1"/>'%(f(X0),f(H))
    for p in(1,2,3,4):
        for q,l,c in((0,'a',TA),(1,'b',TB)):x=X(p,q);o+=L(x,H+1,x,H+5,c,1.6)+sim(x,H+17,l,'',c,15)
        x1,x2=X(p,-1),X(p,1);o+=llave(x1-1.5,x2+1.5,H+22)+T((x1+x2)/2,H+42,str(p),None,13,'middle',True)
    o+=T(0,H+42,'triplet' if en else 'triplete',PZ,12,'start')
    # δ, en cada triplete; Δ, entre los anillos a de dos seguidos
    y=H+62;y2=y+40
    for p in(1,2,3,4):
        a,b=X(p,0),X(p,1);o+=L(a,H+47,a,y2+5,TA,1.1,'4 3')+L(b,H+47,b,y+5,TB,1.1,'4 3')+L(a,y,b,y,RO,3)+sim(b+6,y+5,'δ','',RO,17,'start')
    for p in(1,2,3):a,b=X(p,0),X(p+1,0);o+=K(a,y2,b,y2,'',VE,w=1.5)+'<text x="%s" y="%s" font-size="17" text-anchor="middle" fill="%s"><tspan font-family="KaTeX_Main,Times New Roman,serif">Δ</tspan></text>'%(f((a+b)/2),f(y2-7),VE)
    al='The same rings placed by the square of their radius. The four triplets are equally spaced, a distance Delta apart, and in each one rings a and b are the same distance delta apart.' if en else 'Los mismos anillos, colocados según el cuadrado de su radio. Los cuatro tripletes quedan a la misma distancia, Delta, y en cada uno los anillos a y b están a la misma distancia, delta.'
    pie=('The same rings, placed by the square of their radius, <i>r</i>². Now the triplets are all the same distance apart, Δ, and in each one <i>a</i> and <i>b</i> are also the same distance apart, <i>δ</i>.' if en else 'Los mismos anillos, colocados según el cuadrado de su radio, <i>r</i>². Ahora los tripletes están todos a la misma distancia, Δ, y dentro de cada uno, <i>a</i> y <i>b</i> también están siempre a la misma, <i>δ</i>.')
    return figu(W,y2+9,o,al,pie)
if __name__=='__main__':
    for n_,g in(('rad_a',figA),('rad_b',figB)):
        for en in(0,1):open(A+n_+('_en' if en else '')+'.html','w',encoding='utf8').write(g(en));print(n_,en,os.path.getsize(A+n_+('_en' if en else '')+'.html'))
    print([round(radio(eps+p),3) for p in range(4)],'s',round(s0,3))

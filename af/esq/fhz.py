# Franck-Hertz: el tubo y la curva que sale. Sirve a cua-fra, cua-frd y cua-fne
# El profesor, 28 dic 2026, 19:59: «el experimento de Franck-Hertz es una muy buena candidata para que la imagen que pones en la guía se pueda animar. Creo que la explicación se podría entender mejor». Lo mueve af/cua-fra/fhz.js con lo que lleva escrito cada pieza:
#   .est, lo que solo se ve con el dibujo quieto; .ato, los átomos (de aquí toma sus sitios); .cap, donde va la luz del neón; .mov, donde van los electrones; .cur, la curva; .pun, el punto que la recorre; .dua, la cota ΔU_A
from esq import *
# filamento, rejilla y colector; techo y suelo por donde van los electrones; altura del cable de arriba y del medidor: los mismos números, en FHD (fhz.js)
XK,XG,XC,YA,YB,YH,YM,XM=34,232,266,43,101,24,72,312
RA,RE=6,4.5 # radio de un átomo y de un electrón
OX,OY,AX,AY=30,222,298,64 # origen de la curva y tamaño de su caja
ATO=[(56+20*c+((c*7)%5-2),y+((c*5+j*3)%5-2)*.8) for c in range(9) for j,y in enumerate((47.5,72,96.5) if c%2==0 else (59.5,84.5))]
def elec(x,y,e):return C(x,y,RE,AZ,1.5)+(Bc(x,y,(RE-1.1)*e**.6,NA) if e>0 else '')
def fhz(en,gas,luz=False):
    t=lambda a,b:b if en else a;o='';g=lambda k,q:'<g class="%s">%s</g>'%(k,q)
    # el tubo y el circuito. La rejilla es el polo positivo de las dos tensiones: una acelera los electrones y la otra los frena detrás de ella
    o+=R(12,38,272,68,GR,1.6,'none',18)+g('cap','')
    o+=P([(28,56),(28,YH),(112,YH)],None,1.5)+P([(119,YH),(258,YH)],None,1.5)+P([(265,YH),(XM,YH),(XM,YM),(XC,YM)],None,1.5)+L(XG,YH,XG,42,None,1.5)
    o+=L(112,YH-6,112,YH+6,None,4)+L(119,YH-10,119,YH+10,None,1.7)+T(128,YH-8,'_U_~{A}',AZ,13,'start')
    o+=L(258,YH-10,258,YH+10,None,1.7)+L(265,YH-6,265,YH+6,None,4)+T(274,YH-8,'_U_~{e}',AZ,13,'start')
    o+=''.join(L(XG,42+14*i,XG,46+14*i,None,2.6) for i in range(5))+L(XC,46,XC,98,None,3.6)
    o+=T(35,121,t('filamento','filament'),None,12.5)+T(222 if not luz else 226,121,t('ánodo','anode') if luz else t('rejilla','grid'),None,12.5)+T(281,121,t('colector','collector'),None,12.5)
    o+=g('ato',''.join(C(x,y,RA,GR,1.4) for x,y in ATO))+g('mov','')
    # quieto: un electrón que acaba de salir, otro a medio camino, otro que cede su energía y otro que llega
    a=ATO[11];o+=g('est',elec(46,64,.1)+elec(94,59,.5)+Bc(a[0],a[1],RA,NA)+elec(a[0]-9,a[1]-5.5,0)+elec(196,72,.75)+elec(249,59,.6))
    o+=P([(25,56),(32,62),(24,68),(32,74),(24,80),(31,88)],RO,2.2)+C(XM,YM,13,None,1.7,'var(--bg,none)')+T(XM,YM+4,'_I_~{s}',NA,12)
    # qué es cada cosa
    A=t('átomo de ','')+gas+t('',' atom');x=112 if en else 98;w={'átomo de mercurio':112,'átomo de neón':88,'mercury atom':84,'neon atom':66}[A]
    o+=elec(16,138,.5)+T(27,142,t('electrón','electron'),None,12.5,'start')+C(x,138,RA,GR,1.4)+T(x+11,142,A,None,12.5,'start')+Bc(x+w+32,138,RA,NA)+T(x+w+43,142,t('excitado','excited'),None,12.5,'start')
    # la curva: el punto está en la tensión que tiene el tubo
    X,Y=OX,OY;o+=F(X,Y,X+AX+8,Y,None,1.6,7)+F(X,Y,X,Y-AY-9,None,1.6,7)+T(X+AX-4,Y+17,'_U_~{A}',None,13)+T(X-7,Y-AY+3,'_I_~{s}',None,13,'end')
    def I(n):
        k=math.floor(n);p=n-k;s=math.sin(math.pi*p**(2.0 if luz else 1.5))**1.4;b=.27*min(1,.4+.1*k)*min(1,n);return (n/N)**1.35*(b+(1-b)*s)
    N=3.76 if not luz else 4.3;pt=[(X+AX*.97*i/235,Y-(AY-4)*I(N*i/235)) for i in range(236)];ys=[p[1] for p in pt];mx=[i for i in range(2,234) if ys[i]<ys[i-1] and ys[i]<=ys[i+1]]
    o+='<path class="cur" d="M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in pt)+'"%s/>'%st(AZ,2)
    a,b=pt[mx[1]],pt[mx[2]];yk=min(a[1],b[1])-11
    o+='<g class="dua">'+L(a[0],a[1]-3,a[0],yk-4,NA,1)+L(b[0],b[1]-3,b[0],yk-4,NA,1)+K(a[0],yk,b[0],yk,'',NA)+T((a[0]+b[0])/2,yk-7,'Δ_U_~{A}',NA)+'</g>'
    c=pt[mx[0]+3];o+='<g class="pun">'+L(c[0],c[1],c[0],Y,NA,1.4)+Bc(c[0],c[1],4.4,NA)+'</g>'
    s=svg(344,242,o,t('Los electrones que suelta un filamento se aceleran con la tensión UA entre átomos de %s. Cuando un electrón reúne la energía que hace falta, la cede a un átomo, que se excita, y vuelve a empezar. Detrás %s, la tensión Ue frena los electrones, y solo llegan al colector los que conservan energía. Debajo, la corriente Is del colector según UA: sube y baja, y sus máximos están separados por la misma tensión.'%(gas,'del ánodo' if luz else 'de la rejilla'),'The electrons released by a filament are accelerated by the voltage UA among %s atoms. When an electron gathers the energy needed, it gives it to an atom, which is excited, and starts again. Behind the %s, the voltage Ue slows the electrons down, and only those that keep some energy reach the collector. Below, the current Is of the collector against UA: it rises and falls, and its maxima are separated by the same voltage.'%(gas,'anode' if luz else 'grid')))
    return s.replace('<svg ','<svg class="fhz" ',1).replace('</figure>','<figcaption style="text-align:center;font-size:.88em;line-height:1.4;opacity:.8;margin:4px 0 0">'+t('En naranja, la energía que gana el electrón y cede al átomo. En modo manual, el dibujo sigue a «<i>U</i><sub>mín</sub>».','In orange, the energy the electron gains and gives to the atom. In manual mode, the drawing follows “<i>U</i><sub>min</sub>”.')+'</figcaption></figure>')

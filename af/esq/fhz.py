# Franck-Hertz: el tubo, lo que está pasando en él y la curva que sale. Sirve a cua-fra, cua-frd y cua-fne
# El profesor, 28 dic 2026, 19:59: «el experimento de Franck-Hertz es una muy buena candidata para que la imagen que pones en la guía se pueda animar. Creo que la explicación se podría entender mejor». 21:22, de la primera versión, con muchos átomos, electrones sueltos y el circuito entero: «es bonita pero no se entiende muy bien... a ver si puedes mejorarla sin complicarlo». Por eso ahora los electrones van en fila y grandes, con pocos átomos; las dos tensiones dicen lo que hacen; y una frase, entre el tubo y la curva, cuenta lo que se está viendo.
# Lo mueve af/cua-fra/fhz.js con lo que lleva escrito cada pieza:
#   .est, lo que solo se ve con el dibujo quieto; .ato, los átomos (de aquí toma sus sitios); .cap, donde va la luz del neón; .mov, donde van los electrones; .fra, la frase; .cur, la curva; .pun, el punto que la recorre; .dua, la cota ΔU_A
from esq import *
# filamento, rejilla (o ánodo) y colector; altura a la que van los electrones y lo que se apartan para tocar cada átomo; medidor: los mismos números, en FHD (fhz.js)
XK,XG,XC,YE,DY,XM=40,238,284,66,5,322
RA,RE=7.5,6.8 # radio de un átomo y de un electrón
OX,OY,AX,AY=30,86,298,64 # origen de la curva y tamaño de su caja, en su propio dibujo
ATO=[(56+16.6*i,YE+(-1 if i%2==0 else 1)*(RA+RE+DY)) for i in range(11)]
# un electrón, lleno hasta donde llega su energía (e, de 0 a 1)
def elec(x,y,e):
    r=RE-1.3;h=max(0,min(1,e));o=C(x,y,RE,AZ,1.7,'var(--bg,none)')
    if h<=.02:return o
    if h>=.98:return o+Bc(x,y,r,NA)
    d=r*(1-2*h);w=math.sqrt(r*r-d*d);return o+'<path d="M%s %sA%s %s 0 %d 0 %s %sZ" fill="%s"/>'%(f(x-w),f(y+d),f(r),f(r),h>.5,f(x+w),f(y+d),NA)
def fhz(en,gas,luz=False):
    t=lambda a,b:b if en else a;g=lambda k,q:'<g class="%s">%s</g>'%(k,q);an=t('ánodo','anode') if luz else t('rejilla','grid')
    # lo que hace cada tensión
    o=F(XK+2,24,XG-5,24,AZ,1.9,8)+T((XK+XG)/2,17,t('_U_~{A} los acelera','_U_~{A} accelerates them'),AZ,13)+F(XC,24,XG+5,24,AZ,1.9,8)+T((XC+XG)/2+10,17,t('_U_~{e} los frena','_U_~{e} slows them'),AZ,13)
    # el tubo
    o+=R(12,33,290,66,GR,1.6,'none',18)+g('cap','')+P([(25,50),(32,55.5),(24,61),(32,66.5),(24,72),(31,79)],RO,2.2)
    o+=''.join(L(XG,a,XG,b,None,2.6) for a,b in ((38,43),(49,54),(78,83),(89,94)))+L(XC,42,XC,90,None,3.8)+L(XC,YE,XM-13,YE,None,1.6)
    o+=g('ato',''.join(C(x,y,RA,GR,1.4) for x,y in ATO))+g('mov','')
    a=ATO[8];o+=g('est',elec(XK+14,YE,.08)+elec(103,YE+DY,.5)+Bc(a[0],a[1],RA,NA)+elec(a[0]-2,YE-DY,.04)+elec(262,YE,.45))
    o+=C(XM,YE,13,None,1.7,'var(--bg,none)')+T(XM,YE+4,'_I_~{s}',NA,12)
    y=115;o+=T(35,y,t('filamento','filament'),None,12.5)+T(133,y,t('átomos de '+gas,gas+' atoms'),None,12.5)+T(XG-8,y,an,None,12.5)+T(XC+4,y,t('colector','collector'),None,12.5)
    w=t('electrón, con su energía en naranja','electron, with its energy in orange');o+=elec(65 if not en else 71,134,.55)+T(78 if not en else 84,138,w,None,12.5,'start')
    s1=svg(344,144,o,t('Los electrones que suelta un filamento se aceleran con la tensión UA entre átomos de %s. Cuando un electrón reúne la energía que hace falta, la cede a un átomo, que se excita, y vuelve a empezar. Detrás %s, la tensión Ue frena los electrones, y solo llegan al colector los que conservan energía.'%(gas,'del ánodo' if luz else 'de la rejilla'),'The electrons released by a filament are accelerated by the voltage UA among %s atoms. When an electron gathers the energy needed, it gives it to an atom, which is excited, and starts again. Behind the %s, the voltage Ue slows the electrons down, and only those that keep some energy reach the collector.'%(gas,'anode' if luz else 'grid')))
    # la curva: el punto está en la tensión que tiene el tubo
    X,Y=OX,OY;o=F(X,Y,X+AX+8,Y,None,1.6,7)+F(X,Y,X,Y-AY-9,None,1.6,7)+T(X+AX-4,Y+17,'_U_~{A}',None,13)+T(X-7,Y-AY+3,'_I_~{s}',None,13,'end')
    N=3.76 if not luz else 4.3
    def I(n):
        k=math.floor(n);p=n-k;s=math.sin(math.pi*p**(2.0 if luz else 1.5))**1.4;b=.27*min(1,.4+.1*k)*min(1,n);return (n/N)**1.35*(b+(1-b)*s)
    pt=[(X+AX*.97*i/235,Y-(AY-4)*I(N*i/235)) for i in range(236)];ys=[p[1] for p in pt];mx=[i for i in range(2,234) if ys[i]<ys[i-1] and ys[i]<=ys[i+1]]
    o+='<path class="cur" d="M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in pt)+'"%s/>'%st(AZ,2)
    a,b=pt[mx[1]],pt[mx[2]];yk=min(a[1],b[1])-11
    o+='<g class="dua">'+L(a[0],a[1]-3,a[0],yk-4,NA,1)+L(b[0],b[1]-3,b[0],yk-4,NA,1)+K(a[0],yk,b[0],yk,'',NA)+T((a[0]+b[0])/2,yk-7,'Δ_U_~{A}',NA)+'</g>'
    c=pt[mx[1]+22];o+='<g class="pun">'+L(c[0],c[1],c[0],Y,NA,1.6)+Bc(c[0],c[1],5,NA)+'</g>'
    s2=svg(344,106,o,t('La corriente Is del colector según UA sube y baja, y sus máximos están separados por la misma tensión.','The current Is of the collector against UA rises and falls, and its maxima are separated by the same voltage.'))
    # la frase del dibujo quieto; las demás las pone fhz.js, una encima de otra, para que el sitio mida siempre lo mismo
    fr=t('Cuando un electrón reúne la energía necesaria, la cede a un átomo. Si ocurre junto %s, se queda sin energía para llegar al colector. <b style="display:block;color:#e8590c">La corriente cae.</b>'%('al ánodo' if luz else 'a la rejilla'),'When an electron gathers the energy needed, it gives it to an atom. If this happens next to the %s, it is left without energy to reach the collector. <b style="display:block;color:#e8590c">The current drops.</b>'%('anode' if luz else 'grid'))
    i1=s1.index('<svg ');s1=s1[i1:s1.index('</svg>')+6];s2=s2[s2.index('<svg '):s2.index('</svg>')+6]
    return '<figure class="esq fhz" style="margin:2px 0 14px">'+s1+'<div class="fra" style="display:grid;margin:7px 6px 2px;font-size:.95em;line-height:1.38;text-align:center"><span style="grid-area:1/1">'+fr+'</span></div>'+s2+'</figure>\n'

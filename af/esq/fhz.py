# Franck-Hertz: un electrón cada vez, con cuatro tensiones, y el punto de la curva que da cada una. Sirve a cua-fra, cua-frd y cua-fne
# El profesor, 28 dic 2026, 19:59: «el experimento de Franck-Hertz es una muy buena candidata para que la imagen que pones en la guía se pueda animar. Creo que la explicación se podría entender mejor». 21:22, de la primera versión, con muchos electrones y el circuito: «es bonita pero no se entiende muy bien... a ver si puedes mejorarla sin complicarlo». 22:06, de la segunda, con los electrones en fila, su energía como un relleno y la tensión subiendo sola: «sigo sin entenderlo.. explicame por aqui la figura».
# Por eso ahora hay un solo electrón; su energía es una gráfica, a lo largo del tubo, con la energía de excitación marcada; y la tensión no se mueve mientras se mira: son cuatro casos seguidos, numerados en la curva.
# Lo mueve af/cua-fra/fhz.js con lo que lleva escrito cada pieza:
#   .ato, los átomos; .ele, el electrón; .tra, su energía; .pen, el punto de la gráfica; .med, el medidor; .fra, la frase; .cur, la curva; .pun, el punto que va de un caso a otro; .cas, los cuatro números
from esq import *
# filamento, ánodo (o rejilla) y colector; altura del electrón; medidor; y la gráfica de la energía: su cero y lo que mide la energía de excitación. Los mismos números, en FHD (fhz.js)
XK,XG,XC,YE,XM=40,236,284,59,324
YB,EH=170,35
RA,RE=6.5,5
UE=.3 # lo que quita la tensión de frenado, en energías de excitación
# los átomos. Los que se excitan: el 5.º y el último, en el caso 4; el 6.º, en el 3; el último, en el 2
ATO=[(63,42),(80,77),(97,41),(115,76),(132,43),(147,75),(168,41),(186,77),(204,42),(224,75)]
# caso: tensión, en energías de excitación, y átomos que se excitan
CASOS=[(.832,[]),(196/184,[9]),(196/107,[5]),(196/92,[4,9])]
# lo que recorre la energía en un caso: puntos de la gráfica
def tra(k):
    N,ex=CASOS[k];Y=lambda e:YB-EH*e;x=XK;e=0;p=[(x,Y(0))]
    for i in ex:xa=ATO[i][0];p+=[(xa,Y(1)),(xa,Y(0))];x=xa;e=0
    e=N*(XG-x)/(XG-XK);p.append((XG,Y(e)));r=min(1,e/UE);p.append((XG+(XC-XG)*r,Y(max(0,e-UE))));return p
def fhz(en,gas,luz=False):
    t=lambda a,b:b if en else a;g=lambda k,q:'<g class="%s">%s</g>'%(k,q);an=t('ánodo','anode') if luz else t('rejilla','grid')
    # lo que hace cada tensión
    o=F(XK+2,23,XG-5,23,AZ,1.9,8)+T((XK+XG)/2,16,t('_U_~{A} acelera el electrón','_U_~{A} accelerates the electron'),AZ,13)+F(XC,23,XG+5,23,AZ,1.9,8)+T((XC+XG)/2+10,16,t('_U_~{e} lo frena','_U_~{e} slows it'),AZ,13)
    # el tubo
    o+=R(12,31,290,56,GR,1.6,'none',18)+P([(25,44),(32,49.5),(24,55),(32,60.5),(24,66),(31,73)],RO,2.2)
    o+=''.join(L(XG,a,XG,b,None,2.6) for a,b in ((36,41),(46,51),(67,72),(77,82)))+L(XC,39,XC,79,None,3.8)+L(XC,YE,XM-13,YE,None,1.6)
    a=ATO[9];o+=g('ato',''.join(C(x,y,RA,GR,1.4) for x,y in ATO))+g('ele',Bc(250,YE,RE,AZ))+g('est',Bc(a[0],a[1],RA,NA))
    o+=C(XM,YE,13,None,1.7,'var(--bg,none)')+'<circle class="med" cx="%d" cy="%d" r="12" fill="%s" opacity="0"/>'%(XM,YE,AZ)+T(XM,YE+4,'_I_~{s}',None,12)
    y=103;o+=T(35,y,t('filamento','filament'),None,12.5)+T(133,y,t('átomos de '+gas,gas+' atoms'),None,12.5)+T(XG-8,y,an,None,12.5)+T(XC+4,y,t('colector','collector'),None,12.5)
    # la energía del electrón, debajo de donde está
    o+=L(XG,YB-EH-1,XG,YB,GR,1.2,'5 4')+L(XC,YB-EH-1,XC,YB,GR,1.2,'5 4')+L(XK,YB-EH,XC+18,YB-EH,NA,1.4,'6 4')
    o+=F(XK,YB,XK,YB-EH-17,None,1.5,7)+L(XK,YB,XC+18,YB,None,1.5)+T(XK+8,YB-EH-7,t('energía del electrón','electron energy'),None,12.5,'start')+T(XC+18,YB-EH-7,t('energía de excitación','excitation energy'),NA,12.5,'end')
    p=tra(1);o+='<path class="tra" d="M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in p)+'"%s/>'%st(NA,2.4)+'<circle class="pen" cx="%s" cy="%s" r="4" fill="%s"/>'%(f(p[-1][0]),f(p[-1][1]),NA)
    s1=svg(344,YB+4,o,t('Un electrón que suelta un filamento se acelera con la tensión UA entre átomos de %s. Su energía crece por el camino. Si alcanza la energía de excitación, la cede a un átomo y vuelve a cero. Detrás %s, la tensión Ue lo frena, y solo llega al colector si conserva energía.'%(gas,'del ánodo' if luz else 'de la rejilla'),'An electron released by a filament is accelerated by the voltage UA among %s atoms. Its energy grows on the way. If it reaches the excitation energy, the electron gives it to an atom and goes back to zero. Behind the %s, the voltage Ue slows it down, and it only reaches the collector if it keeps some energy.'%(gas,'anode' if luz else 'grid')))
    # la curva, con los cuatro casos
    X,Y,K1=30,98,90.3;o=F(X,Y,X+306,Y,None,1.6,7)+F(X,Y,X,14,None,1.6,7)+T(X+300,Y+17,'_U_~{A}',None,13)+T(X-7,25,'_I_~{s}',None,13,'end')
    MX=[(0,0),(.92,.56),(1.92,.78),(2.92,1)];MN=[(1.2,.25),(2.2,.33),(3.2,.42)]
    def I(n):
        for (a,ia),(b,ib) in zip(MX[1:],MN):
            if a<=n<=b:return ia+(ib-ia)*(.5-.5*math.cos(math.pi*(n-a)/(b-a)))
        for (a,ia),(b,ib) in zip([(.12,0)]+MN,MX[1:]):
            if a<=n<=b:return ia+(ib-ia)*(.5-.5*math.cos(math.pi*((n-a)/(b-a))**1.25))
        return 0
    q=lambda n:(X+K1*n,Y-64*I(n));o+='<path class="cur" d="M'+'L'.join('%s %s'%(f(x),f(y)) for x,y in (q(3.2*i/200) for i in range(201)))+'"%s/>'%st(AZ,2)
    c=[q(n) for n in (.92,1.2,1.92,2.2)];a,b=c[0],c[2];yk=b[1]-19
    o+=L(a[0],a[1]-11,a[0],yk-4,GR,1)+L(b[0],b[1]-11,b[0],yk-4,GR,1)+K(a[0],yk,b[0],yk,'',None,w=1.4)+T((a[0]+b[0])/2,yk-7,'Δ_U_~{A}')
    o+='<circle class="pun" cx="%s" cy="%s" r="4" fill="%s" opacity="0"/>'%(f(c[1][0]),f(c[1][1]),AZ)
    o+=g('cas',''.join('<g style="cursor:pointer">'+C(x,y,8.6,AZ,1.6,AZ if i==1 else 'var(--bg,#fff)')+'<text x="%s" y="%s" font-size="12.5" font-weight="600" text-anchor="middle" fill="%s">%d</text>'%(f(x),f(y+4.4),'#fff' if i==1 else 'currentColor',i+1)+'<circle cx="%s" cy="%s" r="%s" fill="transparent"/>'%(f(x),f(y),'12.5')+'</g>' for i,(x,y) in enumerate(c)))
    s2=svg(344,122,o,t('La corriente Is del colector según UA sube y baja, y sus máximos están separados por la misma tensión.','The current Is of the collector against UA rises and falls, and its maxima are separated by the same voltage.'))
    # las cuatro frases, una encima de otra para que el sitio mida siempre lo mismo; fhz.js enseña la que toca
    aa=t('del ánodo','the anode') if luz else t('de la rejilla','the grid')
    FR=[(t(f'Con esta tensión, el electrón no alcanza la energía de excitación. Cruza {"el ánodo" if luz else "la rejilla"} y llega al colector.',f'With this voltage, the electron does not reach the excitation energy. It crosses {aa} and arrives at the collector.'),t('Hay corriente.','There is current.')),
        (t(f'Con algo más de tensión, el electrón excita un átomo justo antes {aa}. Se queda sin energía y no llega al colector.',f'With a little more voltage, the electron excites an atom just before {aa}. It is left without energy and does not arrive at the collector.'),t('La corriente cae.','The current drops.')),
        (t('Con más tensión, el electrón excita un átomo a mitad de camino y vuelve a ganar energía. Llega al colector.','With more voltage, the electron excites an atom halfway and gains energy again. It arrives at the collector.'),t('La corriente vuelve a subir.','The current rises again.')),
        (t(f'Con más tensión todavía, el electrón excita un segundo átomo justo antes {aa}. Se queda sin energía y no llega al colector.',f'With even more voltage, the electron excites a second atom just before {aa}. It is left without energy and does not arrive at the collector.'),t('La corriente vuelve a caer.','The current drops again.'))]
    N='<b style="display:inline-block;width:1.42em;height:1.42em;line-height:1.42em;border-radius:50%%;background:%s;color:#fff;margin-right:.4em">%d</b>'
    fr=''.join('<span style="grid-area:1/1;visibility:%s">'%('visible' if i==1 else 'hidden')+N%(AZ,i+1)+a+' <b style="display:block;color:var(--fhc,#2f7ac0)">'+b+'</b></span>' for i,(a,b) in enumerate(FR))
    i1=s1.index('<svg ');s1=s1[i1:s1.index('</svg>')+6];s2=s2[s2.index('<svg '):s2.index('</svg>')+6]
    return '<figure class="esq fhz" style="margin:2px 0 14px"><style>html.dk .fhz{--fhc:#69a8e4}</style>'+s1+'<div class="fra" style="display:grid;margin:8px 4px 2px;font-size:.95em;line-height:1.38;text-align:center">'+fr+'</div>'+s2+'</figure>\n'

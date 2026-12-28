# Franck-Hertz: el tubo y la curva que sale. Sirve a cua-fra, cua-frd y cua-fne
from esq import *
def fhz(en,gas,luz=False):
    t=lambda a,b:b if en else a;o=''
    # el tubo: filamento, rejilla y colector
    o+=R(10,34,146,74,GR,1.6,'none',18)
    o+=P([(24,58),(30,64),(24,70),(30,76),(24,82)],RO,2)+T(30,124,t('filamento','filament'),None,12.5)
    if luz:
        for x in (74,106):o+=B(x-6,42,12,58,AM,6,.34)
    o+=''.join(L(126,42+12*i,126,49+12*i,None,2.4) for i in range(5))+L(144,46,144,96,None,3.4)+L(144,71,164,71,None,1.6)+C(177,71,13)
    o+=T(108,124,t('rejilla','grid'),None,12.5)+T(163,124,t('colector','collector'),None,12.5)+T(177,75,'_I_~{s}',NA,12)
    # átomos y electrones
    for x,y in ((60,54),(90,88),(66,92),(96,50)):o+=C(x,y,6,VE,1.6)
    o+=Bc(40,70,3.4,AZ)+F(46,70,116,70,AZ,2,7)
    o+=P([(27,34),(27,18),(66,18)],None,1.5)+P([(126,40),(126,18),(80,18)],None,1.5)+L(70,9,70,27,None,1.7)+L(76,13,76,23,None,4)+T(92,12,'_U_~{A}',AZ,13,'start')
    o+=C(18,142,5,VE,1.6)+T(29,146,t('átomo de ','')+gas+t('',' atom'),None,12.5,'start')
    o+=Bc(150,142,3.4,AZ)+T(158,146,t('electrón','electron'),None,12.5,'start')
    # la curva
    X,Y=222,124;o+=F(X,Y,X+118,Y,None,1.6,7)+F(X,Y,X,16,None,1.6,7)+T(X+108,Y+18,'_U_~{A}',None,13)+T(X-6,24,'_I_~{s}',None,13,'end')
    n=3;w=32
    def I(u):
        q=u/w;b=9*q**1.55;return b+ (16+10*q)*max(0,1-math.exp(-q*1.6))*(.5-.5*math.cos(2*math.pi*(q-.12)))**1.5*.9
    pt=[(X+u*.98,Y-I(u)*1.04) for u in range(0,106)];o+=P(pt,AZ,2.2)
    # dos máximos seguidos
    ys=[p[1] for p in pt];mx=[i for i in range(2,len(ys)-2) if ys[i]<ys[i-1] and ys[i]<=ys[i+1]]
    a,b=pt[mx[1]],pt[mx[2]] if len(mx)>2 else pt[-1];yk=min(a[1],b[1])-12
    o+=L(a[0],a[1]-3,a[0],yk-4,NA,1,'2 3')+L(b[0],b[1]-3,b[0],yk-4,NA,1,'2 3')+K(a[0],yk,b[0],yk,'_ΔU_~{A}',NA,0,-8)
    return svg(344,152,o,t('Dentro del tubo, los electrones que suelta un filamento se aceleran con la tensión UA entre átomos de %s. A la derecha, la corriente Is que llega al otro lado sube y baja según UA: los máximos están separados por la misma tensión.'%gas,'Inside the tube, the electrons released by a filament are accelerated by the voltage UA among %s atoms. On the right, the current Is that reaches the other side rises and falls with UA: the maxima are separated by the same voltage.'%gas))
def textos(g,G,gi,extra=('','')):
    return [('','',['Dentro de un tubo hay %s, y un filamento caliente que suelta electrones. Una tensión, <i>U</i><sub>A</sub>, los acelera hasta una rejilla; los que la cruzan con energía suficiente llegan al colector, y se mide la corriente que forman, <i>I</i><sub>s</sub>.'%g,
     'Por el camino chocan con los átomos. Mientras llevan poca energía, rebotan sin perderla. Pero cuando alcanzan justo la que un átomo necesita para excitarse, se la ceden toda, se quedan casi parados y ya no llegan al colector: la corriente cae. Al subir más la tensión vuelven a acelerarse, y todo se repite: por eso la curva sube y baja a intervalos iguales.'+extra[0]],
     ['Inside a tube there is %s, and a hot filament that releases electrons. A voltage, <i>U</i><sub>A</sub>, accelerates them towards a grid; those that go through it with enough energy reach the collector, and the current they form, <i>I</i><sub>s</sub>, is measured.'%gi,
     'On the way they collide with the atoms. While they carry little energy, they bounce without losing it. But when they reach just the energy an atom needs to become excited, they give it all up, almost stop and no longer reach the collector: the current drops. As the voltage is raised further they speed up again, and everything repeats: that is why the curve rises and falls at equal intervals.'+extra[1]])]

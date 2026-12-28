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
def textos(g,gi,extra=('','')):
    return [('','',['Los átomos solo pueden tener ciertas energías, y para excitar uno hay que darle exactamente la diferencia entre dos niveles. El experimento lo demuestra bombardeando %s con electrones. Un filamento caliente los emite, una tensión <i>U</i><sub>A</sub> los acelera hasta una rejilla y, si la cruzan con energía suficiente para superar una pequeña tensión de frenado, llegan al colector y dan una corriente, <i>I</i><sub>s</sub>.'%g,
     'Con energías menores que la de excitación, los choques con los átomos son elásticos y la corriente crece con la tensión. Al alcanzarla, el choque es inelástico, el electrón cede su energía al átomo, ya no supera el frenado y la corriente cae. Si la tensión sigue aumentando, puede excitar un segundo átomo, un tercero, y así sucesivamente, y la curva presenta máximos y mínimos a intervalos iguales.'+extra[0]],
     ['Atoms can only have certain energies, and to excite one it has to be given exactly the difference between two levels. The experiment shows it by bombarding %s with electrons. A hot filament emits them, a voltage <i>U</i><sub>A</sub> accelerates them towards a grid and, if they go through it with enough energy to overcome a small retarding voltage, they reach the collector and give a current, <i>I</i><sub>s</sub>.'%gi,
     'With energies below that of excitation, the collisions with the atoms are elastic and the current grows with the voltage. When it is reached, the collision is inelastic, the electron gives its energy to the atom, no longer overcomes the retarding voltage and the current drops. If the voltage keeps increasing, it can excite a second atom, a third one, and so on, and the curve shows maxima and minima at equal intervals.'+extra[1]])]

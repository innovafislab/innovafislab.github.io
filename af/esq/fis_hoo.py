# Ley de Hooke: parte 1, lo que se alarga el muelle con cada peso; parte 2, la masa que oscila
from esq import *
CAR='fis-hoo'
def est(en):
    t=lambda a,b:b if en else a;o=TE(30,314,16)
    for X,k in ((70,0),(160,1),(250,2)):
        y=66+30*k;o+=M(X,16,X,y,8,15,AZ,1.8)+L(X-9,y,X+9,y,RO,3)
        for i in range(k):o+=B(X-13,y+12+15*i,26,13,NA,2,.85)
        if k:o+=L(X,y,X,y+12,None,1.4)+K(X-26,66,X-26,y,('2' if k==2 else '')+'_x_',NA,-12 if k==1 else -15,5)+L(84,66,X-10,66,GR,1,'3 3') if k==1 else L(X,y,X,y+12,None,1.4)+K(X-26,66,X-26,y,'2_x_',NA,-15,5)+L(170,66,X-10,66,GR,1,'3 3')
        if k:o+=F(X+24,y+14,X+24,y+14+18*k,NA,2,7)+T(X+32,y+20+9*k,('2' if k==2 else '')+'_F_',NA,13,'start')
    return svg(344,182,o,t('Tres muelles iguales: uno sin nada colgado; otro con un peso F, que se alarga x; y otro con el doble de peso, que se alarga el doble.','Three equal springs: one with nothing hanging; another with a weight F, which stretches x; and another with twice the weight, which stretches twice as much.'))
def osc(en):
    t=lambda a,b:b if en else a;o=TE(30,130,16);X=80
    o+=M(X,16,X,84,8,15,AZ,1.8)+L(X,84,X,90,None,1.4)+B(X-14,90,28,24,NA,2,.85)+T(X,107,'_m_','#fff',13)
    o+=R(X-14,68,28,24,GR,1.2,'none',2,.7)+R(X-14,112,28,24,GR,1.2,'none',2,.7)+K(X+30,72,X+30,132,'',AZ,0,0,'middle',13,2)
    # la posición frente al tiempo
    x,y,w=168,102,160;o+=F(x,y,x+w,y,None,1.5,7)+L(x,64,x,140,None,1.5)+T(x+w-2,y+17,'_t_',None,13)
    n=2.25;o+=P([(x+i*1.0,y+30*math.cos(2*math.pi*n*i/146)) for i in range(147)],AZ,2.2)
    a=146/n;yy=54;o+=K(x+a*.5,yy,x+a*1.5,yy,'_T_',NA,0,-6)+L(x+a*.5,yy+5,x+a*.5,70,NA,1,'2 3')+L(x+a*1.5,yy+5,x+a*1.5,70,NA,1,'2 3')
    return svg(344,150,o,t('Una masa m cuelga de un muelle y oscila arriba y abajo. A la derecha, su posición a lo largo del tiempo: se repite cada T.','A mass m hangs from a spring and oscillates up and down. On the right, its position over time: it repeats every T.'))
DIB={'p1':est,'p2':osc}
EXP=[('p1','p1',['De un muelle se cuelgan pesas, y el muelle se alarga. Cuanto más pesan, más se alarga, y siempre en la misma proporción: con el doble de peso, el doble de alargamiento. Es la ley de Hooke.','Un muelle duro se alarga poco y uno blando, mucho. Lo dice su constante, <i>k</i>: la fuerza que hace falta para alargarlo un metro. Se obtiene midiendo lo que se alarga con varias pesas.'],
 ['Weights are hung from a spring, and the spring stretches. The more they weigh, the more it stretches, and always in the same proportion: with twice the weight, twice the extension. It is Hooke’s law.','A stiff spring stretches little and a soft one, a lot. Its constant, <i>k</i>, says so: the force needed to stretch it one metre. It is obtained by measuring how much it stretches with several weights.']),
 ('p2','p2',['Una masa cuelga de un muelle. Si se baja un poco y se suelta, el muelle tira de ella hacia arriba, y la masa sube, se pasa de largo y vuelve a bajar: oscila. Cada subida y bajada dura siempre lo mismo, el periodo, <i>T</i>.','Con un muelle duro oscila deprisa y con uno blando, despacio; y cuanta más masa lleva, más despacio. Por eso, midiendo el periodo con varias masas se obtiene la constante del muelle, <i>k</i>, que dice lo duro que es.'],
 ['A mass hangs from a spring. If it is pulled down a little and released, the spring pulls it upwards, and the mass goes up, overshoots and comes down again: it oscillates. Each rise and fall always lasts the same, the period, <i>T</i>.','With a stiff spring it oscillates quickly and with a soft one, slowly; and the more mass it carries, the slower. That is why, by measuring the period with several masses, the constant of the spring, <i>k</i>, which says how stiff it is, is obtained.'])]

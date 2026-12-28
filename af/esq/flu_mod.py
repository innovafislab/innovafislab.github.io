# Modos normales de una cuerda: el vibrador, la polea con su pesa y los primeros modos. Lo usa también fai_cue, con M en vez de m
from esq import *
CAR='mod'
def modos(en,m='_m_',v=0):
    t=lambda a,b:b if en else a;o='';y,x0,x1=62,44,272;n=3
    on=lambda x0,x1,y,n,A,w=2.1:P([(x0+(x1-x0)*i/60,y-A*math.sin(math.pi*n*i/60)) for i in range(61)],AZ,w)+P([(x0+(x1-x0)*i/60,y+A*math.sin(math.pi*n*i/60)) for i in range(61)],AZ,w*.7,'none',False,'5 4')
    o+=on(x0,x1,y,n,20)
    # vibrador
    o+=L(x0,y,x0,y+22,None,2.4)+R(x0-20,y+22,40,20,None,1.7,'none',3)+F(x0-12,y+8,x0-12,y-9,None,1.5,6)+F(x0-12,y-2,x0-12,y+15,None,1.5,6)+T(x0,y+57,t('vibrador','vibrator'),None,13)
    # polea y pesa
    o+=C(x1+4,y+13,13,None,1.7)+Bc(x1+4,y+13,2.2,'currentColor')+L(x1+17,y+13,x1+17,y+34,None,1.4)+B(x1+5,y+34,24,20,NA,2,.85)+T(x1+17,y+49,m,'#fff',13)
    # nodos y vientres
    for k in (1,2):o+=Bc(x0+(x1-x0)*k/3,y,3,NA)
    o+=T(x0+(x1-x0)/3,y+33,t('nodo','node'),NA,13)+T(x0+(x1-x0)/2,y-27,t('vientre','antinode'),AZ,13)
    o+=K(x0,14,x1,14,'_L_',NA,0,-4)+L(x0,18,x0,y-4,NA,1,'3 3')+L(x1,18,x1,y-4,NA,1,'3 3')
    # los otros modos
    for i,q in enumerate((1,2,3)):
        a=18+i*110;o+=on(a,a+88,142,q,11,1.7)+T(a+44,172,'_n_ = %d'%q,None,13)
    return svg(344,182,G(o,0,4),t('Un vibrador mueve un extremo de una cuerda de longitud L; el otro pasa por una polea y de él cuelga una masa. La cuerda forma tres vientres separados por nodos. Debajo, los modos con uno, dos y tres vientres.','A vibrator moves one end of a string of length L; the other goes over a pulley and a mass hangs from it. The string forms three antinodes separated by nodes. Below, the modes with one, two and three antinodes.'))
DIB={'':modos}
EXP=[('','',['Un vibrador mueve arriba y abajo un extremo de una cuerda tensa y produce una onda, que viaja por la cuerda, se refleja en la polea y vuelve. Con casi todas las frecuencias, las ondas de ida y las de vuelta no se refuerzan, y la cuerda apenas se mueve.',
  'Las ondas se refuerzan cuando en la longitud de la cuerda, <i>L</i>, cabe un número entero, <i>n</i>, de medias longitudes de onda. La amplitud crece entonces mucho, y la cuerda forma una onda estacionaria con <i>n</i> vientres, separados por puntos quietos, los nodos. Es una resonancia, y cada forma de vibrar es un modo normal.'],
  ['A vibrator moves one end of a taut string up and down and produces a wave, which travels along the string, is reflected at the pulley and comes back. At almost every frequency, the outgoing and the returning waves do not reinforce each other, and the string hardly moves.',
  'The waves reinforce each other when a whole number, <i>n</i>, of half wavelengths fits in the length of the string, <i>L</i>. The amplitude then grows a lot, and the string forms a standing wave with <i>n</i> antinodes, separated by still points, the nodes. This is a resonance, and each way of vibrating is a normal mode.'])]

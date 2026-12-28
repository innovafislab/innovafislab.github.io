# Banda prohibida del germanio: una barra que se calienta, y los electrones que saltan de una banda a otra
from esq import *
CAR='cua-ger'
def d(en):
    t=lambda a,b:b if en else a;o=''
    # la barra, con la corriente, la tensión y el calor
    o+=R(38,62,104,24,None,1.8,'rgba(139,152,166,.25)',2)+T(90,79,t('germanio','germanium'))
    o+=F(6,74,34,74,AZ,2.2,8)+F(146,74,174,74,AZ,2.2,8)+T(14,64,'_I_',AZ,14)
    o+=P([(40,58),(40,34),(76,34)],None,1.6)+P([(140,58),(140,34),(104,34)],None,1.6)+C(90,34,13)+T(90,39,'_V_',NA,13)
    for x in (62,90,118):o+=D('M%s 116q-6 -6 0 -12t0 -12'%x,RO,1.8)
    o+=T(90,134,t('se calienta','it is heated'),RO)
    # las bandas
    X=204;W=96;o+=B(X,26,W,30,AZ,2,.22)+R(X,26,W,30,AZ,1.4,'none',2)+B(X,100,W,30,AZ,2,.55)+R(X,100,W,30,AZ,1.4,'none',2)
    o+=T(X+W/2,18,t('banda de conducción','conduction band'),None,12.5)+T(X+W/2,146,t('banda de valencia','valence band'),None,12.5)
    for x in (228,256):o+=Bc(x,42,3.8,'currentColor')+F(x,108,x,50,None,1.6,7)+C(x,114,3.8,None,1.4)
    o+=K(X+W+14,56,X+W+14,100,'_E_~{g}',NA,18,5)
    return svg(344,154,o,t('Una barra de germanio, por la que pasa una corriente I, se calienta. A la derecha, algunos electrones saltan de la banda de valencia a la de conducción, separadas por la energía Eg.','A germanium bar, with a current I through it, is heated. On the right, some electrons jump from the valence band to the conduction band, separated by the energy Eg.'))
DIB={'':d}
EXP=[('','',['El germanio es un semiconductor. En él, un electrón solo puede conducir si pasa de la banda de valencia, donde está ligado a los átomos, a la banda de conducción, donde se mueve por todo el cristal. La energía que separa las dos bandas es la anchura de la banda prohibida, <i>E</i><sub>g</sub>.',
  'La agitación térmica da esa energía a algunos electrones, y el número de electrones que conducen crece de forma exponencial con la temperatura. Por eso el germanio, al contrario que un metal, conduce mejor cuanto más caliente está. En la práctica, una barra de germanio lleva una corriente constante, <i>I</i>. Al calentar la barra, la tensión entre sus extremos, <i>V</i>, baja, y de esa bajada se obtiene <i>E</i><sub>g</sub>.'],
  ['Germanium is a semiconductor. In it, an electron can only conduct if it goes from the valence band, where it is bound to the atoms, to the conduction band, where it moves through the whole crystal. The energy that separates the two bands is the band gap, <i>E</i><sub>g</sub>.',
  'Thermal agitation gives that energy to some electrons, and the number of electrons that conduct grows exponentially with temperature. That is why germanium, unlike a metal, conducts better the hotter it is. In the experiment, a germanium bar carries a constant current, <i>I</i>. When the bar is heated, the voltage between its ends, <i>V</i>, drops, and that drop gives <i>E</i><sub>g</sub>.'])]

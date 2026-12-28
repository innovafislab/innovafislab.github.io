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
EXP=[('','',['En un semiconductor como el germanio, los electrones de valencia están ligados a los átomos y no conducen. Para hacerlo tienen que pasar a la banda de conducción, separada de la de valencia por una energía <i>E</i><sub>g</sub>, la anchura de la banda prohibida. La agitación térmica se la da a algunos, y su número crece exponencialmente con la temperatura.',
 'Por eso el germanio, al contrario que un metal, conduce mejor cuanto más caliente está. En la práctica se calienta una barra por la que pasa una corriente constante y se mide la tensión entre sus extremos, que va bajando. Con ella se calcula la conductividad a cada temperatura, y de su variación se obtiene <i>E</i><sub>g</sub>.'],
 ['In a semiconductor such as germanium, the valence electrons are bound to the atoms and do not conduct. To do so they have to go to the conduction band, separated from the valence band by an energy <i>E</i><sub>g</sub>, the width of the band gap. Thermal agitation gives it to some of them, and their number grows exponentially with the temperature.',
 'That is why germanium, unlike a metal, conducts better the hotter it is. In the experiment a bar carrying a constant current is heated, and the voltage between its ends, which keeps dropping, is measured. The conductivity at each temperature is worked out from it, and its variation gives <i>E</i><sub>g</sub>.'])]

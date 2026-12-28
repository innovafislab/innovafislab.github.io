# Viscosidad del agua: el depósito, el tubo muy fino con su perfil de velocidades, ampliado, y el agua que se recoge
from esq import *
CAR='vis'
def d(en):
    t=lambda a,b:b if en else a;o='';ya=112;y0,y1=ya-16,ya+16;x0,x1=78,266
    # depósito
    o+=B(33,40,x0-34,ya+18-40,AZ,1,.28)+L(33,40,x0-1,40,AZ,1.6)+P([(x0,22),(x0,y0)],None,1.7)+P([(x0,y1),(x0,ya+19),(32,ya+19),(32,22)],None,1.7)
    # tubo
    o+=B(x0,y0,x1-x0,y1-y0,AZ,1,.28)+L(x0,y0,x1,y0,None,2)+L(x0,y1,x1,y1,None,2)
    # perfil de velocidades
    xv=132;V_=46;q=[(xv+V_*(1-(i/12)**2),ya+15*i/12) for i in range(-12,13)];o+=P(q,AZ,1.6)+L(xv,y0,xv,y1,AZ,1.2)
    for i in (-9,-4.5,0,4.5,9):o+=F(xv,ya+15*i/12,xv+V_*(1-(i/12)**2),ya+15*i/12,AZ,1.7,6)
    o+=T(xv+24,y0-9,t('velocidad','velocity'),AZ,13)
    o+=K(x1-20,ya,x1-20,y1,'',NA)+T(x1-28,ya+13,'_r_',NA,13,'end')+L(x1-44,ya,x1-10,ya,GR,1.2,'4 3')
    o+=K(x0,y1+14,x1,y1+14,'_l_',NA,0,17)
    o+=K(16,40,16,ya,'_h_',NA,-9,5)+L(12,40,30,40,NA,1,'3 3')+L(12,ya,x0,ya,NA,1,'3 3')
    # lo que se recoge
    for k in range(3):o+=Bc(x1+18+3*k,ya+4+9*k,2.6,AZ)
    o+=VA(x1+12,ya+34,34,42,20)+T(x1+54,ya+66,'_V_',NA,14,'start')
    return svg(344,192,o,t('El agua de un depósito, con una altura h, atraviesa un tubo fino de longitud l y radio r, dibujado más ancho de lo que es. En el tubo la velocidad es nula en la pared y máxima en el centro. El agua que sale se recoge en una probeta.','The water of a tank, with a height h, goes through a thin tube of length l and radius r, drawn wider than it is. In the tube the velocity is zero at the wall and greatest at the centre. The water that comes out is collected in a measuring cylinder.'))
DIB={'':d}
EXP=[('','',['El agua de un depósito sale por un tubo largo y muy fino. El agua que toca la pared del tubo está quieta y frena a la capa de al lado, y la velocidad aumenta hacia el centro. La viscosidad, <i>μ</i>, mide ese rozamiento entre las capas de agua.',
  'Para que el agua avance hace falta una diferencia de presión entre los extremos del tubo, Δ<i>p</i>, que da la altura del agua en el depósito, <i>h</i>. El volumen de agua que sale por segundo, el caudal, <i>Q</i>, es proporcional a Δ<i>p</i>, como la corriente a la tensión en una resistencia. En la práctica se mide <i>Q</i> con distintas alturas, y de esa proporción se obtiene <i>μ</i>.'],
  ['The water of a tank comes out through a long and very thin tube. The water that touches the wall of the tube is at rest and slows down the layer next to it, and the velocity increases towards the centre. The viscosity, <i>μ</i>, measures that friction between the layers of water.',
  'For the water to move, a pressure difference between the ends of the tube is needed, Δ<i>p</i>, given by the height of the water in the tank, <i>h</i>. The volume of water that comes out per second, the flow rate, <i>Q</i>, is proportional to Δ<i>p</i>, like the current to the voltage in a resistor. In the experiment, <i>Q</i> is measured with different heights, and that proportion gives <i>μ</i>.'])]

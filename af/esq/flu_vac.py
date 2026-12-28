# Vaciado de un depósito: el chorro, más lento cuanto menos agua queda, y el nivel frente al tiempo
from esq import *
CAR='vac'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,yb=54,120,150;yH,yh=44,112
    # depósito, tubo y chorro
    o+=B(x0+1,yH,x1-x0-2,yb-yH-1,AZ,1,.28)+L(x0+1,yH,x1-1,yH,AZ,1.6)+B(x1-1,yb-13,18,8,AZ,1,.28)
    o+=P([(x1,24),(x1,yb-13),(x1+17,yb-13)],None,1.7)+P([(x1+17,yb-5),(x1,yb-5),(x1,yb),(x0,yb),(x0,24)],None,1.7)
    o+=D('M%s %sQ%s %s %s %s'%(f(x1+18),f(yb-9),f(x1+42),f(yb-7),f(x1+50),f(yb+24)),AZ,4.5,'none',None,.7)
    o+=L(x0+1,yh,x1-1,yh,AZ,1.3,'4 3')
    o+=K(22,yH,22,yb-9,'_H_',NA,-9,5)+K(42,yh,42,yb-9,'_h_',NA,-9,5)+L(18,yH,x0-3,yH,NA,1,'3 3')+L(38,yh,x0-3,yh,NA,1,'3 3')+L(18,yb-9,x0-3,yb-9,NA,1,'3 3')
    o+=K(x0,14,x1,14,'',NA)+T(x1+7,19,'_D_',NA,13,'start')+Ke(x1+9,yb-13,x1+9,yb-5,'_d_',x1+20,yb-22,NA,11)
    # el nivel frente al tiempo: raíz(nivel) baja en línea recta
    x,y=218,yb-9;o+=F(x,y,334,y,None,1.5,7)+F(x,y,x,26,None,1.5,7)+T(330,y+18,'_t_',None,14)+T(x+8,24,t('nivel','level'),None,13,'start')
    H,h=y-yH,y-yh;W=86;lv=lambda u:(math.sqrt(H)-(math.sqrt(H)-math.sqrt(h))*u)**2
    o+=P([(x+W*i/40,y-lv(i/40)) for i in range(41)],AZ,2.4)+P([(x+W*(1+i/40),y-lv(1+i/40)) for i in range(0,12)],AZ,1.4,'none',False,'4 3')
    o+=T(x-8,yH+5,'_H_',NA,13,'end')+T(x-8,yh+5,'_h_',NA,13,'end')+L(x-4,yh,x+W,yh,NA,1,'3 3')+L(x+W,yh,x+W,y,NA,1,'3 3')
    return svg(344,180,o,t('A la izquierda, un depósito de diámetro D que se vacía por un tubo de diámetro d; el nivel baja de H a h. A la derecha, el nivel frente al tiempo: baja cada vez más despacio.','On the left, a tank of diameter D that empties through a tube of diameter d; the level goes down from H to h. On the right, the level against time: it goes down more and more slowly.'))
DIB={'':d}
EXP=[('','',['El agua de un depósito sale por un tubo del fondo, empujada por su propio peso. Sin rozamiento, toda la energía potencial del agua se convertiría en cinética, y el agua saldría con la misma velocidad que si cayera desde la superficie. Es la ley de Torricelli.',
  'En realidad el agua sale más despacio, porque roza con el tubo. El coeficiente de descarga, <i>α</i>, es la parte de la energía potencial que se convierte en cinética. Al bajar el nivel, la presión en el fondo disminuye, y el depósito se vacía cada vez más despacio. Para obtener <i>α</i> se mide el tiempo, <i>t</i>, que tarda el nivel en bajar de una altura <i>H</i> a otra <i>h</i>.'],
  ['The water of a tank comes out through a tube at the bottom, pushed by its own weight. Without friction, all the potential energy of the water would become kinetic, and the water would come out at the same speed as if it fell from the surface. This is Torricelli’s law.',
  'In fact the water comes out more slowly, because it rubs against the tube. The discharge coefficient, <i>α</i>, is the part of the potential energy that becomes kinetic. As the level goes down, the pressure at the bottom decreases, and the tank empties more and more slowly. To obtain <i>α</i>, the time, <i>t</i>, the level takes to go down from a height <i>H</i> to another <i>h</i> is measured.'])]

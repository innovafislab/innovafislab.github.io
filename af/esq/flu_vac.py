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
EXP=[('','',['El peso del agua empuja la que sale por el tubo del fondo. Sin rozamiento, toda la energía potencial pasaría a cinética y el agua saldría a la velocidad que alcanzaría al caer desde la superficie. Es la ley de Torricelli.',
 'En realidad sale más despacio, por el rozamiento con el tubo, y el coeficiente de descarga, <i>α</i>, dice qué parte de esa energía conserva. Al bajar el nivel, la presión en el fondo y la velocidad disminuyen, y el depósito se vacía cada vez más despacio.'],
 ['The weight of the water pushes out the water that leaves through the tube at the bottom. Without friction, all the potential energy would become kinetic and the water would come out at the speed it would reach falling from the surface. This is Torricelli’s law.',
 'In fact it comes out more slowly, because of the friction with the tube, and the discharge coefficient, <i>α</i>, tells what part of that energy it keeps. As the level goes down, the pressure at the bottom and the speed decrease, and the tank empties more and more slowly.'])]

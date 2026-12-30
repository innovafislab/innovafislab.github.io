# Vaciado de un depósito: el chorro, más lento cuanto menos agua queda, el nivel frente al tiempo y lo que tardaría sin rozamiento. Lo mueve af/vac/dib.js
from mov import *
CAR='vac'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,yb=54,120,150;yH,yh=44,112
    # depósito, tubo y chorro
    o+='<rect class="ag" x="%s" y="%s" width="%s" height="%s" fill="%s" opacity=".28"/>'%(x0+1,yH,x1-x0-2,yb-yH-1,AZ)+PA('ni','M%s %sH%s'%(x0+1,yH,x1-1),AZ,1.6)+B(x1-1,yb-13,18,8,AZ,1,.28)
    o+=P([(x1,24),(x1,yb-13),(x1+17,yb-13)],None,1.7)+P([(x1+17,yb-5),(x1,yb-5),(x1,yb),(x0,yb),(x0,24)],None,1.7)
    o+=PA('ch','M%s %sQ%s %s %s %s'%(f(x1+18),f(yb-9),f(x1+40),f(yb-9),f(x1+52),f(yb+24)),AZ,4.5,None,'opacity=".7"')+GC('go',''.join(Bc(0,0,2.2,AZ) for i in range(14)),NV)
    o+=L(x0+1,yh,x1-1,yh,AZ,1.2,'4 3')
    o+=K(22,yH,22,yb-9,'_H_',None,-9,5)+K(42,yh,42,yb-9,'_h_',None,-9,5)+L(18,yH,x0-3,yH,GR,1,'3 3')+L(38,yh,x0-3,yh,GR,1,'3 3')+L(18,yb-9,x0-3,yb-9,GR,1,'3 3')
    o+=K(x0,14,x1,14,'',None)+T(x1+7,19,'_D_',None,13,'start')+Ke(x1+9,yb-13,x1+9,yb-5,'_d_',x1+20,yb-22,None,11)+T(x1+9,yb-37,t('tubo','tube'),None,12,'start')
    # el nivel frente al tiempo: raíz(nivel) baja en línea recta
    x,y=214,yb-9;o+=F(x,y,336,y,None,1.5,7)+F(x,y,x,26,None,1.5,7)+T(330,y+18,'_t_',None,14)+T(x+8,24,t('nivel del agua','water level'),AZ,12.5,'start')
    H,h=y-yH,y-yh;W=106;lv=lambda u:(math.sqrt(H)-(math.sqrt(H)-math.sqrt(h))*u)**2
    o+=PA('c0',CV(lambda u:y-lv((u-x)/(W*.72)),x,x+W*.72,30),GR,1.7,'5 4')+PA('c1',CV(lambda u:y-lv((u-x)/W),x,x+W,40),AZ,2.4)+GC('p0',Bc(0,0,3.6,GR),NV)+GC('pu',Bc(0,0,3.6,AZ),NV)
    o+=T(x-8,yH+5,'_H_',None,13,'end')+T(x-8,yh+5,'_h_',None,13,'end')+L(x-4,yh,x+W,yh,GR,1,'3 3')+GC('ro',T(x+34,60,t('real','real'),AZ,12.5,'start')+T(x+60,yh+19,t('sin rozamiento','without friction'),GR,12.5))
    s=svg(344,180,o,t('A la izquierda, un depósito de diámetro D que se vacía por un tubo de diámetro d; el nivel baja de H a h. A la derecha, el nivel frente al tiempo: baja cada vez más despacio. Sin rozamiento, bajaría antes.','On the left, a tank of diameter D that empties through a tube of diameter d; the level goes down from H to h. On the right, the level against time: it goes down more and more slowly. Without friction, it would go down sooner.'))
    return FIG(s,'vac',[t('El peso del agua la empuja por el tubo. Cuanto más alto está el nivel, más deprisa sale.','The weight of the water pushes it through the tube. The higher the level, the faster it comes out.'),
      t('Al bajar el nivel hay menos presión en el fondo, y el depósito se vacía cada vez más despacio.','As the level drops there is less pressure at the bottom, and the tank empties more and more slowly.'),
      t('Sin rozamiento tardaría menos. El tiempo que tarda de verdad da el coeficiente de descarga, %s.','Without friction it would take less time. The time it really takes gives the discharge coefficient, %s.')%it('α')],2)
DIB={'':d}
EXP=[('','',['El agua de un depósito sale por un tubo del fondo, empujada por su propio peso. Sin rozamiento, toda la energía potencial del agua se convertiría en cinética, y el agua saldría con la misma velocidad que si cayera desde la superficie. Es la ley de Torricelli.',
  'En realidad el agua sale más despacio, porque roza con el tubo. El coeficiente de descarga, <i>α</i>, es la parte de la energía potencial que se convierte en cinética. Para obtener <i>α</i> se mide el tiempo, <i>t</i>, que tarda el nivel en bajar de una altura <i>H</i> a otra <i>h</i>.'],
  ['The water of a tank comes out through a tube at the bottom, pushed by its own weight. Without friction, all the potential energy of the water would become kinetic, and the water would come out at the same speed as if it fell from the surface. This is Torricelli’s law.',
  'In fact the water comes out more slowly, because it rubs against the tube. The discharge coefficient, <i>α</i>, is the part of the potential energy that becomes kinetic. To obtain <i>α</i>, the time, <i>t</i>, the level takes to go down from a height <i>H</i> to another <i>h</i> is measured.'])]

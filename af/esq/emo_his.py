# Histéresis: el núcleo de hierro con sus dos bobinas y el entrehierro, y el ciclo
from esq import *
CAR='emo-histeresis'
def d(en):
    t=lambda a,b:b if en else a;o=''
    # núcleo cuadrado con un hueco arriba
    x0,y0,x1,y1,g=26,30,136,126,20;xm=(x0+x1)/2;F_='rgba(139,152,166,.30)'
    o+=P([(xm-6,y0),(x0,y0),(x0,y1),(x1,y1),(x1,y0),(xm+6,y0),(xm+6,y0+g),(x1-g,y0+g),(x1-g,y1-g),(x0+g,y1-g),(x0+g,y0+g),(xm-6,y0+g)],None,1.6,F_,True)
    for X in (x0,x1-g):
        for i in range(6):y=y0+27+i*8;o+=L(X-5,y+3,X+g+5,y-3,NA,2.4)
    # sonda en el hueco
    o+=L(xm,y0+16,xm,12,None,3)+Bc(xm,y0+13,3,RO)+T(xm+8,17,t('sonda, _B_','probe, _B_'),None,13,'start')
    o+=T(x0-8,y0+50,'_I_',NA,15,'end')+T(xm,(y0+y1)/2+12,t('hierro','iron'),None,13)+T(xm,y1+18,t('bobinas','coils'),NA,13)
    # el ciclo
    X,Y=252,84;W,H=74,62;o+=F(X-W-8,Y,X+W+12,Y,None,1.5,7)+F(X,Y+H+8,X,Y-H-10,None,1.5,7)+T(X+W+8,Y+16,'_H_',None,14)+T(X-7,Y-H-1,'_B_',None,14,'end')
    hc,bs,hm=20,55,W-4;f1=lambda h:bs*math.tanh((h-hc)/19);u=[(h,f1(h)) for h in range(-hm,hm+1,2)];v=[(-h,-b) for h,b in u]
    o+=P([(X+h,Y-b) for h,b in u+v],AZ,2.4,'rgba(63,134,201,.16)',True)
    br=-f1(0);o+=Bc(X,Y-br,3.6,NA)+T(X-8,Y-br+2,'_B_~{r}',NA,14,'end')+Bc(X-hc,Y,3.6,NA)+T(X-hc-5,Y-8,'_H_~{c}',NA,14,'end')
    o+=L(X-4,Y-bs,X+hm+4,Y-bs,NA,1.2,'3 3')+T(X+hm+4,Y-bs-7,'_B_~{s}',NA,14,'end')
    for h0 in (29,):
        a=-math.atan2(f1(h0+2)-f1(h0-2),4);o+=V(X+h0+3.4*math.cos(a),Y-f1(h0)+3.4*math.sin(a),a,AZ,8)+V(X-h0-3.4*math.cos(a),Y+f1(h0)-3.4*math.sin(a),a+math.pi,AZ,8)
    return svg(344,160,o,t('A la izquierda, un núcleo de hierro con dos bobinas y un hueco en el que una sonda mide el campo B. A la derecha, B frente a la excitación H: una curva cerrada, con el campo de saturación, el remanente y el coercitivo.','On the left, an iron core with two coils and a gap in which a probe measures the field B. On the right, B against the excitation H: a closed curve, with the saturation, remanent and coercive fields.'))
DIB={'':d}
EXP=[('','',['El hierro está dividido en dominios, regiones en las que todos los átomos están imanados en la misma dirección. La corriente de dos bobinas, <i>I</i>, crea un campo que orienta los dominios de un núcleo de hierro, y el campo magnético total, <i>B</i>, se multiplica. Al quitar la corriente, una parte de los dominios no vuelve a su orientación inicial, y queda un campo remanente, <i>B</i><sub>r</sub>.',
  'Por eso <i>B</i> no depende solo de la corriente, sino también de lo que le ha pasado antes al hierro. Es la histéresis. En la práctica, una sonda mide <i>B</i> mientras la corriente recorre un ciclo completo. La gráfica de <i>B</i> frente a la excitación de las bobinas, <i>H</i>, es una curva cerrada, y su área es la energía que se pierde en forma de calor por unidad de volumen.'],
  ['Iron is divided into domains, regions in which all the atoms are magnetised in the same direction. The current of two coils, <i>I</i>, creates a field that orients the domains of an iron core, and the total magnetic field, <i>B</i>, is multiplied. When the current is removed, part of the domains do not return to their initial orientation, and a remanent field, <i>B</i><sub>r</sub>, is left.',
  'That is why <i>B</i> does not depend only on the current, but also on what has happened to the iron before. This is hysteresis. In the experiment, a probe measures <i>B</i> while the current goes through a complete cycle. The graph of <i>B</i> against the magnetising field of the coils, <i>H</i>, is a closed curve, and its area is the energy lost as heat per unit volume.'])]

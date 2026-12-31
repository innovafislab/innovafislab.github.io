# Histéresis: los dominios del hierro, que el campo de las bobinas orienta, y el ciclo que se va recorriendo. Lo mueve af/emo-histeresis/dib.js
from mov import *
CAR='emo-histeresis'
def d(en):
    t=lambda a,b:b if en else a;o=''
    # núcleo cuadrado con un hueco arriba, con su sonda, y las bobinas
    x0,y0,x1,y1,g=30,30,130,122,20;xm=(x0+x1)/2;F_='rgba(139,152,166,.30)'
    o+=P([(xm-6,y0),(x0,y0),(x0,y1),(x1,y1),(x1,y0),(xm+6,y0),(xm+6,y0+g),(x1-g,y0+g),(x1-g,y1-g),(x0+g,y1-g),(x0+g,y0+g),(xm-6,y0+g)],None,1.6,F_,True)
    # la línea media del núcleo, l: la que da su longitud
    xa,xb,ya,yb=x0+g/2,x1-g/2,y0+g/2,y1-g/2;o+=P([(xm-6,ya),(xa,ya),(xa,yb),(xm-20,yb)],None,1.2,d='4 3')+P([(xm+20,yb),(xb,yb),(xb,ya),(xm+6,ya)],None,1.2,d='4 3')+T(xm,73,t('longitud','mean'),None,11.5)+T(xm,88,t('media, _l_','length, _l_'),None,11.5)
    for X in (x0,x1-g):
        for i in range(6):y=y0+26+i*7.6;o+=L(X-5,y+3,X+g+5,y-3,NJ,2.4)
    o+=L(xm,y0+16,xm,12,None,3)+Bc(xm,y0+13,3,RO)+T(xm+8,17,t('sonda Hall','Hall probe'),None,12.5,'start')+T(x0-8,y0+48,'_I_',NJ,15,'end')+T(xm,y1+17,t('dos bobinas','two coils'),NJ,12.5)
    # los dominios, de cerca
    o+=T(xm,y1-g/2+4.5,t('hierro','iron'),None,12)
    a=134;o+=R(24,148,140,46,GR,1.4,'rgba(139,152,166,.16)',4)+GC('dom',''.join('<g>%s</g>'%(L(-7,0,3,0,VI,2)+V(8,0,0,VI,6.5)) for i in range(18)))+T(94,208,t('dominios del hierro','domains of the iron'),VI,12.5)
    # el ciclo
    X,Y=254,96;W,H_=74,70;o+=F(X-W-8,Y,X+W+12,Y,None,1.5,7)+F(X,Y+H_+8,X,Y-H_-10,None,1.5,7)+T(X+W+8,Y+16,'_H_',NA,14)+T(X-7,Y-H_-1,'_B_',AZ,14,'end')
    o+=PA('are','','none',1,None,'',GR)+PA('cu','',AZ,2.4)+'<circle class="pu" r="0" fill="%s"/>'%RO
    o+=GC('bs',L(X-4,Y-55,X+74,Y-55,AZ,1.2,'3 3')+T(X+74,Y-62,'_B_~{s}',AZ,14,'end'),NV)+GC('br',Bc(X,Y-43.1,3.6,AZ)+T(X-8,Y-40,'_B_~{r}',AZ,14,'end'),NV)+GC('hc',Bc(X-20,Y,3.6,NA)+T(X-25,Y-8,'_H_~{c}',NA,14,'end'),NV)
    s=svg(344,214,o,t('A la izquierda, un núcleo de hierro con dos bobinas, su línea media, l, y un hueco en el que una sonda mide el campo B; debajo, los dominios del hierro. A la derecha, B frente a la excitación H: una curva cerrada, con el campo de saturación, el remanente y el coercitivo.','On the left, an iron core with two coils, its mean line, l, and a gap in which a probe measures the field B; below, the domains of the iron. On the right, B against the magnetising field H: a closed curve, with the saturation, remanent and coercive fields.'))
    return FIG(s,'his',[t('Sin corriente, cada dominio del hierro está imanado en una dirección distinta, y sus campos se anulan.','Without current, each domain of the iron is magnetised in a different direction, and their fields cancel out.'),
      t('La corriente, %s, crea una excitación, %s, que orienta los dominios, y el campo magnético, %s, crece hasta la saturación, %s.','The current, %s, creates a magnetising field, %s, that orients the domains, and the magnetic field, %s, grows up to saturation, %s.')%(it('I'),it('H'),it('B'),it('B','s')),
      t('Al quitar la corriente, muchos dominios siguen orientados. Queda un campo remanente, %s.','When the current is removed, many domains stay oriented. A remanent field, %s, is left.')%it('B','r'),
      t('Para anularlo hace falta una excitación contraria, %s. El área del ciclo, en gris, es la energía perdida.','To cancel it, an opposite magnetising field is needed, %s. The area of the cycle, in grey, is the energy lost.')%it('H','c')],3)
DIB={'':d}
EXP=[('','',['El hierro está dividido en dominios, regiones en las que todos los átomos están imanados en la misma dirección. La corriente de dos bobinas crea una excitación, <i>H</i>, que orienta los dominios de un núcleo de hierro, y el campo magnético, <i>B</i>, se multiplica. Al quitar la corriente, una parte de los dominios no vuelve a su orientación inicial.',
  'Por eso <i>B</i> no depende solo de la corriente, sino también de lo que le ha pasado antes al hierro. Es la histéresis. En la práctica, una sonda mide <i>B</i> mientras la corriente recorre un ciclo completo. La gráfica de <i>B</i> frente a <i>H</i> es una curva cerrada, y su área es la energía que se pierde en forma de calor por unidad de volumen.'],
  ['Iron is divided into domains, regions in which all the atoms are magnetised in the same direction. The current of two coils creates a magnetising field, <i>H</i>, that orients the domains of an iron core, and the magnetic field, <i>B</i>, is multiplied. When the current is removed, part of the domains do not return to their initial orientation.',
  'That is why <i>B</i> does not depend only on the current, but also on what has happened to the iron before. This is hysteresis. In the experiment, a probe measures <i>B</i> while the current goes through a complete cycle. The graph of <i>B</i> against <i>H</i> is a closed curve, and its area is the energy lost as heat per unit volume.'])]

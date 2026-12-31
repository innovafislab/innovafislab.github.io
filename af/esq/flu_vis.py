# Viscosidad del agua: el agua dentro del tubo, más lenta junto a la pared, y lo que sale con el doble de altura. Lo mueve af/vis/dib.js
from mov import *
CAR='vis'
def d(en):
    t=lambda a,b:b if en else a;o='';ya=104;y0,y1=ya-18,ya+18;x0,x1=78,262
    # depósito
    o+='<rect class="ag" x="33" y="32" width="%s" height="%s" fill="%s" opacity=".28"/>'%(x0-33,ya+20-32,AZ)+PA('ni','M33 32H%s'%(x0-1),AZ,1.6)+P([(x0,14),(x0,y0)],None,1.7)+P([(x0,y1),(x0,ya+21),(32,ya+21),(32,14)],None,1.7)
    # tubo, con el agua y sus velocidades
    o+=B(x0,y0,x1-x0,y1-y0,AZ,1,.22)+L(x0,y0,x1,y0,None,2)+L(x0,y1,x1,y1,None,2)+GC('pa',''.join(Bc(0,0,2.4,AZ) for i in range(24)))
    xv=122;V_=50;o+=PA('pe',P([(xv+V_*(1-(i/12)**2),ya+17*i/12) for i in range(-12,13)]).split('"')[1],NJ,1.6)+L(xv,y0,xv,y1,NJ,1.2)+''.join(FL('fv',xv,ya+17*i/12,xv+V_*(1-(i/12)**2),ya+17*i/12,NJ,1.7,6) for i in (-9,-4.5,0,4.5,9))
    o+=T(xv+34,y0-9,t('velocidad del agua','velocity of the water'),NJ,12.5)+K(x1-18,ya,x1-18,y1,'',None)+'<g %s>'%HA+T(x1-26,ya+14,'_r_',None,13,'end')+'</g>'+L(x1-42,ya,x1-8,ya,GR,1.2,'4 3')
    o+=K(x0,y1+13,x1,y1+13,'',None)+T((x0+x1)/2,y1+28,t('longitud del tubo, _l_','length of the tube, _l_'),None,12.5)
    o+=CO('ch',16,32,16,ya,'currentColor')+GC('th',T(-4.5,5,'_h_',None,13,'end'),TR(16,68))+PA('lh','M12 32H30',GR,1,'3 3')+L(12,ya,x0,ya,GR,1,'3 3')
    # lo que se recoge
    o+=GC('go',''.join(Bc(0,0,2.4,AZ) for i in range(8)))+'<rect class="av" x="%s" y="160" width="32" height="14" fill="%s" opacity=".28"/>'%(x1+13,AZ)+PA('nv','M%s 160H%s'%(x1+13,x1+45),AZ,1.6)+D('M%s 134V171q0 4 4 4h26q4 0 4 -4V134'%(x1+12),None,1.7)
    o+=T(52,171,t('caudal, _Q_','flow rate, _Q_'),NA,12.5)+B(98,160,140,13,GR,3,.18)+'<rect class="ba" x="98" y="160" width="126" height="13" rx="3" fill="%s"/>'%NA
    s=svg(344,180,o,t('El agua de un depósito, con una altura h, atraviesa un tubo fino de longitud l y radio r, dibujado más ancho de lo que es. En el tubo la velocidad es nula en la pared y máxima en el centro. El agua que sale se recoge en una probeta.','The water of a tank, with a height h, goes through a thin tube of length l and radius r, drawn wider than it is. In the tube the velocity is zero at the wall and greatest at the centre. The water that comes out is collected in a measuring cylinder.'))
    return FIG(s,'vis',[t('En el tubo, el agua que toca la pared está quieta y frena a la de al lado. En el centro va más deprisa.','In the tube, the water that touches the wall is at rest and slows down the water next to it. It is fastest at the centre.'),
      t('La altura del agua del depósito, %s, da la presión que la empuja. Lo que sale por segundo es el caudal, %s.','The height of the water in the tank, %s, gives the pressure that pushes it. What comes out per second is the flow rate, %s.')%(it('h'),it('Q')),
      t('Con el doble de altura, el caudal es el doble. De esa proporción se obtiene la viscosidad, %s.','With twice the height, the flow rate is twice as large. That proportion gives the viscosity, %s.')%it('μ')],2)
DIB={'':d}
EXP=[('','',['El agua de un depósito sale por un tubo largo y muy fino, y dentro del tubo unas capas de agua frenan a otras. La viscosidad, <i>μ</i>, mide ese rozamiento.',
  'Para que el agua avance hace falta una diferencia de presión entre los extremos del tubo, Δ<i>p</i>, que da la altura del agua en el depósito, <i>h</i>. El volumen de agua que sale por segundo, el caudal, <i>Q</i>, es proporcional a Δ<i>p</i>, como la corriente a la tensión en una resistencia. En la práctica se mide <i>Q</i> con distintas alturas, y de esa proporción se obtiene <i>μ</i>.'],
  ['The water of a tank comes out through a long and very thin tube, and inside the tube some layers of water slow down others. The viscosity, <i>μ</i>, measures that friction.',
  'For the water to move, a pressure difference between the ends of the tube is needed, Δ<i>p</i>, given by the height of the water in the tank, <i>h</i>. The volume of water that comes out per second, the flow rate, <i>Q</i>, is proportional to Δ<i>p</i>, like the current to the voltage in a resistor. In the experiment, <i>Q</i> is measured with different heights, and that proportion gives <i>μ</i>.'])]

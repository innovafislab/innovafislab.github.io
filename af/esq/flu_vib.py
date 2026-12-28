# Vibración de cuerdas: las ondas que van y vienen por el hilo, su suma y lo que cambia la frecuencia. Lo mueve af/vib/dib.js
from mov import *
CAR='vib'
def d(en):
    t=lambda a,b:b if en else a;o='';y,x0,x1=74,40,262
    o+=L(16,y,x0,y,None,1.6)+PA('h2','M%s %sH300'%(x1,y),None,1.6)+PA('w1','',GR,1.5,'5 4')+PA('w2','',GR,1.5,'5 4')+PA('su2',CV(lambda x:y+24*math.sin(math.pi*(x-x0)/(x1-x0)),x0,x1,40),AZ,1.6,'5 4')+PA('su',CV(lambda x:y-24*math.sin(math.pi*(x-x0)/(x1-x0)),x0,x1,40),AZ,2.4)
    cu=lambda k,x:GC(k,P([(0,1),(-13,34),(13,34)],None,1.7,'none',True),TR(x,y));o+=cu('q1',x0)+cu('q2',x1)
    o+=B(16,y+34,312,5,GR,1.5,.55)+FL('te',300,y,326,y,RO,2.4,9)+GC('tt',T(0,0,'_T_',RO,14),TR(313,y-10))+B(12,y-9,5,18,GR,1,.8)
    o+=CO('cl',x0,y+52,x1,y+52)+GC('tl',T(0,17,'_l_',NA,14),TR((x0+x1)/2,y+52))
    o+=GC('fd',F(112,36,144,36,GR,1.7,7)+F(190,36,158,36,GR,1.7,7),NV)
    o+=T(246,158,t('frecuencia, _f_','frequency, _f_') ,NA,12.5,'end')+B(254,147,78,13,GR,3,.18)+'<rect class="ba" x="254" y="147" width="30" height="13" rx="3" fill="%s"/>'%NA
    s=svg(344,166,o,t('Un hilo tenso, con tensión T, entre dos cuñas a una distancia l. Vibra entero arriba y abajo: es la suma de las ondas que van y vienen entre las cuñas.','A taut wire, with tension T, between two wedges a distance l apart. It vibrates up and down as a whole: it is the sum of the waves that go back and forth between the wedges.'))
    return FIG(s,'vib',[t('Al pulsar el hilo, la perturbación viaja a los dos lados, se refleja en las cuñas y vuelve.','When the wire is plucked, the disturbance travels both ways, is reflected at the wedges and comes back.'),
      t('Las ondas que van y vienen se suman, y el hilo entero sube y baja a la vez.','The waves that go back and forth add up, and the whole wire goes up and down at once.'),
      t('Con menos longitud, %s, o más tensión, %s, vibra más deprisa, con más frecuencia, %s.','With less length, %s, or more tension, %s, it vibrates faster, with a higher frequency, %s.')%(it('l'),it('T'),it('f'))],1)
DIB={'':d}
EXP=[('','',['Un hilo tenso se apoya en dos cuñas. Al pulsarlo, las ondas que viajan en los dos sentidos se suman y forman una onda estacionaria, en la que el hilo entero sube y baja a la vez. Es el modo fundamental.',
  'La frecuencia de la vibración, <i>f</i>, es el número de idas y vueltas de la onda en un segundo. La frecuencia aumenta si se acorta la longitud del hilo, <i>l</i>, o si se aumenta su tensión, <i>T</i>, y disminuye si el metal es más denso, porque la onda viaja más despacio. Por eso, midiendo <i>f</i> con distintas longitudes y tensiones se obtiene la densidad.'],
  ['A taut wire rests on two wedges. When it is plucked, the waves that travel in the two directions add up and form a standing wave, in which the whole wire goes up and down at once. This is the fundamental mode.',
  'The frequency of the vibration, <i>f</i>, is the number of round trips of the wave in one second. The frequency increases if the length of the wire, <i>l</i>, is reduced or its tension, <i>T</i>, is increased, and decreases if the metal is denser, because the wave travels more slowly. That is why measuring <i>f</i> with different lengths and tensions gives the density.'])]

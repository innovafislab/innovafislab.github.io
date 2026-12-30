# Vibración de cuerdas: el hilo, siempre en su modo fundamental, y cómo cambia la frecuencia con la longitud y con la tensión. Lo mueve af/vib/dib.js
# El profesor, 29 dic 2026, de la figura de antes: «Empiezas poniendo pulsos que viajan de izquierda a derecha […] eso es súper confuso. Parece que le das a pensar al alumno que tiene que medir algo ahí […] si eso es transitorio, dibuja ya […] la onda estacionaria y ya está»
from mov import *
CAR='vib'
def d(en):
    t=lambda a,b:b if en else a;o='';y,x0,x1=48,40,262;S=lambda k:CV(lambda x:y-k*24*math.sin(math.pi*(x-x0)/(x1-x0)),x0,x1,40)
    # el hilo entre las cuñas, con lo que recorre al vibrar, y el dinamómetro que lo tensa
    o+=L(16,y,x0,y,None,1.6)+PA('h2','M%s %sH300'%(x1,y),None,1.6)+PA('su2',S(-1),AZ,1.5,'5 4')+PA('su',S(1),AZ,2.4)
    cu=lambda k,x:GC(k,P([(0,1),(-13,34),(13,34)],None,1.7,'none',True)+T(0,49,t('cuña','wedge'),None,12),TR(x,y));o+=cu('q1',x0)+cu('q2',x1)
    o+=B(16,y+34,312,5,GR,1.5,.55)+FL('te',300,y,322,y,NJ,2.6,9)+T(342,y-13,t('tensión, _T_','tension, _T_'),NJ,12.5,'end')+T(151,14,t('hilo','wire'),AZ,12.5)+B(12,y-9,5,18,GR,1,.8)
    o+=CO('cl',x0,y+60,x1,y+60,'currentColor')+GC('tl',T(0,17,'_l_',None,14),TR((x0+x1)/2,y+60))
    o+=T(206,146,t('frecuencia, _f_','frequency, _f_'),NA,12.5,'end')+B(214,135,118,13,GR,3,.18)+'<rect class="ba" x="214" y="135" width="62" height="13" rx="3" fill="%s"/>'%NA
    s=svg(344,158,o,t('Un hilo tenso, con tensión T, entre dos cuñas a una distancia l. Vibra entero arriba y abajo, con los extremos quietos. La frecuencia aumenta con menos longitud y con más tensión.','A taut wire, with tension T, between two wedges a distance l apart. The whole wire vibrates up and down, with its ends at rest. The frequency increases with less length and with more tension.'))
    return FIG(s,'vib',[t('Al pulsar el hilo entre las cuñas, todo él sube y baja a la vez. Es su modo fundamental.','When the wire is plucked between the wedges, all of it goes up and down at once. It is its fundamental mode.'),
      t('Con menos longitud, %s, el hilo vibra más deprisa. La frecuencia, %s, es mayor.','With less length, %s, the wire vibrates faster. The frequency, %s, is higher.')%(it('l'),it('f')),
      t('Con más tensión, %s, la frecuencia también es mayor.','With more tension, %s, the frequency is also higher.')%it('T')],2)
DIB={'':d}
EXP=[('','',['Un hilo tenso se apoya en dos cuñas. Al pulsarlo, vibra en su modo fundamental, una onda estacionaria en la que el hilo entero sube y baja a la vez, con los extremos quietos.',
  'La frecuencia de la vibración, <i>f</i>, es el número de veces que el hilo sube y baja en un segundo. La frecuencia aumenta si se acorta la longitud del hilo, <i>l</i>, o si se aumenta su tensión, <i>T</i>, y es menor cuanto más denso es el metal. Por eso, midiendo <i>f</i> con distintas longitudes y tensiones se obtiene la densidad.'],
  ['A taut wire rests on two wedges. When it is plucked, it vibrates in its fundamental mode, a standing wave in which the whole wire goes up and down at once, with its ends at rest.',
  'The frequency of the vibration, <i>f</i>, is the number of times the wire goes up and down in one second. The frequency increases if the length of the wire, <i>l</i>, is reduced or its tension, <i>T</i>, is increased, and is lower the denser the metal. That is why measuring <i>f</i> with different lengths and tensions gives the density.'])]

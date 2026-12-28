# Vibración de cuerdas: el hilo entre las dos cuñas, en su modo fundamental
from esq import *
CAR='vib'
def d(en):
    t=lambda a,b:b if en else a;o='';y,x0,x1=82,66,262
    o+=L(16,y,x0,y,None,1.6)+L(x1,y,300,y,None,1.6)
    for s,ds,w in ((1,None,2.2),(-1,'5 4',1.6)):o+=P([(x0+(x1-x0)*i/40,y-s*24*math.sin(math.pi*i/40)) for i in range(41)],AZ,w,'none',False,ds)
    for x in (x0,x1):o+=P([(x,y+1),(x-13,y+34),(x+13,y+34)],None,1.7,'none',True)
    o+=B(16,y+34,312,5,GR,1.5,.55)+F(300,y,332,y,RO,2.4,9)+T(318,y-10,'_T_',RO,14)+B(12,y-9,5,18,GR,1,.8)
    o+=K(x0,y+54,x1,y+54,'_l_',NA,0,17)
    # las dos ondas que van y vienen
    o+=F(120,34,150,34,None,1.6,7)+F(208,34,178,34,None,1.6,7)+T(164,20,t('ondas que van y vienen','waves going back and forth'),None,13)
    return svg(344,156,o,t('Un hilo tenso, con tensión T, entre dos cuñas a una distancia l. Vibra entero arriba y abajo: es la suma de las ondas que van y vienen entre las cuñas.','A taut wire, with tension T, between two wedges a distance l apart. It vibrates up and down as a whole: it is the sum of the waves that go back and forth between the wedges.'))
DIB={'':d}
EXP=[('','',['Un hilo tenso se apoya en dos cuñas. Al pulsarlo, la perturbación viaja hacia los dos lados, se refleja en las cuñas y vuelve. Las ondas que viajan en los dos sentidos se suman y forman una onda estacionaria, en la que el hilo entero sube y baja a la vez. Es el modo fundamental.',
  'La frecuencia de la vibración, <i>f</i>, es el número de idas y vueltas de la onda en un segundo. La frecuencia aumenta si se acorta la longitud del hilo, <i>l</i>, o si se aumenta su tensión, <i>T</i>, y disminuye si el metal es más denso, porque la onda viaja más despacio. Por eso, midiendo <i>f</i> con distintas longitudes y tensiones se obtiene la densidad.'],
  ['A taut wire rests on two wedges. When it is plucked, the disturbance travels to both sides, is reflected at the wedges and comes back. The waves that travel in the two directions add up and form a standing wave, in which the whole wire goes up and down at once. This is the fundamental mode.',
  'The frequency of the vibration, <i>f</i>, is the number of round trips of the wave in one second. The frequency increases if the length of the wire, <i>l</i>, is reduced or its tension, <i>T</i>, is increased, and decreases if the metal is denser, because the wave travels more slowly. That is why measuring <i>f</i> with different lengths and tensions gives the density.'])]

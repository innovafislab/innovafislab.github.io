# Ondas sonoras: el diapasón que vibra, el aire que lleva la vibración al micrófono y los batidos de dos a la vez. Lo mueve af/ond/dib.js
from mov import *
CAR='ond'
def dia(k,X,c=None,n=''):return GC(k,PA('ba','M%s 30V94a16 16 0 0 0 32 0V30H%sV94a9 9 0 0 1 -18 0V30Z'%(f(X-16),f(X+9)),c,1.6)+R(X-3.5,110,7,24,c,1.6,'none',1)+R(X-24,134,48,18,c,1.7,'none',2)+T(X,147.500,n,c,12.5,'middle',True))
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=dia('d1',46,AZ,'A')+dia('d2',104,RO,'B')
    o+=K(16,30,16,110,'_L_',None,-8,5)+L(13,30,28,30,GR,1,'3 3')+L(13,110,30,110,GR,1,'3 3')+Ke(55,18,62,18,'_b_',84,22,None,10)
    # el aire, hasta el micrófono
    o+=GC('ai',GC('pu',''.join(Bc(82+8.6*(i%26),40+11*(i//26),1.9,GR) for i in range(130)))+T(190,24,t('aire','air'),None,12.5)+R(311,48,16,28,None,1.7,'none',8)+L(319,76,319,96,None,1.7)+T(304,112,t('micrófono','microphone'),None,12.5),NV)
    # las dos ondas y la suma, que es lo que capta el micrófono
    x,W=148,186;o+=GC('ve','<rect class="vb" x="%s" y="22" width="20" height="122" rx="3" fill="%s" opacity=".22"/>'%(x+W/2-10,AM)+GC('v1',T(0,157,t('a la par','in step'),AM,12.5))+GC('v2',T(0,157,t('al revés','opposite'),AM,12.5)),NV)
    o+=GC('do',L(x,48,x+W,48,GR,1)+PA('o1',CV(lambda u:48-15*math.sin(2*math.pi*11*(u-x)/W),x,x+W,240),AZ,1.5)+PA('o2',CV(lambda u:48-15*math.sin(2*math.pi*9*(u-x)/W),x,x+W,240),RO,1.5)+T(x+W/2,16,t('las dos ondas','the two waves'),None,12.5))
    o+=PA('ej','M%s 112H%s'%(x,x+W),GR,1)+PA('su',CV(lambda u:112-14*(math.sin(2*math.pi*11*(u-x)/W)+math.sin(2*math.pi*9*(u-x)/W)),x,x+W,240),None,1.5)
    o+=GC('bt',K(x+W/4,150,x+3*W/4,150,t('un batido','one beat'),None,0,16)+L(x+W/4,104,x+W/4,155,GR,1,'3 3')+L(x+3*W/4,104,x+3*W/4,155,GR,1,'3 3'))+GC('ts',T(x+W/2,78,t('la suma, en el micrófono','the sum, at the microphone'),None,12.5))+GC('tm',T(190,166,t('lo que capta el micrófono','what the microphone picks up'),None,12.5),NV)
    s=svg(344,172,o,t('Dos diapasones parecidos, de barras de longitud L y grosor b, que se abren y se cierran al vibrar. A la derecha, las dos ondas de sonido y su suma, que sube y baja de intensidad: cada subida y bajada es un batido.','Two similar tuning forks, with prongs of length L and thickness b, which open and close as they vibrate. On the right, the two sound waves and their sum, which rises and falls in intensity: each rise and fall is a beat.'))
    return FIG(s,'ond',[t('Las barras del diapasón vibran, y el aire lleva la vibración hasta el micrófono. Es el sonido.','The prongs of the fork vibrate, and the air carries the vibration to the microphone. This is sound.'),
      t('Dos diapasones parecidos, A y B, suenan a la vez. Cuando sus ondas van a la par, se refuerzan.','Two similar forks, A and B, sound at once. When their waves are in step, they reinforce each other.'),
      t('Cuando sus ondas van al revés, se anulan. El sonido sube y baja de intensidad. Son los batidos.','When their waves are opposite, they cancel out. The sound rises and falls in intensity. These are the beats.')],2)
DIB={'':d}
EXP=[('','',['Al golpear un diapasón, sus dos barras se abren y se cierran con una frecuencia, <i>f</i>. La frecuencia depende de la longitud de las barras, <i>L</i>, de su grosor, <i>b</i>, y de la rigidez del metal, que se mide con el módulo de Young, <i>E</i>. El sonido es la onda de presión con la que el aire transmite esa vibración.',
  'Si suenan a la vez dos diapasones de frecuencias parecidas, las dos ondas llegan al micrófono unas veces en fase, y se refuerzan, y otras veces en oposición, y se anulan. Son los batidos.'],
  ['When a tuning fork is struck, its two prongs open and close with a frequency, <i>f</i>. The frequency depends on the length of the prongs, <i>L</i>, on their thickness, <i>b</i>, and on the stiffness of the metal, which is measured with Young’s modulus, <i>E</i>. Sound is the pressure wave with which the air carries that vibration.',
  'If two tuning forks of similar frequencies sound at once, the two waves reach the microphone sometimes in phase, and reinforce each other, and sometimes in antiphase, and cancel out. These are the beats.'])]

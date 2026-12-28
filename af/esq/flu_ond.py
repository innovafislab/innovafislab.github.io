# Ondas sonoras: un diapasón que vibra y los batidos de dos a la vez
from esq import *
CAR='ond'
def d(en):
    t=lambda a,b:b if en else a;o='';X=62
    # diapasón: dos barras de grueso b y longitud L, con lo que se abren al vibrar
    o+=D('M%s 28V96a16 16 0 0 0 32 0V28'%f(X-16),None,1.2,'none')+D('M%s 28H%sV96a9 9 0 0 0 18 0V28H%sV96a16 16 0 0 1 -32 0Z'%(f(X-16),f(X-9),f(X+16)),None,1.6,'none')
    o+=R(X-3.5,112,7,26,None,1.6,'none',1)+R(X-34,138,68,20,None,1.7,'none',2)
    for s in (-1,1):o+=D('M%s 96Q%s 66 %s 30'%(f(X+s*16),f(X+s*17),f(X+s*26)),AZ,1.4,'none','4 3')
    o+=K(16,28,16,112,'_L_',NA,-9,5)+L(16,28,X-18,28,NA,1,'3 3')+L(16,112,X-6,112,NA,1,'3 3')
    o+=Ke(X+9,16,X+16,16,'_b_',X+38,20,NA,11)
    # los batidos
    x,y,w=138,84,196;n=26;m=3;N=int(w*2);o+=L(x,y,x+w,y,GR,1)
    o+=P([(x+i/2,y-34*math.sin(math.pi*m*i/N)*math.sin(2*math.pi*n*i/N)) for i in range(N+1)],AZ,1.3)
    o+=K(x+w/m,y+52,x+2*w/m,y+52,t('un batido','one beat'),NA,0,18)+L(x+w/m,y+8,x+w/m,y+57,NA,1,'3 3')+L(x+2*w/m,y+8,x+2*w/m,y+57,NA,1,'3 3')
    o+=T(x+w/2,34,t('dos diapasones a la vez','two forks at once'),None,13)
    return svg(344,166,o,t('A la izquierda, un diapasón: dos barras de longitud L y grosor b que se abren y se cierran al vibrar. A la derecha, el sonido de dos diapasones a la vez, que sube y baja de intensidad: cada subida y bajada es un batido.','On the left, a tuning fork: two prongs of length L and thickness b that open and close as they vibrate. On the right, the sound of two forks at once, which rises and falls in intensity: each rise and fall is a beat.'))
DIB={'':d}
EXP=[('','',['Al golpear un diapasón, sus dos barras se abren y se cierran con una frecuencia, <i>f</i>. La frecuencia depende de la longitud de las barras, <i>L</i>, de su grosor, <i>b</i>, y de la rigidez del metal, que se mide con el módulo de Young, <i>E</i>. El aire transmite la vibración hasta un micrófono como una onda de presión, el sonido.',
  'Si suenan a la vez dos diapasones de frecuencias parecidas, las dos ondas llegan al micrófono unas veces en fase, y se refuerzan, y otras veces en oposición, y se anulan. El sonido sube y baja de intensidad. Son los batidos.'],
  ['When a tuning fork is struck, its two prongs open and close with a frequency, <i>f</i>. The frequency depends on the length of the prongs, <i>L</i>, on their thickness, <i>b</i>, and on the stiffness of the metal, which is measured with Young’s modulus, <i>E</i>. The air carries the vibration to a microphone as a pressure wave, the sound.',
  'If two tuning forks of similar frequencies sound at once, the two waves reach the microphone sometimes in phase, and reinforce each other, and sometimes in antiphase, and cancel out. The sound rises and falls in intensity. These are the beats.'])]

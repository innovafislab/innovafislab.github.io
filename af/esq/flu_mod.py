# Modos normales de una cuerda: los tres primeros, uno detrás de otro, sin lo que pasa antes de que se formen. Lo usa también fai_cue, con M en vez de m. Lo mueve common/cua_cue.js
from mov import *
CAR='mod'
# on, para la asignatura que da ondas: en cada vientre cabe media longitud de onda
def modos(en,m='_m_',k='mdf',on=1):
    t=lambda a,b:b if en else a;o='';y,x0,x1=82,46,276
    # la envolvente, la cuerda, los nodos y los vientres
    o+=PA('env','','none',1,None,'','%s'%AZ)+L(x0,y,x1,y,GR,1,'3 3')+PA('cue','',AZ,2.4)+''.join(GC('no',Bc(0,0,3.6,RO),NV) for i in range(4))
    # vibrador, polea y pesa
    o+=GC('vi',L(0,0,0,24,None,2.4),TR(x0,y))+R(x0-21,y+30,42,22,None,1.7,'none',3)+T(x0,y+67,t('vibrador','vibrator'),None,12.5)+C(x1+4,y+13,13,None,1.7)+Bc(x1+4,y+13,2.2,'currentColor')+L(x1+17,y+13,x1+17,y+36,None,1.4)+B(x1+5,y+36,24,20,PZ,2)+T(x1+17,y+51,m,'#fff',13)+T(x1+24,y+4,t('polea','pulley'),None,12.5,'start')
    o+=K(x0,20,x1,20,'_L_',None,0,-5)+L(x0,24,x0,y-6,GR,1,'3 3')+L(x1,24,x1,y-4,GR,1,'3 3')
    o+=GC('tn',T(0,0,t('nodo','node'),RO,12.5),NV)+GC('tv',T(0,0,t('vientre','antinode'),AZ,12.5),NV)+(GC('lo',CO('lc',0,0,60,0,'currentColor',1.3,6)+GC('lt',T(0,0,'_λ_/2',None,12.5)),NV) if on else '')
    # la frecuencia del vibrador, y el modo
    o+=T(94,y+67,t('frecuencia del vibrador','frequency of the vibrator'),NJ,12.5,'start')+L(94,y+78,276,y+78,GR,3)+''.join(L(94+52*q,y+73,94+52*q,y+83,GR,1.4)+T(94+52*q,y+98,('' if q==1 else str(q))+'_f_~{1}',NJ,13) for q in (1,2,3))+GC('fr',Bc(0,0,5.5,NJ),TR(146,y+78))
    o+=''.join(GC('n%d'%q,T(318,y+98,'_n_ = %d'%q,None,13.5),'' if q==1 else NV) for q in (1,2,3))
    s=svg(344,184,o,t('Un vibrador mueve un extremo de una cuerda de longitud L; el otro pasa por una polea y de él cuelga una masa. Con las frecuencias f1, 2 f1 y 3 f1, la cuerda forma uno, dos y tres vientres separados por nodos.','A vibrator moves one end of a string of length L; the other goes over a pulley and a mass hangs from it. With the frequencies f1, 2 f1 and 3 f1, the string forms one, two and three antinodes separated by nodes.'))
    N=lambda q:'<i>n</i>&nbsp;=&nbsp;%d'%q;F1=it('f','1')
    return FIG(s,k,[t('Con la frecuencia %s, toda la cuerda se mueve a la vez y forma un vientre. Es el modo %s.','At the frequency %s, the whole string moves together and forms one antinode. It is the mode %s.')%(F1,N(1)),
      t('Con el doble, 2&nbsp;%s, forma dos vientres y, entre ellos, un punto quieto, un nodo. Es el modo %s.','At twice that, 2&nbsp;%s, it forms two antinodes and, between them, a still point, a node. It is the mode %s.')%(F1,N(2)),
      t('Con el triple, 3&nbsp;%s, forma tres. En el modo %s hay %s vientres iguales.','At three times that, 3&nbsp;%s, it forms three. In the mode %s there are %s equal antinodes.')%(F1,it('n'),it('n'))],2)
DIB={'':modos}
EXP=[('','',['Un vibrador mueve arriba y abajo un extremo de una cuerda tensa, con la frecuencia que se elige. Con casi todas las frecuencias, la cuerda apenas se mueve. Con unas pocas, la amplitud crece mucho y la cuerda forma una onda estacionaria. Es una resonancia.',
  'Cada una de esas formas de vibrar es un modo normal. En el modo <i>n</i>, en la longitud de la cuerda, <i>L</i>, caben <i>n</i> medias longitudes de onda, <i>λ</i>/2. La amplitud crece porque la onda que produce el vibrador y la que vuelve reflejada en la polea se refuerzan.'],
  ['A vibrator moves one end of a taut string up and down, at the chosen frequency. At almost every frequency, the string hardly moves. At a few of them, the amplitude grows a lot and the string forms a standing wave. This is a resonance.',
  'Each of those ways of vibrating is a normal mode. In the mode <i>n</i>, <i>n</i> half wavelengths, <i>λ</i>/2, fit in the length of the string, <i>L</i>. The amplitude grows because the wave that the vibrator produces and the one that comes back, reflected at the pulley, reinforce each other.'])]

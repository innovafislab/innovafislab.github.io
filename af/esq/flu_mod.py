# Modos normales de una cuerda: los tres primeros, uno detrás de otro, sin lo que pasa antes de que se formen. Lo usa también fai_cue, con M en vez de m. Lo mueve common/cua_cue.js
from mov import *
CAR='mod'
def modos(en,m='_m_',k='mdf'):
    t=lambda a,b:b if en else a;o='';y,x0,x1=82,46,276
    # la envolvente, la cuerda, los nodos y los vientres
    o+=PA('env','','none',1,None,'','%s'%AZ)+L(x0,y,x1,y,GR,1,'3 3')+PA('cue','',AZ,2.4)+''.join(GC('no',Bc(0,0,3.4,NA),NV) for i in range(4))
    # vibrador, polea y pesa
    o+=GC('vi',L(0,0,0,24,None,2.4),TR(x0,y))+R(x0-21,y+30,42,22,None,1.7,'none',3)+T(x0,y+67,t('vibrador','vibrator'),None,12.5)+C(x1+4,y+13,13,None,1.7)+Bc(x1+4,y+13,2.2,'currentColor')+L(x1+17,y+13,x1+17,y+36,None,1.4)+B(x1+5,y+36,24,20,NA,2,.9)+T(x1+17,y+51,m,'#fff',13)
    o+=K(x0,24,x1,24,'_L_',NA,0,-5)+L(x0,28,x0,y-30,NA,1,'3 3')+L(x1,28,x1,y-4,NA,1,'3 3')
    o+=GC('tn',T(0,0,t('nodo','node'),NA,12.5),NV)+GC('tv',T(0,0,t('vientre','antinode'),AZ,12.5),NV)
    # la frecuencia del vibrador
    o+=T(94,y+67,t('frecuencia','frequency'),None,12.5,'start')+L(94,y+78,276,y+78,GR,3)+''.join(L(94+52*q,y+73,94+52*q,y+83,GR,1.4)+T(94+52*q,y+98,('' if q==1 else str(q))+'_f_~{1}',NA,13) for q in (1,2,3))+GC('fr',Bc(0,0,5.5,AZ),TR(120,y+78))
    s=svg(344,184,o,t('Un vibrador mueve un extremo de una cuerda de longitud L; el otro pasa por una polea y de él cuelga una masa. Con las frecuencias f1, 2 f1 y 3 f1, la cuerda forma uno, dos y tres vientres separados por nodos.','A vibrator moves one end of a string of length L; the other goes over a pulley and a mass hangs from it. With the frequencies f1, 2 f1 and 3 f1, the string forms one, two and three antinodes separated by nodes.'))
    N=lambda q:'<i>n</i>&nbsp;=&nbsp;%d'%q
    return FIG(s,k,[t('Con la frecuencia %s, la cuerda forma un solo vientre. Es el modo %s.','At the frequency %s, the string forms a single antinode. It is the mode %s.')%(it('f','1'),N(1)),
      t('Con el doble, 2&nbsp;%s, el modo %s, con dos vientres y un nodo entre ellos.','At twice that, 2&nbsp;%s, the mode %s, with two antinodes and a node between them.')%(it('f','1'),N(2)),
      t('Con el triple, 3&nbsp;%s, el modo %s. En cada modo, la cuerda se divide en %s partes iguales.','At three times, 3&nbsp;%s, the mode %s. In each mode, the string is divided into %s equal parts.')%(it('f','1'),N(3),it('n'))],2)
DIB={'':modos}
EXP=[('','',['Un vibrador mueve arriba y abajo un extremo de una cuerda tensa, con la frecuencia que se elige. Con casi todas las frecuencias, la cuerda apenas se mueve. Con unas pocas, la amplitud crece mucho y la cuerda forma una onda estacionaria, con vientres separados por puntos quietos, los nodos. Es una resonancia.',
  'Cada una de esas formas de vibrar es un modo normal. En el modo <i>n</i>, la cuerda tiene <i>n</i> vientres, y en su longitud, <i>L</i>, caben <i>n</i> medias longitudes de onda. La amplitud crece porque la onda que produce el vibrador y la que vuelve reflejada en la polea se refuerzan.'],
  ['A vibrator moves one end of a taut string up and down, at the chosen frequency. At almost every frequency, the string hardly moves. At a few of them, the amplitude grows a lot and the string forms a standing wave, with antinodes separated by still points, the nodes. This is a resonance.',
  'Each of those ways of vibrating is a normal mode. In the mode <i>n</i>, the string has <i>n</i> antinodes, and <i>n</i> half wavelengths fit in its length, <i>L</i>. The amplitude grows because the wave that the vibrator produces and the one that comes back, reflected at the pulley, reinforce each other.'])]

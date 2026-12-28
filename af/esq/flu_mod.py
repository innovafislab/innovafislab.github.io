# Modos normales de una cuerda: fuera de resonancia casi no se mueve; con las frecuencias de los modos, sí. Lo usa también fai_cue, con M en vez de m. Lo mueve common/cua_cue.js
from mov import *
CAR='mod'
def modos(en,m='_m_',k='mdf',fr=None):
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
    return FIG(s,k,[t(*(fr or ('Con casi todas las frecuencias, las ondas de ida y las de vuelta no se refuerzan.','At almost every frequency, the outgoing and the returning waves do not reinforce each other.'))),
      t('Con una frecuencia, %s, la amplitud crece mucho. Es el modo %s, con un solo vientre.','At one frequency, %s, the amplitude grows a lot. It is the mode %s, with a single antinode.')%(it('f','1'),N(1)),
      t('Con el doble aparece el modo %s, con dos vientres y un nodo entre ellos.','At twice that frequency there is the mode %s, with two antinodes and a node between them.')%N(2),
      t('Con el triple, el modo %s. En cada modo, la cuerda se divide en %s partes iguales.','At three times, the mode %s. In each mode, the string is divided into %s equal parts.')%(N(3),it('n'))],2)
DIB={'':modos}
EXP=[('','',['Un vibrador mueve arriba y abajo un extremo de una cuerda tensa y produce una onda, que viaja por la cuerda, se refleja en la polea y vuelve. Con casi todas las frecuencias, las ondas de ida y las de vuelta no se refuerzan, y la cuerda apenas se mueve.',
  'Las ondas se refuerzan cuando en la longitud de la cuerda, <i>L</i>, cabe un número entero, <i>n</i>, de medias longitudes de onda. La cuerda forma entonces una onda estacionaria, con <i>n</i> vientres separados por puntos quietos, los nodos. Es una resonancia, y cada forma de vibrar es un modo normal.'],
  ['A vibrator moves one end of a taut string up and down and produces a wave, which travels along the string, is reflected at the pulley and comes back. At almost every frequency, the outgoing and the returning waves do not reinforce each other, and the string hardly moves.',
  'The waves reinforce each other when a whole number, <i>n</i>, of half wavelengths fits in the length of the string, <i>L</i>. The string then forms a standing wave, with <i>n</i> antinodes separated by still points, the nodes. This is a resonance, and each way of vibrating is a normal mode.'])]

# Modos normales de una cuerda (Física Aplicada): el dibujo de af/esq/flu_mod.py, con la masa que cuelga, M, como en su ficha. Esta asignatura no da ondas, así que el texto habla de resonancia
from mov import *
from flu_mod import modos
CAR='fai-cue'
DIB={'':lambda en:modos(en,'_M_','mda',0)}
EXP=[('','',['Un vibrador mueve arriba y abajo un extremo de una cuerda tensa, con la frecuencia que se elige. Con casi todas las frecuencias, la cuerda apenas se mueve. Con unas pocas frecuencias, los empujes del vibrador llegan siempre a favor del movimiento, y la amplitud crece mucho. Es una resonancia.',
  'Esas frecuencias son las de los modos normales de la cuerda, las formas de oscilar en las que todos sus puntos llevan la misma frecuencia. La frecuencia de cada modo depende de la longitud de la cuerda, <i>L</i>, de su tensión, debida a la masa <i>M</i> que cuelga del otro extremo, y de su masa por unidad de longitud, <i>μ</i>. Por eso, midiendo las frecuencias se obtiene <i>μ</i>.'],
  ['A vibrator moves one end of a taut string up and down, at the chosen frequency. At almost every frequency, the string hardly moves. At a few frequencies, the pushes of the vibrator always arrive in the direction of the motion, and the amplitude grows a lot. This is a resonance.',
  'Those frequencies are the ones of the normal modes of the string, the ways of oscillating in which all its points have the same frequency. The frequency of each mode depends on the length of the string, <i>L</i>, on its tension, due to the mass <i>M</i> that hangs from the other end, and on its mass per unit length, <i>μ</i>. That is why measuring the frequencies gives <i>μ</i>.'])]

# Muelle (Física Aplicada): el dibujo de af/esq/fis_hoo.py, con un caso más, el de la masa adicional, m0. Lo mueve af/fai-hoo/dib.js
from mov import *
from fis_hoo import oscila
CAR='fai-hoo'
DIB={'':lambda en:oscila(en,'hka',1)}
EXP=[('','',['Una masa, <i>m</i>, cuelga de un muelle. Al separarla de su posición de equilibrio y soltarla, el muelle ejerce una fuerza recuperadora proporcional a la separación, según la ley de Hooke, y la masa oscila con un movimiento armónico simple.',
  'El periodo de la oscilación, <i>T</i>, no depende de la amplitud. Aumenta con la masa que se mueve y disminuye con la constante elástica del muelle, <i>k</i>, que mide su rigidez. Por eso, midiendo el periodo con varias masas se obtienen <i>k</i> y la masa adicional, <i>m</i><sub>0</sub>, la que oscila con las pesas.'],
  ['A mass, <i>m</i>, hangs from a spring. When it is moved away from its equilibrium position and released, the spring exerts a restoring force proportional to the displacement, according to Hooke’s law, and the mass oscillates in simple harmonic motion.',
  'The period of the oscillation, <i>T</i>, does not depend on the amplitude. It increases with the mass that moves and decreases with the elastic constant of the spring, <i>k</i>, which measures its stiffness. That is why measuring the period with several masses gives <i>k</i> and the additional mass, <i>m</i><sub>0</sub>, the one that oscillates with the weights.'])]

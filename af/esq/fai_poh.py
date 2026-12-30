# Péndulo de Pohl (Física Aplicada): los dibujos de af/esq/mec_poh.py; en la parte 2, los máximos x0, x1, x2… Lo mueve common/cua_poh.js
from mov import *
from mec_poh import p1,p2,A1,I1,F2
CAR='fai-poh'
DIB={'p1':lambda en:p1(en,'_x_','pf1',VE),'p2':lambda en:p2(en,1,'pf2')}
EXP=[('pp pp1','p1',[A1,'En esta parte, la rueda oscila libremente, con un movimiento armónico simple. El periodo propio, <i>T</i><sub>0</sub>, depende de la rigidez del muelle y del momento de inercia de la rueda, pero no de la desviación inicial. Del periodo se obtiene la frecuencia propia, <i>ω</i><sub>0</sub>.'],
  [I1,'In this part, the wheel oscillates freely, in simple harmonic motion. The natural period, <i>T</i><sub>0</sub>, depends on the stiffness of the spring and on the moment of inertia of the wheel, but not on the initial deflection. The period gives the natural frequency, <i>ω</i><sub>0</sub>.']),
 ('pp pp2','p2',[A1,F2[0]+' Por eso cada máximo, <i>x<sub>n</sub></i>, es menor que el anterior, siempre en la misma proporción.',
  'El decremento logarítmico, <i>δ</i>, mide lo que disminuye el máximo en una oscilación, y el ritmo de amortiguamiento, <i>γ</i>, la fracción de la energía que se pierde por segundo. El factor de calidad, <i>Q</i>, es mayor cuantas más oscilaciones da la rueda antes de pararse.'],
  [I1,F2[1]+' That is why each maximum, <i>x<sub>n</sub></i>, is smaller than the previous one, always in the same proportion.',
  'The logarithmic decrement, <i>δ</i>, measures how much the maximum decreases in one oscillation, and the damping rate, <i>γ</i>, the fraction of the energy lost per second. The quality factor, <i>Q</i>, is greater the more oscillations the wheel makes before it stops.'])]

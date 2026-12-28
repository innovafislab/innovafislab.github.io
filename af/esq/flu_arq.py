# Principio de Arquímedes (Acústica y Fluidos): la misma esfera, en el aire y en el agua. El dibujo es el de Física (fis_arq.py), con las letras de esta ficha. Lo mueve af/arq/dib.js
from mov import *
from fis_arq import esfera
CAR='arq'
DIB={'':lambda en:esfera(en,'ar1','w','F')}
EXP=[('','',['La presión de un líquido aumenta con la profundidad, así que el agua empuja un cuerpo sumergido con más fuerza por debajo que por arriba. La resultante, el empuje, es igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.',
  'En la práctica, una esfera cuelga de un dinamómetro, que marca su peso, <i>w</i>, fuera del agua, y un peso aparente menor, <i>F</i>, dentro. Las cinco esferas que se usan son de distinto metal y casi del mismo volumen, así que reciben casi el mismo empuje, y con él se obtiene la densidad del agua.'],
  ['The pressure of a liquid increases with depth, so water pushes a submerged body harder from below than from above. The resultant, the buoyant force, is equal to the weight of the water displaced by the body. This is Archimedes’ principle.',
  'In the experiment, a sphere hangs from a dynamometer, which reads its weight, <i>w</i>, out of the water, and a smaller apparent weight, <i>F</i>, in it. The five spheres used are of different metals and almost the same volume, so they receive almost the same buoyant force, which gives the density of the water.'])]

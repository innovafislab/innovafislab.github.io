# Principio de Arquímedes (Acústica y Fluidos): la misma esfera, en el aire y en el agua. El dibujo es el de Física (fis_arq.py), con las letras de esta ficha. Lo mueve af/arq/dib.js
from mov import *
from fis_arq import esfera
CAR='arq'
DIB={'':lambda en:esfera(en,'ar1','w','F',None,AZ)}
EXP=[('','',['La presión del agua aumenta con la profundidad. Por eso empuja hacia arriba un cuerpo sumergido, con una fuerza, el empuje, <i>E</i>, igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.',
  'En la práctica, una esfera cuelga de un dinamómetro, que marca su peso, <i>w</i>, fuera del agua, y un peso aparente menor, <i>F</i>, dentro. Las cinco esferas que se usan son de distinto metal y casi del mismo volumen, así que reciben casi el mismo empuje, y con él se obtiene la densidad del agua.'],
  ['The pressure of water increases with depth. That is why it pushes a submerged body upwards, with a force, the buoyant force, <i>E</i>, equal to the weight of the water that the body displaces. This is Archimedes’ principle.',
  'In the experiment, a sphere hangs from a dynamometer, which reads its weight, <i>w</i>, out of the water, and a smaller apparent weight, <i>F</i>, in it. The five spheres used are of different metals and almost the same volume, so they receive almost the same buoyant force, which gives the density of the water.'])]

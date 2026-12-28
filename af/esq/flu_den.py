# Densidad y temperatura: la balanza de Mohr, con el flotador dentro del líquido, y la densidad, que baja al calentar
from esq import *
CAR='den'
def d(en):
    t=lambda a,b:b if en else a;o='';yb=48
    # tubo con el líquido, flotador y termómetro
    o+=VA(24,86,42,82,64)+L(38,yb,38,112,None,1.2)+R(33,112,10,34,NA,1.8,'none',5)+B(33,112,10,34,NA,5,.25)
    o+=F(55,146,55,114,AZ,2.2,8)+T(74,144,t('empuje','buoyant force'),AZ,13,'start')
    # brazo, cruz y pie
    o+=L(30,yb,186,yb,None,2.4)+P([(134,yb+2),(128,yb+14),(140,yb+14)],None,1.6,'none',True)+L(134,yb+14,134,164,None,2.4)+L(112,165,156,165,None,2.4)+B(172,yb-8,16,16,GR,2,.8)
    # las dos pesas
    o+=L(62,yb,62,yb+8,NA,1.5)+B(54,yb+8,16,15,NA,2,.9)+L(98,yb,98,yb+7,NA,1.5)+B(93.5,yb+7,9,9,NA,1.5,.9)+T(80,yb-12,t('pesas','weights'),NA,13)
    o+=T(74,122,t('flotador','float'),NA,13,'start')
    # densidad y temperatura
    x,y=228,142;o+=F(x,y,330,y,None,1.5,7)+F(x,y,x,44,None,1.5,7)+T(x-11,56,'_ρ_',None,14)+T(326,y+18,'_T_',None,14)+L(x+12,64,316,120,NA,2.4)
    return svg(344,178,o,t('De un brazo de la balanza cuelga un flotador dentro del líquido, que lo empuja hacia arriba. Dos pesas sobre ese brazo lo equilibran. A la derecha, la densidad disminuye al subir la temperatura.','A float hangs from one arm of the balance inside the liquid, which pushes it upwards. Two weights on that arm balance it. On the right, the density decreases as the temperature rises.'))
DIB={'':d}
EXP=[('','',['Al calentar un líquido, sus moléculas se agitan más y se separan. La misma masa de líquido ocupa más volumen, y su densidad, <i>ρ</i>, disminuye. El coeficiente de dilatación, <i>α</i>, es la fracción en que aumenta el volumen por cada grado.',
  'En la práctica se mide la densidad a varias temperaturas, <i>T</i>, con una balanza de Mohr. De un brazo de la balanza cuelga un flotador, y el líquido lo empuja hacia arriba con una fuerza proporcional a <i>ρ</i>. Ese empuje se equilibra con dos pesas que se mueven por el brazo.'],
  ['When a liquid is heated, its molecules move more and draw apart. The same mass of liquid takes up more volume, and its density, <i>ρ</i>, decreases. The expansion coefficient, <i>α</i>, is the fraction by which the volume increases for each degree.',
  'In the experiment, the density is measured at several temperatures, <i>T</i>, with a Mohr balance. A float hangs from one arm of the balance, and the liquid pushes it upwards with a force proportional to <i>ρ</i>. That buoyant force is balanced with two weights that move along the arm.'])]

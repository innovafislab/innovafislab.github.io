# Densidad y temperatura: la balanza de Mohr, con el flotador dentro del líquido, y las moléculas del líquido, frío y caliente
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
    # las mismas moléculas, en frío y en caliente
    J=((.8,-.6),(-.7,.9),(.2,.7),(-.9,-.3),(.6,.5),(-.2,-.9),(.9,.1),(-.5,.6),(.1,-.8),(.7,.8),(-.8,-.7),(.4,-.2),(-.3,.4),(.9,-.5),(-.6,.2),(.3,.9))
    for x,w,c,n,r in ((206,46,AZ,t('frío','cold'),t('_ρ_ mayor','higher _ρ_')),(268,68,RO,t('caliente','hot'),t('_ρ_ menor','lower _ρ_'))):
        g=w/4;o+=R(x,124-w,w,w,None,1.6,'none',3)+''.join(Bc(x+g*(i%4+.5)+J[i][0]*g*.16,124-g*(i//4+.5)+J[i][1]*g*.16,3.4,c,.9) for i in range(16))+T(x+w/2,142,n,c,13)+T(x+w/2,161,r,None,13)
    o+=T(270,34,t('la misma masa','the same mass'),None,13)
    return svg(344,178,o,t('De un brazo de la balanza cuelga un flotador dentro del líquido, que lo empuja hacia arriba. Dos pesas sobre ese brazo lo equilibran. A la derecha, la misma masa de líquido ocupa más volumen en caliente, y su densidad es menor.','A float hangs from one arm of the balance inside the liquid, which pushes it upwards. Two weights on that arm balance it. On the right, the same mass of liquid takes up more volume when hot, and its density is lower.'))
DIB={'':d}
EXP=[('','',['Al calentar un líquido, sus moléculas se agitan más y se separan. La misma masa de líquido ocupa más volumen, y su densidad, <i>ρ</i>, disminuye. El coeficiente de dilatación, <i>α</i>, es la fracción en que aumenta el volumen por cada grado.',
  'En la práctica se mide la densidad a varias temperaturas, <i>T</i>, con una balanza de Mohr. De un brazo de la balanza cuelga un flotador, y el líquido lo empuja hacia arriba con una fuerza proporcional a <i>ρ</i>. Ese empuje se equilibra con dos pesas que se mueven por el brazo.'],
  ['When a liquid is heated, its molecules move more and draw apart. The same mass of liquid takes up more volume, and its density, <i>ρ</i>, decreases. The expansion coefficient, <i>α</i>, is the fraction by which the volume increases for each degree.',
  'In the experiment, the density is measured at several temperatures, <i>T</i>, with a Mohr balance. A float hangs from one arm of the balance, and the liquid pushes it upwards with a force proportional to <i>ρ</i>. That buoyant force is balanced with two weights that move along the arm.'])]

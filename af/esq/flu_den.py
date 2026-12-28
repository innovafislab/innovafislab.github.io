# Densidad y temperatura: la balanza de Mohr, con el flotador dentro del líquido, y las moléculas del líquido, que al calentarlo se separan. Lo mueve af/den/dib.js
from mov import *
CAR='den'
def d(en):
    t=lambda a,b:b if en else a;o='';yb,X=48,134
    # tubo con el líquido, flotador y empuje
    o+=VA(24,86,42,82,64)+PA('hi','M38 %sV112'%yb,None,1.2)+GC('fl',R(-5,0,10,34,NA,1.8,'none',5)+B(-5,0,10,34,NA,5,.25),TR(38,112))
    o+=FL('em',55,150,55,116,AZ,2.4,8)+T(74,146,t('empuje','buoyancy'),AZ,12.5,'start')+T(74,126,t('flotador','float'),NA,12.5,'start')
    # brazo, con el contrapeso y las dos pesas; cruz y pie
    o+=GC('br',L(-98,0,52,0,None,2.4)+B(38,-8,16,16,GR,2,.8)+GC('w1',L(0,0,0,8,NA,1.5)+B(-8,8,16,15,NA,2,.9),TR(-60,0))+GC('w2',L(0,0,0,7,NA,1.5)+B(-4.5,7,9,9,NA,1.5,.9),TR(-34,0)),TR(X,yb))
    o+=P([(X,yb+2),(X-6,yb+14),(X+6,yb+14)],None,1.6,'none',True)+L(X,yb+14,X,164,None,2.4)+L(X-22,165,X+22,165,None,2.4)+T(88,yb-14,t('pesas','weights'),NA,12.5)
    # la misma masa de líquido, de cerca
    o+=T(272,28,t('la misma masa','the same mass'),None,12.5)+'<rect class="bx" x="238" y="58" width="68" height="68" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/>'+GC('mo',''.join(Bc(0,0,3.6,AZ) for i in range(16)))
    o+=GC('fr',T(272,143,t('frío','cold'),AZ,12.5),NV)+GC('cl',T(272,143,t('caliente','hot'),RO,12.5))
    o+=T(222,166,'_ρ_',NA,15,'end')+B(228,155,92,13,GR,3,.18)+'<rect class="ba" x="228" y="155" width="64" height="13" rx="3" fill="%s"/>'%NA
    s=svg(344,178,o,t('De un brazo de la balanza cuelga un flotador dentro del líquido, que lo empuja hacia arriba. Dos pesas sobre ese brazo lo equilibran. A la derecha, la misma masa de líquido ocupa más volumen en caliente, y su densidad es menor.','A float hangs from one arm of the balance inside the liquid, which pushes it upwards. Two weights on that arm balance it. On the right, the same mass of liquid takes up more volume when hot, and its density is lower.'))
    r=it('ρ')
    return FIG(s,'den',[t('El líquido empuja el flotador hacia arriba, con más fuerza cuanto mayor es su densidad, %s.','The liquid pushes the float upwards, harder the greater its density, %s.')%r,
      t('En caliente, las moléculas se agitan más y se separan. La misma masa ocupa más, y %s baja.','When hot, the molecules move more and draw apart. The same mass takes up more, and %s drops.')%r,
      t('El empuje es menor, y hay que mover las pesas para equilibrar la balanza. Así se mide %s.','The buoyant force is smaller, and the weights must be moved to level the balance. That gives %s.')%r],2)
DIB={'':d}
EXP=[('','',['Al calentar un líquido, la misma masa ocupa más volumen, y su densidad, <i>ρ</i>, disminuye. El coeficiente de dilatación, <i>α</i>, es la fracción en que aumenta el volumen por cada grado.',
  'En la práctica se mide la densidad a varias temperaturas, <i>T</i>, con una balanza de Mohr. De un brazo de la balanza cuelga un flotador, y el líquido lo empuja hacia arriba con una fuerza proporcional a <i>ρ</i>. Ese empuje se equilibra con dos pesas que se mueven por el brazo.'],
  ['When a liquid is heated, the same mass takes up more volume, and its density, <i>ρ</i>, decreases. The expansion coefficient, <i>α</i>, is the fraction by which the volume increases for each degree.',
  'In the experiment, the density is measured at several temperatures, <i>T</i>, with a Mohr balance. A float hangs from one arm of the balance, and the liquid pushes it upwards with a force proportional to <i>ρ</i>. That buoyant force is balanced with two weights that move along the arm.'])]

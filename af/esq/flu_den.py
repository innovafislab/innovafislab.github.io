# Densidad y temperatura: la balanza de Mohr, con el flotador dentro del líquido, y una misma masa del líquido, de cerca, que al calentarlo ocupa más. Lo mueve af/den/dib.js
# El profesor, 29 dic 2026, de la figura de antes: «parece que lo que estabas calentando era el material del flotador, no el líquido […] que eso quede claro». El flotador va en gris, y es el líquido el que recibe el calor, cambia de color y sube de nivel. Lo de frío se queda marcado
from mov import *
CAR='den'
def d(en):
    t=lambda a,b:b if en else a;o='';yb,X=42,162
    # el líquido, con el nivel de frío marcado, y el recipiente
    o+='<rect class="ag" x="21" y="112" width="58" height="51" rx="2" fill="%s" opacity=".28"/>'%AZ+PA('ni','M21 112H79',AZ,1.6)+PA('nf','M21 112H79',AZ,1.3,'4 3',NV)+D('M20 80V160q0 4 4 4h52q4 0 4 -4V80',None,1.7)
    # el flotador, gris, colgado del brazo; el empuje, y el de frío, tenue
    o+=PA('hi','M48 %sV120'%yb,None,1.2)+GC('fl',R(-6,0,12,28,None,1.6,'var(--bg,#fff)',5)+B(-6,0,12,28,GR,5,.45),TR(48,120))
    o+=GC('e0',F(72,154,72,116,AZ,2,7),'opacity=".28" '+NV)+FL('em',63.5,154,63.5,127,AZ,2.4,8)
    o+=T(88,98,t('líquido','liquid'),None,12.5,'start')+GC('fr',T(88,112,t('frío','cold'),AZ,12.5,'start'),NV)+GC('cl',T(88,112,t('caliente','hot'),RO,12.5,'start'))+T(88,134,t('flotador','float'),None,12.5,'start')+T(88,154,t('empuje','buoyancy'),AZ,12.5,'start')
    # el calor que entra en el líquido
    o+=GC('ca',''.join(PA('on','M%s 183c-4 -4.300 4 -8.700 0 -13'%x,RO,1.8) for x in (34,50,66)))+GC('ct',T(88,180,t('calor','heat'),RO,12.5,'start'))
    # brazo, con el contrapeso y las dos pesas, y donde estaban en frío; cruz y pie
    w1=lambda:L(0,0,0,8,None,1.5)+B(-8,8,16,15,NJ,2);w2=lambda:L(0,0,0,7,None,1.5)+B(-4.5,7,9,9,NJ,1.5)
    o+=GC('br',GC('w0',GC('',w1(),TR(-88,0))+GC('',w2(),TR(-50,0)),'opacity=".22" '+NV)+L(-114,0,46,0,None,2.4)+B(33,-8,16,16,GR,2,.8)+GC('w1',w1(),TR(-63,0))+GC('w2',w2(),TR(-30,0)),TR(X,yb))
    o+=P([(X,yb+2),(X-6,yb+14),(X+6,yb+14)],None,1.6,'none',True)+L(X,yb+14,X,164,None,2.4)+L(X-20,165,X+20,165,None,2.4)+T(100,yb-14,t('pesas','weights'),NJ,12.5)+T(X+11,yb+18,t('eje','axis'),None,12.5,'start')+T(204,yb-17,t('contrapeso','counterweight'),None,12)
    # una misma masa del líquido, de cerca, con el sitio que ocupaba en frío
    o+=T(284,16,t('la misma masa','the same mass'),None,12.5)+T(284,31,t('de líquido','of liquid'),None,12.5)+'<rect class="bx" x="254" y="50" width="60" height="60" rx="3" fill="%s" fill-opacity=".10" stroke="currentColor" stroke-width="1.6"/>'%RO+PA('bf','M254 60H304V110',AZ,1.3,'4 3')+GC('mo',''.join(Bc(0,0,3.4,AZ) for i in range(16)))
    # la densidad, con la de frío marcada
    o+=T(236,138,t('densidad, _ρ_','density, _ρ_'),NA,12.5,'start')+B(236,145,96,12,GR,3,.18)+'<rect class="ba" x="236" y="145" width="59" height="12" rx="3" fill="%s"/>'%NA+L(320,141,320,161,AZ,1.4,'4 3')+T(320,174,t('en frío','cold'),AZ,12)
    s=svg(344,186,o,t('De un brazo de la balanza cuelga un flotador, metido en un líquido que lo empuja hacia arriba. Al calentar el líquido, la misma masa ocupa más volumen y su densidad disminuye. El empuje es menor, y las dos pesas del brazo se acercan al eje para equilibrar la balanza.','A float hangs from one arm of the balance, inside a liquid that pushes it upwards. When the liquid is heated, the same mass takes up more volume and its density decreases. The buoyant force is smaller, and the two weights on the arm move towards the axis to level the balance.'))
    r=it('ρ')
    return FIG(s,'den',[t('Cuanto más denso es el líquido, con más fuerza empuja el flotador hacia arriba.','The denser the liquid, the harder it pushes the float upwards.'),
      t('Al calentar el líquido, la misma masa ocupa más volumen, y su densidad, %s, disminuye.','When the liquid is heated, the same mass takes up more volume, and its density, %s, decreases.')%r,
      t('El líquido, ahora menos denso, empuja el flotador con menos fuerza, y el flotador baja.','The liquid, now less dense, pushes the float with less force, and the float goes down.'),
      t('Para equilibrar la balanza, las pesas se acercan al eje. De su posición se obtiene %s.','To level the balance, the weights move towards the axis. Their position gives %s.')%r],3)
DIB={'':d}
EXP=[('','',['Al calentar un líquido, la misma masa ocupa más volumen, y su densidad, <i>ρ</i>, disminuye. El coeficiente de dilatación, <i>α</i>, es la fracción en que aumenta el volumen por cada grado.',
  'En la práctica se mide la densidad de un líquido a varias temperaturas, <i>T</i>, con una balanza de Mohr. De un brazo de la balanza cuelga un flotador, y el líquido lo empuja hacia arriba con una fuerza proporcional a <i>ρ</i>. Ese empuje se equilibra con dos pesas que se mueven por el brazo.'],
  ['When a liquid is heated, the same mass takes up more volume, and its density, <i>ρ</i>, decreases. The expansion coefficient, <i>α</i>, is the fraction by which the volume increases for each degree.',
  'In the experiment, the density of a liquid is measured at several temperatures, <i>T</i>, with a Mohr balance. A float hangs from one arm of the balance, and the liquid pushes it upwards with a force proportional to <i>ρ</i>. That buoyant force is balanced with two weights that move along the arm.'])]

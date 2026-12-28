# Capacidad calorífica de los metales: el calefactor dentro del cilindro y los átomos que hay en un kilogramo de cada metal
from esq import *
CAR='tfe-metales'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y=104,92
    o+=AP(8,58,46,52,'',None,'none',13)+T(31,80,'_V_, _I_',NA,14)+T(31,98,t('fuente','source'),None,12)
    # cilindro, con el calefactor y el termómetro dentro
    o+=D('M%d 64V126A30 9 0 0 0 %d 126V64'%(X-30,X+30),None,1.8,'rgba(139,152,166,.30)')+E(X,64,30,9,None,1.8,'rgba(139,152,166,.45)')
    o+=L(X-10,42,X-10,106,RO,6)+L(X+12,24,X+12,96,AZ,3)+Bc(X+12,97,4,AZ)+T(X+20,30,'_T_',AZ,15,'start')
    o+=D('M54 66C74 66 68 34 %d 34V42'%(X-10),RO,1.7)
    for y in (76,92,108):o+=F(X-14,y,X-26,y,RO,1.4,5)+F(X-6,y,X+5,y,RO,1.4,5)
    o+=T(X,152,t('calefactor','heater'),RO,13)
    # los átomos que hay en un kilogramo de cada metal
    for x,n,m,g,r,c,q in ((178,6,6,12,3.9,GR,t('aluminio','aluminium')),(271,4,4,15,5.6,NA,t('cobre','copper'))):
        W,H=n*g+6,m*g+6;o+=R(x,118-H,W,H,None,1.5,'none',3)+''.join(Bc(x+3+g*(i+.5),118-3-g*(k+.5),r,c,.9) for i in range(n) for k in range(m) if not(n==6 and k==5 and i>3) )+T(x+W/2,136,q,c if c!=GR else None,13)
    o+=T(258,24,t('átomos en 1 kg','atoms in 1 kg'),None,13)
    return svg(344,160,o,t('Un calefactor metido en un cilindro de metal lo calienta y un termómetro mide su temperatura. A la derecha, un kilogramo de aluminio tiene más átomos que un kilogramo de cobre.','A heater inside a metal cylinder heats it and a thermometer measures its temperature. On the right, one kilogram of aluminium has more atoms than one kilogram of copper.'))
DIB={'':d}
EXP=[('','',['Un calefactor, metido en un cilindro de metal, lo calienta con una potencia constante. La temperatura del cilindro, <i>T</i>, sube casi en línea recta con el tiempo, más despacio cuanto mayores son su masa y su calor específico, <i>c</i>. El calor específico es el calor que necesita un kilogramo de metal para calentarse un grado.',
  'La práctica se hace con un cilindro de aluminio y otro de cobre. A temperatura ambiente, los átomos de casi todos los sólidos almacenan la misma energía, según la ley de Dulong y Petit. Los átomos de aluminio son más ligeros, así que un kilogramo tiene más átomos y necesita más calor. Por eso el calor específico del aluminio es mayor que el del cobre.'],
  ['A heater, inside a metal cylinder, heats it with a constant power. The temperature of the cylinder, <i>T</i>, rises almost in a straight line with time, more slowly the greater its mass and its specific heat, <i>c</i>. The specific heat is the heat a kilogram of metal needs to warm up by one degree.',
  'The experiment is done with an aluminium cylinder and a copper one. At room temperature, the atoms of almost all solids store the same energy, according to the Dulong-Petit law. Aluminium atoms are lighter, so a kilogram has more atoms and needs more heat. That is why the specific heat of aluminium is greater than that of copper.'])]

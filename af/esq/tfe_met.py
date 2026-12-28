# Capacidad calorífica de los metales: el calefactor dentro del cilindro y la temperatura de cada metal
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
    # las dos rectas
    x,y=196,130;w=126;o+=F(x,y,x+w+12,y,None,1.6,7)+F(x,y,x,24,None,1.6,7)+T(x+w+8,y+17,'_t_',None,14)+T(x-7,34,'_T_',None,14,'end')
    for k,c in ((.86,GR),(.60,NA)):
        o+=P([(x,y-14),(x+w*.86,y-14-w*.86*k)],c,2.6)
    o+=T(x+w*.52,y-14-w*.52*.86-12,t('aluminio','aluminium'),GR,13,'end')+T(x+w*.60,y-14-w*.60*.60+20,t('cobre','copper'),NA,13,'start')
    return svg(344,160,o,t('Un calefactor metido en un cilindro de metal lo calienta y un termómetro mide su temperatura. A la derecha, la temperatura sube en línea recta con el tiempo, más deprisa en el de aluminio que en el de cobre.','A heater inside a metal cylinder heats it and a thermometer measures its temperature. On the right, the temperature rises in a straight line with time, faster in the aluminium one than in the copper one.'))
DIB={'':d}
EXP=[('','',['Un calefactor, metido en un cilindro de metal, lo calienta con una potencia constante. La temperatura del cilindro, <i>T</i>, sube casi en línea recta con el tiempo, más despacio cuanto mayores son su masa y su calor específico, <i>c</i>. El calor específico es el calor que necesita un kilogramo de metal para calentarse un grado.',
  'La práctica se hace con un cilindro de aluminio y otro de cobre. A temperatura ambiente, los átomos de casi todos los sólidos almacenan la misma energía, según la ley de Dulong y Petit. Los átomos de aluminio son más ligeros, así que un kilogramo tiene más átomos y necesita más calor. Por eso el calor específico del aluminio es mayor que el del cobre.'],
  ['A heater, inside a metal cylinder, heats it with a constant power. The temperature of the cylinder, <i>T</i>, rises almost in a straight line with time, more slowly the greater its mass and its specific heat, <i>c</i>. The specific heat is the heat a kilogram of metal needs to warm up by one degree.',
  'The experiment is done with an aluminium cylinder and a copper one. At room temperature, the atoms of almost all solids store the same energy, according to the Dulong-Petit law. Aluminium atoms are lighter, so a kilogram has more atoms and needs more heat. That is why the specific heat of aluminium is greater than that of copper.'])]

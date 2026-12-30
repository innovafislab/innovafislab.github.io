# Capacidad calorífica de los metales: el calefactor dentro del cilindro y, en un kilogramo de cada metal, los átomos que se reparten el calor. Lo mueve af/tfe-metales/dib.js
from mov import *
CAR='tfe-metales'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y=98,92
    o+=AP(4,58,46,52,'',None,'none',13)+T(27,80,'_V_, _I_',None,14)+T(27,98,t('fuente','source'),None,12)
    # cilindro, con el calefactor y el termómetro dentro
    o+=D('M%d 64V126A30 9 0 0 0 %d 126V64'%(X-30,X+30),None,1.8,'rgba(139,152,166,.30)')+E(X,64,30,9,None,1.8,'rgba(139,152,166,.45)')
    o+=L(X-10,42,X-10,106,NJ,6)+R(X+8.5,20,7,82,None,1.3,'rgba(255,255,255,.55)',3.5)+PA('te','M%s 98V60'%(X+12),RO,3)+Bc(X+12,99,4.4,RO)+T(X+21,32,'_T_',RO,15,'start')
    o+=D('M50 66C70 66 64 34 %d 34V42'%(X-10),NJ,1.7)+GC('fl',''.join(F(X-14,y,X-26,y,NJ,1.4,5)+F(X-6,y,X+4,y,NJ,1.4,5) for y in (76,92,108)))+T(X-8,27,t('calefactor','heater'),NJ,12.5,'end')+T(X,152,t('cilindro de metal','metal cylinder'),None,12.5)
    # los átomos que hay en un kilogramo de cada metal, y lo que se calienta con el mismo calor
    for k,(x,n,m,g,r,c,q) in enumerate(((158,6,6,11,3.6,GR,t('1 kg de aluminio','1 kg of aluminium')),(262,4,4,15,5.4,'#b08560',t('1 kg de cobre','1 kg of copper')))):
        W,H_=n*g+6,m*g+6;o+=R(x,108-H_,W,H_,None,1.5,'none',3)+GC('a%d'%k,''.join(Bc(x+3+g*(i+.5),105-g*(j+.5),r,c,.9) for j in range(m) for i in range(n)))+T(x+W/2+(-2 if k==0 else 6),126,q,c if k else None,12)+T(x+W+(11 if k==0 else 9),23,'_T_',RO,14)+T(x+W/2,103-H_,t('átomos','atoms'),None,12)
        o+=R(x+W+7,28,8,80,None,1.3,'none',4)+PA('t%d'%k,'M%s 104V%s'%(x+W+11,(80,48)[k]),RO,4)
    o+=GC('mq',T(252,150,t('el mismo calor','the same heat'),NJ,12.5))
    s=svg(344,160,o,t('Un calefactor metido en un cilindro de metal lo calienta y un termómetro mide su temperatura. A la derecha, un kilogramo de aluminio tiene más átomos que un kilogramo de cobre, y con el mismo calor se calienta menos.','A heater inside a metal cylinder heats it and a thermometer measures its temperature. On the right, one kilogram of aluminium has more atoms than one kilogram of copper, and with the same heat it warms up less.'))
    return FIG(s,'mtl',[t('El calefactor da calor al cilindro con una potencia constante, y la temperatura del cilindro, %s, sube.','The heater gives heat to the cylinder with a constant power, and the temperature of the cylinder, %s, rises.')%it('T'),
      t('A la misma temperatura, todos los átomos almacenan la misma energía, sean del metal que sean.','At the same temperature, all the atoms store the same energy, whatever the metal.'),
      t('En 1&nbsp;kg de aluminio hay más átomos que en 1&nbsp;kg de cobre, y con el mismo calor se calienta menos.','1&nbsp;kg of aluminium has more atoms than 1&nbsp;kg of copper, and with the same heat it warms up less.')],2)
DIB={'':d}
EXP=[('','',['Un calefactor, metido en un cilindro de metal, lo calienta con una potencia constante. Su temperatura, <i>T</i>, sube más despacio cuanto mayores son su masa y su calor específico, <i>c</i>. El calor específico es el calor que necesita un kilogramo de metal para calentarse un grado.',
  'La práctica se hace con un cilindro de aluminio y otro de cobre. Según la ley de Dulong y Petit, los átomos de casi todos los sólidos almacenan la misma energía a temperatura ambiente. Los de aluminio son más ligeros, y en un kilogramo hay más. Por eso el calor específico del aluminio es mayor que el del cobre.'],
  ['A heater, inside a metal cylinder, heats it with a constant power. Its temperature, <i>T</i>, rises more slowly the greater its mass and its specific heat, <i>c</i>. The specific heat is the heat a kilogram of metal needs to warm up by one degree.',
  'The experiment is done with an aluminium cylinder and a copper one. According to the Dulong-Petit law, the atoms of almost all solids store the same energy at room temperature. Those of aluminium are lighter, and a kilogram has more of them. That is why the specific heat of aluminium is greater than that of copper.'])]

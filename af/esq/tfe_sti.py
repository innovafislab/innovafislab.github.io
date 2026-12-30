# Motor de Stirling: el motor, con el aire que va del frío al calor, y su ciclo; con el freno, en qué se reparte el trabajo. Lo mueve af/tfe-stirling/dib.js
# Las dos bielas van a la misma muñequilla del volante: como un cilindro está tumbado y el otro de pie, el desplazador va un cuarto de vuelta por delante del émbolo
from mov import *
CAR='tfe-stirling'
# a la izquierda hacen falta diez puntos más, para los nombres del volante y del émbolo
ANC=lambda s:s.replace('viewBox="0 0 344 154"','viewBox="-10 0 354 154"').replace('max-width:344px','max-width:354px')
def mot(en,fr=0):
    t=lambda a,b:b if en else a;o='';X,Y=58,62
    # volante, con su muñequilla
    o+=C(X,Y,31,None,2.4)+GC('ra',''.join(L(0,0,29.5*math.cos(math.radians(g)),29.5*math.sin(math.radians(g)),GR,1.4) for g in (0,120,240)),TR(X,Y))+C(X,Y,3.6,None,1.8)+AR(X,Y,39,150,215,None,1.8,8)
    # tubo del desplazador: a la izquierda, frío, con aletas; a la derecha, caliente
    o+=D('M100 49H198q13 0 13 13t-13 13H100',None,1.8)+GC('ar',''.join(Bc(0,0,2.1,AZ) for i in range(14)))+GC('de',B(0,53,46,18,GR,3,.75),TR(142,0))+PA('b1','M68 62H142',None,2)
    for i in range(4):o+=L(105+i*6,40,105+i*6,49,AZ,2.2)+L(105+i*6,75,105+i*6,84,AZ,2.2)
    # émbolo de potencia, debajo del volante, unido al extremo frío
    o+=P([(X-13,96),(X-13,142),(X+13,142),(X+13,96)],None,1.8)+GC('em',B(-11.5,0,23,12,PZ,2),TR(X,112))+PA('b2','M%s 112V72'%X,None,2)+PA('mn','M0 0',None,1)+'<circle class="mu" cx="%s" cy="%s" r="3" fill="currentColor"/>'%(X+10,Y)+P([(X+13,137),(103,137),(103,75)],None,1.6)+P([(X+13,131),(97,131),(97,75)],None,1.6)
    # mechero
    o+=D('M194 112C184 104 192 96 193 88C200 96 205 102 200 110C199 112 196 113 194 112Z',AM,1.4,'rgba(201,154,60,.45)')+R(185,116,22,15,None,1.6,'none',3)+T(196,41,'_T_~{1}',RO,15)+T(136,41,'_T_~{2}',AZ,15)+T(109,97,t('aletas','fins'),AZ,12.5,'start')+T(196,146,t('mechero','burner'),None,12.5)+T(-10,98,t('volante','flywheel'),None,12,'start')+T(39,134,t('émbolo','piston'),None,12,'end')+T(166,20,t('desplazador','displacer'),None,12.5)+L(166,25,166,52,GR,1)
    if fr:o+=GC('fr',R(X-10,14,20,13,NJ,1.8,'none',3)+L(X,27,X,31,NJ,2)+T(X+17,25,'_M_',NJ,15,'start')+T(X-15,25,t('freno','brake'),NJ,12.5,'end'))
    return o
def cic(en):
    t=lambda a,b:b if en else a;o=mot(en);x,y=246,130;o+=F(x,y,x+90,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+94,y+18,t('volumen, _V_','volume, _V_'),None,12.5,'end')+T(x+8,18,t('presión, _p_','pressure, _p_'),None,12.5,'start')
    o+=PA('are','','none',1,None,'opacity=".18"',NA)+PA('cu','',NA,2.4)+'<circle class="pu" r="0" fill="%s"/>'%NA+GC('tw',T(x+50,y-76,'_W_~{pV}',NA,15,'start'))
    s=svg(344,154,o,t('Un motor de Stirling. El mechero calienta un extremo del tubo, a la temperatura T1, y las aletas enfrían el otro, a T2. El émbolo mueve el volante. A la derecha, la presión y el volumen del aire recorren una curva cerrada, cuya área es el trabajo de cada vuelta.','A Stirling engine. The burner heats one end of the tube, at temperature T1, and the fins cool the other, at T2. The piston moves the flywheel. On the right, the pressure and the volume of the air follow a closed curve, whose area is the work of each turn.'))
    return FIG(ANC(s),'st1',[t('El desplazador lleva el aire al extremo caliente. La presión sube, y el aire se expande y empuja el émbolo.','The displacer takes the air to the hot end. The pressure rises, and the air expands and pushes the piston.'),
      t('Después lo lleva al extremo frío. La presión baja, y comprimir el aire cuesta menos trabajo del que ha dado.','Then it takes it to the cold end. The pressure drops, and compressing the air takes less work than it has given.'),
      t('La diferencia entre los dos trabajos es el trabajo neto de cada vuelta, %s, el área dentro de la curva.','The difference between the two works is the net work of each turn, %s, the area inside the curve.')%it('W','pV')],2)
def fre(en):
    t=lambda a,b:b if en else a;o=mot(en,1);x=240
    # el trabajo del aire, repartido
    o+=R(x,18,34,120,NA,1.6,'none',2)+'<rect class="ba" x="%s" y="18" width="34" height="120" rx="2" fill="%s" opacity=".85"/>'%(x,NA)+GC('ta',T(x+17,82,'_W_~{pV}','#fff',13))
    o+=GC('g1','<rect class="bm" x="%s" y="18" width="34" height="78" rx="2" fill="%s" opacity=".9"/>'%(x+66,VE)+T(x+83,61,'_W_~{m}','#fff',13))+GC('g2','<rect class="br" x="%s" y="98" width="34" height="40" rx="2" fill="%s" opacity=".9"/>'%(x+66,GR)+T(x+83,122,'_W_~{r}','#fff',13))+F(x+39,78,x+61,78,None,1.6,7)
    s=svg(344,154,o,t('Un motor de Stirling con un freno en el eje, que aprieta con un par M. A la derecha, el trabajo del aire en cada vuelta, WpV, se reparte entre el que recibe el freno, Wm, y el que se pierde por rozamiento, Wr.','A Stirling engine with a brake on the axle, which presses with a torque M. On the right, the work of the air in each turn, WpV, is shared between what the brake receives, Wm, and what is lost to friction, Wr.'))
    return FIG(ANC(s),'st2',[t('En cada vuelta, el aire da un trabajo neto, %s, que mueve el motor.','In each turn, the air gives a net work, %s, which moves the engine.')%it('W','pV'),
      t('Un freno aprieta el eje del volante con un par, %s. Con ese par se mide el trabajo útil del motor, %s.','A brake presses on the axle of the flywheel with a torque, %s, which gives the useful work of the engine, %s.')%(it('M'),it('W','m')),
      t('El trabajo útil es menor, porque una parte, %s, se pierde en el rozamiento del motor.','The useful work is smaller, because a part, %s, is lost to friction in the engine.')%it('W','r')],2)
DIB={'p1':cic,'p2':fre}
EXP=[('pp pp1','p1',['Un mechero calienta un extremo de un tubo, a la temperatura <i>T</i><sub>1</sub>, y unas aletas enfrían el otro extremo, a <i>T</i><sub>2</sub>. El aire encerrado se expande cuando está caliente y se comprime cuando está frío. Así, en cada vuelta da más trabajo del que recibe, y mueve el volante.',
  'La diferencia entre los dos trabajos es el trabajo neto del aire en cada vuelta, <i>W<sub>pV</sub></i>, que es también el área que encierra la curva de la presión del aire, <i>p</i>, frente a su volumen, <i>V</i>. El rendimiento del motor es la parte del calor del mechero que se convierte en trabajo.'],
  ['A burner heats one end of a tube, at temperature <i>T</i><sub>1</sub>, and some fins cool the other end, at <i>T</i><sub>2</sub>. The enclosed air expands when it is hot and is compressed when it is cold. So in each turn it gives more work than it receives, and it moves the flywheel.',
  'The difference between the two works is the net work of the air in each turn, <i>W<sub>pV</sub></i>, which is also the area enclosed by the curve of the pressure of the air, <i>p</i>, against its volume, <i>V</i>. The efficiency of the engine is the part of the heat of the burner that becomes work.']),
 ('pp pp2','p2',['Un mechero calienta un extremo de un tubo, a la temperatura <i>T</i><sub>1</sub>, y unas aletas enfrían el otro extremo, a <i>T</i><sub>2</sub>. El aire encerrado se expande cuando está caliente y se comprime cuando está frío. Así, en cada vuelta da más trabajo del que recibe, y mueve el volante.',
  'En esta parte, un freno aprieta el eje del volante con un par, <i>M</i>, que sirve para medir el trabajo útil del motor, <i>W<sub>m</sub></i>. El trabajo útil es menor que el trabajo neto del aire, <i>W<sub>pV</sub></i>, porque una parte, <i>W<sub>r</sub></i>, se pierde en el rozamiento dentro del motor.'],
  ['A burner heats one end of a tube, at temperature <i>T</i><sub>1</sub>, and some fins cool the other end, at <i>T</i><sub>2</sub>. The enclosed air expands when it is hot and is compressed when it is cold. So in each turn it gives more work than it receives, and it moves the flywheel.',
  'In this part, a brake presses on the axle of the flywheel with a torque, <i>M</i>, which is used to measure the useful work of the engine, <i>W<sub>m</sub></i>. The useful work is less than the net work of the air, <i>W<sub>pV</sub></i>, because a part, <i>W<sub>r</sub></i>, is lost to friction inside the engine.'])]

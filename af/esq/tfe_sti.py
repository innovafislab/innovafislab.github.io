# Motor de Stirling: el motor y el ciclo que hace su aire; con el freno, en qué se reparte el trabajo
from esq import *
CAR='tfe-stirling'
def mot(en,fr=0):
    t=lambda a,b:b if en else a;o='';X,Y=58,62
    # volante, con las dos manivelas
    o+=C(X,Y,31,None,2.4)+C(X,Y,3.6,None,1.8)+AR(X,Y,39,150,215,AZ,2,8)
    # tubo del desplazador: a la izquierda, frío, con aletas; a la derecha, caliente
    o+=D('M100 49H198q13 0 13 13t-13 13H100',None,1.8)+B(140,53,56,18,GR,3,.6)+L(X+9,Y,140,Y,None,2)+Bc(X+9,Y,2.8,'currentColor')
    for i in range(5):o+=L(106+i*6,40,106+i*6,84,AZ,2.2)
    # émbolo de potencia, debajo del volante, unido al extremo frío
    o+=P([(X-13,100),(X-13,142),(X+13,142),(X+13,100)],None,1.8)+B(X-11.5,112,23,13,NA,2)+L(X,112,X,Y+10,None,2)+Bc(X,Y+10,2.8,'currentColor')+P([(X+13,137),(103,137),(103,75)],None,1.6)+P([(X+13,131),(97,131),(97,75)],None,1.6)
    # mechero
    o+=D('M194 112C184 104 192 96 193 88C200 96 205 102 200 110C199 112 196 113 194 112Z',NA,1.4,'rgba(232,89,12,.55)')+R(185,116,22,15,None,1.6,'none',3)+T(196,41,'_T_~{1}',RO,15)+T(118,33,'_T_~{2}',AZ,15)
    if fr:o+=R(X-10,14,20,13,RO,1.8,'none',3)+L(X,27,X,31,RO,2)+T(X+17,25,'_M_',RO,15,'start')
    return o
def cic(en):
    t=lambda a,b:b if en else a;o=mot(en);x,y=246,130;o+=F(x,y,x+90,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+86,y+17,'_V_',None,14)+T(x-7,30,'_p_',None,14,'end')
    p=[]
    for i in range(0,361,6):
        q=math.radians(i);v=45+27*math.cos(q);k=(1-.34*math.sin(q))*2450/(v+13);p.append((x+v,y-k*1.02))
    o+=P(p,NA,2.4,'rgba(232,89,12,.18)',True)
    j=45;a=math.atan2(p[j+1][1]-p[j-1][1],p[j+1][0]-p[j-1][0]);o+=V(p[j][0]+3*math.cos(a),p[j][1]+3*math.sin(a),a,NA,8)
    o+=T(x+54,y-74,'_W_~{pV}',NA,15,'start')
    return svg(344,154,o,t('Un motor de Stirling. El mechero calienta un extremo del tubo, a la temperatura T1, y las aletas enfrían el otro, a T2. El émbolo mueve el volante. A la derecha, la presión y el volumen del aire recorren una curva cerrada, cuya área es el trabajo de cada vuelta.','A Stirling engine. The burner heats one end of the tube, at temperature T1, and the fins cool the other, at T2. The piston moves the flywheel. On the right, the pressure and the volume of the air follow a closed curve, whose area is the work of each turn.'))
def fre(en):
    t=lambda a,b:b if en else a;o=mot(en,1);x=236
    # el trabajo del aire, repartido
    o+=R(x,18,34,120,NA,1.8,'rgba(232,89,12,.20)',2)+T(x+17,82,'_W_~{pV}',NA,13)
    o+=R(x+68,18,34,76,VE,1.8,'rgba(47,158,98,.20)',2)+R(x+68,97,34,41,GR,1.8,'rgba(139,152,166,.30)',2)+F(x+39,78,x+63,78,None,1.6,7)
    o+=T(x+85,61,'_W_~{m}',VE,13)+T(x+85,122,'_W_~{r}',None,13)
    return svg(344,154,o,t('Un motor de Stirling con un freno en el eje, que aprieta con un par M. A la derecha, el trabajo del aire en cada vuelta, WpV, se reparte entre el que recibe el freno, Wm, y el que se pierde por rozamiento, Wr.','A Stirling engine with a brake on the axle, which presses with a torque M. On the right, the work of the air in each turn, WpV, is shared between what the brake receives, Wm, and what is lost to friction, Wr.'))
DIB={'p1':cic,'p2':fre}
A='Un mechero calienta un extremo de un tubo, a la temperatura <i>T</i><sub>1</sub>, y las aletas enfrían el otro, a <i>T</i><sub>2</sub>. El aire del interior pasa de uno a otro, se expande cuando está caliente y se comprime cuando está frío. Como caliente tiene más presión, en cada vuelta da más trabajo del que recibe, y mueve el volante.'
B_='A burner heats one end of a tube, at temperature <i>T</i><sub>1</sub>, and the fins cool the other, at <i>T</i><sub>2</sub>. The air inside goes from one to the other, expands when it is hot and is compressed when it is cold. Since its pressure is higher when hot, in each turn it gives more work than it receives, and moves the flywheel.'
EXP=[('pp pp1','p1',[A,'Esa diferencia, <i>W<sub>pV</sub></i>, es el área que encierra el ciclo en un diagrama de presión, <i>p</i>, y volumen, <i>V</i>. El rendimiento es la fracción del calor del mechero que se convierte en trabajo.'],
 [B_,'That difference, <i>W<sub>pV</sub></i>, is the area enclosed by the cycle in a diagram of pressure, <i>p</i>, and volume, <i>V</i>. The efficiency is the fraction of the heat of the burner that becomes work.']),
 ('pp pp2','p2',[A,'Un freno que aprieta el eje con un par <i>M</i> mide el trabajo útil, <i>W<sub>m</sub></i>. Es menor que el del aire, <i>W<sub>pV</sub></i>, porque el rozamiento dentro del motor se lleva una parte, <i>W<sub>r</sub></i>.'],
 [B_,'A brake that presses the axle with a torque <i>M</i> measures the useful work, <i>W<sub>m</sub></i>. It is less than that of the air, <i>W<sub>pV</sub></i>, because friction inside the engine takes a part of it, <i>W<sub>r</sub></i>.'])]

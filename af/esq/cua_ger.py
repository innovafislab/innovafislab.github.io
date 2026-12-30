# Banda prohibida del germanio: una barra que se calienta, y los electrones que saltan de una banda a otra
# Lo mueve af/cua-ger/gdb.js. .col, el líquido del termómetro; .agu, la aguja del voltímetro; .ato, los átomos; .ele y .hue, los electrones y los huecos que se mueven por la barra; .lig, los electrones de la banda de valencia, y .hva, los huecos que dejan
from mov import *
CAR='cua-ger'
# en GDB (gdb.js), los mismos números: la barra, las bandas y el orden en que saltan los electrones
BX,BY,BW,BH=36,62,112,42;X,W,YC,YV,HB=204,96,24,102,32
ORD=[9,2,12,5,0,7,10,3]
def d(en):
    t=lambda a,b:b if en else a;o=''
    # el termómetro
    o+=B(4.5,70,7,58,GR,3.5,.3)+PA('col','M8 128V100',RO,4)+Bc(8,132,6.5,RO)+T(8,62,'_T_',RO,13)
    # la barra, con sus átomos, la corriente y el voltímetro
    o+=R(BX,BY,BW,BH,None,1.8,'rgba(139,152,166,.16)',3)+GC('ato',''.join('<circle cx="%s" cy="%s" r="3"/>'%(f(BX+8+16*i),f(BY+7+14*j)) for j in range(3) for i in range(7)),'fill="%s" opacity=".55"'%GR)
    o+=F(17,83,BX-1,83,None,2.2,8)+F(BX+BW+1,83,BX+BW+20,83,None,2.2,8)+T(25,75,'_I_',None,14)
    o+=P([(40,BY),(40,28),(77,28)],None,1.6)+P([(144,BY),(144,28),(107,28)],None,1.6)+C(92,28,15)+GC('agu',L(92,36,92,18,VE,2),'style="transform-origin:92px 36px;transform:rotate(20deg)"')+Bc(92,36,2,VE)+T(113,18,t('tensión, _V_','voltage, _V_'),VE,12.5,'start')
    # quietos, tres pares
    o+=GC('ele',''.join('<circle cx="%s" cy="%s" r="3.6" fill="%s"/>'%(f(BX+20+30*i),f(BY+14+14*(i%2)),AZ) for i in range(3)))+GC('hue',''.join('<circle cx="%s" cy="%s" r="3.4" fill="#fff" stroke="%s" stroke-width="1.7"/>'%(f(BX+34+30*i),f(BY+28-14*(i%2)),NJ) for i in range(3)))
    o+=T(92,121,t('cristal de germanio','germanium crystal'),None,12.5)+Bc(4,148,3.4,GR,.6)+T(10.5,152.5,t('átomos','atoms'),None,12.5,'start')+Bc(61,148,3.6,AZ)+T(68,152.5,t('electrones','electrons'),None,12.5,'start')+C(138.5,148,3.4,NJ,1.7,'#fff')+T(145.5,152.5,t('huecos','holes'),None,12.5,'start')
    # las bandas
    o+=B(X,YC,W,HB,GR,3,.16)+R(X,YC,W,HB,GR,1.4,'none',3)+B(X,YV,W,HB,GR,3,.16)+R(X,YV,W,HB,GR,1.4,'none',3)
    o+=T(X+W/2,16,t('banda de conducción','conduction band'),None,12.5)+T(X+W/2,YV+HB+15,t('banda de valencia','valence band'),None,12.5)
    p=[(X+9+13*(i%7),YV+9.5+13*(i//7)) for i in range(14)];lig='';hva=''
    for i,(x,y) in enumerate(p):
        k=ORD.index(i) if i in ORD else 99;up=k<3;lig+='<circle cx="%s" cy="%s" r="3.6"/>'%(f(x),f(YC+HB/2+(4 if k%2 else -4)) if up else f(y))
        hva+='<circle cx="%s" cy="%s" r="3.4"%s/>'%(f(x),f(y),'' if up else ' style="visibility:hidden"')
    o+=TH(X+57,75,t('banda','band'),NA,12.5)+TH(X+57,91,t('prohibida','gap'),NA,12.5)+GC('hva',hva,'fill="#fff" stroke="%s" stroke-width="1.7"'%NJ)+GC('lig',lig,'fill="%s"'%AZ)+F(X+9,YV-3,X+9,YC+HB+4,AZ,1.5,7)
    o+=K(X+W+13,YC+HB,X+W+13,YV,'_E_~{g}',NA,17,5)
    s=svg(344,156,o,t('Un cristal de germanio, por el que pasa una corriente I, se calienta, y un voltímetro mide la tensión V entre sus extremos. A la derecha, algunos electrones pasan de la banda de valencia a la de conducción, separadas por la energía Eg, y dejan huecos. Los electrones y los huecos llevan la corriente.','A germanium crystal, with a current I through it, is heated, and a voltmeter measures the voltage V between its ends. On the right, some electrons go from the valence band to the conduction band, separated by the energy Eg, and leave holes. The electrons and the holes carry the current.'))
    return FIG(s,'gdb',[t('En frío, casi todos los electrones están ligados a los átomos, y el cristal conduce mal.','When cold, almost all the electrons are bound to the atoms, and the crystal conducts badly.'),
      t('Al calentar el cristal, la agitación térmica hace pasar electrones a la banda de conducción.','On heating the crystal, thermal agitation takes electrons up to the conduction band.'),
      t('Cada electrón que pasa deja un hueco. Los electrones y los huecos llevan la corriente, <i>I</i>.','Each electron that goes up leaves a hole. The electrons and the holes carry the current, <i>I</i>.'),
      t('En caliente hay muchos más, y la misma corriente pasa con una tensión, <i>V</i>, menor.','When hot there are many more, and the same current flows with a lower voltage, <i>V</i>.')],2)
DIB={'':d}
EXP=[('','',['El germanio es un semiconductor. En él, un electrón solo puede conducir si pasa de la banda de valencia, donde está ligado a los átomos, a la banda de conducción, donde se mueve por todo el cristal. La energía que separa las dos bandas es la anchura de la banda prohibida, <i>E</i><sub>g</sub>.',
  'La agitación térmica da esa energía a algunos electrones, y su número crece de forma exponencial con la temperatura. Por eso el germanio, al contrario que un metal, conduce mejor cuanto más caliente está. En la práctica se calienta un cristal de germanio por el que pasa una corriente constante, <i>I</i>. La tensión entre sus extremos, <i>V</i>, baja, y de esa bajada se obtiene <i>E</i><sub>g</sub>.'],
  ['Germanium is a semiconductor. In it, an electron can only conduct if it goes from the valence band, where it is bound to the atoms, to the conduction band, where it moves through the whole crystal. The energy that separates the two bands is the band gap, <i>E</i><sub>g</sub>.',
  'Thermal agitation gives that energy to some electrons, and their number grows exponentially with temperature. That is why germanium, unlike a metal, conducts better the hotter it is. In the experiment, a germanium crystal that carries a constant current, <i>I</i>, is heated. The voltage between its ends, <i>V</i>, drops, and that drop gives <i>E</i><sub>g</sub>.'])]

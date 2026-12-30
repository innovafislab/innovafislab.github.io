# Stefan-Boltzmann: parte 1, la resistencia de la bombilla fría; parte 2, lo que radia caliente
# Los mueve af/cua-ste/sdb.js. Parte 1: .fil, el filamento; .hal, su luz; .ato y .ele, los átomos y los electrones de dentro; .rot, los rótulos de encima. Parte 2: .fil y .hal; .col, la temperatura; .rad, las ondas; .vte, la tensión; .x1 y .x2, cuántas veces crece cada una
from mov import *
CAR='cua-ste'
FR='#a63a24' # el filamento al rojo oscuro; frío, gris; caliente, naranja (en sdb.js)
def p1(en):
    t=lambda a,b:b if en else a;o='';X=138
    # la fuente, el amperímetro y la bombilla, en serie; el voltímetro, entre los extremos del filamento
    o+=P([(18,78),(18,28),(43,28)])+C(56,28,13)+T(56,33,'_I_',VE,13)+P([(69,28),(X,28),(X,60)])+P([(18,88),(18,138),(X,138),(X,106)])+L(5,78,31,78,None,1.8)+L(11,88,25,88,None,4.2)+T(30,114,t('fuente','supply'),None,12.5,'start')
    o+=P([(X,44),(84,44),(84,70)])+P([(X,122),(84,122),(84,96)])+C(84,83,13)+T(84,88,'_V_',NJ,13)+T(4,156.5,t('corriente, _I_','current, _I_'),VE,12.5,'start')+T(92,156.5,t('tensión, _V_','voltage, _V_'),NJ,12.5,'start')+T(X+8,49,t('filamento','filament'),None,12.5,'start')
    o+='<circle class="hal" cx="%s" cy="83" r="19" fill="%s" opacity="0"/>'%(X,AM)+C(X,83,25,GR,1.6)
    z=lambda x,y:'M%s %sL%s %sL%s %sL%s %sL%s %sL%s %sL%s %sL%s %s'%(x,y-23,x,y-13,x-7,y-10,x+7,y-6,x-7,y-1,x+7,y+4,x-7,y+9,x,y+13)+'L%s %s'%(x,y+23)
    o+=PA('fil',z(X,83),'#6e7680',2.4)
    # la lente: el filamento por dentro
    cx,cy,r=272,83,50;o+=P([(X+10,72),(cx-34,cy-37)],GR,1,op=.8)+P([(X+10,94),(cx-34,cy+37)],GR,1,op=.8)
    o+='<defs><clipPath id="sdl"><circle cx="%s" cy="%s" r="%s"/></clipPath></defs><g clip-path="url(#sdl)">'%(cx,cy,r)
    o+=GC('ato',''.join('<circle cx="%s" cy="%s" r="5.4"/>'%(cx+22*i,cy+22*j) for j in range(-2,3) for i in range(-2,3)),'fill="%s" opacity=".6"'%GR)
    o+=GC('ele',''.join('<circle cx="%s" cy="%s" r="3.4"/>'%(cx-36+13*i,cy-33+22*[0,3,2,1,0,2,3][i]) for i in range(7)),'fill="%s"'%AZ)+'</g>'+C(cx,cy,r,GR,1.6)
    o+=GC('rot','<g>'+T(cx,22,t('en frío, _R_ pequeña','cold, small _R_'),None,12.5)+'</g><g style="visibility:hidden">'+T(cx,22,t('en caliente, _R_ grande','hot, large _R_'),RO,12.5)+'</g>')
    o+=Bc(204,152,5,GR,.6)+T(213,156.5,t('átomos','atoms'),None,12.5,'start')+Bc(270,152,3.4,AZ)+T(278,156.5,t('electrones','electrons'),None,12.5,'start')
    s=svg(344,162,o,t('Circuito con una fuente, un amperímetro, que mide la corriente I, y el filamento de una bombilla, con un voltímetro que mide la tensión V entre sus extremos. A la derecha, el filamento por dentro: los electrones pasan entre los átomos, que vibran más cuanto más caliente está.','Circuit with a supply, an ammeter, which measures the current I, and the filament of a bulb, with a voltmeter that measures the voltage V between its ends. On the right, the inside of the filament: the electrons pass between the atoms, which vibrate more the hotter it is.'))
    return FIG(s,'sdp1',[t('En frío, los átomos del filamento vibran poco, los electrones pasan bien y su resistencia, %s, es pequeña.','When cold, the atoms of the filament vibrate little, the electrons pass easily and its resistance, %s, is small.')%it('R'),
      t('Una corriente grande calienta el filamento. Sus átomos vibran más, frenan a los electrones y %s aumenta.','A large current heats the filament. Its atoms vibrate more, slow down the electrons and %s increases.')%it('R'),
      t('Por eso %s dirá la temperatura del filamento, pero antes hay que medir %s en frío.','That is why %s will tell the temperature of the filament, but first %s has to be measured cold.')%(it('R'),it('R'))],0)
def p2(en):
    t=lambda a,b:b if en else a;o=''
    # la temperatura, el filamento, la radiación, la termopila y su tensión. Temperatura, 45 y 90 puntos; tensión, 5,8 y 92, dieciséis veces más
    o+=B(6,30,10,94,GR,3,.22)+PA('col','M11 124V79',RO,10,None,'style="stroke-linecap:butt"')+T(12,141,'_T_',RO,14)+GC('x1',T(21,40,'×2',RO,13,'start'))
    X=74;o+='<circle class="hal" cx="%s" cy="72" r="21" fill="%s" opacity=".12"/>'%(X,AM)+C(X,74,30,GR,1.6)
    o+=PA('fil','M%s 124V84L%s 66L%s 78L%s 66L%s 78L%s 66L%s 84V124'%(X-12,X-8,X-4,X,X+4,X+8,X+12),FR,2.6)+T(X,141,t('filamento','filament'),None,12.5)
    o+=GC('rad',''.join(O(116,186,y,3,3.4,NJ,1.8) for y in (52,74,96)))+''.join(V(196,y,0,NJ,8) for y in (52,74,96))+T(152,30,t('radiación','radiation'),NJ,12.5)
    o+=R(202,44,30,60,None,1.8,'none',4)+B(202,56,6,36,'currentColor',1)+T(217,122,t('termopila','thermopile'),None,12.5)
    o+=L(232,74,276,74)+B(278,30,24,94,GR,3,.22)+PA('vte','M290 124V118.2',NA,24,None,'style="stroke-linecap:butt"')+T(292,141,'_V_~{term}',NA,13)+GC('x2',T(307,40,'×16',NA,13,'start'))
    s=svg(344,148,o,t('El filamento caliente de una bombilla, a temperatura T, radia, y una termopila que recibe esa radiación da una tensión. Si la temperatura absoluta se duplica, la tensión se multiplica por dieciséis.','The hot filament of a bulb, at temperature T, radiates, and a thermopile that receives that radiation gives a voltage. If the absolute temperature doubles, the voltage is multiplied by sixteen.'))
    v='<i>V</i><sub>term</sub>'
    return FIG(s,'sdp2',[t('El filamento caliente emite radiación, y la termopila da una tensión, %s, proporcional a la que recibe.','The hot filament emits radiation, and the thermopile gives a voltage, %s, proportional to what it receives.')%v,
      t('Si la temperatura absoluta del filamento, %s, se duplica, la radiación se multiplica por dieciséis.','If the absolute temperature of the filament, %s, doubles, the radiation is multiplied by sixteen.')%it('T')],1)
DIB={'p1':p1,'p2':p2}
A1,I1='Todo cuerpo emite radiación térmica, y la potencia que emite por unidad de superficie crece con la cuarta potencia de su temperatura absoluta. Si la temperatura se duplica, la potencia se multiplica por dieciséis. Es la ley de Stefan-Boltzmann, que aquí se comprueba con el filamento de wolframio de una bombilla.','Every body emits thermal radiation, and the power it emits per unit area grows with the fourth power of its absolute temperature. If the temperature doubles, the power is multiplied by sixteen. This is the Stefan-Boltzmann law, which is tested here with the tungsten filament of a light bulb.'
EXP=[('pp pp1','p1',[A1,'La temperatura del filamento se deduce de su resistencia, que aumenta al calentarse. Para eso hay que conocer antes la resistencia del filamento en frío. En esta parte se mide esa resistencia con corrientes tan pequeñas que no llegan a calentar el filamento.'],
  [I1,'The temperature of the filament is deduced from its resistance, which increases as it heats up. For that, the resistance of the cold filament has to be known beforehand. In this part that resistance is measured with currents so small that they do not heat the filament.']),
 ('pp pp2','p2',[A1,'Una corriente calienta el filamento hasta unos 1500&nbsp;K, y la temperatura se deduce de su resistencia, que aumenta al calentarse. Frente a la bombilla, una termopila, un conjunto de termopares en serie, da una tensión, <i>V</i><sub>term</sub>, proporcional a la radiación que recibe. Al comparar esa tensión con la temperatura se comprueba la ley.'],
  [I1,'A current heats the filament up to about 1500&nbsp;K, and the temperature is deduced from its resistance, which increases as it heats up. In front of the bulb, a thermopile, a set of thermocouples in series, gives a voltage, <i>V</i><sub>term</sub>, proportional to the radiation it receives. Comparing that voltage with the temperature tests the law.'])]

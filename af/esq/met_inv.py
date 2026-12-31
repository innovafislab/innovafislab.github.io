# Efecto invernadero: el foco, los dos frascos, con su termómetro, y el infrarrojo, que sale del aire y que el CO₂ absorbe y vuelve a emitir. Lo mueve af/met-inv/dib.js
from mov import *
CAR='met-inv'
def fra(X):return D('M%d 40V56C%d 68 %d 70 %d 92V146q0 5 5 5H%dq5 0 5 -5V92C%d 70 %d 68 %d 56V40'%(X-10,X-10,X-38,X-38,X+33,X+38,X+10,X+10),None,1.8)+B(X-12.5,30,25,14,PZ,2)
# termómetro dentro del frasco
def ter(k,x):return R(x-3.4,72,6.8,66,None,1.3,'none',3.4)+PA(k,'M%s 138V110'%x,RO,2.8)+Bc(x,139,4.4,RO)
def d(en):
    t=lambda a,b:b if en else a;o='';A,B2=126,264
    o+=D('M14 78L46 60V126L14 108Z',None,1.8,'rgba(201,154,60,.20)')+GC('lu',''.join(FL('lz',54,y,80,y,AM,2,7) for y in (78,97,116)))+T(30,146,t('foco','lamp'),AM,12.5)
    o+=fra(A)+fra(B2)+ter('ta',A-26)+ter('tb',B2-26)+T(A,170,t('aire','air'),None,12.5)+T(B2,170,t('con más CO₂','with more CO₂'),None,12.5)+T(A-42,144,'_T_',RO,14,'end')+T(B2-42,144,'_T_',RO,14,'end')
    o+=GC('co',''.join(GC('mq',Bc(-6,0,2.3,RO)+Bc(6,0,2.3,RO)+Bc(0,0,3,AZ)+L(-6,0,6,0,None,1),TR(B2+a,b,g)) for a,b,g in ((-2,84,20),(24,102,-30),(2,124,50),(27,138,10))))
    o+=GC('ia',''.join(PA('q%d'%i,'',RO,1.6) for i in range(4)))+GC('ib',''.join(PA('w%d'%i,'',RO,1.6) for i in range(6)))+T((A+B2)/2,22,t('radiación infrarroja','infrared radiation'),RO,12.5)+L(B2+33,136,B2+45,128,GR,1)+T(B2+47,128,'CO₂',None,12.5,'start')
    s=svg(344,178,o,t('Un foco ilumina dos frascos, uno con aire y otro con más CO2. En el primero, la radiación infrarroja sale; en el segundo, el CO2 absorbe parte y la vuelve a emitir en todas direcciones, y su termómetro sube más.','A lamp lights two flasks, one with air and the other with more CO2. In the first one, the infrared radiation gets out; in the second one, the CO2 absorbs part of it and emits it again in all directions, and its thermometer rises more.'))
    return FIG(s,'inv',[t('La luz del foco calienta los dos frascos, y los dos emiten radiación infrarroja.','The light of the lamp warms the two flasks, and both emit infrared radiation.'),
      t('El CO₂ absorbe parte de esa radiación y la emite en todas direcciones. De ese frasco sale menos energía.','CO₂ absorbs part of that radiation and emits it in all directions. Less energy gets out of that flask.'),
      t('Por eso el frasco con más CO₂ se calienta más. Es el efecto invernadero.','That is why the flask with more CO₂ warms up more. This is the greenhouse effect.')],2)
DIB={'':d}
EXP=[('','',['Un foco ilumina dos frascos iguales, uno con aire y otro con más CO₂. Los frascos se calientan y emiten radiación infrarroja. Las moléculas de CO₂ absorben parte de esa radiación, porque su frecuencia coincide con la de las vibraciones de la molécula. Por eso del frasco con CO₂ sale menos energía, y su temperatura sube más.',
  'En la práctica se mide la temperatura de los dos frascos, <i>T</i>, con el foco encendido y después apagado. Al apagarlo, cada frasco pierde calor en proporción a la diferencia entre su temperatura y la ambiente, y esa diferencia disminuye de forma exponencial.'],
  ['A lamp lights two equal flasks, one with air and the other with more CO₂. The flasks warm up and emit infrared radiation. The CO₂ molecules absorb part of that radiation, because its frequency matches that of the vibrations of the molecule. That is why less energy leaves the flask with CO₂, and its temperature rises more.',
  'In the experiment, the temperature of the two flasks, <i>T</i>, is measured with the lamp on and then off. When it is switched off, each flask loses heat in proportion to the difference between its temperature and that of the room, and that difference decreases exponentially.'])]

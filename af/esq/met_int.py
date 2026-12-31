# Contraste de termómetros: los dos en el mismo baño, las lecturas repetidas de cada uno y la corrección. Lo mueve af/met-int/dib.js
from mov import *
CAR='met-int'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,h=30,62,120,72
    o+=VA(x,y,w,h,56)
    # de vidrio, con su columna, y digital, con su sonda
    a=x+34;o+=R(a-4.5,10,9,104,None,1.5,'none',4.5)+PA('te','M%s 112V38'%a,RO,3.4)+Bc(a,113,5.5,RO)+''.join(L(a+4.5,20+i*10,a+1,20+i*10,None,1) for i in range(8))+T(a-10,26,t('vidrio,','glass,'),RO,12.5,'end')+T(a-10,44,'_T_~{v}',RO,15,'end')
    b=x+80;o+=L(b,118,b,40,VI,3)+D('M%d 40C%d 22 %d 22 %d 22'%(b,b,b+4,b+12),VI,1.8)+R(b+12,8,54,28,VI,1.7,'none',4)+GC('dg',T(b+39,27,t('25,00','25.00'),VI,13))+T(b+41,52,t('digital, _T_','digital, _T_'),VI,12.5)
    o+=T(x+w/2,y+h+18,t('el mismo baño','the same bath'),None,12.5)
    # las lecturas repetidas de cada uno, sobre la escala de temperaturas: el error aleatorio las reparte y el sistemático las corre todas
    X,W=212,126;c,v=X+42,X+92
    o+=L(X,52,X+W,52,None,1.3)+GC('r0',''.join(L(c+p,41,c+p,52,VI,2.4) for p in (0,-3,3,-5,6,2,-1)))+L(X,112,X+W,112,None,1.3)+GC('gw',''.join(L(v+p,101,v+p,112,RO,2.4) for p in (4,-16,13,-7,20,-1,-11)),NV)+GC('gv',GC('r1',''.join(L(v+p,101,v+p,112,RO,2.4) for p in (4,-16,13,-7,20,-1,-11)))+GC('al',K(v-20,92,v+20,92,t('error aleatorio','random error'),None,-4,-7,s=12))+L(v,113,v,126,GR,1.2,'4 3'))
    o+=T(X,33,t('digital','digital'),VI,12.5,'start')+T(X+W,67,t('temperatura leída','temperature read'),None,11.5,'end')+T(X,80,t('vidrio','glass'),RO,12.5,'start')+L(c,54,c,126,GR,1.2,'4 3')+GC('si',PA('sc','',NJ,1.6,None,'',NJ)+T(X+W+4,148,t('error sistemático','systematic error'),NJ,12.5,'end'))+GC('co',T(c+6,97,t('corregidas','corrected'),RO,12,'start'),NV)
    s=svg(344,158,o,t('Un termómetro de vidrio y otro digital, en el mismo baño. A la derecha, las lecturas repetidas de cada uno. Las del digital están muy juntas. Las del de vidrio se reparten más, por el error aleatorio, y están todas corridas hacia el mismo lado, por el sistemático.','A glass thermometer and a digital one, in the same bath. On the right, the repeated readings of each one. Those of the digital one are very close together. Those of the glass one spread more, because of the random error, and are all shifted to the same side, because of the systematic one.'))
    return FIG(s,'cnt',[t('Al repetir la lectura de cada termómetro, los valores se reparten alrededor de uno. Es el error aleatorio.','When the reading of each thermometer is repeated, the values spread around one. This is the random error.'),
      t('Los del termómetro de vidrio están, además, todos corridos hacia el mismo lado. Es el error sistemático.','Those of the glass thermometer are, besides, all shifted to the same side. This is the systematic error.'),
      t('La media de las lecturas reduce el error aleatorio. El sistemático se corrige con el termómetro digital.','The mean of the readings reduces the random error. The systematic one is corrected with the digital thermometer.')],1)
DIB={'':d}
EXP=[('','',['Un termómetro de vidrio y otro digital, más preciso, se meten en el mismo baño de agua. El error aleatorio de cada uno se ve al repetir la lectura, y se reduce al hacer la media de varias.',
  'El termómetro de vidrio puede tener además un error sistemático, que no desaparece al repetir la medida. Para corregirlo, se leen los dos termómetros a varias temperaturas y se ajusta la recta que relaciona sus lecturas, <i>T</i><sub>v</sub> y <i>T</i>.'],
  ['A glass thermometer and a digital one, which is more precise, are put in the same water bath. The random error of each one is seen when the reading is repeated, and is reduced by taking the mean of several.',
  'The glass thermometer may also have a systematic error, which does not disappear when the measurement is repeated. To correct it, the two thermometers are read at several temperatures and the straight line that relates their readings, <i>T</i><sub>v</sub> and <i>T</i>, is fitted.'])]

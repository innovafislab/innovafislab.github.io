# Contraste de termómetros: los dos en el mismo baño y las lecturas repetidas de cada uno
from esq import *
CAR='met-int'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,h=30,62,120,72
    o+=VA(x,y,w,h,56)
    # de vidrio, con su columna, y digital, con su sonda
    a=x+34;o+=R(a-4.5,10,9,104,None,1.5,'none',4.5)+L(a,112,a,38,RO,3.4)+Bc(a,113,5.5,RO)+''.join(L(a+4.5,20+i*10,a+1,20+i*10,None,1) for i in range(8))+T(a-10,28,'_T_~{v}',RO,15,'end')+T(a-10,45,t('vidrio','glass'),RO,12.5,'end')
    b=x+80;o+=L(b,118,b,40,AZ,3)+D('M%d 40C%d 22 %d 22 %d 22'%(b,b,b+4,b+12),AZ,1.8)+AP(b+12,8,54,28,t('25,00','25.00'),AZ,'none',13)+T(b+39,52,'_T_',AZ,15)+T(x+w+8,67,t('digital','digital'),AZ,12.5,'start')
    o+=T(x+w/2,y+h+18,t('el mismo baño','the same bath'),None,13)
    # las lecturas repetidas de cada uno, sobre la escala de temperaturas: el error aleatorio las reparte y el sistemático las corre todas
    X,W=212,130;c,v=X+48,X+104
    for Y,m,P_,q,n in ((52,c,(-5,-2,0,3,6),AZ,'_T_'),(112,v,(-19,-8,-1,9,18),RO,'_T_~{v}')):
        o+=L(X,Y,X+W,Y,None,1.3)+''.join(L(m+p,Y-11,m+p,Y,q,2.4) for p in P_)
    o+=T(X,33,t('digital','digital'),AZ,12.5,'start')+T(X,92,t('vidrio','glass'),RO,12.5,'start')
    o+=L(c,54,c,126,GR,1.2,'4 3')+L(v,113,v,126,GR,1.2,'4 3')+K(v-20,92,v+20,92,t('aleatorio','random'),NA,0,-7)+K(c,130,v,130,t('sistemático','systematic'),NA,0,18)
    return svg(344,156,o,t('Un termómetro de vidrio y otro digital, en el mismo baño. A la derecha, las lecturas repetidas de cada uno. Las del digital están muy juntas. Las del de vidrio se reparten más, por el error aleatorio, y están todas corridas hacia el mismo lado, por el sistemático.','A glass thermometer and a digital one, in the same bath. On the right, the repeated readings of each one. Those of the digital one are very close together. Those of the glass one spread more, because of the random error, and are all shifted to the same side, because of the systematic one.'))
DIB={'':d}
EXP=[('','',['Un termómetro de vidrio y otro digital, más preciso, se meten en el mismo baño de agua. Al repetir la lectura de un termómetro, los valores se reparten a los dos lados de un valor central. Es el error aleatorio, que se reduce al hacer la media de varias lecturas.',
  'El termómetro de vidrio puede tener además un error sistemático, que desvía todas sus lecturas hacia el mismo lado y no desaparece al repetir la medida. Para corregirlo, se leen los dos termómetros a varias temperaturas y se ajusta la recta que relaciona sus lecturas, <i>T</i><sub>v</sub> y <i>T</i>.'],
  ['A glass thermometer and a digital one, which is more precise, are put in the same water bath. When the reading of a thermometer is repeated, the values spread on both sides of a central value. This is the random error, which is reduced by taking the mean of several readings.',
  'The glass thermometer may also have a systematic error, which shifts all its readings to the same side and does not disappear when the measurement is repeated. To correct it, the two thermometers are read at several temperatures and the straight line that relates their readings, <i>T</i><sub>v</sub> and <i>T</i>, is fitted.'])]

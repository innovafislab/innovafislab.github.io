# Contraste de termómetros: los dos en el mismo baño y la recta que relaciona sus lecturas
from esq import *
CAR='met-int'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,h=30,62,120,72
    o+=VA(x,y,w,h,56)
    # de vidrio, con su columna, y digital, con su sonda
    a=x+34;o+=R(a-4.5,10,9,104,None,1.5,'none',4.5)+L(a,112,a,38,RO,3.4)+Bc(a,113,5.5,RO)+''.join(L(a+4.5,20+i*10,a+1,20+i*10,None,1) for i in range(8))+T(a-10,28,'_T_~{v}',RO,15,'end')+T(a-10,45,t('vidrio','glass'),RO,12.5,'end')
    b=x+80;o+=L(b,118,b,40,AZ,3)+D('M%d 40C%d 22 %d 22 %d 22'%(b,b,b+4,b+12),AZ,1.8)+AP(b+12,8,54,28,t('25,00','25.00'),AZ,'none',13)+T(b+39,52,'_T_',AZ,15)+T(x+w+8,67,t('digital','digital'),AZ,12.5,'start')
    o+=T(x+w/2,y+h+18,t('el mismo baño','the same bath'),None,13)
    # la recta
    X,Y=224,130;W=96;o+=F(X,Y,X+W+12,Y,None,1.6,7)+F(X,Y,X,22,None,1.6,7)+T(X+W+8,Y+17,'_T_',AZ,14)+T(X-7,32,'_T_~{v}',RO,14,'end')
    o+=L(X,Y,X+W-4,Y-W+4,GR,1.5,'6 4')+L(X+8,Y-22,X+W-8,Y-22-(W-16)*.93,NA,2.4)
    for i in range(6):q=14+i*14;o+=Bc(X+q,Y-22-(q-8)*.93+(1.8,-2,1.2,-1.6,2,-1)[i],3.2,RO)
    o+=T(X+W+14,Y-8,t('si coincidieran','if they agreed'),GR,12.5,'end')
    return svg(344,156,o,t('Un termómetro de vidrio y otro digital, en el mismo baño. A la derecha, lo que marca el de vidrio frente a lo que marca el digital: una recta algo desplazada de la que saldría si coincidieran.','A glass thermometer and a digital one, in the same bath. On the right, the reading of the glass one against that of the digital one: a straight line slightly shifted from the one there would be if they agreed.'))
DIB={'':d}
EXP=[('','',['Un termómetro de vidrio y otro digital, más preciso, se meten en el mismo baño de agua. Al repetir la lectura de un termómetro, los valores se reparten a los dos lados de un valor central. Es el error aleatorio, que se reduce al hacer la media de varias lecturas.',
  'El termómetro de vidrio puede tener además un error sistemático, que desvía todas sus lecturas hacia el mismo lado y no desaparece al repetir la medida. Para corregirlo, se leen los dos termómetros a varias temperaturas y se ajusta la recta que relaciona sus lecturas, <i>T</i><sub>v</sub> y <i>T</i>.'],
  ['A glass thermometer and a digital one, which is more precise, are put in the same water bath. When the reading of a thermometer is repeated, the values spread on both sides of a central value. This is the random error, which is reduced by taking the mean of several readings.',
  'The glass thermometer may also have a systematic error, which shifts all its readings to the same side and does not disappear when the measurement is repeated. To correct it, the two thermometers are read at several temperatures and the straight line that relates their readings, <i>T</i><sub>v</sub> and <i>T</i>, is fitted.'])]

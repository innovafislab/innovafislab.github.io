# Joule-Thomson: el gas que atraviesa un disco poroso, se expande y se enfría
from esq import *
import random
CAR='tfe-joule'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,y0,h=46,300,52,52;xm=(x0+x1)/2;random.seed(5)
    o+=L(x0,y0,x1,y0,None,1.9)+L(x0,y0+h,x1,y0+h,None,1.9)+R(xm-9,y0,18,h,None,1.4,'rgba(139,152,166,.45)',0)
    for i in range(5):
        for j in range(8):
            if (i+j)%2:o+=Bc(xm-6.4+i*3.2,y0+4+j*6.4,1.1,'currentColor')
    # moléculas: muchas y juntas; pocas y separadas
    def pon(a,b,n,dm,c):
        L_=[];k=0
        while len(L_)<n and k<9000:
            k+=1;p=(random.uniform(a,b),random.uniform(y0+6,y0+h-6))
            if all(math.hypot(p[0]-q[0],p[1]-q[1])>dm for q in L_):L_.append(p)
        return ''.join(Bc(x,y,2.6,c) for x,y in L_)
    o+=pon(x0+8,xm-14,46,8.6,RO)+pon(xm+14,x1-8,20,15,AZ)
    o+=F(8,y0+h/2,x0-6,y0+h/2,None,2.4,9)+F(x1+6,y0+h/2,x1+38,y0+h/2,None,2.4,9)
    # presiones y temperaturas
    for X,c,p,q in ((x0+44,RO,'_P_~{1}, _T_~{1}',None),(x1-44,AZ,'_P_~{2}, _T_~{2}',None)):o+=T(X+(8 if c==RO else -4),y0-13,p,c,15)
    o+=T(xm,y0-13,t('disco poroso','porous disc'),None,12.5)+T(x0+54,y0+h+20,t('más presión','higher pressure'),RO,13)+T(x1-50,y0+h+20,t('más frío','colder'),AZ,13)
    return svg(344,134,o,t('Un gas a la presión P1 y la temperatura T1 atraviesa un disco poroso. Al otro lado, a menos presión, sus moléculas están más separadas y la temperatura T2 es menor.','A gas at pressure P1 and temperature T1 goes through a porous disc. On the other side, at a lower pressure, its molecules are further apart and the temperature T2 is lower.'))
DIB={'':d}
EXP=[('','',['Un gas a presión, <i>P</i><sub>1</sub>, atraviesa un disco poroso, se expande hasta la presión del laboratorio, <i>P</i><sub>2</sub>, y sale más frío. Es el efecto Joule-Thomson. En la práctica se mide la diferencia de temperatura entre los dos lados del disco con varias presiones.',
  'El gas apenas intercambia calor al expandirse, y su entalpía no cambia. En un gas ideal, la temperatura tampoco cambiaría. En un gas real, las moléculas se atraen, y al separarse gastan parte de su energía cinética en vencer esa atracción. Por eso el efecto es mayor en el CO₂, cuyas moléculas se atraen más, que en el N₂.'],
  ['A gas under pressure, <i>P</i><sub>1</sub>, goes through a porous disc, expands to the pressure of the laboratory, <i>P</i><sub>2</sub>, and comes out colder. This is the Joule-Thomson effect. In the experiment, the temperature difference between the two sides of the disc is measured with several pressures.',
  'The gas hardly exchanges heat as it expands, and its enthalpy does not change. In an ideal gas, the temperature would not change either. In a real gas, the molecules attract each other, and as they move apart they spend part of their kinetic energy on overcoming that attraction. That is why the effect is larger in CO₂, whose molecules attract each other more, than in N₂.'])]

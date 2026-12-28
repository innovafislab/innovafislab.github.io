# Coeficiente adiabático (Meteorología y Termodinámica): el cilindro que oscila sobre el aire de un matraz
from esq import *
CAR='met-adi'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,r,h=116,112,37,9
    yb=Y-math.sqrt(r*r-h*h)
    # matraz con su tubo; en la pared de la derecha del tubo, el orificio
    o+=D('M%s 12V%sA%s %s 0 1 0 %s %sV54'%(f(X-h),f(yb),r,r,f(X+h),f(yb)),None,1.8,'none')+L(X+h,42,X+h,12,None,1.8)
    o+=Bc(X,Y,r-3,AZ,.16)
    o+=B(X-h+1.5,40,2*h-3,17,NA,2)+K(X-h-13,26,X-h-13,72,'',NA)+T(X-h-22,53,t('cilindro, _m_','cylinder, _m_'),None,13,'end')
    o+=F(X+h+3,48,X+h+26,44,AZ,2,7)+T(X+h+30,40,t('aire que','air that'),AZ,13,'start')+T(X+h+30,55,t('escapa','escapes'),AZ,13,'start')
    o+=F(X-r-44,Y,X-r-3,Y,AZ,2.2,8)+T(X-r-24,Y-9,t('aire','air'),AZ,13)+T(X,Y+5,'_p_, _V_',None,14)
    # su altura, con el periodo
    x,y=226,84;w=100;o+=F(x,y,x+w+12,y,None,1.5,7)+F(x,y+38,x,y-46,None,1.5,7)+T(x+w+9,y+17,'_t_',None,14)
    p=36;o+=O(x,x+w,y,w/p,24,NA,2.2);a=x+p*.25;b=a+p;o+=L(a,y-26,a,y-40,NA,1,'2 3')+L(b,y-26,b,y-40,NA,1,'2 3')+K(a,y-36,b,y-36,'',NA)+T((a+b)/2,y-42,'_T_',NA,15)
    return svg(344,156,o,t('Un cilindro de masa m oscila en el tubo de un matraz lleno de aire. El aire entra por un lado y escapa por un orificio del tubo cuando el cilindro sube. A la derecha, la altura del cilindro a lo largo del tiempo, con periodo T.','A cylinder of mass m oscillates in the tube of a flask full of air. The air comes in on one side and escapes through a hole in the tube when the cylinder rises. On the right, the height of the cylinder over time, with period T.'))
DIB={'':d}
EXP=[('','',['El aire que entra en el matraz empuja hacia arriba un cilindro que tapa el tubo casi sin rozarlo. Cuando el cilindro pasa por encima de un orificio, el aire escapa, la presión baja y el cilindro cae. Así oscila sin pararse, con el aire encerrado haciendo de muelle.',
 'Ese aire se comprime y se expande tan deprisa que no intercambia calor. Lo que cambia su presión depende entonces de su coeficiente adiabático, <i>γ</i>, que se obtiene del periodo, <i>T</i>. De <i>γ</i> se deducen los grados de libertad, <i>ν</i>, entre los que las moléculas reparten la energía.'],
 ['The air that enters the flask pushes up a cylinder that closes the tube almost without touching it. When the cylinder goes past a hole, the air escapes, the pressure drops and the cylinder falls. It thus oscillates without stopping, with the enclosed air acting as a spring.',
 'That air is compressed and expands so quickly that it exchanges no heat. How much its pressure changes then depends on its adiabatic coefficient, <i>γ</i>, which is obtained from the period, <i>T</i>. From <i>γ</i> come the degrees of freedom, <i>ν</i>, among which the molecules share the energy.'])]

# Coeficiente adiabático (Meteorología y Termodinámica): el cilindro que oscila sobre el aire de un matraz, que hace de muelle. Lo mueve af/met-adi/dib.js
from mov import *
CAR='met-adi'
def d(en):
    t=lambda a,b:b if en else a;o='';X,Y,r,h=116,116,36,9
    yb=Y-math.sqrt(r*r-h*h)
    # matraz con su tubo; en la pared de la derecha del tubo, el orificio
    o+=Bc(X,Y,r-2,AZ).replace('<circle','<circle class="ai" opacity=".22"')+GC('mo',''.join(Bc(0,0,2.1,AZ) for i in range(16)))+PA('mu','',AZ,1.8,None,NV)
    o+=D('M%s 12V%sA%s %s 0 1 0 %s %sV52'%(f(X-h),f(yb),r,r,f(X+h),f(yb)),None,1.8,'none')+L(X+h,42,X+h,12,None,1.8)
    o+=GC('ci',B(-h+1.5,-8.5,2*h-3,17,NA,2),TR(X,48))+T(X-h-9,53,t('cilindro, _m_','cylinder, _m_'),NA,12.5,'end')+L(X+h+1,50,X+h+9,60,GR,1)+T(X+h+7,72,t('orificio','hole'),None,12.5,'start')+GC('tm',T(X-r-9,Y+20,t('aire, como','air, like'),AZ,12.5,'end')+T(X-r-9,Y+35,t('un muelle','a spring'),AZ,12.5,'end'),NV)
    o+=GC('es',F(X+h+3,48,X+h+26,43,AZ,2,7)+T(X+h+30,38,t('aire que','air that'),AZ,12.5,'start')+T(X+h+30,53,t('escapa','escapes'),AZ,12.5,'start'))
    o+=F(X-r-44,Y,X-r-3,Y,AZ,2.2,8)+T(X-r-24,Y-9,t('aire','air'),AZ,12.5)+T(X,Y+r+17,t('aire del matraz, _p_, _V_','air in the flask, _p_, _V_'),None,12.5)
    # su altura, con el periodo
    x,y=222,92;w=108;p=36;o+=F(x,y,x+w+10,y,None,1.5,7)+L(x,y+36,x,y-36,None,1.5)+T(x+w+7,y+17,'_t_',None,14)+T(x+8,y-31,t('altura del cilindro','cylinder height'),NA,12.5,'start')+PA('cu',CV(lambda u:y-22*math.sin(2*math.pi*(u-x)/p),x,x+w,90),NA,2.2)+'<circle class="pu" r="0" fill="%s"/>'%NA
    o+=GC('gt',K(x+p*1.25,y+40,x+p*2.25,y+40,'',None)+T(x+p*1.75,y+57,'_T_',None,15)+L(x+p*1.25,y-20,x+p*1.25,y+44,GR,1,'2 3')+L(x+p*2.25,y-20,x+p*2.25,y+44,GR,1,'2 3'))
    s=svg(344,172,o,t('Un cilindro de masa m oscila en el tubo de un matraz lleno de aire. El aire entra por un lado y escapa por un orificio del tubo cuando el cilindro sube. A la derecha, la altura del cilindro a lo largo del tiempo, con periodo T.','A cylinder of mass m oscillates in the tube of a flask full of air. The air comes in on one side and escapes through a hole in the tube when the cylinder rises. On the right, the height of the cylinder over time, with period T.'))
    return FIG(s,'adi',[t('El aire que entra sube el cilindro. Al destapar el orificio, escapa aire, la presión baja y el cilindro cae.','The air coming in lifts the cylinder. Past the hole, air escapes, the pressure drops and the cylinder falls.'),
      t('Al caer, el cilindro comprime el aire del matraz, que lo devuelve hacia arriba, como un muelle.','As it falls, the cylinder compresses the air in the flask, which pushes it back up, like a spring.'),
      t('Es tan rápido que el aire no intercambia calor. La rigidez de ese muelle depende de %s, y da el periodo, %s.','It is so fast that no heat is exchanged. The stiffness of the spring depends on %s, and gives the period, %s.')%(it('γ'),it('T'))],0)
DIB={'':d}
EXP=[('','',['Un cilindro, de masa <i>m</i>, tapa casi sin rozarlo el tubo de un matraz al que llega aire. El cilindro oscila sin pararse, porque en cada subida deja salir por un orificio el aire que ha entrado, y el aire del matraz hace de muelle.',
  'Ese aire se comprime y se expande tan deprisa que no intercambia calor. La rigidez del muelle depende entonces del coeficiente adiabático del aire, <i>γ</i>, y por eso <i>γ</i> se obtiene del periodo de la oscilación, <i>T</i>. Con <i>γ</i> se calculan los grados de libertad, <i>ν</i>, entre los que las moléculas reparten la energía.'],
  ['A cylinder, of mass <i>m</i>, plugs, hardly touching it, the tube of a flask that air flows into. The cylinder keeps oscillating, because each time it rises it lets out through a hole the air that has come in, and the air in the flask acts as a spring.',
  'That air is compressed and expands so quickly that it does not exchange heat. The stiffness of the spring then depends on the adiabatic coefficient of air, <i>γ</i>, and so <i>γ</i> is obtained from the period of the oscillation, <i>T</i>. With <i>γ</i>, the degrees of freedom, <i>ν</i>, among which the molecules share the energy are worked out.'])]

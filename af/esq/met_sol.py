# Irradiación solar: la misma luz, repartida en más superficie si llega inclinada o si la fuente está más lejos. Lo mueve af/met-sol/dib.js
from mov import *
CAR='met-sol'
def d(en):
    t=lambda a,b:b if en else a;o=''
    # un panel que se inclina un ángulo alfa respecto de los rayos
    X,Y,l=100,80,44;a=math.radians(40)
    o+=GC('ry',''.join(FL('ra',12,Y-39+13*i,X-6,Y-39+13*i,AM,1.9,7) for i in range(7)))+PA('pa','M%s %sL%s %s'%(f(X-l*math.cos(a)),f(Y+l*math.sin(a)),f(X+l*math.cos(a)),f(Y-l*math.sin(a))),None,5)
    o+=L(X+4,Y,X+48,Y,GR,1.3,'4 3')+PA('an','',None,1.6)+GC('ta',T(0,0,'_α_',None,16),TR(X+38,Y-9))+T(84,17,t('según el ángulo','with the angle'),None,12.5)+T(252,17,t('según la distancia','with the distance'),None,12.5)+T(X-6,Y+62,t('célula solar','solar cell'),None,12.5)
    # la misma luz, al doble de distancia, en cuatro veces más superficie
    x,y=190,75;o+=Bc(x,y,5,AM)+''.join(L(x+7*math.cos(q),y+7*math.sin(q),x+11*math.cos(q),y+11*math.sin(q),AM,1.6) for q in [math.radians(i) for i in range(100,270,34)])+PA('co','',AM,1)+PA('q1','',None,1.6,None,'','rgba(201,154,60,.20)')+PA('q2','',None,1.6,None,'','rgba(201,154,60,.20)')+PA('qm','',None,1.2)
    o+=CO('d1',x,143,x+56,143,'currentColor')+CO('d2',x+56,143,x+112,143,'currentColor')+GC('t1',T(x+28,138,'_d_',None,14))+GC('t2',T(x+84,138,'_d_',None,14))
    # la irradiación
    o+=T(150,163,t('irradiación','irradiance'),NA,12.5,'end')+B(158,152,120,13,GR,3,.18)+'<rect class="ba" x="158" y="152" width="77" height="13" rx="3" fill="%s"/>'%NA
    s=svg(344,172,o,t('A la izquierda, los rayos llegan a una célula solar con un ángulo alfa. A la derecha, la luz de una fuente pequeña que pasa por un cuadrado a una distancia d se reparte, a una distancia doble, en cuatro.','On the left, the rays reach a solar cell at an angle alpha. On the right, the light of a small source that goes through a square at a distance d is spread over four at twice the distance.'))
    return FIG(s,'sol',[t('La irradiación es la potencia de la luz que llega a cada metro cuadrado de una superficie.','Irradiance is the power of the light that reaches each square metre of a surface.'),
      t('Al inclinar la célula solar, le llegan menos rayos. Por eso el Sol calienta menos cuando está bajo.','When the solar cell is tilted, fewer rays reach it. That is why the Sun heats less when it is low.'),
      t('Al doble de distancia, 2%s, la misma luz se reparte en una superficie cuatro veces mayor.','At twice the distance, 2%s, the same light is spread over an area four times larger.')%it('d')],2)
DIB={'':d}
EXP=[('','',['La irradiación es la potencia de la luz que recibe cada metro cuadrado de una superficie. Es proporcional al seno del ángulo entre los rayos y la superficie, <i>α</i>. Si la luz viene de una fuente pequeña, disminuye además con el cuadrado de la distancia, <i>d</i>, porque la misma luz se reparte en más superficie.',
  'En la práctica, un foco ilumina una célula solar, y se cambian el ángulo y la distancia. Con poca luz, la tensión que da la célula, <i>V</i>, es proporcional a la irradiación, y sirve para medirla.'],
  ['Irradiance is the power of the light received by each square metre of a surface. It is proportional to the sine of the angle between the rays and the surface, <i>α</i>. If the light comes from a small source, it also decreases with the square of the distance, <i>d</i>, because the same light is spread over a larger area.',
  'In the experiment, a lamp lights a solar cell, and the angle and the distance are changed. In dim light, the voltage given by the cell, <i>V</i>, is proportional to the irradiance, and is used to measure it.'])]

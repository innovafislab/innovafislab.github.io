# Irradiación solar: la misma luz, repartida en más superficie si llega inclinada o si la fuente está más lejos
from esq import *
CAR='met-sol'
def d(en):
    t=lambda a,b:b if en else a;o=''
    # superficie inclinada un ángulo alfa respecto de los rayos
    a=math.radians(40);X,Y=112,84;l=44;c,s=math.cos(a),math.sin(a)
    for i in range(-2,3):
        yy=Y+i*13;xx=X+(Y-yy)/math.tan(a);o+=F(14,yy,xx-3,yy,AM,1.9,7)
    o+=L(X-l*c,Y+l*s,X+l*c,Y-l*s,None,5)
    o+=L(X+4,Y,X+48,Y,GR,1.3,'4 3')+AR(X,Y,27,0,-40,NA,1.8,7)+T(X+37,Y-9,'_α_',NA,16)+T(X-6,Y+42,t('panel','panel'),None,13,'start')
    # la misma luz, al doble de distancia, en cuatro veces más superficie
    x,y=190,84;o+=Bc(x,y,5,AM)+''.join(L(x+7*math.cos(q),y+7*math.sin(q),x+11*math.cos(q),y+11*math.sin(q),AM,1.6) for q in [math.radians(i) for i in range(100,270,34)])
    def cua(X_,h,n):
        k=h*.42;q=[(X_-k,y-h/2+k*.62),(X_+k,y-h/2-k*.62),(X_+k,y+h/2-k*.62),(X_-k,y+h/2+k*.62)];r=P(q,None,1.6,'rgba(217,154,0,.20)',True)
        if n>1:r+=L(X_-k,y+k*.62,X_+k,y-k*.62,None,1.2)+L(X_,y-h/2,X_,y+h/2,None,1.2)
        return r,q
    r1,q1=cua(x+56,30,1);r2,q2=cua(x+112,60,4)
    for p in q2:o+=L(x,y,p[0],p[1],AM,1)
    o+=r2+r1+K(x,146,x+56,146,'_d_',NA,0,15)+K(x+56,146,x+112,146,'_d_',NA,0,15)+L(x,92,x,140,NA,1,'2 3')+L(x+56,108,x+56,140,NA,1,'2 3')
    return svg(344,166,o,t('A la izquierda, los rayos llegan a un panel con un ángulo alfa. A la derecha, la luz de una fuente pequeña que pasa por un cuadrado a una distancia d se reparte, a una distancia doble, en cuatro.','On the left, the rays reach a panel at an angle alpha. On the right, the light of a small source that goes through a square at a distance d is spread over four at twice the distance.'))
DIB={'':d}
EXP=[('','',['La irradiación es la potencia de la luz que recibe cada metro cuadrado de una superficie. Si la luz llega inclinada, se reparte en más superficie, y la irradiación es proporcional al seno del ángulo entre los rayos y la superficie, <i>α</i>. Por eso el Sol calienta menos cuando está bajo. Si la luz viene de una fuente pequeña, también importa la distancia, <i>d</i>. Al duplicar la distancia, la luz se reparte en una superficie cuatro veces mayor.',
  'En la práctica, un foco ilumina un panel, que es una célula solar, y se cambian el ángulo y la distancia. Con poca luz, la tensión que da la célula, <i>V</i>, es proporcional a la irradiación, y sirve para medirla.'],
  ['Irradiance is the power of the light received by each square metre of a surface. If the light arrives at a slant, it is spread over a larger area, and the irradiance is proportional to the sine of the angle between the rays and the surface, <i>α</i>. That is why the Sun heats less when it is low. If the light comes from a small source, the distance, <i>d</i>, also matters. When the distance is doubled, the light is spread over an area four times larger.',
  'In the experiment, a lamp lights a panel, which is a solar cell, and the angle and the distance are changed. In dim light, the voltage given by the cell, <i>V</i>, is proportional to the irradiance, and is used to measure it.'])]

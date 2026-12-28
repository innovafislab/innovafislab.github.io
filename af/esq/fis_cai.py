# Caída libre: la bola cae del electroimán al sensor, y el cronómetro mide lo que tarda
from esq import *
CAR='fis-cai'
def d(en):
    t=lambda a,b:b if en else a;o='';X=150;Y0,Y1=34,148
    # columna con su regla
    o+=R(X+22,14,13,146,GR,1.6,'none',2)+''.join(L(X+22,Y1-9.5*i,X+(27 if i%5 else 30),Y1-9.5*i,GR,1) for i in range(13))+B(X-6,160,60,5,GR,1.5,.55)
    # electroimán y sensor
    o+=B(X-14,Y0-15,36,12,AZ,2,.9)+B(X-14,Y1,36,7,AZ,2,.9)
    # la bola a intervalos de tiempo iguales
    for k in range(6):
        y=Y0+(Y1-Y0-7)*(k/5)**2;o+=Bc(X,y+1,5.5,NA,.95 if k in(0,) else .28+.13*k)
    o+=F(X-22,82,X-22,122,NA,2.2,8)+T(X-30,107,'_g_',NA,14,'end') if 0 else ''
    o+=T(X-22,Y0-6,t('electroimán','electromagnet'),None,13,'end')+T(X-22,Y1+8,t('sensor','sensor'),None,13,'end')
    o+=K(X+56,Y0-3,X+56,Y1,'_s_',NA,11,5)+L(X+37,Y0-3,X+50,Y0-3,NA,1,'2 3')+L(X+37,Y1,X+50,Y1,NA,1,'2 3')
    # el cronómetro, con sus dos cables
    o+=AP(270,72,62,34,'_t_',NA)+D('M%s %sC%s 8 300 20 301 72'%(X+22,Y0-9,X+90),None,1.3)+D('M%s %sC%s 160 300 156 301 106'%(X+22,Y1+4,X+90),None,1.3)+T(301,124,'',None)
    o+=T(340,22,t('empieza','starts'),None,13,'end')+T(340,168,t('se para','stops'),None,13,'end')
    return svg(344,172,o,t('Una bola cae desde un electroimán hasta un sensor, una distancia s. El cronómetro empieza al soltarla y se para cuando golpea el sensor. La bola, dibujada a intervalos de tiempo iguales, recorre cada vez más.','A ball falls from an electromagnet to a sensor, a distance s. The timer starts when it is released and stops when it hits the sensor. The ball, drawn at equal time intervals, covers more each time.'))
DIB={'':d}
EXP=[('','',['Una bola pequeña y densa cae casi sin rozamiento con el aire. La única fuerza que actúa sobre ella es su peso, proporcional a su masa, y por eso la aceleración es constante y la misma para cualquier cuerpo, la de la gravedad, <i>g</i>. El movimiento es uniformemente acelerado, y la distancia recorrida crece con el cuadrado del tiempo.',
 'La bola, de acero, está sujeta por un electroimán. Al cortar la corriente cae, y en ese instante arranca el cronómetro, que se para cuando la bola golpea el sensor de abajo. Midiendo el tiempo de caída con varias distancias, <i>s</i>, se obtiene <i>g</i>.'],
 ['A small, dense ball falls with hardly any air resistance. The only force acting on it is its weight, proportional to its mass, and so the acceleration is constant and the same for any body, that of gravity, <i>g</i>. The motion is uniformly accelerated, and the distance covered grows with the square of the time.',
 'The ball, made of steel, is held by an electromagnet. When the current is cut it falls, and at that instant the timer starts, which stops when the ball hits the sensor at the bottom. Measuring the time of fall with several distances, <i>s</i>, gives <i>g</i>.'])]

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
    o+=T(X-22,Y0-6,t('electroimán','electromagnet'),None,13,'end')+T(X-22,Y1+8,t('sensor','sensor'),None,13,'end')
    o+=K(X+56,Y0-3,X+56,Y1,'_s_',NA,11,5)+L(X+37,Y0-3,X+50,Y0-3,NA,1,'2 3')+L(X+37,Y1,X+50,Y1,NA,1,'2 3')
    # el cronómetro, con sus dos cables
    o+=AP(246,72,94,34,t('cronómetro _t_','stopwatch _t_'),NA)+D('M%s %sC%s 8 300 20 301 72'%(X+22,Y0-9,X+90),None,1.3)+D('M%s %sC%s 160 300 156 301 106'%(X+22,Y1+4,X+90),None,1.3)
    o+=T(340,22,t('empieza','starts'),None,13,'end')+T(340,168,t('se para','stops'),None,13,'end')
    return svg(344,172,o,t('Una bola cae desde un electroimán hasta un sensor, una distancia s. El cronómetro empieza al soltarla y se para cuando golpea el sensor. La bola, dibujada a intervalos de tiempo iguales, recorre cada vez más.','A ball falls from an electromagnet to a sensor, a distance s. The timer starts when it is released and stops when it hits the sensor. The ball, drawn at equal time intervals, covers more each time.'))
DIB={'':d}
EXP=[('','',['Un electroimán sujeta una bola de acero. Al cortar la corriente del electroimán, la bola cae y el cronómetro arranca. Cuando la bola golpea un sensor, situado a una distancia <i>s</i> por debajo, el cronómetro se para y da el tiempo de caída, <i>t</i>. La medida se repite con distintas distancias.',
  'El aire apenas frena una bola pequeña y densa, así que la única fuerza que cuenta durante la caída es su peso, que es constante y proporcional a la masa. Por eso la aceleración es constante e igual para todos los cuerpos. Es la aceleración de la gravedad, <i>g</i>, y se obtiene de <i>s</i> y <i>t</i>, porque la distancia crece con el cuadrado del tiempo.'],
  ['An electromagnet holds a steel ball. When the current of the electromagnet is cut, the ball falls and the stopwatch starts. When the ball hits a sensor, a distance <i>s</i> below, the stopwatch stops and gives the time of fall, <i>t</i>. The measurement is repeated with different distances.',
  'Air hardly slows down a small, dense ball, so the only force that counts during the fall is its weight, which is constant and proportional to the mass. That is why the acceleration is constant and the same for all bodies. It is the acceleration due to gravity, <i>g</i>, and it is obtained from <i>s</i> and <i>t</i>, because the distance grows with the square of the time.'])]

# Caída libre: la bola cae del electroimán al sensor, y el cronómetro mide lo que tarda. Lo mueve af/fis-cai/dib.js
from mov import *
CAR='fis-cai'
def d(en):
    t=lambda a,b:b if en else a;o='';X=136;Y0,Y1=30,150
    # columna con su regla, electroimán y sensor
    o+=R(X+22,8,13,154,GR,1.6,'none',2)+''.join(L(X+22,Y1-10*i,X+(27 if i%5 else 30),Y1-10*i,GR,1) for i in range(13))+B(X-6,162,60,5,GR,1.5,.55)
    o+=GC('im',B(X-14,Y0-19,36,12,AZ,2))+B(X-14,Y1+6,36,7,AZ,2,.9)
    # la bola, y dónde estaba a intervalos de tiempo iguales
    o+=''.join(GC('e%d'%i,Bc(0,0,5.5,NA,.35),TR(X,Y0+(Y1-Y0)*(i/4)**2)) for i in range(4))+GC('bo',Bc(0,0,6,NA),TR(X,Y1))
    o+=''.join(FL('v%d'%i,X-14,Y0+(Y1-Y0)*(i/4)**2-5.5*i-2,X-14,Y0+(Y1-Y0)*(i/4)**2,VI,2.2,7) for i in range(1,5))+GC('tv',T(X-24,Y0+62,t('velocidad','speed'),VI,12.5,'end'))+GC('tb',T(X-14,Y0+58,t('la bola, a','the ball, at'),NA,12.5,'end')+T(X-14,Y0+73,t('tiempos iguales','equal times'),NA,12.5,'end'))
    o+=T(X-22,Y0-9,t('electroimán','electromagnet'),None,12.5,'end')+T(X-22,Y1+14,t('sensor','sensor'),None,12.5,'end')
    o+=K(X+56,Y0,X+56,Y1,'_s_',None,11,5)+L(X+37,Y0,X+50,Y0,GR,1,'2 3')+L(X+37,Y1,X+50,Y1,GR,1,'2 3')
    # la mitad de tiempo, la cuarta parte de la distancia
    o+=GC('cu',K(X-20,Y0,X-20,Y0+30,'',None)+T(X-28,Y0+19,t('_s_/4 en _t_/2','_s_/4 in _t_/2'),None,13,'end')+K(X-104,Y0,X-104,Y1,'',None)+T(X-96,Y0+86,t('_s_ en _t_','_s_ in _t_'),None,13,'start'),NV)
    # el cronómetro, con sus dos cables
    o+=R(240,70,98,38,None,1.7,'none',4)+GC('cr',T(289,95,'0,404 s' if not en else '0.404 s',RO,16))+T(300,126,t('cronómetro, _t_','stopwatch, _t_'),None,12.5)+D('M%s %sC%s 6 262 16 262 70'%(X+22,Y0-13,X+80),None,1.3)+D('M%s %sC%s 164 246 152 246 108'%(X+22,Y1+9,X+70),None,1.3)
    s=svg(344,170,o,t('Una bola cae desde un electroimán hasta un sensor, una distancia s. El cronómetro empieza al soltarla y se para cuando golpea el sensor. La bola, dibujada a intervalos de tiempo iguales, recorre cada vez más.','A ball falls from an electromagnet to a sensor, a distance s. The timer starts when it is released and stops when it hits the sensor. The ball, drawn at equal time intervals, covers more each time.'))
    return FIG(s,'cai',[t('Al apagar el electroimán, la bola cae, y el cronómetro cuenta hasta que golpea el sensor.','When the electromagnet is turned off, the ball falls, and the stopwatch counts until it hits the sensor.'),
      t('Solo actúa el peso de la bola, que es constante, y su velocidad crece lo mismo en tiempos iguales.','Only the weight of the ball acts, which is constant, and its speed grows by the same amount in equal times.'),
      t('En la mitad de tiempo, %s/2, solo cae la cuarta parte, %s/4. La distancia crece con el cuadrado del tiempo.','In half the time, %s/2, it only falls a quarter, %s/4. The distance grows with the square of the time.')%(it('t'),it('s'))],0)
DIB={'':d}
EXP=[('','',['El aire apenas frena una bola pequeña y densa, así que la única fuerza que cuenta mientras cae es su peso, que es constante y proporcional a la masa. Por eso la aceleración es constante e igual para todos los cuerpos. Es la aceleración de la gravedad, <i>g</i>.',
  'En la práctica, un electroimán suelta una bola de acero a una distancia <i>s</i> de un sensor, y un cronómetro da el tiempo de caída, <i>t</i>. La medida se repite con distintas distancias. Como la distancia crece con el cuadrado del tiempo, de <i>s</i> y <i>t</i> se obtiene <i>g</i>.'],
  ['Air hardly slows down a small, dense ball, so the only force that counts while it falls is its weight, which is constant and proportional to the mass. That is why the acceleration is constant and the same for all bodies. It is the acceleration due to gravity, <i>g</i>.',
  'In the experiment, an electromagnet releases a steel ball at a distance <i>s</i> from a sensor, and a stopwatch gives the time of fall, <i>t</i>. The measurement is repeated with different distances. As the distance grows with the square of the time, <i>s</i> and <i>t</i> give <i>g</i>.'])]

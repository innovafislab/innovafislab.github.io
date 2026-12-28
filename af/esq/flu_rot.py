# Líquido en rotación: la celda que gira, con su parábola, y las dos fuerzas sobre una gota de la superficie. Lo mueve af/rot/dib.js
from mov import *
CAR='rot'
def d(en):
    t=lambda a,b:b if en else a;o='';X,a,Y,c=100,62,84,27;k=3*c/a**2;ys=lambda x:Y+c-k*(x-X)**2
    # la superficie de un líquido en una celda plana: el centro baja c y los bordes suben 2c
    o+=PA('agu',CV(ys,X-a,X+a,40)+'V148H%sZ'%f(X-a),AZ,1,None,'opacity=".28"',AZ).replace('stroke="%s"'%AZ,'stroke="none"')+PA('su',CV(ys,X-a,X+a,40),AZ,2.2)
    o+=P([(X-a,20),(X-a,148),(X+a,148),(X+a,20)],None,1.8)+L(X-a,Y,X+a,Y,GR,1.2,'4 3')
    o+=CO('cc',X,Y,X,Y+c)+GC('tc',T(-9,5,'_c_',NA,14,'end'),TR(X,Y+c/2))+K(X-a,160,X+a,160,'2_a_',NA,0,17)
    o+=L(X,6,X,36,GR,1.2,'4 3')+E(X,24,22,6,AZ,1.6)+Bc(X-15,28.4,3.6,AZ).replace('<circle','<circle class="gi"')+T(X+34,24,'_ω_',AZ,14,'start')+Bc(X+34,ys(X+34),4.6,RO).replace('<circle','<circle class="go"')
    # las fuerzas sobre la gota
    x,y=210,82;o+=GC('zo',PA('ta','',AZ,2.2)+PA('g1','',GR,1.2,'4 3')+FL('fp',x,y,x,y+44,RO,2.4,8)+FL('fc',x,y,x+40,y,NA,2.4,8)+FL('fs',x,y,x+40,y+44,None,2.4,9)+Bc(x,y,4.6,RO)+T(x-6,y+48,t('peso','weight'),RO,12,'end')+GC('tf',T(0,5,t('fuerza','centrifugal'),NA,12.5,'start')+T(0,20,t('centrífuga','force'),NA,12.5,'start'),TR(x+47,y))+GC('ts',T(0,0,t('suma','sum'),None,12.5),TR(x+40,y+60))+T(x+46,18,t('una gota de la','a drop on the'),None,12.5)+T(x+46,33,t('superficie, de cerca','surface, close up'),None,12.5))
    s=svg(344,182,o,t('A la izquierda, una celda de anchura 2a gira con velocidad angular omega; la superficie del agua es una parábola, y su centro queda a una altura c de la superficie en reposo. A la derecha, una gota de la superficie: la suma de su peso y de la fuerza centrífuga es perpendicular a la superficie.','On the left, a cell of width 2a turns with angular velocity omega; the surface of the water is a parabola, and its centre is at a height c from the surface at rest. On the right, a drop on the surface: the sum of its weight and the centrifugal force is perpendicular to the surface.'))
    return FIG(s,'rot',[t('Al girar la celda, el agua baja en el centro y sube en los bordes, con forma de parábola.','When the cell turns, the water goes down at the centre and up at the edges, forming a parabola.'),
      t('Sobre cada gota actúan su peso y una fuerza centrífuga, mayor cuanto más lejos del eje está.','Each drop is acted on by its weight and a centrifugal force, greater the farther it is from the axis.'),
      t('La superficie queda perpendicular a la suma. Al girar más deprisa se empina, y %s aumenta.','The surface is perpendicular to the sum. When turning faster it steepens, and %s increases.')%it('c')],2)
DIB={'':d}
EXP=[('','',['Una celda con agua gira alrededor de su eje con velocidad angular <i>ω</i>. Vistas desde la celda, sobre cada gota de agua actúan dos fuerzas, su peso y la fuerza centrífuga, que aumenta con la distancia al eje.',
  'En equilibrio, la superficie del agua es perpendicular a la suma de las dos fuerzas. Por eso es horizontal en el centro y cada vez más empinada hacia los bordes, con forma de parábola. La altura del centro respecto de la superficie en reposo, <i>c</i>, depende de <i>ω</i> y de la gravedad, <i>g</i>, y por eso sirve para medirla.'],
  ['A cell with water turns about its axis with angular velocity <i>ω</i>. Seen from the cell, two forces act on each drop of water, its weight and the centrifugal force, which increases with the distance to the axis.',
  'In equilibrium, the surface of the water is perpendicular to the sum of the two forces. That is why it is horizontal at the centre and steeper and steeper towards the edges, with the shape of a parabola. The height of the centre relative to the surface at rest, <i>c</i>, depends on <i>ω</i> and on gravity, <i>g</i>, and so it is used to measure it.'])]

# Líquido en rotación: la celda que gira, con su parábola, y las dos fuerzas sobre una gota de la superficie
from esq import *
CAR='rot'
def d(en):
    t=lambda a,b:b if en else a;o='';X,a,Y,c=100,62,84,27;k=3*c/a**2;ys=lambda x:Y+c-k*(x-X)**2
    # la superficie de un líquido en una celda plana: el centro baja c y los bordes suben 2c
    s=[(X-a+2*a*i/40,ys(X-a+2*a*i/40)) for i in range(41)]
    o+='<path d="M%s %sL%sL%s %sZ" fill="%s" opacity=".28"/>'%(f(X-a),148,'L'.join('%s %s'%(f(u),f(v)) for u,v in s),f(X+a),148,AZ)+P(s,AZ,2.2)
    o+=P([(X-a,20),(X-a,148),(X+a,148),(X+a,20)],None,1.8)+L(X-a,Y,X+a,Y,GR,1.2,'4 3')
    o+=K(X,Y,X,Y+c,'_c_',NA,12,5)+K(X-a,160,X+a,160,'2_a_',NA,0,17)
    o+=L(X,8,X,34,GR,1.2,'4 3')+D('M%s 24A22 6 0 1 0 %s 24'%(f(X-20),f(X+20)),AZ,2)+V(X+20,23,-math.pi/2-.5,AZ,8)+T(X+34,24,'_ω_',AZ,14,'start')
    # una gota de la superficie, a 19 puntos del eje: su peso, la fuerza centrífuga y la suma, perpendicular a la superficie
    x,y,h=220,72,58;w=h*2*k*19;q=math.atan2(w,h);u,v=math.cos(q),-math.sin(q)
    o+=L(x-50*u,y-50*v,x+58*u,y+58*v,AZ,2.2)+L(x,y+h,x+w,y+h,GR,1.2,'4 3')+L(x+w,y,x+w,y+h,GR,1.2,'4 3')
    o+=F(x,y,x,y+h,RO,2.2,8)+F(x,y,x+w,y,NA,2.2,8)+F(x,y,x+w,y+h,None,2.2,8)+Bc(x,y,4.5,AZ)
    o+=T(x-8,y+46,t('peso','weight'),RO,13,'end')+T(x+w,y+h+18,t('suma','sum'),None,13)+T(x+w+7,y+5,t('fuerza','centrifugal'),NA,13,'start')+T(x+w+7,y+20,t('centrífuga','force'),NA,13,'start')
    return svg(344,182,o,t('A la izquierda, una celda de anchura 2a gira con velocidad angular omega; la superficie del agua es una parábola, y su centro queda a una altura c de la superficie en reposo. A la derecha, una gota de la superficie: la suma de su peso y de la fuerza centrífuga es perpendicular a la superficie.','On the left, a cell of width 2a turns with angular velocity omega; the surface of the water is a parabola, and its centre is at a height c from the surface at rest. On the right, a drop on the surface: the sum of its weight and the centrifugal force is perpendicular to the surface.'))
DIB={'':d}
EXP=[('','',['Una celda con agua gira alrededor de su eje con velocidad angular <i>ω</i>. Vistas desde la celda, sobre cada gota de agua actúan dos fuerzas, su peso y la fuerza centrífuga, que aumenta con la distancia al eje.',
  'En equilibrio, la superficie del agua es perpendicular a la suma de las dos fuerzas. Por eso es horizontal en el centro y cada vez más empinada hacia los bordes, con forma de parábola. Cuanto más deprisa gira la celda, más baja el centro de la superficie. La altura del centro respecto de la superficie en reposo, <i>c</i>, depende también de la gravedad, <i>g</i>, y por eso sirve para medirla.'],
  ['A cell with water turns about its axis with angular velocity <i>ω</i>. Seen from the cell, two forces act on each drop of water, its weight and the centrifugal force, which increases with the distance to the axis.',
  'In equilibrium, the surface of the water is perpendicular to the sum of the two forces. That is why it is horizontal at the centre and steeper and steeper towards the edges, with the shape of a parabola. The faster the cell turns, the lower the centre of the surface goes. The height of the centre relative to the surface at rest, <i>c</i>, also depends on gravity, <i>g</i>, and so it is used to measure it.'])]

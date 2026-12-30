# Gradiente térmico vertical: el aire que sube desde el suelo caliente se expande y se enfría; a la derecha, su temperatura a cada altura. Lo mueve af/met-ear/dib.js
from mov import *
CAR='met-ear'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,k=66,152,12
    o+=B(x-4,y,150,6,VE,1,.6)+F(x,y,x,10,None,1.6,7)+T(x+8,13,t('altura, _z_','height, _z_'),None,12.5,'start')+T(x+70,y+19,t('suelo','ground'),VE,12.5)
    N=((1000,.11),(850,1.46),(700,3.01),(500,5.57),(250,10.5))
    for p,z in N:
        Y=y-z*k-1;o+=L(x,Y,336,Y,GR,1,'4 4')+T(x-7,Y+4 if p!=1000 else Y+3,'%d hPa'%p,None,11.5,'end')
    # el Sol calienta el suelo
    sx,sy=186,24;o+=Bc(sx,sy,9,AM)+''.join(L(sx+13*math.cos(a),sy+13*math.sin(a),sx+18*math.cos(a),sy+18*math.sin(a),AM,1.8) for a in [i*math.pi/4 for i in range(8)])+GC('so',''.join(F(q,50,q-7,y-5,AM,1.9,7) for q in (178,194)))
    # el aire sube, se expande y se enfría
    X=112;o+=PA('gl','',GR,1,None)+'<circle class="gb" cx="%s" cy="50" r="22" fill="%s" fill-opacity=".22" stroke="%s" stroke-width="2"/>'%(X,AZ,AZ)+GC('ga',''.join(Bc(0,0,2,AZ) for i in range(9)))+GC('tg',T(0,4,t('aire','air'),None,12.5,'start'),TR(X+27,50))
    # la temperatura a cada altura
    x2=236;o+=F(x2,y,340,y,None,1.5,7)+T(340,y+19,t('temperatura, _T_','temperature, _T_'),RO,12.5,'end')+PA('cz','M%s %sL%s %s'%(326,y,f(326-10.5*8),f(y-10.5*k)),RO,2.3)+GC('pt',''.join(Bc(326-z*8,y-z*k-1,3.8,RO) for p,z in N))+'<circle class="pu" r="0" fill="%s"/>'%RO
    s=svg(344,174,o,t('El Sol calienta el suelo, y el aire que está en contacto con él sube. Al subir por los niveles de presión, de 1000 a 250 hPa, el aire se expande y se enfría. A la derecha, la temperatura en cada nivel, que disminuye con la altura.','The Sun heats the ground, and the air in contact with it rises. As it rises through the pressure levels, from 1000 to 250 hPa, the air expands and cools down. On the right, the temperature at each level, which decreases with height.'))
    return FIG(s,'ear',[t('El Sol calienta el suelo, y el suelo calienta el aire que está en contacto con él.','The Sun heats the ground, and the ground heats the air in contact with it.'),
      t('Al subir ese aire, la presión que lo rodea disminuye. El aire se expande y, al expandirse, se enfría.','As that air rises, the pressure around it decreases. The air expands and, as it expands, it cools.'),
      t('La temperatura, %s, baja %s grados por kilómetro. %s se obtiene con %s en los cinco niveles de presión.','The temperature, %s, drops %s degrees per kilometre. %s is obtained from %s at the five pressure levels.')%(it('T'),it('Γ'),it('Γ'),it('T'))],2)
DIB={'':d}
EXP=[('','',['En la troposfera, el aire se calienta por abajo, en contacto con el suelo, y al subir se expande y se enfría. Por eso la temperatura suele disminuir con la altura, <i>z</i>. El número de grados que baja la temperatura por kilómetro es el gradiente térmico vertical, <i>Γ</i>.',
  'En la práctica se consulta un modelo meteorológico, que da la temperatura del aire en varios niveles de presión, desde 1000&nbsp;hPa, junto al suelo, hasta 250&nbsp;hPa, a unos 10&nbsp;km. Con esas temperaturas se obtiene <i>Γ</i>, que indica si el aire que empieza a subir seguirá subiendo o volverá a bajar.'],
  ['In the troposphere, the air is heated from below, in contact with the ground, and as it rises it expands and cools. That is why the temperature usually decreases with height, <i>z</i>. The number of degrees the temperature drops per kilometre is the lapse rate, <i>Γ</i>.',
  'In the exercise, a weather model is consulted, which gives the air temperature at several pressure levels, from 1000&nbsp;hPa, near the ground, to 250&nbsp;hPa, at about 10&nbsp;km. Those temperatures give <i>Γ</i>, which tells whether air that starts to rise will keep rising or come back down.'])]

# Gradiente térmico vertical: la temperatura del aire en los niveles de presión
from esq import *
CAR='met-ear'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,k=96,150,214,11.6
    P_=((1000,.11,17),(850,1.46,9),(700,3.01,-1),(500,5.57,-16),(250,10.5,-50))
    tx=lambda T_:x+34+(T_+52)*2.35
    # el suelo y los niveles
    o+=B(x-4,y,w+22,6,VE,1,.6)+F(x,y,x,8,None,1.6,7)+T(x+9,17,'_z_',None,14,'start')
    for p,z,T_ in P_:
        Y=y-z*k-1;o+=L(x,Y,x+w,Y,GR,1,'4 4')+T(x-8,Y+4 if p!=1000 else Y+3,'%d hPa'%p,None,12,'end')
    a,b=(20-(-48))/10.5,0
    o+=L(tx(19),y,tx(19-6.55*11.0),y-11.0*k,NA,2.2)+''.join(Bc(tx(T_),y-z*k-1,4,AZ) for p,z,T_ in P_)
    # la pendiente
    z1,z2=6.4,8.6;T1,T2=19-6.55*z1,19-6.55*z2;o+=L(tx(T1),y-z1*k,tx(T1),y-z2*k,None,1.4)+L(tx(T1),y-z2*k,tx(T2),y-z2*k,None,1.4)
    o+=T(tx(T1)+7,y-(z1+z2)/2*k+5,'Γ',None,16,'start')
    o+=T(x+w/2+30,y+22,t('temperatura','temperature'),AZ,13)+F(x+w/2+76,y+18,x+w/2+108,y+18,AZ,1.6,7)
    return svg(344,178,o,t('Temperatura del aire en cinco niveles de presión, de 1000 hPa junto al suelo a 250 hPa. Los puntos se alinean en una recta que baja con la altura z. Su pendiente es el gradiente gamma.','Air temperature at five pressure levels, from 1000 hPa near the ground to 250 hPa. The points line up along a straight line that decreases with height z. Its slope is the lapse rate gamma.'))
DIB={'':d}
EXP=[('','',['El Sol calienta el suelo, y el suelo calienta el aire que está en contacto con él. Cuando ese aire sube, la presión disminuye, y el aire se expande y se enfría. Por eso, en la troposfera, la temperatura suele disminuir con la altura, <i>z</i>. El número de grados que baja la temperatura por kilómetro es el gradiente térmico vertical, <i>Γ</i>.',
  'En la práctica se consulta un modelo meteorológico, que da la temperatura del aire en varios niveles de presión, desde 1000&nbsp;hPa, junto al suelo, hasta 250&nbsp;hPa, a unos 10&nbsp;km. Con esas temperaturas se obtiene <i>Γ</i>, que indica si el aire que empieza a subir seguirá subiendo o volverá a bajar.'],
  ['The Sun heats the ground, and the ground heats the air in contact with it. When that air rises, the pressure decreases, and the air expands and cools. That is why, in the troposphere, the temperature usually decreases with height, <i>z</i>. The number of degrees the temperature drops per kilometre is the lapse rate, <i>Γ</i>.',
  'In the exercise, a weather model is consulted, which gives the air temperature at several pressure levels, from 1000&nbsp;hPa, near the ground, to 250&nbsp;hPa, at about 10&nbsp;km. Those temperatures give <i>Γ</i>, which tells whether air that starts to rise will keep rising or come back down.'])]

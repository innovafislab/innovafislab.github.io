# Gradiente térmico vertical: el aire que sube desde el suelo caliente, por los niveles de presión, se expande y se enfría
from esq import *
CAR='met-ear'
def d(en):
    t=lambda a,b:b if en else a;o='';x,y,w,k=84,152,236,12
    o+=B(x-4,y,w+16,6,VE,1,.6)+F(x,y,x,10,None,1.6,7)+T(x+9,19,'_z_',None,14,'start')
    for p,z in ((1000,.11),(850,1.46),(700,3.01),(500,5.57),(250,10.5)):
        Y=y-z*k-1;o+=L(x,Y,x+w-(44 if p==250 else 0),Y,GR,1,'4 4')+T(x-8,Y+4 if p!=1000 else Y+3,'%d hPa'%p,None,12,'end')
    # el Sol calienta el suelo
    sx,sy=318,24;o+=Bc(sx,sy,9,AM)+''.join(L(sx+13*math.cos(a),sy+13*math.sin(a),sx+18*math.cos(a),sy+18*math.sin(a),AM,1.8) for a in [i*math.pi/4 for i in range(8)])
    for q in (0,18):o+=F(316-q,50,308-q,y-5,AM,1.9,7)
    # el aire sube, se expande y se enfría
    X=150
    for r,z,c in ((10,1.05,RO),(15.5,4.1,'#a06a86'),(22,8.3,AZ)):o+=C(X,y-z*k,r,c,1.9,c.replace('#','#')+'33')
    o+=F(X,y-2.25*k,X,y-2.72*k,None,1.9,7)+F(X,y-5.65*k,X,y-6.25*k,None,1.9,7)
    o+=T(X+30,y-8.3*k+4,t('más frío','colder'),AZ,13,'start')+T(X+30,y-4.1*k+4,t('se expande','it expands'),None,13,'start')+T(X+30,y-1.05*k+5,t('más caliente','warmer'),RO,13,'start')
    o+=T(x+w/2+6,y+23,t('_T_ baja Γ grados por kilómetro','_T_ drops Γ degrees per kilometre'),None,13)
    return svg(344,180,o,t('El Sol calienta el suelo, y el aire que está en contacto con él sube. Al subir por los niveles de presión, de 1000 a 250 hPa, el aire se expande y se enfría. La temperatura baja gamma grados en cada kilómetro.','The Sun heats the ground, and the air in contact with it rises. As it rises through the pressure levels, from 1000 to 250 hPa, the air expands and cools down. The temperature drops gamma degrees per kilometre.'))
DIB={'':d}
EXP=[('','',['El Sol calienta el suelo, y el suelo calienta el aire que está en contacto con él. Cuando ese aire sube, la presión disminuye, y el aire se expande y se enfría. Por eso, en la troposfera, la temperatura suele disminuir con la altura, <i>z</i>. El número de grados que baja la temperatura por kilómetro es el gradiente térmico vertical, <i>Γ</i>.',
  'En la práctica se consulta un modelo meteorológico, que da la temperatura del aire en varios niveles de presión, desde 1000&nbsp;hPa, junto al suelo, hasta 250&nbsp;hPa, a unos 10&nbsp;km. Con esas temperaturas se obtiene <i>Γ</i>, que indica si el aire que empieza a subir seguirá subiendo o volverá a bajar.'],
  ['The Sun heats the ground, and the ground heats the air in contact with it. When that air rises, the pressure decreases, and the air expands and cools. That is why, in the troposphere, the temperature usually decreases with height, <i>z</i>. The number of degrees the temperature drops per kilometre is the lapse rate, <i>Γ</i>.',
  'In the exercise, a weather model is consulted, which gives the air temperature at several pressure levels, from 1000&nbsp;hPa, near the ground, to 250&nbsp;hPa, at about 10&nbsp;km. Those temperatures give <i>Γ</i>, which tells whether air that starts to rise will keep rising or come back down.'])]

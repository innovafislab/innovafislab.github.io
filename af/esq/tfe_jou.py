# Joule-Thomson: el gas que atraviesa un disco poroso y se expande; dos moléculas que se atraen, de cerca, y lo que se enfría cada gas. Lo mueve af/tfe-joule/dib.js
from mov import *
CAR='tfe-joule'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1,y0,h=46,300,40,46;xm=(x0+x1)/2
    o+=L(x0,y0,x1,y0,None,1.9)+L(x0,y0+h,x1,y0+h,None,1.9)+R(xm-9,y0,18,h,None,1.4,'rgba(139,152,166,.45)',0)+GC('mo',''.join(Bc(0,0,2.5,NJ) for i in range(46)))
    for i in range(5):
        for j in range(7):
            if (i+j)%2:o+=Bc(xm-6.4+i*3.2,y0+4+j*6.4,1.1,'currentColor')
    o+=F(8,y0+h/2,x0-6,y0+h/2,None,2.4,9)+F(x1+6,y0+h/2,x1+38,y0+h/2,None,2.4,9)+T((x0+2)/2,y0+h/2-9,'gas',None,12.5)+T(x1+22,y0+h/2-9,'gas',None,12.5)
    for x,c,p in ((x0+52,NJ,'_P_~{1}, _T_~{1}'),(x1-48,AZ,'_P_~{2}, _T_~{2}')):o+=T(x,y0-12,p,c,15)
    o+=T(xm,y0-12,t('disco poroso','porous disc'),None,12.5)
    # dos moléculas que se separan, y cada vez van más despacio
    y=128;o+=R(14,y-25,164,50,GR,1.3,'none',6)+GC('pr',''.join(FL('v%d'%i,0,0,10,0,None,1.9,7)+FL('f%d'%i,0,0,10,0,VE,1.9,7)+Bc(0,0,5,NJ).replace('<circle','<circle class="m%d"'%i) for i in (0,1)))+T(96,y+42,t('dos moléculas, de cerca','two molecules, close up'),None,12.5)+GC('at',T(96,y-11,t('atracción','attraction'),VE,12)+T(96,y+21,t('velocidad','velocity'),None,12))
    # lo que se enfría cada gas
    for i,(n,w) in enumerate((('N₂',22),('CO₂',88))):
        yy=108+24*i;o+=T(226,yy+12,n,None,13,'end')+B(234,yy,96,15,GR,3,.18)+'<rect class="b%d" x="234" y="%s" width="%s" height="15" rx="3" fill="%s"/>'%(i,yy,w,AZ)
    o+=T(267,y+42,t('lo que se enfría cada gas','how much each gas cools'),AZ,12)
    s=svg(344,176,o,t('Un gas a la presión P1 y la temperatura T1 atraviesa un disco poroso. Al otro lado, a menos presión, sus moléculas están más separadas y la temperatura T2 es menor. El CO2 se enfría más que el N2.','A gas at pressure P1 and temperature T1 goes through a porous disc. On the other side, at a lower pressure, its molecules are further apart and the temperature T2 is lower. CO2 cools more than N2.'))
    return FIG(s,'jou',[t('El gas atraviesa el disco poroso y se expande. Sus moléculas quedan más separadas.','The gas goes through the porous disc and expands. Its molecules are left farther apart.'),
      t('En un gas real, las moléculas se atraen. Al separarse van más despacio, y el gas se enfría.','In a real gas, the molecules attract each other. As they move apart they slow down, and the gas cools.'),
      t('Las moléculas del CO₂ se atraen más que las del N₂. Por eso el CO₂ se enfría más.','The molecules of CO₂ attract each other more than those of N₂. That is why CO₂ cools more.')],1)
DIB={'':d}
EXP=[('','',['Un gas a presión, <i>P</i><sub>1</sub>, atraviesa un disco poroso, se expande hasta la presión del laboratorio, <i>P</i><sub>2</sub>, y sale más frío. Es el efecto Joule-Thomson. En la práctica se mide la diferencia de temperatura entre los dos lados del disco con varias presiones.',
  'El gas apenas intercambia calor al expandirse, y su entalpía no cambia. En un gas ideal, la temperatura tampoco cambiaría. En un gas real, las moléculas gastan parte de su energía cinética en vencer la atracción entre ellas, y el gas se enfría.'],
  ['A gas under pressure, <i>P</i><sub>1</sub>, goes through a porous disc, expands to the pressure of the laboratory, <i>P</i><sub>2</sub>, and comes out colder. This is the Joule-Thomson effect. In the experiment, the temperature difference between the two sides of the disc is measured with several pressures.',
  'The gas hardly exchanges heat as it expands, and its enthalpy does not change. In an ideal gas, the temperature would not change either. In a real gas, the molecules spend part of their kinetic energy on overcoming the attraction between them, and the gas cools.'])]

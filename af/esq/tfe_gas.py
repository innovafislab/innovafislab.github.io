# Capacidad calorífica de los gases: el aire de la botella, calentado por un filamento a volumen constante
from esq import *
CAR='tfe-gases'
def d(en):
    t=lambda a,b:b if en else a;o='';X=86
    # botella con tapón, filamento y tubo al manómetro
    o+=D('M%d 34V52C%d 62 %d 62 %d 78V134q0 5 5 5H%dq5 0 5 -5V78C%d 62 %d 62 %d 52V34'%(X-9,X-9,X-36,X-36,X+31,X+36,X+9,X+9),None,1.8,'rgba(63,134,201,.13)')+B(X-11,26,22,14,RO,2,.85)
    o+=P([(X-14,112)]+[(X-14+i*4,112+(6 if i%2 else -6)) for i in range(1,7)]+[(X+14,112)],RO,2.2)
    o+=P([(X-14,112),(X-14,124),(28,124),(28,112)],RO,1.5)+P([(X+14,112),(X+14,130),(18,130),(18,112)],RO,1.5)+AP(4,84,36,28,'_U_, _I_',NA,'none',12)
    o+=D('M%d 26V16H164V60'%X,None,2.4)+AP(141,60,46,30,'Δ_p_',NA,'none',14)+T(164,106,t('manómetro','manometer'),None,13)
    o+=T(X,96,t('aire','air'),AZ,13)+T(52,152,t('filamento','filament'),RO,13)
    # la presión, mientras se calienta
    x,y=218,124;w=104;o+=F(x,y,x+w+12,y,None,1.6,7)+F(x,y,x,28,None,1.6,7)+T(x+w+8,y+17,'_t_',None,14)+T(x-7,38,'_p_',None,14,'end')
    a,b=x+20,x+62;o+=P([(x,y-24),(a,y-24),(b,y-76)]+[(b+i,y-24-52*math.exp(-i/90)) for i in range(0,41,4)],AZ,2.4)+L(a,y-24,a,y-2,NA,1,'2 3')+L(b,y-74,b,y-2,NA,1,'2 3')+K(a,y+10,b,y+10,'Δ_t_',NA,0,17)+L(x+2,y-76,b,y-76,NA,1,'2 3')+K(x+9,y-24,x+9,y-76,'Δ_p_',NA,7,-1,'start')
    return svg(344,158,o,t('Un filamento calienta el aire de una botella cerrada y un manómetro mide cuánto sube su presión. A la derecha, la presión crece mientras se calienta y luego baja despacio.','A filament heats the air of a closed bottle and a manometer measures how much its pressure rises. On the right, the pressure grows while it is heated and then drops slowly.'))
DIB={'':d}
EXP=[('','',['Un filamento calienta, durante unos segundos, el aire encerrado en una botella. Como el volumen apenas cambia, el aire casi no hace trabajo, y el calor aumenta su energía interna. La temperatura y la presión del aire suben.',
  'Un manómetro mide el aumento de presión, Δ<i>p</i>, y con él se calcula cuánto se ha calentado el aire. Así se obtiene la capacidad calorífica molar, <i>C<sub>V</sub></i>, que es el calor necesario para calentar un mol un grado. Su valor depende de los grados de libertad entre los que las moléculas reparten la energía.'],
  ['A filament heats, for a few seconds, the air enclosed in a bottle. As the volume hardly changes, the air does almost no work, and the heat increases its internal energy. The temperature and the pressure of the air rise.',
  'A manometer measures the rise in pressure, Δ<i>p</i>, which tells how much the air has warmed up. This gives the molar heat capacity, <i>C<sub>V</sub></i>, which is the heat needed to warm one mole by one degree. Its value depends on the degrees of freedom among which the molecules share the energy.'])]

# Capacidad calorífica de los gases: el aire de la botella, calentado por un filamento a volumen constante; sus moléculas y su presión. Lo mueve af/tfe-gases/dib.js
from mov import *
CAR='tfe-gases'
def d(en):
    t=lambda a,b:b if en else a;o='';X=88
    # botella con tapón, filamento y tubo al manómetro; las moléculas del aire
    o+=D('M%d 34V52C%d 62 %d 62 %d 78V134q0 5 5 5H%dq5 0 5 -5V78C%d 62 %d 62 %d 52V34'%(X-9,X-9,X-38,X-38,X+33,X+38,X+9,X+9),None,1.8,'rgba(85,131,196,.10)')+B(X-11,26,22,14,PZ,2)+GC('mo',''.join(Bc(0,0,2.6,AZ) for i in range(16)))
    o+=PA('fi','M%d 118'%(X-16)+''.join('L%s %s'%(f(X-16+i*4),118+(6 if i%2 else -6)) for i in range(1,8))+'L%d 118'%(X+16),NJ,2.2)+P([(X-16,118),(X-16,130),(26,130),(26,112)],NJ,1.5)+P([(X+16,118),(X+16,134),(16,134),(16,112)],NJ,1.5)+AP(3,84,36,28,'_U_, _I_',None,'none',12)+T(21,78,t('fuente','supply'),None,12)
    o+=D('M%d 26V16H166V56'%X,None,2.4)+C(166,74,18,None,1.8)+GC('ag',L(0,5,0,-12,NA,2.4),TR(166,76,-30))+Bc(166,80,2.2,NA)+T(166,108,t('manómetro','manometer'),None,12.5)
    o+=T(X,79,t('aire','air'),AZ,12.5)+T(X,155,t('filamento','filament'),NJ,12.5)
    # la presión, mientras se calienta
    x,y=228,124;w=96;o+=F(x,y,x+w+12,y,None,1.6,7)+F(x,y,x,28,None,1.6,7)+T(x+w+13,y+31,t('tiempo','time'),None,12.5,'end')+T(x+7,20,t('presión, _p_','pressure, _p_'),NA,12.5,'start')
    a,b=x+20,x+56;o+=PA('cu','M%s %sL%s %sL%s %sL%s %s'%(x,y-24,a,y-24,b,y-76,x+w,y-56),NA,2.4)+'<circle class="pu" r="0" fill="%s"/>'%NA
    o+=GC('gt',L(a,y-24,a,y-2,GR,1,'2 3')+L(b,y-74,b,y-2,GR,1,'2 3')+K(a,y+10,b,y+10,'Δ_t_',None,0,17))+GC('gp',L(x+2,y-76,b,y-76,GR,1,'2 3')+K(x+9,y-24,x+9,y-76,'Δ_p_',NA,7,-1,'start'))
    s=svg(344,160,o,t('Un filamento calienta el aire de una botella cerrada y un manómetro mide cuánto sube su presión. A la derecha, la presión crece mientras se calienta y luego baja despacio.','A filament heats the air of a closed bottle and a manometer measures how much its pressure rises. On the right, the pressure grows while it is heated and then drops slowly.'))
    return FIG(s,'gas',[t('El filamento da calor al aire de la botella durante un tiempo Δ<i>t</i>, y sus moléculas se mueven más deprisa.','The filament gives heat to the air in the bottle for a time Δ<i>t</i>, and its molecules move faster.'),
      t('Como el volumen no cambia, las moléculas chocan más fuerte con las paredes, y la presión sube Δ<i>p</i>.','As the volume does not change, the molecules hit the walls harder, and the pressure rises by Δ<i>p</i>.')],1)
DIB={'':d}
EXP=[('','',['Un filamento calienta, durante unos segundos, el aire encerrado en una botella. Como el volumen apenas cambia, el aire casi no hace trabajo, y el calor aumenta su energía interna.',
  'Un manómetro mide el aumento de presión, Δ<i>p</i>, y con él se calcula cuánto se ha calentado el aire. Así se obtiene la capacidad calorífica molar, <i>C<sub>V</sub></i>, que es el calor necesario para calentar un mol un grado. Su valor depende de los grados de libertad entre los que las moléculas reparten la energía.'],
  ['A filament heats, for a few seconds, the air enclosed in a bottle. As the volume hardly changes, the air does almost no work, and the heat increases its internal energy.',
  'A manometer measures the rise in pressure, Δ<i>p</i>, which tells how much the air has warmed up. This gives the molar heat capacity, <i>C<sub>V</sub></i>, which is the heat needed to warm one mole by one degree. Its value depends on the degrees of freedom among which the molecules share the energy.'])]

# Curvas IDF: el pluviómetro de balancín y la intensidad según la duración y el periodo de retorno
from esq import *
CAR='met-idf'
def d(en):
    t=lambda a,b:b if en else a;o='';X=82
    # lluvia, embudo y balancín
    for a,b in ((52,10),(70,20),(92,8),(110,22),(62,34),(100,36)):o+=L(a,b,a-2,b+9,AZ,1.8)
    o+=P([(X-36,50),(X-36,60),(X-5,84),(X-5,94),(X+5,94),(X+5,84),(X+36,60),(X+36,50)],None,1.8)
    o+=Bc(X,100,2.4,AZ)+'<g transform="rotate(14 %d 122)">'%X+P([(X-26,108),(X-20,122),(X,122),(X,106),(X,122),(X+20,122),(X+26,108)],None,1.8)+'</g>'+P([(X-6,136),(X,124),(X+6,136)],None,1.6)
    o+=T(X,154,t('pluviómetro','rain gauge'),None,13)+T(X,171,t('0,2 mm por vuelco','0.2 mm per tip'),None,12.5)+T(X+31,122,t('balancín','rocker'),None,12.5,'start')
    # las curvas
    x,y=196,126;w=104;o+=F(x,y,x+w+20,y,None,1.6,7)+F(x,y,x,18,None,1.6,7)+T(x+w+16,y+17,'_t_',None,14)+T(x-7,28,'_I_',None,14,'end')
    for a,c,n in ((104,RO,'100'),(62,NA,'10'),(28,AZ,'2')):
        p=[(x+i,y-a*((4+19)/(i+19))**.7) for i in range(4,w+1,4)];o+=P(p,c,2.3)+T(x+w+5,p[-1][1]+4,n,c,12.5,'start')
    o+=T(x+w+26,y-52,t('_T_ (años)','_T_ (years)'),None,12.5,'end')
    return svg(344,178,o,t('Un pluviómetro recoge la lluvia y la mide con un balancín que vuelca cada 0,2 milímetros. A la derecha, la intensidad de la lluvia disminuye con la duración, y es mayor cuanto mayor es el periodo de retorno.','A rain gauge collects the rain and measures it with a rocker that tips every 0.2 millimetres. On the right, the rain intensity decreases with the duration, and it is higher the longer the return period.'))
DIB={'':d}
EXP=[('','',['Las lluvias muy intensas duran poco. Cuanto más dura un episodio de lluvia, menor es su intensidad media, <i>I</i>. Una curva IDF, de intensidad, duración y frecuencia, resume las lluvias de muchos años en un lugar. Para cada duración, <i>t</i>, la curva da la intensidad que se alcanza o se supera, de media, una vez cada <i>T</i> años, el periodo de retorno. Con estas curvas se dimensionan presas, puentes y alcantarillas.',
  'En la práctica se construye una de esas curvas, midiendo con un pluviómetro la lluvia que cae en distintas duraciones. El embudo del pluviómetro lleva el agua a un balancín, que vuelca cada 0,2&nbsp;mm. Un milímetro de lluvia es un litro por metro cuadrado.'],
  ['Very intense rain does not last long. The longer a rain episode lasts, the lower its mean intensity, <i>I</i>. An IDF curve, for intensity, duration and frequency, sums up the rain of many years in one place. For each duration, <i>t</i>, the curve gives the intensity that is reached or exceeded, on average, once every <i>T</i> years, the return period. These curves are used to size dams, bridges and sewers.',
  'In the experiment, one of these curves is built, measuring with a rain gauge the rain that falls in different durations. The funnel of the rain gauge takes the water to a rocker, which tips every 0.2&nbsp;mm. One millimetre of rain is one litre per square metre.'])]

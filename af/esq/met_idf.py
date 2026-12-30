# Curvas IDF: el pluviómetro de balancín, que cuenta vuelcos, y la intensidad según la duración y el periodo de retorno. Lo mueve af/met-idf/dib.js
from mov import *
CAR='met-idf'
cur=lambda a,i:a*((4+19)/(i+19))**.7
def d(en):
    t=lambda a,b:b if en else a;o='';X=70
    # lluvia, embudo y balancín
    o+=GC('ll',''.join(L(0,0,-2,8,AZ,1.8) for i in range(12)))+P([(X-36,50),(X-36,60),(X-5,84),(X-5,94),(X+5,94),(X+5,84),(X+36,60),(X+36,50)],None,1.8)
    o+='<circle class="go" cx="%s" cy="100" r="2.6" fill="%s"/>'%(X,AZ)+GC('ba',B(-22,-11,20,10,AZ,1,.45).replace('<rect','<rect class="w0"')+B(2,-11,20,10,AZ,1,.45).replace('<rect','<rect class="w1"')+P([(-26,-14),(-20,0),(0,0),(0,-16),(0,0),(20,0),(26,-14)],None,1.8),'transform="translate(%s 122) rotate(14)"'%X)+P([(X-6,136),(X,124),(X+6,136)],None,1.6)
    o+=T(X+32,112,t('balancín','rocker'),None,12.5,'start')+R(X-34,144,68,21,None,1.5,'none',3)+GC('cn',T(X,159,'1,4 mm',AZ,13))+T(X+40,159,t('lluvia','rain'),None,12.5,'start')
    # las curvas
    x,y=206,134;w=104;o+=F(x,y,x+w+20,y,None,1.6,7)+F(x,y,x,18,None,1.6,7)+T(x+w+20,y+17,t('duración, _t_','duration, _t_'),None,12.5,'end')+T(x+9,14,t('intensidad, _I_','intensity, _I_'),None,12.5,'start')+T(X+41,66,t('embudo','funnel'),None,12.5,'start')
    for k,a,c,n in (('u2',112,VI,'100'),('u1',66,NJ,'10'),('u0',18,VE,'2')):
        pt=[(x+i,y-cur(a,i)) for i in range(4,w+1,4)];o+=GC(k,P(pt,c,2.3)+T(x+w+5,pt[-1][1]+(1 if n=='2' else 4),n,c,12.5,'start'))
    o+=GC('ta',T(x+w+30,y-62,t('_T_ (años)','_T_ (years)'),None,12.5,'end'))+'<circle class="pu" r="0" fill="%s"/>'%NJ
    s=svg(344,176,o,t('Un pluviómetro recoge la lluvia y la mide con un balancín que vuelca cada 0,2 milímetros. A la derecha, la intensidad de la lluvia disminuye con la duración, y es mayor cuanto mayor es el periodo de retorno.','A rain gauge collects the rain and measures it with a rocker that tips every 0.2 millimetres. On the right, the rain intensity decreases with the duration, and it is higher the longer the return period.'))
    return FIG(s,'idf',[t('El embudo lleva la lluvia a un balancín, que vuelca cada 0,2 mm. Los vuelcos dan la lluvia caída.','The funnel takes the rain to a rocker, which tips every 0.2 mm. The tips give the rain that has fallen.'),
      t('Las lluvias muy intensas duran poco. Cuanto más dura la lluvia, menor es su intensidad media, %s.','Very intense rain does not last long. The longer the rain lasts, the lower its mean intensity, %s.')%it('I'),
      t('Las lluvias más intensas son también más raras. %s dice cada cuántos años, de media, se repiten.','The most intense rains are also rarer. %s tells how often, in years, they come back on average.')%it('T')],2)
DIB={'':d}
EXP=[('','',['Una curva IDF, de intensidad, duración y frecuencia, resume las lluvias de muchos años en un lugar. Para cada duración, <i>t</i>, la curva da la intensidad media, <i>I</i>, que se alcanza o se supera, de media, una vez cada <i>T</i> años, el periodo de retorno. Con estas curvas se dimensionan presas, puentes y alcantarillas.',
  'En la práctica se construye una de esas curvas, midiendo con un pluviómetro la lluvia que cae en distintas duraciones. Un milímetro de lluvia es un litro por metro cuadrado.'],
  ['An IDF curve, for intensity, duration and frequency, sums up the rain of many years in one place. For each duration, <i>t</i>, the curve gives the mean intensity, <i>I</i>, that is reached or exceeded, on average, once every <i>T</i> years, the return period. These curves are used to size dams, bridges and sewers.',
  'In the experiment, one of these curves is built, measuring with a rain gauge the rain that falls in different durations. One millimetre of rain is one litre per square metre.'])]

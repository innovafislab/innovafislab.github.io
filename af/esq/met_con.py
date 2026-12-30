# Convección: el aire que se renueva junto a la placa, solo o con un ventilador, y el calor que se lleva. Lo mueve af/met-con/dib.js
from mov import *
CAR='met-con'
def d(en):
    t=lambda a,b:b if en else a;o=''
    for X,q in ((26,0),(200,1)):
        # la placa, de canto, con el calefactor detrás; el aire, que se calienta al pasar, y el calor que se lleva
        o+=GC('la%d'%q,B(X,34,9,92,GR,1,.7)+B(X+9,34,7,92,RO,1)+T(X-7,84,'_T_~{s}',RO,14,'end')+GC('a%d'%q,''.join(Bc(0,0,3.2,AZ) for i in range((14,26)[q])))+T(X+96,58,t('aire, _T_~{∞}','air, _T_~{∞}'),AZ,12.5)
          +T(X-2,147,t('calor, _Q_','heat, _Q_') if 0 else '_Q_',NA,15,'end')+B(X+6,136,100,13,GR,3,.18)+B(X+6,136,(30,88)[q],13,NA,3)+T(X+56,166,(t('convección natural','natural convection'),t('convección forzada','forced convection'))[q],None,12.5))
    o+=T(26,25,t('placa caliente, _T_~{s}','hot plate, _T_~{s}'),RO,12.5,'start')+GC('ve',E(228,18,11,3.6,None,1.6)+E(250,18,11,3.6,None,1.6)+Bc(239,18,3,'currentColor')+T(268,22,t('ventilador','fan'),None,12.5,'start'))
    s=svg(344,172,o,t('Dos placas calientes, a la temperatura Ts, ceden un calor Q al aire, que está más frío. En la de la izquierda, el aire caliente sube solo. En la de la derecha, un ventilador lo renueva más deprisa, y el calor es mayor.','Two hot plates, at temperature Ts, give a heat Q to the air, which is colder. At the left one, the hot air rises by itself. At the right one, a fan renews it faster, and the heat is greater.'))
    return FIG(s,'cvn',[t('El aire que toca la placa se calienta, se hace menos denso y sube. Otro más frío ocupa su lugar.','The air touching the plate warms up, becomes less dense and rises. Other colder air takes its place.'),
      t('Con un ventilador, el aire se renueva más deprisa, y se lleva más calor, %s, en el mismo tiempo.','With a fan, the air is renewed faster, and takes away more heat, %s, in the same time.')%it('Q')],1)
DIB={'':d}
EXP=[('','',['Una placa caliente, a la temperatura <i>T</i><sub>s</sub>, cede calor, <i>Q</i>, al aire que la toca, que está más frío, a <i>T</i><sub>∞</sub>. Si el aire caliente sube solo, por ser menos denso, la convección es natural. Si lo renueva un ventilador, la convección es forzada.',
  'El experimento consiste en medir en los dos casos el coeficiente de convección, <i>h</i>, que es la potencia que cede cada metro cuadrado de placa por cada grado de diferencia con el aire.'],
  ['A hot plate, at temperature <i>T</i><sub>s</sub>, gives heat, <i>Q</i>, to the air that touches it, which is colder, at <i>T</i><sub>∞</sub>. If the hot air rises by itself, because it is less dense, the convection is natural. If a fan renews it, the convection is forced.',
  'The experiment consists in measuring in the two cases the convection coefficient, <i>h</i>, which is the power given by each square metre of plate for each degree of difference with the air.'])]

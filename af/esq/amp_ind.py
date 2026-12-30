# Inducción: una bobina pequeña dentro de otra grande con corriente alterna. Lo usa también emo_ind, con las partes 3 y 4. Lo mueve common/cua_ind.js
from mov import *
CAR='amp-ind'
def d(en,p):
    t=lambda a,b:b if en else a;o='';Y=78;x0,x1=22,206
    # la grande, y la pequeña dentro, que en las partes 3 y 4 cambia
    n=21;w=(x1-x0-8)/n;o+=R(x0-6,Y-34,x1-x0+12,68,GR,1.3,'none',6)
    for i in range(n+1):
        a,b=x0+4+i*w,x0+4+(i+.5)*w;q=lambda y:a+(b-a)*(Y+34-y)/68
        o+=L(a,Y+34,b,Y-34,NJ,2) if not 66<(a+b)/2<164 else L(a,Y+34,q(Y+25),Y+25,NJ,2)+L(q(Y-25),Y-25,b,Y-34,NJ,2)
    # el campo, en tres flechas que crecen, se anulan y cambian de sentido
    o+=GC('se',R(72,Y-20,86,40,GR,1.3,'none',4)+''.join('<path class="vu" d="M%s %sL%s %s" stroke="%s" stroke-width="1.8" fill="none"/>'%(f(76+i*6.4),Y+20,f(79.2+i*6.4),Y-20,VI) for i in range(13)),'opacity=".6"')+''.join(FL('fl',90,Y+dy,138,Y+dy,AZ,2.8,9,HA) for dy in (-13,0,13))
    # generador con su amperímetro, y voltímetro
    o+=P([(x0,Y+34),(x0,146),(43,146)],NJ,1.6)+AC(56,146,13)+P([(69,146),(90,146)],NJ,1.6)+ME_(103,146,'A',NJ)+P([(116,146),(x1+6,146),(x1+6,Y+34)],NJ,1.6)
    o+=P([(80,Y-20),(80,18),(102,18)],VI,1.6)+ME_(115,18,'V',VI)+P([(128,18),(150,18),(150,Y-20)],VI,1.6)
    o+=T(158,17,t('bobina secundaria','secondary coil'),VI,12.5,'start')+T(209,140,t('bobina primaria','primary coil'),NJ,12.5,'end')+T(20,172,t('corriente alterna','alternating current'),None,12.5,'start')
    # lo que hacen el campo y la tensión con el tiempo
    for y,k,n_,c in ((70,'gb',t('campo, _B_','field, _B_'),AZ),(136,'gv',t('tensión, _V_','voltage, _V_'),VI)):o+=L(238,y,336,y,GR,1.1)+T(340,y+13,'_t_',GR,12)+PA(k,'',c,2)+T(238,y-27,n_,c,12.5,'start')
    s=svg(344,178,o,t('Una bobina pequeña dentro de otra grande. Por la grande pasa una corriente alterna, que crea un campo magnético que cambia. En la pequeña, un voltímetro mide la tensión que aparece.','A small coil inside a large one. An alternating current goes through the large one and creates a changing magnetic field. At the small one, a voltmeter measures the voltage that appears.'))
    u=[t('Con el doble de corriente en la primaria, el campo es el doble, y la tensión inducida, también.','With twice the current in the primary, the field is twice as large, and so is the induced voltage.'),
       t('Con el doble de frecuencia, el campo cambia el doble de deprisa, y la tensión es el doble.','With twice the frequency, the field changes twice as fast, and the voltage is twice as large.'),
       t('Con el doble de vueltas en la secundaria, la tensión es el doble, porque se suman las de todas las vueltas.','With twice the turns in the secondary, the voltage is twice as large, because those of all the turns add up.'),
       t('Con más diámetro, la secundaria abarca más campo, y la tensión inducida es mayor.','With a larger diameter, the secondary takes in more field, and the induced voltage is higher.')]
    return FIG(s,'in%d'%p,[t('La corriente alterna de la bobina primaria crea un campo magnético, %s, que cambia de sentido sin parar.','The alternating current of the primary coil creates a magnetic field, %s, which keeps changing direction.')%it('B'),
      t('Al cambiar ese campo, en la bobina secundaria se induce una tensión, %s. Es la ley de Faraday.','As that field changes, a voltage, %s, is induced in the secondary coil. This is Faraday’s law.')%it('V'),u[p-1]],2)
DIB={'':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Una bobina grande, la primaria, lleva una corriente alterna, que crea en su interior un campo magnético variable, <i>B</i>. Dentro hay otra bobina más pequeña, la secundaria. El flujo magnético que la atraviesa cambia continuamente, y en ella se induce una tensión igual a la rapidez con que varía el flujo. Es la ley de Faraday.','A large coil, the primary, carries an alternating current, which creates a changing magnetic field, <i>B</i>, inside it. Inside there is another, smaller coil, the secondary. The magnetic flux through it changes continuously, and a voltage equal to the rate of change of the flux is induced in it. This is Faraday’s law.'
B1=('En esta parte se cambia la intensidad de la corriente primaria, con la frecuencia fija. El campo magnético es proporcional a esa intensidad, y la tensión inducida también.','In this part the current of the primary is changed, with the frequency fixed. The magnetic field is proportional to that current, and so is the induced voltage.')
B2=('En esta parte se cambia la frecuencia de la corriente primaria, con la intensidad fija. Cuanto mayor es la frecuencia, más deprisa varía el flujo y mayor es la tensión inducida.','In this part the frequency of the primary current is changed, with the current fixed. The higher the frequency, the faster the flux changes and the higher the induced voltage.')
EXP=[('p1','',[A1,B1[0]],[I1,B1[1]]),('p2','p2',[A1,B2[0]],[I1,B2[1]])]

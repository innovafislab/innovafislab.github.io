# Plano inclinado: parte 1, la fuerza que sujeta el carro; parte 2, la que lo aprieta contra el plano. Lo mueve af/fis-pla/dib.js
from mov import *
CAR='fis-pla'
A=math.radians(30);X0,Y0=16,176
def d(en,p):
    t=lambda a,b:b if en else a;ca,sa=math.cos(A),math.sin(A);q=lambda u,v:(X0+u*ca-v*sa,Y0-u*sa-v*ca)
    LG=292;o=P([(X0,Y0),q(LG,0),(X0+LG*ca,Y0),(X0,Y0)],GR,1.7,'rgba(139,152,166,.13)',True)+D('M%s %sA36 36 0 0 0 %s %s'%(f(X0+36),f(Y0),f(X0+36*ca),f(Y0-36*sa)),None,1.5)+T(X0+48,Y0-8,'_α_',None,14)
    # todo lo del carro, en los ejes del plano: x, cuesta arriba; y, hacia dentro
    c=R(-27,-28,54,18,AZ,1.8,'rgba(85,131,196,.22)',3)+C(-16,-6,6,None,1.8)+C(16,-6,6,None,1.8)+GC('do',B(-18,-42,36,13,PZ,2))
    if p==1:di=L(27,-19,46,-19,None,1.4)+R(46,-26,92,14,None,1.6,'none',3)+''.join(L(56+12*i,-12,56+12*i,-17,GR,1) for i in range(7))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+L(138,-19,150,-19,None,1.4)+L(150,-28,150,-1,None,2.4)
    else:di=L(0,-28,0,-44,None,1.4)+R(-7,-114,14,70,None,1.6,'none',3)+''.join(L(7,-54-9*i,2,-54-9*i,GR,1) for i in range(7))+PA('mu','',GR,1.2)+PA('ag','',RO,3)+PA('hi','',None,1.3)+L(0,-114,0,-122,None,1.4)
    x,y=q(118,0);o+='<g transform="translate(%s %s) rotate(-30)">'%(f(x),f(y))+GC('ca',c+GC('di',di))+'</g>'
    # los colores, los de «Visualizar fuerzas»: rojo, el peso; naranja, a lo largo del plano; verde, en perpendicular. Lo que hace el dinamómetro, naranja en la parte 1 y violeta en la 2
    q1=NJ if p==1 else VE;q2=NJ if p==1 else VI
    o+=PA('cx','',GR,1.1,'3 3')+FL('pe',x,y,x,y+40,RO,2.4,8)+GC('tp',T(0,0,t('peso, _mg_','weight, _mg_'),RO,12.5,'start'),TR(x if p==1 else x+8,y+57))+FL('cc',x,y,x,y+9,q1,2.6,8)+GC('t1',T(0,0,'_F_' if p==1 else '_N_',q1,15),TR(x,y))+FL('fu',x,y,x,y+9,q1,2.6,8)+GC('tf',T(0,0,'_F_' if p==1 else '_N_',q1,15),TR(x,y))
    if p==1:o+=T(196,15,t('dinamómetro','dynamometer'),None,12.5,'end')+GC('ma',T(196,31,t('marca _F_','reads _F_'),q2,13,'end'))
    else:o+=FL('fd',x,y,x,y+9,q2,2.6,8)+T(96,22,t('dinamómetro','dynamometer'),q2,12.5,'start')+GC('ma',T(96,38,t('marca','reads'),q2,13,'start')+T(96+t(42,41),38,'_N_',q1,14,'start'),NV)+GC('tu',T(0,4,t('plano','plane'),q1,12.5))
    s=svg(344,190,o,t('Un carro en un plano de ángulo alfa. '+('Un dinamómetro lo sujeta con una fuerza F a lo largo del plano, igual a la parte del peso que tira de él cuesta abajo.' if p==1 else 'Un dinamómetro tira de él en perpendicular al plano con una fuerza N, igual a la parte del peso que lo aprieta contra el plano.'),'A cart on a plane at an angle alpha. '+('A dynamometer holds it with a force F along the plane, equal to the part of the weight that pulls it downhill.' if p==1 else 'A dynamometer pulls it perpendicular to the plane with a force N, equal to the part of the weight that presses it against the plane.')))
    return FIG(s,'pl%d'%p,[t('El peso del carro tiene una componente paralela al plano, %s, que tira de él cuesta abajo.','The weight of the cart has a component parallel to the plane, %s, which pulls it downhill.')%it('F'),
      t('El dinamómetro sujeta el carro con una fuerza igual y opuesta, y por eso marca %s.','The dynamometer holds the cart with an equal and opposite force, and so it reads %s.')%it('F'),
      t('Con el mismo ángulo y el doble de masa, %s es también el doble.','With the same angle and twice the mass, %s is also twice as large.')%it('F')] if p==1 else
     [t('La componente perpendicular del peso, %s, aprieta el carro, y el plano responde con la misma fuerza.','The perpendicular component of the weight, %s, presses the cart, and the plane responds with the same force.')%it('N'),
      t('El dinamómetro tira del carro en perpendicular al plano, y el plano lo empuja cada vez menos.','The dynamometer pulls the cart perpendicular to the plane, and the plane pushes it less and less.'),
      t('Justo cuando el carro deja de apoyarse en el plano, el dinamómetro hace toda la fuerza y marca %s.','Just when the cart stops resting on the plane, the dynamometer exerts all the force and reads %s.')%it('N')],1)
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
EXP=[('p1','p1',['Un carro se apoya en un plano inclinado un ángulo <i>α</i>. El plano equilibra la componente de su peso perpendicular a él, pero no la paralela, que haría rodar el carro cuesta abajo. Un dinamómetro paralelo al plano mantiene el carro en reposo y marca esa componente, <i>F</i>.',
  'Con el ángulo fijo, <i>F</i> es proporcional a la masa del carro, y de esa proporción se obtiene <i>g</i>.'],
  ['A cart rests on a plane inclined at an angle <i>α</i>. The plane balances the component of its weight perpendicular to it, but not the parallel one, which would make the cart roll downhill. A dynamometer parallel to the plane keeps the cart at rest and reads that component, <i>F</i>.',
  'With the angle fixed, <i>F</i> is proportional to the mass of the cart, and that proportion gives <i>g</i>.']),
 ('p2','p2',['Un carro se apoya en un plano inclinado un ángulo <i>α</i>. La componente de su peso perpendicular al plano aprieta el carro contra el plano, que responde con una fuerza igual y opuesta, la normal, <i>N</i>.',
  'Para medir la normal, un dinamómetro tira del carro en perpendicular al plano hasta que el carro deja de apoyarse. En ese momento el dinamómetro hace la fuerza que hacía el plano, y marca <i>N</i>. Con el ángulo fijo, <i>N</i> es proporcional a la masa del carro, y de esa proporción se obtiene <i>g</i>.'],
  ['A cart rests on a plane inclined at an angle <i>α</i>. The component of its weight perpendicular to the plane presses the cart against the plane, which responds with an equal and opposite force, the normal force, <i>N</i>.',
  'To measure the normal force, a dynamometer pulls the cart perpendicular to the plane until the cart stops resting on it. At that moment the dynamometer exerts the force that the plane was exerting, and it reads <i>N</i>. With the angle fixed, <i>N</i> is proportional to the mass of the cart, and that proportion gives <i>g</i>.'])]

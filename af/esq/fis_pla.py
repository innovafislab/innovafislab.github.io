# Plano inclinado: parte 1, la fuerza que sujeta el carro; parte 2, la que lo aprieta contra el plano
from esq import *
CAR='fis-pla'
def d(en,p):
    t=lambda a,b:b if en else a;o='';A=math.radians(27);ca,sa=math.cos(A),math.sin(A);X0,Y0=16,166
    # u: a lo largo del plano, desde abajo; v: perpendicular, hacia fuera
    q=lambda u,v:(X0+u*ca-v*sa,Y0-u*sa-v*ca)
    LG=300;o+=P([(X0,Y0),q(LG,0),(X0+LG*ca,Y0),(X0,Y0)],GR,1.7,'rgba(139,152,166,.13)',True)
    o+=D('M%s %sA36 36 0 0 0 %s %s'%(f(X0+36),f(Y0),f(X0+36*ca),f(Y0-36*sa)),None,1.5)+T(X0+48,Y0-7,'_α_',None,14)
    u=112
    rot=lambda s,uu,vv:'<g transform="translate(%s %s) rotate(%s)">%s</g>'%(f(q(uu,vv)[0]),f(q(uu,vv)[1]),f(-math.degrees(A)),s)
    o+=rot(R(-27,-28,54,18,AZ,1.8,'rgba(63,134,201,.22)',3)+C(-16,-6,6,None,1.8)+C(16,-6,6,None,1.8),u,0)
    G0=q(u,19)
    if p==1:
        # dinamómetro a lo largo del plano
        o+=rot(L(27,-19,48,-19,None,1.4)+R(48,-26,92,14,None,1.6,'none',3)+''.join(L(58+13*i,-12,58+13*i,-17,GR,1) for i in range(7))+L(78,-25,78,-13,RO,3)+L(78,-19,48,-19,None,1.3)+L(140,-19,150,-19,None,1.4)+L(150,-28,150,-1,None,2.4),u,0)
        a,b=q(u+36,46),q(u+80,46);o+=F(a[0],a[1],b[0],b[1],NA,2.4,9)+T(b[0]+2,b[1]-7,'_F_',NA,14)
        o+=rot(T(96,17,t('dinamómetro','dynamometer'),None,13),u,0)
    else:
        o+=rot(L(0,-28,0,-44,None,1.4)+R(-7,-112,14,68,None,1.6,'none',3)+''.join(L(7,-54-9*i,2,-54-9*i,GR,1) for i in range(7))+L(-6,-78,6,-78,RO,3)+L(0,-78,0,-44,None,1.3)+L(0,-112,0,-120,None,1.4),u,0)
        a,b=q(u-24,48),q(u-24,96);o+=F(a[0],a[1],b[0],b[1],VE,2.4,9)+T(b[0]-10,b[1]+8,'_N_',VE,14)
        o+=T(q(u,86)[0]+18,q(u,86)[1]+2,t('dinamómetro','dynamometer'),None,13,'start')
    # el peso, con sus dos partes
    W=62;x,y=G0;o+=F(x,y,x,y+W,RO,2.4,9)+(T(x+9,y+W-2,'_mg_',RO,13,'start') if p==1 else T(x-7,y+W-12,'_mg_',RO,13,'end'))
    pu=(x-W*sa*ca,y+W*sa*sa);pv=(x+W*ca*sa,y+W*ca*ca)
    if p==1:o+=F(x,y,pu[0],pu[1],NA,2.2,8)+L(pu[0],pu[1],x,y+W,GR,1.1,'3 3')
    else:o+=F(x,y,pv[0],pv[1],VE,2.2,8)+L(pv[0],pv[1],x,y+W,GR,1.1,'3 3')
    return svg(344,176,o,t('Un carro en un plano de ángulo alfa. '+('Un dinamómetro lo sujeta con una fuerza F a lo largo del plano, igual a la parte del peso que tira de él cuesta abajo.' if p==1 else 'Un dinamómetro tira de él en perpendicular al plano con una fuerza N, igual a la parte del peso que lo aprieta contra el plano.'),'A cart on a plane at an angle alpha. '+('A dynamometer holds it with a force F along the plane, equal to the part of the weight that pulls it downhill.' if p==1 else 'A dynamometer pulls it perpendicular to the plane with a force N, equal to the part of the weight that presses it against the plane.')))
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
EXP=[('p1','p1',['Un carro está en un plano inclinado, y un dinamómetro lo sujeta para que no ruede cuesta abajo. El plano ya sostiene una parte de su peso, y el dinamómetro solo tiene que hacer la fuerza que falta, <i>F</i>, que va a lo largo del plano.','Esa fuerza crece con la masa del carro. Añadiendo pesas y midiéndola cada vez se obtiene <i>g</i>.'],
 ['A cart is on an inclined plane, and a dynamometer holds it so that it does not roll downhill. The plane already supports part of its weight, and the dynamometer only has to provide the force that is missing, <i>F</i>, which goes along the plane.','That force grows with the mass of the cart. Adding weights and measuring it each time gives <i>g</i>.']),
 ('p2','p2',['Un carro está en un plano inclinado y lo aprieta con una parte de su peso. Para medir con cuánta fuerza, <i>N</i>, se tira de él con un dinamómetro en perpendicular al plano, hasta que deja de apoyarse: lo que marca entonces es <i>N</i>.','Esa fuerza crece con la masa del carro. Añadiendo pesas y midiéndola cada vez se obtiene <i>g</i>.'],
 ['A cart is on an inclined plane and presses it with part of its weight. To measure how hard, <i>N</i>, it is pulled with a dynamometer perpendicular to the plane until it no longer rests on it: what it reads then is <i>N</i>.','That force grows with the mass of the cart. Adding weights and measuring it each time gives <i>g</i>.'])]

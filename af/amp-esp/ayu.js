/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const {XG,TR}=TB,G=TUB.G,I='<i>I</i>',V='<i>V</i>',bo=j=>zCil('z',-.0004,TUB.cl[j]?.0345:.0034,.0090,TBJ[j][0],TBJ[j][1],G,TUB.F),
 // el haz, tal como está en cada momento
 hz=r=>({f:'hilo',get P(){return ((TUB.P||{}).pts||[[XG,0],[XG,.01]]).map(q=>[q[0],q[1],0])},r,en:G}),can=e=>zCaja(XG-.0080-e,XG+.0080+e,-.0225-e,.0006,-.0085-e,.0085+e,G);
ayuda(ayU({AP:{bob:{n:'Bobinas de Helmholtz'},cab:{n:'Cables'},
 tub:{n:'Tubo de haz filiforme',p:[...ayTo(TUB.B),...ayTo(TUB.N),...TUB.tr.map(t=>t.b),...TUB.A],d:'Dentro ocurre lo que se estudia: el cañón lanza electrones, el campo de las bobinas los curva y dan vueltas en círculo. En cada medida se ajusta esa órbita hasta que tiene el radio elegido.'}},
L:{
 bo:{a:'bob',gen:true,p:ayTo(BOB.B),t:'Bobinas de Helmholtz',d:'Crean el campo magnético que curva el haz: con más intensidad '+I+' hay más campo, y la órbita es más pequeña. Son dos, y a esa distancia, para que el campo sea el mismo en toda la órbita.'},
 bb:{a:'bob',p:[BOB.B],z:['di','dd','ti','td'].map(j=>zHilo([[0,0,-.0340],[0,0,.0010]],.0098,BOB.g,BOB.cl[j].m)),t:'Bornes de las bobinas',d:'Por aquí entra y sale la corriente. Un cable va de una bobina a la otra, para que las dos lleven la misma intensidad '+I+'.'},
 cb:{a:'bob',sol:true,n:-2,si:()=>AUGON&&NOW.I>.02,z:zEsf(0,HB.y,0,.2400,BOB.g),t:'Campo magnético <i>B</i>',d:'Es lo que curva el haz. En la zona de la ampolla sus líneas son casi paralelas, porque ahí el campo es uniforme, y perpendiculares al plano de la órbita.'},
 /* el tubo */
 hz:{a:'tub',sol:true,si:()=>TUB.H.q.visible&&!!TUB.P,z:hz(.0011),s:hz(.0032),t:'Haz de electrones',d:'Es el camino de los electrones. Hay que cambiar '+I+' hasta que caiga en el centro del travesaño elegido. Lo que brilla es el poco gas que hay dentro, al chocar los electrones con él.'},
 ca:{a:'tub',p:[TUB.N],z:can(0),s:can(.0030),t:'Cañón de electrones',d:'Lanza los electrones hacia arriba. Aquí dentro los acelera la tensión '+V+': cuanto mayor es, más deprisa salen y más grande es la órbita.'},
 tr:{a:'tub',n:.5,p:TUB.tr.map(t=>t.b),s:TR.map(r=>zCil('z',-.0115,.0115,.0048,XG-2*r,.0011,G)),t:'Travesaños',d:'Dicen cuánto vale el radio <i>R</i>. Están a 4, 6, 8 y 10 cm del cañón, el diámetro de las órbitas de 2, 3, 4 y 5 cm de radio. El que recibe el haz se ilumina.'},
 ba:{a:'tub',p:[TUB.B],z:bo('A'),t:'Borne del ánodo',d:'Aquí llega la tensión '+V+' que acelera los electrones, desde el + de la salida de 0 a 300 V.'},
 bk:{a:'tub',p:[TUB.B],z:bo('K'),t:'Borne del cátodo',d:'Del cátodo salen los electrones, y es el 0 V desde el que se cuenta '+V+'. Va al borne de tierra de la fuente.'},
 bw:{a:'tub',p:[TUB.B],z:bo('W'),t:'Borne del cilindro de Wehnelt',d:'Su tensión junta los electrones en un haz fino, sin cambiar el radio de la órbita. Va al − de la salida de 0 a 50 V.'},
 bh:{a:'tub',p:[TUB.B],z:[bo('H1'),bo('H2')],t:'Bornes del caldeo',d:'Calientan el cátodo para que suelte electrones: sin esto no hay haz. Van a la salida de 6,3 V.'},
 /* cables */
 cb1:ayCa(HZ,['c1','c2','c3','c4'],{t:'Cables de las bobinas',d:'Llevan la corriente de la fuente al amperímetro, a la bobina de delante, a la de detrás y otra vez a la fuente. Es un solo camino, con la misma '+I+' en todo él.'}),
 ca1:ayCa(HZ,'a',{t:'Cable del ánodo',d:'Lleva al tubo la tensión '+V+' que acelera los electrones.'}),
 ck:ayCa(HZ,'k',{t:'Cable del cátodo',d:'Une el cátodo con el borne de tierra de la fuente, que es el 0 V del tubo.'}),
 cw:ayCa(HZ,'w',{t:'Cable del cilindro de Wehnelt',d:'Lleva la tensión que junta los electrones en un haz fino.'}),
 ch:ayCa(HZ,['h1','h2'],{t:'Cables del caldeo',d:'Llevan la corriente que calienta el cátodo.'}),
 cj:ayCa(HZ,['j','l'],{t:'Puentes',d:'Unen tres bornes de la fuente en un solo punto: el 0 V del tubo, desde el que se cuentan las demás tensiones.'}),
 cv:ayCa(HZ,['vr','vb'],{t:'Cables del voltímetro',d:'Llevan al voltímetro la tensión '+V+', desde los mismos bornes que la dan al tubo.'})}},
 ayFu('fl',FL,{m:['lv','la'],n:'Fuente de las bobinas',d:'Da la corriente '+I+' de las bobinas. Al cambiarla cambia su campo y, con él, el tamaño de la órbita.',mv:'Déjalo al máximo, 18 V. Así la corriente la fija solo el otro mando.',ma:'Con él se lleva el haz al travesaño: al subir '+I+' la órbita se hace más pequeña. El valor que se anota es el del amperímetro.',
  lim:'Aquí lo normal es que esté encendida: dice que la corriente la fija el mando de debajo.',bp:'De aquí sale la corriente hacia el amperímetro y las bobinas.',bn:'Aquí vuelve la corriente, después de pasar por las dos bobinas.'}),
 ayF3('fr',FR,{m:['r1','r2','r3'],n:'Fuente del tubo',d:'Da al tubo sus tres tensiones: la de 0 a 300 V acelera los electrones, la de 0 a 50 V los junta en un haz fino y la de 6,3 V calienta el cátodo.',
  m2:'Afina el haz, sin cambiar el radio de la órbita. Déjalo en 50 V, donde el haz es más fino.',m3:'Fija la tensión '+V+' que acelera los electrones: de 120 a 190 V, de 10 en 10. El valor que se anota es el del voltímetro.',
  j2:'El − va al cilindro de Wehnelt, que junta los electrones. El + se une con un puente al 0 V del tubo.',j3:'El + va al ánodo y el −, al 0 V del tubo. Entre los dos está la tensión '+V+', y ahí se enchufa el voltímetro.',
  j5:'Calienta el cátodo del tubo, para que suelte electrones.',ti:'Es el 0 V del tubo. Aquí van el cátodo y, con un puente, el − de la salida de 0 a 300 V.'}),
 ayPol('da',DA,{n:'Amperímetro',d:'Mide la intensidad '+I+' de las bobinas. Se anota cuando el haz cae en el centro del travesaño.',lcd:'Aquí se lee '+I+', en amperios. Su error es una unidad de la última cifra, 0,01 A.',sel:'Está en 10 A⎓: corriente continua y el único alcance en el que caben más de 0,2 A.',
  J:{'10A':'Por aquí entra la corriente que viene de la fuente.',COM:'Por aquí sale la corriente hacia la bobina de delante.'},no:'En esta práctica no se usan: el de mA solo aguanta 0,2 A, y el otro es para medir tensiones.'}),
 ayPol('dv',DV,{n:'Voltímetro',d:'Mide la tensión '+V+' que acelera los electrones, la otra magnitud que se anota en cada medida.',lcd:'Aquí se lee '+V+', en voltios. Su error es una unidad de la última cifra, 0,1 V.',sel:'Está en 200 V⎓: tensión continua y el alcance más pequeño en el que caben los 190 V.',
  J:{V:'Va al + de la salida de 0 a 300 V, el mismo punto que el ánodo.',COM:'Va al − de esa salida, el 0 V del tubo.'},no:'En esta práctica no se usan: son para medir intensidades.'})))}

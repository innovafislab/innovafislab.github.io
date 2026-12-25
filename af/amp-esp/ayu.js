/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const {XG,TR}=TB,G=TUB.G,I='<i>I</i>',V='<i>V</i>',R_='<i>R</i>',bo=j=>zCil('z',-.0004,TUB.cl[j]?.0345:.0034,.0090,TBJ[j][0],TBJ[j][1],G,TUB.F),
 // el haz, tal como está en cada momento
 hz=r=>({f:'hilo',get P(){return ((TUB.P||{}).pts||[[XG,0],[XG,.01]]).map(q=>[q[0],q[1],0])},r,en:G}),can=e=>zCaja(XG-.0080-e,XG+.0080+e,-.0225-e,.0006,-.0085-e,.0085+e,G),
 // cada electrodo del tubo: su borne y su cable dicen lo mismo
 EL={an:['Ánodo','Acelera los electrones: está a la tensión '+V+' respecto al cátodo. Se conecta al + de la salida de 0 a 300 V.',['A'],['a']],ct:['Cátodo','Emite los electrones. Es el origen de potenciales del tubo, 0 V, y se conecta a la toma de tierra de la fuente.',['K'],['k']],
  we:['Cilindro de Wehnelt','Focaliza el haz: su potencial negativo concentra los electrones, sin cambiar el radio de la órbita. Se conecta al − de la salida de 0 a 50 V.',['W'],['w']],fi:['Filamento','Calienta el cátodo para que emita electrones. Se conecta a la salida de 6,3 V.',['H1','H2'],['h1','h2']]},LE={};
for(const k in EL){const [t,d,B,H]=EL[k];LE[k]={a:'tub',p:[TUB.B],z:B.map(bo),t,d};LE[k+'c']=Object.assign(ayCa(HZ,H,{t,d}),{a:'tub'})}
ayuda(ayU({AP:{bob:{n:'Bobinas de Helmholtz'},cab:{n:'Cables'},
 tub:{n:'Tubo de haz filiforme',p:[...ayTo(TUB.B),...ayTo(TUB.N),...TUB.tr.map(t=>t.b),...TUB.A],d:'En él se observa la trayectoria de los electrones. Salen del cañón con la velocidad que les da la tensión '+V+', y el campo de las bobinas los obliga a describir una circunferencia de radio '+R_+'.'}},
L:Object.assign(LE,{
 bo:{a:'bob',gen:true,p:ayTo(BOB.B),t:'Bobinas de Helmholtz',d:'Crean el campo magnético que curva el haz, proporcional a la intensidad '+I+'. Están separadas una distancia igual a su radio, para que el campo sea uniforme en la zona de la órbita.'},
 cb:{a:'bob',sol:true,n:-2,si:()=>AUGON&&NOW.I>.02,z:zEsf(0,HB.y,0,.2400,BOB.g),t:'Campo magnético <i>B</i>',d:'Curva la trayectoria de los electrones. En la zona de la ampolla es uniforme y perpendicular al plano de la órbita.'},
 hz:{a:'tub',sol:true,si:()=>TUB.H.q.visible&&!!TUB.P,z:hz(.0011),s:hz(.0032),t:'Haz de electrones',d:'Se ajusta la intensidad de las bobinas hasta que incide en el centro del travesaño elegido. Es visible porque los electrones chocan con el poco gas que hay en la ampolla, que emite luz.'},
 ca:{a:'tub',p:[TUB.N],z:can(0),s:can(.0030),t:'Cañón de electrones',d:'Emite los electrones y los acelera con la tensión '+V+'. Cuanto mayor es '+V+', mayor es su velocidad y, con el mismo campo, mayor es el radio de la órbita.'},
 tr:{a:'tub',n:.5,p:TUB.tr.map(t=>t.b),s:TR.map(r=>zCil('z',-.0115,.0115,.0048,XG-2*r,.0011,G)),t:'Travesaños',d:'Permiten conocer el radio '+R_+' de la órbita. Están a 4, 6, 8 y 10 cm del orificio del cañón, el diámetro de las órbitas de 2, 3, 4 y 5 cm de radio. El que recibe el haz se ilumina.'},
 cb1:ayCa(HZ,['c1','c2','c3','c4'],{t:'Circuito de las bobinas',d:'Fuente, amperímetro y las dos bobinas, en serie: la misma intensidad '+I+' recorre las dos.'}),
 cj:ayCa(HZ,['j','l'],{t:'Puentes',d:'Conectan entre sí el + de la salida de 0 a 50 V, el − de la de 0 a 300 V y la toma de tierra. Ese punto común es el 0 V del tubo.'}),
 cv:ayCa(HZ,['vr','vb'],{t:'Cables del voltímetro',d:'Conectan el voltímetro en paralelo con la salida de 0 a 300 V, entre el ánodo y el 0 V del tubo.'})})},
 ayFu('fl',FL,{m:['lv','la'],n:'Fuente de las bobinas',d:'Suministra la intensidad '+I+' de las bobinas, con la que se ajusta el radio de la órbita.',mv:'Se mantiene al máximo, 18 V, para que la fuente trabaje a intensidad constante.',ma:'Ajusta la intensidad de las bobinas: al aumentarla crece el campo y disminuye el radio de la órbita. El valor que se anota es el del amperímetro.',
  lim:'Indica que la fuente trabaja a intensidad constante, la que fija el mando de debajo. En esta práctica debe estar encendido.'}),
 ayF3('fr',FR,{m:['r1','r2','r3'],n:'Fuente del tubo',d:'Proporciona las tensiones del tubo: la de aceleración, de 0 a 300 V; la de focalización, de 0 a 50 V, y la del filamento que calienta el cátodo, de 6,3 V.',
  m2:'Ajusta la tensión del cilindro de Wehnelt, que focaliza el haz. Se mantiene en 50 V, donde el haz es más fino.',m3:'Ajusta la tensión de aceleración '+V+', de 120 a 190 V, de 10 en 10. El valor que se anota es el del voltímetro.',
  j2:'Tensión de focalización: el − va al cilindro de Wehnelt y el +, al 0 V del tubo.',j3:'Tensión de aceleración '+V+': el + va al ánodo y el −, al 0 V del tubo. Aquí se conecta también el voltímetro.',
  j5:'Alimenta el filamento que calienta el cátodo.',ti:'Es el 0 V del tubo: aquí se conectan el cátodo y, con un puente, el − de la salida de 0 a 300 V.'}),
 ayPol('da',DA,{n:'Amperímetro',d:'Mide la intensidad '+I+' de las bobinas, de la que depende el campo. Se anota cuando el haz incide en el centro del travesaño elegido.',lcd:'Lectura de '+I+', en amperios. Su error es una unidad de la última cifra, 0,01 A.',sel:'Debe estar en 10 A⎓, corriente continua: el siguiente alcance solo llega a 0,2 A.',
  con:[['10A','COM'],'En serie con las dos bobinas: la corriente entra por el borne de 10 A y sale por COM. El de mA solo admite 0,2 A.']}),
 ayPol('dv',DV,{n:'Voltímetro',d:'Mide la tensión '+V+' que acelera los electrones y determina su velocidad. Para cada valor se busca la intensidad '+I+' que lleva el haz al travesaño elegido.',lcd:'Lectura de '+V+', en voltios. Su error es una unidad de la última cifra, 0,1 V.',sel:'Debe estar en 200 V⎓, tensión continua: es el alcance más pequeño en el que caben 190 V.',
  con:[['V','COM'],'En paralelo con la salida de 0 a 300 V: V·Ω al +, como el ánodo, y COM al −, el 0 V del tubo.']})))}

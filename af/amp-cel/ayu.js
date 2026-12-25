/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const DV_='Δ<i>V</i>',d_='<i>d</i>',E_='<i>E</i>',pa=()=>S.p,X0=XI+EM.hx,y=BO.yc,F=(x0,x1,y0,y1,z0,z1)=>zCaja(x0,x1,y0,y1,z0,z1,BNC.g,CMP.F),bp=(...J)=>J.map(j=>zCil('z',-.0004,CMP.cl[j]?.0340:.0034,.0092,EM.J[j][0],EM.J[j][1],BNC.g,CMP.F));
ayuda(ayU({AP:{pla:{n:'Condensador de placas'},res:{n:'Resistencia de 10 MΩ'},cab:{n:'Cables'},
 cam:{n:'Medidor de campo',p:[BNC.g],z:zCaja(X0+EM.x0+.0040,X0+EM.x0+EM.L+.0360,y-.0420,y+.0420,-.0440,.0440,BNC.g),d:'Mide el campo '+E_+' que hay entre las placas. No lo enseña: da una tensión de 0 a 10 V, proporcional al campo, que se lee en el polímetro verde.'},
 ban:{n:'Banco',p:[BNC.B],z:zCaja(-.3020,.3020,-.0010,BO.r+.0008,-.1300,.1300),d:'Mantiene las dos placas paralelas al mover una de ellas. Si no lo fueran, el campo no sería igual en todo el hueco.'}},
L:{
 /* placas */
 pm:{a:'pla',p:[MB],i:()=>AUGON?2:S.p,t:'Placa móvil',d:['Una de las dos placas que crean el campo. La fuente la pone a la tensión '+DV_+', que en esta parte se va cambiando para ver cómo crece el campo.','Una de las dos placas que crean el campo. En esta parte se arrastra para cambiar la separación '+d_+', de 5 a 15 cm, y ver cómo disminuye el campo.',
  'Los + son las cargas que la fuente ha dejado en la placa. Ellas y las de la otra crean el campo: son más cuanto mayor es '+DV_+' o más cerca están las placas.']},
 pf:{a:'pla',p:ayMa(BNC.B,'balf'),i:()=>AUGON?1:0,t:'Placa fija',d:['La otra placa. Está unida a tierra, a 0 V, así que la tensión entre las dos es '+DV_+'. Por el agujero del centro llega el campo al medidor.','Tiene tantas cargas como la otra placa, pero de signo contrario. Entre unas y otras se forma el campo.']},
 va:{a:'pla',p:[MG],z:zCil('x',-.1260,BO.HOLD-BO.TP-.0006,.0100,y,-BO.da,MG),t:'Vástago aislante',d:'Sujeta la placa sin que pierda su tensión, porque es de un plástico que no conduce.'},
 hu:{a:'pla',sol:true,z:zCaja(-.5,.5,-.1380,.1380,-.1380,.1380,BNC.g,()=>mul(MX(XI-S.d/2,y,-DZP/2),new THREE.Matrix4().makeScale(Math.max(.002,S.d-.0080),1,1))),i:()=>AUGON?1:0,t:'Campo eléctrico <i>E</i>',
  d:['Aquí está el campo que se mide. Se quiere comprobar que es el mismo en todo el hueco y que vale '+DV_+'/'+d_+'. No se ve: el botón naranja lo dibuja.','Sus líneas van de la placa con tensión a la que está a 0 V. Van paralelas y repartidas por igual, porque el campo es el mismo en todo el hueco, menos junto a los bordes.']},
 /* medidor de campo */
 ru:{a:'cam',p:[BNC.g],z:zCil('x',X0+EM.x0-.0142,X0+EM.x0+.0004,.0282,y,0,BNC.g),t:'Rueda de aspas',d:'Es la parte del medidor que nota el campo, que le llega por el agujero de la placa fija. Tiene que estar girando: si se para, el medidor no mide.'},
 es:{a:'cam',p:[BNC.g],z:[zCil('z',-.0010,.0120,.0062,EM.btn[0],EM.btn[1],BNC.g,CMP.F),F(-.0060,.0004,.0082,.0284,-.0004,.0040)],t:'Escala',d:'Elige a qué campo corresponden los 10 V de salida: 1, 10 o 100 kV/m. Usa la más baja en la que la salida no llegue a 10 V, porque da más cifras. La luz verde dice cuál está puesta.'},
 ce:{a:'cam',p:['fz'],t:'Cero',d:'Quita lo que marca el medidor cuando no hay campo, que si no se suma a todas las medidas. Con '+DV_+' = 0 y la escala de 1 kV/m, gírala hasta leer 0,00 V. Repítelo al mover la placa.'},
 al:{a:'cam',p:[BNC.g],z:bp('pp','pn'),t:'Alimentación',d:'Da al medidor la corriente que necesita para funcionar. Viene de la salida de 0 a 12 V de la fuente.'},
 sa:{a:'cam',p:[BNC.g],z:bp('op','on'),t:'Salida',d:'De aquí sale la tensión que lee el polímetro verde, de 0 a 10 V. Si llega a 10 V el medidor está saturado y la lectura no vale: hay que pasar a la escala siguiente.'},
 pc:{a:'cam',p:[BNC.g],z:F(.0145,.0285,-.0265,.0060,.0002,.0075),t:'Conector',d:NOU},
 ti:{a:'cam',p:[BNC.B],z:zHilo([[0,0,-.0340],[0,0,.0010]],.0100,BNC.g,CMP.cl.t.m),t:'Conexión a tierra',d:'Pone a 0 V el medidor y, con él, la placa fija, que va atornillada a él.'},
 re:{a:'ban',p:BNC.B.g.children.filter(q=>q.isMesh&&/^cin/.test((q.material.userData.o||{}).id||'')),t:'Regla',d:'Aquí se lee la separación '+d_+', justo debajo de la cara interna de la placa móvil: el cero está en la de la placa fija. Su error es media división, 0,5 mm.'},
 /* resistencia y cables */
 rt:{a:'res',gen:true,p:[RB],z:zHilo([[0,0,.0010],[0,0,RTL-.0005]],.0105,DV.g,DV.cl.V.m),t:'Resistencia de 10 MΩ',d:'Es una protección: si alguien toca la placa, por él solo pasan unas centésimas de miliamperio. No cambia '+DV_+', porque hacia la placa no circula corriente.'},
 cA:ayCa(HZ,['A','B'],{t:'Cables de la tensión Δ<i>V</i>',d:'Llevan la tensión de la fuente al polímetro azul. De sus bornes sigue, por otros dos cables, hasta las placas.'}),
 cC:ayCa(HC,'C',{t:'Cable de la placa móvil',d:'Lleva la tensión '+DV_+' a la placa móvil, a través de la resistencia de 10 MΩ.'}),
 cG:ayCa(HZ,'G',{t:'Cable de tierra',d:'Une el − de la fuente con el medidor y la placa fija, para que estén a 0 V.'}),
 cE:ayCa(HZ,['E1','E2'],{t:'Cables de alimentación',d:'Llevan al medidor de campo la corriente con la que funciona. No tienen que ver con la tensión de las placas.'}),
 cF:ayCa(HZ,['F1','F2'],{t:'Cables de la salida',d:'Llevan al polímetro verde la tensión que da el medidor de campo.'})}},
 ayF3('fa',FTE,{n:'Fuente',m:['v1','v2','v3'],d:'Pone la tensión '+DV_+' entre las placas, con su salida de 0 a 300 V, y hace funcionar el medidor de campo, con la de 0 a 12 V.',
  m1:'Hace funcionar el medidor de campo. Déjalo a tope: si lo bajas, sus aspas se paran y deja de medir.',m3:{i:pa,d:['Con él se cambia '+DV_+', de 0 a 150 V. El valor que se anota es el del polímetro azul, no el de su escala.','En esta parte se deja fijo: '+DV_+' = 150 V, leídos en el polímetro azul.']},
  j1:'De aquí salen los cables que hacen funcionar el medidor de campo.',j3:'De aquí sale la tensión '+DV_+': el + va a la placa móvil y el −, a la placa fija.'}),
 ayPol('dv',DV,{n:'Polímetro de Δ<em>V</em>',d:'Mide la tensión '+DV_+' entre las placas, una de las dos cosas de las que depende el campo. Va antes de la resistencia de 10 MΩ: detrás de ella marcaría solo la mitad.',
  lcd:'Aquí se lee '+DV_+', en voltios. Su error es una unidad de la última cifra.',sel:'Está en 200 V⎓: tensión continua y el alcance más pequeño en el que caben los 150 V.',
  J:{V:'Va al + de la salida de 0 a 300 V. Encima se enchufa la resistencia de 10 MΩ, de la que sale el cable de la placa móvil.',COM:'Va al − de la salida de 0 a 300 V. Encima se enchufa el cable que sigue hasta la placa fija.'},no:'En esta práctica no se usan: son para medir intensidades.'}),
 ayPol('de',DE,{n:'Polímetro de la salida <em>E</em>',d:'Mide la tensión que da el medidor de campo. Con la escala se convierte en campo: en la de 10 kV/m, por ejemplo, 7 V son 7 kV/m.',
  lcd:'Aquí se lee la salida del medidor, en voltios. Dividida entre 10 V y multiplicada por la escala, da el campo '+E_+'. Su error es una unidad de la última cifra.',sel:'Está en 20 V⎓, el alcance en el que caben los 10 V que puede dar el medidor.',
  J:{V:'Va al + de la salida del medidor de campo.',COM:'Va al otro borne de la salida del medidor.'},no:'En esta práctica no se usan: son para medir intensidades.'})))}

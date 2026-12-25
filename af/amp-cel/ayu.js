/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const DV_='Δ<i>V</i>',d_='<i>d</i>',E_='<i>E</i>',pa=()=>S.p,X0=XI+EM.hx,y=BO.yc,F=(x0,x1,y0,y1,z0,z1)=>zCaja(x0,x1,y0,y1,z0,z1,BNC.g,CMP.F),bp=(...J)=>J.map(j=>zCil('z',-.0004,CMP.cl[j]?.0340:.0034,.0092,EM.J[j][0],EM.J[j][1],BNC.g,CMP.F));
ayuda(ayU({AP:{pla:{n:'Condensador de placas'},res:{n:'Resistencia de 10 MΩ'},cab:{n:'Cables'},
 cam:{n:'Medidor de campo',p:[BNC.g],z:zCaja(X0+EM.x0+.0040,X0+EM.x0+EM.L+.0360,y-.0420,y+.0420,-.0440,.0440,BNC.g),d:'Mide el campo '+E_+' entre las placas a través del orificio de la placa fija. Da una tensión de salida de 0 a 10 V, proporcional al campo, que se lee en el polímetro verde.'},
 ban:{n:'Banco',p:[BNC.B],z:zCaja(-.3020,.3020,-.0010,BO.r+.0008,-.1300,.1300),d:'Mantiene paralelas las dos placas al variar la separación, que es la condición para que el campo entre ellas sea uniforme.'}},
L:{
 /* placas */
 pm:{a:'pla',p:[MB],i:()=>AUGON?2:S.p,t:'Placa móvil',d:['Con la placa fija forma el condensador que crea el campo. Está a la tensión '+DV_+', que en esta parte se varía con la separación '+d_+' fija.','Con la placa fija forma el condensador que crea el campo. En esta parte se desplaza para variar la separación '+d_+', de 5 a 15 cm, con la tensión '+DV_+' fija.',
  'Los signos + representan la carga que le da la fuente. Es proporcional al campo: aumenta al subir '+DV_+' y al reducir '+d_+'.']},
 pf:{a:'pla',p:ayMa(BNC.B,'balf'),i:()=>AUGON?1:0,t:'Placa fija',d:['Con la placa móvil forma el condensador que crea el campo. Está conectada a tierra, a 0 V. Su orificio central deja llegar el campo al medidor.','Tiene la misma carga que la placa móvil, de signo contrario.']},
 va:{a:'pla',p:[MG],z:zCil('x',-.1260,BO.HOLD-BO.TP-.0006,.0100,y,-BO.da,MG),t:'Vástago aislante',d:'Sujeta la placa móvil sin conectarla eléctricamente al banco, para que se mantenga a la tensión '+DV_+'.'},
 hu:{a:'pla',sol:true,z:zCaja(-.5,.5,-.1380,.1380,-.1380,.1380,BNC.g,()=>mul(MX(XI-S.d/2,y,-DZP/2),new THREE.Matrix4().makeScale(Math.max(.002,S.d-.0080),1,1))),i:()=>AUGON?1:0,t:'Campo eléctrico <i>E</i>',
  d:['Es la magnitud que se mide. Según la teoría, entre las placas es uniforme y vale '+DV_+'/'+d_+', y la práctica lo comprueba. El botón naranja dibuja sus líneas.','Las líneas van de la placa móvil, a la tensión '+DV_+', a la fija, a 0 V. Son paralelas y equidistantes porque el campo es uniforme, salvo cerca de los bordes.']},
 /* medidor de campo */
 ru:{a:'cam',p:[BNC.g],z:zCil('x',X0+EM.x0-.0142,X0+EM.x0+.0004,.0282,y,0,BNC.g),t:'Rueda de aspas',d:'Recibe el campo que pasa por el orificio de la placa fija. Debe estar girando: si se detiene, el medidor no da ninguna lectura válida.'},
 es:{a:'cam',p:[BNC.g],z:[zCil('z',-.0010,.0120,.0062,EM.btn[0],EM.btn[1],BNC.g,CMP.F),F(-.0060,.0004,.0082,.0284,-.0004,.0040)],t:'Escala',d:'Fija el campo que corresponde a una salida de 10 V: 1, 10 o 100 kV/m. Se elige la más baja que no llegue a saturarse, porque da más cifras. El piloto verde indica cuál está activa.'},
 ce:{a:'cam',p:['fz'],t:'Ajuste de cero',d:'Compensa la señal que da el medidor sin campo, que si no se suma a todas las medidas. Se ajusta con '+DV_+' = 0, en la escala de 1 kV/m, hasta leer 0,00 V, y se repite al mover la placa.'},
 al:{a:'cam',p:[BNC.g],z:bp('pp','pn'),t:'Alimentación',d:'Entrada de corriente para el funcionamiento del medidor, desde la salida de 0 a 12 V de la fuente.'},
 sa:{a:'cam',p:[BNC.g],z:bp('op','on'),t:'Salida',d:'Da la tensión proporcional al campo que lee el polímetro verde. Si llega a 10 V, el medidor está saturado y la lectura no es válida: hay que pasar a la escala siguiente.'},
 re:{a:'ban',p:BNC.B.g.children.filter(q=>q.isMesh&&/^cin/.test((q.material.userData.o||{}).id||'')),t:'Regla',d:'Da la separación '+d_+'. El cero coincide con la cara interior de la placa fija, y se lee justo debajo de la cara interior de la placa móvil. Su error es media división, 0,5 mm.'},
 /* resistencia y cables */
 rt:{a:'res',gen:true,p:[RB],z:zHilo([[0,0,.0010],[0,0,RTL-.0005]],.0105,DV.g,DV.cl.V.m),t:'Resistencia de 10 MΩ',d:'Es una protección: limita a unas centésimas de miliamperio la corriente que pasaría por quien tocara la placa. No altera '+DV_+', porque con la placa ya cargada no circula corriente por ella.'},
 cA:ayCa(HZ,['A','B'],{t:'Tensión entre las placas',d:'Estos cables llevan la tensión '+DV_+' de la fuente a los bornes del polímetro azul, y desde ellos continúa hacia las placas.'}),
 cC:ayCa(HC,'C',{t:'Conexión de la placa móvil',d:'Lleva la tensión '+DV_+' a la placa móvil, a través de la resistencia de 10 MΩ.'}),
 cG:ayCa(HZ,'G',{t:'Conexión a tierra',d:'Conecta a tierra el medidor de campo y la placa fija, que está atornillada a él.'}),
 cE:ayCa(HZ,['E1','E2'],{t:'Alimentación del medidor',d:'Estos cables alimentan el medidor de campo desde la salida de 0 a 12 V de la fuente. No intervienen en la medida.'}),
 cF:ayCa(HZ,['F1','F2'],{t:'Señal del medidor',d:'Estos cables llevan al polímetro verde la tensión de salida del medidor, proporcional al campo.'})}},
 ayF3('fa',FTE,{n:'Fuente',m:['v1','v2','v3'],d:'Proporciona la tensión '+DV_+' entre las placas, con la salida de 0 a 300 V, y alimenta el medidor de campo, con la de 0 a 12 V.',
  m1:'Alimenta el medidor de campo. Se mantiene al máximo: si se baja, las aspas del medidor se paran y deja de medir.',m3:{i:pa,d:['Ajusta '+DV_+', que en esta parte se varía de 0 a 150 V. El valor que se anota es el del polímetro azul.','Ajusta '+DV_+', que en esta parte se mantiene en 150 V.']},
  j3:'Da la tensión '+DV_+': el borne + va a la placa móvil, y el −, a tierra con la placa fija.'}),
 ayPol('dv',DV,{n:'Polímetro de Δ<em>V</em>',d:'Mide la tensión '+DV_+' entre las placas. Se conecta antes de la resistencia de 10 MΩ: si se conectara detrás, la resistencia del propio polímetro, también de 10 MΩ, reduciría la tensión a la mitad.',
  lcd:'Lectura de '+DV_+', en voltios. Su error es una unidad de la última cifra.',sel:'Debe estar en 200 V⎓, tensión continua: es el alcance más pequeño en el que caben 150 V.',con:[['V','COM'],'En paralelo con la salida de 0 a 300 V. Encima de la clavija de V·Ω se enchufa la resistencia de 10 MΩ de la placa móvil, y encima de la de COM, el cable de tierra.']}),
 ayPol('de',DE,{n:'Polímetro de la salida <em>E</em>',d:'Mide la tensión de salida del medidor de campo, que se convierte en campo con la escala: en la de 10 kV/m, una lectura de 7 V corresponde a 7 kV/m.',
  lcd:'Lectura de la salida del medidor, en voltios. El campo '+E_+' es esa lectura, dividida entre 10 V y multiplicada por la escala. Su error es una unidad de la última cifra.',sel:'Debe estar en 20 V⎓, el alcance en el que caben los 10 V que puede dar el medidor.'})))}

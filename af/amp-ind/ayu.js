/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const f='<i>f</i>',Ie='<i>I</i><sub>ef</sub>',Ve='<i>V</i><sub>ef</sub>',n1='<i>n</i><sub>1</sub>',N2='<i>N</i><sub>2</sub>',A2='<i>A</i><sub>2</sub>',pa=()=>S.part, // parte: 0, se varía la intensidad; 1, la frecuencia
 gz=(x0,x1,y0,y1,z0,z1)=>{const a=pqX(x0,y0).elements,b=pqX(x1,y1).elements;return zCaja(a[12],b[12],a[13],b[13],z0,z1,GEN.g,GEN.F)},
 // las líneas del campo cuelgan de la primaria y no se crean hasta que se enseñan
 lin=()=>{const g=PRI.g.children.find(q=>q.isGroup&&q!==PRI.B.g&&Math.abs(q.position.y-PR.yc)<1e-6);return g?g.children[2]:null},
 // las bobinas de inducción que están fuera: para qué sirve cada una
 TO=' Al tocarla se introduce en la primaria.',NE=D=>'Permite estudiar cómo depende '+Ve+' del número de espiras '+N2+', al compararla con la de 300 espiras y Ø '+D+' mm, que tiene la misma sección.'+TO,SC2='Permite estudiar cómo depende '+Ve+' de la sección '+A2+', al compararla con la de 300 espiras y Ø 41 mm, que tiene el mismo número de espiras.'+TO,
 NOTA=['Es la que se usa para medir '+Ve+' en función de la intensidad y de la frecuencia.'+TO,NE(41),NE(41),SC2,SC2,NE(26),NE(26)],
 SE={};SEC.forEach((o,i)=>{SE['se'+i]={a:'sec',p:[o.B],t:SOL[i].n+' espiras, Ø '+Math.round(SOL[i].d*1000)+' mm',i:()=>CA.us[i]?1:0,
  d:[NOTA[i],'En ella se induce la tensión '+Ve+' que se mide. No está conectada a la primaria: solo la atraviesa el campo que esta crea. La tensión es proporcional a su número de espiras '+N2+' y a su sección '+A2+'.']}});
ayuda(ayU({AP:{pri:{n:'Bobina primaria'},sec:{n:'Bobina secundaria'},cab:{n:'Cables'},
 gen:{n:'Generador',p:[GEN.g],d:'Alimenta la primaria con una corriente alterna. Tiene que ser alterna porque, según la ley de Faraday, solo un flujo magnético variable induce tensión en la secundaria. Con él se fijan la intensidad y la frecuencia.'},
 bmu:{n:'Polímetro de sobremesa',p:[BMU.g],d:'Mide la frecuencia '+f+' de la corriente, que interviene en la ley de Faraday. La escala de los mandos del generador solo da un valor aproximado.'}},
L:Object.assign(SE,{
 /* generador y polímetro de sobremesa */
 gf:{a:'gen',p:['gM','gR'],i:pa,t:'Mandos de la frecuencia',d:['El de la izquierda fija la potencia de diez y el de la derecha, el número por el que se multiplica. En esta parte la frecuencia '+f+' se mantiene en 10 kHz.','El de la izquierda fija la potencia de diez y el de la derecha, el número por el que se multiplica. En esta parte se varía la frecuencia '+f+' y se mantiene la intensidad.']},
 gs:{a:'gen',p:['gS'],t:'Forma de la onda',d:'Se mantiene en la senoidal: la expresión de '+Ve+' que se usa en la práctica es la de una corriente senoidal.'},
 ga:{a:'gen',p:['gA'],i:pa,t:'Amplitud',d:['Regula la tensión de salida y, con ella, la intensidad de la primaria. En esta parte se ajusta para que '+Ie+' vaya de 0 a 50 mA, de 5 en 5.','Regula la tensión de salida y, con ella, la intensidad de la primaria. Al variar la frecuencia cambia '+Ie+', y con este mando se devuelve a su valor.']},
 gn:{a:'gen',p:['gN'],t:'Nivel de continua',d:'Añade a la señal una tensión continua, que no influye en las medidas: un campo constante no induce tensión.'},
 go:{a:'gen',p:[GEN.g],z:gz(130.5,166.5,11.5,30,-.0006,.0720),t:'Salida',d:'Alimenta la primaria a través del amperímetro. En paralelo se conecta el polímetro de sobremesa, que mide la frecuencia.'},
 bl:{a:'bmu',p:[BMU.B],mat:[BMU.pm],t:'Pantalla',d:'Lectura de la frecuencia '+f+', en kilohercios.'},
 ...ayBU('bmu',BMU,{us:'FRE',J:['Hz','COM'],con:AYD('Conexión','Connection','Los dos cables van a la salida del generador, en paralelo con la primaria. Para medir la frecuencia se usan los bornes Hz Ω mV y COM.','The two leads go to the output of the generator, in parallel with the primary. The Hz Ω mV and COM sockets are used to measure the frequency.')}),...ayGe('gen',GEN),
 /* primaria */
 pr:{a:'pri',gen:true,p:ayTo(PRI.B),t:'Bobina primaria',d:'Crea el campo magnético, <i>B</i> = <i>μ</i><sub>0</sub>'+n1+'<i>I</i>, que atraviesa la secundaria. Como la corriente es alterna, el campo varía con el tiempo, y esa variación induce la tensión que se mide.'},
 pe:{a:'pri',p:[PRI.B],z:([x,y,z])=>{const s=z>0?1:-1,h=y-PR.yc-PR.R;return Math.abs(x-s*.1950)<.0640&&h>.0085&&h<.0170&&s*z>.0046?zCaja(s*.1950-.0640,s*.1950+.0640,PR.yc+PR.R+.0085,PR.yc+PR.R+.0170,s*.0046,s*.0066):null},t:'Etiqueta',d:'Da el número de espiras por metro, '+n1+', que interviene en la expresión del campo. El diámetro de la primaria no interviene: el campo en su interior no depende de él.'},
 pc:{a:'pri',p:[PRI.B],z:[-1,1].map(s=>zCaja(s*(PR.xi-.0330)-.0260,s*(PR.xi-.0330)+.0260,PR.yc+PR.R-.0030,PR.yc+PR.R+.0330,-.0165,.0165)),t:'Cursores',d:'Permiten usar solo una parte de la bobina. En esta práctica no se usan: la corriente la recorre entera.'},
 cb:{a:'pri',si:()=>AUGON&&!!lin(),p:()=>lin(),s:[zCil('x',PR.xi+PR.d1,PR.L/2+.1500,.0700,PR.yc,0,PRI.g),zCil('x',-PR.L/2-.1500,-PR.xi-PR.d1,.0700,PR.yc,0,PRI.g)],t:'Campo magnético <i>B</i>',d:'Es lo que acopla las dos bobinas. Lo crea la primaria, y su flujo a través de la secundaria, que varía con la corriente, induce en ella la tensión '+Ve+'.'},
 /* cables, por circuitos */
 c1:ayCa(HZ,['P1','P2','P3'],{t:'Circuito de la primaria',d:'Generador, amperímetro y primaria, en serie: el amperímetro mide la misma intensidad que crea el campo.'}),
 cf:ayCa(HZ,['F1','F2'],{t:'Medida de la frecuencia',d:'Estos cables conectan el polímetro de sobremesa en paralelo con la salida del generador.'}),
 cs:ayCa(HS,['S1','S2'],{p:[HS.B,...PLG.map(p=>p.B)],t:'Circuito de la secundaria',d:'Lo forman la secundaria y el voltímetro. No tiene conexión eléctrica con la primaria: el acoplamiento es magnético.'})})},
 ayPol('amm',AMM,{n:'Amperímetro',i:pa,d:['Mide la intensidad eficaz '+Ie+' de la primaria, de la que depende el campo. En esta parte es la variable: de 0 a 50 mA.','Mide la intensidad eficaz '+Ie+' de la primaria, de la que depende el campo. En esta parte debe mantenerse constante.'],
  lcd:'Lectura de '+Ie+', en miliamperios. Conviene el alcance más pequeño en el que quepa la medida, porque da más cifras.',sel:'Debe estar en A∼, corriente alterna: el valor que da es el eficaz.',con:[['mA','COM'],'En serie con la primaria: la corriente entra por mA y sale por COM. No se deben superar 200 mA, porque se funde el fusible.']}),
 ayPol('vol',VOL,{n:'Voltímetro',d:'Mide la tensión eficaz '+Ve+' inducida en la secundaria, la magnitud que se estudia en función de la intensidad y de la frecuencia.',
  lcd:'Lectura de '+Ve+', en voltios. Conviene el alcance más pequeño en el que quepa la medida, porque da más cifras.',sel:'Debe estar en V∼, tensión alterna: el valor que da es el eficaz.',con:[['V','COM'],'A los dos bornes de la secundaria. Como la resistencia del voltímetro es muy alta, apenas circula corriente y se mide toda la tensión inducida.']})))}

/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const f='<i>f</i>',Ie='<i>I</i><sub>ef</sub>',Ve='<i>V</i><sub>ef</sub>',n1='<i>n</i><sub>1</sub>',N2='<i>N</i><sub>2</sub>',A2='<i>A</i><sub>2</sub>',pa=()=>S.part, // parte: 0, se cambia la intensidad; 1, la frecuencia
 G=(p,r,a,b)=>{const m=pqX(p[0],p[1]).elements;return zCil('z',a,b,r,m[12],m[13],GEN.g,GEN.F)},gz=(x0,x1,y0,y1,z0,z1)=>{const a=pqX(x0,y0).elements,b=pqX(x1,y1).elements;return zCaja(a[12],b[12],a[13],b[13],z0,z1,GEN.g,GEN.F)},
 bo=j=>zCil('z',-.0010,BMU.cl[j]?.0325:.0030,.0088,BU.X(BU.J[j][0]),BU.Y(BU.vj),BMU.g,BMU.F),
 // las líneas del campo cuelgan de la primaria y no se crean hasta que se enseñan
 lin=()=>{const g=PRI.g.children.find(q=>q.isGroup&&q!==PRI.B.g&&Math.abs(q.position.y-PR.yc)<1e-6);return g?g.children[2]:null},
 // las bobinas de inducción que están fuera: para qué sirve cada una
 TO=' Tócala para meterla en la primaria.',NE='Para ver cómo influye el número de espiras '+N2+': tiene el mismo diámetro que la de 300 y menos espiras.'+TO,SC2='Para ver cómo influye la sección '+A2+': tiene 300 espiras, como la más ancha, pero es más estrecha.'+TO,ES3='También sirve para ver cómo influye '+N2+': tiene el mismo diámetro que la más estrecha de las de 300, pero menos espiras.'+TO,
 NOTA=['La que se usa para medir cómo depende la tensión de la intensidad y de la frecuencia.'+TO,NE,NE,SC2,SC2,ES3,ES3],
 SE={};SEC.forEach((o,i)=>{SE['se'+i]={a:'sec',p:[o.B],t:SOL[i].n+' espiras, Ø '+Math.round(SOL[i].d*1000)+' mm',i:()=>CA.us[i]?1:0,
  d:[NOTA[i],'En ella aparece la tensión '+Ve+' que se mide. Ningún cable la une a la primaria: solo la atraviesa su campo, que al cambiar induce la tensión. Depende de sus espiras, '+N2+', y de su sección, '+A2+'.']}});
ayuda(ayU({AP:{pri:{n:'Bobina primaria'},sec:{n:'Bobinas secundarias'},cab:{n:'Cables'},
 gen:{n:'Generador',p:[GEN.g],d:'Da la corriente alterna de la primaria. Tiene que ser alterna, porque solo un campo que cambia induce tensión en la secundaria. Con él se eligen la intensidad y la frecuencia.'},
 bmu:{n:'Polímetro de sobremesa',p:[BMU.g],d:'Mide la frecuencia '+f+' de la corriente, que entra en la fórmula. Se lee aquí y no en los mandos del generador, porque su escala es solo aproximada.'}},
L:Object.assign(SE,{
 /* generador */
 gm:{a:'gen',p:['gM'],i:pa,t:'Frecuencia: potencia de diez',d:['En esta parte la frecuencia no cambia: 10 kHz. Este mando pone la potencia de diez y el de al lado, el número por el que se multiplica.','Con este mando y el de al lado se cambia la frecuencia: este pone la potencia de diez y el otro, el número por el que se multiplica.']},
 gr:{a:'gen',p:['gR'],i:pa,t:'Frecuencia: número',d:['En esta parte la frecuencia no cambia: 10 kHz. El número de este mando, de 1 a 10, multiplica a la potencia de diez del de al lado.','Con él se pasa de una frecuencia a la siguiente. Su número, de 1 a 10, multiplica a la potencia de diez del mando de al lado.']},
 gs:{a:'gen',p:['gS'],t:'Forma de la onda',d:'Se deja en la senoidal, porque la fórmula de la práctica solo vale para ella.'},
 ga:{a:'gen',p:['gA'],i:pa,t:'Amplitud',d:['Con él se cambia la intensidad de la primaria: súbelo hasta que el amperímetro marque 5 mA, 10 mA… hasta 50 mA.','Al cambiar la frecuencia cambia también la intensidad, que en esta parte debe quedarse fija. Con este mando se vuelve a poner en su valor.']},
 gn:{a:'gen',p:['gN'],t:'Nivel de continua',d:'En esta práctica no influye: suma una corriente que no cambia, y esa no induce nada.'},
 go:{a:'gen',p:[GEN.g],z:gz(130.5,166.5,11.5,30,-.0006,.0720),t:'Salida',d:'De aquí sale la corriente hacia la primaria, y aquí vuelve. Encima van los cables del polímetro de sobremesa, que mide su frecuencia.'},
 gb:{a:'gen',p:[GEN.g],z:G(GF.bn,.0092,-.0006,.0200),t:'Otra salida',d:NOU},
 /* polímetro de sobremesa */
 bl:{a:'bmu',p:[BMU.B],mat:[BMU.pm],t:'Pantalla',d:'Aquí se lee la frecuencia '+f+', en kilohercios. Su error es una unidad de la última cifra.'},
 bs:{a:'bmu',p:[BMU.S],t:'Selector',d:'Está en Hz, para medir la frecuencia. El alcance lo busca él solo.'},
 bt:{a:'bmu',p:[0,1,2,3,4,5,6].map(i=>'bmub'+i),t:'Teclas',d:'En esta práctica no hacen falta: el polímetro ya está midiendo la frecuencia.'},
 bu:{a:'bmu',p:[BMU.B],z:['Hz','COM'].map(bo),t:'Bornes que se usan',d:'Aquí llega la tensión del generador, para medir su frecuencia.'},
 bn:{a:'bmu',p:[BMU.B],z:['A10','mA','V'].map(bo),t:'Bornes libres',d:'En esta práctica no se usan: de la intensidad y de la tensión se encargan los otros dos polímetros.'},
 /* primaria */
 pr:{a:'pri',gen:true,p:ayTo(PRI.B),t:'Bobina primaria',d:'Crea el campo magnético que atraviesa la secundaria. Su corriente cambia sin parar, su campo también, y ese cambio es lo que induce la tensión que se mide.'},
 pe:{a:'pri',p:[PRI.B],z:([x,y,z])=>{const s=z>0?1:-1,h=y-PR.yc-PR.R;return Math.abs(x-s*.1950)<.0640&&h>.0085&&h<.0170&&s*z>.0046?zCaja(s*.1950-.0640,s*.1950+.0640,PR.yc+PR.R+.0085,PR.yc+PR.R+.0170,s*.0046,s*.0066):null},t:'Etiqueta',d:'De aquí se toma '+n1+', las espiras por metro de la primaria, que entra en la fórmula. Su diámetro no hace falta: el campo de dentro no depende de él.'},
 pc:{a:'pri',p:[PRI.B],z:[-1,1].map(s=>zCaja(s*(PR.xi-.0330)-.0260,s*(PR.xi-.0330)+.0260,PR.yc+PR.R-.0030,PR.yc+PR.R+.0330,-.0165,.0165)),t:'Cursores',d:'En esta práctica no se usan: la corriente recorre la bobina entera.'},
 pb:{a:'pri',p:[PRI.B],z:['i','d'].map(j=>zHilo([[0,0,-.0040],[0,0,.0320]],.0100,PRI.g,PRI['j'+j])),t:'Bornes de la primaria',d:'Por aquí entra y sale la corriente que crea el campo, la misma que mide el amperímetro.'},
 cb:{a:'pri',si:()=>AUGON&&!!lin(),p:()=>lin(),s:[zCil('x',PR.xi+PR.d1,PR.L/2+.1500,.0700,PR.yc,0,PRI.g),zCil('x',-PR.L/2-.1500,-PR.xi-PR.d1,.0700,PR.yc,0,PRI.g)],t:'Campo magnético <i>B</i>',d:'Es lo que une las dos bobinas: lo crea la primaria y atraviesa la secundaria. Cambia de sentido a la vez que la corriente, y ese cambio induce la tensión que se mide.'},
 /* secundaria y cables */
 cl:{a:'sec',p:PLG.map(p=>p.B),t:'Clavijas de la secundaria',d:'Llevan al voltímetro la tensión inducida. Al cambiar de bobina, pasan a la nueva.'},
 c1:ayCa(HZ,'P1',{t:'Cable al amperímetro',d:'Lleva la corriente del generador al amperímetro, para medirla antes de que llegue a la primaria.'}),
 c2:ayCa(HZ,'P2',{t:'Cable a la primaria',d:'Lleva a la primaria la corriente que ya ha pasado por el amperímetro.'}),
 c3:ayCa(HZ,'P3',{t:'Cable de vuelta',d:'Devuelve la corriente al generador y cierra el circuito de la primaria.'}),
 cf:ayCa(HZ,['F1','F2'],{t:'Cables de la frecuencia',d:'Llevan la tensión del generador al polímetro de sobremesa, para medir su frecuencia.'}),
 cs:ayCa(HS,['S1','S2'],{t:'Cables de la secundaria',d:'Llevan al voltímetro la tensión inducida. Son un circuito aparte: ningún cable une la secundaria con la primaria.'})})},
 ayPol('amm',AMM,{n:'Amperímetro',i:pa,d:['Mide la intensidad eficaz '+Ie+' de la primaria, de la que depende el campo. En esta parte es lo que se va cambiando, de 0 a 50 mA.','Mide la intensidad eficaz '+Ie+' de la primaria, de la que depende el campo. En esta parte tiene que marcar siempre lo mismo.'],
  lcd:'Aquí se lee '+Ie+', en miliamperios. Su error es una unidad de la última cifra del alcance elegido.',sel:'Está en A~, corriente alterna, en el alcance de 200 mA. Con uno más pequeño se ven más cifras, si la lectura cabe.',
  J:{mA:'Por aquí entra la corriente de la primaria. No pases de 200 mA: lo protege un fusible, que se funde.',COM:'Por aquí sale la corriente hacia la primaria.'},no:NOUS}),
 ayPol('vol',VOL,{n:'Voltímetro',d:'Mide la tensión eficaz '+Ve+' que se induce en la secundaria: es el resultado de cada medida.',
  lcd:'Aquí se lee '+Ve+', en voltios. Su error es una unidad de la última cifra del alcance elegido.',sel:'Está en V~, tensión alterna, porque la que se induce cambia de signo sin parar, como el campo. Elige el alcance más pequeño en el que quepa.',
  J:{V:'Va a uno de los bornes de la secundaria.',COM:'Va al otro borne de la secundaria.'},no:'En esta práctica no se usan: son para medir intensidades.'})))}

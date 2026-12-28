/* ================= la ayuda: qué papel tiene cada cosa en la práctica (tubo de neón) ================= */
//@@FILE ../cua-fra/ayu_uni.js
//@@FILE ../cua-fra/ayu_ana.js
// Los sitios, en milímetros. Zócalo: desde el centro de su base, en la mesa. Lo que está de pie (cilindro, bornes, tubo), en el marco VE, con z hacia arriba e y hacia atrás
{const VE=MX(0,0,0,-Math.PI/2),h=NE.H*1000,y=k=>NE[k]*1000,B=(k,t,d,c)=>['b'+k,aC(NSK[k][0]*1000,-NSK[k][1]*1000,9,h-1,h+52),t,d,c],
 T={F:['Cable del caldeo','Lleva al tubo la corriente que calienta el cátodo. Vuelve por el cable del cátodo.',''],
  K:['Cable del cátodo','Une el cátodo con el cero de tensión del aparato de control. Por él vuelve también la corriente que lo calienta.',''],
  G:['Cable de la rejilla de control','Lleva al tubo la tensión <i>U</i><sub>G</sub>, que atrae los electrones que salen del cátodo.',''],
  A:['Cable del ánodo','Lleva al tubo la tensión <i>U</i><sub>A</sub>, que acelera los electrones.',''],
  E:['Cable del colector','Trae la corriente del colector, <i>I</i><sub>s</sub>, de unas decenas de nanoamperios.','Es coaxial: el hilo va por dentro de una malla unida a tierra, que lo protege de los ruidos eléctricos.'],
  X:['Cable de <i>U</i><sub>X</sub>','Lleva al canal 1 del osciloscopio la tensión de aceleración dividida entre 10: es el eje horizontal de la curva.',''],Y:['Cable de <i>U</i><sub>Y</sub>','Lleva al canal 2 del osciloscopio la señal de la corriente del colector: es el eje vertical de la curva.',''],
  N:['Cable de masa','Une la masa del aparato de control con la del canal 1 del osciloscopio.','De esa misma salida va otro cable a la masa del canal 2, enchufado encima de este.'],
  M:['Cable de masa','Une la masa del aparato de control con la del canal 2 del osciloscopio.','']};
AYU=ayuda([
{a:'Tubo de Franck-Hertz',g:NEO.g,L:[
 ['tub',aB(-81,81,-1,204,-58,58),'Tubo de Franck-Hertz con neón','En él ocurre el experimento: los electrones van del cátodo al ánodo a través del neón, y los que lo pasan llegan al colector.','El neón ya es un gas a temperatura ambiente. Por eso este tubo no lleva estufa.',{gen:1,de:()=>[NEO.B,NEO.C]}],
 ['mir',Object.assign(aB(-12.5,12.5,88.5,113.5,12,22),{con:1}),'Mirilla','Por ella se ve la luz del neón, entre la rejilla de control y el ánodo. El botón «Tubo» acerca la vista.','',{k:'nv',vol:1,n:30,si:()=>!AUGR.on}]]},
{a:'Tubo de Franck-Hertz',g:NEO.g,m:VE,L:[
 ['cil',aC(0,0,20.5,h+1,y('YC')+5),'Cilindro de blindaje','Protege de los ruidos eléctricos la corriente del colector, que es muy pequeña.','El tubo está dentro. «Visualizar electrones y corriente» deja verlo entero.',{n:90}],
 ['bE',aC(0,0,9,y('YC')+5,y('YC')+44),'Conector del colector, E','Por aquí sale la corriente del colector, <i>I</i><sub>s</sub>, la que se mide.','Son unas decenas de nanoamperios. Por eso su cable lleva una malla, que lo protege de los ruidos eléctricos.'],
 B('K','Borne del cátodo, K','Es el cero de las tensiones del tubo: <i>U</i><sub>G</sub> y <i>U</i><sub>A</sub> se cuentan desde aquí.',''),
 B('F','Borne del caldeo, F','Por aquí entra la corriente que calienta el cátodo. Vuelve por el borne K.',''),
 B('A','Borne del ánodo, A','Lleva al ánodo la tensión <i>U</i><sub>A</sub>, que acelera los electrones.','Detrás hay una resistencia que limita la corriente si el tubo se descarga.'),
 B('G','Borne de la rejilla de control, G','Lleva a la rejilla de control la tensión <i>U</i><sub>G</sub>, que atrae los electrones que salen del cátodo.',''),
 ['cat',aC(0,0,7.2,y('YK')-20,y('YK')),'Cátodo','Emite los electrones. Un filamento lo calienta por dentro, y el calor los arranca: es el efecto termoiónico.','Cuanto más caliente está, más electrones salen y mayor es la corriente. Se regula con el caldeo, <i>U</i><sub>F</sub>.',{vol:1,n:14}],
 ['rej',aC(0,0,8.8,y('YG')-.7,y('YG')+.45),'Rejilla de control','Es una malla que atrae los electrones que salen del cátodo. Cuanto mayor es su tensión, <i>U</i><sub>G</sub>, más electrones pasan.','Está a 2 mm del cátodo, y deja pasar casi todos los electrones hacia el ánodo.',{vol:1,n:9}],
 ['luz',Object.assign(aC(0,0,8.6,y('YG')+.5,y('YA')-.5),{con:1}),'Luz del neón','El gas brilla donde los electrones reúnen la energía justa para excitar un átomo. Hay una capa por cada vez que lo consiguen en su camino.','En manual se ven separadas: al subir <i>U</i><sub>A</sub> bajan, y aparece otra junto al ánodo. En rampa se mezclan.',{vol:1,n:12,si:()=>!AUGR.on}],
 ['ele',Object.assign(aC(0,0,10.5,y('YK')+.3,y('YA')-.5),{con:1}),'Electrones y átomos','Los puntos azules son electrones, y los grises, átomos de neón. Un destello naranja es un choque en el que un electrón deja su energía a un átomo.','El átomo la devuelve enseguida, una parte como luz naranja.',{vol:1,n:12,si:()=>!!AUGR.on}],
 ['ano',aC(0,0,10,y('YA')-.45,y('YA')+.6),'Ánodo','Es una malla que acelera los electrones: está a la tensión <i>U</i><sub>A</sub>, positiva respecto al cátodo. Casi todos la atraviesan y siguen hacia el colector.','Está a 5 mm de la rejilla de control. En ese camino los electrones chocan con los átomos de neón.',{vol:1,n:9}],
 ['col',aC(0,0,7.6,y('YE')-.6,y('YE')+6),'Colector','Recoge los electrones que consiguen llegar. Su corriente, <i>I</i><sub>s</sub>, es la que se mide.','Está unos voltios más negativo que el ánodo. Los electrones que han dejado su energía en un choque no pueden con esa diferencia, y la corriente cae.',{vol:1,n:11}]]},
ayUni({uf:['Calienta el filamento del cátodo. Se deja en unos 10 V: con más, salen más electrones y la curva es más alta.','Si se sube demasiado, el tubo brilla también junto al cátodo y la curva se pierde: hay que bajarlo.'],
 ug:['Atrae los electrones que salen del cátodo. Con más tensión pasan más, y la curva es más alta. Se deja en unos 5 V.','Sin ella apenas hay corriente.',{v:()=>S.ug.toFixed(1).replace('.',',')+' V'}],
 ux:['Es la tensión en la que acaba la rampa. Al subirla poco a poco aparecen más máximos.',''],
 ue:['Frena los electrones entre el ánodo y el colector: solo llegan los que llevan energía de sobra. Gracias a ella se ven los mínimos de la curva.','Se usa la menor con la que se vean bien: cuanto mayor es, menos corriente llega.'],
 hG:['Da <i>U</i><sub>G</sub>, la tensión que atrae los electrones que salen del cátodo.','']}),
{a:'Esquema del tubo',g:UNI.g,m:unX(0,0),L:[['sX',aB(-58,22,29,45.5,-2,4),'Electrones','Son los puntos azules: salen despacio del cátodo y van cada vez más deprisa hacia el ánodo.','En las franjas naranjas tienen ya la energía justa para excitar un átomo de neón: se la dejan, y vuelven a empezar casi parados.',{si:()=>!!AUGR.on,con:1}]]},
ayAna(),
ayPol(M1,'ma',{t:'Polímetro',md:()=>S.d,tag:'p0',d:'Mide la tensión de aceleración, <i>U</i><sub>A</sub>, entre el ánodo y el cátodo. En manual, con él se anotan las tensiones de los máximos y los mínimos.',c:'En rampa la tensión cambia 50 veces por segundo, y la lectura no sirve.',
 s:['Se usa en 200 V de continua, con un error de 0,1 V. Por debajo de 20 V se puede pasar a ese alcance, que aprecia 0,01 V.',ayUNO]}),
...['S','T'].map(k=>ayCab(CBS[k].g,Object.keys(T).map(n=>['c'+n+k,CBC[k][n],...T[n]])))
],{pan:{'Tensión de aceleración mínima':'um','Tensión de aceleración máxima':'ux','Tensión de caldeo':'uf','Tensión de la rejilla':'ug','Tensión de frenado':'ue','Osciloscopio':'osc','Tubo':'mir','Modo':'mb','V ':'ma'}})}

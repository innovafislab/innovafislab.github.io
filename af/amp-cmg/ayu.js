/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I='<i>I</i>',Bz='<i>B</i><sub>z</sub>',Br='<i>B</i><sub>ρ</sub>',z_='<i>z</i>',ro='<i>ρ</i>',Z=(...q)=>zCaja(...q,TES.g,TES.F),t=(z,T,d)=>({a:'tes',p:[TES.g],z,t:T,d});
ayuda(ayU({AP:{bob:{n:'Bobina'},cab:{n:'Cables'},
 son:{n:'Sonda Hall',p:[SNO.g],d:'Mide el campo en su punta, y solo la componente paralela a la varilla: colocada a lo largo del eje da '+Bz+', y atravesada, '+Br+'. Se arrastra para llevarla a cada punto de la rejilla.'},
 tes:{n:'Teslámetro',p:[TES.g],d:'Da, en militeslas, la componente del campo que detecta la sonda: '+Bz+' o '+Br+', según su orientación.'},
 reg:{n:'Regla',p:[REG.g],d:'Mide el diámetro 2<i>R</i> de la bobina, porque su radio interviene en la expresión del campo. Se lee entre las dos marcas blancas del devanado, con un error de media división. Al tocarla comienza la medida.'}},
L:{
 bo:{a:'bob',gen:true,p:ayTo(BOB.B),t:'Bobina',d:'Crea el campo magnético que se mide. En la expresión de ese campo intervienen su número de vueltas, <i>N</i> = 100, su radio <i>R</i> y la intensidad '+I+' que la recorre.'},
 cb:{a:'bob',sol:true,n:-2,si:()=>AUGON&&corr()>.02,z:zEsf(0,CMG.y,0,.2900,BOB.g),t:'Campo magnético <i>B</i>',d:'Es la magnitud que se mide. En el eje solo tiene la componente '+Bz+', que disminuye al alejarse del centro; fuera de él aparece además '+Br+', perpendicular al eje.'},
 pu:{a:'son',p:[SNO.B],z:zEsf(0,CMG.y,0,.0072,SNO.g),s:zEsf(0,CMG.y,0,.0110,SNO.g),t:'Punta de la sonda',d:'Es el punto en el que se mide el campo. Sus coordenadas '+z_+' y '+ro+' se leen en la rejilla, en el aro rojo que hay debajo.'},
 rj:{a:'rej',gen:true,p:[CUA],t:'Rejilla',d:'Da las coordenadas de la punta de la sonda: '+z_+', a lo largo del eje, desde el centro de la bobina, y '+ro+', la distancia al eje. Los puntos negros marcan las medidas en el eje, y los círculos, las de fuera de él.'},
 /* teslámetro */
 lc:t(Z(TE.dis[0]-TE.dis[2]/2-.0020,TE.dis[0]+TE.dis[2]/2+.0020,TE.dis[1]-TE.dis[3]/2-.0020,TE.dis[1]+TE.dis[3]/2+.0020,-.0010,.0030),'Pantalla','Lectura del campo, en militeslas, con un error de una unidad de la última cifra. Es positiva cuando el campo va de la punta de la sonda hacia el mango.'),
 ra:{a:'tes',p:['teR'],t:'Alcance',d:'Se mantiene en 20 mT, el más pequeño: es el que da más cifras, y el campo de la bobina queda muy por debajo.'},
 ce:{a:'tes',p:['teZ'],t:'Ajuste de cero',d:'Compensa la lectura que da el teslámetro sin corriente en la bobina, que si no se suma a todas las medidas. Se ajusta con la fuente apagada, y se repite al cambiar la orientación de la sonda.'},
 co:{a:'tes',p:['teS'],t:'Campo continuo o alterno',d:'Se mantiene en campo continuo, porque la corriente de la bobina es continua.'},
 nu:t(zCaja(TE.nu[0]-.0076,TE.nu[0]+.0076,TE.nu[1]-.0062,TE.nu[1]+.0062,-.0008,.0012,TES.g,TES.F),'Cámara de cero','En esta práctica no se usa: el cero se ajusta con la fuente apagada, sin mover la sonda.'),
 so:Object.assign({a:'tes',p:[TES.g],z:zCil('z',-.0006,.0400,.0100,TE.son[0],TE.son[1],TES.g,TES.F)},AYD('Entrada de la sonda','Probe input','Aquí se enchufa la sonda Hall, que le da la corriente que necesita y recoge su señal.','The Hall probe is plugged in here: this input feeds it and collects its signal.')),
 sr:Object.assign({a:'tes',p:[TES.g],z:[.0410,.0230].map(y=>zCil('z',-.0006,.0034,.0094,.0585,y,TES.g,TES.F))},AYD('Salida para un registrador','Recorder output','Da una tensión proporcional al campo, para llevarla a un registrador o a un ordenador.','Gives a voltage proportional to the field, to take it to a recorder or to a computer.',0)),
 sw:Object.assign({a:'tes',p:[TES.SW]},AYG('t.sw')),
 cP:ayCa(HZ,['P','M','N'],{t:'Circuito de la bobina',d:'Fuente, bobina y amperímetro, en serie: el amperímetro mide la misma intensidad que crea el campo.'})}},
 ayF12('fu',FU,{n:'Fuente',d:'Suministra la intensidad '+I+' de la bobina. Se ajusta a 2 A y se mantiene, para que todas las medidas correspondan a la misma intensidad.',mv:'Se mantiene al máximo, para que la fuente trabaje a intensidad constante aunque la resistencia de la bobina aumente al calentarse.',ma:'Ajusta la intensidad de la bobina, hasta leer 2 A en el amperímetro.',
  lim:'Indica que la fuente trabaja a intensidad constante, la que fija el mando de debajo. En esta práctica debe estar encendido.'}),
 ayPol('amm',AMM,{n:'Amperímetro',d:'Mide la intensidad '+I+' de la bobina, que interviene en la expresión del campo. Debe mantenerse en 2 A.',lcd:'Lectura de '+I+', en amperios. Su error es una unidad de la última cifra, 0,01 A.',sel:'Debe estar en 10 A⎓, corriente continua. Es el único alcance que admite 2 A: el siguiente solo llega a 0,2 A.',
  con:[['10A','COM'],'En serie con la bobina: la corriente entra por el borne de 10 A y sale por COM. El de mA solo admite 0,2 A.']})))}

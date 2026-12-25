/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I='<i>I</i>',Bz='<i>B</i><sub>z</sub>',Br='<i>B</i><sub>ρ</sub>',or=()=>S.ori,Z=(...q)=>zCaja(...q,TES.g,TES.F),t=(z,T,d)=>({a:'tes',p:[TES.g],z,t:T,d});
ayuda(ayU({AP:{bob:{n:'Bobina'},son:{n:'Sonda Hall'},tes:{n:'Teslámetro'},cab:{n:'Cables'},
 reg:{n:'Regla',p:[REG.g],d:'Mide el diámetro 2<i>R</i> de la bobina, porque su radio entra en la fórmula. Se lee de una marca blanca del devanado a la otra. Tócala para llevarla a la bobina; su error es media división.'}},
L:{
 bo:{a:'bob',gen:true,p:ayTo(BOB.B),t:'Bobina',d:'Crea el campo magnético que se mide. De ella entran en la fórmula sus vueltas, <i>N</i> = 100, su radio <i>R</i> y la corriente '+I+' que la recorre.'},
 bb:{a:'bob',p:[BOB.B],z:[1,2].map(n=>zHilo([[0,0,-.0340],[0,0,.0010]],.0098,BOB.g,BOB.cl[n].m)),t:'Bornes de la bobina',d:'Por aquí entra y sale la corriente '+I+', la que crea el campo.'},
 cb:{a:'bob',sol:true,n:-2,si:()=>AUGON&&corr()>.02,z:zEsf(0,CMG.y,0,.2900,BOB.g),t:'Campo magnético <i>B</i>',d:'Es lo que se mide. En el eje va recto y se debilita al alejarse de la bobina; fuera de él se inclina, y por eso ahí se miden sus dos partes, '+Bz+' y '+Br+'.'},
 /* sonda */
 so:{a:'son',gen:true,p:[SNO.g],i:or,t:'Sonda Hall',d:['Mide el campo donde está su punta, y solo la parte que va a lo largo de la varilla. Puesta en la dirección del eje, como ahora, da '+Bz+'. Arrástrala para llevarla a cada punto.','Mide el campo donde está su punta, y solo la parte que va a lo largo de la varilla. Atravesada, como ahora, da '+Br+'. Arrástrala para llevarla a cada punto.']},
 pu:{a:'son',p:[SNO.B],z:zEsf(0,CMG.y,0,.0072,SNO.g),s:zEsf(0,CMG.y,0,.0110,SNO.g),t:'Punta de la sonda',d:'Es el punto en el que se mide el campo. Dónde está se lee en la rejilla, justo debajo de ella.'},
 pi:{a:'son',p:ayMa(SNO.B,'snt','snp','snn','snl','sna','corcho'),t:'Soporte',d:'Mantiene la punta a la altura del centro de la bobina al moverla por la mesa. Así, con <i>ρ</i> = 0 está siempre en el eje.'},
 rj:{a:'rej',gen:true,p:[CUA],t:'Rejilla',d:'Dice en qué punto se mide: <i>z</i>, a lo largo del eje, y <i>ρ</i>, lo que se aparta de él. Los puntos negros son para el campo en el eje, cada centímetro; los círculos, para ver su forma. Toca uno y la sonda va a él.'},
 /* teslámetro */
 te:{a:'tes',gen:true,p:[TES.g],i:or,t:'Teslámetro',d:['Da el valor del campo que nota la sonda. Con la sonda a lo largo del eje, es '+Bz+'.','Da el valor del campo que nota la sonda. Con la sonda atravesada, es '+Br+'.']},
 lc:t(Z(TE.dis[0]-TE.dis[2]/2-.0020,TE.dis[0]+TE.dis[2]/2+.0020,TE.dis[1]-TE.dis[3]/2-.0020,TE.dis[1]+TE.dis[3]/2+.0020,-.0010,.0030),'Pantalla','Aquí se lee el campo, en militeslas. Su error es una unidad de la última cifra. El signo dice hacia dónde va: positivo, de la punta de la sonda hacia el mango.'),
 ra:{a:'tes',p:['teR'],t:'Alcance',d:'Déjalo en 20 mT, el más pequeño: el campo de la bobina cabe de sobra, y así se ven más cifras.'},
 ce:{a:'tes',p:['teZ'],t:'Cero',d:'Quita lo que marca el teslámetro sin corriente en la bobina, que si no se suma a todas las medidas. Apaga la fuente, gíralo hasta leer 0,00 y vuelve a encenderla. Repítelo al girar la sonda.'},
 co:{a:'tes',p:['teS'],t:'Campo continuo o alterno',d:'Va en continuo: la corriente de la bobina no cambia con el tiempo, y su campo tampoco.'},
 nu:t(zCaja(TE.nu[0]-.0076,TE.nu[0]+.0076,TE.nu[1]-.0062,TE.nu[1]+.0062,-.0008,.0012,TES.g,TES.F),'Cámara de cero','En esta práctica no se usa: el cero se ajusta con la fuente apagada.'),
 sr:t(Z(.0480,.0690,.0135,.0610,-.0008,.0034),'Salida para un registrador',NOU),
 /* cables */
 cP:ayCa(HZ,'P',{t:'Cable a la bobina',d:'Lleva la corriente de la fuente a la bobina.'}),
 cM:ayCa(HZ,'M',{t:'Cable al amperímetro',d:'Lleva al amperímetro, para medirla, la corriente que ha pasado por la bobina.'}),
 cN:ayCa(HZ,'N',{t:'Cable de vuelta',d:'Devuelve la corriente a la fuente y cierra el circuito.'}),
 cS:ayCa(HS,'S',{t:'Cable de la sonda',d:'Une la sonda con el teslámetro, que es quien enseña lo que mide.'})}},
 ayF12('fu',FU,{n:'Fuente',d:'Da la corriente '+I+' de la bobina, la que crea el campo. Se ajusta a 2 A y ya no se toca, porque todas las medidas se hacen con la misma corriente.',mv:'Déjalo al máximo. Así la corriente la fija solo el otro mando, y no baja aunque la bobina se caliente.',ma:'Con él se ajusta la corriente de la bobina, hasta que el amperímetro marque 2 A.',
  lim:'Aquí lo normal es que esté encendida: dice que la corriente la fija el mando de debajo.',bp:'De aquí sale la corriente hacia la bobina.',bn:'Aquí vuelve la corriente, después de pasar por la bobina y el amperímetro.',no:'En esta práctica no se usa: la corriente tiene que ser continua, para que el campo sea siempre el mismo.'}),
 ayPol('amm',AMM,{n:'Amperímetro',d:'Mide la intensidad '+I+' de la bobina, que entra en la fórmula. Tiene que marcar 2 A en todas las medidas.',
  lcd:'Aquí se lee '+I+', en amperios. Su error es una unidad de la última cifra, 0,01 A.',sel:'Está en 10 A⎓: corriente continua y el único alcance en el que caben 2 A.',
  J:{'10A':'Por aquí entra la corriente que viene de la bobina.',COM:'Por aquí sale la corriente hacia la fuente.'},no:'En esta práctica no se usan: el de mA solo aguanta 0,2 A, y el otro es para medir tensiones.'})))}

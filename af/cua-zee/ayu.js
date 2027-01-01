/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Los sitios, en milímetros, en el marco de cada aparato. IMA.F: el del imán, con x de una pieza polar a la otra; IMA.m[i].g: el de cada montante; LAM.F: el de la lámpara, con el origen en la ampolla; las piezas del banco, desde el eje óptico
{const lib=()=>!MOV,EJ=MX(0,ZYA,0,0,Math.PI/2),
 LEN=(o,id,t,d,c)=>({a:'Lentes',g:o.g,L:[[id,aB(-7,7,-120,53,-53,53),t,d,c,{gen:1,de:o.B}]]}),
 ESC=['Escala con nonio','Da la posición de las piezas polares. Con ella se busca el campo en la curva de calibración.','Los milímetros los marca el cero del nonio, y las décimas, la raya del nonio que coincide con una de la escala.'],
 POT='Sirve para saber qué anillo es cuál. A 0° solo se ven los dos de los lados de cada triplete, y a 90°, solo el central.';
AYU=ayuda([
{a:'Imán',g:IMA.F,L:[
 ['ima',aB(-96,129,-56,100,-92,92),'Imán','Da el campo magnético, <i>B</i>, que desdobla la línea del cadmio. La lámpara está entre sus dos piezas polares.','Es un imán permanente. El campo se cambia acercando o separando las piezas polares.',{gen:1,de:()=>[IMA.B,IMA.k.B,...IMA.m.map(q=>q.B)]}],
 ...[1,-1].map(s=>['es'+(s>0?0:1),aB(-3*s,73*s,-1,1.6,23.2*s,35.8*s),...ESC])]},
{a:'Imán',g:mul(IMA.F,zq(0,IZ.ys,0),MX(0,0,0,0,Math.PI/2)),L:[['vol',aC(0,0,38,95,128),'Volante','Acerca o separa las piezas polares, y así cambia el campo. Hacen falta cinco posiciones distintas.','',{k:'vol'}]]},
...IMA.m.map((q,i)=>({a:'Imán',g:q.g,L:[
 ['pz'+i,aB(-27,28,36,99,-31,31),'Pieza polar','Entre las dos piezas polares está la lámpara. Cuanto más juntas están, mayor es el campo.','',{de:q.B}],
 ['no'+i,aB(.4,26.6,0,13,21.6,25),...ESC]]})),
{a:'Lámpara',g:LAM.F,L:[['lam',aB(-104,61,-86,43,-27,27),'Lámpara de cadmio','Da la luz que se estudia, la línea roja del cadmio. Está dentro del campo magnético, que la desdobla en tres.','En el campo, los átomos de cadmio emiten esa línea con tres energías muy próximas. Eso es el efecto Zeeman.',{gen:1,de:LAM.B}]]},
LEN(LE1,'le1','Lente de 50 mm','Recoge la luz de la lámpara. Junto con la lente de entrada del interferómetro, la convierte en un haz casi paralelo.',''),
{a:'Interferómetro',g:FAB.g,L:[
 ['fab',aB(-37,92,-120,36,-36,36),'Interferómetro de Fabry-Perot','Convierte las diferencias de energía de la luz, que son muy pequeñas, en algo que se puede medir, el radio de los anillos.','Dentro, la luz se refleja muchas veces entre las dos caras espejadas de una lámina de cuarzo. Solo sale en los ángulos en los que todas las ondas llegan en fase.',{gen:1,de:FAB.B}],
 ['fil',aB(3.5,8.6,13,34,12,33),'Filtro rojo','Deja pasar la línea roja del cadmio, de 643,8 nm, y quita las demás.','',{con:1}],
 ['eta',aB(-36,-26,-17,17,-17,17),'Lámina de cuarzo','Es la pieza que forma los anillos. Su espesor, <i>t</i>, y su índice de refracción, <i>μ</i>, están en la fórmula de Δ<i>ν</i>.','',{con:1}]]},
LEN(LE2,'le2','Lente de 300 mm','Forma la imagen de los anillos. Cada anillo es la luz que sale del interferómetro con un mismo ángulo.',''),
{a:'Polarizador',g:POB.g,L:[
 ['pol',aB(-14,16,-120,102,-76,76),'Polarizador',POT,'La luz del anillo central está polarizada en la dirección del campo. La de los otros dos, en la perpendicular.',{gen:1,de:()=>[POB.B,POB.K],k:'pol',si:()=>lib()&&!!S.pol,v:()=>Math.round(S.ang)+'°'}],
 ['pom',aB(-14,16,-120,102,-76,76),'Polarizador',POT,'Para ponerlo en el banco, púlsalo o usa «Poner polarizador».',{gen:1,de:()=>[POB.B,POB.K],k:'pom',si:()=>lib()&&!S.pol}]]},
LEN(LE3,'le3','Lente de 50 mm','Hace de lupa. A través de ella, la cámara ve los anillos que forma la lente de 300 mm.',''),
{a:'Cámara',g:CAZ.g,L:[['cam',aB(-54,38,-120,34,-34,34),'Cámara','Toma la imagen de los anillos y la envía al ordenador, para medir en ella los radios.','',{gen:1,de:CAZ.B}]]},
{a:'Fuente',g:PSU.g,m:zfM,L:[['fue',aB(-120,120,-14,190,-262,60),'Fuente de la lámpara','Alimenta la lámpara de cadmio. No hay nada que ajustar en ella.','',{gen:1,de:PSU.B}],
 ['zfS',aB(ZF.S[0]-10,ZF.S[0]+10,ZF.S[1]-21,ZF.S[1]+21,CUZ*1000-1,46),...ayTN('Salida para la lámpara','Lamp output','Aquí se enchufa el cable de la lámpara. Le da la tensión que necesita para encenderse y, después, limita su corriente.','The lamp cable is plugged in here. It gives the lamp the voltage it needs to light up and then limits its current.')],
 ['zfL',aC(0,124.4,6,CUZ*1000-2,6),...ayGN('f.led')],ayRED('zf',RIG,ZF.D)]},
{a:'Ordenador',g:ORD.p,L:[['ord',aB(-68,68,-1,46,-132,30),'Ordenador','Recibe la imagen de la cámara. Su programa dibuja el círculo con el que se miden los radios.','',{gen:1,de:ORD.C}],
 ['orb',aC(40,MPC.Y*1000+(MPC.H*1000-3)/2,8,-3,5),...ayTN('Botón del ordenador','Computer button','Enciende y apaga el ordenador. Al empezar ya está encendido.','Switches the computer on and off. It is already on at the start.')]]},
{a:'Monitor',g:ORD.g,L:[
 ['mon',aB(-275,275,-1,492,-150,24),'Monitor','Enseña en directo lo que ve la cámara. Con «Medir anillos» se abre en grande, para medir los radios.','',{gen:1,de:ORD.B,k:'mon'}],
 ['mob',aB(MOP.w*500-28,MOP.w*500-4,-MOP.h*500-11,-MOP.h*500-5,-6,5),...ayTN('Botón del monitor','Monitor button','Enciende y apaga el monitor. Al empezar ya está encendido, y el piloto de al lado lo dice.','Switches the monitor on and off. It is already on at the start, as the light next to it shows.'),{m:ORD.m,n:12}],
 ['ani',aB((PAI.x-PAI.w/2)*1000,(PAI.x+PAI.w/2)*1000,PAI.y*1000-PAI.w*500*RING.FH/RING.FW,PAI.y*1000+PAI.w*500*RING.FH/RING.FW,-4,3),'Anillos','Con campo, cada anillo sale desdoblado en tres. En estos tripletes se miden los radios, <i>r</i><sub>p,a</sub>, el del central, y <i>r</i><sub>p,b</sub>, el de un vecino.','Cuanto mayor es el campo, más se separan los tres.',{m:ORD.m,con:1,si:()=>!!ve()}]]},
{a:'Banco óptico',g:BAN,L:[
 ['ban',aB(-501,501,-1,150,-118,118),'Banco óptico','Mantiene alineadas la lámpara, las lentes, el interferómetro y la cámara.','En esta práctica todo está ya en su sitio, y solo se mueven las piezas polares y el polarizador.',{gen:1,de:BAB}],
 ['reg',aB(-500,500,69.5,72.4,25,38),...ayTN('Regla del banco','Bench scale','Da la posición de cada pieza a lo largo del banco.','Gives the position of each part along the bench.',0),{n:150}]]},
{a:'Campo y luz',g:MX(XIM,ZYA,0),L:[['lin',Object.assign(aB(-14,14,-14,14,-25,25),{con:1}),'Campo magnético','Va de una pieza polar a la otra, con la lámpara en medio. Las líneas se marcan más cuanto mayor es.','La luz que llega a la cámara sale perpendicular a él. Por eso se ven los tres anillos de cada triplete.',{vol:1,tras:1,n:24,si:()=>!!AUGON}]]},
{a:'Campo y luz',g:EJ,L:[
 ['lu1',Object.assign(aC(0,0,12,184,366),{con:1}),'Luz de la lámpara','Lleva todas las líneas del cadmio. De ellas, el filtro del interferómetro deja pasar solo la roja.','',{vol:1,n:30,si:()=>!!AUGON}],
 ['lu2',Object.assign(aC(0,0,14,-372,50),{con:1}),'Luz roja','Es solo la línea roja del cadmio, la que se estudia. Sale del interferómetro en los ángulos que dan los anillos.','',{vol:1,n:32,si:()=>!!AUGON}],
 ['img',Object.assign(aC(0,0,14.6,-383,-375),{con:1}),'Imagen de los anillos','La forma aquí la lente de 300 mm, y la cámara la mira a través de la última lente.','En el laboratorio no se ve en el aire. Aquí se dibuja para saber dónde está.',{vol:1,n:20,si:()=>!!AUGON}]]}
],{pan:{'Posición de las piezas polares':'vol','Ángulo del polarizador':()=>S.pol?'pol':'pom','Medir anillos':'ani','Poner polarizador':'pom','Quitar polarizador':'pol'}})}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
["Imán","Imán","Acerca o separa las dos piezas polares del imán. Cuanto más juntas están, mayor es el campo <i>B</i> que atraviesa la lámpara y más se separan los tres anillos de cada triplete. Se mide con cinco campos distintos.","Magnet","It moves the two pole pieces of the magnet closer or farther apart. The closer they are, the stronger the field <i>B</i> through the lamp and the farther apart the three rings of each triplet. Five different fields are used.",{ref:"pz0"}],
["Polarizador","Ángulo del polarizador","Gira el polarizador que hay delante de la cámara. A 0° deja pasar solo la luz de los anillos de los lados de cada triplete, <i>σ</i>, y a 90°, solo la del central, <i>π</i>. Sirve para saber qué anillo es cada uno.","Angle of the polariser","It turns the polariser in front of the camera. At 0° it lets through only the light of the outer rings of each triplet, <i>σ</i>, and at 90°, only that of the central one, <i>π</i>. It is used to know which ring is which.",{ref:"pom"}],
[["Medir anillos", "Ver el montaje"],"Medir anillos","Abre en grande la imagen de la cámara, con una cruz y un círculo que se arrastran. La cruz se pone en el centro de los anillos, y el círculo se lleva a cada anillo para leer su radio.","Measure rings","It opens the image of the camera in large, with a cross and a circle that can be dragged. The cross goes to the centre of the rings, and the circle is taken to each ring to read its radius.",{ref:"cam"}],
[["Poner polarizador", "Quitar polarizador"],"Poner polarizador","Coloca un polarizador delante de la cámara para reconocer los anillos. Según su ángulo, deja pasar solo la luz de los anillos de los lados de cada triplete o solo la del central.","Insert polariser","It puts a polariser in front of the camera to identify the rings. Depending on its angle, it lets through only the light of the outer rings of each triplet or only that of the central one.",{ref:"pom"}]]);

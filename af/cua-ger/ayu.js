/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Datos del módulo, de la placa y de la fuente: hojas del fabricante. Los sitios, en milímetros: en la fuente, desde el centro del borde de abajo de su frente; en el módulo y en la placa, desde el centro del módulo
{const FR=FX(0,0),MLX=[-48,[31.5,23.2,15.1]],mA=()=>String(Math.round(D.I*1e3)).replace('-0','0').replace('-','−')+' mA',gr=()=>Math.round(S.Tb+LAB.dT)+' °C',
 bm=['Borne de la muestra','Está unido a un extremo del cristal. Entre este borne y el del otro lado se mide la tensión <i>V</i> de la muestra.','¿Por qué no se mide tocando el cristal? Es muy frágil. Las pistas de cobre traen la tensión hasta aquí sin cambiarla.'];
AYU=ayuda([
{a:'Placa con la muestra',g:MOD,L:[
 ['pla',aB(-35,35,-71,21,-3.5,3.5),'Placa con la muestra','Lleva el cristal de germanio y, justo detrás, el calentador que lo sube hasta 170 °C.','Se enchufa en el módulo, así que se puede cambiar por otra de germanio con impurezas, de tipo n o de tipo p.',{de:PLA}],
 ['ge',aB(-10.2,10.2,-32,-21,.5,4.5),'Cristal de germanio','Es la muestra, de germanio sin dopar. Se mide cómo crece su conductividad al calentarla, y de ahí sale <i>E</i><sub>g</sub>. La corriente la recorre a lo largo, 20 mm, y su sección es de 10 mm × 1 mm.','¿Por qué conduce mejor en caliente, al revés que un metal? La agitación térmica pasa más electrones a la banda de conducción, y hay más portadores.',{n:14}],
 ['eh',aB(-10.2,10.2,-32,-21,.5,6),'Electrones y huecos','Son los portadores de la corriente: los puntos claros, electrones; los aros naranjas, huecos. Van en sentidos contrarios, y al calentar la placa aparecen más.','¿Qué es un hueco? El sitio que deja un electrón en la banda de valencia. Otro electrón vecino lo ocupa, y así el hueco se mueve como si fuera una carga positiva.',{n:13,si:()=>AUGON}],
 ['est',{f:(x,y,z)=>Math.abs(x)>8&&Math.abs(x)<15&&y>-32.5&&y<-20.5&&z>.5,o:()=>[-1,1].flatMap(a=>[-1,1].flatMap(b=>[8.1,14.8].map(x=>V3(a*x/1000,PLA.GY+b*.0053,.0028)))),n:9},'Contactos de estaño','Unen los extremos del cristal con las pistas por las que entra y sale la corriente.','Su resistencia se suma a la del germanio. Solo se nota en caliente, cuando el germanio conduce muy bien.'],
 ['son',aB(-9,-3.5,-22,-13,.5,4),'Sonda de temperatura','Mide la temperatura <i>T</i> de la muestra, la que enseña la pantalla del módulo.','Es una resistencia de platino, cuyo valor aumenta con la temperatura.',{n:4}],
 ['cal',aB(-26,26,-42,-10,-4,-1.2),'Calentador','Sube la temperatura de la muestra, desde la del laboratorio hasta 170 °C.','Es una pista de cobre en zigzag, justo detrás del cristal, que se calienta al pasar la corriente.',{n:36}]]},
{a:'Módulo de medida',g:MOD,m:MX(0,0,MD/2),L:[
 ['mod',aB(-82,82,-54,54,-90,45),'Módulo de medida','Hace pasar la corriente <i>I</i> por la muestra, la calienta y mide su temperatura.','El hueco de abajo es para meter la placa entre los polos de un imán, en la práctica del efecto Hall.',{gen:1,de:()=>[MOB,KNI.B,KNU.B]}],
 ['mdd',aB(-77.5,-51,12,26.5,-2,3),'Pantalla del módulo','Aquí se leen dos de los datos de la tabla: la corriente <i>I</i>, en mA, y la temperatura <i>T</i>, en °C.','No tiene decimales: el error de cada una es de una unidad, 1 mA y 1 °C.',{v:()=>S.on?S.t?gr():mA():'apagada'}],
 ['kip',aC(-58,-9.5,14,-1,20),'Mando de la corriente, <i>I</i><sub>p</sub>','Fija la corriente que atraviesa la muestra. Se pone en 5 mA y se comprueba en cada medida.','¿Por qué siempre la misma? Así, si la tensión cambia, es porque ha cambiado la conductividad del germanio.',{k:'kip',de:()=>KNI.B,v:mA}],
 ['kuc',aC(58,-9.5,14,-1,20),'Compensación, <i>U</i><sub>H</sub> comp.',ayNO,'Es para la del efecto Hall.',{k:'kuc',de:()=>KNU.B}],
 ['pdb',aC(58,19.5,7,-6,12),'Pulsador de la pantalla','Cambia lo que enseña la pantalla: la corriente, para ajustarla a 5 mA, o la temperatura, para medir. Hace lo mismo que «Ver mA» y «Ver °C».','',{k:'pdb'}],
 ['muh',aB(-18,18,33,47,-1,9),'Bornes <i>U</i><sub>H</sub>',ayNO,'Dan la tensión de Hall, que aparece al acercar un imán.'],
 ['mu1',aB(-54,-36,-38,-20,-1,62),...bm],['mu2',aB(36,54,-38,-20,-1,62),...bm],
 ['phb',aC(50.5,6.5,9,-MD*1000-12,-MD*1000+1),'Pulsador de la calefacción','Empieza a calentar la placa, como «Calentar la placa». Desde ese momento se anota <i>V</i> cada 10 °C.','¿Por qué se corta solo a 170 °C? Un poco más arriba se fundiría el estaño que sujeta el cristal.',{k:'phb'}],
 ['mle',{f:(x,y,z)=>z>-3&&z<5&&Math.abs(x-MLX[0])<4&&MLX[1].some(v=>Math.abs(y-v)<4),o:()=>MLX[1].flatMap(v=>[0,1,2,3,4,5,6,7].map(i=>V3((MLX[0]+2.6*Math.cos(i*Math.PI/4))/1000,(v+2.6*Math.sin(i*Math.PI/4))/1000,.0010))),n:9},...ayTN('Pilotos del módulo','Module lights','El rojo se enciende mientras se calienta la placa. Los otros dos dicen qué enseña la pantalla: la corriente, en mA, o la temperatura, en °C.','The red one is lit while the board is being heated. The other two tell what the display shows: the current, in mA, or the temperature, in °C.')],
 ['mda',aB(40,74,-33,-18,-MD*1000-8,-MD*1000+1),'Toma de datos',ayNO,'Es para registrar las medidas con un ordenador. Aquí se leen a mano.']]},
{a:'Fuente de alimentación',g:FUE,m:FR,L:[
 ['fue',aB(-120,120,-12,185,-250,25),'Fuente de alimentación','Alimenta el módulo con 12 V de alterna. De ellos salen la corriente de la muestra y la del calentador.','',{gen:1,de:()=>[FUB,FMD[0].B,FMD[1].B]}],
 ['f12',aB(-59,-42,15,52,-1,62),'Salida de 12 V','Aquí se conecta el módulo de medida.',''],
 ['f6',aB(-84.5,-67,15,52,-1,6),...ayTN('Salida de 6 V','6 V output','Da una tensión alterna fija, de 6 V.','Gives a fixed alternating voltage of 6 V.',0)],
 ['fcc',aB(37,54.5,15,52,-1,6),...ayGN('f.dc',0)],
 ['kfv',aC(15,90,17,-1,20),'Mando de la tensión',ayNO,'Regula la salida de continua, de 0 a 12 V, que está libre.',{k:'kfv',de:()=>FMD[0].B}],
 ['kfa',aC(75.7,90.3,17,-1,20),'Límite de corriente',ayNO,'Es el límite de la salida de continua, que está libre.',{k:'kfa',de:()=>FMD[1].B}],
 ['fdy',aC(-63.4,89,10,-1,14),...ayFus('0.3')],['fle',aC(-63.4,114.5,3.6,-3,6),...ayGN('f.led')],['fli',aC(75.6,115,3.6,-3,6),...ayGN('f.lim')],ayRED('f',RIG,FD)]},
ayPol(POL,'pol',{md:()=>S.md,tag:'pol',d:'Mide la tensión <i>V</i> entre los extremos del cristal. Como la corriente no cambia, <i>V</i> baja al crecer la conductividad.',c:'Con <i>V</i> y con <i>I</i> se calcula la conductividad a cada temperatura.',
 s:['Se empieza en 20 V de continua. Al calentar, la tensión baja mucho: hay que pasar a 2 V, y después a 200 mV, para no perder cifras.',ayUNO]})
],{pan:{'Corriente en la muestra':'kip','Selector del polímetro':'polS','Ver mA':'mdd','Ver °C':'mdd','Calentar la placa':'cal','Dejar de calentar':'cal'}})}

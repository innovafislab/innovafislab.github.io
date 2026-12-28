/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Los sitios, en milímetros. BAN: el banco, con x a lo largo; TER y LAM: la termopila y la bombilla, cada una en su jinete, con el eje de la luz a la altura YAX. CIR(): 0, la parte 1; 1, la parte 2
{const y0=YAX*1000,aX=(x,y=YAX)=>MX(x/1000,y,0,0,Math.PI/2),yb=YBU*1000,p1=()=>CIR()===0,
 T={V1:['Cables del voltímetro','Salen de la caja de conexiones, junto a los hilos de la bombilla.','¿Por qué desde ahí? Así se mide solo la tensión de la bombilla, sin la de la resistencia ni la del amperímetro.']};T.V2=T.V1;
AYU=ayuda([
{a:'Bombilla',g:LAM,L:[
 ['lam',aB(-27,27,112,285,-27,27),'Bombilla','Su filamento es el cuerpo que radia. En la parte 1 se mide su resistencia en frío, y en la parte 2, lo que radia a cada temperatura.','Es de 6 V y 5 A. Subiendo la tensión, el filamento llega a más de 1000 °C.',{gen:1,de:()=>[LAB_,LAM.userData.vi]}],
 ['fil',Object.assign(aE(0,y0,0,7.5),{con:1}),'Filamento','Es el hilo de wolframio que radia. Su temperatura <i>T</i> se saca de su resistencia, que crece con ella: por eso se miden <i>V</i> e <i>I</i>.','La corriente lo calienta, y esa energía sale sobre todo como radiación.',{vol:1,n:9}],
 ['vid',Object.assign(aE(0,yb,0,RBU*1000+.5),{con:1}),'Vidrio de la bombilla','Dentro no hay aire: con él, el filamento se quemaría.','¿No tapa la radiación? Solo una parte: deja pasar la luz y el infrarrojo de onda más corta.',{vol:1}]]},
{a:'Termopila',g:TER,L:[
 ['ter',aB(-50,168,112,288,-27,27),'Termopila','Mide la radiación de la bombilla: da una tensión <i>V</i><sub>term</sub>, de unos pocos milivoltios, proporcional a la energía que recibe.','¿Cómo lo hace? Lleva muchas uniones de dos metales. La radiación calienta la mitad, y entre las calientes y las frías aparece una tensión: es el efecto Seebeck.',{gen:1,de:TEB}],
 ['tno',aB(-6,166,y0-22,y0+22,-22,22),'Tubo negro','Hace que a la termopila solo le llegue lo que viene de frente, que es la radiación de la bombilla.','Sin él también mediría lo que radian las paredes, los aparatos y quien está midiendo.'],
 ['tcu',aB(-48,-6,y0-23,y0+23,-23,23),'Cuerpo de la termopila','Mantiene las uniones frías a la temperatura del laboratorio, que es la referencia de la medida.','<i>R</i><sub>i</sub> ≈ 10 Ω es su resistencia interna. La del amplificador es mil veces mayor, y por eso recibe casi toda la tensión.']]},
{a:'Termopila',g:TER,m:aX(0),L:[['tco',aC(0,0,17.4,2,31),'Cono y uniones','El cono lleva la radiación al fondo, donde están las uniones que se calientan.','Son negras para absorber casi toda la radiación que les llega.',{n:14}]]},
{a:'Radiación',g:BAN,m:aX(XT*1000),L:[['haz',Object.assign(aC(0,0,13,24,(XL-XT)*1000-18),{con:1}),'Radiación que llega','De todo lo que radia el filamento, solo esta parte entra por el tubo y calienta las uniones.','Es siempre la misma parte, porque la distancia no cambia. Por eso <i>V</i><sub>term</sub> es proporcional a lo que radia la bombilla.',{vol:1,tras:1,n:18,si:()=>AUGON&&prad(D.T)>.02}]]},
{a:'Banco óptico',g:BAN,L:[
 ['ban',aB(-305,305,-1,112,-62,62),'Banco óptico','Mantiene la bombilla y la termopila enfrentadas y a la misma distancia en todas las medidas.','Si cambiara la distancia, cambiaría la parte de la radiación que recibe la termopila, y las medidas no se podrían comparar.',{gen:1,de:BAB}]]},
{a:'Caja de conexiones',g:CAJ,L:[
 ['caj',aB(-47,47,-1,36,-64,64),'Caja de conexiones','Une entre sí los cables del circuito de la bombilla. Los bornes que toca una misma raya negra están conectados por dentro.','Permite quitar y poner la resistencia de 100 Ω al pasar de una parte a otra.',{gen:1,de:CJB}],
 ['res',aB(-21,21,31,64,CJS.MLb[1]-14,CJS.MLb[1]+14),'Resistencia de 100 Ω','Solo se usa en la parte 1. En serie con la bombilla, hace que pase muy poca corriente, para que el filamento no se caliente.','Así se mide su resistencia a la temperatura del laboratorio, que hace falta para calcular después las demás temperaturas.',{si:p1}]]},
{a:'Fuente',g:FUE.g,m:trX(0,0),L:[
 ['fue',aB(-120,120,-14,186,-250,30),'Fuente de alimentación','Da la corriente de la bombilla: en la parte 1, continua, y en la parte 2, alterna.','',{gen:1,de:()=>[FUE.B,FUE.k.B]}],
 ['kf',aC(TMA[0],TMA[1],45,-1,28),'Mando de la tensión','Cambia la tensión de la bombilla, y con ella, la temperatura del filamento. La escala de fuera es la de alterna, y la de dentro, la de continua.','Después de moverlo hay que esperar unos segundos, porque la termopila tarda en llegar a su valor.',{k:'kf',de:()=>FUE.k.B}],
 ['fcc',aB(-88,-70,14,52,-1,62),'Salida de continua','Se usa en la parte 1, con la resistencia de 100 Ω.',''],
 ['fca',aB(-62.5,-44.5,14,52,-1,62),'Salida de alterna','Se usa en la parte 2, para dar a la bombilla varios amperios.','¿Da igual que sea alterna? Para calentar, sí: los polímetros dan el valor eficaz, el de la continua que calentaría lo mismo.'],
 ['ffi',aB(39,83,14,52,-1,6),'Salidas fijas',ayNO,'Dan siempre 6 V y 12 V, y aquí la tensión tiene que poder cambiarse.'],
 ['fpe',aC(TSK.pe[0],TSK.pe[1],8.5,-1,6),...ayGN('f.ti',0)],['fle',aC(-65,99.8,4.4,-3,6),...ayGN('f.led')],ayRED('f',RIG,TR.D),
 ['fbt',aC(TBR[0],TBR[1],11,-4,18),'Fusible automático','Corta la corriente de la bombilla si pasa de 6 A durante un rato. Después se aprieta para conectarla otra vez.','No es el botón de encendido: el interruptor está detrás, junto al cable de la red. El «6» que lleva escrito es su corriente, en amperios.',{k:'fbt',de:()=>FUE.btn.B}],
 ['fbf',{f:(x,y,z)=>z>-4&&z<18&&Math.abs(y-72.8)<10&&TBF.some(q=>Math.abs(x-q[0])<10),o:()=>TBF.flatMap(q=>[0,1,2,3,4,5,6,7].map(i=>V3((q[0]+8*Math.cos(i*Math.PI/4))/1000,(q[1]+8*Math.sin(i*Math.PI/4))/1000,.006))),n:14},'Fusibles automáticos',ayNO,'Son los de las dos salidas fijas, que están libres.',{k:['fi0','fi1']}]]},
ayAmp(AMP,'am',{k:{mode:'kmo',zero:'kze',gain:'kga',tau:'kta'},mo:()=>S.mo,ga:()=>S.ga,ta:()=>S.ta,
 d:'Multiplica por mil la tensión de la termopila, que es de unos pocos milivoltios, para poder leerla en el polímetro «Salida».',c:'Por eso lo que marca ese polímetro se divide después entre 10³.',
 mc:['Se deja en «Baja deriva». Es el modo para tensiones muy pequeñas de aparatos con poca resistencia, como la termopila: el cero se mueve menos.',''],
 ze:['Con él se pone a 0 la salida, con la bombilla apagada y fría.','El cero se mueve poco a poco al cambiar la temperatura del aparato. Es la deriva.'],
 gc:['Se deja en 10³, como pide la ficha. Así 1 mV de la termopila se lee como 1 V.',''],
 tc:['Se deja en 1 s, como pide la ficha. Es un filtro que quita los temblores rápidos de la lectura.','Con una más larga la lectura tiembla menos, pero tarda más en llegar a su valor.'],
 in:['Entrada','Recibe la tensión de la termopila.',''],
 gn:['Masa','Es el cero de tensión del amplificador. Aquí va el otro borne de la termopila.','Si se cambian los dos cables, la salida es la misma con el signo contrario.'],
 op:['Salida','Da la tensión de la termopila ya multiplicada. Va al polímetro «Salida».','Llega hasta 10 V. Si se queda parada ahí, la amplificación es demasiado grande.']}),
ayPol(M1,'ma',{a:'Polímetro «Salida»',t:'Polímetro «Salida»',md:()=>DIA(0),tag:'p0',d:'Mide la salida del amplificador, que es la tensión de la termopila, <i>V</i><sub>term</sub>, multiplicada por mil: la medida de lo que radia el filamento.',c:'Tarda unos segundos en llegar a su valor, porque las uniones de la termopila se calientan poco a poco.',
 s:['Se usa en tensión continua, en el menor alcance en el que quepa la lectura.',ayUNO]}),
ayPol(M2,'mb',{fn:['DCA','ACA'],a:'Polímetro «Corriente I»',t:'Polímetro «Corriente I»',md:()=>DIA(1),tag:'p1',d:'Mide la corriente <i>I</i> del filamento. Está en serie con él: toda la corriente pasa por el polímetro.',c:'Con <i>V</i> e <i>I</i> se calcula la resistencia del filamento.',
 s:['En la parte 1 se usa en 200 mA de continua, y en la parte 2, en 10 A de alterna.','El alcance tiene que corresponder al borne en el que está el cable.'],
 A:['Bornes de corriente','Por aquí entra la corriente: en la parte 1, por el de mA, y en la parte 2, por el de 10 A.','En la parte 2 pasan varios amperios, y el fusible del borne de mA se fundiría.']}),
ayPol(M3,'mc',{fn:['DCV','ACV'],a:'Polímetro «Tensión V»',t:'Polímetro «Tensión V»',md:()=>DIA(2),tag:'p2',d:'Mide la tensión <i>V</i> de la bombilla.',c:'Dividida entre la corriente da la resistencia del filamento, y con ella, su temperatura.',
 s:['En la parte 1 se usa en 200 mV de continua, y en la parte 2, en 20 V de alterna.',ayUNO]}),
...['S','T'].map(k=>ayCab(CBS[k].c,Object.keys(T).map(n=>['c'+n+k,CBC[k][0][n],...T[n]])))
],{pan:{'Mando de la fuente':'kf','Salida':'ma','I ':'mb','V ':'mc'}})}

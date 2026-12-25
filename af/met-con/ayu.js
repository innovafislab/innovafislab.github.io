/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de met_aire.js
/* ----- el conducto ----- */
{const z=(...b)=>ayZ(...b,TUN.G),t=[TUN.B],W=TU.W*500,D=TU.D*500,Y0=TU.y0*1000,Y1=TU.y1*1000,yp=TU.yp*1000,q=TU.L*500,zp=TU.zp*1000,[a1,a2]=[TU.t1[0]*1000,TU.an[0]*1000];
 ayApa('con','Conducto',[TUN.G],'Un tubo vertical, abierto por abajo y por arriba. Obliga al aire a pasar junto a la placa y la protege de las corrientes de la sala: una puerta que se abre ya cambiaría la medida.');
 ayPar('boc','con','Boca de entrada','El borde curvo guía el aire. Con un canto vivo se formarían remolinos y no llegaría igual a toda la placa.',{p:t,z:z(-W-22,W+22,Y0-16,Y0+.4,-D-22,D+22)});
 ayPar('mar','con','Frente','Una ventana de metacrilato apretada por un marco de aluminio. Cierra el conducto sin tapar lo que hay dentro.',{p:t,mat:MT.mar});
 ayPar('pla','con','Placa','Es de aluminio, que conduce muy bien el calor: está casi igual de caliente en toda su superficie, y por eso basta con medir su temperatura en un punto.',{p:t,z:z(-q-.2,q+.2,yp-q-.2,yp+q+.2,zp-3.2,zp+2.5)});
 ayPar('jun','con','Junta de goma','Separa la placa de la chapa. Así el calor no se escapa por el conducto y pasa casi todo al aire.',{p:t,mat:MT.jun,z:z(-q-13,q+13,yp-q-13,yp+q+13,zp-5,zp+1),n:1});
 ayPar('caj','con','Caja del calefactor','Dentro, pegada a la placa, hay una resistencia: un hilo que se calienta cuando pasa la corriente, como en una tostadora. Detrás lleva aislante, para que el calor salga hacia delante.',{p:t,z:z(-81,81,yp-81,yp+81,-165,zp-7)});
 ayPar('t2','con','Termopar de la placa','Mide <i>T</i><sub>2</sub>. Son dos hilos de metales distintos, soldados en la punta, que toca la placa por detrás. Al calentar la unión aparece una tensión, unos 41 µV por grado.',{p:t,z:z(-112,-70,yp+26,yp+58,-100,-50),n:1});
 ayPar('bca','con','Bornes del calefactor','Por el rojo entra la corriente y por el negro vuelve. Son 24 V, una tensión que no da calambre.',{p:t,z:z(-125,-70,yp-42,yp+14,-100,-50),n:1});
 ayPar('t1','con','Termopar del aire','Mide <i>T</i><sub>1</sub>, la temperatura del aire antes de llegar a la placa. La punta queda en medio del conducto, lejos de las paredes.',{p:t,z:z(-12,150,a1-12,a1+12,0,20),n:1});
 ayPar('an_','con','Anemómetro','Mide <i>v</i>, la velocidad del aire. No lleva hélice: en la punta tiene un hilo caliente, y el aire que pasa lo enfría. De cuánto lo enfría saca el aparato la velocidad.',{p:t,z:z(-14,230,a2-15,a2+15,-6,26),n:.6});
 ayPar('an_p','con','Hilo caliente','Es más fino que un cabello, y el aparato lo mantiene siempre igual de caliente. La corriente que necesita para eso le dice cuánto lo enfría el aire: mide con la misma convección que se estudia aquí.',{p:t,z:z(-9,9,a2-6,a2+6,3,17),n:1});
 ayPar('vnt','con','Ventilador','Está arriba y aspira. Si soplara desde abajo, el aire llegaría revuelto por las aspas.',{p:[TUN.G],z:z(-84,84,Y1+5.4,Y1+90,-64,64)});
 ayPar('rej','con','Rejilla','Deja salir el aire y no deja meter los dedos.',{p:t,mat:M.nik,z:z(-72,72,Y1+60,Y1+90,-72,72),n:1});
 ayPar('per','con','Perfiles y base','Sujetan el conducto lejos de la mesa: por debajo tiene que entrar el aire sin estorbos.',{p:t,z:[z(-122,122,0,33,-133,107),z(-101,-78.5,30,Y1+46,-39,-15),z(78.5,101,30,Y1+46,-39,-15)]});
 ayPar('cap','con','Aire caliente','En naranja y rojo, el que se ha calentado al rozar la placa. Al calentarse se dilata, pesa menos que el de alrededor y sube. Las nubes de las tardes de verano se forman así.',{sol:true,z:z(-W+2,W-2,yp+q+5,Y1-22,zp+1,D-4),si:()=>AUGON});
 ayPar('fri','con','Aire de la sala','En azul: aún no ha llegado a la placa y está a la temperatura de la sala. Las rayas son más largas cuanto más deprisa va.',{sol:true,n:-.6,z:z(-W+2,W-2,Y0+20,yp-q-5,zp+1,D-4),si:()=>AUGON})}
/* ----- la unidad de control ----- */
{const z=(...b)=>ayZ(...b,CON.g,CON.F),b=[CON.B],c=(p,r,h)=>z(p[0]-r,p[0]+r,p[1]-r,p[1]+r,-1,h);
 ayApa('uni','Unidad de control',[CON.g],'Alimenta el calefactor y el ventilador, y lee las sondas. Todo lo que se mide se ve en su pantalla.');
 ayPar('lcd','uni','Pantalla','La temperatura del aire que entra y la de la placa, la potencia que recibe el calefactor y la velocidad del aire. Abajo, el tiempo, para saber cuánto se lleva esperando.',{p:b,z:z(CO.lcd[0]-98.6,CO.lcd[0]+98.6,CO.lcd[1]-51.6,CO.lcd[1]+51.6,-2,5)});
 ayPar('mp','uni','Mando del calefactor','Elige la potencia, hasta 20 W. Es poca: una tostadora gasta cuarenta veces más. La placa tarda en notarlo, porque antes tiene que calentarse ella.',{p:'mp'});
 ayPar('inte','uni','Interruptor del calefactor','Corta o da la corriente al calefactor sin mover el mando.',{p:'inte',v:aySN(()=>S.he)});
 ayPar('pil','uni','Piloto del calefactor','Luce mientras el calefactor recibe corriente. Si la placa llega a 95 °C, un termostato la corta y el piloto se apaga hasta que baja de 80 °C.',{p:[CON.g],z:z(CO.I[0]-5,CO.I[0]+5,56.6,66.6,-1,6)});
 ayPar('mv','uni','Mando del ventilador','Regula el aire, desde nada hasta unos 4 m/s, que son 15 km/h: una brisa que mueve las hojas de los árboles.',{p:'mv'});
 ayPar('tie','uni','Tiempo a cero','Pone a cero el tiempo de la pantalla. Si se pulsa al cambiar la potencia, dice cuánto lleva la placa calentándose.',{p:'tie'});
 ayPar('red','uni','Interruptor de la red','Enciende y apaga la unidad entera: el calefactor, el ventilador y la pantalla.',{p:'red',v:aySN(()=>S.on)});
 ayPar('tcs','uni','Conectores de los termopares','Sus patillas son de los mismos metales que los hilos. Con otros, en la clavija aparecería otra tensión y la temperatura saldría mal.',{p:b,z:[c(CO.t1,12,46),c(CO.t2,12,46)]});
 ayPar('cna','uni','Conector del anemómetro','Por este cable va la corriente que calienta el hilo del anemómetro y vuelve la señal con la velocidad.',{p:b,z:c(CO.an,11,40)});
 ayPar('sca','uni','Salida del calefactor','Da al calefactor hasta 24 V de corriente continua. El rojo es el borne positivo y el negro, el negativo.',{p:b,z:[c(CO.r,11,50),c(CO.k,11,50)]});
 ayPar('enc','uni','Enchufe y fusible','Por aquí entran los 230 V de la red. El fusible es un hilo muy fino: si pasa demasiada corriente, se funde y la corta antes de que se queme nada.',{p:b,z:z(43,81,46,120,-250,-198)});
 ayPar('sve','uni','Salida del ventilador','De aquí sale la corriente del ventilador, que va directamente a la red, a 230 V.',{p:b,z:z(80,116,34,66,-250,-CO.D*1000+.4),n:1})}
/* ----- los cables ----- */
AYA.cbl={n:'Cables'};
{const m=(H,n)=>()=>H.c[n].getPoint(.5).toArray();
 ayPar('ct1','cbl','Cable de <i>T</i><sub>1</sub>','Lleva los dos hilos del termopar del aire hasta la unidad de control, sin empalmes de otro metal.',{p:[HTC.B],tr:m(HTC,'t1')});
 ayPar('ct2','cbl','Cable de <i>T</i><sub>2</sub>','Lleva los dos hilos del termopar de la placa hasta la unidad de control, sin empalmes de otro metal.',{p:[HTC.B],tr:m(HTC,'t2')});
 ayPar('cca','cbl','Cables del calefactor','La corriente va por el rojo hasta la resistencia y vuelve por el negro. Toda la energía que llevan acaba en la placa, en forma de calor.',{p:[HCA.B]});
 ayPar('can','cbl','Cable del anemómetro','Une el anemómetro con la unidad de control.',{p:[HAN.B]});
 ayPar('cve','cbl','Cable del ventilador','Lleva la corriente al ventilador, que está encima del conducto.',{p:[HFA.B]});
 ayPar('cre','cbl','Cable de la red','Trae la corriente del enchufe, a 230 V.',{p:[HRE.B],z:zCaja(-3,3,-.0015,1,-3,3,SC)})}
ayuda({AP:AYA,L:AYL});

/* ================= la ayuda de esta práctica ================= */
// El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{const VC=ayV('V','C'),VR=ayV('V','R'),pp=()=>S.p;
ayOsc(OS,()=>S.o,{d:'Dibuja dos tensiones a la vez: en amarillo, la del generador; en azul, la del componente que se mide. Así se ve cuánto tarda el condensador en seguir al generador.',
 ch1:'Aquí llega la tensión del generador. La entrada tiene 1 MΩ, mil veces más que la resistencia del circuito: se lleva tan poca corriente que la carga del condensador casi no lo nota.',
 ch2:'Aquí llega la tensión del componente que está unido a la masa. Dentro del aparato, la masa de los dos canales es la misma: por eso el canal 2 no puede medir el otro componente.'});
ayGen(GE,()=>S.g,{d:'Su onda cuadrada salta de un valor a otro sin parar. Es como conectar una pila y darle la vuelta una y otra vez: el condensador se carga y se descarga muchas veces por segundo, y se puede ver en la pantalla.',
 ch1:'De aquí sale la señal. Por dentro lleva 50 Ω en serie: justo después de cada salto, cuando pasa más corriente, una parte de la tensión se queda en ellos, y por eso la onda no sube de golpe del todo.'});
ayBif(BIF);
ayPla(PLA,{e:{c:[NUD[0]],h:'f',t:'Entrada',i:pp,d:['Una misma lámina une la pinza roja, una patilla de la resistencia y la sonda amarilla: por eso el canal 1 ve la tensión del generador.','Una misma lámina une la pinza roja, una patilla del condensador y la sonda amarilla: por eso el canal 1 ve la tensión del generador.']},
 u:{c:[NUD[1]],h:'f',t:'Unión de los dos componentes',i:pp,d:['Aquí toca la sonda azul. La tensión entre este punto y la masa es la del condensador.','Aquí toca la sonda azul. La tensión entre este punto y la masa es la de la resistencia.']},
 m:{c:[NUD[2]],h:'f',t:'Masa',d:'Es el punto de 0 V. Aquí se juntan la pinza negra del generador y las masas de las dos sondas: por dentro de los aparatos ya están unidas, así que tienen que ir al mismo sitio.'}});
/* ----- los dos componentes ----- */
AYP.res={n:'Resistencia de carbón',B:()=>[PZR],t:'Resistencia',v:()=>'1 kΩ ± 5 %',d:'Frena a los electrones: cuanto mayor es, menos corriente pasa y más tarda en cargarse el condensador. Por dentro es una capa fina de carbón sobre un cilindro de cerámica, y se calienta cuando pasa corriente.'};
AYP.con={n:'Condensador cerámico',m:()=>GC.matrixWorld,B:()=>[PZC],t:'Condensador',v:()=>'1 µF ± 10 %',d:'Dentro hay láminas de metal muy juntas, separadas por un aislante. Los electrones no lo atraviesan: se acumulan en unas láminas y se van de las otras, y entre ellas aparece una tensión, '+VC+'.'};
ayPon('con',{cod:{b:[-3.2,PI.H*1000+7.4,-.2,3.2,PI.H*1000+11,2],mi:2.4,t:'El código 105',d:'Dice cuánto vale: 10 y cinco ceros, en picofaradios. Son 1 000 000 pF, es decir, 1 µF. La K avisa de que el valor real se puede apartar hasta un 10 %.'},
 pat:{b:[-SEP*1000-1.2,PI.H*1000+.3,-1.6,SEP*1000+1.2,PI.H*1000+5.8,1.6],t:'¿Cómo pasa la corriente?',d:'Por dentro del condensador no pasa ningún electrón, pero por cada uno que entra por una patilla sale otro por la otra. Cuando está cargado del todo no cabe más carga, y la corriente se para.'}});
/* ----- sondas y pinzas ----- */
aySon('s0',PLA,EXI.s0,0,{d:'Lleva al canal 1 la tensión del generador: la que hay entre su gancho y su pinza de masa. El aro amarillo dice de qué canal es.'});
aySon('s1',PLA,EXI.s1,1,{i:pp,d:['del condensador, '+VC,'de la resistencia, '+VR].map(t=>'Lleva al canal 2 la tensión '+t+': la que hay entre su gancho y su pinza de masa. El aro azul dice de qué canal es.')});
for(const i of[0,1])ayPi('n'+i,PLA,EXI['n'+i],.62,'Pinza de masa','Da al osciloscopio el punto de 0 V. Las dos masas van al mismo hilo: están unidas dentro del aparato, y si se pusieran en puntos distintos, los unirían como un cable.','Sonda del canal '+(i+1));
ayPi('pr',PLA,EXI.r,1,'Pinza roja','Trae la señal del generador. Su tensión cambia de signo, y con ella, el sentido de la corriente: unas veces carga el condensador y otras lo descarga.','Cable del generador');
ayPi('pk',PLA,EXI.k,1,'Pinza negra',['resistencia, condensador','condensador, resistencia'].map(t=>'Es la masa del generador. Por aquí vuelve la corriente y se cierra el circuito: generador, '+t+' y otra vez al generador.'),'Cable del generador',pp);
/* ----- los cables ----- */
const ca=(id,H,k,t,d)=>{AYP[id]={n:'Cable',H:()=>H,c:()=>H.c[k],t,d}};
ca('wg',HG,'G','Cable del generador','Es coaxial: el hilo que lleva la señal va por dentro, y alrededor hay una malla unida a la masa. La malla lo protege del ruido eléctrico de la sala.');
for(const i of[0,1])ca('ws'+i,HS,'S'+i,'Cable de la sonda '+(i+1),'Lleva la señal al canal '+(i+1)+'. También es coaxial: la malla que rodea al hilo es la masa, y no deja entrar el ruido eléctrico de la sala.');
ca('wr',HP,'R','Hilo rojo','Es el hilo central del cable coaxial: el que lleva la señal.');
ca('wk',HP,'K','Hilo negro','Es la malla del cable coaxial. Por él vuelve la corriente al generador.');
for(const i of[0,1])ca('wm'+i,HM,'M'+i,'Cable de masa de la sonda '+(i+1),'Une la malla de la sonda con su pinza pequeña. Cuanto más corto es, menos ruido recoge.');
ca('wo',HR,'O','Cable de red','Trae la corriente del enchufe. Su tercer hilo une la masa del osciloscopio a la tierra del edificio.');
ca('wn',HN,'N','Alimentación del generador','Viene de un adaptador, que baja a 5 V la tensión del enchufe.');AYP.wo.red=AYP.wn.red=1;
ayCir(Object.assign({gen:'gen.k'},...DO.K.map(([k])=>({[k]:'osc.'+k}))))}

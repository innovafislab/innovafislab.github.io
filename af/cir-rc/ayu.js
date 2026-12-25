/* ================= la ayuda de esta práctica ================= */
// El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{const VC_=ayV('V','C'),VR_=ayV('V','R'),cR=(a,b)=>()=>S.p?a:b;
ayOsc(OS,()=>S.o,{d:'Dibuja dos tensiones a la vez: en amarillo, la del generador; en azul, la del componente que se mide. Así se ve cuánto tarda el condensador en seguir al generador.',
 ch1:'Aquí llega la tensión del generador. La entrada tiene 1 MΩ, mil veces más que la resistencia del circuito: se lleva tan poca corriente que la carga del condensador casi no lo nota.',
 ch2:'Aquí llega la tensión del componente que está unido a la masa. Dentro del aparato, la masa de los dos canales es la misma: por eso el canal 2 no puede medir el otro componente.'});
ayGen(GE,()=>S.g,{d:'Su onda cuadrada salta de un valor a otro sin parar. Es como conectar una pila y darle la vuelta una y otra vez: el condensador se carga y se descarga muchas veces por segundo, y se puede ver en la pantalla.',
 ch1:'De aquí sale la señal. Por dentro lleva 50 Ω en serie: justo después de cada salto, cuando pasa más corriente, una parte de la tensión se queda en ellos, y por eso la onda no sube de golpe del todo.'});
ayBif(BIF);
const NI=['e','u','m'],NT={e:['Entrada',cR('Una misma lámina une la pinza roja, una patilla del condensador y la sonda amarilla: por eso el canal 1 ve la tensión del generador.','Una misma lámina une la pinza roja, una patilla de la resistencia y la sonda amarilla: por eso el canal 1 ve la tensión del generador.')],u:['Unión de los dos componentes',cR('Aquí toca la sonda azul. La tensión entre este punto y la masa es la de la resistencia.','Aquí toca la sonda azul. La tensión entre este punto y la masa es la del condensador.')],m:['Masa',()=>'Es el punto de 0 V. Aquí se juntan la pinza negra del generador y las masas de las dos sondas: por dentro de los aparatos ya están unidas, así que tienen que ir al mismo sitio.']},NK={};NI.forEach((k,i)=>{NK[k]={c:[NUD[i]],h:'f',t:NT[k][0],d:NT[k][1]}});ayPla(PLA,NK);
/* ----- los dos componentes ----- */
AYP.res={n:'Resistencia de carbón',m:()=>GR.matrixWorld,B:()=>[PZR],yM:PI.H-.0004,t:'Resistencia',v:()=>'1 kΩ ± 5 %',d:'Frena a los electrones: cuanto mayor es, menos corriente pasa y más tarda en cargarse el condensador. Por dentro es una capa fina de carbón sobre un cilindro de cerámica. Anillos marrón, negro y rojo: 1 kΩ.'};
AYP.con={n:'Condensador cerámico',m:()=>GC.matrixWorld,B:()=>[PZC],yM:PI.H-.0004,t:'Condensador',v:()=>'105 K: 1 µF ± 10 %',d:'Dentro hay láminas de metal muy juntas, separadas por un aislante. Los electrones no lo atraviesan: se acumulan en unas láminas y se van de las otras, y entre ellas aparece una tensión, '+VC_+'.'};
ayPon('con',{pat:{b:[-SEP*1000-1.2,PI.H*1000-.4,-1.6,SEP*1000+1.2,PI.H*1000+5.6,1.6],t:'¿Cómo pasa la corriente?',d:'Por dentro del condensador no pasa ningún electrón, pero por cada uno que entra por una patilla sale otro por la otra. Cuando está cargado del todo no cabe más carga, y la corriente se para.'}});
/* ----- sondas y pinzas ----- */
aySon('s0',PLA,EXI.s0,0,{d:'Lleva al canal 1 la tensión del generador: la que hay entre su gancho y su pinza de masa. El aro amarillo dice de qué canal es.'});
aySon('s1',PLA,EXI.s1,1,{d:()=>'Lleva al canal 2 la tensión '+(S.p?'de la resistencia, '+VR_:'del condensador, '+VC_)+': la que hay entre su gancho y su pinza de masa. El aro azul dice de qué canal es.'});
for(const i of[0,1])ayPi('n'+i,PLA,EXI['n'+i],.62,'Pinza de masa','Da al osciloscopio el punto de 0 V. Las dos masas van al mismo hilo: están unidas dentro del aparato, y si se pusieran en puntos distintos, los unirían como un cable.','Sonda del canal '+(i+1));
ayPi('pr',PLA,EXI.r,1,'Pinza roja','Trae la señal del generador. Su tensión cambia de signo, y con ella, el sentido de la corriente: unas veces carga el condensador y otras lo descarga.','Cable del generador');
ayPi('pk',PLA,EXI.k,1,'Pinza negra','Es la masa del generador. Por aquí vuelve la corriente y se cierra el circuito: generador, resistencia, condensador y otra vez al generador.','Cable del generador');
/* ----- los cables ----- */
const ayCa=(id,H,k,n,t,d)=>{AYP[id]={n,H:()=>H,c:()=>H.c[k],k,t,d}};
ayCa('wg',HG,'G','Cable','Cable del generador','Es coaxial: el hilo que lleva la señal va por dentro, y alrededor hay una malla unida a la masa. La malla lo protege del ruido eléctrico de la sala.');
for(const i of[0,1])ayCa('ws'+i,HS,'S'+i,'Cable','Cable de la sonda '+(i+1),'Lleva la señal al canal '+(i+1)+'. También es coaxial: la malla que rodea al hilo es la masa, y no deja entrar el ruido eléctrico de la sala.');
ayCa('wr',HP,'R','Cable','Hilo rojo','Es el hilo central del cable coaxial: el que lleva la señal.');
ayCa('wk',HP,'K','Cable','Hilo negro','Es la malla del cable coaxial. Por él vuelve la corriente al generador.');
for(const i of[0,1])ayCa('wm'+i,HM,'M'+i,'Cable','Cable de masa de la sonda '+(i+1),'Une la malla de la sonda con su pinza pequeña. Cuanto más corto es, menos ruido recoge.');
ayCa('wo',HR,'O','Cable','Cable de red','Trae la corriente del enchufe. Su tercer hilo une la masa del osciloscopio a la tierra del edificio.');
ayCa('wn',HN,'N','Cable','Alimentación del generador','Viene de un adaptador, que baja a 5 V la tensión del enchufe.');
 ayuda({ini:['Pon el ratón encima de un aparato, de uno de sus mandos, de una pieza o de un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, púlsalo y se aparta.','Toca un aparato, uno de sus mandos, una pieza o un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, tócalo y se aparta.'],hl:Object.assign({gen:'gen.k'},...DO.K.map(([k])=>({[k]:'osc.'+k}))),toca:['com']})}// ayuda

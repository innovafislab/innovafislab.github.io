/* ================= la ayuda de esta práctica ================= */
// El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{const VG_=ayV('V','g'),VR_=ayV('V','R');
ayOsc(OS,()=>S.o,{d:'Dibuja dos tensiones a la vez: en amarillo, la del generador, '+VG_+'; en azul, la de la resistencia, '+VR_+', que sube y baja a la vez que la corriente. La azul va retrasada, y ese retraso es lo que se mide.',
 ch1:'Aquí llega la tensión del generador. La entrada tiene 1 MΩ, mil veces más que la resistencia del circuito: se lleva tan poca corriente que casi no cambia nada.',
 ch2:'Aquí llega la tensión de la resistencia. Dentro del aparato, la masa de los dos canales es la misma: por eso la resistencia tiene que ser el componente que está unido a la masa.'});
ayGen(GE,()=>S.g,{d:'Da una tensión senoidal: empuja la corriente en un sentido y en el contrario miles de veces por segundo. La bobina se opone a esos cambios, y más cuanto mayor es la frecuencia.'});
ayBif(BIF);
/* ----- el polímetro ----- */
const AYVM=[['Polímetro','Mide cada componente solo, fuera del circuito: la resistencia, con el selector en Ω, y la bobina, en L. Ahora no tiene nada entre sus pinzas.'],['Óhmetro','Mide la resistencia que hay entre sus dos pinzas: con su propia pila hace pasar una corriente pequeña y conocida, y mide la tensión que aparece.'],['Medidor de bobinas','Hace pasar por la bobina una pequeña corriente alterna, y de la tensión que aparece saca la autoinducción, <i>L</i>. En Ω mide la resistencia de su hilo.']];
ayPol('pol',PM_,{n:'Polímetro',t:()=>AYVM[S.p][0],d:()=>AYVM[S.p][1]});
const NK={};[['e','Entrada','Una misma lámina une la pinza roja, una patilla de la bobina y la sonda amarilla: por eso el canal 1 ve la tensión del generador.'],['u','Unión de la bobina y la resistencia','Aquí toca la sonda azul. La tensión entre este punto y la masa es la de la resistencia.'],['m','Masa','Es el punto de 0 V. Aquí se juntan la pinza negra del generador y las masas de las dos sondas: por dentro de los aparatos ya están unidas, así que tienen que ir al mismo sitio.']].forEach(([k,t,d],i)=>{NK[k]={c:[NUD[i]],h:'f',t,d}});ayPla(PLA,NK);
/* ----- los dos componentes ----- */
AYP.res={n:'Resistencia de carbón',m:()=>CR.g.matrixWorld,B:()=>[CR.B],yM:PI.H-.0004,t:'Resistencia',v:()=>'1 kΩ ± 5 %',d:'En ella, la tensión y la corriente suben y bajan a la vez. Por eso sirve para ver la corriente en el osciloscopio, que solo mide tensiones: basta dividir entre <i>R</i>. Anillos marrón, negro y rojo: 1 kΩ.'};
AYP.bob={n:'Bobina con núcleo de ferrita',m:()=>CL_.g.matrixWorld,B:()=>[CL_.B],yM:PI.H-.0004,t:'Bobina',v:()=>'10 mH ± 10 %',d:'Bajo la funda hay cientos de vueltas de hilo de cobre muy fino. La corriente crea en ellas un campo magnético, y cuando cambia, aparece una tensión que se opone al cambio: por eso la corriente va retrasada.'};
ayPon('bob',{cod:{b:[-4,PI.H*1000+13,-4,4,PI.H*1000+14.4,4],mi:2,t:'El código 103',d:'Dice cuánto vale: 10 y tres ceros, en microhenrios. Son 10 000 µH, es decir, 10 mH.'},
 pat:{b:[-SEP*1000-1.2,PI.H*1000-.4,-1.6,SEP*1000+1.2,PI.H*1000+2.8,1.6],t:'El hilo de la bobina',d:'Las dos patillas son los extremos de un mismo hilo de varios metros. Es tan fino que también tiene algo de resistencia: se mide con la bobina en el polímetro y el selector en Ω.'}});
/* ----- sondas y pinzas ----- */
aySon('s0',PLA,EXI.s0,0,{d:'Lleva al canal 1 la tensión del generador, '+VG_+': la que hay entre su gancho y su pinza de masa. El aro amarillo dice de qué canal es.'});
aySon('s1',PLA,EXI.s1,1,{d:'Lleva al canal 2 la tensión de la resistencia, '+VR_+': la que hay entre su gancho y su pinza de masa. El aro azul dice de qué canal es.'});
for(const i of[0,1])ayPi('n'+i,PLA,EXI['n'+i],.62,'Pinza de masa','Da al osciloscopio el punto de 0 V. Las dos masas van al mismo hilo: están unidas dentro del aparato, y si se pusieran en puntos distintos, los unirían como un cable.','Sonda del canal '+(i+1));
ayPi('pr',PLA,EXI.r,1,'Pinza roja','Trae la señal del generador. Su tensión cambia de signo miles de veces por segundo, y con ella, el sentido de la corriente.','Cable del generador');
ayPi('pk',PLA,EXI.k,1,'Pinza negra','Es la masa del generador. Por aquí vuelve la corriente y se cierra el circuito: generador, bobina, resistencia y otra vez al generador.','Cable del generador');
AYP.zon={n:'Rincón del polímetro',B:()=>[ZON.B],t:'Donde se mide cada componente',d:'Dos hilos cortos, en dos columnas que no están unidas a nada más. El componente se enchufa en esas mismas columnas y queda conectado al polímetro, él solo.'};
for(const k of['a','b'])AYP['p'+k]={n:'Rincón del polímetro',B:()=>[PZ[k].B],t:'Pinza del polímetro',d:'Muerde un hilo corto de la placa. Entre las dos pinzas verdes se enchufa el componente que se quiere medir solo, fuera del circuito.'};
/* ----- los cables ----- */
const ayCa=(id,H,k,n,t,d)=>{AYP[id]={n,H:()=>H,c:()=>H.c[k],k,t,d}};
ayCa('wg',HG,'G','Cable','Cable del generador','Es coaxial: el hilo que lleva la señal va por dentro, y alrededor hay una malla unida a la masa. La malla lo protege del ruido eléctrico de la sala.');
for(const i of[0,1])ayCa('ws'+i,HS,'S'+i,'Cable','Cable de la sonda '+(i+1),'Lleva la señal al canal '+(i+1)+'. También es coaxial: la malla que rodea al hilo es la masa, y no deja entrar el ruido eléctrico de la sala.');
ayCa('wr',HP,'R','Cable','Hilo rojo','Es el hilo central del cable coaxial: el que lleva la señal.');
ayCa('wk',HP,'K','Cable','Hilo negro','Es la malla del cable coaxial. Por él vuelve la corriente al generador.');
for(const i of[0,1])ayCa('wm'+i,HM,'M'+i,'Cable','Cable de masa de la sonda '+(i+1),'Une la malla de la sonda con su pinza pequeña. Cuanto más corto es, menos ruido recoge.');
for(const k of['a','b'])ayCa('wp'+k,HO,k,'Cable','Cable del polímetro','Une el polímetro con una de las dos pinzas verdes.');
ayCa('wo',HR,'O','Cable','Cable de red','Trae la corriente del enchufe. Su tercer hilo une la masa del osciloscopio a la tierra del edificio.');
ayCa('wn',HN,'N','Cable','Alimentación del generador','Viene de un adaptador, que baja a 5 V la tensión del enchufe.');
 ayuda({ini:['Pon el ratón encima de un aparato, de uno de sus mandos, de una pieza o de un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, púlsalo y se aparta.','Toca un aparato, uno de sus mandos, una pieza o un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, tócalo y se aparta.'],hl:Object.assign({gen:'gen.k',cr:'res',cl:'bob'},...DO.K.map(([k])=>({[k]:'osc.'+k}))),toca:['cr','cl']})}// ayuda

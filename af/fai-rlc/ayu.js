/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={osc:['Osciloscopio','Oscilloscope'],gen:['Generador de señales','Signal generator'],caj:['Caja de resistencias','Resistance box'],pla:['Placa de conexiones','Breadboard'],son:['Sonda','Probe']};
const AYX={
 osc:['',
  'Osciloscopio',
  'Representa la tensión del condensador en función del tiempo. En su pantalla se miden, contando cuadros, el periodo <i>T</i> en horizontal y las alturas <i>V<sub>n</sub></i> de los máximos en vertical.',
  'Oscilloscope',
  'It plots the voltage of the capacitor against time. On its screen, by counting divisions, the period <i>T</i> is measured horizontally and the heights <i>V<sub>n</sub></i> of the maxima, vertically.'],
 oV:['osc',
  'Voltios por cuadro',
  'Elige la tensión que corresponde a cada cuadro en vertical. Conviene que la oscilación ocupe casi toda la altura de la pantalla, porque el error de <i>V<sub>n</sub></i> es siempre una quinta parte de cuadro.',
  'Volts per division',
  'It selects the voltage of each vertical division. The oscillation should take up almost the full height of the screen, because the error of <i>V<sub>n</sub></i> is always one fifth of a division.'],
 oT:['osc',
  'Tiempo por cuadro',
  'Elige el tiempo que corresponde a cada cuadro en horizontal. Para obtener <i>T</i> se mide lo que duran cinco periodos, así que tienen que verse seis máximos.',
  'Time per division',
  'It selects the time of each horizontal division. To obtain <i>T</i>, the duration of five periods is measured, so six maxima must be visible.'],
 oY:['osc',
  'Posición vertical',
  'Desplaza la curva en vertical. Sirve para llevar el valor final de la tensión a una línea de la cuadrícula y medir desde ella las alturas <i>V<sub>n</sub></i>.',
  'Vertical position',
  'It shifts the curve vertically. It is used to bring the final value of the voltage to a grid line and measure the heights <i>V<sub>n</sub></i> from it.'],
 oX:['osc',
  'Posición horizontal',
  'Desplaza la curva hacia la izquierda, para que quepan más máximos en la pantalla.',
  'Horizontal position',
  'It shifts the curve to the left, so that more maxima fit on the screen.'],
 niv:['osc',
  'Nivel de disparo',
  'Fija la tensión a la que empieza cada barrido. Como todos empiezan en el mismo punto de la curva, la imagen queda quieta y se puede medir en ella.',
  'Trigger level',
  'It sets the voltage at which each sweep starts. As all of them start at the same point of the curve, the image stays still and can be measured.'],
 tec:['osc',
  'Teclas del osciloscopio',
  '«Marcha/Paro» detiene la imagen, para medir con calma, y «Autoajuste» recupera las escalas de partida. Las demás no se usan en esta práctica.',
  'Oscilloscope keys',
  '“Marcha/Paro” (run/stop) freezes the image, to measure at ease, and “Autoajuste” (autoset) recovers the initial scales. The others are not used in this experiment.'],
 en1:['osc',
  'Entrada del canal 1',
  'Recibe la tensión del condensador. Su capacidad, de 20 pF, queda en paralelo con la del condensador, y por eso en los cálculos se usa la suma, <i>C</i><sub>T</sub> = <i>C</i> + 20 pF.',
  'Channel 1 input',
  'It receives the voltage of the capacitor. Its capacitance, 20 pF, is in parallel with that of the capacitor, so their sum is used in the calculations, <i>C</i><sub>T</sub> = <i>C</i> + 20 pF.'],
 gen:['',
  'Generador de señales',
  'Aplica al circuito una onda cuadrada. Tras cada salto, la tensión del condensador oscila hasta llegar a su nuevo valor. A 100 Hz, la oscilación se amortigua del todo antes del salto siguiente.',
  'Signal generator',
  'It applies a square wave to the circuit. After each step, the voltage of the capacitor oscillates until it reaches its new value. At 100 Hz, the oscillation is fully damped before the next step.'],
 gma:['gen',
  'Mandos del generador',
  'Eligen la forma y la frecuencia de la señal. En esta práctica ya están ajustados, en onda cuadrada de 100 Hz, y no hace falta cambiarlos.',
  'Generator controls',
  'They select the shape and the frequency of the signal. In this experiment they are already set, to a 100 Hz square wave, and there is no need to change them.'],
 gsa:['gen',
  'Salida del generador',
  'Su resistencia interna, <i>R</i><sub>g</sub> = 50 Ω, queda en serie con el circuito. Se suma a la de la caja y a la de la bobina en la resistencia total, <i>R</i><sub>T</sub> = <i>R</i> + <i>R</i><sub>L</sub> + <i>R</i><sub>g</sub>.',
  'Generator output',
  'Its internal resistance, <i>R</i><sub>g</sub> = 50 Ω, is in series with the circuit. It adds to that of the box and that of the coil in the total resistance, <i>R</i><sub>T</sub> = <i>R</i> + <i>R</i><sub>L</sub> + <i>R</i><sub>g</sub>.'],
 caj:['',
  'Caja de resistencias',
  'Es la resistencia <i>R</i> que se varía. Hace el papel del rozamiento en un oscilador mecánico: al aumentarla crece el ritmo de amortiguamiento <i>γ</i>, hasta que con la resistencia crítica <i>R</i><sub>c</sub> ya no hay oscilaciones.',
  'Resistance box',
  'It is the resistance <i>R</i> that is varied. It plays the role of friction in a mechanical oscillator: as it increases so does the damping rate <i>γ</i>, until with the critical resistance <i>R</i><sub>c</sub> there are no oscillations.'],
 int:['caj',
  'Interruptor',
  'Abajo (DENTRO), suma su valor a <i>R</i>. Arriba (FUERA), su resistencia queda en cortocircuito y no cuenta.',
  'Switch',
  'Down (DENTRO, in), it adds its value to <i>R</i>. Up (FUERA, out), its resistance is short-circuited and does not count.'],
 bob:['pla',
  'Bobina',
  'Su inductancia <i>L</i> hace el papel de la masa en un oscilador mecánico: se opone a los cambios de la corriente, y por eso la tensión sobrepasa su valor final. Su hilo añade además la resistencia <i>R</i><sub>L</sub>.',
  'Coil',
  'Its inductance <i>L</i> plays the role of the mass in a mechanical oscillator: it opposes changes in the current, so the voltage overshoots its final value. Its wire also adds the resistance <i>R</i><sub>L</sub>.'],
 con:['pla',
  'Condensador',
  'Su tensión es la que se mide en el osciloscopio. 1/<i>C</i> hace el papel de la constante del muelle en un oscilador mecánico. En cada oscilación, la energía pasa de él a la bobina y vuelve.',
  'Capacitor',
  'Its voltage is the one measured on the oscilloscope. 1/<i>C</i> plays the role of the spring constant in a mechanical oscillator. In each oscillation, the energy passes from it to the coil and back.'],
 pla:['',
  'Placa de conexiones',
  'Une los componentes sin soldaduras. Los cinco agujeros de cada media columna están conectados por dentro: dos terminales insertados en la misma quedan unidos.',
  'Breadboard',
  'It joins the components without soldering. The five holes of each half column are connected inside: two leads inserted in the same one are joined.'],
 son:['',
  'Sonda',
  'Lleva al osciloscopio la tensión del condensador. El gancho está en su unión con la bobina, y la pinza de masa, en el otro terminal.',
  'Probe',
  'It takes the voltage of the capacitor to the oscilloscope. The hook is at its junction with the coil, and the ground clip, at the other terminal.'],
 mas:['son',
  'Pinza de masa',
  'Es la referencia de la medida. Tiene que estar en el terminal del condensador unido a la masa del generador: los dos aparatos comparten la tierra, y en otro punto cortocircuitaría parte del circuito.',
  'Ground clip',
  'It is the reference of the measurement. It must be on the capacitor terminal joined to the ground of the generator: both instruments share the earth, and elsewhere it would short-circuit part of the circuit.'],
 cir:['',
  'Conexiones del circuito',
  'El generador, la caja, la bobina y el condensador están en serie, así que por todos pasa la misma corriente. El cable negro cierra el circuito.',
  'Connections of the circuit',
  'The generator, the box, the coil and the capacitor are in series, so the same current flows through all of them. The black wire closes the circuit.'],
 cam:['pla',
  'Campo magnético de la bobina',
  'Es proporcional a la corriente y se invierte con ella. Cuando es máximo, la energía de la oscilación está en la bobina. Un cuarto de periodo después está casi toda en el condensador.',
  'Magnetic field of the coil',
  'It is proportional to the current and reverses with it. When it is largest, the energy of the oscillation is in the coil. A quarter of a period later, almost all of it is in the capacitor.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa: los sitios, en milímetros, son los de fai_osc.js (OD), fai_gen.js (GN) y fai_caj.js (CD) ----- */
{const L={},ver=c=>{const A=HZ.me.geometry.attributes.position.array,i=3*HZ.r[c].o;return [A[i],A[i+1],A[i+2]]};
 /* osciloscopio: los mandos que se usan, las teclas y la entrada del canal 1, con su clavija puesta */
 L.oV=ayP('oV',{p:[OSC.V.B],v:()=>fV(OVD[S.vd]).replace('mV',' mV')});L.oT=ayP('oT',{p:[OSC.T.B],v:()=>OTD[S.td]+' µs'});L.oY=ayP('oY',{p:[OSC.Y.B]});L.oX=ayP('oX',{p:[OSC.X.B]});
 L.niv=ayV('niv','osc','d');for(const n of['marcha','auto','ch1','ch2','y2','v2','util','medir','adq','cur','hor','mat','menu','forzar','copiar','m','f1','f2','f3','f4','f5'])L['tec_'+n]=ayV('tec','osc',n);
 L.en1=ayP('en1',{p:[EX.Bo]});
 /* generador */
 for(const n of['man','izq','der','onda','mod','sist','med','ok','f1','f2','f3','f4','f5'])L['gma_'+n]=ayV('gma','gen',n);L.gsa=ayP('gsa',{p:[EX.Bg]});
 /* caja de resistencias, con sus 28 interruptores */
 {const me=CAJ.S.casters[0],nv=me.geometry.attributes.position.count/28,va=(f,c)=>{const v=(f+1)*DEC[c];return v>=1e6?v/1e6+' MΩ':v>=1e3?v/1e3+' kΩ':v+' Ω'};CAJ.J.forEach(([f,c],i)=>{const t=va(f,c);L['int_'+i]=ayI('int',CAJ.S,me,i*nv,{t:ayD('Interruptor de '+t,t+' switch'),v:()=>S.r[i]?'DENTRO':'FUERA'})})}
 /* placa, con la bobina y el condensador */
 const mC=MX(EX.xC.x,mm(16.2),0,0,-Math.PI/2);L.bob=ayP('bob',{p:[EX.Bp],z:zCil('y',-.0005,.0125,.0052,0,0,EX.Bp,EX.bo),v:()=>'10 mH'});L.con=ayP('con',{p:[EX.Bp],z:ayC(-3.6,3.6,-1.6,6,-2,2,EX.Bp,mC),v:()=>(LNG.en()?String(HP.CL):f1(HP.CL))+' nF'});
 /* sonda, con su cable y su pinza de masa */
 L.mas=ayI('mas',HZ.B,HZ.me,HZ.r.ma.o);L.cso=ayI('son',HZ.B,HZ.me,HZ.r.so.o);
 /* con el botón naranja */
 L.cam=ayP('cam',{p:LFB.map(l=>l.G),si:()=>AUG.visible});
 /* el circuito, entero: sus cuatro cables; el empalme y las pinzas dicen lo mismo */
 L.cir=ayP('cir',{p:[HZ.B],tr:()=>['co','ro','rj','ne'].map(ver)});L.emp=ayP('cir',{p:[EMP.B]});L.pin=ayP('cir',{p:[EX.Bp]});
 ayuda({R:{CH1:'osc'},AP:{osc:ayA('osc',{p:[OSC.B,OSC.V.B,OSC.T.B,OSC.Y.B,OSC.X.B]}),gen:ayA('gen',{p:[GEN.B]}),caj:ayA('caj',{p:[CAJ.B],v:()=>'<i>R</i> = '+String(valR()).replace(/\B(?=(\d{3})+(?!\d))/g,valR()>9999?'\u202f':'')+' Ω'}),pla:ayA('pla',{p:[PRO.B]}),son:ayA('son',{p:[SDA.B]})},L,
  ini:AYINI})}

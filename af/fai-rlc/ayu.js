/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={osc:['Osciloscopio','Oscilloscope'],gen:['Generador de señales','Signal generator'],caj:['Caja de resistencias','Resistance box'],pla:['Placa de conexiones','Breadboard'],son:['Sonda','Probe']};
const AYX={
 osc:['',
  'Osciloscopio',
  'Representa la tensión del condensador en función del tiempo. En su pantalla se miden, contando cuadros, el periodo <i>T</i> en horizontal y las alturas <i>V<sub>n</sub></i> de los máximos en vertical.',
  'Oscilloscope',
  'It plots the voltage of the capacitor against time. On its screen, by counting squares, the period <i>T</i> is measured horizontally and the heights <i>V<sub>n</sub></i> of the maxima, vertically.'],
 oV:['osc',
  'Voltios por cuadro',
  'Elige la tensión que corresponde a cada cuadro en vertical. Conviene que la oscilación ocupe casi toda la altura de la pantalla, para leer mejor los máximos.',
  'Volts per square',
  'It selects the voltage of each vertical square. The oscillation should take up almost the full height of the screen, so that the maxima are read better.'],
 oT:['osc',
  'Tiempo por cuadro',
  'Elige el tiempo que corresponde a cada cuadro en horizontal. Para obtener <i>T</i> se mide lo que duran cinco periodos, así que tienen que verse seis máximos.',
  'Time per square',
  'It selects the time of each horizontal square. To obtain <i>T</i>, the duration of five periods is measured, so six maxima must be visible.'],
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
 gsa:['gen',
  'Salida del generador',
  'Su resistencia interna, <i>R</i><sub>g</sub> = 50 Ω, queda en serie con el circuito. Se suma a la de la caja y a la de la bobina en la resistencia total, <i>R</i><sub>T</sub> = <i>R</i> + <i>R</i><sub>L</sub> + <i>R</i><sub>g</sub>.',
  'Generator output',
  'Its internal resistance, <i>R</i><sub>g</sub> = 50 Ω, is in series with the circuit. It adds to that of the box and that of the coil in the total resistance, <i>R</i><sub>T</sub> = <i>R</i> + <i>R</i><sub>L</sub> + <i>R</i><sub>g</sub>.'],
 caj:['',
  'Caja de resistencias',
  'Es la resistencia <i>R</i> que se varía. Hace el papel del rozamiento en un oscilador mecánico. Al aumentarla crece el ritmo de amortiguamiento <i>γ</i>, hasta que con la resistencia crítica <i>R</i><sub>c</sub> ya no hay oscilaciones.',
  'Resistance box',
  'It is the resistance <i>R</i> that is varied. It plays the role of friction in a mechanical oscillator. As it increases so does the damping rate <i>γ</i>, until with the critical resistance <i>R</i><sub>c</sub> there are no oscillations.'],
 int:['caj',
  'Interruptor',
  'Abajo (DENTRO), suma su valor a <i>R</i>. Arriba (FUERA), su resistencia queda en cortocircuito y no cuenta.',
  'Switch',
  'Down (DENTRO, in), it adds its value to <i>R</i>. Up (FUERA, out), its resistance is short-circuited and does not count.'],
 bob:['pla',
  'Bobina',
  'Su inductancia <i>L</i> hace el papel de la masa en un oscilador mecánico. Se opone a los cambios de la corriente, y por eso la tensión sobrepasa su valor final. Su hilo añade además la resistencia <i>R</i><sub>L</sub>.',
  'Coil',
  'Its inductance <i>L</i> plays the role of the mass in a mechanical oscillator. It opposes changes in the current, so the voltage overshoots its final value. Its wire also adds the resistance <i>R</i><sub>L</sub>.'],
 con:['pla',
  'Condensador',
  'Su tensión es la que se mide en el osciloscopio. 1/<i>C</i> hace el papel de la constante del muelle en un oscilador mecánico. En cada oscilación, la energía pasa de él a la bobina y vuelve.',
  'Capacitor',
  'Its voltage is the one measured on the oscilloscope. 1/<i>C</i> plays the role of the spring constant in a mechanical oscillator. In each oscillation, the energy passes from it to the coil and back.'],
 pla:['',
  'Placa de conexiones',
  'Une los componentes sin soldaduras. Los cinco agujeros de cada media columna están conectados por dentro, así que dos terminales insertados en la misma quedan unidos.',
  'Breadboard',
  'It joins the components without soldering. The five holes of each half column are connected inside, so two leads inserted in the same one are joined.'],
 son:['',
  'Sonda',
  'Lleva al osciloscopio la tensión del condensador. El gancho está en su unión con la bobina, y la pinza de masa, en el otro terminal.',
  'Probe',
  'It takes the voltage of the capacitor to the oscilloscope. The hook is at its junction with the coil, and the ground clip, at the other terminal.'],
 mas:['son',
  'Pinza de masa',
  'Es la referencia de la medida. Tiene que estar en el terminal del condensador unido a la masa del generador, porque los dos aparatos comparten la tierra, y en otro punto cortocircuitaría parte del circuito.',
  'Ground clip',
  'It is the reference of the measurement. It must be on the capacitor terminal joined to the ground of the generator, because both instruments share the earth, and elsewhere it would short-circuit part of the circuit.'],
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
 L.niv=ayV('niv','osc','d');L.en1=ayP('en1',{p:[EX.Bo]});
 // las demás teclas, una a una, también las que no se usan (el profesor, 28 dic 2026): los textos que valen para cualquier práctica salen de ayu_gen.js
 {const t=(k,q,...N)=>{L['tec_'+k]=ayVG(q,'osc',...(N.length?N:[k]))},z=(k,q,...b)=>{L['osc_'+k]=Object.assign({a:'osc',z:ayC(...b,OSC.g)},q)};
  t('marcha',AYD('Tecla «Marcha/Paro»','“Marcha/Paro” (run/stop) key','Detiene la imagen, para medir con calma, y la pone otra vez en marcha. En rojo, la imagen se queda quieta.','It freezes the image, to measure at ease, and sets it going again. In red, the image stays still.'));
  t('auto',AYD('Tecla «Autoajuste»','“Autoajuste” (autoset) key','Elige automáticamente las escalas y el disparo, para que se vea la señal. Aquí recupera los que había al empezar.','It chooses the scales and the trigger by itself, so that the signal can be seen. Here it recovers those there were at the start.'));
  t('ch1',AYD('Tecla «CH1»','“CH1” key','Quita y pone la curva del canal 1, que es la que se mide.','It removes the curve of channel 1, which is the one measured, and puts it back.'));
  t('ch2',AYD('Tecla «CH2»','“CH2” key','Pone y quita la línea del canal 2.','It shows and hides the line of channel 2.',0));
  t('y2',AYD('Posición vertical del canal 2','Vertical position of channel 2','Sube y baja la línea del canal 2.','It moves the line of channel 2 up and down.',0));
  t('v2',AYD('Voltios por cuadro del canal 2','Volts per square of channel 2','Elige la tensión que corresponde a cada cuadro en el canal 2.','It selects the voltage of each square in channel 2.',0));
  t('medir',AYD('Tecla «Medir»','“Medir” (measure) key','El osciloscopio calcula automáticamente el periodo, la frecuencia y las tensiones, y las escribe en la pantalla. En esta práctica no se usa, porque se mide contando cuadros.','The oscilloscope works out by itself the period, the frequency and the voltages, and writes them on the screen. It is not used in this experiment, because the measurements are made by counting squares.'));
  t('hor',AYD('Tecla «HOR»','“HOR” key','Amplía a lo ancho una parte de la imagen, en una segunda ventana.','It enlarges part of the image across its width, in a second window.',0));
  t('util',AYG('o.util'));t('adq',AYG('o.adq',0));t('cur',AYG('o.cur',0));t('mat',AYG('o.mat',0));t('menu',AYG('o.tme',0));t('forzar',AYG('o.for',0));t('copiar',AYG('o.cop',0));t('m',AYG('o.m',0));t('on',AYG('o.on'));
  t('fs',AYD('Teclas del menú','Menu keys','Eligen lo que la pantalla enseña a su lado cuando hay un menú abierto.','They select what the screen shows next to them when a menu is open.',0),'f1','f2','f3','f4','f5');
  z('en2',AYD('Entrada del canal 2','Channel 2 input','Es para ver una segunda señal a la vez.','It is for viewing a second signal at the same time.',0),6.4,27.6,11.5,32.7,-10,9);z('usb',AYG('o.usb',0),-86.4,-70.6,18.2,26.6,-8,2);z('cal',AYG('o.cal',0),138.8,147,7.6,25.4,-5,3)}
 /* generador */
 L.gsa=ayP('gsa',{p:[EX.Bg]});
 {const t=(k,q,...N)=>{L['gma_'+k]=ayVG(q,'gen',...(N.length?N:[k]))},z=(k,q,...B)=>{L['gen_'+k]=Object.assign({a:'gen',z:B.map(b=>ayC(...b,GEN.g))},q)},[e1,,e3]=GN.bn,by=GN.by;
  t('man',AYD('Rueda','Knob','Cambia la cifra elegida con las flechas, y con ella la frecuencia. En esta práctica se deja en 100 Hz.','It changes the digit selected with the arrows, and with it the frequency. In this experiment it is left at 100 Hz.'));
  t('fle',AYD('Flechas','Arrows','Eligen qué cifra de la frecuencia cambia la rueda, que es la que sale en naranja en la pantalla.','They select which digit of the frequency the knob changes, which is the one shown in orange on the screen.'),'izq','der');
  t('onda',AYD('Tecla «ONDA»','“ONDA” (waveform) key','Elige la forma de la señal, senoidal, cuadrada, triangular… En esta práctica es cuadrada, y ya está puesta.','It selects the shape of the signal, sine, square, triangular… In this experiment it is square, and it is already set.'));
  t('sist',AYD('Tecla «SIST»','“SIST” (system) key','Abre los ajustes del aparato, como el brillo de la pantalla.','It opens the settings of the instrument, such as the brightness of the screen.'));
  t('med',AYD('Tecla «MED»','“MED” (measure) key','Convierte el aparato en un frecuencímetro, que mide la frecuencia de la señal que entra por «Entrada ext.».','It turns the instrument into a frequency meter, which measures the frequency of the signal that goes in through “Entrada ext.” (external input).',0));
  t('ch1',AYD('Tecla «CH1»','“CH1” key','Da o corta la señal del canal 1, que es la del circuito. La luz verde del conector dice si está puesta.','It turns the signal of channel 1, the one for the circuit, on or off. The green light of the connector shows whether it is on.'));
  t('ch2',AYD('Tecla «CH2»','“CH2” key','Da o corta la señal del canal 2.','It turns the signal of channel 2 on or off.',0));
  t('mod',AYG('d.mod',0));t('ok',AYG('d.ok'));t('on',AYG('d.on'));t('f1',AYG('d.s0'));t('f2',AYG('d.s1'));t('f4',AYG('d.s3',0));t('f5',AYG('d.s4',0));
  t('f3',AYD('Tecla OFFS','“OFFS” (offset) key','Elige el desplazamiento, una tensión continua que sube o baja la señal entera.','It selects the offset, a direct voltage that moves the whole signal up or down.',0));
  z('ent',AYD('Conector «Entrada ext.»','“Entrada ext.” (external input) connector','Por aquí entra la señal cuya frecuencia se mide con la tecla MED.','The signal whose frequency is measured with the MED key goes in here.',0),[e1-8.6,e1+8.6,by-8.6,by+8.6,-5,14]);z('c2',AYG('d.c2',0),[e3-8.6,e3+8.6,by-8.6,by+8.6,-5,14]);
  z('atr',AYD('Conectores de detrás','Connectors at the back','La toma de 5 V, con la que funciona; un USB, para manejarlo desde un ordenador, y otro con señales digitales, TTL.','The 5 V inlet it runs on; a USB port, to control it from a computer, and another connector with digital signals, TTL.'),[3,15.5,9.5,24.5,-200,-173],[21.5,36,10,23.5,-184,-173],[42,64,10,23,-184,-173])}
 /* caja de resistencias, con sus 28 interruptores */
 {const me=CAJ.S.casters[0],nv=me.geometry.attributes.position.count/28,va=(f,c)=>{const v=(f+1)*DEC[c];return v>=1e6?v/1e6+' MΩ':v>=1e3?v/1e3+' kΩ':v+' Ω'};CAJ.J.forEach(([f,c],i)=>{const t=va(f,c);L['int_'+i]=ayI('int',CAJ.S,me,i*nv,{t:ayD('Interruptor de '+t,t+' switch'),v:()=>S.r[i]?'DENTRO':'FUERA'})})}
 {const z=(u,h)=>ayC(CDu(u)-7,CDu(u)+7,29.6,h,CDv(CD.vb)-7,CDv(CD.vb)+7,CAJ.g),[n,t,r]=CD.bo;
  L.caj_bo=Object.assign({a:'caj',p:[CAJ.B],z:[z(n,53),z(r,53)],s:[z(n,76),z(r,76)]},AYD('Bornes negro y rojo','Black and red terminals','Son los dos extremos de la resistencia. Con ellos la caja queda en serie con los demás componentes.','They are the two ends of the resistance. With them the box is in series with the other components.'));
  L.caj_ti=Object.assign({a:'caj',p:[CAJ.B],z:z(t,53)},AYD('Borne blanco','White terminal','Es una toma de tierra, y no forma parte de la resistencia.','It is an earth terminal, and it is not part of the resistance.',0))}
 /* placa, con la bobina y el condensador */
 const mC=MX(EX.xC.x,mm(16.2),0,0,-Math.PI/2);L.bob=ayP('bob',{p:[EX.Bp],z:zCil('y',-.0005,.0125,.0052,0,0,EX.Bp,EX.bo),v:()=>'10 mH'});L.con=ayP('con',{p:[EX.Bp],z:ayC(-3.6,3.6,-1.6,6,-2,2,EX.Bp,mC),v:()=>(LNG.en()?String(HP.CL):f1(HP.CL))+' nF'});
 /* sonda, con su cable y su pinza de masa */
 L.x10=Object.assign({a:'son',p:[SDA.B],z:zCaja(-.0034,.0034,.0056,.0098,-.1098,-.0900,SDA.g,SDA.e.m)},AYD('Conmutador × 1 y × 10','× 1 and × 10 switch','Elige si al osciloscopio llega la tensión entera, × 1, o la décima parte, × 10. En esta práctica llega entera, así que lo que se lee en la pantalla es la tensión del condensador.','It selects whether the full voltage reaches the oscilloscope, × 1, or a tenth of it, × 10. In this experiment it arrives in full, so what is read on the screen is the voltage of the capacitor.'));
 L.mas=ayI('mas',HZ.B,HZ.me,HZ.r.ma.o);L.cso=ayI('son',HZ.B,HZ.me,HZ.r.so.o);
 /* con el botón naranja */
 L.cam=ayP('cam',{p:LFB.map(l=>l.G),si:()=>AUG.visible});
 /* el circuito, entero: sus cuatro cables; el empalme y las pinzas dicen lo mismo */
 L.cir=ayP('cir',{p:[HZ.B],tr:()=>['co','ro','rj','ne'].map(ver)});L.emp=ayP('cir',{p:[EMP.B]});L.pin=ayP('cir',{p:[EX.Bp]});
 ayuda({R:{CH1:'osc'},AP:{osc:ayA('osc',{p:[OSC.B,OSC.V.B,OSC.T.B,OSC.Y.B,OSC.X.B]}),gen:ayA('gen',{p:[GEN.B]}),caj:ayA('caj',{p:[CAJ.B],v:()=>'<i>R</i> = '+String(valR()).replace(/\B(?=(\d{3})+(?!\d))/g,valR()>9999?'\u202f':'')+' Ω'}),pla:ayA('pla',{p:[PRO.B]}),son:ayA('son',{p:[SDA.B]})},L,
  ini:AYINI})}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
[["Caja", "Subir los", "Subir las", "Bajar los", "Bajar las", "Box", "Raise: the", "Lower: the"],"Resistencia de la caja, <i>R</i>","Suma la resistencia de los interruptores que se encienden en la caja. Cada cifra se cambia con su + y su −. Cuanto mayor es <i>R</i>, antes se apagan las oscilaciones, y a partir de la resistencia crítica desaparecen.","Resistance of the box, <i>R</i>","It adds up the resistance of the switches turned on in the box. Each digit is changed with its + and its −. The greater <i>R</i> is, the sooner the oscillations die out, and from the critical resistance on they disappear.",{ref:"caj"}],
["Voltios por cuadro","Voltios por cuadro","Cambia lo que vale cada cuadro de la pantalla en vertical. Se elige el menor con el que cabe toda la señal, para leer mejor las alturas. No cambia la tensión del circuito.","Volts per square","It changes what each square of the screen is worth vertically. The smallest one in which the whole signal fits is chosen, to read the heights better. It does not change the voltage of the circuit.",{ref:"oV"}],
["Tiempo por cuadro","Tiempo por cuadro","Cambia lo que vale cada cuadro de la pantalla en horizontal. Se elige uno con el que se vean seis máximos seguidos, para medir cinco periodos. No cambia la señal del circuito.","Time per square","It changes what each square of the screen is worth horizontally. One in which six consecutive maxima are seen is chosen, to measure five periods. It does not change the signal of the circuit.",{ref:"oT"}],
["Posición vertical de la señal","Posición vertical","Sube o baja la señal en la pantalla. Sirve para llevar su valor final a una raya de la cuadrícula y contar desde ella la altura de cada máximo.","Vertical position","It moves the signal up or down on the screen. It is used to take its final value to a line of the grid and count the height of each maximum from there.",{ref:"oY"}],
["Posición horizontal de la señal","Posición horizontal","Desplaza la señal hacia los lados. Sirve para llevar el primer máximo a una raya de la cuadrícula y contar desde ella el tiempo.","Horizontal position","It moves the signal sideways. It is used to take the first maximum to a line of the grid and count the time from there.",{ref:"oX"}],
[["Ampliar pantalla", "Reducir pantalla"],"Ampliar la pantalla","Muestra la pantalla del osciloscopio en grande, para contar los cuadros y sus divisiones. Se pulsa otra vez para volver al montaje.","Enlarge the screen","It shows the screen of the oscilloscope in large size, to count the squares and their divisions. It is pressed again to go back to the setup.",{ref:"osc"}]]);

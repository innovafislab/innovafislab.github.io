/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={cue:['Cuerda','String'],ten:['Tensión','Tension'],gen:['Generador de funciones','Function generator']};
const AYX={
 cue:['',
  'Cuerda',
  'Vibra entre el vibrador y la polea, separados una longitud <i>L</i>. Sus modos normales son ondas estacionarias con <i>n</i> vientres, y de sus frecuencias <i>f<sub>n</sub></i> se obtiene la masa por unidad de longitud <i>μ</i>.',
  'String',
  'It vibrates between the vibrator and the pulley, a length <i>L</i> apart. Its normal modes are standing waves with <i>n</i> antinodes, and the mass per unit length <i>μ</i> is obtained from their frequencies <i>f<sub>n</sub></i>.'],
 nod:['cue',
  'Nodo',
  'Punto de la cuerda que no se mueve: en él, la onda que llega del vibrador y la que vuelve reflejada en la polea se anulan en todo momento. Separa dos vientres consecutivos.',
  'Node',
  'Point of the string that does not move: there, the wave coming from the vibrator and the one reflected at the pulley cancel out at all times. It separates two consecutive antinodes.'],
 vie:['cue',
  'Vientre',
  'Zona en la que la cuerda oscila con más amplitud. El número de vientres es el número <i>n</i> del modo, y la frecuencia <i>f<sub>n</sub></i> se anota cuando esa amplitud es máxima. Dos consecutivos oscilan en oposición de fase.',
  'Antinode',
  'Zone where the string oscillates with most amplitude. The number of antinodes is the number <i>n</i> of the mode, and <i>f<sub>n</sub></i> is written down when that amplitude is largest. Two consecutive antinodes oscillate in antiphase.'],
 vib:['',
  'Vibrador',
  'Mueve el extremo de la cuerda alrededor de un milímetro, con la frecuencia del generador. Cuando coincide con la de un modo, la cuerda entra en resonancia y su amplitud llega a unos dos centímetros.',
  'Vibrator',
  'It moves the end of the string by about one millimetre, with the frequency of the generator. When it matches that of a mode, the string enters resonance and its amplitude reaches about two centimetres.'],
 pol:['ten',
  'Polea',
  'En ella termina la longitud <i>L</i> que vibra: ahí la cuerda no puede subir ni bajar, y hay un nodo. También transmite al tramo horizontal el peso de la masa <i>M</i>, que da la tensión <i>T</i>.',
  'Pulley',
  'The vibrating length <i>L</i> ends on it: there the string cannot go up or down, and there is a node. It also transmits to the horizontal stretch the weight of the mass <i>M</i>, which gives the tension <i>T</i>.'],
 pes:['ten',
  'Masa <i>M</i>',
  'Su peso da la tensión de la cuerda, <i>T</i> = <i>Mg</i>. Son 20 g en total: el portapesas, de 10 g, y una pesa de otros 10 g. No se cambia durante la práctica.',
  'Mass <i>M</i>',
  'Its weight gives the tension of the string, <i>T</i> = <i>Mg</i>. It is 20 g in total: the hanger, of 10 g, and a weight of another 10 g. It is not changed during the experiment.'],
 gen:['',
  'Generador de funciones',
  'Alimenta el vibrador con la frecuencia que marca su pantalla, en Hz. La de un modo es la que da la amplitud máxima. Su error suele superar una décima, porque cerca del máximo la amplitud apenas cambia.',
  'Function generator',
  'It drives the vibrator with the frequency on its display, in Hz. That of a mode gives the largest amplitude. Its error usually exceeds a tenth, because near the maximum the amplitude hardly changes.'],
 tec:['gen',
  'Subir, Bajar y Cifra',
  'Con ellas se busca la frecuencia de cada modo. «Cifra» elige la que se modifica, que es la que más brilla, y «Subir» y «Bajar» la cambian. Cerca de un modo conviene ir de décima en décima.',
  'Subir, Bajar and Cifra',
  'These keys are used to find the frequency of each mode. “Cifra” selects the digit to be changed, which is the brightest, and “Subir” and “Bajar” raise and lower it. Near a mode it is best to go tenth by tenth.'],
 ond:['gen',
  'Onda',
  'Elige la forma de la señal. En esta práctica es la senoidal, que contiene una sola frecuencia. Las demás son suma de varias, y pueden excitar varios modos a la vez.',
  'Waveform',
  'It selects the shape of the signal. In this experiment it is the sine wave, which contains a single frequency. The others are the sum of several, and can excite several modes at once.'],
 amp:['gen',
  'Amplitud',
  'Regula la amplitud con la que se mueve el vibrador. Con ella cambia la amplitud de la cuerda, pero no la frecuencia a la que es máxima.',
  'Amplitude',
  'It regulates the amplitude with which the vibrator moves. It changes the amplitude of the string, but not the frequency at which it is largest.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa ----- */
{const L={},T1=new THREE.Matrix4(),
 // los nodos y los vientres que hay ahora, de lo que se abre la cuerda en cada punto: v, [x, cuánto]; n, x. Si apenas se abre, ninguno
 MD=(()=>{let k0='',R={v:[],n:[]};return()=>{const A=D.A,M=D.mx,k=(M*1e5|0)+' '+(A[N0>>2]*1e5|0);if(k!==k0){k0=k;R={v:[],n:[]};if(M>.0025)for(let i=3;i<N0-2;i++){const x=X0+(XP-X0)*i/N0;if(A[i]>=A[i-1]&&A[i]>A[i+1]&&A[i]>.6*M)R.v.push([x,A[i]]);if(A[i]<=A[i-1]&&A[i]<A[i+1]&&A[i]<.3*M&&R.v.length)R.n.push(x)}while(R.n.length&&R.n.length>=R.v.length)R.n.pop()}return R}})(),
 AP={cue:ayA('cue',{p:[CU.G]}),vib:ayA('vib',{p:[VBO,EJB]}),gen:ayA('gen',{p:[GNG]}),ten:ayA('ten')};
 for(let i=0;i<10;i++){L['vie'+i]=ayP('vie',{n:1,sol:true,si:()=>MD().v.length>i,z:zEsf(0,0,0,1,SC,()=>{const q=MD().v,[x,a]=q[i]||[0,1e-4];return T1.makeScale(.40*(XP-X0)/Math.max(1,q.length),a+.0015,.3*a+.002).setPosition(x,YC,0)})});
  L['nod'+i]=ayP('nod',{n:2,sol:true,si:()=>MD().n.length>i,z:zEsf(0,0,0,.0065,SC,()=>T1.makeTranslation(MD().n[i]||0,YC,0))})}
 L.pol=ayP('pol',{p:[POL]});L.pes=ayP('pes',{p:[PEB]});
 L.tec=ayP('tec',{p:['b0','b1','b2']});L.ond=ayP('ond',{p:['b3']});L.amp=ayP('amp',{p:[KNB]});
 ayuda({R:{Generador:'gen',Generator:'gen'},AP,L,ini:AYINI});ayE(['cue'],true)}

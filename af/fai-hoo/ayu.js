/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={tub:['Muelle','Spring'],mas:['Masa colgada','Hanging mass'],bal:['Balanza','Balance'],fue:['Fuerzas','Forces']};
const AYX={
 mue:['tub',
  'Muelle',
  'Se quiere medir su constante elástica <i>k</i>, la fuerza que ejerce por unidad de alargamiento. Se obtiene del periodo con el que oscila la masa colgada. El tubo lo guía para que la oscilación sea vertical.',
  'Spring',
  'We want to measure its elastic constant <i>k</i>, the force it exerts per unit of extension. It is obtained from the period with which the hanging mass oscillates. The tube guides it so that the oscillation is vertical.'],
 ind:['tub',
  'Varilla con el índice',
  'Une el muelle con el portapesas y oscila con ellos. Su masa no está incluida en <i>m</i>, sino que forma parte de la masa adicional <i>m</i><sub>0</sub>, que se obtiene en la práctica junto con <i>k</i>.',
  'Rod with the pointer',
  'It joins the spring to the weight hanger and oscillates with them. Its mass is not included in <i>m</i>, but it is part of the additional mass <i>m</i><sub>0</sub>, which is obtained in the experiment together with <i>k</i>.'],
 esc:['tub',
  'Escala',
  'Da el alargamiento del muelle, en centímetros. En esta práctica no se usa, porque la constante <i>k</i> se obtiene del periodo y no del alargamiento.',
  'Scale',
  'It gives the extension of the spring, in centimetres. It is not used in this experiment, because the constant <i>k</i> is obtained from the period and not from the extension.'],
 otr:['tub',
  ['Muelle rojo',
   'Muelle azul'],
  ['Su constante es menor que la del azul, y por eso se mide con pesas de 10 g. Tócalo para colgarlo y medirla.',
   'Su constante es mayor que la del rojo, y por eso se mide con pesas de 20 g. Tócalo para colgarlo y medirla.'],
  ['Red spring',
   'Blue spring'],
  ['Its constant is smaller than that of the blue one, so it is measured with 10 g weights. Tap it to hang it and measure it.',
   'Its constant is larger than that of the red one, so it is measured with 20 g weights. Tap it to hang it and measure it.']],
 pes:['mas',
  'Pesas',
  'Forman, con el portapesas, la masa <i>m</i> que oscila. Se añaden de una en una, hasta cinco, y con cada masa se mide el periodo, para estudiar cómo depende de ella.',
  'Weights',
  'Together with the hanger, they make up the mass <i>m</i> that oscillates. They are added one by one, up to five, and the period is measured with each mass, to study how it depends on it.'],
 pe2:['mas',
  ['Pesas de 10 g',
   'Pesas de 20 g'],
  ['Se usan con el muelle rojo. Como su constante es menor, bastan pesas menores para que el periodo cambie lo suficiente de una medida a la siguiente.',
   'Se usan con el muelle azul. Como su constante es mayor, hacen falta pesas mayores para que el periodo cambie lo suficiente de una medida a la siguiente.'],
  ['10 g weights',
   '20 g weights'],
  ['They are used with the red spring. As its constant is smaller, smaller weights are enough for the period to change sufficiently from one measurement to the next.',
   'They are used with the blue spring. As its constant is larger, larger weights are needed for the period to change sufficiently from one measurement to the next.']],
 por:['mas',
  'Portapesas',
  'Sostiene las pesas y oscila con ellas, y por eso su masa está incluida en <i>m</i>. La primera medida se hace con el portapesas solo.',
  'Weight hanger',
  'It holds the weights and oscillates with them, so its mass is included in <i>m</i>. The first measurement is made with the hanger alone.'],
 bal:['',
  'Balanza',
  'Mide la masa <i>m</i> que oscila en cada paso, el portapesas con sus pesas. Se necesita para ver cómo depende de ella el periodo.',
  'Balance',
  'It measures the mass <i>m</i> that oscillates at each step, the hanger with its weights. It is needed to see how the period depends on it.'],
 cro:['',
  'Cronómetro',
  'Mide el tiempo <i>t</i><sub>20</sub> de veinte oscilaciones, con el que se calcula el periodo. Se toman veinte, y no una, para que influya menos el error de pararlo a mano. Se para tocándolo o con la barra espaciadora.',
  'Stopwatch',
  'It measures the time <i>t</i><sub>20</sub> of twenty oscillations, from which the period is calculated. Twenty are taken, and not one, to reduce the effect of stopping it by hand. Tap it or press the space bar to stop it.'],
 fpe:['fue',
  'Peso',
  'Es el de las pesas y el portapesas, <i>mg</i>. No cambia durante la oscilación. Lo que cambia es la fuerza del muelle.',
  'Weight',
  'It is that of the weights and the hanger, <i>mg</i>. It does not change during the oscillation. What changes is the force of the spring.'],
 fmu:['fue',
  'Fuerza del muelle',
  'Es proporcional al alargamiento, y es mayor que el peso por debajo de la posición de equilibrio y menor por encima. Esa diferencia es la fuerza recuperadora que produce la oscilación.',
  'Force of the spring',
  'It is proportional to the extension, and it is larger than the weight below the equilibrium position and smaller above it. That difference is the restoring force that produces the oscillation.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa. D.k: el tubo que cuelga ----- */
{const L={},vF=()=>AG.visible&&!D.tr,
 AP={tub:ayA('mue',{p:()=>TUB[D.k].g}),mas:ayA('mas'),bal:ayA('bal',{p:[BAL.g]}),cro:ayCro(CRO),fue:ayA('fue')};
 L.ind=ayP('ind',{p:()=>TUB[D.k].S});L.esc=ayP('esc',{p:()=>TUB[D.k].E});
 // el que espera en la mesa: el rojo o el azul
 L.otr=ayP('otr',{p:()=>TUB[1-D.k].g,i:()=>1-D.k});
 L.por=ayP('por',{p:[PB]});
 // los dos juegos de pesas: el del muelle que cuelga y el otro
 PEW.forEach((f,k)=>{const a=AYX.pes,b=AYX.pe2;L['pe'+k]={a:'mas',p:f.map(q=>q.B),i:()=>k===D.k?0:1,t:ayT([a[1],b[1][k]],[a[3],b[3][k]]),d:ayD([a[2],b[2][k]],[a[4],b[4][k]]),v:()=>k?'20 g':'10 g'}});
 for(const [k,q] of Object.entries(ayBal(BAL)))L[k]=Object.assign(q,{t:ayD(...q.t),d:ayD(...q.d)});
 ayCrB(L);L.tue=Object.assign({a:'tub',p:()=>TUB[D.k].g,z:zCaja(-.0092,.0092,-HT.T0+.0004,-HT.T0+.0062,-.0092,.0092,()=>TUB[D.k].g)},AYD('Tuerca del cero','Zero nut','Ajusta el cero de la escala cuando no cuelga nada. En esta práctica no hace falta, porque lo que se mide es el periodo.','It adjusts the zero of the scale when nothing is hanging. It is not needed in this experiment, because what is measured is the period.'));
 L.fpe=ayP('fpe',{p:[A_W],si:vF});L.fmu=ayP('fmu',{p:[A_T],si:vF});
 ayuda({R:{Cronómetro:'cro',Stopwatch:'cro',Balanza:'bal',Balance:'bal',Oscila:'cro',Oscilla:'cro'},AP,L,ini:AYINI});ayE(['fpe','fmu'])}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
[[],"Muelle","Elige el muelle que se cuelga. El azul es más rígido que el rojo, y con él la misma masa oscila más deprisa. Se usa el mismo en toda la práctica.","Spring","It chooses the spring that is hung. The blue one is stiffer than the red one, and with it the same mass oscillates faster. The same one is used during the whole experiment.",{seg:0,ref:"tub"}],
["Pesas","Pesas","Pone o quita pesas en el portapesas, de 10 g con el muelle rojo y de 20 g con el azul. Cuanto mayor es la masa, <i>m</i>, mayor es el periodo. Cada valor da un punto de la recta de <i>T</i>² frente a <i>m</i>.","Weights","It adds or removes weights on the hanger, of 10 g with the red spring and of 20 g with the blue one. The larger the mass, <i>m</i>, the longer the period. Each value gives one point of the straight line of <i>T</i>² against <i>m</i>.",{ref:"por"}],
[["Pesar", "Colgar"],"Pesar","Lleva el portapesas con sus pesas a la balanza, para leer su masa, <i>m</i>. «Colgar» lo devuelve al muelle.","Weigh","It takes the hanger with its weights to the balance, to read their mass, <i>m</i>. “Hang” puts it back on the spring.",{ref:"bal"}],
[["Bajar y soltar", "Volver a empezar"],"Bajar y soltar","La mano baja un poco las pesas y las suelta. El muelle oscila, y el cronómetro arranca solo. Al volver a pulsarlo, las pesas quedan otra vez en reposo.","Pull and release","The hand pulls the weights down a little and releases them. The spring oscillates, and the stopwatch starts by itself. Pressing it again leaves the weights at rest.",{ref:"por"}],
[["Parar", "Continuar"],"Pausa","Detiene la oscilación y el cronómetro, y los pone otra vez en marcha en el mismo punto. No afecta a la medida.","Pause","It stops the oscillation and the stopwatch, and sets them going again from the same point. It does not affect the measurement."],
[["Marcha", "Paro"],"Marcha y paro","Pone en marcha el cronómetro y lo detiene, también con la barra espaciadora. Arranca solo al soltar, y hay que pararlo al contar veinte oscilaciones.","Start and stop","It starts and stops the stopwatch, also with the space bar. It starts by itself on release, and it has to be stopped after counting twenty oscillations.",{ref:"cro"}],
["A cero","A cero","Borra el tiempo del cronómetro, para empezar otra medida.","Reset","It clears the time of the stopwatch, to start another measurement.",{ref:"cro"}]]);

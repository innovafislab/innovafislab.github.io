/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={pen:['Péndulos','Pendulums'],cin:['Cinta métrica','Tape measure'],aco:['Acoplamiento','Coupling'],fue:['Fuerzas','Forces']};
const AYX={
 pen:['',
  'Péndulos 1 y 2',
  ['Son iguales, con pesas de 50 g. Al separarlos hacia el mismo lado oscilan juntos: es el modo en fase, y su frecuencia angular <i>ω</i><sub>1</sub> es prácticamente la de un péndulo libre de longitud <i>L</i>.',
   'Son iguales, con pesas de 50 g. Al separarlos hacia lados opuestos oscilan en el modo en oposición. El hilo que los une añade una fuerza recuperadora, y la frecuencia angular <i>ω</i><sub>2</sub> es mayor que <i>ω</i><sub>1</sub>.',
   'Son iguales, con pesas de 50 g. Al separar solo el 1 se excitan los dos modos a la vez. Como sus frecuencias son distintas, la oscilación pasa de un péndulo al otro y vuelve: son los batidos.'],
  'Pendulums 1 and 2',
  ['They are identical, with 50 g weights. Displaced to the same side, they oscillate together: this is the in-phase mode, and its angular frequency <i>ω</i><sub>1</sub> is practically that of a free pendulum of length <i>L</i>.',
   'They are identical, with 50 g weights. Displaced to opposite sides, they oscillate in the antiphase mode. The thread that joins them adds a restoring force, and the angular frequency <i>ω</i><sub>2</sub> is larger than <i>ω</i><sub>1</sub>.',
   'They are identical, with 50 g weights. Displacing only number 1 excites both modes at once. As their frequencies are different, the oscillation passes from one pendulum to the other and back: these are the beats.']],
 gan:['pen',
  'Punto de suspensión',
  'Desde él se mide la longitud <i>L</i> del péndulo, hasta el centro de la pesa. De <i>L</i> depende la frecuencia del modo en fase, <i>ω</i><sub>1</sub> ≃ √(<i>g</i>/<i>L</i>).',
  'Point of suspension',
  'The length <i>L</i> of the pendulum is measured from it to the centre of the weight. The frequency of the in-phase mode depends on <i>L</i>, <i>ω</i><sub>1</sub> ≃ √(<i>g</i>/<i>L</i>).'],
 uve:['aco',
  'Hilo de acoplamiento',
  'Forma una V. En el modo en fase no se deforma, y no influye. En oposición la V se abre y se cierra: la masa <i>M</i> sube y baja, y aparece una fuerza entre los dos péndulos que aumenta la frecuencia.',
  'Coupling thread',
  'It forms a V. In the in-phase mode it keeps its shape and has no influence. In the antiphase mode the V opens and closes: the mass <i>M</i> goes up and down, and a force between the pendulums raises the frequency.'],
 nud:['aco',
  'Nudo',
  'Punto en el que el hilo de acoplamiento se ata al péndulo, a la misma altura en los dos. De esa altura depende la constante <i>c</i> de la ecuación <i>ω</i><sub>2</sub><sup>2</sup> = <i>ω</i><sub>1</sub><sup>2</sup> + <i>cM</i>. No hay que tocarlo.',
  'Knot',
  'Point where the coupling thread is tied to the pendulum, at the same height in both. The constant <i>c</i> of the equation <i>ω</i><sub>2</sub><sup>2</sup> = <i>ω</i><sub>1</sub><sup>2</sup> + <i>cM</i> depends on that height. It must not be touched.'],
 mas:['aco',
  'Masa <i>M</i>',
  'Tensa el hilo de acoplamiento: cuanto mayor es, más fuerte es el acoplamiento. Es la del portapesas, 10 g, más la de sus pesas. En la parte B se mide <i>ω</i><sub>2</sub> con cuatro valores, de 30 a 60 g.',
  'Mass <i>M</i>',
  'It tightens the coupling thread: the larger it is, the stronger the coupling. It is that of the hanger, 10 g, plus that of its weights. In part B, <i>ω</i><sub>2</sub> is measured with four values, from 30 to 60 g.'],
 cin:['',
  'Cinta métrica',
  'Mide la longitud <i>L</i> de los péndulos, que son iguales, desde el punto de suspensión, que es el cero de la cinta, hasta el centro de la pesa. Con «Medir <i>L</i>» los péndulos se dejan en reposo y la cinta se pone junto al 1. Sus divisiones son de 1 mm.',
  'Tape measure',
  'It measures the length <i>L</i> of the pendulums, which are identical, from the point of suspension, which is the zero of the tape, to the centre of the weight. With “Measure <i>L</i>” the pendulums are left at rest and the tape is placed next to number 1. Its divisions are 1 mm.'],
 cro:['',
  'Cronómetro',
  ['Mide el tiempo <i>t</i><sub>10</sub> de diez oscilaciones, con el que se calcula la frecuencia del modo. Se toman diez, y no una, para que influya menos el error de pararlo a mano. Se pone en marcha al soltar los péndulos.',
   'Mide el tiempo <i>t</i><sub>10</sub> de diez oscilaciones, con el que se calcula la frecuencia del modo. Se toman diez, y no una, para que influya menos el error de pararlo a mano. Se pone en marcha al soltar los péndulos.',
   'Mide el periodo de batido <i>T</i><sub>b</sub>, el tiempo entre dos paradas seguidas del péndulo 1. En este caso se pone en marcha y se para a mano, tocándolo o con la barra espaciadora.'],
  'Stopwatch',
  ['It measures the time <i>t</i><sub>10</sub> of ten oscillations, which gives the frequency of the mode. Ten are taken, and not one, to reduce the effect of stopping it by hand. It starts when the pendulums are released.',
   'It measures the time <i>t</i><sub>10</sub> of ten oscillations, which gives the frequency of the mode. Ten are taken, and not one, to reduce the effect of stopping it by hand. It starts when the pendulums are released.',
   'It measures the beat period <i>T</i><sub>b</sub>, the time between two consecutive stops of pendulum 1. In this case it is started and stopped by hand, by tapping it or with the space bar.']],
 lon:['pen',
  'Longitud <i>L</i>',
  'Distancia del punto de suspensión al centro de la pesa, medida con la cinta métrica. De ella depende la frecuencia del modo en fase.',
  'Length <i>L</i>',
  'Distance from the point of suspension to the centre of the weight, measured with the tape measure. The frequency of the in-phase mode depends on it.'],
 pso:['fue',
  'Fuerza recuperadora del peso',
  'Es la componente del peso que devuelve cada péndulo a su posición de equilibrio, proporcional a la separación. En el modo en fase es la única que interviene en la oscilación.',
  'Restoring force of the weight',
  'It is the component of the weight that returns each pendulum to its equilibrium position, proportional to the displacement. In the in-phase mode it is the only one involved in the oscillation.'],
 fhi:['fue',
  'Fuerza de acoplamiento',
  'Es la que ejerce cada péndulo sobre el otro a través del hilo. En el modo en fase es nula. En oposición se suma a la del peso, y por eso <i>ω</i><sub>2</sub> es mayor que <i>ω</i><sub>1</sub>. Está dibujada cuatro veces mayor.',
  'Coupling force',
  'It is the one each pendulum exerts on the other through the thread. It is zero in the in-phase mode. In the antiphase mode it adds to that of the weight, so <i>ω</i><sub>2</sub> is larger than <i>ω</i><sub>1</sub>. It is drawn four times larger.'],
 equ:['fue',
  'Posición de equilibrio',
  'Desde ella se miden las separaciones. En equilibrio los péndulos no quedan verticales, porque el hilo de acoplamiento tira de los dos hacia dentro.',
  'Equilibrium position',
  'The displacements are measured from it. In equilibrium the pendulums are not vertical, because the coupling thread pulls both of them inwards.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa. En metros. S.m: cómo se sueltan ----- */
{const L={},vF=()=>AG.visible,mo=()=>S.m-1,
 // una pesa: su disco y su varilla, desde el gancho
 PZ=g=>[zCil('y',-PO5.c-PO5.h/2,-PO5.c+PO5.h/2,PO5.R,0,0,g),zCil('y',-PO5.c+PO5.h/2,0,.0030,0,0,g)],
 // los dos péndulos: sus hilos y sus pesas, cada uno en su marco
 AP={pen:ayA('pen',{sol:true,i:mo,z:[0,1].flatMap(i=>[ayH(LA,HA[i].g),ayH(LB,HB[i].g),...PZ(ORO[i].g)])}),aco:ayA('aco'),cin:ayA('cin',{p:[CTA.T,CTA.H,CTA.K]}),cro:ayCro(CRO,{i:mo}),fue:ayA('fue')};
 for(const i of[0,1]){const x=i?.160:-.160,g=(i?1:-1)*DG/2;L['gan'+i]=ayP('gan',{p:[i?SOD:SOI],z:zCaja(g-.030,g+.030,YS-.012,YS+.022,-.030,.020,SC),s:zCaja(x-.075,x+.075,YC-.035,YC+.035,ZV-.025,ZV+.045,SC)});L['nud'+i]=ayP('nud',{n:2,sol:true,z:zEsf(0,0,0,.0065,NU[i].g)});
  L['pso'+i]=ayP('pso',{p:[F1_[i]],si:vF});L['fhi'+i]=ayP('fhi',{p:[F2_[i]],si:()=>vF()&&S.m>1});L['equ'+i]=ayP('equ',{sol:true,z:zHilo([[0,-.075,0],[0,.075,0]],.0008,EQL[i]),si:vF})}
 L.uve=ayP('uve',{sol:true,z:HV.map(h=>ayH(LV,h.g))});L.mas=ayP('mas',{p:[POR.B,...PES.map(q=>q.B)],v:()=>S.M+' g'});L.lon=ayP('lon',{p:[COT.g],si:vF});
 ayCrB(L);ayuda({R:{Péndulo:'pen',Pendulum:'pen',Cronómetro:'cro',Stopwatch:'cro','Cinta métrica':'cin','Tape measure':'cin'},AP,L,ini:AYINI});ayE(['lon',...[0,1].flatMap(i=>['pso'+i,'fhi'+i])])}
// los mandos del panel (tfe_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
['En fase','En fase','Separa los dos péndulos lo mismo hacia el mismo lado y los suelta a la vez. Así oscilan en el primer modo normal, en el que el hilo que los une no se deforma, y se mide su frecuencia, <i>ω</i><sub>1</sub>.','In phase','It moves the two pendulums by the same amount to the same side and releases them together. They then oscillate in the first normal mode, in which the thread that joins them keeps its shape, and its frequency, <i>ω</i><sub>1</sub>, is measured.',{ref:'pen'}],
['En oposición','En oposición','Separa los dos péndulos lo mismo hacia lados opuestos y los suelta a la vez. Así oscilan en el segundo modo normal, en el que el hilo tira de los dos, y se mide su frecuencia, <i>ω</i><sub>2</sub>, que es mayor.','Antiphase','It moves the two pendulums by the same amount to opposite sides and releases them together. They then oscillate in the second normal mode, in which the thread pulls on both, and its frequency, <i>ω</i><sub>2</sub>, which is higher, is measured.',{ref:'pen'}],
['Solo el 1','Solo el 1','Separa solo el péndulo 1 y sujeta el 2 en reposo hasta que los suelta. Se excitan los dos modos a la vez y la energía pasa de un péndulo al otro y vuelve. Sirve para medir el periodo de esos batidos, <i>T</i><sub>b</sub>.','Only 1','It moves only pendulum 1 and holds number 2 at rest until they are released. Both modes are excited at once, and the energy passes from one pendulum to the other and back. It is used to measure the period of those beats, <i>T</i><sub>b</sub>.',{ref:'pen'}],
['Masa','Masa <i>M</i>','Pone o quita pesas en el portapesas del centro. Cuanto mayor es <i>M</i>, más tenso está el hilo y con más fuerza tira cada péndulo del otro, así que <i>ω</i><sub>2</sub> aumenta. <i>ω</i><sub>1</sub> casi no cambia.','Mass <i>M</i>','It adds or removes weights on the hanger at the centre. The larger <i>M</i> is, the tighter the thread and the stronger the pull of each pendulum on the other, so <i>ω</i><sub>2</sub> increases. <i>ω</i><sub>1</sub> hardly changes.',{ref:'mas'}],
['Soltar','Soltar','Vuelve a separar los péndulos como indica la casilla de arriba, los suelta a la vez y pone el cronómetro a cero. Sirve para repetir la medida.','Release','It moves the pendulums again as the box above says, releases them together and sets the stopwatch to zero. It is used to repeat the measurement.'],
[['Parar','Continuar','Pause','Continue'],'Pausa','Detiene todo, los péndulos y el cronómetro, y lo pone otra vez en marcha en el mismo punto. No afecta a la medida.','Pause','It stops everything, the pendulums and the stopwatch, and sets it going again from the same point. It does not affect the measurement.'],
[['Medir','Guardar','Measure','Put'],'Medir <i>L</i>','Deja los péndulos en reposo y pone la cinta junto al 1 para medir <i>L</i>, del punto de suspensión al centro de la pesa dorada. La lectura se ve ampliada en el recuadro. Al volver a pulsarlo, la cinta se guarda.','Measure <i>L</i>','It leaves the pendulums at rest and places the tape next to number 1 to measure <i>L</i>, from the point of suspension to the centre of the golden weight. The reading is enlarged in the inset. Pressing it again puts the tape away.',{ref:'cin'}],
[['Marcha','Paro'],'Marcha y paro','Pone en marcha el cronómetro y lo detiene. Con los dos modos arranca solo al soltar los péndulos, y hay que pararlo al contar diez oscilaciones. Con «Solo el 1» se maneja entero a mano.','Start and stop','It starts and stops the stopwatch. With the two modes it starts by itself when the pendulums are released, and it has to be stopped after counting ten oscillations. With “Only 1” it is operated entirely by hand.',{ref:'cro'}],
['A cero','A cero','Borra el tiempo del cronómetro, para empezar otra medida.','Reset','It clears the time of the stopwatch, to start another measurement.',{ref:'cro'}]]);

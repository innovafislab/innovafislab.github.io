/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={pen:['Péndulo','Pendulum'],cin:['Cinta métrica','Tape measure'],reg:['Regla','Ruler'],pue:['Puerta fotoeléctrica','Light gate'],fue:['Fuerzas','Forces']};
const AYX={
 bol:['pen',
  'Esfera',
  'Es la masa que oscila, y la longitud <i>L</i> del péndulo se mide hasta su centro. Es pequeña y densa para aproximarse a un péndulo simple: toda la masa en un punto y un rozamiento con el aire despreciable.',
  'Sphere',
  'It is the oscillating mass, and the length <i>L</i> of the pendulum is measured to its centre. It is small and dense to come close to a simple pendulum: all the mass at one point and negligible air resistance.'],
 hil:['pen',
  'Hilo',
  'Su longitud <i>L</i> es lo que se varía en la parte A: con cada valor se mide el periodo, y de esa dependencia se obtiene <i>g</i>. Es ligero y apenas se estira, para que <i>L</i> no varíe durante la oscilación.',
  'Thread',
  'Its length <i>L</i> is what is varied in part A: the period is measured with each value, and <i>g</i> is obtained from that dependence. It is light and hardly stretches, so that <i>L</i> does not vary during the oscillation.'],
 pla:['pen',
  'Punto de suspensión',
  'Dos placas sujetan el hilo y fijan el punto alrededor del que gira el péndulo, desde el que se mide la longitud <i>L</i>. El hilo sobrante se recoge a un lado y no cuenta en esa longitud.',
  'Point of suspension',
  'Two plates grip the thread and fix the point about which the pendulum turns, from which the length <i>L</i> is measured. The spare thread is gathered to one side and does not count in that length.'],
 cin:['',
  'Cinta métrica',
  'Mide la longitud <i>L</i> del péndulo, desde el punto donde se fija el hilo, que es el cero de la cinta, hasta el centro de la esfera. Con «Medir <i>L</i>» la esfera se deja en reposo, para que el hilo quede vertical. Sus divisiones son de 1 mm.',
  'Tape measure',
  'It measures the length <i>L</i> of the pendulum, from the point where the thread is fixed, which is the zero of the tape, to the centre of the sphere. With “Measure <i>L</i>” the sphere is left at rest, so that the thread hangs vertically. Its divisions are 1 mm.'],
 reg:['',
  'Regla',
  'Mide la separación <i>x</i> desde la que se suelta la esfera. Con «Medir <i>x</i>» se sujeta horizontal, con el cero en la vertical del punto de suspensión, y se lee a la altura del centro de la esfera. Sus divisiones son de 1 mm.',
  'Ruler',
  'It measures the displacement <i>x</i> from which the sphere is released. With “Measure <i>x</i>” it is held horizontally, with its zero on the vertical through the point of suspension, and is read level with the centre of the sphere. Its divisions are 1 mm.'],
 pue:['',
  'Puerta fotoeléctrica',
  'Mide el periodo sin el error de parar un cronómetro a mano. La esfera corta un haz de luz entre sus dos brazos cada vez que pasa por el punto más bajo, y el contador mide el tiempo entre esos cortes.',
  'Light gate',
  'It measures the period without the error of stopping a stopwatch by hand. The sphere cuts a beam of light between its two arms on each pass through the lowest point, and the counter measures the time between cuts.'],
 haz:['pue',
  'Haz de luz',
  'Une los dos brazos de la puerta, a la altura de la esfera en reposo. Cuando la esfera lo corta, el contador registra su paso por el punto más bajo. Es infrarrojo y no se ve: el recuadro lo muestra en rojo.',
  'Light beam',
  'It joins the two arms of the gate, level with the sphere at rest. When the sphere cuts it, the counter records its passage through the lowest point. It is infrared and invisible: the inset shows it in red.'],
 lcd:['pue',
  'Contador',
  'Da el periodo de cada oscilación, en segundos. En la parte A se anotan cinco con cada longitud, y su media es <i>T</i><sub>0</sub>. En la parte B se anota el primero de cada medida.',
  'Counter',
  'It gives the period of each oscillation, in seconds. In part A, five are written down for each length, and their mean is <i>T</i><sub>0</sub>. In part B, the first one of each measurement is written down.'],
 mod:['pue',
  'Conmutador',
  'Elige lo que mide la puerta. En esta práctica, la última posición: una oscilación completa. Como en cada una la esfera pasa dos veces por el punto más bajo, se mide del primer corte del haz al tercero.',
  'Selector switch',
  'It selects what the gate measures. Here, the last position: one complete oscillation. As the sphere passes twice through the lowest point in each one, the time goes from the first cut of the beam to the third.'],
 ang:['fue',
  'Amplitud <i>θ</i><sub>0</sub> y separación <i>x</i>',
  '<i>θ</i><sub>0</sub> es el ángulo del hilo con la vertical al soltar la esfera. Se calcula con sen <i>θ</i><sub>0</sub> = <i>x</i>/<i>L</i> a partir de la separación horizontal <i>x</i>, que se mide con la regla.',
  'Amplitude <i>θ</i><sub>0</sub> and displacement <i>x</i>',
  '<i>θ</i><sub>0</sub> is the angle of the thread with the vertical when the sphere is released. It is calculated with sin <i>θ</i><sub>0</sub> = <i>x</i>/<i>L</i> from the horizontal displacement <i>x</i>, which is measured with the ruler.'],
 fpe:['fue',
  'Peso',
  'Es constante y vertical. Su componente perpendicular al hilo devuelve la esfera hacia el punto más bajo: es la fuerza recuperadora que produce la oscilación.',
  'Weight',
  'It is constant and vertical. Its component perpendicular to the thread returns the sphere towards the lowest point: it is the restoring force that produces the oscillation.'],
 ften:['fue',
  'Tensión del hilo',
  'Obliga a la esfera a moverse por un arco de radio <i>L</i>. Es máxima en el punto más bajo, donde compensa el peso y además proporciona la fuerza centrípeta.',
  'Tension of the thread',
  'It makes the sphere move along an arc of radius <i>L</i>. It is largest at the lowest point, where it balances the weight and also provides the centripetal force.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa. De la puerta, en milímetros y en su marco (PUE) ----- */
{const L={},G=(...b)=>ayC(...b,PUE),Y0=V3(0,-1,0),qH=new THREE.Quaternion(),vF=()=>AG.visible&&!GEOM.g.visible,
 AP={pue:ayA('pue',{p:[PUE]}),pen:ayA('pen'),fue:ayA('fue'),cin:ayA('cin',{p:[CTA.T,CTA.H,CTA.K]}),reg:ayA('reg',{p:[REG]})};
 // el punto de suspensión: las placas y, a un lado, el hilo sobrante
 L.pla=ayP('pla',{p:[SOP],z:zCaja(-.030,.012,PY-.004,PY+.052,-.027,.027,SC)});L.sob=ayP('pla',{p:[SOB.B||SOB],n:1});
 // el hilo: de donde asoma a la esfera
 L.hil=ayP('hil',{sol:true,z:zHilo([[0,0,0],[0,-1,0]],.0015,PEN,()=>{const p=BOL.position,l=p.length();return new THREE.Matrix4().compose(V3(0,0,0),qH.setFromUnitVectors(Y0,V3(p.x/l,p.y/l,p.z/l)),V3(l,l,l))})});
 L.bol=ayP('bol',{p:[BB]});
 L.haz=ayP('haz',{sol:true,z:G(-35,35,-2,2,-2,2)});L.lcd=ayP('lcd',{p:[PUE],z:G(-75,-42.2,-33.5,-18.6,-14,20)});L.mod=ayP('mod',{p:['pfm']});
 // el pulsador y, por detrás, los bornes, con sus clavijas
 L.pfr=Object.assign({a:'pue',p:'pfr'},AYD('Pulsador «A cero»','“A cero” (reset) button','Borra la lectura y deja la puerta lista para otra medida. En la simulación borra también la lista de periodos.','It clears the reading and leaves the gate ready for another measurement. In the simulation it also clears the list of periods.'));
 {const z=k=>zCaja(-.0080,.0080,-.0080,.0080,-.0006,.0500,PUE,pnSock(PNS[k]));L.pdc=Object.assign(ayQ('pue',AYPF.dc),{z:[z('mas'),z('men')]});L.psa=Object.assign(ayQ('pue',AYPF.sal),{z:z('sal')});L.pdi=Object.assign(ayQ('pue',AYPF.dis),{z:z('dis')})}

 L.ang=ayP('ang',{p:[GEOM.g],si:()=>AG.visible&&GEOM.g.visible});L.fpe=ayP('fpe',{p:[A_W],si:vF});L.ften=ayP('ften',{p:[A_T],si:vF});
 ayuda({R:{'La puerta':'haz','The gate':'haz','Cinta métrica':'cin','Tape measure':'cin',Regla:'reg',Ruler:'reg',Periodos:'lcd',Periods:'lcd'},AP,L,ini:AYINI});ayE(['ang','fpe','ften'])}

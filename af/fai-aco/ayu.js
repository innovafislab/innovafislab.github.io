/* ================= la ayuda: qué papel tiene cada cosa en esta práctica ================= */
// La pinta common/tfe_ayu.js (cómo se escribe y con qué criterio, en tfe_ayu.md). AYA: los aparatos. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; donde hay una lista, i() dice cuál toca
const AYA={pen:['Péndulos','Pendulums'],aco:['Acoplamiento','Coupling'],fue:['Fuerzas','Forces']};
const AYX={
 pen:['',
  'Péndulos 1 y 2',
  ['Son iguales, con pesas de 50 g. Al separarlos hacia el mismo lado oscilan juntos: es el modo en fase, y su frecuencia angular <i>ω</i><sub>1</sub> es prácticamente la de un péndulo libre de longitud <i>L</i>.',
   'Son iguales, con pesas de 50 g. Al separarlos hacia lados opuestos oscilan en el modo en oposición. El hilo que los une añade una fuerza recuperadora, y la frecuencia angular <i>ω</i><sub>2</sub> es mayor que <i>ω</i><sub>1</sub>.',
   'Son iguales, con pesas de 50 g. Al separar solo el 1 se excitan los dos modos a la vez. Como sus frecuencias son distintas, la oscilación pasa de un péndulo al otro y vuelve: son los batidos.'],
  'Pendulums 1 and 2',
  ['They are identical, with 50 g weights. Displaced to the same side, they oscillate together: this is the in-phase mode, and its angular frequency <i>ω</i><sub>1</sub> is practically that of a free pendulum of length <i>L</i>.',
   'They are identical, with 50 g weights. Displaced to opposite sides, they oscillate in the out-of-phase mode. The string that joins them adds a restoring force, and the angular frequency <i>ω</i><sub>2</sub> is larger than <i>ω</i><sub>1</sub>.',
   'They are identical, with 50 g weights. Displacing only number 1 excites both modes at once. As their frequencies are different, the oscillation passes from one pendulum to the other and back: these are the beats.']],
 gan:['pen',
  'Punto de suspensión',
  'Desde él se mide la longitud <i>L</i> del péndulo, hasta el centro de la pesa. De <i>L</i> depende la frecuencia del modo en fase, <i>ω</i><sub>1</sub> ≃ √(<i>g</i>/<i>L</i>).',
  'Point of suspension',
  'The length <i>L</i> of the pendulum is measured from it to the centre of the weight. The frequency of the in-phase mode depends on <i>L</i>, <i>ω</i><sub>1</sub> ≃ √(<i>g</i>/<i>L</i>).'],
 uve:['aco',
  'Hilo de acoplamiento',
  'Forma una V. En el modo en fase no se deforma, y no influye. En oposición la V se abre y se cierra: la masa <i>M</i> sube y baja, y aparece una fuerza entre los dos péndulos que aumenta la frecuencia.',
  'Coupling string',
  'It forms a V. In the in-phase mode it keeps its shape and has no influence. In the out-of-phase mode the V opens and closes: the mass <i>M</i> goes up and down, and a force between the pendulums raises the frequency.'],
 nud:['aco',
  'Nudo',
  'Punto en el que el hilo de acoplamiento se ata al péndulo, a la misma altura en los dos. De esa altura depende la constante <i>c</i> de la ecuación <i>ω</i><sub>2</sub><sup>2</sup> = <i>ω</i><sub>1</sub><sup>2</sup> + <i>cM</i>. No hay que tocarlo.',
  'Knot',
  'Point where the coupling string is tied to the pendulum, at the same height in both. The constant <i>c</i> of the equation <i>ω</i><sub>2</sub><sup>2</sup> = <i>ω</i><sub>1</sub><sup>2</sup> + <i>cM</i> depends on that height. It must not be touched.'],
 mas:['aco',
  'Masa <i>M</i>',
  'Tensa el hilo de acoplamiento: cuanto mayor es, más fuerte es el acoplamiento. Es la del portapesas, 10 g, más la de sus pesas. En la parte B se mide <i>ω</i><sub>2</sub> con cuatro valores, de 30 a 60 g.',
  'Mass <i>M</i>',
  'It tightens the coupling string: the larger it is, the stronger the coupling. It is that of the hanger, 10 g, plus that of its weights. In part B, <i>ω</i><sub>2</sub> is measured with four values, from 30 to 60 g.'],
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
  'It is the one each pendulum exerts on the other through the string. It is zero in the in-phase mode. In the out-of-phase mode it adds to that of the weight, so <i>ω</i><sub>2</sub> is larger than <i>ω</i><sub>1</sub>. It is drawn four times larger.'],
 equ:['fue',
  'Posición de equilibrio',
  'Desde ella se miden las separaciones. En equilibrio los péndulos no quedan verticales, porque el hilo de acoplamiento tira de los dos hacia dentro.',
  'Equilibrium position',
  'The displacements are measured from it. In equilibrium the pendulums are not vertical, because the coupling string pulls both of them inwards.']};
//@@FILE fai_ayt.js
/* ----- dónde está cada cosa. En metros. S.m: cómo se sueltan ----- */
{const L={},vF=()=>AG.visible,mo=()=>S.m-1,
 // una pesa: su disco y su varilla, desde el gancho
 PZ=g=>[zCil('y',-PO5.c-PO5.h/2,-PO5.c+PO5.h/2,PO5.R,0,0,g),zCil('y',-PO5.c+PO5.h/2,0,.0030,0,0,g)],
 // los dos péndulos: sus hilos y sus pesas, cada uno en su marco
 AP={pen:ayA('pen',{sol:true,i:mo,z:[0,1].flatMap(i=>[ayH(LA,HA[i].g),ayH(LB,HB[i].g),...PZ(ORO[i].g)])}),aco:ayA('aco'),cro:ayCro(CRO,{i:mo}),fue:ayA('fue')};
 for(const i of[0,1]){const x=i?.160:-.160,g=(i?1:-1)*DG/2;L['gan'+i]=ayP('gan',{p:[i?SOD:SOI],z:zCaja(g-.030,g+.030,YS-.012,YS+.022,-.030,.020,SC),s:zCaja(x-.075,x+.075,YC-.035,YC+.035,ZV-.025,ZV+.045,SC)});L['nud'+i]=ayP('nud',{n:2,sol:true,z:zEsf(0,0,0,.0065,NU[i].g)});
  L['pso'+i]=ayP('pso',{p:[F1_[i]],si:vF});L['fhi'+i]=ayP('fhi',{p:[F2_[i]],si:()=>vF()&&S.m>1});L['equ'+i]=ayP('equ',{sol:true,z:zHilo([[0,-.075,0],[0,.075,0]],.0008,EQL[i]),si:vF})}
 L.uve=ayP('uve',{sol:true,z:HV.map(h=>ayH(LV,h.g))});L.mas=ayP('mas',{p:[POR.B,...PES.map(q=>q.B)],v:()=>S.M+' g'});L.lon=ayP('lon',{p:[COT.g],si:vF});
 ayuda({R:{Péndulo:'pen',Pendulum:'pen',Cronómetro:'cro',Stopwatch:'cro'},AP,L,ini:AYINI});ayE(['lon',...[0,1].flatMap(i=>['pso'+i,'fhi'+i])])}

/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const Ri='<i>R</i><sub>i</sub>',I='<i>I</i>',V='<i>V</i>',
 // un reóstato: el aparato, su cursor y los dos bornes por los que pasa la corriente
 reo=(k,O,n,d)=>{const q=O.q,b=j=>zCil('z',-q.hu-.0004,-q.hu+(O.cl[j]?.0400:.0060),.0096,q[j][0],q[j][1],O.g);return {AP:{[k]:{n,p:[O.g],d}},L:{
  [k+'cu']:{a:k,p:[k+'c'],t:'Cursor',d:'Arrástralo para cambiar la intensidad que da la pila. Cuanto más lejos está de los bornes, más resistencia hay en el circuito y menos intensidad pasa.'},
  [k+'bo']:{a:k,p:[O.B],z:[b('c'),b('e')],t:'Bornes que se usan',d:'La corriente entra por uno y sale por el otro. Entre los dos recorre solo un trozo del hilo, el que fija el cursor: por eso al moverlo cambia la resistencia.'},
  [k+'bt']:{a:k,p:[O.B],z:b('t'),t:'Borne libre',d:NOU}}}},
 // una pinza de cocodrilo, desde donde muerde hasta donde sale su cable
 pin=(O,...N)=>N.map(k=>{const e=O.cl[k];return zHilo([e.p.clone().addScaledVector(e.d,-PZL-.0015).toArray(),e.p.toArray()],.0090,O.g)}),mpi=[PIM.qui,M.blk2,...['r','b','k'].map(c=>CLC[c][0])],
 pi=(j,N,t,d)=>({a:'pil',p:[PIL[j].B],mat:mpi,z:pin(PIL[j],...N),si:()=>S.bat===j,t,d}),le=(s,t,d)=>({a:'pil',p:[PT.B],mat:PIM.len,z:zCaja(s*.0020,s*.0700,.0600,.1200,-.0200,.0200,PT.g),si:()=>!S.bat,t,d}),co=(s,t,d)=>({a:'pil',p:[P9V.B],z:zCil('y',P9.h+.0008,P9.h+.0052,.0056,s*.00635,0,P9V.g),si:()=>!!S.bat,t,d}),
 CI='Sacan de la pila la intensidad '+I+' que recorre los reóstatos y el amperímetro.',CV='Llevan al voltímetro la tensión '+V+'. Van en los bornes de la pila y no en otro punto del circuito, porque lo que se quiere ver es cuánto baja la tensión de la pila.',
 MA='De aquí sale la corriente hacia los reóstatos. La tensión '+V+' que se anota es la que hay entre este polo y el otro.',ME='Aquí vuelve la corriente, después de pasar por los reóstatos y el amperímetro.';
ayuda(ayU({AP:{pil:{n:'Pila'},cab:{n:'Cables'}},L:{
 pe:{a:'pil',gen:true,p:()=>PT.g,si:()=>!S.bat,t:'Pila de petaca',d:'Es lo que se estudia: se buscan su fuerza electromotriz <i>ε</i> y su resistencia interna '+Ri+'. Cuanta más corriente da, menos tensión queda entre sus bornes, y de esa bajada se obtienen las dos.'},
 p9:{a:'pil',gen:true,p:()=>P9V.g,si:()=>!!S.bat,t:'Pila de 9 V',d:'La otra pila que se puede estudiar. Con las mismas medidas se obtienen su fuerza electromotriz <i>ε</i> y su resistencia interna '+Ri+', y se comparan con las de la pila de petaca.'},
 pep:le(1,'Polo positivo','Es la lengüeta corta. '+MA),pen:le(-1,'Polo negativo','Es la lengüeta larga. '+ME),p9p:co(1,'Polo positivo',MA),p9n:co(-1,'Polo negativo',ME),
 pic:pi(0,['cp','cn'],'Pinzas del circuito',CI),piv:pi(0,['vp','vn'],'Pinzas del voltímetro',CV),p9c:pi(1,['cp','cn'],'Pinzas del circuito',CI),p9v:pi(1,['vp','vn'],'Pinzas del voltímetro',CV),
 c1:ayCa(HZ,'C1',{t:'Cable del polo positivo',d:'Lleva la corriente de la pila al reóstato de 100 Ω.'}),
 c2:ayCa(HZ,'C2',{t:'Cable entre los reóstatos',d:'Los pone uno detrás de otro: la misma corriente pasa por los dos, y sus resistencias se suman.'}),
 c3:ayCa(HZ,'C3',{t:'Cable al amperímetro',d:'Lleva al amperímetro, para medirla, la corriente que ha pasado por los dos reóstatos.'}),
 c4:ayCa(HZ,'C4',{t:'Cable de vuelta',d:'Devuelve la corriente a la pila y cierra el circuito.'}),
 cv:ayCa(HZ,['V1','V2'],{t:'Cables del voltímetro',d:'Llevan al voltímetro la tensión '+V+' que hay entre los bornes de la pila. Por ellos casi no pasa corriente.'})}},
 reo('ra',RA,'Reóstato de 100 Ω','Con él se elige la intensidad que da la pila: al mover el cursor cambia la resistencia del circuito. Es el ajuste grueso, para acercarse a 0,1 A, 0,2 A… hasta 1 A.'),
 reo('rb',RB,'Reóstato de 10 Ω','Es el ajuste fino. Tiene diez veces menos resistencia que el otro: al mover su cursor la intensidad cambia poco, y se puede dejar justo en el valor que se busca.'),
 ayPol('vm',VM,{n:'Voltímetro',d:'Mide la tensión '+V+' entre los bornes de la pila, una de las dos magnitudes de la tabla. Está en paralelo con ella y casi no deja pasar corriente, así que no cambia lo que mide.',
  lcd:'Aquí se lee '+V+', en voltios. Fíjate en cómo baja al subir la intensidad. Su error es una unidad de la última cifra, 0,01 V.',sel:'Está en 20 V⎓: tensión continua, la que da una pila, y el alcance más pequeño en el que cabe.',
  J:{V:'Va al polo positivo de la pila.',COM:'Va al polo negativo de la pila.'},no:'En esta práctica no se usan: son para medir intensidades, y de eso se encarga el otro polímetro.'}),
 ayPol('am',AM,{n:'Amperímetro',d:'Mide la intensidad '+I+' que da la pila, la otra magnitud de la tabla. Está en serie: toda la corriente del circuito pasa por él.',
  lcd:'Aquí se lee '+I+', en amperios. Mueve los cursores hasta que marque 0,1 A, 0,2 A… hasta 1 A. Su error es una unidad de la última cifra, 0,01 A.',sel:'Está en 10 A⎓: corriente continua y el único alcance en el que cabe 1 A.',
  J:{'10A':'Por aquí entra la corriente del circuito.',COM:'Por aquí sale la corriente y vuelve al polo negativo de la pila.'},no:'En esta práctica no se usan: el de mA solo aguanta 0,2 A, y el otro es para medir tensiones.'})))}

/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const Ri='<i>R</i><sub>i</sub>',Re='<i>R</i><sub>e</sub>',I='<i>I</i>',V='Δ<i>V</i>',ep='<i>ε</i>',
 // un reóstato: el aparato y los dos bornes por los que pasa la corriente
 reo=(k,O,n,d)=>{const q=O.q,b=j=>zCil('z',-q.hu-.0004,-q.hu+(O.cl[j]?.0400:.0060),.0096,q[j][0],q[j][1],O.g);return {AP:{[k]:{n,p:[O.g],d}},L:{
  [k+'bo']:{a:k,p:[O.B],z:[b('c'),b('e')],t:'Conexión',d:'La corriente entra por el borne del cursor y sale por el de un extremo del hilo, de modo que solo recorre el tramo que queda entre los dos. El tercer borne, el de tierra, no se usa.'},
  [k+'cu']:Object.assign({a:k,p:[k+'c']},AYT('Cursor','Slider','Toca el hilo en un punto y elige cuánto entra en el circuito. Al arrastrarlo cambia la resistencia y, con ella, la intensidad.','It touches the wire at one point and chooses how much of it is in the circuit. Dragging it changes the resistance and, with it, the current.')),
  [k+'ti']:Object.assign({a:k,p:[O.B],z:b('t')},AYT('Borne de tierra','Earth socket','Va unido a la carcasa de metal, para conectarla a tierra.','It is joined to the metal case, to connect it to earth.',0))}}},
 // una pinza de cocodrilo, desde donde muerde hasta donde sale su cable
 pin=(O,...N)=>N.map(k=>{const e=O.cl[k];return zHilo([e.p.clone().addScaledVector(e.d,-PZL-.0015).toArray(),e.p.toArray()],.0090,O.g)}),mpi=[PIM.qui,M.blk2,...['r','b','k'].map(c=>CLC[c][0])],
 pi=j=>({a:'pil',p:[PIL[j].B],mat:mpi,z:pin(PIL[j],'vp','vn'),si:()=>S.bat===j,t:'Pinzas del voltímetro',d:'Van directamente en los bornes de la pila. Así, la tensión que se pierde en los cables y en los contactos del circuito no entra en la medida.'}),
 BO='Entre ellos se mide la tensión '+V+'. En circuito abierto sería igual a '+ep+'; cuando la pila suministra corriente es menor, porque una parte cae en su resistencia interna. ';
ayuda(ayU({AP:{pil:{n:'Pila'},cab:{n:'Cables'}},L:{
 pe:{a:'pil',gen:true,p:()=>PT.g,si:()=>!S.bat,t:'Pila de petaca',d:'Es lo que se estudia: se buscan su fuerza electromotriz '+ep+' y su resistencia interna '+Ri+'. Cuanta más intensidad suministra, menor es la tensión entre sus bornes, y de esa relación se obtienen las dos.'},
 p9:{a:'pil',gen:true,p:()=>P9V.g,si:()=>!!S.bat,t:'Pila de 9 V',d:'La otra pila que se puede estudiar. Se repiten las medidas para obtener su fuerza electromotriz '+ep+' y su resistencia interna '+Ri+', y se comparan con las de la pila de petaca.'},
 peb:{a:'pil',p:[PT.B],mat:PIM.len,z:[1,-1].map(s=>zCaja(s*.0020,s*.0700,.0600,.1200,-.0200,.0200,PT.g)),si:()=>!S.bat,t:'Bornes de la pila',d:BO+'La lengüeta corta es el polo positivo.'},
 p9b:{a:'pil',p:[P9V.B],z:[1,-1].map(s=>zCil('y',P9.h+.0008,P9.h+.0052,.0056,s*.00635,0,P9V.g)),si:()=>!!S.bat,t:'Bornes de la pila',d:BO+'El corchete estrecho es el polo positivo.'},
 piv:pi(0),p9v:pi(1),
 cs:ayCa(HZ,['C1','C2','C3','C4'],{t:'Circuito en serie',d:'La intensidad '+I+' es la misma en todo el recorrido: pila, reóstato de 100 Ω, reóstato de 10 Ω y amperímetro.'}),
 cv:ayCa(HZ,['V1','V2'],{t:'Cables del voltímetro',d:'Conectan el voltímetro en paralelo con la pila. Por ellos apenas circula corriente.'})}},
 reo('ra',RA,'Reóstato de 100 Ω','En serie con el de 10 Ω, forma la resistencia externa '+Re+' del circuito, que fija la intensidad. Al alejar el cursor de los bornes, la resistencia aumenta. Es el ajuste grueso: acerca '+I+' al valor que se busca.'),
 reo('rb',RB,'Reóstato de 10 Ω','En serie con el de 100 Ω, forma la resistencia externa '+Re+' del circuito. Como su resistencia es diez veces menor, es el ajuste fino: permite dejar '+I+' en 0,1 A, 0,2 A… hasta 1 A.'),
 ayPol('vm',VM,{n:'Voltímetro',d:'Mide la tensión '+V+' entre los bornes de la pila. Está en paralelo con ella, y su resistencia, de 10 MΩ, es tan grande que la corriente que toma no altera la medida.',
  lcd:'Lectura de '+V+', en voltios. Su error es una unidad de la última cifra, 0,01 V.',sel:'Debe estar en 20 V⎓, tensión continua: es el alcance más pequeño en el que cabe la tensión de la pila.',con:[['V','COM'],'En paralelo con la pila: V·Ω, al polo positivo, y COM, al negativo.']}),
 ayPol('am',AM,{n:'Amperímetro',d:'Mide la intensidad '+I+' que suministra la pila. Está en serie con los dos reóstatos, así que lo recorre la misma corriente que a ellos.',
  lcd:'Lectura de '+I+', en amperios. Se lleva con los reóstatos a 0,1 A, 0,2 A… hasta 1 A, y en cada valor se anota también '+V+'. Su error es una unidad de la última cifra, 0,01 A.',sel:'Debe estar en 10 A⎓, corriente continua. Es el único alcance que admite 1 A: el siguiente solo llega a 0,2 A.',con:[['10A','COM'],'En serie: la corriente entra por el borne de 10 A y sale por COM. El de mA solo admite 0,2 A.']})))}

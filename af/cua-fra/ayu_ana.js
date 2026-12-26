/* ----- la ayuda del osciloscopio analógico ----- */
// Los sitios, en milímetros, desde el centro del borde de abajo de su frente, que está inclinado
const ayAna=()=>{const vd=i=>VDT[i]+(i<6?' V':' mV'),td=i=>{if(i>19)return 'X-Y';const t=TDV[i],[k,u]=t>.05?[1,'s']:t>5e-5?[1e3,'ms']:[1e6,'µs'];return String(+(t*k).toPrecision(3)).replace('.',',')+' '+u},
 // mandos del osciloscopio: u, v, posición en la foto de frente
 oc=(u,v,r,z=18)=>{const [x,y]=ocU(u,v);return aC(x*1000,y*1000,r,-3,z)},ob=(u0,u1,v0,v1,z=16)=>{const a=ocU(u0,v0),b=ocU(u1,v1);return aB(a[0]*1000,b[0]*1000,a[1]*1000,b[1]*1000,-3,z)},
 OM=(k,u,v,r,t,d,c,p)=>['w'+k,oc(u,v,r),t,d,c,Object.assign({k:'w'+k,de:()=>OSC.m[k].B},p)],OK=(k,b,B,t,d,c,p)=>['w'+k,b,t,d,c,Object.assign({k:'w'+k,con:!(p&&p.de)},p)],
 xy='Es para dibujar una señal frente al tiempo, y aquí se dibuja un canal frente al otro.';return {a:'Osciloscopio',g:OSC.g,m:OCM,L:[
 ['osc',aB(-178,178,-60,146,-420,130),'Osciloscopio','Dibuja la curva del experimento: la corriente del colector, en vertical, frente a la tensión de aceleración, en horizontal.','La repite 50 veces por segundo, y por eso se ve fija.',{gen:1,de:()=>[OSC.B,OSC.btn.B,...[OSC.m,OSC.t,OSC.c].flatMap(o=>Object.values(o).map(q=>q.B)),...OSC.k.map(q=>q.B)]}],
 ['oP',aB(-134,-23,35,126,-9,9),'Pantalla del osciloscopio','Aquí se lee la curva. Cada punto da <i>U</i><sub>X</sub> y <i>U</i><sub>Y</sub>: divisiones, contadas desde la esquina de abajo a la izquierda, por los voltios por división de su canal.','¿Por qué cae la corriente? A esas tensiones los electrones tienen la energía justa para excitar un átomo: se la dejan, y llegan menos al colector.'],
 ['ox',aC(OCV[0][0]*1000,OCV[0][1]*1000,16.5,-3,27),'Voltios por división, canal 1','Dice cuántos voltios de <i>U</i><sub>X</sub> vale cada división en horizontal. Se elige para que la curva llene la pantalla sin salirse.','',{k:'ox',de:()=>[OSC.k[0].B,OSC.m.v1.B],v:()=>vd(S.xs)}],
 ['oy',aC(OCV[1][0]*1000,OCV[1][1]*1000,16.5,-3,27),'Voltios por división, canal 2','Dice cuántos voltios de <i>U</i><sub>Y</sub> vale cada división en vertical. Se elige para que la curva llene la pantalla sin salirse.','',{k:'oy',de:()=>[OSC.k[1].B,OSC.m.v2.B],v:()=>vd(S.ys)}],
 ...[0,1].map(i=>['wv'+(i+1),aC(OCV[i][0]*1000,OCV[i][1]*1000,6.4,11.6,27),'Mando fino del canal '+(i+1),'Se deja girado del todo a la derecha, en CAL. Solo así cada división vale lo que dice el mando grande.','',{k:'wv'+(i+1),de:()=>OSC.m['v'+(i+1)].B,cer:1.5}]),
 ['wt',aC(OCT[0]*1000,OCT[1]*1000,20,-3,18),'Tiempo por división','Se deja en X-Y. Así el osciloscopio dibuja un canal frente al otro, y no frente al tiempo.','',{k:'wt',de:()=>OSC.m.t.B,v:()=>td(S.os.t)}],
 OM('ph',136.8,30,8,'Posición horizontal','Mueve la curva de lado. Sirve para poner el cero de <i>U</i><sub>X</sub> en una línea de la retícula y contar las divisiones desde ella.',''),
 OM('p2',228.6,69,8,'Posición del canal 2','Sube y baja la curva. Sirve para poner el cero de <i>U</i><sub>Y</sub> en una línea de la retícula y contar las divisiones desde ella.',''),
 OM('in',2.8,110,8,'Intensidad','Cambia el brillo de la curva. En manual queda un punto quieto, y conviene bajarlo para no quemar la pantalla.',''),
 OM('fo',32.6,110,8,'Foco','Afina el trazo, para leer mejor en la retícula.',''),
 OK('x10',ob(147,158,35.5,43),0,'Tecla × 10','Se deja suelta. Apretada, estira la curva diez veces en horizontal, y las divisiones ya no valen lo que dice el mando.','',{de:()=>OSC.t.x10.B,v:()=>S.os.x10?'apretada':'suelta'}),
 OK('inv',ob(216.5,227.5,86.5,94.5),0,'Invertir el canal 2','Se deja suelta. Apretada, la curva sale cabeza abajo.','',{de:()=>OSC.t.inv.B,v:()=>S.os.inv?'apretada':'suelta'}),
 ...[['a1',155,169,'1'],['a2',232,246,'2']].map(([k,a,b,n])=>OK(k,ob(a,b,91,106),0,'Acoplamiento del canal '+n,'Se deja en DC, para que pase la señal entera. En AC se perdería el cero, y no se podrían leer las tensiones.','',{v:()=>['AC','GND','DC'][S.os[k]]})),
 OM('bv',167.6,30,8,'Barrido variable',ayNO,xy),OM('nv',229.2,32,8,'Nivel del disparo',ayNO,xy),OM('p1',171.6,69,8,'Posición del canal 1',ayNO,xy),
 OK('md',ob(239,254,0,20),0,'Modo de disparo',ayNO,xy),OK('fu',ob(261,277,0,20),0,'Fuente del disparo',ayNO,xy),
 OK('alt',ob(223.5,234.5,.5,8.5),0,'Disparo alterno',ayNO,xy,{de:()=>OSC.t.alt.B}),OK('pe',ob(240,250.5,34.5,42.5),0,'Pendiente del disparo',ayNO,xy,{de:()=>OSC.t.pe.B}),
 OK('mv',ob(188,205,81.5,101.5),0,'Modo vertical',ayNO,xy),OK('cho',ob(174.5,185.5,86.5,94.5),0,'Alternado o troceado',ayNO,xy,{de:()=>OSC.t.cho.B}),
 ['c1',aC(OCB[0][0]*1000,OCB[0][1]*1000,13.5,-3,120),'Entrada del canal 1','Recibe <i>U</i><sub>X</sub>, la tensión de aceleración dividida entre 10.',''],
 ['c2',aC(OCB[1][0]*1000,OCB[1][1]*1000,13.5,-3,120),'Entrada del canal 2','Recibe <i>U</i><sub>Y</sub>, la señal de la corriente del colector.',''],
 ['c3',aC(OCB[2][0]*1000,OCB[2][1]*1000,9,-3,16),'Entrada externa',ayNO,''],
 ['cma',oc(214.6,107.6,8,22),'Borne de masa',ayNO,''],
 ['cal',ob(-20,-7,105,115,8),'Señal de prueba',ayNO,'']]}};

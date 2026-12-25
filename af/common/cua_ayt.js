/* ================= la ayuda: textos de los aparatos que salen en varias prácticas ================= */
// Cada función devuelve un grupo de los que pide ayuda() (cua_ayu.js). id: con qué empiezan sus claves. Lo que cambia de una práctica a otra (para qué está aquí ese aparato) se pasa al llamarlas
const ayRED=['Cable de la red','Trae los 230 V de un enchufe que está detrás de la mesa.','Lleva tres hilos: dos por los que va y viene la corriente, y uno de tierra, que protege si algo falla por dentro.'];
// la entrada de la red de un aparato, con su clavija puesta: x, y, su centro; z, la cara de atrás (mm)
const ayTom=(x,y,z)=>Object.assign(aB(x-19,x+19,y-15,y+15,z-62,z+4),{o:()=>[0,1,2,3,4,5,6,7].map(i=>V3((x+(i&1?14.5:-14.5))/1000,(y+(i&2?10.5:-10.5))/1000,(z-(i&4?23:0))/1000))});
// cables: g, el grupo en el que están (cada disposición tiene el suyo); L: [[clave, curva, título, texto, contexto]…]
const ayCab=(g,L,a='Cables')=>({a,g,L:L.filter(q=>q[1]).map(([id,c,...q])=>[id,aT(c),...q])});
// el alcance elegido en un polímetro, como se dice
const ayAlc=i=>{const p=PDI[i],n=p.lab.replace(/[mk]/,'');return p.fn==='OHM'?n+(p.lab==='2k'?' kΩ':' Ω'):n+' '+(p.lab.endsWith('m')?'m':'')+p.sym.replace('~','')+(p.fn[0]==='A'?' ∼':' ⎓')};
// polímetro (cua_aparatos.js). q: a: nombre; t, d, c: título, texto y contexto del aparato entero; md(): posición del selector; tag: su clave en KEYS; V, C, A: textos propios del borne V·Ω, del COM y de los de corriente ([título, texto, contexto]); Am: true si se usa el de mA o el de 10 A
const ayPol=(O,id,q)=>({a:q.a||'Polímetro',g:O.G,m:O.T,L:[
 [id,aB(-50,50,-3,182,-90,44),q.t||'Polímetro',q.d,q.c,{gen:1,de:()=>[O.B,O.KB]}],
 [id+'D',aB(-40.5,40.5,127.5,163.5,35,42),'Pantalla del polímetro','Enseña la lectura y, a la derecha, su unidad. De las cuatro cifras, la primera solo puede ser un 1.','¿Solo sale un 1, a la izquierda? Lo que se mide no cabe en el alcance elegido: hay que girar el selector a uno mayor.'],
 [id+'B',aB(-40,-9,116,127.5,35,43),'Encendido','Enciende y apaga el polímetro. El piloto de al lado, en verde, dice que está encendido.','Va con pila: en el laboratorio, apágalo al acabar.'],
 [id+'S',aC(0,76.8,44,34,56),'Selector','Elige qué se mide y hasta cuánto, que es el alcance. Se gira arrastrándolo, o tocando el número.','¿Qué alcance conviene? El menor en el que quepa la lectura: es el que da más cifras.',{k:q.tag?q.tag+'s':0,de:()=>O.KB,v:()=>ayAlc(q.md())}],
 [id+'V',aC(30.8,18.2,8.6,33,100),...(q.V||['Borne V·Ω','Por aquí entra la tensión que se quiere medir. Dentro hay una resistencia muy grande, de millones de ohmios.','¿Por qué tan grande? Para que por el polímetro casi no pase corriente y, al conectarlo, no cambie lo que se mide.'])],
 [id+'C',aC(10.3,18.2,8.6,33,100),...(q.C||['Borne COM','Es la referencia: el polímetro dice cuánta tensión hay en el borne rojo respecto a este.','Si se cambian los dos cables, la lectura es la misma con el signo contrario.'])],
 [id+'A',aB(-40,-2,9.5,27,33,100),...(q.A||['Bornes de corriente','Son para medir intensidad, hasta 200 mA el de la derecha y hasta 10 A el otro. Dentro, la resistencia es muy pequeña.','Aquí no se usan. Conectados a una tensión harían un cortocircuito, y se fundiría el fusible que los protege.'])]]});
// la espalda de una caja índigo (espaldaIN): su interruptor, su fusible y la entrada de la red. D: fondo (mm); q: la toma, RIG o RIP; o.k: la clave del interruptor en KEYS; o.que: qué aparato es; o.fus: 1 o −1, si la toma lleva fusible encima o debajo; o.fc: su contexto; o.r: qué hace dentro con los 230 V
const aySup=n=>String(n).replace(/\d/g,q=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[q]),
 ayAtras=(id,D,q,o)=>{const x=q[0]*1000,y=q[1]*1000,L=[];if(o.k)L.push([id+'In',aB(x-13,x+13,y+22,y+40,-D-10,-D+3),'Interruptor','Enciende y apaga '+o.que+'.','Está detrás, junto al cable de la red, como en muchos aparatos de laboratorio.',{k:o.k}]);
  if(o.fus)L.push([id+'Fu',aB(x-15.5,x+15.5,y+o.fus*16.2-4.6,y+o.fus*16.2+5.4,-D-8,-D+3),'Fusible','Es un hilo fino que se funde y corta la corriente si el aparato toma demasiada.',o.fc||'Va en un cajón, dentro de la propia toma. Para cambiarlo hay que quitar antes el cable.']);
  L.push([id+'Re',ayTom(x,y,-D+1.4),'Entrada de la red','Por aquí entran los 230 V del enchufe.',o.r]);return L};
// amplificador de medida (ampliIN, de cua_in.js). q: d, c: el aparato entero; mo(), ga(), ta(): posiciones de sus conmutadores; in, gn, op: textos propios de la entrada, la masa y la salida; ze, gc: contexto del cero y de la amplificación
const ayAmp=(A,id,q)=>({a:'Amplificador de medida',g:A.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Amplificador de medida',q.d,q.c,{gen:1,de:()=>[A.B,A.btn.B,...Object.values(A.k).map(k=>k.B)]}],
 [id+'M',aC(AMA.mode[0],AMA.mode[1],15,-1,20),'Electrómetro o baja deriva','Elige la resistencia de la entrada: 10⁴ Ω en «Baja deriva», y más de 10¹³ Ω en «Electrómetro».',q.mc,{k:q.k&&q.k.mode,de:()=>A.k.mode.B,v:()=>q.mo()?'baja deriva':'electrómetro'}],
 [id+'Z',aC(AMA.zero[0],AMA.zero[1],15,-1,20),'Mando del cero',...q.ze,{k:q.k&&q.k.zero,de:()=>A.k.zero.B}],
 [id+'G',aC(AMA.gain[0],AMA.gain[1],17,-1,20),'Amplificación',...q.gc,{k:q.k&&q.k.gain,de:()=>A.k.gain.B,v:()=>'× 10'+aySup(q.ga())}],
 [id+'T',aC(AMA.tau[0],AMA.tau[1],16,-1,20),'Constante de tiempo','Es un filtro que quita los temblores rápidos de la señal. Cuanto más larga, más quietas se quedan las cifras.','A cambio, la lectura tarda más en llegar a su sitio: después de cada cambio hay que esperar un poco.',{k:q.k&&q.k.tau,de:()=>A.k.tau.B,v:()=>['0 s','0,1 s','0,3 s','1 s','3 s'][q.ta()]}],
 [id+'P',aC(ABT[0],ABT[1],9,-6,12),'Descarga de la entrada','Quita la carga que se haya acumulado en la entrada del modo electrómetro. Se pulsa antes de cada medida.','En «Baja deriva» no hace nada.'],
 [id+'B',aC(ASK.bnc[0],ASK.bnc[1],10,-1,16),'Entrada coaxial','Es la entrada del modo electrómetro. Su cable lleva alrededor una malla, que lo protege de los ruidos eléctricos.','En esta práctica no se usa.'],
 [id+'L',{f:(x,y,z)=>z>-2&&z<4&&Math.abs(y-40)<4&&(Math.abs(x+69)<4||Math.abs(x+31)<4),o:()=>[-69,-31].flatMap(a=>[0,1,2,3,4,5].map(i=>V3((a+2*Math.cos(i))/1000,(40+2*Math.sin(i))/1000,.001))),n:4},'Pilotos de la entrada','Dicen qué entrada está en uso: la coaxial, a la izquierda, o las dos de al lado.','Tiene que estar en verde el de la entrada donde están los cables. Si no, la señal no llega a la salida.'],
 [id+'I',aC(ASK.in[0],ASK.in[1],8.6,-1,64),...q.in],[id+'N',aC(ASK.gnd[0],ASK.gnd[1],8.6,-1,64),...q.gn],[id+'O',aB(39,75.5,18.4,35.6,-1,64),...q.op],
 ...ayAtras(id,130,RIP,{k:q.k&&q.k.red,que:'el amplificador',fus:1,r:'Dentro se convierten en las tensiones pequeñas, de continua, que usan los circuitos.'})]});
// el botón negro del frente de las fuentes: no es el interruptor
const ayFus=['Fusible automático','Desconecta la fuente si se le pide demasiada corriente. Cuando se enfría, se aprieta para conectarla otra vez.','No es el botón de encendido: el interruptor está detrás, junto al cable de la red. El «0.3» que lleva escrito es su corriente, en amperios.'],ayFuR='Dentro, un transformador los baja a unos pocos voltios. Una parte sale tal cual, de alterna, y otra se convierte en continua.';
// fuente regulada pequeña (fuenteIN, de cua_in.js). q: d, c: el aparato entero; f6, f12, fp, fn: textos de sus salidas; kv, ka: contexto de los dos mandos; u(), i(): lo que marcan; k: claves de los mandos y del botón
const ayFin=(F,id,q)=>({a:'Fuente de alimentación',g:F.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Fuente de alimentación',q.d,q.c,{gen:1,de:()=>[F.B,F.btn.B,F.k[0].B,F.k[1].B]}],
 [id+'6',aB(-79.6,-42.4,18.4,35.6,-1,62),...q.f6],[id+'2',aC(-31,27,8.6,-1,62),...q.f12],[id+'p',aC(30.5,27,8.6,-1,94),...q.fp],[id+'n',aC(50,27,8.6,-1,62),...q.fn],
 [id+'V',aC(FMA[0][0],FMA[0][1],17,-1,20),'Mando de la tensión',...q.kv,{k:q.k.v,de:()=>F.k[0].B,v:()=>q.u().toFixed(2).replace('.',',')+' V'}],
 [id+'A',aC(FMA[1][0],FMA[1][1],17,-1,20),'Límite de corriente',...q.ka,{k:q.k.a,de:()=>F.k[1].B,v:()=>q.i().toFixed(2).replace('.',',')+' A'}],
 [id+'E',aC(FBO[0],FBO[1],10,-1,16),...ayFus],
 [id+'l',aC(-70.4,113.4,4,-1,4),'Piloto de encendido','En verde, la fuente está encendida.','El interruptor está detrás, junto al cable de la red.'],
 [id+'m',aC(65.5,109.8,4,-1,4),'Piloto del límite','Se enciende cuando la salida de continua llega a la corriente fijada con el mando de debajo.','Mientras está encendido, la tensión de la salida es menor que la que marca su mando.'],
 ...ayAtras(id,130,RIP,{k:q.k.e,que:'la fuente',r:ayFuR})]});
// reóstato de cursor (reostatoIN). q: d, c: el aparato entero; cu: el cursor; e, w, f: sus bornes; k: su clave
const ayRhe=(R,id,q)=>[{a:'Reóstato',g:R.g,L:[
 [id,aB(-50,50,-1,156,-404,4),'Reóstato',q.d,q.c,{gen:1,de:()=>[R.B,R.C],k:q.k}],
 [id+'E',aC(-5,27,10,-8,66),...q.e],[id+'W',aC(10,123.5,10,-8,66),...q.w],[id+'F',aC(-5,27,10,-470,-396),...q.f],
 [id+'T',aC(29,27,9,-8,20),'Borne de tierra','Conecta a tierra la funda de metal, para que no dé una descarga si un cable la tocara por dentro.','Con los pocos voltios de esta práctica no hace falta, y se queda libre.']]},
 {a:'Reóstato',g:R.cg,L:[[id+'C',aB(-25,25,151.5,174,-26,26),'Cursor',...q.cu,{k:q.k+'c',de:()=>R.C}]]}];

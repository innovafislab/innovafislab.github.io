/* ================= la ayuda: los sitios de los aparatos que salen en varias prácticas ================= */
// Cada función devuelve un grupo de los que pide ayuda() (cua_ayu.js). id: con qué empiezan sus claves. Los textos los pone cada práctica: primero, para qué está ahí esa pieza y cómo se deja; después, si ayuda, una frase más. Lo que se ve a simple vista (pilotos, interruptores, entradas de la red, soportes) no se explica, y de lo que no se usa solo se dice eso
const ayNO='En esta práctica no se usa.';
// cables: g, el grupo en el que están (cada disposición tiene el suyo); L: [[clave, curva, título, texto, contexto]…]
const ayCab=(g,L,a='Cables')=>({a,g,L:L.filter(q=>q[1]).map(([id,c,...q])=>[id,aT(c),...q])});
// el alcance elegido en un polímetro, como se dice
const ayAlc=i=>{const p=PDI[i],n=p.lab.replace(/[mk]/,'');return p.fn==='OHM'?n+(p.lab==='2k'?' kΩ':' Ω'):n+' '+(p.lab.endsWith('m')?'m':'')+p.sym.replace('~','')+(p.fn[0]==='A'?' ∼':' ⎓')};
// polímetro (cua_aparatos.js). q: a: nombre; t, d, c: título, texto y contexto del aparato entero; s: [texto, contexto] de su selector; md(): posición del selector; tag: su clave en KEYS; A: [título, texto, contexto] de los bornes de corriente, si se usan
const ayUNO='Si solo aparece un 1 a la izquierda, la lectura no cabe en ese alcance.';
const ayPol=(O,id,q)=>({a:q.a||'Polímetro',g:O.G,m:O.T,L:[
 [id,aB(-50,50,-3,182,-90,44),q.t||'Polímetro',q.d,q.c,{gen:1,de:()=>[O.B,O.KB]}],
 [id+'S',aC(0,76.8,44,34,56),'Selector',...q.s,{k:q.tag?q.tag+'s':0,de:()=>O.KB,v:()=>ayAlc(q.md())}],
 ...(q.A?[[id+'A',aB(-40,-2,9.5,27,33,100),...q.A]]:[])]});
const aySup=n=>String(n).replace(/\d/g,q=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[q]);
// amplificador de medida (ampliIN, de cua_in.js). q: d, c: el aparato entero; mo(), ga(), ta(): posiciones de sus conmutadores; mc, ze, gc, tc: [texto, contexto] de cada mando; in, gn, op: [título, texto, contexto] de sus bornes; k: claves de los mandos
const ayAmp=(A,id,q)=>({a:'Amplificador de medida',g:A.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Amplificador de medida',q.d,q.c,{gen:1,de:()=>[A.B,A.btn.B,...Object.values(A.k).map(k=>k.B)]}],
 [id+'M',aC(AMA.mode[0],AMA.mode[1],15,-1,20),'Electrómetro o baja deriva',...q.mc,{k:q.k.mode,de:()=>A.k.mode.B,v:()=>q.mo()?'baja deriva':'electrómetro'}],
 [id+'Z',aC(AMA.zero[0],AMA.zero[1],15,-1,20),'Mando del cero',...q.ze,{k:q.k.zero,de:()=>A.k.zero.B}],
 [id+'G',aC(AMA.gain[0],AMA.gain[1],17,-1,20),'Amplificación',...q.gc,{k:q.k.gain,de:()=>A.k.gain.B,v:()=>'× 10'+aySup(q.ga())}],
 [id+'T',aC(AMA.tau[0],AMA.tau[1],16,-1,20),'Constante de tiempo',...q.tc,{k:q.k.tau,de:()=>A.k.tau.B,v:()=>['0 s','0,1 s','0,3 s','1 s','3 s'][q.ta()]}],
 [id+'P',aC(ABT[0],ABT[1],9,-6,12),'Descarga de la entrada',ayNO,'Solo actúa en el modo «Electrómetro»: quita la carga que haya quedado en la entrada.'],
 [id+'B',aC(ASK.bnc[0],ASK.bnc[1],10,-1,16),'Entrada coaxial',ayNO,'Es la entrada del modo «Electrómetro».'],
 [id+'I',aC(ASK.in[0],ASK.in[1],8.6,-1,64),...q.in],[id+'N',aC(ASK.gnd[0],ASK.gnd[1],8.6,-1,64),...q.gn],[id+'O',aB(39,75.5,18.4,35.6,-1,64),...q.op]]});
// el botón negro del frente de las fuentes: no es el interruptor. n: lo que lleva escrito
const ayFus=n=>['Fusible automático','Desconecta la fuente si se le pide demasiada corriente. Cuando se enfría, se aprieta para conectarla otra vez.','No es el botón de encendido: el interruptor está detrás, junto al cable de la red. El «'+n+'» que lleva escrito es su corriente, en amperios.'];
// fuente regulada pequeña (fuenteIN, de cua_in.js). q: d, c: el aparato entero; f6, f12, fp, fn: textos de sus salidas; kv, ka: [texto, contexto] de los dos mandos; u(), i(): lo que marcan; k: claves de los mandos
const ayFin=(F,id,q)=>({a:'Fuente de alimentación',g:F.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Fuente de alimentación',q.d,q.c,{gen:1,de:()=>[F.B,F.btn.B,F.k[0].B,F.k[1].B]}],
 [id+'6',aB(-79.6,-42.4,18.4,35.6,-1,62),...q.f6],[id+'2',aC(-31,27,8.6,-1,62),...q.f12],[id+'p',aC(30.5,27,8.6,-1,94),...q.fp],[id+'n',aC(50,27,8.6,-1,62),...q.fn],
 [id+'V',aC(FMA[0][0],FMA[0][1],17,-1,20),'Mando de la tensión',...q.kv,{k:q.k.v,de:()=>F.k[0].B,v:()=>q.u().toFixed(2).replace('.',',')+' V'}],
 [id+'A',aC(FMA[1][0],FMA[1][1],17,-1,20),'Límite de corriente',...q.ka,{k:q.k.a,de:()=>F.k[1].B,v:()=>q.i().toFixed(2).replace('.',',')+' A'}],
 [id+'E',aC(FBO[0],FBO[1],10,-1,16),...ayFus('0.3')]]});
// reóstato de cursor (reostatoIN). q: d, c: el aparato entero; cu: [texto, contexto] del cursor; e, w, f: sus bornes; k: su clave
const ayRhe=(R,id,q)=>[{a:'Reóstato',g:R.g,L:[
 [id,aB(-50,50,-1,156,-404,4),'Reóstato',q.d,q.c,{gen:1,de:()=>[R.B,R.C],k:q.k}],
 [id+'E',aC(-5,27,10,-8,66),...q.e],[id+'W',aC(10,123.5,10,-8,66),...q.w],[id+'F',aC(-5,27,10,-470,-396),...q.f],
 [id+'T',aC(29,27,9,-8,20),'Toma de tierra',ayNO,'']]},
 {a:'Reóstato',g:R.cg,L:[[id+'C',aB(-25,25,151.5,174,-26,26),'Cursor',...q.cu,{k:q.k+'c',de:()=>R.C}]]}];

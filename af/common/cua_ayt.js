/* ================= la ayuda: los sitios de los aparatos que salen en varias prácticas ================= */
// Cada función devuelve un grupo de los que pide ayuda() (cua_ayu.js). id: con qué empiezan sus claves. Los textos los pone cada práctica: primero, para qué está ahí esa pieza y cómo se deja; después, si ayuda, una frase más
// Desde el 28 dic 2026 (el profesor: «deberíamos todos los botones de los aparatos estar explicados y saber su función cuál es»), todo mando, borne y piloto tiene su texto. De lo que no se usa se dice primero eso (ayNO) y después qué hace
const ayNO='En esta práctica no se usa.',ayUSA='Es la que se usa en esta práctica.';
// los textos comunes, de ayu_gen.js, como los pide ayuda(): [título, texto, contexto]; apuntan su inglés en el diccionario. ayTN, uno propio, en los dos idiomas. u: 0, no se usa; 2, es la que se usa
const ayTN=(()=>{const D={},en=(a,b)=>{const k=a.replace(/\s+/g,' ').trim();if(!(k in D)){D[k]=b;LNGU.mas({[k]:b})}};en(ayNO,'It is not used in this experiment.');en(ayUSA,'It is the one used in this experiment.');return (t,te,d,de,u=1)=>{en(t,te);en(d,de);return u===1?[t,d,'']:[t,u?ayUSA:ayNO,d]}})(),ayGN=(k,u=1)=>{const q=AYG(k);return ayTN(q.t.es,q.t.en,q.d.es,q.d.en,u)};
// el interruptor de la red, en la espalda de una caja índigo (espaldaIN, cua_aparatos.js). q: su toma, RIG o RIP; D: el fondo de la caja (m); de: la tecla; k: su clave
const ayRED=(id,q,D,t='f.sw',p)=>[id+'W',aB((q[0]-.0125)*1000,(q[0]+.0125)*1000,(q[1]+RIS-.0090)*1000,(q[1]+RIS+.0090)*1000,-D*1000-10,-D*1000+4),...ayGN(t),Object.assign({n:20},p)];
// cables: g, el grupo en el que están (cada disposición tiene el suyo); L: [[clave, curva, título, texto, contexto]…]
const ayCab=(g,L,a='Cables')=>({a,g,L:L.filter(q=>q[1]).map(([id,c,...q])=>[id,aT(c),...q])});
// polímetro (tfe_polc.js). q: a: nombre; t, d, c: título, texto y contexto del aparato entero; s: [texto, contexto] de su selector; md(): posición del selector; tag: su clave en KEYS; A: [título, texto, contexto] de los bornes de corriente, si se usan; fn: las funciones que se usan (si no, la que tiene puesta). La pantalla la explica el propio aparato
const ayUNO='Si solo aparece un 1 a la izquierda, la lectura no cabe en ese alcance.';
const ayPol=(O,id,q)=>{const F=q.fn||[PDI[q.md()].fn],G={},ea=POD.st*.42,B=(j,u)=>[id+'B'+j,aB(PO.J[j]*1000-9,PO.J[j]*1000+9,14.5,32.5,36,u?100:44),...ayGN('p.'+j,u)];for(const p of POD)(G[p.fn]=G[p.fn]||[]).push(p.an);
 // cada función del selector, con sus alcances: un arco del frente, de 17,6 a 35,5 mm del centro del mando
 const S=f=>{const a=G[f][0]-ea,b=G[f][G[f].length-1]+ea,m=(a+b)/2,h=(b-a)/2;return [id+'F'+f,{f:(x,y,z)=>{const r=Math.hypot(x,y-93);if(r<17.6||r>35.5||z<33||z>43)return false;const d=Math.atan2(x,y-93)/DEG-m;return Math.abs(d-360*Math.round(d/360))<h},o:()=>[18.4,35].flatMap(r=>Array.from({length:9},(_,i)=>{const t=(a+(b-a)*i/8)*DEG;return V3(r*Math.sin(t)/1000,(93+r*Math.cos(t))/1000,.0393)})),n:Math.sqrt(h*2*DEG*(35.5*35.5-17.6*17.6)/2)},...ayGN('p.'+f,F.includes(f)?2:0),{con:1}]};
 return {a:q.a||'Polímetro',g:O.G,m:O.T,L:[
 [id,aB(-48,48,-3,194,-101,46),q.t||'Polímetro',q.d,q.c,{gen:1,de:()=>[O.B,O.KB]}],
 [id+'S',aC(0,93,35,36,58),'Selector',...q.s,{k:q.tag?q.tag+'s':0,de:()=>O.KB,v:()=>PDI[q.md()].al}],...Object.keys(G).map(S),
 [id+'E',aB(-38.2,-25.8,126,133.6,37,45),...ayGN('p.on'),{n:9}],...(q.A?[[id+'A',aB(-38,-1,14.5,32.5,36,100),...q.A]]:[B('10A',0),B('mA',0)]),B('COM',1),B('V',F.some(f=>f==='DCV'||f==='ACV')?1:0)]}};
const aySup=n=>String(n).replace(/\d/g,q=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[q]);
// amplificador de medida (ampliIN, de cua_in.js). q: d, c: el aparato entero; mo(), ga(), ta(): posiciones de sus conmutadores; mc, ze, gc, tc: [texto, contexto] de cada mando; in, gn, op: [título, texto, contexto] de sus bornes; k: claves de los mandos
const ayAmp=(A,id,q)=>({a:'Amplificador de medida',g:A.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Amplificador de medida',q.d,q.c,{gen:1,de:()=>[A.B,A.btn.B,...Object.values(A.k).map(k=>k.B)]}],
 [id+'M',aC(AMA.mode[0],AMA.mode[1],15,-1,20),'Electrómetro o baja deriva',...q.mc,{k:q.k.mode,de:()=>A.k.mode.B,v:()=>q.mo()?'baja deriva':'electrómetro'}],
 [id+'Z',aC(AMA.zero[0],AMA.zero[1],15,-1,20),'Mando del cero',...q.ze,{k:q.k.zero,de:()=>A.k.zero.B}],
 [id+'G',aC(AMA.gain[0],AMA.gain[1],17,-1,20),'Amplificación',...q.gc,{k:q.k.gain,de:()=>A.k.gain.B,v:()=>'× 10'+aySup(q.ga())}],
 [id+'T',aC(AMA.tau[0],AMA.tau[1],16,-1,20),'Constante de tiempo',...q.tc,{k:q.k.tau,de:()=>A.k.tau.B,v:()=>['0 s','0,1 s','0,3 s','1 s','3 s'][q.ta()]}],
 [id+'P',aC(ABT[0],ABT[1],9,-6,12),'Descarga de la entrada',ayNO,'Solo actúa en el modo «Electrómetro», y quita la carga que haya quedado en la entrada.'],
 [id+'B',aC(ASK.bnc[0],ASK.bnc[1],10,-1,16),'Entrada coaxial',ayNO,'Es la entrada del modo «Electrómetro».'],
 [id+'L',{f:(x,y,z)=>z>-3&&z<6&&Math.abs(y-40)<3.4&&[-69,-31].some(a=>Math.abs(x-a)<3.4),o:()=>[-69,-31].flatMap(a=>[0,1,2,3,4,5,6,7].map(i=>V3((a+2.4*Math.cos(i*Math.PI/4))/1000,(40+2.4*Math.sin(i*Math.PI/4))/1000,.0012))),n:6},...ayTN('Pilotos de la entrada','Input lights','Dicen si se usa la entrada coaxial, en el modo «Electrómetro», o la de los dos bornes, en «Baja deriva».','They tell whether the input in use is the coaxial one, in the “Electrómetro” (electrometer) mode, or that of the two sockets, in “Baja deriva” (low drift).')],
 [id+'W',aB((RIP[0]-.0125)*1000,(RIP[0]+.0125)*1000,(RIP[1]+RIS-.0090)*1000,(RIP[1]+RIS+.0090)*1000,-IN.D*1000-10,-IN.D*1000+4),...ayTN('Interruptor de red','Mains switch','Enciende y apaga el amplificador. Está detrás, junto al cable de la red.','Switches the amplifier on and off. It is at the back, next to the mains cable.'),{n:20}],
 [id+'I',aC(ASK.in[0],ASK.in[1],8.6,-1,64),...q.in],[id+'N',aC(ASK.gnd[0],ASK.gnd[1],8.6,-1,64),...q.gn],[id+'O',aB(39,75.5,18.4,35.6,-1,64),...q.op]]});
// el botón negro del frente de las fuentes: no es el interruptor. n: lo que lleva escrito
const ayFus=n=>['Fusible automático','Desconecta la fuente si la corriente es demasiado grande. Cuando se enfría, se aprieta para conectarla otra vez.','No es el botón de encendido. El interruptor está detrás, junto al cable de la red. El «'+n+'» que lleva escrito es su corriente, en amperios.'];
// fuente regulada pequeña (fuenteIN, de cua_in.js). q: d, c: el aparato entero; f6, f12, fp, fn: textos de sus salidas; kv, ka: [texto, contexto] de los dos mandos; u(), i(): lo que marcan; k: claves de los mandos
const ayFin=(F,id,q)=>({a:'Fuente de alimentación',g:F.g,m:inX(0,0),L:[
 [id,aB(-100,100,-10,165,-140,24),'Fuente de alimentación',q.d,q.c,{gen:1,de:()=>[F.B,F.btn.B,F.k[0].B,F.k[1].B]}],
 [id+'6',aB(-79.6,-42.4,18.4,35.6,-1,62),...q.f6],[id+'2',aC(-31,27,8.6,-1,62),...q.f12],[id+'p',aC(30.5,27,8.6,-1,94),...q.fp],[id+'n',aC(50,27,8.6,-1,62),...q.fn],
 [id+'V',aC(FMA[0][0],FMA[0][1],17,-1,20),'Mando de la tensión',...q.kv,{k:q.k.v,de:()=>F.k[0].B,v:()=>q.u().toFixed(2).replace('.',',')+' V'}],
 [id+'A',aC(FMA[1][0],FMA[1][1],17,-1,20),'Límite de corriente',...q.ka,{k:q.k.a,de:()=>F.k[1].B,v:()=>q.i().toFixed(2).replace('.',',')+' A'}],
 [id+'E',aC(FBO[0],FBO[1],10,-1,16),...ayFus('0.3')],[id+'L',aC(-70.4,113.4,3.6,-3,6),...ayGN('f.led')],[id+'M',aC(65.5,109.8,3.6,-3,6),...ayGN('f.lim')],ayRED(id,RIP,IN.D)]});
// reóstato de cursor (reostatoIN). q: d, c: el aparato entero; cu: [texto, contexto] del cursor; e, w, f: sus bornes; k: su clave
const ayRhe=(R,id,q)=>[{a:'Reóstato',g:R.g,L:[
 [id,aB(-50,50,-1,156,-404,4),'Reóstato',q.d,q.c,{gen:1,de:()=>[R.B,R.C],k:q.k}],
 [id+'E',aC(-5,27,10,-8,66),...q.e],[id+'W',aC(10,123.5,10,-8,66),...q.w],[id+'F',aC(-5,27,10,-470,-396),...q.f],
 [id+'T',aC(29,27,9,-8,20),...ayTN('Toma de tierra','Earth socket','Une a tierra la caja del reóstato, por seguridad.','Joins the case of the rheostat to earth, for safety.',0)]]},
 {a:'Reóstato',g:R.cg,L:[[id+'C',aB(-25,25,151.5,174,-26,26),'Cursor',...q.cu,{k:q.k+'c',de:()=>R.C}]]}];

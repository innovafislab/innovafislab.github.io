/* ================= la ayuda: dónde está cada parte de los aparatos que comparten las prácticas de este bloque ================= */
// Aquí solo va el sitio de cada parte y su nombre. Lo que se dice de ella lo pone cada práctica en su ayu.js, porque lo que el alumno quiere saber es qué papel tiene en esa práctica: qué se mide con ella, cuándo se usa y qué pasa si se toca. Lo que una práctica no nombra lleva, si es un mando, lo que hace en general (de, en su sitio; los textos, en ayu_gen.js): el profesor pidió el 28 dic 2026 que se expliquen todos los botones. Si no, al señalarlo sale el aparato entero. ayCir (cir_ayu.js) lo pasa todo a la ayuda común a los bloques, tfe_ayu.js
// Un texto es una cadena; [título, texto], o {t, d, i, v, si}: d puede ser una lista, con i(), que dice cuál toca según lo que esté puesto; v(), lo que se escribe a la derecha; si(), cuándo se explica. Dos partes con la misma explicación van juntas, separadas por un espacio: 'y0 y1'
// AYP[a], un aparato o una pieza suelta: B(), sus cuerpos; m(), del marco del aparato (en metros) a la escena; gr, si es un aparato grande; n, qué es, en pequeño, encima del título. Si está dibujada en el cuerpo de otro, z, los cilindros [desde, hasta, radio] que ocupa a lo largo de su eje. Si es un cable, H() y c(), su haz y su curva
// AYL[id], una parte del aparato a. Dónde está, en milímetros del marco del aparato: b, una caja [x0, y0, z0, x1, y1, z1], o varias; r, algo redondo [x, y, radio, z0, z1], con el eje hacia fuera; r3, algo redondo de pie [x, y, z, radio, alto]; s, un sector de corona [x, y, radios, ángulos]; zs, varias de estas; o f(p), una función que, con el punto señalado (en metros), dice su zona. mi, a partir de cuántos puntos de la imagen por milímetro se distingue
const AYP={},AYL={},ayV=(s,n)=>'<i>'+s+'</i>'+(n?'<sub>'+n+'</sub>':''),ayC=(x,y,w,h,z1=3,z0=0)=>[x-w/2,y-h/2,z0,x+w/2,y+h/2,z1],ayR=(x,y,r,z1=3,z0=0)=>[x,y,r,z0,z1],ayTx=x=>typeof x==='string'?{d:x}:Array.isArray(x)?{t:x[0],d:x[1]}:x;
// El valor de una pieza suelta se escribe al señalarla: su renglón se guarda desde el principio, para que el recuadro se mida con él y no se salga por abajo
{const s=document.createElement('style');s.textContent='.ayu .ap i:empty::before{content:"\\a0"}';document.head.append(s)}
// L, los sitios de las partes de a; T, lo que la práctica dice de ellas
const ayPon=(a,L,T={})=>{const Y=new Set();for(const k in T){const n=k.split(' '),q=n.map(j=>L[j]);if(q.some(x=>!x))throw Error('ayuda: no hay '+a+'.'+k);n.forEach(j=>Y.add(j));AYL[a+'.'+n[0]]=Object.assign({a},q[0],n[1]?{zs:q}:{},ayTx(T[k]))}for(const j in L)if(L[j].de&&!Y.has(j))AYL[a+'.'+j]=Object.assign({a},L[j],L[j].de)};
// una pieza suelta: sus cuerpos y su texto
const aySue=(id,B,T)=>{AYP[id]=Object.assign({B},ayTx(T))};
// un cable: su haz, su nombre en él y su texto
const ayCab=(id,H,k,T)=>{AYP[id]=Object.assign({H:()=>H,c:()=>H.c[k]},ayTx(T))};
// con el botón naranja encendido, a cada texto se le añade lo que se ve; va(): si ahora se ve de verdad (por un cable sin corriente no hay destellos que explicar)
const ayAu=(T,s,va)=>{const q=Object.assign({},ayTx(T)),D=[].concat(q.d),i=q.i;q.d=[...D,...D.map(t=>t+' '+s)];q.i=()=>(i?i():0)+(AUGON&&(!va||va())?D.length:0);return q};
const AYCOR='Los destellos van en el sentido de la corriente, más deprisa cuanto mayor es.';
/* ----- la fuente universal ----- */
// el interruptor de la red, en la espalda de una caja azul (espaldaAZ, de emo_apa.js)
const AYRED=(()=>{const H=.1680,D=.2000,y=(H*CJ.y1-.0098)*1000;return [48,y-7.4,-D*1000-6,72,y+7.4,-D*1000+1]})();
function ayFue(O,A,T){AYP.src=Object.assign({gr:1,n:'Fuente de alimentación',t:'Fuente de alimentación',m:()=>mul(O.W,O.F),B:()=>[O.g]},ayTx(A));const m=q=>q*1000,[cx,cy]=FF.ac.map(m);
 ayPon('src',{v:{r:ayR(m(FF.V[0]),m(FF.V[1]),17.5,16),t:'Mando de la tensión'},a:{r:ayR(m(FF.A[0]),m(FF.A[1]),17.5,16),t:'Límite de corriente'},la:{r:ayR(m(FF.A[0]),m(FF.A[1])+24,2.6,2),t:'Piloto del límite'},
  p:{b:ayC(m(FF.p[0]),m(FF.p[1])+4,17,20,30),t:'Salida de tensión continua'},n:{b:ayC(m(FF.n[0]),m(FF.n[1])-4,17,18,30)},ac:{b:ayC(m(FF.a[0]),(m(FF.a[1])+m(FF.b[1]))/2,17,36,4),t:'Salida de tensión alterna'},
  sel:{r:ayR(cx,cy,23.5,16),de:AYD('Selector de la tensión alterna','Alternating voltage selector','El puente negro une la toma del centro con una de las siete de alrededor, de 2 a 15 V, y así fija la tensión de la salida de alterna.','The black bridge joins the central socket with one of the seven around it, from 2 to 15 V, and so fixes the voltage of the alternating current output.',0)},
  dis:{r:ayR(m(FF.dis[0]),m(FF.dis[1]),8.2,10),de:AYD('Disyuntor','Circuit breaker','Protege la salida de alterna: si la corriente pasa de 5 A, salta y la corta. Se rearma al pulsarlo.','Protects the alternating current output: if the current goes over 5 A, it trips and cuts it off. Pressing it resets it.',0)},
  ti:{r:ayR(m(FF.t[0]),m(FF.t[1]),9.2,4),de:AYG('f.ti',0)},led:{r:ayR(cx,cy+31.1,3.6,4),de:AYG('f.led')},red:{b:AYRED,de:AYG('f.sw')}},T)}
/* ----- un polímetro. a: su clave ----- */
const AYPON=[-38,126.4,-.5,-26,133.2,4]; // su tecla de encendido
const ayEr=O=>{const s=O.L.s;if(!s||s==='off')return '';const [,c,dp,,un]=s.split('|'),n=+dp<0?0:3-dp;return c.trim()==='1'&&+dp<0&&c[0]==='1'?'':'± '+Math.pow(10,-n).toFixed(n).replace('.',',')+' '+un}; // el error de la lectura: una unidad de su última cifra
// lo que se dice de su pantalla: con una lectura, d y el error; si solo queda el 1 de la izquierda, f
const ayLcd=(O,d,f)=>({i:()=>ayEr(O)||!O.L.s||O.L.s==='off'?0:1,d:[d+' Su error es una unidad de la última cifra y depende del alcance: arriba, a la derecha, el de ahora.',f]}),AYNO='En la pantalla solo queda un 1 a la izquierda: la medida no cabe en este alcance, y hay que girar el selector a uno mayor.';
function ayPol(a,O,A,T){AYP[a]=Object.assign({gr:1,m:()=>O.M,B:()=>[O.g]},ayTx(A));const J=PO.J,ys=PO.ys*1000,bo=(j,t)=>({b:ayC(J[j]*1000,ys,17,17,O.cl[j]?30:3),t}),L={
  lcd:{b:ayC(0,152.6,74,39.2,1),v:()=>ayEr(O),t:'Pantalla'},sel:{r:ayR(PO.cx*1000,PO.cy*1000,16,14),v:()=>{const q=podP(O.pos);return q.sy+' '+q.lab},t:'Selector'},
  b10:Object.assign(bo('10A','Borne de 10 A'),{de:AYG('p.10A',0)}),bmA:Object.assign(bo('mA','Borne mA'),{de:AYG('p.mA',0)}),bC:Object.assign(bo('COM','Borne COM'),{de:AYG('p.COM')}),bV:Object.assign(bo('V','Borne de tensiones y resistencias'),{de:AYG('p.V',0)}),on:{b:AYPON,de:AYG('p.on')}},fn=(podP(O.pos)||{}).fn;
 // los sectores del selector: cada función, con los alcances que tiene
 const g={};for(const q of POD)(g[q.fn]=g[q.fn]||[]).push(q);for(const f in g){const A=g[f],e=POD.st*.52*DEG;L['s'+f]={s:[PO.cx*1000,PO.cy*1000,16.8,35.6,A[0].an*DEG-e,A[A.length-1].an*DEG+e],de:AYG('p.'+f,f===fn?1:0)}}
 ayPon(a,L,T)}
/* ----- la placa de inserción. N: los puntos del circuito, {id: {c: columnas, h: 'f' (la mitad de detrás) o 'a' (la de delante)} o {ti: [lado, fila]}, una tira larga} ----- */
const ayCol=(c,h)=>{const x=PI.x(c),z=['e','a','j','f'].map(f=>PI.z(f)),[a,b]=h==='a'?[z[0],z[1]]:[z[2],z[3]];return zCaja(x-.00127,x+.00127,PI.H-.0012,PI.H+.0004,a-.00127,b+.00127)},ayTir=(s,i)=>{const z=s*PI.zt[i],x=29.5*PI.p+.00127;return zCaja(-x,x,PI.H-.0012,PI.H+.0006,z-.00127,z+.00127)};
function ayPla(O,A,N,T){AYP.pla=Object.assign({gr:1,n:'Placa de inserción',t:'Placa de inserción',m:()=>O.W,B:()=>[O.B],b:[-86.4,-1,-33.6,86.4,9.1,33.6]},ayTx(A));
 // qué agujeros hay bajo un punto de la placa: {c, columna; h, mitad} o {ti: [lado, fila]}, una tira larga. De lejos no se distinguen, y se habla de la placa entera
 const v=V3(),hu=p=>{const [x,y,z]=p,a=Math.abs(z);if(Math.abs(x)>.0812||y<.0065||a<.0025||AYU.ppmm(v.set(x,y,z).applyMatrix4(O.W))<3)return null;return a>.0194?{ti:[z<0?-1:1,a>.0258?1:0]}:{c:cl(Math.round(x/PI.p+30.5),-1,62),h:z<0?'f':'a'}},
  es=(q,u)=>q.ti?!!u.ti&&u.ti[0]===q.ti[0]&&u.ti[1]===q.ti[1]:!!u.c&&u.h===q.h&&q.c.includes(u.c),otro=u=>!Object.values(N).some(q=>es(q,u)),
 L={col:{f:p=>{const u=hu(p);return u&&!u.ti&&otro(u)?ayCol(u.c,u.h):null},t:'Media columna'},ran:{b:[-80,1.4,-1.2,80,8.7,1.2],mi:3,t:'Ranura central'},
  pue:{b:[PI.x(47.6)*1000,PI.H*1000+.9,PI.z('h')*1000-1.6,PI.x(54.4)*1000,PI.H*1000+7.6,PI.z('h')*1000+1.6],t:'Puente'}}; // el puente que une las dos columnas del punto A
 for(const k in N){const q=N[k];L[k]={f:p=>{const u=hu(p);return u&&es(q,u)?q.ti?ayTir(...q.ti):q.c.map(c=>ayCol(c,q.h)):null}}}ayPon('pla',L,T)}
/* ----- resistencias de carbón: lo que dicen sus anillos ----- */
const AYCO=['negro','marrón','rojo','naranja','amarillo','verde','azul','violeta','gris','blanco'],ayOh=R=>R>=1000?String(R/1000).replace('.',',')+' kΩ':R+' Ω',ayMi=v=>String(v).replace(/\B(?=(\d{3})+$)/g,v>9999?' ':''),
 ayTa=R=>{const [a,b,e]=piBan(R);return 'Sus anillos, '+AYCO[a]+', '+AYCO[b]+' y '+AYCO[e]+', indican '+ayMi(R)+' Ω.'};
/* ----- la caja de décadas. S(r, puesto): lo que se dice de un interruptor de r ohmios ----- */
function ayCaj(O,A,S,T){const X=i=>CDu(CD.bo[i]),Z=CDv(CD.vb),y=CD.yp,L={},R={};AYP.caj=Object.assign({gr:1,n:'Caja de décadas',t:'Caja de décadas',m:()=>O.W,B:()=>[O.B,O.S]},ayTx(A));
 O.J.forEach(([f,c],i)=>{const x=CDu(CD.u[c]),z=CDv(CD.v[f]),r=(f+1)*DEC[c],n=r>=1e6?r/1e6+' MΩ':r>=1e3?r/1e3+' kΩ':r+' Ω';L['i'+i]={b:[x-4.6,y-.4,z+3.6,x+4.6,y+6,z+16.4],v:()=>O.on[i]?'DENTRO':'FUERA',t:'Interruptor de '+n};R['i'+i]=S(n,()=>O.on[i])});
 ayPon('caj',Object.assign(L,{pre:{b:[-46,y-.4,CDv(17.6),46,y+.6,CDv(22.4)],mi:1.6,t:'Precisión de la caja'},bt:{r3:[X(1),y,Z,6.4,22],t:'Borne de tierra'}}),Object.assign(R,T))}

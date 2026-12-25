/* ================= la ayuda: textos y sitios de los aparatos que comparten las prácticas de este bloque ================= */
// Dos niveles: el aparato entero (qué es y qué pinta en el experimento) y, dentro, cada parte (qué hace, de qué está hecha, qué le pasa a la corriente al llegar ahí). AYP: aparatos; AYL: lo que se explica
// AYP[a]: n, nombre; m(), del marco del aparato (en metros) a la escena; B(), sus cuerpos; t, d y v, lo que dice la ayuda cuando se señala entero
// AYL[id]: a, su aparato; t, título; d, texto (o una función, si depende de lo que esté puesto); v(), lo que marca ahora. Dónde está, en milímetros del marco del aparato: b, una caja [x0, y0, z0, x1, y1, z1], o varias; r, algo redondo [x, y, radio, z0, z1], con el eje hacia fuera; c(), un cable, por su curva. m(), si va en otro marco; mi, a partir de cuántos puntos de la imagen por milímetro se distingue
const AYP={},AYL={},ayV=(s,n)=>'<i>'+s+'</i>'+(n?'<sub>'+n+'</sub>':''),ayC=(x,y,w,h,z1=3,z0=0)=>[x-w/2,y-h/2,z0,x+w/2,y+h/2,z1],ayR=(x,y,r,z1=3,z0=0)=>[x,y,r,z0,z1];
const ayPon=(a,L)=>{for(const k in L)AYL[a+'.'+k]=Object.assign({a},L[k])};
/* ----- la fuente universal. p: d, qué hace en esta práctica ----- */
function ayFue(O,p){AYP.src={n:'Fuente de alimentación',m:()=>mul(O.W,O.F),B:()=>[O.B,O.V.B,O.A.B],t:'Fuente de alimentación',d:p.d};const m=q=>q*1000,D=m(FF.D),[cx,cy]=FF.ac.map(m);
 ayPon('src',{v:{r:ayR(m(FF.V[0]),m(FF.V[1]),17.5,16),t:'Mando de la tensión',d:'Fija la tensión de salida, de 0 a 18 V. Su escala solo orienta: el valor bueno es el que mide el polímetro. Una vez elegida no se toca, porque todas las medidas dependen de ella.'},
  a:{r:ayR(m(FF.A[0]),m(FF.A[1]),17.5,16),t:'Límite de corriente',d:'Es la mayor corriente que la fuente deja salir, para proteger el circuito. Aquí pasan solo unos miliamperios, así que no llega a actuar. Con el mando a cero, la fuente no da nada.'},
  la:{r:ayR(m(FF.A[0]),m(FF.A[1])+24,2.6,2),t:'Piloto del límite',d:'Se enciende en rojo cuando el circuito pide más corriente de la que deja pasar el mando de debajo. Entonces la fuente baja su tensión.'},
  on:{r:ayR(cx,cy+31.1,2.8,2),v:()=>O.sinRed?'NO':'SÍ',t:'Piloto de encendido',d:'En verde, la fuente está conectada a la red. El interruptor está detrás.'},
  p:{b:ayC(m(FF.p[0]),m(FF.p[1])+4,17,20,30),t:'Borne positivo',d:'De aquí sale la corriente hacia el circuito. Lo que se mueve por los cables son electrones, que tienen carga negativa y van al revés: entran en la fuente por este borne.'},
  n:{b:ayC(m(FF.n[0]),m(FF.n[1])-4,17,18,30),t:'Borne negativo',d:'Aquí vuelve la corriente y el circuito se cierra. Los electrones no se gastan: salen por este borne tantos como entran por el rojo. Lo que les da la fuente es energía.'},
  t:{r:ayR(m(FF.t[0]),m(FF.t[1]),7.4,4),t:'Toma de tierra',d:'Está unida a la caja de la fuente y a la tierra del edificio. Es una protección: el circuito no la necesita, y queda libre.'},
  ac:{b:[ayC(cx,cy,48,44,16),ayC(m(FF.a[0]),(m(FF.a[1])+m(FF.b[1]))/2,14,34,4)],t:'Salida de tensión alterna',d:'Da tensión alterna, de 2 a 15 V según la toma en la que se ponga el puente negro. En esta práctica no se usa: el circuito necesita tensión continua.'},
  dis:{r:ayR(m(FF.dis[0]),m(FF.dis[1]),7.2,8),t:'Protección de la alterna',d:'Este botón salta y corta la salida de alterna si se le piden más de 5 A. Para volver a usarla hay que apretarlo.'},
  rej:{b:[-80,m(FF.H)-3,-D+14,80,m(FF.H)+4,-16],t:'Rejillas',d:'Al convertir en continua la tensión alterna del enchufe, una parte de la energía se pierde en calor. Sale por estas ranuras, y por eso no se deben tapar.'},
  red:{b:[30,44,-D-46,92,96,-D+2],t:'Conexión a la red',d:'Aquí están el interruptor, el cable y el fusible: un hilo fino que se funde y corta el paso si entra demasiada corriente.'}})}
/* ----- un polímetro. a: su clave; p: n, qué polímetro es; t y d, qué mide en esta práctica (o funciones, si cambia); b: textos propios de sus bornes ----- */
const ayPL=O=>{const s=O.L.s;if(!s||s==='off')return 'apagado';const [sg,c,dp,,un]=s.split('|');let t='',q=+dp;for(let i=0;i<4;i++){t+=c[i];if(i===q)t+=','}t=t.trim();return c.trim()==='1'&&q<0&&c[0]==='1'?'fuera de alcance':sg+t+' '+un};
const AYPO={DCV:['Tensión continua','Para la tensión de una pila o de una fuente. El polímetro se conecta en paralelo: toca dos puntos del circuito sin cortar nada.'],ACV:['Tensión alterna','Para una tensión que cambia de signo sin parar, como la del enchufe. Da su valor eficaz: la tensión continua que calentaría lo mismo una resistencia.'],ACA:['Corriente alterna','Da el valor eficaz de una corriente que cambia de sentido sin parar. El cable va entonces en el borne de 10 A.'],DCA:['Corriente continua','El polímetro se conecta en serie: se corta el circuito y se hace pasar la corriente por él, entrando por mA y saliendo por COM.'],CAP:['Capacidad','Para un condensador suelto y descargado.'],IND:['Autoinducción','Para una bobina suelta. El polímetro hace pasar por ella una pequeña corriente alterna y mide la tensión que aparece.'],OHM:['Resistencia','El polímetro hace pasar una corriente pequeña y conocida con su propia pila, y mide la tensión que aparece. Por eso se mide siempre sin ninguna otra fuente conectada.']};
function ayPol(a,O,p){AYP[a]={n:p.n,m:()=>O.M,B:()=>[O.B,O.S],t:p.t,d:p.d,v:()=>ayPL(O)};const J=PO.J,ys=PO.ys*1000,b=p.b||{},bo=(j,t,d)=>({b:ayC(J[j]*1000,ys,17,17,O.cl[j]?30:3),t,d:b[j]||d}),L={
  lcd:{b:ayC(0,152.6,74,39.2,1),v:()=>ayPL(O),t:'Pantalla',d:'Da el valor y su unidad. El error de la lectura es una unidad de su última cifra. Si solo queda un 1 a la izquierda, la medida no cabe en el alcance elegido.'},
  on:{b:ayC(-32,129.8,12.5,7.5,2),t:'Encendido',d:'Enciende y apaga el polímetro. Funciona con una pila de 9 V, así que se apaga al terminar.'},
  sel:{r:ayR(PO.cx*1000,PO.cy*1000,16,14),v:()=>{const q=podP(O.pos);return q.sy+' '+q.lab},t:'Selector',d:'Elige qué se mide y el alcance, que es la mayor lectura que cabe. Conviene el más pequeño en el que quepa la medida, porque es el que da más cifras.'},
  b10:bo('10A','Borne de 10 A','Para corrientes grandes, de hasta 10 A. Aquí no se usa.'),
  bmA:bo('mA','Borne de miliamperios','Para corrientes de hasta 200 mA. Por dentro, la corriente atraviesa una resistencia muy pequeña, y el polímetro mide la tensión que cae en ella. Lo protege un fusible.'),
  bC:bo('COM','Borne común','Es el punto de referencia: la pantalla da la tensión del otro borne respecto a este. Si se cambian los dos cables, sale la misma lectura con signo menos.'),
  bV:bo('V','Borne de tensiones y resistencias','Entre este borne y COM, el polímetro tiene 10 MΩ. Al medir una tensión deja pasar tan poca corriente que el circuito casi no lo nota.'),
  por:{b:[-28,14,-46,28,170,-38],t:'Tapa de la pila y pata',d:'La pata lo deja inclinado para leerlo bien. Detrás de la tapa están la pila y los fusibles que protegen los bornes de corriente.'}};
 // los sectores del selector: cada función, con los alcances que tiene
 const g={};for(const q of POD)(g[q.fn]=g[q.fn]||[]).push(q);for(const f in g){const A=g[f],e=POD.st*.46*DEG,a0=A[0].an*DEG-e,a1=A[A.length-1].an*DEG+e,B=[];for(let i=0,n=Math.max(1,Math.round((a1-a0)/.38));i<n;i++){const u=a0+(a1-a0)*(i+.5)/n;B.push([u,(a1-a0)/n])}
  L['s'+f]={q:B.map(([u,w])=>[PO.cx*1000+25.4*Math.sin(u),PO.cy*1000+25.4*Math.cos(u),u,Math.max(8,34*w),18.5]),v:()=>podP(O.pos).fn===f?'elegida':'',t:AYPO[f][0],d:AYPO[f][1]}}
 ayPon(a,L)}
/* ----- la placa de inserción. nu: puntos del circuito, {id: {c: columnas, h: 'f' (la mitad de detrás) o 'a' (la de delante), t, d}} ----- */
const ayCol=(c,h)=>{const x=PI.x(c)*1000,z=['e','a','j','f'].map(f=>PI.z(f)*1000),[z0,z1]=h==='a'?[z[0],z[1]]:[z[2],z[3]];return [x-1.27,PI.H*1000-.5,z0-1.27,x+1.27,PI.H*1000+.4,z1+1.27]};
const ayTir=(s,i)=>{const z=s*PI.zt[i]*1000,x=29.5*2.54+1.27;return [-x,PI.H*1000-.5,z-1.27,x,PI.H*1000+.6,z+1.27]};
let ayCo=[30,'f'],ayTi=[-1,0];
function ayPla(O,nu={},o={}){AYP.pla={n:'Placa de inserción',m:()=>O.W,B:()=>[O.B],t:'Placa de inserción',d:o.d||'Sirve para montar circuitos sin soldar. Bajo los agujeros hay láminas de metal con muelles que aprietan las patillas: todo lo que toca la misma lámina queda unido, como un solo punto del circuito.'};
 const L={col:{b:()=>[ayCol(...ayCo)],mi:3.2,z:9,t:'Media columna',d:'Los cinco agujeros están unidos por dentro con una lámina de metal. Lo que se enchufa en ellos queda conectado, sin más cables.'},
  tira:{b:()=>[ayTir(...ayTi)],mi:3.2,z:9,t:'Tira larga',d:'Sus agujeros están unidos por dentro a lo largo de la placa. Suele llevar la alimentación a todo el circuito; esta queda libre.'},
  ran:{b:[-80,2,-1.3,80,8.6,1.3],mi:3.2,z:8,t:'Ranura central',d:'Separa las dos mitades de cada columna, que no están unidas. Está pensada para los chips, que se ponen a caballo, con una fila de patillas en cada lado.'}};
 for(const k in nu){const q=nu[k];L[k]=Object.assign({b:q.ti?()=>[ayTir(...q.ti)]:()=>q.c.map(c=>ayCol(c,q.h)),mi:3.2},q)}
 ayPon('pla',L);
 // qué agujeros hay bajo un punto de la placa (en su marco, en mm)
 O.ayu=p=>{const x=p.x,z=p.z,az=Math.abs(z),s=z<0?-1:1;if(p.y<6.5||Math.abs(x)>81)return null;if(az>19.4){const i=az>25.8?1:0,k=Object.keys(nu).find(n=>nu[n].ti&&nu[n].ti[0]===s&&nu[n].ti[1]===i);if(k)return 'pla.'+k;ayTi=[s,i];return 'pla.tira'}if(az<1.4)return 'pla.ran';const c=Math.round(x/2.54+30.5),h=z<0?'f':'a',k=Object.keys(nu).find(n=>nu[n].c&&nu[n].h===h&&nu[n].c.includes(c));if(k)return 'pla.'+k;ayCo=[Math.max(-1,Math.min(62,c)),h];return 'pla.col'}}
/* ----- resistencias de carbón: sus anillos ----- */
const AYCO=['negro','marrón','rojo','naranja','amarillo','verde','azul','violeta','gris','blanco'],ayAn=R=>piBan(R).slice(0,3).map(i=>AYCO[i]),ayOh=R=>R>=1000?String(R/1000).replace('.',',')+' kΩ':R+' Ω',
 ayTa=R=>{const [a,b,e]=ayAn(R);return 'Anillos '+a+', '+b+' y '+e+': '+ayOh(R)+'. El dorado avisa de que el valor real se puede apartar hasta un 5 %.'};

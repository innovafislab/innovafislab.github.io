/* ================= los días y sus datos: modelo GFS de la NOAA ================= */
// d: día; f, n, p: fecha, nombre y pie; t: esquina suroeste del recuadro con más detalle (un ciclón tropical); g: hacia dónde se gira el globo al elegirlo; s: los sitios que nombra la guía; dec, eot: declinación del Sol (°) y ecuación del tiempo (min); ec: Sol y Luna el día del eclipse
// El primero es el día de hoy (vivo): no lleva datos guardados, los trae vivo.js
const DIAS=/*@@DIAS*/;DIAS.unshift({vivo:1,d:'hoy',n:'Hoy',p:'En directo: las últimas 24 horas'});const VV=j=>!!DIAS[j].vivo;
// Tres mallas (el día de hoy, una sola, MALV: todo el planeta cada medio grado): todo el planeta cada grado; de 22° O a 19° E y de 23° N a 55° N, cada cuarto de grado; y, si lo hay, el recuadro especial, de 40° por 30°, también cada cuarto. Un mapa cada tres horas (a las 24, el de las 00 del día siguiente). Cada archivo lleva varios campos, uno detrás de otro: diferencia con la predicha por los vecinos, en códigos de Rice
const DIR='lib/meteo/tierra/',NIV=[0,1000,850,700,500,250],MAL=[{w:360,h:181},{x:-22,y:55,w:165,h:129},{w:161,h:121}],MALV=[{w:720,h:361}],CAMPOS={superficie:['t0','u0','v0','r0','ps','mslp','cloud','water','rate'],perfiles:NIV.slice(1).map(p=>'t'+p),altura:NIV.slice(1).flatMap(p=>['u'+p,'v'+p,'r'+p])},PASO=k=>({ps:.5,mslp:.1,water:.1,rate:.1,cloud:1})[k]||({t:.1,u:.25,v:.25,r:1})[k[0]];
// DAT[día/hora]: {campo: [las tres mallas, en pasos enteros]}; MOV[día]: lo que se mueve cada mapa hasta el siguiente
const DAT={},MOV={},PID={},LISTO={},arch=(j,n,h)=>j+'/'+n+'-'+(h<10?'0':'')+h;
function desdobla(B,n,w){const o=new Int16Array(n);let a=0,b=0,q=0;const lee=l=>{while(b<l){q|=B[a++]<<b;b+=8}const v=q&((1<<l)-1);q>>>=l;b-=l;return v};let k=0;
 for(let i=0;i<n;i++){if(!(i&31))k=lee(4);let d=0;if(k!==15){let c=0;while(!q){c+=b;b=8;q=B[a++]}const z=31-Math.clz32(q&-q);b-=z+1;q>>>=z+1;const v=((c+z)<<k)+(k?lee(k):0);d=(v>>>1)^-(v&1)}
  const x=i%w,e=x?o[i-1]:0,f=i>=w?o[i-w]:0,g=x&&i>=w?o[i-1-w]:0,lo=Math.min(e,f),hi=Math.max(e,f);o[i]=(g>=hi?lo:g<=lo?hi:e+f-g)+d}return o}
function trozos(b,p,L){const v=new DataView(b);return L.map(([w,h])=>{const l=v.getUint32(p,true),a=desdobla(new Uint8Array(b,p+4,l),w*h,w);p+=4+l;return a})}
function abre(j,n,h,b){const v=new DataView(b),d=+DIAS[j].d;if(n==='mov'){if(v.getUint32(0)!==0x4d4f5631||v.getUint32(4,true)!==d)throw Error('mov');const L=trozos(b,8,Array(16).fill([180,90]));MOV[j]=Array.from({length:8},(_,i)=>[L[2*i],L[2*i+1]]);return}
 const m=v.getUint8(9);if(v.getUint32(0)!==0x47465332||v.getUint32(4,true)!==d||v.getUint8(8)!==h)throw Error('GFS '+n);const K=CAMPOS[n],L=trozos(b,10,K.flatMap(()=>MAL.slice(0,m).map(q=>[q.w,q.h]))),D=DAT[j+'/'+h]||(DAT[j+'/'+h]={});K.forEach((k,i)=>{D[k]=L.slice(i*m,i*m+m)})}
// trae un archivo una sola vez (del día de hoy, un campo); si falla la red, lo vuelve a intentar la próxima vez que se pida. a: superficie, perfiles, altura (con su hora) o mov
const trae=(j,n,h)=>{const a=n==='mov'?j+'/mov':arch(j,n,h);if(VV(j))return PID[a]||(PID[a]=VIVO.campo(n,h).then(d=>{if(!PID[a])return false;(DAT[j+'/'+h]||(DAT[j+'/'+h]={}))[n]=[d];LISTO[a]=true;return true}).catch(e=>{PID[a]=null;throw e}));return PID[a]||(PID[a]=fetch(DIR+DIAS[j].d+a.slice(a.indexOf('/'))+'.bin').then(r=>{if(!r.ok)throw Error(a+' '+r.status);return r.arrayBuffer()}).then(b=>{if(!PID[a])return false;abre(j,n,h,b);LISTO[a]=true;return true}).catch(e=>{PID[a]=null;throw e}))};
const vuelta=x=>x-360*Math.floor((x+180)/360);
// lo que vale un campo en un punto: interpolación entre los cuatro nodos que lo rodean; en el borde de un recorte fino se pasa de una malla a la otra a lo largo de un grado
function bil(a,x,y,w,h,ci){if(ci&&x>=w)x-=w;const i=Math.min(Math.floor(x),ci?w-1:w-2),j=Math.max(0,Math.min(h-2,Math.floor(y))),d=ci&&i===w-1?1-w:1,k=j*w+i,f=x-i,g=y-j,n=a[k]+f*(a[k+d]-a[k]),s=a[k+w]+f*(a[k+w+d]-a[k+w]);return n+g*(s-n)}
const fino=(lo,la,x,y,w,h)=>cl(Math.min(lo-x,x+w-lo,y-la,la-y+h),0,1);
function vale(k,lo,la,j,h){const D=DAT[j+'/'+h],a=D&&D[k];if(!a)return NaN;lo=vuelta(lo);if(VV(j))return bil(a[0],(lo<0?lo+360:lo)*2,(90-la)*2,720,361,true)*PASO(k);const t=DIAS[j].t,m=fino(lo,la,-22,55,41,32),n=t?fino(lo,la,t[0],t[1]+30,40,30):0;let v=m>=1||n>=1?0:bil(a[0],lo<0?lo+360:lo,90-la,360,181,true);if(m>0)v+=m*(bil(a[1],(lo+22)*4,(55-la)*4,165,129)-v);if(n>0)v+=n*(bil(a[2],(lo-t[0])*4,(t[1]+30-la)*4,161,121)-v);return v*PASO(k)}
// y a una hora cualquiera: cada cosa se lleva de su sitio en un mapa al que tiene en el siguiente. La temperatura y la humedad del suelo, que dependen del sitio, no se mueven
const tres=t=>{const i=Math.min(7,Math.floor(t/3+1e-6)),f=t/3-i;return f<1e-3?{a:3*i,f:0,i}:f>.999?{a:3*i+3,f:0,i}:{a:3*i,b:3*i+3,f,i}},FIJO={t0:1,r0:1,ps:1};
function valeT(k,lo,la,j,t){const q=tres(t);if(!q.f)return vale(k,lo,la,j,q.a);let x=0,y=0;if(!FIJO[k]&&MOV[j]){const [u,v]=MOV[j][q.i],a=(vuelta(lo)+180)/2-.5,b=cl((90-la)/2-.5,0,88.99);x=bil(u,a<0?a+180:a,b,180,90,true)*.05;y=-bil(v,a<0?a+180:a,b,180,90,true)*.05}return (1-q.f)*vale(k,lo-x*q.f,la-y*q.f,j,q.a)+q.f*vale(k,lo+x*(1-q.f),la+y*(1-q.f),j,q.b)}
// un nivel de presión queda bajo el suelo si allí la presión del aire no llega a esa: en ese punto no hay aire que medir
const suelo=(lo,la,p,j,t)=>p>0&&p>valeT('ps',lo,la,j,t);
const viento=(lo,la,p,j,t)=>{const u=valeT('u'+p,lo,la,j,t),v=valeT('v'+p,lo,la,j,t);return {u,v,m:Math.hypot(u,v),de:(Math.atan2(-u,-v)*180/Math.PI+360)%360}};
/* ----- las capas que se pueden ver ----- n: nombre; u: unidad; k: campo; niv: si cambia con la altura; r(p): intervalo de la escala de color y cada cuánto lleva número; c: colores; m: marcas; d: cifras decimales */
const RAMPA={t:['#402974','#344da3','#1c85be','#27aec2','#49c69e','#bad56b','#fed451','#f48939','#c93834','#781b46'],v:['#152247','#24508c','#0f7f97','#16967f','#4db66d','#b4d05a','#f7cf52','#f08a42','#c43f52','#a8409a'],p:['#4d2385','#325ea8','#1285b5','#34a3b0','#78b798','#c0c469','#ebbd45','#e98c35','#b4492a'],h:['#5a3420','#895126','#c08144','#caa974','#b1cc9a','#54bc9d','#2199a3','#2677a7','#373a8e'],a:['#0e2650','#194687','#186aa4','#078fba','#20b4c5','#59c9a8','#aad36b','#edcc4a','#f3903d'],l:['#1b2c42','#1968a5','#0b9cc5','#42c893','#8bcb4e','#eed348','#f39e25','#cf4927','#95224e'],n:['#0f2341','#1f4b7c','#386f9c','#5a8fb5','#7ba6c3','#a4c0cf','#c8d5d9','#f4f3ee']};
const CAPAS={sat:{b:'Satélite',n:'Imagen de satélite'},
 temp:{b:'Temp.',n:'Temperatura',u:'°C',k:p=>'t'+p,niv:1,c:'t',d:1,r:p=>({0:[-30,50,10],1000:[-30,50,10],850:[-30,30,10],700:[-35,15,10],500:[-45,0,15],250:[-70,-35,10]})[p]},
 vel:{b:'Viento',n:'Viento',u:'m/s',k:p=>'v'+p,niv:1,c:'v',d:1,raiz:1,r:p=>({0:[0,40],1000:[0,40],850:[0,60],700:[0,60],500:[0,70],250:[0,90]})[p]},
 pres:{b:'Presión',n:'Presión',u:'hPa',k:()=>'mslp',alt:'al nivel del mar',c:'p',d:1,r:()=>[960,1040,10]},
 hum:{b:'Humedad',n:'Humedad relativa',u:'%',k:p=>'r'+p,niv:1,c:'h',d:0,r:()=>[0,100,25]},
 agua:{b:'Agua',n:'Agua precipitable',u:'mm',k:()=>'water',alt:'en toda la columna',c:'a',d:1,r:()=>[0,70,10]},
 lluv:{b:'Lluvia',n:'Lluvia',u:'mm/h',k:()=>'rate',alt:'en ese momento',c:'l',d:1,log:1,r:()=>[0,32]},
 nub:{b:'Nubes',n:'Cielo cubierto',u:'%',k:()=>'cloud',alt:'todas las alturas',c:'n',d:0,r:()=>[0,100,25]}};
// parte de la escala de color que corresponde a un valor (0…1)
const parte=(C,p,v)=>{const [a,b]=C.r(p);return C.log?Math.log1p(Math.max(0,v))/Math.log1p(b):C.raiz?Math.sqrt(Math.max(0,v)/b):(v-a)/(b-a)};
// los números de la escala
const numeros=(C,p)=>{const [a,b,s]=C.r(p);return C.log?[0,1,3,10,32]:C.raiz?[0,...(b>80?[10,20,40,60]:b>50?[5,10,20,40]:[5,10,20,30]),b]:Array.from({length:Math.floor((b-a)/s+1e-6)+1},(_,i)=>a+i*s)};
// lo que hay que tener para ver una capa: los archivos o, si es el día de hoy, los campos
const archivos=(c,p,j=S.dia)=>{if(VV(j)){const k=CAPAS[c].k(p);return [...(k[0]==='v'?['u'+p,k]:[k]),...(p?['ps']:[])]}const L=['superficie'];if(p&&(c==='temp'))L.push('perfiles');if(p&&(c==='vel'||c==='hum'))L.push('altura');return L};

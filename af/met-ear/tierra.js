/* ================= los datos: análisis del modelo GFS de la NOAA del 29 de octubre de 2024 a las 12:00 UTC ================= */
// Dos mallas: todo el planeta cada grado y, de 22° O a 19° E y de 23° N a 55° N, cada cuarto de grado. Cada archivo lleva varios campos, uno detrás de otro (los dos primeros bytes de cada muestra, diferencia con la predicha por sus vecinas, en códigos de Rice)
const DIR='lib/meteo/tierra/',NIV=[0,1000,850,700,500,250],MAL=[{w:360,h:181},{w:165,h:129}],CAMPOS={superficie:['t0','u0','v0','r0','ps','z0','land','mslp','cloud','water','rate'],perfiles:NIV.slice(1).flatMap(p=>['t'+p,'z'+p]),altura:NIV.slice(1).flatMap(p=>['u'+p,'v'+p,'r'+p])},PASO=k=>({ps:.1,mslp:.1,water:.1,rate:.1,land:1,cloud:1})[k]||({t:.1,u:.25,v:.25,r:1,z:1})[k[0]];
const DAT={},PID={};
function desdobla(B,n,w){const o=new Int16Array(n);let a=0,b=0,q=0;const lee=l=>{while(b<l){q|=B[a++]<<b;b+=8}const v=q&((1<<l)-1);q>>>=l;b-=l;return v};let k=0;
 for(let i=0;i<n;i++){if(!(i&31))k=lee(4);let d=0;if(k!==15){let c=0;while(!q){c+=b;b=8;q=B[a++]}const z=31-Math.clz32(q&-q);b-=z+1;q>>>=z+1;const v=((c+z)<<k)+(k?lee(k):0);d=(v>>>1)^-(v&1)}
  const x=i%w,e=x?o[i-1]:0,f=i>=w?o[i-w]:0,g=x&&i>=w?o[i-1-w]:0,lo=Math.min(e,f),hi=Math.max(e,f);o[i]=(g>=hi?lo:g<=lo?hi:e+f-g)+d}return o}
function abre(n,buf){const v=new DataView(buf);if(v.getUint32(0)!==0x47465331||v.getUint32(4,true)!==20241029)throw Error('GFS '+n);let p=10;for(const k of CAMPOS[n]){const f=PASO(k);DAT[k]=MAL.map(({w,h})=>{const l=v.getUint32(p,true);p+=4;const a=desdobla(new Uint8Array(buf,p,l),w*h,w),r=new Float32Array(a.length);p+=l;for(let i=0;i<a.length;i++)r[i]=f===.1?a[i]/10:a[i]*f;return r})}}
// trae un archivo una sola vez; si falla la red, lo vuelve a intentar la próxima vez que se pida
const trae=n=>PID[n]||(PID[n]=fetch(DIR+n+'.bin').then(r=>{if(!r.ok)throw Error(n+' '+r.status);return r.arrayBuffer()}).then(b=>{abre(n,b);return true}).catch(e=>{PID[n]=null;throw e}));
const DE=(k,p)=>k==='z0'||!p?'superficie':/^[tz]/.test(k)?'perfiles':'altura';
const vuelta=x=>x-360*Math.floor((x+180)/360);
// lo que vale un campo en un punto: interpolación entre los cuatro nodos que lo rodean; en el borde del recorte fino se pasa de una malla a la otra a lo largo de un grado
function bil(a,x,y,w,h,ci){if(ci&&x>=w)x-=w;const i=Math.min(Math.floor(x),ci?w-1:w-2),j=Math.max(0,Math.min(h-2,Math.floor(y))),d=ci&&i===w-1?1-w:1,k=j*w+i,f=x-i,g=y-j,n=a[k]+f*(a[k+d]-a[k]),s=a[k+w]+f*(a[k+w+d]-a[k+w]);return n+g*(s-n)}
const fino=(lo,la)=>cl(Math.min(lo+22,19-lo,55-la,la-23),0,1);
function vale(k,lo,la){const a=DAT[k];if(!a)return NaN;lo=vuelta(lo);const m=fino(lo,la),g=m>=1?0:bil(a[0],lo<0?lo+360:lo,90-la,360,181,true);return m<=0?g:g+m*(bil(a[1],(lo+22)*4,(55-la)*4,165,129,false)-g)}
// un nivel de presión queda bajo el suelo si allí la presión del aire no llega a esa, o si el nivel está por debajo del terreno: en ese punto no hay aire que medir
const suelo=(lo,la,p)=>p>0&&(p>vale('ps',lo,la)||DAT['z'+p]&&vale('z'+p,lo,la)<vale('z0',lo,la));
const viento=(lo,la,p)=>{const u=vale('u'+p,lo,la),v=vale('v'+p,lo,la);return {u,v,m:Math.hypot(u,v),de:(Math.atan2(-u,-v)*180/Math.PI+360)%360}};
/* ----- las capas que se pueden ver ----- n: nombre; u: unidad; k: campo; niv: si cambia con la altura; r(p): intervalo de la escala de color y cada cuánto lleva número; c: colores; m: marcas; d: cifras decimales */
const RAMPA={t:['#402974','#344da3','#1c85be','#27aec2','#49c69e','#bad56b','#fed451','#f48939','#c93834','#781b46'],v:['#152247','#24508c','#0f7f97','#16967f','#4db66d','#b4d05a','#f7cf52','#f08a42','#c43f52','#a8409a'],p:['#4d2385','#325ea8','#1285b5','#34a3b0','#78b798','#c0c469','#ebbd45','#e98c35','#b4492a'],h:['#5a3420','#895126','#c08144','#caa974','#b1cc9a','#54bc9d','#2199a3','#2677a7','#373a8e'],a:['#0e2650','#194687','#186aa4','#078fba','#20b4c5','#59c9a8','#aad36b','#edcc4a','#f3903d'],l:['#1b2c42','#1968a5','#0b9cc5','#42c893','#8bcb4e','#eed348','#f39e25','#cf4927','#95224e'],n:['#0f2341','#1f4b7c','#386f9c','#5a8fb5','#7ba6c3','#a4c0cf','#c8d5d9','#f4f3ee']};
const CAPAS={sat:{b:'Satélite',n:'Imagen de satélite'},
 temp:{b:'Temp.',n:'Temperatura',u:'°C',k:p=>'t'+p,niv:1,c:'t',d:1,r:p=>({0:[-30,40,10],1000:[-30,40,10],850:[-30,30,10],700:[-35,15,10],500:[-45,0,15],250:[-70,-35,10]})[p]},
 vel:{b:'Viento',n:'Viento',u:'m/s',k:p=>'v'+p,niv:1,c:'v',d:1,r:p=>({0:[0,25,5],1000:[0,25,5],850:[0,35,5],700:[0,40,10],500:[0,50,10],250:[0,80,20]})[p]},
 pres:{b:'Presión',n:'Presión',u:'hPa',k:()=>'mslp',alt:'al nivel del mar',c:'p',d:1,r:()=>[970,1040,10]},
 hum:{b:'Humedad',n:'Humedad relativa',u:'%',k:p=>'r'+p,niv:1,c:'h',d:0,r:()=>[0,100,25]},
 agua:{b:'Agua',n:'Agua precipitable',u:'mm',k:()=>'water',alt:'en toda la columna',c:'a',d:1,r:()=>[0,60,10]},
 lluv:{b:'Lluvia',n:'Lluvia',u:'mm/h',k:()=>'rate',alt:'en ese momento',c:'l',d:1,log:1,r:()=>[0,32]},
 nub:{b:'Nubes',n:'Cielo cubierto',u:'%',k:()=>'cloud',alt:'todas las alturas',c:'n',d:0,r:()=>[0,100,25]}};
// parte de la escala de color que corresponde a un valor (0…1)
const parte=(C,p,v)=>{const [a,b]=C.r(p);return C.log?Math.log1p(Math.max(0,v))/Math.log1p(b):(v-a)/(b-a)};
const archivos=(c,p)=>{const L=['superficie'];if(p&&(c==='temp'))L.push('perfiles');if(p&&(c==='vel'||c==='hum'))L.push('altura');return L};

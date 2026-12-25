/* ================= el día de hoy ================= */
// Nada de esto está guardado en la página. Al abrirla se leen las imágenes de las últimas 24 horas en EUMETSAT y los mapas en la NOAA, que dejan hacerlo desde cualquier web, y se convierten en lo mismo que llevan los demás días: la opacidad de las nubes a cada hora y un mapa cada tres horas
const VIVO=(()=>{const EUM='https://view.eumetsat.int/geoserver/',AWS='https://noaa-gfs-bdp-pds.s3.amazonaws.com/',HO=36e5,N='hoy/',GEO='mtg_fd:rgb_geocolour',IRM='mumi:worldcloudmap_ir108',NAT='mumi:wideareacoverage_rgb_natural';
 // t0: a qué momento corresponde la hora 0; H: la última hora con imagen, que es ahora (24, 25 o 26, para que los mapas caigan de tres en tres); L: horas con imagen de cada recuadro; ir, na: la última de la térmica y de la de color natural; est: 0, sin empezar; 1, buscando; 2, en marcha; −1, sin conexión
 const Z={t0:0,H:24,L:{w:[],e:[],s:[]},ir:0,na:0,est:0};
 const iso=t=>new Date(t).toISOString().slice(0,19)+'Z',fecha=t=>iso(t).slice(0,10).replace(/-/g,''),dd=n=>(n<10?'0':'')+n;
 const baja=(u,como,o={},ms=60000)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,{...o,signal:c.signal}).then(r=>{if(!r.ok)throw Error(r.status+' '+u.slice(0,90));return r[como]()}).finally(()=>clearTimeout(t))},otra=(f,n=2)=>f().catch(e=>{if(!n)throw e;return new Promise(r=>setTimeout(r,1500)).then(()=>otra(f,n-1))});
 /* ----- un hilo aparte descifra los mapas y busca hacia dónde se mueven las nubes, para que el globo no se pare ----- */
 const OBRERO=()=>{
//@@FILE vivo_hilo.js
 };
 let ob=null,ni=0;const PEN={},manda=(q,a)=>new Promise((si,no)=>{if(!ob){ob=new Worker(URL.createObjectURL(new Blob(['('+OBRERO+')()'],{type:'text/javascript'})));ob.onmessage=e=>{const p=PEN[e.data.id];delete PEN[e.data.id];if(e.data.e)p[1](Error(e.data.e));else p[0](e.data.r)}}PEN[++ni]=[si,no];ob.postMessage({id:ni,q,a})});
 /* ----- qué hora es: la de la última imagen, que no depende del reloj del ordenador ----- */
 const ult=c=>otra(()=>baja(EUM+c.replace(':','/')+'/wms?service=WMS&version=1.3.0&request=GetCapabilities','text',{cache:'no-store'},20000).then(s=>{const m=/name="time" default="([^"]+)"/.exec(s),t=m?Date.parse(m[1]):NaN;if(!t)throw Error('hora '+c);return t}),1);
 async function reloj(){Z.est=1;if(HQ){RA();RB();FA();FB();FC()}try{const [g,i,n]=await Promise.all([GEO,IRM,NAT].map(c=>ult(c).catch(()=>0)));let m=g||i;
  // si no contestan los satélites, la hora es la del ordenador: los mapas, que vienen de otro sitio, se ven igual
  if(!m){const c=Math.floor((Date.now()-5*HO)/(6*HO))*6*HO;if(!/<Key>/.test(await baja(AWS+'?list-type=2&max-keys=1&prefix='+base(c,0).slice(AWS.length),'text',{cache:'no-store'},20000)))throw Error('hora');m=Date.now()-30*6e4}
  const T1=Math.floor(m/HO)*HO,T3=Math.floor(T1/(3*HO))*3*HO;Z.t0=T3-24*HO;Z.H=(T1-Z.t0)/HO;Z.ir=i||T3-3*HO;Z.na=n;const w=[];for(let h=0;h<=24;h+=3)w.push(h);if(Z.H>24)w.push(Z.H);Z.L={w,e:w,s:Array.from({length:Z.H+1},(_,i)=>i)};Z.est=2}catch(e){Z.est=-1;throw e}return Z}
 // hacia dónde queda el Sol a la hora h
 const sol=h=>{const T=Z.t0+h*HO,n=(T-Date.UTC(2000,0,1,12))/864e5,g=(357.529+.98560028*n)*G,q=280.459+.98564736*n,L=(q+1.915*Math.sin(g)+.020*Math.sin(2*g))*G,e=(23.439-.00000036*n)*G,de=Math.asin(Math.sin(e)*Math.sin(L)),eo=((q-Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/G+180)%360+360)%360-180;return dirG(-15*(T/HO%24-12)-eo,de/G)};
 /* ----- los mapas: modelo GFS, cada medio grado ----- */
 // campo de la página: [magnitud y altura en el archivo, por cuánto se multiplica, qué se le suma]
 const CAM={t0:['TMP:2 m above ground',1,-273.15],u0:['UGRD:10 m above ground',1,0],v0:['VGRD:10 m above ground',1,0],r0:['RH:2 m above ground',1,0],ps:['PRES:surface',.01,0],mslp:['PRMSL:mean sea level',.01,0],cloud:['TCDC:entire atmosphere',1,0],water:['PWAT:entire atmosphere (considered as a single layer)',1,0],rate:['PRATE:surface',3600,0],snod:['SNOD:surface',1,0],icec:['ICEC:surface',1,0]};for(const p of NIV.slice(1))for(const [k,v,s] of[['t','TMP',-273.15],['u','UGRD',0],['v','VGRD',0],['r','RH',0]])CAM[k+p]=[v+':'+p+' mb',1,s];
 // qué horas hay ya de una pasada del modelo (se lanza cada seis horas y tarda unas cuatro en publicarse); las de hace tiempo están enteras
 const PAS={},IDX={},base=(c,f)=>{const h=dd(c/HO%24);return AWS+'gfs.'+fecha(c)+'/'+h+'/atmos/gfs.t'+h+'z.pgrb2.0p50.f'+(f<100?'0':'')+dd(f)},pasada=c=>PAS[c]||(PAS[c]=Z.t0+24*HO-c>9*HO?Promise.resolve(null):otra(()=>baja(AWS+'?list-type=2&prefix='+base(c,0).slice(AWS.length,-2),'text',{cache:'no-store'},20000)).then(s=>new Set([...s.matchAll(/\.f(\d{3})\.idx</g)].map(m=>+m[1]))).catch(e=>{delete PAS[c];throw e}));
 // para cada hora, la pasada más reciente que la tenga, y en qué bytes de su archivo está cada campo
 async function indice(h){const t=Z.t0+h*HO;let c=Math.floor(t/(6*HO))*6*HO;for(let i=0;i<5;i++,c-=6*HO){const f=(t-c)/HO,s=await pasada(c);if(s&&!s.has(f))continue;const u=base(c,f),L=(await otra(()=>baja(u+'.idx','text',{},25000))).split('\n').filter(Boolean).map(l=>l.split(':')),q=f?f+' hour fcst':'anl',m={};L.forEach((l,i)=>{const k=l[3]+':'+l[4];if(l[5]===q&&!m[k])m[k]=[+l[1],L[i+1]?+L[i+1][1]-1:'']});return {u,m}}throw Error('sin mapa a las '+h)}
 const trozo=async(k,h)=>{const I=await (IDX[h]||(IDX[h]=indice(h).catch(e=>{delete IDX[h];throw e}))),b=I.m[CAM[k][0]];if(!b)throw Error('falta '+k);return otra(()=>baja(I.u,'arrayBuffer',{headers:{Range:'bytes='+b[0]+'-'+b[1]}}))};
 // un campo a una hora, en pasos enteros, como los de tierra.js
 const campo=(k,h)=>trozo(k,h).then(b=>manda('mapa',{b,m:CAM[k][1],s:CAM[k][2],p:PASO(k)}));
 /* ----- las imágenes ----- */
 const wms=(c,[o,n,w,h],W,H,t)=>otra(()=>baja(EUM+'wms?service=WMS&version=1.3.0&request=GetMap&styles=&crs=EPSG:4326&format=image/jpeg&layers='+c+'&bbox='+[n-h,o,n,o+w].join()+'&width='+W+'&height='+H+'&time='+iso(t),'blob').then(b=>{if(!/image/.test(b.type))throw Error('imagen '+c);return createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})}));
 /* De la imagen a la opacidad de las nubes: dos redes pequeñas (32 y 16 neuronas) que han aprendido de los cinco días guardados, en los que se separó con calma lo que es nube de lo que es suelo, mar, reflejo del sol o ciudades (imagen/red/). La A mira el GeoColour de Meteosat; la B, la imagen térmica y la de color natural del anillo de geoestacionarios, que cubren el resto del planeta. Ven, de cada punto, su color, el del suelo despejado, la altura del sol y cómo es lo que lo rodea, a uno y a cuatro grados */
 const PESO=/*@@REDES*/,pesos=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const v=new Float32Array(u.buffer),o=new Float32Array(v.length),pon=(i,j)=>o.set(v.subarray(4*j,4*j+4),4*i);
  // en el orden en que los lee el bucle de REDE: con cada cuatro neuronas de la primera capa, lo que cada una da a la segunda
  for(let i=0;i<8;i++){for(let q=0;q<25;q++)pon(i*41+q,i*25+q);for(let j=0;j<4;j++)for(let c=0;c<4;c++)pon(i*41+25+4*j+c,201+j*33+4*i+c)}for(let j=0;j<4;j++){pon(328+j,200+j*33);pon(332+j,333+j)}pon(336,332);return o};
 const LUM='float Y(vec3 c){return dot(c,vec3(.30,.59,.11));}\n',PRG={},pr=(n,f)=>PRG[n]||(PRG[n]=TIE.prog(CAB+f));
 const FA=()=>pr('a','uniform sampler2D tI;out vec4 o;'+LUM+'void main(){vec3 c=texelFetch(tI,ivec2(gl_FragCoord.xy),0).rgb;o=vec4(c,sqrt(Y(c)));}'),
  FB=()=>pr('b','uniform sampler2D tI,tN;uniform float uN;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o=vec4(uN>.5?texelFetch(tN,p,0).rgb:vec3(0.),texelFetch(tI,p,0).g);}'),
  FC=()=>pr('c','uniform sampler2D tB;out vec4 o;'+LUM+'void main(){vec4 c=texelFetch(tB,ivec2(gl_FragCoord.xy),0);o=vec4(sqrt(c.a),sqrt(Y(c.rgb)),0.,1.);}');
 // La red, en un bucle corto que va leyendo los pesos. Escrita entera daba lo mismo, pero el controlador de una gráfica Intel tardaba 27 s en prepararla, y así, 1,4 (portátil del profesor, 25 dic 2026). uNh vale 8, y va como variable para que el compilador no desenrolle el bucle
 const REDE=(()=>{let q=1,s='uniform int uNh;float red(vec4 x0,vec4 x1,vec4 x2,vec4 x3,vec4 x4,vec4 x5){vec4 k0=uW[328],k1=uW[329],k2=uW[330],k3=uW[331];for(int i=0;i<uNh;i++){int p=i*41;vec4 h=uW[p]';for(let j=0;j<6;j++)for(const c of'xyzw')s+='+uW[p+'+q+++']*x'+j+'.'+c;s+=';h=ac(h);';for(let j=0;j<4;j++)s+='k'+j+'+='+[...'xyzw'].map(c=>'uW[p+'+q+++']*h.'+c).join('+')+';';return s+'}return clamp(uW[336].x+dot(uW[332],ac(k0))+dot(uW[333],ac(k1))+dot(uW[334],ac(k2))+dot(uW[335],ac(k3)),0.,1.);}'})();
 const COMUN=`layout(std140) uniform Pesos{vec4 uW[337];};uniform vec4 uRec,uRi,uRs;uniform vec3 uS;uniform vec2 uTam;out vec4 o;const float PI=3.14159265,RA=PI/180.;
float ss(float x,float a,float b){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
vec4 ac(vec4 a){return max(a,.02*a);}
${REDE}
vec2 en(vec2 l,vec4 r){return vec2(l.x-r.x,r.y-l.y)/r.zw;}
// lo que comparten las dos: suelo del punto (b) y a su alrededor (b4), si es mar (m) y altura del sol (s)
#define PUNTO vec2 uv=gl_FragCoord.xy/uTam,l=vec2(uRec.x+uv.x*uRec.z,uRec.y-uv.y*uRec.w),ui=en(l,uRi),us=en(l,uRs);float cl=cos(l.y*RA);vec3 n=vec3(cl*cos(l.x*RA),cl*sin(l.x*RA),sin(l.y*RA));float s=dot(n,uS),ps=float(textureSize(tSu,0).x)/uRs.z,pi=float(textureSize(tI,0).x)/uRi.z;vec3 b=textureLod(tSu,us,max(0.,log2(ps/pi))).rgb;float b4=Y(textureLod(tSu,us,log2(4.*ps)).rgb),m=Y(b)<.10&&b.b>=b.r*.9?1.:0.;vec3 sl=vec3(ss(s,sin(-6.*RA),sin(2.*RA)),ss(s,sin(RA),sin(10.*RA)),ss(s,sin(8.*RA),sin(32.*RA)));
`;
 const RA=()=>pr('A','uniform sampler2D tI,tSu,tLz;uniform float uD;'+LUM+COMUN+`void main(){PUNTO float ct=n.x,te=acos(clamp(ct,-1.,1.))/RA,D=uD>.5?1.-ss(te,56.,66.):1.;if(D<=0.){o=vec4(0.);return;}
 vec4 c=textureLod(tI,ui,0.);vec3 w=normalize(vec3(6.6107,0.,0.)-n),r=2.*s*n-uS;float gl=exp((dot(r,w)-1.)*12.)*m,k=log2(pi);vec4 a=textureLod(tI,ui,k),d=textureLod(tI,ui,k+2.);float y1=Y(a.rgb),y4=Y(d.rgb),L=textureLod(tLz,vec2((l.x+180.)/360.,(90.-l.y)/180.),0.).r;
 // de noche y al amanecer, las ciudades encendidas parecen nubes: ahí se mira lo más oscuro que hay alrededor, a 15 y a 40 km
 float lw=(1.-ss(s,sin(5.*RA),sin(16.*RA)))*ss(L,.03,.14);if(lw>0.){vec4 f=c;for(int i=0;i<12;i++){float q=float(i)*.5236;vec2 e=(i%2==0?.14:.36)*vec2(cos(q)/cl,-sin(q))/uRi.zw;vec4 z=textureLod(tI,ui+e,0.);if(z.a<f.a)f=z;}c=mix(c,f,lw);}
 // de noche, el mar despejado de esta imagen no es negro del todo, y la red lo toma por un velo de nubes: se quita lo que no brilla más que el mar
 float op=red(c,vec4(b,m),vec4(s,sl),vec4((1.-ct)/.8,gl,L,y1),vec4(sqrt(max(y1-a.a*a.a,0.))*2.,(a.b-a.r)*2.,y4,sqrt(max(y4-d.a*d.a,0.))*2.),vec4(b4,0.,0.,0.));op*=mix(1.,ss(Y(c.rgb),.10,.18),m*(1.-ss(s,sin(-4.*RA),sin(3.*RA))));
 o=vec4(op,0.,0.,D);}`),
  RB=()=>pr('B','uniform sampler2D tI,tC,tSu;uniform float uN;'+LUM+COMUN+`void main(){PUNTO float la=abs(l.y),fu=1.-ss(la,69.,74.5);if(fu<=0.){o=vec4(0.);return;}
 vec4 c=textureLod(tI,ui,max(0.,log2(.45/cl))),a3=textureLod(tI,ui,3.),a5=textureLod(tI,ui,5.),a7=textureLod(tI,ui,7.);float r3=textureLod(tC,ui,3.).r,r5=textureLod(tC,ui,5.).r;vec4 q4=(l.x-vec4(-106.,-37.5,23.,97.))/6.;q4=exp(-q4*q4);float q=max(max(q4.x,q4.y),max(q4.z,q4.w));
 // la de color natural no vale con el sol muy bajo, ni donde está quemada, ni en las juntas entre satélites
 float hay=uN*(1.-(1.-ss(s,sin(15.*RA),sin(30.*RA)))*q)*ss(s,sin(5.*RA),sin(18.*RA))*(1.-ss(max(min(a3.r,min(a3.g,a3.b)),min(a5.r,min(a5.g,a5.b))),.60,.74)*(1.-ss(s,sin(18.*RA),sin(30.*RA))));
 // sobre el mar, y solo con la térmica, un velo tan tenue es la duda de la red, que no distingue las nubes bajas del agua: no se dibuja
 float op=red(vec4(c.a,c.rgb*hay),vec4(b,m),vec4(s,sl),vec4(hay,a3.a,sqrt(max(a3.a-r3*r3,0.))*3.,a5.a),vec4(sqrt(max(a5.a-r5*r5,0.))*3.,a7.a,Y(a3.rgb)*hay,Y(a5.rgb)*hay),vec4(b4,0.,0.,0.));op*=mix(1.,ss(op,.10,.34),m*(1.-hay));
 o=vec4(op*fu,0.,0.,1.);}`);
 const respiro=()=>new Promise(r=>{let f=false;const s=v=>{if(!f){f=true;r(v)}};requestAnimationFrame(()=>s(true));setTimeout(()=>s(false),120)});
 // los programas se preparan mientras llegan las imágenes, sin parar el globo
 const compila=async(...L)=>{for(const P of L)while(!TIE.lista(P))await respiro()};
 // la tarjeta hace una imagen cada vez, a franjas, entre fotograma y fotograma
 let tu=Promise.resolve();const turno=f=>{const p=tu.then(f);tu=p.catch(()=>{});return p};
 const MUN=[-180,90,360,180],DIS=[-76,62,152,124],TER=[-180,75,360,150];let WA=null,WB=null;
 // FRA: qué parte de una imagen del planeta se hace en cada fotograma. Se ajusta sola, para que el globo se siga moviendo con soltura mientras tanto: más si sobra tiempo, menos si el fotograma se alarga
 let FRA=.125;async function pasa(P,k,TT,W,R,h,q){const S=sol(h),z=2880*1440/(R.t[0]*R.t[1]);for(let y=0;y<1;){const a=Math.min(1,y+FRA*z),t=performance.now();TIE.pasa(P,k,TT,(u,g)=>{g.bindBufferBase(g.UNIFORM_BUFFER,0,W);g.uniform4f(u('uRec'),...R.r);g.uniform4f(u('uRi'),...R.i);g.uniform4f(u('uRs'),...R.s);g.uniform3f(u('uS'),...S);g.uniform2f(u('uTam'),...R.t);g.uniform1f(u(P===PRG.A?'uD':'uN'),q);g.uniform1i(u('uNh'),8)},y,a,R.sobre);y=a;if(!window.__ya&&await respiro()){const d=performance.now()-t;FRA=cl(FRA*(d>42?.7:d<24?1.25:1),.05,.4)}}}
 // una imagen grande se sube a la tarjeta en franjas de menos de un millón de puntos, una por fotograma: entera, el globo daba un tirón de una o dos décimas en un portátil sin tarjeta gráfica
 const sube=async(k,im)=>{const w=im.width,h=im.height,n=Math.ceil(w*h/9e5),y=i=>Math.round(h*i/n);TIE.vacia(k,w,h);for(let i=0;i<n;i++){const b=await createImageBitmap(im,0,y(i),w,y(i+1)-y(i),{premultiplyAlpha:'none',colorSpaceConversion:'none'});TIE.franja(k,b,y(i));b.close();if(!window.__ya)await respiro()}};
 const preA=async(b,W,H)=>{await sube('v/g',b);TIE.hoja('v/a',W,H,4,false);TIE.pasa(FA(),'v/a',[['tI','v/g']],()=>{});TIE.mip('v/a')};
 // el planeta a la hora h: la red B en todo y, encima, la A dentro del disco de Meteosat
 const mundo=(n,h,Ge,Ir,Na)=>turno(async()=>{WA=WA||TIE.pesos(pesos(PESO.A));WB=WB||TIE.pesos(pesos(PESO.B));await compila(RA(),FA(),...(Ir?[RB(),FB(),FC()]:[]));TIE.hoja('v/o',2880,1440,1,true);const t=[2880,1440];TIE.pasa(FA(),'v/o',[['tI','nada']],()=>{});
  if(Ir){await sube('v/i',Ir);if(Na)await sube('v/n',Na);TIE.hoja('v/b',Ir.width,Ir.height,4,true);TIE.pasa(FB(),'v/b',[['tI','v/i'],['tN',Na?'v/n':'nada']],(u,g)=>g.uniform1f(u('uN'),Na?1:0));TIE.mip('v/b');TIE.hoja('v/c',Ir.width,Ir.height,4,true);TIE.pasa(FC(),'v/c',[['tB','v/b']],()=>{});TIE.mip('v/c');await pasa(RB(),'v/o',[['tI','v/b'],['tC','v/c'],['tSu','suelo']],WB,{r:MUN,i:TER,s:MUN,t},h,Na?1:0)}
  if(Ge){await preA(Ge,Ge.width,Ge.height);await pasa(RA(),'v/o',[['tI','v/a'],['tSu','suelo'],['tLz','luces']],WA,{r:MUN,i:DIS,s:MUN,t,sobre:true},h,1)}
  TIE.mip('v/o');TIE.cambia('v/o',n);const z=Z.t0,m=await TIE.mira(n,720,360);if(Z.t0===z)MIR[n]=m});
 const TAM={e:[1440,816,360,204],s:[1472,960,368,240]},cerca=(n,k,h,Ge)=>turno(async()=>{WA=WA||TIE.pesos(pesos(PESO.A));await compila(RA(),FA());const [W,H,w2,h2]=TAM[k],r=REC[k].r;await preA(Ge,W,H);TIE.hoja('v/o',W,H,1,false);await pasa(RA(),'v/o',[['tI','v/a'],['tSu','suelo-'+k],['tLz','luces']],WA,{r,i:r,s:r,t:[W,H]},h,0);TIE.mip('v/o');TIE.cambia('v/o',n);const z=Z.t0,m=await TIE.mira(n,w2,h2);if(Z.t0===z)MIR[n]=m});
 /* ----- de una imagen a la siguiente ----- */
 const MIR={},FL={},nom=(k,h)=>N+'nub-'+k+dd(h);
 function mueve(k){const L=Z.L[k];for(let i=0;i+1<L.length;i++){const a=MIR[nom(k,L[i])],b=MIR[nom(k,L[i+1])],id=k+i;if(!a||!b||FL[id])continue;FL[id]=1;const [w,h]=k==='w'?[720,360]:TAM[k].slice(2),[gw,gh]=REC[k].m,z0=Z.t0;manda('flujo',[a,b,w,h,k==='w',gw,gh,k==='w'?5:k==='e'?9:14]).then(([u,v])=>{if(Z.t0!==z0||FL[id]!==1)return;if(k==='w')for(let j=0;j<gh;j++){const f=cl((74-Math.abs(90-(j+.5)*2))/5,0,1);for(let i=0;i<gw;i++){u[j*gw+i]*=f;v[j*gw+i]*=f}}TIE.flujo(N+'f'+id,u,v,gw,gh,k==='w',REC[k].r[2]/w);FL[id]=2;invalidate()}).catch(()=>{FL[id]=0})}}
 // las redes miran también el suelo despejado y las luces: se espera a que estén, pero no para siempre
 const listo=(...L)=>new Promise((si,no)=>{let n=0;(function m(){if(L.every(k=>FOTO[k]===2))si();else if(n++>200)no(Error('sin suelo'));else setTimeout(m,80)})()});
 // nieve en tierra y hielo en el mar, del último mapa
 const nieve=()=>Promise.all([trozo('snod',24),trozo('icec',24)]).then(([a,b])=>manda('blanco',{a,b})).then(d=>{TIE.imagen(N+'nieve',new ImageData(new Uint8ClampedArray(d.buffer),720,360),true,true)}).catch(()=>{});
 // trae y prepara una de las imágenes de hoy, por su nombre. La primera se enseña en cuanto llega la de Meteosat, sin esperar a las del resto del planeta
 let pri=true;async function trae(n){const q=n.slice(N.length);if(q==='nieve')return nieve();const k=q[4],h=+q.slice(5),t=Z.t0+h*HO;if(k!=='w'){const b=await wms(GEO,REC[k].r,...TAM[k].slice(0,2),t);await listo('suelo-'+k,'luces');await cerca(n,k,h,b);b.close&&b.close();mueve(k);return}
  const t3=Math.floor(t/(3*HO))*3*HO,ge=wms(GEO,DIS,1216,992,t),ir=wms(IRM,TER,2880,1200,Math.min(t3,Z.ir)),na=t3<=Z.na?wms(NAT,TER,2880,1200,t3):Promise.resolve(null),nulo=p=>p.catch(()=>null);
  if(pri){pri=false;const lejos=Promise.all([nulo(ir),nulo(na)]);const g=await nulo(ge);await listo('suelo','luces');const r=await Promise.race([lejos,new Promise(s=>setTimeout(s,350))]);if(g&&!r){await mundo(n,h,g,null,null);delete MIR[n];FOTO[n]=2;invalidate();const [a,b]=await lejos;if(a)await mundo(n,h,g,a,b);else MIR[n]=await TIE.mira(n,720,360);mueve('w');return}}
  const [g,a,b]=await Promise.all([nulo(ge),nulo(ir),nulo(na)]);if(!g&&!a)throw Error('sin imagen a las '+h);await listo('suelo','luces');await mundo(n,h,g,a,b);for(const x of[g,a,b])if(x&&x.close)x.close();mueve('w')}
 // al dejar de mirar el día de hoy, o al empezar otra ventana de 24 horas
 const suelta=()=>{for(const o of[MIR,FL,IDX,PAS])for(const k in o)delete o[k]};
 return {Z,HO,d:'hoy',reloj,sol,campo,trae,suelta,fl:(k,i)=>FL[k+i]===2,PRG,MIR,FL}})();

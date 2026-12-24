/* ================= estado ================= */
// capa: qué se ve; niv: nivel (0, la superficie; 1…5, los de NIV); hora: la de la imagen de satélite; lo, la: punto de medida
const nuevo=()=>({capa:'sat',niv:0,hora:12,lo:-3.7,la:40.4}),SESV=1;let S=nuevo(),LAB={};
const PM=()=>matchMedia('(max-width:820px),(max-height:520px)').matches,WIN=null,HL={show(){}},pres=()=>CAPAS[S.capa].niv?NIV[S.niv]:0;
const nivT=p=>p?p+' hPa':'Superficie',es=(v,d)=>v.toFixed(d).replace('.',',').replace('-','−'),dos=n=>(n<10?'0':'')+n;
const coor=(lo,la)=>[es(Math.abs(la),2)+'° '+(la<0?'S':'N'),es(Math.abs(lo),2)+'° '+(lo<0?'O':'E')];
const ROS=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'],rosa=g=>ROS[Math.round(g/22.5)%16];
/* ================= cámara y encuadre ================= */
// el sol: el 29 de octubre está a 13,4° S, y la ecuación del tiempo vale 16,2 min
const SOL=h=>dirG(-15*(h-12)-4.05,-13.4),V={lon:0,lat:36,d:3.4,inc:0,az:0},INI={lon:-2,lat:36},DMIN=.30,DMAX=6.5;let touched=false,D0=3.4,FOC=null,zb=null,fly=null,frame=0,sucio=true;
const invalidate=()=>{sucio=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)};
const incMax=d=>cl((1.9-d)/1.3,0,1)*1.18;
// de lejos se ve el globo entero, lo más grande que cabe; en el móvil, sin que lo tape la lectura: en vertical queda encima de ella y en horizontal, a su derecha
function sitio0(){const w=CM.w,h=CM.h,pm=PM(),b=typeof LEC==='object'?LEC.offsetHeight+12:100;if(pm&&h>w){const t=46,r=Math.min(w*.488,(h-t-b)/2);return {r,x:w/2,y:t+(h-t-b)/2}}const r=Math.min(h*.486,w*.488);return {r,x:pm?Math.max(w/2,Math.min(w-r-7,(typeof LEC==='object'?LEC.offsetWidth+14:270)+r)):w/2,y:h/2}}
function fitV0(){const f=CM.h/2/Math.tan(FOV/2),{r}=sitio0();return {tg:INI,dist:Math.sqrt((f/r)**2+1)-1,az:0,el:0}}
function camReset(){const v=fitV0();Object.assign(V,{lon:v.tg.lon,lat:v.tg.lat,d:v.dist,inc:0,az:0});D0=v.dist;invalidate()}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function flyTo(tg,d,a=V.az,e=V.inc){touched=true;fly={t0:performance.now(),dur:750,a:{...V},b:{lon:V.lon+vuelta(tg.lon-V.lon),lat:tg.lat,d,az:V.az+Math.atan2(Math.sin(a-V.az),Math.cos(a-V.az)),inc:e}};invalidate()}
function zoomTo(key,tg,d,a,e){if(zb&&zb.key===key){const p=zb.prev;zb=null;flyTo(p,p.d,p.az,p.inc);touched=p.touched;return}zb={key,prev:{...V,touched}};flyTo(tg,d,a,e)}
let DPR=1;function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;DPR=Math.max(Math.min(1,window.devicePixelRatio||1),Math.min(window.devicePixelRatio||1,2,Math.sqrt((COARSE?1750000:2600000)/(w*h))));CM.w=w;CM.h=h;{const q=sitio0();CM.cx=q.x;CM.cy=q.y}cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';if(!touched)camReset();invalidate()}
new ResizeObserver(size).observe(box);
// lleva el punto g de la Tierra a la posición (x, y) de la pantalla, girando el globo; el norte se queda donde está
function lleva(g,x,y){for(let i=0;i<7;i++){camara(V);const c=aTierra(x,y,true);if(!c)return;const [a,b]=lola(c),[e,f]=lola(g),k=i<2?1:.7,dl=vuelta(e-a)*k,dt=(f-b)*k;if(Math.abs(dl)+Math.abs(dt)<1e-5)break;V.lon=vuelta(V.lon+cl(dl,-40,40));V.lat=cl(V.lat+cl(dt,-30,30),-86,86)}camara(V)}
const rel=e=>{const b=box.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]};
function acerca(x,y,f){camara(V);const g=aTierra(x,y),d=cl(V.d*f,DMIN,DMAX);if(d===V.d)return;V.d=d;V.inc=Math.min(V.inc,incMax(d));touched=true;if(d>=fitV0().dist*.98)zb=null;if(g)lleva(g,x,y);invalidate()}
/* ================= arrastrar, acercar y señalar ================= */
let mode=null,down=null;const PTR=new Map(),dosP=()=>{const p=[...PTR.values()];return [Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};let pz=null;
box.addEventListener('contextmenu',e=>e.preventDefault());
const agarra=(x,y)=>{camara(V);const g=aTierra(x,y);return g?{g}:{x,y,lon:V.lon,lat:V.lat}},mueve=(o,x,y)=>{if(o.g)lleva(o.g,x,y);else{const r=CM.f/Math.sqrt((1+V.d)**2-1);V.lon=vuelta(o.lon-(x-o.x)/r/G);V.lat=cl(o.lat+(y-o.y)/r/G,-86,86)}};
box.addEventListener('pointerdown',e=>{try{box.setPointerCapture(e.pointerId)}catch(_){}const q=rel(e);PTR.set(e.pointerId,q);fly=null;if(PTR.size>=2){mode='dos';const d=dosP();pz={d:d[0],o:agarra(d[1],d[2]),x:d[1],y:d[2],d0:d[0],y0:d[2],x0:d[1],k:null,inc:V.inc,az:V.az};return}
 mode=e.button===2||e.shiftKey?'inc':'gira';down={x:q[0],y:q[1],mv:false,o:agarra(...q),inc:V.inc,az:V.az};box.classList.add('dragging')});
box.addEventListener('pointermove',e=>{if(!PTR.has(e.pointerId))return;const q=rel(e);PTR.set(e.pointerId,q);
 // con dos dedos: si se separan o se juntan, acercan; si van juntos hacia arriba o hacia abajo, inclinan la vista (de cerca)
 if(mode==='dos'){const [d,x,y]=dosP();if(!pz.k){if(Math.abs(d-pz.d0)>14)pz.k='z';else if(Math.hypot(x-pz.x0,y-pz.y0)>16)pz.k=incMax(V.d)>.1&&Math.abs(y-pz.y0)>1.6*Math.abs(x-pz.x0)?'i':'z'}if(pz.k==='z'){const f=pz.d/Math.max(d,1);V.d=cl(V.d*f,DMIN,DMAX);V.inc=Math.min(V.inc,incMax(V.d));mueve(pz.o,x,y)}else if(pz.k==='i')V.inc=cl(pz.inc-(y-pz.y0)*.006,0,incMax(V.d));if(pz.k){touched=true;invalidate()}pz.d=d;return}
 if(!down)return;if(!down.mv&&Math.hypot(q[0]-down.x,q[1]-down.y)>5)down.mv=true;if(!down.mv)return;touched=true;if(mode==='inc'){V.inc=cl(down.inc-(q[1]-down.y)*.006,0,incMax(V.d));V.az=down.az-(q[0]-down.x)*.006}else mueve(down.o,...q);invalidate()});
let T1=0,X1=null;function suelta(e){if(!PTR.delete(e.pointerId))return;if(mode==='dos'){if(PTR.size<2){mode=null;down=null;pz=null}return}
 if(down&&!down.mv&&e.type==='pointerup'&&e.button===0){const q=[down.x,down.y],t=e.timeStamp;if(t-T1<340&&X1&&Math.hypot(q[0]-X1[0],q[1]-X1[1])<14){T1=0;doble(...q)}else{T1=t;X1=q;camara(V);const p=aTierra(...q);if(p){S.lo=+vuelta(lola(p)[0]).toFixed(2);S.la=+lola(p)[1].toFixed(2);SO.toca++;lee();coloca()}}}mode=null;down=null;box.classList.remove('dragging')}
for(const k of['pointerup','pointercancel'])box.addEventListener(k,suelta);
function doble(x,y){if(zb){zoomTo(zb.key);return}camara(V);const p=aTierra(x,y);if(p){const [lon,lat]=lola(p);zoomTo('pt',{lon,lat:cl(lat,-86,86)},Math.max(DMIN,Math.min(.95,V.d*.45)))}}
box.addEventListener('wheel',e=>{e.preventDefault();fly=null;acerca(...rel(e),Math.exp(e.deltaY*(e.ctrlKey?.01:.0012)))},{passive:false});
/* ================= lo que hay que traer de la red ================= */
const IM={},FOTO={},cargaIm=n=>IM[n]||(IM[n]=fetch(DIR+n+'.webp').then(r=>{if(!r.ok)throw Error(n);return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).catch(e=>{IM[n]=null;throw e}));
const pideIm=(n,k,rep)=>{if(FOTO[n])return;FOTO[n]=1;cargaIm(n).then(b=>{TIE.imagen(k,b,rep);b.close&&b.close();FOTO[n]=2;invalidate()}).catch(()=>{FOTO[n]=0})};
// teselas con más detalle: las que se ven, cuando hacen falta; de dos en dos
let enC=0;function teselas(){if(S.capa!=='sat'||!TIE.ok)return;const k=CM.f*DPR/V.d*G;if(k<(COARSE?13:10.5))return;const L=new Map(),n=7;for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const p=aTierra(CM.w*i/n,CM.h*j/n);if(!p)continue;const [a,b]=lola(p),t=Math.floor((a+180)/90)%4+(b>=0?0:4),r=dot(p,uni(CM.P));L.set(t,Math.max(L.get(t)||0,r));if(k>18&&a>-22&&a<22&&b>23&&b<67)L.set(8,2)}
 for(const [t] of[...L].sort((a,b)=>b[1]-a[1]).slice(0,TIE.te.n)){TIE.usa(t);if(TIE.te.pos[t]<0&&enC<2){const m=t===8?'dia-eu':'dia-'+(t%4)+(t>>2);enC++;cargaIm(m).then(b=>{TIE.tesela(t,b);invalidate()}).catch(()=>{}).finally(()=>{enC--;invalidate()})}}}
// la imagen de Meteosat de la hora elegida; mientras llega, sigue la anterior
let METV=-1,METQ=-1;const METL=[];function meteosat(){if(METV===S.hora||METQ===S.hora)return;const h=METQ=S.hora,n='mtg-'+dos(h);cargaIm(n).then(b=>{METL.push(n);while(METL.length>9){const q=METL.shift();if(!METL.includes(q)&&q!==n)IM[q]=null}if(METQ!==h)return;TIE.imagen('tMet',b,false);METV=h;METQ=-1;invalidate();lee();for(const q of[(h+1)%24,(h+23)%24])cargaIm('mtg-'+dos(q)).then(()=>METL.push('mtg-'+dos(q))).catch(()=>{})}).catch(()=>{if(METQ===h)METQ=-1})}
/* ================= la capa que se ve ================= */
let PUE='',ERR=false;const lista=(c,p)=>archivos(c,p).every(n=>LISTO[n]),LISTO={};
function pideDatos(L){for(const n of L)if(!LISTO[n])trae(n).then(()=>{LISTO[n]=true;ERR=false;invalidate();lee()}).catch(()=>{ERR=true;lee()})}
// pone en la tarjeta el campo de la capa, si ya están sus datos; devuelve si se puede ver
function campoCapa(){const C=CAPAS[S.capa],p=pres();if(S.capa==='sat')return true;pideDatos(archivos(S.capa,p));if(p)pideDatos(['perfiles']);pideIm('octubre','tRel',true);if(!lista(S.capa,p)||p&&!LISTO.perfiles)return false;const id=S.capa+p;if(PUE!==id){PUE=id;if(S.capa==='vel')TIE.campo('C',DAT['u'+p],DAT['v'+p]);else TIE.campo('C',DAT[C.k(p)],null,S.capa==='pres'?1000:0);if(p){const m=[0,1].map(i=>{const a=DAT.ps[i],z=DAT['z'+p][i],h=DAT.z0[i];return [a.map(v=>v-p),z.map((v,j)=>cl(v-h[j],-900,900))]});TIE.campo('M',[m[0][0],m[1][0]],[m[0][1],m[1][1]])}TIE.rampa(RAMPA[C.c])}return true}
/* ================= el viento ================= */
// Cada trazo es el camino que recorre el aire en un rato fijo: cuanto más largo, más viento. Se mueve con él y, al cabo de dos o tres segundos, sale otro en un sitio al azar
const VI={on:false,L:[],d:new Float32Array(26000*5),n:0},KV=10,VEL=4.2;const vientoOn=()=>AUGON||S.capa==='vel',pV=()=>S.capa==='vel'||CAPAS[S.capa].niv?NIV[S.niv]:0;
const nTr=()=>Math.round(cl(CM.w*CM.h/620,260,COARSE?1000:1700));
function nace(o,al){for(let i=0;i<6;i++){const p=aTierra(Math.random()*CM.w,Math.random()*CM.h);if(p){o.p=p;o.H=[p];o.t=al?Math.random()*2.6:0;o.T=2.2+Math.random()*1.2;o.dt=0;return}}o.p=null}
function vientoPaso(dt,quieto){const p=pV(),F=p?'altura':'superficie';if(!LISTO[F]){pideDatos([F]);VI.n=0;return false}if(p&&!LISTO.perfiles)pideDatos(['perfiles']);camara(V);const N=nTr();while(VI.L.length<N){const o={};nace(o,true);VI.L.push(o)}VI.L.length=N;const rp=V.d/CM.f,h=.36/KV;let n=0;const D=VI.d;
 for(const o of VI.L){if(!o.p||o.t>o.T||!aPant(o.p)){nace(o);if(!o.p)continue}
  o.t+=dt;o.dt+=dt;let k=0;const va=(q,s)=>{const [lo,la]=lola(q);if(suelo(lo,la,p))return null;const w=viento(lo,la,p),c=Math.max(.02,Math.cos(la*G)),e=[-Math.sin(lo*G),Math.cos(lo*G),0],m=[-q[2]*Math.cos(lo*G),-q[2]*Math.sin(lo*G),c],r=VEL*rp*s;return uni(suma(suma(q,e,w.u*r),m,w.v*r))};
  if(quieto&&o.H.length<KV){while(o.H.length<KV){const q=va(o.H[0],h);if(!q)break;o.H.unshift(q)}o.p=o.H[0]}
  while(o.dt>=h&&k++<8){o.dt-=h;const q=va(o.H[0],h);if(!q){o.t=9;break}o.H.unshift(q);if(o.H.length>KV)o.H.length=KV}
  const pr=va(o.H[0],o.dt);if(!pr){o.t=9;continue}o.p=o.H[0];
  const al=Math.min(1,o.t/.35,(o.T-o.t)/.35);if(al<=0)continue;let a=aPant(pr);for(let i=0;i<o.H.length&&a&&n<TIE.NV;i++){let b=aPant(o.H[i]);if(!b)break;if(i===KV-1){const f=1-o.dt/h,z=i?aPant(o.H[i-1]):a;b=[z[0]+(b[0]-z[0])*f,z[1]+(b[1]-z[1])*f]}D[5*n]=a[0];D[5*n+1]=a[1];D[5*n+2]=b[0];D[5*n+3]=b[1];D[5*n+4]=al;n++;a=b}}
 VI.n=n;return true}
/* ================= bucle ================= */
let LT=0,ESP=true,NF=0;
function loop(now){frame=0;if(document.hidden||ESP)return;const dt=cl((now-LT)/1000,0,.1);LT=now;
 if(fly){const u=Math.min(1,(now-fly.t0)/fly.dur),e=ease(u);for(const k of['lon','lat','az','inc'])V[k]=fly.a[k]+(fly.b[k]-fly.a[k])*e;V.d=Math.exp(Math.log(fly.a.d)+(Math.log(fly.b.d)-Math.log(fly.a.d))*e);V.lon=vuelta(V.lon);sucio=true;if(u>=1)fly=null}
 const vi=vientoOn(),mueve=vi&&!window.__frz;if(window.__draw===false){if(sucio){sucio=false;camara(V);campoCapa();if(S.capa==='sat')meteosat();NF++;coloca()}if(vi)vientoPaso(dt);if(vi||fly)frame=requestAnimationFrame(loop);return}
 if(sucio){sucio=false;camara(V);const ve=campoCapa();if(ve||!NF){VISTA=ve?{c:S.capa,p:pres()}:{c:'sat',p:0}}const q=VISTA,Q=CAPAS[q.c];if(q.c==='sat'){pideIm('dia','tDia',true);pideIm('luces','tLuz',true);meteosat();teselas()}
  const [a,b]=Q.r?Q.r(q.p):[0,1];TIE.globo({M:q.c==='sat'?0:1,S:SOL(METV<0?S.hora:METV),iso:q.c==='pres',L:[a,b,q.c==='pres'?1000:0,q.c==='vel'?1:Q.log?2:0],ni:q.p?1:0,mal:V.d>1.6?30:10,met:METV<0?0:1,costa:q.c==='sat'?0:(V.d<1.2?1.5:1.15)*(PM()?.66:1),color:q.c==='pres'?[.03,.06,.12,.82]:q.c==='nub'?[.93,.50,.10,.95]:null},DPR);NF++;coloca();rotula(q.c==='pres')}
 if(vi)vientoPaso(mueve?dt:0,!mueve);else VI.n=0;TIE.pinta(DPR,VI.d,VI.n,PM()?.74:1);
 if(mueve||fly||sucio)frame=requestAnimationFrame(loop)}
let VISTA={c:'sat',p:0};
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0}else invalidate()});
/* ================= los números de las isobaras ================= */
// Van pegados a la Tierra, bien repartidos: cuanto más cerca se mira, más hay
const ROT=document.createElement('canvas'),RX=ROT.getContext('2d');ROT.className='rot';box.appendChild(ROT);let ISO=null,rotV=false;
function isobaras(){const [a]=DAT.mslp,w=360,h=181,q=(i,j)=>a[j*w+(i+w)%w],s=new Float32Array(w*h);for(let j=1;j<h-1;j++)for(let i=0;i<w;i++){let t=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)t+=q(i+x,j+y)*(x?1:4)*(y?1:4);s[j*w+i]=t/36}
 const C=[];for(let j=14;j<h-14;j++)for(let i=0;i<w;i++){const A=s[j*w+i],B=s[j*w+(i+1)%w],n=Math.floor(Math.max(A,B)/4)*4;if(n>Math.min(A,B)&&Math.abs(A-B)<2.4&&Math.abs(A-B)>.12){const lo=vuelta(i+(n-A)/(B-A)),la=90-j;C.push({n,p:dirG(lo,la),k:Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1+(n%20?.45:0)})}}C.sort((x,y)=>x.k-y.k);ISO=[];for(const g of[21,11,5.5]){const c=Math.cos(g*G);for(const o of C)if(!o.s&&ISO.every(z=>dot(z.p,o.p)<c)){o.s=g;ISO.push(o)}}}
// lo que hay encima del globo (lectura, botones y panel): ahí no se escribe ningún número, para que no asome cortado
let TAP=[],TAK='';
function tapan(){const k=CM.w+'x'+CM.h;if(k===TAK)return TAP;TAK=k;const b=cv.getBoundingClientRect();TAP=[LEC,...box.parentElement.querySelectorAll('.ctls button'),mcBox].map(e=>e.getBoundingClientRect()).filter(q=>q.width).map(q=>[q.left-b.left-19,q.top-b.top-10,q.right-b.left+19,q.bottom-b.top+10]);return TAP}
function pintaNum(x,todo){const tp=todo?[]:tapan();const g=V.d/3.4*21;x.font='600 11.5px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const N=uni(CM.P);for(const o of ISO){if(o.s<g*.55||dot(o.p,N)<.42&&V.d>1)continue;const q=aPant(o.p);if(!q||q[0]<14||q[1]<10||q[0]>CM.w-14||q[1]>CM.h-10||tp.some(t=>q[0]>t[0]&&q[1]>t[1]&&q[0]<t[2]&&q[1]<t[3]))continue;x.lineWidth=3.4;x.strokeStyle='rgba(10,20,34,.72)';x.strokeText(o.n,q[0],q[1]);x.fillStyle='#fff';x.fillText(o.n,q[0],q[1])}}
function rotula(on){if(!on&&!rotV)return;const w=Math.round(CM.w*DPR),h=Math.round(CM.h*DPR);if(ROT.width!==w||ROT.height!==h){ROT.width=w;ROT.height=h}RX.setTransform(1,0,0,1,0,0);RX.clearRect(0,0,w,h);rotV=on;if(!on)return;if(!ISO)isobaras();RX.setTransform(DPR,0,0,DPR,0,0);pintaNum(RX)}
/* ================= la marca del punto y la lectura ================= */
const MAR=document.createElement('div');MAR.className='mar';MAR.innerHTML='<svg width="38" height="38" viewBox="-19 -19 38 38" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="rgba(8,14,24,.62)" stroke-width="4.2"><circle r="8.5"/><path d="M0 -16.500V-12M0 16.500V12M-16.500 0H-12M16.500 0H12"/></g><g stroke="#fff" stroke-width="2"><circle r="8.5"/><path d="M0 -16.500V-12M0 16.500V12M-16.500 0H-12M16.500 0H12"/></g></g><circle r="1.700" fill="#fff" stroke="rgba(8,14,24,.62)" stroke-width="1"/></svg>';box.appendChild(MAR);
function coloca(){camara(V);const q=aPant(dirG(S.lo,S.la));MAR.style.visibility=q&&q[0]>-20&&q[0]<CM.w+20&&q[1]>-20&&q[1]<CM.h+20?'visible':'hidden';if(q)MAR.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`}
var LEC=document.createElement('div');LEC.id='pinL';LEC.className='pin lect fix ear';LEC.setAttribute('aria-live','polite');LEC.innerHTML='<div class="lx"><div class="l1"><b></b><span></span></div><div class="l2"><strong></strong><div class="l3"><span></span><span></span></div></div><div class="l4"><canvas></canvas><i></i><div></div><p>Imágenes: NASA y EUMETSAT</p></div></div>';box.appendChild(LEC);for(const k of['pointerdown','dblclick','wheel'])LEC.addEventListener(k,e=>e.stopPropagation());
const LE={b:LEC.querySelector('.l1 b'),f:LEC.querySelector('.l1 span'),v:LEC.querySelector('strong'),c:LEC.querySelectorAll('.l3 span')[0],w:LEC.querySelectorAll('.l3 span')[1],e:LEC.querySelector('.l4'),k:LEC.querySelector('.l4 canvas'),i:LEC.querySelector('.l4 i'),m:LEC.querySelector('.l4 div')};
const txt=(e,t)=>{if(e._t!==t){e._t=t;e.innerHTML=t}};
// lo que se mide en el punto: número y texto; mientras llegan los datos, puntos suspensivos
function medida(){const C=CAPAS[S.capa],p=pres();if(S.capa==='sat')return {t:coor(S.lo,S.la).join('&ensp;'),no:1};if(!lista(S.capa,p)||p&&!LISTO.perfiles)return {t:ERR?'sin conexión':'…'};if(suelo(S.lo,S.la,p))return {t:'bajo el suelo',no:1};const v=S.capa==='vel'?viento(S.lo,S.la,p).m:vale(C.k(p),S.lo,S.la);return {v,t:es(v,C.d)+' <small>'+C.u+'</small>'}}
function lee(){const C=CAPAS[S.capa],p=pres(),m=medida(),[la,lo]=coor(S.lo,S.la),alt=S.capa==='sat'?'':C.niv?(p?p+' hPa':S.capa==='vel'?'superficie (10 m)':'superficie (2 m)'):C.alt;
 txt(LE.b,C.n+(alt?', <em>'+alt+'</em>':''));txt(LE.f,'29 oct. 2024, '+dos(S.capa==='sat'?S.hora:12)+':00 UTC');txt(LE.v,m.t);LE.v.classList.toggle('no',!!m.no||m.t==='sin conexión');txt(LE.c,S.capa==='sat'?'':la+'&ensp;'+lo);
 let w='';if(vientoOn()){const q=pV();if(LISTO[q?'altura':'superficie']&&(!q||LISTO.perfiles)&&!suelo(S.lo,S.la,q)){const z=viento(S.lo,S.la,q);w=(S.capa==='vel'?'viento ':'viento '+es(z.m,1)+' m/s ')+(z.m<.25?'en calma':'del '+rosa(z.de)+' ('+Math.round(z.de)%360+'°)')}}txt(LE.w,w);
 LE.e.classList.toggle('cre',!C.u);if(C.u){const id=S.capa+p;if(LE.id!==id){LE.id=id;const c=LE.k,x=c.getContext('2d');c.width=256;c.height=1;const g=x.createLinearGradient(0,0,256,0);RAMPA[C.c].forEach((h,i,L)=>g.addColorStop(i/(L.length-1),h));x.fillStyle=g;x.fillRect(0,0,256,1);const [a,b,st]=C.r(p),T=C.log?[0,1,3,10,32]:Array.from({length:Math.floor((b-a)/st+1e-6)+1},(_,i)=>a+i*st);LE.m.innerHTML=T.map(v=>'<span style="left:'+(100*parte(C,p,v)).toFixed(1)+'%">'+es(v,0)+'</span>').join('')}LE.i.style.visibility=m.v===undefined?'hidden':'';if(m.v!==undefined)LE.i.style.left=100*cl(parte(C,p,m.v),0,1)+'%'}}
/* ================= lo que hace el alumno ================= */
const SO={toca:0};
function setCapa(c){if(!CAPAS[c]||c===S.capa)return;S.capa=c;lee();mcSync();invalidate()}
function setNiv(n){n=cl(Math.round(n),0,5);if(n===S.niv)return;S.niv=n;lee();mcSync();invalidate()}
function setHora(h){h=((Math.round(h)%24)+24)%24;if(h===S.hora)return;S.hora=h;lee();mcSync();invalidate()}
function setPunto(lo,la){S.lo=vuelta(lo);S.la=cl(la,-90,90);lee();coloca()}
// guarda en una imagen lo que se ve, con un pie que dice qué es
function captura(){if(!NF)return null;camara(V);sucio=true;const f=frame;loop(performance.now());const C=CAPAS[S.capa],p=pres(),W=cv.width,k=W/Math.max(CM.w,1),z=Math.max(1,W/1100)*(W<900?1.25:1),H=Math.round(96*z),c=document.createElement('canvas');c.width=W;c.height=cv.height+H;const x=c.getContext('2d');x.drawImage(cv,0,0);if(rotV){x.save();x.scale(k,k);pintaNum(x,true);x.restore()}
 const q=aPant(dirG(S.lo,S.la));if(q){x.save();x.translate(q[0]*k,q[1]*k);x.scale(k,k);for(const [g,l] of[['rgba(8,14,24,.62)',4.2],['#fff',2]]){x.strokeStyle=g;x.lineWidth=l;x.lineCap='round';x.beginPath();x.arc(0,0,8.5,0,7);for(const [a,b] of[[0,-1],[0,1],[-1,0],[1,0]]){x.moveTo(a*12,b*12);x.lineTo(a*16.5,b*16.5)}x.stroke()}x.restore()}
 x.fillStyle='#0c1420';x.fillRect(0,cv.height,W,H);x.save();x.translate(18*z,cv.height);x.scale(z,z);const t=(s,a,b,n,f='600',o='left',w)=>{x.font=f+' '+n+'px Inter,system-ui,sans-serif';x.textAlign=o;x.fillText(s,a,b,w)};const li=e=>{const d=document.createElement('div');d.innerHTML=e;return d.textContent},an=W/z-36;x.fillStyle='#fff';t(li(LE.b._t),0,28,17,'700','left',an*.6);t(li(LE.f._t),an,28,14,'600','right');x.fillStyle='#cfdae6';t((S.capa==='sat'?'':li(LE.c._t)+'     ')+li(LE.v._t||'')+(LE.w._t?'     '+LE.w._t:''),0,50,14,'600','left',an);
 if(C.u){const g=x.createLinearGradient(0,0,Math.min(420,an*.62),0),l=Math.min(420,an*.62);RAMPA[C.c].forEach((h,i,L)=>g.addColorStop(i/(L.length-1),h));x.fillStyle=g;x.fillRect(0,62,l,8);x.fillStyle='#cfdae6';for(const s of LE.m.children)t(s.textContent,parseFloat(s.style.left)/100*l,84,11,'600',parseFloat(s.style.left)<3?'left':parseFloat(s.style.left)>97?'right':'center')}
 x.fillStyle='#8fa0b2';t(S.capa==='sat'?'Imágenes: NASA (VIIRS) y EUMETSAT (Meteosat-12)':'Datos: NOAA (GFS)',an,84,11,'500','right');x.restore();
 const n=[C.n.replace(/ /g,'_').toLowerCase(),C.niv?p?p+'hPa':'superficie':S.capa==='sat'?dos(S.hora)+'UTC':'',...coor(S.lo,S.la).map(t=>t.replace('° ','').replace(',','.'))].filter(Boolean).join('_').normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'.png';return {c,n}}
function guarda(){const o=captura();if(!o)return;SO.foto=(SO.foto||0)+1;o.c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=o.n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
function reinicio(){S=nuevo();lee();mcSync()}
function applyState(){lee();mcSync()}
function augSync(){lee()}
function sesLoad(s,x,f){S=Object.assign(nuevo(),{capa:CAPAS[s.capa]?s.capa:'sat',niv:Math.round(f('niv',0,5,0)),hora:Math.round(f('hora',0,23,12)),lo:f('lo',-180,180,-3.7),la:f('la',-90,90,40.4)})}
//@@COMUN sesion y mandos
/* ================= panel ================= */
const K_=Object.keys(CAPAS);for(const L of[K_.slice(0,4),K_.slice(4)])mcTabs(L.map(k=>[k,CAPAS[k].b]),()=>S.capa,setCapa,'Qué se ve').classList.add('capas');
mcSl(()=>S.capa==='sat'?{l:()=>'<b>'+dos(S.hora)+':00</b> UTC',n:'Hora de la imagen',a:0,b:23,s:1,f:1,g:()=>S.hora,w:setHora}:CAPAS[S.capa].niv?{l:()=>'<b>'+nivT(NIV[S.niv])+'</b>',n:'Nivel',a:0,b:5,s:1,f:1,g:()=>S.niv,w:setNiv}:null);
mcActs([{h:()=>'<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M1.700 3.300 H4.600 L5.700 1.500 H10.300 L11.400 3.300 H14.300 V11.500 H1.700 Z" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round"/><circle cx="8" cy="7.100" r="2.300" fill="none" stroke="currentColor" stroke-width="1.400"/></svg><span>Guardar imagen</span>',on:guarda}]);
/* ================= arranque ================= */
{const q=new URLSearchParams(location.search).get('lab'),b=document.querySelector('header a.back'),L={agua:0};if(b&&q&&L.hasOwnProperty(q))document.body.dataset.lab=q}
if(!HQ){const m=document.createElement('p');m.className='sinGL';m.textContent='Este navegador no puede dibujar el globo: hace falta WebGL 2.';box.appendChild(m)}
sesIni(sesLoad);applyState();size();
if(HQ){pideDatos(['superficie']);fetch(DIR+'costas.bin').then(r=>r.arrayBuffer()).then(b=>{TIE.costas(new Int16Array(b));invalidate()}).catch(()=>{});
 const ya=()=>{ESP=false;invalidate();requestAnimationFrame(()=>requestAnimationFrame(()=>cv.classList.add('ya')))};(function mira(n){const hay=S.capa==='sat'?FOTO.dia===2:campoCapa()&&FOTO.octubre===2;if((hay||n>160)&&TIE.listos())ya();else{if(S.capa==='sat')pideIm('dia','tDia',true);setTimeout(()=>mira(n+1),50)}})(0)}
window.__env=1;window.__app={S:()=>S,LABF:()=>LAB,V,CM,TIE,VI,SO,DAT,LISTO,CAPAS,NIV,vale,viento,suelo,setCapa,setNiv,setHora,setPunto,setAug,captura,camara,aPant,aTierra,lola,dirG,inv:invalidate,medida,LEC,camState:()=>({...V}),reini:reinicio,FOTO,MET:()=>METV,NF:()=>NF,paso:dt=>vientoPaso(dt),
 // vista para las capturas de la tarjeta: longitud, latitud, distancia, inclinación, hacia dónde queda el norte
 view:(lon,lat,d,inc=0,az=0)=>{fly=null;Object.assign(V,{lon,lat,d,inc,az});touched=true;invalidate()},BAKE:{done:1,busy:false,want:false,per:1},uL:{},R3:{getContext:()=>GL}};
//@@COMUN arranque del sonido

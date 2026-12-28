/* ================= estado ================= */
// dia: cuál de DIAS; capa: qué se ve; niv: nivel (0, la superficie; 1…5, los de NIV); hora: desde el principio del día elegido (del de hoy, desde ayer a estas horas), en punto en la imagen de satélite (el día del eclipse, cada diez minutos) y de tres en tres en los mapas; lo, la: punto de medida
// ms: del día de hoy, el momento que se está viendo, para volver a él al entrar de nuevo aunque haya pasado un rato; con la última imagen de satélite a la vista, 0: se vuelve a la última
const nuevo=()=>({dia:0,capa:'sat',niv:0,hora:VIVO.Z.H,lo:-3.7,la:40.4,get ms(){return VV(this.dia)&&VIVO.Z.est===2&&!(this.capa==='sat'&&this.hora>=VIVO.Z.H)?momento(this.dia,this.hora):0}}),SESV=3;let VUELVE=0;let S=nuevo(),LAB={};
const PM=()=>matchMedia('(max-width:820px),(max-height:520px)').matches,WIN=null,MDAQ=null,HL={show(){}},pres=()=>CAPAS[S.capa].niv?NIV[S.niv]:0;
const nivT=p=>p?p+' hPa':'Superficie',es=(v,d)=>v.toFixed(d).replace('.',',').replace('-','−'),dos=n=>(n<10?'0':'')+n,hm=h=>dos(Math.floor(h+1e-6))+':'+dos(Math.round((h-Math.floor(h+1e-6))*60));
const coor=(lo,la)=>[es(Math.abs(la),2)+'° '+(la<0?'S':'N'),es(Math.abs(lo),2)+'° '+(lo<0?'O':'E')];
const ROS=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSO','SO','OSO','O','ONO','NO','NNO'],rosa=g=>ROS[Math.round(g/22.5)%16];
/* ================= cámara y encuadre ================= */
// DV: el día que se está dibujando; al elegir otro, sigue hasta que llegan sus imágenes. SOL: dónde está el Sol en el cenit; ECL: el Sol y la Luna, el día del eclipse
let DV=0;const polo=(z,x)=>z[0]+x*(z[1]+x*z[2]),astro=(q,h)=>{const x=h-18,r=polo(q[2],x),d=dirG(polo(q[0],x)-15.0410686*x,polo(q[1],x));return [d,r]},SOL=h=>{const D=DIAS[DV];return D.vivo?VIVO.sol(h):D.ec?astro(D.ec[0],h)[0]:dirG(-15*(h-12)-D.eot/4,D.dec)},ECL=h=>{const D=DIAS[DV];if(!D.ec||h<15||h>20.5)return null;const [m,d]=astro(D.ec[1],h);return [m[0]*d,m[1]*d,m[2]*d,astro(D.ec[0],h)[1]]},V={lon:0,lat:36,d:3.4,inc:0,az:0},INI={lon:-2,lat:36},DMIN=.30,DMAX=6.5;let touched=false,D0=3.4,FOC=null,zb=null,fly=null,frame=0,sucio=true;
const invalidate=()=>{sucio=true;if(!frame&&!document.hidden)frame=requestAnimationFrame(loop)};
const incMax=d=>cl((1.9-d)/1.3,0,1)*1.18;
// de lejos se ve el globo entero, lo más grande que cabe, algo a la derecha de los días; en el móvil, sin que lo tape la lectura: en vertical, la lectura solo le tapa el sur, para que se vea grande también en un móvil pequeño, y en horizontal queda a su derecha
function sitio0(){const w=CM.w,h=CM.h,pm=PM(),b=typeof LEC==='object'?LEC.offsetHeight+12:100;if(pm&&h>w){const t=46,q=(h-t-b)/2,r=Math.min(w*.488,q+b*.42);return {r,x:w/2,y:t+Math.max(q,r)}}const r=Math.min(h*.486,w*.488);return {r,x:pm?Math.max(w/2,Math.min(w-r-7,(typeof LEC==='object'?LEC.offsetWidth+14:270)+r)):Math.max(w/2,Math.min(w-r-8,w/2+46)),y:h/2}}
function fitV0(){const f=CM.h/2/Math.tan(FOV/2),{r}=sitio0();return {tg:INI,dist:Math.sqrt((f/r)**2+1)-1,az:0,el:0}}
function camReset(){const v=fitV0();Object.assign(V,{lon:v.tg.lon,lat:v.tg.lat,d:v.dist,inc:0,az:0});D0=v.dist;invalidate()}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function flyTo(tg,d,a=V.az,e=V.inc){touched=true;fly={t0:performance.now(),dur:750,a:{...V},b:{lon:V.lon+vuelta(tg.lon-V.lon),lat:tg.lat,d,az:V.az+Math.atan2(Math.sin(a-V.az),Math.cos(a-V.az)),inc:e}};invalidate()}
function zoomTo(key,tg,d,a,e){if(zb&&zb.key===key){const p=zb.prev;zb=null;flyTo(p,p.d,p.az,p.inc);touched=p.touched;return}zb={key,prev:{...V,touched}};flyTo(tg,d,a,e)}
let DPR=1;function size(){const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;DPR=Math.max(Math.min(1,window.devicePixelRatio||1),Math.min(window.devicePixelRatio||1,2,Math.sqrt((COARSE?1750000:2600000)/(w*h))));CM.w=w;CM.h=h;box.parentElement.classList.toggle('estr',!PM()&&w<780);
 // si en una ventana estrecha los botones de arriba ocupan dos filas, la hoja del calendario baja
 {const b=box.parentElement.querySelector('.ctls .ctl').getBoundingClientRect().bottom-box.getBoundingClientRect().top+9;CALD.style.top=b>62?Math.round(b)+'px':''}{const q=sitio0();CM.cx=q.x;CM.cy=q.y}cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';if(!touched)camReset();invalidate()}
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
/* ================= las imágenes: el suelo, las luces y las nubes ================= */
const cargaIm=n=>fetch(DIR+n+'.webp').then(r=>{if(!r.ok)throw Error(n);return r.blob()}).then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).then(b=>b.width<=TIE.max?b:createImageBitmap(b,{resizeWidth:TIE.max,resizeHeight:Math.round(b.height*TIE.max/b.width),resizeQuality:'high'}));
// FOTO[n]: 1, pedida; 2, en la tarjeta gráfica. De tres en tres como mucho, primero las que hacen falta ya
const FOTO={},COLA=[];let enC=0;function pideIm(n,gris,rep){if(FOTO[n])return;FOTO[n]=1;COLA.push([n,gris,rep]);tira()}
// las de un día que ya no se mira se dejan de pedir y, si llegan tarde, no se guardan
const vale_=n=>!n.includes('/')||n.startsWith(DIAS[S.dia].d)||n.startsWith(DIAS[DV].d);
// las de hoy no se cargan: las prepara vivo.js. FAV: cuántas seguidas han fallado
let FAV=0;const deHoy=n=>n.startsWith(VIVO.d+'/');
function tira(){while(enC<3&&COLA.length){const [n,gris,rep]=COLA.shift(),v=deHoy(n);if(!vale_(n)){FOTO[n]=0;continue}enC++;if(v)estadoVivo();(v?VIVO.trae(n):cargaIm(n)).then(b=>{if(!vale_(n)){if(v)TIE.quita(n);else b.close&&b.close();FOTO[n]=0;return}if(v)FAV=0;else{TIE.imagen(n,b,rep,gris);b.close&&b.close()}FOTO[n]=2;if(COARSE)poda();invalidate();estadoVivo()}).catch(()=>{FOTO[n]=0;if(v){FAV++;estadoVivo()}setTimeout(invalidate,v?6000:1500)}).finally(()=>{enC--;tira();if(v&&!enC)estadoVivo()})}}
// Cuatro recuadros con cada vez más detalle: el planeta (w), Europa (e), el especial de ese día, si lo hay (t), y la península (s). De los tres primeros hay una imagen cada tres horas; de la península, una cada hora. h: horas entre dos imágenes; r: oeste, norte, ancho y alto en grados; m: malla del movimiento de las nubes; k: puntos por grado a partir de los que hace falta; s y l: si trae su propio suelo y sus propias luces
const REC={w:{h:3,r:[-180,90,360,180],m:[180,90]},e:{h:3,r:[-30,62,60,34],m:[60,34],k:8.8,s:1,l:1},t:{h:3,m:[80,60],k:8.8,l:1},s:{h:1,r:[-14,47,23,15],m:[46,30],k:21,s:1,l:1}},VE={e:0,t:0,s:0};
// el recuadro especial del día j; niveles que tiene ese día
const rT=j=>DIAS[j].t?[DIAS[j].t[0],DIAS[j].t[1]+30,40,30]:[0,0,0,0],NIVS=j=>DIAS[j].t?['e','t','s']:['e','s'],ruta=(j,n)=>DIAS[j].d+'/'+n;
// horas que tienen imagen en un recuadro, y la última del día elegido, que hoy es ahora
const HOR={},HORAS=(k,j=DV)=>VV(j)?VIVO.Z.L[k]||[]:HOR[k]||(HOR[k]=Array.from({length:24/REC[k].h+1},(_,i)=>i*REC[k].h)),FIN=()=>VV(S.dia)&&esSat()?VIVO.Z.H:24,sinHora=j=>VV(j)&&VIVO.Z.est!==2;
const FLU={};function traeFlujo(j){if(FLU[j]||VV(j))return;FLU[j]=1;fetch(DIR+ruta(j,'flujo.bin')).then(r=>{if(!r.ok)throw Error('flujo');return r.arrayBuffer()}).then(b=>{if(FLU[j]!==1)return;const v=new DataView(b);if(v.getUint32(0)!==0x4e554231||v.getUint32(4,true)!==+DIAS[j].d)throw Error('flujo');let p=8;const lee=(w,h)=>{const l=v.getUint32(p,true),a=desdobla(new Uint8Array(b,p+4,l),w*h,w);p+=4+l;return a};for(const k of['w',...NIVS(j)]){const [w,h]=REC[k].m;for(let i=0;i<24/REC[k].h;i++)TIE.flujo(ruta(j,'f'+k+i),lee(w,h),lee(w,h),w,h,k==='w')}FLU[j]=2;invalidate()}).catch(()=>{FLU[j]=0;setTimeout(invalidate,2000)})}
// HT: la hora que se ve, de 0 a la última, seguida; PAU: el día de hoy, al llegar a ahora, se para un momento; FU: al acabar el día, cuánto se ha fundido su última imagen con la primera, para volver a empezar sin salto; PL: si está pasando el día
let HT=24,FU=0,PL=false,ESPERA=0,PAU=0;const nub=(k,h,j=DV)=>ruta(j,'nub-'+k+dos(h)),luz=(k,j=DV)=>k==='t'?ruta(j,'luces-t'):'luces-'+k;
// a cuántas horas por segundo pasa el día; mientras cruza la sombra de la Luna, despacio
const vel=h=>DIAS[DV].ec&&S.capa==='sat'?2-1.78*cl(Math.min((h-16.5)/.5,(19.5-h)/.5),0,1):2;
// en los mapas, la hora de los datos: de tres en tres
const esSat=()=>S.capa==='sat',HM=()=>Math.min(VV(S.dia)?24:21,3*Math.round(S.hora/3)),PASOH=()=>!esSat()?3:DIAS[S.dia].ec?1/6:1;
const tramo=(k,t,j=DV)=>{const L=HORAS(k,j);if(L.length<2)return {a:24,i:0,f:0};let i=0;while(i<L.length-2&&t>=L[i+1]-1e-6)i++;const f=cl((t-L[i])/(L[i+1]-L[i]),0,1);return f<1e-3?{a:L[i],i,f:0}:f>.999?{a:L[i+1],i,f:0}:{a:L[i],b:L[i+1],i,f}};
const hay=(k,t,j=DV)=>{if(sinHora(j))return false;const q=tramo(k,t,j),v=VV(j);return FOTO[nub(k,q.a,j)]===2&&(!q.f||(v?VIVO.fl(k,q.i):FLU[j]===2)&&FOTO[nub(k,q.b,j)]===2)&&(k!=='w'||v||FOTO[ruta(j,'nieve')]===2)&&(!REC[k].s||FOTO['suelo-'+k]===2)&&(!REC[k].l||FOTO[luz(k,j)]===2)};
const pideNub=(k,h,j=DV)=>pideIm(nub(k,cl(h,0,30),j),true,k==='w');
// los datos que hacen falta para ver la capa y el viento, y si están ya a la hora t
const VISTA={c:'sat',p:0},archV=(j=S.dia)=>!vientoOn()?[]:VV(j)?archivos('vel',pV(),j):[pV()?'altura':'superficie',...(pV()?['superficie']:[])],archC=(j=S.dia)=>[...new Set([...(esSat()?[]:archivos(S.capa,pres(),j)),...archV(j)])];
const hayD=(L,t,j=DV)=>{if(!L.length)return true;const q=tres(t);return L.every(n=>LISTO[arch(j,n,q.a)]&&(!q.f||LISTO[arch(j,n,q.b)]))&&(!q.f||VV(j)||LISTO[j+'/mov'])};
let ERR=false;function pideD(L,h,j=DV){let n=0;for(const a of L)if(!LISTO[arch(j,a,h)]){n++;if(!PID[arch(j,a,h)])trae(j,a,h).then(()=>{ERR=false;invalidate();lee()}).catch(()=>{ERR=true;lee();setTimeout(invalidate,2500)})}return n}
function pideMov(j=DV){if(!VV(j)&&!LISTO[j+'/mov']&&!PID[j+'/mov'])trae(j,'mov').then(()=>{MOV[j].forEach((m,i)=>TIE.flujo('m'+j+i,m[0],m[1],180,90,true,.05));invalidate()}).catch(()=>setTimeout(invalidate,2500))}
// qué recuadros hacen falta: los que se ven con más detalle del que tiene el mapa del planeta
let usa=['w'],USK='';function mira(){const z=CM.f*DPR/V.d*G,id=[DV,V.lon.toFixed(1),V.lat.toFixed(1),V.d.toFixed(2),V.inc.toFixed(1),CM.w,CM.h].join();if(id===USK)return;USK=id;const L=[];for(let i=0;i<9;i++)for(let j=0;j<9;j++){const p=aTierra(CM.w*(i+.5)/9,CM.h*(j+.5)/9);if(p)L.push(lola(p))}usa=['w'];for(const k of NIVS(DV)){const m=REC[k].k,r=k==='t'?rT(DV):REC[k].r;if(z>m&&L.filter(([x,y])=>x>r[0]&&x<r[0]+r[2]&&y<r[1]&&y>r[1]-r[3]).length>1)usa.push(k)}}
// qué horas hacen falta ya: la que se ve y, si es otra, la elegida
const faltan=()=>window.__hora>=0?[__hora]:HT===S.hora||esSat()&&PL?[HT]:[HT,S.hora];
function pideNubes(){pideIm('suelo',false,true);pideIm('luces',true,true);if(sinHora(DV))return;if(!VV(DV)||hay('w',HT))pideIm(ruta(DV,'nieve'),true,true);for(const k of usa){if(REC[k].s)pideIm('suelo-'+k,false,false);if(REC[k].l)pideIm(luz(k),true,false);for(const t of faltan()){const q=tramo(k,t);pideNub(k,q.a);if(q.f)pideNub(k,q.b)}}
 if(HT%1||HT%3&&hay('w',Math.floor(HT/3)*3))traeFlujo(DV);
 // después, con calma, las de antes y después; y si está pasando el día, las que vienen
 if(COLA.length||enC>1||!hay('w',HT))return;traeFlujo(DV);for(const n of PL?[1,2,3]:[1,-1,2])for(const k of usa){const q=HORAS(k)[tramo(k,HT).i+n];if(q!==undefined&&!FOTO[nub(k,q)]){pideNub(k,q);return}}if(PL&&HT>15)for(const k of usa)if(!FOTO[nub(k,0)]){pideNub(k,0);return}
 // las del día de hoy tardan más: se van trayendo todas, para que pase sin esperas; en un ordenador, también las del recuadro que se esté mirando de cerca
 if(VV(DV)&&(PL||!COARSE))for(const k of COARSE?['w']:usa)for(const h of HORAS(k))if(!FOTO[nub(k,h)]){pideNub(k,h);return}}
// lo mismo, con los datos: los de la hora que se ve y, si está pasando el día, los que vienen
function pideMapas(){const L=archC(DV);if(!L.length||sinHora(DV))return;let n=0;for(const t of faltan()){const q=tres(t);n+=pideD(L,q.a);if(q.f){n+=pideD(L,q.b);pideMov()}}if(!n&&(PL||HT%3)){pideMov();for(const d of[1,2]){const h=tres(HT).a+3*d;if(h<=24&&pideD(L,h))return}if(PL&&HT>17)pideD(L,0)}}
// en el móvil, para no llenarle la memoria, de la península solo se guardan las doce horas más próximas a la que se ve
function poda(){const L=[];for(let h=0;h<=24;h++)if(FOTO[nub('s',h)]===2&&h!==S.hora)L.push([Math.min(Math.abs(h-HT),24-Math.abs(h-HT)),h]);L.sort((a,b)=>a[0]-b[0]);for(const [,h] of L.slice(12)){TIE.quita(nub('s',h));FOTO[nub('s',h)]=0}}
// si ya está todo lo que hace falta para ver la hora t. SIN: al pasar el día, si lo de cerca tarda más de dos segundos y medio, se sigue solo con el mapa del planeta hasta que haya otra vez tres horas seguidas; si no, había que esperar otro tanto a cada paso
let SIN=false;const cer=(t,n=0)=>{for(let i=0;i<=n;i++)if(!usa.every(k=>hay(k,Math.min(FIN(),t+i))))return false;return true},ya=t=>(!esSat()||!SIN&&cer(t)||(SIN||ESPERA>2.5)&&hay('w',t))&&hayD(archC(DV),t);
// al elegir otro día, se van las nubes (o el mapa) del que había, para que no haya duda de qué día se ve, y las del nuevo salen en cuanto llegan. NUB: cuánto se ven las nubes
let NUB=0;function otroDia(dt){if(NUB>0&&VISTA.c==='sat'&&!window.__ya){NUB=Math.max(0,NUB-dt*5);return true}NUB=0;const j=S.dia,o=DV;DV=j;USK='';if(!VV(j))TIE.prepara('mapa');if(DIAS[j].ec)TIE.prepara('ecl');HT=S.hora;FU=0;ESPERA=0;for(const k in VE)VE[k]=0;for(const n in FOTO)if(n.startsWith(DIAS[o].d+'/')){if(FOTO[n]===2)TIE.quita(n);delete FOTO[n]}for(const k of['w','e','t','s'])for(let i=0;i<27;i++)TIE.quita(ruta(o,'f'+k+i));for(let i=0;i<8;i++)TIE.quita('m'+o+i);FLU[o]=0;delete MOV[o];for(const X of[DAT,LISTO,PID])for(const k in X)if(k.startsWith(o+'/'))delete X[k];if(VV(o))VIVO.suelta();ISO=null;VI.L.length=0;VISTA.c='sat';VISTA.p=0;lee();return true}
// el paso del tiempo; devuelve si ha cambiado algo de lo que se ve
function pasaHora(dt){if(DV!==S.dia)return otroDia(dt);if(!PL)SIN=false;let mv=false;const e0=ESPERA>.5,fin=FIN();
 if(window.__hora>=0){if(HT!==__hora&&ya(__hora)){HT=__hora;mv=true}} // para los ensayos: una hora cualquiera, quieta
 else if(PL){if(FU>0){FU+=dt/.9;mv=true;if(FU>=1){FU=0;HT=0;PAU=1.2}}else{const x=Math.min(fin,HT+dt*vel(HT));if(HT<fin&&ya(x)){if(esSat())SIN=!cer(x,SIN?2:0);HT=x;ESPERA=0;mv=true}else if(HT>=fin&&ya(0)&&ya(fin)){if(PAU>0&&VV(DV))PAU-=dt;else{FU=1e-3;mv=true}ESPERA=0}else ESPERA+=dt}
  const p=PASOH(),h=VV(DV)?Math.min(fin,Math.floor(HT/p+1e-6)*p):Math.floor(HT/p+1e-6)*p%24;if(Math.abs(h-S.hora)>1e-6){S.hora=h;lee();mcSync()}}
 else if(HT!==S.hora||FU>0){FU=0;if(HT===24&&!S.hora&&!VV(DV))HT=0;const d=S.hora-HT;let q=ya(S.hora);if(q){for(let t=Math.min(HT,S.hora);t<Math.max(HT,S.hora);t+=1)if(!(esSat()?hay('w',t)&&hay('w',Math.min(24,t+.5)):true)||!hayD(archC(),t)||!hayD(archC(),Math.min(24,t+.5)))q=false;const v=Math.max(4.5,Math.abs(d)*3.2);if(!q&&VV(DV)&&NUB>0&&!hay('w',HT))NUB=0;HT=q&&Math.abs(d)>dt*v?HT+Math.sign(d)*dt*v:S.hora;ESPERA=0;mv=true}else ESPERA+=dt}
 if(e0!==ESPERA>.5)lee();
 // las nubes aparecen poco a poco cuando llega la primera imagen
 if(esSat()){const z=hay('w',HT)?1:0,n=NUB+cl(z-NUB,-dt*5,dt*1.6);if(n!==NUB){NUB=NF&&!window.__ya?n:z;mv=true}}
 if(esSat())for(const k in VE){const u=usa.includes(k),q=u&&!SIN&&hay(k,HT);if(!q&&!(NIVS(DV).includes(k)&&hay(k,HT))){if(VE[k]){VE[k]=0;mv=true}}else{const z=q?1:0,n=VE[k]+cl(z-VE[k],-dt*3.5,dt*3.5);if(n!==VE[k]){VE[k]=NF?n:z;mv=true}}}return mv}
const quieta=()=>DV===S.dia&&!PL&&HT===S.hora&&!FU&&(!esSat()||NUB===(hay('w',HT)?1:0)&&['e','t','s'].every(k=>VE[k]===(usa.includes(k)&&hay(k,HT)?1:0)));
// lo que necesita el globo para pintar un recuadro
function cuadro(k){const R=REC[k],L=HORAS(k),q=FU?{a:L[L.length-1],b:0,f:FU}:tramo(k,HT);return {a:nub(k,q.a),b:q.f?nub(k,q.b):'nada',f:q.f&&!FU?ruta(DV,'f'+k+q.i):'nada',t:q.f,w:k==='w'?NUB:NUB*(FU&&FOTO[nub(k,0)]!==2?0:VE[k]),r:k==='t'?rT(DV):R.r,s:R.s&&'suelo-'+k,l:R.l&&luz(k)}}
/* ================= la capa que se ve ================= */
// pone en la tarjeta los dos mapas entre los que está la hora que se ve, si ya están sus datos; devuelve si se puede ver
// la presión de hoy, que viene cada medio grado, se suaviza para dibujar las isobaras: en las montañas trae un rizo que no es del tiempo
const suaveP=a=>{const w=720,h=361,t=new Float32Array(w*h),o=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w,q=x=>a[k+(i+x+w)%w];t[k+i]=(6*q(0)+4*(q(1)+q(-1))+q(2)+q(-2))/16}for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=y=>t[Math.max(0,Math.min(h-1,j+y))*w+i];o[j*w+i]=(6*q(0)+4*(q(1)+q(-1))+q(2)+q(-2))/16}return o},campoP=(D,k)=>k==='mslp'&&D[k].length===1?[D.msl2||(D.msl2=suaveP(D[k][0]))]:D[k];
const PUE=['',''];function ranura(c,p,h){const s=h/3%2,id=[DV,c,p,h].join();if(PUE[s]!==id){PUE[s]=id;const D=DAT[DV+'/'+h],C=CAPAS[c],v=c==='vel',k=v?'u'+p:C.k(p);TIE.campo(s,campoP(D,k),v?D['v'+p]:null,PASO(k),c==='pres'?1000:0,p?D.ps:null,p,VV(DV)?MALV:MAL)}return s}
function campoCapa(){if(esSat())return hay('w',HT)||VISTA.c==='sat'||VV(DV);if(!TIE.listo(VV(DV)?'hoy':'mapa')){setTimeout(invalidate,90);return false}pideIm('suelo',false,true);if(DV!==S.dia||sinHora(DV)||!hayD(archivos(S.capa,pres()),HT))return false;const c=S.capa,p=pres(),q=FU?{a:24,b:0,f:FU}:tres(HT);
 // las 24 y las 00 caen en la misma ranura: mientras se funden, las 00 van a la otra
 if(FU){const s=ranura(c,p,24);if(PUE[1-s]!==[DV,c,p,'f'].join()){PUE[1-s]=[DV,c,p,'f'].join();const D=DAT[DV+'/0'],C=CAPAS[c],v=c==='vel',k=v?'u'+p:C.k(p);TIE.campo(1-s,campoP(D,k),v?D['v'+p]:null,PASO(k),c==='pres'?1000:0,p?D.ps:null,p,VV(DV)?MALV:MAL)}VISTA.k=[s,1-s];VISTA.t=FU;VISTA.mo=null}
 else{const a=ranura(c,p,q.a);VISTA.k=[a,q.f?ranura(c,p,q.b):a];VISTA.t=q.f;VISTA.mo=q.f&&!FIJO[CAPAS[c].k(p)]&&!VV(DV)?'m'+DV+q.i:null}
 if(PUE.r!==c){PUE.r=c;TIE.rampa(RAMPA[CAPAS[c].c])}return true}
/* ================= el viento ================= */
// Cada trazo es el camino que recorre el aire en un rato fijo: cuanto más largo, más viento. Se mueve con él y, al cabo de dos o tres segundos, sale otro en un sitio al azar
const VI={on:false,L:[],d:new Float32Array(26000*5),n:0},KV=10,VEL=4.2;const vientoOn=()=>AUGON||S.capa==='vel',pV=()=>NIV[S.niv];
const nTr=()=>Math.round(cl(CM.w*CM.h/620,260,COARSE?1000:1700));
function nace(o,al){for(let i=0;i<6;i++){const p=aTierra(Math.random()*CM.w,Math.random()*CM.h);if(p){o.p=p;o.H=[p];o.t=al?Math.random()*2.6:0;o.T=2.2+Math.random()*1.2;o.dt=0;return}}o.p=null}
function vientoPaso(dt,quieto){const p=pV(),j=DV,T=FU?24:Math.min(24,HT);if(sinHora(j)||!hayD(archV(j),T)){VI.n=0;return false}camara(V);const N=nTr();while(VI.L.length<N){const o={};nace(o,true);VI.L.push(o)}VI.L.length=N;const rp=V.d/CM.f,h=.36/KV;let n=0;const D=VI.d;
 for(const o of VI.L){if(!o.p||o.t>o.T||!aPant(o.p)){nace(o);if(!o.p)continue}
  o.t+=dt;o.dt+=dt;let k=0;const va=(q,s)=>{const [lo,la]=lola(q);if(suelo(lo,la,p,j,T))return null;const w=viento(lo,la,p,j,T),c=Math.max(.02,Math.cos(la*G)),e=[-Math.sin(lo*G),Math.cos(lo*G),0],m=[-q[2]*Math.cos(lo*G),-q[2]*Math.sin(lo*G),c],r=VEL*rp*s;return uni(suma(suma(q,e,w.u*r),m,w.v*r))};
  if(quieto&&o.H.length<KV){while(o.H.length<KV){const q=va(o.H[0],h);if(!q)break;o.H.unshift(q)}o.p=o.H[0]}
  while(o.dt>=h&&k++<8){o.dt-=h;const q=va(o.H[0],h);if(!q){o.t=9;break}o.H.unshift(q);if(o.H.length>KV)o.H.length=KV}
  const pr=va(o.H[0],o.dt);if(!pr){o.t=9;continue}o.p=o.H[0];
  const al=Math.min(1,o.t/.35,(o.T-o.t)/.35);if(al<=0)continue;let a=aPant(pr);for(let i=0;i<o.H.length&&a&&n<TIE.NV;i++){let b=aPant(o.H[i]);if(!b)break;if(i===KV-1){const f=1-o.dt/h,z=i?aPant(o.H[i-1]):a;b=[z[0]+(b[0]-z[0])*f,z[1]+(b[1]-z[1])*f]}D[5*n]=a[0];D[5*n+1]=a[1];D[5*n+2]=b[0];D[5*n+3]=b[1];D[5*n+4]=al;n++;a=b}}
 VI.n=n;return true}
/* ================= bucle ================= */
let LT=0,ESP=true,NF=0;
// la Luna, el día del eclipse: su sombra lleva un programa aparte, que se prepara al elegir ese día
const luna=()=>{const M=ECL(HT);if(M&&!TIE.listo('ecl')){setTimeout(invalidate,120);return null}return M};
function loop(now){frame=0;if(document.hidden||ESP)return;const dt=cl((now-LT)/1000,0,.1);LT=now;
 if(fly){const u=Math.min(1,(now-fly.t0)/fly.dur),e=ease(u);for(const k of['lon','lat','az','inc'])V[k]=fly.a[k]+(fly.b[k]-fly.a[k])*e;V.d=Math.exp(Math.log(fly.a.d)+(Math.log(fly.b.d)-Math.log(fly.a.d))*e);V.lon=vuelta(V.lon);sucio=true;if(u>=1)fly=null}
 const vi=vientoOn(),mueve=vi&&!window.__frz,sat=esSat();if(VV(S.dia)&&VIVO.Z.est===0)empiezaHoy();let mini=false;camara(V);if(sat)mira();{const o=DV;if(pasaHora(dt))sucio=true;if(o!==DV&&sat)mira()}if(DV===S.dia){if(sat)pideNubes();pideMapas()}const sigue=!quieta()||vi&&!hayD(archV(DV),HT);
 if(window.__draw===false){if(sucio){sucio=false;camara(V);campoCapa();NF++;coloca()}if(vi)vientoPaso(dt);if(vi||fly||sigue)frame=requestAnimationFrame(loop);return}
 if(sucio){sucio=false;camara(V);const ve=campoCapa();if(ve){VISTA.c=S.capa;VISTA.p=pres()}else if(!NF){VISTA.c='sat';VISTA.p=0}const q=VISTA,Q=CAPAS[q.c],[a,b]=Q.r?Q.r(q.p):[0,1];
  TIE.globo({k:q.k,t:q.t,mo:q.mo,hoy:VV(DV),R:rT(DV),sat:q.c==='sat'?{S:SOL(HT),M:luna(),ni:ruta(DV,'nieve'),N:[cuadro('w'),cuadro(VE.t>VE.e?'t':'e'),cuadro('s')]}:null,iso:q.c==='pres',L:[a,b,q.c==='pres'?1000:0,q.c==='vel'?1:Q.log?2:0],ni:q.p?1:0,mal:V.d>1.6?30:10,costa:q.c==='sat'?0:(V.d<1.2?1.5:1.15)*(PM()?.66:1),color:q.c==='pres'?[.03,.06,.12,.82]:q.c==='nub'?[.93,.50,.10,.95]:null},DPR);NF++;coloca();rotula(q.c==='pres'&&!PL&&!FU&&HT%3===0);mini=true}
 if(vi)vientoPaso(mueve?dt:0,!mueve);else VI.n=0;TIE.pinta(DPR,VI.d,VI.n,PM()?.74:1);if(mini)miniHoy();
 if(mueve||fly||sucio||sigue)frame=requestAnimationFrame(loop)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0}else invalidate()});
/* ================= los números de las isobaras ================= */
// Van pegados a la Tierra, bien repartidos: cuanto más cerca se mira, más hay
const ROT=document.createElement('canvas'),RX=ROT.getContext('2d');ROT.className='rot';box.appendChild(ROT);let ISO=null,rotV=false;
function isobaras(){const a=DAT[DV+'/'+HT].mslp[0],w=360,h=181,q=VV(DV)?(i,j)=>a[1440*j+2*((i+w)%w)]*.1:(i,j)=>a[j*w+(i+w)%w]*.1,s=new Float32Array(w*h);for(let j=1;j<h-1;j++)for(let i=0;i<w;i++){let t=0;for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)t+=q(i+x,j+y)*(x?1:4)*(y?1:4);s[j*w+i]=t/36}
 const C=[];for(let j=14;j<h-14;j++)for(let i=0;i<w;i++){const A=s[j*w+i],B=s[j*w+(i+1)%w],n=Math.floor(Math.max(A,B)/4)*4;if(n>Math.min(A,B)&&Math.abs(A-B)<2.4&&Math.abs(A-B)>.12){const lo=vuelta(i+(n-A)/(B-A)),la=90-j;C.push({n,p:dirG(lo,la),k:Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1+(n%20?.45:0)})}}C.sort((x,y)=>x.k-y.k);ISO=[];ISO.h=DV+'/'+HT;for(const g of[21,11,5.5]){const c=Math.cos(g*G);for(const o of C)if(!o.s&&ISO.every(z=>dot(z.p,o.p)<c)){o.s=g;ISO.push(o)}}}
// lo que hay encima del globo (lectura, botones y panel): ahí no se escribe ningún número, para que no asome cortado
let TAP=[],TAK='';
function tapan(){const k=CM.w+'x'+CM.h;if(k===TAK)return TAP;TAK=k;const b=cv.getBoundingClientRect();TAP=[LEC,...box.parentElement.querySelectorAll('.ctls button,.dias button'),mcBox].map(e=>e.getBoundingClientRect()).filter(q=>q.width).map(q=>[q.left-b.left-19,q.top-b.top-10,q.right-b.left+19,q.bottom-b.top+10]);return TAP}
function pintaNum(x,todo){const tp=todo?[]:tapan();const g=V.d/3.4*21;x.font='600 11.5px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const N=uni(CM.P);for(const o of ISO){if(o.s<g*.55||dot(o.p,N)<.42&&V.d>1)continue;const q=aPant(o.p);if(!q||q[0]<14||q[1]<10||q[0]>CM.w-14||q[1]>CM.h-10||tp.some(t=>q[0]>t[0]&&q[1]>t[1]&&q[0]<t[2]&&q[1]<t[3]))continue;x.lineWidth=3.4;x.strokeStyle='rgba(10,20,34,.72)';x.strokeText(o.n,q[0],q[1]);x.fillStyle='#fff';x.fillText(o.n,q[0],q[1])}}
function rotula(on){if(!on&&!rotV)return;const w=Math.round(CM.w*DPR),h=Math.round(CM.h*DPR);if(ROT.width!==w||ROT.height!==h){ROT.width=w;ROT.height=h}RX.setTransform(1,0,0,1,0,0);RX.clearRect(0,0,w,h);rotV=on;if(!on)return;if(!ISO||ISO.h!==DV+'/'+HT)isobaras();RX.setTransform(DPR,0,0,DPR,0,0);pintaNum(RX)}
/* ================= la fecha ================= */
// el momento que corresponde a la hora h del día j, y cómo se escribe
const MES=['ene.','feb.','mar.','abr.','may.','jun.','jul.','ago.','sept.','oct.','nov.','dic.'],DSE=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],momento=(j,h)=>VV(j)?VIVO.Z.t0+h*36e5:Date.UTC(+DIAS[j].d.slice(0,4),DIAS[j].d.slice(4,6)-1,+DIAS[j].d.slice(6))+h*36e5;
const fechaC=(j,h)=>{const d=new Date(momento(j,h)+1);return d.getUTCDate()+' '+MES[d.getUTCMonth()]+' '+d.getUTCFullYear()},horaU=(j,h)=>new Date(momento(j,h)+1).toISOString().slice(11,16),enEspana=(j,h)=>{const d=new Date(momento(j,h)+1),z=o=>d.toLocaleString('es-ES',{timeZone:'Europe/Madrid',...o}),n=+z({day:'numeric'});return (n===d.getUTCDate()?'':DSE[(d.getUTCDay()+1)%7].slice(0,3)+' ')+z({hour:'2-digit',minute:'2-digit'})};
/* ================= la marca del punto y la lectura ================= */
const MAR=document.createElement('div');MAR.className='mar';MAR.innerHTML='<svg width="38" height="38" viewBox="-19 -19 38 38" aria-hidden="true"><g fill="none" stroke-linecap="round"><g stroke="rgba(8,14,24,.62)" stroke-width="4.2"><circle r="8.5"/><path d="M0 -16.500V-12M0 16.500V12M-16.500 0H-12M16.500 0H12"/></g><g stroke="#fff" stroke-width="2"><circle r="8.5"/><path d="M0 -16.500V-12M0 16.500V12M-16.500 0H-12M16.500 0H12"/></g></g><circle r="1.700" fill="#fff" stroke="rgba(8,14,24,.62)" stroke-width="1"/></svg>';box.appendChild(MAR);
function coloca(){camara(V);const q=aPant(dirG(S.lo,S.la));MAR.style.visibility=q&&q[0]>-20&&q[0]<CM.w+20&&q[1]>-20&&q[1]<CM.h+20?'visible':'hidden';if(q)MAR.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`}
var LEC=document.createElement('div');LEC.id='pinL';LEC.className='pin lect fix ear';LEC.setAttribute('aria-live','polite');LEC.innerHTML='<div class="lx"><div class="l1"><b></b><span></span></div><div class="l2"><strong></strong><div class="l3"><span></span><span></span></div></div><div class="l4"><canvas></canvas><i></i><div></div><p></p></div></div>';box.appendChild(LEC);for(const k of['pointerdown','dblclick','wheel'])LEC.addEventListener(k,e=>e.stopPropagation());
const LE={b:LEC.querySelector('.l1 b'),f:LEC.querySelector('.l1 span'),v:LEC.querySelector('strong'),c:LEC.querySelectorAll('.l3 span')[0],w:LEC.querySelectorAll('.l3 span')[1],e:LEC.querySelector('.l4'),k:LEC.querySelector('.l4 canvas'),i:LEC.querySelector('.l4 i'),m:LEC.querySelector('.l4 div'),p:LEC.querySelector('.l4 p')};
const txt=(e,t)=>{if(e._t!==t){e._t=t;e.innerHTML=t}},OND=document.createElement('i');OND.className='ond';OND.setAttribute('aria-hidden','true');OND.innerHTML='<svg width="17" height="14" viewBox="0 0 17 14"><path d="M1 5 H3.600 L7 2 V12 L3.600 9 H1 Z" fill="currentColor"/><path d="M9.600 4.600 A3.400 3.400 0 0 1 9.600 9.400 M11.900 2.600 A6.200 6.200 0 0 1 11.900 11.400" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';LEC.querySelector('.lx').appendChild(OND);const ondas=v=>{if(OND._v!==v){OND._v=v;OND.classList.toggle('on',v)}};
// lo que se mide en el punto, a la hora del mapa: número y texto; mientras llegan los datos, puntos suspensivos
function medida(){const C=CAPAS[S.capa],p=pres(),j=S.dia,h=HM();if(sinHora(j)&&!esSat())return {t:VIVO.Z.est<0?'sin conexión':'…'};if(esSat())return {t:coor(S.lo,S.la).join('&ensp;'),no:1};if(!hayD(archivos(S.capa,p),h,j))return {t:ERR?'sin conexión':'…'};if(suelo(S.lo,S.la,p,j,h))return {t:'bajo el suelo',no:1};const v=S.capa==='vel'?viento(S.lo,S.la,p,j,h).m:vale(C.k(p),S.lo,S.la,j,h);return {v,t:es(v,C.d)+' <small>'+C.u+'</small>'}}
// el viento en el punto: en la imagen de satélite, a la hora que se ve
const altu=(p,m)=>p?p+' hPa':'superficie ('+m+' m)';
function soplaAhi(){const p=pV(),j=S.dia,h=esSat()?Math.min(24,S.hora):HM();return !sinHora(j)&&hayD(archV(),h,j)&&!suelo(S.lo,S.la,p,j,h)?viento(S.lo,S.la,p,j,h):null}
function lee(){const C=CAPAS[S.capa],p=pres(),m=medida(),[la,lo]=coor(S.lo,S.la),sat=esSat(),D=DIAS[S.dia],alt=sat?'':C.niv?altu(p,S.capa==='vel'?10:2):C.alt;
 txt(LE.b,C.n+(alt?', <em>'+alt+'</em>':''));txt(LE.f,sinHora(S.dia)?'…':fechaC(S.dia,S.hora)+', '+horaU(S.dia,S.hora)+' UTC'+(ESPERA>.5?' …':''));calendario();txt(LE.v,m.t);LE.v.classList.toggle('no',!!m.no||m.t==='sin conexión');txt(LE.c,sat?'':la+'&ensp;'+lo);
 // si el mapa que se ve no es el del nivel del viento, se dice a qué altura sopla
 let w='';if(vientoOn()){const z=soplaAhi(),q=pV();if(z)w='viento '+(q&&!C.niv?'a '+q+' hPa'+(sat?': ':' '):sat?'en superficie: ':'')+(S.capa==='vel'?'':es(z.m,1)+' m/s ')+(z.m<.25?'en calma':'del '+rosa(z.de)+' ('+Math.round(z.de)%360+'°)')}
 txt(LE.w,sat?'':w);txt(LE.p,sat&&w?w[0].toUpperCase()+w.slice(1):D.p);
 LE.e.classList.toggle('cre',!C.u);if(C.u){const id=S.capa+p;if(LE.id!==id){LE.id=id;const c=LE.k,x=c.getContext('2d');c.width=256;c.height=1;const g=x.createLinearGradient(0,0,256,0);RAMPA[C.c].forEach((h,i,L)=>g.addColorStop(i/(L.length-1),h));x.fillStyle=g;x.fillRect(0,0,256,1);LE.m.innerHTML=numeros(C,p).map(v=>'<span style="left:'+(100*parte(C,p,v)).toFixed(1)+'%">'+es(v,0)+'</span>').join('')}LE.i.style.visibility=m.v===undefined?'hidden':'';if(m.v!==undefined)LE.i.style.left=100*cl(parte(C,p,m.v),0,1)+'%'}}
/* ================= lo que hace el alumno ================= */
const SO={toca:0};
// en los mapas, la hora va de tres en tres: al pasar a uno, la más cercana (hoy, si se estaba viendo lo último, lo último). El día sigue pasando si estaba pasando
function setCapa(c){if(!CAPAS[c]||c===S.capa)return;const v=VV(S.dia),ult=v&&S.hora>=FIN();S.capa=c;if(PL){const p=PASOH();if(HT>FIN())HT=FIN();S.hora=v?Math.min(FIN(),Math.floor(HT/p+1e-6)*p):Math.floor(HT/p+1e-6)*p%24}else if(ult)S.hora=FIN();else if(!esSat())S.hora=HM();ESPERA=0;lee();mcSync();invalidate()}
// otro día: si el sitio que lo hace especial queda a la espalda del globo, se gira hasta que se vea. El de hoy se abre en lo último que hay
function setDia(j){j=cl(Math.round(j),0,DIAS.length-1);const o=S.dia,viejo=VV(j)&&(VIVO.Z.est<0||VIVO.Z.est===2&&Date.now()-VIVO.Z.v>30*6e4);if(j===o){if(viejo)renueva();else if(VV(j)&&VIVO.Z.est===2)setHora(FIN());return}PL=false;FU=0;S.dia=j;if(viejo){VIVO.suelta();VIVO.Z.est=0}S.hora=VV(j)?FIN():esSat()?DIAS[j].h:3*Math.round(DIAS[j].h/3);ESPERA=0;guiaDia();lee();mcSync();const D=DIAS[j],g=D.g||[-2,36];if(dot(dirG(V.lon,V.lat),dirG(...g))<.5||D.g&&dot(dirG(V.lon,V.lat),dirG(...g))<.82){zb=null;const q=touched;flyTo({lon:g[0],lat:g[1]},V.d,V.az,V.inc);touched=q||!!D.g}invalidate()}
function setNiv(n){n=cl(Math.round(n),0,5);if(n===S.niv)return;S.niv=n;if(!CAPAS[S.capa].niv&&!AUGON)setAug(true);lee();mcSync();invalidate()}
function setHora(h){const p=PASOH();h=Math.round(h/p)*p;h=VV(S.dia)?cl(h,0,FIN()):((h%24)+24)%24;if(PL){PL=false;FU=0}else if(h===S.hora)return;S.hora=h;ESPERA=0;lee();mcSync();invalidate()}
// ver pasar el día entero, desde la hora en que está, y pararlo
function pasaDia(on=!PL){PL=on;ESPERA=PAU=0;if(!on){const p=PASOH();S.hora=Math.min(VV(S.dia)?FIN():24-p,Math.round(HT/p)*p)}lee();mcSync();invalidate()}
function setPunto(lo,la){S.lo=vuelta(lo);S.la=cl(la,-90,90);lee();coloca()}
// guarda en una imagen lo que se ve, con un pie que dice qué es
function captura(){if(!NF)return null;camara(V);sucio=true;const f=frame;loop(performance.now());const C=CAPAS[S.capa],p=pres(),W=cv.width,k=W/Math.max(CM.w,1),z=Math.max(1,W/1100)*(W<900?1.25:1),H=Math.round(96*z),c=document.createElement('canvas');c.width=W;c.height=cv.height+H;const x=c.getContext('2d');x.drawImage(cv,0,0);if(rotV){x.save();x.scale(k,k);pintaNum(x,true);x.restore()}
 const q=aPant(dirG(S.lo,S.la));if(q){x.save();x.translate(q[0]*k,q[1]*k);x.scale(k,k);for(const [g,l] of[['rgba(8,14,24,.62)',4.2],['#fff',2]]){x.strokeStyle=g;x.lineWidth=l;x.lineCap='round';x.beginPath();x.arc(0,0,8.5,0,7);for(const [a,b] of[[0,-1],[0,1],[-1,0],[1,0]]){x.moveTo(a*12,b*12);x.lineTo(a*16.5,b*16.5)}x.stroke()}x.restore()}
 x.fillStyle='#0c1420';x.fillRect(0,cv.height,W,H);x.save();x.translate(18*z,cv.height);x.scale(z,z);const t=(s,a,b,n,f='600',o='left',w)=>{x.font=f+' '+n+'px Inter,system-ui,sans-serif';x.textAlign=o;x.fillText(s,a,b,w)};const li=e=>{const d=document.createElement('div');d.innerHTML=e;return d.textContent},an=W/z-36;x.fillStyle='#fff';t(li(LE.b._t),0,28,17,'700','left',an*.6);t(li(LE.f._t),an,28,14,'600','right');x.fillStyle='#cfdae6';t((esSat()?'':li(LE.c._t)+'     ')+li(LE.v._t||'')+(LE.w._t?'     '+LE.w._t:esSat()&&vientoOn()?'     '+LE.p._t:''),0,50,14,'600','left',an);
 if(C.u){const g=x.createLinearGradient(0,0,Math.min(420,an*.62),0),l=Math.min(420,an*.62);RAMPA[C.c].forEach((h,i,L)=>g.addColorStop(i/(L.length-1),h));x.fillStyle=g;x.fillRect(0,62,l,8);x.fillStyle='#cfdae6';for(const s of LE.m.children)t(s.textContent,parseFloat(s.style.left)/100*l,84,11,'600',parseFloat(s.style.left)<3?'left':parseFloat(s.style.left)>97?'right':'center')}
 x.fillStyle='#8fa0b2';t(S.capa==='sat'?'Imágenes: EUMETSAT (Meteosat, GOES, Himawari) y NASA':'Datos: NOAA (GFS)',an,84,11,'500','right');x.restore();
 const n=[C.n.replace(/ /g,'_').toLowerCase(),C.niv?p?p+'hPa':'superficie':'',new Date(momento(S.dia,S.hora)+1).toISOString().slice(0,10).replace(/-/g,''),horaU(S.dia,S.hora).replace(':','')+'UTC',...coor(S.lo,S.la).map(t=>t.replace('° ','').replace(',','.'))].filter(Boolean).join('_').normalize('NFD').replace(/[\u0300-\u036f]/g,'')+'.png';return {c,n}}
function guarda(){const o=captura();if(!o)return;SO.foto=(SO.foto||0)+1;o.c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=o.n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png')}
function reinicio(){PL=false;FU=0;S=nuevo();guiaDia();lee();mcSync()}
function applyState(){lee();mcSync()}
function augSync(){lee()}
function sesLoad(s,x,f){PL=false;S=Object.assign(nuevo(),{dia:Math.round(f('dia',0,DIAS.length-1,0)),capa:CAPAS[s.capa]?s.capa:'sat',niv:Math.round(f('niv',0,5,0)),hora:f('hora',0,26,24),lo:f('lo',-180,180,-3.7),la:f('la',-90,90,40.4)});const p=PASOH();S.hora=VV(S.dia)?24:Math.round(S.hora/p)*p%24;VUELVE=f('ms',0,9e15,0);DV=S.dia;HT=S.hora;guiaDia()}
//@@COMUN sesion y mandos
/* ================= panel ================= */
//@@FILE dias.js
// cada magnitud, con su dibujo, su color y, debajo, los colores de su escala
const DIB={sat:['#3b8ee0','<circle cx="10" cy="10" r="7.4"/><path d="M2.6 10 H17.4 M10 2.600 C5.600 6.500 5.600 13.500 10 17.400 C14.400 13.500 14.400 6.500 10 2.600"/>'],temp:['#e2572e','<path d="M8 11.400 V4.200 A2 2 0 0 1 12 4.200 V11.400 A3.800 3.800 0 1 1 8 11.400 Z"/><path d="M10 7.500 V14.200" stroke-width="2.6"/>'],vel:['#12967f','<path d="M2 7.500 H11.500 A2.500 2.500 0 1 0 9.200 4.400 M2 11 H15.500 A2.400 2.400 0 1 1 13.300 14.300 M4 14.500 H9"/>'],pres:['#8558d3','<ellipse cx="10" cy="10" rx="8" ry="6.400"/><ellipse cx="10.600" cy="9.800" rx="4.900" ry="3.700"/><circle cx="11" cy="9.700" r="1.100" fill="currentColor"/>'],hum:['#1f9fb8','<path d="M10 2.700 C13.200 6.800 15.200 9.400 15.200 12.200 A5.200 5.200 0 0 1 4.800 12.200 C4.800 9.400 6.800 6.800 10 2.700 Z"/><path d="M7.600 12.300 A2.500 2.500 0 0 0 10 14.800"/>'],agua:['#2c6fd6','<path d="M5 3 V17 H15 V3"/><path d="M5 10 C6.700 8.600 8.300 8.600 10 10 C11.700 11.400 13.300 11.400 15 10 V17 H5 Z" fill="currentColor" fill-opacity=".45"/>'],lluv:['#2a86d8','<path d="M6 11.500 A3.200 3.200 0 0 1 6 5.200 A4.300 4.300 0 0 1 14.200 5.600 A3 3 0 0 1 14.600 11.500 Z"/><path d="M7 14 L6.200 16.800 M10.500 14 L9.700 16.800 M14 14 L13.200 16.800"/>'],nub:['#7f93a8','<path d="M5.800 15.200 A3.700 3.700 0 0 1 5.800 7.900 A5 5 0 0 1 15.200 8.400 A3.450 3.450 0 0 1 15.200 15.200 Z" fill="currentColor" fill-opacity=".28"/>']};
const K_=Object.keys(CAPAS);for(const L of[K_.slice(0,4),K_.slice(4)]){const r=mcTabs(L.map(k=>[k,'<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round">'+DIB[k][1]+'</g></svg><span>'+CAPAS[k].b+'</span>']),()=>S.capa,setCapa,'Qué se ve');r.classList.add('capas');L.forEach((k,i)=>{const b=r.children[i],R=CAPAS[k].c?RAMPA[CAPAS[k].c]:['#0b2b5c','#2f6f8f','#6f8f4f','#e9edf0'];b.style.setProperty('--k',DIB[k][0]);b.style.setProperty('--p','linear-gradient(90deg,'+R.join(',')+')')})}
mcSl(()=>{if(sinHora(S.dia))return null;const p=PASOH(),v=VV(S.dia);return {l:()=>'<b>'+(v?DSE[new Date(momento(S.dia,S.hora)+1).getUTCDay()].slice(0,3)+' ':'')+horaU(S.dia,S.hora)+'</b> UTC',n:(p===3?'Hora del mapa':p===1?'Hora de la imagen':'Hora y minuto de la imagen')+(v?', desde las '+horaU(S.dia,0)+' del '+fechaC(S.dia,0)+' hasta las '+horaU(S.dia,FIN())+' del '+fechaC(S.dia,FIN()):''),a:0,b:v?FIN():24-p,s:p,f:p,g:()=>S.hora,w:setHora}});
// la altura: la del mapa o, en los que no la tienen, la del viento (con su dibujo delante)
const ICV='<svg width="15" height="12" viewBox="0 0 19 17" aria-hidden="true" style="vertical-align:-1.5px;margin-right:3px"><path d="M1.500 6 H10.500 A2.400 2.400 0 1 0 8.200 3.200 M1.500 9.500 H15 A2.300 2.300 0 1 0 12.900 6.400 M3 13 H9.500 A1.900 1.900 0 1 1 7.700 15.500" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/></svg>';
mcSl(()=>({l:()=>(CAPAS[S.capa].niv?'':ICV)+'<b>'+nivT(NIV[S.niv])+'</b>',n:'Nivel',a:0,b:5,s:1,f:1,g:()=>S.niv,w:setNiv}));
mcActs([{h:()=>PL?'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M2.500 1.500 H5 V11.500 H2.500 Z M8 1.500 H10.500 V11.500 H8 Z" fill="currentColor"/></svg><span>Parar</span>':'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M2.500 1.300 V11.700 L11.500 6.500 Z" fill="currentColor"/></svg><span>Pasar el día</span>',on:()=>pasaDia(),act:()=>PL},{h:()=>'<svg width="16" height="13" viewBox="0 0 16 13" aria-hidden="true"><path d="M1.700 3.300 H4.600 L5.700 1.500 H10.300 L11.400 3.300 H14.300 V11.500 H1.700 Z" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round"/><circle cx="8" cy="7.100" r="2.300" fill="none" stroke="currentColor" stroke-width="1.400"/></svg><span>Guardar imagen</span>',on:guarda}]);
// los sitios que nombra la guía: se va hasta ellos girando el globo, sin cambiar de mapa. El eclipse, además, pasa desde las 17:00
function ve(k){const q=DIAS[S.dia].s[k];if(!q)return;const g={lon:q[0],lat:q[1]},n=Math.acos(cl(dot(dirG(V.lon,V.lat),dirG(g.lon,g.lat)),-1,1));document.body.classList.remove('guide');zb=null;flyTo(g,q[2],0,0);fly.dur=1000+900*n;if(k==='eclipse'){setCapa('sat');setHora(17);HT=17;pasaDia(true)}if(k==='kristin'){setHora(0);HT=0;pasaDia(true)}}
document.querySelectorAll('[data-ve]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();ve(a.dataset.ve)}));
// en la guía, solo lo del día elegido
function guiaDia(){const d=DIAS[S.dia].d;document.querySelectorAll('.side [data-dia]').forEach(e=>{e.hidden=e.dataset.dia!==d})}
//@@FILE dib.js
//@@FILE ayu.js
/* ================= arranque ================= */
{const q=new URLSearchParams(location.search).get('lab'),b=document.querySelector('header a.back'),L={agua:0};if(b&&q&&L.hasOwnProperty(q))document.body.dataset.lab=q}
if(!HQ){const m=document.createElement('p');m.className='sinGL';m.textContent='Este navegador no puede dibujar el globo: hace falta WebGL 2.';box.appendChild(m)}
sesIni(sesLoad);guiaDia();applyState();size();
// los datos y las costas no hacen falta para la imagen de satélite: se piden en cuanto se ve el globo
if(HQ){let R0=false;const resto=()=>{if(R0)return;R0=true;setTimeout(()=>TIE.prepara(VV(S.dia)?'hoy':'mapa'),1500);if(!VV(S.dia))pideD(['superficie'],HM());fetch(DIR+'costas.bin').then(r=>r.arrayBuffer()).then(b=>{TIE.costas(new Int16Array(b));invalidate()}).catch(()=>{R0=false})};if(!esSat()&&!VV(S.dia))resto();
 const ya=()=>{setTimeout(resto,200);ESP=false;invalidate();requestAnimationFrame(()=>requestAnimationFrame(()=>cv.classList.add('ya')))};if(VV(S.dia))empiezaHoy();(function arranca(n){const ya_=VV(S.dia)?FOTO.suelo===2:esSat()?FOTO.suelo===2&&hay('w',HT):campoCapa()&&FOTO.suelo===2;if((ya_||n>200)&&TIE.listo(esSat()?'sat':VV(S.dia)?'hoy':'mapa'))ya();else{if(esSat())pideNubes();else pideIm('suelo',false,true);pideMapas();setTimeout(()=>arranca(n+1),50)}})(0)}
window.__env=1;window.__app={AYU,S:()=>S,LABF:()=>LAB,V,CM,TIE,VI,SO,DAT,LISTO,CAPAS,NIV,vale,viento,suelo,setCapa,setNiv,setHora,setPunto,setAug,captura,camara,aPant,aTierra,lola,dirG,inv:invalidate,medida,LEC,camState:()=>({...V}),reini:reinicio,ve,pasaDia,pasaHora,FOTO,REC,VE,HT:()=>HT,PL:()=>PL,FU:()=>FU,usa:()=>usa,quieta,hay,hayD,cuadro,DIAS,VIVO,NUB:()=>NUB,HORAS,FIN,momento,DV:()=>DV,setDia,valeT,MOV,SOL,ECL,VISTA,OYE:()=>OYE,NF:()=>NF,paso:dt=>vientoPaso(dt),
 // vista para las capturas de la tarjeta: longitud, latitud, distancia, inclinación, hacia dónde queda el norte
 view:(lon,lat,d,inc=0,az=0)=>{fly=null;Object.assign(V,{lon,lat,d,inc,az});touched=true;invalidate()},BAKE:{done:1,busy:false,want:false,per:1},uL:{},R3:{getContext:()=>GL}};
//@@COMUN arranque del sonido

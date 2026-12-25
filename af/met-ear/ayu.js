/* ================= la ayuda: qué es lo que se ve y por qué pasa ================= */
// Como en las demás prácticas (common/tfe_ayu.js, del que salen los estilos y el dibujo del botón): «Mostrar ayuda», al lado del naranja. Encendida, lo que se señala con el ratón, o se toca, queda rodeado por un aro, y un recuadro lo explica. Aquí no hay aparatos: se señalan sitios del globo (la noche, un desierto, la corriente en chorro) y los mandos
// Los textos no dicen dónde hay una borrasca ni cuánto baja la temperatura con la altura: eso es la práctica
const AYU=(()=>{
 // a: de qué es parte; t: título; d: texto, o una lista, con i(), cuál de ellos
 const I={ini:{t:'Ayuda',d:['Pon el ratón sobre el globo, o sobre un mando, y aquí verás qué es lo que se ve y por qué pasa.','Toca el globo, o un mando, y aquí verás qué es lo que se ve y por qué pasa.'],i:()=>TAC?1:0}},TAC=matchMedia('(hover:none)').matches,mas=(id,a,t,d,i)=>{I[id]={a,t,d,i}};
 /* ----- lo que se ve en la imagen de satélite ----- */
 mas('sat','Globo','Imagen de satélite','La toman satélites que giran a la vez que la Tierra, a 36 000 km de altura: siempre tienen debajo el mismo sitio. Por eso pueden hacer una foto tras otra y seguir el movimiento de las nubes.');
 mas('noc','Globo','Noche','Las luces son las de las ciudades. Las nubes se ven aunque no les dé el Sol, porque los satélites captan la radiación infrarroja que emiten: cuanto más altas están, más frías y más claras salen.');
 mas('cre','Globo',['Amanecer','Anochecer'],['Aquí está saliendo el Sol. La línea que separa el día de la noche da una vuelta a la Tierra en 24 horas: en el ecuador avanza a 1670 km/h, más deprisa que un avión de pasajeros.','Aquí se está poniendo el Sol. La línea que separa el día de la noche da una vuelta a la Tierra en 24 horas: en el ecuador avanza a 1670 km/h, más deprisa que un avión de pasajeros.'],()=>LAD);
 mas('atm','Globo','El aire, visto de canto','La línea azul es la atmósfera. Casi todas las nubes están por debajo de 12 km: si la Tierra fuera un balón de fútbol, todo el tiempo atmosférico cabría en el grueso de dos hojas de papel.');
 mas('eca','Globo','Nubes del ecuador','Cerca del ecuador se encuentran los vientos alisios de los dos hemisferios. El aire, cálido y muy húmedo, sube y forma tormentas casi a diario. Es el cinturón de nubes que rodea la Tierra.');
 mas('sel','Globo','Selva','Los árboles evaporan por sus hojas tanta agua como un mar. Con el calor del día, ese vapor sube y forma nubes y tormentas casi todas las tardes.');
 mas('des','Globo','Desierto','Apenas hay nubes. El aire que subió en el ecuador baja a esta latitud, y al bajar se calienta y se seca. Por eso hay desiertos a un lado y a otro del ecuador, a unos 25°.');
 mas('hie','Globo','Casquete de hielo','El hielo tiene aquí unos 2 km de grueso. Es tan blanco que devuelve al espacio casi toda la luz que recibe: por eso no se calienta ni en verano, cuando el Sol no se pone.');
 mas('tib','Globo','Tíbet e Himalaya','La meseta está a unos 4500 m: por encima queda poco más de la mitad del aire. Las montañas del sur frenan las nubes que llegan del Índico, y por eso a un lado hay selva y al otro casi un desierto.');
 mas('lun','Globo','Sombra de la Luna','La Luna pasa justo por delante del Sol. En el centro de la sombra, una mancha de unos 290 km de ancho, se hace de noche en pleno día. Alrededor, el Sol se ve mordido.');
 const CIC='Huracán, tifón y ciclón tropical son lo mismo: el nombre depende del océano. Saca su energía del agua del mar, si está a más de 26 °C. En el centro, el ojo, casi no hay viento.',DAN='«Depresión aislada en niveles altos»: una bolsa de aire muy frío que se descuelga de la corriente en chorro y se queda casi parada. Encima de un mar cálido provoca lluvias enormes.';
 mas('cic','Globo',['Supertifón Kong-rey','Huracán Erin','Huracán Melissa','Ciclón Montha'],[CIC,CIC,CIC,CIC],()=>NCI);mas('dan','Globo','DANA',DAN);
 /* ----- los mapas: lo mismo si se señala el globo que si se señala su botón ----- */
 mas('temp','Mapa','Temperatura del aire',['Se toma a 2 m del suelo y a la sombra, como en cualquier estación meteorológica. El suelo es otra cosa: en un mediodía de verano puede estar 20 °C más caliente que el aire.','Es la del aire a esa altura. La miden los globos sonda, que se sueltan dos veces al día en cientos de sitios, los aviones y los satélites. Un modelo junta todas las medidas.'],()=>S.niv?1:0);
 mas('vel','Mapa','Viento','El color dice lo deprisa que va, y las rayas, hacia dónde. La dirección se nombra por el sitio de donde viene: el viento del norte llega del norte. 10 m/s son 36 km/h.');
 mas('pres','Mapa','Presión al nivel del mar','Cada línea, una isobara, une los sitios con la misma presión. Donde se cierran alrededor de un mínimo hay una borrasca, y alrededor de un máximo, un anticiclón. Cuanto más juntas están, más viento hace.');
 mas('hum','Mapa','Humedad relativa','El vapor de agua que lleva el aire, comparado con el máximo que cabe a esa temperatura. Al 100 % se forman nubes o niebla. En el aire frío cabe muy poco: al 100 % puede llevar menos que el de un desierto.');
 mas('agua','Mapa','Agua precipitable','Toda el agua que hay en el aire, desde el suelo hasta arriba: si cayera de golpe, la capa tendría ese grueso. En un temporal cae mucha más, porque el viento no deja de traer aire húmedo.');
 mas('lluv','Mapa','Lluvia','La que cae en ese momento. Hasta 2 mm/h es débil; desde 15, fuerte, y desde 60, torrencial. No la mide un pluviómetro: la calcula un modelo con las ecuaciones de la atmósfera.');
 mas('nub','Mapa','Cielo cubierto','La parte del cielo que tapan las nubes, estén a la altura que estén. De media, en cada momento, las nubes tapan unos dos tercios de la Tierra.');
 mas('sue','Mapa','Bajo el suelo','El terreno llega aquí más alto que este nivel de presión: no hay aire que medir. Por eso el mapa se queda en gris oscuro.');
 mas('cho','Mapa','Corriente en chorro','Un río de aire de miles de kilómetros de largo, a unos 10 km de altura. Va de oeste a este, a veces a más de 300 km/h. Los aviones lo aprovechan: se tarda menos en volver de América que en ir.');
 mas('ali','Mapa','Vientos alisios','Soplan casi todo el año desde el este, hacia el ecuador. Con ellos cruzó Colón el Atlántico. Para volver tuvo que subir hacia el norte, donde el viento viene del oeste.');
 mas('rug','Mapa','Los cuarenta rugientes','Al sur de los 40° casi no hay tierra que frene el viento, y las borrascas dan la vuelta al mundo sin parar. El nombre se lo pusieron los marinos, por cómo suena.');
 /* ----- la lectura, la fecha y los mandos ----- */
 mas('mar','Globo','Punto de medida','Lo que se lee abajo, a la izquierda, es lo que vale justo aquí. Para medir en otro sitio, tócalo. La marca va pegada a la Tierra: si la giras, se va con ella.');
 mas('lec','Lectura','Lo que se mide','Qué mapa es, cuánto vale en el punto marcado y dónde está ese punto: su latitud y su longitud, en grados. Un grado de latitud son 111 km.');
 mas('esc','Lectura','Escala de colores','Cada color del mapa corresponde a un valor de esta escala. La marca blanca señala el del punto elegido.');
 mas('cal','Fecha','Día y hora que se ven','La hora es UTC, la misma en todo el mundo: así se pueden comparar los mapas de todos los países. En la península hay que sumar una hora en invierno y dos en verano.');
 mas('d0','Fecha','Hoy','Las últimas 24 horas. Las imágenes de los satélites tardan menos de hora y media en llegar aquí. Los mapas salen de un modelo que reúne medidas de todo el mundo y se rehace cada seis horas.');
 mas('d1','Días para recordar','DANA de Valencia',DAN);
 mas('d2','Días para recordar','Ola de calor','Se llama así a tres días seguidos, o más, con un calor que en esos sitios solo se alcanza en los días más fuertes del verano. Esta duró 16 días y es la más intensa que se ha medido en España.');
 mas('d3','Días para recordar','Huracán Melissa',CIC);
 mas('d4','Días para recordar','Borrasca Kristin','Una borrasca saca su energía del choque entre aire frío y aire cálido. Si la presión de su centro baja muy deprisa, unos 20 hPa en un día, se habla de ciclogénesis explosiva.');
 mas('d5','Días para recordar','Eclipse total de Sol','La Luna pasó justo por delante del Sol, y su sombra, de unos 290 km de ancho, cruzó desde el Ártico hasta España en menos de dos horas. Pulsa «Pasar el día» para verla.');
 mas('hor','Mandos','Hora','Hay una imagen de satélite cada hora y un mapa cada tres, que son los momentos en que el modelo guarda sus resultados.');
 mas('niv','Mandos',['Superficie','1000 hPa','850 hPa','700 hPa','500 hPa','250 hPa'],['El aire que nos rodea. La temperatura y la humedad se dan a 2 m del suelo, y el viento, a 10 m, donde casi no lo frenan los obstáculos.','Los niveles no se dan en metros, sino por la presión que hay en ellos: es lo que mide un globo sonda al subir. Este queda a unos 100 m sobre el mar.','A unos 1500 m, la altura de una sierra. Aquí apenas se nota si es de día o de noche, y por eso se usa para seguir las masas de aire cálido y de aire frío.','A unos 3000 m, algo por debajo de la cima del Teide. El viento de este nivel es el que suele arrastrar las tormentas.','A unos 5500 m. La mitad del aire queda por debajo, y la otra mitad, por encima. En este nivel se ven bien las bolsas de aire frío, como la de una DANA.','A unos 10 km, donde vuelan los aviones. Por aquí pasa la corriente en chorro, que lleva a las borrascas de un lado a otro.'],()=>S.niv);
 mas('pas','Mandos','Pasar el día','Hace correr las horas. Mira hacia dónde van las nubes: a España suelen llegar por el oeste, desde el Atlántico.');
 mas('gua','Mandos','Guardar imagen','Guarda en un archivo lo que se ve, con su escala, su fecha y su hora. El nombre del archivo dice qué mapa es: anótalo en la ficha.');
 mas('vto','Mandos','Visualizar el viento','Dibuja el viento encima de cualquier mapa. Cada raya es el camino que sigue el aire en un rato: cuanto más larga es, más deprisa va.');
 /* ----- dónde está cada cosa en el globo: funciones que son positivas dentro de ella. p: el punto, sobre la esfera; lo, la: su longitud y su latitud ----- */
 let LAD=0,NCI=0;const el=(lo,la,L)=>{let m=-9;for(const [a,b,c,d] of L)m=Math.max(m,1-Math.hypot(vuelta(lo-a)/c,(la-b)/d));return m},
  hSol=p=>Math.asin(cl(dot(p,SOL(HT)),-1,1))/G,decl=()=>Math.asin(cl(SOL(12)[2],-1,1))/G,
  luna=()=>{const M=esSat()&&ECL(HT);if(!M)return null;const s=SOL(HT),m=[M[0],M[1],M[2]],b=dot(m,s),q=1-dot(m,m)+b*b;return q<=0?null:uni(suma(m,s,-(b-Math.sqrt(q))))},
  cicl=()=>{const s=DIAS[DV].s||{};return [['tifon',0],['erin',1],['melissa',2],['montha',3]].filter(q=>s[q[0]]).map(([k,i])=>[i,s[k]])},
  v3=(lo,la)=>viento(lo,la,pV(),DV,Math.min(24,HT)),
  F={lun:p=>{const c=luna();return c?1-Math.acos(cl(dot(p,c),-1,1))/G/13:-1},noc:p=>(-6-hSol(p))/8,cre:p=>(5-Math.abs(hSol(p)+1))/5,
   cic:(p,lo,la)=>el(lo,la,cicl().filter(q=>q[0]===NCI).map(([,q])=>[q[0],q[1],6.5/Math.cos(q[1]*G),6.5])),dan:(p,lo,la)=>{const d=(DIAS[DV].s||{}).dana;return d?el(lo,la,[[d[0],d[1],6,4.6]]):-1},
   hie:(p,lo,la)=>Math.max((-69-la)/8,el(lo,la,[[-41,73,15,10.5]])),tib:(p,lo,la)=>el(lo,la,[[87,32.5,13,5.5]]),
   sel:(p,lo,la)=>el(lo,la,[[-62,-4.5,12,8],[22,0,9,5.5],[113,.5,6,5]]),des:(p,lo,la)=>el(lo,la,[[8,23.5,25,7.5],[47.5,22,8.5,7.5],[128,-25,13,6.5],[20,-24,6,5.5]]),eca:(p,lo,la)=>1-Math.abs(la-2-.25*decl())/7.5,
   sue:(p,lo,la)=>(pres()-valeT('ps',lo,la,DV,Math.min(24,HT)))/60,cho:(p,lo,la)=>(v3(lo,la).m-(NIV[S.niv]===250?42:30))/12,
   ali:(p,lo,la)=>{const b=Math.abs(la);return Math.min((25-b)/6,(b-6)/4,1)},rug:(p,lo,la)=>1-Math.abs(la+51)/11},
  // las que cuentan en lo que se está viendo, por orden: la primera que dé positivo es la que se explica
  cuales=()=>{if(esSat())return ['lun',...(cicl().length?['cic']:[]),'cre','noc','dan','hie','tib','sel','des','eca'];const L=[];if(sinHora(DV))return L;if(pres()&&hayD(archivos(S.capa,pres(),DV),HT))L.push('sue');if(S.capa==='vel'&&hayD(archV(DV),HT)){if(NIV[S.niv]===250||NIV[S.niv]===500)L.push('cho');else L.push('ali','rug')}return L};
 // qué hay en el punto (x, y) de la ventana
 const canto=(x,y)=>{const v=uni(suma(suma(CM.F,CM.R,(x-CM.cx)/CM.f),CM.U,-(y-CM.cy)/CM.f)),b=dot(CM.P,v);return (Math.hypot(...suma(CM.P,v,-b))-1)*CM.f/Math.sqrt(Math.max(1e-4,dot(CM.P,CM.P)-1))}, // a cuántos puntos queda del borde del globo; negativo, dentro
  // en los trópicos, el viento de los alisios viene del este: donde no, es el viento, sin más
  vale1=(id,p,lo,la)=>{if(id==='cic'){for(const [i,q] of cicl()){NCI=i;if(F.cic(p,lo,la)>0)return true}return false}if(id==='ali')return F.ali(p,lo,la)>0&&v3(lo,la).u<-2;return F[id](p,lo,la)>0},
  que=(x,y)=>{camara(V);const m=aPant(dirG(S.lo,S.la));if(m&&Math.hypot(m[0]-x,m[1]-y)<17)return 'mar';const c=canto(x,y);if(esSat()&&c>-6&&c<(TAC?18:13))return 'atm';const p=aTierra(x,y);if(!p)return 'ini';const [lo,la]=lola(p);for(const id of cuales())if(vale1(id,p,lo,la)){if(id==='cre'){const s=lola(SOL(HT))[0];LAD=vuelta(lo-s)<0?0:1}return id}return S.capa};
 /* ----- el botón, el aro y el recuadro ----- */
 let on=false,act='ini',pos=null,ult=null,sel=null,t0=0,tm=0,KV_='',TV_=0;const $d=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e},NO={},bt=$d('button','fbtn tog'),sv=document.createElementNS('http://www.w3.org/2000/svg','svg'),ca=$d('div','ayu');
 bt.id='ayuBtn';bt.type='button';bt.setAttribute('aria-pressed','false');bt.title='Mostrar u ocultar la ayuda';bt.setAttribute('aria-label',bt.title);bt.innerHTML='/*@@AYUSVG*/<span class="two">Mostrar<br>ayuda</span>';$('#augBtn').after(bt);
 {const s=$d('style');s.textContent=`/*@@AYUCSS*/
.ayr{overflow:hidden}.ayr .h{stroke:rgba(6,12,20,.55)}[data-ay].ayo{outline:2.8px solid #f5821f!important;outline-offset:3px;border-radius:10px}.capas .seg.ayo{outline-offset:-3px!important}.ear .l4.ayo{outline-offset:1px!important}#v3 .tapado{visibility:hidden!important}@media (max-width:360px){.ctls .ctl>.fbtn{padding-left:8px!important;padding-right:8px!important}}`;document.head.append(s)}
 sv.setAttribute('class','ayr');sv.setAttribute('aria-hidden','true');sv.innerHTML='<path class="h"/><path class="c"/>';ca.setAttribute('role','note');box.append(sv,ca);
 const nb=t=>t.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(?:°C|km\/h|km|m\/s|mm\/h|mm|m|hPa|%|horas|días)(?![\wáéíóúñ]))/g,'$1\u00a0');
 // dentro lleva todos los textos, uno encima de otro, y enseña el que toca: así mide siempre lo mismo
 for(const k in I){const q=I[k];NO[k]=[].concat(q.d).map((d,j)=>{const e=$d('div');e.innerHTML=(q.a?'<div class="ap"><span>'+q.a+'</span></div>':'')+'<b>'+(Array.isArray(q.t)?q.t[j]:q.t)+'</b><p>'+nb(d)+'</p>';ca.append(e);return e})}
 const cual=id=>I[id].i?cl(I[id].i(),0,NO[id].length-1):0;
 // los mandos y lo que hay encima del globo que también se explica
 const pon=(e,id)=>{if(e)e.dataset.ay=id};pon(CA.c,'cal');CALD.querySelectorAll('.di').forEach((e,j)=>pon(e,'d'+j));HOJA.querySelectorAll('.di').forEach((e,j)=>pon(e,'d'+j));pon(LEC,'lec');pon(LE.e,'esc');mcBox.querySelectorAll('.capas .seg').forEach((e,j)=>pon(e,K_[j]));mcBox.querySelectorAll('.msl').forEach((e,j)=>pon(e,['hor','niv'][j]));pon($('.bdia'),'cal');{const b=[...mcBox.querySelectorAll('.acts .mmbtn')];pon(b[0],'pas');pon(b[1],'gua')}pon($('#augBtn'),'vto');
 /* ----- dónde va el recuadro ----- */
 // En un rincón, sin pisar botones, mandos ni días, y donde menos globo tape, con el globo entero a la vista: así no se mueve al acercarse. Si no hay más remedio (en un móvil en vertical), encima de la lectura
 const caja=e=>{const r=e.getBoundingClientRect(),b=box.getBoundingClientRect();return [r.left-b.left,r.top-b.top,r.width,r.height]},pisan=(a,b,m)=>a[0]<b[0]+b[2]+m&&a[0]+a[2]>b[0]-m&&a[1]<b[1]+b[3]+m&&a[1]+a[3]>b[1]-m,ALT=new Map(),
  mide=w=>{const k=[w,innerWidth,innerHeight].join();let h=ALT.get(k);if(!h){const a=ca.style.width;ca.style.width=w+'px';h=ca.offsetHeight;ca.style.width=a;ALT.set(k,h)}return h},
  sitio=()=>{const W=box.clientWidth,H=box.clientHeight,pm=PM(),m=pm?6:10,al=pm&&H>W,E=[...box.parentElement.querySelectorAll('.ctls .ctl>*'),mcBox,CA.c,...CALD.querySelectorAll('.di')].filter(e=>e.offsetParent).map(caja),R=caja(LEC),g=sitio0();let b=null;
   for(const w of al?[W-2*m]:[350,320,290,265]){const h=mide(w);if(h>H-2*m)continue;const X=new Set([m,W-m-w]),Y=new Set([m,H-m-h,R[1]-8-h]);for(let x=m;x<W-m-w;x+=16)X.add(x);for(let y=m;y<H-m-h;y+=12)Y.add(y);for(const q of E){Y.add(q[1]+q[3]+8);X.add(q[0]+q[2]+8)}
    for(const x of X)for(const y of Y){if(x<m-.5||y<m-.5||x+w>W-m+.5||y+h>H-m+.5)continue;const r=[x,y,w,h];if(E.some(q=>pisan(r,q,6)))continue;let n=0;for(let i=0;i<12;i++)for(let j=0;j<8;j++){const u=Math.hypot(x+w*(i+.5)/12-g.x,y+h*(j+.5)/8-g.y)/g.r;if(u<1)n+=1.6-u}const c=n/96+(pisan(r,R,2)?.30:0)+(x===m||x===W-m-w?0:.03)+(y===H-m-h?0:.015)+(350-w)*.0008;if(!b||c<b.c)b={r,c}}}return b&&b.r},
  coloca1=()=>{if(!on||!box.clientWidth)return;const r=sitio();if(!r)return;pos=r;ca.style.width=r[2]+'px';ca.style.left=Math.round(r[0])+'px';ca.style.top=Math.round(r[1])+'px';LEC.classList.toggle('tapado',pisan(r,caja(LEC),0))};
 /* ----- el aro ----- */
 // Se calcula la función de lo que se explica en una cuadrícula de la ventana y se recorre la línea en la que vale cero. Por el borde del globo, sigue el borde
 const CEL=8,aro=()=>{const W=box.clientWidth,H=box.clientHeight,id=act;let d='';camara(V);if(id==='mar'){const q=aPant(dirG(S.lo,S.la));if(q)d=`M${q[0]-25} ${q[1]}a25 25 0 1 0 50 0a25 25 0 1 0 -50 0Z`}
   else if(!sel&&(F[id]||id==='atm'||id===S.capa)){const g=id===S.capa||id==='atm'?null:F[id],nx=Math.ceil(W/CEL)+5,ny=Math.ceil(H/CEL)+5,A=new Float32Array(nx*ny);let mx=0;
     for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let v=-1;if(i&&j&&i<nx-1&&j<ny-1){const x=(i-2)*CEL,y=(j-2)*CEL,c=canto(x,y);if(id==='atm')v=(8.5-Math.abs(c-2.5))/CEL;else if(!g)v=(5-c)/CEL;else if(c<CEL*1.6){const p=aTierra(x,y,true),[lo,la]=lola(p);v=Math.min(g(p,lo,la)*6,(1.5-c)/CEL)}}A[j*nx+i]=v||1e-6;if(v>mx)mx=v}
     if(mx>0)d=curvas(A,nx,ny)}
   for(const e of sv.children)e.setAttribute('d',d);sv.classList.toggle('on',on&&!!d)},
  // las líneas de nivel cero de una cuadrícula, cerradas, como un camino suave
  curvas=(A,nx,ny)=>{const S1=new Map(),P=(i,j,k)=>{const a=A[j*nx+i],b=k?A[(j+1)*nx+i]:A[j*nx+i+1],t=a/(a-b);return k?[(i-2)*CEL,(j-2+t)*CEL]:[(i-2+t)*CEL,(j-2)*CEL]},K=(i,j,k)=>2*(j*nx+i)+k,Q={},une=(a,b)=>{const u=K(...a),v=K(...b);Q[u]=Q[u]||P(...a);Q[v]=Q[v]||P(...b);S1.set(u,[...(S1.get(u)||[]),v]);S1.set(v,[...(S1.get(v)||[]),u])};
   for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=A[j*nx+i]>0,b=A[j*nx+i+1]>0,c=A[(j+1)*nx+i+1]>0,e=A[(j+1)*nx+i]>0,L=[];if(a!==b)L.push([i,j,0]);if(b!==c)L.push([i+1,j,1]);if(c!==e)L.push([i,j+1,0]);if(e!==a)L.push([i,j,1]);if(L.length===2)une(L[0],L[1]);else if(L.length===4){if(a){une(L[0],L[3]);une(L[1],L[2])}else{une(L[0],L[1]);une(L[2],L[3])}}}
   const vi=new Set();let t='';const f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),md=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];for(const k0 of S1.keys()){if(vi.has(k0))continue;const L=[];let k=k0,a=-1;while(k!==undefined&&!vi.has(k)){vi.add(k);L.push(Q[k]);const n=S1.get(k).find(v=>v!==a&&!vi.has(v));a=k;k=n}if(L.length<5)continue;for(let z=0;z<4;z++){const M=L.map((q,i)=>{const u=L[i?i-1:L.length-1],w=L[(i+1)%L.length];return [(u[0]+2*q[0]+w[0])/4,(u[1]+2*q[1]+w[1])/4]});for(let i=0;i<L.length;i++)L[i]=M[i]}
    let s=0;for(let i=0,j=L.length-1;i<L.length;j=i++)s+=L[j][0]*L[i][1]-L[i][0]*L[j][1];if(Math.abs(s)<500)continue;t+='M'+f(md(L[L.length-1],L[0]));for(let i=0;i<L.length;i++)t+='Q'+f(L[i])+' '+f(md(L[i],L[(i+1)%L.length]));t+='Z'}return t},
  // mientras se gira o se acerca, el aro se quita, y vuelve al parar; si lo que cambia es la hora, va con ella
  refresca_=()=>{if(!on)return;const k=[V.lon,V.lat,V.d,V.inc,V.az,CM.w,CM.h].join(),t=performance.now();if(k!==KV_){KV_=k;sv.classList.remove('on');clearTimeout(tm);tm=setTimeout(()=>{TV_=performance.now();aro()},110)}else if(t-TV_>140){TV_=t;if(ult&&!sel&&!down)va(que(...ult));else{const e=NO[act][cual(act)];if(!e.classList.contains('v'))ve(act)}aro()}},
  ve=id=>{for(const e of ca.querySelectorAll('.v'))e.classList.remove('v');act=id;NO[id][cual(id)].classList.add('v')},
  va=(id,e=null)=>{if(!I[id])id='ini';const n=NO[id][cual(id)].classList.contains('v')&&act===id&&sel===e;if(n)return;if(sel!==e){if(sel)sel.classList.remove('ayo');sel=e;if(e)e.classList.add('ayo')}ve(id);aro()};
 {const f=coloca;coloca=function(){f();refresca_()}}
 // con el ratón, lo que hay debajo; con el dedo, lo que se toca, que además hace lo suyo
 const el1=e=>e.target&&e.target.closest?e.target.closest('[data-ay]'):null,fuera=e=>e.closest('.diasm');let pend=0;const mira1=()=>{pend=0;if(on&&ult&&!sel)va(que(...ult))};
 box.addEventListener('pointermove',e=>{if(!on||e.pointerType!=='mouse'||e.buttons||el1(e))return;ult=rel(e);if(sel)va(que(...ult));else if(!pend)pend=requestAnimationFrame(mira1)});
 box.addEventListener('pointerleave',e=>{if(on&&e.pointerType==='mouse'&&!sel){ult=null;va('ini')}});
 let toq=null;box.addEventListener('pointerdown',e=>{if(on&&e.pointerType!=='mouse')toq=toq?null:rel(e)},true);box.addEventListener('pointerup',e=>{if(!on||!toq||e.pointerType==='mouse')return;const q=rel(e),t=toq;toq=null;if(Math.hypot(q[0]-t[0],q[1]-t[1])<9){const id=que(...q);setTimeout(()=>{ult=null;va(id)},0)}},true);
 document.addEventListener('pointerover',e=>{if(!on||e.pointerType!=='mouse')return;const q=el1(e);if(q){if(!fuera(q)){ult=null;va(q.dataset.ay,q)}}else if(sel&&!box.contains(e.target))va('ini')});
 document.addEventListener('pointerdown',e=>{if(!on||e.pointerType==='mouse')return;const q=el1(e);if(q&&!fuera(q)){ult=null;va(q.dataset.ay,q)}},true);
 document.addEventListener('focusin',e=>{if(!on||!e.target.matches(':focus-visible'))return;const q=el1(e);if(q&&!fuera(q))va(q.dataset.ay,q)});
 // al cambiar de mapa o de día, lo que se explicaba puede no estar
 MC.push(()=>{if(!on)return;if(sel){const e=NO[act][cual(act)];if(!e.classList.contains('v'))ve(act)}else if(CAPAS[act]&&act!==S.capa||F[act]&&!cuales().includes(act))va(S.capa)});
 const enc=v=>{on=v;bt.classList.toggle('on',v);bt.setAttribute('aria-pressed',v);document.body.classList.toggle('ayuda',v);if(!v){if(sel)sel.classList.remove('ayo');sel=null;ult=null;sv.classList.remove('on');ca.classList.remove('on');LEC.classList.remove('tapado')}else{KV_='';act='';va('ini');coloca1();ca.classList.add('on')}};
 // si con él los botones no caben en una fila, se queda en su dibujo
 const cabe=()=>{const q=bt.parentNode,dos=()=>{const L=[...q.children].filter(e=>e.offsetParent);return L.some(e=>e.offsetTop>L[0].offsetTop+14)},a=bt.className;bt.classList.remove('mini');if(dos())bt.classList.add('mini');return bt.className!==a};
 bt.onclick=()=>enc(!on);new ResizeObserver(()=>{if(cabe())size();if(on)coloca1()}).observe(box);cabe();
 ve('ini');return {I,F,que,va,enc,on:()=>on,act:()=>act,pos:()=>pos,aro,cuales}})();

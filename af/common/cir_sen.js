/* ================= lo que hace el osciloscopio digital ================= */
// Toma las señales que le llegan, las coloca según el disparo, las reparte en 25 niveles por cuadro, como su convertidor de 8 bits, y dibuja la pantalla de 800 × 480 puntos: 15,2 × 8 cuadros de 50 puntos.
// o: su estado, que se guarda con la sesión. c[i]: {on, v: posición de la sensibilidad, p: altura del cero (cuadros), ac: 0 continua, 1 alterna, 2 tierra, inv}; t: base de tiempos; x: sitio del disparo (cuadros desde el centro); tr: {s: canal, l: nivel (V), e: 0 sube, 1 baja, m: 0 auto, 1 normal}; cu: cursores {on, t: 0 tiempo, 1 voltaje, 2 los dos, 3 seguimiento, l: 0 a, 1 b, 2 los dos, s: canal, x: [a, b], y: [a, b] (cuadros)}; me: medidas [[canal, cuál]…]; aq: 0 muestra, 1 promedio; ma: 0 nada, 1 suma, 2 resta; mp, mv: su cero y su escala; mn: menú abierto
const OSV=[.005,.01,.02,.05,.1,.2,.5,1,2,5],OST=(()=>{const L=[];for(let e=-9;e<3;e++)for(const m of[1,2,5])L.push(+(m*Math.pow(10,e)).toPrecision(2));return L.slice(2,-2)})(),OSX=7.6; // V por cuadro; s por cuadro (de 5 ns a 100 s); media anchura en cuadros
const osT=s=>{let b=0;OST.forEach((v,i)=>{if(Math.abs(Math.log(v/s))<Math.abs(Math.log(OST[b]/s)))b=i});return b},osVi=v=>{let b=0;OSV.forEach((q,i)=>{if(Math.abs(Math.log(q/v))<Math.abs(Math.log(OSV[b]/v)))b=i});return b};
const osIni=q=>Object.assign({run:1,c:[{on:1,v:6,p:0,ac:0,inv:0},{on:1,v:6,p:0,ac:0,inv:0}],t:osT(1e-3),x:0,tr:{s:0,l:0,e:0,m:0},cu:{on:0,t:0,l:0,s:0,x:[-2,2],y:[1,-1]},me:[],aq:0,ma:0,mp:0,mv:6,mn:null},q||{});
// un valor con su unidad y la coma decimal; r: resolución con la que se lee (en la unidad base)
const osU=(v,u,r,n=0)=>{const a=Math.max(Math.abs(v),r*1.001),P=[[1e9,'G'],[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']],[k,p]=P.find(q=>a>=q[0]*.99995)||P[6],d=n||cl(Math.ceil(-Math.log10(r/k)-1e-6),0,3);return (v/k).toFixed(d).replace('.',',').replace(/^-(?=[0,]+$)/,'').replace('-','−')+' '+p+u};
const osTx=i=>{const s=OST[i];return s>=1?s+' s':s>=1e-3?+(s*1e3).toPrecision(3)+' ms':s>=1e-6?+(s*1e6).toPrecision(3)+' µs':+(s*1e9).toPrecision(3)+' ns'},osVx=i=>OSV[i]>=1?OSV[i]+' V':Math.round(OSV[i]*1e3)+' mV';
/* ----- una pasada: E = {per: periodo de las señales (s; 0, si no lo hay), v(canal, t): voltios, n: ruido (cuadros)} → R: {y0, y1: mínimo y máximo de cada columna (cuadros), ok: ha disparado, …} ----- */
const OSN=761,osAz=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.6;
function osPasa(o,E,R){R=R||{y0:[0,1,2].map(()=>new Float32Array(OSN)),y1:[0,1,2].map(()=>new Float32Array(OSN)),me:[0,0]};const T=E.per||0,td=OST[o.t],V=(i,t)=>{const c=o.c[i];if(c.ac===2)return 0;let v=E.v(i,t);if(c.ac===1)v-=R.me[i];return c.inv?-v:v};
 for(const i of[0,1])if(o.c[i].ac===1){let s=0;if(T)for(let j=0;j<400;j++)s+=E.v(i,(j+.5)/400*T);else s=E.v(i,0)*400;R.me[i]=s/400}
 // el disparo: el instante en que el canal elegido cruza el nivel en el sentido pedido
 const s=o.tr.s,l=o.tr.l,u=o.tr.e?-1:1;let t0=null;if(T){const M=2400;let a=u*(V(s,-T/M)-l);for(let j=0;j<M;j++){const t=j/M*T,b=u*(V(s,t)-l);if(a<0&&b>=0){let p=t-T/M,q=t;for(let k=0;k<26;k++){const m=(p+q)/2;u*(V(s,m)-l)>=0?q=m:p=m}t0=q;break}a=b}}
 R.ok=t0!==null;if(t0===null)t0=Math.random()*(T||1);R.t0=t0;R.f=R.ok&&T?1/T:0;
 // cada columna, con varias muestras si en ella cabe más de una vuelta de la señal
 const dc=td/50,K=T?cl(Math.ceil(dc/T*14),2,14):2,nr=(E.n??.016)*(o.aq?.25:1),jt=(Math.random()-.5)*td*15.2/1e4;for(const i of[0,1]){if(!o.c[i].on&&!o.ma)continue;const vd=OSV[o.c[i].v],p=o.c[i].p,A=R.y0[i],B=R.y1[i];for(let c=0;c<OSN;c++){const t=t0+jt+((c-380)/50-o.x)*td;let a=1e9,b=-1e9;for(let k=0;k<K;k++){const y=Math.round((V(i,t+((K>2?k+Math.random():k)/K-.5)*dc*(K>2?1:.5))/vd+osAz()*nr)*25)/25;if(y<a)a=y;if(y>b)b=y}A[c]=cl(a+p,-5.2,5.2);B[c]=cl(b+p,-5.2,5.2)}}
 if(o.ma){const vd=OSV[o.mv],a=OSV[o.c[0].v]/vd,b=OSV[o.c[1].v]/vd*(o.ma===2?-1:1);for(let c=0;c<OSN;c++){const f=(i,Y)=>Y[i][c]-o.c[i].p,u=f(0,R.y0)*a,v=f(0,R.y1)*a,w=f(1,b<0?R.y1:R.y0)*b,z=f(1,b<0?R.y0:R.y1)*b;R.y0[2][c]=cl(u+w+o.mp,-5.2,5.2);R.y1[2][c]=cl(v+z+o.mp,-5.2,5.2)}}
 return R}
// altura de la señal en un cursor (cuadros) y su valor en voltios
const osY=(o,R,x,i=o.cu.s)=>{const c=cl(Math.round(380+50*x),0,OSN-1);return (R.y0[i][c]+R.y1[i][c])/2},osVo=(o,y,i=o.cu.s)=>i===2?(y-o.mp)*OSV[o.mv]:(y-o.c[i].p)*OSV[o.c[i].v];
/* ----- medidas automáticas, sobre lo que se ve en la pantalla ----- */
const OSM=['Vpp','Vef','Vmáx','Vmín','Vmed','T','f'];function osMide(o,R,E,i,q){const c=o.c[i],vd=OSV[c.v];if(!c.on)return '----';if(q>4){if(!R.ok||!E.per)return '----';const e=1+3e-5*osAz();return q===5?osU(E.per*e,'s',E.per*1e-4,0):osU(1/(E.per*e),'Hz',1/E.per*1e-4,0)}
 const td=OST[o.t],n=E.per?Math.floor(15.2*td/E.per):0,N=n?Math.round(n*E.per/td*50):OSN,A=R.y0[i],B=R.y1[i];let a=1e9,b=-1e9,s=0,s2=0;for(let j=0;j<OSN;j++){if(A[j]<a)a=A[j];if(B[j]>b)b=B[j];if(j<N){const y=(A[j]+B[j])/2-c.p;s+=y;s2+=y*y}}if(a<-4.05||b>4.05)return '****';const v=q===0?b-a:q===1?Math.sqrt(s2/N):q===2?b-c.p:q===3?a-c.p:s/N;return osU(v*vd,'V',vd/25)}
/* ----- ajuste automático: dos periodos en pantalla y la señal lo más alta que quepa en su mitad ----- */
function osAuto(o,E){const on=[0,1].filter(i=>o.c[i].on);if(!on.length){o.c[0].on=1;on.push(0)}const T=E.per;on.forEach((i,k)=>{let a=1e9,b=-1e9;for(let j=0;j<800;j++){const v=E.v(i,T?j/800*T:0);a=Math.min(a,v);b=Math.max(b,v)}const c=o.c[i],al=on.length>1?3.4:6,pp=Math.max(b-a,1e-4);c.ac=0;c.inv=0;c.v=Math.max(0,OSV.findIndex(v=>pp/v<=al));if(pp/OSV[9]>al)c.v=9;const ce=on.length>1?(k?-2:2):0;c.p=Math.round((ce-(a+b)/2/OSV[c.v])*25)/25;if(i===on[0]){o.tr.s=i;o.tr.l=(a+b)/2;o.tr.e=0;o.tr.m=0}});if(T)o.t=osT(T*2.4/15.2);o.x=0;o.run=1;return o}
/* ================= la pantalla ================= */
const OSC=['#f4ec3c','#4fdcf4','#ff6f61'],osF=(p,s)=>p+' '+s+'px '+FONT;const osRe=new Map();
const osReti=(w,h)=>{let c=osRe.get(w);if(c)return c;if(osRe.size>3)osRe.clear();c=document.createElement('canvas');osRe.set(w,c);const k=w/800;c.width=w;c.height=h;const x=c.getContext('2d');x.setTransform(k,0,0,h/480,0,0);x.fillStyle='#070c1c';x.fillRect(0,0,800,480);{const g=x.createLinearGradient(0,20,0,421);g.addColorStop(0,'#0a1126');g.addColorStop(1,'#0d1730');x.fillStyle=g;x.fillRect(22,21,760,400)}
 x.strokeStyle='rgba(92,140,208,.72)';x.lineWidth=1;x.beginPath();for(let i=-7;i<=7;i++)if(i){x.moveTo(402+50*i,21);x.lineTo(402+50*i,421)}for(let j=-3;j<=3;j++)if(j){x.moveTo(22,221+50*j);x.lineTo(782,221+50*j)}x.stroke();
 // ejes punteados, marcas del marco y cruces
 x.fillStyle='rgba(232,240,250,.92)';for(let i=-38;i<=38;i++)x.fillRect(402+10*i-1,220,2,2);for(let j=-20;j<=20;j++)x.fillRect(401,221+10*j-1,2,2);for(const i of[-5,5]){x.fillRect(402+50*i-4,220.4,8,1.2);x.fillRect(402+50*i-.6,217,1.2,8)}
 x.strokeStyle='rgba(214,230,244,.95)';x.lineWidth=1.8;x.strokeRect(22,21,760,400);x.lineWidth=1;x.beginPath();for(let i=-38;i<=38;i++){const l=i%5?4:7,a=402+10*i;x.moveTo(a,21);x.lineTo(a,21+l);x.moveTo(a,421);x.lineTo(a,421-l)}for(let j=-20;j<=20;j++){const l=j%5?4:7,b=221+10*j;x.moveTo(22,b);x.lineTo(22+l,b);x.moveTo(782,b);x.lineTo(782-l,b)}x.stroke();
 // las dos barras de abajo
 const g=x.createLinearGradient(0,441,0,480);g.addColorStop(0,'#2f6a96');g.addColorStop(1,'#2a5f89');x.fillStyle=g;x.fillRect(0,441,800,39);x.fillStyle='rgba(8,16,34,.55)';x.fillRect(0,460,800,1.2);return c};
const osMenu={cur:'Cursores',c0:'CH1',c1:'CH2',tme:'Disparo',med:'Medidas',adq:'Adquisición',mat:'Matemáticas',util:'Utilidad'};
const osX=v=>402+50*v,osYy=v=>221-50*v,osTe=(x,t,a,b,c='#f2f6fb',f=17,al='left',p=600)=>{x.font=osF(p,f);x.textAlign=al;x.fillStyle=c;x.fillText(t,a,b)};
// las señales y los cursores, dentro de la cuadrícula; g: cuánto crecen los trazos y las letras
function osTraz(x,{o,R},g=1){const X=osX,Y=osYy;
 x.save();x.beginPath();x.rect(23,22,758,398);x.clip();for(const i of[1,0,2]){if(i<2?!o.c[i].on:!o.ma)continue;const A=R.y0[i],B=R.y1[i],p=new Path2D();let a=Y(A[0]),b=Y(B[0]);p.moveTo(22,(a+b)/2);for(let c=1;c<OSN;c++){const u=Y(A[c]),v=Y(B[c]),X0=22+c;let g=u,h2=v;if(v>a)h2=a;if(u<b)g=b;/* se une con la columna anterior */if(Math.abs(g-h2)<.6)p.lineTo(X0,(g+h2)/2);else{const m=(a+b)/2;if(Math.abs(m-g)<Math.abs(m-h2)){p.lineTo(X0,g);p.lineTo(X0,h2)}else{p.lineTo(X0,h2);p.lineTo(X0,g)}if(Math.abs((u+v)/2-(Math.abs(m-g)<Math.abs(m-h2)?h2:g))>.6)p.lineTo(X0+.3,(u+v)/2)}a=u;b=v}
  x.strokeStyle=OSC[i];x.globalAlpha=.22;x.lineWidth=5.2*g;x.stroke(p);x.globalAlpha=1;x.lineWidth=2.1*g;x.stroke(p)}
 const cu=o.cu,ci=cu.s;if(cu.on){const yy=cu.t===3?cu.x.map(q=>osY(o,R,q,ci)):cu.y,ct=cu.t!==1,cv=cu.t!==0,sel=j=>cu.l===2||cu.l===j,e=q=>q*(1+(g-1)*.8);x.lineWidth=1.5*g;for(const j of[0,1]){x.strokeStyle='#ffffff';x.setLineDash(sel(j)?[9,4]:[3,5]);x.beginPath();if(ct){x.moveTo(X(cu.x[j]),21);x.lineTo(X(cu.x[j]),421)}if(cv){x.moveTo(22,Y(yy[j]));x.lineTo(782,Y(yy[j]))}x.stroke();x.setLineDash([]);if(ct)osEt(x,X(cu.x[j]),21+e(j?35:15),'ab'[j],sel(j),e(1));if(cv)osEt(x,i2(X(cu.x[j]),cu.t)+(j?0:20*e(1)),cl(Y(yy[j]),21+9*e(1),421-9*e(1)),'ab'[j],sel(j),e(1));if(cu.t===3){x.fillStyle='#fff';x.beginPath();x.arc(X(cu.x[j]),Y(yy[j]),4.2*g,0,7);x.fill();x.fillStyle=OSC[ci];x.beginPath();x.arc(X(cu.x[j]),Y(yy[j]),2.6*g,0,7);x.fill()}}}
 // el punto que va dibujando la señal, a cámara lenta: o.pt, su columna
 if(R.pt!==undefined&&R.pt!==null)for(const i of[1,0]){if(!o.c[i].on)continue;const c=cl(Math.round(380+50*R.pt),0,OSN-1),y=Y((R.y0[i][c]+R.y1[i][c])/2);x.fillStyle='#fff';x.beginPath();x.arc(X(R.pt),y,7*g,0,7);x.fill();x.fillStyle=OSC[i];x.beginPath();x.arc(X(R.pt),y,4.6*g,0,7);x.fill()}
 x.restore()}
// el sitio del disparo, su nivel y los ceros de cada canal, en el marco
function osMarc(x,{o},g=1){const Y=osYy,q=Math.min(g,1.35),T=(t,a,b,c,f)=>osTe(x,t,a,b,c,f,'center',800);{const a=cl(osX(o.x),29,775);x.fillStyle='#ffd23c';x.beginPath();x.moveTo(a-7,23);x.lineTo(a+7,23);x.lineTo(a+7,34);x.lineTo(a,41);x.lineTo(a-7,34);x.fill();T('T',a,35.5,'#14203c',12.5)}
 {const c=o.c[o.tr.s],y=Y(cl(c.p+o.tr.l/OSV[c.v],-4,4));x.fillStyle=OSC[o.tr.s];x.beginPath();x.moveTo(783,y);x.lineTo(799,y-7);x.lineTo(799,y+7);x.fill()}
 for(const i of[1,0,2])if(i<2?o.c[i].on:o.ma){const y=Y(cl(i<2?o.c[i].p:o.mp,-4,4));x.fillStyle=OSC[i];x.beginPath();x.moveTo(1,y-8*q);x.lineTo(14,y-8*q);x.lineTo(21,y);x.lineTo(14,y+8*q);x.lineTo(1,y+8*q);x.fill();T(i<2?String(i+1):'M',8,y+5*q,'#0b1428',14*q)}}
const osMsg=(x,m,f=20)=>{x.font=osF(700,f);const q=x.measureText(m).width+1.8*f;x.fillStyle='rgba(12,24,52,.92)';x.fillRect(402-q/2,218-1.1*f,q,2.2*f);x.strokeStyle='#dfe9f3';x.lineWidth=1.4;x.strokeRect(402-q/2,218-1.1*f,q,2.2*f);osTe(x,m,402,218+.35*f,'#fff',f,'center',700)},osEst=(o,R)=>!o.run?'Parado':R.ok?'Disparado':o.tr.m?'Listo':'Auto';
// menú de la derecha, a la altura de sus teclas
function osMnu(x,o){const T=(t,a,b,c,f,al,p)=>osTe(x,t,a,b,c,f,al,p),M=osMe(o);x.fillStyle='#2c4f86';x.fillRect(668,22,114,20);T(osMenu[o.mn],725,37.4,'#fff',14.5,'center',700);M.forEach((q,i)=>{const y=[82,160,239,317,394][i]-33+(i?0:6),h2=i?66:58;x.fillStyle=q?'rgba(214,226,242,.95)':'rgba(120,146,184,.45)';x.fillRect(668,y,114,h2-2);if(!q)return;T(q[0],725,y+23,'#1d2c48',14.5,'center',600);x.fillStyle='#16284a';x.fillRect(674,y+31,102,24);const v=q[1]();T(v,725,y+48.6,'#fff',v.length>11?13:15.5,'center',700)})}
// s: {o, R, E, msg, off}
function osPinta(x,w,h,s){const {o,R,E}=s,k=w/800;if(s.off){x.fillStyle='#05070c';x.fillRect(0,0,w,h);return}x.drawImage(osReti(w,h),0,0);x.setTransform(k,0,0,h/480,0,0);const T=(t,a,b,c,f,al,p)=>osTe(x,t,a,b,c,f,al,p),Y=osYy,td=OST[o.t];x.textBaseline='alphabetic';x.lineJoin='round';osTraz(x,s);const cu=o.cu,ci=cu.s,inf=cu.on?osLee(o,R):null;
 // cabecera: estado, memoria y sitio del disparo
 x.fillStyle=o.run?'#38e04a':'#ff5148';x.beginPath();if(o.run){x.moveTo(28,3);x.lineTo(41,10);x.lineTo(28,17)}else x.rect(28,4,12,12);x.fill();T(osEst(o,R),52,16.5);{const a=236,b=536;x.strokeStyle='#e8f0f8';x.lineWidth=1.6;x.beginPath();x.moveTo(a+5,3);x.lineTo(a,3);x.lineTo(a,17);x.lineTo(a+5,17);x.moveTo(b-5,3);x.lineTo(b,3);x.lineTo(b,17);x.lineTo(b-5,17);x.moveTo(a,10);x.lineTo(b,10);x.moveTo(a+40,3);x.lineTo(a+40,17);x.moveTo(b-40,3);x.lineTo(b-40,17);x.stroke();x.fillStyle='#9fc4e8';const q=(a+b)/2+o.x*220/15.2;x.beginPath();x.moveTo(q-5,2);x.lineTo(q+5,2);x.lineTo(q,8);x.fill()}
 T('T: '+osU(-o.x*td,'s',td/50),552,16.5);
 osMarc(x,s);
 // pie
 T('M: '+osTx(o.t),24,437);T('('+osU(cl(1e4/(15.2*td),.5,1e8),'S/s',1,0).replace(/,\d+/,'')+')',176,437);T('Memoria: 10K',330,437);
 for(const i of[0,1]){const c=o.c[i],y=456+19*i,q=c.on?'#ffffff':'rgba(255,255,255,.42)';x.fillStyle=c.on?OSC[i]:'rgba(230,236,244,.30)';x.fillRect(3,y-14,17,16.5);T(String(i+1),11.5,y-.4,'#0b1a30',14.5,'center',800);T(osVx(c.v)+(c.ac===1?' ∼':c.ac===2?' ⏚':' ⎓'),27,y,q,16.5);T(c.p.toFixed(2).replace('.',',').replace('-','−')+' div',146,y,q,16.5);if(c.inv)T('↓',236,y,q,16.5)}
 if(R.ok&&E.per)T(osU(R.f,'Hz',R.f*1.001e-4),272,456,'#ffffff',16.5);if(o.ma){x.fillStyle=OSC[2];x.fillRect(269,461,17,16.5);T('M',277.5,474.6,'#0b1a30',14,'center',800);T(osVx(o.mv)+'  CH1'+(o.ma===2?' − ':' + ')+'CH2',292,475,'#fff',16.5)}
 {const c=o.tr.s;T('CH'+(c+1)+':CC',470,456,'#fff',16.5);x.strokeStyle='#fff';x.lineWidth=1.8;x.beginPath();if(o.tr.e){x.moveTo(549,444);x.lineTo(556,444);x.lineTo(561,456);x.lineTo(568,456)}else{x.moveTo(549,456);x.lineTo(556,456);x.lineTo(561,444);x.lineTo(568,444)}x.stroke();T(osU(o.tr.l,'V',OSV[o.c[c].v]/50),577,456,'#fff',16.5)}
 // ventanas de los cursores y de las medidas
 {let b=418;const W2=o.mn?644:758,banda=(n,f)=>{const H2=26*n+6;b-=H2;x.fillStyle='rgba(6,12,28,.80)';x.fillRect(23.5,b,W2,H2);x.fillStyle='rgba(180,206,236,.55)';x.fillRect(23.5,b,W2,1);f(b+22)};
 if(inf){const n=inf.length>4?3:inf.length,cw=W2/n;banda(Math.ceil(inf.length/n),y0=>inf.forEach(([t,v],i)=>{const u=34+cw*(i%n),y=y0+26*Math.floor(i/n);T(t,u,y,OSC[ci],19,'left',700);T(v,u+(o.mn?44:52),y,'#ffffff',21,'left',700)}))}
 if(o.me.length){const n=o.mn?3:4,cw=W2/n;banda(Math.ceil(o.me.length/n),y0=>o.me.forEach(([i,q],j)=>{const u=34+cw*(j%n),y=y0+26*Math.floor(j/n);T(OSM[q],u,y,OSC[i],18,'left',700);T(osMide(o,R,E,i,q),u+50,y,'#fff',19,'left',700)}))}}
 if(o.mn)osMnu(x,o);
 if(s.msg)osMsg(x,s.msg);
 x.setTransform(1,0,0,1,0,0)}
const i2=(v,t)=>t===3?cl(v+12,30,740):700,osEt=(x,a,b,t,s,g=1)=>{x.fillStyle=s?'#ffffff':'rgba(255,255,255,.62)';x.fillRect(a-8*g,b-9*g,16*g,18*g);x.font=osF(800,14.5*g);x.textAlign='center';x.fillStyle='#0b1428';x.fillText(t,a,b+4.6*g)};
/* ----- la pantalla ampliada, para el recuadro de lectura: la misma imagen con las cifras grandes y las lecturas fuera de la cuadrícula. g: cuánto crecen las cifras; n: filas de lecturas; todo mide siempre lo mismo ----- */
const osGA=(g,n)=>Math.round(30*g+408+36*g+(n?34*g*n+6*g:0));
function osGrande(x,w,h,s){const {o,R,E,g,n}=s,k=w/800,H=osGA(g,n),td=OST[o.t],T=(t,a,b,c,f,al,p)=>osTe(x,t,a,b,c,f,al,p),W=(t,f,p=600)=>{x.font=osF(p,f);return x.measureText(t).width};x.setTransform(k,0,0,h/H,0,0);x.fillStyle='#0a1226';x.fillRect(0,0,800,H);if(s.off)return;const y0=30*g,re=osReti(1600,960);x.drawImage(re,0,34,1600,816,0,y0,800,408);
 x.save();x.translate(0,y0-17);x.textBaseline='alphabetic';x.lineJoin='round';osTraz(x,s,g);osMarc(x,s,g);if(o.mn)osMnu(x,o);if(s.msg)osMsg(x,s.msg,24*g);x.restore();x.textBaseline='alphabetic';
 // arriba: estado, base de tiempos y frecuencia
 {const f=22*g,b=y0-7*g;x.fillStyle=o.run?'#38e04a':'#ff5148';x.beginPath();if(o.run){x.moveTo(8,b-15*g);x.lineTo(8+14*g,b-7.5*g);x.lineTo(8,b)}else x.rect(8,b-14*g,13*g,13*g);x.fill();T(osEst(o,R),8+20*g,b,'#f2f6fb',f);T(osTx(o.t)+'/div',402,b,'#f2f6fb',f,'center',700);if(R.ok&&E.per)T(osU(R.f,'Hz',R.f*1.001e-3),792,b,'#f2f6fb',f,'right')}
 // debajo: la sensibilidad de cada canal
 let y=y0+408;x.fillStyle='#2b628d';x.fillRect(0,y,800,36*g);{const f=23*g,b=y+26*g;for(const i of[0,1]){const c=o.c[i],a=i?404:8,q=c.on?'#ffffff':'rgba(255,255,255,.42)';x.fillStyle=c.on?OSC[i]:'rgba(230,236,244,.30)';x.fillRect(a,b-20*g,46*g,25*g);T('CH'+(i+1),a+23*g,b-1*g,'#0b1a30',18*g,'center',800);T(osVx(c.v)+'/div'+(c.ac===1?'  CA':c.ac===2?'  tierra':'')+(c.inv?' ↓':''),a+56*g,b,q,f)}}y+=36*g;
 // y las lecturas de los cursores: arriba, los tiempos o la primera línea; abajo, los voltajes
 if(n){x.fillStyle='#0f1b36';x.fillRect(0,y,800,H-y);const u=o.cu,L=u.on?osLee(o,R):o.me.slice(0,6).map(([i,q])=>[OSM[q]+' '+(i+1),osMide(o,R,E,i,q)]),m=L.length>4?3:2;L.slice(0,m*n).forEach(([t,v],i)=>{const a=10+(m===3?264:396)*(i%m),b=y+(27+34*Math.floor(i/m))*g,f=Math.min(23*g,41.5),p=W(t,18*g,700);T(t,a,b,u.on?OSC[u.s]:'#cfe0f4',18*g,'left',700);T(v,a+Math.max(p+6*g,u.on?33*g:0),b,'#ffffff',f,'left',700)});if(!L.length)T('Cursores apagados',10,y+27*g,'rgba(255,255,255,.55)',21*g)}
 x.setTransform(1,0,0,1,0,0)}
// lo que dicen los cursores: [[nombre, valor]…]
function osLee(o,R){const u=o.cu,td=OST[o.t],vd=u.s===2?OSV[o.mv]:OSV[o.c[u.s].v],t=u.x.map(q=>(q-o.x)*td),yy=u.t===3?u.x.map(q=>osY(o,R,q)):u.y,v=yy.map(y=>osVo(o,y)),L=[],rt=td/50,rv=vd/(u.t===3?25:50),dt=Math.abs(t[1]-t[0]);if(u.t!==1)L.push(['Ta',osU(t[0],'s',rt)],['Tb',osU(t[1],'s',rt)],['ΔT',osU(dt,'s',rt)]);if(u.t===0)L.push(['1/ΔT',dt>1e-12?osU(1/dt,'Hz',1/dt*1.001e-3):'----']);if(u.t!==0)L.push(['Va',osU(v[0],'V',rv)],['Vb',osU(v[1],'V',rv)],['ΔV',osU(Math.abs(v[1]-v[0]),'V',rv)]);return L}
/* ----- los menús: cinco casillas [rótulo, valor(), pulsar()] ----- */
const osCic=(q,k,n)=>()=>{q[k]=(q[k]+1)%n},osMe=o=>({cur:()=>{const u=o.cu;return [['Tipo',()=>['Tiempo','Voltaje','Tiem. y volt.','Seguimiento'][u.t],osCic(u,'t',4)],['Línea',()=>['a','b','a y b'][u.l],osCic(u,'l',3)],['Canal',()=>['CH1','CH2','MAT'][u.s],()=>{u.s=(u.s+1)%(o.ma?3:2)}],['Cursores',()=>u.on?'Sí':'No',()=>{u.on=u.on?0:1}],null]},
 c0:()=>osMc(o,0),c1:()=>osMc(o,1),tme:()=>[['Tipo',()=>'Flanco'],['Canal',()=>'CH'+(o.tr.s+1),osCic(o.tr,'s',2)],['Modo',()=>o.tr.m?'Normal':'Auto',osCic(o.tr,'m',2)],['Pendiente',()=>o.tr.e?'Baja ↓':'Sube ↑',osCic(o.tr,'e',2)],['Acoplo',()=>'CC']],
 med:()=>{const p=i=>()=>{const n=o.me.filter(q=>q[0]===i).map(q=>q[1]),q=[5,6,0,1,2,3,4].find(k=>!n.includes(k));if(q!==undefined&&o.me.length<8)o.me.push([i,q])};return [['Añadir',()=>'CH1',p(0)],['Añadir',()=>'CH2',p(1)],['Quitar',()=>o.me.length?OSM[o.me[o.me.length-1][1]]+' CH'+(o.me[o.me.length-1][0]+1):'----',()=>{o.me.pop()}],['Quitar',()=>'Todas',()=>{o.me=[]}],null]},
 adq:()=>[['Modo',()=>o.aq?'Promedio':'Muestra',osCic(o,'aq',2)],['Memoria',()=>'10K'],null,null,null],mat:()=>[['Operación',()=>['Ninguna','CH1 + CH2','CH1 − CH2'][o.ma],osCic(o,'ma',3)],['Escala',()=>osVx(o.mv),()=>{o.mv=(o.mv+9)%10}],['Cero',()=>o.mp.toFixed(1).replace('.',',').replace('-','−')+' div',()=>{o.mp=o.mp<=-3?3:o.mp-1}],null,null],
 util:()=>[['Idioma',()=>'Español'],['Sonido',()=>'Sí'],null,null,null]})[o.mn](),osMc=(o,i)=>{const c=o.c[i];return [['Acoplo',()=>['CC','CA','Tierra'][c.ac],osCic(c,'ac',3)],['Invertir',()=>c.inv?'Sí':'No',osCic(c,'inv',2)],['Sonda',()=>'×1'],null,null]};
/* ----- lo que se toca: ruedas y teclas. H: {o(): el estado, E(): las señales, al(qué, dato): avisa para el sonido, cam(): ha cambiado algo} ----- */
function osMandos(O,H){const D=15*DEG,o=()=>H.o(),r2=(v,p)=>Math.round(v/p)*p,gi=(k,n)=>O.gira(k,(O.ka[k]||0)+n*D),J={msg:null};let tm=0;
 // el interruptor. Con el aparato apagado (O.off), las ruedas giran y las teclas se hunden, pero no hacen nada
 J.on=v=>{O.off=!v;J.msg=null;if(v)H.al('rele');H.cam()};
 J.men=(t,ms=1400)=>{J.msg=t;clearTimeout(tm);tm=setTimeout(()=>{J.msg=null;H.cam()},ms);H.cam()};
 // n: muescas; positivas, a la derecha. Las escalas bajan al girar a la derecha: menos voltios o menos tiempo por cuadro
 J.rueda=(k,n)=>{const q=o();if(!n)return;if(O.off){gi(k,n);return}const g=Math.abs(n)>3?Math.sign(n)*Math.pow(Math.abs(n),1.35):n;let si=true;if(k==='v0'||k==='v1'){const c=q.c[+k[1]],v=cl(c.v-Math.sign(n)*Math.round(Math.abs(n)),0,9);si=v!==c.v;if(si){H.al((c.v>4)!==(v>4)?'rele':'muesca',k);J.nivel(+k[1],()=>{c.v=v})}}
  else if(k==='hs'){const v=cl(q.t-Math.round(n),H.t0??0,H.t1??OST.length-1);si=v!==q.t;if(si){q.t=v;H.al('muesca',k)}}
  else if(k==='hp'){q.x=r2(cl(q.x+g*.04,-7.6,7.6),.02);H.al('muesca',k)}else if(k==='y0'||k==='y1'){const i=+k[1];J.nivel(i,()=>{q.c[i].p=r2(cl(q.c[i].p+g*.04,-4,4),.04)});H.al('muesca',k)}
  else if(k==='tl'){const c=q.c[q.tr.s],v=OSV[c.v];q.tr.l=r2(cl(q.tr.l+g*.04*v,(-5-c.p)*v,(5-c.p)*v),v/50);H.al('muesca',k)}
  else if(k==='m'){const u=q.cu;if(!u.on)si=false;else{const w=u.t===1?u.y:u.x,L=u.l===2?[0,1]:[u.l],m=u.t===1?4:7.6;for(const j of L)w[j]=r2(cl(w[j]+(u.t===1?1:1)*g*.02,-m,m),.02);H.al('muesca',k)}}
  if(si)gi(k,n);H.cam()};
 // al cambiar la escala o el cero del canal del disparo, el nivel se queda en los mismos voltios, dentro de la pantalla
 J.nivel=(i,f)=>{f();const q=o();if(q.tr.s===i){const c=q.c[i],v=OSV[c.v];q.tr.l=cl(q.tr.l,(-5-c.p)*v,(5-c.p)*v)}};
 J.pulsa=k=>{if(O.off)return;const q=o();if(k==='run')q.run=q.run?0:1;else if(k==='auto'){osAuto(q,H.E());H.al('rele',k);J.men('Ajuste automático',900)}else if(k==='c0'||k==='c1'){const c=q.c[+k[1]];if(q.mn===k){if(q.c[1-k[1]].on||q.ma){c.on=c.on?0:1;if(!c.on)q.mn=null}else q.mn=null}else{c.on=1;q.mn=k}}
  else if(k==='cur'){if(q.mn==='cur'){q.mn=null}else{if(!q.cu.on)q.cu.on=1;q.mn='cur'}}else if(k==='for')J.men(q.run?'Disparo forzado':'Parado',700);else if(k==='cop')J.men('No hay memoria USB');else if(k==='hor'){q.x=0}else{if(k==='mat'&&!q.ma)q.ma=2;q.mn=q.mn===k?null:k}H.cam()};
 J.menu=i=>{const q=o();if(O.off||!q.mn)return;const M=osMe(q)[i];if(M&&M[2]){const a=q.mn;M[2]();if(a==='c0'||a==='c1')H.al('rele',a)}H.cam()};
 // pulsar una rueda: pone a cero lo que mueve
 J.cero=k=>{if(O.off)return;const q=o();H.al('tecla',k);if(k==='hp')q.x=0;else if(k==='y0'||k==='y1')J.nivel(+k[1],()=>{q.c[+k[1]].p=0});else if(k==='tl'){let a=1e9,b=-1e9;const E=H.E();for(let j=0;j<400;j++){const v=E.v(q.tr.s,E.per?j/400*E.per:0);a=Math.min(a,v);b=Math.max(b,v)}q.tr.l=(a+b)/2}else if(k==='m')q.mn=null;H.cam()};
 return J}

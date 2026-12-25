//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Los valores del montaje (bobina, condensador y amplitud del generador) salen del código; durante la sesión se conserva lo que ha puesto el alumno
let LAB={c:COD.c||''};const SESV=1;
const OVD=[.05,.1,.2,.5],OTD=[10,20,50,100]; // lo que vale un cuadro: en vertical (V) y en horizontal (µs)
// r: los 28 interruptores de la caja (1, abajo: suma su resistencia); vd, td: escalas; po: posición vertical (V); ph: posición horizontal (cuadros hacia la izquierda)
const lisR=v=>{const o=Array(28).fill(0),d=String(v).padStart(4,'0');for(let i=0;i<4;i++)for(const k of CIF[+d[i]])o[CAJ.idx(k-1,i+3)]=1;return o};
// Lo que en la práctica no hace falta tocar, pero también responde. Osciloscopio: oe, encendido; ru, midiendo (si no, parado en la imagen de rp, su resistencia, y sp, si llegaba señal); c1 y c2, canales a la vista; y2 y v2, posición y escala del canal 2; nt, nivel de disparo, partido por la tensión del generador. Generador: ge, encendido; g1 y g2, salidas; fr, frecuencia (Hz); dg, la cifra elegida con las flechas
const initState=()=>({r:lisR(200),vd:2,td:1,po:0,ph:0,oe:1,ru:1,rp:0,sp:1,c1:1,c2:0,y2:0,v2:6,nt:.5,ge:1,g1:1,g2:1,fr:100,dg:9});let S=initState();
const D={gm:0,nk:0,tn:0,tt:0,ti:.28,sg:1,u:0};
const valR=()=>S.r.reduce((s,v,i)=>s+(v?(CAJ.J[i][0]+1)*DEC[CAJ.J[i][1]]:0),0),cifR=c=>[0,1,2,3].reduce((s,f)=>s+(S.r[CAJ.idx(f,c)]?f+1:0),0),valB=()=>[3,4,5,6].reduce((s,c)=>s+cifR(c)*DEC[c],0), // toda la caja; una década; las cuatro décadas de la derecha
 sale=()=>S.ge&&S.g1,hay=()=>S.ru?sale():S.sp,rOsc=()=>S.ru?valR():S.rp; // si el generador da señal; si la hay en la pantalla, y con qué resistencia
/* ================= física: la misma que la simulación con código ================= */
// Tensión del condensador, partida por la del generador, t segundos después de que esta suba de 0 a V0
const CIR=(()=>{const {L,C,RL,Rg,V0:Vg}=HP,w0=1/Math.sqrt(L*C),RE=1e6; // RE: resistencia de entrada del osciloscopio, que solo cuenta con resistencias muy grandes
 const g1=(t,RT)=>{const a=RT/(2*L);if(a<w0*.9999){const wd=Math.sqrt(w0*w0-a*a);return 1-Math.exp(-a*t)*(Math.cos(wd*t)+a/wd*Math.sin(wd*t))}if(a<=w0*1.0001)return 1-(1+a*t)*Math.exp(-a*t);const s=Math.sqrt(a*a-w0*w0),r1=-a+s,r2=-a-s;return 1+(r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r1-r2)};
 let k=null,q=null;const O={L,C,RL,Rg,Vg,w0,T0:2*Math.PI/w0,
 // R: resistencia de la caja; th: medio periodo del generador (s). g(t): tensión del condensador (en unidades de Vg); tc: instante en que cruza el nivel de disparo; tf: cuándo se ha apagado la respuesta
 q(R){const th=.5/S.fr;if(k===R+'|'+th)return q;k=R+'|'+th;const RT=R+RL+Rg;q={R,RT,ex:1};
  if(R<=11110)q.g=t=>t<0?0:g1(t,RT);else{const f=RE/(RE+RT),tau=RT*f*C,h=Math.exp(-th/tau),vi=f*h/(1+h),vm=f-vi;q.ex=vm-vi;q.vi=vi;q.g=t=>t<0?vi+(vm-vi)*Math.exp(-(t+th)/tau):vm+(vi-vm)*Math.exp(-t/tau)} // con la caja a tope, el condensador no llega a cargarse en medio periodo
  const a=RT/(2*L),ix=a<w0?Math.PI/Math.sqrt(w0*w0-a*a):th;q.cr=nt=>{const lv=R<=11110?nt:q.g(0)+(q.g(th)-q.g(0))*nt;let t0=0,t1=ix;for(let i=0;i<60;i++){const m=(t0+t1)/2;if(q.g(m)<lv)t0=m;else t1=m}return t1};q.nt=S.nt;q.tc=q.cr(S.nt);
  const p=a<w0?a:Math.max(1/(RT*C)*.9,a-Math.sqrt(Math.max(0,a*a-w0*w0)));q.tf=Math.min(th,Math.log(50)/p);return q},
 // corriente, en unidades de la mayor que tendría el circuito sin rozamiento
 i(R,t){const g=O.q(R).g,h=O.T0/600;return t<=0?0:(g(t+h)-g(Math.max(0,t-h)))/(t>h?2*h:t+h)/w0}};return O})();
/* ----- lo que se ve en la pantalla del osciloscopio (en puntos: 800 × 480) ----- */
// ruido de cada medida: 2 mV
const RUI=(()=>{const a=new Float32Array(8192);for(let i=0;i<8192;i++){let u=0;for(let j=0;j<6;j++)u+=Math.random();a[i]=(u-3)*1.4142*.002}return a})();
const f1=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−'),fV=v=>Math.abs(v)<.9995?Math.round(v*1000)+'mV':f1(v,2)+'V',fT=v=>v<999.95?f1(v)+'µs':f1(v/1000,2)+'ms';
const yOsc=v=>OP.cy+3*OP.u-(v+S.po)/OVD[S.vd]*OP.u,xDis=()=>OP.cx-(6+S.ph)*OP.u; // altura de una tensión; sitio del disparo
function trazoOsc(x){if(!S.oe){x.fillStyle='#05070d';x.fillRect(0,0,800,480);return}const {x0,y0,u,w,h,cx,cy}=OP,TD=OTD[S.td]*1e-6,q=CIR.q(rOsc()),xT=xDis(),se=hay(),B=y0+h,T=(t,a,b,p=14,c='#eef3f8',al='left',g=600)=>{x.font=g+' '+p+'px '+FONT;x.fillStyle=c;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(t,a,b)};
 if(q.nt!==S.nt){q.nt=S.nt;q.tc=q.cr(S.nt)}
 // la señal: una medida por punto, con la resolución del aparato (25 niveles por cuadro); el canal 2, sin nada conectado, solo da una raya
 if(S.c2){x.save();x.beginPath();x.rect(x0+1,y0+1,w-2,h-2);x.clip();x.lineJoin='round';x.beginPath();const y2=cy-S.y2*u,n2=D.nk*577;for(let i=0;i<=w;i++)x[i?'lineTo':'moveTo'](x0+i,y2+Math.round(RUI[(n2+i*5)&8191]/.002*.42)*2);x.strokeStyle='#45a2ec';x.lineWidth=2.6;x.stroke();x.restore()}
 if(S.c1){x.save();x.beginPath();x.rect(x0+1,y0+1,w-2,h-2);x.clip();x.lineJoin='round';x.lineCap='round';x.beginPath();const n0=D.nk*811;for(let i=0;i<=w;i++){const t=(x0+i-xT)/u*TD+q.tc,v=(se?q.g(t)*CIR.Vg:0)+RUI[(n0+i*7)&8191],y=cl(Math.round(yOsc(v)/2)*2,-60,540);x[i?'lineTo':'moveTo'](x0+i,y)}
 x.strokeStyle='#ece23c';x.lineWidth=3.1;x.stroke();x.strokeStyle='#fdf9b4';x.lineWidth=1.1;x.stroke();x.restore()}
 // arriba: estado, memoria con la ventana que se ve, y retraso respecto al centro
 if(!S.ru){x.fillStyle='#05070d';x.fillRect(28,2,18,18);x.fillStyle='#e8402c';x.fillRect(30,5,12,12)}T(S.ru?se?'Disp.':'Auto':'Paro',60,16);x.strokeStyle='#eef3f8';x.lineWidth=1.8;const bx=393,k=15,y=11;x.beginPath();x.moveTo(bx-10*k,y);x.lineTo(bx+10*k,y);for(const e of[-10,10,-7.6,7.6]){x.moveTo(bx+e*k,y-5);x.lineTo(bx+e*k,y+5)}for(const [e,s] of[[-10,1],[10,-1],[-7.6,1],[7.6,-1]]){x.moveTo(bx+e*k,y-5);x.lineTo(bx+e*k+s*4,y-5);x.moveTo(bx+e*k,y+5);x.lineTo(bx+e*k+s*4,y+5)}x.stroke();{const a=bx+Math.max(-9.7,-(6+S.ph))*k;x.fillStyle='#f0b030';x.beginPath();x.moveTo(a-4,y-9);x.lineTo(a+4,y-9);x.lineTo(a,y-2);x.fill()}
 T('T:'+fT((6+S.ph)*OTD[S.td]),560,16);
 // marca del disparo (T), nivel de 0 V (1) y nivel de disparo
 {const a=Math.max(x0+8,xT);x.fillStyle='#f0b030';x.beginPath();x.moveTo(a-7,y0+2);x.lineTo(a+7,y0+2);x.lineTo(a+7,y0+13);x.lineTo(a,y0+19);x.lineTo(a-7,y0+13);x.closePath();x.fill();T('T',a,y0+13,11,'#16181c','center',800)}
 if(S.c2){const y=cl(cy-S.y2*u,y0+7,B-7);x.fillStyle='#45a2ec';x.beginPath();x.moveTo(2,y-7);x.lineTo(12,y-7);x.lineTo(19,y);x.lineTo(12,y+7);x.lineTo(2,y+7);x.closePath();x.fill();T('2',7.5,y+4.6,13,'#16181c','center',800)}
 if(S.c1){const y=cl(yOsc(0),y0+7,B-7);x.fillStyle='#ece23c';x.beginPath();x.moveTo(2,y-7);x.lineTo(12,y-7);x.lineTo(19,y);x.lineTo(12,y+7);x.lineTo(2,y+7);x.closePath();x.fill();T('1',7.5,y+4.6,13,'#16181c','center',800)}
 {const y=cl(yOsc(S.nt*CIR.Vg),y0+6,B-6);x.fillStyle='#ece23c';x.beginPath();x.moveTo(781,y);x.lineTo(795,y-6.5);x.lineTo(795,y+6.5);x.closePath();x.fill()}
 // abajo: base de tiempos, muestreo y memoria; en la banda azul, los dos canales y el disparo
 const mu=500/OTD[S.td];T('M: '+OTD[S.td]+'µs',20,437);T('('+mu+'MS/s)',150,437);T('Prof.:10K',272,437);
 const can=(n,y,a,b)=>{x.fillStyle='#f4f7fa';x.fillRect(5,y-12,13,14);T(String(n),11.5,y,13,'#24508f','center',800);T(a,24,y);x.strokeStyle='#eef3f8';x.lineWidth=1.4;x.beginPath();x.moveTo(82,y-7);x.lineTo(94,y-7);for(const q of[82,86.8,91.6]){x.moveTo(q,y-3);x.lineTo(q+2.4,y-3)}x.stroke();T(b,112,y)};
 can(1,456,fV(OVD[S.vd]),f1(-3+S.po/OVD[S.vd],2)+'div');T(se?f1(S.fr,3)+'Hz':'<2Hz',212,456);T('CH1:CC',410,456);x.strokeStyle='#eef3f8';x.lineWidth=1.8;x.beginPath();x.moveTo(474,455);x.lineTo(481,455);x.lineTo(481,445);x.lineTo(488,445);x.stroke();T(fV(Math.round(CIR.Vg*S.nt*100)/100),496,456);can(2,474,V2D[S.v2],f1(S.y2,2)+'div')}
const V2D=['5mV','10mV','20mV','50mV','100mV','200mV','500mV','1,00V','2,00V','5,00V'];
const clave=()=>S.oe?[rOsc(),S.vd,S.td,S.po.toFixed(3),S.ph.toFixed(2),D.nk,S.ru,hay()?1:0,S.c1,S.c2,S.y2,S.v2,S.nt,S.fr].join('|'):'no';
// vuelve a dibujar la pantalla del aparato y su ampliación
function pantalla(){if(OSC.D.set(clave())){pinta();return true}return false}
// cada cuánto se renueva el ruido en la pantalla del aparato: si se mira de tan cerca que llena la imagen, menos veces, porque cuesta más
const cada=()=>{const h=.086/(2*Math.tan(CAM.fov*DEG/2)*Math.max(.05,CAM.position.distanceTo(OSC.pan().c)))*box.clientHeight*R3.getPixelRatio(),a=h*h*1.79;return a<9e4?.28:a<3e5?.8:1.7};
/* ================= mover cosas ================= */
// lo que enseñan los dos aparatos según su estado: la pantalla del generador, con sus luces, y la tecla «Marcha/Paro»
const frG=()=>{const [a,b]=S.fr.toFixed(2).split('.'),d=a.padStart(8,'0');return d.slice(0,2)+"'"+d.slice(2,5)+"'"+d.slice(5)+','+b};
function aparatos(){GEN.D.set(S.ge?frG()+'|'+CIR.Vg.toFixed(3).padStart(6,'0').replace('.',',')+'|'+(CIR.Vg/2).toFixed(2).replace('.',',')+'|'+S.g1+'|'+S.g2+'|'+S.dg:'no');GEN.luces(S.ge,S.ge&&S.g1,S.ge&&S.g2);const i=S.oe?S.ru?1:0:-1;if(D.lr!==i){D.lr=i;ORUN(i)}}
const sig=()=>{aparatos();pantalla();mcSync();invalidate()};
/* ----- las teclas y los mandos que en la práctica no hacen falta: hacen lo mismo que en el aparato de verdad; los menús, no ----- */
OSC.vivo=(n,x)=>{if(n==='on'){if(x)S.oe=S.oe?0:1}else if(!S.oe)return;
 else if(n==='y2')S.y2=cl(Math.round(x/3.6*4)/100,-4,4);else if(n==='v2')S.v2=cl(6+Math.round(x/30),0,9);else if(n==='d')S.nt=cl(Math.round(50+x*.15)/100,.05,.95);
 else if(!x)return;else if(n==='marcha'){if(S.ru){S.rp=valR();S.sp=sale();S.ru=0}else S.ru=1}
 else if(n==='auto'){const o=initState();for(const k of['vd','td','po','ph','ru','c1'])S[k]=o[k];OSC.V.pon(S.vd);OSC.T.pon(S.td);OSC.Y.pon(S.po);OSC.X.pon(S.ph)}
 else if(n==='ch1'||n==='ch2')S['c'+n[2]]=S['c'+n[2]]?0:1;else return;sig()};
// el mando grande cambia la cifra elegida con las flechas, de 10 a 200 Hz: más deprisa, a la señal no le daría tiempo a apagarse entre un salto y el siguiente
const CGE=[0,1,3,4,5,7,8,9,11,12],PGE={0:1e7,1:1e6,3:1e5,4:1e4,5:1e3,7:100,8:10,9:1,11:.1,12:.01};
GEN.vivo=(n,x)=>{if(n==='on'){if(x)S.ge=S.ge?0:1}else if(!S.ge)return;
 else if(n==='man'){const k=Math.round(x/15),d=k-D.gm;D.gm=k;if(!d)return;const f=cl(Math.round((S.fr+d*PGE[S.dg])*100)/100,10,200);if(f===S.fr)return;S.fr=f}
 else if(!x)return;else if(n==='izq'||n==='der')S.dg=CGE[cl(CGE.indexOf(S.dg)+(n==='der'?1:-1),0,9)];else if(n==='ch1'||n==='ch2')S['g'+n[2]]=S['g'+n[2]]?0:1;else return;sig()};
// cada década se cambia con los interruptores que hacen falta para su cifra
function setB(v){v=cl(Math.round(v),0,9999);if(v===valB())return;const n=lisR(v);for(let i=0;i<28;i++)if(CAJ.J[i][1]>2)S.r[i]=n[i];CAJ.pon(S.r);sig()}
function pasa(i){S.r[i]=S.r[i]?0:1;CAJ.pon(S.r);sig()}
const ent=(v,n)=>cl(Math.round(v),0,n);
function setVd(v){v=ent(v,3);if(v===S.vd)return;S.vd=v;OSC.V.pon(v);sig()}
function setTd(v){v=ent(v,3);if(v===S.td)return;S.td=v;OSC.T.pon(v);sig()}
function setPo(v){v=cl(Math.round(v*100)/100,-1.6,.4);if(v===S.po)return;S.po=v;OSC.Y.pon(v);sig()}
function setPh(v){v=cl(Math.round(v*10)/10,0,8);if(v===S.ph)return;S.ph=v;OSC.X.pon(v);sig()}
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro, altura]; so: hacia dónde queda la sonda (grados: 0, a la derecha; 90, hacia delante). S: portátil; P: móvil tumbado, con la esquina de abajo a la izquierda libre para la pantalla ampliada; T: móvil en vertical, en dos filas: detrás, el generador y el osciloscopio; delante, la caja y la placa, separadas
const LAY={S:{gen:[-.222,-.165,.07],osc:[.108,-.120,-.05],caj:[-.195,.075,.05],pro:[.002,.028,0],emp:[-.104,-.030,.10],so:56},
 P:{gen:[-.222,-.165,.07],osc:[.108,-.120,-.05],caj:[-.088,.076,.03],pro:[.080,.034,0],emp:[-.176,-.050,.95],so:65},
 T:{gen:[-.196,-.195,.06],osc:[.106,-.150,-.04],caj:[-.186,.112,.05],pro:[.020,.072,0],emp:[-.088,.004,.10],so:62}};
let LK='';const cual=()=>TALL?'T':PM()?'P':'S';addEventListener('resize',()=>setTimeout(()=>{if(LK&&LK!==cual()){touched=false;relayout();camReset()}},60));
const sal=(O,e)=>({p:e.p.clone().applyMatrix4(O.W),d:e.d.clone().transformDirection(O.W)});
const CAB={co:()=>[sal(GEN,EX.ge),sal(EMP,EX.em.g)],ro:()=>[sal(EMP,EX.em.a),sal(CAJ,EX.pn)],ne:()=>[sal(EMP,EX.em.b),sal(PRO,EX.cb)],rj:()=>[sal(CAJ,EX.pr),sal(PRO,EX.cr)],ma:()=>[sal(SDA,SDA.e.g),sal(PRO,EX.cm)],so:()=>[sal(SDA,SDA.e),sal(OSC,EX.so)]};
// por dónde pasa cada cable, a partir de sus dos extremos (a, z): [x, z], apoyado en la mesa; [x, altura, z], en el aire
const VIA={S:{co:(a,z)=>[[a.x+.004,a.z+.030],[(a.x+z.x)/2-.010,-.075],[z.x-.008,z.z-.020]],
  ro:(a,z)=>[[a.x-.003,.0024,a.z+.024],[a.x-.015,.013,a.z+.038],[a.x-.040,.050,a.z+.026],[z.x+.040,.095,z.z-.008],[z.x+.006,.105,z.z-.001]],
  ne:(a,z)=>[[a.x+.002,a.z+.020],[z.x-.054,.0100,z.z-.006],[z.x-.044,.0135,z.z-.002],[z.x-.024,.0140,z.z]],
  rj:(a,z)=>[[a.x+.010,.104,a.z-.003],[a.x+.055,.088,a.z-.020],[(a.x+z.x)/2,.020,-.040],[z.x-.060,-.050],[z.x-.030,.012,z.z-.028]],
  so:(a,z)=>[[a.x+.018,a.z+.026],[a.x+.044,a.z+.021],[a.x+.058,a.z-.022],[a.x+.044,a.z-.095],[z.x+.036,-.030],[z.x+.003,z.z+.022]]},
 P:{co:(a,z)=>[[a.x+.002,a.z+.020],[z.x-.014,z.z-.012]],
  ro:(a,z)=>[[a.x+.014,.008,a.z+.012],[a.x+.030,.056,a.z+.024],[z.x-.024,.098,z.z-.010],[z.x-.002,.104,z.z-.002]],
  ne:(a,z)=>[[a.x+.020,a.z+.008],[-.090,-.014],[-.045,-.016],[-.006,.008],[z.x-.052,.0100,z.z-.008],[z.x-.043,.0135,z.z-.002],[z.x-.024,.0140,z.z]],
  rj:(a,z)=>[[a.x+.010,.104,a.z-.003],[a.x+.050,.088,a.z-.020],[(a.x+z.x)/2,.024,-.030],[z.x-.060,-.034],[z.x-.030,.012,z.z-.026]],
  so:(a,z)=>[[a.x+.012,a.z+.025],[a.x+.034,a.z+.022],[a.x+.044,a.z-.014],[a.x+.028,a.z-.110],[a.x+.006,a.z-.185],[z.x+.050,-.028],[z.x+.004,z.z+.024]]},
 T:{co:(a,z)=>[[a.x+.004,a.z+.030],[(a.x+z.x)/2-.006,-.070],[z.x-.008,z.z-.022]],
  ro:(a,z)=>[[a.x-.003,.0024,a.z+.024],[a.x-.015,.013,a.z+.038],[a.x-.036,.050,a.z+.034],[z.x+.036,.095,z.z-.008],[z.x+.006,.105,z.z-.001]],
  ne:(a,z)=>[[a.x+.002,a.z+.020],[z.x-.054,.0100,z.z-.006],[z.x-.044,.0135,z.z-.002],[z.x-.024,.0140,z.z]],
  rj:(a,z)=>[[a.x+.010,.104,a.z-.003],[a.x+.050,.088,a.z-.022],[(a.x+z.x)/2,.022,.000],[z.x-.060,-.012],[z.x-.030,.012,z.z-.028]],
  so:(a,z)=>[[a.x+.016,a.z+.028],[a.x+.042,a.z+.025],[a.x+.058,a.z-.018],[a.x+.050,a.z-.100],[z.x+.040,-.030],[z.x+.003,z.z+.022]]}};
function layout(){LK=cual();const L=LAY[LK];SDA.g.rotation.y=-L.so*DEG;for(const [k,o] of[['osc',OSC],['gen',GEN],['caj',CAJ],['pro',PRO],['emp',EMP]])o.sit(...L[k]);
 for(const k in CAB){const e=CAB[k](),f=VIA[LK][k];HZ.set(k,...e,f?f(e[0].p,e[1].p):[])}
 {const m=OSC.red(),g=GEN.red();HZ.set('re',...redA(m,m.p.x-.024,[[m.p.x-.015,m.p.z-.007],[m.p.x-.025,m.p.z-.045]]));HZ.set('rg',...redA(g,g.p.x+.01,[]))}
 {const p=hacia(PRO.W,-.014,0,.0560);RTC.position.set(p.x,.0003,p.z);RTC.rotation.y=PRO.g.rotation.y;RTC.updateMatrixWorld(true)}COR.pon()}
/* ================= vistas ================= */
const VW={S:[-.05,.52],T:[-.02,.60],P:[-.05,.50]};
function applyState(){CAJ.pon(S.r,true);OSC.T.pon(S.td);OSC.V.pon(S.vd);OSC.Y.pon(S.po);OSC.X.pon(S.ph);aparatos();pantalla();invalidate()}
/* ----- a cámara muy lenta: lo que ocurre en cada salto del generador, de subida y de bajada. La señal de la pantalla es la de subida: el punto blanco la recorre a la vez ----- */
function lenta(dt){const R=valR(),q=CIR.q(R),ve=Math.max(20e-6,q.tf/20);D.u+=dt*ve;const fin=q.tf+1.0*ve;if(D.u>fin){D.u=0;D.sg=-D.sg}const t=Math.min(D.u,q.tf*1.2),g=q.ex===1?q.g(t):(q.g(t)-q.vi)/q.ex,si=sale()?1:0,v=si*(D.sg>0?g:1-g),i=si*D.sg*CIR.i(R,t)/(q.ex||1),I=cl(i,-1,1);
 AUG.visible=true;COR.set('co',I);COR.set('ro',I);COR.set('rj',I);COR.set('ne',-I);COR.anda(true,dt);
 const n=Math.min(6,Math.abs(v)*3.4),e=v<0?-1:1;QP.q.scale.z=QN.q.scale.z=e;QP.n(n);QN.n(n);MLB.opacity=.9*Math.min(1,Math.sqrt(Math.abs(I))*1.1);if(D.si!==(I<0)){D.si=I<0;for(const l of LFB)l.sen(I<0?-1:1)}
 // el punto de la pantalla
 const X=xDis()+(D.u-q.tc)/(OTD[S.td]*1e-6)*OP.u,Y=yOsc(q.g(D.u)*CIR.Vg),a=si&&S.oe&&S.ru&&S.c1&&D.sg>0?Math.min(1,(fin-D.u)/(.4*ve),D.u/(.15*ve)+.2):0;D.pt=a>.02&&X>OP.x0+3&&X<OP.x0+OP.w-3&&Y>OP.y0+3&&Y<OP.y0+OP.h-3?[X,Y,a]:null;PTO.pon(D.pt);pinta()}
function paso(dt){let mv=CAJ.anda(dt);D.tn+=dt;if(D.tn>.28){D.tt+=D.tn;D.tn=0;if(S.oe&&S.ru)D.nk=(D.nk+1)%97;pinta();if(D.tt>=D.ti){D.tt=0;D.ti=cada();if(pantalla())refresca()}}
 if(AUGON){lenta(dt);mv=true}else if(AUG.visible){AUG.visible=false;COR.anda(false,0);D.pt=null;PTO.pon(null);pinta();mv=true}return mv?true:2}
function augSync(on){if(on){D.u=0;D.sg=1}invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if(x.c!==LAB.c||!Array.isArray(s.r)||s.r.length!==28)return;S=Object.assign(initState(),{r:s.r.map(v=>v?1:0),vd:Math.round(f('vd',0,3,2)),td:Math.round(f('td',0,3,1)),po:f('po',-1.6,.4,0),ph:f('ph',0,8,0)})}
/* ================= piezas que se manejan ================= */
const KEYS={osc:{dbl:()=>OSC.vista()},gen:{dbl:()=>{const v=GEN.vista();v[3]=.62;return v}},pro:{dbl:()=>PRO.vista()},caj:{des:1,tap(h){const i=CAJ.cual(h.point);if(i>=0)pasa(i)},dbl:()=>CAJ.vista()}};
tag(OSC.B,'osc');tag(EX.Bo,'osc');tag(GEN.B,'gen');tag(EX.Bg,'gen');tag(CAJ.B,'caj');tag(CAJ.S,'caj');tag(PRO.B,'pro');tag(EX.Bp,'pro');tag(SDA.B,'pro');
mandoKF('oT',OSC.T,{get:()=>S.td,set:setTd,p:1,esc:1},KEYS.osc.dbl);mandoKF('oV',OSC.V,{get:()=>S.vd,set:setVd,p:1,esc:1},KEYS.osc.dbl);mandoKF('oY',OSC.Y,{get:()=>S.po,set:setPo,p:.05},KEYS.osc.dbl);mandoKF('oX',OSC.X,{get:()=>S.ph,set:setPh,p:.1},KEYS.osc.dbl);
const HLG={td:[OSC.T.B],vd:[OSC.V.B],po:[OSC.Y.B],ph:[OSC.X.B],r:[CAJ.S]};
/* ================= lectura: la pantalla del osciloscopio, ampliada ================= */
// Se dibuja aparte, con la misma señal, a la resolución con la que se ve: también nítida al acercarla
const RZ=document.createElement('div'),CVO=document.createElement('canvas'),FGO=document.createElement('figure'),FO_=document.createElement('canvas'),PZ={z:1,x:0,y:0,gra:false};let kF='',kD='';RZ.className='vp';RZ.setAttribute('role','img');RZ.setAttribute('aria-label','La pantalla del osciloscopio, vista de frente');RZ.title='Rueda o dos dedos para acercar; doble clic para verla en grande';RZ.append(CVO);FGO.append(RZ);{const c=document.createElement('figcaption');c.hidden=true;c.style.display='none';c.textContent='CH1';FGO.append(c)} // sin rótulo a la vista: solo dice a la ayuda qué recuadro es

const PIN=mkPin('pinO','','La pantalla del osciloscopio',{cls:'lect fix',draw(){pinta()}});PIN.el.append(FGO);
function pinta(){const w=RZ.clientWidth,h=RZ.clientHeight;if(!w||!h||!OSC.D.s)return;const d=Math.min(devicePixelRatio||1,COARSE?2.5:2),W=Math.round(w*d),H=Math.round(h*d),Z=PZ,k=[W,H,Z.z,Z.x,Z.y,clave()].join(),p=D.pt,k2=p?p.map(v=>v.toFixed(2)).join():'';if(k===kF&&k2===kD)return;const kx=W/800*Z.z,ky=H/480*Z.z,ax=W/2-(.5+Z.x)*800*kx,ay=H/2-(.5+Z.y)*480*ky;
 if(k!==kF){if(FO_.width!==W||FO_.height!==H){FO_.width=CVO.width=W;FO_.height=CVO.height=H}const x=FO_.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle='#05070d';x.fillRect(0,0,W,H);x.setTransform(kx,0,0,ky,ax,ay);fonOD(x);trazoOsc(x)}kF=k;kD=k2;
 const x=CVO.getContext('2d');x.setTransform(1,0,0,1,0,0);x.drawImage(FO_,0,0);if(p){x.globalAlpha=p[2];x.fillStyle='#ffffff';x.strokeStyle='#d9541e';x.lineWidth=1.6*d;x.beginPath();x.arc(ax+p[0]*kx,ay+p[1]*ky,4.4*d,0,7);x.fill();x.stroke();x.globalAlpha=1}}
// en grande ocupa todo el hueco que dejan los botones y el panel de mandos, que siguen a mano
function amplia(on=!PZ.gra){PZ.gra=on;FGO.classList.toggle('gra',on);if(!on){FGO.style.cssText='';RZ.style.width=RZ.style.height='';PZ.z=1;PZ.x=PZ.y=0}
 else{const b=box.getBoundingClientRect(),m=mcBox.getBoundingClientRect(),pm=PM(),q=pm?7:10,L=b.left+q,R=b.right-q,T=b.top+(pm?46:54),B=b.bottom-q,A=pm?[[L,T,R,B]]:[[L,T,m.left-q,B],m.top>b.top+60?[L,T,R,m.top-q]:[L,m.bottom+q,R,B]],e=RZ.offsetWidth-RZ.clientWidth+6;let g=null;for(const [x0,y0,x1,y1] of A){const w=Math.min(x1-x0-e,(y1-y0-e)*1.793);if(!g||w>g[0]+1)g=[w,x0,y1]}
  FGO.style.cssText='position:fixed;z-index:6;left:'+Math.round(g[1])+'px;top:'+Math.round(g[2]-g[0]/1.793-e)+'px';RZ.style.width=Math.round(g[0])+'px';RZ.style.height=Math.round(g[0]/1.793)+'px'}
 cursor();pinta();mcSync()}
const cursor=()=>{const m=.5-.5/PZ.z;PZ.x=cl(PZ.x,-m,m);PZ.y=cl(PZ.y,-m,m);RZ.style.cursor=PZ.z>1?'grab':'zoom-in'};
// rueda o dos dedos: la acercan en el punto donde están (el segundo dedo puede caer fuera); arrastrando se desplaza lo ampliado
{const P=new Map(),zp=(X,Y,z)=>{const r=RZ.getBoundingClientRect(),z1=cl(z,1,10),q=1/PZ.z-1/z1;PZ.x+=(cl((X-r.left)/r.width,0,1)-.5)*q;PZ.y+=(cl((Y-r.top)/r.height,0,1)-.5)*q;PZ.z=z1;cursor();pinta()},dos=()=>{const p=[...P.values()];return [Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]),(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]};let d0=0,mv=0,t0=0;
 const abre=e=>{e.stopPropagation();e.preventDefault();if(!P.size)mv=0;P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){d0=dos()[0];mv=9}},up=e=>{if(!P.delete(e.pointerId))return;d0=0;if(e.type==='pointerup'&&!P.size&&mv<6){if(e.timeStamp-t0<380){t0=0;amplia()}else t0=e.timeStamp}};
 RZ.style.touchAction='none';RZ.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();zp(e.clientX,e.clientY,PZ.z*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)))},{passive:false});RZ.addEventListener('pointerdown',abre);RZ.addEventListener('dblclick',e=>e.stopPropagation());
 addEventListener('pointerdown',e=>{if(P.size===1&&!P.has(e.pointerId)&&e.pointerType==='touch'&&!RZ.contains(e.target))abre(e)},true);
 // con la ayuda puesta, un dedo en la pantalla ampliada la explica, y los dos dedos siguen acercándola
 addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&RZ.contains(e.target)&&AYU&&AYU.on){AYU.va('osc');abre(e)}},true);
 addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;e.stopPropagation();P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>1){const [d,x,y]=dos();if(d0>0)zp(x,y,PZ.z*d/d0);d0=d;return}mv+=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(PZ.z>1){PZ.x-=(e.clientX-o[0])/RZ.clientWidth/PZ.z;PZ.y-=(e.clientY-o[1])/RZ.clientHeight/PZ.z;cursor();pinta()}},true);
 for(const k of['pointerup','pointercancel'])addEventListener(k,up,true)}
$('#vwBtn').addEventListener('click',()=>{if(PZ.gra)amplia(false)},true);addEventListener('resize',()=>{if(PZ.gra)setTimeout(()=>{if(PZ.gra){amplia(false);amplia(true)}},120)});
FONTS.push(()=>{OSC.D.s=null;kF='';applyState();pinta()});
ventanitas(PIN,{port:['vfi','vsi','vfd','vsd'],movil:['vsi','vfi','vsd','vfd'],tumb:['vfi','vsi','vfd','vsd']});
/* ================= panel ================= */
$('header h1').innerHTML='Circuito RLC<span class="lgt lgm">: oscilaciones amortiguadas</span><span class="lgt"> y resistencia crítica</span>'; // en el móvil, el título corto
// la caja de resistencias, cifra a cifra
{const row=mcRow('dec'),l=document.createElement('div'),NO=['los miles','las centenas','las decenas','las unidades'];l.className='dl';row.setAttribute('role','group');row.setAttribute('aria-label','Caja de resistencias');row.append(l);
 for(let i=0;i<4;i++){const c=i+3,b=document.createElement('div'),sp=document.createElement('span'),bt=(t,q)=>{const e=document.createElement('button');let T=0;e.type='button';e.textContent=t;e.setAttribute('aria-label',(q>0?'Subir ':'Bajar ')+NO[i]);const go=()=>{const v=valB()+q*DEC[c];if(v>=0&&v<=9999)setB(v)},off=()=>{clearTimeout(T);clearInterval(T);T=0};e.onclick=a=>{if(!a.detail)go()};e.addEventListener('pointerdown',a=>{if(a.button)return;HL.show('r');go();off();T=setTimeout(()=>{T=setInterval(go,130)},450)});for(const k of['pointerup','pointerleave','pointercancel'])e.addEventListener(k,off);e.addEventListener('contextmenu',a=>a.preventDefault());return e};b.className='dc';b.append(bt('+',1),sp,bt('−',-1));row.append(b);MC.push(()=>{const t=String(cifR(c));if(sp.textContent!==t)sp.textContent=t})}
 MC.push(()=>{l.classList.toggle('lar',valR()>9999);const t='Caja, <i>R</i><b>'+String(valR()).replace(/\B(?=(\d{3})+(?!\d))/g,valR()>9999?'\u202f':'')+' Ω</b>';if(l._t!==t){l._t=t;l.innerHTML=t}})}
mcSl(()=>({l:()=>'Voltios<span class="pq">/cuadro</span>',n:'Voltios por cuadro',a:0,b:3,s:1,f:1,g:()=>S.vd,w:setVd,hl:'vd'}));
mcSl(()=>({l:()=>'Tiempo<span class="pq">/cuadro</span>',n:'Tiempo por cuadro',a:0,b:3,s:1,f:1,g:()=>S.td,w:setTd,hl:'td'}));
mcSl(()=>({l:()=>'Posición ↕',n:'Posición vertical de la señal',a:-1.6,b:.4,s:.01,f:.01,g:()=>S.po,w:setPo,hl:'po'}));
mcSl(()=>({l:()=>'Posición ↔',n:'Posición horizontal de la señal',a:0,b:8,s:.1,f:.1,g:()=>S.ph,w:setPh,hl:'ph'}));
mcActs([{go:true,h:()=>PZ.gra?'Reducir pantalla':'Ampliar pantalla',on(){amplia()}}]);
/* ----- los datos de este montaje, también en la guía y en la mesa ----- */
{const C=f1(HP.CL),c2=CAPT().slice(0,2);RTC.pon('BOBINA: 10 mH, '+HP.RL+' Ω','CONDENSADOR: '+C+' nF');LNG.guias.push(()=>{const e=$('#side .datos');if(e)e.innerHTML=LNG.t('Los valores de este montaje son <i>L</i>&nbsp;=&nbsp;10&nbsp;mH y <i>R</i><sub>L</sub>&nbsp;=&nbsp;'+HP.RL+'&nbsp;Ω, en la bobina; <i>C</i>&nbsp;=&nbsp;'+C+'&nbsp;nF, en el condensador, que lleva escrito '+CAPT()+' ('+c2+'&nbsp;y dos ceros, en picofaradios); y <i>R</i><sub>g</sub>&nbsp;=&nbsp;50&nbsp;Ω, dentro del generador. Son valores nominales: los de los componentes de verdad se apartan de ellos hasta un 3&nbsp;% en la bobina y un 4&nbsp;% en el condensador.',
 'The values of this setup are <i>L</i>&nbsp;=&nbsp;10&nbsp;mH and <i>R</i><sub>L</sub>&nbsp;=&nbsp;'+HP.RL+'&nbsp;Ω, in the coil; <i>C</i>&nbsp;=&nbsp;'+C.replace(',','.')+'&nbsp;nF, in the capacitor, which is marked '+CAPT()+' ('+c2+'&nbsp;and two zeros, in picofarads); and <i>R</i><sub>g</sub>&nbsp;=&nbsp;50&nbsp;Ω, inside the generator. They are nominal values: those of the real components differ from them by up to 3&nbsp;% in the coil and 4&nbsp;% in the capacitor.')})}
// de cerca, cuando la pantalla del aparato ya se lee, su recuadro se retira
{const [x,y,w,h,z]=OD.lcd,q=new THREE.Mesh(new THREE.PlaneGeometry(mm(w),mm(h)),new THREE.MeshBasicMaterial({visible:false}));q.position.set(mm(x),mm(y),mm(z));q.userData.noFit=q.userData.noFis=true;OSC.g.add(q);RECU.on=true;RECU.disp(CVO,q)}
const API={OSC,GEN,CAJ,PRO,EMP,SDA,RTC,HZ,EX,LAY,VIA,CIR,COR,HP,D,layout,valR,valB,setB,setVd,setTd,setPo,setPh,pasa,trazoOsc,pinta,pantalla,amplia,PZ};
LNG.mas({'Circuito RLC: oscilaciones amortiguadas y resistencia crítica':'RLC circuit: damped oscillations and critical resistance','Circuito RLC: oscilaciones amortiguadas':'RLC circuit: damped oscillations','Circuito RLC':'RLC circuit',': oscilaciones amortiguadas':': damped oscillations','y resistencia crítica':'and critical resistance','Caja,':'Box,','Caja de resistencias':'Resistance box','Voltios':'Volts','/cuadro':'/square','Tiempo':'Time','Posición ↕':'Position ↕','Posición ↔':'Position ↔','Ampliar pantalla':'Enlarge screen','Reducir pantalla':'Reduce screen','Voltios por cuadro':'Volts per square','Tiempo por cuadro':'Time per square','Posición vertical de la señal':'Vertical position of the signal','Posición horizontal de la señal':'Horizontal position of the signal','los miles':'the thousands','las centenas':'the hundreds','las decenas':'the tens','las unidades':'the units','La pantalla del osciloscopio':'The screen of the oscilloscope','La pantalla del osciloscopio, vista de frente':'The screen of the oscilloscope, seen from the front','Montaje en 3D: un generador de señales alimenta con una onda cuadrada una caja de resistencias, una bobina y un condensador puestos en serie en una placa de conexiones; la sonda de un osciloscopio digital mide la tensión del condensador':'3D setup: a signal generator feeds a square wave to a resistance box, a coil and a capacitor connected in series on a breadboard; the probe of a digital oscilloscope measures the voltage of the capacitor'});LNG.ini();
/* ================= las teclas y los mandos, vivos ================= */
//@@FILE emo_viv.js
{const f=deshaz;deshaz=d=>{vivDes(d);f(d);aparatos();pantalla()}}
//@@FILE ayu.js
API.AYU=AYU;
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({caj:h=>CAJ.cual(h.point)<0,oT:0,oV:0,oY:0,oX:0});

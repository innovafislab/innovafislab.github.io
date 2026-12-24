/* ================= estado y física ================= */
// La misma que en la simulación con código: f_n = n·v/2L, con v = √(Mg/μ), y un rozamiento que da a todas las resonancias la misma anchura, f1/40
const G=9.81,FMN=10,FMX=100,VEL=Math.sqrt(HP.M*G/HP.mu),F1=VEL/(2*HP.L),WR=F1/40; // VEL: velocidad de las ondas (m/s); F1: frecuencia del primer modo (Hz)
const LAB={c:COD.c||''},SESV=1;
// f: frecuencia (Hz); a: amplitud del generador (%); dg: cifra que cambian sus botones. Al abrir, la cuerda vibra cerca del segundo modo
const initState=()=>({f:Math.round((2*F1+.4)*10)/10,a:70,dg:0});let S=initState();const N0=CU.n,D={A:new Float32Array(N0+1),Y:new Float32Array(N0+1),C:new Float32Array(N0+1),t:0,ph:0,x:X0,mx:0};
const arm=n=>n*F1;
// lo que se mueve el vástago del vibrador (m), menos cuanto más deprisa va
const VAS=f=>S.a/100*.00135/Math.sqrt(1+(f/95)**2);
// amplitud de cada punto en régimen estacionario: un extremo se mueve con el vibrador y el otro está fijo en la polea
function amp(f){const L=HP.L,k=2*Math.PI*f/VEL,d=WR/(2*f),a0=VAS(f),q=Math.sinh(k*d*L)**2+Math.sin(k*L)**2,o=new Float32Array(N0+1);for(let i=0;i<=N0;i++){const u=L*(1-i/N0),v=a0*Math.sqrt((Math.sin(k*u)**2+Math.sinh(k*d*u)**2)/q);o[i]=.032*Math.tanh(v/.032)}return o}
let AT=amp(S.f);const reA=()=>{AT=amp(S.f)};
function paso(dt){if(dt<=0)return true;let mv=false;const e=1-Math.exp(-dt/.30);let m=0,df=0;for(let i=0;i<=N0;i++){const d=AT[i]-D.A[i];if(Math.abs(d)>df)df=Math.abs(d);D.A[i]+=d*e;if(D.A[i]>m)m=D.A[i]}if(df>4e-5)mv=true;else{D.A.set(AT);m=0;for(const v of AT)if(v>m)m=v}D.mx=m;
 D.t+=dt;if(AUGON){D.ph+=dt*2*Math.PI*.42;mv=true}
 // 'v': lo único que se mueve es la vibración del vástago y de la membrana, que solo se ven temblar (core.js)
 const v=!AUGON&&VAS(S.f)>3e-5;if(mv||!v||!AFI.vok)wSync();return mv||(v?'v':false)}
// el vástago, la membrana y el principio de la cuerda, en un punto de su recorrido: u, de 0 (abajo) a 1 (arriba)
function vibra(u){const y=MBV.value=EJE.position.y=VAS(S.f)*Math.sin(Math.PI*(u-.5));for(let i=0;i<14;i++)D.C[i]=y*(1-i/14)**2;CU.env(X0,XP,0,D.A,GAR,null,null,D.C)}
function wSync(){if(AUGON){lenta();MBV.value=EJE.position.y}else{vibra(window.__frz?.5:Math.random());COL.pon(0,0,0)}
 {const t=S.f.toFixed(1)+'|'+S.dg;DSG.set(t);DSP.set(t)}KNG.rotation.z=(140-280*S.a/100)*Math.PI/180;BTB.forEach((b,i)=>b.g.position.z=D['b'+i]&&performance.now()-D['b'+i]<160?-.0022:0)}
const sig=()=>{mcSync();invalidate()};
function setF(v){v=cl(Math.round(v*10)/10,FMN,FMX);if(v===S.f)return;S.f=v;reA();sig()}
function setA(v){v=cl(Math.round(v),0,100);if(v===S.a)return;S.a=v;reA();sig()}
function boton(i){D['b'+i]=performance.now();setTimeout(()=>{wSync();invalidate()},180);if(i===2)S.dg=(S.dg+1)%3;else setF(S.f+(i?-1:1)*Math.pow(10,S.dg-1));wSync();sig()}
function applyState(){reA();D.A.set(AT);wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;S={f:Math.round(f('f',FMN,FMX,20)*10)/10,a:Math.round(f('a',0,100,70)),dg:Math.round(f('dg',0,2,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.16,.20],T:[1.12,.46],P:[.34,.18]};
function layout(){coloca(TALL)}
const GVI=()=>[V3(0,.052,.05).applyMatrix4(GNG.matrixWorld),.30,GNG.rotation.y,.12];
const KEYS={dsp:{dbl:GVI},gen:{dbl:GVI},amp:{grab(h,e){const x0=e.clientX,y0=e.clientY,a0=S.a;return {move(q){setA(a0+((q.clientX-x0)-(q.clientY-y0))*.6)}}},dbl:false},
 vib:{dbl:()=>[V3(D.x,.072,0),.36,TALL?1.1:-.1,.25]},pol:{dbl:()=>[V3(XP-.012,.030,0),.44,-.30,.14]}};
for(let i=0;i<3;i++){KEYS['b'+i]={tap(){boton(i)},dbl:false};tag(BTB[i],'b'+i)}tag(GEN,'gen');tag(BTB[3],'gen');DGM.userData={k:'dsp',pick:true,noFit:true};tag(KNB,'amp');tag(VBO,'vib');tag(EJB,'vib');tag(PSO,'pol');tag(POL,'pol');tag(PEB,'pol');
const HLG={amp:[KNB]};
DESK.more=()=>{const p=[];for(let i=1;i<12;i++)for(const y of[-.026,.026])p.push(V3(X0+(XP-X0)*i/12,YC+y,0));return p}; // al encuadrar se cuenta con lo que se abre la cuerda, para que no quede debajo de los botones

/* ================= la cuerda de cerca y el generador ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('Un trozo de la cuerda, cerca de la polea, visto de frente'),PIN=mkPin('pinL','','La frecuencia del generador y un trozo de la cuerda, de cerca',{cls:'lect fix',draw(br){drawOrtho(rectIn(RZ1,br),V3(XP-.118,YC,0),FZ,UPY,.112,{near:.028,far:.0300})}});
PIN.el.append(fig('Cuerda',RZ1),fig('Generador',DSP.dom()));

/* ================= a cámara lenta (vista añadida: en el laboratorio va demasiado deprisa para verla) ================= */
// La cuerda en cada instante, muy frenada: y = Re{ a0 e^(iwt) sen(K(L-x))/sen(KL) }, con K = k(1 - i d), que tiene en cuenta el rozamiento
function lenta(){const L=XP-D.x,k=2*Math.PI*S.f/VEL,d=WR/(2*S.f),a0=VAS(S.f),b=k*d,sr=Math.sin(k*L)*Math.cosh(b*L),si=-Math.cos(k*L)*Math.sinh(b*L),mr=a0/Math.sqrt(sr*sr+si*si),c=Math.min(1,.032/Math.max(1e-6,mr)*Math.tanh(mr/.032))*mr/2,g=D.ph-Math.atan2(si,sr)-Math.PI/2;
 for(let i=0;i<=N0;i++){const u=L*(1-i/N0);D.Y[i]=c*(Math.exp(b*u)*Math.cos(g+k*u)-Math.exp(-b*u)*Math.cos(g-k*u))}
 // La cuerda llega recta y tangente a la garganta. s: su pendiente. Si viene de abajo, se ciñe a la polea antes de la vertical de su eje; si viene de arriba, después
 const s=-D.Y[N0-1]*N0/L,t=Math.atan(s),al=RGA*(1/Math.cos(t)-1),u0=RGA*Math.max(0,Math.sin(t));for(let i=N0;i>=0;i--){const u=L*(1-i/N0);if(u>.16)break;D.Y[i]=u<u0?GAR(u):D.Y[i]+al*Math.exp(-(((u-u0)/.05)**2))}
 {const q=N0*(1-.004/L),i=Math.floor(q);COL.pon(D.Y[i]+(D.Y[i+1]-D.Y[i])*(q-i),D.Y[N0],Math.max(0,-t))}
 CU.ins(D.x,XP,0,D.Y);EJE.position.y=D.Y[0]}
function augSync(){wSync()}

/* ================= panel ================= */
mcSl(()=>({l:()=>'Frecuencia',n:'Frecuencia del generador',a:FMN,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF}));
mcSl(()=>({l:()=>'Amplitud',n:'Amplitud del generador',a:0,b:100,s:1,f:2,g:()=>S.a,w:setA,hl:'amp'}));
/* ----- los datos de este montaje, en la guía y en el panel ----- */
const TXL=()=>{const t=(HP.L*100).toFixed(2);return (LNG.en()?t+' ± 0.05':t.replace('.',',')+' ± 0,05')+' cm'};{const r=mcRow('dat');r.innerHTML='<span>Longitud</span><b></b>';mcBox.prepend(r);LNG.cambio.push(()=>{r.lastChild.innerHTML='<i>L</i> = '+TXL().replace(/ /g,'\u202f')})}
LNG.guias.push(()=>{const e=$('#side .datos'),l='<i>L</i>&nbsp;=&nbsp;'+TXL().replace(/ /g,'&nbsp;');if(e)e.innerHTML=LNG.t('La longitud de la cuerda que vibra es '+l+'. Está medida con la cinta métrica, desde el vástago del vibrador hasta el punto de apoyo en la polea, y su error es media división de la cinta. La masa que cuelga es <i>M</i>&nbsp;=&nbsp;20,0&nbsp;±&nbsp;0,1&nbsp;g.','The length of the string that vibrates is '+l+'. It was measured with a tape measure, from the rod of the vibrator to the point where the string rests on the pulley, and its error is half a division of the tape. The hanging mass is <i>M</i>&nbsp;=&nbsp;20.0&nbsp;±&nbsp;0.1&nbsp;g.')});
const API={D,HP,VEL,F1,S:()=>S,setF,setA,boton,arm,amp,wSync,applyState,CU,VIB,EJE,GNG,XP};
LNG.mas({'Modos normales de una cuerda tensa':'Normal modes of a stretched string','Longitud':'Length','Frecuencia':'Frequency','Frecuencia del generador':'Frequency of the generator','Amplitud':'Amplitude','Amplitud del generador':'Amplitude of the generator','Cuerda':'String','Generador':'Generator','Un trozo de la cuerda, cerca de la polea, visto de frente':'A piece of the string, near the pulley, seen from the front','La frecuencia del generador y un trozo de la cuerda, de cerca':'The frequency of the generator and a piece of the string, close up','Montaje en 3D: una cuerda elástica horizontal, unida por un extremo a un vibrador mecánico y tensada en el otro por una pesa que cuelga de una polea; delante, el generador de funciones, con la frecuencia en cifras rojas; la cuerda vibra y dibuja los husos de la onda estacionaria':'3D setup: a horizontal elastic string, attached at one end to a mechanical vibrator and stretched at the other by a weight that hangs over a pulley; in front, the function generator, with the frequency in red digits; the string vibrates and draws the loops of the standing wave'});LNG.ini();

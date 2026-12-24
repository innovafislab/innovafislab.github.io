/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: g, calibración de los dos polímetros
const newLab=()=>({g:[1+(rnd()-.5)*.008,1+(rnd()-.5)*.006]});let LAB=newLab();const SESV=2;
// Montaje libre. pz: dónde está cada pieza (at: sus dos bornes de la placa, [i, j, i, j]; h: a lo ancho o a lo largo); e: los dos extremos de cada cable; q y n: orden en que se enchufó cada clavija (en un borne con varias, la primera queda abajo)
// Un extremo puede estar en un borne ('S:p' y 'S:n', los de la fuente; 'M0:mA'…, los del polímetro de la izquierda; 'M1:V'…, los del de la derecha; 'B:i:j', uno de la placa), suelto en la mesa donde se dejó ('T:x:z') o, sin sacar todavía, en su sitio (null)
const libre0=()=>({pz:PZ.map(()=>({at:null,h:true})),e:Object.fromEntries(CK.map(k=>[k,[null,null]])),q:{},n:0});
// part: 0, móntalo tú mismo; 1, serie; 2, paralelo. vm: dónde mide el voltímetro en la parte I; am: en qué rama está el amperímetro en la II; fs, fv y fa: esquema que se consulta en el montaje libre. fu: el fusible de mA está entero
const initState=()=>({part:0,vm:0,am:0,fs:0,fv:0,fa:0,F:libre0(),on:true,u:[6,1],m:[{on:true,d:'DCA200m',fu:true},{on:true,d:'DCV20',fu:true}]});let S=initState(); // al abrir, todo encendido y midiendo
const POL=[M1,M2];
/* ================= física ================= */
// Resistencias con su tolerancia real: valor fijo, el mismo que en la app plana, para que los datos se puedan repetir
const TOL=[73, 78, 78, 79, 86, 65, 45, 70, 73, 83, 45, 76, 65, 66, 32, 85, 82, 74, 67, 32, 50, 48, 50, 54, 32, 82, 67, 82]; // correcciones finas de calibración
const RES=(()=>{let s=0x5eed1,i=0;const r=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296},f=n=>n*(1+(r()-.5)*.06)*(1+TOL[(i+=7)%TOL.length]*1e-11);return {R1:f(100),R2:f(220),R3:f(150),R4:f(220)}})();
const RMA=1.0,RINT=.05,RWIRE=1e-3,RA=.01,RV=10e6; // derivación del alcance de mA, resistencia interna de la fuente, un cable o un puente, alcance de 10 A y entrada del voltímetro
// Partes I y II. I: intensidad que da la fuente; Ia: la que pasa por el amperímetro; Vm: tensión entre las clavijas del voltímetro. La fuente limita la intensidad al valor de su segundo mando
function solve(){const V0=S.on?S.u[0]:0,Il=S.u[1];let I=0,Ia=0,Vm=0,I3=0,I4=0,nudos;const src=Q=>Math.min(Il,V0/(RINT+Q));
 if(S.part===1){I=Ia=src(RMA+RES.R1+RES.R2);Vm=I*[RES.R1+RES.R2,RES.R1,RES.R2][S.vm];nudos={c2r0:I*(RES.R1+RES.R2),c2r1:I*RES.R2,c2r2:0}}
 else if(S.am===0){const Rp=RES.R3*RES.R4/(RES.R3+RES.R4);I=Ia=src(RMA+Rp);Vm=I*Rp;I3=Vm/RES.R3;I4=Vm/RES.R4;nudos={c1r0:Vm,c2r0:Vm,c1r1:Vm,c2r1:Vm,c1r2:0,c2r2:0}}
 else{const a=(S.am===1?RES.R3:RES.R4)+RMA,b=S.am===1?RES.R4:RES.R3,Rp=a*b/(a+b);I=src(Rp);Vm=I*Rp;Ia=Vm/a;const Ib=Vm/b;nudos={c1r0:Vm,c2r0:Vm,c1r1:Vm,c2r1:Vm,c1r2:0,c2r2:0};
  if(S.am===1){I3=Ia;I4=Ib;nudos.c1r1=Vm-I3*RMA}else{I4=Ia;I3=Ib;nudos.c2r1=Vm-I4*RMA}}
 return {I,Ia,Vm,I3,I4,nudos,cc:S.on&&I>=Il-1e-9&&V0>0}}
const gauss=()=>{let u=0,v=0;while(!u)u=Math.random();while(!v)v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
// la última cifra baila un poco, como en un polímetro de verdad
const baila=(v,p)=>{const r=Math.pow(10,-p.dec)/p.sc;return Math.abs(v)>2*r?v+gauss()*.3*r:v};
/* ----- montaje libre: cálculo por nudos ----- */
function solveLin(A,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];const d=A[i][i]||1e-30;for(let r=i+1;r<n;r++){const f=A[r][i]/d;if(!f)continue;for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}
 const x=new Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=b[i];for(let c=i+1;c<n;c++)s-=A[i][c]*x[c];x[i]=s/(A[i][i]||1e-30)}return x}
const esB=a=>!!a&&a[0]!=='T',nudo=at=>{if(at[0]!=='B')return at;const t=at.split(':');return 'c'+Math.floor(+t[1]/3)+'r'+Math.floor(+t[2]/3)}; // los nueve bornes de una isla son un mismo nudo
let ARR=null; // lo que se está arrastrando
function red(sinV){const el=[],F=S.F,dr=ARR&&ARR.mv?ARR:null; // lo que se tiene en la mano (pieza levantada, cable con una clavija sacada) no conduce
 PZ.forEach((p,i)=>{const a=F.pz[i].at;if(a&&!(dr&&dr.t==='pz'&&dr.i===i))el.push({a:nudo('B:'+a[0]+':'+a[1]),b:nudo('B:'+a[2]+':'+a[3]),r:p.t?RES[p.k]:RWIRE,pz:i})});
 for(const k of CK){const [a,b]=F.e[k];if(esB(a)&&esB(b)&&!(dr&&dr.t==='cl'&&dr.k===k))el.push({a:nudo(a),b:nudo(b),r:RWIRE,ca:k})}
 S.m.forEach((m,i)=>{const n=j=>'M'+i+':'+j;if(i!==sinV)el.push({a:n('V'),b:n('COM'),r:RV});if(m.fu)el.push({a:n('mA'),b:n('COM'),r:RMA,ma:i});el.push({a:n('10A'),b:n('COM'),r:RA,a10:i})});return el}
function nodal(el,fix,inj){const ids=new Map(),ix=k=>{if(!ids.has(k))ids.set(k,ids.size);return ids.get(k)};ix(fix);for(const e of el){ix(e.a);ix(e.b)}for(const [k] of inj)ix(k);
 const n=ids.size,G=Array.from({length:n},()=>new Array(n).fill(0)),I=new Array(n).fill(0);for(let i=0;i<n;i++)G[i][i]+=1e-12;for(const e of el){const i=ix(e.a),j=ix(e.b);if(i===j)continue;const g=1/e.r;G[i][i]+=g;G[j][j]+=g;G[i][j]-=g;G[j][i]-=g}
 for(const [k,g,c] of inj){const i=ix(k);G[i][i]+=g;I[i]+=c}const f=ix(fix);for(let c=0;c<n;c++)G[f][c]=0;G[f][f]=1;I[f]=0;const x=solveLin(G,I);return k=>{const i=ids.get(k);return i===undefined?0:x[i]}}
// Tensiones de todos los nudos, con el − de la fuente como referencia. La fuente da su tensión mientras no se le pida más intensidad que la de su segundo mando; si se le pide más, la limita
let SOL=null,SOLK='';const clave=()=>JSON.stringify([S.F,S.on,S.u,S.m.map(m=>m.fu),ARR&&ARR.mv?ARR.t+(ARR.i??ARR.k):'']);
function resuelve(){const ky=clave();if(SOL&&SOLK===ky)return SOL;let r;for(let v=0;v<3;v++){const el=red(),V0=S.on?S.u[0]:0,Il=S.u[1];let V=nodal(el,'S:n',S.on?[['S:p',1/RINT,V0/RINT]]:[]),cc=false;if(S.on&&(V0-V('S:p'))/RINT>Il){const W=nodal(el,'S:n',[['S:p',0,Il]]);if(W('S:p')<V0){V=W;cc=true}}
  for(const e of el)e.i=(V(e.a)-V(e.b))/e.r;const lee=S.m.map((m,i)=>{const n=j=>V('M'+i+':'+j),a=el.find(e=>e.ma===i);return {V:n('V')-n('COM'),iMA:a?a.i:0,iA:el.find(e=>e.a10===i).i}});
  const vivo=new Set(['S:p','S:n']);for(let ch=true;ch;){ch=false;for(const e of el)if(vivo.has(e.a)!==vivo.has(e.b)){vivo.add(e.a);vivo.add(e.b);ch=true}} // nudos unidos, por lo que sea, a un borne de la fuente
  r={V,lee,cc,vivo,Ic:{},Ip:{}};for(const e of el){if(e.ca)r.Ic[e.ca]=e.i;if(e.pz!==undefined)r.Ip[e.pz]=e.i}
  const f=lee.findIndex((q,i)=>S.m[i].fu&&Math.abs(q.iMA)>.25);if(f<0)break;S.m[f].fu=false;SON.tecla(POL[f].g.position,1.6);fusibles()} // más de 250 mA por el borne de mA: se funde su fusible
 SOL=r;SOLK=clave();return r}
function ohmio(i){const V=nodal(red(i),'M'+i+':COM',[['M'+i+':V',0,1e-3]]);return V('M'+i+':V')/1e-3} // resistencia entre V·Ω y COM, con la fuente fuera
function mide(){let ch=false;const L=S.part?solve():null,R=L?null:resuelve();FU.lim(L?L.cc:R.cc);
 POL.forEach((o,i)=>{const p=o.p(),g=LAB.g[i];let v=0;
  if(L){if(!i)v=p.fn==='DCA'&&p.id!=='DCA10'?L.Ia*g:p.fn==='OHM'?null:0;else v=p.fn==='DCV'?L.Vm*g:p.fn==='OHM'?null:0} // el cable del amperímetro está en el borne de mA: el alcance de 10 A no recibe corriente
  else{const q=R.lee[i];if(p.fn==='DCV')v=q.V*g;else if(p.fn==='DCA')v=(p.id==='DCA10'?q.iA:q.iMA)*g;else if(p.fn==='OHM'){const r=ohmio(i)*g;v=r>5e6?null:{ohm:baila(r,p)}}}
  if(typeof v==='number'&&p.fn!=='OHM')v=baila(v,p);ch=o.lee(v)||ch});zumba();if(ch)refresca();return ch}
setInterval(()=>{if(!document.hidden)mide()},650);
/* ================= montajes de las partes I y II ================= */
// Los mismos que en la app plana (2D), en las dos columnas centrales de la placa. Lo que en el esquema está arriba, aquí queda detrás; lo de abajo, delante. Dentro de cada parte las resistencias no se mueven
// Parte I (serie), en la tercera columna: fuente + → amperímetro → isla trasera → R1 → isla central → R2 → isla delantera → fuente −
// Parte II (paralelo): un puente une las dos islas traseras (nudo de entrada) y otro las dos delanteras (nudo de salida). Rama izquierda: puente y R3; rama derecha: puente y R4
// Para medir una rama, el amperímetro ocupa el sitio de su puente: un cable le entra por mA y otro le sale por COM. El + de la fuente va entonces directo al nudo de entrada
const SPOT={R1:[7,2,7,3],R2:[7,5,7,6],R3:[4,5,4,6],R4:[7,5,7,6],L3:[4,2,4,3],L4:[7,2,7,3],BK:[5,1,6,1],BF:[6,7,5,7]},
 SER={r0:['S:p','M0:mA'],b0:['S:n','B:6:7'],r2:['M0:COM','B:6:1']},PAR={r0:['S:p','B:3:1'],b0:['S:n','B:4:7'],y0:['M1:V','B:8:1'],k0:['M1:COM','B:8:7']},
 CFG={s0:[['R1','R2'],{...SER,y0:['M1:V','B:8:1'],k0:['M1:COM','B:8:7']}],s1:[['R1','R2'],{...SER,y0:['M1:V','B:8:1'],k0:['M1:COM','B:8:4']}],s2:[['R1','R2'],{...SER,y0:['M1:V','B:8:4'],k0:['M1:COM','B:8:7']}],
  p0:[['R3','R4','BF','BK','L3','L4'],{...PAR,r0:['S:p','M0:mA'],r2:['M0:COM','B:3:1']}],p3:[['R3','R4','BF','BK','L4'],{...PAR,r1:['M0:mA','B:4:2'],r2:['M0:COM','B:4:3']}],p4:[['R3','R4','BF','BK','L3'],{...PAR,r1:['M0:mA','B:3:1'],r2:['M0:COM','B:7:3']}]};
const cfgKey=()=>S.part===1?'s'+S.vm:'p'+[0,3,4][S.am],HECHO={};
// ese montaje, escrito como uno libre
function montado(c){if(HECHO[c])return HECHO[c];const F=libre0(),[L,E]=CFG[c];for(const k of L)F.pz[PZ.findIndex(p=>p.k===k)]={at:SPOT[k].slice(),h:SPOT[k][1]===SPOT[k][3]};for(const k in E){F.e[k]=E[k].slice();E[k].forEach((a,e)=>F.q[k+e]=++F.n)}return HECHO[c]=F}
const MT=()=>S.part?montado(cfgKey()):S.F;
/* ================= disposición ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical, en profundidad. Lo alto, detrás; delante, la placa, con los cables sin usar a un lado y las piezas al otro
// ck: cables sin usar (x y z del primero, separación entre columnas y entre filas, columnas, cuánto más corto es el lazo); pk: piezas sin usar (lo mismo); rt: rótulo de un polímetro; rc, rp, ri: los demás rótulos
const LAY={S:{fu:[-.062,-.110,0],pla:[-.010,.104,0],m1:[.116,-.086,.03],m2:[.250,-.086,-.08],ck:[-.2120,.004,.047,.132,2],pk:[.1430,.006,.0430,.0605,2],rt:.032,rc:[-.1885,.252],rp:[.1645,.236],ri:[-.010,.214]},
 T:{fu:[-.058,-.120,0],pla:[-.052,.040,0],m1:[.120,-.158,-.05],m2:[.120,.184,-.05],ck:[.0280,.236,.0440,.100,4,-.008],pk:[-.1450,.150,.0430,.0580,4],rt:.014,rc:null,rp:null,ri:[-.100,.262]}};
const ROT=()=>!!LAY[LK].rc&&!PM(); // los rótulos con lo que hay que hacer, solo donde se leen
let LK='';const BOR={},BORL=[]; // matriz de cada borne (el eje z sale de él), su inversa y su punto
const TX90=MX(0,0,0,Math.PI/2),pose=m=>{const p=V3(),q=new THREE.Quaternion();m.decompose(p,q,V3());return {p,q}};
function bornes(){BORL.length=0;const f=(at,m)=>{const i=new THREE.Matrix4().copy(m);if(i.invert)i.invert();else i.getInverse(m);BOR[at]={m,i,p:hacia(m,0,0,0),n:rumbo(m,0,0,1),st:at.split(':')[0]};BORL.push(at)};for(const j of['p','n'])f('S:'+j,FU.hem(j));POL.forEach((o,i)=>{for(const j in o.q.J)f('M'+i+':'+j,mul(o.M,MX(o.q.J[j],o.q.ys,o.q.zj)))});for(let i=0;i<12;i++)for(let j=0;j<9;j++)f('B:'+i+':'+j,PLA.hem(i,j))}
// lo que un cable tiene que rodear o por encima de lo que pasa
const caja3=(o,x0,x1,z0,z1)=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const x of[x0,x1])for(const z of[z0,z1]){const p=hacia(o.W,x,0,z);a=Math.min(a,p.x);b=Math.max(b,p.x);c=Math.min(c,p.z);d=Math.max(d,p.z)}return [a,b,c,d]};
let OBS=null;function obstaculos(){const m=.0055,W=(o,st,...q)=>{const [x1,x2,z1,z2]=caja3(o,...q);return {x1:x1-m,x2:x2+m,z1:z1-m,z2:z2+m,st}},bx=(o,x0,x1,z0,z1,e)=>{const a=o.g.rotation.y,c=hacia(o.W,(x0+x1)/2,0,(z0+z1)/2);return Object.assign({x:c.x,z:c.z,c:Math.cos(a),s:Math.sin(a),hx:(x1-x0)/2,hz:(z1-z0)/2},e)};
 const P=[],Q=M1.q,F=M1.F,b=hacia(F,0,0,.004),t=hacia(F,0,Q.H,.004); // el frente de un polímetro, de abajo a arriba: su altura crece hacia atrás
 for(const o of POL)P.push(bx(o,-Q.W/2,Q.W/2,t.z-.010,b.z,{tf:z=>{const c=(t.z-.010+b.z)/2,u=cl((b.z-(z+c))/(b.z-t.z),0,1);return b.y+(t.y-b.y)*u},sk:3}));P.push(bx(PLA,-PLM.W/2,PLM.W/2,-PLM.D/2,PLM.D/2,{top:PLM.h}));
 OBS={boxes:P,walls:[W(M1,'M0',-Q.W/2,Q.W/2,t.z-.030,b.z),W(M2,'M1',-Q.W/2,Q.W/2,t.z-.030,b.z),W(FU,'S',-F12.W/2,F12.W/2,-F12.D-.006,.004)]}}
/* ----- piezas ----- */
const GIRP=[.05,-.04,-.06,.03,.04,-.07,.02,-.03]; // cada una se deja algo torcida
const hueco=i=>{const [x,z,dx,dz,n]=LAY[LK].pk;return [x+(i%n)*dx,z+Math.floor(i/n)*dz]}; // su sitio en la mesa: tumbadas, con la etiqueta hacia delante
const pzPose=(i,q)=>{if(q.at){const [a,b,c,d]=q.at;return pose(mul(PLA.W,MX((plaX(a)+plaX(c))/2,PLM.h+.0004,(plaZ(b)+plaZ(d))/2,0,b===d?0:Math.PI/2)))}const [x,z]=hueco(i);return pose(mul(MX(x,(q.h?CAJ.w:CAJ.l)/2+.0002,z,0,GIRP[i]),TX90,MX(0,0,0,0,q.h?0:Math.PI/2)))};
/* ----- clavijas ----- */
const SLC=CB.r0.D[0].s,sale=(P,st)=>({p:SLC.p.clone().applyQuaternion(P.q).add(P.p),d:SLC.d.clone().applyQuaternion(P.q),st}); // por dónde sale el cable de una clavija
const clPose=(at,l,a)=>pose(mul(BOR[at].m,MX(0,0,l*CLH,0,0,a*DEG),TX90));
// tumbada en la mesa, en (x, z), con su eje según n; s: a qué lado saca el cable
const clMesa=(x,z,n,s)=>{const u=V3(0,s,0),b=u.clone().cross(n);return pose(mul(new THREE.Matrix4().makeBasis(b,u,n).setPosition(V3(x,.0050,z)),TX90))};
const sitioC=c=>{const i=CCOL.indexOf(c),[x,z,dx,dz,n]=LAY[LK].ck;return [x+(i%n)*dx,z+Math.floor(i/n)*dz]},clSitio=(k,e)=>{const [x,z]=sitioC(k[0]);return clMesa(x+(e?.0062:-.0062),z,V3(0,0,1),e?1:-1)};
// clavijas de cada borne, de abajo arriba. sin: [cable, extremo] que no se cuenta
function pilas(F,sin){const M={};for(const k of CK)F.e[k].forEach((a,e)=>{if(!esB(a)||sin&&sin[0]===k&&sin[1]===e)return;(M[a]=M[a]||[]).push([k,e])});for(const a in M)M[a].sort((p,q)=>(F.q[p[0]+p[1]]||0)-(F.q[q[0]+q[1]]||0));return M}
const MAXP=3; // clavijas que caben en un borne
const punto=(F,k,e)=>{const a=F.e[k][e];if(esB(a))return BOR[a].p;if(a){const t=a.split(':');return V3(+t[1],.005,+t[2])}return clSitio(k,e).p};
// Hacia dónde saca el cable una clavija: hacia el otro extremo, o; en la fuente, el + por la izquierda y el − por la derecha; en un polímetro, hacia delante. De los rumbos parecidos a ese, el primero en el que no tropieza con las clavijas ni con las piezas de al lado, ni con los cables que salen de ellas
// ocu: lo que hay alrededor. c: clavijas [at, abajo, arriba]; s: salidas de cable [at, principio, final]; b: piezas {x, z, hx, hz}
const LIM={'S:p':[-168,-108],'S:n':[-72,-12]},salS=P=>{const o=sale(P);return [o.p.clone().addScaledVector(o.d,-.002),o.p.clone().addScaledVector(o.d,.020)]};
function rumboC(at,l,o,ocu){const b=BOR[at],v=o.clone().applyMatrix4(b.i),B=b.st==='B',[lo,hi]=B?[-1e9,1e9]:LIM[at]||[-145,-35];let a0=Math.atan2(v.y,v.x)/DEG;if(!B)a0=cl(a0>90?a0-360:a0,lo,hi);let ba=a0,bc=1e9;
 for(let i=0;i<31;i++){const n=Math.ceil(i/2),a=a0+(i&1?1:-1)*n*12;if(n>=bc)break;if(a<lo||a>hi)continue;const [p,q]=salS(clPose(at,l,a));let c=n;for(const [k,u,w] of ocu.c){if(k===at)continue;const d=dSeg(p,q,u,w);if(d<.0098)c+=8+30*(1-d/.0098)}for(const [k,u,w] of ocu.s){const d=dSeg(p,q,u,w);if(d<.0082)c+=5+20*(1-d/.0082)}
  if(B)for(const z of ocu.b){if(p.y>PLM.h+CAJ.h+.003)break;for(const t of[.25,.5,.75,1]){const x=p.x+(q.x-p.x)*t,y=p.z+(q.z-p.z)*t;if(Math.max(Math.abs(x-z.x)-z.hx,Math.abs(y-z.z)-z.hz)<.0030)c+=6}}if(c<bc-1e-6){bc=c;ba=a}}return ba}
const pila=(at,n)=>{const b=BOR[at];return [at,b.p.clone(),b.p.clone().addScaledVector(b.n,n*CLH-.002)]},ocupa=(F,M)=>{const O={c:Object.keys(M).map(a=>pila(a,M[a].length)),s:[],b:[]};F.pz.forEach((q,i)=>{if(!q.at||ARR&&ARR.t==='pz'&&ARR.i===i)return;const p=pzPose(i,q).p,h=q.at[1]===q.at[3];O.b.push({x:p.x,z:p.z,hx:(h?CAJ.l:CAJ.w)/2,hz:(h?CAJ.w:CAJ.l)/2})});return O};
/* ----- cables ----- */
// qué cables se ven: los que tienen algún extremo fuera de su sitio y, en el montaje libre, uno sin usar de cada color, si su sitio está libre
function enUso(F){const d=ARR&&ARR.t==='cl'?ARR.k:'',A=CK.filter(k=>F.e[k][0]||F.e[k][1]||k===d),V=new Set(A);if(!S.part)for(const c of CCOL){if(A.some(k=>k[0]===c&&(!F.e[k][0]||!F.e[k][1])))continue;const k=CK.find(q=>q[0]===c&&!A.includes(q));if(k)V.add(k)}return V}
// sin usar, doblado en la mesa
const DOB={r:[.0004,.0665],b:[-.0012,.0700],y:[.0010,.0640],k:[-.0006,.0685]};
function doblado(k){const [x,z]=sitioC(k[0]),[sx,L0]=DOB[k[0]],L=L0+(LAY[LK].ck[5]||0),y=CABR+.0002,A=sale(clSitio(k,0)),B=sale(clSitio(k,1)),f=(q,s)=>[[q.p.x-q.d.x*.003,q.p.y,q.p.z-q.d.z*.003],[q.p.x,q.p.y,q.p.z],[x+s*.0186+sx*.4,.0040,z+.0390]],r=.0184;return cueD([...f(A,-1),...(L>.05?[[x-r-.0006+sx,y,z+.0520]]:[]),[x-r+sx*1.6,y,z+L+.006],[x-r*.72+sx*2,y,z+L+.0190],[x+sx*2.4,y,z+L+.0250],[x+r*.74+sx*2,y,z+L+.0186],[x+r+sx*1.6,y,z+L+.005],...(L>.05?[[x+r+.0004+sx,y,z+.0515]]:[]),...f(B,1).reverse()],NPC)}
// Dónde va cada cosa en el montaje F. X.pz: piezas; X.cl[k]: las dos clavijas de cada cable; X.ca[k]: el recorrido del cable
function plan(F){const X={pz:F.pz.map((q,i)=>pzPose(i,q)),cl:{},ca:{},V:enUso(F)},sin=ARR&&ARR.t==='cl'?[ARR.k,ARR.e]:null,M=pilas(F,sin),ocu=ocupa(F,M);
 // primero las que se enchufaron antes: las nuevas se acomodan a ellas
 Object.keys(M).flatMap(at=>M[at].map(([k,e],l)=>({at,k,e,l,q:F.q[k+e]||0}))).sort((a,b)=>a.q-b.q).forEach(({at,k,e,l})=>{const P=clPose(at,l,rumboC(at,l,punto(F,k,1-e),ocu));ocu.s.push([at,...salS(P)]);P.st=BOR[at].st;P.at=at;(X.cl[k]=X.cl[k]||[])[e]=P});
 for(const k of X.V)for(const e of[0,1]){if(sin&&sin[0]===k&&sin[1]===e)continue;const L=X.cl[k]=X.cl[k]||[];if(L[e])continue;const a=F.e[k][e];if(!a){L[e]=clSitio(k,e);continue}const p=punto(F,k,e),o=punto(F,k,1-e),n=V3(o.x-p.x,0,o.z-p.z);if(n.lengthSq()<1e-6)n.set(0,0,1);n.normalize();n.applyAxisAngle(V3(0,1,0),.5);L[e]=clMesa(p.x,p.z,n,-1);L[e].st='T'}
 const sc=cueS(OBS.boxes.slice(),OBS.walls,[]);F.pz.forEach((q,i)=>{if(ARR&&ARR.t==='pz'&&ARR.i===i)return;const p=X.pz[i].p,h=q.at?q.at[1]===q.at[3]:q.h;if(q.at)sc.boxes.push({x:p.x,z:p.z,c:1,s:0,hx:(h?CAJ.l:CAJ.w)/2,hz:(h?CAJ.w:CAJ.l)/2,top:PLM.h+CAJ.h+.0006,sk:2.2});else if(!S.part)sc.boxes.push({x:p.x,z:p.z+.0070,c:1,s:0,hx:(h?CAJ.l:CAJ.w)/2,hz:.0265,top:h?CAJ.w:CAJ.l,sk:2.2})}); // las piezas de la placa y las que esperan en la mesa
 for(const k in X.cl)X.cl[k].forEach((P,e)=>{if(!P)return;const o=sale(P);sc.caps.push({id:k,e,a:P.p,n:V3(0,1,0).applyQuaternion(P.q),L:CLH},{id:k,e,a:o.p.clone().addScaledVector(o.d,-.004),n:o.d,L:.026,r:.0042})});
 const O=[...X.V].filter(k=>X.cl[k]&&X.cl[k][0]&&X.cl[k][1]);for(const k of O)if(!F.e[k][0]&&!F.e[k][1]){X.ca[k]=doblado(k);cueAdd(sc,X.ca[k])}
 O.filter(k=>!X.ca[k]).sort((a,b)=>Math.min(F.q[a+0]||1e9,F.q[a+1]||1e9)-Math.min(F.q[b+0]||1e9,F.q[b+1]||1e9)).forEach(k=>{const [A,B]=X.cl[k];X.ca[k]=cueT(sc,k,sale(A,A.st),sale(B,B.st),NPC);cueAdd(sc,X.ca[k])});return X}
/* ================= lo que se ve: sitio actual de todo y paso de un montaje a otro ================= */
const VE={pz:PZ.map(()=>null),cl:{},ca:{},V:new Set()};let AN=null;
const capas=new Map(),ver=(g,on)=>{if(g.visible===on&&capas.has(g))return;if(!capas.has(g)){const L=[];g.traverse(q=>{if(q.isMesh)L.push([q,q.layers.mask])});capas.set(g,L)}g.visible=on;for(const [q,m] of capas.get(g))q.layers.mask=on?m:0}; // lo que no se ve tampoco se puede pinchar
const ponG=(g,P)=>{g.position.copy(P.p);g.quaternion.copy(P.q)},ponPz=(i,P)=>{VE.pz[i]=P;ponG(PZ[i].g,P)},ponCl=(k,e,P)=>{(VE.cl[k]=VE.cl[k]||[])[e]=P;ponG(CB[k].D[e].g,P)},ponCa=(k,L)=>{VE.ca[k]=L;CB[k].H.pon(k,new PtsC(L));if(AUGON)HC.c[k]=CB[k].H.c[k]};
// el recorrido L, con sus puntas llevadas a donde están ahora las dos clavijas
const sst5=u=>u*u*u*(u*(u*6-15)+10),punta=(L,A,B)=>{const n=L.length-1,a=A.p.clone().addScaledVector(A.d,-.003).sub(L[0]),b=B.p.clone().addScaledVector(B.d,-.003).sub(L[n]);return L.map((p,i)=>{const s=i/n,x=1-sst5(Math.min(1,s/.6)),y=1-sst5(Math.min(1,(1-s)/.6));const q=p.clone().addScaledVector(a,x).addScaledVector(b,y);if(q.y<CABR+.0001)q.y=CABR+.0001;return q})};
function visibles(X){const v=new Set(X.V),F=MT();for(const k of CK){const on=v.has(k);for(const d of CB[k].D)ver(d.g,on);ver(CB[k].H.B.g,on)}VE.V=v;PZ.forEach((p,i)=>ver(p.g,!S.part||!!F.pz[i].at));for(const r of[...RTC,...RTP])r.visible=!S.part&&ROT()}
// lleva todo a su sitio en el montaje de ahora; an: con un movimiento breve. fin: lo que suena o pasa al llegar
function arma(an,fin){const X=plan(MT());visibles(X);AN=null;const L=[],dif=(a,b)=>a.p.distanceToSquared(b.p)>1e-9||Math.abs(a.q.dot(b.q))<.999999;
 X.pz.forEach((P,i)=>{if(ARR&&ARR.t==='pz'&&ARR.i===i)return;const a=VE.pz[i];if(an&&a&&PZ[i].g.visible&&dif(a,P))L.push({f:u=>ponPz(i,va(a,P,u))});else ponPz(i,P)});
 for(const k of X.V){const A=VE.cl[k]||[],B=X.cl[k]||[],mv=[0,1].map(e=>!!(an&&A[e]&&B[e]&&dif(A[e],B[e]))),P0=VE.ca[k],P1=X.ca[k];if(ARR&&ARR.t==='cl'&&ARR.k===k){for(const e of[0,1])if(e!==ARR.e&&B[e])ponCl(k,e,B[e]);continue}
  const mc=an&&P0&&P1&&(mv[0]||mv[1]||P0.some((p,i)=>p.distanceToSquared(P1[i])>4e-8));if(!mc){for(const e of[0,1])ponCl(k,e,B[e]);ponCa(k,P1);continue}
  L.push({f:u=>{for(const e of[0,1])ponCl(k,e,mv[e]?va(A[e],B[e],u):B[e]);ponCa(k,u>=1?P1:punta(P0.map((p,i)=>p.clone().lerp(P1[i],u)),sale(VE.cl[k][0]),sale(VE.cl[k][1])))}})}
 if(L.length)AN={L,t:0,T:.26,fin};else if(fin)fin();contacto();pista();OCC.l=null;invalidate()}
// de una postura a otra; si el viaje es largo, por el aire
const va=(a,b,u)=>{const p=a.p.clone().lerp(b.p,u),d=Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z);p.y+=Math.min(.050,d*.6)*Math.sin(Math.PI*u)*(d>.012?1:0);return {p,q:a.q.clone().slerp(b.q,u)}};
const anda=dt=>{if(!AN)return false;AN.t+=dt;const x=Math.min(1,AN.t/AN.T),u=x*x*(3-2*x);for(const l of AN.L)l.f(x>=1?1:u);if(x>=1){const f=AN.fin;AN=null;if(f)f()}return true};
// sombra de contacto en la placa: se apaga al levantar la clavija o la pieza
let CTK='';function contacto(){const d=PLO.d,h=PLM.h,y=(P,k)=>cl(1-(P.p.y-h-.0010)/k,0,1);d.fill(0);const o=PLA.g.position;for(const k of VE.V)for(const P of VE.cl[k]||[]){if(!P||Math.abs(P.p.y-h)>.012||P.q.x*P.q.x+P.q.z*P.q.z>.02)continue;const i=Math.round((P.p.x-o.x)/PLP+5.5),j=Math.round((P.p.z-o.z)/PLP+4);if(i>=0&&i<12&&j>=0&&j<9)d[4*(j*12+i)]=Math.max(d[4*(j*12+i)],Math.round(255*y(P,.009)))}
 let s=d.reduce((a,v,i)=>v?a+i+':'+v+',':a,'');PZ.forEach((p,i)=>{const P=VE.pz[i],on=p.g.visible&&P&&Math.abs(P.p.y-h)<.015&&P.q.x*P.q.x+P.q.z*P.q.z<.02,v=on?y(P,.012):0;PLO.n.value[i]=v;if(on){const g=Math.abs(P.q.y)>.4;PLO.p.value[i].set(P.p.x-o.x,P.p.z-o.z,(g?CAJ.w:CAJ.l)/2,(g?CAJ.l:CAJ.w)/2)}s+='|'+v.toFixed(2)});if(s!==CTK){CTK=s;PLO.t.needsUpdate=true}}
/* ================= arrastrar piezas y clavijas ================= */
const anillo=()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.0040,.0060,36),new THREE.MeshBasicMaterial({color:lin('#1d6fd6'),transparent:true,opacity:.9,depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));m.renderOrder=16;m.visible=false;augN(m);SC.add(m);return m},ANI2=[anillo(),anillo()],marca=(i,at)=>{const m=ANI2[i];if(!at){m.visible=false;return}const P=pose(BOR[at].m);m.position.copy(P.p).addScaledVector(BOR[at].n,.0012);m.quaternion.copy(P.q);m.visible=true};
const enP=(x,y,h)=>{const b=cv.getBoundingClientRect();ndc.set((x-b.left)/b.width*2-1,-(y-b.top)/b.height*2+1);camSet();CAM.updateMatrixWorld();ray.setFromCamera(ndc,CAM);const o=V3();return ray.ray.intersectPlane(new THREE.Plane(V3(0,1,0),-h),o)?o:null},enSc=p=>{const b=cv.getBoundingClientRect(),q=p.clone().project(CAM);return [b.left+(q.x+1)/2*b.width,b.top+(1-q.y)/2*b.height]};
// bornes en los que no cabe otra clavija: los de las piezas y los que ya tienen tres
function llenos(F,sin){const T=new Set(),M=pilas(F,sin);for(const a in M)if(M[a].length>=MAXP)T.add(a);F.pz.forEach(q=>{if(q.at){T.add('B:'+q.at[0]+':'+q.at[1]);T.add('B:'+q.at[2]+':'+q.at[3])}});return T}
// bornes con algo puesto, sin contar la pieza i
function puestos(F,i){const T=new Set();for(const k of CK)for(const a of F.e[k])if(esB(a))T.add(a);F.pz.forEach((q,j)=>{if(q.at&&j!==i){T.add('B:'+q.at[0]+':'+q.at[1]);T.add('B:'+q.at[2]+':'+q.at[3])}});return T}
const cabeP=(s,T)=>s[0]>=0&&s[1]>=0&&s[2]<=11&&s[3]<=8&&!T.has('B:'+s[0]+':'+s[1])&&!T.has('B:'+s[2]+':'+s[3]);
// los dos bornes vecinos que le tocan a una pieza que está en (x, z)
function dosB(x,z,h,i){const a=h?Math.round(x/PLP+5):Math.round(x/PLP+5.5),b=h?Math.round(z/PLP+4):Math.round(z/PLP+3.5),s=h?[a,b,a+1,b]:[a,b,a,b+1];if(s[0]<0||s[1]<0||s[2]>11||s[3]>8)return null;if(Math.hypot((plaX(s[0])+plaX(s[2]))/2-x,(plaZ(s[1])+plaZ(s[3]))/2-z)>.62*PLP)return null;return cabeP(s,puestos(S.F,i))?s:null}
// sitio libre de la mesa más cercano a (x, z), para una clavija suelta
function libreM(x,z){const L=SCN.tbl;x=cl(x,L.x0+.05,L.x1-.05);z=cl(z,L.z0+.05,L.z1-.05);const g=.020,W=[...OBS.walls,...[caja3(PLA,-PLM.W/2,PLM.W/2,-PLM.D/2,PLM.D/2)].map(q=>({x1:q[0],x2:q[1],z1:q[2],z2:q[3]}))];for(let it=0;it<4;it++)for(const w of W)if(x>w.x1-g&&x<w.x2+g&&z>w.z1-g&&z<w.z2+g){const c=[[x-w.x1+g,w.x1-g,z],[w.x2+g-x,w.x2+g,z],[z-w.z1+g,x,w.z1-g],[w.z2+g-z,x,w.z2+g]].filter(q=>q[1]>L.x0+.05&&q[1]<L.x1-.05&&q[2]>L.z0+.05&&q[2]<L.z1-.05).sort((p,q)=>p[0]-q[0])[0];if(c){x=c[1];z=c[2]}}return [+x.toFixed(4),+z.toFixed(4)]}
const HMAN=.0500; // altura a la que se lleva una clavija en la mano
function coge(o,e){ARR=Object.assign(o,{mv:false,x0:e.clientX,y0:e.clientY,tc:e.pointerType==='touch',sn:null});return {move:mueve,end:suelta}}
function mueve(e){const D=ARR;if(!D)return;const F=S.F;if(!D.mv){if(Math.hypot(e.clientX-D.x0,e.clientY-D.y0)<5)return;D.mv=true;if(AN){const f=AN;AN=null;for(const l of f.L)l.f(1)}
  if(D.t==='cl'){const a=F.e[D.k][D.e];D.n={};const M=pilas(F,[D.k,D.e]);for(const q in M)D.n[q]=M[q].length;if(esB(a)){SON.saca(BOR[a].p,.8);if(M[a])arma(true)}else SON.tecla(VE.cl[D.k][D.e].p,.35);D.P={p:VE.cl[D.k][D.e].p.clone(),q:VE.cl[D.k][D.e].q.clone()}}
  else{const q=F.pz[D.i];D.h=q.at?q.at[1]===q.at[3]:q.h;if(q.at){SON.saca(VE.pz[D.i].p,.9);SON.saca(VE.pz[D.i].p,.6)}else SON.tecla(VE.pz[D.i].p,.5);D.P=VE.pz[D.i]}mide();augSync()}
 const x=e.clientX,y=e.clientY-(D.tc?D.t==='cl'?68:46:0);marca(0);marca(1);
 if(D.t==='cl'){const T=llenos(F,[D.k,D.e]),ot=F.e[D.k][1-D.e],lim=D.tc?34:26;let b=null,bd=lim;camSet();CAM.updateMatrixWorld();for(const at of BORL){if(T.has(at)||at===ot)continue;const s=enSc(BOR[at].p.clone().addScaledVector(BOR[at].n,(D.n[at]||0)*CLH+.005)),d=Math.hypot(s[0]-x,s[1]-y);if(d<bd){bd=d;b=at}}
  if(b!==D.sn){D.sn=b;if(b)SON.tecla(BOR[b].p,.45)}const o=sale(VE.cl[D.k][1-D.e]).p;if(b){marca(0,b);const O=ocupa(F,pilas(F,[D.k,D.e])),l=D.n[b]||0;for(const k of VE.V)[0,1].forEach(e=>{const P=VE.cl[k][e];if(P&&P.at&&!(k===D.k&&e===D.e))O.s.push([P.at,...salS(P)])});const P=clPose(b,l,rumboC(b,l,o,O));P.p.addScaledVector(BOR[b].n,.0085);D.Q=P}
  else{const p=enP(x,y,HMAN)||V3(0,HMAN,.2),L=SCN.tbl;p.x=cl(p.x,L.x0+.03,L.x1-.03);p.z=cl(p.z,L.z0+.03,L.z1-.03);D.dj=[p.x,p.z];D.Q=pose(mul(MX(p.x,HMAN,p.z,0,-Math.atan2(o.z-p.z,o.x-p.x))))}}
 else{const p=enP(x,y,PLM.h+.030)||V3(0,PLM.h,.1),L=SCN.tbl,w=PLA.W,q=p.clone().sub(PLA.g.position),s=dosB(q.x,q.z,D.h,D.i);if(JSON.stringify(s)!==JSON.stringify(D.sn)){D.sn=s;if(s)SON.tecla(p,.45)}
  if(s){marca(0,'B:'+s[0]+':'+s[1]);marca(1,'B:'+s[2]+':'+s[3]);D.Q=pzPose(D.i,{at:s});D.Q.p.y+=.0100}else D.Q=pose(MX(cl(p.x,L.x0+.03,L.x1-.03),PLM.h+.0260,cl(p.z,L.z0+.03,L.z1-.03),0,D.h?0:Math.PI/2))}
 invalidate()}
// lo que se lleva en la mano va hacia el puntero, y el cable, tras su clavija
function lleva(dt){const D=ARR;if(!D||!D.mv||!D.Q)return false;const k=1-Math.exp(-dt*38),P={p:D.P.p.clone().lerp(D.Q.p,k),q:D.P.q.clone().slerp(D.Q.q,k)},qu=D.P.p.distanceTo(D.Q.p)<6e-5&&Math.abs(D.P.q.dot(D.Q.q))>.999998;D.P=qu?D.Q:P;if(D.t==='pz'){ponPz(D.i,D.P);return !qu}
 ponCl(D.k,D.e,D.P);const E=[0,1].map(e=>sale(VE.cl[D.k][e])),a=E[0],b=E[1],l=a.p.distanceTo(b.p),c=Math.min(.070,.012+.34*l),A=a.p.clone().addScaledVector(a.d,-.003),B=b.p.clone().addScaledVector(b.d,-.003),C1=a.p.clone().addScaledVector(a.d,c),C2=b.p.clone().addScaledVector(b.d,c),L0=VE.ca[D.k],j=1-Math.exp(-dt*20);let mx=0;
 C1.y=Math.max(C1.y,.006);C2.y=Math.max(C2.y,.006);const L=[];for(let i=0;i<=NPC;i++){const t=i/NPC,u=1-t,q=A.clone().multiplyScalar(u*u*u).addScaledVector(C1,3*u*u*t).addScaledVector(C2,3*u*t*t).addScaledVector(B,t*t*t);if(L0){const p=L0[i].clone().lerp(q,j);mx=Math.max(mx,p.distanceToSquared(q));L.push(p)}else L.push(q)}ponCa(D.k,punta(L,a,b));return !qu||mx>4e-8}
// un toque en una pieza la gira un cuarto de vuelta: en la placa, alrededor de una de sus dos clavijas
function gira90(i){const q=S.F.pz[i];if(!q.at){q.h=!q.h;return}const [a,b,c,d]=q.at,h=b===d,T=puestos(S.F,i),C=h?[[a,b,a,b+1],[a,b-1,a,b],[c,d,c,d+1],[c,d-1,c,d]]:[[a,b,a+1,b],[a-1,b,a,b],[c,d,c+1,d],[c-1,d,c,d]],s=C.find(s=>cabeP(s,T));if(s){q.at=s;q.h=!h}}
// Deshacer: antes de cada cambio del montaje libre se guarda cómo estaba (piezas, cables y fusibles)
const HIST=[],foto_=()=>JSON.stringify([S.F,S.m.map(m=>m.fu)]);
function suelta(){const D=ARR;if(!D)return;ARR=null;marca(0);marca(1);const was=foto_(),F=S.F,antes=JSON.stringify([F.pz,F.e]);if(PTR.size>=2&&D.mv){arma(true);mide();augSync();return} // con dos dedos se mueve la vista: lo que se llevaba vuelve a su sitio
 let fin=null;if(D.t==='cl'){if(D.mv){const E=F.e[D.k];E[D.e]=D.sn||(D.dj?'T:'+libreM(D.dj[0],D.dj[1]).join(':'):E[D.e]);if(!esB(E[0])&&!esB(E[1]))E[0]=E[1]=null;F.q[D.k+D.e]=F.n=(F.n||0)+1;const a=E[D.e];fin=()=>esB(a)?SON.enchufa(BOR[a].p,.9):SON.apoya(VE.cl[D.k][D.e].p,.28)}} // sin borne cerca, la clavija se queda en la mesa, donde se suelta; sin ningún extremo enchufado, el cable vuelve a su sitio
 else if(!D.mv){gira90(D.i);const p=VE.pz[D.i].p;if(F.pz[D.i].at)SON.saca(p,.8);fin=()=>F.pz[D.i].at?SON.enchufa(p,1):SON.apoya(p,.35)}
 else{const q=F.pz[D.i];q.at=D.sn||null;q.h=D.h;fin=()=>q.at?(SON.enchufa(VE.pz[D.i].p,1),SON.enchufa(VE.pz[D.i].p,.6)):SON.apoya(VE.pz[D.i].p,.4)}
 if(JSON.stringify([F.pz,F.e])!==antes){HIST.push(was);if(HIST.length>80)HIST.shift()}arma(true,fin);mide();augSync();mcSync();invalidate()}
function vuelveMov(){if(S.part||!HIST.length||ARR)return;const [F,fu]=JSON.parse(HIST.pop());S.F=F;S.m.forEach((m,i)=>m.fu=fu[i]);SOL=null;SON.tecla(PLA.cen(),1);arma(true,()=>SON.enchufa(PLA.cen(),.5));fusibles();mide();augSync();mcSync()}
/* ----- qué se coge: de lleno, o lo que quede muy cerca del puntero (más margen con el dedo). El cable se coge por cualquier punto, y es su clavija más cercana la que se mueve ----- */
const falso=(m,p)=>({object:m,point:p,distance:p.distanceTo(CAM.position)}),clM=(k,e)=>CB[k].D[e].B.casters[0];
function cercaCa(e,lim,tope){const b=cv.getBoundingClientRect(),v=V3();let r=null,bd=lim;for(const k of VE.V){const L=VE.ca[k];if(!L)continue;for(let i=0;i<=NPC;i+=2){v.copy(L[i]).project(CAM);const d=Math.hypot(b.left+(v.x+1)/2*b.width-e.clientX,b.top+(1-v.y)/2*b.height-e.clientY);if(d<bd){bd=d;r=[k,i]}}}if(!r)return null;const p=VE.ca[r[0]][r[1]];return tope!==undefined&&p.distanceTo(CAM.position)>tope+.012?null:falso(clM(r[0],r[1]<NPC/2?0:1),p.clone())}
const pick0=pick;pick=function(e){const h=pick0(e);if(S.part||!e.type||ARR)return h;const u=h&&h.object.userData,K=u&&KEYS[u.k];if(u&&u.ca)return falso(clM(u.ca,VE.ca[u.ca].reduce((m,p,i,L)=>p.distanceToSquared(h.point)<L[m].distanceToSquared(h.point)?i:m,0)<NPC/2?0:1),h.point);if(K&&(K.grab||K.tap))return h;
 const t=e.pointerType==='touch',ab=e.type==='pointerdown'||e.type==='dblclick';let r=null,bd=t?24:7;const mira=(p,f)=>{const s=enSc(p),d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;r=f()}};
 for(const k of VE.V)for(const i of[0,1]){const P=VE.cl[k]&&VE.cl[k][i];if(P){const p=V3(0,.016,0).applyQuaternion(P.q).add(P.p);mira(p,()=>falso(clM(k,i),p))}}PZ.forEach((p,i)=>{if(!p.g.visible)return;const c=V3(0,CAJ.h/2,0).applyQuaternion(VE.pz[i].q).add(VE.pz[i].p);mira(c,()=>falso(p.B.casters[0],c))});
 if(r)return r;return cercaCa(e,t?26:9,t?undefined:h?h.distance:undefined)||h};
/* ================= esquema del montaje ================= */
// El dibujo es el mismo que el de la app plana (2D): mismas medidas, trazos, colores y letras, sobre fondo blanco. Dentro de cada parte el marco es fijo: de un esquema a otro solo cambia de sitio el aparato que se mueve
const SCH=mkPin('pinE','','Esquema del montaje',{cls:'esq'}),SCX=(()=>{const c=document.createElement('canvas');c.width=900;c.height=640;c.setAttribute('role','img');c.setAttribute('aria-label','Esquema del montaje');SCH.el.appendChild(c);return c.getContext('2d')})();
function esquema(){const x=SCX,k=S.part?cfgKey():S.fs?'p'+[0,3,4][S.fa]:'s'+S.fv,W='#22262a',ser=k[0]==='s';
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#fff';x.fillRect(0,0,900,640);const sc=2.66,cx=ser?218:178;x.setTransform(sc,0,0,sc,450-cx*sc,320-112.5*sc);x.lineCap='butt';x.lineJoin='miter';
 const ln=p=>{x.strokeStyle=W;x.lineWidth=2.2;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.stroke()},dot=(a,b)=>{x.fillStyle=W;x.beginPath();x.arc(a,b,3.6,0,7);x.fill()},it=px=>'italic '+px+"px 'Times New Roman', Times, serif";
 const res=(a,y1,y2,lab,side)=>{x.fillStyle='#fff';x.strokeStyle=W;x.lineWidth=2.2;x.fillRect(a-10,y1,20,y2-y1);x.strokeRect(a-10,y1,20,y2-y1);x.fillStyle=W;x.font=it(22);x.textAlign=side>0?'left':'right';x.fillText(lab,side>0?a+18:a-18,(y1+y2)/2+4)};
 const met=(a,b,kind)=>{const col=kind==='V'?'#e8711a':'#1f6fd1';x.fillStyle='#fff';x.strokeStyle=col;x.lineWidth=2.6;x.beginPath();x.arc(a,b,17,0,7);x.fill();x.stroke();x.fillStyle=col;x.font=it(20);x.textAlign='center';x.fillText(kind,a,b+7)};
 const src=(a,b)=>{x.strokeStyle=W;x.lineWidth=2.4;x.beginPath();x.moveTo(a-30,b);x.lineTo(a+30,b);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(a-11,b+14);x.lineTo(a+11,b+14);x.stroke();x.fillStyle=W;x.font=it(22);x.textAlign='right';x.fillText('V',a-34,b+12)};
 if(ser){const L=130,Rx=270,T=20,Bt=205;ln([[L,T],[L,118]]);ln([[L,132],[L,Bt],[Rx,Bt],[Rx,185]]);src(L,118);ln([[L,T],[188,T]]);met(205,T,'A');ln([[222,T],[Rx,T],[Rx,35]]);ln([[Rx,95],[Rx,125]]);res(Rx,35,95,'R₁',-1);res(Rx,125,185,'R₂',-1);
  const VX=338,[na,nb]={s0:[27,197],s1:[27,110],s2:[110,197]}[k],vy=(na+nb)/2;ln([[Rx,na],[VX,na],[VX,vy-17]]);ln([[VX,vy+17],[VX,nb],[Rx,nb]]);met(VX,vy,'V');dot(Rx,na);dot(Rx,nb)}
 else{const L=74,T=20,Bt=205,X3=186,X4=246,VX=312,vm=(T+Bt)/2;ln([[L,T],[L,118]]);ln([[L,132],[L,Bt]]);src(L,118);ln([[X4,T],[VX,T],[VX,vm-17]]);ln([[VX,vm+17],[VX,Bt],[X4,Bt]]);met(VX,vm,'V');dot(X4,T);dot(X4,Bt);
  if(k==='p0'){ln([[L,T],[112,T]]);met(129,T,'A');ln([[146,T],[X4,T]])}else ln([[L,T],[X4,T]]);dot(X3,T);
  for(const [a,key,lab,sd] of[[X3,'p3','R₃',-1],[X4,'p4','R₄',1]]){if(k===key){ln([[a,T],[a,38]]);met(a,55,'A');ln([[a,72],[a,95]])}else ln([[a,T],[a,95]]);res(a,95,155,lab,sd);ln([[a,155],[a,Bt]])}ln([[X4,Bt],[L,Bt]]);dot(X3,Bt)}}
// Si al mover la vista algún aparato queda bajo la ventanita del esquema, esta se vuelve casi transparente y deja ver el montaje
const OCC={l:null,t:0,h:0,r:new THREE.Raycaster(),v:V3(),n:new THREE.Vector2(),k:''};OCC.r.layers.set(0);
function tapaE(){OCC.t=performance.now();const el=SCH.el,b=cv.getBoundingClientRect(),r=el.getBoundingClientRect();if(!b.width||!r.width)return;camSet();CAM.updateMatrixWorld();const x0=(r.left-b.left)/b.width*2-1,x1=(r.right-b.left)/b.width*2-1,y1=1-(r.top-b.top)/b.height*2,y0=1-(r.bottom-b.top)/b.height*2,v=OCC.v;let hit=false;
 for(const k of VE.V){const L=VE.ca[k];if(hit||!L)continue;for(let i=0;i<=NPC;i+=3){v.copy(L[i]).project(CAM);if(v.z<1&&v.x>x0&&v.x<x1&&v.y>y0&&v.y<y1){hit=true;break}}}
 if(!hit){if(!OCC.l)OCC.l=PICK.filter(q=>{for(let o=q;o;o=o.parent)if(!o.visible)return false;return q.layers.mask&1&&q.userData.k});for(let i=0;i<7&&!hit;i++)for(let j=0;j<5&&!hit;j++){OCC.n.set(x0+(x1-x0)*(i+.5)/7,y0+(y1-y0)*(j+.5)/5);OCC.r.setFromCamera(OCC.n,CAM);if(OCC.r.intersectObjects(OCC.l,false).length)hit=true}}el.classList.toggle('dim',hit)}
setInterval(()=>{const k=[az,el,dist,TG.x,TG.y,TG.z,box.clientWidth,box.clientHeight].map(v=>v.toFixed(4)).join()+(OCC.l?'':'*');if(k!==OCC.k&&!document.hidden){OCC.k=k;tapaE()}},140);
/* ================= corriente y potencial (vista añadida) ================= */
const HC={c:{}},COR=corrientes(HC,CK),AUX=new THREE.Group();AUX.visible=false;SC.add(AUX);
// Dentro de la placa la corriente sigue las líneas negras de cada isla y atraviesa las piezas: tubitos finos con los mismos destellos. Uno por tramo, con la intensidad que lleva
const FLS=[],FLV='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',FLF='uniform float uF,uL,uA,uO;varying vec2 vU;void main(){float p=fract((uO+vU.x*uL-uF)/.046),a=pow(max(0.,sin(3.14159*p)),2.6);gl_FragColor=vec4(mix(vec3(1.,.62,.12),vec3(1.,.97,.80),uA),a*(.45+.55*uA));}';
const PLB=(i,j)=>V3(plaX(i),PLM.h+.0011,plaZ(j)).applyMatrix4(PLA.W);
function tramo(P,r,I,o0){const c=new THREE.CurvePath();let L=0;for(let i=1;i<P.length;i++){const d=P[i].distanceTo(P[i-1]);if(d<1e-5)continue;c.add(new THREE.LineCurve3(P[i-1],P[i]));L+=d}if(!c.curves.length)return o0;const k=Math.min(1,Math.sqrt(Math.abs(I)/.06)),m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uF:{value:0},uL:{value:L},uA:{value:.30+.55*k},uO:{value:o0}},vertexShader:FLV,fragmentShader:FLF}),q=augN(new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(6,Math.round(L/.0025)),r,8,false),m));q.renderOrder=7;AUX.add(q);FLS.push({q,m,k});return o0+L}
// por una isla, de un borne a otro: primero por la fila del de salida y luego por la columna del de llegada
const isla=(a,b)=>[PLB(a[0],a[1]),PLB(b[0],a[1]),PLB(b[0],b[1])];
// Potencial: cada isla con algo conectado se tiñe según su potencial, de azul (el del − de la fuente) a rojo (el del +). Las islas unidas por un puente salen del mismo color
const ISL={},TIN={};{const al=canvasTex(128,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();x.moveTo(27,4);x.arcTo(124,4,124,124,23);x.arcTo(124,124,4,124,23);x.arcTo(4,124,4,4,23);x.arcTo(4,4,124,4,23);x.closePath();x.fill()});for(let c=0;c<4;c++)for(let r=0;r<3;r++){const m=augN(new THREE.Mesh(new THREE.PlaneGeometry(2*PLP+.0150,2*PLP+.0150).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:al,transparent:true,opacity:.34,depthWrite:false,toneMapped:false})));m.userData.p=[plaX(3*c+1),PLM.h+.0005,plaZ(3*r+1)];m.renderOrder=5;m.visible=false;AUX.add(m);ISL['c'+c+'r'+r]=m}
 for(const k of CK){const m=augN(new THREE.Mesh(CB[k].H.B.casters[0].geometry,new THREE.MeshBasicMaterial({transparent:true,opacity:.30,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6})));m.frustumCulled=false;m.renderOrder=6;m.visible=false;AUX.add(m);TIN[k]=m}}
const PCOL=['#5b8fe0','#a582c8','#e2705c'].map(lin),pinta_=(t,o)=>{t=cl(t,0,1);return t<.5?o.copy(PCOL[0]).lerp(PCOL[1],t*2):o.copy(PCOL[1]).lerp(PCOL[2],t*2-1)};
let AUK='';function augSync(){AUX.visible=AUGON;if(!AUGON){COR.anda(false,0);AUK='';invalidate();return}
 const F=MT(),R=S.part?null:resuelve(),L=R?null:solve(),V0=S.on?Math.max(S.u[0],1e-6):1,Ic=R?R.Ic:Object.fromEntries(Object.keys(CFG[cfgKey()][1]).map(k=>[k,k==='r0'?L.I:k==='b0'?-L.I:k==='r1'||k==='r2'?L.Ia:0])),Ip=R?R.Ip:Object.fromEntries(F.pz.map((q,i)=>[i,!q.at?0:S.part===1?L.I:{R3:L.I3,L3:L.I3,R4:L.I4,L4:L.I4,BK:L.I4,BF:L.I4}[PZ[i].k]])),mano=ARR&&ARR.mv?ARR:null;
 for(const k of CK){HC.c[k]=CB[k].H.c[k];const [a,b]=F.e[k],I=Ic[k]||0,vi=VE.V.has(k)&&!(mano&&mano.k===k),co=vi&&Math.abs(I)>1e-6;COR.set(k,co?I/.06:0);const n=esB(a)?nudo(a):esB(b)?nudo(b):null,t=TIN[k];t.visible=!!(vi&&n&&!co&&(R?R.vivo.has(n):true));if(t.visible)pinta_((R?R.V(n):n==='M1:V'?L.nudos[nudo(b)]:n==='M1:COM'?L.nudos[nudo(b)]:0)/V0,t.material.color)}COR.pon();
 const T={},add=(at,i)=>{if(at[0]!=='B'||Math.abs(i)<1e-6)return;const t=at.split(':'),n=nudo(at);(T[n]=T[n]||[]).push({p:[+t[1],+t[2]],i})},con={};F.pz.forEach((q,i)=>{if(!q.at||mano&&mano.i===i)return;const A='B:'+q.at[0]+':'+q.at[1],B='B:'+q.at[2]+':'+q.at[3];con[nudo(A)]=con[nudo(B)]=1;add(A,-(Ip[i]||0));add(B,Ip[i]||0)});
 for(const k of CK){const [a,b]=F.e[k];for(const e of[a,b])if(esB(e))con[nudo(e)]=1;if(esB(a)&&esB(b)&&!(mano&&mano.k===k)){add(a,-(Ic[k]||0));add(b,Ic[k]||0)}}
 for(const k in ISL){const m=ISL[k],on=!!con[k]&&(R?R.vivo.has(k):L.nudos[k]!==undefined);m.visible=on;if(on){const p=V3(...m.userData.p).applyMatrix4(PLA.W);m.position.copy(p);m.rotation.y=PLA.g.rotation.y;pinta_((R?R.V(k):L.nudos[k])/V0,m.material.color)}}
 const ky=JSON.stringify([T,Ip,LK]);if(ky!==AUK){AUK=ky;for(const f of FLS){AUX.remove(f.q);f.q.geometry.dispose();f.m.dispose()}FLS.length=0;
  for(const n in T){const a=T[n].filter(q=>q.i>0).map(q=>({...q})).sort((p,q)=>q.i-p.i),b=T[n].filter(q=>q.i<0).map(q=>({p:q.p,i:-q.i})).sort((p,q)=>q.i-p.i);let u=0,v=0;while(u<a.length&&v<b.length){const m=Math.min(a[u].i,b[v].i);if(m>1e-6)tramo(isla(a[u].p,b[v].p),.0011,m,0);a[u].i-=m;b[v].i-=m;if(a[u].i<=1e-9)u++;if(b[v].i<=1e-9)v++}}
  F.pz.forEach((q,i)=>{const I=Ip[i];if(!q.at||!I||Math.abs(I)<1e-6||mano&&mano.i===i)return;const m=mul(PLA.W,MX((plaX(q.at[0])+plaX(q.at[2]))/2,PLM.h+.0004,(plaZ(q.at[1])+plaZ(q.at[3]))/2,0,q.at[1]===q.at[3]?0:Math.PI/2)),t=PZ[i].t,P=(t?[[[-.0095,0],[-.0095,.0100],[-.0098,.0160],[-.0094,.0215],[-.0076,.0238],[-.0064,.0238]],[[-.0064,.0238],[.0064,.0238]],[[.0064,.0238],[.0076,.0238],[.0094,.0215],[.0098,.0160],[.0095,.0100],[.0095,0]]]:[[[-.0095,0],[-.0095,.0140],[-.0086,.0196],[-.0050,.0226],[0,.0232],[.0050,.0226],[.0086,.0196],[.0095,.0140],[.0095,0]]]).map(l=>l.map(p=>hacia(m,p[0],p[1],0))),Q=I>0?P:P.map(l=>l.slice().reverse()).reverse();let o=0;Q.forEach((l,j)=>{o=tramo(l,t&&j===1?.0033:t?.0008:.0011,Math.abs(I),o)})})}
 invalidate()}
/* ================= lo que suena ================= */
SON.capa('fu',{osc:[[100,.56],[200,.36],[300,.15],[500,.05]],g:.015,p:()=>FU.cen()});function zumba(){SON.pon('fu',S.on?1:0,1,.05)} // el zumbido del transformador
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
function setU(i,v){const K=[FU.V,FU.A][i];v=cl(v,0,K.v1);if(v===S.u[i])return;SON.gira(FU.cen(),(v-S.u[i])/K.v1);S.u[i]=v;K.pon(v);mide();if(AUGON)augSync();sig()}
function enchufa(){S.on=!S.on;FU.pon(S.on);SON.palanca(FU.cen(),.8);mide();if(AUGON)augSync();sig()}
function setDial(i,id){if(S.m[i].d===id)return;const dc=POL[i].p().i===podP(POL[i].mod,id).i;S.m[i].d=id;POL[i].set(id);if(dc)SON.tecla(POL[i].g.position,1.2);else SON.muesca(POL[i].g.position,.7,1.4);mide();sig()}
function enciende(i){S.m[i].on=!S.m[i].on;POL[i].enc(S.m[i].on);SON.boton(POL[i].g.position,.8);mide();sig()}
/* ----- aviso de fusible fundido, sobre la pantalla del polímetro al que le ha pasado y en su recuadro: una placa roja que parpadea ----- */
const FUA=POL.map(o=>{const [x,y,w,h]=o.q.lcd,t=canvasTex(512,216,(c,W,H)=>{c.fillStyle='#d0302a';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='alphabetic';c.font='800 80px '+FONT;c.fillText('FUSIBLE',W/2,96);c.fillText('FUNDIDO',W/2,184)}),m=augN(new THREE.Mesh(new THREE.PlaneGeometry(w+.0004,h+.0004),new THREE.MeshBasicMaterial({map:t,toneMapped:false})));m.applyMatrix4(mul(o.F,MX(x,y,.0008)));m.visible=false;o.g.add(m);return m});
let FUT=0;function fusibles(){const L=S.m.map(m=>!S.part&&!m.fu),on=L.some(Boolean),b=$('#fuseBtn');if(b)b.hidden=!on;const pon=v=>{FUA.forEach((m,i)=>m.visible=L[i]&&v);FUD.forEach((d,i)=>d.style.visibility=L[i]&&v?'':'hidden');invalidate()};clearInterval(FUT);FUT=0;pon(true);if(on){let v=true;FUT=setInterval(()=>{if(document.hidden)return;v=!v;pon(v)},480)}}
function cambiaF(){HIST.push(foto_());S.m.forEach(m=>m.fu=true);SOL=null;SON.enchufa(M1.g.position,.6);fusibles();mide();if(AUGON)augSync();sig()}
/* ----- rótulos de la mesa: qué mide cada polímetro ----- */
function pista(){const k=S.part?cfgKey():'';RT[0].pon(...(!S.part?['MULTÍMETRO 1','']:k==='p0'?['INTENSIDAD TOTAL','I_a_s_o_c, en miliamperios']:k==='p3'?['INTENSIDAD POR R_3','I_3, en miliamperios']:k==='p4'?['INTENSIDAD POR R_4','I_4, en miliamperios']:['INTENSIDAD','I, en miliamperios']));RT[1].pon(...(!S.part?['MULTÍMETRO 2','']:k==='s0'?['TENSIÓN DE LA ASOCIACIÓN','V_a_s_o_c, en voltios']:k==='s1'?['TENSIÓN EN R_1','V_1, en voltios']:k==='s2'?['TENSIÓN EN R_2','V_2, en voltios']:['TENSIÓN','V, en voltios']))}
/* ================= disposición ================= */
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['fu',FU],['pla',PLA],['m1',M1],['m2',M2]])o.sit(...L[k]);bornes();obstaculos();POL.forEach((o,i)=>{const p=hacia(o.W,0,0,L.rt);RT[i].position.set(p.x,.0003,p.z);RT[i].rotation.y=o.g.rotation.y});for(const [R,q] of[[RTC,L.rc],[RTP,L.rp]])R.forEach((r,i)=>{if(q)r.position.set(q[0],.0003,q[1]+i*.0082)});RTI.position.set(L.ri[0],.0003,L.ri[1]);arma(false);if(AUGON)augSync()}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[0,.60],T:[0,.74],P:[0,.54]};
function applyState(){SOL=null;[FU.V,FU.A].forEach((v,i)=>v.pon(S.u[i]));FU.pon(S.on);POL.forEach((o,i)=>{o.set(S.m[i].d);o.enc(S.m[i].on)});if(LK)arma(false);esquema();fusibles();cabecera();mide();if(AUGON)augSync();invalidate()}
function paso(dt){let r=anda(dt);if(lleva(dt))r=true;if(r)contacto();if(AUGON){if(r)COR.pon();if(COR.anda(true,dt))r=true;for(const f of FLS){f.m.uniforms.uF.value=(f.m.uniforms.uF.value+.085*f.k*dt)%.046;r=true}}return r}
function reinicio(){S=initState();SOL=null;HIST.length=0;applyState();mcSync()}
function irA(p){if(p===S.part||ARR)return;S.part=p;SOL=null;arma(false);SON.enchufa(PLA.cen(),.7);esquema();fusibles();cabecera();mide();if(AUGON)augSync();BAKE.request();sig()}
// dentro de una parte, cambia dónde está enchufado el polímetro: se ven moverse los cables
function mideEn(f){const a=new Set(Object.entries(montado(cfgKey()).e).flatMap(([k,q])=>q[0]?[k+q]:[]));f();SON.saca(PLA.cen(),.8);arma(true,()=>{SON.enchufa(PLA.cen(),.9)});esquema();cabecera();mide();if(AUGON)augSync();sig()}
const AT=/^(S:[pn]|M[01]:(10A|mA|COM|V)|B:(\d|1[01]):[0-8]|T:-?[\d.]+:-?[\d.]+)$/;
function sesLoad(s,x,f){if(!Array.isArray(x.g)||x.g.length!==2||!x.g.every(isFinite))return;LAB={g:x.g.map(Number)};const i=initState(),n=(k,b)=>Math.round(f(k,0,b,0)),F=libre0(),o=s.F||{};if(Array.isArray(o.pz)&&o.pz.length===PZ.length)o.pz.forEach((q,j)=>{const a=q&&q.at;F.pz[j]={h:!(q&&q.h===false),at:Array.isArray(a)&&a.length===4&&a.every(Number.isInteger)&&a[0]>=0&&a[1]>=0&&a[2]<=11&&a[3]<=8&&a[2]-a[0]+a[3]-a[1]===1&&a[2]>=a[0]&&a[3]>=a[1]?a:null}});for(const k of CK){const q=(o.e||{})[k];if(Array.isArray(q)&&q.length===2)F.e[k]=q.map(a=>typeof a==='string'&&AT.test(a)?a:null);if(!esB(F.e[k][0])&&!esB(F.e[k][1]))F.e[k]=[null,null]}if(o.q)for(const k in o.q)if(isFinite(o.q[k]))F.q[k]=+o.q[k];F.n=isFinite(o.n)?+o.n:0;
 S={part:n('part',2),vm:n('vm',2),am:n('am',2),fs:n('fs',1),fv:n('fv',2),fa:n('fa',2),F,on:s.on!==false,u:[0,1].map(k=>Array.isArray(s.u)&&isFinite(s.u[k])?cl(+s.u[k],0,[FU.V,FU.A][k].v1):i.u[k]),m:[0,1].map(k=>{const q=(s.m||[])[k]||{};return {on:q.on!==false,d:podP('na',q.d)?q.d:i.m[k].d,fu:q.fu!==false}})};SOL=null}
const KEYS={cl:{grab(h,e){const q=h.object.userData.cl;return S.part||!q||AN&&AN.t<.05?null:coge({t:'cl',k:q[0],e:q[1]},e)},dbl:false},ca:{},pz:{grab(h,e){return S.part?null:coge({t:'pz',i:h.object.userData.pz},e)},dbl:false},pla:{dbl:()=>[hacia(PLA.W,0,PLM.h,0),TALL?.62:.44,0,1.0]},fu:{dbl:()=>FU.vista()},fus:{tap:enchufa,dbl:()=>FU.detras(),des:1}};
tag(PLA.B,'pla');tag(FU.B,'fu');tag(FU.SW,'fus');PZ.forEach((p,i)=>{tag(p.B,'pz');for(const q of p.B.casters)q.userData.pz=i});for(const k of CK){CB[k].D.forEach((d,e)=>{tag(d.B,'cl');for(const q of d.B.casters)q.userData.cl=[k,e]});tag(CB[k].H.B,'ca');for(const q of CB[k].H.B.casters)q.userData.ca=k}
{const e=new THREE.Mesh(new THREE.PlaneGeometry(.0280,.0200),new THREE.MeshBasicMaterial({visible:false}));e.applyMatrix4(mul(FU.F,MX(0,0,-F12.D,0,Math.PI),MX(FU.SW.sit[0],FU.SW.sit[1],.0060)));e.userData={pick:true,k:'fus',noFit:true,noFis:true};FU.g.add(e)}
[['fv',FU.V,0,.05,1],['fa',FU.A,1,.01,.25]].forEach(([k,V,i,p,r])=>mandoK(k,V,{get:()=>S.u[i],set:v=>setU(i,v),p,r},()=>FU.vista()));
POL.forEach((o,i)=>polK(o,id=>setDial(i,id),()=>enciende(i)));
const HLG={fv:[FU.V.B]};
// Las tres pestañas tienen el mismo encuadre: cuenta lo que hay en la mesa al abrir «Móntalo tú mismo»; las piezas y los cables que se mueven no lo cambian
{const f=(w,h,d,g,x,y,z)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial());q.layers.set(7);q.position.set(x,y,z);q.userData.noFis=true;q.raycast=()=>{};g.add(q);return q};for(const g of[...PZ.map(p=>p.g),...CK.flatMap(k=>[...CB[k].D.map(d=>d.g),CB[k].H.B.g])])g.userData.noFit=true;
 const a=f(1,.0176,1,SC,0,0,0),b=f(1,.0100,1,SC,0,0,0),ra=f(.098,.0010,.030,SC,0,0,0),rb=f(.074,.0010,.030,SC,0,0,0),r=(q,L,k,w,z0,z1,h)=>{const [x,z,dx,dz,n]=L,m=Math.ceil(k/n);q.scale.set((n-1)*dx+w,1,(m-1)*dz+z1-z0);q.position.set(x+(n-1)*dx/2,h/2,z+(m-1)*dz/2+(z0+z1)/2)},l0=layout;layout=function(){l0();const L=LAY[LK];r(a,L.pk,8,.038,-.020,.034,.0176);r(b,L.ck,4,.042,-.020,.096+(L.ck[5]||0),.010);ra.visible=rb.visible=ROT();if(L.rc){ra.position.set(L.rp[0],.0005,L.rp[1]+.004);rb.position.set(L.rc[0],.0005,L.rc[1]+.004)}}}
/* ================= lecturas ================= */
const FUD=[],fig=(a,b,o)=>{const g=document.createElement('figure');g.innerHTML='<div class="lw"></div><figcaption><span class="q0">'+a+'</span><span class="q1">'+b+'</span></figcaption>';const w=g.firstChild,d=document.createElement('div');d.className='fund';d.textContent='FUSIBLE FUNDIDO';d.style.visibility='hidden';w.append(o.L.dom(),d);FUD.push(d);return g},PIN=mkPin('pinL','','Pantallas de los polímetros',{cls:'lect fix lcds'});
PIN.el.append(fig('Multímetro 1','Amperímetro',M1),fig('Multímetro 2','Voltímetro',M2));ventanitas(PIN,{port:['vbe','vfi','viz'],movil:['vfi']});
/* ================= cabecera ================= */
// Tres partes y, según la que sea, qué esquema se consulta y dónde mide el polímetro que se mueve
const CAB=(()=>{const T=document.createElement('div'),Q=document.createElement('div');T.className='tabs';T.id='ptabs';T.setAttribute('role','tablist');Q.className='sub';Q.id='sub';Q.innerHTML='<span id="sublab"></span><div class="tabs" id="subtabs"></div><span id="sublab2"></span><div class="tabs" id="subtabs2"></div>';const B=['Móntalo tú mismo','Parte I<span class="tl">: serie</span>','Parte II<span class="tl">: paralelo</span>'].map((t,i)=>{const b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');b.innerHTML=t;b.onclick=()=>irA(i);T.appendChild(b);return b});document.querySelector('header h1').after(T,Q);return {T,Q,B}})();
function cabecera(){document.body.dataset.part=S.part;CAB.B.forEach((b,i)=>{b.classList.toggle('on',i===S.part);b.setAttribute('aria-selected',i===S.part)});const ll=(id,L,c,go)=>{const e=$(id);e.innerHTML='';L.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='tab'+(i===c?' on':'');b.innerHTML=t;b.onclick=()=>{if(i!==c)go(i)};e.appendChild(b)})},fr=!S.part,z='<sub class="z">1</sub>',mas=(a,b)=>a+'<span class="lg">'+b+'</span><span class="sh">.</span>'+z;$('#sublab2').hidden=$('#subtabs2').hidden=!fr;
 if(fr){const otra=()=>{SON.tecla(null,.6);esquema();cabecera()};$('#sublab').textContent='Esquema';ll('#subtabs',['serie'+z,mas('paral','elo')],S.fs,i=>{S.fs=i;otra()});$('#sublab2').innerHTML='<span class="lg">Mide </span>'+(S.fs?'<i>I</i>':'<i>V</i>')+' en';ll('#subtabs2',S.fs?['común'+z,'R<sub>3</sub>','R<sub>4</sub>']:[mas('asoc','iación'),'R<sub>1</sub>','R<sub>2</sub>'],S.fs?S.fa:S.fv,i=>{if(S.fs)S.fa=i;else S.fv=i;otra()})}
 else{$('#sublab').innerHTML=S.part===1?'Voltímetro en':'Amperímetro en la rama';ll('#subtabs',S.part===1?[mas('asoc','iación'),'R<sub>1</sub>','R<sub>2</sub>']:['común'+z,'R<sub>3</sub>','R<sub>4</sub>'],S.part===1?S.vm:S.am,i=>mideEn(()=>{if(S.part===1)S.vm=i;else S.am=i}))}ajustaC()}
// si la cabecera no cabe en el ancho de la ventana, se compacta por pasos
function ajustaC(){const h=document.querySelector('header'),e=document.querySelector('.encb');if(!h)return;h.classList.remove('c1','c2','c3','c4','c5','c6');if(e)e.classList.remove('cmp');if(PM())return;const no=()=>h.scrollWidth>h.clientWidth+1||document.documentElement.scrollWidth>document.documentElement.clientWidth+1;for(const k of['c1','c2','c3','c4','c5','c6']){if(!no())break;h.classList.add(k);if(k==='c1'&&e)e.classList.add('cmp')}}
addEventListener('resize',()=>requestAnimationFrame(ajustaC));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ajustaC);
{const b=document.createElement('button');b.type='button';b.className='vbtn';b.id='undoBtn';b.setAttribute('aria-label','Deshacer la última acción');b.title='Deshacer la última acción (Ctrl+Z)';b.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.2 L2.6 6.4 L6 9.6 M2.9 6.4 H9.4 a3.6 3.6 0 0 1 0 7.2 H6.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';$('#rstBtn').after(b);b.onclick=vuelveMov;MC.push(()=>{b.style.visibility=S.part?'hidden':'';b.disabled=!HIST.length});document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&(e.key==='z'||e.key==='Z')&&!S.part){e.preventDefault();vuelveMov()}});
 const f=document.createElement('button');f.type='button';f.className='fbtn';f.id='fuseBtn';f.hidden=true;f.textContent='Fusible de mA fundido · Cambiar fusible';f.onclick=cambiaF;box.parentNode.appendChild(f)}
/* ================= panel ================= */
mcSl(()=>({l:()=>'Tensión<span class="lg"> fuente</span>',n:'Tensión de la fuente',a:0,b:12,s:.01,f:.05,g:()=>S.u[0],w:v=>setU(0,v),hl:'fv'}));
polB([['<span class="q0">Multímetro 1</span><span class="q1">Amperímetro</span>',M1,'<span class="q0">Mult. 1</span><span class="q1">A</span>'],['<span class="q0">Multímetro 2</span><span class="q1">Voltímetro</span>',M2,'<span class="q0">Mult. 2</span><span class="q1">V</span>']]);
const API={COR,FU,PLA,M1,M2,PZ,CB,CK,BOR,VE,RES,HIST,solve,resuelve,red,ohmio,mide,setU,enchufa,setDial,enciende,irA,mideEn,montado,plan,arma,deshaz:vuelveMov,cambiaF,layout,LAY,OBS:()=>OBS,ARR:()=>ARR,AN:()=>AN,enSc,sale,setF:F=>{S.F=F;SOL=null;arma(false);fusibles();mide();if(AUGON)augSync();mcSync()},NOW:()=>S.part?solve():resuelve()};

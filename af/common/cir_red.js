/* ================= la red de seis resistencias de Thévenin y de máxima potencia ================= */
// Es el circuito dibujado en la ficha, puesto en la placa de inserción igual que en el dibujo: V₀ a la izquierda, A a la derecha y B, el hilo de abajo, en la tira larga de delante. Usa cir_base.js, cir_pla.js y emo_aug.js
/* ----- los nudos: V₀ es la columna 34; M, donde se juntan R₁, R₂ y R₃, la 41; A, la 48 y la 54, unidas por un puente; B, la tira larga ----- */
const RDX=u=>(u-29.5)*PI.p,RDZ=PI.zt[0]; // agujero u (0…59) de la tira larga de delante, en la fila de dentro
const rdA=q=>typeof q==='number'?V3(RDX(q),PI.H,RDZ):V3(PI.x(parseInt(q)),PI.H,PI.z(q.slice(-1))); // '41f': columna y fila; 47: agujero de la tira larga
const RDH=[['34h','41h'],['41f',40],['41g','48g'],['34i','48i'],['48f',47],['54f',53]]; // los dos agujeros de cada resistencia
const RDV=[1000,1500,2200,3300,4700,6800,10000]; // las que hay para elegir (Ω)
const RDN={r:'34j',v:'34g',w:'34f',a:'54j',b:31,k:59}; // hilos cortos donde muerden las pinzas: la de la fuente (r) y la del polímetro (v) en V₀; la del polímetro en A (a); la de la fuente (b) y la del polímetro (k) en B. w: donde entra el cable que sustituye a la fuente
/* ----- física: tensiones de los nudos y corrientes. R: las seis; E: tensión entre V₀ y B; RL: lo que se conecta entre A y B; G: fuente de corriente entre B y A (la del óhmetro) ----- */
function rdRes(R,E,RL,G=0){const g=R.map(r=>1/r),a=g[0]+g[1]+g[2],b=g[2],c=g[2]+g[3]+g[4]+g[5]+1/RL,p=E*g[0],q=E*g[3]+G,D=a*c-b*b,M=(p*c+b*q)/D,A=(a*q+b*p)/D,I=[(E-M)*g[0],M*g[1],(M-A)*g[2],(E-A)*g[3],A*g[4],A*g[5]];return {M,A,I,I0:I[0]+I[3],IL:A/RL}}
const rdTh=R=>1/(1/R[3]+1/R[4]+1/R[5]+1/(R[2]+R[0]*R[1]/(R[0]+R[1]))); // resistencia entre A y B con V₀ unido a B
/* ================= piezas que se cambian de sitio ================= */
// Postura de una pieza: p, dónde; q, girada cómo; s, media separación de las patillas (en las resistencias); v, por dónde pasa en la mesa su cable (en las pinzas)
const rdPo=(m,s=0)=>{const p=V3(),q=new THREE.Quaternion();m.decompose(p,q,V3());return {p,q,s}};
// Vuelos: la pieza sale por donde entró, cruza por el aire y entra en su sitio nuevo. o: d, espera; T, lo que dura; h, altura; ea, eb: por dónde sale y por dónde entra; l: cuánto se aparta hacia un lado a medio camino, y g: entre qué partes de él se gira, para no atravesar otra pieza; ini, fin: lo que pasa al salir y al llegar
const rdVu=()=>{const L=new Map(),e=t=>t*t*(3-2*t),mez=(a,b,w)=>a&&b&&a.length===b.length?a.map((p,i)=>p.map((x,j)=>x+(b[i][j]-x)*w)):w<.5?a:b;return {L,get n(){return L.size},
 va(k,z,b,o={}){const a=z.cur,q=L.get(k);L.set(k,{z,a:{p:a.p.clone(),q:a.q.clone(),s:a.s,v:a.v},b,t:-(o.d||0),T:o.T||.75,h:o.h??.030,ea:q&&q.i?V3():o.ea||V3(0,.014,0),eb:o.eb||V3(0,.014,0),l:o.l,g:o.g,ini:q&&q.i?null:o.ini,fin:o.fin,i:0})},
 anda(dt){if(!L.size)return false;for(const [k,v] of [...L]){v.t+=dt;if(v.t<0)continue;if(!v.i){v.i=1;if(v.ini)v.ini()}const u=Math.min(1,v.t/v.T),{a,b,ea,eb}=v,P={p:V3(),q:a.q.clone(),s:a.s,v:mez(a.v,b.v,e(u))};
  if(u<.22)P.p.copy(a.p).addScaledVector(ea,e(u/.22));else if(u<.76){const w=e((u-.22)/.54);P.p.copy(a.p).add(ea).lerp(b.p.clone().add(eb),w);P.p.y+=v.h*Math.sin(Math.PI*w);if(v.l)P.p.addScaledVector(v.l,Math.sin(Math.PI*w));P.q.slerp(b.q,v.g?cl((w-v.g[0])/(v.g[1]-v.g[0]),0,1):w);P.s=a.s+(b.s-a.s)*w}else{P.p.copy(b.p).addScaledVector(eb,1-e((u-.76)/.24));P.q.copy(b.q);P.s=b.s}
  v.z.pon(u<1?P:b);if(u>=1){L.delete(k);if(v.fin)v.fin()}}return true},
 ya(){for(const [k,v] of [...L]){v.z.pon(v.b);L.delete(k)}}}};
/* ----- resistencia suelta. El eje x va a lo largo del cuerpo; las patillas bajan a ±s, y se abren o se cierran según dónde se ponga ----- */
const RDL=.0084,RDS=.0100; // del eje del cuerpo a la punta de las patillas; media separación con la que se dibuja
function rdResis(RES,i){const B=new Cuerpo(null,{mov:true}),g=B.g,D=PIRD[i%6],T=PIRL/2+.0003;RES.pone(B,i,MX(),RDS,0,-RDL,0);B.done();const me=B.casters.find(q=>q.material===piHi),A=me.geometry.attributes.position,a0=A.array.slice();let s0=RDS;
 const abre=s=>{if(Math.abs(s-s0)<1e-7)return;s0=s;const d=s-RDS,a=A.array;for(let k=0;k<a.length;k+=3)a[k]=a0[k]+(a0[k]>D+T?d:a0[k]<D-T?-d:0);A.needsUpdate=true;me.geometry.boundingBox=null;me.geometry.computeBoundingSphere();B.deforma(me);B.L.box=null};
 const z={B,g,cur:{p:V3(),q:new THREE.Quaternion(),s:RDS},pon(P){z.cur=P;g.position.copy(P.p);g.quaternion.copy(P.q);abre(P.s);g.updateMatrixWorld(true)}};
 for(const [r,ab] of[[.00108,()=>[[V3(D-T+.001,0,0),V3(D+T-.001,0,0)]]],[PIHR,()=>[[V3(-s0,0,0),V3(s0,0,0)],[V3(-s0,0,0),V3(-s0,-RDL,0)],[V3(s0,0,0),V3(s0,-RDL,0)]]]])PI.L.push({g,r,ab});return z}
// postura de la resistencia i en la placa (W: su matriz); con j, en los agujeros de la j. h: altura del cuerpo sobre la placa
const rdEn=(W,i,h=.0034)=>{const [a,b]=RDH[i].map(rdA),x=b.clone().sub(a),s=x.length()/2;x.normalize();const y=V3(0,1,0),m=new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a.add(b).multiplyScalar(.5).setY(PI.H+h));return rdPo(mul(W,m),s)};
/* ----- pinza de cocodrilo suelta. El eje z va de la boca al cable ----- */
function rdPinza(c,cam){const B=new Pieza(null,{mov:true}),g=B.g,e=coco(B,MX(),c,1);B.done();const z={B,g,cur:{p:V3(),q:new THREE.Quaternion(),s:0},pon(P){z.cur=P;g.position.copy(P.p);g.quaternion.copy(P.q);g.updateMatrixWorld(true);if(cam)cam()},sal:()=>({p:e.p.clone().applyMatrix4(g.matrixWorld),d:e.d.clone().transformDirection(g.matrixWorld),c})};return z}
// dirección de una pinza: a, hacia dónde queda el cable (0, hacia delante; positivo, a la derecha); e, cuánto sube
const rdDi=(a,e)=>[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)];
// pinza que muerde el hilo corto n de la placa, y pinza que descansa en la mesa
const rdMu=(W,n,a,e,h=.0056)=>{const p=rdA(RDN[n]);return rdPo(mul(W,ciEje([p.x,PI.H+h,p.z],rdDi(a,e))))},rdMe=(x,z,a)=>rdPo(ciEje([x,.0052,z],rdDi(a,0)));
/* ----- cable corto forrado, con las puntas peladas, para unir dos agujeros. El eje x va de una punta a otra ----- */
const rdPu=(B,m,s,mt,h=.0056,L=.0040)=>{B.push(m);piHilo(B,[[-s,.0011,0],[-s-.0002,h*.62,.0001],[-s*.72,h*1.02,-.0002],[0,h,.0003],[s*.70,h*.96,0],[s+.0002,h*.58,-.0001],[s,.0011,0]],.00066,mt,.0040);for(const k of[-1,1])piHilo(B,[[k*s,-L,0],[k*s,.0014,0]],PIHR);B.pop();return B};
// los cables de las pinzas, algo más apagados que los de clavija
{const m=(c,id)=>sinAz(mat(c,.54,0,{grain:.000010,gs:.02,cloud:.28,scr:.16,dust:.03,id}));CLC.oa=[COCV.b,m('#17498a','cxa')];CLC.oy=[COCV.y,m('#c79a16','cxy')]}
/* ================= la placa, con sus hilos cortos y el puente de A ================= */
function rdPlaca(k){const P=placaIns({k,mas(B){const y=PI.H;[['r',-.0004,-.0004],['v',.0005,.0002],['a',.0005,-.0004],['b',-.0004,.0005],['k',.0004,.0005]].forEach(([n,dx,dz])=>{const p=rdA(RDN[n]);piHilo(B,[[p.x,y-.004,p.z],[p.x,y+.0066,p.z],[p.x+dx,y+.0095,p.z+dz]],PIHR,piHi,.002)});
  const a=rdA('48h'),b=rdA('54h');rdPu(B,MX((a.x+b.x)/2,y,a.z),(b.x-a.x)/2,COCV.y)}});return P}
/* ================= lo que no se ve: qué agujeros están unidos por dentro ================= */
// Cada nudo, de un color: V₀, rojo; M, verde; A, amarillo; B, azul. En los colores de los cables que llegan a él
const RDK={V:'#d8301f',M:'#2c9a55',A:'#e39a00',B:'#1f6fc4'};
function rdNudos(P,o={}){const G=new THREE.Group();P.g.add(G);const m=c=>new THREE.MeshBasicMaterial({color:lin(c),transparent:true,opacity:.62,depthWrite:false,toneMapped:false}),bar=(x0,z0,x1,z1,c)=>{const w=.0011,s=new THREE.Shape(),L=Math.hypot(x1-x0,z1-z0);s.absarc(0,0,w,Math.PI,2*Math.PI,false);s.absarc(0,L,w,0,Math.PI,false);const q=augN(new THREE.Mesh(new THREE.ShapeGeometry(s,10),m(c)));q.material.side=THREE.DoubleSide;q.applyMatrix4(mul(MX(x0,PI.H+.00045,z0),MX(0,0,0,0,Math.atan2(x1-x0,z1-z0)),MX(0,0,0,Math.PI/2)));q.renderOrder=5;G.add(q);return q};
 const z0=PI.z('f'),z1=PI.z('j'),N={V:[],M:[],A:[]};for(const [c,k] of[[34,'V'],[41,'M'],[48,'A'],[54,'A']]){const q=bar(PI.x(c),z0,PI.x(c),z1,RDK[k]);if(N[k])N[k].push(q)}bar(RDX(31),RDZ,RDX(59),RDZ,RDK.B);
 N.V.push(letra(G,'V_0',[PI.x(34)-.0046,PI.H+.0135,PI.z('g')+.001],.0105,RDK.V));N.A.push(letra(G,'A',[PI.x(54)+.0060,PI.H+.0115,PI.z('g')],.0105,'#a86f00'));letra(G,'B',[RDX(56),PI.H+.0070,RDZ+.0062],.0105,RDK.B);
 // el nombre de cada resistencia, a su lado. G.ver(k): k, píxeles por metro; de lejos no caben y se quitan
 const L=[],LP=[];let vr=false,qu=null;const pinta=()=>L.forEach((l,i)=>{l.visible=vr&&(qu===null||qu===i);l.position.copy(LP[qu===i?5:i])});G.ver=k=>{const v=k*.0082>24;if(vr!==v){vr=v;pinta()}};
 // con el circuito montado, todo; con un componente suelto, solo sus dos nudos y, si es una resistencia, su nombre, en el sitio de la placa donde se mide (el de R6). m: la que se mide, o 6, la fuente
 G.parte=(p,m)=>{for(const q of N.V)q.visible=!!p||m===6;for(const q of N.A)q.visible=!!p||m<6;for(const q of N.M)q.visible=!!p;qu=p?null:m;pinta()};if(o.r)[[-.0025,'h',.0062],[.0046,'e',.004],[.0010,'g',.0066],[.0075,'j',-.0034],[.0046,'e',.004],[.0046,'e',.004]].forEach(([dx,f,dz],i)=>{const [a,b]=RDH[i].map(rdA);L.push(letra(G,'R_'+(i+1),[(a.x+b.x)/2+dx,PI.H+(i===3?.0070:.0040),(i%2&&i<4||i>3)&&i!==3?PI.z('c')+dz:PI.z(f)+dz],.0082,'#2c3742'));LP.push(L[i].position.clone())});
 G.visible=false;return G}
/* ================= la hoja con el dibujo del circuito ================= */
// La figura de la ficha, en una hoja de cir_hoj.js de ancho w (m). En ella se dejan las resistencias que no están puestas, cada una en su sitio del dibujo. HJ.r: centro de cada una (en las medidas de la hoja, 210 × 148,5, la y hacia abajo) y hacia dónde caen sus patillas (0, hacia delante; 1, a la izquierda; 2, hacia atrás)
const HJ={xV:27,xM:80,xA:136,xD:168,xT:190,t:39,y:67,z:121,c:94,r:[[53,67,0],[80,94,1],[108,67,0],[80,39,2],[136,94,1],[168,94,1]]};
function hojaTh(k,w){const u=w/210,O=hojaC(k,{w,fit:1,pinta(q){const {T,R,A,Y}=HOC,{xV,xM,xA,xD,xT,t,y,z,c}=HJ,g=1.6,G=2.3,l=12.5,p=q.pil(xV,c);esqTit(q);
  // los dos cables de la fuente; lo demás son las uniones de la placa
  q.ln(T,g,[xV,y],[xV,t],[xA,t],[xA,z]);q.ln(T,g,[xV,y],[xT,y]);q.ln(T,g,[xM,y],[xM,z]);q.ln(T,g,[xD,y],[xD,z]);q.ln(T,g,[xM,z],[xT,z]);q.ln(R,G,[xV,c-p],[xV,y]);q.ln(A,G,[xV,c+p],[xV,z],[xM,z]);
  for(const [a,b,e] of HJ.r){q.x.fillStyle='#fcfbf8';e===1?q.x.fillRect(a-5,b-11,10,22):q.x.fillRect(a-11,b-5,22,10);q.res(a,b,e===1,22,10)}
  for(const [a,b] of[[xV,y],[xM,y],[xA,y],[xD,y],[xM,z],[xA,z],[xD,z]])q.pu(a,b,1.7);q.pu(xT,y,2.6);q.pu(xT,z,2.6);
  q.le([['V','0']],xV+10,c+4,l,'left');[[53,y-10.4],[0],[108,y-10.4],[80,t+16.4]].forEach(([a,b],i)=>a&&q.le([['R',String(i+1)]],a,b,l));[[xM,'2'],[xA,'5'],[xD,'6']].forEach(([a,s])=>q.le([['R',s]],a+8,c+4,l,'left'));q.le([['A','',1]],xT+6,y+4.2,l,'left');q.le([['B','',1]],xT+6,z+4.2,l,'left')}});
 // postura de la resistencia i en su sitio del dibujo, tumbada: apoya en el cuerpo o en la punta de una patilla, según las ondas del papel
 O.en=(i,s)=>{const [a,b,c]=HJ.r[i],f=(c===2?1:-1)*(Math.PI/2-.105),x=(a-105)*u,z=(b-74.25)*u,k=c===1?-Math.PI/2:0,P=y=>mul(O.W,MX(x,y,z),MX(0,0,0,0,k),MX(0,0,0,f)),y=O.alto(x,z)+.00125/O.esc,m=P(y),n=O.W.clone().invert();let d=0;for(const e of[-s,s]){const p=V3(e,-RDL,0).applyMatrix4(m),q=p.clone().applyMatrix4(n);d=Math.max(d,O.alto(q.x,q.z)*O.esc+.00034-p.y)}return rdPo(P(y+d/O.esc),s)};return O}

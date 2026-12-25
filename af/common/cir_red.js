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
function rdNudos(P,o={}){const G=new THREE.Group();P.g.add(G);const m=c=>new THREE.MeshBasicMaterial({color:lin(c),transparent:true,opacity:.62,depthWrite:false,toneMapped:false}),bar=(x0,z0,x1,z1,c)=>{const w=.0011,s=new THREE.Shape(),L=Math.hypot(x1-x0,z1-z0);s.absarc(0,0,w,Math.PI,2*Math.PI,false);s.absarc(0,L,w,0,Math.PI,false);const q=augN(new THREE.Mesh(new THREE.ShapeGeometry(s,10),m(c)));q.material.side=THREE.DoubleSide;q.applyMatrix4(mul(MX(x0,PI.H+.00045,z0),MX(0,0,0,0,Math.atan2(x1-x0,z1-z0)),MX(0,0,0,Math.PI/2)));q.renderOrder=5;G.add(q)};
 const z0=PI.z('f'),z1=PI.z('j');for(const [c,k] of[[34,'V'],[41,'M'],[48,'A'],[54,'A']])bar(PI.x(c),z0,PI.x(c),z1,RDK[k]);bar(RDX(31),RDZ,RDX(59),RDZ,RDK.B);
 letra(G,'V_0',[PI.x(34)-.0046,PI.H+.0135,PI.z('g')+.001],.0105,RDK.V);letra(G,'A',[PI.x(54)+.0060,PI.H+.0115,PI.z('g')],.0105,'#a86f00');letra(G,'B',[RDX(56),PI.H+.0070,RDZ+.0062],.0105,RDK.B);
 // el nombre de cada resistencia, a su lado. G.ver(k): k, píxeles por metro; de lejos no caben y se quitan
 const L=[];G.ver=k=>{const v=k*.0082>24;if(L.length&&L[0].visible!==v)for(const l of L)l.visible=v};if(o.r)[[-.0025,'h',.0062],[.0046,'e',.004],[.0010,'g',.0066],[.0075,'j',-.0034],[.0046,'e',.004],[.0046,'e',.004]].forEach(([dx,f,dz],i)=>{const [a,b]=RDH[i].map(rdA);L.push(letra(G,'R_'+(i+1),[(a.x+b.x)/2+dx,PI.H+(i===3?.0070:.0040),(i%2&&i<4||i>3)&&i!==3?PI.z('c')+dz:PI.z(f)+dz],.0082,'#2c3742'))});
 G.visible=false;return G}
/* ================= la hoja con el dibujo del circuito ================= */
// Media cuartilla (148 × 105 mm) con la figura de la ficha. En ella se dejan las resistencias que no están puestas, cada una en su sitio del dibujo. HJ.r: centro de cada una (mm, y hacia arriba) y hacia dónde caen sus patillas (0, hacia delante; 1, a la izquierda; 2, hacia atrás)
const HJ={w:148,h:105,V:[-58,-9],yT:26,yM:6,yB:-32,xM:-18,xA:22,xD:45,xT:62,r:[[-38,6,0],[-18,-13,1],[1,6,0],[-18,26,2],[22,-13,1],[45,-13,1]]};
function hojaTh(k){const O=apa(k),B=O.B=new Cuerpo(O.g),K=COARSE?9:14,{w,h}=HJ,f=x=>{x.setTransform(K,0,0,K,0,0);x.fillStyle='#fbfaf6';x.fillRect(0,0,w,h);x.setTransform(K,0,0,K,w/2*K,h/2*K);const L=(...p)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],-q[1]));x.stroke()},pt=(a,b,r=1.0)=>{x.beginPath();x.arc(a,-b,r,0,7);x.fill()},T=(t,s,a,b,z,al='center')=>{x.textAlign=al;x.textBaseline='alphabetic';x.font='italic 400 '+z+'px "KaTeX_Math","Times New Roman",serif';const v=x.measureText(t).width;x.fillText(t,a,-b);if(s){const u=al==='center'?a+v/2:a+v;x.textAlign='left';x.font='400 '+z*.66+'px "KaTeX_Main","Times New Roman",serif';x.fillText(s,u+.2,-b+z*.17)}};
  x.fillStyle=x.strokeStyle='#23272c';x.lineWidth=.42;x.lineCap='butt';x.lineJoin='miter';const {V,yT,yM,yB,xM,xA,xD,xT}=HJ,xV=V[0];
  x.font='600 4.4px '+FONT;x.textAlign='left';x.fillText('Teorema de Thévenin',-w/2+9,-h/2+10.2);
  L([xV,V[1]+1.2],[xV,yT],[xA,yT],[xA,yB]);L([xV,yM],[xT,yM]);L([xM,yM],[xM,yB]);L([xD,yM],[xD,yB]);L([xV,V[1]-1.2],[xV,yB],[xT,yB]);
  // la fuente: la raya larga es el positivo
  L([xV-5.4,V[1]+1.2],[xV+5.4,V[1]+1.2]);x.lineWidth=1.3;L([xV-2.8,V[1]-1.2],[xV+2.8,V[1]-1.2]);x.lineWidth=.42;L([xV-5.2,V[1]+4.6],[xV-2.6,V[1]+4.6]);L([xV-3.9,V[1]+3.3],[xV-3.9,V[1]+5.9]);
  for(const [a,b,c] of HJ.r){const v=c===1,p=v?2.6:7.2,q=v?7.2:2.6;x.fillStyle='#fbfaf6';x.fillRect(a-p,-b-q,2*p,2*q);x.strokeRect(a-p,-b-q,2*p,2*q)}
  x.fillStyle='#23272c';for(const q of[[xV,yM],[xM,yM],[xA,yM],[xD,yM],[xM,yB],[xA,yB],[xD,yB]])pt(...q,.8);pt(xT,yM,1.25);pt(xT,yB,1.25);
  const z=7.4;T('V','0',xV-9.2,V[1]-6.4,z);T('R','1',-39.4,yM+5.6,z);T('R','2',xM+6.6,-15.2,z);T('R','3',-.4,yM+5.6,z);T('R','4',-19.4,yT-9.4,z);T('R','5',xA+6.6,-15.2,z);T('R','6',xD+6.6,-15.2,z);T('A','',xT+5.4,yM-2.4,z);T('B','',xT+5.4,yB-2.4,z);x.setTransform(1,0,0,1,0,0)};
 const t=canvasTex(w*K,h*K,c=>f(c));t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{f(t.image.getContext('2d'));t.needsUpdate=true});
 // el papel, con una esquina algo levantada
 const n=18,m=13,P=[],U=[],I=[],P2=[],al=(x,z)=>{const d=Math.max(0,(x*.8-z*.6-.0690)/.030);return .0005+.0052*d*d+.0004*Math.max(0,Math.sin(x*42+1)*Math.sin(z*36))};for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const X=(i/n-.5)*w/1000,Z=(j/m-.5)*h/1000,y=al(X,Z);P.push(X,y,Z);P2.push(X,y-.00012,Z);U.push(i/n,1-j/m)}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+1,c=a+m+1,d=c+1;I.push(a,b,c,b,d,c)}
 const g=geo(P,new Float32Array(P.length),I,U);g.computeVertexNormals();const g2=geo(P2,new Float32Array(P.length),I.slice().reverse(),U);g2.computeVertexNormals();B.add(g,mat('#ffffff',.86,0,{map:t,id:'hoja',dust:.02}));B.add(g2,mat('#f3f1ea',.88,0,{id:'hojr'}));B.done();
 // postura de la resistencia i en su sitio del dibujo, tumbada: apoya en el cuerpo y en la punta de las patillas
 O.en=(i,s)=>{const [a,b,c]=HJ.r[i],f=(c===2?1:-1)*(Math.PI/2-.105),x=a/1000,z=-b/1000,k=c===1?-Math.PI/2:0;return rdPo(mul(O.W,MX(x,al(x,z)+.00125,z),MX(0,0,0,0,k),MX(0,0,0,f)),s)};return O}

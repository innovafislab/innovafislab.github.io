/* ================= puerta fotoeléctrica con contador, medida en las fotos del laboratorio ================= */
// Caja de metal pintada de negro, en U, de 160 × 105 × 25 mm, con un hueco de 70 mm. Va detrás de mec_piezas.js, del que toma tornillos, clavija y cables, y de fai_mal.js; se diferencia de su puertaF en las medidas, en el canto de delante, más redondo, en los tornillos y agujeros hundidos y en el sitio de cada mando, cada rótulo y cada borne. Origen: el centro del haz, que va de un brazo al otro según x; la U se abre hacia +y y la cara de la pantalla mira a +z. Medidas en milímetros
const PN={x:80,y0:-93.5,y1:11.5,g:35,yb:-59.5,d:12.5,bf:2.2,bb:.8,pan:[-58.55,-26.05,31.7,13.9],bot:[-61,-69],con:[28.25,-69]};
// bornes de atrás, de frente: [x, y, color]
const PNS={mas:[-69.3,-82.5,'red'],men:[-49.5,-82.5,'blu'],sal:[-30,-82.5,'yel'],dis:[20.7,-82.5]},PNB=.0066;
// matriz de una hembrilla de atrás, con z hacia fuera, y de la clavija metida en ella
const pnSock=(s,gi=0)=>mul(Mm(s[0],s[1],-PN.d,0,Math.PI),MX(0,0,0,0,0,gi)),pnClav=(s,gi=0)=>mul(pnSock(s,gi),MX(0,0,PNB-.0008));
// La pintura es algo rugosa: mirada casi de canto refleja menos que un plástico liso
MQ.pun=mat('#1b1b20',.47,.02,{grain:.000024,gs:.0085,cloud:.07,scr:.08,wear:.20,wcol:'#8f8c88',dust:.02,id:'pun',after:'radiance*=mix(.36,1.,smoothstep(.03,.45,saturate(dot(geometry.normal,geometry.viewDir))));'});
MQ.frb=mat('#bb3a48',.50,0,{grain:.000010,gs:.02,cloud:.22,scr:.26,dust:.03,id:'pfr'});MQ.psb=mat('#aeaaa4',.42,0,{grain:.000010,gs:.02,cloud:.18,scr:.24,id:'psb'});MQ.pfo=mat('#070708',.62,0,{id:'pfo'});
/* ----- la caja ----- */
// contorno de la U encogido e, siempre con los mismos puntos: cada esquina es un arco con el mismo centro
const PNC=e=>{const {x,y0,y1,g,yb}=PN,R=3.2,k=5,o=[],A=[[-x,y0,0,1,1,0,1],[x,y0,-1,0,0,1,1],[x,y1,0,-1,-1,0,1],[g,y1,1,0,0,-1,1],[g,yb,0,1,-1,0,0],[-g,yb,1,0,0,1,0],[-g,y1,0,-1,-1,0,1],[-x,y1,1,0,0,-1,1]].map(([a,b,p,q,u,v,h])=>{const r=h?R-e:R+e;return Array.from({length:k+1},(_,i)=>{const t=i/k*Math.PI/2,c=Math.cos(t),s=Math.sin(t);return [a+(p+u)*R-(u*c+p*s)*r,b+(q+v)*R-(v*c+q*s)*r]})});
 A.forEach((q,i)=>{o.push(...q);const a=q[k],b=A[(i+1)%8][0],n=[14,9,4,6,6,6,4,9][i];for(let j=1;j<n;j++)o.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n])});return o};
const PNH={tor:recN(5.4,5.4,2.7),m6:recN(6,6,3),pan:recN(PN.pan[2],PN.pan[3],.7,4,2,3),con:recN(13.7,2.5,.35,3,1,3),bot:recN(9.7,9.7,4.85)},
 // agujeros de la cara de delante y de la de atrás: [contorno, x, y, cuánto se abre en el borde]
 PNF=[...[[-57,-4.7],[57,-4.7],[-57,-81.3],[57,-81.3]].map(p=>['tor',...p,.25]),['m6',-.5,-82.3,.35],['m6',68.5,-82.3,.35],['pan',PN.pan[0],PN.pan[1],.25],['con',...PN.con,.15],['bot',...PN.bot,.2]],
 G_PUN=(()=>{const T=triN(),{d,bf,bb}=PN,N=[],mv=([k,x,y,e])=>PNH[k](e).map(p=>[p[0]+x,p[1]+y]);for(let i=0;i<=2;i++){const a=i/2*Math.PI/2;N.push([bb*(1-Math.sin(a)),-d+bb*(1-Math.cos(a))])}N.push([0,-4],[0,3.5]);for(let i=4;i>=0;i--){const a=i/4*Math.PI/2;N.push([bf*(1-Math.sin(a)),d-bf*(1-Math.cos(a))])}
  const L=N.map(([e,z])=>PNC(e).map(p=>[p[0],p[1],z]));for(let i=1;i<L.length;i++)T.banda(L[i-1],L[i]);caraN(T,PNC(bf),PNF.map(mv),d,1);caraN(T,PNC(bb),PNF.filter(h=>h[0]==='m6').map(mv),-d,-1);return T.geo()})();
const G_PNS=lathe([[.0060,0],[.0060,.0004],[.00575,.0004],[.00575,PNB],[.0024,PNB],[.0024,.0010],[0,.0010]],.0007,34,{cell:.004}),G_PBN=lathe([[0,-.0020],[.00450,-.0020],[.00450,.0040],[0,.0040]],.0007,36,{cell:.004,fs:2});
// lo que marca el contador, en segundos con tres decimales: cuatro cifras de 8 mm, una cada 7 mm, detrás de un filtro rojo oscuro. El lienzo es algo más ancho que la ventana: lo que sobra queda por detrás de la caja
const ledDispN=()=>new Disp(700,265,(x,w,h,s)=>{const m=h/PN.pan[3],k=8*m/52,p=7*m,g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1f0509');g.addColorStop(.30,'#35080f');g.addColorStop(.86,'#2c070d');g.addColorStop(1,'#230509');x.fillStyle=g;x.fillRect(0,0,w,h);
  const C=[];for(const c of s)if(c==='.'||c===',')C[C.length-1][1]=1;else C.push([c,0]);const X=w/2-2*p+.4*m,Y=(h-52*k)/2,pon=(on,of,f)=>{for(let i=0;i<4;i++){const e=C[C.length-4+i],a=X+p*i;f(e,a,on,of)}},pt=(a,c)=>{x.fillStyle=c;x.beginPath();x.arc(a+40.5*k,Y+50.5*k,3.6*k,0,7);x.fill()};
  x.shadowColor='rgba(255,50,20,.55)';x.shadowBlur=0;pon('rgba(255,90,70,.075)','rgba(0,0,0,0)',(e,a,on,of)=>{seg7Text(x,a,Y,'8',k,on,of);pt(a,on)});
  x.shadowBlur=18;pon('#ff4422','rgba(0,0,0,0)',(e,a,on,of)=>{if(!e)return;seg7Text(x,a,Y,e[0],k,on,of);if(e[1])pt(a,on)});x.shadowBlur=0;x.globalAlpha=.55;pon('#ff8a5c','rgba(0,0,0,0)',(e,a,on,of)=>{if(!e)return;seg7Text(x,a,Y,e[0],k,on,of);if(e[1])pt(a,on)});x.globalAlpha=1});
/* ----- la puerta ----- */
// D: su pantalla (ledDispN); o.k: nombre de la pieza, para poder tocarla; o.bot y o.sli: los cuerpos a los que van el pulsador y la tecla del conmutador (puertaNV), que está en la primera de sus cuatro posiciones: cuenta, un impulso, el tiempo entre dos impulsos y, la última, la oscilación completa de un péndulo, del primer corte del haz al tercero
function puertaN(B,D,o={}){B.add(G_PUN,MQ.pun);const F=(x,y,z=0)=>Mm(x,y,PN.d+z),R=(x,y,z=0)=>Mm(x,y,-PN.d-z,0,Math.PI),G=(k,N,f)=>pozoN(PNH[k],N,f);
 // tornillos hundidos y los dos agujeros roscados, que pasan de lado a lado
 {const g=G('tor',[[.25,0],[0,-.25],[0,-2]],1),m=G('m6',[[.35,0],[0,-.35],[0,-6]],1),r=ring(.0025,.00335,-.0070,-.0001,.00012,30);
  for(const [k,x,y] of PNF)if(k==='tor'){B.add(g,MQ.pun,F(x,y));tornM(B,mul(F(x,y,-2),AZ),.0021,'cruz',M.nik,(x*.37+y*.11)%3)}else if(k==='m6'){B.add(m,MQ.pun,F(x,y)).add(m,MQ.pfo,R(x,y)).add(r,M.nik,mul(R(x,y),AZ));for(let i=0;i<4;i++)B.add(ring(.00235,.0026,-.0014-.0011*i,-.0008-.0011*i,.0002,26),M.nik,mul(R(x,y),AZ))}}
 // por dentro de los brazos, los dos agujeritos por los que pasa el haz
 for(const s of[-1,1])B.add(cyl(.00135,-.0003,.00004,.00002,18),MQ.pfo,mul(Mm(s*PN.g,0,0),MX(0,0,0,0,0,s*Math.PI/2))).add(ring(.00130,.00165,-.0002,.00012,.00008,20),MQ.pun,mul(Mm(s*PN.g,0,0),MX(0,0,0,0,0,s*Math.PI/2)));
 // la ventana, con el filtro 1,3 mm por detrás de la cara
 {const [x,y,w,h]=PN.pan;B.add(G('pan',[[.25,0],[0,-.25],[0,-1.4]]),MQ.pun,F(x,y));if(D){const q=dispMesh(B.g,mm(h*700/265),mm(h),dispMat(D.t),mul(...B.M,F(x,y,-1.3)));q.userData.k=o.k;q.userData.noFis=true}}
 // el pulsador de puesta a cero y el conmutador, con su tecla en una de las cuatro posiciones
 B.add(G('bot',[[.2,0],[0,-.2],[0,-2]],1),MQ.pfo,F(...PN.bot));(o.bot||B).add(G_PBN,MQ.psb,mul(F(...PN.bot),AZ));
 {const [x,y]=PN.con,u=23.8,C=o.sli||B;B.add(G('con',[[.15,0],[0,-.15],[0,-1.6]],1),MQ.pfo,F(x,y));C.add(rbox(.0050,.0021,.0030,.0003,.01,1),MQ.neg,F(u,y,-.3));for(let i=-1;i<2;i++)C.add(rbox(.0004,.0021,.0003,.0001,.01,1),MQ.neg,F(u+i*1.4,y,1.25))}
 // el rectángulo en relieve del otro brazo, sin letras
 {const q=recN(22,9.2,.5,2,1,2),T=triN(),L=[[.20,0],[0,.07],[-.5,.07],[-.70,.005]].map(([e,z])=>q(e).map(p=>[p[0],p[1],z]));for(let i=1;i<L.length;i++)T.banda(L[i-1],L[i]);B.add(T.geo(30),MQ.pun,F(56,-19.2))}
 // rótulos de delante: las medidas de los trazos salen de la foto, en su escala; e los pasa a milímetros
 rotulo(B,.0180,.0060,16,(x,w,h)=>{x.fillStyle='#e6e4df';x.textAlign='center';x.textBaseline='alphabetic';x.font='700 4.9px '+FONT;x.fillText('A cero',w/2,h/2+1.75)},'pna',F(-61,-55,.10));
 rotulo(B,.0720,.0270,14,(x,w,h)=>{const e=(X,Y)=>[X*.9412+4,-65-(11.5-(12-Y)*.9813)],L=(...q)=>{x.beginPath();q.forEach((p,i)=>x[i?'lineTo':'moveTo'](...e(...p)));x.stroke()},
   // impulso con sus flancos en los x de q, entre las alturas a y b; f: en cuáles lleva la punta de flecha, y hacia dónde
   pul=(a,b,i,q,z,f)=>{const p=[[i,a]];q.forEach((X,n)=>p.push([X,n%2?b:a],[X,n%2?a:b]));p.push([z,q.length%2?b:a]);L(...p);for(const [X,s] of f){const [u,v]=e(X,(a+b)/2);x.beginPath();x.moveTo(u-1.35,v+s*.95);x.lineTo(u+1.35,v+s*.95);x.lineTo(u,v-s*1.45);x.fill()}};
  x.fillStyle=x.strokeStyle='#e6e4df';x.lineWidth=.72;x.lineJoin='miter';x.textBaseline='alphabetic';x.textAlign='right';x.font='700 4.6px '+FONT;x.fillText('Cuenta',e(15.7,0)[0],e(0,-70)[1]+1.68);L([16.9,-70],[22.2,-70]);L([37.4,-69.9],[43.2,-69.9]);
  pul(-71.5,-68,44.8,[46,49.8,52.9,56.3,59.4,62.9],64.6,[[46,1],[59.4,1]]);L([27.5,-71.6],[27.5,-75.4],[21.9,-75.4],[21.9,-77.7]);L([32.3,-73.2],[32.3,-75.4],[37.9,-75.4],[37.9,-77.7]);pul(-82.7,-79.4,18.5,[20,23.3],25.2,[[20,1],[23.3,-1]]);pul(-82.7,-79.4,32.9,[34.6,37.9,41],42.9,[[34.6,1],[41,1]]);
  x.textAlign='center';x.fillText('T/s',e(28.9,0)[0],e(0,-90.9)[1])},'pnb',F(32,-78.5,.10));
 // por detrás, en fila junto al borde de abajo: la entrada de disparo, la salida de impulsos y las dos hembrillas de la alimentación
 for(const k of['mas','men','sal'])B.add(G_PNS,M[PNS[k][2]],mul(pnSock(PNS[k]),AZ)).add(cyl(.0021,.0010,.0013,.0001,18),MQ.pfo,mul(pnSock(PNS[k]),AZ)).add(ring(.0021,.0025,.0010,PNB-.0010,.0002,24),MQ.lat,mul(pnSock(PNS[k]),AZ));
 {const m=mul(R(PNS.dis[0],PNS.dis[1]),AZ);B.add(ring(.0046,.0074,-.0002,.0012,.0004,40),M.nik,m).add(ring(.0040,.0062,.0011,.0030,.0004,6),M.nik,m).add(ring(.00405,.0048,.0020,.0125,.0004,34),M.nik,m).add(cyl(.0041,.0020,.0050,.0003,24),MQ.pfo,m).add(cyl(.0023,.0040,.0100,.0004,22),MH_PF,m).add(ring(.0005,.0009,.0090,.0102,.0002,14),MQ.lat,m);for(const s of[-1,1])B.add(cyl(.0010,0,.0011,.0002,12),M.nik,mul(R(PNS.dis[0]+s*4.7,PNS.dis[1],8.6),MX(0,0,0,0,0,-s*Math.PI/2)))}
 rotulo(B,.1240,.0070,12,(x,w,h)=>{const P=X=>w/2-X-20,y=h/2;x.fillStyle=x.strokeStyle='#e4e2dd';x.textAlign='center';x.textBaseline='alphabetic';x.font='700 5.3px '+FONT;x.fillText('+5 V',P(PNS.mas[0]),y+1.9);x.fillText('Impulsos',P(PNS.sal[0]+1.6),y+1.9);x.fillText('Disparo',P(PNS.dis[0]),y+1.9);const X=P(PNS.men[0]);x.lineWidth=.62;x.beginPath();x.moveTo(X,y-3.1);x.lineTo(X,y+1);x.moveTo(X-2.5,y+1);x.lineTo(X+2.5,y+1);for(const s of[-2.3,0,2.3]){x.moveTo(X+s,y+1);x.lineTo(X+s-1.3,y+2.8)}x.stroke()},'pnd',mul(R(-20,-70.6,.10)));
 return B}
// La puerta con el pulsador y el conmutador sueltos, para que se muevan (detrás de mec_viv.js). par: el grupo del que cuelga. Devuelve el pulsador (t, de TEC), los cuerpos y modo(i), que pone el conmutador en la posición i. Sus nombres para KEYS: pfr, el pulsador; pfm, el conmutador, que se coge y se arrastra con puerta_des.js. Alrededor del pulsador, una caja invisible algo mayor, para acertar con el dedo
function puertaNV(par,B,D,o={}){const t=TEC.nueva(par,V3(0,0,-1),.0024),sg=new THREE.Group();par.add(sg);const S=new Body(sg);puertaN(B,D,Object.assign({},o,{bot:t.B,sli:S}));t.B.done();S.done();for(const q of t.B.casters)q.userData.k='pfr';for(const q of S.casters)q.userData.k='pfm';
 for(const [k,x,y,w,h] of[['pfr',PN.bot[0],PN.bot[1],.016,.016]]){const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,.006),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(Mm(x,y,PN.d+2));q.userData={k,pick:true,noFit:true,noFis:true};par.add(q)}
 return {t,S,sg,n:4,sel:{x0:23.8,p:2.95,y:-69,z:PN.d,w:5,h:2.1,a:1.2,s:.4},modo(i){sg.position.x=.00295*i}}} // sel: el sitio y el tamaño del conmutador (mm), para puertaK (puerta_des.js)
// los cables de su alimentación: como Alim, desde estos bornes
class AlimN extends Alim{pon(M,c,d,p,s=.012){const D=d.clone().normalize(),q=(h,z)=>V3(0,0,z).applyMatrix4(mul(M,pnClav(h))),a=q(PNS.mas,CLR-.002),b=q(PNS.men,CLR-.002),a1=q(PNS.mas,CLR+.012),b1=q(PNS.men,CLR+.012),n=a.clone().sub(b).addScaledVector(D,-a.clone().sub(b).dot(D)).normalize(),A=v=>[v.x,v.y,v.z],C=V3(...c);
  this.g.position.copy(C);this.g.quaternion.setFromUnitVectors(V3(0,1,0),D);this.g.updateMatrixWorld(true);
  for(const [w,x,x1,e] of[[this.r,a,a1,1],[this.k,b,b1,-1]])w.pon([A(x),A(x1),A(C.clone().addScaledVector(D,-.022).addScaledVector(n,e*.0030)),A(C.clone().addScaledVector(D,-.006).addScaledVector(n,e*.0014)),A(C.clone().addScaledVector(D,.002).addScaledVector(n,e*.0013))],{s:.006});
  this.c.pon([A(C.clone().addScaledVector(D,CNL-.004)),A(C.clone().addScaledVector(D,CNL+.014)),...p],{s});return this}}

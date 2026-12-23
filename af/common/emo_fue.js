/* ================= fuente de alimentación universal ================= */
// La de las fotos: continua regulable, de 0 a 18 V y de 0 a 5 A, con un mando para cada cosa; a la derecha, su salida de alterna por tomas, que aquí no se usa. Usa emo_apa.js
/* ----- mando de aparato: cuerpo negro estriado, tapa de aluminio y raya. Gira con su grupo ----- */
const G_MP1=lathe([[0,.0002],[.0088,.0002],[.0088,.0016],[.0078,.0026],[.0074,.0118],[.0066,.0128],[0,.0128]],.0005,60,{mod:KN(30,.045),r0:.0071}),G_MP2=lathe([[0,.0126],[.0060,.0126],[.0060,.0140],[.0054,.0146],[0,.0146]],.0004,40);
// O: aparato; F: matriz de su frente; (x, y): sitio en el frente; o: a0, a1, ángulos de los extremos (grados, 0 arriba); v0, v1, sus valores; k, tamaño; rd, hasta dónde llega su escala (m)
function mandoG(O,F,x,y,o={}){const g0=new THREE.Group(),g=new THREE.Group(),m=mul(F,MX(x,y,0)),I=new THREE.Matrix4(),e=new THREE.Matrix4().makeScale(o.k||1,o.k||1,1);O.g.add(g0);g0.applyMatrix4(m);g0.add(g);const B=new Cuerpo(g,{quieto:true});B.add(G_MP1,ME.neg,mul(e,AZ)).add(G_MP2,M.aluv,mul(e,AZ)).add(rbox(.0010,.0054,.0005,.0002,.01),M.blk2,mul(e,MX(0,.0030,.0146)));B.done();
 const K=Object.assign({a0:-135,a1:135,v0:0,v1:1,rd:.021},o,{B,g,O});K.an=v=>K.a0+(K.a1-K.a0)*(v-K.v0)/(K.v1-K.v0);K.va=a=>K.v0+(K.v1-K.v0)*(a-K.a0)/(K.a1-K.a0);K.pon=v=>{g.rotation.z=-K.an(v)*DEG};K.N=()=>rumbo(mul(O.W,F),0,0,1);K.ang=p=>{I.copy(mul(O.W,m));if(I.invert)I.invert();else I.getInverse(I.clone());const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]};
 const d=new THREE.Mesh(new THREE.CircleGeometry(K.rd,36),new THREE.MeshBasicMaterial({visible:false}));d.position.z=.0040;d.userData={pick:true,noFit:true};g0.add(d);K.d=d;return K}
// manejarlo: arrastrar alrededor, la rueda (cada muesca, un paso; seguidas, cada vez más) o tocar en su escala. c: get, set, p: paso de la rueda, r: redondeo al tocar
function mandoK(k,K,c,dbl){tag(K.B,k);K.d.userData.k=k;const lim=v=>cl(v,Math.min(K.v0,K.v1),Math.max(K.v0,K.v1));KEYS[k]={wheel(q,h,e){c.set(lim(c.get()+q*c.p*ruedaGan(e,q,1.22,c.mx||24)))},
 grab(h){const n=K.N(),p=planePt(n,h.point);if(!p)return null;let a=K.ang(p)[0],s=K.an(c.get());const A=Math.min(K.a0,K.a1),B=Math.max(K.a0,K.a1);return {move(){const q=planePt(n,h.point);if(!q)return;const b=K.ang(q)[0],d=((b-a)%360+540)%360-180;a=b;s=cl(s+d,A,B);c.set(K.va(s))}}},
 tap(h){const [a,d]=K.ang(h.point);if(d>.0095&&a>K.a0-12&&a<K.a1+12)c.set(lim(Math.round(K.va(cl(a,K.a0,K.a1))/c.r)*c.r))},dbl}}
// piloto: dos piezas, encendido y apagado, y se ve una de las dos
const piloto=(O,m,on,off,r=.0021)=>{const L=[on,off].map(mt=>{const g=new THREE.Group();O.g.add(g);const B=new Cuerpo(g,{quieto:true});B.add(cyl(r,-.0004,.0014,.0006,18),mt,mul(m,AZ));B.done();return g});return v=>{if(L[0].visible===!!v&&L[1].visible===!v)return;L[0].visible=!!v;L[1].visible=!v}};
const PIR=mat('#e2331f',.22,0,{id:'pir',frag:'totalEmissiveRadiance+=vec3(.95,.06,.02);'}),PIV=mat('#3fbf55',.22,0,{id:'piv',frag:'totalEmissiveRadiance+=vec3(.04,.58,.10);'}),PIRo=mat('#4c1210',.24,0,{id:'piro'}),PIVo=mat('#16351c',.24,0,{id:'pivo'});
// toma de red en la espalda, con su enchufe: devuelve por dónde sale el cable
const tomaRed=(O,B,F,D,x,y)=>{const m=mul(MX(-x,y,-D-.0006),MX(0,0,0,0,Math.PI));cableRed(B,m);O.red=()=>O.sal(enM(F,{p:hacia(m,0,0,.0400),d:rumbo(m,0,0,1),m,c:'n'}))};
// cable de red por la mesa hasta el canto de atrás, por donde cae. v: puntos (x, z) por los que pasa; x: dónde cae
const redA=(A,x,v=[])=>{const z=TBL.z0,r=.0032,P=[...v,[x,r+.0002,z+.0240],[x,r+.0006,z-.0022],[x,-.0110,z-.0133],[x,-.0600,z-.0145]];return [A,{p:V3(x,-.3000,z-.0150),d:V3(0,1,0)},P,{k2:.02,s:.012}]};
const FF={W:.2250,H:.1680,D:.2000,V:[-.0725,.0820],A:[-.0250,.0820],p:[-.0505,.0450],n:[-.0505,.0260],t:[-.0005,.0260],ac:[.0470,.0990]};
function fuente(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,ac}=FF,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z);B.push(F);cajaAZ(B,W,H,D);espaldaPH(B,W,H,D,-.0600,.0450,['Fuente universal','230 V ∼  50/60 Hz','Fusible  T 1,25 A','0 … 18 V ⎓ / 0 … 5 A'],'fue'+o.k);tomaRed(O,B,F,D,-.0600,.0450);
 hemb(B,Q(...FF.p),'r');hemb(B,Q(...FF.n),'b');B.add(lathe([[.0021,0],[.0062,0],[.0062,.0030],[.0052,.0040],[.0021,.0040]],.0004,30,{cl:true}),M.nik,mul(Q(...FF.t),AZ)).add(G_HOLE,M.blk2,mul(Q(FF.t[0],FF.t[1],.0004),AZ));
 // salida de alterna: siete tomas en corro y el puente negro, aparcado abajo
 const ch=new THREE.Matrix4().makeScale(.60,.60,.80);for(let i=0;i<7;i++){const a=(-135+45*i)*DEG;hemb(B,mul(Q(ac[0]+.0185*Math.sin(a),ac[1]+.0185*Math.cos(a)),ch),'k')}for(const y of[.0460,.0270])hemb(B,Q(ac[0],y),'k');
 B.add(cyl(.0040,0,.0052,.0006,26),M.nik,mul(Q(...ac),AZ)).add(cyl(.0064,0,.0036,.0008,30),ME.neg,mul(Q(ac[0],ac[1]-.0255),AZ)).add(rbox(.0080,.0360,.0066,.0030,.012,3),ME.neg,Q(ac[0],ac[1]-.0128,.0080)).add(rbox(.0028,.0250,.0012,.0004,.012),ME.neg,Q(ac[0],ac[1]-.0128,.0115));
 for(const y of[0,-.0255])B.add(cyl(.0028,.0036,.0056,.0003,18),M.nik,mul(Q(ac[0],ac[1]+y),AZ));
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...FF[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const mm3=q=>q*1000;tx(x,'Fuente de alimentación',X(-95),Y(145.5),5.6,'left',700);x.lineWidth=.42;const [vx,vy]=FF.V.map(mm3),[ax,ay]=FF.A.map(mm3);
  dialR(x,X(vx),Y(vy),18,11.2,14.6,-135,135,5);for(const v of[0,5,10,15]){const a=(-135+15*v)*DEG;tx(x,String(v),X(vx+18.6*Math.sin(a)),Y(vy+18.6*Math.cos(a)-1.6),4.4)}tx(x,'V',X(vx),Y(vy+25),4.8,'center',700);
  dialR(x,X(ax),Y(ay),10,11.2,14.6,-135,90,2);for(let v=0;v<6;v++){const a=(-135+45*v)*DEG;tx(x,String(v),X(ax+18.6*Math.sin(a)),Y(ay+18.6*Math.cos(a)-1.6),4.4)}tx(x,'A',X(ax),Y(ay+29.5),4.8,'center',700);
  tx(x,'0 … 18 V ⎓',X(-50.5),Y(59.6),4.0);tx(x,'0 … 5 A',X(-50.5),Y(54.6),4.0);tx(x,'+',X(-60.5),Y(43.2),5.4,'center',700);tx(x,'−',X(-60.5),Y(24.2),5.4,'center',700);
  [2,4,6,8,10,12,15].forEach((v,i)=>{const a=(-135+45*i)*DEG;tx(x,String(v),X(mm3(ac[0])+27.0*Math.sin(a)),Y(mm3(ac[1])+26.4*Math.cos(a)-1.6),4.2)});tx(x,'2 … 15 V ∼',X(mm3(ac[0])),Y(61.4),3.9);tx(x,'máx. 5 A',X(mm3(ac[0])),Y(56.6),3.6);tx(x,'Encendida',X(mm3(ac[0])),Y(140.4),3.7);
  const [u,v]=[X(mm3(FF.t[0])),Y(17.2)];x.lineWidth=.5;x.beginPath();x.moveTo(u,v-2.4);x.lineTo(u,v);x.moveTo(u-2.8,v);x.lineTo(u+2.8,v);x.moveTo(u-1.8,v+1.1);x.lineTo(u+1.8,v+1.1);x.moveTo(u-.8,v+2.2);x.lineTo(u+.8,v+2.2);x.stroke()},'fue');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 O.V=mandoG(O,F,...FF.V,{v1:18});O.A=mandoG(O,F,...FF.A,{a1:90,v1:5});O.led=piloto(O,mul(F,Q(ac[0],.1350)),PIV,PIVo);O.lim=piloto(O,mul(F,Q(FF.A[0],FF.A[1]+.0255)),PIR,PIRo,.0017);O.led(1);O.lim(0);
 O.cen=()=>hacia(O.W,0,.11,0);return O}

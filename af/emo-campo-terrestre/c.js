/* ================= estado ================= */
// Lo que cambia de un laboratorio a otro y se conserva durante la sesión: calibración del amperímetro y de la sonda, tolerancia de las bobinas, cero del teslámetro, campo de la Tierra (componente horizontal, en teslas, e inclinación, en grados; en Madrid, unos 25,6 µT y 56°, algo distintos dentro de un edificio) y giro con el que se deja la brújula
function newLab(){const u=k=>1+(rnd()-.5)*k,s=()=>rnd()<.5?-1:1;return {gA:u(.008),gT:u(.010),gK:u(.016),off:s()*(.02+.04*rnd()),be:25.6e-6*u(.06),di:55.9+(rnd()-.5)*2.4,ph:s()*(7+7*rnd())}}
let LAB=newLab();const SESV=3;
// al abrir, todo encendido: 1 A por las bobinas y la sonda en su centro. aj, los mandos de la fuente en cada parte: [tensión, su ajuste fino, límite de corriente, su ajuste fino]
const initState=()=>({part:0,on:1,aj:[[3.92,.40,2.5,0],[1.28,.90,2.5,0],[1.28,.90,2.5,0]],d:'DCA10',jk:0,fus:1,tr:0,ac:0,z:0,phi:LAB.ph});let S=initState();const D={};
const AJ=()=>S.aj[S.part];
/* ================= física ================= */
const MU0=4e-7*Math.PI,WC=.003,RCO=4.2,RLD=.11; // resistencia de las dos bobinas en serie y la de los cables y contactos, en ohmios
// Integrales elípticas completas K y E, por la media aritmético-geométrica
function ellKE(m){let a=1,b=Math.sqrt(1-m),c=Math.sqrt(m),s=m/2,p=1;for(let i=0;i<14&&Math.abs(c)>1e-15;i++){const n=(a+b)/2;c=(a-b)/2;b=Math.sqrt(a*b);a=n;p*=2;s+=p*c*c/2}const K=Math.PI/(2*a);return [K,K*(1-s)]}
// Campo de una espira de radio R por la que pasa 1 A, en el punto (z, r): [según el eje, hacia fuera], en teslas. A menos de WC del hilo no crece más, como en un haz de hilos de ese grosor
function espira(R,z,r){const a2=(R+r)*(R+r)+z*z,b2=Math.max(WC*WC,(R-r)*(R-r)+z*z),[K,E]=ellKE(1-b2/a2),C=MU0/(2*Math.PI*Math.sqrt(a2));return [C*(K+(R*R-r*r-z*z)/b2*E),r<1e-7?0:C*z/r*(-K+(R*R+r*r+z*z)/b2*E)]}
// Campo de las dos bobinas por cada amperio en un punto del marco de las bobinas (x: su eje; y: arriba; −z: norte), con sus vueltas repartidas por la sección de cada haz
function cBob(x,y,z){const dy=y-HC.y,r=Math.hypot(dy,z);let a=0,b=0;for(const s of[-1,1])for(const u of[-.0060,0,.0060])for(const v of[-.0080,0,.0080]){const q=espira(HC.R+u,x-s*HC.e-v,r);a+=q[0];b+=q[1]}const k=HC.n/9*LAB.gK;return [a*k,r>1e-7?b*k*dy/r:0,r>1e-7?b*k*z/r:0]}
// El circuito: fuente (tensión y límite de corriente), amperímetro y bobinas, en serie. Por el borne de 10 A la corriente pasa siempre; por el de mA, solo con el selector en un alcance de mA o µA y el fusible entero
const RIN={DCA200m:1,DCA20m:10,'DCA200µ':1e3,'DCA20µ':1e4};
function solve(){const [u,f,a,b]=AJ();if(!S.on)return {I:0,V:0,lim:0};let r=.01;if(S.jk){r=RIN[S.d];if(!r||!S.fus)return {I:0,V:u+f,lim:0}}const R=RCO+RLD+r,i=(u+f)/R,l=a+b,m=i>l+1e-9;return {I:m?l:i,V:m?l*R:u+f,lim:m&&u+f>.05}}
const gauss=()=>{let u=0;while(!u)u=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*Math.random())};
let I0=0;const HI=new THREE.Matrix4(),loc=p=>p.clone().applyMatrix4(HI);
function mide(){let r=solve();if(S.jk&&r.I>.21&&S.fus){S.fus=0;SON.salto(A1.g.position,.35);r=solve();sig()}I0=r.I;SRC.cv(S.on&&!r.lim);SRC.cc(S.on&&r.lim);if(SRC.marca(r.I,r.V))invalidate();
 const p=podP(S.d),am=p.fn==='OHM'||p.fn==='CAP'?null:p.fn==='DCA'&&(p.id==='DCA10')===!S.jk?I0*LAB.gA*(1+gauss()*.0004):0;let ch=A1.lee(am);
 // teslámetro: la componente del campo a lo largo de la sonda, más el desajuste del cero
 const q=PSO,b=cBob(q[0],HC.y,q[1]),v=S.ac?0:b[0]*I0*1e3*LAB.gT+LAB.off+S.z*ZST+gauss()*.0030;ch=TES.lee(v,S.tr)||ch;
 const k=I0/1.1;for(const n of['P1','P2','PU','P3'])COR.set(n,k);CDE.forEach(n=>COD.set(n,k));zumba();if(ch)refresca();return ch}
const ZST=.0012; // militeslas por grado del mando de cero, que da varias vueltas
SON.capa('src',{osc:[[100,1],[200,.35],[300,.12]],g:.0055,p:()=>SRC.g.position});function zumba(){SON.pon('src',S.on?1:0)}SON.alAbrir(()=>setTimeout(zumba,120));
setInterval(()=>{if(!document.hidden)mide()},650);
/* ----- la aguja: un péndulo de torsión, con su inercia, algo de amortiguamiento y el rozamiento del eje. psi: su ángulo desde el cero del lado del vástago ----- */
const NW0=2*Math.PI/1.5,NGM=1.9,NFR=.0062;let psi=0,om=0;const E1=V3(),E2=V3(),BT=V3(),QH=new THREE.Quaternion();
function campoAg(){const p=loc(MAG.cen()),b=cBob(p.x,p.y,p.z);BT.set(b[0]*I0,b[1]*I0-LAB.be*Math.tan(LAB.di*DEG),b[2]*I0-LAB.be);const q=MAG.gir.getWorldQuaternion(new THREE.Quaternion()).premultiply(QH);E1.set(0,0,-1).applyQuaternion(q);E2.set(1,0,0).applyQuaternion(q);return [BT.dot(E1),BT.dot(E2)]}
function reposa(){const [a,b]=campoAg();psi=Math.atan2(b,a);om=0;MAG.aguja(psi)}
function oscila(dt){const [a,b]=campoAg(),eq=Math.atan2(b,a),kB=Math.hypot(a,b)/LAB.be,n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;let mv=false;for(let i=0;i<n;i++){const d=Math.atan2(Math.sin(psi-eq),Math.cos(psi-eq));if(Math.abs(om)<.02&&Math.abs(Math.sin(d))*kB<NFR){om=0;continue}om+=(-NW0*NW0*kB*Math.sin(d)-NGM*om)*h;psi+=om*h;mv=true}if(mv)MAG.aguja(psi);return mv}
/* ================= mover cosas ================= */
const sig=()=>{mcSync();invalidate()};
let gT=0;const girM=(p,v=1)=>{const t=performance.now();if(t-gT<45)return;gT=t;SON.roce({f:[['bandpass',1500+500*Math.random(),2.4]],v:.030*v,a:.004,d:.026,p})};
// los cuatro mandos de la fuente: q, cuál (0, tensión; 1, tensión fina; 2, corriente; 3, corriente fina)
const MF=[['V',18],['Vf',1],['A',5],['Af',.3]];function setF(q,v){v=cl(v,0,MF[q][1]);if(v===AJ()[q])return;AJ()[q]=v;SRC[MF[q][0]].pon(v);girM(SRC.g.position,.8);mide();sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;S.on=v;SRC.pon(v);SON.boton(SRC.g.position,1.1);TES.ya();mide();sig()}
function setDial(id){if(S.d===id)return;S.d=id;A1.set(id);SON.muesca(A1.g.position,.7,1.4);mide();sig()}
function setJk(v){v=v?1:0;if(v===S.jk)return;S.jk=v;A1.jm.position.x=v?A1.jx:0;cable('P1');COR.pon();SON.saca(A1.g.position);setTimeout(()=>SON.enchufa(A1.g.position,.9),130);if(v&&S.d==='DCA10')setDial('DCA200m');else if(!v&&S.d!=='DCA10')setDial('DCA10');mide();sig()}
function fusible(){if(S.fus)return;S.fus=1;SON.enchufa(A1.g.position);mide();sig()}
function setTr(v){v=cl(Math.round(v),0,2);if(v===S.tr)return;S.tr=v;TES.R.pon(v);TES.ya();SON.muesca(TES.g.position,.8,1.2);mide();sig()}
function setAc(v){S.ac=v?1:0;TES.sw(S.ac);TES.ya();SON.palanca(TES.g.position,.7);mide();sig()}
function setZ(a){a=cl(a,-120,120);if(a===S.z)return;S.z=a;TES.Z.pon(a);TES.ya();girM(TES.g.position);mide();sig()}
function setPhi(a){a=cl(a,-30,30);if(a===S.phi)return;S.phi=a;coloca();const t=performance.now();if(t-gT>60){gT=t;SON.roce({f:[['bandpass',620+200*Math.random(),1.6]],v:.05,a:.008,d:.05,p:MAG.g.position})}sig()}
/* ----- el relevo de la sonda y la brújula: de 0 (la sonda en el centro) a 1 (la brújula en el centro). La sonda se retira a lo largo del eje, con su soporte; después la brújula, levantada con la mano, pasa por encima del travesaño y se posa ----- */
const SALI=.150,ZPA=-.3050,PSO=[0,0];let ex=0,tau=0,rolX=0;
function coloca(){const u=ex,x=SALI*sst(0,.40,u),li=.2900*sst(.34,.52,u)*(1-sst(.76,.94,u)),zm=ZPA*(1-sst(.48,.78,u)),a=HEL.g.rotation.y,f=S.phi*DEG*sst(.85,.94,u),[mx,mz]=LAY[LK].ma,k=1-sst(.30,.50,u),q=hacia(HEL.W,mx*k-BR.pz*Math.sin(f),0,zm+mz*k-BR.pz*(1-Math.cos(f)));
 if(coloca.p!==x){coloca.p=x;PSO[0]=x;const p=hacia(HEL.W,x,0,0);SOA.sit(p.x,p.z,a);cable('S')}
 MAG.sit(q.x,q.z,a-f,li);MAG.incl(tau)}
function setPart(p){if(p===S.part)return;const a=S.part;S.part=p;MF.forEach(([k],i)=>SRC[k].pon(AJ()[i]));
 // antes de tocar el montaje, la fuente se apaga; en la parte I vuelve a hacer falta encendida
 if(p&&S.on){S.on=0;SRC.pon(0);SON.boton(SRC.g.position,1.1)}if((a===0)!==(p===0))SON.metal(SOA.g.position,.35);TES.ya();rotT();mide();sig()}
// el rótulo del teslámetro solo vale mientras la sonda está en el centro
const rotT=()=>{RT.tes.visible=!S.part};
/* ================= disposición y cables ================= */
// sitio de cada aparato: [x, z, giro]. S: pantalla apaisada; T: móvil en vertical, en profundidad
const LAY={S:{hel:[-.045,-.100,.26],src:[-.325,.055,.22],a1:[.150,.215,-.08],tes:[.380,.110,-.26],ma:[-.135,-.128]},T:{hel:[.030,-.400,.95],src:[-.175,.040,.10],a1:[-.046,.240,.02],tes:[.124,.040,-.05],ma:[0,0]}};
let LK='';const K=k=>({P1:()=>[SRC.sal(SRC.cl.p),A1.sj()],P2:()=>[A1.sal(A1.cl.COM),HEL.j('d2')],PU:()=>[HEL.j('d1'),HEL.j('i1')],P3:()=>[HEL.j('i2'),SRC.sal(SRC.cl.n)],S:()=>[SOA.cab(),TES.son()]})[k]();
const enB=(x,z)=>{const p=hacia(HEL.W,x,0,z);return [p.x,p.z]},enT=(x,z)=>{const p=hacia(TES.W,x,0,z);return [p.x,p.z]};
// por dónde pasa cada cable en la mesa
const cae=(k,p,l)=>{const c=SOA.cab(),x=c.p.x+c.d.x*l,z=c.p.z+c.d.z*l;return [x+(p[0]-x)*k,z+(p[1]-z)*k]}; // donde toca la mesa el cable de la sonda, de camino a p
const PUV=()=>[enB(.184,.040),enB(.158,.118),enB(0,.128),enB(-.165,.112)];
const VIA={S:{P1:()=>[[-.240,.180],[-.145,.265],[-.025,.300],[.074,.284]],P2:()=>[[.184,.258],[.216,.236],[.226,.160],[.216,.070],[.196,-.015],enB(.208,.058),enB(.203,-.012)],PU:PUV,P3:()=>[[-.222,.040],[-.236,.095],[-.265,.137],[-.302,.138]],S:()=>{const u=sst(.02,.17,PSO[0]),c=SOA.cab().p,m=(p,q)=>p.map((v,i)=>v+(q[i]-v)*u);return [m([c.x+.022,c.z+.046],[c.x-.004,c.z+.062]),m([.340,-.172],[.404,-.178]),m([.308,-.160],[.326,-.168]),[.288,-.090],[.262,.010],enT(-.112,.058)]}},
 T:{P1:()=>[[-.150,.180],[-.140,.300],[-.085,.335]],P2:()=>[[.024,.320],[.026,.210],[.010,.095],[-.030,.020],[-.048,-.090],[.020,-.200],[.140,-.262],enB(.219,.060),enB(.205,-.012)],PU:PUV,P3:()=>[enB(-.215,.030),[-.255,.060]],S:()=>{const p=[.305,-.430];return [cae(.35,p,.050),p,[.262,.0118,-.262],[.225,.0030,-.182],[.110,-.177],[-.012,-.150],[-.012,-.020],[.012,.082]]}}};
function cable(k){const [a,b]=K(k),v=VIA[LK][k];(k==='S'?HS:HZ).set(k,a,b,v&&v(),{})}
function layout(){LK=TALL?'T':'S';const L=LAY[LK];for(const [k,o] of[['hel',HEL],['src',SRC],['a1',A1],['tes',TES]])o.sit(...L[k]);HI.copy(HEL.W).invert();QH.setFromRotationMatrix(HI);coloca.p=null;coloca();for(const k of['P1','P2','PU','P3'])cable(k);
 {const s=SRC.red(),t=TES.red();HR.set('R1',...redC(s,s.p.x-.030,[[s.p.x-.012,s.p.z-.090]]));HR.set('R2',...(LK==='T'?redA(t,.420,[[.199,-.262],[.238,-.312],[.330,-.352],[.408,-.470],[.421,-.860]]):redA(t,.600,[[.522,.030,-.132],[.553,.0034,-.146],[.585,-.182],[.598,-.262]])))}COR.pon();COD.pon();
 for(const [k,o,d] of[['a1',A1,.028],['tes',TES,.052]]){const p=hacia(o.W,0,0,d);RT[k].position.set(p.x,.0003,p.z);RT[k].rotation.y=o.g.rotation.y}}
/* ================= vistas ================= */
const VW={S:[-.06,.52],T:[-.02,.62],P:[-.06,.52]};
function applyState(){MF.forEach(([k],i)=>SRC[k].pon(AJ()[i]));SRC.pon(S.on);A1.set(S.d);A1.jm.position.x=S.jk?A1.jx:0;TES.R.pon(S.tr);TES.Z.pon(S.z);TES.sw(S.ac);TES.ya();ex=S.part?1:0;tau=S.part===2?Math.PI/2:0;rolX=S.part===2?1:0;if(LK){coloca.p=null;coloca();cable('P1');COR.pon()}mide();SRC.ya();reposa();rotT();invalidate()}
function paso(dt){let mv=false;const X=S.part?1:0,T=S.part===2?1:0;if(ex!==X){const a=ex,d=dt/3.0;ex=Math.abs(X-ex)<=d?X:ex+Math.sign(X-ex)*d;coloca();mv=true;
  // al apoyarse, cada cosa suena donde toca la mesa
  const cr=(q)=>(a<q&&ex>=q)||(a>q&&ex<=q);if(cr(X?.93:.35))SON.apoya(MAG.g.position,1);if(cr(X?.38:.02))SON.apoya(SOA.g.position,.8)}
 const t1=T*Math.PI/2;if(tau!==t1&&(T===0||ex===1)){const d=dt*1.9;tau=Math.abs(t1-tau)<=d?t1:tau+Math.sign(t1-tau)*d;rolX=tau/(Math.PI/2);coloca();if(tau===t1)SON.muesca(MAG.g.position,.5,1.1);mv=true}
 if(oscila(dt))mv=true;if(SRC.paso(dt))mv=true;
 if(AUGON){if(!AUG.visible)campos();const k=Math.min(1,Math.sqrt(I0/1.1));for(const l of LFB)l.m.opacity=.75*k;LFB.letra.material.opacity=k;if(I0>1e-3){COR.anda(true,dt);COD.anda(true,dt);mv=true}else{COR.anda(false,0);COD.anda(false,0)}}else if(AUG.visible){AUG.visible=false;COR.anda(false,0);COD.anda(false,0);mv=true}return mv}
/* ----- corriente por los devanados y líneas de los dos campos (se calculan la primera vez que se piden) ----- */
const CDE=[],COD=(()=>{const c={},R=HC.R+HC.t/2-.0011;for(const s of[-1,1])for(const v of[-.0070,0,.0070]){const n='B'+s+v,P=[];CDE.push(n);for(let i=0;i<=90;i++){const a=(.36+(2*Math.PI-.72)*i/90);P.push(V3(s*HC.e+v,HC.y-R*Math.cos(a),R*Math.sin(a)))}const q=new THREE.CatmullRomCurve3(P);q.L=q.getLength();c[n]=q}
 const o=corrientes({c},CDE);for(const n of CDE){SC.remove(o.L[n].q);HEL.g.add(o.L[n].q)}return o})();
const LFB=[];LFB.letra=letra(AUG,'B_H',[.200,HC.y+.034,0],.036);
function campos(){AUG.visible=true;if(LFB.length)return;
 // líneas de las bobinas, siguiendo el campo punto a punto, en el plano vertical que pasa por el eje
 const lin1=(r,s)=>{const P=[];let x=0,y=HC.y+r;for(let i=0;i<420;i++){P.push([x,y,0]);const b=cBob(x,y,0),m=Math.hypot(b[0],b[1])||1,h=.005*s,xm=x+b[0]/m*h/2,ym=y+b[1]/m*h/2,c=cBob(xm,ym,0),n=Math.hypot(c[0],c[1])||1;x+=c[0]/n*h;y+=c[1]/n*h;if(Math.abs(x)>.255||y<.004||y>.500)break;if(s>0&&i>20&&x<0)break}return P};
 for(const r of[-.150,-.100,-.050,0,.050,.100,.150]){const P=lin1(r,-1).reverse().concat(lin1(r,1).slice(1));LFB.push(lineaB(AUG,P,{n:150,r:.00085,flechas:[.30,.70]}))}
 // campo de la Tierra: hacia el norte y hacia abajo
 const c=Math.cos(LAB.di*DEG),s=Math.sin(LAB.di*DEG),m=new THREE.MeshBasicMaterial({color:lin('#8a3ff0'),transparent:true,opacity:.70,depthTest:false,depthWrite:false,toneMapped:false});for(const [x,z] of[[-.045,-.05],[.045,-.05],[-.045,.07],[.045,.07],[0,.010]]){const L=.230,P=[];for(let i=-6;i<=6;i++){const t=i/6*L;P.push([x,HC.y+.010-s*t,z-c*t])}lineaB(AUG,P,{n:12,r:.00085,m,flechas:[.24,.80]})}letra(AUG,'B_E',[.045,HC.y+.222,.150],.036,'#7a33dd')}
function augSync(){invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;if(!(n(x.gA,.99,1.01)&&n(x.gT,.99,1.01)&&n(x.gK,.98,1.02)&&n(x.off,-.07,.07)&&n(x.be,2.4e-5,2.7e-5)&&n(x.di,54,58)&&n(x.ph,-15,15)))return;LAB={gA:x.gA,gT:x.gT,gK:x.gK,off:x.off,be:x.be,di:x.di,ph:x.ph};const o=initState(),r=(k,a,b,d)=>Math.round(f(k,a,b,d));S={part:r('part',0,2,0),on:r('on',0,1,1),aj:o.aj.map((q,i)=>{const w=Array.isArray(s.aj)&&s.aj[i];return Array.isArray(w)&&w.length===4&&MF.every((m,i)=>n(w[i],0,m[1]))?w.slice():q}),d:podP(s.d)?s.d:o.d,jk:r('jk',0,1,0),fus:r('fus',0,1,1),tr:r('tr',0,2,0),ac:r('ac',0,1,0),z:f('z',-120,120,0),phi:f('phi',-30,30,LAB.ph)}}
/* ================= piezas que se manejan ================= */
const KEYS={hel:{dbl:()=>[HEL.cen(),.80,HEL.g.rotation.y-.55,.42]},mag:{dbl:()=>[MAG.cen(),.42,S.part===2?HEL.g.rotation.y-1.20:HEL.g.rotation.y-.25,S.part===2?.20:.75]},soa:{dbl:()=>[hacia(SOA.W,.22,HC.y-.05,-.03),.74,HEL.g.rotation.y-(TALL?0:.36),TALL?.36:.54]},src:{dbl:()=>SRC.vista()},tes:{dbl:()=>TES.vista()}};
polK(A1,setDial);tag(HEL.B,'hel');tag(SOA.B,'soa');tag(SRC.B,'src');tag(TES.B,'tes');tag(A1.JB,'jk');KEYS.jk={tap(){setJk(S.jk?0:1)},dbl:KEYS.a1.dbl};
MF.forEach(([k,m],q)=>mandoK('sr'+k,SRC[k],{get:()=>AJ()[q],set:v=>setF(q,v),p:m/900,r:m/36},KEYS.src.dbl));tag(SRC.S,'srs');KEYS.srs={tap(){setOn(!S.on)},dbl:KEYS.src.dbl};mandoK('teR',TES.R,{get:()=>S.tr,set:setTr,p:1,r:1,mx:1},KEYS.tes.dbl);mandoK('teZ',TES.Z,{get:()=>S.z,set:setZ,p:1,r:1},KEYS.tes.dbl);KEYS.teZ.tap=undefined;tag(TES.T,'teS');KEYS.teS={tap(){setAc(!S.ac)},dbl:KEYS.tes.dbl};
// tocar el borne libre lleva allí la clavija
for(const [j,v] of[['10A',0],['mA',1]]){const k='bj'+v,m=new THREE.Mesh(new THREE.CircleGeometry(.0085,24),new THREE.MeshBasicMaterial({visible:false}));m.applyMatrix4(mul(A1.F,MX(PO.J[j],PO.ys,.0030)));m.userData={pick:true,k,noFit:true};A1.g.add(m);KEYS[k]={tap(){setJk(v)},dbl:KEYS.a1.dbl}}
// la brújula se girM arrastrando su pie, en las partes II y III
for(const b of[MAG.B,MAG.C,MAG.A])tag(b,'mag');KEYS.mag.grab=h=>{if(!S.part||ex!==1)return null;const n=V3(0,1,0),c=MAG.cen(),an=p=>Math.atan2(p.x-c.x,p.z-c.z),p=planePt(n,h.point);if(!p)return null;let a=an(p);return {move(){const q=planePt(n,h.point);if(!q)return;const b=an(q);let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));a=b;setPhi(S.phi-d/DEG)}}};
const HLG={u:[SRC.V.B],f:[SRC.Vf.B],l:[SRC.A.B],z:[TES.Z.B],mag:[MAG.B]};
/* ================= lecturas: el amperímetro y, según la parte, el teslámetro o el círculo de la brújula visto de frente ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},RZ=document.createElement('div');RZ.className='rz';RZ.setAttribute('role','img');RZ.setAttribute('aria-label','El círculo graduado de la brújula, visto de frente');
const OB={near:.0095,far:.0095,bg:new THREE.Color(dk()?'#a9afb4':'#dfe1e0')},UP=V3(),DI=V3(),RI=V3();
const PIN=mkPin('pinL','','Lecturas de los aparatos',{cls:'lect fix lcds'}),PIC=mkPin('pinC','','El círculo graduado de la brújula, de frente',{cls:'lect fix',draw(br){if(!S.part)return;DI.set(0,-1,0).applyQuaternion(MAG.gir.getWorldQuaternion(new THREE.Quaternion()));UP.set(0,0,-1).applyQuaternion(MAG.gir.getWorldQuaternion(new THREE.Quaternion()));if(rolX>0){RI.copy(DI).cross(UP);const a=rolX*Math.PI/2;UP.multiplyScalar(Math.cos(a)).addScaledVector(RI,Math.sin(a)).normalize()}const v=AUG.visible;AUG.visible=false;drawOrtho(rectIn(RZ,br,2),MAG.cen(),DI,UP,.1310,OB);AUG.visible=v}});
// en el móvil, el círculo ocupa el sitio del teslámetro, que en las partes II y III no se usa; en el portátil caben los dos
const FT=fig('Teslámetro, en mT',TES.L.dom('led')),FR=fig('Círculo de la brújula',RZ);let JU=null;PIN.el.append(fig('Amperímetro',A1.L.dom()));PIC.el.append(FR);
const cualV=()=>{const a=!S.part;PIC.el.classList.toggle('no',a&&!JU);FR.style.visibility=a?'hidden':'';FT.style.visibility=JU&&!a?'hidden':''};MC.push(cualV);
ventanitas([PIN,PIC],{port:[['vfi','viz'],['vsi','vsd','vfd']],movil:[['vfi'],['vfd','vsi','vsd']],tumb:[['vfi','viz'],['vfd','vsi','vsd']]});
fitV0=(f=>()=>{const m=PM();if(JU!==m){JU=m;(m?PIC:PIN).el.append(FT);PIC.el.classList.toggle('dos',m);cualV()}return f()})(fitV0);
// el encuadre vale para las tres partes: cuenta también con la sonda retirada y la brújula en el centro
DESK.more=()=>{const L=[],y=HC.y;for(const x of[0,SALI]){for(const d of[0,.10,.20,.30,.42])L.push(hacia(HEL.W,x+d,y+.02,0));for(const v of[.05,.18,SOX.h])L.push(hacia(HEL.W,x+SOX.l+.021,v,SOX.zr))}for(const v of[.05,.29])L.push(hacia(HEL.W,0,v,ZPA-BR.pz));return L};
/* ================= panel ================= */
partes([['I','calibración'],['II','<span class="pc cp">componente </span>horizontal'],['III','<span class="pc cp">componente </span>vertical']],()=>S.part,setPart);
mcSl(()=>({l:()=>'Tensión',n:'Mando grueso de la tensión de la fuente',a:0,b:18,s:.01,f:.05,g:()=>AJ()[0],w:v=>setF(0,v),hl:'u'}));
mcSl(()=>({l:()=>PM()&&!TALL?'Fino':'Ajuste fino',n:'Mando fino de la tensión de la fuente',a:0,b:1,s:.001,f:.005,g:()=>AJ()[1],w:v=>setF(1,v),hl:'f'}));
mcSl(()=>({l:()=>'Corriente',n:'Límite de corriente de la fuente',a:0,b:5,s:.01,f:.05,g:()=>AJ()[2],w:v=>setF(2,v),hl:'l'}));
mcSl(()=>S.part?{l:()=>'Brújula',n:'Giro de la base de la brújula',a:-30,b:30,s:.1,f:.5,g:()=>S.phi,w:setPhi,hl:'mag'}:{l:()=>'Cero',n:'Mando de cero del teslámetro',a:-120,b:120,s:.5,f:1,g:()=>S.z,w:setZ,hl:'z'});
mcActs([{go:true,h:()=>S.on?'<span>Apagar fuente</span>':'<span>Encender fuente</span>',on(){setOn(!S.on)}},{h:()=>{const p=podP(S.d);return '<span>A <small>'+p.sy+' '+p.lab+'</small></span>'},on(){if(WIN)WIN.hide();zoomTo('a1',...A1.vista())}},{h:()=>S.fus?(S.jk?'<span>Borne 10 A</span>':'<span>Borne mA</span>'):'<span class="two">Cambiar<br>fusible</span>',on(){S.fus?setJk(S.jk?0:1):fusible()}}]);
const API={HEL,MAG,SOA,SRC,TES,A1,HZ,HS,HR,COR,solve,mide,cBob,setU:v=>setF(0,v),setFi:v=>setF(1,v),setF,setOn,setDial,setJk,setTr,setAc,setZ,setPhi,setPart,fusible,I:()=>I0,psi:()=>psi,ex:()=>ex,tau:()=>tau,cable,VIA,LAY,layout,reposa,AJ,pose(u,v){ex=u;if(v!==undefined)tau=v;coloca();reposa()},saltaT(){ex=S.part?1:0;tau=S.part===2?Math.PI/2:0;rolX=S.part===2?1:0;coloca();reposa();invalidate()}};

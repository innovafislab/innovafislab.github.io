/* ================= estado y física ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: la presión del día (Pa), el diámetro del cilindro (mm), su masa (kg), el volumen del matraz (m³) y la sección del orificio (m²)
function newLab(){return {p0:Math.round(93200+1600*rnd()),d:11.90+(rnd()-.5)*.056,m:4.59e-3+(rnd()-.5)*8e-6,V:1.14e-3*(1+(rnd()-.5)*.006),av:.35e-6*(1+(rnd()-.5)*.10)}}
let LAB=newLab();const SESV=3;
// al abrir: la bomba en marcha, la válvula algo cerrada y el cilindro oscilando; el contador cuenta y el cronómetro está a cero
const initState=()=>({u:.45,b:1,n:0,mo:0,tb:0,run:false,t:0,q:22}); // válvula y regulador de la bomba (0…1); cuentas; conmutador de la barrera (0, cuenta; 1 a 3, cronometra) y tiempo que ha medido (s); cronómetro en marcha y tiempo (s); abertura del calibre (mm)
let S=initState();
// El cilindro cierra por arriba el gas del matraz. Con el orificio tapado, el aire que entra sube la presión y lo empuja; cuando su borde inferior destapa el orificio, el aire escapa, la presión baja y el cilindro vuelve a caer.
// Se integran a la vez el movimiento del cilindro (peso, presión y rozamiento viscoso en la holgura) y la presión del gas, que se comprime y se expande sin intercambiar calor. y: altura de su borde de abajo sobre el orificio
const GAM=1.402,RHO=1.12,MU=1.8e-5,GR=9.81,HV=1.2e-3,LCI=.030,DTU=.012,CDO=.65,QMAX=3.4e-6,YHZ=YB-YV,YLOW=-.0640,YTOP=.0560,HSIM=5e-4;
const OS={y:YLOW,v:0,p:0,t:0,q:0,blk:false,qn:1,tn:0,acc:0,Qv:0,bq:1,te:0,t1:0,np:0},D=OS;let PH=null; // D: el nombre con el que el motor guarda lo que se mueve, para deshacer los toques de un doble clic
function phys(){const d=LAB.d*1e-3,A=Math.PI*d*d/4,gap=(DTU-d)/2;PH={m:LAB.m,A,V:LAB.V,p0:LAB.p0,av:LAB.av,c:3*MU*Math.PI*d*LCI/gap,kl:Math.PI*d*gap*gap*gap/(12*MU*LCI)};PH.peq=PH.p0+PH.m*GR/A}
const flow=u=>QMAX*Math.pow(cl(u,0,1),1.3)*OS.bq; // caudal que deja pasar la válvula (m³/s), con lo que empuja la bomba
// la barrera también cronometra: 1, lo que dura un corte del haz; 2, de un corte al siguiente; 3, de un corte al segundo después de él. Mide una vez y se queda quieta hasta que se pulsa «Cero». ev: 1, el cilindro corta el haz; 0, lo deja libre
function tempo(ev){const O=OS;if(!S.mo||O.te===2)return;if(ev&&!O.te){O.te=1;O.t1=O.t;O.np=1;return}if(O.te===1&&(S.mo===1?!ev:ev&&++O.np>S.mo-1)){O.te=2;S.tb=O.t-O.t1}}
function deriv(y,v,p,q,o){const P=PH,dp=p-P.p0,op=cl((y+HV/2)/HV,0,1),Qv=dp>0?CDO*P.av*op*Math.sqrt(2*dp/RHO):0;o[0]=v;o[1]=(P.A*dp-P.m*GR-P.c*v)/P.m;o[2]=GAM*p/(P.V+P.A*y)*(q-P.kl*dp-Qv-P.A*v);return Qv}
const K1=[0,0,0],K2=[0,0,0],K3=[0,0,0],K4=[0,0,0];
function simStep(h){const O=OS;O.tn-=h;O.bq+=(S.b-O.bq)*Math.min(1,h/.7);if(O.tn<=0){O.tn=.0125;O.qn=1+.03*(rnd()+rnd()+rnd()-1.5)}const q=flow(S.u)*O.qn; // el caudal de la bomba no es del todo regular
 deriv(O.y,O.v,O.p,q,K1);deriv(O.y+.5*h*K1[0],O.v+.5*h*K1[1],O.p+.5*h*K1[2],q,K2);deriv(O.y+.5*h*K2[0],O.v+.5*h*K2[1],O.p+.5*h*K2[2],q,K3);O.Qv=deriv(O.y+h*K3[0],O.v+h*K3[1],O.p+h*K3[2],q,K4);
 O.y+=h*(K1[0]+2*K2[0]+2*K3[0]+K4[0])/6;O.v+=h*(K1[1]+2*K2[1]+2*K3[1]+K4[1])/6;O.p+=h*(K1[2]+2*K2[2]+2*K3[2]+K4[2])/6;O.t+=h;O.q=q;
 if(O.y<YLOW){if(O.v<-.02)O.toc=-O.v;O.y=YLOW;if(O.v<0)O.v=0}if(O.y>YTOP){O.y=YTOP;if(O.v>0)O.v=0}
 // el haz cruza el tubo a la altura YHZ: queda cortado mientras el cilindro pasa por delante
 const b=O.y<=YHZ&&O.y+LCI>=YHZ;if(b&&!O.blk){if(!S.mo)S.n=(S.n+1)%10000;O.pas=1}if(b!==O.blk)tempo(b?1:0);O.blk=b;if(S.run)S.t+=h}
// al abrir, o al volver a la configuración inicial, el cilindro ya está oscilando: se deja correr hasta que la amplitud se estabiliza, sin contar esas oscilaciones
function simSettle(){phys();const r=S.run,n=S.n,m=S.mo;S.run=false;S.mo=0;Object.assign(OS,{y:-.004,v:0,p:PH.peq,acc:0,blk:false,bq:S.b,te:S.tb>0?2:0});for(let i=0;i<70000;i++)simStep(HSIM);S.n=n;S.mo=m;S.run=r;OS.t=0;OS.toc=0}
const vt=n=>String(n%10000).padStart(4,'0'),vs=t=>t<9.9995?t.toFixed(3):t.toFixed(2),visor_=()=>S.mo?vs(OS.te===1?OS.t-OS.t1:S.tb):vt(S.n); // lo que enseña la barrera
// la aguja del barómetro tiembla si se le da un golpecito al cristal, como se hace antes de leerlo
const BGO={t:9};const aguja=()=>{AGU.rotation.z=-baroAng(LAB.p0)+(BGO.t<2.2?.050*Math.exp(-BGO.t/.34)*Math.sin(BGO.t*27):0)};
function paso(dt){if(dt<=0)return true;const mc=CM.paso(dt)|PSR.paso(dt),la=LMN.paso(dt);
 // con el cilindro fuera del tubo solo siguen la bomba y el cronómetro
 if(fuera()){OS.bq+=(S.b-OS.bq)*Math.min(1,dt/.7);if(S.run)S.t+=dt;ponCil();if(QTO&&Math.max(CM.u[0],PSR.u)>.40){QTO=false;(PSR.on?PSR:CM).ME.va()}}
 else{OS.acc+=Math.min(dt,.12);let n=0;while(OS.acc>=HSIM&&n<400){simStep(HSIM);OS.acc-=HSIM;n++}if(n>=400)OS.acc=0;CIL.position.set(0,YV+OS.y,0)}
 mandos();CNT.set(visor_());CRO.set(S.t);CRO.paso(dt);if(BGO.t<2.3){BGO.t+=dt;aguja()}if(AUGON)augStep(dt);return !!mc||la||!CM.on&&!PSR.on||S.run||CRO.hora||AUGON||BGO.t<2.3}
const sig=()=>{mandos();mcSync();invalidate()};
const GIR=2.5*2*Math.PI; // el tornillo da dos vueltas y media de cerrado a abierto
function setU(u){u=cl(u,0,1);if(u===S.u)return;S.u=u;sig()}
// el regulador de la bomba: tres cuartos de vuelta, de nada a todo. Un toque la apaga o la deja como estaba
const GBO=1.5*Math.PI;let BAN=1;
function setB(b){b=cl(b,0,1);if(b<.02)b=0;if(b===S.b)return;S.b=b;sig()}
const bomba=()=>{if(S.b>0){BAN=S.b;setB(0)}else setB(BAN>.05?BAN:1)};
// barrera: «Cero» y conmutador
const MOY=[.0060,.0020,-.0020,-.0060],mandos=()=>{KV.rotation.z=S.u*GIR;KBO.rotation.y=-S.b*GBO;KMO.pon(S.mo)}, // cada mando, donde dice el estado
 KMO=deslizaG({P:MOY.map(y=>[0,y]),F:()=>GCT.modo.g.parent.matrixWorld.clone().multiply(MX(0,0,.0007)),h:.0019,r:.0025,bot:q=>GCT.modo.B.casters.includes(q),lee:()=>S.mo,cambia:i=>setMo(i),corre(x){const i=Math.min(2,Math.floor(x));GCT.modo.g.position.y=MOY[i]+(MOY[i+1]-MOY[i])*(x-i)}}); // el conmutador se coge y se arrastra (desliza.js)
function cero(){S.n=0;S.tb=0;OS.te=0;OS.blk=OS.y<=YHZ&&OS.y+LCI>=YHZ;GCT.cero.g.position.z=-.0016;setTimeout(()=>{GCT.cero.g.position.z=0;invalidate()},150);sig()}
function setMo(m){m=(m+4)%4;if(m===S.mo)return;S.mo=m;S.tb=0;OS.te=0;OS.blk=OS.y<=YHZ&&OS.y+LCI>=YHZ;sig()}
// «Empezar» pone a cero el contador y el cronómetro y lo arranca; el mismo botón lo para
function crono(){CRO.pulsa(1);if(S.run)S.run=false;else{CRO.par=null;CRO.hora=false;setMo(0);cero();S.t=0;S.run=true}sig()}
function applyState(){CI.g.scale.set(LAB.d/11.9,1,LAB.d/11.9);mandos();BGO.t=9;aguja();simSettle();CIL.position.set(0,YV+OS.y,0);CNT.set(visor_());CRO.par=null;CRO.hora=false;CRO.set(S.t);PSR.fuera();CM.sync();mcSync();invalidate()}
function reinicio(){S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.p0>9e4&&x.p0<1e5&&x.d>11.8&&x.d<11.98&&x.m>.0045&&x.m<.0047&&x.V>1.1e-3&&x.V<1.2e-3&&x.av>3e-7&&x.av<4e-7))return;LAB={p0:+x.p0,d:+x.d,m:+x.m,V:+x.V,av:+x.av};S={u:f('u',0,1,.45),b:f('b',0,1,1),n:Math.round(f('n',0,9999)),mo:Math.round(f('mo',0,3,0)),tb:f('tb',0,999,0),run:false,t:f('t',0,5999),q:f('q',LAB.d,40,22)}}

/* ================= el diámetro del cilindro, con el calibre ================= */
// El cilindro sale del tubo por la boca, que es por donde lo saca el aire si se tapa el orificio, y queda de pie en la mesa, entre las patas del calibre. Mientras está fuera nada oscila; al cerrar vuelve a entrar y sigue como estaba. QTO: la vista espera a que se le vea salir antes de seguirlo hasta la mesa
let QTO=false;const quieta=()=>fly?[fly.b.tg,fly.b.dist,fly.b.az,fly.b.el]:[TG.clone(),dist,az,el],SIM=()=>TALL?[-.1000,.2850]:[-.0100,.1950],CM=calAqui({esp:1.25,listo:()=>!PSR.u,open(){QTO=true},close(){QTO=false},P:[{q0:22,a:11,b:40,sal:V3(0,.040,0),lo:()=>LAB.d,m(){const [x,z]=SIM();return MX(x-mm(LAB.d/2),.0004,z-.0300,-Math.PI/2)},v(){if(QTO)return quieta();const [x,z]=SIM(),K=2*Math.tan(CAM.fov*Math.PI/360)*CAM.aspect;return CAM.aspect>1.5?[V3(x+.002,.004,z-.030),.200,-.05,1.00]:CAM.aspect>1?[V3(x+.012,.004,z-.043),Math.max(.176,.150/K),-.05,1.00]:[V3(x+.018,.004,z-.038+cl(.25*(CAM.aspect-.62),0,.030)),.104/K,-.06,1.00]}}]});
// dónde está el cilindro con el avance u, de 0, en el tubo, a 1, en el punto q (la mesa o el plato de la balanza). Dentro del tubo sube recto; después, por el aire
const lugar=(u,q)=>{const b=GO.worldToLocal(q||V3(SIM()[0],.0002,SIM()[1])),y=YV+OS.y;return ruta([V3(0,y,0),V3(0,YT-.012,0),V3(0,YT+.014,0),V3(0,YT+.048,0),V3(b.x*.55,YT*.86,b.z*.55),V3(b.x,b.y+.075,b.z),b],ease(u))};
/* ================= la masa del cilindro, en la balanza ================= */
// Como con el calibre: sale del tubo, va al plato y, al cerrar, vuelve a entrar y sigue como estaba. fuera(): el cilindro no está en el tubo; ponCil(): lo deja donde le toca
const PSR=pesAqui({b:BAL,d:1,dur:1.45,W:()=>LAB.m*1000,listo:()=>!CM.u[0],open(){QTO=true},close(){QTO=false},tecla(){if(typeof SON==='object')SON.golpe('boton',{v:.18,r:1.12,pos:BAL.g.position})},
 vista:()=>QTO?quieta():[BAL.plato().add(V3(0,.012,.020)),CAM.aspect>1?.37:.35/Math.min(1,CAM.aspect/.75),TALL?-.10:-.24,.66]}),fuera=()=>CM.on||PSR.on||CM.u[0]>0||PSR.u>0,ponCil=()=>CIL.position.copy(PSR.u>0?lugar(PSR.u,BAL.plato()):lugar(CM.u[0]));

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.05,.34],T:[-.02,.38],P:[-.05,.32]};
const LK=()=>TALL?'T':'S';
function layout(){const k=LK(),L=LAY[k];for(const [g,q] of[[GO,'o'],[GB,'b'],[GP,'p'],[GT,'t'],[GCR,'c']]){g.position.set(L[q][0],0,L[q][1]);g.rotation.set(0,L[q][2],0)}for(const q in SOM)SOM[q].position.set(L[q][0],0,L[q][1]);ELG.rotation.y=L.e;LLA.rotation.z=L.l>0?0:Math.PI;GBA.position.set(L.a[0],L.a[1],ROOM.a[2]);CAL_T.position.set(L.k[0],.0004,L.k[1]);CAL_T.rotation.set(-Math.PI/2,0,L.k[2]);BAL.g.position.set(L.w[0],0,L.w[1]);BAL.g.rotation.y=L.w[2];for(const j in CAB)CAB[j].B.g.visible=j===k;SC.updateMatrixWorld(true);DESK.extra=flanco(GBA);if(TALL)DESK.extra.push(...[-1,1].map(k=>V3(k*.057,0,.070).applyMatrix4(BAL.g.matrixWorld)));CM.sync();if(CM.u[0]>0||PSR.u>0)ponCil()}
// la cara de la barrera se lee desde el otro lado del tubo, por encima
const vBar=()=>[V3(0,YB,-.040).applyMatrix4(GO.matrixWorld),.33,Math.PI+GO.rotation.y-.10,.92],vCr=()=>[GCR.position.clone().add(V3(0,.015,0)),.28,LAY[LK()].c[2],.95];
// el tornillo de la válvula: se gira arrastrándolo en círculo
const onVal=()=>{const n=V3(0,0,1).transformDirection(KV.parent.matrixWorld),o=KV.getWorldPosition(V3()),p=planePt(n,o);if(!p)return null;KV.parent.worldToLocal(p);p.sub(KV.position);return Math.atan2(p.y,p.x)};
const KEYS={val:{grab(){const a=onVal();if(a===null)return null;let l=a;return {move(){const b=onVal();if(b===null)return;let d=b-l;d=Math.atan2(Math.sin(d),Math.cos(d));l=b;setU(S.u+d/GIR)},end(){}}},dbl:()=>[KV.getWorldPosition(V3()),.24,.25,.42]},
 // el regulador: arrastrándolo en círculo, o con un toque
 bom:{grab(){const n=V3(0,1,0).transformDirection(KBO.g0.matrixWorld),o=KBO.g0.getWorldPosition(V3()),an=()=>{const p=planePt(n,o);if(!p)return null;KBO.g0.worldToLocal(p);return Math.atan2(p.x,p.z)};let l=an(),v=S.b;if(l===null)return null;return {move(){const b=an();if(b===null)return;const d=Math.atan2(Math.sin(b-l),Math.cos(b-l));l=b;v=cl(v-d/GBO,0,1);setB(v)},end(){}}},tap(){bomba()},dbl:()=>[GP.position.clone().add(V3(0,.04,0)),.40,.05,.55],des:1},
 cero:{tap(){cero()},dbl:()=>vBar(),des:1},modo:{grab:KMO.grab,tap:KMO.tap,mar:KMO.mar,cor:KMO.cor,dbl:()=>vBar(),des:1},
 tub:{dbl:()=>CM.on||PSR.on?false:[V3(0,YV+.004,0).applyMatrix4(GO.matrixWorld),.34,-.10,.30]},fra:{dbl:()=>[V3(0,.085,0).applyMatrix4(GO.matrixWorld),.50,-.05,.28]},bar:{dbl:()=>vBar()},baro:{tap(){BGO.t=0;if(typeof SON==='object')SON.golpe('vidrio',{v:.06,r:.72,fc:1800,pos:BAH.getWorldPosition(V3())});invalidate()},dbl:()=>[BAH.getWorldPosition(V3()),.46,0,.04],des:1},cro:{tap(){if(CRO.hora)return;CRO.pulsa(1);S.run=!S.run;sig()},dbl:()=>vCr(),des:1},...CM.keys,...PSR.keys,bot:{dbl:()=>[GB.position.clone().add(V3(0,.12,0)),.62,-.1,.32]}};
// de cerca, la lámina cabe entera; en apaisado, a la derecha de las lecturas ampliadas
KEYS.lmn={tap(){LMN.toca();invalidate()},dbl:()=>{const a=box.clientWidth/box.clientHeight,t=Math.tan(CAM.fov*Math.PI/360),k=LMN.g.scale.x,d=Math.max(.37*k/2/t,.245*k/(2*t*a)),c=LMN.cen();return [c,d,0,.04]}};tocaM(LMN.g,'lmn');
tag(CI,'tub');tag(BAR,'bar');tag(KV.B,'val');tag(BOT,'bot');tag(LLA.B,'bot');tag(BRO,'baro');tag(AGB,'baro');tag(CRO.B,'cro');tag(CRO.L,'cro');tag(BOM,'bom');tag(KBO.B,'bom');for(const k of['cero','modo']){tag(GCT[k].B,k);GCT[k].z.userData.k=k}zonaV(GB,'bot',RBO+.001,0,.200);zonaV(GO,'fra',RM,0,.125);
cronoK(CRO,{run:()=>S.run,marcha(){S.run=!S.run},cero(){S.t=0}},()=>vCr());for(const b of[...CRO.bt.map(q=>q.B),GCT.cero.B,GCT.modo.B])b.mov=false; // ceden un milímetro: no hace falta rehacer su luz
{const z=(par,g,k,m)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={k,pick:true,noFit:true,noFis:true};par.add(q)};z(GO,new THREE.CylinderGeometry(.0090,.0090,.135,14,1),'tub',MX(0,YV+.012,0));z(GB,new THREE.CylinderGeometry(.0110,.0110,.0260,14,1),'val',ladoZ(0,YBO,.1360))} // zonas algo mayores que la pieza, para cogerla con facilidad
const HLG={val:[KV.B],cro:[CRO.B],bal:[BAL.B]};

/* ================= lo que se lee, de cerca ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// el tubo y el barómetro se leen en la propia escena: aquí, solo lo que en ella queda del revés o pequeño
//@@FILE met_doble.js
const PIN=mkPin('pinL','','El contador de la barrera de luz y el cronómetro, de cerca',{cls:'lect fix'});
// en el móvil, de pie, van siempre en columna y no cuentan en el encuadre: la disposición (LAY.T) no pone nada en esa esquina, y debajo va la bomba
Object.defineProperty(PIN,'zone',{get(){const q=TALL&&box.clientHeight>400;if(q)PIN.el.classList.add('col');return !q}});
{const c=CHR.dom();PIN.el.append(fig('Contador',CNT.dom()),fig('Cronómetro',c));RECU.on=true;RECU.disp(c,CRO.pl)} // de cerca, cuando ya se lee en el aparato, su recuadro se retira

/* ================= aire y presión (vista añadida: en el laboratorio no se ven) ================= */
// Por las gomas, pulsos claros que avanzan con el aire, más deprisa cuanto mayor es el caudal. En el matraz y en el tubo, bajo el cilindro, el gas se tiñe de rojo cuando está más comprimido que en el equilibrio y de azul cuando está más expandido. Por el orificio sale un soplo cada vez que el cilindro lo destapa
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);const AU={ph:0,pp:0,qv:0,P:[]};
{const hot=lin('#e0452a'),cold=lin('#2b78e0');AU.gas=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uD:{value:0},uH:{value:hot},uF:{value:cold}},vertexShader:'varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uD;uniform vec3 uH,uF;varying vec3 vN,vV;void main(){float c=abs(dot(normalize(vN),normalize(vV)));gl_FragColor=vec4(pow(uD>0.?uH:uF,vec3(.4545)),(.05+.50*abs(uD))*smoothstep(0.,.75,c));}'});
 const e=wetMesh(AG,new THREE.SphereGeometry(RM-.0030,44,30),AU.gas,2);e.position.y=YC;AU.col=wetMesh(AG,new THREE.CylinderGeometry(TR0*.96,TR0*.96,1,24,1,true).translate(0,.5,0),AU.gas,2);AU.col.position.y=YC+RM-.0040;
 // pulsos que recorren las gomas
 AU.air=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-6,uniforms:{uS:{value:0},uA:{value:0}},vertexShader:'varying float vS;varying vec3 vN,vV;void main(){vS=uv.x;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform float uS,uA;varying float vS;varying vec3 vN,vV;void main(){float c=abs(dot(normalize(vN),normalize(vV))),t=.5+.5*cos(6.2832*(vS-uS)/.050);gl_FragColor=vec4(1.,.97,.93,uA*pow(t,5.)*smoothstep(.45,.95,c));}'});
 for(const k in CAB)CAB[k].A=CAB[k].g.map(c=>{const L=c.getLength(),g=new THREE.TubeGeometry(c,Math.min(320,Math.round(L/.0040)),GOMR+.0001,14,false),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L);const q=new THREE.Mesh(g,AU.air);q.frustumCulled=false;q.renderOrder=8;q.userData.noFit=true;AG.add(q);return q});
 AU.sop=[0,1,2,3,4,5].map(()=>{const q=new THREE.Mesh(new THREE.SphereGeometry(.0024,12,8),new THREE.MeshBasicMaterial({color:cold,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));q.userData.noFit=true;q.layers.set(6);q.renderOrder=9;AG.add(q);return q})}
const ORI=V3(TR1*Math.sin(.62),YV+.0040,TR1*Math.cos(.62)),ORD=V3(Math.sin(.62),0,Math.cos(.62));
function augStep(dt){const k=LK();for(const j in CAB)for(const q of CAB[j].A)q.visible=j===k;AU.ph=(AU.ph+dt*OS.q/(Math.PI*.0035*.0035)*1.6)%.05;AU.air.uniforms.uS.value=AU.ph;AU.air.uniforms.uA.value=S.u<=0?0:.35+.45*Math.min(1,OS.q/2.4e-6);const fu=CM.u[0]>0||PSR.u>0;AU.gas.uniforms.uD.value=fu?0:cl((OS.p-PH.peq)/520,-1,1);AU.col.scale.y=Math.max(.001,YV+OS.y-AU.col.position.y);const Qv=fu?0:OS.Qv;
 AU.qv+=(Qv-AU.qv)*Math.min(1,dt*(Qv>AU.qv?40:9));AU.pp=(AU.pp+dt*2.6)%1;const f=Math.min(1,AU.qv/4.5e-6),n=AU.sop.length;AU.sop.forEach((q,i)=>{const u=(AU.pp+i/n)%1;q.position.copy(ORI).addScaledVector(ORD,.002+u*.034);q.position.y+=u*u*.006;q.position.applyMatrix4(GO.matrixWorld);q.scale.setScalar(.6+1.5*u);q.material.opacity=f*.55*(1-u)*Math.min(1,u*10)})}
function augSync(on){AG.visible=on;if(on)augStep(0)}

/* ================= panel ================= */
const IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.200 9.600 6 2 10.800Z" fill="currentColor"/></svg>',IS='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><rect x="1.200" y="1.700" width="8.600" height="8.600" rx="1" fill="currentColor"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcSl(()=>CM.on?CM.sl():{l:()=>'Válvula',n:'Válvula de la botella',a:0,b:1,s:.001,f:.005,g:()=>S.u,w:setU,hl:'val'});
mcActs([{go:true,h:()=>S.run?IS+'<span>Parar</span>':IP+'<span>Empezar</span>',on:crono,off:()=>(CM.on||PSR.on)&&!S.run},{h:()=>CM.on?IB+'<span>Volver</span>':'<span>Medir <i>d</i></span>',on:()=>CM.on?CM.hide():CM.show()},{h:()=>PSR.on?IB+'<span>Volver</span>':'<span>Pesar</span>',on:()=>PSR.on?PSR.hide():PSR.show()}]);
const IPO='<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1.200 V6 M3.700 2.900 A4.600 4.600 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
mcActs([{h:()=>IPO+'<span>Bomba</span>',on:bomba,act:()=>S.b>0},{h:()=>'<span>Barrera</span>',on(){if(WIN)WIN.hide();if(CM.on)CM.hide(false);if(PSR.on)PSR.hide(false);zoomTo('bar',...vBar())}}]);
// la lámina, a la derecha del montaje; si no cabe, a la izquierda del barómetro. El profesor pidió (27 dic 2026) que no la cruzara ninguna varilla y que tuviera aire alrededor, para no saturar: si no lo hay en ningún lado, no se pone
viste(LMN,{p:()=>LK()==='T'?[.20,.50]:[-.46,.38],k:[.90,.66],r:[.16,.3],yb:-.008,ai:.026,hz:{x:[.44,.60],t:[[.86,.325],[.80,.310],[.74,.295],[.68,.280]]},li:()=>{if(LK()==='T')return altosM(.14);const o=GO.position,b=GB.position;return [CAB.S.B,...BODIES.filter(q=>{for(let g=q.g;g;g=g.parent)if(g===GBA)return true;return false}),[[o.x-.080,0,o.z-.110],[o.x+.080,.330,o.z+.030]],[[o.x+.138,0,o.z-.112],[o.x+.162,.360,o.z-.092]],[[o.x+.080,YB-.007,o.z+ZBR-.007],[o.x+.236,YB+.007,o.z+ZBR+.007]],[[o.x+.080,YP-.022,o.z-.130],[o.x+.206,YP+.022,o.z-.070]],[[b.x-RBO,0,b.z-RBO],[b.x+RBO,.200,b.z+RBO]]]}});
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,LMN,OS,PH:()=>PH,setU,crono,CM,CMV,SIM,lugar,simStep,simSettle,CIL,PSR,BAL,YV,YB,YHZ,LAY,CAB,GO,GB,GP,GT,GBA,GCR,CNT,CRO,baroAng,AU,KBO,setB,bomba,cero,setMo,GCT,vis:visor_,MANDOS:{AGU,KBO,KV,cero:GCT.cero.g,modo:GCT.modo.g}};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({lmn:1,val:0,baro:1,cro:1,bom:h=>h.object.parent===BOM.g});

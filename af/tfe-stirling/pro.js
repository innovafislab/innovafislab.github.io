/* ================= los pasos de la práctica: calibrar, pesar el mechero, encenderlo, apagarlo y volver a pesarlo ================= */
// AN: lo que se está moviendo. Los pasos los hace la mano (MEH, en mano.js); si aún no ha llegado, las cosas se mueven solas, con los tiempos de anima. cal: se calibra el medidor; pe0: el mechero, lleno, va de la mesa a la balanza; enc: baja de ella (o, si está en la mesa, desde ahí), se enciende y va a su hueco, bajo el tubo; apa: sale de su hueco a la mesa y se apaga soplando; pes: va de la mesa a la balanza; imp: se empuja el volante. El mechero y el encendedor solo cuentan como móviles mientras se mueven, y la animación espera a que la luz de lo quieto se rehaga sin ellos: así ninguno deja atrás su sombra
let AN=null;
// un doble clic solo acerca la vista: al deshacer sus dos toques, el motor devuelve S y D a como estaban, y con D.an se quita la animación que hubiera empezado el primero
Object.defineProperty(D,'an',{enumerable:true,get:()=>AN?AN.k:'',set:v=>{if(AN&&v!==AN.k)applyState()}});
const enB=(x,y,z)=>V3(x,y,z).applyMatrix4(GBQ.matrixWorld),PCR=()=>V3(0,.030,0).applyMatrix4(GRC.matrixWorld),BALM=balM(BAL,()=>S.ba),SUE=[MEC,ENC],prende=()=>{S.fu=true;S.t=0;S.hora=0;S.pa=null;S.cro=1;pulsaC(0,1)},
 // se apaga la llama y se para el cronómetro
 extingue=()=>{S.fu=false;D.ll*=D.fk;D.fk=1;if(S.cro&&!S.hora){S.cro=0;S.pa=null;pulsaC(0,1)}sig()},
 sueltas=on=>{for(const b of SUE){b.mov=on;if(!on)b.w=null}if(HQ&&on)BAKE.re=BAKE.want=true;else if(HQ)BAKE.request();invalidate()},
 // el soplo que apaga la llama, t segundos después de empezar: la tumba hacia el otro lado, tiembla y se encoge, y a los 0,55 s se apaga. Con t < 0, nada
 TSOP=.95,soplo=t=>{const U=LLM.uniforms;U.uB.value=t>0?sst(0,.13,t)*(1-sst(.70,TSOP,t)):0;if(t<=0){D.so=0;return}if(!D.so){D.so=1;SON.sopla(enB(0,YME,0))}if(S.fu){D.fk=1-.70*sst(.22,.55,t);if(t>=.55)extingue()}},
 lista=(o,dt)=>{if(!o.esp)return true;o.w=(o.w||0)+dt;if((BAKE.busy||BAKE.want)&&o.w<1.5)return false;o.esp=false;return true};
// los tres sitios del mechero: p, el plato de la balanza; e, la mesa, junto al motor, donde se enciende; h, su hueco de la placa
const SIB={p:V3(),e:V3(),h:V3()},_qb=V3();
function sitios(){const L=LY();SIB.p.copy(BAL.plato());SIB.p.y+=.0002-YPB;SIB.e.set(L.q[0],.0002-YPB,L.q[1]);SIB.h.copy(enG(XBQ,0,ZC))}
const ponB=p=>{GBQ.position.copy(p);GBQ.updateMatrixWorld(true);uFC.value.copy(enB(0,YME+.0080,0));LLM.uniforms.uS.value=1-sst(.004,.030,Math.hypot(p.x-SIB.h.x,p.z-SIB.h.z))},
 // de la balanza a la mesa; y de la mesa al hueco, en el que entra por la derecha, deslizándose sobre su fondo, que está más alto que la mesa. u: de 0 a 1
 viaP=u=>{_qb.lerpVectors(SIB.p,SIB.e,sst(.10,.94,u));_qb.y=SIB.p.y+(SIB.e.y-SIB.p.y)*sst(.25,1,u)+.045*Math.sin(Math.PI*sst(0,1,u));return _qb},
 viaH=u=>{_qb.lerpVectors(SIB.e,SIB.h,sst(.26,1,u));_qb.y=SIB.e.y+(SIB.h.y+.0007-SIB.e.y)*sst(0,.34,u)-.0007*sst(.94,1,u);return _qb};
// el encendedor. s: de 0, tumbado en la mesa, a 1, con la llama en la mecha. Llega por detrás y por la derecha, casi tumbado: así se ve prender la mecha, y no toca la ruedecilla
const EPO={a:V3(),b:V3(),qa:new THREE.Quaternion(),qb:new THREE.Quaternion()};
function ponE(s){const L=LY().l,E=EPO;E.qa.setFromRotationMatrix(MX(0,0,0,Math.PI/2,L[2]));E.a.set(L[0],.0060,L[1]);
 if(s>0){const d=V3(Math.cos(.524),0,-Math.sin(.524)),u=V3(0,1,0),c=Math.cos(1.50),n=Math.sin(1.50),x=d.clone().multiplyScalar(c).addScaledVector(u,n),y=d.clone().multiplyScalar(-n).addScaledVector(u,c);E.qb.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,V3().crossVectors(x,y)).multiply(MX(0,0,0,0,-1.309)));
  E.b.copy(SIB.e).add(V3(0,YBQ+.0314,0)).addScaledVector(d,.0095).sub(ENB.clone().applyQuaternion(E.qb));GEN.position.lerpVectors(E.a,E.b,s);const a=Math.sin(Math.PI*s);GEN.position.y+=.045*Math.pow(a,1.4);GEN.quaternion.copy(E.qa).slerp(E.qb,s)}else{GEN.position.copy(E.a);GEN.quaternion.copy(E.qa)}
 GEN.updateMatrixWorld(true);LLE.position.copy(ENB).applyMatrix4(GEN.matrixWorld);LLE.position.y-=.0016}
// cada cosa en su sitio, sin nada a medias
function pone(){AN=null;sitios();GCH.position.set(0,0,0);D.fk=1;if(!(D.mo>0&&D.mo<TMO.f)){MBA.ve(0);saltaUi(false)}ponB([SIB.p,SIB.h,SIB.e][S.b]);ponE(0);D.le=0;LLE.visible=false;BALM.pon(S.b?0:S.m);sueltas(false)}
/* ----- cronómetro: i, el pulsador: 0, marcha y paro; 1, parcial y a cero; 2, la hora ----- */
const horaTxt=()=>{const d=new Date(),z=v=>String(v).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())+','+z(d.getSeconds())},cronoTxt=()=>S.hora?horaTxt():chrTxt(S.pa??S.t),
 pulsaC=(i,v)=>{D['q'+i]=.13;D.tc=9;SON.tecla(PCR(),.45);SON.pitido(PCR(),v);sig()};
function cronoD(){S.hora=0;S.cro=S.cro?0:1;S.pa=null;pulsaC(0,1)}
function cronoI(){S.hora=0;if(S.pa!==null)S.pa=null;else if(S.cro)S.pa=S.t;else S.t=0;pulsaC(1,.8)}
function cronoM(){S.hora=S.hora?0:1;pulsaC(2,.8)}
function crono(dt){let m=false;D.tc+=dt;if(D.tc>=.030){D.tc=0;if(CHR.set(cronoTxt()))m=true}for(let i=0;i<3;i++){const q='q'+i,z='z'+i,d=(D[q]>0?1:0)-D[z];D[q]=Math.max(0,D[q]-dt);if(d){D[z]+=cl(d,-dt*22,dt*22);MVC.gira(i,0,-.0014*D[z]);m=true}}return m||S.cro&&S.pa===null&&!S.hora||D.q0+D.q1+D.q2>0}
/* ----- los pasos ----- */
// El medidor, al encenderse, pide que se calibre con el motor frío: primero la diferencia de temperaturas, y entonces enseña OT; después, con el émbolo en su punto más bajo, el volumen
function calibra(i){if(AN)return;if(S.cal===2){boton(i);D.cal=1.1;D.tn=9}else if(i===1){boton(1);S.cal=1;D.tn=9}else if(S.cal===1){calibrar();return}else boton(2);sig()}
function calibrar(luego){if(AN||S.cal===2||MANO_())return;if(MEH.hay())MEH.cal(luego);else AN={k:'cal',t:S.cal?.45:0,luego};sig()}
// mientras la mano pone o quita el medidor de par, el mechero espera
function enciende(){if(AN||S.fu||MANO_())return;if(S.cal<2){calibrar('enc');return}if(MEH.hay()){MEH.enc();sig();return}AN={k:'enc',t:S.b?.74:0,b:S.b,esp:true};sueltas(true);sig()}
function apaga(){if(AN||!S.fu||MANO_())return;if(MEH.hay()){MEH.apa();sig();return}AN={k:'apa',t:0,esp:true};sueltas(true);sig()}
function pesar(){if(AN||S.fu||!S.b||MANO_())return;if(MEH.hay()){MEH.pesa();sig();return}AN={k:GASTA()?'pes':'pe0',t:0,esp:true};sueltas(true);sig()}
const mechero=()=>S.fu?apaga():S.b&&S.p===1?pesar():enciende();
function anima(dt){const o=AN;if(!o)return false;if(!lista(o,dt))return true;if(o.paso)return o.paso(dt);const t0=o.t,t=o.t+=dt,pasa=x=>t0<x&&t>=x;
 if(o.k==='cal'){if(S.cal===0&&t>=.10){boton(1);S.cal=1;D.tn=9;mcSync()}
  // el volante se lleva con la mano hasta que el émbolo queda abajo del todo
  if(o.a===undefined&&t>=.70){o.a=D.tv%DPI;o.d=DPI*Math.ceil((o.a+1.4)/DPI)-o.a;D.w=D.im=0;SON.empuja(enG(AX,AY,ZC))}if(o.a!==undefined&&t<1.95){D.tv=D.th=o.a+o.d*sst(.70,1.80,t);postura(D.tv,D.tv)}
  if(pasa(2.10)){D.tv=D.th=0;postura(0,0);boton(2);S.cal=2;D.tn=9;mcSync()}if(t>=2.40){AN=null;sig();if(o.luego)enciende()}}
 else if(o.k==='enc'){
  // sube de la balanza y se posa en la mesa; se levanta la chimenea, se acerca el encendedor y prende la mecha: en ese instante arranca el cronómetro
  ponB(t<.85&&!o.b?viaP(t/.85):t<2.96?SIB.e:viaH(cl((t-2.96)/1.13,0,1)));GCH.position.y=.060*(sst(.78,1.14,t)-sst(2.50,2.90,t));ponE(sst(.74,1.40,t)-sst(2.10,2.76,t));BALM.pon(t<.07&&!o.b?S.m:0);
  if(pasa(.05))SON.cristal(enB(0,HB,0),.10,.7);if(!o.b&&pasa(.82))SON.cristal(enB(0,HB,0),.22,.62);if(pasa(1.44)){D.le=1;SON.prende(LLE.position)}
  if(pasa(1.86))prende();if(pasa(2.10))D.le=0;if(pasa(2.88))SON.cristal(enB(0,HB,0),.20,.9);if(pasa(3.96))SON.metal(enB(0,HB,0),.16,.8);
  if(t>=4.12){S.b=1;pone();sig()}}
 else if(o.k==='apa'){ponB(viaH(1-cl(t/1.05,0,1)));soplo(t-1.40);if(pasa(.05))SON.metal(enB(0,HB,0),.12,.8);if(pasa(1.02))SON.cristal(enB(0,HB,0),.18,.62);if(t>=2.50){soplo(-1);S.b=2;pone();sig()}}
 // pe0, pes: al posarlo, la balanza tarda un momento en quedarse quieta
 else{ponB(viaP(1-cl(t/.95,0,1)));BALM.pon(t<.88?0:t<.98?S.m*.63:t<1.10?S.m+.9:t<1.22?S.m-.3:S.m);if(pasa(.05))SON.cristal(enB(0,HB,0),.10,.7);if(pasa(.90))SON.cristal(enB(0,HB,0),.20,.62);if(t>=1.38){S.b=0;pone();sig()}}
 return true}

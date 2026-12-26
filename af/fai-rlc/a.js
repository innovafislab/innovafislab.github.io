/* ================= el montaje, como en las fotos del laboratorio ================= */
// En serie: generador → cable rosa → caja de resistencias → cable rojo → bobina → condensador → cable negro → generador. La sonda del osciloscopio mide la tensión del condensador
const HP=COD.ini('rlc');
const OSC=osciloscopioD({k:'osc',trazo:(x,s)=>trazoOsc(x,s),T:{a0:-54,a1:54,v0:3,v1:0},V:{a0:-54,a1:54,v0:3,v1:0},Y:{a0:-560,a1:140,v0:-1.6,v1:.4},X:{a0:-720,a1:0,v0:8,v1:0}});
const GEN=generadorD('gen'),CAJ=cajaDecadas('caj'),PRO=protoboard('pro');
/* ----- lo que va enchufado en cada aparato: por dónde sale cada cable ----- */
const EX={};
{const B=EX.Bo=new CuerpoF(OSC.g);EX.so=bncS(B,MX(mm(OD.ch1[0]),mm(OD.ch1[1]),mm(OD.ch)));B.done()}
{const B=EX.Bg=new CuerpoF(GEN.g);EX.ge=bncG(B,MX(mm(GN.bn[1]),mm(GN.by),mm(GN.p+1.6)));B.done()}
{const B=EX.Bc=new CuerpoF(CAJ.g);EX.pn=clavA(B,CAJ.bn.n,FC.roj,-150);EX.pr=clavA(B,CAJ.bn.r,FC.roj,-30);B.done()}
/* ----- la bobina, el condensador, las pinzas y la sonda, en la placa ----- */
const CAPT=()=>({2.2:'222',2.7:'272',3.3:'332',3.9:'392',4.7:'472'})[HP.CL]; // el valor del condensador, escrito en él como en los de verdad: dos cifras y el número de ceros, en picofaradios
const eje=(p,f,w)=>{const z=f.clone().normalize(),x=w.clone().addScaledVector(z,-w.dot(z)).normalize(),y=z.clone().cross(x);return new THREE.Matrix4().makeBasis(x,y,z).setPosition(p)}; // z, hacia donde mira; x, lo más cerca posible de w
{const B=EX.Bp=new CuerpoF(PRO.g),V=(x,y,z)=>V3(mm(x),mm(y),mm(z)),x1=PBx(42),x2=PBx(48),zc=PBz('c');
 // bobina, de pie sobre sus patas
 const bo=mul(MX(mm(x1+8.8),mm(25.5),mm(-15.5)),MX(0,0,0,-.20,.25,.05));bobR(B,bo);const pb=x=>{const q=hacia(bo,mm(x),.0002,0),e=hacia(bo,mm(x),-.004,0);return [[q.x,q.y+.001,q.z],[e.x,e.y,e.z]]};
 pataC(B,[...pb(-1.6),[mm(x1+2.6),mm(19.4),mm(zc-3.4)],[mm(x1+.3),mm(16.6),mm(zc-.5)],[mm(x1),mm(12),mm(zc)],[mm(x1),mm(5),mm(zc)]]);pataC(B,[...pb(1.6),[mm(x2-1.8),mm(21),mm(zc-2.6)],[mm(x2-.2),mm(18.8),mm(zc-.4)],[mm(x2),mm(13),mm(zc)],[mm(x2),mm(5),mm(zc)]]);
 // condensador, a caballo del canal
 const co=MX(mm(x2),mm(16.2),0,0,-Math.PI/2);conL(B,co);for(const s of[1,-1])pataC(B,[[mm(x2),mm(16.8),mm(s*1.25)],[mm(x2),mm(15.2),mm(s*1.5)],[mm(x2),mm(13.6),mm(s*3.3)],[mm(x2),mm(12.2),mm(s*3.8)],[mm(x2),mm(5),mm(s*3.81)]],.00028);
 letreros(B,[{w:6.6,h:2.6,m:mul(bo,MX(0,.01128,0,-Math.PI/2)),f:(c,a,h)=>{c.fillStyle='#e4e6e4';tF(c,'106C',a/2,2.1,2.35,'center',800)}},{w:2.5,h:1.2,m:mul(co,MX(0,.0024,.00143)),f:(c,a,h)=>{c.fillStyle='rgba(60,36,8,.9)';tW(c,CAPT(),a/2,1.02,1.15,2.3,'center',700)}}],44,'cmp');
 // pinza roja, en la pata de la izquierda de la bobina
 const f1=V(-.30,-.46,.84),p1=V(x1,13.9,zc);EX.cr=cocoF(B,eje(p1.clone().addScaledVector(f1.clone().normalize(),.0040),f1,V3(0,1,0)),FC.roj);
 // pinza grande, tumbada de lado, en la pata de masa del condensador, con la clavija negra en la cola
 const f2=V(1,-.022,-.045),p2=V(x2,12.9,3.81),mc=cocoM(B,eje(p2.clone().addScaledVector(f2.clone().normalize(),.0036),f2,V3(0,1,0)));EX.cb=clavR(B,mul(mc.cola,MX(0,0,.0095)));
 // pinza negra de la masa de la sonda, en la cola de la grande
 const ct=hacia(mc.q,0,0,-.0052),f3=V(-.22,-.62,-.76);EX.cm=cocoF(B,eje(ct.clone().addScaledVector(f3.clone().normalize(),.0050),f3,V3(1,0,0)),FC.ngb,.92);
 EX.xC=V3(mm(x2),mm(18),0);EX.xL=hacia(bo,0,.0058,0);EX.bo=bo;B.done()}
/* ----- la sonda: el gancho, en la otra pata de la bobina; el cuerpo, apoyado en el canto de la placa y en la mesa. Se gira alrededor del gancho para cada colocación (0: hacia la derecha; positivo: hacia delante) ----- */
const SDA=(()=>{const g=new THREE.Group();PRO.g.add(g);g.position.set(mm(PBx(48)+.4),mm(18.9),mm(PBz('c')));const B=new CuerpoF(g),b=V3(1,-.0757,0).normalize(),O={g,B,e:sondaG(B,eje(V3(),b.clone().negate(),V3(0,0,1))),get W(){return g.matrixWorld}};B.done();return O})();
/* ----- empalme en Y, en la mesa ----- */
const EMP=apa('emp');{const B=EMP.B=new CuerpoF(EMP.g);EX.em=empY(B,MX(0,.0041,0));B.done()}
/* ----- cables ----- */
// (en el comprobador físico, cada cable con su nombre: ,hazF( )
const HZ=hazF(SC,{co:{mt:FC.coax,r:.00255,s:220,k:12},ro:{mt:FC.rosa,r:.0017,s:150},ne:{mt:FC.negro,r:.0017,s:200},rj:{mt:FC.rojo,r:.0017,s:150},ma:{mt:FC.negro,r:.0011,s:150},so:{mt:FC.sond,r:.0020,s:240},re:{mt:FC.red,r:.0034,s:150,k:12},rg:{mt:FC.negro,r:.0013,s:150}});
/* ================= lo que no se ve: corriente, carga del condensador y campo de la bobina ================= */
const COR=corrientes(HZ,['co','ro','rj','ne']);for(const [k,r] of[['co',.00255],['ro',.0017],['rj',.0017],['ne',.0017]])COR.L[k].r=r;
COR.pon=()=>{for(const n of Object.keys(COR.L)){const e=COR.L[n],c=HZ.c[n];if(e.c===c||!c)continue;e.c=c;e.q.geometry.dispose();e.q.geometry=new THREE.TubeGeometry(c,Math.min(300,Math.max(60,Math.round(c.L/.004))),e.r,9,false);e.m.uniforms.uL.value=c.L}};
const AUG=new THREE.Group();PRO.g.add(AUG);AUG.visible=false;
// signos a los dos lados del condensador, y líneas del campo de la bobina: un dipolo
const QP=cargas(AUG,[0,1,2,3,4,5].map(i=>[EX.xC.x+(i%2?.0007:-.0007),mm(15.2+i*1.32),-.0036-(i%3)*.0005]),1,.0021),QN=cargas(AUG,[0,1,2,3,4,5].map(i=>[EX.xC.x+(i%2?-.0007:.0007),mm(15.2+i*1.32),.0036+(i%3)*.0005]),-1,.0021);
const MLB=new THREE.MeshBasicMaterial({color:lin(LB_COL),transparent:true,opacity:.9,depthTest:false,depthWrite:false,toneMapped:false}),LFB=[];for(const [R,n] of[[.0125,4],[.021,4]])for(let j=0;j<n;j++){const f=j/n*2*Math.PI+(n===4&&R>.02?.4:0),P=[];for(let i=0;i<=40;i++){const t=.16+(Math.PI-.32)*i/40,r=R*Math.pow(Math.sin(t),2)+.0022;P.push([r*Math.sin(t)*Math.cos(f),.0058+r*Math.cos(t)*1.35,r*Math.sin(t)*Math.sin(f)])}const g=new THREE.Group();AUG.add(g);g.applyMatrix4(EX.bo);LFB.push(lineaB(g,P,{n:60,r:.00022,flechas:[.5],m:MLB}))}
// el punto blanco que recorre la señal en la pantalla. pon([X, Y, opacidad]), en puntos de la pantalla
const PTO=(()=>{const m=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,toneMapped:false}),q=augN(new THREE.Mesh(new THREE.CircleGeometry(.00125,28),m)),[cx,cy,w,h,z]=OD.lcd;OSC.g.add(q);q.visible=false;q.renderOrder=5;return {q,pon(p){q.visible=!!p;if(!p)return;m.opacity=p[2];q.position.set(mm(cx+(p[0]/800-.5)*w),mm(cy+(.5-p[1]/480)*h),mm(z+.3))}}})();
/* ================= rótulos en la mesa ================= */
const RTC=mesaT(0,0,0,'BOBINA','CONDENSADOR',.150);RTC.userData.noFit=false; // cuenta para el encuadre: el panel no puede taparlo
/* ================= lo que se mueve ================= */
mueven(CAJ.S.g);SDA.B.mov=false; // la sonda solo cambia de sitio con la colocación
// el mueble de la mesa, con sus cajones, gris cálido (mueble_mate.js)
muebleMate();

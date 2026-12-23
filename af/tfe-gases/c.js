/* ================= estado y física ================= */
// Aire en una botella de volumen V. El filamento le da la potencia U·I; el aire se calienta θ grados y su presión sube Δp. El aceite del manómetro se aparta a·Δp y deja algo más de volumen
const RGA=8.3145,VMX=18,TPE=110,ACEL=34,TAW=.34,AM=.855e-8; // tensión máxima; lo que tarda el aire en ceder su calor a la pared (s); cuánto se acelera con la llave abierta; retraso del filamento (s); a, en m³/Pa
// Lo que cambia de un montaje a otro y se conserva durante la sesión: presión (hPa) y temperatura (°C) del laboratorio, volumen (L), capacidad calorífica molar del aire, resistencia del filamento (Ω) y calibración de los polímetros
function newLab(){const u=a=>(rnd()-.5)*2*a;return {p:Math.round(934+12*rnd()),Ta:20.6+2.3*rnd(),V:10*(1+u(.004)),cv:20.78*(1+u(.003)),R:54*(1+u(.03)),ku:1+u(.003),ki:1+u(.004)}}
let LAB=newLab();const SESV=1;
// v: tensión de la fuente (V); ll: llave abierta al aire (1) o cerrada (0); t: tiempo del cronómetro (s)
const initState=()=>({v:7.5,ll:0,t:0});
let S=initState();
// D: pulsado; θ del aire (K); q: energía que el filamento aún no ha cedido (J); d: cambio relativo de la cantidad de gas; dp: presión de más (Pa); m, mv: lo que marca el aceite (hPa) y su velocidad; k: giro de la llave (0, cerrada); b: pulsador; kv: mando de tensión; I, U: lo que miden los polímetros; na: vaivén de la presión del laboratorio; ck: reloj; e1, e2: cuándo se pone en marcha y se para el cronómetro; bt: su tecla, hundida
const D={on:0,th:0,q:0,d:0,dp:0,m:0,mv:0,k:0,b:0,kv:7.5,I:0,U:0,na:0,tt:9,tc:9,te:9,cu:0,ck:0,e1:null,e2:Infinity,bt:0,bq:0};
const pPa=()=>LAB.p*100,TK=()=>LAB.Ta+273.15,moles=()=>pPa()*LAB.V*1e-3/(RGA*TK()),Rh=()=>LAB.R*(1+.009*D.q),corr=()=>S.v/(Rh()+1.25),pot=()=>{const i=corr();return i*i*Rh()};
function fisica(dt){const p=pPa(),V=LAB.V*1e-3,ab=cl((D.k-.55)/.35,0,1),n=moles(),h=ab>0?ACEL:1;
 if(D.on)D.q+=pot()*dt;const w=D.q*(1-Math.exp(-dt/TAW));D.q-=w;const d0=D.dp;
 D.th+=(w-p*AM*D.dv)/(n*LAB.cv)-D.th*(1-Math.exp(-dt*h/TPE));if(ab>0)D.d-=D.dp/p*(1-Math.exp(-dt*ab/.09));
 D.dp=p*(D.th/TK()+D.d)/(1+AM*p/V);D.dv=D.dp-d0;
 D.na+=(-D.na*.12+(rnd()-.5)*.011/Math.sqrt(Math.max(dt,1e-3)))*dt;
 const o=cl(D.dp/100+D.na*.4,-.12,2.42);D.mv+=((o-D.m)*110-19*D.mv)*dt;D.m+=D.mv*dt}
D.dv=0;
// El cronómetro va en la otra mano: se pone en marcha al apretar el pulsador y se para al soltarlo, cada vez con un retraso de hasta una décima de segundo
const mano=()=>.004+.096*rnd();
function cronometra(dt){const c0=D.ck;D.ck+=dt;if(D.e1===null)return;for(const e of[D.e1,D.e2])if(e>c0&&e<=D.ck){D.bq=.13;SON.tecla(PCR(),.55)}S.t=Math.max(0,Math.min(D.ck,D.e2)-D.e1);if(D.ck>D.e2)D.e1=null}
const CIF=[false,false,false,false],PAN=()=>[CRO.d,VOL.d,AMP.d,EST.d];
function pantallas(dt){D.tt+=dt;D.te+=dt;D.tc+=dt;const i=D.on?corr():0,k=1-Math.exp(-dt/.10);D.I+=(i-D.I)*k;D.U+=(i*Rh()-D.U)*k;
 if(D.tc>=.030||D.e1===null){D.tc=0;if(CHR.set(chrTxt(S.t)))CIF[0]=true}
 if(D.tt>=.32){D.tt=0;const r=()=>rnd()+rnd()-1,q=D.I<2e-4;if(PGV.set((q?0:D.U*LAB.ku+r()*.008).toFixed(2)+'|V'))CIF[1]=true;if(PGA.set((q?0:D.I*1000*LAB.ki+r()*.08).toFixed(1)+'|mA'))CIF[2]=true}
 if(D.te>=2.5){D.te=0;if(EMD.set(LAB.p+'|'+(LAB.Ta+(rnd()-.5)*.06).toFixed(1)))CIF[3]=true}}
/* ----- lo que se mueve ----- */
const LY=()=>LAY[TALL?'T':'S'],LD={m:0,k:-1,b:-1},vz=V3(),enM=(s,v=0,z=0)=>enT(s,v,z).applyMatrix4(GM.matrixWorld),esf=(v,r)=>ZN.L.push([v.x,v.y,v.z,r]);
function pieza(){aceite(D.m*HPA);GKY.rotation.z=LY().ho*Math.PI/2*D.k+.05;PUL.g.position.y=PK.H-.0026*D.b;const z=GOL.y(23,9,.012);MV.gira(0,-angV(D.kv)+z);MV.gira(1,-angA(1)-z);MV.gira(2,0,-.0014*D.bt);const u=GS.man.userData.u?GS.man.userData.u.uTe:GS.man.uniforms.uTe;u.value.set(GOL.y(4.6,2.4,.0030),GOL.y(6.1,2.8,.0012,.7),GOL.y(3.9,2.2,.0022,.3),GOL.t*.35)}
function mueve(){const a=Math.abs(D.m-LD.m)>2e-4,b=Math.abs(D.k-LD.k)>1e-4,c=Math.abs(D.b-LD.b)>1e-3,g=GOL.t<2.2;const m0=LD.m;pieza();
 if(a){const s=(D.m+m0)/2*HPA;esf(enM(s),Math.abs(D.m-m0)*HPA/2+.0065);LD.m=D.m;if(Math.abs(uLv.value-(LD.lv??0))>4e-5){LD.lv=uLv.value;vz.set(XBU,YBU,0).applyMatrix4(GM.matrixWorld);esf(vz,.0225)}}
 if(b){LD.k=D.k;vz.set(0,YK,.008).applyMatrix4(GB.matrixWorld);esf(vz,.038)}if(c){LD.b=D.b;vz.set(PK.p[0],PK.H,PK.p[1]).applyMatrix4(GP.matrixWorld);esf(vz,.014)}
 if(g){const h=CAB[TALL?'T':'S'].ho;for(let i=0;i<=8;i++){h.getPointAt(i/8,vz);esf(vz,.030)}}}
function paso(dt){if(dt<=0)return 1;if(D.on&&dt>.25)dt=.25;for(let q=dt;q>1e-6;q-=.01)fisica(Math.min(q,.01));cronometra(dt);D.bq=Math.max(0,D.bq-dt);
 const an=(k,q,v)=>{const d=q-D[k];if(!d)return false;D[k]+=cl(d,-dt*v,dt*v);return true},mk=an('k',S.ll,2.6),mb=an('b',D.on,16),mv=an('kv',S.v,34),mc=an('bt',D.bq>0?1:0,22),g=GOL.paso(dt);
 mueve();pantallas(dt);suena(dt);PAN().forEach((m,i)=>{if(CIF[i]){CIF[i]=false;ZN.cifra(m)}});if(aireStep(dt))aireZonas();
 if(ZN.L.length)return true;return D.on||mk||mb||mv||mc||D.e1!==null||g||GOL.t<2.2||D.q>1e-3||Math.abs(D.dp/100-D.m)>.004?1:110}
const sig=()=>{mcSync();sigue()};
/* ----- lo que se puede hacer ----- */
const PPU=()=>V3(PK.p[0],PK.H,PK.p[1]).applyMatrix4(GP.matrixWorld),PLL=()=>V3(0,YK,0).applyMatrix4(GB.matrixWorld),PFU=()=>V3(FUN.kx[0],FUN.y0+FUN.ky,.012).applyMatrix4(GF.matrixWorld),PCR=()=>V3(.02,.010,-.02).applyMatrix4(GR.matrixWorld);
function calienta(on){on=on?1:0;if(on===D.on)return;D.on=on;if(on){S.t=0;D.e1=D.ck+mano();D.e2=Infinity}else if(D.e1!==null)D.e2=Math.max(D.e1+.01,D.ck+mano());D.tt=Math.min(D.tt,.05);SON.pulsa(PPU(),on);sig()}
function llave(a){S.ll=a===undefined?1-S.ll:a?1:0;SON.grifo(PLL());if(S.ll&&Math.abs(D.dp)>8)SON.aire(PLL(),Math.abs(D.dp)/100);sig()}
let tuV=7.5;function setV(v){v=Math.round(cl(v,0,VMX)*10)/10;if(v===S.v)return;S.v=v;if(Math.abs(v-tuV)>=.25){tuV=v;SON.tecla(PFU(),.35);SON.roce({f:[['bandpass',1400,2.2]],v:.012,a:.005,d:.022,p:PFU()})}sig()}
GOL.L.push(k=>{D.mv+=.42*k;SON.mesa(k);SON.cristal(V3(0,.2,0).applyMatrix4(GB.matrixWorld),.22*k,.42)});
/* ================= todo en su sitio ================= */
const VW={S:[.02,.36],T:[.02,.50],P:[.02,.35]};
function coloca(){const L=LY(),t=L.t;for(const [g,k] of[[GB,'b'],[GM,'m'],[GP,'i'],[GA,'a'],[GV,'v'],[GF,'t'],[GR,'r']]){g.position.set(L[k][0],k==='b'?YTA:0,L[k][1]);g.rotation.y=L[k][2]}GE.position.set(t[0]+L.e[0],YES,t[1]+L.e[1]);GE.rotation.y=t[2];GK.rotation.y=L.k-L.b[2];GTR.rotation.y=L.mt;for(const k in CAB)CAB[k].B.g.visible=k===(TALL?'T':'S');pieza()}
function layout(){coloca();SC.updateMatrixWorld(true);ZAI=null}
function applyState(){D.kv=S.v;D.k=S.ll;D.tt=D.te=D.tc=9;pantallas(0);CIF.fill(false);coloca();Object.assign(LD,{m:D.m,k:D.k,b:D.b,lv:uLv.value});invalidate()}
function reinicio(){S=initState();Object.assign(D,{on:0,th:0,q:0,d:0,dp:0,dv:0,m:0,mv:0,b:0,I:0,U:0,e1:null,e2:Infinity,bt:0,bq:0});applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.p>900&&x.p<1040&&x.Ta>15&&x.Ta<30&&x.V>9.8&&x.V<10.2&&x.cv>20&&x.cv<21.6&&x.R>50&&x.R<58&&Math.abs(x.ku-1)<.01&&Math.abs(x.ki-1)<.01))return;LAB={p:Math.round(x.p),Ta:+x.Ta,V:+x.V,cv:+x.cv,R:+x.R,ku:+x.ku,ki:+x.ki};S={v:Math.round(f('v',0,VMX,7.5)*10)/10,ll:s.ll?1:0,t:f('t',0,999,0)}}

/* ================= el gas, a la vista ================= */
// Moléculas de dos átomos que se mueven, giran y chocan con la pared; las que pasan junto al filamento caliente salen más deprisa (de azul a naranja), suben y reparten esa energía. Y la carga que circula por los cables mientras se pulsa. Está exagerado: en la práctica el aire solo se calienta unas décimas de grado
const AIR=(()=>{const NM=230,NC=[0,1,2,3].map(c=>Math.round((CAB.S.cu[c].getLength()+CAB.T.cu[c].getLength())/2/.0125)),Q=[];const R=y=>y<.236?.1010:y<.322?.1010-(y-.236)/.086*.074:.0245;let i=0;for(let k=0;k<NM;k++){const y=.012+.300*rnd(),r=R(y)*Math.sqrt(rnd())*.98,a=6.2832*rnd(),v=V3(rnd()-.5,rnd()-.5,rnd()-.5).normalize();Q.push({t:0,i:i++,p:V3(r*Math.cos(a),y,r*Math.sin(a)),v,s:.7+.6*rnd(),e:0,g:6.2832*rnd(),w:(rnd()-.5)*9})}
 NC.forEach((n,c)=>{for(let k=0;k<n;k++)Q.push({t:1,c,i:i++,u:k/n})});for(let k=0;k<16;k++)Q.push({t:2,i:i++,u:k/16});
 const n=Q.length,P=new Float32Array(3*n),C=new Float32Array(n),A=new Float32Array(n),G=new Float32Array(n),g=new THREE.BufferGeometry();for(const [k,a,c] of[['position',P,3],['aC',C,1],['aA',A,1],['aG',G,1]])g.setAttribute(k,new THREE.BufferAttribute(a,c));
 // lo que está delante las tapa; las cargas se ven sobre su cable
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uH:{value:800},uA:{value:0}},vertexShader:'attribute float aC,aA,aG;uniform float uH;varying float vC,vA,vG;void main(){vC=aC;vA=aA;vG=aG;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=1.+(aC>1.5?.0034:0.)/p.z;gl_Position=projectionMatrix*p;gl_PointSize=clamp(uH*(aC>1.5?.0034:.0068)/-p.z,2.,34.);}',
  fragmentShader:`varying float vC,vA,vG;uniform float uA;void main(){vec2 q=gl_PointCoord*2.-1.;q.y=-q.y;vec3 c;float k;if(vC>1.5){float r=dot(q,q);if(r>1.)discard;float z=sqrt(1.-r);c=vec3(1.,.93,.42)*(.62+.38*z)+vec3(.35)*pow(max(0.,z-.75)*4.,2.)*step(q.x,.3);k=1.-smoothstep(.72,1.,r);}
   else{vec2 d=vec2(cos(vG),sin(vG))*.40,a=(q-d)/.58,b=(q+d)/.58;float ra=dot(a,a),rb=dot(b,b),r=min(ra,rb);if(r>1.)discard;vec2 h=ra<rb?a:b;float z=sqrt(1.-r);vec3 n=vec3(h,z);float l=.50+.55*clamp(dot(n,normalize(vec3(-.45,.65,.65))),0.,1.);c=mix(vec3(.16,.48,.86),vec3(1.,.40,.07),smoothstep(0.,1.,vC))*l+vec3(.55)*pow(max(0.,dot(n,normalize(vec3(-.35,.55,.75)))),22.);k=1.-smoothstep(.74,1.,r);}gl_FragColor=vec4(c,uA*vA*k);}`});
 const o=new THREE.Points(g,m);o.frustumCulled=false;o.visible=false;o.layers.set(6);o.renderOrder=20;o.userData.noFit=o.userData.noFis=true;SC.add(o);
 // el filamento, al rojo según lo que le queda por ceder
 const hm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{uA:m.uniforms.uA,uQ:{value:0}},vertexShader:'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;uniform float uA,uQ;void main(){float l=.45+.55*max(vN.z,0.);gl_FragColor=vec4(mix(vec3(.34,.31,.30)*l,vec3(1.,.45,.10)+vec3(.30,.40,.25)*l,uQ),uA*(.35+.65*uQ));}'}),h=new THREE.Mesh(new THREE.TubeGeometry(FIL,300,.00042,5,false),hm);h.layers.set(6);h.renderOrder=19;h.frustumCulled=false;h.visible=false;h.userData.noFit=h.userData.noFis=true;GB.add(h);
 IM.X6.push(o,h);return {o,g,m,P,C,A,G,Q,h,hm,R}})();
let ZAI=null;const VG=V3(),FC=V3(0,YE,(ZEL[0]+ZEL[1])/2);
function airePos(){const M=GB.matrixWorld,cu=CAB[TALL?'T':'S'].cu,I=Math.min(1,D.I/.13);for(const e of AIR.Q){const j=e.i;let c=0,a=1,g=0;if(e.t===0){VG.copy(e.p).applyMatrix4(M);c=e.e;g=e.g}else if(e.t===1){const L=cu[e.c];L.getPointAt((e.u+D.cu/L.L)%1,VG);c=2;a=.12+.83*I}else{FIL.getPointAt(1-(e.u+D.cu/.07)%1,VG);VG.applyMatrix4(M);c=2;a=.10+.80*I}
  AIR.P[3*j]=VG.x;AIR.P[3*j+1]=VG.y;AIR.P[3*j+2]=VG.z;AIR.C[j]=c;AIR.A[j]=a;AIR.G[j]=g}for(const k of['position','aC','aA','aG'])AIR.g.attributes[k].needsUpdate=true;AIR.hm.uniforms.uQ.value=cl(Math.sqrt(D.q/.42),0,1)}
for(const k in CAB)for(const c of CAB[k].cu)c.L=c.getLength();
function aireStep(dt){const on=AUGON&&!WIN,A=AIR.m.uniforms.uA;A.value=cl(A.value+(on?dt*3:-dt*4),0,.95);AIR.o.visible=AIR.h.visible=A.value>0;if(!AIR.o.visible)return false;AIR.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const w=D.q/TAW,eb=cl(D.th/.55,0,1)*.62,h=Math.min(dt,.05);if(D.on)D.cu+=dt*.030*Math.min(3,D.I/.13);for(const e of AIR.Q)if(e.t===0){const p=e.p,dx=p.x,dz=p.z-FC.z,r2=dx*dx+dz*dz,zl=Math.abs(dz)<.034&&Math.abs(dx)<.016;
  if(w>.02&&p.y>YE-.004&&(zl&&p.y<YE+.030||r2<.0011+.0009*(p.y-YE)*4&&p.y<YE+.16))e.e=Math.min(1,e.e+h*w*(zl?6.5:1.6)*(p.y<YE+.03?1:.5));e.e+=(eb-e.e)*h*.55;
  const v=.062*e.s*(1+1.5*e.e)*h;p.addScaledVector(e.v,v);p.y+=.085*Math.max(0,e.e-eb)*h;e.g+=e.w*(1+1.3*e.e)*h;
  if(p.y<.0125){p.y=.0125;e.v.y=Math.abs(e.v.y)}else if(p.y>.336){p.y=.336;e.v.y=-Math.abs(e.v.y)}const R=AIR.R(p.y),q=Math.hypot(p.x,p.z);if(q>R){const nx=p.x/q,nz=p.z/q,s=e.v.x*nx+e.v.z*nz;if(s>0){e.v.x-=2*s*nx;e.v.z-=2*s*nz}if(p.y>.236){e.v.y=-Math.abs(e.v.y)*.9-.05;e.v.normalize()}p.x*=R/q;p.z*=R/q}}
 airePos();return true}
function aireZonas(){if(!ZAI){ZAI=[];const v=V3();for(const y of[.055,.125,.195,.262]){v.set(0,y,0).applyMatrix4(GB.matrixWorld);ZAI.push([v.x,v.y,v.z,y>.25?.085:.112])}v.set(0,.325,0).applyMatrix4(GB.matrixWorld);ZAI.push([v.x,v.y,v.z,.040]);for(const c of CAB[TALL?'T':'S'].cu)for(let i=0;i<=8;i++){c.getPointAt(i/8,v);ZAI.push([v.x,v.y,v.z,.020])}}for(const z of ZAI)ZN.M.push(z)}
IM.mueve();
function augSync(on){if(on)AIR.o.visible=AIR.h.visible=true;sigue()}

/* ================= lo que se oye ================= */
SON.pulsa=(p,on)=>{SON.roce({f:[['bandpass',on?2500:3200,1.2]],v:.40,a:.0008,d:.014,p});SON.golpe(on?[[430,.10,.03],[1180,.07,.016],[205,.10,.035]]:[[560,.06,.022],[1500,.045,.012]],1,p)};
// el macho esmerilado al girar en su vaso: roce agudo a saltitos y, al final, el tope
SON.grifo=p=>{for(let i=0;i<9;i++)SON.roce({f:[['bandpass',2200+600*rnd(),4],['highpass',900]],v:.16+.12*rnd(),a:.012,d:.050,p,t:i*.038+.012*rnd()});SON.golpe([[2850,.045,.18],[4740,.028,.13],[7300,.014,.08],[1070,.02,.03]],.8,p,.36)};
SON.aire=(p,v)=>SON.roce({r:'b',f:[['bandpass',2600,.6],['highpass',700]],v:Math.min(.30,.16*v),a:.02,d:.36,p,t:.20});
SON.capa('zum',{osc:[[100,1],[200,.45],[300,.26],[400,.10],[600,.05]],g:.0036,p:()=>V3(0,.07,-.12).applyMatrix4(GF.matrixWorld)});
let sT=9;function suena(dt){sT+=dt;if(sT<.09)return;sT=0;SON.pon('zum',.75+.5*Math.min(1,D.I*S.v/2)*D.on)}

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const vis=(g,x,y,z,d,a=0,e=.35)=>()=>[V3(x,y,z).applyMatrix4(g.matrixWorld),d,g.rotation.y+a,e],KEYS={pul:{grab(){calienta(1);return {move(){},end(){calienta(0)}}},dbl:false},caj:{dbl:vis(GP,0,.026,0,.36,0,.66)},lla:{tap(){llave()},dbl:()=>[PLL(),.30,.0,.22]},man:{dbl:vis(GM,-.005,YPL+.050,0,.46,0,.10)},tri:{dbl:vis(GM,0,.09,0,.56,0,.30)},bot:{dbl:()=>[V3(0,.050,.03).applyMatrix4(GB.matrixWorld),.40,LY().b[2]*.4,.34],tap(){SON.cristal(V3(0,.2,0).applyMatrix4(GB.matrixWorld),.8,.36)}},fue:{dbl:vis(GF,0,.086,0,.46,0,.16)},cro:{dbl:vis(GR,0,.012,.006,.26,0,.95)},est:{dbl:vis(GE,0,.045,0,.32,0,.16)},amp:{dbl:vis(GA,0,.090,-.02,.36,0,.42)},vol:{dbl:vis(GV,0,.090,-.02,.36,0,.42)}};
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
for(const [b,k] of[[BOT,'bot'],[MAN,'man'],[FUE.B,'fue'],[CRO.B,'cro'],[EST.B,'est'],[AMP.B,'amp'],[VOL.B,'vol'],[PUL.B,'caj'],[PUL.Q,'pul']])tag(b,k);for(const [d,k] of[[CRO.d,'cro'],[EST.d,'est'],[AMP.d,'amp'],[VOL.d,'vol']])d.userData={k,pick:true,noFit:true};
caja3(GP,MX(PK.p[0],PK.H+.003,PK.p[1]),new THREE.CylinderGeometry(.0125,.0125,.012,20),'pul');caja3(GK,MX(0,.006,.001),new THREE.BoxGeometry(.044,.054,.060),'lla');caja3(GB,MX(0,.120,0),new THREE.CylinderGeometry(.108,.108,.232,28),'bot');caja3(GM,MX(0,YPL+MH/2,0),new THREE.BoxGeometry(MW,MH,MD),'man');
// mando de la tensión: se gira arrastrando alrededor o a los lados, con la rueda o tocando un número de la escala
{const E=(x,z)=>scr(V3(FUN.kx[0]+x,FUN.y0+FUN.ky,z).applyMatrix4(GF.matrixWorld)),c=()=>E(0,.010),an=e=>{const [x,y]=c();return Math.atan2(e.clientX-x,-(e.clientY-y))};
 KEYS.mv={wheel(q){setV(S.v+q*.4)},dbl:vis(GF,FUN.kx[0],FUN.y0+FUN.ky,0,.20,0,.14),grab(h,e){let t0=an(e),v0=S.v,t=0;return {move(q){const n=an(q);let d=n-t0;d=((d+3*Math.PI)%(2*Math.PI))-Math.PI;t0=n;t+=d;setV(v0+t/(15*DEG))},end(){if(Math.abs(t)<.02){const [x,y]=c(),l=Math.hypot(e.clientX-x,e.clientY-y),R=Math.abs(E(.0105,.010)[0]-x);if(l>R)setV((an(e)/DEG+135)/15)}}}}};
 caja3(GF,mul(MX(FUN.kx[0],FUN.y0+FUN.ky,.0030),AZ),new THREE.CylinderGeometry(.0210,.0210,.0180,24),'mv')}
const HLG={pul:[PUL.Q]};{const q=new THREE.Mesh(G_MUN[0],M.nik);q.applyMatrix4(MX(FUN.kx[0],FUN.y0+FUN.ky,FUN.zp+.0002));q.visible=false;GF.add(q);HLG.mv=[q]}

/* ================= lecturas, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// la escala, puesta horizontal: de un poco antes del cero a 1,2 hPa; si el aceite pasa de ahí, la vista lo sigue
const RZ1=rz('El tubo del manómetro y su escala','r1');const PIN=mkPin('pinL','','La escala del manómetro, el cronómetro, los polímetros y la estación, de cerca',{cls:'lect fix',draw(br){const vi=AIR.o.visible,vh=AIR.h.visible;AIR.o.visible=AIR.h.visible=false;const q=rectIn(RZ1,br),w=Math.max(.0885,.0158*q.w/Math.max(1,q.h)),c=Math.max(w/2-.0058,D.m*HPA-w/2+.0043),up=V3(-Math.sin(TI),Math.cos(TI),0).transformDirection(GM.matrixWorld),d=V3(0,0,-1).transformDirection(GM.matrixWorld);drawOrtho(q,enM(c,.0053,0),d,up,w,{near:.024,far:.016,bg:CLARO});AIR.o.visible=vi;AIR.h.visible=vh}});
PIN.el.append(fig('Manómetro: Δ<i>p</i> (mbar)',RZ1),fig('Tiempo Δ<i>t</i> (min:s)',CHR.dom('dct')),fig('Tensión <i>U</i>',PGV.dom('dpo')),fig('Corriente <i>I</i>',PGA.dom('dpo')),fig('Laboratorio: <i>p</i> y <i>T</i>',EMD.dom('dem')));PIN.el.lastChild.classList.add('fem');PIN.el.firstChild.classList.add('fes');

/* ================= panel ================= */
const ICA='<svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M2.500 14 C.5 11.500 4.500 10 2.500 7 C1 4.800 3.600 3.600 2.800 1 M6.700 14 C4.700 11.500 8.700 10 6.700 7 C5.200 4.800 7.800 3.600 7 1 M10.900 14 C8.900 11.500 12.900 10 10.900 7 C9.400 4.800 12 3.600 11.200 1" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round"/></svg>';
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.1,f:.1,g:()=>S.v,w:setV,hl:'mv'}));
const ACA={go:true,h:()=>ICA+'<span>Calentar</span><span class="nv">mantén pulsado</span>',act:()=>!!D.on,on(){}};mcActs([ACA]);
// se calienta mientras se mantiene pulsado: con el ratón, con el dedo o con la barra espaciadora
{const b=ACA.el,off=()=>calienta(0);b.classList.add('hold');b.addEventListener('pointerdown',e=>{if(e.button)return;try{b.setPointerCapture(e.pointerId)}catch(q){}calienta(1)});for(const k of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(k,off);b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)calienta(1)}});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();off()}});addEventListener('blur',off);addEventListener('pointerup',off);document.addEventListener('visibilitychange',()=>{if(document.hidden)off()})}
const ILL='<svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M.8 8.500 H14.200 M7.500 5 V1.500 M4.800 1.500 H10.200" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><circle cx="7.500" cy="8.500" r="3.200" fill="none" stroke="currentColor" stroke-width="1.500"/></svg>';
mcActs([{h:()=>ILL+'<span>'+(S.ll?'Cerrar la llave':'Abrir la llave')+'</span>',on:()=>llave()}]);
ventanitas(PIN);
const API={SON,GOL,IM,ZN,LUCES,D,GF,GR,GE,GP,GA,GV,GB,GM,GK,GKY,LAY,CAB,MV,PGA,PGV,CHR,EMD,setV,calienta,llave,fisica,pieza,coloca,scr,enM,HPA,AIR,PIN,corr,pot,PPU,PLL};

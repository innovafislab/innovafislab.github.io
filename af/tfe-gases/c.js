/* ================= estado y física ================= */
// Aire en una botella de volumen V. El filamento le da la potencia U·I; el aire se calienta θ grados y su presión sube Δp. El aceite del manómetro se aparta a·Δp y deja algo más de volumen
const RGA=8.3145,VMX=18,AMX=5,TPE=110,ACEL=34,TAW=.34,AM=.855e-8,RHI=1.25; // topes de la fuente (V y A); lo que tarda el aire en ceder su calor a la pared (s); cuánto se acelera con la llave abierta; retraso del filamento (s); a, en m³/Pa; resistencia de los cables y del amperímetro (Ω)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: presión (hPa) y temperatura (°C) del laboratorio, volumen (L), capacidad calorífica molar del aire, resistencia del filamento (Ω) y calibración de los polímetros
function newLab(){const u=a=>(rnd()-.5)*2*a;return {p:Math.round(934+12*rnd()),Ta:20.6+2.3*rnd(),V:10*(1+u(.004)),cv:20.78*(1+u(.003)),R:54*(1+u(.03)),ku:1+u(.003),ki:1+u(.004)}}
let LAB=newLab();const SESV=2;
// v, a: mandos de tensión (V) y de corriente (A) de la fuente; se: su salida alterna, que no se usa; ll: llave abierta al aire (1) o cerrada (0); t, cro, pa: cronómetro (s), en marcha, y tiempo parcial si lo enseña; hora: enseña la hora; vv, va: los dos polímetros (en tfe_pol.js); e: la estación (temperatura o humedad; máximo o mínimo; unidades; luz)
const initState=()=>({v:7.5,a:1,se:0,ll:0,t:0,cro:0,pa:null,hora:0,vv:[0,1,'',0,0,0,0],va:[25,1,'',0,0,0,0],e:[0,0,0,0]});
let S=initState();
// D: on, pulsado; th, θ del aire (K); q: energía que el filamento aún no ha cedido (J); d: cambio relativo de la cantidad de gas; dp: presión de más (Pa); m, mv: lo que marca el aceite (hPa) y su velocidad; k: giro de la llave (0, cerrada); b: pulsador; kv, ka, ks: mandos de la fuente; I, U: lo que miden los polímetros; na: vaivén de la presión del laboratorio; ck: reloj; ev: lo que hará la otra mano con el cronómetro, y cuándo; bt, bq: sus teclas, lo hundidas que están y lo que les queda; po: pomo del manómetro; fu: disyuntor de la fuente
const D={on:0,th:0,q:0,d:0,dv:0,dp:0,m:0,mv:0,k:0,b:0,kv:7.5,ka:1,ks:0,I:0,U:0,Uv:0,Iv:0,na:0,tt:9,tc:9,te:9,cu:0,ck:0,ev:[],bt:[0,0,0],bq:[0,0,0],po:0,pq:0,fu:0,fq:0,lt:0,hu:44,mx:[0,0,0],mn:[0,0,0]};
// con la rueda del amperímetro fuera de las escalas de mA, el circuito queda abierto; y la fuente no da más corriente que la que marca su mando A
const pPa=()=>LAB.p*100,TK=()=>LAB.Ta+273.15,moles=()=>pPa()*LAB.V*1e-3/(RGA*TK()),Rh=()=>LAB.R*(1+.009*D.q),cierra=()=>S.va[0]>=23&&S.va[0]<=25,corr=()=>cierra()?Math.min(S.v/(Rh()+RHI),S.a):0,limita=()=>D.on&&cierra()&&S.v/(Rh()+RHI)>S.a+1e-9,pot=()=>{const i=corr();return i*i*Rh()};
function fisica(dt){const p=pPa(),V=LAB.V*1e-3,ab=cl((D.k-.55)/.35,0,1),n=moles(),h=ab>0?ACEL:1;
 if(D.on)D.q+=pot()*dt;const w=D.q*(1-Math.exp(-dt/TAW));D.q-=w;const d0=D.dp;
 D.th+=(w-p*AM*D.dv)/(n*LAB.cv)-D.th*(1-Math.exp(-dt*h/TPE));if(ab>0)D.d-=D.dp/p*(1-Math.exp(-dt*ab/.09));
 D.dp=p*(D.th/TK()+D.d)/(1+AM*p/V);D.dv=D.dp-d0;
 D.na+=(-D.na*.12+(rnd()-.5)*.011/Math.sqrt(Math.max(dt,1e-3)))*dt;
 const o=cl(D.dp/100+D.na*.12,-.12,2.42);D.mv+=((o-D.m)*110-19*D.mv)*dt;D.m+=D.mv*dt}
const avanza=dt=>{for(let q=dt;q>1e-6;q-=.01)fisica(Math.min(q,.01))};
/* ----- el cronómetro, en la otra mano: se pone en marcha al apretar el pulsador y se para al soltarlo, cada vez con un retraso de hasta una décima de segundo. También se maneja a mano ----- */
const mano=()=>.004+.096*rnd();
function cronometra(dt){D.ck+=dt;if(S.cro)S.t=Math.min(5999.99,S.t+dt);while(D.ev.length&&D.ev[0][0]<=D.ck){const [t,a]=D.ev.shift(),r=D.ck-t;if(a){S.t=r;S.cro=1;S.pa=null;S.hora=0}else{S.t=Math.max(0,S.t-r);S.cro=0}teclaC(0,.6)}}
const horaTxt=()=>{const d=new Date(),z=v=>String(v).padStart(2,'0');return z(d.getHours())+':'+z(d.getMinutes())+','+z(d.getSeconds())},cronoTxt=()=>S.hora?horaTxt():chrTxt(S.pa??S.t);
/* ----- lo que marca cada aparato ----- */
const lV=()=>leeN(S.vv,{V:D.Uv,b:'V'}),lA=()=>leeB(S.va,{I:D.Iv,b:'A'});
function estTxt(){const [mo,mm_,u,luz]=S.e,x=mm_===1?D.mx:mm_===2?D.mn:[LAB.p,D.lt,D.hu],p=u?Math.round(x[0]*.750062)+'|mmHg':x[0]+'|hPa';return p+'|'+(mo?Math.round(x[2])+'|%':u?(x[1]*1.8+32).toFixed(1)+'|°F':x[1].toFixed(1)+'|°C')+'|'+['','MÁX','MÍN'][mm_]+'|'+luz}
function pantallas(dt){let r=false;D.tt+=dt;D.te+=dt;D.tc+=dt;const i=D.on?corr():0,k=1-Math.exp(-dt/.10);D.I+=(i-D.I)*k;D.U+=(i*Rh()-D.U)*k;
 if(D.tc>=.030||!S.cro&&!D.ev.length){if(D.tc>=.030)D.tc=0;if(CHR.set(cronoTxt()))r=true}
 if(D.tt>=.32){D.tt=0;const n=()=>rnd()+rnd()-1,q=D.I<2e-4;D.Uv=q?0:D.U*LAB.ku+n()*.008;D.Iv=q?0:D.I*LAB.ki+n()*8e-5;if(DVO.set(lV()))r=true;if(DAM.set(lA()))r=true}
 if(D.te>=2.5){D.te=0;D.lt=LAB.Ta+(rnd()-.5)*.06;D.hu=cl(D.hu+(rnd()-.5)*.6,40,48);const x=[LAB.p,D.lt,D.hu];if(!D.mx[0]){D.mx=[...x];D.mn=[...x]}for(let j=0;j<3;j++){D.mx[j]=Math.max(D.mx[j],x[j]);D.mn[j]=Math.min(D.mn[j],x[j])}if(EMD.set(estTxt()))r=true}
 return r}
/* ----- lo que se mueve ----- */
const LY=()=>LAY[TALL?'T':'S'],enM=(s,v=0,z=0)=>enT(s,v,z).applyMatrix4(GM.matrixWorld);
function pieza(){aceite(D.m*HPA);GKY.rotation.z=LY().ho*Math.PI/2*D.k+.05;PUL.g.position.y=PK.H-.0026*D.b;GPO.rotation.z=-.42*Math.sin(Math.PI*D.po);const z=GOL.y(23,9,.012);MV.gira(0,-angV(D.kv)+z);MV.gira(1,-angA(D.ka)-z);MV.gira(2,-D.ks*Math.PI/4,.0060*Math.min(1,Math.abs(D.ks-S.se)*3));MV.gira(3,0,-.0022*D.fu);for(let i=0;i<3;i++)MV.gira(4+i,0,-.0014*D.bt[i]);
 LEA.uL.value=limita()?1:0;const u=GS.man.userData.u.uTe.value;u.set(GOL.y(4.6,2.4,.0030),GOL.y(6.1,2.8,.0012,.7),GOL.y(3.9,2.2,.0022,.3),GOL.t*.35)}
const hacia=(o,k,q,v,dt)=>{const d=q-o[k];if(Math.abs(d)<1e-6)return false;o[k]+=cl(d,-dt*v,dt*v);return true};
function teclas(dt){let m=false;for(let i=0;i<3;i++){D.bq[i]=Math.max(0,D.bq[i]-dt);if(hacia(D.bt,i,D.bq[i]>0?1:0,22,dt)||D.bq[i]>0)m=true}D.fq=Math.max(0,D.fq-dt);if(hacia(D,'fu',D.fq>0?1:0,16,dt)||D.fq>0)m=true;
 for(const q of EST.te){q.t=Math.max(0,q.t-dt);const f=q.t>0?1:0;if(q.z!==f){q.z+=cl(f-q.z,-dt*16,dt*22);q.g.position.z=-.0009*q.z;m=true}if(q.t>0)m=true}
 if(D.pq>0){D.pq=Math.max(0,D.pq-dt*2.6);D.po=1-D.pq;if(!D.pq)D.po=0;m=true}
 for(const [k,q,v] of[['k',S.ll,2.6],['b',D.on,16],['kv',S.v,34],['ka',S.a,12],['ks',S.se,14]])if(hacia(D,k,q,v,dt))m=true;if(VOL.paso(S.vv,dt))m=true;if(AMP.paso(S.va,dt))m=true;return m}
let uM=0,uT=0; // cómo estaba el aceite la última vez que se dibujó, y cuándo se dio el último paso
function paso(dt){if(dt<=0)return true;if(D.on&&dt>.25)dt=.25;avanza(dt);cronometra(dt);const t=teclas(dt),g=GOL.paso(dt);pieza();uM=D.m;uT=performance.now();const p=pantallas(dt);suena(dt);const a=aireStep(dt);
 return !!(t||g||p||a||GOL.t<2.2||D.on||S.cro||D.ev.length||D.I>2e-4||D.q>1e-3||Math.abs(D.mv)>1.2e-3||D.th>.03)}
// con todo quieto, el aire sigue enfriándose muy despacio: se cuenta sin dibujar, y solo se vuelve a dibujar cuando el aceite se ha movido una décima de milímetro o cambia una cifra
setInterval(()=>{const n=performance.now(),q=(n-uT)/1000;if(RUN||document.hidden||window.__frz||WIN||q<.25)return;uT=n;avanza(Math.min(q,1));if(pantallas(Math.min(q,1))||S.hora||Math.abs(D.m-uM)*HPA>1.2e-4){uM=D.m;pieza();VRS++;invalidate()}},300);
const sig=()=>{mcSync();invalidate()};
/* ----- lo que se puede hacer ----- */
const enG=(g,x,y,z)=>V3(x,y,z).applyMatrix4(g.matrixWorld),PPU=()=>enG(GP,PK.p[0],PK.H,PK.p[1]),PLL=()=>enG(GB,0,YK,0),PFU=()=>enG(GF,FUN.kx[0],FUN.y0+FUN.ky,.012),PCR=()=>enG(GR,.02,.030,0),PES=()=>enG(GE,0,.02,0),PBO=()=>enG(GB,0,.2,0);
function teclaC(i,v=.9){D.bq[i]=.13;SON.toca('pulsa',{v:.20*v,k:1.55,p:PCR()});SON.toca('suelta',{v:.12*v,k:1.6,t:.11,p:PCR()})}
function calienta(on){on=on?1:0;if(on===D.on)return;D.on=on;D.ev=on?[[D.ck+mano(),1]]:[...D.ev,[Math.max(D.ck+mano(),D.ev.length?D.ev[D.ev.length-1][0]+.01:0),0]];D.tt=Math.min(D.tt,.05);SON.toca(on?'pulsa':'suelta',{v:on?.50:.40,p:PPU()});sig()}
function llave(a){S.ll=a===undefined?1-S.ll:a?1:0;SON.grifo(PLL());if(S.ll&&Math.abs(D.dp)>8)SON.aire(PLL(),Math.abs(D.dp)/100);sig()}
let tuV=7.5;const roceM=p=>SON.roce({f:[['bandpass',1400,2.2]],v:.012,a:.005,d:.022,p});
function setV(v){v=Math.round(cl(v,0,VMX)*10)/10;if(v===S.v)return;S.v=v;if(Math.abs(v-tuV)>=.25){tuV=v;roceM(PFU())}sig()}
function setA(a){a=Math.round(cl(a,0,AMX)*20)/20;if(a===S.a)return;S.a=a;roceM(PFU());sig()}
function setSe(i){i=Math.round(cl(i,0,6));if(i===S.se)return;S.se=i;SON.toca('pulsa',{v:.22,k:1.2,p:PFU()});SON.toca('suelta',{v:.24,k:1.05,t:.12,p:PFU()});sig()}
function cronoD(){S.hora=0;S.cro=S.cro?0:1;S.pa=null;D.ev=[];teclaC(0);D.tc=9;sig()}
function cronoI(){S.hora=0;if(S.pa!==null)S.pa=null;else if(S.cro)S.pa=S.t;else S.t=0;teclaC(1);D.tc=9;sig()}
function cronoM(){S.hora=S.hora?0:1;teclaC(2);D.tc=9;sig()}
function teclaE(i){EST.te[i].t=.12;SON.tecla(PES(),.7);const e=S.e;if(i===0)e[0]=1-e[0];else if(i===1)e[1]=(e[1]+1)%3;else e[i]=1-e[i];EMD.set(estTxt());sig()}
GOL.L.push(k=>{D.mv+=.42*k;SON.toca('mesa',{v:.55*k})||SON.mesa(k);SON.toca('vidrio',{v:.05*k,k:.52,t:.012,p:PBO()})});
/* ================= todo en su sitio ================= */
const VW={S:[.02,.36],T:[.02,.50],P:[.02,.35]};
function coloca(){const L=LY(),t=L.t;for(const [g,k] of[[GB,'b'],[GM,'m'],[GP,'i'],[GA,'a'],[GV,'v'],[GF,'t'],[GR,'r']]){g.position.set(L[k][0],k==='b'?YTA:0,L[k][1]);g.rotation.y=L[k][2]}GE.position.set(t[0]+L.e[0],YES,t[1]+L.e[1]);GE.rotation.y=t[2];GK.rotation.y=L.k-L.b[2];GTR.rotation.y=L.mt;for(const k in CAB)CAB[k].B.g.visible=k===(TALL?'T':'S');pieza()}
function layout(){coloca();SC.updateMatrixWorld(true)}
function applyState(){D.kv=S.v;D.ka=S.a;D.ks=S.se;D.k=S.ll;VOL.pon(S.vv);AMP.pon(S.va);D.tt=D.te=D.tc=9;pantallas(0);coloca();invalidate()}
function reinicio(){S=initState();Object.assign(D,{on:0,th:0,q:0,d:0,dp:0,dv:0,m:0,mv:0,b:0,I:0,U:0,Uv:0,Iv:0,ev:[],bt:[0,0,0],bq:[0,0,0],mx:[0,0,0],mn:[0,0,0]});applyState();mcSync()}
function sesLoad(s,x,f){if(!(x.p>900&&x.p<1040&&x.Ta>15&&x.Ta<30&&x.V>9.8&&x.V<10.2&&x.cv>20&&x.cv<21.6&&x.R>50&&x.R<58&&Math.abs(x.ku-1)<.01&&Math.abs(x.ki-1)<.01))return;LAB={p:Math.round(x.p),Ta:+x.Ta,V:+x.V,cv:+x.cv,R:+x.R,ku:+x.ku,ki:+x.ki};
 const n=(q,d,M)=>Array.isArray(q)&&q.length===d.length?d.map((z,i)=>typeof z==='string'?(typeof q[i]==='string'?q[i].slice(0,8):z):isFinite(+q[i])?cl(+q[i],M[i][0],M[i][1]):z):d,i=initState(),b=[0,1],P=N=>[[0,N],b,b,[-1e3,1e3],b,b,[0,4]];
 S=Object.assign(i,{v:Math.round(f('v',0,VMX,7.5)*10)/10,a:f('a',0,AMX,1),se:Math.round(f('se',0,6,0)),ll:s.ll?1:0,t:f('t',0,5999,0),vv:n(s.vv,i.vv,P(6)),va:n(s.va,i.va,P(26)),e:n(s.e,i.e,[b,[0,2],b,b])});S.vv[0]=Math.round(S.vv[0]);S.va[0]=Math.round(S.va[0])}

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
 return {o,g,m,P,C,A,G,Q,h,hm,R}})();
const VG=V3(),FC=V3(0,YE,(ZEL[0]+ZEL[1])/2);
function airePos(){const M=GB.matrixWorld,cu=CAB[TALL?'T':'S'].cu,I=Math.min(1,D.I/.13);for(const e of AIR.Q){const j=e.i;let c=0,a=1,g=0;if(e.t===0){VG.copy(e.p).applyMatrix4(M);c=e.e;g=e.g}else if(e.t===1){const L=cu[e.c];L.getPointAt((e.u+D.cu/L.L)%1,VG);c=2;a=.12+.83*I}else{FIL.getPointAt(1-(e.u+D.cu/.07)%1,VG);VG.applyMatrix4(M);c=2;a=.10+.80*I}
  AIR.P[3*j]=VG.x;AIR.P[3*j+1]=VG.y;AIR.P[3*j+2]=VG.z;AIR.C[j]=c;AIR.A[j]=a;AIR.G[j]=g}for(const k of['position','aC','aA','aG'])AIR.g.attributes[k].needsUpdate=true;AIR.hm.uniforms.uQ.value=cl(Math.sqrt(D.q/.42),0,1)}
for(const k in CAB)for(const c of CAB[k].cu)c.L=c.getLength();
for(const k in CAB)for(const c of CAB[k].cu)c.L=c.getLength();
function aireStep(dt){const on=AUGON&&!WIN,A=AIR.m.uniforms.uA,a0=A.value;A.value=cl(a0+(on?dt*3:-dt*4),0,.95);AIR.o.visible=AIR.h.visible=A.value>0;if(!AIR.o.visible)return a0>0;AIR.m.uniforms.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const w=D.q/TAW,eb=cl(D.th/.55,0,1)*.62,h=Math.min(dt,.05);if(D.on)D.cu+=dt*.030*Math.min(3,D.I/.13);for(const e of AIR.Q)if(e.t===0){const p=e.p,dx=p.x,dz=p.z-FC.z,r2=dx*dx+dz*dz,zl=Math.abs(dz)<.034&&Math.abs(dx)<.016;
  if(w>.02&&p.y>YE-.004&&(zl&&p.y<YE+.030||r2<.0011+.0009*(p.y-YE)*4&&p.y<YE+.16))e.e=Math.min(1,e.e+h*w*(zl?6.5:1.6)*(p.y<YE+.03?1:.5));e.e+=(eb-e.e)*h*.55;
  const v=.062*e.s*(1+1.5*e.e)*h;p.addScaledVector(e.v,v);p.y+=.085*Math.max(0,e.e-eb)*h;e.g+=e.w*(1+1.3*e.e)*h;
  if(p.y<.0125){p.y=.0125;e.v.y=Math.abs(e.v.y)}else if(p.y>.336){p.y=.336;e.v.y=-Math.abs(e.v.y)}const R=AIR.R(p.y),q=Math.hypot(p.x,p.z);if(q>R){const nx=p.x/q,nz=p.z/q,s=e.v.x*nx+e.v.z*nz;if(s>0){e.v.x-=2*s*nx;e.v.z-=2*s*nz}if(p.y>.236){e.v.y=-Math.abs(e.v.y)*.9-.05;e.v.normalize()}p.x*=R/q;p.z*=R/q}}
 airePos();return true}
function augSync(on){if(on)AIR.o.visible=AIR.h.visible=true;invalidate()}

/* ================= lo que se oye ================= */
//@@FILE grab.js
// las teclas de los aparatos, con su grabación
{const t0=SON.tecla.bind(SON);SON.tecla=(p,v=1)=>{SON.toca('tecla',{v:.34*v,p,k:.96+.08*Math.random()})||t0(p,v)}}
// el macho esmerilado al girar en su vaso y, al final, el tope: la botella lo repite un poco
SON.grifo=p=>{if(!SON.toca('esmeril',{v:.42,p}))return;SON.toca('vidrio',{v:.10,k:1.5,t:.37,p,dur:.22,s:.12});SON.toca('vidrio',{v:.035,k:.62,t:.385,p})};
SON.aire=(p,v)=>SON.roce({r:'b',f:[['bandpass',2600,.6],['highpass',700]],v:Math.min(.20,.11*v),a:.02,d:.36,p,t:.20});
// el transformador de la fuente, que zumba algo más cuando da corriente
SON.capa('zum',{osc:[[100,1],[200,.55],[300,.40],[400,.16],[600,.08]],g:.0105,p:()=>enG(GF,0,.07,-.12)});
let sT=9;function suena(dt){sT+=dt;if(sT<.09)return;sT=0;SON.pon('zum',.75+.5*Math.min(1,D.I*S.v/2)*D.on)}

/* ================= piezas que se manejan ================= */
function scr(p){camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}
const vis=(g,x,y,z,d,a=0,e=.35)=>()=>[enG(g,x,y,z),d,g.rotation.y+a,e];
const KEYS={pul:{grab(){calienta(1);return {move(){},end(){calienta(0)}}},dbl:false},caj:{dbl:vis(GP,0,.026,0,.36,0,.66)},lla:{tap(){llave()},dbl:()=>[PLL(),.30,.0,.22],des:1},man:{dbl:vis(GM,-.005,YPL+.050,0,.46,0,.10)},tri:{dbl:vis(GM,0,.09,0,.56,0,.30)},
 pom:{tap(){if(!D.pq)D.pq=1;SON.toca('muesca',{v:.16,k:.7,p:enG(GM,.063,.1,0)});sig()},dbl:vis(GM,.04,YPL-.02,0,.26,0,.10),des:1},bot:{dbl:()=>[enG(GB,0,.050,.03),.40,LY().b[2]*.4,.34],tap(){SON.toca('vidrio',{v:.22,k:.62,p:PBO()})}},
 fue:{dbl:vis(GF,0,.086,0,.46,0,.16)},fus:{tap(){D.fq=.16;SON.toca('pulsa',{v:.24,p:PFU()});SON.toca('suelta',{v:.18,t:.15,p:PFU()});sig()},dbl:vis(GF,FUN.cx,.086,0,.26,0,.14),des:1},
 cro:{dbl:vis(GR,0,.022,.004,.27,0,1.02)},crd:{tap:cronoD,des:1},cri:{tap:cronoI,des:1},crm:{tap:cronoM,des:1},est:{dbl:vis(GE,0,.045,0,.32,0,.16)}};for(const k of['crd','cri','crm'])KEYS[k].dbl=KEYS.cro.dbl;
const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q);return q};
for(const [b,k] of[[BOT,'bot'],[MAN,'man'],[FUE.B,'fue'],[CRO.B,'cro'],[EST.B,'est'],[PUL.B,'caj'],[PUL.Q,'pul'],[POM,'pom'],[MV.L[3],'fus'],[MV.L[4],'crd'],[MV.L[5],'cri'],[MV.L[6],'crm']])tag(b,k);CRO.d.userData={k:'cro',pick:true,noFit:true};
EST.te.forEach((q,i)=>{tag(q.B,'e'+i);KEYS['e'+i]={tap(){teclaE(i)},dbl:KEYS.est.dbl,des:1};caja3(EST.G,MX(-.0390+i*.0260,.0120,.0030),new THREE.BoxGeometry(.0170,.0110,.0060),'e'+i)});
caja3(GP,MX(PK.p[0],PK.H+.003,PK.p[1]),new THREE.CylinderGeometry(.0125,.0125,.012,20),'pul');caja3(GK,MX(0,.006,.001),new THREE.BoxGeometry(.044,.054,.060),'lla');caja3(GB,MX(0,.120,0),new THREE.CylinderGeometry(.108,.108,.232,28),'bot');caja3(GM,MX(0,YPL+MH/2,0),new THREE.BoxGeometry(MW,MH,MD),'man');
// mandos de la fuente: tensión, corriente y el puente de la salida alterna
const kF=(x,y,z)=>MX(x,FUN.y0+y,z);
KEYS.mv=mando('mv',{par:GF,m:kF(FUN.kx[0],FUN.ky,.0118),R:.0225,r:.0100,a0:-135,a1:135,v0:0,v1:VMX,sn:1,g:()=>S.v,s:setV,vis:[.20,0,.06]});
KEYS.ma=mando('ma',{par:GF,m:kF(FUN.kx[1],FUN.ky,.0118),R:.0225,r:.0100,a0:-135,a1:90,v0:0,v1:AMX,sn:.5,g:()=>S.a,s:setA,vis:[.20,0,.06]});
KEYS.ms=mando('ms',{par:GF,m:kF(FUN.cx,FUN.cy,.0040),R:.0290,r:.0140,a0:-135,a1:135,v0:0,v1:6,sn:1,g:()=>D.gs??S.se,s(v){D.gs=v;setSe(v)},vis:[.22,0,.06]});{const g=KEYS.ms.grab;KEYS.ms.grab=h=>{D.gs=S.se;return g(h)}}
tag(MV.L[0],'mv');tag(MV.L[1],'ma');tag(MV.L[2],'ms');
polClaves(VOL,{k:'vol',st:()=>S.vv,sig,lee:lV,p:()=>enG(GV,0,.09,-.02),cerca:.42});polClaves(AMP,{k:'amp',st:()=>S.va,sig,lee:lA,p:()=>enG(GA,0,.09,-.02),cerca:.44});
{for(const [K,D_,l] of[['vol',DVO,lV],['amp',DAM,lA]])for(const k in KEYS)if(k.startsWith(K+'t')){const t=KEYS[k].tap;KEYS[k].tap=()=>{t();D_.set(l());invalidate()}}}
const HLG={pul:[PUL.Q],mv:[MV.L[0]]};

/* ================= la escala del manómetro, de cerca ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
// el tubo, puesto horizontal: de un poco antes del cero a 1,2 hPa; si el aceite pasa de ahí, la vista lo sigue
const RZ1=rz('El tubo del manómetro y su escala','r1');const PIN=mkPin('pinL','','La escala del manómetro, de cerca',{cls:'lect',draw(br){const vi=AIR.o.visible,vh=AIR.h.visible;AIR.o.visible=AIR.h.visible=false;const q=rectIn(RZ1,br),w=Math.max(.0885,.0158*q.w/Math.max(1,q.h)),c=Math.max(w/2-.0058,D.m*HPA-w/2+.0043),up=V3(-Math.sin(TI),Math.cos(TI),0).transformDirection(GM.matrixWorld),d=V3(0,0,-1).transformDirection(GM.matrixWorld);drawOrtho(q,enM(c,.0053,0),d,up,w,{near:.024,far:.016,bg:CLARO,e:['x',enM(0),HPA*.1,1.2]});AIR.o.visible=vi;AIR.h.visible=vh}});
PIN.el.append(fig('Manómetro: Δ<i>p</i> (mbar)',RZ1));sobra(RZ1,()=>{const w=Math.max(.0885,.0158*RZ1.clientWidth/Math.max(1,RZ1.clientHeight));return [enM(Math.max(w/2-.0058,D.m*HPA-w/2+.0043),.0053,0),V3(0,0,1).transformDirection(GM.matrixWorld),w]});

/* ================= panel ================= */
const ICA='<svg width="13" height="15" viewBox="0 0 13 15" aria-hidden="true"><path d="M2.500 14 C.5 11.500 4.500 10 2.500 7 C1 4.800 3.600 3.600 2.800 1 M6.700 14 C4.700 11.500 8.700 10 6.700 7 C5.200 4.800 7.800 3.600 7 1 M10.900 14 C8.900 11.500 12.900 10 10.900 7 C9.400 4.800 12 3.600 11.200 1" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round"/></svg>';
mcSl(()=>({l:()=>'Tensión',n:'Tensión de la fuente',a:0,b:VMX,s:.1,f:.1,g:()=>S.v,w:setV,hl:'mv'}));
const ACA={go:true,h:()=>ICA+'<span>Calentar</span><span class="nv">mantén pulsado</span>',act:()=>!!D.on,on(){}};mcActs([ACA]);
// se calienta mientras se mantiene pulsado: con el ratón, con el dedo o con la barra espaciadora
{const b=ACA.el,off=()=>calienta(0);b.classList.add('hold');b.addEventListener('pointerdown',e=>{if(e.button)return;try{b.setPointerCapture(e.pointerId)}catch(q){}calienta(1)});for(const k of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(k,off);b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)calienta(1)}});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();off()}});addEventListener('blur',off);addEventListener('pointerup',off);document.addEventListener('visibilitychange',()=>{if(document.hidden)off()})}
const ILL='<svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><path d="M.8 8.500 H14.200 M7.500 5 V1.500 M4.800 1.500 H10.200" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><circle cx="7.500" cy="8.500" r="3.200" fill="none" stroke="currentColor" stroke-width="1.500"/></svg>';
mcActs([{h:()=>ILL+'<span>'+(S.ll?'Cerrar la llave':'Abrir la llave')+'</span>',on:()=>llave()}]);
const API={SON,GOL,D,GF,GR,GE,GP,GA,GV,GB,GM,GK,GKY,LAY,CAB,MV,DVO,DAM,VOL,AMP,EST,CHR,EMD,setV,setA,setSe,calienta,llave,cronoD,cronoI,cronoM,teclaE,fisica,pieza,coloca,scr,enM,HPA,AIR,PIN,corr,pot,PPU,PLL};

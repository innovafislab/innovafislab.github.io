/* ================= estado y física ================= */
const G=9.81,NV0=200,RIT=100,LB=.1274,YAN=.0180; // vueltas que se dan de una vez; ritmo de la manivela (vueltas/min); largo de cinta libre entre las dos anillas (m)
const PR_=[{M:5,d:0},{M:1,d:1}],CBA=4,CTE=4; // pesa (kg) y su dinamómetro; capacidades caloríficas de la cinta y de la sonda (J/K)
const FS=.35,TI=[12,8,5],GL_=[.190,.115,.185],TPR=5; // parte del cilindro que se calienta primero, tiempo que tarda en igualarse (s), pérdidas (W/K) y retraso de la sonda (s)
// Lo que cambia de un montaje a otro y se conserva durante la sesión: diámetros (mm), calores específicos, rozamiento de la cinta en cada metal, calibración de los dinamómetros, temperatura del laboratorio y lo que tiene de más cada cilindro al empezar
function newLab(){const u=a=>1+(rnd()-.5)*2*a;return {D:CIL.map(()=>45*u(.0016)),c:[385*u(.004),385*u(.004),897*u(.004)],mu:[.198*u(.06),.200*u(.06),.190*u(.06)],kd:[u(.008),u(.008)],Ta:21.6+rnd()*2.2,e:CIL.map(()=>.75+.5*rnd())}}
let LAB=newLab();const SESV=2;
const capa=i=>CIL[i].m*1000*LAB.c[i]/1000+CBA+CTE,rad=i=>LAB.D[i]/2000,FG=()=>PR_[S.p].M*G,KDN=()=>DG[PR_[S.p].d].n/DV.k; // capacidad total (J/K); radio (m); peso (N); constante del dinamómetro (N/m)
// al abrir: el cilindro grande de latón, el primero del guion, con la pesa de 5 kg, la manivela quieta y el cronómetro en marcha
// c: cilindro; p: pesa; t: cronómetro (s); cro: en marcha; pa: tiempo parcial, si la pantalla lo enseña; vel: a cuántas veces lo real va el tiempo; n: vueltas; th: giro de la manivela (rad); s: lo que ha subido la cinta (m); T, Ts, Tp: temperaturas de cada cilindro, de su superficie y de la sonda (°C); q: abertura del calibre (mm)
const initState=()=>({c:0,p:0,t:0,cro:1,pa:null,vel:1,n:0,th:.55,s:0,T:LAB.e.map(e=>LAB.Ta+e),Ts:LAB.e.map(e=>LAB.Ta+e),Tp:LAB.Ta+LAB.e[0],q:30});
let S=initState();const D={run:false,w:0,ou:0,sd:0,sv:0,ax:0,vx:0,az:0,vz:0,rt:0,rv:0,P:0,tT:0,tc:0,T:'',hand:0,fin:0,slip:false,kv:1,vi:0,b:[0,0],q:[0,0]}; // b, q: teclas del cronómetro, lo hundidas que están y lo que les queda
const FDv=()=>Math.max(0,FG()-KDN()*D.sd); // tensión de la cinta por arriba, con sus vaivenes: la que marca el dinamómetro
// La manivela gira dth: al principio la cinta no resbala y sube con el cilindro; cuando la tensión de arriba baja hasta FG·e^(−μθ), con dos vueltas de contacto, empieza a resbalar y roza
function rueda(dth,dt){D.ou+=(-D.ou*1.6+(rnd()-.5)*9*Math.sqrt(1.6))*Math.min(.05,dt);const mu=LAB.mu[S.c]*(1+.035*D.ou+.030*Math.sin(S.th+1.1)),fg=FG(),fmin=fg*Math.exp(-mu*4*Math.PI),k=KDN(),r=rad(S.c),smax=(fg-fmin)/k;let W=0;D.slip=false;
 if(dth>0){const s1=S.s+r*dth;if(s1>=smax){const st=Math.max(0,smax-S.s);S.s=smax;W=(fg-fmin)*(r*dth-st);D.slip=true}else S.s=s1}else if(dth<0)S.s=Math.max(0,S.s+r*dth);
 S.th=(S.th+dth*D.kv)%(2*Math.PI);S.n=Math.max(0,S.n+dth/(2*Math.PI));return Math.max(0,W)}
function calor(dt,W){for(let i=0;i<3;i++){const C=i===S.c?capa(i):capa(i)-CBA-CTE,g=GL_[i]/C;if(i===S.c){const A=FS*C,K=FS*(1-FS)*C/TI[i],q=K*(S.Ts[i]-S.T[i])*dt;S.Ts[i]+=(W-q-GL_[i]*(S.Ts[i]-LAB.Ta)*dt)/A;S.T[i]+=q/((1-FS)*C)}else{S.T[i]-=(S.T[i]-LAB.Ta)*g*dt;S.Ts[i]=S.T[i]}}S.Tp+=(S.T[S.c]-S.Tp)*(1-Math.exp(-dt/TPR))}
// el giro que se dibuja no pasa de unas dos vueltas por segundo, aunque el tiempo vaya más deprisa: si no, la manivela parecería saltar
function avanza(dt,v){const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;D.kv=Math.min(1,13/Math.max(1,D.w*v));for(let i=0;i<n;i++){let dth=0;if(D.run){const w0=RIT*2*Math.PI/60*(1+.035*Math.sin(S.th)+.02*D.ou),re=(D.fin-S.n)*2*Math.PI;D.w+=cl(w0-D.w,-h*14,h*14);D.w=Math.min(D.w,Math.sqrt(2*16*Math.max(re,0))+.15);dth=Math.min(D.w*h,Math.max(re,0));if(re<=1e-4){D.run=false;S.n=Math.round(S.n);SON.golpe([[180,.05,.05],[420,.03,.04]],.8,PMA());mcSync()}}
   else if(D.w>0){D.w=Math.max(0,D.w-h*26);dth=D.w*h}
   if(D.hand){const a=cl(D.hand,-h*16,h*16);D.hand-=a;dth+=a<0?Math.max(a,-S.s/rad(S.c)):a}
   const W=dth?rueda(dth,h):0;D.P+=(W/h-D.P)*Math.min(1,h*4);calor(h,W)}if(S.cro)S.t+=dt}
const CIF=[false,false],PAN=()=>[TER.d,CRO.d];
function pantallas(dt,v){D.tT-=dt;D.tc+=dt;if(D.tT<=0){D.tT=.5;D.T=(S.Tp+(rnd()-.5)*.012).toFixed(2);if(TMD.set(D.T))CIF[0]=true}if(D.tc>=.030){D.tc=0;if(CHR.set(chrTxt(Math.min(5999.99,S.pa??S.t))))CIF[1]=true}}
function paso(dt){if(dt<=0)return 1;const v=S.vel;if(v>0){const w0=D.w;if(dt*v>.8){for(let q=dt*v;q>0;q-=.8)avanza(Math.min(q,.8),v)}else avanza(dt*v,v)}
 // vaivenes: el muelle del dinamómetro, la pesa que cuelga y la varilla curvada
 const giro=v>0&&(D.run||D.w>0||Math.abs(D.hand)>1e-6),n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,w=Math.sqrt(KDN()/PR_[S.p].M),L=.17,wp=Math.sqrt(9.8/L),k=D.slip&&giro&&(D.run||D.w>0||Math.abs(D.hand)>.01)?1:0;if(!giro)D.slip=false;
 for(let i=0;i<n;i++){D.sv+=(w*w*(S.s-D.sd)-2*(giro?.55:.32)*w*D.sv+k*(rnd()-.5)*26*Math.sqrt(.004/h)/w)*h;D.sd+=D.sv*h;D.vx+=(-wp*wp*D.ax-.55*D.vx+k*((rnd()-.5)*22+.35*Math.sin(S.th)))*h;D.ax+=D.vx*h;D.vz+=(-wp*wp*D.az-.55*D.vz+k*(rnd()-.5)*26)*h;D.az+=D.vz*h;D.rv+=(-3200*D.rt-9*D.rv+k*(rnd()-.5)*180)*h;D.rt+=D.rv*h}
 D.vi=Math.abs(D.vx)*.02+Math.abs(D.vz)*.02+Math.abs(D.sv)+Math.abs(D.rv)*.004;
 const g=GOL.paso(dt),z=mueve(giro),tk=teclas(dt);pantallas(dt,v);suena(dt,giro);PAN().forEach((m,i)=>{if(CIF[i]){CIF[i]=false;ZN.cifra(m)}});
 if(z||ZN.L.length)return true;return giro||g||tk||D.vi>2e-4||S.cro&&v>0&&S.pa===null?1:120}
function teclas(dt){let m=false;D.b.forEach((b,i)=>{D.q[i]=Math.max(0,D.q[i]-dt);const f=D.q[i]>0?1:0;if(f===b)return;m=true;D.b[i]=b+cl(f-b,-dt*22,dt*22);MV.gira(i,0,-.0014*D.b[i])});return m||D.q[0]>0||D.q[1]>0}
GOL.L.push(k=>{D.vx+=.16*k;D.vz-=.20*k;D.sv+=.045*k;D.rv+=.55*k;SON.mesa(k);SON.golpe([[1240,.010,.30],[2630,.007,.22]],k,PDI())});
/* ================= todo en su sitio ================= */
const LY=()=>LAY[TALL?'T':'S'],hoyo=()=>CIL[S.c].h,puntaX=c=>XS-CIL[c].L+CIL[c].h;
// lo que está montado y lo que espera en la mesa, con el cilindro c0 y la pesa p0
function coloca(c0=S.c,p0=S.p){const L=LY(),k=PR_[p0].d;let j=0;CIL.forEach((c,i)=>{const q=rad(i)/RC;c.g.scale.set(q,1,q);if(i===c0){c.g.rotation.set(0,0,-Math.PI/2);c.g.position.set(XS-c.L,YC,0)}else{const p=L.cil[j++];c.g.rotation.set(0,[.8,2.1,4.0][i],0);c.g.position.set(p[0],.0003,p[1])}});
 PES.forEach((p,i)=>{const on=i===p0;COR[i].visible=on;(on?BAJ:SC).add(p.g);if(on){p.g.position.set(0,-HP-p.y1,0);p.g.rotation.set(.012,-.52,.010)}else{const h=i===0&&L.pe5||L.pes;p.g.position.set(h[0],0,h[1]);p.g.rotation.set(0,-.30,0)}});
 DG.forEach((d,i)=>{const on=i===k;(on?TOP:SC).add(d.g);if(on){d.g.position.set(0,YO,0);d.g.rotation.set(0,GYH,0)}else{const p=L.din,a=p[2];d.g.position.set(p[0],.0100,p[1]);d.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(-Math.sin(a),0,-Math.cos(a)),V3(-Math.cos(a),0,Math.sin(a)),V3(0,1,0)));d.set(0)}});
 SDA.position.set(puntaX(c0),YC,0);TGR.position.set(L.ter[0],0,L.ter[1]);TGR.rotation.y=L.ter[2];CGR.position.set(L.chr[0],0,L.chr[1]);CGR.rotation.y=L.chr[2];CAL_T.rotation.set(-Math.PI/2,0,L.cal[2]);CAL_T.position.set(L.cal[0],.0004,L.cal[1]);DG.forEach((d,i)=>d.g.userData.noFit=TALL&&i!==k);CAL_T.userData.noFit=TALL;CTS.forEach(c=>c.B.g.visible=c.k===(TALL?'T':'S'));CBS.forEach(c=>c.B.g.visible=c.k===(TALL?'T':'S')&&c.l===(c0===1?1:0));cuelga(c0,p0)}
// lo que cuelga: el dinamómetro estirado, los dos trozos de cinta y la pesa, con sus vaivenes
function cuelga(c0=S.c,p0=S.p){const M=PR_[p0],d=DG[M.d],fg=M.M*G,sd=p0===S.p?D.sd:0,F=Math.max(0,fg-d.n/DV.k*sd);d.set(F);const ya=YO-DV.e-DV.k*F/d.n-DV.h-RAN+.0021,l1=ya-YAN,l2=LB-(YO-DV.e-DV.k*fg/d.n-DV.h-RAN+.0021-YAN)-sd;ANS.position.y=ya;TIR1.position.y=l1+.0004;TIR1.scale.y=l1+.0006;TIR2.scale.y=l2;BAJ.position.y=-l2-.0205;
 LOW.rotation.set(D.az,0,D.ax);const f=D.rt;VAR.rotation.set(f,0,-f*.4);TOP.rotation.set(f*1.08,0,-f*.4*1.08);MAN.rotation.x=-S.th-.35;uGI.uGi.value=-S.th%6.2831853}
function layout(){coloca();SC.updateMatrixWorld(true);if(AUGON)augStep();dib()}
// Lo que se mueve avisa de las zonas de la imagen que cambian. LD: cómo estaba lo último que se dibujó
const LD={},vz=V3(),PMA=()=>V3(.083,YC,0),PDI=()=>V3(XB1,.30,ZB),dib=()=>Object.assign(LD,{sd:D.sd,ax:D.ax,az:D.az,rt:D.rt,th:S.th,uc:uCA.uCa.value}),esf=(x,y,z,r)=>ZN.L.push([x,y,z,r]);
function mueve(giro){const a=Math.abs(D.sd-LD.sd)>2.5e-5,b=Math.abs(D.ax-LD.ax)+Math.abs(D.az-LD.az)>1.6e-4,c=Math.abs(D.rt-LD.rt)>2.0e-4,e=Math.abs(S.th-LD.th)>1e-3;let u=false;if(AUGON||uCA.uCa.value>0){augStep();u=Math.abs(uCA.uCa.value-LD.uc)>.003||a&&AUGON}
 if(!(a||b||c||e||u))return false;cuelga();dib();
 if(a||c||e)for(let y=-.028;y<YTP+.050;y+=.036)esf(XB1,YC+y,ZB,c?.030:.024);
 if(a||b||e){const l=-BAJ.position.y,r=S.p?.034:.054;for(let y=0;y<l+HP+.02;y+=.036)esf(XB2,YC-y,ZB,.026);esf(XB2,YC-l-HP-PES[S.p].y1*.45,ZB,Math.max(r,PES[S.p].y1*.62)+.004)}
 if(c){for(let y=.06;y<YH-HB+.03;y+=.05)esf(XV,HB+y,ZV,.018);for(let i=0;i<=6;i++){const a=i/6*Math.PI;esf(XV+(XB1-XV)*(.5-.5*Math.cos(a)),YH+.026+.0617*Math.sin(a),ZV+(ZB-ZV)*(.5-.5*Math.cos(a)),.026)}}
 if(e)esf(X0M+.0460,YC,0,.120);if(e||u)esf(XS-CIL[S.c].L/2,YC,0,CIL[S.c].L/2+.030);
 return true}
const sig=()=>{mcSync();sigue()};
/* ----- lo que se puede hacer ----- */
function girar(){if(D.run){D.run=false;return sig()}if(S.n>=NV0-.01)S.n=0;if(S.vel===0)S.vel=1;D.fin=NV0;D.run=true;SON.golpe([[210,.05,.05],[640,.03,.03]],.8,PMA());sig()}
// una medida nueva: el cilindro, a la temperatura del laboratorio (o casi); la cinta, suelta; las vueltas y el cronómetro, a cero
function empieza(){const i=S.c;Object.assign(D,{run:false,w:0,hand:0,slip:false});S.T[i]=S.Ts[i]=S.Tp=LAB.Ta+LAB.e[i];S.s=0;S.n=0;S.t=0;S.pa=null;S.cro=1;if(S.vel===0)S.vel=1;D.tT=0;D.tc=9;SON.pitido(PCR(),1);sig()}
function setVel(v){S.vel=v;SON.tecla(null,.25);sig()}
const PCR=()=>V3(0,.017,0).applyMatrix4(CGR.matrixWorld);
function cronoD(){S.cro=S.cro?0:1;S.pa=null;D.tc=9;D.q[0]=.13;SON.pitido(PCR(),1);sig()}
function cronoI(){if(S.pa!==null)S.pa=null;else if(S.cro)S.pa=S.t;else S.t=0;D.tc=9;D.q[1]=.13;SON.pitido(PCR(),.8);sig()}
function cilindro(i){if(i===S.c)return;if(MED.on){S.c=i;S.q=52;montado(false);calUb();invalidate();sig();return}const p=V3(XS-.03,YC,0);SON.volante(p,.38,.7);SON.golpe(i===2?[[1480,.05,.24],[3920,.03,.18],[120,.05,.06]]:[[980,.07,.30],[2460,.04,.22],[4300,.02,.12],[110,.06,.07]],1.1,p,.34);IM.funde(420);S.c=i;montado(true);sig()}
function pesa(i){if(i===S.p)return;const p=V3(XB2,-.05,ZB);SON.metal(p,.9,.8);SON.golpe(i?[[700,.05,.10],[1720,.03,.08]]:[[310,.10,.16],[720,.06,.12],[1500,.03,.08]],1.2,p,.16);IM.funde(420);S.p=i;montado(true);sig()}
// al montar otra pieza: la manivela quieta, la cinta sin rozar y la sonda dentro del cilindro nuevo
function montado(l){Object.assign(D,{run:false,w:0,hand:0,sd:0,sv:l?.012:0,slip:false});S.s=0;S.n=0;S.Tp=S.T[S.c];S.Ts[S.c]=S.T[S.c];D.tT=0;coloca();dib();if(l)LUCES.a();else BAKE.request()}
LUCES.def(()=>{const L=[0,1,2,3,4,5],q=k=>((k>>1)!==S.c)+((k&1)!==S.p);return L.sort((a,b)=>q(a)-q(b)||a-b)},()=>S.c*2+S.p,k=>{coloca(k>>1,k&1);SC.updateMatrixWorld(true)});
function applyState(){D.sd=S.s;D.sv=0;D.tT=0;D.tc=9;pantallas(0,1);CIF[0]=CIF[1]=false;calUb();coloca();dib();invalidate()}
function reinicio(){const k=S.c*2+S.p;S=initState();Object.assign(D,{run:false,w:0,hand:0,ax:0,vx:0,az:0,vz:0,rt:0,rv:0,slip:false});applyState();if(k)LUCES.a();mcSync()}
function sesLoad(s,x,f){const ok=(a,n,p,q)=>Array.isArray(a)&&a.length===n&&a.every(v=>v>p&&v<q);if(!(ok(x.D,3,44,46)&&ok(x.c,3,300,1000)&&ok(x.mu,3,.1,.3)&&ok(x.kd,2,.9,1.1)&&x.Ta>15&&x.Ta<30&&ok(x.e,3,0,3)&&ok(s.T,3,10,60)))return;LAB={D:x.D,c:x.c,mu:x.mu,kd:x.kd,Ta:+x.Ta,e:x.e};S={c:Math.round(f('c',0,2)),p:Math.round(f('p',0,1)),t:f('t',0,5999),cro:s.cro?1:0,pa:null,vel:[0,1,5,15].includes(s.vel)?s.vel:1,n:Math.round(f('n',0,1e5)),th:f('th',0,7,.55),s:0,T:s.T,Ts:s.T.slice(),Tp:f('Tp',10,60,s.T[0]),q:f('q',44,70,52)};S.s=cl(+s.s||0,0,.07)}

/* ================= lo que se oye ================= */
SON.pitido=(p,v)=>SON.golpe([[4096,.055,.10],[8192,.010,.07]],v,p);
// la cinta que roza el metal, los cojinetes de la manivela y un golpecito en cada vuelta, cuando el brazo pasa por abajo
SON.capa('cinta',{r:'r',f:[['highpass',320,.5],['bandpass',1500,.55],['peaking',3100,1.6,7]],g:.105,p:PMA});SON.capa('coj',{r:'m',f:[['bandpass',190,.9],['highpass',70,.6]],g:.115,p:PMA});
let sT=9,sV=0;function suena(dt,giro){sT+=dt;if(sT<.05)return;sT=0;const w=giro?Math.min(1.25,Math.max(D.w,Math.min(9,Math.abs(D.hand)*30))/10):0,m=Math.max(.18,.62+.42*Math.sin(S.th)+.10*Math.sin(2*S.th+.7)+.10*D.ou),f=Math.sqrt(FG()/49);SON.pon('cinta',D.slip?w*m*f:w*.12,.84+.16*w+.07*Math.sin(S.th),.05);SON.pon('coj',w*(.65+.35*Math.cos(S.th+.4)),1,.06);const v=Math.floor((S.th+.35)/(2*Math.PI)+.5);if(giro&&v>sV&&w>.2){SON.golpe([[230,.045,.06],[690,.022,.035],[1850,.009,.02]],.5+.5*w,PMA());SON.roce({f:[['bandpass',820,2.4]],v:.030*w,a:.02,d:.09,p:PMA()})}sV=v}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.78,.34],T:[-.62,.40],P:[-.70,.34]};
// arrastrar el mango da vueltas a la manivela: se mira hacia dónde se mueve el mango en la pantalla al girar
const mangoP=t=>V3(X0M+.0600,YC-LM_*Math.cos(t+.35),LM_*Math.sin(t+.35));
const esc=p=>{const w=p.project(CAM);return [(w.x+1)/2*box.clientWidth,(1-w.y)/2*box.clientHeight]};
const KEYS={man:{grab(h,e){let x=e.clientX,y=e.clientY,mv=0;const r=D.run;return {move(q){const dx=q.clientX-x,dy=q.clientY-y;x=q.clientX;y=q.clientY;mv+=Math.hypot(dx,dy);if(mv<3)return;if(S.vel===0)S.vel=1;D.run=false;D.w=0;const th=S.th+D.hand,a=esc(mangoP(th+.05)),b=esc(mangoP(th-.05)),tx=(a[0]-b[0])/.1,ty=(a[1]-b[1])/.1,l=Math.hypot(tx,ty);D.hand=cl(D.hand+(dx*tx+dy*ty)/Math.max(l*l,900),-.6,2.5);sig()},end(){if(mv<4){D.run=r;girar()}else sig()}}},dbl:()=>[V3(.10,YC-.02,0),.44,-.30,.34]},
 cil:{dbl:()=>[V3(XS-CIL[S.c].L/2,YC,0),.26,-.62,.30]},son:{dbl:()=>[V3(XP,YC+.02,-.02),.36,-.55,.34]},din:{dbl:()=>[V3(XB1,YC+YO-DV.e-.012,ZB),.26,GYH,.10]},pes:{tap(){SON.goma(V3(XB2,-.15,ZB),.8);D.vx+=.10;sigue()},dbl:()=>[V3(XB2,YC-.16,ZB),.42,-.35,.20]},ter:{tap(){SON.goma(V3(LY().ter[0],.07,LY().ter[1]),.4)},dbl:()=>[V3(LY().ter[0]+.012,.086,LY().ter[1]-.04),.40,LY().ter[2],.50]},
 crd:{tap:cronoD,dbl:()=>[V3(LY().chr[0],.012,LY().chr[1]),.26,LY().chr[2],.95]},cri:{tap:cronoI},cal:{tap(){MED.show()},dbl:false},bas:{dbl:()=>[V3(.03,.02,-.10),.50,-.35,.60]},mor:{dbl:()=>[V3(.012,-.010,-.075),.36,-.25,.30]}};KEYS.cri.dbl=KEYS.crd.dbl;
for(let i=0;i<3;i++){tag(CIL[i].B,'c'+i);KEYS['c'+i]={tap(){if(i===S.c)SON.golpe([[1240,.05,.20],[3100,.03,.12]],.8,V3(XS-.03,YC,0));else cilindro(i)},dbl:()=>{const p=CIL[i].g.position;return i===S.c?KEYS.cil.dbl():[V3(p.x,.05,p.z),.34,-.3,.36]}}}
for(let i=0;i<2;i++){tag(PES[i].B,'p'+i);tag(DG[i].B,'d'+i);tag(DG[i].S,'d'+i);KEYS['p'+i]={tap(){i===S.p?KEYS.pes.tap():pesa(i)},dbl:()=>i===S.p?KEYS.pes.dbl():[V3(PES[i].g.position.x,.05,PES[i].g.position.z),.40,-.3,.36]};KEYS['d'+i]={tap(){const j=PR_.findIndex(q=>q.d===i);if(j!==S.p)pesa(j);else{SON.metal(PDI(),.35,1.3);D.sv+=.03;sigue()}},dbl:()=>PR_[S.p].d===i?KEYS.din.dbl():[V3(LY().din[0]+.09,.01,LY().din[1]),.40,-.2,.6]}}
tag(MAB,'man');tag(PUB,'man');tag(EJE,'cil');tag(SOB,'son');tag(BAS,'bas');tag(TER.B,'ter');TER.d.userData={k:'ter',pick:true,noFit:true};
{const q=new THREE.Mesh(new THREE.CylinderGeometry(.017,.017,.108,14).rotateZ(-Math.PI/2).translate(X0M+.0480,-LM_,0),new THREE.MeshBasicMaterial({visible:false}));q.userData={k:'man',pick:true,noFit:true};MAN.add(q);
 const caja3=(par,m,g,k)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(m);q.userData={pick:true,k,noFit:true};par.add(q)};caja3(CGR,MX(.018,.010,0),new THREE.BoxGeometry(.036,.024,.086),'crd');caja3(CGR,MX(-.018,.010,0),new THREE.BoxGeometry(.036,.024,.086),'cri')}
const HLG={man:[MAB,PUB],c0:[CIL[0].B],c1:[CIL[1].B],c2:[CIL[2].B]};

/* ================= la escala, de cerca, y las dos pantallas ================= */
const UPY=V3(0,1,0),FZ=V3(0,0,-1),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const DN=V3(-Math.sin(GYH),0,-Math.cos(GYH)),RZ1=rz('La escala del dinamómetro, junto al borde del tubo verde','r1'),PIN=mkPin('pinL','','El dinamómetro, el termómetro y el cronómetro, de cerca',{cls:'lect fix',draw(br){AG.visible=false;const p=V3(0,YO-DV.e-.0060,0);TOP.localToWorld(p);drawOrtho(rectIn(RZ1,br),p,DN,UPY,.0185,{near:.03,far:.03,bg:CLARO});AG.visible=AUGON}});
PIN.el.append(fig('Dinamómetro (N)',RZ1),fig('Temperatura (°C)',TMD.dom('dte')),fig('Cronómetro (min:s)',CHR.dom('dcr')));

/* ================= ventana de medida: el diámetro del cilindro, con el calibre ================= */
const CAL_d=new THREE.Group(),YJ=33;SC.add(CAL_d);
function calUb(){const on=typeof MED!=='undefined'&&MED.on,par=on?CAL_d:CAL_T;if(CAL.parent!==par)par.add(CAL);calSet(on?S.q:14);CAL_d.position.set(-mm(LAB.D[S.c]/2),2.2+mm(YJ),-.0015)}
let qs=52;function setQ(v){v=cl(v,LAB.D[S.c],70);if(v===S.q)return;S.q=v;if(Math.abs(v-qs)>.35){qs=v;SON.roce({f:[['bandpass',2300,1.6]],v:.05,a:.01,d:.05})}if(v===LAB.D[S.c])SON.golpe([[2900,.03,.05],[5200,.015,.04]],1);calUb();invalidate();sig()}
const FHAY=new THREE.Color(dk()?'#a8926f':'#dfc9a4'),mv_=(q,cx,cy,sx)=>drawOrtho(q,V3(mm(cx),2.2+mm(cy),0),FZ,UPY,mm(sx),{near:.06,far:.06,bg:FHAY}); // sobre un fondo del color de la mesa, el acero se distingue bien
var MED=ventana({title:'El diámetro, con el calibre',cls:'cw',html:'<div class="zg"><div class="zi" role="img" aria-label="El calibre, con el cilindro entre sus patas, visto por un extremo"><div class="mk"></div></div><div class="zc"><figure class="nz"><figcaption>Detalle del nonio</figcaption><div class="vnz" role="img" aria-label="Detalle del nonio del calibre: la parte recuadrada en rojo, ampliada"></div></figure></div></div>',
 open(){S.q=52;calUb();V.home();sig()},close(){calUb();BAKE.done&&invalidate()},resize(){V.clamp()},
 draw(br){AG.visible=false;CALU.uFr.value=1;const c=CIL[S.c],e=c.k,p=e.position.clone(),gi=uGI.uGi.value,u=rad(S.c)/RC;for(const q of c.kq)q.layers.enable(0);e.position.set(0,2.2,.0100);e.scale.set(u,1,u);uGI.uGi.value=0;SC.updateMatrixWorld(true);const g=V.geo(),vz=$('.cw .vnz'),q0=nzRect(vz.clientWidth||1,vz.clientHeight||1,S.q),X=-LAB.D[S.c]/2+q0.x,Y=YJ+q0.y;mv_(rectIn($('.cw .zi'),br),V.cx,V.cy,g.sx);const q=rectIn(vz,br),z=vz._z||1;mv_(q,X+(vz._px||0)*q0.sx,Y-(vz._py||0)*q0.sy,q0.sx/z);const [a,b]=V.px(X-q0.sx/2,Y+q0.sy/2);$('.cw .mk').style.cssText='left:'+a.toFixed(1)+'px;top:'+b.toFixed(1)+'px;width:'+(q0.sx*g.k).toFixed(1)+'px;height:'+(q0.sy*g.k).toFixed(1)+'px';e.position.copy(p);for(const q of c.kq)q.layers.disable(0);uGI.uGi.value=gi;CALU.uFr.value=0;AG.visible=AUGON;SC.updateMatrixWorld(true)}});
const V=visor($('.cw .zi'),{w:116,h:92,cx:16,cy:17,lim:[-70,190,-70,90],zm:14,hit(m,tol,t){const u=m[0]+LAB.D[S.c]/2,v=m[1]-YJ,s=S.q,b=(a,c,d,e)=>u>a-tol&&u<c+tol&&v>d-tol&&v<e+tol;if(b(s-1.7,s+40,-8,20)||b(s,s+13,-40,-8)||b(s-6,s,19,34)||t&&b(s-2,s+40,-45,34)){const o=s-m[0];return {cur:'ew-resize',move(q){setQ(q[0]+o)}}}return null}});
zoomable($('.cw .vnz'),invalidate);

/* ================= las fuerzas y el calor (vista añadida: en el laboratorio no se ven) ================= */
// Como en la figura del guion: negra, el peso F_G; naranja, la fuerza del dinamómetro F_D; azul, la de rozamiento F_R del cilindro sobre la cinta. La misma escala para las tres. El metal se tiñe según lo que se ha calentado
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;SC.add(AG);IM.X6.push(AG);
const mkA=(()=>{const sh=new THREE.CylinderGeometry(1,1,1,14,1).translate(0,.5,0),hd=new THREE.ConeGeometry(1,1,18,1).translate(0,.5,0);return c=>{const mt=Object.assign(new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,transparent:true}),{onBeforeCompile:s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 q=projectionMatrix*vec4(mvPosition.xyz*(1.-.0045/length(mvPosition.xyz)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}')},customProgramCacheKey:()=>'flecha'}),g=new THREE.Group(),a=wetMesh(g,sh,mt,9),b=wetMesh(g,hd,mt,9);a.frustumCulled=b.frustumCulled=false;AG.add(g);return {g,a,b}}})();
const A_G=mkA('#1c2733'),A_R=mkA('#1f6fd0'),A_D=mkA('#f0781c');
const setArr=(o,p,d,r,hm)=>{const l=d.length();o.g.visible=l>.0015;if(!o.g.visible)return;const h=Math.min(hm,l*.6);o.g.position.copy(p);o.g.quaternion.setFromUnitVectors(V3(0,1,0),d.clone().divideScalar(l));o.a.scale.set(r,l-h,r);o.b.position.y=l-h;o.b.scale.set(r*3,h,r*3)};
function augStep(){const on=AUGON;if(on){const k=.115/FG(),z=ZB+.004,F=FDv(),y0=YC-.004;setArr(A_G,V3(XB2-.010,y0,z),V3(0,-FG()*k,0),.0016,.014);setArr(A_R,V3(XB2-.010,y0,z),V3(0,(FG()-F)*k,0),.0016,.014);setArr(A_D,V3(XB1+.010,YC+.012,z),V3(0,F*k,0),.0016,.014)}uCA.uCa.value=on?cl((S.Ts[S.c]-LAB.Ta-.6)/6,0,1)*.40+cl(D.P/400,0,1)*.08:0}
function augSync(on){AG.visible=on;augStep();invalidate()}

/* ================= panel ================= */
const IGM='<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.500 8 A5.500 5.500 0 1 1 11.200 3.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M8.600 3.900 L11.700 3.700 L11.500 .600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IP='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2.500 1.500V10.500M8.500 1.500V10.500" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>';
mcTabs(CIL.map((c,i)=>[i,c.n]),()=>S.c,i=>{cilindro(i)},'Cilindro').classList.add('s3');
const RP=mcTabs([[0,'5 kg y 100 N'],[1,'1 kg y 10 N']],()=>S.p,pesa,'Pesa y dinamómetro');
const RQ=mcSl(()=>MED.on?{l:()=>'Abertura',n:'Abertura del calibre',a:36,b:70,s:.05,f:.05,g:()=>S.q,w:setQ}:null).parentNode;
const RVE=mcTabs([[0,'Pausa'],[1,'×1'],[5,'×5'],[15,'×15']],()=>S.vel,setVel,'Paso del tiempo');RVE.classList.add('vel');
const vt=()=>Math.floor(S.n+1e-6),RG_=mcActs([{go:true,h:()=>D.run?IP+'<span>Parar</span><span class="nv">'+vt()+' vueltas</span>':vt()>0?IGM+'<span>'+(vt()>=NV0?'Girar otra vez':'Seguir girando')+'</span><span class="nv">'+vt()+' vueltas</span>':IGM+'<span>Girar la manivela</span>',on:girar}]);
const RT_=mcActs([{h:()=>'<span>Empezar de cero</span>',on:empieza},{h:()=>'<span>Medir 2<i>r</i></span>',on:()=>MED.show()}]),RV_=mcActs([{h:()=>IB+'<span>Ver el montaje</span>',on:()=>MED.hide()}]);
RT_.classList.add('dos');
MC.push(()=>{const o=MED.on;if(RP._o===o)return;RP._o=o;for(const r of[RP,RVE,RG_,RT_])r.style.display=o?'none':'';RV_.style.display=RQ.style.display=o?'':'none'});
{let n=-1;setInterval(()=>{if((D.run||D.w>0||D.hand)&&vt()!==n){n=vt();mcSync()}},90)}
ventanitas(PIN,{mas:['vsg'],tumb:['viz','vfi','vsi']});
const API={SON,GOL,IM,ZN,LUCES,D,MED,V,setQ,cilindro,pesa,girar,empieza,cronoD,cronoI,setVel,capa,rad,FG,FDv,coloca,CIL,PES,DG,TOP,LOW,CGR,TGR,TMD,CHR,CAL_T,LY,calor,rueda,avanza,scr:p=>{camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]},mangoP};

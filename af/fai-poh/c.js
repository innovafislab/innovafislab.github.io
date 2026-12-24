/* ================= estado y física ================= */
// La posición de la flecha va en divisiones de la escala, positiva a la derecha. x'' = −ω0²x − γx', con el periodo propio T0 y el ritmo de amortiguamiento γ de cada tensión del freno que da el código, los mismos que en la simulación con código
const TAU=2*Math.PI,W0=TAU/HP.T0,VB=[0,4,6,8],GAM={0:HP.g0,4:HP.g4,6:HP.g6,8:HP.g8},IFR={0:0,4:HP.i4,6:HP.i6,8:HP.i8},FMX=16,TOP=18.75,PH0=Math.acos(HP.z0/HP.td),VEL=[.25,1,4];
const LAB={c:COD.c||''},SESV=1;
// p: parte (0, A; 1, B); v: tensión del freno (0: el puente, fuera; 1, 2, 3: 4, 6 y 8 V); f: divisiones que se desvía la rueda; r: velocidad de la imagen; x: parar en los máximos
const initState=()=>({p:0,v:0,f:15,r:1,x:0});let S=initState();
// e: 0, la rueda sujeta con la mano; 1, suelta; 2, la mano la lleva a D.to. f, w: posición y velocidad de la rueda; V: tensión del freno; ia, iw: aguja del amperímetro; ct, con: cronómetro y si corre; pa: imagen parada; pi, pq, pu: el puente del selector: posición, sacado (0 a 1) y dejado en la mesa (0 a 1)
const D={e:0,f:0,w:0,T:0,to:0,f0:0,Tr:1,V:0,ia:0,iw:0,ct:0,con:false,pa:false,pi:1,pq:1,pu:1,q:[],qt:0,q0:0};
const sig=()=>{mcSync();invalidate()};
const pito=(n=1)=>{for(let i=0;i<n;i++)SNM.golpe([[4100,.030,.035],[8200,.008,.03]],{en:.09*i})},clavija=(d=0,k=1)=>SNM.golpe([[1500*k,.05,.03],[640*k,.05,.05]],{r:[2600,1,.10,.014],en:d});
// soltar la rueda desde donde la tiene la mano: arranca el cronómetro
function suelta(){D.e=1;D.w=0;D.ct=0;D.con=true;sig()}
function lleva(to,s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.to=to;D.sal=s;D.pa=false;D.Tr=.22+.035*Math.abs(D.f-to);sig()}
function soltar(){SNM.abre();if(D.e===0&&!D.pa&&Math.abs(D.f-S.f)<.01){suelta();return}lleva(S.f,true)}
function seguir(){SNM.abre();D.pa=false;sig()}
function setF(v){v=cl(v,-FMX,FMX);S.f=v;D.e=0;D.w=0;D.f=v;D.pa=false;D.ct=0;D.con=false;sig()}
function crono(){SNM.abre();D.con=!D.con;pito();sig()}
function acero(){SNM.abre();D.ct=0;pito();sig()}
function setR(i){S.r=i;sig()}
function setX(){S.x=S.x?0:1;if(!S.x)D.pa=false;sig()}
/* ----- el puente del selector: se saca, se gira y se enchufa; para 0 V, se deja en la mesa ----- */
function setV(i){if(i===S.v)return;SNM.abre();S.v=i;plan();sig()}
function plan(){const q=[];if(!S.v){if(D.pu<1)q.push(['pq',1,.18],['pu',1,.46])}else if(D.pu>0)q.push(['pi',S.v,0],['pu',0,.46],['pq',0,.17]);else q.push(['pq',1,.16],['pi',S.v,.10+.09*Math.abs(S.v-D.pi)],['pq',0,.17]);D.q=q;D.qt=0;D.q0=q.length?D[q[0][0]]:0}
function puente(dt){let mv=false;while(D.q.length&&dt>=0){const [k,to,T]=D.q[0];if(D.qt===0&&T>0){if(k==='pq')to?clavija(0,1.1):clavija(T*.75,.9);if(k==='pu'&&to)SNM.golpe([[700,.05,.05]],{r:[1800,.8,.08,.03],en:T*.95})}const s=Math.min(dt,T-D.qt);D.qt+=s;dt-=s;const u=T>0?D.qt/T:1;D[k]=D.q0+(to-D.q0)*ease(u);mv=true;if(u>=1){D.q.shift();D.qt=0;D.q0=D.q.length?D[D.q[0][0]]:0}else break}
 const V=D.pu===0&&D.pq<.30?VB[Math.round(D.pi)]:0;if(V!==D.V){D.V=V;mv=true}return mv}
/* ----- una parte de la práctica ----- */
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;const v=i?1:0;if(S.v!==v){S.v=v;plan()}D.pa=false;D.ct=0;D.con=false;lleva(S.f,true);sig()}
// un paso de la rueda, con la solución exacta; G, γ/2
function rot1(h,G,w2){const wd=Math.sqrt(w2-G*G),c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),x=D.f,v=D.w;D.f=g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s)}
function paso(dt){if(dt<=0)return true;let mv=puente(dt);
 // aguja del amperímetro: se pasa un poco y se asienta
 {const I=IFR[D.V],n=Math.ceil(dt/.01),h=dt/n;for(let i=0;i<n;i++){D.iw+=h*(95*(I-D.ia)-11.5*D.iw);D.ia+=h*D.iw}if(Math.abs(I-D.ia)>2e-4||Math.abs(D.iw)>1e-3)mv=true;else{D.ia=I;D.iw=0}}
 if(D.pa){SNM.pon('freno',D.V/8);wSync();return mv}
 const ds=dt*VEL[S.r];
 if(D.con){D.ct+=ds;if(D.ct>=5999.99)D.ct=5999.99;mv=true}
 if(D.e===2){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.f=D.f0+(D.to-D.f0)*ease(u);mv=true;if(u>=1&&(!D.sal||D.T>D.Tr+.16)){D.f=D.to;D.e=0;D.T=0;if(D.sal)suelta();else sig()}}
 if(D.e===1){const n=Math.max(1,Math.ceil(ds/.004)),h=ds/n,G=GAM[D.V]/2,w2=W0*W0;for(let i=0;i<n;i++){const f=D.f,w=D.w;rot1(h,G,w2);
   // al cambiar de sentido: con «Parar en los máximos», la imagen se detiene en los de la derecha
   if(w*D.w<0){const u=w/(w-D.w);if(S.x&&S.p===1&&w>0&&D.f>.045){D.f=f+w*u*h*.5;D.w=0;if(D.con)D.ct-=(n-i-u)*h;D.pa=true;break}}}
  if(Math.abs(D.f)<.012&&Math.abs(D.w)<.05){D.f=0;D.w=0}else mv=true}
 SNM.pon('freno',D.V/8);if(D.pa)mcSync();wSync();return mv}
/* ================= todo en su sitio ================= */
// el disco del motor, sus mandos, la biela y el balancín no se mueven: se colocan una vez
{DIC.rotation.z=PH0;LEV.rotation.z=0;const P=MO.x+EX*Math.cos(PH0),Q=MO.y+EX*Math.sin(PH0);BIE.position.set(0,mm(-BR),BZ);BIE.rotation.z=Math.atan2(Q+BR,P);MAN[0].set(5);MAN[1].set(2.6)}
function wSync(){const f=D.f*DV;ROT.rotation.z=-f;MUE.set(f,0);FUE.set(0,0);FUE.puente(D.pi,D.pq,PQM,D.pu,TALL?.12:.05);AMP.set(D.ia);CHR.set(chrTxt(D.ct));if(AUGON)augStep()}
function applyState(){D.q=[];D.V=VB[S.v];D.pi=S.v||1;D.pq=D.pu=S.v?0:1;D.ia=IFR[D.V];D.iw=0;D.pa=false;D.ct=0;D.con=true;D.e=1;D.T=0;D.f=S.f;D.w=0;wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,1,0));S={p,v:Math.round(f('v',0,3,p)),f:f('f',-FMX,FMX,15),r:Math.round(f('r',0,2,1)),x:Math.round(f('x',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.40],T:[.10,.50],P:[-.02,.50]};
function layout(){const p=(g,x,z,r=0)=>{g.position.set(x,0,z);g.rotation.y=r};if(TALL){p(PEN,-.083,0);p(FUE.g,.150,-.170);p(REC.g,.183,.158,-Math.PI/2);p(AMP.g,.034,.187);p(CRG,-.130,.165,-.12)}else{p(PEN,.062,0);p(FUE.g,-.205,-.100);p(REC.g,-.150,.070);p(AMP.g,-.255,.088);p(CRG,.270,.150,-.16)}cablea();wSync()}
const W3=(x,y,z=0)=>V3(PEN.position.x+mm(x),YA+mm(y),PEN.position.z+mm(z)),ZN=V3(0,0,1);
const KEYS={rue:{grab(h){const p=planePt(ZN,h.point),o=W3(0,0);if(!p||Math.hypot(p.x-o.x,p.y-o.y)<.018)return null;const an=q=>Math.atan2(q.x-o.x,q.y-o.y);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(ZN,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.e=0;D.w=0;D.pa=false;D.ct=0;D.con=false}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d/DV,-FMX,FMX);D.f=f;D.w=0;S.f=Math.round(f*10)/10;sig()},end(){if(!on)return;if(Math.abs(D.f)>.4){D.f=S.f;suelta()}else{D.f=0;sig()}}}},dbl:()=>[W3(0,60),.42,.02,.16]},
 aro:{dbl:()=>{const f=D.f*DV;return [W3(105*Math.sin(f),105*Math.cos(f)),.26,0,.06]}},sop:{dbl:()=>[W3(0,-70,15),.36,.30,.20]},mot:{dbl(){const h=ray.intersectObjects(PB.casters,false)[0],x=h&&(h.point.x-PEN.position.x)*1000;return h&&x<150?[h.point.clone(),.40,.05,.35]:[W3(240,-98,10),.36,.30,.50]}},mue:{dbl:()=>[W3(0,10,10),.26,.22,.18]},
 fue:{des:1,tap(h){const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert()),x=(p.x*1000+105)-FU.c[0],y=(p.y*1000-11.2)-FU.c[1],r=Math.hypot(x,y);if(p.z<-.004||r<12||r>31)return;const i=Math.round((Math.atan2(x,y)/DEG+135)/45);if(i>0&&i<4)setV(i)},dbl:()=>[FUE.g.position.clone().add(V3(0,.115,0)),.50,.02,.18]},
 pue:{des:1,tap(){setV(S.v?0:1)},dbl:()=>[FUE.g.position.clone().add(V3(.054,.13,0)),.26,.02,.14]},rec:{dbl:()=>[REC.g.position.clone().add(V3(0,.04,0)),.30,.05,.80]},amp:{dbl:()=>[AMP.g.position.clone().add(V3(0,.05,-.02)),.30,.02,.95]},chr:{des:1,tap:crono,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
tag(PB,'mot');tag(AB,'aro');tag(SB,'sop');tag(RB,'rue');tag(LB,'sop');tag(MUE.B,'mue');tag(DCB,'mot');tag(BIB,'mot');for(const k of MAN)tag(k.B,'mot');tag(FUE.B,'fue');tag(FUE.kv.b,'fue');tag(FUE.ka.b,'fue');tag(FUE.PB,'pue');tag(REC.B,'rec');tag(AMP.B,'amp');tag(AMP.N,'amp');
const HLG={rue:[RB]};
DESK.more=()=>[W3(TAB[1],YT-20,76),W3(-150,0),W3(0,150),W3(150,0)];

/* ================= la flecha blanca, de cerca, y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La punta de la flecha blanca, sobre la escala del aro','r1'),FND=new THREE.Color('#aebcc6');
const PIN=mkPin('pinL','','La flecha blanca sobre la escala y el cronómetro, de cerca',{cls:'lect fix',draw(br){const v=AG.visible;AG.visible=false;const f=D.f*DV,R=112.5;drawOrtho(rectIn(RZ1,br),W3(R*Math.sin(f),R*Math.cos(f),1.5),V3(0,0,-1),V3(0,1,0),.0520,{near:.0030,far:.0060,bg:FND});AG.visible=v}});
PIN.el.append(fig('Flecha <i>x</i> (div)',RZ1),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= lo que no se ve (vista añadida: en el laboratorio no se ve) ================= */
// En el plano de la rueda. Verde, desde la flecha blanca: el momento del muelle, que tira de la rueda hacia el cero de la escala. Violeta: la velocidad angular. En el freno, amarillo: las corrientes de Foucault, dos remolinos de sentidos contrarios; naranja: el momento con que frenan, a otra escala
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;EJ.add(AG);RF.hide.push(AG);AG.position.z=.0030;
const mkB=(c,g,op=1)=>{const u={c:{value:lin(c)},a:{value:op}},m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'attribute float aH;varying vec3 n,v;varying float h;void main(){h=aH;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'uniform vec3 c;uniform float a;varying vec3 n,v;varying float h;void main(){vec3 N=normalize(n),V=normalize(v),L=normalize(vec3(-.45,.75,.55));float d=dot(N,L),f=1.-max(dot(N,V),0.),s=pow(max(dot(N,normalize(L+V)),0.),46.);vec3 k=c*(.80+.34*d)+c*c*.10+vec3(1.)*(.05*f*f+.30*s);gl_FragColor=vec4(k,a*mix(.18,1.,smoothstep(0.,.42,h)));\n#include <encodings_fragment>\n}'}));m.userData.u=u;m.renderOrder=40;m.frustumCulled=false;m.raycast=()=>{};AG.add(m);return m};
// tubo que se redibuja: n tramos de k lados; pon(f, w, h): f(i) → [x, y, dirección]; w(i): su radio; h(i): lo avanzado, de 0 (se desvanece) a 1; e(i): a qué distancia del origen está cada anillo, para la inclinación de la superficie
const tubF=(c,n,k,I0)=>{const nv=(n+1)*(k+1),P=new Float32Array(3*nv),M=new Float32Array(3*nv),H=new Float32Array(nv).fill(1),I=I0||[];if(!I0)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(M,3));g.setAttribute('aH',new THREE.BufferAttribute(H,1));g.setIndex(I);const m=mkB(c,g);
 return {m,n,k,pon(f,w,h,e){let o=0;for(let i=0;i<=n;i++){const [x,y,a]=f(i),r=w(i),s=Math.sin(a),q=Math.cos(a),p0=Math.max(0,i-1),p1=Math.min(n,i+1),z=e?(w(p1)-w(p0))/Math.max(1e-5,e(p1)-e(p0)):0,l=1/Math.hypot(1,z);for(let j=0;j<=k;j++,o++){const t=j/k*TAU,u=Math.cos(t),v=Math.sin(t);P[3*o]=x-s*r*u;P[3*o+1]=y+q*r*u;P[3*o+2]=r*v;M[3*o]=(-s*u-z*q)*l;M[3*o+1]=(q*u-z*s)*l;M[3*o+2]=v*l;if(h)H[o]=h(i)}}for(const n of['position','normal','aH'])g.attributes[n].needsUpdate=true}}};
// flecha curva de radio R (m) y grueso r, desde el ángulo a (de la vertical, en el sentido de las agujas) y de largo l (rad, con signo). PTA: el perfil de la punta, [radio, avance], en gruesos y en largos de punta
const PTA=[[2.2,-.075],[2.75,-.055],[2.82,-.01],[2.70,.05],[1.45,.52],[.42,.93],[.001,1]],curva=(c,R,r)=>{const N=30,T=tubF(c,N+PTA.length,16);return (a,l)=>{const s=Math.abs(l)*R;T.m.visible=s>.0025;if(!T.m.visible)return;const h=Math.min(.0145,s*.62),z=h/.0145,q=Math.sign(l),L=s-h,e=i=>i<=N?L*i/N:L+h*PTA[i-N-1][1],w=i=>i<=N?r*(.55+.45*z)*Math.min(1,.55+i/3):r*z*PTA[i-N-1][0];
 T.pon(i=>{const f=a+q*e(i)/R;return [R*Math.sin(f),R*Math.cos(f),q>0?-f:Math.PI-f]},w,i=>e(i)/s,e)}};
const F_M=curva('#27a567',.0845,.0017),F_W=curva('#7a5be0',.0640,.0017),F_B=curva('#f2a01e',.1010,.0017),NR=7,F_E=(()=>{const n=3,k=8,I=[];for(let d=0;d<2*NR;d++)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(d*(n+1)+i)*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}return tubF('#ffc531',2*NR*(n+1)-1,k,I)})();let FAS=0,FTL=0;
function augStep(){const f=D.f*DV,w=D.e===1?D.w:0,G=(GAM[D.V]-GAM[0])/2;F_M(f,-D.f*.052);F_W(f+(w>=0?.02:-.02),w*.0165);F_B(Math.PI,-G*2*w*.022);
 // remolinos: van tanto más deprisa cuanto mayores son la velocidad y la corriente del freno
 const v=w*D.V/8,now=performance.now(),dt=Math.min(.05,(now-FTL)/1000);FTL=now;if(!D.pa&&!window.__frz)FAS=(FAS+v*.020*dt*60/60*VEL[S.r]*2.4)%1;const o=Math.min(1,Math.abs(v)/6);F_E.m.visible=o>.02;F_E.m.userData.u.a.value=o;
 if(F_E.m.visible)F_E.pon(i=>{const d=Math.floor(i/4),L=d<NR?-1:1,t=TAU*((d%NR)/NR+L*FAS+(i%4)/3*.62/NR),x=L*.0118+.0088*Math.cos(t),y=-.0845+.0088*Math.sin(t)*1.05;return [x,y,Math.atan2(Math.cos(t)*1.05,-Math.sin(t))]},()=>.00075)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IC='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IG='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>';
$('header h1').innerHTML='Péndulo de Pohl<span class="lgt">: oscilaciones amortiguadas</span>';
partes([['Parte A: periodo propio','Parte A'],['Parte B: con freno','Parte B']],()=>S.p,setPart);
{const row=mcTabs([[0,'0 V'],[1,'4 V'],[2,'6 V'],[3,'8 V']],()=>S.v,setV,'Tensión del freno'),l=document.createElement('span');l.className='lab';l.textContent='Freno';row.prepend(l)}
mcSl(()=>({l:()=>'Desviación',n:'Desviación de la rueda, en divisiones',a:-FMX,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF,hl:'rue'}));
{const r=mcRow('pmx'),b=document.createElement('button');b.type='button';b.className='mmbtn';b.textContent='Parar en los máximos';b.onclick=setX;r.appendChild(b);MC.push(()=>{b.disabled=S.p!==1;const a=!!S.x&&S.p===1;b.classList.toggle('act',a);b.setAttribute('aria-pressed',a)})}
{const row=mcTabs([[0,'×¼'],[1,'×1'],[2,'×4']],()=>S.r,setR,'Velocidad de la imagen'),l=document.createElement('span');l.className='lab';l.textContent='Velocidad';row.prepend(l)}
mcActs([{go:true,h:()=>D.pa?IG+'<span>Continuar</span>':IS+'<span>Soltar</span>',on:()=>D.pa?seguir():soltar()},{h:()=>IC+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on:crono},{h:()=>'<span>A cero</span>',on:acero}]);
addEventListener('keydown',e=>{if(e.code!=='Space'||e.target.closest('input[type=text],input:not([type]),select,textarea,.gate')||WIN)return;e.preventDefault();if(e.target.blur)e.target.blur();if(!e.repeat)crono()});
/* ================= sonidos: el zumbido del freno; el puente, al enchufarlo, y el cronómetro van con lo que los mueve. La rueda, sobre rodamientos, no se oye ================= */
SNM.voz('freno',(c,s)=>{const g=c.createGain();g.gain.value=0;g.connect(s);for(const [f,a] of[[100,.55],[200,.30],[300,.12],[400,.10],[600,.04]])SNM.tono(c,g,f,a,'sine');return v=>{g.gain.setTargetAtTime(.027*v,c.currentTime,.05)}});SNM.vol=2.0;SNM.ini();
const API={AB,SB,LUZ,D,HP,W0,GAM,IFR,S:()=>S,setF,setV,setPart,soltar,seguir,crono,acero,setR,setX,wSync,SNM,applyState,ROT,LEV,MUE,DIC,BIE,FUE,REC,AMP,CRO,MAN,CAB,PB,PEN,EJ,CRE,cablea,FNDC:FND};
LNG.mas({'Péndulo de Pohl: oscilaciones amortiguadas':'Pohl’s pendulum: damped oscillations','Péndulo de Pohl':'Pohl’s pendulum',': oscilaciones amortiguadas':': damped oscillations','Parte A: periodo propio':'Part A: natural period','Parte B: con freno':'Part B: with the brake','Parte A':'Part A','Parte B':'Part B','Freno':'Brake','Tensión del freno':'Voltage of the brake','Desviación':'Deflection','Desviación de la rueda, en divisiones':'Deflection of the wheel, in divisions','Parar en los máximos':'Stop at the maxima','Velocidad de la imagen':'Speed of the image','Flecha':'Pointer','La punta de la flecha blanca, sobre la escala del aro':'The tip of the white pointer, on the scale of the ring','La flecha blanca sobre la escala y el cronómetro, de cerca':'The white pointer on the scale and the stopwatch, close up','Montaje en 3D: un péndulo de torsión con una rueda de cobre que oscila dentro de un aro negro con escala, unida a un muelle espiral; abajo, un freno magnético entre cuyos polos pasa el borde de la rueda; a la izquierda, la fuente de alimentación, el rectificador y el amperímetro que alimentan el freno, y delante, el cronómetro. El motor, a la derecha, no se usa':'3D setup: a torsion pendulum with a copper wheel that oscillates inside a black ring with a scale, attached to a spiral spring; below, a magnetic brake with the rim of the wheel passing between its poles; on the left, the power supply, the rectifier and the ammeter that feed the brake, and in front, the stopwatch. The motor, on the right, is not used'});LNG.ini();

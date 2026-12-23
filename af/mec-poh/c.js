/* ================= estado y física ================= */
// Los ángulos van en divisiones de la escala, positivos a la derecha. θ'' = −ω0²(θ − θd) − 2ξθ', con ξ = x0 + kb·V². θd es lo que marca la flecha negra, que mueve el motor: θd = z0 − td·cos(ph). En reposo, el disco del motor está girado hasta que θd = 0 (PH0)
const TAU=2*Math.PI,W0=TAU/HP.T0,VB=[0,4,6,8],FMX=16,TOP=18.75,PH0=Math.acos(HP.z0/HP.td),VEL=[.25,1,4];
const LAB={c:COD.c||''},SESV=1;
// p: parte; v: tensión del freno (0: el puente, fuera; 1, 2, 3: 4, 6 y 8 V); f: divisiones que se desvía la rueda; g, h: mandos aproximado y fino del motor (0 a 10); m: motor en marcha; r: velocidad de la imagen; x: parar en los extremos
const initState=()=>({p:0,v:0,f:12,g:2.6,h:5,m:0,r:1,x:0});let S=initState();
// e: 0, la rueda sujeta con la mano; 1, suelta; 2, la mano la lleva a D.to. f, w: ángulo y velocidad de la rueda; ph, om: ángulo y velocidad del disco del motor; kv: mando de tensión de la fuente; V: tensión del freno; ia, iw: aguja del amperímetro; ct, con: cronómetro y si corre; pa: imagen parada; pi, pq, pu: el puente del selector: posición, sacado (0 a 1) y dejado en la mesa (0 a 1)
const D={e:0,f:0,w:0,T:0,to:0,f0:0,Tr:1,ph:PH0,om:0,hm:0,kv:0,V:0,ia:0,iw:0,ct:0,con:false,pa:false,pi:1,pq:1,pu:1,q:[],qt:0,q0:0};
const thd=ph=>HP.z0-HP.td*Math.cos(ph),OMT=()=>S.m?(1.35+.465*S.g)*(1+.01*(S.h-5)):0,sig=()=>{mcSync();invalidate()};
const rueda=(f,k=.05)=>SNM.golpe([[230,k,.07]],{r:[800,.7,k,.05]}),pito=(n=1)=>{for(let i=0;i<n;i++)SNM.golpe([[4100,.030,.035],[8200,.008,.03]],{en:.09*i})},clavija=(d=0,k=1)=>SNM.golpe([[1500*k,.05,.03],[640*k,.05,.05]],{r:[2600,1,.10,.014],en:d});
// soltar la rueda desde donde la tiene la mano: arranca el cronómetro
function suelta(){D.e=1;D.w=0;rueda();if(S.p<2){D.ct=0;D.con=true}sig()}
function lleva(to,s){D.e=2;D.T=0;D.f0=D.f;D.w=0;D.to=to;D.sal=s;D.pa=false;D.Tr=.22+.035*Math.abs(D.f-to);sig()}
function soltar(){SNM.abre();if(D.hm)return;if(D.e===0&&!D.pa&&Math.abs(D.f-S.f)<.01){suelta();return}lleva(S.f,true)}
function seguir(){SNM.abre();D.pa=false;sig()}
function setF(v){v=cl(v,-FMX,FMX);S.f=v;D.e=0;D.w=0;D.f=v;D.pa=false;D.ct=0;D.con=false;sig()}
function crono(){SNM.abre();D.con=!D.con;pito();sig()}
function acero(){SNM.abre();D.ct=0;pito();sig()}
function motor(v=!S.m){SNM.abre();S.m=v?1:0;D.pa=false;SNM.golpe([[420,.03,.04]],{r:[1500,1,.05,.02]});sig()}
function setG(k,v){v=cl(v,0,10);if(S[k]===v)return;S[k]=v;sig()}
function setR(i){S.r=i;sig()}
function setX(){S.x=S.x?0:1;if(!S.x)D.pa=false;sig()}
/* ----- el puente del selector: se saca, se gira y se enchufa; para 0 V, se deja en la mesa ----- */
function setV(i){if(i===S.v)return;SNM.abre();S.v=i;plan();sig()}
function plan(){const q=[];if(!S.v){if(D.pu<1)q.push(['pq',1,.18],['pu',1,.46])}else if(D.pu>0)q.push(['pi',S.v,0],['pu',0,.46],['pq',0,.17]);else q.push(['pq',1,.16],['pi',S.v,.10+.09*Math.abs(S.v-D.pi)],['pq',0,.17]);D.q=q;D.qt=0;D.q0=q.length?D[q[0][0]]:0}
function puente(dt){let mv=false;while(D.q.length&&dt>=0){const [k,to,T]=D.q[0];if(D.qt===0&&T>0){if(k==='pq')to?clavija(0,1.1):clavija(T*.75,.9);if(k==='pu'&&to)SNM.golpe([[700,.05,.05]],{r:[1800,.8,.08,.03],en:T*.95})}const s=Math.min(dt,T-D.qt);D.qt+=s;dt-=s;const u=T>0?D.qt/T:1;D[k]=D.q0+(to-D.q0)*ease(u);mv=true;if(u>=1){D.q.shift();D.qt=0;D.q0=D.q.length?D[D.q[0][0]]:0}else break}
 const V=D.pu===0&&D.pq<.30?VB[Math.round(D.pi)]:0;if(V!==D.V){D.V=V;mv=true}return mv}
/* ----- una parte de la práctica ----- */
function setPart(i){if(i===S.p)return;SNM.abre();S.p=i;S.m=i===2?1:0;const v=i?1:0;if(S.v!==v){S.v=v;plan()}D.pa=false;D.ct=0;D.con=i===2;if(i<2){D.hm=1;D.h0=null}lleva(i<2?S.f:0,true);sig()}
// un paso de la rueda, con θd fija: solución exacta
function rot1(h,x0,G,w2){const wd=Math.sqrt(w2-G*G),c=Math.cos(wd*h),s=Math.sin(wd*h)/wd,g=Math.exp(-G*h),x=D.f-x0,v=D.w;D.f=x0+g*(x*c+(v+G*x)*s);D.w=g*(v*c-(G*v+w2*x)*s)}
function paso(dt){if(dt<=0)return true;let mv=puente(dt);
 // aguja del amperímetro: se pasa un poco y se asienta
 {const I=.075*D.V,n=Math.ceil(dt/.01),h=dt/n;for(let i=0;i<n;i++){D.iw+=h*(95*(I-D.ia)-11.5*D.iw);D.ia+=h*D.iw}if(Math.abs(I-D.ia)>2e-4||Math.abs(D.iw)>1e-3)mv=true;else{D.ia=I;D.iw=0}}
 {const k=S.m?18:0,d=k-D.kv;if(d){D.kv=Math.abs(d)<dt*45?k:D.kv+Math.sign(d)*dt*45;mv=true}}
 if(D.pa){SNM.pon('motor',0);SNM.pon('rueda',0);SNM.pon('freno',D.V/8);wSync();return mv}
 const ds=dt*VEL[S.r];
 if(D.con){D.ct+=ds;if(D.ct>=5999.99)D.ct=5999.99;mv=true}
 // al salir de la parte III, se gira a mano el disco del motor hasta que la flecha en reposo marca cero
 if(D.hm){if(Math.abs(D.om)<.02){if(D.h0===null){D.h0=D.ph;let d=(PH0-D.ph)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;D.hd=d;D.ht=0;D.om=0}D.ht+=dt;const u=Math.min(1,D.ht/(.15+.22*Math.abs(D.hd)));D.ph=D.h0+D.hd*ease(u);if(u>=1){D.ph=PH0;D.hm=0}}mv=true}
 if(D.e===2){D.T+=dt;const u=Math.min(1,D.T/D.Tr);D.f=D.f0+(D.to-D.f0)*ease(u);mv=true;if(u>=1&&(!D.sal||D.T>D.Tr+.16&&!D.hm)){D.f=D.to;D.e=0;D.T=0;if(D.sal)suelta();else sig()}}
 {const n=Math.max(1,Math.ceil(ds/.004)),h=ds/n,G=HP.x0+HP.kb*D.V*D.V,w2=W0*W0,ot=OMT(),ta=S.m?.45:.20;
  for(let i=0;i<n;i++){const e=Math.exp(-h/ta);if(D.om!==ot){D.om=ot+(D.om-ot)*e;if(Math.abs(D.om-ot)<1e-4)D.om=ot}const p1=D.ph+D.om*h;if(D.e===1){const f=D.f,w=D.w;rot1(h,(thd(D.ph)+thd(p1))/2,G,w2);
    // tope de alambre
    if(Math.abs(D.f)>TOP&&D.f*D.w>0){D.f=Math.sign(D.f)*TOP;SNM.golpe([[2600,.05,.10],[4300,.03,.07]],{r:[3000,1,.10,.02]});D.w*=-.35}
    if(w*D.w<0){const u=w/(w-D.w);if(S.x&&S.p===1&&Math.abs(D.f)>.045){D.f=f+w*u*h*.5;D.w=0;D.ph+=D.om*u*h;if(D.con)D.ct-=(n-i-u)*h;D.pa=true;break}vuelta(Math.abs(D.f))}}
   if(D.om>.3&&Math.floor(D.ph/Math.PI)!==Math.floor(p1/Math.PI))SNM.golpe([[2150,.010,.03],[3650,.006,.02]],{r:[2700,1.4,.014,.012]});D.ph=p1}if(D.ph>1e4)D.ph-=Math.floor(D.ph/TAU)*TAU;if(D.om)mv=true;
  if(D.e===1){const x=thd(D.ph);if(!D.om&&Math.abs(D.f-x)<.012&&Math.abs(D.w)<.05){D.f=x;D.w=0}else mv=true}}
 SNM.pon('motor',Math.round(D.om*VEL[S.r]*12)/72);SNM.pon('rueda',D.e?Math.round(Math.min(1,Math.abs(D.e===2?14:D.w*VEL[S.r])/45)*40)/40:0);SNM.pon('freno',D.V/8);if(D.pa)mcSync();wSync();return mv}
// al cambiar de sentido, el muelle da un crujido muy leve
const vuelta=a=>{if(a>4)SNM.golpe([[1650,.008,.05],[2850,.006,.04]],{r:[2200,1.6,.0012*a,.03]})};
/* ================= todo en su sitio ================= */
function wSync(){const f=D.f*DV,x=thd(D.ph),a=x*DV;ROT.rotation.z=-f;LEV.rotation.z=-a;MUE.set(f,a);DIC.rotation.z=D.ph;
 {const X=-BR*Math.sin(a),Y=-BR*Math.cos(a),P=MO.x+EX*Math.cos(D.ph),Q=MO.y+EX*Math.sin(D.ph);BIE.position.set(mm(X),mm(Y),BZ);BIE.rotation.z=Math.atan2(Q-Y,P-X)}
 MAN[0].set(S.h);MAN[1].set(S.g);FUE.set(D.kv,.65);FUE.puente(D.pi,D.pq,PQM,D.pu);AMP.set(D.ia);CHR.set(chrTxt(D.ct));if(AUGON)augStep()}
function applyState(){D.q=[];D.V=VB[S.v];D.pi=S.v||1;D.pq=D.pu=S.v?0:1;D.ia=.075*D.V;D.iw=0;D.kv=S.m?18:0;D.hm=0;D.ph=PH0;D.pa=false;D.ct=0;D.con=true;D.e=1;D.T=0;if(S.p<2){D.om=0;D.f=S.f;D.w=0}else{D.om=OMT();D.f=0;D.w=0}wSync();invalidate()}
function reinicio(){S=initState();applyState();mcSync()}
function sesLoad(s,x,f){if((x.c||'')!==LAB.c)return;const p=Math.round(f('p',0,2,0));S={p,v:Math.round(f('v',0,3,p?1:0)),f:f('f',-FMX,FMX,12),g:f('g',0,10,2.6),h:f('h',0,10,5),m:p===2?Math.round(f('m',0,1,1)):0,r:Math.round(f('r',0,2,1)),x:Math.round(f('x',0,1,0))}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[.08,.40],T:[.10,.50],P:[-.02,.50]};
function layout(){const p=(g,x,z,r=0)=>{g.position.set(x,0,z);g.rotation.y=r};if(TALL){p(PEN,-.030,0);p(FUE.g,.130,-.122);p(REC.g,.185,.152,-Math.PI/2);p(AMP.g,.070,.187);p(CRG,-.105,.165,-.12)}else{p(PEN,.055,0);p(FUE.g,-.225,-.100);p(REC.g,-.174,.085);p(AMP.g,-.293,.100);p(CRG,.215,.150,-.16)}cablea();wSync()}
const W3=(x,y,z=0)=>V3(PEN.position.x+mm(x),YA+mm(y),PEN.position.z+mm(z)),ZN=V3(0,0,1);
const KEYS={rue:{grab(h){const p=planePt(ZN,h.point),o=W3(0,0);if(!p||S.p>1||D.hm||Math.hypot(p.x-o.x,p.y-o.y)<.018)return null;const an=q=>Math.atan2(q.x-o.x,q.y-o.y);let a=an(p),f=D.f,on=false;
  return {move(){const q=planePt(ZN,h.point);if(!q)return;if(!on){if(!down||!down.moved)return;on=true;a=an(q);f=D.f;D.e=0;D.w=0;D.pa=false;D.ct=0;D.con=false}const b=an(q),d=Math.atan2(Math.sin(b-a),Math.cos(b-a));a=b;f=cl(f+d/DV,-FMX,FMX);D.f=f;D.w=0;S.f=Math.round(f*10)/10;sig()},end(){if(!on)return;if(Math.abs(D.f)>.4){D.f=S.f;suelta()}else{D.f=0;sig()}}}},dbl:()=>[W3(0,60),.42,.02,.16]},
 aro:{dbl:()=>{const f=D.f*DV;return [W3(105*Math.sin(f),105*Math.cos(f)),.26,0,.06]}},sop:{dbl:()=>[W3(0,-70,15),.36,.30,.20]},mot:{dbl(){const h=ray.intersectObjects(PB.casters,false)[0],x=h&&(h.point.x-PEN.position.x)*1000;return h&&x<135?[h.point.clone(),.40,.05,.35]:[W3(208,-85,10),.36,.12,.42]}},mue:{dbl:()=>[W3(0,10,10),.26,.22,.18]},
 fue:{tap(h){const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert()),x=(p.x*1000+105)-FU.c[0],y=(p.y*1000-13.5)-FU.c[1],r=Math.hypot(x,y);if(p.z<-.004||r<12||r>31)return;const i=Math.round((Math.atan2(x,y)/DEG+135)/45);if(i>0&&i<4)setV(i)},dbl:()=>[FUE.g.position.clone().add(V3(0,.115,0)),.50,.02,.18]},
 pue:{tap(){setV(S.v?0:1)},dbl:()=>[FUE.g.position.clone().add(V3(.054,.13,0)),.26,.02,.14]},rec:{dbl:()=>[REC.g.position.clone().add(V3(0,.04,0)),.30,.05,.80]},amp:{dbl:()=>[AMP.g.position.clone().add(V3(0,.05,-.02)),.30,.02,.95]},chr:{tap:crono,dbl:()=>[CRG.position.clone().add(V3(0,.01,0)),.24,0,1.0]}};
tag(PB,'mot');tag(AB,'aro');tag(SB,'sop');tag(RB,'rue');tag(LB,'sop');tag(MUE.B,'mue');tag(DCB,'mot');tag(BIB,'mot');tag(FUE.B,'fue');tag(FUE.kv.b,'fue');tag(FUE.ka.b,'fue');tag(FUE.PB,'pue');tag(REC.B,'rec');tag(AMP.B,'amp');tag(AMP.N,'amp');
const HLG={rue:[RB],frn:[FUE.PB],mg:[MAN[1].B],mh:[MAN[0].B]};
// mandos del motor: se giran con la rueda del ratón, arrastrando alrededor o tocando su escala
[['h',0],['g',1]].forEach(([s,i])=>{const K=MAN[i],k='m'+s,n=()=>V3(0,1,0),I=new THREE.Matrix4(),an=p=>{I.copy(K.g0.matrixWorld).invert();const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]},va=a=>cl((a+135)/27,0,10),di=new THREE.Mesh(new THREE.CircleGeometry(.0225,36),new THREE.MeshBasicMaterial({visible:false}));di.position.z=.0030;di.userData={k,pick:true,noFit:true,noFis:true};K.g0.add(di);tag(K.B,k);
 KEYS[k]={wheel(q,h,e){setG(s,Math.round((S[s]+q*.05*ruedaGan(e,q,1.22,16))*100)/100)},grab(h){const p=planePt(n(),h.point);if(!p)return null;let a=an(p)[0],u=-135+27*S[s];return {move(){const q=planePt(n(),h.point);if(!q)return;const b=an(q)[0],d=((b-a)%360+540)%360-180;a=b;u=cl(u+d,-135,135);setG(s,va(u))}}},tap(h){const [a,r]=an(h.point);if(r>.0125&&Math.abs(a)<147)setG(s,Math.round(va(cl(a,-135,135))*10)/10)},dbl:()=>[W3(204,-40,0),.30,.06,.75]}});
DESK.more=()=>[W3(275,-172,76),W3(294,-60,0),W3(-150,0),W3(0,150),W3(150,0)];

/* ================= la flecha blanca, de cerca, y el cronómetro ================= */
const fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('La punta de la flecha blanca, sobre la escala del aro','r1'),FND=lin('#8ea6c4');
const PIN=mkPin('pinL','','La flecha blanca sobre la escala y el cronómetro, de cerca',{cls:'lect fix',draw(br){const v=AG.visible;AG.visible=false;const f=D.f*DV,R=112.5;drawOrtho(rectIn(RZ1,br),W3(R*Math.sin(f),R*Math.cos(f),1.5),V3(0,0,-1),V3(0,1,0),.0520,{near:.0030,far:.0060,bg:FND});AG.visible=v}});
PIN.el.append(fig('Flecha <i>Φ</i> (div)',RZ1),fig('Cronómetro <i>t</i>',CHR.dom()));

/* ================= lo que no se ve (vista añadida: en el laboratorio no se ve) ================= */
// En el plano de la rueda. Azul, desde la flecha blanca: el momento del muelle, que tira de la rueda hacia donde está la flecha negra. Verde: la velocidad angular. Amarillo, en el freno: las corrientes de Foucault, dos remolinos de sentidos contrarios, y el momento con que frenan, a otra escala
const AG=new THREE.Group();AG.visible=false;AG.userData.noFit=true;EJ.add(AG);RF.hide.push(AG);AG.position.z=.0030;
const mkB=(c,g,op=1)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:lin(c),toneMapped:false,depthTest:false,transparent:true,opacity:op}));m.renderOrder=40;m.frustumCulled=false;m.raycast=()=>{};AG.add(m);return m};
// tubo que se redibuja: n anillos de k lados; pon(f, w): f(i) → [x, y, dirección]; w(i): su radio
const tubF=(c,n,k,I0)=>{const P=new Float32Array(3*(n+1)*(k+1)),I=I0||[];if(!I0)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(I);const m=mkB(c,g);return {m,n,k,pon(f,w){let e=0;for(let i=0;i<=n;i++){const [x,y,a]=f(i),r=w(i),s=Math.sin(a),q=Math.cos(a);for(let j=0;j<=k;j++){const t=j/k*TAU,u=r*Math.cos(t);P[e++]=x-s*u;P[e++]=y+q*u;P[e++]=r*Math.sin(t)}}g.attributes.position.needsUpdate=true}}};
// flecha curva de radio R (m) y grueso r, desde el ángulo a (de la vertical, en el sentido de las agujas) y de largo l (rad, con signo)
const curva=(c,R,r)=>{const T=tubF(c,34,8);return (a,l)=>{const s=Math.abs(l)*R;T.m.visible=s>.0025;if(!T.m.visible)return;const h=Math.min(.0125,s*.62),n=T.n,q=Math.sign(l);T.pon(i=>{const u=i<=n-4?(s-h)*i/(n-4):s-h+h*(i-n+3)/3-(i===n-3?h/3:0),f=a+q*u/R;return [R*Math.sin(f),R*Math.cos(f),q>0?-f:Math.PI-f]},i=>i<=n-4?r:Math.max(1e-5,r*2.9*(n-i)/3))}};
const F_M=curva('#1f6fd0',.0845,.0017),F_W=curva('#1f9d55',.0640,.0017),F_B=curva('#ffb81c',.1010,.0017),NR=7,F_E=(()=>{const n=3,k=5,I=[];for(let d=0;d<2*NR;d++)for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=(d*(n+1)+i)*(k+1)+j,b=a+k+1;I.push(a,a+1,b,b,a+1,b+1)}return tubF('#ffc531',2*NR*(n+1)-1,k,I)})();let FAS=0,FTL=0;
function augStep(){const f=D.f*DV,w=D.e===1?D.w:0,G=HP.x0+HP.kb*D.V*D.V-HP.x0;F_M(f,-(D.f-thd(D.ph))*.052);F_W(f+(w>=0?.02:-.02),w*.0165);F_B(Math.PI,-G*2*w*.022);
 // remolinos: van tanto más deprisa cuanto mayores son la velocidad y la corriente del freno
 const v=w*D.V/8,now=performance.now(),dt=Math.min(.05,(now-FTL)/1000);FTL=now;if(!D.pa&&!window.__frz)FAS=(FAS+v*.020*dt*60/60*VEL[S.r]*2.4)%1;const o=Math.min(1,Math.abs(v)/6);F_E.m.visible=o>.02;F_E.m.material.opacity=o;
 if(F_E.m.visible)F_E.pon(i=>{const d=Math.floor(i/4),L=d<NR?-1:1,t=TAU*((d%NR)/NR+L*FAS+(i%4)/3*.62/NR),x=L*.0118+.0088*Math.cos(t),y=-.0845+.0088*Math.sin(t)*1.05;return [x,y,Math.atan2(Math.cos(t)*1.05,-Math.sin(t))]},()=>.00075)}
function augSync(on){AG.visible=on;if(on)augStep()}

/* ================= panel ================= */
const IS='<svg width="15" height="14" viewBox="0 0 15 14" aria-hidden="true"><path d="M2.200 9.800 A5.600 5.600 0 0 1 11.600 4.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M12.600 1.700 V5.700 H8.600" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',IC='<svg width="14" height="15" viewBox="0 0 14 15" aria-hidden="true"><circle cx="7" cy="8.600" r="5.200" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M7 8.800 V5.700 M5.400 1.300 H8.600" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>',IG='<svg width="11" height="12" viewBox="0 0 11 12" aria-hidden="true"><path d="M2 1.500 L9.500 6 L2 10.500 Z" fill="currentColor"/></svg>',IM='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 3.200 A5.300 5.300 0 1 0 10 3.200 M7 1.300 V6.300" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>';
partes([['I','libres'],['II','amortiguadas'],['III','forzadas']],()=>S.p,setPart);
{const row=mcTabs([[0,'0 V'],[1,'4 V'],[2,'6 V'],[3,'8 V']],()=>S.v,setV,'Tensión del freno'),l=document.createElement('span');l.className='lab';l.textContent='Freno';row.prepend(l)}
const dv=v=>(v<0?'−':'')+Math.abs(v).toFixed(1).replace('.',',');
mcSl(()=>S.p<2?{l:()=>'Desviación',n:'Desviación de la rueda',a:-FMX,b:FMX,s:.1,f:.1,g:()=>S.f,w:setF,hl:'rue'}:{l:()=>'Motor',n:'Mando aproximado del motor',a:0,b:10,s:.05,f:.05,g:()=>S.g,w:v=>setG('g',v),hl:'mg'});
{const l=mcSl(()=>S.p<2?null:{l:()=>'Motor fino',n:'Mando fino del motor',a:0,b:10,s:.1,f:.1,g:()=>S.h,w:v=>setG('h',v),hl:'mh'}),b=document.createElement('button');b.type='button';b.className='mmbtn ext';b.textContent='Parar en los extremos';b.onclick=setX;l.parentNode.classList.add('dob');l.parentNode.appendChild(b);MC.push(()=>{b.style.display=S.p<2?'':'none';b.disabled=S.p!==1;const a=!!S.x&&S.p===1;b.classList.toggle('act',a);b.setAttribute('aria-pressed',a)})}
{const row=mcTabs([[0,'×¼'],[1,'×1'],[2,'×4']],()=>S.r,setR,'Velocidad de la imagen'),l=document.createElement('span');l.className='lab';l.textContent='Velocidad';row.prepend(l)}
mcActs([{go:true,h:()=>D.pa?IG+'<span>Continuar</span>':S.p<2?IS+'<span>Soltar</span>':IM+(S.m?'<span>Apagar</span>':'<span>Encender</span>'),on:()=>D.pa?seguir():S.p<2?soltar():motor()},{h:()=>IC+(D.con?'<span>Paro</span>':'<span>Marcha</span>'),on:crono},{h:()=>'<span>A cero</span>',on:acero}]);
/* ================= sonidos: la rueda y su muelle, el motor con su reductora y el zumbido del freno ================= */
SNM.voz('rueda',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',520,.9,.5],['bandpass',2100,1.3,.12],['lowpass',170,.5,.5]]);return v=>{const t=c.currentTime;N.g.gain.setTargetAtTime(.085*Math.pow(v,1.4),t,.05);N.L[0].b.frequency.setTargetAtTime(380+240*v,t,.06)}});
SNM.voz('motor',(c,s)=>{const N=SNM.ruido(c,s,[['bandpass',900,1.1,.20],['bandpass',2900,1.6,.07]]),H=[[1,.055,'triangle'],[2.01,.030,'triangle'],[6.3,.013,'sawtooth'],[13.1,.005,'sawtooth']].map(([k,a,t])=>[k,SNM.tono(c,N.g,50,a,t)]),l=c.createOscillator(),lg=c.createGain();l.type='triangle';l.frequency.value=1;lg.gain.value=0;l.connect(lg);lg.connect(N.g.gain);l.start();
 return v=>{const t=c.currentTime,g=v>0?.10+.20*v:0;N.g.gain.setTargetAtTime(g,t,.06);lg.gain.setTargetAtTime(g*.22,t,.06);l.frequency.setTargetAtTime(.3+7*v,t,.08);for(const [k,h] of H)h.o.frequency.setTargetAtTime((34+118*v)*k,t,.08);N.L[0].b.frequency.setTargetAtTime(500+900*v,t,.08)}});
SNM.voz('freno',(c,s)=>{const g=c.createGain();g.gain.value=0;g.connect(s);for(const [f,a] of[[100,.55],[200,.30],[300,.12],[400,.10],[600,.04]])SNM.tono(c,g,f,a,'sine');return v=>{g.gain.setTargetAtTime(.027*v,c.currentTime,.05)}});SNM.ini();
const API={AB,SB,LUZ,MOT,D,HP,S:()=>S,setF,setV,setG,setPart,soltar,seguir,crono,acero,motor,setR,setX,wSync,SNM,applyState,ROT,LEV,MUE,DIC,BIE,FUE,REC,AMP,CRO,MAN,CAB,PB,PEN,EJ,CRE,cablea,FNDC:FND};
LNG.mas({'Oscilaciones forzadas':'Forced oscillations','fuerzas':'forces','Parte':'Part',': libres':': free',': amortiguadas':': damped',': forzadas':': forced','Freno':'Brake','Velocidad':'Speed','Desviación':'Deflection','Motor':'Motor','Motor fino':'Fine motor','Parar en los extremos':'Stop at the turning points','Soltar':'Release','Continuar':'Continue','Marcha':'Start','Paro':'Stop','A cero':'Reset','Encender':'Switch on','Apagar':'Switch off','Flecha':'Pointer','Cronómetro':'Stopwatch'});LNG.ini();

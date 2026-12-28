/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: dónde da el haz en la pantalla (nunca en una raya exacta del papel), una pequeña desviación del haz respecto de la cinta, que mueve ese punto al alejar la pantalla, el diámetro real de la abertura, dentro de la tolerancia de su placa, y el moteado de la luz del láser
function newLab(){return {cx:(rnd()-.5)*13,cy:2.2+(rnd()-.5)*4,al:(rnd()-.5)*.005,be:(rnd()-.5)*.003,dia:HOLE*(1+(rnd()-.5)*.03),sd:rnd()*40}}
let LAB=newLab();const SESV=1;
// p: parte (0, doble rendija; 1, abertura; 2, redes); a: distancia de la placa a la pantalla (mm); i: par de rendijas que está en el haz; g: red; on: láser encendido; lz: luz del laboratorio encendida
const initState=()=>({p:0,a:1000,i:1,g:0,on:1,lz:1});let S=initState();
const kPl=()=>S.p===2?2+S.g:S.p; // placa que está puesta
/* ================= física ================= */
const D={I:1,ti:9,lz:1,v:0,y:0,ty:0},centre=()=>[LAB.cx+LAB.al*S.a,LAB.cy+LAB.be*S.a],sncJ=x=>Math.abs(x)<1e-6?1:Math.sin(x)/x; // punto de la pantalla donde da el haz sin desviar, en milímetros desde el centro del papel
// máximos que se ven: orden, posición respecto del central (mm) y luz relativa a la de él
function orders(){const o=[],a=S.a;if(S.p===1)return o;const P=PARES[S.i],G=REDES[S.g],per=S.p===0?P.g:1/G.n;for(let n=-12;n<=12;n++){const s=n*LAMB/per;o.push({n,x:a*s/Math.sqrt(1-s*s),w:S.p===0?sncJ(Math.PI*P.b*s/LAMB)**2:sncJ(Math.PI*G.k*n)**2})}return o}
function luzPap(){const a=S.a,c=centre(),t=GOL.y(17,2.3,.55);uP.uA.value=a;uP.uMd.value=S.p;uP.uC.value.set(c[0]+t*.6,c[1]+t);uP.uWs.value=haz(ZEL+a);uP.uSd.value=LAB.sd;let E;
 if(S.p===0){const p=PARES[S.i];uP.uB.value=p.b;uP.uG.value=p.g;E=2.2*(p.b/.1)**2*Math.exp(-2*(p.g/2)**2/(WE*WE))} // cuanto más separadas las rendijas, menos luz les llega del haz
 else if(S.p===1){uP.uR.value=LAB.dia/2;E=2.6}else{const g=REDES[S.g];uP.uDr.value=1/g.n;uP.uK.value=g.k;E=3}
 uP.uE.value=E*D.I;uP.uV.value=S.p===1?4.2+.6*(1-D.lz):3.0+3.4*(1-D.lz);uP.uH.value.set(1+1.5*D.lz,11+29*D.lz);for(const k in MCH)MCH[k].u.uL.value=D.I;MCH.p.visible=S.p!==1;MCH.a.visible=MCH.l.visible=S.p===1}
// la luz del laboratorio: al apagarla quedan solo las rendijas de las persianas
const VID=[],LZ0=.15;SC.traverse(o=>{if(o.isMesh&&o.material&&o.material.uniforms&&o.material.uniforms.uVa&&!VID.includes(o.material)){const m=o.material;m._w=m.uniforms.uVa.value.w;m._t=m.uniforms.uVt.value.clone();VID.push(m)}});const uFo={value:1};
function luzSala(){const q=D.lz,e=LZ0+(1-LZ0)*q*q*(3-2*q);uL.uRoom.value=e;uFo.value=.13+.87*q;for(const m of VID){m.uniforms.uVa.value.w=m._w*e;m.uniforms.uVt.value.copy(m._t).multiplyScalar(e)}
 const m=FON.material;if(m.uniforms&&m.uniforms.tFc)m.uniforms.uFo=uFo}
drawView=(f=>function(...a){const u=FON.material.uniforms;if(u&&u.tFc&&u.uFo!==uFo)luzSala();return f(...a)})(drawView);
// en cada fotograma: lo que se está moviendo
function paso(dt){let mv=false;if(dt>0){if(Math.abs(D.lz-S.lz)>.002){D.lz+=(S.lz-D.lz)*(1-Math.exp(-dt/.11));if(Math.abs(D.lz-S.lz)<=.002)D.lz=S.lz;luzSala();mv=true}
  // el tubo del láser tarda un poco en encenderse y al principio parpadea
  if(S.on&&D.ti<2){D.ti+=dt;D.I=D.ti<.75?0:D.ti<1.05?(Math.sin(D.ti*71)>.1?1:.12):1;mv=true}else if(!S.on&&D.I){D.I=0;mv=true}}
 {const a=S.on?Math.PI/2:0,d=a-LLA.rotation.x;if(Math.abs(d)>1e-3){LLA.rotation.x=dt>0?a-d*Math.exp(-dt*16):LLA.rotation.x;mv=true}}
 {const k=kPl(),z=k===0?-mm(PZ[S.i]):0,g=PLH[0].g,d=z-g.position.z;if(Math.abs(d)>1e-6){g.position.z=dt>0?(Math.abs(d)<2e-5?z:z-d*Math.exp(-dt*13)):g.position.z;mv=true}}
 if(GOL.paso(dt)){mv=true;PAN.g.rotation.z=GOL.y(7.4,2.2,.0045);POR.rotation.z=GOL.y(12.5,3,.0030);PLE.rotation.z=GOL.y(12.1,3,.0030);LAS.rotation.z=GOL.y(10.3,3.2,.0016)}
 if(mv)wSync();return mv}
/* ================= todo en su sitio ================= */
function monta(k){for(let i=0;i<4;i++){PLH[i].g.visible=i===k;PLT_[i].g.visible=i!==k;if(SPL[i])SPL[i].visible=i!==k}LEH.g.visible=k===1;LET.g.visible=k!==1}
function layout(){monta(kPl());PAN.g.position.x=XE+mm(S.a);SC.updateMatrixWorld(true);wSync()}
function wSync(){PIL[0].g.visible=!S.on;PIL[1].g.visible=!!S.on;PAN.g.position.x=XE+mm(S.a);PAN.luz((S.a-AMN)/(AMX-AMN));luzPap();if(AUGON)haces()}
/* ================= lo que se oye ================= */
// la base de hierro se desliza por la mesa al arrastrarla; las placas de vidrio, la de aluminio y la montura de la lente suenan cada una a lo suyo al ponerlas y al dejarlas
const PSO={w:(g,x=0,y=0,z=0)=>V3(x,y,z).applyMatrix4(g.matrixWorld),las:()=>PSO.w(LAS),por:()=>PSO.w(POR),len:()=>PSO.w(PLE),pan:()=>PSO.w(PAN.g,0,.05,0),mes:k=>V3(MES[k][0],0,MES[k][1])};
SON.capa('arr',{f:[['lowpass',900]],g:.045,p:()=>PSO.pan()});
SON.cada(dt=>{D.v*=Math.exp(-dt/.07);SON.pon('arr',Math.min(1,Math.pow(D.v/60,.8)),.75+.5*Math.min(1,D.v/90),.035)});
const sPla=(k,p,t,mesa)=>{SON.roce({v:.018,a:.02,s:.03,d:.06,p,t});SON[k===1?'metal':'cristal'](p,mesa?.30:.20,k===1?1.35:1.25,t+.07);if(mesa)SON.madera(p,.28,1.5,t+.07)},
 sMor=t=>SON.toca('sel',.34,PSO.por(),{k:.85,t}),sLen=(p,t)=>{SON.roce({f:1000,v:.02,a:.01,s:.03,d:.05,p,t});SON.toca('sel',.42,p,{i:0,k:.8,t:t+.05})};
function sCambio(a,b){sMor(0);sPla(a,PSO.por(),.05,0);sPla(a,PSO.mes(a),.20,1);sPla(b,PSO.por(),.36,0);sMor(.47);if((a===1)!==(b===1))sLen(b===1?PSO.len():V3(LEM[0],0,LEM[1]),.60)}
/* ================= mandos ================= */
const sig=()=>{wSync();mcSync();invalidate()};
function setA(a){a=cl(a,AMN,AMX);if(a===S.a)return;D.v+=Math.min(60,Math.abs(a-S.a)*1.6);S.a=a;sig()}
// pone la placa k en el portadiafragmas y deja en la mesa la que había; la lente solo hace falta con la abertura
function setK(k){const a=kPl();if(k===a)return;if(k>1){S.p=2;S.g=k-2}else S.p=k;sCambio(a,k);if(k===0)PLH[0].g.position.z=-mm(PZ[S.i]);LUCES.a();sig()}
const setP=p=>{if(p!==S.p)setK(p===2?2+S.g:p)};
function setPar(i){if(i===S.i)return;S.i=i;SON.roce({v:.018,a:.02,s:.09,d:.08,p:PSO.por()});sig()}
function setOn(v){v=v?1:0;if(v===S.on)return;S.on=v;D.ti=0;SON.interruptor(PSO.las(),.55);sig()}
function setLz(v){v=v?1:0;if(v===S.lz)return;S.lz=v;SON.interruptor(null,.9);sig()}
function applyState(){D.I=S.on?1:0;D.ti=9;D.lz=S.lz;LLA.rotation.x=S.on?Math.PI/2:0;PLH[0].g.position.z=-mm(PZ[S.i]);luzSala();monta(kPl());wSync();invalidate()}
function reinicio(){const k=kPl();S=initState();if(k!==kPl())LUCES.a();applyState();mcSync()}
function sesLoad(s,x){const n=(k,a,b)=>+x[k]>=a&&+x[k]<=b;if(!(n('cx',-7,7)&&n('cy',0,4.4)&&n('al',-.003,.003)&&n('be',-.002,.002)&&n('dia',HOLE*.98,HOLE*1.02)&&n('sd',0,40)))return;const e=(v,b,d)=>{v=Math.round(+v);return isFinite(v)?cl(v,0,b):d};
 LAB={};for(const k of['cx','cy','al','be','dia','sd'])LAB[k]=+x[k];S={p:e(s.p,2,0),a:isFinite(+s.a)?cl(+s.a,AMN,AMX):1000,i:e(s.i,3,1),g:e(s.g,1,0),on:s.on?1:0,lz:s.lz?1:0}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-1.18,.42],T:[-1.30,.50],P:[-.92,.30]};
const UPY=V3(0,1,0),cPla=()=>[V3(XE,YAX-.002,0),.23,-1.30,.16];
const KEYS={ban:{dbl:()=>[V3(XB,.16,0),.86,-.55,.34]},las:{dbl:()=>[V3(XLA+.004,YAX-.022,.02),.46,-.10,.16]},llv:{tap(){setOn(!S.on)},dbl:false},len:{dbl:()=>[V3(XLE,YAX,0),.34,1.05,.22]},por:{dbl:cPla},lem:{dbl:()=>[V3(LEM[0],.012,LEM[1]),.20,-1.0,.60]},cin:{dbl:()=>[V3(XE+.10,.01,TAP.z),.30,-.05,.80]},
 // la pantalla se acerca o se aleja arrastrándola a lo largo de la cinta; con un toque se ve de frente
 scr:{grab(h){const c=h.point.clone(),p=planePt(UPY,c);if(!p)return null;const o=S.a-(p.x-XE)*1000;return {move(){const q=planePt(UPY,c);if(q)setA(Math.round((o+(q.x-XE)*1000)*2)/2)}}},tap(){unToque(()=>MED.show())},dbl:()=>[V3(XE+mm(S.a)-.004,YAX-.004,0),.27,-1.30,.13]}};
for(let k=0;k<4;k++){KEYS['m'+k]={tap(){unToque(()=>setK(k))},dbl:()=>[V3(MES[k][0],.002,MES[k][1]),.19,-.55,.80]};tag(PLT_[k].B,'m'+k);tag(PLH[k].B,'por');
 // tumbadas en la mesa se ven muy finas: una zona algo más ancha recoge los toques
 const m=new THREE.Mesh(new THREE.BoxGeometry(.012,.064,.064).translate(-.005,0,0),new THREE.MeshBasicMaterial({visible:false}));m.userData={pick:true,k:'m'+k,noFit:true};PLT_[k].g.add(m)}
tag(BAB,'ban');tag(LSB,'las');for(const b of PIL)tag(b,'las');tag(LLB,'llv');tag(LEB,'len');tag(LEH.B,'len');tag(LET.B,'lem');tag(POB,'por');tag(TPB,'cin');tag(PAN.B,'scr');
{const m=new THREE.Mesh(new THREE.BoxGeometry(.034,.030,.030),new THREE.MeshBasicMaterial({visible:false}));m.position.x=-.020;m.userData={pick:true,k:'llv',noFit:true};LLA.add(m)}
const HLG={scr:[PAN.B]};
// el encuadre de partida cuenta con la pantalla en sus dos extremos, para que nada se salga al moverla; en el móvil de pie, solo con su sitio de partida
{const h=mm(SCW/2),F=[];for(const a of[AMN,AMX])for(const y of[-h,h])for(const z of[-h,h])F.push(V3(XE+mm(a),YAX+y,z));F.push(V3(XE+mm(AMX)+.04,0,.03));DESK.more=()=>TALL?[]:F;TPB.g.traverse(o=>{o.userData.noFit=true})}

/* ================= de cerca: la figura en el papel milimetrado y la cinta donde la corta la pantalla ================= */
const FXP=V3(1,0,0),DWN=V3(0,-1,0),ATR=V3(0,0,-1),FPA=new THREE.Color('#cfcfca'),fig=(t,el,c)=>{const g=document.createElement('figure');g.className=c||'';g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const vPap=(q,x,y,sx)=>drawOrtho(q,V3(XE+mm(S.a),YAX+mm(y),mm(x)),FXP,UPY,mm(sx),{near:.02,far:.004,bg:WIN?PAG:FPA});
// la cinta, desde arriba: caben la hoja y un poco de mesa. Con la luz apagada se alumbra algo, para poder leerla. e: el elemento, si se puede ampliar
const vCin=(q,e={})=>{const u=uL.uRoom.value,z=e._z||1,h=22,w=h*q.w/Math.max(1,q.h);uL.uRoom.value=Math.max(u,.62);drawOrtho(q,V3(XE+mm(S.a+(e._px||0)*w),.001,TAP.z+mm((e._py||0)*h)),DWN,ATR,mm(w/z),{near:.48,far:.02});uL.uRoom.value=u};
const sinHaz=f=>{const v=AGG&&AGG.visible;if(v)AGG.visible=false;f();if(v)AGG.visible=true};let AGG=null;
// ---- la placa que está en el haz, ampliada (el profesor, 28 dic 2026, 14:07: «una ventanita con un zoom de la doble rendija en cuestión que estamos tratando, ahí a la izquierda, encima de donde tienes la ventanita del panel») ----
// El trozo de placa al que llega el haz, visto al trasluz como en un microscopio: brilla lo que deja pasar la luz, y más donde el haz es más intenso. Siempre con el mismo aumento, para poder comparar unas placas con otras. Se dibuja en un lienzo suyo y solo cuando algo cambia
const RZ0=rz('La placa que está en el haz, ampliada','r0'),RNC=document.createElement('canvas'),FR0=(()=>{const g=document.createElement('figure'),c=document.createElement('figcaption');for(const t of['Doble rendija, ampliada','Abertura, ampliada','Red de difracción, ampliada']){const q=document.createElement('span');q.textContent=t;if(c.firstChild)q.style.display='none';c.append(q)}g.className='fren';RNC.style.cssText='display:block!important;width:100%!important;height:100%!important;margin:0!important;border-radius:0!important;box-shadow:none!important';RZ0.append(RNC);g.append(RZ0,c);return g})(),
 CMP=2.2; // lo que se ve a lo ancho (mm)
let RNK='',RNG=null;
// grano de la película y del aluminio: siempre el mismo
const renGr=()=>RNG||(RNG=(()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160);let h=7;for(let i=0;i<d.data.length;i+=4){h=(h*16807)%2147483647;const v=h/2147483647;d.data[i]=d.data[i+1]=d.data[i+2]=v>.5?255:0;d.data[i+3]=Math.abs(v-.5)*2*26}x.putImageData(d,0,0);return c})());
function vRen(){const e=RZ0;if(e._off||!e.offsetParent)return;const W=e.clientWidth,H=e.clientHeight,Z=e._rz||{z:1,x:0,y:0},r=Math.min(3,devicePixelRatio||1),I=D.I,zp=PLH[0].g.position.z*1000,K=[W,H,r,S.p,S.i,S.g,I.toFixed(2),D.lz.toFixed(2),zp.toFixed(3),Z.z,Z.x,Z.y,LNG.en(),LAB.dia].join();if(W<20||K===RNK)return;RNK=K;
 for(const [i,q] of[...FR0.lastChild.children].entries()){const v=i===S.p?'':'none';if(q.style.display!==v)q.style.display=v}
 const c=RNC,x=c.getContext('2d'),k=W/CMP*Z.z,x0=W/2-Z.x*W*Z.z,y0=H/2-Z.y*H*Z.z,w=S.p===1?WL:WE,X=u=>x0+u*k,br=u=>Math.pow(Math.exp(-2*u*u/(w*w)),.42);if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}x.setTransform(c.width/W,0,0,c.height/H,0,0);x.shadowBlur=0;
 // la placa: película negra o chapa de aluminio, a contraluz, con su grano, que se mueve con ella
 const al=S.p===1,ds=S.p===0?zp:0;x.fillStyle=al?'#2c2f33':'#0c0d0f';x.fillRect(0,0,W,H);
 if(al){const g=x.createRadialGradient(x0,y0,.2*k,x0,y0,.95*k);g.addColorStop(0,'#17191c');g.addColorStop(.9,'#22252a');g.addColorStop(1,'#1b1d20');x.fillStyle=g;x.beginPath();x.arc(x0,y0,.95*k,0,7);x.fill()}
 {const m=k/75;x.save();x.globalAlpha=al?.55:.34;x.translate(X(ds)%(160*m)-160*m,y0%(160*m)-160*m);x.scale(m,m);for(let i=0;i*160*m<W+320*m;i++)for(let j=0;j*160*m<H+320*m;j++)x.drawImage(renGr(),i*160,j*160);x.restore()}
 // el resplandor del haz en la placa
 if(I>.02){const g=x.createRadialGradient(x0,y0,0,x0,y0,1.9*w*k);for(let i=0;i<=8;i++)g.addColorStop(i/8,'rgba(196,24,18,'+((al?.11:.20)*I*br(1.9*w*i/8)).toFixed(3)+')');x.fillStyle=g;x.fillRect(0,0,W,H)}
 // lo que deja pasar la luz: [desde, hasta], en milímetros desde el centro del haz
 const L=[];if(S.p===0)PARES.forEach((q,j)=>{for(const s of[-1,1]){const u=PZ[j]+zp+s*q.g/2;if(Math.abs(u)<CMP)L.push([u-q.b/2,u+q.b/2])}});else if(S.p===2){const G=REDES[S.g],T=1/G.n;for(let n=-Math.ceil(CMP/T);n<=CMP/T;n++)L.push([n*T-T*G.k/2,n*T+T*G.k/2])}
 const dia=Math.round(70+85*D.lz),luz=x.createRadialGradient(x0,y0,0,x0,y0,2.4*w*k);for(let i=0;i<=12;i++){const b=br(2.4*w*i/12)*I,m=(p,q)=>Math.round(p*.55*(1-I)+(q*b+p*.16*(1-b)*I));luz.addColorStop(i/12,'rgb('+m(dia,255)+','+m(dia+6,92)+','+m(dia+8,70)+')')}
 const claro=(u,f)=>{x.save();x.fillStyle=luz;if(I>.3){x.shadowColor='rgba(255,46,30,'+(.55*I*br(u)).toFixed(3)+')';x.shadowBlur=6*r}f();x.restore()};
 for(const [a,b] of L)claro((a+b)/2,()=>x.fillRect(X(a),0,(b-a)*k,H));if(al)claro(0,()=>{x.beginPath();x.arc(x0,y0,LAB.dia/2*k,0,7);x.fill()});
 // las medidas, con la letra que llevan en la ficha; con el recuadro pequeño del móvil, solo las letras
 const gr=W>=205,ee=W>500?1.5:1,fz=gr?W>500?21:W>300?14:W>250?13:12:14,n=v=>LNG.en()?String(v):String(v).replace('.',','),
  // letra en cursiva y, si cabe, su valor, sobre una etiqueta del color de la placa. cx: su centro; o su borde izquierdo (a = 1) o derecho (a = -1)
  et=(t,v,cx,cy,a)=>{const f1='italic '+(fz+2)+'px KaTeX_Math,Georgia,serif',f2='600 '+(fz-1)+'px Inter,system-ui,sans-serif',q=gr&&v?' = '+v:'';const d0=/^\d/.test(t)?t[0]:'',t1=d0?t.slice(1):t,f0=(fz+1)+'px KaTeX_Main,Georgia,serif';let wd=0;if(d0){x.font=f0;wd=x.measureText(d0).width}x.font=f1;const w1=wd+x.measureText(t1).width;x.font=f2;const w2=q?x.measureText(q).width:0,l=w1+w2,X0=a===1?cx:a===-1?cx-l-8:cx-l/2-4,h=fz+5;x.fillStyle=al?'rgba(24,26,29,.88)':'rgba(12,13,15,.86)';x.beginPath();x.rect(X0,cy-h/2,l+8,h);x.fill();x.fillStyle='#fff';x.textAlign='left';x.textBaseline='alphabetic';if(d0){x.font=f0;x.fillText(d0,X0+4,cy+fz*.34)}x.font=f1;x.fillText(t1,X0+4+wd,cy+fz*.34);if(q){x.font=f2;x.fillText(q,X0+4+w1,cy+fz*.34)}},
  an=(t,v)=>{x.font='italic '+(fz+2)+'px KaTeX_Math,Georgia,serif';let l=x.measureText(t).width+8;if(gr&&v){x.font='600 '+(fz-1)+'px Inter,system-ui,sans-serif';l+=x.measureText(' = '+v).width}return l},
  pu=(X_,y,d)=>{x.beginPath();x.moveTo(X_,y);x.lineTo(X_-d*6*ee,y-3.4*ee);x.lineTo(X_-d*6*ee,y+3.4*ee);x.closePath();x.fill()},li=(a,b,y)=>{x.beginPath();x.moveTo(a,y);x.lineTo(b,y);x.stroke()},
  // cota de a hasta b (puntos): por dentro si cabe; si no, dos flechas desde fuera
  co=(a,b,y,t)=>{x.strokeStyle=x.fillStyle='#fff';x.lineWidth=1.3*ee;if(b-a>=15){li(a+4,b-4,y);pu(a,y,-1);pu(b,y,1)}else{li(a-t,a-4,y);li(b+4,b+t,y);pu(a,y,1);pu(b,y,-1)}},ra=(u,y,h)=>{x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=1;x.beginPath();x.moveTo(u,y-h);x.lineTo(u,y+h);x.stroke()};
 // cada letra, a un lado de su flecha; si no cabe, entre las dos rendijas, en mitad de la cota
 if(S.p===0){if(Math.abs(PZ[S.i]+zp)<.02){const q=PARES[S.i],a=X(-q.g/2),b=X(q.g/2),b1=X(q.g/2-q.b/2),b2=X(q.g/2+q.b/2),h=H*Z.z*.23,yg=y0-h,yb=y0+h,vg=n(q.g)+' mm',vb=n(q.b)+' mm',lg=an('g',vg),lb=an('b',vb),xg=Math.min(X(-q.g/2-q.b/2),b-a<15?a-12:1e9)-7;
   ra(a,yg,5);ra(b,yg,5);co(a,b,yg,12);if(xg-lg>2)et('g',vg,xg,yg,-1);else et('g',vg,(a+b)/2,yg,0);
   const f=b2-b1>=15?7:18;co(b1,b2,yb,Math.min(13,Math.max(8,(q.g-q.b)*k-3)));if(b2+f+lb<W-2)et('b',vb,b2+f,yb,1);else et('b',vb,b1-f,yb,-1)}}
 else if(al){const R_=LAB.dia/2*k;co(x0-R_,x0+R_,y0,12);et('2R','',x0+R_+9,y0,1)}
 else{const T=1/REDES[S.g].n*k;ra(x0,y0,6);ra(x0+T,y0,6);co(x0,x0+T,y0,12);et('d','',x0+T+(T>=15?8:19),y0,1)}}
if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('italic 16px KaTeX_Math'),document.fonts.load('16px KaTeX_Main')]).then(()=>{RNK='';invalidate()}).catch(()=>{});
const RZ1=rz('La figura de luz en el papel milimetrado, vista de frente','r1'),RZ2=rz('La cinta métrica, en centímetros, donde la corta la pantalla','r2'),PIN=mkPin('pinL','','La figura en la pantalla y la cinta métrica, de cerca',{cls:'lect fix',draw(br){vRen();sinHaz(()=>{const c=centre(),q=rectIn(RZ1,br);vPap(q,c[0],c[1],Math.max(56,40*q.w/Math.max(1,q.h)));vCin(rectIn(RZ2,br))})}}),VEN=ventanitas(PIN,{movil:['vis'],tumb:['viz','vfi']});
PIN.el.append(FR0,fig('Figura en la pantalla',RZ1),fig('Distancia <i>a</i>, en la cinta',RZ2));{const an=e=>e.clientWidth/Math.max(1,e.clientHeight);sobra(RZ1,()=>{const c=centre();return [V3(XE+mm(S.a),YAX+mm(c[1]),mm(c[0])),FXP.clone().negate(),mm(Math.max(56,40*an(RZ1)))]});sobra(RZ2,()=>[V3(XE+mm(S.a),.001,TAP.z),UPY,mm(22*an(RZ2))])}

/* ================= ventana de medida: la pantalla, de frente ================= */
const VO={w:SCW,h:SCW,cx:0,cy:0,lim:[-SCW/2-4,SCW/2+4,-SCW/2-4,SCW/2+4],z0:3.4,zm:44};
// la cinta queda al lado del panel de mandos, esté a la derecha o a la izquierda
function lado(){const a=mcBox.getBoundingClientRect(),b=$('.left .card').getBoundingClientRect();MED.el.classList.toggle('pl',!PM()&&a.left+a.right<b.left+b.right)}
var MED=ventana({title:'La pantalla, vista de frente',cls:'pw',html:'<div class="zg"><div class="zi" role="img" aria-label="Papel milimetrado de la pantalla, de frente, con la figura que forma la luz del láser"></div><figure class="nz"><figcaption>Distancia <i>a</i>, en la cinta</figcaption><div class="vnz" role="img" aria-label="Cinta métrica, en centímetros, donde la corta la pantalla"></div></figure></div>',
 open(){lado();const c=centre();VO.cx=c[0];VO.cy=c[1];VL.home()},resize(){lado();VL.clamp()},
 draw(br){sinHaz(()=>{const g=VL.geo();vPap(rectIn($('.pw .zi'),br),VL.cx,VL.cy,g.sx);const e=$('.pw .vnz');vCin(rectIn(e,br),e)})}});
const VL=visor($('.pw .zi'),VO);zoomable($('.pw .vnz'),invalidate);

/* ================= el camino de la luz (vista añadida: en el laboratorio no se ve en el aire) ================= */
// Quieto: del láser a la placa, ensanchado por la lente cuando está puesta, y de la placa a la pantalla, un rayo hacia cada máximo, más marcado cuanta más luz lleva; con la abertura, el cono del disco central y, más tenue, el de los primeros anillos
const HZ={R:[]};
function hazCrea(){AGG=new THREE.Group();SC.add(AGG);const mt=o=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uO:{value:o}},vertexShader:'varying vec3 n,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform float uO;varying vec3 n,p;void main(){float c=abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(1.,.17+.10*c,.11+.08*c,uO*(.45+.55*c));}'}),
  add=(g,o)=>{const m=new THREE.Mesh(g,mt(o));m.renderOrder=115;m.userData.noFit=true;m.raycast=()=>{};AGG.add(m);return m},tr=(r0,r1)=>new THREE.CylinderGeometry(r1,r0,1,26,1,true).translate(0,.5,0).rotateZ(-Math.PI/2); // tronco de cono: de x = 0, con radio r0, a x = 1, con radio r1
 HZ.in=add(tr(1,1),.62);HZ.fan=add(tr(0,1),.17);HZ.c1=add(tr(0,1),.30);HZ.c2=add(tr(0,1),.10);for(let i=0;i<25;i++)HZ.R.push(add(tr(.5,1),.3))}
function haces(){if(!AGG)return;const a=S.a,c=centre(),P=V3(XE+.0012,YAX,0),l=S.p===1,w=Math.max(.0006,mm(.9*WE)),X=V3(1,0,0),va=(o,x,y,r)=>{const q=V3(XE+mm(a)-.0004,YAX+mm(y),mm(x)).sub(P),L=q.length();o.position.copy(P);o.quaternion.setFromUnitVectors(X,q.divideScalar(L));o.scale.set(L,r,r)};AGG.visible=AUGON&&D.I>.5;
 HZ.in.position.set(XLA+.0950,YAX,0);HZ.in.scale.set((l?XLN-.0014:XE-.0014)-(XLA+.0950),w,w);HZ.fan.visible=HZ.c1.visible=HZ.c2.visible=l;
 if(l){HZ.fan.position.set(XLN+.0100,YAX,0);HZ.fan.scale.set(XE-.0014-(XLN+.0100),mm(WL),mm(WL));const k=LAMB*a/(LAB.dia/2);va(HZ.c1,c[0],c[1],mm(.61*k));va(HZ.c2,c[0],c[1],mm(1.62*k));for(const r of HZ.R)r.visible=false;return}
 const O=orders(),ws=mm(1.05*haz(ZEL+a));HZ.R.forEach((r,i)=>{const o=O[i],u=o?Math.sqrt(o.w):0;r.visible=!!o&&u>.1&&Math.abs(o.x+c[0])<SCW/2;if(r.visible){va(r,c[0]+o.x,c[1],ws);r.material.uniforms.uO.value=.10+.55*u}})}
function augSync(on){if(on&&!AGG)hazCrea();if(!AGG)return;AGG.visible=on;if(on)haces()}

/* ================= panel ================= */
partes([['1','rendijas'],['2','abertura'],['3','redes']],()=>S.p,setP);LUCES.def(()=>[0,1,2,3],kPl,monta);
mcSl(()=>({l:()=>'Pantalla',n:'Distancia de la pantalla',a:AMN,b:AMX,s:.5,f:1,g:()=>S.a,w:setA,hl:'scr'}));
// qué hay en el haz: el par de rendijas (con su anchura y su separación, como están escritas en la placa), la abertura o una de las dos redes
{const L=[['<i>b</i> / <i>g</i>',PARES.map(p=>es(p.b,1)+' / '+es(p.g,p.g<.3?2:1)),()=>S.i,setPar],['Diámetro',['Ø '+es(HOLE,1)+' mm'],()=>0,()=>{}],['Red',REDES.map(g=>g.n+' líneas/mm'),()=>S.g,i=>setK(2+i)]].map(([t,o,g,w],j)=>{const row=mcRow('opts'),l=document.createElement('span'),q=mcTabs(o.map((s,i)=>[i,s]),g,w,'Placa');l.className='olab';l.innerHTML=t;row.append(l,q);if(j!==S.p)row.style.display='none';return row});MC.push(()=>L.forEach((r,i)=>{const v=i===S.p?'':'none';if(r.style.display!==v)r.style.display=v}))}
const IP='<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="1.200" y="1.200" width="10.600" height="10.600" rx="1.400" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M4.600 1.500v10M8.400 1.500v10M1.500 6.500h10" stroke="currentColor" stroke-width=".9" opacity=".75"/></svg>',IB='<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.500 1.500 3 6l4.500 4.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 IL='<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><path d="M4.500 9.600c0-1.300-1.900-2.200-1.900-4.700a3.900 3.900 0 0 1 7.800 0c0 2.500-1.900 3.400-1.900 4.700z" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linejoin="round"/><path d="M4.700 11.400h3.600M5.300 13h2.400" stroke="currentColor" stroke-width="1.200" stroke-linecap="round"/></svg>';
mcActs([{go:1,h:()=>MED.on?IB+'<span>Ver el montaje</span>':IP+'<span>Ver la pantalla</span>',on:()=>MED.on?MED.hide():MED.show()},{h:()=>IL+'<span>'+(S.lz?'Apagar la luz':'Encender la luz')+'</span>',on:()=>setLz(!S.lz)}]);
//@@FILE ayu.js
const API={AYU:()=>AYU,fitDesk,SON,CUM,CUB,CUV,LUCES,GOL,D,MED,VL,PAN,LAS,PLE,POR,PLH,PLT_,LEH,LET,MCH,uP,HZ,setA,setK,setP,setPar,setOn,setLz,centre,orders,haz,wSync,luzSala,XE,XB,YAX,TAP,PARES,REDES,LAB:()=>LAB};
// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra
dclPon({scr:1});for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;for(let k=0;k<4;k++)dclPon({['m'+k]:()=>kPl()===k});
queueMicrotask(()=>LNGU.ini()); // cuando todo está en su sitio, la app en el idioma elegido (cua_lng.js)

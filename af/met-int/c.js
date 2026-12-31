/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: la temperatura de la sala (°C); lo que marca el termómetro de vidrio, a·T + b, con las pequeñas irregularidades de su capilar (f, su fase); y lo que se desvía el mando del termostato (k, °C)
// El termómetro de vidrio se aparta de 1,1 a 1,7 °C a 25 °C, más que su error de escala, y algo más a 60 °C
function newLab(){const s=rnd()<.5?-1:1,d2=s*(1.10+.60*rnd()),d6=d2+s*(.45+.50*rnd()),a=1+(d6-d2)/35;return {T0:21+1.4*rnd(),a,b:d2-25*(a-1),f:6.283*rnd(),k:(rnd()-.5)*1.4}}
let LAB=newLab();const SESV=1;
const marca=T=>LAB.a*T+LAB.b+.07*Math.sin(T/5.9+LAB.f);
// on: termostato encendido; P: su mando (°C); lim: posición del límite de temperatura; vel: paso del tiempo; T: temperatura del agua; Tv, Td: la del termómetro de vidrio y la de la sonda. Termómetro digital: dg, encendido; dm, 1 máxima, 2 mínima; dr, lectura retenida; dz, cero puesto en esa temperatura; dl, luz; dx, dn, máxima y mínima desde que se encendió
const PMI=20,PMA=60,initState=()=>{const T=25+LAB.k;return {on:1,P:25,lim:2,vel:1,T,Tv:T,Td:T,dg:1,dm:0,dr:'',dz:'',dl:0,dx:T,dn:T}}; // al abrir, el baño lleva un rato a unos 25 °C
let S=initState();
/* ================= física ================= */
// El termostato da la potencia que hace falta para llegar a la temperatura del mando y mantenerla: toda si falta mucho, y a ratos cuando ya está cerca. El agua no está igual de caliente en todas partes: al pasar junto a la sonda, su temperatura sube y baja unas décimas (n1, n2)
const CBA=22e3,PWT=1000,HF=.25,D={u:0,av:false,cal:0,Ts:0,n1:0,n2:0,t:0,tT:0,tv:0,fa:0,lz:false,h:1,c:0,w:0}; // capacidad calorífica del agua y la cuba (J/K); potencia de los calentadores (W); paso (s). D.u: parte de la potencia que da; D.h: cuánta agua hay (0…1); D.c: tiempo desde que se empezó a cambiar el agua
const pierde=T=>{const d=T-LAB.T0;return 3*d+(d>0?5*(Math.exp(d/14)-1):0)},gau=()=>(rnd()+rnd()+rnd()+rnd()-2)*1.732; // lo que se va por las paredes y la superficie (W); número al azar de media 0 y desviación 1
function fisica(h){const s=S,ou=(x,sg,t)=>x*Math.exp(-h/t)+sg*Math.sqrt(1-Math.exp(-2*h/t))*gau();D.Ts+=(s.T-D.Ts)*(1-Math.exp(-h/4));D.av=!!s.on&&(D.c>0||s.T>LTE[s.lim]);D.u=D.av||!s.on?0:cl(((s.P+LAB.k-D.Ts)*2600+pierde(s.T))/PWT,0,1);s.T+=(D.u*PWT-pierde(s.T))*h/CBA;
 D.n1=ou(D.n1,.055+.0012*Math.max(0,s.T-LAB.T0)+(D.u>.9?.10:0),11);D.n2=ou(D.n2,.022,2.5);const q=s.T+D.n1+D.n2;s.Td+=(q-s.Td)*(1-Math.exp(-h/2.6));s.Tv+=(q-s.Tv)*(1-Math.exp(-h/7.5))}
/* ================= el tiempo ================= */
let ac=0;const TVA=1.25,TES=.35,TLL=1.75; // vaciar, esperar y llenar (s)
function cambiaPaso(dt){D.c+=dt;const t=D.c;if(t<TVA)D.h=1-sst(0,1,t/TVA);else if(t<TVA+TES){D.h=0;if(!D.w){D.w=1;S.T=D.Ts=LAB.T0-1.2;S.P=PMI;D.n1=D.n2=0;mcSync()}}else D.h=sst(0,1,(t-TVA-TES)/TLL);if(t>=TVA+TES+TLL){D.c=0;D.h=1;D.w=0;mcSync()}}
function paso(dt){if(dt<=0)return true;dt=Math.min(dt,.1);let mv=false;if(D.c){cambiaPaso(dt);mv=true}if(D.cal>0&&(D.cal-=dt)<=0){D.cal=0;dig();mv=true}
 if(S.vel||D.c){ac+=dt*(D.c?1:S.vel);let n=0;while(ac>=HF&&n<40){fisica(HF);ac-=HF;n++}if(n>=40)ac=0;D.t+=dt;D.fa=(D.fa+dt/2.3)%1;mv=true;D.tT-=dt;if(D.tT<=0){D.tT=.5;dig()}
  const l=!!S.on&&(D.u>.97||D.u>.03&&D.fa<D.u);if(l!==D.lz)D.lz=l}
 if(Math.abs(S.Tv-D.tv)>.006){D.tv=S.Tv;TVI.set(marca(S.Tv));mv=true}
 wSync();if(cirStep(dt))mv=true;return mv}
// lo que enseña el termómetro digital
function dig(){const s=S;if(s.dg){s.dx=Math.max(s.dx,s.Td);s.dn=Math.min(s.dn,s.Td)}const n=s.dm===1?s.dx:s.dm===2?s.dn:s.Td,v=(+n.toFixed(2)-(s.dz===''?0:+s.dz)).toFixed(2),t=!s.dg?'off':D.cal>0?'CAL':s.dr!==''?s.dr:v==='-0.00'?'0.00':v;return TMD.set(t+(s.dg?'|'+[s.dm?['','MÁX','MÍN'][s.dm]:'',s.dz===''?'':'REL',s.dr===''?'':'RET'].filter(Boolean).join('  ')+'|'+(s.dl?'L':''):''))}
function wSync(){const m=S.vel||D.c;AGU.u.uHl.value=BY0+.0012+(YB-BY0-.0012)*D.h;AGU.u.uRp.value.set(D.c?.0006*Math.min(1,D.h*4):S.on?.00020:.00002,D.t%1000*5.2,0,0);TKN.rotation.z=-(-135+270*cl((S.P-PMI)/(PMA-PMI),0,1))*DEG;LEDS[0].material.color.copy(lin(D.lz?'#ffb04a':'#5a3410'));LEDS[0].material.emissive.copy(lin(D.lz?'#ff8a1c':'#000000'));{const a=D.av&&!!S.on;LEDS[1].material.color.copy(lin(a?'#ff5a40':'#5a1512'));LEDS[1].material.emissive.copy(lin(a?'#ff2a10':'#000000'))}TKL.rotation.z=(1-S.lim)*60*DEG;TKI.rotation.x=S.on?-.13:.13;uTI.value=S.on?1:0;return m}
const sig=()=>{mcSync();invalidate()};
function setP(v){v=cl(Math.round(v*2)/2,PMI,PMA);if(v===S.P||D.c)return;S.P=v;sig()}
// interruptor y límite de temperatura del termostato, y teclas del termómetro digital
function encT(){S.on=S.on?0:1;if(!S.on)D.u=0;wSync();sig()}
function setLim(i){i=(i+3)%3;S.lim=i;wSync();sig()}
function teclaD(k){pulsaD(k);if(k==='enc'){S.dg=S.dg?0:1;Object.assign(S,{dm:0,dr:'',dz:'',dl:0,dx:S.Td,dn:S.Td});D.cal=0}else if(S.dg){if(k==='mm')S.dm=(S.dm+1)%3;else if(k==='ret')S.dr=S.dr===''?TMD.s.split('|')[0]:'';else if(k==='cer')S.dz=S.dz===''?S.Td.toFixed(2):'';else if(k==='luz')S.dl=S.dl?0:1;else if(k==='cal')D.cal=1.3}dig();sig()}
const PUD={};function pulsaD(k){const g=DTK[k].g;clearTimeout(PUD[k]);g.position.z=-.0011;PUD[k]=setTimeout(()=>{g.position.z=0;invalidate()},140)}
function setVel(v){if(v===S.vel)return;S.vel=v;sig()}
function cambia(){if(D.c)return;D.c=1e-3;D.w=0;sig()}
function applyState(){Object.assign(D,{Ts:S.T,n1:0,n2:0,c:0,h:1,w:0,tT:.5,tv:S.Tv,u:cl(pierde(S.T)/PWT,0,1)});ac=0;TVI.set(marca(S.Tv));dig();wSync();mcSync();invalidate()}
function reinicio(){S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.T0>20&&x.T0<23&&Math.abs(x.a-1)<.04&&Math.abs(x.b)<3&&x.f>=0&&x.f<6.3&&Math.abs(x.k)<.8))return;LAB={T0:+x.T0,a:+x.a,b:+x.b,f:+x.f,k:+x.k};const i=initState();const nm=v=>typeof v==='string'&&/^-?\d+\.\d\d$/.test(v)?v:'';S={on:s.on===0?0:1,P:f('P',PMI,PMA,i.P),lim:Math.round(f('lim',0,2,2)),vel:[0,1,10,30].includes(s.vel)?s.vel:1,T:f('T',15,70,i.T),Tv:f('Tv',15,70,i.T),Td:f('Td',15,70,i.T),dg:s.dg===0?0:1,dm:Math.round(f('dm',0,2,0)),dr:nm(s.dr),dz:nm(s.dz),dl:s.dl?1:0,dx:f('dx',15,70,i.T),dn:f('dn',15,70,i.T)}}

/* ================= vistas de partida y piezas que se manejan ================= */
const VW={S:[-.38,.27],T:[-.34,.36],P:[-.38,.24]};
function layout(){const k=TALL?'T':'S',[x,z,g]=LAY[k].d;GDI.position.set(x,0,z);GDI.rotation.y=g;for(const j in CAB)CAB[j].g.visible=j===k;SC.updateMatrixWorld(true);DESK.extra=flanco(TVI.B.g)}
const punta=()=>V3(0,TVI.y(marca(S.Tv)),0).applyMatrix4(TVI.g.matrixWorld);
// el mando se gira arrastrándolo alrededor; al tocar un número de su escala, va a él
const NZ=V3(0,0,1),angM=p=>[Math.atan2(p.x-TKN.position.x,p.y-TKN.position.y)/DEG,Math.hypot(p.x-TKN.position.x,p.y-TKN.position.y)],PaA=v=>-135+270*(v-PMI)/(PMA-PMI),AaP=a=>PMI+(PMA-PMI)*(a+135)/270,vMan=()=>[V3(TMX,PNY,TMF),.30,-.1,.10];
const KEYS={tkn:{grab(h){const p=planePt(NZ,h.point);if(!p)return null;let a=angM(p)[0],s=PaA(S.P);return {move(){const q=planePt(NZ,h.point);if(!q)return;const b=angM(q)[0],d=((b-a)%360+540)%360-180;a=b;s=cl(s+d,-135,135);setP(AaP(s))}}},tap(h){const [a,d]=angM(h.point);if(d>.0142&&Math.abs(a)<147)setP(Math.round(AaP(cl(a,-135,135))/5)*5)},dbl:vMan},tmo:{dbl:vMan},ter:{dbl:()=>[punta(),.20,-.30,.10]},son:{dbl:()=>[V3(XT,YTA+.02,ZT),.34,-.30,.14]},sop:{dbl:()=>[V3(XT+.03,YTA+.02,ZT-.02),.36,-.30,.30]},dig:{dbl:()=>[V3(0,.066,-.03).applyMatrix4(GDI.matrixWorld),.30,GDI.rotation.y,.50]}};
KEYS.tki={tap(){encT()},dbl:vMan,des:1};KEYS.tkl={tap(){setLim(S.lim+1)},dbl:vMan,des:1};for(const k in DTK){KEYS['d'+k]={tap(){teclaD(k)},dbl:KEYS.dig.dbl,des:1};tag(DTK[k].B,'d'+k);DTK[k].B.mov=false}
{const z=(g,k,x,y,d)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.position.set(x,y,TMF+d);q.userData={k,pick:true,noFit:true,noFis:true};SC.add(q)};z(new THREE.CircleGeometry(.0130,30),'tkl',SX,SY,.0170);z(new THREE.PlaneGeometry(.0220,.0290),'tki',GX,GY,.0100)}
tag(TMO,'tmo');tag(TKB,'tkn');tag(TLB,'tkl');tag(TIB,'tki');{const d=new THREE.Mesh(new THREE.CircleGeometry(.0275,40),new THREE.MeshBasicMaterial({visible:false}));d.position.set(TKN.position.x,TKN.position.y,TMF+.0040);d.userData={k:'tkn',pick:true,noFit:true,noFis:true};SC.add(d)}tag(TVI.B,'ter');tag(TAB,'son');tag(SOB,'son');tag(SOP,'sop');tag(DTE,'dig');
const HLG={tkn:[TKB]};

/* ================= lo que se lee, de cerca ================= */
const UPY=V3(0,1,0),fig=(t,el)=>{const g=document.createElement('figure');g.innerHTML='<figcaption>'+t+'</figcaption>';g.prepend(el);return g},rz=(l,c)=>{const d=document.createElement('div');d.className='rz '+(c||'');d.setAttribute('role','img');d.setAttribute('aria-label',l);return d};
const RZ1=rz('El termómetro de vidrio, ampliado junto al extremo de la columna','r1');
// el recuadro solo se vuelve a dibujar si la columna se mueve o cambia algo de la vista
const quieto=(el,f)=>{let k='',r=null;return br=>{const q=rectIn(el,br),z=el._rz||{z:1,x:0,y:0},n=[q.x,q.y,q.w,q.h,z.z,z.x,z.y,D.tv.toFixed(3),BAKE.done,TALL,R3.getPixelRatio()].join();if(HQ&&r&&n===k&&INS.L.length===r.i){INS.L.push(r);AFI.pega(r);return}const i=INS.L.length;f(q);r=INS.L[i];if(r)r.i=i;k=n}};
// la lupa abarca TR grados y solo se desplaza cuando el extremo de la columna se acerca a uno de sus bordes
let TCW=26;const dTer=quieto(RZ1,q=>{const TR=q.h<170?19:26,m=TVI.g.matrixWorld,at=y=>V3(0,y,0).applyMatrix4(m),dir=V3(0,0,-1).transformDirection(m),v=marca(D.tv);TCW=cl(TCW,v-.34*TR,v+.34*TR);drawOrtho(q,at(TVI.y(TCW)),dir,UPY,.0014*TR*q.w/q.h,{near:.0052,far:.0042,bg:CLARO,e:['y',at(TVI.y(0)).y,.0014,1.1]})});
// el digital se lee en la propia escena
//@@FILE met_doble.js
const PIN=mkPin('pinL','','El termómetro de vidrio, de cerca',{cls:'lect fix',draw(br){const v=CIR.q.visible;CIR.q.visible=false;dTer(br);CIR.q.visible=v}});
PIN.el.append(fig('Termómetro de vidrio (°C)',RZ1));RECU.on=true; // de cerca, cuando ya se lee en el aparato, el recuadro se retira

/* ================= calor y circulación (vista añadida: en el laboratorio no se ven) ================= */
// La bomba hace girar el agua por toda la cuba: puntos claros que la siguen. Al pasar por los calentadores encendidos se vuelven naranjas, y ese calor se reparte enseguida
const CIR=(()=>{const n=220,g=new THREE.BufferGeometry(),P=new Float32Array(3*n),A=new Float32Array(n),Z=new Float32Array(n),L=[];for(let i=0;i<n;i++)L.push({f:6.2832*rnd(),s:.34+.62*Math.sqrt(rnd()),b:rnd(),v:.8+.4*rnd(),k:6.2832*rnd(),h:0});g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aA',new THREE.BufferAttribute(A,1));g.setAttribute('aZ',new THREE.BufferAttribute(Z,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,toneMapped:false,uniforms:{uH:{value:900},uA:{value:0}},vertexShader:'attribute float aA,aZ;uniform float uH;varying float vA,vZ;void main(){vA=aA;vZ=aZ;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=max(2.,uH*(.0036+.0018*aZ)/-p.z);}',fragmentShader:'uniform float uA;varying float vA,vZ;void main(){float r=length(gl_PointCoord-.5)*2.,a=smoothstep(1.,.20,r)*vA*uA;if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.93,.98,1.),vec3(1.,.42,.10),clamp(vZ*1.3,0.,1.)),a);}'}),
 q=new THREE.Points(g,m);q.frustumCulled=false;q.layers.set(6);q.renderOrder=16;q.visible=false;q.userData.noFit=q.userData.noFis=true;q.raycast=()=>{};CUB.add(q);return {q,m,g,P,A,Z,L}})();
function cirStep(dt){const on=AUGON&&!WIN,U=CIR.m.uniforms;U.uA.value=cl(U.uA.value+(on?dt*3:-dt*4),0,.92)*(D.h<.4?0:1);CIR.q.visible=U.uA.value>0;if(on&&!dt)return true;if(!CIR.q.visible)return false;U.uH.value=box.clientHeight*R3.getPixelRatio()/(2*Math.tan(CAM.fov*Math.PI/360));
 const w=S.vel&&S.on?dt*Math.min(1.9,Math.sqrt(S.vel)):0,sp=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);CIR.L.forEach((e,i)=>{e.f=(e.f+w*e.v*.62/(.35+.65*e.s))%6.2832;const c=Math.cos(e.f),s=Math.sin(e.f),x=.066*e.s*sp(c,.62),z=-.006+.130*e.s*sp(s,.62),d=Math.hypot(x-(TMX-BCX),z-(TMZ-BCZ));if(d<.042)e.h+=(D.u-e.h)*Math.min(1,w*7);else e.h*=Math.exp(-w/1.1);
  CIR.P[3*i]=x;CIR.P[3*i+1]=.0170+.0920*e.b+.004*Math.sin(2*e.f+e.k);CIR.P[3*i+2]=z;CIR.A[i]=.50+.45*e.h;CIR.Z[i]=e.h});for(const n of['position','aA','aZ'])CIR.g.attributes[n].needsUpdate=true;return w>0||U.uA.value<.92}
function augSync(on){if(on)CIR.q.visible=true;invalidate()}

/* ================= panel ================= */
mcSl(()=>({l:()=>'Termostato',n:'Temperatura del termostato',a:PMI,b:PMA,s:.5,f:.5,g:()=>S.P,w:setP,hl:'tkn'}));
mcTabs([[0,'Pausa'],[1,'×1'],[10,'×10'],[30,'×30']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IPO='<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1.200 V6 M3.700 2.900 A4.600 4.600 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>';
mcActs([{h:()=>IPO+'<span>Encendido</span>',on:encT,act:()=>!!S.on},{h:()=>'<span>Cambiar el agua</span>',on:cambia,off:()=>D.c>0}]);
// en la mesa solo se refleja el termómetro digital: el resto está detrás de la cuba o dentro de ella, y sin el vidrio y el agua por medio su reflejo salía como una mancha de bordes raros
RF.hide.push(...SC.children.filter(o=>o!==GDI&&!o.isLight&&!RF.hide.includes(o)));
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,encT,setLim,teclaD,dig,DTK,MANDOS:{TKN,TKL,TKI},LABF:()=>LAB,nuevoLab(){LAB=newLab();S=initState();applyState()},TKN,D,fisica,marca,setP,setVel,cambia,TVI,TMD,AGU,LAY,CAB,GDI,CIR,wSync,avanza(t){for(let i=0;i<t/HF;i++)fisica(HF);dig();D.tv=S.Tv;TVI.set(marca(S.Tv));wSync();invalidate()}};

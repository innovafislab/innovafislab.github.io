//@@FILE ../common/emo_fin.js
/* ================= estado ================= */
// Lo que cambia de un montaje a otro y se conserva durante la sesión: la temperatura de la sala (T0, °C), lo que se aparta de lo previsto la convección natural (n) y la forzada (f), lo que se pierde por detrás de la placa (g) y lo que sopla el ventilador (e)
const u1=k=>1+(rnd()-.5)*k;function newLab(){return {T0:22.8+(rnd()-.5)*2.6,n:u1(.08),f:u1(.08),g:u1(.16),e:u1(.05)}}
let LAB=newLab();const SESV=1;
// P: mando del calefactor (W); he: su interruptor; v: mando del ventilador (0…10); T: la placa y el aislante de detrás (°C); c: corte térmico; vel: paso del tiempo; t: el que marca la pantalla (s); on: encendido
const nuevo=()=>({P:0,he:1,v:0,T:[LAB.T0,LAB.T0],c:0,vel:1,t:0,on:1});
// al abrir, el calefactor lleva puesto el tiempo de sobra para que la placa esté estable
const initState=()=>{const s=Object.assign(nuevo(),{P:3});S=s;for(let k=0;k<9000;k++)fisica(2);s.t=2700;return s};
/* ================= física ================= */
// La placa recibe la potencia del calefactor y la cede al aire del conducto (convección, natural y forzada a la vez), en una pequeña parte por radiación y otra a través del aislante de detrás. Sin ventilador, la propia placa hace subir el aire y h crece un poco con ΔT; con ventilador, h depende sobre todo de la velocidad
const APL=TU.L*TU.L,HNA=7.7,HFO=11.9,EPS=.10,CPL=75,CAI=30,GPA=.060,GAI=.026,VMX=4.1,TCO=[95,80],D={P:0,Q:0,h:0,v:0,vf:0,vn:0};let S=null,FT=0,FP=0,FV=0,FN=0;
const vFan=p=>p<.25?0:VMX*LAB.e*Math.pow(p/10,.95),vNat=()=>.136*Math.cbrt(Math.max(0,D.Q)/5);
function fisica(h){const s=S,L=LAB,Ta=L.T0+FT,x=s.T[0]-Ta;D.P=s.on&&s.he&&!s.c?s.P*(1+FP):0;D.vf=s.on?vFan(s.v):0;D.vn=vNat();const hn=HNA*L.n*(1+FN)*Math.pow(Math.max(x,0)/45,.25),hf=HFO*L.f*Math.sqrt(D.vf),hc=Math.cbrt(hn**3+hf**3),Tm=(s.T[0]+Ta)/2+273.15,hr=4*EPS*5.67e-8*Tm**3,q=s.T[0]-s.T[1],G=GPA*L.g;D.h=hc;D.Q=APL*hc*Math.max(x,0);D.v=Math.cbrt(D.vf**3+D.vn**3);
 s.T[0]+=h*(D.P-APL*(hc+hr)*x-G*q)/CPL;s.T[1]+=h*(G*q-GAI*L.g*(s.T[1]-Ta))/CAI;if(!s.c&&s.T[0]>TCO[0])s.c=1;else if(s.c&&s.T[0]<TCO[1])s.c=0}
const gau=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return (s-3)*1.414},ou=(x,h,t,s)=>x*Math.exp(-h/t)+s*Math.sqrt(1-Math.exp(-2*h/t))*gau();
// la sala, la tensión de la red y las corrientes de aire no están del todo quietas
function ruido(h){FT=ou(FT,h,240,.045);FP=ou(FP,h,60,.0012);FN=ou(FN,h,90,.010)}
/* ================= disposición ================= */
// t: unidad de convección [x, z, giro]; c: unidad de control; n: por dónde sale el cable de la red. v: por dónde van los cables. A, Z: sus dos extremos; w(x, y, z): un punto dado desde la unidad de convección (y = null: en la mesa); c(x, z): uno de la mesa dado desde la de control
const sale=(e,l)=>[e.p.x+e.d.x*l,e.p.z+e.d.z*l];
const LAY={S:{t:[.084,-.060,-.04],c:[-.244,.060,.02],n:-.335,
  v:{t1:(A,Z,w,c)=>[w(.172,.040,-.040),w(.140,null,-.178),w(-.060,null,-.184),w(-.144,null,-.150),c(.181,-.120),c(.182,-.030,.058),c(.180,.044,.094)],an:(A,Z,w,c)=>[w(.262,.120,-.030),w(.200,.024,-.090),w(.140,null,-.150),w(-.060,null,-.160),w(-.127,null,-.142),c(.208,-.100),c(.208,-.012,.022),c(.174,.070,.046)],
   t2:(A,Z,w,c)=>[w(-.126,.250,-.054),c(.194,-.100,.100),c(.195,-.040,.096),c(.182,.014,.142)],r:(A,Z,w,c)=>[w(-.152,.225,-.104),c(.199,-.110,.034),c(.199,-.030,.012),c(.183,.038,.024)],k:(A,Z,w,c)=>[w(-.138,.195,-.078),c(.191,-.104,.038),c(.190,-.030,.040),c(.181,.018,.066)],
   f:(A,Z,w,c)=>[w(-.075,.420,-.120),w(-.110,.050,-.170),sale(Z,.050)],N:(A)=>[sale(A,.030)]}},
 // en el móvil, de pie: la torre a la izquierda y la unidad de control delante, a la derecha. Nada tapa nada, y las cifras se ven igual de grandes que con una detrás de otra. Los cables pasan por detrás de la unidad de control
 T:{t:[-.200,-.075,.05],c:[.105,.200,-.03],n:.165,
  v:{t2:(A,Z,w,c)=>[w(-.136,.250,-.050),w(-.152,.030,-.056),w(-.126,null,-.152),w(.090,null,-.156),c(.010,-.219),c(.130,-.216),c(.182,-.180),c(.190,-.036,.086),c(.178,.026,.128)],k:(A,Z,w,c)=>[w(-.138,.195,-.078),w(-.163,.030,-.080),w(-.130,null,-.163),w(.094,null,-.167),c(.012,-.229),c(.134,-.226),c(.191,-.184),c(.196,-.030,.038),c(.181,.018,.064)],
   r:(A,Z,w,c)=>[w(-.152,.225,-.104),w(-.175,.030,-.100),w(-.134,null,-.174),w(.098,null,-.178),c(.014,-.239),c(.138,-.236),c(.200,-.188),c(.203,-.030,.010),c(.183,.038,.024)],t1:(A,Z,w,c)=>[w(.180,.110,.012),c(-.065,-.264,.055),c(.040,-.250),c(.142,-.246),c(.209,-.192),c(.210,-.110),c(.210,-.024,.052),c(.178,.036,.106)],
   an:(A,Z,w,c)=>[c(-.056,-.264,.130),c(-.032,-.262,.030),c(.026,-.259),c(.146,-.256),c(.219,-.196),c(.221,-.110),c(.216,-.016,.024),c(.180,.058,.054)],f:(A,Z,w,c)=>[w(-.075,.420,-.120),w(-.050,.060,-.200),w(.100,null,-.212),c(-.005,-.425),c(.066,-.408,.012),c(.102,-.376),sale(Z,.050)],N:(A)=>[sale(A,.034),[A.p.x-.002,A.p.z-.110]]}}};
// en un móvil en horizontal sobra ancho y falta alto
LAY.W=LAY.S;let LK='S';const cualL=()=>TALL?'T':box.clientHeight<460&&box.clientWidth>1.5*box.clientHeight?'W':'S';
const inv4=m=>{const q=new THREE.Matrix4();if(q.invert)q.copy(m).invert();else q.getInverse(m);return q};
function tiende(){const L=LAY[LK],W=TOR.matrixWorld,w=(x,y,z)=>{const p=V3(x,y||0,z).applyMatrix4(W);return y===null?[p.x,p.z]:[p.x,p.y,p.z]},c=(x,z,y)=>{const p=V3(x,y||0,z).applyMatrix4(CON.g.matrixWorld);return y?[p.x,p.y,p.z]:[p.x,p.z]},pon=(H,n,k,A,Z)=>H.set(n,A,Z,L.v[k](A,Z,w,c)),T=e=>TUN.sal(e),C=k=>CON.sal(CON.cl[k]);
 pon(HTC,'t1','t1',T(TUN.t1),C('t1'));pon(HTC,'t2','t2',T(TUN.t2),C('t2'));pon(HCA,'r','r',T(TUN.cal.r),C('r'));pon(HCA,'k','k',T(TUN.cal.k),C('k'));pon(HAN,'a','an',T(TUN.an),C('an'));pon(HFA,'f','f',T(TUN.fan),CON.sal(CON.fan));const N=CON.red();HRE.set('N',...redA(N,L.n,L.v.N(N,null,w,c)));
 // los que van juntos, uno al lado de otro; donde se cruzan, uno por encima
 const Q=[[HRE,'N',.0032],[HFA,'f',.0028],[HCA,'r',CABR],[HCA,'k',CABR],[HTC,'t2',.0016],[HTC,'t1',.0016],[HAN,'a',.0019]],iT=inv4(W),iC=inv4(mul(CON.W,CON.F)),{yp,xp,zpo,y0,y1}=TU,caja=(m,a,z,o)=>Object.assign({m,a,z},o);
 peina(Q.map(([H,n,r])=>({c:H.c[n],r})),[caja(iT,[-.118,-.01,-.131],[.118,.018,.105],{lado:1}),caja(iT,[-.079,yp-.079,TU.mz],[.079,yp+.079,-.045]),caja(iT,[-xp-.010,.018,zpo-.010],[-xp+.010,y1+.045,zpo+.010]),caja(iT,[xp-.010,.018,zpo-.010],[xp+.010,y1+.045,zpo+.010]),caja(iT,[-.093,y0-.016,-.045],[.093,y1,.052]),caja(iC,[-CO.W/2,-.029,-CO.D],[CO.W/2,CO.H,.0026],{lado:1})]).forEach((c,i)=>Q[i][0].pon(Q[i][1],relaja(c,Q[i][2],{s:.016})))}
function layout(){LK=cualL();const L=LAY[LK];TOR.position.set(L.t[0],0,L.t[1]);TOR.rotation.y=L.t[2];TOR.updateMatrixWorld(true);CON.sit(L.c[0],L.c[1],L.c[2]);tiende()}
/* ================= lo que hace el alumno ================= */
const sig=()=>{mcSync();invalidate()};
function setP(p){p=cl(p,0,20);if(p===S.P)return;S.P=p;CON.P.pon(p);sig()}
function setV(v){v=cl(v,0,10);if(v===S.v)return;S.v=v;CON.V.pon(v);sig()}
function calef(){S.he=S.he?0:1;CON.inte(S.he);pil();sig()}
const pil=()=>CON.led(S.on&&S.he&&!S.c);
function setVel(v){S.vel=v;sig()}
// pulsador del tiempo: lo pone a cero y sigue contando
let NT=0;function cero(){CON.pulsa();NT++;if(S.on)S.t=0;lee();sig()}
// tecla de red: apagada la unidad, ni calienta la placa, ni gira el ventilador, ni se ve nada en la pantalla; al encenderla, el tiempo empieza de cero
function setOn(v){v=v?1:0;if(S.on===v)return;S.on=v;S.t=0;CON.R.pon(v);CON.luz(v);pil();lee();sig()}
/* ================= el tiempo ================= */
const HF=.5;let ac=0,AG=0,WF=0,CT=0;
const d2_=v=>(v<10?'0':'')+v,tiemp=t=>{t=Math.floor(Math.min(t,35999)+1e-6);const h=Math.floor(t/3600);return (h?h+':':'')+d2_(Math.floor(t/60)%60)+':'+d2_(t%60)};
function paso(dt){dt=Math.min(dt,.1);let mv=false,viv=false;const s=S,avan=k=>{ac+=k;let n=0;ruido(k);while(ac>=HF&&n<2400){fisica(HF);ac-=HF;n++}if(n>=2400)ac=0;if(s.on)s.t+=k},c0=s.c;
 if(s.vel){avan(dt*s.vel);viv=true}
 if(s.c!==c0)pil();
 // el rotor: arranca y se para en un segundo; cuando va deprisa solo se ve la mancha de las aspas
 {const w=!s.on||s.v<.25?0:1,k=WF+(w-WF)*(1-Math.exp(-dt/(w?.35:.9))),q=Math.abs(w-k)<.012?w:k;if(q!==WF||(q>0&&q<1)){AG+=dt*q*26;TUN.gira(AG,q);mv=true}WF=q}
 if(CON.paso(dt))mv=true;CT+=dt;if(CT>.45||CT<0){CT=0;if(lee())refresca()}if(airStep(dt))mv=true;return mv?true:viv?2:false}
const dec=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
function lee(){const s=S;if(!s.on)return CON.L.set('off');if(s.vel)FV=ou(FV,.45,.7,1);const q=s.vel?1:0,T1=LAB.T0+FT+.020*q*gau(),T2=s.T[0]+.020*q*gau(),P=Math.max(0,D.P+(D.P>0?.004*q*gau():0)),v=Math.max(0,D.vf>D.vn*2?D.v*(1+.009*FV):D.v*(1+.03*FV));return CON.L.set([dec(T1,1),dec(T2,1),dec(P,2),dec(v,2),tiemp(s.t)].join('|'))}
/* ================= vistas y piezas que se manejan ================= */
const VW={S:[-.09,.33],T:[.0,.38],P:[-.09,.33]};
function applyState(){CON.P.pon(S.P);CON.V.pon(S.v);CON.inte(S.he);CON.R.pon(S.on);CON.luz(S.on);pil();WF=!S.on||S.v<.25?0:1;TUN.gira(0,WF);fisica(1e-6);fisica(1e-6);CT=0;lee();mcSync()}
function reinicio(){S=null;S=initState();applyState()}
function sesLoad(s,x,f){if(!(x.T0>21&&x.T0<25&&[x.n,x.f,x.g,x.e].every(v=>v>.9&&v<1.1)))return;LAB={T0:+x.T0,n:+x.n,f:+x.f,g:+x.g,e:+x.e};const v=i=>{const q=s.T&&+s.T[i];return isFinite(q)&&q>15&&q<110?q:LAB.T0};S=Object.assign(nuevo(),{P:f('P',0,20,3),he:s.he?1:0,v:f('v',0,10,0),T:[v(0),v(1)],c:s.c?1:0,vel:[0,1,10,60].includes(s.vel)?s.vel:1,t:f('t',0,35999,0),on:s.on===0?0:1})}
const enT=(x,y,z)=>V3(x,y,z).applyMatrix4(TOR.matrixWorld),enC=(x,y,z)=>hacia(mul(CON.W,CON.F),x,y,z),yC=()=>CON.g.rotation.y,yT=()=>TOR.rotation.y;
const vMan=()=>[enC(-.036,.112,0),.50,yC(),.14];
const KEYS={con:{dbl:()=>[enC(0,.098,0),.56,yC(),.14]},pla:{dbl:()=>[enT(0,TU.yp-.02,0),.52,yT(),.10]},ane:{dbl:()=>[enT(.110,TU.an[0]-.020,0),.40,yT()+.10,.20]},inte:{tap:calef,dbl:vMan,des:1},tie:{tap:cero,dbl:vMan,des:1},red:{tap:()=>setOn(!S.on),dbl:vMan,des:1}};
mandoK('mp',CON.P,{get:()=>S.P,set:setP,p:.1,r:1},vMan);mandoK('mv',CON.V,{get:()=>S.v,set:setV,p:.1,r:1},vMan);
tag(CON.B,'con');tag(CON.K,'inte');tag(CON.K0,'tie');tag(CON.R.B,'red');CON.R.z.userData.k='red';CON.R.B.mov=false;tag(TUN.B,'pla');
// las dos sondas del costado, para acercarse a ellas
{const z=new THREE.Mesh(new THREE.BoxGeometry(.150,.130,.040).translate(.150,(TU.an[0]+TU.t1[0])/2,TU.an[1]),new THREE.MeshBasicMaterial({visible:false}));z.userData={k:'ane',pick:true,noFit:true,noFis:true};TOR.add(z)}
const HLG={mp:[CON.P.B],mv:[CON.V.B]};
/* ================= el aire (vista añadida) ================= */
// Trazas cortas que van con el aire: entran por la boca de abajo, suben por el conducto y salen por el ventilador, más deprisa cuanto más corre el aire. El color dice su temperatura: azul, la de la sala; naranja y rojo, el que se ha calentado al pasar pegado a la placa. Con más viento, esa capa caliente es más fina
const NTA=170,AIR=(()=>{const g=new THREE.BufferGeometry(),A={};for(const [k,m] of[['position',3],['aD',3],['aQ',2],['aP',2]])g.setAttribute(k,A[k]=new THREE.BufferAttribute(new Float32Array(NTA*4*m),m));const I=[];for(let i=0;i<NTA;i++){[[0,-1],[1,-1],[1,1],[0,1]].forEach((q,j)=>A.aQ.array.set(q,(4*i+j)*2));I.push(4*i,4*i+1,4*i+2,4*i,4*i+2,4*i+3)}g.setIndex(I);
 // aD: de la cola a la cabeza; aP: lo caliente que está (0…1), cuánto se ve
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uA:{value:0},uH:{value:800}},vertexShader:'attribute vec3 aD;attribute vec2 aQ,aP;varying vec2 vQ,vP;varying float vW,vL;uniform float uH;void main(){vP=aP;vQ=aQ;vec3 p=(modelMatrix*vec4(position+aD*aQ.x,1.)).xyz,d=mat3(modelMatrix)*aD,v=cameraPosition-p,s=normalize(cross(d,v));vec4 c=projectionMatrix*viewMatrix*vec4(p,1.);float px=c.w/(uH*projectionMatrix[1][1]*.5),w=max(.00075,px*.75);vW=w/px;vL=length(cross(d,normalize(v)))/px;c=projectionMatrix*viewMatrix*vec4(p+s*aQ.y*(w+px*.7),1.);vQ.y=aQ.y*(w+px*.7)/px;gl_Position=c;}',
  fragmentShader:'uniform float uA;varying vec2 vQ,vP;varying float vW,vL;void main(){float s=vQ.x*vL,x=max(0.,max(vW-s,s-vL+vW)),a=clamp(vW+.5-length(vec2(x,vQ.y)),0.,1.)*vP.y*uA;if(a<.004)discard;float t=vP.x;vec3 c=mix(vec3(.10,.42,.86),vec3(.98,.60,.10),smoothstep(.03,.32,t));c=mix(c,vec3(.90,.12,.05),smoothstep(.34,.85,t));gl_FragColor=vec4(c,a);}'}),
 q=augN(new THREE.Mesh(g,m));q.frustumCulled=false;q.renderOrder=3;q.visible=false;q.layers.set(6);q.userData.cjt=()=>{const c=[1e9,1e9,1e9,-1e9,-1e9,-1e9],P=A.position.array,V=A.aD.array;for(let i=0;i<P.length;i++){const j=i%3,x=P[i],y=x+V[i];c[j]=Math.min(c[j],x,y);c[j+3]=Math.max(c[j+3],x,y)}return c};TOR.add(q);const r=rnA(5151),L=[];for(let i=0;i<NTA;i++){const w=i%10<3?.0012+.0022*r():i%10<6?.0030+.0110*r():.012+.064*r();L.push({x:(r()*2-1)*.063,d:w,y:(i*.61803)%1,v:.86+.28*r(),k:r()})}return {q,m,A,L,v:0,p:-1}})();
const YA0=.030,YA1=TU.y1+.170,_pa=[0,0,0];
function sitioA(e,y){const yv=TUN.yv;let k=1;if(y<TU.y0)k=1+7*(TU.y0-y);else if(y>TU.y1)k=y>yv?.76*(1+1.5*(y-yv)):1-.24*(y-TU.y1)/(yv-TU.y1);_pa[0]=e.x*k;_pa[1]=y;_pa[2]=(TU.zp+e.d)*(y>TU.y1?1+.55*Math.min(1,(y-TU.y1)/(yv-TU.y1)):1)*k;return _pa}
// lo caliente que está el aire a una altura y y a una distancia d de la pared de la placa, de 0 (como la sala) a 1 (45 °C más)
function calA(e,y){const b=TU.yp-TU.L/2,s=y-b;if(s<=0||Math.abs(e.x)>TU.L/2)return 0;const v=Math.max(.22,D.vf),dl=u=>cl(5*Math.sqrt(1.6e-5*u/v),.0022,.020),x=Math.max(0,S.T[0]-LAB.T0)/45;if(s<TU.L){return x*Math.exp(-((e.d/(.62*dl(s)))**2))}const d0=dl(TU.L),d1=d0+.085*(s-TU.L);return y>TU.y1?x*.16*d0/.020:x*.95*d0/d1*Math.exp(-((e.d/(.62*d1))**2))}
function airStep(dt){const on=AUGON&&!WIN&&!!S,U=AIR.m.uniforms;U.uA.value=cl(U.uA.value+(on?dt*3.5:-dt*5),0,1);U.uH.value=box.clientHeight;const vi=on||U.uA.value>0;AIR.q.visible=vi;if(!vi)return false;const anda=S.vel,vv=.52*Math.sqrt(D.v/4),h=anda?Math.min(dt,.05):0;if(on&&!h&&U.uA.value===1&&AIR.p===1)return false;AIR.v+=(vv-AIR.v)*(1-Math.exp(-dt*3));const A=AIR.A,l=.010+.105*AIR.v,H=YA1-YA0;let k=0;
 for(const e of AIR.L){e.y+=h*AIR.v*e.v/H;if(e.y>1)e.y-=1;const y=YA0+e.y*H,y1=y+l,[x0,,z0]=sitioA(e,y),[x1,,z1]=sitioA(e,y1),t=calA(e,y+l*.6),a=Math.min(1,e.y/.05)*Math.min(1,(1-e.y)/.20)*(e.d<.012?.95:.62+.33*Math.min(1,t*4));for(let j=0;j<4;j++){A.position.setXYZ(k+j,x0,y,z0);A.aD.setXYZ(k+j,x1-x0,l,z1-z0);A.aP.setXY(k+j,t,a)}k+=4}
 for(const i of['position','aD','aP'])A[i].needsUpdate=true;AIR.p=U.uA.value;return !on||h>0||U.uA.value<1}
function augSync(on){sig()}
/* ================= panel ================= */
mcSl(()=>({l:()=>'Calefactor',n:'Potencia del calefactor',a:0,b:20,s:.05,f:.05,g:()=>S.P,w:setP,hl:'mp'}));
mcSl(()=>({l:()=>'Ventilador',n:'Mando del ventilador',a:0,b:10,s:.1,f:.1,g:()=>S.v,w:setV,hl:'mv'}));
mcTabs([[0,'Pausa'],[1,'×1'],[10,'×10'],[60,'×60']],()=>S.vel,setVel,'Paso del tiempo').classList.add('vel');
const IC={on:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M6.500 1 V6" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/><path d="M3.700 2.900 A4.500 4.500 0 1 0 9.300 2.900" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>',ti:'<svg width="13" height="14" viewBox="0 0 13 14" aria-hidden="true"><circle cx="6.500" cy="8" r="4.700" fill="none" stroke="currentColor" stroke-width="1.500"/><path d="M6.500 8 V5.200 M4.700 1.100 H8.300" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg>'};
mcActs([{h:()=>IC.on+'<span>Calefactor</span>',on:calef,act:()=>!!S.he},{h:()=>IC.ti+'<span>Tiempo a 0</span>',on:cero}]);
S=initState();
new ResizeObserver(()=>{if(box.clientWidth>50&&cualL()!==LK&&typeof BAKE!=='undefined'&&BAKE.done){relayout();if(!touched)camReset()}}).observe(box);
//@@FILE dib.js
//@@FILE ayu.js
const API={AYU,LM,MT,TU,CO,AIR,setOn,cero,vMan,reini:reinicio,layout,D,LAY,LABF:()=>LAB,fisica,setP,setV,calef,setVel,paso,lee,TUN,CON,TOR,HTC,HCA,HAN,HFA,HRE,VW,ruido,FX:()=>({FT,FP,FV,FN,WF,AG}),avanza(t){for(let i=0;i<t/HF;i++)fisica(HF);S.t+=t}};

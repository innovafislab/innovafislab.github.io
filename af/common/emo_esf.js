/* ================= capacidad de esferas metálicas: fuente de alta tensión, esferas y hemisferios ================= */
// De las fotos del laboratorio, con las medidas del catálogo (m). Usa emo_apa.js, emo_fue.js, emo_caj.js, emo_pq.js, emo_sop.js, emo_rc.js y emo_bnc.js
/* ----- colores de los cables: el verde de la alta tensión y el amarillo y verde de la toma de tierra ----- */
const efVe=mat('#1b9a3c',.40,0,{grain:.000012,gs:.02,cloud:.2,scr:.15,id:'efv'}),efCv=mat('#189339',.50,0,{grain:.000010,gs:.02,cloud:.28,dust:.03,id:'efcv'}),
 efTi=mat('#dccb34',.50,0,{uv:true,dust:.03,id:'efti',frag:'{float a=fract(vUU.y*2.+.18),w=fwidth(vUU.y*2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.230,.055),smoothstep(.62-w,.62+w,a)*(1.-smoothstep(1.-2.*w,1.,a)));}'});
CLC.g=[efVe,efCv];CLC.t=[ME.am,efTi];
// las dos barras verdes de las clavijas de tierra, en sus caras planas
const barrasT=(B,m)=>{for(const q of[0,Math.PI])rotulo(B,.0084,.0160,40,(x,W,H)=>{x.fillStyle='#17602b';for(const v of[4.4,9.4]){x.beginPath();x.moveTo(1.2,v+2.6);x.lineTo(7.2,v-.6);x.lineTo(7.2,v+1.8);x.lineTo(1.2,v+5);x.closePath();x.fill()}},'barT',mul(m,MX(.0003,0,.0190),MX(0,0,0,Math.PI/2,0,0),MX(0,0,0,0,q),MX(0,0,.00485)))};
/* ================= fuente de alta tensión, de 0 a 10 kV ================= */
// Dos salidas de 0 a 5 kV en serie: tres tomas hondas y negras, una encima de otra; el selector dice entre cuáles dos mide la pantalla, y dos pilotos verdes las señalan. px, py: milímetros del panel, desde su esquina de abajo a la izquierda, medidos en las fotos
const AT={W:.2300,H:.1680,D:.2250,kn:[46,51.6],sw:[139.5,111],ti:[98.6,21.6],hx:170,hy:[86,53,20.5],dis:[47.5,112.4,77.8,29.7],lx:134.5},atX=v=>(v-105)/1000,atY=v=>(v+14)/1000;
const atNeg=mat('#1a1b1d',.30,0,{grain:.000016,gs:.02,cloud:.2,scr:.22,id:'atn',after:GRIS}),atTap=mat('#8e8d86',.46,0,{grain:.000020,gs:.022,cloud:.2,scr:.24,id:'att'});
const G_HVS=lathe([[.0130,-.0004],[.0130,.0252],[.0120,.0264],[.0104,.0264],[.0092,.0240],[.0092,.0070],[.0086,.0062],[.0021,.0062]],.0007,56);
// cifras rojas: «05.0»; s: «off» o las tres cifras con el punto tras la segunda
const atLED=()=>new Disp(760,290,(x,w,h,s)=>{x.fillStyle='#140304';x.fillRect(0,0,w,h);const off='rgba(120,24,18,.10)',on='#ff3a22',k=4.0,ch=s==='off'?'   ':s;if(s!=='off'){const g=x.createRadialGradient(w*.5,h*.5,20,w*.5,h*.5,w*.55);g.addColorStop(0,'rgba(140,18,8,.32)');g.addColorStop(1,'rgba(60,4,2,.04)');x.fillStyle=g;x.fillRect(0,0,w,h)}for(let i=0;i<3;i++){x.save();x.translate(118+i*190,38);x.scale(k,k);seg7(x,0,0,ch[i],on,off);x.restore()}if(s!=='off'){x.fillStyle=on;x.beginPath();x.arc(118+190+128,246,13,0,7);x.fill()}});
// clavijas: o.cl: {nombre: [toma (0 a 2; 't', la de tierra), color, salida, cuántas lleva debajo]}
function fuenteAT(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,kn,sw,ti,hx,hy,dis,lx}=AT,F=O.F=cajaM(0,0,0,.10),Q=(px,py,z=0)=>MX(atX(px),atY(py),z),L=O.L=atLED();B.push(F);cajaAZ(B,W,H,D,{n:3});espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente de alta tensión','230 V ∼  50/60 Hz','0 … 10 kV ⎓','máx. 2 mA'],'at');tomaRed(O,B,F,D,-.0600,RYE);
 for(const y of hy){const m=mul(Q(hx,y),AZ);B.add(G_HVS,atNeg,m).add(ring(.0021,.0030,.0050,.0090,.0003,18),M.nik,m).add(lathe([[.0021,.0060],[0,.0060]],.0001,14),M.blk2,m)}
 // tierra: aros amarillo y verde
 {const m=mul(Q(...ti),AZ);B.add(lathe([[.0062,0],[.0070,0],[.0070,.0020],[.0062,.0028]],.0004,34,{cl:true}),SKC.y,m).add(ring(.0050,.0064,0,.0030,.0004,34),SKC.g,m).add(ring(.0021,.0052,0,.0022,.0004,30),SKC.y,m).add(ring(.0020,.0025,-.0006,.0026,.0002,14),M.nik,m).add(lathe([[.0021,.0004],[0,.0004]],.0001,16),M.blk2,m)}
 // pantalla, hundida en su marco
 {const [x,y,a,b]=dis,u=mm(a),v=mm(b);B.add(crease(new THREE.ExtrudeGeometry((()=>{const s=rrS(new THREE.Shape(),-u/2-.0016,-v/2-.0016,u/2+.0016,v/2+.0016,.0022);s.holes.push(rrS(new THREE.Path(),-u/2,-v/2,u/2,v/2,.0014));return s})(),{depth:.0010,bevelEnabled:true,bevelThickness:.0004,bevelSize:.0004,bevelOffset:-.0004,bevelSegments:2,curveSegments:5}),40),M.wht,Q(x,y,-.0004));const g=mat('#ffffff',.14,0,{map:L.t,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.6,nocast:true,dust:.02,id:'atled',frag:'totalEmissiveRadiance+=diffuseColor.rgb*.85;'});B.add(new THREE.PlaneGeometry(u,v),g,Q(x,y,.00030));O.mp=g}
 O.mz=j=>j==='t'?Q(...ti,.0016):Q(hx,hy[j],.0062);
 O.cl={};for(const [j,[q,c,a,n]] of Object.entries(o.cl||{})){const m=mul(O.mz(q),MX(0,0,(n||0)*(CLH+.0001)));O.cl[j]=enM(F,clav(B,m,c,a));if(c==='t')barrasT(B,mul(m,MX(0,0,0,0,0,a*DEG)))}
 frenteAZ(B,W,H,(x,X0,Y0)=>{const X=v=>X0(v-105),Y=v=>Y0(v+14),R=(a,b,c,d,r=0)=>{x.beginPath();if(r&&x.roundRect)x.roundRect(X(a),Y(d),c-a,d-b,r);else x.rect(X(a),Y(d),c-a,d-b);x.fill()},L=(...P)=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));x.stroke()},T=(t,u,v,h,al='center',w=600)=>tx(x,t,X(u),Y(v),h,al,w),K='#22262b',TU='#86cfd0';
  // turquesa: marco de la pantalla, bandas que unen los mandos y columna de las tomas
  x.fillStyle=TU;R(dis[0]-dis[2]/2-3.2,dis[1]-dis[3]/2-3.4,dis[0]+dis[2]/2+3.2,dis[1]+dis[3]/2+3.2,1);R(hx-13.4,5,hx+13.4,131);R(lx-3.1,5,lx+3.1,sw[1]);R(kn[0],kn[1]-2.3,lx,kn[1]+2.3);x.beginPath();x.arc(X(kn[0]),Y(kn[1]),22.4,0,7);x.fill();x.beginPath();x.arc(X(sw[0]),Y(sw[1]),10.6,0,7);x.fill();
  x.fillStyle=x.strokeStyle=K;T('Fuente de alta tensión  0 … 10 kV',7,134.2,5.4,'left',700);x.font='italic 800 21px '+FONT;x.textAlign='left';x.fillText('kV',X(91.5),Y(103.6));
  for(const a of[-26,0,26]){x.beginPath();x.arc(X(sw[0]+15.4*Math.sin(a*DEG)),Y(sw[1]+15.4*Math.cos(a*DEG)),.85,0,7);x.fill()}
  // cuña que engorda hacia donde sube la tensión
  x.beginPath();for(let i=0;i<=40;i++){const a=(-52+2.6*i)*DEG,r=30.2;x[i?'lineTo':'moveTo'](X(kn[0]+r*Math.sin(a)),Y(kn[1]+r*Math.cos(a)))}for(let i=40;i>=0;i--){const a=(-52+2.6*i)*DEG,r=30.4+4.4*i/40;x.lineTo(X(kn[0]+r*Math.sin(a)),Y(kn[1]+r*Math.cos(a)))}x.closePath();x.fill();
  // aviso
  x.lineWidth=.9;x.lineJoin='round';x.beginPath();x.moveTo(X(4.6),Y(8.2));x.lineTo(X(23),Y(8.2));x.lineTo(X(13.8),Y(23));x.closePath();x.stroke();T('!',13.8,10.2,9.4,'center',800);
  // tierra
  {const u=X(ti[0]),v=Y(10.6);x.lineWidth=.5;x.beginPath();x.moveTo(u,v-2);x.lineTo(u,v);x.moveTo(u-3,v);x.lineTo(u+3,v);x.moveTo(u-2,v+1.2);x.lineTo(u+2,v+1.2);x.moveTo(u-1,v+2.4);x.lineTo(u+1,v+2.4);x.stroke()}
  // entre qué tomas hay cada tensión
  x.lineWidth=.8;const a=hx-13.4,b=149.6,[y0,y1,y2]=hy;L([a,y0],[b,y0],[b,74]);L([b,65.4],[b,40.6]);L([a,y1],[b,y1]);L([b,32],[b,y2],[a,y2]);T('0 … 5 kV',148.4,68.0,4.0);T('0 … 5 kV',148.4,34.6,4.0);const g='700';T('+',154.2,79.8,5,'center',800);T('−',154.2,56.0,5,'center',800);T('+',154.2,46.0,5,'center',800);T('−',154.2,23.6,5,'center',800);
  const e=195.4,f=hx+13.4;L([f,y0],[e,y0],[e,60]);L([e,46.4],[e,y2],[f,y2]);T('0 … 10',197,54.2,3.8);T('kV',197,49.6,3.8);
  // rayo
  x.fillStyle='#a3222c';x.beginPath();[[176,127],[171.4,115.6],[175.2,115.6],[171.8,106.6],[169.9,107.4],[171.2,101.6],[176,105],[173.9,105.8],[179.2,118.4],[175.4,118.4],[179.6,127]].forEach((p,i)=>x[i?'lineTo':'moveTo'](X(p[0]-1.4),Y(p[1]-.4)));x.closePath();x.fill()},'at');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 // mando grande: faldón negro con estrías y tapa gris con aro claro; mando pequeño del selector
 O.V=mandoG(O,F,atX(kn[0]),atY(kn[1]),{a0:-150,a1:150,v1:10,rd:.0330,dib(b){b.add(lathe([[0,.0004],[.0176,.0004],[.0176,.0020],[.0166,.0032],[.0160,.0200],[0,.0200]],.0007,96,{mod:KN(36,.018),r0:.0164}),atNeg,AZ).add(lathe([[0,.0196],[.0162,.0196],[.0164,.0206],[.0164,.0222],[.0154,.0232],[0,.0234]],.0006,64),M.wht,AZ).add(cyl(.0150,.0228,.02372,.0002,48),atTap,AZ).add(rbox(.0009,.0140,.0004,.0001,.01,1),M.blk2,MX(0,.0074,.0237))}});
 O.S=mandoG(O,F,atX(sw[0]),atY(sw[1]),{a0:-26,a1:26,v0:0,v1:2,rd:.0180,k:.95});
 O.led=hy.map(y=>piloto(O,mul(F,Q(lx,y)),PIV,PIVo,.0014));
 // el selector, en i (0, las dos tomas de arriba; 1, las de los extremos, de 0 a 10 kV; 2, las dos de abajo), y los pilotos de las que tienen tensión
 O.luces=(i,on)=>{O.S.pon(i);O.led[0](on&&i<2);O.led[1](on&&i!==1);O.led[2](on&&i>0)};
 O.lee=v=>L.set(v===null?'off':(s=>s.slice(0,2)+s.slice(2))(String(Math.round(Math.abs(v)*10)).padStart(3,'0').slice(-3)));
 L.dom=()=>{const e=Disp.prototype.dom.call(L);e.style.boxShadow='0 0 0 3px #7cc3c4,0 0 0 4px rgba(20,30,45,.28),0 3px 9px rgba(20,30,45,.18)';return e};
 O.cen=()=>hacia(O.W,0,.11,0);O.vista=()=>{const m=mul(O.W,F),n=rumbo(m,0,0,1);return [hacia(m,0,.082,0),TALL?.62:.48,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};return O}
/* ================= caja azul con las dos resistencias de protección, de 10 MΩ, en serie ================= */
const CJR={w:.1240,d:.0820,h:.0350,z:-.0205,x:[-.0475,-.0285,-.0095,.0095,.0285,.0475]};
const cjrM=i=>cajaH(CJR.x[i],CJR.z,CJR.h);
function cajaR10(k,cl){const O=apa(k),B=O.B=new Cuerpo(O.g),{w,d,h,z,x:X}=CJR;cajaAzul(B,w,h,d);
 cajaRz(B,w,h,d,(x,U,V)=>{x.lineWidth=5.2;const L=P=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](U(p[0]),V(p[1])));x.stroke()},y=-z*1000;for(const [a,b] of[[0,1],[2,3],[4,5]])L([[X[a]*1000,y],[X[b]*1000,y]]);
  // pistas de la fila de delante, que aquí no se usan
  L([[-46,-3],[-37,-3],[-37,-27]]);L([[-47,-27],[-34.4,-27]]);L([[-8,-3],[-8,-27],[9,-27]]);L([[28,-3],[48,-3]]);L([[38,-3],[38,-27]]);L([[28,-27],[48,-27]]);tx(x,'250 V ∼ / 10 A',U(40),V(-36.4),2.9,'center',600)},'cr10');
 for(const u of X)hemQ(B,u,z,h);for(const [u,v] of[[-.046,.003],[-.037,.027],[-.008,.003],[.009,.027],[.028,.003],[.048,.003],[.028,.027],[.048,.027]])hemQ(B,u,v,h);
 for(const u of[(X[1]+X[2])/2,(X[3]+X[4])/2])resE(B,mul(MX(u,h+.0004,z),MX(0,0,0,0,-Math.PI/2)),'10 MΩ','10M',{blanca:1});
 O.cl={};for(const [j,[i,c,a]] of Object.entries(cl||{}))O.cl[j]=clav(B,mul(cjrM(i),MX(0,0,.0004)),c,a);B.done();O.cen=()=>hacia(O.W,0,.03,0);return O}
/* ================= esferas, varillas y hemisferios ================= */
// acero torneado: las rayas dan vueltas alrededor del eje y, y por eso cada luz se estira a lo largo del meridiano. Aquí va lo que refleja de la sala y, aparte, la ventana y los tubos del techo
const efAc=mat('#c2b9ac',.40,.96,{id:'efa',dust:.02,scr:.10,cloud:.10,head:'uniform mat4 modelMatrix;vec3 efN,efM;',frag:`{vec3 a=normalize(vON);vec3 up=normalize(mat3(viewMatrix)*mat3(modelMatrix)*vec3(0.,1.,0.));efN=normal;efM=up-normal*dot(up,normal);efM/=max(length(efM),1e-4);
float an=atan(a.z,a.x),w=fwidth(a.y),k1=clamp(1.4-w*55.,0.,1.),k2=clamp(1.4-w*170.,0.,1.);float s=(texture2D(tN,vec2(a.y*6.7,.31+an*.021)).r-.5)*k1*.7+(texture2D(tN,vec2(a.y*21.,.7+an*.043)).g-.5)*k2*.5;diffuseColor.rgb*=1.+.34*s;roughnessFactor=clamp(roughnessFactor*(1.+.5*s),.30,.55);
{float e=abs(a.y+.060+.004*sin(an*2.)),q=.25+.55*smoothstep(.35,.62,texture2D(tN,vec2(an*.11,.23)).g);diffuseColor.rgb*=1.-q*(1.-smoothstep(.0030,.0030+max(w,.0015),e));}}`,
 rad:`{vec3 r=vec3(0.);float W=0.;for(int i=0;i<9;i++){float t=(float(i)-4.)*.13,w=exp(-t*t*4.5);r+=radi(geometry.viewDir,normalize(efN+efM*t),.26)*w;W+=w;}radiance=r/W;}`,
 after:`{vec3 V=geometry.viewDir,T=normalize(cross(efN,efM)),Rw=inverseTransformDirection(reflect(-V,efN),viewMatrix);float s=0.,dn=smoothstep(.10,-.30,Rw.y);vec3 nw=inverseTransformDirection(efN,viewMatrix),vw=inverseTransformDirection(V,viewMatrix);float ra=2.*atan(nw.z,nw.x)-atan(vw.z,vw.x),st=((texture2D(tN,vec2(ra*.11,.41)).r-.5)*1.0+(texture2D(tN,vec2(ra*.29,.87)).g-.5)*.6)*smoothstep(1.,.90,abs(nw.y)),g=dot(radiance,vec3(.2126,.7152,.0722));
radiance=mix(radiance,vec3(g)*vec3(1.05,1.,.94),.78*dn);radiance*=1.+st*(.10+.42*dn);radiance*=1.+.55*smoothstep(-.55,-.98,Rw.y);
#define EFL(l,w,h,k) {vec3 H=normalize((viewMatrix*vec4(l,0.)).xyz+V);float c=max(dot(H,efN),.05),a=dot(H,T)/w,b=dot(H,efM)/h;s+=k*exp(-(a*a+b*b)/(c*c))*step(.05,dot(H,efN));}
EFL(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.100,.40,1.05)EFL(vec3(-.18,.93,.32),.075,.36,1.4)EFL(vec3(.52,.80,-.10),.050,.26,1.2)
radiance+=vec3(1.,.985,.95)*s*(.25+.75*clamp(IR.a,0.,1.));}`});
const efCr=mat('#d2d1cd',.055,.98,{id:'efc',cloud:.10,scr:.14,dust:.03}); // cromado
// el de la esfera pequeña, que es un espejo: en su centro se ve a quien mira, más grande cuanto más cerca. uGa: su retrato (emo_gat.js; sin él, nadie), 1974 puntos por metro; uGs: el centro de la esfera y cuánto tiene el pelo de punta, de 0 a 4
const uGa={value:new THREE.Texture()},uGs={value:new THREE.Vector4(0,-9,0,0)},efCg=mat('#d2d1cd',.055,.98,{id:'efcg',cloud:.10,scr:.14,dust:.03,uniforms:{uGa,uGs},head:'uniform sampler2D uGa;uniform vec4 uGs;vec4 gatA(vec2 p,float k,vec2 a,vec2 b){vec2 q=vec2(1./1560.,-1./1520.);return textureGrad(uGa,vec2((p.x+520.*mod(k,3.))*q.x,1.+(p.y+760.*floor(k/3.))*q.y),a*q,b*q);}',
 after:`{vec3 Rm=alMundo(reflect(-V,normalize(mix(geometryNormal,normal,.3))));vec2 q=(vWP.xz+Rm.xz*(max(vWP.y,.0004)/max(-Rm.y,.004))-uTq.xy)*uTq.zw,qx=dFdx(q)*1.6,qy=dFdy(q)*1.6;vec2 e=smoothstep(vec2(0.),vec2(.05),min(q,1.-q));float k=Rm.y<-.004?e.x*e.y*smoothstep(0.,.08,-Rm.y):0.;
if(k>0.){vec3 s=vec3(0.);for(int i=0;i<25;i++){vec2 g=vec2(i%5,i/5)/2.-1.;s+=textureLod(tTA,q+qx*g.x*.5+qy*g.y*.5+g*uTq.zw*.016,0.).rgb;}radiance+=(s/25.-textureLod(tTA,q,0.).rgb)*${MESAQ()}*(k*so*uRoom);}} // las sombras de los cables en la mesa se promedian en 3 cm: aquí no las tapa el cable, y se veían a trazos
if(!isOrthographic){vec3 gn=cameraPosition-uGs.xyz;float gd=length(gn);gn/=gd;vec3 gx=normalize(cross(vec3(0.,1.,0.),gn)),gy=cross(gn,gx),gp=vWP-uGs.xyz;float gc=dot(Rv,gn);vec3 w=gp+Rv*((.010+clamp((gd-.010)*1.25,.056,.60)-dot(gp,gn))/max(gc,.04));
vec2 u=vec2(dot(w,gx),-dot(w,gy))*2200.+vec2(260.,214.),a=dFdx(u),b=dFdy(u);float de=smoothstep(.05,.25,gc)*smoothstep(-.002,.004,w.y+uGs.y)*step(1.,u.x)*step(u.x,519.)*step(1.,u.y)*step(u.y,759.);
if(de>0.){float k=min(floor(uGs.w),3.);vec4 g=mix(gatA(u,k,a,b),gatA(u,k+1.,a,b),uGs.w-k);vec3 l=g.rgb/max(g.a,.02);radiance=mix(radiance,l*l*1.5*uRoom,g.a*de);}}`});
// níquel arenado de los hemisferios. HMU: por donde pasa el tubo, un agujero redondo entre los dos
const HM={R:.0628,e:.0008,yc:.1900,gap:.0026,ag:.0088,xr:.1350,zr:-.0240,L:.1840,rv:.0060,tz:-.2150,yp:.3560,yt:.4300,rt:.0055,r1:.0190};
// Chorreado con arena, no pulido: grano que se ve de cerca, sin horizonte en el reflejo, con manchas del uso, alguna abolladura y, junto al borde, las rayas del torno. Lo que refleja es muy borroso (el resplandor de la ventana y de los tubos) y, hacia abajo, la luz que devuelve la mesa; el que mira también se refleja, como una sombra tenue algo más abajo del centro
// EFB: abolladuras: hacia dónde están (desde el centro de la bola), radio (parte del radio de la bola) y hondura
const EFB=[[-.62,.30,.73,.060,.10],[-.38,-.36,.85,.034,.12],[.55,.52,.66,.046,.09],[.74,-.12,.66,.030,.12],[-.80,.52,-.28,.050,.10],[.42,.20,-.88,.055,.10]].map(([x,y,z,r,k])=>{const l=Math.hypot(x,y,z);return [x/l,y/l,z/l,r,k]});
const efMaP={grain:.000075,gs:.044,cloud:.07,scr:.10,dust:.03},efCa=`{vec2 q=vOP.xz-(vOP.x<0.?vec2(-.0003,.0008):vec2(.0004,.0002));if(vOP.y>${(HM.yc+.030).toFixed(4)}&&length(q)<${HM.ag.toFixed(4)})discard;}`;
const efMa=mat('#b4ada2',.52,.95,Object.assign({id:'efm',side:THREE.DoubleSide,head:'vec3 efd;',
 frag:efCa+`efd=normalize(vOP-vec3(0.,${HM.yc.toFixed(4)},0.));{float px=gW,ce=clamp(1.35-px*1500.,0.,1.),bo=abs(vOP.x);vec4 a=tz(23.,.17),m=tz(7.3,.31),g=tz(2.9,.62);
// manchas: tostadas unas, más limpias otras
float t=(m.g-.5)*1.1+(g.g-.5)*1.3;diffuseColor.rgb*=1.+.16*t;diffuseColor.rgb*=mix(vec3(1.),vec3(.93,.88,.79),smoothstep(.10,.62,t+.5*(g.r-.5))*.55);roughnessFactor*=1.-.10*smoothstep(.05,.5,-t);
diffuseColor.rgb*=1.+(a.r-.5)*.26*ce;
// rayas del torno, junto al borde, y suciedad en la canal
float an=atan(vOP.z,vOP.y-${HM.yc.toFixed(4)}),ra=smoothstep(.0230,.0060,bo),l1=texture2D(tN,vec2(bo*23.,.41+an*.012)).r-.5,l2=texture2D(tN,vec2(bo*61.,.77+an*.031)).g-.5;diffuseColor.rgb*=1.+ra*(l1*.22*clamp(1.3-px*900.,0.,1.)+l2*.10);
diffuseColor.rgb*=1.-.30*smoothstep(.0010,.0,abs(bo-.0070+.0004*sin(an*3.)))-.07*smoothstep(.020,.006,bo);
vec3 o=vec3(0.);${EFB.map(([x,y,z,r,k])=>`{vec3 c=vec3(${x.toFixed(4)},${y.toFixed(4)},${z.toFixed(4)}),e=efd-c*dot(efd,c);float q=dot(e,e)/${(r*r).toFixed(6)};if(q<9.&&dot(efd,c)>0.)o-=e*(${(2*k/r).toFixed(3)}*exp(-q));}`).join('')}normal=normalize(normal+normalMatrix*o);}
if(!gl_FrontFacing)diffuseColor.rgb*=.10;`,
 after:`{vec3 Nw=alMundo(normal),Vw=alMundo(V),Rw=normalize(mix(Rv,Nw,.30));float dn=smoothstep(.42,-.80,Rw.y),k=uRoom*.3183099,ao=clamp(IR.a,0.,1.),s=0.;vec3 e=textureLod(tEC,Rw,5.1).rgb*envMapIntensity*uRoom*mix(so,1.,.3),ir=IR.rgb*k;
e=mix(e*.62,ir*.56,dn)*mix(.74,1.,smoothstep(.0,.62,nv));
#define EFH(l,w,h) {vec3 H=normalize(l+Vw);float c=clamp(dot(H,Nw),-1.,1.),a=acos(c)/w;s+=h*exp(-a*a);}
EFH(vec3(${KEYL.map(v=>v.toFixed(3)).join(',')}),.32,.92)EFH(vec3(-.18,.93,.32),.27,.58)EFH(vec3(.52,.80,-.10),.24,.36)
e+=vec3(1.,.985,.95)*s*(.10+.90*ao);float ob=max(dot(Rv,normalize(Vw+vec3(.16,-.38,0.))),0.);ob*=ob;e*=1.-.40*ob*ob;float g=dot(e,vec3(.2126,.7152,.0722));radiance=mix(e,vec3(g)*vec3(1.02,1.,.955),.45+.35*dn);}`},efMaP)),
 // el bordón de cada mitad, pulido por el roce: brilla a trozos
 efMb=mat('#cbc3b6',.24,.95,{id:'efmb',side:THREE.DoubleSide,grain:.000010,gs:.030,cloud:.30,scr:.35,dust:.02,frag:efCa+`{float an=atan(vOP.z,vOP.y-${HM.yc.toFixed(4)}),a=texture2D(tN,vec2(an*.9,.13+vOP.x*40.)).r-.5,b=texture2D(tN,vec2(an*.31,.57)).g-.5;normal=normalize(normal+normalMatrix*vec3(a*.30+b*.22,0.,0.));roughnessFactor=clamp(roughnessFactor*(1.+1.5*b+.5*a),.14,.50);diffuseColor.rgb*=1.+.35*b;}if(!gl_FrontFacing)diffuseColor.rgb*=.20;`}),
 efMi=mat('#23211e',.55,.40,{id:'efmi',side:THREE.DoubleSide,frag:efCa}),
 efMt=mat('#8f887c',.42,.35,{id:'efmt',transparent:true,opacity:.36,depthWrite:false,nocast:true,order:4,frag:efCa});
// saltados de la pintura: manchitas de bordes nítidos, casi todas junto a las aristas, donde se ve el metal. col: su color; k: cuántas hay
const efSal=(col,k)=>`{vec3 n=normalize(vON);float w=length(fwidth(vOP)),e=max(abs(n.x),max(abs(n.y),abs(n.z))),a=tri(vOP*5.1+.13,n).r*.66+tri(vOP*17.+.6,n).g*.24+tri(vOP*63.+.2,n).r*.10,q=mix(.700,.800,smoothstep(.93,.998,e))+${(.03*(1-k)).toFixed(3)},v=smoothstep(q,q+.004+w*6.,a)*clamp(1.8-w*500.,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb,${col},v*.85);roughnessFactor=mix(roughnessFactor,.52,v);}`;
// metacrilato: casi invisible de frente, con dos franjas oscuras y los bordes claros
const efVi=mat('#e9f0ef',.05,0,{transparent:true,opacity:1,depthWrite:false,nocast:true,id:'efvi',order:4,frag:'{vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);float f=1.-abs(dot(normal,V)),l=clamp(.5-.62*normal.x+.40*normal.y,0.,1.),d=smoothstep(.16,.34,f)*(1.-smoothstep(.46,.66,f)),b=smoothstep(.60,.80,f)*(1.-smoothstep(.93,1.,f)*.7),c=1.-smoothstep(.02,.16,f);diffuseColor.rgb=mix(mix(vec3(.78,.86,.88),vec3(.13,.17,.19),d),vec3(.95,.98,.98)*(.55+.45*l),b);diffuseColor.a=.12+d*(.34+.30*(1.-l))+b*(.40+.45*l)+.16*c;}'}),
 efAl=mat('#d3d6d8',.26,.94,{id:'efal',frag:'{vec3 n=normalize(vON);float w=clamp((.0016/max(length(fwidth(vOP)),1e-7)-.6)/1.6,0.,1.);vec3 qx=dFdx(vOP),qy=dFdy(vOP);\n#define HAL(q) (abs(tri((q)*3.1,n).r-.5)*.0052+abs(tri((q)*7.3+.3,n).r-.5)*.0018)\nfloat h0=HAL(vOP);normal=bumpG(normal,-vViewPosition,(HAL(vOP+qx)-h0)*w,(HAL(vOP+qy)-h0)*w);roughnessFactor=clamp(roughnessFactor+(tri(vOP*5.,n).r-.5)*.2,.16,.5);}'}),
 efCu=mat('#c06a3a',.26,.92,{id:'efcu'}),efPg=mat('#4c4d4b',.40,.04,{grain:.000040,gs:.016,cloud:.20,scr:.40,wear:.30,wcol:'#8f908a',id:'efpg',frag:efSal('vec3(.52,.51,.47)',1.),after:'radiance*=.72;'}),efGn=mat('#17181a',.60,0,{grain:.000020,gs:.02,cloud:.2,id:'efgn',after:GRIS}),efPa=mat('#2a2a40',.44,.03,{grain:.000040,gs:.014,cloud:.16,scr:.32,wear:.20,wcol:'#6c7088',id:'efpa',frag:efSal('vec3(.42,.42,.44)',.35),after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.80)*vec3(.52,.50,.58);}'}),efGc=mat('#aaa69c',.72,0,{grain:.000020,gs:.02,cloud:.2,id:'efgc'});
// varilla de metacrilato de y0 a y1, según el eje y de m; ce: hasta dónde llega el tornillo de acero que lleva dentro, en el extremo de arriba
const varM=(B,m,y0,y1,r=.0060,ce=0)=>{B.add(cyl(r,y0,y1,.0006,30,{cell:.02}),efVi,m);if(ce)B.add(rosca(.0020,.0026,y1-ce,y1+.0010,.0011,{n:16,q:5}),M.nik,m).add(cyl(.0020,y1-ce,y1+.0010,.0004,14),M.nik,m);return B};
/* ----- esfera de prueba i (0, de 1 cm de radio; 1, de 6 cm) en su varilla aislante y su pie. O.y: altura del centro; O.r: radio ----- */
const EFR=[.0100,.0600],EFY=[.1795,.2286];
function esferaM(k,i,ta=0){const O=apa(k),B=O.B=new Cuerpo(O.g),r=O.r=EFR[i],y=O.y=EFY[i],q=i?1:.72;triE(B,MX(0,0,0,0,ta),i?efPg:efPa,i?efGn:efGc);
 varM(B,MX(0,0,0),.0300,.1360,.0060);B.add(ring(.0062,.0090,.0440,.0472,.0006,30),i?efPg:efPa);
 // vástago niquelado, con su taladro
 B.add(lathe([[0,.1240],[.0052,.1240],[.0056,.1250],[.0056,.1420],[.0044,.1460],[.0038,.1712],[0,.1712]],.0006,34),M.nik).add(cyl(.0016,-.0058,.0058,.0002,14),M.blk2,MX(0,.1330,0,Math.PI/2));
 B.add(new THREE.SphereGeometry(r,i?80:72,i?56:48),i?efAc:efCg,MX(0,y,0));B.done();O.cen=()=>hacia(O.W,0,y,0);return O}
// pinza de cocodrilo con su funda negra y la clavija del cable en la cola: la boca queda en el origen de m y el eje z va hacia el cable. Devuelve la salida del cable
function cocoE(B,m,c,a=0){const r=.0064,L=.0330,h=.0034;B.push(m);
 // las dos mordazas abrazan el tubo, que pasa por el origen según el eje y: arrancan juntas de la bisagra y se abren para rodearlo
 for(const s of[-1,1]){const P=[[-.0052,.0046],[-.0030,r-.0004],[0,r+.0007],[.0036,r+.0004],[.0100,.0056],[.0200,.0044],[L,.0036]],q=new THREE.Shape(),n=P.length;P.forEach(([z,x],i)=>q[i?'lineTo':'moveTo'](z,x));for(let i=n-1;i>=0;i--)q.lineTo(P[i][0],P[i][1]+.0010);q.closePath();const g=crease(new THREE.ExtrudeGeometry(q,{depth:.0062,bevelEnabled:true,bevelThickness:.0002,bevelSize:.0002,bevelOffset:-.0002,bevelSegments:1}).translate(0,0,-.0031),34);
  B.add(g,M.nik,new THREE.Matrix4().makeBasis(V3(0,0,1),V3(s,0,0),V3(0,s,0)));for(let i=0;i<4;i++)B.add(rbox(.0012,.0056,.0007,.0002,.01,1),M.nik,MX(s*(.0044+i*.0004),0,-.0046+i*.0011))}
 B.add(cyl(.0012,-.0052,.0052,.0002,12),M.nik,MX(0,0,L-.0060)).add(rbox(.0128,.0100,.0290,.0036,.005,3),ME.neg,MX(0,0,L+.0110)).add(rbox(.0112,.0088,.0120,.0030,.005,3),ME.neg,MX(0,0,L+.0270)).add(lathe([[0,L+.0320],[.0046,L+.0320],[.0046,L+.0370],[0,L+.0370]],.0006,20),ME.neg,AZ);const e=clav(B,MX(0,0,L+.0370),c,a);B.pop();return enM(m,e)}
/* ----- hemisferios de Cavendish, con la esfera pequeña colgada dentro. Marco propio: el centro está sobre el origen, a HM.yc de la mesa; x, el eje de las varillas. O.t: la varilla alta con la pinza, el tubo y la esfera interior; gira alrededor del tubo ----- */
// Las dos mitades no son iguales ni casan del todo: cada una va fija a su varilla, que tiene su holgura en la nuez (HMG: giros, en radianes, alrededor de la nuez), así que la rendija se abre hacia delante y los bordes no coinciden arriba. G_HEM[i]: la bola y la pestaña, del metal chorreado; el bordón, pulido; y su cara de dentro; algo ovaladas y con las ondas de la chapa repulsada
const HMG=[[-.0125,.0095],[.0105,.0015]],hemM=i=>{const x=(i?1:-1)*HM.xr,[a,b]=HMG[i];return mul(MX(x,HM.yc,0),MX(0,0,0,0,a,b),MX(-x,-HM.yc,0))};
const G_HEM=[[.0011,.6,.0005,4.0],[.0009,2.1,.0006,1.2]].map(([a,f,b,h])=>{const {R,e,gap}=HM,x0=gap/2,mod=t=>1+a*Math.sin(2*t+f)+b*Math.sin(5*t+h)+.0003*Math.sin(17*t),
 // la chapa, de una pieza: r(x), su radio a la distancia x de la junta, con una canal y otra más junto al bordón
 ca=(x,c,w)=>Math.exp(-(((x-x0-c)/w)**2)),r=x=>Math.sqrt(R*R-x*x)-.00040*ca(x,.0057,.0006)-.0005*ca(x,.0030,.0005),Q=[];
 for(let i=0;i<22;i++){const x=x0+.0031+i*.00034,d=(r(x+1e-5)-r(x-1e-5))/2e-5,l=Math.hypot(1,d);Q.push([r(x),x,1/l,-d/l])}for(let i=1,c=Math.acos(Q[21][1]/R);i<=30;i++){const q=c*(1-i/30);Q.push([R*Math.sin(q),R*Math.cos(q),Math.sin(q),Math.cos(q)])}
 const P=[],N=[],I=[],U=[],n=108,m=Q.length;for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),v=Math.sin(t),k=mod(t)-1;Q.forEach(([y,x,u,w],j)=>{const g=y*(1+k*(1-sst(x0+.006,x0+.022,x)));P.push(g*c,x,g*v);N.push(u*c,w,u*v);U.push(i/n,j/(m-1))})}strip(n,m,I);const g=geo(P,N,I,U);g.userData.rj=[[0,n+1,m,1]];
 return [g,lathe([[R-.0007,x0+.0031],[R+.0012,x0+.0028],[R+.0021,x0+.0018],[R+.0018,x0+.0006],[R+.0006,x0],[R-e,x0+.0004]].reverse(),.0005,120,{mod,cell:.003}),lathe([[R-e,x0+.0003],[R-.0017,x0+.0046]].reverse(),.0001,120,{cell:.003})]});
// colores del laboratorio: nueces de plástico azul marino y negro, varillas cuadradas de cinc mate, pinza de fundición gris con tornillos de latón y trípode azul
const efNu=mat('#262a4a',.44,.02,{grain:.000040,gs:.018,cloud:.18,scr:.28,id:'efnu',after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.7)*vec3(.62,.60,.70);}'}),efNg=mat('#1c1d20',.46,.02,{grain:.000040,gs:.018,cloud:.2,scr:.28,id:'efng',after:GRIS}),efCi=mat('#85857c',.46,.55,{grain:.000030,gs:.012,cloud:.40,scr:.40,id:'efci',after:'{float g=dot(radiance,vec3(.2126,.7152,.0722));radiance=mix(radiance,vec3(g),.6);}'}),efGf=mat('#4b4e52',.40,.22,{grain:.000060,gs:.010,cloud:.22,scr:.24,wear:.25,wcol:'#8d9093',id:'efgf'}),
 efAz=mat('#1b4f94',.32,.03,{grain:.000060,gs:.012,cloud:.25,scr:.30,wear:.40,wcol:'#6b7f96',id:'efaz'}),conMt=(L,f)=>{const q=L.map(([o,k])=>o[k]);L.forEach(([o,k,m])=>o[k]=m);f();L.forEach(([o,k],i)=>o[k]=q[i])};
function cavendish(k,ta=[0,Math.PI+.42]){const O=apa(k),B=O.B=new Cuerpo(O.g),{R,yc,xr,zr,L,rv,tz,yp,yt,rt,r1}=HM,g=new THREE.Group(),gc=new THREE.Group();O.g.add(g,gc);O.t=g;const T=O.T=new Cuerpo(g),C=O.C=new Cuerpo(gc);
 // dos soportes: pie, varilla cuadrada, nuez y varilla de metacrilato con su tornillo
 for(const s of[-1,1]){const x=s*xr;triE(B,MX(x,0,zr,0,ta[s<0?0:1]),s<0?efPa:efPg,s<0?efGc:efGn);rodQ(B,x,zr,TRI.y0+.0060,.2720,efCi);B.push(MX(x,0,zr,0,-Math.PI/2));nuezE(B,0,yc,0,.0240,s<0?efNg:efNu);B.pop();const m=mul(hemM(s<0?0:1),MX(0,yc,0),MX(0,0,0,0,0,s*Math.PI/2));varM(B,m,-L,-R-.0016,rv,.0200).add(ring(.0021,rv,-R-.0017,-R-.0002,.0004,30),M.wht,m)}
 B.done();
 // varilla alta, en su pie azul, con la pinza del tubo
 conMt([[MP,'azu',efAz],[MP,'zam',efGf]],()=>{tripode(T,0,tz,Math.PI*.5);rodV(T,0,tz,.0060,.4420,.0060,MP.cro);const l=-tz,b=Math.asin(NZD/l),L=Math.sqrt(l*l-NZD*NZD),m=MX(0,yp,0,0,Math.PI/2+b);conMt([[M,'nik',M.bra],[MP,'cro',efGf]],()=>pinzaC(T,m,rt,L+.0300,.0050,true));nuezD(T,mul(m,MX(L,0,-NZD,0,-Math.PI/2)),.0060,.0050)});
 // tubo con el hilo de cobre, papel de aluminio y esfera interior
 const y0=yc+R-.0050;T.add(lathe([[.0014,y0],[rt,y0],[rt,yt],[.0014,yt],[.0014,y0]],.0005,30,{cell:.02}),efVi).add(lathe([[rt+.0002,y0+.0006],[rt+.0008,y0+.0006],[rt+.0008,y0+.0680],[rt+.0002,y0+.0684]],.0002,40,{cell:.0016}),efAl);
 T.add(tube([[0,yc+r1,0],[.0003,yc+.0400,.0002],[0,y0,0],[-.0006,y0+.05,.0004],[.0006,y0+.10,-.0003],[-.0003,y0+.14,.0004],[0,yt,0],[.0006,yt+.0060,.0004],[.0060,yt+.0110,.0040],[.0150,yt+.0050,.0100],[.0210,yt-.0200,.0140],[.0225,yt-.0480,.0150],[.0220,yt-.0590,.0150]],.00028,150,6),efCu);
 T.add(new THREE.SphereGeometry(r1,40,28),efCr,MX(0,yc,0));
 // pinza que une el papel con la tierra
 const cf=cocoE(C,MX(0,y0+.0440,0),'t',-90);C.done();
 // el hilo, enrollado en la espiga de la clavija verde
 T.add(tube(Array.from({length:49},(_,i)=>{const a=i/12*2*Math.PI;return [.0220+.0023*Math.cos(a),yt-.0590-.0005*i/12*1.6,.0150+.0023*Math.sin(a)]}),.00028,120,6),efCu);T.done();
 // los hemisferios van aparte, para poder verlos por dentro
 const H=(mt,g)=>{const b=new Cuerpo(g);if(mt===efMa)b.add(new THREE.TorusGeometry(R-.0044,.0021,6,72,2*Math.PI-.52),M.blk2,MX(0,yc,0,0,Math.PI/2,Math.PI/2+.26));G_HEM.forEach((L,i)=>L.forEach((q,n)=>b.add(q,mt!==efMa||!n?mt:n>1?efMi:efMb,mul(hemM(i),MX(0,yc,0),MX(0,0,0,0,0,(i?-1:1)*Math.PI/2)))));b.done();return b},ga=new THREE.Group(),gb=new THREE.Group();O.g.add(ga,gb);O.H=H(efMa,ga);O.HT=H(efMt,gb);gb.visible=false;O.abre=v=>{if(gb.visible===!!v)return;gb.visible=!!v;ga.visible=!v};
 O.gira=(a,b)=>{g.rotation.y=a;gc.rotation.y=b;for(const q of[g,gc])q.updateMatrixWorld(true);O.WT=O.W.clone().multiply(g.matrix);O.WC=O.W.clone().multiply(gc.matrix)};O.re.push(()=>O.gira(g.rotation.y,gc.rotation.y));
 // dónde se engancha la espiga del cable de alta tensión, junto a la pinza, y por dónde sale el cable del papel
 O.top=()=>hacia(O.WT,.0220,yt-.0590,.0150);O.cf=()=>enM(O.WC,cf);O.cen=()=>hacia(O.W,0,yc,0);O.r=R;O.y=yc;
 // a qué distancia del centro queda la chapa hacia el acimut f, a la altura del centro: cada mitad está algo corrida (HMG)
 O.rd=f=>{const c=hacia(hemM(Math.sin(f)<0?0:1),0,yc,0),d=c.x*Math.sin(f)+c.z*Math.cos(f),y=c.y-yc;return d+Math.sqrt(d*d-c.x*c.x-c.z*c.z-y*y+R*R)};return O}
/* ================= clavija suelta, que se lleva en la mano ================= */
// O.pon(m): matriz de la clavija (el eje z sale de la espiga hacia el cable); la punta de la espiga queda ESPL más allá
function puntaS(k,c,a){const O=apa(k),B=O.B=new Cuerpo(O.g),e=clav(B,MX(),c,a);espiga(B,MX());if(c==='t')barrasT(B,MX());B.done();O.pon=m=>{m.decompose(O.g.position,O.g.quaternion,O.g.scale);O.g.updateMatrixWorld(true);O.W.copy(O.g.matrixWorld)};O.cab=()=>O.sal(e);O.e=e;return O}

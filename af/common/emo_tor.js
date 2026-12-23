/* ================= balanza de torsión en su soporte, y espiras que se cuelgan de ella ================= */
// Las de la foto de la ficha. Marco propio de la balanza: el hilo es el eje y y pasa por el origen; la mesa, y = 0; z, delante; la barra va según x. Usa emo_apa.js, emo_rc.js (hexG, crTra) y phy.js (varilla cuadrada)
// R, hd, yd: radio, altura y base del tambor de la escala; y0, y1: extremos de la caja; yb: barra; L: brazo; yh: base del portaespiras; ym: varilla de abajo; hx: dónde llegan a ella los hilos; ga: giro del tambor por cada 0,1 mN·m; px, pz: varilla del soporte
const TB={R:.0830,hd:.0350,yd:.6060,y0:.4430,y1:.6040,yb:.5060,L:.1080,yh:.3065,ym:.3205,hx:.0860,ga:33*DEG,px:.0240,pz:-.2500,zs:.0143,fm:6*DEG,gi:.46};
const TBK=1e-4/TB.ga; // par por radián de giro del hilo (N·m)
const toGri=mat('#6f7f7b',.46,.03,{grain:.000040,gs:.018,cloud:.22,scr:.28,wear:.35,wcol:'#a4afac',id:'tog'}),toAla=mat('#c3c8c5',.46,.05,{grain:.000030,gs:.018,cloud:.22,scr:.25,id:'toa'}),toBla=mat('#f1f0ea',.38,0,{grain:.000014,gs:.020,cloud:.16,scr:.22,id:'tob'}),toNar=mat('#e0521b',.38,0,{grain:.000012,gs:.018,cloud:.2,scr:.15,id:'ton'}),toPla=mat('#dfe1e2',.26,.92,{cloud:.25,scr:.35,id:'top'}),toHil=mat('#e4e4e0',.30,.75,{cloud:.25,scr:.20,dust:.02,id:'toh'});
// polígono con las esquinas redondeadas: [[x, y, r (mm)]…]
const poliR=P=>{const s=new THREE.Shape(),n=P.length;P.forEach((p,i)=>{const a=P[(i+n-1)%n],d=P[(i+1)%n],t=u=>{const l=Math.hypot(u[0]-p[0],u[1]-p[1]),k=Math.min(p[2]||.01,l*.48)/l;return [mm(p[0]+(u[0]-p[0])*k),mm(p[1]+(u[1]-p[1])*k)]},A=t(a),C=t(d);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(mm(p[0]),mm(p[1]),...C)});s.closePath();return s};
const extR=(s,t,b,n=2,k=5)=>crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:n,curveSegments:k}).translate(0,0,b),36);
// línea que da vueltas alrededor de la curva c, a la distancia a y con el paso p (metros); f: fase. ab: hasta dónde (0…1) viene de otro sitio (q0)
const torc=(c,a,p,f,n=90,ab=0,q0=null)=>{const L=c.getLength(),P=[],T=V3(),N1=V3(),N2=V3(),U=V3(.13,.99,.07);for(let i=0;i<=n;i++){const t=i/n,q=c.getPointAt(t),g=f+TAU*t*L/p;c.getTangentAt(t,T);N1.copy(U).cross(T).normalize();N2.copy(T).cross(N1);q.addScaledVector(N1,a*Math.cos(g)).addScaledVector(N2,a*Math.sin(g));if(q0&&t<ab)q.lerp(q0.clone().add(V3(0,-.010*Math.sqrt(t/ab),0)),1-sst(0,ab,t));P.push(q)}return new THREE.CatmullRomCurve3(P,false,'centripetal')};
/* ----- tambor: escala de 0 a 1 mN·m, 33° cada décima y diez partes en cada una. Las rayas cuelgan del canto de arriba y las cifras van debajo; arriba, la misma escala alrededor del borde ----- */
const NUMDE='float numd(vec2 q,float k){float a=floor(k/10.+.001),b=mod(floor(k+.5),10.);vec2 c=q-vec2(0.,.235);float d=clamp((.085-length(c))/max(fwidth(q.x),1e-4)+.5,0.,1.),t=clamp((.045-abs(c.x+.02-c.y*.35))/max(fwidth(q.x),1e-4)+.5,0.,1.)*step(-.19,c.y)*step(c.y,0.);return glyph(q+vec2(ADV+.10,0.),a)+max(glyph(q-vec2(.10,0.),b),max(d,t));}';
const toEsc=mat('#f3f2ec',.36,0,{cloud:.14,scr:.24,id:'toe',uniforms:uD,head:GLSL_NUM+NUMDE,frag:`{float R=${(TB.R*1000).toFixed(1)},K=${(TB.ga/DEG/10).toFixed(4)},A=atan(vOP.x,vOP.z)*57.29578;if(A<-14.)A+=360.;float v=A/K,ma=R*K*.0174533,px,q,I=0.;
 if(abs(vON.y)<.5){vec2 p=vec2(v*ma,(${(TB.yd+TB.hd).toFixed(4)}-vOP.y)*1000.);vec2 fw=vec2(length(vec2(dFdx(vOP.x)+dFdx(vOP.z),dFdy(vOP.x)+dFdy(vOP.z)))*1000.,fwidth(p.y));px=max(max(length(vec2(length(dFdx(vOP.xz)),length(dFdy(vOP.xz))))*1000.,fw.y),1e-4);q=p.y;float on=step(-3.4,v)*step(v,103.4)*step(.9,q);
  float a=tick(p.x,ma,.24,px)*step(q,8.2),b=tick(p.x,5.*ma,.36,px)*step(q,12.),c=tick(p.x,10.*ma,.52,px)*step(q,15.);I=max(a,max(b,c))*on;float k=floor(v/10.+.5),h=7.6;vec2 g=vec2((p.x-10.*ma*k)/h,(26.6-q)/h);I=max(I,step(-.5,k)*step(k,10.5)*(k<.5?num(g,0.):numd(g,k)));}
 else if(vON.y>.5){float r=length(vOP.xz)*1000.,s=(v-floor(v/10.+.5)*10.)*r*K*.0174533,sm=(v-floor(v+.5))*r*K*.0174533,s5=(v-floor(v/5.+.5)*5.)*r*K*.0174533;px=max(length(vec2(length(dFdx(vOP.xz)),length(dFdy(vOP.xz))))*1000.,1e-4);float on=step(-3.4,v)*step(v,103.4)*step(r,R-1.6);
  I=max(box(sm,.20,px)*step(R-5.4,r),max(box(s5,.28,px)*step(R-7.4,r),box(s,.40,px)*step(R-9.4,r)))*on;float k=floor(v/10.+.5),h=6.2;vec2 g=vec2(s/h,(r-(R-18.))/h);g=vec2(g.x,g.y);I=max(I,step(-.5,k)*step(k,10.5)*(k<.5?num(vec2(g.x,1.-g.y),0.):numd(vec2(g.x,1.-g.y),k)));}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.020,.021,.024),clamp(I,0.,1.));}`});
/* ----- trípode de fundición con tres brazos y pies regulables; el agujero, cuadrado ----- */
const TRA=.1270,G_TRT=(()=>{const P=[];for(let k=0;k<3;k++){const t=k*TAU/3,c=Math.cos(t),s=Math.sin(t);for(const [x,y,r] of[[50,-17,15],[108,-17.5,10],[126,-11,9],[126,11,9],[108,17.5,10],[50,17,15]])P.push([x*c-y*s,x*s+y*c,r])}const s=poliR(P),h=new THREE.Path();for(const [i,[x,y]] of[[-6.3,-6.3],[-6.3,6.3],[6.3,6.3],[6.3,-6.3]].entries())i?h.lineTo(mm(x),mm(y)):h.moveTo(mm(x),mm(y));h.closePath();s.holes.push(h);const b=.0052;return crease(new THREE.ExtrudeGeometry(s,{depth:.0300-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:4,curveSegments:7}).translate(0,0,b),40)})();
const G_PIR=lathe([[0,.0004],[.0165,.0004],[.0178,.0018],[.0178,.0062],[.0186,.0072],[.0186,.0136],[.0172,.0156],[.0120,.0172],[.0100,.0190],[0,.0190]],.0009,80,{mod:KN(36,.030),r0:.0180});
// tornillo de cabeza de pala, gris claro: el eje y sale hacia fuera; L: hasta dónde llega el vástago
const palaE=(B,m,L)=>B.add(cyl(.0042,0,L,.0004,20,{cell:.0010}),M.nik,m).add(lathe([[0,L-.0010],[.0062,L-.0010],[.0068,L+.0040],[.0056,L+.0060],[0,L+.0060]],.0008,26),toAla,m).add(rbox(.0064,.0250,.0170,.0026,.007,3),toAla,mul(m,MX(0,L+.0160,0)));
// mordaza: el eje z de m es el de la varilla que sujeta; el tornillo entra desde +x
const mordE=(B,m,L=.0300)=>{B.add(G_JAW,toGri,m);palaE(B,mul(m,MX(.0066,-.0002,0,0,0,-Math.PI/2)),L);return B};
// nuez en cruz para la varilla vertical del soporte: la otra, horizontal según z, pasa a dx de ella
function nuezE(B,x,y,z,dx){const s=Math.sign(dx);B.push(MX(x,y,z));mordE(B,mul(MX(0,.0004,0,-Math.PI/2,0),MX(0,0,0,0,0,s>0?Math.PI/2:-Math.PI/2)));mordE(B,MX(dx,0,0,0,0,s>0?Math.PI*.5:Math.PI*.5));B.add(rbox(Math.max(.006,Math.abs(dx)-.014),.0250,.0260,.002,.01),toGri,MX(dx/2,-.001,0));B.pop();return B}
/* ----- la balanza. O.D: tambor con su mando; O.C: mando del cero; O.B2: lo que gira con la barra (barra, varilla en U, portaespiras); O.H: la parte del portaespiras que se orienta ----- */
function balanza(k,o={}){const O=apa(k),B=O.B=new Cuerpo(O.g),{R,hd,yd,y0,y1,yb,L,yh,ym,px,pz,zs}=TB,h=y1-y0,yc=(y0+y1)/2;
 // caja en U, abierta por delante; las paredes tienen una muesca por la que pasa la barra
 B.add(rbox(.0540,h,.0022,.0006,.03),toGri,MX(0,yc,-.0220));{const Y=v=>(v-yc)*1000,g=extR(poliR([[-22,Y(y0),.6],[19,Y(y0),2],[19,Y(yb-.0150),1.5],[-5,Y(yb-.0150),1.5],[-5,Y(yb+.0160),1.5],[14,Y(yb+.0160),1.5],[14,Y(y1),.6],[-22,Y(y1),.6]]),.0022,.0004,1,3);for(const s of[-1,1])B.add(g,toGri,mul(MX(s*.0259+.0011,yc,0),MX(0,0,0,0,-Math.PI/2)))}
 B.add(rbox(.0540,.0030,.0400,.0006,.02),toGri,MX(0,y1+.0002,-.0020)).add(cyl(.0165,y1,yd-.0002,.0003,40),M.nik);
 // taco de abajo, con el portahilo; hilo; señal fija
 B.add(rbox(.0490,.0240,.0340,.0010,.01),M.pla,MX(0,y0+.0140,-.0020)).add(lathe([[0,y0+.0255],[.0052,y0+.0255],[.0052,y0+.0310],[.0030,y0+.0350],[0,y0+.0350]],.0005,26),M.nik).add(cyl(.0005,y0+.0340,yb,.0001,8,{cell:.05}),M.ste).add(cyl(.0010,yb,yd,.0002,12,{cell:.05}),toPla);
 for(const s of[-1,1])tornC(B,mul(MX(s*.0190,y0+.0140,.0151),AZ),.0022,'cruz',M.nik,s*.5);
 B.add(rbox(.0136,.0092,.0014,.0003,.01),M.wht,MX(0,yb-.0137,zs-.0007)).add(rbox(.0190,.0026,.0018,.0003,.01),toGri,MX(.0160,yb-.0166,zs-.0016)).add(rbox(.00050,.0050,.0002,.00005,.01,1),M.blk2,MX(0,yb-.0116,zs+.00004));
 // índice de la escala: lámina transparente con un hilo rojo, sujeta por debajo; mira hacia el alumno (gi: su giro respecto al frente de la caja)
 B.push(MX(0,0,0,0,TB.gi));B.add(rbox(.0080,.0018,R-.0120,.0005,.02),toGri,MX(0,yd-.0021,.0120+(R-.0120)/2+.0014)).add(rbox(.0120,hd+.0036,.0012,.0004,.02),crTra,MX(0,yd+hd/2-.0012,R+.0026)).add(rbox(.0120,.0034,.0018,.0004,.01),toGri,MX(0,yd-.0021,R+.0026)).add(rbox(.00032,hd+.0010,.00016,.00005,.03,1),toRoj,MX(0,yd+hd/2,R+.0019));B.pop();
 // soporte: trípode, varilla cuadrada, brazo de la balanza y varilla de los bornes, con sus nueces
 {const m=MX(px,0,pz,0,o.tri||0);B.push(m);B.add(G_TRT,toGri,MX(0,.0180,0,-Math.PI/2));for(let i=0;i<3;i++){const t=i*TAU/3,x=.1100*Math.cos(t),z=-.1100*Math.sin(t);B.add(G_PIR,M.pla,MX(x,0,z)).add(cyl(.0046,.0170,.0520,.0006,18),M.nik,MX(x,0,z)).add(cyl(.0074,.0466,.0486,.0004,24),M.nik,MX(x,0,z))}palaE(B,mul(MX(0,.0330,0,0,Math.PI/3),MX(0,0,0,0,0,-Math.PI/2)),.0560);B.pop()}
 rodQ(B,px,pz,.0186,.6620,toPla);const y2=y1-.0220,y3=.4700,x3=px+.0240;B.add(cyl(.0050,.0232,-pz+.0260,.0008,22,{cell:.03}),M.ste,mul(MX(0,y2,0),MX(0,0,0,-Math.PI/2))).add(cyl(.0085,.0231,.0310,.0008,26),toGri,mul(MX(0,y2,0),MX(0,0,0,-Math.PI/2)));nuezE(B,px,y2,pz,-px);
 B.add(cyl(.0050,.0290,-pz+.0300,.0008,22,{cell:.03}),M.nik,mul(MX(x3,y3,0),MX(0,0,0,-Math.PI/2)));nuezE(B,px,y3,pz,x3-px);
 // bornes: dos columnas de níquel sobre la varilla, aisladas de ella; las clavijas entran por arriba y los hilos salen por abajo
 O.cl={};O.hi=[];for(const [j,z] of[['a',-.0440],['b',-.0700]]){B.add(cyl(.0074,-.0060,.0060,.0006,26),M.pla,mul(MX(x3,y3,z),AZ)).add(lathe([[0,-.0270],[.0036,-.0270],[.0036,-.0110],[.0050,-.0090],[.0050,.0200],[.0044,.0208],[.0021,.0208],[.0021,.0150],[0,.0150]],.0004,28),M.nik,MX(x3,y3,z)).add(G_HQN,M.blk2,MX(x3,y3+.0206,z)).add(cyl(.0024,.0050,.0098,.0005,16),M.nik,mul(MX(x3,y3+.0120,z),MX(0,0,0,0,0,-Math.PI/2)));
  const c=(o.cl||{})[j];if(c)O.cl[j]=clav(B,mul(MX(x3,y3+.0208,z,-Math.PI/2)),c[0],c[1]);O.hi.push(V3(x3,y3-.0271,z))}
 B.done();
 // tambor y su mando
 {const g=new THREE.Group();O.g.add(g);O.gd=g;const D=O.D=new Cuerpo(g);D.add(lathe([[0,yd],[R-.0010,yd],[R,yd+.0010],[R,yd+hd-.0012],[R-.0012,yd+hd],[0,yd+hd]],.0008,160,{cell:.006}),toEsc).add(lathe([[0,yd+hd-.0002],[.0225,yd+hd-.0002],[.0212,yd+hd+.0270],[.0200,yd+hd+.0285],[0,yd+hd+.0285]],.0012,72,{mod:KN(36,.020),r0:.0218}),toBla).add(cyl(.0030,yd+hd+.0280,yd+hd+.0290,.0003,20),M.nik);
  rotCil(D,R+.00006,.0300,.0070,16,(x,W,H)=>{x.fillStyle='#17191b';tx(x,'mN·m',W/2,5.4,5.6,'center',700)},'toU',MX(0,yd+.0052,0,0,TB.ga*.50));rotCil(D,R+.00006,.0300,.0070,16,(x,W,H)=>{x.fillStyle='#17191b';tx(x,'mN·m',W/2,5.4,5.6,'center',700)},'toU2',MX(0,yd+.0052,0,0,TB.ga*3.5));D.done()}
 // mando del cero, debajo de la caja
 {const g=new THREE.Group();O.g.add(g);O.gc=g;const C=O.C=new Cuerpo(g);C.add(lathe([[0,y0-.0245],[.0205,y0-.0245],[.0215,y0-.0230],[.0215,y0-.0050],[.0205,y0-.0036],[0,y0-.0036]],.0010,60,{mod:KN(40,.022),r0:.0212}),toBla).add(cyl(.0060,y0-.0040,y0+.0030,.0004,24),M.nik).add(rbox(.0014,.0140,.0006,.0002,.01),M.pla,MX(0,y0-.0135,.0214));C.done()}
 // lo que gira con el hilo
 {const g=new THREE.Group();O.g.add(g);O.gb=g;const N=O.B2=new Cuerpo(g);N.add(rbox(.0120,.0100,.0170,.0008,.006),M.pla,MX(0,yb+.0050,.0032)).add(rbox(L*2-.0060,.0056,.0018,.0003,.03),M.pla,MX(0,yb+.0034,zs-.0040)).add(rbox(L*2-.0100,.0098,.0016,.0003,.03),toPla,MX(0,yb-.0030,zs-.0008)).add(rbox(.00050,.0090,.0002,.00005,.01,1),M.blk2,MX(0,yb-.0031,zs+.00004)).add(rbox(.0060,.0040,.0060,.0005,.006),M.pla,MX(0,yb+.0030,zs-.0040));
  for(const s of[-1,1])tornC(N,mul(MX(s*.0034,yb+.0066,.0118),AZ),.0017,'cruz',M.nik,s);
  for(const s of[-1,1]){N.add(rbox(.0110,.0270,.0200,.0012,.008),M.pla,MX(s*L,yb+.0010,.0044)).add(cyl(.0074,.0055,.0130,.0009,30,{mod:KN(24,.03),r0:.0070}),toAla,mul(MX(s*L,yb+.0070,.0040),MX(0,0,0,0,0,-s*Math.PI/2)))}
  // varilla negra en U: baja de los dos extremos y pasa por el portaespiras
  const r=.0170,P=[[-L,yb-.0110,0],[-L,yb-.0500,0],[-L,(yb+ym)/2,0],[-L,ym+r+.0100,0]];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;P.push([-L+r-r*Math.cos(a),ym+r-r*Math.sin(a),0])}P.push([-L/2,ym,0],[0,ym,0]);const Q=P.slice(0,-1).reverse().map(p=>[-p[0],p[1],p[2]]);N.add(tube(P.concat(Q),.00125,170,10),M.pla);
  // los dos hilos de la espira, torcidos, van por encima de la varilla y entran por arriba en el portaespiras
  {const c=new THREE.CatmullRomCurve3([[TB.hx,ym+.0040,0],[TB.hx-.012,ym+.0033,0],[.050,ym+.0031,0],[.026,ym+.0034,0],[.0175,ym+.0062,0],[.0120,ym+.0120,.0004],[.0060,ym+.0128,.0008],[.0026,ym+.0100,.0006],[.0020,ym+.0060,.0004]].map(q=>V3(...q)),false,'centripetal');for(const [f,k] of[[0,'r'],[Math.PI,'k']])N.add(new THREE.TubeGeometry(torc(c,.0009,.0090,f,110),200,.00075,6,false),CLC[k][1])}
  // portaespiras: el casquillo de arriba, fijo a la varilla, lleva marcas cada 15°
  N.add(lathe([[0,ym-.0040],[.0140,ym-.0040],[.0140,ym+.0060],[.0130,ym+.0070],[0,ym+.0070]],.0007,50),toNar);for(let i=-6;i<=6;i++){const a=i*15*DEG;N.add(rbox(i%3?.0005:.0008,i%3?.0036:.0056,.0003,.0001,.01,1),M.wht,mul(MX(0,ym-.0040+(i%3?.0018:.0028),0,0,a),MX(0,0,.0140)))}
  N.done()}
 {const g=new THREE.Group();O.gb.add(g);g.position.y=yh;O.gh=g;const H=O.H=new Cuerpo(g);H.add(lathe([[0,0],[.0132,0],[.0140,.0008],[.0140,.0096],[0,.0096]],.0006,50),toNar).add(rbox(.0009,.0090,.0004,.0001,.01,1),M.wht,MX(0,.0050,.0140));for(const s of[-1,1])H.add(ring(.0016,.0027,-.0003,.0040,.0002,20),M.nik,MX(s*CN6.zi,0,0)).add(G_HQN,M.blk2,mul(MX(s*CN6.zi,-.00032,0,Math.PI),new THREE.Matrix4().makeScale(.75,1,.75)));H.done()}
 // T: lectura (N·m); c: giro del mando del cero; f: giro de la barra; a: ángulo entre la normal de la espira y el eje de las bobinas. Los tres giros, en el mismo sentido: el tambor empuja la barra hacia ángulos mayores
 O.lee=T=>{O.gd.rotation.y=TB.gi-T/1e-4*TB.ga};O.cero=c=>{O.gc.rotation.y=c};O.gira=f=>{O.gb.rotation.y=-f};O.orienta=a=>{O.gh.rotation.y=Math.PI/2-a};O.lee(0);O.orienta(0);
 O.cen=()=>hacia(O.W,0,yb,0);
 // punto del tambor bajo el índice y punto de la señal, con la dirección desde la que se miran
 O.ind=()=>({c:hacia(O.W,R*Math.sin(TB.gi),yd+hd/2,R*Math.cos(TB.gi)),n:rumbo(O.W,Math.sin(TB.gi),0,Math.cos(TB.gi))});O.sen=()=>({c:hacia(O.W,0,yb-.0080,zs),n:rumbo(O.W,0,0,1)});
 O.W2=()=>mul(O.W,new THREE.Matrix4().makeRotationY(O.gb.rotation.y));return O}
const toRoj=mat('#d2201c',.40,0,{id:'tor'});
/* ----- espiras de hilo plateado con su clavija de dos patas. Marco propio: el plano de la base del portaespiras; las patas, hacia +y y según x; el plano de la espira es el yz ----- */
const ESP=[{n:3,d:.120},{n:2,d:.120},{n:1,d:.120},{n:1,d:.085},{n:1,d:.060}],ESR=.00095,ESB=.0135,ESY=d=>-(ESB+.0050+d/2); // centro de la espira
function espiraE(k,i){const O=apa(k),B=O.B=new Cuerpo(O.g),{n,d}=ESP[i],R=d/2,yc=ESY(d),e=.0022;B.add(rbox(.0300,.0120,.0085,.0012,.007,3),ME.neg,MX(0,-ESB+.0060,0));for(const s of[-1,1])B.add(lathe([[0,-.0020],[.0014,-.0020],[.0014,.0076],[.0010,.0090],[0,.0090]],.0003,16),M.nik,MX(s*CN6.zi,0,0));
 // n vueltas, una al lado de otra; por arriba se abren para entrar en la clavija
 const ab=.0045/R;for(let j=0;j<n;j++){const x=(j-(n-1)/2)*e,P=[];for(let q=0;q<=64;q++){const a=ab+(TAU-2*ab)*q/64;P.push([x,yc+R*Math.cos(a),R*Math.sin(a)])}P.unshift([x*.6,-ESB-.0004,.0026],[x*.9,-ESB-.0028,.0034]);P.push([x*.9,-ESB-.0028,-.0034],[x*.6,-ESB-.0004,-.0026]);B.add(tube(P,ESR,n>1?150:140,9),toHil)}
 if(d>.1)for(const s of[-1,1])B.add(rbox(Math.max(.0062,n*e+.0036),.0100,.0056,.0008,.006),ME.neg,MX(0,yc,s*R));B.done();O.i=i;O.R=R;O.c=-yc;
 // de pie en la mesa: se apoya en la punta de las dos patas y en la parte baja del aro. (x, z): dónde; a: hacia dónde apuntan las patas
 O.pie=(x,z,a)=>{const r=R+ESR,l=O.c+.0090,b=Math.asin(-r/l);return mul(MX(x,r+.0007,z,0,a),MX(0,0,0,Math.PI/2-b),MX(0,O.c,0))};return O}

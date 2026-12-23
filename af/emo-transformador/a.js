/* ================= el montaje de la ficha ================= */
// Fuente de tomas, reóstato, amperímetro 1 y bobina primaria, en serie; las dos bobinas van en el mismo núcleo; el conmutador lleva al voltímetro la tensión de una bobina o de la otra; en la parte II el amperímetro 2 cierra el secundario
/* ----- transformador de tomas ----- */
const TOMAS=[2,4,6,8,10,12,14],tomA=i=>-135+45*i,FU={W:.2250,H:.1680,D:.2000,sel:[-.0180,.0960],dis:[.0700,.1120]},FUJ={p:[.0420,.0560],n:[.0420,.0330],a:[.0780,.0560],b:[.0780,.0330]};
const SRC=apa('src'),FUM=cajaM(0,0,0,.10);{const B=SRC.B=new Cuerpo(SRC.g),{W,H,D,sel,dis}=FU,Q=(x,y,z=0)=>MX(x,y,z);B.push(FUM);cajaAZ(B,W,H,D);espaldaPH(B,W,H,D,-.0600,.0450,['Transformador de tomas','230 V ∼  50/60 Hz','Fusible  T 0,63 A','2 … 14 V ∼ / 5 A · 70 VA'],'src');tomaRed(SRC,B,FUM,D,-.0600,.0450);
 // siete topes negros alrededor del selector
 for(let i=0;i<7;i++){const a=tomA(i)*DEG;B.add(lathe([[0,0],[.0040,0],[.0040,.0030],[.0032,.0042],[0,.0042]],.0006,26),ME.neg,mul(Q(sel[0]+.0245*Math.sin(a),sel[1]+.0245*Math.cos(a)),AZ)).add(cyl(.0014,.0040,.0045,.0002,12),M.nik,mul(Q(sel[0]+.0245*Math.sin(a),sel[1]+.0245*Math.cos(a)),AZ))}
 B.add(ring(.0046,.0074,0,.0040,.0008,32),ME.neg,mul(Q(...dis),AZ));
 for(const [k,[x,y]] of Object.entries(FUJ))hemb(B,Q(x,y),k==='p'?'r':k==='n'?'b':'k');
 SRC.cl={a:enM(FUM,clav(B,Q(...FUJ.a,.0016),'r',-110)),b:enM(FUM,clav(B,Q(...FUJ.b,.0016),'b',-80))};
 frenteAZ(B,W,H,(x,X,Y)=>{tx(x,'Transformador de tomas',X(-97),Y(149),5.6,'left',700);TOMAS.forEach((v,i)=>{const a=tomA(i)*DEG;tx(x,String(v),X(sel[0]*1000+34*Math.sin(a)),Y(sel[1]*1000+34*Math.cos(a)-1.8),5,'center',700)});tx(x,'V ∼',X(sel[0]*1000),Y(56),5,'center',700);
  tx(x,'Disyuntor 5 A',X(70),Y(123.5),3.8);tx(x,'máx. 70 VA',X(60),Y(82),3.8);tx(x,'⎓  5 A',X(42),Y(72),4.2,'center',700);tx(x,'∼  5 A',X(78),Y(72),4.2,'center',700);tx(x,'+',X(30.5),Y(54.2),5.4,'center',700);tx(x,'−',X(30.5),Y(31.2),5.4,'center',700)},'src');
 B.pop();pieAZ(B,FUM,W,.10,D);B.done();
 // selector: maneta negra con los dos extremos redondos y una raya blanca en la punta que señala la toma
 const g0=new THREE.Group(),g=new THREE.Group();SRC.g.add(g0);g0.applyMatrix4(mul(FUM,Q(...sel)));g0.add(g);SRC.sel=g;const S=SRC.S=new Cuerpo(g),s=new THREE.Shape(),L1=.0190,r=.0056;s.absarc(0,L1-r,r,0,Math.PI,false);s.quadraticCurveTo(-.0042,0,-r,-(L1-r));s.absarc(0,-(L1-r),r,Math.PI,2*Math.PI,false);s.quadraticCurveTo(.0042,0,r,L1-r);const b=.0016;S.add(cyl(.0090,0,.0048,.0006,34),ME.neg,AZ).add(crease(new THREE.ExtrudeGeometry(s,{depth:.0120-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:12}).translate(0,0,.0044+b),40),ME.neg).add(rbox(.0014,.0076,.0006,.0002,.01),M.wht,Q(0,.0138,.0165));S.done();
 // botón del disyuntor: sale hacia fuera cuando salta
 const p0=new THREE.Group(),p=new THREE.Group();SRC.g.add(p0);p0.applyMatrix4(mul(FUM,Q(...dis)));p0.add(p);SRC.dis=p;const T=SRC.T=new Cuerpo(p);T.add(lathe([[0,-.004],[.0043,-.004],[.0043,.0052],[.0034,.0062],[0,.0062]],.0008,30),ME.neg,AZ);T.done();
 SRC.pon=(i,sal)=>{g.rotation.z=-tomA(i)*DEG;p.position.z=sal?.0034:0};SRC.N=()=>rumbo(mul(SRC.W,FUM),0,0,1);SRC.ang=pt=>{const m=mul(SRC.W,FUM,Q(...sel)),I=new THREE.Matrix4();if(I.invert)I.copy(m).invert();else I.getInverse(m);const q=pt.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]}}
/* ----- reóstato y polímetros ----- */
const RHE=reostato({k:'rhe',R:10,I:'5,7 A',n:120,cl:{w:['r',10],e:['r',-60]}});
const A1=polimetro({k:'a1',col:'am',pos:'ACA10',cl:{'10A':['r',-100],COM:['r',-70]}}),A2=polimetro({k:'a2',col:'ve',pos:'ACA10',quita:1,cl:{'10A':['g',-100],COM:['g',-80]}}),VM=polimetro({k:'vm',col:'az',pos:'ACV20',cl:{V:['y',-80],COM:['k',-100]}});
/* ----- núcleo con las dos bobinas ----- */
const NUC=apa('nuc'),YC1=NU.bh+NU.ch,YYU=YC1+.0012;{const B=NUC.B=new Cuerpo(NUC.g);nucleoU(B,YYU-.0001);bobT(B,-NU.ex,NU.bh+.0001,1);bobT(B,NU.ex,NU.bh+.0001,2);yugo(B,YYU);mordY(B,YYU+NU.a);B.done()}
// clavijas de cada bobina: dos en la toma elegida y dos en el cero, enchufadas una en otra. ta, tb: las de la toma; ba, bb: las del cero
const CLB=[0,1].map(s=>{const G=new THREE.Group(),Z=new THREE.Group();NUC.g.add(G,Z);const B=new Cuerpo(G),C=new Cuerpo(Z),m=MX(0,0,.0026),z=NU.cd/2+.0002,x0=(s?1:-1)*NU.ex,e={},[c1,c2,c3,c4]=s?['y','g','k','g']:['r','y','b','k'],[q1,q2,q3,q4]=s?[-105,-20,-100,-35]:[-150,-80,-140,-85];e.ta=clav(B,m,c1,q1);e.ba=clav(C,m,c3,q3);
 // la segunda clavija del secundario solo se pone cuando se cierra con el amperímetro 2
 const G2=s?new THREE.Group():null,Z2=s?new THREE.Group():null;if(s){G.add(G2);Z.add(Z2)}const B2=s?new Cuerpo(G2):B,C2=s?new Cuerpo(Z2):C;e.tb=clav(B2,e.ta.m,c2,q2);e.bb=clav(C2,e.ba.m,c4,q4);B.done();C.done();if(s){B2.done();C2.done()}Z.position.set(x0+tapXY(0)[0],NU.bh+tapXY(0)[1],z);
 return {G,Z,G2,Z2,e,B:[B,C].concat(s?[B2,C2]:[]),pon(i){G.position.set(x0+tapXY(i)[0],NU.bh+tapXY(i)[1],z)},sal(k){const g=k[0]==='t'?G:Z,m=mul(NUC.W,MX(g.position.x,g.position.y,g.position.z));return {p:e[k].p.clone().applyMatrix4(m),d:e[k].d.clone().transformDirection(m),c:e[k].c}}}});
/* ----- conmutador doble: las dos palancas se mueven a la vez y llevan al voltímetro el primario o el secundario ----- */
const CM={w:.1300,h:.0460,d:.0980,zb:-.0310,zf:.0310,i1:-.0465,i2:-.0155,i3:.0155,i4:.0465,ca:-.0310,cb:.0310},SWB=apa('sw');{const B=SWB.B=new Cuerpo(SWB.g),{w,h,d,zb,zf}=CM;cajaB(B,w,h,d);
 cajaR(B,w,h,d,(x,X,Y)=>{x.lineWidth=2.6;const L=P=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));x.stroke()};for(const [c,a,b] of[['ca','i1','i2'],['cb','i3','i4']]){L([[CM[a]*1000,28],[CM[a]*1000,8],[CM[a]*1000+5,3]]);L([[CM[b]*1000,28],[CM[b]*1000,8],[CM[b]*1000-5,3]]);L([[CM[c]*1000,-28],[CM[c]*1000,-6]])}
  x.fillStyle='#17191b';for(const [k,t] of[['i1','V₁'],['i2','V₂'],['i3','V₁'],['i4','V₂']])tx(x,t,X(CM[k]*1000+(k==='i1'||k==='i3'?-9:9)),Y(13),5,'center',700);tx(x,'VOLTÍMETRO',X(0),Y(-37),4.2,'center',700)},'sw');
 SWB.cl={};for(const [k,c,a] of[['i1','y',115],['i2','y',75],['i3','k',105],['i4','k',70],['ca','y',-60],['cb','k',-50]]){const m=cajaH(CM[k],k[0]==='i'?zb:zf,h);hemb(B,m,'k');SWB.cl[k]=clav(B,mul(m,MX(0,0,.0016)),c,a)}
 for(const k of['ca','cb'])B.add(rbox(.0250,.0008,.0070,.0003,.01),M.blk2,MX(CM[k],h+.0001,0));B.done();
 const g=new THREE.Group();SWB.g.add(g);SWB.pal=g;const P=SWB.P=new Cuerpo(g);for(const k of['ca','cb'])pomoC(P,MX(CM[k],h,0));P.done()}
/* ================= los cables ================= */
// Rojo: de la fuente al reóstato, al amperímetro 1 y a la toma del primario; azul: del cero del primario a la fuente. Amarillo y negro: las tensiones, al conmutador y al voltímetro. Verde: el secundario, cerrado con el amperímetro 2
const HR=haz(SC,{R:['n',110]},{r:.0032}),HZ=haz(SC,{P1:['r'],P2:['r'],P3:['r',130],P4:['b',130],Y1:['y'],Y2:['y'],K1:['k'],K2:['k'],YV:['y'],KV:['k'],G1:['g',130],G2:['g',130]}),COR=corrientes(HZ,['P1','P2','P3','P4','G1','G2']);
/* ================= rótulos en la mesa ================= */
const RT={a1:mesaT(0,0,0,'INTENSIDAD DEL PRIMARIO','I₁, en amperios'),a2:mesaT(0,0,0,'INTENSIDAD DEL SECUNDARIO','I₂, en amperios'),vm:mesaT(0,0,0,'TENSIÓN','V₁ o V₂, según el conmutador')};
/* ================= flujo magnético en el núcleo (vista añadida) ================= */
const FLU=new THREE.Group();NUC.g.add(FLU);const LFL=[-.0085,-.0028,.0028,.0085].map(o=>{const x=NU.ex+o,y0=.0170-o,y1=YYU+NU.a/2+o,r=.0100+o*.6,P=[],arc=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a),0])}};arc(x-r,y1-r,0);arc(-x+r,y1-r,Math.PI/2);arc(-x+r,y0+r,Math.PI);arc(x-r,y0+r,1.5*Math.PI);return lineaB(FLU,P,{cerrada:true,n:160,r:.00075,flechas:Math.abs(o)>.005?[.10,.40,.60,.90]:[]})}),FLB=letra(FLU,'B',[-.0800,YYU+NU.a+.012,0]);FLU.visible=false;
/* ================= lo que se mueve ================= */
mueven();

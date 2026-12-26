/* ================= el montaje de la ficha ================= */
// Fuente, reóstato, amperímetro 1 y bobina primaria, en serie; las dos bobinas van en el mismo núcleo; el conmutador lleva al voltímetro la tensión de una bobina o de la otra; en la parte II el amperímetro 2 cierra el secundario
/* ----- fuente universal: se usa su salida de alterna, que se elige cambiando de toma el puente ----- */
const SRC=fuente({k:'src',ac:1,cl:{a:['r',-120],b:['b',-75]}});SRC.V.pon(0);SRC.A.pon(0);
/* ----- reóstato y polímetros ----- */
const RHE=reostato({k:'rhe',R:10,I:'5,7 A',n:120,cl:{w:['r',10],e:['r',-60]}});
const A1=polimetro({k:'a1',col:'am',pos:'ACA10',cl:{'10A':['r',-100],COM:['r',-70]}}),A2=polimetro({k:'a2',col:'ve',pos:'ACA10',quita:1,cl:{'10A':['g',-100],COM:['g',-80]}}),VM=polimetro({k:'vm',col:'az',pos:'ACV20',cl:{V:['y',-80],COM:['k',-100]}});
/* ----- núcleo con las dos bobinas ----- */
const NUC=apa('nuc'),YC1=NU.bh+NU.ch,YYU=YC1+.0012;{const B=NUC.B=new Cuerpo(NUC.g);nucleoU(B,YYU-.0001);bobT(B,-NU.ex,NU.bh+.0001,1);bobT(B,NU.ex,NU.bh+.0001,2);yugo(B,YYU);mordY(B,YYU+NU.a);B.done()}
// clavijas de cada bobina, enchufadas una en otra: dos en la hembrilla de arriba (ta, tb) y dos en la de abajo (ba, bb)
const CLB=[0,1].map(s=>{const G=new THREE.Group(),Z=new THREE.Group();NUC.g.add(G,Z);const B=new Cuerpo(G),C=new Cuerpo(Z),m=MX(0,0,.0033),z=NU.cd/2+.0002,x0=(s?1:-1)*NU.ex,e={},[c1,c2,c3,c4]=s?['y','g','k','g']:['r','y','b','k'],[q1,q2,q3,q4]=s?[-105,-20,-48,-70]:[-150,-80,-140,-28];e.ta=clav(B,m,c1,q1);e.ba=clav(C,m,c3,q3);
 // la segunda clavija del secundario solo se pone cuando se cierra con el amperímetro 2
 const G2=s?new THREE.Group():null,Z2=s?new THREE.Group():null;if(s){G.add(G2);Z.add(Z2)}const B2=s?new Cuerpo(G2):B,C2=s?new Cuerpo(Z2):C;e.tb=clav(B2,e.ta.m,c2,q2);e.bb=clav(C2,e.ba.m,c4,q4);B.done();C.done();if(s){B2.done();C2.done()}
 return {G,Z,G2,Z2,e,B:[B,C].concat(s?[B2,C2]:[]),pon(i){const [a,b]=TAPP[i],p=socXY(b),q=socXY(a);G.position.set(x0+p[0],NU.bh+p[1],z);Z.position.set(x0+q[0],NU.bh+q[1],z)},sal(k){const g=k[0]==='t'?G:Z,m=mul(NUC.W,MX(g.position.x,g.position.y,g.position.z));return {p:e[k].p.clone().applyMatrix4(m),d:e[k].d.clone().transformDirection(m),c:e[k].c}}}});
/* ----- conmutador doble: sus dos mandos giran a la vez y llevan al voltímetro el primario o el secundario ----- */
const CM={w:.1040,h:.0360,d:.1600,zb:-.0680,zf:.0660,zk:.0060,i1:-.0400,i2:-.0080,i3:.0080,i4:.0400,ca:-.0240,cb:.0240,zt:-.0130},SWB=apa('sw');{const B=SWB.B=new Cuerpo(SWB.g),{w,h,d,zb,zf,zk,zt}=CM;cajaAzul(B,w,h,d);
 cajaRz(B,w,h,d,(x,X,Y)=>{const m=v=>v*1000,L=P=>{x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](X(m(p[0])),Y(-m(p[1]))));x.stroke()};x.lineWidth=4.4;x.lineJoin='miter';for(const [c,a,b] of[['ca','i1','i2'],['cb','i3','i4']]){L([[CM[a],zb],[CM[a],zt],[CM[c]-.0075,zt]]);L([[CM[b],zb],[CM[b],zt],[CM[c]+.0075,zt]]);L([[CM[c],zk],[CM[c],zf]])}
  x.lineWidth=.55;L([[CM.ca,zt+.0040],[CM.cb,zt+.0040]]);L([[CM.ca,zt+.0052],[CM.cb,zt+.0052]]);
  for(const [k,t] of[['i1','V₁'],['i2','V₂'],['i3','V₁'],['i4','V₂']])tx(x,t,X(m(CM[k])),Y(-m(zt)-13.6),6.0,'center',700);tx(x,'250 V ∼  5 A',X(0),Y(74.4),2.9,'center',600);tx(x,'VOLTÍMETRO',X(0),Y(-76.4),4.2,'center',700)},'sw');
 SWB.cl={};for(const [k,c,a] of[['i1','y',84],['i2','y',62],['i3','k',104],['i4','k',40],['ca','y',-62],['cb','k',-50]]){const m=cajaH(CM[k],k[0]==='i'?zb:zf,h);hemb(B,m,'k');SWB.cl[k]=clav(B,mul(m,MX(0,0,.0016)),c,a)}
 B.done();
 const P=SWB.P=[];for(const k of['ca','cb']){const g=new THREE.Group();SWB.g.add(g);g.position.set(CM[k],h,zk);const C=new Cuerpo(g);pomoA(C);C.done();C.gr=g;P.push(C)}
 SWB.gira=v=>{for(const C of P)C.gr.rotation.y=-v*.62}}
/* ================= los cables ================= */
// Rojo: de la fuente al reóstato, al amperímetro 1 y a la toma del primario; azul: del cero del primario a la fuente. Amarillo y negro: las tensiones, al conmutador y al voltímetro. Verde: el secundario, cerrado con el amperímetro 2
const HR=haz(SC,{R:['n',110]},{r:.0032}),HZ=haz(SC,{P1:['r'],P2:['r'],P3:['r',130],P4:['b',130],Y1:['y'],Y2:['y'],K1:['k'],K2:['k'],YV:['y'],KV:['k'],G1:['g',130],G2:['g',130]}),COR=corrientes(HZ,['P1','P2','P3','P4','G1','G2']);
/* ================= rótulos en la mesa ================= */
const RT={a1:mesaT(0,0,0,'INTENSIDAD DEL PRIMARIO','I₁, en amperios'),a2:mesaT(0,0,0,'INTENSIDAD DEL SECUNDARIO','I₂, en amperios',.104),vm:mesaT(0,0,0,'TENSIÓN','V₁ o V₂, según el conmutador')};
/* ================= la hoja con el esquema, pegada a la mesa (lo que lleva impreso, en esq.js) ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:5.2,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x)}}});HOJA.g.userData.noFit=true; // no cuenta para el encuadre: ocupa el hueco que dejan los demás
/* ================= flujo magnético en el núcleo (vista añadida) ================= */
const FLU=new THREE.Group();NUC.g.add(FLU);const LFL=[-.0085,-.0028,.0028,.0085].map(o=>{const x=NU.ex+o,y0=.0170-o,y1=YYU+NU.a/2+o,r=.0100+o*.6,P=[],arc=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a),0])}};arc(x-r,y1-r,0);arc(-x+r,y1-r,Math.PI/2);arc(-x+r,y0+r,Math.PI);arc(x-r,y0+r,1.5*Math.PI);return lineaB(FLU,P,{cerrada:true,n:160,r:.00075,flechas:Math.abs(o)>.005?[.10,.40,.60,.90]:[]})}),FLB=letra(FLU,'B',[-.0800,YYU+NU.a+.012,0]);FLU.visible=false;
/* ================= lo que se mueve ================= */
mueven();

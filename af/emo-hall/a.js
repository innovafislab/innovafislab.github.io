/* ================= el montaje de la ficha ================= */
// detrás, la plataforma blanca, con los cuatro aparatos que alimentan y miden
banco({z:-.415,h:.195,xe:-.300});banEn(.310);
// Un electroimán con dos bobinas de 300 espiras en serie. En su entrehierro, la placa de cinc y, delante de ella, la punta de la sonda Hall, las dos sujetas en el mismo soporte
const IMA=imanH('ima'),COB=bobinasH('cob',{d2:[1,2,'y',-90],d0:[1,0,'y',-90],i0:[-1,0,'y',-90],i2:[-1,2,'k',-90]},300),PLA=placaH('pla',{ic:['r',-90],il:['b',0],hr:['r',180],hb:['b',180]}),SOP=soporteH('sop',HA.yp-.0040,.0025);
// la fuente grande da la corriente de la placa; la que está encima, la de las bobinas
const SRP=fuente20({k:'srp',cl:{p:['r',-150],n:['b',-80]}}),SRB=fuente({k:'srb',llana:1,cl:{p:['y',-68],n:['k',-112]}});
const AMP=amplificador({k:'amp',cl:{ia:['r',-160],ib:['b',-128],oa:['r',-72],ob:['b',-50]}}),TES=teslaF('tes');
const MIP=polimetro({k:'mi',tumb:1,col:'na',pos:'DCA10',cl:{'10A':['r',-128],COM:['r',-56]}}),MUV=polimetro({k:'mu',tumb:1,col:'az',pos:'DCV2',cl:{V:['r',-44],COM:['b',-72]}});
/* ================= los cables ================= */
// P1, de la fuente grande al amperímetro; P2, del amperímetro a la placa; P3, de la placa a la fuente. C1, C2 y C3, el circuito de las bobinas, en serie. H1 y H2, de los bordes de la hoja al amplificador; U1 y U2, del amplificador al polímetro
const HZ=haz(SC,{P1:['r',190],P2:['r',170],P3:['b',150],C1:['y',150],C2:['y',130],C3:['k'],H1:['r',110],H2:['b',110],U1:['r',190],U2:['b',190]}),HR=haz(SC,{M1:['n',110],M2:['n',110],M3:['n',110],M4:['n',110]},{r:.0032}),HS=haz(SC,{S1:['n',180]},{r:.0024});
const CIP=['P1','P2','P3'],CIB=['C1','C2','C3'],COR=corrientes(HZ,[...CIP,...CIB]);
/* ================= rótulos en la mesa ================= */
const RT={mi:mesaT(0,0,0,'CORRIENTE','I, por la hoja de zinc',.115),mu:mesaT(0,0,0,'TENSIÓN','a la salida del amplificador',.130)};
/* ================= la hoja con el esquema (lo que lleva impreso, en esq.js) ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:5.2,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x)}}});HOJA.g.userData.noFit=true; // no cuenta para el encuadre: ocupa el hueco que dejan los demás
/* ================= lo que no se ve: la corriente de la hoja, la carga de sus bordes y el campo ================= */
// líneas de campo: con la conexión del montaje, suben por la rama de la derecha y cruzan el entrehierro hacia la izquierda
const FLU=new THREE.Group();IMA.g.add(FLU);FLU.visible=false;
const LFL=[-.0085,-.0028,.0028,.0085].map((o,j)=>{const x=HI.ex+o,y0=HI.b0+HI.a/2-o,y1=HA.yp+o,r=.0100+o*.6,P=[],arc=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;P.push([cx+r*Math.cos(a),cy+r*Math.sin(a),0])}};arc(x-r,y1-r,0);arc(-x+r,y1-r,Math.PI/2);arc(-x+r,y0+r,Math.PI);arc(x-r,y0+r,1.5*Math.PI);
 // flechas: en el entrehierro, a un lado y a otro de la placa, y en las ramas
 const c=new THREE.CatmullRomCurve3(P.map(q=>V3(...q)),true,'centripetal'),en=(X,Y)=>{let b=0,d=9;for(let i=0;i<400;i++){const p=c.getPointAt(i/400),e=Math.hypot(p.x-X,p.y-Y);if(e<d){d=e;b=i/400}}return b};
 return lineaB(FLU,c,{cerrada:true,n:170,r:.00070,flechas:[en(j%2?.0195:-.0185,y1)].concat(j%3?[]:[en(x,.075),en(-x,.075)])})}),FLB=letra(FLU,'B',[-.0560,HA.yp+.0340,0],.034);
// corriente de la hoja: cinco hilos a lo largo de la cinta, de la toma de delante a la de la varilla
const HJ={c:{}},HJN=['j0','j1','j2','j3','j4'],COJ=corrientes(HJ,HJN,{r:.00085}),CAH=new THREE.Group();PLA.g.add(CAH);CAH.visible=false;for(const n of HJN){const e=COJ.L[n];e.m.depthTest=false;e.q.renderOrder=11}
const hojaC=()=>{HJN.forEach((n,i)=>{const y=(i-2)*.0048,P=[.0680,.0400,.0200,0,-.0200,-.0400,-.0680].map(z=>hacia(PLA.W,.0014,y*(Math.abs(z)>.06?.55:1),z)),c=new THREE.CatmullRomCurve3(P);c.L=c.getLength();HJ.c[n]=c});COJ.pon()};
// signos en los bordes de la hoja: su número sigue a la tensión Hall. Los negativos, de color pizarra, como en el dibujo de la guía, porque el azul es el del campo magnético
const CAS=[1,-1].map(s=>{const o=cargas(CAH,[0,-2,2,-1,1,-3,3].map(i=>[.0016,s*.0150,i*.0056]),s,.0056);o.q.material.depthTest=false;o.q.renderOrder=16;if(s<0)o.q.material.fragmentShader=o.q.material.fragmentShader.replace('vec3(.10,.37,.85)','vec3(.20,.25,.31)');return o}),LTI=letra(CAH,'I',[.0020,.0200,.0660],.026,'#b45309');
mueven();

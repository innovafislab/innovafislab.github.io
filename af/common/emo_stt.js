/* ================= transformador regulable con rectificador ================= */
// El de la foto: un mando grande con dos escalas, de 0 a 15 V de alterna (la de fuera) y de 0 a 12 V de continua (la de dentro); a la izquierda, sus dos salidas; a la derecha, las tomas fijas de 6 V y 12 V con sus disyuntores, que aquí no se usan. Usa emo_apa.js y emo_fue.js
const FT={W:.2250,H:.1680,D:.2000,V:[.0000,.0990],a0:-150,a1:150,sw:[-.0650,.0790],p:[-.0800,.0495],n:[-.0800,.0305],q:[[-.0520,.0495],[-.0520,.0305]],ac:[[.0480,.0440],[.0745,.0440],[.0480,.0250],[.0745,.0250]],dy:[[.0480,.0760],[.0745,.0760]],t:[.0000,.0265]};
function fuenteT(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D}=FT,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z);B.push(F);cajaAZ(B,W,H,D);espaldaPH(B,W,H,D,-.0600,.0450,['Transformador regulable','230 V ∼  50/60 Hz','Fusible  T 1,25 A','0 … 15 V ∼ / 0 … 12 V ⎓  5 A'],'ft'+o.k);tomaRed(O,B,F,D,-.0600,.0450);
 hemb(B,Q(...FT.p),'r');hemb(B,Q(...FT.n),'b');for(const q of FT.q.concat(FT.ac))hemb(B,Q(...q),'k');
 // interruptor y disyuntores: collar de níquel con un botón negro
 for(const [i,q] of[FT.sw,...FT.dy].entries())B.add(lathe([[.0044,0],[.0072,0],[.0072,.0028],[.0062,.0038],[.0044,.0038]],.0005,34,{cl:true}),M.nik,mul(Q(...q),AZ)).add(lathe([[0,-.0010],[.0042,-.0010],[.0042,i?.0062:.0044],[.0034,i?.0072:.0054],[0,i?.0074:.0056]],.0007,26),ME.neg,mul(Q(...q),AZ));
 // toma de tierra
 B.add(lathe([[.0021,0],[.0058,0],[.0058,.0028],[.0048,.0038],[.0021,.0038]],.0004,30,{cl:true}),M.nik,mul(Q(...FT.t),AZ)).add(G_HOLE,M.blk2,mul(Q(FT.t[0],FT.t[1],.0004),AZ));
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...FT[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,[vx,vy]=FT.V.map(k),pt=(a,r)=>[X(vx+r*Math.sin(a*DEG)),Y(vy+r*Math.cos(a*DEG))],ra=(a,r0,r1)=>{x.beginPath();x.moveTo(...pt(a,r0));x.lineTo(...pt(a,r1));x.stroke()},an=v=>FT.a0+(FT.a1-FT.a0)*v;tx(x,'Transformador regulable',X(-95),Y(145.5),5.6,'left',700);
  // escala de fuera, alterna; escala de dentro, continua
  x.lineWidth=.42;for(let i=0;i<=15;i++){const a=an(i/15);ra(a,31.4,i%5?33.2:35.2);if(i%5===0){const [u,v]=pt(a,38.8);tx(x,String(i),u,v+1.6,4.6,'center',600)}}x.beginPath();x.arc(X(vx),Y(vy),31.4,(FT.a0-90)*DEG,(FT.a1-90)*DEG);x.stroke();
  for(let i=0;i<=12;i++){const a=an(i/12);ra(a,24.2,i%2?25.4:26.4);if(i%2===0&&i){const [u,v]=pt(a,28.9);tx(x,String(i),u,v+1.1,2.9,'center',600)}}
  {const [u,v]=pt(180,34.6);tx(x,'V ∼',u,v+1.6,4.6,'center',700)}{const [u,v]=pt(180,27.6);tx(x,'V ⎓',u,v+1.2,3.3,'center',700)}
  const m=q=>q.map(k),[sx,sy]=m(FT.sw),[px,py]=m(FT.p),[qx,qy]=m(FT.q[0]);tx(x,'Encendido',X(sx),Y(sy+24.4),3.7);tx(x,'0 … 12 V ⎓',X(px),Y(py+12.6),3.5);tx(x,'5 A',X(px),Y(py+8.6),3.3);tx(x,'0 … 15 V ∼',X(qx+1),Y(qy+12.6),3.5);tx(x,'5 A',X(qx+1),Y(qy+8.6),3.3);tx(x,'+',X(px-10.6),Y(py-1.9),5.4,'center',700);tx(x,'−',X(px-10.6),Y(k(FT.n[1])-1.9),5.4,'center',700);
  const [a0,y0]=m(FT.ac[0]),[a1,y1]=m(FT.ac[3]);tx(x,'6 V ∼',X(a0),Y(y0+17.4),3.9);tx(x,'12 V ∼',X(a1),Y(y0+17.4),3.9);tx(x,'máx. 6 A',X(a0),Y(y0+12.8),3.1);tx(x,'máx. 6 A',X(a1),Y(y0+12.8),3.1);x.lineWidth=.8;x.beginPath();x.moveTo(X(a0+7),Y(y1));x.lineTo(X(a1-7),Y(y1));x.stroke();
  const [u,v]=[X(k(FT.t[0])),Y(16.6)];x.lineWidth=.5;x.beginPath();x.moveTo(u,v-2.0);x.lineTo(u,v);x.moveTo(u-2.8,v);x.lineTo(u+2.8,v);x.moveTo(u-1.8,v+1);x.lineTo(u+1.8,v+1);x.moveTo(u-.8,v+2);x.lineTo(u+.8,v+2);x.stroke()},'ft');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 // mando grande: faldón negro estriado y tapa de aluminio con una raya
 O.V=mandoG(O,F,...FT.V,{a0:FT.a0,a1:FT.a1,v1:15,rd:.0400,dib(G){G.add(lathe([[0,.0002],[.0218,.0002],[.0218,.0024],[.0206,.0040],[.0198,.0150],[.0186,.0162],[0,.0162]],.0007,90,{mod:KN(44,.022),r0:.0196}),ME.neg,AZ).add(lathe([[0,.0158],[.0176,.0158],[.0176,.0180],[.0166,.0190],[0,.0190]],.0005,60),M.aluv,AZ).add(rbox(.0013,.0140,.0005,.0002,.01),M.blk2,MX(0,.0095,.0190))}});
 O.led=piloto(O,mul(F,Q(FT.sw[0],FT.sw[1]+.0190)),PIV,PIVo);O.led(1);O.cen=()=>hacia(O.W,0,.11,0);
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.082,0),TALL?.62:.46,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};return O}

/* ================= fuente regulada, de 0 a 12 V y de 0 a 2 A ================= */
// La de la foto: a la izquierda, el interruptor con su piloto y las tomas fijas de alterna, que aquí no se usan; a la derecha, los mandos de la tensión y del límite de corriente, el piloto rojo de este y la salida de continua. Usa emo_apa.js y emo_fue.js
const F12={W:.2250,H:.1680,D:.2000,V:[.0180,.0880],A:[.0735,.0880],sw:[-.0600,.0880],p:[.0480,.0470],n:[.0480,.0280],ac:[[-.0710,.0470],[-.0450,.0470],[-.0710,.0280],[-.0450,.0280]]};
function fuente12(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D}=F12,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z);B.push(F);cajaAZ(B,W,H,D);espaldaAZ(B,W,H,D,-.0600,RYE,['Fuente regulada','230 V ∼  50/60 Hz','Fusible  T 1,6 A','0 … 12 V ⎓ / 0 … 2 A'],'f12'+o.k);tomaRed(O,B,F,D,-.0600,RYE);
 hemb(B,Q(...F12.p),'r');hemb(B,Q(...F12.n),'b');for(const q of F12.ac)hemb(B,Q(...q),'k');
 // interruptor de pulsador: collar de níquel con el hueco del botón
 B.add(lathe([[.0056,0],[.0086,0],[.0086,.0030],[.0076,.0042],[.0056,.0042]],.0006,38,{cl:true}),M.nik,mul(Q(...F12.sw),AZ)).add(lathe([[.0057,.0004],[0,.0004]],.0001,24),M.blk2,mul(Q(...F12.sw),AZ));
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...F12[j],.0016),c,a));
 // otra clavija enchufada en la espalda de la primera
 for(const [j,[q,c,a]] of Object.entries(o.enc||{}))O.cl[j]=enM(F,clav(B,mul(Q(...F12[q],.0016),MX(0,0,CLH+.0001)),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const k=q=>q*1000,[vx,vy]=F12.V.map(k),[ax,ay]=F12.A.map(k),[sx,sy]=F12.sw.map(k),[px,py]=F12.p.map(k),ny=k(F12.n[1]);tx(x,'Fuente regulada',X(-95),Y(145.5),5.6,'left',700);tx(x,'0 … 12 V ⎓',X(-95),Y(138.6),4.4,'left',600);x.lineWidth=.42;
  // interruptor: su símbolo y su nombre
  tx(x,'Encendida',X(sx),Y(sy+25.6),3.9);x.lineWidth=.5;x.beginPath();x.moveTo(X(sx-9),Y(sy+13));x.lineTo(X(sx-4),Y(sy+13));x.lineTo(X(sx+3.6),Y(sy+17));x.moveTo(X(sx+4),Y(sy+13));x.lineTo(X(sx+9),Y(sy+13));x.stroke();
  // tensión: una raya larga por cada 2 V y una corta cada voltio
  x.lineWidth=.45;dialR(x,X(vx),Y(vy),12,13.0,16.6,-135,135,2);for(let v=0;v<=12;v+=2){const a=(-135+22.5*v)*DEG;tx(x,String(v),X(vx+20.6*Math.sin(a)),Y(vy+20.6*Math.cos(a)-1.7),4.8,'center',600)}tx(x,'V',X(vx),Y(vy-25.4),5.4,'center',700);
  // límite de corriente
  dialR(x,X(ax),Y(ay),10,13.0,16.6,-135,135);for(let i=0;i<=10;i++){const a=(-135+27*i)*DEG;tx(x,String(i/5).replace('.',','),X(ax+20.8*Math.sin(a)),Y(ay+20.4*Math.cos(a)-1.4),3.9)}tx(x,'A',X(ax),Y(ay-25.4),5.4,'center',700);
  tx(x,'0 … 12 V',X(px),Y(py+13.6),3.9);tx(x,'0 … 2 A',X(px),Y(py+8.8),3.9);tx(x,'+',X(px+11.4),Y(py-1.9),5.6,'center',700);tx(x,'−',X(px+11.4),Y(ny-1.9),5.6,'center',700);
  const [a0,a1]=[-71,-45],y0=47,y1=28;tx(x,'6 V ∼',X(a0),Y(y0+14.6),4.0);tx(x,'12 V ∼',X(a1),Y(y0+14.6),4.0);tx(x,'máx. 5 A',X((a0+a1)/2),Y(y0+9.4),3.6);x.lineWidth=.8;x.beginPath();x.moveTo(X(a0+7),Y(y1));x.lineTo(X(a1-7),Y(y1));x.stroke()},'f12');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 O.V=mandoG(O,F,...F12.V,{v1:12,k:1.22,rd:.0245});O.A=mandoG(O,F,...F12.A,{v1:2,k:1.22,rd:.0245});O.led=piloto(O,mul(F,Q(F12.sw[0],F12.sw[1]+.0212)),PIV,PIVo);O.lim=piloto(O,mul(F,Q(F12.A[0],F12.A[1]+.0285)),PIR,PIRo,.0019);
 // el botón del interruptor se queda dentro cuando está encendida
 const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(mul(F,Q(...F12.sw)));g0.add(g);const S=O.S=new Cuerpo(g,{quieto:true});S.add(lathe([[0,-.0020],[.0052,-.0020],[.0052,.0064],[.0044,.0074],[0,.0076]],.0008,30),ME.neg,AZ).add(rbox(.0008,.0034,.0004,.0001,.01),M.wht,Q(0,0,.0076));S.done();
 let on=1;O.pon=v=>{on=v;g.position.z=v?-.0024:0;O.led(v&&!O.sinRed)};O.pon(1);O.lim(0);B.enc=v=>{O.sinRed=!v;O.led(on&&v);if(O.alRed)O.alRed(v)};O.cen=()=>hacia(O.W,0,.11,0);
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1);return [hacia(mul(O.W,F),0,.082,0),TALL?.62:.46,Math.atan2(n.x,n.z),Math.asin(n.y)+.10]};return O}

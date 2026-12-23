/* ================= generador de funciones ================= */
// El de la foto: caja azul marino con el frente marfil, cuatro mandos (dos para la frecuencia, uno para la forma de la onda y otro para la amplitud) y un asa negra que le sirve de pie. Usa emo_fue.js (mandos y piloto) y emo_osc.js (asaU)
const GF={W:.2250,H:.1680,D:.1900,t:.12,mu:[-.0665,.0850],fr:[-.0224,.0850],on:[.0223,.0850],am:[.0665,.0850],tr:[.0665,.0575],bn:[.0220,.0320],s:[.0560,.0320],m:[.0760,.0320]};
const GMU=[1,10,100,1e3,1e4],GML=['1','10','100','1k','10k'];
// o: k, clave; cl: {s: [color, salida], m: …}: clavijas puestas en la salida
function generador(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,t}=GF,h0=.0300,F=O.F=mul(MX(0,h0,0),MX(0,0,0,-t)),Q=(x,y,z=0)=>MX(x,y,z);B.push(F);cajaAZ(B,W,H,D,{asas:[]});espaldaPH(B,W,H,D,-.0600,.0450,['Generador de funciones','230 V ∼  50/60 Hz','Fusible  T 0,25 A','1 Hz … 100 kHz'],'gen'+o.k);tomaRed(O,B,F,D,-.0600,.0450);
 hemb(B,Q(...GF.s),'r');hemb(B,Q(...GF.m),'b');hemb(B,Q(...GF.tr),'k');bncAt(B,Q(...GF.bn));
 O.cl={};for(const [j,[c,a]] of Object.entries(o.cl||{}))O.cl[j]=enM(F,clav(B,Q(...GF[j],.0016),c,a));
 frenteAZ(B,W,H,(x,X,Y)=>{const m=q=>q.map(v=>v*1000);tx(x,'Generador de funciones',X(-95),Y(145.5),5.6,'left',700);x.lineWidth=.42;const [ax,ay]=m(GF.mu),[bx,by]=m(GF.fr),[cx,cy]=m(GF.on),[dx,dy]=m(GF.am),pt=(u,v,a,r)=>[X(u+r*Math.sin(a*DEG)),Y(v+r*Math.cos(a*DEG))],ra=(u,v,a,r0,r1)=>{x.beginPath();x.moveTo(...pt(u,v,a,r0));x.lineTo(...pt(u,v,a,r1));x.stroke()};
  tx(x,'Frecuencia (Hz)',X((ax+bx)/2),Y(ay+32.5),4.6,'center',700);
  GML.forEach((s,i)=>{const a=-80+40*i;ra(ax,ay,a,11.2,14.2);const [u,v]=pt(ax,ay,a,18.4);tx(x,s,u,v+1.5,4.2,'center',600)});tx(x,'×',X((ax+bx)/2),Y(ay-14.5),6.2,'center',600);
  for(let i=0;i<=18;i++)ra(bx,by,-135+15*i,11.2,i%2?12.8:14.2);for(let i=1;i<=10;i++){const [u,v]=pt(bx,by,-135+30*(i-1),18.0);tx(x,String(i),u,v+1.5,4.2,'center',600)}
  // formas: senoidal, triangular y cuadrada
  for(const [i,a] of[[0,-40],[1,0],[2,40]]){ra(cx,cy,a,11.2,14.2);const [u,v]=pt(cx,cy,a,19.4);x.save();x.translate(u,v);x.lineWidth=.55;x.lineJoin='round';x.beginPath();if(i===0)for(let k=0;k<=24;k++){const q=k/24;(k?x.lineTo:x.moveTo).call(x,-3.6+7.2*q,-2*Math.sin(2*Math.PI*q))}else if(i===1){x.moveTo(-3.6,0);x.lineTo(-1.8,-2.2);x.lineTo(1.8,2.2);x.lineTo(3.6,0)}else{x.moveTo(-3.6,2);x.lineTo(-3.6,-2);x.lineTo(0,-2);x.lineTo(0,2);x.lineTo(3.6,2);x.lineTo(3.6,-2)}x.stroke();x.restore()}
  tx(x,'Forma',X(cx),Y(cy+32.5),4.6,'center',700);tx(x,'Amplitud',X(dx),Y(dy+32.5),4.6,'center',700);x.lineWidth=.42;
  // cuña de la amplitud, de 0 a 10 V
  {x.beginPath();for(let i=0;i<=30;i++){const a=-135+9*i,[u,v]=pt(dx,dy,a,11.6);(i?x.lineTo:x.moveTo).call(x,u,v)}for(let i=30;i>=0;i--){const a=-135+9*i,[u,v]=pt(dx,dy,a,11.9+2.6*i/30);x.lineTo(u,v)}x.closePath();x.fill();for(const [s,a] of[['0',-135],['5',0],['10 V',135]]){const [u,v]=pt(dx,dy,a,18.4);tx(x,s,u,v+1.5,4.2,'center',600)}}
  tx(x,'Disparo',X(54.5),Y(56),4.0,'right',600);tx(x,'Salida',X(cx),Y(43.5),4.4,'center',700);x.beginPath();x.moveTo(X(30.5),Y(32));x.lineTo(X(47.4),Y(32));x.stroke();tx(x,'0 … 10 V',X(66),Y(43.5),3.9,'center',600);tx(x,'Encendido',X(82),Y(140.4),3.7)},'gen');
 B.pop();
 O.asa=asaU(B,F,[.0880,-.0760],W/2,MP.cas,{La:.1260,gx:.0074,gz:.0220,b:.0240,r:.0060,hub:.0135,hg:.0012});
 {const y=h0-(D-.0300)*Math.sin(t);for(const q of[-1,1])B.add(cyl(.0085,0,y+.0030,.0012,24),M.gom,mul(F,MX(q*(W/2-.030),0,-D+.030,t),MX(0,-y,0)))}
 B.done();
 O.M=mandoG(O,F,...GF.mu,{a0:-80,a1:80,v0:0,v1:4,rd:.0225});O.R=mandoG(O,F,...GF.fr,{v0:1,v1:10,rd:.0225});O.S=mandoG(O,F,...GF.on,{a0:-40,a1:40,v0:0,v1:2,rd:.0235});O.A=mandoG(O,F,...GF.am,{v0:0,v1:10,rd:.0225});O.led=piloto(O,mul(F,Q(.0820,.1350)),PIR,PIRo);O.led(1);
 O.vista=()=>{const m=mul(O.W,F),n=rumbo(m,0,0,1),d=.196/(2*Math.tan(CAM.fov*DEG/2)),w=.250/(2*Math.tan(CAM.fov*DEG/2)*CAM.aspect);return [hacia(m,0,.0840-(TALL?0:.034),0),Math.max(d*(TALL?1:1.22),w),Math.atan2(n.x,n.z),Math.max(.16,Math.asin(n.y)+.10)]};O.cen=()=>hacia(O.W,0,.11,0);return O}

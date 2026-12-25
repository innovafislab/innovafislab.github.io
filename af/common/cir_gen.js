/* ================= generador de señales digital ================= */
// El de las fotos del 30 de octubre de 2026: 194 × 178 × 69 mm, caja marfil con el frente hundido, pantalla de 2,4 pulgadas, cinco teclas de menú, teclado de tres por tres, mando sin tope y tres conectores coaxiales; se alimenta con un adaptador de 5 V. Usa cir_base.js
// Medidas del frente en milímetros desde su esquina de abajo a la izquierda. GD.y0: altura de las patas (m)
const GD={W:194,H:69,D:.178,y0:.0038,zp:-.0021,L:[32.4,14.6,82,51.8],PW:[17.4,19.4],K:[165.6,42.2],sk:[49.6,41.5,33.2,24.9,16.6],ch:[[116.6,14.2],[141.4,14.2],[166.8,14.2]],
 B:[['onda',113.2,49.8,'ONDA'],['mod',125.2,49.8,'MOD'],['sis',137.2,49.8,'SIS'],['med',113.2,41,'MED'],['izq',125.2,41,''],['der',137.2,41,''],['ok',113.2,32.2,'OK'],['c0',125.2,32.2,'CH1'],['c1',137.2,32.2,'CH2']]};
const gdCa=mat('#cbc7bd',.47,0,{grain:.000030,gs:.026,cloud:.22,scr:.20,id:'gdc'}),gdPa=mat('#dcd8ce',.44,0,{grain:.000010,gs:.02,cloud:.15,scr:.12,id:'gdp'}),gdMa=mat('#c9c6bf',.40,0,{grain:.000010,gs:.02,cloud:.2,scr:.16,id:'gdm'}),gdTe=mat('#8b8a88',.55,0,{grain:.000014,gs:.02,cloud:.2,id:'gdt'}),
 gdKe=mat('#c6d0d6',.42,0,{cloud:.15,id:'gdk',em:[.012,.020,.026],frag:' '}),gdAz=mat('#2a6595',.5,0,{cloud:.12,id:'gda'}),gdCe=mat('#86b9cf',.5,0,{cloud:.12,id:'gde'}),gdAm=mat('#d0bf55',.5,0,{cloud:.12,id:'gdy'}),gdGr=mat('#a3a39f',.5,0,{cloud:.12,id:'gdg'}),gdLe=[1,2].map(i=>mat('#50d060',.3,0,{id:'gdl'+i,em:[.10,.95,.16],frag:' '})),
 gdBo=mat('#0e1420',.22,0,{id:'gdb'}),gdLu=mat('#4d8dff',.3,0,{id:'gdu',em:[.10,.34,1.25],frag:' '});
// pilotos según lo que esté encendido: el aro del interruptor y el de cada salida
const gdLuz=(on,a,b)=>{const k=[on,a,b].join();if(k===gdLuz.k)return;gdLuz.k=k;PALE.pon(gdLu,on?'#4d8dff':'#3a4252',on?[.10,.34,1.25]:null);[a,b].forEach((v,i)=>PALE.pon(gdLe[i],on&&v?'#50d060':'#8f948a',on&&v?[.10,.95,.16]:null))};
const gdImp=x=>{const Y=v=>69-v,T=(t,a,b,h,al,w)=>ciTx(x,t,a,Y(b)+h*.36,h,al,w),L=(P,c)=>ciPo(x,P.map(p=>[p[0],Y(p[1])]),c);x.textBaseline='alphabetic';
 // etiqueta celeste
 x.fillStyle='#5f9fb4';x.beginPath();x.moveTo(8.6,Y(60.6));x.lineTo(19,Y(60.6));x.bezierCurveTo(26.5,Y(60.6),27.4,Y(56),27.6,Y(50));x.lineTo(28.2,Y(29.4));x.bezierCurveTo(24,Y(33.6),16,Y(33.2),7.6,Y(33.2));x.closePath();x.fill();x.fillStyle='#22323a';T('GENERADOR',17.6,52.4,2.75,'center',800);T('de señales',17.6,47.9,2.6,'center',500);T('15 MHz',21.6,41.4,2.7,'center',600);
 x.fillStyle='#8a8883';T('Generador de señales y frecuencímetro',58.4,57.9,3.35,'center',600);
 // de la pantalla a sus teclas
 x.strokeStyle='#b9b5ab';x.lineWidth=.28;const lb=[48.1,40.6,33.2,25.8,18.4];GD.sk.forEach((y,i)=>{L([[84.6,lb[i]],[86.6,lb[i]],[88.6,y],[90.4,y]]);x.stroke()});
 // contorno de la zona de la derecha
 x.strokeStyle='#c2beb3';x.lineWidth=.35;x.beginPath();x.moveTo(108,Y(57.4));x.lineTo(143,Y(57.4));x.bezierCurveTo(148,Y(57.4),146,Y(46),148,Y(40));x.bezierCurveTo(151,Y(30.6),160,Y(26.4),166,Y(26));x.bezierCurveTo(177,Y(25),179,Y(20),179.6,Y(9.6));x.lineTo(104.6,Y(9.6));x.lineTo(104.6,Y(54));x.quadraticCurveTo(104.6,Y(57.4),108,Y(57.4));x.stroke();
 // puntos que rodean el mando
 x.fillStyle='#5f5f60';for(let i=0;i<14;i++){const a=(112+i*6.1)*DEG,r=1.02-.064*i;x.beginPath();x.arc(GD.K[0]+15.4*Math.cos(a),Y(GD.K[1]+15.4*Math.sin(a)),r*.92,0,7);x.fill();x.beginPath();x.arc(GD.K[0]-15.4*Math.cos(a),Y(GD.K[1]-15.4*Math.sin(a)),r*.92,0,7);x.fill()}
 // conectores
 x.fillStyle='#2a2a2c';x.textAlign='center';for(const [t,i] of[['ENTRADA',0],['CH1',1],['CH2',2]]){x.font='600 '+(i?3.5:2.7)+'px '+FONT;x.fillText(t,GD.ch[i][0]+(i?-1.2:0),Y(24.4))}
 for(const [k,a,b,t] of GD.B){x.fillStyle='#1d3f5e';if(t)T(t,a,b,2.35,'center',600);else{const s=k==='izq'?-1:1;x.fillStyle='#22303a';L([[a-1.7*s,b+1.7],[a-1.7*s,b-1.7],[a+2*s,b]],true);x.fill()}}};
// tecla de menú: rectangular, con punta hacia la pantalla
const gdPen=()=>ciC([[-5.4,0,.8],[-2.6,-3.1,.8],[5.4,-3.1,.9],[5.4,3.1,.9],[-2.6,3.1,.8]],.02,3);
/* ----- el aparato. o: k, clave; trazo(x, w, h, estado): dibuja su pantalla ----- */
function genDDS(o){const O=apa(o.k),B=O.B=new Pieza(O.g),TC=ciTex(194,69,COARSE?7:12,gdImp),CAL=ciCal(TC,'gdA'),{W,H,D,y0,zp,L:LC}=GD,X=v=>v/1000,F0=O.F0=MX(-.097,y0,0),Q=(x,y,z=zp)=>MX(X(x),X(y),z);B.push(F0);
 const CF=ciC([[4.5,0,7],[189.5,0,7],[194,27,46],[190.5,69,7],[3.5,69,7],[0,27,46]],.012,6),PL=ciR(7.2,6,186.2,62,3.2,.012,5),LW=ciE(28.6,10.8,85.6,55.4,2.2,4,[8,6]);
 // marco del frente, con el panel hundido en dos escalones y el hueco de la pantalla
 ciX(B,gdCa,undefined,CF,{r:.0024,z1:-.0170,n:5,s:.0050,H:[{C:PL,r:.0009,z1:zp-.0004}]});B.add(ciP(ciR(8.4,7.2,185,60.8,2.6,.012,4),.0003,zp+.0007,zp-.0002,true,2),gdCa);{const C=ciR(7.2,6,186.2,62,3.2,.02,5);B.add(ciF(C,0,[[ciR(8.4,7.2,185,60.8,2.6,.02,4),.0003]],zp+.0007,.02),gdCa)}
 B.add(ciF(ciR(7,5.8,186.4,62.2,3.2,.02,4),0,[[LW,.0006]],zp,.01,.0042),gdPa).add(ciP(LW,.0006,zp,zp-.0008,true,3),gdPa).add(ciT(LW,ciE(LC[0]-.3,LC[1]-.3,LC[2]+.3,LC[3]+.3,.6,4,[8,6]),zp-.0007,zp-.0030),gdPa);
 B.add(ciF(ciC([[4.5,0,7],[189.5,0,7],[194,27,46],[190.5,69,7],[3.5,69,7],[0,27,46]].map(([x,y,r])=>[194-x,y,r]).reverse(),.02,6),0,[],0,.03),gdCa,mul(MX(.194,0,-.0169),MX(0,0,0,0,Math.PI)));
 // interruptor: aro abombado y, dentro, el botón negro con su símbolo encendido en azul, que se hunde al tocarlo
 {const m=Q(...GD.PW);B.add(lathe([[.0088,-.0002],[.0084,.0010],[.0070,.0015],[.0062,.0009],[.0061,-.0004]],.0004,48),gdPa,mul(m,AZ));vivaE(B,{n:'on',t:'tec',m,r:.0059,z:.0011,c:.0006},()=>B.add(lathe([[.0059,-.0004],[.0059,.0007],[.0054,.0011],[0,.0011]],.0004,40),gdBo,mul(m,AZ)).add(ciArc(.0050,.00545,0,6.2832,.00114,40),gdLu,m).add(ciArc(.00215,.00285,2.2,2.2+4.98,.00115,24),gdLu,m).add(rbox(.00062,.0026,.00006,.00002,.01,1),gdLu,mul(m,MX(0,.0021,.00116))))}
 // teclas de menú
 GD.sk.forEach((y,i)=>ciTec(B,gdTe,'s'+i,Q(95.8,y),gdPen(),10.8,6.2,.0026,{c:.0012,r:.0010}));
 // teclado: fondos de color, algo levantados, y teclas claras
 {const fo=(P,c)=>B.add(ciF(ciC(P,.02,4),0,[],zp+.00012,.02),c);fo([[107.8,27.6,2],[119,27.6,2],[119,36.6,.3],[119.2,45.2,.3],[142.6,45.2,2],[142.6,54.4,2],[107.8,54.4,2]],gdAz);fo([[119.6,36.8,1.6],[142.6,36.8,1.6],[142.6,44.8,1.6],[119.6,44.8,1.6]],gdCe);fo([[119.6,27.8,1.6],[130.8,27.8,1.6],[130.8,36.4,1.6],[119.6,36.4,1.6]],gdAm);fo([[131.4,27.8,1.6],[142.6,27.8,1.6],[142.6,36.4,1.6],[131.4,36.4,1.6]],gdCe)}
 for(const [k,x,y] of GD.B)ciTec(B,gdKe,k,Q(x,y),ciR(-4.5,-3.4,4.5,3.4,1.1,.02,4),9,6.8,.0021,{c:.0010,r:.0009,ra:.0002,mas(){B.add(ciQ([[x-4.2,y-3.1,x+4.2,y+3.1,zp+.00216]],194,69,0,0),CAL)}}); // cada una, con su rótulo encima
 // conectores: base de color, tuerca blanca y pilotos detrás de los rótulos
 GD.ch.forEach(([x,y],i)=>{const m=Q(x,y),P=Array.from({length:8},(_,j)=>{const a=(j+.5)*Math.PI/4;return [x+10.2*Math.cos(a),Math.max(y+9.0*Math.sin(a),7.9),1]});B.add(ciF(ciC(P,.02,3),0,[],zp+.00010,.02),[gdGr,gdAm,gdCe][i]).add(lathe([[0,.0001],[.0072,.0001],[.0072,.0022],[.0062,.0030],[0,.0030]],.0005,34),M.wht,mul(m,AZ));ciBNC(B,mul(m,MX(0,0,.0030)));if(i)B.add(ciArc(0,.00125,0,6.2832,.00030,18),gdLe[i-1],mul(MX(X(x+5.4),X(24.9),zp)))});
 // caja: algo más estrecha que el marco, con su junta, una placa levantada arriba y nervios
 const C2=ciC([[6.6,1.6,8],[187.4,1.6,8],[191.6,27,46],[188.4,67.4,8],[5.6,67.4,8],[2.4,27,46]],.013,6);B.add(ciP(C2,0,-.0150,-D+.0032,false,0,.0125),gdCa);{const C3=ciC([[6.6,1.6,8],[187.4,1.6,8],[191.6,27,46],[188.4,67.4,8],[5.6,67.4,8],[2.4,27,46]].map(([x,y,r])=>[194-x,y,r]).reverse(),.013,6);ciX(B,gdCa,mul(MX(.194,0,-D),MX(0,0,0,0,Math.PI)),C3,{r:.0030,z1:-.0040,n:5,s:.0070})}
 B.add(rbox(.1420,.0016,.1360,.0007,.012,1),gdCa,MX(.097,.0676,-.0900));for(const s of[-1,1]){for(let i=0;i<7;i++)B.add(rbox(.0032,.0012,.0300,.0005,.03,1),gdCa,MX(.097+s*(.0320+i*.0062),.0687,-.1370));B.add(rbox(.0008,.0006,.1500,.0002,.03,1),M.blk2,MX(.097+s*.0949,.0270,-.0900));for(const z of[-.0240,-.1560])B.add(cyl(.0062,-y0+.0001,.0030,.0008,26),M.gom,MX(.097+s*.0700,0,z))}
 // espalda: rejilla, placa, y las tomas de datos, USB y alimentación
 {const m=mul(MX(.194,0,-D),MX(0,0,0,0,Math.PI)),q=(x,y,z=0)=>mul(m,MX(X(x),X(y),z));for(let i=0;i<8;i++)B.add(rbox(.0030,.0200,.0008,.0004,.02,1),M.blk2,q(110+i*7.7,48,.0001));B.add(rbox(.0206,.0100,.0010,.0006,.02,1),M.blk2,q(47,17,.0001)).add(rbox(.0190,.0084,.0060,.0004,.02,1),M.pla,q(47,17,-.0026)).add(rbox(.0110,.0105,.0010,.0004,.02,1),M.nik,q(71,17,.0002)).add(rbox(.0084,.0078,.0012,.0003,.02,1),M.blk2,q(71,17,.0003)).add(rbox(.0104,.0120,.0024,.0006,.02,2),M.pla,q(91,17.4,.0006));
  rotulo(B,.0800,.0560,COARSE?6:9,(x,w,h)=>{x.fillStyle=x.strokeStyle='#5c5a55';const T=(t,a,b,s,al='center',p=600)=>ciTx(x,t,a,h-b+s*.36,s,al,p);T('TTL',9,28.6,3);T('USB',35,28.6,3);T('5 V  2 A',55.4,28.6,3);x.lineWidth=.35;x.beginPath();x.arc(55.4,h-24.4,1.1,.6,5.7);x.stroke();x.fillStyle='#b7c4d2';x.fillRect(27,3,42,20);x.fillStyle='#24303c';T('Generador de señales',29.4,48.6,2.9,'left',700);T('0-15 MHz · 0-20 Vpp',29.4,43.6,2.5,'left',500);T('Salida: 50 Ω',29.4,39,2.5,'left',500);for(let i=0;i<30;i++)if((i*7919)%5<3)x.fillRect(29.4+i*.5,h-37,.3,3.4)},'gdr',q(74,33,.00014));
  // clavija de alimentación
  const e=q(91,17.4,.0016);B.add(lathe([[0,0],[.0048,0],[.0048,.0190],[.0040,.0210],[.0026,.0300],[0,.0300]],.0006,24),M.pla,mul(e,AZ));O.red=()=>O.sal({p:hacia(mul(F0,e),0,0,.0290),d:rumbo(mul(F0,e),0,0,1),m:mul(F0,e),c:'n'})}
 B.pop();
 if(o.mas)o.mas(B,O);
 // calcomanía del frente
 B.add(ciQ([[7.4,6.2,186,61.8,zp+.00020]],194,69,0,0),CAL,F0);
 // la pantalla
 O.D=new Disp(COARSE?720:960,COARSE?540:720,o.trazo);O.mp=mat('#ffffff',.16,0,{map:O.D.t,envMapIntensity:.55,nocast:true,dust:.012,id:'gdL',frag:'totalEmissiveRadiance+=diffuseColor.rgb*1.05;diffuseColor.rgb*=.10;'});B.add(panG(X(LC[2]-LC[0]+.4),X(LC[3]-LC[1]+.4),.02),O.mp,mul(F0,MX(X((LC[0]+LC[2])/2),X((LC[1]+LC[3])/2),zp-.0029)));B.done();
 // el mando
 const R=new Ruedas(O.g),h=.0165,r=.0112,g=lathe([[r+.0006,.0002],[r+.0004,.0020],[r,.0030],[r*.985,h-.0002,.0016],[r*.80,h+.0002,.0004],[r*.74,h-.0004,.0008],[0,h-.0006]],.0005,64,{cell:.014,fs:3});g.applyMatrix4(AZ);const pu=lathe([[.0030,h-.0006],[.0024,h-.0010],[0,h-.0013]],.0003,20);pu.applyMatrix4(AZ);pu.applyMatrix4(MX(0,.0055,.00012));R.pone(mul(F0,Q(...GD.K)),[[g,gdMa,64],[pu,gdMa,0]]);R.done();O.R=R;O.a=0;O.gira=a=>{O.a=a;return R.gira(0,a)};
 const inv=new THREE.Matrix4();O.en=(p,e=1.2)=>{inv.copy(mul(O.W,F0)).invert();const q=p.clone().applyMatrix4(inv),x=q.x*1000,y=q.y*1000;if(q.z<-.008)return null;if(Math.hypot(x-GD.K[0],y-GD.K[1])<11.8+e)return ['k','g',...GD.K];return null};
 O.pt=(x,y,z=0)=>hacia(mul(O.W,F0),X(x),X(y),z);O.nor=()=>rumbo(O.W,0,0,1);O.ch=i=>mul(O.W,F0,Q(...GD.ch[i+1]),MX(0,0,.0030));O.vista=()=>{const n=O.nor(),T=2*Math.tan(CAM.fov*DEG/2);return [O.pt(97,34),Math.max(.100/T,.212/(T*CAM.aspect))*1.08,Math.atan2(n.x,n.z),.22]};O.cen=()=>O.pt(97,36,-.09);return O}
/* ================= lo que hace el generador ================= */
// g: {f: frecuencia (Hz), a: amplitud pico a pico (V), o: desplazamiento (V), d: ciclo de trabajo (%), w: onda, on: salida encendida, o2: la del canal 2; ph: fase entre los dos (°); s: lo que cambia el mando (0 a 3, esas magnitudes; 4, la fase; 5, la onda), c: [cifra elegida de cada una]; pg: página de la pantalla (0, los canales; 1, MOD; 2, SIS; 3, MED) y x: lo elegido en ellas}
const GDW=['Seno','Cuadrada','Triangular'],gdIni=q=>Object.assign({f:50,a:2,o:0,d:50,w:1,on:1,o2:1,ph:0,s:0,c:[0,-1,-1,0],pg:0,x:{mf:0,ms:0,mm:0,ff:0,fa:0,ft:2,fm:0,so:0,br:10,si:0}},q||{}),gdLim=[[.01,1.5e7],[0,20],[-9.99,9.99],[.1,99.9]],gdK=['f','a','o','d'],gdDec=[2,3,2,1];
// la onda en circuito abierto, en función de la fase u (0…1)
const gdOnda=(g,u)=>{u-=Math.floor(u);const d=g.d/100,k=g.w===0?Math.sin(2*Math.PI*u):g.w===1?(u<d?1:-1):u<.25?4*u:u<.75?2-4*u:4*u-4;return g.on?g.o+g.a/2*k:0};
const gdTxF=f=>{const s=Math.round(f*100).toString().padStart(10,'0');return s.slice(0,2)+"'"+s.slice(2,5)+"'"+s.slice(5,8)+','+s.slice(8)};
// lo que sale por el canal 1: con el aparato apagado, nada
const gdSale=(O,g)=>O.off&&g.on?Object.assign({},g,{on:0}):g;
/* ----- las páginas de MOD, SIS y MED: cinco casillas [rótulo, valor, lo que cambia al pulsar su tecla], el título y las líneas de la pantalla ----- */
const gdC=(x,k,n)=>()=>{x[k]=(x[k]+1)%n},gdPg=g=>{const x=g.x,si=k=>x[k]?'Sí':'No';return g.pg===1?{t:'MODULACIÓN: '+['barrido','pulsos','ráfaga'][x.mf],L:[[['Inicio','1,000 kHz'],['Final','10,000 kHz'],['Tiempo','1,0 s']],[['Ancho','1,00 µs'],['Periodo','1,000 ms'],['Amplitud','5,00 V']],[['Ciclos','3'],['Origen','manual'],['Canal','CH1']]][x.mf].concat([['Estado','parada']]),M:[['FUNC',['BARR','PULSO','RÁFAGA'][x.mf],gdC(x,'mf',3)],x.mf?null:['SENT',['SUBE','BAJA','IDA/VTA'][x.ms],gdC(x,'ms',3)],x.mf?null:['MODO',['LINEAL','LOGAR.'][x.mm],gdC(x,'mm',2)],null,null]}
 :g.pg===2?{t:'SISTEMA',L:[['Sonido de las teclas',si('so')],['Brillo de la pantalla',String(x.br)],['Idioma','Español'],['CH2 sigue a CH1',si('si')]],M:[['SONIDO',si('so'),gdC(x,'so',2)],['BRILLO',String(x.br),()=>{x.br=x.br>=12?4:x.br+2}],['IDIOMA','ESP',()=>{}],['SINCR.',si('si'),gdC(x,'si',2)],null]}
 :{t:x.ff?'CONTADOR':'FRECUENCÍMETRO',L:x.ff?[['Cuenta','0'],['Entrada','sin señal']]:[['Frecuencia','0,000 Hz'],['Periodo','0,000 µs'],['Ciclo','0,0 %'],['Entrada','sin señal']],M:[['FUNC',x.ff?'CONTAR':'MEDIR',gdC(x,'ff',2)],['ACOPLO',x.fa?'CC':'CA',gdC(x,'fa',2)],['PUERTA',['0,01 s','0,1 s','1 s','10 s'][x.ft],gdC(x,'ft',4)],['MODO',x.fm?'PERIODO':'FREC',gdC(x,'fm',2)],null]}};
// s: {g: el estado, off: apagado}
function gdPinta(x,w,h,s){const g=s.g,k=w/320;x.setTransform(1,0,0,1,0,0);x.fillStyle='#04060a';x.fillRect(0,0,w,h);if(s.off)return;x.setTransform(k,0,0,k,0,0);const A='#f3ee5a',C='#5fd8f2',T=(t,a,b,f,c,al='left',p=600)=>{x.font=p+' '+f+'px '+FONT;x.textAlign=al;x.fillStyle=c;x.fillText(t,a,b)},caja=(a,b,c,d,q)=>{x.strokeStyle=q;x.lineWidth=1.6;x.beginPath();x.roundRect?x.roundRect(a,b,c,d,5):x.rect(a,b,c,d);x.stroke()},
 // casilla de la derecha, a la altura de su tecla
 cas=(i,t,v,s2)=>{const y=4+i*46.6;x.fillStyle=s2?'#0d3c4a':'#0a1a26';x.fillRect(254,y,64,44);x.strokeStyle=C;x.lineWidth=1.3;x.beginPath();x.moveTo(262,y);x.lineTo(318,y);x.moveTo(254,y+8);x.lineTo(262,y);x.moveTo(254,y+8);x.lineTo(254,y+44);x.stroke();if(v===undefined)T(t,286.5,y+28,t.length>4?15.5:18,s2?'#fff':C,'center',700);else{T(t,286.5,y+18,13,C,'center',700);T(v,286.5,y+36,v.length>6?12.5:14.5,'#fff','center',700)}},
 bri=()=>{x.setTransform(1,0,0,1,0,0);if(g.x.br<10){x.fillStyle='rgba(0,0,0,'+(.09*(10-g.x.br)).toFixed(2)+')';x.fillRect(0,0,w,h)}};
 x.textBaseline='alphabetic';x.fillStyle='#0b1220';x.fillRect(2,2,316,236);
 if(g.pg){const P=gdPg(g);caja(4,4,246,232,C);T(P.t,14,30,16.5,'#fff','left',700);x.strokeStyle=C;x.lineWidth=1;x.beginPath();x.moveTo(12,40);x.lineTo(242,40);x.stroke();P.L.forEach(([a,b],i)=>{T(a,14,70+i*33,15,C);T(b,240,70+i*33,16,A,'right',700)});P.M.forEach((q,i)=>q?cas(i,q[0],q[1]):cas(i,''));bri();return}
 caja(4,4,246,136,A);caja(4,146,246,90,C);
 x.fillStyle=A;x.beginPath();x.arc(14,17,3.4,0,7);x.fill();T('CH1 = ',23,22,16,A);T(GDW[g.w],72,22,16,g.s===5?'#fff':A,'left',g.s===5?800:600);const sal=(v,y)=>{x.fillStyle=v?'#1c49c8':'#39424f';x.fillRect(212,y,31,17);T(v?'ON':'OFF',227.5,y+13.4,13,'#fff','center',700)};sal(g.on,9);
 // la cifra elegida, resaltada
 const cif=(t,a,b,f,sel,dig)=>{x.font='700 '+f+'px '+FONT;x.textAlign='left';let u=a,e=t.replace(/[^0-9]/g,'').length,p=e-1-dig;for(const c of t){const l=/[0-9]/.test(c)?f*.60:c==="'"||c===','?f*.27:f*.4;if(/[0-9]/.test(c)){if(sel&&p===0){x.fillStyle='#e4562c';x.fillRect(u-.5,b-f*.78,l,f*.90)}x.fillStyle=A;x.textAlign='center';x.fillText(c,u+l/2,b);p--}else{x.fillStyle=A;x.textAlign='center';x.fillText(c,u+l/2,b)}u+=l}return u};
 {const u=cif(gdTxF(g.f),12,54,27,g.s===0,2+g.c[0]);T('Hz',u+3,54,20,A,'left',700)}{const t=g.a.toFixed(3).padStart(6,'0').replace('.',','),u=cif(t,12,84,25,g.s===1,3+g.c[1]);T('Vpp',u+4,84,17,A,'left',700)}
 {const t=(g.o<0?'−':'')+Math.abs(g.o).toFixed(2).replace('.',',');T('DESPL:',12,107,15,g.s===2?'#fff':A);T(t+' V',68,107,15,g.s===2?'#fff':A);T('CICLO:',12,130,15,g.s===3?'#fff':A);T(g.d.toFixed(1).replace('.',',')+' %',68,130,15,g.s===3?'#fff':A)}
 // dibujo de la onda
 x.strokeStyle='#9fb6d8';x.lineWidth=1.1;x.beginPath();x.moveTo(150,62);x.lineTo(150,132);x.moveTo(146,97);x.lineTo(243,97);x.stroke();x.strokeStyle=A;x.lineWidth=2;x.beginPath();for(let i=0;i<=120;i++){const u=i/120*1.5,y=97-27*(g.w===1?((u%1)<g.d/100?1:-1):gdOnda(Object.assign({},g,{a:2,o:0,on:1}),u));x[i?'lineTo':'moveTo'](152+i*.74,y)}x.stroke();
 T('CH2 = Seno',14,165,15,C);sal(g.o2,151);T("FREC: 00'010'000,00 Hz",14,186,14.5,C);T('AMPL: 05,000 V',14,207,14.5,C);T('DESPL: 0,00 V',14,228,14.5,C);T('FASE: '+g.ph.toFixed(1).replace('.',',')+'°',148,228,14.5,g.s===4?'#fff':C);
 // menú de la derecha
 ['FREC','AMPL','DESPL','CICLO','FASE'].forEach((t,i)=>cas(i,t,undefined,g.s===i));bri()}
/* ----- lo que se toca. H: {g(): el estado, al(qué): avisa para el sonido, cam()}. Con el aparato apagado (O.off), el mando gira y las teclas se hunden, pero no hacen nada ----- */
function gdMandos(O,H){const J={},pon=(i,v)=>{const g=H.g(),k=gdK[i],[a,b]=gdLim[i],p=Math.pow(10,gdDec[i]);g[k]=Math.round(cl(v,a,b)*p)/p};J.pon=(i,v)=>{if(O.off)return;H.g().pg=0;pon(i,v);H.cam()};
 J.on=()=>{O.off=!O.off;H.g().pg=0;H.cam()};
 J.onda=w=>{if(O.off)return;const g=H.g();g.pg=0;g.w=w;H.cam()};
 J.rueda=n=>{const g=H.g(),i=g.s;if(!n)return;O.gira(O.a+n*15*DEG);H.al('muesca');if(O.off)return;if(g.pg){if(g.pg===2){g.x.br=cl(g.x.br+Math.sign(n),1,12);H.cam()}return}if(i===5)g.w=((g.w+Math.sign(n))%3+3)%3;else if(i===4)g.ph=((g.ph+n)%360+360)%360;else pon(i,g[gdK[i]]+n*Math.pow(10,i===0?g.c[0]:i===1?g.c[1]:i===2?-1:0));H.cam()};
 J.menu=i=>{if(O.off)return;const g=H.g();H.al('pitido');if(g.pg){const q=gdPg(g).M[i];if(q)q[2]()}else g.s=i;H.cam()};
 J.pulsa=k=>{if(O.off)return;const g=H.g(),pg={mod:1,sis:2,med:3}[k];H.al('pitido');if(pg)g.pg=g.pg===pg?0:pg;else if(k==='onda'){if(g.pg)g.pg=0;else{g.w=(g.w+1)%3;g.s=5}}else if(k==='izq'||k==='der'){const d=k==='izq'?1:-1;if(g.pg);else if(g.s===5)g.w=((g.w-d)%3+3)%3;else if(g.s<2)g.c[g.s]=cl(g.c[g.s]+d,...(g.s?[-3,1]:[-2,7]))}else if(k==='ok'){if(g.pg)g.pg=0;else g.on=g.o2=g.on||g.o2?0:1}else if(k==='c0')g.on=g.on?0:1;else if(k==='c1')g.o2=g.o2?0:1;H.cam()};return J}

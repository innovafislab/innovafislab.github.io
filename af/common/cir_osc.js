/* ================= osciloscopio digital de dos canales ================= */
// El de las fotos del 30 de octubre de 2026: 301 × 152 × 70 mm, frente crema con la pantalla de 7 pulgadas a la izquierda, cinco teclas de menú y los mandos a la derecha; por detrás, carcasa gris con la espalda hundida, rejillas y asa. Usa cir_base.js
// Medidas del frente en milímetros desde su esquina de abajo a la izquierda. DO.t: lo que se inclina hacia atrás, apoyado en sus pies y en el canto de la espalda
const DO={W:301,H:143,t:.1767,h0:.00865,z0:.0215,L:[13.6,35.6,171.4,122.9],P:[[204,2.3,2],[282.7,3.2,3],[291.2,24,2],[297.3,24.6,1.5],[297.3,138.8,3],[214,139.4,2],[204,129.8,2]],zp:-.0009,ch:[[135.6,15.4],[170.4,15.4]],sk:[107.9,93.7,79.5,65.3,51.2],
 // mandos: nombre, x, y
 K:[['m',223.8,121.6],['hp',220.4,96.1],['hs',280.6,96.1],['y0',220.4,70.3],['y1',251.2,70.5],['v0',220.5,19.9],['v1',250.5,20.2],['tl',280.8,69.2]],
 // teclas: nombre, x, y, ancho, alto, forma (0, rectangular; 1, pastilla; 2, redonda por la derecha), rótulo
 B:[['util',252,128.4,11.2,6.4,0,'Utilidad'],['auto',270.2,128.4,11.2,6.4,0,'Auto'],['run',286.6,128.2,11.6,6.4,2,'Marcha'],['med',252,115.3,11.2,6.4,0,'Medidas'],['adq',270.2,115.3,11.2,6.4,0,'Adquirir'],['cur',286.6,115.3,11.6,6.4,2,'Cursores'],['hor',249.6,96.3,12.2,6.6,1,'HOR'],['mat',234.5,56.5,12.2,6.6,1,'MAT'],['c0',219.8,42.2,13.4,7,1,'CH1'],['c1',250,42.5,13.4,7,1,'CH2'],['tme',279.2,50.8,12.2,6.6,1,'Menú'],['for',279.2,36.2,12.2,6.6,1,'Forzar'],['cop',279,21.5,12.2,6.6,1,'Copiar']]};
const cdCu=mat('#d3cdc0',.47,0,{grain:.000030,gs:.026,cloud:.22,scr:.18,id:'cdu'}),cdPl=mat('#bcb6a9',.50,0,{grain:.000034,gs:.024,cloud:.18,scr:.14,id:'cdp'}),cdKn=mat('#dcd6c8',.38,0,{grain:.000008,gs:.02,cloud:.18,scr:.10,id:'cdk'}),cdAr=mat('#5d72a2',.42,0,{cloud:.12,id:'cda'}),cdTe=mat('#7f7d79',.58,0,{grain:.000016,gs:.02,cloud:.2,scr:.12,id:'cdt'}),
 cdGr=mat('#5b5f66',.52,.02,{grain:.000060,gs:.022,cloud:.18,scr:.28,wear:.22,wcol:'#7d8188',id:'cdg'}),cdAm=mat('#c9ab2c',.36,0,{cloud:.15,id:'cd1',em:[.060,.046,.004],frag:' '}),cdCi=mat('#35809e',.36,0,{cloud:.15,id:'cd2',em:[.004,.034,.050],frag:' '}),cdAz=mat('#7a93bd',.40,0,{cloud:.15,id:'cd3'}),
 cdRu=mat('#58d018',.34,0,{id:'cd4',em:[.16,.52,.02],frag:' '}),cdSer=mat('#5d5e61',.60,0,{cloud:.2,id:'cds'});
/* ----- la rueda: 14,6 mm, con doce facetas, tres arcos azules y el hueco para el dedo ----- */
const ciArc=(r0,r1,a0,a1,z,n=12)=>{const P=[],N=[],U=[],I=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const r of[r0,r1]){P.push(r*Math.cos(a),r*Math.sin(a),z);N.push(0,0,1);U.push(0,0)}}for(let i=0;i<n;i++){const a=2*i;I.push(a,a+1,a+2,a+1,a+3,a+2)}return geo(P,N,I,U)};
const CIRU=(()=>{const H=.0142,R=.0073,g=lathe([[R,.0002],[R*.978,H-.0002,.0008],[.0041,H-.0002,.0003],[.0036,H-.0010,.0005],[.0014,H-.0016,.0016],[0,H-.0016]],.0005,72,{mod:t=>1-.034*Math.pow(.5+.5*Math.cos(12*t),1.6),r0:.0067,cell:.016,fs:2});g.applyMatrix4(AZ);const a=[0,1,2].map(i=>ciArc(.00452,.00618,i*2.0944+.24,i*2.0944+1.92,H-.00012));return {H,g,a}})();
/* ----- conector coaxial de panel, niquelado: el eje z sale del panel; l: lo que sobresale ----- */
const ciBNC=(B,m)=>{B.add(lathe([[.0048,-.0010],[.0048,.0118],[.0041,.0118],[.0041,.0032],[0,.0032]],.0003,30),M.nik,mul(m,AZ)).add(lathe([[0,-.0004],[.0066,-.0004],[.0066,.0010],[.0054,.0016],[.0054,.0026],[.0047,.0030]],.0003,34),M.nik,mul(m,AZ)).add(lathe([[.0021,.0030],[.0021,.0098],[.0010,.0098],[.0010,.0060],[0,.0060]],.0002,18),M.wht,mul(m,AZ)).add(cyl(.0006,.0060,.0090,.0002,8),M.bra,mul(m,AZ));for(const s of[-1,1])B.add(cyl(.0010,.0044,.0060,.0002,10),M.nik,mul(m,MX(0,0,.0088),MX(0,0,0,0,0,-s*Math.PI/2)));return B};
/* ----- lo impreso en el panel de mandos: x, y, en milímetros del frente ----- */
const cdImp=x=>{const Y=v=>140-v,T=(t,a,b,h,al,w)=>ciTx(x,t,a-203,Y(b)+h*.36,h,al,w),L=(P,c)=>{ciPo(x,P.map(p=>[p[0]-203,Y(p[1])]),c)},ne='#2a2a2c',gr='#6a6a6c';x.textBaseline='alphabetic';x.lineJoin='miter';
 const fl=(a,b,s=1)=>{x.fillStyle=ne;x.save();x.translate(a-203,Y(b));x.scale(s,1);x.beginPath();x.moveTo(.15,-3.2);x.quadraticCurveTo(-.55,-.9,-.35,.5);x.lineTo(-1.05,.42);x.lineTo(-.05,2.6);x.lineTo(.95,.55);x.lineTo(.25,.5);x.quadraticCurveTo(.15,-1,.45,-3.1);x.closePath();x.fill();x.restore()},
 em=(a,b)=>{x.fillStyle=ne;ciPo(x,[[-1.05,.2],[1.05,.2],[.75,-1.35],[-.75,-1.35]].map(p=>[p[0]+a-203,p[1]+Y(b)]));x.fill();x.fillRect(a-203-2,Y(b)+.15,4,.3);ciPo(x,[[-.5,-2.15],[.5,-2.15],[0,-1.45]].map(p=>[p[0]+a-203,p[1]+Y(b)]));x.fill();x.fillRect(a-203-.16,Y(b)-2.75,.32,.8)},
 tr=(a,b,v)=>{x.strokeStyle=ne;x.lineWidth=.24;for(const s of[-1,1]){ciPo(x,v?[[a-203-.85,Y(b)+s*.35],[a-203+.85,Y(b)+s*.35],[a-203,Y(b)+s*1.75]]:[[a-203+s*.35,Y(b)-.8],[a-203+s*.35,Y(b)+.8],[a-203+s*1.7,Y(b)]]);x.stroke()}},
 ar=(a,b,r0,r1,a0,a1,c)=>{x.fillStyle=c;x.beginPath();x.arc(a-203,Y(b),r1,-a0*DEG,-a1*DEG,true);x.arc(a-203,Y(b),r0,-a1*DEG,-a0*DEG,false);x.closePath();x.fill()};
 // recuadros
 x.strokeStyle=ne;x.lineWidth=.30;
 L([[207.7,108],[209.8,109.9],[230,109.9],[232.7,108],[236.9,108],[240.2,110.4],[260.4,110.4],[263.7,108],[268.1,108],[270.9,110.4],[291.5,110.4],[294.6,108],[294.6,86.1],[267.7,86.1],[264.5,89.2],[240.2,89.2],[236.5,86.1],[207.7,86.1]],true);x.stroke();
 L([[255.8,28.8],[255.8,33.8],[263.2,37.8],[263.2,88],[241.5,88],[237.7,84.4],[207.7,84.4],[207.7,37],[215.2,32.8],[215.2,28.8]]);x.stroke();L([[294.6,83],[294.6,34.9],[289.6,30.4],[272.1,30.4],[266.5,34.6],[266.5,81.5],[271.9,81.5],[274.6,84]]);x.stroke();
 for(const [a,b] of[[76.8,63.5],[49.4,36.1]]){x.lineWidth=.22;L([[235.5,a],[235.5,b]]);x.stroke()}
 x.fillStyle=gr;for(const P of[[[238.6,107.8],[240.3,110.4],[260.4,110.4],[262.8,107.8],[261.8,106.5],[240,106.5]],[[239.8,85.7],[241.5,88],[263.2,88],[263.2,83.8],[240.8,83.8]],[[274.2,82],[276.4,84.9],[294.8,84.9],[294.8,81],[275,81]],[[207.7,37],[215.2,32.8],[215.2,29.5],[207.7,33.8]],[[263.2,37.6],[255.8,33.4],[255.8,30.1],[263.2,34.2]]]){L(P,true);x.fill()}
 // arcos de las escalas
 ar(280.6,96.1,7.0,9.3,52,184,'#77777a');ar(220.5,19.9,7.0,9.5,2,178,'#dcae1e');ar(250.5,20.2,7.0,9.5,2,178,'#3f8fd4');
 x.fillStyle='#d8d6d0';T('Horizontal',250.7,108.4,2.7);T('Vertical',252.4,85.9,2.7);T('Disparo',285.4,82.9,2.7);
 x.fillStyle=ne;T('Multifunción',222.6,135.2,2.9);T('Posición',220.2,106.8,2.9);T('Escala',282.6,107.7,2.9);T('Posición',233.6,80.6,2.9);T('Escala',237.2,33.6,2.9);T('Nivel',273.6,77.6,2.5);T('CH1',220.4,31.1,2.5);T('CH2',250.4,31.4,2.5);
 T('Cerrar',210.6,126.6,1.65,'center',600);T('menú',210.6,124.8,1.65,'center',600);T('Cero',229.6,104.6,1.65,'center',600);T('Cero',244.6,78.2,1.65,'center',600);T('50 %',290.6,73.4,1.65,'center',600);
 em(210.6,129.2);em(229.6,107.2);em(244.6,80.8);em(290.6,76);tr(211.4,106.8);tr(275.2,107.7);tr(225,80.6,true);tr(230.2,33.6,true);
 fl(213.4,120.2);fl(270.6,93.6);fl(290.9,93.6,-1);T('s',270.4,89.4,2.3);T('ns',290.9,89.4,2.3);fl(210.2,16.8);fl(230.9,16.8,-1);fl(240.4,17,);fl(261,17,-1);T('V',210,12.4,2.3);T('mV',231.2,12.4,2.3);T('V',240.2,12.6,2.3);T('mV',261.2,12.6,2.3);
 // salida para ajustar las sondas
 x.strokeStyle=ne;x.lineWidth=.22;L([[284.6,18.2],[287.3,18.2],[281.9,4.8],[280,7.6]],true);x.stroke();T('5 V',285,15.6,1.9,'center',600);L([[282.2,11.5],[283,11.5],[283,13],[284.2,13],[284.2,11.5],[285,11.5]]);x.stroke();L([[282.2,9.6],[282.2,8.4]]);x.stroke();L([[280.9,8.4],[283.5,8.4]]);x.stroke();for(const a of[281.3,282.3,283.3]){L([[a,8.4],[a-.45,7.6]]);x.stroke()}
 // rótulos de las teclas: van sobre ellas
 for(const [k,a,b,w,h,f,t] of DO.B){x.fillStyle=k==='run'?'#24400a':'#1b1b1d';const s=f===1?(k==='c0'||k==='c1'?2.9:2.35):2.0;T(t,a+(f===2?.1:0),b,s,'center',700)}};
/* ----- lo impreso a la izquierda, bajo la pantalla y arriba ----- */
const cdIm2=x=>{const Y=v=>143-v,ne='#29292b',T=(t,a,b,h,al,w)=>{ciTx(x,t,a,Y(b)+h*.36,h,al,w)},L=(P,c)=>ciPo(x,P.map(p=>[p[0],Y(p[1])]),c);x.textBaseline='alphabetic';x.lineJoin='round';
 x.fillStyle='#e9e5da';L([[13.6,141.2],[104,141.2],[98.4,134.9],[12.6,134.9]],true);x.fill();x.fillStyle='#5b5c5f';L([[77,141.2],[104,141.2],[98.4,134.9],[71.4,134.9]],true);x.fill();x.fillStyle='#d98a2b';L([[75.9,141.2],[77,141.2],[71.4,134.9],[70.3,134.9]],true);x.fill();x.fillStyle=ne;T('OSCILOSCOPIO',16.4,138.1,3.7,'left',800);T('digital',47.6,138,3.3,'left',500);x.fillStyle='#e4e2da';T('2 canales',90,139.6,2.1,'center',600);T('20 MHz · 100 MS/s',87.2,136.8,2.1,'center',600);
 // del borde de la pantalla a las teclas de menú
 x.strokeStyle='#55534e';x.lineWidth=.26;for(const y of DO.sk){L([[177.2,y],[184.6,y]]);x.stroke()}
 x.fillStyle=x.strokeStyle=ne;T('CH1',116,24.4,4.3,'center',800);T('CH2',190.3,24.4,4.3,'center',800);x.lineWidth=.35;for(const [a,b] of[[116,0],[190.3,0]]){L([[a-5.4,21.7],[a+4.6,21.7]]);x.stroke();L([[a-4.6,20.7],[a+5.6,20.7]]);x.stroke()}
 T('1 MΩ,',109.8,13.6,2.9,'center',600);T('20 pF ≤ 300 V ef.',108.6,9.2,2.75,'center',600);T('400 V',188,15.6,2.9,'center',600);T('CAT II',190,11.6,2.9,'center',600);
 // toma coaxial con su masa
 for(const [a,b] of[[102.6,13.6],[190,6.6]]){x.lineWidth=.32;x.beginPath();x.arc(a,Y(b+.5),1.15,-.9,4.0);x.stroke();x.beginPath();x.arc(a,Y(b+.5),.42,0,7);x.fill();L([[a,b-.7],[a,b-1.9]]);x.stroke();L([[a-1.5,b-1.9],[a+1.5,b-1.9]]);x.stroke();for(const q of[-1.1,0,1.1]){L([[a+q,b-1.9],[a+q-.55,b-2.7]]);x.stroke()}}
 const avi=(a,b,s)=>{x.lineWidth=.36*s;L([[a-2*s,b-1.5*s],[a+2*s,b-1.5*s],[a,b+2*s]],true);x.stroke();x.fillRect(a-.2*s,Y(b+.75*s),.4*s,1.15*s);x.beginPath();x.arc(a,Y(b-.98*s),.24*s,0,7);x.fill()};avi(195.6,15.5,.95);avi(27.6,24.4,1.75);
 // encendido: suelto y pulsado
 x.lineWidth=.35;x.beginPath();x.arc(15,Y(26.3),1.25,0,7);x.stroke();x.fillRect(13.6,Y(24.5),2.8,1.7);x.fillRect(12.8,Y(22.8),4.4,.55);x.fillRect(20.3,Y(27.4),.55,2.1);x.fillRect(19.2,Y(23.7),2.8,.9);x.fillRect(18.4,Y(22.8),4.4,.55);
 // símbolo del conector de memoria, en relieve: casi del color de la caja
 x.strokeStyle=x.fillStyle='rgba(150,142,126,.75)';x.lineWidth=.34;L([[51,14.6],[59,14.6]]);x.stroke();x.beginPath();x.arc(51,Y(14.6),.75,0,7);x.fill();L([[59,15.3],[60.3,14.6],[59,13.9]],true);x.fill();L([[52.8,14.6],[54.4,16.2],[56,16.2]]);x.stroke();L([[54,14.6],[55.4,13],[56.6,13]]);x.stroke();x.fillRect(56.6,Y(13.5),1,1);x.beginPath();x.arc(56.4,Y(16.2),.5,0,7);x.fill()};
/* ----- el aparato. o: k, clave; trazo(x, w, h, estado): dibuja la pantalla ----- */
function osciDig(o){const O=apa(o.k),B=O.B=new Pieza(O.g),{W,H,t,h0,z0,L:LC}=DO,F=O.F=mul(MX(0,h0,0),MX(0,0,0,-t)),F0=O.F0=mul(F,MX(-.1505,0,0)),X=v=>v/1000,cr=cdCu;B.push(F0);
 // frente: una pieza con el hueco de la pantalla, el del panel de mandos, los de los dos conectores y el de la memoria
 const EM=ciE(7.4,31,176.6,127.2,5),PL=ciC(DO.P),US=ciR(64.6,11.6,78.0,17.6,.5,.008,2);
 ciX(B,cr,undefined,ciC([[50.5,0,1,2.3],[W,0,8,2.3],[W,H,7,2.3],[0,H,7,2.3],[0,18,.4,.15],[42,18,1.6,.7]]),{r:.0023,z1:-z0,n:5,s:.0046,H:[{C:EM,r:.0007,z1:-.0007},{C:PL,r:.0004,z1:-.0012},...DO.ch.map(([x,y])=>({C:ciO(x,y,11.2,48),r:.0004,z1:-.0006})),{C:US,r:.0002,z1:-.0090,mt:M.nik}]});
 // esquina del interruptor: una faceta que se mete hacia abajo
 const FA=new THREE.Matrix4().set(1,0,0,0,0,1,0,0,0,.2,1,-.0036,0,0,0,1);ciX(B,cr,FA,ciC([[0,0,7,2.3],[52,0,.1,0],[52,18,.1,0],[0,18,.4,2.3]]),{r:.0023,z1:-z0,n:5,s:.0042});
 // el interruptor: está dentro, encendido, y al tocarlo sale
 {const m=mul(MX(X(24.8),X(13.3),-.00094),MX(0,0,0,-.1974)),z=.00134;ciTec(B,cr,'on',m,ciPas(0,0,17.2,8.8,8),17.2,8.8,.0013,{c:.0014,r:.0008,fija:1,x0:1,mas(){B.add(ciArc(.00150,.00185,2.2,2.2+4.98,z,20),cdPl,m).add(rbox(.00036,.0019,.00006,.00002,.01,1),cdPl,mul(m,MX(0,.0015,z)))}})}
 for(const [a,b] of[[42.5,75],[227.5,259]])B.add(plancha(ciS([[a,0,1.6],[b,0,1.6],[b+3.6,10,.2],[a-3.6,10,.2]]),.0150,.0009,.016),cr,mul(MX(.1505,0,0),MX(0,0,0,t),MX(-.1505,-h0,-.0128))); // las patas plegables, abiertas: planas sobre la mesa
 // embocadura de la pantalla, cristal y teclas de menú
 B.add(ciT(EM,ciE(LC[0]-.2,LC[1]-.2,LC[2]+.2,LC[3]+.2,1.2),-.0006,-.0047),cr);const lc=[(LC[0]+LC[2])/2000,(LC[1]+LC[3])/2000,(LC[2]-LC[0])/1000,(LC[3]-LC[1])/1000];O.lc=lc;
 DO.sk.forEach((y,i)=>{ciTec(B,cdTe,'s'+i,MX(X(190.4),X(y),0),ciR(-5.6,-3.4,5.6,3.4,.9,.02,3),11.2,6.8,.0019,{c:.0010,ra:.0005});B.add(rbox(.0062,.00026,.0001,.00002,.02,1),cdSer,MX(X(174.1),X(y),-.00262,0,-Math.atan2(.0041,.0050)))});
 // panel de mandos, un poco hundido
 B.add(panG(.0950,.1390,.0031),cdPl,MX(.2506,.0708,DO.zp));
 // conectores en su taza, y ranura de la memoria
 for(const [x,y] of DO.ch){B.add(lathe([[.0112,-.0004],[.0084,-.0062],[0,-.0062]],.0006,48,{cell:.004}),cr,mul(MX(X(x),X(y),0),AZ)).add(lathe([[.0111,-.0002],[.0112,.0005],[.0118,.0006],[.0121,-.0001]],.0002,52),cr,mul(MX(X(x),X(y),0),AZ));ciBNC(B,MX(X(x),X(y),-.0062))}
 B.add(rbox(.0134,.0060,.0010,.0002,.01,1),M.blk2,MX(X(71.3),X(14.6),-.0086)).add(rbox(.0116,.0018,.0076,.0002,.01,1),M.pla,MX(X(71.3),X(15.7),-.0050));
 // teclas del panel
 const TC=ciTex(95,138,COARSE?11:14,cdImp),CAL=ciCal(TC,'cdA');
 for(const [k,x,y,w,h,f] of DO.B)ciTec(B,k==='run'?cdRu:k==='c0'?cdAm:k==='c1'?cdCi:k==='cop'?cdAz:cdTe,k,MX(X(x),X(y),DO.zp),f===1?ciPas(0,0,w,h,6):f===2?ciC([[-w/2,-h/2,.6],[w/2,-h/2,h/2-.05],[w/2,h/2,h/2-.05],[-w/2,h/2,.6]],.02,5):ciR(-w/2,-h/2,w/2,h/2,.7,.02,3),w,h,.0026,{c:.0013,mas(){B.add(ciQ([[x-w/2-203,y-h/2-2,x+w/2-203,y+h/2-2,DO.zp+.00266]],95,138,.203,.002),CAL)}}); // cada una, con su rótulo encima
 // patillas para ajustar las sondas
 for(const [y,a] of[[16.2,0],[8.6,.25]])B.add(rbox(.0030,.0062,.0010,.0003,.01,1),M.nik,MX(X(293.8),X(y),.0022,.35,0,a)).add(ring(.0010,.0021,-.0004,.0004,.0002,14),M.nik,mul(MX(X(294.6),X(y-2.6),.0036,0,.5),AZ)).add(rbox(.0036,.0070,.0004,.0001,.01,1),M.blk2,MX(X(293.6),X(y),.0001));
 B.pop();
 // carcasa de atrás: perfil con la espalda hundida
 B.push(F);{const P=[],m=(u,a,b)=>a+(b-a)*u,wb=.2840;for(let i=0;i<=14;i++){const u=i/14,e=Math.sin(Math.PI*Math.pow(u,.92));P.push([m(u,.0700,.0668)-.0130*Math.pow(Math.max(e,0),.8),.0160+.1070*u])}const E=y=>{const u=cl((y-.0160)/.1070,0,1)*14,i=Math.min(13,Math.floor(u));return P[i][0]+(P[i+1][0]-P[i][0])*(u-i)};
  // el costado es la cara (z hacia fuera) y la espalda, su canto: dos mitades que se juntan en el centro
  {const q=(z,y,r)=>[-z*1000,y*1000,r],C=ciC([q(.0200,.0022,.3),...[[.0200,.1412,.3],[.0625,.1416,3.5],[.0670,.1330,14]].map(v=>q(...v)),...P.slice(1,14).reverse().map(([z,y])=>q(z,y,46)),q(.0700,.0140,8),q(.0660,.0040,4)],.013,5);
   for(const s of[-1,1]){const K=s>0?new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(-1,0,0)):new THREE.Matrix4().makeBasis(V3(0,0,1),V3(0,1,0),V3(1,0,0));ciX(B,cdGr,mul(MX(-s*wb/2,0,0),K),C,{r:.0017,z1:-wb/2,s:.0085,n:4})}}
  B.add(ciF(ciC([[-150.5,0,8],[150.5,0,7],[150.5,143,7],[-150.5,143,7]]),0,[],0,.03),cdCu,mul(MX(0,0,-z0+.0002),MX(0,0,0,0,Math.PI))).add(rbox(.2880,.1390,.0040,.0010,.03,1),M.blk2,MX(0,.0716,-z0+.0004));
  // rejillas, asa y patas plegadas
  for(const s of[-1,1])for(let i=0;i<13;i++){const y=.0330+i*.0066,z=E(y),dz=(E(y+.002)-E(y-.002))/.004;B.add(rbox(.0560,.0026,.0012,.0006,.03,1),M.blk2,MX(s*.0960,y,-z+.0002,-Math.atan(dz)))}
  {const y=.14145,f=(x,z,w,d)=>B.add(rbox(w,.0010,d,.0002,.03,1),M.blk2,MX(x,y-.0003,-z));f(0,.0262,.1546,.0007);f(-.0776,.0420,.0007,.0312);f(.0776,.0420,.0007,.0312);B.add(rbox(.1540,.0012,.0300,.0005,.02,1),cdGr,MX(0,y,-.0418));B.add(rbox(.0300,.0058,.0010,.0004,.02,1),M.blk2,MX(0,.1262,-.0669))}
  for(const s of[-1,1]){B.add(rbox(.0210,.0250,.0060,.0016,.014,2),cdGr,MX(s*.0880,.0172,-.0700)).add(rbox(.0150,.0012,.0010,.0003,.02,1),M.blk2,MX(s*.0880,.0212,-.0732)).add(cyl(.0060,0,.0016,.0005,20),M.gom,MX(s*.1180,.0050,-.0616,Math.PI))}
  // placa de características, pegada siguiendo la curva, y tornillos
  {const tx=ciTex(56,29,COARSE?8:11,x=>{const w=56,h=29;x.textBaseline='alphabetic';x.fillStyle='#d3d4d2';x.beginPath();x.rect(.2,.2,w-.4,h-.4);x.fill();x.fillStyle='#24272b';ciTx(x,'Osciloscopio digital',3,6.4,3.4,'left',700);ciTx(x,'100-240 V ∼  50/60 Hz',3,12.2,2.7,'left',500);ciTx(x,'Potencia máx. 15 W',3,17,2.7,'left',500);ciTx(x,'2 canales · 20 MHz',3,21.8,2.7,'left',500);for(let i=0;i<34;i++)if((i*7919)%5<3)x.fillRect(38+i*.44,18.6,.26,6.6)}),P2=[],N2=[],U2=[],I2=[],n=10;for(let j=0;j<=n;j++){const y=.0650+.029*j/n,z=-E(y)-.00025,s=(E(y+.003)-E(y-.003))/.006;for(const i of[0,1]){P2.push((i?-1:1)*.028,y,z);const l=Math.hypot(1,s);N2.push(0,-s/l,-1/l);U2.push(i,j/n)}if(j){const a=2*j-2;I2.push(a,a+1,a+2,a+1,a+3,a+2)}}B.add(geo(P2,N2,I2,U2),ciCal(tx,'cdC'))}
  for(const [x,y] of[[-.132,.0220],[.132,.0220],[-.132,.1200],[.132,.1200]])tornC(B,mul(MX(x,y,-E(y)+.0008),MX(0,0,0,0,Math.PI),AZ),.0026,'cruz',M.nik,x*9+y*31);
  // costados: agarradero; a la izquierda, la toma de red
  for(const s of[-1,1])B.add(plancha(ciS([[24,20,2],[60,20,2],[52,62,2],[56,122,2],[24,122,2]]),.0012,.0004,.026,1),cdGr,mul(MX(s*(wb/2-.0002),0,0),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(0,1,0),V3(s,0,0))));
  const q=mul(MX(-wb/2-.0010,.0350,-.0440),MX(0,0,0,0,-Math.PI/2));B.add(rbox(.0290,.0235,.0022,.0008,.02,1),M.blk2,q);ciEnch(B,q);O.red=()=>O.sal(enM(F,{p:hacia(q,0,0,.0560),d:rumbo(q,0,0,1),m:q,c:'s'}))}
 B.pop();
 if(o.mas)o.mas(B,O);
 // calcomanías: el panel y el resto del frente
 {B.add(ciQ([[0,0,95,138,DO.zp+.00006]],95,138,.203,.002),CAL,F0);const T2=ciTex(200,143,COARSE?6:9,cdIm2),z=.00006;B.add(ciQ([[11,134.4,106,141.8,z],[91,4,126,27.6,z],[183,3,200,27.6,z],[11.5,20.6,33,29,z],[50,11.6,61,17.6,z],...DO.sk.map(y=>[177,y-1,185,y+1,z])],200,143,0,0),ciCal(T2,'cdB'),F0)}
 // la pantalla
 O.D=new Disp(COARSE?1200:1600,COARSE?720:960,o.trazo);O.mp=mat('#ffffff',.13,0,{map:O.D.t,envMapIntensity:.62,nocast:true,dust:.012,id:'cdL',frag:'totalEmissiveRadiance+=diffuseColor.rgb*1.16;diffuseColor.rgb*=.10;'});B.add(panG(lc[2],lc[3],.03),O.mp,mul(F0,MX(lc[0],lc[1],-.0046)));B.done();
 // las ruedas
 const R=O.R=new Ruedas(O.g);O.luces=(on,run)=>{const k=on+'|'+run;if(k===O._lu)return;O._lu=k;PALE.pon(cdRu,!on?'#8d8a80':run?'#58d018':'#c8261a',!on?null:run?[.16,.52,.02]:[.62,.04,.02]);PALE.pon(cdAm,null,on?[.060,.046,.004]:null);PALE.pon(cdCi,null,on?[.004,.034,.050]:null)}; // la tecla de marcha: verde, midiendo; roja, parado. Apagado, sin luz
 O.ki={};for(const [k,x,y] of DO.K)O.ki[k]=R.pone(mul(F0,MX(X(x),X(y),DO.zp)),[[CIRU.g,cdKn,12],...CIRU.a.map(a=>[a,cdAr,0])]);R.done();O.ka={};O.gira=(k,a)=>{O.ka[k]=a;return R.gira(O.ki[k],a)};DO.K.forEach(([k],i)=>O.gira(k,(i*1.7+.3)%6.28));
 // qué hay en un punto del frente (en la escena): una rueda o la pantalla
 const inv=new THREE.Matrix4();O.en=(p,g=1.5)=>{inv.copy(mul(O.W,F0)).invert();const q=p.clone().applyMatrix4(inv),x=q.x*1000,y=q.y*1000;if(q.z<-.010)return null;for(const [k,a,b] of DO.K)if(Math.hypot(x-a,y-b)<7.6+g)return ['k',k,a,b];if(x>LC[0]&&x<LC[2]&&y>LC[1]&&y<LC[3])return ['p',(x-LC[0])/(LC[2]-LC[0]),(y-LC[1])/(LC[3]-LC[1])];return null};
 O.pt=(x,y,z=0)=>hacia(mul(O.W,F0),X(x),X(y),z);O.nor=()=>rumbo(mul(O.W,F),0,0,1);O.ch=i=>mul(O.W,F0,MX(X(DO.ch[i][0]),X(DO.ch[i][1]),-.0062));
 // de frente: la pantalla sola (p) o el aparato entero
 O.vista=p=>{const n=O.nor(),c=p?O.pt(92.5,79):O.pt(150.5,74),T=2*Math.tan(CAM.fov*DEG/2),d=Math.max((p?.112:.168)/T,(p?.178:.322)/(T*CAM.aspect));return [c,d*1.05,Math.atan2(n.x,n.z),Math.asin(n.y)+.02]};O.cen=()=>O.pt(150.5,70,-.03);return O}
// contorno (THREE.Shape) con las esquinas redondeadas
const ciS=P=>new THREE.Shape(ciC(P,1).map(p=>new THREE.Vector2(p[0],p[1])));
// enchufe gris del cable de red, metido en su toma: el eje z de m sale del aparato
const ciGri=mat('#9b9a96',.56,0,{grain:.000020,gs:.022,cloud:.22,scr:.2,id:'cig'}),ciEnch=(B,m)=>{B.add(rbox(.0246,.0170,.0260,.0030,.012,2),ciGri,mul(m,MX(0,0,.0140))).add(rbox(.0190,.0130,.0120,.0040,.012,2),ciGri,mul(m,MX(0,0,.0310)));for(let i=0;i<5;i++)B.add(lathe([[0,0],[.0062-i*.0004,0],[.0062-i*.0004,.0024],[0,.0024]],.0006,18),ciGri,mul(m,MX(0,0,.0372+i*.0036),AZ));return B.add(cyl(.0036,.0360,.0570,.0004,14),ciGri,mul(m,AZ))};

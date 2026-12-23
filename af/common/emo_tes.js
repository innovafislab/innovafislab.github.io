/* ================= teslámetro con su sonda Hall ================= */
// El de las fotos: cifras rojas, alcance de 20, 200 o 2000 mT, campo continuo o alterno y mando de cero. Usa emo_fue.js (mandos y pilotos)
const TE={W:.2250,H:.1680,D:.2000,dis:[-.0385,.1265,.0850,.0290],rng:[-.0655,.0830],zer:[.0585,.0810],sw:[-.0117,.0830],son:[-.0665,.0300],nu:[-.0660,.0600]};
// pantalla: signo, media cifra y tres cifras; s: «signo|cifras|punto»
const teLED=()=>new Disp(884,302,(x,w,h,s)=>{x.fillStyle='#170303';x.fillRect(0,0,w,h);const g=x.createRadialGradient(w*.55,h*.5,20,w*.55,h*.5,w*.6);g.addColorStop(0,'rgba(120,14,8,.34)');g.addColorStop(1,'rgba(60,4,2,.05)');x.fillStyle=g;x.fillRect(0,0,w,h);if(s==='off')s='|    |-1';const [sg,c,dp]=s.split('|'),k=3.75,on='#ff4a26',of='rgba(255,60,30,.050)',p=(i,ch)=>{x.save();x.translate(150+i*178,54);x.scale(k,k);seg7(x,0,0,ch,on,of);x.restore()};
 for(const b of[26,0]){x.shadowColor='#ff2a10';x.shadowBlur=b;for(let i=0;i<4;i++){if(!i&&c[0]!=='1'){if(!b)p(0,' ');continue}p(i,c[i])}x.fillStyle=on;if(+dp>=0){x.beginPath();x.arc(150+dp*178+136,54+52*k+2,11,0,7);x.fill()}x.fillStyle=sg==='-'?on:of;x.fillRect(38,54+26*k-9,70,18)}x.shadowBlur=0});
// lectura en militeslas (null: fuera de alcance) para el alcance r (0, 1, 2)
const teL=(v,r)=>{const u=[.01,.1,1][r],n=v===null?9999:Math.round(Math.abs(v)/u),dp=[1,2,-1][r];if(n>1999)return (v<0?'-':'')+'|1   |-1';let d=String(n).padStart(4,'0').split('');for(let i=0;i<(dp<0?3:dp);i++){if(d[i]==='0')d[i]=' ';else break}return (v<0&&n>0?'-':'')+'|'+d.join('')+'|'+dp};
function teslametro(o){const O=apa(o.k),B=O.B=new Cuerpo(O.g),{W,H,D,dis,son,nu}=TE,F=O.F=cajaM(0,0,0,.10),Q=(x,y,z=0)=>MX(x,y,z),L=O.L=teLED();B.push(F);cajaAZ(B,W,H,D);espaldaPH(B,W,H,D,-.0600,.0450,['Teslámetro digital','230 V ∼  50/60 Hz','Fusible  T 0,1 A','20 / 200 / 2000 mT'],'tes');tomaRed(O,B,F,D,-.0600,.0450);
 // ventana de la pantalla, con su marco negro y el filtro rojo delante
 {const [x,y,w,h]=dis;B.add(crease(new THREE.ExtrudeGeometry((()=>{const s=rrS(new THREE.Shape(),-w/2-.0022,-h/2-.0022,w/2+.0022,h/2+.0022,.0014);s.holes.push(rrS(new THREE.Path(),-w/2,-h/2,w/2,h/2,.0006));return s})(),{depth:.0010,bevelEnabled:true,bevelThickness:.0004,bevelSize:.0004,bevelOffset:-.0004,bevelSegments:2,curveSegments:5}),40),M.blk2,Q(x,y,-.0002));
  const m=mat('#ffffff',.18,0,{map:L.t,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.7,nocast:true,dust:.02,id:'teled',frag:'totalEmissiveRadiance+=diffuseColor.rgb*1.25;diffuseColor.rgb*=.22;'});B.add(new THREE.PlaneGeometry(w,h),m,Q(x,y,.0004));O.mp=m}
 // cámara de cero: el agujero en el que se mete la sonda para ajustar el cero sin campo
 B.add(ring(.0024,.0040,-.0010,.0009,.0003,24),SKC.r,mul(Q(...nu),AZ)).add(G_HOLE,M.blk2,mul(Q(...nu),AZ));
 // toma de la sonda, con su clavija gris
 {const m=Q(...son);B.add(ring(.0076,.0106,0,.0026,.0006,44),M.blk2,mul(m,AZ)).add(ring(.0062,.0080,-.0004,.0036,.0005,40),M.nik,mul(m,AZ)).add(lathe([[0,.0020],[.0062,.0020],[.0070,.0040],[.0072,.0150],[.0064,.0166],[.0056,.0240],[.0040,.0300],[0,.0300]],.0007,40,{mod:KN(18,.03),r0:.0066}),M.gry,mul(m,AZ));O.son=()=>O.sal(enM(F,{p:hacia(m,0,0,.0298),d:rumbo(m,0,-.30,.954),m,c:'s'}))}
 // salida para el registrador
 hemb(B,Q(.0585,.0410),'r');hemb(B,Q(.0585,.0230),'b');
 frenteAZ(B,W,H,(x,X,Y)=>{tx(x,'Teslámetro',X(-81),Y(146),5.6,'left',700);tx(x,'mT',X(13),Y(119.4),17.5,'left',600);const [a,b]=TE.rng.map(v=>v*1000),[c,d]=TE.zer.map(v=>v*1000),[e,f]=TE.sw.map(v=>v*1000);
  x.lineWidth=.42;['20','200','2000'].forEach((t,i)=>{const g=(-52+52*i)*DEG,s=Math.sin(g),k=-Math.cos(g);x.beginPath();x.moveTo(X(a)+11.4*s,Y(b)+11.4*k);x.lineTo(X(a)+14*s,Y(b)+14*k);x.stroke();tx(x,t,X(a+(i-1)*17.2),Y(b+(i===1?16.4:10.8)),4.2,'center',700)});
  tx(x,'∼',X(e),Y(f+12.4),5.4,'center',700);tx(x,'⎓',X(e),Y(f-15.6),5.4,'center',700);tx(x,'Campo alterno',X(e+9.4),Y(f+5.4),4.1,'left');tx(x,'Campo continuo',X(e+9.4),Y(f-8.2),4.1,'left');
  tx(x,'0',X(c),Y(d+15.2),4.6,'center',700);for(const s of[-1,1]){x.beginPath();x.arc(X(c),Y(d),14.6,(-90+s*14)*DEG,(-90+s*46)*DEG,s<0);x.stroke();const g=(s*49)*DEG,u=X(c)+14.6*Math.sin(g),v=Y(d)-14.6*Math.cos(g),t=g+(s>0?0:Math.PI);x.beginPath();x.moveTo(u+1.9*Math.cos(t),v+1.9*Math.sin(t));x.lineTo(u-1.2*Math.sin(t)-.6*Math.cos(t),v+1.2*Math.cos(t)-.6*Math.sin(t));x.lineTo(u+1.2*Math.sin(t)-.6*Math.cos(t),v-1.2*Math.cos(t)-.6*Math.sin(t));x.closePath();x.fill()}
  x.setLineDash([1.5,1.1]);x.strokeRect(X(nu[0]*1000)-7,Y(nu[1]*1000)-5.6,14,11.2);x.setLineDash([]);tx(x,'Sonda',X(son[0]*1000),Y(43.6),4.4,'center',700);
  x.strokeRect(X(58.5)-4.4,Y(54.6)-4.4,8.8,8.8);x.beginPath();x.moveTo(X(58.5)-2.2,Y(54.6)+2.4);x.lineTo(X(58.5)+1.8,Y(54.6)+.6);x.lineTo(X(58.5)-1.8,Y(54.6)-.8);x.lineTo(X(58.5)+2.2,Y(54.6)-2.6);x.stroke()},'tes');
 // conmutador de campo: marco y balancín
 {const [x,y]=TE.sw;B.add(crease(new THREE.ExtrudeGeometry((()=>{const s=rrS(new THREE.Shape(),-.0066,-.0102,.0066,.0102,.0012);s.holes.push(rrS(new THREE.Path(),-.0050,-.0086,.0050,.0086,.0005));return s})(),{depth:.0012,bevelEnabled:true,bevelThickness:.0004,bevelSize:.0004,bevelOffset:-.0004,bevelSegments:2,curveSegments:4}),40),ME.neg,Q(x,y,-.0002)).add(rbox(.0100,.0172,.0010,.0002,.01),M.blk2,Q(x,y,-.0004))}
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 {const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(mul(F,Q(...TE.sw,.0006)));g0.add(g);const T=O.T=new Cuerpo(g,{quieto:true}),s=new THREE.Shape();s.moveTo(-.0082,-.0014);s.lineTo(.0082,-.0014);s.lineTo(.0082,.0040);s.quadraticCurveTo(.0040,.0024,0,.0024);s.quadraticCurveTo(-.0040,.0024,-.0082,.0040);s.closePath();const b=.0004;T.add(crease(new THREE.ExtrudeGeometry(s,{depth:.0096-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:8}).translate(0,0,b-.0048),40),ME.neg,new THREE.Matrix4().makeBasis(V3(0,1,0),V3(0,0,1),V3(1,0,0)));T.done();O.sw=ac=>{g.rotation.x=(ac?1:-1)*.16}}
 O.R=mandoG(O,F,...TE.rng,{a0:-52,a1:52,v1:2,rd:.024});O.Z=mandoG(O,F,...TE.zer,{a0:-1e4,a1:1e4,v0:-1e4,v1:1e4,rd:.020});
 // el valor se refresca unas tres veces por segundo
 let t0=0,pd=0,vl=null,rl=0;O.lee=(v,r)=>{vl=v;rl=r;const s=O.off?'off':teL(v,r);if(s===L.s){clearTimeout(pd);pd=0;return false}const now=performance.now();if(now-t0<330){if(!pd)pd=setTimeout(()=>{pd=0;if(O.lee(vl,rl))invalidate()},335-(now-t0));return false}t0=now;clearTimeout(pd);pd=0;return L.set(s)};O.ya=()=>{t0=0};
 O.vista=()=>{const n=rumbo(mul(O.W,F),0,0,1),d=.196/(2*Math.tan(CAM.fov*DEG/2)),w=.250/(2*Math.tan(CAM.fov*DEG/2)*CAM.aspect);return [hacia(mul(O.W,F),0,.0840,0),Math.max(d,w),Math.atan2(n.x,n.z),Math.max(.16,Math.asin(n.y)+.10)]};O.cen=()=>hacia(O.W,0,.11,0);return O}
/* ----- sonda axial, en su soporte: base de tonel, varilla y nuez. Marco propio: el sensor está sobre el origen, a y de la mesa; la sonda sale hacia +x ----- */
const SOX={l:.3000,m:.1000,st:.2620,h:.3050};
const soVar=mat('#d6d9db',.17,.95,{cloud:.14,scr:.08,dust:.03,id:'sov'}),soTub=mat('#aab0a9',.44,0,{grain:.000016,gs:.02,cloud:.25,scr:.25,id:'sot'});
function sondaAx(k,y=.2280){const O=apa(k),B=O.B=new Cuerpo(O.g),{l,m,st,h}=SOX,H=(x,u=0)=>mul(MX(x,y,0),MX(0,0,0,0,0,-Math.PI/2),MX(0,u,0));
 B.add(lathe([[0,0],[.0024,0],[.0030,.0008],[.0030,l+.002],[0,l+.002]],.0003,22,{cell:.03}),soTub,H(-.0012)).add(cyl(.0012,-.00025,.0004,.0001,14),M.blk2,H(-.0012)).add(ring(.0030,.00312,.0120,.0132,.0001,24),M.blk2,H(0));
 B.add(lathe([[.0030,0],[.0044,0],[.0050,.0030],[.0062,.0120],[.0062,.0170],[.0030,.0170]],.0004,30,{cl:true}),M.nik,H(l-.0150));
 // mango gris de cuatro caras, afilado en las puntas, con su placa
 const g=deforma(rbox(m,.0230,.0230,.0040,.010,3),(x,v,w,a,b,c)=>{const u=Math.abs(x)/(m/2),k=1-.22*sst(.88,1,u);return [x,v*k,w*k,a,b,c]});B.add(g,M.gry,MX(l+m/2,y,0));
 for(const q of[0,1])rotulo(B,.0560,.0150,14,(x,W,H)=>{x.fillStyle='#eceeec';x.beginPath();x.rect(0,0,W,H);x.fill();x.strokeStyle='#8b9296';x.lineWidth=.2;x.strokeRect(.4,.4,W-.8,H-.8);x.fillStyle='#23282c';tx(x,'Sonda Hall axial',W/2,6.4,4.4,'center',700);tx(x,'máx. 2000 mT',W/2,11.8,3.5,'center',500)},'soa',mul(MX(l+m/2,y,0),MX(0,0,0,q?-Math.PI/2:0),MX(0,0,.01162)));
 B.add(lathe([[0,0],[.0062,0],[.0060,.0060],[.0044,.0200],[.0036,.0240],[0,.0240]],.0006,26),M.gry,H(l+m-.0010));O.cab=()=>O.sal({p:V3(l+m+.0225,y,0),d:V3(1,0,0),c:'s'});
 // soporte
 barrelBase(B,st,-NZD,Math.PI*.80);rodV(B,st,-NZD,.0195,h,.005,soVar);nuezD(B,mul(MX(st,y,-NZD),MX(0,0,0,0,-Math.PI/2)),.005,.003);B.done();return O}

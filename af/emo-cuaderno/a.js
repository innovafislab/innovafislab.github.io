/* ================= el cuaderno de laboratorio ================= */
// Solo para la viñeta de «Introducción a la experimentación»: un cuaderno abierto con la tabla del ejemplo de la ficha (la resistencia de un cable de cobre a varias temperaturas) y, enfrente, la gráfica en papel milimetrado, todo hecho a mano
const DAT=[[8,.208],[16.5,.213],[23.5,.222],[32,.229],[40.5,.232],[54.5,.243]],AJ=(()=>{const n=DAT.length,mx=DAT.reduce((s,q)=>s+q[0],0)/n,my=DAT.reduce((s,q)=>s+q[1],0)/n;let a=0,b=0;for(const [x,y] of DAT){a+=(x-mx)*(y-my);b+=(x-mx)**2}a/=b;return {a,b:my-a*mx}})();
const PG={w:.1700,h:.2300,k:15}; // hoja, en metros, y puntos por milímetro
let sem=5;const al=()=>(sem=sem*16807%2147483647)/2147483647,q_az=(v,d)=>v+d*(2*al()-1),TAZ='#1c3c93',TLA='#3a3b40',TRO='#c1322a';
/* ----- a mano: letras que no salen dos veces iguales y rayas con el pulso de una regla barata ----- */
const mano=(x,t,X,Y,h,c=TAZ,cen=0)=>{x.save();x.fillStyle=c;x.textBaseline='alphabetic';x.textAlign='left';x.font='400 '+h*1.36+'px Mano';const T=[...t],W=T.map(q=>q==='Ω'?h*.86:x.measureText(q).width*.96),L=W.reduce((a,b)=>a+b,0);let u=X-(cen?L*cen:0);T.forEach((q,i)=>{x.save();x.globalAlpha=q_az(.90,.08);x.translate(u,Y+q_az(0,h*.030));x.rotate(q_az(0,.026));const s=q_az(1,.030);x.scale(s,s);
  if(q==='Ω'){x.lineWidth=h*.105;x.lineCap='round';x.strokeStyle=c;x.beginPath();x.moveTo(h*.06,-h*.02);x.lineTo(h*.27,-h*.03);x.bezierCurveTo(-h*.06,-h*.34,h*.06,-h*.80,h*.42,-h*.79);x.bezierCurveTo(h*.80,-h*.78,h*.86,-h*.33,h*.55,-h*.03);x.lineTo(h*.78,-h*.04);x.stroke()}else x.fillText(q,0,0);x.restore();u+=W[i]});x.restore();return L};
const raya=(x,x0,y0,x1,y1,g,c=TAZ,p=.10)=>{const n=26,L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;let v=0;const w=q_az(0,p*.8),f=q_az(0,3);x.save();x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';for(const [e,a] of[[1,.82],[.45,.35]]){x.lineWidth=g*e;x.globalAlpha=a;x.beginPath();for(let i=0;i<=n;i++){const t=i/n;v=v*.7+q_az(0,p*.10);const d=v+w*Math.sin(t*3+f)*.5;const X=x0+(x1-x0)*t-uy*d,Y=y0+(y1-y0)*t+ux*d;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}x.restore()};
// papel: blanco roto, con fibras apenas visibles
const papel=(x,W,H,c)=>{x.fillStyle=c;x.fillRect(0,0,W,H);x.save();for(let i=0;i<900;i++){x.globalAlpha=.022;x.strokeStyle=al()<.5?'#6b5f4a':'#ffffff';x.lineWidth=q_az(.10,.05);const X=al()*W,Y=al()*H,a=al()*6.3,l=1+al()*3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.6+q_az(0,.5),Y+Math.sin(a)*l*.6,X+Math.cos(a)*l,Y+Math.sin(a)*l);x.stroke()}x.restore()};
const cuadros=(x,W,H,izq)=>{x.save();x.strokeStyle='#8fa9d6';x.globalAlpha=.62;x.lineWidth=.13;x.beginPath();for(let a=2;a<W;a+=4){x.moveTo(a,0);x.lineTo(a,H)}for(let b=3;b<H;b+=4){x.moveTo(0,b);x.lineTo(W,b)}x.stroke();x.restore();
 // taladros del espiral
 x.save();for(let i=0;i<27;i++){const y=7.6+i*8.26,X=izq?W-5.6:5.6;x.fillStyle='#23252b';x.beginPath();const r=.8,a=4.0,b=4.3;x.moveTo(X-a/2+r,y-b/2);x.arcTo(X+a/2,y-b/2,X+a/2,y+b/2,r);x.arcTo(X+a/2,y+b/2,X-a/2,y+b/2,r);x.arcTo(X-a/2,y+b/2,X-a/2,y-b/2,r);x.arcTo(X-a/2,y-b/2,X+a/2,y-b/2,r);x.closePath();x.fill();x.globalAlpha=.25;x.strokeStyle='#000';x.lineWidth=.25;x.stroke();x.globalAlpha=1}x.restore()};
const lien=(w,h,f)=>canvasTex(Math.round(w*PG.k),Math.round(h*PG.k),(x,W,H)=>{x.setTransform(PG.k,0,0,PG.k,0,0);f(x,w,h);x.setTransform(1,0,0,1,0,0)});
/* ----- hoja de la izquierda: título, tabla y ajuste ----- */
const co=(v,n)=>v.toFixed(n).replace('.',',');
const hojaI=(x,W,H)=>{sem=71;papel(x,W,H,'#fbfaf4');cuadros(x,W,H,true);
 mano(x,'Resistencia de un cable de cobre',9,20,7.4);raya(x,9,23.4,148,22.6,.50,TRO,.35);
 const X=[14,76,146],y0=32,dy=15.2,n=DAT.length,y1=y0+17+n*dy;
 mano(x,'T (°C)',45,y0+8.1,7.2,TAZ,.5);mano(x,'± 0,5',45,y0+14.6,4.8,TRO,.5);mano(x,'R (Ω)',111,y0+8.1,7.2,TAZ,.5);mano(x,'± 0,001',111,y0+14.6,4.8,TRO,.5);
 for(let i=0;i<=n+1;i++){const y=i?y0+17+(i-1)*dy:y0;raya(x,X[0]-q_az(1.0,.7),y+q_az(0,.25),X[2]+q_az(1.1,.7),y+q_az(0,.25),i===1?.62:.42,TAZ,.22)}
 for(const q of X)raya(x,q+q_az(0,.2),y0-q_az(1.0,.7),q+q_az(0,.2),y1+q_az(1.1,.7),.45,TAZ,.22);
 DAT.forEach(([a,b],i)=>{const y=y0+17+i*dy+11.1;mano(x,co(a,1),45,y,9.0,TAZ,.5);mano(x,co(b,3),111,y,9.0,TAZ,.5)});
 // el ajuste
 let y=y1+15;const u=mano(x,'R = a·T + b',14,y,8.6);raya(x,14,y+3.0,14+u,y+2.7,.40,TRO,.25);y+=16.5;
 let w=mano(x,'a = (7,6 ± 0,5)·10',14,y,7.4);w+=mano(x,'−4',14+w+.4,y-4.4,4.4)+.8;mano(x,' Ω/°C',14+w,y,7.4);y+=15;mano(x,'b = 0,202 ± 0,002 Ω',14,y,7.4)};
/* ----- la hoja de la derecha y, pegado en ella, el papel milimetrado con la gráfica ----- */
const hojaD=(x,W,H)=>{sem=913;papel(x,W,H,'#fbfaf4');cuadros(x,W,H,false)},ML={w:146,h:186};
const milim=(x,W,H)=>{sem=407;papel(x,W,H,'#fdf8ee');const m=[8,8],C='#dd7f4c';x.save();x.strokeStyle=C;for(const [p,g,a] of[[1,.075,.50],[5,.13,.62],[10,.24,.80]]){x.globalAlpha=a;x.lineWidth=g;x.beginPath();for(let u=0;u<=W-2*m[0]+.01;u+=p){x.moveTo(m[0]+u,m[1]);x.lineTo(m[0]+u,H-m[1])}for(let v=0;v<=H-2*m[1]+.01;v+=p){x.moveTo(m[0],m[1]+v);x.lineTo(W-m[0],m[1]+v)}x.stroke()}x.restore();
 // ejes: 2 cm cada 10 °C y 2,5 cm cada 0,01 Ω; el vertical empieza en 0,20
 const ox=m[0]+20,oy=H-m[1]-20,ex=1.75,ey=2500,PX=T=>ox+T*ex,PY=R=>oy-(R-.20)*ey;
 raya(x,ox,oy+4,ox,PY(.2525),.72,TAZ,.18);raya(x,ox-4,oy,PX(63.5),oy,.72,TAZ,.18);
 for(const [a,b,s] of[[ox,PY(.2525),0],[PX(63.5),oy,1]]){const d=3.4,e=1.7;s?(raya(x,a,b,a-d,b-e,.62,TAZ,.05),raya(x,a,b,a-d,b+e,.62,TAZ,.05)):(raya(x,a,b,a-e,b+d,.62,TAZ,.05),raya(x,a,b,a+e,b+d,.62,TAZ,.05))}
 for(let T=10;T<=60;T+=10){raya(x,PX(T),oy-1.4,PX(T),oy+1.4,.55,TAZ,.05);if(T%20===0)mano(x,String(T),PX(T),oy+9.4,6.4,TAZ,.5)}
 for(let i=1;i<=5;i++){const R=.20+i*.01;raya(x,ox-1.4,PY(R),ox+1.4,PY(R),.55,TAZ,.05);mano(x,co(R,2),ox-3.0,PY(R)+2.3,6.0,TAZ,1)}
 mano(x,'0,20',ox-3.0,oy+2.3,6.0,TAZ,1);mano(x,'R (Ω)',ox+5,PY(.2525)+5.6,7.4);mano(x,'T (°C)',PX(63.5)-1,oy-4.6,7.4,TAZ,1);
 // la recta, a lápiz y con regla, y los puntos con sus barras de error
 const f=T=>AJ.a*T+AJ.b;raya(x,PX(2),PY(f(2)),PX(61),PY(f(61)),.80,TRO,.12);
 for(const [T,R] of DAT){const X=PX(T),e=.001*ey,g=.5*ex;raya(x,X,PY(R)-e,X,PY(R)+e,.70,TAZ,.05);for(const s of[-1,1]){raya(x,X-1.9,PY(R)+s*e,X+1.9,PY(R)+s*e,.70,TAZ,.05)}x.save();x.fillStyle=TAZ;x.beginPath();x.ellipse(X+q_az(0,.10),PY(R)+q_az(0,.10),1.42,1.30,al()*3,0,6.3);x.fill();x.restore()}
 mano(x,'R = a·T + b',PX(29),PY(.2118),7.6,TRO)};
/* ----- la forma del cuaderno ----- */
// hoja abierta: cerca del espiral casi plana, y con una onda muy suave hacia el canto. s: −1, la izquierda; 1, la derecha
const q_alto=(u,v,s)=>.0062+.0016*Math.sin(Math.PI*Math.min(1,u*1.05))+(s>0?.0052*Math.pow(cl((u-.72)/.28,0,1),2)*Math.pow(cl((v-.70)/.30,0,1),1.6):.0022*Math.pow(cl((u-.80)/.20,0,1),2)*Math.pow(cl((v-.78)/.22,0,1),2)),GAP=.0046;
const hoja=(w,h,s,x0,z0,dy,g=0)=>{const n=44,m=48,P=[],N=[],U=[],I=[],q=(u,v)=>{const X=x0+(s>0?u*w:-u*w),Z=z0+v*h,a=(Math.abs(X)-GAP)/PG.w,b=(Z+PG.h/2)/PG.h;return V3(X,q_alto(cl(a,0,1),cl(b,0,1),s)+dy,Z)};for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,p=q(u,v),d=1e-3,a=q(u+d,v).sub(q(u-d,v)),b=q(u,v+d).sub(q(u,v-d)),k=b.cross(a).normalize();if(k.y<0)k.negate();P.push(p.x,p.y,p.z);N.push(k.x,k.y,k.z);U.push(s>0?u:1-u,1-v)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;s>0?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}return geo(P,N,I,U)};
const CUA=(()=>{const O=apa('cua'),B=O.B=new Cuerpo(O.g),{w,h}=PG,hoj=(t,id,o={})=>mat('#ffffff',.92,0,Object.assign({map:t,id,side:THREE.DoubleSide,grain:.000010,gs:.02},o));
 O.t=[[lien(170,230,hojaI),170,230,hojaI],[lien(170,230,hojaD),170,230,hojaD],[lien(ML.w,ML.h,milim),ML.w,ML.h,milim]];
 B.add(hoja(w,h,-1,-GAP,-h/2,0),hoj(O.t[0][0],'cu0')).add(hoja(w,h,1,GAP,-h/2,0),hoj(O.t[1][0],'cu1'));
 // el resto de las hojas, debajo, algo desiguales, y las tapas de cartón
 const canto=mat('#ece9df',.92,0,{id:'cuc',frag:'{float y=vOP.y*5200.;diffuseColor.rgb*=.90+.12*step(.5,fract(y));}'}),tapa=mat('#26345c',.62,0,{id:'cut',grain:.000040,gs:.020,cloud:.2,scr:.3});
 for(const s of[-1,1]){for(let i=0;i<7;i++){const d=q_az(0,.0007),e=q_az(0,.0008);B.add(rbox(w-.0004,.00052,h-.0006,.0002,.01,1),canto,MX(s*(GAP+w/2)+d,.0021+i*.00056,e))}B.add(rbox(w+.0050,.0016,h+.0070,.0007,.02,2),tapa,MX(s*(GAP+w/2+.0012),.0009,0))}
 // el papel milimetrado, con cuatro trozos de cinta
 const x0=GAP+.0135,z0=-h/2+.0215;B.add(hoja(ML.w/1000,ML.h/1000,1,x0,z0,.00022),hoj(O.t[2][0],'cu2'));
 const cin=mat('#efe9d2',.34,0,{id:'cin',transparent:true,opacity:.42,depthWrite:false,nocast:true,order:4});for(const [u,v,a] of[[0,0,.72],[1,0,-.74],[0,1,-.80],[1,1,.70]]){const X=x0+u*ML.w/1000+(u?-1:1)*.0015,Z=z0+v*ML.h/1000+(v?-1:1)*.0015,g=new THREE.PlaneGeometry(.0290,.0125,10,4);g.rotateX(-Math.PI/2);g.rotateY(a);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,q_alto(cl((X+p.getX(i)-GAP)/PG.w,0,1),cl((Z+p.getZ(i)+PG.h/2)/PG.h,0,1),1)+.00050);g.translate(X,0,Z);g.computeVertexNormals();B.add(g,cin)}
 // espiral doble de alambre
 const al_=mat('#c9ccce',.26,.92,{id:'cue'});for(let i=0;i<27;i++){const z=-h/2+.0076+i*.00826;for(const d of[-.0011,.0011]){const c=[];for(let k=0;k<=26;k++){const t=(-24+228*k/26)*DEG;c.push([.0088*Math.cos(t),.0060+.0072*Math.sin(t),z+d*(1+.25*Math.cos(t*2))])}B.add(tube(c,.00052,40,8),al_)}}
 B.done();return O})();
/* ----- lápiz, sacapuntas no: goma ----- */
const LAP=(()=>{const O=apa('lap'),B=O.B=new Cuerpo(O.g),r=.0036,l=.1360,am=mat('#e2a21f',.36,0,{id:'lpa',clearcoat:.4,grain:.000008,gs:.02,scr:.3}),ma=mat('#dcb583',.78,0,{id:'lpm',cloud:.4,grain:.00003,gs:.012}),gr=mat('#2b2c30',.42,.3,{id:'lpg'}),go=mat('#d98f8a',.82,0,{id:'lpo',grain:.00003,gs:.01});
 const hex=new THREE.CylinderGeometry(r,r,l,6,1);B.add(crease(hex,20),am,MX(0,l/2,0));
 // punta: la madera, con las ondas que deja el sacapuntas en la pintura, y la mina
 B.add(lathe([[0,-.0190],[.0009,-.0190],[r*.985,0],[0,0]],.0002,48),ma).add(lathe([[0,-.0236],[.00022,-.0236],[.00095,-.0186],[0,-.0186]],.0001,24),gr);
 B.add(lathe([[0,l],[.0037,l],[.0037,l+.0036],[.0034,l+.0042],[.0034,l+.0060],[.0037,l+.0066],[.0037,l+.0110],[0,l+.0110]],.0004,36),M.nik).add(lathe([[0,l+.0106],[.0033,l+.0106],[.0033,l+.0180],[.0024,l+.0200],[0,l+.0204]],.0008,36),go);B.done();O.g.rotation.order='YXZ';return O})();
const GOM=(()=>{const O=apa('gom'),B=O.B=new Cuerpo(O.g),bl=mat('#f1efe9',.80,0,{id:'gob',grain:.00004,gs:.012,cloud:.25}),fu=mat('#2f5fa8',.52,0,{id:'gof',cloud:.15});B.add(rbox(.0480,.0118,.0215,.0028,.012,4),bl,MX(0,.0060,0)).add(rbox(.0300,.0126,.0223,.0010,.012,2),fu,MX(.0092,.0063,0));B.done();return O})();
// las letras, cuando ha llegado la fuente
document.fonts.load('40px Mano','aRΩ0').then(()=>{for(const [t,w,h,f] of CUA.t){const c=t.image,x=c.getContext('2d');x.setTransform(PG.k,0,0,PG.k,0,0);f(x,w,h);x.setTransform(1,0,0,1,0,0);t.needsUpdate=true}window.__mano=1;invalidate()});

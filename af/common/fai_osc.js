/* ================= osciloscopio digital de dos canales, con pantalla de 7 pulgadas ================= */
// El del laboratorio (fotos del 30 oct 2026 y dibujos de su manual): marco crema, caja gris con el asa plegada encima, pantalla a la izquierda y los mandos a la derecha. De pie sobre sus dos patas. Usa fai_pal.js
// Marco propio, en milímetros: x, a la derecha desde el centro; y, desde la mesa; z = 0, la cara del marco
const OD={W:301,y0:5.4,y1:152,R:7,b:2.4,d:13.5,X:148.1,yc:139.7,lcd:[-58.05,85.85,154.08,85.92,-4.9],ch1:[-16.5,22.1],ch2:[17,22.1],ch:-9.5,pan:-.35,
 T:[125.95,102.28],P:[65.67,102.28],Y1:[65.67,77.5],Y2:[95.8,77.5],V1:[65.67,26.2],V2:[95.8,26.2],M:[69.5,128.1],D:[125.95,75.45]};
const FO={cre:fp('#e2dbcd',.50,0,{grain:.000030,gs:.020,cloud:.22,scr:.10,gri:.55}),pan:fp('#c8c7bf',.50,0,{grain:.000008,gs:.020,cloud:.18,scr:.10,gri:.5}),caj:fp('#747274',.56,.02,{grain:.000045,gs:.022,cloud:.22,scr:.22,gri:.4}),asa:fp('#8f8d92',.50,.02,{grain:.000030,gs:.022,cloud:.2,scr:.25,wear:.25}),
 tec:fp('#aaa69e',.44,0,{cloud:.2,scr:.08,gri:.5}),sof:fp('#565252',.52,0,{grain:.000012,gs:.02,cloud:.2,scr:.12}),man:fp('#e8e3d6',.36,0,{cloud:.25,scr:.12,gri:.6}),azu:fp('#5f7fb8',.42,0,{scr:.05}),
 ch1:fp('#cfbd4c',.42,0,{cloud:.2,gri:.5}),ch2:fp('#3a87a0',.42,0,{cloud:.2,gri:.5}),cop:fp('#8b9cc0',.42,0,{cloud:.2,gri:.5}),ltn:fp('#9b9ca0',.30,.90,{cloud:.3,scr:.3}),red:fp('#9a968e',.50,0,{grain:.000030,gs:.02,cloud:.2}),roj:fp('#bb1f38',.28,0,{cloud:.2,scr:.1,dust:.02,gri:0}),lcd:fp('#07080c',.20,0,{dust:0,gri:0})};
const FOR=mat('#c9f28a',.40,0,{id:'forun',frag:'totalEmissiveRadiance+=vec3(.30,.78,.04);'}); // tecla «Marcha/Paro», encendida
/* ----- mando: cuerpo de doce planos muy suaves, tres arcos azules y un hoyuelo en el centro. Gira con su grupo ----- */
const G_MOD=lathe([[0,-.0010],[.0076,-.0010],[.0076,.0010],[.0071,.0112],[.0064,.0120],[.0040,.0120],[.0034,.0115],[0,.0112]],.0006,120,{mod:t=>1-.030*Math.pow(Math.abs(Math.sin(6*t)),1.25),r0:.0060,fs:2}),G_MOA=(()=>{const M=new Malla();for(let i=0;i<3;i++){const a=(90+i*120)*DEG,h=43*DEG,A=[],B=[];for(let j=0;j<=12;j++){const t=a-h+2*h*j/12;A.push([5.75*Math.cos(t),5.75*Math.sin(t)]);B.push([4.35*Math.cos(t),4.35*Math.sin(t)])}M.cara([...A,...B.reverse()],[],12.03)}return M.geo()})();
const mandoOD=(B,m)=>B.add(G_MOD,FO.man,mul(m,AZ)).add(G_MOA,FO.azu,m);
// mando que se maneja: O, aparato; F, matriz de su frente; (x, y, z), su sitio; o: a0, a1, ángulos de los extremos (grados, 0 arriba); v0, v1, valores; rd, radio en el que se coge (m)
function mandoGF(O,F,x,y,z,o){const g0=new THREE.Group(),g=new THREE.Group(),m=mul(F,MX(x,y,z)),I=new THREE.Matrix4();O.g.add(g0);g0.applyMatrix4(m);g0.add(g);const B=new CuerpoF(g);o.dib(B);B.done();const K=Object.assign({a0:-135,a1:135,v0:0,v1:1,rd:.012},o,{B,g,O});
 K.an=v=>K.a0+(K.a1-K.a0)*(v-K.v0)/(K.v1-K.v0);K.va=a=>K.v0+(K.v1-K.v0)*(a-K.a0)/(K.a1-K.a0);K.pon=v=>{const r=-K.an(v)*DEG;if(g.rotation.z===r)return false;g.rotation.z=r;return true};K.N=()=>rumbo(mul(O.W,F),0,0,1);K.ang=p=>{I.copy(mul(O.W,m)).invert();const q=p.clone().applyMatrix4(I);return [Math.atan2(q.x,q.y)/DEG,Math.hypot(q.x,q.y)]};
 const d=new THREE.Mesh(new THREE.CircleGeometry(K.rd,30),new THREE.MeshBasicMaterial({visible:false}));d.position.z=o.zd??.0125;d.userData={pick:true,noFit:true};g0.add(d);K.d=d;return K}
// manejarlo: arrastrar alrededor, o la rueda. c: get, set, p: paso de cada muesca de la rueda; esc: valores enteros (con muescas)
function mandoKF(k,K,c,dbl){tag(K.B,k);K.d.userData.k=k;const lim=v=>cl(v,Math.min(K.v0,K.v1),Math.max(K.v0,K.v1));KEYS[k]={wheel(n){c.set(lim(c.get()+n*c.p))},grab(h){const n=K.N(),p=planePt(n,h.point);if(!p)return null;let [a,r0]=K.ang(p),s=K.an(c.get()),y0=null,x0=null;const A=Math.min(K.a0,K.a1),B=Math.max(K.a0,K.a1);return {move(e){const q=planePt(n,h.point);if(!q)return;const [b,r]=K.ang(q);let d=((b-a)%360+540)%360-180;if(r<.0022)d=0;a=b;s=cl(s+d,A,B);const v=K.va(s);c.set(c.esc?Math.round(v):v)}}},dbl}}
/* ----- la pantalla: 800 × 480 puntos; 15,2 × 8 cuadros de 50 puntos. trazo: lo dibuja la práctica ----- */
const OP={x0:20,y0:21,u:50,w:760,h:400,cx:400,cy:221};
// lo que no cambia: el fondo, la cuadrícula y la banda azul, en puntos de la pantalla
const fonOD=x=>{const {x0,y0,u,w,h,cx,cy}=OP;x.fillStyle='#05070d';x.fillRect(0,0,800,480);
  const li=(a,b,c,d)=>{x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};x.strokeStyle='#7f8d9e';x.lineWidth=1.1;for(let i=-7;i<=7;i++)if(i)li(cx+i*u,y0,cx+i*u,y0+h);for(let j=-3;j<=3;j++)if(j)li(x0,cy+j*u,x0+w,cy+j*u);
  x.fillStyle='#c9d2dc';for(let i=-37;i<=37;i++){const X=cx+i*10;x.fillRect(X-.75,cy-1.5,1.5,3)}for(let j=-19;j<=19;j++)x.fillRect(cx-1.5,cy+j*10-.75,3,1.5);for(const i of[-5,5]){x.fillRect(cx+i*u-5,cy-.75,10,1.5);x.fillRect(cx+i*u-.75,cy-5,1.5,10)}
  x.strokeStyle='#dfe6ee';x.lineWidth=2;x.strokeRect(x0,y0,w,h);x.lineWidth=1.4;for(let i=-37;i<=37;i++){const X=cx+i*10;li(X,y0,X,y0+(i%5?4.5:7));li(X,y0+h,X,y0+h-(i%5?4.5:7))}for(let j=-19;j<=19;j++){const Y=cy+j*10;li(x0,Y,x0+(j%5?4.5:7),Y);li(x0+w,Y,x0+w-(j%5?4.5:7),Y)}
  const g=x.createLinearGradient(0,441,0,480);g.addColorStop(0,'#2c5a9c');g.addColorStop(1,'#24508f');x.fillStyle=g;x.fillRect(0,441,800,39);
  // barra de arriba: en marcha, y la memoria con la ventana que se ve
  x.fillStyle='#3fd23a';x.beginPath();x.moveTo(30,4);x.lineTo(43,11);x.lineTo(30,18);x.fill()};
const pantOD=trazo=>{const K=COARSE?1.5:2,W=800*K,H=480*K,f=document.createElement('canvas');f.width=W;f.height=H;{const x=f.getContext('2d');x.scale(K,K);fonOD(x)}
 return new Disp(W,H,(x,a,b,s)=>{x.setTransform(1,0,0,1,0,0);x.drawImage(f,0,0);x.setTransform(K,0,0,K,0,0);trazo(x,s);x.setTransform(1,0,0,1,0,0)})};
/* ----- el aparato. o: k, clave; trazo ----- */
function osciloscopioD(o){const O=apa(o.k),B=O.B=new CuerpoF(O.g),{W,y0,y1,R,b,d,X,yc}=OD,F=O.F=new THREE.Matrix4(),yb=y0+b,yt=y1-b,ri=R-b,Q=(x,y,z=0)=>MX(mm(x),mm(y),mm(z)),SM=(a,c,v)=>{const t=cl((v-a)/(c-a),0,1);return t*t*(3-2*t)};
 // altura de la cara del marco: la franja del rótulo se mete hacia atrás según sube; abajo a la izquierda, el rebaje del interruptor
 const zf=(x,y)=>{if(y>yc)return -.40*(y-yc)*(1-SM(33.5,38.5,x-(y-yc)*.95));if(y<28&&x<-90){const u=-105.6+(28-y)*.347;return -1.1*Math.min(SM(28,26.4,y),1-SM(u-2,u,x))}return 0};
 const Lo=cRec(-139.1,38.1,23.1,133.4,1.8,4),Li=cRec(-135.3,42,19.2,129.7,1.3,4),PC=cPol([[49.84,8.04,1.6],[129.3,8.04,1],[138.97,28.47,1.6],[145.35,28.47,1.2],[145.35,145.44,2.2],[59.8,145.44,1],[49.84,135.48,1]],4),RC=cPol([[133.4,9.4,1.2],[143.4,9.4,3],[146.2,13,2.5],[146.2,26,1.2],[140.9,26,1.2]],4);
 {const M=new Malla(),usb=cRec(-85,19.4,-72,25,.3,1);
  // cara principal: por debajo de la franja y a la derecha del rebaje del interruptor
  M.cara([[-98.6,yb],[X-ri,yb],...[1,2,3,4,5].map(i=>{const t=-Math.PI/2+i/6*Math.PI/2;return [X-ri+ri*Math.cos(t),yb+ri+ri*Math.sin(t)]}),[X,yb+ri],[X,yc],[-X,yc],[-X,28],[-105.6,28]],[Lo,PC,cCir(...OD.ch1,10.9,44),cCir(...OD.ch2,10.9,44),usb,cDes(RC,.4)]).corta(9);
  const P=new Malla();{const xs=[-143.5];for(let x=-130;x<32;x+=13.5)xs.push(x);for(let x=32;x<=49;x+=1.7)xs.push(x);for(const x of[60,74,88,102,116,130,143.5])xs.push(x);const ys=[yc,yc+1.2,yc+3,yc+5,yc+7.4,yt];for(let i=0;i+1<xs.length;i++)for(let j=0;j+1<ys.length;j++){const p=(a,c)=>[xs[a],ys[c],zf(xs[a],ys[c])];P.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1))}}
  for(const s of[-1,1]){const C=[[143.5,yc],[X,yc],[X,yt-ri]];for(let i=1;i<=6;i++){const t=i/6*Math.PI/2;C.push([X-ri+ri*Math.cos(t),yt-ri+ri*Math.sin(t)])}C.push([143.5,yt]);P.cara(C.map(p=>[s*p[0],p[1]]),[],zf)}M.mas(P);
  // rebaje del interruptor
  const S=new Malla();S.cara([[-X+ri,yb],[-100.6,yb],[-106.9,26.6],[-X,26.6],[-X,yb+ri],...[1,2,3,4,5].map(i=>{const t=Math.PI+i/6*Math.PI/2;return [-X+ri+ri*Math.cos(t),yb+ri+ri*Math.sin(t)]})],[cRec(-138.6,10.6,-114,26,5.2,5)],-1.1).refina(11);M.mas(S);M.quad([-106.9,26.6,-1.1],[-105.6,28,0],[-X,28,0],[-X,26.6,-1.1]).quad([-100.6,yb,-1.1],[-98.6,yb,0],[-105.6,28,0],[-106.9,26.6,-1.1]);
  // hoyo suave en el que va la tecla de encendido
  {const e=[];for(const [q,z] of[[0,-1.1],[.7,-1.35],[2.2,-2.3],[3.2,-2.6]])e.push(cRec(-138.6+q,10.6+q*.75,-114-q,26-q*.75,Math.max(2,5.2-q*.6),5).map(p=>[p[0],p[1],z]));M.une(e.reverse(),{auto:false,inv:true}).cara(e[0].map(p=>[p[0],p[1]]),[],-2.6)}
  // embocadura de la pantalla
  M.une([Li.map(p=>[p[0],p[1],-5]),Li.map(p=>[p[0],p[1],-3.7]),cDes(Li,.35).map(p=>[p[0],p[1],-3.45]),cDes(Lo,-.35).map(p=>[p[0],p[1],-.22]),Lo.map(p=>[p[0],p[1],0])],{auto:false,inv:true});
  // paredes del hueco del panel, del USB y del rincón de la patilla de calibrado
  M.une([PC.map(p=>[p[0],p[1],-1.2]),PC.map(p=>[p[0],p[1],0])],{auto:false,inv:true}).une([usb.map(p=>[p[0],p[1],-6]),usb.map(p=>[p[0],p[1],0])],{auto:false,inv:true});
  // canto redondeado, costados y vuelta por detrás
  {const C=[],na=6,arc=(cx,cy,a)=>{for(let i=0;i<=na;i++){const t=a+i/na*Math.PI/2;C.push([cx+ri*Math.cos(t),cy+ri*Math.sin(t),Math.cos(t),Math.sin(t)])}},seg=(L,h,s)=>{for(const v of L)C.push(h==='x'?[v,s,0,s>50?1:-1]:[s,v,s>0?1:-1,0])};
   seg([-130,-115,-100.6,-98.6,-84,-70,-55,-40,-25,-10,5,20,35,50,65,80,95,110,122,132.2],'x',yb);arc(X-ri,yb+ri,-Math.PI/2);seg([26.4,40,55,70,85,100,115,128,yc],'y',X);arc(X-ri,yt-ri,0);seg([130,116,102,88,74,60,49,47.3,45.6,43.9,42.2,40.5,38.8,37.1,35.4,32,18,5,-8,-22,-36,-49,-63,-76,-90,-103,-117,-130],'x',yt);arc(-X+ri,yt-ri,Math.PI/2);seg([yc,128,115,100,85,70,55,40,28,26.6],'y',-X);arc(-X+ri,yb+ri,Math.PI);
   const Rw=[];for(let i=0;i<=4;i++){const t=i/4*Math.PI/2;Rw.push(C.map(p=>[p[0]+p[2]*b*Math.sin(t),p[1]+p[3]*b*Math.sin(t),zf(p[0],p[1])-b*(1-Math.cos(t))]))}for(const k of[.5,1])Rw.push(C.map(p=>[p[0]+p[2]*b,p[1]+p[3]*b,(zf(p[0],p[1])-b)*(1-k)-(d-.5)*k]));for(const [e,z] of[[-.5,-d],[-5,-d]])Rw.push(C.map(p=>[p[0]+p[2]*(b+e),p[1]+p[3]*(b+e),z]));M.une(Rw.reverse(),{auto:false})}
  B.add(M.geo(32),FO.cre)}
 // refuerzo por detrás de la cara: si el dibujo deja una rendija, detrás hay lo mismo
 B.add(rbox(.288,.003,.004,.0004,.05),FO.cre,Q(0,yc,-6.2));
 /* pantalla y su lengüeta roja */
 {const [cx,cy,w,h,z]=OD.lcd;B.add(rbox(mm(w+3.4),mm(h+4),.003,.0004,.03),FO.lcd,Q(cx,cy,z-1.7));O.D=pantOD(o.trazo);O.mp=mat('#ffffff',.17,0,{map:O.D.t,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.50,nocast:true,dust:.012,id:'odp',frag:'totalEmissiveRadiance+=diffuseColor.rgb*1.10;diffuseColor.rgb=diffuseColor.rgb*.10+vec3(.0035,.004,.0055);'});const g=panG(mm(w),mm(h),.02);B.add(g,O.mp,Q(cx,cy,z));
  B.add(new Malla().cara(cPol([[cx+w/2-7.2,cy+h/2+.7],[cx+w/2-7.2,cy+h/2-3.6,1.4],[cx+w/2-4.2,cy+h/2-6.4,1.6],[cx+w/2+.5,cy+h/2-6.4],[cx+w/2+.5,cy+h/2+.7]],3),[],z+.16).geo(),FO.roj)}
 /* panel de mandos */
 {const M=new Malla().cara(PC,[],OD.pan).corta(4.5);B.add(M.geo(),FO.pan)}
 // rincón de la patilla de calibrado
 {const M=new Malla().cara(RC,[],-3.2).refina(6);M.une([RC.map(p=>[p[0],p[1],-3.2]),RC.map(p=>[p[0],p[1],-.4]),cDes(RC,.4).map(p=>[p[0],p[1],0])],{auto:false,inv:true});B.add(M.geo(),FO.cre).add(new Malla().cara(cRec(139.6,11.4,144.6,24.4,.5,2),[],-3.14).geo(),FM.osc);
  B.add(rbox(.0030,.0080,.0008,.0003,.01),FO.ltn,mul(Q(142.4,20.3,-1.2),MX(0,0,0,0,.18,-.10))).add(ring(.0006,.0017,-.0004,.0004,.0002,18),FO.ltn,mul(Q(142,15.2,-.7),MX(0,0,0,0,.3),AZ)).add(ring(.0007,.0019,-.0004,.0004,.0002,18),FO.ltn,mul(Q(141.6,10.6,-.7),MX(0,0,0,0,.3),AZ)).add(rbox(.0012,.0050,.0008,.0003,.01),FO.ltn,Q(144.4,13,-1.6))}
 /* conectores de los canales, en sus pozos */
 for(const c of[OD.ch1,OD.ch2]){B.add(lathe([[.0109,-.0012],[.0109,.0006],[.0099,.0008],[.0095,.0004],[.0088,-.0093],[0,-.0095]],.0003,52,{fs:2}),FO.man,mul(Q(...c),AZ));bncF(B,Q(...c,OD.ch),{tuerca:false})}
 /* USB y tecla de encendido */
 B.add(rbox(.0126,.0052,.0008,.0003,.01),FM.osc,Q(-78.5,22.2,-6)).add(frameSweep([[-.0006,0],[-.0006,.0062],[-.0001,.0062],[-.0001,0]],.0063,.0026,.0004,.0001),FO.ltn,mul(Q(-78.5,22.2,-6.1),MX(0,0,0,Math.PI/2))).add(rbox(.0108,.0018,.0052,.0002,.01),FM.osc,Q(-78.5,23.0,-3.4));for(let i=0;i<4;i++)B.add(rbox(.0011,.0002,.0046,.0001,.01),FM.bra,Q(-82.3+i*2.53,22.0,-3.4));
 B.add(prisma(cRec(-134.8,14.4,-117.8,23.6,4.5,7),-3,.1,.9,{n:4,ref:7}).geo(),FO.cre).add(new Malla().cara(cRec(-135.2,14.0,-117.4,24,4.9,7),[],-2.55).geo(),FM.osc);
 /* teclas junto a la pantalla */
 for(let i=0;i<5;i++){const y=114.3-14*i;B.add(new Malla().cara(cRec(33.1,y-3.6,44.3,y+3.6,1.5,3),[],.05).geo(),FM.osc).add(prisma(cRec(33.4,y-3.3,44,y+3.3,1.3,3),-1,2.9,.7,{ref:6}).geo(),FO.sof)}
 /* teclas del panel: [x, y, ancho, alto, radios, material, rótulo, tamaño] */
 const xk=p=>65.8+(p-470.5)*.25538,yk=p=>102.28-(p-352)*.25538,TK=[],tec=(x,y,w,h,r,mt,t,s=2)=>{const C=cRec(x-w/2,y-h/2,x+w/2,y+h/2,r,4);B.add(new Malla().cara(cDes(C,.26),[],OD.pan+.05).geo(),FM.osc).add(prisma(C,OD.pan-.4,2.75,.6,{ref:6}).geo(),mt);TK.push({w:w-.8,h:h-.6,m:Q(x,y,2.79),f:(c,a,b)=>{c.fillStyle='#26282b';tW(c,t,a/2,b/2+s*.36,s,a-.9)}})};
 for(const [i,t] of['Utilidad','Autoajuste','Marcha/Paro','Medir','Adquirir','Cursores'].entries()){const x=xk([594.5,667.5,734][i%3]),y=yk(i<3?226:277),fin=i%3===2;tec(x,y,10,5.7,fin?[.7,2.8,2.8,.7]:.7,i===2?FOR:FO.tec,t,1.85)}
 tec(xk(588),yk(352),11.8,5.7,2.8,FO.tec,'HOR',2.5);tec(xk(530),yk(509),11.8,5.7,2.8,FO.tec,'Mat.',2.3);tec(xk(470.5),yk(564),11.8,5.7,2.8,FO.ch1,'CH1',2.4);tec(xk(588),yk(564),11.8,5.7,2.8,FO.ch2,'CH2',2.4);tec(xk(706),yk(533),11.8,5.7,2.8,FO.tec,'Menú',2.3);tec(xk(706),yk(592),11.8,5.7,2.8,FO.tec,'Forzar',2.2);tec(xk(706),yk(650),11.8,5.7,2.8,FO.cop,'Copiar',2.2);
 letreros(B,TK,COARSE?14:22,'odt');
 /* mandos que aquí no se usan */
 for(const [k,a] of[['M',.4],['Y2',1.1],['V2',2.3],['D',.75]])mandoOD(B,mul(Q(...OD[k],OD.pan+.2),MX(0,0,0,0,0,a)));
 /* serigrafía del panel */
 {const w=95.4,h=137.2,cx=97.6,cy=76.74,X=v=>v-cx+w/2,Y=v=>h/2-(v-cy),px=p=>X(xk(p)),py=p=>Y(yk(p));serig(B,mm(w),mm(h),COARSE?9:15,(c)=>{const ink='#2f3135',cla='#4a4d52',T=(t,a,b,s,an='center',p=600)=>{c.fillStyle=ink;tF(c,t,px(a),py(b)+s*.36,s,an,p)},L=(P,z)=>{c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](px(p[0]),py(p[1])));if(z)c.closePath();c.stroke()},zona=(P,t,a,b,s=2.15)=>{c.fillStyle='#6d7076';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](px(p[0]),py(p[1])));c.fill();c.fillStyle='#24262a';tF(c,t,px(a),py(b)+s*.36,s,'center',700)},
   pul=(a,b,t,t2)=>{c.fillStyle='#1f2124';const x=px(a),y=py(b);c.fillRect(x-.35,y-2.3,.7,1.1);c.beginPath();c.moveTo(x-.8,y-1.5);c.lineTo(x+.8,y-1.5);c.lineTo(x,y-.7);c.fill();c.beginPath();c.moveTo(x-.95,y-.5);c.lineTo(x+.95,y-.5);c.lineTo(x+1.25,y+1.2);c.lineTo(x-1.25,y+1.2);c.fill();c.fillRect(x-1.8,y+1.2,3.6,.28);if(t)tF(c,t,x,y+3.1,1.55,'center',700);if(t2)tF(c,t2,x,y+4.8,1.55,'center',700)},
   fle=(a,b,s)=>{c.strokeStyle='#1f2124';c.fillStyle='#1f2124';const x=px(a),y=py(b);c.lineWidth=.35;c.beginPath();c.moveTo(x+s*.2,y-4.4);c.quadraticCurveTo(x+s*1.5,y-1.6,x+s*.9,y+.6);c.stroke();c.beginPath();c.moveTo(x-s*.35,y+.1);c.lineTo(x+s*2.0,y+.75);c.lineTo(x+s*.3,y+3);c.fill()},
   rom=(a,b,v)=>{c.strokeStyle='#33363a';c.lineWidth=.22;const x=px(a),y=py(b);for(const s of[-1,1]){c.beginPath();if(v){c.moveTo(x-1,y+s*.3);c.lineTo(x+1,y+s*.3);c.lineTo(x,y+s*2)}else{c.moveTo(x+s*.3,y-1);c.lineTo(x+s*.3,y+1);c.lineTo(x+s*1.9,y)}c.closePath();c.stroke()}},
   arc=(a,b,col,r0,r1)=>{c.fillStyle=col;c.beginPath();c.arc(px(a),py(b),r1,Math.PI,0);c.arc(px(a),py(b),r0,0,Math.PI,true);c.fill()};
  c.strokeStyle=cla;c.lineJoin='round';c.lineWidth=.26;
  L([[424,379],[424,304],[430,298],[507,298],[518,306],[536,306],[546,298]]);L([[632,298],[641,306],[657,306],[667,298],[752,298],[764,308],[764,393],[655,393],[645,382]]);L([[424,379],[536,379],[546,371],[642,371],[646,382]]);
  L([[424,585],[424,397],[538,397],[551,386]]);L([[640,385],[640,585]]);L([[652,601],[652,410],[674,410],[684,400]]);L([[764,400],[764,601],[749,613],[668,613],[652,601]]);L([[530,427],[530,481]]);L([[530,535],[530,588]]);L([[452,606],[452,620]]);L([[611,606],[611,620]]);
  zona([[542,307],[551,297],[626,297],[635,307],[628,311],[549,311]],'Horizontal',589,304);zona([[547,393],[556,385],[638,385],[638,399],[554,399]],'Vertical',600,392);zona([[683,404],[691,398],[763,398],[763,412],[690,412]],'Disparo · Trigger',728,405,1.85);
  for(const [q,s] of[[424,1],[640,-1]]){c.fillStyle='#6d7076';c.beginPath();c.moveTo(px(q),py(585));c.lineTo(px(q+s*28),py(600));c.lineTo(px(q+s*28),py(613));c.lineTo(px(q),py(599));c.fill()}
  T('Multiuso',485,200,2.9);pul(436,226,'Menú','no');fle(446,264,-1);fle(523,264,1);
  T('Posición',467,311,2.6);rom(434,311);pul(505,309,'Cero');T('Escala',713,307,2.6);rom(686,307);arc(706,352,'#777a80',7.9,9.5);fle(668,364,-1);fle(745,364,1);T('s',668,379,2.4);T('ns',745,379,2.4);
  T('Posición',525,413,2.6);rom(490,413,1);pul(562,411,'Cero');pul(749,433,'50 %');T('Escala',535,598,2.6);rom(511,598,1);
  T('CH1',471,608,2.3);T('CH2',589,608,2.3);arc(470.5,650,'#efc21c',7.7,9.4);arc(588,650,'#4a9fe6',7.7,9.4);for(const q of[470.5,588]){fle(q-38,662,-1);fle(q+38,662,1);T('V',q-38,678,2.3);T('mV',q+39,678,2.2)}
  c.strokeStyle=cla;c.lineWidth=.24;L([[722,666],[739,661],[737,684],[722,713],[713,717],[707,704]],1);T('5 V',730,675,1.8);c.lineWidth=.3;L([[716,692],[720,692],[720,684],[725,684],[725,692],[729,692]]);L([[715,700],[715,705]]);L([[710,705],[720,705]]);for(const q of[711,715,719])L([[q,705],[q-2,709]])
 },'odp',Q(cx,cy,OD.pan+.06))}
 /* serigrafía del marco y placa del nombre */
 {const zr=OD.lcd,L=[],lab=(x,y,w,h,f,m)=>L.push({w,h,f,m:m||Q(x,y,.05)}),ink='#2b2d30';
  // franja del rótulo: placa con el extremo sesgado
  const ty=145.1,tz=zf(-90,ty),ta=-Math.atan(.40),pl=mul(Q(-90.9,ty,tz),MX(0,0,0,ta)),PL=cPol([[-44.2,-3.65,1.2],[36.2,-3.65,1],[44.2,2.6,.8],[43.8,3.65,.8],[-44.2,3.65,1.2]],3);B.add(prisma(PL,-.4,.35,.15,{n:2}).geo(),FO.pan,pl);
  lab(0,0,88.4,7.3,(c,a,h)=>{const X=v=>v+a/2,Y=v=>h/2-v;c.save();c.beginPath();PL.forEach((p,i)=>c[i?'lineTo':'moveTo'](X(p[0]*.996),Y(p[1]*.96)));c.clip();const g=c.createLinearGradient(0,0,a,0);g.addColorStop(0,'#d3d2c5');g.addColorStop(1,'#d9d8ce');c.fillStyle=g;c.fillRect(0,0,a,h);c.fillStyle='#7c7d80';c.beginPath();c.moveTo(X(13.2),Y(-3.7));c.lineTo(X(20.4),Y(3.7));c.lineTo(X(46),Y(3.7));c.lineTo(X(46),Y(-3.7));c.fill();c.strokeStyle='#d98a3c';c.lineWidth=.55;c.beginPath();c.moveTo(X(12.6),Y(-3.7));c.lineTo(X(19.8),Y(3.7));c.stroke();c.fillStyle='#1f2124';tF(c,'Osciloscopio digital',X(-41.4),Y(-1.35),4.1,'left',600);tF(c,'20 MHz',X(37.4),Y(.55),2.5,'right',600);tF(c,'100 MS/s',X(34.6),Y(-2.6),2.5,'right',600);c.restore()},mul(pl,MX(0,0,.00038)));
  // símbolos del interruptor
  lab(-126.2,31.4,25,8.6,(c,a,h)=>{c.strokeStyle=c.fillStyle=ink;c.lineWidth=.38;c.beginPath();c.arc(4.6,2.1,1.45,0,7);c.stroke();c.fillRect(3,4.3,3.2,1.9);c.fillRect(2.1,6.5,5,.6);c.fillRect(10.3,.8,.6,2.4);c.fillRect(9.3,5.4,2.6,.8);c.fillRect(8.1,6.5,5,.6);c.beginPath();c.moveTo(19,.7);c.lineTo(23.6,7.1);c.lineTo(14.4,7.1);c.closePath();c.stroke();c.fillRect(18.72,2.9,.56,2.3);c.beginPath();c.arc(19,6.1,.36,0,7);c.fill()});
  lab(-126.3,19,6,6,(c,a,h)=>{c.strokeStyle='rgba(150,142,126,.95)';c.lineWidth=.55;c.lineCap='round';c.beginPath();c.arc(3,3.2,1.9,-Math.PI/2+.6,1.5*Math.PI-.6);c.stroke();c.beginPath();c.moveTo(3,.7);c.lineTo(3,3);c.stroke()},Q(-126.3,19,.12));
  lab(-97.8,22.2,11,5.4,(c)=>{c.strokeStyle=c.fillStyle='rgba(168,160,144,.9)';c.lineWidth=.38;c.beginPath();c.moveTo(1.4,2.9);c.lineTo(9.2,2.9);c.moveTo(3.2,2.9);c.lineTo(4.6,1.2);c.lineTo(6.4,1.2);c.moveTo(4.4,2.9);c.lineTo(5.8,4.5);c.lineTo(7.2,4.5);c.stroke();c.beginPath();c.arc(1.5,2.9,.75,0,7);c.arc(6.6,1.2,.55,0,7);c.fill();c.fillRect(7.1,4,1,1);c.beginPath();c.moveTo(9.2,2.1);c.lineTo(10.6,2.9);c.lineTo(9.2,3.7);c.fill()});
  const can=(t)=>(c,a,h)=>{c.fillStyle=ink;tF(c,t,a/2,4.1,4.4,'center',700);c.fillRect(a/2-6.2,5.5,11.6,.35);c.fillRect(a/2-7.6,6.6,11.6,.35)},tie=(c,x,y)=>{c.lineWidth=.32;c.beginPath();c.moveTo(x,y-1.6);c.lineTo(x,y);c.moveTo(x-1.5,y);c.lineTo(x+1.5,y);for(const q of[-1.3,0,1.3]){c.moveTo(x+q,y);c.lineTo(x+q-.7,y+1.1)}c.stroke();c.beginPath();c.arc(x,y-2.4,.9,.4,5.9);c.stroke();c.beginPath();c.arc(x,y-2.4,.32,0,7);c.fill()};
  lab(-37.8,33.2,17,8,can('CH1'));lab(33.8,33.2,17,8,can('CH2'));
  lab(-44.2,20.9,30,13,(c,a,h)=>{c.strokeStyle=c.fillStyle=ink;tie(c,11.6,5.1);tF(c,'1 MΩ,',14.6,5.6,3.3,'left',600);tF(c,'20 pF ≤ 300 V RMS',a-1,11.4,2.75,'right',600)});
  lab(36.6,18.4,15,20,(c,a,h)=>{c.strokeStyle=c.fillStyle=ink;tF(c,'400 V',5,4.6,3,'center',600);c.lineWidth=.32;c.beginPath();c.moveTo(12,1.4);c.lineTo(14.3,4.8);c.lineTo(9.7,4.8);c.closePath();c.stroke();c.fillRect(11.8,2.5,.4,1.2);c.fillRect(11.8,4,.4,.4);tF(c,'CAT II',a/2,9.4,3,'center',600);tie(c,a/2,16.4)});
  // surcos que llevan de la pantalla a cada tecla
  for(let i=0;i<5;i++)lab(28,114.3-14*i,10.4,1.8,(c,a,h)=>{c.fillStyle='rgba(150,142,126,.85)';c.fillRect(0,.45,a,.2);c.fillStyle='rgba(120,112,98,.75)';c.fillRect(0,1.2,a,.2);c.fillStyle='rgba(255,252,244,.5)';c.fillRect(0,1.4,a,.16)});
  letreros(B,L,COARSE?10:16,'odm')}
 cajaOD(B,O,Q);
 B.done();
 // mandos que se usan: escala de tiempos, posición horizontal, escala y posición verticales del canal 1
 const K=(q,e)=>mandoGF(O,F,mm(q[0]),mm(q[1]),mm(OD.pan+.2),Object.assign({dib:b=>mandoOD(b,new THREE.Matrix4())},e));O.T=K(OD.T,o.T);O.V=K(OD.V1,o.V);O.Y=K(OD.Y1,o.Y);O.X=K(OD.P,o.X);
 O.pan=()=>({c:hacia(O.W,mm(OD.lcd[0]),mm(OD.lcd[1]),mm(OD.lcd[4])),n:rumbo(O.W,0,0,1),u:rumbo(O.W,0,1,0)});
 O.vista=()=>{const n=O.pan().n,t=2*Math.tan(CAM.fov*DEG/2);return [hacia(O.W,0,.078,0),Math.max(.176/t,.325/(t*CAM.aspect))*1.03,Math.atan2(n.x,n.z),.10]};
 O.panta=()=>{const n=O.pan().n,t=2*Math.tan(CAM.fov*DEG/2);return [hacia(O.W,mm(OD.lcd[0]),mm(OD.lcd[1]),0),Math.max(.100/t,.170/(t*CAM.aspect))*1.03,Math.atan2(n.x,n.z),.04]};O.cen=()=>hacia(O.W,0,.08,-.02);return O}
/* ----- la caja gris, el asa, la espalda y la toma de red ----- */
function cajaOD(B,O,Q){const g=FO.caj;
 // cuerpo: se estrecha un poco hacia atrás
 {const c=(s,y,r)=>cRec(-148.6+s,6.2+y,148.6-s,150.6-y*.6,r,5),S=[[-12,0,0,6.4],[-20,.6,.2,6.4],[-30,2,.6,6.2],[-40,3.6,1,6],[-44.5,4.4,1.3,5.6],[-46.6,5.6,2.2,4.8],[-47.4,8,4.4,3.6]].map(([z,s,y,r])=>[z,c(s,y,r)]);const M=cuerpoS(S.slice().reverse());B.add(M.refina(16).geo(36),g)}
 // bloque central, más hondo, con los cantos en chaflán; abajo se mete hacia delante. Empieza dentro del cuerpo, para que no quede una rendija entre los dos. Donde se encoge mucho, las esquinas van vivas: redondeadas, el contorno se cruzaría consigo mismo
 {const P_=[[-96,36,2],[96,36,2],[138,36,3],[141,47,3],[141,122,3],[133,135,3],[110,135,2],[103,143,2],[101,148.6,1],[-101,148.6,1],[-103,143,2],[-110,135,2],[-133,135,3],[-141,122,3],[-141,47,3],[-138,36,3]],P1=cPol(P_,2),P0=cPol(P_.map(p=>[p[0],p[1],1e-6]),2),P=e=>cDes(e<-1?P0:P1,e),M=new Malla().une([[-58,-4.6],[-57.4,-3.4],[-54,-1.6],[-46.8,2.2],[-45.4,.2]].map(([z,e])=>P(e).map(p=>[p[0],Math.min(p[1],149.9),z])),{auto:false});M.cara(P(-4.6).map(p=>[p[0],Math.min(p[1],149.9)]),[],-58,true);B.add(M.refina(16).geo(30),g)}
 {const M=new Malla(),a=[[-92,40,-56],[92,40,-56]],b=[[-104,8.4,-47.6],[104,8.4,-47.6]];M.quad(a[0],a[1],b[1],b[0]).quad([-104,8.4,-47],[-92,40,-47],a[0],b[0]).quad([92,40,-47],[104,8.4,-47],b[1],a[1]);const q=new Malla();for(let i=0;i<M.P.length;i+=9)q.tri([M.P[i],M.P[i+1],M.P[i+2]],[M.P[i+3],M.P[i+4],M.P[i+5]],[M.P[i+6],M.P[i+7],M.P[i+8]]);B.add(q.refina(15).geo(30),g)}
 // rejillas: láminas claras sobre fondo oscuro
 for(const s of[-1,1]){const x=s*103;for(let i=0;i<15;i++){const y=130.6-6.0*i,w=i<2?46-(2-i)*4:49;B.add(rbox(mm(w),.0021,.0012,.0005,.05),FM.osc,Q(x+(i<2?-s*(2-i)*2:0),y,-58.05)).add(rbox(mm(w-1),.0009,.0012,.0004,.05),g,Q(x+(i<2?-s*(2-i)*2:0),y-1.6,-58.5))}
  for(let i=0;i<2;i++)for(let j=0;j<3;j++)B.add(rbox(.0100,.0020,.0010,.0005,.03),FM.osc,Q(s*(112+j*12-i*1),147-i*5.2,-47.3));}
 // etiqueta de aviso y placa de datos
 const G=MX(0,0,0,0,Math.PI),eti=[];eti.push({w:70,h:34,m:mul(Q(0,109.5,-58.12),G),f:(c,a,h)=>{c.fillStyle='#d9d9d4';c.beginPath();rr(c,.2,.2,a-.4,h-.4,1);c.fill();c.strokeStyle=c.fillStyle='#26282b';c.lineWidth=.25;c.strokeRect(1,1,a-2,h-2);c.lineWidth=.45;c.beginPath();c.moveTo(18,3);c.lineTo(22,9.6);c.lineTo(14,9.6);c.closePath();c.stroke();c.fillRect(17.7,5,.6,2.3);c.fillRect(17.7,8,.6,.6);tF(c,'ATENCIÓN',26,9,5,'left',800);['Para evitar descargas eléctricas, el conductor de','protección del cable de red debe ir a tierra.','No contiene piezas que pueda reparar el usuario.','No quite las tapas. Consulte al servicio técnico.'].forEach((t,i)=>tW(c,t,3,14.6+i*4.6,2.9,a-6,'left',600))}});
 eti.push({w:74,h:38,m:mul(Q(0,72,-58.12),G),f:(c,a,h)=>{c.fillStyle='#c4c5c2';c.beginPath();rr(c,.2,.2,a-.4,h-.4,1);c.fill();c.strokeStyle=c.fillStyle='#26282b';c.lineWidth=.25;c.strokeRect(1,1,a-2,h-2);tF(c,'Osciloscopio digital de 2 canales',4,8,3.5,'left',700);['20 MHz · 100 MS/s','100 – 240 V ∼  50/60 Hz','Potencia < 15 W   Fusible T 1 A'].forEach((t,i)=>tF(c,t,4,15+i*5.4,3,'left',500));for(let i=0;i<40;i++)if((i*7+i*i)%5!==1)c.fillRect(4+i*.62,h-7,.36,4.4)}});letreros(B,eti,COARSE?7:10,'ode');
 // patas plegadas y sus bisagras, y las dos patas de delante
 for(const s of[-1,1]){const x=s*89;B.add(rbox(.0340,.0052,.0100,.0012,.02),g,Q(x,8,-51)).add(prisma(cPol([[-10,0,1.6],[10,0,1.6],[10,34,2],[-10,34,2]],3),0,4.4,1,{ref:12}).geo(),FO.asa,mul(Q(x,6.5,-50.8),MX(0,0,0,0,Math.PI),MX(0,0,0,.20))).add(rbox(.0120,.0140,.0012,.0005,.02),FM.gom,mul(Q(x,6.5,-50.8),MX(0,0,0,0,Math.PI),MX(0,0,0,.20),MX(0,.0135,.0045)));for(const q of[-1,1])tornC(B,mul(Q(x+q*14,9,-56),G,AZ),.0018,'cruz',FM.nik,q+s);
  B.add(prisma(cPol([[-17.2,0,1.4],[17.2,0,1.4],[17.2,8,0],[-17.2,8,0]],4),-34,-.8,1.2,{ref:12,r0:.8,fondo:1}).geo(),FO.cre,Q(s*93.5,.02,0)).add(rbox(.0240,.0011,.0180,.0004,.02),FM.gom,Q(s*93.5,.5,-18))}
 // USB de atrás
 B.add(rbox(.0126,.0116,.0020,.0006,.02),FO.ltn,Q(139,90,-47)).add(rbox(.0090,.0082,.0012,.0010,.02),FM.osc,Q(139,90,-48.1));
 // asa plegada en su hueco
 {const U=cPol([[-76,-61.6,3],[76,-61.6,3],[76,-25.6,1.6],[60.6,-25.6,1.6],[60.6,-51.4,2],[-60.6,-51.4,2],[-60.6,-25.6,1.6],[-76,-25.6,1.6]],4),m=MX(0,0,0,-Math.PI/2),f=C=>C.map(p=>[p[0],-p[1]]);B.add(new Malla().cara(f(cDes(U,1)).map(p=>[p[0],Math.min(p[1],57.4)]),[],150.72).geo(),FM.osc,m).add(prisma(f(U),146,152,1,{n:3,ref:12}).geo(),FO.asa,m);B.add(prisma([[-76,146],[76,146],[76,132],[70,128],[-70,128],[-76,132]].reverse(),57.6,61.6,1,{ref:14,fondo:1}).geo(),FO.asa,G);for(const s of[-1,1])B.add(cyl(.0030,-.0166,.0002,.0006,20),FO.asa,mul(Q(s*(s>0?76.2:59.8),148.6,-29.5),MX(0,0,0,0,0,-Math.PI/2)))}
 // toma de red en el costado izquierdo, con su enchufe y la salida estriada del cable
 {const m=mul(Q(-146.4,38.6,-29.5),MX(0,0,0,0,-Math.PI/2));B.add(rbox(.0300,.0225,.0030,.0008,.01),FM.osc,mul(m,MX(0,0,.0002)));B.add(cuerpoS([[1.4,cSup(11.6,8,5,28)],[2,cSup(12.2,8.6,5,28)],[17,cSup(12.4,8.8,5,28)],[20,cSup(11,8,4,28)],[22,cSup(7.6,7,3,28)],[23.4,cSup(6,6,2,28)]]).geo(36),FO.red,m);
  const c=[[0,.0225],[.0056,.0225]];for(let i=0;i<7;i++){const z=.0245+i*.0032,r=.0064-i*.00036;c.push([r-.0012,z],[r,z+.0004],[r,z+.0018],[r-.0012,z+.0022])}c.push([.0038,.0480],[0,.0480]);B.add(lathe(c,.0003,26),FO.red,mul(m,AZ));O.cr={p:hacia(m,0,0,.0470),d:rumbo(m,0,0,1),m,c:'n'};O.red=()=>O.sal(O.cr)}}

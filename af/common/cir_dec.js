/* ================= la caja de décadas, para este bloque ================= */
// Es la que hizo FAI para su circuito RLC (fai_caj.js, hasta el 25 dic 2026), tal cual: ese archivo pasó a ser otra cosa, un mueble con cajones, y la caja se guarda aquí para que no se pierda
/* ================= caja de resistencias por décadas, de 28 interruptores ================= */
// La del laboratorio (fotos del 30 oct 2026 y su hoja de características: 147 × 117 × 33 mm, bornes aparte): caja de plástico naranja con el panel hundido en un reborde, tres bornes (negro y rojo, la resistencia; blanco, tierra) y cuatro filas de siete interruptores deslizantes. Cada interruptor abajo (DENTRO) suma su resistencia. Usa fai_pal.js y fai_con.js
// Marco propio, en milímetros: tumbada en la mesa; x, a la derecha; y, hacia arriba; z, hacia delante. En el panel: u, desde su borde izquierdo; v, desde el de arriba (el de los bornes)
const CD={W:117,L:147,H:33,pw:98,pl:128,yp:30.2,u:[10.3,22.95,35.6,48.25,60.9,73.55,86.2],v:[23.2,48.35,73.5,98.65],bo:[30.5,49.5,68.5],vb:13.6,sv:8.7,rec:4.2};
const CDu=u=>u-CD.pw/2,CDv=v=>v-CD.pl/2; // el panel queda centrado en la caja
const FD={nar:fp('#ea8f10',.46,0,{grain:.000022,gs:.022,cloud:.25,scr:.16,gri:.6}),nap:fp('#e58a10',.48,0,{grain:.000008,gs:.02,cloud:.2,scr:.12,gri:.7}),int:fp('#1a1b1c',.48,0,{grain:.000016,gs:.02,cloud:.2,scr:.15,wear:.5})};
const DEC=[1e6,1e5,1e4,1e3,100,10,1],DET=['M','00K','0K','K','00','0',''],decT=(f,c)=>(f+1)+DET[c]; // fila f (0…3: valores 1 a 4), columna c (de MΩ a Ω)
// qué interruptores hacen falta para cada cifra, con los valores 1, 2, 3 y 4
const CIF=[[],[1],[2],[3],[4],[1,4],[2,4],[3,4],[1,3,4],[2,3,4]];
function cajaDecadas(k){const O=apa(k),B=O.B=new CuerpoF(O.g),{W,L,H,pw,pl,yp}=CD,R0=MX(0,0,0,-Math.PI/2),Q=(u,v,y=yp)=>MX(mm(CDu(u)),mm(y),mm(CDv(v))); // R0: del dibujo (x, y hacia atrás, z hacia arriba) a la caja
 const Co=e=>cRec(-W/2-e,-L/2-e,W/2+e,L/2+e,9.5+e*.5,7),Cp=e=>cRec(-pw/2-e,-pl/2-e,pw/2+e,pl/2+e,1.2+e*.8,3),Z=(C,z)=>C.map(p=>[p[0],p[1],z]);
 // tapa de arriba, con el canto muy redondeado; junta; y la mitad de abajo, algo más estrecha y en pendiente
 {const M=new Malla();M.une([Z(Co(-5.4),1.6),Z(Co(-4.2),.9),Z(Co(-3.1),1.5),Z(Co(-2.3),3.4),Z(Co(-1.35),13.0),Z(Co(-1.35),13.7)],{auto:false}).cara(Co(-5.4),[],1.6,true);
  M.une([Z(Co(-1.4),13.7),Z(Co(-.35),13.7),Z(Co(0),14.2),Z(Co(-.35),27.6),Z(Co(-.9),30.2),Z(Co(-1.9),31.9),Z(Co(-3.2),32.8),Z(Co(-4.8),33)],{auto:false});M.cara(Co(-4.8),[Cp(3.1)],33);
  M.une([Z(Cp(0),yp),Z(Cp(.25),yp+.12),Z(Cp(2.5),32.6),Z(Cp(3.1),33)],{auto:false,inv:true});B.add(M.refina(15).geo(40),FD.nar,R0)}
 // panel, con un hueco por interruptor
 {const H=[];for(const v of CD.v)for(const u of CD.u)H.push(cRec(CDu(u)-2.3,-CDv(v+13.4),CDu(u)+2.3,-CDv(v+4.7),.25,1));const M=new Malla().cara(Cp(0),H,yp).corta(4.5);for(const h of H)M.une([h.map(p=>[p[0],p[1],yp-1.6]),h.map(p=>[p[0],p[1],yp])],{auto:false,inv:true});B.add(M.geo(30),FD.nap,R0);const N=new Malla();for(const h of H)N.cara(h,[],yp-1.5);B.add(N.geo(),FM.osc,R0)}
 // bornes: negro, blanco (tierra) y rojo; bn: donde se enchufa en cada uno
 O.bn={};for(const [i,[c,mt]] of[['n',FC.ngm],['t',FC.bla],['r',FC.roj]].entries())O.bn[c]=borneC(B,Q(CD.bo[i],CD.vb),mt);
 // tornillos y patas, por debajo
 for(const x of[-1,1])for(const z of[-1,1]){B.add(cyl(.0055,.0001,.0018,.0005,24),FM.gom,MX(mm(x*44),0,mm(z*58)));tornC(B,mul(MX(mm(x*36),.0018,mm(z*62)),MX(0,0,0,Math.PI)),.0026,'cruz',FM.nik,x+z)}
 // rótulos
 serig(B,mm(pw-1),mm(pl-1),COARSE?9:15,(c,w,h)=>{c.translate(-.5,-.5);const ink='#1c1613',T=(t,x,y,s,al='center',p=600)=>{c.fillStyle=ink;tF(c,t,x,y,s,al,p)};c.strokeStyle=ink;c.lineJoin='round';
  // esquema: la resistencia entre los bornes negro y rojo, y la tierra
  c.lineWidth=.34;c.beginPath();c.moveTo(CD.bo[0]+5.2,3.4);c.lineTo(51,3.4);[[52,1.9],[53.6,4.9],[55.2,1.9],[56.8,4.9],[57.6,3.4]].forEach(p=>c.lineTo(...p));c.lineTo(CD.bo[2]-5.2,3.4);c.stroke();c.beginPath();c.moveTo(56.8,11.6);c.lineTo(56.8,14.4);for(const [a,y] of[[2.1,14.4],[1.35,15.4],[.6,16.4]]){c.moveTo(56.8-a,y);c.lineTo(56.8+a,y)}c.stroke();
  c.save();c.translate(3,10.2);c.transform(1,0,-.18,1,0,0);T('DÉCADAS',0,0,3.7,'left',800);c.restore();c.lineWidth=.3;c.beginPath();c.moveTo(3,11.5);c.lineTo(20.4,11.5);c.stroke();T('de resistencia',3,14.6,2.5,'left',600);
  T('1 a',84.6,5.6,2.35);T('11 111 110 Ω',84.6,9.1,2.35);T('(de 1 en 1 Ω)',84.6,12.6,2.35);T('RESISTENCIAS AL 1 %  (0,5 W)  +  0,3 Ω internos',48.5,21.4,2.35,'center',600);
  c.lineWidth=.42;for(const [f,v] of CD.v.entries()){c.strokeRect(3.9,v,88.4,17.3);CD.u.forEach((u,i)=>T(decT(f,i),u,v+3.5,2.5,'center',500));tW(c,'FUERA',95.1,v+7.6,1.55,4.9,'center',700);tW(c,'DENTRO',95.1,v+12.4,1.5,4.9,'center',700)}
  T('Con todos los interruptores arriba (FUERA), 0 Ω.',48.8,119.1,2.35);T('Cada interruptor abajo (DENTRO) suma su valor.',48.8,122.2,2.35);
  c.fillStyle='#171310';c.fillRect(0,123.6,98,4.5);c.save();c.translate(49,127.0);c.transform(1,0,-.2,1,0,0);c.fillStyle='#e39018';tF(c,'Caja de resistencias por décadas',0,0,3.3,'center',700);c.restore()},'cjd',mul(Q(pw/2,pl/2,yp+.06),R0));
 B.done();
 /* los 28 interruptores: una sola pieza que cambia de forma. on[f][c]: 1, abajo (DENTRO); p[i]: dónde está cada uno (0, arriba; 1, abajo) */
 const g=new THREE.Group();O.g.add(g);const S=O.S=new CuerpoF(g),J=[],M=new Malla();M.mas(prisma(cRec(-2.05,-2.2,2.05,2.2,.35,2),-1.2,.7,.1,{n:1}));{const C=[[-2.05,-2.2],[2.05,-2.2],[2.05,2.2],[-2.05,2.2]];const P=[[.7,0],[2.2,.05],[3.9,.12],[4.6,.3],[4.9,.7]].map(([z,e])=>[z,cDes(C,-e)]);M.une(P.map(([z,c])=>c.map(p=>[p[0],p[1],z])),{tapas:true})}for(let i=0;i<4;i++)M.mas(prisma(cRec(-1.75,-1.55+i*1.04-.28,1.75,-1.55+i*1.04+.28,.1,1),4.7,5.35,.18,{n:1}));const G=M.geo(30),nv=G.attributes.position.count;
 for(let f=0;f<4;f++)for(let c=0;c<7;c++){J.push([f,c]);S.add(G,FD.int,mul(Q(CD.u[c],CD.v[f]+4.7+2.3),R0))}S.done();const me=S.casters[0],A=me.geometry.attributes.position,Z0=A.array.slice(),p=J.map(()=>0),q=J.map(()=>0);
 O.on=J.map(()=>0);O.J=J;O.idx=(f,c)=>f*7+c;O.val=()=>O.on.reduce((s,v,i)=>s+(v?(J[i][0]+1)*DEC[J[i][1]]:0),0);
 // coloca los interruptores (n: lista de 0 y 1); ya: sin recorrido
 O.pon=(n,ya)=>{n.forEach((v,i)=>{O.on[i]=v?1:0;if(ya)p[i]=O.on[i]});if(ya)O.dib()};O.dib=()=>{let c=false;for(let i=0;i<28;i++)if(p[i]!==q[i]){const d=mm(CD.rec)*p[i];for(let j=0;j<nv;j++){const e=3*(i*nv+j)+2;A.array[e]=Z0[e]+d}q[i]=p[i];c=true}if(c){A.needsUpdate=true;S.deforma(me)}return c};
 // un paso del movimiento: devuelve si algo se ha movido
 O.anda=dt=>{let c=false;for(let i=0;i<28;i++){const d=O.on[i]-p[i];if(d){const s=dt/.055;p[i]=Math.abs(d)<=s?O.on[i]:p[i]+Math.sign(d)*s;c=true}}if(c)O.dib();return c};
 // interruptor que hay bajo un punto de la escena
 const I=new THREE.Matrix4();O.cual=pt=>{I.copy(O.W).invert();const a=pt.clone().applyMatrix4(I),u=a.x*1000+pw/2,v=a.z*1000+pl/2;let b=-1,m=1e9;for(let i=0;i<28;i++){const du=Math.abs(u-CD.u[J[i][1]]),dv=Math.abs(v-(CD.v[J[i][0]]+8.6));if(du<5.8&&dv<9){const e=du+dv*.6;if(e<m){m=e;b=i}}}return b};
 O.sitio=i=>hacia(O.W,mm(CDu(CD.u[J[i][1]])),mm(yp+3),mm(CDv(CD.v[J[i][0]]+9)));
 O.vista=()=>{const t=2*Math.tan(CAM.fov*DEG/2),n=rumbo(O.W,0,0,1);return [hacia(O.W,0,.030,-.004),Math.max(.158/t,.130/(t*CAM.aspect))*1.05,Math.atan2(n.x,n.z),1.02]};O.cen=()=>hacia(O.W,0,.03,0);return O}

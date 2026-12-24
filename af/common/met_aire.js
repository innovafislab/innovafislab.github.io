/* ================= unidad de convección libre y forzada ================= */
// Un conducto vertical, abierto por abajo y con el frente transparente. En su pared de atrás, a ras, va una placa de aluminio que se calienta por detrás; arriba, un ventilador que aspira el aire. Aparte, la unidad de control, con los mandos y las lecturas. Es un equipo como los que venden los fabricantes de material de laboratorio, sin marcas y con los rótulos en español. Usa phy.js, emo_apa.js, emo_fue.js y met_piezas.js
/* ----- conducto. Origen: el centro de su base, en la mesa; z, hacia quien mira ----- */
// Medidas (m). W, D: ancho y fondo por dentro; y0, y1: sus bocas; yp: centro de la placa; L: su lado; zp: la pared de atrás; t1, an: por dónde entran la sonda del aire y el anemómetro [y, z]
const TU={W:.140,D:.080,e:.0020,y0:.100,y1:.600,yp:.362,L:.1200,zp:-.040,xp:.0895,zpo:-.0270,t1:[.166,.012],an:[.254,.012],mz:-.0980};
const rnA=s=>()=>{s=(s*48271)%2147483647;return s/2147483647}; // azar que sale siempre igual
const MT={
 cha:mat('#c4c8c4',.46,0,{grain:.000030,gs:.016,cloud:.14,scr:.14,dust:.05,id:'tuc'}),
 chf:mat('#aeb2ae',.46,0,{grain:.000030,gs:.016,cloud:.14,scr:.14,dust:.05,id:'tuc'}),                                    // chapa lacada en gris muy claro
 gro:mat('#393e44',.46,.10,{grain:.000055,gs:.020,cloud:.10,scr:.30,wear:.35,wcol:'#747a80',id:'tug'}),                  // base y ventilador, gris oscuro
 per:mat('#b9bdc0',.36,.82,{brush:1,scr:.26,cloud:.12,id:'tup'}),                                                       // perfiles de aluminio anodizado
 pla:mat('#c6c9cb',.33,.88,{brush:2,scr:.42,cloud:.12,id:'tul',frag:'{float a=tz(5.,.2).g,b=tz(17.,.6).r;roughnessFactor=clamp(roughnessFactor+(a-.5)*.12,.18,.7);diffuseColor.rgb*=.96+.06*a-.04*smoothstep(.72,.90,b);}'}), // la placa, de aluminio lijado, con las huellas de haberla tocado
 jun:mat('#17181a',.86,0,{grain:.000050,gs:.020,id:'tuj'}),                                                              // junta de espuma
 ver:mat('#1f8a55',.42,0,{grain:.000016,gs:.016,cloud:.2,scr:.18,id:'tuv'}),                                             // conectores de termopar tipo K
 man:mat('#d7d9d6',.44,0,{grain:.000024,gs:.018,cloud:.2,scr:.22,id:'tuh'})};
// conector miniatura de termopar: la base, en su panel, y la clavija puesta, con el cable. El eje z de m sale del panel; x, el lado largo
const tcB=(B,m)=>B.add(rbox(.0212,.0112,.0042,.0009,.008,2),MT.ver,mul(m,MX(0,0,.0019))).add(rbox(.0036,.0011,.0006,.0002,.01,1),M.blk2,mul(m,MX(-.0040,0,.0040))).add(rbox(.0046,.0011,.0006,.0002,.01,1),M.blk2,mul(m,MX(.0040,0,.0040)));
const tcP=(B,m)=>{B.add(rbox(.0162,.0078,.0190,.0016,.008,3),MT.ver,mul(m,MX(0,0,.0142)));for(const s of[-1,1])for(let i=0;i<4;i++)B.add(rbox(.0100,.0006,.0011,.0002,.01,1),MT.ver,mul(m,MX(0,s*.0040,.0165+.0021*i)));B.add(cyl(.0017,-.0005,.0007,.0003,12),M.nik,mul(m,MX(0,.0039,.0105))).add(lathe([[0,.0230],[.0030,.0232],[.0026,.0270],[.0021,.0300],[0,.0302]],.0006,16),MT.ver,mul(m,AZ));return {p:hacia(m,0,0,.0300),d:rumbo(m,0,0,1),c:'g'}};
// tornillo de apriete negro, moleteado: el eje z de m sale hacia fuera
const G_PRI=lathe([[0,0],[.0040,0],[.0040,.0022],[.0064,.0028],[.0066,.0036],[.0066,.0098],[.0058,.0106],[0,.0106]],.0006,64,{mod:KN(20,.06),r0:.0062});
const prieto=(B,m)=>B.add(G_PRI,M.pla,mul(m,AZ));
// marco rectangular: hueco de 2·hw × 2·hd, ala a, grueso t (hacia +y)
const marcoT=(hw,hd,a,t,c=.016)=>frameSweep([[0,0],[a,0],[a,t],[0,t]],hw,hd,.0030,.0005,c);
// lámina plana que mira a +z, en una malla regular, con un hueco rectangular: así la luz cambia en ella sin saltos
const laminaH=(x0,x1,y0,y1,[a0,a1,b0,b1],p=.012)=>{const j=(...q)=>{const o=[];for(let i=0;i<q.length-1;i++)o.push(...pasosE(q[i],q[i+1],p).slice(i?1:0));return o},X=j(x0,a0,a1,x1),Y=j(y0,b0,b1,y1),P=[],N=[],U=[],I=[],m=Y.length,e=1e-6;for(const x of X)for(const y of Y){P.push(x,y,0);N.push(0,0,1);U.push(x,y)}for(let i=0;i<X.length-1;i++)for(let k=0;k<m-1;k++){if(X[i]>a0-e&&X[i+1]<a1+e&&Y[k]>b0-e&&Y[k+1]<b1+e)continue;const a=i*m+k,b=a+m;I.push(a,b,a+1,b,b+1,a+1)}return geo(P,N,I,U)};
function tunel(par){const G=new THREE.Group();par.add(G);const B=new Body(G),O={G,B},{W,D,e,y0,y1,yp,L,zp,xp,zpo}=TU,H=y1-y0,ym=(y0+y1)/2,w2=W/2,d2=D/2;
 /* base de chapa gruesa, con sus patas, y los dos perfiles */
 B.add(rbox(.300,.0100,.246,.0030,.014,3),MT.gro,MX(0,.0130,-.0100));for(const x of[-1,1])for(const z of[-1,1])B.add(cyl(.0130,.0001,.0090,.0014,26),M.gom,MX(x*.128,0,-.0100+z*.102));
 for(const s of[-1,1]){const x=s*xp;B.add(rbox(.0200,y1+.0420-.0180,.0200,.0012,.016,2),MT.per,MX(x,(y1+.0420+.0180)/2,zpo));for(const [a,b] of[[s*.01002,0],[0,.01002],[0,-.01002]])B.add(rbox(a?.0005:.0054,y1+.0380-.0220,a?.0054:.0005,.0001,.03,1),M.blk2,MX(x+a,(y1+.0420+.0180)/2,zpo+b));
  B.add(rbox(.0196,.0032,.0196,.0008,.01,2),M.pla,MX(x,y1+.0434,zpo));
  // escuadras que unen el perfil con la base y con el conducto
  for(const z of[-1,1])B.add(rbox(.0190,.0032,.0190,.0006,.01,2),MT.per,MX(x,.0194,zpo+z*.0194)).add(rbox(.0190,.0200,.0032,.0006,.01,2),MT.per,MX(x,.0280,zpo+z*.0117));for(const z of[-1,1])tornC(B,MX(x,.0210,zpo+z*.0210),.0028);
  for(const y of[y0+.060,yp+.110,y1-.040]){const u=s*(w2+e+.0037);B.add(rbox(.0076,.0260,.0180,.0008,.01,2),MT.per,MX(u,y,zpo))}}
 /* chapas: la de atrás, con el hueco de la placa; los costados; y las alas de delante */
 {const h=L/2+.0030,G=laminaH(-w2-e,w2+e,y0,y1,[-h,h,yp-h,yp+h]);B.add(G,MT.cha,MX(0,0,zp)).add(G,MT.cha,MX(0,0,zp-e,0,Math.PI))}
 for(const s of[-1,1])B.add(rbox(e,H,D+.0020,.0003,.0140,1),MT.cha,MX(s*(w2+e/2),ym,.0010)).add(rbox(.0160,H,e,.0003,.0140,1),MT.chf,MX(s*(w2+.0080),ym,d2+e/2));
 /* boca de abajo, abocinada, y marco de arriba */
 B.add(frameSweep([[0,0],[.0012,-.0052],[.0058,-.0112],[.0132,-.0142],[.0206,-.0148],[.0208,-.0130],[.0142,-.0116],[.0086,-.0086],[.0058,-.0040],[.0170,-.0030],[.0170,0]],w2,d2,.0060,.0005,.014),M.pla,MX(0,y0,0));
 B.add(marcoT(w2,d2,.0180,.0050),MT.gro,MX(0,y1,0));for(const x of[-1,0,1])for(const z of[-1,1])tornC(B,MX(x*.066,y1+.0050,z*(d2+.0100)),.0026);
 /* tolva y ventilador */
 {const g=rbox(.1660,.0440,.1300,.0040,.012,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=.5-p.getY(i)/.0440;p.setZ(i,p.getZ(i)*(1-.14*u));p.setX(i,p.getX(i)*(1-.02*u))}B.add(crease(g,30),MT.gro,MX(0,y1+.0270,0));
  const yf=y1+.0490,s=rrS(new THREE.Shape(),-.0600,-.0600,.0600,.0600,.0060),c=new THREE.Path();c.absarc(0,0,.0570,0,2*Math.PI,true);s.holes.push(c);for(const x of[-1,1])for(const y of[-1,1]){const h=new THREE.Path();h.absarc(x*.0525,y*.0525,.0022,0,2*Math.PI,true);s.holes.push(h)}
  const F=MX(0,0,0,-Math.PI/2);B.add(plancha(s,.0060,.0006,.016),M.pla,mul(MX(0,yf,0),F)).add(plancha(s,.0060,.0006,.016),M.pla,mul(MX(0,yf+.0320,0),F)).add(ring(.0570,.0590,.0040,.0340,.0006,60),M.pla,MX(0,yf,0));
  // centro y sus tres brazos
  B.add(cyl(.0200,.0022,.0100,.0010,36),M.pla,MX(0,yf,0));for(let i=0;i<4;i++)B.add(rbox(.0400,.0040,.0050,.0008,.01,1),M.pla,mul(MX(0,yf+.0060,0,0,.5+i*Math.PI/2),MX(.0380,0,0)));
  // rejilla de alambre
  for(const r of[.0170,.0275,.0380,.0485,.0580])B.add(new THREE.TorusGeometry(r,.0011,8,60).rotateX(Math.PI/2),M.nik,MX(0,yf+.0402,0));for(let i=0;i<4;i++)B.add(cyl(.0011,-.0700,.0700,.0004,8,{cell:.02}),M.nik,mul(MX(0,yf+.0390,0,0,Math.PI/4+i*Math.PI/2),AXX));for(const x of[-1,1])for(const z of[-1,1])B.add(cyl(.0050,.0379,.0412,.0008,16),M.nik,MX(x*.0525,yf,z*.0525));
  O.yf=yf;O.yv=yf+.0420;
  // aspas: giran con su grupo
  const g0=new THREE.Group();G.add(g0);g0.position.y=yf+.0200;const RM=new THREE.ShaderMaterial({toneMapped:false,vertexShader:'varying vec3 vN;void main(){vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 vN;void main(){vec3 n=normalize(vN);float l=.0095+.0110*max(n.y,0.)+.0060*max(-n.x,0.);gl_FragColor=vec4(pow(vec3(l,l*1.02,l*1.05),vec3(.4545)),1.);}'}),R={add(g,m){const q=new THREE.Mesh(g,RM);if(m)q.applyMatrix4(m);q.userData.noFis=true;g0.add(q);return R}};R.add(cyl(.0205,-.0092,.0110,.0016,36));const ax=(()=>{const P=[],N=[],I=[],U=[],n=8,m=6;for(const s of[1,-1])for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const r=.0195+(.0550-.0195)*i/n,a=(j/m-.5)*(.70+.22*i/n)+.10*i/n,y=-(j/m-.5)*(.0200-.0060*i/n)+.0016*Math.cos(Math.PI*(j/m-.5))+s*.0006;P.push(r*Math.cos(a),y,-r*Math.sin(a));N.push(0,s,0);U.push(i/n,j/m)}const k=(n+1)*(m+1);for(let q=0;q<2;q++)for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=q*k+i*(m+1)+j,b=a+m+1;if(q)I.push(a,a+1,b,b,a+1,b+1);else I.push(a,b,a+1,b,b+1,a+1)}const g=geo(P,N,I,U);g.computeVertexNormals();return g})();const PA=[];for(let i=0;i<7;i++){R.add(ax,MX(0,0,0,0,i*2*Math.PI/7));PA.push(g0.children[g0.children.length-1])}
  // cuando van deprisa, las aspas son una mancha oscura por la que se transparenta lo de debajo
  const DM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{uA:{value:0}},vertexShader:'varying vec2 vP;void main(){vP=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uA;varying vec2 vP;void main(){float r=length(vP),k=smoothstep(.0190,.0215,r)*(1.-smoothstep(.0535,.0556,r));gl_FragColor=vec4(vec3(.112,.115,.120)*(.94+.16*smoothstep(.02,.055,r)),k*uA*mix(.94,.70,smoothstep(.02,.055,r)));}'}),dq=new THREE.Mesh(new THREE.RingGeometry(.0185,.0560,64,3).rotateX(-Math.PI/2),DM);dq.userData.noFis=true;dq.visible=false;g0.add(dq);
  O.gira=(a,w)=>{g0.rotation.y=-a;const v=w>.85;for(const q of PA)q.visible=!v;dq.visible=v;DM.uniforms.uA.value=v?1:0};
  // cable del ventilador: sale por detrás de la tolva
  {const m=mul(MX(-.0500,y1+.0270,-.0590),MX(0,0,0,0,Math.PI));B.add(cyl(.0075,-.0040,.0030,.0008,6),M.pla,mul(m,AZ)).add(lathe([[0,.0020],[.0058,.0020],[.0054,.0100],[.0034,.0170],[0,.0172]],.0006,22),M.pla,mul(m,AZ));O.fan={p:hacia(m,0,0,.0168),d:rumbo(m,0,0,1),c:'n'}}
  rotulo(B,.1080,.0200,12,(x,w,h)=>{x.fillStyle=x.strokeStyle='#e9eae7';TXT(x,'Ventilador',w/2+3,h/2+2.0,5.6);x.lineWidth=.9;for(const u of[16,w-10]){x.beginPath();x.moveTo(u,h/2+4.6);x.lineTo(u,h/2-4.2);x.moveTo(u-2.6,h/2-1.4);x.lineTo(u,h/2-4.4);x.lineTo(u+2.6,h/2-1.4);x.stroke()}},'tuf',mul(MX(0,y1+.0270,.0607),MX(0,0,0,.155)))}
 /* módulo de la placa: aluminio a ras de la pared, su junta y, detrás, la caja con el calefactor */
 {const m=MX(0,yp,zp),F=mul(m,MX(0,0,-.0030));B.add(rbox(L,L,.0030,.0003,.0075,1),MT.pla,mul(m,MX(0,0,-.0015)));{const s=rrS(new THREE.Shape(),-L/2-.0120,-L/2-.0120,L/2+.0120,L/2+.0120,.0040);s.holes.push(rrS(new THREE.Path(),-L/2+.0040,-L/2+.0040,L/2-.0040,L/2-.0040,.0010));B.add(plancha(s,.0022,.0003,.014),MT.jun,mul(m,MX(0,0,-.0046)))}
  for(const [x,y] of[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]])tornC(B,mul(m,MX(x*(L/2-.0085),y*(L/2-.0085),.0001),AZ),.0027,'cruz',M.nik,x*2.3+y*1.7);
  const zb=TU.mz-zp,s=rrS(new THREE.Shape(),-.0790,-.0790,.0790,.0790,.0050);B.add(plancha(s,.0064,.0007,.016),MT.jun,mul(m,MX(0,0,-.0112))).add(rbox(.1420,.1420,.0480,.0030,.014,2),MT.cha,mul(m,MX(0,0,zb+.0240-.0006)));for(const x of[-1,1])for(const y of[-1,1])prieto(B,mul(m,MX(x*.0725,y*.0725,-.0110,0,Math.PI)));
  // en el costado izquierdo de la caja: el termopar de la placa y las dos hembrillas del calefactor
  const q=mul(m,MX(-.0710,0,zb+.0230),MX(0,0,0,0,-Math.PI/2));tcB(B,mul(q,MX(0,.0420,0)));O.t2=tcP(B,mul(q,MX(0,.0420,0)));O.cal={};for(const [k,c,y] of[['r','r',.0000],['k','k',-.0260]]){const h=mul(q,MX(0,y,0));hemb(B,h,c);O.cal[k]=clav(B,mul(h,MX(0,0,.0016)),c,k==='r'?-116:-94)}
  rotulo(B,.0400,.0900,10,(x,w,h)=>{x.fillStyle='#2b3136';TXT(x,'T₂',w/2,18.0,4.6,'center',700);TXT(x,'24 V ⎓',w/2,37.0,4.2,'center',600);TXT(x,'+',w/2-13,50.8,5.4,'center',600);TXT(x,'−',w/2-13,76.8,5.4,'center',600)},'tum',mul(q,MX(0,.0040,.00012)));
  placaC(B,.0700,.0400,['Placa calefactora','24 V ⎓  20 W máx.','Corte térmico a 95 °C','Aluminio 120 × 120 mm'],'tuq',mul(m,MX(0,0,zb-.0008),MX(0,0,0,0,Math.PI)))}
 /* frente de metacrilato, con sus tornillos de apriete */
 {const zf=d2+e+.0020;O.fr=new THREE.Group();G.add(O.fr);for(const s of[-1,1])for(let i=0;i<5;i++)prieto(B,MX(s*(w2+.0085),y0+.0260+(H-.0520)*i/4,zf+.0018));
  wetMesh(G,rbox(W+.0320,H,.0040,.0006,.05,1).applyMatrix4(MX(0,ym,zf)),VDR({a:.018,e:.80,p:3.2,k:1.0,col:'#a9bcc0'}),4);for(const s of[-1,1])wetMesh(G,rbox(.0014,H-.0010,.0040,.0004,.05,1).applyMatrix4(MX(s*(w2+.0154),ym,zf)),VDR({a:.20,e:.55,p:1.4,col:'#b9d0d2'}),5)}
 /* sonda del aire que entra, T₁: vaina de acero que llega al centro del conducto */
 {const m=mul(MX(-w2-e,TU.t1[0],TU.t1[1]),MX(0,0,0,0,0,Math.PI/2));B.add(cyl(.0062,-.0004,.0050,.0008,6),M.nik,m).add(cyl(.0042,.0044,.0110,.0007,20),M.nik,m).add(cyl(.0015,-w2-e+.0060,.0300,.0006,14,{cell:.02}),M.ste,m).add(lathe([[0,.0280],[.0030,.0280],[.0032,.0290],[.0032,.0520],[.0024,.0560],[0,.0562]],.0006,20),M.ste,m).add(lathe([[0,.0550],[.0022,.0550],[.0018,.0640],[0,.0642]],.0004,14),MT.ver,m);O.t1={p:hacia(m,0,.0640,0),d:rumbo(m,0,1,0),c:'g'};
  rotulo(B,.0200,.0120,14,(x,w,h)=>{x.fillStyle='#2b3136';TXT(x,'T₁',w/2,h-3.0,6.2,'center',700)},'tut1',mul(MX(-w2-e-.00014,TU.t1[0]+.0160,TU.t1[1]),MX(0,0,0,0,-Math.PI/2)))}
 /* anemómetro de hilo caliente: varilla negra que llega al centro, con una ventanita en la punta, y mango claro por fuera */
 {const m=mul(MX(w2+e,TU.an[0],TU.an[1]),MX(0,0,0,0,0,-Math.PI/2));B.add(cyl(.0105,-.0004,.0060,.0010,6),M.pla,m).add(cyl(.0082,.0056,.0130,.0010,26),M.pla,m).add(lathe([[0,-w2-e-.0060],[.0046,-w2-e-.0060],[.0052,-w2-e-.0052],[.0052,.0600],[0,.0600]],.0006,24,{cell:.02}),M.ano,m);
  // la ventanita, de lado a lado, por la que pasa el aire
  B.add(rbox(.0150,.0060,.0108,.0010,.006,2),M.blk2,MX(.0030,TU.an[0],TU.an[1]));
  B.add(lathe([[0,.0560],[.0100,.0564],[.0124,.0590],[.0128,.0640],[.0128,.1040],[.0120,.1100],[.0080,.1126],[0,.1126]],.0016,40),MT.man,m);for(let i=0;i<4;i++)B.add(ring(.0126,.0131,.0920+.0034*i,.0934+.0034*i,.0004,40),M.gom,m);B.add(lathe([[0,.1110],[.0050,.1112],[.0044,.1200],[.0028,.1260],[0,.1262]],.0006,20),M.gom,m);O.an={p:hacia(m,0,.1258,0),d:rumbo(m,0,1,0),c:'s'};
  rotulo(B,.0200,.0120,14,(x,w,h)=>{x.fillStyle='#2b3136';TXT(x,'v',w/2,h-3.4,7.4,'center',700)},'tuan',mul(MX(w2+e+.00014,TU.an[0]+.0200,TU.an[1]),MX(0,0,0,0,Math.PI/2)))}
 B.done();if(typeof suaviza==='function'){const i=(x,y,z,a,b,c)=>Math.abs(x)<w2+.0006&&z<d2&&z>zp-.0010&&y>y0-.001&&y<y1+.001&&(c>.9||a*x<0&&Math.abs(a)>.9);suaviza(B,MT.cha,.040,i);suaviza(B,MT.pla,.024,(x,y,z,a,b,c)=>c>.9)}O.sal=s=>({p:s.p.clone().applyMatrix4(G.matrixWorld),d:s.d.clone().transformDirection(G.matrixWorld),c:s.c});return O}
/* ----- unidad de control: mando del calefactor (0…20 W) con su interruptor, mando del ventilador (0…10) y una pantalla con cuatro lecturas -----
   O.L.set('T₁|T₂|P|v') u 'off'; O.P, O.V: mandos; O.inte(on): interruptor y piloto; O.cl: salidas de los cables {t1, t2, an, r, k}; O.fan: la del ventilador, por detrás */
const CO={W:.2800,H:.1540,D:.2050,lcd:[-66.5,98.8],P:[-104,37.5],I:[-66,37.5],V:[-28,37.5],an:[28,107],t1:[53,107],t2:[77,107],r:[98,42],k:[120,42]};
const aireLCD=()=>new Disp(1040,500,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8f9b88');g.addColorStop(.12,'#9ca795');g.addColorStop(1,'#a5af9c');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='rgba(26,35,32,.30)';x.lineWidth=3;x.beginPath();x.moveTo(w/2,22);x.lineTo(w/2,h-22);x.moveTo(24,h/2);x.lineTo(w-24,h/2);x.stroke();
  const v=s==='off'?['','','','']:s.split('|');[['T',1,'aire','°C',3],['T',2,'placa','°C',3],['P',0,'calefactor','W',4],['v',0,'aire','m/s',3]].forEach(([a,b,c,u,n],i)=>{const X=(i%2)*w/2,Y=(i>>1)*h/2,k=2.42,t=v[i];x.font='700 54px '+FONT;const R=X+w/2-x.measureText(u).width-34;
   // las cifras que no se usan se adivinan, apagadas
   const m=n-t.replace('.','').length,Wt=t?seg7W(t)*k:6*k;if(m>0)seg7Text(x,R-Wt-m*38*k,Y+88,'8'.repeat(m),k,lcdOff,lcdOff);if(!t)return;seg7Text(x,R-Wt,Y+88,t,k,lcdInk,lcdOff);
   x.fillStyle=lcdInk;x.textBaseline='alphabetic';x.textAlign='left';x.fillText(u,R+14,Y+88+52*k);x.font='700 54px '+FONT;x.fillText(a,X+26,Y+62);let q=x.measureText(a).width;if(b){x.font='700 36px '+FONT;x.fillText(b,X+27+q,Y+72);q+=22}x.font='600 46px '+FONT;x.fillText(c,X+44+q,Y+62)})});
function consolaC(k){const O=apa(k),B=O.B=new Cuerpo(O.g),{W,H,D}=CO,F=O.F=cajaM(0,0,0,.10),Q=(q,z=0)=>MX(q[0]/1000,q[1]/1000,z);B.push(F);cajaAZ(B,W,H,D,{n:4});espaldaAZ(B,W,H,D,-.0620,.0640,['Unidad de convección','230 V ∼  50/60 Hz  60 VA','Fusible  T 1 A','Calefactor 24 V ⎓ · Ventilador 230 V ∼'],'con');tomaRed(O,B,F,D,-.0620,.0640);
 // salida del ventilador, por detrás
 {const m=mul(MX(.0980,.0400,-D-.0004),MX(0,0,0,0,Math.PI));B.add(cyl(.0125,-.0010,.0030,.0008,30),M.pla,mul(m,AZ)).add(cyl(.0100,.0020,.0200,.0012,30),M.pla,mul(m,AZ)).add(lathe([[0,.0190],[.0072,.0190],[.0060,.0280],[.0036,.0350],[0,.0352]],.0007,22),M.pla,mul(m,AZ));O.fan=enM(F,{p:hacia(m,0,0,.0346),d:rumbo(m,0,0,1),m,c:'n'})}
 // pantalla, algo hundida en su marco negro
 {const w=.1040,h=.0500,L=O.L=aireLCD(),s=rrS(new THREE.Shape(),-w/2-.0056,-h/2-.0056,w/2+.0056,h/2+.0056,.0030);s.holes.push(rrS(new THREE.Path(),-w/2,-h/2,w/2,h/2,.0010));B.add(plancha(s,.0034,.0008,.012),M.pla,Q(CO.lcd,-.0004));B.add(new THREE.PlaneGeometry(w+.0004,h+.0004),mat('#ffffff',.30,0,{map:L.t,clearcoat:1,clearcoatRoughness:.05,nocast:true,dust:.03,id:'ail'}),Q(CO.lcd,.0008))}
 tcB(B,Q(CO.t1));tcB(B,Q(CO.t2));O.cl={t1:enM(F,Object.assign(tcP(B,Q(CO.t1)),{m:Q(CO.t1)})),t2:enM(F,Object.assign(tcP(B,Q(CO.t2)),{m:Q(CO.t2)}))};
 // conector redondo del anemómetro
 {const m=Q(CO.an);B.add(ring(.0068,.0092,-.0002,.0030,.0006,40),M.nik,mul(m,AZ)).add(cyl(.0068,-.0004,.0012,.0002,30),M.blk2,mul(m,AZ)).add(lathe([[0,.0010],[.0066,.0010],[.0066,.0060],[.0076,.0066],[.0076,.0220],[.0066,.0240],[0,.0240]],.0006,48,{mod:KN(24,.04),r0:.0072}),M.pla,mul(m,AZ)).add(lathe([[0,.0230],[.0052,.0230],[.0040,.0310],[.0026,.0370],[0,.0372]],.0006,20),M.gom,mul(m,AZ));O.cl.an=enM(F,{p:hacia(m,0,0,.0366),d:rumbo(m,0,0,1),m,c:'s'})}
 for(const c of['r','k']){hemb(B,Q(CO[c]),c);O.cl[c]=enM(F,clav(B,Q(CO[c],.0016),c,c==='r'?-38:-24))}
 // marco del interruptor
 {const m=Q(CO.I),s=rrS(new THREE.Shape(),-.0092,-.0132,.0092,.0132,.0020);s.holes.push(rrS(new THREE.Path(),-.0070,-.0110,.0070,.0110,.0006));B.add(plancha(s,.0026,.0007,.02),M.pla,m).add(rbox(.0140,.0220,.0006,.0001,.02,1),M.blk2,mul(m,MX(0,0,-.0002)))}
 frenteAZ(B,W,H,(x,X,Y)=>{const arc=(u,v,r,a,b)=>{x.beginPath();x.arc(X(u),Y(v),r,(a-90)*DEG,(b-90)*DEG);x.stroke()},[px,py]=CO.P,[vx,vy]=CO.V;
  x.lineWidth=.42;arc(px,py,14,-135,135);dialR(x,X(px),Y(py),20,14,16.6,-135,135,5);for(let v=0;v<=20;v+=5){const a=(-135+13.5*v)*DEG;tx(x,String(v),X(px+20*Math.sin(a)),Y(py+20*Math.cos(a)-1.4),4.0)}
  arc(vx,vy,14,-135,135);dialR(x,X(vx),Y(vy),10,14,16.6,-135,135);for(let v=0;v<=10;v+=2){const a=(-135+27*v)*DEG;tx(x,String(v),X(vx+20*Math.sin(a)),Y(vy+20*Math.cos(a)-1.4),4.0)}
  tx(x,'Calefactor (W)',X(-88),Y(62.4),4.4,'center',700);tx(x,'Ventilador',X(vx),Y(62.4),4.4,'center',700);tx(x,'I',X(-66),Y(53.2),4.2,'center',700);tx(x,'O',X(-66),Y(19.4),4.2,'center',700);
  tx(x,'Convección libre y forzada',X(-120.5),Y(134.0),5.0,'left',700);
  x.lineWidth=.35;x.strokeStyle='#8f9594';x.beginPath();x.moveTo(X(7),Y(134));x.lineTo(X(7),Y(20));x.stroke();x.strokeStyle='#22262b';
  tx(x,'v aire',X(28),Y(121.4),4.6,'center',700);tx(x,'T₁ aire',X(53),Y(121.4),4.6,'center',700);tx(x,'T₂ placa',X(77),Y(121.4),4.6,'center',700);tx(x,'Entradas',X(53),Y(133.6),4.4,'center',600);tx(x,'Al calefactor',X(109),Y(69.6),4.4,'center',700);tx(x,'24 V ⎓',X(109),Y(63.2),4.0);tx(x,'+',X(98),Y(54.6),5.0);tx(x,'−',X(120),Y(54.6),5.0)},'con');
 B.pop();pieAZ(B,F,W,.10,D);B.done();
 O.P=mandoG(O,F,CO.P[0]/1000,CO.P[1]/1000,{v1:20,rd:.0225});O.V=mandoG(O,F,CO.V[0]/1000,CO.V[1]/1000,{v1:10,rd:.0225});
 // interruptor basculante del calefactor, con su piloto encima
 {const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(mul(F,Q(CO.I,.0008)));g0.add(g);const K=O.K=new Cuerpo(g);K.add(rbox(.0134,.0212,.0074,.0014,.006,3),M.pla,MX(0,0,-.0004)).add(rbox(.0009,.0046,.0004,.0001,.01,1),M.wht,MX(0,.0056,.0034)).add(ring(.0014,.0022,-.0002,.0002,.0001,22),M.wht,mul(MX(0,-.0060,.0034),AZ));K.done();const l=piloto(O,mul(F,Q([-66,63.9])),PIV,PIVo,.0019);O.inte=v=>{g.rotation.x=v?.13:-.13;O.K.on=!!v};O.led=l}
 O.cen=()=>hacia(O.W,0,.090,0);return O}

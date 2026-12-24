
/* ================= el depósito ================= */
// Medidas (m): TX, eje; RI y RO, radios; YF, fondo; YA, eje de la tubería, que es el origen de alturas; YT, borde
const TX=-.300,RI=.035,RO=.0385,YA=.062,YF=YA-.024,YT=YA+.462;
const DEP=new Body(SC);DEP.add(lathe([[0,.0004],[.0550,.0004],[.0566,.0022],[.0566,.0170],[.0545,.0190],[.0455,.0190],[.0455,YF],[.0400,YF],[.0345,YF],[.0200,YF],[0,YF]],.0010,72),M.wht,MX(TX,0,0));DEP.done();
const LG=new THREE.Group();LG.position.x=TX;SC.add(LG);glassCyl(LG,RI,RO,YF+.0001,YT,{n:60});
const ESC=escala({agua:1,R:RO+.0003,y0:YA,u:10,p:[.1,.5,1],l:[3.0,4.4,6.0],n:1,m:45,w:8,x0:8,xn:-3.4,H:5.2,an:1.2,b1:4});LG.add(ESC);
/* ================= la tubería y los seis tubos ================= */
// Metacrilato: 7 mm por dentro y 11 por fuera; X1 y X6, el primer tubo y el último; LTB, longitud total hasta la salida; XE, la salida
const X1=-.195,DX=.080,X6=X1+5*DX,X0=TX+RI,XE=X6+.022,HS=.030,TUB=new THREE.Group();SC.add(TUB);
const BW=.520,BZ=-.0140,BX=(X1+X6)/2,PLA={pl:[BZ,BX-BW/2,BX+BW/2,0],py:[.0275,YA+.444]};
const LIQ=aguaCil(LG,RI,YF,YT-.002,{mat:{col:'#c9dfe4',per:.10,tx:.15,sc:[.49,.615,.665,.50],tab:PLA,esc:ESC.tras,dif:true,pz:piezas([[[[TX+RO-.001,YA,0],[1,0,0],.0170,.0117,.0056,'#1d2022']]]),apo:[TX,0,YF,.0455],cf:[.8,.8,.78]}});
const gT=glassMat({a:.03,e:.80,k:1,col:'#c6d6d6',p:2.0}),gB=glassMat({a:.015,e:.5,k:.8,col:'#c6d6d6',p:2.2,side:THREE.BackSide}),cap=(r,l)=>new THREE.CylinderGeometry(r,r,l,24,1,true);
{const L=XE-X0;wetMesh(TUB,cap(.0055,L).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),gT,3);wetMesh(TUB,cap(.0055,L).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),gB,0);aguaTubo(TUB,new THREE.CylinderGeometry(.0052,.0052,L,28,1,true).rotateZ(Math.PI/2).translate((X0+XE)/2,YA,0),.0052,{eje:[1,0,0],...PLA})}
const COL=[],HC=.425;for(let i=0;i<6;i++){const x=X1+i*DX;wetMesh(TUB,cap(.0040,HC).translate(x,YA+.0055+HC/2,0),gT,3);wetMesh(TUB,cap(.0040,HC).translate(x,YA+.0055+HC/2,0),gB,0);const c=aguaTubo(TUB,new THREE.CylinderGeometry(.0037,.0037,1,24,1).translate(0,.5,0),.0037,PLA);c.position.set(x,YA+.0040,0);
 const m=new THREE.Mesh(new THREE.TorusGeometry(.0034,.0004,6,28).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:lin('#2f6078'),toneMapped:false}));m.position.set(x,YA,0);TUB.add(m);COL.push({c,m,x})}
const PIE=new Body(SC);{PIE.add(lathe([[.0056,-.0010],[.0110,-.0010],[.0118,.0040],[.0118,.0140],[.0100,.0160],[.0056,.0160]],.0006,36,{cl:true}),M.pla,mul(MX(TX+RO,YA,0),AXX));}PIE.done();
// cordón de pegamento transparente en cada unión
for(const q of COL)wetMesh(TUB,lathe([[.0041,.0040],[.0072,.0046],[.0060,.0072],[.0041,.0100]],.0006,28).translate(q.x,YA,0),glassMat({solid:true,col:'#d3dcda'}),3);
// salida en cuello de cisne: la tubería sube y vuelve a bajar, de modo que siempre va llena; HS, altura de la boca sobre el eje
const XC=XE+.056,YC=YA+HS,CUR=new THREE.CatmullRomCurve3([V3(XE-.0005,YA,0),V3(XE+.0100,YA+.0002,0),V3(XE+.0195,YA+.0062,0),V3(XE+.0235,YA+.0200,0),V3(XE+.0270,YA+.0380,0),V3(XE+.0385,YA+.0490,0),V3(XE+.0510,YA+.0440,0),V3(XE+.0558,YA+.0350,0),V3(XC,YC,0)],false,'centripetal');
// el agua del cuello: NEC.pon(vc, y) la corta cuando entra aire por la boca (vc, de 0, lleno, a 1); entonces solo queda en la rama que sube, hasta la altura y del agua del depósito
const NEC={h:[],c:0,m:-1,r:new THREE.Mesh(new THREE.TorusGeometry(.0046,.0004,6,28),new THREE.MeshBasicMaterial({color:lin('#2f6078'),toneMapped:false})),pon(vc,y){let k=0;while(k<this.c&&this.h[k]<y)k++;const m=Math.round(72+(k-72)*vc);if(m===this.m)return;this.m=m;this.w.geometry.setDrawRange(0,m*24*6);this.r.visible=m<72;if(m<72){this.r.position.copy(CUR.getPointAt(m/72));this.r.quaternion.setFromUnitVectors(V3(0,0,1),CUR.getTangentAt(m/72))}}};for(let i=0;i<=72;i++){NEC.h.push(CUR.getPointAt(i/72).y-YA);if(NEC.h[i]>NEC.h[NEC.c])NEC.c=i}TUB.add(NEC.r);
{const g=new THREE.TubeGeometry(CUR,72,.0055,24,false);wetMesh(TUB,g,gT,3);wetMesh(TUB,g,gB,0);{const n=72,w=new THREE.TubeGeometry(CUR,n,.0050,24,false),a=[];for(let i=0;i<=n;i++){const t=CUR.getTangentAt(i/n);for(let j=0;j<=24;j++)a.push(t.x,t.y,t.z)}w.setAttribute('aT',new THREE.Float32BufferAttribute(a,3));NEC.w=aguaTubo(TUB,w,.0050,PLA)}wetMesh(TUB,new THREE.RingGeometry(.0035,.0055,28).rotateX(Math.PI/2).translate(XC,YC,0),glassMat({solid:true,side:THREE.DoubleSide,col:'#d3dcda'}),3)}

/* ================= el tablero con las escalas ================= */
// Detrás de los tubos: una raya cada centímetro y, junto al primer tubo y al último, una escala en milímetros. El cero, en el eje de la tubería
const TBA=new Body(SC),BH=.4785;{const r=n=>'('+n.toFixed(4)+')',pv=mat('#f1f1ec',.55,0,{grain:.00001,gs:.03,cloud:.15,id:'tbd',uniforms:uD,head:GLSL_NUM,frag:`if(vON.z>.7){vec2 p=vOP.xy*1000.,fw=max(fwidth(p),vec2(1e-4));float px=fw.y,I=0.,iy=step(-.3,p.y)*step(p.y,430.3);
 float g=tick(p.y,10.,.10,px)*.30;g=max(g,tick(p.y,50.,.16,px)*.55);I=g*iy*step(abs(p.x-${r(BX*1000)}),246.);
 for(int e=0;e<2;e++){float x=e==0?${r(X1*1000)}-5.0-p.x:p.x-${r(X6*1000)}-5.0,t=0.;t=max(t,tick(p.y,1.,.085,px)*step(x,3.4));t=max(t,tick(p.y,5.,.10,px)*step(x,5.0));t=max(t,tick(p.y,10.,.13,px)*step(x,7.0));I=max(I,t*step(0.,x)*iy);
  float k=floor(p.y/10.+.5);const float H=5.4;float n=step(-.5,k)*step(k,43.5)*num(vec2((x-12.6)*(e==0?-1.:1.)/H,(p.y-10.*k)/H+.5),k,dFdx(p)/H,dFdy(p)/H)*ver(H,fw);I=mix(I,0.,step(abs(x-12.6),H*.75)*step(abs(p.y-10.*k),H*.6)*iy);I=max(I,n);}
 float kc=floor((p.x-${r(X1*1000)})/${r(DX*1000)}+.5);I=max(I,step(-.5,kc)*step(kc,5.5)*num(vec2((p.x-${r(X1*1000)}-kc*${r(DX*1000)})/9.,(p.y+27.)/9.),kc+1.,dFdx(p)/9.,dFdy(p)/9.));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.035,.045),I);}`});
 TBA.g.position.set(0,YA,BZ);TBA.add(rbox(BW,BH,.0050,.0012,.03,2),pv,MX(BX,BH/2-.0345,-.0025));
 // el tablero va encajado en la ranura de dos pies
 for(const x of[BX-BW*.30,BX+BW*.26])TBA.add(rbox(.0260,.0400,.1500,.0025,.02),M.gry,MX(x,-YA+.0202,-.0025));
 // abrazaderas de presión que sujetan la tubería, y listón que sujeta los tubos por arriba
 const ab=(()=>{const o=[[14,-9],[14,9],[12.2,9],[12.2,3.5],[6.75,3.5]],A=(r,a,b,n)=>{for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*DEG;o.push([r*Math.cos(t),r*Math.sin(t)])}};A(7.6,32,132,12);A(5.6,132,-132,26);A(7.6,-132,-32,12);o.push([6.75,-3.5],[12.2,-3.5],[12.2,-9]);return sheet(o,.0090,.0004).translate(0,0,-.0045)})();
 const AB=new Body(TBA.g);for(const x of[X1-.026,X1+2.5*DX,X6+.015])AB.add(ab,M.gry,MX(x,0,-BZ,0,Math.PI/2));AB.done();RF.hide.push(AB.g); // sin la tubería, que es de vidrio, su reflejo en la mesa parecería una mancha
 TBA.add(rbox(5*DX+.026,.0090,.0070,.0014,.02),M.gry,MX(BX,.4180,.0040));for(const e of[-1,1])tornC(TBA,mul(MX(BX+e*(2.5*DX+.0085),.4180,.0074),AZ),.0024,'cruz',M.nik,e);for(const e of[-1,1])for(const y of[-.0220,BH-.0480])tornC(TBA,mul(MX(BX+e*(BW/2-.0120),y,-.0001),AZ),.0036,'cruz',M.nik,e*2+y*9);for(const q of COL)TBA.add(ring(.0041,.0068,-.0045,.0045,.0006,26),M.pla,MX(q.x,.4180,-BZ))}TBA.done();

/* ================= grifo, manguera y fregadero ================= */
const FRG=fregadero(SX0,SX1,SZ0,SZ1,SD,.33,-.33),GX=-.418,GZ=-.150,GR=grifoLab(GX,GZ,.20);
const HY=YT-.040,[HX,,HZ]=mangueraBorde(GR.b,TX,RI,RO,YT,HY);
/* ================= vaso de precipitados, en el fondo del fregadero ================= */
const YS=-SD+.0010;
const VAS=new THREE.Group();SC.add(VAS);const VA=vaso(VAS,{ri:.0500,ro:.0523,h:.145,mar:.0012,vol:900,es:{p:[20,100,200],l:[7,12,16],n:100,n0:.5,H:7,x0:-3,xn:-13.5,g:.22},agua:{mat:{col:'#c9dfe4',per:.10,sc:[.49,.615,.665,.50],dif:true,cfv:[.20,.20,.195]}}});
const VZ0=.078,VZ1=0;
{const c=new THREE.Mesh(new THREE.CylinderGeometry(.050,.050,.145,20,1).translate(0,.0725,0),new THREE.MeshBasicMaterial({visible:false}));c.userData={pick:true,k:'vas',noFit:true};VAS.add(c)}
const CAU=caustica({x:TX,z:0,ri:RI,ro:RO,h:YT-YF,y0:YF,n:140});CAU.upd(YA+.30,true);
const STW=cronoM(MX(.060,0,.120,0,-.10),[[-8,30],[-17,40],[-19,54],[-4,63],[14,58],[17,43],[8,30]]);CAL_T.rotation.set(-Math.PI/2,0,0);CAL_T.rotation.z=.04;CAL_T.position.set(-.215,.0004,.115);
/* ================= el agua que cae ================= */
const JO=jet(SC,{r:.0045,n:90,ond:.6}),VAP=boca(SC,V3(XC-.0606,YS+.0006+.1466,0),{n:40,ond:.5}),JI=jet(SC,{r:.0040,n:60,ord:1,ond:.8});
/* ================= la regla ================= */
// De plástico blanco, de 50 cm. Descansa de canto, apoyada en los pies del tablero (RRE); para medir la distancia entre los tubos se acerca a ellos
const RGG=new THREE.Group(),RGL=regla(RGG,500,26,{H:5.2,big:1.15,col:'#f4f3ee'}),RRE=MX(-.343,.0263,.0592,-.10);SC.add(RGG);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(GR.M,VAS,CAL,RGG);
// la mesa, sin manchas de sombra, y la luz de un día claro, como en las prácticas de Mecánica (mec_m2.js)
mesaLisa();revela({g:[1.028,1.012,1.007]});reflejoLigero();alcance();

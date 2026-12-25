/* ================= caída libre: columna de aluminio con su regla, base de chapa, plataformas de contacto y del electroimán, abrazadera y cronómetro de mesa ================= */
// De las fotos del 20 de febrero de 2023 y del 7 de octubre de 2019 (01_Fisica/Caida_libre). Las medidas salen de ellas, con la cámara ajustada a la propia regla; la altura total, la bola y la trasera del cronómetro, del manual. Sin marcas y con los rótulos en español. Medidas en mm
MF.cha=mat('#232326',.50,.08,{grain:.000028,gs:.022,cloud:.24,scr:.46,wear:.55,wcol:'#77777a',dust:.05,id:'cha'});        // chapa pintada de negro satinado
MF.abz=mat('#1e5492',.50,0,{grain:.000022,gs:.020,cloud:.18,scr:.32,wear:.30,wcol:'#5b84b0',dust:.03,id:'abz'});          // plástico azul de las plataformas
MF.elz=mat('#1e4f88',.62,0,{grain:.000040,gs:.024,cloud:.16,scr:.20,dust:.03,id:'elz'});                                  // carcasa del electroimán, más mate
MF.acv=mat('#12703a',.13,0,{grain:.000003,gs:.03,cloud:.10,scr:.40,dust:.03,id:'acv'});                                   // metacrilato verde
MF.acb=mat('#9fb233',.34,0,{grain:.000006,gs:.02,cloud:.20,id:'acb'});                                                    // su canto, más claro
MF.znc=mat('#b6b7b8',.27,.94,{grain:.000010,gs:.012,cloud:.46,scr:.46,dust:.04,id:'znc'});MF.pal=mat('#b0b2b4',.20,.96,{grain:.000026,gs:.010,cloud:.40,scr:.34,dust:.03,id:'pal'});                                // acero cincado
MF.dom=mat('#d3d3cf',.40,.85,{grain:.000130,gs:.034,cloud:.18,dust:.03,id:'dom'});                                        // tapa de aluminio
MF.crj=mat('#434740',.50,.20,{grain:.000010,gs:.014,cloud:.16,scr:.26,dust:.04,id:'crj'});                                // caja del cronómetro, aluminio pintado de gris verdoso
MF.crm=mat('#1d1d1f',.36,0,{grain:.000016,gs:.024,cloud:.20,scr:.30,wear:.28,wcol:'#5a5a5c',dust:.04,id:'crm'});          // sus dos costados de plástico
MF.crt={v:'#1f8b4d',r:'#c62f2b',a:'#e0ae1a',z:'#2551ab',n:'#1f1f22'};for(const k in MF.crt)MF.crt[k]=mat(MF.crt[k],.28,0,{grain:.000006,gs:.02,cloud:.10,scr:.16,dust:.02,id:'crt'}); // teclas y hembrillas
MF.tub=mat('#c4c5c0',.38,0,{grain:.000006,gs:.02,cloud:.25,scr:.25,dust:.03,id:'tub'});                                   // caja de las bolas, translúcida
MF.tap=mat('#205ea8',.17,0,{grain:.000004,gs:.03,cloud:.18,scr:.25,dust:.02,id:'tap'});                                   // y su tapa

/* Medidas. Origen: el eje de la columna, en la mesa; +z, hacia delante.
   yb: cara de arriba de la base; yz: el cero de la regla, que es la cara de arriba de la plataforma de contacto; yt, yc: extremo de la columna y de su tapa; xe: la vertical por la que cae la bola; xr: conector del electroimán; xs, zs: las dos hembrillas de la plataforma de abajo; zr: cara de la regla; h: alto de las plataformas; e: escalón de su borde de abajo; rb: radio de la bola */
const CAI={yb:22,yz:40,yt:1135,yc:1140,x0:-104,x1:146,xe:-51.5,xr:-32.1,xs:-30,zs:14,zr:16.3,h:18,e:4,rb:10};

/* ----- base: chapa doblada, con la parte llana en el centro y un faldón por delante y otro por detrás ----- */
const G_BCH=()=>perfilX([[73,0,.4],[25.6,22,2.6],[-25.6,22,2.6],[-73,0,.4],[-68.3,0,.4],[-25.2,20,.8],[25.2,20,.8],[68.3,0,.4]],pasosX(CAI.x0,CAI.x1,11),{cell:.011,fs:4});
/* ----- columna: perfil de 40 mm, con el canal de la regla por delante y una ranura en las otras tres caras ----- */
const G_COL=()=>{const a=20,b=2.2,c=13.6,S=[[a,-a,.9],[a,-17,.4],[16,-17,.2],[16,17,.2],[a,17,.4],[a,a,.9],[b,a,.4],[b,c],[-b,c],[-b,a,.4],[-a,a,.9],[-a,b,.4],[-c,b],[-c,-b],[-a,-b,.4],[-a,-a,.9],[-b,-a,.4],[-b,-c],[b,-c],[b,-a,.4]];return perfilX(S,pasosX(CAI.yb+.1,CAI.yt,14),{cell:.012,fs:2}).applyMatrix4(MX(0,0,0,0,0,Math.PI/2))};
/* ----- regla: tira de plástico con las rayas a los dos lados y las cifras, cada centímetro, en medio -----
   De lejos, un milímetro ocupa menos de un píxel y la regla se quedaría blanca. Por eso cada raya de centímetro tiene un grosor mínimo en la pantalla, y las cifras de las decenas, una altura mínima (uPr: píxeles de la pantalla por píxel de la página). Al acercarse crece la regla, no ellas, hasta que llegan a su tamaño real; desde ahí todo es como en la regla de verdad */
const uRG={...uD,uPr:{get value(){return R3.getPixelRatio()}}};
MF.rgc=mat('#d2d0ca',.44,.12,{envMapIntensity:.8,grain:.000003,gs:.012,cloud:.12,scr:.26,dust:.03,id:'rgc',uniforms:uRG,head:'uniform float uPr;\n'+GLSL_NUM,frag:`{vec2 p=vOP.xy*1000.-vec2(0.,${CAI.yz.toFixed(1)}),dx=dFdx(p),dy=dFdy(p),fw=max(abs(dx)+abs(dy),vec2(1e-4));if(vON.z>.7){float e=17.-abs(p.x),s=step(-.3,p.y)*step(p.y,1000.3),u=fw.y,lj=isOrthographic?0.:1.;
 #define GRO(P,h) max(h,lj*.46*u*smoothstep(2.6,5.6,P/u))
 float t=tick(p.y,1.,.125,u)*step(e,7.8);t=max(t,tick(p.y,5.,GRO(5.,.145),u)*step(e,9.6));t=max(t,tick(p.y,10.,GRO(10.,.170),u)*step(e,11.7));t=max(t,lj*tick(p.y,100.,GRO(100.,.170),u)*step(e,11.7));t*=s;
 const float H=4.1;float k=clamp(floor(p.y/10.+.5),0.,100.),n=0.,w=clamp(H/max(min(fw.x,u),1e-4)*.5-1.1-lj*.7,0.,1.),HD=max(H,lj*min(15.,8.6*uPr*min(fw.x,u))),g=lj*step(H*1.02,HD),kd=clamp(floor(p.y/100.+.5),0.,10.)*10.;
 vec2 bo=vec2(.030,0.),q=(p-vec2(0.,k*10.))/H;q.y+=.5;if(g<.5||abs(k-kd)>.5)n=max(num(q+bo,k,dx/H,dy/H),num(q-bo,k,dx/H,dy/H))*w*(1.-g*step(abs(p.y-kd*10.),HD*.5+1.));
 if(g>.5&&kd>.5){q=(p-vec2(0.,kd*10.))/HD;q.y+=.5;float an=(kd>99.5?1.5:1.)*ADV*HD+.10*HD;t*=1.-step(abs(p.x),an)*step(abs(p.y-kd*10.),HD*.5+.6*u);n=max(n,max(num(q+bo,kd,dx/HD,dy/HD),num(q-bo,kd,dx/HD,dy/HD)));}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.027,.030),max(t,n));}if(isOrthographic){totalEmissiveRadiance=diffuseColor.rgb*1.38;diffuseColor.rgb=vec3(0.);metalnessFactor=0.;}}`}); // en el recuadro, con luz pareja: la plataforma no le echa encima su sombra ni su reflejo
function columnaC(B){B.add(G_COL(),MF.anv);{const X=[-17,-16.3,-15.2,-13.4,-10,0,10,13.4,15.2,16.3,17],h=CAI.yt-.5-(CAI.yz-4),n=80,g=new THREE.PlaneGeometry(.0340,mm(h),X.length-1,n),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,mm(X[i%X.length]));B.add(g.translate(0,mm(CAI.yz-4+h/2),mm(CAI.zr)),MF.rgc)}
 B.add(rbox(.0412,.0050,.0412,.0012,.012),M.pla,MX(0,mm((CAI.yt+CAI.yc)/2),0));return B}
// rótulo de la base: chapita de aluminio sobre el faldón de delante
function baseC(B){B.add(G_BCH(),MF.cha);const m=MX(-.0600,.01094,.0499,-1.1363);B.add(rbox(.0800,.0290,.0004,.0002,.02,1),M.alu,m);
 rotulo(B,.0790,.0280,16,(x,w,h)=>{x.fillStyle=x.strokeStyle='#17181a';x.lineWidth=.35;x.beginPath();const c=2.2,a=1,b=1,d=w-1,e=h-1;x.moveTo(a+c,b);x.lineTo(d-c,b);x.lineTo(d,b+c);x.lineTo(d,e-c);x.lineTo(d-c,e);x.lineTo(a+c,e);x.lineTo(a,e-c);x.lineTo(a,b+c);x.closePath();x.stroke();x.textAlign='center';x.textBaseline='middle';x.font='800 6.3px '+FONT;x.fillText('CAÍDA LIBRE',w/2,9.4);x.font='600 3.5px '+FONT;x.fillText('Disparo por electroimán',w/2,16.6);x.font='500 2.7px '+FONT;x.fillText('Regla de 0 a 100 cm',w/2,22.0)},'cai',mul(m,MX(0,0,.00026)));return B}

/* ----- plataforma: la misma pieza de plástico abajo y arriba. Origen: el eje de la columna y su borde de abajo, el más bajo ----- */
// Por la derecha, el borde de abajo queda 4 mm más alto: es la otra referencia, para la bola pequeña. am: 1, la de arriba, hueca por debajo
// La pieza se corre 1,5 mm a la izquierda (dx): es lo que da la media de las dos fotos
const PLd=-1.5,PX=(x0,x1,x2,x3)=>[x0,x1,x2,x3].map(x=>x+PLd),HCOL=()=>hueco([[-20.32,-20.32],[-20.32,20.32],[20.32,20.32],[20.32,-20.32]]),HCAM=()=>hueco(redon([[-73.8,-21.4],[-73.8,21.4],[-24.6,21.4],[-24.6,-21.4]],2,3));
function platC(B,am){const u=MX(0,0,0,-Math.PI/2),f=(P,y0,y1,L=[],b=.0004)=>B.add(placaR(redon(P,.4,3),mm(y1-y0),b,L.map(q=>q()),2,.0085),MF.abz,mul(MX(0,mm(y0),0),u)),g=.02,c=20.32,[a,e,v,w]=PX(-76.4,3.5,22,31.5);
 f([[a,24,.8],[a,-24,.8],[v,-24,1.2],[w,-6,3],[w,6,3],[v,24,1.2]],4,16.5,am?[HCOL,HCAM]:[HCOL]);
 // por donde pasa la columna, la parte de abajo queda abierta a la derecha, y la de arriba, a la izquierda
 f([[a+g,24-g,.8],[a+g,-24+g,.8],[e,-24+g,.3],[e,-c,.2],[-c,-c,.2],[-c,c,.2],[e,c,.2],[e,24-g,.3]],0,9,am?[HCAM]:[]);f([[-c,24-g,.2],[-c,c,.2],[c,c,.2],[c,-c,.2],[-c,-c,.2],[-c,-24+g,.2],[v-g,-24+g,1.2],[w-g,-6,3],[w-g,6,3],[v-g,24-g,1.2]],10,18);
 // tapa verde de metacrilato, encajada a la izquierda; el canto se ve más claro
 const ag=am?[()=>hoyo(CAI.xe,0,11.6,40)]:[],q=-20.6;if(am)f([[a+2.2,21.8,2],[a+2.2,-21.8,2],[-23.4,-21.8,2],[-23.4,21.8,2]],13.6,16.4,ag);
 B.add(placaR(redon([[a,24,.8],[a,-24,.8],[q,-24,.2],[q,24,.2]],.4,2),.0015,.00012,ag.map(o=>o()),1,.0085),MF.acv,mul(MX(0,.0165,0),u));
 for(const s of[-1,1])B.add(rbox(mm(q-a-1.4),.00118,.00004,.00001,.012,1),MF.acb,MX(mm((a+q)/2),.01725,s*.02401));B.add(rbox(.00004,.00118,.0464,.00001,.012,1),MF.acb,MX(mm(a-.01),.01725,0));return B}
// hembrilla niquelada de la plataforma de abajo; el eje y de m sale de ella
const bornN=(B,m)=>B.add(ring(.0021,.0043,0,.0030,.0006,34),M.nik,m).add(cyl(.0022,-.0002,.0004,.0001,18),M.blk2,m);

/* ----- electroimán: carcasa azul con su valona, tapa de aluminio y, por debajo, el núcleo que sujeta la bola ----- */
function imanC(B){const m=MX(mm(CAI.xe),mm(CAI.h),0);B.push(m);B.add(lathe([[.0118,.0042],[.0118,0],[.0170,0],[.0170,.0034],[.01535,.0034],[.0150,.0248],[.0100,.0248]],.0010,72,{fs:3,cell:.006}),MF.elz).add(lathe([[.0108,.0246],[.0108,.0252],[.0062,.0281],[0,.0283]],.0009,64,{fs:4,cell:.0025}),MF.dom).add(rbox(.0060,.0070,.0020,.0006,.006),MF.elz,MX(-.0032,.0072,.0149));
 // por el hueco de la bola se ven la bobina, tapada, y el núcleo
 B.add(lathe([[.0121,.0036],[.0043,.0036]],.0001,40),M.pla).add(lathe([[0,.0020],[.0044,.0020],[.0044,.0060]],.0006,40),M.nik);B.pop();return B}
/* ----- conector coaxial del electroimán. Origen: la cara de la que sale; +y, hacia fuera. do: cuánto se dobla la espiral que protege el cable (rad), hacia +z. Devuelve de dónde sale el cable y hacia dónde ----- */
const rcaC=(B,m,mt=ME_N,do_=1.0)=>{const n=[[0,.0100],[.0048,.0100],[.0050,.0106],[.0050,.0168]];for(let i=0;i<3;i++){const y=.0172+i*.0013;n.push([.0047,y],[.0050,y+.0003],[.0050,y+.0007],[.0047,y+.0010])}n.push([.0045,.0216],[.0040,.0224],[0,.0224]);
 B.add(ring(.0040,.0058,0,.0015,.0003,6),M.nik,m).add(lathe([[.0040,.0007],[.0044,.0007],[.0044,.0030],[.00465,.0036],[.00465,.0102],[0,.0102]],.0002,36),M.nik,m).add(lathe(n,.0002,30),mt,m);
 for(const s of[-1,1])B.add(rbox(.0003,.0046,.0003,.00005,.01,1),M.blk2,mul(m,MX(0,0,0,0,s*.55),MX(0,.0069,.00460)));
 // la espiral: anillos sobre un alma más fina, a lo largo de un arco
 const L=.0140,R=L/Math.max(do_,1e-3),at=u=>{const a=do_*u;return MX(0,.0218+R*Math.sin(a),R*(1-Math.cos(a)),a)},C=new THREE.CatmullRomCurve3([-.12,0,.2,.4,.6,.8,1].map(u=>V3().setFromMatrixPosition(at(u))));B.add(new THREE.TubeGeometry(C,26,.00265,14,false),mt,m);
 for(let i=0;i<5;i++){const r=.0043-i*.00027;B.add(lathe([[.0020,-.0010],[r-.0003,-.0010],[r,-.0006],[r,.0006],[r-.0003,.0010],[.0020,.0010]],.00025,26),mt,mul(m,at(.07+i*.21),MX(0,0,0,.10*(i%2?1:-1))))}
 const e=mul(m,at(1));return {p:V3().setFromMatrixPosition(e),d:V3(0,1,0).transformDirection(e)}};

/* ----- abrazadera: pletina de acero cincado en U que rodea la columna, con su tornillo de palomilla. Debajo de la plataforma, en sus mismas coordenadas ----- */
function abraC(B){const u=MX(0,0,0,-Math.PI/2),P=[[0,-30.2,.6],[45.5,-30.2,9],[45.5,24.4,9],[-6,24.4,.6],[-6,20.3,.6],[41.3,20.3,5.2],[41.3,-26,5.2],[0,-26,.6]];
 B.add(placaR(redon(P,.6,6),.0117,.0008,[],2,.0085),MF.znc,mul(MX(0,-.0125,0),u)).add(rbox(.0240,.0060,.0040,.0006,.008),MF.znc,MX(.0130,.0009,-.02235)); // por detrás, la pletina sube y sujeta la plataforma
 const m=mul(MX(.0080,-.0073,0),AZ);B.add(rosca(.0024,.0030,.0192,.0372,.0010,{n:26,q:5}),MF.znc,m).add(lathe([[0,.01645],[.0085,.01645],[.0085,.0186],[.0050,.0198],[0,.0198]],.0004,44),MF.znc,m).add(ring(.0031,.0043,.0301,.0309,.0003,30),MF.znc,m);
 // palomilla de fundición: cuello y barra, más gruesa en el centro, con las puntas redondas
 const n=[];for(let i=0;i<=24;i++){const t=-1+i/12,u=Math.abs(t),r=.00405+.00070*Math.exp(-Math.pow(u/.26,2))-.00045*Math.exp(-Math.pow((u-.42)/.17,2));n.push([Math.max(0,r*Math.pow(Math.max(0,1-Math.pow(u,3.4)),.5)),t*.0166])}
 B.add(lathe([[0,.0366],[.0033,.0366],[.0035,.0480],[.0046,.0520],[.0050,.0560],[0,.0560]],.0014,34,{fs:4}),MF.pal,m).add(lathe(n,.0004,40,{fs:2,cell:.003}),MF.pal,mul(MX(.0080,-.0073,.0560),MX(0,0,0,0,0,Math.PI/2-.22)));return B}

/* ----- clavija apilable de 4 mm, con el cable por un lado. m: la hembrilla, con z hacia fuera; el cable sale por −y. CLS: de dónde sale ----- */
const CLS=[0,-.0122,.0324],G_CLS=lathe([[0,.0014],[.0036,.0014],[.0046,.0024],[.0047,.0330],[.0041,.0342],[.0022,.0342],[.0022,.0300]],.0005,96,{mod:KN(26,.030),r0:.0046,cell:.006,fs:2});
const clavS=(B,m,mt)=>{const q=mul(m,MX(0,-.0030,.0258,Math.PI-.62));B.add(cyl(.0020,-.0010,.0020,.0002,16),M.nik,mul(m,AZ)).add(G_CLS,mt,mul(m,AZ)).add(cyl(.0021,.0300,.0304,.0001,16),M.blk2,mul(m,AZ));const n=[[.0038,-.0010],[.0036,.0036]];for(let i=0;i<3;i++){const y=.0042+i*.0021,r=.0034-i*.0003;n.push([r-.0007,y],[r,y+.0004],[r,y+.0011],[r-.0007,y+.0015])}n.push([.0019,.0116],[0,.0118]);B.add(lathe(n,.0002,26),mt,q);return B};

/* ----- recorrido de un perfil por el contorno de un cuadrado de esquinas redondas: cajas y tapas de plástico ----- */
// S: perfil [separación del contorno, altura, radio] en mm; a: medio lado; r: radio de las esquinas. Si acaba en −r, se cierra por arriba
function losaC(S,a,r,o={}){const R=prof(S.map(p=>p.map(mm)),.00025,false,o.cell||.006,o.fs||3),k=o.k||9,C=[],P=[],N=[],U=[],I=[],c=mm(a-r);for(let q=0;q<4;q++){const sx=[1,-1,-1,1][q],sz=[1,1,-1,-1][q];for(let i=0;i<=k;i++){const t=(q+i/k)*Math.PI/2;C.push([sx*c,sz*c,Math.cos(t),Math.sin(t)])}}C.push(C[0]);
 const m=C.length;for(const v of R)for(const w of C){const d=mm(r)+v[0];P.push(w[0]+w[2]*d,v[1],w[1]+w[3]*d);N.push(w[2]*v[2],v[3],w[3]*v[2]);U.push(0,0)}
 for(let i=0;i<R.length-1;i++)for(let j=0;j<m-1;j++){const x=i*m+j,y=x+1,z=x+m,w=z+1;I.push(x,z,y,y,z,w)}
 const e=R[R.length-1];if(e[0]<=-mm(r)+1e-6){const b=P.length/3;for(const [x,z] of[[c,c],[-c,c],[-c,-c],[c,-c]]){P.push(x,e[1],z);N.push(0,1,0);U.push(0,0)}I.push(b,b+2,b+1,b,b+3,b+2)}return geo(P,N,I,U)}
// caja de las bolas de repuesto. Origen: el centro de su fondo
function cajaB(B,m){B.push(m).add(losaC([[-14,0],[-1.2,0,2.4],[3.2,31.5,.4]],27,15),MF.tub).add(losaC([[2.6,29.0,.4],[4.6,29.0,.5],[5.2,34.6,1.8],[1.6,36.0,1.2],[.4,33.6,1.0],[-3.4,33.4,1.4],[-5.6,35.0,1.8],[-15,35.0]],27,15),MF.tap).add(rbox(.0130,.0016,.0080,.0007,.006),MF.tap,mul(MX(-.0250,.0302,-.0250,0,Math.PI/4),MX(0,0,-.0036)));B.pop();return B}

/* ================= cronómetro digital de mesa ================= */
// Origen: el centro de su planta, en la mesa; +z, hacia el frente, que es un panel inclinado. W: ancho entre costados; e: grueso de cada costado; el panel va de (za, ya) a (zb, yb2)
const CRC={W:188,e:9,D:140,za:66,ya:23.5,zb:19.5,y1:97.5,zt:-61},PNL=(()=>{const {za,ya,zb,y1}=CRC,l=Math.hypot(za-zb,y1-ya),a=Math.atan2(za-zb,y1-ya);return {l,a,m:MX(0,mm((ya+y1)/2),mm((za+zb)/2),-a)}})();
// punto del panel: u, desde la izquierda; v, desde arriba (mm); z sale del panel
const enP_=(u,v,z=0)=>mul(PNL.m,MX(mm(u-84),mm(43-v),mm(z)));
const TCL=[[47,'v'],[62,'r'],[77,'a'],[92,'z'],[107.5,'z']],VTE=67.2,HEM=[[131.3,53,'v'],[150,53,'n'],[131.3,73.4,'r'],[150,73.4,'n']],VIS={u:77.2,v:22.7,w:73.6,h:28.7,p:7};
// seis cifras rojas; las que no se encienden se ven muy apagadas
const TMP=new Disp(720,212,(x,w,h,s)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a0705');g.addColorStop(1,'#1c0403');x.fillStyle=g;x.fillRect(0,0,w,h);const k=2.72,t='8'.repeat(Math.max(0,6-s.replace(/\D/g,'').length)),A=seg7W(t)*k-6*k,W=seg7W(t+s)*k,X=(w-W)/2,Y=(h-52*k)/2;x.shadowColor='rgba(255,50,20,.55)';x.shadowBlur=0;seg7Text(x,X,Y,t+s.replace(/[0-9]/g,'8'),k,'rgba(255,70,40,.10)','rgba(0,0,0,0)');x.shadowBlur=16;seg7Text(x,X+A,Y,s,k,'#ff4422','rgba(0,0,0,0)');x.shadowBlur=0;x.globalAlpha=.55;seg7Text(x,X+A,Y,s,k,'#ff8a5c','rgba(0,0,0,0)');x.globalAlpha=1});
// serigrafía del panel
function serigC(x){const N='#17181a',C='#dcd9d1',T=(t,u,v,f,o={})=>{x.save();x.translate(u,v);if(o.k)x.scale(o.k,1);x.fillStyle=o.c||N;x.textAlign=o.a||'center';x.textBaseline='middle';x.font=(o.w||700)+' '+f+'px '+FONT;x.fillText(t,0,0);x.restore()},
 R=(u,v,w,h,r)=>{x.beginPath();x.moveTo(u+r,v);x.arcTo(u+w,v,u+w,v+h,r);x.arcTo(u+w,v+h,u,v+h,r);x.arcTo(u,v+h,u,v,r);x.arcTo(u,v,u+w,v,r);x.closePath()},
 caja=(u,v,w,h,hc,t,f,k)=>{x.fillStyle=N;R(u,v,w,h,2.4);x.fill();x.fillStyle=F;R(u+.55,v+hc,w-1.1,h-hc-.55,1.9);x.fill();T(t,u+w/2,v+hc/2+.1,f,{c:C,w:800,k})},F='#aaa8a0';
 x.fillStyle=F;x.fillRect(0,0,168,86);
 caja(9.5,5.6,21,42.6,6.6,'SELECCIÓN',3.3,.92);T('FUNCIÓN',20,45.4,2.7);
 for(const [v,s] of[[22,1],[36.6,-1]]){x.strokeStyle=N;x.lineWidth=.5;x.beginPath();const q=(a,b)=>[12.7+a,v-s*b];for(const [i,p] of[[-1,-3.2],[-1,.4],[-2.1,.4],[0,3.2],[2.1,.4],[1,.4],[1,-3.2]].entries())x[i?'lineTo':'moveTo'](...q(...p));x.closePath();x.stroke()}
 caja(9.5,51.4,21,32.6,6.2,'A DISTANCIA',2.9,.95);T('CERO',20,60.7,2.8);T('BORRA MEM.',20,64.3,2.0);x.strokeStyle=N;x.lineWidth=.35;x.beginPath();x.moveTo(17.2,75);x.lineTo(13,75);x.lineTo(13,80.6);x.moveTo(11.4,80.6);x.lineTo(14.6,80.6);x.moveTo(12,81.5);x.lineTo(14,81.5);x.moveTo(12.6,82.4);x.lineTo(13.4,82.4);x.stroke();
 T('Resolución: 0,0001 s',77.2,5.2,2.3,{w:600});T('CRONÓMETRO',71,46.2,6.6,{w:800,k:.92});T('DIGITAL',103.4,46.9,3.9,{w:600});
 for(const [i,t] of['MARCHA','PARO','CERO'].entries())T(t,TCL[i][0],57.9,2.7,{k:.95});T('MEM',99.7,57.9,2.7);for(const [u,s] of[[92.4,-1],[107,1]]){x.fillStyle=N;x.beginPath();x.moveTo(u+s*1.5,57.8);x.lineTo(u-s*1.2,56.4);x.lineTo(u-s*1.2,59.2);x.closePath();x.fill()}
 for(const [i,t] of['BORRAR','VACIAR','TOTAL','MEDIA'].entries()){const u=TCL[i+1][0];x.fillStyle=N;R(u-5.2,75.0,10.4,3.0,1.4);x.fill();T(t,u,76.6,2.05,{c:C})}T('Mantener pulsada para usar la memoria',84.6,80.9,2.0,{w:600});
 caja(121.8,7.4,37.4,75.4,6.4,'TIEMPO',3.7,1);for(const [i,t] of['MARCHA / PARO','PUERTA ÓPTICA','PERIODO','PÉNDULO'].entries())T(t,131.0,17.4+4.35*i,2.45,{a:'left',w:600,k:.94});
 T('MODO AUTOMÁTICO',140.4,37.0,2.35,{w:700,k:.95});T('conecta el circuito y pulsa',140.4,40.5,2.05,{w:500,k:.95});T('PARO y después CERO',140.4,43.4,2.05,{w:500,k:.95});T('MARCHA',140.6,61.2,2.8,{w:800});T('PARO',140.6,65.9,2.8,{w:800})}
// costado: contorno con el canto de delante saliente y su ventana triangular; el eje x de la pieza es el del grueso
const G_CST=()=>placaR(redon([[-69,0,5],[69,0,6],[70,104,13],[-64,104,7],[-70,97,5]],3,6),mm(CRC.e),.0011,[hueco(redon([[60.5,44],[60.5,94.5],[29,94.5]].map((p,i)=>[p[0],p[1],[4,6,3][i]]),4,5))],3,.012).applyMatrix4(MX(0,0,0,0,-Math.PI/2)).applyMatrix4(MX(mm(CRC.e),0,0));
function cronC(par){const g=new THREE.Group();par.add(g);const B=new Body(g),{W,e,za,ya,zb,y1,zt}=CRC,w=W/2-e;
 for(const s of[-1,1]){B.add(G_CST(),MF.crm,MX(s>0?mm(w):-mm(W/2),0,0));for(const [z,y] of[[-52,14],[-52,88],[44,14]])tornC(B,MX(s*mm(W/2-.6),mm(y),mm(z),0,0,-s*Math.PI/2),.0030,'cruz',M.blk2,z)}
 // cuerpo: perfil de aluminio, acanalado por arriba; el hueco de delante lo cierra el panel
 const n=[Math.sin(PNL.a),Math.cos(PNL.a)],S=[[za,4,.6],[za,ya,.3],[za-9*Math.cos(PNL.a),ya-9*Math.sin(PNL.a)],[zb-9*Math.cos(PNL.a),y1-9*Math.sin(PNL.a)],[zb,y1,.8]];for(let i=0;i<34;i++){const z=6-i*1.75;S.push([z,y1],[z-.35,y1-.55],[z-.80,y1-.55],[z-1.15,y1])}S.push([zt,y1,1.6],[zt,4,1]);
 B.add(perfilX(S,pasosX(-w+.05,w-.05,14),{cell:.013,fs:1,f:.00012}),MF.crj);
 const {u,v,w:vw,h:vh,p}=VIS,X=u-84,Y=43-v;B.add(placaR([[-w+.2,-43.6],[w-.2,-43.6],[w-.2,43.6],[-w+.2,43.6]],.0016,.0002,[hueco([[X-vw/2,Y-vh/2],[X-vw/2,Y+vh/2],[X+vw/2,Y+vh/2],[X+vw/2,Y-vh/2]])],1,.012),MF.crj,mul(PNL.m,MX(0,0,-.0016)));
 // serigrafía, en una lámina con el mismo hueco
 {const k=COARSE?8:12,t=canvasTex(168*k,86*k,(x,a,b)=>{x.setTransform(k,0,0,k,0,0);serigC(x)}),sh=new THREE.Shape([[-84,-43],[84,-43],[84,43],[-84,43]].map(q=>new THREE.Vector2(mm(q[0]),mm(q[1]))));t.minFilter=THREE.LinearMipMapLinearFilter;sh.holes.push(hueco([[X-vw/2-.3,Y-vh/2-.3],[X-vw/2-.3,Y+vh/2+.3],[X+vw/2+.3,Y+vh/2+.3],[X+vw/2+.3,Y-vh/2-.3]]));const q=parte(new THREE.ShapeGeometry(sh),.012),A=q.attributes.position.array,Uv=q.attributes.uv;for(let i=0;i<Uv.count;i++)Uv.setXY(i,A[3*i]/.168+.5,A[3*i+1]/.086+.5);B.add(q,mat('#ffffff',.42,.30,{map:t,grain:.000006,gs:.012,cloud:.12,scr:.28,dust:.03,id:'ser'}),mul(PNL.m,MX(0,0,.00006)))}
 // ventana de las cifras: marco negro hundido
 {const Q=(x,y,z,a,b,c)=>B.add(rbox(mm(a),mm(b),mm(c),.0003,.012,1),M.pla,mul(PNL.m,MX(mm(X+x),mm(Y+y),mm(z))));for(const s of[-1,1])Q(0,s*(vh/2-.6),-p/2+.2,vw,1.2,p),Q(s*(vw/2-.6),0,-p/2+.2,1.2,vh-2.4,p);B.add(rbox(mm(vw-2),mm(vh-2),.0008,.0002,.02,1),M.blk2,mul(PNL.m,MX(mm(X),mm(Y),-mm(p)+.0006)))}
 const D=dispMesh(g,.0660,.0660*212/720,dispMat(TMP.t),mul(PNL.m,MX(mm(X),mm(Y),-mm(p)+.0011)));D.userData.noFis=true;
 // teclas: todas se hunden. T: marcha, paro, cero, memoria hacia atrás y hacia delante, y función hacia arriba y hacia abajo
 const T={},tecla=(b,q,a,c,mt,z=.0026)=>b.add(rbox(a,c,.0062,.0011,.005,3),mt,mul(q,MX(0,0,z-.0008)));const viva=(k,q,a,c,mt,z)=>{const o=T[k]=TEC.nueva(g,V3(0,0,-1).transformDirection(PNL.m),.0016);tecla(o.B,q,a,c,mt,z);o.B.done();o.c=V3().applyMatrix4(q)};for(const [i,[tu,c]] of TCL.entries()){const q=enP_(tu,VTE);B.add(rbox(.0114,.0134,.0006,.0004,.01,1),M.blk2,mul(q,MX(0,0,.0001)));viva(['mar','par','cer','mea','meb'][i],q,.0105,.0125,MF.crt[c])}
 for(const [i,tv] of[22,36.8].entries()){const q=enP_(22.4,tv);B.add(rbox(.0139,.0129,.0006,.0004,.01,1),M.blk2,mul(q,MX(0,0,.0001)));viva(i?'fub':'fua',q,.0130,.0120,MF.crt.n,.0020)}
 // hembrillas de colores
 const G_HM=lathe([[.0047,-.0004],[.0047,.0022],[.0040,.0036],[.0027,.0036],[.0023,.0030],[.0023,.0002]],.0006,36,{fs:2}),hm=(q,c)=>B.add(G_HM,MF.crt[c],mul(q,AZ)).add(cyl(.0024,-.0002,.0004,.0001,18),M.blk2,mul(q,AZ)).add(ring(.0014,.0021,.0003,.0010,.0001,20),M.nik,mul(q,AZ));for(const [hu,hv,c] of HEM)hm(enP_(hu,hv),c);hm(enP_(21.7,74.6),'a');
 // pilotos de la función: PIL.pon(i) enciende el de la función i
 let PIL=null;
 {const G=lathe([[.0011,0],[.0011,.0004],[.0006,.0010],[0,.0011]],.0003,16),q=new THREE.Mesh(G,MF.pio),at=(i,z)=>mul(enP_(127.9,17.4+4.35*i,z),AZ);q.matrixAutoUpdate=false;q.userData.noFis=true;g.add(q);for(let i=0;i<4;i++)B.add(G,MF.pif,at(i));PIL={q,pon(i){if(q._i===i)return;q._i=i;q.matrix.copy(at(i,.12));q.matrixWorldNeedsUpdate=true}};PIL.pon(0)}
 // trasera: chapa con las salidas, el conector del electroimán, la alimentación y su rótulo
 const Zt=(x,y,z=0)=>MX(mm(x),mm(y),mm(zt-z),0,Math.PI);B.add(rbox(mm(2*w-3),.0880,.0014,.0004,.014,1),MF.cha,Zt(0,50,.5));for(const sx of[-1,1])for(const y of[11,89])tornC(B,mul(Zt(sx*(w-6),y,1.2),AZ),.0027,'cruz',M.nik,y);
 for(const [i,c] of['n','a','r','r'].entries())hm(Zt(44-i*17,58,1.2),c);B.add(ring(.0046,.0062,0,.0014,.0003,6),M.nik,mul(Zt(-44,58,1.2),AZ)).add(cyl(.0046,0,.0010,.0002,24),MF.crt.r,mul(Zt(-44,58,1.2),AZ)).add(ring(.0031,.0056,0,.0022,.0004,28),M.pla,mul(Zt(-44,26,1.2),AZ)).add(cyl(.0032,0,.0004,.0001,18),M.blk2,mul(Zt(-44,26,1.2),AZ));
 rotulo(B,.1500,.0800,COARSE?6:9,(x,a,b)=>{x.fillStyle='#d9d7d0';x.textAlign='center';x.textBaseline='middle';const t=(s,u,v,f,k=600)=>{x.font=k+' '+f+'px '+FONT;x.fillText(s,75-u,90-v)};t('Salidas para lámparas (V~)',18.5,71,3.6,700);for(const [i,s] of['0','2','6','12'].entries())t(s,44-i*17,48,3.8,700);t('Electroimán',-44,71,3.6,700);t('Alimentación 12 V~',-44,38,3.4);t('Cronómetro digital',26,26,3.8,700);t('hasta 99,9999 s, de 0,1 en 0,1 ms',26,19.5,3.1,500)},'crt',Zt(0,50,1.35));
 B.done();
 const G=q=>g.localToWorld(q);return {g,B,D,T,PIL,pan:enP_,rca:mul(Zt(-44,58,2.4),AZ),ali:Zt(-44,26,3)}}
MF.pio=new THREE.MeshBasicMaterial({color:lin('#ff3b22'),toneMapped:false});MF.pif=mat('#5a1512',.25,0,{id:'pif'});

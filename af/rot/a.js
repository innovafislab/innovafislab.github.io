
/* ================= la celda ================= */
// Medidas interiores (m): a, media anchura; HD, medio fondo; YB, fondo del líquido; YL, línea horizontal de la lámina (superficie en reposo); YT, borde
const A0=.069,HD=.006,YB=.124,YL=.252,YT=.462,WL=.008,WF=.006;
const ROT=new THREE.Group();SC.add(ROT); // todo lo que gira
const cSk=new THREE.MeshBasicMaterial({visible:false});
const CEL=new Body(ROT);{ // eje con sus dos tornillos moleteados y cruceta que sujeta la celda
 CEL.add(lathe([[0,.0667],[.0130,.0667],[.0130,.1060],[.0110,.1085],[0,.1085]],.0012,44),M.aluv);
 for(const s of[-1,1]){const m=MX(0,.095,0,0,s>0?0:Math.PI,-Math.PI/2);CEL.add(cyl(.0030,.010,.020,.0003,14),M.nik,m).add(lathe([[0,.0185],[.0062,.0185],[.0068,.0195],[.0068,.0280],[.0058,.0290],[0,.0290]],.0005,66,{mod:KN(22,.10),r0:.0060}),M.nik,m)}
 CEL.add(rbox(.060,.0040,.0240,.0008,.012),M.aluv,MX(0,.1104,0))}
CEL.done();
// polea del cojinete: disco blanco con garganta y rayas negras para ver el giro
const PUL=new Body(ROT);{const m=mat('#eceae4',.42,0,{grain:.00001,gs:.02,cloud:.2,id:'pul',frag:'if(vON.y>.6){vec2 q=vOP.xz*1000.;float r=length(q),a=atan(q.y,q.x),k=floor(a/1.5707963+.5)*1.5707963;vec2 e=vec2(cos(k),sin(k));float d=abs(dot(q,vec2(-e.y,e.x))),w=fwidth(d);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),(1.-smoothstep(1.3-w,1.3+w,d))*smoothstep(15.,15.6,r)*(1.-smoothstep(27.6,28.2,r)));}'});
 PUL.add(lathe([[0,.0547],[.0300,.0547],[.0300,.0561],[.0272,.0575],[.0272,.0605],[.0300,.0619],[.0300,.0665],[0,.0665]],.0004,64),m)}PUL.done();
// cartulina blanca de 1 cm de ancho, en horizontal, doblada y pegada con cinta al canto de la celda: pasa entre los dos brazos de la barrera y corta su haz, que es vertical
const FLY=.2270,FX0=-(A0+WL),FX1=-.1200,FW2=.0050;const FLG=new Body(ROT);FLG.add(rbox(FX0-FX1,.0005,2*FW2,.0002,.006,1),M.wht,MX((FX0+FX1)/2-.0002,FLY,0)).add(rbox(.0004,.0150,2*FW2,.00015,.006,1),M.wht,MX(FX0-.0003,FLY-.0073,0)).add(rbox(.0003,.0110,.0170,.0001,.006,1),mat('#b79a6a',.38,0,{grain:.00001,gs:.02,cloud:.3,id:'cinta'}),MX(FX0-.0006,FLY-.0090,0));FLG.done();
for(const b of[CEL,PUL])for(const q of b.casters)q.layers.enable(3); // la cartulina, vista de canto, en esa ventana sería una raya suelta

/* ================= lámina graduada, pegada por detrás al líquido ================= */
// En milímetros, desde el centro de la línea horizontal: la línea, tres parábolas (1,0, 1,5 y 2,0 veces la misma velocidad angular) y, en el eje, la escala del punto más bajo, con una raya por milímetro y su número cada centímetro.
const TXS=['1,0 ω₀','1,5 ω₀','2,0 ω₀','c (cm)','máx. 400 min⁻¹'];
const TXT=canvasTex(1024,640,(x,w,h)=>{});TXT.encoding=THREE.LinearEncoding;TXT.minFilter=THREE.LinearMipMapLinearFilter;
const txDraw=()=>{const x=TXT.image.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,640);x.fillStyle='#fff';x.textBaseline='middle';x.textAlign='left';TXS.forEach((t,i)=>{x.font=(i<3?'italic 600 92px ':'600 92px ')+FONT;x.fillText(t,14,64+128*i)});TXT.needsUpdate=true};txDraw();FONTS.push(txDraw);
const SHM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,uniforms:{tD:{value:DIG},tX:{value:TXT},uInk:{value:V3(.045,.05,.06)},uPel:{value:V3(.80,.81,.845)},uPa:{value:.46}},vertexShader:'varying vec2 vP;void main(){vP=position.xy*1000.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:GLSL_NUM+`uniform sampler2D tX;uniform vec3 uInk,uPel;uniform float uPa;varying vec2 vP;
float ln(float d,float hw,float px){return clamp((hw-d)/px+.5,0.,1.);}
float tx(vec2 q,float i){float ok=step(0.,q.x)*step(q.x,8.)*step(0.,q.y)*step(q.y,1.);return ok*texture2D(tX,vec2(clamp(q.x/8.,.002,.998),1.-(i+1.-clamp(q.y,.01,.99))/5.)).r;}
void main(){vec2 p=vP,fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),I=0.;float a=69.;
 I=max(I,ln(abs(p.y),.35,px));
 for(int i=0;i<3;i++){float k=1.+.5*float(i),C=22.5*k*k,y=C*(3.*p.x*p.x/(a*a)-1.),s=6.*C*p.x/(a*a);I=max(I,.80*ln(abs(p.y-y)/sqrt(1.+s*s),.22,px));}
 float in1=step(-100.4,p.y)*step(p.y,.4),x=abs(p.x);
 I=max(I,in1*ln(x,.10,px)*.8);
 I=max(I,in1*tick(p.y,1.,.07,px)*step(x,2.0)*clamp((1./px-1.6)/1.6,0.,1.));I=max(I,in1*tick(p.y,5.,.09,px)*step(x,3.4)*clamp((5./px-1.6)/1.6,0.,1.));I=max(I,in1*tick(p.y,10.,.15,px)*step(x,6.5));
 float n=floor(-p.y/10.+.5),H=6.4;if(n>.5&&n<9.5){vec2 q=vec2((p.x-13.4)/H,(p.y+10.*n)/H+.5);I=max(I,num(q,n)*clamp((H/px-4.)/3.,0.,1.));I=max(I,step(abs(q.x+.66),.19)*ln(abs(q.y-.5)*H,.38,px));}
 float S=7.2;I=max(I,tx(vec2((p.x-8.5)/S,(p.y-2.2)/S),3.));
 I=max(I,.85*tx(vec2((p.x+33.)/S,(p.y+13.2)/S),0.));I=max(I,.85*tx(vec2((p.x+38.)/S,(p.y+44.)/S),1.));I=max(I,.85*tx(vec2((p.x+38.)/S,(p.y+81.)/S),2.));
 I=max(I,.85*tx(vec2((p.x-14.)/S,(p.y+122.)/S),4.));
 I*=.96;gl_FragColor=vec4(mix(uPel,uInk,I),max(I,uPa));}`});
// la lámina es una película translúcida, blanca y mate, con la graduación impresa en negro
const SHT=new THREE.Mesh(new THREE.PlaneGeometry(2*A0,YT-YB).translate(0,(YT+YB)/2-YL,0),SHM);SHT.position.set(0,YL,-HD-.0004);SHT.renderOrder=3;SHT.layers.enable(3);ROT.add(SHT);

/* ================= el agua, teñida de azul, y el metacrilato ================= */
// Superficie en equilibrio: y = c + ω²x²/(2g), con el mismo volumen que en reposo. uPc: altura del punto más bajo; uPk: ω²/(2g); uRz: rizado por la vibración
const LQU={uPc:{value:YL},uPk:{value:0},uRz:{value:new THREE.Vector4()}};
const LQM=liquidMat({B:[A0,YB,HD,YT+.002],col:'#a9d8ea',per:.026,sc:[.42,.66,.80,3.2],steps:16,ed:.85,uniforms:LQU,head:'uniform float uPc,uPk;uniform vec4 uRz;',h:'float hs(vec2 q){return uPc+uPk*q.x*q.x+uRz.x*sin(q.x*uRz.y+uRz.z)+uRz.w*q.x+MS*(.0009*exp((abs(q.y)-.006)/.0013)+.0007*exp((abs(q.x)-.069)/.0013));}'});
const LIQ=liquidMesh(ROT,new THREE.BoxGeometry(2*A0,YT-YB,2*HD).translate(0,(YT+YB)/2,0),LQM);LIQ.layers.enable(7);
{const g=glassMat({a:.02,e:.75,p:3.2,k:.9}),gb=glassMat({a:.01,e:.45,side:THREE.BackSide,p:3.2,k:.7}),gs=glassMat({solid:true,col:'#cfdcd8'}),em=edgeMat(),W2=A0+WL,D2=HD+WF,y0=.1125,yt=YT+.007,H=yt-y0;
 const f=q=>{q.layers.enable(7);return q},add=(q,m,o)=>f(wetMesh(ROT,q,m,o)),out=rbox(2*W2,H,2*D2,.0009,.05).translate(0,y0+H/2,0);
 add(out,gb,0);add(out,g,3);
 // los cantos macizos: los dos laterales, el fondo y la tapa, con su orificio de llenado
 for(const s of[-1,1])add(rbox(WL-.0002,H-.001,2*D2-.0008,.0006,.05).translate(s*(A0+WL/2),y0+H/2,0),gs,2);
 add(rbox(2*A0,YB-y0-.0004,2*D2-.0008,.0006,.05).translate(0,(y0+YB)/2,0),gs,2);
 for(const s of[-1,1])add(rbox(A0-.006,yt-YT-.0004,2*D2-.0008,.0006,.05).translate(s*(A0+.006)/2,(YT+yt)/2,0),gs,2);
 f(edgeBox(ROT,2*W2,H,2*D2,[0,y0+H/2,0],em));f(edgeBox(ROT,2*A0,YT-YB,2*HD,[0,(YT+YB)/2,0],em,.0005,2))}
const CX=new THREE.Mesh(new THREE.BoxGeometry(2*A0+.018,YT-.112,.026).translate(0,(YT+.112)/2,0),cSk);CX.userData.pick=true;CX.userData.k='cel';CX.userData.noFit=true;ROT.add(CX);

/* ================= cojinete, mordazas, motor y correa ================= */
const XM=.300,YM=.092,ZM=-.0200; // eje de la polea del motor
const COJ=new Body(SC);COJ.add(lathe([[0,-.150],[.0050,-.150],[.0050,.022],[0,.022]],.0008,24,{cell:.03}),M.ste).add(lathe([[0,.0206],[.0165,.0206],[.0165,.0480],[.0140,.0510],[.0080,.0510],[.0080,.0545],[0,.0545]],.0012,48),M.pnt);tableClamp(COJ,0,ZF,TH,{});COJ.done();
const MOT=new Body(SC);{const z0=.004;tableClamp(MOT,XM,ZF,TH,{});MOT.add(lathe([[0,-.120],[.0050,-.120],[.0050,.074],[0,.074]],.0008,24,{cell:.03}),M.ste,MX(XM,0,0));
 MOT.push(MX(XM,YM,z0));MOT.add(rbox(.062,.086,.0060,.0012,.012),M.las,MX(0,-.004,.0060));MOT.add(rbox(.016,.020,.018,.0015,.010),M.ano,MX(0,-.036,-.0040));
 MOT.add(rbox(.050,.050,.016,.0016,.012),M.alu,MX(0,0,.0172));MOT.add(ring(.0026,.0056,-.0016,.0032,.0004,34),M.bra,AZ);for(const x of[-.0195,.0195])for(const y of[-.0195,.0195])tornC(MOT,MX(x,y,.0251,Math.PI/2),.0033,'cruz',M.nik,x*90+y*200);
 for(const x of[-.0195,.0195])for(const y of[-.0195,.0195])MOT.add(cyl(.0034,0,.0026,.0003,6),M.nik,MX(x,y,.0030,-Math.PI/2)).add(cyl(.0016,.0020,.0040,.0003,14),M.nik,MX(x,y,.0030,-Math.PI/2));
 MOT.add(lathe([[.0100,.0250],[.0205,.0250],[.0205,.0275],[.0185,.0295],[.0100,.0295]],.0008,48,{cl:true}),M.alu,AZ).add(lathe([[0,.0280],[.0176,.0280],[.0176,.0560],[0,.0560]],.0006,48,{cell:.004}),mat('#5b6167',.30,.70,{grain:.00001,gs:.02,cloud:.2,id:'carc'}),AZ).add(lathe([[0,.0545],[.0181,.0545],[.0181,.0888],[.0169,.0900],[0,.0900]],.0008,48),M.las,AZ);
 for(const [x,m] of[[-.0100,M.red],[.0100,M.blu]]){sockAt(MOT,MX(x,-.0010,.0900),M.ano);plugAt(MOT,MX(x,-.0010,.0905,.35),m)}
 {const t=canvasTex(360,160,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#e4e7ea';x.textAlign='center';x.font='600 62px '+FONT;x.fillText('máx. 3 A',w/2,62);x.fillText('12 V ⎓',w/2,136)});t.minFilter=THREE.LinearMipMapLinearFilter;const q=dispMesh(SC,.0180,.0080,new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}),MX(XM,YM+.0098,.004+.0902));q.renderOrder=2}
 MOT.pop()}MOT.done();
// Correa: un cordón blanco torcido, cerrado con un empalme de hilo oscuro, tenso entre las dos poleas (una de eje vertical y la otra de eje horizontal): cada tramo recto es tangente a las dos gargantas.
// BLT.k: metros que corre por radián de la celda; BLT.m: radianes de la polea del motor por radián de la celda
const BLT={},BEL=new Body(SC);{const zp=.004-.0245,cr=.0016,k=.0272+cr,q=.0078+cr,y1=.0590,A=a=>[k*Math.cos(a),y1,k*Math.sin(a)],C=b=>[XM+q*Math.cos(b),YM+q*Math.sin(b),zp];
 const tr=s=>{let a=s*Math.PI/2,b=s*Math.PI/2;for(let i=0;i<40;i++){const p=A(a),c=C(b),dx=c[0]-p[0],dy=c[1]-p[1],dz=c[2]-p[2];a=Math.atan2(dz,dx)+s*Math.PI/2;b=Math.atan2(dy,dx)+s*Math.PI/2}return [a,b]},[a1,b1]=tr(1),[a2,b2]=tr(-1),P=[],Z=(p,c,n)=>{for(let i=1;i<n;i++)P.push([p[0]+(c[0]-p[0])*i/n,p[1]+(c[1]-p[1])*i/n,p[2]+(c[2]-p[2])*i/n])},n1=30,n2=20;
 for(let i=0;i<=n1;i++)P.push(A(a1+(a2+2*Math.PI-a1)*i/n1));const e1=P.length-1;Z(A(a2),C(b2),44);const e2=P.length;for(let i=0;i<=n2;i++)P.push(C(b2+(b1-b2)*i/n2));const e3=P.length-1;Z(C(b1),A(a1),44);
 const c=new THREE.CatmullRomCurve3(P.map(p=>V3(...p)),true);c.arcLengthDivisions=1400;const L=c.getLength(),W=c.getLengths(1400),at=e=>W[Math.round(e/P.length*1400)];const g=new THREE.TubeGeometry(c,420,cr,12,true),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L);
 const f=v=>v.toFixed(5);BLT.mt=cordMat('cor','#efeadd',{L,emp:.0110,man:.66,man2:.70,guia:'#5f83b8',marcas:[[.055,.016,.55],[.142,.007,.7],[.236,.024,.45],[.318,.009,.7],[.405,.013,.55],[.617,.018,.6],[.664,.006,.7],[.782,.012,.6],[.905,.022,.5]],paso:.0062,r:cr,ro:.72,vhead:'uniform vec4 uVb;',vert:`{float s=vUU.x,h=max(sin(clamp((s-${f(at(e1))})/${f(at(e2)-at(e1))},0.,1.)*3.14159),0.),j=max(sin(clamp((s-${f(at(e3))})/${f(L-at(e3))},0.,1.)*3.14159),0.);transformed+=uVb.x*vec3(0.,h*sin(uVb.y)+j*sin(uVb.z),.7*(h*sin(uVb.w)+j*sin(uVb.y*.83+1.)));}`});
 BEL.add(g,BLT.mt);BLT.k=k;BLT.P=3*.0062;BLT.m=k/q*Math.sign(b1-b2);BLT.L=L}BEL.done();
// la polea pequeña y el eje del motor giran con la correa
const MPG=new THREE.Group();MPG.position.set(XM,YM,.004);SC.add(MPG);const MPU=new Body(MPG);{const w=mat('#eceae4',.42,0,{grain:.00001,gs:.02,cloud:.3,id:'pum',frag:'if(vON.z<-.6){vec2 q=vOP.xy*1000.;float r=length(q),d=abs(q.y),e=max(fwidth(d),1e-4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03),(1.-smoothstep(.55-e,.55+e,d))*smoothstep(3.6,3.9,r)*(1.-smoothstep(8.8,9.1,r)));}{float s=1.-smoothstep(.0070,.0092,length(vOP.xy))*1.;diffuseColor.rgb*=1.-.28*s*step(length(vON.xy),2.)*step(.5,length(vON.xy));}'});
 MPU.add(cyl(.0025,-.0322,.004,.0003,20),M.ste,AZ).add(lathe([[0,-.0305],[.0100,-.0305],[.0100,-.0275],[.0078,-.0259],[.0078,-.0231],[.0100,-.0215],[.0100,-.0185],[.0062,-.0185],[.0062,-.0130],[0,-.0130]],.0004,44),w,AZ);tornC(MPU,mul(MX(0,.0061,-.0158),MX(0,0,0)),.0017,'hex',M.bra)}MPU.done();

/* ================= barrera de luz con contador ================= */
const BR=.1900,BZ=-.055,BX=-Math.sqrt(BR*BR-BZ*BZ),BA=Math.atan2(BZ,-BX); // pie, a BR del eje de la celda; giro para que los brazos apunten a ese eje
const HXL=.078,HB=[.2110,.2810],HP=[BX+HXL*Math.cos(BA),BZ-HXL*Math.sin(BA)]; // el haz: vertical, a HXL del pie, entre las caras interiores de los dos brazos
// ¿Está la cartulina en medio del haz cuando la celda ha girado phi? Se pasa el haz al sistema de la celda y se mira si cae dentro de la cartulina
const corta=phi=>{const c=Math.cos(phi),n=Math.sin(phi),x=HP[0]*c-HP[1]*n,z=HP[0]*n+HP[1]*c;return x>FX1&&x<FX0&&Math.abs(z)<FW2};
const CNT=new Disp(440,150,(x,w,h,s)=>{x.fillStyle='#17090a';x.fillRect(0,0,w,h);const k=2.2,W=seg7W(s)*k;seg7Text(x,(w-W)/2,(h-52*k)/2,s,k,'#ff3b30','rgba(255,70,60,.07)')});
const BAR=new Body(SC),G4=new THREE.Group();SC.add(G4);{barrelBase(BAR,BX,BZ,2.4);rodV(BAR,BX,BZ,.046,.1665);
 const m=MX(BX,0,BZ,0,BA),fz=.0126;BAR.push(m);
 // caja en forma de U, tumbada: los dos brazos miran a la celda. Con la boca abierta hacia la derecha, cada brazo tiene 45 mm y el hueco, 70 × 65 mm
 BAR.add(sheet([[-16,166],[92,166],[92,211],[27,211],[27,281],[92,281],[92,326],[-16,326]],.0250,.0012),M.las,MX(0,0,-.0125));
 // tornillos, ventana del visor (en vertical), botón de puesta a cero, conmutador deslizante y agujeros del haz
 const X=(x,y)=>MX(x,y,fz);for(const [x,y] of[[.0785,.3055],[.0034,.2995],[.0034,.1855],[.0775,.1885]])tornC(BAR,mul(X(x,y),MX(0,0,-.0002),AZ),.0030,'cruz',M.nik,x*300+y*77);
 BAR.add(rbox(.0125,.0360,.0010,.0004,.010),M.blk2,MX(.0596,.3035,fz-.0002));
 BAR.add(cyl(.0052,-.0006,.0052,.0010,28),M.gry,mul(X(.0178,.2860),AZ));
 BAR.add(rbox(.0050,.0130,.0008,.0002,.010),M.blk2,MX(.0215,.2125,fz-.0001)).add(rbox(.0036,.0042,.0030,.0005,.01),M.gry,MX(.0215,.2164,fz+.0010));
 BAR.add(ring(.0024,.0040,-.0004,.0008,.0003,24),M.ano,mul(X(.0034,.2425),AZ)).add(cyl(.0025,-.0004,.0002,.0001,20),M.blk2,mul(X(.0034,.2425),AZ));
 for(const [y,q] of[[HB[0],1],[HB[1],-1]])BAR.add(ring(.0014,.0026,-.0003,.0004,.0002,22),M.ano,MX(HXL,y,0,q>0?0:Math.PI)).add(cyl(.0015,-.0002,.0001,.00005,18),mat('#5a0f12',.2,0,{id:'ventana'}),MX(HXL,y,0,q>0?0:Math.PI));
 for(const [y,c] of[[.3120,M.red],[.2920,M.blu]]){const k=mul(MX(-.0160,y,0),MX(0,0,0,0,-Math.PI/2));sockAt(BAR,k,M.ano);plugAt(BAR,k,c)}
 BAR.pop();G4.applyMatrix4(m);
 const DM=dispMesh(G4,.0320,.0109,dispMat(CNT.t),MX(.0596,.3035,fz+.00055,0,0,-Math.PI/2));DM.renderOrder=2;
 // rótulos serigrafiados: leídos con la U de pie, así que en este montaje quedan de lado, como el visor
 const LF=canvasTex(1080,1600,()=>{}),ld=()=>{const c=LF.image,x=c.getContext('2d'),K=10000,X=v=>(v+.016)*K,Y=v=>(.326-v)*K;x.clearRect(0,0,c.width,c.height);x.fillStyle=x.strokeStyle='#e6e9ec';x.lineWidth=5;x.lineCap='butt';x.textAlign='center';x.textBaseline='middle';
  const T=(t,a,b,f)=>{x.save();x.translate(X(a),Y(b));x.rotate(Math.PI/2);x.font='600 '+f+'px '+FONT;x.fillText(t,0,0);x.restore()},ln=(...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(X(a),Y(b)):x.moveTo(X(a),Y(b)));x.stroke()},
   pul=(a,b,n)=>{const h=.0030,d=.0021,p=[[a,b]];for(let i=0;i<n;i++){const y=b-2*d*i;p.push([a,y-d*.5],[a+h,y-d*.5],[a+h,y-d*1.5],[a,y-d*1.5])}p.push([a,b-2*d*n]);ln(...p)};
  T('Cero',.0060,.2790,44);T('Contar',.0075,.2275,44);T('t / s',.0025,.2010,44);pul(.0065,.2195,1);pul(.0065,.2075,2);pul(.0115,.1985,3);
  ln([.0115,.2262],[.0155,.2262],[.0155,.2185],[.0185,.2185]);ln([.0112,.2172],[.0185,.2145]);ln([.0112,.2040],[.0150,.2040],[.0150,.2110],[.0185,.2110]);ln([.0165,.1955],[.0185,.1955],[.0185,.2070]);LF.needsUpdate=true};ld();FONTS.push(ld);LF.minFilter=THREE.LinearMipMapLinearFilter;
 const lq=dispMesh(G4,.108,.160,new THREE.MeshBasicMaterial({map:LF,transparent:true,depthWrite:false,toneMapped:false}),MX(.038,.246,.01262));lq.renderOrder=2}
BAR.done();

/* ================= fuente de alimentación ================= */
const PSX=.262,PSZ=-.285,PSR=-.20,PSW=.236,PSH=.168,PSD=.200,PST=-.10; // centro del frente en la mesa, giro, tamaño e inclinación
const PSM=mul(MX(PSX,.030,PSZ,0,PSR),MX(0,0,0,PST));
const PSU=new Body(SC),KNB=[];{PSU.push(PSM);espaldaPH(PSU,PSW,PSH,PSD,.0600,.0500,['Fuente regulada','230 V ~  50/60 Hz','Fusible  T 1,6 A','150 VA'],'f');
 PSU.add(rbox(PSW,PSH,.0200,.0060,.016,3),M.las,MX(0,PSH/2,-.0100)).add(rbox(PSW-.004,PSH-.004,PSD-.02,.0050,.018),M.las,MX(0,PSH/2,-PSD/2-.010));
 PSU.add(rbox(PSW-.018,PSH-.022,.0030,.0010,.012),mat('#ebe9e1',.46,0,{grain:.00001,gs:.02,cloud:.2}),MX(0,PSH/2,.0002));
 for(let i=0;i<9;i++)PSU.add(rbox(PSW-.050,.0016,.0060,.0006,.05),M.pla,MX(0,PSH-.0024,-.045-i*.014));
 PSU.add(rbox(.010,.052,.110,.0030,.012),M.gry,MX(PSW/2+.0025,PSH*.56,-.095));for(let i=0;i<6;i++)PSU.add(rbox(.0022,.0030,.100,.0008,.05),M.gry,MX(PSW/2+.0080,PSH*.56-.0195+i*.0078,-.095));
 const S=(x,y,m)=>sockAt(PSU,MX(x,y,.0017),m);for(const x of[-.084,-.057])for(const y of[.0450,.0250])S(x,y,M.ano);S(.039,.0450,M.red);S(.039,.0235,M.blu);
 PSU.add(ring(.0042,.0064,0,.0030,.0006,30),M.nik,mul(MX(-.0676,.090,.0017),AZ)).add(lathe([[0,0],[.0044,0],[.0044,.0068],[.0036,.0078],[0,.0078]],.0006,28),M.ano,mul(MX(-.0676,.090,.0017),AZ)).add(cyl(.0032,0,.0022,.0010,18),mat('#c8362c',.25,0,{id:'led',frag:'totalEmissiveRadiance+=vec3(.9,.10,.04);'}),mul(MX(-.0676,.1145,.0017),AZ)).add(cyl(.0022,0,.0018,.0008,16),mat('#6a1a18',.25,0,{id:'ledA'}),mul(MX(.077,.1185,.0017),AZ));
 PSU.pop();
 // pata que la inclina
 PSU.add(rbox(.180,.0300,.014,.003,.02),M.las,mul(PSM,MX(0,-.0118,-.030,-PST))).add(rbox(.180,.0164,.016,.003,.02),M.gom,mul(PSM,MX(0,-.0036,-.180,-PST)));
 const PT=canvasTex(1180,840,(x,w,h)=>{const k=5000,X=v=>w/2+v*k,Y=v=>h-(v-.012)*k*1.0;x.clearRect(0,0,w,h);x.fillStyle='#23272c';x.strokeStyle='#23272c';x.textAlign='center';x.font='700 25px '+FONT;x.textAlign='left';x.fillText('FUENTE REGULADA 0…12 V',X(-.103),Y(.146));x.font='600 21px '+FONT;x.fillText('corriente continua',X(-.103),Y(.140));x.textAlign='center';
  const dial=(cx,cy,n,st,f,lb)=>{for(let i=0;i<=n;i++){const a=(-140+280*i/n)*DEG,M1=i%st===0,r0=.0112*k,r1=(M1?.0142:.0130)*k;x.lineWidth=M1?3:2;x.beginPath();x.moveTo(X(cx)+r0*Math.sin(a),Y(cy)-r0*Math.cos(a));x.lineTo(X(cx)+r1*Math.sin(a),Y(cy)-r1*Math.cos(a));x.stroke();if(M1){x.font='600 20px '+FONT;x.fillText(f(i),X(cx)+.0178*k*Math.sin(a),Y(cy)-.0178*k*Math.cos(a)+7)}}x.font='700 26px '+FONT;x.fillText(lb,X(cx),Y(cy-.0225))};
  dial(.013,.090,24,4,i=>String(i/2),'V');dial(.077,.090,20,2,i=>i%10?(i/10).toFixed(1).replace('.',','):String(i/10),'A');x.font='600 21px '+FONT;x.fillText('6 V ~',X(-.084),Y(.0600));x.fillText('12 V ~',X(-.057),Y(.0600));x.fillText('máx. 5 A',X(-.0705),Y(.0535));x.fillText('0…12 V ⎓',X(.039),Y(.0610));x.fillText('0…2 A',X(.039),Y(.0555));x.font='700 26px '+FONT;x.fillText('+',X(.0515),Y(.0450)+9);x.fillText('−',X(.0515),Y(.0235)+9);x.font='600 19px '+FONT;x.fillText('Red',X(-.0676),Y(.1210));x.lineWidth=4;x.beginPath();x.moveTo(X(-.0775),Y(.0250));x.lineTo(X(-.0635),Y(.0250));x.stroke();
  x.lineWidth=3;x.beginPath();x.moveTo(X(-.0776),Y(.1010));x.lineTo(X(-.0700),Y(.1010));x.lineTo(X(-.0655),Y(.1045));x.moveTo(X(-.0650),Y(.1010));x.lineTo(X(-.0576),Y(.1010));x.stroke()});PT.minFilter=THREE.LinearMipMapLinearFilter;
 const f=dispMesh(SC,.236,.168,new THREE.MeshBasicMaterial({map:PT,transparent:true,depthWrite:false,toneMapped:false}),mul(PSM,MX(0,.096,.0019)));f.renderOrder=2;
 // mandos: tensión (se mueve) y límite de corriente (al máximo)
 const gK=lathe([[0,.0002],[.0095,.0002],[.0095,.0100],[.0080,.0118],[0,.0118]],.0006,60,{mod:KN(20,.05),r0:.0090});for(const [x,k] of[[.013,'kv'],[.077,'ka']]){const g=new THREE.Group();g.applyMatrix4(mul(PSM,MX(x,.090,.0018)));SC.add(g);const r=new THREE.Group();g.add(r);const B=new Body(r);B.add(gK,M.gry,AZ).add(cyl(.0064,.0112,.0126,.0004,30),M.alu,AZ).add(rbox(.0016,.0086,.0016,.0004,.01),M.pla,MX(0,.0048,.0122));B.done();tag(B,k);KNB.push({g,r,B})}}
PSU.done();

/* ================= cables y cronómetro ================= */
const CAB=new Body(SC);{cableRed(CAB,mul(PSM,MX(.0600,.0500,-PSD,0,Math.PI)),[[.374,-.560],[.366,-.640],[.360,-.7200]]);const w=(m,p)=>{const v=V3(...p).applyMatrix4(m);return [v.x,v.y,v.z]},o=(x,y,z)=>w(PSM,[x,y,z]),pm=mul(MX(XM,YM,.004),MX(0,.0010,.0905,.35));
 plugAt(CAB,mul(PSM,MX(.039,.0450,.0017)),M.red);plugAt(CAB,mul(PSM,MX(.039,.0235,.0017)),M.blu);
 // del motor a la fuente, por la derecha del motor y por encima del canto de la mesa
 const e=(x,l)=>w(MX(XM,YM,.004),V3(x,-.0010,.0905).add(V3(0,-Math.sin(.35)*l,Math.cos(.35)*l)).toArray());
 cableAt(CAB,[e(.0100,.034),e(.0100,.052),[XM+.030,.054,.144],[XM+.047,.040,.106],[XM+.049,.022,.030],[XM+.044,.0040,-.040],[XM+.036,.0024,-.110],[.285,.0024,-.172],o(.040,.012,.080),o(.039,.0225,.056),o(.039,.0235,.036)],M.blu);
 cableAt(CAB,[e(-.0100,.034),e(-.0100,.056),[XM+.012,.066,.160],[XM+.055,.050,.124],[XM+.062,.026,.030],[XM+.058,.0040,-.045],[XM+.050,.0024,-.118],[.310,.0024,-.186],o(.052,.022,.092),o(.041,.043,.062),o(.039,.0450,.036)],M.red);
 // la barrera se alimenta aparte, con 5 V: un cable doble que se abre en dos cerca de las clavijas y baja por detrás de la mesa hasta su adaptador
 const mb=MX(BX,0,BZ,0,BA),b=(x,y,z)=>w(mb,[x,y,z]),J=[-.300,.0026,-.300],cae=([x,,z],q)=>{const R=.034,u=-.90,v=-.44,X=J[0]+q;return [[x,.110,z],...[0,22,45,67,90].map(t=>[x+u*R*(1-Math.cos(t*DEG)),.0024+R*(1-Math.sin(t*DEG)),z+v*R*(1-Math.cos(t*DEG))]),[x-.066,.0024,z-.040],[x*.35+X*.65-.066,.0024,z*.55+J[2]*.45],[X-.010,.0024,J[2]+.055]]}; // cae a plomo, se tumba en un cuarto de vuelta hacia un lado y sigue por la mesa en una curva abierta
 cableAt(CAB,[b(-.0505,.3120,0),b(-.062,.3110,.001),b(-.078,.288,.004),b(-.0850,.200,.010),...cae(b(-.0860,0,.014),.0016),[J[0]+.0016,J[1],J[2]]],M.cab,.0013);
 cableAt(CAB,[b(-.0505,.2920,0),b(-.060,.2910,.001),b(-.071,.270,.003),b(-.0780,.190,.008),...cae(b(-.0790,0,.012),.0044),[J[0]+.0044,J[1],J[2]]],M.cab,.0013);
 const CBT=new Body(SC);cableAt(CBT,[[J[0]+.003,J[1],J[2]+.004],[J[0]+.003,J[1],J[2]-.030],[-.290,.0026,-.420],[-.300,.0026,-.560],[-.296,.0030,-.690],[-.296,.0010,-.7300],[-.296,-.030,-.7365],[-.296,-.200,-.7380],[-.296,-.640,-.7380]],M.cab,.0024);CBT.done();for(const q of CBT.casters)q.userData.noFit=true;
 CAB.add(cyl(.0034,-.007,.007,.0010,16),M.pla,MX(J[0]+.003,.0036,J[2],Math.PI/2))}
CAB.done();
const CHM=MX(-.060,0,-.105,0,.22),STW=stopwatch(CHM);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(ROT,MPG,...KNB.map(k=>k.r));

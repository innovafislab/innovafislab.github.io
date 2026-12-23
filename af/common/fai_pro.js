/* ================= placa de conexiones (protoboard) de 840 contactos ================= */
// La del laboratorio, medida en la foto: 167,6 × 62,3 × 9 mm; bloque central de 63 columnas a cada lado del canal y dos carriles de diez grupos de cinco pares. Usa fai_pal.js y fai_con.js
// Marco propio: tumbada; x, a lo largo; z, hacia delante; y = 0 en la mesa. Los agujeros se dibujan en la propia superficie, con su hondura: se ven nítidos a cualquier distancia
const PB={W:167.6,D:62.3,H:9,zc:19.1,ch:1.75,p:2.54};
const PBx=c=>(c-32)*PB.p,PBz=f=>'abcde'.includes(f)?-(3.81+PB.p*(4-'abcde'.indexOf(f))):3.81+PB.p*'fghij'.indexOf(f); // columna 1…63 y fila a…j, en milímetros; la a es la de atrás
const PBM=mat('#eceae4',.44,0,{id:'prob',grain:.000008,gs:.02,cloud:.18,scr:.14,dust:.03,vhead:'varying vec3 vOV;',vert:'\n#if __VERSION__ >= 300\nvOV=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;\n#else\nvOV=vec3(0.,1.,0.);\n#endif\n',head:'varying vec3 vOV;',frag:`
{float g=(1.-smoothstep(.12,.62,IR.a))*.45;diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.68,.60),g);}
if(vON.y>.95&&vOP.y>.0088){vec2 p=vOP.xz*1000.,h=vec2(99.);float az=abs(p.y),sz=sign(p.y);
 if(az<16.){float r=floor((az-3.81)/2.54+.5),k=floor(p.x/2.54+.5);if(r>-.5&&r<4.5&&abs(k)<31.5)h=vec2(p.x-k*2.54,(az-3.81-r*2.54)*sz);}
 else if(az>22.4&&az<28.6){float sx=sign(p.x),v=abs(p.x)-3.81,g=floor((v+2.54)/15.24),w=v-g*15.24,k=floor(w/2.54+.5),q=az<25.45?24.18:26.72;if(k>-.5&&k<4.5&&g>-.5&&g<4.5)h=vec2((w-k*2.54)*sx,(az-q)*sz);}
 vec2 px2=fwidth(p);float px=max(px2.x,px2.y),a=.62,d=max(abs(h.x),abs(h.y)),far=clamp((px-1.1)/1.2,0.,1.);
 float dentro=1.-smoothstep(a-.5*px,a+.5*px,d),bis=(1.-smoothstep(a+.24-.5*px,a+.24+.5*px,d))*(1.-dentro);
 vec3 D=-normalize(vOV);D.y=min(D.y,-.05);vec2 q=clamp(h,-a,a),tv=vec2(((D.x>0.?a:-a)-q.x)/(abs(D.x)<1e-4?1e-4*sign(D.x+1e-9):D.x),((D.z>0.?a:-a)-q.y)/(abs(D.z)<1e-4?1e-4*sign(D.z+1e-9):D.z));float t=min(tv.x,tv.y),hon=t*-D.y;
 vec3 cw=diffuseColor.rgb*mix(.74,.06,smoothstep(0.,2.2,hon))*(tv.x<tv.y?(D.x>0.?.80:.62):(D.z>0.?.88:.55));if(hon>3.6)cw=vec3(.045,.043,.040);
 cw=mix(cw,diffuseColor.rgb*.16,clamp(px/1.0-.35,0.,1.));
 diffuseColor.rgb*=1.-bis*.16*step(0.,-h.y*D.z-h.x*D.x)*(1.-far)+bis*.05;diffuseColor.rgb=mix(diffuseColor.rgb,cw,dentro*(1.-far));roughnessFactor=mix(roughnessFactor,.95,dentro);IR.a*=1.-.6*dentro;
 if(far>0.){float en=step(d,1.27);diffuseColor.rgb*=1.-far*en*.19;}
}`});
function protoboard(k){const O=apa(k),B=O.B=new CuerpoF(O.g),{W,D,H,zc,ch}=PB,R0=MX(0,0,0,-Math.PI/2),bl=(z0,z1,y0=0)=>B.add(prisma(cRec(-W/2,-z1,W/2,-z0,.7,3),y0+.02,H,.45,{n:2,cor:6}).geo(),PBM,R0);
 bl(-D/2,-zc-.09);bl(-zc+.09,-ch);bl(ch,zc-.09);bl(zc+.09,D/2);B.add(rbox(mm(W-1.6),.0058,mm(2*ch+1.2),.0004,.012),PBM,MX(0,.0032,0));
 // tetones para unir varias placas, delante y a la derecha; y la espuma de debajo
 for(const x of[-62.2,-20.7,20.8,62.3])B.add(lathe([[0,.0012],[.0017,.0012],[.0019,.0015],[.0019,.0066],[.0017,.0070],[0,.0070]],.0002,24),PBM,MX(mm(x),0,mm(D/2+1.8))).add(rbox(.0021,.0052,.0030,.0003,.01),PBM,MX(mm(x),.0040,mm(D/2+.4)));
 for(const z of[-7,9.6])B.add(lathe([[0,.0012],[.0017,.0012],[.0019,.0015],[.0019,.0066],[.0017,.0070],[0,.0070]],.0002,24),PBM,MX(mm(W/2+1.8),0,mm(z))).add(rbox(.0030,.0052,.0021,.0003,.01),PBM,MX(mm(W/2+.4),.0040,mm(z)));
 B.add(rbox(mm(W-3),.0012,mm(D-3),.0003,.04),FM.gom,MX(0,.0006,0));
 // números y letras en relieve: una sombra y un brillo, casi del color de la placa; y la quemadura del canal
 serig(B,mm(W),mm(D),COARSE?8:13,(c,w,h)=>{const rel=(t,x,y,s,r=0,p=500)=>{c.save();c.translate(w/2+x,h/2+y);c.rotate(r);for(const [dx,dy,col] of[[.14,.17,'rgba(150,144,132,.60)'],[-.12,-.14,'rgba(255,255,253,.65)'],[0,0,'rgba(231,228,221,.95)']]){c.fillStyle=col;const q=dx*Math.cos(r)+dy*Math.sin(r),u=-dx*Math.sin(r)+dy*Math.cos(r);tF(c,t,q,u+s*.36,s,'center',p)}c.restore()};
  for(let i=1;i<=12;i++)rel(String(5*i),PBx(5*i),-16.55,2.5);for(let i=0;i<=12;i++){const n=i?5*i:1;rel(String(n),-PBx(n),16.55,2.5,Math.PI)}
  'FGHIJ'.split('').forEach((t,i)=>rel(t,PBx(63)+3.1,-(13.97-2.54*i),1.7,Math.PI/2));'ABCDE'.split('').forEach((t,i)=>rel(t,PBx(63)+3.1,3.81+2.54*i,1.7,Math.PI/2));for(const s of[-1,1])rel('W',0,s*25.4,4.4,0,400)},'prb',MX(0,mm(H+.03),0,-Math.PI/2));
 letreros(B,[{w:9,h:3.3,m:MX(mm(13.6),.00615,0,-Math.PI/2),f:(c,a,h)=>{const g=c.createRadialGradient(3.2,1.6,.2,4,1.6,4.2);g.addColorStop(0,'rgba(74,34,14,.95)');g.addColorStop(.45,'rgba(122,62,24,.80)');g.addColorStop(.75,'rgba(176,112,48,.40)');g.addColorStop(1,'rgba(200,150,90,0)');c.fillStyle=g;c.fillRect(0,0,a,h)}}],12,'qem');
 B.done();
 // agujero (columna, fila) a una altura y, en la escena del aparato
 O.h=(c,f,y=H)=>V3(mm(PBx(c)),mm(y),mm(PBz(f)));O.cen=()=>hacia(O.W,0,.01,0);
 O.vista=()=>{const t=2*Math.tan(CAM.fov*DEG/2),n=rumbo(O.W,0,0,1);return [hacia(O.W,.012,.012,0),Math.max(.085/t,.150/(t*CAM.aspect))*1.05,Math.atan2(n.x,n.z),.62]};return O}

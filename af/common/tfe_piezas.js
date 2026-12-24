/* ================= piezas comunes de las prácticas de Termodinámica ================= */
const juntaG=L=>{const P=[],N=[],U=[],I=[];let o=0;for(const g of L){P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);U.push(...g.attributes.uv.array);for(const i of g.index.array)I.push(i+o);o+=g.attributes.position.count}return geo(P,N,I,U)}; // varias formas en una
// boquilla con cuatro resaltes para manguera de 6 mm; el eje y es el suyo
const boquilla=(B,m,L=.0240,r=.0032,mt=M.nik)=>{const p=[[0,0]],n=4;for(let i=0;i<n;i++){const a=L*i/n,b=L*(i+1)/n;p.push([r+.0010,a+.0006],[r,b-.0002])}p.push([r-.0006,L],[.0014,L],[.0014,L-.0060],[0,L-.0060]);return B.add(lathe(p,.0002,22,{cell:.02}),mt,m)};
// cinta plana por unos puntos: P, puntos (V3); N, hacia dónde mira la cara de fuera en cada uno; w, ancho; t, grueso
function fleje(P,N,w,t){const n=P.length,Q=[],M=[],I=[],U=[];let L=0;for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],T=b.clone().sub(a).normalize(),u=N[i].clone().normalize(),W=T.clone().cross(u).normalize();if(i)L+=P[i].distanceTo(P[i-1]);
  const c=(s,h)=>P[i].clone().addScaledVector(W,s*w/2).addScaledVector(u,h*t);for(const [a1,b1,nn] of[[c(-1,1),c(1,1),u],[c(1,1),c(1,0),W],[c(1,0),c(-1,0),u.clone().negate()],[c(-1,0),c(-1,1),W.clone().negate()]])for(const [p,s] of[[a1,0],[b1,1]]){Q.push(p.x,p.y,p.z);M.push(nn.x,nn.y,nn.z);U.push(L,s)}}
 for(let i=0;i<n-1;i++)for(let k=0;k<4;k++){const a=i*8+2*k,b=a+1,c=a+8,d=b+8;I.push(a,b,c,b,d,c)}return geo(Q,M,I,U)}
// cordón torcido por unos puntos, con la longitud en uv.x para el dibujo de los cabos
const cordon=(p,r,n=60,k=9)=>{const c=new Path3(p),g=new THREE.TubeGeometry(c,n,r,k,false),L=c.getLength(),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*L);return g};
// contorno dibujado en el plano z-y (mm) y extruido a lo largo de x, de x0 a x1
const perfX=(pts,x0,x1,b=.0006,h=[])=>sheet(pts,x1-x0,b,h).applyMatrix4(MX(x1,0,0,0,-Math.PI/2));
// anilla de alambre: radio R, grueso r; en el plano x-y
const anilla=(R,r,n=36)=>new THREE.TorusGeometry(R,r,10,n);
// gancho en S o en J hacia abajo: a, de dónde sale; b, la altura del centro de la curva; r, su radio; w, el alambre. En el plano x-y
const ganchoJ=(a,b,r,w)=>{const p=[[0,a,0],[0,b+r*1.6,0],[r*.10,b+r*1.15,0]];for(let i=0;i<=10;i++){const t=Math.PI*.36-i/10*Math.PI*1.30;p.push([r*Math.cos(t),b+r*Math.sin(t),0])}return tube(p,w,50,10)};

// rótulo sobre una pared cilíndrica de eje y y radio R, centrado en +z; w: largo del arco; h: alto
const rotuloC=(B,R,w,h,k,f,id,m)=>{const W=Math.round(w*1000*k),H=Math.round(h*1000*k),t=canvasTex(W,H,(x,a,b)=>{x.clearRect(0,0,a,b);x.setTransform(k,0,0,k,0,0);f(x,w*1000,h*1000);x.setTransform(1,0,0,1,0,0)});t.minFilter=THREE.LinearMipMapLinearFilter;const g=new THREE.CylinderGeometry(R,R,h,18,1,true,-w/R/2,w/R);return B.add(g,mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'rc'+id,order:3}),m)};
/* ----- dinamómetro metálico de tubo: ojo de plástico gris, tubo lacado y, dentro, el tubo blanco con la escala, que sale lo que se estira el muelle. Se lee en el borde del tubo lacado. Origen: el punto del que cuelga. o: n, fondo de escala (N); gh: giro del gancho ----- */
const DV={e:.1700,k:.0700,h:.0215};// e: del origen al borde donde se lee; k: recorrido con el fondo de escala; h: del extremo de la escala a donde apoya la anilla
function dinV(par,o){const g=new THREE.Group(),sl=new THREE.Group();par.add(g);g.add(sl);const B=new Body(g),S=new Body(sl),E=-DV.e,R=.0092;
 const og=mat('#878c90',.52,0,{grain:.000030,gs:.020,cloud:.25,scr:.25,wear:.3,wcol:'#c9cccd',id:'dvo'}),ve=mat(o.c||'#14663a',.20,.35,{cloud:.25,scr:.55,wear:.35,wcol:'#8fae9c',id:'dvv'});
 {const p=[],c=new THREE.Path();for(let i=0;i<=30;i++){const a=-.62+i/30*(Math.PI+1.24);p.push([15*Math.cos(a),-10.5+15*Math.sin(a)])}p.push([-9.6,-32],[-9.6,-37.5],[9.6,-37.5],[9.6,-32]);c.absellipse(0,mm(-10.5),.0102,.0105,0,2*Math.PI,true);
  B.add(sheet(p,.0074,.0016,[c]).translate(0,0,-.0037),og).add(lathe([[0,-.0440],[.0078,-.0440],[.0078,-.0372],[.0092,-.0362],[.0092,-.0318],[.0070,-.0290],[0,-.0290]],.0010,36),og)}
 B.add(lathe([[.0082,E],[.0098,E],[.0098,E+.0138],[.0093,E+.0146],[.0093,E+.0154],[.0096,E+.0160],[R,E+.0166],[R,-.0428],[.0080,-.0420]],.0004,56,{cell:.012}),ve);
 // tornillo que ajusta el cero, y un punto de roce
 B.add(cyl(.0034,.0086,.0104,.0004,20),M.nik,MX(0,-.0520,0,Math.PI/2,0,0)).add(rbox(.0052,.0009,.0004,.0001,.01),M.blk2,MX(0,-.0520,.0104,0,0,.7));
 // tubo de la escala
 const u=DV.k*1000/(o.n/10)/10,W=mat('#f1efe6',.42,0,{cloud:.15,scr:.15,id:'dve'+o.n,uniforms:uD,head:GLSL_NUM,frag:`{float s=atan(vOP.x,vOP.z)*7.6,y=(vOP.y-(${E.toFixed(5)}))*1000.;float px=max(max(fwidth(y),fwidth(s)*.5),1e-4),v=y/.7;float on=step(-.3,v)*step(v,100.3)*step(abs(vON.y),.6),t=0.;
  t=max(t,tick(y,.7,.075,px)*step(0.,s)*step(s,2.2)*clamp((.7/px-1.6)/1.4,0.,1.));t=max(t,tick(y,3.5,.085,px)*step(0.,s)*step(s,3.0)*clamp((3.5/px-1.4)/1.4,0.,1.));t=max(t,tick(y,7.,.11,px)*step(-1.2,s)*step(s,4.2));t*=on;
  float k=floor(v/10.+.02),q=0.;for(int i=0;i<2;i++){float j=k+float(i);q=max(q,step(-.5,j)*step(j,10.5)*num(vec2((s+4.2)/2.7,(y-7.*j)/2.7+.5),j*${(o.n/10).toFixed(1)}));}q*=clamp((2.7/px-3.)/3.,0.,1.);
  float b=step(4.6,s)*step(s,10.2)*step(.5,mod(floor(v/10.)+1.,2.))*on;float I=max(max(t,q),b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.013,.014),I);}`});
 S.add(lathe([[0,E-.0052],[.0066,E-.0052],[.0076,E-.0042],[.0076,E+.0790],[0,E+.0790]],.0006,48,{cell:.010}),W);
 S.add(ganchoJ(E-.0040,E-DV.h+.0046,.0046,.0011),MP.cro,MX(0,0,0,0,o.gh||0));S.done();B.done();
 return {g,sl,B,S,n:o.n,y:F=>DV.k*F/o.n,set(F){sl.position.y=-DV.k*F/o.n}}}

/* ----- termómetro digital de mano, de precisión, con sonda de inmersión Pt100: caja gris oscura, de pie sobre su soporte plegable. m: el centro del borde de abajo, en la mesa; la cara mira hacia +z y arriba ----- */
const TMD=new Disp(560,250,(x,w,h,q)=>{const [s,av='',f='01']=q.split('|'),luz=f[0]==='1',on=f[1]!=='0',g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,luz?'#d9f3cf':'#c6cfc0');g.addColorStop(1,luz?'#bfe6b0':'#b3bead');x.fillStyle=g;x.fillRect(0,0,w,h);if(!on)return;const k=2.55,W=seg7W(s)*k;seg7Text(x,430-W,46,s,k,lcdInk,lcdOff);x.fillStyle=lcdInk;x.textAlign='left';x.textBaseline='alphabetic';x.font='600 56px '+FONT;x.fillText('°C',446,92);x.font='600 26px '+FONT;x.fillText('Pt100',446,176);x.fillText('0,01',446,146);x.strokeStyle=lcdInk;x.lineWidth=3;x.strokeRect(24,204,40,20);x.fillRect(64,209,5,10);for(let i=0;i<3;i++)x.fillRect(29+11*i,209,8,10);x.font='700 27px '+FONT;x.fillText(av||'TERMÓMETRO',90,224)});
const TMI=.98; // inclinación de la cara
function termoMano(m){const O={B:new Body(SC)},B=O.B,ab=mat('#33383d',.55,0,{grain:.00006,gs:.018,cloud:.22,scr:.30,wear:.4,wcol:'#7a8086',id:'tmo'}),gr=mat('#8d9499',.50,0,{grain:.00003,gs:.02,cloud:.2,scr:.2,id:'tmg'}),tec=mat('#3b4147',.62,0,{grain:.00004,gs:.012,cloud:.2,scr:.1,id:'tmt'});
 const W=.071,H=.142,D=.027,T=mul(m,MX(0,.0107,0,TMI-Math.PI/2)); // eje y, a lo largo de la caja; z, hacia fuera de la cara; apoya en su arista de atrás
 O.T=T;const P=(x,y,z=0)=>mul(T,MX(x,y,z));
 B.add(rbox(W,H,D,.0065,.012,3),ab,P(0,H/2+.0020,-D/2+.0004)).add(rbox(W-.010,H-.014,.0020,.0008,.012),gr,P(0,H/2+.002,.0004)).add(rbox(.0560,.0310,.0016,.0006,.008),M.blk2,P(0,.1080,.0010));
 // seis teclas de goma, en su hueco; te: cada una con su grupo, lo que le queda hundida y lo hundida que está
 O.te=[];for(let i=0;i<6;i++){const m=P(-.0190+.0190*(i%3),i<3?.0760:.0610,.0016),o=new THREE.Group();B.add(rbox(.0162,.0097,.0006,.0002,.006,1),M.blk2,mul(m,MX(0,0,-.0004)));o.applyMatrix4(m);B.g.add(o);const b=new Body(o,{mov:true});b.add(rbox(.0150,.0085,.0024,.0011,.006,3),tec,MX(0,0,.0001)).done();O.te.push({B:b,t:0,z:0})}
 rotulo(B,.058,.122,10,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-12);x.fillStyle='#1c2125';x.textAlign='center';x.font='700 3.4px '+FONT;x.fillText('TERMÓMETRO DE PRECISIÓN',X(0),Y(126.2));x.font='600 2.5px '+FONT;['ENC / AP','MÍN MÁX','RETENER'].forEach((t,i)=>x.fillText(t,X(-19+19*i),Y(82)));['CERO','CALIBR.','LUZ'].forEach((t,i)=>x.fillText(t,X(-19+19*i),Y(67)));x.font='600 3px '+FONT;x.fillText('Sonda Pt100',X(0),Y(44));x.fillText('−50,00 … +199,99 °C',X(0),Y(39));x.font='500 2.5px '+FONT;x.fillText('Resolución 0,01 °C',X(0),Y(34))},'tmo',P(0,.073,.0016));
 // conector de la sonda, arriba, y pata plegable detrás
 B.add(cyl(.0062,-.001,.0040,.0006,24),M.nik,P(.0140,H+.0020,-.0140)).add(lathe([[0,.0030],[.0060,.0030],[.0064,.0045],[.0064,.0150],[.0046,.0190],[.0032,.0260],[0,.0260]],.0006,26,{mod:KN(18,.05),r0:.0058}),M.pla,P(.0140,H+.0020,-.0140));O.cz=P(.0140,H+.0020+.0250,-.0140);
 {const a=V3(0,.112,-D-.0004).applyMatrix4(T),q=V3(0,.112,-D-.0004),l=.112*Math.sin(TMI);const y1=a.y,dz=.030,L=Math.hypot(y1-.0014,dz),n=V3(0,0,-1).applyMatrix4(new THREE.Matrix4().extractRotation(m)),b=a.clone().addScaledVector(n,dz);b.y=.0014;const v=b.clone().sub(a).normalize(),Mq=new THREE.Matrix4().makeBasis(V3(1,0,0).applyMatrix4(new THREE.Matrix4().extractRotation(m)),v.clone().negate(),V3().crossVectors(V3(1,0,0).applyMatrix4(new THREE.Matrix4().extractRotation(m)),v.clone().negate())).setPosition(a.clone().add(b).multiplyScalar(.5));B.add(rbox(.030,L,.0024,.0008,.02),ab,Mq)}
 B.done();O.d=dispMesh(SC,.0520,.0232,dispMat(TMD.t),P(0,.1080,.0020));O.d.userData.noFit=true;return O}
// sonda de inmersión: vaina de acero de radio .002 y largo Lv, mango negro. El eje y va de la punta al cable; la punta, en el origen
function sondaPt(par,Lv=.160){const B=new Body(par);B.add(lathe([[0,0],[.0012,0],[.0020,.0012],[.0020,Lv+.004],[0,Lv+.004]],.0004,22,{cell:.03}),M.ste).add(lathe([[0,Lv],[.0034,Lv],[.0052,Lv+.0060],[.0056,Lv+.0200],[.0050,Lv+.0560],[.0056,Lv+.0720],[.0046,Lv+.0780],[.0030,Lv+.0790],[.0026,Lv+.0920],[0,Lv+.0920]],.0010,30),M.pla);for(let i=0;i<5;i++)B.add(ring(.0040,.0058,Lv+.0260+i*.0055,Lv+.0284+i*.0055,.0005,30),M.pla);B.done();return B}
/* ----- pesa de fundición con pomo, pintada de negro. r, h: radio y alto del cuerpo; rp: radio del pomo; origen: el centro de su base; devuelve alturas del cuello y del pomo ----- */
const PESN=mat('#1d1e20',.42,.10,{cloud:.3,scr:.35,wear:.7,wcol:'#5d5b58',dust:.09,id:'pes',frag:'{vec3 n=normalize(vON);vec4 a=tri(vOP*15.,n),c=tri(vOP*41.+.4,n);float w=clamp((.0016/max(length(fwidth(vOP)),1e-7)-.7)/1.6,0.,1.);vec3 qx=dFdx(vOP),qy=dFdy(vOP);\n#define HPS(q) (tri((q)*15.,n).r*.00016+tri((q)*41.+.4,n).r*.00005)\nfloat h0=a.r*.00016+c.r*.00005;normal=bumpG(normal,-vViewPosition,(HPS(vOP+qx)-h0)*w,(HPS(vOP+qy)-h0)*w);float d=smoothstep(.77,.80,tri(vOP*7.3+.6,n).r*.55+c.r*.45);diffuseColor.rgb=mix(diffuseColor.rgb*(.86+.26*a.g),vec3(.070,.052,.040),d);roughnessFactor=mix(roughnessFactor,.72,d);}'});
function pesaF(par,r,h,rp,txt){const g=new THREE.Group();par.add(g);const B=new Body(g),hc=rp*.62,hp=rp*.70,yn=h+hc,y1=yn+hp;B.add(lathe([[0,.0006],[r-.0020,.0006],[r,.0030],[r,h-r*.16],[r*.86,h-r*.02],[rp*.72,h+.0010],[rp*.58,h+hc*.45],[rp*.62,yn-hc*.10],[rp*.96,yn+hp*.12],[rp,yn+hp*.45],[rp*.88,y1-hp*.12],[rp*.45,y1],[0,y1]],.0022,60,{cell:.012,fs:3}),PESN);
 rotuloC(B,r+.00015,r*1.3,r*.62,8,(x,w,H)=>{x.font='800 '+H*.80+'px '+FONT;x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(0,0,0,.55)';x.fillText(txt,w/2+.25,H/2+.45);x.fillStyle='rgba(150,150,148,.30)';x.fillText(txt,w/2,H/2)},'pf'+txt,MX(0,h*.50,0));
 B.done();return {g,B,yn:h+hc*.45,y1,rn:rp*.58,rp,yr:yn+hp*.45}}

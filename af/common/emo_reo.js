/* ================= reóstato de cursor ================= */
// Como el de la foto: carcasa de chapa gris claro con la tapa ranurada y partida por la mitad, frente gris oscuro con sus bornes, tubo cerámico bobinado y cursor negro que corre por la abertura.
// Origen: borde de abajo del frente, en el centro; el aparato va hacia −z. o: R (Ω), I (texto de la corriente máxima), n: espiras visibles, k: clave, cl: clavijas {w: cursor, e: extremo, t: tierra}
const RE={W:.0960,H:.1520,L:.4000,g:.0080,t:.0011,yc:.0800,rt:.0265,z0:-.0560,z1:-.3440},REP={w:[.0100,.1235],e:[-.0050,.0270],t:[.0290,.0270]};
// las ranuras doblan por el canto y siguen por el costado, en tres franjas; se dibujan en la propia chapa, con su grueso y con el hueco oscuro detrás
const REL={p:.0050,w:.0027,z0:-.0400,z1:-.3600};
const reChap=mat('#c3bfae',.50,.08,{grain:.000050,gs:.020,cloud:.22,scr:.40,wear:.40,wcol:'#8f8f88',id:'rec',head:'uniform mat4 modelMatrix;\n',frag:`if(abs(vOP.x)>.0385&&vOP.z<${REL.z0.toFixed(4)}&&vOP.z>${REL.z1.toFixed(4)}){vec3 n=normalize(vON),v=normalize(transpose(mat3(modelMatrix))*(cameraPosition-vWP));float s=vOP.y>.1465?${RE.H.toFixed(4)}+(abs(vOP.x)-.0425)*-1.+.0040:vOP.y;
 float hw=${(REL.w/2).toFixed(5)},c=(fract(-vOP.z/${REL.p.toFixed(4)})-.5)*${REL.p.toFixed(4)},px=max(fwidth(vOP.z),1e-6),k=0.,b=0.;vec2 G[3];G[0]=vec2(.1095,.1640);G[1]=vec2(.0620,.0990);G[2]=vec2(.0140,.0515);
 for(int i=0;i<3;i++){float d=max(G[i].x+hw-s,s-G[i].y+hw),e=(d>0.?length(vec2(d,c)):abs(c))-hw;k=max(k,1.-smoothstep(-.5*px,.5*px,e));b=max(b,1.-smoothstep(-.5*px,.5*px,e+.0009*clamp(abs(v.z)/max(abs(dot(v,n)),.12),0.,3.)*step(0.,c*v.z)));}
 float w=clamp((${REL.p.toFixed(4)}/px-2.)/3.,0.,1.);k=mix(.54*step(.5,k)*0.+.54*(s>.0140&&s<.164&&!(s>.0515&&s<.0620)&&!(s>.0990&&s<.1095)?1.:0.),k,w);b=mix(k,b,w);vec3 hu=vec3(.030,.027,.024)*(.6+.8*smoothstep(.02,.12,vOP.y));diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*.42,hu,b),k);roughnessFactor=mix(roughnessFactor,.9,k);metalnessFactor*=1.-k;}`}),reFre=mat('#34332f',.50,.03,{grain:.000046,gs:.022,cloud:.2,scr:.25,id:'ref'}),reCer=mat('#d9d3c2',.72,0,{grain:.00003,gs:.02,id:'rez'});
function reostato(o){const O=apa(o.k),B=new Cuerpo(O.g),{W,H,L,g,t}=RE,w=W/2;O.o=o;
 // costados y doblez de arriba, de una pieza; la tapa, con dos filas de ranuras a cada lado de la abertura
 for(const s of[-1,1]){const r=.0055,q=[],Q=new THREE.Shape();for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;q.push([w-r+r*Math.cos(a),H-r+r*Math.sin(a)])}Q.moveTo(s*(w-.0090),.0040);Q.lineTo(s*w,.0040);
  for(const y of[.0140,.0515,.0620,.0990,.1095])Q.lineTo(s*w,y);
  q.forEach(p=>Q.lineTo(s*p[0],p[1]));Q.lineTo(s*(w-r-.0010),H);Q.lineTo(s*(w-r-.0010),H-t);for(let i=8;i>=0;i--){const a=i/8*Math.PI/2;Q.lineTo(s*(w-r+(r-t)*Math.cos(a)),H-r+(r-t)*Math.sin(a))}Q.lineTo(s*(w-t),.0040+t);Q.lineTo(s*(w-.0090),.0040+t);Q.closePath();
  const n=22,G=crease(new THREE.ExtrudeGeometry(Q,{depth:L,steps:n,bevelEnabled:false}).translate(0,0,-L),34);B.add(G,reChap);
  const x0=g/2,x1=w-r-.0008,sh=(a,b,c,d,e)=>{const S=new THREE.Shape();S.moveTo(a,b);S.lineTo(c,b);S.lineTo(c,d);S.lineTo(a,d);S.closePath();for(const h of e){const p=new THREE.Path(),[u,v,U,V]=h,k=(V-v)/2;p.moveTo(u+k,v);p.absarc(u+k,v+k,k,-Math.PI/2,-1.5*Math.PI,true);p.lineTo(U-k,V);p.absarc(U-k,v+k,k,Math.PI/2,-Math.PI/2,true);p.closePath();S.holes.push(p)}return crease(new THREE.ExtrudeGeometry(S,{depth:t,bevelEnabled:false,curveSegments:3}),34)};
  // por tramos, para que la luz calculada tenga detalle
  const N=10,l=L/N;for(let i=0;i<N;i++){const h=[];if(i>0&&i<N-1)for(let j=0;j<8;j++){const y=i*l+(j+.5)*l/8;h.push([x0+.0100,y-REL.w/2,x1+.0006,y+REL.w/2])}const G=sh(x0,i*l,x1,(i+1)*l,h),m=new THREE.Matrix4().makeBasis(V3(s,0,0),V3(0,0,-1),V3(0,s>0?1:1,0));m.setPosition(0,H-t,0);B.add(G,reChap,m)}
  for(const z of[-.0180,-L+.0180])tornC(B,MX(s*.0170,H,z,0,z*40+s),.0030,'cruz')}
 // frente y espalda, metidos entre los costados; fondo oscuro
 {const r=.0055,h0=H-r,P=[],N=[],I=[],nx=9,A=6;for(let j=0;j<=A;j++){const a=j/A*Math.PI/2,x=w-r+(r-t)*Math.cos(a),y=h0+(r-t)*Math.sin(a);for(let i=0;i<=nx;i++){P.push(-x+2*x*i/nx,y,0);N.push(0,0,1)}}for(let j=0;j<A;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;I.push(k,k+1,k+nx+2,k,k+nx+2,k+nx+1)}
  for(const [z,q] of[[-.0060,0],[-L+.0060,Math.PI]])B.add(panG(W-2*t,h0-.0040,.012),reFre,MX(0,(h0+.0040)/2,z,0,q)).add(geo(P,N,I),reFre,MX(0,0,z,0,q))} // las esquinas de arriba siguen el doblez de la chapa
 B.add(rbox(W-2*t-.0004,.0016,L-.004,.0004,.03),reFre,MX(0,.0052,-L/2));
 rotulo(B,W-.006,H-.010,8,(x,a,h)=>{const X=v=>a/2+v*1000,Y=v=>h-(v*1000-7),T=(s,u,v,f,al='center',c='#e8e9e3',g=600)=>{x.fillStyle=c;tx(x,s,X(u),Y(v),f,al,g)};for(const [y,k] of[[.0790,0],[.0600,1]]){x.fillStyle='#e7bd1c';x.fillRect(X(.0235),Y(y+.0135),13.5,13.5);x.strokeStyle='#17181a';x.lineWidth=.9;x.lineJoin='round';x.beginPath();x.moveTo(X(.03025),Y(y+.0118));x.lineTo(X(.0357),Y(y+.0022));x.lineTo(X(.0248),Y(y+.0022));x.closePath();x.stroke();x.fillStyle='#17181a';if(k){x.fillRect(X(.02985),Y(y+.0088),.8,3.4);x.fillRect(X(.02985),Y(y+.0043),.8,.9)}else{x.lineWidth=.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(X(.0276+i*.0021),Y(y+.0036));x.quadraticCurveTo(X(.0286+i*.0021),Y(y+.0051),X(.0276+i*.0021),Y(y+.0062));x.quadraticCurveTo(X(.0268+i*.0021),Y(y+.0074),X(.0278+i*.0021),Y(y+.0084));x.stroke()}}}
  T('máx. 600 V⎓/∼',.0270,.0510,3.3);T('cursor',REP.w[0]+.0130,REP.w[1]-.0012,3.3,'left');T('extremo',REP.e[0]-.0125,REP.e[1]-.0012,3.3,'right');
  x.strokeStyle='#e8e9e3';x.lineWidth=.5;const [u,v]=[X(REP.t[0]),Y(REP.t[1]-.0145)];x.beginPath();x.moveTo(u,v-2);x.lineTo(u,v);x.moveTo(u-2.6,v);x.lineTo(u+2.6,v);x.moveTo(u-1.6,v+1.1);x.lineTo(u+1.6,v+1.1);x.moveTo(u-.7,v+2.2);x.lineTo(u+.7,v+2.2);x.stroke()},'re'+o.k,MX(0,H/2+.002,-.0058));
 const zf=-.0060,Q=(x,y,z=zf)=>MX(x,y,z);
 // bornes de seguridad: vaso de color y hembrilla dentro; el de tierra, con su tuerca amarilla y verde
 const vaso=(q,c)=>B.add(lathe([[.0052,0],[.0070,0],[.0066,.0020],[.0064,.0120],[.0070,.0136],[.0070,.0172],[.0062,.0182],[.0052,.0182]],.0006,40,{cl:true}),SKC[c],mul(q,AZ)).add(ring(.0021,.0054,.0060,.0174,.0004,26),SKC[c],mul(q,AZ)).add(ring(.0020,.0026,.0100,.0179,.0002,18),M.nik,mul(q,AZ)).add(lathe([[.0021,.0150],[0,.0150]],.0001,16),M.blk2,mul(q,AZ));
 vaso(Q(...REP.w),'r');vaso(Q(...REP.e),'k');{const q=Q(...REP.t);B.add(cyl(.0062,0,.0040,.0006,6),M.nik,mul(q,AZ)).add(cyl(.0074,.0040,.0150,.0010,44),SKC.y,mul(q,AZ)).add(ring(.0024,.0060,.0148,.0162,.0004,30),SKC.g,mul(q,AZ)).add(cyl(.0023,.0140,.0152,.0002,18),M.blk2,mul(q,AZ))}
 // casquete redondo que sujeta el tubo cerámico
 const by=RE.yc;B.add(lathe([[.0100,0],[.0240,0],[.0236,.0014],[.0206,.0024],[.0180,.0014],[.0150,.0016],[.0128,.0040],[.0100,.0040]],.0008,60,{cl:true}),reFre,mul(Q(0,by),AZ)).add(lathe([[0,-.002],[.0104,-.002],[.0104,.0014],[.0060,.0022],[0,.0024]],.0006,36),M.gom,mul(Q(0,by),AZ));
 // tubo cerámico con el hilo, y sus dos collares
 const Zc=(z)=>mul(MX(0,by,z),MX(0,0,0,-Math.PI/2)),l0=.0300,l1=L-.0300;B.add(lathe([[RE.rt-.0060,l0-.0100],[RE.rt-.0012,l0-.0100],[RE.rt-.0012,l1+.0100],[RE.rt-.0060,l1+.0100]],.0010,40,{cl:true,cell:.04}),reCer,Zc(0)).add(devanado(RE.rt,l0,l1,(l1-l0)/(o.n||150),{n:44,k:26}),hiloMat('re'+o.k,'#8e908a',.34,.72,{ax:[0,0,1],irr:.35}),Zc(0));
 for(const y of[l0-.0050,l1-.0010])B.add(ring(RE.rt-.0014,RE.rt+.0022,y,y+.0060,.0006,40),M.bra,Zc(0));
 for(const s of[0,1])B.add(rbox(.0300,.0560,.0030,.0008,.012),reFre,MX(0,.0480,s?-L+.0220:-.0220));
 // barra del cursor
 B.add(rbox(.0090,.0090,L-.0140,.0006,.03),M.nik,MX(0,H-.0215,-L/2));
 for(const s of[-1,1])for(const z of[-.0240,-L+.0240])B.add(cyl(.0075,.0001,.0060,.0010,22),M.gom,MX(s*.0340,0,z));
 placaC(B,.0480,.0300,['Reóstato  '+o.R+' Ω','máx. '+o.I,'600 V⎓/∼'],'rp'+o.k,mul(MX(0,.0760,-L+.0058),MX(0,0,0,0,Math.PI)));
 O.cl={};for(const [k,[c,a]] of Object.entries(o.cl||{}))O.cl[k]=clav(B,Q(REP[k][0],REP[k][1],zf+(k==='t'?.0162:.0170)),c,a);B.done();O.B=B;
 // cursor: base que apoya en la tapa, cuerpo estriado, etiqueta y, por dentro, la escobilla que toca el hilo
 const G=new THREE.Group();O.g.add(G);O.cg=G;const C=new Cuerpo(G),y=H+.0003;C.add(rbox(.0560,.0030,.0480,.0009,.012),ME.neg,MX(0,y+.0015,0)).add(rbox(.0420,.0300,.0360,.0034,.010,3),ME.neg,MX(0,y+.0175,0));for(const s of[-1,1])for(let i=0;i<8;i++)C.add(rbox(.0012,.0220,.0018,.0005,.02),ME.neg,MX(s*.0213,y+.0170,-.0126+i*.0036));
 rotulo(C,.0370,.0310,14,(x,a,h)=>{x.fillStyle='#d5d7d2';x.beginPath();x.rect(.4,.4,a-.8,h-.8);x.fill();x.strokeStyle='#1c2024';x.lineWidth=.5;x.strokeRect(1.4,1.4,a-2.8,h-2.8);x.fillStyle='#1a1d20';tx(x,'REÓSTATO',a/2,7.6,4.2,'center',700);tx(x,o.R+' Ω',a/2,18.6,10.5,'center',800);tx(x,'máx. '+o.I,a/2,25.6,4.4,'center',600)},'rc'+o.k,MX(0,y+.0327,0,-Math.PI/2));
 C.add(rbox(.0062,.0240,.0300,.0006,.012),ME.neg,MX(0,H-.0105,0)).add(rbox(.0170,.0170,.0260,.0010,.012),M.bra,MX(0,H-.0215,0)).add(rbox(.0080,H-.0290-(by+RE.rt)-.0002,.0130,.0008,.012),M.bra,MX(0,(H-.0290+by+RE.rt)/2,0));C.done();O.C=C;
 O.u=0;O.set=u=>{O.u=u;G.position.z=RE.z0+(RE.z1-RE.z0)*u};O.uOf=p=>{const q=p.clone().applyMatrix4(new THREE.Matrix4().copy(O.W)[THREE.Matrix4.prototype.invert?'invert':'getInverse'](O.W));return (q.z-RE.z0)/(RE.z1-RE.z0)};O.set(0);return O}
// arrastrar el cursor
const reoK=(O,get,set)=>{tag(O.B,O.k);tag(O.C,O.k+'c');const c=()=>hacia(O.W,0,RE.H*.7,-.10);KEYS[O.k]={dbl:()=>[c(),.62,O.g.rotation.y+.25,.42]};KEYS[O.k+'c']={grab(h){const n=V3(0,1,0),p=planePt(n,h.point);if(!p)return null;const d=get()-O.uOf(p);return {move(){const q=planePt(n,h.point);if(q)set(cl(O.uOf(q)+d,0,1))}}},dcl:0,dbl:KEYS[O.k].dbl}};

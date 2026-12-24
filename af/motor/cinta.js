/* ================= cinta métrica ================= */
// cinta(par, o): cinta métrica de acero, de las de caja, sin marca. Origen: el cero, en el canto de arriba de la cinta; x, a lo largo de ella; y, a través (la cinta va de 0 a −CIN.W); z, hacia la cara de los números. La caja está en el otro extremo y descansa en z = −CIN.b. o.L: lo más que se saca (m).
// Devuelve {g, T (la cinta), K (la caja), e (m que hay fuera), ext(e)}
const CIN={W:.0160,s:.0015,b:.0042,e0:.0016,l:.0640};
function cinta(par,o={}){const L=o.L||.90,{W,s,b}=CIN,g=new THREE.Group(),gT=new THREE.Group(),gK=new THREE.Group();par.add(g);g.add(gT,gK);const uE={value:1},T=new Body(gT),H=new Body(g),K=new Body(gK),O={g,T,K,H,e:0};
 // la cinta, curvada a lo ancho: los cantos, algo más altos que el centro. Al sacarla se estira toda la malla, pero las rayas no: uE deshace el estirón
 {const nx=Math.round(L/.009),ny=8,t=.00022,P=[],N=[],I=[];for(const [d,k] of[[0,1],[-t,-1]]){const o=P.length/3;for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){const v=j/ny*2-1,z=-s*(1-v*v),q=-s*2*v/(W/2)*-1,n=Math.hypot(q,1);P.push(i/nx*L,-W*j/ny,z+d);N.push(0,k*q/n*1,k/n)}for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=o+i*(ny+1)+j,c=a+ny+1;k>0?I.push(a,a+1,c,a+1,c+1,c):I.push(a,c,a+1,a+1,c,c+1)}}
  // los dos cantos
  for(const [y,k] of[[0,1],[-W,-1]]){const o=P.length/3;for(let i=0;i<=nx;i++)for(const z of[0,-t]){P.push(i/nx*L,y,z);N.push(0,k,0)}for(let i=0;i<nx;i++){const a=o+2*i;k>0?I.push(a,a+2,a+1,a+1,a+2,a+3):I.push(a,a+1,a+2,a+1,a+3,a+2)}}
  T.add(geo(P,N,I),mat('#e2b420',.36,0,{cloud:.12,scr:.25,id:'cin'+L,uniforms:Object.assign({},uD,{uE}),head:GLSL_NUM+'uniform float uE;',frag:`if(vON.z>.5){vec2 p=vec2(vOP.x*uE*1000.,-vOP.y*1000.),fw=fwidth(p);float px=max(max(fw.x,fw.y),1e-4),q=${(W*1000).toFixed(1)}-p.y,k1=clamp((1./px-1.4)/1.2,0.,1.),k5=clamp((5./px-1.4)/1.2,0.,1.),in1=step(-.1,p.x);
 float t=max(tick(p.x,1.,.082,px)*(step(p.y,3.1)+step(q,2.0))*k1,max(tick(p.x,5.,.095,px)*(step(p.y,4.5)+step(q,2.9))*k5,tick(p.x,10.,.115,px)*(step(p.y,5.9)+step(q,3.4))));
 float k=floor(p.x/10.+.5),d=step(mod(k+.5,10.),1.),n=step(.5,k)*num(vec2((p.x-10.*k)/4.6,(9.3-p.y)/4.6),k)*clamp((4.6/px-3.)/3.,0.,1.);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016),max(t,n*(1.-d))*in1);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.020,.012),n*d*in1);}`})).done()}
 // el gancho del extremo, con sus dos remaches: su cara de dentro es el cero
 H.add(rbox(.0125,.0118,.0008,.0003,.01),M.nik,MX(.0056,-W/2,-s+.0006)).add(rbox(.0009,.0126,.0092,.0003,.01),M.nik,MX(-.00045,-W/2,.0004));for(const y of[-.0028,.0028])H.add(lathe([[0,.0009],[.0015,.0009],[.0015,.0013],[.0009,.0018],[0,.0018]],.0003,16),M.bra,mul(MX(.0082,-W/2+y,-s),AZ));H.done();
 // la caja: goma negra por los cantos y plástico amarillo a los lados; arriba, el freno
 const arc=(cx,cz,r,a0,a1,n=9)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [cx+r*Math.cos(a),cz+r*Math.sin(a)]}),pf=(q,r1,r2,r3)=>{const x0=q,x1=CIN.l*1000-q,z0=-b*1000+q,z1=58-q,h=Math.PI/2;return [...arc(x1-r2,z0+r2,r2,-h,0),...arc(x1-r2-2,z1-r2-2,r2+2,0,h),...arc(x0+r1,z1-r1,r1,h,2*h,12),...arc(x0+r3,z0+r3,r3,2*h,3*h,5)]};
 const pon=(q,t,c,...r)=>K.add(sheet(pf(q,...r),t,c),q?mat('#d9a916',.34,0,{cloud:.15,scr:.3,id:'cia'}):mat('#1b1c1e',.72,0,{grain:.00004,gs:.012,cloud:.2,wear:.25,wcol:'#4a4c50',id:'cin'}),mul(MX(0,-W/2+t/2,0),MX(0,0,0,Math.PI/2)));pon(0,.0260,.0016,20,9,3);pon(6.5,.0296,.0012,15,6,3);
 K.add(cyl(.0150,-.0153,.0153,.0004,48),mat('#232427',.5,0,{cloud:.2,id:'cid'}),MX(.0330,-W/2,.0265));for(const s of[-1,1])rotulo(K,.0240,.0140,16,(x,w,h)=>{x.fillStyle='#f1f1ec';x.textAlign='center';x.textBaseline='middle';x.font='800 9px '+FONT;x.fillText('3 m',w/2,h/2+.4)},'c3'+s,mul(MX(.0330,-W/2+s*.01545,.0265),MX(0,0,0,s<0?Math.PI/2:-Math.PI/2,s<0?0:Math.PI)));
 K.add(rbox(.0190,.0120,.0075,.0022,.01),M.red,MX(.0066,-W/2,.0514,0,-Math.PI/4));K.done();
 O.ext=e=>{e=Math.max(CIN.e0,Math.min(L,e));if(e===O.e)return false;O.e=e;gT.scale.x=e/L;uE.value=e/L;gK.position.x=e;return true};O.ext(CIN.e0);return O}

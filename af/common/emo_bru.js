/* ================= magnetómetro de aguja ================= */
// El de la foto del catálogo: aguja imanada de 85 mm en un círculo graduado de 2 en 2 grados, montado en un arco de aluminio que gira sobre un disco con su escala: 90, círculo horizontal; 0, círculo vertical.
// Marco propio: el centro del círculo está sobre el origen, a y de la mesa; −z, hacia el vástago. O.phi(a) gira el pie; O.incl(t) lleva el círculo de horizontal (0) a vertical (π/2, con la cara graduada hacia −x); O.aguja(p): ángulo de la aguja desde el cero del lado del vástago, hacia el 90 de +x
const BR={lb:.0955,ri:.0462,ro:.0620,ag:.0425,rd:.0565,ed:.0110,rk:.0335,ek:.0225,ya:.0136};
const brNeg=mat('#121315',.36,.05,{grain:.000022,gs:.018,cloud:.22,scr:.30,id:'brn'}),brSat=mat('#cdd0d2',.40,.82,{grain:.000010,gs:.012,cloud:.10,scr:.10,id:'brs'});
// aluminio torneado: surcos finísimos alrededor del eje (c: su centro; e: 'y' o 'z')
const torneado=(id,c,e)=>mat('#cdd0d2',.34,.86,{id:'to'+id,cloud:.10,scr:.10,frag:'{vec2 q='+(e==='y'?'vOP.xz':'vOP.xy')+'-vec2('+c.map(v=>v.toFixed(5)).join(',')+');float r=length(q),k=clamp((.0009/max(fwidth(r),1e-7)-.5)/1.5,0.,1.),s=texture2D(tN,vec2(r*31.,.37)).r,u=texture2D(tN,vec2(r*7.,.61)).g;diffuseColor.rgb*=1.+((s-.5)*.22+(u-.5)*.14)*k;roughnessFactor=clamp(roughnessFactor+(s-.5)*.16*k+(u-.5)*.10,.14,.7);}'});
// acero pavonado: azul oscuro, casi negro, con el brillo del metal
const brAzu=mat('#20325e',.20,.90,{id:'bra',frag:'{vec4 a=tri(vOP*60.,normalize(vON));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.016,.060),smoothstep(.35,.75,a.g)*.55);roughnessFactor=clamp(roughnessFactor+(a.r-.5)*.12,.1,.5);}'}),brAce=mat('#23262c',.24,.88,{cloud:.3,scr:.3,id:'bre'});
function magnetometro(k,y=.2280){const O=apa(k),B=new Cuerpo(O.g),{lb,ri,ro,ag,rd,ed,rk,ek,ya}=BR,zd=-lb,zk=zd+ek;O.y=y;
 // pie torneado, con tres apoyos de goma; vástago cuadrado y disco
 B.add(lathe([[0,.0016],[.0590,.0016],[.0600,.0026],[.0600,.0176],[.0588,.0188],[0,.0188]],.0009,72,{cell:.012}),torneado('p',[0,zd-ed/2],'y'),MX(0,0,zd-ed/2));for(let i=0;i<3;i++){const a=i*2*Math.PI/3+.5;B.add(cyl(.0060,0,.0020,.0005,20),M.gom,MX(.0490*Math.cos(a),0,zd-ed/2+.0490*Math.sin(a)))}
 B.add(rbox(.0112,y-rd+.0040-.0186,.0112,.0008,.02),brSat,MX(0,(y-rd+.0040+.0186)/2,zd-ed/2)).add(rbox(.0128,.0016,.0128,.0004,.01),M.blk2,MX(0,.0190,zd-ed/2));
 const D=mul(MX(0,y,zd),AZ);B.add(lathe([[0,-ed],[rd-.0012,-ed],[rd,-ed+.0012],[rd,-.0012],[rd-.0012,0],[0,0]],.0008,84,{cell:.011}),brNeg,D);tornC(B,mul(MX(0,y,zd-ed),MX(0,0,0,-Math.PI/2)),.0042,'ran',M.nik,.5);
 // escala del disco: de 0 (a la izquierda) a 90 (arriba), con el mando de aluminio en medio
 rotulo(B,2*rd,2*rd,12,(x,W,H)=>{x.translate(W/2,H/2);x.fillStyle=x.strokeStyle='#eef0ee';for(let g=0;g<=90;g+=5){const a=(g-90)*DEG,s=Math.sin(a),c=-Math.cos(a),r1=g%30===0?47:g%10===0?44.5:42;x.lineWidth=g%30===0?.55:.42;x.beginPath();x.moveTo(36.6*s,36.6*c);x.lineTo(r1*s,r1*c);x.stroke();if(g%30===0){x.save();x.translate(51.4*s,51.4*c);x.rotate(a);tx(x,String(g),0,2.0,5.6,'center',600);x.restore()}}},'brd',MX(0,y,zd+.00014));
 B.done();O.B=B;
 // lo que gira con el mando: mando, arco, círculo graduado y aguja
 const G=new THREE.Group();G.position.set(0,y,0);O.g.add(G);const C=new Cuerpo(G);
 C.add(lathe([[0,.0002],[rk,.0002],[rk,ek-.0010],[rk-.0010,ek],[0,ek]],.0007,96,{cell:.008}),torneado('m',[0,0],'z'),mul(MX(0,0,zd),AZ)).add(rbox(.0007,.0105,.0005,.0002,.01),M.blk2,MX(0,rk-.0060,zk+.0001)).add(rbox(.0007,.0005,.0140,.0002,.01),M.blk2,MX(0,rk+.0001,zd+ek/2));
 // arco: un marco alargado de barra de 8 × 5 mm, por encima y por debajo del círculo
 const z0=zk-.0002,z1=.0735,s=rrS(new THREE.Shape(),z0,-ya-.0025,z1,ya+.0025,.0060);s.holes.push(rrS(new THREE.Path(),z0+.0050,-ya+.0025,z1-.0050,ya-.0025,.0035));{const b=.0009,w=.0080;C.add(crease(new THREE.ExtrudeGeometry(s,{depth:w-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:8}).translate(0,0,b-w/2),40).rotateY(-Math.PI/2),brSat)}
 // pestañas que sujetan el círculo por los dos ceros, con sus remaches
 for(const q of[-1,1]){const a=q<0?-ro-.0062:ro-.0095,b=q<0?-ro+.0095:z1-.0048;C.add(rbox(.0078,.0016,b-a,.0004,.01),brSat,MX(0,-.0022,(a+b)/2)).add(cyl(.0017,-.0036,.0017,.0004,18),M.bra,MX(0,0,q*.0528))}
 // círculo graduado
 C.add(ring(ri,ro,-.00130,.00130,.0004,120),brNeg);
 {const K=COARSE?11:16;rotulo(C,2*ro,2*ro,K,(x,W,H)=>{x.translate(W/2,H/2);x.fillStyle=x.strokeStyle='#e9ebe9';for(let g=0;g<360;g+=2){const a=g*DEG,s=Math.sin(a),c=-Math.cos(a),r1=g%10===0?51.6:g%10===5?50:49.6;x.lineWidth=g%10===0?.36:.27;x.beginPath();x.moveTo(46.6*s,46.6*c);x.lineTo(r1*s,r1*c);x.stroke();if(g%10===0){const v=g%180;x.save();x.translate(56.6*s,56.6*c);x.rotate(a);tx(x,String(v<=90?v:180-v),0,1.9,5.3,'center',600);x.restore()}}},'brc',MX(0,.00142,0,-Math.PI/2))}
 // eje, con sus dos centros de latón en el arco
 C.add(cyl(.00045,-ya+.0026,ya-.0026,.0001,10),M.nik);for(const q of[-1,1])C.add(lathe([[0,.0012],[.0004,.0012],[.0018,.0040],[.0018,.0120],[.0026,.0120],[.0026,.0132],[0,.0132]].map(p=>[p[0],p[1]-.0012+.0045]),.0002,18),M.bra,q>0?MX():MX(0,0,0,Math.PI));
 C.done();O.C=C;O.gir=G;
 // aguja: rombo de acero pavonado; la mitad del norte, azulada
 const N=new THREE.Group();G.add(N);const A=new Cuerpo(N,{quieto:true}),me=(q,mt)=>{const f=new THREE.Shape();f.moveTo(-.0042,0);f.lineTo(0,ag);f.lineTo(.0042,0);f.closePath();const b=.00012;A.add(crease(new THREE.ExtrudeGeometry(f,{depth:.0006-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1}).translate(0,0,b-.0003),30).rotateX(-Math.PI/2),mt,MX(0,0,0,0,q?Math.PI:0))};me(0,brAzu);me(1,brAce);
 A.add(lathe([[0,-.0014],[.0026,-.0014],[.0026,.0010],[.0016,.0022],[0,.0022]],.0003,22),M.bra);A.done();O.A=A;O.agu=N;
 O.incl=t=>{G.rotation.z=t};O.aguja=p=>{N.rotation.y=-p};
 // sus direcciones en la escena: n, el cero del lado del vástago; e, el 90; c, hacia donde mira la cara graduada
 O.eje=v=>v.applyQuaternion(G.getWorldQuaternion(new THREE.Quaternion()));O.cen=()=>G.getWorldPosition(V3());return O}

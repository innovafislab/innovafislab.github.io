/* ================= magnetómetro de aguja ================= */
// El de las fotos del laboratorio: aguja imanada de 85 mm en un círculo graduado de 2 en 2 grados, sujeto entre dos barras negras que salen de un mando; el mando gira delante de un disco con su escala: 90, círculo horizontal; 0, círculo vertical. Todo ello, en una varilla plana con pie de plástico gris
// Marco propio: el centro del círculo está sobre el origen, a y de la mesa; −z, hacia el disco. O.incl(t) lleva el círculo de horizontal (0) a vertical (π/2, con la cara graduada hacia −x); O.aguja(p): ángulo de la aguja desde el cero del lado del disco, hacia el 90 de +x. BR.pz: distancia del centro del círculo al eje del pie
const BR={lb:.0955,ri:.0462,ro:.0620,ag:.0425,rd:.0600,ed:.0075,rk:.0305,ek:.0210,ya:.0095,pz:.1060};
const brNeg=mat('#121315',.40,.05,{grain:.000022,gs:.018,cloud:.22,scr:.30,id:'brn'}),brBar=mat('#1b1a19',.42,.30,{grain:.000016,gs:.014,cloud:.25,scr:.30,wear:.5,wcol:'#8a8378',id:'brb'}),brVar=mat('#b9bab6',.40,.72,{brush:1,grain:.000008,gs:.012,cloud:.14,scr:.20,id:'brv'}),brPie=mat('#a3aaa4',.50,0,{grain:.000034,gs:.020,cloud:.20,scr:.30,wear:.12,wcol:'#d3d6d0',id:'brp'}),brCob=mat('#b9532c',.42,.25,{cloud:.2,id:'brc'});
// acero pavonado: azul oscuro, casi negro, con el brillo del metal
const brAzu=mat('#20325e',.20,.90,{id:'bra',frag:'{vec4 a=tri(vOP*60.,normalize(vON));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.016,.060),smoothstep(.35,.75,a.g)*.55);roughnessFactor=clamp(roughnessFactor+(a.r-.5)*.12,.1,.5);}'}),brAce=mat('#23262c',.24,.88,{cloud:.3,scr:.3,id:'bre'});
function magnetometro(k,y=.2280){const O=apa(k),B=new Cuerpo(O.g),{lb,ri,ro,ag,rd,ed,rk,ek,ya,pz}=BR,zd=-lb,zk=zd+ek,zp=-pz;O.y=y;
 // pie de dos pisos, con la ranura de la varilla, una muesca abajo y su llave de apriete
 B.add(lathe([[.0250,.0012],[.0374,.0012],[.0385,.0026],[.0385,.0372],[.0376,.0382],[.0282,.0382],[.0276,.0390],[.0276,.0440],[.0200,.0440]],.0007,72,{cell:.011}),brPie,MX(0,0,zp));{const s=new THREE.Shape(),h=new THREE.Path();for(let i=0;i<56;i++){const a=i/56*2*Math.PI;s[i?'lineTo':'moveTo'](.0276*Math.cos(a),.0276*Math.sin(a))}s.closePath();rrS(h,-.0215,-.0066,.0215,.0066,.0010);s.holes.push(h);B.add(plancha(s,.0085,.0008,.008),brPie,mul(MX(0,.0435,zp),MX(0,0,0,-Math.PI/2)))}
 B.add(rbox(.0432,.0004,.0134,.0001,.01,1),M.blk2,MX(0,.0449,zp)).add(rbox(.0200,.0062,.0030,.0004,.01,1),M.blk2,MX(.0100,.0044,zp+.0370,0,.26));for(let i=0;i<3;i++){const a=i*2*Math.PI/3+.5;B.add(cyl(.0055,0,.0018,.0005,20),M.gom,MX(.0310*Math.cos(a),0,zp+.0310*Math.sin(a)))}
 B.add(cyl(.0030,.0240,.0370,.0004,18),M.nik,mul(MX(0,.0462,zp),MX(0,0,0,0,0,-Math.PI/2))).add(rbox(.0170,.0024,.0120,.0010,.006,2),M.nik,MX(.0440,.0462,zp,0,0,.10));
 // varilla plana y disco; por detrás, la tuerca del eje, los dos tornillos de la varilla y su placa
 const D=mul(MX(0,y,zd),AZ),yr=y-rd*.46;B.add(rbox(.0100,yr-.0380,.0060,.0008,.02,2),brVar,MX(0,(yr+.0380)/2,zp+.0002));B.add(lathe([[0,-ed],[rd-.0010,-ed],[rd,-ed+.0010],[rd,-.0010],[rd-.0010,0],[0,0]],.0006,84,{cell:.011}),brNeg,D);for(const v of[.0070,.0200])tornC(B,mul(MX(0,yr-v,zp-.0028),MX(0,0,0,0,Math.PI)),.0026,'ran',M.nik,.5+v*40);
 B.add(lathe([[0,ed],[.0068,ed],[.0068,ed+.0012],[.0046,ed+.0014],[.0046,ed+.0072],[.0036,ed+.0084],[0,ed+.0084]],.0005,30,{mod:KN(20,.03),r0:.0046}),M.nik,mul(MX(0,y,zd),MX(0,0,0,0,Math.PI),AZ));rotulo(B,.0320,.0100,16,(x,W,H)=>{x.fillStyle='#c9cbc9';x.beginPath();x.rect(0,0,W,H);x.fill();x.strokeStyle='#5d6264';x.lineWidth=.25;x.strokeRect(.5,.5,W-1,H-1);x.fillStyle='#24282c';tx(x,'Magnetómetro',W/2,4.5,3.3,'center',700);tx(x,'de aguja',W/2,8.1,2.9,'center',600)},'brl',mul(MX(0,y+.0310,zd-ed-.00012),MX(0,0,0,0,Math.PI)));
 // escala del disco: de 0 (a la izquierda) a 90 (arriba)
 rotulo(B,2*rd,2*rd,12,(x,W,H)=>{x.translate(W/2,H/2);x.fillStyle=x.strokeStyle='#eef0ee';for(let g=0;g<=90;g+=5){const a=(g-90)*DEG,s=Math.sin(a),c=-Math.cos(a),r1=g%30===0?47.6:g%10===0?44.6:42;x.lineWidth=g%30===0?.55:.42;x.beginPath();x.moveTo(34.6*s,34.6*c);x.lineTo(r1*s,r1*c);x.stroke();if(g%30===0){x.save();x.translate(52.6*s,52.6*c);x.rotate(a);tx(x,String(g),0,2.0,5.6,'center',600);x.restore()}}},'brd',MX(0,y,zd+.00014));
 B.done();O.B=B;
 // lo que gira con el mando: mando, barras, círculo graduado y aguja
 const G=new THREE.Group();G.position.set(0,y,0);O.g.add(G);const C=new Cuerpo(G);
 C.add(lathe([[0,.0002],[rk,.0002],[rk,ek*.42],[rk-.0022,ek*.72],[rk-.0085,ek*.96],[rk-.0130,ek],[0,ek]],.0016,84,{cell:.008}),brNeg,mul(MX(0,0,zd),AZ)).add(rbox(.0008,.0060,.0005,.0002,.01),M.wht,mul(MX(0,rk-.0001,zd+.0040),MX(0,0,0,-Math.PI/2)));
 // dos barras negras, por encima y por debajo del círculo; los separadores de cobre lo sujetan por los dos ceros
 {const z0=zk-.0010,z1=.0760;for(const q of[-1,1])C.add(rbox(.0070,.0050,z1-z0,.0006,.011,2),brBar,MX(0,q*ya,(z0+z1)/2));for(const s of[-1,1]){C.add(cyl(.0024,-ya+.0020,ya-.0020,.0002,20),brCob,MX(0,0,s*.0546));for(const q of[-1,1])tornC(C,mul(MX(0,q*(ya+.0025),s*.0546),q>0?MX():MX(0,0,0,Math.PI)),.0021,'ran',M.bra,.5+s*.7)}}
 // círculo graduado
 C.add(ring(ri,ro,-.00130,.00130,.0004,120),brNeg);
 {const K=COARSE?11:16;rotulo(C,2*ro,2*ro,K,(x,W,H)=>{x.translate(W/2,H/2);x.fillStyle=x.strokeStyle='#e9ebe9';for(let g=0;g<360;g+=2){const a=g*DEG,s=Math.sin(a),c=-Math.cos(a),r1=g%10===0?51.6:g%10===5?50:49.6;x.lineWidth=g%10===0?.36:.27;x.beginPath();x.moveTo(46.6*s,46.6*c);x.lineTo(r1*s,r1*c);x.stroke();if(g%10===0){const v=g%180;x.save();x.translate(56.6*s,56.6*c);x.rotate(a);tx(x,String(v<=90?v:180-v),0,1.9,5.3,'center',600);x.restore()}}},'brc',MX(0,.00142,0,-Math.PI/2))}
 // eje, con sus dos centros de latón en las barras
 C.add(cyl(.00045,-.0042,.0042,.0001,10),M.nik);for(const q of[-1,1])C.add(lathe([[0,.0036],[.0004,.0036],[.0016,.0056],[.0016,.0121],[.0024,.0121],[.0024,.0132],[0,.0132]],.0002,18),M.bra,q>0?MX():MX(0,0,0,Math.PI));
 C.done();O.C=C;O.gir=G;
 // aguja: rombo de acero pavonado; la mitad del norte, azulada
 const N=new THREE.Group();G.add(N);const A=new Cuerpo(N,{quieto:true}),me=(q,mt)=>{const f=new THREE.Shape();f.moveTo(-.0042,0);f.lineTo(0,ag);f.lineTo(.0042,0);f.closePath();const b=.00012;A.add(crease(new THREE.ExtrudeGeometry(f,{depth:.0006-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:1}).translate(0,0,b-.0003),30).rotateX(-Math.PI/2),mt,MX(0,0,0,0,q?Math.PI:0))};me(0,brAzu);me(1,brAce);
 A.add(lathe([[0,-.0014],[.0026,-.0014],[.0026,.0010],[.0016,.0022],[0,.0022]],.0003,22),M.bra);A.done();O.A=A;O.agu=N;
 O.incl=t=>{G.rotation.z=t};O.aguja=p=>{N.rotation.y=-p};
 // sus direcciones en la escena: n, el cero del lado del vástago; e, el 90; c, hacia donde mira la cara graduada
 O.eje=v=>v.applyQuaternion(G.getWorldQuaternion(new THREE.Quaternion()));O.cen=()=>G.getWorldPosition(V3());return O}

/* ================= ley de Hooke: el tubo con el muelle dentro y su soporte ================= */
// De las fotos del 20 y del 21 de febrero de 2023 y de la foto de la ficha. Sin marcas. Medidas en metros, tomando como patrón la varilla de 10 mm del soporte y el centímetro de la propia escala
/* ----- fundición pintada de negro, brillante, con las caras de arriba martilladas ----- */
MF.neg=mat('#1a1b1d',.27,.0,{cloud:.30,scr:.30,wear:.55,wcol:'#6a6c70',dust:.045,id:'neg',frag:'{float w=clamp((.0011/gW-.7)/1.5,0.,1.)*smoothstep(.55,.90,vON.y);if(w>0.){vec2 q=vOP.xz*390.+(tz(40.,0.).rg-.5)*1.1,i=floor(q),f=q-i,b=vec2(0.);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),h=fract(sin(vec2(dot(i+g,vec2(127.1,311.7)),dot(i+g,vec2(269.5,183.3))))*43758.5453),o=g+h-f;float d=dot(o,o);if(d<m){m=d;b=o;}}normal=normalize(normal+normalMatrix*vec3(b.x,0.,b.y)*(.36*w));}float u=smoothstep(.55,.90,vON.y);roughnessFactor=mix(roughnessFactor,mix(.42,.20,w),u*.8);}'});
// el trípode del motor, de este color
const tripodeN=(B,x,z,a)=>{const q=MP.azu;MP.azu=MF.neg;tripode(B,x,z,a);MP.azu=q;return B};
/* ----- nuez con gancho: manguito en la varilla, cuerpo cromado con un cono y un alambre que acaba en V, mando azul por detrás y palanca al lado -----
   m: el eje y es el de la varilla; el alambre sale hacia +x. NZG.L: de la varilla al fondo de la V; NZG.y: del centro de la nuez a donde se apoya lo que cuelga */
MF.azm=mat('#1c62a6',.36,0,{grain:.000012,gs:.02,cloud:.20,scr:.30,wear:.35,wcol:'#5d93c8',dust:.04,id:'azm'});
MF.cnq=mat('#c9c3b4',.24,.92,{cloud:.35,scr:.35,dust:.03,id:'cnq'}); // cono niquelado, algo más cálido que el cromo
const NZG={L:.0600,y:-.00540},nuezG=(B,m)=>{const X=MX(0,0,0,0,0,-Math.PI/2);B.push(m); // X: el eje y pasa a +x
 B.add(lathe([[.0051,-.0132],[.0088,-.0132],[.0088,.0132],[.0051,.0132]],.0006,44,{cl:true,fs:3}),MP.cro);for(const s of[-1,1])B.add(ring(.00505,.0071,s*.0134-.0004,s*.0134+.0004,.0002,36),M.blk2);
 B.add(lathe([[0,-.0165],[.0078,-.0165],[.0083,-.0155],[.0083,.0190],[.0076,.0210],[0,.0210]],.0008,44,{fs:3}),MP.cro,X);
 B.add(lathe([[0,.0206],[.0066,.0206],[.0064,.0240],[.0034,.0440],[0,.0446]],.0006,36,{fs:3}),MF.cnq,X);
 const L=NZG.L;B.add(tube([[.0430,0,0],[.0500,0,0],[L-.0080,-.0008,0],[L-.0040,-.0040,0],[L,-.0062,0]],.0015,40,12),MF.cnq).add(tube([[L,-.0062,0],[L+.0040,-.0030,0],[L+.0085,.0018,0]],.0015,12,12),MF.cnq).add(new THREE.SphereGeometry(.0015,14,10),MF.cnq,MX(L,-.0062,0)).add(new THREE.SphereGeometry(.0015,14,10),MF.cnq,MX(L+.0085,.0018,0));
 // mando azul de plástico, estriado
 const X2=MX(0,0,0,0,0,Math.PI/2);B.add(cyl(.0028,.0160,.0250,.0003,20),M.nik,X2).add(lathe([[0,.0240],[.0080,.0240],[.0112,.0252],[.0118,.0270],[.0118,.0330],[.0106,.0350],[.0070,.0356],[.0060,.0346],[0,.0346]],.0010,96,{mod:KN(22,.045),r0:.0095}),MF.azm,X2);
 // palanca cromada que aprieta el alambre
 const Z=MX(.0085,0,0,-Math.PI/2);B.add(lathe([[0,.0070],[.0044,.0070],[.0046,.0110],[.0040,.0140],[.0036,.0180],[.0030,.0300],[.0016,.0385],[0,.0395]],.0008,28,{fs:3}),MP.cro,Z);
 B.pop();return B};
/* ----- el tubo -----
   Gancho grande de alambre de 4 mm, que se enrosca en una tuerca moleteada (la del cero); tubo de plástico transparente de 20 mm con un tapón blanco en cada extremo; arriba, por dentro, una lámina de color, roja en el muelle blando y azul en el duro; el muelle, con las espiras juntas cuando no cuelga nada; un aro, y una varilla con un disco rojo de canto vivo que sale por abajo y acaba en un gancho pequeño. En el tubo, la escala en centímetros, con sus milímetros.
   Origen: el punto del que cuelga. HT.z: de ahí al cero; HT.g: de ahí al fondo del gancho de abajo sin carga. o: col, 'rojo' o 'azul'; ga: hacia dónde mira el plano del gancho de arriba */
const HT={T0:.0440,R:.0100,ri:.0084,z:.1340,s:.1200,yb:.2765,g:.29035,rf:.0131};
MF.lro=mat('#c8262b',.40,0,{cloud:.15,scr:.25,id:'lro'});MF.laz=mat('#1a55a0',.40,0,{cloud:.15,scr:.25,id:'laz'});
MF.dis=mat('#d5352f',.36,0,{grain:.000008,gs:.02,cloud:.12,id:'dis'});
// alambre del muelle: de lejos, con las espiras juntas, se ve como un cilindro satinado
const M_HEL=c=>mat(c,.42,.84,{cloud:.2,dust:0,id:'hel'+c,frag:'{float q=smoothstep(.00012,.00042,gW);if(q>0.)normal=normalize(mix(normal,normalize(normalMatrix*vec3(vOP.x,0.,vOP.z)),q*.90));roughnessFactor=mix(roughnessFactor,.52,q);diffuseColor.rgb*=1.-.45*q;}'});
function tuboH(par,o){const rj=o.col!=='azul',g=new THREE.Group(),sl=new THREE.Group();par.add(g);g.add(sl);const B=new Body(g),S=new Body(sl),R=HT.R,ri=HT.ri,T=-HT.T0,z0=-HT.z,yb=-HT.yb,rw=rj?.00025:.00033,rh=.0045,N=rj?86:65,mm_=q=>q.map(mm),yc=T-.0310;
 // gancho de arriba: sube recto desde la tuerca, se aparta, pasa por encima de la V y baja por el otro lado
 {const p=[[0,-39,0],[0,-33.5,0],[.7,-29.5,0],[4.0,-23.5,0],[7.6,-17.5,0],[9.2,-11.5,0],[9.0,-6.0,0],[6.9,-1.2,0],[3.6,1.5,0],[0,2.2,0],[-3.6,1.4,0],[-7.0,-1.4,0],[-9.1,-5.8,0],[-9.9,-10.8,0]].map(mm_),m=MX(0,0,0,0,o.ga||0);B.add(tube(p,.0020,120,16),MF.cnq,m).add(new THREE.SphereGeometry(.0020,16,10),MF.cnq,mul(m,MX(...p[p.length-1])))}
 B.add(rosca(.0016,.0020,T-.0004,-.0360,.0007,{n:26,q:5}),MF.cnq).add(cyl(.0015,T-.0235,-.0370,.0004,18,{cell:.03}),MF.ala);
 B.add(lathe([[.0021,T+.0005],[.0068,T+.0005],[.0072,T+.0011],[.0072,T+.0037],[.0067,T+.0043],[.0021,T+.0043]],.0003,96,{cl:true,mod:KN(40,.04),r0:.0064}),M.nik);
 // tapón de arriba, con su ala en cono, y tapón de abajo, hueco por dentro
 B.add(lathe([[0,T-.0172],[ri-.0007,T-.0172],[ri-.0007,T-.0069],[R+.0002,T-.0069],[HT.rf,T-.0066],[HT.rf,T-.0052],[.0122,T-.0040],[.0070,T+.0003],[0,T+.0003]],.0007,56,{fs:3}),MF.nyl);
 B.add(lathe([[.0014,yb],[.0112,yb],[HT.rf,yb+.0012],[HT.rf,yb+.0033],[.0120,yb+.0044],[ri-.0001,yb+.0046],[ri-.0001,yb+.0132],[.0066,yb+.0138],[.0062,yb+.0130],[.0060,yb+.0070],[.0014,yb+.0062]],.0006,56,{cl:true,fs:3}),MF.nyl);
 // lámina de color con su rótulo
 B.add(teja(ri-.00042,ri-.00018,T-.0235,T-.0070,-1.95,1.95,34,5),rj?MF.lro:MF.laz);rotuloC(B,ri-.00012,T-.0190,0,.0150,.0085,26,(x,w,h)=>{x.fillStyle='#17181b';x.textAlign='center';x.textBaseline='alphabetic';x.font='700 3.1px '+FONT;x.fillText('LEY DE',w/2,3.5);x.fillText('HOOKE',w/2,7.2)},'lh');
 rotuloC(B,R+.00014,z0+.0098,.715,.0050,.0042,30,(x,w,h)=>{x.fillStyle='#15171a';x.textAlign='center';x.textBaseline='alphabetic';x.font='600 2.7px '+FONT;x.fillText('cm',w/2,h-1.2)},'cmh');
 B.done();
 glassCyl(g,ri,R,yb+.0046,T-.0069,{n:56,edge:false,m:{a:.012,e:.88,p:2.7,k:.72,col:'#6c7a79'}});
 // varilla, disco indicador (se lee en su canto), aro del muelle y gancho de abajo
 const VA=tuboH.v||(tuboH.v=mat('#7d766d',.38,.86,{cloud:.35,scr:.25,dust:0,id:'vah'}));
 S.add(lathe([[0,z0-.0019],[.0018,z0-.0017],[.0050,z0-.00018],[.0050,z0+.00018],[.0018,z0+.0017],[0,z0+.0019]],.00012,48),MF.dis).add(cyl(.00115,yb-.0022,z0+.0122,.0003,18,{cell:.03}),VA);
 S.add(new THREE.TorusGeometry(.0043,.00034,8,44),M_HEL.w||(M_HEL.w=mat('#77736e',.36,.88,{cloud:.2,dust:0,id:'aro'})),MX(0,z0+.0122,0,0,Math.PI/2)).add(tube([[rh,z0+.0168,0],[.0037,z0+.01655,.0023],[.0016,z0+.0164,.0021],[0,z0+.0165,.0006]],rw,18,6),M_HEL.w);
 {const p=[[0,-1.4],[0,-3.0],[-.9,-5.0],[-3.1,-7.6],[-4.1,-10.2],[-3.2,-13.1],[0,-15.0],[3.2,-13.8],[5.1,-11.2],[6.0,-8.8]].map(q=>[mm(q[0]),yb+mm(q[1]),0]);S.add(tube(p,.00115,80,12),VA).add(new THREE.SphereGeometry(.00115,12,8),VA,MX(...p[p.length-1]))}S.done();
 // ojo de la rosca, del que cuelga el muelle
 {const q=new Body(g);q.add(new THREE.TorusGeometry(.0024,.00042,8,30),M_HEL.w,MX(0,T-.0262,0,0,.5)).add(tube([[.0021,T-.0262,-.00115],[.0031,T-.0278,-.0011],[rh*.96,yc+.0010,-.0006],[rh,yc,0]],rw,16,6),M_HEL.w);q.done()}
 const E=escala({R:R+.00012,y0:z0,dn:true,u:1,m:HT.s*1000,p:[1,5,10],l:[2.5,3.6,4.9],n:10,k:.1,n0:-.5,x0:-.01,xn:6.9,w:0,g:.10,H:2.7,an:1.35,op:.96,ink:'.05,.055,.06'});g.add(E);
 // muelle: sus espiras se separan al estirarse; el alambre, siempre redondo
 const y1=z0+.0168,mg=G_MUEL(N,rh,rw,14,5),q=new Body(g);q.add(mg.g(yc,y1),M_HEL(rj?'#6f6b66':'#55534f'));q.done();const ms=q.casters[0];ms.frustumCulled=false;let ux=0;
 const O={g,sl,B,S,MB:q,E,k:rj?0:1,x:0,set(x){O.x=x;sl.position.y=-x;if(Math.abs(x-ux)>2e-6){ux=x;const a=ms.geometry.attributes.position;mg.pon(a.array,yc,y1-x);a.needsUpdate=true;q.deforma(ms)}}};return O}

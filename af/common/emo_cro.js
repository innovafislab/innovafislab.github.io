/* ================= cronómetro de mano ================= */
// El mismo de los demás laboratorios (lib_b.js), hecho como aparato que se coloca en la mesa. Marco propio: centro de la caja; −z, el lado de los botones. Dos zonas que se tocan: el botón de la derecha (marcha y paro) y el de la izquierda (parcial y a cero)
function cronometro(k,q){const O=apa(k),B=O.B=new Cuerpo(O.g),F=MX(0,0,0,-Math.PI/2),cor=q||[[-4,36],[-11,44],[-15,56],[-10,68],[3,73],[15,65],[15,52],[9,43],[4,36]];
 const ext=(p,t,b,n)=>{const s=new THREE.Shape(p.map(e=>new THREE.Vector2(mm(e[0]),mm(e[1])))),f=(bs,cs)=>crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:bs,curveSegments:cs}).translate(0,0,b));return f(n,8)};
 B.add(ext(CR_OUT,.0160,.0044,4),M.pla,mul(MX(0,.0002,0),F));
 // cara: marco negro de ocho lados, con los rótulos y la pantalla
 const P8=[[-17,26],[17,26],[23.5,19],[23.5,-9],[16,-16],[-16,-16],[-23.5,-9],[-23.5,19]];B.add(ext(P8,.0016,.0004,1),M.blk2,mul(MX(0,.0152,0),F));
 {const m=MX(0,.0084,-.0392,0,Math.PI);vivaE(B,{n:'modo',t:'tec',m,w:.0190,h:.0100,cj:[.0210,.0150,.0110,.0018],c:.0014,vol:.6},()=>B.add(rbox(.0190,.0100,.0070,.0026,.006,3),M.pla,m))}
 B.add(rbox(.0230,.0012,.0024,.0005,.006),M.blk2,MX(0,.0158,-.0315)).add(rbox(.0150,.0070,.0050,.0016,.006),M.pla,MX(0,.0052,.0335));
 B.add(new THREE.TubeGeometry(new Path3(cor.map(([x,z],i)=>{const e=Math.min(i,cor.length-1-i);return [mm(x),e===0?.0052:e===1?.0030:.0014,mm(z)]})),90,.0013,8,false),M.gom);B.done();
 // los dos botones de arriba, cada uno en su grupo: al pulsarlos se hunden
 O.bt=[-1,1].map(s=>{const g0=new THREE.Group(),g=new THREE.Group();O.g.add(g0);g0.applyMatrix4(mul(MX(0,.0082,0,0,-s*.83),MX(0,0,0,-Math.PI/2)));g0.add(g);const b=new Cuerpo(g,{quieto:true});b.add(cyl(.0058,.0310,.0424,.0012,26),M.pla);b.done();return {g,B:b,t:0}});
 const cara=(x,w,h)=>{const K=w/48,X=v=>(v+24)*K,Y=v=>(28-v)*K;x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';const T=(t,a,b,f,c,r=0)=>{x.save();x.translate(X(a),Y(b));x.rotate(r);x.fillStyle=c;x.font='700 '+f*K+'px '+FONT;x.fillText(t,0,0);x.restore()},w1='#eef1f3',bl='#4f86d8';
  T('PARCIAL',-17.3,20.6,1.9,w1,-.79);T('A CERO',-15.9,19.2,1.9,w1,-.79);T('MODO',0,24.0,1.9,w1);T('MARCHA',17.3,20.6,1.9,w1,.79);T('PARO',15.9,19.2,1.9,w1,.79);
  ['D','L','M','X','J','V','S'].forEach((t,i)=>T(t,-12.6+4.2*i,14.9,2.0,bl));
  for(const s of[-1,1]){const g=x.createLinearGradient(0,Y(16),0,Y(-7));g.addColorStop(0,'#c4238f');g.addColorStop(1,'#5a3fc0');x.strokeStyle=g;x.lineWidth=1.1*K;x.lineCap='round';x.beginPath();x.moveTo(X(s*17.2),Y(15.4));x.quadraticCurveTo(X(s*21.4),Y(15.4),X(s*21.4),Y(11.5));x.lineTo(X(s*21.4),Y(-2.6));x.quadraticCurveTo(X(s*21.4),Y(-6.6),X(s*17.2),Y(-6.6));x.stroke();
   x.fillStyle='#737a82';for(let i=0;i<3;i++){x.save();x.translate(X(s*(20.6-3*i)),Y(-8.4-1.9*i));x.rotate(s*-.5);x.fillRect(-.8*K,-1.3*K,1.6*K,2.6*K);x.restore()}}
  T('CRONO',-9.6,-6.9,1.8,w1);T('FECHA',.6,-6.9,1.8,w1);T('HORA',10.2,-6.9,1.8,w1);x.fillStyle=w1;for(const a of[-13.9,-3.6,6.6])x.fillRect(X(a)-.55*K,Y(-6.9)-.75*K,1.1*K,1.5*K);T('RESISTENTE AL AGUA',0,-9.9,1.7,bl)},
 t=canvasTex(1056,968,cara);t.minFilter=THREE.LinearMipMapLinearFilter;FONTS.push(()=>{const c=t.image;cara(c.getContext('2d'),c.width,c.height);t.needsUpdate=true});
 const L=new Cuerpo(O.g,{quieto:true});L.add(new THREE.PlaneGeometry(.048,.044),mat('#ffffff',.5,0,{map:t,transparent:true,depthWrite:false,nocast:true,id:'crc',order:3}),MX(0,.01688,-.006,-Math.PI/2)).add(new THREE.PlaneGeometry(.0372,.0133),mat('#ffffff',.30,0,{map:CHR.t,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1,nocast:true,dust:.03,id:'crlcd'}),MX(0,.01692,-.0042,-Math.PI/2));L.done();O.L=L;
 // t: segundos. Los botones vuelven solos
 O.set=v=>CHR.set(chrTxt(Math.min(5999.99,v)));O.pulsa=i=>{O.bt[i].t=.16};O.paso=dt=>{let m=false;for(const b of O.bt){const y=b.t>0?-.0016:0;b.t=Math.max(0,b.t-dt);if(b.g.position.y!==y){b.g.position.y=y;m=true}}return m||O.bt.some(b=>b.t>0)};O.set(0);
 O.cen=()=>hacia(O.W,0,.012,0);return O}

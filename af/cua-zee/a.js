/* ================= el banco y lo que lleva encima ================= */
const BAN=new THREE.Group();SC.add(BAN);const BAB=new Body(BAN);bancoZ(BAB);for(const x of[XL1,XFP,XL2,XPO,XL3,XCA])jinZ(BAB,x);BAB.done();
const IMA=imanZ(SC,XIM),LAM=lamparaZ(SC,XIM),LE1=lenteZ(SC,XL1,50),FAB=fabryZ(SC,XFP),LE2=lenteZ(SC,XL2,300),LE3=lenteZ(SC,XL3,50),CAZ=camaraZ(SC,XCA);
/* ================= el polarizador: en su corredera o tumbado en la mesa ================= */
const POB=polarZ(SC),POM=polarZ(SC);POB.g.position.set(XPO,ZYA,0);{const q=LAY.S.pot;POM.g.applyMatrix4(mul(MX(q[0],.0064,q[1],0,q[2]),MX(0,0,0,0,0,Math.PI/2)))} // en el mismo sitio en las dos disposiciones
/* ================= la fuente, el ordenador y los cables ================= */
// el monitor, sobre un bloque macizo de la misma madera que la mesa, con la veta a lo largo; en los costados, a lo ancho. Así la imagen queda por encima del banco
const ALM=.075,AMO=new THREE.Group();SC.add(AMO);{const B=new Body(AMO);B.add(rbox(.300,ALM,.214,.0030,.010,3),mat(MESA.col,.58,0,{envMapIntensity:.62,id:'tar',head:CUMAD,frag:`{vec3 w=abs(normalize(vON));vec2 p=w.y>=max(w.x,w.z)?vOP.xz*vec2(1.,1.5)+vec2(.37,.61):w.z>=w.x?vOP.xy*vec2(1.,2.6)+vec2(1.13,.27):vOP.zy*vec2(1.,2.6)+vec2(2.41,.83);vec4 q=cuMad(p,dFdx(p),dFdy(p));diffuseColor.rgb*=q.rgb;roughnessFactor=clamp(roughnessFactor+q.a,.3,.85);}`}),MX(0,ALM/2,-.060));B.done();sinTocar(B)}
const PSU=fuenteZ(SC),ORD=ordenadorZ(SC),CBS={},enL=q=>MX(q[0],0,q[1],0,q[2]);
// los de red van aparte (R): se pierden por detrás de la mesa y no cuentan para encuadrar el montaje
function cables(k){const l=LAY[k],B=new Body(SC),R=new Body(B.g),F=enL(l.psu),G=mul(enL(l.mon),MX(0,ALM,0)),P=enL(l.pc),H=[],T=k==='T',zb=SCN.tbl.z0,q=(a,z,v,o,D=B)=>cuTub(D,cuCab(a,z,v,o,H),M.cab),fin=x=>({p:V3(x,.0034,zb+.004),d:V3(0,0,1)}),
  a=LAM.cab,b=enMar(F,PSU.cab),c=CAZ.usb,d=enMar(P,ORD.usb),h1=enMar(P,ORD.pch),h2=enMar(G,ORD.hd),r1=enMar(P,ORD.pcr),r2=enMar(G,ORD.re);
 // de la lámpara a su fuente, por detrás del banco
 q(a,b,T?[[a.p.x+.030,a.p.y-.004,-.020],[a.p.x+.046,.130,-.080],[a.p.x+.020,.024,-.130],[b.p.x+.130,b.p.z+.030],[b.p.x+.062,.012,b.p.z+.040]]:[[a.p.x+.030,a.p.y-.004,-.020],[a.p.x+.046,.130,-.080],[a.p.x+.030,.024,-.140],[b.p.x+.070,b.p.z+.090],[b.p.x+.022,.012,b.p.z+.050]],{r:.0031,k2:.020});
 // de la cámara al ordenador
 q(c,d,T?[[c.p.x-.036,c.p.y-.016,-.004],[c.p.x-.050,.120,-.026],[c.p.x-.036,.022,-.070],[-.500,-.078],[-.452,-.090],[-.433,-.113]]:[[c.p.x-.034,c.p.y-.016,-.004],[c.p.x-.046,.120,-.026],[c.p.x-.034,.022,-.070],[d.p.x-.030,d.p.z+.060]],{r:.0023});
 // del ordenador al monitor, y los de red, que se van por detrás de la mesa. Los del monitor bajan pegados a su columna, por detrás. w: punto dado desde uno de los dos aparatos
 {const w=(M,x,z,y)=>{const v=V3(x,y??0,z).applyMatrix4(M);return y===undefined?[v.x,v.z]:[v.x,v.y,v.z]},col=(s,r)=>[w(G,s*.0430,-.058,.153),w(G,s*.0355,-.080,.135),w(G,s*.0230,-.0895,.112),w(G,s*.0120,-.0830-r,.084),w(G,s*.0110,-.0808-r,.054),w(G,s*.0110,-.0812-r,.026),w(G,s*.012,-.112,.0068+r),w(G,s*.012,-.140,.0068+r),w(G,s*.0125,-.156,.0054+r),w(G,s*.0125,-.1682,.0058+r),w(G,s*.0128,-.1758,-.0010),w(G,s*.013,-.1772,-.016),w(G,s*.013,-.1775,-.042),w(G,s*.013,-.1850,-.064),w(G,s*.013,-.202)],x1=r1.p.x-(T?.067:.030),x2=r2.p.x+(T?-.040:.010);
  q(h2,h1,[...col(-1,.0026),w(G,-.034,-.236),w(G,-.120,-.246),w(P,.060,-.245),w(P,.031,-.205)],{r:.0026});q(r1,fin(x1),[w(P,-.039,-.205),[x1+.004,r1.p.z-.13],[x1,zb+.10]],{r:.0019},R);q(r2,fin(x2),[...col(1,.0028),[x2-.002,zb+.10]],{r:.0028},R)}
 {const m=mul(F,zfM,MX(-.066,.042,-ZF.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(R,m,[[p.x-.012,Math.max(zb+.05,p.z-.12)],[p.x-.016,zb+.012]])}
 for(const b of[B,R]){b.done();sinTocar(b)}R.g.userData.noFit=true;B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);

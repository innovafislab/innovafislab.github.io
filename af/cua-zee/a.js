/* ================= el banco y lo que lleva encima ================= */
const BAN=new THREE.Group();SC.add(BAN);const BAB=new Body(BAN);bancoZ(BAB);for(const x of[XL1,XFP,XL2,XPO,XL3,XCA])jinZ(BAB,x);BAB.done();
const IMA=imanZ(SC,XIM),LAM=lamparaZ(SC,XIM),LE1=lenteZ(SC,XL1,50),FAB=fabryZ(SC,XFP),LE2=lenteZ(SC,XL2,300),LE3=lenteZ(SC,XL3,50),CAZ=camaraZ(SC,XCA);
/* ================= el polarizador: en su corredera o tumbado en la mesa ================= */
const POB=polarZ(SC),POM=polarZ(SC);POB.g.position.set(XPO,ZYA,0);{const q=LAY.S.pot;POM.g.applyMatrix4(mul(MX(q[0],.0064,q[1],0,q[2]),MX(0,0,0,0,0,Math.PI/2)))} // en el mismo sitio en las dos disposiciones
/* ================= la fuente, el ordenador y los cables ================= */
const PSU=fuenteZ(SC),ORD=ordenadorZ(SC),CBS={},enL=q=>MX(q[0],0,q[1],0,q[2]);
function cables(k){const l=LAY[k],B=new Body(SC),F=enL(l.psu),G=enL(l.mon),P=enL(l.pc),H=[],T=k==='T',zb=SCN.tbl.z0,q=(a,z,v,o)=>cuTub(B,cuCab(a,z,v,o,H),M.cab),fin=x=>({p:V3(x,.0034,zb+.004),d:V3(0,0,1)}),
  a=LAM.cab,b=enMar(F,PSU.cab),c=CAZ.usb,d=enMar(P,ORD.usb),h1=enMar(P,ORD.pch),h2=enMar(G,ORD.hd),r1=enMar(P,ORD.pcr),r2=enMar(G,ORD.re);
 // de la lámpara a su fuente, por detrás del banco
 q(a,b,T?[[a.p.x+.030,a.p.y-.004,-.020],[a.p.x+.046,.130,-.080],[a.p.x+.020,.024,-.130],[b.p.x+.130,b.p.z+.030],[b.p.x+.062,.012,b.p.z+.040]]:[[a.p.x+.030,a.p.y-.004,-.020],[a.p.x+.046,.130,-.080],[a.p.x+.030,.024,-.140],[b.p.x+.070,b.p.z+.090],[b.p.x+.022,.012,b.p.z+.050]],{r:.0031,k2:.020});
 // de la cámara al ordenador
 q(c,d,T?[[c.p.x-.036,c.p.y-.016,-.004],[c.p.x-.050,.120,-.026],[c.p.x-.036,.022,-.070],[-.500,-.078],[-.452,-.090],[-.433,-.113]]:[[c.p.x-.034,c.p.y-.016,-.004],[c.p.x-.046,.120,-.026],[c.p.x-.034,.022,-.070],[d.p.x-.030,d.p.z+.060]],{r:.0023});
 // del ordenador al monitor, y los de red, que se van por detrás de la mesa. Los del monitor bajan pegados a su columna, por detrás. w: punto dado desde uno de los dos aparatos
 {const w=(M,x,z,y)=>{const v=V3(x,y??0,z).applyMatrix4(M);return y===undefined?[v.x,v.z]:[v.x,v.y,v.z]},col=(s,r)=>[w(G,s*.0430,-.058,.153),w(G,s*.0355,-.080,.135),w(G,s*.0230,-.0895,.112),w(G,s*.0120,-.0830-r,.084),w(G,s*.0110,-.0808-r,.054),w(G,s*.0110,-.0812-r,.026),w(G,s*.012,-.112,.0068+r),w(G,s*.012,-.140,.0068+r),w(G,s*.013,-.176)],x1=r1.p.x-(T?.067:.030),x2=r2.p.x+(T?-.040:.010);
  q(h2,h1,[...col(-1,.0026),w(G,-.034,-.222),w(G,-.120,-.235),w(P,.060,-.245),w(P,.031,-.205)],{r:.0026});q(r1,fin(x1),[w(P,-.039,-.205),[x1+.004,r1.p.z-.13],[x1,zb+.10]],{r:.0019});q(r2,fin(x2),[...col(1,.0028),[x2-.002,zb+.10]],{r:.0028})}
 {const m=mul(F,zfM,MX(-.066,.042,-ZF.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(B,m,[[p.x-.012,Math.max(zb+.05,p.z-.12)],[p.x-.016,zb+.012]])}
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);

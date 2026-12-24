/* ================= el banco y lo que lleva encima ================= */
const BAN=new THREE.Group();SC.add(BAN);const BAB=new Body(BAN);bancoZ(BAB);for(const x of[XL1,XFP,XL2,XPO,XL3,XCA])jinZ(BAB,x);BAB.done();
const IMA=imanZ(SC,XIM),LAM=lamparaZ(SC,XIM),LE1=lenteZ(SC,XL1,50),FAB=fabryZ(SC,XFP),LE2=lenteZ(SC,XL2,300),LE3=lenteZ(SC,XL3,50),CAZ=camaraZ(SC,XCA);
/* ================= el polarizador: en su corredera o tumbado en la mesa ================= */
const POB=polarZ(SC),POM=polarZ(SC);POB.g.position.set(XPO,ZYA,0);{const q=LAY.S.pot;POM.g.applyMatrix4(mul(MX(q[0],.0064,q[1],0,q[2]),MX(0,0,0,0,0,Math.PI/2)))} // en el mismo sitio en las dos disposiciones
/* ================= la fuente, el ordenador y los cables ================= */
const PSU=fuenteZ(SC),ORD=ordenadorZ(SC),CBS={},enL=q=>MX(q[0],0,q[1],0,q[2]);
function cables(k){const l=LAY[k],B=new Body(SC),F=enL(l.psu),G=enL(l.ord),H=[],a=LAM.cab,b=enMar(F,PSU.cab),c=CAZ.usb,d=enMar(G,ORD.usb),T=k==='T',e=(q,t)=>[q.p.x+q.d.x*t,q.p.z+q.d.z*t];
 // de la lámpara a su fuente
 cuTub(B,cuCab(a,b,T?[[a.p.x+.040,a.p.y-.012,.004],[a.p.x+.066,.110,.030],[a.p.x+.070,.024,.070],[a.p.x+.110,.112],[b.p.x-.030,b.p.z+.090],[b.p.x+.006,.012,b.p.z+.050]]:[[a.p.x+.040,a.p.y-.012,.004],[a.p.x+.066,.110,.030],[a.p.x+.072,.024,.066],[a.p.x+.110,.106],[b.p.x-.050,b.p.z+.092],[b.p.x+.022,.012,b.p.z+.052]],{r:.0031,k2:.020},H),M.cab);
 // de la cámara al ordenador, por detrás del banco
 cuTub(B,cuCab(c,d,T?[[c.p.x-.036,c.p.y-.016,-.004],[c.p.x-.050,.120,-.026],[c.p.x-.036,.022,-.070],[c.p.x+.020,-.128],[-.420,-.146],[-.330,-.134]]:[[c.p.x-.036,c.p.y-.016,-.004],[c.p.x-.050,.120,-.026],[c.p.x-.034,.022,-.074],[c.p.x+.030,-.150],[-.428,-.226],e(d,.052)],{r:.0023},H),M.cab);
 // de red, los tres; y el del monitor a la caja
 const zb=SCN.tbl.z0;{const m=mul(F,zfM,MX(-.066,.042,-ZF.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(B,m,[[p.x-.02,p.z-.20],[p.x-.03,zb+.012]])}
 {const m=mul(G,ORD.red),p=V3(0,0,.05).applyMatrix4(m);cableRed(B,m,[[p.x-.01,Math.max(zb+.05,p.z-.12)],[p.x-.012,zb+.012]])}
 B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}
for(const k of['S','T'])cables(k);

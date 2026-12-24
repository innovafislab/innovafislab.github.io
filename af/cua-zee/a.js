/* ================= el banco y lo que lleva encima ================= */
const BAN=new THREE.Group();SC.add(BAN);const BAB=new Body(BAN);bancoZ(BAB);for(const x of[XL1,XFP,XL2,XPO,XL3,XCA])jinZ(BAB,x);BAB.done();
const IMA=imanZ(SC,XIM),LAM=lamparaZ(SC,XIM),LE1=lenteZ(SC,XL1,50),FAB=fabryZ(SC,XFP),LE2=lenteZ(SC,XL2,300),LE3=lenteZ(SC,XL3,50),CAZ=camaraZ(SC,XCA);LAM.B.done;
/* ================= el polarizador: en su corredera o tumbado en la mesa ================= */
const POB=polarZ(SC),POM=polarZ(SC);POB.g.position.set(XPO,ZYA,0);POM.g.applyMatrix4(mul(MX(POT[0],.0064,POT[1],0,POT[2]),MX(0,0,0,0,0,Math.PI/2)));
/* ================= la fuente, el ordenador y los cables ================= */
const PSU=fuenteZ(SC);PSU.g.position.set(PSX,0,PSZ);PSU.g.rotation.y=PSA;PSU.g.updateMatrixWorld(true);const ORD=ordenadorZ(SC);ORD.g.position.set(ORX,0,ORZ);ORD.g.rotation.y=ORA;ORD.g.updateMatrixWorld(true);
const CBL=new Body(SC);{const F=PSU.g.matrixWorld.clone(),G=ORD.g.matrixWorld.clone(),H=[],a=LAM.cab,b=enMar(F,PSU.cab),c=CAZ.usb,d=enMar(G,ORD.usb);
 // de la lámpara a su fuente
 cuTub(CBL,cuCab(a,b,[[a.p.x+.040,a.p.y-.012,.004],[a.p.x+.066,.110,.030],[a.p.x+.070,.024,.070],[a.p.x+.110,.112],[b.p.x-.030,b.p.z+.090],[b.p.x+.006,.012,b.p.z+.050]],{r:.0031,k2:.020},H),M.cab);
 // de la cámara al ordenador, por detrás del banco
 cuTub(CBL,cuCab(c,d,[[c.p.x-.036,c.p.y-.016,-.004],[c.p.x-.050,.120,-.026],[c.p.x-.036,.022,-.070],[c.p.x+.020,-.128],[-.420,-.146],[-.330,-.134]],{r:.0023},H),M.cab);
 // de red, los tres; y el del monitor a la caja
 {const m=mul(F,zfM,MX(-.066,.042,-ZF.D,0,Math.PI)),p=V3(0,0,.05).applyMatrix4(m);cableRed(CBL,m,[[p.x-.02,-.560],[p.x-.03,-.700]])}
 {const m=mul(G,ORD.red),p=V3(0,0,.05).applyMatrix4(m);cableRed(CBL,m,[[p.x-.01,-.640],[p.x-.012,-.720]])}
 CBL.done();sinTocar(CBL)}

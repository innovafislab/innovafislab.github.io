/* ================= el tubo en su soporte ================= */
const HOL=new THREE.Group();SC.add(HOL);HOL.position.set(HOX,0,HOZ);HOL.rotation.y=HOA;const HOB=new Body(HOL);soporteES(HOB);
// TUG: el marco del tubo, con z a lo largo de su eje desde el centro de la ampolla; tiembla con un golpe en la mesa
const TUG=new THREE.Group();HOL.add(TUG);TUG.applyMatrix4(ESM);const TUB=tuboED(TUG);
/* ================= la fuente y los cables ================= */
const FUE=fuenteEB(SC);FUE.g.position.set(FUX,0,FUZ);FUE.g.rotation.y=FUA;FUE.g.updateMatrixWorld(true);HOL.updateMatrixWorld(true);
const CBL=new Body(SC);{const F=FUE.g.matrixWorld.clone(),T=HOL.matrixWorld.clone(),H=[],D=new Body(FUE.g),f=(k,c,a)=>clavA(D,FUE.sk(k),c,a),t=(k,c)=>enMar(T,clavRec(HOB,esB(k),c)),
 n1=f('f1','k',-112),n2=f('f2','k',-100),az=f('n','b',-125),ro=f('p','r',-150),ti=f('t','y',-70),t2=clavA(D,az.m,'y',-60),m=e=>enMar(F,e),r={r:.0019};
 const F3=t('F3','k'),F4=t('F4','k'),C5=t('C5','b'),A1=t('A1','r');HOB.done();D.done();
 cuTub(CBL,cuCab(m(ti),m(t2),[[.232,-.020],[.262,-.014],[.284,-.026]],Object.assign({k:.010},r),H),M.yel);
 cuTub(CBL,cuCab(A1,m(ro),[[-.046,-.108],[-.004,-.070],[.0575,-.0160],[.138,.0215],[.222,.0225]],r,H),M.red);
 cuTub(CBL,cuCab(C5,m(az),[[-.090,-.126],[-.036,-.124],[.014,-.082],[.0637,-.0234],[.134,.0120],[.204,.0110]],r,H),M.blu);
 cuTub(CBL,cuCab(F4,m(n2),[[-.086,-.150],[-.026,-.142],[.026,-.088],[.0692,-.0296],[.120,.0020]],r,H),M.cab);
 cuTub(CBL,cuCab(F3,m(n1),[[-.080,-.174],[-.016,-.160],[.036,-.096],[.0745,-.0356],[.108,-.0090]],r,H),M.cab);
 {const q=mul(F,FUE.red),p=V3(0,0,.05).applyMatrix4(q);cableRed(CBL,q,[[p.x+.02,-.300],[p.x+.03,-.360]])}CBL.done();sinTocar(CBL)}
/* ================= el calibre ================= */
// En reposo, tumbado en la mesa; en la ventana de medida, apoyado en la ampolla, delante de la pantalla
CAL_T.position.set(CAX,.0002,CAZ);CAL_T.rotation.set(-Math.PI/2,0,-.10);const CAL_D=new THREE.Group();TUG.add(CAL_D);
FOCO.rs=.038;FOCO.at=()=>V3(0,0,.0480).applyMatrix4(TUG.matrixWorld);

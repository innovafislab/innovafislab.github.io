/* ================= el tubo en su soporte ================= */
const HOL=new THREE.Group();SC.add(HOL);HOL.position.set(HOX,0,HOZ);HOL.rotation.y=HOA;const HOB=new Body(HOL);soporteES(HOB);
// TUG: el marco del tubo, con z a lo largo de su eje desde el centro de la ampolla; tiembla con un golpe en la mesa
const TUG=new THREE.Group();HOL.add(TUG);TUG.applyMatrix4(ESM);const TUB=tuboED(TUG);
/* ================= la fuente y los cables ================= */
const FUE=fuenteEB(SC);FUE.g.position.set(FUX,0,FUZ);FUE.g.rotation.y=FUA;FUE.g.updateMatrixWorld(true);HOL.updateMatrixWorld(true);
const CBL=new Body(SC),CBV={};{const F=FUE.g.matrixWorld.clone(),T=HOL.matrixWorld.clone(),H=[],D=new Body(FUE.g),f=(k,c,a)=>clavA(D,FUE.sk(k),c,a),t=(k,c)=>enMar(T,clavRec(HOB,esB(k),c)),
 n1=f('f1','k',-112),n2=f('f2','k',-100),az=f('n','b',-125),ro=f('p','r',-150),ti=f('t','y',-70),t2=clavA(D,az.m,'y',-60),m=e=>enMar(F,e),r={r:.0019};
 const F3=t('F3','k'),F4=t('F4','k'),C5=t('C5','b'),A1=t('A1','r');HOB.done();D.done();
 CBV.ti=cuTub(CBL,cuCab(m(ti),m(t2),[[.232,-.020],[.262,-.014],[.284,-.026]],Object.assign({k:.010},r),H),M.yel);
 CBV.ro=cuTub(CBL,cuCab(A1,m(ro),[[-.046,-.108],[-.004,-.070],[.0575,-.0160],[.138,.0215],[.222,.0225]],r,H),M.red);
 CBV.az=cuTub(CBL,cuCab(C5,m(az),[[-.090,-.126],[-.036,-.124],[.014,-.082],[.0637,-.0234],[.134,.0120],[.204,.0110]],r,H),M.blu);
 CBV.n2=cuTub(CBL,cuCab(F4,m(n2),[[-.086,-.150],[-.026,-.142],[.026,-.088],[.0692,-.0296],[.120,.0020]],r,H),M.cab);
 CBV.n1=cuTub(CBL,cuCab(F3,m(n1),[[-.080,-.174],[-.016,-.160],[.036,-.096],[.0745,-.0356],[.108,-.0090]],r,H),M.cab);
 {const q=mul(F,FUE.red),p=V3(0,0,.05).applyMatrix4(q);cuCabRed(CBL,q,[[p.x+.02,-.300],[p.x+.03,-.360]])}CBL.done();sinTocar(CBL)}
/* ================= el calibre ================= */
// En reposo, tumbado en la mesa; en la ventana de medida, apoyado en la ampolla, delante de la pantalla
const CAL_D=new THREE.Group();TUG.add(CAL_D);
// sus escalas, con las rayas y las cifras de cua_esc.js: se leen también de lado, y la tinta oscurece el metal en vez de aclararlo; y el acero no se quema al reflejar una ventana
{const q=k=>MATS.find(m=>m.userData.o.id===k),pon=(k,f)=>{const m=q(k),o=m.userData.o;o.rad=CUESR;if(f){o.head=CUESC.replace('float gI=0.;','')+STH(k==='s1b'?'1.00':'0.90');o.frag=f;o.end='if(uFr>.5)gI=1.-pow(1.-min(gI,1.),2.2);'+STE+'else{'+CUESM+'}';m.userData.u.tD=uE.tD}};for(const k of['s1','s0.9','s0.72'])pon(k);
 pon('s1b',`{vec2 p=vOP.xy*1000.;ePx(p);if(vON.z>.7&&p.y>-.01){float r=max(.058,.50*eF.x),t=max(eP(p.x,1.,r,.10)*eH(p.y,2.2),max(eP(p.x,5.,r,.05)*eH(p.y,3.),eP(p.x,10.,r*1.12,.03)*eH(p.y,3.8)))*step(-.2,p.x)*step(p.x,150.2);const float HS=2.9;float k=floor(p.x/10.+.5),a=uSl-${CALR.g.toFixed(1)},b=uSl+${CALR.sw.toFixed(1)};
 gI=max(t,max(step(-.5,k)*step(k,15.5)*eN(vec2(p.x-10.*k,p.y-4.5),k,HS),eU(vec2(p.x-154.,p.y-4.6),2.6)));
 gS=max(.40*(1.-smoothstep(0.,1.7,${CALR.h.toFixed(1)}-p.y))*step(a,p.x)*step(p.x,b+1.),.42*(1.-smoothstep(0.,2.2,p.x-b))*step(b,p.x));}}`);
 pon('s0.9v',`{vec2 p=vOP.xy*1000.;ePx(p);float y=-p.y;if(vON.z>.7&&y>-.02&&y<${CALR.vh.toFixed(1)}){float i=floor(p.x/.95+.5),on=step(-.5,i)*step(i,20.5),ev=1.-step(.5,mod(i,2.)),ten=1.-step(.5,mod(i,10.)),t=mix(.10,eT(abs(p.x-i*.95),max(.055,.50*eF.x),eF.x),clamp((.95/eF.x-1.7)*.7,0.,1.))*on*eH(y,1.9+.7*ev+.4*ten),j=floor(p.x/1.9),n=0.;
 for(int e=0;e<2;e++){float q=j+float(e);n=max(n,step(-.5,q)*step(q,10.5)*eN(vec2(p.x-q*1.9,p.y+5.35),q,1.75));}gI=max(t,n);}}`)}
FOCO.rs=.038;FOCO.br=.15;FOCO.at=()=>V3(0,0,.0480).applyMatrix4(TUG.matrixWorld);

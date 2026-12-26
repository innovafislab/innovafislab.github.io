/* ================= el tubo en su soporte ================= */
const HOL=new THREE.Group();SC.add(HOL);const HOB=new Body(HOL);soporteES(HOB);
// TUG: el marco del tubo, con z a lo largo de su eje desde el centro de la ampolla; tiembla con un golpe en la mesa
const TUG=new THREE.Group();HOL.add(TUG);TUG.applyMatrix4(ESM);const TUB=tuboED(TUG);
/* ================= la fuente y los cables ================= */
const FUE=fuenteEB(SC),ponL=(k,l=LAD[k])=>{for(const [g,q] of[[HOL,l.hol],[FUE.g,l.fue]]){g.position.set(q[0],0,q[1]);g.rotation.y=q[2];g.updateMatrixWorld(true)}};ponL('S');
// Los cables, tendidos para cada disposición: del soporte, por detrás, y por el hueco que queda junto a la fuente, hasta su frente
const CBS={},CBC={S:{},T:{}};let CBV=CBC.S;{const D=new Body(FUE.g),f=(k,c,a)=>clavA(D,FUE.sk(k),c,a),t=(k,c)=>clavRec(HOB,esB(k),c),n1=f('f1','k',-74),n2=f('f2','k',-74),az=f('n','b',-66),ro=f('p','r',-52),ti=f('t','y',-108),t2=clavA(D,az.m,'y',-96),F3=t('F3','k'),F4=t('F4','k'),C5=t('C5','b'),A1=t('A1','r');HOB.done();D.done();
 for(const k of['S','T']){ponL(k);const F=FUE.g.matrixWorld.clone(),T=HOL.matrixWorld.clone(),m=e=>enMar(F,e),h=e=>enMar(T,e),H=[],B=new Body(SC),C=CBC[k],r={r:.0019},P=(n,a,z,v,mt,o)=>{C[n]=cuTub(B,cuCab(a,z,v,Object.assign({},r,o),H),mt)},S=k==='S';
  P('ti',m(ti),m(t2),[[-.050,-.016],[-.026,-.006],[-.008,-.012]],M.yel,{k:.010});
  P('ro',h(A1),m(ro),S?[[.216,-.074],[.182,-.090],[.136,-.085],[.098,-.058],[.068,-.027],[.040,-.006]]:[[.158,-.076],[.127,-.082],[.093,-.062],[.066,-.030],[.040,-.006]],M.red);
  P('az',h(C5),m(az),S?[[.180,-.083],[.144,-.080],[.110,-.054],[.080,-.020],[.052,.006],[.022,.008]]:[[.122,-.061],[.099,-.050],[.077,-.021],[.052,.004],[.022,.008]],M.blu);
  P('n2',h(F4),m(n2),S?[[.178,-.076],[.148,-.071],[.118,-.046],[.090,-.011],[.060,.018],[.006,.026],[-.050,.010]]:[[.117,-.055],[.104,-.040],[.087,-.011],[.060,.018],[.006,.026],[-.050,.010]],M.cab);
  P('n1',h(F3),m(n1),S?[[.179,-.069],[.152,-.062],[.126,-.038],[.100,-.003],[.068,.030],[.006,.040],[-.068,.022]]:[[.116,-.050],[.109,-.030],[.097,-.001],[.068,.030],[.006,.040],[-.068,.022]],M.cab);
  {const q=mul(F,FUE.red),p=V3(0,0,.05).applyMatrix4(q);cuCabRed(B,q,[[p.x-.02,-.300],[p.x-.03,-.360]])}B.done();sinTocar(B);B.g.visible=false;CBS[k]=B}ponL('S')}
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

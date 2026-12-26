paredLab(); // la pared de azulejo, la del motor (amp_lad.js); a los lados y por detrás, el laboratorio
/* ================= irradiación solar: el montaje ================= */
/* ----- foco, con su cable y su interruptor. La bombilla, a la altura del centro de las células ----- */
const HC=DIS.t+CEL.y0+(CEL.b0+CEL.b1)/2,FCO=focoL(SC,{h:HC,t:0,hv:.292,a:.30}),SWI=interr(SC),HL_=haz(SC,{L:['n',130]},{r:.0030}),HR=haz(SC,{N:['n',190]},{r:.0030});
LUZF.at=()=>{const m=FCO.boca();return [V3(0,0,-.0310).applyMatrix4(m),rumbo(m,0,0,1)]};LUZF.boca=()=>[V3(0,0,-.0004).applyMatrix4(FCO.boca()),.0975];LUZF.fuera=[FCO.B,FCO.P,FCO.Q];LUZF.E=200;LUZF.amb=.0015;
const RES=LUZF.halo=HALO(LUZF.at);
/* ----- regla, y lo que se desliza junto a ella (CAR): el disco graduado con la célula encima ----- */
const RGL=new THREE.Group();SC.add(RGL);const RGB_=reglaUM(RGL),CAR=new THREE.Group();SC.add(CAR);const DSC=discoG(CAR),CELU=celulaS(CAR);CELU.g.position.y=DIS.t;
/* ----- polímetro y fotómetro ----- */
const POL=polimetro({k:'pol',col:'am',pos:'DCV2'}),LXO=luxometro('lux');
const TAPA=[{y:DIS.t,R:DIS.R,c:()=>[CAR.position.x,CAR.position.z]}],CBV=sombraH(haz(SC,{r:['r',150],k:['k',150]},{mov:true}),CABR,TAPA),CBS=sombraH(haz(SC,{s:['k',120]},{r:.0019,mov:true}),.0019,TAPA);
// clavijas del polímetro: los cables salen por la derecha (S) o, en vertical, por la izquierda (T), por donde queda la célula
const PCL=Object.fromEntries([['S',-8,-58],['T',-124,-172]].map(([k,v,c])=>{const g=new THREE.Group();POL.g.add(g);const B=new Cuerpo(g),f=(j,q,a)=>clav(B,mul(POL.F,MX(PO.J[j],PO.ys,PO.zj)),q,a),o={g,B,V:f('V','r',v),COM:f('COM','k',c)};B.done();return [k,o]}));
const rotL=s=>typeof LNG==='undefined'?s:{toString:()=>LNG.d(s)}; // rótulo de la mesa, en el idioma en que está la app
const RT={pol:mesaT(0,0,0,rotL('TENSIÓN'),rotL('de la célula'),.118),lux:mesaT(0,0,0,rotL('FOTÓMETRO'),rotL('lux o pies-candela'),.118)};
paredSuave(.42,.085);mesaSuave();
/* ----- lo que se mueve ----- */
movil(CAR,LXO.S.g,SWI.c,CBV.B.g,CBS.B.g);mueven();LUZF.viv={mov:[CELU.B,DSC.B,LXO.S.B,CBV.B,CBS.B],rec:()=>RECT(),cil:()=>{const p=CAR.position,y=DIS.t;return [[p.x,p.z,BAR.R,y,y+BAR.hc],[p.x,p.z,BAR.Rc,y+BAR.hc,y+BAR.h],[p.x,p.z,.0050,y+BAR.h,y+CEL.y0]]}};
/* ----- en la pared: lo que hace la luz del Sol en un papel, según el tiempo que le da ----- */
const CIAS=cianosM(muroG());

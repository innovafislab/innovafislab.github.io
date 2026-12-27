paredLab(); // la pared de azulejo, la del motor (amp_lad.js); a los lados y por detrás, el laboratorio
/* ================= efecto invernadero: el montaje ================= */
/* ----- los dos frascos, con su tapón y su termómetro ----- */
const YTP=FRA.H-.0095,YBU=.1120,FRS=[['A',(x,w,h)=>aMano(x,'AIRE',5.6,7.0,11.8,{e:.5})],['C',(x,w,h)=>aMano(x,'CO2',6.4,6.0,12.6,{sub:true,e:.6})]].map(([id,t],i)=>{const g=new THREE.Group();SC.add(g);const f=frasco(g,{id,t}),T=taponT(g,{yb:YBU});T.g.position.y=YTP;T.g.rotation.set(i?-.010:.008,0,i?.012:-.010);return {id,g,f,T}}); // YTP: a qué altura queda la cara de abajo del tapón; YBU: lo que asoma el termómetro por debajo de él
const [FA,FC]=FRS,ESP=espumaF(FC.g,FRA.RI-.0006,FRA.Y0+.0008),POS=posoF(FC.g,FRA.RI-.0010,FRA.Y0+.0018);
/* ----- foco, con su cable y su interruptor ----- */
const FCO=focoL(SC,{h:.138,t:.12,hv:.235}),SWI=interr(SC),HL_=haz(SC,{L:['n',130]},{r:.0030,mov:true}),HR=haz(SC,{N:['n',190]},{r:.0030});
LUZF.at=()=>{const m=FCO.boca();return [V3(0,0,-.0310).applyMatrix4(m),rumbo(m,0,0,1)]};LUZF.boca=()=>[V3(0,0,-.0004).applyMatrix4(FCO.boca()),.0975];LUZF.fuera=[FCO.B,FCO.P,FCO.Q];LUZF.TB=FRS.map(f=>()=>[f.g.position.x,f.g.position.z,FRA.R,.160]);
const RES=LUZF.halo=HALO(LUZF.at);
/* ----- bicarbonato, vinagre y cronómetro ----- */
const PET=placaP(SC),CUC=cucharilla(SC);
const PRO=probeta(SC,{ri:.0056,ro:.0068,rb:.0170,h:.1370,vol:10,mb:mat('#2b569b',.40,0,{grain:.00001,gs:.02,cloud:.15,id:'prb'}),es:{p:[.2,1,1],l:[2.4,4.2,4.2],n:1,H:2.7,x0:-1.6,xn:-4.4,g:.075,an:1.3},agua:{col:'#dfcc86',per:.016}}),VIN=liqT(PRO.g,.0055),CHO=jet(SC,{n:44,ord:1.7,ond:.5,col:'#eadfb4'}),POL=polvoC(SC);CHO.visible=false;PRO.set(10);PRO.g.traverse(q=>{if(q.material)neutro(q.material)});
const GR=new THREE.Group();SC.add(GR);const CRO=cronoA(GR,MX(0,0,0));
/* ----- lo que se mueve ----- */
paredSuave(.55,.075);mesaSuave();movil(SWI.c);mueven();const MOV=[FA.f.B,FC.f.B,FA.T.B,FC.T.B,FA.T.ter.B,FC.T.ter.B,FCO.B,FCO.P,FCO.Q,CUC.B,CUC.Q,PRO.B,HL_.B]; // MOV: lo que cambia de sitio en las animaciones
/* ----- en la pared: la misma idea, a escala de la Tierra ----- */
const PIZA=pizarronM(muroG(),dibTierra);

/* ================= disposición ================= */
// Las piezas están en met_bano.js. Sitio del termómetro digital: [x, z, giro]; en el móvil, de pie, delante y a la derecha: así no tapa el soporte y se lee mejor; w: por dónde va el cable de la sonda, desde el mango hasta la caja: lo que se aparta de la recta que los une, [fracción, x, y, z]
const LAY={S:{d:[.1120,.0560,-.20],w:[[.10,.004,.052,.002],[.34,.016,.090,.004],[.62,.018,.066,.004],[.86,.006,.028,-.010]]},
 T:{d:[.0720,.2250,-.20],w:[[.10,.004,.052,.002],[.34,.018,.092,.004],[.62,.024,.070,.004],[.86,.008,.030,-.010]]}};
const CBN=mat('#191b1d',.46,0,{grain:.000012,gs:.010,cloud:.14,dust:.05,id:'cbn'}),CAB={};
for(const k in LAY){const [x,z,g]=LAY[k].d,Y=V3(0,1,0),e=DIC.clone().applyAxisAngle(Y,g).add(V3(x,0,z)),u=DIP.clone().applyAxisAngle(Y,g),a=SOC,e1=e.clone().addScaledVector(u,.026),B=new Body(SC),P=[[a.x,a.y-.006,a.z],[a.x,a.y+.012,a.z]];for(const [f,dx,dy,dz] of LAY[k].w){const p=a.clone().lerp(e1,f);P.push([p.x+dx,p.y+dy,p.z+dz])}P.push([e1.x,e1.y,e1.z],[e.x,e.y,e.z]);cableAt(B,P,CBN,.0019,{lados:12});B.done();CAB[k]=B}
/* ================= lo que se mueve ================= */
movil(TKN,TKL,TKI);mesaSuave();

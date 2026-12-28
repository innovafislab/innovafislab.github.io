/* ================= lo que hace falta para saber cuánto calor da el mechero: balanza, cronómetro y encendedor ================= */
const BAL=balL(SC),GRC=new THREE.Group();SC.add(GRC);const MVC=movs(),CRO=cronoT(GRC,MVC,0); // MVC: los tres pulsadores del cronómetro (marcha, a cero y modo)
/* ----- encendedor de gas, el amarillo del laboratorio: 24,5 × 11,5 mm y 78 mm de alto. Origen: el centro de su base; de pie, la llama sale de ENB ----- */
const GEN=new THREE.Group();SC.add(GEN);const ENC=new Body(GEN),ENB=V3(-.0054,.0752,0);
{const B=ENC,E={
  // plástico amarillo, algo transparente: los cantos, más oscuros; dentro, el tabique, el tubo y el gas, que llega hasta media altura
  ama:mat('#f0c60c',.20,0,{cloud:.10,scr:.30,dust:.015,id:'en1',frag:'{vec3 q=vOP*1000.;float c=abs(dot(normalize(vViewPosition),normalize(vNormal))),l=smoothstep(33.4,32.6,q.y),f=step(.6,abs(vON.z));diffuseColor.rgb*=mix(vec3(.62,.54,.42),vec3(1.06,1.05,1.),smoothstep(.10,.80,c));diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.02,1.03,1.10),vec3(.93,.89,.62),l)*(1.-.34*smoothstep(1.0,.35,abs(q.x-1.2))*step(4.,q.y))*(1.-.22*smoothstep(.75,.25,abs(q.x+5.2))*step(3.,q.y))*(1.-.30*smoothstep(.5,.0,abs(q.y-33.)-.15)),f);diffuseColor.rgb*=1.-.35*smoothstep(4.2,2.2,q.y);}'}),
  neg:mat('#1b1b1d',.42,0,{grain:.000010,gs:.010,cloud:.15,scr:.25,dust:.03,id:'en2'}),cro:mat('#cfd0d0',.17,.96,{cloud:.16,scr:.40,dust:.02,id:'en3'}),rue:mat('#6f6b66',.45,.85,{cloud:.30,scr:.20,id:'en4'}),hue:mat('#0a0a0b',.9,0,{id:'en5'})};
 B.add(rbox(.0245,.0560,.0115,.0042,.010,4),E.ama,MX(0,.0280,0)).add(rbox(.0243,.0070,.0113,.0026,.008,3),E.neg,MX(0,.0588,0));
 // capuchón cromado, con el agujero de la llama y las ranuras del aire
 B.add(rbox(.0122,.0150,.0108,.0014,.004,3),E.cro,MX(-.0054,.0680,0)).add(ring(.0024,.0040,.0752,.0757,.0002,30),E.cro,MX(-.0054,0,0)).add(cyl(.0026,.0750,.07535,.0001,26),E.hue,MX(-.0054,0,0));
 for(const s of[-1,1])for(const x of[-.0084,-.0054,-.0024])B.add(rbox(.0011,.0046,.0003,.0001,.01),E.hue,MX(x,.0692,s*.00542));for(const y of[.0668,.0694,.0720])B.add(rbox(.0003,.0010,.0056,.0001,.01),E.hue,MX(-.01152,y,0));
 // rueda de la chispa, entre las dos orejas del capuchón, y pulsador del gas
 for(const s of[-1,1])B.add(cyl(.0040,-.0012,.0012,.0003,40,{mod:KN(26,.10),r0:.0030}),E.cro,mul(MX(.0044,.0700,s*.0032),AZ)).add(rbox(.0030,.0092,.0008,.0003,.01),E.cro,MX(.0022,.0668,s*.0050));
 B.add(cyl(.0034,-.0019,.0019,.0002,36,{mod:KN(30,.05),r0:.0028}),E.rue,mul(MX(.0044,.0700,0),AZ)).add(rbox(.0064,.0026,.0084,.0011,.006,3),E.neg,MX(.0094,.0650,0,0,0,-.16));
 B.done()}
// su llama, con la misma forma que la del mechero, al aire y más pequeña
const LLE=new THREE.Mesh(LLG.geometry,LLM.clone());LLE.material.uniforms.tN.value=NOISE;LLE.material.uniforms.uS.value=0;LLE.material.uniforms.uZ.value=.62;LLE.layers.set(6);LLE.renderOrder=8;LLE.frustumCulled=false;LLE.visible=false;LLE.userData.noFit=LLE.userData.noFis=true;LLE.raycast=()=>{};SC.add(LLE);
for(const g of[BAL.g,GRC,GEN,GBQ])g.userData.noFit=true; // caben en el encuadre del motor, el medidor y el osciloscopio, que no se achica por ellos

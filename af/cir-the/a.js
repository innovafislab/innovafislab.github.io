/* ================= el montaje de la ficha ================= */
// Una fuente de continua, seis resistencias en la placa de inserción y un polímetro que mide, uno detrás de otro, las resistencias, la tensión de la fuente, la tensión en vacío, la corriente de cortocircuito y la resistencia del circuito sin la fuente. Las resistencias que no están puestas esperan en la hoja, cada una en su sitio del dibujo
/* ----- fuente universal: su salida de continua ----- */
const SRC=fuente({k:'src',cl:{p:['r',-22],n:['b',-58]}});SRC.A.pon(1);SRC.V.d.position.z=.0008; // el disco donde se toca la escala, pegado al panel: así se elige el número que se ve
/* ----- polímetro. La clavija amarilla va suelta: pasa del borne de tensiones al de miliamperios ----- */
const VM=polimetro({k:'vm',col:'na',pos:'OHM20k',cl:{COM:['k',-112]}});
const CLA=(()=>{const g=new THREE.Group();VM.g.add(g);const B=new Cuerpo(g),e=clav(B,VM.J('V'),'y',-100),n=rumbo(VM.F,0,0,1),l=VM.J('mA').elements[12]-VM.J('V').elements[12];espiga(B,VM.J('V'));B.done();return {B,g,u:0,s:0,pon(u){this.u=u;const s=this.s=ease(cl((u-.25)/.5,0,1)),k=u<=0||u>=1?0:Math.min(1,u/.25,(1-u)/.25);g.position.set(l*s,n.y*.058*k,n.z*.058*k);g.updateMatrixWorld(true)},sal:()=>({p:e.p.clone().applyMatrix4(g.matrixWorld),d:e.d.clone().transformDirection(g.matrixWorld),c:'y'})}})();
/* ----- placa, hoja y resistencias ----- */
const PLA=rdPlaca('pla'),HOJ=hojaTh('hoj',.148),RES=new Resis(6),RR=[0,1,2,3,4,5].map(i=>{RES.pinta(i,1000);return rdResis(RES,i)});
/* ----- las pinzas: roja y azul, de la fuente; amarilla y negra, del polímetro. Y el cable corto que sustituye a la fuente ----- */
const PZ={r:rdPinza('r',()=>cable('R')),b:rdPinza('b',()=>cable('B')),y:rdPinza('y',()=>cable('Y')),k:rdPinza('k',()=>cable('K'))};
const PUE=(()=>{const a=rdA(RDN.w),b=rdA(33),B=new Pieza(null,{mov:true}),g=B.g,s=a.distanceTo(b)/2;rdPu(B,MX(0,-.0062,0),s,COCV.g);B.done();const x=b.clone().sub(a).normalize(),y=V3(0,1,0),m=new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a.add(b).multiplyScalar(.5).setY(PI.H+.0062));return {B,g,cur:{p:V3(),q:new THREE.Quaternion(),s:0},pon(P){this.cur=P;g.position.copy(P.p);g.quaternion.copy(P.q);g.updateMatrixWorld(true)},en:W=>rdPo(mul(W,m)),me:(x,z,a)=>rdPo(mul(MX(x,.0009,z,0,a),MX(0,0,0,-(Math.PI/2-.02))))}})();
/* ================= los cables ================= */
const HF=hazC(SC,{R:['or',90],B:['oa',90]},{r:.0017,mov:true}),HM=hazC(SC,{Y:['oy',90],K:['on',90]},{r:.0017,mov:true}),HN=haz(SC,{N:['n',170]},{r:.0032});
/* ================= la corriente y los nudos (vista añadida) ================= */
const NUD=rdNudos(PLA,{r:1}),COF=corrientes(HF,['R','B'],{r:.0017}),COM_=corrientes(HM,['Y','K'],{r:.0017}),HR={c:{}},COR=corrientes(HR,['1','2','3','4','5','6'],{r:PIHR});
for(const k in COR.L){const m=COR.L[k].m;m.fragmentShader=m.fragmentShader.replace('vec4(1.,.97,.80,a*uA)','vec4(1.,.60,.06,min(1.,a*uA*1.3))');m.uniforms.uE.value=.00030} // en las patillas, de metal claro, el destello va en naranja
/* ================= lo que se mueve ================= */
mueven();

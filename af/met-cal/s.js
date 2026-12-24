/* ================= los sonidos de la práctica ================= */
// El transformador de la fuente zumba muy bajo, algo más cuando da corriente. El hielo choca con el vidrio al caer y cruje mientras se funde; el agitador tintinea en el vaso; y suenan la clavija, los mandos, el vaso al dejarlo en la balanza, la tapa y el cronómetro
const pFu=()=>SRC.cen(),pCa=()=>GK.position.clone().add(V3(0,.05,0)),pBa=()=>GB.position,pCr=()=>GR.position,R_=Math.random;
const sFu=SON.zumba(pFu,[1,.62,.34,.30,.12,.10,.05],{fc:700,s:.12}),sMv=SON.roce(pFu,{u:9,g:.05,f:2600}),sMa=SON.roce(pFu,{u:1.5,g:.05,f:2600});let nC=0,tA=0;
const vidri=(v,r,fc,t=0)=>SON.golpe('cristal',{v,r,fc,t,pos:pCa});
function sonar(dt){sFu.set(100,S.on?.0036+.0020*Math.min(1,D.I/1.8):0);if(cam('on',S.on))SON.golpe('rele',{v:.26,r:.8,pos:pFu});sMv.pon(S.U,dt);sMa.pon(S.A,dt);
 // echar el hielo
 const a=AN&&AN.k==='hielo'?AN:null,t=a?a.t:0,pasa=x=>t>=x&&tA<x;if(a){if(pasa(.03))SON.golpe('goma',{v:.06,r:1.7,pos:pCa});if(pasa(.12))SON.golpe('plastico',{v:.08,r:.8,pos:pBa});
  const c=a.cae||0,n=Math.min(5,c-nC);for(let i=0;i<n;i++){const k=Math.min(1,(nC+i)/45),q=i*.009+R_()*.006;if(R_()>k*.75)vidri((.05+.10*R_())*(1-.6*k),1.05+.55*R_(),5600-2600*k,q);else vidri((.03+.05*R_())*(1-.5*k),1.5+.5*R_(),3000,q)}nC=c;tA=t;
  if(t>3.28&&!a.v1){a.v1=1;SON.golpe('cristal',{v:.075,r:.80,fc:3600,pos:pBa});SON.golpe('metal',{v:.045,r:.75,fc:2600,pos:pBa})}if(t>3.50&&!a.v2){a.v2=1;SON.golpe('goma',{v:.15,r:1.25,pos:pCa});vidri(.05,1.3,3800,.01)}}else nC=tA=0;
 // clavija, vaso nuevo de hielo y cronómetro
 const q=cam('quita',!!AN&&(AN.k==='quita'||AN.k==='saca')&&!AN.esp);if(q&&!q[0])SON.golpe('plastico',{v:.16,r:1.05,pos:pFu});const f=cam('f',S.f),zz=cam('z',S.z);if(f&&S.f===2&&f[0]===1||zz&&!S.z&&S.f===2){SON.golpe('plastico',{v:.22,r:.85,pos:pFu});SON.golpe('metal',{v:.05,r:1.5,t:.008,pos:pFu})}if(f&&S.f===0){SON.golpe('cristal',{v:.08,r:.78,fc:3600,pos:pBa});for(let i=0;i<5;i++)SON.golpe('cristal',{v:.025+.035*R_(),r:1.25+.5*R_(),t:.02+.07*R_(),fc:4800,pos:pBa})}
 if(cam('emp',EMP>0)&&EMP>0)SON.golpe('cristal',{v:.035,r:1.1,fc:2600,pos:pBa});
 const r=cam('run',S.run);if(r&&!(f&&S.f===0))SON.crono(pCr);
 // agitador: toca el vidrio dos veces por vuelta; con hielo, más apagado
 const g=cam('ag',Math.floor(AGI.f/Math.PI));if(g&&AGI.a>.3){vidri((.055+.060*R_())*AGI.a,1.22+.22*R_(),S.i>.02?3000:6500);if(S.i<S.m*.0008&&R_()<.45)SON.gota({r:.0017,v:.05,p:.8,fc:2600,pos:pCa})}
 // el hielo cruje, sobre todo recién echado, que está más frío
 if(S.f>0&&S.i>.004&&S.vel>0&&!a&&R_()<dt*(S.Ti<-.4?1.1:.13))vidri(.028+.055*R_()*R_(),1.9+1.5*R_(),4600);
 if(cam('d1',S.d1))SON.golpe('salto',{v:.30,pos:()=>PA.g.position});if(cam('d2',S.d2))SON.golpe('salto',{v:.30,pos:()=>PV.g.position})}
//@@FILE ../common/met_voz.js

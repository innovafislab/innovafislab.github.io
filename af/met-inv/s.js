/* ================= los sonidos de la práctica ================= */
// El interruptor salta; la chapa de la pantalla cruje al calentarse y al enfriarse; la mezcla burbujea mientras hay reacción; y suenan el tapón de goma, la cucharilla en la placa, el polvo al caer, el vinagre, la probeta, los frascos y el trípode al deslizarse por la mesa, y el cronómetro
const pFc=()=>cen(FCO.G,.12),pCo=()=>cen(FC.g,.03),pTa=()=>FC.T.g.getWorldPosition(V3()),pPl=()=>PET.g.position,pIn=()=>SWI.g.position,pCr=()=>GR.position,R_=Math.random;
const sFi=SON.soplo(pCo,{f:6800,q:.55,bl:true,s:.05}),sF2=SON.soplo(pCo,{f:2600,q:.7,bl:true,s:.05}),sPo=SON.soplo(pCo,{f:5200,q:.6,bl:true,s:.02}),sVi=SON.agua(pCo,{g1:6}),sTr=SON.roce(pFc,{u:1.1,g:.075,f:900,q:.8}),sFr=SON.roce(pCo,{u:1.1,g:.045,f:2300,q:1});let tA=0,kA='';
const gom=(v,r)=>SON.golpe('goma',{v,r,pos:pTa}),vid=(v,r,fc=5200,p=pCo,t=0)=>SON.golpe('cristal',{v,r,fc,t,pos:p}),mesa_=()=>{gom(.16,1.15);vid(.05,1.55,3600,pTa,.012);vid(.03,1.7,3600,pTa,.075)};
function sonar(dt){const a=AN&&!AN.esp?AN:null,t=a?a.t:0;if(!a||a.k!==kA||t<tA){if(a&&a.k!==kA||!a)tA=-1}kA=a?a.k:'';const en=x=>a&&t>=x&&tA<x;
 // la reacción
 const q=S.f===1?S.q:a&&a.k==='prep'&&a.r?1:0,w=Math.min(1,q*1.15)*(REA<.5?REA*2:1);sFi.set(.050*Math.pow(w,1.2),6800);sF2.set(.016*Math.pow(w,1.4),2600);
 {let n=w*2.6+(q>.004?.10:0);while(n>0){if(R_()<n)SON.gota({r:.0005+.0006*R_()*R_(),v:.035+.07*R_()*w,p:1,fc:9000,t:R_()*.04,pos:pCo});n--}}
 if(a){if(a.k==='prep'){if(en(.02)){gom(.11,1.9);SON.golpe('corcho',{v:.10,r:.72,pos:pTa})}if(en(.10))vid(.05,1.25,4200);if(en(1.42))mesa_();
   if(en(1.30)){SON.golpe('metal',{v:.035,r:1.55,pos:pPl});vid(.03,1.5,5200,pPl)}if(en(3.42)){SON.golpe('metal',{v:.075,r:1.35,pos:pPl});vid(.05,1.45,5200,pPl,.006);vid(.02,1.6,5200,pPl,.09)}if(en(2.99))SON.golpe('plastico',{v:.05,r:.95,pos:()=>PRO.g.position});if(en(6.02)){SON.golpe('plastico',{v:.13,r:.92,pos:()=>PRO.g.position});vid(.025,2.1,6000,()=>PRO.g.position)}
   for(let i=0;i<3;i++)if(t>2.30&&t<2.75&&R_()<.35)SON.golpe('dedo',{v:.03+.03*R_(),r:2.4+R_(),fc:7000,pos:pCo})}
  if(a.k==='gira'){const p=()=>FRS[a.i].T.g.getWorldPosition(V3());if(en(.04))SON.golpe('goma',{v:.05,r:1.5,pos:p});if(en(.46)){SON.golpe('goma',{v:.06,r:1.3,pos:p});vid(.018,1.7,3600,p,.01)}if(en(.88))SON.golpe('goma',{v:.07,r:1.7,pos:p})}
  if(a.k==='cuch'){if(en(.03)){SON.golpe('metal',{v:.035,r:1.55,pos:pPl});vid(.025,1.5,5200,pPl)}if(en(1.08)){SON.golpe('metal',{v:.070,r:1.35,pos:pPl});vid(.045,1.45,5200,pPl,.006);vid(.02,1.6,5200,pPl,.09)}}
  if(a.k==='prob'){if(en(.03))SON.golpe('plastico',{v:.05,r:.95,pos:()=>PRO.g.position});if(en(1.20)){SON.golpe('plastico',{v:.12,r:.92,pos:()=>PRO.g.position});vid(.022,2.1,6000,()=>PRO.g.position)}}
  if(a.k==='tapa'){if(en(.03)){gom(.06,1.3);vid(.03,1.7,3600,pTa)}if(en(1.14)){gom(.20,1.55);gom(.09,2.2);vid(.06,1.1,3000)}}
  if(a.k==='salta'){if(en(.09)){SON.golpe('corcho',{v:.42,r:.62,pos:pTa});vid(.06,1.0,3000);SON.golpe('salpica',{v:.10,r:.8,pos:pTa})}if(en(1.42))mesa_()}
  if(a.k==='apaga'||a.k==='junta'){const e=a.k==='apaga'?2.15:1.45;if(en(e)){vid(.055,1.0,3400,pCo);vid(.05,1.06,3400,()=>FA.g.position,.05)}if(en(a.k==='apaga'?1.60:1.35)){SON.golpe('mesa',{v:.16,r:.9,pos:pFc});SON.golpe('metal',{v:.03,r:.8,fc:2400,pos:pFc,t:.01})}}}
 sPo.set(a&&a.k==='prep'&&t>2.14&&t<2.62?.018:0,5200);sVi.set(a&&a.k==='prep'&&t>TPR.v0+.12&&t<TPR.v1+.06?{Q:11,v:1.9,L:.19,a:.015,k:1.7}:{Q:0});
 sTr.pon(sst(0,.72,UA),dt);sFr.pon(sst(.45,1,UA),dt);tA=a?t:-1;
 // interruptor y cronómetro
 const o=cam('on',S.on);if(o)SON.golpe('salto',{v:.42,r:1.02,pos:pIn});const r=cam('run',S.run);if(r&&!(S.f===0))SON.crono(pCr);else if(o&&!S.on&&S.f===4&&S.t<.4)SON.crono(pCr);
 // la chapa, que se dilata y se contrae
 const c=S.f===3?Math.exp(-S.t/420):S.f===4?Math.exp(-S.t/260):0;if(S.vel&&c>.02&&R_()<dt*.42*c)SON.golpe('metal',{v:.022+.055*R_()*R_(),r:1.7+1.2*R_(),fc:7500,pos:pFc})}
//@@FILE ../common/met_voz.js

/* ================= los sonidos de la práctica ================= */
// El diapasón suena con su frecuencia de verdad; los dos grandes, a la vez, dan los batidos. A cámara lenta no se oyen
const pDi=()=>S.t?V3(GF.position.x,.15,GF.position.z):V3(GF.position.x,.12,GF.position.z),pBs=i=>()=>WR[i].clone().add(GBA.position).applyMatrix4(GF.matrixWorld),tDi=SON.tonos(pDi,3,{sf:.01,s:.012}),sPe=SON.roce(pDi,{u:.5,g:.09,f:2300,q:1.8}),sCa=SON.roce(()=>CAL_T.position,{u:60,g:.05,f:2400});let c2=0;
function sonar(dt){const l=AUGON,f=S.t?[fA()*D.fj,fB()*D.fj]:[base(),0];c2*=Math.exp(-dt/.09);
 if(cam('gol',D.gol||0)){SON.golpe('goma',{v:.34,r:1.5,pos:pDi});c2=1;if(S.t)SON.golpe('madera',{v:.10,r:.6,pos:pDi})}
 tDi.set(l?[null,null,null]:[[f[0],.23*amp(D.a)*(S.t?.62:1)],S.t?[f[1],.15*amp(D.b)]:null,[f[0]*6.27,.032*c2*Math.max(amp(D.a),amp(D.b))]]);
 const m=D.seg.length?(D.seg[0].fin?2:1):0,a=cam('mz',m);if(a&&!m&&a[0]===2)SON.golpe('madera',{v:.16,r:1.2,pos:()=>MAZ.position});
 // el diapasón que se quita entra en su taladro y el nuevo, en el soporte
 const k=D.mv>.31?1:D.mv>0?2:0,b=cam('mv',k);if(b){if(k===2)SON.golpe('madera',{v:.24,r:1.05,pos:pBs(D.oi)});else if(!k&&b[0])SON.golpe('metal',{v:.16,r:.8,pos:pDi})}
 sPe.pon(S.t?S.w*LAB.La:0,dt);sCa.pon(MED.on?S.q:0,dt);{const o=MED.on&&S.q<=bmm()+1e-6;if(cam('cl',o)&&o)SON.golpe('metal',{v:.10,r:1.25,pos:pDi})}
 if(cam('rec',!!D.rec)&&D.rec)SON.golpe('clic',{v:.16,r:.85,pos:()=>LPT.position})}

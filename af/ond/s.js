/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// El diapasón suena con su frecuencia de verdad; los dos grandes, a la vez, dan los batidos. A cámara lenta no se oyen
const pDi=()=>S.t?V3(GF.position.x,.15,GF.position.z):V3(GF.position.x,.12,GF.position.z),pBs=i=>()=>WR[i].clone().add(GBA.position).applyMatrix4(GF.matrixWorld),tDi=SON.tonos(pDi,3,{sf:.01,s:.012});let c2=0;
function sonar(dt){const l=AUGON,f=S.t?[fA()*D.fj,fB()*D.fj]:[base(),0];c2*=Math.exp(-dt/.09);
 if(cam('gol',D.gol||0)){SON.golpe('goma',{v:.34,r:1.5,pos:pDi});c2=1;if(S.t)SON.golpe('madera',{v:.10,r:.6,pos:pDi})}
 tDi.set(l?[null,null,null]:[[f[0],.23*amp(D.a)*(S.t?.62:1)],S.t?[f[1],.15*amp(D.b)]:null,[f[0]*6.27,.032*c2*Math.max(amp(D.a),amp(D.b))]]);
 const m=D.seg.length?(D.seg[0].fin?2:1):0,a=cam('mz',m);if(a&&!m&&a[0]===2)SON.golpe('madera',{v:.16,r:1.2,pos:()=>MAZ.position});
 // el diapasón que se quita entra en su taladro y el nuevo, en el soporte
 if(cam('eb',D.eb[1]))SON.golpe('madera',{v:.24,r:1.05,pos:pBs(D.eb[0])});if(cam('es',D.es))SON.golpe('tope',{v:.16,r:.8,pos:pDi});
 {const o=CM.dentro()&&S.q<=bmm()+1e-6;if(cam('cl',o)&&o)SON.golpe('tope',{v:.10,pos:pDi})}
 if(cam('rec',!!D.rec)&&D.rec)SON.golpe('boton',{v:.18,pos:()=>LPT.position})}

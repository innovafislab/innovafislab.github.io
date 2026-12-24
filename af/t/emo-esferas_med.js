// mide como un alumno: las diez tensiones de cada esfera y las diez del condensador esférico, leyendo las pantallas; ajusta y compara
require('./base.js')({p:'_emo-esferas.html',w:1100,h:700},async({p,ev,w,ok})=>{
 const fit=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n,sx=X.reduce((s,x)=>s+(x-mx)**2,0),sy=Y.reduce((s,y)=>s+(y-my)**2,0),xy=X.reduce((s,x,i)=>s+(x-mx)*(Y[i]-my),0),a=xy/sx;return {a,b:my-a*mx,r:xy/Math.sqrt(sx*sy)}},e0=8.854;
 for(let L=0;L<3;L++){if(L){await ev(()=>{sessionStorage.clear()});await p.reload({waitUntil:'load'})}
  await ev(()=>{const A=__app;window.lee=s=>{const q=String(s).split('|');const n=q[1].replace(/ /g,'0'),d=+q[2];return (q[0]==='-'?-1:1)*(+n)/(d<0?1:Math.pow(10,3-d))};window.mid=(V,k)=>{A.haz1('tierra');A.salta();A.setOn(1);k===2?A.setW(V):A.setV(V);A.quieta();const v2=k===2?(A.mide(),lee(A.MV2.L.s)):(A.mide(),+A.SAT.L.s/10);A.haz1(k===2?'tierra':'carga');A.salta();A.setOn(0);A.quieta();A.haz1('mide');A.salta();A.MV1.lee(A.Vya());return [v2,lee(A.MV1.L.s)]}});
  const out=[];for(const [k,n,Ct] of[[1,'6 cm',4*Math.PI*e0*.06],[0,'1 cm',4*Math.PI*e0*.01],[2,'II',4*Math.PI*e0*(.019*.062)/(.062-.019)]]){
   const R=await ev(async k=>{const A=__app;A.setPart(k===2?1:0);A.salta();if(k<2)A.setSel(k);A.MV1.ms=A.MV2.ms=1e-3;A.setD1(k===1?'DCV20':'DCV2');const o=[];for(let i=1;i<=10;i++){o.push(mid(k===2?100*i:i,k));await new Promise(r=>setTimeout(r,30))}return o},k);
   const X=R.map(q=>q[0]),Y=R.map(q=>Math.abs(q[1])),f=fit(X,Y),C=f.a*(k===2?1e4:10);out.push([n,'C='+C.toFixed(3)+' pF','teórica '+Ct.toFixed(2),'b='+f.b.toFixed(4)+' V','r='+f.r.toFixed(6)]);if(!L)console.log(n,JSON.stringify(R));ok(n+': C a menos de un 12 % de la teórica y r > 0,999',Math.abs(C/Ct-1)<.12&&f.r>.999,out[out.length-1])}}
});

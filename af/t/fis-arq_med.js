// Principio de Arquímedes (Física), medido como un alumno: D al nonio (0,05 mm), P y F a media división del dinamómetro (0,01 N), volúmenes a media división de la probeta (0,5 mL)
(()=>{const A=__app,D=A.D,HP=A.HP,g=9.81,st=t=>{T+=t;for(let i=0;i<t/.02;i++)A.paso(.02)},re=(v,d)=>Math.round(v/d)*d,med=v=>v.reduce((a,b)=>a+b)/v.length;let T=0;
const fit=(X,Y)=>{const n=X.length,mx=med(X),my=med(Y);let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}const a=s/sx,b=my-a*mx;let r2=0;for(let i=0;i<n;i++)r2+=(Y[i]-a*X[i]-b)**2;const q=Math.sqrt(r2/(n-2));return {a,b,ea:q/Math.sqrt(sx),eb:q*Math.sqrt(1/n+mx*mx/sx),r:s/Math.sqrt(sx*sy)}};
const lee=()=>+re(D.F,.01).toFixed(2),out={};
// parte 1
{const d=[],P=[],F=[];for(let i=0;i<4;i++){A.esfera(i);st(6);d.push(re(HP.D[i]*1000,.05));P.push(lee());A.sumerge();st(6);F.push(lee());A.sumerge();st(5)}
 const f=fit(P,F),m=med(d),eD=Math.hypot(.05,Math.sqrt(d.reduce((s,v)=>s+(v-m)**2,0)/12)),V=Math.PI/6*(m/1000)**3,ro=-f.b/g/V;out.p1={D:d.map(v=>+v.toFixed(2)),P,F,a:+f.a.toFixed(3),b:+f.b.toFixed(4),r:+f.r.toFixed(5),rho:+ro.toFixed(0),err:+(ro*Math.hypot(f.eb/f.b,3*eD/m)).toFixed(0),real:HP.rhoA}}
// parte 2
{A.setP(1);st(5);const V=[],F=[],v0=[];for(let n=0;n<=5;n++){A.setN(n);st(9);const a=re((D.y1-A.PR.yb)/A.PR.u,.5);A.sumerge();st(8);const b=re((D.y1-A.PR.yb)/A.PR.u,.5);v0.push([a,b]);V.push(b-a);F.push(lee());A.sumerge();st(6)}
 const f=fit(V.map(v=>v*1e-6),F),ro=f.a/g+1000;out.p2={v0,V,F,a:+f.a.toFixed(0),b:+f.b.toFixed(4),r:+f.r.toFixed(5),rho:+ro.toFixed(0),err:+Math.hypot(f.ea/g,10).toFixed(0),real:HP.rhoS}}
out.min=+(T/60).toFixed(1);return out})()

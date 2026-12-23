// circuito RLC de FAI: la práctica entera, medida como un alumno. Las lecturas salen de la señal dibujada en la pantalla, redondeadas a media rayita (0,1 cuadros)
require('./base.js')({p:'_fai-rlc.html',w:1440,h:860},async({p,U,ev,w,ok})=>{
 // señal que se ve, punto a punto, como en trazoOsc: altura en cuadros desde la línea de abajo de la pantalla
 const traza=()=>ev(()=>{const A=__app,S=A.S(),VD=[.05,.1,.2,.5][S.vd],TD=[10,20,50,100][S.td]*1e-6,q=A.CIR.q(A.valR()),xT=400-(6+S.ph)*50,g=()=>{let u=0;for(let j=0;j<6;j++)u+=Math.random();return (u-3)*1.4142*.002},o=[];for(let i=0;i<=760;i++){const t=(20+i-xT)/50*TD+q.tc,y=Math.round((221+150-(q.g(t)*A.CIR.Vg+g()+S.po)/VD*50)/2)*2;o.push([i/50,(421-y)/50])}return o});
 const red=v=>Math.round(v*10)/10,sua=(T,i)=>{let s=0,n=0;for(let k=-2;k<=2;k++)if(T[i+k]){s+=T[i+k][1];n++}return s/n};
 for(const c of['','123459','900010','246824','135795','864204'].filter(c=>!c||[1,3,7,9,1].reduce((t,k,i)=>t+k*+c[i],0)%10===+c[5])){
  await p.goto(U+(c?'?c='+c:''),{waitUntil:'load'});await p.waitForFunction(()=>window.__app);const H=await ev(()=>__app.HP);
  // parte A: resistencia con al menos seis máximos; el valor final, en mitad de la pantalla
  const RA=100;await ev(([R,V])=>{const A=__app;A.setB(R);A.setTd(1);A.setVd(2);A.setPo(Math.round((.6-V)*100)/100-.2);A.setPh(0)},[RA,H.V0]);let T=await traza();
  const mx=[];for(let i=6;i<T.length-6;i++){const v=sua(T,i);let m=true;for(let k=-14;k<=14;k++)if(T[i+k]&&sua(T,i+k)>v+1e-9)m=false;if(m&&(!mx.length||i-mx[mx.length-1]>30)&&v>1)mx.push(i)}
  const fin=red(T.slice(-60).reduce((s,q)=>s+q[1],0)/60),X=mx.slice(0,6).map(i=>red(T[i][0])),Vn=mx.slice(0,5).map(i=>(red(sua(T,i))-fin)*.2),Tm=(X[5]-X[0])/5*20;
  // recta ln V_n = B n + A, y ritmo de amortiguamiento
  const y=Vn.map(Math.log),n=5,sx=10,sy=y.reduce((a,b)=>a+b),sxx=30,sxy=y.reduce((a,b,i)=>a+i*b,0),B=(n*sxy-sx*sy)/(n*sxx-sx*sx),A0=(sy-B*sx)/n,s=Math.sqrt(y.reduce((a,b,i)=>a+(b-A0-B*i)**2,0)/(n-2)),eB=s*Math.sqrt(n/(n*sxx-sx*sx)),r=(n*sxy-sx*sy)/Math.sqrt((n*sxx-sx*sx)*(n*y.reduce((a,b)=>a+b*b,0)-sy*sy)),ga=-2*B/(Tm*1e-6),eT=.2*20*Math.SQRT2/5,eg=ga*Math.hypot(eB/B,eT/Tm),gt=(RA+H.RL+50)/.010;
  ok(`código ${c||'(ninguno)'}, parte A: T = ${Tm.toFixed(1)} µs; V_n = ${Vn.map(v=>v.toFixed(2)).join('  ')} V; r = ${r.toFixed(4)}; γ = ${(ga/1e3).toFixed(1)} ± ${(eg/1e3).toFixed(1)}; R_T/L = ${(gt/1e3).toFixed(1)} (10³ 1/s)`,mx.length>=6&&Math.abs(ga-gt)<2.2*Math.max(eg,.06*gt)&&Math.abs(Tm-2*Math.PI*Math.sqrt(.010*(H.CL*1e-9+20e-12))*1e6)<3);
  // parte B: se sube R de 50 en 50 hasta que no se ve que se pase; la zona del valor final, ampliada
  await ev(V=>{const A=__app;A.setVd(0);A.setPo(Math.round((.15-V)*100)/100)},H.V0);const pasa=async R=>{await ev(R=>__app.setB(R),R);T=await traza();const f=T.slice(-150).reduce((s,q)=>s+q[1],0)/150;let m=0;for(let i=20;i<T.length-150;i++)m=Math.max(m,[-3,-2,-1,0,1,2,3].reduce((s,k)=>s+T[i+k][1],0)/7-f);return m>.09};let R1=0,R2=0;for(let R=600;R<6000;R+=50){if(await pasa(R))R1=R;else{R2=R;break}}
  const Rc=(R1+R2)/2,Rt=2*Math.sqrt(.010/(H.CL*1e-9+20e-12))-H.RL-50;ok(`   parte B: R1 = ${R1} Ω, R2 = ${R2} Ω, Rc = ${Rc} ± ${(R2-R1)/2} Ω; teórica ${Rt.toFixed(0)} Ω (${((Rc/Rt-1)*100).toFixed(1)} %)`,Rc>.78*Rt&&Rc<1.06*Rt)}
});

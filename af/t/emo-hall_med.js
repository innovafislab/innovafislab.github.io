(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={},L=A.LAB(),num=s=>{const p=s.split('|'),dp=+p[2],c=p[1].replace(/ /g,'0');return (p[0]==='-'?-1:1)*+(dp<0?c:c.slice(0,dp+1)+'.'+c.slice(dp+1))};
 // como un alumno: espera a que se asiente y anota el valor central de unas cuantas lecturas
 const lee=async()=>{const V=[];A.quieta();for(let i=0;i<5;i++){await w(345);A.TES.ya();A.mide();await w(15);V.push([num(A.MIP.L.s),num(A.TES.L.s),num(A.MUV.L.s)])}const m=k=>{const v=V.map(q=>q[k]).sort((a,b)=>a-b);return v[2]};R.vaiven=Math.max(R.vaiven||0,...V.map(q=>Math.abs(q[2]-m(2))));return [m(0),m(1),m(2)]};
 const recta=(X,Y)=>{const n=X.length,s=(a,b)=>a.reduce((u,v,i)=>u+v*(b?b[i]:1),0),x=s(X)/n,y=s(Y)/n,u=X.map(v=>v-x),v=Y.map(q=>q-y),m=s(u,v)/s(u,u);return {m,n:y-m*x,r:s(u,v)/Math.sqrt(s(u,u)*s(v,v))}};
 R.inicial=await lee();A.setOn(0);A.salta();R.sinCampo=await lee();
 // compensación: a tientas, como con el deslizador
 let d=.01,u=R.sinCampo[2];for(let i=0;i<40&&Math.abs(u)>.0011;i++){const p=A.S().p;A.setP(p-u/1.2);A.salta();u=(await lee())[2]}R.compensada=u;
 A.setOn(1);A.salta();const I=[];for(let i=1;i<=10;i++){A.setI(i);A.salta();I.push(await lee())}const a=recta(I.map(q=>q[0]),I.map(q=>q[2]*1e-5)),B0=I[4][1]*1e-3;R.I=I.map(q=>q.join('/')).join(' ');R.RH1=[a.m*25e-6/B0,a.n,a.r];
 const B=[];for(const b of[.5,1,1.5,2,2.5,3,3.5,4,4.5,5]){A.setB(b);A.salta();B.push(await lee())}const c=recta(B.map(q=>q[1]*1e-3),B.map(q=>q[2]*1e-5));R.B=B.map(q=>q.join('/')).join(' ');R.RH2=[c.m*25e-6/B[0][0],c.n,c.r];R.lab=L;return R})()

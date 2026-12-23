(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={};
 const ajusta=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}return {a:+(s/sx).toFixed(4),b:+(my-s/sx*mx).toFixed(4),r:+(s/Math.sqrt(sx*sy)).toFixed(6)}};
 const lee=async(o,dec)=>{await w(360);A.mide();const p=o.L.s.split('|');return (p[0]==='-'?-1:1)*+p[1].replace(/ /g,'')/Math.pow(10,dec)};
 A.setPart(0);A.setN(0,5);A.setN(1,5);A.setTap(0);A.setRh(1);A.mide();R.min=A.NOW().V1;A.setRh(0);A.setTap(6);A.mide();R.max=[A.NOW().V1,A.NOW().I1];
 const pon=(v,leer)=>{for(let t=0;t<7;t++){A.setTap(t);A.setRh(0);A.mide();if(A.S().trip){A.rearma();continue}const hi=A.NOW()[leer];A.setRh(1);A.mide();const lo=A.NOW()[leer];if(v<=hi&&v>=lo){let a=0,b=1;for(let i=0;i<40;i++){const m=(a+b)/2;A.setRh(m);A.mide();if(A.NOW()[leer]>v)a=m;else b=m}return true}}return false};
 // parte I
 A.setPart(0);A.setN(0,5);A.setN(1,5);const X=[],Y=[];for(let v=1;v<=10.01;v+=.5){if(!pon(v,'V1')){R.sin=(R.sin||[]).concat(v);continue}A.setSw(0);const v1=await lee(A.VM,2);A.setSw(1);const v2=await lee(A.VM,2);X.push(v1);Y.push(v2)}R.I={X,Y,...ajusta(X,Y)};
 // parte II
 A.setPart(1);const P=[],Q=[];for(let i=.4;i<=4.9;i+=.5){if(!pon(i,'I1'))continue;P.push(await lee(A.A1,2));Q.push(await lee(A.A2,2))}R.II={P,Q,...ajusta(P,Q)};
 // parte III
 A.setPart(2);A.setN(0,2);A.setDial(1,'ACV2');A.setSw(0);A.setTap(0);{let a=0,b=1;for(let i=0;i<40;i++){const m=(a+b)/2;A.setRh(m);A.mide();if(A.NOW().V1>.2)a=m;else b=m}}const v1=await lee(A.VM,3),N=[],V=[];A.setSw(1);for(let k=1;k<8;k++){A.setN(1,k);N.push([0,14,28,42,70,84,112,140][k]);V.push(await lee(A.VM,3))}R.III={v1,rh:A.S().rh,N,V,...ajusta(N,V),ideal:+(v1/28).toFixed(5)};R.III.f=+(R.III.a/R.III.ideal).toFixed(4);return R})()

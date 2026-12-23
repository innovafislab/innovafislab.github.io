(async()=>{const A=__app,w=t=>new Promise(r=>setTimeout(r,t)),R={},L=A.LAB();
 const ajusta=(X,Y)=>{const n=X.length,mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;let s=0,sx=0,sy=0;for(let i=0;i<n;i++){s+=(X[i]-mx)*(Y[i]-my);sx+=(X[i]-mx)**2;sy+=(Y[i]-my)**2}return {a:+(s/sx).toFixed(5),b:+(my-s/sx*mx).toFixed(5),r:+(s/Math.sqrt(sx*sy)).toFixed(6)}};
 const num=s=>{const p=s.split('|'),dp=+p[2],c=p[1].replace(/ /g,'0');return (p[0]==='-'?-1:1)*+(dp<0?c:c.slice(0,dp+1)+'.'+c.slice(dp+1))};
 const leeA=async()=>{await w(360);A.mide();return num(A.A1.L.s)},leeT=async()=>{A.TES.ya();A.mide();return num(A.TES.L.s)};
 // parte I: cero con la fuente apagada, y de 0,25 en 0,25 A hasta 2 A con el mando de tensión
 A.setPart(0);A.saltaT();A.setOn(0);{let z=0;for(let i=0;i<40;i++){const v=await leeT();if(Math.abs(v)<.005)break;z-=v/.0012*.5;A.setZ(z)}R.cero=await leeT();R.z=z}A.setOn(1);A.setRh(0);
 const X=[],Y=[];for(let i=.25;i<2.01;i+=.25){let a=0,b=18;for(let k=0;k<40;k++){const m=(a+b)/2;A.setU(m);A.mide();if(A.I()>i)b=m;else a=m}X.push(await leeA());Y.push(await leeT())}R.I={X,Y,...ajusta(X,Y),umax:A.AJ()[0]};const K=R.I.a;
 // parte II: norte, y de 80 a 10 grados con el reóstato (y la tensión, si no llega)
 A.setPart(1);A.saltaT();R.apagada=A.S().on;R.psi0=A.psi()*180/Math.PI;for(let i=0;i<30;i++){A.setPhi(A.S().phi+A.psi()*180/Math.PI*.9);A.reposa()}R.psiN=A.psi()*180/Math.PI;R.phi=A.S().phi;A.setOn(1);A.mide();A.reposa();R.I0=A.I();R.a0=A.psi()*180/Math.PI;
 const G=[],C=[],T=[];for(let al=80;al>=10;al-=10){const ang=()=>{A.mide();A.reposa();return Math.abs(A.psi()*180/Math.PI)};A.setRh(1);if(ang()>al){let a=0,b=A.AJ()[0];for(let k=0;k<30;k++){const m=(a+b)/2;A.setU(m);if(ang()>al-4)b=m;else a=m}}
  let a=0,b=1;for(let k=0;k<30;k++){const m=(a+b)/2;A.setRh(m);if(ang()>al)a=m;else b=m}if(A.I()<.195&&!A.S().jk){A.setJk(1);A.setDial('DCA200m');a=0;b=1;for(let k=0;k<30;k++){const m=(a+b)/2;A.setRh(m);if(ang()>al)a=m;else b=m}}if(A.S().jk&&A.I()<.0195){A.setDial('DCA20m');a=0;b=1;for(let k=0;k<30;k++){const m=(a+b)/2;A.setRh(m);if(ang()>al)a=m;else b=m}}
  let i=await leeA();if(A.S().jk)i/=1000;G.push(Math.round(ang()));C.push(+i.toFixed(5));T.push([+A.AJ()[0].toFixed(3),+A.AJ()[2].toFixed(3),A.S().d])}
 R.II={G,C,T,...ajusta(G.map(g=>Math.tan(g*Math.PI/180)),C.map(c=>K*c*1e3))};R.II.real=+(L.be*1e6).toFixed(2);
 // parte III
 A.setPart(2);A.saltaT();const th=Math.round(Math.abs(A.psi()*180/Math.PI));R.III={th,real:+L.di.toFixed(2),v:+(R.II.a*Math.tan(th*Math.PI/180)).toFixed(2),total:+Math.hypot(R.II.a,R.II.a*Math.tan(th*Math.PI/180)).toFixed(2),totalReal:+(L.be*1e6/Math.cos(L.di*Math.PI/180)).toFixed(2)};R.fus=A.S().fus;return R})()

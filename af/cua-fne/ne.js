/* ================= física ================= */
// Corriente del colector según la tensión de aceleración, con el tubo de neón. Cada vez que los electrones reúnen la energía de excitación del neón (cerca de 19 eV) la ceden en un choque y la corriente cae: los mínimos quedan en
// U_n = uc + de·n + 0,15·n(n+1). Con las constantes medidas en tubos como este salen a unos 19 V uno de otro.
// Los electrones salen del cátodo atraídos por la rejilla de control: sin su tensión apenas hay corriente. Más caldeo: más electrones. Más tensión de frenado: menos corriente y mínimos más hondos. Con demasiado caldeo, el gas se enciende también entre el cátodo y la rejilla de control, y la curva se pierde
const nOf=u=>{const d=u-LAB.uc,b=LAB.de+.15;return d<=0?0:(-b+Math.sqrt(b*b+.6*d))/.3},uN=k=>LAB.uc+LAB.de*k+.15*k*(k+1),UB=()=>D.des>0?0:1e3;
const emi=(UF,UG)=>UF<5?0:Math.exp(.52*(UF-10))*sst(5,6,UF)*(.03+.97*Math.pow(Math.max(0,UG)/5,1.25)); // electrones que salen, respecto de los que salen con 10 V de caldeo y 5 V en la rejilla
function fhK(U,UE){const n=nOf(U),k=Math.floor(n),ph=n-k,sh=Math.pow(Math.sin(Math.PI*Math.pow(ph,2.3)),1.25);return {f:cl(.47-.036*UE,.02,.6)*[.10,.45,.72,.92,1][Math.min(k,4)]*(1-sh)+sh}} // f: parte de los electrones que llega al ánodo con energía bastante para alcanzar el colector
function fhI(U,_,UF,UE){const e=emi(UF,S.ug);return e?LAB.ki*e*(1+7*D.des)*Math.exp(-.085*(UE-7.5))*Math.pow(Math.max(0,U-UE-1.2)/10,1.22)*fhK(U,UE).f:0}
/* ----- la luz: a qué alturas, entre la rejilla de control (0) y el ánodo (1), reúnen los electrones la energía que ceden; una capa más por cada mínimo que se ha pasado, que baja hacia la rejilla al subir la tensión ----- */
const capas=U=>{const Z=[];for(let k=1;k<9;k++){const v=uN(k)-3.2;if(v>=U)break;Z.push(cl((v-S.ug)/Math.max(1,U-S.ug),0,1))}return Z};
// lo que brilla el gas a lo largo de ese hueco: en manual, las capas de esa tensión; en rampa se ve, a la vez, lo de todas las tensiones por las que pasa
function perfil(){const P=new Float32Array(64),a=loU(),b=S.man?a:hiU(),n=S.man||b-a<.05?1:60;for(let i=0;i<n;i++){const U=n>1?a+(b-a)*(i+.5)/n:a;capas(U).forEach((z,k)=>{const w=.050+.016*k,h=Math.pow(.92,k);for(let j=0;j<64;j++){const x=((j+.5)/64-z)/w;P[j]+=h*Math.exp(-x*x)/n}})}return P}

/* ================= física ================= */
// Corriente del colector según la tensión de aceleración. Cada vez que los electrones reúnen la energía de excitación del mercurio (unos 4,9 eV) la ceden en un choque y la corriente cae: los mínimos quedan en
// U_n = uc + de·n + 0,015·n(n+1) (la separación crece un poco con el orden, como en el tubo real). Entre dos mínimos la corriente sube despacio y cae deprisa.
// Más temperatura: más vapor, menos corriente y mínimos más hondos. Más tensión de frenado: menos corriente y mínimos más hondos. Por encima de cierta tensión, tanto menor cuanto más frío está el tubo, el vapor se ioniza y la corriente se dispara.
const nOf=u=>{const d=u-LAB.uc,b=LAB.de+.015;return d<=0?0:(-b+Math.sqrt(b*b+.06*d))/.03},UB=()=>LAB.ub+(D.tb-175);
function fhK(U,T,UE){const n=nOf(U),k=Math.floor(n),ph=n-k,sh=Math.pow(Math.sin(Math.PI*Math.pow(ph,1.5)),1.5),dens=Math.exp((T-175)*.045),base=Math.min(.8,Math.max(.03,(.27-.075*(UE-1.5))/Math.sqrt(dens)))*Math.min(1,.4+.08*k)*Math.min(1,n);
 return {dens,f:base+(1-base)*sh}} // dens: vapor que hay, respecto del que hay a 175 °C; f: parte de los electrones que llega a la rejilla con energía bastante para alcanzar el colector
function fhI(U,T,UF,UE){if(UF<3)return 0;const q=fhK(U,T,UE),env=LAB.ki*Math.exp(.8*(UF-8)-.12*(UE-1.5))*sst(3,3.6,UF)/q.dens*Math.pow(Math.max(0,U-UE-.8)/10,1.55),ub=LAB.ub+(T-175);return env*q.f+(U>ub?env*4*(Math.exp(Math.min(12,(U-ub)/2.2))-1):0)}

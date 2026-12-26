/* ================= la sombra de los cables (prácticas de Mecánica Clásica) ================= */
// Con somc.js delante en mods. Un cable mide 3,6 mm: en la cuenta general de la luz su sombra no se veía, y parecía flotar sobre la mesa.
// cabM(m): para el cable, un material igual que m que no da sombra en esa cuenta, porque la suya va aparte; la clavija sigue con m
const cabM=(()=>{const V=new Map();return m=>{let c=V.get(m);if(!c){const o=m.userData.o||{};c=mat('#ffffff',m.roughness,m.metalness,Object.assign({},o,{id:(o.id||'')+'cs'}));c.color.copy(m.color);c.userData.o.nocast=HQ;V.set(m,c)}return c}})();
// los puntos del eje de un cable (CabV), en vectores
const ejeC=(c,P=[])=>{for(let i=0;i<=c.n;i++)(P[i]||(P[i]=V3())).set(c.C[3*i],c.C[3*i+1],c.C[3*i+2]);return P};
// somF(S, L, o): para cables que solo cambian con la disposición. S(): las superficies por las que pasan; L(): los cables. Devuelve f(), que se llama después de tenderlos: quita la sombra de antes y hace la nueva
const somF=(S,L,o)=>{let G=[];return ()=>{for(const q of G){SC.remove(q);const i=(SOMC.pon.L||[]).findIndex(z=>z.m===q);if(i>=0)SOMC.pon.L.splice(i,1)[0].rt.dispose();q.geometry.dispose();q.material.dispose()}G=[];if(!HQ)return;SOMC.L.length=0;for(const c of L())if(c.C)SOMC.L.push({c:{points:ejeC(c)},r:c.r,mt:c.m.material});G=SOMC.pon(S(),o)}};
// somV(S, L, o): para cables que siguen a algo que se mueve (el de una puerta fotoeléctrica). Devuelve f(), que la pone al día; cuesta poco, y solo hay que llamarla cuando cambian. f.capas: sus capas, por si los cables se quitan
const somV=(S,L,o)=>{const F=SOMC.vivo(S,o),Q=L.map(c=>({c:{points:[]},r:c.r,mt:c.m.material}));return Object.assign(()=>{if(!HQ)return;L.forEach((c,i)=>ejeC(c,Q[i].c.points));F(Q)},{capas:(F.J||[]).map(q=>q.m)})};
// un cable tendido en la mesa, sin dobleces: P, por dónde va, en planta ([x, z]…), desde debajo de lo que cuelga hasta la boquilla de un adaptador; E y F, su boquilla, por fuera y por dentro. Las esquinas se redondean con radio o.R, o el mayor que quepa; baja desde o.h en los primeros o.b metros y sube a la boquilla al final. Devuelve los puntos para CabV o Alim
const tende=(P,E,F,o={})=>{const R=o.R||.045,Y=o.y||.0021,h=o.h??.040,b=o.b||.040,l2=(a,c)=>Math.hypot(a[0]-c[0],a[1]-c[1]),u2=(a,c)=>{const l=l2(a,c)||1;return [(a[0]-c[0])/l,(a[1]-c[1])/l]},Q=[P[0]];P=[...P,[E[0],E[2]]];
 for(let i=1;i<P.length-1;i++){const B=P[i],u=u2(P[i-1],B),v=u2(P[i+1],B),g=Math.PI-Math.acos(cl(u[0]*v[0]+u[1]*v[1],-1,1));if(g<.03){Q.push(B);continue}
  const t=Math.min(R*Math.tan(g/2),(i>1?.5:.96)*l2(P[i-1],B),(i<P.length-2?.5:.96)*l2(P[i+1],B)),r=t/Math.tan(g/2),m=u2([u[0]+v[0],u[1]+v[1]],[0,0]),k=r/Math.cos(g/2),C=[B[0]+m[0]*k,B[1]+m[1]*k],n=Math.ceil(g/.2),a=Math.atan2(B[1]+u[1]*t-C[1],B[0]+u[0]*t-C[0]),s=Math.sign(u[1]*v[0]-u[0]*v[1])||1;for(let j=0;j<=n;j++){const f=a+s*g*j/n;Q.push([C[0]+r*Math.cos(f),C[1]+r*Math.sin(f)])}}
 Q.push(P[P.length-1]);const S=[0];for(let i=1;i<Q.length;i++)S.push(S[i-1]+l2(Q[i],Q[i-1]));const T=S[S.length-1];
 return [...Q.slice(0,-1).map((q,i)=>[q[0],Y+Math.max(h*(1-sst(0,b,S[i])),(E[1]-Y)*(1-sst(.004,.048,T-S[i]))),q[1]]),E,F]};

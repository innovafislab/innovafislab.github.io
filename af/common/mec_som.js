/* ================= la sombra de los cables (prácticas de Mecánica Clásica) ================= */
// Con somc.js delante en mods. Un cable mide 3,6 mm: en la cuenta general de la luz su sombra no se veía, y parecía flotar sobre la mesa.
// cabM(m): para el cable, un material igual que m que no da sombra en esa cuenta, porque la suya va aparte; la clavija sigue con m
const cabM=(()=>{const V=new Map();return m=>{let c=V.get(m);if(!c){const o=m.userData.o||{};c=mat('#ffffff',m.roughness,m.metalness,Object.assign({},o,{id:(o.id||'')+'cs'}));c.color.copy(m.color);c.userData.o.nocast=HQ;V.set(m,c)}return c}})();
// los puntos del eje de un cable (CabV), en vectores
const ejeC=(c,P=[])=>{for(let i=0;i<=c.n;i++)(P[i]||(P[i]=V3())).set(c.C[3*i],c.C[3*i+1],c.C[3*i+2]);return P};
// somF(S, L, o): para cables que solo cambian con la disposición. S(): las superficies por las que pasan; L(): los cables. Devuelve f(), que se llama después de tenderlos: quita la sombra de antes y hace la nueva
const somF=(S,L,o)=>{let G=[];return ()=>{for(const q of G){SC.remove(q);const i=(SOMC.pon.L||[]).findIndex(z=>z.m===q);if(i>=0)SOMC.pon.L.splice(i,1)[0].rt.dispose();q.geometry.dispose();q.material.dispose()}G=[];if(!HQ)return;SOMC.L.length=0;for(const c of L())if(c.C)SOMC.L.push({c:{points:ejeC(c)},r:c.r,mt:c.m.material});G=SOMC.pon(S(),o)}};
// somV(S, L, o): para cables que siguen a algo que se mueve (el de una puerta fotoeléctrica). Devuelve f(), que la pone al día; cuesta poco, y solo hay que llamarla cuando cambian
const somV=(S,L,o)=>{const F=SOMC.vivo(S,o),Q=L.map(c=>({c:{points:[]},r:c.r,mt:c.m.material}));return ()=>{if(!HQ)return;L.forEach((c,i)=>ejeC(c,Q[i].c.points));F(Q)}};

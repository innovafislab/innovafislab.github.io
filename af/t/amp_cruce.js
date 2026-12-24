// amp_cruce.js: Inducción, los 42 cambios de una bobina por otra. En cada paso mira que ninguna bobina se meta en otra, ni en la tapa de la bobina de campo, ni en la mesa
(()=>{const A=__app,V=(x,y,z)=>new THREE.Vector3(x,y,z),SO={R:.0345,e:.0026,mg:.0125},out={},m0=new THREE.Matrix4(),v=V(0,0,0);let pasos=0;
 const S=A.SEC.map((s,i)=>{const H=s.H,r=A.SOL[i].d/2+.0008,P=[];for(let k=0;k<24;k++){const a=2*Math.PI*k/24,c=Math.cos(a),q=Math.sin(a);for(const y of[0,SO.e,H-SO.e,H])P.push(V(c*SO.R,y,q*SO.R));for(let j=1;j<10;j++)P.push(V(c*r,H*j/10,q*r))}return {i,H,r,P,g:s.g}});
 const inv=S.map(()=>new THREE.Matrix4());
 const mete=(a,b)=>{let m=0;for(const p of a.P){v.copy(p).applyMatrix4(a.g.matrixWorld).applyMatrix4(inv[b.i]);const r=Math.hypot(v.x,v.z),y=v.y;if(y<0||y>b.H)continue;let d=0;if(r<b.r)d=Math.min(b.r-r,y,b.H-y);if(r<SO.R){if(y<SO.e)d=Math.max(d,Math.min(SO.R-r,y,SO.e-y));if(y>b.H-SO.e)d=Math.max(d,Math.min(SO.R-r,b.H-y,y-b.H+SO.e))}if(d>m)m=d}return m};
 const mal=(k,d,t)=>{const o=out[k]=out[k]||{n:0,d:0,t:t};o.n++;if(d>o.d){o.d=+(d*1000).toFixed(1)/1000;o.t=t}};
 for(let i=0;i<7;i++)for(let j=0;j<7;j++){if(i===j)continue;A.E().c=i;A.quieta();A.cambia(j);for(let q=0;q<900;q++){const r=A.relevo(1/60);pasos++;S.forEach(s=>{s.g.updateMatrixWorld(true);m0.copy(s.g.matrixWorld);if(m0.invert)inv[s.i].copy(m0).invert();else inv[s.i].getInverse(m0)});
   const mov=[i,j];for(const a of mov)for(const b of S){if(a===b.i)continue;const d=Math.max(mete(S[a],b),mete(b,S[a]));if(d>.0004)mal('bobina '+S[a].i+' en '+b.i+' ('+i+'→'+j+')',d,+(q/60).toFixed(2))}
   for(const a of mov)for(const p of S[a].P){const y=v.copy(p).applyMatrix4(S[a].g.matrixWorld).y;if(y<-.0004){mal('bobina '+a+' en la mesa ('+i+'→'+j+')',-y,+(q/60).toFixed(2));break}}
   if(!r)break}}
 return {pasos,out}})()

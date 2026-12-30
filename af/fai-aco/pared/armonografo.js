/* ================= propuesta de lámina: lo que dibujan dos péndulos (armonógrafo) ================= */
// Un armonógrafo lleva el lápiz en un péndulo y el papel en otro, y la curva se va cerrando a medida que se paran. Aquí, dos oscilaciones perpendiculares amortiguadas, con los periodos casi como 2 a 3
const PZA={w:300,h:420};
const lamF=(it,h)=>(it?'italic ':'')+h+'px '+(it?'KaTeX_Math':'KaTeX_Main')+',"Latin Modern Roman","Times New Roman",serif';
function pinArmo(x,k,en){const {w:W,h:H}=PZA,T=(a,b)=>en?b:a;x.setTransform(k,0,0,k,0,0);x.fillStyle='#f1eee5';x.fillRect(0,0,W,H);
 const X=W/2,Y=171,R=121,n=26000,w=2*Math.PI,V=118;x.lineJoin='round';x.lineCap='round';x.strokeStyle='rgba(24,52,104,.90)';x.lineWidth=.46;x.beginPath();
 for(let i=0;i<=n;i++){const t=V*i/n,e=Math.exp(-.0038*w*t/1.6),a=X+R*Math.sin(w*t*2/3+.8*Math.PI)*e,b=Y+R*Math.sin(w*t*1.0022+.2*Math.PI)*e;i?x.lineTo(a,b):x.moveTo(a,b)}x.stroke();
 x.fillStyle='#23303f';x.textAlign='center';x.textBaseline='alphabetic';const tx=(t,y,h)=>{x.font=lamF(0,h);const m=x.measureText(t).width;if(m>W-44)x.font=lamF(0,h*(W-44)/m);x.fillText(t,X,y)};
 tx(T('Dibujado por dos péndulos','Drawn by two pendulums'),346,22);x.fillStyle='#4a5868';tx(T('uno lleva el lápiz; el otro, el papel','one carries the pencil; the other, the paper'),374,14.5)}

/* ================= la cámara, junto al brazo ================= */
// Al mirar muy de cerca desde donde llega el brazo, la cámara acabaría dentro de la manga y la mano se vería hueca. aparta([mano, si es la izquierda], …): cuando la cámara llega a tocar el brazo o la mano, se desvanece; hasta ahí se puede acercar uno a mirar las uñas. Lo que se ve (uMa) es común a todas las manos de la práctica
const aparta=(...L)=>{let v=uMa.value,k=null,f=1;const p=V3(),a=V3(),u=V3(),
 T=L.map(([M,iz])=>{const s=iz?-1:1,W=V3(s*M.q.w[0],M.q.w[1],M.q.w[2]),E=V3(s*M.q.e[0],M.q.e[1],M.q.e[2]);return {g:M.g,S:[[V3(),W,.050],[W,W.clone().addScaledVector(E,.25),.072]]}}),
 // lo que le falta a la cámara para tocar la mano o la manga (metros): la distancia al hueso, menos lo gordo que es lo de alrededor y el plano cercano
 lejos=c=>{let m=9;for(const {g,S} of T)if(g.visible){p.setFromMatrixPosition(c.matrixWorld);g.worldToLocal(p);for(const [A,B,R] of S){u.copy(B).sub(A);const t=cl(a.copy(p).sub(A).dot(u)/u.lengthSq(),0,1);m=Math.min(m,a.copy(A).addScaledVector(u,t).distanceTo(p)-R)}}return m},
 pide=(o,z)=>{const h=o.onBeforeRender;o.onBeforeRender=function(r,s,c,...x){if(h)h.call(this,r,s,c,...x);f=c.isOrthographicCamera?1:Math.max(0,sst(0,.016,lejos(c))-.04)/.96;uMa.value=v*f;if(z)this.material.depthWrite=v*f>.02}};
 // donde la manga ya se ha desvanecido no hay nada: que no tape los plásticos, que se dibujan después
 const corta=m=>{const z=m.clone();z.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vMg;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMg=uv.y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMg;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vMg>.180)discard;')};return z};
 MF.tela.depthWrite=false; // la profundidad de la manga la da ya su primera pasada
 for(const [M] of L){const h=M.pon;M.pon=(...x)=>{h(...x);v=uMa.value};for(const o of M.g.children)if(o.isMesh){if(o.geometry===M.B.casters[1].geometry)o.material=corta(o.material);pide(o,true)}for(const o of M.B.casters)pide(o)}};

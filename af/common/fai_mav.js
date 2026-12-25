/* ================= la cámara, junto al brazo ================= */
// Desde donde llega el brazo, la mano se vería hueca: la manga no tiene fondo. aparta([mano, si es la izquierda], …): cuando la cámara llega a tocar una mano o su manga, o la mira desde detrás del codo (a menos de unos 25° del antebrazo), esa se desvanece; así tampoco tapa lo que sujeta. Cada mano lleva lo que se ve de ella en una casilla de su matriz (fis_mano2.js): aquí se le quita lo que toque. mano.ve(): cuánto se ve ahora; mano.sev(): si se ve
const aparta=(...L)=>{const p=V3(),a=V3(),u=V3();
 // donde la manga ya se ha desvanecido no hay nada: que no tape los plásticos, que se dibujan después
 const corta=m=>{const z=m.clone();z.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vMg;').replace('#include <begin_vertex>','#include <begin_vertex>\nvMg=uv.y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vMg;').replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(vMg>.180)discard;')};return z};
 MF.tela.depthWrite=false; // la profundidad de la manga la da ya su primera pasada
 for(const [M,iz] of L){const s=iz?-1:1,W=V3(s*M.q.w[0],M.q.w[1],M.q.w[2]),E=V3(s*M.q.e[0],M.q.e[1],M.q.e[2]),S=[[V3(),W,.050],[W,W.clone().addScaledVector(E,.25),.072]],
  // lo que le falta a la cámara para tocar la mano o la manga (metros): la distancia al hueso, menos lo gordo que es lo de alrededor y el plano cercano
  lejos=c=>{let m=9;p.setFromMatrixPosition(c.matrixWorld);M.g.worldToLocal(p);for(const [A,B,R] of S){u.copy(B).sub(A);const t=cl(a.copy(p).sub(A).dot(u)/u.lengthSq(),0,1);m=Math.min(m,a.copy(A).addScaledVector(u,t).distanceTo(p)-R)}return m},
  // de 0 a 1, según lo cerca que está la cámara y desde dónde mira
  deja=c=>{const v=Math.max(0,sst(0,.016,lejos(c))-.04)/.96;a.copy(p).sub(W);return v*(1-sst(.857,.93,a.dot(E)/a.length()/E.length()))},
  pide=(o,z)=>{const h=o.onBeforeRender;o.onBeforeRender=function(r,q,c,...x){h.call(this,r,q,c,...x);const e=this.matrixWorld.elements,v=(1-e[3]*1e4)*(c.isOrthographicCamera?1:deja(c));e[3]=(1-v)*1e-4;if(z)this.material.depthWrite=v>.02}};
  M.ve=()=>deja(CAM);M.sev=()=>M.ve()>.4;
  for(const o of M.g.children)if(o.isMesh){if(o.geometry===M.B.casters[1].geometry)o.material=corta(o.material);pide(o,true)}for(const o of M.B.casters)pide(o)}};

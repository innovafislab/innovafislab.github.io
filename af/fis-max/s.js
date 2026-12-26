/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: la rueda. Un zumbido de aire muy flojo que crece según gira más deprisa y, abajo, al acabarse el hilo, el tironcito y un zumbido algo más fuerte mientras da la vuelta y empieza a subir. Las manos y la puerta no hacen ruido
// vueltas por segundo: las que se ven, también a cámara lenta. gM: las que da al llegar abajo desde arriba del todo
const pRu=()=>W.getWorldPosition(V3()),sRu=SON.motor(pRu,{n:6,R:[[180,1.2,1],[360,2.5,.3]],lo:240,hi:900,am:.60,s:.08}),sAr=SON.soplo(pRu,{f:170,q:.6,s:.08}),gM=Math.sqrt(2*ACE*LMAX)/(2*Math.PI*r);let rA=0,gV=0,eV=0,nV=0;
function sonar(dt){if(dt<=0)return;const g=D.f===1?Math.min(1.1*gM,Math.abs(D.rot-rA)/dt/(2*Math.PI)):0,n=D.f===1?D.nb+(D.ta>=0?1:0):0;rA=D.rot;gV+=(g-gV)*.5;
 if(n>nV&&!S.pa){const q=Math.min(1,D.tv/(gM*2*Math.PI*r));eV=q;SON.golpe('goma',{v:.030*q,r:.70,pos:pRu()})}nV=n;eV*=Math.exp(-dt/.35);
 const u=gV/gM,k=u<.03?0:Math.pow(u,1.5)*(1+1.4*eV);sRu.set(gV,.0008*k,.010*k);sAr.set(.16*k,170*(.6+.4*u))}

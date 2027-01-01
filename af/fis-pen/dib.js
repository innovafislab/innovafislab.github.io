{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/fis_pen.py): la esfera oscila; el cronómetro cuenta desde que pasa por la puerta hasta que vuelve a pasar en el mismo sentido; después, con el hilo más largo
DIBG('.pes',(s,P)=>{const E=DE(P),X=112,Y=14,L0=97,L1=146,T0=1.9;let f=0;return {T:[5.7,7.6,8],ini:[0,0],pinta(k,q,dt){
 // z: cuánto se ha alargado el hilo; f: la fase, en vueltas. La fase cero, al pasar por abajo hacia la derecha
 const z=k===2?DSU((q-.2)/1.2):k===0&&P.w?1-DSU(q/1):0,l=DMZ(L0,L1,z),T=T0*Math.sqrt(l/L0);if(!dt)f=k===0?.6:Math.round(f*4)/4;f+=dt/T;const a=.42*Math.sin(2*Math.PI*f)*(1-.25*z),x=X+l*Math.sin(a),y=Y+l*Math.cos(a);
 E.hi.setAttribute('d',`M${X} ${Y}L${DF(x)} ${DF(y)}`);DX(E.es,x,y);DX(E.pu,X,Y+l);DX(E.pl,X,Y+l);DV(E.pu.querySelector('.ha'),Math.abs(x-X)<10?0:1);DCO(E.dl,34,Y,34,Y+l);DX(E.tl,27,Y+l/2+5);E.ll.setAttribute('d',`M40 ${DF(Y+l)}H${X-22}`);
 // el peso y su componente tangencial
 const W=40,c=-W*Math.sin(a),u=c*Math.cos(a),v=-c*Math.sin(a),o=k===0?1-DTR(q,5.3,5.7):0;DFL(E.pe,x,y,x,y+W);DFL(E.co,x,y,x+u,y+v);E.cp.setAttribute('d',`M${DF(x+u)} ${DF(y+v)}L${DF(x)} ${DF(y+W)}`);DX(E.tp,x,y+W+13);for(const e of[E.pe,E.co,E.cp,E.tp,E.tc])DV(e,o);DV(E.co,Math.abs(c)<3?0:o);
 // el cronómetro: la parte de la vuelta que lleva; una vuelta de la aguja son 2,6 s del dibujo
 const g=(f%1)*T/2.6*2*Math.PI,q0=k?1:0,px=276+27*Math.sin(g),py=64-27*Math.cos(g);DA(E.se,{d:`M276 64V37A27 27 0 ${g>Math.PI?1:0} 1 ${DF(px)} ${DF(py)}Z`,opacity:.4*q0});E.ag.setAttribute('d',q0?`M276 64L${DF(px)} ${DF(py)}`:'M276 64V37')}}});
}

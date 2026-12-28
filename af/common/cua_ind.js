// Inducción: el campo de la bobina grande va y viene, y en la pequeña aparece una tensión, la derivada del flujo. DIN(p, clase): p, lo que cambia en el último caso: 1, la corriente; 2, la frecuencia; 3, las vueltas de la pequeña; 4, su diámetro. Lo usan Ampliación (amp-ind) y Electromagnetismo (emo-ind); el dibujo, en af/esq/amp_ind.py
function DIN(p,sel){DIBG(sel,(s,P)=>{const E=DE(P),Y=78,fl=P.l('fl'),vu=P.l('vu'),re=E.se.querySelector('rect'),mb=DBU(3.4),mv=DBU(3.4);let h=0,t=0;return {T:[4.8,5,6.4],ini:[0,1],pinta(k,q,dt){
 if(!dt&&k===0&&!t)for(;t<3.4;t+=.04){h+=.04*.5;mb.p(t,.5*Math.sin(2*Math.PI*h));mv.p(t,0)}
 // z: lo que lleva hecho el cambio del último caso
 const z=k===2?DSU((q-.4)/1):k===0&&dt?1-DSU(q/.8):0,I=p===1?1+z:1,F=.5*(p===2?1+z:1),N=p===3?1+z:p===4?1:2,R=p===4?DMZ(13,20.5,z):p===3?20:20;h+=dt*F;t+=dt;const b=.5*I*Math.sin(2*Math.PI*h),v=-.5*I*Math.cos(2*Math.PI*h)*(F/.5)*(N/2)*(p===4?R*R/420:1)*(k===0?(dt?1-DTR(q,0,.4)*(1-0):0):k===1?DTR(q,0,.4):1);
 if(dt){mb.p(t,b);mv.p(t,v)}fl.forEach((e,i)=>{const d=[-15,0,15][i],l=30*Math.abs(b)*2/1.15;DFL(e,114-Math.sign(b)*l/1.3,Y+d,114+Math.sign(b)*l/1.3,Y+d,8);DV(e,l>5?1:0)});
 E.gb.setAttribute('d',mb.d(238,334,70,19));E.gv.setAttribute('d',mv.d(238,334,136,19));DA(re,{y:Y-R,height:2*R});vu.forEach((e,i)=>{e.setAttribute('d',`M${DF(76+i*6.4)} ${DF(Y+R)}L${DF(79.2+i*6.4)} ${DF(Y-R)}`);DV(e,p===3&&i%2?z:1)})}}})}

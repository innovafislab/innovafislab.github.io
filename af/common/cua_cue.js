// Los modos de una cuerda: la frecuencia del vibrador recorre los casos, y la cuerda responde. Lo usan Acústica y Fluidos (mod) y Física Aplicada (fai-cue); el dibujo, modos() de af/esq/flu_mod.py
function DMO(sel){DIBG(sel,(s,P)=>{const E=DE(P),Y=82,A=46,B=276,F=[1.42,1,2,3],no=P.l('no');let h=0,a=0,f=1.42;
 return {T:[4.6,5,4.8,5.4],ini:[0,1],pinta(k,q,dt){f=dt?DMZ(F[(k+3)%4],F[k],DSU((q-.1)/1)):F[k];h+=dt*(1.1+.55*f);
 // la amplitud: grande solo cerca de los modos
 const n=Math.round(f),r=1/(1+((f-n)/.035)**2),z=25*r;a=dt?a+(z-a)*Math.min(1,dt*(z>a?1.7:4)):z;const c=Math.sin(2*Math.PI*h),m=c*a,p=2.6*Math.sin(2*Math.PI*h),y=x=>{const u=(x-A)/(B-A);return Y-m*Math.sin(n*Math.PI*u)-p*Math.sin(f*Math.PI*(1-u))/Math.max(.35,Math.abs(Math.sin(f*Math.PI)))*(Math.abs(Math.sin(f*Math.PI))<.35?.35*(1-r):1)-p*r*(1-u)*(1-u)*.8};
 E.cue.setAttribute('d',DCU(y,A,B,80));E.env.setAttribute('d',a>4?DCU(x=>Y-a*Math.abs(Math.sin(n*Math.PI*(x-A)/(B-A))),A,B,60)+DCU(x=>Y+a*Math.abs(Math.sin(n*Math.PI*(x-A)/(B-A))),B,A,60).replace('M','L')+'Z':'');E.env.setAttribute('opacity',.16);DX(E.vi,A,y(A));DX(E.fr,94+52*f,Y+78);
 const v=a>17&&k?1:0;no.forEach((e,i)=>{DX(e,A+(B-A)*(i+1)/n,Y);DV(e,v&&i<n?1:0)});DX(E.tn,A+(B-A)/n,Y+39);DV(E.tn,v&&k>1?1:0);DX(E.tv,A+(B-A)*(n-.5)/n,Y-32);DV(E.tv,v)}}})}

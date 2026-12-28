{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_vib.py): primero, el tirón que va y viene; luego, el modo fundamental como suma de dos ondas; al final, con menos longitud y con más tensión
DIBG('.vib',(s,P)=>{const E=DE(P),Y=74,A=40;let h=0;return {T:[5.4,5.6,7.4],ini:[1,.01],pinta(k,q,dt){
 const a=k===2?DSU((q-.5)/1)*(1-DSU((q-3.4)/.8)):k===0&&dt?0:0,b=k===2?DSU((q-4.2)/1):k===0&&dt?1-DSU(q/.4):0,l=222-84*a,T=1+1.2*b,fr=222/l*Math.sqrt(T);h+=dt*fr*.62;const B=A+l,G=x=>{x=((x%(2*l))+2*l)%(2*l);const m=x>l?-1:1;if(x>l)x=2*l-x;return m*Math.exp(-(((x-l/2)/13)**2))*(x<30?x/30:l-x<30?(l-x)/30:1)};
 E.h2.setAttribute('d',`M${DF(B)} ${Y}H300`);DX(E.q2,B,Y);DCO(E.cl,A,Y+52,B,Y+52);DX(E.tl,(A+B)/2,Y+52);DFL(E.te,300,Y,318+14*(T-1),Y,9);DX(E.tt,311+7*(T-1),Y-10);DA(E.ba,{width:DCL(30*fr,0,78)});
 if(k===0){const d=q<.8?0:(q-.8)*132,z=q<.8?DSU(q/.6):1,u=x=>Y-26*z*.5*(G(x-A-d)+G(x-A+d));E.su.setAttribute('d',DCU(u,A,B,120));E.su2.setAttribute('d','');E.w1.setAttribute('d','');E.w2.setAttribute('d','');DV(E.fd,0);return}
 const p=2*Math.PI*h,n=Math.PI/l,c=Math.cos(p),o=k===1?1:0;E.su.setAttribute('d',DCU(x=>Y-25*c*Math.sin(n*(x-A)),A,B,50));E.su2.setAttribute('d',k===2||!dt?DCU(x=>Y+(dt?25*Math.sign(1):25*c)*Math.sin(n*(x-A)),A,B,50)+(dt?DCU(x=>Y-25*Math.sin(n*(x-A)),A,B,50):''):'');E.su2.setAttribute('opacity',k===2?.35:1);
 E.w1.setAttribute('d',o&&dt?DCU(x=>Y-12.5*Math.sin(n*(x-A)-p),A,B,60):'');E.w2.setAttribute('d',o&&dt?DCU(x=>Y-12.5*Math.sin(n*(x-A)+p),A,B,60):'');DV(E.fd,o&&dt?1:0)}}});
}

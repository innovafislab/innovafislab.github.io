{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_vis.py): H, la altura del agua; las velocidades y el caudal van con ella
DIBG('.vis',(s,P)=>{const E=DE(P),Y=104,A=17,X0=78,X1=262,fv=P.l('fv'),R=[-9,-4.5,0,4.5,9].map(i=>i/12),pa=[...E.pa.children].map((e,i)=>({e,r:((i*7)%24+.5)/12-1,x:(i*.618%1)*(X1-X0)})),go=[...E.go.children];let v=.25,f=0;return {T:[4.8,5,5.8],ini:[0,.9],pinta(k,q,dt){
 const z=k===2?DSU((q-.5)/1.2):k===0&&dt?1-DSU(q/.8):0,H=36+36*z,V=25*(1+z);DA(E.ag,{y:Y-H,height:H+20});E.ni.setAttribute('d',`M33 ${DF(Y-H)}H77`);DCO(E.ch,16,Y-H,16,Y);DX(E.th,16,Y-H/2);E.lh.setAttribute('d',`M12 ${DF(Y-H)}H30`);
 let d='';for(let i=-12;i<=12;i++)d+=(d?'L':'M')+DF(122+V*(1-(i/12)**2))+' '+DF(Y+A*i/12);E.pe.setAttribute('d',d);fv.forEach((e,i)=>DFL(e,122,Y+A*R[i],122+V*(1-R[i]**2),Y+A*R[i],6));
 for(const o of pa){o.x+=dt*V*1.9*(1-o.r*o.r);if(o.x>X1-X0)o.x-=X1-X0;DX(o.e,X0+o.x,Y+A*.86*o.r)}DA(E.ba,{width:63*(1+z)});
 f+=dt*V*1.5;v+=dt*V*.0022;if(v>1||(k===0&&dt&&q<.1))v=.05;const y=172-30*v;DA(E.av,{y,height:174-y});E.nv.setAttribute('d',`M275 ${DF(y)}H307`);go.forEach((e,i)=>{const g=(f/60+i/8)%1,x=X1+4+20*Math.min(1,g*1.5),w=Y+3+(y-Y-3)*g*g;DX(e,x,w);DV(e,1)})}}});
}

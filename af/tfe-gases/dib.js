{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/tfe_gas.py): z, lo caliente que está el aire, de 0 a 1; las moléculas van más deprisa y la presión, con ella
DIBG('.gas',(s,P)=>{const E=DE(P),X0=53,X1=123,Y0=88,Y1=137,X=228,Y=124,mo=[...E.mo.children].map((e,i)=>({e,x:X0+(X1-X0)*((i*.7549+.1)%1),y:Y0+(Y1-Y0)*((i*.5698+.2)%1),a:i*2.4+.3}));return {T:[5.4,6],ini:[0,.6],pinta(k,q,dt){
 const t=k?5.4+q:q-.6,b=k===0&&q<.6&&dt?.6*(1-DSU(q/.6)):0,z=t<1?b:t<3.8?(t-1)/2.8:.62+.38*Math.exp(-(t-3.8)/2.2),v=24+46*z,on=t>1&&t<3.8;
 for(const o of mo){let vx=Math.cos(o.a),vy=Math.sin(o.a);o.x+=dt*v*vx;o.y+=dt*v*vy;if(o.x<X0||o.x>X1){vx=-vx;o.x=DCL(o.x,X0,X1)}if(o.y<Y0||o.y>Y1){vy=-vy;o.y=DCL(o.y,Y0,Y1)}o.a=Math.atan2(vy,vx);DX(o.e,o.x,o.y)}
 E.fi.setAttribute('stroke-opacity',on?1:.4);E.fi.setAttribute('stroke-width',on?2.8:2);DX(E.ag,166,76,-60+105*z);
 const x=t<0?0:t<1?20*t:t<3.8?20+36*(t-1)/2.8:Math.min(96,56+15*(t-3.8)),h=x=>x<20?24:x<56?24+52*(x-20)/36:24+52*(.62+.38*Math.exp(-(x-56)/33));E.cu.setAttribute('d',t<0?'':`M${X} ${Y-24}H${DF(X+Math.min(20,x))}`+(x>20?`L${DF(X+Math.min(56,x))} ${DF(Y-h(Math.min(56,x)))}`:'')+(x>56?DCU(u=>Y-h(u-X),X+56,X+x,20).replace('M','L'):''));DA(E.pu,{cx:X+x,cy:Y-h(x),r:t>0&&x<96?4:0});
 DV(E.gt,k?1:DTR(t,3.8,4.2));DV(E.gp,k?DTR(q,.4,.9):0)}}});
}

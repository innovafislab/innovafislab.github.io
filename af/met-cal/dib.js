{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_cal.py): f, la parte del hielo que ya se ha fundido; u, lo que se ha calentado después el agua
DIBG('.cal',(s,P)=>{const E=DE(P),X=158,Y=86,hi=[...E.hi.children],HI=[[24,80,12],[50,77,-16],[69,86,20],[35,96,-10]],mo=[...E.mo.children].map((e,i)=>{const c=i%4,r=i>>2;return {e,x:X-28.5+19*c,y:Y-28.5+19*r,u:((3-r)*2.2+c+((i*7)%5)*.5)/11.5,i}});let h=0;return {T:[6.2,6,6],ini:[0,.7],pinta(k,q,dt){h+=dt;
 const b=k===0&&dt&&q<.7?1-DSU(q/.7):0,f=k===0?Math.max(b,.42*DCL((q-.9)/5,0,1)):k===1?.42+.58*DCL(q/4.8,0,1):1,u=k===2?DCL((q-.3)/4.6,0,1):b;
 hi.forEach((e,i)=>{const g=Math.sqrt(DCL(1-(f*1.25-i*.08),0,1));e.setAttribute('transform',`translate(${HI[i][0]} ${HI[i][1]+(1-g)*6}) rotate(${HI[i][2]}) scale(${g.toFixed(2)})`);DV(e,g>.12?1:0)});E.te.setAttribute('d',`M87 122V${DF(98-40*u)}`);
 // las moléculas: las que ya están sueltas se mueven más, y más deprisa cuanto más caliente
 for(const o of mo){const l=DTR(f,o.u*.94,o.u*.94+.06);o.l=l;const a=.9+(5.5+5*u)*l,w=(5+3*(o.i%3))*(1+.9*u);o.X=o.x+a*Math.sin(h*w*.6+o.i*2.1);o.Y=o.y+a*Math.cos(h*w*.5+o.i*1.3);DA(o.e,{cx:o.X,cy:o.Y})}
 let d='';for(const o of mo)for(const j of[o.i%4<3?o.i+1:-1,o.i<12?o.i+4:-1])if(j>0&&o.l<.3&&mo[j].l<.3)d+=`M${DF(o.X)} ${DF(o.Y)}L${DF(mo[j].X)} ${DF(mo[j].Y)}`;E.en.setAttribute('d',d);DV(E.ro,k===1?DTR(q,.5,.9):0);
 const x=u>0&&!b?286+44*u:234+52*f,y=108-58*(b?0:u);E.cu.setAttribute('d',b?'':`M234 108H${DF(Math.min(286,234+52*f))}`+(u>0?`L${DF(x)} ${DF(y)}`:''));DA(E.pu,{cx:x,cy:y,r:b?0:4});DV(E.t1,b?0:DTR(f,.5,.7));DV(E.t2,k===2?DTR(u,.5,.7):0);DV(E.b1,f<.97?1:0);DV(E.b2,f<.97?0:1)}}});
}

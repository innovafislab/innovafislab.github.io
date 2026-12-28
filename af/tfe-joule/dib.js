{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/tfe_jou.py): pasa siempre la misma cantidad de gas, así que donde está más separado va más deprisa. Las dos moléculas de cerca se separan y se frenan
DIBG('.jou',(s,P)=>{const E=DE(P),mo=[...E.mo.children],A=46,D=164,Z=182,B=300,tl=9.4,td=.9,tr=3.95,T=tl+td+tr,co=c=>`rgb(${[[217,63],[54,134],[62,201]].map(l=>Math.round(DMZ(l[0],l[1],DCL(c,0,1)))).join()})`;let h=0;return {T:[5,6.4,5.2],ini:[1,2.6],pinta(k,q,dt){h+=dt;
 mo.forEach((e,i)=>{const t=(h+i*T/46)%T,x=t<tl?A+(D-A)*t/tl:t<tl+td?D+(Z-D)*(t-tl)/td:Z+(B-Z)*(t-tl-td)/tr,c=DTR(x,D,Z),j=3.4*(1-.35*c),w=(8+i%4)*(1-.5*c);DA(e,{cx:x+(x<D-4||x>Z+4?j*Math.sin(h*w+i*2.1):0),cy:46+34*((i*.618)%1)+j*.8*Math.cos(h*w*.9+i*1.3),fill:co(c)});DV(e,Math.min(1,(x-A)/8,(B-x)/8))});
 // de cerca
 const c=(k===1?q%3.2:h%3.2)/3.2,u=1-(1-c)*(1-c),d=15+34*u,v=5+17*(1-c),f=5+9*(1-u),o=Math.min(1,c*8,(1-c)*8);[-1,1].forEach((g,i)=>{const x=96+g*d;DA(E['m'+i],{cx:x,cy:133,fill:co(u)});DFL(E['v'+i],x+g*7,133,x+g*(7+v),133,7);DFL(E['f'+i],x-g*7,133,x-g*(7+Math.min(f,d-9)),133,6)});DV(E.pr,o);DV(E.at,k===1?o:0);
 const m=k===2?DSU((q-.4)/1.6):1;DA(E.b0,{width:22*m});DA(E.b1,{width:88*m});const l=k===2?1:.35;for(const e of[E.b0,E.b1])DV(e,l)}}});
}

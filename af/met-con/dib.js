{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_con.py): el aire llega frío, azul, se calienta junto a la placa, rojo, y se lleva el calor
DIBG('.cvn',(s,P)=>{const E=DE(P),A=[...E.a0.children],B=[...E.a1.children],co=c=>`rgb(${[[85,196],[131,98],[196,90]].map(l=>Math.round(DMZ(l[0],l[1],DCL(c,0,1)))).join()})`;let h=0;return {T:[5.6,5.6],ini:[0,.6],pinta(k,q,dt){h+=dt;
 A.forEach((e,i)=>{const u=(h/4.2+i/14)%1,g=Math.pow(u,1.7);DA(e,{cx:26+23+(i%3)*4+46*Math.pow(1-u,2.4),cy:126-(96+(i%3)*2)*g-6*Math.sin(Math.PI*u),fill:co(u*1.5-.15)});DV(e,Math.min(1,u*7,(1-u)*7))});
 B.forEach((e,i)=>{const u=(h/1.25+(i*.7549)%1)%1,x=26*((i*.5698+.1)%1);DA(e,{cx:200+23+x*1.35,cy:27+102*u,fill:co(u*1.15*Math.exp(-x/9))});DV(e,Math.min(1,u*8,(1-u)*8))});
 const v=k?1:.28+(dt&&q<.5?.72*(1-q*2):0);DV(E.la1,k?DMZ(.28,1,DTR(q,0,.5)):v);DV(E.ve,k?DMZ(.28,1,DTR(q,0,.5)):v)}}});
}

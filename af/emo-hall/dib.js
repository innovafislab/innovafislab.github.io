{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/emo_hal.py): los portadores avanzan; con el campo se desvían hasta que la carga de los bordes equilibra la fuerza, y entonces vuelven a ir rectos
DIBG('.hal',(s,P)=>{const E=DE(P),X=70,Y=38,W=170,H=72,po=[...E.po.children].map((e,i)=>({e,x:(i*.7549%1)*W,y:14+((i*.5698+.1)%1)*(H-28),y0:14+((i*.5698+.1)%1)*(H-28)}));return {T:[4,6,5.4],ini:[0,1],pinta(k,q,dt){
 // c: la carga acumulada, de 0 a 1; mientras falta, los portadores se desvían
 const c=k===0?(dt?1-DSU(q/.6):0):k===1?DTR(q,.6,5.6):1,b=k?1:dt?1-DTR(q,0,.5):0,d=k===1&&q>.4?(1-c)*46:0;for(const o of po){o.x+=dt*44;o.y-=dt*d*(1+Math.max(0,o.x/W));if(o.x>W+4||o.y<5){o.x=o.y<5?-4-Math.random()*150:-4;o.y=o.y0}DX(o.e,X+o.x,Y+o.y)}
 DV(E.ca,b);[...E.ac.children].forEach((e,i)=>DV(e,DTR(c,[4,1,6,0,3,7,2,5][i]/8,[4,1,6,0,3,7,2,5][i]/8+.12)));[...E.fa.children].forEach((e,i)=>DV(e,DTR(c,[4,1,6,0,3,7,2,5][i]/8,[4,1,6,0,3,7,2,5][i]/8+.12)));DV(E.fz,k===2?DTR(q,.3,.8):0);DX(E.ag,172,138,-45*0+(c*42))}}});
}

{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/emo_hal.py): las cargas avanzan; con el campo se desvían hacia el borde superior hasta que el campo eléctrico que crean equilibra la fuerza magnética, y entonces vuelven a ir rectas
DIBG('.hal',(s,P)=>{const E=DE(P),X=62,Y=46,W=186,H=78,M=Y+H/2,G=62,po=P.l('po'),or=[4,1,6,0,3,7,2,5];let f=0;return {T:[4,6.4,5.6],ini:[0,1],pinta(k,q,dt){
 // c: la carga acumulada en los bordes, de 0 a 1; f: lo que ha avanzado la corriente. En el último caso acaba con la carga que lleva las fuerzas en el centro
 const c=k===0?0:k===1?DTR(q,.8,6):1,b=k===0?(dt?1-DTR(q,0,.4):0):k===1?DTR(q,0,.6):1;f=k===2?31+G*(q-5.6)/1.4:f+dt*G/1.4;
 po.forEach((e,i)=>{const x=((f+G*i)%W+W)%W,s=k===1?DTR(q,.4,.9)*(1-c)*92*(x/W)**1.7:0,y=Math.max(Y+7,M-s);DX(e,X+x,y);DV(e,y>Y+16?1:DTR(y,Y+7,Y+16))});
 DV(E.fm,b);DV(E.tm,b);DFL(E.fe,0,5,0,5+18*c,7);DV(E.te,DTR(c,.35,.6));DV(E.ca,b);DV(E.ee,c);DV(E.uh,c);for(const [g,n] of[['ac',0],['fa',1]])[...E[g].children].forEach((e,i)=>{const j=i/3|0,r=or[j]/8;DV(e,DTR(c,r*.9,r*.9+.1))})}}});
}

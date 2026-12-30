{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_ten.py): el anillo sube, la película se estira y tira cada vez más, hasta que se rompe; en caliente se rompe antes. y, la altura del anillo; F, la fuerza, de 0 a 1
DIBG('.ten',(s,P)=>{const E=DE(P),X=82,mo=[...E.mo.children].map((e,i)=>({e,x:217+26*(i%5),y:61+26*(i/5|0)}));let h=0;return {T:[5,5,4.6,8.2],ini:[0,1],pinta(k,q,dt){h+=dt;
 // caliente: c. El anillo sube de y=110, tocando el agua, a 78
 const c=k===3?DTR(q,0,.6):k===0&&dt?1-DTR(q,0,.6):0,M=k===3?.7:1;let y,F,r=0;
 if(k===0){y=110;F=.05}else if(k===1){const u=DSU((q-.6)/3.4);y=110-26*u;F=.05+.8*u}else if(k===2){const u=DTR(q,.2,1.4);r=q>1.4?1:0;y=r?78-10*DAS(q-1.4,3,9):84-6*u;F=r?.05:.85+.15*u}else{const z=q>5?1:0,p=z?q-5:q,u=p<.7?0:z?.88*DSU((p-.7)/1.8):DTR(p,.7,3.6);r=!z&&q>3.6?1:0;y=p<.7?DMZ(z?77:68,110,DSU(p/.7)):r?87-10*DAS(q-3.6,3,9):110-23*u;F=r||p<.7?.05:.05+.65*u}
 E.an.setAttribute('transform',`translate(0 ${DF(y)})`);const m=(y+112)/2+3,l=y>109?0:1;DV(E.pl,r||(k===3&&(q>5?q-5:q)<.7)?0:1);E.pf.setAttribute('d',`M${X-38} ${DF(y)}Q${X-34} ${DF(m)} ${X-44} 112H${X+44}Q${X+34} ${DF(m)} ${X+38} ${DF(y)}Z`);E.pb.setAttribute('d',`M${X-38} ${DF(y)}Q${X-34} ${DF(m)} ${X-44} 112M${X+38} ${DF(y)}Q${X+34} ${DF(m)} ${X+44} 112`);
 DV(E.fu,r||F<.12?0:Math.min(1,(110-y)/14));DFL(E.fi,X,y-40,X,y-40-(6+20*F),9);DV(E.tp,E.pl.style.visibility==='hidden'?0:DTR(91-y,3,8));
 DA(E.ba,{y:138-100*F,height:100*F});const mx=k===2?q>1.4:k===3?1:0;DV(E.mx,mx?1:0);if(mx)E.mx.setAttribute('d',k===3&&(r||q>5)?'M162 38H186M162 68H186':'M162 38H186');
 for(let i=0;i<20;i++){const o=mo[i],p=i*2.4,a=1.1+3*c;DA(o.e,{cx:o.x+a*Math.sin(h*(3+i%3)*(1+c)+p),cy:o.y+a*Math.cos(h*(4-i%3)*(1+c)+p*1.7)})}DV(E.at,k===0&&dt?DTR(q,.4,.9):1-.65*c);DV(E.cl,c);DV(E.ta,1-c);DV(E.f1,mx?1:0);DV(E.f2,k===3&&(r||q>5)?1:0)}}});
}

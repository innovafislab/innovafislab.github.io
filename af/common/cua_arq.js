// Arquímedes, la esfera: se baja con el dinamómetro dentro del agua; de cerca, lo que aprieta el agua en cada punto. Lo usan Física (fis-arq) y Acústica y Fluidos (arq); el dibujo, en af/esq/fis_arq.py
DIBG('.ar1',(s,P)=>{const E=DE(P),X=70,cx=258,cy=92,pr=P.l('pr');return {T:[4.2,5,5.6],ini:[0,1],pinta(k,q,dt){
 const z=k===0?(dt?1-DSU(q/.9):0):k===1?DSU((q-.3)/1.6):1,y=8+36*z,r=DMZ(.72,.42,DCL((z-.45)/.55,0,1)),D=17+r*42,nv=134-5*DCL((z-.45)/.55,0,1);
 DX(E.di,X,y);E.hl.setAttribute('d',`M${X} 8V${DF(y+1)}`);E.mu.setAttribute('d',DMU(0,14,0,D,6,7));E.ag.setAttribute('d',`M-6 ${DF(D)}H6`);E.hi.setAttribute('d',`M0 ${DF(D)}V88`);DX(E.es,0,100);
 DA(E.agu,{d:`M${X-35} ${DF(nv)}H${X+35}V182q0 3 -3 3H${X-32}q-3 0 -3 -3Z`,fill:'#5583c4','fill-opacity':.28,stroke:'none'});E.niv.setAttribute('d',`M${X-35} ${DF(nv)}H${X+35}`);
 const m=z>.6?1:0;DV(E.lp,m?0:1);DV(E.lf,m);
 const w=DCL((z-.45)/.55,0,1);DA(E.agl,{y:cy+65-130*w,height:130*w});const a=k===1?DTR(q,2,2.5):k===2?1-DTR(q,0,.6):0;pr.forEach(e=>DV(e,a));DV(E.lr,a);
 const b=k===2?DTR(q,.6,1.1):0;DFL(E.pe,cx,cy,cx,cy+44,9);DFL(E.em,cx,cy,cx,cy-24*Math.max(b,.01),9);DV(E.em,b);DV(E.te,b);const b2=k===2?DTR(q,1.2,1.7):0;DFL(E.fd,cx,cy-25,cx,cy-25-20*Math.max(b2,.01),9);DV(E.fd,b2);DV(E.td,b2);const c=k===1?1-DTR(q,1.6,2):1;DV(E.pe,c);DV(E.tp,c)}}});

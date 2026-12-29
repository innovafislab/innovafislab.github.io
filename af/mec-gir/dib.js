{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/mec_gir.py). Parte 1: la pesa cae 70 puntos y hace girar el disco; g, la parte de la energía que se lleva el giro
DIBG('.gi1',(s,P)=>{const E=DE(P),X=88,Y=66,r=15,H=70;let w=0;return {T:[5,5.4,6.2],ini:[0,.8],pinta(k,q,dt){
 const m=k===2?DSU((q-.1)/.5):k===0&&dt?1-DSU(q/.5):0,g=.74+.13*m,TT=2.2*Math.sqrt((1/(1-g))/(1/.26)),t=q-1,y=q<.8&&dt?H*(1-DSU(q/.8)):t<=0?0:Math.min(H,H*(t/TT)**2),W=2*H/TT/r;if(q<.8||t<TT)w=y/r;else w+=dt*W;
 E.di.setAttribute('transform',`translate(${X} ${Y}) rotate(${DF(w*180/Math.PI)})`);E.dm.setAttribute('transform',`translate(${X} ${Y}) rotate(${DF(w*180/Math.PI)})`);E.bo.setAttribute('stroke-width',(2.4+4.6*m).toFixed(1));DX(E.pe,X+r,88+y);E.hi.setAttribute('d',`M${X+r} ${Y}V${DF(88+y)}`);
 const u=y/H,a=126*u*g,c=126*u*(1-g);DA(E.ep,{y:22+126*u,height:126*(1-u)});DA(E.eg,{y:148-a,height:a});DA(E.ec,{y:148-a-c,height:c});DX(E.tg,310,148-a/2);DV(E.tg,a>18?1:0);DX(E.tc,310,148-a-c/2);DV(E.tc,c>13?1:0)}}});
// Parte 2: el eje, en perspectiva, desde un poco arriba. h, el ángulo que ha girado alrededor del pie, contra las agujas del reloj visto desde arriba; w, el giro del disco; L apunta del disco a la pesa. En una vuelta del dibujo, el eje da una vuelta entera, y al pararse queda como al empezar
DIBG('.gi2',(s,P)=>{const E=DE(P),X=112,Y=74,se=.3,ce=Math.sqrt(1-se*se),R=33,J=(x,y,z)=>[X+x,Y-y*se-z*ce],tx=E.tl.querySelector('text');let h=-.32,w=0;return {T:[4.4,5.4,7.4,7.4],ini:[0,.6],pinta(k,q,dt){
 const m=k?1:0,f=k===3?DMZ(1,1.7,DSU((q-.3)/1)):k===0&&dt?DMZ(1.7,1,DSU(q/.6)):1,L=44*f*.8,o=(k===1?DTR(q,1,1.4)*.18:k===2?DTR(q,0,.6)*.47:k===3?.47/f:0);h+=dt*o;w+=dt*9*f;if(k===0){const a=((h+.32)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);if(a>.01&&dt){h+=(a>Math.PI?1:-1)*Math.min(dt*5,a>Math.PI?2*Math.PI-a:a)}}
 const c=Math.cos(h),n=Math.sin(h),A=u=>J(u*c,u*n,0),a=A(-86),b=A(92);E.ej.setAttribute('d',`M${DF(a[0])} ${DF(a[1])}L${DF(b[0])} ${DF(b[1])}`);
 const pd=g=>J(-76*c+R*Math.sin(g)*n,-76*n-R*Math.sin(g)*c,R*Math.cos(g));let d='';for(let i=0;i<40;i++){const v=pd(i*Math.PI/20);d+=(i?'L':'M')+DF(v[0])+' '+DF(v[1])}E.ds.setAttribute('d',d+'Z');const v=pd(w);DA(E.mk,{cx:v[0],cy:v[1]});
 let e='';for(const g of[0,1]){const r=9;for(let i=0;i<=20;i++){const z=i*Math.PI/10,p=J((46+g*12)*c+r*Math.sin(z)*n,(46+g*12)*n-r*Math.sin(z)*c,r*Math.cos(z));e+=(i?'L':'M')+DF(p[0])+' '+DF(p[1])}}E.co.setAttribute('d',e);E.co.setAttribute('fill-opacity','.55');
 const l0=A(-58),l1=A(-58+L);DFL(E.ml,l0[0],l0[1]-9,l1[0],l1[1]-9,10);DX(E.tl,(l0[0]+l1[0])/2,(l0[1]+l1[1])/2-17);const pw=A(88);DX(E.mp,pw[0],pw[1]);DV(E.mp,k===0?(dt?1-DTR(q,0,.4):0):k===1?DTR(q,.1,.5):1);
 const c0=A(0),c1=A(88),z=k===1?DTR(q,.6,1)*(1-DTR(q,4.8,5.2)):0;DCO(E.cr,c0[0],c0[1]-24,c1[0],c1[1]-24);DX(E.tr,(c0[0]+c1[0])/2,(c0[1]+c1[1])/2-31);DV(E.cr,z);DV(E.tr,z);const pc=A(-76);DX(E.td,pc[0],pc[1]+R+15);{const w=k===3?DTR(q,6.8,7.2):0;DV(E.td,k===0?1:w);DV(E.tv,k<2?1:w);const u=A(52);DX(E.tk,u[0]+4,u[1]-17);DV(E.tk,k===0?1:k===1?1-DTR(q,0,.3):w)}
 DV(E.pc,k>1?1:0);{let g='';for(let i=0;i<=24;i++){const a=(200+140*i/24)*Math.PI/180;g+=(i?'L':'M')+DF(X+36*Math.cos(a)*1)+' '+DF(134-10*Math.sin(a))}const a=340*Math.PI/180,x=X+36*Math.cos(a),y=134-10*Math.sin(a);E.ap.setAttribute('d',g+DPU(x+1,y-1,Math.atan2(-10*Math.cos(a),-36*Math.sin(a)),8));E.ap.setAttribute('fill','none')}
 // desde arriba
 const x=284,y=84,xx=x+L*.86*c,yy=y-L*.86*n;DFL(E.l1,x,y,xx,yy,10);DX(E.t1,x+L*.43*c+13*n,y-L*.43*n+13*c);DV(E.l0,0);DV(E.mo,k?1:0);DFL(E.mo,xx,yy,xx-26*n,yy-26*c,8);DV(E.tm,k===1?1:k===3?DTR(q,6.8,7.2):0);DX(E.tm,Math.min(338,xx-26*n+22),yy-26*c-6)}}});
}

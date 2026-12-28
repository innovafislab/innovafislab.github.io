{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_vac.py): la raíz del nivel baja en línea recta con el tiempo. Sin rozamiento, en 0,72 del tiempo
DIBG('.vac',(s,P)=>{const E=DE(P),Y=141,H=97,h=29,X=214,W=106,Z=.72,lv=u=>(Math.sqrt(H)-(Math.sqrt(H)-Math.sqrt(h))*u)**2,go=[...E.go.children];let f=0;return {T:[4.2,6.2,6],ini:[2,4.5],pinta(k,q,dt){
 const u=k===0?(dt?0:0):k===1?DTR(q,.3,5.2):DTR(q,.6,4.6),n=k===0&&dt&&q<.6?DMZ(h,H,DSU(q/.6)):k===2&&q<.5?DMZ(h,H,DSU(q/.5)):lv(u),v=Math.sqrt(n/H),w=48*v,L=u>=1&&k===2?1:1;
 DA(E.ag,{y:Y-n,height:n+8});E.ni.setAttribute('d',`M55 ${DF(Y-n)}H119`);E.ch.setAttribute('d',`M138 ${Y}Q${DF(138+w*.62)} ${Y} ${DF(138+w)} ${Y+33}`);f+=dt*v*62;DV(E.go,1);go.forEach((e,i)=>{const z=((f/106+i/14)%1),x=33+0;if(z<.55){const g=z/.55;DX(e,60+i%4*13+(121-60-i%4*13)*g*g,DMZ(Y-n+8+(i%5)*Math.max(2,(n-14)/5),Y,g*g));DV(e,Math.min(1,g*4))}else{const g=(z-.55)/.45,a=138+w*.62;DX(e,(1-g)*(1-g)*138+2*g*(1-g)*a+g*g*(138+w),Y+33*g*g);DV(e,1)}});
 const o=k===2?1:0,cu=(u,z)=>DCU(x=>Y-lv((x-X)/(W*z)),X,X+Math.max(.5,W*z*u),40),u0=Math.min(1,u/Z);E.c1.setAttribute('d',k===0?'':cu(u,1));E.c0.setAttribute('d',o&&u?cu(u0,Z):'');DV(E.pu,k===0?0:1);DX(E.pu,X+W*u,Y-lv(u));DV(E.p0,o);DX(E.p0,X+W*Z*u0,Y-lv(u0));DV(E.ro,o?DTR(q,3.6,4):0)}}});
}

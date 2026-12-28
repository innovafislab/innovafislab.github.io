{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/met_inv.py): cada onda es un trozo de infrarrojo. En el aire sale; en el CO₂, una molécula lo absorbe, vibra y lo vuelve a emitir hacia otro lado. De cada tres, sale una
DIBG('.inv',(s,P)=>{const E=DE(P),A=126,B=264,G=26,mq=P.l('mq'),MQ=[[-2,84,20],[24,102,-30],[2,124,50],[27,138,10]],lz=P.l('lz'),
 RA=[[4,112,84,66],[2,128,72,146],[-4,100,-58,54]],RB=[[14,150,2],[-12,122,1],[32,120,0]],SA=[[-14,96],[70,72],[-16,132]],on=(e,x1,y1,x2,y2,u)=>{const L=Math.hypot(x2-x1,y2-y1),z=u*(L+G),i=DCL((z-G)/L,0,1),j=DCL(z/L,0,1);e.setAttribute('d',u<=0||u>=1||j-i<.02?'':DONDA(x1,y1,x2,y2,L/8.5,3.2,h*3,i,j))};let h=0,ta=10,tb=10;
 return {T:[5.4,6.6,5.8],ini:[2,2.4],pinta(k,q,dt){h+=dt;const a=k===0?DMZ(8,18,DSU((q-.9)/4)):k===1?DMZ(18,21,q/6.6):21,b=k===0?DMZ(8,18,DSU((q-.9)/4)):k===1?DMZ(18,30,q/6.6):DMZ(30,48,DSU(q/4));if(!dt&&k){ta=a;tb=b}else{const v=dt*34;ta+=DCL(a-ta,-v,v);tb+=DCL(b-tb,-v,v)}
 E.ta.setAttribute('d',`M${A-26} 138V${DF(138-ta)}`);E.tb.setAttribute('d',`M${B-26} 138V${DF(138-tb)}`);lz.forEach((e,i)=>{const u=(h*.9+i*.33)%1;DFL(e,50+8*u,78+19*i,74+8*u,78+19*i,7);DV(e,Math.min(1,u*5,(1-u)*5))});
 RA.forEach((r,i)=>on(E['q'+i],A+r[0],r[1],A+r[2],r[3],((h/2.1+i/3)%1)*1.1));E.q3.setAttribute('d','');const vi=[0,0,0,0];RB.forEach((r,i)=>{const u=(h/3.6+i/3)%1,m=MQ[r[2]],n=SA[i];on(E['w'+i],B+r[0],r[1],B+m[0],m[1],u/.36);on(E['w'+(i+3)],B+m[0],m[1],B+n[0],n[1],(u-.52)/.40);if(u>.2&&u<.58)vi[r[2]]=1});
 mq.forEach((e,i)=>{const m=MQ[i],c=e.children,v=vi[i]?2.4*Math.sin(h*34):0;DX(e,B+m[0],m[1],m[2]);DA(c[0],{cx:-6-v});DA(c[1],{cx:6-v});DA(c[2],{cx:v*.8});c[3].setAttribute('d',`M${DF(-6-v)} 0L${DF(6-v)} 0`)})}}});
}

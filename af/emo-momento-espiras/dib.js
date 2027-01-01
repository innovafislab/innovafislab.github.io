{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_mom.py). Primero, la espira entre las bobinas, colgada del dinamómetro, en perspectiva; después se aparta a la izquierda y aparece al lado vista desde arriba, con las fuerzas y el ángulo. En el último caso cambia el ángulo, el campo, las vueltas o el diámetro
// Ejes: x, el de las bobinas, que es el del campo; y, hacia arriba; z, hacia quien mira. pro(az, el, S, X, Y): de un punto a su sitio en el dibujo, con la mirada girada az y levantada el; .d, lo cerca que está
const R=Math.PI/180,pro=(az,el,S,X,Y)=>{const a=Math.cos(az),b=Math.sin(az),c=Math.cos(el),d=Math.sin(el),g=p=>[X+S*(p[0]*a-p[2]*b),Y+S*(p[0]*b*d-p[1]*c+p[2]*a*d)];g.d=p=>p[0]*b*c+p[1]*d+p[2]*a*c;return g},pat=(g,L,z)=>'M'+L.map(p=>g(p).map(DF).join(' ')).join('L')+(z?'Z':''),
 aro=(g,x,r,s)=>{let d='',v=0;for(let i=0;i<=90;i++){const t=(i*4-90)*R,p=[x,r*Math.cos(t),r*Math.sin(t)];if(s*g.d(p)<0){v=0;continue}d+=(v?'L':'M')+g(p).map(DF).join(' ');v=1}return d},
 // un arco horizontal de radio r, a la altura y, del ángulo a al b (grados; 90, delante; crece en el sentido de las agujas del reloj, visto desde arriba): [el arco, su punta]
 gir=(g,r,y,a,b,s)=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/6)),L=[...Array(n+1)].map((_,i)=>{const h=(a+(b-a)*i/n)*R;return g([r*Math.cos(h),y,r*Math.sin(h)])}),p=L[n],q=L[Math.max(0,n-2)];return ['M'+L.slice(0,n).map(v=>v.map(DF).join(' ')).join('L'),DPU(p[0],p[1],Math.atan2(p[1]-q[1],p[0]-q[0]),s)]},
 // cómo se para algo que gira frenado: de 0 a 1
 asi=t=>t<=0?0:1-Math.exp(-1.5*t)*Math.cos(5*t);
const XB=1.14,RB=.85,YD=1.54,RD=.30,HD=.14;
for(const p of[1,2,3,4])DIBG('.mo'+p,(s,P)=>{const E=DE(P),lb=[...E.lb.children],fl=[...E.fl.children],ra=[...E.ra.children],CX=270,CY=94,W=70,NV=p<3?3:1;let h=0;
 return {T:[4.8,6,4.4,p===1?7:5],ini:[0,1],pinta(k,q,dt){h+=dt*1.5;
  // v: la vuelta al principio, desde la última imagen. m: 0, la perspectiva sola y centrada; 1, apartada
  const v=k===0&&dt?1-DSU(q/.9):0,m=k===0?v:k===1?DSU((q-.1)/1.2):1,ve=(a,b)=>k===0?(dt?1-DTR(q,0,.5):0):k===1?DTR(q,a,b):1,
  z=k===3?DSU((q-.6)/1.3):v,pd=ve(.8,1.5),fv=ve(1.8,2.5),tv=ve(2.5,3),bv=k===0?Math.max(dt?1-DTR(q,0,.5):0,DTR(q,1.7,2.4)):1,
  a=p===1&&k===3?(q<.5?90:q<3.6?DMZ(90,0,DSU((q-.5)/2.2)):DMZ(0,55,DSU((q-3.6)/1.3))):k===0?DMZ(90,p===1?55:90,v):k===1?90-28*asi(q-3):k===2?DMZ(62,90,DSU((q-.5)/1.6)):90,
  A=a*R,sn=Math.sin(A),cs=Math.cos(A),F=p===1?1:p===4?DMZ(.52,.91,z):.55*(1+z),r=p===4?DMZ(.27,.47,z):.42,r2=p===4?DMZ(24,42,z):30,T=F*sn*r,TM={1:.42,2:1.1*.42,3:1.1*.42,4:.91*.47}[p],w=(k<2?v:k===2?DSU((q-.5)/1.6):1)*T/TM,dv=k===0?v:k===1?0:k===2?DTR(q,.3,.8):DTR(Math.abs(T)/TM,.04,.2);
  // en perspectiva
  const S=DMZ(68,61,m),X=DMZ(172,97,m),Y=DMZ(125,124,m),g=pro(-19*R,25*R,S,X,Y),u=[sn,0,cs],n=[cs,0,-sn],an=(b,o)=>[u[0]*r*Math.sin(b)+n[0]*o,r*Math.cos(b),u[2]*r*Math.sin(b)+n[2]*o],rg=o=>pat(g,[...Array(60)].map((_,i)=>an(i*6*R,o)),1);
  [-XB,XB].forEach((x,i)=>{E['d'+i].setAttribute('d',aro(g,x,RB,-1));E['e'+i].setAttribute('d',aro(g,x,RB,1))});
  const bg=p===2?1+z:1.4;lb.forEach((e,i)=>{const y=[-.77,-.17,.17,.60][i];DFL(e,...g([-.86,y,0]),...g([.86,y,0]),7);DA(e,{'stroke-width':bg*1.05})});DV(E.lb,bv*.75);{const c=g([.50,.60,0]);DX(E.tb,c[0],c[1]-6);DV(E.tb,bv)}
  // el dinamómetro: mando, disco graduado, cuerpo y varilla. Al girarlo giran sus marcas
  const el=(y,a0,a1,R_=RD)=>[...Array(25)].map((_,i)=>{const t=(a0+(a1-a0)*i/24)*R;return [R_*Math.cos(t),y,R_*Math.sin(t)]}),y0=YD-HD;
  E.va.setAttribute('d',pat(g,[[0,y0-.34,0],[0,r,0]]));E.cu.setAttribute('d',pat(g,[[-.065,y0,0],[-.065,y0-.34,0],[.065,y0-.34,0],[.065,y0,0]]));
  E.ca.setAttribute('d',pat(g,[...el(YD,19,-161),...el(y0,199,19)],1));E.ta.setAttribute('d',pat(g,el(YD,0,360),1));
  E.mr.setAttribute('d',[...Array(24)].map((_,i)=>{const t=(i*15-w*100)*R,c=[RD*Math.cos(t),0,RD*Math.sin(t)];return g.d(c)<.02?'':pat(g,[[c[0],YD-.01,c[2]],[c[0],YD-(i%4?.05:.09),c[2]]])}).join(''));
  E.bo.setAttribute('d',pat(g,[...el(YD+.09,-180,0,.085),...el(YD,0,180,.085)],1));
  // la espira, sus vueltas y la corriente
  E.ar.setAttribute('d',NV===3?[-.10,0,.10].map(rg).join(''):rg(p===3?-.05*z:0));E.a2.setAttribute('d',p===3?rg(.05):'');DV(E.a2,p===3?z:0);
  fl.forEach((e,i)=>{const b=h+i*Math.PI/2,o=NV===3?.10:p===3?-.05*z:0,c=g(an(b,o)),d=g(an(b+.05,o));DX(e,c[0],c[1],Math.atan2(d[1]-c[1],d[0]-c[0])/R)});
  // las fuerzas, en sus dos lados; el par, en el eje
  {const l=F*fv,a1=[-u[0]*r,0,-u[2]*r],a2=[u[0]*r,0,u[2]*r];DFL(E.f3,...g(a1),...g([a1[0],0,a1[2]-l]),9);DFL(E.f4,...g(a2),...g([a2[0],0,a2[2]+l]),9);const t=Math.min(1,Math.abs(T)/TM),y=.84,[c,d]=gir(g,.31,y,-30,-30+235*(.25+.75*t),10);E.tc.setAttribute('d',c);E.tp.setAttribute('d',d);const o=tv*DTR(t,.04,.2);DV(E.tc,o);DV(E.tp,o);const b=g([-.31,y,0]);DX(E.tt,b[0]-7,b[1]+5);DV(E.tt,o);
   const [e,f]=gir(g,RD+.13,y0+.02,200,200-220*(.25+.75*t),9);E.cr.setAttribute('d',e);E.cp.setAttribute('d',f);DV(E.cr,dv);DV(E.cp,dv);const j=g([-RD-.13,y0,0]);DX(E.fr,j[0]-6,j[1]+5);DV(E.fr,dv)}
  // rótulos
  {const c=g(an(52*R,0));DX(E.ti,c[0]+7,c[1]-3);const b=g([0,-r,0]);DX(E.le,b[0],b[1]+15);if(p===3){DX(E.n1,b[0],b[1]+15);DX(E.n2,b[0],b[1]+15);DV(E.le,0);DV(E.n1,1-DTR(z,.3,.5));DV(E.n2,DTR(z,.5,.7))}const d=g([XB,-RB,0]);d[1]+=19;DX(E.lb1,...d);if(p===2){DX(E.lb2,...d);DV(E.lb1,1-DTR(z,.3,.5));DV(E.lb2,DTR(z,.5,.7))}const e=g([RD,YD-HD/2,0]);DX(E.ld,e[0]+13,e[1]-4)}
  // desde arriba
  DV(E.pd,pd);const x1=CX-r2*sn,y1=CY-r2*cs,x2=CX+r2*sn,y2=CY+r2*cs,f=F*20*fv;
  E.es.setAttribute('d',`M${DF(x1)} ${DF(y1)}L${DF(x2)} ${DF(y2)}`);DA(E.es,{'stroke-width':p===3?3+3*z:4});DX(E.l1,x1,y1);DX(E.l2,x2,y2);
  E.ej.setAttribute('d',`M${CX} ${CY}L${DF(CX+41*cs)} ${DF(CY-41*sn)}`);DAR(E.an,CX,CY,18,0,-a,5);DX(E.tl,CX+28*Math.cos(A/2)+2,CY-28*Math.sin(A/2)+5);DV(E.tl,a>14?1:0);{const u=DCL((90-a)/25,0,1);DX(E.tn,CX+41*cs+4-10*u,CY-41*sn+12-17*u);DV(E.tn,DTR(a,18,26))}
  DFL(E.f1,x1,y1-8,x1,y1-8-f,9);DFL(E.f2,x2,y2+8,x2,y2+8+f,9);DX(E.g1,x1-7,y1-8-f*.55+4);DX(E.g2,x2-7,y2+8+f*.55+6);DV(E.g1,fv);DV(E.g2,fv);ra.forEach((e,i)=>{if(p===2)e.setAttribute('opacity',(.5+.5*z).toFixed(2))});
  DA(E.ba,{width:Math.max(.01,W*Math.abs(T)/TM*tv)})}}});
}

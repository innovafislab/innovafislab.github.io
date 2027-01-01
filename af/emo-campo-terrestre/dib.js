{
//@@FILE cua_dib.js
// Los dibujos de la guía (af/esq/emo_cam.py)
{const R=Math.PI/180,INC=56,asi=t=>t<=0?0:1-Math.exp(-1.7*t)*Math.cos(6.5*t);
DIBG('.ct1',(s,P)=>{const E=DE(P),C=DCA([[54,122],[54,146],[138,146],[138,122]]),fl=P.l('fl');let h=0;return {T:[4.4,5],ini:[0,.6],pinta(k,q,dt){const z=k?1+DSU((q-.4)/1):dt?2-DSU(q/.6):1;h+=dt*18*z;[...E.io.children].forEach((e,i)=>DX(e,...C(h+i*C.l/6)));
 fl.forEach((e,i)=>{const y=74+[-24,0,24][i],l=13*z;DFL(e,96-l,y,96+l,y,8)});for(const b of['bi','bb'])DA(E[b],{y:122-44*z,height:44*z})}}});
// Parte 2. La mesa, en perspectiva y después desde arriba. Ejes: x, el de las bobinas, hacia el este; y, hacia arriba; −z, el norte. pro(az, el, S, X, Y): de un punto a su sitio en el dibujo, con la mirada girada az y levantada el; .d, lo cerca que está
const pro=(az,el,S,X,Y)=>{const a=Math.cos(az),b=Math.sin(az),c=Math.cos(el),d=Math.sin(el),g=p=>[X+S*(p[0]*a-p[2]*b),Y+S*(p[0]*b*d-p[1]*c+p[2]*a*d)];g.d=p=>p[0]*b*c+p[1]*d+p[2]*a*c;return g},pat=(g,L,z)=>'M'+L.map(p=>g(p).map(DF).join(' ')).join('L')+(z?'Z':''),
 // el trozo de un aro (en x, de radio r) que queda delante (s=1) o detrás (s=−1) de la brújula
 aro=(g,x,r,s)=>{let d='',v=0;for(let i=0;i<=90;i++){const t=(i*4-90)*R,p=[x,r*Math.cos(t),r*Math.sin(t)];if(s*g.d(p)<0){v=0;continue}d+=(v?'L':'M')+g(p).map(DF).join(' ');v=1}return d};
DIBG('.ct2',(s,P)=>{const E=DE(P),TX=212,TY=146,H=62,B=[0,-Math.sin(INC*R),-Math.cos(INC*R)],XB=.95,RB=.70,RC=.42,YM=.86,CI=[...Array(60)].map((_,i)=>[RC*Math.cos(i*6*R),0,RC*Math.sin(i*6*R)]),lb=[...E.lb.children],f2=(e,g,p,q,z)=>DFL(e,...g(p),...g(q),z);
 return {T:[6,7.4,5.6],ini:[0,3],pinta(k,q,dt){const v=k===0&&dt?1-DSU(q/1.1):0,m=k===0?v:k===1?DSU((q-.5)/1.7):1,g=pro(-32*(1-m)*R,(33+57*m)*R,DMZ(66,72,m),88,DMZ(68,86,m)),t1=q-2.6,
  a=k===0?62*v:k===1?38*asi(t1):38+24*asi(q-.4),u=k===0?H*Math.tan(62*R)*v:k===1?H*Math.tan(38*R)*DSU(t1/.8):DMZ(H*Math.tan(38*R),H*Math.tan(62*R),DSU((q-.3)/.8)),al=Math.atan2(u,H)/R,c=k===0?1.7*v:k===1?DSU(t1/.8):1+.7*DSU((q-.3)/.8),e1=1-DTR(m,.1,.55),e2=k===0?v:k===1?DTR(q,2.3,2.8):1;
  // lo que hay en la mesa
  const TZ=DMZ(.74,.88,m);  E.me.setAttribute('d',pat(g,[[-1.17,-YM,-TZ],[1.17,-YM,-TZ],[1.17,-YM,TZ],[-1.17,-YM,TZ]],1));E.pi.setAttribute('d',pat(g,[[0,-YM,0],[0,0,0]]));DV(E.pi,1-m);
  [XB,-XB].forEach((x,i)=>{E['d'+i].setAttribute('d',aro(g,x,RB,-1));E['e'+i].setAttribute('d',aro(g,x,RB,1))});
  E.ci.setAttribute('d',pat(g,CI,1));E.ra.setAttribute('d',[...Array(12)].map((_,i)=>pat(g,[RC-.06,RC].map(r=>[r*Math.sin(i*30*R),0,-r*Math.cos(i*30*R)]))).join(''));
  const n=[Math.sin(a*R),0,-Math.cos(a*R)],w=[-n[2]*.055,0,n[0]*.055],pu=l=>pat(g,[[n[0]*l,0,n[2]*l],w,[-w[0],0,-w[2]]],1),o=g([0,0,0]);E.ag.setAttribute('d',pu(.37));E.as.setAttribute('d',pu(-.37));DA(E.pc,{cx:o[0],cy:o[1]});
  // el campo de la Tierra, que atraviesa la mesa hacia el norte y hacia abajo, y su componente horizontal, que es la que sigue la aguja
  const z0=YM/Math.tan(INC*R);lb.forEach((e,i)=>{const x=(i-2)*.58;f2(e,g,[x,YM,z0],[x,-YM*.96,-z0*.96],6)});DV(E.lb,e1*.8);const b=B.map(x=>x*1.02),h=[0,0,b[2]];f2(E.be,g,[0,0,0],b,9);DV(E.be,e1);f2(E.hb,g,[0,0,0],h,8);E.pr.setAttribute('d',pat(g,[h,b]));DV(E.pr,e1);
  {const p=g(h),r=g(b);DX(E.lh,DMZ(p[0]+10,p[0]-8,m),DMZ(p[1]-7,p[1]+8,m));DX(E.le,r[0]-3,r[1]+17);DV(E.le,e1);DX(E.no,o[0],o[1]-.559*72-10);DV(E.no,DTR(m,.75,1));f2(E.fn,g,[-.05,-YM,.66],[-.05,-YM,.14],6);DV(E.fn,e1);const y=g([-.05,-YM,.66]);DX(E.nm,y[0]+5,y[1]+3);DV(E.nm,e1);DX(E.bo,DMZ(193,156,m),DMZ(44,17,m))}
  // el campo de las bobinas, de una a otra
  {const l=.30*c,y=.53;f2(E.bh,g,[-l,0,y],[l,0,y],9);DV(E.bh,c>.12?DTR(m,.75,1):0);const r=g([0,0,y]);DX(E.ki,r[0],r[1]+15);DV(E.ki,c>.5?DTR(m,.75,1):0)}DV(E.va,DTR(m,.6,1));DV(E.vp,e1);
  // a la derecha: la Tierra y, después, la suma
  DV(E.ti,e1);DV(E.su,e2);DFL(E.vk,TX,TY-H,TX+u,TY-H,9);DV(E.vk,u>4?1:0);DFL(E.vs,TX,TY,TX+u,TY-H,10);DV(E.vs,u>4?1:0);DX(E.tk,TX+Math.max(16,u/2),TY-H-9);DV(E.tk,u>14?1:0);DAR(E.an,TX,TY,24,-90,-90+al,6);DX(E.ta,TX+30*Math.sin(al/2*R)+4,TY-30*Math.cos(al/2*R)-2);const y=u>14?1:0;DV(E.an,y);DV(E.ta,y);DX(E.ts,TX+u*.55+9,TY-H*.55+14);DV(E.ts,y)}}});
// Parte 3. La Tierra gira hasta poner Madrid arriba, y el recuadro amplía lo que hay allí hasta que las líneas de campo quedan rectas: el laboratorio, visto de lado, con el norte a la izquierda, como en la Tierra
DIBG('.ct3',(s,P)=>{const E=DE(P),X=66,Y=92,XL=204,YS=148,YC=90,LA=49.6,lb=[...E.lb.children],zl=[...E.zo.querySelectorAll('.lt')],zc=E.zo.querySelector('circle');for(const e of[...zl,zc])e.setAttribute('vector-effect','non-scaling-stroke');
 // en la lente, las mismas líneas con más puntos cerca del suelo, para que de cerca no salgan a trozos
 {const mm=Math.atan(2/Math.tan(INC*R));zl.forEach((e,i)=>{const q=[1.22,1/Math.sin(mm)**2,1.98][i>>1],a=Math.asin(1/Math.sqrt(q)),g=i%2?-1:1,p=[];for(let j=0;j<=110;j++){const u=g*(a+(Math.PI-2*a)*(Math.exp(j*.08)-1)/(Math.exp(8.8)-1)),d=30*q*Math.sin(u)**2,h=Math.PI/2+mm-u;p.push((d*Math.cos(h)).toFixed(4)+' '+(-d*Math.sin(h)).toFixed(4))}e.setAttribute('d','M'+p.join('L'))})}
 lb.forEach((e,i)=>{const x=XL+(i-2)*(YS-YC)/Math.tan(INC*R),y0=12,y1=YS-4,c=1/Math.tan(INC*R);DFL(e,x-(y0-YC)*c,y0,x-(y1-YC)*c,y1,7)});
 return {T:[7,5.4,5],ini:[0,6.8],de:0,pinta(k,q,dt){const z=k===0&&dt?q:9,t=DSU((z-1.1)/1.2),g=LA*(1-t),r=30*Math.cos(0),a=(90-g)*R,mx=X+r*Math.cos(a),my=Y-r*Math.sin(a);
  E.gl.setAttribute('transform',`translate(${X} ${Y}) rotate(${DF(g)})`);DA(E.pm,{cx:mx,cy:my});DX(E.ma,mx+DMZ(25,-18,t),my-DMZ(5,8,t));{const b=(90-g+LA)*R;DX(E.po,X+40*Math.cos(b),Y-40*Math.sin(b)+4.5)}{const b=(180+INC-g)*R;DFL(E.bm,mx,my,mx+30*Math.cos(b),my-30*Math.sin(b),9);DV(E.bm,DTR(z,.5,1))}
  // la lente
  DV(E.co,DTR(z,2.3,2.7));DV(E.lu,DTR(z,2.3,2.7));const u=DTR(z,2.7,5.1),S=1.5*Math.pow(60,u<1?.5-.5*Math.cos(Math.PI*u):1);E.zo.setAttribute('transform',`translate(${XL} ${YS}) scale(${S.toFixed(3)}) translate(0 30)`);const l=DTR(z,4.7,5.6);zl.forEach(e=>DV(e,1-l));DV(E.la,l);DV(E.vi,l);
  // la aguja: horizontal, y se suelta
  const o=k===0?0:k===1?INC*asi(q-.9):INC,w=k===1?DTR(q,2.9,3.3):k===2?1:0;DX(E.ag,XL,YC,180-o);DV(E.ag,k===0?0:k===1?DTR(q,.1,.5):1);DAR(E.an,XL,YC,35,180,180-INC,6);DV(E.an,w);DV(E.ta,w);{const e=k===2?DTR(q,.3,.9):0;DV(E.ve,e);DV(E.lb,1-.65*e)}}}})}
}

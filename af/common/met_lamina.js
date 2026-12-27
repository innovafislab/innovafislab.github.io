/* ================= lámina mural con el esquema del oscilador de gas (Coeficiente adiabático) ================= */
// Usa met_muro.js. Pone en un dibujo las letras de la fórmula y las fuerzas que sostienen el cilindro, con la notación de la guía. Papel entre dos listones de madera, colgado de un gancho por un cordel, como la lámina de Curvas IDF. De tamaño A4. Al tocarla, se balancea. Origen: el gancho, en la pared. O.toca(); O.paso(dt)
const LAO={w:.210,h:.297,e:.84,T:'#20262c',R:'#8c2b23',A:'#27507f',V:'#265c42',vid:'#46617b',gas:'#c5d5e0'};
// lo dibujado, en una hoja de 250 × 354, con la y hacia abajo; e: lo que mide en milímetros cada una de esas unidades
function pinOsc(x){const {T,R,A,V,vid,gas}=LAO,W=250,H=354,ma=(h,it)=>(it?'italic ':'')+h+'px '+(it?'KaTeX_Math':'KaTeX_Main')+',"Times New Roman",serif',
 ln=(c,g,...P)=>{x.strokeStyle=c;x.lineWidth=g;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()},tx=(t,a,b,h,al='center',p=600,c=T)=>{x.fillStyle=c;x.textAlign=al;x.font=p+' '+h+'px '+FONT;x.fillText(t,a,b)},
 // magnitudes: L, trozos [letra, subíndice o superíndice, en redonda, 1 si va arriba]
 an=(L,h)=>{let s=0;for(const [t,u,r] of L){x.font=ma(h,!r);s+=x.measureText(t).width;if(u){x.font=ma(h*.70);s+=x.measureText(u).width+h*.04}}return s},
 le=(L,a,b,h,al='center',c=T)=>{a-=al==='center'?an(L,h)/2:al==='right'?an(L,h):0;x.fillStyle=c;x.textAlign='left';for(const [t,u,r,s] of L){x.font=ma(h,!r);x.fillText(t,a,b);a+=x.measureText(t).width;if(u){x.font=ma(h*.70);x.fillText(u,a+h*.03,b+(s?-h*.40:h*.20));a+=x.measureText(u).width+h*.04}}},
 pta=(a,b,u,v,c,l)=>{x.fillStyle=c;x.beginPath();x.moveTo(a,b);x.lineTo(a-u*l-v*l*.40,b-v*l+u*l*.40);x.lineTo(a-u*l*.82,b-v*l*.82);x.lineTo(a-u*l+v*l*.40,b-v*l-u*l*.40);x.fill()},
 fl=(a,b,c,d,g,col,l=g*4.6,dos)=>{const m=Math.hypot(c-a,d-b),u=(c-a)/m,v=(d-b)/m;ln(col,g,dos?[a+u*l*.7,b+v*l*.7]:[a,b],[c-u*l*.7,d-v*l*.7]);pta(c,d,u,v,col,l);if(dos)pta(a,b,-u,-v,col,l)};
 x.lineCap='butt';x.lineJoin='round';x.textBaseline='alphabetic';x.fillStyle='#edebe3';x.fillRect(0,0,W,H);tx(LNG.t('Oscilador de gas','Gas oscillator'),W/2,30,17,'center',700);
 /* el matraz con su tubo y el cilindro: el tubo, más ancho de lo que toca, para que se vea */
 const X=78,Y=196,Q=49,ne=14.5,tu=10,yb=Y+Q*.90,yt=56,yn=136,yc=[84,111],cu=(d=0)=>{const q=Q-d,a=Math.asin((ne-d)/q),b=Math.acos((yb-d*.6-Y)/q);x.moveTo(X-ne+d,yn);x.lineTo(X-ne+d,Y-q*Math.cos(a));x.arc(X,Y,q,-Math.PI/2-a,Math.PI/2+b,true);x.lineTo(X+q*Math.sin(b),yb-d*.6);x.arc(X,Y,q,Math.PI/2-b,-Math.PI/2+a,true);x.lineTo(X+ne-d,yn)};
 x.fillStyle=gas;x.beginPath();cu(1.6);x.closePath();x.fill();x.fillRect(X-tu,yc[1],2*tu,yn-yc[1]+4);
 // boca de entrada del aire, a la izquierda
 {const a=-2.42,c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[X+c*u-s*v,Y+s*u+c*v];x.fillStyle=gas;x.beginPath();[p(Q-4,-6.2),p(Q+19,-6.2),p(Q+19,6.2),p(Q-4,6.2)].forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.fill();x.strokeStyle=vid;x.lineWidth=2.4;x.beginPath();cu();x.stroke();x.strokeStyle=gas;x.lineWidth=3.4;x.beginPath();x.arc(X,Y,Q,a-.115,a+.115);x.stroke();ln(vid,2.4,p(Q-.5,-7),p(Q+19,-7));ln(vid,2.4,p(Q-.5,7),p(Q+19,7));fl(...p(Q+37,0),...p(Q+7,0),2.4,A,10);tx(LNG.t('aire','air'),8,p(Q+37,0)[1]-6,12.5,'left',600,A)}
 // tubo: dos paredes, con el orificio a la derecha, a la altura del borde de abajo del cilindro
 const yo=yc[1]+3.4;for(const s of[-1,1]){const w=x_=>X+s*x_;ln(vid,2.4,[w(ne),yn],[w(ne),yn-8],[w(tu+1.2),yn-15],...(s<0?[[w(tu+1.2),yt]]:[[w(tu+1.2),yo+2.6]]));if(s>0)ln(vid,2.4,[w(tu+1.2),yo-2.6],[w(tu+1.2),yt])}x.fillStyle=gas;x.beginPath();x.moveTo(X-tu,yn-14);x.lineTo(X-ne+1.2,yn-7.4);x.lineTo(X-ne+1.2,yn+3);x.lineTo(X+ne-1.2,yn+3);x.lineTo(X+ne-1.2,yn-7.4);x.lineTo(X+tu,yn-14);x.fill();
 fl(X+tu+4,yo,X+tu+23,yo,1.9,A,8);
 const cil=(a,b,c,d)=>{x.fillStyle=R;x.fillRect(a,b,c-a,d-b);const g=x.createLinearGradient(a,0,c,0);g.addColorStop(0,'rgba(40,0,0,.34)');g.addColorStop(.28,'rgba(255,255,255,.20)');g.addColorStop(.55,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(40,0,0,.38)');x.fillStyle=g;x.fillRect(a,b,c-a,d-b)};cil(X-tu+.4,yc[0],X+tu-.4,yc[1]);
 fl(X-tu-13,yc[0]-8,X-tu-13,yc[1]+9,2.0,R,8.5,1);ln(T,1.0,[X+tu-3,yc[0]+9],[X+tu+18,yc[0]-3]);le([['m']],X+tu+20,yc[0]+1,23,'left');
 ln(T,1.1,[X-tu,yt-3],[X-tu,yt-9]);ln(T,1.1,[X+tu,yt-3],[X+tu,yt-9]);fl(X-tu-10,yt-6,X-tu,yt-6,1.1,T,5);fl(X+tu+10,yt-6,X+tu,yt-6,1.1,T,5);le([['2','',1],['r']],X+tu+14,yt-.5,18,'left');
 le([['p'],[', ','',1],['V']],X,Y+13,29);
 /* las fuerzas, en equilibrio */
 // las flechas, a escala entre sí: la de abajo mide lo que las otras dos juntas
 const F=172,f0=102,f1=152,w=20;x.fillStyle=gas;x.fillRect(F-w,f1,2*w,214-f1);for(const s of[-1,1])ln(vid,2.4,[F+s*(w+1.4),62],[F+s*(w+1.4),214]);cil(F-w+.5,f0,F+w-.5,f1);
 fl(F,209,F,f1+1,4.4,A,15);le([['p'],[' π','',1],['r','2',0,1]],F+w+5,200,18.5,'left',A);fl(F,66,F,f0-1,3.6,V,13);le([['p','0'],[' π','',1],['r','2',0,1]],F+w+5,82,18.5,'left',V);
 x.fillStyle='#fff';x.beginPath();x.arc(F-9.5,f0+15,2.4,0,7);x.fill();fl(F-9.5,f0+15,F-9.5,f0+36,2.8,'#fff',9.5);le([['m'],['g']],F-4.5,f0+31,15,'left','#fff');
 /* la altura del cilindro con el tiempo, y su periodo */
 const g0=30,g1=228,gy=287,ga=20,P=54,yy=t=>gy-ga*Math.cos(2*Math.PI*(t-g0-14)/P);fl(g0,326,g0,247,1.5,T,7);fl(g0,326,g1+6,326,1.5,T,7);x.setLineDash([6,4]);ln('#7d8894',1.0,[g0,gy],[g1,gy]);x.setLineDash([]);
 x.strokeStyle=R;x.lineWidth=2.8;x.beginPath();for(let t=g0;t<=g1-4;t+=1){t===g0?x.moveTo(t,yy(t)):x.lineTo(t,yy(t))}x.stroke();{const a=g0+14+P,b=a+P,h=gy-ga-7;ln(T,1.0,[a,h-5],[a,gy-ga+1]);ln(T,1.0,[b,h-5],[b,gy-ga+1]);fl(a,h,b,h,1.4,T,6,1);x.fillStyle='#edebe3';x.fillRect((a+b)/2-8,h-6,16,12);le([['T']],(a+b)/2,h+6,18)}
 tx(LNG.t('tiempo','time'),g1+6,340,11.5,'right',600);x.save();x.translate(20,286);x.rotate(-Math.PI/2);tx(LNG.t('altura del cilindro','cylinder height'),0,0,11.5,'center',600);x.restore()}
function laminaOsc(par){const G=new THREE.Group();par.add(G);const {w:W,h:H,e}=LAO,k=COARSE?4.8:7.6,B=new Body(G),O={g:G,B,a:0,v:0},zc=.0110,p=new THREE.Group();G.add(p);p.position.set(0,0,zc);const C=new Body(p,{mov:true}),lis=(c,r,o)=>mat(c,r,0,Object.assign({nocast:true,id:'lao'},o)),
 f=c=>{c.setTransform(k*e,0,0,k*e,0,0);pinOsc(c);c.setTransform(1,0,0,1,0,0)},t=canvasTex(Math.round(W*1000*k),Math.round(H*1000*k),f),pinta=()=>{f(t.image.getContext('2d'));t.needsUpdate=true;invalidate()};t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;FONTS.push(pinta);LNG.cambio.push(pinta);
 // en el móvil la guía está cerrada y la letra de las fórmulas aún no ha llegado: se pide
 if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(q=>document.fonts.load(q,'pVmgrT2π0'))).then(pinta).catch(()=>{});
 const yc=-.0400,y0=yc-.0052,ym=y0-H/2,xc=.0680; // yc: el listón de arriba; ym: el centro del papel
 // el papel cuelga casi plano
 {const g=new THREE.PlaneGeometry(W,H,26,36),a=g.attributes.position;for(let i=0;i<a.count;i++){const u=a.getX(i)/W,v=a.getY(i)/H;a.setZ(i,(.0010*Math.sin(u*5.1+v*2.3)+.0008*Math.sin(v*6.3+u*3.1))*(1-4*v*v))}g.computeVertexNormals();C.add(g,lis('#ffffff',.62,{map:t,dust:0,cloud:.10,id:'lap2'}),MX(0,ym,0))}
 const ma=mat('#a97f4e',.46,0,{wood:{ax:'x',s:1.3,k:.9},nocast:true,id:'lam3'});for(const s of[-1,1]){const y=ym+s*(H/2-.0010);C.add(rbox(W+.0140,.0140,.0060,.0026,.020,2),ma,MX(0,y,.0034)).add(rbox(W+.0140,.0140,.0052,.0014,.020,1),ma,MX(0,y,-.0030));for(const q of[-.090,0,.090])tornC(C,mul(MX(q,y,.0063),AZ),.0024,'ran',M.nik,q*9+s)}
 const co=lis('#b9ae93',.85);for(const s of[-1,1])C.add(cyl(.0007,0,.0060,.0002,8),M.nik,MX(s*xc,yc-.0010,.0002)).add(new THREE.TorusGeometry(.0028,.0007,8,18),M.nik,MX(s*xc,yc+.0070,.0002));
 C.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-xc,yc+.0090,0],[-xc*.5,(yc+.0090)/2,-.0010],[-.0040,-.0022,-.0026],[0,0,-.0030],[.0040,-.0022,-.0026],[xc*.5,(yc+.0090)/2,-.0010],[xc,yc+.0090,0]].map(q=>V3(...q)),false,'centripetal'),70,.0009,8,false),co);
 ganchoM(B,0,-.0022,zc-.0010);B.noda=C.noda=true;B.done();C.done();O.C=C;noCu(G); // noda: no da sombra en el montaje; si contara entre lo que se mueve, la de las piezas pequeñas saldría basta, y la del gancho se quedaría en la pared al cambiarla de sitio
 const X=W/2+.0070,Yb=ym-H/2-.0070;O.caja=[-X,X,Yb,yc+.0080,.0220];O.S=sombraMu(G,[-X-.05,X+.07,Yb-.07,.030],[{z:zc,d:(x,y)=>Math.abs(x)<W/2&&y<yc&&y>Yb?zc:0},{s:1,z:zc+.0060,n:4,d:(x,y)=>Math.abs(x)<X&&(Math.abs(y-ym-H/2)<.0070||Math.abs(y-ym+H/2)<.0070)?zc+.0060:0}],{c:.0050});
 O.toca=()=>{O.v+=O.v>0||!O.a?.42:-.42};
 // péndulo amortiguado que cuelga del gancho
 O.paso=dt=>{if(!O.a&&!O.v)return false;const s=Math.min(.02,dt/3);for(let j=0;j<3;j++){O.v+=(-40*O.a-1.9*O.v)*s;O.a+=O.v*s}if(Math.abs(O.a)<.0006&&Math.abs(O.v)<.005)O.a=O.v=0;p.rotation.z=O.a;O.S.q.rotation.z=O.a;return true};
 O.cen=()=>V3(0,ym+.012,zc).applyMatrix4(G.matrixWorld);return O}

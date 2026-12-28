/* ================= la pizarra de la pared, con el ciclo de Stirling ================= */
// Lo pidió el profesor el 28 dic 2026: «puedes poner atrás en el fondo de la baldosa una pequeña pizarra más o menos centrada, donde veas tú que hay hueco, con el ciclo de Stirling». Con met_muro.js y met_pizarra.js (la pizarra, la tiza y el sitio en el que se cuelga, de Meteorología). A la izquierda, el ciclo ideal en el diagrama p-V: dos isotermas y dos isócoras; a la derecha, qué hace el aire en cada tramo. Con la notación de la guía: T₁, la del extremo caliente; T₂, la del frío
// desde detrás de la pared no se ve lo que cuelga de ella (cuelga, de met_piezas.js)
function cuelga(G,z=MURZ){const f=SC.onBeforeRender;SC.onBeforeRender=function(r,s,c,t){G.visible=!c.isPerspectiveCamera||c.position.z>z;f.call(this,r,s,c,t)}}
// las letras que faltan (como las de fis_muro.js)
Object.assign(TZL,{K:[[[.06,0],[.06,1]],[[.58,1],[.08,.42]],[[.24,.58],[.62,0]],.66],M:[[[.06,0],[.08,1],[.40,.36],[.72,1],[.76,0]],.84],P:[[[.06,0],[.06,1]],['c',[.06,1],[.48,1.0],[.58,.74],[.46,.48],[.08,.46]],.64],W:[[[.02,1],[.22,0],[.44,.72],[.66,0],[.86,1]],.90],X:[[[.04,1],[.60,0]],[[.60,1],[.02,0]],.66],Y:[[[.02,1],[.32,.50]],[[.62,1],[.32,.50],[.31,0]],.66],'Í':[...TZL.I.slice(0,-1),[[.04,1.14],[.18,1.32]],TZL.I.slice(-1)[0]],
 1:[[[.06,.78],[.26,1],[.26,0]],.42],3:[['c',[.06,.86],[.26,1.01],[.50,.90],[.50,.66],[.24,.53],[.52,.42],[.54,.14],[.28,-.02],[.03,.12]],.62],4:[[[.44,0],[.44,1],[.02,.30],[.60,.30]],.66],p:[[[.07,.66],[.07,-.34]],['c',[.07,.50],[.26,.70],[.50,.56],[.52,.24],[.32,.02],[.08,.16]],.60]});
function dibStir(x,k,en=false){const {w:W,h:H}=PIZ,C=CTZ;pizFon(x,W,H,k,41);const O=tizaPz(x,W,H,k,57),{az}=O,
 // t: el texto; lo que va tras «_», de subíndice
 linea=(t,X,Y,h,g,col)=>{let u=X;t.split('_').forEach((q,i)=>{const s=i?q[0]:'',r=i?q.slice(1):q;if(s){O.texto(s,u-h*.04,Y+h*.26,h*.62,g*.85,col);u+=O.ancho(s,h*.62)+h*.10}if(r){O.texto(r,u,Y,h,g,col);u+=O.ancho(r,h)+h*.13}});return u},
 x0=46,yb=189,A=7300,B=4050,v1=56,v2=160,X=v=>x0+v,ca=v=>yb-A/v,fr=v=>yb-B/v, // origen del diagrama; las dos isotermas, p = cte/V; los dos volúmenes
 tramo=(f,a,b,n=36)=>Array.from({length:n+1},(_,i)=>{const v=a+(b-a)*i/n;return [X(v),f(v)]});
 // título
 {const t=en?'STIRLING CYCLE':'CICLO DE STIRLING',h=15.5,w=O.ancho(t,h);O.texto(t,W/2,28,h,2.8,C.b,{cen:true});O.curva([[W/2-w/2-3,36.4],[W/2-w*.2,35.2],[W/2+w*.18,36.6],[W/2+w/2+4,35.0]],2.0,C.a,.9)}
 // el trabajo: el área de dentro
 O.lado(y=>{const a=tramo(ca,v1,v2),b=tramo(fr,v2,v1);a.concat(b).forEach((p,i)=>i?y.lineTo(...p):y.moveTo(...p));y.closePath()},X(v1),ca(v1),X(v2),fr(v2),C.a,.30,{g:8,an:-.7});
 // ejes
 O.flecha(x0,yb+4,x0,45,2.4,C.b);O.flecha(x0-4,yb,X(198),yb,2.4,C.b);O.texto('p',22,60,17,2.6,C.b);O.texto('V',X(204),yb+5,15,2.6,C.b);
 // los dos volúmenes, a rayas hasta el eje, y las isotermas, que siguen
 for(const [v,n] of[[v1,'V_1'],[v2,'V_2']]){for(let y=fr(v)+6;y<yb-3;y+=8)O.recta(X(v),y,X(v),Math.min(y+4.4,yb-2),1.4,C.b,.7,{pul:.05});linea(n,X(v)-7,yb+16,10,1.9,C.b)}
 for(const [f,c,a,b] of[[ca,C.r,51.5,192],[fr,C.z,31,192]]){O.trazo(tramo(f,a,v1-3,8),1.5,c,.45,{pul:.1});O.trazo(tramo(f,v2+3,b,14),1.5,c,.45,{pul:.1})}
 // los cuatro tramos, con su sentido
 O.trazo(tramo(ca,v1,v2),3.4,C.r);O.trazo(tramo(fr,v2,v1),3.4,C.z);O.recta(X(v2),ca(v2),X(v2),fr(v2),3.0,C.b);O.recta(X(v1),fr(v1),X(v1),ca(v1),3.0,C.b);
 {const v=118;O.punta(X(v),ca(v),Math.atan2(A/v/v,1),11,3.0,C.r);const u=88;O.punta(X(u),fr(u),Math.atan2(-B/u/u,-1),11,3.0,C.z);O.punta(X(v2),(ca(v2)+fr(v2))/2+5,Math.PI/2,8.5,2.8,C.b);O.punta(X(v1),(ca(v1)+fr(v1))/2-5,-Math.PI/2,10,2.8,C.b)}
 for(const [v,f,n,a,b] of[[v1,ca,'1',-15,1],[v2,ca,'2',7,-2],[v2,fr,'3',7,12],[v1,fr,'4',-16,11]]){O.aro(X(v),f(v),1.9,3.2,C.b,1,{e:0});O.texto(n,X(v)+a,f(v)+b,12,2.4,C.b)}
 linea('T_1',X(118),ca(118)-13,14,2.6,C.r);linea('T_2',X(58),fr(58)+36,14,2.6,C.z);
 {const u=X(74),v=(ca(74)+fr(74))/2;O.quita(y=>y.ellipse(u,v,12.5,10.5,0,0,7));O.texto('W',u,v+7.2,15,2.9,C.a,{cen:true})}
 // qué hace el aire en cada tramo
 (en?[['EXPANDS AT T_1','TAKING IN HEAT'],['COOLS DOWN','AT CONSTANT V'],['COMPRESSED AT T_2','GIVING OUT HEAT'],['HEATS UP','AT CONSTANT V']]:[['SE EXPANDE A T_1','Y TOMA CALOR'],['SE ENFRÍA','SIN CAMBIAR V'],['SE COMPRIME A T_2','Y CEDE CALOR'],['SE CALIENTA','SIN CAMBIAR V']]).forEach((L,i)=>{const y=64+38.5*i,c=[C.r,C.b,C.z,C.b][i],X0=270;O.texto(String(i+1),X0,y,12,2.4,C.b);O.flecha(X0+11,y-5.6,X0+24,y-5.8,1.9,C.b);O.texto(String((i+1)%4+1),X0+28,y,12,2.4,C.b);L.forEach((t,j)=>linea(t,X0+47,y+15.5*j-.6,9.6,2.0,c))});
 O.fin()}
const PIZA=pizarraM(muroG(),dibStir);

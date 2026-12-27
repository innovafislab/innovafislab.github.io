/* ================= la hoja de Caída libre: la torre de Pisa (fis_hoj.js) ================= */
// Se cuenta que Galileo dejó caer desde la torre de Pisa dos bolas de distinto peso. El profesor no quiere en la mesa nada que se pueda tomar por parte del montaje: una libreta con un dibujo, y ningún objeto suelto
function dibPisa(x,W,H,en){const P=PLU(x,83),N='#23262e',R='#c4362b',A='#2b62b4',PA='#fbfaf5';P.cuadros(W,H);const an=7*Math.PI/180,C=Math.cos(an),S=Math.sin(an),Ox=62,Oy=H-19,q=(u,v)=>[Ox+u*C+v*S,Oy+u*S-v*C],tr=L=>L.map(p=>q(...p)),camino=L=>c=>{L.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath()},caja=L=>[Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))],
 // cornisa: una línea a la altura v, de lado a lado, curvada como se ve un anillo desde abajo
 com=v=>.6+2.6*v/160,cor=(r,v,g,k=0)=>P.curva(tr([-1,-.72,-.38,0,.38,.72,1].map(t=>[t*(r+k),v+com(v)*Math.sqrt(1-t*t*.999)])),g,N);
 // [altura de abajo, altura de arriba, radio, arcos]
 const PI=[[0,31,21.5,7],[31,46.5,21,9],[46.5,62,21,9],[62,77.5,21,9],[77.5,93,21,9],[93,108.5,21,9],[108.5,124,21,9],[126,146,14.5,6]],sil=tr([[-22.6,-6],[-21.5,124],[-15,126],[-15,147],[15,147],[15,126],[21.5,124],[22.6,-6]]);
 // la piedra, y su lado en sombra
 x.save();x.beginPath();x.rect(0,0,W,Oy);x.clip();x.fillStyle=PA;x.beginPath();camino(sil)(x);x.fill();P.lapiz(camino(sil),caja(sil),'#d9b57c',{ang:-1.0,d:.95,a:.40,g:.72});const so=tr([[-22.6,-6],[-21.5,124],[-15,126],[-15,147],[-7,148],[-7,127],[-9,125],[-9.5,-6]]);P.lapiz(camino(so),caja(so),'#94703f',{ang:-1.0,d:1.0,a:.44,g:.72});
 for(const [a,b,r,n] of PI){const e=b-a,h0=a+(a?1.6:-5),h1=b-(a?3.2:5.2);
  for(let i=0;i<n;i++){const t0=-Math.PI/2+Math.PI*i/n,t1=-Math.PI/2+Math.PI*(i+1)/n,u0=r*Math.sin(t0),u1=r*Math.sin(t1),w=u1-u0,m=(u0+u1)/2,s=com(a)*Math.cos((t0+t1)/2);
   // el hueco, oscuro, con su arco
   if(w>1.7){const z=Math.min(.7,w*.16),X0=u0+z,X1=u1-z,rr=(X1-X0)/2,L=[[X0,h0+s],[X0,h1+s-rr]];for(let k=0;k<=8;k++){const c=Math.PI-Math.PI*k/8;L.push([m+rr*Math.cos(c),h1+s-rr+rr*1.05*Math.sin(c)])}L.push([X1,h0+s]);const Q=tr(L);P.lapiz(camino(Q),caja(Q),a?'#5b4a33':'#8a6a3f',{ang:-1.1,d:.6,a:a?.55:.38,g:.6,n:1});P.raya(Q,.62,N,{t:.10,f:0})}}
  cor(r,b-.7,a?1.05:1.25,.9);if(a)cor(r,a+.9,.6)}
 P.raya(tr([[-22.6,-6],[-21.8,124.4]]),1.55,N);P.raya(tr([[22.6,-6],[21.8,124.4]]),1.55,N);P.raya(tr([[-14.8,126],[-14.8,147]]),1.35,N);P.raya(tr([[14.8,126],[14.8,147]]),1.35,N);cor(21.4,125,1.4,.8);cor(14.8,147,1.4,.6);x.restore();
 // el césped de la plaza
 P.lapiz(c=>c.rect(14,Oy+.6,268,5.4),[14,Oy,282,Oy+6],'#5f9a4c',{ang:.2,d:.8,a:.50,g:.8});P.raya([[12,Oy+.3],[284,Oy-.2]],1.6,N);
 // Galileo, en la última galería, recién abiertas las manos
 {const [X,Y]=q(18.2,124.6+com(124)*.6),b=(L,g=1.35)=>P.raya(L.map(p=>[X+p[0],Y-p[1]]),g,N);b([[-2.4,0],[.2,9.4]]);b([[2.8,0],[.2,9.4]]);b([[.2,9],[2.2,20]],1.5);b([[1.9,17.4],[9.4,17.6],[15.4,15.6]]);b([[1.9,16.4],[8.6,13.8],[14.6,11.4]]);x.fillStyle=PA;x.beginPath();x.arc(X+3.4,Y-25.4,5,0,7);x.fill();P.aro(X+3.4,Y-25.4,5,1.3,N);P.curva([[X+.6,Y-21.6],[X+3.2,Y-17.6],[X+6.6,Y-21.2]],1.7,N);P.curva([[X-1.6,Y-26.6],[X+.2,Y-30.6],[X+4.4,Y-31.4],[X+8.0,Y-28.6]],2.2,N);P.raya([[X+5.6,Y-26.0],[X+5.7,Y-25.4]],1.0,N)}
 // las dos bolas, a la misma altura, y por dónde vienen: las rayas, iguales, para que nada diga cuál gana
 const y0=118,B=[[117.5,10.2,A],[143,5.0,R]];for(const [X,r,c] of B){const g=[X-r,y0-r,X+r,y0+r];x.fillStyle=PA;x.beginPath();x.arc(X,y0,r,0,7);x.fill();P.lapiz(p=>p.arc(X,y0,r-.2,0,7),g,c,{ang:-.8,a:.62,d:.6});x.save();x.beginPath();x.arc(X,y0,r-.2,0,7);x.clip();P.lapiz(p=>{p.arc(X,y0,r*1.2,0,7);p.moveTo(X-r*.34+r*1.02,y0-r*.36);p.arc(X-r*.34,y0-r*.36,r*1.02,0,7,true)},g,c,{ang:-.9,a:.6,d:.55,n:1});x.restore();P.aro(X,y0,r,1.45,N);
  for(const d of r>8?[-6,0,6]:[-2.8,2.8])P.raya([[X+d,y0-15],[X+d*.98,y0-37]],1.05,c)}
 // la pregunta, y dónde
 const T=en?['Which one','lands first?']:['¿Cuál llega','antes?'];P.letra(T[0],166,52,28,N,{w:118,g:1.1});P.letra(T[1],166+(en?6:14),86,28,N,{w:112,g:1.1});
 {const X=196,w=P.letra(en?'Pisa, 1590?':'Pisa, ¿1590?',X,Oy-20,19,A,{w:88,g:.85});P.raya([[X-1,Oy-14.6],[X+w+2,Oy-16]],1.1,A)}}

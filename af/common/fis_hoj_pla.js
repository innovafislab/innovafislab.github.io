/* ================= la hoja de Plano inclinado: Sísifo (fis_hoj.js) ================= */
// Sísifo, condenado a subir una roca por una cuesta que no se acaba nunca. La fuerza es la de esta práctica, y el tiempo, infinito. El profesor no quiere en la mesa nada que se pueda tomar por parte del montaje: una libreta con un dibujo, y ningún objeto suelto
function dibSisifo(x,W,H,en){const P=PLU(x,47),N='#23262e',R='#c4362b',A='#2b62b4',PA='#fbfaf5';P.cuadros(W,H);const al=23*Math.PI/180,C=Math.cos(al),S=Math.sin(al),Ox=172,Oy=125.5,ro=33,q=(u,v)=>[Ox+u*C-v*S,Oy-u*S-v*C],relleno=(L,c)=>{x.fillStyle=c;x.beginPath();L.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.fill()},traza=L=>c=>{L.forEach((p,i)=>c[i?'lineTo':'moveTo'](...p));c.closePath()},caja=L=>[Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))];
 // la montaña: la cuesta, con su ángulo, y la otra ladera, en sombra
 const F=H-17,pie=q(-171,0),ci=[q(76,0),q(88,-1.5),[262,92],[273,104],[290,126]],mo=[pie,...ci,[290,F],[pie[0],F]],ld=[...ci,[290,F],[262,F],[266,170],[255,150],[258,128],[246,106]];
 P.lapiz(traza(mo),caja(mo),'#c98f5a',{ang:-.62,d:1.35,a:.34,g:.75,n:1});P.lapiz(traza(ld),caja(ld),'#a5663a',{ang:1.05,d:1.5,a:.42,g:.75,n:1});
 P.raya([pie,ci[0]],1.9,N);P.curva([q(74,0),...ci.slice(1)],1.7,N);P.raya([[pie[0]-2,F],[291,F-.4]],1.5,N);
 P.curva(Array.from({length:9},(_,i)=>{const a=-al*i/8;return [pie[0]+47*Math.cos(a),pie[1]+47*Math.sin(a)]}),1.2,R);alfa(pie[0]+55,H-22,9.6,R);
 // la roca
 const [rx,ry]=q(0,ro),roc=Array.from({length:41},(_,i)=>{const a=i/40*Math.PI*2,k=1+.022*Math.sin(3*a+.7)+.016*Math.sin(5*a+2.1)+.010*Math.sin(9*a);return [rx+ro*k*Math.cos(a),ry+ro*k*Math.sin(a)]}),rc=[rx-ro,ry-ro,rx+ro,ry+ro];
 relleno(roc,PA);P.lapiz(traza(roc),rc,'#8b8378',{ang:-.7,d:.8,a:.44,g:.8});x.save();x.beginPath();traza(roc)(x);x.clip();P.lapiz(c=>{c.arc(rx,ry,ro*1.2,0,7);c.moveTo(rx-ro*.34+ro*1.04,ry-ro*.38);c.arc(rx-ro*.34,ry-ro*.38,ro*1.04,0,7,true)},rc,'#5c554d',{ang:-.95,d:.9,a:.50,g:.85});x.restore();
 P.raya([...roc,roc[1]],1.9,N,{f:0});for(const g of[[[-14,-13],[-7,-9],[-4,-1],[3,2]],[[9,-20],[12,-12],[19,-9]],[[-17,9],[-10,12],[-7,19]],[[7,13],[14,11],[20,14]]])P.curva(g.map(p=>[rx+p[0],ry+p[1]]),1.0,N);
 // Sísifo. Cada miembro se ensancha y se estrecha: [u, v, grueso], a lo largo de la cuesta y hacia fuera de ella. cuerpo(…): los de un lado, juntos, con un solo contorno
 const fuso=L=>{const Q=[];for(let i=0;i<L.length-1;i++){const [a,b,d,e]=[L[Math.max(0,i-1)],L[i],L[i+1],L[Math.min(L.length-1,i+2)]];for(let k=0;k<(i===L.length-2?11:10);k++){const t=k/10,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);Q.push([f(0),f(1),f(2)])}}return Q},
 mancha=(Q,g,c)=>{const I=[],D=[];Q.forEach((p,i)=>{const s=Q[Math.max(0,i-1)],t=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(t[0]-s[0],t[1]-s[1])||1,X=-(t[1]-s[1])/l,Y=(t[0]-s[0])/l,w=p[2]+g;I.push(q(p[0]+X*w,p[1]+Y*w));D.push(q(p[0]-X*w,p[1]-Y*w))});relleno([...I,...D.reverse()],c);for(const p of[Q[0],Q[Q.length-1]]){x.beginPath();x.arc(...q(p[0],p[1]),p[2]+g,0,7);x.fill()}},
 cuerpo=L=>{const Q=L.map(fuso);for(const k of Q)mancha(k,.62,N);for(const k of Q)mancha(k,-.62,PA)};
 // el brazo y la pierna de detrás; el tronco; la pierna y el brazo de delante, con la mano abierta en la roca
 cuerpo([[[-57,43,2.9],[-46,46.4,2.6],[-35.5,48.6,2.1],[-31.2,50.6,1.9]]]);
 cuerpo([[[-79,28,4.6],[-87,22.5,4.3],[-94,17,3.2],[-101,12.2,3.3],[-107.5,6.4,2.1],[-109.6,3.6,2.0]],[[-109.8,3.8,1.9],[-105,2.3,1.8],[-100.6,1.7,1.4]]]);
 cuerpo([[[-80.5,27.5,5.4],[-74,32,5.2],[-66,38,6.2],[-59.5,42.5,5.8],[-55,45.5,3.6],[-51.5,47.8,2.9]]]);
 cuerpo([[[-79,27,5.2],[-71,23.4,4.8],[-63.5,18.6,3.6],[-64.6,12.4,3.4],[-68.4,6.4,2.2],[-69.4,3.8,2.0]],[[-70.4,2.9,2.0],[-65,2.3,1.8],[-60.4,1.8,1.4]]]);
 // la túnica corta, prendida en un hombro
 const tu=[[-62.4,48.4],[-57.6,45.6],[-57.0,40.4],[-61.5,35.4],[-66.8,30.2],[-67.2,24.6],[-65.6,19.8],[-70.6,18.6],[-73.6,20.2],[-77.8,17.4],[-82.4,17.8],[-86.0,16.2],[-90.4,19.4],[-88.6,26.4],[-85.8,32.6],[-78.0,37.6],[-70.4,43.8]].map(p=>q(...p));relleno(tu,PA);P.lapiz(traza(tu),caja(tu),R,{ang:.5,d:.52,a:.60,g:.62});P.raya([...tu,tu[0],tu[1]],1.25,N,{f:0});
 for(const g of[[[-84.0,31.0],[-79.0,29.2],[-73.6,31.4],[-67.4,31.0]],[[-80.6,28.0],[-81.0,23],[-82.6,18.6]],[[-74.8,29.6],[-73.4,25],[-73.9,21.0]],[[-63.4,46.6],[-66.4,40.6],[-71.4,35.0]]])P.curva(g.map(p=>q(...p)),.85,N);
 cuerpo([[[-60.2,41.4,3.5],[-51,39.0,3.0],[-46.5,38.2,2.6],[-39.5,37.2,2.5],[-35.4,36.8,1.9]],[[-35.6,33.6,1.3],[-34.8,37.2,1.7],[-34.3,41.2,1.2]]]);
 // la cabeza: el pelo y la barba, a garabatos; una cinta, y cara de esfuerzo
 {const c=q(-47.8,53.4),r=6.9;x.fillStyle=PA;x.beginPath();x.arc(...c,r,0,7);x.fill();P.aro(...c,r,1.35,N);const h=(L,g=1.25)=>P.curva(L.map(p=>q(...p)),g,N,{t:.12});
  h([[-54.6,52.0],[-56.6,54.6],[-54.2,56.0],[-55.4,58.8],[-52.0,58.9],[-52.0,61.8],[-48.8,60.6],[-46.8,62.6],[-44.9,60.0],[-42.4,60.6]],1.9);h([[-54.4,55.4],[-51.6,57.8],[-47.8,59.4],[-44.0,58.6]],2.2);
  h([[-50.8,47.0],[-48.4,45.2],[-46.6,46.6],[-45.0,43.4],[-43.8,46.4],[-41.6,44.4],[-41.8,47.8],[-41.0,49.4]],1.9);h([[-49.6,48.4],[-46.0,46.6],[-42.6,48.2]],2.0);
  P.curva([[-54.2,53.6],[-49.6,56.4],[-43.0,56.8]].map(p=>q(...p)),1.35,A);h([[-46.4,54.6],[-44.4,53.6],[-46.2,52.6]],.95);h([[-45.6,50.0],[-43.6,50.4],[-42.0,49.8]],.95)}
 // el sudor
 for(const [u,v,a] of[[-62,59,1.0],[-57,66,.5],[-48,68.5,0]]){const [X,Y]=q(u,v);x.save();x.translate(X,Y);x.rotate(-a);P.curva([[0,-4.2],[2.0,-.4],[0,1.9],[-2.0,-.4],[0,-4.2]],.95,A,{t:.04});x.restore()}
 // lo que hace, y hasta cuándo
 const w=P.letra(en?'F = m g sin':'F = m g sen',17,42,25,N,{w:118,g:1.05});alfa(17+w+5,42,12.5,N);P.letra('t =',17,73,25,N,{g:1.05});inf(60,65.6,N);
 {const X=en?200:209,w=P.letra(en?'Sisyphus':'Sísifo',X,F-9,20,A,{g:.9});P.raya([[X-1,F-4.4],[X+w+2,F-5.6]],1.1,A)}
 // alfa y el infinito, a mano: la letra no los trae
 function alfa(X,Y,h,c){P.curva([[X+h*.98,Y-h*.66],[X+h*.72,Y-h*.30],[X+h*.38,Y+h*.01],[X+h*.08,Y-h*.14],[X+h*.05,Y-h*.46],[X+h*.34,Y-h*.66],[X+h*.62,Y-h*.40],[X+h*.80,Y-h*.06],[X+h*1.02,Y-h*.02]],h>10?1.45:1.15,c,{t:.06})}
 function inf(X,Y,c){P.curva(Array.from({length:33},(_,i)=>{const t=.35+i/32*Math.PI*2.02,d=1+Math.sin(t)**2;return [X+16+16.5*Math.cos(t)/d,Y+20*Math.sin(t)*Math.cos(t)/d]}),1.5,c,{t:.1})}}

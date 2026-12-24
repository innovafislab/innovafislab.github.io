/* ================= piezas de soporte del laboratorio: tornillos de pala, pomos y nueces ================= */
// Usa phy.js (G_JAW) y emo_apa.js
const toGri=mat('#5c6565',.48,.03,{grain:.000040,gs:.018,cloud:.22,scr:.28,wear:.35,wcol:'#98a09e',id:'tog'}),toAla=mat('#aeb1ae',.46,.05,{grain:.000030,gs:.018,cloud:.22,scr:.25,id:'toa'}),toGal=mat('#a3a7a7',.40,.72,{grain:.000030,gs:.012,cloud:.34,scr:.40,id:'tov'}),toFun=mat('#3b3e41',.60,.05,{grain:.000090,gs:.010,cloud:.20,scr:.25,wear:.25,wcol:'#6c7073',id:'tof'});
// polígono con las esquinas redondeadas: [[x, y, r (mm)]…]
const poliR=P=>{const s=new THREE.Shape(),n=P.length;P.forEach((p,i)=>{const a=P[(i+n-1)%n],d=P[(i+1)%n],t=u=>{const l=Math.hypot(u[0]-p[0],u[1]-p[1]),k=Math.min(p[2]||.01,l*.48)/l;return [mm(p[0]+(u[0]-p[0])*k),mm(p[1]+(u[1]-p[1])*k)]},A=t(a),C=t(d);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(mm(p[0]),mm(p[1]),...C)});s.closePath();return s};
const extR=(s,t,b,n=2,k=5)=>crease(new THREE.ExtrudeGeometry(s,{depth:t-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:n,curveSegments:k}).translate(0,0,b),36);
// tornillo de cabeza de pala, gris claro: el eje y sale hacia fuera; L: hasta dónde llega el vástago
const palaE=(B,m,L)=>B.add(cyl(.0042,0,L,.0004,20,{cell:.0010}),M.nik,m).add(lathe([[0,L-.0010],[.0062,L-.0010],[.0068,L+.0040],[.0056,L+.0060],[0,L+.0060]],.0008,26),toAla,m).add(rbox(.0064,.0250,.0170,.0026,.007,3),toAla,mul(m,MX(0,L+.0160,0)));
// pomo negro estriado, y tornillo con ese pomo: el eje y sale hacia fuera; L: hasta dónde llega el vástago
const G_POM=lathe([[0,0],[.0062,0],[.0080,.0016],[.0118,.0026],[.0126,.0040],[.0126,.0110],[.0114,.0128],[0,.0132]],.0008,72,{mod:KN(18,.045),r0:.0124}),pomE=(B,m,L)=>B.add(cyl(.0040,-.0010,L+.0010,.0003,18,{cell:.0012}),M.nik,m).add(G_POM,ME.neg,mul(m,MX(0,L,0)));
// mordaza: el eje z de m es el de la varilla que sujeta; el tornillo entra desde +x
const mordE=(B,m,L=.0300)=>{B.add(G_JAW,toGri,m);palaE(B,mul(m,MX(.0066,-.0002,0,0,0,-Math.PI/2)),L);return B};
// nuez en cruz para la varilla vertical del soporte: la otra, horizontal según z, pasa a dx de ella
function nuezE(B,x,y,z,dx){const s=Math.sign(dx);B.push(MX(x,y,z));mordE(B,mul(MX(0,.0004,0,-Math.PI/2,0),MX(0,0,0,0,0,s>0?Math.PI/2:-Math.PI/2)));mordE(B,MX(dx,0,0,0,0,s>0?Math.PI*.5:Math.PI*.5));B.add(rbox(Math.max(.006,Math.abs(dx)-.014),.0250,.0260,.002,.01),toGri,MX(dx/2,-.001,0));B.pop();return B}

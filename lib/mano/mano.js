/* mano.js: escribe y dibuja a lápiz. Letras, números, símbolos y fórmulas a trazos (altura de la x = 100, renglón en 0).
   Cada letra sale algo distinta cada vez, como a mano, pero siempre igual en la misma página. INNOVA-FIS-LAB, CC BY-NC-SA 4.0 */
(function(G){
"use strict";
/* ---- letras: ancho y trazos. Un punto con ! es una esquina; | levanta el lápiz */
var L={
a:[84,"66,82 50,97 28,95 10,72 5,38 15,8 33,0 52,16 65,54 71,95! 67,52 68,15 77,1 90,8"],
b:[78,"15,172 10,96 8,4! 12,42 27,80 47,96 65,80 69,42 54,8 30,-2 9,12"],
c:[70,"66,80 51,97 29,94 10,68 6,34 20,5 43,-2 68,15"],
d:[86,"64,80 47,96 25,92 8,66 5,32 16,5 34,0 52,18 65,58 74,120 77,172! 71,94 69,16 78,1 91,8"],
e:[74,"10,48 36,52 60,64 64,82 50,97 29,94 11,70 6,36 19,6 42,-2 69,15"],
f:[56,"70,150 58,170 41,161 32,122 28,60 25,-2 | 3,92 30,96 60,99"],
g:[82,"66,82 49,97 27,94 9,70 6,38 18,9 36,5 53,22 65,58 71,95! 68,30 61,-26 42,-58 18,-58 2,-40"],
h:[84,"15,172 11,92 7,0! 12,46 29,82 49,96 64,82 66,42 67,13 76,0 89,7"],
i:[38,"13,94 9,48 10,13 20,0 34,8 | 19,139 21,132"],
j:[38,"24,94 22,28 14,-36 -4,-59 -24,-48 | 30,138 32,130"],
k:[74,"15,172 11,90 7,0 | 62,95 40,64 12,46! 36,38 52,9 72,1"],
l:[38,"16,172 11,100 10,20 20,0 34,8"],
m:[126,"8,94 9,50 6,0! 11,46 26,82 42,95 54,82 55,44 53,0! 57,46 73,82 89,95 102,82 103,40 104,12 113,0 126,7"],
n:[84,"8,94 9,50 6,0! 11,46 29,82 49,95 64,82 66,42 67,13 76,0 89,7"],
o:[78,"48,96 26,92 8,65 7,29 25,0 49,1 69,30 69,68 52,95 34,95"],
p:[78,"9,94 9,30 3,-62 | 10,46 26,82 46,96 65,81 69,44 54,9 31,0 10,13"],
q:[82,"66,82 49,97 27,94 9,70 6,36 18,6 36,2 53,20 65,56 71,95! 69,20 66,-62"],
r:[60,"8,94 9,50 6,0! 11,42 25,76 42,94 62,90"],
s:[64,"59,82 44,97 24,94 13,78 23,60 46,44 56,24 44,3 23,-2 3,12"],
t:[56,"30,142 26,72 27,18 39,0 55,9 | 3,91 29,95 58,99"],
u:[86,"10,94 7,44 16,7 34,0 52,18 66,56 71,94! 68,44 69,13 78,0 91,8"],
v:[70,"6,94 19,46 32,2! 51,50 67,96"],
w:[104,"6,94 13,40 25,2! 40,40 52,82! 61,36 73,2! 88,50 101,96"],
x:[76,"5,80 17,96 30,86 38,50 48,12 61,0 77,14 | 74,92 58,86 39,51 20,12 3,3"],
y:[78,"7,95 9,56 21,34 40,40 60,74 69,97! 62,42 48,-18 28,-54 8,-56 0,-38"],
z:[70,"8,92 36,95 64,93! 36,48 6,3! 36,4 68,6"],
A:[106,"0,0 26,78 53,161! 75,84 98,0 | 15,55 48,59 86,57"],
B:[100,"18,158 13,80 9,0 | 3,150 36,163 71,153 77,119 55,93 17,85! 59,85 89,60 83,20 51,-3 4,2"],
C:[104,"93,132 75,156 47,157 19,124 7,74 17,24 46,-2 77,6 97,30"],
D:[112,"20,157 14,80 10,2 | 2,150 42,159 80,139 100,92 91,40 57,6 4,1"],
E:[90,"82,156 48,159 18,155! 14,80 10,2! 46,0 84,7 | 14,82 42,85 68,85"],
F:[84,"84,157 48,159 19,155! 15,80 11,-1 | 15,81 42,84 66,84"],
G:[114,"95,134 75,157 47,157 19,124 7,72 19,20 49,-2 80,10 95,40 96,68! 77,70 59,68"],
H:[112,"16,158 12,80 9,0 | 98,159 95,80 93,0 | 12,82 52,85 95,85"],
I:[48,"4,157 24,159 46,158 | 26,159 23,80 20,1 | 0,0 20,1 42,2"],
J:[74,"24,158 48,159 74,158 | 54,159 52,70 44,16 22,-3 2,18"],
K:[98,"16,158 12,80 9,0 | 88,157 50,104 14,70! 50,50 92,0"],
L:[84,"18,158 13,80 10,4! 46,0 82,7"],
M:[130,"8,0 15,80 24,157! 44,90 63,38! 86,94 106,158! 114,80 120,0"],
N:[114,"9,0 13,80 18,156! 54,76 94,3! 98,84 101,159"],
O:[116,"64,160 32,149 10,105 9,50 33,4 67,0 98,34 105,92 86,142 50,161"],
P:[92,"18,158 13,80 9,-2 | 4,148 40,163 78,149 86,112 63,80 15,71"],
Q:[118,"64,160 32,149 10,105 9,50 33,4 67,0 98,34 105,92 86,142 50,161 | 66,36 88,12 112,-12"],
R:[102,"18,158 13,80 9,0 | 4,148 40,163 76,151 84,117 60,87 15,79! 52,50 95,0"],
S:[90,"82,136 64,158 36,157 17,131 27,99 57,79 79,48 69,12 39,-3 6,19"],
T:[98,"2,154 50,159 100,159 | 53,159 49,80 46,0"],
U:[112,"12,158 9,70 24,8 54,-3 86,20 98,90 101,158"],
V:[102,"6,159 28,80 48,2! 74,84 99,161"],
W:[146,"6,159 22,80 38,2! 56,60 72,120! 88,60 104,2! 126,84 142,161"],
X:[100,"8,158 50,82 94,0 | 92,159 48,78 4,0"],
Y:[98,"6,159 28,112 50,82 | 96,160 64,106 48,60 44,0"],
Z:[96,"8,154 48,158 90,156! 48,80 6,4! 48,3 94,6"],
"0":[84,"48,151 21,133 8,80 18,18 44,-2 70,26 77,84 64,137 40,152"],
"1":[56,"8,112 27,130 41,152! 37,76 34,0"],
"2":[82,"10,116 24,143 50,151 69,128 60,86 32,40 5,3! 40,2 78,7"],
"3":[80,"11,136 34,152 62,142 64,106 32,83! 63,77 75,41 55,5 27,-2 4,19"],
"4":[86,"52,151 29,98 4,50! 42,46 82,51 | 63,96 59,42 56,-4"],
"5":[82,"74,150 46,149 24,147! 19,116 15,85! 37,97 62,86 73,50 57,11 29,-3 4,13"],
"6":[80,"63,149 35,119 13,68 10,27 32,-2 60,9 71,44 51,75 27,68 10,38"],
"7":[80,"6,143 40,147 77,147! 50,78 28,-2 | 21,73 44,78 66,78"],
"8":[82,"65,128 46,151 22,140 19,112 45,83 69,48 61,10 35,-2 11,18 15,51 43,81 66,109 65,128"],
"9":[80,"67,116 48,149 22,140 10,106 27,78 53,86 67,116! 64,58 52,-2"],
"=":[86,"6,66 42,70 80,68 | 7,34 42,37 82,36"],
"+":[86,"6,50 42,53 80,51 | 45,90 43,50 42,13"],
"−":[86,"8,50 42,54 80,51"],
"±":[86,"7,62 42,65 80,63 | 46,102 44,62 43,28 | 7,5 42,9 80,7"],
"·":[34,"16,54 19,50"],
"×":[76,"10,86 38,50 66,16 | 64,88 38,50 8,14"],
"/":[56,"0,-24 28,70 56,172"],
",":[34,"16,12 16,-6 4,-28"],
".":[32,"14,5 17,2"],
":":[36,"17,74 20,71 | 14,6 17,3"],
";":[36,"19,74 22,71 | 17,12 17,-6 5,-28"],
"!":[38,"24,160 18,90 15,42 | 13,6 16,3"],
"¡":[38,"24,96 26,93 | 22,56 17,0 10,-62"],
"?":[76,"8,128 26,154 56,150 66,118 42,82 34,42 | 31,6 34,3"],
"¿":[76,"44,96 47,93 | 42,56 36,18 8,-18 14,-52 44,-60 66,-38"],
"-":[52,"8,50 26,53 46,51"],
"(":[46,"42,178 18,126 9,68 17,6 40,-38"],
")":[46,"6,178 30,130 38,70 29,8 4,-38"],
"[":[46,"40,176 14,176! 12,70 10,-36! 38,-36"],
"]":[46,"4,176 30,176! 30,70 28,-36! 2,-36"],
"'":[26,"14,172 10,136"],
"%":[104,"27,152 10,140 10,112 26,101 43,114 42,141 27,152 | 92,154 52,76 14,-2 | 80,50 64,39 63,11 79,0 96,12 95,39 80,50"],
"*":[62,"32,158 30,98 | 6,144 56,112 | 56,146 6,110"],
"→":[112,"4,50 54,54 106,51 | 82,74 95,61 107,51 93,38 80,28"],
"°":[46,"26,158 10,146 12,122 28,114 42,128 38,150 26,158"],
"²":[50,"6,128 16,146 34,150 44,134 34,110 4,82! 24,82 50,85"],
"³":[50,"8,142 24,152 42,144 40,126 22,118! 44,110 44,90 24,80 6,88"],
"ε":[72,"66,80 48,98 22,93 13,72 28,56 48,54! 24,50 5,30 13,5 38,-3 68,13"],
"π":[94,"2,78 14,94 50,95 94,98 | 34,95 30,42 15,2 | 68,96 64,34 71,3 88,8"],
"ρ":[80,"1,-60 8,16 22,76 46,97 68,76 67,34 46,2 24,4 10,26"],
"Ω":[124,"6,2 38,3! 14,46 10,96 32,144 64,160 98,142 114,96 106,46 82,3! 118,4"],
"Σ":[104,"94,134 90,158! 50,159 8,157! 34,118 58,80! 32,40 5,1! 50,1 94,1! 101,28"],
"∂":[80,"18,136 38,160 62,140 72,86 60,28 36,-2 12,14 8,52 28,84 54,82 70,60"],
"θ":[80,"46,160 20,140 8,80 18,18 40,-2 66,24 74,84 64,140 46,160 | 10,80 40,83 73,82"],
"μ":[88,"16,94 10,20 2,-60 | 12,30 30,2 52,14 68,56 73,94! 70,44 72,12 82,0 94,8"],
"λ":[80,"8,158 26,150 44,86 60,20 80,4 | 42,84 24,40 4,0"],
"α":[92,"88,92 66,50 38,2 14,14 6,50 20,88 42,94 60,56 74,8 94,6"],
"✓":[96,"6,52 22,34 36,6! 58,72 98,150"]
};
/* tildes: van encima de la letra (cx, altura) */
var TIL={"á":["a",46],"é":["e",46],"í":["ı",22],"ó":["o",50],"ú":["u",48],"Á":["A",62],"É":["E",56],"Í":["I",34],"Ó":["O",66],"Ú":["U",62]};
L["ı"]=[38,"13,94 9,48 10,13 20,0 34,8"];
var ALIAS={"–":"-","—":"-","“":"'","”":"'","ü":"u"};
var C={};
function letra(ch){
 if(C[ch])return C[ch];
 var g;
 if(TIL[ch]){var b=letra(TIL[ch][0]),up=/[ÁÉÍÓÚ]/.test(ch)?64:0,x=TIL[ch][1];g=[b[0],b[1].concat([[[x-6,120+up],[x+3,132+up],[x+13,146+up]]])]}
 else if(ch==="ñ"||ch==="Ñ"){var n=letra(ch==="ñ"?"n":"N"),u=ch==="ñ"?0:62,dx=ch==="ñ"?0:14;g=[n[0],n[1].concat([[[14+dx,122+u],[25+dx,136+u],[42+dx,128+u],[58+dx,121+u],[70+dx,136+u]]])]}
 else{var d=L[ch]||L[ALIAS[ch]];if(!d)return null;
  g=[d[0],d[1].split("|").map(function(s){return s.trim().split(/\s+/).map(function(p){var q=p.split(",");return p.slice(-1)==="!"?[+q[0],parseFloat(q[1]),1]:[+q[0],+q[1]]})})]}
 return C[ch]=g}
/* ---- azar con semilla */
function azar(s){var a=(s|0)^0x9E3779B9;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function semilla(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* ---- curva que pasa por los puntos (Catmull-Rom centrípeta), partida en las esquinas: devuelve los tramos lisos */
function curva(P,paso){
 var T=[],t=[P[0]];
 for(var i=1;i<P.length;i++){t.push(P[i]);if(P[i][2]&&i<P.length-1){T.push(t);t=[P[i]]}}
 T.push(t);
 return T.map(function(Q){
  if(Q.length<2)return Q;var o=[],n=Q.length;
  function e(k){return k<0?[2*Q[0][0]-Q[1][0],2*Q[0][1]-Q[1][1]]:k>=n?[2*Q[n-1][0]-Q[n-2][0],2*Q[n-1][1]-Q[n-2][1]]:Q[k]}
  function dt(a,b){return Math.sqrt(Math.hypot(b[0]-a[0],b[1]-a[1])+1e-6)}
  for(var k=0;k<n-1;k++){
   var a=e(k-1),b=e(k),c=e(k+1),d=e(k+2),t1=dt(a,b),t2=t1+dt(b,c),t3=t2+dt(c,d),N=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/paso));
   for(var j=0;j<N;j++){var u=t1+(t2-t1)*j/N,r=[0,0];
    for(var m=0;m<2;m++){
     var A1=(t1-u)/t1*a[m]+u/t1*b[m],A2=(t2-u)/(t2-t1)*b[m]+(u-t1)/(t2-t1)*c[m],A3=(t3-u)/(t3-t2)*c[m]+(u-t2)/(t3-t2)*d[m],
     B1=(t2-u)/t2*A1+u/t2*A2,B2=(t3-u)/(t3-t1)*A2+(u-t1)/(t3-t1)*A3;r[m]=(t2-u)/(t2-t1)*B1+(u-t1)/(t2-t1)*B2}
    o.push(r)}}
  o.push([Q[n-1][0],Q[n-1][1]]);return o})}
/* ---- el lápiz: de una línea a su contorno, con la presión que cambia un poco y los extremos redondos */
function contorno(P,w,R,ini,fin,q){
 q=q||100;function f(v){return Math.round(v*q)/q}
 var n=P.length;if(n<2){P=[P[0],[P[0][0]+.01,P[0][1]]];n=2}
 var d=[0],i;for(i=1;i<n;i++)d.push(d[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 var T=d[n-1]||1,fa=R()*6.28,k=(1.6+2*R())/T,A=[],B=[],pun=T<w*2.2;
 for(i=0;i<n;i++){
  var a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],m=Math.hypot(dx,dy)||1,g=w/2*(1+.07*Math.sin(fa+6.28*d[i]*k));
  if(pun)g=w*.62;else{if(ini)g*=1-.20*Math.exp(-d[i]/(w*.9));if(fin)g*=1-.34*Math.exp(-(T-d[i])/(w*1.2))}
  A.push([P[i][0]-dy/m*g,P[i][1]+dx/m*g,g]);B.push([P[i][0]+dy/m*g,P[i][1]-dx/m*g])}
 function lado(Q){var s="",i;for(i=1;i<Q.length-1;i++)s+="Q"+f(Q[i][0])+" "+f(Q[i][1])+" "+f((Q[i][0]+Q[i+1][0])/2)+" "+f((Q[i][1]+Q[i+1][1])/2);var u=Q[Q.length-1];return s+"L"+f(u[0])+" "+f(u[1])}
 var r1=f(A[n-1][2]),r0=f(A[0][2]);B.reverse();
 return"M"+f(A[0][0])+" "+f(A[0][1])+lado(A)+"A"+r1+" "+r1+" 0 0 0 "+f(B[0][0])+" "+f(B[0][1])+lado(B)+"A"+r0+" "+r0+" 0 0 0 "+f(A[0][0])+" "+f(A[0][1])+"Z"}

/* ==== cajas: {w ancho, h alto, d hondo, s:[trazos]}; un trazo es {p:puntos, g:grosor}; y hacia arriba */
var W=14.4; /* grosor del lápiz, en centésimas de la x */
function mueve(b,x,y,k){k=k||1;return b.s.map(function(t){return{p:t.p.map(function(p){return[x+p[0]*k,y+p[1]*k,p[2]]}),g:t.g*(k===1?1:Math.pow(k,.35)),c:t.c}})}
function caja(w,h,d,s){return{w:w,h:h,d:d,s:s||[]}}
function glifo(ch,R,g){
 var l=letra(ch);if(!l)return caja(40,100,0);
 var r=(R()-.5)*.036,e=1+(R()-.5)*.05,dy=(R()-.5)*4,h=0,d=0,co=Math.cos(r),se=Math.sin(r);
 var s=l[1].map(function(S){return{g:g||W,p:S.map(function(p){var X=p[0]+(R()-.5)*3,Y=p[1]+(R()-.5)*3,x=(X*co-Y*se)*e,y=(Y*co+X*se)*e+dy;h=Math.max(h,y);d=Math.max(d,-y);return[x+.10*y,y,p[2]]})}});
 return caja(l[0],h,d,s)}
function fila(B){var x=0,h=0,d=0,s=[];B.forEach(function(b){s=s.concat(mueve(b,x,0));x+=b.w;h=Math.max(h,b.h);d=Math.max(d,b.d)});return caja(x,h,d,s)}
function hueco(w){return caja(w,0,0)}
/* una raya a pulso */
function raya(x0,y0,x1,y1,R,g){var L=Math.hypot(x1-x0,y1-y0),n=Math.max(2,Math.round(L/90)+1),P=[],nx=-(y1-y0)/(L||1),ny=(x1-x0)/(L||1),a=Math.min(2.4,L*.012);for(var i=0;i<=n;i++){var t=i/n,o=(R()-.5)*2*a;P.push([x0+(x1-x0)*t+nx*o,y0+(y1-y0)*t+ny*o])}return{p:P,g:g||W}}
/* ---- palabra o frase corta */
function palabra(t,R){var B=[],sep=6;for(var i=0;i<t.length;i++){var ch=t[i];if(ch===" "||ch==="\u00a0"){B.push(hueco(50));continue}var g=glifo(ch,R);g.w+=sep;B.push(g)}return fila(B)}

/* ==== fórmulas: lo de TeX que hace falta en unas notas de laboratorio */
var SIM={varepsilon:"ε",epsilon:"ε",partial:"∂",pi:"π",rho:"ρ",Omega:"Ω",theta:"θ",mu:"μ",lambda:"λ",alpha:"α",pm:"±",cdot:"·",times:"×",to:"→",rightarrow:"→"},
 BIN={"+":1,"-":1,"−":1,"±":1,"·":1,"×":1},REL={"=":1,"→":1};
function lee(t){
 var i=0;
 function grupo(){while(t[i]===" ")i++;if(t[i]==="{"){i++;var g=lista("}");i++;return g}var a=uno();return a?[a]:[]}
 function crudo(){while(t[i]===" ")i++;var j=t.indexOf("}",i),s=t.slice(i+1,j);i=j+1;return s}
 function uno(){
  var c=t[i];
  if(c==="{"){i++;var g=lista("}");i++;return{t:"gru",a:g}}
  if(c==="\\"){
   var m=/^\\([a-zA-Z]+|.)/.exec(t.slice(i));i+=m[0].length;var k=m[1];
   if(/[a-zA-Z]/.test(k))while(t[i]===" ")i++;
   if(k==="frac"||k==="dfrac"||k==="tfrac")return{t:"fra",e:k==="tfrac",a:grupo(),b:grupo()};
   if(k==="sqrt")return{t:"rai",a:grupo()};
   if(k==="bar")return{t:"bar",a:grupo()};
   if(k==="phantom")return{t:"inv",a:grupo()};
   if(k==="cifra")return{t:"cif",a:grupo()}; /* una cifra subrayada en rojo */
   if(k==="text")return{t:"txt",v:crudo()};
   if(k==="left"){var ab=t[i];i++;var g2=lista("\\right");i+=6;var ce=t[i];i++;return{t:"par",i:ab,f:ce,a:g2}}
   if(k==="sum")return{t:"sum"};
   if(k===",")return{t:"esp",w:34,m:.17};if(k===" ")return{t:"esp",w:50,m:.33};if(k==="quad")return{t:"esp",w:120,m:1};if(k==="qquad")return{t:"esp",w:230,m:2};
   if(k==="displaystyle")return null;
   return{t:"sim",v:SIM[k]||k}}
  i++;if(c===" ")return null;return{t:"sim",v:c==="-"?"−":c}}
 function lista(fin){
  var o=[];
  while(i<t.length&&t.substr(i,fin.length)!==fin){
   if(t[i]==="^"||t[i]==="_"){var s=t[i++],g=grupo(),u=o[o.length-1];if(!u||u.t!=="ind"){u={t:"ind",b:o.pop()||{t:"gru",a:[]}};o.push(u)}u[s==="^"?"su":"in"]=g;continue}
   var a=uno();if(a)o.push(a)}
  return o}
 return lista("\u0000")}
function monta(A,R,dis){
 var B=[],ant=null;
 A.forEach(function(a,n){
  var b=pinta(a,R,dis),v=a.t==="sim"?a.v:"";
  if(REL[v]){b=fila([hueco(n?36:0),b,hueco(36)])}
  else if(BIN[v]&&ant&&!(ant.t==="sim"&&(BIN[ant.v]||REL[ant.v]||ant.v==="("))){b=fila([hueco(v==="·"?22:34),b,hueco(v==="·"?22:34)])}
  else if(v===","){b=fila([b,hueco(30)])}
  else if(/[0-9]/.test(v))b.w+=8;
  else if(v&&!/[()\/]/.test(v))b.w+=12;
  B.push(b);ant=a});
 return fila(B)}
function pinta(a,R,dis){
 var b,c,h,d,s,x,y,k;
 switch(a.t){
 case"sim":return glifo(a.v,R);
 case"txt":return palabra(a.v,R);
 case"esp":return hueco(a.w);
 case"gru":if(a.a.length===1&&a.a[0].t==="sim"&&a.a[0].v===","){return glifo(",",R)}return monta(a.a,R,dis);
 case"inv":b=monta(a.a,R,dis);b.s=[];return b;
 case"cif":b=monta(a.a,R,dis);x=raya(2,-24,b.w-2,-21,R,W*1.25);x.c="ro";b.s=b.s.concat([x]);return b;
 case"sum":k=dis?1.28:1;b=glifo("Σ",R);h=b.h*k;y=dis?-52:-18;return caja(b.w*k+22,h+y,-y+4,mueve(b,0,y,k));
 case"bar":b=monta(a.a,R,dis);s=b.s.concat([raya(16,b.h+24,b.w+8,b.h+27,R)]);return caja(b.w,b.h+34,b.d,s);
 case"fra":k=a.e?.78:1;b=monta(a.a,R,false);c=monta(a.b,R,false);x=Math.max(b.w,c.w)*k+(a.e?20:30);y=50;
  s=mueve(b,(x-b.w*k)/2+3,y+(a.e?20:28)+b.d*k,k).concat([raya(2,y-2,x,y+2,R)]).concat(mueve(c,(x-c.w*k)/2-2,y-(a.e?18:26)-c.h*k,k));
  return caja(x+10,y+(a.e?20:28)+(b.d+b.h)*k,-(y-(a.e?18:26)-(c.h+c.d)*k),s);
 case"rai":b=monta(a.a,R,false);h=Math.max(b.h+42,150);d=b.d+8;y=h+d;x=34+Math.min(26,y*.10);
  s=[{g:W,p:[[2,-d+y*.42],[13,-d+y*.50,1],[x*.60,-d,1],[x,h-3,1],[x+b.w*.5,h+2+(R()-.5)*3],[x+b.w+14,h+(R()-.5)*3]]}].concat(mueve(b,x+8,0));
  return caja(x+b.w+20,h+8,d+4,s);
 case"par":b=monta(a.a,R,dis);h=b.h+14;d=b.d+14;
  if(a.i==="|"){s=[raya(16,h,9,-d,R)].concat(mueve(b,28,0),[raya(b.w+46,h,b.w+39,-d,R)]);return caja(b.w+72,h,d,s)}
  y=h+d;x=14+y*.06;s=[{g:W,p:[[x+14,h],[x*.35+4,h-y*.28],[6,h-y*.52],[x*.35+2,h-y*.77],[x+10,-d]]}].concat(mueve(b,x+16,0),[{g:W,p:[[x+b.w+20,h],[x+b.w+30+x*.55,h-y*.28],[x+b.w+32+x*.6,h-y*.50],[x+b.w+27+x*.5,h-y*.76],[x+b.w+12,-d]]}]);return caja(b.w+2*x+34,h,d,s);
 case"ind":
  b=pinta(a.b,R,dis);var alt=/^(fra|par|rai)$/.test(a.b.t),v=a.b.t==="sim"?a.b.v:"";
  if(a.b.t==="sum"&&dis){c=monta(a.in||[],R,false);k=.70;s=b.s.concat(mueve(c,(b.w-c.w*k)/2-4,-b.d-16-c.h*k,k));return caja(b.w,b.h,b.d+16+(c.h+c.d)*k,s)}
  k=.68;s=b.s;h=b.h;d=b.d;x=b.w+(alt?0:2);var w=0;
  if(a.in){c=monta(a.in,R,false);y=alt?-b.d+10:(/[yρgp]/.test(v)?-34:-30);s=s.concat(mueve(c,x-(/[VTFPY]/.test(v)?16:/[yf]/.test(v)?4:2),y-(c.h>120?6:0),k));d=Math.max(d,-y+c.d*k+6);w=Math.max(w,c.w*k-2)}
  if(a.su){c=monta(a.su,R,false);y=alt?b.h-54:(v===")"?112:a.b.t==="txt"?84:(/[a-zερπμα]/.test(v)&&!/[bdfhklt]/.test(v)?86:110));var z=v===")"?12:/[VTFPYMNHd]/.test(v)?10:v==="t"?6:/[gys]/.test(v)||a.b.t==="txt"?-3:3;s=s.concat(mueve(c,x+z,y,k));h=Math.max(h,y+c.h*k);w=Math.max(w,c.w*k+z)}
  return caja(x+w+2,h,d,s)}
 return hueco(0)}
/* la misma fórmula, para lectores de pantalla */
function mml(A){return A.map(function(a){switch(a.t){
 case"sim":return/[0-9]/.test(a.v)?"<mn>"+a.v+"</mn>":/[a-zA-Zερπ∂Ωθμλα]/.test(a.v)?"<mi>"+a.v+"</mi>":"<mo>"+a.v+"</mo>";
 case"txt":return"<mtext>"+a.v+"</mtext>";case"esp":return'<mspace width="'+a.m+'em"/>';
 case"gru":return a.a.length===1&&a.a[0].v===","?"<mo>,</mo>":"<mrow>"+mml(a.a)+"</mrow>";
 case"inv":return"";case"cif":return mml(a.a);case"sum":return"<mo>∑</mo>";case"bar":return"<mover><mrow>"+mml(a.a)+"</mrow><mo>¯</mo></mover>";
 case"fra":return"<mfrac><mrow>"+mml(a.a)+"</mrow><mrow>"+mml(a.b)+"</mrow></mfrac>";case"rai":return"<msqrt>"+mml(a.a)+"</msqrt>";
 case"par":return"<mrow><mo>"+a.i+"</mo>"+mml(a.a)+"<mo>"+a.f+"</mo></mrow>";
 case"ind":var b="<mrow>"+mml([a.b])+"</mrow>",i=a.in&&"<mrow>"+mml(a.in)+"</mrow>",s=a.su&&"<mrow>"+mml(a.su)+"</mrow>";return i&&s?"<msubsup>"+b+i+s+"</msubsup>":i?"<msub>"+b+i+"</msub>":"<msup>"+b+s+"</msup>"}return""}).join("")}

/* ==== a la página. 1 em = 200 unidades (la x mide medio em) y un cuadro del papel = 160 (el em, 1,25 cuadros) */
var EM=200,Q=160;
function contornos(S,R,q,paso){
 var D={};S.forEach(function(t){var k=t.c||"",T=curva(t.p.map(function(p){return[p[0],-p[1],p[2]]}),paso||14);D[k]=(D[k]||"")+T.map(function(c,i){return contorno(c,t.g,R,i===0,i===T.length-1,q||1)}).join("")});
 return Object.keys(D).map(function(k){return"<path"+(k?' class="'+k+'"':"")+' d="'+D[k]+'"/>'}).join("")}
function em(v){return Math.round(v/EM*1000)/1000+"em"}
function cua(v){return"calc(var(--q)*"+Math.round(v*1000)/1000+")"}
/* dentro de un texto impreso: apoyada en su renglón y sin ensancharlo */
function enTexto(b,R){var m=10,h=b.h+m,d=b.d+m,w=b.w+m;return'<svg class="mn" aria-hidden="true" viewBox="'+[-m/2,-Math.ceil(h),Math.ceil(w),Math.ceil(h+d)].join(" ")+'" style="width:'+em(w)+";height:"+em(h+d)+";vertical-align:-"+em(d)+";margin:-"+em(Math.max(0,h-120))+" 0 -"+em(Math.max(0,d-30))+'">'+contornos(b.s,R)+"</svg>"}
/* en la cuadrícula: la caja mide cuadros enteros y las letras se apoyan en una raya. ar: cuadros por encima; ab: por debajo */
function enCuadro(b,R,ar,ab,cl,f){var w=Math.ceil(b.w+6),u=f?EM/f:Q;return'<svg class="mn '+(cl||"")+'" aria-hidden="true" viewBox="0 '+Math.round(-ar*u)+" "+w+" "+Math.round((ar+ab)*u)+'" style="width:'+em(w)+";height:"+cua(ar+ab)+'">'+contornos(b.s,R)+"</svg>"}
/* cuadros que ocupa por encima y por debajo de su raya; f: tamaño de la letra, en cuadros */
function alto(b,f){var u=f?EM/f:Q;return[Math.max(1,Math.ceil((b.h>236?b.h+44:b.h-60)/u)),Math.max(1,Math.ceil((b.d>60?b.d+36:b.d-20)/u))]}
function formula(t,n){var A=lee(t),R=azar(semilla(t)+(n||0)*7919);return{b:monta(A,R,/displaystyle/.test(t)),R:R,mml:'<math class="mt">'+mml(A)+"</math>"}}

/* ==== dibujos: puntos de la página a tamaño natural (un cuadro = 18), y hacia abajo */
function Lienzo(cw,ch,sem){this.cw=cw;this.ch=ch;this.w=cw*18;this.h=ch*18;this.R=azar(semilla(sem||"d"));this.T=[]}
var P=Lienzo.prototype;
P.mete=function(c,d,a){var u=this.T[this.T.length-1];if(u&&u.c===c&&u.a===a)u.d+=d;else this.T.push({c:c,d:d,a:a});return this};
/* curva por los puntos que se dan (con ! las esquinas: tercer número distinto de cero) */
P.traza=function(p,o){o=o||{};var R=this.R,t=o.t===undefined?.5:o.t,g=o.g||1.9,T=curva(p.map(function(q){return[q[0]+(R()-.5)*t,q[1]+(R()-.5)*t,q[2]]}),o.paso||7),d=T.map(function(c,i){return contorno(c,g,R,i===0,i===T.length-1,20)}).join("");return this.mete(o.c||"az",d,o.a)};
/* raya a pulso o con regla */
P.linea=function(x0,y0,x1,y1,o){o=o||{};var R=this.R,L=Math.hypot(x1-x0,y1-y0)||1,n=Math.max(2,Math.round(L/60)+1),nx=-(y1-y0)/L,ny=(x1-x0)/L,a=(o.t===undefined?1:o.t)*Math.min(.9,L*.012),p=[];for(var i=0;i<=n;i++){var t=i/n,s=(R()-.5)*2*a;p.push([x0+(x1-x0)*t+nx*s,y0+(y1-y0)*t+ny*s])}return this.traza(p,{c:o.c,g:o.g,a:o.a,t:0,paso:16})};
P.rayas=function(x0,y0,x1,y1,o){o=o||{};var L=Math.hypot(x1-x0,y1-y0),l=o.l||8,h=o.h||5,n=Math.round((L+h)/(l+h)),u=(L+h)/n;for(var i=0;i<n;i++){var a=i*u/L,b=Math.min(1,(i*u+u-h)/L);this.linea(x0+(x1-x0)*a,y0+(y1-y0)*a,x0+(x1-x0)*b,y0+(y1-y0)*b,{c:o.c,g:o.g||1.5,t:.4})}return this};
P.flecha=function(x0,y0,x1,y1,o){o=o||{};this.linea(x0,y0,x1,y1,o);return this.punta(x1,y1,Math.atan2(y1-y0,x1-x0),o)};
P.punta=function(x,y,a,o){o=o||{};var l=o.p||8,b=.46;return this.traza([[x-l*Math.cos(a-b),y-l*Math.sin(a-b)],[x-l*.45*Math.cos(a-b*.7),y-l*.45*Math.sin(a-b*.7)],[x,y,1],[x-l*.45*Math.cos(a+b*.7),y-l*.45*Math.sin(a+b*.7)],[x-l*Math.cos(a+b),y-l*Math.sin(a+b)]],{c:o.c,g:o.g,a:o.a,t:.2,paso:4})};
P.circulo=function(x,y,r,o){o=o||{};var R=this.R,a0=o.a0===undefined?-1.9:o.a0,k=o.y||1,n=Math.max(9,Math.round(r/3)),p=[],v=6.2832+(o.sob===undefined?.35:o.sob),de=(o.de||0)*r;for(var i=0;i<=n;i++){var t=i/n,a=a0-v*t,q=r+de*(t-.5)+(R()-.5)*r*.03;p.push([x+q*Math.cos(a),y+q*k*Math.sin(a)])}return this.traza(p,{c:o.c,g:o.g,a:o.a,t:0,paso:Math.max(3,r*.3)})};
/* punto relleno: el lápiz da vueltas hasta llenarlo */
P.punto=function(x,y,r,o){o=o||{};var p=[],n=26,v=Math.max(2,r/1.5);for(var i=0;i<=n;i++){var t=i/n,a=t*6.2832*v,q=(r-.6)*(1-t*.92);p.push([x+q*Math.cos(a),y+q*Math.sin(a)])}return this.traza(p,{c:o.c,g:o.g||2.2,a:o.a,t:.15,paso:2.2})};
/* sombreado a lápiz de color: rayas seguidas dentro de un contorno */
P.sombra=function(C,o){o=o||{};var R=this.R,an=o.an===undefined?-52:o.an,a=an*Math.PI/180,co=Math.cos(a),se=Math.sin(a),K=C.map(function(p){return[p[0]*co+p[1]*se,-p[0]*se+p[1]*co]}),y0=1e9,y1=-1e9,sep=o.sep||4.4,m=o.m===undefined?1.2:o.m,d="",g=o.g||2.3;K.forEach(function(p){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])});
 for(var y=y0+sep*.6;y<y1;y+=sep*(.86+R()*.28)){var X=[];for(var i=0;i<K.length;i++){var p=K[i],q=K[(i+1)%K.length];if((p[1]>y)!==(q[1]>y))X.push(p[0]+(y-p[1])/(q[1]-p[1])*(q[0]-p[0]))}
  X.sort(function(u,v){return u-v});for(i=0;i+1<X.length;i+=2){var u=X[i]+m+R()*1.6,v=X[i+1]-m-R()*1.6;if(v-u<2.5)continue;var s=(R()-.5)*1.2,w=[[u,y-s*.5],[(u+v)/2,y+(R()-.5)*1.4],[v,y+s*.5]];d+=contorno(curva(w.map(function(z){return[z[0]*co-z[1]*se,z[0]*se+z[1]*co]}),18)[0],g*(.85+R()*.3),R,1,1,20)}}
 return this.mete(o.c||"az",d,o.a||.42)};
/* lo escrito dentro de un dibujo: x, punto de apoyo; an: 0 izquierda, .5 centro, 1 derecha; al: altura de la x */
P.pon=function(b,x,y,o){o=o||{};var k=(o.al||11)/100,R=this.R,gi=o.gi||0,co=Math.cos(gi),se=Math.sin(gi),x0=-(o.an||0)*b.w*k,g=b.s.map(function(t){var T=curva(t.p.map(function(p){var X=x0+p[0]*k,Y=-p[1]*k;return[x+X*co-Y*se,y+X*se+Y*co,p[2]]}),1.7);return T.map(function(c,i){return contorno(c,t.g*k*(o.gr||1.04),R,i===0,i===T.length-1,20)}).join("")}).join("");this.mete(o.c||"az",g,o.a);return b.w*k};
P.texto=function(x,y,s,o){return this.pon(palabra(s,this.R),x,y,o)};
P.tex=function(x,y,s,o){return this.pon(monta(lee(s),this.R,/displaystyle/.test(s)),x,y,o)};
P.svg=function(cl){return'<svg class="dib '+(cl||"")+'" aria-hidden="true" viewBox="0 0 '+this.w+" "+this.h+'" style="width:'+cua(this.cw)+";height:"+cua(this.ch)+'">'+this.T.map(function(t){return'<path class="'+t.c+'"'+(t.a?' opacity="'+t.a+'"':"")+' d="'+t.d+'"/>'}).join("")+"</svg>"};

/* ==== que se vaya escribiendo: descubre los trazos uno tras otro, en el orden en que se harían.
   Cada trazo es un contorno: ida por un lado (m curvas), punta, vuelta por el otro (otras m). A medio hacer, se cierra por donde va */
function aMedias(s,f){var t=s.match(/[MQLAZ][^MQLAZ]*/g),m=0,i;for(i=0;i<t.length;i++)if(t[i][0]==="Q")m++;m=m/2;if(m<2)return f<.5?"":s;var k=Math.max(1,Math.round(f*m));if(k>=m)return s;var v=t.slice(m+3,2*m+3),e=v[m-k-1].slice(1).trim().split(/\s+/);return t[0]+t.slice(1,k+1).join("")+"L"+e[2]+" "+e[3]+v.slice(m-k).join("")+t.slice(2*m+3).join("")}
function esconde(p){if(p._d===undefined){p._d=p.getAttribute("d");p.setAttribute("d","")}}
function escribe(P,ms,fin){
 var T=[],n=0;P.forEach(function(p){if(p._d===undefined)return;var s=p._d.split(/(?=M)/),a=n;s.forEach(function(x){n+=x.length+60});T.push({p:p,s:s,a:a,b:n,h:"",i:0,n:a})});
 if(!n){if(fin)fin();return}var t0=0;
 function acaba(u){u.p.setAttribute("d",u.p._d);u.p._d=undefined;u.ok=1}
 function paso(t){if(!t0)t0=t;var f=Math.min(1,(t-t0)/ms),x=n*(f<1?1-Math.pow(1-f,1.35):1);
  for(var j=0;j<T.length;j++){var u=T[j];if(u.ok)continue;if(x>=u.b){acaba(u);continue}if(x<=u.a)break;
   while(u.i<u.s.length&&u.n+u.s[u.i].length+60<=x){u.h+=u.s[u.i];u.n+=u.s[u.i].length+60;u.i++}
   u.p.setAttribute("d",u.h+(u.i<u.s.length?aMedias(u.s[u.i],(x-u.n)/(u.s[u.i].length+60)):""));break}
  if(f<1)requestAnimationFrame(paso);else if(fin)fin()}
 requestAnimationFrame(paso);
 return function(){T.forEach(function(u){if(!u.ok&&u.p._d!==undefined)acaba(u)});t0=-1e9}}

G.Mano={esconde:esconde,escribe:escribe,letra:letra,azar:azar,semilla:semilla,curva:curva,contorno:contorno,palabra:palabra,lee:lee,monta:monta,formula:formula,enTexto:enTexto,enCuadro:enCuadro,alto:alto,Lienzo:Lienzo,W:W,EM:EM,Q:Q};
})(this);

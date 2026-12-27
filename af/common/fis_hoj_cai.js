/* ================= la hoja de Caída libre (fis_hoj.js) ================= */
// La bola, desde que la suelta la plataforma de arriba hasta que llega a la de abajo, dibujada a intervalos de tiempo iguales (cada tercio), y la ecuación que relaciona lo que se mide
function dibCaida(x,W,H,en){const T=TIN(x),K=CTI,X=112,A=60,B=204,r=6.6,pl=(y,s)=>T.ln(K.k,1.1,[[X-34,y],[X+24,y],[X+24,y+s*11],[X-34,y+s*11]],{z:1,f:'#2a61a8'});T.tit(en?'Free fall':'Caída libre',W);
 // la columna y las dos plataformas
 T.ln(K.k,1,[[X+24,A-20],[X+34,A-20],[X+34,B+19],[X+24,B+19]],{z:1,f:'#d3d7dc'});pl(A,-1);pl(B,1);
 // la bola, cada tercio del tiempo
 const y=k=>A+r+(B-A-2*r)*k*k;for(const k of[0,1/3,2/3])T.ci(X-6,y(k),r,'#9aa1aa',K.k,1,k?.66:1);T.ci(X-6,y(1),r,'#7d858f',K.k,1.1);
 // la distancia, los dos instantes y la gravedad
 const m=X-52;for(const h of[A,B])T.ln(K.g,.9,[[m-6,h],[X-36,h]],{cap:'butt'});T.fl(K.k,1.3,m,(A+B)/2-10,m,A+.4,8);T.fl(K.k,1.3,m,(A+B)/2+10,m,B-.4,8);T.fo([['s']],m,(A+B)/2+5.5,23,'c');
 T.fo([['t','i'],['=','='],['0','r']],X+42,A+7,17);T.fo([['t','i']],X+42,B+4,19);T.fl(K.k,2.4,X+58,A+50,X+58,A+94);T.fo([['g']],X+65,A+76,21);
 T.fo([['s'],['=','='],['12','/'],[' ','r'],['g'],['t'],['2','^']],W/2,H-31,43,'c')}

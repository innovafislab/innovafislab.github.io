/* ================= la hoja de Plano inclinado (fis_hoj.js) ================= */
// El peso del carro, repartido en las dos fuerzas que se miden: F, paralela al plano, en la parte I, y N, perpendicular, en la parte II
function dibPlano(x,W,H,en){const T=TIN(x),K=CTI,al=30*Math.PI/180,C=Math.cos(al),S=Math.sin(al),X=20,Y=190,L=196,q=(u,v)=>[X+u*C-v*S,Y-u*S-v*C];T.tit(en?'Inclined plane':'Plano inclinado',W);
 // el plano, con su ángulo
 T.ln(K.k,1.3,[[X,Y],q(L,0),[X+L*C,Y]],{z:1,f:'#dcdfe4'});T.ln(K.k,1.1,Array.from({length:17},(_,i)=>{const a=al*i/16;return [X+37*Math.cos(a),Y-37*Math.sin(a)]}),{cap:'butt'});T.fo([['α']],X+44,Y-6.5,17);
 // el carro, con su dinamómetro
 const u=124,[cx,cy]=q(u,17);T.ln(K.g,1.1,[q(u+23,16),q(L-8,16)]);x.save();x.translate(...q(u,0));x.rotate(-al);T.ln(K.k,1.1,[[-23,-24],[23,-24],[23,-10],[-23,-10]],{z:1,f:'#3450ad'});for(const s of[-14.5,14.5]){T.ci(s,-7.4,7.4,'#c22a34',K.k,1.1);T.ci(s,-7.4,2.1,'#fdfdfb',K.k,.8)}x.restore();
 // el peso y sus dos partes
 const P=57,a=[cx,cy+P],f=[cx-P*S*C,cy+P*S*S],n=[cx+P*C*S,cy+P*C*C];T.ln(K.g,.9,[f,a],{d:[3.4,2.6],cap:'butt'});T.ln(K.g,.9,[n,a],{d:[3.4,2.6],cap:'butt'});T.fl(K.p,2.3,cx,cy,...a);T.fl(K.f,2.9,cx,cy,...f);T.fl(K.n,2.9,cx,cy,...n);T.ci(cx,cy,2.3,K.k);
 T.fo([['P','i',K.p]],a[0],a[1]+13.5,18,'c');T.fo([['F','i',K.f]],f[0]-1,f[1]-5.5,19,'r');T.fo([['N','i',K.n]],n[0]+5,n[1]+1,19);
 // las ecuaciones de la práctica
 T.fo([['F','i',K.f],['=','='],['m'],['g'],[en?' sin ':' sen ','r'],['α']],W/2,H-59,29,'c');T.fo([['N','i',K.n],['=','='],['m'],['g'],[' cos ','r'],['α']],W/2,H-20,29,'c')}

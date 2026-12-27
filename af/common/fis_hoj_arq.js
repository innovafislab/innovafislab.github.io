/* ================= la hoja de Principio de Arquímedes (fis_hoj.js) ================= */
// Las tres fuerzas que hay sobre el cuerpo sumergido, a escala: el peso, el empuje y la que marca el dinamómetro
function dibEmpuje(x,W,H,en){const T=TIN(x),K=CTI,X=105,Y=139,r=16,a=57,y0=91,y1=189;T.tit(en?'Archimedes’ principle':'Principio de Arquímedes',W,31,16);
 // el vaso, con agua
 T.ln(K.k,0,[[X-a,y0+10],[X+a,y0+10],[X+a,y1],[X-a,y1]],{z:1,f:'#b9d9ec'});T.ln('#3f87b0',1.1,[[X-a,y0+10],[X+a,y0+10]],{cap:'butt'});T.ln(K.k,1.5,[[X-a-4,y0-12],[X-a,y0-8],[X-a,y1],[X+a,y1],[X+a,y0-8],[X+a+4,y0-12]]);
 // la esfera, que cuelga de su hilo
 T.ln(K.g,1.1,[[X,42],[X,Y-r]]);T.ci(X,Y,r,'#a3aab3',K.k,1.2);
 T.fl(K.f,2.9,X,Y,X,Y-46);T.fl(K.e,2.9,X+31,Y,X+31,Y-30);T.fl(K.p,2.9,X,Y,X,Y+76);T.ci(X,Y,2.4,K.k);
 T.fo([['F','i',K.f]],X-5,Y-20,20,'r');T.fo([['E','i',K.e]],X+36,Y-9,20);T.fo([['P','i',K.p]],X+7,Y+74,20);
 T.fo([['E','i',K.e],['=','='],['ρ'],['a','_'],[' ','r'],['g'],[' ','r'],['V']],W/2,H-50,29,'c');T.fo([['F','i',K.f],['=','='],['P','i',K.p],['−','-'],['E','i',K.e]],W/2,H-16,29,'c')}

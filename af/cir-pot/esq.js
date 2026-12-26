/* ================= el esquema, en la hoja de la mesa ================= */
// Cada cable, del color que tiene en la mesa; el amperímetro y el voltímetro, del color de su polímetro
const HOJ=hojaC('hoj',{pinta(q){const {T,R,A,Y,V,N,P}=HOC,xV=26,xM=56,xA=88,xC=114,xP=126,xI=142,xU=163,xE=195,t=40,y=72,z=126,c=99,g=1.6,G=2.3,r=8.6;esqTit(q);
 const p=q.pil(xV,c),a=(xV+xM)/2,b=(xM+xA)/2,h=9;q.ln(R,G,[xV,c-p],[xV,y]);q.ln(A,G,[xV,c+p],[xV,z],[xM,z]);
 // las seis resistencias
 q.ln(T,g,[xV,y],[xV,t],[xM-10,t]);q.ln(T,g,[xM+10,t],[xA,t],[xA,c-10]);q.ln(T,g,[xV,y],[a-h,y]);q.ln(T,g,[a+h,y],[b-h,y]);q.ln(T,g,[b+h,y],[xP,y]);q.ln(T,g,[xM,y],[xM,c-10]);q.ln(T,g,[xC,y],[xC,c-10]);for(const u of[xM,xA,xC])q.ln(T,g,[u,c+10],[u,z]);q.ln(T,g,[xM,z],[xP,z]);
 q.res(xM,t);q.res(a,y,0,2*h);q.res(b,y,0,2*h);for(const u of[xM,xA,xC])q.res(u,c,1);
 // el amperímetro, en serie; la caja, entre A y B, y el voltímetro, en paralelo con ella
 q.ln(Y,G,[xP,y],[xE,y],[xE,c-13]);q.ln(T,G,[xP,z],[xE,z],[xE,c+13]);q.ln(V,G,[xU,y],[xU,z]);q.med(xI,y,r,'A',N);q.med(xU,c,r,'V',P);q.res(xE,c,1,26,11);q.pta(156,y,1,0,Y,6.4);
 for(const [u,v] of[[xV,y],[xM,y],[xA,y],[xC,y],[xM,z],[xA,z],[xC,z],[xU,y],[xU,z]])q.pu(u,v,1.7);q.pu(xP,y,2.5);q.pu(xP,z,2.5);
 const l=12;q.le([['V','0']],xV-9.3,c+4,l,'right');q.le([['R','4']],xM,t-10.4,l);q.le([['R','1']],a,y-10.4,l);q.le([['R','3']],b,y-10.4,l);[[xM,'2'],[xA,'5'],[xC,'6']].forEach(([u,s])=>q.le([['R',s]],u-6.6,c+4,l,'right'));q.le([['A','',1]],xP,y-6.4,l);q.le([['B','',1]],xP,z+13,l);q.le([['I']],156,y-7,l);q.le([['V','AB']],xU-r-2.6,c+4,l,'right');q.le([['R','e']],xE-7.4,c+4,l,'right')}});

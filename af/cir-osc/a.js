/* ================= el montaje ================= */
// El generador da la señal por su cable de pinzas, y la sonda del canal 1 se engancha en ellas: la punta, en la roja, y la masa, en la negra
const EXI={}; // salida de cada cable, en las medidas de su aparato
const OS=osciDig({k:'osc',trazo:(x,w,h,s)=>osPinta(x,w,h,s),mas(B,O){EXI.o0=cxNeg(B,mul(O.F0,MX(DO.ch[0][0]/1000,DO.ch[0][1]/1000,-.0062)))}});
const GE=genDDS({k:'gen',trazo:(x,w,h,s)=>gdPinta(x,w,h,s),mas(B,O){EXI.g=cxNeg(B,mul(O.F0,MX(GD.ch[1][0]/1000,GD.ch[1][1]/1000,GD.zp+.0030)))}});
/* ----- las pinzas y la sonda, tumbadas en la mesa. Origen: donde se enganchan la punta y la pinza roja ----- */
const SUE=apa('sue');{const B=SUE.B=new Pieza(SUE.g),eje=(a,y)=>{const c=Math.sqrt(1-y*y);return [Math.sin(a)*c,y,Math.cos(a)*c]};
 EXI.r=coco(B,ciEje([-.0003,.0084,.0012],eje(-.95,-.121)),'r',1);EXI.k=coco(B,ciEje([.0370,.0084,.0060],eje(-.50,-.121)),'k',1);
 const s=sonda(B,ciEje([0,.0089,0],eje(Math.PI+.05,0)),'y',{l:-1});EXI.s=s;EXI.m=s.m;EXI.n=coco(B,ciEje([.0353,.0094,.0092],eje(Math.PI-.70,-.250)),'k',.62);B.done()}
/* ----- la bifurcación del cable del generador ----- */
const BIF=apa('bif');{const B=BIF.B=new Pieza(BIF.g),q=cxBif(B,MX(0,.0056,0),1);EXI.be=q.e;EXI.br=q.r;EXI.bk=q.k;B.done()}
/* ================= los cables ================= */
const HG=haz(SC,{G:['k',110]},{r:.0023,k:10}),HS=haz(SC,{S0:['k',90]},{r:.0018}),HP=haz(SC,{R:['or',70],K:['on',70]},{r:.0014}),HM=haz(SC,{M0:['k',70]},{r:.00095,k:7}),HR=haz(SC,{O:['s',170]},{r:.0032}),HN=haz(SC,{N:['n',170]},{r:.0017});
mueven();

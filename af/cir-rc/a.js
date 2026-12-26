/* ================= el montaje de la ficha ================= */
// Generador, resistencia y condensador en serie, en la placa de inserción. El canal 1 ve la tensión del generador y el canal 2, la del segundo componente: la del condensador o, si se cambian de sitio, la de la resistencia
const EXI={}; // salida de cada cable, en las medidas de su aparato
/* ----- osciloscopio y generador, con sus conectores ya enchufados ----- */
const OS=osciDig({k:'osc',trazo:(x,w,h,s)=>osPinta(x,w,h,s),mas(B,O){for(const i of[0,1])EXI['o'+i]=cxNeg(B,mul(O.F0,MX(DO.ch[i][0]/1000,DO.ch[i][1]/1000,-.0062)))}});
const GE=genDDS({k:'gen',trazo:(x,w,h,s)=>gdPinta(x,w,h,s),mas(B,O){EXI.g=cxNeg(B,mul(O.F0,MX(GD.ch[1][0]/1000,GD.ch[1][1]/1000,GD.zp+.0030)))}});
/* ----- placa de inserción. Tres columnas son los tres nudos: la entrada, la unión de los dos componentes y la masa ----- */
// R va en la fila h y C, en la g, porque en cada agujero solo cabe una patilla. En las mismas columnas hay unos hilos cortos: en la fila f muerden las pinzas del generador; en la j se enganchan las sondas y sus masas
const NUD=[23,30,37],SEP=(NUD[1]-NUD[0])*PI.p/2,HIL=.0095,xN=i=>PI.x(NUD[i]);
const PLA=placaIns({k:'pla',mas(B){const y=PI.H;
 for(const [n,f,dx,dz] of[[0,'f',-.0003,.0004],[2,'f',.0004,.0003],[0,'j',.0003,-.0003],[1,'j',-.0002,-.0004],[2,'j',.0003,-.0005]])piHilo(B,[[xN(n),y-.004,PI.z(f)],[xN(n),y+.0066,PI.z(f)],[xN(n)+dx,y+HIL,PI.z(f)+dz]],PIHR,piHi,.002);
 // pinzas del generador: la roja viene de la izquierda y la negra, de delante, para no tapar los componentes
 const eje=(a,e)=>[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)];
 EXI.r=coco(B,ciEje([xN(0),y+.0056,PI.z('f')],eje(-.62,.40)),'r',1);EXI.k=coco(B,ciEje([xN(2),y+.0056,PI.z('f')],eje(.10,.36)),'k',1);
 // sondas: vienen de atrás, enganchadas por la punta y apoyadas en la mesa por el resalte del mango
 [0,1].forEach(i=>{const h=y+.0062,t=Math.asin((h-.0088)/.0864),a=i?.05:-.07,s=sonda(B,ciEje([xN(i),h,PI.z('j')],[Math.sin(a)*Math.cos(t),-Math.sin(t),-Math.cos(a)*Math.cos(t)]),i?'b':'y',{l:-1,g:Math.PI/2});EXI['s'+i]=s;EXI['m'+i]=s.m});
 // sus masas, las dos en el mismo hilo, a distinta altura
 EXI.n1=coco(B,ciEje([xN(2),y+.0030,PI.z('j')],eje(Math.PI-.36,.20)),'k',.62);EXI.n0=coco(B,ciEje([xN(2),y+.0068,PI.z('j')],eje(Math.PI-1.18,.24)),'k',.62)}});
/* ----- los dos componentes: cada uno se saca y se vuelve a meter entero ----- */
const RES=new Resis(1);RES.pinta(0,1000);
const GR=new THREE.Group(),GC=new THREE.Group();PLA.g.add(GR,GC);const PZR=new Pieza(GR),PZC=new Pieza(GC);RES.pone(PZR,0,MX(),SEP,PI.H+.0036,PI.H-.004);piCon(PZC,piCer('105'),MX(),SEP,PI.H+.0060,PI.H-.004);PZR.done();PZC.done();
/* ----- la bifurcación del cable del generador, en la mesa ----- */
const BIF=apa('bif');{const B=BIF.B=new Pieza(BIF.g),q=cxBif(B,MX(0,.0056,0),1);EXI.be=q.e;EXI.br=q.r;EXI.bk=q.k;B.done()}
//@@FILE esq.js
/* ================= los cables ================= */
const HG=hazC(SC,{G:['k',110]},{r:.0023,k:10}),HS=hazC(SC,{S0:['k',90],S1:['k',90]},{r:.0018}),HP=hazC(SC,{R:['or',70],K:['on',70]},{r:.0014}),HM=hazC(SC,{M0:['k',80],M1:['k',70]},{r:.00095,k:7}),HR=haz(SC,{O:['s',170]},{r:.0032}),HN=haz(SC,{N:['n',170]},{r:.0017});
/* ================= la corriente y la carga (vista añadida) ================= */
const COP=corrientes(HP,['R','K'],{r:.0014}),HC={c:{}},CORC=corrientes(HC,['L1','L2','L3','L4'],{r:PIHR});for(const k in CORC.L){const m=CORC.L[k].m;m.fragmentShader=m.fragmentShader.replace('vec4(1.,.97,.80,a*uA)','vec4(1.,.60,.06,min(1.,a*uA*1.3))');m.uniforms.uE.value=.00030} // en las patillas, de metal claro, el destello va en naranja
/* ================= lo que se mueve ================= */
mueven();

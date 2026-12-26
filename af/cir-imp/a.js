/* ================= el montaje de la ficha ================= */
// Generador, bobina y resistencia en serie, en la placa de inserción. El canal 1 ve la tensión del generador y el canal 2, la de la resistencia. Al lado, un polímetro con sus dos pinzas en un rincón de la placa: ahí se lleva cada componente para medirlo solo
const EXI={}; // salida de cada cable, en las medidas de su aparato
/* ----- osciloscopio y generador, con sus conectores ya enchufados ----- */
const OS=osciDig({k:'osc',trazo:(x,w,h,s)=>osPinta(x,w,h,s),mas(B,O){for(const i of[0,1])EXI['o'+i]=cxNeg(B,mul(O.F0,MX(DO.ch[i][0]/1000,DO.ch[i][1]/1000,-.0062)))}});
const GE=genDDS({k:'gen',trazo:(x,w,h,s)=>gdPinta(x,w,h,s),mas(B,O){EXI.g=cxNeg(B,mul(O.F0,MX(GD.ch[1][0]/1000,GD.ch[1][1]/1000,GD.zp+.0030)))}});
/* ----- el polímetro azul del laboratorio, que también mide bobinas ----- */
polAlc(true);const PM_=polimetro({k:'pol',col:'az',pos:'OHM2k',cl:{V:['g',-22],COM:['g',-54]}});
/* ----- placa de inserción. Tres columnas son los tres nudos: la entrada, la unión de los dos componentes y la masa ----- */
// R va en la fila h y L, en la g, porque en cada agujero solo cabe una patilla. En las mismas columnas hay unos hilos cortos: en la fila f muerden las pinzas del generador; en la j se enganchan las sondas y sus masas
const NUD=[25,32,39],SEP=(NUD[1]-NUD[0])*PI.p/2,HIL=.0095,xN=i=>PI.x(NUD[i]);
const PLA=placaIns({k:'pla',mas(B){const y=PI.H;
 for(const [n,f,dx,dz] of[[0,'f',-.0003,.0004],[2,'f',.0004,.0003],[0,'j',.0003,-.0003],[1,'j',-.0002,-.0004],[2,'j',.0003,-.0005]])piHilo(B,[[xN(n),y-.004,PI.z(f)],[xN(n),y+.0066,PI.z(f)],[xN(n)+dx,y+HIL,PI.z(f)+dz]],PIHR,piHi,.002);
 // pinzas del generador: vienen de delante, a la izquierda
 EXI.r=coco(B,ciEje([xN(0),y+.0056,PI.z('f')],rdDi(-.62,.40)),'r',1);EXI.k=coco(B,ciEje([xN(2),y+.0056,PI.z('f')],rdDi(.10,.36)),'k',1);
 // sondas: vienen de atrás, enganchadas por la punta y apoyadas en la mesa por el resalte del mango
 [0,1].forEach(i=>{const h=y+.0062,t=Math.asin((h-.0088)/.0864),a=i?.05:-.07,s=sonda(B,ciEje([xN(i),h,PI.z('j')],[Math.sin(a)*Math.cos(t),-Math.sin(t),-Math.cos(a)*Math.cos(t)]),i?'b':'y',{l:-1,g:Math.PI/2});EXI['s'+i]=s;EXI['m'+i]=s.m});
 // sus masas, las dos en el mismo hilo, a distinta altura
 EXI.n1=coco(B,ciEje([xN(2),y+.0030,PI.z('j')],rdDi(Math.PI-.36,.20)),'k',.62);EXI.n0=coco(B,ciEje([xN(2),y+.0068,PI.z('j')],rdDi(Math.PI-1.18,.24)),'k',.62)}});
/* ----- el rincón del polímetro: dos hilos cortos, separados como las patillas, y en cada uno una pinza. pon([columna de su centro, fila de los hilos, fila del componente]): las pinzas salen hacia el lado en el que no está el componente ----- */
const ZON=(()=>{const g=new THREE.Group();PLA.g.add(g);const B=new Pieza(g,{mov:true}),y=PI.H;for(const s of[-1,1])piHilo(B,[[s*SEP,y-.004,0],[s*SEP,y+.0066,0],[s*(SEP+.0003),y+HIL,.0004]],PIHR,piHi,.002);B.done();return {g,B,x:0,zh:0,zc:0,pon([c,f,h]){this.x=PI.x(c);this.zc=PI.z(h);g.position.set(this.x,0,this.zh=PI.z(f));g.updateMatrixWorld(true)}}})();
const PZ={a:rdPinza('g',()=>cable('a')),b:rdPinza('g',()=>cable('b'))};
/* ----- los dos componentes: cada uno se saca y se vuelve a meter entero ----- */
const RES=new Resis(1);RES.pinta(0,1000);
const suelto=f=>{const g=new THREE.Group();PLA.g.add(g);const B=new Pieza(g,{mov:true});f(B);B.done();return {g,B,cur:{p:V3(),q:new THREE.Quaternion(),s:0},pon(P){this.cur=P;g.position.copy(P.p);g.quaternion.copy(P.q);g.updateMatrixWorld(true)}}};
const CR=suelto(B=>RES.pone(B,0,MX(),SEP,PI.H+.0036,PI.H-.004)),CL_=suelto(B=>piCho(B,'103',MX(),SEP,PI.H+.0030,PI.H-.004));
/* ----- la bifurcación del cable del generador, en la mesa ----- */
const BIF=apa('bif');{const B=BIF.B=new Pieza(BIF.g),q=cxBif(B,MX(0,.0056,0),1);EXI.be=q.e;EXI.br=q.r;EXI.bk=q.k;B.done()}
//@@FILE esq.js
/* ================= los cables ================= */
CLC.og=[COCV.g,sinAz(mat('#256f3d',.54,0,{grain:.000010,gs:.02,cloud:.28,scr:.16,dust:.03,id:'cxg'}))];
const HG=hazC(SC,{G:['k',110]},{r:.0023,k:10}),HS=hazC(SC,{S0:['k',90],S1:['k',90]},{r:.0018}),HP=hazC(SC,{R:['or',70],K:['on',70]},{r:.0014}),HM=hazC(SC,{M0:['k',80],M1:['k',70]},{r:.00095,k:7}),HR=haz(SC,{O:['s',170]},{r:.0032}),HN=haz(SC,{N:['n',170]},{r:.0017}),HO=hazC(SC,{a:['og',80],b:['og',80]},{r:.0016});
/* ================= la corriente (vista añadida) ================= */
const COP=corrientes(HP,['R','K'],{r:.0014}),HC={c:{}},CORC=corrientes(HC,['L1','L2','L3','L4'],{r:PIHR});for(const k in CORC.L){const m=CORC.L[k].m;m.fragmentShader=m.fragmentShader.replace('vec4(1.,.97,.80,a*uA)','vec4(1.,.60,.06,min(1.,a*uA*1.3))');m.uniforms.uE.value=.00030} // en las patillas, de metal claro, el destello va en naranja
/* ================= el campo magnético de la bobina (vista añadida) ================= */
// El eje de la bobina es vertical y el campo es igual todo alrededor: se dibuja el corte que se ve de frente. Las líneas salen por arriba, la rodean y entran por abajo; al cambiar el sentido de la corriente, al revés. CAB.pon(s, a): s, de −1 a 1; a, desde dónde se mira
const CAB=(()=>{const G=new THREE.Group();CL_.g.add(G);const mt=d=>new THREE.MeshBasicMaterial({color:lin(LB_COL),transparent:true,opacity:0,depthTest:d,depthWrite:false,toneMapped:false}),m=mt(true),m0=mt(false),L=[],yc=PI.H+.0082; // lo que tapan la bobina y la placa se ve, pero tenue
 for(const [R,h,r0] of[[.0076,.0086,.0009],[.0140,.0128,.0020]])for(const k of[-1,1]){const P=[];for(let i=0;i<26;i++){const t=i/26*2*Math.PI;P.push([k*(r0+R/2*(1-Math.cos(t))),yc-h*Math.sin(t),0])}for(const q of[m0,m])L.push(lineaB(G,P,{cerrada:true,r:.00042,n:80,flechas:[.5],m:q}))}
 G.visible=false;let sg=0;return {G,m,pon(s,a){const v=Math.abs(s);G.visible=v>.03;G.rotation.y=a;m.opacity=.10+.85*v;m0.opacity=.05+.22*v;const q=s<0?-1:1;if(q!==sg){sg=q;for(const l of L)l.sen(q)}},no(){G.visible=false}}})();
/* ================= lo que se mueve ================= */
mueven();

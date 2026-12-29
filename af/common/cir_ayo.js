/* ================= la ayuda: osciloscopio, generador, sondas y pinzas ================= */
// Dónde está cada parte. Va detrás de cir_ayt.js, que explica el formato
/* ----- el osciloscopio digital. o(): su estado ----- */
function ayOsc(O,o,A,T,p={}){AYP.osc=Object.assign({gr:1,n:'Osciloscopio',t:'Osciloscopio',m:()=>mul(O.W,O.F0),B:()=>[O.g]},ayTx(A));
 const K={};for(const [k,x,y] of DO.K)K[k]=[x,y];const ru=(k,t,v,de)=>({r:ayR(...K[k],7.6,14),t,v,de}),B={};for(const [k,x,y,w,h] of DO.B)B[k]=[x,y,w,h];const te=(k,t,v,de=AYG('o.'+k))=>({b:ayC(...B[k],2.8,-1),t,v,de}),[a,b,c,d]=DO.L,on=()=>!O.off,es=i=>()=>on()?osVx(o().c[i].v)+'/div':'';
 ayPon('osc',{pan:{b:[a,b,-5,c,d,0],t:'Pantalla'},v0:ru('v0','Escala vertical de CH1',es(0)),v1:ru('v1','Escala vertical de CH2',es(1)),y0:ru('y0','Posición vertical de CH1'),y1:ru('y1','Posición vertical de CH2'),
  hs:ru('hs','Escala horizontal',()=>on()?osTx(o().t)+'/div':''),hp:ru('hp','Posición horizontal'),hor:te('hor','Centrar la onda'),tl:ru('tl','Nivel de disparo',undefined,AYG('o.tl')),m:ru('m','Rueda multifunción',undefined,AYG('o.m')),
  auto:te('auto','Ajuste automático'),run:te('run','Marcha y parada'),cur:te('cur','Cursores'),med:te('med','Medidas'),adq:te('adq','Adquirir'),c0:te('c0','Tecla del canal 1',undefined,null),c1:te('c1','Tecla del canal 2',undefined,null),tme:te('tme','Menú del disparo'),for:te('for','Forzar el disparo'),
  util:te('util','',undefined,AYG('o.util',0)),mat:te('mat'),cop:te('cop','',undefined,AYG('o.cop',0)),on:{b:ayC(24.8,13.3,18.4,10,4,-3),de:AYG('o.on')},usb:{b:[64,11,-9.4,78.6,18.2,1],de:AYG('o.usb',0)},
  sk:{b:ayC(190.4,(DO.sk[0]+DO.sk[4])/2,13,DO.sk[0]-DO.sk[4]+8,2.2,-1),t:'Teclas del menú'},ch1:{r:ayR(...DO.ch[0],11.4,p.li1?6:52,-6),t:'Entrada del canal 1'},ch2:{r:ayR(...DO.ch[1],11.4,p.li2?6:52,-6),t:'Entrada del canal 2'},cal:{b:[288.5,4,0,299,20.4,6],t:'Salida para probar la sonda',de:AYG('o.cal',0)}},T)}
/* ----- el generador. g(): su estado ----- */
function ayGen(O,g,A,T){AYP.gen=Object.assign({gr:1,n:'Generador de señales',t:'Generador de señales',m:()=>mul(O.W,O.F0),B:()=>[O.g]},ayTx(A));const B={},[a,b,c,d]=GD.L,z=GD.zp*1000,on=()=>!O.off;for(const [k,x,y] of GD.B)B[k]=[x,y,9.4,7.2];
 const te=(k,t,v,de)=>({b:ayC(...B[k],2.4,z),t,v,de}),co=v=>String(v).replace('.',',').replace('-','−'),L={
  pan:{b:[a,b,z-3,c,d,z+.6],v:()=>on()?co(+(g().f>=1000?g().f/1000:g().f).toPrecision(4))+(g().f>=1000?' kHz':' Hz'):'',t:'Pantalla del generador'},k:{r:ayR(...GD.K,11.8,16,z),t:'Rueda'},
  sk:{b:ayC(95.8,(GD.sk[0]+GD.sk[4])/2,12,GD.sk[0]-GD.sk[4]+7,2.8,z),t:'Teclas del menú'},onda:te('onda','Forma de la onda',()=>on()?GDW[g().w]:''),fle:{b:ayC((B.izq[0]+B.der[0])/2,B.izq[1],22,7.2,2.4,z),t:'Flechas'},
  c0:te('c0','Tecla de la salida'),ch1:{r:ayR(...GD.ch[1],8.6,64,z),t:'Salida de la señal'},mod:te('mod','',undefined,AYG('d.mod',0)),sis:te('sis','',undefined,AYG('d.sis',0)),med:te('med','',undefined,AYG('d.med',0)),ok:te('ok','',undefined,AYG('d.ok')),
  c1:{zs:[{b:ayC(...B.c1,2.4,z)},{r:ayR(...GD.ch[2],8.6,16,z)}],de:AYG('d.c2',0)},ent:{r:ayR(...GD.ch[0],8.6,16,z),de:AYG('d.ent',0)},on:{r:ayR(...GD.PW,6.6,8,z-2),de:AYG('d.on')},
  atr:{zs:[[136.5,11.6,157.5,22.4,3],[117,11.2,129,22.8,3],[97.2,10.6,108.8,24.2,32]].map(([x0,y0,x1,y1,f])=>({b:[x0,y0,-GD.D*1000-f,x1,y1,-GD.D*1000+1.5]})),de:AYD('Conectores de detrás','Connectors at the back','La toma de 5 V, con la que funciona; un USB, para manejarlo desde un ordenador, y otro con señales digitales, TTL.','The 5 V inlet it runs on; a USB port, to control it from a computer, and another connector with digital signals, TTL.')}};
 // las cinco teclas que eligen lo que cambia la rueda, una a una; en el hueco que queda entre ellas, lo que dice la práctica de todas
 GD.sk.forEach((y,i)=>{L['s'+i]={b:ayC(95.8,y,10.6,6.4,2.8,z),de:AYG('d.s'+i,i<2?1:0)}});ayPon('gen',L,T)}
/* ----- piezas alargadas: marco con el origen en la punta y el eje z hacia el cable. O: el aparato en el que están dibujadas; e: la salida de su cable (EXI); l: lo que miden, de la punta a esa salida (m) ----- */
const ayEj=(O,e,l)=>{let M=null;return ()=>mul(O.W,M||(M=ciEje(e.p.clone().addScaledVector(e.d,-l).toArray(),e.d.toArray())))};
// una sonda, con su conmutador. id: su clave
function aySon(id,O,e,A,T){AYP[id]=Object.assign({m:ayEj(O,e,SOL-.0004),B:()=>[O.B],z:[[-1.6,45,5.2],[45,53,9.4],[53,84.6,6.8],[84.6,126,9.2],[126,158,4.4]]},ayTx(A));ayPon(id,{x:{b:[-3.4,5,91.6,3.4,9,104.6],mi:1.5,t:'Conmutador × 1 y × 10'}},T)}
// una pinza de cocodrilo dibujada en otro cuerpo. k: su tamaño
const ayPi=(id,O,e,k,A)=>{AYP[id]=Object.assign({m:ayEj(O,e,.0495*k),B:()=>[O.B],z:[[-2*k,12*k,3.4*k],[12*k,51*k,5.6*k]]},ayTx(A))};

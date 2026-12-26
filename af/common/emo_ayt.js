/* ================= la ayuda: dónde está cada parte de los aparatos de este bloque ================= */
// El botón, el aro y el recuadro son los comunes (tfe_ayu.js). Los textos los pone cada práctica en su ayu.js y empiezan por el papel que tiene ahí cada cosa; aquí solo están los sitios, en milímetros del frente de cada aparato (x, a la derecha; y, hacia arriba; z, hacia fuera)
const ayEn=f=>()=>({matrixWorld:f()}), // un marco que no es el de ninguna pieza
 ayR=(e,x,y,w,h,z1=4,z0=-1)=>zCaja((x-w/2)/1e3,(x+w/2)/1e3,(y-h/2)/1e3,(y+h/2)/1e3,z0/1e3,z1/1e3,e),
 ayO=(e,x,y,r,z1=4,z0=-1)=>zCil('z',z0/1e3,z1/1e3,r/1e3,x/1e3,y/1e3,e),
 ayF=t=>'<span style="white-space:nowrap">'+t+'</span>', // una fórmula entera, en un solo renglón
 ayS=(s,n)=>'<i>'+s+'</i>'+(n!==undefined?'<sub>'+n+'</sub>':''),
 // el aparato entero, k. Con i, d es una lista: lo que se dice de él depende de cómo está el montaje (la parte de la práctica, casi siempre)
 ayAp=(AP,L,k,q)=>{AP[k]=q;if(q.i)L[k]=Object.assign({},q,{a:k,gen:true,t:q.n,n:0})},
 // varios cables de un haz, como una sola cosa: el circuito entero
 ayCa=(H,...K)=>({p:H.B,tr:()=>K.map(k=>H.c[k].getPointAt(.5).toArray())});
// Polímetro O. ap: lo que se dice de él (n, d, i). sel: su selector; cn: sus dos bornes en uso
function ayPol(AP,L,O,ap,o={}){const k=O.k,e=ayEn(()=>O.M);ayAp(AP,L,k,Object.assign({p:[O.g]},ap));
 if(o.sel)L[k+'_s']=Object.assign({a:k,z:ayO(e,PO.cx*1e3,PO.cy*1e3,36,16),t:'Selector',v:()=>{const q=podP(O.pos);return q?q.lab.replace(/([nµmkM])?$/,' $1')+q.sy:''}},o.sel);
 if(o.cn)L[k+'_c']=Object.assign({a:k,z:Object.keys(O.cl).map(j=>ayR(e,PO.J[j]*1e3,PO.ys*1e3,17,17,34))},o.cn)}
// Fuente universal O (emo_fue.js). q: {ap, el aparato; V y A, los mandos de la continua; con, toda la parte de continua; cs, sus bornes; ac, el puente de la alterna; as, los bornes de la alterna; dis, su protección}
function ayFue(AP,L,O,q){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),m=v=>v.map(x=>x*1e3),z=(p,r,z1)=>ayO(e,...m(p),r,z1),pon=(j,Z)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k,z:Z},q[j])};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('V',z(FF.V,22,20));pon('A',z(FF.A,22,20));pon('con',ayR(e,-50.7,70,97,90,34));pon('cs',[ayR(e,FF.p[0]*1e3,FF.p[1]*1e3,17,17,34),ayR(e,FF.n[0]*1e3,FF.n[1]*1e3,17,17,34)]);pon('ac',z(FF.ac,30,26));pon('as',[ayR(e,FF.a[0]*1e3,FF.a[1]*1e3,17,17,34),ayR(e,FF.b[0]*1e3,FF.b[1]*1e3,17,17,34)]);pon('dis',z(FF.dis,7.6,14))}
// Fuente de dos agujas O (emo_gw.js). q: {ap; V, los dos mandos de la tensión; A, los dos de la corriente; ag, las agujas; sw, el pulsador; bo, sus bornes en uso}
function ayGW(AP,L,O,q){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),P=(j,...a)=>ayO(e,GW[j][0]*1e3,GW[j][1]*1e3,...a),pon=(j,Z)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k,z:Z},q[j])};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('V',[P('V',10.5,20),P('Vf',10.5,20)]);pon('A',[P('A',10.5,20),P('Af',10.5,20)]);pon('ag',ayR(e,0,109,114,40,6));pon('sw',ayR(e,GW.sw[0]*1e3,GW.sw[1]*1e3,40,20,8));pon('bo',['p','n'].map(j=>P(j,8,44)))}
// lo que se dice al encender la ayuda, con el ratón y con el dedo: primero, de qué va el montaje
const ayIni=t=>['Pon el ratón sobre un aparato, una de sus piezas o un cable','Toca un aparato, una de sus piezas o un cable'].map(s=>t+' '+s+' y verás qué papel tiene en la práctica.');
// Osciloscopio de sobremesa O (emo_osc.js); los sitios, en milímetros desde la esquina de abajo a la izquierda. q: {ap, pan, T, V, X, Y, niv, e1}
function ayOsc(AP,L,O,q){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),P=([x,y],r,z1)=>ayO(e,x-OX.W*500,y,r,z1),pon=(j,Z,p)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k,z:Z},p?{p:[k,p]}:{},q[j])};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('pan',ayR(e,OX.sx*1e3,OX.sy*1e3,OX.sw*1e3,OX.sh*1e3,3,-14),'pan');pon('T',P(OX.T,19,22),'oT');pon('V',P(OX.V[0],15,26),'oV');pon('X',P(OX.X,9,18),'oX');pon('Y',P(OX.Y[0],9,18),'oY');pon('niv',P([255,99.5],8,18));pon('e1',ayR(e,OX.ch[0][0]-OX.W*500,OX.ch[0][1],30,34,80))}
// Generador de funciones O (emo_gen.js). q: {ap; fr, los dos mandos de la frecuencia; on, la forma de la onda; am, la amplitud; sal, la salida}
function ayGen(AP,L,O,q){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),x=j=>GF[j][0]-CPQ.w*500,y=j=>GF[j][1]+CPQ.ib*1e3,P=(j,r)=>ayO(e,x(j),y(j),r,22),pon=(j,Z,p)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k,z:Z},p?{p:[k,...p]}:{},q[j])};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('fr',[P('mu',21.5),P('fr',20.5)],['gM','gR']);pon('on',P('on',21.5),['gS']);pon('am',P('am',19),['gA']);pon('sal',ayR(e,(x('bn')+x('m'))/2,y('bn'),67,22,40))}
// Fuente regulada O, de 0 a 12 V (emo_f12.js). q: {ap; V y A, sus mandos; bo, los bornes de la continua; ac, las tomas de alterna; sw, el interruptor}
function ayF12(AP,L,O,q,K={V:'vV',A:'vA'}){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),pon=(j,Z,p)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k,z:Z},p?{p:[k,p]}:{},q[j])};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('V',ayO(e,F12.V[0]*1e3,F12.V[1]*1e3,24.5,22),K.V);pon('A',ayO(e,F12.A[0]*1e3,F12.A[1]*1e3,24.5,22),K.A);pon('bo',['p','n'].map(j=>ayR(e,F12[j][0]*1e3,F12[j][1]*1e3,17,17,70)));pon('ac',ayR(e,-58,37.5,46,38,6));pon('sw',ayO(e,F12.sw[0]*1e3,F12.sw[1]*1e3,10,14))}
// Amplificador de medida O (emo_amp.js); los sitios, en milímetros del panel. q: {ap; bo, el botón blanco; mo, ze, ga y tc, sus mandos; sal, la salida; ent, la entrada}
function ayAmp(AP,L,O,q){const k=O.k,e=ayEn(()=>mul(O.W,O.F)),x=v=>v-CPQ.w*500,y=v=>v+CPQ.ib*1e3,P=(j,r)=>ayO(e,x(AM[j][0]),y(AM[j][1]),r,22),pon=(j,Z,p)=>{if(q[j])L[k+'_'+j]=Object.assign({a:k},p?{p:[k,p]}:{},q[j],{z:Z})};ayAp(AP,L,k,Object.assign({p:[O.g]},q.ap));
 pon('bo',P('bo',9),'abo');pon('mo',P('mo',18),'aM');pon('ze',P('ze',17),'aZ');pon('ga',P('ga',22),'aA');pon('tc',P('tc',20),'aT');pon('sal',ayR(e,x((AM.oa[0]+AM.ob[0])/2),y(AM.oa[1]),38,18,40));if(q.ent)pon('ent',q.ent.z?q.ent.z(e,x,y):ayR(e,x((AM.ia[0]+AM.ib[0])/2),y(AM.ia[1]),40,18,40))}
// Las hojas de papel de la mesa (hoja(), de amp_hoj.js): el recuadro no las cuenta como montaje, pero si puede no las tapa. k: cuánto le cuesta taparla en la vista general (0.3; menos, donde por no taparla taparía un aparato). De cerca, la hoja es lo que se mira, y no se tapa
const AYH=[],ayHoja=(O,k=.3)=>{AYH.push(O);O.peso=k;O.g.traverse(q=>{q.userData.papel=true})},ayTap=r=>{let c=0;for(const O of AYH){let a=1e9,b=-1e9,d=1e9,e=-1e9;for(const s of[-1,1])for(const t of[-1,1]){const v=hacia(O.W,s*O.w/2,0,t*O.h/2).project(CAM),x=(v.x+1)/2*box.clientWidth,y=(1-v.y)/2*box.clientHeight;a=Math.min(a,x);b=Math.max(b,x);d=Math.min(d,y);e=Math.max(e,y)}const u=Math.min(b,r[0]+r[2])-Math.max(a,r[0]),v=Math.min(e,r[1]+r[3])-Math.max(d,r[1]);if(u>0&&v>0){const f=u*v/((b-a)*(e-d));c+=zb&&zb.key==='ho'&&dclCerca()?f>.002?.4+1.5*f:0:O.peso*f}}return c};
// La ayuda, con los textos tal como tienen que quedar: una fórmula, o un número y su unidad, no se parten al final de un renglón
function ayPon(o){const U='kV|V|mA|µA|A|mT|mN|cm|mm|µm|nF|pF|µF|mH|kΩ|MΩ|Ω|kHz|Hz|s|%',R=new RegExp('(\\d) (?=(?:'+U+')(?![a-zñáéíóúA-Z]))','g'),f=t=>typeof t==='string'?t.replace(/ ([=≃+−]) /g,'\u00a0$1\u00a0').replace(R,'$1\u00a0').replace(/<\/sub> (?=<i>)/g,'</sub>\u00a0'):Array.isArray(t)?t.map(f):t;
 for(const G of[o.AP,o.L])for(const k in G)if(G[k].d)G[k].d=f(G[k].d);if(o.ini)o.ini=f(o.ini);ayuda(o)}

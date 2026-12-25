/* ================= la ayuda: dónde está cada parte de los aparatos de este bloque ================= */
// El botón, el aro y el recuadro son los comunes (tfe_ayu.js). Los textos los pone cada práctica en su ayu.js y empiezan por el papel que tiene ahí cada cosa; aquí solo están los sitios, en milímetros del frente de cada aparato (x, a la derecha; y, hacia arriba; z, hacia fuera)
const ayEn=f=>()=>({matrixWorld:f()}), // un marco que no es el de ninguna pieza
 ayR=(e,x,y,w,h,z1=4,z0=-1)=>zCaja((x-w/2)/1e3,(x+w/2)/1e3,(y-h/2)/1e3,(y+h/2)/1e3,z0/1e3,z1/1e3,e),
 ayO=(e,x,y,r,z1=4,z0=-1)=>zCil('z',z0/1e3,z1/1e3,r/1e3,x/1e3,y/1e3,e),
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

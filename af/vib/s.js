/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// El hilo pulsado: su frecuencia es la que mide el contador, y los armónicos impares, que se apagan antes, le dan el timbre. Si se cambia la tensión mientras suena, el tono sube o baja. A cámara lenta vibra tan despacio que no se oye
const NA=11,pHi=V3(0,YC,0),pOs=V3(-.30,.22,-.25),pC=i=>()=>CUN[i].g.position,tHi=SON.tonos(pHi,NA,{sf:.03,s:.010}),NC=16,tAl=SON.tonos(V3(COX+.08,YA+.13,AMZ),NC,{sf:.03,s:.008});
// El altavoz del contador, si se enciende con su tecla: un chasquido por vibración. Son armónicos seguidos de la frecuencia, sin los más graves, que un altavoz tan pequeño no da
let gA=[],A0=0,pP=9,vT=0;
function sonar(dt){const h=S.h,d=LAB.d[h],T=Math.max(1,D.T*LAB.k),l=lon(),lenta=AUGON&&!WIN;
 if(D.tp<pP-1e-9&&D.A>0){A0=D.A;const p=.5+(Math.random()-.5)*.05;gA=[];for(let n=1;n<=NA;n++)gA.push(Math.abs(Math.sin(n*Math.PI*p))/Math.pow(n,.85));if(!lenta)SON.golpe('dedo',{v:.20,pos:pHi})}pP=D.tp;
 const on=!lenta&&D.A>1e-4&&A0>0,B=Math.PI**3*HIL[h].E*d**4/(64*T*l*l),f1=fvib(),q=[];
 for(let n=1;n<=NA;n++)q.push(on?[n*f1*Math.sqrt((1+B*n*n)/(1+B)),.085*gA[n-1]*Math.pow(Math.min(1,D.A/A0),1+.16*(n*n-1)/(1+.05*n*n))*Math.min(1,A0/.008)]:null);tHi.set(q);
 const al=S.c.on&&S.c.al&&S.c.fn>0&&!S.c.ho&&!lenta&&hay()&&D.A*Math.min(gan(),4)>.00035;tAl.set(Array.from({length:NC},(_,i)=>al?[(i+3)*fvib(),.011/Math.sqrt(1+i/5)]:null));
 if(cam('td',S.td))SON.golpe('dial',{v:.26,pos:pOs});if(cam('vd',S.vd))SON.golpe('dial',{v:.26,r:1.06,pos:pOs});
 if(cam('clic',D.clic||0))SON.golpe('boton',{v:.22,pos:pHi}); // un pulsador, un conmutador o un interruptor
 if(cam('hi',h))SON.golpe('capsula',{v:.12,r:1.2,pos:pC(1)})}

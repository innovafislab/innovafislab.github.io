/* ================= el montaje de la ficha ================= */
// El generador alimenta a la vez el hilo del puente y, en serie, la impedancia desconocida y la conocida, enchufadas en la caja de conexiones. Los auriculares van del punto en que se unen las dos al cursor del hilo
const GEN=generador({k:'gen',cl:{s:['r',-66],m:['b',-50]}}),PTH=puenteHilo('pue',{cl:{i:['r',40],d:['b',140]}}),CUR=cursorP('cur');
// nudos de la caja: a, el de la izquierda; b, el de la derecha; en el centro, detrás, el punto de unión de las dos impedancias, y delante, el del cursor
const CAJ=cajaN('caj',{cl:{ga:[0,-1,-1,1,'r',135],pa:[0,-1,-1,0,'r',198],gb:[2,1,-1,1,'b',128],pb:[2,1,-1,0,'b',-42],ha:[1,1,-1,0,'k',4],hb:[1,1,1,0,'k',14],cu:[1,1,1,1,'y',-150]}});
/* ----- auriculares, con su cable y su adaptador: todo en el marco de la caja ----- */
const AUP=[.352,-.100],AUR=apa('aur');{const B=AUR.B=new Cuerpo(AUR.g),z=adaptadorA(B,CAJ.cl.ha,CAJ.cl.hb,{p:V3(.0900,.0900,-.0030),d:V3(.70,-.70,.10)},[.150,.0230,0],[[.1190,.0480,.0050],[.1300,.0110,.0170]]),h=auricularesA(B,MX(AUP[0],0,AUP[1])),y0=h.p.y,
 c=new THREE.CatmullRomCurve3([[h.p.x,h.p.z],[h.p.x+.0010,h.p.z+.0200],[h.p.x+.0100,h.p.z+.0400],[h.p.x+.0330,h.p.z+.0505],[.4460,.0060],[.4610,.0130],[.4670,.0250],[.4590,.0370],[.4400,.0415],[.4000,.0420],[.3500,.0420],[.3000,.0420],[.2700,.0410],[.2560,.0350],[.2450,.0262],[z.p.x,z.p.z]].map(q=>V3(q[0],0,q[1])),false,'centripetal'),L=c.getLength(),r=.0019;
 const alt=s=>{const e=.0900,u=Math.min(1,s/e),a=y0*(2*u*u*u-3*u*u+1)+.225*e*(u*u*u-2*u*u+u)+(r+.0002)*(3*u*u-2*u*u*u);return a+(.0056-r)*sst(L-.034,L-.006,s)};B.add(rizado(c,r,.0060,.0044,L-.224,L-.052,alt),M.cab);B.done();AUR.cen=()=>hacia(AUR.W,AUP[0],.035,AUP[1]-.040)}
/* ----- lo que se mide: la primera de cada lista es la conocida ----- */
const CRE=[{l:'R',t:'1 kΩ',b:[1,0,2]},{l:'R',i:1,b:[4,7,1]},{l:'R',i:2,b:[1,5,2]},{l:'R',i:3,b:[2,2,2]}].map((q,i)=>capSuelta('re'+i,q)),CCO=[{l:'C',t:'1 nF',k:'102'},{l:'C',i:1,k:'471'},{l:'C',i:2,k:'222'},{l:'C',i:3,k:'472'}].map((q,i)=>capSuelta('co'+i,q));
const BOB=[{n:600,r:['15 mH','6 Ω'],t:['Referencia','15 mH    6 Ω']},{n:300,i:1,t:['300 espiras','']},{n:600,i:2,t:['600 espiras','']},{n:1200,i:3,t:['1200 espiras','']}].map((q,i)=>bobinaS('bo'+i,q));
/* ----- clavijas negras de las bobinas: cuatro en la caja y cuatro en los bornes ----- */
const suelta=(k,c)=>{const O=apa(k);O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),c,0);espiga(O.B,MX(0,0,0));O.B.done();O.cab=()=>O.sal(O.e);return O},KCA=[0,1,2,3].map(()=>suelta('kca','k')),KBO=[0,1,2,3].map(()=>suelta('kbo','k'));
/* ================= los cables ================= */
// G1 y G2, del generador a la caja; P1 y P2, de la caja a los dos extremos del hilo; Y1, de la caja al cursor; K1 a K4, de la caja a las bobinas
// Van en tres haces, porque su luz se calcula de otra manera: los que nunca cambian, el del cursor, que se mueve con él, y los de las bobinas, que cambian de vez en cuando. HTO.c: las curvas de todos
const HZ=haz(SC,{G1:['r'],G2:['b',110],P1:['r',130],P2:['b',130]}),HY=haz(SC,{Y1:['y',150]}),HK=haz(SC,{K1:['k',70],K2:['k',70],K3:['k',70],K4:['k',70]}),HTO={c:{}},HR=haz(SC,{M1:['n',110]},{r:.0032}),COR=corrientes(HTO,['G1','G2','P1','P2','Y1','K1','K2','K3','K4']);
// el hilo, a los dos lados del cursor
const HHI={c:{}},COH=corrientes(HHI,['i','d'],{r:.0011});
/* ================= la hoja con el esquema, pegada a la mesa (lo que lleva impreso, en esq.js) ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:5.2,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x)}}});HOJA.g.userData.noFit=true; // no cuenta para el encuadre: ocupa el hueco que dejan los demás
/* ================= lo que se mueve ================= */
mueven(CUR.g,CUR.q,HY.B.g);
const FIJA=()=>[...KCA,...KBO,...CRE,...CCO].map(o=>o.g); // lo que se lleva de un sitio a otro (emo_des.js)

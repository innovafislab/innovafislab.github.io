/* ================= fuente variable de alterna y continua (prácticas de Cuántica) ================= */
// Caja índigo de 230 × 168 × 236 mm, de pie sobre sus cuatro patas; frente medido en las fotos del laboratorio. Un solo mando con dos escalas: por fuera, los voltios de alterna del par negro; por dentro, los de continua del par rojo y azul; hasta 5 A, con su disyuntor. A la derecha, alterna fija de 6 y 12 V, cada una con el suyo
const TR={W:.230,H:.168,D:.236,Y:.0120},TSK={dp:[-79,42.6],dn:[-79,23.4],a1:[-53.5,42.6],a2:[-53.5,23.4],f3:[48,43],f4:[74,43],f5:[48,24],f6:[74,24],pe:[-3.2,23.7]},TBR=[-65.5,72.5],TBF=[[48.5,72.8],[74.1,72.8]],TMA=[-1.6,99.6],trM=MX(0,TR.Y,0),trX=(x,y,z=0)=>mul(trM,MX(mm(x),mm(y),CUZ+z));
// ángulo del mando (grados desde arriba) para v voltios de alterna, y al revés. Las rayas están donde las tiene el aparato; la escala acaba en 15 V y el mando llega un poco más allá
const TRA=v=>v<1?-165+39*v:-145.5+19.5*v,TRV=a=>a<-126?(a+165)/39:(a+145.5)/19.5;
function transIN(par,id='tr'){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B,M:trM,sk:k=>trX(...TSK[k])},{W,H,D}=TR;B.push(trM);cajaIN(B,W,H,D);O.red=espaldaIN(B,W,H,D,RIG,['Fuente de alimentación','variable','230 V ~'],'e'+id,{par:g,F:trM,fus:-1});
 for(const k in TSK)if(k!=='pe')sockIN(B,MX(mm(TSK[k][0]),mm(TSK[k][1]),CUZ),k==='dp'?CU.roj:k==='dn'?M.blu:CU.neg);
 {const m=MX(mm(TSK.pe[0]),mm(TSK.pe[1]),CUZ);B.add(ring(.0043,.0060,-.0004,.0012,.0004,30),M.yel,mul(m,AZ)).add(ring(.0021,.0034,-.0004,.0004,.0002,22),M.gre,mul(m,AZ)).add(cyl(.0045,-.0006,.00012,.0001,24),M.blk2,mul(m,AZ))}
 // fusibles automáticos: casquillo negro con su botón; los tres se hunden al pulsarlos. El interruptor está detrás
 const cas=[[0,-.0002],[.0076,-.0002],[.0076,.0022],[.0066,.0034],[.0050,.0036],[.0048,.0030],[0,.0030]];for(const p of[TBR,...TBF])B.add(lathe(cas,.0006,38),CU.neg,mul(MX(mm(p[0]),mm(p[1]),CUZ),AZ));
 // patas
 for(const s of[-1,1])for(const z of[-.0230,-D+.0250])B.add(lathe([[0,-TR.Y+.0002],[.0095,-TR.Y+.0002],[.0110,-TR.Y+.0020],[.0110,.0010],[0,.0010]],.0010,30),M.gom,MX(s*(W/2-.0240),0,z));
 cuRot(B,.216,.154,8,(x,w,h)=>{const T='#22262b',X=v=>w/2+v,Y=v=>h-(v-7),t=(s,a,b,z,al='center',q=600)=>{x.fillStyle=T;cuT(x,s,X(a),Y(b),z,al,q)},[cx,cy]=TMA,R=34;
  inR(x,X(-92.5),Y(84),51.8,70.5,1.6);inR(x,X(35.5),Y(84.5),52,70,1.6);x.beginPath();x.moveTo(X(-41),Y(53.2));x.lineTo(X(-7),Y(53.2));x.lineTo(X(-7),Y(90));x.lineTo(X(1.8),Y(90));x.lineTo(X(1.8),Y(47));x.quadraticCurveTo(X(1.8),Y(44.5),X(-.7),Y(44.5));x.lineTo(X(-41),Y(44.5));x.closePath();x.fill();inC(x,X(cx),Y(cy),21.4);
  t('Fuente de alimentación',-96,153.4,5.6,'left',700);t('Encendido',-65,107,4);
  // las dos escalas del mando: rayas hacia fuera, alterna; hacia dentro, continua
  x.strokeStyle=T;const ra=(a,r0,r1,l)=>{const s=Math.sin(a*DEG),c=-Math.cos(a*DEG);x.lineWidth=l;x.beginPath();x.moveTo(X(cx)+r0*s,Y(cy)+r0*c);x.lineTo(X(cx)+r1*s,Y(cy)+r1*c);x.stroke()},ro=(s,a,r,z)=>t(s,cx+r*Math.sin(a*DEG),cy+r*Math.cos(a*DEG)-z*.36,z);
  x.lineWidth=.85;x.beginPath();x.arc(X(cx),Y(cy),R,-255*DEG,77*DEG);x.stroke();for(const a of[-165,167])ra(a,R-3,R+4,1.3);
  for(let v=1;v<=15;v++)ra(TRA(v),R,R+(v%5?2.6:4),v%5?.6:1.2);for(let v=1;v<=12;v++)ra(-112.3+20.85*v,R,R-(v%5?2.4:3.8),v%5?.6:1.2);
  ro('0',-161.5,43.6,4.6);ro('5',-50,41.8,4.6);ro('10',51.5,43.4,4.6);ro('15',148,41.4,4.6);t('V ∼',cx+10.6,58.4,4.4);ro('5',-8,26.6,4.4);ro('10',95.4,25.6,4.4);t('0',-8,73.6,4.4);t('V ⎓',5.4,73.6,4.2);
  t('0…12 V ⎓',-79,59.2,4.2);t('5 A',-79,53.2,4.2);t('0…15 V ∼',-53.4,59.2,4.2);t('5 A',-53.4,53.2,4.2);t('+',-89.4,41,5.4);t('−',-89.4,21.8,5.4);t('CC',-88.4,31.6,4);t('CA',-44.6,31.6,4);
  t('6 V ∼',48.4,59.4,4.2);t('máx. 6 A',48.4,53.4,4.2);t('12 V ∼',74.2,59.4,4.2);t('máx. 6 A',74.2,53.4,4.2);t('CA',61,32,4);x.lineWidth=.8;x.beginPath();x.moveTo(X(54),Y(24));x.lineTo(X(68),Y(24));x.stroke();masaS(x,X(TSK.pe[0]),Y(14),1.2);
  x.fillStyle='#17191c';x.beginPath();x.arc(X(cx+10.4),Y(cy+18.2),1.7,0,7);x.fill()},id,MX(0,H/2,CUZ+.0002));
 [O.btn,...O.fij]=[TBR,...TBF].map((p,i)=>{const o=new THREE.Group(),q=new THREE.Group();o.applyMatrix4(trX(...p));g.add(o);o.add(q);const b=new Body(q);b.add(cyl(.0042,.0010,.0098,.0007,26),CU.neg,AZ);if(i)b.add(rbox(.0024,.0024,.0004,.0001,.01),M.wht,MX(0,0,.0099));else capF(b,'6',.00985);b.done();return {g:q,B:b}});
 B.pop();B.done();
 O.led=[LEDO,LEDV].map(c=>{const b=new Body(g);ledAt(b,trX(-65,99.8),c,.0024);return b.done()});O.k=mandoIN(g,trX(...TMA),.0182,.0230);O.max=16;O.ang=v=>-TRA(v)*DEG;O.val=TRV;
 // on: encendida; sal: ha saltado el fusible automático de las salidas que se regulan, y su botón sale hacia fuera. El piloto sigue encendido: está antes de él
 O.pon=(on,sal)=>{O.red.pon(on);O.led[0].g.visible=!on;O.led[1].g.visible=!!on;O.btn.g.position.z=sal?.0034:0};O.pon(1,0);return O}

/* ================= fuente variable de alterna y continua (prácticas de Cuántica) ================= */
// Caja índigo de 230 × 168 × 236 mm, de pie sobre sus cuatro patas. Un solo mando: 0 a 15 V de alterna por un par de bornes y 0 a 12 V de continua por otro, hasta 5 A, con su disyuntor; a la derecha, alterna fija de 6 y 12 V
const TR={W:.230,H:.168,D:.236,Y:.0120},TSK={dp:[-77,49.5],dn:[-77,28],a1:[-50,49.5],a2:[-50,28],f1:[53,68],f2:[80,68],f3:[53,48],f4:[80,48],f5:[53,28],f6:[80,28],pe:[2,21]},TBR=[-63.5,75],TMA=[2,96],trM=MX(0,TR.Y,0),trX=(x,y,z=0)=>mul(trM,MX(mm(x),mm(y),CUZ+z));
function transIN(par,id='tr'){const g=new THREE.Group();par.add(g);const B=new Body(g),O={g,B,M:trM,sk:k=>trX(...TSK[k])},{W,H,D}=TR;B.push(trM);cajaIN(B,W,H,D);espaldaIN(B,W,H,D,-.066,.042,['Fuente de alimentación','230 V ~  50/60 Hz','Fusible  T 2 A','180 VA'],'e'+id);
 for(const k in TSK)if(k!=='pe')sockIN(B,MX(mm(TSK[k][0]),mm(TSK[k][1]),CUZ),k==='dp'?CU.roj:k==='dn'?M.blu:CU.neg);
 {const m=MX(mm(TSK.pe[0]),mm(TSK.pe[1]),CUZ);B.add(ring(.0043,.0060,-.0004,.0012,.0004,30),M.yel,mul(m,AZ)).add(ring(.0021,.0034,-.0004,.0004,.0002,22),M.gre,mul(m,AZ)).add(cyl(.0045,-.0006,.00012,.0001,24),M.blk2,mul(m,AZ))}
 // asa abatida en su hueco de la tapa, y patas
 B.add(cuTaco(.1500,.0012,.0330),M.blk2,MX(0,H-.0010,-.1130)).add(rbox(.1440,.0070,.0150,.0028,.030),CU.ant,MX(0,H-.0002,-.1130));for(const s of[-1,1]){B.add(rbox(.0060,.0060,.0280,.0020,.03),CU.ant,MX(s*.0700,H-.0002,-.1130));for(const z of[-.0230,-D+.0250])B.add(lathe([[0,-TR.Y+.0002],[.0095,-TR.Y+.0002],[.0110,-TR.Y+.0020],[.0110,.0010],[0,.0010]],.0010,30),M.gom,MX(s*(W/2-.0240),0,z))}
 cuRot(B,.216,.154,8,(x,w,h)=>{const X=v=>w/2+v,Y=v=>h-(v-7),t=(s,a,b,z,al='center',q=600)=>{x.fillStyle='#22262b';cuT(x,s,X(a),Y(b),z,al,q)},[cx,cy]=TMA,R=24;
  inR(x,X(-91),Y(85.5),55,72,2);inR(x,X(39),Y(85.5),55,72,2);inR(x,X(-37),Y(62),41,5.4,.1);inR(x,X(cx)-2.7,Y(80),5.4,23.4,.1);
  x.fillStyle=INC;x.beginPath();x.arc(X(cx),Y(cy),R-1.6,0,7);x.fill();x.fillStyle=x.strokeStyle='#22262b';
  t('Fuente de alimentación',-101,149,5.6,'left',700);t('Alterna y continua variables',-101,141.4,4.4,'left');t('Encendido',TBR[0],103.5,4);
  // escala del mando, en voltios de alterna
  x.lineWidth=.55;x.beginPath();x.arc(X(cx),Y(cy),R,-225*DEG,45*DEG);x.stroke();for(let i=0;i<=30;i++){const a=(-135+9*i)*DEG,s=Math.sin(a),c=-Math.cos(a),l=i%10?i%2?1.5:2.5:3.8;x.lineWidth=i%10?.42:.7;x.beginPath();x.moveTo(X(cx)+R*s,Y(cy)+R*c);x.lineTo(X(cx)+(R+l)*s,Y(cy)+(R+l)*c);x.stroke();if(i%10===0){const q=R+8.2+(i===30?1:0);cuT(x,String(i/2),X(cx)+q*s,Y(cy)+q*c+2,5.4)}}
  t('V ∼',cx+22,cy-32.5,4.6,'center',700);t('5 A',TBR[0]+12.5,TBR[1]-1.4,4,'left');
  t('0…12 V ⎓',-77,59.6,4);t('0…15 V ∼',-49,59.6,4);t('+',-87.4,51.6,6);t('−',-87.4,30,6);t('máx. 5 A',-63.5,16.4,4);
  t('6 V ∼',53,78.6,4);t('12 V ∼',80,78.6,4);t('máx. 6 A',66.5,16.4,4);x.lineWidth=.5;for(const a of[53,80]){x.beginPath();x.moveTo(X(a),Y(60.5));x.lineTo(X(a),Y(55.6));x.moveTo(X(a),Y(40.5));x.lineTo(X(a),Y(35.6));x.stroke()}masaS(x,X(TSK.pe[0]),Y(10.6),1.2)},id,MX(0,H/2,CUZ+.0002));
 O.btn=pulsaIN(g,B,MX(mm(TBR[0]),mm(TBR[1]),CUZ),trX(...TBR),CU.neg,false);B.pop();B.done();
 O.led=[LEDO,LEDV].map(c=>{const b=new Body(g);ledAt(b,trX(TBR[0],97),c,.0018);return b.done()});O.k=mandoIN(g,trX(...TMA),.0186,.0230);O.max=15;O.ang=v=>-(v/15*270-135)*DEG;
 // on: con tensión; sal: el disyuntor ha saltado (su botón sale hacia fuera)
 O.pon=(on,sal)=>{O.led[0].g.visible=!on;O.led[1].g.visible=!!on;O.btn.g.position.z=sal?.0034:0};O.pon(1,0);return O}

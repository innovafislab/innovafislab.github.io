/* ================= banco óptico con sus jinetes (prácticas de Cuántica) ================= */
// El del laboratorio, de 60 cm: perfil de aluminio anodizado en negro sobre dos vigas con sus tacos de goma, con la regla en el bisel de delante. El eje x va a lo largo del banco y su cero está en el centro; la cara de arriba queda a la altura BNT
const BNB=.040,BNT=.074,BNP=[[-42,0],[42,0],[42,4.6],[33.4,13.2],[31.4,13.2],[27,17.6],[27,30],[24,34],[13,34],[13,24],[-13,24],[-13,34],[-24,34],[-27,30],[-27,17.6],[-31.4,13.2],[-33.4,13.2],[-42,4.6]];
CU.anz=mat('#1b1c1f',.42,.26,{grain:.000016,gs:.018,cloud:.25,scr:.35,wear:.30,wcol:'#64676d',id:'anz'});CU.jin=mat('#2e2627',.52,.16,{grain:.000022,gs:.020,cloud:.25,scr:.30,wear:.35,wcol:'#8a7a78',id:'jin'});CU.ace=mat('#c3c8cc',.24,.92,{brush:1,cloud:.2,scr:.3,id:'ace'});
// contorno con las esquinas matadas (r, en mm)
const cuMata=(P,r)=>P.flatMap((b,i)=>{const a=P[(i+P.length-1)%P.length],c=P[(i+1)%P.length],t=u=>{const l=Math.hypot(u[0]-b[0],u[1]-b[1]),k=Math.min(r,l*.4)/l;return [b[0]+(u[0]-b[0])*k,b[1]+(u[1]-b[1])*k]};return [t(a),t(c)]});
const ejeX=(x,y,z=0)=>MX(x,y,z,0,Math.PI/2); // una pieza recortada en el plano (z, y) y con el grosor a lo largo de x
function bancoIN(B,L){const n=L*1000,X=x=>-L/2+x;B.add(cuExt(cuMata(BNP.map(p=>[-p[0],p[1]]).reverse(),.5),L,.0004,1,[],.024,30),CU.anz,ejeX(-L/2,BNB));
 // regla: milímetros en los dos bordes y los centímetros en medio
 cuRot(B,L-.0014,.0108,5,(x,w,h)=>{x.fillStyle='#e9ebe6';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#1b1e22';for(let i=1;i<n;i++){const u=i-.7,c=i%100===0,l=i%10===0?3.2:i%5===0?2.7:2;x.lineWidth=i%10===0?.3:.2;x.beginPath();x.moveTo(u,0);x.lineTo(u,c?h:l);if(!c){x.moveTo(u,h);x.lineTo(u,h-l)}x.stroke();if(i%10===0)cuT(x,String(i/10),c?u+.7:u,6.9,3.7,c?'left':'center')}},'reg'+n,mul(MX(0,BNB+.0089,.0377),MX(0,0,0,-Math.PI/4),MX(0,0,.0002)),.024);
 // vigas: las puntas, rebajadas; debajo, los tacos de goma
 for(const s of[-1,1]){const x=s*(L/2-.095),y=BNB-.0004;B.add(cuExt(cuMata([[-112,y*1000-25],[-108,y*1000-28],[108,y*1000-28],[112,y*1000-25],[112,y*1000-11],[84,y*1000],[-84,y*1000],[-112,y*1000-11]],.8),.0200,.0009,1,[],.018,30),CU.jin,ejeX(x-.0100,0));for(const z of[-1,1])B.add(lathe([[0,.0002],[.0098,.0002],[.0110,.0022],[.0110,.0086],[.0092,.0108],[.0050,.0112],[.0050,.0122],[0,.0122]],.0010,48,{mod:KN(24,.04),r0:.0100}),CU.neg,MX(x,0,z*.0960))}}
// jinete en x: la pieza que corre por el perfil, su raya junto a la regla, la columna en la que entra la varilla y el tornillo gris que la sujeta (hacia q: 1, a la derecha); por detrás, el pomo negro que lo fija al banco. ht: altura de la columna. Devuelve la altura de su borde de arriba
const JNW=.0360,JNZ=.0355;
function jineteIN(B,x,ht=.030,q=1){const o=[[-35.5,14.6],[-35.5,40],[-33,42.6],[33,42.6],[35.5,40],[35.5,14.6],[32,14.6],[27.6,19],[27.6,30.4],[24.4,34.5],[-24.4,34.5],[-27.6,30.4],[-27.6,19],[-32,14.6]].map(p=>[-p[0],p[1]]),y0=BNB+.0426,y1=y0+ht;
 B.add(cuExt(cuMata(o,.6),JNW,.0008,1,[],.013,30),CU.jin,ejeX(x-JNW/2,BNB)).add(rbox(.0007,.0085,.0003,.0001,.02),M.wht,MX(x,BNB+.0196,JNZ+.0001));
 B.add(lathe([[.0053,y0-.0004],[.0116,y0-.0004],[.0116,y1],[.0053,y1]],.0010,44,{cl:true,cell:.010}),CU.jin,MX(x,0,0)).add(cyl(.0052,y0,y0+.002,.0003,20),M.blk2,MX(x,0,0));
 const m=mul(MX(x,y1-.0100,0),MX(0,0,0,0,0,-q*Math.PI/2));B.add(cyl(.0024,.0108,.0200,.0003,14),M.nik,m).add(lathe([[0,.0180],[.0064,.0180],[.0064,.0278],[.0052,.0286],[0,.0286]],.0008,60,{mod:KN(20,.07),r0:.0058}),CU.gtr,m);
 const p=mul(MX(x,BNB+.0300,-JNZ),MX(0,0,0,-Math.PI/2));B.add(cyl(.0040,-.0005,.0050,.0003,14),M.nik,p).add(lathe([[0,.0040],[.0125,.0040],[.0125,.0160],[.0105,.0180],[0,.0180]],.0012,48,{mod:KN(24,.05),r0:.0117}),CU.neg,p);return y1}
CU.gtr=mat('#646966',.55,0,{grain:.00002,gs:.02,cloud:.2,id:'gtr'});

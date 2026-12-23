/* ================= banco óptico con sus jinetes (prácticas de Cuántica) ================= */
// Perfil de aluminio anodizado en negro, sobre dos pies, con la regla en el canto de delante. El eje x va a lo largo del banco y su cero está en el centro; la cara de arriba queda a la altura BNT
const BNB=.040,BNT=.074,BNP=[[-42,0],[42,0],[42,12],[31,12],[27,16],[27,30],[24,34],[13,34],[13,24],[-13,24],[-13,34],[-24,34],[-27,30],[-27,16],[-31,12],[-42,12]];
CU.anz=mat('#1d1f23',.40,.30,{grain:.000016,gs:.018,cloud:.25,scr:.35,wear:.30,wcol:'#64676d',id:'anz'});CU.ace=mat('#c3c8cc',.24,.92,{brush:1,cloud:.2,scr:.3,id:'ace'});
// contorno con las esquinas matadas (r, en mm)
const cuMata=(P,r)=>P.flatMap((b,i)=>{const a=P[(i+P.length-1)%P.length],c=P[(i+1)%P.length],t=u=>{const l=Math.hypot(u[0]-b[0],u[1]-b[1]),k=Math.min(r,l*.4)/l;return [b[0]+(u[0]-b[0])*k,b[1]+(u[1]-b[1])*k]};return [t(a),t(c)]});
const ejeX=(x,y,z=0)=>MX(x,y,z,0,Math.PI/2); // una pieza recortada en el plano (z, y) y con el grosor a lo largo de x
function bancoIN(B,L,o={}){const n=L*1000,X=x=>-L/2+x;B.add(cuExt(cuMata(BNP.map(p=>[-p[0],p[1]]).reverse(),.5),L,.0004,1,[],.024,30),CU.anz,ejeX(-L/2,BNB));
 cuRot(B,L-.002,.0104,5,(x,w,h)=>{x.fillStyle='#e9ebe6';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#1b1e22';for(let i=1;i<n;i++){const u=i-1,l=i%10===0?5:i%5===0?3.9:2.7;x.lineWidth=i%10===0?.3:.2;x.beginPath();x.moveTo(u,0);x.lineTo(u,l);x.stroke();if(i%10===0)cuT(x,String(i/10),u,8.9,3.6)}},'reg'+n,MX(0,BNB+.0060,.0422),.024);
 for(const s of[-1,1]){const x=s*(L/2-.075);B.add(rbox(.0300,.0272,.1900,.0030,.020),CU.anz,MX(x,BNB-.0138,0));for(const z of[-1,1])B.add(lathe([[0,.0002],[.0130,.0002],[.0142,.0024],[.0142,.0088],[.0120,.0112],[.0062,.0118],[.0062,.0128],[0,.0128]],.0010,30),CU.neg,MX(x,0,z*.0800))}}
// jinete en x: la pieza que corre por el perfil, su raya sobre la regla, la columna en la que entra la varilla y el tornillo que la sujeta (hacia q: 1, a la derecha). ht: altura de la columna. Devuelve la altura de su borde de arriba
function jineteIN(B,x,ht=.045,q=1,an=.0460){const o=[[-38,12.5],[-38,40],[-35.5,43],[35.5,43],[38,40],[38,12.5],[31.5,12.5],[27.5,16.4],[27.5,30.4],[24.4,34.4],[-24.4,34.4],[-27.5,30.4],[-27.5,16.4],[-31.5,12.5]].map(p=>[-p[0],p[1]]),y0=BNB+.043,y1=y0+ht-.009;
 B.add(cuExt(cuMata(o,.6),an,.0008,1,[],.013,30),CU.anz,ejeX(x-an/2,BNB)).add(rbox(.0007,.0130,.0003,.0001,.02),M.wht,MX(x,BNB+.0192,.0381));
 B.add(lathe([[.0052,y0-.0004],[.0140,y0-.0004],[.0140,y1],[.0052,y1]],.0010,40,{cl:true,cell:.010}),CU.anz,MX(x,0,0)).add(cyl(.0051,y0,y0+.002,.0003,20),M.blk2,MX(x,0,0));
 // tornillo de la varilla, y el del jinete, detrás
 const m=mul(MX(x,y1-.0110,0),MX(0,0,0,0,0,-q*Math.PI/2));B.add(cyl(.0030,.0130,.0190,.0003,14),M.nik,m).add(lathe([[0,.0180],[.0070,.0180],[.0070,.0290],[0,.0290]],.0010,40,{mod:KN(22,.045),r0:.0066}),M.nik,m);
 const p=mul(MX(x,BNB+.0260,-.0380),MX(0,0,0,-Math.PI/2));B.add(cyl(.0040,-.0005,.0050,.0003,14),M.nik,p).add(lathe([[0,.0040],[.0120,.0040],[.0120,.0160],[.0100,.0180],[0,.0180]],.0012,48,{mod:KN(24,.05),r0:.0112}),CU.neg,p);return y1}

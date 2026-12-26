/* ================= paraguas plegable colgado de la pared (prácticas de Meteorología y Clima) ================= */
// Usa met_muro.js. Cerrado y enrollado, cuelga de un gancho por la cinta del puño. Al tocarlo, se balancea. Origen: el gancho, en la pared. O.toca(); O.paso(dt)
function paraguasM(par,col='#c39a35'){const G=new THREE.Group();par.add(G);const B=new Body(G),O={g:G,B,a:0,v:0},zc=.0330,p=new THREE.Group();G.add(p);p.position.set(0,0,zc);const C=new Body(p,{mov:true}),plano=(c,r,o)=>mat(c,r,0,Object.assign({nocast:true,id:'pgu'},o)),tel=plano(col,.62),te2=plano('#a98429',.66),neg=plano('#24262a',.50),met=M.nik;
 ganchoM(B,0,0,zc);B.done();
 const y0=-.0640,lp=.0740,y1=y0-lp,lt=.1720,y2=y1-lt; // puño, de y0 a y1; tela, de y1 a y2
 // cinta del puño: un lazo de cordón que pasa por el gancho
 C.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0,y0-.004,0],[-.0050,y0+.010,.0004],[-.0085,y0+.030,.0006],[-.0052,-.0050,.0004],[0,.0024,0],[.0050,-.0052,-.0004],[.0078,y0+.031,-.0006],[.0046,y0+.010,-.0004],[0,y0-.004,0]].map(q=>V3(...q)),false,'centripetal'),70,.0012,8,false),neg);
 // puño de goma, con su botón
 C.add(lathe([[0,y1-.004],[.0128,y1-.004],[.0132,y1+.004],[.0144,y1+.020],[.0148,y1+.042],[.0138,y1+.062],[.0110,y0-.0014],[.0060,y0],[0,y0]],.0030,40,{cell:.007}),neg).add(lathe([[0,0],[.0058,0],[.0056,.0014],[0,.0020]],.0008,24),plano('#8b8f94',.40),mul(MX(0,y1+.030,.0140),AZ));
 // tela: ocho pliegues que se enrollan en hélice, cada uno montado sobre el siguiente. La malla va con ellos, para que su borde salga limpio
 const n=128,m=40,P=[],I=[],R=v=>.0232+.0030*Math.sin(Math.PI*Math.min(1,v*1.15))-.0052*v*v,gi=v=>-2.3*v-.12*Math.sin(v*9),ra=(q,v)=>{const f=8*q/(2*Math.PI)%1,e=f<.9999?Math.min(1,f/.9374):0,a=q+gi(v);return R(v)*(.905+.115*Math.pow(e,.62)+.010*Math.sin(3*a+v*14)+.006*Math.sin(17*v+5*a))};
 for(let j=0;j<=m;j++){const v=j/m;for(let i=0;i<=n;i++){const q=i%n/n*2*Math.PI,r=ra(q,v),a=q+gi(v);P.push(r*Math.sin(a),y1-v*lt,r*Math.cos(a))}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,b,a+1,a+1,b,b+1)}
 {const g=geo(P,new Float32Array(P.length),I);g.computeVertexNormals();const N=g.attributes.normal;for(let j=0;j<=m;j++){const a=j*(n+1),b=a+n;for(const k of['X','Y','Z']){const s=(N['get'+k](a)+N['get'+k](b))/2;N['set'+k](a,s);N['set'+k](b,s)}}C.add(g,tel)}
 // por arriba y por abajo se ve la tela recogida; las puntas de las varillas, alrededor del puño; y el casquillo
 C.add(lathe([[.0212,y1-.0010],[.0120,y1-.0004]],.0004,40),te2).add(lathe([[0,y2-.0004],[.0190,y2+.0004]],.0004,40),te2);for(let i=0;i<8;i++){const a=i/8*2*Math.PI+.2;C.add(new THREE.SphereGeometry(.0021,12,9),met,MX(.0182*Math.sin(a),y1+.0030,.0182*Math.cos(a))).add(cyl(.0011,-.010,.0020,.0003,8),met,MX(.0182*Math.sin(a),y1+.0010,.0182*Math.cos(a)))}
 C.add(lathe([[0,y2-.0085],[.0100,y2-.0080],[.0168,y2-.0050],[.0176,y2-.0010],[.0160,y2+.0010],[0,y2+.0010]],.0012,40),neg).add(lathe([[0,y2-.0190],[.0040,y2-.0185],[.0052,y2-.0150],[.0050,y2-.0080],[0,y2-.0080]],.0010,24),met);
 // cinta que lo sujeta, con su corchete
 {const v=.40,y=y1-v*lt,r=R(v)*1.035,q=[];C.add(lathe([[r-.0006,-.0085],[r+.0006,-.0085],[r+.0009,0],[r+.0006,.0085],[r-.0006,.0085]],.0003,64,{cl:true}),te2,MX(0,y,0,.05,0,.06)).add(lathe([[0,0],[.0050,0],[.0048,.0012],[.0030,.0018],[0,.0016]],.0005,24),met,mul(MX(.0050,y+.0004,r+.0006,0,.2),AZ))}
 C.done();O.C=C;noCu(G);O.caja=[-.0290,.0290,y2-.0200,.0110,zc+.028];
 const an=y=>y>y0?(y<.003?.0070:0):y>y1?.0142:y>y2?R((y1-y)/lt):y>y2-.008?.0165:y>y2-.019?.0050:0;O.S=sombraMu(G,[-.075,.115,y2-.090,.045],[{z:zc,d:(x,y)=>Math.abs(x)<an(y)?zc:0},{z:zc*.6,d:(x,y)=>Math.abs(x)<an(y)*.8&&y<y0?zc*.6:0}],{c:.0035});
 O.toca=()=>{O.v+=O.v>0||!O.a?1.5:-1.5};
 // péndulo amortiguado, en el plano de la pared
 O.paso=dt=>{if(!O.a&&!O.v)return false;const s=Math.min(.02,dt/3);for(let j=0;j<3;j++){O.v+=(-52*O.a-1.5*O.v)*s;O.a+=O.v*s}if(Math.abs(O.a)<.001&&Math.abs(O.v)<.008)O.a=O.v=0;p.rotation.z=O.a;O.S.q.rotation.z=O.a;return true};
 O.cen=()=>V3(0,-.165,zc).applyMatrix4(G.matrixWorld);return O}

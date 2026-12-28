/* ================= el adaptador de 5 V: la fuente de tensión de la parte 2 ================= */
// El profesor, 28 dic 2026, 22:37: «es un adaptador como el de un portátil de 5V». Una caja negra que se deja en la mesa, con el cable de la red por detrás y, por delante, uno negro que se abre en dos, con sus clavijas de 4 mm, roja y negra. Las medidas son las del que se vende con la práctica (102 × 47 mm, 5 V y 4 A). Sin marcas
const ADM={caj:mat('#1f2022',.50,0,{grain:.000032,gs:.030,cloud:.18,scr:.22,dust:.05,id:'adc'}),jun:mat('#0d0d0e',.8,0,{id:'adj'}),
 pil:mat('#46c765',.24,0,{id:'adp',frag:'totalEmissiveRadiance+=vec3(.10,.78,.20);'})};
const ADW=47,ADL=102,ADH=.0310,ADY=.0012; // ancho y largo (mm); alto y lo que lo levantan las patas (m)
// caja de contorno redondeado, con los cantos suaves y la junta de sus dos mitades a media altura
const G_ADA=(()=>{const O=cuadro(ADW,ADL,7,6),n=O.length,N=O.map((p,i)=>{const u=O[(i+n-1)%n],v=O[(i+1)%n],x=v[1]-u[1],y=u[0]-v[0],l=Math.hypot(x,y)||1,s=(p[0]*x+p[1]*y)>0?1:-1;return [s*x/l,s*y/l]}),f=.0036,h=ADH,m=h*.52,g=[];
 const pon=(e,y,k=1)=>g.push(O.map((p,i)=>[(mm(p[0])-N[i][0]*e)*k,y,(mm(p[1])-N[i][1]*e)*k]));
 for(const k of[0,.45,.85])pon(f,0,k);for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;pon(f*(1-Math.sin(a)),f*(1-Math.cos(a)))}pon(0,m-.0040);pon(0,m-.00045);pon(.00045,m-.00012);pon(.00045,m+.00012);pon(0,m+.00045);pon(0,m+.0040);for(let i=5;i>=0;i--){const a=i/5*Math.PI/2;pon(f*(1-Math.sin(a)),h-f*(1-Math.cos(a)))}for(const k of[.85,.45,0])pon(f,h,k);return crease(loft(g),34)})();
// manguito de goma por el que sale el cable, con sus estrías
const G_ADM=lathe([[0,-.0010],[.0056,-.0010],[.0056,.0030],[.0047,.0034],[.0047,.0050],[.0051,.0054],[.0050,.0076],[.0042,.0080],[.0042,.0096],[.0046,.0100],[.0044,.0122],[.0037,.0126],[.0037,.0142],[.0040,.0146],[.0036,.0186],[.0024,.0190],[0,.0190]],.0003,26);
function adaptador(){const O=apa('ada'),B=O.B=new Cuerpo(O.g),L=mm(ADL)/2,yt=ADY+ADH;B.push(MX(0,ADY,0)).add(G_ADA,ADM.caj);B.pop();
 for(const x of[-1,1])for(const z of[-1,1])B.add(cyl(.0042,0,ADY+.0006,.0003,18),M.gom,MX(x*.0165,0,z*.0420));
 // etiqueta, impresa en gris claro, que se lee desde donde está el alumno
 rotulo(B,.0400,.0860,12,(x,W,H)=>{x.fillStyle='rgba(222,224,222,.90)';const c=W/2;tx(x,'5 V ⎓',c,31,13.4,'center',800);tx(x,'4 A',c,43,7.6,'center',700);x.fillRect(c-15.5,49,31,.35);
  tx(x,'ADAPTADOR',c,55.4,4.0,'center',700);tx(x,'Entrada: 100-240 V ∼',c,60.6,2.7,'center',500);tx(x,'50/60 Hz, 0,6 A',c,64.4,2.7,'center',500);tx(x,'Salida: 5,0 V ⎓ 4,0 A',c,68.6,2.7,'center',600);
  x.strokeStyle='rgba(222,224,222,.90)';x.lineWidth=.42;x.strokeRect(c-14.6,72.0,5.2,5.2);x.strokeRect(c-13.5,73.1,3.0,3.0);tx(x,'Solo para interior',c+3.4,75.4,2.3,'center',500)},'ada',MX(0,yt+.00012,0,-Math.PI/2));
 // piloto, junto al cable de salida
 B.add(cyl(.0021,-.0004,.0007,.0004,18),ADM.pil,MX(0,yt,.0452));
 // detrás, el enchufe del cable de red; delante, el manguito
 const r=mul(MX(0,ADY+ADH/2,-L-.0004),MX(0,0,0,0,Math.PI));cableRed(B,r);O.red=()=>O.sal({p:hacia(r,0,0,.0400),d:rumbo(r,0,0,1),c:'k'});
 const s=MX(0,ADY+ADH*.42,L);B.add(G_ADM,ADM.jun,mul(s,AZ));O.out={p:hacia(s,0,0,.0186),d:V3(0,0,1),c:'k'};B.done();return O}
// donde el cable se abre en dos, una pieza de goma, tumbada en la mesa: a, por donde llega; r y k, por donde salen el rojo y el negro
function horquilla(){const O=apa('adh'),B=O.B=new Cuerpo(O.g),y=.0038;B.add(rbox(.0088,.0068,.0150,.0026,.004,3),ADM.jun,MX(0,y,0)).add(lathe([[0,-.0135],[.0028,-.0135],[.0034,-.0060],[0,-.0060]],.0004,20),ADM.jun,mul(MX(0,y,0),AZ));
 O.a={p:V3(0,y,-.0125),d:V3(0,0,-1),c:'k'};O.r={p:V3(.0022,y,.0066),d:V3(0,0,1),c:'r'};O.n={p:V3(-.0022,y,.0066),d:V3(0,0,1),c:'k'};B.done();return O}


/* ================= calibre (prácticas de Mecánica): el de motor/cal.js, con las patas del largo que pida la escena (SCN.pata) y el nombre de cada parte para la ayuda (mec_ayz.js) ================= */
// Pie de rey de acero, de 150 mm, con nonio de 0,05 mm (20 divisiones en 19 mm), con la forma del de la sección de aparatos de medida. El origen está en la cara de medida de la pata fija, en el canto de abajo de la regla; x, a lo largo de la regla; las patas largas, hacia −y; la cara rotulada mira a +z.
// El cero de la regla está en la cara de la pata fija y el del nonio, en la de la pata móvil: la lectura es la abertura.
const PATA=SCN.pata||40; // lo que miden las patas (mm)
const CALR={x0:-13,x1:172,h:15,sw:40,vh:8,g:1.7}; // regla, corredera (ancho y alto de su parte del nonio) y lo que sobresale la corredera a la izquierda de su pata (mm)
const CALU={uRoom:{value:1},uFr:{value:0},uSl:{value:0}}; // uFr: 1 en las vistas de frente de la ventana de medida; uSl: abertura (mm)
// Cromado satinado: gris claro casi igual desde cualquier lado, sin llegar a espejo. De frente, sin perspectiva, el acero se ilumina como en un banco con la luz arriba a la izquierda: brillo satinado que cambia a lo largo de la pieza, cantos claros arriba y oscuros abajo, veta fina, y las rayas grabadas en negro.
const STH=k=>'uniform float uFr,uSl;float gI=0.,gS=0.;vec3 acero(vec3 n,vec3 o,vec2 v){float b=texture2D(tN,vec2(o.x*7.,o.y*52.)).a,c=texture2D(tN,o.xy*9.).g,l=dot(n,normalize(vec3(-.42,.70,.72)))/.66;float g=.84+.26*exp(-pow((v.x+.010+v.y*.35)/.022,2.))+.12*exp(-pow((v.x-.036+v.y*.35)/.010,2.));return vec3(.520,.545,.572)*'+k+'*g*(.95+.10*b)*(.97+.06*c)*clamp(l,.18,1.42);}\n';
const STE='if(uFr>.5){vec3 c=acero(normal,vOP,-vViewPosition.xy)*(1.-gS);gl_FragColor.rgb=mix(c,vec3(.012,.013,.015),gI)*uRoom;}';
const NUMH=GLSL_NUM;
// En perspectiva, acero inoxidable satinado: refleja la sala, borrosa, con la veta del pulido a lo largo, algún roce y los cantos algo más brillantes
const STV='{float vb=texture2D(tN,vec2(vOP.x*5.,vOP.y*88.)).a,vc=texture2D(tN,vec2(vOP.x*17.+.3,vOP.y*230.)).a,vd=texture2D(tN,vOP.xy*11.).g,h1=clamp((.0012/gW-.4)/1.2,0.,1.);roughnessFactor=clamp(roughnessFactor*(.74+.42*vb)+(vd-.5)*.10,.12,.7);diffuseColor.rgb*=.93+(vb-.5)*.12+(vc-.5)*.12*h1+(vd-.5)*.05;}';
const mSt=(k,frag,id)=>mat(k>.95?'#dcdfe0':'#cdd0d2',.32,.74,{scr:.35,cloud:.25,dust:.03,id:'s'+k+(id||''),uniforms:Object.assign({},uD,CALU),head:NUMH+STH(k.toFixed(2)),frag:STV+(frag||''),end:STE}),stC=mSt(1),stD=mSt(.90),knM=mSt(.72);
// regla: milímetros, medios centímetros y centímetros numerados; sombra de la corredera sobre ella
const BEAM='{vec2 p=vOP.xy*1000.,fw=max(fwidth(p),vec2(.0001));if(vON.z>.7&&p.y>-.01){float in1=step(-.2,p.x)*step(p.x,150.2),px=fw.x,hw=max(.058,.52*px);'+
 'float t=tick(p.x,1.,min(hw,.17),px)*step(p.y,2.2);t=max(t,tick(p.x,5.,hw,px)*step(p.y,3.0));t=max(t,tick(p.x,10.,hw*1.12,px)*step(p.y,3.8));t*=in1;const float HS=2.9;float k=floor(p.x/10.+.5),nk=step(-.5,k)*step(k,15.5)*num(vec2((p.x-10.*k)/HS,(p.y-4.5)/HS),k,dFdx(p)/HS,dFdy(p)/HS)*ver(HS,fw),un=cm(vec2((p.x-154.)/2.6,(p.y-4.6)/2.6))*ver(2.6,fw);gI=max(t,max(nk,un));'+
 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012),gI);metalnessFactor*=1.-gI;roughnessFactor=mix(roughnessFactor,.6,gI);float a=uSl-'+CALR.g.toFixed(1)+',b=uSl+'+CALR.sw.toFixed(1)+';'+
 'gS=max(.40*(1.-smoothstep(0.,1.7,'+CALR.h.toFixed(1)+'-p.y))*step(a,p.x)*step(p.x,b+1.),.42*(1.-smoothstep(0.,2.2,p.x-b))*step(b,p.x));}}';
// nonio: 21 rayas separadas 0,95 mm, numeradas de 0 a 10 cada dos
const VERN='{vec2 p=vec2(vOP.x*1000.,-vOP.y*1000.),fw=max(fwidth(p),vec2(.0001));float px=fw.x,hw=max(.055,.52*px);if(vON.z>.7&&p.y>-.02&&p.y<'+CALR.vh.toFixed(1)+'){float i=floor(p.x/.95+.5),on=step(-.5,i)*step(i,20.5),ev=1.-step(.5,mod(i,2.)),ten=1.-step(.5,mod(i,10.)),t=box(abs(p.x-i*.95),hw,px)*on*step(p.y,1.9+.7*ev+.4*ten)*clamp((.95/px-1.5)/1.5,0.,1.);'+
 'const float HV=1.75;vec2 gx=dFdx(p)*vec2(1.,-1.)/HV,gy=dFdy(p)*vec2(1.,-1.)/HV;float j=floor(p.x/1.9),nk=0.;for(int n=0;n<2;n++){float jj=j+float(n);nk=max(nk,step(-.5,jj)*step(jj,10.5)*num(vec2((p.x-jj*1.9)/HV,(5.35-p.y)/HV),jj,gx,gy));}nk*=ver(HV,fw);gI=max(t,nk);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012),gI);metalnessFactor*=1.-gI;roughnessFactor=mix(roughnessFactor,.6,gI);}}';
const CAL=new THREE.Group(),CSL=new THREE.Group();CAL.add(CSL);{const ayz=typeof AYZ==='undefined'?()=>'':AYZ.pon,T=.003,R=CALR,B=new Body(CAL),S=new Body(CSL),mx=(a,b)=>mm((a+b)/2),arc=(a,b,c,n=7)=>{const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]])}return o};
 ayz('cal');B.add(rbox(mm(R.x1-R.x0),mm(R.h),T,.00035,.012),mSt(1,BEAM,'b'),MX(mx(R.x0,R.x1),mm(R.h/2),T/2));
 ayz('cal.pat');B.add(sheet([[0,.2],[-13,.2],...arc([-13,0],[-10.5,-PATA*.45],[-3.6,1-PATA]),[-1.2,-PATA],[0,4-PATA]],T,.0004),stC);ayz('cal.int');B.add(sheet([[0,R.h-.2],[6,R.h-.2],[5.2,22],[1.4,33],[0,30]],T*.48,.0003),stC);B.done(); // las dos orejas, cada una con la mitad del grueso, se cruzan sin tocarse
 // corredera: canto de arriba, montante a la derecha, placa del nonio, pata y oreja móviles, tornillo de fijación y rueda del pulgar
 ayz('cal');S.add(rbox(mm(R.sw+R.g),.0044,.0046,.0007),stD,MX(mx(-R.g,R.sw),mm(R.h)+.0022,.0023)).add(rbox(.0056,mm(R.h+R.vh)+.004,.0046,.0007),stD,MX(mm(R.sw)-.0028,mm((R.h-R.vh)/2)+.002,.0023));
 ayz('cal.non');S.add(rbox(mm(R.sw+R.g-5),mm(R.vh),.0034,.0002,.008),mSt(.90,VERN,'v'),MX(mx(-R.g,R.sw-5),-mm(R.vh/2),.0017));
 ayz('cal.pat');S.add(sheet([[0,-R.vh+.2],[0,4-PATA],[1.2,-PATA],[3.6,1-PATA],...arc([3.6,1-PATA],[9.5,-PATA*.5],[11.5,-12]).slice(1),...arc([11.5,-12],[12.6,-R.vh-.6],[17,-R.vh+.2]).slice(1)],T,.0004),stC);ayz('cal.int');S.add(sheet([[0,R.h+4],[-6,R.h+4],[-5.2,23.5],[-1.4,33],[0,30]],T*.48,.0003),stC,MX(0,0,T*.52));
 ayz('cal.tor');S.add(lathe([[0,0],[.0031,0],[.0031,.0040],[0,.0040]],.0003,60,{mod:KN(20,.05),r0:.0028}),knM,MX(mm(20),mm(R.h)+.0042,.0023));ayz('cal.rue');S.add(lathe([[0,0],[.0040,0],[.0040,.0036],[0,.0036]],.0004,72,{mod:KN(24,.045),r0:.0034}),knM,MX(mm(28),-mm(R.vh)-.0022,.0002,Math.PI/2));
 ayz('cal.pro');S.add(rbox(mm(R.x1-R.sw),.0030,.0011,.0003,.02),stD,MX(mx(R.sw,R.x1),mm(R.h/2),.0009)); // varilla de profundidades: asoma por el extremo de la regla lo mismo que se abren las patas
 ayz('cal.non');S.add(new THREE.PlaneGeometry(mm(11),mm(2.5)),mat('#ffffff',.6,0,{map:canvasTex(440,100,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#17191c';x.textAlign='center';x.textBaseline='middle';x.font='600 74px '+FONT;x.fillText('0,05 mm',w/2,h/2+4)}),transparent:true,depthWrite:false,nocast:true,id:'dec',order:3,uniforms:CALU}),MX(mm(27.6),-mm(2.6),.00346));S.done();ayz('')}
const calSet=v=>{CSL.position.x=mm(v);CALU.uSl.value=v};
tag(CAL,'cal');
// calibre en reposo, tumbado en la mesa; en la ventana de medida pasa a la pieza que se mide
const CAL_T=new THREE.Group();SC.add(CAL_T);CAL_T.add(CAL);
// detalle del nonio: del cero menos 3 mm a la última raya, con las cifras de la regla y las del nonio. Centro (en el calibre, mm) y ancho
const NZ={x0:-3.4,x1:23.4,y:.85};const nzRect=(w,h,s)=>{const sx=Math.max(NZ.x1-NZ.x0,13.4*w/h);return {x:s+(NZ.x0+NZ.x1)/2,y:NZ.y,sx,sy:sx*h/w}};

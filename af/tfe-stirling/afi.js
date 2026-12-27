/* ================= acabados finos: lo que se ve al acercarse ================= */
/* ----- metales y plásticos ----- */
// abanico: en una cara torneada, los surcos son círculos y el brillo de cada lámpara se abre en dos rayos que pasan por el centro. Se añade a TORN() (tfe_met.js). k: cuánto se oscurece el resto
const ABAN=(k=.60,f=1)=>`if(abs(vON.y)>.7){vec3 n0=alMundo(normal),t0=normalize(cross(n0,alMundo(vRd)+vec3(1e-6))),v0=alMundo(V);float g0=length(vOP.xz),w0=clamp((.00030/max(fwidth(g0),1e-7)-.3)/1.2,0.,1.),q0=mix(.5,texture2D(tN,vec2(g0*97.,.21)).a*.55+texture2D(tN,vec2(g0*260.,.63)).a*.45,w0);vec3 s0=vec3(0.);
${[[-.62,.55,.56,1.25,1.30,1.40],[.10,.93,.35,1.05,1.02,.95],[.55,.62,.56,.42,.41,.38]].map(a=>`{vec3 h0=normalize(normalize(vec3(${a.slice(0,3).join(',')}))+v0);float a0=dot(h0,t0),b0=max(dot(h0,n0),0.);s0+=vec3(${a.slice(3).map(v=>v.toFixed(2)).join(',')})*(exp(-a0*a0/.0030)+.34*exp(-a0*a0/.045))*smoothstep(.35,.95,b0);}`).join('\n')}
RA=RA*${k.toFixed(2)}+s0*(.45+1.1*q0)*${f.toFixed(2)};}
`;
// acero torneado o fresado, con su abanico
const ACT=(id,col,ro,ani,k,f,o={})=>{const T=TORN(ani,.20);return mat(col,ro,.95,Object.assign({id:'ac'+id,vhead:T.vhead,vert:T.vert,after:T.after,head:T.head+(o.head||''),rad:T.rad+ABAN(k,f),dust:.01,cloud:.10,scr:.10,uniforms:o.uniforms||{},frag:`{vec3 n=normalize(vON);float rr=length(vOP.xz),ca=step(.7,abs(n.y)),u=mix(vOP.y,rr,ca),w=clamp((.00026/max(fwidth(u),1e-7)-.3)/1.2,0.,1.),s=texture2D(tN,vec2(u*140.,.31)).a-.5,z=texture2D(tN,vec2(u*37.,.77)).a-.5;vec4 a=tz(17.,.1);diffuseColor.rgb*=.92+.12*a.g+(s*.22+z*.10)*w;roughnessFactor=clamp(roughnessFactor+(a.g-.5)*.10+z*.08,.06,.7);normal=bumpN(normal,-vViewPosition,(s+z)*w*.0000035);}`+(o.frag||'')},{}))};
const E0m=((BAKE.E0[0]+BAKE.E0[1]+BAKE.E0[2])/3),BR={
 // poliacetal blanco: la luz entra un poco y vuelve a salir, así que en sombra no llega a verse oscuro
 pla:mat('#d2cfc9',.30,0,{grain:.000003,gs:.0045,cloud:.06,scr:.05,dust:.010,id:'pom',frag:`{vec4 a=tz(21.,.3);diffuseColor.rgb*=.965+.06*a.g;float q=dot(IR.rgb,vec3(.3333))/${E0m.toFixed(4)};vec3 lo=vec3(.205,.200,.190)*${E0m.toFixed(4)};IR.rgb=sqrt(IR.rgb*IR.rgb+lo*lo)*mix(vec3(1.045,1.,.95),vec3(1.),smoothstep(.08,.55,q));IR.a=mix(clamp(IR.a,0.,1.),1.,.18);}`}),
 goma:mat('#1d1e20',.50,0,{grain:.000010,gs:.0060,cloud:.16,scr:.10,dust:.035,id:'gma',frag:'{float s=texture2D(tN,vec2(vOP.x*52.,.4)).a-.5;diffuseColor.rgb*=1.+s*.20;}'}),
 ace:mat('#b4b1ab',.25,.95,{cloud:.12,scr:.10,dust:.01,id:'bra'}),
 osc:mat('#5d5548',.42,.80,{cloud:.35,scr:.15,id:'bro'}),
 hil:mat('#86817a',.31,.94,{cloud:.14,id:'brh'}),rem:mat('#56534f',.36,.80,{cloud:.15,scr:.12,id:'brr'}),
 ngr:null,ngv:mat('#17171a',.38,.10,{cloud:.10,id:'ngv'}),
 nyl:mat('#e9e8e2',.44,0,{cloud:.06,dust:.02,id:'nyl'}),
 col:mat('#7d6a3c',.35,0,{id:'cola'}),
 
 // pesa: fundición pintada con bronce de plata. Grano de la arena, poros, la pintura algo más clara en lo que sobresale y el canto, gastado de cogerla
 pes:mat('#afb0ae',.48,.42,{cloud:.10,scr:.08,dust:.010,wear:.55,wcol:'#d4d5d4',id:'pesa',frag:`{float w=clamp((.0011/gW-.5)/1.4,0.,1.),w2=clamp((.0004/gW-.4)/1.2,0.,1.);vec4 a=tz(11.,.1),b=tz(47.,.4);vec3 g=grd(64.,.2);
normal=incl(normal,g.yz*(.000030*w));if(w2>0.)normal=incl(normal,grd(190.,.6).yz*(.0000085*w2));
float p=smoothstep(.835,.885,tz(26.,.7).r*.7+tz(9.,.2).r*.3)*(.35+.65*w),e=step(abs(normalize(vON).y),.6);
diffuseColor.rgb*=(.92+.12*a.g+(g.x-.5)*.11*w+(b.g-.5)*.05)*mix(1.,.34,p);metalnessFactor*=1.-.7*p;roughnessFactor=clamp(roughnessFactor+(g.x-.5)*.16*w+.25*p+(a.g-.5)*.12,.22,.9);}`})};
BR.tue=ACT('tue','#b3b0a9',.27,.10,.66,.80);BR.ngr=ACT('ngr','#2b2b2e',.30,.10,.70,.34);// latón: mate y con pátina, el del extremo frío; tostado por la llama, el del caliente; y dorado, el de los casquillos de los termopares
const LAT_=(id,c,r,k)=>ACT(id,c,r,.085,.80,k,{frag:'{vec4 u=tz(23.,.6);float o=smoothstep(.42,.74,u.g*.7+u.r*.3);diffuseColor.rgb*=mix(vec3(1.04),vec3(.66,.58,.50),o);roughnessFactor=min(.8,roughnessFactor+.16*o);}'});BR.lat=LAT_('lat','#b48c50',.36,.55);BR.laq=LAT_('laq','#7d5f42',.46,.35);BR.lad=ACT('lad','#d3a24a',.20,.06,.85,.5);
// mechero: el capuchón, tostado y con hollín alrededor de la mecha; las láminas que la sujetan, azuladas por el calor, y la mecha, carbón con brasas en el borde mientras arde
const acaMec=()=>{
 // el plato: acero pulido, con cercos de alcohol y algo tostado cerca del mechero
 BR.ple=ACT('ple','#d6d1c6',.12,.05,.92,.25,{frag:`{vec2 q=(vOP.xz-vec2(${(AX+.1440).toFixed(4)},${ZC.toFixed(4)}))*1000.;float d=length(q),n=texture2D(tN,q*.013+.2).g,m=texture2D(tN,q*.041+.6).g,c=smoothstep(.50,.60,n*.6+m*.4)*.55+smoothstep(.02,.0,abs(n*.6+m*.4-.54))*.35;c*=1.-smoothstep(23.,31.,d);float t=1.-smoothstep(12.,21.,d+(m-.5)*9.);diffuseColor.rgb*=mix(vec3(1.),vec3(.80,.70,.55),c)*mix(vec3(1.),vec3(.50,.41,.30),t*.75);roughnessFactor=min(.7,roughnessFactor+.13*c+.10*t);}`});
 BR.tos=ACT('tos','#75675a',.38,.08,.78,.45,Object.assign({},{head:LLA.head,uniforms:LLA.uniforms,frag:LLA.frag+`{vec2 q=(vOP.xz-vec2(${(AX+.1440).toFixed(4)},${ZC.toFixed(4)}))*1000.;float n=texture2D(tN,q*.021+.3).g,m=texture2D(tN,q*.063).r,d=length(vec2(max(abs(q.x)-6.,0.),max(abs(q.y)-2.3,0.))),h=1.-smoothstep(.6,6.4,d+(n-.5)*4.4+(m-.5)*2.0);h*=step(.7,vON.y);diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.14,1.12,1.12),vec3(.72,.55,.40),smoothstep(.30,.72,n*.7+m*.3)),vec3(.030,.025,.022),h*.93);metalnessFactor*=1.-.9*h;roughnessFactor=mix(roughnessFactor,.92,h);}`}));
// el cuerpo del mechero: cromado, dorado y pardo por el calor hacia arriba, con cercos
BR.crq=copiaST(ST.cro,'#dcd8ce',{id:'crq',frag:`{float y=(vOP.y-${(HB+.0092).toFixed(4)})*1000.,a=atan(vOP.z-(${ZC.toFixed(4)}),vOP.x-(${(AX+.1440).toFixed(4)}))*.15915,n=texture2D(tN,vec2(a*2.,y*.017)).g,m=texture2D(tN,vec2(a*5.+.3,y*.040+.2)).r,t=smoothstep(3.,17.,y+(n-.5)*13.),c=smoothstep(.52,.66,n*.55+m*.45);diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.62,.40),.80*t)*mix(vec3(1.),vec3(.60,.47,.33),c*(.25+.60*t));roughnessFactor=min(.6,roughnessFactor+.05*t+.12*c*t);}`});
BR.lam=copiaST(BR.ace,'#8d8378',{id:'lam',head:LLA.head,uniforms:LLA.uniforms,frag:LLA.frag+'{float t=smoothstep(.0235,.0272,vOP.y-'+(HB+.0092).toFixed(4)+');diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.33,.40),t);roughnessFactor=mix(roughnessFactor,.55,t);}'});
BR.mec=mat('#1b1713',.97,0,{dust:0,id:'mecha',head:LLA.head,uniforms:LLA.uniforms,frag:LLA.frag+'{float y=(vOP.y-'+(HB+.0092).toFixed(4)+')*1000.,n=tz(210.,.1).r,m=tz(90.,.5).g;float c=smoothstep(24.2,26.4,y+(m-.5)*2.);diffuseColor.rgb=mix(vec3(.10,.078,.060),diffuseColor.rgb*.62,c)*(.50+.9*n);float g=smoothstep(27.0,28.6,y+(m-.5)*1.6)*smoothstep(.40,.66,n*.6+m*.4);totalEmissiveRadiance+=uFL*vec3(1.,.17,.03)*g*.06;}'});};
BR.fun=mat('#6b4c38',.30,0,{cloud:.12,scr:.12,grain:.000004,gs:.004,id:'fun',frag:'diffuseColor.rgb*=.90+.18*tz(31.,.2).g;'});
BR.cro=ACT('cro','#dededc',.13,.045,1,0);BR.alt=ACT('alt','#c0c2c3',.30,.085,.70,.70);
/* ----- formas ----- */
// trocea(g, L): parte los triángulos hasta que ninguna arista pasa de L (m). La luz se calcula en los vértices: en una cara grande que tuviera pocos se vería a rayas
const trocea=(g,L)=>{const at=k=>[...g.attributes[k].array],p=at('position'),n=at('normal'),u=at('uv'),I=g.index.array,o=[],M=new Map(),T=[],
  me=(a,b)=>{const k=a<b?a*1048576+b:b*1048576+a;let r=M.get(k);if(r===undefined){r=p.length/3;M.set(k,r);const v=[0,1,2].map(e=>{p.push((p[3*a+e]+p[3*b+e])/2);return n[3*a+e]+n[3*b+e]}),l=Math.hypot(...v)||1;n.push(v[0]/l,v[1]/l,v[2]/l);u.push((u[2*a]+u[2*b])/2,(u[2*a+1]+u[2*b+1])/2)}return r},
  la=(a,b)=>Math.hypot(p[3*a]-p[3*b],p[3*a+1]-p[3*b+1],p[3*a+2]-p[3*b+2])>L;
 for(let i=0;i<I.length;i+=3)T.push([I[i],I[i+1],I[i+2]]);
 while(T.length){let [a,b,c]=T.pop();const s=[la(a,b),la(b,c),la(c,a)],k=s[0]+s[1]+s[2];if(!k){o.push(a,b,c);continue}
  if(k===3){const x=me(a,b),y=me(b,c),z=me(c,a);T.push([a,x,z],[x,b,y],[z,y,c],[x,y,z]);continue}
  // se gira el triángulo para que el lado que se parte (o el que no) sea siempre el mismo
  while(k===1?!s[0]:s[2]){[a,b,c]=[b,c,a];s.push(s.shift())}
  if(k===1){const x=me(a,b);T.push([a,x,c],[x,b,c])}else{const x=me(a,b),y=me(b,c);T.push([x,b,y],[a,x,y],[a,y,c])}}
 return geo(p,n,o,u)};
// pesaR(N, w): disco con una ranura desde el centro hasta el borde, hacia +x. N: [altura, radio], del centro de la cara de arriba al de la de abajo; w: media ranura
const pesaR=(N,w,n=72,q=7)=>{const C=N.map(([y,R])=>{const a0=Math.asin(w/R),P=[];for(let i=0;i<=n;i++){const a=a0+(2*Math.PI-2*a0)*i/n;P.push([R*Math.cos(a),y,-R*Math.sin(a)])}for(let i=0;i<=q;i++){const a=-Math.PI/2-Math.PI*i/q;P.push([w*Math.cos(a),y,-w*Math.sin(a)])}return P}),m=C[0].length,V=[],t=(a,b,c)=>{const u=[0,1,2].map(e=>b[e]-a[e]),v=[0,1,2].map(e=>c[e]-a[e]);if(Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])>1e-11)V.push(...a,...b,...c)};
 for(let j=1;j<C.length;j++)for(let i=0;i<m;i++){const A=C[j-1],B=C[j],k=(i+1)%m;t(A[i],B[i],B[k]);t(A[i],B[k],A[k])}
 for(const [c,s] of[[C[0],1],[C[C.length-1],-1]])for(const f of THREE.ShapeUtils.triangulateShape(c.map(p=>new THREE.Vector2(p[0],-p[2])),[]))s>0?t(c[f[0]],c[f[1]],c[f[2]]):t(c[f[0]],c[f[2]],c[f[1]]);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));return crease(g,40)};
// letras fundidas en relieve: cada trazo, un cordón medio hundido en la cara. L: [[x, z], …] en mm
const relieve=(L,r=.27,n=16)=>juntaG(L.map(([p,k,c])=>{const q=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map(v=>V3(v[0]/1000,0,-v[1]/1000)),!!c,'centripetal'),k||n,r/1000,6,!!c);q.scale(1,.75,1);q.computeVertexNormals();return q}));
// tornillo ranurado de cabeza cilíndrica, con su arandela. m: el centro de la cara en la que se apoya, con el eje y hacia fuera, como en tornC(); r: radio de la cabeza; g: giro de la ranura
const G_RAN=(()=>{const h=.72,d=.34,w=.13,a0=Math.asin(w)/DEG,L=[cyl(1,0,h-d,.02,30,{cell:9})];for(const s of[0,180]){const p=[];for(let i=0;i<=16;i++){const a=(s+a0+(180-2*a0)*i/16)*DEG;p.push([Math.cos(a)*1000,Math.sin(a)*1000])}L.push(sheet(p,d+.06,.075).applyMatrix4(MX(0,h-d-.06,0,-Math.PI/2)))}return juntaG(L.map(g=>g.index?g:crease(g)))})(),G_ARA=lathe([[1.42,0],[1.42,.17],[.9,.17]],.03,30,{cell:9}),
 tornR=(B,m,r,g=0,mt=BR.tue,a=1)=>{const E=new THREE.Matrix4().makeScale(r,r,r);B.add(G_RAN,mt,mul(m,MX(0,a?.17*r:0,0,0,g),E));if(a)B.add(G_ARA,M_ARA,mul(m,E))},M_ARA=mat('#c3c2be',.30,.92,{cloud:.12,scr:.12,id:'ara'});

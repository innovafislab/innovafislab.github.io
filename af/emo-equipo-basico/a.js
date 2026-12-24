/* ================= el montaje de la ficha ================= */
// El osciloscopio va encima del bastidor en el que están el generador de funciones y la fuente. Un cable rojo y otro negro llevan la señal del generador al canal I. El polímetro se conecta en paralelo: en las dos primeras partes, con el generador, sobre las clavijas del osciloscopio; en la tercera, con la fuente B
const YOS=.0890,BAS=bastidorH({k:'bas',cl:{s:['r',76],m:['k',58]}}),OSC=osciloscopioH({k:'osc',y:YOS,trazo:(x,X,Y,s,u)=>senal(x,X,Y,s,u),cl:{s:['r',-96],m:['k',-84]}}),MUL=polimetro({k:'mul',col:'az',pos:'ACV20',cl:{V:['r',-60],COM:['k',-120]}});
// las dos clavijas del polímetro que cambian de sitio, cada una en su grupo, con su espiga
const VCL=['r','k'].map((c,i)=>{const O=apa('vc'+i);O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(),c,0);espiga(O.B,MX());O.B.done();O.cab=()=>O.sal(O.e);return O});
/* ================= los cables ================= */
// S1 y S2, del generador al osciloscopio; V1 y V2, del polímetro; M1 y M2, los de la red
const HZ=haz(SC,{S1:['r',110],S2:['k',110]}),HV=haz(SC,{V1:['r',130],V2:['k',130]}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={mul:mesaT(0,0,0,'TENSIÓN EFICAZ','salida del generador',.140)};
/* ================= lo que no se ve: dentro del tubo del osciloscopio ================= */
// el cañón, a la derecha del todo del tubo; las dos parejas de placas, que desvían el haz a lo alto y a lo ancho, y la ampolla de vidrio. Marco: el de la pantalla, con z hacia fuera
const TUB=new THREE.Group();OSC.g.add(TUB);TUB.visible=false;TUB.position.set(HS.sx,YOS+HS.sy,HS.zs);
const auM=(c,o,e={})=>new THREE.MeshBasicMaterial(Object.assign({color:lin(c),transparent:true,opacity:o,depthTest:false,depthWrite:false,toneMapped:false,side:THREE.DoubleSide},e)),auG=(g,m,o)=>{const q=new THREE.Mesh(g,m);q.renderOrder=o;q.userData.noFit=true;TUB.add(q);return q};
const TB={zc:-.330,y0:-.262,y1:-.226,x0:-.206,x1:-.174,hy:.0075,hx:.0080,w:.0110};
{// ampolla: perfil de revolución que se abre hasta el rectángulo de la pantalla
 const P=[],I=[],n=48,S=[[-.348,.0150,0],[-.346,.0180,0],[-.170,.0180,0],[-.150,.0200,.02],[-.110,.034,.25],[-.060,.052,.68],[-.012,.066,1],[-.002,.066,1]];S.forEach(([z,r,k])=>{for(let j=0;j<=n;j++){const a=j/n*2*Math.PI,c=Math.cos(a),s=Math.sin(a),q=Math.pow(Math.pow(Math.abs(c)/.0517,8)+Math.pow(Math.abs(s)/.0413,8),-1/8);const R=r+(q-r)*k;P.push(R*c,R*s,z)}});const m=n+1;for(let i=0;i<S.length-1;i++)for(let j=0;j<n;j++){const a=i*m+j;I.push(a,a+1,a+m,a+1,a+m+1,a+m)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const mt=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,toneMapped:false,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(.80,.93,1.,.07+.55*pow(f,2.4));}'});auG(g,mt,8)}
// cañón: el cátodo, en su cilindro, y el ánodo con el agujero por el que sale el haz
{const gr=auM('#5b6b7a',.85),cy=(r,l,z,o)=>{const q=auG(new THREE.CylinderGeometry(r,r,l,26,1,true),gr,9);q.rotation.x=Math.PI/2;q.position.z=z;return q};cy(.0060,.0240,TB.zc,0);auG(new THREE.RingGeometry(.0016,.0085,30),gr,9).position.z=-.300;cy(.0085,.0100,-.295,0)}
const PLY=[1,-1].map(s=>{const q=auG(new THREE.PlaneGeometry(2*TB.w,TB.y1-TB.y0),auM('#d62839',.5),10);q.rotation.x=Math.PI/2;q.position.set(0,s*TB.hy,(TB.y0+TB.y1)/2);return q}),PLX=[1,-1].map(s=>{const q=auG(new THREE.PlaneGeometry(TB.x1-TB.x0,2*TB.w),auM('#d62839',.5),10);q.rotation.y=Math.PI/2;q.position.set(s*TB.hx,0,(TB.x0+TB.x1)/2);return q});
// el haz: un tubo fino de cuatro tramos que se rehace en cada imagen; r, radio. Y el punto que deja en la pantalla
const HAZ={n:12,q:[1,.42].map((o,i)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(12*7*3),3));const I=[];for(let i=0;i<6;i++)for(let j=0;j<12;j++){const a=i*12+j,b=i*12+(j+1)%12;I.push(a,b,a+12,b,b+12,a+12)}g.setIndex(I);return auG(g,auM(i?'#7dffd0':'#12c98f',o),11-i)}),
 pon(P){this.q.forEach((q,i)=>{const r=i?.0030:.0011,A=q.geometry.attributes.position;P.forEach(([x,y,z],k)=>{for(let j=0;j<12;j++){const a=j/6*Math.PI;A.setXYZ(k*12+j,x+r*Math.cos(a),y+r*Math.sin(a),z)}});A.needsUpdate=true})}};
const PTO=auG(new THREE.CircleGeometry(.0052,30),new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float r=length(u);gl_FragColor=vec4(mix(vec3(.45,1.,.80),vec3(1.),smoothstep(.55,.0,r)),smoothstep(1.,.25,r));}'}),12);
/* ================= lo que se mueve ================= */
mueven();
// lo que cambia de sitio de vez en cuando: al terminar, su luz vuelve a contar con la de todo lo que está quieto
const quietos=()=>BAKE.fija(HV.B.g,...VCL.map(o=>o.g));

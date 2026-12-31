/* ================= la hoja con el esquema del circuito, suelta en la mesa ================= */
// Papel de imprimir que ha estado en una carpeta: no asienta del todo y dos esquinas se levantan. No la sujeta nada. Lo impreso va en un lienzo: pinta(q) dibuja con q, el lápiz de abajo, en milímetros de una hoja de 210 × 148,5 y con la y hacia abajo
// k: nombre para tocarla; w: ancho en la mesa (m); K: puntos por milímetro del dibujo; fit: si cuenta para el encuadre (si no, ocupa el hueco que dejan los aparatos). O.pinta(): la vuelve a imprimir; O.cambia(): la levanta un momento y la deja con lo nuevo (paso(dt) la mueve); O.tam(e): otro tamaño, antes de colocarla; O.vista(): cómo se ve de cerca
// colores: los de los cables de la mesa. T: tinta; N y P: los polímetros naranja y azul; S1 y S2: los dos canales, como en la pantalla del osciloscopio
const HOC={T:'#1b1e21',R:'#bd2a2c',A:'#1c5fb0',Y:'#cf9a00',V:'#1f8f49',N:'#d9601a',P:'#1f66b8',S1:'#f2d02c',S2:'#45b7ea'};
const lapiz=x=>{const T=HOC.T,fo=(h,it)=>(it?'italic ':'')+h+'px '+(it?'KaTeX_Math':'KaTeX_Main')+',"Times New Roman",serif',q={x,
 // línea por los puntos P, de grueso w
 ln(c,w,...P){x.strokeStyle=c;x.lineWidth=w;x.beginPath();P.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()},
 pu(a,b,r=1.9,c=T){x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()},
 // texto: al, dónde está a respecto a él (left, center, right); p: grueso de la letra
 tx(t,a,b,h,al='center',p=500,c=T){x.fillStyle=c;x.textAlign=al;x.font=p+' '+h+'px '+FONT;x.fillText(t,a,b)},
 // magnitudes: L, trozos [letra, subíndice, en redonda]; an: lo que ocupan
 an(L,h){let s=0;for(const [t,u,r] of L){x.font=fo(h,!r);s+=x.measureText(t).width;if(u){x.font=fo(h*.7,u.length<2);s+=x.measureText(u).width}}return s},
 le(L,a,b,h,al='center',c=T){a-=al==='center'?q.an(L,h)/2:al==='right'?q.an(L,h):0;x.fillStyle=c;x.textAlign='left';for(const [t,u,r] of L){x.font=fo(h,!r);x.fillText(t,a,b);a+=x.measureText(t).width;if(u){x.font=fo(h*.7,u.length<2);x.fillText(u,a+.2,b+h*.20);a+=x.measureText(u).width}}},
 // componentes, centrados en (a, b) y tumbados o de pie (v): resistencia, bobina y condensador. Devuelven dónde acaban, para el hilo
 res(a,b,v,l=20,g=9.4){x.strokeStyle=T;x.lineWidth=1.6;v?x.strokeRect(a-g/2,b-l/2,g,l):x.strokeRect(a-l/2,b-g/2,l,g);return l/2},
 bob(a,b,v,l=32,n=4){const r=l/n/2;x.strokeStyle=T;x.lineWidth=1.7;x.beginPath();for(let i=0;i<n;i++)v?x.arc(a,b-l/2+r*(2*i+1),r,-Math.PI/2,Math.PI/2):x.arc(a-l/2+r*(2*i+1),b,r,Math.PI,2*Math.PI);x.stroke();return l/2},
 con(a,b,v,g=17,s=2.6){for(const e of[-s,s])v?q.ln(T,2.3,[a-g/2,b+e],[a+g/2,b+e]):q.ln(T,2.3,[a+e,b-g/2],[a+e,b+g/2]);return s},
 // aparato de medida: su letra en un círculo del color del polímetro
 med(a,b,r,t,c){x.fillStyle='#ffffff';x.strokeStyle=c;x.lineWidth=2.1;x.beginPath();x.arc(a,b,r,0,7);x.fill();x.stroke();q.le([[t,'',1]],a,b+r*.47,r*1.36,'center',c);return r},
 // generador, con su onda: 0, senoidal; 1, cuadrada
 gen(a,b,r,o){x.strokeStyle=T;x.lineWidth=1.7;x.beginPath();x.arc(a,b,r,0,7);x.stroke();x.beginPath();if(o)[[-.58,.30],[-.58,-.32],[0,-.32],[0,.30],[.58,.30],[.58,-.32]].forEach((p,i)=>x[i?'lineTo':'moveTo'](a+p[0]*r,b+p[1]*r));else for(let i=0;i<=40;i++){const u=i/40;x[i?'lineTo':'moveTo'](a-.60*r+1.2*r*u,b-.38*r*Math.sin(2*Math.PI*u))}x.stroke();return r},
 // pila de pie: la raya larga, arriba, es el positivo
 pil(a,b){q.ln(T,1.5,[a-7,b-1.9],[a+7,b-1.9]);q.ln(T,3.6,[a-3.8,b+1.9],[a+3.8,b+1.9]);q.ln(T,.9,[a-8.6,b-6.4],[a-4.6,b-6.4]);q.ln(T,.9,[a-6.6,b-8.4],[a-6.6,b-4.4]);return 1.9},
 // punta de flecha en (a, b) hacia (u, v)
 pta(a,b,u,v,c=T,l=5){x.fillStyle=c;x.beginPath();x.moveTo(a+u*l/2,b+v*l/2);x.lineTo(a-u*l/2-v*l*.42,b-v*l/2+u*l*.42);x.lineTo(a-u*l/2+v*l*.42,b-v*l/2-u*l*.42);x.fill()},
 // sonda del canal i (0 o 1): del nodo (a, b) sube hasta su etiqueta, en y; m: lo que mide
 son(i,a,b,y,m){const c=i?HOC.S2:HOC.S1,o=i?HOC.A:HOC.Y;q.ln(o,2,[a,b],[a,y]);x.fillStyle=c;x.strokeStyle=o;x.lineWidth=.9;x.beginPath();x.roundRect?x.roundRect(a-11,y-10.6,22,10.6,2.4):x.rect(a-11,y-10.6,22,10.6);x.fill();x.stroke();q.tx('CH'+(i+1),a,y-2.5,7.7,'center',700);if(m)q.le(m,a+14,y-1.9,11.5,'left')},
 // masa: las tres rayas, debajo de (a, b)
 mas(a,b){q.ln(T,1.5,[a,b],[a,b+5.5]);[[7,5.5],[4.4,8.3],[1.8,11.1]].forEach(([w,y])=>q.ln(T,1.5,[a-w,b+y],[a+w,b+y]))}};
 x.lineCap='butt';x.lineJoin='miter';x.textBaseline='alphabetic';return q};
function hojaC(k,{w=.148,K=8,fit,pinta}){const O=apa(k),k0=(COARSE?.75:1)*K,h=w*148.5/210,f=c=>{c.setTransform(k0,0,0,k0,0,0);c.fillStyle='#fcfbf8';c.fillRect(0,0,210,149);pinta(lapiz(c));c.setTransform(1,0,0,1,0,0)},t=canvasTex(Math.round(210*k0),Math.round(148.5*k0),f);
 t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=ANI;O.pinta=()=>{f(t.image.getContext('2d'));t.needsUpdate=true};FONTS.push(O.pinta);LNG.cambio.push(O.pinta);
 // en el móvil la guía está cerrada y su tipografía aún no ha llegado: se pide
 if(document.fonts&&document.fonts.load)Promise.all(['italic 20px KaTeX_Math','20px KaTeX_Main'].map(q=>document.fonts.load(q,'VRIAB01'))).then(()=>{O.pinta();invalidate()}).catch(()=>{});
 // el relieve: ondas muy suaves, el borde de delante algo levantado y dos esquinas que no asientan
 const c1=v=>Math.max(0,Math.min(1,v)),alto=(u,v)=>{const a=(u-.5)*w,b=(v-.5)*h,e1=c1(((u-.70)/.30+(v-.52)/.48-1.02)/.98),e2=c1(((.17-u)/.17+(.26-v)/.26-.95)/1.05);return .0004+.0052*e1*e1+.0026*e2*e2+.0005*c1((v-.82)/.18)**2+.00022*(1+Math.sin(a*46+1.2)*Math.sin(b*39+.4))};
 const nx=42,ny=30,P=[],N=[],U=[],I=[],y=(u,v)=>alto(c1(u),c1(v)),gr=new THREE.Group();O.g.add(gr);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,e=.004,n=V3(-(y(u+e,v)-y(u-e,v))/(2*e*w),1,-(y(u,v+e)-y(u,v-e))/(2*e*h)).normalize();P.push((u-.5)*w,y(u,v),(v-.5)*h);N.push(n.x,n.y,n.z);U.push(u,1-v)}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,a+1,a+1,b,b+1)}
 const g=geo(P,N,I,U),B=O.B=new Cuerpo(gr);g.userData.rj=[[0,ny+1,nx+1,-1]];
 // el papel, mate y con su fibra; la tinta, algo más lisa
 B.add(g,mat('#ffffff',.86,0,{map:t,uv:false,id:'hoj'+k,dust:0,frag:'{float f=tz(23.,.1).g-.5,q=tz(140.,.3).r-.5,l=dot(diffuseColor.rgb,vec3(.333));diffuseColor.rgb*=.965+.026*f+.030*q*clamp((.0008/gW-.5),0.,1.);roughnessFactor=mix(.62,.88,smoothstep(.1,.5,l));}'}));
 // el revés, que asoma por las esquinas levantadas
 {const r=g.clone(),i=r.index.array;for(let a=0;a<i.length;a+=3){const b=i[a+1];i[a+1]=i[a+2];i[a+2]=b}const n=r.attributes.normal.array;for(let a=0;a<n.length;a++)n[a]=-n[a];const p=r.attributes.position.array;for(let a=1;a<p.length;a+=3)p[a]-=.00012;r.userData={rj:[[0,ny+1,nx+1,1]]};B.add(r,mat('#efeee9',.88,0,{id:'hojr'}))}
 B.done();O.g.userData.noFit=!fit;O.w=w;O.h=h;O.alto=(x,z)=>alto(x/w+.5,z/h+.5);
 let T=0,ya=true;O.cambia=()=>{T=1;ya=false};O.paso=dt=>{if(T<=0)return false;T=Math.max(0,T-dt/.40);const u=1-T,s=Math.sin(Math.PI*u);if(!ya&&u>=.5){ya=true;O.pinta()}gr.position.set(0,.012*s,.004*s);gr.rotation.set(-.05*s,0,.02*s);return true};
 O.esc=1;O.tam=e=>{O.esc=e;O.g.scale.setScalar(e)};O.vista=()=>{const t=2*Math.tan(CAM.fov*DEG/2);return [hacia(O.W,0,.002,0),Math.max(h*1.16/t,w*1.07/(t*CAM.aspect))*O.esc,O.g.rotation.y,1.22]};return O}
const esqTit=q=>q.tx(LNG.t('Esquema del circuito','Circuit diagram'),105,16,10,'center',700);
// generador, un componente a y otro b hasta la masa, y las dos sondas del osciloscopio. o: la onda; ca y cb, cómo se dibuja cada uno (res, bob o con); ta y tb, sus nombres; m: lo que mide cada canal
// Cada sonda lleva dos hilos, como en la mesa: la punta, del color del canal, y su pinza de masa, negra, que va al final del segundo componente
function esqSerie(q,{o,ca,cb,ta,tb,m=[]}){const {T,R}=HOC,xG=32,yG=92,r=13.5,y=57,z=125,xa=66,xb=134,xc=168,xm=(xa+xb)/2,yc=(y+z)/2,yt=39.4;q.tx(LNG.t('Esquema del circuito','Circuit diagram'),105,14.2,10,'center',700);
 q.ln(R,2.3,[xG,yG-r],[xG,y],[xa,y]);q.ln(T,2.3,[xG,yG+r],[xG,z],[xm,z]);q.gen(xG,yG,r,o);q.tx(LNG.t('generador','generator'),xG+r+4,yG+2.8,8.2,'left');
 const l=q[ca](xm,y),h=q[cb](xc,yc,1);q.ln(T,1.6,[xa,y],[xm-l,y]);q.ln(T,1.6,[xm+l,y],[xc,y],[xc,yc-h]);q.ln(T,1.6,[xc,yc+h],[xc,z],[xm,z]);
 q.le(ta,xm,y+{res:17,bob:13.5,con:20.5}[ca],12.5);q.le(tb,xc-13,yc+4,12.5,'right');
 q.ln(T,1.1,[xa,yt-10],[xa,20.5],[193,20.5],[193,z+7],[xc,z+7],[xc,z]);q.ln(T,1.1,[xb,yt-10],[xb,25],[186,25],[186,z],[xc,z]);q.tx(LNG.t('pinzas de masa','ground clips'),xc+3,z+15.6,8.2);
 [xa,xb].forEach((a,i)=>q.son(i,a,y,yt,m[i]));q.mas(xm,z);q.tx(LNG.t('masa','ground'),xm-11,z+9.4,8.2,'right');for(const [a,b] of[[xa,y],[xb,y],[xm,z],[xc,z]])q.pu(a,b)}
/* ----- el encuadre ----- */
// La hoja ocupa el hueco que dejan los aparatos y así no los empequeñece. Si en una ventana quedaría cortada, o debajo de un recuadro o del panel, entra en la cuenta como uno más (salvo que el montaje saliera mucho más pequeño)
function encHoja(O){if(!O.g.userData.noFit)return;const f=fitV0,NO=[],v=V3(),pt=(a,b)=>V3(a*O.w,0,b*O.h).applyMatrix4(O.W),
 // ¿se ve entera con la vista r? Se mira en 63 puntos, que llegan hasta el margen del papel
 ve=r=>{const b=box.getBoundingClientRect(),ce=Math.cos(r.el),se=Math.sin(r.el),sa=Math.sin(r.az),ca=Math.cos(r.az),k=b.height/2/Math.tan(CAM.fov*DEG/2),Z=[...document.querySelectorAll('.ctls .ctl>*,.pcb'),...PINS.filter(p=>p.zone!==false).map(p=>p.el),...(PM()?[]:[mcBox])].map(e=>e.getBoundingClientRect()).filter(q=>q.width&&q.height);
  for(let i=0;i<9;i++)for(let j=0;j<7;j++){v.copy(pt((i/8-.5)*.97,(j/6-.5)*.97)).sub(r.tg);const z=k/(r.dist-v.x*ce*sa-v.y*se-v.z*ce*ca),x=b.left+b.width/2+z*(v.x*ca-v.z*sa),y=b.top+b.height/2-z*(v.y*ce-v.x*se*sa-v.z*se*ca);if(x<b.left+3||x>b.right-3||y<b.top+3||y>b.bottom-3||Z.some(q=>x>q.left-2&&x<q.right+2&&y>q.top-2&&y<q.bottom+2))return false}return true};
 fitV0=()=>{DESK.extra=NO;const r=f();if(!r.m||!DESK.ready||ve(r))return r;DESK.extra=[[-1,-1],[0,-1],[1,-1],[1,1],[0,1],[-1,1]].map(([a,b])=>pt(a/2,b/2));const q=f();if(q.m&&q.m<1.3*r.m)return q;DESK.extra=NO;return f()}}
/* ----- el botón «Esquema», que la acerca y la aleja, al final de la última fila de botones del panel ----- */
// Mientras se mira de cerca, el recuadro con la pantalla de un aparato se quita, porque taparía media hoja (conhoja, en cir_hoj.html). K: el nombre de la hoja. Se llama al final, cuando ya están los recuadros: también prepara el encuadre
function ponEsq(K){const r=mcActs([{h:()=>'<span>Esquema</span>',on(){if(WIN)WIN.hide();zoomTo(K,...KEYS[K].dbl())}}]),d=r.lastChild;d.classList.add('besq');r.previousElementSibling.appendChild(d);r.remove();
 let u=null;const f=insDraw;insDraw=(...a)=>{const c=!!zb&&zb.key===K&&dclCerca();if(c!==u){u=c;document.body.classList.toggle('conhoja',c)}return f(...a)};encHoja(HOJ)}

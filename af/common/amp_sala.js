/* ================= la luz del laboratorio, que se apaga y se enciende (motor nuevo) ================= */
// Lo mismo que la SALA de Cuántica (cua_sala.js), para las prácticas del motor nuevo. SALA(q): q, de 0 (apagada) a 1. A oscuras no quedan ventanas ni focos que reflejar: solo una penumbra pareja (PEN), la justa para leer los aparatos, y la luz que dé la propia práctica
// SALA.engancha(): la prepara, con todas las piezas ya hechas y antes del primer dibujo. SALA.mas: lo que cada práctica quiera cambiar además, funciones de q
// SALA.aro(c, n, r, k): la luz de un aro luminoso (un haz de electrones): su centro y su normal, en la sala; su radio (m) y su fuerza. Alumbra las piezas, la mesa y la pared por la cara que mira hacia él, y deja un destello donde se refleja. Con la luz encendida no se nota, y no se calcula
// Necesita LNGU el botón (luz_btn.js): aquí, los idiomas de la página, si los tiene
const LNGU=typeof LNG==='undefined'?{en:()=>false,t:a=>a,d:q=>q,mas(){},ya(){},ini(){},guias:[],cambio:[]}:LNG;
const PEN=.070,SALA=(()=>{const E=(E0V[0]+E0V[1]+E0V[2])/3,U={uOs:{value:0},uPn:{value:V3(.94*E*PEN,1.*E*PEN,1.10*E*PEN)},uHp:{value:V3()},uHn:{value:V3(0,0,1)},uHr:{value:.04},uHc:{value:V3()}},F0=uEN.uFb.value,C0=V3(1.,.30,.065),
 T=q=>{T.q=q;const s=q*q*(3-2*q);U.uOs.value=1-s;uL.uRoom.value=PEN+(1-PEN)*s;uEN.uFb.value=F0*(PEN*.55+(1-PEN*.55)*s);if(typeof LAB3!=='undefined')LAB3.u.uFo.value=PEN+(1-PEN)*q;for(const f of T.mas)f(q)};
 // hazE: la luz del aro que llega a P, de cara a N, desde su punto más cercano y desde el opuesto
 const G=`uniform float uOs,uHr;uniform vec3 uPn,uHp,uHn,uHc;
vec3 hazE(vec3 P,vec3 N){vec3 q=P-uHp,p=q-uHn*dot(q,uHn);p*=uHr/max(length(p),.3*uHr+1e-5);vec3 A=p-q,B=-p-q;float a=dot(A,A)+3e-4,b=dot(B,B)+3e-4;return uHc*min(.5*(max(dot(N,A),0.)/(a*sqrt(a))+max(dot(N,B),0.)/(b*sqrt(b))),140.);}
// hacia qué punto del aro va el reflejo R de lo que se ve en P
vec3 hazD(vec3 P,vec3 R){vec3 q=P-uHp;float n=dot(R,uHn),t=-dot(q,uHn)/(abs(n)<1e-3?1e-3:n);vec3 X=q+R*(t>0.?t:.3);X-=uHn*dot(X,uHn);return X*(uHr/max(length(X),1e-4))-q;}
`,
 // en las piezas: la penumbra en vez de la luz de las ventanas, y la del aro. o: lo que ve del cielo cada punto
 A=b=>`if(uOs>0.){float aO=clamp(IR.a,0.,1.);vec3 Nw=alMundo(normal),Y=hazD(vWP,reflect(-alMundo(V),Nw));radiance=mix(radiance,uPn*(so*.3183),uOs);IR.rgb=mix(IR.rgb,uPn*(.25+.75*aO)/uRoom,uOs)+hazE(vWP,Nw)*(uOs*(.4+.6*aO)/uRoom);
${b?`{float d=dot(Y,Y)+3e-4,a=r*r,h;vec3 L=Y/sqrt(d);h=clamp(dot(Nw,normalize(L+alMundo(V))),0.,1.);h=h*h*(a*a-1.)+1.;radiance+=uHc*(uOs*.25*(.3+.7*so)*smoothstep(0.,.12,dot(Nw,L))*a*a/(3.1416*h*h*d)*a/(a+2.*uHr/sqrt(d)));}`:''}}`;
 T.q=1;T.mas=[];T.U=U;
 T.aro=(c,n,r,k)=>{U.uHp.value.copy(c);U.uHn.value.copy(n);U.uHr.value=r;U.uHc.value.copy(C0).multiplyScalar(k)};
 T.engancha=()=>{if(!CORTO)return;
  for(const m of MATS){const o=m.userData.o,u=m.userData.u;if(!o||!u||u.uOs)continue;Object.assign(u,U);o.head=G+(o.head||'');let a=o.after||'';
   // el hilo de cobre lleva dibujados los destellos de la ventana y de los tubos del techo: a oscuras se cambian por el del aro
   const t='totalEmissiveRadiance+=',hi=a.includes('HLU(');if(hi){const i=a.lastIndexOf('}');a=a.slice(0,i).replace(t,t+'(1.-uOs)*')+`
if(uOs*uHc.r>0.){vec3 Y=hazD(vWP,reflect(-alMundo(V),alMundo(hN)));float d=dot(Y,Y)+3e-4;q=vec2(0.);HLU(Y/sqrt(d),.30,.10,1.)q*=smoothstep(0.,.25,dot(L,hN));totalEmissiveRadiance+=uHc*(uOs*hG/d)*(F0*vec3(1.,1.2,1.1)*q.x*.42+q.y*.30);}`+a.slice(i)}
   o.after=a+A(!hi)}
  // la pared de detrás
  {const m=FON.material,a='w=tonS(azulejo(P,d,t)*(uRoom*uFb));';if(m.fragmentShader.includes(a)){Object.assign(m.uniforms,U);m.fragmentShader=m.fragmentShader.replace('varying vec3 vD;','varying vec3 vD;'+G).replace(a,'{vec3 z=azulejo(P,d,t),e=vec3(uRoom*uFb);if(uOs>0.)e+=hazE(P,vec3(0.,0.,1.))*(uOs*'+(1/E).toFixed(4)+');w=tonS(z*e);}');m.needsUpdate=true}}
  // los vidrios toman lo que reflejan de la vista de la sala, que no cambia
  SC.traverse(q=>{const m=q.isMesh&&q.material;if(!m||!m.uniforms||!m.uniforms.tSk||m.uniforms.uOs)return;m.uniforms.uOs=U.uOs;m.uniforms.uPn=U.uPn;let s=m.fragmentShader;for(const [a,b] of[['vec3 salaE(','uniform float uOs;uniform vec3 uPn;vec3 salaE('],['textureLod(tSk,d,l>0.?l+1.:0.).rgb;','textureLod(tSk,d,l>0.?l+1.:0.).rgb;c=mix(c,uPn*.3183,uOs);'],['c=mix(c,uBn,smoothstep(-.02,.06,min(e.x,e.y)));}return c;','c=mix(c,mix(uBn,uPn*.10,uOs),smoothstep(-.02,.06,min(e.x,e.y)));}return c;'],['return tm(m?uBn:','return tm(m?mix(uBn,uPn*.10,uOs):'],['vec3(.80,.82,.82)*v+','vec3(.80,.82,.82)*(v*(1.-.85*uOs))+']])s=s.replace(a,b);m.fragmentShader=s;m.needsUpdate=true})};
 return T})();

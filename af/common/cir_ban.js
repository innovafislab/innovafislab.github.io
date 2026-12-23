/* ================= osciloscopio y generador en marcha: lo que comparten las prácticas que los usan ================= */
// Pide cir_sen.js, cir_osc.js, cir_gen.js y cir_pin.js, y en a.js, OS (el osciloscopio) y GE (el generador). El estado va en S.o (osIni) y S.g (gdIni).
// H: {E: las señales, cam(): ha cambiado algo}. Devuelve MO y MG (sus mandos), DE (los deslizadores), suena, tic, y deja puestas las piezas que se tocan (KEYS) y las que se iluminan (HLG)
// rótulo largo y corto: el corto, en la columna estrecha del móvil tumbado
const ogR=(l,c)=>'<span class="ll">'+l+'</span><span class="ls">'+c+'</span>';
function bancoOG(H){const Q={},SN=typeof SON==='object',DT=15*DEG,co=v=>String(v).replace('.',',').replace('-','−');
 /* ----- sonidos: las muescas de las ruedas, que no se amontonan por deprisa que se giren; el relé de la entrada; las teclas y el pitido del generador ----- */
 let tM=0;const pO=()=>OS.cen(),pG=()=>GE.g.position;Q.tic=(v,r,p)=>{const t=performance.now();if(!SN||t-tM<26)return;tM=t;SON.golpe('salto',{v,r,pos:p})};
 Q.suena=q=>{if(!SN)return;q==='muesca'?Q.tic(.10,1.55,pO):q==='rele'?SON.golpe('rele',{v:.34,r:1.05,pos:pO}):SON.golpe('goma',{v:.30,r:1.5,pos:pO})};
 Q.suenaG=q=>{if(!SN)return;if(q==='muesca')Q.tic(.09,1.35,pG);else{SON.golpe('goma',{v:.22,r:1.6,pos:pG});SON.golpe('pitido',{v:.05,r:.66,az:0,pos:pG})}};
 /* ----- mandos ----- */
 const MO=Q.MO=osMandos(OS,{o:()=>S.o,E:()=>H.E,al:Q.suena,cam:()=>H.cam(),t0:H.t0??osT(2e-6),t1:H.t1??osT(.1)});Q.pintaG=()=>GE.D.set({g:S.g});const MG=Q.MG=gdMandos(GE,{g:()=>S.g,al:Q.suenaG,cam(){Q.pintaG();H.cam()}});
 // giro de una rueda de centro C y radio r, en pantalla, de muesca en muesca
 const girar=(C,r,e,f)=>{const [cx,cy]=__app.scrP(C),b=__app.scrP(C.clone().add(V3(r,0,0))),R=Math.max(16,Math.hypot(b[0]-cx,b[1]-cy)*.75);let x=e.clientX-cx,y=e.clientY-cy,a=0;return {move(q){const X=q.clientX-cx,Y=q.clientY-cy,u=(x+X)/2,v=(y+Y)/2;a+=(u*(Y-y)-v*(X-x))/Math.max(u*u+v*v,R*R);x=X;y=Y;const n=Math.trunc(a/DT);if(n){a-=n*DT;f(n)}}}};
 let toc=null;KEYS.osc={grab(h,e){toc=h.point;const q=OS.en(h.point);return q&&q[0]==='k'?girar(OS.pt(q[2],q[3],.012),.0073,e,n=>MO.rueda(q[1],n)):null},tap(h){const q=OS.en(h.point);if(!q)return;q[0]==='k'?MO.cero(q[1]):q[0]==='b'?MO.pulsa(q[1]):q[0]==='s'?MO.menu(q[1]):0},dbl(){const q=toc&&OS.en(toc);return OS.vista(q&&q[0]==='p')}};
 KEYS.gen={grab(h,e){const q=GE.en(h.point);return q&&q[0]==='k'?girar(GE.pt(...GD.K,.016),.0112,e,n=>MG.rueda(n)):null},tap(h){const q=GE.en(h.point);if(!q)return;q[0]==='b'?MG.pulsa(q[1]):q[0]==='s'?MG.menu(q[1]):0},dbl:()=>GE.vista()};
 tag(OS.B,'osc');tag(OS.R.B,'osc');tag(GE.B,'gen');tag(GE.R.B,'gen');
 {const g=new THREE.CylinderGeometry(.0076,.0078,.0150,28).rotateX(Math.PI/2).translate(0,0,.0072),mk=(P,F,x,y,z,s)=>{const q=new THREE.Mesh(g,new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(mul(F,MX(x/1000,y/1000,z)));if(s)q.scale.setScalar(s);q.userData.noFit=true;q.visible=false;P.g.add(q);return [q]};for(const [k,x,y] of DO.K)HLG[k]=mk(OS,OS.F0,x,y,DO.zp);HLG.gen=mk(GE,GE.F0,...GD.K,GD.zp,1.55)}
 /* ----- deslizadores: cada uno mueve su rueda ----- */
 const gO=(k,s)=>OS.gira(k,(OS.ka[k]||0)+s*DT),gG=s=>GE.gira(GE.a+s*DT),pF=v=>{const f=Math.pow(10,v),e=Math.pow(10,Math.floor(Math.log10(f)+1e-9)-1);return Math.round(f/e)*e},r2=(v,p)=>Math.round(v/p)*p;
 // n pasos de los finos, sin el acelerón de girar la rueda deprisa
 const pasos=(k,n)=>{const o=S.o,s=Math.sign(n);if(k[0]==='y'){const i=+k[1];MO.nivel(i,()=>{o.c[i].p=cl(r2(o.c[i].p+n*.04,.04),-4,4)})}else if(k==='hp')o.x=cl(r2(o.x+n*.04,.02),-7.6,7.6);else if(k==='tl'){const c=o.c[o.tr.s],v=OSV[c.v];o.tr.l=cl(r2(o.tr.l+n*.04*v,v/50),(-5-c.p)*v,(5-c.p)*v)}gO(k,s*Math.min(Math.abs(n),6));Q.suena('muesca');H.cam()};
 const f0=H.f0??10,f1=H.f1??5000,DE=Q.DE={
  f:{l:()=>'<i>f</i> = <b>'+(S.g.f<1e3?co(+S.g.f.toPrecision(3))+' Hz':co(+(S.g.f/1e3).toPrecision(3))+' kHz')+'</b>',n:'Frecuencia del generador',a:Math.log10(f0),b:Math.log10(f1),s:.01,f:.01,g:()=>Math.log10(cl(S.g.f,f0,f1)),w:v=>{let f=pF(v);if(Math.abs(f/S.g.f-1)<1e-6){const e=Math.pow(10,Math.floor(Math.log10(f)+1e-9)-1);f+=Math.sign(v-Math.log10(S.g.f))*e}S.g.s=0;gG(Math.sign(f-S.g.f));Q.suenaG('muesca');MG.pon(0,cl(f,f0,f1))},hl:'gen'},
  a:{l:()=>ogR('Amplitud ','Amp. ')+'<b>'+co(+(S.g.a/2).toPrecision(3))+' V</b>',n:'Amplitud de la onda',a:.1,b:H.a1??5,s:.1,f:.1,g:()=>S.g.a/2,w:v=>{S.g.s=1;gG(Math.sign(v-S.g.a/2));Q.suenaG('muesca');MG.pon(1,2*v)},hl:'gen'},
  e:i=>({l:()=>ogR('Escala ','')+'<b>'+osVx(S.o.c[i].v)+ogR('','/div')+'</b>',n:'Voltios por división del canal '+(i+1),a:-9,b:0,s:1,f:1,g:()=>-S.o.c[i].v,w:v=>MO.rueda('v'+i,Math.round(v)+S.o.c[i].v),hl:'v'+i}),
  p:i=>({l:()=>'Posición',n:'Posición vertical del canal '+(i+1),a:-4,b:4,s:.04,f:.04,g:()=>S.o.c[i].p,w:v=>{const n=Math.round((v-S.o.c[i].p)/.04);if(n)pasos('y'+i,n)},hl:'y'+i}),
  t:{l:()=>ogR('Escala ','')+'<b>'+osTx(S.o.t)+ogR('','/div')+'</b>',n:'Tiempo por división',a:-(H.t1??osT(.1)),b:-(H.t0??osT(2e-6)),s:1,f:1,g:()=>-S.o.t,w:v=>MO.rueda('hs',Math.round(v)+S.o.t),hl:'hs'},
  x:{l:()=>'Posición',n:'Posición horizontal',a:-7.6,b:7.6,s:.04,f:.04,g:()=>S.o.x,w:v=>{const n=Math.round((v-S.o.x)/.04);if(n)pasos('hp',n)},hl:'hp'},
  // el nivel de disparo, en cuadros: de abajo a arriba de la pantalla
  l:{l:()=>{const o=S.o,v=OSV[o.c[o.tr.s].v];return ogR('Nivel ','')+'<b>'+osU(o.tr.l,'V',v/50)+'</b>'},n:'Nivel de disparo',a:-5,b:5,s:.04,f:.04,g:()=>{const o=S.o,c=o.c[o.tr.s];return cl(o.tr.l/OSV[c.v]+c.p,-5,5)},w:v=>{const o=S.o,c=o.c[o.tr.s],n=Math.round((v-c.p-o.tr.l/OSV[c.v])/.04);if(n)pasos('tl',n)},hl:'tl'},
  c:j=>({l:()=>'Cursor '+'ab'[j],n:'Cursor '+'ab'[j]+(S.o.cu.t===1?', de voltaje':''),a:S.o.cu.t===1?-4:-7.6,b:S.o.cu.t===1?4:7.6,s:.02,f:.02,g:()=>(S.o.cu.t===1?S.o.cu.y:S.o.cu.x)[j],w:v=>{const u=S.o.cu,w=u.t===1?u.y:u.x,q=r2(v,.02);if(!u.on)u.on=1;u.l=j;if(q!==w[j]){gO('m',Math.sign(q-w[j]));w[j]=q;Q.suena('muesca');H.cam()}},hl:'m'})};
 Q.act=[{h:()=>'<span class="lg">Ajuste automático</span><span class="sm">Auto</span>',on:()=>MO.pulsa('auto')},{go:true,h:()=>S.o.run?'<span>Parar<span class="lg"> la imagen</span></span>':'<span>Seguir<span class="lg"> midiendo</span></span>',on:()=>MO.pulsa('run')}];
 return Q}
/* ----- lo guardado en la sesión, comprobado: d, el estado de partida ----- */
const ogN=(q,k,a,b,d)=>{const v=+(q||{})[k];return isFinite(v)?cl(v,a,b):d},ogG=(g,d)=>{g=g||{};return Object.assign(gdIni(),{f:ogN(g,'f',.01,1.5e7,d.f),a:ogN(g,'a',0,20,d.a),o:ogN(g,'o',-9.99,9.99,d.o),d:ogN(g,'d',.1,99.9,d.d),w:Math.round(ogN(g,'w',0,2,d.w)),on:g.on===0?0:1,s:Math.round(ogN(g,'s',0,3,d.s))})};
const ogO=(o,d,t0=osT(2e-6),t1=osT(.1))=>{o=o||{};const D=osIni(JSON.parse(JSON.stringify(d))),r=o.tr||{},u=o.cu||{},q=(v,m,d)=>[0,1].map(i=>{const z=+(v||[])[i];return isFinite(z)?cl(z,-m,m):d[i]});for(const i of[0,1]){const c=(o.c||[])[i]||{},e=D.c[i];D.c[i]={on:c.on===undefined?e.on:c.on?1:0,v:Math.round(ogN(c,'v',0,9,e.v)),p:ogN(c,'p',-4,4,e.p),ac:Math.round(ogN(c,'ac',0,2,0)),inv:c.inv?1:0}}
 D.run=o.run===0?0:1;D.t=Math.round(ogN(o,'t',t0,t1,d.t));D.x=ogN(o,'x',-7.6,7.6,d.x);D.tr={s:r.s?1:0,l:ogN(r,'l',-40,40,0),e:r.e?1:0,m:r.m?1:0};D.cu={on:u.on===undefined?d.cu.on:u.on?1:0,t:Math.round(ogN(u,'t',0,3,d.cu.t)),l:Math.round(ogN(u,'l',0,2,d.cu.l)),s:u.s===undefined?d.cu.s:u.s?1:0,x:q(u.x,7.6,d.cu.x),y:q(u.y,4,d.cu.y)};
 D.me=(Array.isArray(o.me)?o.me:[]).filter(m=>Array.isArray(m)&&(m[0]===0||m[0]===1)&&OSM[m[1]]).slice(0,8);D.aq=o.aq?1:0;D.ma=Math.round(ogN(o,'ma',0,2,0));D.mp=ogN(o,'mp',-4,4,0);D.mv=Math.round(ogN(o,'mv',0,9,6));return D};
// en qué columna de la pantalla (cuadros desde el centro) está el instante t de la señal, o null si queda fuera
const osPt=(o,R,T,t)=>{if(!T||!R)return null;const td=OST[o.t],p=T/td;let x=o.x+(t-((R.t0%T)+T)%T)/td;x-=Math.floor((x+7.6)/p)*p;return x<=7.6?x:null};
/* ----- fila del panel que depende de la pestaña. C(): {L: [[clave, rótulo]…], cur(), go(k), lab} o null si no toca ----- */
function mcCx(C,n=3){const row=mcRow('segs cxt'),B=[];row.setAttribute('role','group');for(let i=0;i<n;i++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>{const c=C();if(c&&c.L[i])c.go(c.L[i][0])};row.appendChild(b);B.push(b)}
 MC.push(()=>{const c=C();row.style.visibility=c?'':'hidden';if(!c)return;row.setAttribute('aria-label',c.lab);const k=c.cur();B.forEach((b,i)=>{const q=c.L[i],d=q?'':'none';if(b.style.display!==d)b.style.display=d;if(!q)return;if(b._t!==q[1]){b._t=q[1];b.innerHTML=q[1]}const on=q[0]===k;if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})});return row}

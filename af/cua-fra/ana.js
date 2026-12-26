/* ================= lo que hace el osciloscopio viejo ================= */
// os: los demás mandos del osciloscopio, que se abren en X-Y, con los dos canales en continua y los mandos finos en su tope calibrado. Las perillas, de −1 a 1 (las finas, bv, v1 y v2, de 0 a 1): horizontal (ph), posición de cada canal (p1, p2), intensidad (in), foco (fo) y nivel (nv); t, tiempo por división (20, X-Y); md, modo de disparo; fu, su fuente; mv, modo vertical; a1, a2: alterna, masa o continua; y las teclas
const OSI={ph:.13,p1:-.21,p2:.15,in:.38,fo:-.17,nv:-.11,bv:1,v1:1,v2:1,t:20,md:0,fu:0,mv:2,a1:2,a2:2,x10:0,alt:0,pe:0,cho:0,inv:0};
// la traza. En X-Y: en rampa, la curva entera entre la tensión mínima y la máxima; en manual, un punto. En la descarga, la corriente salta de un valor a otro
// Al canal 1 llega la décima parte de la tensión de aceleración y al 2, la salida del amplificador; la rampa se repite TRA veces por segundo. Con el tiempo en el eje horizontal, la imagen solo se queda quieta si hay disparo: si no, corre (en AUTO) o no hay traza (en NORM)
const TRA=50,haz=()=>{const o=S.os;return [Math.pow((o.in+1)/(OSI.in+1),1.6),1+5*Math.abs(o.fo-OSI.fo)]};
function traza(f){D.td=.07;const o=S.os,j=D.des>0?(D.fl=.55+.9*rnd()):(D.fl=1),key=[S.uo,S.um,S.ux,S.man,S.gn,S.xs,S.ys,S.oo,UEf(),S.ug,D.fc.toFixed(2),D.tb.toFixed(1),j.toFixed(2),D.ov].join('|');if(key===D.key&&!f&&!D.lib)return false;D.key=key;
 const T=D.tb,ub=UB(),a=loU(),n=S.man||!S.uo?0:Math.max(1,Math.round((hiU()-a)*10)),V=[[],[]];for(let i=0;i<=n;i++){const u=n?a+(hiU()-a)*i/n:a;V[0].push(u/10);V[1].push(uY(fhI(u,T,D.fc,UEf())*(u>ub?j:1)))}
 // cada canal, en divisiones: alterna (sin su valor medio), masa o continua; con el mando fino, algo menos sensible
 const can=(v,m,k,g)=>{const c=m?0:v.reduce((p,q)=>p+q,0)/v.length;return v.map(q=>m===1?0:(q-c)/k*g)},Y1=can(V[0],o.a1,VDV[S.xs],.4+.6*o.v1),Y2=can(V[1],o.a2,VDV[S.ys],(.4+.6*o.v2)*(o.inv?-1:1)),dx=(o.ph-OSI.ph)*6.5,d1=(o.p1-OSI.p1)*6,d2=(o.p2-OSI.p2)*6;let Q=[];D.lib=0;
 if(o.t>19)Q=Y1.map((x,i)=>[o.x10?5+(x+dx-5)*10:x+dx,Y2[i]+d2]);
 else{const en=(Y,p)=>{if(!n)return Y[0];const q=(p-Math.floor(p))*n,i=Math.min(n-1,Math.floor(q));return Y[i]+(Y[i+1]-Y[i])*(q-i)},G=o.fu===0?Y1:o.fu===1?Y2:null,F=G&&G.map((m=>q=>q-m)(G.reduce((p,q)=>p+q,0)/G.length)),L=(o.nv-OSI.nv)*5,s=o.pe?-1:1; // el disparo va en alterna: el nivel se cuenta desde el valor medio de la señal
  let p0=o.fu===2?0:null;
  if(F&&n){for(let i=0;i<n&&p0===null;i++)if((F[i]-L)*s<=0&&(F[i+1]-L)*s>0)p0=(i+(L-F[i])/(F[i+1]-F[i]))/n;if(p0===null&&(F[n]-L)*s<=0&&(F[0]-L)*s>0)p0=0}
  if(p0===null&&o.md!==1){p0=n?rnd():0;D.lib=n?1:0}
  if(p0!==null){const m=TDV[o.t]*(2.5-1.5*o.bv)*TRA,N=460,una=(Y,d)=>{for(let i=0;i<=N;i++){const x=10*i/N;Q.push([x+dx,en(Y,p0+(o.x10?4.5+x/10:x)*m)+d,i&&i<N?1:0])}};if(o.mv===3)una(Y1.map((v,i)=>v+Y2[i]),d1+d2);else{if(o.mv!==1)una(Y1,d1);if(o.mv)una(Y2,d2)}}}
 D.tr=Q;D.ver++;OSC.tz.haz(...haz());OSC.tz.set(Q,!!S.oo&&Q.length>0);return true}
function setV(i,k){k=cl(Math.round(k),0,VDV.length-1);const q=i?'ys':'xs';if(k===S[q])return;S[q]=k;SON.selector(PSO.osc());sig()}
// los demás mandos del osciloscopio
function setO(k,v){const o=S.os;v=k==='t'?cl(Math.round(v),0,20):OSC.c[k]?cl(Math.round(v),0,OSC.c[k].n-1):OSC.t[k]?(v?1:0):cl(v,osF(k)?0:-1,1);if(v===o[k])return;o[k]=v;D.ov++;if(k==='t')SON.selector(PSO.osc());else if(OSC.c[k])SON.tecla(PSO.osc(),.9);else if(OSC.t[k])SON.boton(PSO.osc(),.6);sig()}
function setOo(){S.oo=S.oo?0:1;SON.interruptor(PSO.osc(),.6);D.key='';sig()}

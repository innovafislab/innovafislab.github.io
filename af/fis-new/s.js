/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: las ruedas del carrito, de plástico duro, sobre el raíl de metal, muy flojas y según lo deprisa que va; las pesas, que dan en el suelo, y el carrito, que llega al tope, corcho contra corcho. El disparador no hace ruido y el cronómetro no pita: solo se oye, muy flojo, el clic de sus pulsadores
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
clicT=()=>SON.golpe('tecla',{v:.06,pos:TMG.getWorldPosition(V3())});
// rodar: el ruido blanco de son.js, cambiado por mil quinientos toquecitos por segundo, cada uno con el timbre corto y apagado de una rueda dura en el metal. Con el ruido liso parecía el mar; con menos toques, un motor
{let b=null;const hace=()=>{const F=44100,n=Math.round(4.3*F),o=new Float32Array(n),rn=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11),gs=()=>{let s=0;for(let i=0;i<6;i++)s+=rn();return (s-3)*1.414};
 for(let i=1500*4.3;i>0;i--){const j=Math.floor(rn()*n),a=Math.exp(.8*gs())*(rn()<.5?-1:1),k=1+.12*gs();for(const [f,g,d] of[[700,1,.0009],[1600,.8,.0007],[3100,.4,.0004]]){const w=2*Math.PI*f*k/F,q=Math.exp(-1/(d*F)),c=2*q*Math.cos(w),q2=q*q;let y=0,y1=-a*g*Math.sin(w)/q;for(let t=0;t<5*d*F;t++){o[(j+t)%n]+=y;const z=c*y-q2*y1;y1=y;y=z}}}
 let m=0;for(const x of o)m+=x*x;m=.25/Math.sqrt(m/n);for(let i=0;i<n;i++)o[i]=Math.tanh(o[i]*m);return o};
 Object.defineProperty(SON.B,'bl',{get:()=>b||(b=hace()),set(){},enumerable:true});ENSAYO.push(()=>SON.B.bl)}
const pCa=()=>CAR.localToWorld(V3(.065,0,0)),pPe=()=>MAS.getWorldPosition(V3()),pTo=()=>MO.localToWorld(V3(mm(TPN.x-TBO),mm(NEW.yc+22),0)),sRo=SON.soplo(pCa,{f:1000,q:.35,bl:true,s:.05}),sBa=SON.soplo(pCa,{f:240,q:.5,s:.05}),sGi=SON.motor(pCa,{n:2,R:[[300,1,1]],lo:400,hi:2400,am:.18,s:.05});let vR=0,dR=0;
function sonar(dt){
 // la velocidad que se ve, también a cámara lenta; cuando lo trae la mano, más flojo
 if(dt>0){vR+=((D.f?Math.abs(D.d-dR)/dt:0)-vR)*.6;dR=D.d;const u=Math.min(1.4,vR/.9),k=u<.02?0:Math.pow(u,1.15)*(D.f===3?.6:1);sRo.set(.050*k,1000*(.72+.32*u));sBa.set(.072*k,240*(.72+.32*u));sGi.set(vR/(Math.PI*.022),0,.0085*k)}
 {const o=D.f===1&&D.d>=PM_.Ds;if(cam('suelo',o)&&o){const p=pPe();SON.golpe('pesa',{v:.10,r:1,pos:p});SON.golpe('suelo',{v:.09,pos:p});SON.golpe('pesa',{v:.030,r:1.22,pos:p,t:.075});SON.golpe('pesa',{v:.012,r:1.35,pos:p,t:.13})}}
 {const o=D.f===1&&D.d>=PM_.Dt;if(cam('tope',o)&&o){const q=Math.min(1,D.L.vf/1.2),p=pTo();SON.golpe('madera',{v:.15*q,r:.62,pos:p});SON.golpe('goma',{v:.09*q,r:1.15,pos:p})}}}

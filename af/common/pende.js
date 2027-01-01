/* ================= el vaivén de lo que cuelga de un hilo ================= */
// Una pesa que cuelga de un hilo nunca baja del todo quieta: se mece un milímetro o dos, como un péndulo que se alarga mientras baja, y se va parando. Es solo lo que se ve: ninguna medida lo tiene en cuenta
// pende(l, o): l(), de donde cuelga el hilo al centro de lo que cuelga (m); o.c, lo que lo frena (1/s); o.m, lo más que se aparta (m); o.g(), la gravedad que nota, si acelera. Devuelve V: x y z, lo que se aparta ese centro de la vertical, hacia los lados y hacia delante (m); ax() y az(), lo mismo, en ángulo; mece(a), un empujón que lo aparta unos a metros; paso(dt, s), que lo mueve y dice si sigue moviéndose (s: lo que se sigue meciendo por sí solo, mientras baja); quieto(), a la vertical; para(), quieto donde esté, como al tocar el suelo
// Sus números al azar van aparte de los de la medida, para no cambiar el orden de estos
const pende=(l,o={})=>{let S=1+Date.now()%2147483646;const r=()=>(S=S*16807%2147483647)/2147483647,n=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.28319*r()),c=o.c??.8,M=o.m??.003,g=o.g||(()=>9.8),V={x:0,z:0,u:0,w:0};
 V.mece=a=>{const v=a*(.75+.5*r())*Math.sqrt(9.8/l());V.u+=r()<.5?-v:v;V.w+=v*(1.1*r()-.55)};V.quieto=()=>{V.x=V.z=V.u=V.w=0};V.para=()=>{V.u=V.w=0};V.ax=()=>V.x/l();V.az=()=>V.z/l();
 V.paso=(dt,s=0)=>{if(!s&&!V.x&&!V.z&&!V.u&&!V.w)return false;const k=g()/l(),w=Math.sqrt(k),N=Math.max(1,Math.ceil(dt/.01)),h=dt/N,f=s*w*Math.sqrt(2*c*dt);if(f){V.u+=f*n();V.w+=.6*f*n()}
  for(let i=0;i<N;i++){V.u-=(k*V.x+c*V.u)*h;V.x+=V.u*h;V.w-=(k*V.z+c*V.w)*h;V.z+=V.w*h}
  const e=Math.hypot(V.x,V.z,V.u/w,V.w/w);if(e>M){const q=M/e;V.x*=q;V.z*=q;V.u*=q;V.w*=q}else if(!s&&e<8e-5)V.quieto();return true};
 return V};

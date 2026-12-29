// escribe la escena de al.c: node escena.js carril|carrito|tubo salida.txt
const fs=require('fs'),D=__dirname+'/',src=fs.readFileSync(D+'../../common/fis_new.js','utf8'),SEC_=eval('('+/const SEC_=(.*?);\n/.exec(src)[1]+')');eval(fs.readFileSync(D+'sec.js','utf8').replace('const secAL','var secAL'));
const que=process.argv[2],AL=JSON.parse(fs.readFileSync(D+'al.json','utf8')),{A,at,ab,dif,P,F,p,f}=AL;
const cu=(L,dy,dz,m)=>`${L.length} ${m.join(' ')}\n`+L.map(q=>[(q[0]+dz)/1000,(q[1]+dy)/1000,q[2],q[3],q[4]??0].map(v=>v.toFixed(7)).join(' ')).join('\n'),
 plan=S=>{const o=[];S.forEach((a,i)=>{const b=S[(i+1)%S.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];o.push([a[0],a[1],...n],[b[0],b[1],...n])});return o};
const ca=secAL(SEC_(1)),co=secAL(SEC_(0,1)),me=[1,...A,at,ab,dif],B=[];
const TB=AL.tubo,tu=Array.from({length:TB.n+1},(_,i)=>{const a=-Math.PI+2*Math.PI*i/TB.n,c=Math.cos(a),s=Math.sin(a);return [TB.r*c,TB.r*s,c,s,i]});
if(que==='carril')B.push(cu(ca.Q,55,0,me));else if(que==='tubo')B.push(cu(tu,TB.y,0,[1,...TB.A,TB.at,TB.ab,TB.dif]),cu(ca.Q,55,0,me));else B.push(cu(co.Q,100.3,0,me),cu(ca.Q,55,0,me));
// la mesa y, detrás, la canaleta de enchufes, que también son largas en la misma dirección
B.push(cu(plan([[235,-30],[235,0],[-800,0],[-800,-30]]),0,0,[0,...AL.mesa,.25,.25,1]));
{const d=[[78,0],[78,83],[75.5,84],[75.5,86],[79.5,87],[80.4,90],[80.5,95],[78.5,103],[74,109.5],[68,112],[40,112]],S=[...d,...d.slice().reverse().map(p=>[-p[0],p[1]])];B.push(cu(plan(S),0,-385,[0,...AL.canal,.18,.18,1]))}
const n=que==='tubo'?TB.n:(que==='carril'?ca:co).n;fs.writeFileSync(process.argv[3],`${Math.round(n)+1} ${P} ${F} ${p.map(v=>v*Math.PI/180).join(' ')} ${f.map(v=>v*Math.PI/180).join(' ')} ${B.length}\n`+B.join('\n')+'\n');console.log(que,'casillas',n+1);

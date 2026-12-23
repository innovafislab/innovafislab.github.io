const EST=osIni({c:[{on:1,v:6,p:2,ac:0,inv:0},{on:1,v:6,p:-2,ac:0,inv:0}],t:osT(2e-3),x:-5,cu:{on:1,t:3,l:0,s:1,x:[-4.4,-2.9],y:[1,-1]}}),tau=1.04e-3,Ts=.02,vR=(i,t)=>{let q=(t/Ts)%1;if(q<0)q+=1;const s=q<.5?1:-1,u=(q<.5?q:q-.5)*Ts,e=2*Math.exp(-u/tau)/(1+Math.exp(-Ts/2/tau));return i?s*(1-e):s*(1-.048*e)},SEN={per:Ts,v:vR};let TR=null;
const OS=osciDig({k:'osc',trazo:(x,w,h,s)=>osPinta(x,w,h,s)});OS.sit(0,-.10,0);
const EG=gdIni(),GE=genDDS({k:'gen',trazo:(x,w,h,s)=>gdPinta(x,w,h,s)});GE.sit(-.30,-.02,0);
const PLB=placaIns({k:'pla'});PLB.sit(0,.18,0);const RS=new Resis(2);RS.pinta(0,1000);RS.pinta(1,4700);
const CO=new Cuerpo(PLB.g);RS.pone(CO,0,MX(PI.x(24),PI.H,PI.z('h')),.0127,.0062,-.004);RS.pone(CO,1,MX(PI.x(10),PI.H,PI.z('c')),.0102,.0012,-.004);piCon(CO,piCer('105'),MX(PI.x(30),PI.H,PI.z('h')),.00254,.0050);piCho(CO,'103',MX(PI.x(46),PI.H,PI.z('g')),.00254,.0032);
const c1=coco(CO,MX(PI.x(19),PI.H+.0060,PI.z('h'),-.5,Math.PI+.4),'r',1),c2=coco(CO,MX(PI.x(31),PI.H+.0040,PI.z('h'),-.5,Math.PI-.5),'k',1),c3=coco(CO,MX(PI.x(52),PI.H+.0100,PI.z('b'),-.3,.3),'k',.62);
sonda(CO,MX(PI.x(29),PI.H+.0060,PI.z('h'),.14,.25),'y');cxNeg(CO,MX(-.12,.02,0,0,.3));cxBif(CO,MX(-.12,.006,.04,0,.9));CO.done();

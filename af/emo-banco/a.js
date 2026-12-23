
const P1=polimetro({x:-.10,z:.10,a:.15,k:'p1',pos:'DCV20',cl:{V:['r',-90],COM:['b',-90]}}),P2=polimetro({x:.05,z:.10,a:0,k:'p2',pos:'ACA10',cl:{'10A':['r',-60],COM:['b',-90]}});
const RH=reostato({k:'re',R:10,I:'5,7 A',n:150,cl:{w:['r',-20],e:['b',-90]}});RH.sit(.25,.10,-.25);RH.set(.35);
const CJ=apa('cj'),BJ=new Body(CJ.g),PM1=cajaM(0,0,0);BJ.push(PM1);cajaAZ(BJ,.225,.168,.200);mandoAZ(BJ,MX(-.05,.10,0));for(const [i,c] of ['r','b','y','k','g'].entries())hemb(BJ,MX(-.08+i*.03,.05,0),c);espaldaPH(BJ,.225,.168,.200,.05,.05,['Fuente','230 V'],'x');const E1=enM(PM1,clav(BJ,MX(-.08,.05,.0008),'r',-60)),E2=enM(PM1,clav(BJ,MX(-.05,.05,.0008),'b',-90));BJ.pop();pieAZ(BJ,PM1,.225,.10,.2);BJ.done();CJ.sit(-.12,-.12,0);
const CB=new Body(SC);cabo(CB,CJ.sal(E1),P1.sal(P1.cl.V));cabo(CB,CJ.sal(E2),P1.sal(P1.cl.COM));cabo(CB,P2.sal(P2.cl['10A']),RH.sal(RH.cl.w));cabo(CB,P2.sal(P2.cl.COM),RH.sal(RH.cl.e));CB.done();
mesaT(0,.20,0,'INTENSIDAD','I₁, en amperios');

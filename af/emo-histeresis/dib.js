{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/emo_his.py): m, la fracción de dominios orientados (B); h, la excitación. Primera imanación, vuelta a cero y el ciclo completo
DIBG('.his',(s,P)=>{const E=DE(P),X=254,Y=96,HM=70,HC=20,BS=55,f1=h=>BS*Math.tanh((h-HC)/19),f2=h=>-f1(-h),vi=h=>BS*Math.tanh(h/30)*Math.min(1,.55+h/90),do_=[...E.dom.children],an=do_.map((_,i)=>(i*137.5+40)%360-180);
 // el camino entero: [h, b] en cada momento
 const cam=(k,q)=>k===0?[0,0]:k===1?(h=>[h,vi(h)*(1-DTR(h,55,70))+f2(HM)*DTR(h,55,70)])(HM*DSU((q-.5)/3.2)):k===2?(h=>[h,f2(h)])(HM*(1-DSU((q-.4)/2.4))):(u=>u<.36?[-HM*u/.36,f2(-HM*u/.36)]:(h=>[h,f1(h)])(-HM+2*HM*(u-.36)/.64))(DTR(q,.4,5.2)),tr=(k,q)=>{const p=[];for(let j=1;j<=k;j++){const T=j<k?[0,4.6,4.6,7][j]:q;for(let i=0;i<=46;i++){const [h,b]=cam(j,T*i/46);p.push(DF(X+h)+' '+DF(Y-b))}}return p.length?'M'+p.join('L'):''};
 const lazo=()=>{let d='';for(let h=-HM;h<=HM;h+=3)d+=(d?'L':'M')+DF(X+h)+' '+DF(Y-f1(h));for(let h=HM;h>=-HM;h-=3)d+='L'+DF(X+h)+' '+DF(Y-f2(h));return d+'Z'};
 return {T:[3.6,4.6,4.8,7.4],ini:[0,1],pinta(k,q,dt){const [h,b]=cam(k,q),g=k===0&&dt?DSU(q/.8):0,m=k===0&&dt?(1-g)*.95:b/BS;E.cu.setAttribute('d',k?tr(k,q):'');DA(E.pu,{cx:X+h,cy:Y-b,r:k?4:0});E.are.setAttribute('d',k===3&&q>5.2?lazo():'');E.are.setAttribute('opacity',(.2*DTR(q,5.2,5.8)).toFixed(2));
  do_.forEach((e,i)=>{const s=m<0?180:0,a=Math.abs(m),w=DSU(DTR(a*1.12,((i*7)%18)/18*.8,((i*7)%18)/18*.8+.3));let d=an[i]-s;d=((d+540)%360)-180;DX(e,40+(i%9)*13.8,160+(i/9|0)*22,s+d*(1-w))});
  DV(E.bs,k===1?DTR(q,3.4,3.8):k>1?1:0);DV(E.br,k===2?DTR(q,2.7,3.1):k===3?1:0);DV(E.hc,k===3?DTR(q,1.1,1.5):0)}}});
}

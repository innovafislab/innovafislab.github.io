{
//@@FILE cua_dib.js
// El dibujo de la guía (af/esq/flu_ond.py): las barras se abren y se cierran, muy despacio y exagerado; el aire se aprieta y se separa. Las dos ondas van a la par al principio, en el centro y al final
DIBG('.ond',(s,P)=>{const E=DE(P),X=148,W=186,ba=P.l('ba'),pu=[...E.pu.children].map((e,i)=>({e,x:82+8.6*(i%26)})),w1=u=>Math.sin(2*Math.PI*11*(u-X)/W),w2=u=>Math.sin(2*Math.PI*9*(u-X)/W),B=(X,d)=>`M${DF(X-16-d)} 30Q${X-16} 64 ${X-16} 94a16 16 0 0 0 32 0Q${X+16} 64 ${DF(X+16+d)} 30H${DF(X+9+d)}Q${X+9} 64 ${X+9} 94a9 9 0 0 1 -18 0Q${X-9} 64 ${DF(X-9-d)} 30Z`;let h=0;
 return {T:[6,5.6,6.4],ini:[0,.4],pinta(k,q,dt){h+=dt;const a=k===0;ba[0].setAttribute('d',B(46,4.5*Math.sin(2*Math.PI*1.65*h)));ba[1].setAttribute('d',B(104,4.5*Math.sin(2*Math.PI*1.35*h)));
  DV(E.ai,a?DTR(q,0,.4):0);DV(E.tm,a?1:0);DV(E.d2,a?0:1);DV(E.do,a?0:1);DV(E.ts,a?0:1);if(a)for(const o of pu)DA(o.e,{cx:o.x+5.2*Math.sin(2*Math.PI*(1.65*h-(o.x-60)/54))});
  // lo que se ha dibujado ya
  const u=X+W*(k===1?DCL(q/3,.01,1):1);E.ej.setAttribute('d',a?'M82 134H334':'M148 112H334');if(a)E.su.setAttribute('d',DCU(x=>134-13*Math.sin(2*Math.PI*(1.65*h-(X+W-x)/54)),82,X+W,120));else{E.su.setAttribute('d',DCU(x=>112-14*(w1(x)+w2(x)),X,u,240));if(k===1){E.o1.setAttribute('d',DCU(x=>48-15*w1(x),X,u,240));E.o2.setAttribute('d',DCU(x=>48-15*w2(x),X,u,240))}}
  if(k===2&&q<.1){E.o1.setAttribute('d',DCU(x=>48-15*w1(x),X,X+W,240));E.o2.setAttribute('d',DCU(x=>48-15*w2(x),X,X+W,240))}
  const v=k===1?DTR(q,3,3.4):k===2?1-DTR(q,2.7,3.1):0;DV(E.ve,v);{const c=X+W*(k===2?DMZ(.5,.75,DSU((q-.3)/.8)):.5),o=k===2&&q>.7;DA(E.vb,{x:c-10});DX(E.v1,c,0);DX(E.v2,c,0);DV(E.v1,o?0:v);DV(E.v2,o?v:0)}DV(E.bt,k===2?DTR(q,3,3.4):0)}}});
}

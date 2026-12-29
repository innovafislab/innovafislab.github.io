// la práctica entera, como un alumno: P=_mec-gir.html node ev.js mec-gir_med.js
(()=>{window.__frz=true;const A=__app,D=A.D,HP=A.HP,S=A.S(),paso=A.paso,out={},g=9.8,m=.070,
 recta=(x,y)=>{const n=x.length,sx=x.reduce((a,b)=>a+b),sy=y.reduce((a,b)=>a+b),sxx=x.reduce((a,b)=>a+b*b,0),sxy=x.reduce((a,b,i)=>a+b*y[i],0),syy=y.reduce((a,b)=>a+b*b,0),a=(n*sxy-sx*sy)/(n*sxx-sx*sx),b=(sy-a*sx)/n,e=Math.sqrt(y.reduce((q,v,i)=>q+(v-a*x[i]-b)**2,0)/(n-2)*n/(n*sxx-sx*sx));return {a,b,e,r:(n*sxy-sx*sy)/Math.sqrt((n*sxx-sx*sx)*(n*syy-sy*sy))}},hasta=(f,t=200)=>{let k=0;while(!f()&&k++<t*60)paso(1/60);return k<t*60};
 // piezas: en el calibre, a 0,05 mm; en la regla, a medio milímetro
 const r=Math.round(HP.r*2000/.05)*.05/2000,rs=Math.round(HP.rs*2000)/2000;out.piezas={r,rs,real:[HP.r,HP.rs]};
 // parte 1: ocho alturas, tres veces cada una
 const H=[],T2=[],tab=[];for(let i=0;i<8;i++){const h=+(.24+.08*i).toFixed(3),t=[];A.setH(h);hasta(()=>D.y===h);for(let k=0;k<3;k++){A.soltar();hasta(()=>D.e===1);hasta(()=>D.e===2&&D.w===0);t.push(S.t)}H.push(h);T2.push(t.reduce((a,b)=>a+b*b,0)/3);tab.push([h,...t])}
 {const q=recta(H,T2),I=(q.a*m*g*r*r-2*m*r*r)/2,e=q.e*m*g*r*r/2;out.I={tab,a:+q.a.toFixed(3),b:+q.b.toFixed(3),r:+q.r.toFixed(6),I:+I.toFixed(6),err:+e.toFixed(6),real:+HP.I.toFixed(6),dif:((I/HP.I-1)*100).toFixed(2)+' %'}}
 // parte 2: ocho medidas sin volver a tirar de la cuerda
 A.setPart(1);if(D.e===4){A.setCx(0);out.equilibra=hasta(()=>A.equ());A.tirar()}hasta(()=>D.e===0&&S.tr>0);const X=[],Y=[],tb=[];for(let i=0;i<8;i++){if(i){A.medir();hasta(()=>S.tr>0)}const a=S.tr;A.colgar();if(!hasta(()=>D.e===5)||!hasta(()=>D.vt===1&&S.tp>0)){out.fallo=i;break}A.colgar();hasta(()=>D.e===0);A.medir();hasta(()=>S.tr>0);const b=S.tr;X.push(S.tp);Y.push(2/(a+b));tb.push([a,b,S.tp])}
 {const q=recta(X,Y),I=m*g*rs/(4*Math.PI**2*q.a),e=I*q.e/q.a;out.II={tb,a:+q.a.toFixed(4),b:+q.b.toFixed(3),r:+q.r.toFixed(6),I:+I.toFixed(6),err:+e.toFixed(6),real:+HP.I.toFixed(6),dif:((I/HP.I-1)*100).toFixed(2)+' %'}}
 return out})()

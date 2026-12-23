/* Vidriería del oscilador de Flammersfeld. Longitudes en unidades de la escena.
 * Las tubuladuras se unen al contorno de los recipientes por su línea de corte.
 * Las dos superficies del tubo de precisión comparten la misma ranura oblicua.
 * INNOVA-FIS-LAB · CC BY-NC-SA 4.0 */
(function(){
  'use strict';
  function mesh(T,vertices,normals,faces) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    g.setIndex(faces);
    if(normals)g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    else g.computeVertexNormals();
    return g;
  }
  // El perfil se recorre desde la base hasta el cuello. El eje del ramal
  // pertenece al plano x,y. La parte de la pared atravesada queda abierta.
  function vessel(T,profile,n,p,d,r,L) {
    const side=Math.sign(d.x),ca=Math.abs(d.x),sa=d.y,rows=[],rim=[];
    const data=[],normals=[],faces=[];
    const span=14;
    function axis(rho,y){return ca*(y-p.y)-sa*(rho-side*p.x)}
    // La línea de corte se muestrea más densamente cerca de los extremos.
    // Se conservan las filas del perfil original para mantener la curvatura.
    for(let i=0;i<profile.length;i++){
      const [x,y]=profile[i];rows.push([x,y]);
      const a=axis(x,y);if(i+1===profile.length||a>=r)continue;
      const [X,Y]=profile[i+1],b=axis(X,Y);
      if(b<=-r||b<=a)continue;
      for(let j=0;j<=span;j++){
        const u=-r*Math.cos(Math.PI*j/span);
        if(u>a+1e-8&&u<b-1e-8){
          const t=(u-a)/(b-a);rows.push([x+(X-x)*t,y+(Y-y)*t])
        }
      }
    }
    function quad(a,b,c,e){
      if(side===-1)faces.push(a,b,c,b,e,c);
      else faces.push(a,c,b,b,c,e);
    }
    for(let i=0;i<rows.length;i++){
      const [x,y]=rows[i],u=axis(x,y);
      const [X,Y]=rows[Math.min(rows.length-1,i+1)],[x0,y0]=rows[Math.max(i-1,0)];
      const l=Math.hypot(X-x0,Y-y0),nx=(Y-y0)/l,ny=(x0-X)/l;
      let cut=0;
      if(Math.abs(u)<=r+1e-8&&(x-side*p.x)*ca+(y-p.y)*sa>0){
        if(Math.abs(u)<r-1e-8){
          let a=0,b=Math.PI*.5;
          for(let k=0;k<23;k++){
            const t=(a+b)*.5,v=axis(x*Math.cos(t),y);
            if(v*v+(x*Math.sin(t))**2<r*r)a=t;else b=t;
          }
          cut=(a+b)*.5
        }
        rim.push([side*x*Math.cos(cut),y,x*Math.sin(cut)]);
      }
      for(let j=0;j<=n;j++){
        const t=cut+(2*Math.PI-2*cut)*j/n,C=side*Math.cos(t),S=Math.sin(t);
        const b=i*(n+1)+j;
        data.push(C*x,y,S*x);normals.push(C*nx,ny,S*nx);
        if(i&&j)quad(b-n-2,b-n-1,b-1,b);
      }
    }
    // El manguito nace de los propios puntos del borde, incluido el reverso.
    const edge=rim.concat(rim.slice(1,-1).reverse().map(([x,y,z])=>[x,y,-z]));
    const start=data.length/3,m=edge.length;
    for(let j=0;j<m;j++){
      const [x,y,z]=edge[j],t=(x-p.x)*d.x+(y-p.y)*d.y;
      const a=x-p.x-t*d.x,b=y-p.y-t*d.y;
      data.push(x,y,z,x+(L-t)*d.x,y+(L-t)*d.y,z);
      normals.push(a/r,b/r,z/r,a/r,b/r,z/r);
      const k=start+j*2,w=start+(j+1)%m*2;
      quad(k,w,k+1,w+1);
    }
    return mesh(T,data,normals,faces)
  }
  // El ancho del corte se mide en sentido vertical. El barrido de la ranura
  // a través del espesor conserva su anchura y une ambas paredes de vidrio.
  function precision(T,ri,ro,bottom,top,y,angle,length,rise,width){
    const seam=16,n=112,edges=[];
    const a=length*.5/ri;
    function tube(r){
      const pts=[],normals=[],faces=[],slot=[];
      for(let i=0;i<=seam+n;i++){
        const u=i/seam-.5;
        const t=angle+(i<=seam?2*u*a:a+(2*Math.PI-2*a)*(i-seam)/n);
        const X=Math.sin(t),Z=Math.cos(t);
        const mid=y+rise*(i<=seam?u:.5-(i-seam)/n);
        const row=[bottom,mid-.5*width,mid+.5*width,top];
        if(i<=seam)slot.push([[X*r,row[1],Z*r],[X*r,row[2],Z*r]]);
        for(let j=0;j<4;j++){
          pts.push(X*r,row[j],Z*r);normals.push(X,0,Z);
          const k=i*4+j;
          if(i&&j&&(j!==2||i>seam))faces.push(k-5,k-1,k-4,k-1,k,k-4)
        }
      }
      edges.push(slot.map(q=>q[0]).concat(slot.map(q=>q[1]).reverse()));
      return mesh(T,pts,normals,faces)
    }
    const inner=tube(ri),outer=tube(ro),pts=[],faces=[];
    for(let i=0;i<edges[0].length;i++){
      const j=(i+1)%edges[0].length,k=i*4;
      pts.push(...edges[0][i],...edges[0][j],...edges[1][i],...edges[1][j]);
      faces.push(k,k+1,k+2,k+1,k+3,k+2)
    }
    return {inner,outer,cut:mesh(T,pts,null,faces)}
  }
  window.MeteoGlass={vessel,precision};
})();

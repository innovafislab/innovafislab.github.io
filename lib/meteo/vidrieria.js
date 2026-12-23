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
  // Dos tubos concéntricos a lo largo del mismo eje. Las rectas solo
  // necesitan sus extremos. Las dos coordenadas UV guardan la tangente
  // del eje en el plano del codo, que se usa al calcular el reflejo interior.
  function elbow(T,r,y0,y1,xEnd,radius){
    const xyz=[],normal=[],axis=[],faces=[],n=28,turn=14;
    function ring(x,y,c,s){
      const start=xyz.length/3;
      for(let j=0;j<n;j++){
        const a=j*2*Math.PI/n,t=Math.cos(a),z=Math.sin(a);
        xyz.push(x+r*c*t,y+r*s*t,r*z);
        normal.push(c*t,s*t,z);axis.push(-s,c);
        if(!start)continue;
        const u=start+j,v=start+(j+1)%n;
        faces.push(u-n,u,v-n,v-n,u,v);
      }
    }
    ring(0,y0,1,0);
    for(let i=0;i<=turn;i++){
      const c=Math.cos(i*Math.PI/(2*turn)),s=Math.sin(i*Math.PI/(2*turn));
      ring(radius*(c-1),y1+radius*(s-1),c,s);
    }
    ring(xEnd,y1,0,1);
    const g=mesh(T,xyz,normal,faces);
    g.setAttribute('uv',new T.Float32BufferAttribute(axis,2));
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
      const [x,y,nx,ny]=profile[i];rows.push(profile[i]);
      const a=axis(x,y);if(i+1===profile.length||a>=r)continue;
      const [X,Y]=profile[i+1],b=axis(X,Y);
      if(b<=-r||b<=a)continue;
      for(let j=0;j<=span;j++){
        const u=-r*Math.cos(Math.PI*j/span);
        if(u>a+1e-8&&u<b-1e-8){
          const t=(u-a)/(b-a),row=[x+(X-x)*t,y+(Y-y)*t];
          if(nx!=null&&profile[i+1][2]!=null){
            const sx=nx+t*(profile[i+1][2]-nx),sy=ny+t*(profile[i+1][3]-ny);
            const s=Math.hypot(sx,sy);row.push(sx/s,sy/s);
          }
          rows.push(row)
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
      const l=Math.hypot(X-x0,Y-y0),nx=rows[i][2]??(Y-y0)/l,ny=rows[i][3]??(x0-X)/l;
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
  // Refracción de los frascos vacíos. El parámetro de impacto b y el
  // radio interior ratio están expresados en radios exteriores. Por simetría,
  // el ángulo final vale el doble de la diferencia de giros de media
  // envolvente. Para el frasco cilíndrico se usa el plano normal a su eje.
  // La intersección con el soporte se aproxima por un plano tras el vaso.
  // Se ejecuta en el reverso, antes del tubo que penetra en el matraz.
  function shell(T,y,r,t,h=0){
    return {shape:new T.Vector4(y,r,1-t/r,h),shader:`
      vec3 v=wp-cameraPosition;
      vec3 P=(wp-centre)/shell.y;
      vec3 I=-V;
      float limit=1.,eta2=2.169729;
      if(shell.w>0.){
        limit=(1.-smoothstep(.88,1.046,abs(P.y)*shell.y/shell.w))
                    *smoothstep(.02,.19,dot(I.xz,I.xz));
        eta2=(eta2-I.y*I.y)/max(.0001,dot(I.xz,I.xz));
        I=vec3(I.x,0.,I.z)*inversesqrt(max(.000001,dot(I.xz,I.xz)));
        P.y=0.;
      }
      limit*=1.-smoothstep(.005,.051,abs(length(P)-1.));
      vec3 T=P-I*dot(I,P);
      float b=length(T),ratio=shell.z;
      if(limit<=0.||b>=ratio+.029){gl_FragColor=vec4(c,f);return;}
      float b0=min(b,ratio),B=b0*b0,q=B/eta2;
      vec4 cc=sqrt(max(vec4(0.),vec4(1.-B,ratio*ratio-B,1.-q,ratio*ratio-q)));
      vec2 s12=(1./ratio-ratio)*vec2(b0,sqrt(q))/(cc.xz+cc.yw);
      vec2 c12=sqrt(max(vec2(0.),1.-s12*s12));
      float sf=s12.x*c12.y-s12.y*c12.x;
      float ca=1.-2.*sf*sf,sa=2.*sf*sqrt(1.-sf*sf);
      float planeZ=1.42;
      float lateral=(b0*(1.-ca)+planeZ*sa)/ca;
      float valid=limit*(1.-smoothstep(ratio-.016,ratio+.002,b));
      vec3 dx=T*(valid*lateral*shell.y/max(.0001,b));
      // Llevar el desplazamiento al plano de la pantalla en perspectiva.
      vec3 dev=mat3(viewMatrix)*dx;
      vec2 uv=gl_FragCoord.xy*pixelSize;
      float axial=length(v)+(planeZ-dot(P,I))*shell.y/max(.05,-dot(I,V));
      float z=-(mat3(viewMatrix)*(-V)).z*axial-dev.z;
      vec2 offset=(gain*dev.xy+(uv-.5)*dev.z)/max(.001,z);
      vec2 margin=min(uv,1.-uv)/(abs(offset)+pixelSize*2.);
      offset*=min(1.,min(margin.x,margin.y));
      vec3 behind=texture2D(backgroundMap,uv+offset).rgb;
      float gleam=smoothstep(ratio-.052,ratio,b)*(1.-smoothstep(ratio,ratio+.029,b))*limit;
      behind=mix(behind,mix(hue*.42,min(h,vec3(1.)),.62),.56*gleam);
      gl_FragColor=vec4(mix(behind,c,f),1.);`};
  }
  // En cada sección de tubo se mantiene la componente axial de la
  // dirección. Si el rayo que entra en el vidrio no puede salir al
  // hueco interior, la banda lateral devuelve el reflejo del laboratorio.
  function pipe(g,ratio){
    const m=g.children[1].material;
    m.uniforms.bore={value:ratio};
    m.vertexShader='varying vec3 pipeAxis;\n'+m.vertexShader.replace('void main(){',
      'void main(){pipeAxis=mat3(modelMatrix)*vec3(uv,0.);');
    m.fragmentShader='varying vec3 pipeAxis;uniform float bore;\n'+m.fragmentShader.replace(
      'gl_FragColor=vec4(c,f);',`
      if(length(pipeAxis)>.9){
        vec3 A=normalize(pipeAxis);
        float t=-dot(V,A),M=1.-t*t;
        if(M>.045){
          float l=sqrt(M);
          vec3 U=-(V+A*t)/l;
          float o=clamp(-dot(U,N),0.,1.);
          float b=sqrt(max(0.,1.-o*o));
          float s1=b*sqrt(M/(2.169729-t*t)),s2=s1/bore;
          if(b>bore-.088&&s2<1.){
            float c1=sqrt(1.-s1*s1),c2=sqrt(1.-s2*s2);
            float cp=o*c1+b*s1,sp=b*c1-o*s1;
            float C=cp*c2-sp*s2,S=sp*c2+cp*s2;
            vec3 ray=A*t+l*(U*(1.-2.*C*C)+(N+U*o)*(2.*C*S/b));
            vec3 col=mix(sky,texture2D(environmentMap,sphereUV(ray)).rgb,loaded);
            vec3 bg=mix(col*col,paper*.65,smoothstep(.05,.32,-ray.y));
            vec3 tint=.86*bg+vec3(.95,1.,1.)*(smoothstep(.74,.99,col.g)+.08);
            float w=(1.-f)*.92*smoothstep(bore-.088,bore+.024,b)*smoothstep(.045,.18,M);
            f+=w;c=mix(c,min(vec3(1.),tint),w/max(.001,f));
          }
        }
      }
      gl_FragColor=vec4(c,f);`);
  }
  // Panorama reflejado y dos paneles verticales. La dirección del brillo
  // varía con la normal, también en las paredes del tubo de alimentación.
  function polish(group,ratio){
    const panels=`
      vec3 hdr=mix(sky,texture2D(environmentMap,sphereUV(R)).rgb,loaded);
      vec3 h=mix(hdr*hdr,paper*.54,smoothstep(.08,.42,-R.y));
      float env=smoothstep(.832,1.,hdr.y)*2.94;
      vec2 uvp=R.xy/max(.0001,R.z);
      float mainBox=panel(uvp-vec2(.53,.6),vec2(.1115,.57),.048);
      float smallBox=panel(uvp-vec2(-.345,.63),vec2(.1,.42),.037);
      vec2 uvs=R.zy/max(.001,abs(R.x));
      float stripe=panel(uvs-vec2(.14,.34),vec2(.42,.665),.115);
      float seam=smoothstep(.014,.043,abs(fract(3.*uvs.x+.16)-.5));
      float sideBox=stripe*seam*(R.x<0.?1.27:.79);
      h+=vec3(.95,.99,1.)*(env+sideBox)+vec3(.08,.096,.11);
      h+=vec3(1.,.981,.92)*(mainBox*2.88+smallBox*1.6);`;
    for(const o of group.children){
      const m=o.material;
      m.userData.blown=true;
      m.fragmentShader=m.fragmentShader.replace('vec3 h=room(R);',panels)
        .replace('smoothstep(.43,3.7,s)','smoothstep(.57,3.54,s)');
    }
    if(ratio)pipe(group,ratio);
    return group;
  }
  window.MeteoGlass={elbow,vessel,precision,shell,polish};
})();

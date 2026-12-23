/* ================= sombra y luz concentrada por el vidrio y el agua ================= */
// Un vaso con agua no da una sombra lisa: hace de lente. Aquí se lanzan los rayos de las ventanas del laboratorio a través del cilindro (vidrio fino, agua hasta la altura del nivel) y se cuenta cuántos llegan a cada punto de la mesa. Solo cuenta la ventana principal; la zona calculada (semilado S) se corre hacia donde cae la sombra. o: x, z, eje; ri, ro, radios; h, alto del vidrio; y0: altura de su base
function caustica(o){const n=o.n||112,kh=Math.hypot(KEYL[0],KEYL[2]),LS=o.h*kh/KEYL[1],S=(LS+2*o.ro+.07)/2,ox=-KEYL[0]/kh*LS*.5,oz=-KEYL[2]/kh*LS*.5,L=ENVD.g.filter(q=>q[8]===1&&q[1]>.12).map(q=>({l:[-q[0],-q[1],-q[2]],w:(.2126*q[3]+.7152*q[4]+.0722*q[5])*q[1]})),W=L.reduce((a,q)=>a+q.w,0),E=(.2126*E0V[0]+.7152*E0V[1]+.0722*E0V[2]),sh=Math.min(.95,W/E),A=new Float32Array(n*n),B=new Float32Array(n*n),D=new Uint8Array(n*n*4),t=new THREE.DataTexture(D,n,n,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.LinearFilter;
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.DstColorFactor,blendDst:THREE.SrcColorFactor,uniforms:{t:{value:t}},vertexShader:'varying vec2 v,w;void main(){v=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec2 v,w;uniform sampler2D t;void main(){'+(SCN.hole&&!o.par?'if(w.x>'+SCN.hole[0].toFixed(4)+'&&w.x<'+SCN.hole[1].toFixed(4)+'&&w.y>'+SCN.hole[2].toFixed(4)+'&&w.y<'+SCN.hole[3].toFixed(4)+')discard;':'')+'vec2 e=smoothstep(vec2(0.),vec2(.10),min(v,1.-v));gl_FragColor=vec4(mix(vec3(.5),texture2D(t,v).rgb,e.x*e.y),1.);}'});
 // u → x; v → z
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2*S,2*S).rotateX(Math.PI/2).translate(o.x+ox,(o.ys||0)+.0005,o.z+oz),m);m.side=THREE.DoubleSide;q.renderOrder=1;q.userData.noFit=true;q.raycast=()=>{};q.visible=HQ;(o.par||SC).add(q);
 const fr=(c,f0)=>{const x=1-Math.min(1,Math.max(0,c));return f0+(1-f0)*x*x*x*x*x},R=o.ri,RO=o.ro,H=o.h,Y0=o.y0||0;let last=-9;
 const refr=(d,nx,ny,nz,e)=>{const c=-(d[0]*nx+d[1]*ny+d[2]*nz),k=1-e*e*(1-c*c);if(k<0)return null;const s=e*c-Math.sqrt(k);return [e*d[0]+s*nx,e*d[1]+s*ny,e*d[2]+s*nz]};
 const c=2*S/n;let sd=7,lv=0,fila=-1,meta=0,tm=0;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
 // el cálculo se reparte en trozos de unos 3 ms, fila a fila, para que la animación no dé tirones mientras cambia el nivel
 const ini=v=>{lv=last=v;A.fill(0);sd=7;fila=0},anda=()=>{tm=0;const t0=performance.now();while(fila<L.length*n&&performance.now()-t0<3)traza(L[Math.floor(fila/n)],fila++%n);if(fila<L.length*n){tm=setTimeout(anda,10);return}fin();invalidate();if(Math.abs(meta-last)>=.0012){ini(meta);tm=setTimeout(anda,60)}};
 function traza(g,j){const l=g.l,a=l[0]*l[0]+l[2]*l[2];for(let i=0;i<n;i++){const X=ox-S+(i+rn())*c,Z=oz-S+(j+rn())*c;let px,pz,w=g.w;
    // hacia atrás, desde el punto de la mesa: ¿pasa por el recipiente?
    const b=X*l[0]+Z*l[2],cc=X*X+Z*Z-RO*RO,q2=b*b-a*cc;px=X;pz=Z;let hit=false;if(q2>0){const s=Math.sqrt(q2),t1=(b+s)/a,t0=(b-s)/a; // P − l·t: entra (visto desde la luz) en t1 y sale en t0
     if(t1>0){let ye=-l[1]*t1,te=t1;const yt=Y0+H;if(-l[1]*Math.max(t0,0)<yt){hit=true;let x,y,z,d=l,ins=false;const bb=Math.abs(X*l[2]-Z*l[0])/Math.sqrt(a),ed=bb/RO;w*=ed>.94?.45:.86;
       if(ye>yt){te=yt/-l[1];x=X-l[0]*te;y=yt;z=Z-l[2]*te}else{x=X-l[0]*te;y=ye;z=Z-l[2]*te;if(y<lv){const r=Math.hypot(x,z)||1,N=[x/r,0,z/r],co=-(l[0]*N[0]+l[2]*N[2]);d=refr(l,N[0],0,N[2],1/1.333)||l;w*=1-fr(co,.03);ins=true}}
       let fin=false;for(let k=0;k<5&&!fin;k++){const aa=d[0]*d[0]+d[2]*d[2],hb=x*d[0]+z*d[2],h2=x*x+z*z-R*R,ts=aa>1e-9?(-hb+Math.sqrt(Math.max(0,hb*hb-aa*h2)))/aa:1e9;
        if(!ins){const tl=y>lv&&lv>Y0+.001?(lv-y)/d[1]:1e9;if(tl<ts){x+=d[0]*tl;y=lv;z+=d[2]*tl;w*=1-fr(-d[1],.021);d=refr(d,0,1,0,1/1.333)||d;ins=true;continue}
         const tb=(Y0-y)/d[1];if(tb<ts){x+=d[0]*tb;z+=d[2]*tb;y=Y0;w*=.9;fin=true;const tt=-y/d[1];x+=d[0]*tt;z+=d[2]*tt;break}x+=d[0]*ts;y+=d[1]*ts;z+=d[2]*ts;w*=.9;const tt=-y/d[1];x+=d[0]*tt;z+=d[2]*tt;fin=true;break}
        const tb=d[1]<0?(Y0-y)/d[1]:1e9;if(tb<ts){x+=d[0]*tb;z+=d[2]*tb;fin=true;w*=.92;if(Y0>0){const tt=-Y0/l[1];x+=l[0]*tt;z+=l[2]*tt}break}
        x+=d[0]*ts;y+=d[1]*ts;z+=d[2]*ts;const r=Math.hypot(x,z)||1,co=(d[0]*x+d[2]*z)/r,e=refr(d,-x/r,0,-z/r,1.333);if(e){w*=1-fr(Math.sqrt(Math.max(0,1-1.777*(1-co*co))),.03);if(e[1]>=0){w=0;fin=true;break}const tt=-y/e[1];x+=e[0]*tt;z+=e[2]*tt;fin=true}else{d=[d[0]-2*co*x/r,d[1],d[2]-2*co*z/r]}}
       if(!fin)w=0;px=x;pz=z}}}
    const u=Math.floor((px-ox+S)/c),v=Math.floor((pz-oz+S)/c);if(u>=0&&v>=0&&u<n&&v<n)A[v*n+u]+=w}}
 function fin(){
  // un poco de desenfoque (las ventanas no son puntos) y mezcla con la luz del ambiente
  for(let p=0;p<2;p++){const a=p?B:A,b=p?A:B;for(let j=0;j<n;j++)for(let i=0;i<n;i++){let s=0,k=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const x=i+u,y=j+v;if(x<0||y<0||x>=n||y>=n)continue;const e=(u?1:2)*(v?1:2);s+=a[y*n+x]*e;k+=e}b[j*n+i]=s/k}}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=ox-S+(i+.5)*c,z=oz-S+(j+.5)*c,r=Math.hypot(x,z),am=1-.22*(1-sst(RO*.9,RO*1.5,r)),k=Math.min(3.6,sh*A[j*n+i]/W+(1-sh)*am),v=Math.min(255,Math.pow(k,.4545)*127.5),o=4*(j*n+i);D[o]=D[o+1]=v;D[o+2]=Math.min(255,v*1.004);D[o+3]=255}t.needsUpdate=true}
 return {m:q,upd(v,force){if(!HQ)return;meta=v;if(force){clearTimeout(tm);tm=0;ini(v);while(fila<L.length*n)traza(L[Math.floor(fila/n)],fila++%n);fin()}else if(!tm&&Math.abs(v-last)>=.0012){ini(v);tm=setTimeout(anda,0)}}}}


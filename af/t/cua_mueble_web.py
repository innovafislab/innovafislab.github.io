# cua_mueble.py [--hazlo|--fuente] página… : en Cuántica, el mueble con cajones en el sombreador ligero (la línea de cua_motor.js)
import sys,pathlib,re
W=pathlib.Path('/home/claude/w/webrepo');M=pathlib.Path('/home/claude/w/taller/af/common/cua_motor.js')
OLD=" Object.assign(mb.userData.o,{frag:0,cu:'float y=oP.y+'+t.toFixed(4)+',c=abs(fract((oP.x-('+((TBL.x0+TBL.x1)/2).toFixed(4)+'))/.46+.5)-.5)*.46;D*=(.95+.08*texture2D(tN,vec2(oP.x+oP.z,oP.y)*2.3).g)*(1.-.62*exp(y*13.))*(1.-.70*exp(y*90.));{vec2 q=vec2(.23-c,abs(y+.165)),p=max(fwidth(oP.xy),vec2(1e-5))*.8,n=clamp((min(q+p,vec2(.00145))-max(q-p,vec2(-.00145)))/(2.*p),0.,1.);D*=(1.-.75*n.x)*(1.-.75*n.y);}'});"
NEW=""" // el mueble, gris cálido y mate, con su larguero y sus cajones, como en las demás prácticas (fai_mueble.js y mueble_mate.js): un número entero de cajones a lo ancho, y solo por delante, que por detrás están las tomas de red
 const nc=Math.max(1,Math.round((W-2*st)/.45)),hc=((W-2*st)/nc).toFixed(4);mb.color.copy(lin('@COL@'));
 Object.assign(mb.userData.o,{frag:0,cu:'float y=-(oP.y+'+t.toFixed(4)+'),x=oP.x;vec2 wj=max(vec2(fwidth(x),fwidth(y)),vec2(1e-5));float w=max(wj.x,wj.y);D*=vec3(.96,.945,.915)*(.955+.08*texture2D(tN,vec2(oP.x+oP.z,oP.y)*2.3).g);float ba=1.-smoothstep(.046-w,.046+w,y),c=(fract((x-('+((TBL.x0+TBL.x1)/2).toFixed(4)+'))/'+hc+'+'+(nc/2).toFixed(1)+')-.5)*'+hc+',h=fract((y-.052)/.152)*.152,de=step(.5,oN.z);vec2 jj=clamp((.0013-vec2('+hc+'*.5-abs(c),min(h,.152-h)))/wj+.5,0.,1.)*min(vec2(1.),.0026/wj);float j=y<.048||de<.5?1.:1.-max(jj.x,jj.y);vec3 k=D*(1.-.78*(1.-j));if(y>.052){k*=1.-.38*de*(1.-smoothstep(.050,.078,abs(c)))*smoothstep(.030,.052,h)*(1.-smoothstep(.054,.074,h));k=mix(k,vec3(.27,.266,.258)*(.62+1.30*smoothstep(.0515,.0425,h)),de*(1.-smoothstep(.0048,.0048+w,length(vec2(max(abs(c)-.0632,0.),h-.046)))));}k*=1.-.55*exp(-max(y-.046,0.)*26.);D=mix(k,vec3(.29,.297,.305)*(1.+.30*smoothstep(.020,.008,abs(y-.018))),ba)*(1.-.80*exp(-y*150.));'});""".replace('@COL@','#9b9489')
q=[a for a in sys.argv[1:] if not a.startswith('-')]
if '--fuente' in sys.argv:
    s=M.read_text(encoding='utf8');assert s.count(OLD)==1;s=s.replace(OLD,NEW)
    a='; y el mueble blanco, con sus puertas (lo mismo que en lib_b.js). Los dos, con el sombreador ligero';assert s.count(a)==1;M.write_text(s.replace(a,'. Con el sombreador ligero, como el mueble'),encoding='utf8');print('fuente')
for p in q:
    s=(W/(p+'.html')).read_text(encoding='utf8');assert s.count(OLD)==1,(p,s.count(OLD));t=s.replace(OLD,NEW)
    d=W/((p if '--hazlo' in sys.argv else '_q-'+p)+'.html');d.write_text(t,encoding='utf8');print(p,len(s),'->',len(t))

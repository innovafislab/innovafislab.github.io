# capas.py salida.exr capa ancho muestras [x y z] : el laboratorio de lab.py visto desde el sitio del montaje, 360x180, con solo unas luces encendidas
# capa: P, las pantallas del techo · T, la luz difusa del techo · I, las ventanas de la izquierda · D, las de la derecha (o varias letras juntas). Con un python que tenga bpy (Blender)
# De ahí sale capas.npz (512x256, float16), que lee luz_lab.py:  for c in P T I D; do $BL capas.py e_$c.exr $c 768 96; done  (unos diez minutos en dos núcleos)
import sys,math,os
A=sys.argv[1:];SALD,CAPA,ANCH,SPP_=A[0],A[1],int(A[2]),int(A[3]);PO=[float(v) for v in A[4:7]] if len(A)>6 else [0,-.05,1.55];AQ=os.path.dirname(os.path.abspath(__file__))
sys.argv=['x','/tmp/no.exr','64','1']
src=open(AQ+'/lab.py',encoding='utf8').read().replace("exec(open(__file__.replace('lab.py','sala.py')).read())","_s=open(AQ+'/sala.py',encoding='utf8').read();exec(_s[:_s.index('# ---------------------------------------------------------------- la cámara')])")
exec(compile(src,'lab.py','exec'),globals())
W.node_tree.nodes['Background'].inputs[1].default_value=0.
for o in list(S.objects):
    if o.type=='LIGHT':
        p=o.location;t='T' if abs(p.z-.93)<.02 else ('I' if p.x<0 else 'D');o.hide_render=t not in CAPA
def em(M,on):
    for n in M.node_tree.nodes:
        if n.type=='BSDF_PRINCIPLED' and not on:n.inputs['Emission Strength'].default_value=0.
em(PAN,'P' in CAPA)
# el cielo y los árboles de los dos lados son del mismo material; se separan por la x
for nm in('cielo','ladrillo','arbol0','arbol1','arbol2'):
    M=MT[nm];N_=M.node_tree.nodes;L_=M.node_tree.links;B_=N_['Principled BSDF'];e=B_.inputs['Emission Strength'].default_value;g=N_.new('ShaderNodeNewGeometry');s_=N_.new('ShaderNodeSeparateXYZ');L_.new(g.outputs['Position'],s_.inputs[0]);m=N_.new('ShaderNodeMath');m.operation='LESS_THAN';L_.new(s_.outputs[0],m.inputs[0]);m.inputs[1].default_value=0.
    a=N_.new('ShaderNodeMath');a.operation='MULTIPLY_ADD';L_.new(m.outputs[0],a.inputs[0]);i_=e*('I' in CAPA);d_=e*('D' in CAPA);a.inputs[1].default_value=i_-d_;a.inputs[2].default_value=d_;L_.new(a.outputs[0],B_.inputs['Emission Strength'])
for nm in('led','led azul'):
    if nm in MT and 'P' not in CAPA:em(MT[nm],False)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;co.location=PO;co.rotation_euler=(pi/2,0,0)
r=S.render;r.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=SPP_;C.use_denoising=True;C.max_bounces=8;C.diffuse_bounces=6;C.glossy_bounces=3;C.transparent_max_bounces=10;C.caustics_reflective=C.caustics_refractive=False;C.sample_clamp_indirect=4.;C.use_adaptive_sampling=True;C.adaptive_threshold=.03
cam.type='PANO';cam.panorama_type='EQUIRECTANGULAR';cam.latitude_min,cam.latitude_max=-pi/2,pi/2;cam.longitude_min,cam.longitude_max=-pi,pi;cam.clip_start=.02
r.resolution_x,r.resolution_y=ANCH,ANCH//2;r.resolution_percentage=100;S.view_settings.view_transform='Raw';r.image_settings.file_format='OPEN_EXR';r.image_settings.color_depth='32';r.image_settings.color_mode='RGB';r.filepath=os.path.abspath(SALD)
bpy.ops.render.render(write_still=True)

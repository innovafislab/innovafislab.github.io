# mesas.py salida.exr ancho muestras lon0 lon1 lat0 lat1 : lo mismo que lab.py, pero solo los tableros de las mesas, en blanco, y todo lo demás en negro (lo que hay encima los tapa). Con la misma cámara y el mismo FOC, así que casa punto por punto. Sirve para oscurecerlos (junta_nit.py), como hace fis_mate.js con el fondo de siempre
import sys,os
AQ=os.path.dirname(os.path.abspath(__file__));src=open(AQ+'/lab.py',encoding='utf8').read().replace("exec(open(__file__.replace('lab.py','sala.py')).read())","_s=open(AQ+'/sala.py',encoding='utf8').read();exec(_s.replace('bpy.ops.render.render(write_still=True)','solo();bpy.ops.render.render(write_still=True)'))")
def solo():
    for M in bpy.data.materials:
        if not M.use_nodes:M.use_nodes=True
        N=M.node_tree.nodes;L=M.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial')
        if M.name.startswith('vidrio'):L.new(N.new('ShaderNodeBsdfTransparent').outputs[0],o.inputs[0]);continue
        e=N.new('ShaderNodeEmission');v=1. if M.name.startswith('mesa') else 0.;e.inputs[0].default_value=(v,v,v,1);L.new(e.outputs[0],o.inputs[0])
    for q in list(S.objects):
        if q.type=='LIGHT':q.hide_render=True
    if S.world and S.world.use_nodes:
        for n in S.world.node_tree.nodes:
            if n.type=='BACKGROUND':n.inputs[1].default_value=0.
    C.use_denoising=False;C.max_bounces=0;C.use_adaptive_sampling=False
exec(compile(src,'lab.py','exec'),globals())

# expo_st.py : las dos posturas del motor de Stirling (stirling.py) -> common/tfe_mano_sti.js
import expo,pickle,sys,re
import stirling as s
expo.DEST='/tmp/expo/';expo.UU=[expo.unas.Una(expo.C,expo.S,f,expo.UV0) for f in range(1,6)];expo.HU=[u.hunde(expo.C.V) for u in expo.UU]
O=pickle.load(open('posturas.pkl','rb'));T=''
for k,sd,nm,tx in(('st_pieB',s.sd_pie_f,'MANO_PIE','el pie de la escala'),('st_pesa',s.sd_fre_p,'MANO_PES','la pesa del freno')):
    expo.caso(k,O[k],sd,('q_%s.js'%nm,nm,tx));T+=re.sub(r'^/\*.*?\*/\n','',open('/tmp/expo/q_%s.js'%nm).read())
open('/home/claude/w/taller/af/common/tfe_mano_sti.js','w').write('/* las dos posturas de la mano que pone el medidor de par del motor de Stirling: el pie de la escala, con el pulgar delante y los dedos detrás, y el freno, cogido por la pesa. Los puntos, calculados con af/mano_fis (post2.py, stirling.py, expo_st.py), para la mano de Física (fis_mano2.js) */\n'+T);print(len(T))

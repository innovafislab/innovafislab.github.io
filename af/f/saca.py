import zipfile,sys,os,glob,re
o='/home/claude/w/af/fichas/ext'
for f in glob.glob('/mnt/user-data/uploads/2 Curso/*/*.docx'):
    b=re.sub(r'\W+','_',os.path.basename(f)[:-5])
    z=zipfile.ZipFile(f)
    for i in z.infolist():
        if '/media/' in i.filename and i.file_size: open(f'{o}/{b}__{os.path.basename(i.filename)}','wb').write(z.read(i))
    if 'Practica_4' in b:
        t=z.read('word/document.xml').decode('utf8');t=re.sub(r'</w:p>','\n',t);t=re.sub(r'<[^>]+>','',t);print(re.sub(r'\n+','\n',t)[:5000])

import re,sys,subprocess,pathlib,tempfile
# nombres declarados dos veces en el guion de la página (node --check, uno a uno)
s=pathlib.Path(sys.argv[1]).read_text();scr=max(re.findall(r'<script[^>]*>(.*?)</script>',s,re.S),key=len)
p=pathlib.Path(tempfile.mktemp(suffix='.js'));p.write_text(scr);r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True).stderr
print('\n'.join(l[:300] for l in r.split('\n')[:6]) or 'OK')

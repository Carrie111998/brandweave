# Apply the website look to the client and admin dashboards and auth pages
import sys,os,shutil
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
for f in ('bw-portal.css','bw-portal.js'): shutil.copy(f'{here}/portal/{f}',f'{root}/{f}')
FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Geist+Mono:wght@400;500;700&display=swap">'
n=0
for p in ['account/index.html','admin/index.html','login.html','signup.html','reset.html','download.html','account.html','admin.html']:
    f=f'{root}/{p}'
    if not os.path.exists(f): continue
    s=open(f,encoding='utf8').read()
    if 'bw-portal.css' in s: continue
    s=s.replace('</head>',FONTS+'<link rel="stylesheet" href="/bw-portal.css?v=1"></head>',1).replace('</body>','<script src="/bw-portal.js?v=1" defer></script></body>',1)
    open(f,'w',encoding='utf8').write(s); n+=1
print('portal themed',n)

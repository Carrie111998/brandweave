# Apply the website look to the client and admin dashboards and auth pages
import sys,os,shutil
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
for f in ('bw-portal.css','bw-portal.js','bw-home.js'): shutil.copy(f'{here}/portal/{f}',f'{root}/{f}')
FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Geist+Mono:wght@400;500;700&display=swap">'
n=0
for p in ['account/index.html','admin/index.html','login.html','signup.html','reset.html','download.html','account.html','admin.html']:
    f=f'{root}/{p}'
    if not os.path.exists(f): continue
    s=open(f,encoding='utf8').read()
    if 'bw-portal.css' in s: continue
    s=s.replace(' and a password that resets every 24 hours','',1).replace('Each file has its own share link.','Download or share each file with its own link.',1)
    s=s.replace('</head>',FONTS+'<link rel="stylesheet" href="/bw-portal.css?v=9"></head>',1).replace('</body>','<script src="/bw-portal.js?v=4" defer></script><script src="/bw-home.js?v=2" defer></script></body>',1)
    open(f,'w',encoding='utf8').write(s); n+=1
print('portal themed',n)

# file tiles: brand light shades instead of pastel blue/lavender/lime
ft=f'{root}/js/file-tiles.js'
if os.path.exists(ft):
    t=open(ft,encoding='utf8').read()
    t=t.replace('var ACCENTS = ["#C9C2FF", "#BFD4FF", "#DFFF8F", "#FFC8A9"];','var ACCENTS = ["#FFE3D6", "#EFE8DE", "#FBD2BF", "#E7E0D5"];')
    open(ft,'w',encoding='utf8').write(t)
for pg in ['account/index.html','download.html','admin/index.html']:
    f=f'{root}/{pg}'
    if os.path.exists(f):
        t=open(f,encoding='utf8').read().replace('file-tiles.js?v=2','file-tiles.js?v=3'); open(f,'w',encoding='utf8').write(t)
print('file tile colours updated')

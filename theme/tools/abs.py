import re,glob,os,sys
from urllib.parse import urljoin
root=sys.argv[1]
REMAP={'/contact':'/contact.html','/services':'/services.html','/blogs':'/blog/','/work':'/work/'}
DIRS={'/studio','/legal'}
def fix(href,route):
    if not re.match(r'^\.{1,2}(/|$)',href): return href
    frag=''
    if '#' in href: href,frag=href.split('#',1); frag='#'+frag
    base='https://x'+route.rstrip('/')+('' if route=='/' else '')
    path=urljoin('https://x'+(route if route=='/' else route.rstrip('/')),href).replace('https://x','')
    path=re.sub(r'/index\.html$','/',path)
    if path in REMAP: return REMAP[path]+frag
    if path=='' : path='/'
    if path!='/' and not path.endswith('/') and not os.path.splitext(path)[1]: path+='/'
    return path+frag
n=0
for p in glob.glob(root+'/**/index.html',recursive=True):
    if 'content="Framer' not in open(p,encoding='utf8').read(4000): continue
    rel=os.path.relpath(p,root).replace(os.sep,'/'); route='/'+rel[:-len('index.html')]
    s=open(p,encoding='utf8').read()
    def r(m):
        global n
        new=fix(m.group(2),route)
        if new!=m.group(2): n+=1
        return m.group(1)+new+'"'
    s=re.sub(r'(<a [^>]*?href=")([^"]*)"',r,s)
    open(p,'w',encoding='utf8').write(s)
print('anchors rewritten',n)

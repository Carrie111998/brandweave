# Apply the website look to the client and admin dashboards and auth pages
import sys,os,shutil
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
import re as _re
FOOT=('<div class="ff-cols">'
 '<nav class="ff-col" aria-label="Services"><h2 class="ff-h">Services</h2><ul class="ff-list">'
 '<li><a href="/services/web-design">Web Design &amp; Dev</a></li><li><a href="/services/visual-identity">Visual Identity</a></li>'
 '<li><a href="/services/search-visibility">Search Visibility</a></li><li><a href="/services/content-creatives">Content Creatives</a></li>'
 '<li><a href="/services/startup-launch-kit">Startup Launch Kit</a></li></ul></nav>'
 '<nav class="ff-col" aria-label="Company"><h2 class="ff-h">Company</h2><ul class="ff-list">'
 '<li><a href="/work">Our work</a></li><li><a href="/services">All services</a></li><li><a href="/blogs">Blog</a></li><li><a href="/contact">Contact</a></li><li><a href="/login.html">Client login</a></li></ul></nav>'
 '<nav class="ff-col" aria-label="Resources"><h2 class="ff-h">Resources</h2><ul class="ff-list">'
 '<li><a href="/blogs" target="_blank" rel="noopener">Blog</a></li><li><a href="/blogs/website-cost-business-budget" target="_blank" rel="noopener">Website cost guide</a></li><li><a href="/blogs/start-a-business-digital-launch-checklist" target="_blank" rel="noopener">Launch checklist</a></li></ul></nav>'
 '<nav class="ff-col" aria-label="Get in touch"><h2 class="ff-h">Get in touch</h2><ul class="ff-list">'
 '<li><a href="/contact#question">Ask a question</a></li><li><a href="/contact#quote">Get a free quote</a></li></ul></nav></div>')
def fix_footer(s):
    s=_re.sub(r'<div class="ff-cols">.*?</nav></div>(?=\s*<div class="ff-bottom">)',FOOT,s,count=1,flags=_re.S)
    s=_re.sub(r'<div class="ff-end"><nav aria-label="Social links">.*?</nav></div>','',s,count=1,flags=_re.S)
    s=s.replace('href="./" aria-label="Brandweave','href="/" aria-label="Brandweave').replace('href="privacy-policy/"','href="/privacy-policy/"').replace('href="service-terms/"','href="/service-terms/"')
    return s

for f in ('bw-portal.css','bw-portal.js','bw-home.js'): shutil.copy(f'{here}/portal/{f}',f'{root}/{f}')
FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Geist+Mono:wght@400;500;700&display=swap">'
n=0
for p in ['account/index.html','admin/index.html','login.html','signup.html','reset.html','download.html','account.html','admin.html']:
    f=f'{root}/{p}'
    if not os.path.exists(f): continue
    s=open(f,encoding='utf8').read()
    if 'bw-portal.css' in s: continue
    s=fix_footer(s)
    s=s.replace(' and a password that resets every 24 hours','',1).replace('Each file has its own share link.','Download or share each file with its own link.',1)
    s=s.replace('</head>',FONTS+'<link rel="stylesheet" href="/bw-portal.css?v=10"></head>',1).replace('</body>','<script src="/bw-portal.js?v=4" defer></script><script src="/bw-home.js?v=2" defer></script></body>',1)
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

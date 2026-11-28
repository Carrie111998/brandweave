import os,re,glob,shutil,json,datetime
S='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad'; OUT=S+'/deploy3'; B='/home/user/brandweave/backups/hostinger-brandweave.digital-20261127-0735'; D2=S+'/deploy2'; G=S+'/assetsgen'
# ---- brand assets
for f in ['og-image.png','apple-touch-icon.png','favicon-192.png','favicon.ico']: shutil.copy(G+'/'+f,OUT+'/'+f)
shutil.copy(G+'/fav.svg',OUT+'/favicon.svg')
# ---- 404 page
raw=open(S+'/mirror/pages/404.html',encoding='utf8').read()
raw=raw.replace('https://framerusercontent.com/sites/','/framerusercontent.com/sites/').replace('https://lucky-presentations-356533.framer.app','https://brandweave.digital')
open(OUT+'/404.html','w',encoding='utf8').write(raw)
# ---- head tags on Framer pages
OG='https://brandweave.digital/og-image.png'
LD=json.dumps({"@context":"https://schema.org","@graph":[
 {"@type":"Organization","@id":"https://brandweave.digital/#organization","name":"Brandweave","url":"https://brandweave.digital/","logo":"https://brandweave.digital/favicon-192.png","email":"hello@brandweave.agency",
  "description":"Brandweave is a digital agency in Bahrain offering website development, branding, SEO and GEO, social media and startup packages for businesses across the GCC.",
  "address":{"@type":"PostalAddress","addressCountry":"BH"},
  "areaServed":[{"@type":"Country","name":"Bahrain"},{"@type":"Country","name":"United Arab Emirates"},{"@type":"Country","name":"Kuwait"},{"@type":"Country","name":"Oman"}]},
 {"@type":"WebSite","@id":"https://brandweave.digital/#website","url":"https://brandweave.digital/","name":"Brandweave","publisher":{"@id":"https://brandweave.digital/#organization"},"inLanguage":"en"}]},separators=(',',':'))
ICONS=('<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png">')
NOINDEX=('studio/','work/','blogs/')  # template items below these roots
n=0
for p in glob.glob(OUT+'/**/index.html',recursive=True):
    rel=os.path.relpath(p,OUT).replace(os.sep,'/'); route='/'+rel[:-len('index.html')]
    s=open(p,encoding='utf8').read()
    if 'content="Framer' not in s[:4000]: continue
    url='https://brandweave.digital'+(route if route=='/' else route.rstrip('/'))
    s=re.sub(r'(rel="canonical" href=")[^"]*"',lambda m:m.group(1)+url+'"',s,count=1)
    s=re.sub(r'(og:url" content=")[^"]*"',lambda m:m.group(1)+url+'"',s,count=1)
    s=re.sub(r'(<html[^>]*lang=")[^"]*"',lambda m:m.group(1)+'en"',s,count=1)
    s=s.replace('https://framerusercontent.com/images/F5B0OrQ2xvaSgcIpyekesDy6M.jpg',OG)
    s=re.sub(r'<link href="https://framerusercontent\.com/images/[^"]*" rel="icon"[^>]*>','',s)
    s=re.sub(r'<link rel="apple-touch-icon" href="https://framerusercontent\.com[^"]*">','',s)
    add=ICONS
    if route=='/': add+='<script type="application/ld+json">'+LD+'</script><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Brandweave — weaving ideas into digital excellence">'
    depth=route.strip('/').count('/')
    if route.startswith('/studio/'):
        s=s.replace('<meta name="robots" content="max-image-preview:large">','<meta name="robots" content="noindex, follow">')
    s=s.replace('</head>',add+'</head>',1); open(p,'w',encoding='utf8').write(s); n+=1
print('framer pages tagged',n)
# ---- client portal (login/signup/account) kept for the Signup link
for f in ['login.html','signup.html','reset.html','account.html','admin.html','download.html']: shutil.copy(D2+'/'+f,OUT+'/'+f)
for d in ['account','admin','css','js','assets']: shutil.copytree(D2+'/'+d,OUT+'/'+d)
for f in glob.glob(OUT+'/*.html')+glob.glob(OUT+'/account/*.html')+glob.glob(OUT+'/admin/*.html'):
    s=open(f,encoding='utf8').read(); o=s
    s=s.replace('href="/blog/"','href="/blogs/"').replace('href="/services.html"','href="/services/"').replace('href="/contact.html"','href="/contact/"')
    if s!=o: open(f,'w',encoding='utf8').write(s)
for f in ['231a413bb1174a9c94d54303297c8534.txt','ahrefs_45612f93c176cc12a8c31c36ca61e13231f7c6af6b32aa6a7a4f5014e1b8c06d']: shutil.copy(B+'/'+f,OUT+'/'+f)
# ---- robots / sitemap / llms
open(OUT+'/robots.txt','w').write('User-agent: *\nAllow: /\nDisallow: /account/\nDisallow: /admin/\n\nSitemap: https://brandweave.digital/sitemap.xml\n')
today=datetime.date.today().isoformat()
import json as _j
_c=_j.load(open(S+'/cmsb/content.json'))
urls=['/','/work','/services','/blogs','/contact','/legal']+['/work/'+x for x in ['things','lunar','asterisk','kroma','zypher','grotesks']]+['/blogs/'+p['slug'] for p in sorted(_c['posts'],key=lambda p:p['date'],reverse=True)]
open(OUT+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>https://brandweave.digital{u}</loc><lastmod>{today}</lastmod></url>\n' for u in urls)+'</urlset>\n')
open(OUT+'/llms.txt','w').write("""# Brandweave

> Brandweave is a digital agency in Bahrain — serving the GCC and clients worldwide. Websites, branding, SEO & GEO (search and AI visibility), social media content and an all-in-one Startup Kit for small businesses and first-time founders. Prices are in USD.

## Services
- Website: fast, modern websites with a free domain, business email and hosting for the first year. Starting from $349.
- Branding: logos that work in English and Arabic, brand guidelines and a ready-to-use brand kit. Starting from $199.
- SEO & GEO: be found on Google and recommended by AI assistants such as ChatGPT, Gemini and Perplexity. Starting from $179 per month.
- Social Media: static posts and carousels with captions and a content calendar. Starting from $149 per month.
- Startup Kit: brand, website, business email and launch content in one package for young founders. Starting from $449.

## Pages
- [Home](https://brandweave.digital/)
- [Work](https://brandweave.digital/work)
- [Services](https://brandweave.digital/services)
- [Blog](https://brandweave.digital/blogs)
- [Contact](https://brandweave.digital/contact): hello@brandweave.agency
""")
shutil.copy(S+'/tools/htaccess.txt',OUT+'/.htaccess')

# ---- active-link highlight: only links to the current page carry data-framer-page-link-current
import re as _re
def _fix_current(html,route):
    cur=route if route=='/' else route.rstrip('/')
    def f(m):
        a=m.group(0); hm=_re.search(r'href="([^"]*)"',a)
        if not hm: return a
        h=hm.group(1); h=h.split('#')[0]
        is_cur=(h==cur) or (h!='/' and h!='' and cur.startswith(h.rstrip('/')+'/') and h.startswith('/') and h.count('/')==1 and False)
        has='data-framer-page-link-current' in a
        if is_cur and not has: return a[:-1]+' data-framer-page-link-current="true">'
        if not is_cur and has: return _re.sub(r' data-framer-page-link-current="[^"]*"','',a)
        return a
    return _re.sub(r'<a [^>]*>',f,html)
for p in glob.glob(OUT+'/**/index.html',recursive=True):
    s=open(p,encoding='utf8').read()
    if 'content="Framer' not in s[:4000]: continue
    rel=os.path.relpath(p,OUT).replace(os.sep,'/'); route='/'+rel[:-len('index.html')]
    s2=_fix_current(s,route)
    if s2!=s: open(p,'w',encoding='utf8').write(s2)
print('current-link flags fixed')

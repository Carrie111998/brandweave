import re,glob,os,sys,json
root,backup=sys.argv[1],sys.argv[2]
# ---- bundle: nav/CTA/footer links go to our real pages
LINKS={'TnudcxeQY':'/contact.html','Itzd9h_WS':'/blog/','LmGSzEebc':'/services.html','Gx85xzUu9':'/work/'}
n=0
for f in glob.glob(root+'/framerusercontent.com/sites/*/*.mjs'):
    s=open(f,encoding='utf8').read(); o=s
    # only direct link objects (not route table / collection pages)
    for k,v in LINKS.items():
        s=s.replace('{webPageId:`%s`}'%k,'`%s`'%v)
    if s!=o: n+=1; open(f,'w',encoding='utf8').write(s)
print('bundles changed',n)
# ---- Framer html pages
home_ld=re.search(r'<script type="application/ld\+json">.*?</script>',open(backup+'/index.html',encoding='utf8').read(),re.S).group(0)
OG='https://brandweave.digital/assets/images/work-things.webp'
head_extra=('<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">'
            '<link rel="icon" href="/favicon.ico" sizes="any">'
            '<link rel="apple-touch-icon" href="/assets/favicon-64.png">')
pages=[p for p in glob.glob(root+'/**/index.html',recursive=True) if 'content="Framer' in open(p,encoding='utf8').read(4000)]
for p in pages:
    rel=os.path.relpath(p,root).replace(os.sep,'/'); route='/'+rel[:-len('index.html')]  # '/' or '/work/x/'
    s=open(p,encoding='utf8').read()
    for a,b in [('href="./contact"','href="/contact.html"'),('href="./services"','href="/services.html"'),('href="./blogs"','href="/blog/"'),('href="./work"','href="/work/"')]:
        s=s.replace(a,b)
    url='https://brandweave.digital'+route
    s=re.sub(r'(rel="canonical" href=")[^"]*"',r'\1'+url+'"',s,1)
    s=re.sub(r'(og:url" content=")[^"]*"',r'\1'+url+'"',s,1)
    s=re.sub(r'(<html[^>]*lang=")[^"]*"',r'\1en"',s,1)
    # brand share image on pages without their own (blog/case-study images stay)
    s=s.replace('https://framerusercontent.com/images/F5B0OrQ2xvaSgcIpyekesDy6M.jpg',OG)
    # favicon: replace Framer template icons
    s=re.sub(r'<link href="https://framerusercontent\.com/images/[^"]*" rel="icon"[^>]*>','',s)
    s=re.sub(r'<link rel="apple-touch-icon" href="https://framerusercontent\.com[^"]*">','',s)
    add=head_extra
    if route=='/': 
        add+=home_ld
        s=s.replace('og:image" content="'+OG+'"','og:image" content="'+OG+'"')
        if 'og:image:width' not in s: add+='<meta property="og:image:width" content="1336"><meta property="og:image:height" content="752"><meta property="og:image:alt" content="Brandweave — web design, branding and SEO in Bahrain and the GCC">'
    else:
        # template-only pages stay reachable but out of search until real content replaces them
        s=s.replace('<meta name="robots" content="max-image-preview:large">','<meta name="robots" content="noindex, follow">')
    s=s.replace('</head>',add+'</head>',1)
    open(p,'w',encoding='utf8').write(s)
print('framer pages',len(pages))

import sys,glob,re
root=sys.argv[1]
SENT=[("Our first 5 customers on every package get launch pricing on websites, branding, SEO &amp; GEO, social media and startup kits.","Our first 5 customers on every package get launch pricing on web design &amp; development, visual identity, search visibility, content creatives and startup kits."),
("Websites, branding, SEO &amp; GEO and social media for growing businesses.","Web design &amp; development, visual identity, search visibility and content creatives for growing businesses.")]
LBL=[("Development","Web Design &amp; Dev"),("Website","Web Design &amp; Dev"),("Websites","Web Design &amp; Dev"),("Branding","Visual Identity"),("SEO &amp; GEO","Search Visibility"),("Social Media","Content Creatives")]
n=0
for p in [root+'/'+f for f in ('login.html','signup.html','reset.html','download.html')]+glob.glob(root+'/account/*.html')+glob.glob(root+'/admin/*.html'):
    try: s=open(p,encoding='utf8').read()
    except FileNotFoundError: continue
    o=s
    for a,b in SENT: s=s.replace(a,b)
    for a,b in LBL: s=re.sub(r'(<a href="services/[^"]*">)'+re.escape(a)+'</a>',r'\g<1>'+b.replace('\\','\\\\')+'</a>',s)
    s=re.sub(r'Bahrain[^<]{0,6}GCC','Worldwide',s)
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('portal pages',n)

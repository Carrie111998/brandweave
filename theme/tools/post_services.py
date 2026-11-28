import sys,glob,re,os
root=sys.argv[1]
TAG='<script src="/bw-nav.js" defer></script>'
n=0
skip=('login.html','signup.html','reset.html','download.html','404.html')
for p in glob.glob(root+'/**/index.html',recursive=True)+[root+'/index.html']:
    if '/account/' in p or '/admin/' in p: continue
    s=open(p,encoding='utf8').read()
    if 'bw-nav.js' in s: continue
    s=s.replace('</body>',TAG+'</body>',1); open(p,'w',encoding='utf8').write(s); n+=1
sm=root+'/sitemap.xml'; s=open(sm,encoding='utf8').read()
for slug in ['web-design','visual-identity','search-visibility','content-creatives','startup-launch-kit']:
    u=f'https://brandweave.digital/services/{slug}'
    if u+'<' not in s: s=s.replace('</urlset>',f'<url><loc>{u}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url></urlset>')
open(sm,'w',encoding='utf8').write(s)
print('nav script added to',n,'pages')

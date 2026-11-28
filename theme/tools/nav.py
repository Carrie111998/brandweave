import re,sys,os,glob
root=sys.argv[1]
# ---- bundle: shared nav/menu/footer links
f=glob.glob(root+'/framerusercontent.com/sites/*/toplevel-deps.*.mjs')[0]
s=open(f,encoding='utf8').read()
MAP={'Studio':('webPageId:`Itzd9h_WS`','Blog'),'Blogs':('webPageId:`TnudcxeQY`','Contact'),'Contact':(None,'Signup')}
cnt={}
def fix(m):
    lab=m.group(3); href,new=MAP[lab]; cnt[lab]=cnt.get(lab,0)+1
    h = '`/signup.html`' if href is None else '{'+href+'}'
    return 'href:'+h+m.group(2)+'children:`'+new+'`'
s=re.sub(r'href:\{webPageId:`(\w+)`\}((?:(?!href:\{).){0,700}?)children:`(Studio|Blogs|Contact)`',lambda m:fix(m),s,flags=re.S)
# nav CTA button: label + both link targets in its links array
i=s.find('iEw6ZnwLs:`Get a free quote`'); j=s.rfind('links:[{href:{webPageId:`TnudcxeQY`}',0,i)
assert j>0
blk=s[j:i].replace('{webPageId:`TnudcxeQY`}','`/signup.html`')
s=s[:j]+blk+s[i:].replace('iEw6ZnwLs:`Get a free quote`','iEw6ZnwLs:`Signup`',1)
open(f,'w',encoding='utf8').write(s); print('bundle',cnt)
# ---- SSR html
def hfix(m):
    lab=m.group(5)
    href,new={'Studio':('/blogs','Blog'),'Blogs':('/contact','Contact'),'Contact':('/signup.html','Signup')}[lab]
    return m.group(1)+href+m.group(4)+new+m.group(6)
for p in glob.glob(root+'/**/*.html',recursive=True):
    t=open(p,encoding='utf8').read(); o=t
    t=re.sub(r'(<a [^>]*?href=")((?:\./|\.\./|/)?(studio|blogs|contact))("[^>]*>(?:<[^>]+>)*)(Studio|Blogs|Contact)(</)',hfix,t)
    # nav CTA inside Actions blocks
    out=[];pos=0
    for m in re.finditer(r'data-framer-name="Actions"',t):
        seg_start=m.start(); seg=t[seg_start:seg_start+2500]
        if 'Get a free quote' in seg:
            k=seg.index('Get a free quote'); before=seg[:k]
            q=before.rfind('href="'); e=before.index('"',q+6)
            seg2=before[:q+6]+'/signup.html'+before[e:]+'Signup'+seg[k+len('Get a free quote'):]
            out.append((seg_start,seg_start+2500,seg2))
    for a,b,c in reversed(out): t=t[:a]+c+t[b:]
    if t!=o: open(p,'w',encoding='utf8').write(t)
print('html done')

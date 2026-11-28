# Homepage hero button: "View projects" (-> /work) becomes "View services" (-> /services)
import sys,glob,re
root=sys.argv[1]; WORK='Gx85xzUu9'; SERVICES='LmGSzEebc'
n=0
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
    s=open(p,encoding='utf8').read(); i=s.find('iEw6ZnwLs:`View projects`')
    if i<0: continue
    j=s.rfind('children:e=>',0,i); k=s.rfind('links:[',0,j); k=k if k>0 and j-k<1200 else j-900
    seg=s[k:i].replace('webPageId:`'+WORK+'`','webPageId:`'+SERVICES+'`')
    s=s[:k]+seg+s[i:]; s=s.replace('iEw6ZnwLs:`View projects`','iEw6ZnwLs:`View services`',1)
    open(p,'w',encoding='utf8').write(s); n+=1
f=root+'/index.html'; s=open(f,encoding='utf8').read()
def fix(m):
    a=m.group(0); return a.replace('href="/work"','href="/services"').replace('>View projects<','>View services<')
s2=re.sub(r'<a [^>]*href="/work"[^>]*>(?:(?!</a>).)*?>View projects<(?:(?!</a>).)*?</a>',fix,s,flags=re.S)
if s2!=s: open(f,'w',encoding='utf8').write(s2); n+=1
print('hero button updated in',n,'files; remaining "View projects":',s2.count('View projects'))
# headline line break after "Into"
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
    s=open(p,encoding='utf8').read()
    if 'children:`Weaving Ideas Into Digital Excellence`' in s:
        s=s.replace('children:`Weaving Ideas Into Digital Excellence`','children:[`Weaving Ideas Into`,/*#__PURE__*/ c(`br`,{}),`Digital Excellence`]'); open(p,'w',encoding='utf8').write(s)
s=open(f,encoding='utf8').read(); s=s.replace('>Into</span> <span','>Into</span><br><span',1); open(f,'w',encoding='utf8').write(s)

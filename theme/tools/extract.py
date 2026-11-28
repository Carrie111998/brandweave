import re,glob,os,json,html,datetime
B='/home/user/brandweave/backups/hostinger-brandweave.digital-20261127-0735'
def clean(t): 
    t=re.sub(r'<[^>]+>','',t); return re.sub(r'\s+',' ',html.unescape(t)).strip()
def body_nodes(div):
    nodes=[]
    for m in re.finditer(r'<(h2|h3|p|ul|ol)\b[^>]*>(.*?)</\1>',div,flags=re.S):
        tag,inner=m.group(1),m.group(2)
        if tag in('ul','ol'):
            items=[clean(x) for x in re.findall(r'<li\b[^>]*>(.*?)</li>',inner,flags=re.S)]
            items=[i for i in items if i]
            if items: nodes.append((tag,items))
        else:
            t=clean(inner)
            if t: nodes.append((tag,t))
    return nodes
posts=[]
for f in sorted(glob.glob(B+'/blog/*.html')):
    if f.endswith('index.html'): continue
    s=open(f,encoding='utf8').read()
    art=s[s.find('<article'):s.find('</article>')]
    slug=os.path.basename(f)[:-5]
    h1=clean(re.search(r'<h1[^>]*>(.*?)</h1>',art,re.S).group(1))
    meta=re.search(r'<p class="mt-8 font-mono[^>]*>(.*?)</p>',art,re.S).group(1)
    cat=clean(re.search(r'<span class="text-primary">(.*?)</span>',meta).group(1))
    date=re.search(r'datetime="(\d{4}-\d{2}-\d{2})"',meta).group(1)
    rt=re.search(r'(\d+) min read',meta).group(1)+' min'
    sub=clean(re.search(r'<p class="mt-5 max-w-\[52ch\][^>]*>(.*?)</p>',art,re.S).group(1))
    desc=re.search(r'<meta name="description" content="([^"]*)"',s).group(1)
    img=re.search(r'<img src="\.\./assets/images/([^"?]+)',art).group(1)
    alt=html.unescape(re.search(r'<img[^>]*alt="([^"]*)"',art).group(1))
    bm=re.search(r'<div class="mt-10 space-y-6 pb-12[^"]*">(.*?)</div>\s*</article>|<div class="mt-10 space-y-6 pb-12[^"]*">(.*)',art,re.S)
    div=bm.group(1) or bm.group(2)
    posts.append(dict(slug=slug,title=h1,cat=cat,date=date,read=rt,excerpt=sub,desc=html.unescape(desc),img=img,alt=alt,body=body_nodes(div)))
work=[]
for f in sorted(glob.glob(B+'/work/*.html')):
    if f.endswith('index.html'): continue
    s=open(f,encoding='utf8').read(); m=s[s.find('<main'):s.find('</main>')]
    m=re.sub(r'<(script|style|svg)[^>]*>.*?</\1>','',m,flags=re.S)
    t=[x.strip() for x in re.sub(r'<[^>]+>','\n',html.unescape(m)).split('\n') if x.strip()]
    def after(label,n=1):
        i=t.index(label); return t[i+1:i+1+n]
    client=t[t.index('All projects')+2] if 'All projects' in t else ''
    i=t.index('All projects'); client=t[i+2]; cat=t[i+3]; dt=t[i+4]
    ov=after('( Overview )')[0]; ch=after('( The challenge )')[0]; ap=after('( Our approach )')[0]
    j=t.index('( What we delivered )'); k=t.index('( Result )'); deliv=t[j+1:k]
    res=t[k+1]
    img=re.search(r'work-[a-z]+\.webp',s).group(0)
    work.append(dict(slug=os.path.basename(f)[:-5],client=client,cat=cat,date=dt,overview=ov,challenge=ch,approach=ap,delivered=deliv,result=res,img=img))
json.dump({'posts':posts,'work':work},open('content.json','w'),ensure_ascii=False,indent=1)
print(len(posts),'posts',len(work),'work')
for p in posts[:3]: print(p['slug'],p['cat'],p['date'],p['read'],p['img'],len(p['body']),p['title'][:50])
print(sum(len(p['body']) for p in posts),'body nodes; empty bodies:',[p['slug'] for p in posts if len(p['body'])<3])
for w in work: print(w['client'],'|',w['cat'],'|',w['date'],'|',w['img'],'|',w['delivered'])
E_=1

import re,json,os,shutil,html,datetime,glob,hashlib
SITE='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad/deploy3'
C=json.load(open('content.json')); SZ=json.load(open('media_sizes.json'))
BASE='https://brandweave.digital'

import sys; sys.path.insert(0,'.')
import handover as HO
def rid(seed):
    h=hashlib.sha256(seed.encode()).digest(); al='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'
    return ''.join(al[b%64] for b in h[:9])
def imgd(name,alt):
    w,h=SZ[name]; u=f'{BASE}/media/{name}'
    return {"src":u,"srcSet":f"{u} {w}w","pixelWidth":w,"pixelHeight":h,"alt":alt}
def richs(nodes):
    out=[]
    for tag,v in nodes:
        if tag in('ul','ol'):
            out.append(f'[4,"{tag}",{{"dir":"auto"}},'+','.join(f'[4,"li",{{"data-preset-tag":"p"}},[4,"p",{{"dir":"auto"}},[5,{json.dumps(i,ensure_ascii=False)}]]]' for i in v)+']')
        else: out.append(f'[4,"{tag}",{{"dir":"auto"}},[5,{json.dumps(v,ensure_ascii=False)}]]')
    return '[1,'+','.join(out)+']'
def set_handover(s,js):
    return re.sub(r'(<script type="framer/handover" id="__framer__handoverData">)(.*?)(</script>)',lambda m:m.group(1)+js+m.group(3),s,count=1,flags=re.S)
BLOG_CID='0c04920f-d613-4713-899e-3d08da08b681default'; WORK_CID='119bcdec-2f1a-4c7f-9eab-d34b3dfda886default'
E=lambda x:html.escape(x,quote=False)
A=lambda x:html.escape(x,quote=True)
def rd(p): return open(p,encoding='utf8').read()
def wr(p,s):
    os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf8').write(s)
def strip_handover(s): return re.sub(r'<script type="framer/handover"[^>]*>.*?</script>','',s,flags=re.S)
def words(txt): return ' '.join('<span>%s</span>'%E(w) for w in txt.split())
def set_meta(s,title,desc,url,image):
    s=re.sub(r'<title>[^<]*</title>','<title>%s</title>'%E(title),s,count=1)
    s=re.sub(r'(<meta name="description" content=")[^"]*"',lambda m:m.group(1)+A(desc)+'"',s,count=1)
    for k in ('og:title','twitter:title'): s=re.sub(r'(<meta (?:property|name)="%s" content=")[^"]*"'%k,lambda m:m.group(1)+A(title)+'"',s,count=1)
    for k in ('og:description','twitter:description'): s=re.sub(r'(<meta (?:property|name)="%s" content=")[^"]*"'%k,lambda m:m.group(1)+A(desc)+'"',s,count=1)
    for k in ('og:image','twitter:image'): s=re.sub(r'(<meta (?:property|name)="%s" content=")[^"]*"'%k,lambda m:m.group(1)+A(image)+'"',s,count=1)
    s=re.sub(r'(og:url" content=")[^"]*"',lambda m:m.group(1)+url+'"',s,count=1)
    s=re.sub(r'(rel="canonical" href=")[^"]*"',lambda m:m.group(1)+url+'"',s,count=1)
    return s
def set_img(block,name,alt):
    w,h=SZ[name]; u=f'{BASE}/media/{name}'
    block=re.sub(r'\bwidth="\d+"','width="%d"'%w,block,count=1); block=re.sub(r'\bheight="\d+"','height="%d"'%h,block,count=1)
    block=re.sub(r'srcset="[^"]*"','srcset="%s %dw"'%(u,w),block,count=1)
    block=re.sub(r'\bsrc="[^"]*"','src="%s"'%u,block,count=1)
    block=re.sub(r'\balt="[^"]*"','alt="%s"'%A(alt),block,count=1)
    return block
def body_html(nodes,P):
    out=[]
    for tag,v in nodes:
        if tag=='p': out.append('<p dir="auto" class="framer-text %s">%s</p>'%(P['p'],E(v)))
        elif tag=='h2': out.append('<h2 dir="auto" class="framer-text %s">%s</h2>'%(P['h2'],E(v)))
        elif tag=='h3': out.append('<h3 dir="auto" class="framer-text %s">%s</h3>'%(P['h3'],E(v)))
        else: out.append('<%s dir="auto" class="framer-text">%s</%s>'%(tag,''.join('<li data-preset-tag="p" class="framer-text %s"><p dir="auto" class="framer-text %s">%s</p></li>'%(P['p'],P['p'],E(i)) for i in v),tag))
    return ''.join(out)
# ------------ blog articles ------------
tpl_dir=SITE+'/blogs/why-your-logo-is-the-least-interesting-part-of-your-brand'
T=rd(tpl_dir+'/index.html')
P={'p':'framer-styles-preset-1b1qrjm','h2':'framer-styles-preset-1vrn6x6','h3':'framer-styles-preset-bowvvt'}
posts=sorted(C['posts'],key=lambda p:p['date'],reverse=True)
for d in glob.glob(SITE+'/blogs/*/'): shutil.rmtree(d)
def next_of(i): return posts[(i+1)%len(posts)]
BID=[rid('blog'+str(i)+p['slug']) for i,p in enumerate(posts)]
def blog_row(i):
    p=posts[i]; n=next_of(i); y,m,d=p['date'].split('-')
    r={'wd2yxMcuM':p['title'],'MWfnNYXhx':p['slug'],'hK04oeaRY':p['cat'],'sByLqsdsz':f'{p["date"]}T00:00:00.000Z','g2bxbupaD':p['read'],
       'AMy_npPPR':imgd(p['img'],p['alt']),'eyqfIOQf5':p['excerpt'],'p1VmEfqYQ':'Brandweave Team',
       'pUuQfNy5G':richs(p['body']),'id':BID[i],
       'nextItemId.wd2yxMcuM':n['title'],'nextItemId.MWfnNYXhx':n['slug'],'nextItemId.AMy_npPPR':imgd(n['img'],n['title'])}
    return r
H_BLOG_ITEM=HO.load('tpl_post.html'); H_BLOG_LIST=HO.load('tpl_blogs.html')
for i,p in enumerate(posts):
    s=T; url=f'{BASE}/blogs/{p["slug"]}'; img=f'{BASE}/media/{p["img"]}'
    s=set_handover(s,HO.build(H_BLOG_ITEM,[blog_row(i)],HO.BLOG_KIND,BLOG_CID,set_slug_literal=p['slug']))
    s=set_meta(s,f'{p["title"]} — Brandweave Blogs',p['excerpt'],url,img)
    s=s.replace('&quot;MWfnNYXhx&quot;:&quot;why-your-logo-is-the-least-interesting-part-of-your-brand&quot;','&quot;MWfnNYXhx&quot;:&quot;%s&quot;'%p['slug'])
    s=s.replace('[ Blog — Essay ]','[ Blog — %s ]'%E(p['cat']))
    s=re.sub(r'(<h2 class="framer-text framer-styles-preset-(?:bngkl|rpwsq5)"[^>]*><span class="framer-text">)((?:<span>[^<]*</span> ?)+)(</span></h2></div></div>)',lambda m:m.group(1)+words(p['title'])+m.group(3),s,count=2) if False else s
    # header titles (two breakpoint variants)
    def ttl(m): return m.group(1)+words(p['title'])+m.group(3)
    s=re.sub(r'(data-framer-name="Title"[^>]*><h2[^>]*><span[^>]*class="framer-text">)(.*?)(</span></h2>)',ttl,s)
    s=s.replace('>Essay</p>','>%s</p>'%E(p['cat']),1)
    dt=datetime.date.fromisoformat(p['date'])
    s=re.sub(r'<time datetime="[^"]*">[^<]*</time>','<time datetime="%sT00:00:00.000Z">%s</time>'%(p['date'],dt.strftime('%b %Y')),s,count=1)
    s=s.replace('>3 min</p>','>%s</p>'%E(p['read']),1).replace('Brandweave Studio','Brandweave Team')
    # cover image
    j=s.find('data-framer-name="Cover Image"'); k=s.find('</div></div>',j)
    s=s[:j]+set_img(s[j:k],p['img'],p['title'])+s[k:]
    # summary
    s=re.sub(r'(data-framer-name="Summary"[^>]*><p[^>]*><span[^>]*class="framer-text">)(.*?)(</span></p>)',lambda m:m.group(1)+words(p['excerpt'])+m.group(3),s,count=1,flags=re.S)
    # body
    a=s.find('data-framer-name="Body"'); a=s.find('>',a)+1; b=s.find('</div>',a)
    s=s[:a]+body_html(p['body'],P)+s[b:]
    # next article
    n=next_of(i)
    j=s.find('data-framer-name="Next Card"'); k=s.find('</a>',j)
    blk=s[j:k]
    blk=re.sub(r'href="/blogs/[^"]*"','href="/blogs/%s"'%n['slug'],blk,count=1)
    blk=re.sub(r'(<span[^>]*class="framer-text">)[^<]*(</span></h2>)',lambda m:m.group(1)+E(n['title'])+m.group(2),blk)
    ii=blk.find('<img'); jj=blk.find('>',ii)+1
    blk=blk[:ii]+set_img(blk[ii:jj],n['img'],n['title'])+blk[jj:]
    s=s[:j]+blk+s[k:]
    wr(f'{SITE}/blogs/{p["slug"]}/index.html',s)
print('blog article pages',len(posts))

# ------------ work case studies ------------
TITLE={'things':'Brand identity for a hardware label','lunar':'Marketing website for a sleep-tracking app','asterisk':'Search visibility for a strategy consultancy',
       'kroma':'Static social content for a pigment studio','zypher':'Startup Kit for a young energy founder','grotesks':'Rebrand for an independent type foundry'}
ORDER=['things','lunar','asterisk','kroma','zypher','grotesks']; SPAN=[7,5,5,7,7,5]
Wk={w['slug']:w for w in C['work']}
GAL=['hero-chrome-ribbon.webp',None,'hero-glass-monolith.webp']
WT=rd(SITE+'/work/ember-a-brand-that-glows/index.html')
WID=[rid('work'+str(i)+sl) for i,sl in enumerate(ORDER)]
def work_row(i):
    sl=ORDER[i]; w=Wk[sl]; yr=w['date'].split('.')[1]; t=TITLE[sl]
    body=[('h2','The challenge'),('p',w['challenge']),('h2','Our approach'),('p',w['approach']),('h2','What we delivered'),('ul',w['delivered']),('h2','Result'),('p',w['result'])]
    r={'nmtaKjK8F':t,'GYVwNGT7P':sl,'I3N4X7LSG':w['client'],'ud3Nzbfie':w['cat'],'GpTQNYj4o':yr,'fLsuFsMqS':imgd(w['img'],t),'shy3WqByl':float(SPAN[i]),
       'iTVgZ2gIi':w['overview'],'e56pFMzjT':', '.join(w['delivered']),'gx136wchz':'—','aCD11P9JN':richs(body),
       'NVXzvE4qi':imgd(GAL[0],t),'QZbBQSf7H':imgd(w['img'],t),'U_S3rEm1S':imgd(GAL[2],t),'id':WID[i]}
    if i+1<len(ORDER):
        n=ORDER[i+1]; nt=TITLE[n]
        r.update({'nextItemId.nmtaKjK8F':nt,'nextItemId.GYVwNGT7P':n,'nextItemId.fLsuFsMqS':imgd(Wk[n]['img'],nt),'nextItemId':WID[i+1]})
    return r
H_WORK_ITEM=HO.load('tpl_case.html'); H_WORK_LIST=HO.load('tpl_work.html'); H_HOME=HO.load('tpl_home.html')
for d in glob.glob(SITE+'/work/*/'): shutil.rmtree(d)
for i,sl in enumerate(ORDER):
    w=Wk[sl]; yr=w['date'].split('.')[1]; title=TITLE[sl]; s=set_handover(WT,HO.build(H_WORK_ITEM,[work_row(i)],HO.WORK_KIND,WORK_CID,set_slug_literal=sl))
    url=f'{BASE}/work/{sl}'
    s=set_meta(s,f'{title} — Brandweave case study',w['overview'],url,f'{BASE}/media/{w["img"]}')
    s=s.replace('&quot;GYVwNGT7P&quot;:&quot;ember-a-brand-that-glows&quot;','&quot;GYVwNGT7P&quot;:&quot;%s&quot;'%sl)
    s=s.replace('[ Case study — Identity, Motion ]','[ Case study — %s ]'%E(w['cat']))
    s=re.sub(r'(data-framer-name="Title"[^>]*><h2[^>]*><span[^>]*class="framer-text">)(.*?)(</span></h2>)',lambda m:m.group(1)+words(title)+m.group(3),s,count=1)
    def setval(s,name,val):
        j=s.find('data-framer-name="%s"'%name); k=s.find('</p>',s.find('DHHT4Cl62',j)); a=s.rfind('>',0,k)+1
        return s[:a]+E(val)+s[k:]
    s=setval(s,'Client',w['client']); s=setval(s,'Services',', '.join(w['delivered'])); s=setval(s,'Year',yr); s=setval(s,'Duration','—')
    j=s.find('data-framer-name="Cover Image"'); k=s.find('</div></div>',j); s=s[:j]+set_img(s[j:k],w['img'],title)+s[k:]
    s=re.sub(r'(data-framer-name="Summary"[^>]*><p[^>]*><span[^>]*class="framer-text">)(.*?)(</span></p>)',lambda m:m.group(1)+words(w['overview'])+m.group(3),s,count=1,flags=re.S)
    body=[('h2','The challenge'),('p',w['challenge']),('h2','Our approach'),('p',w['approach']),('h2','What we delivered'),('ul',w['delivered']),('h2','Result'),('p',w['result'])]
    a=s.find('data-framer-name="Body"'); a=s.find('>',a)+1; b=s.find('</div>',a); s=s[:a]+body_html(body,P)+s[b:]
    # gallery (3 images in order)
    g0=s.find('data-framer-name="Gallery"'); g1=s.find('data-framer-name="Next Project"')
    gal=s[g0:g1]; names=[GAL[0],w['img'],GAL[2]]; idx=[0]
    def gimg(m):
        n=names[idx[0]%3]; idx[0]+=1; return set_img(m.group(0),n,title)
    gal=re.sub(r'<img[^>]*>',gimg,gal); s=s[:g0]+gal+s[g1:]
    n=ORDER[(i+1)%len(ORDER)]; nw=Wk[n]; ntitle=TITLE[n]
    j=s.find('data-framer-name="Next Card"'); k=s.find('</a>',j); blk=s[j:k]
    if i==len(ORDER)-1:
        a0=s.rfind('<div class="framer-n7lyjg"',0,j); b0=s.find('<!--/$--></div>',k); s=s[:a0]+s[b0+len('<!--/$--></div>'):] if a0>0 and b0>0 else s
        wr(f'{SITE}/work/{sl}/index.html',s); continue
    blk=re.sub(r'href="/work/[^"]*"','href="/work/%s"'%n,blk,count=1)
    blk=re.sub(r'(<span[^>]*class="framer-text">)[^<]*(</span></h2>)',lambda m:m.group(1)+E(ntitle)+m.group(2),blk)
    ii=blk.find('<img'); jj=blk.find('>',ii)+1; blk=blk[:ii]+set_img(blk[ii:jj],nw['img'],ntitle)+blk[jj:]
    s=s[:j]+blk+s[k:]
    wr(f'{SITE}/work/{sl}/index.html',s)
print('work pages',len(ORDER))
# ------------ card lists ------------
def make_cards(page,kind,n_items):
    s=rd(page)
    if kind=='work': pat=r'<a [^>]*data-framer-name="Project Card"[^>]*>.*?</a>'
    else: pat=r'<a [^>]*data-framer-name="Article Card"[^>]*>.*?</a>'
    cards=list(re.finditer(pat,s,flags=re.S)); proto=cards[0].group(0)
    return s,cards,proto
def work_card(proto,sl,i):
    w=Wk[sl]; yr=w['date'].split('.')[1]; t=TITLE[sl]
    c=proto
    c=re.sub(r'href="/work/[^"]*"','href="/work/%s"'%sl,c,count=1)
    c=re.sub(r'--60sb1y:span \d+','--60sb1y:span %d'%SPAN[i],c,count=1)
    c=c.replace('>Identity, Motion<','>%s<'%E(w['cat'])).replace('>2026<','>%s<'%yr).replace('>Ember Energy<','>%s<'%E(w['client']))
    c=re.sub(r'(<span[^>]*class="framer-text">)Ember - A brand that glows(</span>)',lambda m:m.group(1)+E(t)+m.group(2),c)
    c=re.sub(r'<img[^>]*>',lambda m:set_img(m.group(0),w['img'],t),c)
    return c
def blog_card(proto,p):
    c=proto
    c=re.sub(r'href="/blogs/[^"]*"','href="/blogs/%s"'%p['slug'],c,count=1)
    c=c.replace('>Essay<','>%s<'%E(p['cat']))
    dt=datetime.date.fromisoformat(p['date'])
    c=re.sub(r'<time datetime="[^"]*">[^<]*</time>','<time datetime="%sT00:00:00.000Z">%s</time>'%(p['date'],dt.strftime('%b %Y')),c,count=1)
    c=c.replace('>3 min<','>%s<'%E(p['read']))
    c=re.sub(r'(<h6[^>]*>)[^<]*(</h6>)',lambda m:m.group(1)+E(p['title'])+m.group(2),c,count=1)
    c=re.sub(r'<img[^>]*>',lambda m:set_img(m.group(0),p['img'],p['title']),c)
    return c
def fill(page,kind,items,gen,limit=None):
    s,cards,proto=make_cards(page,kind,len(items))
    items=items[:limit] if limit else items
    new=[gen(proto,it,i) for i,it in enumerate(items)]
    first,last=cards[0].start(),cards[-1].end()
    between=s[first:last]; 
    # keep any separators found between the original cards
    sep=re.findall(r'</a>(.*?)<a ',between,flags=re.S); sep=sep[0] if sep else ''
    s=s[:first]+sep.join(new)+s[last:]
    return s
def run_lists():
    p=SITE+'/work/index.html'; s=fill(p,'work',ORDER,lambda pr,sl,i:work_card(pr,sl,i)); s=set_handover(s,HO.build(H_WORK_LIST,[work_row(i) for i in range(len(ORDER))],HO.WORK_KIND,WORK_CID)); wr(p,s)
    p=SITE+'/index.html'; s=fill(p,'work',ORDER,lambda pr,sl,i:work_card(pr,sl,i),limit=5); s=set_handover(s,HO.build(H_HOME,[work_row(i) for i in range(5)],HO.WORK_KIND,WORK_CID,slug_map=[(WID[i],ORDER[i]) for i in range(5)])); wr(p,s)
    p=SITE+'/blogs/index.html'; s=fill(p,'blog',posts,lambda pr,pp,i:blog_card(pr,pp)); s=set_handover(s,HO.build(H_BLOG_LIST,[blog_row(i) for i in range(len(posts))],HO.BLOG_KIND,BLOG_CID)); wr(p,s)
run_lists(); print('lists done')

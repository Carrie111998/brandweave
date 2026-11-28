# Build server-side templates for CMS blog pages from the generated Framer pages (static: no Framer runtime).
import sys,os,re,glob
from bs4 import BeautifulSoup, NavigableString
root=sys.argv[1]
def strip(soup):
    head=soup.head
    for t in head.find_all('script'): t.decompose()
    for t in head.find_all('link'):
        if t.get('rel') and ('modulepreload' in t['rel'] or ('preload' in t['rel'] and t.get('as')=='script')): t.decompose()
    for t in head.find_all('meta'):
        n=t.get('name') or t.get('property') or ''
        if n in ('description','og:title','og:description','og:url','og:image','twitter:title','twitter:description','twitter:image','robots'): t.decompose()
    for t in head.find_all('link',rel='canonical'): t.decompose()
    if head.title: head.title.decompose()
    head.insert(0,BeautifulSoup('<!--HEAD-->','html.parser'))
    main=soup.find(id='main')
    for k in list(main.attrs):
        if k.startswith('data-framer'): del main[k]
    for c in main.find_all(attrs={'data-framer-name':re.compile('^Lenis')}): c.decompose()
    for a in soup.body.find_all(lambda t: t.has_attr('data-framer-appear-id') or re.search(r'opacity:\s*0(\.0+1)?\s*(;|$)',t.get('style',''))):
        a['style']=re.sub(r'(^|;)\s*(opacity|transform|will-change)\s*:[^;]*','',a.get('style','')).strip(';')
    for t in soup.body.find_all('script'): t.decompose()
    for t in soup.find_all(id='__framer-badge-container'): t.decompose()
    for src in ('/bw-nav.js','/bw-cms.js'): soup.body.append(soup.new_tag('script',src=src,defer=''))
def tok(el,name):
    el.clear(); el.append(NavigableString('{{'+name+'}}'))
# ---- article ----
p=sorted(glob.glob(root+'/blogs/*/index.html'))[0]
soup=BeautifulSoup(open(p,encoding='utf8').read(),'lxml'); strip(soup)
hero=soup.find(attrs={'data-framer-name':'Hero'})
lab=[t for t in hero.find_all('p') if t.get_text().strip().startswith('[ Blog')][0]; tok(lab,'LABEL')
for h1 in hero.find_all(['h1','h2']): tok(h1,'TITLE')
meta=soup.find(attrs={'data-framer-name':'Meta'})
for nm,tk in (('Category','CATEGORY'),('Published','DATE'),('Read time','READ')):
    box=meta.find(attrs={'data-framer-name':nm}); ps=box.find_all('p'); tok(ps[-1],tk)
for im in soup.find(attrs={'data-framer-name':'Cover'}).find_all('img'):
    im['src']='{{COVER}}'; im['alt']='{{COVER_ALT}}'
    if im.has_attr('srcset'): del im['srcset']
summ=soup.find(attrs={'data-framer-name':'Summary'}); tok(summ.find('p'),'SUMMARY')
body=soup.find(attrs={'data-framer-name':'Body'})
cls={t.name:' '.join(t['class']) for t in body.find_all(['p','h2','h3']) if t.get('class')}
body.clear(); body.append(NavigableString('{{BODY}}'))
nc=soup.find(attrs={'data-framer-name':'Next Card'}); nc['href']='{{NEXT_URL}}'
for h2 in nc.find_all('h2'): tok(h2,'NEXT_TITLE')
for im in nc.find_all('img'):
    im['src']='{{NEXT_IMG}}'; im['alt']='{{NEXT_TITLE}}'
    if im.has_attr('srcset'): del im['srcset']
nc.parent['data-next-wrap']=''
os.makedirs(root+'/cms-api',exist_ok=True)
open(root+'/cms-api/tpl_post.html','w',encoding='utf8').write(str(soup))
open(root+'/cms-api/tpl_classes.json','w').write(__import__('json').dumps(cls))
# ---- listing ----
soup=BeautifulSoup(open(root+'/blogs/index.html',encoding='utf8').read(),'lxml'); strip(soup)
for t in soup.find_all(string=re.compile('Notes on strategy, identity, motion')):
    t.replace_with('Practical guides on websites, branding, search visibility and content for growing businesses.')
for old,new in (('Brand','Visual Identity'),('Web','Web Design & Dev'),('Motion','Search Visibility')):
    for t in soup.find_all(string=old):
        if t.parent and t.parent.name in ('p','span'): t.replace_with(new)
arts=soup.find(attrs={'data-framer-name':'Articles'}); card=arts.find('a',attrs={'data-framer-name':'Article Card'})
card['href']='{{URL}}'
for im in card.find_all('img'):
    im['src']='{{IMG}}'; im['alt']='{{TITLE}}'
    if im.has_attr('srcset'): del im['srcset']
tok(card.find(attrs={'data-framer-name':'Category'}).find('p'),'CATEGORY')
mps=card.find(attrs={'data-framer-name':'Meta'}).find_all('p'); tok(mps[0],'DATE'); tok(mps[-1],'READ')
tok(card.find('h6'),'TITLE')
open(root+'/cms-api/tpl_card.html','w',encoding='utf8').write(str(card))
arts.clear(); arts.append(NavigableString('{{CARDS}}'))
open(root+'/cms-api/tpl_blogs.html','w',encoding='utf8').write(str(soup))
print('blog templates built', cls)

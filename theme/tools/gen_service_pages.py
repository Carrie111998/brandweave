import sys,os,re,html,json,shutil
from bs4 import BeautifulSoup
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from svc_packages import SERVICES, FAQS
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
SRC=open(root+'/services/index.html',encoding='utf8').read()
e=html.escape
ARROW='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="M7 7l10 10M17 8v9H8"/></svg>'
CHECK='<svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>'
SPARK='<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor"><path d="M8 0l1.6 6.4L16 8l-6.4 1.6L8 16l-1.6-6.4L0 8l6.4-1.6z"/></svg>'

def feat(f):
    t=e(f)
    if f.startswith('Free '): t='<b class="bw-free">Free</b> '+e(f[5:])
    return f'<li><span class="bw-ck">{CHECK}</span><span>{t}</span></li>'

def card(p,svc):
    pop=p.get('popular')
    badge=f'<span class="bw-badge">{SPARK}Most popular</span>' if pop else ''
    return f'''<article class="bw-card{' bw-pop' if pop else ''}">
 <div class="bw-top">{'<div class="bw-glow"></div>' if pop else ''}
  <div class="bw-row"><span class="bw-aud">{e(p['aud'])}</span>{badge}</div>
  <h3 class="bw-name">{e(p['name'])}</h3>
  <p class="bw-blurb">{e(p['blurb'])}</p>
  <div class="bw-price"><span class="bw-amt">{e(p['price'])}</span><span class="bw-per">{e(svc['period'])}</span></div>
  <a class="bw-btn" href="/contact?service={svc['slug']}&amp;package={e(p['name'])}#quote"><span>{e(p['cta'])}</span><i>{ARROW}</i></a>
  <p class="bw-fine">{'Month-to-month · Cancel anytime' if svc['period']=='/month' else 'Fixed price · No hidden costs'}</p>
 </div>
 <div class="bw-feats"><p class="bw-fh">What’s included</p><ul>{''.join(feat(f) for f in p['feats'])}</ul></div>
</article>'''

def pricing(svc):
    return f'''<section class="bw-pricing" id="packages" aria-labelledby="bw-ph">
 <div class="bw-head">
  <p class="bw-eyebrow">[ Packages &amp; pricing ]</p>
  <h2 id="bw-ph">Choose your package<span class="bw-dot">.</span></h2>
  <p class="bw-sub">{e(svc.get('sub') or 'Three clear packages for '+svc['name'].lower()+'. Pick one, or talk to us and we’ll shape it around you.')}</p>
 </div>
 <div class="bw-grid">{''.join(card(p,svc) for p in svc['packages'])}</div>
 <p class="bw-note">{e(svc['note'])}</p>
</section>'''

PLUS='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v12M2 8h12"/></svg>'
def faq(svc):
    items=''.join(f'<details class="bw-q"{" open" if i==0 else ""}><summary><span class="bw-qn">{i+1:02d}</span><span class="bw-qt">{e(q)}</span><span class="bw-qi">{PLUS}</span></summary><div class="bw-qa"><p>{e(a)}</p></div></details>' for i,(q,a) in enumerate(FAQS[svc['slug']]))
    return f'''<section class="bw-faq" id="faq" aria-labelledby="bw-fq">
 <div class="bw-faq-l"><p class="bw-eyebrow">[ FAQ’s ]</p><h2 id="bw-fq">Need answers<span class="bw-dot">?</span></h2>
  <p class="bw-faq-sub">Common questions about {e(svc['name'].lower())}. Still curious? We reply within two working days.</p>
  <a class="bw-btn bw-btn-inline" href="/contact"><span>Ask a question</span><i>{ARROW}</i></a></div>
 <div class="bw-faq-r">{items}</div>
</section>'''


def make_detail_from(sec,svc,soup):
    """Turn a copy of an existing detail section into the section for a service that has none."""
    sec['data-framer-name']=svc['detail']
    h2=sec.find('h2'); spans=h2.find_all('span',recursive=False)
    word_style=spans[0].find('span')['style'] if spans and spans[0].find('span') else ''
    spans[0].clear()
    for k,w in enumerate(svc['name'].split()):
        if k: spans[0].append(' ')
        t=soup.new_tag('span',style=word_style); t.string=w; spans[0].append(t)
    h6=sec.find('h6'); (h6.find('span') or h6).string=svc['lead']
    d=sec.find(attrs={'data-framer-name':'Description'}); d.find('p').string=svc['body']
    for k in range(1,7):
        r=sec.find(attrs={'data-framer-name':f'Row Text {k}'})
        if not r: continue
        if k<=len(svc['included']): r.find('p').string=svc['included'][k-1]
        else: r.find_parent(attrs={'data-framer-name':f'Row {k}'}).decompose()
    img=sec.find('img')
    if img:
        img['src']='https://brandweave.digital'+svc['image']; img['alt']=svc['name']
        if img.has_attr('srcset'): del img['srcset']
    return sec

def strip_appear(el):
    for a in el.find_all(lambda t: t.has_attr('data-framer-appear-id') or re.search(r'opacity:\s*0(\.0+1)?\s*(;|$)',t.get('style',''))):
        st=a.get('style','')
        st=re.sub(r'(^|;)\s*(opacity|transform|will-change)\s*:[^;]*','',st)
        a['style']=st.strip(';')
    return el

def build(svc,others):
    soup=BeautifulSoup(SRC,'lxml')
    head=soup.head
    for t in head.find_all(['script']): t.decompose()
    for t in head.find_all('link'):
        if t.get('rel') and ('modulepreload' in t['rel'] or 'preload' in t['rel'] and (t.get('as')=='script')): t.decompose()
    url=f'https://brandweave.digital/services/{svc["slug"]}'
    head.title.string=svc['title']
    for m in head.find_all('meta'):
        n=m.get('name') or m.get('property')
        if n in ('description','og:description','twitter:description'): m['content']=svc['desc']
        if n in ('og:title','twitter:title'): m['content']=svc['title']
        if n=='og:url': m['content']=url
        if n=='robots': m.decompose()
    for l in head.find_all('link',rel='canonical'): l['href']=url
    ld={"@context":"https://schema.org","@type":"Service","name":svc['name'],"serviceType":svc['name'],"url":url,"description":svc['desc'],
        "provider":{"@type":"Organization","name":"Brandweave","url":"https://brandweave.digital"},"areaServed":"Worldwide",
        "offers":[{"@type":"Offer","name":p['name'],"price":p['price'].replace('$','').replace(',',''),"priceCurrency":"USD","url":url+'#packages'} for p in svc['packages']]}
    s_ld=soup.new_tag('script',type='application/ld+json'); s_ld.string=json.dumps(ld); head.append(s_ld)
    fq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in FAQS[svc['slug']]]}
    s_fq=soup.new_tag('script',type='application/ld+json'); s_fq.string=json.dumps(fq,ensure_ascii=False); head.append(s_fq)
    lk=soup.new_tag('link',rel='stylesheet',href='/bw-site.css'); head.append(lk)
    main=soup.find(id='main')
    del main['data-framer-hydrate-v2']
    for k in list(main.attrs):
        if k.startswith('data-framer-ssr'): del main[k]
    rootdiv=main.find('div',class_='framer-F4O9y')
    inner=rootdiv.find('div',class_='framer-dKZj7')
    keep_detail=inner.find(attrs={'data-framer-name':svc['detail']})
    if keep_detail is None and svc.get('clone_from'):
        keep_detail=make_detail_from(inner.find(attrs={'data-framer-name':svc['clone_from']}),svc,soup)
    process=inner.find(attrs={'data-framer-name':'Process'})
    for c in list(inner.find_all(recursive=False)):
        if c is keep_detail or c is process: continue
        if c.get('class') and 'ssr-variant' in c.get('class'): continue  # spacers/footer gaps
        if c.get('data-framer-name','').startswith('Lenis'): c.decompose(); continue
        c.decompose()
    # Framer's SSR markup mis-nests: phone CTA variant + Footer end up inside the tablet-only CTA variant.
    # Without the Framer runtime that hides them on desktop/phone, so lift them back out.
    def has(c,*k): return all(x in (c.get('class') or []) for x in k)
    tab=next((c for c in inner.find_all(class_='ssr-variant',recursive=False) if has(c,'hidden-1bfkvow','hidden-1drdj80')),None)
    foots=inner.find_all(attrs={'data-framer-name':'Footer'})
    keepf=foots[0].extract() if foots else None
    for f in foots[1:]: f.decompose()
    if tab is not None:
        ph=next((c for c in tab.find_all(class_='ssr-variant') if has(c,'hidden-1bfkvow','hidden-1qa3v35')),None)
        if ph is not None: tab.insert_after(ph.extract())
    if keepf is not None: inner.insert_after(keepf)
    num=keep_detail.find(attrs={'data-framer-name':'Number'})
    if num: num.decompose()
    # breadcrumb + pricing after detail
    crumb=BeautifulSoup(f'<nav class="bw-crumb" aria-label="Breadcrumb"><a href="/services">Services</a><span>/</span><span aria-current="page">{e(svc["name"])}</span></nav>','html.parser')
    keep_detail.insert(0,crumb)
    keep_detail['class']=keep_detail.get('class',[])+['bw-dtop']+(['bw-dark'] if svc['detail'] in ('Branding - Detail','Social Media - Detail') else [])
    keep_detail.insert_after(BeautifulSoup(pricing(svc),'html.parser'))
    more=''.join(f'<a href="/services/{o["slug"]}"><span class="bw-mn">{o["num"]}</span><span class="bw-mt">{e(o["name"])}</span><i>{ARROW}</i></a>' for o in others)
    process.insert_after(BeautifulSoup(faq(svc),'html.parser'))
    process.find_next_sibling('section',class_='bw-faq').insert_after(BeautifulSoup(f'<section class="bw-more"><p class="bw-eyebrow">[ More services ]</p><div class="bw-more-grid">{more}</div></section>','html.parser'))
    # detail CTA -> packages anchor
    for a in keep_detail.find_all('a'):
        a['href']='#packages'
    strip_appear(soup.body)
    for t in soup.body.find_all('script'): t.decompose()
    for t in soup.find_all(id='__framer-badge-container'): t.decompose()
    js=soup.new_tag('script',src='/bw-nav.js',defer=''); soup.body.append(js)
    out=str(soup)
    out=re.sub(r'href="/services/?#[^"]*"','href="/services"',out) if False else out
    os.makedirs(f'{root}/services/{svc["slug"]}',exist_ok=True)
    open(f'{root}/services/{svc["slug"]}/index.html','w',encoding='utf8').write(out)

for svc in SERVICES: build(svc,[o for o in SERVICES if o is not svc])
shutil.copy(here+'/bw-site.css',root+'/bw-site.css'); shutil.copy(here+'/bw-nav.js',root+'/bw-nav.js')
print('service pages',len(SERVICES))

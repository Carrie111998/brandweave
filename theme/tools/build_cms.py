import json,re,sys,os,hashlib,datetime,shutil
sys.path.insert(0,'.')
from cmslib import *
SITE='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad/deploy3'
SJ=SITE+'/framerusercontent.com/sites/Waisn15slKu3koX8ltych/'
C=json.load(open('content.json')); SZ=json.load(open('media_sizes.json'))
BASE='https://brandweave.digital'
def rid(seed):
    h=hashlib.sha256(seed.encode()).digest(); al='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-'
    return ''.join(al[b%64] for b in h[:9])
def ms(d): 
    y,m,dd=map(int,d.split('-')); return int(datetime.datetime(y,m,dd,tzinfo=datetime.timezone.utc).timestamp()*1000)
def S(x): return (0x0c,0,x)
def D(x): return (0x04,0,x)
def N(x): return (0x08,0,float(x))
def J(x): return (0x0a,0,x)
def R(x): return (0x0b,1,x)
def img(name,alt):
    w,h=SZ[name]; u=f'{BASE}/media/{name}'
    return J(json.dumps({"src":u,"srcSet":f"{u} {w}w","pixelWidth":w,"pixelHeight":h,"alt":alt},ensure_ascii=False,separators=(',',':')))
def t(x): return json.dumps(x,ensure_ascii=False)
def rich(nodes):
    out=[]
    for tag,v in nodes:
        if tag in('ul','ol'):
            out.append(f'[4,"{tag}",{{"dir":"auto"}},'+','.join(f'[4,"li",{{"data-preset-tag":"p"}},[4,"p",{{"dir":"auto"}},[5,{t(i)}]]]' for i in v)+']')
        else: out.append(f'[4,"{tag}",{{"dir":"auto"}},[5,{t(v)}]]')
    return '[1,'+','.join(out)+']'
def chain(keyed, schema_fields, seedp):
    """keyed: list of dict field->value in chain order. returns item field lists"""
    ids=[rid(seedp+str(i)+k['slug']) for i,k in enumerate(keyed)]
    items=[]
    for i,k in enumerate(keyed):
        f=[('id',S(ids[i])),('createdAt',D(k['created'])),('updatedAt',D(k['created']))]
        if i>0: f.append(('previousItemId',S(ids[i-1])))
        if i<len(keyed)-1: f.append(('nextItemId',S(ids[i+1])))
        f+=k['fields']; items.append(f)
    return items
def keyf(v,coll0=False):
    t_,fl,x=v
    if t_==0: return (0,0,'')
    if t_ in (0x04,0x08): return (1,x,'')
    if t_==0x0c: return (1,0,x.lower() if coll0 else x)
    if t_==0x0a: return (1,0,json.dumps(json.loads(x),separators=(',',':'),ensure_ascii=False))
    return (1,0,x)
def build(tag,mjs,chunk_orig_name,items):
    chunk,offs=write_chunk(items)
    s=open(SJ+mjs,encoding='utf8').read()
    rng=[(int(a),int(b)) for a,b in re.findall(r'range:\{from:(\d+),to:(\d+)\}',s)]
    # template index definitions come from the original file
    orig=open('orig_%s_idx.framercms'%tag,'rb').read(); secs=read_indexes(orig,rng)
    out=b''; newr=[]
    for sec in secs:
        ents=[]
        for it,(off,ln) in zip(items,offs):
            d=dict(it)
            vals=[d.get(n,(0,0,None)) for n in sec['names']]
            ents.append((vals,0,off,ln))
        c0=sec['hdr']=='{"type":0}'
        ents.sort(key=lambda e:(tuple(keyf(v,c0) for v in e[0]),e[2]))
        b=enc_index({'hdr':sec['hdr'],'names':sec['names'],'ents':ents})
        newr.append((len(out),len(out)+len(b))); out+=b
    it=iter(newr)
    s=re.sub(r'range:\{from:\d+,to:\d+\}',lambda m:'range:{from:%d,to:%d}'%next(it),s)
    s=re.sub(r'https://framerusercontent\.com/modules/[A-Za-z0-9]+/[A-Za-z0-9]+/'+chunk_orig_name+r'\.js',BASE+'/modules/bw/'+chunk_orig_name+'.js',s)
    open(SJ+mjs,'w',encoding='utf8').write(s)
    os.makedirs(SITE+'/cms/bw',exist_ok=True)
    open(SITE+'/cms/bw/%s-chunk-default-0.framercms'%chunk_orig_name,'wb').write(chunk)
    open(SITE+'/cms/bw/%s-indexes-default-0.framercms'%chunk_orig_name,'wb').write(out)
    return len(items)
# ---------------- BLOG ----------------
posts=sorted(C['posts'],key=lambda p:p['date'],reverse=True)
keyed=[]
for p in posts:
    keyed.append(dict(slug=p['slug'],created=ms(p['date']),fields=[
      ('wd2yxMcuM',S(p['title'])),('MWfnNYXhx',S(p['slug'])),('hK04oeaRY',S(p['cat'])),('sByLqsdsz',D(ms(p['date']))),
      ('g2bxbupaD',S(p['read'])),('AMy_npPPR',img(p['img'],p['alt'])),('eyqfIOQf5',S(p['excerpt'])),('p1VmEfqYQ',S('Brandweave Team')),
      ('pUuQfNy5G',R(rich(p['body'])))]))
n1=build('blog','R3dKy605z.B9MMz59C.mjs','R3dKy605z',chain(keyed,None,'blog'))
# ---------------- WORK ----------------
TITLE={'things':'Brand identity for a hardware label','lunar':'Marketing website for a sleep-tracking app','asterisk':'Search visibility for a strategy consultancy',
       'kroma':'Static social content for a pigment studio','zypher':'Startup Kit for a young energy founder','grotesks':'Rebrand for an independent type foundry'}
ORDER=['things','lunar','asterisk','kroma','zypher','grotesks']; SPAN=[7,5,5,7,7,5]
W={w['slug']:w for w in C['work']}
gallery=['hero-chrome-ribbon.webp','hero-glass-monolith.webp','hero-glass-sphere.webp']
keyed=[]
for i,sl in enumerate(ORDER):
    w=W[sl]; mo,yr=w['date'].split('.'); created=ms(f'{yr}-{mo}-01')
    body=[('h2','The challenge'),('p',w['challenge']),('h2','Our approach'),('p',w['approach']),('h2','What we delivered'),('ul',w['delivered']),('h2','Result'),('p',w['result'])]
    alt=TITLE[sl]
    keyed.append(dict(slug=sl,created=created,fields=[
      ('nmtaKjK8F',S(TITLE[sl])),('GYVwNGT7P',S(sl)),('I3N4X7LSG',S(w['client'])),('ud3Nzbfie',S(w['cat'])),('GpTQNYj4o',S(yr)),
      ('fLsuFsMqS',img(w['img'],alt)),('shy3WqByl',N(SPAN[i])),('iTVgZ2gIi',S(w['overview'])),('e56pFMzjT',S(', '.join(w['delivered']))),
      ('gx136wchz',S('—')),('aCD11P9JN',R(rich(body))),('NVXzvE4qi',img(gallery[0],alt)),('QZbBQSf7H',img(w['img'],alt)),('U_S3rEm1S',img(gallery[1],alt))]))
n2=build('work','vuWPeZMM8.Dk2M21oE.mjs','vuWPeZMM8',chain(keyed,None,'work'))
print('blog items',n1,'work items',n2)

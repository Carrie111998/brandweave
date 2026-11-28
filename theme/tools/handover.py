import json,re,datetime,hashlib
S='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad/'
BASE='https://brandweave.digital'
def load(name):
    s=open(S+name,encoding='utf8').read()
    return json.loads(re.search(r'<script type="framer/handover" id="__framer__handoverData">(.*?)</script>',s,re.S).group(1))
class TB:
    def __init__(s): s.t=[]; s.prim={}
    def pr(s,v):
        k=(type(v).__name__,v)
        if k in s.prim: return s.prim[k]
        s.t.append(v); s.prim[k]=len(s.t)-1; return s.prim[k]
    def obj(s,fn):
        i=len(s.t); s.t.append(None); s.t[i]=fn(i); return i
    def wrapper(s,kind,val,cid=None):
        def b(i):
            ty=s.pr(kind)
            if val is None: return {"type":ty,"value":s.pr(None)}
            if kind=='responsiveimage':
                def im(j): return {"src":s.pr(val['src']),"srcSet":s.pr(val['srcSet']),"pixelWidth":s.pr(val['pixelWidth']),"pixelHeight":s.pr(val['pixelHeight']),"alt":s.pr(val['alt'])}
                return {"type":ty,"value":s.obj(im)}
            if kind=='richtext':
                def rt(j): return {"collectionId":s.pr(cid),"pointer":s.pr(val)}
                return {"type":ty,"value":s.obj(rt)}
            return {"type":ty,"value":s.pr(val)}
        return s.obj(b)
BLOG_KIND={'wd2yxMcuM':'string','MWfnNYXhx':'string','hK04oeaRY':'string','sByLqsdsz':'date','g2bxbupaD':'string','AMy_npPPR':'responsiveimage','eyqfIOQf5':'string','p1VmEfqYQ':'string','pUuQfNy5G':'richtext','id':'string'}
WORK_KIND={'nmtaKjK8F':'string','GYVwNGT7P':'string','I3N4X7LSG':'string','ud3Nzbfie':'string','GpTQNYj4o':'string','fLsuFsMqS':'responsiveimage','shy3WqByl':'number','iTVgZ2gIi':'string','e56pFMzjT':'string','gx136wchz':'string','aCD11P9JN':'richtext','NVXzvE4qi':'responsiveimage','QZbBQSf7H':'responsiveimage','U_S3rEm1S':'responsiveimage','id':'string'}
def build(orig,rows,KIND,cid,slug_map=None,set_slug_literal=None):
    """orig: parsed template handover; rows: list of dict(key->python value) with keys equal to the template item keys."""
    q=orig[2]
    if set_slug_literal is not None:
        q=re.sub(r'("right":\{"type":"LiteralValue","value":")[^"]*("\}\})',lambda m:m.group(1)+set_slug_literal+m.group(2),q)
    keys=list(orig[4].keys())
    tb=TB(); root=tb.obj(lambda i:{"0":1,"1":0})
    m1=tb.obj(lambda i:["Map",0,0])
    qi=tb.pr(q); arr=tb.obj(lambda i:[])
    tb.t[m1]=["Map",qi,arr]
    idxs=[]
    for r in rows:
        def item(i):
            d={}
            for k in keys:
                base=k.split('.',1)[1] if k.startswith('nextItemId.') else k
                kind=KIND.get(base,'string')
                v=r.get(k)
                if v is None and k.startswith('nextItemId'): d[k]=tb.pr(None)
                else: d[k]=tb.wrapper(kind,v,cid)
            return d
        idxs.append(tb.obj(item))
    tb.t[arr]=idxs
    # second map
    if slug_map:
        ent=[]
        def sm(i):
            out=["Map"]
            for rid_,slug in slug_map: out+= [tb.pr('getSlugByRecordId|vuWPeZMM8|default|'+rid_), tb.pr(slug)]
            return out
        last=tb.obj(sm)
    else: last=tb.obj(lambda i:["Map"])
    tb.t[root]={"0":m1,"1":last}
    js=json.dumps(tb.t,ensure_ascii=False,separators=(',',':'))
    return js.replace('</','<\\/')

# "Studio Method" (5 steps) -> "Onboarding Process" (4 steps), on home + services (html and mjs)
import sys,glob,re
root=sys.argv[1]
STEPS=[('1. Discover','1. Answer the essentials','A free 30-minute call to understand your business, audience, competitors and ambitions.','Answer a few important questions about your business, goals and what you need, so we understand the project from day one.','Free call','Quick questions'),
 ('2. Define','2. Get your quotation','We agree on positioning, personality and creative direction, then send a clear scope, timeline and fixed price.','We send you an official digital quotation with a clear scope, timeline and fixed price. No surprises later.','Fixed price','Official quote'),
 ('3. Design','3. Accept & share','We present concepts and develop the full identity or site design, with revision rounds built into every package.','Accept the quotation, send us the required items (logo, content, access) and make the payment as agreed.','Revisions included','Items & payment'),
 ('4. Build & Test','4. We’re live','We build the site and assets, then test everything on real phones, tablets and desktops before anything goes live.','We create, review with you and launch. Your project goes live, and we stay on hand for support.','Tested on real devices','Launch day')]
SUB=('Five clear stages, one small team. You always know what happens next and why.','Four simple steps from your first answers to launch day. You always know what happens next.')
def amp(t): return t.replace('&','&amp;')
def mjs(s):
    i=s.find('`5. Deliver & Support`')
    if i>0:
        hdr=list(re.finditer(r',/\*#__PURE__\*/ ?[A-Za-z_$][\w$]*\([A-Za-z_$][\w$]*,\{children:/\*#__PURE__\*/ ?[A-Za-z_$][\w$]*\([A-Za-z_$][\w$]*,\{breakpoint:',s[:i]))[-1]
        st=hdr.start(); en=s.find(']',i); seg=s[st:en]
        assert seg.count('(')==seg.count(')') and seg.count('{')==seg.count('}'),('unbalanced',seg.count('('),seg.count(')'))
        s=s[:st]+s[en:]
    s=s.replace('`Studio Method`','`Onboarding Process`').replace('`'+SUB[0]+'`','`'+SUB[1]+'`')
    for a,b,c,d,e,f in STEPS:
        s=s.replace('`'+a+'`','`'+b+'`').replace('`'+c+'`','`'+d+'`')
        s=re.sub(r'(?<!children:)`'+re.escape(e)+'`','`'+f+'`',s)  # step tags are props; leave plain text (e.g. Ways to work cards) alone
    return s
def html(s):
    i=s.find('data-framer-name="Process"')
    if i<0: return s
    j=s.find('data-framer-name="FAQ"',i); j=j if j>0 else s.find('data-framer-name="Footer"',i)
    seg=s[i:j]
    # drop 5th ticker item
    lis=[m.start() for m in re.finditer(r'<li[ >]',seg)]
    if len(lis)>=5:
        k=lis[4]; e=seg.find('</li>',k)+5; seg=seg[:k]+seg[e:]
    seg=seg.replace('>Studio</span>','>Onboarding</span>',1).replace('>Method</span>','>Process</span>',1).replace('>'+SUB[0]+'<','>'+SUB[1]+'<')
    for a,b,c,d,e2,f in STEPS:
        seg=seg.replace('>'+amp(a)+'<','>'+amp(b)+'<').replace('>'+c+'<','>'+d+'<').replace('>'+e2+'<','>'+f+'<')
    return s[:i]+seg+s[j:]
n=0
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
    s=open(p,encoding='utf8').read()
    if 'Studio Method' not in s and '5. Deliver & Support' not in s: continue
    t=mjs(s)
    if t!=s: open(p,'w',encoding='utf8').write(t); n+=1
for p in [root+'/index.html',root+'/services/index.html']:
    s=open(p,encoding='utf8').read(); t=html(s)
    if t!=s: open(p,'w',encoding='utf8').write(t); n+=1
print('process updated in',n,'files')

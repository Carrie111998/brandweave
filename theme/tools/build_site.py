import os,re,glob,shutil,subprocess,sys,datetime
S='/tmp/claude-0/-home-user-brandweave/22f7d1cb-0249-518a-9daa-0b3a07b2abb6/scratchpad'
OUT=S+'/deploy3'; T=S+'/tools'
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT)
shutil.copytree(S+'/mirror/framerusercontent.com',OUT+'/framerusercontent.com')
for dp,dn,fn in os.walk(S+'/mirror/pages'):
    rel=os.path.relpath(dp,S+'/mirror/pages')
    for f in fn:
        if f=='404.html': continue
        d=OUT if rel=='.' else OUT+'/'+rel
        os.makedirs(d,exist_ok=True); shutil.copy(os.path.join(dp,f),os.path.join(d,f))
def textfiles():
    for p in glob.glob(OUT+'/**/*',recursive=True):
        if p.endswith(('.html','.mjs')): yield p
def edit(fn):
    for p in textfiles():
        s=open(p,encoding='utf8').read(); o=s; s=fn(p,s)
        if s!=o: open(p,'w',encoding='utf8').write(s)
# 1. paths + domain
def f1(p,s):
    s=s.replace('https://framerusercontent.com/sites/','/framerusercontent.com/sites/')
    return s.replace('https://lucky-presentations-356533.framer.app','https://brandweave.digital')
edit(f1)
# 2. rebrand text
subprocess.run(['python3','-I',T+'/rebrand.py',OUT],check=True,stdout=subprocess.DEVNULL)
LABEL='[ A modern digital agency — human-led, AI-powered ]'
R2=[("Identity systems, product launches and motion-first websites for founders who refuse to blend in.","Brand identities, websites and search visibility for businesses across Bahrain and the GCC."),
("A small, senior team of strategists, designers and motion directors working from Bahrain with brands everywhere.","A small, selective team of designers and developers working from Bahrain with businesses across the GCC."),
('Bahrain, Portugal','Bahrain, GCC'),('Portugal','GCC'),('jobs@brandweave.agency','hello@brandweave.agency'),
('https://framer.com/@fawaz-ahamed','https://www.instagram.com/'),('https://contra.com/fawaz_ahamed','https://www.linkedin.com/'),('https://x.com/buildwithjoe97','https://www.behance.net/'),
('Framer ↗','Instagram ↗'),('Contra ↗','LinkedIn ↗'),('X ↗','Behance ↗'),('Built in Framer','Bahrain — serving the GCC')]
CSS=('<style id="brandweave-overrides">#__framer-badge-container,.__framer-badge{display:none!important;visibility:hidden!important}'
 '.framer-1mit8ub{display:none!important}.framer-1r2bgon{padding-top:18px}@media (max-width:809px){.framer-1r2bgon{padding-top:0}.framer-f2i5kc{margin-bottom:32px}.framer-1xsrjv1{width:100%!important;max-width:100%!important;left:auto!important;right:auto!important;transform:none!important}.framer-1ll5gsh{flex-wrap:wrap!important;column-gap:16px!important;row-gap:8px!important}}'
 '.framer-184scwh p.framer-styles-preset-1t29u6p,.framer-1x1enno p.framer-styles-preset-1t29u6p{--framer-font-size:200px!important}.framer-v2h3vb .framer-styles-preset-uia1cm,.framer-v2h3vb .framer-styles-preset-uia1cm *{--framer-text-transform:none!important;text-transform:none!important}'
 '@media (max-width:1199px) and (min-width:810px){.framer-184scwh p.framer-styles-preset-1t29u6p,.framer-1x1enno p.framer-styles-preset-1t29u6p{--framer-font-size:124px!important}}'
 '@media (max-width:809px){.framer-184scwh p.framer-styles-preset-1t29u6p,.framer-1x1enno p.framer-styles-preset-1t29u6p{--framer-font-size:54px!important}.framer-10eqm40{flex-wrap:wrap!important;column-gap:16px!important;row-gap:6px!important;justify-content:flex-start!important}}</style>')
def f2(p,s):
    for a,b in R2: s=s.replace(a,b)
    s=s.replace('children:`'+LABEL+'`','children:``').replace('children:`Brands that refuse to blend in`','children:`Weaving Ideas Into Digital Excellence`')
    if p.endswith('.mjs'):
        for a,b in (("Strategy","Websites"),("Identity","Branding")): s=s.replace(f"children:`{a}`",f"children:`{b}`")
        s=s.replace('s(d.div,{...y,...T,className:E(F,`framer-qxwusj`,g,C),','s(d.div,{...y,...T,onClickCapture:e=>{x===`mN17bHalv`&&e.target&&e.target.closest&&e.target.closest(`a`)&&j(`q6PQz0J39`)},className:E(F,`framer-qxwusj`,g,C),')
        s=s.replace('g61oFsRY_:`Strategy`','g61oFsRY_:`Websites`').replace('Iw0FH5wsj:`Identity`','Iw0FH5wsj:`Branding`')
        return s
    for a,b in (("Strategy","Websites"),("Identity","Branding")): s=s.replace(f">{a}<",f">{b}<")
    s=s.replace('>'+LABEL+'<','><')
    def hero(m):
        spans=re.findall(r'<span style="[^"]*">(?:Brands|that|refuse|to|blend|in)</span>',m.group(0))
        if len(spans)!=6: return m.group(0)
        words=['Weaving','Ideas','Into','Digital','Excellence']
        return ' '.join(re.sub(r'>[A-Za-z]+</span>','>'+w+'</span>',spans[min(i,5)]) for i,w in enumerate(words))
    s=re.sub(r'<span style="[^"]*">Brands</span> <span style="[^"]*">that</span> <span style="[^"]*">refuse</span> <span style="[^"]*">to</span> <span style="[^"]*">blend</span> <span style="[^"]*">in</span>',hero,s)
    if p.endswith('index.html') and 'brandweave-overrides' not in s: s=s.replace('</head>',CSS+'</head>',1)
    return s
edit(f2)
# 3. nav: Work, Services, Blog, Contact + Signup
subprocess.run(['python3','-I',T+'/nav.py',OUT],check=True,stdout=subprocess.DEVNULL)
# 4. root-absolute links
subprocess.run(['python3','-I',T+'/abs3.py',OUT],check=True,stdout=subprocess.DEVNULL)
print('framer pages built')

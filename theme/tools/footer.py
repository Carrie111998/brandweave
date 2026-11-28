# Footer: Socials -> Resources
import sys,glob
root=sys.argv[1]
L=[('Instagram ↗','Blog','https://www.instagram.com/','/blogs'),
   ('LinkedIn ↗','Website cost guide','https://www.linkedin.com/','/blogs/website-cost-business-budget'),
   ('Behance ↗','Launch checklist','https://www.behance.net/','/blogs/start-a-business-digital-launch-checklist')]
n=0
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')): continue
    s=open(p,encoding='utf8').read(); o=s
    if p.endswith('.mjs'):
        s=s.replace('children:`Socials`','children:`Resources`')
        for a,b,h,nh in L: s=s.replace('`'+a+'`','`'+b+'`').replace('`'+h+'`','`'+nh+'`').replace('"'+h+'"','"'+nh+'"')
    else:
        s=s.replace('>Socials<','>Resources<')
        for a,b,h,nh in L: s=s.replace('>'+a+'<','>'+b+'<').replace('href="'+h+'" target="_blank"','href="'+nh+'"').replace('href="'+h+'"','href="'+nh+'"')
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('footer updated',n)

# CTA block text
import re,os,shutil
here=os.path.dirname(os.path.abspath(__file__))
def cta_html(s):
    # replace CTA text inside each CTA Block; segments end at the next block so nothing is duplicated
    starts=[m.start() for m in re.finditer(r'data-framer-name="CTA Block"',s)]
    if not starts: return s
    out=[s[:starts[0]]]
    for k,a in enumerate(starts):
        b=starts[k+1] if k+1<len(starts) else len(s)
        lim=min(b,a+6000); seg=s[a:lim]
        seg=seg.replace('[ Got a brief? ]','[ Got a project? ]').replace('>cut</span>','>make</span>',1).replace('>the</span>','>it</span>',1).replace('>noise.</span>','>happen.</span>',1)
        out.append(seg); out.append(s[lim:b])
    return ''.join(out)
c=0
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')): continue
    s=open(p,encoding='utf8').read(); o=s
    if p.endswith('.mjs'): s=s.replace('`[ Got a brief? ]`','`[ Got a project? ]`').replace("`Let's cut the`","`Let's make it`").replace('`noise.`','`happen.`')
    else: s=re.sub(r' href="(?:https://brandweave\.digital)?/work/([a-z0-9-]+)/?"',r' data-bw-work="\1"',cta_html(s))
    if s!=o: open(p,'w',encoding='utf8').write(s); c+=1
print('cta updated',c)
os.makedirs(root+'/media',exist_ok=True)
for i in '1234': shutil.copy(f'{here}/procbg/proc-{i}.webp',f'{root}/media/process-{i}.webp')
# work: no individual pages
for d in glob.glob(root+'/work/*/'):
    shutil.rmtree(d)
print('work detail pages removed')
# keep a protected copy of the SVG icon sprites (Framer clears #svg-templates on some breakpoints)
n=0
for p in glob.glob(root+'/**/*.html',recursive=True):
    s=open(p,encoding='utf8').read()
    if 'bw-sprites-tpl' in s: continue
    m=re.search(r'<div id="svg-templates"[^>]*>(.*?)</div>',s,re.S)
    if not m or 'id="svg-' not in m.group(1): continue
    s=s.replace('</head>','<template id="bw-sprites-tpl">'+m.group(1)+'</template></head>',1)
    open(p,'w',encoding='utf8').write(s); n+=1
print('sprite backup added to',n)
# Framer formats dates in the browser as "Sept"; server HTML says "Sep" -> hydration mismatch
n=0
for p in glob.glob(root+'/**/*.html',recursive=True)+glob.glob(root+'/cms-api/tpl_*',recursive=True):
    s=open(p,encoding='utf8').read(); t=re.sub(r'(<time[^>]*>[^<]*?)\bSep (\d{4})',r'\1Sept \2',s)
    if t!=s: open(p,'w',encoding='utf8').write(t); n+=1
print('sept dates',n)

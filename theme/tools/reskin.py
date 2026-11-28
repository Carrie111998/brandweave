import re,glob,os,sys
root=sys.argv[1]; os.chdir(root)
COL=[('#2929FD','#ff4d1c'),('#2929fd','#ff4d1c'),('#000E29','#0b0b0b'),('#000e29','#0b0b0b'),('#F4F4F4','#f4efe8'),('#f4f4f4','#f4efe8'),('rgb(41 41 253','rgb(255 77 28'),('rgba(41, 41, 253','rgba(255, 77, 28'),('rgb(0 14 41','rgb(11 11 11'),('rgba(0, 14, 41','rgba(11, 11, 11')]
for f in glob.glob('css/*.css')+glob.glob('js/*.js'):
    if f.endswith('theme.css'): continue
    s=open(f,encoding='utf8').read(); o=s
    for a,b in COL: s=s.replace(a,b)
    if s!=o: open(f,'w',encoding='utf8').write(s)
LOGO='<span class="bw-logo"><b>✱</b>Brandweave</span>'
NAV=[('Work','/work/'),('Services','/services.html'),('Blog','/blog/'),('Contact','/contact.html')]
def desk():
    a=''.join(f'<a href="{h}" class="nav-link">{t}</a>' for t,h in NAV)
    return '<nav class="nav-desktop items-center gap-7" aria-label="Primary">'+a+'<a href="/signup.html" data-auth-cta class="btn-r"><span data-auth-label>Signup</span></a></nav>'
def mob():
    a=''
    for i,(t,h) in enumerate(NAV+[('Signup','/signup.html')]):
        extra=' data-auth-cta' if t=='Signup' else ''
        lab='<span data-auth-label>Signup</span>' if t=='Signup' else t
        a+=(f'<a href="{h}" data-menu-close{extra} class="menu-rise flex items-baseline justify-between border-b border-border py-4 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] sm:text-[3.5rem]" style="animation-delay: {i*0.06:.2f}s;">{lab}<span class="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">0{i+1}</span></a>')
    return '<nav class="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 sm:px-8" aria-label="Mobile">'+a+'</nav>'
n=0
for p in glob.glob('**/*.html',recursive=True):
    if p.startswith('tools/'): continue
    s=open(p,encoding='utf8',errors='ignore').read()
    if 'content="Framer' in s[:4000] or 'id="site-header"' not in s: continue
    o=s
    for a,b in COL: s=s.replace(a,b)
    s=re.sub(r'<span class="logo logo--img[^"]*">\s*<img[^>]*brandweave-logo[^>]*>\s*</span>',LOGO,s)
    s=re.sub(r'<nav class="nav-desktop.*?</nav>',lambda m:desk(),s,count=1,flags=re.S)
    s=re.sub(r'<nav class="mx-auto flex w-full max-w-\[1400px\] flex-1 flex-col justify-center[^>]*aria-label="Mobile">.*?</nav>',lambda m:mob(),s,count=1,flags=re.S)
    s=s.replace('A modern digital agency for websites, branding, SEO &amp; GEO and startup kits — human-led, AI-powered.','Weaving ideas into digital excellence.')
    if 'bw-bigword' not in s: s=s.replace('</footer>','<div class="bw-bigword" aria-hidden="true">Brandweave</div></footer>',1)
    if 'css/theme.css' not in s: s=s.replace('</head>','<link rel="stylesheet" href="/css/theme.css?v=3"></head>',1)
    s=s.replace('<meta name="theme-color" content="#f4f4f4">','<meta name="theme-color" content="#f4efe8">')
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('reskinned',n)

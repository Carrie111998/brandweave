# Remove whole Framer sections from SSR html and from the page bundle (keeps hydration consistent)
import sys,glob,re
root=sys.argv[1]
SECTIONS=[('index.html','framer-1mvz05b','Recognition')]
def js_end(s,i):
    """i at '(' ; return index after matching ')', skipping strings/template literals."""
    depth=0; st=[]; k=i
    while k<len(s):
        c=s[k]
        if st and st[-1]=='`':
            if c=='\\': k+=2; continue
            if c=='`': st.pop()
            elif c=='$' and s[k+1:k+2]=='{': st.append('{'); k+=2; continue
            k+=1; continue
        if st and st[-1] in '"\'':
            if c=='\\': k+=2; continue
            if c==st[-1]: st.pop()
            k+=1; continue
        if c in '"\'`': st.append(c); k+=1; continue
        if c=='{':
            if st and st[-1]=='{': st.append('{')
            depth+=0
        if c=='}' and st and st[-1]=='{':
            st.pop(); k+=1; continue
        if c=='(':
            depth+=1
        elif c==')':
            depth-=1
            if depth==0: return k+1
        k+=1
    raise ValueError('no match')
def html_div_end(s,i):
    depth=0
    for m in re.finditer(r'<(/?)div\b[^>]*>',s[i:]):
        depth+= -1 if m.group(1) else 1
        if depth==0: return i+m.end()
    raise ValueError('no div end')
for page,cls,name in SECTIONS:
    for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
        s=open(p,encoding='utf8').read()
        m=re.search(r',/\*#__PURE__\*/ ?[\w$]+\((?:[\w$]+\.)?[\w$`]+,\{className:`'+cls+r'`,"data-framer-name":`'+name+'`',s)
        if not m: continue
        st=m.start(); par=s.index('(',st+len(',/*#__PURE__*/')); en=js_end(s,par)
        s=s[:st]+s[en:]; open(p,'w',encoding='utf8').write(s); print('mjs removed',name,p.split('/')[-1])
    f=root+'/'+page; s=open(f,encoding='utf8').read()
    n=0
    while True:
        m=re.search(r'<div class="'+cls+r'"[^>]*data-framer-name="'+name+'"',s)
        if not m: break
        s=s[:m.start()]+s[html_div_end(s,m.start()):]; n+=1
    open(f,'w',encoding='utf8').write(s); print('html removed',name,n)

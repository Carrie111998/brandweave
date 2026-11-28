# Homepage intro: "Studio." -> "Approach." with new lead and eyebrow
import sys,glob,re
root=sys.argv[1]
EY_O='[ Hey, just an intro ]'; EY_N='[ Global reach · Quality first ]'
n=0
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
    s=open(p,encoding='utf8').read()
    if '`An independent studio building `' not in s: continue
    o=s
    s=s.replace('`An independent studio building `','`An independent digital team building `')
    s=s.replace('` We turn sharp strategy into identities, websites and motion that people remember.`','` We turn sharp strategy into identities, websites and digital experiences people remember.`')
    s=s.replace('`'+EY_O+'`','`'+EY_N+'`')
    s=re.sub(r'(children:\[/\*#__PURE__\*/ ?[\w$]+\(`span`,\{style:\{"--framer-text-color":`var\(--token-f28c7811-aaac-4e0c-9c8e-c9e5e343ed58\)`\},children:)`Studio`(\}\),/\*#__PURE__\*/ ?[\w$]+\(`span`,\{style:\{"--framer-text-color":`var\(--token-e3fcda6f)',r'\1`Approach`\2',s,count=1)
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
f=root+'/index.html'; s=open(f,encoding='utf8').read(); o=s
W=r'(<span style="display:inline-block;opacity:0\.15;transform:[^"]*">)'
s=re.sub(W+r'studio</span>',lambda m:m.group(1)+'digital</span> '+m.group(1)+'team</span>',s,count=1)
s=re.sub(W+r'motion</span> '+W+r'that</span> ('+W[1:-1]+r')people</span>',lambda m:m.group(1)+'digital</span> '+m.group(2)+'experiences</span> '+m.group(3)+'people</span>',s,count=1)
s=s.replace('>'+EY_O+'<','>'+EY_N+'<',1)
s=re.sub(r'(<h1 class="framer-text framer-styles-preset-hqlvnw"[^>]*><span [^>]*><span style="[^"]*">)Studio(</span>)',r'\1Approach\2',s,count=1)
if s!=o: open(f,'w',encoding='utf8').write(s); n+=1
print('approach updated in',n,'files')
s=open(f,encoding='utf8').read()
if 'bw-approach-css' not in s:
    s=s.replace('</head>','<style id="bw-approach-css">.framer-xkdek4 .framer-styles-preset-hqlvnw{--framer-font-size:128px!important;--framer-letter-spacing:-.06em!important;--framer-line-height:.92em!important}@media (max-width:1199.98px) and (min-width:810px){.framer-xkdek4 .framer-styles-preset-hqlvnw{--framer-font-size:88px!important}}@media (max-width:809.98px){.framer-xkdek4 .framer-styles-preset-hqlvnw{--framer-font-size:40px!important}}@media (max-width:809.98px){.framer-12weew8{white-space:normal!important;width:100%!important;max-width:100%!important}.framer-12weew8 p{white-space:normal!important}}</style></head>',1); open(f,'w',encoding='utf8').write(s)

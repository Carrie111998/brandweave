# Homepage About-us last card copy
import sys,glob,html
root=sys.argv[1]
OLD_H='Based in Bahrain, working worldwide'; NEW_H='Working Worldwide. Creating Without Limits.'
OLD_B='Taking 5 new projects each month'; NEW_B='Quality Over Quantity. Always.'
OLD_P="We're a small, selective team of designers and developers working alongside leading AI models. Every enquiry is read by someone who will actually work on your project."
P1='We believe every project deserves our full attention. That’s why we intentionally take on only 4–5 projects at a time, giving each client the dedicated focus, creative thinking, and personal attention needed to deliver exceptional results.'
P2='Your vision deserves more than a spot in a queue. It deserves our best work.'
n=0
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True):
    s=open(p,encoding='utf8').read()
    if OLD_P not in s or 'framer-lc0wlo' not in s: continue
    o=s
    # jsx factory used right before the paragraph span
    i=s.find('`'+OLD_P+'`'); j=s.rfind('(`span`',0,i); fn=s[s.rfind(' ',0,j)+1:j]
    s=s.replace('children:`'+OLD_P+'`','children:[`'+P1+'`,/*#__PURE__*/ '+fn+'(`br`,{}),/*#__PURE__*/ '+fn+'(`br`,{}),`'+P2+'`]')
    s=s.replace('`'+OLD_H+'`','`'+NEW_H+'`').replace('`'+OLD_B+'`','`'+NEW_B+'`')
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
f=root+'/index.html'; s=open(f,encoding='utf8').read(); o=s
s=s.replace('>'+html.escape(OLD_P,quote=False)+'<','>'+P1+'<br><br>'+P2+'<').replace('>'+OLD_P+'<','>'+P1+'<br><br>'+P2+'<')
s=s.replace('>'+OLD_H+'<','>'+NEW_H+'<').replace('>'+OLD_B+'<','>'+NEW_B+'<')
if s!=o: open(f,'w',encoding='utf8').write(s); n+=1
print('about card updated in',n,'files')
s=open(f,encoding='utf8').read()
if 'bw-about-css' not in s:
    s=s.replace('</head>','<style id="bw-about-css">.framer-3kcg4f{padding-bottom:16px!important}</style></head>',1); open(f,'w',encoding='utf8').write(s)

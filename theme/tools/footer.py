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

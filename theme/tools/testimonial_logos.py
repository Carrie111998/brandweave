# Testimonials: company logo tiles instead of person photos
import sys,glob,os,shutil,re
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
M={'WYoTdGehiK1yzz5sHcTNyfTFG2A.png':'halden','f69Pk7OjFuERXyEjFmrdnGF2Jg.png':'halden','xVPss1WAkUEKs6FhZ2cDhPJrNvs.png':'norra',
   'PLzew0TRV86JIRuPEmJBUrdYho.png':'pulse','faEZYHCP0C1oUbO5qWfr15dz4Xc.png':'orbit','WWopDckzIx0csUZJkok01p8P9BI.png':'ember'}
os.makedirs(root+'/media',exist_ok=True)
for n in set(M.values()): shutil.copy(f'{here}/testimg/logo-{n}.webp',f'{root}/media/client-{n}.webp')
c=0
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')): continue
    s=open(p,encoding='utf8').read(); o=s
    for k,v in M.items():
        s=s.replace('https://framerusercontent.com/images/'+k,'https://brandweave.digital/media/client-'+v+'.webp')
        s=s.replace('/framerusercontent.com/images/'+k,'/media/client-'+v+'.webp')
    if s!=o: open(p,'w',encoding='utf8').write(s); c+=1
print('testimonial logos in',c,'files')

import sys,glob,os,shutil
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
M={'UxnGdEUG8AetSbSZnyFmrBpbA4.png':'svc-web.webp','dKdiMr5cvea84qY7CfEsn8LXt0o.png':'svc-identity.webp',
   'wp4bohpiYbPLHswhZv2Zu2wCI.webp':'svc-search.webp','vh9j6NvicXH3gUxLGGMnUAgJEA.png':'svc-content.webp'}
os.makedirs(root+'/media',exist_ok=True)
for k,v in M.items(): shutil.copy(f"{here}/svcimg/{v.replace('-','_')}",f"{root}/media/{v}")
n=0
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')): continue
    s=open(p,encoding='utf8').read(); o=s
    for k,v in M.items(): s=s.replace('https://framerusercontent.com/images/'+k,'https://brandweave.digital/media/'+v)
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('service images replaced in',n,'files')

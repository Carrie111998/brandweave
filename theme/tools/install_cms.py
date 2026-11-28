# Install the Website CMS: API, editor page, front-end script on every page, link from the admin dashboard.
import sys,os,glob,shutil
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
os.makedirs(root+'/cms-api',exist_ok=True)
for f in ('_lib.php','_blog.php','get.php','save.php','upload.php','file.php','blog.php','blogs.php','sitemap.php'): shutil.copy(f'{here}/cmsapi/{f}',f'{root}/cms-api/{f}')
open(root+'/cms-api/.htaccess','w').write('<FilesMatch "^(_.*\\.php|tpl_.*|.*\\.json)$">\nRequire all denied\n</FilesMatch>\n<Files "get.php">\nRequire all granted\n</Files>\n<Files "defaults.json">\nHeader set Cache-Control "no-cache"\n</Files>\n')
for f in ('website.html','website.css','website.js'): shutil.copy(f'{here}/cmsapi/{f}',f'{root}/admin/{f}')
shutil.copy(here+'/bw-cms.js',root+'/bw-cms.js')
TAG='<script src="/bw-cms.js" defer></script>'; n=0
for p in glob.glob(root+'/**/index.html',recursive=True)+[root+'/index.html']:
    if '/account/' in p or '/admin/' in p: continue
    s=open(p,encoding='utf8').read()
    if 'bw-cms.js' in s: continue
    s=s.replace('</body>',TAG+'</body>',1); open(p,'w',encoding='utf8').write(s); n+=1
a=root+'/admin/index.html'; s=open(a,encoding='utf8').read()
if 'website.html' not in s:
    s=s.replace('</body>','<a href="/admin/website.html" style="position:fixed;right:18px;bottom:18px;z-index:9999;background:#ff4d1d;color:#0b0b0b;font:500 12px ui-monospace,monospace;text-transform:uppercase;text-decoration:none;padding:12px 16px;border-radius:10px;box-shadow:0 10px 30px -10px #0008">Website CMS →</a></body>',1)
    open(a,'w',encoding='utf8').write(s)
print('cms installed on',n,'pages')

# Append ?v=<content hash> to every reference to our own /bw-*.js|css (and portal css/js) so browsers never keep stale copies
# (Hostinger serves static files with max-age=1 year).
import sys, glob, re, hashlib, os
root = sys.argv[1]
def ver(name):
    p = os.path.join(root, name.lstrip('/'))
    if not os.path.exists(p): return None
    return hashlib.md5(open(p, 'rb').read()).hexdigest()[:8]
pat = re.compile(r'((?:src|href)=")(/(?:bw-[a-z-]+\.(?:js|css)|css/[a-z-]+\.css|js/[a-z-]+\.js))(?:\?v=[^"]*)?(")')
n = 0
files = glob.glob(root + '/**/*.html', recursive=True) + glob.glob(root + '/cms-api/tpl_*', recursive=True) + glob.glob(root + '/**/*.php', recursive=True)
for f in files:
    s = open(f, encoding='utf8').read()
    def rep(m):
        v = ver(m.group(2))
        return m.group(1) + m.group(2) + ('?v=' + v if v else '') + m.group(3)
    t = pat.sub(rep, s)
    if t != s: open(f, 'w', encoding='utf8').write(t); n += 1
print('cache-busted', n)

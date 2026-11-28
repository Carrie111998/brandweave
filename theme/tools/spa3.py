import http.server,socketserver,os,sys,re
root=sys.argv[1]; os.chdir(root)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        full=self.path; p=full.split('?')[0]
        m=re.search(r'range=([0-9,-]+)',full)
        if p.endswith('.framercms') and os.path.isfile('.'+p):
            d=open('.'+p,'rb').read()
            if m: d=b''.join(d[int(a):int(b)+1] for a,b in (x.split('-') for x in m.group(1).split(',')))
            self.send_response(200); self.send_header('Content-Type','application/octet-stream'); self.send_header('Content-Length',str(len(d))); self.send_header('Access-Control-Allow-Origin','*'); self.end_headers(); self.wfile.write(d); return
        if p!='/' and not p.endswith('/') and not os.path.splitext(p)[1] and os.path.isdir('.'+p) and p.split('/')[1] in('work','services','blogs','contact','legal','studio'):
            self.path=p+'/index.html'
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address=True
socketserver.TCPServer(('',8766),H).serve_forever()

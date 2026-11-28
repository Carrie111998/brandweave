import http.server,socketserver,os,sys
root=sys.argv[1]; os.chdir(root)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_GET(self):
        p=self.path.split('?')[0]
        if p!='/' and not p.endswith('/') and not os.path.splitext(p)[1] and os.path.isdir('.'+p) and p.split('/')[1] in('work','services','blogs','contact','legal','studio'):
            self.path=p+'/index.html'
        return super().do_GET()
socketserver.TCPServer.allow_reuse_address=True
socketserver.TCPServer(('',8766),H).serve_forever()

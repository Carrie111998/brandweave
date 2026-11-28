import http.server,socketserver,os,sys
root=sys.argv[1]; os.chdir(root)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def translate_path(self,p):
        r=super().translate_path(p)
        return r
socketserver.TCPServer.allow_reuse_address=True
socketserver.TCPServer(('',8766),H).serve_forever()

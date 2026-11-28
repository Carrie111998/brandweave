import struct,json
# value = (type, flag, payload)   payload: str | int(date ms) | float | None
def _u32(d,p): return struct.unpack('>I',d[p:p+4])[0],p+4
def read_val(d,p):
    t=d[p]; p+=1
    if t==0x00: return (0,0,None),p
    if t in (0x0c,0x0a,0x0d,0x0e):
        n,p=_u32(d,p); return (t,0,d[p:p+n].decode('utf8')),p+n
    if t==0x0b:
        fl=d[p]; p+=1; n,p=_u32(d,p); return (t,fl,d[p:p+n].decode('utf8')),p+n
    if t==0x04: return (t,0,struct.unpack('>Q',d[p:p+8])[0]),p+8
    if t==0x08: return (t,0,struct.unpack('>d',d[p:p+8])[0]),p+8
    if t==0x02: return (t,0,d[p]),p+1
    raise Exception('type %x at %d'%(t,p))
def enc_val(v):
    t,fl,x=v
    if t==0: return b'\x00'
    if t in (0x0c,0x0a,0x0d,0x0e):
        b=x.encode('utf8'); return bytes([t])+struct.pack('>I',len(b))+b
    if t==0x0b:
        b=x.encode('utf8'); return bytes([t,fl])+struct.pack('>I',len(b))+b
    if t==0x04: return bytes([t])+struct.pack('>Q',x)
    if t==0x08: return bytes([t])+struct.pack('>d',x)
    if t==0x02: return bytes([t,x])
    raise Exception(t)
# ---- chunk
def read_chunk(d):
    n,p=_u32(d,0); items=[]
    for i in range(n):
        start=p; nf=struct.unpack('>H',d[p:p+2])[0]; p+=2; f=[]
        for j in range(nf):
            kl,p=_u32(d,p); k=d[p:p+kl].decode(); p+=kl
            v,p=read_val(d,p); f.append((k,v))
        items.append({'fields':f,'off':start,'len':p-start})
    assert p==len(d),(p,len(d))
    return items
def enc_item(fields):
    b=struct.pack('>H',len(fields))
    for k,v in fields:
        kb=k.encode(); b+=struct.pack('>I',len(kb))+kb+enc_val(v)
    return b
def write_chunk(item_fields):
    out=struct.pack('>I',len(item_fields)); offs=[]
    for f in item_fields:
        b=enc_item(f); offs.append((len(out),len(b))); out+=b
    return out,offs
# ---- indexes
def read_indexes(d,ranges):
    secs=[]
    for a,b in ranges:
        p=a; n,p=_u32(d,p); hdr=d[p:p+n].decode(); p+=n
        nf=d[p]; p+=1; names=[]
        for i in range(nf):
            kl,p=_u32(d,p); names.append(d[p:p+kl].decode()); p+=kl
        cnt,p=_u32(d,p); ents=[]
        for i in range(cnt):
            vals=[]
            for j in range(nf):
                v,p=read_val(d,p); vals.append(v)
            ci=struct.unpack('>H',d[p:p+2])[0]; p+=2; off,p=_u32(d,p); ln,p=_u32(d,p)
            ents.append((vals,ci,off,ln))
        assert p==b,(p,b,names)
        secs.append({'hdr':hdr,'names':names,'ents':ents})
    return secs
def enc_index(sec):
    h=sec['hdr'].encode(); out=struct.pack('>I',len(h))+h+bytes([len(sec['names'])])
    for nm in sec['names']:
        nb=nm.encode(); out+=struct.pack('>I',len(nb))+nb
    out+=struct.pack('>I',len(sec['ents']))
    for vals,ci,off,ln in sec['ents']:
        for v in vals: out+=enc_val(v)
        out+=struct.pack('>HII',ci,off,ln)
    return out

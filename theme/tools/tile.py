import sys
from PIL import Image
src,out=sys.argv[1],sys.argv[2]; seg=int(sys.argv[3]) if len(sys.argv)>3 else 1800
i=Image.open(src); n=(i.height+seg-1)//seg
o=Image.new('RGB',(n*(i.width+8),seg),'white')
for k in range(n): o.paste(i.crop((0,k*seg,i.width,min(i.height,(k+1)*seg))),(k*(i.width+8),0))
o.save(out); print(n)

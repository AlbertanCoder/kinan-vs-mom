# sh.py <out> <tile width> <columns> <dir> <names…>
import sys
from PIL import Image
o,w,c,d=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
I=[]
for n in sys.argv[5:]:
    try: i=Image.open(f'{d}/{n}.jpg').convert('RGB')
    except Exception: print('no',n); continue
    I.append(i.resize((w,int(i.height*w/i.width)),Image.LANCZOS))
R=[I[k:k+c] for k in range(0,len(I),c)]; H=sum(max(i.height for i in r)+6 for r in R)
S=Image.new('RGB',(c*(w+6),H),(40,40,40)); y=0
for r in R:
    for k,i in enumerate(r): S.paste(i,(k*(w+6),y))
    y+=max(i.height for i in r)+6
S.save(o); print(S.size)

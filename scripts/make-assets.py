# Rebuilds public/model from the source GLB (not included):
#   python3 -I scripts/make-assets.py path/to/MaterialsVariantsShoe.glb public/model
# Source: github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe  (needs Pillow, numpy)
import sys, io, json, struct
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
src, out = sys.argv[1], sys.argv[2]
b = open(src,'rb').read()
n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20+n]); BIN = b[20+n+8:]
def view(i):
    v = j['bufferViews'][i]; o = v.get('byteOffset',0); return BIN[o:o+v['byteLength']]
def img(i): return Image.open(io.BytesIO(view(j['images'][i]['bufferView']))).convert('RGB')
orm, mid, nrm, street = img(0), img(1), img(2), img(4)

# ---- remove the original tongue logo (not covered by the model licence)
S = 2048
box = (533, 575, 645, 750)
def flatten(im):
    d = ImageDraw.Draw(im)
    fill = tuple(int(v) for v in np.median(np.array(im.crop((520,740,640,770))).reshape(-1,3),axis=0))
    ref  = tuple(int(v) for v in np.median(np.array(im.crop((540,590,560,610))).reshape(-1,3),axis=0))
    d.rectangle(box, fill=ref)
    return im
orm, mid, nrm, street = map(flatten, (orm, mid, nrm, street))

# ---- replace the midsole lettering with an embossed HAMMER wordmark
from PIL import ImageFont
C, ANG = (1771, 880), 80
def placed(layer):
    r = layer.rotate(ANG, expand=True, resample=Image.BICUBIC)
    full = Image.new('L', (2048,2048), 0); full.paste(r, (C[0]-r.width//2, C[1]-r.height//2)); return full
area = placed(Image.new('L', (292, 58), 255)).filter(ImageFilter.GaussianBlur(3))
tile = nrm.crop((1722, 682, 1800, 742)); src = Image.new('RGB', (2048,2048), (128,128,255))
for x in range(1670, 1870, 78):
    for y in range(700, 1060, 60): src.paste(tile, (x,y))
nrm = Image.composite(src, nrm, area)
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 80)
b0 = font.getbbox('HAMMER'); word = Image.new('L', (b0[2]-b0[0], b0[3]-b0[1]), 0)
ImageDraw.Draw(word).text((-b0[0], -b0[1]), 'HAMMER', font=font, fill=255)
word = word.resize((256, 40), Image.LANCZOS)
letters = placed(word)
h = np.array(letters.filter(ImageFilter.GaussianBlur(1.4))).astype(np.float32)/255*4.5
gy, gx = np.gradient(h)
N = np.array(nrm).astype(np.float32)/127.5-1
N[...,0] -= gx; N[...,1] += gy
N /= np.linalg.norm(N, axis=-1, keepdims=True)
nrm = Image.fromarray(((N+1)*127.5).clip(0,255).astype(np.uint8))
wordmask = np.array(letters).astype(np.float32)/255

A = np.array(street).astype(np.float32); M = np.array(mid).astype(np.float32)
lumS = A @ np.array([.299,.587,.114]); lumM = M @ np.array([.299,.587,.114])
accent = (A[...,0]-A[...,1] > 45)
mesh   = (M[...,2]-M[...,0] > 35) & ~accent
white  = (lumS > 140) & ~accent & ~mesh
dark   = ~(accent|mesh|white)

detail = np.ones((S,S), np.float32)
for mask, lum in ((accent,lumS),(mesh,lumM),(white,lumS),(dark,lumS)):
    detail[mask] = lum[mask] / max(np.median(lum[mask]), 1)
detail = np.clip(detail, .35, 1.8) * (1 - .34*wordmask)

# ---- HAMMER mark on the tongue: a slanted H
logo = Image.new('L', (S*1, S*1), 0)
d = ImageDraw.Draw(logo)
cx, cy = 590, 664
def P(pts): d.polygon([(cx+x*.9, cy+y*.9) for x,y in pts], fill=255)
P([(-36,-52),(-12,-52),(-12,52),(-36,52)])
P([(12,-52),(36,-52),(36,52),(12,52)])
P([(-12,-12),(12,-12),(12,12),(-12,12)])
logo = logo.rotate(90, center=(cx,cy), resample=Image.BICUBIC)
L = np.array(logo) > 127
accent = accent | L; dark = dark & ~L; detail[L] = 1.0

mask = np.stack([mesh, accent, white], -1).astype(np.uint8)*255
Image.fromarray(mask).filter(ImageFilter.GaussianBlur(.6)).save(out+'/mask.png', optimize=True)
Image.fromarray(np.clip(detail*128,0,255).astype(np.uint8)).save(out+'/detail.jpg', quality=84)
orm.save(out+'/orm.jpg', quality=80)
nrm.save(out+'/normal.jpg', quality=86)

# ---- geometry-only GLB (textures are applied in code)
prim = j['meshes'][0]['primitives'][0]
accs = [prim['attributes']['POSITION'], prim['attributes']['NORMAL'], prim['attributes']['TEXCOORD_0'], prim['indices']]
views=[]; accessors=[]; buf=bytearray()
for new,i in enumerate(accs):
    a = dict(j['accessors'][i]); v = j['bufferViews'][a['bufferView']]
    size = {5126:4,5123:2,5125:4}[a['componentType']]; comps={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    el=size*comps; stride=v.get('byteStride',el); off=v.get('byteOffset',0)+a.get('byteOffset',0)
    data=b''.join(BIN[off+k*stride:off+k*stride+el] for k in range(a['count']))
    while len(buf)%4: buf.append(0)
    views.append({'buffer':0,'byteOffset':len(buf),'byteLength':len(data),'target':34963 if new==3 else 34962})
    buf+=data; a['bufferView']=new; a.pop('byteOffset',None); accessors.append(a)
while len(buf)%4: buf.append(0)
g={'asset':{'version':'2.0','copyright':'Based on Materials Variants Shoe (c) 2020 Shopify, CC BY 4.0'},
 'scene':0,'scenes':[{'nodes':[0]}],'nodes':[{'mesh':0,'name':'Shoe'}],
 'meshes':[{'primitives':[{'attributes':{'POSITION':0,'NORMAL':1,'TEXCOORD_0':2},'indices':3}]}],
 'accessors':accessors,'bufferViews':views,'buffers':[{'byteLength':len(buf)}]}
js=json.dumps(g,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
open(out+'/shoe.glb','wb').write(struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(buf))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(buf),b'BIN\0')+buf)

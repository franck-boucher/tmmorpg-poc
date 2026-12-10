"""Demo pipeline hybride ETIAGE : projection OKLab sur palette de lieu (8 couleurs) + tramage Bayer 4x4
autorise uniquement entre deux teintes proches en luminance (bible §11.2). Pur Python (stdlib)."""
import struct, sys
src, dst = sys.argv[1], sys.argv[2]
HEX = ["5B5A4A","9C8E62","4F6B6A","D8D2C0","C9B98A",  # Vasieres : vase, sable mouille, chenal, ciel de vase, paille
       "1B1A22","EFE6D2","2B2D4A"]                      # encre indigo, velin, indigo d'ombre
def s2l(c):
    c/=255.0
    return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def oklab(r,g,b):
    r,g,b=s2l(r),s2l(g),s2l(b)
    l=0.4122214708*r+0.5363325363*g+0.0514459929*b
    m=0.2119034982*r+0.6806995451*g+0.1073969566*b
    s=0.0883024619*r+0.2817188376*g+0.6299787005*b
    l,m,s=l**(1/3),m**(1/3),s**(1/3)
    return (0.2104542553*l+0.7936177850*m-0.0040720468*s,
            1.9779984951*l-2.4285922050*m+0.4505937099*s,
            0.0259040371*l+0.7827717662*m-0.8086757660*s)
PAL=[tuple(int(h[i:i+2],16) for i in (0,2,4)) for h in HEX]
PLAB=[oklab(*c) for c in PAL]
BAYER=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
cache={}
def two_nearest(r,g,b):
    k=(r>>2,g>>2,b>>2)
    v=cache.get(k)
    if v is None:
        L=oklab(r,g,b)
        d=sorted(((L[0]-p[0])**2+(L[1]-p[1])**2+(L[2]-p[2])**2,i) for i,p in enumerate(PLAB))
        (d1,i1),(d2,i2)=d[0],d[1]
        t=(d1**0.5)/((d1**0.5)+(d2**0.5)+1e-9)
        dither=abs(PLAB[i1][0]-PLAB[i2][0])<0.16  # tramage seulement entre teintes adjacentes en luminance
        v=(i1,i2,t if dither else 0.0)
        cache[k]=v
    return v
data=open(src,'rb').read()
off=struct.unpack_from('<I',data,10)[0]; w,h=struct.unpack_from('<ii',data,18); bpp=struct.unpack_from('<H',data,28)[0]
assert bpp==24
topdown=h<0; h=abs(h); row=(w*3+3)&~3
out=bytearray(data[:off]); body=bytearray(row*h)
for y in range(h):
    base=off+y*row; ob=y*row
    by=BAYER[y&3]
    for x in range(w):
        p=base+x*3
        b,g,r=data[p],data[p+1],data[p+2]
        i1,i2,t=two_nearest(r,g,b)
        idx=i2 if t*2>(by[x&3]+0.5)/16 else i1   # t in [0,0.5] -> seuil Bayer
        c=PAL[idx]
        q=ob+x*3; body[q]=c[2]; body[q+1]=c[1]; body[q+2]=c[0]
out+=body
open(dst,'wb').write(out)
print("ok",w,h,len(cache))

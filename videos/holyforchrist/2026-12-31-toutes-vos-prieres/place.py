import numpy as np, wave
def rd(f):
    w=wave.open(f);return w.getframerate(),np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
sr,x=rd('den2.wav')
h=int(.02*sr);n=len(x)//h;db=20*np.log10(np.sqrt((x[:n*h].reshape(n,h)**2).mean(1)+1e-12))
ref=np.percentile(db,95);m=db>ref-26
segs=[];i=0
while i<n:
    if m[i]:
        j=i
        while j<n and m[j]: j+=1
        segs.append([i,j]);i=j
    else:i+=1
mg=[]
for s in segs:
    if mg and s[0]-mg[-1][1]<15: mg[-1][1]=s[1]
    else: mg.append(s)
S=[(a*.02,b*.02) for a,b in mg if (b-a)*.02>=0.2 and db[a:b].max()>ref-10]
assert len(S)==39
B=[([0],0.6),([1],7.1),([2],8.15),([3],9.2),([4],10.2),([5],11.1),([6],15.5),([7],20.4),([8],28.6),
   ([9,10,11],75.2),([12,13],82.9),([14,15],88.1),([16,17],93.3),([18,19,20,21,22,23],98.7),([24],108.3),
   ([25],115.9),([26],117.25),([27],118.4),([28],119.6),([29],120.8),([30,31],122.0),([32,33,34],126.9),([35],135.9),([36,37],140.9)]
L=148.5
for tag in 'CD':
    _,y=rd('full%s.wav'%tag); out=np.zeros(int(L*sr),np.float32); last=0
    for idx,st in B:
        t=st; assert t>=last-0.01,(idx,t,last)
        for k,i in enumerate(idx):
            a,b=S[i]; s=int(max(0,a-.1)*sr); e=int(min(len(y)/sr,b+.35)*sr); seg=y[s:e].copy()
            f=int(.03*sr); seg[:f]*=np.linspace(0,1,f); g=int(.15*sr); seg[-g:]*=np.linspace(1,0,g)
            p=int(t*sr); out[p:p+len(seg)]+=seg[:len(out)-p]
            if k<len(idx)-1: t+=(b-a)+.1+min(S[idx[k+1]][0]-b,0.5)
        last=t+(b-a)+.1
    print(tag,'last',round(last,2))
    out=out/np.abs(out).max()*.89
    o=wave.open('track%s.wav'%tag,'wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes((out*32767).astype(np.int16).tobytes())

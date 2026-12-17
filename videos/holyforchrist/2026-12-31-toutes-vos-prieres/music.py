# soft piano + pad, 66 bpm, C Am F G — no percussion
import numpy as np, wave, sys
SR=44100; L=float(sys.argv[2]); N=int(L*SR); mix=np.zeros(N)
mtof=lambda m:440*2**((m-69)/12)
def note(f,d,dec):
    t=np.arange(int(d*SR))/SR
    x=np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-t/.4)+.1*np.sin(6*np.pi*f*t)*np.exp(-t/.2)
    return x*np.minimum(1,t/.008)*np.exp(-t/dec)
def pad(f,d):
    t=np.arange(int(d*SR))/SR; a=np.minimum(1,t/1.5)*np.minimum(1,(d-t)/1.5)
    return a*(np.sin(2*np.pi*f*t)+np.sin(2*np.pi*f*1.003*t)+.5*np.sin(2*np.pi*f*2.001*t))/2.5
def add(x,at,g):
    i=int(at*SR); j=min(N,i+len(x))
    if i<N: mix[i:j]+=x[:j-i]*g
prog=[(60,64,67),(57,60,64),(53,57,60),(55,59,62)]
bar=60/66*4
for b in range(int(L/bar)+1):
    t0=b*bar; ch=prog[b%4]
    for m in ch: add(pad(mtof(m-12),bar+1),t0,.10)
    add(note(mtof(ch[0]-24),bar,2.5),t0,.35)
    arp=[ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+12,ch[2]+12,ch[0]+24,ch[2]+12,ch[1]+12]
    if b>=1:
        for k,m in enumerate(arp): add(note(mtof(m),2,1.0),t0+k*bar/8,.12 if k%2 else .17)
# echo
d=int(.38*SR); e=mix.copy(); e[d:]+=mix[:-d]*.35; e[2*d:]+=mix[:-2*d]*.15; mix=e
f=np.ones(N); f[:int(2*SR)]=np.linspace(0,1,int(2*SR)); f[-int(4*SR):]=np.linspace(1,0,int(4*SR)); mix*=f
mix=mix/np.abs(mix).max()*.7; st=np.stack([mix,mix],1)
with wave.open(sys.argv[1],'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())

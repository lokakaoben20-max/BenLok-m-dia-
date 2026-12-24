# flûte de louange douce sur nappe + piano, sans percussion — Sol majeur, 60 bpm
import numpy as np, wave, sys
SR=44100; L=float(sys.argv[2]); N=int(L*SR); mix=np.zeros(N)
mtof=lambda m:440*2**((m-69)/12); rng=np.random.default_rng(7)
def add(x,at,g):
    i=int(at*SR); j=min(N,i+len(x))
    if i<N: mix[i:j]+=x[:j-i]*g
def flute(f,d):
    t=np.arange(int(d*SR))/SR
    vib=1+.006*np.sin(2*np.pi*5.2*t)*np.minimum(1,t/.6)
    ph=2*np.pi*f*np.cumsum(vib)/SR
    x=np.sin(ph)+.18*np.sin(2*ph)+.06*np.sin(3*ph)
    br=rng.normal(0,1,len(t)); br=np.convolve(br,np.ones(30)/30,'same')*.5
    a=np.minimum(1,t/.12)*np.minimum(1,(d-t)/.25).clip(0)
    a*=1+.15*np.sin(np.pi*t/d)
    return a*(x+br*(.25*np.exp(-t/.15)+.05))
def pad(f,d):
    t=np.arange(int(d*SR))/SR; a=np.minimum(1,t/2)*np.minimum(1,(d-t)/2).clip(0)
    return a*sum(np.sin(2*np.pi*f*k*(1+.002*j)*t)/k for k in (1,2,3) for j in (0,1))/4
def piano(f,d,dec=2.5):
    t=np.arange(int(d*SR))/SR
    x=sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*k/dec)/k**1.4 for k in range(1,6))
    return x*np.minimum(1,t/.006)*np.exp(-t/dec)
bpm=60; beat=60/bpm; bar=4*beat
prog=[(55,59,62),(52,55,59),(48,52,55),(50,54,57)]  # G Em C D
# mélodie (note midi, durée en temps) par mesure, 8 mesures
mel=[[(74,2),(71,1),(74,1)],[(76,3),(74,1)],[(72,2),(71,1),(69,1)],[(69,3),(None,1)],
     [(71,1),(74,1),(79,2)],[(78,2),(76,2)],[(76,1),(74,1),(72,1),(71,1)],[(74,3),(None,1)]]
nb=int(L/bar)+1
for b in range(nb):
    t0=b*bar; ch=prog[b%4]
    for m in ch: add(pad(mtof(m-12),bar+2.5),t0,.09)
    add(piano(mtof(ch[0]-24),bar*1.3,3),t0,.22)
    for k,m in enumerate([ch[0],ch[1],ch[2],ch[1]]): add(piano(mtof(m),bar,2),t0+k*beat,.07)
    if 1<=b<nb-1:
        tt=t0
        for m,dd in mel[(b-1)%8]:
            if m: add(flute(mtof(m),dd*beat+.08),tt,.20)
            tt+=dd*beat
d=int(.5*SR); e=mix.copy()
for k,g in ((1,.3),(2,.15),(3,.07)): e[k*d:]+=mix[:-k*d]*g
mix=e
f=np.ones(N); f[:int(2*SR)]=np.linspace(0,1,int(2*SR)); f[-int(4*SR):]=np.linspace(1,0,int(4*SR)); mix*=f
mix=mix/np.abs(mix).max()*.7; st=np.stack([mix,mix],1)
with wave.open(sys.argv[1],'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())

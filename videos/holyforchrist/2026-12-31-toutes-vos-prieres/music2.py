# 3 soft styles, no percussion: piano | cordes | harpe
import numpy as np, wave, sys
SR=44100; style=sys.argv[3]; L=float(sys.argv[2]); N=int(L*SR); mix=np.zeros(N)
mtof=lambda m:440*2**((m-69)/12)
rng=np.random.default_rng(3)
def piano(f,d,dec):
    t=np.arange(int(d*SR))/SR
    x=sum(np.sin(2*np.pi*f*k*t*(1+.0004*k*k))*np.exp(-t*k/dec/1.2)/k**1.3 for k in range(1,7))
    return x*np.minimum(1,t/.006)*np.exp(-t/dec)
def string(f,d):
    t=np.arange(int(d*SR))/SR; a=np.minimum(1,t/2.2)*np.minimum(1,(d-t)/2.0)
    vib=1+.003*np.sin(2*np.pi*5*t)
    x=sum(np.sin(2*np.pi*f*k*vib*t+det)/k for k in range(1,6) for det in (0,1.3)) 
    x+=sum(np.sin(2*np.pi*f*1.004*k*t)/k for k in range(1,4))
    return a*x/8
def harp(f,d):
    t=np.arange(int(d*SR))/SR
    x=np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t/.5)+.15*np.sin(6*np.pi*f*t)*np.exp(-t/.25)
    return x*np.minimum(1,t/.003)*np.exp(-t/1.6)
def add(x,at,g):
    i=int(at*SR); j=min(N,i+len(x))
    if i<N: mix[i:j]+=x[:j-i]*g
if style=='piano':   # piano seul, lent, mélodie simple — Ré majeur, 58 bpm
    bpm=58; prog=[(62,66,69),(59,62,66),(55,59,62),(57,61,64)]
    mel=[[78,76,74,None],[74,73,71,None],[71,74,76,None],[76,None,73,None]]
    bar=60/bpm*4
    for b in range(int(L/bar)+1):
        t0=b*bar; ch=prog[b%4]
        add(piano(mtof(ch[0]-24),bar*1.2,3),t0,.30)
        for k,m in enumerate([ch[0]-12,ch[1]-12,ch[2]-12,ch[1]-12]): add(piano(mtof(m),bar,2.2),t0+k*bar/4,.11)
        if b>=1:
            for k,m in enumerate(mel[b%4]):
                if m: add(piano(mtof(m),bar,2.4),t0+k*bar/4,.20)
    d=int(.45*SR); rv=.25
elif style=='cordes':  # nappes de cordes chaudes, très lentes — Mi bémol
    bpm=50; prog=[(51,55,58,63),(48,51,55,60),(44,48,51,56),(46,50,53,58)]
    bar=60/bpm*4
    for b in range(int(L/bar)+1):
        t0=b*bar; ch=prog[b%4]
        for m in ch: add(string(mtof(m),bar+2.2),t0,.16)
        add(string(mtof(ch[0]-12),bar+2.2),t0,.22)
        if b>=1: add(string(mtof(ch[-1]+12),bar+1.5),t0+bar/2,.09)
    d=int(.6*SR); rv=.3
else:  # harpe — arpèges légers, Fa majeur, 70 bpm
    bpm=70; prog=[(53,57,60),(50,53,57),(46,50,53),(48,52,55)]
    bar=60/bpm*4
    for b in range(int(L/bar)+1):
        t0=b*bar; ch=prog[b%4]
        for m in ch: add(string(mtof(m-12),bar+2),t0,.05)
        seq=[ch[0],ch[1],ch[2],ch[0]+12,ch[1]+12,ch[2]+12,ch[0]+24,ch[2]+12]
        for k,m in enumerate(seq): add(harp(mtof(m),3),t0+k*bar/8+rng.uniform(0,.01),.16)
    d=int(.33*SR); rv=.3
e=mix.copy(); e[d:]+=mix[:-d]*rv; e[2*d:]+=mix[:-2*d]*rv*.45; e[3*d:]+=mix[:-3*d]*rv*.2; mix=e
f=np.ones(N); f[:int(2*SR)]=np.linspace(0,1,int(2*SR)); f[-int(4*SR):]=np.linspace(1,0,int(4*SR)); mix*=f
mix=mix/np.abs(mix).max()*.7; st=np.stack([mix,mix],1)
with wave.open(sys.argv[1],'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())

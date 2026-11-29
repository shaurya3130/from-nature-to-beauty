"""Synthesise a TEMP music bed + SFX in code (no samples, no licensed audio).
Replace with a licensed track in the final edit. Usage: python3 make_audio.py preset out.wav"""
import numpy as np, sys, wave
SR=44100
def env(n,a,r):
    e=np.ones(n);a=int(a*SR);r=int(r*SR)
    if a: e[:a]=np.linspace(0,1,a)
    if r: e[-r:]*=np.linspace(1,0,r)
    return e
def note(f,dur,amp=.2,a=.8,r=1.2,harm=(1,.35,.12),det=.0015):
    n=int(dur*SR);t=np.arange(n)/SR;s=np.zeros(n)
    for k,h in enumerate(harm,1):
        for d in (-det,det): s+=h*np.sin(2*np.pi*f*k*(1+d)*t)
    return s*env(n,a,r)*amp/len(harm)
def bell(f,dur=2.4,amp=.18):
    n=int(dur*SR);t=np.arange(n)/SR
    return amp*(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t)+.15*np.sin(2*np.pi*f*3.98*t))*np.exp(-t*2.2)*env(n,.005,.2)
def drip(amp=.5):
    n=int(.35*SR);t=np.arange(n)/SR;f=900+1600*np.exp(-t*30)
    return amp*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)
def whoosh(dur=1.0,amp=.25):
    n=int(dur*SR);x=np.random.default_rng(1).standard_normal(n)
    y=np.convolve(x,np.ones(60)/60,'same');e=np.sin(np.linspace(0,np.pi,n))**2
    return amp*y*e/np.max(np.abs(y))
def tabla(f=180,amp=.5):
    n=int(.45*SR);t=np.arange(n)/SR;ff=f*(1+.6*np.exp(-t*40))
    return amp*np.sin(2*np.pi*np.cumsum(ff)/SR)*np.exp(-t*9)
def reverb(x,mix=.35):
    y=x.copy()
    for d,g in ((1557,.5),(1617,.48),(1491,.46),(1422,.44),(2111,.4),(2700,.35)):
        b=np.zeros_like(x);b[d:]=x[:-d]*g;y+=b*.5
        b2=np.zeros_like(x);b2[2*d:]=x[:-2*d]*g*g;y+=b2*.35
    return (1-mix)*x+mix*y/3
def hz(m):return 440*2**((m-69)/12)
def put(buf,s,at):
    i=int(at*SR);j=min(len(buf),i+len(s));buf[i:j]+=s[:j-i]
def build(dur,bpm,chords,melody,levels,sfx,perc=None):
    buf=np.zeros(int(dur*SR)+SR*3);bar=60/bpm*4
    for i,ch in enumerate(chords):
        at=i*bar
        if at>=dur:break
        for m in ch: put(buf,note(hz(m),bar+1.4,.16,a=.9,r=1.6),at)
        put(buf,note(hz(ch[0]-12),bar+1.2,.22,a=.4,r=1.4,harm=(1,.2)),at)
    for at,m in melody: put(buf,bell(hz(m)),at)
    if perc:
        beat=60/bpm
        for k in range(int(perc[1]/beat)):
            at=k*beat
            if at<perc[0]:continue
            put(buf,tabla(170 if k%4 else 120,.42 if k%2==0 else .25),at)
            if k%2: put(buf,tabla(320,.15),at+beat/2)
    buf=reverb(buf)
    t=np.arange(len(buf))/SR;lv=np.interp(t,[p[0] for p in levels],[p[1] for p in levels]);buf*=lv
    for kind,at in sfx: put(buf,{'drip':drip(),'whoosh':whoosh(),'chime':bell(hz(86),3,.22)+bell(hz(81),3,.16),'shimmer':sum(bell(hz(m),1.6,.08) for m in (86,90,93,98))}[kind],at)
    buf=buf[:int(dur*SR)];buf*=env(len(buf),.05,1.6);buf/=np.max(np.abs(buf))/0.6
    return buf
P={'nature':dict(dur=30,bpm=72,chords=[[62,66,69],[59,62,66],[55,59,62,66],[57,61,64],[62,66,69,73],[59,62,66],[55,59,62],[57,61,64],[62,66,69,74]],
   melody=[(4.2,78),(5.5,81),(6.8,83),(8.4,86),(9.2,85),(10.0,81),(13.4,78),(15.0,76),(19.4,74),(21.0,78),(22.6,81),(25.2,86),(26.0,85),(26.8,81),(27.6,78)],
   levels=[(0,.35),(4,.55),(7.7,.7),(8,.45),(12.5,.8),(13,.5),(19,.6),(25,.95),(30,.9)],
   sfx=[('drip',3.3),('whoosh',7.3),('shimmer',10.0),('chime',13.0),('drip',17.12),('drip',18.62),('whoosh',24.4),('chime',26.6)]),
 'festive':dict(dur=18,bpm=96,chords=[[62,66,69],[67,71,74],[64,67,71],[69,73,76],[62,66,69,74],[67,71,74]],
   melody=[(1.2,74),(2.6,78),(3.0,81),(3.4,83),(4.4,86),(6.3,83),(6.8,81),(7.2,78),(10.0,86),(10.6,83),(11.2,81),(13.6,78),(14.2,81),(14.8,83),(16.2,86)],
   levels=[(0,.3),(2.5,.7),(6,.85),(13.5,.9),(18,.9)],sfx=[('chime',.3),('whoosh',2.2),('shimmer',6.1),('whoosh',9.8),('chime',16.0)],perc=(2.5,17.5))}
c=P[sys.argv[1]];x=build(**c)
with wave.open(sys.argv[2],'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
    st=np.stack([x,np.roll(x,180)],1);w.writeframes((st*32767).astype(np.int16).tobytes())
print('ok',sys.argv[2],len(x)/SR)

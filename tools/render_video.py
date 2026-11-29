"""Render FILM.draw(t) to an MP4: one encoded file per scene, joined with the concat demuxer.
Usage: python3 tools/render_video.py  (run from the project folder; needs playwright + ffmpeg)"""
import asyncio, os, subprocess, sys, json
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
OUT=os.path.join(ROOT,'video'); os.makedirs(OUT,exist_ok=True)
NAME=sys.argv[1] if len(sys.argv)>1 else 'film'
CHROME=os.environ.get("CHROME")
async def scene(b,i,s,e,W,H,fps):
    pg=await b.new_page(viewport={"width":W,"height":H})
    await pg.goto('file://'+os.path.join(HERE,'render.html')); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(300)
    tmp=os.path.join(OUT,f'.scene{i}.tmp.mp4'); fin=os.path.join(OUT,f'.scene{i}.mp4')
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(fps),tmp],stdin=subprocess.PIPE)
    n=round((e-s)*fps)
    for k in range(n):
        await pg.evaluate(f"frame({s+k/fps})")
        ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
    ff.stdin.close(); rc=ff.wait(); await pg.close()
    if rc!=0: raise SystemExit(f'scene {i} failed')
    os.replace(tmp,fin); print('scene',i,'done',n,'frames',flush=True); return fin
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**({"executable_path":CHROME} if CHROME else {}))
        pg=await b.new_page(); await pg.goto('file://'+os.path.join(HERE,'render.html'))
        meta=await pg.evaluate("({W:FILM.RW||FILM.W,H:FILM.RH||FILM.H,fps:FILM.fps,scenes:FILM.scenes})"); await pg.close()
        files=await asyncio.gather(*[scene(b,i,sc['s'],sc['e'],meta['W'],meta['H'],meta['fps']) for i,sc in enumerate(meta['scenes'])])
        await b.close()
    lst=os.path.join(OUT,'.list.txt'); open(lst,'w').write(''.join(f"file '{f}'\n" for f in files))
    silent=os.path.join(OUT,f'{NAME}-silent.mp4')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',lst,'-c','copy',silent],check=True)
    for f in files+[lst]: os.remove(f)
    print('wrote',silent)
asyncio.run(main())

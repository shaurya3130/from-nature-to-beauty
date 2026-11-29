"""Export every creative listed in window.EXPORTS to PNG, plus desktop/mobile screenshots.
Usage: python3 tools/export_assets.py .   (pip install playwright; playwright install chromium)"""
import asyncio,sys,os,json
from playwright.async_api import async_playwright
proj=sys.argv[1]; D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); url='file://'+D+'/index.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**({"executable_path":os.environ["CHROME"]} if os.environ.get("CHROME") else {}))
        pg=await b.new_page(viewport={"width":1200,"height":900})
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(url);await pg.evaluate("document.fonts.ready");await pg.wait_for_timeout(500)
        ex=await pg.evaluate("EXPORTS")
        await pg.evaluate("""()=>{for(const c of [...document.body.children]){if(c.tagName!=='svg'||c.getAttribute('width')!=='0')c.style.display='none'}
          document.documentElement.style.background='transparent';document.body.style.background='transparent';
          const o=document.createElement('div');o.id='xo';o.style.cssText='position:fixed;left:0;top:0';document.body.appendChild(o)}""")
        for e in ex:
            await pg.set_viewport_size({"width":e['w'],"height":e['h']})
            await pg.evaluate("""(e)=>{const o=document.getElementById('xo');o.style.width=e.w+'px';o.style.height=e.h+'px';o.innerHTML=R[e.id]();const s=o.querySelector('svg');s.style.width='100%';s.style.height='100%';s.setAttribute('preserveAspectRatio','xMidYMid slice')}""",e)
            await pg.wait_for_timeout(30)
            out=f"{D}/assets/{e['file']}.png";os.makedirs(os.path.dirname(out),exist_ok=True)
            await pg.screenshot(path=out,omit_background=bool(e.get('alpha')),clip={"x":0,"y":0,"width":e['w'],"height":e['h']})
        print(proj,len(ex),'exported',errs)
        os.makedirs(f'{D}/screenshots',exist_ok=True)
        for name,w,h in [("desktop",1440,900),("mobile",390,844)]:
            q=await b.new_page(viewport={"width":w,"height":h},device_scale_factor=2 if name=='mobile' else 1)
            await q.goto(url);await q.evaluate("document.fonts.ready");await q.wait_for_timeout(900)
            await q.screenshot(path=f"{D}/screenshots/{name}.jpg",type='jpeg',quality=85)
            await q.evaluate("document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))")
            await q.screenshot(path=f"{D}/screenshots/{name}-full.jpg",type='jpeg',quality=70,full_page=True)
            await q.close()
        await b.close()
asyncio.run(main())

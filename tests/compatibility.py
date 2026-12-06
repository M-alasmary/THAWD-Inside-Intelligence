from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-webgl'])
 ctx=browser.new_context(viewport={'width':1920,'height':1080},reduced_motion='reduce',offline=True)
 page=ctx.new_page()
 page.add_init_script("HTMLCanvasElement.prototype.getContext=function(){return null}")
 page.goto((root/'dist/index.html').as_uri())
 for i in range(25):
  page.evaluate('jump('+str(i)+')')
  assert page.locator('h1').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('footer').bounding_box()['y']<1080
  for href in page.locator('main a[href]').evaluate_all('(links)=>links.map(a=>a.getAttribute("href"))'):
   assert (root/'dist'/href.split('#')[0]).is_file(),href
 page.evaluate('jump(0)');page.keyboard.press('f')
 assert page.evaluate('Boolean(document.fullscreenElement)')
 page.keyboard.press('Escape')
 page.evaluate("sequence=[0,24];duration=1;command('exhibit')")
 page.wait_for_function('act===24',timeout=5000)
 page.wait_for_function('act===0',timeout=5000)
 for f in ['Presenter-guide','Narration','Examiner-guide','Evidence-index']:
  page.goto((root/'dist'/(f+'.html')).as_uri());assert page.locator('h1').is_visible()
 print('PASS: Edge offline, all 25 acts without canvas, reduced motion, 1080p geometry, local scene evidence targets, fullscreen, exhibition loopback, and four guides.')
 browser.close()


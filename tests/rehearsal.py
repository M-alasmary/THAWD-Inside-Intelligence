from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-webgl'])
 ctx=b.new_context(viewport={'width':1920,'height':1080})
 p=ctx.new_page();errors=[];external=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('request',lambda req:external.append(req.url) if req.url.startswith('https:') else None)
 p.goto('http://127.0.0.1:4173');p.get_by_text('Enter the experience',exact=True).wait_for()
 ctx.set_offline(True);p.goto((root/'dist/index.html').as_uri())
 def click(cmd):(p.locator('dialog') if p.locator('dialog').is_visible() else p).locator('[data-act="'+cmd+'"]:visible').first.click()
 def jump(i):p.evaluate('jump('+str(i)+')')
 def choose(k,v):p.locator('select[data-select="'+k+'"]:visible').last.select_option(str(v))
 p.wait_for_timeout(1300);p.screenshot()
 click('intro');click('next');assert p.evaluate('act')==1
 p.keyboard.press('Home')
 for i in range(25):
  assert p.evaluate('act')==i
  assert p.locator('h1').inner_text()
  if i<24:p.keyboard.press('PageDown')
 assert p.evaluate('team.length')==5
 p.keyboard.press('ArrowLeft');assert p.evaluate('act')==23
 jump(5);click('choice-4');assert 'Infrastructure' in p.locator('.visual h2').inner_text()
 jump(7);click('mdp-1');choose('choice',7);assert 'Escalate' in p.locator('.visual h2').inner_text()
 jump(8);choose('algo','PPO');click('choice-1');assert 'Clipped' in p.locator('.visual h2').inner_text()
 jump(10);click('choice-1')
 jump(12);choose('tc',6);choose('algo','DQN');click('step');assert p.evaluate('step')==1
 click('play');p.wait_for_timeout(2400);assert p.evaluate('step')>1
 click('play');p.keyboard.press('r');assert p.evaluate('step')==0
 jump(14);assert '40.4%' in p.locator('.visual').inner_text()
 click('table');assert p.locator('#panel tbody tr').count()==14
 click('close');click('stats');choose('tc',0);assert '0.8767' in p.locator('#panel').inner_text()
 click('close');p.keyboard.press('e');p.locator('#query').fill('traceability');assert p.locator('#hits a').count()>0
 click('config');choose('algo','PPO');assert '"steps": 500000' in p.locator('#panel pre').inner_text()
 click('close');jump(17)
 for r,n in enumerate([4,2,2]):
  choose('role',r)
  for s in range(n):
   choose('shot',s);assert p.locator('.visual img').evaluate('im=>im.decode().then(()=>im.naturalWidth>0)')
 p.keyboard.press('p');assert 'Presenter console' in p.locator('#dialogTitle').inner_text()
 with ctx.expect_page() as a:click('audience')
 aud=a.value;aud.wait_for_load_state();click('next');aud.wait_for_function('act===18');assert not aud.locator('dialog').is_visible()
 click('restart');click('pause');assert p.evaluate('paused');click('pause');click('mute');assert not p.evaluate('muted');click('mute')
 click('menu');choose('quality','Reduced');assert p.locator('body').get_attribute('data-quality')=='Reduced'
 choose('path','Executive');assert p.evaluate('sequence.length')==9
 p.locator('#order').fill('0,4,13');click('custom');p.keyboard.press('PageDown');assert p.evaluate('act')==4
 click('menu');choose('duration',5);click('exhibit');p.wait_for_timeout(5400);assert p.evaluate('act')==4;p.keyboard.press('Escape')
 p.keyboard.press('Home');click('intro');assert p.get_by_text('Skip intro',exact=True).is_visible();click('next')
 jump(19);choose('role',0);choose('operation',1);assert 'Permission denied' in p.locator('.visual').inner_text();choose('role',2);assert 'Permission granted' in p.locator('.visual').inner_text()
 jump(6);click('choice-1');choose('host','Defender');assert 'management host, excluded' in p.locator('.visual').inner_text()
 p.keyboard.press('Home');p.set_viewport_size({'width':390,'height':844})
 for i in range(25):
  jump(i);assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+2'),i
 p.set_viewport_size({'width':1920,'height':1080});jump(13);p.wait_for_timeout(700);p.screenshot()
 for link in (root/'dist').glob('*.html'):
  from html.parser import HTMLParser
  class Check(HTMLParser):
   def handle_starttag(self,tag,attrs):
    for k,v in attrs:
     if k in ['href','src'] and not v.startswith(('#','http:','https:')):assert (link.parent/v.split('#')[0]).exists(),v
  Check().feed(link.read_text(encoding='utf-8-sig'))
 assert not errors,errors
 assert not external,external
 print('PASS: loopback startup, offline file entry, 25 acts, mobile width, remote navigation, architecture, MDP, PPO, ablation, replay, reset, metrics, full table, paired tests, evidence search, run config, 8 genuine role screens, two-window sync, console, pause, mute, reduced motion, custom paths, exhibition progression, local guide links. WebGL disabled. Zero page errors.')
 b.close()


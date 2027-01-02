import json,shutil
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
ROOT=Path.cwd();HOST='mew08398.github.io';ra=ROOT/'thu/anh';ra.mkdir(exist_ok=True)
mau=json.loads(Path('thu/mau.json').read_text());xh=json.loads(Path('thu/xh.json').read_text())
xh['bai_hat']['den_ngay']='2027-01-01'
def route(r,ngay):
  u=urlsplit(r.request.url)
  if u.hostname!=HOST: return r.abort()
  if u.path=='/su-kien/tu-dong.json': return r.fulfill(json=mau)
  if u.path=='/xu-huong/tu-dong.json':
    x=json.loads(json.dumps(xh))
    if ngay>'2027-02': x['bai_hat']['den_ngay']='2027-02-23'; [t.update(luc='2027-02-20T10:00+07:00') for t in x['tin_phim']]
    return r.fulfill(json=x)
  p=(ROOT/u.path.lstrip('/')).resolve()
  if p.is_dir(): p=p/'index.html'
  return r.fulfill(path=p) if p.is_file() else r.fulfill(status=404,body='')
def mk(ng):
  def h(r): return route(r,ng)
  return h
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=shutil.which('google-chrome'))
  for ngay,wides in [('2027-01-02',[360,1280]),('2027-02-25',[360,1280])]:
    for w in wides:
      c=b.new_context(service_workers='block',timezone_id='Asia/Ho_Chi_Minh',viewport={'width':w,'height':800})
      c.route('**/*',mk(ngay))
      for slug in ['su-kien/','xu-huong/','','en/events/']:
        p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)[:200]));p.clock.install(time=ngay+'T12:00:00+07:00')
        p.goto(f'https://{HOST}/{slug}?dem=0',wait_until='load');p.clock.run_for(3000);p.wait_for_timeout(500)
        an=p.evaluate("[...document.querySelectorAll('main section,.dau li,.phu-de,.ml a')].filter(x=>x.hidden||getComputedStyle(x).display==='none').map(x=>x.id||x.textContent.slice(0,30))")
        print(ngay,w,'/'+slug,'lỗi',err,'tràn',p.evaluate("document.documentElement.scrollWidth-innerWidth"),'ẩn',an)
        if slug=='su-kien/':
          print('  ',p.locator('#dem').inner_text(),'| tự lấy:',p.locator('.tag span',has_text='Web tự lấy').count(),'|',p.locator('#moi').inner_text())
          t=p.locator('li.sk',has_text='Web tự lấy')
          for i in range(t.count()):
            if t.nth(i).is_visible(): t.nth(i).screenshot(path=ra/f'sk-{ngay}-{w}.png');break
        if slug=='xu-huong/':
          print('  ',p.locator('#bh-luc').inner_text(),p.locator('.bh h3').first.text_content(),p.locator('.tin-phim li').count())
          p.screenshot(path=ra/f'xh-{ngay}-{w}.png',full_page=True)
          p.locator('.tin-phim').screenshot(path=ra/f'phim-{ngay}-{w}.png')
        if slug=='': print('  ',p.locator('#sk-tin').inner_text(),'|',p.locator('#xh-tin').inner_text())
        p.close()
      c.close()
  b.close()

"""Smoke test the checked-out site with real markup, no traffic to Analytics or news sites."""
import json, shutil
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT=Path.cwd()
HOST='mew08398.github.io'
now=datetime.now(timezone.utc).isoformat()
sample=[{'ten':f'Bài đọc thử số {n} về Sài Gòn và các hoạt động cuối tuần',
         'url':f'https://tuoitre.vn/mew-{n}.htm','luc':now} for n in range(5)]
real=json.loads(Path('tin-mew.json').read_text())
def route(r):
    url=urlsplit(r.request.url)
    if url.hostname!=HOST:
        return r.abort()
    if url.path=='/tin-mew.json':
        return r.fulfill(json={k:sample for k in real})
    p=(ROOT/url.path.lstrip('/')).resolve()
    if p.is_dir():
        p=p/'index.html'
    if p.is_file() and p.is_relative_to(ROOT):
        return r.fulfill(path=p)
    return r.fulfill(status=404,body='')

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('google-chrome'))
    c=b.new_context(service_workers="block",timezone_id='Asia/Ho_Chi_Minh')
    c.route('**/*',route)
    for wide in [360,1280]:
        page=c.new_page()
        page.set_viewport_size({'width':wide,'height':800})
        err=[]
        page.on('pageerror',lambda e:err.append(str(e)[:130]))
        for slug in ['mew-ai/','','su-kien/','di-lai/','xu-huong/','cam-nang/']:
            err.clear()
            page.goto('https://'+HOST+'/'+slug,wait_until='load',timeout=15000)
            box=page.locator('#mew-ban-tin')
            box.wait_for(state='visible',timeout=5000)
            assert box.count()==1 and box.evaluate('(x)=>x.scrollWidth<=x.offsetWidth')
            for n in (3,5,3):
                assert box.locator('a:visible').count()==n
                box.locator('button').click(timeout=4000)
            print('Mew UI',wide,'/'+slug,'OK',err[:2],flush=True)
            assert not err
        page.close()
    p=c.new_page()
    p.route('**/tin-mew.json',lambda r:r.fulfill(json={'ai':[
        {'ten':'Bản tin sai nguồn','url':'https://other.example/','luc':now},
        {'ten':'Tin quá hạn','url':'https://tuoitre.vn/test.htm','luc':'2001-10-01T02:00+07:00'}]}))
    p.goto('https://'+HOST+'/mew-ai/')
    p.wait_for_timeout(600)
    assert not p.locator('#mew-ban-tin').count() and p.locator('#trendsList').is_visible()
    print('Mew UI: lọc tin cũ và sai nguồn OK')
    b.close()

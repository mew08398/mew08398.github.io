"""Check local pages and assets. Never contact destinations taken from page markup."""
import json, re, sys, xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote

ROOT='https://mew08398.github.io/'
pages=ET.parse('sitemap.xml').findall('.//{*}loc')
if not pages:
    sys.exit('Sitemap trống')
missing=set()
class Links(HTMLParser):
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        url=a.get('href' if tag in ('a','link') else 'src')
        if not url or url.startswith('#'):
            return
        loc=urlsplit(urljoin(page.text,url))
        if loc.netloc!='mew08398.github.io':
            return
        path=Path(unquote(loc.path).lstrip('/') or '.')
        if path.is_dir():
            path/='index.html'
        if not path.is_file():
            missing.add((page.text,str(path)))

for page in pages:
    assert page.text.startswith(ROOT)
    path=Path(urlsplit(page.text).path.lstrip('/') or '.')
    if path.is_dir():
        path/='index.html'
    assert path.is_file() and path.stat().st_size>0,path
    Links().feed(path.read_text())
print('Trang trong sitemap:',len(pages),'Liên kết nội bộ cần xem:',len(missing))
for p,f in sorted(missing)[:25]:
    print('::warning::',p,'→',f)
now=datetime.now(timezone(timedelta(hours=7)))
for name,days in [('su-kien',2),('xu-huong',2)]:
    d=json.loads(Path(f'{name}/{name}.json').read_text())
    if now-datetime.fromisoformat(d['cap_nhat'])>timedelta(days=days):
        print('::warning::Cần rà soát nội dung biên tập',name)
    if name=='su-kien':
        active=[e for e in d['su_kien'] if not e.get('trang_thai') and e['den']>=now.date().isoformat() and (not e.get('het') or datetime.fromisoformat(e['het'])>now)]
        print('Lịch còn hạn:',len(active),'miễn phí:',sum(e.get('mien_phi') is True for e in active))
        if not active:
            print('::warning::Chưa có lịch còn hạn')

"""Collect public headline links. No account, cookies, AI service or article scraping."""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request
import json, os, re, time, xml.etree.ElementTree as ET
from urllib.error import HTTPError, URLError

VN = timezone(timedelta(hours=7))
FILE = Path('tin-mew.json')
FEEDS = {
    'ai': ['https://vnexpress.net/rss/khoa-hoc-cong-nghe.rss','https://tuoitre.vn/nhip-song-so.rss'],
    'dulich': ['https://vnexpress.net/rss/du-lich.rss','https://tuoitre.vn/du-lich.rss'],
    'vanhoa': ['https://tuoitre.vn/van-hoa.rss','https://vnexpress.net/rss/giai-tri.rss'],
    'dilai': ['https://vnexpress.net/rss/thoi-su.rss','https://tuoitre.vn/thoi-su.rss'],
}
HOSTS = {'vnexpress.net','tuoitre.vn'}
SKIP = re.compile(r'18\+|countdown|pháo hoa|miễn vé|miễn phí vé|cấm đường|phân luồng|hôm nay|ngày mai|tối nay|tai nạn|tử vong|chết|vụ án|khởi tố|bắt giữ|bạo lực|đâm xe|tin đồn|bầu cử|chiến tranh|xả súng|tự tử|cá cược|cờ bạc|đánh bạc|truy nã|hiếp dâm|rúng động|tranh cãi|bị phạt|bị bắt|lừa đảo|scandal|kiếm tiền nhanh|khuyến mãi|giảm giá',re.I)
LOCAL = re.compile(r'tp\.?\s*hcm|hồ chí minh|sài gòn|tân sơn nhất|bến thành|thủ đức|suối tiên|cần giờ|bạch đằng|thủ thiêm|nguyễn huệ|bến bạch đằng',re.I)
AI = re.compile(r'\b(ai|genai|chatgpt|claude|gemini|copilot|gpt|openai|deepseek|llm|grok|notebooklm)\b|trí tuệ nhân tạo|mô hình ngôn ngữ',re.I)
MOVE = re.compile(r'metro|xe buýt|giao thông|sân bay|tàu điện|đường sắt|cấm đường|phân luồng|bến xe|tuyến xe|tân sơn nhất',re.I)

class Direct(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def read_feed(url):
    req = Request(url, headers={'User-Agent':'Mew08398 RSS reader/1.0 (+https://mew08398.github.io/)'})
    with build_opener(Direct).open(req, timeout=12) as r:
        raw = r.read(1500001)
    if len(raw)>1500000 or b'<!DOCTYPE' in raw.upper() or b'<!ENTITY' in raw.upper():
        raise ValueError('invalid XML')
    return raw

def valid(link,host):
    try:
        u = urlsplit(link)
        return host in HOSTS and u.netloc == host and u.scheme == 'https' and not u.query and not u.fragment and len(link)<450 and not re.search(r'[\s\\<>"\x00-\x1f]',link) and u.path.endswith(('.html','.htm'))
    except ValueError:
        return False

def parse(raw,url,now):
    host = urlsplit(url).hostname
    items = ET.fromstring(raw).findall('./channel/item')
    if not items:
        raise ValueError('empty')
    rows = []
    for item in items[:100]:
        title = ' '.join(unescape(item.findtext('title') or '').split())
        link = (item.findtext('link') or '').strip()
        if link.startswith('http://'+host+'/'):
            link = 'https://' + link[7:]
        link = link.split('?',1)[0].split('#',1)[0]
        if not valid(link,host) or not 10<=len(title)<=165 or re.search(r'[<>\u202a-\u202e\u2066-\u2069]',title) or SKIP.search(title):
            continue
        try:
            date = ' '.join((item.findtext('pubDate') or '').split())
            if host=='tuoitre.vn' and '/' in date:
                stamp = datetime.strptime(date,'%m/%d/%Y %I:%M:%S %p').replace(tzinfo=VN)
            else:
                stamp = parsedate_to_datetime(date)
            if stamp.tzinfo is None and host=='tuoitre.vn':
                stamp = stamp.replace(tzinfo=VN)
            age = now-stamp
        except (TypeError,ValueError,OverflowError):
            continue
        if timedelta(0)<=age<timedelta(days=7):
            rows.append({'ten':title,'url':link,'luc':stamp.astimezone(VN).isoformat(timespec='minutes')})
    return rows

def collect(url,now):
    for attempt in range(2):
        try:
            rows = parse(read_feed(url),url,now)
            print('RSS',url,len(rows))
            return rows
        except Exception as err:
            if attempt==0 and (isinstance(err,TimeoutError) or
                    isinstance(err,URLError) and getattr(err,'code',500)>=500):
                time.sleep(2)
                continue
            print('::warning::RSS',url,type(err).__name__,getattr(err,'code',''))
            return []

def gone(link):
    # Only public article links on the two accepted domains. Never follow redirects.
    if not valid(link,urlsplit(link).hostname):
        return True
    try:
        req=Request(link,method='HEAD',headers={'User-Agent':'Mew08398 RSS reader/1.0 (+https://mew08398.github.io/)'})
        with build_opener(Direct).open(req,timeout=4):
            return False
    except HTTPError as error:
        return error.code in (404,410)
    except (OSError,ValueError):
        return False

def verify(data,old):
    # Check new links, plus a rotating sample on each scheduled run.
    known={r['url'] for rows in old.values() for r in rows}
    urls=list(dict.fromkeys(r['url'] for rows in data.values() for r in rows))
    start=int(time.time()//43200)*4%max(len(urls),1)
    targets=list(dict.fromkeys([u for u in urls if u not in known]+(urls+urls)[start:start+4]))[:12]
    with ThreadPoolExecutor(max_workers=2) as pool:
        broken={u for u,dead in zip(targets,pool.map(gone,targets)) if dead}
    print('Liên kết báo đã kiểm tra:',len(targets),'lỗi 404/410:',len(broken))
    if broken:
        print('::warning::Loại liên kết báo trả về 404/410')
    for k,rows in data.items():
        data[k]=[r for r in rows if r['url'] not in broken]
    if not any(data.values()):
        raise SystemExit('Không còn liên kết hợp lệ. Giữ bản trước.')

def groups(topic,title):
    local = LOCAL.search(title)
    if topic=='ai' and AI.search(title):
        yield 'ai'
    if topic=='dulich':
        yield 'dulich'
    if local and topic in ('dulich','dilai','vanhoa'):
        if MOVE.search(title):
            yield 'dilai'
        if topic!='dilai':
            yield 'saigon'
    if topic=='vanhoa' and re.search('phim|lễ hội|ca sĩ|triển lãm|nhạc|nghệ thuật|sách|sân khấu|kịch|văn hóa',title,re.I):
        yield 'vanhoa'

def merge(old,batches,now):
    out = {}
    for group in ('ai','dulich','saigon','dilai','vanhoa'):
        candidates = [r for topic,rows in batches for r in rows if group in groups(topic,r['ten'])]
        candidates.extend(old.get(group,[]))
        seen = set()
        selected = []
        for row in sorted(candidates,key=lambda r:r['luc'],reverse=True):
            if not timedelta(0)<=now-datetime.fromisoformat(row['luc'])<timedelta(days=7):
                continue
            if SKIP.search(row['ten']) or not valid(row['url'],urlsplit(row['url']).hostname):
                continue
            key = re.sub(r'\W+','',row['ten'].casefold())
            if row['url'] in seen or key in seen:
                continue
            seen.update([key,row['url']])
            selected.append(row)
        out[group] = selected[:6]
    return out

def main():
    now = datetime.now(VN)
    old = json.loads(FILE.read_text()) if FILE.exists() else {}
    order = list(FEEDS)
    if os.getenv('MEW_ORDER'):
        data = json.loads(os.environ['MEW_ORDER'])
        order.sort(key=lambda k:data.index(k) if k in data else 99)
    pairs = [(k,url) for k in order for url in FEEDS[k]]
    print('Nguồn đã lên lịch:',len(order),'nhóm')
    with ThreadPoolExecutor(max_workers=2) as pool:
        batches = list(zip([k for k,_ in pairs], pool.map(lambda p:collect(p[1],now),pairs)))
    new = merge(old,batches,now)
    fresh = merge({},batches,now)
    print('Mew', {k:len(v) for k,v in new.items()})
    if not any(fresh.values()):
        raise SystemExit('Không có tin phù hợp từ nguồn mới. Giữ nguyên bản đang đăng.')
    if any(not fresh[k] for k in ('ai','dulich','vanhoa')):
        print('::warning::Một số chuyên mục chưa có tin mới phù hợp.')
    verify(new,old)
    if new != old:
        FILE.write_text(json.dumps(new,ensure_ascii=False,indent=2)+'\n')
    else:
        print('Giữ nguyên bản hiện có.')

if __name__=='__main__':
    main()

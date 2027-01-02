"""Tin phim cho trang Xu hướng, lấy từ RSS của hai báo đã dùng trong tin.py. Chỉ tiêu đề và link, tối đa 6 tin trong 10 ngày."""
from datetime import datetime, timedelta
from pathlib import Path
import json, re
import tin

FILE = Path('xu-huong/tu-dong.json')
PHIM = re.compile(r'phim|điện ảnh|phòng vé|ra rạp', re.I)
BO = re.compile(r'ly hôn|hẹn hò|chia tay|qua đời|bạn gái|bạn trai|con riêng|bồ nhí|khoe thân|nóng bỏng|cảnh nóng|phim người lớn|ung thư|nhập viện|kiện|tố cáo|đời tư|tặng quà|tặng vé|bắn tim|cinetour', re.I)

def chon(rows, now):
    seen, out = set(), []
    for r in sorted(rows, key=lambda r: r['luc'], reverse=True):
        key = re.sub(r'\W+', '', r['ten'].casefold())
        host = re.sub(r'^https://([^/]+)/.*', r'\1', r['url'])
        if key in seen or r['url'] in seen or not PHIM.search(r['ten']) or BO.search(r['ten']) or tin.SKIP.search(r['ten']):
            continue
        if not tin.valid(r['url'], host) or not timedelta(0) <= now - datetime.fromisoformat(r['luc']) < timedelta(days=10):
            continue
        seen.update([key, r['url']])
        out.append({k: r[k] for k in ('ten', 'url', 'luc')})
    return out[:6]

def main():
    if not json.loads(Path('tu-dong/tu-lay.json').read_text()).get('tin_phim'):
        return
    now = datetime.now(tin.VN)
    d = json.loads(FILE.read_text()) if FILE.exists() else {}
    rows = [r for u in tin.FEEDS['vanhoa'] for r in tin.collect(u, now)]
    d['tin_phim'] = chon(rows + d.get('tin_phim', []), now)
    print('Tin phim:', len(d['tin_phim']))
    FILE.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n')

if __name__ == '__main__':
    main()

"""Read only the visible JSON from the approved shared app. Never log or save its content."""
import base64,json,os,re,sys
def read():
    cfg=json.loads(base64.b64decode(os.environ.pop('MEW_VIP_SETUP')))
    url=cfg['url']
    if not re.fullmatch(r'https://www\.meta\.ai/share/a/[a-f0-9-]{32,40}/?',url):
        raise ValueError()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        browser=pw.chromium.launch(channel='chrome',chromium_sandbox=True)
        page=browser.new_page(locale='vi-VN',timezone_id='Asia/Ho_Chi_Minh')
        page.goto(url,wait_until='domcontentloaded',timeout=30000)
        frame=page.frame_locator('iframe')
        heading=frame.get_by_role('heading',level=1).inner_text(timeout=25000)
        count=int(re.search(r'(\d+)\s+sự kiện',heading,re.I)[1])
        frame.get_by_text('Dữ liệu JSON toàn bộ',exact=False).first.click(timeout=7000)
        raw=frame.get_by_text(re.compile(r'"meta"\s*:\s*\{')).inner_text(timeout=7000)
        data=json.loads(raw)
        assert count==data['meta']['total']==len(data['suKien'])
        assert data['meta']['updatedAt'].casefold().strip() in heading.casefold()
        browser.close()
        return data
if __name__=='__main__':
    if sys.stdout.isatty():
        sys.exit('Chỉ chuyển dữ liệu trực tiếp cho chương trình mã hóa.')
    try:
        print(json.dumps(read(),ensure_ascii=False))
    except Exception:
        print('::warning::Không xác nhận được bản Meta. Chỉ dùng bảng đã duyệt nếu có.',file=sys.stderr)
        print('null')

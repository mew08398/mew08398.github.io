// Trang /mat-mang.html: hiện khi khách mất mạng và mở một trang chưa từng lưu (sw.js). Hai thứ tiếng, số khẩn cấp lấy từ cam-nang.json.
// Chữ đổi theo ngôn ngữ, danh sách trang đã lưu và nút Thử lại do ngoai-tuyen.js lo.
const fs=require('fs'),doc=()=>JSON.parse(fs.readFileSync('cam-nang/cam-nang.json','utf8')).so.slice(0,3);
const dau=f=>'/'+f+'?v='+require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const so=i=>doc().map(([n,t])=>`${t[i]} <a href="tel:${n.replace(/\D/g,'')}">${n}</a>`).join(' · ');
const html=()=>require('./bao-ve.js').gan(`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Không có mạng | Mèo Siêu Quậy</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="/icon.png" type="image/png"><link rel="stylesheet" href="/ngoai-tuyen.css"><script src="/ngoai-tuyen.js" defer></script><link rel="stylesheet" href="${dau('nguon/mew.css')}"><script src="${dau('nguon/mew.js')}" data-mw-lite defer></script></head>
<body class="nt-mat"><main id="mat-mang"><img src="/anh/meo-sieu-quay-nho.webp" width="160" height="157" alt="">
<div data-l="vi"><h1>Trang này chưa lưu trên máy</h1><p>Máy bạn đang không có mạng. Có mạng lại thì trang tự mở.</p><p><button type="button" class="nt-lai nt-chinh">Thử lại</button></p><h2 class="nt-sanco" hidden>Xem được ngay, không cần mạng</h2></div>
<div data-l="en" lang="en" hidden><h1>This page isn’t saved on your phone</h1><p>You are offline. The page will open by itself when you are back online.</p><p><button type="button" class="nt-lai nt-chinh">Try again</button></p><h2 class="nt-sanco" hidden>Ready now, no internet needed</h2></div>
<ul class="nt-co"></ul>
<div data-l="vi"><p class="khan">Cần gấp: ${so(0)}</p></div><div data-l="en" lang="en" hidden><p class="khan">Emergency: ${so(1)}</p></div></main>
</body></html>
`);
module.exports={html,ghi:()=>fs.writeFileSync('mat-mang.html',html())};

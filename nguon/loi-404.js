// Trang báo lỗi 404.html: GitHub Pages hiện trang này khi địa chỉ không có. Tự đứng một mình, mọi đường dẫn bắt đầu bằng / vì có thể hiện ở bất cứ thư mục nào.
// Địa chỉ bắt đầu bằng /en/ hoặc người xem đã chọn tiếng Anh thì hiện phần tiếng Anh.
const fs=require('fs'),dau=f=>'/'+f+'?v='+require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const nut=ds=>`<ul>${ds.map(([u,t],i)=>`<li style="display:contents"><a class="nut${i?' sang':''}" href="${u}">${t}</a></li>`).join('')}</ul>`;
const VI=`<div data-l="vi"><h1>Mèo không tìm thấy trang này</h1><p>Địa chỉ có thể đã gõ thiếu hoặc trang đã dời chỗ. Bạn chọn một lối đi tiếp nhé.</p>${nut([['/#luc-nay','Giờ này đi đâu?'],['/su-kien/','Sự kiện'],['/di-lai/','Đi lại'],['/cam-nang/','Mẹo cho khách']])}<p class="kia"><a href="/en/" lang="en">English version</a></p></div>`;
const EN=`<div data-l="en" lang="en" hidden><h1>The cat can’t find this page</h1><p>The address may be incomplete, or the page has moved. Pick a way to carry on.</p>${nut([['/en/#luc-nay','Where to go now'],['/en/events/','Events'],['/en/getting-around/','Getting around'],['/en/guide/','Visitor tips']])}<p class="kia"><a href="/" lang="vi">Bản tiếng Việt</a></p></div>`;
module.exports=()=>fs.writeFileSync('404.html',require('./bao-ve.js').gan(`<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><title>Không tìm thấy trang | Mèo Siêu Quậy</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff">
<link rel="apple-touch-icon" href="/icon-180.png"><link rel="icon" href="/icon.png" type="image/png"><link rel="stylesheet" href="${dau('style.css')}"><link rel="stylesheet" href="${dau('nguon/mew.css')}"><script src="${dau('nguon/mew.js')}" data-mw-lite defer></script></head>
<body><div class="lac"><a class="lac-ten" href="/"><img src="${dau('anh/meo-sieu-quay-nho.webp')}" width="160" height="157" alt="">Mèo Siêu Quậy</a>
<main class="in">${VI}${EN}<img src="${dau('anh/meo-sieu-quay-vua.webp')}" width="480" height="471" alt=""></main></div>
<script>let en=/^\\/en(\\/|$)/.test(location.pathname);try{en=en||localStorage.getItem('ngon-ngu')==='en'}catch{}
if(en){document.documentElement.lang='en';document.title='Page not found | Mèo Siêu Quậy';document.querySelectorAll('[data-l]').forEach(x=>x.hidden=x.dataset.l!=='en')}</script></body></html>
`));

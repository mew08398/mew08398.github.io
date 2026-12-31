// Tạo su-kien/index.html. Chạy từ thư mục gốc của kho: node su-kien/nguon/build.js
// Chỉ cần chạy lại khi sửa giao diện hoặc le-hoi.js. Cập nhật sự kiện hằng ngày chỉ sửa su-kien/su-kien.json.
const sao=require('../../nguon/sao.js'),menu=require('../../nguon/menu.js'),khung=require('../../nguon/khung.js');
const fs=require('fs'),anh=JSON.parse(fs.readFileSync('nguon/anh.json'));
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const s=f=>f+'?v='+h('su-kien/'+f),g=f=>'../'+f+'?v='+h(f),U='https://mew08398.github.io/su-kien/';
const T='Sự kiện Sài Gòn cùng Mèo Siêu Quậy',D='Hôm nay và cuối tuần này Sài Gòn có gì chơi? Hòa nhạc, triển lãm, sự kiện miễn phí ở TP Hồ Chí Minh trong 10 ngày tới, cùng lịch lễ hội hàng năm.',
// Tiêu đề hiện trên Google, viết theo cách người ta hay tìm
TG='Sự kiện Sài Gòn hôm nay, cuối tuần này | Mèo Siêu Quậy';
const moi={'phao-hoa':{f:s('phao-hoa-nho.webp'),w:760,h:1139,alt:'Pháo hoa nổ trên đỉnh tòa Bitexco, soi bóng xuống sông Sài Gòn',pos:'50% 24%',page:'https://commons.wikimedia.org/wiki/File:Ban_phao_hoa_giao_thua_,_2015._Saigon_vietnam_-_panoramio.jpg',tg:'trungydang',L:'CC BY 3.0',lu:'https://creativecommons.org/licenses/by/3.0'},
'lang-ong':{f:s('lang-ong-nho.webp'),w:760,h:570,alt:'Khuôn viên Lăng Ông Bà Chiểu với mái ngói đỏ và cây cổ thụ',page:'https://commons.wikimedia.org/wiki/File:Phong_c%E1%BA%A3nh_L%C4%83ng_%C3%94ng_B%C3%A0_Chi%E1%BB%83u.jpg',tg:'Bùi Thụy Đào Nguyên',L:'CC BY-SA 3.0',lu:'https://creativecommons.org/licenses/by-sa/3.0'},
'phap-hoa':{f:s('phap-hoa-nho.webp'),w:589,h:781,alt:'Chùa Pháp Hoa treo nhiều hàng đèn lồng đỏ và vàng trước mặt tiền',page:'https://commons.wikimedia.org/wiki/File:Ch%C3%B9a_Ph%C3%A1p_Hoa_(t%C3%B2a_nh%C3%A0)_(6).jpg',tg:'Phương Huy',L:'CC BY-SA 4.0',lu:'https://creativecommons.org/licenses/by-sa/4.0'}};
// Ảnh có thể dùng trong su-kien.json: mọi mã trong nguon/anh.json và hai mã ở trên
const A={};for(const[k,a]of Object.entries(anh))A[k]={s:g(`anh/${k}-nho.webp`),w:640,h:Math.round(640*a.h/a.w),alt:a.alt,...(a.pos?{pos:a.pos}:{})};
for(const[k,a]of Object.entries(moi))A[k]={s:a.f,w:a.w,h:a.h,alt:a.alt,...(a.pos?{pos:a.pos}:{})};
const cr=a=>`${a.alt}: <a href="${a.page}" rel="noopener">${a.tg}</a>, ${a.lu?`<a href="${a.lu}" rel="noopener license">${a.L}</a>`:a.L}`;
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
require('../../ngon-ngu/dich.js').ghi('su-kien/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${TG}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffffff"><meta name="description" content="${D}">
<meta property="og:title" content="${T}"><meta property="og:description" content="${D}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="${U}chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('sk.css')}">${require('../../nguon/do-luong.js').the}</head><body id="top" class="sk-trang">
<a class="skip" href="#sap-toi">Tới danh sách sự kiện</a>
${khung.thanh('su-kien/')}
<div class="bia-sk" role="banner"><img src="${s('phao-hoa.webp')}" srcset="${s('phao-hoa-nho.webp')} 760w, ${s('phao-hoa.webp')} 1400w" sizes="(max-width:640px) 95vw, 56vw" width="1400" height="2098" alt="${moi['phao-hoa'].alt}" fetchpriority="high"><div class="in"><h1>Sự kiện Sài Gòn <span>cùng Mèo Siêu Quậy</span></h1><p class="kh" id="khoang">Trong 10 ngày tới</p><p>Hòa nhạc, triển lãm, lễ hội ở trung tâm thành phố trước, rồi tới các khu xung quanh.</p><p class="nuts"><a class="nut" href="#lich">Xem lịch</a><a class="nut sang" href="#hang-nam">Lễ hội hàng năm</a></p></div></div>
${khung.mucLuc([['lich','Lịch'],['sap-toi','Đang và sắp diễn ra'],['hang-nam','Lễ hội cả năm']])}
<main>
<section id="lich"><div class="in"><h2>Lịch sự kiện</h2><p class="lead">Bấm vào một ngày để xem có gì chơi. ${sao.giai}</p><!--vi--><p class="lead">Mỗi ngày có sẵn bài để chép lên Threads, Facebook, Zalo.</p><!--/vi-->
<div class="loc" id="loc-lich" role="group" aria-label="Lọc sự kiện trên lịch"><button type="button" data-l="mp" aria-pressed="false">Miễn phí</button><button type="button" data-l="tt" aria-pressed="false">Gần trung tâm</button></div>
<div class="lich"><div class="thang"><div class="dt"><button type="button" id="thang-truoc" aria-label="Tháng trước">${svg('M15 5l-7 7 7 7')}</button><h3 id="ten-thang" aria-live="polite"></h3><button type="button" id="thang-sau" aria-label="Tháng sau">${svg('M9 5l7 7-7 7')}</button></div>
<div class="tuan" aria-hidden="true">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<span>${x}</span>`).join('')}</div><div class="o-lich" id="o-lich"></div>
<p class="chu-thich">Số nhỏ là số sự kiện trong ngày. Viền đỏ là ngày lễ lớn.</p><ul class="tm-ky" id="tm-ky"></ul><p class="chu-thich" id="tm-nguon"></p></div>
<div class="ngay" id="ngay" aria-live="polite" hidden></div></div></div></section>
<section id="sap-toi"><div class="in"><h2>Đang và sắp diễn ra</h2><p class="lead"><span id="dem" aria-live="polite"></span></p>
<noscript><p class="trong">Trang cần JavaScript để lọc sự kiện theo ngày hôm nay.</p></noscript>
<form class="tim" role="search"><label for="tim">Tìm nghệ sĩ hoặc sự kiện</label><input type="search" id="tim" list="ds-ten" placeholder="Ví dụ: SOOBIN, Quang Hùng MasterD" autocomplete="off" enterkeyhint="search"><datalist id="ds-ten"></datalist></form>
<div class="loc" id="loc" role="group" aria-label="Lọc theo loại sự kiện"></div>
<div class="kv" id="kv-tt" hidden><h3>Trung tâm thành phố</h3><p>Khu Quận 1 cũ: Nguyễn Huệ, bến Bạch Đằng, Bến Thành.</p><ul class="to-luoi" id="tt-to"></ul><ul class="ds" id="tt-nho"></ul></div>
<div class="kv" id="kv-lc" hidden><h3>Quanh trung tâm</h3><p>Chợ Lớn, Thủ Thiêm, Phú Mỹ Hưng và các khu còn lại trong thành phố.</p><ul class="ds"></ul></div>
<div class="kv" id="kv-xa" hidden><h3>Xa hơn: Bình Dương, Vũng Tàu, Cần Giờ, Côn Đảo</h3><ul class="gon-ds"></ul></div>
<p class="trong" id="trong" hidden>Chưa có sự kiện nào được công bố cho mục này trong 10 ngày tới.</p></div></section>
<section id="hang-nam" class="xam"><div class="in"><h2>Lễ hội và ngày lễ hàng năm</h2></div>
<ul class="bang" id="bang" tabindex="0" aria-label="Các lễ lớn sắp tới, vuốt ngang để xem"></ul>
<div class="in"><ul class="ds" id="hn-tp"></ul><button type="button" class="nut" id="them"></button><div class="kv phu"><h3>Ở Bình Dương, Vũng Tàu, Cần Giờ, Côn Đảo</h3><ul class="ds" id="hn-xa"></ul></div></div></section>
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay-vua.webp')}" width="480" height="471" alt="" loading="lazy"><div><h2>Rủ bạn bè đi cùng</h2><p class="nuts"><a class="nut" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(U)}" target="_blank" rel="noopener">Chia sẻ lên Facebook</a><button type="button" class="nut sang gui">Chép link</button></p></div></div></section></main>
${khung.chan('su-kien/',{ghi:'<p><span id="moi"></span></p>',anh:[...Object.values(moi),...Object.values(anh)].map(cr).join('<br>')+'<br>Ảnh chụp địa điểm tổ chức hoặc các mùa trước, không phải ảnh của chính sự kiện. Các ảnh được cắt, chỉnh màu và nén lại từ bản gốc.',rieng:require('../../nguon/do-luong.js').ghiChu.replace('</p></details>','</p><p id="tm-rieng"></p></details>')})}
${menu.bang('su-kien/')}
<script>const ANH=${JSON.stringify(A)},SAO=${JSON.stringify(sao.nhan)}</script><script src="${s('lich.js')}"></script><script src="${s('le-hoi.js')}"></script><script src="${s('thoi-tiet.js')}"></script><script src="${s('sk.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}
</body></html>`);

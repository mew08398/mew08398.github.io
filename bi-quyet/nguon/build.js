// Kiểm tra bi-quyet.json rồi tạo bi-quyet/index.html, ghi ngày vào sitemap.xml. Chạy từ thư mục gốc của kho: node bi-quyet/nguon/build.js
const menu=require('../../nguon/menu.js');
const fs=require('fs'),d=JSON.parse(fs.readFileSync('bi-quyet/bi-quyet.json')),U='https://mew08398.github.io/bi-quyet/';
const H='Bí quyết xây kênh',T='Bí quyết xây kênh TikTok, Facebook, Instagram, YouTube, Threads',D='Nên đăng mấy bài một tuần, giờ nào, bao nhiêu hashtag và khung bài mẫu cho từng nền tảng. Chọn từ hướng dẫn chính thức và khảo sát hàng triệu bài đăng, có nguồn và ngày.';
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8),g=f=>'../'+f+'?v='+h(f),s=f=>f+'?v='+h('bi-quyet/'+f);
const e=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

// --- Kiểm tra dữ liệu
const loi=[],dung=new Set(['vn','gio','tra-loi']);
const kt=([t,c,n])=>{if(!t||!c||!Array.isArray(n)||!n.length)loi.push((t||'?')+': cần [tên, nội dung, [mã nguồn]]');else for(const k of n)d.nguon[k]?dung.add(k):loi.push(t+': không có nguồn '+k);if(c&&c.length>260)loi.push(t+': quá dài')};
if(!/^\d{4}-\d\d-\d\d$/.test(d.soat))loi.push('soat phải là ngày dạng 2027-01-05');
d.chung.forEach(kt);for(const x of d.nen){for(const k of['id','ten','nguoi','nhip','gio','tag','tom','khung','tranh'])if(!x[k])loi.push(x.ten+': thiếu '+k);x.meo.forEach(kt)}
for(const[k,n]of Object.entries(d.nguon)){if(!/^https:\/\//.test(n[1]))loi.push('nguồn '+k+': cần link https');if(!dung.has(k))loi.push('nguồn '+k+': không dùng ở đâu')}
if(loi.length){console.error(loi.join('\n'));process.exit(1)}

// --- Tạo trang
const vn=x=>x.toLocaleString('vi-VN'),svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const ng=ks=>`<p class="lk">${ks.map(k=>`<a href="${e(d.nguon[k][1])}" target="_blank" rel="noopener">Nguồn: ${e(d.nguon[k][0])}</a>`).join('')}</p>`;
const cot=(x,m)=>`<span class="vach"><i style="width:${(x/m*100).toFixed(1)}%"></i></span>`;
const meo=([t,c,n])=>`<li><h4>${e(t)}</h4><p>${e(c)}</p>${ng(n)}</li>`;
const mN=Math.max(...d.nen.map(x=>x.nguoi)),mT=d.tra_loi[0][1],ngay=d.soat.split('-').reverse().map(Number).join('/');
const nav=[['#chung','Cần nhớ','M12 3l2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z'],['#nen-tang','Nền tảng','M7 3h10v18H7zM11 18h2'],['../xu-huong/','Xu hướng','M4 17l6-6 4 4 6-8M15 7h5v5'],['../su-kien/','Sự kiện','M12 3v5M12 16v5M3 12h5M16 12h5M5.600 5.600l3.500 3.500M14.900 14.900l3.500 3.500M5.600 18.400l3.500-3.500M14.900 9.100l3.500-3.500','rong'],['../','Du lịch','M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z']];
require('../../ngon-ngu/dich.js').ghi('bi-quyet/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${T}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffc93c"><meta name="description" content="${D}">
<meta property="og:title" content="${H} cùng Mèo Siêu Quậy"><meta property="og:description" content="${D}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="${U}chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('bq.css')}"><noscript><style>.nen[hidden]{display:block!important}</style></noscript>${require('../../nguon/do-luong.js').the}</head><body id="top" class="bq">
<a class="skip" href="#nen-tang">Tới bí quyết từng nền tảng</a>
<nav aria-label="Các phần của trang"><div class="in"><a class="ten" href="#top"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><span>Mèo Siêu Quậy</span></a>${menu.nut}${nav.map(([a,b,p,lop],i)=>`<a class="${lop||(i>1?'sau':'')}" href="${a}">${svg(p)}<span>${b}</span></a>`).join('')}</div></nav>
<div class="bia-bq"><div class="in"><div><h1>${H}</h1><p>Đăng mấy bài, giờ nào, mở đầu ra sao để nhiều người xem hơn. Chỉ chọn mẹo có nguồn rõ ràng.</p><p class="luc">Soát lại ngày ${ngay}</p></div><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="Logo Mèo Siêu Quậy: chú mèo nháy mắt, giơ chân vẫy chào"></div></div>
<main>
<section id="chung"><div class="in"><h2>Ba điều đúng ở nhiều nền tảng</h2><ul class="ba">${d.chung.map(x=>meo(x).replace(/h4>/g,'h3>')).join('')}</ul>
<div class="tl"><div><h3>Và nhớ trả lời bình luận</h3><p>Bài được chủ kênh trả lời bình luận có tương tác cao hơn mức thường ngày của chính tài khoản đó, dù chưa chắc là nguyên nhân.</p>${ng(['tra-loi'])}</div>
<ul class="bd" aria-label="Tương tác cao hơn khi trả lời bình luận">${d.tra_loi.map(([a,b])=>`<li><span>${a}</span><b>+${b}%</b>${cot(b,mT)}</li>`).join('')}</ul></div></div></section>
<section id="so-sanh" class="xam"><div class="in"><h2>Nên bắt đầu ở đâu?</h2><p class="lead">Giờ đăng dùng để thử trước, rồi chỉnh theo số liệu của kênh.</p>
<table><thead><tr><th scope="col">Nền tảng</th><th scope="col">Tài khoản ở Việt Nam</th><th scope="col">Mỗi tuần</th><th scope="col">Giờ nên thử</th><th scope="col">Hashtag</th></tr></thead><tbody>${[...d.nen].sort((a,b)=>b.nguoi-a.nguoi).map(x=>`<tr><th scope="row"><a href="#${x.id}">${x.ten}</a></th><td data-t="Ở Việt Nam"><b>${vn(x.nguoi)} triệu</b>${cot(x.nguoi,mN)}</td><td data-t="Mỗi tuần">${e(x.nhip)}</td><td data-t="Giờ nên thử">${e(x.gio)}</td><td data-t="Hashtag">${e(x.tag)}</td></tr>`).join('')}</tbody></table>
<p class="ghi">Số tài khoản là ước tính. TikTok chỉ tính từ 18 tuổi.</p>${ng(['vn','gio'])}</div></section>
<section id="nen-tang"><div class="in"><h2>Bí quyết từng nền tảng</h2>
<div class="loc" role="group" aria-label="Chọn nền tảng">${d.nen.map((x,i)=>`<button type="button" data-n="${x.id}" aria-pressed="${!i}">${x.ten}</button>`).join('')}</div>
${d.nen.map((x,i)=>`<div class="nen" id="${x.id}"${i?' hidden':''}><h3 class="tn">${x.ten}</h3><p class="tom">${e(x.tom)}</p><div class="hai"><ul class="meo">${x.meo.map(meo).join('')}</ul>
<div class="khung"><h4>Khung bài ${x.ten}</h4><p class="mau">${e(x.khung)}</p><button type="button" class="chep-k" data-ten="${x.ten}">Chép khung bài</button><p class="tranh"><b>Nên tránh:</b> ${e(x.tranh)}</p><p><a href="../xu-huong/">Lấy chủ đề đang hot</a></p></div></div></div>`).join('')}
</div></section>
<section id="mot-tuan" class="xam"><div class="in"><h2>Một tuần mẫu cho kênh mới</h2><p class="lead">Lịch gợi ý của Mèo Siêu Quậy, vừa sức một người làm.</p><ol class="tuan">${d.tuan.map(([a,b,c])=>`<li><small>${e(a)}</small><h3>${e(b)}</h3><p>${e(c)}</p></li>`).join('')}</ol><p class="nuts"><a class="nut" href="../xu-huong/">Chọn chủ đề đang hot</a></p></div></section>
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="" loading="lazy"><div><h2>Gửi cho bạn đang xây kênh</h2><p class="nuts"><a class="nut" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(U)}" target="_blank" rel="noopener">Chia sẻ lên Facebook</a><button type="button" class="nut sang gui">Chép link</button></p></div></div></section></main>
<footer><div class="in"><h2>Mèo Siêu Quậy</h2>${require('../../nguon/do-luong.js').ghiChu}<p><a href="../xu-huong/">Top xu hướng hiện tại</a></p><p><a href="../">Trang du lịch Sài Gòn</a></p></div></footer>
${menu.bang('bi-quyet/')}
<script src="${s('bq.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}</body></html>`);
const sm=fs.readFileSync('sitemap.xml','utf8'),dong=`<url><loc>${U}</loc><lastmod>${d.soat}</lastmod></url>`,cu=/<url><loc>[^<]*\/bi-quyet\/<\/loc>.*?<\/url>/;
fs.writeFileSync('sitemap.xml',cu.test(sm)?sm.replace(cu,dong):sm.replace('</urlset>',dong+'\n</urlset>'));
console.log('OK,',d.nen.length,'nền tảng,',d.nen.reduce((a,x)=>a+x.meo.length,d.chung.length),'mẹo');

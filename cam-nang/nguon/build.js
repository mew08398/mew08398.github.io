// Kiểm tra cam-nang.json rồi tạo cam-nang/index.html và en/guide/index.html. Chạy từ thư mục gốc của kho: node cam-nang/nguon/build.js
// Mỗi câu trong cam-nang.json là một cặp [tiếng Việt, tiếng Anh]. Cách dùng: README, phần Mẹo cho khách.
const menu=require('../../nguon/menu.js');
const fs=require('fs'),d=JSON.parse(fs.readFileSync('cam-nang/cam-nang.json','utf8')),U='https://mew08398.github.io/cam-nang/';
const T='Mẹo cho khách tới Sài Gòn: sân bay, tiền, an toàn, qua đường',MT='Mẹo từ Mèo Siêu Quậy cho khách ở trung tâm TP Hồ Chí Minh: từ sân bay vào phố, tiền bạc, tránh bị chặt chém, qua đường, vào chùa, trời mưa, ngày đóng cửa và số khẩn cấp.';
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8),g=f=>'../'+f+'?v='+h(f),s=f=>f+'?v='+h('cam-nang/'+f);
const e=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

// --- Kiểm tra: đủ cặp hai thứ tiếng, có nguồn, không để số liệu cũ quá lâu
const loi=[],NOI=new Set(JSON.parse(fs.readFileSync('hoi-meo/du-lieu.json','utf8')).dia.map(x=>x.id)),cap=(x,o)=>{if(!Array.isArray(x)||x.length!==2||!x[0]||!x[1])loi.push(o+': cần cặp [tiếng Việt, tiếng Anh]')};
for(const c of d.chon){cap(c.ten,c.id);cap(c.tom,c.id);for(const b of c.buoc){cap(b[2],c.id);cap(b[3],c.id);if(b[1]&&!NOI.has(b[1]))loi.push(c.id+': không có địa điểm '+b[1])}}
for(const x of d.gio){[1,2,3].forEach(i=>cap(x[i],x[0]));if(!NOI.has(x[0]))loi.push('gio: không có địa điểm '+x[0])}
for(const m of d.muc){cap(m.ten,m.id);cap(m.tom,m.id);if(!(m.nguon||[]).length||m.nguon.some(n=>!/^https:\/\//.test(n[1])))loi.push(m.id+': cần nguồn https');for(const t of m.the){if(t[4]!=='en')cap(t[1],m.id+' '+t[0][0]);cap(t[0],m.id);if(t[3])cap(t[3],m.id)}}
if(loi.length){console.error(loi.join('\n'));process.exit(1)}
const tuoi=(Date.now()-Date.parse(d.soat))/864e5;if(tuoi>95)console.warn('CẢNH BÁO: cam-nang.json soát đã '+Math.round(tuoi)+' ngày, nên kiểm tra lại giá và số điện thoại');

// --- Dựng trang
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`,ngay=d.soat.split('-').reverse().map(Number).join('/');
const goi=x=>e(x).replace(/\b(028(?: \d+)+)/g,(_,n)=>`<a href="tel:+8428${n.replace(/^028|\s/g,'')}">${n}</a>`);
const ng=x=>`<p class="lk">${x.map(([a,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">Nguồn: ${e(a)}</a>`).join('')}</p>`;
const dau=(ten,tom,i)=>`<div class="cn-dau"><i>${menu.hinh(i)}</i><div><h2>${e(ten)}</h2><p class="lead">${e(tom)}</p></div></div>`;
// Thẻ: [tiêu đề, lời, link, chữ của link, 'en' nếu chỉ dành cho khách nước ngoài, ngày hết hạn]
const the=([t,x,u,c,rieng,het])=>{const mo=`<li${het?` data-het="${het}"`:''}>`;return rieng==='en'?`<!--en${mo}<h3>${e(t[1])}</h3><p>${goi(x[1])}</p></li>en-->`:`${mo}<h3>${e(t[0])}</h3><p>${goi(x[0])}</p>${u?`<a class="tiep" href="${e(u)}">${e(c[0])}</a>`:''}</li>`};
const muc=(m,i)=>`<section id="${m.id}"${i%2?' class="xam"':''}><div class="in">${dau(m.ten[0],m.tom[0],m.hinh)}<ul class="cn-the${m.the.length===4?' bon':''}">${m.the.map(the).join('')}</ul>${ng(m.nguon)}</div></section>`;
const lien=(id,t)=>id?`<a href="../#${id}">${e(t)}</a>`:`<b>${e(t)}</b>`;
const nhay=[['may-bay','Vừa tới','san-bay'],['the','Tiền bạc','tien'],['khien','Tránh chặt chém','tranh-mat-tien'],['di-bo','Qua đường','qua-duong'],['dinh','Chùa, lễ phép','cu-xu'],['to','Ăn uống','an-uong'],['bien','Mưa, nắng','theo-troi'],['cuu','Khẩn cấp','khan-cap']];
const nav=[['#san-bay','Vừa tới','M12 2.500c1 0 1.600 1.200 1.600 2.800V9l7.400 4.500v2L13.600 13v4.500l2.200 1.800v1.700L12 20l-3.800 1v-1.700l2.200-1.800V13L3 15.500v-2L10.400 9V5.300c0-1.600.6-2.800 1.600-2.800z'],['#khan-cap','Khẩn cấp','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.500v9M7.500 12h9'],['../di-lai/','Đi lại','M6 4h12v12H6zM6 11h12M8 20l2-4M16 20l-2-4M9 13.500h.01M15 13.500h.01'],['../','Du lịch','M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z']];
const A=JSON.parse(fs.readFileSync('nguon/anh.json','utf8')),cr=k=>`<a href="${e(A[k].page)}" rel="noopener">${e(A[k].tg)}</a>, <a href="${e(A[k].lu)}" rel="license noopener">${e(A[k].L)}</a>`;
const M=Object.fromEntries(d.muc.map(m=>[m.id,m]));
// Câu tiếng Việt để nói hoặc đưa cho người khác xem: chỉ có ở bản tiếng Anh
const cau=`<!--en<section id="cau-noi"><div class="in"><div class="cn-dau"><i>${menu.hinh('noi')}</i><div><h2>Say it, or just show it</h2><p class="lead">Tap a phrase to fill your screen with it, then hold up your phone. Any attempt at Vietnamese earns a grin.</p></div></div><div class="cn-cau">${d.cau.map(([t,ds])=>`<div><h3>${e(t)}</h3><ul>${ds.map(([v,p,a])=>`<li><button type="button" data-cau="${e(v)}" data-nghia="${e(a)}"><span>${e(a)}</span><b lang="vi">${e(v)}</b>${p?`<small>say: ${e(p)}</small>`:''}</button></li>`).join('')}</ul></div>`).join('')}</div></div></section>en-->`;
require('../../ngon-ngu/dich.js').ghi('cam-nang/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${T}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffc93c"><meta name="description" content="${MT}">
<meta property="og:title" content="${T}"><meta property="og:description" content="${MT}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="https://mew08398.github.io/chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('cn.css')}">${require('../../nguon/do-luong.js').the}</head><body id="top" class="cn-trang">
<a class="skip" href="#san-bay">Tới các mẹo</a>
<nav aria-label="Các phần của trang"><div class="in"><a class="ten" href="#top"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><span>Mèo Siêu Quậy</span></a>${menu.nut}${nav.map(([a,b,c],i)=>`<a${i>1?' class="sau"':''} href="${a}">${svg(c)}<span>${b}</span></a>`).join('')}</div></nav>
<div class="bia-cn"><div class="in"><div><h1>Mẹo của Mèo cho khách tới Sài Gòn</h1><p>Mèo sống ở đây nên biết: chuyện gì cũng dễ hơn khi có người mách trước.</p></div><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="Logo Mèo Siêu Quậy: chú mèo nháy mắt, giơ chân vẫy chào"></div>
<div class="in"><ul class="nhay">${nhay.map(([i,a,b])=>`<li><a href="#${b}"><i>${menu.hinh(i)}</i>${a}</a></li>`).join('')}</ul></div></div>
<main>
${muc(M['san-bay'],0)}
${muc(M['tien'],1)}
${muc(M['tranh-mat-tien'],0)}
<section id="khan-cap" class="cn-do"><div class="in"><h2>Số cần lưu ngay</h2><ul class="so">${d.so.map(([n,t])=>`<li><a href="tel:${n.replace(/\s/g,'').replace(/^028/,'+8428')}"><b>${n}</b><span>${e(t[0])}</span></a></li>`).join('')}</ul><p>${e(d.tro_giup[0])}</p>${ng([['Visit HCMC','https://visithcmc.vn/'],['Vinasun','https://www.vinasun.vn/']])}</div></section>
${muc(M['qua-duong'],1)}
${muc(M['cu-xu'],0)}
${muc(M['an-uong'],1)}
${cau}
<section id="gio-dep"><div class="in">${dau('Nên tới lúc nào','Cùng một nơi, đúng giờ thì vui gấp đôi.','lich')}<ul class="gio-dep">${d.gio.map(([id,t,k,l])=>`<li><img src="${g('anh/'+id+'-nho.webp')}" width="640" height="${Math.round(640*A[id].h/A[id].w)}" alt="" loading="lazy"><div><b>${e(k[0])}</b><h3><a href="../#${id}">${e(t[0])}</a></h3><p>${e(l[0])}</p></div></li>`).join('')}</ul><p class="nuts"><a class="nut" href="../#tuyen">Tuyến đi bộ 1 giờ, 2 giờ, nửa ngày</a></p></div></section>
<section id="theo-troi" class="xam"><div class="in">${dau('Đổi kế hoạch theo trời','Mưa hay nắng gắt đều có chỗ để đi.','bien')}<div class="troi">${d.chon.map(c=>`<div id="${c.id}"><h3>${e(c.ten[0])}</h3><p>${e(c.tom[0])}</p><ol>${c.buoc.map(b=>`<li><div>${lien(b[1],b[2][0])}<p>${e(b[3][0])}</p></div></li>`).join('')}</ol></div>`).join('')}</div>
<ul class="cn-the" id="nang-mua">${M['nang-mua'].the.map(the).join('')}</ul>${ng(M['nang-mua'].nguon)}</div></section>
${muc(M['ngay-nghi'],0)}
${muc(M['can-gap'],1)}
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="" loading="lazy"><div><h2>Sẵn sàng rồi, đi thôi</h2><p class="nuts"><a class="nut" href="../#luc-nay">Giờ này đi đâu?</a><a class="nut sang" href="../su-kien/">Xem sự kiện</a></p></div></div></section></main>
<footer><div class="in"><h2>Mèo Siêu Quậy</h2><p>Các mẹo soát lại ngày ${ngay}. Giá và giờ có thể đổi, nhất là dịp Tết.</p><details class="anh-cr"><summary>Nguồn ảnh</summary><p>${d.gio.map(x=>`<span>${e(x[1][0])}</span> (${cr(x[0])})`).join('; ')}</p><p>Ảnh đã được cắt và nén lại.</p></details>${require('../../nguon/do-luong.js').ghiChu}<p><a href="../">Trang du lịch Sài Gòn</a></p></div></footer>
<!--en<dialog id="to-chu" aria-label="Show this"><button type="button" class="dong" aria-label="Close">${svg('M6 6l12 12M18 6L6 18')}</button><p class="tc" lang="vi"></p><p class="tn"></p><button type="button" class="nut doc" hidden>Play it aloud</button></dialog>en-->
${menu.bang('cam-nang/')}
<script src="${s('cn.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}</body></html>`);
for(const u of[U,'https://mew08398.github.io/en/guide/']){const x=fs.readFileSync('sitemap.xml','utf8'),dong=`<url><loc>${u}</loc><lastmod>${d.soat}</lastmod></url>`,cu=new RegExp('<url><loc>'+u.replace(/\./g,'\\.')+'</loc>.*?</url>');fs.writeFileSync('sitemap.xml',cu.test(x)?x.replace(cu,dong):x.replace('</urlset>',dong+'\n</urlset>'))}
console.log('OK, mẹo cho khách,',d.muc.reduce((n,m)=>n+m.the.length,0),'mẹo');

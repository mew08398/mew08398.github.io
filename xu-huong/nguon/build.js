// Kiểm tra xu-huong.json rồi tạo xu-huong/index.html, ghi ngày vào sitemap.xml. Chạy từ thư mục gốc của kho: node xu-huong/nguon/build.js
// Nội dung nằm sẵn trong HTML để máy tìm kiếm đọc được, nên mỗi lần sửa xu-huong.json phải chạy lại tệp này.
const GG=require('../../nguon/gg.js');
const fs=require('fs'),d=JSON.parse(fs.readFileSync('xu-huong/xu-huong.json')),anh=JSON.parse(fs.readFileSync('nguon/anh.json'));
const sao=require('../../nguon/sao.js'),menu=require('../../nguon/menu.js');
const bai=JSON.parse(fs.readFileSync('xu-huong/bai-dang.json'));
// Nền tảng: mã, tên, lưu ý, số hashtag ít nhất và nhiều nhất. TikTok và Instagram chỉ nhận tối đa 5, Threads chỉ gắn một chủ đề mỗi bài
const NEN=[['tt','TikTok','Tối đa 5 hashtag',2,5],['fb','Facebook','1–2 hashtag là đủ',1,3],['ig','Instagram','Tối đa 5 hashtag',2,5],['yt','YouTube Shorts','Dùng làm tiêu đề, dưới 100 ký tự',2,3],['th','Threads','Mỗi bài chỉ gắn được một chủ đề',1,1]];
const GOC='https://mew08398.github.io/',U=GOC+'xu-huong/';
const T='Top xu hướng hiện tại: từ khóa, bài hát, ca sĩ, phim, show, quán hot',H='Top xu hướng hiện tại',D='Từ khóa hot, tin nổi bật, trend mạng xã hội, top bài hát, ca sĩ được fan quan tâm, show, phim chiếu rạp, món và quán hot gần trung tâm TP.HCM. Có lý do vì sao hot, bài mẫu và hashtag cho TikTok, Facebook, Instagram, YouTube, Threads.';
const h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8),g=f=>'../'+f+'?v='+h(f),s=f=>f+'?v='+h('xu-huong/'+f);
const e=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const SAO=require('../../nguon/sao.js'),GB=require('../../gan-ban.js');
const ANH={'phao-hoa':['../su-kien/phao-hoa-nho.webp',760,1139,'Pháo hoa nổ trên đỉnh tòa Bitexco, soi bóng xuống sông Sài Gòn','50% 24%',{tg:'trungydang',page:'https://commons.wikimedia.org/wiki/File:Ban_phao_hoa_giao_thua_,_2015._Saigon_vietnam_-_panoramio.jpg',L:'CC BY 3.0',lu:'https://creativecommons.org/licenses/by/3.0'}]};
for(const[k,a]of Object.entries(anh))ANH[k]=[`../anh/${k}-nho.webp`,640,Math.round(640*a.h/a.w),a.alt,a.pos||'50% 50%',a];

// Hình vẽ cho quán: ly, burger, to, banh-mi, dia, cua
const HINH={dia:'M2.500 15h19c-.8 2.600-3 4-5.500 4H8c-2.500 0-4.700-1.400-5.500-4zM6 15a6 5.500 0 0 1 12 0M9 6.500c-.8-1.200.8-2 0-3.200M13 6.500c-.8-1.200.8-2 0-3.200',cua:'M6 14.500c0-2.600 2.700-4 6-4s6 1.400 6 4-2.700 4-6 4-6-1.400-6-4zM10 10.500V8.500M14 10.500V8.500M7 12c-3-.5-4.300-3-3.500-6.500 1.700.3 2.700 1.500 2.500 3.300M17 12c3-.5 4.300-3 3.500-6.500-1.700.3-2.700 1.500-2.500 3.300M6 15.500l-3 .8M7.200 17.300l-2.200 2.200M18 15.500l3 .8M16.800 17.300l2.200 2.200',ly:'M6 8h12l-1.400 12H7.400zM5 8h14M9 8l1-4h5M8.700 13h6.600','burger':'M4 11a8 6 0 0 1 16 0zM3.500 14.500c2 0 2 1.300 4.200 1.300s2.200-1.300 4.300-1.300 2.100 1.300 4.300 1.300 2.200-1.300 4.200-1.300M5 18.500h14c0 1-.8 1.800-1.800 1.800H6.800c-1 0-1.800-.8-1.800-1.800zM9 8.300h.01M12.500 7.300h.01M15.500 8.600h.01','to':'M3 11h18a9 8 0 0 1-6 8.200V20H9v-.8A9 8 0 0 1 3 11zM8 8c-1-1.500 1-2.500 0-4M12 8c-1-1.500 1-2.500 0-4M16 8c-1-1.500 1-2.500 0-4','banh-mi':'M4.500 18.500c-2.200-2.200-1-6.200 3-10s8.800-5.200 11-3 1 6.200-3 10-8.800 5.200-11 3zM9 9.500l2 2.500M12.500 7l2 2.500M6.500 13l2 2.500'};
// --- Kiểm tra dữ liệu
const loi=[],bao=x=>loi.push(x),ngay=x=>/^\d{4}-\d\d-\d\d$/.test(x)&&new Date(x+'T00:00:00Z').toISOString().slice(0,10)===x;
const ktNguon=(t,n)=>{if(!Array.isArray(n)||!n.length||n.some(x=>x.length!==2||!/^https:\/\//.test(x[1])))bao(t+': cần nguồn [tên, link https]')};
if(isNaN(Date.parse(d.cap_nhat))||!/\+07:00$/.test(d.cap_nhat))bao('cap_nhat phải là giờ Việt Nam, dạng 2027-01-05T06:00:00+07:00');
if(d.chu_de.length<5||d.chu_de.length>12)bao('chu_de cần 5–12 mục');
for(const x of[...d.chu_de,...d.nghe_si.bang,...d.su_kien])if(!x.ten||!x.vi_sao)bao((x.ten||'?')+': thiếu ten hoặc vi_sao');else if(x.vi_sao.length>330)bao(x.ten+': vi_sao quá dài');
for(const x of d.chu_de)if(!Array.isArray(x.tu_khoa)||!x.tu_khoa.length||x.tu_khoa.length>3)bao(x.ten+': cần 1–3 tu_khoa');
for(const x of[...d.chu_de,...d.trend.bang]){ktNguon(x.ten,x.nguon);
 const b=bai[x.ten];if(!b)bao(x.ten+': thiếu trong bai-dang.json');else for(const[k,t,,tu,den]of NEN){const m=b[k];
  if(!Array.isArray(m)||m.length!==3||!m[0]||!m[1]||!Array.isArray(m[2])){bao(`${x.ten}: ${k} cần [ý tưởng, bài mẫu, [hashtag]]`);continue}
  if(m[0].length>140)bao(`${x.ten}: ý tưởng ${t} quá dài`);if(m[1].length>(k==='yt'?100:k==='th'?300:450))bao(`${x.ten}: bài mẫu ${t} quá dài`);
  if(m[2].length<tu||m[2].length>den)bao(`${x.ten}: ${t} cần ${tu}–${den} hashtag`);if(m[2].some(y=>!(k==='th'?/^[\p{L}\d ]+$/u:/^[\p{L}\d]+$/u).test(y)))bao(`${x.ten}: hashtag ${t} viết liền, không có dấu #`)}
 if(x.muc&&(!['len','ha'].includes(x.muc[0])||!x.muc[1]))bao(x.ten+': muc là ["len" hoặc "ha", căn cứ]')}
for(const k in bai)if(![...d.chu_de,...d.trend.bang].some(x=>x.ten===k))bao('bai-dang.json thừa: '+k);
for(const x of[...d.su_kien,...d.fan.binh_chon]){ktNguon(x.ten,x.nguon);if(!ngay(x.den)||(x.tu&&(!ngay(x.tu)||x.den<x.tu)))bao(x.ten+': ngày sai')}
for(const x of d.nghe_si.bang){if(x.nguon)ktNguon(x.ten,x.nguon);if(!(x.luot>0)||!(x.bai>0))bao(x.ten+': thiếu luot, bai');if(x.dien&&(!x.dien.chu||!ngay(x.dien.den)))bao(x.ten+': dien sai')}
if(d.nghe_si.bang.some((x,i,a)=>i&&a[i-1].luot<x.luot))bao('nghe_si.bang phải xếp theo luot giảm dần');
if(!ngay(d.nghe_si.den_ngay))bao('nghe_si.den_ngay sai');
const NG=d.nguoi;if(!NG||!/^\d{4}-(0[1-9]|1[0-2])$/.test(NG.thang)||NG.thang>=d.cap_nhat.slice(0,7))bao('nguoi.thang là tháng đã trọn, dạng 2026-10');ktNguon('nguoi',[NG.nguon]);
if(NG.bang.length!==10)bao('nguoi.bang cần đúng 10 người');
for(const x of NG.bang){ktNguon(x.ten,x.nguon);if(!x.ten||!x.vi_sao||x.vi_sao.length>160)bao(x.ten+': vi_sao cần 1–160 ký tự');if(!(x.diem>0))bao(x.ten+': thiếu diem')}
if(NG.bang.some((x,i,a)=>i&&a[i-1].diem<x.diem))bao('nguoi.bang phải xếp theo diem giảm dần');
for(const x of d.chu_de)if(x.anh&&!ANH[x.anh])bao(x.ten+': không có ảnh '+x.anh);
if(d.su_kien.some((x,i,a)=>i&&a[i-1].tu>x.tu))bao('su_kien phải xếp theo ngày');
if(!d.phim||!ngay(d.phim.ngay))bao('phim.ngay sai');ktNguon('phim',[d.phim.nguon]);
if(d.phim.chieu.length<5||d.phim.chieu.length>10)bao('phim.chieu cần 5–10 phim');
for(const x of[...d.phim.chieu,...d.phim.sap]){ktNguon(x.ten,x.nguon);if(!x.loai||!x.tom)bao(x.ten+': thiếu loai hoặc tom');else if(x.tom.length>160)bao(x.ten+': tom quá dài')}
for(const x of d.phim.chieu){if(!(x.ngay_thu>0))bao(x.ten+': ngay_thu là số triệu đồng');if(x.tong!=null&&!(x.tong*1000>=x.ngay_thu))bao(x.ten+': tong là số tỷ đồng, không nhỏ hơn doanh thu một ngày')}
if(d.phim.chieu.some((x,i,a)=>i&&a[i-1].ngay_thu<x.ngay_thu))bao('phim.chieu phải xếp theo ngay_thu giảm dần');
if(d.phim.sap.some((x,i,a)=>!ngay(x.tu)||i&&a[i-1].tu>x.tu))bao('phim.sap: tu là ngày khởi chiếu, xếp theo ngày');
// Sáu mục cố định: tin, trend, bai_hat, fan, show, mon
const dai=(x,k,n)=>{if(!x[k]||x[k].length>n)bao((x.ten||'?')+`: ${k} cần 1–${n} ký tự`)},giam=(xs,k,t)=>{if(xs.some((x,i)=>i&&xs[i-1][k]<x[k]))bao(t+' phải xếp theo '+k+' giảm dần')},nay10=d.cap_nhat.slice(0,10);
if(d.tin.length<5||d.tin.length>7)bao('tin cần 5–7 mục');for(const x of d.tin){dai(x,'nhom',20);dai(x,'ten',70);dai(x,'ngan',32);dai(x,'tom',170);ktNguon(x.ten,x.nguon);if(!ngay(x.ngay)||x.ngay>nay10)bao(x.ten+': ngay sai');if(x.anh&&!ANH[x.anh])bao(x.ten+': không có ảnh')}
for(const x of d.trend.bang){dai(x,'tren',30);dai(x,'tom',170);dai(x,'cach',170)}for(const x of d.trend.cau){dai(x,'y',110);ktNguon(x.ten,x.nguon)}
for(const x of d.trend.nen_tang){dai(x,'moc',70);ktNguon(x.ten,[x.nguon]);if(x.bang.length<3||x.bang.length>5||x.bang.some((y,i,a)=>y.length!==3||!(y[1]>0)||i&&a[i-1][1]<y[1]))bao(x.ten+': bang cần 3–5 dòng [tên, số, chữ], số giảm dần')}
if(d.bai_hat.bang.length!==10)bao('bai_hat.bang cần đúng 10 bài');giam(d.bai_hat.bang,'luot','bai_hat.bang');ktNguon('bai_hat',[d.bai_hat.nguon,d.bai_hat.youtube.nguon]);if(!ngay(d.bai_hat.den_ngay)||isNaN(Date.parse(d.bai_hat.youtube.luc)))bao('bai_hat: ngày sai');for(const x of[...d.bai_hat.bang,...d.bai_hat.youtube.bang])dai(x,'ai',40);
for(const x of d.fan.bang){if(x.den&&!ngay(x.den))bao(x.ten+': den sai');dai(x,'danh',32);dai(x,'tom',170);ktNguon(x.ten,x.nguon)}ktNguon('fan.dan_dau',[d.fan.dan_dau.nguon]);if(!ngay(d.fan.dan_dau.ngay)||!ngay(d.fan.dan_dau.den))bao('fan.dan_dau: ngày sai');
if(!/^\d{4}-\d\d$/.test(d.show.thang)||d.show.thang>=d.cap_nhat.slice(0,7))bao('show.thang là tháng đã trọn');if(d.show.bang.length!==10)bao('show.bang cần đúng 10 show');giam(d.show.bang,'diem','show.bang');ktNguon('show',[d.show.nguon]);for(const x of d.show.dang_chieu){dai(x,'khi',20);dai(x,'tom',130);ktNguon(x.ten,x.nguon);if(x.den&&!ngay(x.den))bao(x.ten+': den sai')}
if(d.mon.length<4||d.mon.length>8)bao('mon cần 4–8 quán');for(const x of d.su_kien)if('gan'in x&&x.gan!==true)bao(x.ten+': gan chỉ ghi true');
for(const x of d.mon){if(x.gan!==true)bao(x.ten+': quán phải gần trung tâm, xem quy tắc ngôi sao trong README rồi ghi gan: true');dai(x,'mon',40);dai(x,'dc',70);dai(x,'gia',40);dai(x,'tom',170);ktNguon(x.ten,x.nguon);if(!Array.isArray(x.toa_do)||x.toa_do.length!==2||SAO.km(x.toa_do)>3)bao(x.ten+': cần toa_do [vĩ độ, kinh độ] gần trung tâm, xem README phần Gần bạn lúc này');if(!GB.khung(x.gio,'2027-01-05').length)bao(x.ten+': gio phải đọc được, dạng 6:00–21:30');if(x.google&&!GG.dung(x.google))bao(x.ten+': google cần [mã ChIJ..., tên trên Google Maps], xem README phần Đánh giá Google');if(!x.google)console.warn('CẢNH BÁO: '+x.ten+' chưa có link đánh giá Google. Không tìm được đúng quán thì cứ để trống');if(!HINH[x.hinh])bao(x.ten+': hinh là một trong '+Object.keys(HINH))}
for(const x of[...d.chu_de,...d.su_kien,...d.fan.bang,...d.fan.binh_chon,...d.show.dang_chieu])if(x.den&&x.den<nay10)bao(x.ten+': đã qua ngày, xóa khỏi danh sách');for(const x of d.phim.sap)if(x.tu<nay10)bao(x.ten+': đã ra rạp, bỏ khỏi phim.sap');
if(loi.length){console.error(loi.join('\n'));process.exit(1)}

// --- Tạo trang
const vn=(x,n)=>x.toLocaleString('vi-VN',n==null?{}:{maximumFractionDigits:n}),dm=x=>+x.slice(8)+'/'+ +x.slice(5,7),khoang=x=>x.tu===x.den?dm(x.tu):`${dm(x.tu)} – ${dm(x.den)}`;
const c=d.cap_nhat,luc=`${c.slice(11,16)} ngày ${dm(c.slice(0,10))}/${c.slice(0,4)}`;
const them=(x,n)=>new Date(Date.parse(x)+n*864e5).toISOString().slice(0,10);
const nguon=n=>n?`<p class="lk">${n.map(([a,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">Nguồn: ${e(a)}</a>`).join('')}</p>`:'';
const den=x=>x.den?` data-den="${x.den}"`:'',cot=(x,max)=>`<span class="vach"><i style="width:${(x/max*100).toFixed(1)}%"></i></span>`;
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const S_='M12 3v5M12 16v5M3 12h5M16 12h5M5.600 5.600l3.500 3.500M14.900 14.900l3.500 3.500M5.600 18.400l3.500-3.500M14.900 9.100l3.500-3.500',GHIM='M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z';
// nav: thanh chính (dưới cùng trên điện thoại, 'dt' là chỉ hiện trên điện thoại). ml: mục lục dính ở trên, đủ mọi phần
const nav=[['#chu-de','Từ khóa','M4 17l6-6 4 4 6-8M15 7h5v5','dt'],['#mon','Món ngon',HINH.to,'dt'],['../su-kien/','Sự kiện',S_,'sau'],['../bi-quyet/','Bí quyết xây kênh','','rong'],['../','Du lịch',GHIM,'sau']];
const ml=[['chu-de','Từ khóa'],['tin','Tin nổi bật'],['trend','Trend'],['bai-hat','Bài hát'],['nghe-si','Nghe nhiều'],['fan','Fan bầu'],['nguoi','Bàn luận'],['show','Show'],['phim','Phim rạp'],['mon','Món ngon'],['su-kien','Sự kiện']];
// Danh sách dài: hiện n mục đầu, phần còn lại nằm sau nút Xem thêm. Số thứ hạng nối tiếp nhau
const xep=(xs,n,lop,the,chu,tag='ol')=>`<div class="xep"><${tag} class="${lop}">${xs.slice(0,n).map(the).join('')}</${tag}>${xs.length>n?`<details class="them"><summary><span>Xem thêm ${xs.length-n} ${chu}</span><span>Thu gọn</span></summary><${tag} class="${lop}">${xs.slice(n).map(the).join('')}</${tag}></details>`:''}</div>`;
const N=d.nghe_si,P=d.phim,mN=N.bang[0].luot,mP=P.chieu[0].ngay_thu;
const tien=x=>x>=1000?vn(x/1000,2)+' tỷ':vn(x)+' triệu';
const goiY=x=>`<details class="gy"><summary>Gợi ý đăng bài</summary><div class="nt" role="group" aria-label="Chọn nền tảng">${NEN.map(([k,t],i)=>`<button type="button" data-n="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>${NEN.map(([k,t,ghi],i)=>{const[y,m,hs]=bai[x.ten][k],tg=k==='th'?'Chủ đề: '+hs[0]:hs.map(q=>'#'+q).join(' ');return`<div class="bai" data-n="${k}"${i?' hidden':''}><p class="yt"><b>Cách làm:</b> ${e(y)}</p><p class="mau">${e(m)}</p><p class="ht">${e(tg)}</p><button type="button" class="chep" data-chep="${e(k==='th'?m:m+'\n'+tg)}">Chép bài ${t}</button><small>${ghi}</small></div>`}).join('')}</details>`;
const chuDe=x=>{const a=ANH[x.anh];return`<li class="muc${a?' co-anh':''}"${den(x)}>${a?`<img src="${g(a[0].slice(3))}" width="${a[1]}" height="${a[2]}" alt="${e(a[3])}" style="object-position:${a[4]}" loading="lazy">`:''}<div class="nd"><h3>${e(x.ten)}</h3>${x.muc?`<p class="muc-nong ${x.muc[0]}"><b>${x.muc[0]==='len'?'▲ Đang lên':'▼ Sắp hạ nhiệt'}</b> ${e(x.muc[1])}</p>`:''}<p>${e(x.vi_sao)}</p><p class="tk"><span>Từ khóa:</span> ${x.tu_khoa.map(e).join(', ')}</p>${nguon(x.nguon)}${goiY(x)}</div></li>`};
const BH=d.bai_hat,mB=BH.bang[0].luot,FA=d.fan,SH=d.show,mS=SH.bang[0].diem,TR=d.trend,gio=x=>x.slice(11,16)+' ngày '+dm(x.slice(0,10));
const ngheSi=x=>`<li class="muc"><div class="ai"><h3>${e(x.ten)}</h3>${cot(x.luot,mN)}<p class="so"><b>${x.luot>=1e6?vn(x.luot/1e6,1)+' triệu':vn(Math.round(x.luot/1e4)*1e4)}</b> lượt nghe, ${x.bai} bài</p></div><div class="nd"><p>${e(x.vi_sao)}</p>${x.dien?`<p class="dien"${den(x.dien)}>Sắp diễn: ${e(x.dien.chu)}</p>`:''}${nguon(x.nguon)}</div></li>`;
const nguoi=x=>`<li class="muc"><h3>${e(x.ten)}</h3><p class="so"><b>${vn(x.diem)}</b> điểm</p><p>${e(x.vi_sao)}</p>${nguon(x.nguon)}</li>`;
const phim=x=>`<li class="muc"><div class="ai"><h3>${e(x.ten)}</h3>${cot(x.ngay_thu,mP)}<p class="so"><b>${tien(x.ngay_thu)}</b> trong ngày${x.tong?`, tổng ${vn(x.tong,1)} tỷ`:''}</p></div><div class="nd"><p class="loai">${x.viet?'<b>Phim Việt</b>':''}${e(x.loai)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</div></li>`;
const suKien=x=>`<li class="muc"${den(x)}><p class="khi">${khoang(x)}${x.mien_phi?'<span>Miễn phí</span>':''}${x.nhan?`<span class="do">${e(x.nhan)}</span>`:''}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.noi)}${x.gan?' '+sao.nhan:''}</p><p>${e(x.vi_sao)}</p>${nguon(x.nguon)}</li>`;
const show=x=>`<li class="muc"><div class="ai"><h3>${e(x.ten)}</h3>${cot(x.diem,mS)}<p class="so"><b>${vn(x.diem)}</b> điểm</p></div><div class="nd">${x.ghi?`<p>${e(x.ghi)}</p>`:''}</div></li>`;
// Tin quá 10 ngày thì tự ẩn. Tin đầu có ảnh, nằm lớn
const tin=(x,i)=>{const a=!i&&ANH[x.anh];return`<li class="muc${a?' lon':''}" data-den="${them(x.ngay,10)}">${a?`<img src="${g(a[0].slice(3))}" width="${a[1]}" height="${a[2]}" alt="${e(a[3])}" loading="lazy">`:''}<div><p class="nhom"><b>${e(x.nhom)}</b> ${dm(x.ngay)}</p><h3>${e(x.ten)}</h3><p>${e(x.tom)}</p>${nguon(x.nguon)}</div></li>`};
const trend=x=>`<li class="muc"><p class="tren">${e(x.tren)}</p><h3>${e(x.ten)}</h3><p>${e(x.tom)}</p><p class="cach"><b>Cách làm:</b> ${e(x.cach)}</p>${nguon(x.nguon)}${goiY(x)}</li>`;
const quan=x=>`<li class="muc"><span class="hinh">${svg(HINH[x.hinh])}</span><div><h3>${e(x.ten)}</h3><p class="noi">${e(x.mon)} ${sao.nhan}</p><p>${e(x.tom)}</p><dl><dt>Ở đâu</dt><dd>${e(x.dc)}</dd>${x.gio?`<dt>Giờ</dt><dd>${e(x.gio)}</dd>`:''}<dt>Giá</dt><dd>${e(x.gia)}</dd></dl><p class="lk"><a class="duong" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(x.ten+', '+x.dc+', TP Hồ Chí Minh')}&amp;travelmode=walking" target="_blank" rel="noopener">Chỉ đường</a><button type="button" class="gan-do" data-quanh="${e(x.ten)}">Gần đó có gì?</button>${GG.nut(x.google,e(x.ten))}${x.nguon.map(([a,u])=>`<a href="${e(u)}" target="_blank" rel="noopener">Nguồn: ${e(a)}</a>`).join('')}</p></div></li>`;
const dau=[['#chu-de','Từ khóa hot',d.chu_de.map(x=>[x.ten,x.den])],['#tin','Tin nổi bật',d.tin.map(x=>[x.ngan,them(x.ngay,10)])],['#trend','Trend mới',TR.bang.map(x=>[x.ten])],['#bai-hat','Bài hát số 1 tuần',[[BH.bang[0].ten+', '+BH.bang[0].ai.split(',')[0]]]],['#nghe-si','Nghệ sĩ nghe nhiều nhất',N.bang.map(x=>[x.ten])],['#fan',FA.bang[0].danh,[[FA.bang[0].ten]]],['#show','Show được bàn nhiều',[[SH.bang[0].ten]]],['#phim','Phim rạp ăn khách',[[P.chieu[0].ten]]],['#mon','Quán đang hot',[[d.mon[0].ten]]],['#su-kien','Sự kiện gần nhất',d.su_kien.map(x=>[x.ten,x.den])]];
const A=[...new Set([...d.chu_de.map(x=>x.anh),d.tin[0].anh].filter(Boolean)),'nha-hat'].map(k=>{const a=ANH[k],b=a[5];return`${a[3]}: <a href="${b.page}" rel="noopener">${b.tg}</a>, ${b.lu?`<a href="${b.lu}" rel="noopener license">${b.L}</a>`:b.L}`});
require('../../ngon-ngu/dich.js').ghi('xu-huong/index.html',`<!DOCTYPE html>
<html lang="vi" class="js"><head><meta charset="utf-8"><title>${T}</title>
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0d0d10"><meta name="description" content="${D}">
<meta property="og:title" content="${H} cùng Mèo Siêu Quậy"><meta property="og:description" content="${D}"><meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><link rel="canonical" href="${U}"><meta property="og:url" content="${U}"><meta property="og:image" content="${U}chia-se.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="apple-touch-icon" href="../icon-180.png"><link rel="icon" href="../icon.png" type="image/png"><link rel="stylesheet" href="${g('style.css')}"><link rel="stylesheet" href="${s('xh.css')}">${require('../../nguon/do-luong.js').the}</head><body id="top" class="xh">
<a class="skip" href="#chu-de">Tới bảng xu hướng</a>
<nav aria-label="Các phần của trang"><div class="in"><a class="ten" href="#top"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt=""><span>Mèo Siêu Quậy</span></a>${menu.nut}${nav.map(([a,b,p,lop])=>`<a${lop?` class="${lop}"`:''} href="${a}">${p?svg(p):''}<span>${b}</span></a>`).join('')}</div></nav>
<div class="bia-xh"><img src="${g('anh/nha-hat.webp')}" width="1280" height="853" alt="${e(ANH['nha-hat'][3])}" fetchpriority="high"><div class="in"><h1>${H}</h1><p>Mọi người đang nói về điều gì, nghe bài gì, xem gì, ăn ở đâu, và vì sao.</p><p class="luc">Cập nhật lúc ${luc}</p>
<ul class="dau">${dau.map(([a,b,xs])=>`<li><a href="${a}"><small>${b}</small>${xs.slice(0,6).map(([t,x])=>`<b${x?` data-den="${x}"`:''}>${e(t)}</b>`).join('')}</a></li>`).join('')}</ul></div></div>
<div class="ml" role="navigation" aria-label="Mục lục"><div class="in">${ml.map(([a,b])=>`<a href="#${a}">${b}</a>`).join('')}</div></div>
<main>
<section id="chu-de"><div class="in"><h2>Chủ đề và từ khóa đang hot</h2><div class="cho-ai"><p><b>Đang xây kênh?</b> Chọn nơi bạn đăng, mỗi chủ đề sẽ mở sẵn ý tưởng, bài mẫu và hashtag để chép.</p><div class="nt" id="chon-nen" role="group" aria-label="Bạn đăng ở đâu">${NEN.map(([k,t])=>`<button type="button" data-n="${k}" aria-pressed="false">${t}</button>`).join('')}</div></div><p class="sang-bq"><a href="../bi-quyet/">Xem bí quyết xây kênh: đăng mấy bài, giờ nào, mở đầu ra sao</a></p>${xep(d.chu_de,6,'cd',chuDe,'chủ đề')}</div></section>
<section id="tin" class="xam"><div class="in"><h2>Tin nổi bật</h2><p class="lead">Những tin được đọc và tìm nhiều trong hai ngày qua.</p><ul class="tin">${d.tin.map(tin).join('')}</ul></div></section>
<section id="trend"><div class="in"><h2>Trend mạng xã hội</h2><p class="lead">Dễ làm theo ngay hôm nay, chọn một trend rồi thử.</p><ul class="trend">${TR.bang.map(trend).join('')}</ul>
<h3 class="phu-de">Câu nói đang hot</h3><ul class="cau">${TR.cau.map(x=>`<li class="muc"><h3>“${e(x.ten)}”</h3><p>${e(x.y)}</p>${nguon(x.nguon)}</li>`).join('')}</ul>
<h3 class="phu-de">Đang nóng trên từng nền tảng</h3><div class="nen">${TR.nen_tang.map(x=>`<div><h4>${e(x.ten)}</h4><p class="moc">${e(x.moc)}</p><ul>${x.bang.map(([a,b,c])=>`<li><span>${e(a)}</span><b>${e(c)}</b>${cot(b,x.bang[0][1])}</li>`).join('')}</ul>${nguon([x.nguon])}</div>`).join('')}</div></div></section>
<section id="bai-hat" class="toi"><div class="in"><div class="hai-cot"><div><h2>Bài hát nghe nhiều nhất</h2><p class="lead">Lượt nghe 7 ngày trên Spotify Việt Nam, tính tới ${dm(BH.den_ngay)}.</p>
<ol class="bh">${BH.bang.map(x=>`<li class="muc"><div class="ten-bai"><h3>${e(x.ten)}</h3><p>${e(x.ai)}${x.ghi?`<em>${e(x.ghi)}</em>`:''}</p></div><b class="lg">${vn(Math.round(x.luot/1e3)*1e3)}</b>${cot(x.luot,mB)}</li>`).join('')}</ol>${nguon([BH.nguon])}</div>
<div class="yt-khoi"><h3 class="phu-de">MV đang lên trên YouTube</h3><p class="lead">Thứ hạng trong mọi video thịnh hành ở Việt Nam, lúc ${gio(BH.youtube.luc)}.</p><ul class="mv">${BH.youtube.bang.map(x=>`<li class="muc"><b>${x.hang}</b><div><h3>${e(x.ten)}</h3><p>${e(x.ai)}</p></div></li>`).join('')}</ul>${nguon([BH.youtube.nguon])}</div></div></div></section>
<section id="nghe-si"><div class="in"><h2>Nghệ sĩ Việt được nghe nhiều nhất</h2><p class="lead">Cộng lượt nghe 7 ngày của mọi bài trên Spotify Việt Nam, tính tới ${dm(N.den_ngay)}.</p>
${xep(N.bang,5,'ns',ngheSi,'nghệ sĩ')}<p class="lk"><a href="${N.nguon[1]}" target="_blank" rel="noopener">Nguồn lượt nghe: ${e(N.nguon[0])}</a></p></div></section>
<section id="fan" class="xam"><div class="in"><h2>Ca sĩ được fan quan tâm</h2><p class="lead">${e(FA.gioi_thieu)}</p><ul class="fan">${FA.bang.map(x=>`<li class="muc"${den(x)}><p class="danh">${e(x.danh)}</p><h3>${e(x.ten)}</h3><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul>
<div class="dd"${den(FA.dan_dau)}><h3 class="phu-de">${e(FA.dan_dau.ten)}</h3><p class="lead">Thứ tự theo phiếu bầu, tính tới ${dm(FA.dan_dau.ngay)}.</p><div class="dd-bang">${FA.dan_dau.bang.map(([a,xs])=>`<div><h4>${e(a)}</h4><ol>${xs.map(x=>`<li>${e(x)}</li>`).join('')}</ol></div>`).join('')}</div>${nguon([FA.dan_dau.nguon])}</div>
<div class="bc-khoi"><h3 class="phu-de">Đang được bình chọn</h3><ul class="bc">${FA.binh_chon.map(x=>`<li class="muc"${den(x)}><h3>${e(x.ten)}</h3><p class="khi">${e(x.han)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div></div></section>
<section id="nguoi"><div class="in"><h2>Người được bàn luận nhiều nhất</h2><p class="lead">Bảng tháng ${+NG.thang.slice(5)}/${NG.thang.slice(0,4)}, xếp theo điểm thảo luận do ${e(NG.nguon[0])} chấm.</p>
${xep(NG.bang,4,'cd nguoi',nguoi,'người')}</div></section>
<section id="show" class="xam"><div class="in"><h2>Show và phim truyền hình</h2><p class="lead">Show được bàn luận nhiều nhất tháng ${+SH.thang.slice(5)}/${SH.thang.slice(0,4)}, điểm do ${e(SH.nguon[0])} chấm.</p>
${xep(SH.bang,5,'ns',show,'show')}${nguon([SH.nguon])}
<div class="dc-khoi"><h3 class="phu-de">Đang xem gì lúc này</h3><ul class="sk-ds ba">${SH.dang_chieu.map(x=>`<li class="muc"${den(x)}><p class="khi">${e(x.khi)}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.noi)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div></div></section>
<section id="phim"><div class="in"><h2>Top phim chiếu rạp</h2><p class="lead">Xếp theo tiền vé cả nước trong ngày ${dm(P.ngay)}, MoMo ước tính.</p>
${xep(P.chieu,5,'ns',phim,'phim')}<p class="lk"><a href="${e(P.nguon[1])}" target="_blank" rel="noopener">Nguồn doanh thu: ${e(P.nguon[0])}</a></p>
<div class="sap-khoi"><h3 class="phu-de">Sắp ra rạp</h3><ul class="sk-ds">${P.sap.map(x=>`<li class="muc" data-den="${x.tu}"><p class="khi">${dm(x.tu)}${x.viet?'<span>Phim Việt</span>':''}</p><h3>${e(x.ten)}</h3><p class="noi">${e(x.loai)}</p><p>${e(x.tom)}</p>${nguon(x.nguon)}</li>`).join('')}</ul></div><p class="nuts"><a class="nut" href="../su-kien/?loai=ra-mat#sap-toi">Xem premiere sắp tới</a></p></div></section>
<section id="mon" class="xam"><div class="in"><h2>Món và quán hot gần trung tâm</h2><p class="lead">${sao.giai}</p><ul class="mon">${d.mon.map(quan).join('')}</ul>${d.mon.some(x=>x.google)?`<p class="gm-giai">${GG.giai}</p>`:''}</div></section>
<section id="su-kien"><div class="in"><h2>Sự kiện đang được chờ đợi</h2>
${xep(d.su_kien,4,'sk-ds',suKien,'sự kiện','ul')}<p class="trong" id="het-sk" hidden>Danh sách đang chờ cập nhật.</p><p class="nuts"><a class="nut" href="../su-kien/">Xem mọi sự kiện trong 10 ngày tới</a></p></div></section>
<section id="chia-se"><div class="in"><img src="${g('anh/meo-sieu-quay.webp')}" width="720" height="707" alt="" loading="lazy"><div><h2>Gửi cho hội bạn hóng hớt</h2><p class="nuts"><a class="nut" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(U)}" target="_blank" rel="noopener">Chia sẻ lên Facebook</a><button type="button" class="nut sang gui">Chép link</button></p></div></div></section></main>
<footer><div class="in"><h2>Mèo Siêu Quậy</h2><details class="anh-cr"><summary>Nguồn ảnh</summary>${A.join('<br>')}<br>Ảnh chụp khu vực hoặc các mùa trước, không phải ảnh của chính tin đó. Các ảnh được cắt, chỉnh màu và nén lại từ bản gốc.</details>${require('../../nguon/do-luong.js').ghiChu}<p class="nuts"><a class="nut sang" href="../bao-cao/">Xem báo cáo lượt xem</a></p><p><a href="../">Trang du lịch Sài Gòn</a></p></div></footer>
${menu.bang('xu-huong/')}
<script src="${s('xh.js')}"></script>${require('../../hoi-meo/nguon/du-lieu.js').the('../')}</body></html>`);
// Ngày cập nhật trong sitemap.xml ở gốc kho (chỉ sửa dòng của trang này)
const sm=fs.readFileSync('sitemap.xml','utf8'),dong=`<url><loc>${U}</loc><lastmod>${c.slice(0,10)}</lastmod></url>`,cu=/<url><loc>[^<]*\/xu-huong\/<\/loc>.*?<\/url>/;
fs.writeFileSync('sitemap.xml',cu.test(sm)?sm.replace(cu,dong):sm.replace('</urlset>',dong+'\n</urlset>'));
console.log('OK,',d.chu_de.length,'chủ đề,',d.tin.length,'tin,',TR.bang.length,'trend,',BH.bang.length,'bài hát,',FA.bang.length,'ca sĩ fan bầu,',SH.bang.length,'show,',d.mon.length,'quán,',N.bang.length,'nghệ sĩ,',NG.bang.length,'người được bàn luận,',P.chieu.length,'phim đang chiếu,',d.su_kien.length,'sự kiện');
// Mục Ăn uống ở trang du lịch lấy quán từ xu-huong.json, nên dựng lại trang đó luôn
require('child_process').execFileSync(process.execPath,['nguon/build.js'],{stdio:'inherit'});

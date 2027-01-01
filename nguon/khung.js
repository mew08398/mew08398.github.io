// Khung chung của mọi trang công khai: thanh chính, dòng nguồn, chân trang. Sửa ở đây rồi chạy lại các tệp build.js (README, phần Khung chung).
// trang: '' (trang chủ), 'su-kien/', 'xu-huong/', 'bi-quyet/', 'di-lai/', 'cam-nang/', 'ho-chieu/'
const fs=require('fs'),menu=require('./menu.js'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const LOGO='anh/meo-sieu-quay-nho.webp';
// Thanh chính: [trang, phần, tên, hình, có mặt ở thanh dưới trên điện thoại]. Điện thoại có đúng bốn mục, nút Menu tự nằm giữa
const MUC=[['','top','Khám phá','nha',1],['su-kien/','','Sự kiện','phao',1],['','an-uong','Ăn uống','to',1],['di-lai/','','Đi lại','metro',1],['cam-nang/','','Mẹo hay','noi'],['xu-huong/','','Xu hướng','lua'],['ho-chieu/','','Hộ chiếu','ho-chieu'],['mew-ai/','','Học AI','bong-den']];
const di=(trang,t,p)=>t===trang?'#'+(p||'top'):(trang?'../':'')+t+(p&&p!=='top'?'#'+p:'')||'./';
const thanh=trang=>`<nav class="tc" aria-label="Các trang"><div class="in"><a class="ten" aria-label="Mèo Siêu Quậy" href="${di(trang,'','top')}"><img src="${trang?'../':''}${LOGO}?v=${h(LOGO)}" width="160" height="157" alt=""><span>Mèo Siêu Quậy</span></a>${MUC.map(([t,p,ten,i,dt],n)=>`<a class="m${dt?' o5'+(n>1?' sau':''):''}" href="${di(trang,t,p)}"${t===trang&&p!=='an-uong'?' aria-current="page"':''}>${menu.hinh(i)}<span>${ten}</span></a>`).join('')}${menu.nut}</div></nav><link rel="stylesheet" href="/nguon/mew.css?v=${h('nguon/mew.css')}"><script src="/nguon/mew.js?v=${h('nguon/mew.js')}" defer></script>`;
// Mục lục của trang dài, dính ở trên khi cuộn. menu.js đánh dấu phần đang xem
const mucLuc=ds=>`<div class="ml" role="navigation" aria-label="Mục lục"><div class="in">${ds.map(([a,b])=>`<a href="#${a}">${b}</a>`).join('')}</div></div>`;
// Dòng nguồn: một dòng nhỏ dưới các nút, nhiều nguồn cách nhau bằng dấu phẩy. ds: [[tên, địa chỉ], ...], chữ đã qua e(). dau: link đứng trước, như Đánh giá Google
const nguon=(ds,truoc='Nguồn: ',dau='')=>ds&&ds.length?`<p class="src">${dau?dau+' ':''}${truoc}${ds.map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener">${a}</a>`).join(', ')}</p>`:'';
// Chân trang. ghi: các dòng ngày cập nhật (HTML), anh: phần nguồn ảnh (HTML trong <details>), rieng: phần quyền riêng tư nếu trang có thêm chữ
const COT=[
['Khám phá',[['','luc-nay','Giờ này đi đâu?'],['','dia-diem','Mọi địa điểm'],['','an-uong','Ăn gần trung tâm'],['','buoi-toi','Buổi tối'],['','lich-trinh','Lịch trình']]],
['Đi lại và mẹo',[['di-lai/','','Metro, xe buýt, đi bộ'],['di-lai/','san-bay','Từ sân bay'],['cam-nang/','','Mẹo cho khách'],['cam-nang/','khan-cap','Số khẩn cấp']]],
['Đang diễn ra',[['su-kien/','','Sự kiện'],['su-kien/','hang-nam','Lễ hội cả năm'],['xu-huong/','','Xu hướng'],['bi-quyet/','','Bí quyết xây kênh']]],
['Của bạn',[['ho-chieu/','','Hộ chiếu Sài Gòn'],['mew-ai/','','Học AI cùng Mèo'],['bao-cao/','','Báo cáo lượt xem']]]];
const chan=(trang,{ghi='',anh='',rieng}={})=>`<footer><div class="in"><div class="ch-tren"><div class="ch-ten"><img src="${trang?'../':''}${LOGO}?v=${h(LOGO)}" width="160" height="157" alt="" loading="lazy"><h2>Mèo Siêu Quậy</h2><p>Chỗ chơi, quán ăn, sự kiện và cách đi lại cho khách ở trung tâm Sài Gòn.</p>${require('./kenh.js').chan}</div>${COT.map(([ten,ds])=>`<div class="ch-cot"><h3>${ten}</h3><ul>${ds.map(([t,p,a])=>`<li><a href="${di(trang,t,p)}">${a}</a></li>`).join('')}</ul></div>`).join('')}</div>
<div class="ch-duoi">${ghi}${anh?`<details class="anh-cr"><summary>Nguồn ảnh</summary>${anh}</details>`:''}${rieng||require('./do-luong.js').ghiChu}${require('./bao-ve.js').cau}</div></div></footer>`;
module.exports={thanh,mucLuc,nguon,chan,LOGO};

// Nút Menu và bảng Menu, dùng chung cho mọi trang công khai. Sửa mục ở NHOM rồi chạy lại các tệp build.js (xem README, phần Menu).
// Mỗi mục: [tên, hình, trang ('' là trang du lịch), phần trong trang]. Phần dạng "loc-..." là bộ lọc địa điểm, trang.js xử lý.
const fs=require('fs'),h=f=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,8);
const NHOM=[
['Tham quan','lam',[['Nơi nên đến trước','sao','','noi-bat'],['Gần trung tâm','ghim','','loc-gan'],['Miễn phí','ve','','loc-mien-phi'],['Mọi địa điểm','dinh','','dia-diem'],['Trang chủ','nha','','top']]],
['Ăn và chơi','do',[['Ăn gần trung tâm','to','','an-uong'],['Buổi tối','trang','','buoi-toi'],['Đi cùng trẻ nhỏ','bong','','loc-tre'],['Phim chiếu rạp','phim','xu-huong/','phim']]],
['Đi lại','luc',[['Đi bộ một vòng','di-bo','di-lai/','tuyen'],['Tới từng điểm','ghim','di-lai/','toi-noi'],['Metro','metro','di-lai/','metro'],['Từ sân bay','may-bay','di-lai/','san-bay'],['Xe buýt','buyt','di-lai/','xe-buyt'],['Buýt sông','tau','di-lai/','buyt-song'],['Xe đạp','xe-dap','di-lai/','xe-dap'],['Trả tiền, vé','the','di-lai/','tra-tien']]],
['Mẹo cho khách','vang',[['Vừa xuống sân bay','may-bay','cam-nang/','san-bay'],['Tiền bạc','the','cam-nang/','tien'],['Tránh bị chặt chém','khien','cam-nang/','tranh-mat-tien'],['Qua đường','di-bo','cam-nang/','qua-duong'],['Mưa, nắng gắt','bien','cam-nang/','theo-troi'],['Ngày đóng cửa','lich','cam-nang/','ngay-nghi'],['Số khẩn cấp','cuu','cam-nang/','khan-cap'],['Say it in Vietnamese','noi','cam-nang/','cau-noi','en']]],
['Sự kiện','do',[['Lịch từng ngày','lich','su-kien/','lich'],['Sắp diễn ra','phao','su-kien/','sap-toi'],['Đêm nhạc','nhac','su-kien/?loai=am-nhac','sap-toi'],['Lễ hội cả năm','den','su-kien/','hang-nam']]],
['Lịch trình','lam',[['Đi bộ theo giờ','di-bo','','tuyen'],['Gợi ý theo ngày','duong','','lich-trinh'],['Biển, thiên nhiên','bien','','loc-bien'],['Phà, ra Côn Đảo','tau','','di-lai'],['Hộ chiếu Sài Gòn','ho-chieu','ho-chieu/','']]],
['Đang hot và thêm nữa','vang',[['Xu hướng','lua','xu-huong/','chu-de'],['Tin nổi bật','tin','xu-huong/','tin'],['Bí quyết xây kênh','bong-den','bi-quyet/',''],['Báo cáo phân tích','bao-cao','bao-cao/','']],'vi'],
['Học AI cùng Mèo','lam',[['Trang Mew AI','bong-den','mew-ai/',''],['Xu hướng AI','lua','mew-ai/','xu-huong'],['Ứng dụng AI','tin','mew-ai/','ung-dung'],['Kiếm tiền','the','mew-ai/','kiem-tien'],['Kho prompt','noi','mew-ai/','kho-prompt']],'vi']];
// Hình vẽ khung 24 x 24: [phần tô nhạt, phần nét]
const SAO='M12 3.200l2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 17l-5.400 2.900 1.100-6.100-4.500-4.200 6.100-.8z',GHIM='M12 21.500s7.500-6.500 7.500-12a7.500 7.500 0 0 0-15 0c0 5.500 7.500 12 7.500 12z';
const SONG='M2.500 21c1.600 0 1.600-1 3.200-1s1.600 1 3.200 1 1.600-1 3.100-1 1.600 1 3.200 1 1.600-1 3.200-1 1.600 1 3.100 1',tron=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0-${2*r} 0z`;
const HINH={
'dinh-vi':[tron(12,12,3.2),tron(12,12,7)+'M12 2v3M12 19v3M2 12h3M19 12h3'],
ly:['M6.500 9h11l-1.300 12H7.800z','M5.500 9h13M12.500 9 14 3h3'],
'banh-mi':['M3.500 14.500c0-4.500 4.500-7.500 10-8 4-.4 7 1.500 7 4.500 0 4.500-5 7.500-10.500 7.500-4 0-6.500-1.300-6.500-4z','M8.500 10l2 3M12.500 8.700l2 3M6 12.700l1.500 2.500'],
dia:[tron(12,12.5,8.5),tron(12,12.5,4.5)],
cua:['M6 14.500a6 4.500 0 1 0 12 0 6 4.500 0 1 0-12 0z','M7.500 11 5 8.500M16.500 11 19 8.500M5 8.500C3.300 7.500 3.500 5 5.500 4.200 5.200 6 6.500 6.500 7.500 6 7.800 7.500 6.500 8.800 5 8.500zM19 8.500c1.700-1 1.500-3.500-.5-4.300.3 1.800-1 2.300-2 1.800-.3 1.500 1 2.800 2.500 2.500zM6 16.500l-3 1M7.500 18.300 5.500 20.500M18 16.500l3 1M16.500 18.300l2 2.200M10 13.500h.01M14 13.500h.01'],
'mat-na':['M5 4.500c4.500 1.500 9.500 1.500 14 0V12c0 4.500-3.500 7.500-7 8.500-3.500-1-7-4-7-8.500z','M8.500 10h2M13.500 10h2M9 14c2 1.700 4 1.700 6 0'],
sach:['M12 6.500C9.500 4.700 6.500 4.500 3.500 5v13c3-.5 6-.3 8.500 1.500z','M12 6.500c2.500-1.800 5.500-2 8.500-1.500v13c-3-.5-6-.3-8.500 1.500z'],
thap:['M8.500 21V7L12 3.500 15.500 7v14z','M4 21h16M12 3.500V1.500M11 10h2M11 13.500h2M11 17h2'],
sao:[SAO,''],
ghim:[GHIM,'M12 5.800l1.200 2.500 2.700.3-2 1.900.5 2.700-2.400-1.300-2.400 1.300.5-2.700-2-1.900 2.700-.3z'],
ve:['M4.500 6.500h15A1.500 1.500 0 0 1 21 8v2a2 2 0 0 0 0 4v2a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 16v-2a2 2 0 0 0 0-4V8a1.500 1.500 0 0 1 1.500-1.500z','M14.500 9v1M14.500 11.500v1M14.500 14v1M7 12h4'],
dinh:['M3 9.500 12 4l9 5.500z','M5.500 9.500V18M10 9.500V18M14 9.500V18M18.500 9.500V18M4 18h16M3 20.500h18'],
to:['M3 11h18a9 8 0 0 1-6 8.200v.8H9v-.8A9 8 0 0 1 3 11z','M8 8c-1-1.500 1-2.500 0-4M12 8c-1-1.500 1-2.500 0-4M16 8c-1-1.500 1-2.500 0-4'],
cho:['M4.500 4h15l1.800 5.300a2.800 2.800 0 0 1-4.700 1.700 3 3 0 0 1-4.600 0 3 3 0 0 1-4.600 0 2.800 2.800 0 0 1-4.700-1.700z','M5 12.500V20h14v-7.500M9.500 20v-4.500h5V20'],
trang:['M20 14.500A8.500 8.500 0 1 1 10.500 4a6.800 6.800 0 0 0 9.500 10.500z','M17.500 3.500v4M15.500 5.500h4'],
bong:['M12 3a6 6 0 0 1 6 6.200c0 3.600-3 6.800-6 6.800s-6-3.200-6-6.800A6 6 0 0 1 12 3z','M12 16l-1.200 2h2.400zM12 18c0 1.700-1.500 1.700-1.500 3.500'],
phim:['M4 10h16v10H4z','M4 10l-.6-3.200 15.700-3 .6 3.200zM8.300 6l2 2.900M13.300 5l2 2.900'],
lich:['M4.500 5.500h15V10h-15z','M4.500 10v10.500h15V10M8.500 3v4M15.500 3v4M8.500 13.800h.01M12 13.800h.01M15.500 13.800h.01M8.500 17.200h.01M12 17.200h.01'],
phao:[tron(12,12,1.6),'M12 2.500v5M12 16.500v5M2.500 12h5M16.500 12h5M5.300 5.300l3.500 3.500M15.200 15.200l3.500 3.500M5.300 18.700l3.500-3.500M15.200 8.800l3.500-3.500'],
den:['M9 5h6c3 1.500 4.500 3.500 4.500 6S18 15.500 15 17H9c-3-1.500-4.500-3.500-4.500-6S6 6.500 9 5z','M12 5V2.500M12 5v12M12 17v4.500M9.500 19.500v1.500M14.500 19.500v1.500'],
metro:['M4.500 11.500h15V15a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3z','M4.500 11.500v-6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v6M8 14.800h.01M16 14.800h.01M9 18l-2 3M15 18l2 3M10 6.500h4'],
buyt:['M3 11.500h17.800l.2 1V17H3z','M3 11.500v-5A1.500 1.500 0 0 1 4.500 5h13.300a2 2 0 0 1 2 1.600l1 4.900M8.500 5v6.500M14 5v6.500'+tron(7.5,17.5,1.8)+tron(16.5,17.5,1.8)],
'may-bay':['M12 2.500c1 0 1.600 1.200 1.600 2.800V9l7.400 4.500v2L13.600 13v4.500l2.200 1.800v1.700L12 20l-3.800 1v-1.700l2.200-1.800V13L3 15.500v-2L10.400 9V5.300c0-1.600.6-2.800 1.600-2.800z',''],
tau:['M3.500 13h17l-2.300 4.800H5.800z','M6 13V8.500h9l3 4.500M9 8.500V5h3v3.500'+SONG],
'xe-dap':[tron(6,15.5,3.5)+tron(18,15.500,3.5),'M6 15.500l3.500-7h6l2.500 7M9.500 8.500l3.500 7H6M13 15.500l2.500-7M8 8.500h3M15.500 8.500V6H18'],
the:['M3 6h18v4.500H3z','M3 10.500V18h18v-7.500M6.500 14.500h4'],
'di-bo':[tron(13,4,1.8),'M12.500 8l-1.800 6 3.300 2.500 1.500 5M10.700 14l-1.200 3.500-3 4M12.500 8l-4 2-1 3.500M12.500 8l2 3 3.500 1.200'],
duong:[tron(6,18,2.5)+tron(18,6,2.5),'M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500'],
bien:['M12 4a8.500 8.500 0 0 1 8.500 7.500h-17A8.500 8.500 0 0 1 12 4z','M12 2.500V4M12 11.500V18M8.500 11.500c0-3.500 1.200-6.500 3.500-7.500 2.300 1 3.500 4 3.500 7.500'+SONG],
lua:['M12 2.500c.5 3.700 6 5.700 6 11.500a6 6 0 0 1-12 0c0-2.700 1.400-4.300 2.500-5.400.2 1.700 1 2.500 1.900 2.700C10 8 10.500 5 12 2.500z',''],
khien:['M12 3l7.500 2.800v5.700c0 4.700-3.200 7.900-7.500 9.500-4.300-1.600-7.500-4.800-7.500-9.500V5.800z','M8.800 12l2.300 2.300 4.200-4.600'],
tin:['M7.500 8.500h6V12h-6z','M4 5h13v14.500H6a2 2 0 0 1-2-2zM17 9h3.500v8.500a2 2 0 0 1-2 2H17M7.500 15.500h6'],
nhac:[tron(6.5,18,2.5)+tron(16.5,16,2.5),'M9 18V6l10-2v12'],
'bong-den':['M12 3a6.500 6.500 0 0 1 3.800 11.800c-.6.5-.8 1.200-.8 2.200H9c0-1-.2-1.700-.8-2.200A6.500 6.500 0 0 1 12 3z','M9.500 20h5'],
nha:['M6 9.500 12 4.500l6 5V20H6z','M3.500 11.500 12 4.500l8.500 7M10 20v-5.500h4V20']};
HINH['ho-chieu']=['M5.500 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-11z','M12 13.500c-1.700 0-3 .9-3 2.100 0 1 1.300 1.600 3 1.600s3-.6 3-1.600c0-1.200-1.300-2.100-3-2.100zM8.700 11.200h.01M10.800 9.200h.01M13.200 9.200h.01M15.300 11.200h.01M5.500 3v18'];
HINH.cuu=[tron(12,12,9),'M12 7.500v9M7.500 12h9'];HINH.noi=['M4 5h16v11h-8l-4.500 4V16H4z','M8 9h8M8 12h5'];
// Cột số liệu có ổ khóa: trang báo cáo hỏi mật khẩu
HINH['bao-cao']=['M13.500 15.500h7.500v5.500h-7.500z','M3.500 3.500v17h7M7.500 17v-4.500M11.500 12V7.500M15.500 9.500V4.500M15.300 15.500V14a1.950 1.950 0 0 1 3.900 0v1.500'];
const hinh=k=>{const[a,b]=HINH[k];return`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="to" d="${a}"/>${b?`<path d="${b}"/>`:''}</svg>`};
const BA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.500h16M4 12h16M4 17.500h16"/></svg>';
// Nút trên thanh điều hướng, đặt ngay sau logo
const nut=`<button type="button" class="mn-mo" aria-haspopup="dialog" aria-controls="menu">${BA}<span>Menu</span></button>`;
// Nút mở "Gần bạn lúc này" (gan-ban.js). Tệp chỉ tải khi bấm, menu.js lo phần đó. ngay: hỏi vị trí luôn, chỉ dùng khi cạnh nút có câu nói rõ
const gan=(lop,chu='Gần bạn lúc này',phu='Chỗ đang mở và sự kiện đang diễn ra',ngay)=>`<button type="button" class="${lop}" data-gan="/gan-ban.js?v=${h('gan-ban.js')}" data-kieu="/gan-ban.css?v=${h('gan-ban.css')}"${ngay?' data-ngay="1"':''}><i>${hinh('dinh-vi')}</i><span><b>${chu}</b>${phu?`<small>${phu}</small>`:''}</span></button>`;
// Bảng Menu. trang: '' (du lịch), 'su-kien/', 'xu-huong/', 'bi-quyet/', 'di-lai/'. Kèm nút đóng dấu của Hộ chiếu Sài Gòn (ho-chieu/nut.js)
const bang=trang=>{const goc=trang?'../':'',di=(t,p)=>t===trang?'#'+(p||'top'):goc+t+(p&&p!=='top'?'#'+p:'')||'./';
 return`<dialog id="menu" class="mn" aria-labelledby="mn-ten"><div class="mn-dau"><h2 id="mn-ten">Bạn cần tìm gì?</h2></div>
<div class="mn-ruot">${gan('mn-gan',undefined,undefined,true)}${NHOM.map(([ten,mau,ds,rieng],i)=>`${rieng==='vi'?'<!--vi-->':''}<div class="mn-nhom mn-${mau}"><h3 id="mn-${i}">${ten}</h3><ul aria-labelledby="mn-${i}">${ds.map(([a,k,t,p,en])=>en?`<!--en<li><a href="${t===trang?'#'+p:'/en/guide/#'+p}"><i>${hinh(k)}</i>${a}</a></li>en-->`:`<li><a href="${di(t,p)}"><i>${hinh(k)}</i>${a}</a></li>`).join('')}</ul></div>${rieng==='vi'?'<!--/vi-->':''}`).join('')}</div>
<button type="button" class="mn-dong"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Đóng menu</span></button></dialog><script src="${goc}menu.js?v=${h('menu.js')}" defer></script>${trang==='ho-chieu/'?'':`<script src="${goc}ho-chieu/nut.js?v=${h('ho-chieu/nut.js')}" data-dau="/ho-chieu/dau.js?v=${h('ho-chieu/dau.js')}" data-kieu="/ho-chieu/dau.css?v=${h('ho-chieu/dau.css')}" defer></script>`}`};
module.exports={nut,bang,hinh,gan,NHOM};
